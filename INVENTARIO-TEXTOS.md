# Inventario de textos: maqueta frente a https://dansa.pe/

Auditoría hecha el 30/11/2026. La web actual se descargó ese día con peticiones GET anónimas: las 10 URL del sitemap, los PDF de Términos y de Privacidad (Drive), el plano de estacionamiento y las imágenes y videos que usan las páginas. Lo que muestra la versión nueva se cotejó con el código y con el HTML generado en `.next/` (compilación posterior a todas las fuentes).

**Clases:** A textual · B reformulada, mismo hecho · C nueva sin afirmaciones de hecho · D nueva con afirmaciones sin respaldo · E contradice, altera o es falsa.

**Fuentes citadas**

| Sigla | URL |
|---|---|
| H | https://dansa.pe/ |
| M | https://dansa.pe/mapa-de-asientos/ |
| F | https://dansa.pe/preguntas-frecuentes/ |
| K | https://dansa.pe/contacto/ |
| T | https://drive.google.com/file/d/1k57w0fosTWy5PWDAv694Rp1f0j8Ka6F3/view |
| P | https://drive.google.com/file/d/1jtMfYG59iujMrno0vYr4VrfhI4_AXrxs/view |

> **Actualización 30/11/2026:** después de esta auditoría se aplicaron las correcciones. El detalle de abajo describe el estado **anterior**. Quedan: D5 (se mantiene), la marca "Por validar", `contacto.form.demo`, los matices opcionales de la sección 7 y las contradicciones de la sección 10 (a consultar con DanSa).

## 1. Resumen

- **Textos legales en español:** los 13 apartados de Términos y la política de Privacidad coinciden palabra por palabra con los PDF. Solo cambian el título principal y las viñetas.
- **Precios, teléfonos, correos y direcciones:** no encontré cifras ni datos de contacto distintos de los publicados.
- **Actos de Wankar, "Sobre DanSa" y las 10 reseñas:** textuales.
- **Lo inventado se concentra en:** la respuesta de "¿Cómo realizo mi reserva?", varios textos alternativos de fotos, un banner con fecha, algunas frases cortas de la portada y del mapa, y ciertas traducciones.
- **Lo más grave:** los seis puntos E (sección 2), la frase "Después solo queda llegar a tiempo" (D1) y los requisitos omitidos de CONADIS y Mezzanine Cultural (sección 7).

Recuento de `messages/es.json` (183 textos no vacíos; `legal.aviso` está vacío en español):

| A | B | C | D | E |
|---|---|---|---|---|
| 85 | 21 | 60 | 11 | 6 |

Fuera de ese archivo hay más hallazgos D y E (FAQ, imágenes, datos estructurados y traducciones), detallados abajo.

## 2. E: contradice, altera o es falso (por gravedad)

### E1. Traducción al inglés: "Horario de atención" pasó a "Opening hours"
- **Dónde:** `messages/en.json:46` (`pie.horario`) y `:210` (`contacto.horarioTitulo`).
- **Frase:** "Opening hours", seguida en Contacto de "Monday to Sunday, 10:00 a.m. to 7:00 p.m."
- **Web actual (K):** "Horario de atención / Servicio al cliente: Lunes a domingo de 10:00 am a 7:00 pm."
- **Problema:** un visitante entenderá que el local abre de 10 a 19 h. El show empieza a las 20:00.
- **Corrección:** "Customer service hours". En la página de Contacto conviene anteponer también "Servicio al cliente:" en los cuatro idiomas, porque la maqueta quitó esa etiqueta (`src/app/[locale]/contacto/page.tsx:54`).

### E2. Traducción al inglés: bebidas no incluidas
- **Dónde:** `content/en/terminos.json`, sección 4, último punto.
- **Frase:** "Drinks from the menu are not included in the ticket price."
- **Web actual (T §4):** "Las bebidas de la carta no están incluidas dentro del precio de la entrada."
- **Problema:** "menu" puede leerse como el menú degustación, que sí incluye bebidas (M). Es un texto legal.
- **Corrección:** "À la carte drinks are not included in the ticket price." En portugués, "As bebidas do cardápio" admite la misma lectura; mejor "As bebidas à la carte".

### E3. Estacionamiento "gratis" sin su límite de tiempo
- **Dónde:** `messages/*.json`, `contacto.llegada.estaciona` (`es.json:239`).
- **Frase:** "Estaciona gratis" + "... Solo entradas regulares."
- **Web actual (F):** "Ofrecemos estacionamiento gratuito **durante la duración del show**..."
- **Problema:** se pierde la condición; se puede entender estacionamiento libre a cualquier hora. Se repite en en, pt y zh.
- **Corrección:** "Estacionamiento gratuito durante el show" y conservar "Solo entradas regulares".

### E4. Duración sin "aproximada"
- **Dónde:** `sabores.duracionValor` (`es.json:111`) con `sabores.duracion`; `src/components/Flavors.tsx`.
- **Frase:** "2h 15 de experiencia".
- **Web actual (F):** "el show inicia a las 8:00 pm teniendo una duración **aproximada** de 2 horas y 15 minutos."
- **Problema:** convierte una duración aproximada del show en una cifra exacta de "experiencia". Igual en en, pt y zh.
- **Corrección:** "aprox. 2 h 15 · duración del show".

### E5. El asiento "se elige en Joinnus", también bajo las entradas que no se venden así
- **Dónde:** `mapa.informativo` (`es.json:188`), debajo del botón Comprar y de la lista que incluye Mezzanine Cultural y CONADIS.
- **Frase:** "El asiento se elige en Joinnus al comprar."
- **Web actual (F):** "puedes seleccionar tu ubicación directamente en la plataforma Joinnus" y, para la Cultural, "se puede adquirir llamando al 01 219 9000"; para CONADIS, "comunicarse al 01-219 9000 o al WhatsApp".
- **Problema:** como frase general, es falsa para esas dos entradas.
- **Corrección:** "En la compra por Joinnus puedes elegir tu ubicación. CONADIS y Mezzanine Cultural se gestionan por teléfono (ver notas)."

### E6. Textos alternativos que describen cosas que no están en la foto
| Dónde | Frase | Lo que muestra la foto | Corrección |
|---|---|---|---|
| `temporada.actos.uno.alt` (`es.json:71`), `acto-1.jpg` | "Inti y Killa observan un antiguo mapa iluminado" | No hay mapa. Dos personas sostienen un tambor y una baqueta. | "Un hombre y una mujer sostienen un gran tambor" |
| `temporada.actos.tres.alt` (`es.json:83`), `acto-3.jpg` | "Inti y Killa unen sus amuletos" | No se ven amuletos. Juntan las palmas. | "Un hombre y una mujer juntan las palmas de sus manos" |
| `noche.alt.baile` (`es.json:129`), `noche-baile.jpg` | "Bailarina en escena bajo luz roja" | Es una pareja (mujer y hombre). | "Pareja bailando en escena bajo luz roja" |

La web actual no pone texto alternativo a estas fotos (H). Las traducciones repiten los mismos errores. Que las personas sean "Inti y Killa" tampoco lo dice la web actual: solo coloca las fotos junto a los textos de los actos.

## 3. D: afirmaciones nuevas sin respaldo (por gravedad)

### D1 a D3. Respuesta nueva de "¿Cómo realizo mi reserva?"
`content/es/preguntas.json:9-11` y los equivalentes en en, pt y zh. Está marcada en pantalla como "Por validar".

La web actual (F) responde a esa pregunta solo: "Sí, puedes seleccionar tu ubicación directamente en la plataforma Joinnus al momento de la compra." (es la respuesta de la pregunta siguiente, repetida).

| # | Frase | Clase | Qué respalda la web actual | Corrección |
|---|---|---|---|---|
| D1 | "Después solo queda llegar a tiempo y dejarte sorprender." | D | Falso que "solo" quede eso. T §8 y §9: código de vestimenta, sin comidas ni maletas, DNI y carné CONADIS; T §11: avisar alergias con 72 h; F: DNI para la Cultural. | Eliminar, o "Revisa los requisitos de ingreso en Términos y condiciones." |
| D2 | "¡Tu noche en DanSa empieza con unos pocos clics!" | D | No habla de la cantidad de pasos. | Eliminar. |
| D3 | "La reserva se hace en línea a través de Joinnus: elige tu fecha, escoge tu ubicación en platea o mezzanine y completa el pago con tu tarjeta." | D | Joinnus y elegir ubicación: sí (F). Tarjetas: T §4. "Elige tu fecha" como paso: no se describe (solo T §8, "fecha reservada"). Presentarlo como la única vía contradice la Cultural y CONADIS (por teléfono) y las reservas corporativas (por correo). | "Las entradas regulares se compran en Joinnus, donde puedes seleccionar tu ubicación." |

La marca "Por validar" que acompaña la respuesta es un aviso de maqueta (clase C), visible al público: resolverlo antes de publicar.

Otras frases de la misma respuesta (B):

- "El precio está en dólares americanos (USD)." Respaldada por T §4; omite que con otra moneda el tipo de cambio depende del banco.
- "Presenta el código QR de tu entrada, en digital o impreso, el día de la función." T §8; omite "indispensable" y "válido solo para la fecha reservada".
- "Las entradas CONADIS y Mezzanine Cultural se gestionan llamando al 01 219 9000; las CONADIS, también por WhatsApp al 934 268 558." F.

### D4. Banner final con "DESDE EL 13 DE JUNIO"
- **Dónde:** `public/media/banner-wankar.jpg`, mostrado en el cierre de la portada (`src/config/temporada.ts:8`, `Finale.tsx`).
- **Web actual:** el archivo `952x476.png` está publicado, pero solo como imagen destacada en los metadatos de H. Lo que H muestra en pantalla es `wankar.jpeg`, el mismo arte **sin fecha**.
- **Problema:** hace visible un anuncio de estreno sin año y ya pasado. El texto alternativo (`final.alt`) además no menciona la fecha.
- **Corrección:** usar https://dansa.pe/wp-content/uploads/2026/06/wankar.jpeg.

### D5. Aviso legal nuevo en las traducciones
- **Dónde:** `legal.aviso` en `messages/en.json:254`, `pt.json:254`, `zh.json:254` (Privacidad y Términos).
- **Frase:** "This translation is provided for reference only. The Spanish version is the legally binding one." (equivalente en pt y zh).
- **Web actual:** T y P no dicen nada sobre idiomas ni sobre qué versión prevalece.
- **Corrección:** que DanSa o su asesor legal lo apruebe. No es recomendable quitarlo sin más: las traducciones no tienen revisión humana.

### D6. Explicación añadida a "CONADIS" en en, pt y zh
- **Dónde:** `mapa.conadisNota` (línea 184 de `en`, `pt`, `zh`) y la primera respuesta CONADIS de `content/{en,pt}/preguntas.json` y `zh`.
- **Frase:** "(Peruvian disability card)", "(carteira peruana de pessoa com deficiência)", "（秘鲁残疾人证优惠）".
- **Web actual:** solo dice "carnet CONADIS" (F) y "carné CONADIS" (T §9). El español de la maqueta no añade nada.
- **Corrección:** es una aclaración probablemente correcta y útil, pero es un hecho que la web no dice. Confirmar con DanSa o quitar.

### D7. "En vivo"
| Dónde | Frase | Web actual | Corrección |
|---|---|---|---|
| `noche.antetitulo` (`es.json:121`) | "La noche en vivo" | "En vivo" solo se usa para "presentaciones en vivo de platos" (F) y para prohibir transmisiones (T §8). | "La noche en DanSa" |
| `noche.alt.musicos` (`es.json:128`) | "Músicos tocando en vivo" | No anuncia música en vivo. La foto muestra músicos, pero no es una afirmación publicada. | "Músicos en el balcón del escenario" |

Traducciones: "The night, live", "A noite ao vivo", "现场之夜", "Musicians playing live", etc. Si DanSa confirma la música en vivo, ambas pueden quedarse.

### D8 a D15. Resto

| # | Dónde | Frase | Problema | Corrección |
|---|---|---|---|---|
| D8 | `noche.alt.salon` (`es.json:135`) | "El salón iluminado antes de la función" | La foto es un salón oscuro con lámparas de mesa; no consta que sea antes de la función. El chino lo refuerza: "灯火通明" (profusamente iluminado), que es falso. | "El salón con las mesas y la pantalla de DanSa" |
| D9 | `noche.alt.elenco` (`es.json:137`) | "El elenco saluda con invitados" | Nada dice que las dos personas sin disfraz sean invitados. | "Elenco saludando en el escenario" |
| D10 | `temporada.actos.dos.alt` (`es.json:77`) | "Inti y Killa frente a un guardián enmascarado" | La web no identifica la figura como guardián (podría ser el Diablo Mayor). Además posan delante de ella, de espaldas. | "Un hombre y una mujer ante una gran figura con máscara" |
| D11 | `contacto.llegada.traslado.titulo` (`es.json:243`) | "Te llevamos" | Sin decir "desde el estacionamiento", sugiere recojo. El texto tampoco lo dice. F: "trasladar a los asistentes desde el estacionamiento hasta el local". | "Traslado desde el estacionamiento" |
| D12 | `sabores.nota` (`es.json:114`) | "Aplica a la entrada regular." | 6 tiempos y 3 cócteles sí son de la regular (T §3). Aplicarlo también a las 2h 15 no está dicho. | "Menú y cócteles: entrada regular." |
| D13 | `portada.trailer` (`es.json:92`) | "Ver el tráiler" | H usa ese video de YouTube como fondo, sin llamarlo tráiler. Su título público es "Wankar: El mito del tambor sagrado \| DanSa". No pude ver el video. | "Ver el video" |
| D14 | `sobre.altMarinera`, `sobre.altMascara`, `noche.alt.pareja` (`es.json:102, 103, 134`) | "marinera", "máscara de diablada", "traje andino" | La web no nombra danzas ni trajes (como mucho, el nombre de archivo `dansa-marinera.jpeg`). Son identificaciones propias. | Confirmar con DanSa. |
| D15 | `src/app/[locale]/layout.tsx:46` (datos estructurados) | `"@type": "PerformingArtsTheater"` | Declara a los buscadores que DanSa es un teatro. La web habla de "cena show" (T §1). | Confirmar el tipo o usar `LocalBusiness` / `EntertainmentBusiness`. |

### Matices D en composiciones y traducciones
- `src/components/Seats.tsx:10`: la tarjeta compone "**Desde** US$ 15" para Mezzanine Cultural. M publica un precio único de $15. "Desde" sugiere que hay otros. Quitar "Desde" en esa tarjeta.
- La misma sección dice "Platea desde US$ 130", pero M publica Platea Posterior CONADIS a $104. Es correcto para público general; conviene saberlo.
- `zh.json`, `temporada.actos.dos.texto`: "甚至赌上自己的身份" añade "incluso", ausente en H.
- `zh.json`, `contacto.llegada.traslado.texto`: "接驳车" afirma que es un vehículo. EN "Shuttle" implica lo mismo. F y T dicen "servicio de movilidad interna".
- Código de vestimenta: T §8 dice "no sandalias tipo slaps". EN "no flip-flops", ZH "人字拖" y PT "sem chinelos" pueden dejar fuera las sandalias de pala. Mejor en inglés "no slides or flip-flops".

## 4. B: reformuladas (resumen y matices)

**`messages/es.json` (21).**

| Clave | Matiz |
|---|---|
| `meta.{mapa,preguntas,contacto,privacidad,terminos}.descripcion` | Descripciones SEO nuevas (las páginas actuales no tienen una propia). Resumen contenido existente; "cena show" viene de T. |
| `pie.ingresoEtiqueta` | Corrige la errata "Horario de recomendado de ingreso". |
| `lugar.menu` | De "incl. bebidas alcohólicas y sin alcohol" (M). |
| `lugar.desde` | Ver matiz de "Desde US$ 15" arriba. |
| `final.alt` | Texto del banner; omite la fecha (D4). |
| `mapa.culturalNota` | "se adquiere llamando" en lugar de "se **puede** adquirir llamando"; omite requisitos (sección 7). |
| `mapa.conadisNota` | Omite requisitos (sección 7). |
| `mapa.plateaNota` | "Accesible en silla de ruedas" pierde "o personas con movilidad reducida" (T §8). |
| `mapa.mezzanineNota` | Fiel a T §6 y §8. |
| `contacto.form.correoInvalido` | La web actual muestra ese error en inglés. |
| `contacto.llegada.{localMarco,estacionamientoMarco,estaciona.texto,traslado.texto,show.texto}` | Datos de F, T y K. `traslado.texto` omite el origen (D11). |
| `resenas.conteo`, `resenas.lista` | 18 reseñas, como H. El número queda fijo en `site.ts` y envejecerá; en la lista solo hay 10. |

**Preguntas (`content/es/preguntas.json`).** Las 12 preguntas son textuales. De las 25 oraciones de respuesta fuera de "¿Cómo realizo mi reserva?", 23 son textuales (salvo formato de teléfonos) y 2 corrigen erratas ("Si, es apto" y "La entradas Conadis").

**Otros.** "US$" en lugar de "$" (respaldado por T §4). Acto "ACTO I:" pasa a "Acto I". El aviso del Libro de Reclamaciones es una imagen nueva (`aviso-libro-reclamaciones.png`) con el mismo rótulo; según `PLAN.md` viene de consumidor.gob.pe, no de la web actual. Datos estructurados de organización (nombre, correo, teléfono, redes, dirección en Lince): respaldados por H y K. Títulos de página en en, pt y zh: traducen el nombre "Danzas y Sabores del Perú" y el de la portada añade "Dinner show in Lima" (respaldado por T y K).

## 5. A: textuales

| Archivo o grupo | Cantidad | Contenido |
|---|---|---|
| `messages/es.json` | 85 | meta 8, nav 6, pie 10, whatsapp 1, temporada (nombre y actos) 11, portada 3, sobre 3, sabores 4, espectaculo 2, resenas 3, lugar 5, mapa 13, preguntas 2, contacto 14. |
| `content/es/terminos.json` | 13 títulos y 32 bloques | Idénticos a T. |
| `content/es/privacidad.json` | 10 bloques | Idénticos a P. |
| `content/es/preguntas.json` | 12 preguntas y 23 oraciones | F. |
| `src/data/resenas.json` | 10 reseñas (autor, título, texto) | Idénticas a H. |
| `src/config/site.ts`, `Seats.tsx`, `SeatMap.tsx`, `contacto/page.tsx` | datos | Enlaces, teléfonos, correos, dirección, precios (150, 120, 130, 104, 110, 100, 15), "Sandra Saavedra", colores de zona (coinciden con la leyenda de M). |

"Siente el Perú" y "Disfruta de un espectáculo que promete ser un festín para tus sentidos." son textuales de la imagen para compartir de H (`0ErLPivg3IxTnjB.webp`). En la web actual **no se ven en la página**; en la maqueta sí.

## 6. C: nuevas sin afirmaciones de hecho (una por una)

### `messages/es.json` (60)

| Clave | Línea | Texto |
|---|---|---|
| `nav.menu` | 35 | Abrir menú |
| `nav.cerrar` | 36 | Cerrar |
| `nav.principal` | 37 | Principal |
| `nav.idioma` | 38 | Idioma |
| `pie.maqueta` | 53 | Maqueta conceptual. No es el sitio oficial. |
| `whatsapp.etiqueta` | 56 | Escríbenos por WhatsApp |
| `sonido.activar` | 60 | Activar sonido |
| `sonido.pausar` | 61 | Pausar sonido |
| `portada.marca` | 88 | DanSa · Danzas y Sabores del Perú (**clave sin uso**) |
| `portada.video` | 93 | Imágenes de una noche en DanSa |
| `portada.pausar` | 94 | Pausar video |
| `portada.reproducir` | 95 | Reproducir video |
| `portada.bajar` | 96 | Descubre |
| `sabores.titulo` | 107 | Lo demás se descubre en la mesa |
| `sabores.pista` | 112 | Acerca la luz |
| `sabores.alt` | 113 | Una creación de la experiencia, en penumbra |
| `noche.titulo` | 122 | Música, danza y mesa |
| `noche.ampliar` | 123 | Ampliar foto |
| `noche.anterior` | 124 | Anterior |
| `noche.siguiente` | 125 | Siguiente |
| `noche.alt.escenario` | 127 | El elenco en el escenario |
| `noche.alt.copa` | 130 | Artista sosteniendo una vasija |
| `noche.alt.servicio` | 131 | El equipo sirviendo las mesas |
| `noche.alt.publico` | 132 | Un personaje danza entre el público |
| `noche.alt.danza` | 133 | Danza bajo un cielo estrellado |
| `noche.alt.mesas` | 136 | El público en sus mesas |
| `resenas.titulo` | 142 | Lo que se lleva el público |
| `resenas.estrellas` | 145 | {n} de 5 |
| `resenas.siguiente` | 147 | Reseña siguiente |
| `lugar.titulo` | 152 | Elige tu lugar |
| `lugar.ver` | 159 | Ver zonas y precios |
| `final.titulo` | 163 | Que resuene el tambor |
| `mapa.antetitulo` | 166 | Zonas y precios |
| `mapa.niveles` | 169 | Nivel |
| `mapa.ayuda` | 187 | Toca una zona para ubicarla en el plano. |
| `mapa.plano` | 189 | Plano de {nivel}: escenario al frente y zonas de asientos por color |
| `mapa.ampliar` | 190 | Ver plano original |
| `mapa.lupa` | 191 | Pasa el cursor para ampliar. |
| `mapa.lupaTactil` | 192 | Desliza el dedo para ampliar. |
| `preguntas.buscar` | 197 | Buscar una pregunta |
| `preguntas.vacio` | 198 | No encontramos preguntas con esa búsqueda. |
| `preguntas.otra` | 199 | ¿Te quedó otra duda? |
| `preguntas.contactar` | 200 | Contáctanos |
| `preguntas.validar` | 201 | Por validar |
| `contacto.llamar` | 208 | Llamar |
| `contacto.correo` | 209 | Correo |
| `contacto.form.demo` | 222 | Esto es una maqueta: el formulario está completo, pero el mensaje no se envió. |
| `contacto.form.ejemplos.nombre` | 224 | Ej. María Quispe |
| `contacto.form.ejemplos.email` | 225 | tucorreo@ejemplo.com |
| `contacto.form.ejemplos.telefono` | 226 | Ej. 999 999 999 |
| `contacto.form.ejemplos.asunto` | 227 | Ej. Reserva para un grupo |
| `contacto.form.ejemplos.mensaje` | 228 | Cuéntanos en qué podemos ayudarte |
| `contacto.direccion` | 231 | Dirección |
| `contacto.llegada.titulo` | 233 | Cómo llegar |
| `contacto.llegada.comoLlegar` | 234 | Abrir en Google Maps |
| `contacto.llegada.verEnMapa` | 235 | Ver en el mapa |
| `contacto.llegada.show.titulo` | 247 | Vive el show |
| `legal.indice` | 253 | Contenido |
| `noEncontrada.titulo` | 257 | Esta escena no existe |
| `noEncontrada.volver` | 258 | Volver al inicio |

**Atención:** `pie.maqueta` se muestra siempre, también al compilar con `SITIO_INDEXABLE=1`. Al lanzar pasaría a ser falso. Lo mismo ocurre con `contacto.form.demo` mientras el formulario no envíe nada.

### Fuera de `messages/`
- Títulos de grupo en `content/es/preguntas.json`: "Reserva y entradas", "La experiencia", "Horarios y llegada", "Accesibilidad y alimentación".
- Marca "Por validar" (ya listada).
- Selector de idioma (`src/config/site.ts`): "ES", "EN", "中文", "PT", "Español", "English".
- Símbolos de interfaz: "☰", "✕", "▶", "❚❚", "←", "→", "↓", "+", "★".
- Título por defecto "DanSa" y plantilla "%s - DanSa".

Las versiones en en, pt y zh de estos textos C son equivalentes. En los ejemplos de teléfono añaden "+51" (sin efecto en los hechos).

## 7. Texto actual recortado u omitido que cambia el sentido

| Texto actual | Dónde se pierde | Efecto | Corrección |
|---|---|---|---|
| Cultural: "exclusiva para el público peruano", "se puede adquirir llamando", ingreso 9:10 p.m. (F, T §7) | Tarjetas "Elige tu lugar" de la portada: solo precio y "No incluye menú degustación" | Un extranjero creerá que puede comprar por US$ 15 en línea. **Importante.** | Añadir "Solo público peruano · por teléfono". |
| "(se solicitará DNI al ingresar o comprar)", "no incluye ... los cócteles", "bebidas a la carta" (F); sin acceso una vez iniciado (T §7) | `mapa.culturalNota` (sí está en Preguntas) | Falta un requisito de ingreso. | Añadir el DNI. |
| "Los acompañantes deberán contar con su propia entrada"; "indispensable presentar el carnet CONADIS y DNI" (F, T §9) | `mapa.conadisNota` (sí está en Preguntas) | Se puede llegar sin documentos o sin entrada para el acompañante. **Importante.** | Añadir ambas condiciones. |
| "durante la duración del show" (F) | Contacto, estacionamiento | Ver E3. | |
| "aproximada" (F) | Cifras de la portada | Ver E4. | |
| "o personas con movilidad reducida" (T §8) | `mapa.plateaNota` | Alcance de la accesibilidad reducido. | Restituir. |
| "Servicio al cliente:" (K) | Fila de horario en Contacto | Ver E1. | Restituir. |
| Título "TÉRMINOS Y CONDICIONES – COMPRA DE ENTRADAS PARA CENA SHOW" (T) | H1 "Términos y condiciones" | Menor; el §1 lo aclara. | Restituir como subtítulo. |
| Título "Privacidad y Protección de Datos Personales" (P) | H1 "Políticas de privacidad" | Menor. | Opcional. |
| Negritas y subrayados de T: "únicamente", "válido solo para la fecha reservada", "no están permitidos", "al menos 72 horas" | Página de Términos | Se pierde el énfasis, no el texto. | Opcional. |
| "Verificada" y "Publicado en Tripadvisor" por reseña (H) | Carrusel de reseñas | Menor. | Opcional. |

La respuesta actual a "¿Cómo realizo mi reserva?" se sustituyó entera; era la de otra pregunta y esa otra se conserva.

## 8. Imágenes y video con texto

| Archivo | Texto | Estado |
|---|---|---|
| `banner-wankar.jpg` | "DanSa ... presenta: Wankar, el mito del tambor sagrado. Desde el 13 de junio" | Ver D4. |
| `banner-siente-el-peru.jpg` (imagen para compartir) | "Siente el Perú", la promesa, "Compra tus entradas en Joinnus", "Av. Rivera Navarrete 2692", "Imagen referencial" | A. |
| `mapa-platea.jpg`, `mapa-mezzanine.jpg` | "Platea", "Mezzanine", "Escenario", "Ingreso", filas y asientos | A. Siguen en español en los demás idiomas. |
| `estacionamiento.jpg` | Plano de Google Maps, "Estacionamiento DanSa" | A (idéntico). |
| `aviso-libro-reclamaciones.png` | "Libro de Reclamaciones" | Ver sección 4. |
| Logos, `icono.jpg` | "DanSa", "Danzas y Sabores del Perú" | A. |
| `portada.mp4` | Rótulos "Wankar", "DanSa / Joinnus" y subtítulos de la función | Los fotogramas revisados coinciden con el video actual. |

No vi otras imágenes de `public/media` con texto publicitario.

## 9. Traducciones: resultado de la comparación

- Las cuatro lenguas tienen las mismas claves y los mismos enlaces.
- Precios, teléfonos, fechas y plazos coinciden; las diferencias numéricas son de formato horario (24 h).
- Hallazgos: E1, E2, D6 y los matices de la sección 3. E3 a E6 y D7 a D14 se repiten en las traducciones.
- La web actual traduce con un complemento automático (GTranslate), así que no hay una versión oficial en en, pt o zh con la que comparar. El cotejo fue contra el español.

## 10. Contradicciones que ya tiene la web actual (no las creó la maqueta)

DanSa debería resolverlas, porque la maqueta las reproduce:

| Tema | Contradicción |
|---|---|
| Ingreso | Pie: 6:50 p.m. F y T: 7:00 p.m. |
| Reubicaciones | F: "no se realizarán reubicaciones". T §4: DanSa puede reubicar hasta el 31/12/2026. |
| Alergias | F: aviso por "alergia severa al pescado o a las conchas", menú que "puede contener". T §11: "alguna alergia", menú que "contiene". |
| Niños | F: "apto para niños de 5 años". T §9: "desde los 5 años". |
| Estacionamiento | T §10 lo limita a entradas regulares; F no. El plano dibuja un recorrido a pie, F y T ofrecen movilidad. |
| Mapa del estacionamiento | F y T enlazan direcciones cortas de Google Maps distintas. |
| Dominio | P menciona `www.dansaperu.pe`. |
| Solicitud ARCO | P dice "descargar Solicitud" sin enlace. |
| Precios antiguos | Fragmentos internos del sitemap aún publican Mezzanine Cultural a $16 y CONADIS a $116 y $110. La maqueta usa los de M y redirige esos fragmentos. |

## 11. Lo que no pude verificar

- **Joinnus:** no consulté la página del evento. No sé si los pasos de D3 coinciden con la compra real.
- **YouTube y audio:** solo leí el título del video; no vi su contenido ni escuché `raymi.mp3`.
- **Videos:** revisé un fotograma por segundo del video de portada; de los textos muy breves no puedo asegurar nada.
- **Enlaces externos:** no seguí los enlaces cortos de Google Maps, el formulario de reclamaciones ni Tripadvisor (el total de 18 reseñas es el que muestra H).
- **Aviso del Libro de Reclamaciones:** no comprobé que sea el oficial ni que cumpla la norma.
- **Idiomas:** la revisión de inglés, portugués y chino es mía, no de un hablante nativo ni de un traductor legal.
- **Navegador:** no ejecuté la aplicación. Usé el HTML ya generado y el código; los estados que solo aparecen al interactuar (modales, errores del formulario, búsqueda vacía, 404) se revisaron en el código.
- **Web actual:** lo que se cargue solo con JavaScript puede no estar completo. El formulario de contacto lo leí de su plantilla en el HTML.
- **Fotos:** la identificación de danzas, trajes y personajes requiere confirmación de DanSa.
