/** Todo lo que cambia al estrenar una temporada: archivos y colores de ambiente. */
export const temporada = {
  videoPortada: "/media/portada.mp4",
  // Segundos que se repiten: fuera quedan el montaje inicial, los rótulos incrustados y la cortinilla final.
  tramoVideo: [3.9, 26],
  posterPortada: "/media/acto-2.jpg",
  fondoPortada: "/media/wankar-749.jpg",
  trailerYoutube: "WjvUK2u-QdA",
  audio: "/media/raymi.mp3",
  banner: "/media/banner-wankar.jpg",
  actos: [
    { key: "uno", imagen: "/media/acto-1.jpg", ambiente: "#072a2c" },
    { key: "dos", imagen: "/media/acto-2.jpg", ambiente: "#3a0b0b" },
    { key: "tres", imagen: "/media/acto-3.jpg", ambiente: "#2d2007" },
  ],
  sabores: ["/media/sabor-2.jpg", "/media/sabor-1.jpg", "/media/sabor-3.jpg", "/media/sabor-4.jpg"],
  noche: [
    { key: "escenario", imagen: "/media/noche-escenario.jpg" },
    { key: "musicos", imagen: "/media/noche-musicos.jpg" },
    { key: "baile", imagen: "/media/noche-baile.jpg" },
    { key: "copa", imagen: "/media/wankar-291.jpg" },
    { key: "servicio", imagen: "/media/noche-servicio.jpg" },
    { key: "publico", imagen: "/media/noche-publico.jpg" },
    { key: "danza", imagen: "/media/noche-danza.jpg" },
    { key: "pareja", imagen: "/media/wankar-77.jpg" },
    { key: "salon", imagen: "/media/noche-salon.jpg" },
    { key: "mesas", imagen: "/media/noche-mesas.jpg" },
    { key: "elenco", imagen: "/media/noche-elenco.jpg" },
  ],
} as const;
