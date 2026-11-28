# Bumelio

The Bumelio site, built with Astro: a benefits and loyalty network in Mexico.
Five static pages, no CMS, no backend. People get `/` and `/registro`;
businesses get `/negocios`, `/negocios/login` and `/afiliar`. See `HANDOFF.md`
for what each page is and what is still demo.

Started from the "wilun" template; the layout rules below come from it.

## Requirements

Node 22.12 or newer.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Serve at http://localhost:4321 |
| `npm run build` | Static output in `dist/` |
| `npm run preview` | Serve the build |
| `npm run check` | Astro and TypeScript |
| `npm run deploy` | Publish to Cloudflare Workers |

## Structure

```
public/art/        every image and icon
src/
  components/      one per section, plus the shared atoms
  lib/             one module per gesture
  data/landing.ts  all the copy and links
  layouts/         the page shell and its meta tags
  styles/
    tokens.css     colour, type, spacing, radii
    global.css     the fluid root and the reset
    atoms.css      the shared pieces
    sections/      one stylesheet per section
```

## How it is put together

**Type.** Headings are Momo Trust Display, everything else is Inter —
both from `@fontsource`, loaded in
`BaseLayout.astro`. Tracking is `-0.03em` on display and body copy and
`-0.02em` on buttons; the footer uses a fixed `-0.42px` instead.

**Scale.** The page is drawn at 1440px wide and grows from there. Layout — the
frame, gaps, radii, card widths, artwork — is a share of the window (`vw`) or
of its own container (`%`), so a section always fills the width and everything
inside it keeps the proportion it was drawn at.

Type is the one thing that stops: the root is
`clamp(14px, calc(10px + 0.4167vw), 18px)`, which is 16px at 1440 and 18px from
1920 up. A wide monitor gets a fuller page rather than a bigger poster.
Tracking stays in `em` because it has to grow with the text it belongs to, and
anything that has to match a piece of type — a button, a chip — is sized in
`em` too.

**Motion.** GSAP (with ScrollTrigger) and Lenis for smooth scroll, both from
npm. Each gesture is its own module in `src/lib/`; the opening runs on load and
everything after it is tied to the scroll.

Motion is an addition, never a requirement. Without scripts, or with reduced
motion asked for, the page renders finished. The heaviest piece — dragging the
quotes — is fetched only where there is a pointer to drag with, which is 61 KB
a touch device never downloads.

**Artwork.** Every illustration is a file in `public/art/`. The arcs and the
spline behind the cards are one shape each, drawn inline and recoloured by
whatever contains them.

## Licences

- **Momo Trust Display** and **Inter** — SIL Open
  Font Licence 1.1, redistributable.
- Portraits in `public/art/people/` and `art/biz/` are AI-generated
  placeholders; replace them before launch.

## Deploy

`wrangler.jsonc` publishes the contents of `dist/` as a Cloudflare Worker named
`bumelio`. There is no CI yet: `npm run deploy` is run by hand. Build with
`SITE_URL` set to the real domain so the sitemap and canonical links are right.

### Docker (Easypanel)

The `Dockerfile` builds the site with Node 22 and serves `dist/` with nginx on
port 80 (`nginx.conf`: clean URLs, gzip, a year of cache on `/_astro/`). In
Easypanel, create an App from this repository with the Dockerfile build, set
the build argument `SITE_URL` to the real domain and point the domain at port
80. To try it locally:

```bash
docker build -t bumelio-website --build-arg SITE_URL=https://example.com .
docker run --rm -p 8080:80 bumelio-website
```
