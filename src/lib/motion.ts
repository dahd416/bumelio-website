import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// The head sets a timer that undoes the starting states if this bundle never
// arrives. It did, so call it off.
clearTimeout((window as unknown as { __motionFallback?: number }).__motionFallback);

/**
 * Motion is opt-in twice over: the page has to be running scripts, and the
 * reader has to not have asked for less of it. `data-motion` on the root is
 * what hides the pieces an entrance starts from, so without it the page simply
 * renders finished.
 */
export const wants = () => document.documentElement.hasAttribute("data-motion");

export const finePointer = () => window.matchMedia("(pointer: fine)").matches;

/**
 * Hands elements back to the stylesheet once their entrance is over. The class
 * goes on first: it is what stops the staging rule from hiding them again the
 * moment the inline styles are cleared.
 */
export const settle = (targets: Element[]) => {
  targets.filter(Boolean).forEach((el) => el.classList.add("is-in"));
  gsap.set(targets, { clearProps: "all" });
};

/** Reveals a staged element and puts it at the start of its entrance. */
export const stage = (targets: gsap.TweenTarget, from: gsap.TweenVars) =>
  gsap.set(targets, { visibility: "visible", ...from });

/**
 * A title lands a letter at a time, each turned a little and out of order, so
 * it reads as scattered rather than swept. The opening title and every section
 * header make the same gesture, so it is described once: two copies of one
 * state are how they end up disagreeing.
 *
 */
const TILT = 20; // degrees a letter is turned either way before it lands

export const POP = 0.022; // seconds between one letter setting off and the next

export const popFrom: gsap.TweenVars = {
  scale: 0,
  y: 30,
  rotation: () => gsap.utils.random(-TILT, TILT),
};

export const popTo: gsap.TweenVars = {
  scale: 1,
  y: 0,
  rotation: 0,
  duration: 0.4,
  ease: "back.out(2)",
  stagger: { each: POP, from: "random" },
};

/**
 * Cuts a heading into letters to animate them.
 *
 * Letters alone would let the browser break a line inside a word, so the words
 * are kept whole. Cutting the lines as well does not work here: the text sits
 * inside a span of its own and `SplitText` reads that as one line however many
 * the heading actually has, and every title flattens.
 *
 * Every letter becomes a box of its own and the rounding adds up, so a line
 * sitting close to its container's width gains a wrap while it is cut. Where
 * the design broke the lines itself the stylesheet holds them, which is what
 * an authored break means.
 */
export const letters = (el: Element) =>
  SplitText.create(el, { type: "words,chars" });

export { gsap, ScrollTrigger, SplitText };
