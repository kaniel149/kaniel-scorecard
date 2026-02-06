import { he } from './he';
import { en } from './en';
import { es } from './es';
import { Lang, Translations } from './types';

export type { Lang, Translations };
export { he, en, es };

const translations: Record<Lang, Translations> = { he, en, es };

export function getTranslations(lang: Lang): Translations {
  return translations[lang] || translations.en;
}

export function detectLanguage(): Lang {
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('he')) return 'he';
  if (browserLang.startsWith('es')) return 'es';
  return 'en';
}

export const supportedLangs: Lang[] = ['he', 'en', 'es'];

export const langLabels: Record<Lang, string> = {
  he: 'עברית',
  en: 'English',
  es: 'Espanol',
};

export const langFlags: Record<Lang, string> = {
  he: 'IL',
  en: 'US',
  es: 'ES',
};
