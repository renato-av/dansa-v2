"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type { PointerEvent } from "react";
import { temporada } from "@/config/temporada";
import { Reveal } from "./Reveal";

const iluminar = (e: PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
  e.currentTarget.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
};

/** Insinúa la mesa sin nombrar platos ni asociarlos a una danza. */
export function Flavors() {
  const t = useTranslations("sabores");
  const cifras = [["6", t("tiempos")], ["3", t("cocteles")], [t("duracionValor"), t("duracion")]];
  return (
    <section className="bg-black py-28">
      <div className="contenedor">
        <Reveal className="text-center">
          <p className="antetitulo">{t("antetitulo")}</p>
          <h2 className="titulo mt-5">{t("titulo")}</h2>
          <dl className="mt-12 grid grid-cols-3 gap-4">
            {cifras.map(([valor, etiqueta]) => (
              <div key={etiqueta} className="flex flex-col">
                <dt className="order-2 mt-2 text-sm text-crema/70">{etiqueta}</dt>
                <dd className="font-titulo text-4xl whitespace-nowrap text-oro sm:text-7xl">{valor}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-crema/60">{t("nota")}</p>
        </Reveal>
        <p className="antetitulo mt-14 text-center max-md:hidden">{t("pista")}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {temporada.sabores.map((src, i) => (
            <Reveal key={src} retraso={i * 120} className={i % 2 ? "md:mt-12" : ""}>
              <div onPointerMove={iluminar} className="penumbra relative aspect-[3/4] overflow-hidden rounded-lg" style={{ animationDelay: `-${i * 2}s` }}>
                <Image src={src} alt={t("alt")} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
