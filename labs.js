// Interactive mini-labs. Each lab is { title, blurb, mount(el) } and may return a cleanup function.
(function () {
  const { fmt, LADDERS } = window.FMT;

  /* ---------- Heating curve of water ---------- */
  // x = heat added (0..100). Segments: ice warms, melts, liquid warms, boils, steam warms.
  const SEG = [
    { to: 10, t0: -20, t1: 0, state: "Sólido (hielo)", text: "El hielo se calienta: sus partículas vibran cada vez más, pero siguen ordenadas en posiciones fijas." },
    { to: 30, t0: 0, t1: 0, state: "Sólido + líquido", text: "Fusión: la temperatura NO sube aunque sigas calentando. Toda la energía se usa en separar las partículas del sólido." },
    { to: 60, t0: 0, t1: 100, state: "Líquido (agua)", text: "El agua líquida se calienta: las partículas siguen juntas, pero ya se deslizan unas sobre otras." },
    { to: 90, t0: 100, t1: 100, state: "Líquido + gas", text: "Ebullición: la temperatura se queda en 100 °C mientras quede líquido. La energía se usa en separar del todo las partículas." },
    { to: 100, t0: 100, t1: 120, state: "Gas (vapor de agua)", text: "El vapor se calienta: las partículas están muy separadas y se mueven deprisa y con libertad." },
  ];
  function at(x) {
    let from = 0;
    for (let i = 0; i < SEG.length; i++) {
      const s = SEG[i];
      if (x <= s.to) { const f = (x - from) / (s.to - from); return { i, f, T: s.t0 + (s.t1 - s.t0) * f, s }; }
      from = s.to;
    }
  }
  const heating = {
    title: "Curva de calentamiento del agua",
    blurb: "Calienta un trozo de hielo y mira qué pasa con la temperatura y con las partículas.",
    mount(el) {
      const X = (x) => 46 + x * 3.3, Y = (T) => 190 - (T + 20) * 1.15;
      let pts = "", from = 0;
      SEG.forEach((s) => { pts += `${X(from)},${Y(s.t0)} ${X(s.to)},${Y(s.t1)} `; from = s.to; });
      el.innerHTML = `
        <div class="grid2">
          <svg viewBox="0 0 400 220" role="img" aria-label="Gráfica de temperatura frente a calor aportado">
            <line x1="46" y1="20" x2="46" y2="194" stroke="#1b2440" stroke-width="2"/><line x1="42" y1="190" x2="384" y2="190" stroke="#1b2440" stroke-width="2"/>
            ${[-20, 0, 100, 120].map((T) => `<text x="40" y="${Y(T) + 4}" text-anchor="end" font-size="11" fill="#55607e">${T}</text><line x1="46" y1="${Y(T)}" x2="380" y2="${Y(T)}" stroke="#d5e0ee" stroke-dasharray="3 3"/>`).join("")}
            <text x="14" y="14" font-size="11" fill="#55607e">T (°C)</text><text x="380" y="210" text-anchor="end" font-size="11" fill="#55607e">calor aportado (tiempo)</text>
            <polyline points="${pts}" fill="none" stroke="#e5347b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
            <text x="${X(20)}" y="${Y(0) - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#1b2440">fusión</text>
            <text x="${X(75)}" y="${Y(100) - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#1b2440">ebullición</text>
            <circle id="hc-dot" r="8" fill="#ffc533" stroke="#1b2440" stroke-width="2.5"/>
          </svg>
          <canvas id="hc-cv" width="320" height="320" aria-label="Animación de las partículas"></canvas>
        </div>
        <label for="hc-r"><b>Calor aportado</b> (arrastra para calentar o enfriar)</label>
        <input id="hc-r" type="range" min="0" max="100" step="0.5" value="0">
        <div class="readout"><div>Temperatura<b id="hc-T"></b></div><div>Estado<b id="hc-S"></b></div></div>
        <p id="hc-txt"></p>
        <p class="muted">Si recorres la gráfica hacia atrás (enfriando) ocurren los cambios inversos: condensación a 100 °C y solidificación a 0 °C.</p>`;
      const r = el.querySelector("#hc-r"), dot = el.querySelector("#hc-dot"), cv = el.querySelector("#hc-cv"), ctx = cv.getContext("2d");
      const N = 36, P = [];
      for (let k = 0; k < N; k++) P.push({ hx: 70 + (k % 6) * 36, hy: 110 + Math.floor(k / 6) * 34, x: 0, y: 0, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1, ph: Math.random() * 6 });
      P.forEach((p) => { p.x = p.hx; p.y = p.hy; });
      let cur = at(0), raf, tick = 0;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function update() {
        cur = at(+r.value);
        dot.setAttribute("cx", X(+r.value)); dot.setAttribute("cy", Y(cur.T));
        el.querySelector("#hc-T").textContent = `${Math.round(cur.T)} °C`;
        el.querySelector("#hc-S").textContent = cur.s.state;
        el.querySelector("#hc-txt").textContent = cur.s.text;
      }
      function frame() {
        tick++;
        // free fraction of particles: how many have left the lattice / the liquid
        const i = cur.i, f = cur.f;
        const liquidFrac = i === 0 ? 0 : i === 1 ? f : 1;
        const gasFrac = i < 3 ? 0 : i === 3 ? f : 1;
        const speed = 0.4 + (cur.T + 20) / 140 * 2.2;
        ctx.clearRect(0, 0, 320, 320);
        P.forEach((p, k) => {
          const isGas = k / N < gasFrac, isLiq = !isGas && k / N < liquidFrac + gasFrac * 0 && (N - 1 - k) / N < liquidFrac;
          if (isGas) {
            p.x += p.vx * speed * 2.2; p.y += p.vy * speed * 2.2;
            if (p.x < 10 || p.x > 310) p.vx *= -1; if (p.y < 10 || p.y > 310) p.vy *= -1;
          } else if (isLiq) {
            p.x += p.vx * speed * 0.6; p.y += p.vy * speed * 0.6 + 0.5;
            if (p.x < 30 || p.x > 290) p.vx *= -1; if (p.y < 200) p.vy = Math.abs(p.vy); if (p.y > 305) { p.y = 305; p.vy = -Math.abs(p.vy); }
          } else {
            const a = 1.2 + speed * 1.6;
            p.x = p.hx + Math.sin(tick / 5 + p.ph) * a; p.y = p.hy + Math.cos(tick / 4 + p.ph) * a;
          }
          p.x = Math.max(8, Math.min(312, p.x)); p.y = Math.max(8, Math.min(312, p.y));
          ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, 7);
          ctx.fillStyle = isGas ? "#f2762e" : isLiq ? "#12a3c9" : "#7b5cd6"; ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = "#1b2440"; ctx.stroke();
        });
        if (!still) raf = requestAnimationFrame(frame);
      }
      r.addEventListener("input", () => { update(); if (still) frame(); });
      update(); frame();
      return () => cancelAnimationFrame(raf);
    },
  };

  /* ---------- Float or sink ---------- */
  const LIQ = [["Agua", 1, "#bfe6f5"], ["Aceite", 0.92, "#fbe08a"], ["Alcohol", 0.79, "#e3dcff"], ["Mercurio", 13.6, "#c9ced8"]];
  const OBJ = [["Corcho", 0.25], ["Madera de pino", 0.5], ["Hielo", 0.92], ["Plástico (PVC)", 1.4], ["Vidrio", 2.5], ["Aluminio", 2.7], ["Hierro", 7.9], ["Plomo", 11.3], ["Oro", 19.3]];
  const floatLab = {
    title: "¿Flota o se hunde?",
    blurb: "Elige un líquido y un material, haz tu predicción y suelta el objeto.",
    mount(el) {
      let score = 0, tries = 0;
      el.innerHTML = `
        <div class="row" style="margin-bottom:12px">
          <label>Líquido <select id="fl-l">${LIQ.map((l, i) => `<option value="${i}">${l[0]} (${fmt(l[1])} g/cm³)</option>`).join("")}</select></label>
          <label>Objeto <select id="fl-o">${OBJ.map((o, i) => `<option value="${i}">${o[0]} (${fmt(o[1])} g/cm³)</option>`).join("")}</select></label>
        </div>
        <svg viewBox="0 0 400 240" role="img" aria-label="Recipiente con líquido">
          <rect id="fl-liq" x="60" y="70" width="280" height="150" rx="6"/>
          <path d="M60 30v190h280V30" fill="none" stroke="#1b2440" stroke-width="4" stroke-linejoin="round"/>
          <rect id="fl-obj" x="175" y="8" width="50" height="40" rx="6" fill="#e5347b" stroke="#1b2440" stroke-width="3" style="transition: y 1s cubic-bezier(.3,1.3,.6,1)"/>
        </svg>
        <p><b>Tu predicción:</b></p>
        <div class="row"><button class="btn" data-g="1">Flota</button><button class="btn ghost" data-g="0">Se hunde</button></div>
        <div id="fl-fb"></div><p class="muted" id="fl-sc"></p>`;
      const liq = el.querySelector("#fl-liq"), obj = el.querySelector("#fl-obj"), fb = el.querySelector("#fl-fb");
      const reset = () => { const l = LIQ[el.querySelector("#fl-l").value]; liq.setAttribute("fill", l[2]); obj.setAttribute("y", 8); fb.innerHTML = ""; };
      el.querySelectorAll("select").forEach((s) => s.addEventListener("change", reset));
      el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => {
        const l = LIQ[el.querySelector("#fl-l").value], o = OBJ[el.querySelector("#fl-o").value];
        const floats = o[1] < l[1];
        // floating depth: the submerged fraction equals d_object / d_liquid
        obj.setAttribute("y", floats ? 70 - 40 * (1 - o[1] / l[1]) : 178);
        const ok = (b.dataset.g === "1") === floats; tries++; if (ok) score++;
        fb.innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "¡Predicción correcta!" : "Esta vez no."}</b>${o[0]} ${floats ? "flota" : "se hunde"} en ${l[0].toLowerCase()}: su densidad (${fmt(o[1])} g/cm³) es ${floats ? "menor" : "mayor"} que la del líquido (${fmt(l[1])} g/cm³).${floats ? ` Queda sumergido aproximadamente el ${Math.round(o[1] / l[1] * 100)} % del objeto.` : ""}</div>`;
        el.querySelector("#fl-sc").textContent = `Predicciones acertadas: ${score} de ${tries}`;
      }));
      reset();
    },
  };

  /* ---------- Unit staircase ---------- */
  const stairs = {
    title: "La escalera de unidades",
    blurb: "Toca la unidad de salida y la de llegada para ver por cuánto hay que multiplicar o dividir.",
    mount(el) {
      let L = LADDERS[0], from = 3, to = 5, val = 2.5, next = "from";
      function draw() {
        const steps = to - from, factor = Math.pow(L.step, steps);
        el.innerHTML = `
          <div class="row"><label>Magnitud <select id="st-m">${LADDERS.map((l, i) => `<option value="${i}" ${l === L ? "selected" : ""}>${l.name}</option>`).join("")}</select></label>
          <label>Valor <input id="st-v" type="number" step="any" value="${val}" style="font:inherit;font-weight:700;width:110px;padding:8px;border:2px solid #1b2440;border-radius:10px"></label></div>
          <div class="stairs">${L.units.map((u, i) => `<button data-i="${i}" class="${i === from ? "from" : i === to ? "to" : ""}" style="height:${150 - i * 17}px">${u}</button>`).join("")}</div>
          <p class="muted">Amarillo: unidad de salida. Azul: unidad de llegada. Ahora eliges la de <b>${next === "from" ? "salida" : "llegada"}</b>.</p>
          <div class="fb ok"><b>${fmt(val)} ${L.units[from]} = ${fmt(val * factor)} ${L.units[to]}</b>
          ${steps === 0 ? "Es la misma unidad." : `${steps > 0 ? "Bajas" : "Subes"} ${Math.abs(steps)} escalón${Math.abs(steps) > 1 ? "es" : ""}: ${steps > 0 ? "multiplicas" : "divides"} por ${fmt(L.step)} en cada uno, es decir, ${steps > 0 ? "×" : "÷"} ${fmt(Math.pow(L.step, Math.abs(steps)))}.`}
          ${L.step > 10 ? `<br>En ${L.name} cada escalón vale ${fmt(L.step)} (no 10).` : ""}</div>`;
        el.querySelector("#st-m").addEventListener("change", (e) => { L = LADDERS[e.target.value]; draw(); });
        el.querySelector("#st-v").addEventListener("change", (e) => { val = parseFloat(e.target.value) || 0; draw(); });
        el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => {
          if (next === "from") { from = +b.dataset.i; next = "to"; } else { to = +b.dataset.i; next = "from"; }
          draw();
        }));
      }
      draw();
    },
  };

  window.LABS = { heating, float: floatLab, stairs };
})();
