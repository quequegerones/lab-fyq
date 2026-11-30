// Endless problem generators. Each returns a question object understood by app.js.
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[rnd(0, arr.length - 1)];
  const fmt = (n) => {
    // Spanish decimal comma, no float noise.
    const s = Number(n.toPrecision(10)).toString();
    if (s.includes("e")) return Number(n).toLocaleString("es-ES", { maximumSignificantDigits: 10, useGrouping: false });
    return s.replace(".", ",");
  };
  const sup = (e) => String(e).replace(/[-0-9]/g, (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)]);
  const sci = (m, e) => `${fmt(m)} · 10${sup(e)}`;

  const LADDERS = [
    { name: "longitud", units: ["km", "hm", "dam", "m", "dm", "cm", "mm"], step: 10 },
    { name: "masa", units: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], step: 10 },
    { name: "capacidad", units: ["kL", "hL", "daL", "L", "dL", "cL", "mL"], step: 10 },
    { name: "superficie", units: ["km²", "hm²", "dam²", "m²", "dm²", "cm²", "mm²"], step: 100 },
    { name: "volumen", units: ["km³", "hm³", "dam³", "m³", "dm³", "cm³", "mm³"], step: 1000 },
  ];

  function conv(level) {
    const ladders = level > 1 ? LADDERS : LADDERS.slice(0, 3);
    const L = pick(ladders);
    const maxJump = L.step === 10 ? 4 : 2;
    let i = rnd(0, 6), j;
    do { j = rnd(Math.max(0, i - maxJump), Math.min(6, i + maxJump)); } while (j === i);
    const value = pick([1.5, 2.3, 4, 7.2, 12, 25, 36, 0.8, 0.45, 150, 320, 5.6]);
    const factor = Math.pow(L.step, j - i);
    const answer = value * factor;
    const steps = Math.abs(j - i);
    const dir = j > i ? "bajas" : "subes";
    const op = j > i ? "multiplicas" : "divides";
    return {
      t: "num", q: `Convierte ${fmt(value)} ${L.units[i]} a ${L.units[j]}.`, a: answer, tol: 1e-6, u: L.units[j],
      e: `De ${L.units[i]} a ${L.units[j]} ${dir} ${steps} escalón${steps > 1 ? "es" : ""}: ${op} por ${fmt(L.step)} en cada uno. ` +
        `${fmt(value)} ${L.units[i]} = ${fmt(answer)} ${L.units[j]} (${sci(...toSci(answer))} ${L.units[j]}).`,
    };
  }

  function time() {
    const cases = [
      () => { const h = pick([0.5, 1.5, 2, 2.5, 3]); return [`${fmt(h)} h`, "s", h * 3600, `1 h = 3600 s, así que ${fmt(h)} h · 3600 s/h = ${fmt(h * 3600)} s.`]; },
      () => { const m = pick([15, 45, 90, 150]); return [`${m} min`, "h", m / 60, `1 h = 60 min, así que ${m} min · (1 h / 60 min) = ${fmt(m / 60)} h.`]; },
      () => { const s = pick([900, 1800, 5400, 7200]); return [`${s} s`, "min", s / 60, `1 min = 60 s, así que ${s} s · (1 min / 60 s) = ${fmt(s / 60)} min.`]; },
      () => { const d = pick([1, 2, 0.5]); return [`${fmt(d)} días`, "h", d * 24, `1 día = 24 h, así que ${fmt(d)} · 24 = ${fmt(d * 24)} h.`]; },
    ];
    const [from, u, a, e] = pick(cases)();
    return { t: "num", q: `Convierte ${from} a ${u} usando un factor de conversión.`, a, tol: 1e-6, u, e };
  }

  function toSci(n) {
    if (n === 0) return [0, 0];
    const e = Math.floor(Math.log10(Math.abs(n)));
    return [Number((n / Math.pow(10, e)).toPrecision(6)), e];
  }

  function sciQ() {
    const m = pick([1.2, 2.5, 3.4, 4.7, 5.06, 6.3, 7.81, 9.1]);
    const e = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
    const n = m * Math.pow(10, e);
    const plain = n.toLocaleString("es-ES", { maximumSignificantDigits: 6, useGrouping: false, maximumFractionDigits: 12 });
    const kind = rnd(0, 2);
    if (kind === 0) {
      return { t: "num", q: `Escribe en notación decimal: ${sci(m, e)}`, a: n, tol: 1e-9,
        e: `El exponente ${e} mueve la coma ${Math.abs(e)} lugares hacia la ${e > 0 ? "derecha" : "izquierda"}: ${plain}.` };
    }
    if (kind === 1) {
      return { t: "num", q: `¿Qué exponente tiene la potencia de 10 al escribir ${plain} en notación científica?`, a: e, tol: 0,
        e: `${plain} = ${sci(m, e)}. La coma se mueve ${Math.abs(e)} lugares; el exponente es ${e > 0 ? "positivo porque el número es grande" : "negativo porque el número es menor que 1"}.` };
    }
    const wrong = [sci(m * 10, e), sci(m, -e), sci(m / 10, e + 2)];
    const o = [sci(m, e), ...wrong].sort(() => Math.random() - 0.5);
    return { t: "mc", q: `¿Cómo se escribe ${plain} en notación científica?`, o, a: o.indexOf(sci(m, e)),
      e: `En notación científica el número delante de la potencia tiene una sola cifra entera distinta de cero: ${sci(m, e)}.` };
  }

  const MATERIALS = [
    ["aluminio", 2.7], ["hierro", 7.9], ["cobre", 8.9], ["plata", 10.5], ["plomo", 11.3], ["oro", 19.3],
    ["corcho", 0.25], ["madera de pino", 0.5], ["hielo", 0.92], ["aceite", 0.92], ["agua", 1], ["vidrio", 2.5],
  ];

  function dens(level) {
    const [name, d] = pick(MATERIALS);
    const kind = rnd(0, level > 1 ? 4 : 2);
    if (kind === 0) {
      const V = pick([10, 20, 25, 50, 100, 200]); const m = d * V;
      return { t: "num", q: `Un objeto tiene una masa de ${fmt(m)} g y ocupa un volumen de ${V} cm³. ¿Cuál es su densidad?`, a: d, tol: 0.011, u: "g/cm³",
        e: `d = m / V = ${fmt(m)} g / ${V} cm³ = ${fmt(d)} g/cm³. Coincide con la densidad de: ${name}.` };
    }
    if (kind === 1) {
      const V = pick([5, 12, 30, 40, 150]); const m = d * V;
      return { t: "num", q: `¿Qué masa tiene un trozo de ${name} (d = ${fmt(d)} g/cm³) que ocupa ${V} cm³?`, a: m, tol: 0.011, u: "g",
        e: `Despejamos la masa: m = d · V = ${fmt(d)} g/cm³ · ${V} cm³ = ${fmt(m)} g.` };
    }
    if (kind === 2) {
      const V = pick([4, 10, 20, 60, 80]); const m = d * V;
      return { t: "num", q: `¿Qué volumen ocupan ${fmt(m)} g de ${name} (d = ${fmt(d)} g/cm³)?`, a: V, tol: 0.011, u: "cm³",
        e: `Despejamos el volumen: V = m / d = ${fmt(m)} g / ${fmt(d)} g/cm³ = ${fmt(V)} cm³.` };
    }
    if (kind === 3) {
      const v0 = pick([20, 30, 40, 50]); const V = pick([5, 8, 10, 15]); const m = d * V;
      return { t: "num", q: `Una probeta contiene ${v0} mL de agua. Al sumergir una pieza de ${fmt(m)} g, el nivel sube hasta ${v0 + V} mL. ¿Cuál es la densidad de la pieza?`, a: d, tol: 0.011, u: "g/cm³",
        e: `El volumen de la pieza es el agua desplazada: ${v0 + V} − ${v0} = ${V} mL = ${V} cm³. d = ${fmt(m)} g / ${V} cm³ = ${fmt(d)} g/cm³ (${name}).` };
    }
    return { t: "num", q: `La densidad ${name === "agua" ? "del agua" : "del material «" + name + "»"} es ${fmt(d)} g/cm³. Exprésala en kg/m³.`, a: d * 1000, tol: 1e-6, u: "kg/m³",
      e: `1 g/cm³ = 1000 kg/m³, así que ${fmt(d)} g/cm³ = ${fmt(d * 1000)} kg/m³.` };
  }

  function floatQ() {
    const liquids = [["agua", 1], ["aceite", 0.92], ["mercurio", 13.6]];
    const [ln, ld] = pick(liquids);
    let [name, d] = pick(MATERIALS.filter((m) => m[0] !== ln && Math.abs(m[1] - ld) > 0.05));
    const floats = d < ld;
    return { t: "mc", q: `Un trozo de ${name} (d = ${fmt(d)} g/cm³) se deja en ${ln} (d = ${fmt(ld)} g/cm³). ¿Qué ocurre?`, o: ["Flota", "Se hunde"], a: floats ? 0 : 1,
      e: `${floats ? "Flota" : "Se hunde"} porque su densidad (${fmt(d)}) es ${floats ? "menor" : "mayor"} que la del líquido (${fmt(ld)}).` };
  }

  window.GENS = {
    conv: { title: "Cambios de unidades", make: (lvl) => (Math.random() < 0.2 ? time() : conv(lvl)) },
    sci: { title: "Notación científica", make: sciQ },
    dens: { title: "Problemas de densidad", make: (lvl) => (Math.random() < 0.2 ? floatQ() : dens(lvl)) },
  };
  window.FMT = { fmt, sci, toSci, LADDERS, MATERIALS };
})();
