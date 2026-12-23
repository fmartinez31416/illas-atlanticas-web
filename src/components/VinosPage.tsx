import { useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ExternalLink, FlaskConical, Scale, Search } from 'lucide-react';
import { VINOS } from '../data/vinos';
import { useI18n } from '../i18n/LangContext';

type Lang = 'es' | 'en' | 'gl';

const T: Record<string, { es: string; en: string; gl: string }> = {
  kicker: { es: 'Índice G · Guía del vino de Galicia', en: 'Índice G · Galician wine guide', gl: 'Índice G · Guía do viño de Galicia' },
  titulo: { es: 'El vino de Galicia, medido', en: 'The wine of Galicia, measured', gl: 'O viño de Galicia, medido' },
  intro: {
    es: 'No catamos: medimos. El Índice G agrega las puntuaciones publicadas por las guías y críticos de referencia —Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast y la Guía de Vinos ABC— con un método propio, público y reproducible. Cada nota enlaza a su fuente: cualquiera puede comprobarla. No vendemos vino ni aceptamos publicidad de bodegas; los concursos que cobran inscripción quedan fuera.',
    en: 'We do not taste: we measure. The Índice G aggregates the scores published by the leading guides and critics —Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast and the ABC wine guide— with our own public, reproducible method. Every note links to its source: anyone can check it. We sell no wine and take no advertising from wineries; pay-to-enter competitions are excluded.',
    gl: 'Non catamos: medimos. O Índice G agrega as puntuacións publicadas polas guías e críticos de referencia —Peñín, Tim Atkin, Wine Advocate, James Suckling, Decanter, Wine Enthusiast e a Guía de Viños ABC— cun método propio, público e reproducible. Cada nota liga coa súa fonte: calquera pode comprobala. Non vendemos viño nin aceptamos publicidade de adegas; os concursos que cobran inscrición quedan fóra.',
  },
  formula: { es: 'G = (Σ w·nota + 0,8·86) / (Σ w + 0,8)', en: 'G = (Σ w·score + 0.8·86) / (Σ w + 0.8)', gl: 'G = (Σ w·nota + 0,8·86) / (Σ w + 0,8)' },
  formulaTxt: {
    es: 'Cada guía pesa según su nivel de independencia (w). El vino parte de una referencia gallega conservadora (86) y se acerca a las notas publicadas conforme más fuentes independientes lo confirman. La discrepancia entre fuentes se muestra aparte y no se resta del G.',
    en: 'Each guide is weighted by its level of independence (w). The wine starts from a conservative Galician reference (86) and moves towards the published scores as more independent sources confirm them. Disagreement between sources is shown separately and is not subtracted from G.',
    gl: 'Cada guía pesa segundo o seu nivel de independencia (w). O viño parte dunha referencia galega conservadora (86) e achégase ás notas publicadas conforme máis fontes independentes o confirman. A discrepancia entre fontes móstrase á parte e non se resta do G.',
  },
  bandas: { es: 'Bandas', en: 'Bands', gl: 'Bandas' },
  reglas: { es: 'Reglas de la casa', en: 'House rules', gl: 'Regras da casa' },
  r1: {
    es: 'Solo puntúan guías y críticos independientes. Los concursos que cobran inscripción a las bodegas quedan fuera, y ningún vendedor de vino.',
    en: 'Only independent guides and critics score. Pay-to-enter competitions are out, as is any wine seller.',
    gl: 'Só puntúan guías e críticos independentes. Os concursos que cobran inscrición ás adegas quedan fóra, e ningún vendedor de viño.',
  },
  r2: {
    es: 'G se calcula sobre la añada que está a la venta. Si la añada puntuada deja de venderse, el vino pasa a «añada histórica» y su G se retira.',
    en: 'G is computed on the vintage on sale. If the scored vintage is no longer sold, the wine becomes a \u201chistoric vintage\u201d and its G is withdrawn.',
    gl: 'G calcúlase sobre a anada que está á venda. Se a anada puntuada deixa de venderse, o viño pasa a «anada histórica» e o seu G retírase.',
  },
  r3: {
    es: 'Con una sola fuente, la nota se publica como dato único y provisional, acercada a la referencia gallega. El G sólido exige dos o más fuentes.',
    en: 'With a single source, the score is published as a provisional data point, pulled towards the Galician reference. A solid G requires two or more sources.',
    gl: 'Cunha soa fonte, a nota publícase como dato único e provisional, achegada á referencia galega. O G sólido esixe dúas ou máis fontes.',
  },
  todas: { es: 'Todas', en: 'All', gl: 'Todas' },
  buscar: { es: 'Buscar vino, bodega, subzona…', en: 'Search wine, winery, subzone…', gl: 'Buscar viño, adega, subzona…' },
  anada: { es: 'Añada', en: 'Vintage', gl: 'Anada' },
  fuentes: { es: 'Fuentes', en: 'Sources', gl: 'Fontes' },
  consenso: { es: 'consenso alto', en: 'high consensus', gl: 'consenso alto' },
  nFuentes: { es: 'fuentes', en: 'sources', gl: 'fontes' },
  datoUnico: { es: 'Dato único · G provisional' , en: 'Single source · provisional G', gl: 'Dato único · G provisional' },
  ficha: { es: 'Ficha del vino', en: 'Wine profile', gl: 'Ficha do viño' },
  anadasAnt: { es: 'Añadas anteriores', en: 'Earlier vintages', gl: 'Anadas anteriores' },
  fuentesAyuda: { es: 'Fuentes · pulsa para ver la ficha del vino en cada guía', en: 'Sources · tap to open the wine\u2019s review in each guide', gl: 'Fontes · preme para ver a ficha do viño en cada guía' },
  eOk: { es: 'Consenso entre fuentes independientes: el G es la cifra de calidad del vino.', en: 'Consensus among independent sources: G is this wine\u2019s quality figure.', gl: 'Consenso entre fontes independentes: o G é a cifra de calidade do viño.' },
  eUnico: { es: 'Una sola fuente: la nota se muestra como dato único y provisional, a la espera de una segunda opinión independiente.', en: 'A single source: the score is shown as a provisional data point awaiting a second independent opinion.', gl: 'Unha soa fonte: a nota móstrase como dato único e provisional, á espera dunha segunda opinión independente.' },
  eHist: { es: 'La añada puntuada ya no está a la venta: se retira el G y se conserva el registro.', en: 'The scored vintage is no longer on sale: the G is withdrawn and the record kept.', gl: 'A anada puntuada xa non está á venda: retírase o G e consérvase o rexistro.' },
  historica: { es: 'Añada histórica', en: 'Historic vintage', gl: 'Anada histórica' },
  revisar: { es: 'añada por confirmar', en: 'vintage to confirm', gl: 'anada por confirmar' },
  sinNota: { es: 'sin nota todavía', en: 'no score yet', gl: 'sen nota aínda' },
  datos: {
    es: 'Método v2, datos verificados el 4 de diciembre de 2026. Las puntuaciones pertenecen a sus autores; aquí solo se agregan con método público. El Índice G no vende puntuaciones ni favores: su activo es la independencia. Los concursos que cobran inscripción quedan fuera. Nota: las fichas de Peñín y Decanter pueden mostrar primero un aviso de suscripción — se cierra y la nota queda visible en la ficha pública.',
    en: 'Method v2, data verified on 4 December 2026. The scores belong to their authors; here they are only aggregated with a public method. The Índice G does not sell scores or favours: its asset is independence. Pay-to-enter competitions are excluded. Note: Peñín and Decanter listings may show a subscription prompt first — close it and the score remains visible on the public listing.',
    gl: 'Método v2, datos verificados o 4 de decembro de 2026. As puntuacións pertencen aos seus autores; aquí só se agregan cun método público. O Índice G non vende puntuacións nin favores: o seu activo é a independencia. Os concursos que cobran inscrición quedan fóra. Nota: as fichas de Peñín e Decanter poden mostrar antes un aviso de subscrición — péchase e a nota queda visible na ficha pública.',
  },
  cierre: {
    es: 'El vino, en la terraza que lee el mar',
    en: 'The wine, on the terrace that reads the sea',
    gl: 'O viño, na terraza que le o mar',
  },
  cierreSub: {
    es: 'Un albariño de la ría, el Atlántico delante y la lonja a un paseo. Así se bebe en Aguiño.',
    en: 'An albariño from the ría, the Atlantic in front and the fish market a stroll away. That is how Aguiño drinks.',
    gl: 'Un albariño da ría, o Atlántico diante e a lonxa a un paseo. Así se bebe en Aguiño.',
  },
  reservar: { es: 'Ver precio y reservar', en: 'Check price and book', gl: 'Ver prezo e reservar' },
  sinResultados: { es: 'No hay vinos que coincidan con la búsqueda.', en: 'No wines match your search.', gl: 'Non hai viños que coincidan coa busca.' },
  volver: { es: 'Volver al ático', en: 'Back to the penthouse', gl: 'Volver ao ático' },
  vendida: { es: 'a la venta', en: 'on sale', gl: 'á venda' },
};

import { BAND_STYLE, BAND_LABEL, ORDEN_BANDAS, UMBRALES_BANDAS } from '../data/bandasG';

interface Props {
  onBack: () => void;
  onOpenBooking: () => void;
}

export function VinosPage({ onBack, onOpenBooking }: Props) {
  const { lang } = useI18n();
  const [doSel, setDoSel] = useState<string>('Todas');
  const [q, setQ] = useState('');
  const [abierta, setAbierta] = useState<string | null>(null);

  const dos = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const v of VINOS) mapa.set(v.do, (mapa.get(v.do) || 0) + 1);
    return Array.from(mapa.entries()).sort((a, b) => b[1] - a[1]);
  }, []);

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return VINOS.filter((v) => {
      if (doSel !== 'Todas' && v.do !== doSel) return false;
      if (!t) return true;
      return (v.nombre + ' ' + v.bodega + ' ' + v.subzona + ' ' + v.do).toLowerCase().includes(t);
    });
  }, [doSel, q]);

  const num = VINOS.length;
  const conG = VINOS.filter((v) => v.g !== null).length;
  const multi = VINOS.filter((v) => v.nf >= 2).length;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans">
      {/* Cabecera */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-8">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-stone-400 hover:text-[#D4A017] text-sm transition-colors">
          <ArrowLeft size={16} /> <span>{T.volver[lang]}</span>
        </button>
        <p className="mt-10 text-[#D4A017] text-xs uppercase tracking-[0.25em]">{T.kicker[lang]}</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-white tracking-tight">{T.titulo[lang]}</h1>
        <p className="mt-6 max-w-3xl text-stone-300 font-light leading-relaxed">{T.intro[lang]}</p>

        {/* Cifras */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          {[
            [String(num), 'vinos'],
            ['5', 'D.O.'],
            [String(conG), 'con Índice G'],
            [String(multi), 'con 2+ fuentes'],
          ].map(([n, l]) => (
            <div key={l} className="border border-[#D4A017]/25 bg-[#06131F] px-4 py-2">
              <span className="text-[#D4A017] font-semibold text-lg">{n}</span>{' '}
              <span className="text-stone-400 text-xs uppercase tracking-wider">{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Metodología compacta */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-stone-800 bg-stone-900/40 p-6">
            <div className="flex items-center gap-2 text-[#D4A017] text-xs uppercase tracking-[0.2em]">
              <Scale size={15} /> {T.bandas[lang]}
            </div>
            <p className="mt-3 font-serif text-3xl text-white">{T.formula[lang]}</p>
            <p className="mt-2 text-sm text-stone-400 leading-relaxed">{T.formulaTxt[lang]}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {ORDEN_BANDAS.map((b) => (
                <span key={b} className={`px-2.5 py-1 font-medium ${BAND_STYLE[b]}`}>
                  {BAND_LABEL[b][lang]} {b === 'excepcional' ? `≥${UMBRALES_BANDAS.excepcional}` : b === 'sobresaliente' ? `≥${UMBRALES_BANDAS.sobresaliente}` : b === 'muybueno' ? `≥${UMBRALES_BANDAS.muybueno}` : b === 'bueno' ? `≥${UMBRALES_BANDAS.bueno}` : `<${UMBRALES_BANDAS.bueno}`}
                </span>
              ))}
            </div>
          </div>
          <div className="border border-stone-800 bg-stone-900/40 p-6">
            <div className="flex items-center gap-2 text-[#D4A017] text-xs uppercase tracking-[0.2em]">
              <FlaskConical size={15} /> {T.reglas[lang]}
            </div>
            <ul className="mt-3 space-y-3 text-sm text-stone-400 leading-relaxed list-disc list-inside">
              <li>{T.r1[lang]}</li>
              <li>{T.r2[lang]}</li>
              <li>{T.r3[lang]}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDoSel('Todas')}
            className={`px-3.5 py-1.5 text-xs uppercase tracking-wider transition-colors border ${doSel === 'Todas' ? 'border-[#D4A017] text-[#D4A017]' : 'border-stone-700 text-stone-400 hover:text-stone-200'}`}
          >
            {T.todas[lang]}
          </button>
          {dos.map(([do_, n]) => (
            <button
              key={do_}
              onClick={() => setDoSel(do_)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-wider transition-colors border ${doSel === do_ ? 'border-[#D4A017] text-[#D4A017]' : 'border-stone-700 text-stone-400 hover:text-stone-200'}`}
            >
              {do_} · {n}
            </button>
          ))}
        </div>
        <div className="relative w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={T.buscar[lang]}
            className="w-full bg-stone-900 border border-stone-700 pl-12 pr-4 py-3.5 text-base text-stone-200 placeholder-stone-500 focus:outline-none focus:border-[#D4A017]"
          />
          {q.trim() && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#D4A017]">
              {filtrados.length} {filtrados.length === 1 ? 'vino' : 'vinos'}
            </span>
          )}
        </div>
      </div>

      {/* Listado */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-3">
          {filtrados.map((v) => {
            const key = v.nombre + v.do + v.anada;
            const open = abierta === key;
            return (
            <div key={key} className="border border-stone-800 bg-stone-900/30 hover:border-stone-700 transition-colors">
              <button
                type="button"
                onClick={() => setAbierta(open ? null : key)}
                aria-expanded={open}
                className="w-full text-left p-4 sm:p-5 pb-3 cursor-pointer"
              >
              <div className="flex items-start gap-4">
                <div className={`shrink-0 w-14 h-14 flex flex-col items-center justify-center font-serif ${BAND_STYLE[v.banda as keyof typeof BAND_STYLE]}`}>
                  {v.g !== null ? (
                    <>
                      <span className="text-lg leading-none">{v.g}</span>
                      <span className="text-[8px] uppercase tracking-wider mt-0.5 opacity-80">{BAND_LABEL[v.banda as keyof typeof BAND_LABEL]?.[lang] ?? BAND_LABEL.correcto[lang]}</span>
                    </>
                  ) : (
                    <span className="text-[9px] uppercase leading-tight text-center px-1">{T.sinNota[lang]}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif text-lg text-white">{v.nombre}</h3>
                    {v.bodega_url ? (
                      <a href={v.bodega_url} target="_blank" rel="noopener noreferrer" className="text-xs text-stone-500 underline decoration-stone-700 decoration-dotted underline-offset-4 hover:text-[#D4A017] hover:decoration-[#D4A017] transition-colors">{v.bodega}</a>
                    ) : (
                      <span className="text-xs text-stone-500">{v.bodega}</span>
                    )}
                    {v.subzona && <span className="text-xs text-stone-500">· {v.subzona}</span>}
                    <span className="text-xs uppercase tracking-wider text-stone-500">{v.do}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-400">
                    {v.anada && <span><span className="text-stone-500">{T.anada[lang]}</span> {v.anada}{v.g !== null ? ` (${T.vendida[lang]})` : ''}</span>}
                    {v.nf >= 2 && v.horq && <span>{v.nf} {T.nFuentes[lang]} · {v.horq[0]}–{v.horq[1]}</span>}
                    {v.consenso && <span className="text-emerald-400/90">✓ {T.consenso[lang]}</span>}
                    {v.nf === 1 && v.g !== null && <span className="text-sky-400/80">{T.datoUnico[lang]}</span>}
                    {v.guardia && v.g !== null && <span className="text-amber-500/80">{T.revisar[lang]}</span>}
                    {v.g === null && <span className="text-stone-500">{T.historica[lang]}</span>}
                  </div>
                  {v.nota && <p className="mt-2 text-xs text-stone-500 italic leading-relaxed">{v.nota}</p>}
                </div>
                <ChevronDown size={18} className={`mt-5 shrink-0 text-stone-500 transition-transform ${open ? 'rotate-180' : ''}`} />
              </div>
              </button>
              <div className="px-4 sm:px-5 pb-4">
                <p className="text-[10px] uppercase tracking-wider text-stone-500">{T.fuentesAyuda[lang]}</p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {v.fuentes.map((f, i) => (
                    <a
                      key={i}
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-stone-700 hover:border-[#D4A017] px-3 py-1.5 text-xs text-stone-300 hover:text-[#D4A017] underline decoration-stone-600 decoration-dotted underline-offset-4 hover:decoration-[#D4A017] transition-colors"
                    >
                      {f.fn} {f.raw !== null && <span className="font-semibold">{f.raw}</span>}
                      {f.anada && <span className="text-stone-500">{f.anada}</span>}
                      <ExternalLink size={10} className="text-stone-600" />
                    </a>
                  ))}
                </div>
              </div>
              {open && (
                <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-800/60">
                  <p className="text-xs leading-relaxed text-stone-400">
                    {v.estado === 'ok' ? T.eOk[lang] : v.estado === 'anada_historica' ? T.eHist[lang] : T.eUnico[lang]}
                  </p>
                  {v.otras && v.otras.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[10px] uppercase tracking-wider text-stone-500">{T.anadasAnt[lang]}</p>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {v.otras.map((a) => (
                          <span key={a} className="border border-stone-700 px-2.5 py-1 text-xs text-stone-300">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            );
          })}
          {filtrados.length === 0 && (
            <p className="text-stone-500 text-sm py-10 text-center">{T.sinResultados[lang]}</p>
          )}
        </div>
      </div>

      {/* Nota de datos */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <p className="text-[11px] text-stone-600 leading-relaxed max-w-4xl">{T.datos[lang]}</p>
        {/* Enlaces relacionados (SEO interno) */}
        <p className="mt-4 text-sm text-stone-400 leading-relaxed">
          {lang === 'en' ? 'Keep exploring: ' : lang === 'gl' ? 'Segue explorando: ' : 'Sigue explorando: '}
          <a href={`/${lang === 'es' ? '' : lang + '/'}gastronomia`} className="text-[#2BA8A8] hover:underline">
            {lang === 'en' ? 'the verified dining guide of the area' : lang === 'gl' ? 'a guía gastronómica verificada da comarca' : 'la guía gastronómica verificada de la comarca'}
          </a>
          {' · '}
          <a href={`/${lang === 'es' ? '' : lang + '/'}lonja`} className="text-[#2BA8A8] hover:underline">
            {lang === 'en' ? 'the live fish auction at the lonja' : lang === 'gl' ? 'a poxa da lonxa en vivo' : 'la subasta de la lonja en vivo'}
          </a>
          .
        </p>
      </div>

      {/* Cierre CTA */}
      <section className="border-t border-stone-800 bg-[#06131F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 flex flex-col items-center text-center gap-4">
          <p className="font-serif italic text-stone-300 text-xl">{T.cierre[lang]}</p>
          <p className="text-stone-500 text-sm max-w-xl">{T.cierreSub[lang]}</p>
          <button
            onClick={onOpenBooking}
            className="mt-2 px-8 py-3.5 bg-[#D4A017] hover:bg-[#e6b52e] text-[#071522] text-xs uppercase tracking-[0.25em] font-semibold transition-all"
          >
            {T.reservar[lang]}
          </button>
        </div>
      </section>
    </div>
  );
}
