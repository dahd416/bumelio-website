/**
 * The user's sign-up, one screen at a time.
 *
 * The same walk the prototype has — phone, code, access, plan, payment (Pro
 * only), done — kept in the page and sent nowhere: there is no account to
 * create yet, so nothing leaves the browser. When the real service exists,
 * `finish()` is where it is called.
 */
type Plan = "pro" | "free";

const LAST = 6;

const formatPhone = (digits: string) => digits.replace(/\D/g, "").slice(0, 10).replace(/(\d{2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(" "));

const strength = (p: string) => {
  let s = 0;
  if (p.length >= 6) s = 1;
  if (p.length >= 8 && /\d/.test(p) && /[A-Za-z]/.test(p)) s = 2;
  if (s === 2 && p.length >= 10) s = 3;
  if (s === 3 && p.length >= 12 && /[^A-Za-z0-9]/.test(p)) s = 4;
  return s;
};

const passwordOk = (p: string) => p.length >= 8 && /\d/.test(p) && /[A-Za-z]/.test(p);

export function startSignup(root: HTMLElement) {
  const $ = <T extends HTMLElement>(sel: string, scope: ParentNode = root) => scope.querySelector<T>(sel)!;
  const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
  const bars = [...root.querySelectorAll<HTMLElement>(".reg_progress i")];
  const count = $("[data-count]");
  const main = $(".reg_main");

  const params = new URLSearchParams(location.search);
  const state = { step: 1, phone: "", name: "", plan: (params.get("plan") === "free" ? "free" : "pro") as Plan, t0: Date.now() };

  const phone = $<HTMLInputElement>("#r-phone");
  const code = $<HTMLInputElement>("#r-code");
  const name = $<HTMLInputElement>("#r-name");
  const pw = $<HTMLInputElement>("#r-pw");
  const terms = $<HTMLInputElement>("#r-terms");

  const showError = (stepEl: HTMLElement, message: string) => {
    const el = stepEl.querySelector<HTMLElement>(".reg_error:not(.reg_store_note)");
    if (!el) return;
    el.textContent = message;
    el.hidden = !message;
  };

  const renderPlans = () => {
    root.querySelectorAll<HTMLElement>("[data-plan]").forEach((el) => {
      const on = el.dataset.plan === state.plan;
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-checked", String(on));
    });
    $("[data-plan-label]").textContent = state.plan === "pro" ? "Continuar al pago" : "Crear mi cuenta";
  };

  const go = (n: number) => {
    state.step = Math.min(Math.max(n, 1), LAST);
    steps.forEach((el) => (el.hidden = Number(el.dataset.step) !== state.step));
    const done = state.step === LAST;
    count.textContent = done ? "Cuenta creada" : `Paso ${state.step} de 5`;
    bars.forEach((b, i) => b.classList.toggle("is-on", i < state.step || done));
    $(".reg_back").classList.toggle("is-hidden", done);
    main.classList.toggle("is-done", done);

    if (done) {
      $("[data-name]").textContent = state.name || "amig@";
      $("[data-plan-name]").textContent = state.plan === "pro" ? "Pro" : "gratis";
      const secs = Math.max(1, Math.round((Date.now() - state.t0) / 1000));
      $("[data-time]").textContent = secs < 60 ? `${secs} s` : `${Math.floor(secs / 60)} min ${secs % 60} s`;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    const focus = steps[state.step - 1].querySelector<HTMLInputElement>("input:not([type=checkbox])");
    if (focus && !done && !matchMedia("(pointer: coarse)").matches) focus.focus({ preventScroll: true });
  };

  const next = () => {
    const el = steps[state.step - 1];
    showError(el, "");

    if (state.step === 1) {
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10) return showError(el, "Escribe tu celular a 10 dígitos.");
      state.phone = formatPhone(digits);
      state.t0 ||= Date.now();
      $("[data-phone]").textContent = `+52 ${state.phone}`;
    } else if (state.step === 2) {
      if (code.value.replace(/\D/g, "").length < 6) return showError(el, "Escribe el código de 6 dígitos.");
    } else if (state.step === 3) {
      const n = name.value.trim();
      if (n.length < 2) return showError(el, "Escribe tu nombre.");
      if (!passwordOk(pw.value)) return showError(el, "Tu contraseña necesita 8 caracteres, letras y un número.");
      if (!terms.checked) return showError(el, "Acepta los términos para continuar.");
      state.name = n;
    } else if (state.step === 4) {
      return go(state.plan === "pro" ? 5 : LAST);
    }
    go(state.step + 1);
  };

  const back = () => {
    if (state.step === 1) return void (location.href = "/");
    go(state.step === LAST ? 4 : state.step - 1);
  };

  root.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", next));
  $(".reg_back").addEventListener("click", back);
  root.querySelector("form")!.addEventListener("submit", (e) => e.preventDefault());
  root.querySelector("form")!.addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Enter" && state.step < LAST && state.step !== 4) {
      e.preventDefault();
      next();
    }
  });

  phone.addEventListener("input", () => (phone.value = formatPhone(phone.value)));
  code.addEventListener("input", () => {
    code.value = code.value.replace(/\D/g, "").slice(0, 6);
    if (code.value.length === 6) next();
  });
  $("[data-demo-code]").addEventListener("click", () => {
    code.value = "123456";
    next();
  });

  $("[data-eye]").addEventListener("click", () => (pw.type = pw.type === "password" ? "text" : "password"));
  pw.addEventListener("input", () => {
    const s = strength(pw.value);
    const meter = $("[data-meter]");
    meter.querySelectorAll("i").forEach((bar, i) => {
      bar.className = i < s ? `is-on s${s}` : "";
    });
    $("[data-meter-text]").textContent = pw.value ? ["", "Muy débil", "Débil", "Buena", "Excelente"][s] || "Muy débil" : "Mínimo 8 caracteres, con letras y un número";
  });

  root.querySelectorAll<HTMLElement>("[data-plan]").forEach((el) =>
    el.addEventListener("click", () => {
      state.plan = el.dataset.plan as Plan;
      renderPlans();
    }),
  );

  root.querySelectorAll("[data-store]").forEach((b) =>
    b.addEventListener("click", () => {
      const note = $<HTMLElement>(".reg_store_note");
      note.hidden = false;
    }),
  );

  renderPlans();
  go(1);
}
