import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/LegalPage";
import { Migas } from "@/components/Migas";
import { metadatos } from "@/config/seo";
import type { Idioma } from "@/i18n/routing";
import { leerContenido, type Legal } from "@/lib/contenido";

export async function generateMetadata({ params }: PageProps<"/[locale]/terminos-y-condiciones">) {
  return metadatos((await params).locale, "terminos");
}

export default async function Page({ params }: PageProps<"/[locale]/terminos-y-condiciones">) {
  const locale = (await params).locale as Idioma;
  setRequestLocale(locale);
  const t = await getTranslations("meta.terminos");
  const legal = await getTranslations("legal");
  const { secciones } = await leerContenido<Legal>(locale, "terminos");
  return (
    <>
      <Migas locale={locale} pagina="terminos" />
      <LegalPage titulo={t("titulo")} subtitulo={legal("subtituloTerminos")} secciones={secciones} />
    </>
  );
}
