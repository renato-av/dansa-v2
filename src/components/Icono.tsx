const trazos = {
  telefono: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2",
  correo: "M3 6h18v12H3z M3 7l9 6 9-6",
  lugar: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.500-7 11-7 11z M12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  whatsapp: "M3.500 20.500l1.300-4.200a8.500 8.500 0 1 1 3 3z M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2.300-1-.9 1c-1.300-.5-2.300-1.500-2.800-2.800l1-.9-1-2.300z",
  reloj: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.500 2",
  usuario: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6",
  edificio: "M4 21V4h10v17 M14 9h6v12 M2 21h20 M7.500 8h.01 M10.500 8h.01 M7.500 12h.01 M10.500 12h.01 M7.500 16h.01 M10.500 16h.01 M17 13h.01 M17 17h.01",
  auto: "M5 16H3v-4l2-5h14l2 5v4h-2 M3 12h18 M9 16h6 M7 18.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 18.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  bus: "M5 17V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12z M5 11h14 M8 17v3 M16 17v3 M8.500 14h.01 M15.500 14h.01",
  mascara: "M4 4c5 2 11 2 16 0v8c0 5-4 9-8 9s-8-4-8-9z M8 10h2 M14 10h2 M9 15c2 1.500 4 1.500 6 0",
} as const;

export type NombreIcono = keyof typeof trazos;

export function Icono({ nombre, className = "size-5" }: { nombre: NombreIcono; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={trazos[nombre]} />
    </svg>
  );
}
