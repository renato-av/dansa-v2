import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OcultarAlBajar } from "@/components/OcultarAlBajar";
import { SoundButton } from "@/components/SoundButton";
import { WhatsApp } from "@/components/WhatsApp";
import { codigos, routing } from "@/i18n/routing";
import "../globals.css";

const titulo = Fraunces({ subsets: ["latin"], variable: "--fuente-titulo" });
const texto = Manrope({ subsets: ["latin"], variable: "--fuente-texto" });

export const viewport: Viewport = { themeColor: "#0c0807" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: { default: "DanSa", template: "%s - DanSa" },
  // Es una maqueta: no debe aparecer en buscadores ni competir con el sitio real.
  robots: { index: false, follow: false },
  icons: { icon: "/media/icono.jpg" },
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={codigos[locale]} className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <NextIntlClientProvider>
          <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-rojo focus:px-4 focus:py-2">
            {t("saltar")}
          </a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <OcultarAlBajar />
          <SoundButton />
          <WhatsApp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
