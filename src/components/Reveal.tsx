"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className, retraso = 0 }: { children: ReactNode; className?: string; retraso?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    // Lo que ya está a la vista (o arriba) no se oculta.
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.revelar = "oculto";
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      el.dataset.revelar = "visible";
      obs.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} data-revelar="visible" className={className} style={{ transitionDelay: `${retraso}ms` }}>
      {children}
    </div>
  );
}
