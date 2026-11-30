const joinnus = (campaign: "header" | "body") =>
  `https://www.joinnus.com/events/art-culture/lima-dansa-67915?utm_source=portalweb-dansa&utm_medium=referral&utm_campaign=${campaign}&utm_term=20250711&utm_content=dansa`;

export const site = {
  comprarCabecera: joinnus("header"),
  comprar: joinnus("body"),
  whatsapp: "51934268558",
  telefono: "+(51) 01-2199000",
  telefonoHref: "tel:+5112199000",
  correo: "servicioalcliente@dansa.pe",
  direccion: "Av. Rivera Navarrete 2692",
  mapa: "https://maps.app.goo.gl/tFYfq7Hkxt7T2GJ47",
  reclamaciones: "https://wong.kissflow.com/public/Process/Pfec291fdd-9631-4fb0-afbe-a36f791060f7",
  tripadvisor:
    "https://www.tripadvisor.com/com.pe|Attraction_Review-g15221453-d33091058-Reviews-Dansa_Danzas_Y_Sabores_Del_Peru-Lince_Lima_Region.html",
  totalResenas: 18,
  redes: [
    { nombre: "Facebook", href: "https://www.facebook.com/DanSa.peru/" },
    { nombre: "Instagram", href: "https://www.instagram.com/dansa.peru/" },
    { nombre: "TikTok", href: "https://www.tiktok.com/@dansa.peru" },
  ],
} as const;

export const nav = [
  { key: "inicio", href: "/" },
  { key: "mapa", href: "/mapa-de-asientos" },
  { key: "preguntas", href: "/preguntas-frecuentes" },
  { key: "contacto", href: "/contacto" },
] as const;

export const idiomas = [
  { codigo: "es", etiqueta: "ES", nombre: "Español" },
  { codigo: "en", etiqueta: "EN", nombre: "English" },
  { codigo: "zh", etiqueta: "中文", nombre: "中文" },
  { codigo: "pt", etiqueta: "PT", nombre: "Português" },
] as const;
