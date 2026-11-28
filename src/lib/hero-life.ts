import { finePointer, gsap, ScrollTrigger, wants } from "./motion";

/**
 * What the opening does once it has landed, so the page is never still while
 * someone reads it: the cards float on their own, a different one "pings" every
 * couple of seconds as if a benefit had just been unlocked, and with a mouse
 * the whole scene leans a little towards the pointer — the nearer a piece is,
 * the further it leans.
 *
 * Each gesture owns a property the others leave alone, because two tweens on
 * one transform fight over it: the float takes `yPercent` and `rotation`, the
 * lean takes `x` and `y`, the ping takes `scale` and the shadow. All of it sits
 * on the card's inner box — the card itself belongs to the scroll drift.
 */
export function startHeroLife(root: HTMLElement) {
  if (!wants()) return;

  const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".hero_card"));
  const inner = cards.map((c) => c.querySelector<HTMLElement>(".hero_card_in")!).filter(Boolean);
  const mockup = root.querySelector<HTMLElement>(".hero_mockup");
  const live: gsap.core.Animation[] = [];

  // Float: every card breathes up and down and rocks a hair, each on its own
  // period so they never move together.
  inner.forEach((el, i) => {
    const pop = cards[i].classList.contains("hero_card--pop");
    live.push(
      gsap.to(el, {
        yPercent: pop ? gsap.utils.random(-9, -6) : gsap.utils.random(-6, -4),
        rotation: gsap.utils.random(-1.1, 1.1),
        duration: gsap.utils.random(2.6, 4.2),
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: i * 0.37,
      }),
    );
  });

  if (mockup) {
    live.push(gsap.to(mockup, { y: -6, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 }));
  }

  // Ping: one card at a time swells, lights its edge in lime, and settles.
  let next = 0;
  const ping = () => {
    const el = inner[next % inner.length];
    next += 1 + Math.floor(Math.random() * 2);
    gsap
      .timeline()
      .to(el, { scale: 1.09, duration: 0.28, ease: "back.out(3)" })
      .to(el, { boxShadow: "0 0 0 0.5em rgba(212,245,0,0.55), 0 1.4cqw 2.6cqw rgba(48,14,110,0.2)", duration: 0.28 }, 0)
      .to(el, { scale: 1, duration: 0.6, ease: "power2.out" }, 0.4)
      .to(el, { boxShadow: "0 1.4cqw 2.6cqw rgba(48,14,110,0.16), 0 0.2cqw 0.6cqw rgba(48,14,110,0.08)", duration: 0.7, clearProps: "boxShadow" }, 0.4);
  };
  const pinger = gsap.delayedCall(2.4, function loop() {
    ping();
    gsap.delayedCall(gsap.utils.random(1.6, 2.6), loop);
  });

  // Lean: with a mouse, pieces follow the pointer by depth.
  if (finePointer()) {
    const depth = cards.map((c) => (c.classList.contains("hero_card--pop") ? 26 : 16));
    const movers = inner.map((el, i) => ({
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      d: depth[i],
    }));
    const lean = mockup && {
      x: gsap.quickTo(mockup, "x", { duration: 1.1, ease: "power3.out" }),
      r: gsap.quickTo(mockup, "rotation", { duration: 1.1, ease: "power3.out" }),
    };

    root.addEventListener("pointermove", (e) => {
      const r = root.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      movers.forEach((m) => {
        m.x(-nx * m.d);
        m.y(-ny * m.d * 0.7);
      });
      lean?.x(nx * 6);
      lean?.r(nx * 0.8);
    });
    root.addEventListener("pointerleave", () => {
      movers.forEach((m) => {
        m.x(0);
        m.y(0);
      });
      lean?.x(0);
      lean?.r(0);
    });
  }

  // Nothing runs while the opening is off screen.
  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => {
      live.forEach((t) => (self.isActive ? t.resume() : t.pause()));
      pinger.paused(!self.isActive);
    },
  });
}
