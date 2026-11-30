import Image from "next/image";
import { useTranslations } from "next-intl";
import { site } from "@/config/site";
import { temporada } from "@/config/temporada";
import { Reveal } from "./Reveal";

export function Finale() {
  const t = useTranslations("final");
  const p = useTranslations("portada");
  return (
    <section className="bg-black py-24 text-center">
      <Reveal className="contenedor">
        <h2 className="titulo">{t("titulo")}</h2>
        <Image src={temporada.banner} alt={t("alt")} width={1600} height={900} sizes="(min-width: 1024px) 960px, 92vw" className="mx-auto mt-10 w-full max-w-[60rem] rounded-lg" />
        <a href={site.comprar} target="_blank" rel="noopener" className="boton boton-rojo latido mt-10 text-lg">{p("comprar")}</a>
      </Reveal>
    </section>
  );
}
