/* English 4 Nicole: app de una sola página, sin servidor. El progreso se guarda en el teléfono (localStorage). */
(function () {
  "use strict";

  // ------------------------------------------------------------------ utilidades
  const $app = document.getElementById("app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  const clp = (n) => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const norm = (s) => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9áéíóúñü' ]/g, " ").replace(/\s+/g, " ").trim();

  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function words(n) {
    n = Math.round(n);
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + words(n % 100) : "");
    if (n < 1000000) return words(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + words(n % 1000) : "");
    return words(Math.floor(n / 1000000)) + " million" + (n % 1000000 ? " " + words(n % 1000000) : "");
  }

  // ------------------------------------------------------------------ estado guardado
  const KEY = "ipb_v1";
  const DEFAULT = { name: "", cards: {}, xp: 0, streak: 0, lastDay: null, accent: "us", rate: 0.9, carta: null, bar: null, simDone: {}, best: {} };
  let S;
  try { S = Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = Object.assign({}, DEFAULT); }
  if (!S.carta) { S.carta = JSON.parse(JSON.stringify(window.CARTA_VOLCAN.items)); S.bar = window.CARTA_VOLCAN.bar; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* almacenamiento lleno o bloqueado */ } };
  save();

  function touchStreak() {
    const t = today();
    if (S.lastDay === t) return;
    S.streak = S.lastDay === t - 1 ? S.streak + 1 : 1;
    S.lastDay = t;
  }

  const LEVELS = [[0, "Novata", "🌱"], [150, "Aprendiz", "🙂"], [400, "Garzona", "🍽️"], [900, "Garzona Pro", "⭐"], [1800, "Bartender bilingüe", "🍸"], [3500, "Leyenda del bar", "🌋"]];
  function level() {
    let i = 0; while (i + 1 < LEVELS.length && S.xp >= LEVELS[i + 1][0]) i++;
    const cur = LEVELS[i], next = LEVELS[i + 1];
    const pct = next ? Math.round(((S.xp - cur[0]) / (next[0] - cur[0])) * 100) : 100;
    return { name: cur[1], icon: cur[2], next: next ? next[1] : null, toNext: next ? next[0] - S.xp : 0, pct };
  }

  // ------------------------------------------------------------------ tarjetas (frases a aprender)
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
  function priceLabel(it) {
    if (it.sizes) return (isUnits(it) ? "5u " : "Chica ") + clp(it.sizes[0]) + " · " + (isUnits(it) ? "10u " : "Grande ") + clp(it.sizes[1]);
    return clp(it.price) + (it.happy ? " · Happy (2) " + clp(it.happy) : "");
  }
  const isUnits = (it) => /five or ten/i.test(it.en || "");
  function priceSentence(it) {
    if (it.sizes) {
      const [a, b] = isUnits(it) ? ["Five", "ten"] : ["The small one", "the large one"];
      return { en: `${a} ${isUnits(it) ? "are" : "is"} ${words(it.sizes[0])} pesos, and ${b} ${isUnits(it) ? "are" : "is"} ${words(it.sizes[1])}.`, es: isUnits(it) ? `Cinco cuestan ${clp(it.sizes[0])} y diez cuestan ${clp(it.sizes[1])}.` : `La chica cuesta ${clp(it.sizes[0])} y la grande ${clp(it.sizes[1])}.` };
    }
    let en = `It's ${words(it.price)} pesos.`, es = `Cuesta ${clp(it.price)}.`;
    if (it.happy) { en += ` In happy hour, two are ${words(it.happy)}.`; es += ` En happy hour, dos por ${clp(it.happy)}.`; }
    return { en, es };
  }

  let CARDS = [], BYID = {};
  function buildCards() {
    CARDS = []; BYID = {};
    const nm = S.name || "Ana";
    window.CORE_UNITS.forEach((u) => u.phrases.forEach((ph) => {
      CARDS.push({ id: u.id + "." + ph.id, unit: u.id, kind: "phrase", listen: !!u.listen, key: !!ph.k,
        en: ph.en.replace("{name}", nm), es: ph.es.replace("{name}", nm), p: ph.p ? ph.p.replace("{name}", nm) : "" });
    }));
    (S.carta || []).forEach((it) => {
      CARDS.push({ id: "c." + it.id + ".d", unit: "carta", cat: it.cat, kind: "desc", item: it, key: true, en: it.en, es: it.es, title: it.name });
      const ps = priceSentence(it);
      CARDS.push({ id: "c." + it.id + ".p", unit: "carta", cat: it.cat, kind: "price", item: it, en: ps.en, es: ps.es, title: it.name, answer: priceLabel(it) });
    });
    CARDS.forEach((c) => (BYID[c.id] = c));
  }
  buildCards();

  const prog = (id) => S.cards[id];
  const seen = (c) => !!S.cards[c.id];
  const isDue = (c) => seen(c) && S.cards[c.id].due <= today();
  const unitCards = (uid) => CARDS.filter((c) => c.unit === uid);
  const dueCards = () => CARDS.filter(isDue).sort((a, b) => S.cards[a.id].due - S.cards[b.id].due);
  function unitDone(uid) { const cs = unitCards(uid); return cs.length > 0 && cs.every(seen); }
  function unitUnlocked(i) { return i === 0 || unitDone(window.CORE_UNITS[i - 1].id) || window.CORE_UNITS.slice(0, i).every((u) => unitDone(u.id)); }

  function grade(c, ok) {
    const t = today(), p = S.cards[c.id] || { box: 0, ok: 0, bad: 0 };
    if (ok) p.box = Math.min((p.box || 0) + 1, INTERVALS.length - 1); else p.box = 1;
    p.due = t + INTERVALS[p.box];
    ok ? p.ok++ : p.bad++;
    S.cards[c.id] = p;
  }

  // ------------------------------------------------------------------ voz (texto a audio del iPhone) y micrófono
  const synth = window.speechSynthesis;
  let VOICES = [];
  function loadVoices() { if (synth) VOICES = synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang)); }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  const ACCENTS = { us: ["en-US", "Gringo (EE.UU.)"], gb: ["en-GB", "Británico"], au: ["en-AU", "Australiano"] };
  const PREFER = { "en-US": ["Samantha", "Ava", "Allison", "Google US English"], "en-GB": ["Daniel", "Kate", "Serena", "Google UK English Female"], "en-AU": ["Karen", "Catherine", "Lee"] };
  function voiceFor(lang) {
    const L = lang.toLowerCase().replace("_", "-");
    const list = VOICES.filter((v) => v.lang.toLowerCase().replace("_", "-") === L);
    for (const n of PREFER[lang] || []) { const v = list.find((x) => x.name.indexOf(n) === 0); if (v) return v; }
    return list.find((v) => v.localService) || list[0] || VOICES[0] || null;
  }
  function speak(text, opt) {
    opt = opt || {};
    if (!synth || !text) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g, " ").replace(/·/g, ","));
      const lang = opt.lang || ACCENTS[S.accent][0];
      const v = voiceFor(lang);
      if (v) u.voice = v;
      u.lang = v ? v.lang : lang;
      u.rate = opt.slow ? 0.6 : S.rate || 0.9;
      synth.speak(u);
    } catch (e) { /* sin voz disponible */ }
  }
  const randomLang = () => pick(["en-US", "en-GB", "en-AU"]);

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(target, cb) {
    if (!SR) { cb(null, "Tu navegador no permite usar el micrófono aquí."); return; }
    let rec;
    try { rec = new SR(); } catch (e) { cb(null, "No se pudo abrir el micrófono."); return; }
    rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 3;
    let done = false;
    rec.onresult = (ev) => {
      done = true;
      const alts = Array.from(ev.results[0]).map((a) => a.transcript);
      const tw = norm(target).split(" ");
      let best = 0, heard = alts[0] || "";
      alts.forEach((a) => { const hw = norm(a).split(" "); const hit = tw.filter((w) => hw.includes(w)).length / tw.length; if (hit > best) { best = hit; heard = a; } });
      cb({ score: best, heard });
    };
    rec.onerror = (ev) => { if (!done) { done = true; cb(null, ev.error === "not-allowed" ? "Debes permitir el micrófono en Ajustes de Safari." : "No te escuché bien. Intenta de nuevo."); } };
    rec.onend = () => { if (!done) { done = true; cb(null, "No te escuché. Toca el micrófono y habla cerca del teléfono."); } };
    rec.start();
  }

  // sonidos cortos de acierto/error
  let actx;
  function beep(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      const t = actx.currentTime;
      o.frequency.setValueAtTime(ok ? 660 : 220, t);
      if (ok) o.frequency.setValueAtTime(880, t + 0.09);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.start(t); o.stop(t + 0.26);
    } catch (e) { /* sin audio */ }
    if (navigator.vibrate) navigator.vibrate(ok ? 20 : [40, 40, 40]);
  }

  // ------------------------------------------------------------------ navegación
  let view = { name: S.name ? "home" : "welcome" };
  const stack = [];
  function go(name, data, replace) { if (!replace) stack.push(view); view = Object.assign({ name }, data || {}); render(); window.scrollTo(0, 0); }
  function back() { view = stack.pop() || { name: "home" }; if (synth) synth.cancel(); render(); window.scrollTo(0, 0); }
  function home() { stack.length = 0; view = { name: "home" }; if (synth) synth.cancel(); render(); window.scrollTo(0, 0); }

  const topbar = (title, opts) => `<header class="top"><button class="icon-btn" data-a="back" aria-label="Volver">←</button><h1>${esc(title)}</h1>${opts && opts.right ? opts.right : '<span class="icon-btn ghost"></span>'}</header>`;

  // ------------------------------------------------------------------ pantallas
  const V = {};

  V.welcome = () => `
    <div class="welcome">
      <img class="logo-img" src="icons/logo.png" alt="Gato blanco en pixel art" width="120" height="120">
      <h1>English 4 Nicole</h1>
      <p class="lead">Aprende el inglés que de verdad usas atendiendo: pedir, recomendar, cobrar y conversar con turistas.</p>
      <ul class="bul">
        <li>⏱️ 10 minutos al día</li><li>🔊 Escucha y repite en voz alta</li><li>🎮 Simulador de clientes reales</li><li>📋 Practica la carta de tu bar</li>
      </ul>
      <label class="field">¿Cómo te llamas?<input id="nm" autocomplete="given-name" placeholder="Tu nombre" maxlength="20"></label>
      <button class="btn big" data-a="start">Empezar 🚀</button>
      <p class="small muted">Tu progreso queda guardado en este teléfono. No necesitas cuenta ni internet.</p>
    </div>`;

  V.home = () => {
    const L = level(), due = dueCards().length;
    const learned = CARDS.filter((c) => c.unit !== "carta" && seen(c)).length, total = CARDS.filter((c) => c.unit !== "carta").length;
    const nextU = window.CORE_UNITS.find((u, i) => unitUnlocked(i) && !unitDone(u.id));
    const cta = due > 0
      ? `<button class="btn big" data-a="review">🔁 Repasar ahora <span class="pill">${due}</span></button><p class="small muted center">Repasar justo antes de olvidar es lo que hace que se quede en la memoria.</p>`
      : nextU ? `<button class="btn big" data-a="unit" data-id="${nextU.id}">▶ Seguir: ${nextU.icon} ${esc(nextU.title)}</button>`
        : `<button class="btn big" data-a="sims">🎮 ¡Terminaste las lecciones! Ir al simulador</button>`;
    return `
      <header class="hero">
        <div class="brand"><img src="icons/logo.png" alt="" width="28" height="28"> English 4 Nicole</div>
        <div class="row between">
          <div><div class="hi">¡Hola, ${esc(S.name)}!</div><div class="lvl">${L.icon} ${esc(L.name)}</div></div>
          <div class="streak" title="Días seguidos">🔥 ${S.streak || 0}</div>
        </div>
        <div class="bar"><span style="width:${L.pct}%"></span></div>
        <div class="small">${S.xp} XP${L.next ? ` · faltan ${L.toNext} para <b>${esc(L.next)}</b>` : " · ¡nivel máximo!"} · ${learned}/${total} frases</div>
      </header>
      <main class="pad">
        ${cta}
        <div class="grid">
          <button class="tile" data-a="units"><span>📚</span>Lecciones</button>
          <button class="tile" data-a="sims"><span>🎮</span>Simulador de clientes</button>
          <button class="tile" data-a="carta"><span>📋</span>Mi carta<small>${esc(S.bar || "")}</small></button>
          <button class="tile" data-a="numbers"><span>💵</span>¿Cuánto es?</button>
          <button class="tile" data-a="turno"><span>⏱️</span>Modo turno<small>repaso exprés</small></button>
          <button class="tile" data-a="settings"><span>⚙️</span>Ajustes y ayuda</button>
        </div>
      </main>`;
  };

  V.units = () => `${topbar("Lecciones")}
    <main class="pad list">
      ${window.CORE_UNITS.map((u, i) => {
        const cs = unitCards(u.id), n = cs.filter(seen).length, open = unitUnlocked(i);
        return `<button class="card unit ${open ? "" : "locked"}" data-a="${open ? "unit" : "locked"}" data-id="${u.id}">
          <span class="uicon">${open ? u.icon : "🔒"}</span>
          <span class="ubody"><b>${i + 1}. ${esc(u.title)}</b><small>${esc(u.desc)}</small>
          <span class="bar thin"><span style="width:${Math.round((n / cs.length) * 100)}%"></span></span></span>
          <span class="ucount">${n === cs.length ? "✅" : n + "/" + cs.length}</span></button>`;
      }).join("")}
    </main>`;

  V.unit = () => {
    const u = window.CORE_UNITS.find((x) => x.id === view.id);
    const cs = unitCards(u.id), fresh = cs.filter((c) => !seen(c)).length;
    return `${topbar(u.icon + " " + u.title)}
      <main class="pad">
        <div class="tip">💡 ${esc(u.tip)}</div>
        ${fresh ? `<button class="btn big" data-a="learn" data-id="${u.id}">Aprender ${Math.min(5, fresh)} frases nuevas</button>`
          : `<button class="btn big" data-a="practice" data-id="${u.id}">🔁 Practicar esta unidad</button>`}
        <h3>Frases de la unidad</h3>
        <div class="list">${cs.map((c) => phraseRow(c, !seen(c))).join("")}</div>
      </main>`;
  };
  function phraseRow(c, hidden) {
    return `<div class="phrase ${hidden ? "hidden" : ""}">
      <button class="icon-btn" data-a="say" data-t="${esc(c.en)}" aria-label="Escuchar">🔊</button>
      <div><div class="en">${esc(c.en)}</div><div class="es">${esc(c.es)}</div>${c.p ? `<div class="pr">🗣️ ${esc(c.p)}</div>` : ""}</div></div>`;
  }

  // ---------- sesión de aprendizaje / repaso
  const tokens = (s) => s.split(" ").filter(Boolean);
  function canOrder(c) { const t = tokens(c.en); return c.kind === "phrase" && t.length >= 3 && t.length <= 9; }
  function hardTypes(c) {
    if (c.kind === "desc") return ["desc_listen", "desc_mc"];
    if (c.kind === "price") return ["price_listen"];
    if (c.listen) return ["listen", "mc_en2es"];
    return ["listen", "mc_es2en"].concat(canOrder(c) ? ["order"] : []);
  }
  const easyType = (c) => (c.kind === "desc" ? "desc_mc" : c.kind === "price" ? "price_listen" : c.listen ? "listen" : "mc_en2es");

  function newSession(title, newCards, reviewCards, mode) {
    const q = [];
    newCards.forEach((c) => { q.push({ type: "present", c }); q.push({ type: easyType(c), c }); });
    let mix = [];
    newCards.forEach((c) => { const hs = shuffle(hardTypes(c)); mix.push({ type: hs[0], c }); if (hs[1]) mix.push({ type: hs[1], c }); });
    reviewCards.forEach((c) => mix.push({ type: pick(hardTypes(c)), c }));
    mix = shuffle(mix);
    // evita que el mismo ejercicio salga dos veces seguidas
    for (let i = 1; i < mix.length; i++) if (mix[i].c === mix[i - 1].c) { const j = mix.findIndex((m, k) => k > i && m.c !== mix[i].c); if (j > 0) [mix[i], mix[j]] = [mix[j], mix[i]]; }
    q.push(...mix);
    return { title, q, i: 0, mode, newIds: newCards.map((c) => c.id), revIds: reviewCards.map((c) => c.id), first: {}, retries: {}, xp: 0, ok: 0, bad: 0 };
  }
  function startLearn(pool, title) {
    const fresh = pool.filter((c) => !seen(c)).slice(0, 5);
    const rev = pool.filter(isDue).slice(0, 5);
    if (!fresh.length && !rev.length) { toast("No hay frases nuevas aquí. ¡Bien!"); return; }
    go("session", { s: newSession(title, fresh, rev) });
  }
  function startReview(cards, title) {
    if (!cards.length) { toast("No tienes repasos pendientes 🎉"); return; }
    go("session", { s: newSession(title, [], cards.slice(0, 20)) });
  }

  function distractors(c, field, n) {
    const same = CARDS.filter((x) => x !== c && x.kind === c.kind && (c.unit === "carta" ? x.cat === c.cat : x.unit === c.unit));
    const others = CARDS.filter((x) => x !== c && x.kind === c.kind);
    const out = [], seenTxt = new Set([norm(c[field])]);
    for (const x of shuffle(same).concat(shuffle(others))) {
      const t = x[field]; if (!t || seenTxt.has(norm(t))) continue;
      seenTxt.add(norm(t)); out.push(t); if (out.length >= n) break;
    }
    return out;
  }
  function fakePrices(it) {
    const base = it.sizes ? it.sizes : [it.price, it.happy].filter(Boolean);
    const outs = new Set(), real = priceLabel(it);
    let guard = 0;
    while (outs.size < 3 && guard++ < 60) {
      const delta = pick([100, 200, 300, 500, 1000, 1500, 2000, 3000]) * pick([-1, 1]);
      const f = Object.assign({}, it);
      if (it.sizes) f.sizes = base.map((v, k) => Math.max(500, v + (k === 0 || Math.random() < 0.5 ? delta : 0)));
      else { f.price = Math.max(500, it.price + delta); if (it.happy) f.happy = Math.max(f.price + 500, it.happy + (Math.random() < 0.5 ? delta : 0)); }
      const l = priceLabel(f); if (l !== real) outs.add(l);
    }
    return Array.from(outs);
  }

  function prepare(ex) {
    if (ex.ready || ex.type === "present") return;
    ex.ready = true;
    const c = ex.c;
    if (ex.type === "mc_en2es" || ex.type === "listen") { ex.answer = c.es; ex.opts = shuffle([c.es].concat(distractors(c, "es", 2))); }
    if (ex.type === "mc_es2en") { ex.answer = c.en; ex.opts = shuffle([c.en].concat(distractors(c, "en", 2))); }
    if (ex.type === "desc_mc") { ex.answer = c.en; ex.opts = shuffle([c.en].concat(distractors(c, "en", 2))); }
    if (ex.type === "desc_listen") { ex.answer = c.title; ex.opts = shuffle([c.title].concat(distractors(c, "title", 2))); }
    if (ex.type === "price_listen") { ex.answer = c.answer; ex.opts = shuffle([c.answer].concat(fakePrices(c.item))); }
    if (ex.type === "order") { ex.answer = c.en; ex.pool = shuffle(tokens(c.en).map((t, k) => ({ t, k }))); ex.built = []; }
    ex.lang = ex.type === "listen" || ex.type === "desc_listen" || ex.type === "price_listen" ? (S.accent === "mix" ? randomLang() : ACCENTS[S.accent][0]) : null;
  }

  const PROMPT = {
    mc_en2es: "¿Qué significa?", mc_es2en: "¿Cómo se dice en inglés?", listen: "Escucha. ¿Qué dijo?",
    order: "Ordena la frase en inglés", desc_mc: "El cliente pregunta qué es. ¿Qué le dices?", desc_listen: "Escucha. ¿De qué producto habla?", price_listen: "Escucha el precio. ¿Cuál es?"
  };

  V.session = () => {
    const s = view.s, ex = s.q[s.i];
    if (!ex) return sessionEnd(s);
    prepare(ex);
    const pct = Math.round((s.i / s.q.length) * 100);
    const head = `<header class="top"><button class="icon-btn" data-a="quit" aria-label="Salir">✕</button><div class="bar grow"><span style="width:${pct}%"></span></div><span class="xp">+${s.xp}</span></header>`;
    const c = ex.c;
    if (ex.type === "present") {
      return `${head}<main class="pad ex">
        <div class="tag">✨ Nueva frase</div>
        ${c.title ? `<div class="item-title">${esc(c.title)}</div>` : ""}
        <div class="big-en">${esc(c.en)}</div>
        ${c.p ? `<div class="pr big">🗣️ ${esc(c.p)}</div>` : ""}
        <div class="es big">${esc(c.es)}</div>
        <div class="row center gap">
          <button class="btn round" data-a="say" data-t="${esc(c.en)}">🔊 Escuchar</button>
          <button class="btn round alt" data-a="sayslow" data-t="${esc(c.en)}">🐢 Lento</button>
          ${SR && c.kind === "phrase" ? `<button class="btn round alt" data-a="mic" data-t="${esc(c.en)}">🎤 Dilo tú</button>` : ""}
        </div>
        <div id="micres" class="small center"></div>
        <p class="small muted center">Escúchala y repítela en voz alta 2 o 3 veces. Hablar en voz alta ayuda mucho más que leer.</p>
        <button class="btn big bottom" data-a="next">Siguiente →</button>
      </main>`;
    }
    let body = "";
    const prompt = `<div class="prompt">${PROMPT[ex.type]}</div>`;
    if (ex.type === "mc_en2es") body = `<div class="q-en">${esc(c.en)} <button class="icon-btn" data-a="say" data-t="${esc(c.en)}">🔊</button></div>`;
    if (ex.type === "mc_es2en") body = `<div class="q-es">${esc(c.es)}</div>`;
    if (ex.type === "desc_mc") body = `<div class="q-es">“What is the <b>${esc(c.title)}</b>?”</div><div class="small muted center">(¿Qué es el/la ${esc(c.title)}?)</div>`;
    if (ex.type === "listen" || ex.type === "desc_listen" || ex.type === "price_listen") {
      body = `<div class="row center gap"><button class="btn round huge" data-a="sayex">🔊</button><button class="btn round alt" data-a="sayexslow">🐢</button></div>
        ${ex.type === "price_listen" ? `<div class="small muted center">${esc(c.title)}</div>` : ""}`;
    }
    if (ex.type === "order") {
      body = `<div class="q-es">${esc(c.es)}</div>
        <div class="built" id="built">${ex.built.map((b, k) => `<button class="chip on" data-a="unbuild" data-k="${k}">${esc(b.t)}</button>`).join("") || '<span class="muted small">Toca las palabras en orden…</span>'}</div>
        <div class="poolw">${ex.pool.map((b, k) => `<button class="chip" data-a="build" data-k="${k}">${esc(b.t)}</button>`).join("")}</div>
        <button class="btn big bottom" data-a="checkorder" ${ex.pool.length ? "disabled" : ""}>Comprobar</button>`;
    } else {
      body += `<div class="opts">${ex.opts.map((o, k) => `<button class="opt" data-a="answer" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
    }
    return `${head}<main class="pad ex">${prompt}${body}<div id="fb"></div></main>`;
  };

  function sessionEnd(s) {
    if (!s.closed) {
      s.closed = true;
      const t = today();
      s.newIds.forEach((id) => { if (!S.cards[id]) S.cards[id] = { box: 1, due: t + 1, ok: 0, bad: 0 }; });
      s.revIds.forEach((id) => grade(BYID[id], s.first[id] !== false));
      s.xp += 20; S.xp += 20;
      touchStreak(); save();
    }
    const total = s.ok + s.bad, pct = total ? Math.round((s.ok / total) * 100) : 100;
    const msg = pct >= 90 ? "¡Impecable! 🌟" : pct >= 70 ? "¡Muy bien! 💪" : "¡Bien! La práctica hace al maestro 🙌";
    return `<main class="pad center end">
      <div class="logo">🎉</div><h1>${msg}</h1>
      <div class="stats"><div><b>+${s.xp}</b><small>XP</small></div><div><b>${pct}%</b><small>aciertos</small></div><div><b>🔥 ${S.streak}</b><small>días seguidos</small></div></div>
      ${s.newIds.length ? `<p>Aprendiste <b>${s.newIds.length}</b> frases nuevas. Mañana te las voy a preguntar de nuevo para que no se olviden.</p>` : ""}
      <button class="btn big" data-a="home">Volver al inicio</button>
    </main>`;
  }

  function answer(ok, ex) {
    const s = view.s, c = ex.c;
    ex.done = true;
    if (s.first[c.id] === undefined) s.first[c.id] = ok;
    if (ok) { s.ok++; s.xp += 10; S.xp += 10; } else {
      s.bad++;
      s.retries[c.id] = (s.retries[c.id] || 0) + 1;
      if (s.retries[c.id] <= 2) s.q.push({ type: pick(hardTypes(c).concat(easyType(c))), c });
    }
    save(); beep(ok);
    const fb = document.getElementById("fb");
    const correct = ex.type === "desc_listen" ? `${c.title}: ${c.en}` : ex.type === "price_listen" ? `${c.en} (${c.answer})` : c.en;
    const html = `<div class="feedback ${ok ? "good" : "bad"}">
      <div class="fb-title">${ok ? pick(["¡Correcto! ✅", "¡Bien! 🎯", "¡Eso! 💪", "¡Perfecto! ⭐"]) : "Casi… ❌ La respuesta es:"}</div>
      <div class="en">${esc(correct)} <button class="icon-btn" data-a="say" data-t="${esc(c.en)}">🔊</button></div>
      <div class="es">${esc(c.es)}</div>${c.p ? `<div class="pr">🗣️ ${esc(c.p)}</div>` : ""}
      <button class="btn big" data-a="next">Continuar →</button></div>`;
    if (fb) fb.innerHTML = html; else document.querySelector("main").insertAdjacentHTML("beforeend", html);
    document.querySelectorAll(".opt, .chip, [data-a=checkorder]").forEach((b) => (b.disabled = true));
    if (ok) speak(c.en);
    const f = document.querySelector(".feedback"); if (f) f.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  // ---------- simulador
  V.sims = () => `${topbar("Simulador de clientes")}
    <main class="pad list">
      <p class="muted">El cliente te habla con distintos acentos. Escúchalo (intenta sin mirar el texto) y elige la mejor respuesta.</p>
      ${window.SCENARIOS.map((sc) => {
        const ui = window.CORE_UNITS.findIndex((u) => u.id === sc.unlock), u = window.CORE_UNITS[ui];
        const open = unitCards(sc.unlock).filter(seen).length >= 5;
        const best = S.best[sc.id];
        return `<button class="card unit ${open ? "" : "locked"}" data-a="${open ? "sim" : "simlocked"}" data-id="${sc.id}" data-u="${esc(u.title)}">
          <span class="uicon">${open ? sc.icon : "🔒"}</span>
          <span class="ubody"><b>${esc(sc.title)}</b><small>${open ? sc.turns.length + " momentos" : "Avanza en: " + esc(u.title)}</small></span>
          <span class="ucount">${best != null ? (best === sc.turns.length ? "⭐" : best + "/" + sc.turns.length) : ""}</span></button>`;
      }).join("")}
    </main>`;

  V.sim = () => {
    const st = view.st, sc = st.sc, t = sc.turns[st.t];
    if (!t) {
      if (!st.closed) { st.closed = true; S.best[sc.id] = Math.max(S.best[sc.id] || 0, st.score); S.xp += st.score * 10 + 10; touchStreak(); save(); }
      return `<main class="pad center end"><div class="logo">${st.score === sc.turns.length ? "🏆" : "👏"}</div>
        <h1>${st.score === sc.turns.length ? "¡Cliente feliz!" : "¡Buen turno!"}</h1>
        <p>Respondiste bien <b>${st.score}</b> de <b>${sc.turns.length}</b>.</p>
        <div class="row center gap"><button class="btn" data-a="simagain">🔁 Otra vez</button><button class="btn alt" data-a="back">Otras situaciones</button></div></main>`;
    }
    if (!st.opts) { st.opts = shuffle([t.a].concat(t.w)); st.lang = randomLang(); st.show = false; st.answered = false; }
    const flag = { "en-US": "🇺🇸", "en-GB": "🇬🇧", "en-AU": "🇦🇺" }[st.lang];
    return `<header class="top"><button class="icon-btn" data-a="back">✕</button><h1>${esc(sc.icon + " " + sc.title)}</h1><span class="xp">${st.t + 1}/${sc.turns.length}</span></header>
      <main class="pad ex">
        <div class="scene"><div class="avatar">${sc.who}<small>${flag}</small></div>
          <div class="bubble"><button class="icon-btn" data-a="simsay">🔊</button>
            ${st.show || st.answered ? `<div class="en">${esc(t.c)}</div>${st.answered ? `<div class="es">${esc(t.ces)}</div>` : ""}` : `<button class="link" data-a="simshow">Ver texto</button>`}
            <button class="icon-btn" data-a="simslow">🐢</button></div></div>
        <div class="prompt">¿Qué le respondes?</div>
        <div class="opts">${st.opts.map((o, k) => `<button class="opt" data-a="simans" data-k="${k}" ${st.answered ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        <div id="fb"></div>
      </main>`;
  };

  // ---------- números
  function randomPrice() {
    const fromMenu = (S.carta || []).map((i) => i.price || (i.sizes && i.sizes[0])).filter(Boolean);
    if (fromMenu.length && Math.random() < 0.5) return pick(fromMenu);
    return (Math.floor(Math.random() * 290) + 10) * 100;
  }
  function confusions(n) {
    const out = new Set(), th = Math.floor(n / 1000), rest = n % 1000;
    if (th >= 13 && th <= 19) out.add((th - 10) * 10 * 1000 + rest);
    if (th % 10 === 0 && th >= 30 && th <= 90) out.add((th / 10 + 10) * 1000 + rest);
    let g = 0;
    while (out.size < 3 && g++ < 50) { const d = pick([100, 200, 500, 1000, 2000, 10000]) * pick([-1, 1]); if (n + d >= 500) out.add(n + d); }
    out.delete(n);
    return Array.from(out).slice(0, 3);
  }
  V.numbers = () => {
    const st = view.st;
    if (st.r >= 10) {
      if (!st.closed) { st.closed = true; S.xp += st.score * 5; touchStreak(); save(); }
      return `<main class="pad center end"><div class="logo">💵</div><h1>${st.score}/10 precios</h1><p>${st.score >= 8 ? "¡Ya cobras como una pro!" : "Sigue practicando: los números se vuelven automáticos con la repetición."}</p>
        <div class="row center gap"><button class="btn" data-a="numbers">🔁 Otra vez</button><button class="btn alt" data-a="home">Inicio</button></div></main>`;
    }
    if (!st.n) { st.n = randomPrice(); st.opts = shuffle([st.n].concat(confusions(st.n))); st.lang = S.accent === "mix" ? randomLang() : ACCENTS[S.accent][0]; st.answered = false; }
    return `<header class="top"><button class="icon-btn" data-a="back">✕</button><h1>¿Cuánto es?</h1><span class="xp">${st.r + 1}/10</span></header>
      <main class="pad ex">
        <div class="prompt">El cliente pregunta el precio. Escucha y elige.</div>
        <div class="row center gap"><button class="btn round huge" data-a="numsay">🔊</button><button class="btn round alt" data-a="numslow">🐢</button></div>
        <div class="opts two">${st.opts.map((o, k) => `<button class="opt price" data-a="numans" data-k="${k}" ${st.answered ? "disabled" : ""}>${clp(o)}</button>`).join("")}</div>
        <div id="fb"></div>
        <div class="tip small">💡 thirTEEN (13) vs THIRty (30): escucha dónde va la fuerza.</div>
      </main>`;
  };

  // ---------- modo turno
  V.turno = () => {
    const st = view.st, c = st.cards[st.i];
    if (!c) {
      if (!st.closed) { st.closed = true; S.xp += st.know * 3; touchStreak(); save(); }
      return `<main class="pad center end"><div class="logo">⏱️</div><h1>¡Lista para el turno!</h1><p>Te sabías <b>${st.know}</b> de <b>${st.cards.length}</b>. Las que no recordaste te las voy a preguntar pronto.</p><button class="btn big" data-a="home">Inicio</button></main>`;
    }
    return `<header class="top"><button class="icon-btn" data-a="back">✕</button><h1>Modo turno</h1><span class="xp">${st.i + 1}/${st.cards.length}</span></header>
      <main class="pad ex">
        <div class="prompt">¿Cómo lo dices en inglés?</div>
        ${c.title ? `<div class="item-title">${esc(c.title)}</div>` : ""}
        <div class="q-es">${esc(c.kind === "desc" ? "Explícale al cliente qué es: " + c.es : c.es)}</div>
        ${st.show ? `<div class="feedback neutral"><div class="en">${esc(c.en)} <button class="icon-btn" data-a="say" data-t="${esc(c.en)}">🔊</button></div>${c.p ? `<div class="pr">🗣️ ${esc(c.p)}</div>` : ""}
          <div class="row gap"><button class="btn alt grow" data-a="turnono">😅 No me acordé</button><button class="btn grow" data-a="turnoyes">😎 Lo sabía</button></div></div>`
          : `<p class="small muted center">Dilo en voz alta primero, después mira la respuesta.</p><button class="btn big" data-a="turnoshow">Ver respuesta</button>`}
      </main>`;
  };

  // ---------- mi carta
  V.carta = () => {
    const cat = view.cat || "all", items = S.carta.filter((i) => cat === "all" || i.cat === cat);
    const cc = CARDS.filter((c) => c.unit === "carta"), fresh = cc.filter((c) => !seen(c)).length, due = cc.filter(isDue).length;
    return `${topbar("📋 " + (S.bar || "Mi carta"), { right: '<button class="icon-btn" data-a="cartamenu" aria-label="Opciones">⋯</button>' })}
      <main class="pad">
        <button class="btn big" data-a="cartalearn">${fresh ? `▶ Practicar la carta (${fresh} por aprender)` : due ? `🔁 Repasar la carta (${due})` : "🔁 Practicar la carta"}</button>
        <div class="chips">${[["all", "Todo", "📋"]].concat(Object.entries(window.CATEGORIES).map(([k, v]) => [k, v.es, v.icon])).map(([k, l, ic]) =>
          `<button class="chip ${cat === k ? "on" : ""}" data-a="cartacat" data-id="${k}">${ic} ${esc(l)}</button>`).join("")}</div>
        <div class="list">${items.map((it) => `<div class="phrase menu-item">
            <button class="icon-btn" data-a="say" data-t="${esc(it.name + ". " + it.en)}">🔊</button>
            <div class="grow"><div class="row between"><b>${esc(it.name)}</b><span class="price-tag">${esc(priceLabel(it))}</span></div>
            <div class="en">${esc(it.en)}</div><div class="es">${esc(it.es)}</div></div>
            <button class="icon-btn ghost del" data-a="cartadel" data-id="${esc(it.id)}" aria-label="Borrar">🗑️</button></div>`).join("") || '<p class="muted center">No hay productos aquí todavía.</p>'}</div>
        <button class="btn alt big" data-a="cartaadd">➕ Agregar producto</button>
      </main>`;
  };

  V.cartamenu = () => `${topbar("Opciones de la carta")}
    <main class="pad list">
      <div class="tip">💡 Si cambias de trabajo, borra esta carta y arma la del bar nuevo. Las lecciones generales siguen igual: sirven en cualquier bar.</div>
      <button class="card" data-a="cartarename">✏️ Cambiar nombre del bar</button>
      <button class="card" data-a="cartanew">🆕 Empezar carta de otro bar (borra la actual)</button>
      <button class="card" data-a="cartaexport">📤 Compartir carta (copiar código)</button>
      <button class="card" data-a="cartaimport">📥 Cargar carta desde un código</button>
      <button class="card" data-a="cartavolcan">🌋 Restaurar carta de Bar Volcán</button>
    </main>`;

  V.cartaadd = () => `${topbar("Agregar producto")}
    <main class="pad form">
      <label class="field">Nombre (como sale en la carta)<input id="f_name" placeholder="Ej: Pisco Sour" maxlength="40"></label>
      <label class="field">Categoría<select id="f_cat">${Object.entries(window.CATEGORIES).map(([k, v]) => `<option value="${k}">${v.icon} ${esc(v.es)}</option>`).join("")}</select></label>
      <div class="row gap"><label class="field grow">Precio<input id="f_price" type="number" inputmode="numeric" placeholder="4200"></label>
      <label class="field grow">Precio grande / happy (opcional)<input id="f_price2" type="number" inputmode="numeric" placeholder=""></label></div>
      <label class="field row gap small"><input id="f_sizes" type="checkbox"> El segundo precio es tamaño grande (si no, es happy hour)</label>
      <div class="field">¿Qué lleva? Toca los ingredientes:
        <input id="f_search" placeholder="Buscar ingrediente…">
        <div class="chips wrap" id="f_ings">${window.INGREDIENTS.map(([es, en], k) => `<button class="chip" data-a="ing" data-k="${k}">${esc(es)}</button>`).join("")}</div></div>
      <div class="preview" id="f_prev"></div>
      <details><summary>Escribir la descripción en inglés yo misma (opcional)</summary>
        <label class="field">En inglés<input id="f_en" placeholder="It's a…"></label>
        <label class="field">En español<input id="f_es" placeholder="Es un…"></label></details>
      <button class="btn big" data-a="cartasave">Guardar</button>
    </main>`;

  function joinList(arr, and) { return arr.length <= 1 ? arr.join("") : arr.slice(0, -1).join(", ") + " " + and + " " + arr[arr.length - 1]; }
  function draftFromForm() {
    const ings = Array.from(document.querySelectorAll("#f_ings .chip.on")).map((b) => window.INGREDIENTS[+b.dataset.k]);
    const enO = (document.getElementById("f_en") || {}).value, esO = (document.getElementById("f_es") || {}).value;
    const en = enO && enO.trim() ? enO.trim() : ings.length ? `It has ${joinList(ings.map((i) => i[1]), "and")}.` : "";
    const es = esO && esO.trim() ? esO.trim() : ings.length ? `Tiene ${joinList(ings.map((i) => i[0]), "y")}.` : "";
    return { en, es };
  }

  V.settings = () => `${topbar("Ajustes y ayuda")}
    <main class="pad form">
      <label class="field">Tu nombre<input id="s_name" value="${esc(S.name)}" maxlength="20"></label>
      <div class="field">Acento de la voz
        <div class="chips">${Object.entries(ACCENTS).concat([["mix", ["", "Variado 🌎"]]]).map(([k, v]) => `<button class="chip ${S.accent === k ? "on" : ""}" data-a="accent" data-id="${k}">${esc(v[1])}</button>`).join("")}</div>
        <small class="muted">“Variado” mezcla acentos, como los turistas reales. El simulador siempre usa acentos variados.</small></div>
      <div class="field">Velocidad normal de la voz
        <div class="chips">${[[0.75, "Lenta"], [0.9, "Normal"], [1, "Rápida"]].map(([r, l]) => `<button class="chip ${S.rate === r ? "on" : ""}" data-a="rate" data-id="${r}">${l}</button>`).join("")}</div></div>
      <button class="btn alt" data-a="say" data-t="Hi! Welcome! Can I get you something to drink?">🔊 Probar voz</button>
      ${VOICES.length ? "" : '<p class="small warn">⚠️ No encontré voces en inglés. En iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Inglés, y descarga una (por ejemplo “Samantha”).</p>'}
      <button class="btn big" data-a="savesettings">Guardar</button>

      <h3>📲 Instalarla en el iPhone</h3>
      <ol class="small"><li>Abre este link en <b>Safari</b>.</li><li>Toca el botón <b>Compartir</b> (el cuadrado con flecha hacia arriba).</li><li>Elige <b>“Agregar a pantalla de inicio”</b>.</li><li>¡Listo! Queda como app y funciona sin internet.</li></ol>

      <h3>🧠 Cómo funciona</h3>
      <ul class="small">
        <li><b>Frases completas:</b> aprendes frases listas para usar, no gramática.</li>
        <li><b>Repaso espaciado:</b> la app te vuelve a preguntar cada frase justo antes de que se te olvide (1, 3, 7, 14, 30 días).</li>
        <li><b>Recordar antes de mirar:</b> intentar acordarse es lo que fija la memoria.</li>
        <li><b>En voz alta:</b> repite siempre en voz alta, aunque sea bajito.</li>
        <li><b>Situaciones reales:</b> el simulador te prepara para el turno.</li>
      </ul>
      <p class="small">Rutina ideal: 10 minutos al día. Primero <b>Repasar</b>, después <b>una lección</b>, y antes de entrar a trabajar el <b>Modo turno</b>.</p>

      <h3>💾 Tu progreso</h3>
      <p class="small muted">Se guarda en este teléfono (en Safari). Si borras los datos de Safari, se pierde.</p>
      <button class="btn danger" data-a="reset">Borrar todo mi progreso</button>
    </main>`;

  V.textbox = () => `${topbar(view.title)}
    <main class="pad form"><p class="small">${esc(view.help)}</p>
      <textarea id="tb" rows="10" ${view.readonly ? "readonly" : ""}>${esc(view.text || "")}</textarea>
      ${view.readonly ? `<button class="btn big" data-a="copytb">📋 Copiar</button>` : `<button class="btn big" data-a="importtb">Cargar</button>`}
    </main>`;

  // ------------------------------------------------------------------ render + acciones
  function render() { $app.innerHTML = (V[view.name] || V.home)(); }
  let toastT;
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.className = "show"; clearTimeout(toastT); toastT = setTimeout(() => (t.className = ""), 2600);
  }

  const A = {
    back, home,
    start() { const v = (document.getElementById("nm").value || "").trim(); if (!v) { toast("Escribe tu nombre 🙂"); return; } S.name = v; save(); buildCards(); home(); },
    say: (el) => speak(el.dataset.t),
    sayslow: (el) => speak(el.dataset.t, { slow: true }),
    units: () => go("units"), sims: () => go("sims"), carta: () => go("carta"), settings: () => go("settings"),
    unit: (el) => go("unit", { id: el.dataset.id }),
    locked: () => toast("🔒 Termina la lección anterior para desbloquear esta."),
    learn: (el) => { const u = window.CORE_UNITS.find((x) => x.id === el.dataset.id); startLearn(unitCards(u.id), u.title); },
    practice: (el) => { const u = window.CORE_UNITS.find((x) => x.id === el.dataset.id); startReview(shuffle(unitCards(u.id)).slice(0, 10), u.title); },
    review: () => startReview(dueCards(), "Repaso"),
    quit() { if (confirm("¿Salir de la lección? Lo que no terminaste no se guarda.")) back(); },
    next() { view.s.i++; render(); window.scrollTo(0, 0); autoplay(); },
    sayex() { const ex = view.s.q[view.s.i]; speak(ex.c.en, { lang: ex.lang }); },
    sayexslow() { const ex = view.s.q[view.s.i]; speak(ex.c.en, { lang: ex.lang, slow: true }); },
    answer(el) { const ex = view.s.q[view.s.i]; if (ex.done) return; const ok = ex.opts[+el.dataset.k] === ex.answer; el.classList.add(ok ? "right" : "wrong"); if (!ok) document.querySelectorAll(".opt").forEach((b, k) => { if (ex.opts[k] === ex.answer) b.classList.add("right"); }); answer(ok, ex); },
    build(el) { const ex = view.s.q[view.s.i]; ex.built.push(ex.pool.splice(+el.dataset.k, 1)[0]); render(); },
    unbuild(el) { const ex = view.s.q[view.s.i]; if (ex.done) return; ex.pool.push(ex.built.splice(+el.dataset.k, 1)[0]); render(); },
    checkorder() { const ex = view.s.q[view.s.i]; if (ex.done) return; const ok = norm(ex.built.map((b) => b.t).join(" ")) === norm(ex.answer); document.getElementById("built").classList.add(ok ? "right" : "wrong"); answer(ok, ex); },
    mic(el) {
      const out = document.getElementById("micres"); out.textContent = "🎙️ Escuchando… habla ahora";
      listen(el.dataset.t, (r, err) => {
        if (!r) { out.textContent = err; return; }
        out.innerHTML = r.score >= 0.8 ? `✅ ¡Muy bien! Escuché: “${esc(r.heard)}”` : r.score >= 0.5 ? `👍 Casi. Escuché: “${esc(r.heard)}”. Inténtalo otra vez.` : `🔁 Escuché: “${esc(r.heard)}”. Escucha de nuevo y repite.`;
        if (r.score >= 0.8) beep(true);
      });
    },
    // simulador
    sim(el) { const sc = window.SCENARIOS.find((x) => x.id === el.dataset.id); go("sim", { st: { sc, t: 0, score: 0 } }); setTimeout(simSay, 350); },
    simlocked: (el) => toast("🔒 Completa una lección de “" + el.dataset.u + "” para desbloquearla."),
    simsay: () => simSay(), simslow: () => simSay(true),
    simshow() { view.st.show = true; render(); },
    simagain() { view.st = { sc: view.st.sc, t: 0, score: 0 }; render(); setTimeout(simSay, 300); },
    simans(el) {
      const st = view.st, t = st.sc.turns[st.t]; if (st.answered) return;
      const ok = st.opts[+el.dataset.k] === t.a; st.answered = true; if (ok) st.score++;
      render(); beep(ok);
      document.querySelectorAll(".opt").forEach((b, k) => { if (st.opts[k] === t.a) b.classList.add("right"); else if (k === +el.dataset.k) b.classList.add("wrong"); });
      document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><div class="fb-title">${ok ? "¡Bien respondido! ✅" : "Mejor respuesta:"}</div>
        <div class="en">${esc(t.a)} <button class="icon-btn" data-a="say" data-t="${esc(t.a)}">🔊</button></div><div class="es">${esc(t.aes)}</div>
        <button class="btn big" data-a="simnext">Continuar →</button></div>`;
      speak(t.a, { lang: "en-US" });
      document.querySelector(".feedback").scrollIntoView({ behavior: "smooth", block: "end" });
    },
    simnext() { const st = view.st; st.t++; st.opts = null; render(); window.scrollTo(0, 0); if (st.sc.turns[st.t]) setTimeout(simSay, 250); },
    // números
    numbers() { if (view.name === "numbers") { view.st = { r: 0, score: 0 }; render(); } else go("numbers", { st: { r: 0, score: 0 } }); setTimeout(() => A.numsay(), 350); },
    numsay() { const st = view.st; if (st && st.n) speak(words(st.n) + " pesos", { lang: st.lang }); },
    numslow() { const st = view.st; speak(words(st.n) + " pesos", { lang: st.lang, slow: true }); },
    numans(el) {
      const st = view.st; if (st.answered) return; st.answered = true;
      const ok = st.opts[+el.dataset.k] === st.n; if (ok) st.score++;
      beep(ok);
      document.querySelectorAll(".opt").forEach((b, k) => { b.disabled = true; if (st.opts[k] === st.n) b.classList.add("right"); else if (k === +el.dataset.k) b.classList.add("wrong"); });
      document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><div class="fb-title">${ok ? "¡Correcto! ✅" : "Era " + clp(st.n)}</div><div class="en">${esc(words(st.n))} pesos</div>
        <button class="btn big" data-a="numnext">Siguiente →</button></div>`;
    },
    numnext() { const st = view.st; st.r++; st.n = null; render(); if (st.r < 10) setTimeout(() => A.numsay(), 250); },
    // turno
    turno() {
      const keys = CARDS.filter((c) => c.key && c.kind !== "price" && !c.listen);
      const known = keys.filter(seen), pool = known.length >= 6 ? known : keys.filter((c) => c.unit !== "carta").slice(0, 30);
      go("turno", { st: { cards: shuffle(pool).slice(0, 12), i: 0, know: 0, show: false } });
    },
    turnoshow() { view.st.show = true; render(); const c = view.st.cards[view.st.i]; speak(c.en); },
    turnoyes() { const st = view.st; st.know++; st.i++; st.show = false; render(); },
    turnono() { const st = view.st, c = st.cards[st.i]; if (seen(c)) { S.cards[c.id].box = 1; S.cards[c.id].due = today(); save(); } st.i++; st.show = false; render(); },
    // carta
    cartacat: (el) => { view.cat = el.dataset.id; render(); },
    cartalearn() { const cc = CARDS.filter((c) => c.unit === "carta"); if (!cc.length) { toast("Primero agrega productos a tu carta."); return; } const fresh = cc.filter((c) => !seen(c)); if (fresh.length || cc.some(isDue)) startLearn(fresh.concat(cc.filter(isDue)), "Mi carta"); else startReview(shuffle(cc).slice(0, 10), "Mi carta"); },
    cartamenu: () => go("cartamenu"),
    cartadel(el) { const it = S.carta.find((i) => i.id === el.dataset.id); if (it && confirm("¿Borrar “" + it.name + "” de la carta?")) { S.carta = S.carta.filter((i) => i !== it); save(); buildCards(); render(); } },
    cartaadd: () => { go("cartaadd"); },
    ing(el) { el.classList.toggle("on"); updatePreview(); },
    cartasave() {
      const name = document.getElementById("f_name").value.trim(), cat = document.getElementById("f_cat").value;
      const p1 = +document.getElementById("f_price").value, p2 = +document.getElementById("f_price2").value, sizes = document.getElementById("f_sizes").checked;
      const d = draftFromForm();
      if (!name) { toast("Falta el nombre"); return; }
      if (!p1) { toast("Falta el precio"); return; }
      if (!d.en) { toast("Elige ingredientes o escribe la descripción"); return; }
      const it = { id: "x" + Date.now().toString(36), cat, name, en: d.en, es: d.es };
      if (p2 && sizes) it.sizes = [p1, p2]; else { it.price = p1; if (p2) it.happy = p2; }
      S.carta.push(it); save(); buildCards(); toast("✅ Agregado: " + name); back();
    },
    cartarename() { const n = prompt("Nombre del bar:", S.bar || ""); if (n && n.trim()) { S.bar = n.trim(); save(); toast("Listo"); back(); } },
    cartanew() {
      if (!confirm("Esto borra la carta actual (y su progreso). Las lecciones generales no se tocan. ¿Seguir?")) return;
      const n = prompt("¿Cómo se llama el bar nuevo?", "") || "Mi bar";
      Object.keys(S.cards).forEach((k) => { if (k.indexOf("c.") === 0) delete S.cards[k]; });
      S.carta = []; S.bar = n.trim(); save(); buildCards(); home(); go("carta");
    },
    cartavolcan() {
      if (!confirm("¿Reemplazar la carta actual por la de Bar Volcán?")) return;
      S.carta = JSON.parse(JSON.stringify(window.CARTA_VOLCAN.items)); S.bar = window.CARTA_VOLCAN.bar; save(); buildCards(); home(); go("carta");
    },
    cartaexport() { go("textbox", { title: "Compartir carta", readonly: true, help: "Copia este código y mándaselo por WhatsApp a una compañera. Ella lo pega en “Cargar carta desde un código”.", text: JSON.stringify({ bar: S.bar, items: S.carta }) }); },
    cartaimport() { go("textbox", { title: "Cargar carta", help: "Pega aquí el código que te compartieron. Esto reemplaza tu carta actual." }); },
    copytb() { const tb = document.getElementById("tb"); tb.select(); try { navigator.clipboard.writeText(tb.value).then(() => toast("📋 Copiado"), () => { document.execCommand("copy"); toast("📋 Copiado"); }); } catch (e) { document.execCommand("copy"); toast("📋 Copiado"); } },
    importtb() {
      try {
        const d = JSON.parse(document.getElementById("tb").value);
        if (!d || !Array.isArray(d.items)) throw 0;
        const items = d.items.filter((i) => i && i.name && i.en && i.cat).map((i) => ({ id: String(i.id || "x" + Math.random().toString(36).slice(2)), cat: window.CATEGORIES[i.cat] ? i.cat : "comida", name: String(i.name), en: String(i.en), es: String(i.es || ""), price: +i.price || undefined, happy: +i.happy || undefined, sizes: Array.isArray(i.sizes) ? i.sizes.map(Number) : undefined }));
        if (!items.length) throw 0;
        Object.keys(S.cards).forEach((k) => { if (k.indexOf("c.") === 0) delete S.cards[k]; });
        S.carta = items; S.bar = String(d.bar || "Mi bar"); save(); buildCards(); toast("✅ Carta cargada: " + items.length + " productos"); home(); go("carta");
      } catch (e) { toast("Ese código no es válido 😕"); }
    },
    // ajustes
    accent: (el) => { S.accent = el.dataset.id; save(); render(); speak("Hi! Welcome!", S.accent === "mix" ? { lang: randomLang() } : {}); },
    rate: (el) => { S.rate = +el.dataset.id; save(); render(); },
    savesettings() { const n = document.getElementById("s_name").value.trim(); if (n) S.name = n; save(); buildCards(); toast("✅ Guardado"); back(); },
    reset() { if (confirm("¿Seguro? Se borra TODO tu progreso.") && confirm("¿De verdad? No se puede deshacer.")) { localStorage.removeItem(KEY); location.reload(); } }
  };
  function simSay(slow) { const st = view.st; if (!st || !st.sc.turns[st.t]) return; speak(st.sc.turns[st.t].c, { lang: st.lang, slow: slow === true }); }
  function autoplay() {
    if (view.name !== "session") return;
    const ex = view.s.q[view.s.i]; if (!ex) return;
    if (ex.type === "present") speak(ex.c.en);
    else if (/listen/.test(ex.type)) setTimeout(() => speak(ex.c.en, { lang: ex.lang }), 200);
  }
  function updatePreview() {
    const d = draftFromForm(), el = document.getElementById("f_prev");
    if (el) el.innerHTML = d.en ? `<b>Así lo vas a practicar:</b><div class="en">${esc(d.en)}</div><div class="es">${esc(d.es)}</div>` : "";
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-a]");
    if (!el || el.disabled) return;
    const fn = A[el.dataset.a];
    if (fn) { e.preventDefault(); fn(el); if (el.dataset.a === "learn" || el.dataset.a === "review" || el.dataset.a === "practice" || el.dataset.a === "cartalearn") setTimeout(autoplay, 300); }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "f_search") { const q = norm(e.target.value); document.querySelectorAll("#f_ings .chip").forEach((b) => { const [es, en] = window.INGREDIENTS[+b.dataset.k]; b.style.display = !q || norm(es + " " + en).includes(q) ? "" : "none"; }); }
    if (e.target.id === "f_en" || e.target.id === "f_es") updatePreview();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "nm") A.start(); });

  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__ipb = { S, CARDS: () => CARDS, words, priceSentence }; // para pruebas
})();
