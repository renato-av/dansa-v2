"use client";

import { useEffect } from "react";

/** Marca <html> mientras se baja la página, para que en celular los botones flotantes no tapen el texto. */
export function OcultarAlBajar() {
  useEffect(() => {
    let anterior = window.scrollY;
    const medir = () => {
      const y = window.scrollY;
      if (Math.abs(y - anterior) < 8) return;
      document.documentElement.toggleAttribute("data-bajando", y > anterior && y > 200);
      anterior = y;
    };
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);
  return null;
}
