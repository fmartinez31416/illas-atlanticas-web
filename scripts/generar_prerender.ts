/**
 * Genera el HTML prerenderizado de TODAS las rutas (ES/EN/GL + artículos) para que
 * los rastreadores (Ahrefs, Bing, Google sin JS) vean título, canonical y hreflang
 * correctos desde el primer byte. Se ejecuta ANTES de `vite build` (local y en CI).
 *
 * Uso: npx tsx scripts/generar_prerender.ts
 * Salida: paginas/**\/*.html (gitignored; Vite los toma como entradas multipágina)
 * y public/sitemap.xml regenerado con alternates hreflang completos.
 */
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
import { dirname, join } from 'node:path';

import { PAGE_META, VIEW_META } from '../src/i18n/LangContext';
import { ARTICLES, REL } from '../src/data/articles';
import { TRANSLATIONS, trc } from '../src/i18n/translations';
import { VINOS } from '../src/data/vinos';
import { seoTitle, seoDescription, seoTitleConMarca } from '../src/utils/seo';
import { bandaLabel } from '../src/data/bandasG';

const BASE = 'https://illasatlanticasatico.es';
const HOY = new Date().toISOString().slice(0, 10);

type Lang = 'es' | 'en' | 'gl';
const LANGS: Lang[] = ['es', 'en', 'gl'];
const LANG_URL: Record<Lang, string> = { es: '', en: 'en', gl: 'gl' };

/** Vistas trilingües: clave de VIEW_META o meta propio. */
/** Fecha de publicación de las guías editoriales (SEMrush 26-dic: faltaba fecha legible).
 *  Lanzamiento del sitio en este dominio: verano-otoño 2026; se usa 2026-09-01 como
 *  fecha conservadora «publicado a más tardar en sept-2026». */
const GUÍA_FECHA: Record<string, string> = { puente: '2026-09-01', lonja: '2026-09-01', gastronomia: '2026-09-01', 'gastronomia/ribeira': '2026-09-01', 'gastronomia/metodologia': '2026-09-01', musica: '2026-09-01', vinos: '2026-09-01' };
const VIEWS: { path: string; key?: string; meta?: Record<Lang, { title: string; description: string }> }[] = [
  { path: 'puente', key: 'puente' },
  { path: 'lonja', key: 'lonja' },
  { path: 'bitacora', key: 'bitacora' },
  { path: 'legal', key: 'legal' },
  { path: 'condiciones', key: 'condiciones' },
  { path: 'planificador', key: 'planificador' },
  { path: 'gastronomia', key: 'gastronomia' },
  { path: 'gastronomia/ribeira', key: 'gastronomia/ribeira', meta: {
    es: { title: 'Dónde comer en Ribeira · restaurantes verificados', description: 'Guía verificada de restaurantes de Ribeira: marisco recién subastado, cocina de autor, direcciones y horarios contrastados. A diez minutos del ático.' },
    en: { title: 'Where to eat in Ribeira · verified restaurants', description: 'A verified guide to Ribeira restaurants: seafood fresh off the auction, author cooking, checked addresses and hours. Ten minutes from the penthouse.' },
    gl: { title: 'Onde comer en Ribeira · restaurantes verificados', description: 'Guía verificada de restaurantes de Ribeira: marisco recén poxado, cociña de autor, enderezos e horarios contrastados. A dez minutos do ático.' },
  } },
  { path: 'gastronomia/metodologia', key: 'metodologia' },
  { path: 'musica', key: 'musica' },
  { path: 'vinos', key: 'vinos' },
  { path: 'club', key: 'club' },
  { path: 'colaboraciones', key: 'colaboraciones' },
];

interface Pagina {
  archivo: string;        // ruta del .html dentro de paginas/
  url: string;            // URL canónica absoluta (sin barra final; la home es BASE + '/')
  lang: Lang;
  title: string;
  description: string;
  h1: string;
  intro: string;
  alternates: { lang: string; url: string }[];  // hreflang (incluye x-default)
  breadcrumb: { name: string; url: string }[];
  listaArticulos?: string;  // HTML estático con <a> a los artículos (solo shells de /bitacora)
  cuerpo?: string;          // HTML estático de refuerzo para vistas con poco texto (SEO primer byte)
  article?: { headline: string; description: string; author: string; datePublished?: string; image?: string };
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Reserva directa: motor de reservas de Beds24 (enlace saliente real en TODAS las carcasa). */
const RESERVA = `https://beds24.com/booking2.php?propid=349411&lang=es`;

/** Fecha de temporada humana ('Otoño 2026', 'Septiembre 2026'…) → ISO honesto. Sin dato no inventamos: undefined. */
function fechaISO(date: string): string | undefined {
  const m = date.match(/(\d{4})/);
  if (!m) return undefined;
  const y = m[1];
  const meses: Record<string, string> = {
    enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06',
    julio: '07', agosto: '08', septiembre: '09', octubre: '10', noviembre: '11', diciembre: '12',
  };
  for (const [nombre, mm] of Object.entries(meses)) {
    if (date.toLowerCase().includes(nombre)) return `${y}-${mm}-01`;
  }
  if (date.toLowerCase().includes('otoño') || date.toLowerCase().includes('outono')) return `${y}-09-22`;
  if (date.toLowerCase().includes('verano') || date.toLowerCase().includes('verán')) return `${y}-06-21`;
  if (date.toLowerCase().includes('temporada')) return `${y}-07-01`; // 'Temporada 2026' = alta, sin mes concreto; inicio julio
  if (date.toLowerCase().includes('primavera')) return `${y}-03-20`;
  if (date.toLowerCase().includes('invierno') || date.toLowerCase().includes('inverno')) return `${y}-12-21`;
  return undefined;
}

const NAV_LABELS: Record<Lang, { inicio: string; club: string; gastro: string; bitacora: string; plan: string; lonja: string; musica: string; legal: string; reserva: string; reservarAqui: string; whatsapp: string; telefono: string; chat: string }> = {
  es: { inicio: 'Inicio', club: 'El club', gastro: 'Gastronomía', bitacora: 'Bitácora', plan: 'Atalaia', lonja: 'La lonja', musica: 'Música', legal: 'Legal', reserva: 'Reserva directa', reservarAqui: 'Reservar el ático', whatsapp: 'WhatsApp', telefono: '606 025 318', chat: 'Chat con Nía' },
  en: { inicio: 'Home', club: 'The club', gastro: 'Gastronomy', bitacora: 'Journal', plan: 'Atalaia', lonja: 'Fish market', musica: 'Music', legal: 'Legal', reserva: 'Direct booking', reservarAqui: 'Book the penthouse', whatsapp: 'WhatsApp', telefono: '606 025 318', chat: 'Chat with Nía' },
  gl: { inicio: 'Inicio', club: 'O club', gastro: 'Gastronomía', bitacora: 'Bitácora', plan: 'Atalaia', lonja: 'A lonxa', musica: 'Música', legal: 'Legal', reserva: 'Reserva directa', reservarAqui: 'Reservar o ático', whatsapp: 'WhatsApp', telefono: '606 025 318', chat: 'Chat con Nía' },
};

/** Navegación estática con <a> REALES dentro de #root: los rastreadores de HTML crudo
 *  (Ahrefs, Letaido…) ven enlaces salientes en cada página. React la sustituye al hidratar. */
function shellNav(p: Pagina): string {
  const L = NAV_LABELS[p.lang] ?? NAV_LABELS.es;
  const enlaces: [string, string][] = [
    [L.inicio, urlDe(p.lang, '')],
    [L.club, urlDe(p.lang, 'club')],
    [L.gastro, urlDe(p.lang, 'gastronomia')],
    [L.bitacora, urlDe(p.lang, 'bitacora')],
    [L.plan, urlDe(p.lang, 'planificador')],
    [L.lonja, urlDe(p.lang, 'lonja')],
    [L.musica, urlDe(p.lang, 'musica')],
    [L.legal, urlDe(p.lang, 'legal')],
    [L.reserva, RESERVA],
    // 28-dic-2026 (AgentGrader): enlaces planos en el HTML crudo — widget propio,
    // WhatsApp y teléfono. Los agentes que no ejecutan JS deben ver cómo reservar.
    [L.reservarAqui, `${BASE}/#reservas`],
    [L.whatsapp, 'https://wa.me/34606025318'],
    [L.chat, 'https://nia.illasatlanticasatico.es/'],
    [L.telefono, 'tel:+34606025318'],
  ];
  const items = enlaces
    .map(([label, href]) => `<a href="${href}" style="color:#1A3A5C;text-decoration:none;margin:0.35rem 0.6rem;display:inline-block;border-bottom:1px solid #1A3A5C;">${esc(label)}</a>`)
    .join('');
  return `\n      <nav aria-label="Navegación" style="font-family:Georgia,'Times New Roman',serif;font-size:0.95rem;text-align:center;padding:0.5rem 1.5rem 2rem;line-height:1.6;">${items}</nav>`;
}

/** Lista estática de artículos (solo shells de /bitacora): da enlaces entrantes reales a los 16 artículos. */
function listaArticulosHtml(lang: Lang): string {
  const items = ARTICLES.filter((a) => a.slug)
    .map((a) => `<li style="margin:0.4rem 0;"><a href="${urlDe('es', `bitacora/${a.slug}`)}" style="color:#1A3A5C;">${esc(a.title)}</a></li>`)
    .join('');
  return `\n      <ul style="font-family:Georgia,'Times New Roman',serif;font-size:0.95rem;color:#1A3A5C;list-style:none;padding:0.5rem 1.5rem 2rem;text-align:center;margin:0;">${items}</ul>`;
}

function orgLd(): string {
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "${BASE}/#organization",
      "name": "Illas Atlánticas Ático",
      "url": "${BASE}/",
      "logo": { "@type": "ImageObject", "url": "${BASE}/logo.png", "width": 500, "height": 500 },
      "sameAs": [
        "https://www.facebook.com/746876599362765",
        "https://www.instagram.com/illas_atlanticas_atico/"
      ],
      "description": "Ático vacacional frente a la ría de Arousa en Aguiño (Ribeira, A Coruña). Alojamiento turístico con licencia VUT-CO-007656, gestionado por su propietario.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rúa Francisco Lorenzo Mariño 93, Ático F",
        "addressLocality": "Aguiño, Ribeira",
        "addressRegion": "A Coruña",
        "postalCode": "15965",
        "addressCountry": "ES"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+34606025318",
        "contactType": "reservations",
        "areaServed": "ES",
        "availableLanguage": ["es", "en", "gl"]
      }
    }
    </script>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Illas Atlánticas Ático",
      "url": "${BASE}/",
      "inLanguage": ["es", "en", "gl"]
    }
    </script>`;
}

// Product en las portadas /en/ y /gl/ (la home lo lleva en index.html; Ahrefs marcaba
// «falta el esquema del producto» en la portada EN — audit 7-nov). TODO: traducir
// nombre/descripción cuando se localicen los bloques completos.
function productLd(p: Pagina): string {
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Illas Atlánticas Ático — ático vacacional en Aguiño (Ribeira)",
      "description": "Ático vacacional de 230 m² con terraza panorámica sobre la ría —O Grove enfrente, Sálvora y Ons a la derecha—, a 350 m de la lonja de Aguiño. VUT-CO-007656.",
      "url": "${p.url}",
      "image": "${BASE}/01_hero_portada.webp",
      "brand": { "@type": "Organization", "name": "Illas Atlánticas Ático" },
      "offers": {
        "@type": "Offer",
        "url": "${p.url}",
        "priceCurrency": "EUR",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": 95,
          "minPrice": 95,
          "priceCurrency": "EUR"
        }
      }
    }
    </script>`;
}

function articleLd(p: Pagina): string {
  const a = p.article!;
  const pub = a.datePublished ? `,\n      "datePublished": "${a.datePublished}"` : '';
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "${esc(a.headline)}",
      "description": "${esc(a.description)}",
      "author": { "@type": "${a.author === 'Cuaderno Atlántico' ? 'Organization' : 'Person'}", "name": "${esc(a.author)}" },
      "publisher": { "@type": "Organization", "name": "Illas Atlánticas Ático", "logo": { "@type": "ImageObject", "url": "${BASE}/logo.png" } },
      "mainEntityOfPage": "${p.url}",
      "url": "${p.url}",
      "image": "${a.image ?? `${BASE}/mirador-pedra-da-ra-ribeira-atlantico.webp`}",
      "dateModified": "${HOY}",
      "inLanguage": "${p.lang}"${pub}
    }
    </script>`;
}

/** Blog (listado de /bitacora): fechas legibles por máquina y enlaces a los artículos ES canónicos. */
function blogLd(p: Pagina): string {
  const posts = ARTICLES.filter((a) => a.slug)
    .map((a) => {
      const iso = fechaISO(a.date ?? '');
      const fecha = iso ? `,\n          "datePublished": "${iso}"` : '';
      return `        {
          "@type": "BlogPosting",
          "headline": "${esc(a.title)}",
          "url": "${urlDe('es', `bitacora/${a.slug}`)}",
          "author": { "@type": "Organization", "name": "Cuaderno Atlántico" }${fecha}
        }`;
    })
    .join(',\n');
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Cuaderno de Bitácora",
      "url": "${p.url}",
      "inLanguage": "${p.lang}",
      "blogPost": [
${posts}
      ]
    }
    </script>`;
}

function urlDe(lang: Lang, path: string): string {
  const pref = LANG_URL[lang];
  // 28-dic-2026: raíces idiomáticas SIN barra final (/en, /gl): la variante con
  // barra redirige 301 en el servidor y Google la contaba «página con redirección».
  if (!path) return pref ? `${BASE}/${pref}` : `${BASE}/`;
  const ruta = [pref, path].filter(Boolean).join('/');
  return `${BASE}/${ruta}`;
}

function archivoDe(lang: Lang, path: string): string {
  const pref = LANG_URL[lang];
  const p = path ? `/${path}` : '';
  return `paginas/${pref}${p}/index.html`.replace('paginas//', 'paginas/');
}

function metaDe(lang: Lang, view: (typeof VIEWS)[number]): { title: string; description: string } {
  const raw = view.meta ? view.meta[lang] : (VIEW_META[lang][view.key as string] ?? PAGE_META[lang]);
  return { title: seoTitle(raw.title), description: seoDescription(raw.description) };
}

function alternatesTrilingues(path: string): { lang: string; url: string }[] {
  // 28-dic-2026: restaurado hreflang trilingüe es/en/gl/x-default.
  // Lo que redirigía (y provocaba «página con redirección» en GSC) eran las
  // variantes CON barra final de las raíces idiomáticas (/en/ -> /en, /gl/ -> /gl),
  // no las páginas EN/GL en sí. Los alternates se emiten SIN barra final.
  const u = (lang: Lang) => {
    const raw = urlDe(lang, path);
    return !path && lang !== 'es' ? raw.replace(/\/$/, '') : raw;
  };
  return [
    { lang: 'es', url: u('es') },
    { lang: 'en', url: u('en') },
    { lang: 'gl', url: u('gl') },
    { lang: 'x-default', url: u('es') },
  ];
}

// Contenido estático RICO de la portada (es/en/gl): la casa, condiciones, garantías,
// reseñas con enlace y FAQ — para que Google y las IAs lean la oferta completa sin
// ejecutar JavaScript (antes la portada prerenderizada tenía ~350 palabras).
const GOOGLE_PERFIL = 'https://www.google.com/maps/search/?api=1&query=Illas+Atl%C3%A1nticas+%C3%81tico+Agui%C3%B1o';
function cuerpoHome(lang: Lang): string {
  const H2 = 'style="font-family:Georgia,\'Times New Roman\',serif;font-size:1.25rem;color:#1A3A5C;margin:2rem auto 0.75rem;max-width:44rem;padding:0 1.5rem;"';
  const H3 = 'style="font-family:Georgia,\'Times New Roman\',serif;font-size:1rem;color:#1A3A5C;margin:1.5rem auto 0.5rem;max-width:44rem;padding:0 1.5rem;"';
  const P = 'style="max-width:44rem;margin:0 auto 0.9rem;padding:0 1.5rem;color:#3a4a5c;line-height:1.85;font-size:0.95rem;"';
  const T: Record<Lang, Record<string, string>> = {
    es: {
      casaH: 'La casa', casaP: 'Ático de 230 m² con tres dormitorios, tres baños y terraza panorámica de 50 m² sobre la ría, con O Grove enfrente y Sálvora y Ons a la derecha, en el puerto de Aguiño. Capacidad para 6 personas. Garaje privado (plaza n.º 12), chimenea de leña, bañera de hidromasaje en la suite principal, cama de 200×200 con ventana Velux, TV de 75 pulgadas, despacho con monitor externo y fibra de 1 Gbps con Wi-Fi 6. Café de bienvenida.',
      dondeH: 'Dónde está', dondeP: 'Rúa Francisco Lorenzo Mariño 93, Ático F · 15965 Aguiño (Ribeira, A Coruña). La lonja y el puerto pesquero, a 350 metros a pie — famosos por los percebes de los bajos de Aguiño. Playa a pocos minutos, Corrubedo a 6,5 km, Castro de Baroña a 22 km y Santiago de Compostela a 50 minutos por la autovía AG-11. Vivienda de uso turístico VUT-CO-007656.',
      reservaH: 'Reserva directa: precios y pago', reservaP: 'Desde 95 €/noche (tarifa dinámica por fechas y ocupación; el precio real del mes se muestra en la portada junto al buscador). La limpieza final, la ropa de cama y las toallas están incluidas, sin comisiones de plataforma. Tres tarifas: Flexible (30 % al reservar y 70 % 5 días antes, o 100 % a 30 días o menos), Semiflexible −8 % (100 % al reservar, sin reembolso, un cambio de fecha) y No reembolsable −12 %. Pagos con tarjeta (Stripe) o PayPal mediante enlace seguro. Estancia mínima de 2 noches, suplemento de 12 € por persona y noche a partir de la tercera y fianza de 150 € que se libera 48 horas después de la salida.',
      cancelH: 'Cancelación flexible', cancelP: 'Cancelación gratuita y reembolso del 100 % hasta 24 horas antes de la entrada (17:00). Con menos de 24 horas solo se cobra la primera noche. Entrada a las 17:00 y salida a las 12:00.',
      garH: 'Garantías de la reserva directa', garP: 'Garantía de mejor precio: si en las 24 horas siguientes a tu reserva encuentras la misma estancia más barata en Booking, Airbnb, Vrbo, Expedia o HomeToGo, igualamos el precio y añadimos un 5 % extra. Garantía Sol: de mayo a septiembre, un día con más de 5 horas de lluvia entre las 10:00 y las 20:00 genera un crédito del 15 % de ese día para tu próxima estancia.',
      resH: 'Lo que dicen los huéspedes', resP: 'Calificación oficial 9,4 sobre 10 («Excepcional») en Booking.com con 61 reseñas verificadas: personal 9,5 · servicios 9,4 · confort 9,3 · ubicación 9,1. En Google, 5,0 sobre 5. Puedes comprobarlo en nuestro perfil público.',
      resLink: 'Ver el perfil y las reseñas en Google →',
      faqH: 'Preguntas frecuentes',
      f1q: '¿La cancelación es realmente gratuita?', f1a: 'Sí: hasta 24 horas antes de la entrada (17:00) devolvemos el 100 % de lo pagado, sin preguntas. Es la misma política flexible de los portales, sin sus comisiones.',
      f2q: '¿Cómo pago la reserva?', f2a: 'Tres tarifas: Flexible (30 % al reservar y 70 % 5 días antes, o 100 % a 30 días o menos), Semiflexible −8 % (sin reembolso, un cambio de fecha) y No reembolsable −12 %, con pagos por tarjeta o PayPal mediante enlace seguro.',
      f3q: '¿Admitís mascotas?', f3a: 'Consulta previa: escríbenos antes de reservar y te confirmamos si podemos recibir a tu mascota.',
      f4q: '¿Qué hay cerca de la casa?', f4a: 'La lonja y el puerto a 350 metros, playas a pocos minutos, Corrubedo a 10 minutos en coche y Santiago a 50 minutos. La web incluye guía gastronómica, los precios de la lonja y planes de un día.',
      f5q: '¿Es necesario registrarse?', f5a: 'Sí: por normativa española (RD 933/2021) pedimos el DNI o pasaporte de cada viajero antes de la llegada mediante un enlace seguro (2 minutos por persona).',
    },
    en: {
      casaH: 'The house', casaP: 'A 230 m² penthouse with three bedrooms, three bathrooms and a 50 m² panoramic terrace over the ría, with O Grove ahead and Sálvora and Ons to the right, in the harbour of Aguiño. Sleeps 6. Private garage (space no. 12), wood-burning fireplace, whirlpool bathtub in the main suite, 200×200 bed with Velux window, 75-inch TV, study with external monitor and 1 Gbps fibre with Wi-Fi 6. Welcome coffee.',
      dondeH: 'Location', dondeP: 'Rúa Francisco Lorenzo Mariño 93, Ático F · 15965 Aguiño (Ribeira, A Coruña). The fish market and harbour are 350 metres away on foot — famous for the goose barnacles of the Aguiño reefs. Beach minutes away, Corrubedo 6.5 km, Castro de Baroña 22 km, Santiago de Compostela 50 minutes via the AG-11 motorway. Tourist-use licence VUT-CO-007656.',
      reservaH: 'Direct booking: prices and payment', reservaP: 'From €95/night (dynamic rate by dates and occupancy; the current month\u2019s real price is shown on the homepage next to the booking widget). Final cleaning, bed linen and towels included, no platform commissions. Three rates: Flexible (30% at booking and 70% 5 days before check-in, or 100% within 30 days), Semi-flexible −8% (100% at booking, non-refundable, one date change) and Non-refundable −12%. Card (Stripe) or PayPal via secure link. Minimum stay 2 nights, €12 per person per night from the third guest, €150 damage hold released 48 hours after departure.',
      cancelH: 'Flexible cancellation', cancelP: 'Free cancellation with a 100% refund up to 24 hours before check-in (17:00). With less than 24 hours, only the first night is charged. Check-in 17:00, check-out 12:00.',
      garH: 'Direct booking guarantees', garP: 'Best price guarantee: if within 24 hours of booking you find the same stay cheaper on Booking, Airbnb, Vrbo, Expedia or HomeToGo, we match the price and add an extra 5%. Sun Guarantee: from May to September, a day with more than 5 hours of rain between 10:00 and 20:00 earns a 15% credit of that day for your next stay.',
      resH: 'What guests say', resP: 'Official rating 9.4/10 («Exceptional») on Booking.com with 61 verified reviews: staff 9.5 · facilities 9.4 · comfort 9.3 · location 9.1. On Google, 5.0 out of 5. Check it on our public profile.',
      resLink: 'See the profile and reviews on Google →',
      faqH: 'Frequently asked questions',
      f1q: 'Is cancellation really free?', f1a: 'Yes: up to 24 hours before check-in (17:00) we refund 100% of what you paid, no questions. The same flexible policy as the portals, without their commissions.',
      f2q: 'How do I pay?', f2a: 'Three rates: Flexible (30% at booking and 70% 5 days before check-in, or 100% within 30 days), Semi-flexible −8% (non-refundable, one date change) and Non-refundable −12%, paid by card or PayPal via secure link.',
      f3q: 'Do you allow pets?', f3a: 'On request: write to us before booking and we will confirm whether we can welcome your pet.',
      f4q: 'What is near the house?', f4a: 'The fish market and harbour 350 m away, beaches within minutes, Corrubedo 10 minutes by car, Santiago 50 minutes. The website includes a food guide, live fish market and one-day plans.',
      f5q: 'Do I need to register?', f5a: 'Yes: under Spanish law (RD 933/2021) we collect the ID or passport of every traveller before arrival via a secure link (2 minutes per person).',
    },
    gl: {
      casaH: 'A casa', casaP: 'Ático de 230 m² con tres dormitorios, tres baños e terraza panorámica de 50 m² sobre a ría, con O Grove enfronte e Sálvora e Ons á dereita, no porto de Aguiño. Capacidade para 6 persoas. Garaxe privado (praza n.º 12), cheminea de leña, bañeira de hidromasaxe na suite principal, cama de 200×200 con ventá Velux, TV de 75 polgadas, despacho con monitor externo e fibra de 1 Gbps con Wi-Fi 6. Café de benvida.',
      dondeH: 'Onde está', dondeP: 'Rúa Francisco Lorenzo Mariño 93, Ático F · 15965 Aguiño (Ribeira, A Coruña). A lonxa e o porto pesqueiro, a 350 metros a pé — famosos polos percebes dos baixos de Aguiño. Praia a poucos minutos, Corrubedo a 6,5 km, Castro de Baroña a 22 km e Santiago de Compostela a 50 minutos pola autovía AG-11. Vivenda de uso turístico VUT-CO-007656.',
      reservaH: 'Reserva directa: prezos e pagamento', reservaP: 'Desde 95 €/noite (tarifa dinámica por datas e ocupación; o prezo real do mes móstrase na portada xunto ao buscador). A limpeza final, a roupa de cama e as toallas están incluídas, sen comisións de plataforma. Tres tarifas: Flexible (30 % ao reservar e 70 % 5 días antes, ou 100 % a 30 días ou menos), Semiflexible −8 % (100 % ao reservar, sen reembolso, un cambio de data) e Non reembolsable −12 %. Pagamentos con tarxeta (Stripe) ou PayPal mediante ligazón segura. Estancia mínima de 2 noites, suplemento de 12 € por persoa e noite a partir da terceira e fianza de 150 € que se libera 48 horas despois da saída.',
      cancelH: 'Cancelación flexible', cancelP: 'Cancelación gratuíta e reembolso do 100 % ata 24 horas antes da entrada (17:00). Con menos de 24 horas só se cobra a primeira noite. Entrada ás 17:00 e saída ás 12:00.',
      garH: 'Garantías da reserva directa', garP: 'Garantía de mellor prezo: se nas 24 horas seguintes á túa reserva atopas a mesma estadía máis barata en Booking, Airbnb, Vrbo, Expedia ou HomeToGo, igualamos o prezo e engadimos un 5 % extra. Garantía Sol: de maio a setembro, un día con máis de 5 horas de chuvia entre as 10:00 e as 20:00 xera un crédito do 15 % dese día para a túa próxima estadía.',
      resH: 'O que din os hóspedes', resP: 'Cualificación oficial 9,4 sobre 10 («Excepcional») en Booking.com con 61 recensións verificadas: persoal 9,5 · servizos 9,4 · confort 9,3 · localización 9,1. En Google, 5,0 sobre 5. Podes comprobalo no noso perfil público.',
      resLink: 'Ver o perfil e as recensións en Google →',
      faqH: 'Preguntas frecuentes',
      f1q: 'A cancelación é realmente gratuíta?', f1a: 'Si: ata 24 horas antes da entrada (17:00) devolvemos o 100 % do pagado, sen preguntas. É a mesma política flexible dos portais, sen as súas comisións.',
      f2q: 'Como pago a reserva?', f2a: 'Tres tarifas: Flexible (30 % ao reservar e 70 % 5 días antes, ou 100 % a 30 días ou menos), Semiflexible −8 % (sen reembolso, un cambio de data) e Non reembolsable −12 %, con pagamentos por tarxeta ou PayPal mediante ligazón segura.',
      f3q: 'Admitides mascotas?', f3a: 'Consulta previa: escríbenos antes de reservar e confirmámosche se podemos recibir a túa mascota.',
      f4q: 'Que hai preto da casa?', f4a: 'A lonxa e o porto a 350 metros, praias a poucos minutos, Corrubedo a 10 minutos en coche e Santiago a 50 minutos. A web inclúe guía gastronómica, os prezos da lonxa e plans dun día.',
      f5q: 'É necesario rexistrarse?', f5a: 'Si: por normativa española (RD 933/2021) pedimos o DNI ou pasaporte de cada viaxeiro antes da chegada mediante unha ligazón segura (2 minutos por persoa).',
    },
  };
  const b = (k: string) => T[lang][k] ?? T.es[k];
  const faqs = [[b('f1q'), b('f1a')], [b('f2q'), b('f2a')], [b('f3q'), b('f3a')], [b('f4q'), b('f4a')], [b('f5q'), b('f5a')]];
  return (
    `<h2 ${H2}>${b('casaH')}</h2><p ${P}>${b('casaP')}</p>` +
    `<h2 ${H2}>${b('dondeH')}</h2><p ${P}>${b('dondeP')}</p>` +
    `<h2 ${H2}>${b('reservaH')}</h2><p ${P}>${b('reservaP')}</p>` +
    `<h2 ${H2}>${b('cancelH')}</h2><p ${P}>${b('cancelP')}</p>` +
    `<h2 ${H2}>${b('garH')}</h2><p ${P}>${b('garP')}</p>` +
    `<h2 ${H2}>${b('resH')}</h2><p ${P}>${b('resP')}</p>` +
    `<p ${P}><a href="${GOOGLE_PERFIL}" rel="noopener" style="color:#1A3A5C;">${b('resLink')}</a> &nbsp;·&nbsp; <a href="${RESERVA}" rel="noopener" style="color:#1A3A5C;">${lang === 'en' ? 'Check dates and book →' : lang === 'gl' ? 'Comprobar datas e reservar →' : 'Comprobar fechas y reservar →'}</a></p>` +
    `<h2 ${H2}>${b('faqH')}</h2>` +
    faqs.map(([q, a]) => `<h3 ${H3}>${q}</h3><p ${P}>${a}</p>`).join('')
  );
}

const paginas: Pagina[] = [];

// 1. Portada (3 idiomas)
for (const lang of LANGS) {
  const url = urlDe(lang, '');
  paginas.push({
    archivo: archivoDe(lang, ''),
    url,
    lang,
    title: seoTitle(PAGE_META[lang].title),
    description: seoDescription(PAGE_META[lang].description),
    h1: lang === 'es'
      ? 'El Atlántico a tus pies — ático vacacional en Aguiño (Ribeira, Galicia)'
      : lang === 'en'
        ? 'The Atlantic at your feet — vacation penthouse in Aguiño (Ribeira, Galicia)'
        : 'O Atlántico aos teus pés — ático vacacional en Aguiño (Ribeira, Galicia)',
    intro: lang === 'es'
      ? 'Tres dormitorios, tres baños y terraza panorámica sobre la ría —enfrente, O Grove; a la derecha, Sálvora y Ons—, a cinco minutos de la lonja de Aguiño.'
      : lang === 'en'
        ? 'Three bedrooms, three bathrooms and a panoramic terrace over the ría — O Grove ahead; Sálvora and Ons to the right —, five minutes from the Aguiño fish market.'
        : 'Tres dormitorios, tres baños e terraza panorámica sobre a ría —enfronte, O Grove; á dereita, Sálvora e Ons—, a cinco minutos da lonxa de Aguiño.',
    alternates: alternatesTrilingues(''),
    breadcrumb: [],
    listaArticulos: listaArticulosHtml(lang),
    cuerpo: cuerpoHome(lang),
  });
}

// 2. Vistas trilingües
// Guías editoriales con schema Article (posicionamiento en respuestas de IA).
// Se excluyen: bitacora (índice/listado), legal, condiciones, planificador (herramienta), club, colaboraciones.
const GUÍAS_CON_ARTICLE = new Set(['puente', 'lonja', 'gastronomia', 'gastronomia/ribeira', 'gastronomia/metodologia', 'musica', 'vinos']);
for (const view of VIEWS) {
  for (const lang of LANGS) {
    const meta = metaDe(lang, view);
    const url = urlDe(lang, view.path);
    paginas.push({
      archivo: archivoDe(lang, view.path),
      url,
      lang,
      title: meta.title,
      description: meta.description,
      h1: meta.title.replace(/\s*[·|]\s*Illas Atlánticas Ático\s*$/, ''),
      intro: meta.description,
      alternates: alternatesTrilingues(view.path),
      breadcrumb: [
        { name: 'Illas Atlánticas Ático', url: `${BASE}/` },
        { name: view.path.split('/')[0], url: urlDe(lang, view.path.split('/')[0]) },
      ],
      cuerpo: cuerpoVista(lang, view.key ?? ''),
      article: GUÍAS_CON_ARTICLE.has(view.path)
        ? { headline: meta.title, description: meta.description, author: 'Cuaderno Atlántico', datePublished: GUÍA_FECHA[view.path] ?? '2026-09-01' }
        : undefined,
    });
  }
}

// 3. Artículos: solo ES como canónico; las rutas /en/ y /gl/ sirven el MISMO html
//    (contenido ES — getArticles cae al ES) con canonical hacia la URL ES.

/** Enlaces «Para seguir leyendo» del artículo como HTML estático: la malla interna
 *  artículo→artículo debe ser rastreable SIN JavaScript (REGRESO 19-dic: los bloques
 *  related solo vivían en React y el rastreador veía 0 enlaces de artículo a artículo). */
function relHtml(artId: string): string {
  const md = REL[artId];
  if (!md) return '';
  const items: string[] = [];
  for (const linea of md.split('\n')) {
    const m = linea.trim().match(/^-\s*\[([^\]]+)\]\(([^)]+)\)/);
    if (!m) continue;
    const ancla = m[1].replace(/\*\*/g, '').trim();
    const ruta = m[2];
    if (!ancla || !ruta.startsWith('/')) continue;
    items.push(`<li><a href="${esc(ruta)}" style="color:#1A3A5C;text-decoration:underline;">${esc(ancla)}</a></li>`);
  }
  if (items.length === 0) return '';
  return `<section style="max-width:44rem;margin:2rem auto 0;padding:0 1.5rem;font-family:Georgia,'Times New Roman',serif;">
<h2 style="font-size:1.25rem;color:#1A3A5C;margin:0 0 0.5rem;">Para seguir leyendo</h2>
<ul style="list-style:none;margin:0;padding:0;font-size:0.95rem;color:#3a4a5c;line-height:1.9;">${items.join('')}</ul>
</section>`;
}

/** Markdown mínimo → HTML para el cuerpo estático de los artículos (parrafos,
 *  ## encabezados, listas -/1., negritas, cursivas y enlaces). */
function mdHtml(md: string): string {
  const escHtml = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (x: string) =>
    escHtml(x)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:#1A3A5C;text-decoration:underline;">$1</a>');
  const out: string[] = [];
  let lista: 'ul' | 'ol' | null = null;
  let parrafo: string[] = [];
  const cerrarLista = () => { if (lista) { out.push(`</${lista}>`); lista = null; } };
  const cerrarParrafo = () => { if (parrafo.length) { out.push(`<p style="max-width:44rem;margin:0.6rem auto;padding:0 1.5rem;font-family:Georgia,'Times New Roman',serif;font-size:1rem;color:#3a4a5c;line-height:1.75;">${parrafo.join(' ')}</p>`); parrafo = []; } };
  for (const linea of md.split('\n')) {
    const t = linea.trim();
    if (!t) { cerrarLista(); cerrarParrafo(); continue; }
    const h = t.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      cerrarLista(); cerrarParrafo();
      const n = h[1].length;
      out.push(`<h${n} style="max-width:44rem;margin:1.6rem auto 0.4rem;padding:0 1.5rem;font-family:Georgia,'Times New Roman',serif;font-size:1.35rem;color:#1A3A5C;">${inline(h[2])}</h${n}>`);
      continue;
    }
    const ul = t.match(/^[-•]\s+(.*)$/);
    const ol = t.match(/^\d+\.\s+(.*)$/);
    if (ul || ol) {
      cerrarParrafo();
      const tipo: 'ul' | 'ol' = ul ? 'ul' : 'ol';
      if (lista !== tipo) { cerrarLista(); lista = tipo; out.push(`<${tipo} style="max-width:42rem;margin:0.4rem auto;padding:0 2.5rem;font-family:Georgia,'Times New Roman',serif;font-size:1rem;color:#3a4a5c;line-height:1.75;list-style:${tipo === 'ul' ? 'disc' : 'decimal'};">`); }
      out.push(`<li>${inline((ul ?? ol)![1])}</li>`);
      continue;
    }
    cerrarLista();
    parrafo.push(inline(t));
  }
  cerrarLista(); cerrarParrafo();
  return out.join('\n');
}

for (const art of ARTICLES) {
  if (!art.slug) continue;
  const path = `bitacora/${art.slug}`;
  const urlEs = urlDe('es', path);
  for (const lang of LANGS) {
    const key = `art.${art.id}`;
    const trad = TRANSLATIONS[`${key}.content`];
    const titulo = trc(`${key}.title`, lang, art.title);
    const excerpt = trc(`${key}.excerpt`, lang, art.excerpt);
    const contenidoMd = trad && trad[lang] ? trad[lang] : art.content;
    const cuerpo = mdHtml(contenidoMd);
    paginas.push({
      archivo: archivoDe(lang, path),
      url: urlDe(lang, path),
      lang,
      title: seoTitle(titulo),
      description: seoDescription(excerpt),
      h1: titulo,
      intro: excerpt,
      cuerpo,
      alternates: [
        { lang: 'es', url: urlEs },
        { lang: 'en', url: urlDe('en', path) },
        { lang: 'gl', url: urlDe('gl', path) },
        { lang: 'x-default', url: urlEs },
      ],
      breadcrumb: [
        { name: 'Illas Atlánticas Ático', url: `${BASE}/` },
        { name: 'Cuaderno de Bitácora', url: `${BASE}/bitacora` },
        { name: titulo, url: urlDe(lang, path) },
      ],
      article: {
        headline: titulo,
        description: excerpt,
        author: art.author ?? 'Cuaderno Atlántico',
        datePublished: fechaISO(art.date),
      },
    });
  }
}

// 4. Lista estática de artículos en las carcasas de /bitacora (enlaces entrantes reales a los 16)
for (const p of paginas) {
  if (p.url === urlDe(p.lang, 'bitacora')) {
    p.listaArticulos = listaArticulosHtml(p.lang);
  }
}

// 4b. Título ≠ H1: si coinciden, el título añade la marca (mejor lectura para Google).
for (const p of paginas) {
  if (p.title === p.h1) p.title = seoTitleConMarca(p.title);
}

// ---------- cuerpo estático por vista ----------
// Refuerzo de contenido para las vistas cuyo texto vive en React: los rastreadores
// sin JS ven contenido real desde el primer byte (React lo reemplaza al hidratar).
function cuerpoVista(lang: Lang, key: string): string {
  const P = 'style="max-width:44rem;margin:0 auto 0.45rem;padding:0 1.5rem;font-family:Georgia,\'Times New Roman\',serif;font-size:0.95rem;color:#3a4a5c;line-height:1.6;"';
  const H = 'style="max-width:44rem;margin:1.3rem auto 0.5rem;padding:0 1.5rem;font-family:Georgia,\'Times New Roman\',serif;font-size:1.1rem;color:#1A3A5C;"';
  const L = 'style="max-width:44rem;margin:0 auto 1.5rem;padding:0 1.5rem 0 2.4rem;font-family:Georgia,\'Times New Roman\',serif;font-size:0.95rem;color:#3a4a5c;line-height:1.75;"';
  const A = 'style="color:#1A3A5C;"';
  const pref = LANG_URL[lang] ? `/${LANG_URL[lang]}` : '';
  const v = (p: string) => (p ? `${pref}/${p}` : (pref || '/'));
  const a = (href: string, texto: string) => `<a href="${href}" ${A}>${texto}</a>`;
  const p = (txt: string) => `<p ${P}>${txt}</p>`;
  const li = (txt: string) => `<li>${txt}</li>`;

  const T: Record<string, Record<string, string>> = {
    legalT: {
      es: 'Illas Atlánticas Ático es una vivienda de uso turístico inscrita en el Rexistro de Empresas e Actividades Turísticas de la Xunta de Galicia con el número VUT-CO-007656, sita en Rúa Francisco Lorenzo Mariño 93, Aguiño (Ribeira, A Coruña). Propietario: Fernando Martínez Piñeiro. NIF: 35444540E. Reservas y atención: info@illasatlanticasatico.es · +34 606 025 318. Los datos personales de las reservas se tratan conforme al RGPD y se comunican a las autoridades según la normativa española de hospedaje.',
      en: 'Illas Atlánticas Ático is a holiday home registered in the Xunta de Galicia tourism registry under number VUT-CO-007656, at Rúa Francisco Lorenzo Mariño 93, Aguiño (Ribeira, A Coruña). Owner: Fernando Martínez Piñeiro. Bookings and guest care: info@illasatlanticasatico.es · +34 606 025 318. Personal data from bookings is processed under the GDPR and reported to the authorities as Spanish lodging law requires.',
      gl: 'Illas Atlánticas Ático é unha vivenda de uso turístico inscrita no Rexistro de Empresas e Actividades Turísticas da Xunta de Galicia co número VUT-CO-007656, sita na Rúa Francisco Lorenzo Mariño 93, Aguiño (Ribeira, A Coruña). Propietario: Fernando Martínez Piñeiro. Reservas e atención: info@illasatlanticasatico.es · +34 606 025 318. Os datos persoais das reservas trátanse conforme ao RGPD e comunícanse ás autoridades segundo a normativa española de hospedaxe.',
    },
    condT: {
      es: 'Las reglas de la casa, claras y por escrito: entrada a partir de las 17:00 y salida antes de las 12:00, porque los 230 m² se limpian a fondo entre estancias; ocupación máxima de 6 personas; estancia mínima de 2 noches de noviembre a febrero; señal del 30 % al reservar y el resto antes de la llegada; registro de todos los huéspedes conforme a la normativa española.',
      en: 'The house rules, clear and in writing: check-in from 17:00 and check-out before 12:00, because the 230 m² are thoroughly cleaned between stays; maximum occupancy 6 people; minimum stay 2 nights from November to February; 30% deposit at booking with the rest before arrival; registration of every guest as Spanish law requires.',
      gl: 'As regras da casa, claras e por escrito: entrada a partir das 17:00 e saída antes das 12:00, porque os 230 m² se limpan a fondo entre estancias; ocupación máxima de 6 persoas; estancia mínima de 2 noites de novembro a febreiro; sinal do 30 % ao reservar e o resto antes da chegada; rexistro de todos os hóspedes conforme á normativa española.',
    },
    clubT: {
      es: 'El Club de Huéspedes tiene dos ventajas sin cuotas: un 5 % de descuento en tu primera reserva directa solo por registrarte, y un 10 % en crédito por cada amigo que traigas una vez te hayas alojado. El alta es gratis en esta misma página y el código del 5 % llega al momento. Condiciones completas aquí abajo.',
      en: 'The Guest Club has two no-fee benefits: 5 % off your first direct booking just for registering, and 10 % credit for every friend you bring once you have stayed. Signing up is free on this very page and the 5 % code arrives instantly. Full terms below.',
      gl: 'O Club de Hóspedes ten dúas vantaxes sen cotas: un 5 % de desconto na túa primeira reserva directa só por rexistrarte, e un 10 % en crédito por cada amigo que traias unha vez te aloxes. A alta é gratis nesta mesma páxina e o código do 5 % chega ao momento. Condicións completas aquí abaixo.',
    },
    metodT: {
      es: 'El Índice Atlántico puntúa la gastronomía del Barbanza con método abierto y auditable: puntuaciones de fuentes públicas, ponderadas y verificables, nunca una opinión a puerta cerrada. El Índice G aplica la misma filosofía al vino gallego: G = P̂ − 1,5·σ, con cada nota enlazada a su ficha pública.',
      en: 'The Índice Atlántico scores the gastronomy of the Barbanza with an open, auditable method: scores from public sources, weighted and verifiable, never an opinion behind closed doors. The Índice G applies the same philosophy to Galician wine: G = P̂ − 1.5·σ, with every note linked to its public listing.',
      gl: 'O Índice Atlántico puntúa a gastronomía do Barbanza con método aberto e auditable: puntuacións de fontes públicas, ponderadas e verificables, nunca unha opinión a porta pechada. O Índice G aplica a mesma filosofía ao viño galego: G = P̂ − 1,5·σ, con cada nota ligada á súa ficha pública.',
    },
    colabT: {
      es: 'Aquí viven las colaboraciones de Illas Atlánticas Ático: medios y blogs que cuentan Aguiño, con intercambio de enlaces y contenidos, sin pagos por enlace ni reseñas de compromiso. Si escribes sobre el Barbanza, escríbenos.',
      en: 'This is the home of Illas Atlánticas Ático collaborations: media and blogs telling Aguiño, with link and content exchanges — no paid links, no obligation reviews. If you write about the Barbanza, write to us.',
      gl: 'Aquí viven as colaboracións de Illas Atlánticas Ático: medios e blogs que contan Aguiño, con intercambio de ligazóns e contidos, sen pagos por ligazón nin reseñas de compromiso. Se escribes sobre o Barbanza, escríbenos.',
    },
    vinT: {
      es: 'El Índice G agrega las puntuaciones públicas de Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast y la Guía de Vinos ABC sobre las cinco denominaciones de origen de Galicia — Rías Baixas, Ribeiro, Ribeira Sacra, Monterrei y Valdeorras — con método reproducible: cada nota se acerca a una referencia gallega conforme más fuentes independientes la confirman; los concursos de inscripción quedan fuera. Bandas: Excepcional ≥ 93 · Sobresaliente ≥ 90 · Muy bueno ≥ 87 · Bueno ≥ 84. Cada nota enlaza a su ficha pública.',
      en: 'The Índice G aggregates the public scores of Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast and the ABC wine guide across the five Galician denominations — Rías Baixas, Ribeiro, Ribeira Sacra, Monterrei and Valdeorras — with a reproducible method: each score moves towards a Galician reference as more independent sources confirm it; pay-to-enter competitions are excluded. Bands: Exceptional ≥ 93 · Superb ≥ 90 · Very good ≥ 87 · Good ≥ 84. Every note links to its public listing.',
      gl: 'O Índice G agrega as puntuacións públicas de Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast e a Guía de Viños ABC sobre as cinco denominacións de orixe de Galicia — Rías Baixas, Ribeiro, Ribeira Sacra, Monterrei e Valdeorras — con método reproducible: cada nota achégase a unha referencia galega conforme máis fontes independentes a confirman; os concursos de inscrición quedan fóra. Bandas: Excepcional ≥ 93 · Sobresaínte ≥ 90 · Moi bo ≥ 87 · Bo ≥ 84. Cada nota liga á súa ficha pública.',
    },
    topH: { es: 'Los diez mejor puntuados hoy', en: 'Today\u2019s top ten', gl: 'Os dez mellor puntuados hoxe' },
    porDOH: { es: 'Todas las fichas, por denominación de origen', en: 'All listings, by denomination of origin', gl: 'Todas as fichas, por denominación de orixe' },
    datoUnicoL: { es: 'Dato único · G provisional', en: 'Single source · provisional G', gl: 'Dato único · G provisional' },
    historicaL: { es: 'Añada histórica', en: 'Historic vintage', gl: 'Anada histórica' },
    sinG: { es: 'sin G todavía', en: 'no G yet', gl: 'sen G aínda' },
    vinL1: { es: 'Cómo puntuamos', en: 'How we score', gl: 'Como puntuamos' },
    vinL2: { es: 'Gastronomía del Barbanza', en: 'Barbanza gastronomy', gl: 'Gastronomía do Barbanza' },
    legL: { es: 'Condiciones de reserva', en: 'Booking conditions', gl: 'Condicións de reserva' },
    bitL: { es: 'Cuaderno de Bitácora', en: 'Logbook', gl: 'Caderno de Bitácora' },
    pueL: { es: 'Puente de Mando', en: 'Bridge Deck', gl: 'Ponte de Mando' },
    planL: { es: 'Atalaia', en: 'Atalaia', gl: 'Atalaia' },
    lonjL: { es: 'Lonja · precios', en: 'Market prices', gl: 'Lonxa · prezos' },
    musL: { es: 'Música gallega', en: 'Galician music', gl: 'Música galega' },
    cluL: { es: 'Club de Huéspedes', en: 'Guest Club', gl: 'Club de Hóspedes' },
    vinG: { es: 'Índice G · Guía de vinos', en: 'Índice G · Wine guide', gl: 'Índice G · Guía de viños' },
    puenT: {
      es: 'El Puente de Mando reúne en una pantalla los datos que cambian el día: estado del mar, mareas y precios de la lonja de Aguiño, siempre de fuentes oficiales y públicas. Lo que el huésped necesita para salir a la calle, sin buscar en diez sitios.',
      en: 'The Bridge Deck brings together the data that changes the day: sea state, tides and Aguiño fish market prices, always from official public sources. What a guest needs before stepping out, without searching ten different sites.',
      gl: 'A Ponte de Mando reúne nunha pantalla os datos que cambian o día: estado do mar, mareas e prezos da lonxa de Aguiño, sempre de fontes oficiais e públicas. O que o hóspede precisa antes de saír á rúa, sen buscar en dez sitios.',
    },
    planT: {
      es: 'Planes de un día por el Barbanza: rutas, playas, miradores y mesa, combinados para que cuadren horarios y mareas. Itinerarios pensados por alguien que vive aquí.',
      en: 'One-day plans around the Barbanza: routes, beaches, viewpoints and good tables, combined so times and tides fit. Itineraries put together by someone who lives here.',
      gl: 'Plans dun día polo Barbanza: rutas, praias, miradoiros e mesa, combinados para que cadren horarios e mareas. Itinerarios pensados por alguén que vive aquí.',
    },
    bitT: {
      es: 'El Cuaderno de Bitácora cuenta la vida del ático y de Aguiño: la ingeniería de la casa, las leyendas de las islas, la lonja y el mar. Entradas nuevas cada temporada.',
      en: 'The Logbook tells the life of the penthouse and Aguiño: the engineering of the house, the island legends, the fish market and the sea. New entries every season.',
      gl: 'O Caderno de Bitácora conta a vida do ático e de Aguiño: a enxeñaría da casa, as lendas das illas, a lonxa e o mar. Entradas novas cada tempada.',
    },
    lonjT: {
      es: 'La lonja de Aguiño está a 350 metros del portal: la subasta de cada día, según la marea, con fama de los mejores percebes de la ría. En esta página, los precios reales del marisco, con la fecha de cada subasta.',
      en: 'The Aguiño fish market sits 350 metres from the front door: a daily auction ruled by the tide, famous for the finest goose barnacles of the ría. This page shows real seafood prices, each with its auction date.',
      gl: 'A lonxa de Aguiño está a 350 metros do portal: a poxa de cada día, segundo a marea, con fama dos mellores percebes da ría. Nesta páxina, os prezos reais do marisco, coa data de cada poxa.',
    },
    gastT: {
      es: 'La gastronomía del Barbanza, medida con el Índice Atlántico: puntuaciones de fuentes públicas, ponderadas y enlazables, nunca una opinión a puerta cerrada. Marisco, mesa y vinos de las cinco denominaciones gallegas.',
      en: 'Barbanza gastronomy, measured with the Índice Atlántico: scores from public sources, weighted and linkable, never an opinion behind closed doors. Seafood, tables and the wines of the five Galician denominations.',
      gl: 'A gastronomía do Barbanza, medida co Índice Atlántico: puntuacións de fontes públicas, ponderadas e ligables, nunca unha opinión a porta pechada. Marisco, mesa e viños das cinco denominacións galegas.',
    },
    musT: {
      es: 'Música gallega para la estancia: playlists y artistas de aquí, del folk al nuevo sonido gallego. Lo que suena en la terraza al caer la tarde.',
      en: 'Galician music for the stay: playlists and artists from here, from folk to the new Galician sound. What plays on the terrace as evening falls.',
      gl: 'Música galega para a estancia: playlists e artistas de aquí, do folk ao novo son galego. O que soa na terraza ao caer a tarde.',
    },
  };

  const b = (k: string) => T[k][lang] ?? T[k].es;
  const banda = (g: number) => bandaLabel(g, lang);

  if (key === 'puente') return p(b('puenT')) + p(`${a(v('planificador'), b('planL'))} → &nbsp;·&nbsp; ${a(v('lonja'), b('lonjL'))} →`);
  if (key === 'planificador') return p(b('planT')) + p(`${a(v('gastronomia'), b('vinL2'))} → &nbsp;·&nbsp; ${a(v('bitacora'), b('bitL'))} →`);
  if (key === 'bitacora') return p(b('bitT')) + p(`${a(v('lonja'), b('lonjL'))} → &nbsp;·&nbsp; ${a(v('vinos'), b('vinG'))} →`);
  if (key === 'lonja') return p(b('lonjT')) + p(`${a(v('puente'), b('pueL'))} → &nbsp;·&nbsp; ${a(v('gastronomia'), b('vinL2'))} →`);
  if (key === 'gastronomia') return p(b('gastT')) + p(`${a(v('gastronomia/metodologia'), b('vinL1'))} → &nbsp;·&nbsp; ${a(v('vinos'), b('vinG'))} →`);
  if (key === 'musica') return p(b('musT')) + p(`${a(v('club'), b('cluL'))} → &nbsp;·&nbsp; ${a(v('bitacora'), b('bitL'))} →`);
  if (key === 'gastronomia/ribeira') {
    const intro = {
      es: 'La ciudad grande de la ría, a diez minutos del ático. Estas son las fichas de Ribeira de nuestra guía gastronómica — las direcciones y teléfonos verificados uno a uno con fuentes públicas (web del local, directorio de Turismo de Ribeira y Google Maps). Sin patrocinios: los datos son los que son, y los sitios en verificación se marcan como tales.',
      en: 'The big town of the ría, ten minutes from the penthouse. These are the Ribeira entries of our food guide — every address and phone checked one by one against public sources (the restaurant\u2019s own website, the Ribeira tourism directory and Google Maps). No sponsorships: the data is what it is, and places still being verified are flagged as such.',
      gl: 'A cidade grande da ría, a dez minutos do ático. Estas son as fichas de Ribeira da nosa guía gastronómica — os enderezos e teléfonos verificados un a un con fontes públicas (web do local, directorio de Turismo de Ribeira e Google Maps). Sen patrocinios: os datos son os que son, e os sitios en verificación márcanse como tales.',
    }[lang] ?? '';
    const lista = [
      ['Beizos Gastrobar', 'Rúa Diego Delicado, 4 bajo B'],
      ['Casa Fontao', 'Avda. da Coruña, 149'],
      ['Restaurante Náutico', 'Puerto Deportivo, s/n · planta 1ª'],
      ['A Bodega', 'Rúa Cristóbal Colón, 1'],
      ['Bodegón Castelao', 'Avda. do Malecón, 55'],
      ['Tapería A Recoveira', 'Rúa Alcalá Galiano, 4 bajo'],
      ['Mesón Albariño', 'Xarás, 7'],
      ['Bar O Porto', 'Muelle Comercial, s/n'],
      ['El Golimbreo', 'Rúa Campo de Marte, 7'],
      ['Vinoteca Abuela Gloria', 'Rúa do Sal, 3'],
      ['Bar Cafetería A Fonte', 'Mosqueiros, 40 · Castiñeiras'],
      ['O Timón', 'Estrada Xeral, 166 · Castiñeiras'],
      ['Chiringuito Pedra Pateira', 'Rúa Manzanares, 83'],
      ['A Barbecho', 'Rúa Norte, 22 · Palmeira'],
      ['Marisquería Garsán', 'Camiño Rueiro, 21 · Palmeira'],
    ];
    const items = lista.map(([n, d]) => `<li><strong>${esc(n)}</strong> — ${esc(d)}</li>`).join('');
    return p(intro) + `<ul style="max-width:44rem;margin:0 auto 1.5rem;padding:0 1.5rem;list-style:none;text-align:center;color:#3a4a5c;line-height:1.9;">${items}</ul>` + p(`${a(v('gastronomia'), b('vinL2'))} → &nbsp;·&nbsp; ${a(v('gastronomia/metodologia'), b('vinL1'))} →`);
  }
  if (key === 'vinos') {
    const top = VINOS.filter((x) => x.g !== null).slice(0, 10);
    const items = top.map((x, i) =>
      li(`${i + 1}. <strong>${esc(x.nombre)}</strong> ${x.anada ? esc(x.anada) : ''} — ${esc(x.bodega)} (${esc(x.do)}) · ${x.g} · ${banda(x.g as number)}`)
    ).join('\n');
    // Catálogo COMPLETO en el HTML estático, agrupado por D.O. — la larga cola
    // («Sorte O Soro puntuación», «mejores albariños de tal subzona»…) vive aquí:
    // sin esto, Google solo veía el top-10 y no tenía dónde posicionar las fichas.
    const orden = ['Rías Baixas', 'Ribeiro', 'Ribeira Sacra', 'Monterrei', 'Valdeorras'];
    const grupos = orden.map((do_) => {
      const vinos = VINOS.filter((x) => x.do === do_).sort((a, b) => (b.g ?? -1) - (a.g ?? -1));
      if (!vinos.length) return '';
      const filas = vinos.map((x) => {
        const estado = x.g === null
          ? ` <em>${b('historicaL')}</em>`
          : x.nf === 1 ? ` <em>${b('datoUnicoL')}</em>` : '';
        const nota = x.nota ? ` — <small>${esc(x.nota)}</small>` : '';
        const fuentes = x.fuentes && x.fuentes.length
          ? ` <small>${x.fuentes.map((f) => `<a href="${esc(f.url)}" rel="noopener">${esc(f.fn)}${f.raw !== null ? ' ' + f.raw : ''}${f.anada ? ' ' + esc(f.anada) : ''}</a>`).join(' · ')}</small>`
          : '';
        const gTxt = x.g !== null ? `<strong>G ${x.g}</strong> · ${banda(x.g)}` : b('sinG');
        const bodega = x.bodega_url
          ? `<a href="${esc(x.bodega_url)}" rel="noopener">${esc(x.bodega)}</a>`
          : esc(x.bodega);
        return li(`${esc(x.nombre)} ${x.anada ? esc(x.anada) + ' · ' : ''}${bodega}${x.subzona ? ' · ' + esc(x.subzona) : ''} — ${gTxt}${estado}${nota}${fuentes}`);
      }).join('\n');
      return `<h3 ${H}>${esc(do_)} · ${vinos.length}</h3><ul ${L}>\n${filas}\n</ul>`;
    }).join('\n');
    return p(b('vinT')) + `<h2 ${H}>${b('topH')}</h2><ol ${L}>\n${items}\n</ol>` +
      `<h2 ${H}>${b('porDOH')}</h2>\n${grupos}` +
      p(`${a(v('gastronomia/metodologia'), b('vinL1'))} → &nbsp;·&nbsp; ${a(v('gastronomia'), b('vinL2'))} →`);
  }
  if (key === 'legal') return p(b('legalT')) + p(`${a(v('condiciones'), b('legL'))} → &nbsp;·&nbsp; ${a(v('bitacora'), b('bitL'))} →`);
  if (key === 'condiciones') return p(b('condT')) + p(`${a(v('legal'), lang === 'en' ? 'Legal notice' : lang === 'gl' ? 'Aviso legal' : 'Aviso legal')} → &nbsp;·&nbsp; ${a(v('club'), lang === 'en' ? 'Guest Club' : 'Club de Huéspedes')} →`);
  if (key === 'club') return p(b('clubT')) + p(`${a(v('condiciones'), b('legL'))} → &nbsp;·&nbsp; ${a(v('vinos'), lang === 'en' ? 'Wine guide' : 'Guía de vinos')} →`);
  if (key === 'metodologia') return p(b('metodT')) + p(`${a(v('vinos'), lang === 'en' ? 'Wine guide' : 'Guía de vinos')} → &nbsp;·&nbsp; ${a(v('gastronomia'), b('vinL2'))} →`);
  if (key === 'colaboraciones') return p(b('colabT')) + p(`${a(v('bitacora'), b('bitL'))} → &nbsp;·&nbsp; ${a(v('vinos'), lang === 'en' ? 'Wine guide' : 'Guía de vinos')} →`);
  return '';
}

// Bloque estático de enlaces internos + externos en TODAS las carcasas:
// da enlaces entrantes reales a las vistas poco enlazadas y enlaces
// salientes oficiales a las páginas sin ninguno (React lo reemplaza al hidratar).
function pieEnlacesHtml(lang: Lang): string {
  const pref = LANG_URL[lang] ? `/${LANG_URL[lang]}` : '';
  const v = (p: string) => (p ? `${pref}/${p}` : (pref || '/'));
  const A = 'style="color:#1A3A5C;"';
  const P = 'style="max-width:44rem;margin:0 auto 0.4rem;padding:0 1.5rem;font-family:Georgia,\'Times New Roman\',serif;font-size:0.8rem;color:#5a6a7c;line-height:1.9;text-align:center;"';
  const items: Record<Lang, [string, string][]> = {
    es: [
      ['', 'Inicio'], ['puente', 'Puente de Mando'], ['planificador', 'Atalaia'],
      ['bitacora', 'Bitácora'], ['lonja', 'Lonja · precios'], ['gastronomia', 'Gastronomía'],
      ['gastronomia/ribeira', 'Dónde comer en Ribeira'],
      ['vinos', 'Índice G · Guía de vinos'], ['musica', 'Música gallega'],
      ['club', 'Club de Huéspedes'], ['colaboraciones', 'Colaboraciones'],
      ['legal', 'Aviso legal'], ['condiciones', 'Condiciones'],
    ],
    en: [
      ['', 'Home'], ['puente', 'Bridge Deck'], ['planificador', 'Atalaia'],
      ['bitacora', 'Logbook'], ['lonja', 'Market prices'], ['gastronomia', 'Gastronomy'],
      ['gastronomia/ribeira', 'Where to eat in Ribeira'],
      ['vinos', 'Índice G · Wine guide'], ['musica', 'Galician music'],
      ['club', 'Guest Club'], ['colaboraciones', 'Collaborations'],
      ['legal', 'Legal notice'], ['condiciones', 'Booking conditions'],
    ],
    gl: [
      ['', 'Inicio'], ['puente', 'Ponte de Mando'], ['planificador', 'Atalaia'],
      ['bitacora', 'Bitácora'], ['lonja', 'Lonxa · prezos'], ['gastronomia', 'Gastronomía'],
      ['gastronomia/ribeira', 'Onde comer en Ribeira'],
      ['vinos', 'Índice G · Guía de viños'], ['musica', 'Música galega'],
      ['club', 'Club de Hóspedes'], ['colaboraciones', 'Colaboracións'],
      ['legal', 'Aviso legal'], ['condiciones', 'Condicións'],
    ],
  };
  const internos = items[lang].map(([p, t]) => `<a href="${v(p)}" ${A}>${t}</a>`).join(' &nbsp;·&nbsp; ');
  const ext = lang === 'en'
    ? '<a href="https://www.turismo.gal/" rel="noopener" style="color:#1A3A5C;">Turismo de Galicia</a> &nbsp;·&nbsp; <a href="https://www.aemet.es/es/eltiempo/prediccion/municipios/ribeira-id15073" rel="noopener" style="color:#1A3A5C;">AEMET Ribeira</a> &nbsp;·&nbsp; <a href="https://illasatlanticas.gal/es" rel="noopener" style="color:#1A3A5C;">Atlantic Islands National Park</a> &nbsp;·&nbsp; <a href="https://webspot.app" rel="noopener" style="color:#1A3A5C;">Webspot</a>'
    : '<a href="https://www.turismo.gal/" rel="noopener" style="color:#1A3A5C;">Turismo de Galicia</a> &nbsp;·&nbsp; <a href="https://www.aemet.es/es/eltiempo/prediccion/municipios/ribeira-id15073" rel="noopener" style="color:#1A3A5C;">AEMET Ribeira</a> &nbsp;·&nbsp; <a href="https://illasatlanticas.gal/es" rel="noopener" style="color:#1A3A5C;">Parque Nacional das Illas Atlánticas</a> &nbsp;·&nbsp; <a href="https://webspot.app" rel="noopener" style="color:#1A3A5C;">Webspot</a>';
  return `\n      <p ${P}>${internos}</p>\n      <p ${P}>${ext}</p>`;
}

// ItemList para /vinos (Letaido clasifica la guía como página de producto):
// catálogo completo, sin notas en el marcado (cero mentiras).
function itemListLd(): string {
  const todos = VINOS;
  const items = todos.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: `${x.nombre} — ${x.bodega} (${x.do})`, url: x.fuentes?.[0]?.url ?? `${BASE}/vinos` }));
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Índice G — guía del vino de Galicia",
      "numberOfItems": ${todos.length},
      "itemListElement": ${JSON.stringify(items)}
    }
    </script>
`;
}

// Product para /vinos: la guía Índice G es un producto editorial (metodología + datos
// agregados de vinos gallegos). Evita el «falta el esquema del producto» de Semrush/Letaido.
function productVinosLd(p: Pagina): string {
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Índice G — guía del vino de Galicia",
      "description": "Guía de vinos de Galicia con puntuaciones públicas agregadas de Peñín, Tim Atkin, Wine Advocate, James Suckling y Decanter sobre las cinco denominaciones de origen gallegas. Método abierto: G = P̂ − 1,5·σ.",
      "url": "${p.url}",
      "image": "${BASE}/logo.png",
      "brand": { "@type": "Organization", "name": "Illas Atlánticas Ático" },
      "offers": {
        "@type": "Offer",
        "url": "${p.url}",
        "priceCurrency": "EUR",
        "price": 0,
        "availability": "https://schema.org/InStock"
      }
    }
    </script>
`;
}

// ---------- plantilla ----------
// Limpieza de prerenders viejos (slugs renombrados no deben quedarse servidos).
// OJO: el prerender escribe en /paginas (raíz del repo, gitignored); Vite los
// toma como entradas multipágina y los copia a dist/paginas.
rmSync(join(__dirname, '..', 'paginas'), { recursive: true, force: true });
const plantilla = readFileSync(join(__dirname, '..', 'index.html'), 'utf-8');

function hreflangHtml(alts: { lang: string; url: string }[]): string {
  return alts.map((a) => `    <link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`).join('\n');
}

function breadcrumbLd(p: Pagina): string {
  const items = p.breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.url }));
  return `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": ${JSON.stringify(items)}
    }
    </script>`;
}

const LD_VAC = plantilla.indexOf('<script type="application/ld+json">');
const HEAD_END = plantilla.indexOf('</head>');
const plantillaIni = plantilla.slice(0, LD_VAC);
const plantillaFin = plantilla.slice(HEAD_END);
// El bloque hreflang ORIGINAL de la portada vive DENTRO del trozo JSON-LD (líneas 156-159):
// quitarlo de ese trozo y añadir por página el bloque hreflang correcto.
const HREFLANG_HOME =
  `      <link rel="alternate" hreflang="es" href="${BASE}/" />\n` +
  `    <link rel="alternate" hreflang="x-default" href="${BASE}/" />\n`;
let chunkLd = plantilla.slice(LD_VAC, HEAD_END);
if (!chunkLd.includes(HREFLANG_HOME)) {
  throw new Error('No se encontró el bloque hreflang de la portada en index.html — aborto (plantilla cambiada).');
}
chunkLd = chunkLd.replace(HREFLANG_HOME, '');

for (const p of paginas) {
  let html = plantillaIni
    + (p.url === `${BASE}/` ? chunkLd : (p.breadcrumb.length ? breadcrumbLd(p) + '\n' : ''))
    + hreflangHtml(p.alternates)
    + '\n' + plantillaFin;
  // título / descripción / og / canonical / lang / H1 por página
  html = html.replace(/<html lang="es"/, `<html lang="${p.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${p.title.replace(/&/g, '&amp;')}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${p.description.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" />`,
  );
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${p.title.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${p.description.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${p.url}" />`);
  html = html.replace(/<meta property="og:type" content="website" \/>/, `<meta property="og:type" content="${p.article ? 'article' : 'website'}" />`);
  const ogLocale = p.lang === 'en' ? 'en_GB' : p.lang === 'gl' ? 'gl_ES' : 'es_ES';
  html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${ogLocale}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"[^>]*>/, `<link rel="canonical" href="${p.url}" id="canonical-link" />`);
  // H1 + intro estáticos dentro de #root (solo home ES con hero <img> para LCP)
  const esHome = p.url === `${BASE}/`;
  html = html.replace(
    /<h1 style="[^"]*">[\s\S]*?<\/p>/,
    esHome
      ? `<img src="/01_hero_portada.webp" srcset="/01_hero_portada_900.webp 900w, /01_hero_portada.webp 1800w" sizes="100vw" alt="Vistas de la ría con O Grove enfrente y las islas de Sálvora y Ons a la derecha, desde Ático Illas Atlánticas en Aguiño" width="1800" height="1200" fetchpriority="high" decoding="async" style="position:absolute;top:0;left:0;width:100%;height:100vh;object-fit:cover;object-position:center;z-index:0;">\n      <div style="position:relative;z-index:1;padding-top:calc(100vh - 10rem);text-align:center;">\n        <h1 style="font-family:Georgia,'Times New Roman',serif;font-size:2rem;line-height:1.2;color:#f8fafc;text-shadow:0 2px 8px rgba(0,0,0,0.6);padding:2.5rem 1.5rem 0.5rem;">${esc(p.h1)}</h1>\n        <p style="font-family:Georgia,'Times New Roman',serif;font-size:1rem;color:#e7e5e4;text-shadow:0 1px 4px rgba(0,0,0,0.5);padding:0 1.5rem 2.5rem;">${esc(p.intro)}</p>\n      </div>${`<p style="max-width:44rem;margin:0 auto 1rem;padding:0 1.5rem;font-family:Georgia,'Times New Roman',serif;font-size:0.9rem;color:#3a4a5c;text-align:center;">${p.lang === 'en' ? 'Galicia tourist-use dwelling registration ·' : p.lang === 'gl' ? 'Vivenda de uso turístico rexistrada en Galicia ·' : 'Vivienda de uso turístico registrada en Galicia ·'} VUT-CO-007656</p>`}${shellNav(p)}${p.listaArticulos ?? ''}${p.cuerpo ?? ''}${pieEnlacesHtml(p.lang)}`
      : `<h1 style="font-family:Georgia,'Times New Roman',serif;font-size:2rem;line-height:1.2;color:#1A3A5C;padding:2.5rem 1.5rem 0.5rem;text-align:center;">${esc(p.h1)}</h1>\n      <p style="font-family:Georgia,'Times New Roman',serif;font-size:1rem;color:#3a4a5c;padding:0 1.5rem 2.5rem;text-align:center;">${esc(p.intro)}</p>${`<p style="max-width:44rem;margin:0 auto 1rem;padding:0 1.5rem;font-family:Georgia,'Times New Roman',serif;font-size:0.9rem;color:#3a4a5c;text-align:center;">${p.lang === 'en' ? 'Galicia tourist-use dwelling registration ·' : p.lang === 'gl' ? 'Vivenda de uso turístico rexistrada en Galicia ·' : 'Vivienda de uso turístico registrada en Galicia ·'} VUT-CO-007656</p>`}${shellNav(p)}${p.listaArticulos ?? ''}${p.cuerpo ?? ''}${pieEnlacesHtml(p.lang)}`,
  );
  // JSON-LD por página: Article en artículos; Organization+WebSite en todas
  // MENOS la portada (que ya lo trae en su chunk original de index.html)
  html = html.replace(
    '</head>',
    `${p.article ? articleLd(p) + '\n' : ''}${(p.url === `${BASE}/en/` || p.url === `${BASE}/gl/`) ? productLd(p) + '\n' : ''}${p.url === `${BASE}/` ? '' : orgLd()}${p.archivo.endsWith('/bitacora/index.html') ? blogLd(p) + '\n' : ''}${p.archivo.endsWith('/vinos/index.html') ? itemListLd() + productVinosLd(p) : ''}\n  </head>`,
  );
  mkdirSync(dirname(p.archivo), { recursive: true });
  writeFileSync(p.archivo, html);
  console.log('OK', p.archivo, '->', p.url);
}

// ---------- sitemap ----------
// 28-dic-2026: lastmod real por página o retirado (sin fecha fiable no se declara).
// Artículos: su fecha de publicación si es ISO completo. Guías: GUÍA_FECHA.
// Vistas y portada: sin lastmod (no tenemos fecha fiable de cambio).
function urlXml(p: Pagina, priority: string, changefreq: string, lastmod?: string): string {
  const alts = p.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`).join('\n');
  const lm = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '';
  return `  <url>\n    <loc>${p.url}</loc>\n${lm}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n${alts}\n  </url>`;
}

const enSitemap: string[] = [];
// Portadas y vistas: SOLO ES como <loc> (los alternates hreflang en/en/gl/x-default
// dentro de cada entrada cubren los tres idiomas — patrón de Google para multilingüe)
{
  const p = paginas.find((x) => x.archivo === archivoDe('es', ''))!;
  enSitemap.push(urlXml(p, '1.0', 'weekly'));
}
// Vistas
for (const view of VIEWS) {
  const p = paginas.find((x) => x.archivo === archivoDe('es', view.path))!;
  enSitemap.push(urlXml(p, '0.8', view.path === 'planificador' || view.path === 'lonja' ? 'weekly' : 'monthly', GUÍA_FECHA[view.path]));
}
// Artículos (solo ES canónico; lastmod = fecha de publicación si es ISO completo)
for (const art of ARTICLES) {
  if (!art.slug) continue;
  const p = paginas.find((x) => x.archivo === archivoDe('es', `bitacora/${art.slug}`))!;
  const iso = /^\d{4}-\d{2}-\d{2}/.test(art.date ?? '') ? (art.date ?? '').slice(0, 10) : undefined;
  enSitemap.push(urlXml(p, '0.6', 'monthly', iso));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${enSitemap.join('\n')}\n</urlset>\n`;
writeFileSync(join(__dirname, '..', 'public', 'sitemap.xml'), sitemap);
console.log(`\nSitemap regenerado: ${enSitemap.length} URLs (${paginas.length} páginas prerenderizadas).`);
