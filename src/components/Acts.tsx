"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { temporada } from "@/config/temporada";

/** En escritorio la imagen queda fija y cambia con cada acto; en móvil cada acto lleva su foto. */
export function Acts() {
  const t = useTranslations("temporada");
  const e = useTranslations("espectaculo");
  const [activo, setActivo] = useState(0);
  const titulos = useRef<(HTMLHeadingElement | null)[]>([]);

  // Manda el último subtítulo que ya entró entero en pantalla. Al subir, su foto se va junto con él,
  // así nunca queda la foto de un acto cuyo texto todavía no se ve.
  useEffect(() => {
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      const i = titulos.current.findLastIndex((h) => h !== null && h.getBoundingClientRect().bottom <= window.innerHeight);
      setActivo(Math.max(i, 0));
    };
    const pedir = () => {
      cuadro ||= requestAnimationFrame(medir);
    };
    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <section className="py-24 transition-colors duration-700" style={{ backgroundColor: temporada.actos[activo].ambiente }}>
      <div className="contenedor">
        <p className="antetitulo">{e("antetitulo")}</p>
        <h2 className="titulo mt-4">{e("titulo")}</h2>

        <div className="mt-10 lg:grid lg:grid-cols-2 lg:gap-20">
          <div>
            {temporada.actos.map((acto, i) => (
              <article key={acto.key} className="flex flex-col justify-center py-12 lg:min-h-[80vh]">
                <Image src={acto.imagen} alt={t(`actos.${acto.key}.alt`)} width={720} height={864} sizes="(min-width: 1024px) 1px, 92vw" className="mb-8 w-full rounded-lg lg:hidden" />
                <p className="font-titulo text-2xl text-oro italic">{t(`actos.${acto.key}.numero`)}</p>
                <h3 ref={(el) => { titulos.current[i] = el; }} className="titulo mt-3">{t(`actos.${acto.key}.titulo`)}</h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-crema/85">{t(`actos.${acto.key}.texto`)}</p>
              </article>
            ))}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-24">
              <div className="relative mx-auto aspect-[5/6] max-h-[calc(100vh-8rem)] overflow-hidden rounded-t-full border border-oro/40">
              {temporada.actos.map((acto, i) => (
                <Image key={acto.key} src={acto.imagen} alt={t(`actos.${acto.key}.alt`)} fill sizes="(min-width: 1024px) 580px, 1px"
                  aria-hidden={i !== activo}
                  className={`object-cover transition duration-700 ${i === activo ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
