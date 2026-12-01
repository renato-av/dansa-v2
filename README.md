# DanSa · maqueta de rediseño

Propuesta conceptual. No es el sitio oficial y está marcada como `noindex` para no competir con el sitio real. El detalle está en `PLAN.md`.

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

## Al lanzar

La maqueta no incluye SEO (se implementa si el proyecto avanza): faltan descripciones, `canonical`, `hreflang`, Open Graph, datos estructurados, sitemap y las redirecciones desde las direcciones antiguas, y hay que quitar el `noindex` (`next.config.ts` y `src/app/[locale]/layout.tsx`). La sección 8 de `PLAN.md` dice qué revisar, y el historial de git conserva una primera implementación (commit "Maqueta de rediseño de dansa.pe con SEO"). El formulario de contacto no envía nada todavía.
