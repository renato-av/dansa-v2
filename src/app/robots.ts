import type { MetadataRoute } from "next";
import { seoActivo } from "@/config/modo";
import { urlSitio } from "@/config/seo";

// Se permite rastrear para que los buscadores lean el "noindex" de la maqueta.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, ...(seoActivo && { sitemap: `${urlSitio}/sitemap.xml` }) };
}
