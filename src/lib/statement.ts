/**
 * The closing statement, scrubbed against the page.
 *
 * The stage pins the moment the section reaches the top of the screen, so the
 * phrase is never read while it is still on its way in. One timeline:
 *
 *   enter  the letters arrive scattered and settle while the line slides in
 *          from the right and comes to rest centred, whole and readable
 *   hold   it stays there for a beat
 *   exit   the words leave to the left while the isotipo brakes in the middle
 *          of the screen
 *   bubble a circle of the footer's colour opens from the isotipo and fills
 *          the screen
 *
 * Narrow screens have no room for a line that long, so the phrase stays put
 * on two lines and rises away while the isotipo drops to the middle.
 *
 * The page also helps the reader land on the readable part: arriving a little
 * short of the section, or stopping while the phrase is on screen, eases the
 * scroll to where it reads best.
 */
import { gsap, ScrollTrigger, wants } from "./motion";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sine = gsap.parseEase("sine.inOut");

// Timeline units, and how much scroll each one is worth.
const ENTER = 1;
const HOLD = 0.7;
const EXIT = 1.2;
const GROW = 1.3;
const TAIL = 0.1;
const BUBBLE_AT = ENTER + HOLD + EXIT * 0.55;
const END = Math.max(ENTER + HOLD + EXIT, BUBBLE_AT + GROW) + TAIL;
const READ_AT = ENTER + HOLD / 2;

type LenisLike = { scrollTo: (target: number | HTMLElement, opts?: object) => void; isScrolling?: boolean | string };

export function startStatement(section: HTMLElement) {
  if (!wants()) return;

  const stage = section.querySelector<HTMLElement>(".statement_stage")!;
  const line = section.querySelector<HTMLElement>(".statement_line")!;
  const dot = section.querySelector<HTMLElement>(".statement_dot")!;
  const fill = section.querySelector<HTMLElement>(".statement_fill")!;
  const text = section.querySelector<HTMLElement>(".statement_text")!;
  const chars = section.querySelectorAll<HTMLElement>(".statement_char:not([data-space])");

  gsap.matchMedia().add(
    { desktop: "(min-width: 992px)", mobile: "(max-width: 991px)" },
    (media) => {
      const isMobile = Boolean(media.conditions?.mobile);
      let scene: gsap.Context | undefined;
      let trigger: ScrollTrigger | undefined;
      let width = window.innerWidth;
      let resizeTimer = 0;
      let settleTimer = 0;

      const build = () => {
        scene?.revert();
        section.classList.add("is-scrub");

        scene = gsap.context(() => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const step = isMobile ? 440 : 520;

          // Measured before anything is moved.
          const lineW = line.offsetWidth;
          const dotLeft = dot.offsetLeft;
          const dotW = dot.offsetWidth;
          const dotH = dot.offsetHeight;
          const stageRect = stage.getBoundingClientRect();
          const dotRect = dot.getBoundingClientRect();
          const dotCentreY = dotRect.top - stageRect.top + dotRect.height / 2;

          section.style.height = `${Math.round(vh + END * step)}px`;

          gsap.set(chars, {
            x: () => gsap.utils.random(-60, 120),
            y: () => gsap.utils.random(-140, 140),
            rotate: () => gsap.utils.random(-30, 30),
            opacity: () => gsap.utils.random(0.1, 0.4),
          });

          const state = { enter: 0, exit: 0 };
          let apply: () => void;

          if (isMobile) {
            const lift = -vh * 0.34;
            const drop = stage.offsetHeight / 2 - dotCentreY;
            apply = () => {
              gsap.set(text, { y: state.exit * lift, opacity: 1 - state.exit });
              gsap.set(dot, { y: state.exit * drop });
              gsap.set(line, { opacity: state.enter, y: (1 - state.enter) * 80 });
            };
          } else {
            const xStart = vw + 40;
            const xRest = (vw - lineW) / 2;
            const xEnd = -(dotLeft + 100);
            const target = vw / 2 - dotW / 2;
            const b = vw * 0.18;
            // A soft maximum: the isotipo follows the line until it nears the
            // middle of the screen, then eases to a stop there.
            const soft = (d: number) => (d >= b ? d : d <= -b ? 0 : (d + b) ** 2 / (4 * b));
            apply = () => {
              const x = state.exit > 0 ? lerp(xRest, xEnd, state.exit) : lerp(xStart, xRest, state.enter);
              const natural = x + dotLeft;
              const held = target + soft(natural - target);
              gsap.set(line, { x });
              gsap.set(dot, { x: held - natural });
            };
          }
          apply();

          const originY = stage.offsetHeight / 2;
          const originX = vw / 2;
          const cover = () =>
            Math.hypot(Math.max(originX, vw - originX), Math.max(originY, stage.offsetHeight - originY)) + 2;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onRefresh: (self) => (trigger = self),
            },
          });
          trigger = tl.scrollTrigger!;

          tl.to(chars, { x: 0, y: 0, rotate: 0, opacity: 1, duration: ENTER * 0.9, ease: "power3.out", stagger: { each: 0.004, from: "random" } }, 0);
          tl.to(state, { enter: 1, duration: ENTER, ease: isMobile ? "power2.out" : "power2.out", onUpdate: apply }, 0);
          tl.to(state, { exit: 1, duration: EXIT, ease: "power1.inOut", onUpdate: apply }, ENTER + HOLD);
          tl.set(fill, { "--fill-x": `${originX}px`, "--fill-y": `${originY}px`, "--fill-r": "0px" }, BUBBLE_AT);
          tl.to(
            fill,
            {
              "--fill-r": () => `${cover()}px`,
              duration: GROW,
              ease: (p: number) => Math.sqrt(sine(p)),
              onUpdate() {
                section.classList.toggle("is-covered", this.progress() >= 1);
              },
            },
            BUBBLE_AT,
          );
          // Keeps the timeline exactly END long, whatever ends last.
          tl.set({}, {}, END);
        });
      };

      // ---- Landing on the readable part ----------------------------------------
      const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;
      const at = (u: number) => (trigger ? trigger.start + (u / END) * (trigger.end - trigger.start) : 0);

      const settle = () => {
        const l = lenis();
        if (!l || !trigger) return;
        if (l.isScrolling) {
          settleTimer = window.setTimeout(settle, 120);
          return;
        }
        const y = window.scrollY;
        const top = section.getBoundingClientRect().top;
        let goal: number | null = null;

        // Stopped just short of the section: let it come the rest of the way.
        if (top > 4 && top < window.innerHeight * 0.4) goal = trigger.start;
        // Stopped while the phrase is on its way in or out: bring it to the middle.
        else if (y > at(0.45) && y < at(ENTER + HOLD + 0.1)) goal = at(READ_AT);

        if (goal !== null && Math.abs(goal - y) > 3) l.scrollTo(goal, { duration: 0.9 });
      };

      const onScroll = () => {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(settle, 180);
      };

      const onResize = () => {
        if (window.innerWidth === width) return;
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          width = window.innerWidth;
          build();
        }, 200);
      };

      // Everything above this section can still change height after it is built
      // (the quotes size their own track once they have loaded), which moves
      // where it starts. Measuring again when the page's height changes keeps
      // the start where the section really is.
      let lastHeight = document.documentElement.scrollHeight;
      let measureTimer = 0;
      const watch = new ResizeObserver(() => {
        const h = document.documentElement.scrollHeight;
        if (h === lastHeight) return;
        lastHeight = h;
        window.clearTimeout(measureTimer);
        measureTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      watch.observe(document.body);

      build();
      window.addEventListener("resize", onResize);
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll);
        watch.disconnect();
        window.clearTimeout(measureTimer);
        window.clearTimeout(resizeTimer);
        window.clearTimeout(settleTimer);
        scene?.revert();
        section.classList.remove("is-scrub", "is-covered");
        section.style.removeProperty("height");
      };
    },
  );
}
