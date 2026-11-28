import { gsap, ScrollTrigger, wants } from "./motion";

const LIFT = 0.05; // share of the section a quote waits below the middle seat
const LEAD = 0.4; // share of a quote's travel before the next one sets off
const HOLD = 0.3; // travel-lengths the open fan is held before the stage lets go
const SMALL = 0.9; // how large a quote is while it is still stacked
const PIVOT = 1.75; // the hand, in section heights below its top edge

type Seat = {
  ax: number;
  ay: number;
  px: number;
  py: number;
  turn: number;
  restX: number;
  restY: number;
  fixX: number;
  fixY: number;
  lift: number;
};

/** Turns a point about another, in the page's own coordinates. */
const spin = (x: number, y: number, px: number, py: number, deg: number) => {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const dx = x - px;
  const dy = y - py;
  return { x: px + dx * c - dy * s, y: py + dx * s + dy * c };
};

/** Opens a little past the angle it settles on, the way a hand of cards does. */
const open = gsap.parseEase("back.out(1.2)");

type Deck = { enable: () => void; disable: () => void } | undefined;

// The held stage is a wide-page gesture: narrower than the page was drawn the
// section is laid out one piece under another and there is nothing to hold.
const WIDE = "(min-width: 1024px)";

/**
 * The quotes are held like a hand of cards and fanned open while the section
 * is held still. All three start squared up on the middle seat, and each turns
 * about one shared point well below them — the hand — so they sweep out rather
 * than slide out, the two behind first and the one facing the reader last.
 * They open a shade past their angle and square back onto it.
 *
 * One point cannot land all three exactly where the design puts them, so what
 * the turn misses by is carried alongside it and is spent by the time the card
 * arrives: the sweep is the gesture, the seat is the truth.
 *
 * The seats are read from layout, which a transform does not touch, so a card
 * already on its way still reads the seat it is heading for. Only the distance
 * between seats is written in pixels; the half-size shift that centres a card
 * on its place is written as a percentage alongside it.
 */
export function startSpread(track: HTMLElement, deck?: Deck) {
  if (!wants()) return;

  gsap.matchMedia().add(WIDE, () => {
    const section = track.querySelector<HTMLElement>(".section_testimonials");
    const cards = gsap.utils.toArray<HTMLElement>(track.querySelectorAll(".testimonials_card"));
    if (!section || !cards.some((card) => card.dataset.quote === "center") || cards.length < 2) return;

    // Seats, not cards: the carousel moves the quotes between them, and a card
    // that has come round to another seat has to open onto that one.
    const names = cards.map((card) => card.dataset.quote!);
    const holder = (name: string) => cards.find((card) => card.dataset.quote === name)!;
    const turns = names.map((name) => gsap.getProperty(holder(name), "rotation") as number);
    const seats: Seat[] = [];

    const measure = () => {
      const lift = LIFT * section.clientHeight;
      const ax = holder("center").offsetLeft;
      const ay = holder("center").offsetTop;
      const px = ax;
      const py = PIVOT * section.clientHeight;

      names.forEach((name, i) => {
        const card = holder(name);
        const turn = turns[i];
        const landed = spin(ax, ay, px, py, turn);
        seats[i] = {
          ax,
          ay,
          px,
          py,
          turn,
          restX: card.offsetLeft,
          restY: card.offsetTop,
          fixX: card.offsetLeft - landed.x,
          fixY: card.offsetTop - landed.y,
          lift,
        };
      });
    };

    // Nothing moves the quotes until they have been dealt.
    deck?.disable();
    track.classList.add("is-tall");
    cards.forEach((card) => card.classList.add("is-in"));
    gsap.set(cards, { visibility: "visible" });

    measure();
    ScrollTrigger.addEventListener("refreshInit", measure);

    const place = (i: number, t: number) => {
      const card = holder(names[i]);
      const s = seats[i];
      const e = open(t);
      const p = spin(s.ax, s.ay, s.px, s.py, s.turn * e);
      gsap.set(card, {
        // Written, not inferred. The design centres a card on its own place
        // with a half-size shift, and GSAP works that shift out by comparing
        // the offset against the card's height — which it can only do once the
        // card has the height it will keep. Asked too early it reads no shift
        // at all, and the card sits half its own height too low: the quotes
        // drifted further from the title the wider the window got.
        xPercent: -50,
        yPercent: -50,
        x: p.x + s.fixX * e - s.restX,
        y: p.y + s.fixY * e - s.restY + s.lift * (1 - e),
        rotation: s.turn * e,
        scale: SMALL + (1 - SMALL) * e,
      });
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => (progress < 1 ? deck?.disable() : deck?.enable()),
      },
    });

    names.forEach((_, i) => {
      const head = { t: 0 };
      place(i, 0);
      tl.to(head, { t: 1, duration: 1, ease: "none", onUpdate: () => place(i, head.t) }, i * LEAD);
    });

    tl.to({}, { duration: HOLD });

    // A class is not a tween, so `matchMedia` does not take it back when the
    // page stops being wide enough. Left on, the stage keeps the extra height
    // and the stickiness of a gesture that is no longer running — a tablet
    // turned from landscape to portrait held a screenful of empty scroll.
    return () => {
      track.classList.remove("is-tall");
      deck?.enable();
      ScrollTrigger.removeEventListener("refreshInit", measure);
    };
  });
}
