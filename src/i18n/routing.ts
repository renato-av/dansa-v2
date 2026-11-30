import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en", "zh", "pt"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  // Los hreflang van en los metadatos de cada página y en el sitemap.
  alternateLinks: false,
});

export type Idioma = (typeof routing.locales)[number];
