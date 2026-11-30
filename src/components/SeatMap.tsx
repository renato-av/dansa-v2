"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { site } from "@/config/site";
import mapas from "@/data/mapas.json";
import { PlanoModal } from "./PlanoModal";

type Nivel = keyof typeof mapas;
type Zona = "platea" | "plateaPosterior" | "mezzanine" | "mezzaninePosterior" | "cultural";

const niveles: Record<Nivel, { zona: Zona; precio: number; conadis?: number; color: string }[]> = {
  platea: [
    { zona: "platea", precio: 150, conadis: 120, color: "#e30713" },
    { zona: "plateaPosterior", precio: 130, conadis: 104, color: "#524f9d" },
  ],
  mezzanine: [
    { zona: "mezzanine", precio: 110, color: "#e30713" },
    { zona: "mezzaninePosterior", precio: 100, color: "#524f9d" },
    { zona: "cultural", precio: 15, color: "#009d42" },
  ],
};

/** Informativo: sobre el plano original se resalta la zona elegida. La compra sigue en Joinnus. */
export function SeatMap() {
  const t = useTranslations("mapa");
  const nav = useTranslations("nav");
  const [nivel, setNivel] = useState<Nivel>("platea");
  const [zona, setZona] = useState<Zona | null>(null);

  return (
    <section className="contenedor py-16">
      <div role="group" aria-label={t("niveles")} className="flex justify-center gap-3">
        {(Object.keys(niveles) as Nivel[]).map((n) => (
          <button key={n} type="button" aria-pressed={n === nivel} onClick={() => { setNivel(n); setZona(null); }}
            className={`boton ${n === nivel ? "boton-rojo" : "boton-linea"}`}>
            {t(n)}
          </button>
        ))}
      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
        {(Object.keys(niveles) as Nivel[]).map((n) => (
          <figure key={n} hidden={n !== nivel} className="lg:sticky lg:top-24">
            <div className="entrada overflow-hidden rounded-xl bg-white p-2">
              <div className="relative">
                <Image src={`/media/mapa-${n}.jpg`} alt={t("plano", { nivel: t(n) })} width={mapas[n].ancho} height={mapas[n].alto} sizes="(min-width: 1024px) 720px, 95vw" className="h-auto w-full" />
                <svg viewBox={`0 0 ${mapas[n].ancho} ${mapas[n].alto}`} className="absolute inset-0 size-full">
                  {mapas[n].formas.map((f) => {
                    const activa = zona === f.zona;
                    const apagada = zona !== null && !activa;
                    return (
                      <polygon key={f.puntos} points={f.puntos} onClick={() => setZona(f.zona as Zona)} className="cursor-pointer transition-all duration-300"
                        fill={apagada ? "#fff" : "transparent"} fillOpacity={apagada ? 0.82 : 1}
                        stroke={activa ? "#d9a94e" : "none"} strokeWidth={activa ? 12 : 0} />
                    );
                  })}
                </svg>
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-crema/70">
              <span>{t("ayuda")}</span>
              <PlanoModal src={`/media/mapa-${n}.jpg`} alt={t("plano", { nivel: t(n) })} ancho={mapas[n].ancho} alto={mapas[n].alto} />
            </figcaption>
          </figure>
        ))}

        <div>
          <h2 className="antetitulo">{t("tarifas")}</h2>
          {/* Los dos niveles van en el HTML; solo se muestra el elegido. */}
          {(Object.keys(niveles) as Nivel[]).map((n) => (
            <div key={n} hidden={n !== nivel}>
              <ul className="mt-5 space-y-3">
                {niveles[n].map((z) => (
                  <li key={z.zona}>
                    <button type="button" aria-pressed={zona === z.zona} onClick={() => setZona(zona === z.zona ? null : z.zona)}
                      className="block w-full rounded-lg border border-crema/15 p-5 text-left transition-colors hover:border-oro/60 aria-pressed:border-oro aria-pressed:bg-oro/10">
                      <span className="flex items-center gap-3">
                        <span aria-hidden className="size-4 shrink-0 rounded-sm" style={{ background: z.color }} />
                        <span className="font-titulo text-xl">{t(`zonas.${z.zona}`)}</span>
                        <span className="ml-auto font-titulo text-2xl whitespace-nowrap text-oro">US$ {z.precio}</span>
                      </span>
                      {z.conadis && (
                        <span className="mt-2 flex justify-between gap-3 pl-7 text-sm">
                          <span>{t(`zonas.${z.zona}`)} {t("conadis")}</span>
                          <span className="font-bold whitespace-nowrap">US$ {z.conadis}</span>
                        </span>
                      )}
                      <span className="mt-2 block pl-7 text-sm text-crema/70">{z.zona === "cultural" ? t("soloShow") : t("menu")}</span>
                      {z.zona === "cultural" && <span className="mt-1 block pl-7 text-sm text-crema/70">{t("culturalNota")}</span>}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-crema/75">{n === "platea" ? t("plateaNota") : t("mezzanineNota")}</p>
              {n === "platea" && <p className="mt-2 text-sm text-crema/75">{t("conadisNota")}</p>}
            </div>
          ))}
          <a href={site.comprar} target="_blank" rel="noopener" className="boton boton-rojo mt-8 w-full">{nav("comprar")}</a>
          <p className="mt-3 text-center text-sm text-crema/65">{t("informativo")}</p>
        </div>
      </div>
    </section>
  );
}
