"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { temporada } from "@/config/temporada";
import { Reveal } from "./Reveal";

export function desplazar(el: HTMLElement | null, sentido: 1 | -1) {
  el?.scrollBy({ left: sentido * el.clientWidth * 0.8, behavior: "smooth" });
}

export function Gallery() {
  const t = useTranslations("noche");
  const nav = useTranslations("nav");
  const pista = useRef<HTMLUListElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState<number | null>(null);
  const total = temporada.noche.length;
  const foto = abierta === null ? null : temporada.noche[abierta];
  const mover = (paso: number) => setAbierta((i) => (i === null ? i : (i + paso + total) % total));

  return (
    <section className="py-28">
      <Reveal className="contenedor flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="antetitulo">{t("antetitulo")}</p>
          <h2 className="titulo mt-4">{t("titulo")}</h2>
        </div>
        <div className="flex gap-3">
          <button type="button" className="boton boton-linea !px-5" aria-label={t("anterior")} onClick={() => desplazar(pista.current, -1)}>←</button>
          <button type="button" className="boton boton-linea !px-5" aria-label={t("siguiente")} onClick={() => desplazar(pista.current, 1)}>→</button>
        </div>
      </Reveal>
      <ul ref={pista} className="sin-barra mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5">
        {temporada.noche.map((f, i) => (
          <li key={f.key} className="shrink-0 snap-center">
            <button type="button" aria-label={`${t("ampliar")}: ${t(`alt.${f.key}`)}`} onClick={() => { setAbierta(i); dialogo.current?.showModal(); }}
              className="group relative block aspect-[3/2] h-[clamp(14rem,45vh,28rem)] max-w-[85vw] overflow-hidden rounded-lg">
              <Image src={f.imagen} alt={t(`alt.${f.key}`)} fill sizes="(min-width: 768px) 670px, 85vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogo} onClose={() => setAbierta(null)} aria-label={t("titulo")}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") mover(-1); if (e.key === "ArrowRight") mover(1); }}
        className="m-auto w-[min(94vw,80rem)] bg-transparent text-crema backdrop:bg-black/95">
        {foto && (
          <figure>
            <div className="relative h-[70vh]">
              <Image key={foto.key} src={foto.imagen} alt={t(`alt.${foto.key}`)} fill sizes="94vw" className="entrada object-contain" />
            </div>
            <figcaption className="mt-4 text-center">{t(`alt.${foto.key}`)}</figcaption>
          </figure>
        )}
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className="boton boton-linea" aria-label={t("anterior")} onClick={() => mover(-1)}>←</button>
          <button type="button" className="boton boton-linea" onClick={() => dialogo.current?.close()}>{nav("cerrar")} ✕</button>
          <button type="button" className="boton boton-linea" aria-label={t("siguiente")} onClick={() => mover(1)}>→</button>
        </div>
      </dialog>
    </section>
  );
}
