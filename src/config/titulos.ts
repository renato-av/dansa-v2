import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Idioma } from "@/i18n/routing";

export type Pagina = "inicio" | "mapa" | "preguntas" | "contacto" | "privacidad" | "terminos";

/** Título de la pestaña. La maqueta no lleva SEO: se implementa si el proyecto avanza. */
export async function metadatos(idioma: string, pagina: Pagina): Promise<Metadata> {
  const t = await getTranslations({ locale: idioma as Idioma, namespace: "meta" });
  const titulo = t(`${pagina}.titulo`);
  return { title: pagina === "inicio" ? { absolute: titulo } : titulo };
}
