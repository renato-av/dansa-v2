"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { site } from "@/config/site";
import resenas from "@/data/resenas.json";
import { desplazar } from "./Gallery";
import { Reveal } from "./Reveal";

/** Copia fija de las reseñas publicadas hoy. El avance es manual. */
export function Reviews() {
  const t = useTranslations("resenas");
  const pista = useRef<HTMLUListElement>(null);
  return (
    <section className="bg-escena py-28">
      <div className="contenedor">
        <Reveal className="text-center">
          <p className="antetitulo">{t("antetitulo")} · {t("conteo", { total: site.totalResenas })}</p>
          <h2 className="titulo mt-4">{t("titulo")}</h2>
        </Reveal>
        <ul ref={pista} tabIndex={0} aria-label={t("lista")} className="sin-barra mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto">
          {resenas.map((r) => (
            <li key={r.autor} className="flex w-full shrink-0 snap-start flex-col rounded-lg border border-crema/10 bg-noche p-7 sm:w-[calc(50%-.625rem)] lg:w-[calc(33.333%-.834rem)]">
              <p role="img" aria-label={t("estrellas", { n: r.estrellas })} className="tracking-widest text-oro">
                {"★".repeat(r.estrellas)}<span className="opacity-30">{"★".repeat(5 - r.estrellas)}</span>
              </p>
              <h3 className="mt-4 font-titulo text-xl">{r.titulo}</h3>
              <blockquote className="mt-3 text-sm leading-relaxed text-crema/75">{r.texto}</blockquote>
              <p className="mt-auto pt-5 text-sm font-bold">{r.autor}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" className="boton boton-linea" aria-label={t("anterior")} onClick={() => desplazar(pista.current, -1)}>←</button>
          <a href={site.tripadvisor} target="_blank" rel="noopener" className="boton boton-linea max-sm:order-last">{t("escribir")}</a>
          <button type="button" className="boton boton-linea" aria-label={t("siguiente")} onClick={() => desplazar(pista.current, 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
