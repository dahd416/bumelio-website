/**
 * The owner's sign-up, one screen at a time.
 *
 * The same walk the prototype has — account, corporate, brands, branches,
 * first campaign, payment, done — kept in the page and sent nowhere: there is
 * no service to create the business in yet, so nothing leaves the browser.
 * When it exists, `finish()` is where it is called.
 */
type Brand = { n: string; giro: string; city: string };
type Branch = { n: string; brand: number; addr: string };
type Template = { key: string; name: string; text: string; offer: string; note: string };

const LAST = 7;
const STEP_NAMES = ["Tu cuenta", "Corporativo", "Marcas", "Sucursales", "Campaña", "Activación"];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const mxn = (n: number) => `$${n.toLocaleString("es-MX", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} MXN`;
const formatPhone = (v: string) => v.replace(/\D/g, "").slice(0, 10).replace(/(\d{2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(" "));
const passwordOk = (p: string) => p.length >= 8 && /\d/.test(p) && /[A-Za-z]/.test(p);
const strength = (p: string) => {
  let s = 0;
  if (p.length >= 6) s = 1;
  if (p.length >= 8 && /\d/.test(p) && /[A-Za-z]/.test(p)) s = 2;
  if (s === 2 && p.length >= 10) s = 3;
  if (s === 3 && p.length >= 12 && /[^A-Za-z0-9]/.test(p)) s = 4;
  return s;
};

export function startJoin(root: HTMLElement) {
  const $ = <T extends HTMLElement>(sel: string, scope: ParentNode = root) => scope.querySelector<T>(sel)!;
  const price = Number(root.dataset.price ?? 99);
  const templates: Template[] = JSON.parse(root.dataset.templates ?? "[]");
  const giros: [string, string][] = JSON.parse(root.dataset.giros ?? "[]");

  const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
  const bars = [...root.querySelectorAll<HTMLElement>(".reg_progress i")];
  const main = $(".reg_main");

  const params = new URLSearchParams(location.search);
  const state = {
    step: 1,
    t0: Date.now(),
    owner: { name: "", phone: "", email: "", pw: "" },
    corp: { name: "", rfc: "" },
    brands: [{ n: "", giro: giros[0]?.[0] ?? "cafe", city: "" }] as Brand[],
    branches: [{ n: "", brand: 0, addr: "" }] as Branch[],
    tpl: templates[0]?.key ?? "cashback",
    code: (params.get("codigo") ?? "").trim(),
  };

  const showError = (el: HTMLElement, message: string) => {
    const box = el.querySelector<HTMLElement>(".reg_error");
    if (!box) return;
    box.textContent = message;
    box.hidden = !message;
  };

  /* ---- Lists that grow ---- */

  const brandName = (i: number) => state.brands[i]?.n.trim() || `Marca ${i + 1}`;

  const renderBrands = () => {
    $("[data-brands]").innerHTML = state.brands
      .map(
        (b, i) => `
      <div class="reg_card2">
        <div class="reg_card2_top"><span class="reg_card2_n">${i + 1}</span><b>Marca ${i + 1}</b>${state.brands.length > 1 ? `<button class="reg_rm" type="button" data-del-brand="${i}" aria-label="Quitar marca">×</button>` : ""}</div>
        <label class="reg_label" for="m-n${i}">Nombre de la marca</label>
        <input class="reg_input" id="m-n${i}" data-brand="${i}.n" value="${esc(b.n)}" />
        <div class="reg_grid2">
          <div><label class="reg_label" for="m-g${i}">Giro</label>
            <select class="reg_input reg_select" id="m-g${i}" data-brand="${i}.giro">${giros.map(([v, l]) => `<option value="${v}" ${b.giro === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
          <div><label class="reg_label" for="m-c${i}">Ciudad</label>
            <input class="reg_input" id="m-c${i}" data-brand="${i}.city" value="${esc(b.city)}" /></div>
        </div>
      </div>`,
      )
      .join("");
  };

  const renderBranches = () => {
    $("[data-branches]").innerHTML = state.branches
      .map(
        (b, i) => `
      <div class="reg_card2">
        <div class="reg_card2_top"><span class="reg_card2_n">${i + 1}</span><b>Sucursal ${i + 1}</b>${state.branches.length > 1 ? `<button class="reg_rm" type="button" data-del-branch="${i}" aria-label="Quitar sucursal">×</button>` : ""}</div>
        <label class="reg_label" for="s-n${i}">Nombre de la sucursal</label>
        <input class="reg_input" id="s-n${i}" data-branch="${i}.n" value="${esc(b.n)}" placeholder="Ej. Orizaba" />
        ${state.brands.length > 1 ? `<label class="reg_label" for="s-b${i}">Marca</label><select class="reg_input reg_select" id="s-b${i}" data-branch="${i}.brand">${state.brands.map((m, k) => `<option value="${k}" ${b.brand === k ? "selected" : ""}>${esc(brandName(k))}</option>`).join("")}</select>` : ""}
        <label class="reg_label" for="s-a${i}">Dirección</label>
        <input class="reg_input" id="s-a${i}" data-branch="${i}.addr" value="${esc(b.addr)}" placeholder="Calle, número y colonia" autocomplete="street-address" />
      </div>`,
      )
      .join("");
    renderBranchSum();
  };

  const renderBranchSum = () => {
    const n = state.branches.length;
    $("[data-branch-sum]").textContent = `Primer mes gratis. Después, ${n} ${n === 1 ? "sucursal" : "sucursales"} × ${mxn(price)} = ${mxn(n * price)} al mes`;
  };

  const renderTemplates = () => {
    $("[data-templates-list]").innerHTML = templates
      .map(
        (t) => `
      <button class="reg_plan ${state.tpl === t.key ? "is-on" : ""}" type="button" role="radio" aria-checked="${state.tpl === t.key}" data-tpl="${t.key}">
        <span class="reg_plan_top"><b>${esc(t.name)}</b></span>
        <span class="reg_lead" style="margin:0">${esc(t.text)}</span>
      </button>`,
      )
      .join("");
    const t = templates.find((x) => x.key === state.tpl)!;
    $("[data-offer]").textContent = t.offer;
    $("[data-offer-note]").textContent = t.note;
  };

  const renderSummary = () => {
    const n = state.branches.length;
    const sub = n * price;
    $("[data-sum]").innerHTML = `
      <li><span>Corporativo</span><b>${esc(state.corp.name)}</b></li>
      <li><span>Marcas</span><b>${state.brands.length}</b></li>
      <li><span>Primer mes</span><b class="reg_free">Gratis</b></li>
      <li><span>Después: ${n} ${n === 1 ? "sucursal" : "sucursales"} × ${mxn(price)}</span><b>${mxn(sub)}</b></li>
      <li><span>IVA (16%)</span><b>${mxn(sub * 0.16)}</b></li>
      <li><b>Total mensual desde el 2.º mes</b><b>${mxn(sub * 1.16)}</b></li>
      <li class="reg_sum_today"><b>Hoy pagas</b><b>${mxn(0)}</b></li>`;
  };

  /* ---- Moving between steps ---- */

  const go = (n: number) => {
    state.step = Math.min(Math.max(n, 1), LAST);
    steps.forEach((el) => (el.hidden = Number(el.dataset.step) !== state.step));
    const done = state.step === LAST;
    $("[data-count]").textContent = done ? "Negocio activo" : `Paso ${state.step} de 6 · ${STEP_NAMES[state.step - 1]}`;
    bars.forEach((b, i) => b.classList.toggle("is-on", i < state.step || done));
    $(".reg_back").classList.toggle("is-hidden", done);
    main.classList.toggle("is-done", done);

    if (state.step === 3) renderBrands();
    if (state.step === 4) renderBranches();
    if (state.step === 5) renderTemplates();
    if (state.step === 6) {
      renderSummary();
      $<HTMLInputElement>("#p-code").value = state.code;
      $("[data-promo-ok]").hidden = !state.code;
    }
    if (done) {
      $("[data-brand-name]").textContent = state.brands[0].n.trim() || "Tu negocio";
      $("[data-email]").textContent = state.owner.email;
      const secs = Math.max(1, Math.round((Date.now() - state.t0) / 1000));
      $("[data-time]").textContent = secs < 60 ? `${secs} s` : `${Math.floor(secs / 60)} min ${secs % 60} s`;
      $("[data-trial-end]").textContent = new Date(Date.now() + 30 * 86400000).toLocaleDateString("es-MX", { day: "numeric", month: "long" });
      const pin = String(Math.floor(100000 + Math.random() * 900000));
      $("[data-pin]").textContent = `${pin.slice(0, 3)} ${pin.slice(3)}`;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    const focus = steps[state.step - 1].querySelector<HTMLInputElement>("input:not([type=checkbox]):not([readonly])");
    if (focus && !done && !matchMedia("(pointer: coarse)").matches) focus.focus({ preventScroll: true });
  };

  const next = () => {
    const el = steps[state.step - 1];
    showError(el, "");

    if (state.step === 1) {
      const name = $<HTMLInputElement>("#o-name").value.trim();
      const digits = $<HTMLInputElement>("#o-phone").value.replace(/\D/g, "");
      const email = $<HTMLInputElement>("#o-email").value.trim();
      const pw = $<HTMLInputElement>("#o-pw").value;
      if (name.length < 2) return showError(el, "Escribe tu nombre.");
      if (digits.length < 10) return showError(el, "Escribe tu celular a 10 dígitos.");
      if (!/^\S+@\S+\.\S+$/.test(email)) return showError(el, "Revisa tu correo.");
      if (!passwordOk(pw)) return showError(el, "Tu contraseña necesita 8 caracteres, letras y un número.");
      if (!$<HTMLInputElement>("#o-terms").checked) return showError(el, "Acepta los términos para continuar.");
      state.owner = { name, phone: formatPhoneValue(digits), email, pw };
      state.t0 = Date.now();
    } else if (state.step === 2) {
      const name = $<HTMLInputElement>("#c-name").value.trim();
      const rfc = $<HTMLInputElement>("#c-rfc").value.trim().toUpperCase();
      if (name.length < 2) return showError(el, "Escribe el nombre del corporativo.");
      if (!/^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/.test(rfc)) return showError(el, "Revisa el RFC: 12 o 13 caracteres.");
      state.corp = { name, rfc };
    } else if (state.step === 3) {
      const bad = state.brands.find((b) => b.n.trim().length < 2 || !b.city.trim());
      if (bad) return showError(el, "Falta el nombre o la ciudad de una marca.");
    } else if (state.step === 4) {
      const bad = state.branches.findIndex((b) => b.n.trim().length < 2 || b.addr.trim().length < 5);
      if (bad >= 0) return showError(el, `Falta el nombre o la dirección de la sucursal ${bad + 1}.`);
    } else if (state.step === 6) {
      finish();
    }
    go(state.step + 1);
  };

  const formatPhoneValue = (digits: string) => formatPhone(digits);

  /** Where the business would be created. Nothing is sent yet. */
  const finish = () => undefined;

  /* ---- Wiring ---- */

  root.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", next));
  $(".reg_back").addEventListener("click", () => (state.step === 1 ? void (location.href = "/negocios/") : go(state.step - 1)));
  const form = $<HTMLFormElement>("form");
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("keydown", (e) => {
    const t = e.target as HTMLElement;
    if (e.key === "Enter" && state.step < LAST && t.tagName === "INPUT") {
      e.preventDefault();
      next();
    }
  });

  const phone = $<HTMLInputElement>("#o-phone");
  phone.addEventListener("input", () => (phone.value = formatPhone(phone.value)));

  const pw = $<HTMLInputElement>("#o-pw");
  $("[data-eye]").addEventListener("click", () => (pw.type = pw.type === "password" ? "text" : "password"));
  pw.addEventListener("input", () => {
    const s = strength(pw.value);
    $("[data-meter]")
      .querySelectorAll("i")
      .forEach((bar, i) => (bar.className = i < s ? `is-on s${s}` : ""));
    $("[data-meter-text]").textContent = pw.value ? ["", "Muy débil", "Débil", "Buena", "Excelente"][s] || "Muy débil" : "Mínimo 8 caracteres, con letras y un número";
  });

  $<HTMLInputElement>("#c-name").addEventListener("input", (e) => {
    $("[data-corp-name]").textContent = (e.target as HTMLInputElement).value.trim() || "Tu corporativo";
  });

  $("[data-add-brand]").addEventListener("click", () => {
    state.brands.push({ n: "", giro: giros[0]?.[0] ?? "cafe", city: state.brands[0]?.city ?? "" });
    renderBrands();
  });
  $("[data-add-branch]").addEventListener("click", () => {
    state.branches.push({ n: "", brand: 0, addr: "" });
    renderBranches();
  });

  // Fields inside the lists are drawn again whenever the list changes, so they
  // are read through one delegated listener rather than bound one by one.
  root.addEventListener("input", (e) => {
    const t = e.target as HTMLInputElement | HTMLSelectElement;
    const b = t.dataset.brand;
    const r = t.dataset.branch;
    if (b) {
      const [i, k] = b.split(".");
      (state.brands[Number(i)] as Record<string, string>)[k] = t.value;
    } else if (r) {
      const [i, k] = r.split(".");
      const row = state.branches[Number(i)] as unknown as Record<string, string | number>;
      row[k] = k === "brand" ? Number(t.value) : t.value;
    }
  });

  root.addEventListener("click", (e) => {
    const t = (e.target as Element).closest<HTMLElement>("[data-del-brand],[data-del-branch],[data-tpl]");
    if (!t) return;
    if (t.dataset.delBrand) {
      const i = Number(t.dataset.delBrand);
      state.brands.splice(i, 1);
      state.branches.forEach((br) => (br.brand = br.brand === i ? 0 : br.brand > i ? br.brand - 1 : br.brand));
      renderBrands();
    } else if (t.dataset.delBranch) {
      state.branches.splice(Number(t.dataset.delBranch), 1);
      renderBranches();
    } else if (t.dataset.tpl) {
      state.tpl = t.dataset.tpl;
      renderTemplates();
    }
  });

  $("[data-apply]").addEventListener("click", () => {
    state.code = $<HTMLInputElement>("#p-code").value.trim();
    $("[data-promo-ok]").hidden = !state.code;
  });

  // What the owner typed in the opening of /negocios, if they came from there.
  try {
    const raw = sessionStorage.getItem("bumelio.afiliar");
    if (raw) {
      sessionStorage.removeItem("bumelio.afiliar");
      const d = JSON.parse(raw) as { brand?: string; city?: string; phone?: string };
      if (d.phone) phone.value = formatPhone(d.phone);
      if (d.brand) state.brands[0].n = d.brand.slice(0, 60);
      if (d.city) state.brands[0].city = d.city.slice(0, 40);
    }
  } catch {
    /* Nothing to fill in. */
  }

  go(1);
}
