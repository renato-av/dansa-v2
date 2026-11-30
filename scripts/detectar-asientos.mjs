// Detecta por color las mesas y butacas de los planos y guarda su contorno en src/data/mapas.json.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const colores = { rojo: [227, 7, 19], morado: [82, 79, 157], verde: [0, 157, 66] };
const planos = {
  platea: { rojo: "platea", morado: "plateaPosterior" },
  mezzanine: { rojo: "mezzanine", morado: "mezzaninePosterior", verde: "cultural" },
};

const salida = {};
for (const [nombre, zonas] of Object.entries(planos)) {
  const { data, info } = await sharp(new URL(`../public/media/mapa-${nombre}.jpg`, import.meta.url).pathname).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const clase = (i) => Object.keys(zonas).find((c) => colores[c].every((v, k) => Math.abs(data[i * 3 + k] - v) < 28));
  const visto = new Uint8Array(w * h);
  const formas = [];
  for (let inicio = 0; inicio < w * h; inicio++) {
    if (visto[inicio]) continue;
    const c = clase(inicio);
    if (!c) continue;
    const pila = [inicio], puntos = [];
    visto[inicio] = 1;
    while (pila.length) {
      const i = pila.pop();
      const x = i % w, y = (i / w) | 0;
      puntos.push([x, y]);
      for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, y > 0 && i - w, y < h - 1 && i + w]) {
        if (j !== false && !visto[j] && clase(j) === c) { visto[j] = 1; pila.push(j); }
      }
    }
    if (puntos.length < 500) continue;
    // Rectángulo de área mínima, probando giros de -45° a 45°.
    let mejor;
    for (let g = -45; g < 45; g += 0.5) {
      const a = (g * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
      let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      for (const [x, y] of puntos) {
        const u = x * cos + y * sin, v = -x * sin + y * cos;
        if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v;
      }
      const area = (u1 - u0) * (v1 - v0);
      if (!mejor || area < mejor.area) mejor = { area, cos, sin, u0, u1, v0, v1 };
    }
    const { cos, sin, u0, u1, v0, v1 } = mejor;
    const esquinas = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => `${Math.round(u * cos - v * sin)},${Math.round(u * sin + v * cos)}`);
    formas.push({ zona: zonas[c], puntos: esquinas.join(" ") });
  }
  salida[nombre] = { ancho: w, alto: h, formas };
  console.log(nombre, Object.values(zonas).map((z) => `${z}=${formas.filter((f) => f.zona === z).length}`).join(" "));
}
await writeFile(new URL("../src/data/mapas.json", import.meta.url), JSON.stringify(salida));
