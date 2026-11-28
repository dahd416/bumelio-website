# Site Map

> **This is the Figma source of the original "wilun" template**, not a design
> of Bumelio. It still explains where the people landing's layout, sizes and
> placements come from. Bumelio's own pages (`/negocios`, `/registro`,
> `/afiliar`) and its brand were built after it and have no node here. The
> current fonts and colours live in `src/styles/tokens.css`; the type and
> palette sections below describe the template as drawn.

Figma source for every section.

- **File key** — `sfAtuQZefeOcMdAO9w7xGX` ("Landing Pages - Q3 2026")
- **Frame** — `1:2077`, 1440 × 6077

The file holds a whole batch of unrelated explorations on one page. Go by the
node ids below, not by layer names.

## Sections

| # | Section | Node | Height | Component |
|---|---|---|---|---|
| 1 | Hero | `1:2078` | 1437 | `Hero.astro` |
| 2 | Benefits | `1:2195` | 890 | `Benefits.astro` |
| 3 | Features | `1:2343` | 1159 | `Features.astro` |
| 4 | Pricing | `1:2760` | 620 | `Pricing.astro` |
| 5 | Testimonials | `1:2812` | 1053 | `Testimonials.astro` |
| 6 | Cta + footer | `1:2844` | 918 | `Statement.astro`, `Footer.astro` |

## Pieces worth their own node

| Node | Piece | Used in |
|---|---|---|
| `1:2080` | Panel with the nav notch (boolean subtract) | Hero |
| `1:2085` | Background arcs | Hero, Features |
| `1:2097` | Title block | Hero |
| `1:2127` | Hand and phone | Hero |
| `1:2136` | Artc Bank card | Hero |
| `1:2166` | Expenses chart card | Hero |
| `1:2200` `1:2238` `1:2292` | The three fanned cards | Benefits |
| `1:2351` | Card grid | Features |
| `1:2764` | The three plans | Pricing |
| `1:2813` `1:2822` `1:2835` | The three quotes | Testimonials |
| `1:2857` | Footer | Footer |

## Type scale

Two families. **Boldonse** Regular 400 for every heading — it ships one weight
only. **Inter** for everything else, Regular through Semi Bold.

| Size | Family | Where |
|---|---|---|
| 52 | Boldonse | Hero and section titles |
| 48 | Boldonse | Closing title |
| 40 | Boldonse | Pricing title, prices |
| 32 | Boldonse | Benefits card titles |
| 28 | Boldonse | Features card titles |
| 28 | Inter Semi Bold | Pricing lead, quotes |
| 24 | Inter | Footer tagline |
| 20 | Inter Medium | `/month`, names |
| 18 | Inter | Body copy |
| 16 | Inter Medium | Buttons, footer column headings |
| 14 | Inter | Eyebrows, footer links |

Tracking is `-0.04em` on every Boldonse size and on the 14 and 28 Inter sizes,
`-0.03em` on 18 and 20, `-0.02em` on buttons. The footer is the one place the
design uses a fixed offset instead: `-0.42px` at every size.

## Palette

Ink `#131313`, secondary `rgba(19,19,19,.7)`. Accents: blue `#0054f9`, orange
`#fd5b1a`, purple `#ae7fd8`, yellow `#ffd70d`, sky `#04a6eb`. The word
"scalable" carries `#ff7a22 → #e24bbd → #0b4be2`.

Six card tints: `#ffe9de` `#feddcc` `#ebf3fe` `#d9e8fd` `#f8edfe` `#fffcd0`.

Figma carries almost no variables — `spacing/0,1,2` and two text colours. Every
token below that is derived from raw values in the frame.
