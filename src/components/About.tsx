"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { useQuieto } from "./useQuieto";

export function About() {
  const t = useTranslations("sobre");
  const ref = useRef<HTMLElement>(null);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const arriba = useTransform(scrollYProgress, [0, 1], quieto ? [0, 0] : [50, -50]);
  const abajo = useTransform(scrollYProgress, [0, 1], quieto ? [0, 0] : [-20, 90]);

  return (
    <section ref={ref} id="sobre" className="contenedor grid scroll-mt-20 items-center gap-20 py-28 lg:grid-cols-2">
      <Reveal>
        <p className="antetitulo">{t("antetitulo")}</p>
        <h2 className="titulo mt-5">{t("titulo")}</h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-crema/80">{t("texto")}</p>
      </Reveal>
      <div className="relative mx-auto w-full max-w-md pb-16">
        <motion.div style={{ y: arriba }} className="ml-auto w-4/5">
          <Image src="/media/marinera.jpg" alt={t("altMarinera")} width={720} height={970} sizes="(min-width: 1024px) 360px, 75vw" className="rounded-t-full" />
        </motion.div>
        <motion.div style={{ y: abajo }} className="absolute bottom-0 left-0 w-[45%]">
          <Image src="/media/mascara.jpg" alt={t("altMascara")} width={450} height={579} sizes="220px" className="border-4 border-noche shadow-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
