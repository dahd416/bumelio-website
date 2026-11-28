import { gsap, ScrollTrigger, wants } from "./motion";

const TILT = [-26, -20, -15, -10, -5]; // degrees each card is held open at the start
const SHIFT = 0.28; // share of the section each card waits to the left of
const CLEAR = 24; // pixels a card waits below the window before it enters
const LEAD = 0.4; // share of a card's travel before the next one sets off
const HOLD = 0.3; // travel-lengths the closed fan is held before the stage lets go
const BOW = { x: 0.95, y: 0.3 }; // where the curve is pulled, as a share of the start

type Path = { sx: number; sy: number; cx: number; cy: number; rest: number; tilt: number };

// The held stage is a wide-page gesture: narrower than the page was drawn the
// section is laid out one piece under another and there is nothing to hold.
const WIDE = "(min-width: 1024px)";
const NARROW = "(max-width: 1023px)";

/**
 * The fan closes as the section is scrolled past. The stage is held still and
 * the cards come in one at a time from the lower left, each along a curve, and
 * square up on the angles the design fixes them at.
 */
export function startFan(track: HTMLElement) {
  if (!wants()) return;

  gsap.matchMedia().add(WIDE, () => {
    const stage = track.querySelector<HTMLElement>(".benefits_stage");
    const section = track.querySelector<HTMLElement>(".section_benefits");
    const fan = track.querySelector<HTMLElement>(".benefits_fan");
    const cards = gsap.utils.toArray<HTMLElement>(track.querySelectorAll(".benefits_card"));
    if (!stage || !section || !fan || cards.length !== TILT.length) return;

    const rest = cards.map((card) => gsap.getProperty(card, "rotation") as number);
    const paths: Path[] = [];

    const measure = () => {
      const width = section.clientWidth;
      // The window is what cuts a card, not the section, so a card waits below
      // the window's own edge — measured in layout, which a transform leaves
      // alone, so a card already in flight still reads the seat it came from.
      const floor = stage.clientHeight - section.offsetTop;

      cards.forEach((card, i) => {
        const sx = -SHIFT * width;
        const sy = floor - card.offsetTop + CLEAR;
        paths[i] = { sx, sy, cx: sx * BOW.x, cy: sy * BOW.y, rest: rest[i], tilt: TILT[i] };
      });
    };

    // The stage only takes its extra height once the gesture is there to fill it.
    track.classList.add("is-tall");
    fan.classList.add("is-in");
    gsap.set(fan, { visibility: "visible" });

    measure();
    ScrollTrigger.addEventListener("refreshInit", measure);

    const place = (card: HTMLElement, i: number, t: number) => {
      const p = paths[i];
      const u = 1 - t;
      gsap.set(card, {
        x: u * u * p.sx + 2 * u * t * p.cx,
        y: u * u * p.sy + 2 * u * t * p.cy,
        rotation: p.rest + p.tilt * u,
      });
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    cards.forEach((card, i) => {
      const head = { t: 0 };
      place(card, i, 0);
      tl.to(head, { t: 1, duration: 1, ease: "none", onUpdate: () => place(card, i, head.t) }, i * LEAD);
    });

    tl.to({}, { duration: HOLD });

    // A class is not a tween, so `matchMedia` does not take it back when the
    // page stops being wide enough. Left on, the stage keeps the extra height
    // and the stickiness of a gesture that is no longer running — a tablet
    // turned from landscape to portrait held a screenful of empty scroll.
    return () => {
      track.classList.remove("is-tall");
      ScrollTrigger.removeEventListener("refreshInit", measure);
    };
  });

  // Narrower, the cards are laid out one under another, so there is no stage
  // to hold. Each makes the same gesture on its own as it comes up the
  // window: in from the lower left, turned open, squaring up as it arrives.
  gsap.matchMedia().add(NARROW, () => {
    gsap.utils.toArray<HTMLElement>(track.querySelectorAll(".benefits_card")).forEach((card) => {
      gsap.from(card, {
        xPercent: -18,
        y: 80,
        rotation: -10,
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top bottom", end: "top 70%", scrub: 0.6 },
      });
    });
  });
}
