import { getTranslations } from "next-intl/server";
import { rutas, url, type Pagina } from "@/config/seo";
import type { Idioma } from "@/i18n/routing";
import { JsonLd } from "./JsonLd";

export async function Migas({ locale, pagina }: { locale: Idioma; pagina: Pagina }) {
  const t = await getTranslations({ locale });
  return (
    <JsonLd datos={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("nav.inicio"), item: url(locale, "/") },
        { "@type": "ListItem", position: 2, name: t(`meta.${pagina}.titulo`), item: url(locale, rutas[pagina]) },
      ],
    }} />
  );
}
