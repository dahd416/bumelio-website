import { gsap, ScrollTrigger, wants } from "./motion";

/**
 * The journey, held on screen and told in four steps.
 *
 * The panel is pinned by the stylesheet (sticky, inside a tall track) and
 * everything that changes on it is *scrubbed*: the screen, the caption, the
 * chip and the title's shrinking are all one timeline tied to the scrollbar,
 * the same way the rest of the page moves. What is on screen is always
 * exactly where the reader is — there is no second clock to catch up with.
 *
 * Three things make that comfortable to read:
 *
 * - The timeline is made of long holds and short hand-overs, so most of the
 *   scroll is a step standing still. Each hold has a *rest* in the middle.
 * - When the scroll stops anywhere else, the page eases to the nearest rest
 *   (a soft snap done through Lenis, so it glides like any other scroll). The
 *   tail after the last step is left free, or the reader could never leave.
 * - Left alone, the panel moves itself along: pinned and untouched for a few
 *   seconds, it scrolls to the next rest through the same Lenis, with the same
 *   easing as the reader's own wheel. The reader can take over at any point.
 *
 * It enters and leaves cleanly: if the scroll stops with the panel about to
 * pin, it is eased into place, and the last step is held before the page
 * carries on.
 */
const HOLD0 = 0.9; // the introduction: a large title over step one
const SHRINK = 0.9; // the title steps back and the steps take the room
const HOLD = 1.1; // a step standing still
const CROSS = 0.6; // the hand-over between two steps
const TAIL = 0.6; // the last step is held before the page moves on

const STEP_MS = 4800; // how long a step stays before the autoplay moves on
const FIRST_MS = 5200; // the introduction gets a little longer
const IDLE_MS = 1800; // quiet needed after a touch before the autoplay resumes
const SETTLE_MS = 170; // quiet needed after the scroll before it is snapped

type Lenis = { scrollTo: (y: number, o?: object) => void };

export function startDemo(track: HTMLElement) {
  if (!wants()) return;

  const mm = gsap.matchMedia();
  mm.add(
    {
      desk: "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
      mob: "(max-width: 860px) and (prefers-reduced-motion: no-preference)",
    },
    (ctx) => build(track, Boolean(ctx.conditions?.mob)),
  );
}

function build(track: HTMLElement, mobile: boolean) {
  const all = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, track);
  const panel = track.querySelector<HTMLElement>(".demo_panel")!;
  const shots = all(".demo_shot");
  const caps = all(".demo_cap");
  const chips = all(".demo_chip");
  const bars = all<HTMLButtonElement>(".demo_bar");
  const fills = bars.map((b) => b.querySelector("i") as HTMLElement);
  const n = shots.length;
  if (n < 2) return;

  gsap.set([shots, caps, chips].map((g) => g.slice(1)).flat(), { autoAlpha: 0 });
  gsap.set(fills, { scaleX: 0, transformOrigin: "0 50%" });

  // On a phone the title is not shown, so there is no introduction to hold.
  const hold0 = mobile ? 0.15 : HOLD0;
  const shrink = mobile ? 0.01 : SHRINK;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });

  // The title steps back as the first step takes the room; its bar fills with it.
  let t = hold0;
  tl.fromTo(panel, { "--k": 0 }, { "--k": 1, duration: shrink, ease: "power2.inOut" }, t);
  tl.fromTo(fills[0], { scaleX: 0 }, { scaleX: 1, duration: Math.max(shrink, 0.4) }, t);
  t += shrink;

  // Rests, in timeline units: the introduction, then the middle of each hold.
  const rests: number[] = mobile ? [] : [0];
  for (let i = 0; i < n; i++) {
    rests.push(t + HOLD / 2);
    if (i < n - 1) {
      const c = t + HOLD;
      // The next screen slides up over the one in view and, once it covers it,
      // the old one is let go — two dense screens at half opacity would be mud.
      tl.fromTo(shots[i + 1], { autoAlpha: 0, yPercent: 6 }, { autoAlpha: 1, yPercent: 0, duration: CROSS * 0.6, ease: "power2.out" }, c + CROSS * 0.1)
        .fromTo(shots[i], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01, immediateRender: false }, c + CROSS * 0.75)
        // The words leave first and the next ones arrive into the space they left.
        .fromTo(caps[i], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -16, duration: CROSS * 0.4, ease: "power1.in", immediateRender: false }, c)
        .fromTo(caps[i + 1], { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: CROSS * 0.5, ease: "power2.out" }, c + CROSS * 0.5)
        .fromTo(chips[i], { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 0.9, duration: CROSS * 0.35, immediateRender: false }, c)
        .fromTo(chips[i + 1], { autoAlpha: 0, scale: 0.8, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: CROSS * 0.5, ease: "back.out(1.8)" }, c + CROSS * 0.5)
        .fromTo(fills[i + 1], { scaleX: 0 }, { scaleX: 1, duration: CROSS }, c);
      t = c + CROSS;
    } else {
      t += HOLD;
    }
  }
  tl.to({}, { duration: TAIL }, t);
  const total = tl.duration();
  const restP = rests.map((u) => u / total); // as a share of the track

  // ---- Where the page is ---------------------------------------------------
  const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;
  const range = () => ({
    top: track.getBoundingClientRect().top + window.scrollY,
    span: track.offsetHeight - window.innerHeight,
  });
  const progress = () => {
    const { top, span } = range();
    return (window.scrollY - top) / span;
  };
  const yOf = (p: number) => {
    const { top, span } = range();
    return top + span * p;
  };
  const nearest = (p: number) =>
    restP.reduce((best, r, i) => (Math.abs(r - p) < Math.abs(restP[best] - p) ? i : best), 0);

  let programmatic = false; // the page is being moved by us, not the reader
  let touchedAt = 0;
  let lastScrollAt = 0;
  let settledAt = performance.now();
  let wasPinned = false;

  const settle = () => {
    programmatic = false;
    settledAt = performance.now();
  };

  const goTo = (p: number, seconds: number) => {
    const y = yOf(p);
    if (Math.abs(window.scrollY - y) < 2) return settle();
    programmatic = true;
    const l = lenis();
    if (l) l.scrollTo(y, { duration: seconds, onComplete: settle });
    else {
      window.scrollTo({ top: y, behavior: "smooth" });
      window.setTimeout(settle, seconds * 1000 + 250);
    }
  };

  // ---- Soft snap -------------------------------------------------------------
  let snapTimer = 0;
  const snap = () => {
    if (programmatic || document.hidden) return;
    const rectTop = track.getBoundingClientRect().top;

    // About to pin: ease it into place rather than leave it half-way.
    if (rectTop > 4 && rectTop < window.innerHeight * 0.28) return goTo(0, 0.8);

    const p = progress();
    if (p <= 0 || p >= 1) return;
    // After the last rest the tail is free, so the page can be left.
    if (p > restP[restP.length - 1]) return;

    const i = nearest(p);
    if (Math.abs(restP[i] - p) > 0.003) goTo(restP[i], 0.9);
    else settledAt = performance.now();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  function onScroll() {
    lastScrollAt = performance.now();
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(snap, SETTLE_MS);
  }

  // ---- Taking over -------------------------------------------------------------
  // Only the reader's own input counts as a touch; the autoplay's scrolling
  // raises scroll events too, and must not hold itself off.
  const touch = () => {
    touchedAt = performance.now();
    programmatic = false;
  };
  const keys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"]);
  const onKey = (e: KeyboardEvent) => keys.has(e.key) && touch();
  window.addEventListener("wheel", touch, { passive: true });
  window.addEventListener("touchstart", touch, { passive: true });
  window.addEventListener("touchmove", touch, { passive: true });
  window.addEventListener("keydown", onKey);

  bars.forEach((bar, i) => {
    bar.addEventListener("click", () => {
      touch();
      goTo(restP[mobile ? i : i + 1], 1.2);
    });
  });

  // ---- Autoplay ------------------------------------------------------------------
  const pinned = () => {
    const r = track.getBoundingClientRect();
    return r.top <= 2 && r.bottom >= window.innerHeight - 2;
  };

  const tick = window.setInterval(() => {
    const isPinned = pinned();
    if (isPinned && !wasPinned) settledAt = performance.now(); // arriving: clocks start now
    wasPinned = isPinned;
    if (document.hidden || !isPinned || programmatic) return;

    const now = performance.now();
    if (now - touchedAt < IDLE_MS || now - lastScrollAt < 400) return;

    const p = progress();
    const i = nearest(p);
    if (Math.abs(restP[i] - p) > 0.004) return; // not at rest: the snap will take it there
    if (i >= restP.length - 1) return; // the last step stays; the reader scrolls on
    if (now - settledAt < (!mobile && i === 0 ? FIRST_MS : STEP_MS)) return;
    goTo(restP[i + 1], 1.5);
  }, 250);

  // Fonts and the phone frame change the layout; measure again once they are in.
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  return () => {
    clearInterval(tick);
    window.clearTimeout(snapTimer);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("load", refresh);
    window.removeEventListener("wheel", touch);
    window.removeEventListener("touchstart", touch);
    window.removeEventListener("touchmove", touch);
    window.removeEventListener("keydown", onKey);
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([panel, shots, caps, chips, fills].flat(), { clearProps: "all" });
  };
}
