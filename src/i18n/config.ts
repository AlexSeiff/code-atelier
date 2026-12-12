import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import de from '../locales/de.json';
import en from '../locales/en.json';
import { loadEnglishLessons } from './englishLessons';

export const locales = ['de', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'de';
export const localeStorageKey = 'atelier-locale';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(localeStorageKey);
    if (isLocale(saved)) return saved;
  } catch { /* Fall back to the browser language. */ }
  const preferred = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  return preferred.some(language => language?.toLowerCase().startsWith('en')) ? 'en' : defaultLocale;
}

const initialLocale = detectLocale();
// English lesson texts load in parallel with the first render instead of after it.
if (initialLocale === 'en') loadEnglishLessons();

void i18n.use(initReactI18next).init({
  resources: { de: { translation: de }, en: { translation: en } },
  lng: initialLocale,
  fallbackLng: defaultLocale,
  supportedLngs: [...locales],
  interpolation: { escapeValue: false },
  returnNull: false,
});

export function changeLocale(locale: Locale) {
  try { localStorage.setItem(localeStorageKey, locale); } catch { /* The switch still works for this session. */ }
  // Selecting English again also retries a failed download.
  if (locale === 'en') loadEnglishLessons();
  void i18n.changeLanguage(locale);
  document.documentElement.lang = locale;
}

export { i18n };
