import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/About";
import { Acts } from "@/components/Acts";
import { Curtain } from "@/components/Curtain";
import { Finale } from "@/components/Finale";
import { Flavors } from "@/components/Flavors";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { Seats } from "@/components/Seats";
import { metadatos } from "@/config/titulos";
import type { Idioma } from "@/i18n/routing";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return metadatos((await params).locale, "inicio");
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Idioma);
  return (
    <>
      <Curtain />
      <Hero />
      <About />
      <Flavors />
      <Acts />
      <Gallery />
      <Reviews />
      <Seats />
      <Finale />
    </>
  );
}
