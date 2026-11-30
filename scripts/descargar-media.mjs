// Descarga los archivos del sitio actual y los optimiza en public/media.
import { mkdir, writeFile, stat } from "node:fs/promises";
import sharp from "sharp";

const BASE = "https://dansa.pe/wp-content/uploads/";
const OUT = new URL("../public/media/", import.meta.url);

const imagenes = {
  "2025/02/logo-dansa-rojo-small.jpg": "logo-rojo.jpg",
  "2025/02/logo-rojo-2.jpeg": "logo-rojo-2.jpg",
  "2025/03/icono-dansa.jpg": "icono.jpg",
  "2025/03/0ErLPivg3IxTnjB.webp": "banner-siente-el-peru.jpg",
  "2026/06/wankar.jpeg": "banner-wankar.jpg",
  "2026/06/dansa-marinera.jpeg": "marinera.jpg",
  "2026/06/dansa-mascara.jpeg": "mascara.jpg",
  "2026/06/Wankar-77.jpeg": "wankar-77.jpg",
  "2026/06/Wankar-291.jpeg": "wankar-291.jpg",
  "2026/06/Wankar-749.jpeg": "wankar-749.jpg",
  "2026/06/Wankar-672.jpeg": "acto-1.jpg",
  "2026/06/Wankar-653.jpeg": "acto-2.jpg",
  "2026/06/Wankar-689.jpeg": "acto-3.jpg",
  "2026/06/DanSa-Wankar-Platos-1.jpeg": "sabor-1.jpg",
  "2026/06/DanSa-Wankar-Platos-3.jpeg": "sabor-2.jpg",
  "2026/06/DanSa-Wankar-Platos-4.jpeg": "sabor-3.jpg",
  "2026/06/DanSa-Wankar-2.jpeg": "sabor-4.jpg",
  "2026/06/DSC07635.jpeg": "noche-escenario.jpg",
  "2026/06/DSC08004.jpeg": "noche-elenco.jpg",
  "2026/06/DSC08022.jpeg": "noche-baile.jpg",
  "2026/06/LMS6914.jpeg": "noche-servicio.jpg",
  "2026/06/LMS6981.jpeg": "noche-publico.jpg",
  "2026/06/LMS7012.jpeg": "noche-danza.jpg",
  "2025/05/IMG_8908.jpg": "noche-musicos.jpg",
  "2025/05/Cena-Degustacion1.jpg": "noche-salon.jpg",
  "2025/05/Cena-Degustacion3.jpg": "noche-mesas.jpg",
  "2026/05/mapa-platea.jpeg": "mapa-platea.jpg",
  "2026/05/mapa-mezzanine.jpeg": "mapa-mezzanine.jpg",
  "2026/05/flores.jpeg": "flores.jpg",
  "2026/05/fondo-mapa-asientos-e1778085601250.jpeg": "cabecera-mapa.jpg",
  "2026/06/IMG_7665.jpeg": "cabecera-preguntas.jpg",
  "2026/06/contacto.jpeg": "cabecera-contacto.jpg",
};
const directos = {
  "2026/10/banner-vertical-dansa-2026-720.mp4": "portada.mp4",
  "2025/05/Raymi.mp3": "raymi.mp3",
};

async function bajar(ruta) {
  const r = await fetch(BASE + ruta);
  if (!r.ok) throw new Error(`${r.status} ${ruta}`);
  return Buffer.from(await r.arrayBuffer());
}

await mkdir(OUT, { recursive: true });

// El logo blanco original es un JPG sobre fondo rojo: el canal verde sirve de transparencia.
{
  const { data, info } = await sharp(await bajar("2025/02/logo-dansa-blanco-small.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4, 255);
  for (let i = 0; i < info.width * info.height; i++) rgba[i * 4 + 3] = Math.max(0, Math.min(255, (data[i * 3 + 1] - 30) * 1.3));
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(new URL("logo-blanco.png", OUT).pathname);
}
for (const [ruta, nombre] of Object.entries(imagenes)) {
  const img = sharp(await bajar(ruta)).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true });
  const destino = new URL(nombre, OUT);
  await (nombre.endsWith(".png") ? img.png() : img.flatten({ background: "#000" }).jpeg({ quality: 82, mozjpeg: true })).toFile(destino.pathname);
  const m = await sharp(destino.pathname).metadata();
  console.log(nombre, `${m.width}x${m.height}`, Math.round((await stat(destino)).size / 1024) + "KB");
}
// Ojo: portada.mp4 se versiona comprimido (sin audio). El original pesa 10.7 MB; tras descargarlo, recomprimir:
// ffmpeg -i original.mp4 -an -c:v libx264 -preset veryslow -crf 28 -pix_fmt yuv420p -movflags +faststart portada.mp4
for (const [ruta, nombre] of Object.entries(directos)) {
  await writeFile(new URL(nombre, OUT), await bajar(ruta));
  console.log(nombre);
}

// Plano del estacionamiento (enlazado desde las preguntas frecuentes, alojado en Drive).
{
  const r = await fetch("https://drive.google.com/uc?export=download&id=11bcHUeUJ7tszESzP0F6TSB0gUg5i01pP");
  if (!r.ok) throw new Error(`${r.status} plano de estacionamiento`);
  await writeFile(new URL("estacionamiento.jpg", OUT), Buffer.from(await r.arrayBuffer()));
  console.log("estacionamiento.jpg");
}
