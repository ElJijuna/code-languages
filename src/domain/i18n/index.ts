import type { BaseLocale, Language, Locale, LocalizedLanguage } from '@/types';

/**
 * Copies arrays and plain objects so callers cannot mutate the shared catalog
 * through a localized result. Language metadata is shallow, so this stays cheap.
 */
const cloneMetadata = <Value>(value: Value): Value => {
  if (Array.isArray(value)) {
    return value.map(cloneMetadata) as Value;
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [key, cloneMetadata(nested)]),
    ) as Value;
  }

  return value;
};

/**
 * Returns a language with its content resolved for the given locale.
 *
 * The result is a fresh copy: mutating it never changes the catalog data.
 */
export const localizeLanguage = (language: Language, locale: Locale = 'en'): LocalizedLanguage => {
  const { i18n, ...rawMetadata } = language;
  const metadata = cloneMetadata(rawMetadata);
  const resolvedLocale = resolveLocale(i18n, locale);
  /* v8 ignore next -- resolveLocale always returns a locale present in i18n */
  const content = i18n[resolvedLocale] ?? i18n.en;

  return {
    ...metadata,
    ...content,
    locale,
    resolvedLocale,
    availableLocales: Object.keys(i18n) as BaseLocale[],
  };
};

const resolveLocale = (translations: Language['i18n'], locale: Locale): BaseLocale => {
  const normalizedLocale = locale.toLowerCase();
  const exactLocale = normalizedLocale as BaseLocale;

  if (Object.hasOwn(translations, exactLocale)) {
    return exactLocale;
  }

  const baseLocale = normalizedLocale.split('-')[0] as BaseLocale;

  if (Object.hasOwn(translations, baseLocale)) {
    return baseLocale;
  }

  return 'en';
};
