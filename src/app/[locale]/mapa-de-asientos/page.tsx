import { getTranslations, setRequestLocale } from "next-intl/server";
import { Migas } from "@/components/Migas";
import { PageHeader } from "@/components/PageHeader";
import { SeatMap } from "@/components/SeatMap";
import { metadatos } from "@/config/seo";
import type { Idioma } from "@/i18n/routing";

export async function generateMetadata({ params }: PageProps<"/[locale]/mapa-de-asientos">) {
  return metadatos((await params).locale, "mapa");
}

export default async function Page({ params }: PageProps<"/[locale]/mapa-de-asientos">) {
  const locale = (await params).locale as Idioma;
  setRequestLocale(locale);
  const t = await getTranslations("mapa");
  return (
    <>
      <Migas locale={locale} pagina="mapa" />
      <PageHeader antetitulo={t("antetitulo")} titulo={t("titulo")} bajada={t("bajada")} imagen="/media/cabecera-mapa.jpg" />
      <SeatMap />
    </>
  );
}
