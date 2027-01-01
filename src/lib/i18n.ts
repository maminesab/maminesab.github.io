export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Localized = Record<Locale, string>;

/** Content as it is written: every text can be one string, or one string for each language. */
export type Raw<T> = T extends string
  ? T | Localized
  : T extends readonly (infer Item)[]
    ? Raw<Item>[]
    : T extends object
      ? { [Key in keyof T]: Raw<T[Key]> }
      : T;

function isLocalized(value: object): value is Localized {
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => (locales as readonly string[]).includes(key));
}

/** Picks one language in nested content. A missing language stays undefined, so the validation reports it. */
export function resolve<T>(raw: Raw<T>, locale: Locale): T;
export function resolve(raw: unknown, locale: Locale): unknown {
  if (Array.isArray(raw)) return raw.map((item) => resolve(item, locale));
  if (raw === null || typeof raw !== "object") return raw;
  if (isLocalized(raw)) return raw[locale];
  return Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, resolve(value, locale)]));
}

/** English lives at the root, French below /fr/. */
export function localePath(locale: Locale, path: string): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Address of the same page in the other language. */
export function otherLanguage(pathname: string): { locale: Locale; path: string } {
  const french = pathname === "/fr" || pathname.startsWith("/fr/");
  return french ? { locale: "en", path: pathname.slice(3) || "/" } : { locale: "fr", path: `/fr${pathname}` };
}
