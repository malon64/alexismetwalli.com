import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://alexismetwalli.com",
  output: "static",
  // English stays at the root, French lives under /fr/.
  i18n: { defaultLocale: "en", locales: ["en", "fr"] },
  integrations: [sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", fr: "fr" } } })],
});
