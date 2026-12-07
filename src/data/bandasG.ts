// ─────────────────────────────────────────────────────────────────────────────
// Definición ÚNICA de bandas del Índice G (consolidada 7-dic-2026).
// Umbrales, estilos y etiquetas viven SOLO aquí. Consumidores: VinosPage,
// VinosTeaser, scripts/generar_prerender.ts.
// Los motores Python (/root/indice-g/indice/engine.py y scripts/exportar_web.py)
// mantienen copia de los UMBRALES — referencia cruzada: cambiar aquí = cambiar allí.
// ─────────────────────────────────────────────────────────────────────────────

export const UMBRALES_BANDAS = {
  excepcional: 93,
  sobresaliente: 90,
  muybueno: 87,
  bueno: 84,
} as const;

export const ORDEN_BANDAS = ['excepcional', 'sobresaliente', 'muybueno', 'bueno', 'correcto'] as const;
export type BandaG = (typeof ORDEN_BANDAS)[number];

export function bandaDe(g: number): BandaG {
  if (g >= UMBRALES_BANDAS.excepcional) return 'excepcional';
  if (g >= UMBRALES_BANDAS.sobresaliente) return 'sobresaliente';
  if (g >= UMBRALES_BANDAS.muybueno) return 'muybueno';
  if (g >= UMBRALES_BANDAS.bueno) return 'bueno';
  return 'correcto';
}

export const BAND_STYLE: Record<BandaG | 'sin', string> = {
  excepcional: 'bg-[#D4A017] text-[#071522]',
  sobresaliente: 'bg-emerald-600 text-white',
  muybueno: 'bg-sky-700 text-white',
  bueno: 'bg-stone-600 text-white',
  correcto: 'bg-stone-500 text-white',
  sin: 'bg-stone-800 text-stone-400',
};

export const BAND_LABEL: Record<BandaG, { es: string; en: string; gl: string }> = {
  excepcional: { es: 'Excepcional', en: 'Exceptional', gl: 'Excepcional' },
  sobresaliente: { es: 'Sobresaliente', en: 'Superb', gl: 'Sobresaínte' },
  muybueno: { es: 'Muy bueno', en: 'Very good', gl: 'Moi bo' },
  bueno: { es: 'Bueno', en: 'Good', gl: 'Bo' },
  correcto: { es: 'Correcto', en: 'Fair', gl: 'Correcto' },
};

export function bandaLabel(g: number, lang: 'es' | 'en' | 'gl'): string {
  return BAND_LABEL[bandaDe(g)][lang];
}
