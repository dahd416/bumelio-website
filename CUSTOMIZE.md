# Customising Bumelio

Everything you are likely to change lives in two files.

## The words and the links

`src/data/landing.ts` holds every string on the site — almost nothing is
written into a component. The people landing has one block per section
(`hero`, `demo`, `benefits`, `features`, `signs`, `pricing`, `testimonials`,
`closing`, `footer`), `signup` is `/registro`, `biz` is `/negocios` and
`bizAuth` is `/negocios/login` and `/afiliar`.

A heading is a list of segments so a word can carry its own colour:

```ts
title: [
  { text: "Salir tiene sus" },
  { text: "beneficios", tone: "lime" },
]
```

Tones are `violet` (the brand), `lime` and the legacy `blue`, which now also
renders violet. The template's orange, purple, yellow and sky are gone: they
are not part of the brand. Leave the tone off and the
segment takes the ink colour. Nesting a list inside a list breaks the heading
where you put the break instead of letting it wrap:

```ts
title: [[{ text: "Build & growth" }], [{ text: "with scalable tools" }]]
```

## Colour and type

`src/styles/tokens.css` is the single source: the brand is `--c-violet`,
`--c-lime` and `--c-forest`, and the card tints are the `--t-*` values.

The faces are `--font-display` (Momo Trust Display) and `--font-body` (Inter).
The wordmark is always the logo file, never set in type. If you swap the display face, check
that headings stay set the way CSS expects, and add `font-weight` where a
family with more weights needs it.

## Sizes and spacing

Also in `tokens.css`. `--pad-x` and `--pad-y` frame every section and the
`--s-*` scale is the spacing between elements. All of them are in `vw`, so the
layout keeps its proportions at any width; the comment on each one gives the
size it has at 1440.

Sections either flow down the page and take the height their content needs, or
hold the proportion they were drawn at with `aspect-ratio` — the three that
carry a placed composition (hero, benefits, testimonials) do the second, so the
artwork grows with the window.

Benefits and testimonials stop at 1920 and centre, because past that the cards
outgrow the text they carry. They are query containers, so their spacing is in
`cqw` and follows the section rather than the window. Change the ceiling in
`max-width` on the section; the hero has none.

## Artwork

Images live in `public/art/` and are referenced by name from the components.
Every placement is a share of the box it sits in, so replacing a file with one
of the same proportions needs no other change. A different shape means updating
the `left` / `top` / `width` / `height` percentages next to it.

Two pieces are drawn in code rather than loaded: `Arc.astro` and `Blob.astro`.
They take their colour from the `color` of whatever contains them.

## Meta tags and sharing

`src/layouts/BaseLayout.astro` reads the title and description from `site` in
`src/data/landing.ts`. Replace `public/og-default.jpg` (1200 × 630) and
`public/favicon.svg` with your own.

Set `SITE_URL` when building so the sitemap and the canonical links point at
your domain:

```bash
SITE_URL=https://example.com npm run build
```

## Forms

The buttons are links. Point them at your own form, or wire the two
`Get started` calls to a provider of your choice.

## Motion

Each gesture is its own module in `src/lib/`, and the numbers worth changing
sit at the top of the file:

| File | What it drives |
|---|---|
| `hero-intro.ts` | The opening. The timeline positions are seconds from load |
| `reveal.ts` | Entrances on scroll: `reveal-rise`, `reveal-build`, `reveal-draw` |
| `fan.ts` | The benefit cards dealing under the pointer — `SPREAD`, `LIFT` |
| `deck.ts` | Throwing a quote to the back — `THROW`, `DEAL` |
| `counter.ts` | Prices counting up |

The button is CSS, not a module: on hover its badge floods the whole pill and
the arrow travels to the far end, while a badge on its own turns to point the
way. The timings live next to `.button` in `src/styles/atoms.css`.

To give a block an entrance, add `reveal-rise` to it. To take one away, remove
the class — nothing else refers to it.

To drop motion entirely: delete the `<script>` blocks from
`src/layouts/BaseLayout.astro` and the section components, and remove the
inline script in the head that sets `data-motion`. The page renders finished
without them, and `npm uninstall gsap` then takes 128 KB off the build.
