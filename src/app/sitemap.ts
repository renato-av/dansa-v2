import type { MetadataRoute } from "next";
import { seoActivo } from "@/config/modo";
import { alternos, rutas, url } from "@/config/seo";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!seoActivo) return [];
  return Object.values(rutas).flatMap((ruta) =>
    routing.locales.map((l) => ({ url: url(l, ruta), alternates: { languages: alternos(ruta) } })),
  );
}
