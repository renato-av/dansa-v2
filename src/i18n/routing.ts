import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en", "zh", "pt"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  // Sin cabeceras hreflang: el SEO no forma parte de la maqueta.
  alternateLinks: false,
});

export type Idioma = (typeof routing.locales)[number];

/** Valor de `lang` de cada idioma. */
export const codigos: Record<Idioma, string> = { es: "es-PE", en: "en", zh: "zh-CN", pt: "pt-BR" };
