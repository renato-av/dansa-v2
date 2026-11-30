"use client";

import { useEffect, useRef } from "react";

/** Brasas que suben. Pocas en móvil, ninguna con movimiento reducido y en pausa fuera de pantalla. */
export function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ancho = 0, alto = 0, marco = 0;
    const medir = () => {
      ancho = canvas.width = canvas.offsetWidth;
      alto = canvas.height = canvas.offsetHeight;
    };
    medir();
    const nueva = (y = Math.random() * alto) => ({ x: Math.random() * ancho, y, r: 0.6 + Math.random() * 1.8, v: 0.2 + Math.random() * 0.7, f: Math.random() * 6 });
    const brasas = Array.from({ length: ancho < 700 ? 28 : 70 }, () => nueva());
    let anterior = 0, visible = false;
    // 30 cuadros por segundo bastan para las brasas y cuestan la mitad.
    const pintar = (ahora = 0) => {
      marco = requestAnimationFrame(pintar);
      if (ahora - anterior < 33) return;
      anterior = ahora;
      ctx.clearRect(0, 0, ancho, alto);
      for (const b of brasas) {
        b.y -= b.v * 2;
        b.f += 0.04;
        b.x += Math.sin(b.f) * 0.6;
        if (b.y < 0) Object.assign(b, nueva(alto));
        ctx.globalAlpha = Math.min(1, b.y / alto) * 0.8;
        ctx.fillStyle = b.r > 1.6 ? "#ff6a3d" : "#d9a94e";
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(marco);
      if (visible && listo) pintar();
    });
    let listo = false;
    const espera = window.setTimeout(() => { listo = true; if (visible) pintar(); }, 2500);
    obs.observe(canvas);
    window.addEventListener("resize", medir);
    return () => {
      window.clearTimeout(espera);
      cancelAnimationFrame(marco);
      obs.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
