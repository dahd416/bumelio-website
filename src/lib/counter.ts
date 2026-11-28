import { gsap, ScrollTrigger, wants } from "./motion";

/**
 * A price counts up from zero when it comes into view. The currency and any
 * separators are taken from the text already there, so the markup stays the
 * source of truth.
 */
export function startCounters(scope: ParentNode = document) {
  if (!wants()) return;

  scope.querySelectorAll<HTMLElement>(".pricing_amount").forEach((el) => {
    const final = el.textContent ?? "";
    const digits = Number(final.replace(/\D/g, ""));
    if (!digits) return;

    const prefix = final.slice(0, final.search(/\d/));
    const box = { value: 0 };

    gsap.to(box, {
      value: digits,
      duration: 1.1,
      ease: "power2.out",
      snap: { value: 1 },
      onUpdate: () => {
        el.textContent = prefix + Math.round(box.value).toLocaleString("en-US");
      },
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });
}
