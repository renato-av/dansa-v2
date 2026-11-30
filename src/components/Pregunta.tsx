"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

/**
 * <details> con apertura y cierre animados. Sin JavaScript o con movimiento reducido
 * funciona como un <details> normal.
 */
export function Pregunta({ titulo, hidden, children }: { titulo: string; hidden?: boolean; children: ReactNode }) {
  const detalle = useRef<HTMLDetailsElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const animacion = useRef<Animation>(null);

  const alternar = (e: MouseEvent) => {
    const d = detalle.current;
    const c = caja.current;
    if (!d || !c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();

    const abrir = !d.open || "cerrando" in d.dataset;
    // Si se vuelve a tocar a mitad de camino, se continúa desde la altura actual.
    const desde = d.open ? c.getBoundingClientRect().height : 0;
    animacion.current?.cancel();
    d.open = true;
    if (abrir) delete d.dataset.cerrando;
    else d.dataset.cerrando = "";

    const a = c.animate(
      { height: [`${desde}px`, `${abrir ? c.scrollHeight : 0}px`], opacity: abrir ? [0, 1] : [1, 0] },
      { duration: 320, easing: "cubic-bezier(.2, .7, .2, 1)", fill: abrir ? "none" : "forwards" },
    );
    a.onfinish = () => {
      if (!abrir) {
        d.open = false;
        delete d.dataset.cerrando;
        a.cancel();
      }
    };
    animacion.current = a;
  };

  return (
    <details ref={detalle} hidden={hidden} className="pregunta mb-3 overflow-hidden rounded-lg border border-crema/15 bg-escena transition-colors open:border-rojo data-cerrando:border-crema/15">
      <summary onClick={alternar} className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold transition-colors focus-visible:-outline-offset-4">
        <h3>{titulo}</h3>
        <span aria-hidden className="signo text-2xl transition-transform duration-300">+</span>
      </summary>
      <div ref={caja} className="overflow-hidden">
        <div className="space-y-3 p-5 leading-relaxed break-words text-crema/85">{children}</div>
      </div>
    </details>
  );
}
