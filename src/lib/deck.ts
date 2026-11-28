import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import type { Carousel } from "./carousel";
import { gsap, finePointer, wants } from "./motion";

gsap.registerPlugin(Draggable, InertiaPlugin);

const THROW = 150; // pixels of travel that counts as dealing the card away

/**
 * The quotes behave like a hand of cards: drag the one facing you, throw it,
 * and the next one comes round to take its place. Who sits where belongs to
 * the carousel; a throw is just the reader turning it by hand.
 *
 * Dragging is pointer-only: on a touch screen it would eat the scroll, and it
 * stays off until the quotes have finished arriving.
 */
export function startDeck(section: HTMLElement, carousel: Carousel) {
  if (!wants() || !finePointer()) return;

  const cards = gsap.utils.toArray<HTMLElement>(
    section.querySelectorAll(".testimonials_card"),
  );
  const made: Draggable[] = [];

  cards.forEach((card) => {
    made.push(...Draggable.create(card, {
      type: "x,y",
      inertia: true,
      cursor: "grab",
      activeCursor: "grabbing",
      onPress() {
        gsap.to(this.target, { scale: 1.04, duration: 0.2, ease: "power2.out" });
      },
      onRelease() {
        const target = this.target as HTMLElement;

        if (Math.hypot(this.x, this.y) < THROW) {
          gsap.to(target, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "elastic.out(1, 0.55)",
            onComplete: () => this.update(),
          });
          return;
        }

        carousel.next(() => cards.forEach((c) => Draggable.get(c)?.update()));
      },
    }));
  });

  // Held until the quotes have been dealt: while the scroll owns where they
  // are, a drag would be fighting it.
  made.forEach((drag) => drag.disable());

  return {
    enable: () => made.forEach((drag) => drag.enabled() || drag.enable().update()),
    disable: () => made.forEach((drag) => drag.enabled() && drag.disable()),
  };
}
