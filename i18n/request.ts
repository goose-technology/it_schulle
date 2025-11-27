import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  let messages;
  try {
    if (locale === 'ru') {
      messages = (await import('../messages/ru.json')).default;
    } else if (locale === 'en') {
      messages = (await import('../messages/en.json')).default;
    } else if (locale === 'de') {
      messages = (await import('../messages/de.json')).default;
    } else if (locale === 'pl') {
      messages = (await import('../messages/pl.json')).default;
    } else if (locale === 'fr') {
      messages = (await import('../messages/fr.json')).default;
    } else {
      messages = (await import('../messages/ru.json')).default;
    }
  } catch (error) {
    messages = (await import('../messages/ru.json')).default;
  }

  return {
    locale,
    messages,
  };
});

