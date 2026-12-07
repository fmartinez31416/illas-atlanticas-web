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
 * Título de página con marca: si el título no incluye ya la marca,
 * la añade. Evita que <title> y <h1> sean idénticos (Pip/WriteCream:
 * Google prefiere dos frases distintas para leer la página dos veces).
 */
export function seoTitleConMarca(s: string): string {
  const t = truncMeta(s, SEO_TITLE_MAX);
  return t.includes('Illas Atlánticas') ? t : `${t} · Illas Atlánticas Ático`;
}

export function seoDescription(s: string): string {
  return truncMeta(s, SEO_DESC_MAX);
}
