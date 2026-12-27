export type Locale = "en" | "fr";
export type Localized<T> = Record<Locale, T>;

export const homePaths: Localized<string> = { en: "/", fr: "/fr/" };

/** Narrows Astro.currentLocale; anything that is not French renders in English. */
export const getLocale = (value?: string): Locale => (value === "fr" ? "fr" : "en");

export const workPath = (locale: Locale, slug: string) => `${homePaths[locale]}work/${slug}/`;

/** Every page exists at the same path in both languages, French under /fr/. */
export const alternatePaths = (pathname: string): Localized<string> => {
  const path = pathname.replace(/^\/fr(?=\/|$)/, "") || "/";
  return { en: path, fr: `/fr${path}` };
};
