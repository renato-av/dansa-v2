import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { seoActivo } from "./src/config/modo";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Con el español sin prefijo, la predicción de rutas confunde "/contacto/" con un idioma y precarga con 404.
  experimental: { optimisticRouting: false },
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75] },
  // Maqueta: ningún buscador debe indexarla, salvo que se compile con SITIO_INDEXABLE=1.
  async headers() {
    if (seoActivo && process.env.SITIO_INDEXABLE === "1") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    return [
      { source: "/dansa-danzas-y-sabores-del-peru", destination: "/", permanent: true },
      { source: "/elementskit-content/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
