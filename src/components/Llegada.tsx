"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { site } from "@/config/site";
import { Icono, type NombreIcono } from "./Icono";

const lugares = {
  local: { consulta: "Av. Rivera Navarrete 2692, Lince 15046", enlace: site.mapa },
  estacionamiento: { consulta: "Calle Francisco Masías 2823, San Isidro 15046", enlace: "https://maps.app.goo.gl/2d5sCrSe7caUpGbt5" },
};

const pasos: { key: "estaciona" | "traslado" | "show"; icono: NombreIcono; lugar?: keyof typeof lugares }[] = [
  { key: "estaciona", icono: "auto", lugar: "estacionamiento" },
  { key: "traslado", icono: "bus" },
  { key: "show", icono: "mascara", lugar: "local" },
];

/** Un solo mapa para el local y el estacionamiento, guiado por los pasos de la llegada. */
export function Llegada() {
  const t = useTranslations("contacto.llegada");
  const idioma = useLocale();
  const [lugar, setLugar] = useState<keyof typeof lugares>("local");
  const { consulta, enlace } = lugares[lugar];

  return (
    <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-[1fr_1.4fr]">
      <ol>
        {pasos.map((p, i) => {
          const activo = p.lugar === lugar;
          const cuerpo = (
            <>
              <span className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full border transition-colors ${activo ? "border-rojo bg-rojo text-white" : "border-oro/50 bg-escena text-oro"}`}>
                <Icono nombre={p.icono} className="size-6" />
              </span>
              <span className="text-left">
                <span className="block font-titulo text-xl">{t(`${p.key}.titulo`)}</span>
                <span className="mt-1 block text-sm leading-relaxed text-crema/75">{t(`${p.key}.texto`)}</span>
                {p.lugar && <span className="mt-2 block text-xs font-bold text-oro underline-offset-4 group-hover:underline">{t("verEnMapa")}</span>}
              </span>
            </>
          );
          return (
            <li key={p.key} className="relative pb-8 last:pb-0">
              {i < pasos.length - 1 && <span aria-hidden className="absolute top-12 bottom-0 left-6 border-l border-dashed border-oro/40" />}
              {p.lugar ? (
                <button type="button" aria-pressed={activo} onClick={() => setLugar(p.lugar!)} className="group flex w-full gap-4">{cuerpo}</button>
              ) : (
                <div className="flex gap-4">{cuerpo}</div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col items-start gap-4">
        <iframe key={lugar} src={`https://maps.google.com/maps?q=${encodeURIComponent(consulta)}&z=17&output=embed&hl=${idioma}`} title={t(`${lugar}Marco`)}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mapa-oscuro min-h-[22rem] w-full flex-1 rounded-2xl" />
        <a href={enlace} target="_blank" rel="noopener" className="boton boton-linea">{t("comoLlegar")}</a>
      </div>
    </div>
  );
}
