import { getTranslations, setRequestLocale } from "next-intl/server";
import { Faq } from "@/components/Faq";
import { Migas } from "@/components/Migas";
import { PageHeader } from "@/components/PageHeader";
import { metadatos } from "@/config/seo";
import { Link } from "@/i18n/navigation";
import type { Idioma } from "@/i18n/routing";
import { leerContenido, type Preguntas } from "@/lib/contenido";

export async function generateMetadata({ params }: PageProps<"/[locale]/preguntas-frecuentes">) {
  return metadatos((await params).locale, "preguntas");
}

export default async function Page({ params }: PageProps<"/[locale]/preguntas-frecuentes">) {
  const locale = (await params).locale as Idioma;
  setRequestLocale(locale);
  const t = await getTranslations("preguntas");
  const { grupos } = await leerContenido<Preguntas>(locale, "preguntas");
  return (
    <>
      <Migas locale={locale} pagina="preguntas" />
      <PageHeader antetitulo={t("antetitulo")} titulo={t("titulo")} imagen="/media/cabecera-preguntas.jpg" />
      <Faq grupos={grupos} />
      <p className="pb-24 text-center">
        <span className="mb-4 block font-titulo text-2xl">{t("otra")}</span>
        <Link href="/contacto" className="boton boton-linea">{t("contactar")}</Link>
      </p>
    </>
  );
}
