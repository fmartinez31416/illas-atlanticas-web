import React from 'react';
import { MapPin, ShieldCheck, ArrowUp, MessageCircle, Phone, Mail } from 'lucide-react';
import footerBg from '../../footer-bg.webp';
import { t } from '../i18n/translate';

function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-3.04-1.52z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function PinterestIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026z" />
    </svg>
  );
}

function GoogleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}

interface FooterProps {
  onOpenLegal: () => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative text-white overflow-hidden border-t border-stone-700">
      
      {/* Fotografía de la ría al 100% de luminosidad */}
      <img
      loading="lazy"
        src={footerBg}
        alt={t("Vistas a la ría y las bateas desde Aguiño")}
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />
      
      {/* Velo transparente muy ligero (25%) para dar presencia a la imagen sin cegar los textos */}
      <div className="absolute inset-0 bg-stone-950/25 backdrop-brightness-90 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <p className="mb-6 text-xs text-stone-100/90">
          Vivienda de uso turístico registrada en Galicia · VUT-CO-007656
        </p>

        {/* Cabecera del pie */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-14 border-b border-white/30 gap-8">
          <div>
            <span className="text-stone-100 uppercase tracking-[0.25em] text-xs font-semibold block mb-3 drop-shadow-md">
              {t("Ático Singular · Aguiño (Ribeira)")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-white tracking-tight drop-shadow-lg">
              {t("Despertar frente al")} <span className="italic font-serif text-amber-100">{t("Atlántico")}</span>
            </h2>
          </div>

          <button
            onClick={scrollToTop}
            aria-label={t("Subir al inicio")}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white hover:text-amber-200 transition-colors group bg-black/50 hover:bg-black/70 px-4 py-2.5 rounded-full border border-white/30 shadow-md backdrop-blur-sm"
          >
            <span>{t("Subir al inicio")}</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Bloque principal en 4 columnas con fondos translúcidos elegantes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16 border-b border-white/30 text-sm">
          
          {/* Columna 1: Identidad & Redes */}
          <div className="bg-black/45 backdrop-blur-sm p-6 rounded-sm border border-white/20 shadow-md space-y-4">
            <div className="space-y-1">
              <span className="font-serif text-lg tracking-wider text-white uppercase block drop-shadow-sm">
                Illas Atlánticas
              </span>
              <span className="text-xs text-stone-200 uppercase tracking-[0.15em] block">
                {t("Ático Privado · 230 m²")}
              </span>
            </div>
            <p className="text-xs text-stone-100 font-light leading-relaxed">
              {t("Exclusivo ático en primera línea sobre el puerto de Aguiño. Calificación 9,5 sobre 10 con terraza panorámica sobre la ría: O Grove enfrente y Sálvora y Ons a la derecha.")}
            </p>

            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-[0.15em] text-stone-200 font-medium block mb-3">
                {t("Síguenos en redes")}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/34606025318?text=${encodeURIComponent(t("Hola, me gustaría consultar disponibilidad para el Ático Illas Atlánticas."))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/746876599362765"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/illas_atlanticas_atico"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/fernandom31416"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <XIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.pinterest.com/fmartinez31416"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <PinterestIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.tiktok.com/@fernando.martnez517"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Illas+Atl%C3%A1nticas+%C3%81tico+Agui%C3%B1o"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-stone-950 flex items-center justify-center transition-all border border-white/30 shadow-sm"
                >
                  <GoogleIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2: {t("Navegación")} */}
          <div className="bg-black/45 backdrop-blur-sm p-6 rounded-sm border border-white/20 shadow-md space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-200 drop-shadow-sm">
              {t("Navegación")}
            </h3>
            <ul className="space-y-3 text-xs text-stone-100 font-light">
              <li>
                <a href="#espacios" className="hover:text-amber-200 transition-colors">
                  {t("Distribución & Espacios")}
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-amber-200 transition-colors">
                  {t("Equipamiento & Confort")}
                </a>
              </li>
              <li>
                <a href="#opiniones" className="hover:text-amber-200 transition-colors">
                  {t("Opiniones de Huéspedes")}
                </a>
              </li>
              <li>
                <a href="#reservas" className="hover:text-amber-200 transition-colors">
                  {t("Consultar Disponibilidad")}
                </a>
              </li>
              <li>
                <a href="/puente" className="hover:text-amber-200 transition-colors">
                  {t("Puente de Mando")}
                </a>
              </li>
              <li>
                <a href="/planificador" className="hover:text-amber-200 transition-colors">
                  Atalaia
                </a>
              </li>
              <li>
                <a href="/bitacora" className="hover:text-amber-200 transition-colors">
                  {t("Bitácora")}
                </a>
              </li>
              <li>
                <a href="/lonja" className="hover:text-amber-200 transition-colors">
                  {t("Lonja en vivo")}
                </a>
                <a href="/gastronomia" className="hover:text-amber-200 transition-colors">
                  {t("Gastronomía")}
                </a>
                <a href="/musica" className="hover:text-amber-200 transition-colors">
                  {t("Música")}
                </a>
                <a href="/club" className="hover:text-amber-200 transition-colors">
                  {t("Club de Huéspedes")}
                </a>
              </li>
              <li>
                <a href="https://nia.illasatlanticasatico.es/" className="hover:text-amber-200 transition-colors">
                  {t("Nía, tu agente de a bordo")}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Atención y Ubicación */}
          <div className="bg-black/45 backdrop-blur-sm p-6 rounded-sm border border-white/20 shadow-md space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-200 drop-shadow-sm">
              {t("Atención Directa")}
            </h3>
            <div className="space-y-3 text-xs text-stone-100 font-light">
              <p className="text-white font-medium">
                <span>Fernando</span>
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
                <a href="tel:+34606025318" className="hover:text-amber-200 transition-colors">+34 606 025 318</a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
                <a href="mailto:info@illasatlanticasatico.es" className="hover:text-amber-200 transition-colors break-all">info@illasatlanticasatico.es</a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
                <span>{t("Rúa Francisco Lorenzo Mariño, 93")}<br />{t("15965 Aguiño (Ribeira, A Coruña)")}</span>
              </div>
              <p className="text-xs text-stone-200 pt-1 leading-relaxed">
                {t("Atención personalizada y trato directo sin intermediarios.")}
              </p>
            </div>
          </div>

          {/* Columna 4: Garantías Oficiales & Licencia VUT */}
          <div className="bg-black/45 backdrop-blur-sm p-6 rounded-sm border border-white/20 shadow-md space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-200 drop-shadow-sm">
              {t("Garantía & Registro")}
            </h3>
            <div className="space-y-3 text-xs text-stone-100 font-light">
              
              <div className="bg-black/60 border border-amber-200/40 p-3 rounded-sm space-y-1">
                <div className="flex items-center gap-2 text-white font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[11px] uppercase tracking-wider">{t("Registro Oficial Turismo")}</span>
                </div>
                <p className="text-xs font-mono font-bold text-amber-200 pl-6">
                  VUT-CO-007656
                </p>
              </div>

              <p className="text-xs text-stone-200 leading-relaxed font-light">
                {t("Vivienda de Uso Turístico reglamentada conforme a la normativa oficial de la Xunta de Galicia. Plaza de garaje cerrada y ascensor directo.")}
              </p>

              <div className="pt-2 border-t border-white/15">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-300 font-semibold mb-2">{t("Enlaces oficiales")}</p>
                <ul className="space-y-1.5 text-xs text-stone-200 font-light">
                  <li><a href="https://www.turismo.gal/" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors">{t("Turismo de Galicia")}</a></li>
                  <li><a href="https://illasatlanticas.gal/es" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors">{t("Parque Nacional das Illas Atlánticas")}</a></li>
                  <li><a href="https://ribeira.gal/" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors">{t("Concello de Ribeira")}</a></li>
                  <li><a href="https://www.dacoruna.gal/turismo" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors">{t("Deputación da Coruña · Turismo")}</a></li>
                  <li><a href="https://www.aemet.es/es/eltiempo/prediccion/municipios/ribeira-id15073" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors">{t("AEMET · Predicción de Ribeira")}</a></li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Créditos y Legal (pb móvil: deja aire bajo el enlace de condiciones para que la burbuja de Nía no lo tape) */}
        <div className="pt-8 pb-20 sm:pb-0 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-stone-100 drop-shadow-md">
          <p>
            © {new Date().getFullYear()} Illas Atlánticas Ático. {t("Todos los derechos reservados.")}
          </p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenLegal} className="hover:text-amber-200 transition-colors uppercase tracking-wider text-[11px]">
              {t("Aviso Legal")}
            </button>
            <button onClick={onOpenLegal} className="hover:text-amber-200 transition-colors uppercase tracking-wider text-[11px]">
              {t("Privacidad")}
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('ia-consent-open'))}
              className="hover:text-amber-200 transition-colors uppercase tracking-wider text-[11px]"
            >
              {t("Cookies")}
            </button>
            <a href="/condiciones" className="hover:text-amber-200 transition-colors uppercase tracking-wider text-[11px]">
              {t("Condiciones de reserva")}
            </a>
            <a href="https://webspot.app" target="_blank" rel="noopener" className="hover:text-amber-200 transition-colors uppercase tracking-wider text-[11px]">
              Webspot
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
