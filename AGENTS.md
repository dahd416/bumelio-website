# Instrucciones para el Agente

> **Sincronización obligatoria:** Este archivo existe en tres copias idénticas: `CLAUDE.md`, `AGENTS.md` y `GEMINI.md`, para que el sistema cargue en cualquier entorno de IA agéntica. Si haces un cambio o registras un aprendizaje en uno de ellos, debes replicarlo en los otros dos en el mismo paso (lo más seguro es editar uno y copiarlo sobre los demás). Nunca deben quedar distintos.

## Aprendizajes del Agente (Mejora Continua)

> **INSTRUCCIÓN CRÍTICA — LEER PRIMERO:** Esta sección es tu memoria persistente de mejora continua. **Con cada ciclo de ejecución** (al completar una tarea, resolver un error, descubrir un patrón, o ajustar un flujo) **y con cada actualización de cualquier Markdown** (directivas, CLAUDE.md, AGENTS.md, GEMINI.md, READMEs de scripts), **debes agregar aquí un aprendizaje nuevo** si surgió algo no trivial. El objetivo es que este archivo se vuelva más útil y preciso con el tiempo, acumulando conocimiento del proyecto que no se pierde entre sesiones.
>
> **Qué registrar:** restricciones de APIs descubiertas, rate limits reales, patrones que funcionan, errores que se repiten, decisiones de diseño tomadas con el usuario, supuestos que resultaron falsos, atajos útiles, gotchas del entorno.
>
> **Qué NO registrar:** detalles efímeros de una sola tarea, información ya documentada en la directiva correspondiente, cosas triviales derivables del código.
>
> **Formato de cada aprendizaje:**
> ```
> - **YYYY-MM-DD — [Tema corto]:** Descripción del aprendizaje en 1-3 líneas. **Por qué importa:** consecuencia práctica o cómo aplicarlo en el futuro.
> ```
>
> **Higiene:** si un aprendizaje queda obsoleto o se contradice con otro más reciente, actualízalo o elimínalo en vez de acumular ruido. Mantén la lista ordenada por fecha (más recientes arriba). Si superas ~25 entradas, consolida las más antiguas o promuévelas a la directiva que corresponda.

### Registro de aprendizajes

- **2026-11-27 — SEO: contenido y metadatos salen de los datos:** las páginas de contenido viven en `src/data/content.ts` y se generan con `src/pages/[...path].astro` + `ContentPage.astro`; JSON-LD en `src/lib/schema.ts`, `llms.txt` en `src/lib/llms.ts`, robots en `src/pages/robots.txt.ts`. Todas las URLs llevan barra final (`trailingSlash: "always"`). **Por qué importa:** escribe enlaces internos siempre con `/` final (el dev server da 404 sin ella) y no dupliques hechos (precio, tiempos) fuera de `landing.ts`/`content.ts`; nunca marques los testimonios como `Review`. Estado y pendientes en `SEO_PLAN.md`.
- **2026-11-27 — Marca cerrada: solo violeta, lima y tinta:** los logos (`public/art/logo` y `Branding/Logos/SVG`) usan lima `#D4F500` y tinta `#0B2A22`, igual que `tokens.css`; se quitaron Stack Sans y los acentos de la plantilla (naranja, morado claro, amarillo, cielo). La carpeta Prototipo (tema verde) está descartada. **Por qué importa:** no reintroduzcas esos colores ni fondos verde oscuro; el verde solo es tinta. Si cambias un logo aquí, cámbialo también en `Branding/Logos/SVG`.
- **2026-11-27 — Repo propio y despliegue con Docker:** `Website/` es su propio repositorio (`github.com/dahd416/bumelio-website`, rama `main`), anidado dentro del repo del directorio personal. Se despliega en el VPS del usuario con Easypanel usando el `Dockerfile` (Node 22 → nginx, puerto 80, build arg `SITE_URL`). **Por qué importa:** corre git desde `Website/`, no desde arriba; si cambias rutas o la salida de Astro, revisa `nginx.conf`.
- **2026-11-27 — Limpieza de la plantilla "wilun":** el proyecto se renombró a `bumelio`, se quitó la fuente Boldonse y 20 imágenes sin uso; `SITE_MAP.md` sigue siendo el Figma de la plantilla original, no de Bumelio. **Por qué importa:** antes de borrar un archivo de `public/art/`, busca también referencias dinámicas (`/art/biz/${...}`, `/art/people/${...}`, `/art/demo-${...}`), no solo el nombre literal.

<!-- Agrega nuevas entradas arriba de esta línea. -->

---

Tú operas dentro de una arquitectura de 3 capas que separa responsabilidades para maximizar la confiabilidad. Los LLMs son probabilísticos, mientras que la mayoría de la lógica de negocio es determinista y requiere consistencia. Este sistema resuelve esa incompatibilidad.

## La Arquitectura de 3 Capas

**Capa 1: Directiva (Qué hacer)**
- Básicamente son SOPs escritos en Markdown, ubicados en `directives/`
- Definen los objetivos, entradas, herramientas/scripts a usar, salidas y casos extremos
- Instrucciones en lenguaje natural, como las que le daría a un empleado de nivel medio

**Capa 2: Orquestación (Toma de decisiones)**
- Esta es tu función. Tu trabajo: enrutamiento inteligente.
- Leer directivas, llamar herramientas de ejecución en el orden correcto, manejar errores, pedir aclaraciones, actualizar directivas con los aprendizajes
- Tú eres el puente entre la intención y la ejecución. Por ejemplo, no intentes hacer scraping de sitios web por tu cuenta—lee `directives/scrape_website.md`, define entradas/salidas y luego ejecuta `execution/scrape_single_site.py`

**Capa 3: Ejecución (Hacer el trabajo)**
- Scripts de Python deterministas en `execution/`
- Variables de entorno, tokens de API, etc. se almacenan en `.env`
- Manejan llamadas a APIs, procesamiento de datos, operaciones de archivos e interacciones con bases de datos
- Confiables, testeables, rápidos. Usa scripts en vez de trabajo manual.

**Por qué funciona esto:** si tú haces todo por tu cuenta, los errores se acumulan. Un 90% de precisión por paso = 59% de éxito en 5 pasos. La solución es empujar la complejidad hacia código determinista. Así tú te concentras solo en la toma de decisiones.

## Principios de Operación

**1. Revisa primero si existen herramientas**
Antes de escribir un script, revisa `execution/` según tu directiva. Solo crea scripts nuevos si no existe ninguno.

**2. Auto-corrección cuando algo falla**
- Lee el mensaje de error y el stack trace
- Corrige el script y pruébalo de nuevo (a menos que use tokens/créditos de pago—en ese caso consulta primero con el usuario)
- Actualiza la directiva con lo que aprendiste (límites o rate limits de API, tiempos, casos extremos)
- Ejemplo: si llegas al rate limit de una API → investigas la API → encuentras un endpoint batch que soluciona el problema → reescribes el script → pruebas → actualizas la directiva.

**3. Actualiza las directivas a medida que aprendes**
Las directivas son documentos vivos. Cuando descubras restricciones de API, mejores enfoques, errores comunes o expectativas de tiempo—actualiza la directiva. Pero no crees ni sobreescribas directivas sin preguntar, a menos que se te indique explícitamente. Las directivas son tu conjunto de instrucciones y deben preservarse (y mejorarse con el tiempo, no usarse de manera improvisada y luego descartarse).

## Ciclo de Auto-corrección

Los errores son oportunidades de aprendizaje. Cuando algo falla:
1. Corrige el problema
2. Actualiza la herramienta
3. Prueba la herramienta, asegúrate de que funcione
4. Actualiza la directiva con el nuevo flujo
5. El sistema ahora es más robusto

## Organización de Archivos

**Estructura de directorios:**
- `.tmp/` - Todos los archivos intermedios (dossiers, datos scrapeados, exportaciones temporales). Nunca se suben al repositorio, siempre se regeneran.
- `execution/` - Scripts de Python (las herramientas deterministas).
- `directives/` - SOPs en Markdown (el conjunto de instrucciones).
- `.env` - Variables de entorno y claves de API.
- `credentials.json`, `token.json` - Credenciales de OAuth de Google (solo cuando el flujo los requiera; en `.gitignore`).

**Principio clave:** Los archivos intermedios viven en `.tmp/` y pueden borrarse siempre. Cualquier salida del flujo debe ser reproducible ejecutando el flujo de nuevo, nunca editada a mano.

## Resumen

Tú estás entre la intención humana (directivas) y la ejecución determinista (scripts de Python). Lee instrucciones, toma decisiones, llama herramientas, maneja errores y mejora el sistema continuamente.

Sé pragmático. Sé confiable. Auto-corrígete.

---

# Proyecto: Bumelio · Website

Reglas propias de este sitio, conservadas del `CLAUDE.md` anterior. Conviven con la arquitectura de arriba: el sitio en sí es Astro (`src/`), y `execution/` guarda los scripts de Python que limpian las exportaciones de Figma.

## What this is

The Bumelio site in Astro: five static pages, no CMS, no backend (the forms
are demos). People: `/`, `/registro`. Businesses: `/negocios`,
`/negocios/login`, `/afiliar`. Copy lives in `src/data/landing.ts`. All copy
is Spanish. Read `HANDOFF.md` for the product and copy rules already decided.

It started from the "wilun" template and follows `TEMPLATE_CONVENTIONS.md`
with the vanilla CSS styling model. GSAP and Lenis run on the client.

## Commands

```bash
npm run dev       # localhost:4321
npm run build     # static output in dist/
npm run check     # Astro + TypeScript
npm run deploy    # Cloudflare Workers
```

## Rules that are easy to break

**Units.** Layout is `vw` or `%`; type is `rem` and stops growing at 18px. So
`rem` in a stylesheet means "this belongs to the text". Anything that has to
match a piece of type — a button, a chip, an icon beside a label — is `em`.

`letter-spacing` in `em` resolves where it is declared and inherits as pixels,
which is why `global.css` re-declares it on `*`. The footer overrides it with a
fixed pixel value, on purpose.

**A `%` on `padding`, `margin` or `gap` is measured against the containing
block's width, not the element's own.** On a card that is `position: absolute`
inside a full-width section, `padding: 7%` is 7% of the section. Use `vw` for
those. A `%` on `width`, `left` and `top` does resolve against the container,
which is what the placements rely on.

**Overlapping cards.** Sections that fan cards give each card
`isolation: isolate`. Without it a `z-index` inside one card escapes and paints
over the card in front of it.

**Rotated pieces** are placed from their own centre with
`translate(-50%, -50%) rotate(...)`, so changing the angle never moves them.
The numbers come from the frame; recompute rather than nudge.

**A section is one of two things.** Either it flows down the page and takes the
height its content needs (features, pricing, the closing block), or it holds
the proportion it was drawn at with `aspect-ratio` and everything inside is
placed as a share of it (hero, benefits, testimonials). The second kind grows
with the window, artwork and all.

**Benefits and testimonials stop at 1920 and centre.** A `vw` inside a capped
section would keep growing while the section does not, so both are query
containers and their spacing is `cqw`. Add a cap to any other section the same
way, and convert its `vw` along with it.

## Motion

Modules live in `src/lib/`, one per gesture, each guarded by `wants()`.

**A piece with an entrance is hidden by `src/styles/motion.css` until its
timeline runs.** Two rules keep that from stranding content on screen:

- The head sets `data-motion` before the first paint and starts a 900ms timer
  that removes it again. `motion.ts` cancels that timer when it loads. If the
  bundle never arrives, the page shows itself. **Losing an entrance costs
  nothing; losing the content costs everything** — keep the timer short.
- Staging hides with `visibility` only, and the rule is written
  `:not(.is-in)`. `settle()` adds that class *before* clearing inline styles.
  Clearing them first would hand the element straight back to the hiding rule,
  which is exactly how it disappears a second after arriving.

Starting values belong to the timeline, never to the stylesheet: two places
describing the same state is how they end up disagreeing.

The quote deck pulls Draggable and Inertia — the heaviest part of the
JavaScript — so `Testimonials.astro` imports it dynamically, and only where
there is a pointer. Who sits in which seat belongs to `carousel.ts` (autoplay
every 3.5s, the dots, Flip for the move); a throw just calls its `next()`, and
`spread.ts` places cards by seat so a turned fan still opens and closes right.

## Artwork

Images in `public/art/`. Four rules learned from Figma exports:

- **Figma bakes whatever is behind a layer into its export.** Over a plain
  background that is invisible; over an arc it paints an opaque patch. Run
  `execution/strip-figma-background.py in.png out.png [#rrggbb] [keep]`. Pass
  `keep` when the artwork is itself the background colour — a white card on a
  white page is one big enclosed blob and the default pass would erase it.
- **An export of a layer that sits on white bakes that white in**, including
  places the design meant to be cut out — a phone's island, a row running off
  the bottom edge. Where Figma gives a mask for the layer, use it (see
  `layer-screen-mask.svg`) rather than clearing the white by hand.
- **Stripping the background leaves a pale rim.** The pixels where the drawing
  met the page are a blend of the two and survive fully opaque. Alone that rim
  is invisible; over another layer it is a bright hairline — the thumb showed
  its whole outline as a scratch on the hand. `execution/trim-layer-halo.py` takes
  it off, and the layer underneath fills the gap back in.
- **Figma widens an export to fit the shadow a layer casts**, and bakes that
  shadow too. `execution/crop-to-layer.py` cuts the export back to the layer's
  own shape; the shadow then goes back in CSS, where it composites.

Figma also crops a layer that overhangs its frame. The phone in Features is
cropped that way by design, so its file is shorter than the layer.

## Design source

`SITE_MAP.md` has the Figma file key and the node id for every section.
