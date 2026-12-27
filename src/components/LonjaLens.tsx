import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search, Camera, X, Fish, Waves, Shell, ShieldCheck, Info, ExternalLink } from 'lucide-react';
import { getEspecies, FUENTE_TALLAS, Especie } from '../data/lonjaSpecies';
import { CREDITOS_FOTOS } from '../data/creditosEspecies';
import { Reveal } from './Reveal';
import { t } from '../i18n/translate';
import { useI18n } from '../i18n/LangContext';
import { trc } from '../i18n/translations';

interface LonjaLensProps {
  onBack: () => void;
  onOpenBooking?: () => void;
  onOpenArticle?: (slug: string) => void;
}

// Especies con historia completa en el Cuaderno de Bitácora
const ARTICULOS_POR_ESPECIE: Record<string, string> = {
  percebe: 'percebe-bravura-rompiente-aguiño-tabla-salmuera',
};

// Datos en vivo de la lonja (lonxasgalegas40.gal)
interface LonjaHoyItem { especie: string; kg: string; tipo: string; horario?: string; fao?: string | null }
interface LonjaSerieItem { fecha: string; medio: string; min: string; max: string; kg: string }
interface LonjaBloque { nombre: string; codigo: string; hoy: LonjaHoyItem[]; precios: { especie: string; fao: string; serie: LonjaSerieItem[] }[] }
interface LonjaData { actualizado?: string; lonjas?: LonjaBloque[]; horario?: Record<string, string>; foto?: Record<string, { hora?: string; hoy: LonjaHoyItem[]; precios: LonjaBloque['precios'] }>; error?: string | null }

export function LonjaLens({ onBack, onOpenBooking, onOpenArticle }: LonjaLensProps) {
  const [query, setQuery] = useState('');
  const [filtro, setFiltro] = useState<'todos' | 'marisco' | 'pescado' | 'cefalopodo'>('todos');
  const [seleccionada, setSeleccionada] = useState<Especie | null>(null);
  const [lonja, setLonja] = useState<LonjaData | null>(null);
  const { lang } = useI18n();

  useEffect(() => {
    let vivo = true;
    fetch('https://nia.illasatlanticasatico.es/api/lonja')
      .then((r) => r.json())
      .then((d) => { if (vivo) setLonja(d as LonjaData); })
      .catch(() => { if (vivo) setLonja({ error: 'no-disponible' }); });
    return () => { vivo = false; };
  }, []);

  const especies = useMemo(() => {
    return getEspecies(lang).filter((e) => {
      if (filtro !== 'todos' && e.tipo !== filtro) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        e.nombreES.toLowerCase().includes(q) ||
        e.nombreGL.toLowerCase().includes(q) ||
        e.cientifico.toLowerCase().includes(q)
      );
    });
  }, [query, filtro, lang]);

  // Fecha real del último dato con contenido (foto del día por puerto)
  const fotoFechas = useMemo(() => {
    const f = lonja?.foto || {};
    const fechas: string[] = [];
    for (const bl of Object.values(f)) {
      const hora = (bl as { hora?: string })?.hora;
      if (hora) fechas.push(hora.slice(0, 10));
    }
    return fechas.sort().reverse();
  }, [lonja]);
  const hoyConLotes = (lonja?.lonjas || []).some((bl) => bl.hoy.length > 0);
  const ultimaFecha = fotoFechas[0] || '';
  const ultimaFechaCorta = ultimaFecha ? `${ultimaFecha.slice(8, 10)}/${ultimaFecha.slice(5, 7)}/${ultimaFecha.slice(0, 4)}` : '';
  const datosViejos = !hoyConLotes && ultimaFecha !== '' &&
    (Date.now() - new Date(ultimaFecha + 'T12:00:00').getTime()) > 2 * 86400000;

  return (
    <div id="lonjalens" className="min-h-screen overflow-x-clip bg-[#EBE6DD] text-stone-800 font-sans selection:bg-[#D4A017]/30 selection:text-stone-950">
      {/* Cabecera */}
      <header className="border-b border-[#1A3A5C]/15 bg-white/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-stone-50 border border-[#1A3A5C]/20 text-[#1A3A5C] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t("Volver")}
            </button>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#1A3A5C] tracking-tight">
                Lonja<span className="italic text-[#D4A017]">Lens</span>
              </h1>
              <p className="text-[11px] tracking-[0.22em] uppercase text-stone-500 font-medium">
                {t("La lonja de Aguiño, descifrada")}
              </p>
            </div>
          </div>
          {onOpenBooking && (
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 bg-[#1A3A5C] hover:bg-[#132B44] text-white text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
            >
              {t("Reservar")}
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Intro */}
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-stone-600 leading-relaxed">
              {t("La lonja de Aguiño vive cuando regresa la flota del marisqueo —según la especie del día y las vedas—, y la de Ribeira subasta todo el día, del cerco de la mañana al variado cantado de la tarde. Allí compran los profesionales —cadenas de supermercados, restaurantes, envíos a Mercamadrid y Mercabarcelona, puestos de la plaza de Ribeira—: pescado y marisco recién descargado, nombres en gallego que suenan a salitre, y precios que cambian en segundos. Esta guía te da lo que importa de cada especie:")}{' '}
              <strong className="text-[#1A3A5C]">{t("su talla mínima oficial, cuándo está en su mejor momento y cómo se cocina aquí")}</strong>.
            </p>
            <div className="mt-4 bg-white border border-[#1A3A5C]/10 p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A017] font-medium">{t("Cómo funciona, sin rodeos")}</p>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-600 font-light leading-relaxed">
                <li>{t("Las subastas de Ribeira se pueden ver con acceso controlado; las de Aguiño son para profesionales.")}</li>
                <li>· <strong className="font-normal text-[#1A3A5C]">{t("La lonja no vende al público")}</strong>: {t("para comprar, la")} <strong className="font-normal text-[#1A3A5C]">{t("plaza de abastos de Ribeira")}</strong>{t(" — conviene madrugar, antes de que se vendan las buenas piezas")}.</li>
                <li>{t("· Visitas guiadas a la lonja de Ribeira:")} <span className="font-mono text-stone-700">881 076 880</span>.</li>
                <li>{t("· En julio, no te pierdas la")} <strong className="font-normal text-[#1A3A5C]">{t("Festa do Percebe de Aguiño")}</strong> {t("(Fiesta de Interés Turístico de Galicia).")}</li>
              </ul>
            </div>
            <p className="text-xs text-stone-500 mt-3 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
              {trc('lonja.fuenteTallas', lang, FUENTE_TALLAS)}
            </p>
          </div>
        </Reveal>

        {/* Lonxa de Ribeira — la lonja grande de la ría */}
        <Reveal delay={40}>
          <div className="mt-8 rounded-md border border-[#1A3A5C]/15 bg-white/70 p-5 sm:p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-serif text-xl text-[#1A3A5C]">{t("Lonxa de Ribeira")}</h2>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#D4A017] border border-[#D4A017]/40 rounded-full px-3 py-1">
                {t("subastas todo el día")} · L-V
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              <strong className="text-[#1A3A5C] font-medium">{t("La lonja más importante de Europa en pesca de bajura")}</strong>{". "}
              {t("Subastas todo el día, de lunes a viernes: cerco ~08:00, almeja ~15:00, crustáceos ~18:00 y el variado ~18:30, cantado a la vieja usanza. La lonja opera 24 horas: hasta 42 millones de kilos al año, 400 barcos y 1.200 trabajadores. El público puede ver las subastas (acceso controlado) y hay visitas guiadas: 881 076 880. La lonja de Ribeira no publica sus subastas en la plataforma pública de datos, así que en el panel en vivo verás Aguiño, Pobra do Caramiñal y Rianxo.")}
            </p>
            <a
              href="https://lonxaderiveira.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A3A5C] hover:bg-[#132B44] text-white text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
            >
              {t("Web oficial de la lonja de Ribeira")} <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <p className="mt-2 text-[10px] text-stone-500">{t("Fuente oficial: Xunta de Galicia")} · lonxasgalegas40.gal</p>
          </div>
        </Reveal>

        {/* Subasta en vivo — datos reales de lonxasgalegas40.gal */}
        <Reveal delay={60}>
          <div className="mt-8 rounded-md p-5 sm:p-6"
            style={{ background: 'radial-gradient(120% 140% at 50% 0%, #123350 0%, #0B1D2E 55%, #071522 100%)', border: '1px solid rgba(212,160,23,0.35)' }}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-serif text-xl text-[#EBE6DD]">{t('La poxa de hoy en las lonjas de la ría')}</h2>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#D4A017] border border-[#D4A017]/40 rounded-full px-3 py-1">
                {hoyConLotes
                  ? `${t('actualizado')} ${lonja?.actualizado?.split(' ')[1]?.slice(0, 5) || '…'}`
                  : ultimaFechaCorta
                    ? `${t('lonja.ultimaPoxa')} · ${ultimaFechaCorta}`
                    : t('actualizado') + ' …'}
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[#A9C9DD]/70 font-light max-w-2xl">
              {t('Los lotes se anuncian antes de la poxa; los precios son los resultados de las últimas subastas.')}
            </p>
            {datosViejos && (
              <p className="mt-3 px-3 py-2 bg-[#D4A017]/10 border border-[#D4A017]/30 text-[#E8CF8A] text-xs font-light">
                ⚠ {t('lonja.sinPoxaDesde', { fecha: ultimaFechaCorta })}
              </p>
            )}
            {lonja?.error === 'no-disponible' ? (
              <p className="mt-3 text-sm text-[#A9C9DD]/85 font-light">
                {t('Los datos de la lonja no están disponibles ahora mismo. Vuelve en un rato.')}
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {(lonja?.lonjas || []).map((bl, i) => {
                  const f = lonja?.foto?.[bl.nombre];
                  const hoyMostrar = bl.hoy.length > 0 ? bl.hoy : (f?.hoy || []);
                  const fotoModo = bl.hoy.length === 0 && (f?.hoy?.length ?? 0) > 0;
                  const preciosMostrar = bl.precios.length > 0 ? bl.precios : (f?.precios || []);
                  return (
                  <div key={i} className="bg-white/5 border border-white/10 p-4">
                    <div className="flex items-baseline justify-between flex-wrap gap-2">
                      <p className="font-serif text-lg text-[#EBE6DD]">{bl.nombre}</p>
                      {lonja?.horario?.[bl.nombre] && (
                        <p className="text-[11px] text-[#A9C9DD]/80 font-light">
                          {t('poxa')} · {lonja.horario[bl.nombre]} · {t('presencial y en línea')}
                        </p>
                      )}
                    </div>
                    {fotoModo && (
                      <p className="mt-2 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#D4A017] border border-[#D4A017]/40 rounded-full px-3 py-1">
                        📸 {t('La foto del día')} · {(f?.hora || '').slice(0, 10).split('-').reverse().join('/')}
                      </p>
                    )}
                    {hoyMostrar.length > 0 ? (
                      <div className="mt-3 space-y-1.5">
                        {hoyMostrar.map((h, j) => (
                          <div key={j} className="flex items-center justify-between gap-3 px-3 py-2 bg-white/5 border border-white/5">
                            <span className="text-[#EBE6DD] font-medium text-sm">{h.especie}</span>
                            <span className="text-xs text-[#A9C9DD]">
                              {h.kg} {t('kg anunciados para la poxa')}{h.tipo && h.tipo !== '-' ? ` · ${h.tipo}` : ''}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-2 text-sm text-[#A9C9DD]/70 font-light">
                        {t('Aún no hay lotes anunciados para la poxa de hoy.')}
                      </p>
                    )}
                    {preciosMostrar.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4A017]">
                          {t('Últimos resultados de subasta (€/kg)')}{fotoModo ? ` · ${t('foto del día')}` : ''}
                        </p>
                        <div className="mt-1.5 space-y-1">
                          {preciosMostrar.map((p, j) => {
                            const ult = p.serie[p.serie.length - 1];
                            const ant = p.serie.length > 1 ? p.serie[p.serie.length - 2] : null;
                            const dif = ant ? parseFloat(String(ult.medio).replace(',', '.')) - parseFloat(String(ant.medio).replace(',', '.')) : 0;
                            return (
                              <div key={j} className="text-sm text-[#EBE6DD]/90 font-light flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                <span className="font-medium">{p.especie}</span>
                                <span className="text-[#D4A017] font-mono">{ult.medio} €/kg</span>
                                <span className="text-[10px] text-[#A9C9DD]/60">({ult.fecha})</span>
                                {ant && dif !== 0 && (
                                  <span className={`text-[10px] font-medium ${dif > 0 ? 'text-emerald-300/90' : 'text-red-300/90'}`}>
                                    {dif > 0 ? '▲' : '▼'} {Math.abs(dif).toFixed(2).replace('.', ',')} € {t(dif > 0 ? 'sube' : 'baja')}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            )}
            <p className="mt-4 pt-3 border-t border-white/10 text-[10px] text-[#A9C9DD]/60 font-light">
              {t('Fuente:')} lonxasgalegas40.gal · {t('actualizado')} {lonja?.actualizado || '…'} · {t('la lonja no vende al público')}: {t('compra en la plaza de abastos de Ribeira')}.
            </p>
          </div>
        </Reveal>

        {/* Identificador por foto (fase 2 — preparado) */}
        <Reveal delay={80}>
          <div className="mt-8 rounded-md p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: 'radial-gradient(120% 140% at 50% 0%, #123350 0%, #0B1D2E 55%, #071522 100%)', border: '1px solid rgba(212,160,23,0.35)' }}>
            <div className="shrink-0 w-12 h-12 rounded-full bg-[#D4A017]/15 border border-[#D4A017]/40 flex items-center justify-center">
              <Camera className="w-5 h-5 text-[#D4A017]" />
            </div>
            <div className="flex-1">
              <p className="text-[#EBE6DD] font-medium">{t("Identificación con foto — muy pronto")}</p>
              <p className="text-sm text-[#A9C9DD]/80 font-light mt-1">
                {t("Haz una foto a lo que estás mirando en la lonja y te diremos qué es, su talla legal y cómo cocinarlo. Estamos afinando el ojo artificial de LonjaLens.")}
              </p>
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#D4A017] border border-[#D4A017]/40 rounded-full px-3 py-1 shrink-0">
              {t("Próximamente")}
            </span>
          </div>
        </Reveal>

        {/* Búsqueda y filtros */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Busca: percebe, centola, robaliza…")}
              className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#1A3A5C]/20 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#D4A017] transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {([['todos', 'Todo'], ['marisco', 'Marisco'], ['pescado', 'Pescado'], ['cefalopodo', 'Cefalópodos']] as const).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFiltro(k)}
                className={`px-3 py-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium border transition-colors ${
                  filtro === k
                    ? 'bg-[#1A3A5C] border-[#1A3A5C] text-white'
                    : 'bg-white border-[#1A3A5C]/20 text-stone-600 hover:border-[#1A3A5C]/50'
                }`}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </div>

        {/* Cuadrícula de especies */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {especies.map((e, i) => (
            <Reveal key={e.id} delay={(i % 3) * 80}>
              <button
                onClick={() => setSeleccionada(e)}
                className="w-full text-left group bg-white border border-[#1A3A5C]/10 hover:border-[#D4A017]/60 hover:shadow-lg transition-all duration-300 p-4 flex items-center gap-4 h-full"
              >
                <div className="shrink-0 w-16 h-16 overflow-hidden border border-[#1A3A5C]/15 bg-[#EBE6DD]/40">
                  <img
                    src={`/especies/${e.id}.jpg`}
                    alt={e.nombreES}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(ev) => { (ev.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-lg text-[#1A3A5C] truncate">{e.nombreES}</span>
                    {lang !== 'gl' && <span className="text-xs italic text-stone-400 truncate">{e.nombreGL}</span>}
                  </div>
                  <p className="text-[11px] text-stone-500 font-mono truncate">{e.cientifico}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] font-medium px-2 py-0.5 ${
                      e.tipo === 'marisco' ? 'bg-[#1A3A5C]/5 text-[#1A3A5C]' : e.tipo === 'cefalopodo' ? 'bg-[#0B5D5D]/10 text-[#0B5D5D]' : 'bg-[#D4A017]/10 text-[#A06A00]'
                    }`}>
                      {e.tipo === 'marisco' ? <Waves className="w-3 h-3" /> : e.tipo === 'cefalopodo' ? <Shell className="w-3 h-3" /> : <Fish className="w-3 h-3" />}
                      {t(e.tipo)}
                    </span>
                    <span className="text-[11px] text-stone-500">{t("Talla mín:")} <strong className="text-stone-700">{e.talla}</strong></span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {especies.length === 0 && (
          <p className="text-center text-stone-500 py-12 font-light">{t('No hay especies que coincidan con «{query}».', { query })}</p>
        )}

        {/* Nota honesta */}
        <p className="mt-10 text-[11px] text-stone-500 font-light flex items-start gap-2 max-w-3xl">
          <Info className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
          {t("Las tallas mínimas son las oficiales de extracción y comercialización en Galicia. Antes de comprar, consulta el estado de las vedas de cada especie: cambian cada año según los planes de gestión.")}
        </p>
      </main>

      {/* Modal de detalle */}
      {seleccionada && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm" onClick={() => setSeleccionada(null)} />
          <div className="relative w-full sm:max-w-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSeleccionada(null)}
              className="absolute top-4 right-4 w-9 h-9 bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors z-10"
              aria-label={t("Cerrar")}
            >
              <X className="w-4 h-4" />
            </button>
            <div className="p-6 sm:p-8">
              {/* Foto de la especie */}
              <div className="relative -mt-6 -mx-6 sm:-mt-8 sm:-mx-8 mb-6">
                <img
                  src={`/especies/${seleccionada.id}.jpg`}
                  alt={seleccionada.nombreES}
                  loading="lazy"
                  className="w-full h-52 sm:h-64 object-cover"
                  onError={(ev) => { (ev.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
                {CREDITOS_FOTOS[seleccionada.id] && (
                  <p className="absolute bottom-0 inset-x-0 bg-stone-950/70 text-white text-[10px] px-3 py-1.5 font-light">
                    {t('Foto:')} {CREDITOS_FOTOS[seleccionada.id].autor} · {CREDITOS_FOTOS[seleccionada.id].licencia}
                    {CREDITOS_FOTOS[seleccionada.id].fuente ? (
                      <>
                        {' · '}
                        <a
                          href={CREDITOS_FOTOS[seleccionada.id].fuente}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#D4A017]"
                          onClick={(ev) => ev.stopPropagation()}
                        >
                          Wikimedia Commons
                        </a>
                      </>
                    ) : null}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className={`shrink-0 w-16 h-16 flex items-center justify-center font-serif text-3xl border ${
                  seleccionada.tipo === 'marisco' ? 'text-[#1A3A5C] border-[#1A3A5C]/20 bg-[#EBE6DD]/60' : seleccionada.tipo === 'cefalopodo' ? 'text-[#0B5D5D] border-[#0B5D5D]/25 bg-[#0B5D5D]/5' : 'text-[#D4A017] border-[#D4A017]/30 bg-[#D4A017]/5'
                }`}>
                  {seleccionada.nombreES.charAt(0)}
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1A3A5C] leading-tight">{seleccionada.nombreES}</h2>
                  <p className="text-sm italic text-stone-500">{seleccionada.nombreGL} · <span className="font-mono not-italic text-stone-400">{seleccionada.cientifico}</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                <div className="border border-[#D4A017]/40 bg-[#D4A017]/5 p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium">{t("Talla mínima oficial")}</p>
                  <p className="font-serif text-2xl text-[#1A3A5C] mt-1">{seleccionada.talla}</p>
                  {seleccionada.tallaDetalle && <p className="text-[11px] text-stone-500 mt-1 font-light">{seleccionada.tallaDetalle}</p>}
                </div>
                <div className="border border-[#1A3A5C]/10 bg-white p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium">{t('Mejor momento')}</p>
                  <p className="text-sm text-stone-700 mt-1.5 font-light">{seleccionada.temporada}</p>
                </div>
                <div className="border border-[#1A3A5C]/10 bg-white p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium">{t('Origen')}</p>
                  <p className="text-sm text-stone-700 mt-1.5 font-light">{seleccionada.origen}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D4A017] font-medium">{t("La historia de la ría")}</h3>
                  <p className="text-stone-600 mt-1.5 leading-relaxed font-light">{seleccionada.curiosidad}</p>
                </div>
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D4A017] font-medium">{t('En la cocina')}</h3>
                  <p className="text-stone-600 mt-1.5 leading-relaxed font-light">{seleccionada.cocina}</p>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-stone-100 text-[10px] text-stone-400 font-light">
                {t('Tallas oficiales de la Xunta de Galicia · temporadas orientativas · consulta las vedas vigentes.')}
              </p>

              {onOpenArticle && ARTICULOS_POR_ESPECIE[seleccionada.id] && (
                <button
                  onClick={() => { const s = ARTICULOS_POR_ESPECIE[seleccionada.id]; setSeleccionada(null); onOpenArticle(s); }}
                  className="mt-4 w-full text-left px-4 py-3 bg-[#1A3A5C] hover:bg-[#132B44] text-white transition-colors flex items-center justify-between group"
                >
                  <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                    {t('Leer la historia completa en el Cuaderno de Bitácora')}
                  </span>
                  <ArrowLeft className="w-4 h-4 rotate-180 text-[#D4A017] group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LonjaLens;
