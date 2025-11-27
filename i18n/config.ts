export const locales = ['ru', 'en', 'de', 'pl', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

