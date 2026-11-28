/**
 * Smooth scrolling.
 *
 * Lenis takes over the wheel, so two things have to be true or the page and
 * its animations end up on different clocks: ScrollTrigger has to be told
 * whenever Lenis moves the page, and Lenis has to be advanced by GSAP's ticker
 * rather than its own frame loop. This page pins two sections and scrubs a
 * third against the scroll — get the clock wrong and they play at the wrong
 * place rather than not at all, which is the harder kind to notice.
 */
import { gsap, ScrollTrigger, wants } from "./motion";
import Lenis from "lenis";

export function startSmoothScroll() {
  // The same switch the entrances answer to: a reader who asked for less
  // movement gets the browser's own scrolling, which is the thing they asked
  // for and also the thing the anchors already do.
  if (!wants()) return;

  const lenis = new Lenis({
    duration: 0.8,
    // Quick to start and long to settle: the page keeps gliding after the
    // wheel stops rather than halting under the finger.
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Touch keeps its native feel — smoothing it fights the system's own.
    syncTouch: false,
  });

  // Sections that move the page themselves (the demo's autoplay) go through
  // Lenis, or the two would be scrolling against each other.
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  linkAnchors(lenis);

  return lenis;
}

/**
 * The nav points at the sections below it. Left to the browser those jumps go
 * through `scroll-behavior`, which Lenis does not drive — the two would run
 * one after the other and fight over where the page ends up. Delegated from
 * the document rather than bound per link, so an anchor added later needs
 * nothing done to it.
 */
function linkAnchors(lenis: Lenis) {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;

    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
    const hash = link?.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target as HTMLElement);

    // The link said it would change the address, so it does — the section
    // stays shareable and the back button still walks the way it came.
    if (location.hash !== hash) history.pushState(null, "", hash);
  });
}
