# Monkya · Contexto para rediseñar la tienda

> **Para el agente de código.** Este documento define **el mensaje, la historia y los datos** del rediseño.
> La implementación (librerías, componentes, cómo se anima cada cosa) la decides tú, respetando las reglas de la sección 10.
>
> Actualizado: 31-oct-2026.
> Fuentes: la propuesta comercial `Branding/presentacion.pdf` (10 páginas, se cita como "PDF p.N"), el video de LinkedIn en `Branding/monkya-video/`, los videos cortos de `Branding/Video short/` y el código actual de esta tienda.
> **Todas las imágenes y videos de marca salen de la carpeta `Branding/`** (inventario en la sección 8).
> Las rutas que empiezan con `Branding/` o `Logo/` son relativas a la carpeta `T-Shirt/`. Desde esta carpeta (`commerce/`) eso es `../../../../`.

---

## 1. Qué queremos

Hoy la home es la típica tienda: entras, ves productos y el carrito. La nueva home debe ser **una historia que se cuenta con el scroll**. El visitante baja y va entendiendo por qué Monkya no es una imprenta más. Al final llega a dos salidas claras: diseñar o comprar su polo, o pedir merch para su equipo.

- `/store`, la página de producto, el carrito, el checkout y el diseñador IA siguen funcionando igual. Solo dejan de ser lo primero que se ve.
- El carrito sigue accesible desde el navbar en todo momento. No se esconde; solo deja de ser el protagonista.
- **Prueba de éxito:** al terminar el scroll, el visitante puede decir en una frase qué es Monkya.
- La historia usa imágenes reales de Monkya, animaciones conectadas al scroll y algunos momentos en 3D (ver capítulos 0, 3 y 6).

---

## 2. Posicionamiento: hoy hay dos mensajes que chocan

| | Tienda actual | Propuesta comercial (PDF + video LinkedIn) |
|---|---|---|
| Público | Personas, devs | Startups y equipos tech |
| Promesa | "Ropa única, diseñada por ti con IA" | "Merch premium para startups que ya dejaron de improvisar" |
| Material / técnica | "Sublimado" | "Algodón 100 %, hilo 20/1" |
| Compra | Carrito con precios en S/ | "Cotiza con nosotros", muestra gratis |

**Decisión que toma este documento (confirmar antes de publicar):** una sola historia, dirigida a la comunidad tech, con **dos salidas al final**:

- **Para ti** → diseñador IA y tienda (precios, carrito).
- **Para tu equipo** → packs B2B y muestra gratis (WhatsApp o llamada de 15 minutos).

Si se decide que la web es solo B2B o solo para personas, la historia se mantiene igual y se quita una de las dos salidas.

---

## 3. Marca

### Logo
- Un mono con ojos en X y la lengua afuera: irreverente y juguetón. El wordmark **MONKYA** va en **Josefin Sans Bold**, en mayúsculas y con tracking amplio. Es la fuente que usa el PDF.
- Archivo limpio con transparencia: `Branding/monkya-video/public/assets/logo.png` (460×460). Cópialo a `public/`.
- `Logo/logo_mokya.png` (1056×992) tiene **fondo negro opaco**. Úsalo solo sobre fondo negro.
- El PDF usa el logo gigante como **marca de agua** (opacidad de aprox. 12 %) en la portada y el cierre. Sirve como fondo de capítulos.

### Colores (medidos sobre el PDF)

| Token | Hex | Uso |
|---|---|---|
| Amarillo Monkya | `#F2CD4E` (ya existe: `--color-monkya-yellow` en `app/globals.css`) | Acentos, CTA, palabras clave |
| Oscuro Monkya | `#272512` (ya existe: `--color-monkya-dark`; en el PDF mide `#231F0F`) | Fondo principal |
| Crema | `#F5F4EE` | Tarjetas y fondo de los mockups de prendas |

- El video de LinkedIn usó `#F5C518` y `#1A1817`. En la web se mantienen los tokens actuales, que son los que coinciden con el logo y el PDF.
- Contraste: el amarillo sobre oscuro funciona para texto. El amarillo sobre crema **no**; ahí solo se usa en fondos o botones con texto oscuro.

### Tipografía
- Wordmark: Josefin Sans Bold (Google Fonts).
- La tienda usa Geist Sans. Se mantiene Geist para todo lo demás.

### Tono de voz
- Español de Perú, tuteo. Directo y seguro, con humor seco (el mono lo permite), pero nunca en los datos.
- **Vocabulario:** usar **polo** (t-shirt) y **polera** (hoodie). La tienda hoy mezcla "T-Shirt", "camiseta", "Hoodie" y "sudadera"; hay que unificar en todo el texto visible. "Merch", "startup" y "equipo" se mantienen.
- Cada afirmación de calidad va con un dato concreto: pima, etiqueta, lote. No usar "calidad premium" suelto.
- Frases cortas. Un mensaje por pantalla.

---

## 4. Mensaje central

- **Tagline (PDF p.1):** Merch premium para startups que ya dejaron de improvisar.
- **Promesa en una frase:** Diseño asistido por IA y producción en algodón 100 % hilo 20/1: merch que se ve tan cuidado como tu producto.
- **Enemigo (PDF p.2):** el merch genérico. "La marca que tanto cuidaste se ve genérica justo cuando más importa."
- **Línea de identidad (de los subtítulos del video corto, con el nombre corregido):** "Cada prenda representa orgullo profesional, innovación y pertenencia. Monkya no es solo ropa, es identidad."
- **Pilares (cada uno con su prueba):**
  1. **Diseño con IA.** Prueba: el diseñador en `/ai-designer` y los ejemplos de MUX, Studion.com y Datarch Studio.
  2. **Materia prima.** Prueba: algodón 100 % en hilo 20/1, teñido reactivo y antipilling.
  3. **Detalle y trazabilidad.** Prueba: la etiqueta de origen tejida en cada prenda y el mismo estándar lote tras lote.
  4. **Somos parte del ecosistema.** Prueba: merch oficial en eventos de GDG Arequipa y la comunidad tech de Perú y Chile.

**Hilo visual sugerido:** la **etiqueta tejida del cuello**. El logo del hero se convierte en la etiqueta, la etiqueta vuelve a aparecer en el capítulo de calidad y el cierre vuelve al logo. La historia empieza y termina en el mismo objeto.

---

## 5. La historia, capítulo por capítulo

El texto entre comillas es **el copy final**. Si hay que acortarlo en móvil, se recorta la redacción, nunca el dato.
La "idea de scroll" es una sugerencia; la ejecución la decides tú.

### Capítulo 0 — Entrada (hero)
- **Eyebrow:** "MONKYA"
- **H1:** "Merch premium para startups que ya dejaron de improvisar."
- **Bajada:** "Diseño asistido por IA y algodón 100 % en hilo 20/1. Para tu equipo, tu evento o para ti."
- **Indicador:** "Desliza para ver cómo lo hacemos"
- **Assets:** `logo.png` y el logo como marca de agua.
- **Idea de scroll / 3D:** el mono en 3D (o 2.5D) reacciona al cursor o al giro del celular. Al empezar el scroll se encoge y termina cosido como etiqueta en el cuello de un polo, que da paso al capítulo 1.

### Capítulo 1 — El problema (PDF p.2)
- **H2:** "Las startups cuidan cada detalle de su producto y su marca… menos el merch."
- Tres problemas, que aparecen uno por paso de scroll:
  1. **Impresiones genéricas.** "Polos de imprenta rápida que no reflejan la calidad de la marca."
  2. **Calidad inconsistente.** "Materiales que se destiñen o deforman después del segundo lavado."
  3. **Procesos que no escalan.** "Todo manual: sin diseño real detrás cuando llegan eventos o nuevas contrataciones."
- **Remate:** "El resultado: la marca que tanto cuidaste se ve genérica justo cuando más importa."
- **Idea de scroll:** un polo "genérico" se decolora y se deforma a medida que avanza el scroll.

### Capítulo 2 — El giro (PDF p.3)
- **H2:** "No somos una imprenta más."
- **Texto:** "Plataforma de diseño asistido por IA + producción con materia prima peruana premium. Diseño, curaduría y calidad, pensados para el mundo startup y tech."
- **Idea de scroll:** el polo genérico del capítulo 1 se "repara" y se transforma en un polo Monkya.
- **Video opcional:** `short-presentation.mp4`, tramo de 3 s a 10 s, avanzando con el scroll: contorno neón de la polera, modelo caminando y caja holográfica. Ese tramo evita el texto "Monkay" (sección 7, punto 14). Los datos de recorte están en la sección 8.

### Capítulo 3 — La materia: calidad que se siente (PDF p.4)
- **H2:** "Calidad que se siente"
- Tres datos:
  1. **Algodón 100 % en hilo 20/1.** "La tela estándar de nuestros polos: con cuerpo, firme y con la forma que no se pierde lavado tras lavado."
  2. **Trazabilidad y consistencia.** "El mismo estándar de calidad, lote tras lote."
  3. **Acabados de detalle.** "Del hangtag a la costura: nada se siente genérico."
- **Frase de la etiqueta:** "Cada prenda lleva nuestra etiqueta de origen. Así como cuidamos cada detalle de nuestra propia marca, cuidamos cada prenda que producimos para la tuya y tu equipo fundador." (El PDF tiene la errata "equípo"; aquí ya está corregida.)
- **Assets:** `etiqueta-origen.jpg`; `taller-costura.jpg` y `stock-polos.jpg` (ver sección 7, punto 5).
- **Idea de scroll / 3D:** un zoom ligado al scroll hacia la etiqueta del cuello, en macro. Momento 3D: el polo gira 360° con el scroll y deja ver la etiqueta.

### Capítulo 4 — Cómo funciona (PDF p.6)
1. **Diseño con IA.** "Nos cuentas tu marca y generamos propuestas de diseño a medida."
2. **Selección de materiales.** "Eliges entre nuestras telas y acabados de materia prima peruana."
3. **Producción.** "Fabricamos con control de calidad en cada lote."
4. **Entrega.** "Recibes tu merch listo para tu equipo o evento."
- **CTA secundario:** "Probar el diseñador IA" → `/ai-designer`
- **Idea de scroll:** una línea de tiempo fija en pantalla. El polo se arma paso a paso: boceto → tela → prenda → caja.

### Capítulo 5 — Ya estamos dentro del ecosistema (PDF p.5 + video LinkedIn)
- **H2:** "Ya estamos dentro del ecosistema"
- **Texto:** "No te vendemos merch desde afuera: colaboramos activamente con la comunidad de startups y tech en el Perú y Chile."
- **Dato destacado:** "Merch oficial en eventos de Google Developer Group Arequipa: 3 ediciones consecutivas."
  - "Google I/O ✓"
  - "Build with AI ✓"
  - "DevFest 2026: 60 polos en curso ⚡" (este dato tiene fecha; ver sección 7, punto 3)
- **Fotos de eventos:** `google-io.jpg` (Google I/O Extended Arequipa en Tecsup, con el banner de GDG Arequipa), `evento-1.jpg` (Build with AI, Arequipa 2026) y `evento-2.jpg` (charla Vibe Coding XR en Tecsup). DevFest 2026 todavía no tiene foto, así que va como tarjeta con el contador "60 polos en curso", igual que en el video de LinkedIn.
- **Comunidad:** título actual "Personas reales, diseños Monkya". Se usan las 4 fotos de `lib/community-data.ts`:
  - Deyson: Polo CodeHub
  - Nilton: Polo de algodón Code
  - Grupo Wakandev: Polera Wakandev
  - Jeefry: Polo Kotlin
- **Cierre del capítulo:** "Monkya no es solo ropa, es identidad."
- **Idea de scroll:** el scroll vertical mueve una galería horizontal de fotos y un contador sube hasta "60 polos".

### Capítulo 6 — Capacidad de diseño (PDF p.9)
- **H2:** "Nuestra capacidad de diseño"
- **Texto:** "Ejemplos de merch diseñado para distintas identidades de marca."
- **Modelos:** MUX, Studion.com y Datarch Studio (polos y gorras). Archivos: `modelo-mux.jpg`, `modelo-studion.jpg`, `modelo-datarch.jpg`.
- **Idea 3D:** un carrusel en 3D (coverflow) que avanza con el scroll.
- Se presentan como **ejemplos**, no como clientes (ver sección 7, punto 6).

### Capítulo 7 — Dos caminos
- **H2:** "¿Lo quieres para ti o para tu equipo?"
- **Argumento (PDF p.7):** "Invertir en tu marca no es un gasto: es cómo te perciben inversionistas, candidatos y clientes."

**Tarjeta A · Para ti**
- **Texto:** "Diseña tu polo con IA o elige un modelo de la comunidad."
- **Datos:** el precio del diseño con IA, polos y poleras. Se **leen del catálogo**, no se escriben a mano. Hoy son: diseño IA S/ 35, polos desde S/ 25, poleras desde S/ 48. Producción: 3 a 5 días hábiles (según el FAQ).
- **CTA:** "Diseñar con IA" → `/ai-designer` · "Ver la tienda" → `/store`
- Muestra 3 o 4 productos del catálogo, sin los de marcas de terceros (sección 7, punto 7).

**Tarjeta B · Para tu equipo (PDF p.8)**
- **Pack Onboarding:** "Merch de bienvenida para nuevas contrataciones: polera, gorra y welcome kit."
- **Pack Eventos:** "Merch para stands, conferencias y demo days que representen tu marca."
- **Pack Inversionistas:** "Kits premium para reuniones, cierres y momentos importantes."
- **CTA:** "Cotiza con nosotros" · "Pide tu muestra gratis"
- Los packs **no tienen precio**: siempre van con "Cotiza con nosotros".

### Capítulo 8 — Cierre (PDF p.10)
- **H2:** "Hablemos de tu merch"
- **Texto:** "Agenda una llamada de 15 minutos o pide tu muestra gratis."
- **Botón principal:** "Pide tu muestra gratis" → `https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis`
- **Contacto visible:** "930913160 · www.monkya.com"
- **Visual:** el logo grande con la marca de agua, igual que la portada. La historia cierra donde empezó.
- Debajo van el FAQ actual (`lib/faq-data.ts`, ver sección 7, puntos 1 y 8) y el footer.

---

## 6. Datos verificados (se pueden usar tal cual)

| Dato | Valor | Fuente |
|---|---|---|
| Tagline | Merch premium para startups que ya dejaron de improvisar | PDF p.1 |
| Materia prima | Algodón 100 % en hilo 20/1 (el PDF p.4 decía «algodón peruano pima»; el pima 50/1 no está disponible) | Nilton, 12-dic-2026 |
| Etiqueta | Etiqueta de origen tejida en cada prenda | PDF p.4, foto `etiqueta-origen.jpg` |
| Ecosistema | Merch oficial en eventos de GDG Arequipa | PDF p.5 |
| Ediciones | 3 ediciones consecutivas: Google I/O, Build with AI, DevFest 2026 | Brief del video LinkedIn |
| Polos en eventos de GDG Arequipa 2026 | Más de 80 polos de algodón entregados en total, sumando Google I/O Extended, Build with AI y DevFest (ya terminó). No es un dato solo de DevFest. No eran pima: no usar "pima" en este dato | Nilton, 12-dic-2026 |
| Alcance | Comunidad tech y startups en Perú y Chile | PDF p.5 |
| Proceso | Diseño con IA → materiales → producción → entrega | PDF p.6 |
| Packs | Onboarding, Eventos, Inversionistas (cotización) | PDF p.8 |
| Ejemplos de diseño | MUX, Studion.com, Datarch Studio | PDF p.9 |
| Contacto | 930913160 · www.monkya.com · WhatsApp `wa.me/51930913160` | PDF p.10, footer |
| Oferta de cierre | Llamada de 15 minutos o muestra gratis | PDF p.10 |
| Precios tienda (PEN) | Diseño IA S/ 35 · polos desde S/ 25 · poleras desde S/ 48 | `lib/local-data/simple-products.ts` |
| Producción tienda | 3 a 5 días hábiles | `lib/faq-data.ts`, hero actual |
| Telas | 100 % algodón, teñido reactivo y acabado antipilling. Hilo 20/1: S/ 35 por polo, la única disponible hoy y el estándar para polos elegantes, de negocios y casuales. Hilo 24/1: S/ 27, la más económica, no disponible. Pima 50/1: S/ 49, la más fina, no disponible. El pima es el 50/1 | Nilton, 12-dic-2026 |

---

## 7. Datos que NO se deben usar, o que hay que confirmar antes de publicar

1. **Sublimado vs. algodón pima.** El hero, "Cómo funciona" y el FAQ dicen "sublimado"; el PDF dice "algodón peruano pima". El sublimado solo funciona bien en telas con mucho poliéster, no en algodón 100 %. No pongas las dos cosas juntas. Hay que confirmar qué técnica se usa en los polos pima (DTF, serigrafía, bordado…) y corregir el copy y el FAQ.
2. **"Trabajamos exclusivamente con startups y equipos tech"** (PDF p.7). Contradice la tienda para personas. No se usa mientras exista la salida "Para ti".
3. **DevFest 2026 (resuelto el 12-dic-2026).** El evento terminó. La web dice "más de 80 polos de algodón entregados" como total del año en los tres eventos de GDG Arequipa, no solo en DevFest. Esos polos no eran pima, así que en esa sección no se menciona pima. Fotos de eventos en `Branding/Clients/`; el mockup morado de DevFest no se publica sin permiso de GDG.
4. **Foto de Google I/O:** es `Branding/GDG Arequipa Tech Meetup Moment.png`, guardada como `google-io.jpg`. En la imagen se ven "Google Extended Arequipa", el banner de GDG Arequipa y Tecsup. Trae el logo de Monkya impreso arriba a la derecha, así que no hay que ponerle otro encima.
5. **`taller-costura.jpg` y `stock-polos.jpg` son imágenes generadas con IA (Gemini)**, no fotos del taller. Úsalas como ilustración o reemplázalas por fotos reales; no las presentes como "nuestro taller".
6. **MUX / Studion.com / Datarch Studio.** El PDF los presenta como "ejemplos de merch diseñado". No los llames clientes ni pongas sus logos en una franja de "confían en nosotros" sin permiso.
7. **Productos con marcas de terceros** ("T-Shirt Anthropic" y "Hoodie Wakanda", que es de Marvel). No los uses en la historia ni como imagen principal: hay riesgo de marca registrada.
8. **El FAQ promete "tazas, accesorios, sweatshirts, cortes classic/fit/oversized",** pero el catálogo solo tiene polos y poleras. Hay que ajustarlo o confirmarlo.
9. **Email `contacto@monkya.pe` vs. web `www.monkya.com`.** Confirmar el dominio correcto.
10. **Redes y videos rotos.** El footer apunta a Facebook /MonkyaStore, instagram.com/monkya y youtube @monkya; hay que verificar que sean las cuentas reales. `lib/hero-data.ts` tiene enlaces genéricos (facebook.com…) y videos (`/video-1.mp4`, `/video-2.mp4`, `/video-3.mp4`) que **no existen** en `public/`.
11. **Packs B2B.** No hay plazos, precios por volumen ni descuentos. Siempre "Cotiza con nosotros"; no inventes cifras.
12. **Resuelto el 12-dic-2026: los polos de hoy son de algodón 100 % en hilo 20/1, no pima.** El copy de la web ya habla del 20/1. El pima (50/1) solo se menciona en /telas, como no disponible. No afirmar «peruano», «fibra extra larga» ni «calidad de exportación» para el 20/1: no tenemos ese dato.
13. **"Perú y Chile".** Confirmar que sigue vigente.
14. **Los videos cortos no dicen "Monkya".** En `Branding/Video short/`, la polera dice **"Monkay"** en letra script (de 1 s a 3 s y de 10 s a 12 s), y los subtítulos de la versión Facebook dicen **"Monkey"**. El emblema amarillo del pecho tampoco es el mono de Monkya. El modelo y los efectos parecen generados con IA. Usa solo el tramo de 3 s a 10 s o espera a que se regenere el video con el nombre correcto. En el copy, el nombre siempre es **Monkya**.
15. **`monkya-linkedin.mp4` ya incluye la foto de Google I/O** (exportado el 31-oct-2026). Cuando cambie el dato de DevFest (punto 3), hay que volver a exportarlo con `npm run export` en `Branding/monkya-video/`.

---

## 8. Inventario de assets

La fuente de todo el material de marca es `T-Shirt/Branding/`. Copia a `public/brand/` solo lo que uses, **con el mismo nombre de archivo**, para que se pueda rastrear de dónde vino cada uno.

### Imágenes — `Branding/monkya-video/public/assets/`
Son las versiones ya preparadas para web. Úsalas en lugar de los originales.

| Archivo | Qué es | Tamaño | Capítulo |
|---|---|---|---|
| `logo.png` | Logo con transparencia | 460×460 | 0, 8 y navbar |
| `google-io.jpg` | Foto real: Google I/O Extended Arequipa en Tecsup (desde `Branding/GDG Arequipa Tech Meetup Moment.png`) | 1600×900 | 5 |
| `evento-1.jpg` | Foto real: Build with AI, GDG Arequipa 2026; página 3 del PDF | 985×656 | 5 |
| `evento-2.jpg` | Foto real: charla Vibe Coding XR en Tecsup; página 5 del PDF | 1179×786 | 5 |
| `etiqueta-origen.jpg` | Macro del cuello con la etiqueta Monkya | 1100×528 | 3 |
| `taller-costura.jpg` | Control de calidad en máquina de coser (**generada con IA**) | 1600×1195 | 3 (ilustración) |
| `stock-polos.jpg` | Pilas de polos negros y gris carbón (**generada con IA**) | 1600×1195 | 3 (ilustración) |
| `modelo-mux.jpg`, `modelo-studion.jpg`, `modelo-datarch.jpg` | Mockups en maniquí, fondo crema `#F5F4EF` | ~430–680 px de ancho | 6 |

- `Branding/Gemini_Generated_Image_jkv1nxjkv1nxjkv1.jpg` y `… (1).jpg` son los originales de `taller-costura.jpg` y `stock-polos.jpg` (2400×1792, 3 MB cada uno). No los subas a la web.
- `Branding/presentacion.pdf` es la fuente del copy. `Branding/monkya-video/scripts/extract_assets.py` vuelve a extraer sus imágenes.

### Videos

| Archivo | Formato | Contenido | Uso en la web |
|---|---|---|---|
| `Branding/Video short/short-presentation.mp4` | 12 s, 30 fps, 1080×1080, con audio, **sin subtítulos** | Prenda y modelo (ver tramos abajo) | Capítulo 2, tramo de 3 s a 10 s |
| `Branding/Video short/Monkya-short-facebook.mp4` | 12 s, 30 fps, 1920×1080, con audio, **subtítulos quemados** | Las mismas tomas | No usar en la web (por los subtítulos) |
| `Branding/monkya-video/monkya-linkedin.mp4` | 12 s, 30 fps, 1080×1350, sin audio, loop | v1: 4 escenas, diseño denso | Se reemplaza por la v2 |
| `Branding/monkya-video/monkya-linkedin-v2.mp4` | 36 s, 30 fps, 1080×1350, sin audio | v2 editorial: 8 escenas, un elemento visual por escena | Recomendado para la web; su estilo (aire, una imagen por pantalla, sin emojis ni widgets falsos) es la referencia visual de la historia |

**Recorte obligatorio de los videos cortos.** El contenido real es **vertical, de 600×1064**, con franjas negras a los lados. El logo de Monkya ya viene impreso arriba a la derecha.
- `short-presentation.mp4` → `crop=600:1064:240:16`
- `Monkya-short-facebook.mp4` → `crop=600:1064:674:6`

Ejemplo, con el ffmpeg incluido en `Branding/monkya-video/node_modules/ffmpeg-static/`:
`ffmpeg -ss 3 -to 10 -i short-presentation.mp4 -vf crop=600:1064:240:16 -an -c:v libx264 -crf 22 -g 1 -movflags +faststart historia.mp4`
(`-an` quita el audio. `-g 1` hace que cada cuadro sea clave, para que el scroll pueda saltar a cualquier punto del video.)

Con 600 px de ancho, el video se ve bien en el celular. En escritorio va **dentro de un marco vertical**, nunca a pantalla completa.

**Tramos de `short-presentation.mp4`:**

| Tramo | Qué se ve |
|---|---|
| 0–1 s | Líneas amarillas y blancas tipo wireframe sobre negro |
| 1–3 s | Primer plano de la polera con "Monkay" en neón (**evitar**) |
| 3–4 s | Modelo con la polera y un contorno neón |
| 4–7 s | Modelo caminando en una terraza de concreto |
| 7–9 s | Caja holográfica con prendas dobladas; el modelo saca una polera |
| 9–10 s | Modelo de frente, con la ciudad detrás |
| 10–12 s | "Monkay" en neón sobre el pecho (**evitar**) |

### Ya en la tienda
- **Fotos de comunidad (4):** `public/images/comunidad/`
- **Fotos de productos:** PNG de polos y poleras, hombre y mujer, en `public/images-products/`.
- `public/animaMonkya.webp` (102×96) y `public/bannerMonkya.webp` (388×109) son muy pequeños para pantallas grandes. Para el logo, usa `logo.png`.

### Faltan
- **Foto de DevFest 2026**: cuando termine el evento, para reemplazar la tarjeta del contador.
- **Modelo 3D del polo (`.glb`)**: no existe. Para un 3D real hay que modelarlo o conseguirlo; si no, el efecto se hace en 2.5D con las fotos (capas, parallax, CSS 3D).
- **Fotos reales del taller y del stock**, para reemplazar las generadas con IA.
- **Opcional:** el mockup del polo DevFest Arequipa 2026 y su logo están en `Descargas/WhatsApp Image 2026-10-23 at 16.03.53.jpeg` y `…16.04.03.jpeg`. Antes de publicarlos, confirmar que GDG permite mostrar ese arte.

---

## 9. Dónde vive cada dato en el código

- **Productos:** `lib/local-data/simple-products.ts` (`PRODUCTOS`) → `lib/local-data/exports.ts` (`localProducts`) → `getProducts` en `lib/local-shopify`. Precios en PEN.
- **Plantilla IA:** el producto con tag `generated` ("IA Generated", S/ 35). No es un modelo del catálogo; `app/page.tsx` ya lo filtra.
- **Comunidad:** `lib/community-data.ts` y `public/images/comunidad/`.
- **FAQ:** `lib/faq-data.ts`.
- **WhatsApp:** `https://wa.me/51930913160` (está en el footer y en el FAQ).
- **Rutas:** `/` (la historia), `/store`, `/product/[handle]`, `/ai-designer`, `/comunidad`, `/checkout`.
- **Colores:** `app/globals.css` (`--color-monkya-yellow`, `--color-monkya-dark`).
- **Animación disponible:** `framer-motion` 12 (`useScroll` y `useTransform` sirven para las animaciones de scroll), `animejs` 4 y los componentes de `components/animations/`. **Three.js no está instalado.**
- **SEO:** la metadata está en `app/layout.tsx` y `app/page.tsx`. Hay que actualizar la descripción al nuevo mensaje (hoy dice "Camisetas personalizadas con IA").

---

## 10. Reglas para el rediseño

- **No romper:** carrito, checkout, diseñador IA, `/store`, SEO y Vercel Analytics.
- **Móvil primero.** El video de LinkedIn y WhatsApp traen visitas desde el celular. Ningún contenido de la historia puede depender del hover.
- **Movimiento reducido.** Con `prefers-reduced-motion`, se muestra el mismo contenido sin animaciones de scroll. El hero actual ya usa `useReducedMotion`.
- **Texto en el HTML.** El texto de cada capítulo va en el HTML (por SEO y accesibilidad), nunca solo dentro de un canvas 3D o de una imagen.
- **Rendimiento.** El 3D y los videos cargan de forma diferida. La primera pantalla tiene que verse rápido aunque el 3D todavía no haya cargado.
- **Copy.** El de la sección 5 es el texto final. Los puntos de la sección 7 se resuelven antes de publicar, no se improvisan.
