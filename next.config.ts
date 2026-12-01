import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Con el español sin prefijo, la predicción de rutas confunde "/contacto/" con un idioma y precarga con 404.
  experimental: { optimisticRouting: false },
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75] },
  // Maqueta: ningún buscador debe indexarla.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
