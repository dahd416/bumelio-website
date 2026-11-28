# Bumelio · Traspaso del proyecto

Landing de **Bumelio** (red de beneficios y lealtad en México). Dos públicos:
personas (`/`, `/registro`) y negocios (`/negocios`, `/negocios/login`, `/afiliar`).
Lema: **"Salir tiene sus beneficios."** Todo el copy está en español.

> El proyecto nació de una plantilla llamada "wilun". Ya se renombró a
> `bumelio`; `SITE_MAP.md` sigue apuntando al Figma de esa plantilla.

## Cómo correrlo

Requiere **Node 22.12 o más nuevo**.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # Astro + TypeScript (debe dar 0 errores y 0 warnings)
npm run build     # sitio estático en dist/
npm run deploy    # Cloudflare Workers (wrangler; hay que iniciar sesión en Cloudflare)
```

## Páginas

| Ruta | Archivo | Qué es |
|---|---|---|
| `/` | `src/pages/index.astro` | Landing para usuarios (Gratis / Pro $99 MXN al mes) |
| `/registro` | `src/pages/registro.astro` | Alta de usuario (demo) |
| `/negocios` | `src/pages/negocios.astro` | Landing de afiliados (la más trabajada) |
| `/negocios/login` | `src/pages/negocios/login.astro` | Inicio de sesión de negocios (demo) |
| `/afiliar` | `src/pages/afiliar.astro` | Onboarding de negocios en 6 pasos (demo) |

## Dónde vive cada cosa

- **Copy:** `src/data/landing.ts`. Casi nada está escrito en los componentes.
  `biz` = landing de negocios, `bizAuth` = login y onboarding (su panel lateral
  toma el copy de `biz`).
- **Estilos:** `src/styles/tokens.css` (colores, espacios, radios) y
  `src/styles/sections/*.css`. La landing de negocios es `negocios.css`
  (archivo grande, ordenado por secciones; las rondas recientes están al final).
- **Movimiento:** `src/lib/*.ts` (GSAP + ScrollTrigger + Lenis). Todo pasa por
  `wants()` en `motion.ts`: con "reducir movimiento" la página se ve completa y
  sin animación. Para `/negocios` ver `negocios-hero.ts` y `negocios-sections.ts`.
- **Componentes reutilizables:** `Benefits.astro` (las 5 tarjetas, usadas en
  usuarios y en negocios), `BrandMoment.astro` (logo/isotipo con poses),
  `BizSide.astro` (panel lateral de login y onboarding), `TalkDialog.astro`
  ("Hablar con alguien").
- **Imágenes:** `public/art/` (logos en `art/logo/`, retratos en `art/people/`,
  negocios en `art/biz/`).
- Reglas del código (unidades, motion, arte): `CLAUDE.md`. Convenciones de la
  plantilla: `TEMPLATE_CONVENTIONS.md`, `CUSTOMIZE.md`, `SITE_MAP.md`.

## Reglas de producto y de copy ya decididas

- Usuarios: **Gratis** o **Pro $99 MXN/mes**.
- Negocios: **$99 MXN + IVA por sucursal**, un solo plan, **primer mes gratis** y
  cancelación gratis. El precio siempre se escribe "$99 MXN".
- CTA único de negocios: **"Afíliate gratis"** (hay un botón flotante que se
  oculta cuando ya hay otro CTA a la vista).
- Privacidad: nunca decir que un cliente "se va a otro" negocio ni que se
  comparten datos entre negocios.
- Cada idea se dice **una sola vez**; no poner dos secciones blancas pegadas;
  sin colores fuertes en la sección de caja; diseñar y probar primero en móvil
  (390px).
- La IA de negocios se llama **Bummy** y usa el isotipo.

## Qué es demo y qué falta

- **No hay backend.** Registro, login, onboarding y "Hablar con alguien" no
  envían nada (dicen "Demostración"). El formulario del hero guarda lo escrito en
  `sessionStorage` y lo precarga en `/afiliar`.
- **Cifras de ejemplo** en Conócelos (campañas, "Quién regresa", Bummy +$1,860),
  en testimonios ("Textos de ejemplo") y en las escenas del hero.
- **Retratos generados con IA, provisionales** (`public/art/people/`, `art/biz/`):
  reemplazar por fotos reales o con permiso.
- `biz.talk.whatsapp` (en `landing.ts`) está **vacío**: con un número, el botón
  "Hablar con alguien" abre WhatsApp directo.
- Faltan **páginas legales** (Términos, Aviso de privacidad) y el enlace real.
- Probar en **dispositivos reales**; las pruebas hechas fueron en Chrome headless
  sin GPU. Pendiente confirmar que el scroll se sienta fluido (se acortó Lenis a
  0.8 s y se pausan las animaciones infinitas fuera de pantalla).
- Despliegue: `wrangler.jsonc` apunta a `./dist` con el nombre `bumelio`; falta
  decidir cuenta y dominio. Mientras tanto `astro.config.mjs` usa
  `https://bumelio.workers.dev` como marcador: compilar producción con
  `SITE_URL=https://<dominio> npm run build`.

## Pruebas rápidas antes de entregar cambios

1. `npm run check` → 0 errores, 0 warnings.
2. `npm run build`.
3. Revisar `/negocios` en 390px y 1440px: que `document.documentElement.scrollWidth`
   sea igual al ancho de la ventana (sin scroll horizontal).
4. Recorrer `/afiliar` hasta "Negocio activo".
