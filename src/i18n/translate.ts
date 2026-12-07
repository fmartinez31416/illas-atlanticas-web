// t() de interfaz: resuelve sobre la fuente única translations.ts.
import { TRANSLATIONS } from './translations';
import { Lang, detectLang } from './types';

let currentLang: Lang = detectLang();

export function setCurrentLang(l: Lang): void {
  currentLang = l;
}

export function getLang(): Lang {
  return currentLang;
}

export function t(key: string, vars?: Record<string, string | number>): string {
  const entry = TRANSLATIONS[key];
  let s = entry?.[currentLang] ?? entry?.es ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  }
  return s;
}
