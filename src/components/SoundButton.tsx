"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { temporada } from "@/config/temporada";

/** El sonido empieza apagado y el archivo no se descarga hasta que se pide. */
export function SoundButton() {
  const t = useTranslations("sonido");
  const audio = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);

  const alternar = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setSonando(false));
    else a.pause();
  };

  return (
    <>
      <audio ref={audio} src={temporada.audio} preload="none" loop onPlay={() => setSonando(true)} onPause={() => setSonando(false)} />
      <button type="button" onClick={alternar} aria-pressed={sonando} title={sonando ? t("pausar") : t("activar")}
        className="flotante fixed bottom-4 left-4 z-40 flex h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-oro/40 bg-noche/85 px-3 text-xs font-bold backdrop-blur">
        <svg viewBox="0 0 24 24" className="size-5 text-oro" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="M4 9h4l5-4v14l-5-4H4z" strokeLinejoin="round" />
          {sonando ? <path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" /> : <path d="m16.5 9.5 5 5m0-5-5 5" />}
        </svg>
        <span aria-hidden className={`h-4 items-end gap-0.5 ${sonando ? "flex" : "hidden"}`}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`w-0.5 bg-oro ${sonando ? "h-full animate-pulse" : "h-1"}`} style={{ animationDelay: `${i * 0.17}s` }} />
          ))}
        </span>
        <span className="sr-only">{sonando ? t("pausar") : t("activar")}</span>
      </button>
    </>
  );
}
