// Study app engine: routing, progress, lessons, flashcards, practice, exam, endless problems, labs.
(function () {
  const DATA = window.STUDY, GENS = window.GENS, LABS = window.LABS;
  const view = document.getElementById("view"), statsEl = document.getElementById("stats");
  const KEY = "labfq.v1";
  const RANKS = [[0, "Aprendiz de laboratorio"], [150, "Ayudante de probeta"], [400, "Técnica de laboratorio"], [800, "Investigadora"], [1400, "Científica jefe"], [2200, "Premio Nobel"]];

  /* ---------- state ---------- */
  let S = { name: "", xp: 0, streak: { last: "", n: 0 }, q: {}, box: {}, lessons: {}, exams: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* storage unavailable: progress lasts for this visit only */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const today = () => new Date().toLocaleDateString("sv");
  function touchStreak() {
    const t = today(); if (S.streak.last === t) return;
    const y = new Date(Date.now() - 864e5).toLocaleDateString("sv");
    S.streak = { last: t, n: S.streak.last === y ? S.streak.n + 1 : 1 };
  }
  function addXp(n) { S.xp += n; touchStreak(); save(); drawStats(); }
  const rank = () => { let i = 0; RANKS.forEach((r, k) => { if (S.xp >= r[0]) i = k; }); return i; };

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topic = (id) => DATA.topics.find((t) => t.id === id);
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  function parseNum(s) {
    s = String(s).trim().replace(/\s+/g, "").replace(/,/g, ".").replace(/[·x×*]10\^?/i, "e").replace(/−/g, "-");
    s = s.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "-0123456789"["⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)]);
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  // Also accepts a dot as thousands separator ("30.000"), the way it is written in class.
  function nums(s) {
    const out = [parseNum(s)], t = String(s).trim().replace(/\s+/g, "");
    if (/^[-+]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) out.push(parseFloat(t.replace(/\./g, "").replace(",", ".")));
    return out.filter((v) => !isNaN(v));
  }
  const qid = (t, i) => `${t.id}:${i}`;
  function mastery(t) {
    const total = t.questions.length + t.lessons.length; if (!total) return 0;
    const okQ = t.questions.filter((_, i) => (S.q[qid(t, i)] || {}).ok).length;
    const okL = t.lessons.filter((_, i) => S.lessons[`${t.id}:${i}`]).length;
    return Math.round((okQ + okL) / total * 100);
  }
  function drawStats() {
    statsEl.innerHTML = `<span title="Racha de días seguidos">🔥 ${S.streak.n}</span><span title="Puntos de experiencia">⚗️ ${S.xp} XP</span><span class="opt-hide">${RANKS[rank()][1]}</span>`;
  }
  let cleanup = null;
  function render(html) { if (cleanup) { cleanup(); cleanup = null; } view.innerHTML = html; window.scrollTo(0, 0); view.focus({ preventScroll: true }); }

  /* ---------- home ---------- */
  function home() {
    if (!S.name) return askName();
    const r = rank(), next = RANKS[r + 1], base = RANKS[r][0];
    const pct = next ? Math.round((S.xp - base) / (next[0] - base) * 100) : 100;
    const units = [...new Set(DATA.topics.map((t) => t.unit))];
    render(`
      <section class="hello"><h1>Hola, ${esc(S.name)}</h1>
        <p>Este es tu laboratorio de Física y Química. Elige un elemento de la tabla para aprender, practicar o ponerte a prueba.</p></section>
      <section class="sheet rank"><b>${RANKS[r][1]}</b><span class="muted">${next ? `${next[0] - S.xp} XP para «${next[1]}»` : "Rango máximo"}</span><div class="meter"><i style="width:${pct}%"></i></div></section>
      ${units.map((u) => `<h2 class="unit-title">${esc(u)}</h2><div class="tiles">${DATA.topics.filter((t) => t.unit === u).map(tile).join("")}</div>`).join("")}
      <section class="sheet daily"><div><h3>Taller de conversiones</h3><span class="muted">Cambios de unidades paso a paso: de km a m, de cm³ a L, de km/h a m/s…</span></div><a class="btn" href="#/taller" style="--accent:var(--c-violet)">Entrar al taller</a></section>
      <section class="sheet daily"><div><h3>Reto mezclado</h3><span class="muted">10 preguntas de todos los temas, con nota final.</span></div><a class="btn" href="#/examen/todo">Empezar el reto</a></section>
      <p class="muted" style="margin-top:22px">Tu progreso se guarda solo en este navegador. <button class="btn ghost small" id="reset">Borrar mi progreso</button></p>`);
    document.getElementById("reset").onclick = () => {
      const b = document.getElementById("reset");
      if (b.dataset.sure) { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } location.reload(); }
      else { b.dataset.sure = 1; b.textContent = "Pulsa otra vez para confirmar"; }
    };
  }
  function tile(t) {
    if (!t.questions.length && !t.lessons.length) return `<div class="tile locked"><span class="num">${t.num}</span><span class="sym">${t.sym}</span><span class="name">${esc(t.title)}</span><span class="muted" style="font-size:.85rem">Próximamente</span></div>`;
    const m = mastery(t);
    return `<a class="tile" href="#/tema/${t.id}" style="--tc:${t.color}"><span class="num">${t.num}</span><span class="pct">${m}%</span><span class="sym">${t.sym}</span><span class="name">${esc(t.title)}</span><span class="prog"><i style="width:${m}%"></i></span></a>`;
  }
  function askName() {
    render(`<section class="sheet namebox"><h2>¿Cómo te llamas?</h2><p class="muted">Solo se usa para saludarte. Se guarda en este navegador.</p>
      <form id="nf"><input id="nm" maxlength="24" autocomplete="off" aria-label="Tu nombre" required><button class="btn">Entrar al laboratorio</button></form></section>`);
    document.getElementById("nf").onsubmit = (e) => { e.preventDefault(); S.name = document.getElementById("nm").value.trim() || "científica"; save(); home(); };
    document.getElementById("nm").focus();
  }

  /* ---------- topic ---------- */
  function topicPage(t) {
    const due = t.cards.filter((_, i) => ((S.box[`${t.id}:${i}`] || {}).due || "") <= today()).length;
    const best = S.exams[t.id];
    const modes = [
      t.lessons.length && [`#/aprende/${t.id}/0`, "Aprende", "Lo esencial del tema en fichas cortas.", `${t.lessons.length} fichas`],
      t.cards.length && [`#/tarjetas/${t.id}`, "Tarjetas", "Pregunta por delante, respuesta por detrás. Vuelven las que fallas.", `${due} hoy`],
      (t.gens || []).includes("conv") && ["#/taller", "Taller de conversiones", "Aprende a montar los factores paso a paso, por niveles.", "8 niveles"],
      t.questions.length && [`#/practica/${t.id}`, "Practica", "8 preguntas con explicación al momento.", `${t.questions.length} preguntas`],
      ...(t.gens || []).map((g) => [`#/problemas/${t.id}/${g}`, GENS[g].title, "Problemas con números nuevos cada vez. No se acaban nunca.", "∞"]),
      ...(t.labs || []).map((l) => [`#/lab/${t.id}/${l}`, LABS[l].title, LABS[l].blurb, "Lab"]),
      t.questions.length && [`#/examen/${t.id}`, "Examen", "10 preguntas sin pistas y nota sobre 10.", best != null ? `Mejor: ${best}` : "Nota"],
    ].filter(Boolean);
    render(`<a class="back" href="#/">← Todos los temas</a>
      <div class="topic-head" style="--tc:${t.color}"><div class="big">${t.sym}</div><div><h1>${esc(t.title)}</h1><p class="muted">${esc(t.intro || "")}</p></div></div>
      <div class="modes">${modes.map((m) => `<a class="sheet mode" href="${m[0]}"><span class="tag">${m[3]}</span><h3>${m[1]}</h3><p>${m[2]}</p></a>`).join("")}</div>`);
  }

  /* ---------- lessons ---------- */
  function lesson(t, i) {
    const L = t.lessons[i]; if (!L) return topicPage(t);
    const key = `${t.id}:${i}`;
    if (!S.lessons[key]) { S.lessons[key] = 1; addXp(5); }
    const last = i === t.lessons.length - 1;
    render(`<a class="back" href="#/tema/${t.id}">← ${esc(t.title)}</a>
      <article class="sheet lesson" style="--accent:${t.color}"><h2>${esc(L.title)}</h2>${L.body}</article>
      <div class="pager">${i > 0 ? `<a class="btn ghost" href="#/aprende/${t.id}/${i - 1}">Anterior</a>` : "<span></span>"}
        <div class="dots">${t.lessons.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div>
        ${last ? `<a class="btn" href="#/practica/${t.id}">Practicar ahora</a>` : `<a class="btn" href="#/aprende/${t.id}/${i + 1}">Siguiente</a>`}</div>`);
  }

  /* ---------- flashcards (Leitner boxes) ---------- */
  const GAP = [0, 1, 2, 4, 8, 16];
  function cards(t) {
    const all = t.cards.map((c, i) => ({ c, key: `${t.id}:${i}` }));
    let queue = shuffle(all.filter((x) => ((S.box[x.key] || {}).due || "") <= today()));
    let extra = false;
    if (!queue.length) { queue = shuffle(all); extra = true; }
    let n = 0, flipped = false; const total = queue.length;
    function draw() {
      if (!queue.length) return render(`<a class="back" href="#/tema/${t.id}">← ${esc(t.title)}</a><section class="sheet result"><h2>Tarjetas repasadas</h2><p>Has repasado ${total} tarjetas. Las que has fallado volverán mañana; las que sabes, dentro de unos días.</p><a class="btn" href="#/tema/${t.id}">Volver al tema</a></section>`);
      const { c } = queue[0];
      render(`<a class="back" href="#/tema/${t.id}">← ${esc(t.title)}</a>
        <div class="qtop"><span>${n + 1} / ${total}${extra ? " (repaso extra)" : ""}</span><div class="qbar"><i style="width:${n / total * 100}%"></i></div></div>
        <button class="sheet flash ${flipped ? "back" : ""}" id="fc" style="width:100%"><div><small>${flipped ? "Respuesta" : "Pregunta (toca para girar)"}</small>${flipped ? c[1] : c[0]}</div></button>
        <div class="qact" style="justify-content:center">${flipped ? `<button class="btn ghost" id="no">Aún no me la sé</button><button class="btn" id="yes" style="--accent:var(--ok)">Me la sé</button>` : `<button class="btn" id="flip">Ver respuesta</button>`}</div>`);
      const flip = () => { flipped = !flipped; draw(); };
      document.getElementById("fc").onclick = flip;
      if (!flipped) document.getElementById("flip").onclick = flip;
      else {
        const grade = (ok) => {
          const x = queue.shift(), b = S.box[x.key] || { b: 0 };
          b.b = ok ? Math.min(5, b.b + 1) : 0;
          b.due = new Date(Date.now() + GAP[b.b] * 864e5).toLocaleDateString("sv");
          S.box[x.key] = b; if (!ok) queue.push(x); else { n++; addXp(2); }
          save(); flipped = false; draw();
        };
        document.getElementById("yes").onclick = () => grade(true);
        document.getElementById("no").onclick = () => grade(false);
      }
    }
    draw();
  }

  /* ---------- question widgets ---------- */
  // Each widget returns { ready(): bool, check(): bool, reveal() } and paints into `box`.
  function widget(q, box, onChange) {
    if (q.t === "mc" || q.t === "tf") {
      const opts = q.t === "tf" ? ["Verdadero", "Falso"] : q.o;
      const ans = q.t === "tf" ? (q.a ? 0 : 1) : q.a;
      const order = q.t === "tf" || q.keep ? opts.map((_, i) => i) : shuffle(opts.map((_, i) => i));
      let sel = -1;
      box.innerHTML = `<div class="opts">${order.map((i) => `<button class="opt" data-i="${i}">${opts[i]}</button>`).join("")}</div>`;
      const btns = [...box.querySelectorAll(".opt")];
      btns.forEach((b) => b.onclick = () => { sel = +b.dataset.i; btns.forEach((x) => x.classList.toggle("sel", x === b)); onChange(); });
      return { ready: () => sel >= 0, check: () => sel === ans, reveal: () => btns.forEach((b) => { b.disabled = true; if (+b.dataset.i === ans) b.classList.add("right"); else if (+b.dataset.i === sel) b.classList.add("wrong"); }) };
    }
    if (q.t === "num") {
      box.innerHTML = `<div class="numrow"><input id="ni" inputmode="text" autocomplete="off" aria-label="Tu respuesta" placeholder="Tu respuesta">${q.u ? `<b>${q.u}</b>` : ""}</div><p class="hint">Puedes usar coma decimal y notación científica: 3,2e5 o 3,2·10^5.</p>`;
      const inp = box.querySelector("#ni"); inp.oninput = onChange; setTimeout(() => inp.focus(), 0);
      return { ready: () => inp.value.trim() !== "", reveal: () => { inp.disabled = true; },
        check: () => nums(inp.value).some((v) => (q.tol === 0 ? v === q.a : Math.abs(v - q.a) <= Math.abs(q.a) * (q.tol || 0.01) + 1e-12)) };
    }
    if (q.t === "fill") {
      box.innerHTML = `<div class="fill"><input id="fi" autocomplete="off" autocapitalize="off" aria-label="Tu respuesta" placeholder="Escribe la palabra"></div>`;
      const inp = box.querySelector("#fi"); inp.oninput = onChange; setTimeout(() => inp.focus(), 0);
      return { ready: () => inp.value.trim() !== "", check: () => q.a.map(norm).includes(norm(inp.value)), reveal: () => { inp.disabled = true; } };
    }
    if (q.t === "order") {
      let cur = shuffle(q.items.map((_, i) => i)); if (cur.every((v, i) => v === i)) cur.reverse();
      let done = false;
      const paint = () => {
        box.innerHTML = `<div class="ord">${cur.map((i, p) => `<div class="it ${done ? (i === p ? "right" : "wrong") : ""}"><span>${q.items[i]}</span>${done ? "" : `<button class="mv" data-p="${p}" data-d="-1" aria-label="Subir" ${p === 0 ? "disabled" : ""}>↑</button><button class="mv" data-p="${p}" data-d="1" aria-label="Bajar" ${p === cur.length - 1 ? "disabled" : ""}>↓</button>`}</div>`).join("")}</div>`;
        box.querySelectorAll(".mv").forEach((b) => b.onclick = () => { const p = +b.dataset.p, d = +b.dataset.d; [cur[p], cur[p + d]] = [cur[p + d], cur[p]]; paint(); });
      };
      paint(); setTimeout(onChange, 0);
      return { ready: () => true, check: () => cur.every((v, i) => v === i), reveal: () => { done = true; paint(); } };
    }
    if (q.t === "match") {
      const L = shuffle(q.pairs.map((_, i) => i)), R = shuffle(q.pairs.map((_, i) => i));
      const link = {}; let selL = -1, done = false;
      const paint = () => {
        const pairNo = (l) => Object.keys(link).indexOf(String(l));
        let h = "";
        for (let k = 0; k < L.length; k++) {
          const l = L[k], r = R[k], lr = Object.keys(link).find((x) => link[x] === r);
          h += `<button data-l="${l}" class="${selL === l ? "sel" : ""}" ${link[l] != null ? `data-p="${pairNo(l) % 6}"` : ""} ${done ? "disabled" : ""}>${q.pairs[l][0]}${done ? (link[l] === l ? " ✓" : " ✗") : ""}</button>`;
          h += `<button data-r="${r}" ${lr != null ? `data-p="${pairNo(lr) % 6}"` : ""} ${done ? "disabled" : ""}>${q.pairs[r][1]}</button>`;
        }
        box.innerHTML = `<div class="match">${h}</div><p class="hint">Toca un elemento de la izquierda y luego su pareja de la derecha.</p>`;
        box.querySelectorAll("[data-l]").forEach((b) => b.onclick = () => { selL = +b.dataset.l; paint(); });
        box.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
          if (selL < 0) return; const r = +b.dataset.r;
          Object.keys(link).forEach((x) => { if (link[x] === r) delete link[x]; });
          link[selL] = r; selL = -1; paint(); onChange();
        });
      };
      paint();
      return { ready: () => Object.keys(link).length === q.pairs.length, check: () => q.pairs.every((_, i) => link[i] === i), reveal: () => { done = true; paint(); } };
    }
    if (q.t === "sort") {
      const items = shuffle(q.items.map((it, i) => ({ text: it[0], b: it[1], i }))); const sel = {}; let done = false;
      const paint = () => {
        box.innerHTML = `<div class="sortit">${items.map((it) => `<div class="it ${done ? (sel[it.i] === it.b ? "right" : "wrong") : ""}"><b>${it.text}</b><div class="chips">${q.buckets.map((b, k) => `<button class="chip ${sel[it.i] === k ? "sel" : ""}" data-i="${it.i}" data-k="${k}" ${done ? "disabled" : ""}>${b}</button>`).join("")}</div>${done && sel[it.i] !== it.b ? `<div class="hint">Correcto: ${q.buckets[it.b]}</div>` : ""}</div>`).join("")}</div>`;
        box.querySelectorAll(".chip").forEach((c) => c.onclick = () => { sel[c.dataset.i] = +c.dataset.k; paint(); onChange(); });
      };
      paint();
      return { ready: () => Object.keys(sel).length === items.length, check: () => items.every((it) => sel[it.i] === it.b), reveal: () => { done = true; paint(); } };
    }
    box.textContent = "Tipo de pregunta desconocido.";
    return { ready: () => true, check: () => false, reveal: () => {} };
  }
  function answerText(q) {
    if (q.t === "mc") return q.o[q.a];
    if (q.t === "tf") return q.a ? "Verdadero" : "Falso";
    if (q.t === "num") return `${window.FMT.fmt(q.a)}${q.u ? " " + q.u : ""}`;
    if (q.t === "fill") return q.a[0];
    if (q.t === "order") return q.items.join(" → ");
    if (q.t === "match") return q.pairs.map((p) => `${p[0]} = ${p[1]}`).join("; ");
    if (q.t === "sort") return q.items.map((i) => `${i[0]}: ${q.buckets[i[1]]}`).join("; ");
    return "";
  }

  /* ---------- quiz session (practice, exam, endless) ---------- */
  // cfg: { title, back, next(): {q, key?}|null, total|null, exam: bool, onEnd(score,total) }
  function session(cfg) {
    let n = 0, score = 0; const log = [];
    function step() {
      const item = cfg.total != null && n >= cfg.total ? null : cfg.next(n);
      if (!item) return finish();
      const { q, key } = item;
      render(`<a class="back" href="${cfg.back}">← Salir</a>
        <div class="qtop"><span>${cfg.title}</span>${cfg.total ? `<div class="qbar"><i style="width:${n / cfg.total * 100}%"></i></div><span>${n + 1}/${cfg.total}</span>` : `<span>Aciertos: ${score} de ${n}</span>`}</div>
        <section class="sheet"><div class="q">${q.q}</div><div id="w"></div><div id="fb"></div>
        <div class="qact"><button class="btn" id="go" disabled>${cfg.exam ? "Responder" : "Comprobar"}</button></div></section>`);
      const go = document.getElementById("go");
      const w = widget(q, document.getElementById("w"), () => { go.disabled = !w.ready(); });
      let checked = false;
      const act = () => {
        if (!checked) {
          if (!w.ready()) return;
          const ok = w.check(); checked = true; n++; if (ok) score++;
          log.push({ q, ok });
          if (key) { const r = S.q[key] || { ok: 0, n: 0 }; r.n++; if (ok) r.ok++; S.q[key] = r; }
          if (!cfg.exam) addXp(ok ? 10 : 2); else save();
          if (cfg.exam) return step();
          w.reveal();
          document.getElementById("fb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}" role="status"><b>${ok ? "¡Correcto!" : "No es correcto."}</b>${ok ? "" : `Respuesta: ${answerText(q)}. `}${q.e || ""}</div>`;
          go.textContent = "Siguiente"; go.disabled = false; go.focus();
        } else step();
      };
      go.onclick = act;
      document.getElementById("w").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); act(); } });
    }
    function finish() {
      const total = n || 1, grade = Math.round(score / total * 100) / 10;
      if (cfg.exam) addXp(score * 12);
      if (cfg.onEnd) cfg.onEnd(grade);
      const msg = grade >= 9 ? "Sobresaliente. Dominas el tema." : grade >= 7 ? "Notable. Repasa los fallos y lo bordas." : grade >= 5 ? "Aprobado. Un repaso más y subes la nota." : "Todavía no. Vuelve a las fichas de «Aprende» y repite.";
      render(`<section class="sheet result"><h2>${cfg.title}</h2><div class="grade">${String(grade).replace(".", ",")}</div><p>${score} de ${total} correctas. ${msg}</p>
        <div class="row" style="justify-content:center"><a class="btn ghost" href="${cfg.back}">Volver</a><button class="btn" id="again">Repetir</button></div>
        <div class="review">${log.map((l) => `<div class="${l.ok ? "" : "no"}"><b>${l.ok ? "✓" : "✗"} ${l.q.q}</b>${l.ok ? "" : `<br>Respuesta: ${answerText(l.q)}. ${l.q.e || ""}`}</div>`).join("")}</div></section>`);
      document.getElementById("again").onclick = route;
    }
    step();
  }
  // Practice favours questions never answered or answered wrong.
  function pickQuestions(pool, k) {
    const w = (x) => { const r = S.q[x.key]; return !r ? 3 : r.ok === 0 ? 4 : r.ok < r.n ? 2 : 1; };
    return shuffle(pool).sort((a, b) => w(b) - w(a) + (Math.random() - 0.5)).slice(0, k);
  }
  const poolOf = (t) => t.questions.map((q, i) => ({ q, key: qid(t, i) }));
  function practice(t) {
    const items = pickQuestions(poolOf(t), 8);
    session({ title: `Practica: ${t.title}`, back: `#/tema/${t.id}`, total: items.length, next: (i) => items[i] });
  }
  function exam(id) {
    const all = id === "todo";
    const t = all ? null : topic(id);
    let pool = all ? DATA.topics.flatMap(poolOf) : poolOf(t);
    const gens = all ? [...new Set(DATA.topics.flatMap((x) => x.gens || []))] : (t.gens || []);
    let items = shuffle(pool).slice(0, gens.length ? 7 : 10);
    while (items.length < 10 && gens.length) items.push({ q: GENS[gens[items.length % gens.length]].make(2) });
    items = shuffle(items);
    session({ title: all ? "Reto mezclado" : `Examen: ${t.title}`, back: all ? "#/" : `#/tema/${id}`, total: items.length, exam: true, next: (i) => items[i],
      onEnd: (g) => { if (S.exams[id] == null || g > S.exams[id]) { S.exams[id] = g; save(); } } });
  }
  function endless(t, g) {
    let streak = 0;
    session({ title: GENS[g].title, back: `#/tema/${t.id}`, total: null, next: () => ({ q: GENS[g].make(streak++ > 4 ? 2 : 1) }) });
  }
  function lab(t, id) {
    const L = LABS[id];
    render(`<a class="back" href="#/tema/${t.id}">← ${esc(t.title)}</a><section class="sheet lab"><h2>${L.title}</h2><p class="muted">${L.blurb}</p><div id="labbox"></div></section>`);
    cleanup = L.mount(document.getElementById("labbox")) || null;
  }

  const TALLER = window.TALLER({ S, save, addXp, render, nums });

  /* ---------- router ---------- */
  function route() {
    const [, page, id, arg] = location.hash.split("/");
    const t = id && topic(id);
    if (!S.name) return askName();
    if (page === "taller") return TALLER.route(id, arg);
    if (page === "tema" && t) return topicPage(t);
    if (page === "aprende" && t) return lesson(t, +arg || 0);
    if (page === "tarjetas" && t) return cards(t);
    if (page === "practica" && t) return practice(t);
    if (page === "examen" && (t || id === "todo")) return exam(id);
    if (page === "problemas" && t && GENS[arg]) return endless(t, arg);
    if (page === "lab" && t && LABS[arg]) return lab(t, arg);
    home();
  }
  window.addEventListener("hashchange", route);
  drawStats(); route();
})();
