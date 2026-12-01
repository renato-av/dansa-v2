"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { temporada } from "@/config/temporada";
import { Embers } from "./Embers";
import { useQuieto } from "./useQuieto";

export function Hero() {
  const t = useTranslations("portada");
  const s = useTranslations("temporada");
  const nav = useTranslations("nav");
  const seccion = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const [pausado, setPausado] = useState(false);
  const [trailer, setTrailer] = useState(false);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", quieto ? "0%" : "18%"]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPausado(true);
      return;
    }
    // El video arranca cuando el telón ya se abrió y la página terminó de cargar.
    let espera = 0;
    const arrancar = () => { espera = window.setTimeout(() => video.current?.play().catch(() => setPausado(true)), 1500); };
    if (document.readyState === "complete") arrancar();
    else window.addEventListener("load", arrancar, { once: true });
    return () => { window.clearTimeout(espera); window.removeEventListener("load", arrancar); };
  }, []);

  const alternar = () => {
    const v = video.current;
    if (v) void (v.paused ? v.play() : v.pause());
  };

  return (
    <section ref={seccion} className="relative isolate flex min-h-svh items-end overflow-hidden lg:items-center">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image src={temporada.fondoPortada} alt="" fill sizes="100vw" fetchPriority="high" loading="eager" className="object-cover opacity-45" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_40%,transparent,var(--color-noche)_85%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-noche" />
      {/* El video no tiene marco: se funde con el fondo mediante máscaras (ver .video-integrado). */}
      <div className="video-integrado absolute inset-0 -z-10 lg:left-auto lg:w-[min(50vw,48rem)]">
        <video ref={video} src={temporada.videoPortada} poster={temporada.posterPortada} muted loop playsInline preload="none" aria-label={t("video")}
          onLoadedMetadata={(e) => { e.currentTarget.currentTime = temporada.tramoVideo[0]; }}
          onTimeUpdate={(e) => { if (e.currentTarget.currentTime >= temporada.tramoVideo[1]) e.currentTarget.currentTime = temporada.tramoVideo[0]; }}
          onPlay={() => setPausado(false)} onPause={() => setPausado(true)} className="size-full object-cover" />
      </div>
      {/* En pantallas angostas el texto va encima del video y necesita sombra. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-noche from-15% via-noche/60 via-50% to-transparent to-75% lg:hidden" />
      <Embers />
      <button type="button" onClick={alternar} aria-label={pausado ? t("reproducir") : t("pausar")}
        className="absolute right-5 bottom-24 z-10 grid size-10 place-items-center rounded-full bg-black/50 text-sm max-lg:top-24 max-lg:bottom-auto">
        {pausado ? "▶" : "❚❚"}
      </button>

      <div className="contenedor relative pt-28 pb-24 [@media(max-height:500px)]:pt-20 [@media(max-height:500px)]:pb-6">
        <div className="max-lg:text-center lg:max-w-[48rem]">
          <h1>
            <span className="entrada mt-4 block font-titulo text-[clamp(min(4rem,17vw),13vw,10rem)] leading-[.9] font-black tracking-tight uppercase [@media(max-height:500px)]:mt-0 [@media(max-height:500px)]:text-6xl" style={{ animationDelay: ".15s" }}>
              {s("nombre")}
            </span>
            <span className="entrada mt-3 block font-titulo text-xl text-oro italic sm:text-3xl [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:text-xl" style={{ animationDelay: ".3s" }}>{s("subtitulo")}</span>
          </h1>
          <div className="entrada" style={{ animationDelay: ".45s" }}>
            <p className="mt-8 font-titulo text-3xl sm:text-4xl [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:text-2xl">{t("lema")}</p>
            <p className="mt-2 max-w-md text-crema/80 max-lg:mx-auto [@media(max-height:500px)]:hidden">{t("promesa")}</p>
            <div className="mt-8 flex flex-wrap gap-4 max-lg:justify-center [@media(max-height:500px)]:mt-3">
              <a href={site.comprar} target="_blank" rel="noopener" className="boton boton-rojo">{t("comprar")}</a>
              <button type="button" className="boton boton-linea" onClick={() => { setTrailer(true); video.current?.pause(); dialogo.current?.showModal(); }}>
                ▶ {t("trailer")}
              </button>
            </div>
          </div>
        </div>

      </div>

      <a href="#sobre" className="antetitulo absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce max-lg:hidden">{t("bajar")} ↓</a>

      <dialog ref={dialogo} onClose={() => { setTrailer(false); video.current?.play().catch(() => {}); }} aria-label={t("trailer")}
        className="m-auto w-[min(92vw,64rem)] bg-transparent text-crema backdrop:bg-black/90">
        <form method="dialog" className="mb-3 text-right"><button className="boton boton-linea">{nav("cerrar")} ✕</button></form>
        {trailer && (
          <iframe src={`https://www.youtube-nocookie.com/embed/${temporada.trailerYoutube}?autoplay=1&rel=0`} title={t("trailer")} allow="autoplay; encrypted-media; fullscreen" className="aspect-video w-full" />
        )}
      </dialog>
    </section>
  );
}
