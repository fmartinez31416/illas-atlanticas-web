/** Utilidades SEO compartidas (runtime y prerender mantienen las mismas reglas). */

/** Recorta a n caracteres en frontera de palabra, con puntos suspensivos. */
export function truncMeta(s: string, n: number): string {
  if (!s || s.length <= n) return s;
  const cut = s.slice(0, n);
  const i = cut.lastIndexOf(' ');
  const base = i > n * 0.6 ? cut.slice(0, i) : cut;
  return base.replace(/[,.;:]\s*$/, '') + '…';
}

/**
 * Se respetan los metadatos editoriales íntegros: cortar en un límite fijo
 * puede mutilar palabras/traducciones. Google trunca por ancho de píxel, no
 * por un número universal de caracteres; corregir la cadena de origen es mejor.
 */
export const SEO_TITLE_MAX = 1000;
export const SEO_DESC_MAX = 1000;

export function seoTitle(s: string): string {
  return truncMeta(s, SEO_TITLE_MAX);
}

/**
 * Título de página distinto del H1 y dentro del límite de 60 caracteres
 * (SiteGuru/Google). Evita que <title> y <h1> sean idénticos (Pip/WriteCream:
 * Google prefiere dos frases distintas) sin crear títulos demasiado largos.
 */
export function seoTitleConMarca(s: string): string {
  const t = truncMeta(s, SEO_TITLE_MAX).trim();
  if (t.includes('Illas Atlánticas')) return t.length > 60 ? truncMeta(t, 58) : t; // ya lleva marca
  if (t.length <= 41) return `${t} · Illas Atlánticas`; // corto: añade marca (≤60)
  if (t.length <= 60) return truncMeta(t, t.length - 2); // medio: recorta 2+ caracteres (≠ H1)
  return truncMeta(t, 58); // largo: recorta a 58
}

export function seoDescription(s: string): string {
  return truncMeta(s, SEO_DESC_MAX);
}
