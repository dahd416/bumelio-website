import { finePointer, gsap, settle, stage, wants } from "./motion";

/**
 * The opening of the business page: people go to places and take a benefit.
 * The people come up one after another, the businesses settle under them, and
 * then the others begin to walk from one business to the next and into yours.
 *
 * The travellers are SVG motion paths (`animateMotion`), so they only exist
 * when the page is allowed to move: without it they are removed, because left
 * alone they would all sit at the corner of the drawing.
 */
export function startNegociosHero(root: HTMLElement) {
  // On a phone the drawing shows the three middle columns, drawn larger.
  const svg = root.querySelector<SVGElement>("svg.hn_lines");
  const narrow = window.matchMedia("(max-width: 999px)");
  const fit = () => svg?.setAttribute("viewBox", narrow.matches ? "200 0 600 450" : "0 0 1000 450");
  fit();
  narrow.addEventListener("change", fit);

  if (!wants()) {
    root.querySelectorAll(".hn_trav").forEach((el) => el.remove());
    return;
  }

  root.classList.add("has-motion");

  const q = <T extends HTMLElement | SVGElement = HTMLElement>(sel: string) =>
    gsap.utils.toArray<T>(root.querySelectorAll(sel));

  const people = q(".hn_person");
  const places = q(".hn_biz");
  const travellers = q<SVGElement>(".hn_trav");
  const paths = q<SVGElement>(".hn_line, .hn_arc");
  const all = [...people, ...places, ...travellers];

  stage(all, { opacity: 0 });
  gsap.set(people, { y: 36, scale: 0.7 });
  gsap.set(places, { y: 18 });
  gsap.set(paths, { opacity: 0 });

  gsap
    .timeline({
      delay: 0.3,
      defaults: { ease: "power3.out" },
      onComplete: () => {
        settle(all);
        gsap.set(paths, { clearProps: "opacity" });
        lean();
      },
    })
    .to(people, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.6)", stagger: 0.12 }, 0)
    .to(places, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.5)
    .to(paths, { opacity: 1, duration: 0.8 }, 0.9)
    .to(travellers, { opacity: 1, duration: 0.6, stagger: 0.25 }, 1.4);

  function lean() {
    if (!finePointer()) return;
    const movers = people.map((el, i) => ({
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      d: 10 + (i % 3) * 5,
    }));
    root.addEventListener("pointermove", (e) => {
      const r = root.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      movers.forEach((m) => (m.x(-nx * m.d), m.y(-ny * m.d * 0.6)));
    });
    root.addEventListener("pointerleave", () => movers.forEach((m) => (m.x(0), m.y(0))));
  }
}
