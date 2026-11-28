import { Flip } from "gsap/Flip";
import { gsap, wants } from "./motion";

gsap.registerPlugin(Flip);

const EVERY = 3.5; // seconds a quote faces the reader before the next one comes round
const DEAL = 0.75; // seconds for a card to reach its new seat

// Back to front. Seats are held in the markup, so a move is a change of seat.
const SEATS = ["right", "left", "center"] as const;

// The fan is a wide-page layout; narrower the quotes are stacked in one place
// and the stylesheet cross-fades them, so there is nothing to fly.
const WIDE = "(min-width: 1024px)";

export type Carousel = ReturnType<typeof startCarousel>;

/**
 * The quotes take turns at the front: every few seconds the one on the right
 * comes round to face the reader, and the dots under them say which one it is
 * and bring any of them forward.
 *
 * It waits while it is held (the fan still opening), while it is off screen
 * and while a keyboard has focus in it. With reduced
 * motion it never turns on its own; the dots still work, without the flight.
 */
export function startCarousel(section: HTMLElement) {
  const cards = [...section.querySelectorAll<HTMLElement>(".testimonials_card")];
  const dots = [...section.querySelectorAll<HTMLButtonElement>(".testimonials_dot")];

  // Source order runs back to front, so the last card is the one facing us.
  let order = cards.map((_, i) => i);
  let held = false;
  let seen = false;
  let near = false;

  const seat = () => {
    order.forEach((card, i) => {
      cards[card].dataset.quote = SEATS[i];
      cards[card].style.zIndex = String(i);
    });
    const front = cards[order[order.length - 1]].dataset.card;
    dots.forEach((dot) => dot.setAttribute("aria-current", String(dot.dataset.dot === front)));
  };

  const timer = gsap.delayedCall(EVERY, () => next()).pause();

  const sync = () => {
    const run = wants() && seen && !held && !near;
    if (!run) timer.pause();
    else if (timer.paused()) timer.restart(true);
  };

  /** Moves every card to the seat `order` now gives it. */
  const deal = (done?: () => void) => {
    timer.pause();

    if (!wants() || !window.matchMedia(WIDE).matches) {
      seat();
      gsap.set(cards, { clearProps: "transform" });
      done?.();
      sync();
      return;
    }

    // Where every card is right now, a thrown one included. Its own transform
    // still describes the seat it is leaving, so it goes and the new seat's
    // comes from the stylesheet.
    const before = Flip.getState(cards);
    seat();
    gsap.set(cards, { clearProps: "transform" });

    Flip.from(before, {
      duration: DEAL,
      ease: "power3.inOut",
      onComplete: () => {
        done?.();
        sync();
      },
    });
  };

  /** The card on the right comes round to the front. */
  const next = (done?: () => void) => {
    order = [...order.slice(1), order[0]];
    deal(done);
  };

  /** Brings one quote to the front, keeping the others in turn behind it. */
  const show = (key: string) => {
    const card = cards.findIndex((c) => c.dataset.card === key);
    if (card < 0 || order[order.length - 1] === card) return;
    while (order[order.length - 1] !== card) order = [...order.slice(1), order[0]];
    deal();
  };

  seat();
  dots.forEach((dot) => dot.addEventListener("click", () => show(dot.dataset.dot!)));

  // Keyboard focus only. Not hover: while the fan is held the section fills
  // the window, so a pointer is always over it and it would never turn. Not a
  // click either: a clicked dot keeps focus, which would stop it for good.
  section.addEventListener("focusin", (e) => ((near = (e.target as Element).matches(":focus-visible")), sync()));
  section.addEventListener("focusout", () => ((near = false), sync()));

  new IntersectionObserver(([entry]) => ((seen = entry.isIntersecting), sync()), {
    threshold: 0.4,
  }).observe(section);

  return {
    next,
    hold: () => {
      held = true;
      section.classList.add("is-held");
      sync();
    },
    release: () => {
      held = false;
      section.classList.remove("is-held");
      sync();
    },
  };
}
