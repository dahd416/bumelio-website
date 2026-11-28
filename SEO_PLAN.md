# Plan de SEO, GEO y visibilidad para agentes · Bumelio

Noviembre 2026. Cubre el sitio en `Website/` (Astro estático, 5 páginas, servido con nginx en Easypanel).

**Objetivo:** que Bumelio aparezca cuando alguien en México busca **dónde le dan beneficios** (personas) o **cómo traer clientes de regreso** (negocios). Eso incluye Google y Bing, y también las respuestas de ChatGPT, Claude, Gemini, Perplexity y los agentes que navegan por el usuario.

**Tres frentes**, del más básico al más nuevo:

1. **SEO técnico:** que los motores puedan rastrear, entender e indexar el sitio sin fricción.
2. **SEO de contenido y local:** que exista una página que responda a cada intención de búsqueda real.
3. **GEO (Generative Engine Optimization) y agentes:** que los LLM puedan citar a Bumelio con datos correctos, y que un agente pueda usar el sitio.

---

## 0. Diagnóstico (estado actual)

| # | Hallazgo | Impacto | Estado |
|---|---|---|---|
| 1 | La imagen para compartir (`og-default.jpg`) era la de la plantilla, en inglés ("Build & growth…") | Alto: cada link compartido en WhatsApp o redes mostraba otra marca | **Resuelto**: nueva imagen con logo y lema (`execution/og/og-default.html` → `public/og-default.jpg`), más `og:image:alt` y `og:locale es_MX` |
| 2 | Sin dominio definitivo: canonical y sitemap apuntan a `bumelio.workers.dev` | Crítico: Google indexaría el dominio equivocado | Código listo (todo sale de `SITE_URL`); **falta**: definir dominio y ponerlo en Easypanel |
| 3 | No existe `robots.txt` | Medio: los bots no encuentran el sitemap ni reglas | **Resuelto**: `/robots.txt` generado en el build, con sitemap y bots de IA |
| 4 | URLs duplicadas: los enlaces internos van a `/registro`, el canonical dice `/registro/` y nginx responde 200 en ambas | Medio: diluye señales y hay dos versiones de cada página | **Resuelto**: `trailingSlash: "always"`, enlaces internos con barra y 301 en nginx |
| 5 | `/negocios/login` está en el sitemap y es indexable | Bajo/medio: una pantalla de acceso no debe salir en Google | **Resuelto**: `noindex` y fuera del sitemap |
| 6 | El H1 del inicio está oculto (`sr-only`) y el titular visible del hero es un H2 | Medio: el titular real ("Hay miles de negocios esperando darte beneficios") no pesa como H1 | **Resuelto**: el titular del hero es el H1 |
| 7 | Sin datos estructurados (JSON-LD) | Alto para GEO: los LLM y Google no tienen hechos verificables (qué es, cuánto cuesta, de quién es) | **Resuelto**: Organization, WebSite, WebApplication, Service, FAQPage, BreadcrumbList y Article |
| 8 | Sin `llms.txt` ni política explícita para bots de IA | Medio | **Resuelto**: `/llms.txt` y `/llms-full.txt` generados desde los datos |
| 9 | Contenido limitado: 2 páginas de valor (personas y negocios); no hay páginas por tipo de beneficio, giro o ciudad | Alto: casi no hay superficie que posicionar | **Resuelto**: 19 páginas nuevas de contenido |
| 10 | Sin aviso de privacidad ni términos publicados, aunque el registro pide celular | Alto, legal (LFPDPPP) y de confianza (E-E-A-T) | Páginas creadas; **falta**: razón social, domicilio y correo en `src/data/content.ts` (`company`). Hasta entonces llevan `noindex` |
| 11 | Redes sociales en el footer sin URL | Bajo; también impide declarar `sameAs` | Pendiente: crear las cuentas; luego, enlaces en el pie y `sameAs` en `src/lib/schema.ts` |
| 12 | Testimonios y fotos ficticios | Riesgo: **no** se pueden marcar como `Review`; las directrices de Google lo penalizan | Regla: no marcarlos |

**Lo que ya está bien:**
- El HTML es estático y completo sin JavaScript, que es lo ideal para bots y LLM que no ejecutan JS.
- `lang="es"`, títulos y descripciones únicos por página, canonical, Open Graph y Twitter Card.
- Sitemap automático.
- Caché larga en `/_astro/`.
- La red de seguridad de animaciones (900 ms) evita que el contenido quede oculto si falla el JS.

---

## 1. Fase 0 · Antes del lanzamiento (1 semana)

Son cambios técnicos y pequeños, y sin ellos lo demás no rinde.

1. **Dominio y `SITE_URL`.** Definir el dominio (ideal `bumelio.mx` o `bumelio.com.mx`) y ponerlo como build arg en Easypanel. Redirigir con 301 cualquier otro host (www/no-www, `workers.dev`) al principal.
2. **Una sola URL por página.**
   - Elegir con barra final (`/registro/`), que es lo que Astro ya genera.
   - En `nginx.conf`, redirigir con 301 `/registro` → `/registro/`.
   - Cambiar los `href` internos de `landing.ts` para que lleven la barra.
3. **`public/robots.txt`:**
   ```
   User-agent: *
   Allow: /
   Disallow: /negocios/login/

   Sitemap: https://<dominio>/sitemap-index.xml
   ```
4. **Excluir `/negocios/login/`:** `noindex` en la página y `filter` en `@astrojs/sitemap`.
5. **H1 real en el inicio.**
   - El titular del hero pasa a ser `<h1>`.
   - Se quita el H1 oculto.
   - El título SEO sigue en `<title>`.
6. **Títulos y descripciones con intención de búsqueda** (máx. ~60 y ~155 caracteres):

   | Página | `<title>` propuesto | Descripción (idea) |
   |---|---|---|
   | `/` | Bumelio · Cashback y descuentos en negocios de tu colonia | Gratis, solo con tu celular: cashback, descuentos, sellos y productos gratis en cafés, taquerías, barberías y más. |
   | `/negocios/` | Programa de lealtad para tu negocio · Bumelio | Trae clientes de regreso con cashback, sellos y descuentos sin cambiar tu caja. Primer mes gratis, luego $99 MXN + IVA. |
   | `/afiliar/` | Afilia tu negocio en 3 minutos · Bumelio | (la actual tiene 50 caracteres: ampliarla con beneficio + precio) |
   | `/registro/` | Crea tu cuenta gratis · Bumelio | (bien; sumar "en menos de 1 minuto") |

7. **Aviso de privacidad y términos** (`/privacidad/`, `/terminos/`), enlazados en el footer y en los formularios. Es obligatorio en México y cuenta como señal de confianza.
8. **Página 404 propia** (`src/pages/404.astro`) con enlaces a inicio y negocios, más `error_page 404 /404.html;` en nginx.
9. **Cabeceras en nginx:** HSTS (cuando haya HTTPS), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
10. **Search Console y Bing Webmaster Tools:** verificar el dominio y enviar el sitemap. Bing importa doble porque alimenta las búsquedas de ChatGPT y Copilot.

---

## 2. Datos estructurados (JSON-LD)

Van en `BaseLayout.astro` (globales) y en cada página (específicos). Los datos salen de `landing.ts` para que nunca contradigan el texto visible.

**Globales (todas las páginas):**
- `Organization`: `name`, `url`, `logo` (`/art/logo/isotipo-lima.svg` más un PNG de 512 px), `slogan: "Salir tiene sus beneficios"`, `areaServed: MX`, `sameAs` (redes reales, LinkedIn, Wikidata cuando exista) y `contactPoint`.
- `WebSite`: `name`, `url`, `inLanguage: es-MX`.

**Por página:**
- `/`: `WebApplication` (o `MobileApplication` cuando haya app en tiendas) con `applicationCategory: "LifestyleApplication"` y dos `Offer`: Gratis ($0) y Pro (con su precio).
- `/negocios/`:
  - `Service` ("Programa de lealtad para negocios") con `Offer` y `UnitPriceSpecification` de 99 MXN mensuales por sucursal, más IVA.
  - `FAQPage` con las 8 preguntas que ya están en `landing.ts`. Google hoy casi no muestra el resultado enriquecido de FAQ, pero Bing y los LLM sí leen esta estructura, y es la forma más barata de darles respuestas literales.
- Todas menos el inicio: `BreadcrumbList`.

**Prohibido:**
- `Review` o `AggregateRating` con los testimonios actuales, porque son ilustrativos.
- `LocalBusiness` con negocios de ejemplo.

Validar con Rich Results Test y validator.schema.org.

---

## 3. Contenido y arquitectura (SEO clásico)

Hoy el sitio tiene dos páginas que posicionar. El crecimiento orgánico viene de páginas que responden búsquedas concretas.

### 3.1 Intenciones de búsqueda objetivo (México, español)

| Audiencia | Intención | Ejemplos de consulta | Página |
|---|---|---|---|
| Personas | Ahorrar y obtener beneficios | "app de cashback México", "descuentos en restaurantes cerca de mí", "app de recompensas" | `/` y `/beneficios/<tipo>/` |
| Personas | Entender el producto | "qué es Bumelio", "cómo funciona Bumelio", "Bumelio es confiable" | `/como-funciona/`, `/preguntas-frecuentes/` |
| Negocios | Retener clientes | "programa de lealtad para negocios", "tarjeta de sellos digital", "cómo hacer que mis clientes regresen" | `/negocios/` y guías |
| Negocios | Por giro | "programa de lealtad para cafetería / barbería / taquería" | `/negocios/<giro>/` |
| Negocios | Comparar o decidir | "alternativas a tarjeta de sellos de papel", "cuánto cuesta un programa de lealtad" | Guías y comparativas |
| Local | Cerca de mí | "beneficios en negocios de <colonia/ciudad>" | `/ciudades/<ciudad>/` (**solo con negocios reales afiliados**) |

Investigar volumen real con Google Keyword Planner y GSC una vez indexado; las consultas de arriba son hipótesis por validar.

### 3.2 Páginas nuevas, en orden

1. `/como-funciona/`: los pasos (registro → código → beneficio). Usa el demo que ya existe.
2. `/beneficios/cashback/`, `/descuentos/`, `/sellos/`, `/primera-visita/`, `/productos-gratis/`: qué es cada tipo, ejemplo con cifras y para qué negocio sirve. Sirven a la vez a personas y a negocios.
3. `/negocios/<giro>/` para 5 o 6 giros (cafeterías, barberías, taquerías y restaurantes, spas, ferreterías, papelerías). Cada una con la promoción recomendada y una cifra de ejemplo. Nada de plantillas repetidas: cada página necesita contenido propio.
4. `/preguntas-frecuentes/` para personas (las de negocios ya están en `/negocios/`).
5. `/acerca/`: quién está detrás, misión, ciudad, contacto real. Es clave para E-E-A-T y para que los LLM tengan una fuente sobre la empresa.
6. `/guias/`: 1 o 2 artículos al mes para dueños de negocio, por ejemplo "Cómo armar un programa de lealtad que sí funcione", "Cashback vs. descuento: qué conviene a tu negocio" o "Cuánto cuesta conseguir un cliente nuevo vs. retenerlo".
7. **SEO local programático** (`/ciudades/<ciudad>/` y fichas de negocio): solo cuando haya inventario real. Páginas vacías o con negocios inventados se consideran contenido de poco valor y se penalizan.

### 3.3 Reglas de contenido

- Un H1 por página, con la consulta principal en lenguaje natural.
- La primera oración responde la pregunta: "Bumelio es una app gratuita que te da cashback, descuentos… en negocios de tu colonia".
- Cifras concretas y consistentes en todo el sitio: precio, tiempos ("menos de 1 minuto", "3 minutos"), tipos de beneficio.
- Enlaces internos con texto descriptivo ("programa de lealtad para cafeterías", no "clic aquí").
- `alt` descriptivo en imágenes con contenido. Hoy 48 de 54 imágenes del inicio tienen `alt=""`: está bien en las decorativas, pero las capturas de la app y los logos de negocios deben describirse.
- Reemplazar las fotos generadas con IA por fotos reales antes de invertir en imagen SEO (Google Imágenes y Discover).

---

## 4. SEO local y de marca

- **Google Business Profile** de Bumelio, si hay oficina o zona de servicio, con categoría, web y publicaciones.
- **Ecosistema de afiliados:** cada negocio afiliado puede enlazar a Bumelio con un sello "Aquí hay beneficios" en su web o perfil de Google. Son enlaces locales, relevantes y legítimos.
- **Consistencia de entidad:** mismo nombre, descripción corta, logo y URL en LinkedIn, Instagram, Facebook, TikTok, Crunchbase y directorios de startups mexicanas. Esa consistencia es lo que un LLM usa para "saber" qué es Bumelio.
- **Wikidata:** crear el elemento cuando haya cobertura de prensa que lo respalde, y enlazarlo en `sameAs`.
- **Relaciones públicas digitales:** notas en medios de emprendimiento y negocio en México (Expansión, Forbes México, El Financiero, blogs de pymes). Las menciones en fuentes de autoridad son lo que más mueve tanto el SEO como las respuestas de los LLM.

---

## 5. GEO: visibilidad en LLM y buscadores generativos

Los asistentes responden con lo que encuentran rastreando la web en vivo (ChatGPT Search, Perplexity, Claude con búsqueda, AI Overviews de Google) o con lo que aprendieron en el entrenamiento. Para ambos casos:

### 5.1 Acceso de bots (`robots.txt`)

Decisión recomendada: **permitir los bots de búsqueda y de usuario** (traen tráfico y citas) y decidir aparte los de entrenamiento. Para una marca nueva conviene permitirlos también, porque así el modelo "conoce" Bumelio.

```
# Búsqueda y acciones del usuario: permitir
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /

# Entrenamiento: permitir (marca nueva: conviene estar en los modelos)
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /
```

Revisar en Easypanel que ningún firewall o WAF bloquee estos user-agents.

### 5.2 `llms.txt`

Crear `public/llms.txt` (formato llmstxt.org): un resumen en Markdown de qué es Bumelio, para quién, precios y enlaces a las páginas clave con una línea de descripción cada una. Opcionalmente, `llms-full.txt` con el texto completo de las páginas principales.

Se puede generar en el build desde `landing.ts`, como un endpoint de Astro (`src/pages/llms.txt.ts`), para que nunca se desactualice.

### 5.3 Contenido citable

- **Hoja de datos** (en `/acerca/` o `/prensa/`): qué es, año, ciudad, modelo de negocio, precio, tipos de beneficio, contacto. Escrita en frases cortas y declarativas, fáciles de citar.
- **Bloques de pregunta y respuesta** en cada página (ya existen en negocios; replicarlos para personas).
- **Datos propios:** publicar cifras agregadas cuando haya uso real ("los negocios afiliados reciben X % más visitas repetidas"). Las estadísticas originales son lo que más citan los motores generativos.
- **Comparativas honestas:** "Bumelio vs. tarjeta de sellos de papel", "vs. programas de puntos de cadenas". Los LLM responden mucho a consultas de tipo "alternativas a…".

### 5.4 Medición GEO

- Un conjunto fijo de 20 a 30 consultas ("mejores apps de cashback en México", "programa de lealtad barato para mi cafetería", "qué es Bumelio"…), corrido una vez al mes en ChatGPT, Claude, Gemini, Perplexity y Copilot. Registrar si Bumelio aparece, si los datos son correctos y qué fuentes citan.
- Tráfico de referencia desde `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com` y `copilot.microsoft.com` en la analítica.
- Visitas de bots de IA en los logs de nginx (por user-agent).

---

## 6. Preparación para agentes

Los agentes (navegadores autónomos, asistentes que "lo hacen por ti") usan el sitio como lo haría una persona con lector de pantalla. Lo que ayuda:

- **HTML semántico y accesible:** formularios con `<label>` reales, botones que son `<button>`, campos con `autocomplete` correcto (`tel`, `email`, `organization`, `postal-code`). Revisar registro y afiliación.
- **URLs estables y directas** para cada acción (`/registro/`, `/afiliar/`). Nada que dependa de estado en JavaScript para llegar ahí.
- **Sin muros innecesarios:** el contenido informativo no debe estar detrás de modales, cookies obligatorias ni captchas.
- **Precio y condiciones en texto**, no solo dentro de imágenes.
- **Más adelante**, cuando exista producto real: un API pública o un servidor MCP para consultar negocios y beneficios cercanos ("¿dónde me dan cashback cerca de aquí?"). No hace falta antes de tener inventario.

---

## 7. Rendimiento (Core Web Vitals)

El sitio pesa 4 MB en `dist` (700 KB de JS/CSS/fuentes). Antes del lanzamiento:

- Medir con PageSpeed Insights en móvil. Objetivo: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- `preload` de la fuente display (Momo) y de la imagen LCP del hero.
- Revisar `motion.js` (GSAP y Lenis). Cargar diferido lo que no sea del primer viewport, como ya se hace con el carrusel.
- Imágenes en AVIF/WebP con `width` y `height`; `loading="lazy"` debajo del pliegue.
- `gzip` ya está activo en nginx; agregar `brotli` si la imagen de nginx lo permite.

---

## 8. Medición y herramientas

| Herramienta | Para qué |
|---|---|
| Google Search Console | Indexación, consultas, CTR, errores |
| Bing Webmaster Tools + IndexNow | Indexación en Bing (alimenta ChatGPT y Copilot) y aviso inmediato de cambios |
| Analítica respetuosa (Plausible o Umami, autoalojable en Easypanel) | Tráfico, conversiones (registro y afiliación), referencias de IA |
| Logs de nginx | Rastreo de Googlebot, Bingbot y bots de IA |
| Rich Results Test / validator.schema.org | Validar JSON-LD |
| PageSpeed Insights / CrUX | Core Web Vitals reales |

**KPIs:**
- **Técnico:** 100 % de páginas válidas indexadas.
- **Rendimiento:** CWV en verde.
- **SEO:** impresiones y clics orgánicos, registros orgánicos y afiliaciones orgánicas.
- **GEO:** porcentaje de consultas de prueba donde aparece Bumelio, exactitud de los datos citados y visitas desde asistentes de IA.

---

## 9. Hoja de ruta

| Fase | Cuándo | Entregables |
|---|---|---|
| **0 · Base técnica** | Semana 1, antes de lanzar | Dominio y `SITE_URL`, 301 y barra final, `robots.txt`, `noindex` en login, H1, títulos y descripciones, privacidad y términos, 404, cabeceras, GSC y Bing |
| **1 · Entidad y GEO** | Mes 1 | JSON-LD (Organization, WebSite, WebApplication, Service, FAQPage, BreadcrumbList), `llms.txt`, `/acerca/` con hoja de datos, redes reales y `sameAs`, analítica, primera medición GEO |
| **2 · Contenido** | Meses 2 y 3 | `/como-funciona/`, 5 páginas de tipos de beneficio, 5 o 6 páginas por giro, FAQ de personas, 2 guías al mes, optimización de CWV |
| **3 · Autoridad y local** | Mes 3 en adelante | Relaciones públicas, sello para afiliados, Google Business Profile, Wikidata, páginas por ciudad con negocios reales, datos propios publicados, revisión mensual de KPIs y GEO |

---

## Estado de la implementación (27 de noviembre de 2026)

### Hecho en el código

**Base técnica**
- Una URL por página: `trailingSlash: "always"`, enlaces internos con barra y 301 en `nginx.conf` (`absolute_redirect off`, para que funcione detrás del proxy de Easypanel).
- `/robots.txt` (`src/pages/robots.txt.ts`): permite todo menos el login, con un bloque para los bots de búsqueda de IA y otro para los de entrenamiento, y la ruta del sitemap.
- Sitemap sin login, 404 ni páginas `noindex` (`astro.config.mjs`).
- Página 404 propia y `error_page` en nginx.
- Cabeceras HSTS, `nosniff` y `Referrer-Policy`.
- `lang="es-MX"` y `theme-color`.
- Preload de la fuente de los titulares (la del texto más grande en pantalla).
- El H1 del inicio es el titular visible.
- Títulos y descripciones con intención de búsqueda en las cinco páginas originales.

**Datos estructurados** (`src/lib/schema.ts`)
- En todo el sitio: Organization con logo PNG de 512 px (`public/logo-512.png`) y WebSite.
- Por página:
  - Inicio: WebApplication con sus ofertas Gratis y Pro.
  - `/negocios/`: Service con precio por sucursal y FAQPage con las 8 preguntas.
  - Páginas de contenido: BreadcrumbList, y FAQPage donde hay preguntas.
  - Guías: Article.

**GEO**
- `/llms.txt` y `/llms-full.txt`, generados desde los datos (`src/lib/llms.ts`).
- `<link rel="alternate">` hacia `llms.txt`.
- Hoja de datos en `/acerca/`.

**Contenido**
- 19 páginas, que salen de `src/data/content.ts` con una sola plantilla (`src/layouts/ContentPage.astro`):
  - `/como-funciona/`, `/beneficios/` y 5 tipos de beneficio.
  - 6 giros en `/negocios/<giro>/`.
  - `/preguntas-frecuentes/`, `/acerca/`, `/guias/` y 2 guías.
  - `/privacidad/` y `/terminos/`.
- Enlaces cruzados entre giros y entre beneficios.
- Columna "Aprende" y enlaces legales en el pie.

**Agentes y formularios**
- `aria-label` en el formulario del hero de negocios.
- `autocomplete` de tarjeta en los formularios de pago (que son de demostración).
- Enlaces a los términos y al aviso de privacidad en las casillas de aceptación.

**Imagen para compartir**
- `public/og-default.jpg`. Su fuente está en `execution/og/og-default.html`; se regenera con `python3 execution/render-og.py`.

**Para agregar contenido:** escribe una entrada nueva en `src/data/content.ts`. La página, su JSON-LD, el sitemap y `llms.txt` se generan solos.

### Lo que queda en tus manos

El código no puede hacer esto:

1. **Dominio**:
   - Definirlo y ponerlo como build arg `SITE_URL` en Easypanel.
   - Configurar en Easypanel la redirección de `www` y otros dominios al principal.
2. **Datos legales**:
   - Llenar `company` en `src/data/content.ts`. Así las páginas legales quitan el `noindex` y entran al sitemap.
   - Que un abogado revise los textos legales: el borrador sigue la LFPDPPP, pero no sustituye una revisión.
3. **Redes sociales**: crear las cuentas, enlazarlas en el pie (`landing.ts` → `footer.social`) y en `sameAs` (`src/lib/schema.ts`).
4. **Search Console y Bing Webmaster Tools**: verificar el dominio, enviar `sitemap-index.xml` y activar IndexNow en Bing.
5. **Analítica**: Plausible o Umami (se pueden autoalojar en Easypanel). Medir registros, afiliaciones y referencias desde asistentes de IA.
6. **Medición GEO mensual** con el conjunto de consultas de la sección 5.4.
7. **Rendimiento**: medir con PageSpeed Insights ya publicado. Con esos datos se decide qué diferir del JS de animaciones.
8. **Autoridad y local** (Fase 3):
   - Relaciones públicas y sello para negocios afiliados.
   - Google Business Profile y Wikidata.
   - Páginas por ciudad cuando haya negocios reales.
   - Fotos reales en lugar de las generadas con IA.
