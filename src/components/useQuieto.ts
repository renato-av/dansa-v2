import { useSyncExternalStore } from "react";

const consulta = "(prefers-reduced-motion: reduce)";
const suscribir = (aviso: () => void) => {
  const m = matchMedia(consulta);
  m.addEventListener("change", aviso);
  return () => m.removeEventListener("change", aviso);
};

/** Movimiento reducido. Al hidratar vale lo mismo que en el servidor, para no descuadrar el HTML. */
export const useQuieto = () => useSyncExternalStore(suscribir, () => matchMedia(consulta).matches, () => false);
