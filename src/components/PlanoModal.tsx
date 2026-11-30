"use client";

import { useTranslations } from "next-intl";
import { useRef, useState, type PointerEvent } from "react";

const ZOOM = 1.8;
const RADIO = 80;

/** Plano original en un modal, con una lupa suave que sigue el cursor o el dedo. */
export function PlanoModal({ src, alt, ancho, alto }: { src: string; alt: string; ancho: number; alto: number }) {
  const t = useTranslations("mapa");
  const nav = useTranslations("nav");
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const [lupa, setLupa] = useState<{ x: number; y: number; w: number; h: number; tactil: boolean } | null>(null);

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) return setLupa(null);
    setLupa({ x, y, w: r.width, h: r.height, tactil: e.pointerType === "touch" });
  };

  return (
    <>
      <button type="button" onClick={() => { setAbierto(true); dialogo.current?.showModal(); }} className="underline underline-offset-4 hover:text-oro">
        {t("ampliar")}
      </button>
      <dialog ref={dialogo} aria-label={alt} onClose={() => { setAbierto(false); setLupa(null); }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(94vw,64rem,calc((100vh-10rem)*1.3))] max-w-none overflow-visible bg-transparent text-crema backdrop:bg-black/90">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-sm text-crema/80">
            <span className="pointer-coarse:hidden">{t("lupa")}</span>
            <span className="hidden pointer-coarse:inline">{t("lupaTactil")}</span>
          </p>
          <button type="button" onClick={() => dialogo.current?.close()} className="boton boton-linea">{nav("cerrar")} ✕</button>
        </div>
        {abierto && (
          <div onPointerMove={mover} onPointerDown={mover} onPointerLeave={() => setLupa(null)}
            className="relative cursor-crosshair touch-none rounded-xl bg-white select-none">
            {/* eslint-disable-next-line @next/next/no-img-element -- la lupa necesita el archivo original */}
            <img src={src} alt={alt} width={ancho} height={alto} draggable={false} className="h-auto w-full rounded-xl" />
            {lupa && (
              <div aria-hidden data-lupa className="pointer-events-none absolute rounded-full border-4 border-oro bg-white bg-no-repeat shadow-2xl"
                style={{
                  width: RADIO * 2,
                  height: RADIO * 2,
                  left: lupa.x - RADIO,
                  // Con el dedo, la lupa va encima para que no quede tapada.
                  top: lupa.y - RADIO - (lupa.tactil ? RADIO + 24 : 0),
                  backgroundImage: `url(${src})`,
                  backgroundSize: `${lupa.w * ZOOM}px ${lupa.h * ZOOM}px`,
                  // -4 descuenta el borde para que el centro coincida con el puntero.
                  backgroundPosition: `${RADIO - 4 - lupa.x * ZOOM}px ${RADIO - 4 - lupa.y * ZOOM}px`,
                }} />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
