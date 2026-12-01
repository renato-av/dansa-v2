# Plan: maqueta de la nueva web de DanSa

Propuesta conceptual de rediseño de https://dansa.pe/. Fecha del relevamiento: 29/11/2026.

## 1. Objetivo y reglas

Vender la experiencia y hacer que la web **se sienta como el show**.

1. **No revelar el show:** nada de nombres de platos ni qué plato acompaña a qué danza. Se da contexto y se insinúa.
2. **Reutilizar todo:** textos, títulos, imágenes, videos y audio del sitio actual. No hay otro material.
3. **No omitir contenido** (ver el inventario, sección 9).
4. **La compra sigue en Joinnus**, con su enlace. No se gestiona venta ni pagos.
5. **Cuatro idiomas:** español, inglés, chino y portugués.
6. **SEO como segunda prioridad:** DanSa hoy sale primero en las búsquedas y eso no se puede perder.
7. **Preparada para cambiar de temporada** sin rehacer la web.

Orden de prioridad ante un conflicto: experiencia > SEO > efectos.

## 2. Stack

| Necesidad | Elección |
|---|---|
| Framework | Next.js 16 (App Router), TypeScript, páginas estáticas (SSG) |
| Idiomas (i18n) | `next-intl` |
| Estilos | Tailwind CSS con variables de tema por temporada |
| Animaciones | `motion`; CSS para lo simple |
| Imágenes | `next/image` (AVIF/WebP, tamaños adaptables) |
| Fuentes | `next/font` (una para títulos y otra para texto, con respaldo para chino) |

Las versiones exactas se fijan al crear el proyecto.

## 3. Mapa del sitio

Se **conservan las URL actuales**, con la barra final (`trailingSlash: true`). El español va sin prefijo.

| Página | Español | Otros idiomas |
|---|---|---|
| Inicio | `/` | `/en/`, `/zh/`, `/pt/` |
| Mapa de asientos | `/mapa-de-asientos/` | `/en/mapa-de-asientos/`, etc. |
| Preguntas frecuentes | `/preguntas-frecuentes/` | igual patrón |
| Contacto | `/contacto/` | igual patrón |
| Privacidad (nueva) | `/politica-de-privacidad/` | igual patrón |
| Términos (nueva) | `/terminos-y-condiciones/` | igual patrón |

Los otros idiomas mantienen el mismo nombre de ruta en la primera versión.

**Redirecciones 301**
- `/dansa-danzas-y-sabores-del-peru/` (título "Inicio 2", parece un duplicado de la portada) → `/`.
- `/elementskit-content/...` (5 fragmentos internos de WordPress que están en el sitemap) → `/`.

**Cabecera:** logo · Inicio · Mapa de Asientos · Preguntas Frecuentes · Contacto · botón **Comprar** · selector **ES · EN · 中文 · PT** arriba a la derecha. En móvil: menú desplegable, con Comprar y el idioma siempre accesibles.

**Pie:** logo, dirección, teléfono, correo, enlaces legales, Reservas, horarios, Libro de Reclamaciones, Facebook, Instagram y TikTok.

**Flotante:** WhatsApp con el mensaje actual.

## 4. Dirección visual

- **Concepto:** el sitio es una función de teatro. Se apagan las luces, suena el tambor y se abre el telón.
- **Color:** negro cálido de base, rojo DanSa `#E10715` como color principal (incluido el pie en rojo sólido), dorado como acento y crema para textos largos.
- **Tipografía:** títulos con carácter, texto muy legible.
- **Motivos:** la franja de flores actual y el círculo del tambor, usados con medida.
- **Accesibilidad:** contraste mínimo 4.5:1, navegación por teclado y textos alternativos.

## 5. Contenido por página

### 5.1 Inicio

| # | Bloque | Contenido existente | Efecto |
|---|---|---|---|
| 1 | Apertura | Video de portada, "Wankar: el mito del tambor sagrado", "Siente el Perú", Comprar | Telón que se abre, título que aparece |
| 2 | La promesa | "Sobre DanSa", "Fusionamos dos de los mayores orgullos del Perú…", marinera y máscara | Texto que se revela y parallax suave |
| 3 | Los sabores, insinuados | Fotos de platos y cóctel; "6 tiempos y 3 cócteles" | Fotos en penumbra que una luz recorre, sin nombres |
| 4 | Wankar en 3 actos | Textos completos de los actos I, II y III con sus fotos | Escenas fijas que cambian al bajar; el ambiente cambia en cada acto |
| 5 | La noche en vivo | Galería: escenario, músicos, salón, servicio, público | Galería horizontal con ampliación |
| 6 | Reseñas | Reseñas de Tripadvisor y enlace para escribir una | Carrusel pausable |
| 7 | Elige tu lugar | Precios "desde" y enlace al mapa | Tarjetas que se iluminan |
| 8 | Cierre | Banner de Wankar y "Comprar Entrada" | Latido del tambor alrededor del botón |

Sobre el punto 3: mostrar las fotos de platos, aunque sea en penumbra y sin nombres, ya está en el límite de la sorpresa. La web actual publica algunas; conviene que DanSa confirme cuáles.

### 5.2 Mapa de asientos

- Pestañas **Platea** y **Mezzanine**, como hoy.
- Plano redibujado en SVG a partir de las imágenes actuales: al tocar una zona en la lista o en el plano, se resalta y muestra precio y qué incluye.
- Es informativo: **no se eligen asientos**; el botón lleva a Joinnus.
- El plano original queda disponible para ampliar.

| Zona | Precio (USD) | Incluye |
|---|---|---|
| Platea | 150 | Menú degustación (bebidas con y sin alcohol) |
| Platea CONADIS | 120 | No lo detalla el mapa |
| Platea Posterior | 130 | Menú degustación (bebidas con y sin alcohol) |
| Platea Posterior CONADIS | 104 | No lo detalla el mapa |
| Mezzanine | 110 | Menú degustación (bebidas con y sin alcohol) |
| Mezzanine Posterior | 100 | Menú degustación (bebidas con y sin alcohol) |
| Mezzanine Cultural | 15 | No incluye menú degustación |

Añadir las notas de accesibilidad de los Términos: platea accesible en silla de ruedas; mezzanine no.

### 5.3 Preguntas frecuentes

- Las 12 preguntas, agrupadas: Reserva y entradas · La experiencia · Horarios y llegada · Accesibilidad y alimentación.
- Buscador sencillo y acordeón animado.
- Se incluyen el plano de estacionamiento, los enlaces a Google Maps y los contactos de las respuestas.
- Las respuestas van en el HTML aunque estén cerradas.

### 5.4 Contacto (rediseño)

1. Cabecera con la foto actual del elenco.
2. Accesos directos: WhatsApp, llamar, correo y cómo llegar.
3. Reservas corporativas y agencias, en su propio bloque (Sandra Saavedra).
4. Formulario con etiquetas visibles: nombre, correo, teléfono, asunto y mensaje, con validación en los 4 idiomas.
5. **Mapa** del local (Av. Rivera Navarrete 2692, Lince) con estilo oscuro y botón "Cómo llegar". Se carga solo al acercarse.
6. Estacionamiento: dirección en San Isidro, plano y movilidad interna.
7. Horarios.

En la maqueta, **el formulario no envía nada**: valida y muestra un aviso de demostración.

### 5.5 Privacidad y Términos

- Texto **íntegro y literal** de los dos PDF, como páginas web con índice lateral.
- La versión en español es la que vale. Las traducciones llevan un aviso de que son referenciales.

## 6. Efectos y "página viva"

- Apertura con telón (1.5 s, en cada carga de la portada, sin opción de saltar).
- Transiciones entre páginas como cambio de escena.
- Revelado de textos e imágenes al bajar, y parallax suave.
- Partículas, humo o haz de luz muy ligeros en la portada.
- Ondas de tambor al pasar por los botones principales.
- Botón de sonido con la pista actual (`Raymi.mp3`): **apagado al entrar**.

Límites:
- Respetar `prefers-reduced-motion`.
- Nada de secuestrar el desplazamiento.
- Animar solo `transform` y `opacity`.
- En celulares, versión más ligera.
- Ningún contenido depende de una animación para existir.

## 7. Idiomas (i18n)

- `next-intl` con `es` (por defecto), `en`, `zh` (chino simplificado) y `pt` (Brasil).
- Textos en `messages/{idioma}.json`; documentos largos en `content/{idioma}/`.
- Selector que mantiene la página actual y recuerda la elección.
- Sin redirección automática por IP o navegador, para no afectar el SEO.
- Precios en USD en todos los idiomas.
- Reseñas en su idioma original.
- Las traducciones son un borrador: **una persona debe revisarlas** antes de publicar, en especial el chino y los textos legales.

## 8. SEO

### Conservar
- Mismo dominio y mismas URL.
- Título y descripción de la portada como base; los cambios se hacen de a pocos.
- Etiquetas Open Graph e imagen para compartir.
- Todo el texto actual, renderizado en el servidor.

### Mejorar
- Un H1 por página, con "DanSa" y "Danzas y Sabores del Perú" en la portada.
- Título y descripción propios por página e idioma (hoy las internas no tienen descripción).
- `hreflang` por idioma y `x-default`, más `canonical`.
- Datos estructurados (JSON-LD): organización, lugar, evento y migas de pan. El evento solo con fechas confirmadas.
- `sitemap.xml` y `robots.txt` generados.
- Metas de rendimiento en móvil: LCP < 2.5 s, CLS < 0.1, INP < 200 ms.

### La maqueta no debe competir con el sitio real
- `noindex` en todas las páginas y acceso protegido si se publica una demo.
- **No instalar su Google Tag Manager (`GTM-T2FR4CD3`) ni Metricool** en la demo, para no ensuciar sus métricas.

### Al lanzar (si lo compran)
1. Exportar de Search Console las búsquedas y páginas con más tráfico (requiere su acceso).
2. Mantener la verificación de Search Console, GTM y Metricool.
3. Activar redirecciones, quitar `noindex` y enviar el sitemap.
4. Vigilar posiciones y errores las semanas siguientes.

Ninguna migración garantiza mantener el primer puesto; estos pasos reducen el riesgo.

## 9. Inventario: nada se puede perder

### Textos
- [x] Sobre DanSa y su descripción
- [x] Wankar y los 3 actos
- [x] Mensajes de la imagen "Siente el Perú" ("Disfruta de un espectáculo que promete ser un festín para tus sentidos", verificar en la imagen original)
- [x] Reseñas de Tripadvisor
- [x] Zonas y precios
- [x] 12 preguntas frecuentes
- [x] Contacto, reservas corporativas y horarios
- [x] Privacidad (1 página) y Términos (13 secciones)

### Archivos (`https://dansa.pe/wp-content/uploads/`)

| Uso | Archivos |
|---|---|
| Portada | `2026/10/banner-vertical-dansa-2026-720.mp4` (vertical) y video de YouTube `youtu.be/WjvUK2u-QdA` (escritorio) |
| Marca | `2025/02/logo-dansa-rojo-small.jpg`, `2025/02/logo-dansa-blanco-small.jpg`, `2025/02/logo-rojo-2.jpeg`, `2025/03/icono-dansa.jpg` |
| Banners | `2025/03/0ErLPivg3IxTnjB.webp`, `2026/06/952x476.png` |
| Danza y personajes | `2026/06/dansa-marinera.jpeg`, `dansa-mascara.jpeg`, `Wankar-77.jpeg`, `Wankar-291.jpeg`, `Wankar-749.jpeg` |
| Actos I, II, III | `2026/06/Wankar-672.jpeg`, `Wankar-653.jpeg`, `Wankar-689.jpeg` (confirmar el orden al maquetar) |
| Platos y cóctel | `2026/06/DanSa-Wankar-Platos-1.jpeg`, `-3.jpeg`, `-4.jpeg`, `DanSa-Wankar-2.jpeg` |
| Escenario, salón y público | `2026/06/DSC07635.jpeg`, `DSC08004.jpeg`, `DSC08022.jpeg`, `LMS6914.jpeg`, `LMS6981.jpeg`, `LMS7012.jpeg`, `2025/05/IMG_8908.jpg`, `Cena-Degustacion1.jpg`, `Cena-Degustacion3.jpg` |
| Mapas de asientos | `2026/05/mapa-platea.jpeg`, `mapa-mezzanine.jpeg` |
| Decoración | `2026/05/flores.jpeg` |
| Libro de reclamaciones | `2025/02/libro-de-reclamaciones.png` |
| Audio | `2025/05/Raymi.mp3` |

Revisar también las fotos de cabecera de las páginas internas, que pueden cargarse desde las hojas de estilo.

Los originales pesan hasta 4 MB: se optimizan. El video de YouTube no se descarga; se incrusta o se usa el MP4.

### Enlaces y datos
- Compra: `https://www.joinnus.com/events/art-culture/lima-dansa-67915` (con sus parámetros UTM)
- WhatsApp: `51934268558`, mensaje "¡Hola! Estoy en la página web de Dansa Perú y requiero más información."
- Teléfono: (01) 219 9000 · Correo: servicioalcliente@dansa.pe
- Corporativo: ssaavedra@dansa.pe
- Libro de reclamaciones: `https://wong.kissflow.com/public/Process/Pfec291fdd-9631-4fb0-afbe-a36f791060f7`
- Local: `https://maps.app.goo.gl/tFYfq7Hkxt7T2GJ47`
- Estacionamiento: Calle Francisco Masías 2823, San Isidro · [plano](https://drive.google.com/file/d/11bcHUeUJ7tszESzP0F6TSB0gUg5i01pP/view)
- Redes: facebook.com/DanSa.peru · instagram.com/dansa.peru · tiktok.com/@dansa.peru
- Reseñas: ficha de DanSa en Tripadvisor

## 10. Inconsistencias a consultar con DanSa

No se corrigen por cuenta propia cuando cambian el sentido.

| Tema | Detalle |
|---|---|
| Hora de ingreso | Pie: 6:50 p.m. Preguntas y Términos: 7:00 p.m. |
| Dominio legal | La política de privacidad menciona `www.dansaperu.pe`, no `dansa.pe` |
| Solicitud ARCO | La política dice "descargar Solicitud", pero el PDF no trae ese enlace |
| Reubicaciones | Los Términos las permiten hasta el 31/12/2026, fecha muy próxima |
| Estacionamiento | Los Términos lo limitan a entradas regulares; las preguntas frecuentes no lo aclaran |
| Preguntas frecuentes | "¿Cómo realizo mi reserva?" tenía la respuesta de la pregunta sobre asientos. En la maqueta hay una redacción nueva marcada "Por validar" (campo `validar` en `content/{idioma}/preguntas.json`) |
| Erratas | "Horario de recomendado de ingreso", "Si, es apto", "La entradas Conadis" |

## 11. Fases

| Fase | Entregable |
|---|---|
| 0. Preparación | Proyecto Next.js, descarga y optimización de archivos, textos extraídos |
| 1. Base | Tema visual, cabecera, pie, i18n en español |
| 2. Inicio | Portada completa con efectos. **Punto de aprobación del estilo** |
| 3. Páginas internas | Mapa, preguntas, contacto, privacidad y términos |
| 4. Idiomas | Inglés, portugués y chino |
| 5. SEO y rendimiento | Metadatos, datos estructurados, sitemap, auditoría |
| 6. Revisión y demo | Pruebas en celular y escritorio, inventario marcado, comparación antes/después |

## 12. Criterios de aceptación

- Todo el inventario está en la maqueta.
- Ningún plato se nombra ni se asocia a una danza.
- Las 6 páginas funcionan en los 4 idiomas.
- Todos los botones Comprar llevan a Joinnus.
- Se ve bien desde 360 px de ancho.
- Lighthouse móvil: rendimiento ≥ 85, accesibilidad ≥ 95, SEO ≥ 95 (el SEO se mide en una compilación sin `noindex`).

## 13. Antes de presentar la propuesta

- Es una propuesta no solicitada que usa su marca, fotos, música y reseñas: mostrarla en privado y pedir permiso antes de publicarla o ponerla en el portafolio.
- Hablar con el contacto interno: quién decide y si ya tienen proveedor web.
- No está resuelto cómo se mostrarían las reseñas en producción (hoy usan el servicio Trustindex). En la maqueta van como copia fija con su fuente.
- El formulario real necesitaría un servicio de envío, protección contra spam y consentimiento de datos.

## 14. Estado (30/11/2026)

**Actualización 01/12/2026:** se retiró el SEO de la maqueta y se trabaja solo en `master`. Las secciones sobre SEO quedan como plan para cuando el proyecto avance; la medición de SEO 100 de más abajo es de la versión anterior.

**Hechas las fases 0 a 6.** Seis páginas en cuatro idiomas.

### Cambios respecto al plan
- Portada: video vertical dentro de un arco; el de YouTube se abre con "Ver el tráiler".
- Mapa de asientos: sobre el plano original se resaltan las zonas detectadas por color (`scripts/detectar-asientos.mjs`), en lugar de redibujarlo.
- El selector de idioma no recuerda la elección entre visitas (la URL la conserva al navegar), para no redirigir automáticamente.
- El título de la portada en español sigue siendo "Inicio - DanSa", como hoy.
- Contacto: un solo panel con íconos y formulario con ejemplos; el estacionamiento se explica en 3 pasos con un mapa, sin la captura (sigue enlazada como "Ver plano" en preguntas y términos).
- "Ver plano original" abre un modal con lupa en lugar de una pestaña nueva. Redes con ícono en el pie.
- Libro de reclamaciones: se reemplazó la imagen del sitio actual por el aviso oficial para portales web (Anexo III), `public/media/aviso-libro-reclamaciones.png`, recortado de https://consumidor.gob.pe/wp-content/uploads/2020/07/Aviso_LR-1.pdf.
- Auditoría de textos (`INVENTARIO-TEXTOS.md`, 30/11/2026): corregidos los puntos E y D y las omisiones importantes. Se mantiene a propósito el aviso de que la versión en español prevalece (D5). El banner final usa el arte sin fecha.
- Portada: el video ya no va en un marco en arco; se funde con el fondo (derecha en escritorio, fondo completo en celular). Medido el 30/11: no empeora el rendimiento (ver abajo).
- No hay datos estructurados de evento: faltan fechas confirmadas.
- Reseñas: las 10 que trae el HTML actual (de 18), en `src/data/resenas.json`.

### Medición (Lighthouse móvil, en local, mediana de 3)
| Página | Rendimiento |
|---|---|
| Inicio | 72 (meta 85: no cumplida) |
| Mapa de asientos | 87 |
| Preguntas | 93 |
| Contacto | 89 |
| Términos | 100 |

La fila de Inicio es de la portada anterior. Con el video integrado, lado a lado en las mismas condiciones (mediana de 5): anterior 73, nueva 83; en otra tanda con el equipo menos cargado, nueva 93. Las demás páginas no se volvieron a medir. El video es 2,4 MB de los 3 MB de la portada.

Accesibilidad 100 y SEO 100 (compilación indexable). Los valores de rendimiento varían bastante según la carga del equipo.

### Pendiente
- [ ] Confirmar el rendimiento de la portada en un hosting real (PageSpeed) y aligerar el video en celular
- [ ] Probar en un celular real, Safari y Firefox
- [ ] Revisión humana de inglés, portugués y chino, en especial los textos legales
- [ ] Confirmar con DanSa los textos nuevos y las inconsistencias de la sección 10
