import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/LegalPage";
import { Migas } from "@/components/Migas";
import { metadatos } from "@/config/seo";
import type { Idioma } from "@/i18n/routing";
import { leerContenido, type Legal } from "@/lib/contenido";

export async function generateMetadata({ params }: PageProps<"/[locale]/politica-de-privacidad">) {
  return metadatos((await params).locale, "privacidad");
}

export default async function Page({ params }: PageProps<"/[locale]/politica-de-privacidad">) {
  const locale = (await params).locale as Idioma;
  setRequestLocale(locale);
  const t = await getTranslations("meta.privacidad");
  const { secciones } = await leerContenido<Legal>(locale, "privacidad");
  return (
    <>
      <Migas locale={locale} pagina="privacidad" />
      <LegalPage titulo={t("titulo")} secciones={secciones} />
    </>
  );
}
