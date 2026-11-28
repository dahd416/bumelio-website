import { gsap, ScrollTrigger, wants } from "./motion";

// How far each card travels while the opening is scrolled past, as a share of
// the section's width — the one measure that stays sane when the page is laid
// out again narrow and the section grows tall. The card in front travels
// furthest: that difference is the whole effect.
/**
 * The cards the phone throws keep floating after they land: as the opening
 * is scrolled past they drift up and apart, each at its own rate, while the
 * phone behind them stays put.
 *
 * Started once the opening is over, not before — until then the timeline owns
 * where the cards are, and both writing the same transform is how they end up
 * fighting over it.
 */
export function startDrift(root: HTMLElement) {
  if (!wants()) return;

  const width = () => root.clientWidth;

  root.querySelectorAll<HTMLElement>(".hero_card").forEach((card) => {
    const to = {
      y: Number(card.dataset.dy ?? 0),
      x: Number(card.dataset.dx ?? 0),
      turn: Number(card.dataset.turn ?? 0),
    };
    gsap.to(card, {
      y: () => to.y * width(),
      x: () => to.x * width(),
      rotation: to.turn,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
  });
}
