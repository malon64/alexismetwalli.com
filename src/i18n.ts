export type Locale = "en" | "fr";
export type Localized<T> = Record<Locale, T>;

export const homePaths: Localized<string> = { en: "/", fr: "/fr/" };

/** Narrows Astro.currentLocale; anything that is not French renders in English. */
export const getLocale = (value?: string): Locale => (value === "fr" ? "fr" : "en");
