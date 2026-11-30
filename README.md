# DanSa · maqueta de rediseño

Propuesta conceptual. No es el sitio oficial y está marcada como `noindex`. El detalle está en `PLAN.md`.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

- Textos de interfaz: `messages/{es,en,zh,pt}.json`
- Preguntas y textos legales: `content/{idioma}/`
- Cambio de temporada: `src/config/temporada.ts` (archivos y colores) y la clave `temporada` de los textos
- Enlaces y datos de contacto: `src/config/site.ts`
- Volver a descargar los archivos del sitio actual: `node scripts/descargar-media.mjs`
- Volver a detectar las zonas de los planos: `node scripts/detectar-asientos.mjs`

## Ramas

| Rama | `seoActivo` en `src/config/modo.ts` | Uso |
|---|---|---|
| `master` | `false` | Demo para mostrar: sin descripciones, `canonical`, `hreflang`, Open Graph, datos estructurados ni sitemap, y siempre `noindex` |
| `develop` | `true` | Versión con SEO completo |

El trabajo se hace en `develop` y se pasa a `master` con `git merge develop`: `master` conserva su `false`. No fusionar `master` en `develop`, porque apagaría el SEO.

## Al lanzar

Desde una rama con `seoActivo` en `true`, compilar con `SITIO_INDEXABLE=1` (quita el `noindex`) y, si el dominio no es `https://dansa.pe`, con `SITE_URL=...`. Antes, revisar la sección 8 de `PLAN.md`. El formulario de contacto no envía nada todavía.
