import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import {
  gsap,
  letters,
  popFrom,
  popTo,
  ScrollTrigger,
  settle,
  SplitText,
  stage,
  wants,
} from "./motion";

gsap.registerPlugin(DrawSVGPlugin);

const START = "top 84%";
const RISE = 0.7; // seconds for a line of the eyebrow to clear its mask

/**
 * Entrances tied to the scroll. Three gestures, picked by class:
 *
 * `reveal-rise`  a block comes up as it enters
 * `reveal-lines` a header arrives: the eyebrow rises out of its mask the way
 *                the opening title does, then the title pops in letter by
 *                letter, then whatever else the block holds comes up
 * `reveal-build` a card builds itself: the shape behind is drawn end to end,
 *                then the artwork arrives, then the words
 * `reveal-draw`  a stroke draws itself
 */
export function startReveals(scope: ParentNode = document) {
  if (!wants()) return;

  const rising = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".reveal-rise"));
  stage(rising, { opacity: 0, y: 24 });

  ScrollTrigger.batch(rising, {
    start: START,
    onEnter: (batch) =>
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        onComplete: () => settle(batch as Element[]),
      }),
  });

  // A header arrives in three beats. The eyebrow repeats the gesture the
  // opening title makes — up and out from behind a mask. The title lands one
  // letter at a time, each turned a little and out of order, so it reads as
  // scattered rather than swept. Anything else the block holds — a button, a
  // line of copy — simply comes up after them.
  //
  // The cutting waits for the header to come into view rather than happening
  // on load. A title is cut along the lines it already has, so it has to be
  // asked once those lines are the ones it will keep: cut too early, the
  // centred titles measured as a single line 1852px wide and held it.
  const playHeader = (block: HTMLElement) => {
    const splits: SplitText[] = [];
    const eyebrows: HTMLElement[] = [];
    const glyphs: HTMLElement[] = [];
    const rest: HTMLElement[] = [];

    gsap.utils.toArray<HTMLElement>(block.children).forEach((child) => {
      if (child.classList.contains("display")) {
        const split = letters(child);
        splits.push(split);
        glyphs.push(...(split.chars as HTMLElement[]));
      } else if (child.classList.contains("eyebrow")) {
        const split = SplitText.create(child, { type: "lines", mask: "lines" });
        splits.push(split);
        eyebrows.push(...(split.lines as HTMLElement[]));
      } else {
        rest.push(child);
      }
    });
    if (!splits.length && !rest.length) return;

    stage(eyebrows, { yPercent: 115 });
    stage(glyphs, popFrom);
    if (rest.length) stage(rest, { opacity: 0, y: 24 });
    gsap.set(block, { visibility: "visible" });

    gsap
      .timeline({
        onComplete: () => {
          splits.forEach((split) => split.revert());
          settle([block, ...rest]);
        },
      })
      .to(eyebrows, { yPercent: 0, duration: RISE, stagger: 0.09, ease: "power4.out" })
      .to(glyphs, popTo, 0.15)
      .to(rest, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.5);
  };

  scope.querySelectorAll<HTMLElement>(".reveal-lines").forEach((block) => {
    ScrollTrigger.create({
      trigger: block,
      start: START,
      once: true,
      onEnter: () => playHeader(block),
    });
  });

  scope.querySelectorAll<HTMLElement>(".reveal-build").forEach((card) => {
    const stroke = card.querySelector("svg path");
    const art = gsap.utils.toArray<HTMLElement>(
      card.querySelectorAll(".features_art, .features_phone"),
    );
    const badge = card.querySelector(".features_badge");
    const copy = card.querySelector(".features_copy");

    gsap.set(card, { visibility: "visible" });
    stage(art, { opacity: 0, scale: 0.88 });
    if (copy) stage(copy, { opacity: 0, y: 16 });
    if (badge) gsap.set(badge, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: card, start: START },
      onComplete: () => settle([card, ...art, badge, copy].filter(Boolean) as Element[]),
    });

    // The shape behind is drawn last and slowly: it is the background of the
    // card, and racing the words to the front is what made it read as the
    // subject.
    if (stroke) {
      gsap.set(stroke, { drawSVG: "0% 0%" });
      tl.to(stroke, { drawSVG: "0% 100%", duration: 1.9, ease: "power2.out" }, 0.55);
    }

    tl.to(art, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.1)", stagger: 0.1 }, 0.25)
      .to(badge, { opacity: 1, duration: 0.5, ease: "back.out(2)" }, 0.5)
      .to(copy, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.4);
  });

  // The plans sit side by side, so their shapes would all be drawn at the same
  // moment. Batched, they go one after another instead.
  const drawn = gsap.utils.toArray<SVGPathElement>(scope.querySelectorAll(".reveal-draw path"));
  gsap.set(drawn, { drawSVG: "0% 0%" });

  ScrollTrigger.batch(drawn, {
    start: START,
    onEnter: (batch) =>
      gsap.to(batch, {
        drawSVG: "0% 100%",
        duration: 1.3,
        stagger: 0.18,
        ease: "power2.out",
      }),
  });
}
