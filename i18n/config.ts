// ─── i18n Configuration ────────────────────────────────────────────────────
// To add a new language: 
//   1. Add its code to `locales` below.
//   2. Create `messages/<code>.json` with translated strings.
//   3. Add an entry to `localeCountryCodes` with the ISO 3166-1 alpha-2 country code.
//   That's it!
// ─────────────────────────────────────────────────────────────────────────────

export const locales = ['en', 'es', 'pt', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
};

// ISO 3166-1 alpha-2 country codes used by flagcdn.com
export const localeCountryCodes: Record<Locale, string> = {
  en: 'us',
  es: 'es',
  pt: 'br',
  fr: 'fr',
};

/** Returns a flagcdn.com URL for a 20×15 flag image */
export function getFlagUrl(locale: Locale): string {
  return `https://flagcdn.com/20x15/${localeCountryCodes[locale]}.png`;
}
