// Conversion workshop: unit changes taught with conversion factors, the method used in class.
// A problem is a quantity plus a chain of factors; the student builds each factor, then computes.
window.TALLER = function (api) {
  const { S, save, addXp, render, nums } = api;
  const { LADDERS } = window.FMT;
  S.conv = S.conv || { stars: {}, kinds: {} };

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[rnd(0, arr.length - 1)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NB = " ", TH = " ";
  const exact = (n) => Number(n.toPrecision(10));
  const close = (v, a) => Math.abs(v - a) <= Math.abs(a) * 1e-6 + 1e-12;

  // Spanish number: decimal comma, thin space every three digits, never exponent form.
  function nice(n) {
    n = exact(n);
    let s = String(n);
    if (s.includes("e")) s = n.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 14 });
    let [i, d] = s.split(".");
    if (i.replace("-", "").length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, TH);
    return d ? `${i},${d}` : i;
  }
  const one = (u, c) => (u === "días" && c === 1 ? "día" : u);
  const utext = (top, bot) => (bot ? `${top}/${bot}` : top);
  const frac = (top, bot, cls) => `<span class="frac ${cls || ""}"><span>${top}</span><span>${bot}</span></span>`;

  /* ---------- problem model ---------- */
  // Factor: swaps unit `have` for `want`, knowing that 1 big = n small. pos says where `have` sits in the quantity.
  function F(have, want, big, n, alts, pos, note) {
    return { have, want, big, small: have === big ? want : have, n, alts: alts || [], pos: pos || "num", note: note || "" };
  }
  const cnt = (f, unit) => (unit === f.big ? 1 : f.n);
  const tb = (f) => (f.pos === "num" ? [f.want, f.have] : [f.have, f.want]);
  const mult = (f, n) => { const [t, b] = tb(f), c = (u) => (u === f.big ? 1 : (n == null ? f.n : n)); return c(t) / c(b); };
  function P(kind, x, top, bot, facs) {
    let rTop = top, rBot = bot, ans = x;
    facs.forEach((f) => { if (f.pos === "num") rTop = f.want; else rBot = f.want; ans *= mult(f); });
    return { kind, x, top, bot, facs, rTop, rBot, ans: exact(ans) };
  }

  const NOTE = { sup: "En superficie cada escalón vale 100: dos ceros por escalón.", vol: "En volumen cada escalón vale 1000: tres ceros por escalón.",
    lin: "Cuenta los escalones: un cero por cada uno.", h: "1 h = 60 min y 1 min = 60 s; por eso 1 h = 3600 s." };
  const UP = [164, 250, 5400, 2130, 6500, 37, 820, 4700, 75, 12.5], DOWN = [0.5, 0.7, 1.5, 2.3, 3, 4.5, 12, 0.85, 0.45, 7];

  function ladder(kind, easy) {
    const L = kind === "lin" ? pick(LADDERS.slice(0, 3)) : LADDERS[kind === "sup" ? 3 : 4];
    const lo = kind === "lin" ? 0 : kind === "sup" ? 2 : 3;
    const maxJ = kind === "lin" ? (easy ? 2 : 4) : (easy ? 1 : 2);
    let i = rnd(lo, 6), j;
    do { j = rnd(Math.max(lo, i - maxJ), Math.min(6, i + maxJ)); } while (j === i);
    const steps = Math.abs(j - i), n = Math.pow(L.step, steps);
    const alts = kind === "lin" ? [n * 10, n > 10 ? n / 10 : n * 100] : [Math.pow(10, steps), kind === "sup" ? n * 10 : Math.pow(100, steps)];
    return P(kind, pick(j > i ? DOWN : UP), L.units[i], null, [F(L.units[i], L.units[j], L.units[Math.min(i, j)], n, alts, "num", NOTE[kind])]);
  }
  const T = (kind, values, top, bot, facs) => () => P(kind, pick(values), top, bot, facs());
  const kg = (have) => F(have, have === "g" ? "kg" : "g", "kg", 1000, [100, 10]);
  const BRIDGE = "Los puentes son 1 L = 1 dm³ y 1 mL = 1 cm³.";

  const VOLCAP = [
    T("volcap", [300, 6500, 750, 40], "cm³", null, () => [F("cm³", "mL", "mL", 1, [1000], "num", BRIDGE), F("mL", "L", "L", 1000, [100, 10])]),
    T("volcap", [470, 250, 1500, 33], "mL", null, () => [F("mL", "L", "L", 1000, [100, 10]), F("L", "dm³", "L", 1, [1000], "num", BRIDGE)]),
    T("volcap", [3.5, 0.25, 1.2, 0.08], "dm³", null, () => [F("dm³", "L", "L", 1, [1000], "num", BRIDGE), F("L", "mL", "L", 1000, [100, 10])]),
    T("volcap", [0.5, 2, 0.33, 1.5], "L", null, () => [F("L", "mL", "L", 1000, [100, 10]), F("mL", "cm³", "mL", 1, [1000], "num", BRIDGE)]),
    T("volcap", [230, 75, 12.5], "mL", null, () => [F("mL", "cm³", "mL", 1, [1000, 10], "num", BRIDGE)]),
    T("volcap", [4.5, 0.6, 18], "dm³", null, () => [F("dm³", "L", "L", 1, [1000, 10], "num", BRIDGE)]),
    T("volcap", [250, 0.8, 2.5, 12], "m³", null, () => [F("m³", "L", "m³", 1000, [100, 1], "num", "1 m³ = 1000 dm³, y cada dm³ es 1 L.")]),
    T("volcap", [0.8, 500, 3500, 60], "L", null, () => [F("L", "m³", "m³", 1000, [100, 1], "num", "1 m³ = 1000 dm³, y cada dm³ es 1 L.")]),
  ];
  const TIME = [
    T("tiempo", [0.5, 1.5, 2, 2.5, 4.5], "h", null, () => [F("h", "s", "h", 3600, [60, 100], "num", NOTE.h)]),
    T("tiempo", [0.25, 1.5, 3, 2.5], "h", null, () => [F("h", "min", "h", 60, [100, 3600])]),
    T("tiempo", [2, 4.5, 12, 0.5], "min", null, () => [F("min", "s", "min", 60, [100, 3600])]),
    T("tiempo", [900, 150, 5400, 45], "s", null, () => [F("s", "min", "min", 60, [100, 3600])]),
    T("tiempo", [15, 45, 90, 150], "min", null, () => [F("min", "h", "h", 60, [100, 3600])]),
    T("tiempo", [1800, 5400, 7200, 900], "s", null, () => [F("s", "h", "h", 3600, [60, 100], "num", NOTE.h)]),
    T("tiempo", [3, 6, 0.5, 2], "días", null, () => [F("días", "h", "días", 24, [12, 60])]),
    T("tiempo", [3, 6, 0.5, 2], "días", null, () => [F("días", "h", "días", 24, [12, 60]), F("h", "s", "h", 3600, [60, 100], "num", NOTE.h)]),
  ];
  const hs = (have) => F(have, have === "h" ? "s" : "h", "h", 3600, [60, 100], "den", NOTE.h);
  const VEL = [
    T("vel", [18, 36, 54, 72, 90, 108, 126, 45], "km", "h", () => [F("km", "m", "km", 1000, [100, 10]), hs("h")]),
    T("vel", [5, 10, 15, 20, 25, 30, 12.5], "m", "s", () => [F("m", "km", "km", 1000, [100, 10]), hs("s")]),
    T("vel", [120, 300, 600, 900], "cm", "min", () => [F("cm", "m", "m", 100, [10, 1000]), F("min", "s", "min", 60, [100, 3600], "den")]),
    T("vel", [50, 100, 250, 500], "m", "min", () => [F("m", "km", "km", 1000, [100, 10]), F("min", "h", "h", 60, [100, 3600], "den")]),
    T("vel", [300000, 7.9, 30], "km", "s", () => [F("km", "m", "km", 1000, [100, 10])]),
  ];
  const M3 = "1 m³ = 1 000 000 cm³ (100 · 100 · 100).";
  const COMP = [
    T("comp", [1.2, 0.9, 2.7, 7.9, 13.6, 0.8, 4], "g", "cm³", () => [kg("g"), F("cm³", "m³", "m³", 1e6, [100, 1000], "den", M3)]),
    T("comp", [2500, 7800, 1000, 920, 13600, 2700], "kg", "m³", () => [kg("kg"), F("m³", "cm³", "m³", 1e6, [100, 1000], "den", M3)]),
    T("comp", [1.3, 0.8, 13.6], "g", "mL", () => [kg("g"), F("mL", "L", "L", 1000, [100, 10], "den")]),
    T("comp", [1.3, 0.8, 8], "g", "cm³", () => [kg("g"), F("cm³", "L", "L", 1000, [100, 1e6], "den", "1 L = 1 dm³ = 1000 cm³.")]),
    T("comp", [2.5, 1.2, 0.9], "kg", "dm³", () => [kg("kg"), F("dm³", "mL", "dm³", 1000, [100, 1], "den", "1 dm³ = 1 L = 1000 mL.")]),
    T("comp", [60, 25, 8], "kg", "m²", () => [kg("kg"), F("m²", "cm²", "m²", 10000, [100, 1000], "den", NOTE.sup)]),
    T("comp", [9, 250, 0.5], "g", "cm²", () => [kg("g"), F("cm²", "m²", "m²", 10000, [100, 1000], "den", NOTE.sup)]),
    T("comp", [125, 3.2, 40], "g", "cm", () => [F("g", "mg", "g", 1000, [100, 10]), F("cm", "mm", "cm", 10, [100, 1000], "den")]),
    T("comp", [0.8, 2.5, 12], "kg", "m", () => [kg("kg"), F("m", "cm", "m", 100, [10, 1000], "den")]),
    T("comp", [500, 250, 80], "mg", "L", () => [F("mg", "kg", "kg", 1e6, [1000, 100], "num", "1 kg = 1000 g y 1 g = 1000 mg."), F("L", "m³", "m³", 1000, [100, 1], "den")]),
  ];
  const KINDS = {
    lin: ["Longitud, masa y capacidad", (e) => ladder("lin", e)], sup: ["Superficie", (e) => ladder("sup", e)], vol: ["Volumen", (e) => ladder("vol", e)],
    volcap: ["Volumen y capacidad", (e) => pick(e ? VOLCAP.slice(4) : VOLCAP)()], tiempo: ["Tiempo", (e) => pick(e ? TIME.slice(0, 5) : TIME)()],
    vel: ["Velocidad", (e) => pick(e ? VEL.slice(0, 2) : VEL)()], comp: ["Densidad y otras unidades compuestas", (e) => pick(e ? COMP.slice(0, 2) : COMP)()],
  };
  const ex = (kind, x, top, bot, facs) => P(kind, x, top, bot, facs);
  const LEVELS = [
    { id: "lin", sub: "km, hg, cL… de 10 en 10", rule: ["Entre una unidad y la siguiente hay un salto de <b>10</b>.", "Cuenta los escalones que separan las dos unidades: 1 escalón = 10, 2 = 100, 3 = 1000.", "En el factor, la unidad <b>grande</b> lleva un 1 y la pequeña lleva el 1 con tantos ceros como escalones."],
      strip: 0, ex: ex("lin", 164, "dm", null, [F("dm", "hm", "hm", 1000)]) },
    { id: "sup", sub: "m², cm²… de 100 en 100", rule: ["Las unidades con <b>²</b> van de <b>100 en 100</b>: dos ceros por escalón.", "1 m² = 100 dm² = 10 000 cm².", "El fallo más típico es usar 10 como en la longitud."],
      strip: 3, ex: ex("sup", 0.53, "m²", null, [F("m²", "cm²", "m²", 10000)]) },
    { id: "vol", sub: "m³, cm³… de 1000 en 1000", rule: ["Las unidades con <b>³</b> van de <b>1000 en 1000</b>: tres ceros por escalón.", "1 m³ = 1000 dm³ = 1 000 000 cm³.", "Por eso los números de volumen crecen tan deprisa."],
      strip: 4, ex: ex("vol", 12, "m³", null, [F("m³", "cm³", "m³", 1e6)]) },
    { id: "volcap", sub: "Litros y cm³: los dos puentes", rule: ["Hay dos puentes entre volumen y capacidad: <b>1 L = 1 dm³</b> y <b>1 mL = 1 cm³</b>.", "Primero cruzas el puente y luego usas la escalera que ya conoces.", "Para cantidades grandes: 1 m³ = 1000 L."],
      ex: ex("volcap", 300, "cm³", null, [F("cm³", "mL", "mL", 1), F("mL", "L", "L", 1000)]) },
    { id: "tiempo", sub: "Horas, minutos, segundos y días", rule: ["El tiempo <b>no</b> va de 10 en 10.", "1 h = 60 min · 1 min = 60 s · 1 h = 3600 s · 1 día = 24 h.", "Nunca uses 100: una hora no tiene 100 minutos."],
      ex: ex("tiempo", 2.5, "h", null, [F("h", "s", "h", 3600)]) },
    { id: "vel", sub: "km/h, m/s: dos factores", rule: ["Dos unidades, <b>dos factores</b>: uno para la de arriba y otro para la de abajo.", "La unidad de abajo solo se tacha si en su factor aparece <b>arriba</b>.", "Comprobación rápida: de km/h a m/s el número se divide entre 3,6; de m/s a km/h se multiplica por 3,6."],
      ex: ex("vel", 90, "km", "h", [F("km", "m", "km", 1000), hs("h")]) },
    { id: "comp", sub: "g/cm³, kg/m³ y parecidas", rule: ["Es lo mismo que la velocidad: un factor para la masa y otro para la unidad de abajo.", "Cuidado con el volumen: 1 m³ = 1 000 000 cm³.", "Comprobación rápida: de g/cm³ a kg/m³ el número se multiplica por 1000."],
      ex: ex("comp", 1.2, "g", "cm³", [kg("g"), F("cm³", "m³", "m³", 1e6, [], "den")]) },
    { id: "reto", title: "Reto final", sub: "Todo mezclado y sin ayuda", count: 8, guided: 0, rule: ["Aquí se mezclan todos los tipos, como en el examen.", "Antes de calcular, pregúntate: ¿qué tipo de unidad es? ¿Cuánto vale cada escalón?", "Si fallas, lo montamos paso a paso."] },
  ];
  LEVELS.forEach((l) => { if (!l.title) l.title = KINDS[l.id][0]; });
  const makeFor = (lv, i) => (lv.id === "reto" ? KINDS[Object.keys(KINDS)[i % 7]][1](false) : KINDS[lv.id][1](i < 3));

  /* ---------- rendering ---------- */
  function chain(p, placed, res, cur) {
    const qs = { top: false, bot: false }, ws = p.facs.map(() => false);
    for (let j = 0; j < placed; j++) {
      const f = p.facs[j];
      if (f.pos === "num" && !qs.top && p.top === f.have) qs.top = true;
      else if (f.pos === "den" && !qs.bot && p.bot === f.have) qs.bot = true;
      else { const k = p.facs.findIndex((g, i) => i < j && !ws[i] && g.pos === f.pos && g.want === f.have); if (k >= 0) ws[k] = true; }
    }
    const u = (unit, st) => (st ? `<s>${unit}</s>` : unit);
    let h = `<span class="cv-q">${nice(p.x)}${NB}${p.bot ? frac(u(p.top, qs.top), u(p.bot, qs.bot), "units") : u(one(p.top, p.x), qs.top)}</span>`;
    p.facs.forEach((f, j) => {
      h += `<span class="cv-op">·</span>`;
      if (j >= placed) { h += frac("?", "?", "slot" + (j === cur ? " cur" : "")); return; }
      const part = (unit) => `${nice(cnt(f, unit))}${NB}${u(one(unit, cnt(f, unit)), unit === f.have || ws[j])}`;
      const [t, b] = tb(f);
      h += frac(part(t), part(b));
    });
    return `<div class="cv-chain">${h}<span class="cv-op">=</span><span class="cv-res">${res == null ? "?" : nice(res)}${NB}${utext(p.rTop, p.rBot)}</span></div>`;
  }
  function options(f) {
    const [top, bot] = tb(f);
    const mk = (t, b, n, type) => ({ t, b, tc: t === f.big ? 1 : n, bc: b === f.big ? 1 : n, type });
    const o = [mk(top, bot, f.n, "ok"), mk(bot, top, f.n, "inv")];
    f.alts.filter((a) => a !== f.n).slice(0, 2).forEach((a) => o.push(mk(top, bot, a, "alt")));
    return shuffle(o);
  }
  const eq = (f) => `1 ${one(f.big, 1)} = ${nice(f.n)} ${f.small}`;
  function whyWrong(f, type) {
    if (type === "alt") return `Esa equivalencia no es correcta: <b>${eq(f)}</b>. ${f.note}`;
    return f.pos === "num"
      ? `Así no se tacha nada. Quieres quitar <b>${f.have}</b>, así que <b>${f.have}</b> tiene que ir <b>abajo</b> en el factor, y <b>${f.want}</b> arriba.`
      : `Así no se tacha nada. <b>${f.have}</b> está abajo (dividiendo), así que en el factor tiene que ir <b>arriba</b>, y <b>${f.want}</b> abajo.`;
  }
  function opText(p) {
    let s = nice(p.x), ops = 0;
    p.facs.forEach((f) => { const [t, b] = tb(f), tc = cnt(f, t), bc = cnt(f, b); if (tc !== 1) { s += ` × ${nice(tc)}`; ops++; } if (bc !== 1) { s += ` ÷ ${nice(bc)}`; ops++; } });
    return ops ? `Ahora calcula: <b>${s}</b>` : "Aquí el número no cambia: solo cambia el nombre de la unidad.";
  }
  // Recognise the usual mistakes so the feedback names what went wrong.
  function diagnose(p, v) {
    for (const f of p.facs) for (const a of f.alts) if (a !== f.n && close(v, p.ans / mult(f) * mult(f, a))) return `Has usado 1 ${one(f.big, 1)} = ${nice(a)} ${f.small}, pero <b>${eq(f)}</b>. ${f.note}`;
    const k = p.facs.length;
    for (let m = 1; m < 1 << k; m++) {
      let val = p.x; const inv = [];
      p.facs.forEach((f, i) => { if (m >> i & 1) { val /= mult(f); inv.push(`${f.have} → ${f.want}`); } else val *= mult(f); });
      if (close(v, val)) return `Has hecho la operación al revés en el cambio ${inv.join(" y en ")}${inv.length > 1 ? "" : `: has ${mult(p.facs[Math.log2(m)]) > 1 ? "dividido donde tocaba multiplicar" : "multiplicado donde tocaba dividir"}`}.`;
    }
    const lg = Math.log10(v / p.ans), r = Math.round(lg);
    if (v > 0 && r !== 0 && Math.abs(lg - r) < 1e-6) return `Las cifras están bien, pero la coma está ${Math.abs(r)} ${Math.abs(r) === 1 ? "lugar" : "lugares"} demasiado a la ${r > 0 ? "derecha" : "izquierda"}. Cuenta los ceros con calma.`;
    return "El resultado no coincide. Vamos a ver de dónde sale.";
  }

  /* ---------- one problem ---------- */
  function play(p, box, guided, done) {
    let first = true, mode = guided ? "fac" : "free", placed = guided ? 0 : p.facs.length, tries = 0, opts = null, wrong = {}, msg = "", ok = false;
    const stmt = `<div class="q">Convierte ${nice(p.x)} ${utext(one(p.top, p.x), p.bot)} a ${utext(p.rTop, p.rBot)}.</div>`;
    const input = `<div class="numrow"><input id="cvi" inputmode="text" autocomplete="off" aria-label="Tu resultado" placeholder="Tu resultado"><b>${utext(p.rTop, p.rBot)}</b></div><p class="hint">Vale 30000, 30 000 o 30.000. Los decimales, con coma.</p>`;
    function draw() {
      let h = stmt;
      if (mode === "free") {
        h += `${input}<div id="cvm">${msg}</div><div class="qact"><button class="btn ghost" id="cvh">Montarlo paso a paso</button><button class="btn" id="cvc">Comprobar</button></div>`;
      } else if (mode === "fac") {
        const f = p.facs[placed]; opts = opts || options(f);
        h += chain(p, placed, null, placed);
        h += `<p class="cv-ask">Factor ${p.facs.length > 1 ? placed + 1 + " de " + p.facs.length : ""}: cambia <b>${f.have}</b> por <b>${f.want}</b>. ¿Qué fracción lo consigue?</p>
          <div class="fopts">${opts.map((o, i) => `<button class="fopt ${wrong[i] ? "wrong" : ""}" data-i="${i}" ${wrong[i] ? "disabled" : ""}>${frac(`${nice(o.tc)}${NB}${one(o.t, o.tc)}`, `${nice(o.bc)}${NB}${one(o.b, o.bc)}`)}</button>`).join("")}</div><div id="cvm">${msg}</div>`;
      } else if (mode === "calc") {
        h += `${chain(p, placed, null)}<p class="cv-ask">Las unidades ya están tachadas. ${opText(p)}</p>${input}<div id="cvm">${msg}</div><div class="qact"><button class="btn" id="cvc">Comprobar</button></div>`;
      } else {
        h += `${chain(p, p.facs.length, p.ans)}<div class="fb ${ok ? "ok" : "no"}" role="status"><b>${ok ? (first ? "¡Correcto a la primera!" : "¡Correcto!") : "Esta vez no ha salido."}</b>${nice(p.x)} ${utext(p.top, p.bot)} = ${nice(p.ans)} ${utext(p.rTop, p.rBot)}. ${ok ? "" : "Fíjate en cómo se tachan las unidades y repite la cuenta."}</div>
          <div class="qact"><button class="btn" id="cvn">Siguiente</button></div>`;
      }
      box.innerHTML = h;
      const inp = box.querySelector("#cvi");
      if (inp) { inp.focus(); inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); check(inp.value); } }; box.querySelector("#cvc").onclick = () => check(inp.value); }
      const help = box.querySelector("#cvh"); if (help) help.onclick = toSteps;
      box.querySelectorAll(".fopt").forEach((b) => b.onclick = () => choose(+b.dataset.i));
      const nx = box.querySelector("#cvn"); if (nx) { nx.focus(); nx.onclick = () => done(first && ok); }
    }
    function toSteps() { first = false; mode = "fac"; placed = 0; opts = null; wrong = {}; msg = ""; draw(); }
    function choose(i) {
      const o = opts[i], f = p.facs[placed];
      if (o.type !== "ok") { first = false; wrong[i] = 1; msg = `<div class="fb no" role="status">${whyWrong(f, o.type)}</div>`; return draw(); }
      placed++; opts = null; wrong = {}; msg = "";
      if (placed === p.facs.length) mode = "calc";
      draw();
    }
    function check(text) {
      const vals = nums(text); if (!vals.length) { msg = `<div class="fb no" role="status">Escribe solo el número, sin la unidad.</div>`; return draw(); }
      if (vals.some((v) => close(v, p.ans))) { ok = true; mode = "done"; return draw(); }
      first = false; tries++;
      const why = diagnose(p, vals[0]);
      if (mode === "free") { msg = `<div class="fb no" role="status"><b>Todavía no.</b>${why} Te ayudo a montarlo.</div>`; draw(); box.querySelector("#cvc").remove(); box.querySelector("#cvh").className = "btn"; box.querySelector("#cvi").disabled = true; box.querySelector("#cvh").focus(); return; }
      if (tries >= 2) { mode = "done"; return draw(); }
      msg = `<div class="fb no" role="status"><b>Casi.</b>${why} Prueba otra vez.</div>`; draw();
    }
    draw();
  }
  // Never repeat a statement already seen in the current run.
  function fresh(seen, make) { let p, k, n = 0; do { p = make(); k = `${p.x} ${p.top}/${p.bot}>${p.rTop}/${p.rBot}`; } while (seen[k] && ++n < 20); seen[k] = 1; return p; }
  function stat(kind, first) { const k = S.conv.kinds[kind] || { ok: 0, n: 0 }; k.n++; if (first) k.ok++; S.conv.kinds[kind] = k; addXp(first ? 10 : 4); }

  /* ---------- screens ---------- */
  const stars = (n) => `<span class="stars" aria-label="${n || 0} de 3 estrellas">${"★".repeat(n || 0)}<i>${"★".repeat(3 - (n || 0))}</i></span>`;
  const strip = (i) => { const L = LADDERS[i], lo = i === 0 ? 0 : i === 3 ? 2 : 3; return `<div class="cv-strip">${L.units.slice(lo).map((u) => `<b>${u}</b>`).join(`<span>×${nice(L.step)}</span>`)}</div><p class="hint">Hacia la derecha multiplicas; hacia la izquierda divides.</p>`; };
  const METHOD = P("vel", 72, "km", "h", [F("km", "m", "km", 1000), hs("h")]);

  function home() {
    const weak = Object.keys(S.conv.kinds).filter((k) => S.conv.kinds[k].n >= 3).sort((a, b) => S.conv.kinds[a].ok / S.conv.kinds[a].n - S.conv.kinds[b].ok / S.conv.kinds[b].n)[0];
    const w = weak && S.conv.kinds[weak];
    render(`<a class="back" href="#/">← Inicio</a>
      <div class="topic-head" style="--tc:#ffb38a"><div class="big">Cv</div><div><h1>Taller de conversiones</h1><p class="muted">Cambiar de unidades con factores de conversión, de lo fácil a lo difícil.</p></div></div>
      <section class="sheet cv-method"><h2>El método, siempre igual</h2>
        <ol><li>Escribe el dato <b>con su unidad</b>.</li><li>Multiplica por una fracción: la unidad que quieres <b>quitar</b> va en el lado contrario para que se tache.</li><li>Pon los números de la equivalencia (1 km = 1000 m).</li><li>Tacha las unidades repetidas y haz la cuenta.</li></ol>
        ${chain(METHOD, 2, METHOD.ans)}
        <details><summary>Chuleta de equivalencias</summary><ul><li>Longitud, masa y capacidad: de 10 en 10 (k, h, da, unidad, d, c, m).</li><li>Superficie (²): de 100 en 100. Volumen (³): de 1000 en 1000.</li><li>1 L = 1 dm³ · 1 mL = 1 cm³ · 1 m³ = 1000 L.</li><li>1 h = 60 min = 3600 s · 1 min = 60 s · 1 día = 24 h.</li></ul></details></section>
      <h2 class="unit-title">Niveles</h2>
      <div class="modes">${LEVELS.map((l, i) => `<a class="sheet mode lv" href="#/taller/n/${l.id}"><span class="tag">${stars(S.conv.stars[l.id])}</span><h3>${i + 1}. ${l.title}</h3><p>${l.sub}</p></a>`).join("")}</div>
      <section class="sheet daily"><div><h3>Entrenamiento a medida</h3><span class="muted">${w ? `Insiste en lo que más te cuesta. Ahora mismo: ${KINDS[weak][0].toLowerCase()} (${w.ok} de ${w.n} a la primera).` : "Problemas de todos los tipos sin fin. Cuanto más falles un tipo, más veces sale."}</span></div><a class="btn" href="#/taller/libre">Entrenar</a></section>`);
  }
  function level(lv) {
    render(`<a class="back" href="#/taller">← Taller de conversiones</a>
      <section class="sheet lesson"><h2>${lv.title}</h2><ul>${lv.rule.map((r) => `<li>${r}</li>`).join("")}</ul>${lv.strip != null ? strip(lv.strip) : ""}
        ${lv.ex ? `<p><b>Ejemplo resuelto</b></p>${chain(lv.ex, lv.ex.facs.length, lv.ex.ans)}` : ""}
        <div class="qact"><button class="btn" id="cvgo">Empezar: ${lv.count || 6} problemas</button></div></section>`);
    document.getElementById("cvgo").onclick = () => run(lv);
  }
  function run(lv) {
    const total = lv.count || 6, guided = lv.guided == null ? 2 : lv.guided; let i = 0, good = 0; const seen = {};
    (function next() {
      if (i >= total) return end();
      render(`<a class="back" href="#/taller">← Salir</a><div class="qtop"><span>${lv.title}${i < guided ? " · con ayuda" : ""}</span><div class="qbar"><i style="width:${i / total * 100}%"></i></div><span>${i + 1}/${total}</span></div><section class="sheet" id="cvbox"></section>`);
      const p = fresh(seen, () => makeFor(lv, i));
      play(p, document.getElementById("cvbox"), i < guided, (first) => { i++; if (first) good++; stat(p.kind, first); next(); });
    })();
    function end() {
      const st = good >= total - 1 ? 3 : good >= Math.ceil(total * 0.6) ? 2 : 1;
      S.conv.stars[lv.id] = Math.max(S.conv.stars[lv.id] || 0, st); save();
      const nextLv = LEVELS[LEVELS.indexOf(lv) + 1];
      render(`<section class="sheet result"><h2>${lv.title}</h2><div class="grade">${stars(st)}</div><p>${good} de ${total} a la primera. ${st === 3 ? "Este tipo ya lo dominas." : st === 2 ? "Vas bien. Repítelo para conseguir las tres estrellas." : "Repítelo con calma: fíjate en qué unidad va arriba y cuál abajo."}</p>
        <div class="row" style="justify-content:center"><a class="btn ghost" href="#/taller">Volver al taller</a><button class="btn ghost" id="cvr">Repetir</button>${nextLv ? `<a class="btn" href="#/taller/n/${nextLv.id}">Siguiente nivel</a>` : ""}</div></section>`);
      document.getElementById("cvr").onclick = () => run(lv);
    }
  }
  function free() {
    let n = 0, good = 0; const seen = {};
    (function next() {
      const keys = Object.keys(KINDS), wts = keys.map((k) => { const s = S.conv.kinds[k]; return !s || s.n < 3 ? 2 : 1 + 4 * (1 - s.ok / s.n); });
      let r = Math.random() * wts.reduce((a, b) => a + b, 0), kind = keys[0];
      for (let i = 0; i < keys.length; i++) { r -= wts[i]; if (r <= 0) { kind = keys[i]; break; } }
      render(`<a class="back" href="#/taller">← Salir</a><div class="qtop"><span>Entrenamiento a medida · ${KINDS[kind][0]}</span><span>A la primera: ${good} de ${n}</span></div><section class="sheet" id="cvbox"></section>`);
      const p = fresh(seen, () => KINDS[kind][1](false));
      play(p, document.getElementById("cvbox"), false, (first) => { n++; if (first) good++; stat(p.kind, first); next(); });
    })();
  }
  return { _t: { KINDS, LEVELS, options, diagnose, nice, chain, mult }, route(a, b) { const lv = a === "n" && LEVELS.find((l) => l.id === b); if (lv) return level(lv); if (a === "libre") return free(); home(); } };
};
