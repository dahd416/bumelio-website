import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { startDrift } from "./drift";
import { startHeroLife } from "./hero-life";
import { gsap, letters, popFrom, popTo, settle, wants } from "./motion";

gsap.registerPlugin(DrawSVGPlugin);

const WAVE = 1.2; // seconds for an arc to draw itself
const SPREAD = 0.13; // seconds between one arc setting off and the next
const TAP = 1.15; // when the thumb presses, and the signal leaves with it

/**
 * The opening. The words land first and never wait for the artwork, the mockup
 * assembles from its four layers, and the thumb's tap throws the two cards out
 * of the screen and sends the arcs out behind them. When it is over the cards
 * are handed to the scroll, which keeps them floating.
 */
export function playHeroIntro(root: HTMLElement) {
  if (!wants()) return;

  const q = gsap.utils.selector(root);
  const title = q(".hero_title")[0];
  const screen = q(".hero_layer--screen")[0];
  const cards = q(".hero_card");

  // The stylesheet holds these back so nothing shows before its entrance; the
  // timeline owns them from here.
  const staged = [
    ...q(".hero_nav"),
    ...q(".hero_rating"),
    ...q(".hero_pitch"),
    ...q(".hero_title"),
    ...q(".hero_arcs"),
    ...q(".hero_mockup"),
    ...cards,
  ];
  gsap.set(staged, { visibility: "visible" });

  const split = title ? letters(title) : null;
  if (split) gsap.set(split.chars, popFrom);

  // The arcs are drawn rather than faded up. Order runs from the inner pair
  // outward, so the set reads as one signal spreading rather than four shapes
  // arriving. A stroke with nothing drawn is not quite nothing — its ends are
  // round, so it leaves a dot where it is about to grow from — so they are
  // held back with the eye as well.
  const strokes = [
    ...q(".hero_arc--top-thin path"),
    ...q(".hero_arc--bottom-thin path"),
    ...q(".hero_arc--top-wide path"),
    ...q(".hero_arc--bottom-wide path"),
  ];
  gsap.set(strokes, { drawSVG: "50% 50%", opacity: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      split?.revert();
      settle([...staged, ...strokes] as Element[]);
      startDrift(root);
      startHeroLife(root);
    },
  });

  tl.from(q(".hero_nav"), { yPercent: -140, opacity: 0, duration: 0.5 })
    .from(q(".hero_rating"), { y: 14, opacity: 0, duration: 0.5 }, 0.05)
    .to(split ? split.chars : [], popTo, 0.15)
    .from(
      q(".hero_pitch > *"),
      { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 },
      0.4,
    );

  // The arcs wait for the press. Each stroke grows out of the middle of its
  // own curve towards both ends, the inner pair first, so the set reads as the
  // signal the tap sends rather than as scenery that was there first — which
  // is also why they are last: the phone should arrive before its background
  // does. The whole set settles out of a slightly smaller frame with the
  // spring the letters land on, so the two read as one movement.
  tl.set(strokes, { opacity: 1 }, TAP)
    .to(
      strokes,
      { drawSVG: "0% 100%", duration: WAVE, stagger: SPREAD, ease: "power2.out" },
      TAP,
    )
    .from(
      q(".hero_arcs"),
      { scale: 0.93, duration: WAVE + 0.4, ease: "back.out(1.4)" },
      TAP,
    );

  // The mockup assembles: the hand comes up, the phone drops into it, the
  // screen lights, and the thumb comes down to press.
  // The phone and its screen arrive together — a black frame fading in on its
  // own reads as a smudge. The screen lights by settling out of a flare
  // instead, which says "it came on" without ever showing an empty frame.
  tl.from(q(".hero_layer--hand"), { yPercent: 34, opacity: 0, duration: 0.75 }, 0.5)
    .from(
      [...q(".hero_layer--phone"), screen],
      { y: -26, opacity: 0, duration: 0.42 },
      0.58,
    )
    .fromTo(
      screen,
      { filter: "brightness(2.6) saturate(0.5)" },
      { filter: "brightness(1) saturate(1)", duration: 0.5, ease: "power2.out" },
      0.7,
    )
    .from(q(".hero_layer--thumb"), { y: 30, opacity: 0, duration: 0.45 }, 0.92)
    .to(q(".hero_layer--thumb"), { y: 3, duration: 0.09, yoyo: true, repeat: 1 }, TAP + 0.03);

  // On the press, the cards leave the screen and settle where they belong.
  if (screen) {
    const from = screen.getBoundingClientRect();
    const origin = { x: from.left + from.width / 2, y: from.top + from.height / 2 };

    cards.forEach((card, i) => {
      const box = card.getBoundingClientRect();
      tl.from(
        card,
        {
          x: origin.x - (box.left + box.width / 2),
          y: origin.y - (box.top + box.height / 2),
          rotation: i ? 14 : -12,
          scale: 0.42,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.25)",
        },
        1.22 + i * 0.08,
      );
    });
  }

  return tl;
}
