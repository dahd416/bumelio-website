import { gsap, ScrollTrigger, wants } from "./motion";

/**
 * The sections the business page borrows from the second template:
 *
 *  · the three circles that grow as each business joins "the network"
 *  · the line that lights up as the page scrolls past "how to start"
 *  · the wall of owners that drifts, the middle column the other way
 *  · the questions that open and close
 *
 * Everything rests in its finished state in the markup, so with no script (or
 * with reduced motion) the line is lit, the wall is a still grid and the first
 * question is open.
 */
export function startNegociosSections() {
  startNet();
  startLine();
  pauseOffscreen();
  startFab();
  startBrand();
  startWall();
  startAccordion();
}

/* ---- The network ---------------------------------------------------------------- */

/**
 * Three businesses join one after the other, one scroll for each. The panel is
 * held at the top of the window while the page scrolls under it, and the step
 * follows how far along that is, so scrolling back takes each one away again.
 * Without motion the panel stays in the flow with everything showing (step 3),
 * and the steps are plain buttons.
 */
function startNet() {
  const venn = document.querySelector<HTMLElement>("[data-net]");
  const track = document.querySelector<HTMLElement>("[data-net-track]");
  if (!venn || !track) return;
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-net-step]"));
  let now = -1;

  const show = (n: number) => {
    if (n === now) return;
    now = n;
    venn.dataset.step = String(n);
    buttons.forEach((b, i) => {
      b.classList.toggle("is-on", i + 1 <= n);
      b.classList.toggle("is-now", i + 1 === n);
      b.setAttribute("aria-pressed", String(i + 1 === n));
    });
  };
  show(3);

  if (!wants()) {
    buttons.forEach((b, i) => b.addEventListener("click", () => show(i + 1)));
    return;
  }

  // Where along the track (0 to 1) each step arrives.
  const AT = [0.08, 0.38, 0.68];
  const at = (p: number) => (p >= AT[2] ? 3 : p >= AT[1] ? 2 : p >= AT[0] ? 1 : 0);

  track.classList.add("is-tall");
  const trigger = ScrollTrigger.create({
    trigger: track,
    start: "top top+=0",
    end: "bottom bottom",
    onUpdate: (self) => show(at(self.progress)),
    onRefresh: (self) => show(at(self.progress)),
  });

  // A step is also a way to get there: it scrolls to where that step plays.
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      const y = trigger.start + (trigger.end - trigger.start) * (AT[i] + 0.1);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: "smooth" });
    }),
  );
}

/* ---- The line ------------------------------------------------------------------ */

function startLine() {
  const line = document.querySelector<HTMLElement>("[data-line]");
  if (!line || !wants()) return;

  const steps = gsap.utils.toArray<HTMLElement>(line.querySelectorAll("[data-line-step]"));
  line.classList.add("is-armed");

  steps.forEach((step, i) => {
    // The dot lights as its step reaches the reading height.
    ScrollTrigger.create({
      trigger: step,
      start: "top 62%",
      onEnter: () => step.classList.add("is-lit"),
      onLeaveBack: () => step.classList.remove("is-lit"),
    });

    // The segment to the next dot fills between one step and the next.
    const fill = step.querySelector<HTMLElement>("[data-seg-fill]");
    if (!fill || i === steps.length - 1) return;
    gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: step, start: "top 62%", end: () => `+=${steps[i + 1].offsetTop - step.offsetTop}`, scrub: true },
      },
    );
  });
}

/* ---- Only what is on screen moves ------------------------------------------------ */

/**
 * The page has a handful of animations that never stop (the arcs, the giros,
 * the sparks, the sticker). Left running they keep the browser painting under
 * every section the reader is not looking at, which is felt as a heavy scroll.
 * A section out of view pauses them; coming back resumes where they were.
 */
function pauseOffscreen() {
  if (!wants() || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute("data-away", !e.isIntersecting)),
    { rootMargin: "120px 0px" },
  );
  document.querySelectorAll("section, .bz_hero, .bz_brand").forEach((el) => io.observe(el));
}

/* ---- The floating "Afíliate gratis" ------------------------------------------------- */

/**
 * It stays with the reader, except where the page is already asking: while any
 * of the calls to action is on screen (or the footer, which has none), it
 * steps aside, and it comes back as soon as they leave.
 */
function startFab() {
  const fab = document.querySelector<HTMLElement>("[data-fab]");
  if (!fab || !("IntersectionObserver" in window)) return;
  const watched = document.querySelectorAll(".hx_form, .benefits_cta, .bz_flow_cta, .bz_plan_btn, .bz_close_btn, footer");
  const inView = new Set<Element>();
  const apply = () => fab.classList.toggle("is-on", inView.size === 0 && window.scrollY > 200);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    apply();
  });
  watched.forEach((el) => io.observe(el));
  window.addEventListener("scroll", apply, { passive: true });
  apply();
}

/* ---- The name, passing through ---------------------------------------------------- */

/**
 * The bubbles pop when they are seen, the ribbon of logos slides sideways
 * with the page, and the ones marked `turn` roll as it goes by.
 */
function startBrand() {
  const marks = document.querySelectorAll<HTMLElement>("[data-brand]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-seen");
          io.unobserve(e.target);
        }),
      { threshold: 0.4 },
    );
    marks.forEach((m) => io.observe(m));
  } else marks.forEach((m) => m.classList.add("is-seen"));

  if (!wants()) return;
  const ribbon = document.querySelector<HTMLElement>("[data-ribbon]");
  const track = ribbon?.querySelector<HTMLElement>("[data-ribbon-track]");
  if (ribbon && track) {
    gsap.fromTo(
      track,
      { x: () => window.innerWidth * 0.15 },
      {
        x: () => -(track.scrollWidth - window.innerWidth * 0.85),
        ease: "none",
        scrollTrigger: { trigger: ribbon, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      },
    );
  }
  gsap.utils.toArray<HTMLElement>(".bm--turn .bm_body").forEach((el) => {
    gsap.fromTo(el, { rotate: -200 }, { rotate: 160, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/* ---- The wall ------------------------------------------------------------------ */

const PX_PER_SECOND = 22;
const MOBILE = window.matchMedia("(max-width: 767px)");

type Running = { tween: gsap.core.Tween; track: HTMLElement; clones: HTMLElement[]; st: ScrollTrigger };
let running: Running[] = [];

function startWall() {
  const wall = document.querySelector<HTMLElement>("[data-wall]");
  if (!wall || !wants()) return;

  const teardown = () => {
    running.forEach(({ tween, track, clones, st }) => {
      tween.kill();
      st.kill();
      clones.forEach((c) => c.remove());
      gsap.set(track, { clearProps: "transform" });
    });
    running = [];
  };

  const build = () => {
    teardown();
    // A phone gets one still column: three cropped ones sliding past read worse.
    if (MOBILE.matches) return;

    wall.querySelectorAll<HTMLElement>("[data-wall-col]").forEach((col) => {
      const track = col.querySelector<HTMLElement>("[data-wall-track]");
      const original = col.querySelector<HTMLElement>("[data-wall-set]");
      if (!track || !original) return;

      const gap = parseFloat(getComputedStyle(track).rowGap || "0");
      const cycle = original.getBoundingClientRect().height + gap;
      if (cycle <= 0) return;

      const frameHeight = col.getBoundingClientRect().height;
      const clones: HTMLElement[] = [];
      for (let filled = cycle; filled < frameHeight * 2 + cycle; filled += cycle) {
        const clone = original.cloneNode(true) as HTMLElement;
        clone.setAttribute("aria-hidden", "true");
        track.append(clone);
        clones.push(clone);
      }

      const down = col.dataset.dir === "down";
      // The position is always `distance mod cycle`, so nothing restarts and
      // nothing can be out of step with the content after a resize.
      const wrap = gsap.utils.wrap(-cycle, 0);
      const tween = gsap.fromTo(
        track,
        { y: 0 },
        {
          y: down ? cycle : -cycle,
          duration: cycle / PX_PER_SECOND,
          ease: "none",
          repeat: -1,
          modifiers: { y: (v) => `${wrap(parseFloat(v))}px` },
        },
      );
      tween.paused(true);

      const st = ScrollTrigger.create({
        trigger: wall,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => tween.paused(!self.isActive),
      });
      col.addEventListener("pointerenter", () => tween.timeScale(0.25));
      col.addEventListener("pointerleave", () => tween.timeScale(1));

      running.push({ tween, track, clones, st });
    });
    ScrollTrigger.refresh();
  };

  // Measured once the faces are in, and again when the window really changes.
  (document.fonts?.ready ?? Promise.resolve()).then(build);
  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    clearTimeout(timer);
    timer = window.setTimeout(build, 200);
  });
}

/* ---- The questions ---------------------------------------------------------------- */

function startAccordion() {
  const acc = document.querySelector<HTMLElement>("[data-acc]");
  if (!acc) return;
  const items = Array.from(acc.querySelectorAll<HTMLElement>("[data-acc-item]"));

  const set = (item: HTMLElement, open: boolean) => {
    item.toggleAttribute("data-open", open);
    item.querySelector("[data-acc-btn]")?.setAttribute("aria-expanded", String(open));
  };

  items.forEach((item) => {
    item.querySelector("[data-acc-btn]")?.addEventListener("click", () => {
      const open = item.hasAttribute("data-open");
      items.forEach((o) => set(o, o === item ? !open : false));
    });
  });
}
