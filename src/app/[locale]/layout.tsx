import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SoundButton } from "@/components/SoundButton";
import { WhatsApp } from "@/components/WhatsApp";
import { codigos, indexable, urlSitio } from "@/config/seo";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import "../globals.css";

const titulo = Fraunces({ subsets: ["latin"], variable: "--fuente-titulo" });
const texto = Manrope({ subsets: ["latin"], variable: "--fuente-texto" });

export const viewport: Viewport = { themeColor: "#0c0807" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: { default: "DanSa", template: "%s - DanSa" },
  robots: indexable ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false },
  icons: { icon: "/media/icono.jpg" },
};

const organizacion = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${urlSitio}/#organization`,
      name: "DanSa - Danzas y Sabores del Perú",
      url: `${urlSitio}/`,
      logo: `${urlSitio}/media/logo-rojo-2.jpg`,
      email: site.correo,
      telephone: "+51 1 219 9000",
      sameAs: site.redes.map((r) => r.href),
    },
    {
      "@type": "EntertainmentBusiness",
      "@id": `${urlSitio}/#local`,
      name: "DanSa",
      url: `${urlSitio}/`,
      image: `${urlSitio}/media/banner-siente-el-peru.jpg`,
      telephone: "+51 1 219 9000",
      address: { "@type": "PostalAddress", streetAddress: site.direccion, addressLocality: "Lince", addressRegion: "Lima", addressCountry: "PE" },
      hasMap: site.mapa,
      parentOrganization: { "@id": `${urlSitio}/#organization` },
    },
  ],
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={codigos[locale]} className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <JsonLd datos={organizacion} />
        <NextIntlClientProvider>
          <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-rojo focus:px-4 focus:py-2">
            {t("saltar")}
          </a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <SoundButton />
          <WhatsApp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
