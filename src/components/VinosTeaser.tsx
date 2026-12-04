import { Wine, ArrowRight, Scale } from 'lucide-react';
import { VINOS } from '../data/vinos';
import { t } from '../i18n/translate';
import { useI18n } from '../i18n/LangContext';

const BAND_STYLE: Record<string, string> = {
  excepcional: 'bg-[#D4A017] text-[#071522]',
  sobresaliente: 'bg-emerald-600 text-white',
  muybueno: 'bg-sky-700 text-white',
  bueno: 'bg-stone-600 text-white',
  correcto: 'bg-stone-500 text-white',
};

const BAND_LABEL: Record<string, { es: string; en: string; gl: string }> = {
  excepcional: { es: 'Excepcional', en: 'Exceptional', gl: 'Excepcional' },
  sobresaliente: { es: 'Sobresaliente', en: 'Superb', gl: 'Sobresaínte' },
  muybueno: { es: 'Muy bueno', en: 'Very good', gl: 'Moi bo' },
  bueno: { es: 'Bueno', en: 'Good', gl: 'Bo' },
  correcto: { es: 'Correcto', en: 'Fair', gl: 'Correcto' },
};

interface VinosTeaserProps {
  onOpenVinos?: () => void;
}

export function VinosTeaser({ onOpenVinos }: VinosTeaserProps) {
  const { lang } = useI18n();
  const top3 = [...VINOS]
    .filter((v) => v.g !== null)
    .sort((a, b) => (b.g ?? 0) - (a.g ?? 0))
    .slice(0, 3);

  return (
    <section id="vinos" className="py-24 bg-[#06131F] text-stone-100 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-stone-800 gap-6">
          <div>
            <div className="flex items-center gap-2 text-amber-200 text-xs uppercase tracking-[0.25em] font-semibold mb-3">
              <Wine className="w-4 h-4 text-amber-300" />
              <span>{t('Índice G · Guía del vino de Galicia')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white tracking-tight">
              <button type="button" onClick={onOpenVinos} className="text-left hover:text-amber-100 transition-colors cursor-pointer" aria-label={t('Abrir la Guía de Vinos')}>
                {t('El vino de Galicia,')} <span className="italic font-serif text-stone-300">{t('medido')}</span>
              </button>
            </h2>
          </div>
          <p className="text-stone-400 text-xs sm:text-sm font-light max-w-md leading-relaxed">
            {t('Puntuación 0-100 sobre las cinco D.O. gallegas, con método reproducible y cada nota enlazada a su fuente.')}
          </p>
        </div>

        {/* Tres vinos TOP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {top3.map((v, i) => (
            <article
              key={v.nombre}
              onClick={onOpenVinos}
              className="group bg-stone-950/60 border border-stone-800 hover:border-amber-200/40 transition-all duration-300 flex flex-col justify-between p-8 rounded-sm hover:-translate-y-1 shadow-lg cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 font-serif font-bold text-lg ${BAND_STYLE[v.banda] ?? ''}`}>
                    {Math.round(v.g ?? 0)}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-stone-500">
                    <Scale className="w-3.5 h-3.5" /> {v.do}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug group-hover:text-amber-100 transition-colors">
                  {v.nombre}
                </h3>
                <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                  {v.bodega}
                  {v.anada ? ` · Añada ${v.anada}` : ''}
                  <span className="block mt-1 text-[11px] uppercase tracking-wider text-stone-500">
                    {BAND_LABEL[v.banda]?.[lang] ?? ''}
                    {v.nf === 1 && ' · G provisional'}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA que ABRE la página de la guía */}
        <div className="mt-14 text-center">
          <button
            onClick={() => onOpenVinos && onOpenVinos()}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-stone-700 bg-stone-950/80 hover:bg-stone-800 text-stone-200 hover:text-white text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-md group"
          >
            <Wine className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
            <span>{t('Abrir la Guía de Vinos · {n} fichas', { n: VINOS.length })}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default VinosTeaser;
