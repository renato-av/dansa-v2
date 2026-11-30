import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type Idioma } from "@/i18n/routing";
import { seoActivo } from "./modo";

/** La maqueta no se indexa. Al lanzar: SITIO_INDEXABLE=1 al compilar (ver README). */
export const indexable = seoActivo && process.env.SITIO_INDEXABLE === "1";
export const urlSitio = process.env.SITE_URL ?? "https://dansa.pe";

export const codigos: Record<Idioma, string> = { es: "es-PE", en: "en", zh: "zh-CN", pt: "pt-BR" };

export const url = (locale: Idioma, ruta: string) =>
  `${urlSitio}${locale === routing.defaultLocale ? "" : `/${locale}`}${ruta === "/" ? "/" : `${ruta}/`}`;

export const alternos = (ruta: string) => ({
  ...Object.fromEntries(routing.locales.map((l) => [codigos[l], url(l, ruta)])),
  "x-default": url(routing.defaultLocale, ruta),
});

export type Pagina = "inicio" | "mapa" | "preguntas" | "contacto" | "privacidad" | "terminos";
export const rutas: Record<Pagina, string> = {
  inicio: "/",
  mapa: "/mapa-de-asientos",
  preguntas: "/preguntas-frecuentes",
  contacto: "/contacto",
  privacidad: "/politica-de-privacidad",
  terminos: "/terminos-y-condiciones",
};

export async function metadatos(idioma: string, pagina: Pagina): Promise<Metadata> {
  const locale = idioma as Idioma;
  const t = await getTranslations({ locale, namespace: "meta" });
  const titulo = t(`${pagina}.titulo`);
  const title = pagina === "inicio" ? { absolute: titulo } : titulo;
  // Sin SEO solo queda el título de la pestaña.
  if (!seoActivo) return { title };
  const description = t(`${pagina}.descripcion`);
  const tituloCompartido = pagina === "inicio" ? t("compartir") : `${titulo} - DanSa`;
  const imagen = { url: "/media/banner-siente-el-peru.jpg", width: 836, height: 522 };
  return {
    title,
    description,
    alternates: { canonical: url(locale, rutas[pagina]), languages: alternos(rutas[pagina]) },
    openGraph: { type: "website", siteName: "DanSa", locale: codigos[locale].replace("-", "_"), title: tituloCompartido, description, url: url(locale, rutas[pagina]), images: [imagen] },
    twitter: { card: "summary_large_image", title: tituloCompartido, description, images: [imagen.url] },
  };
}
