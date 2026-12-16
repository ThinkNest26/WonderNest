/* WonderNest easier navigation (December 2026)
   Only adds ways to move around. It does not change any page's content or layout.
   Remove the <script src="wn-nav.js"> line in app.html to switch it off.
   1. Unit builder: any step already reached opens with one click; locked steps say what to finish first;
      a "← Previous" button sits beside each step's own Next button; a unit reopens on the step you last used.
   2. "This unit" bar on the Unit builder, Inquiry cycle, Weekly lesson plan and Summative task pages.
   3. Weekly lesson plan: jump links to each day, and previous / next week buttons under the table. */
(function(){
  const has = v => Array.isArray(v) ? v.length > 0 : !!String(v || "").trim();
  const mem = { get(k){ return store.get(k, {}) || {}; }, set(k, o){ store.set(k, o); } };

  const st = document.createElement("style");
  st.textContent = `
  .steps .step.wn-ahead{cursor:pointer}
  .steps .step.wn-lock{cursor:not-allowed}
  .wn-strip{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 16px}
  .wn-strip span{font-size:13px;font-weight:800;color:var(--muted)}
  .wn-strip .btn.on{background:var(--navy);color:#fff;border-color:var(--navy)}
  .wn-days{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 12px}
  .wn-days span{font-size:13px;font-weight:800;color:var(--muted)}
  .wn-weeknav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:4px 0 18px}`;
  document.head.appendChild(st);

  /* ---------- how far a unit has got (from its own content, nothing is written) ---------- */
  function reached(u){
    if(!u) return 1;
    let r = 1;
    if(u.theme && u.grade) r = 2;
    if(has(u.centralIdea)) r = 3;
    if(r >= 3 && (u.lines || []).some(l => has(l && l.text))) r = 4;
    if(r >= 4 && (has(u.sdgs) || has(u.routines) || has(u.books) || u.story)) r = 5;
    if(r >= 5 && (has(u.routines) || has(u.books) || u.story)) r = 6;
    if(r >= 6 && has(u.subjects)) r = 7;
    if(r >= 7 && (u.weeks || []).some(w => w && (w.line || has(w.focus) || Object.values(w.cells || {}).some(has)))) r = 8;
    const seen = mem.get("wn_nav_seen")[u.id] || 1;
    return Math.min(STEP_NAMES.length, Math.max(r, seen, u.step || 1));
  }
  function remember(){
    if(view !== "builder" || !unit || !unit.id) return;
    const s = mem.get("wn_nav_seen"); s[unit.id] = Math.max(s[unit.id] || 1, unit.step || 1); mem.set("wn_nav_seen", s);
    const l = mem.get("wn_nav_last"); l[unit.id] = unit.step || 1; mem.set("wn_nav_last", l);
  }

  /* go straight to a step the unit has already reached (no suggestions are run, nothing is filled in) */
  window.wnStep = function(s){
    const r = reached(unit);
    if(s > r){ toast(`Finish "${STEP_NAMES[r - 1]}" first. Then "${STEP_NAMES[s - 1]}" opens.`); return; }
    unit.step = s; error = ""; saveCurrent(); view = "builder"; render(); window.scrollTo(0, 0);
  };

  function stepBar(){
    if(view !== "builder") return;
    const btns = document.querySelectorAll("#main .steps .step"); if(!btns.length) return;
    const r = reached(unit);
    btns.forEach((b, i) => {
      const s = i + 1; if(s === unit.step) return;
      if(b.dataset.wn) return; b.dataset.wn = "1";
      b.removeAttribute("disabled");
      b.setAttribute("onclick", `wnStep(${s})`);
      if(s > unit.step) b.classList.add(s <= r ? "wn-ahead" : "wn-lock");
      if(s > r) b.title = "Not ready yet";
    });
  }

  function prevButton(){
    if(view !== "builder" || (unit.step || 1) <= 1) return;
    const m = $("#main"); if(!m || m.querySelector(".wn-prev")) return;
    const prev = unit.step - 1, html = `<button class="btn ghost wn-prev" onclick="wnStep(${prev})">← Previous: ${esc(STEP_NAMES[prev - 1])}</button>`;
    const acts = [...m.querySelectorAll(":scope > .actions, :scope > .card > .actions, :scope .actions")].filter(a => [...a.querySelectorAll("button")].some(x => /^next/i.test(x.textContent.trim())));
    const a = acts[acts.length - 1];
    if(a){ const first = a.firstElementChild; if(first && first.tagName === "SPAN" && !first.textContent.trim()) first.outerHTML = html; else a.insertAdjacentHTML("afterbegin", html); }
    else m.insertAdjacentHTML("beforeend", `<div class="actions">${html}<span></span></div>`);
  }

  /* reopen a unit on the step last used on this device */
  const _open = openUnit;
  openUnit = async function(id){
    await _open(id);
    if(unit && unit.id === id){ const last = mem.get("wn_nav_last")[id]; if(last && last !== unit.step && last <= reached(unit)){ unit.step = last; render(); } }
  };

  /* ---------- "This unit" bar ---------- */
  window.wnGo = function(v){
    if(v === "summative"){ view = "summative"; if(typeof openSum === "function") openSum(unit.id); else render(); window.scrollTo(0, 0); return; }
    if(v === "builder"){ view = "builder"; render(); window.scrollTo(0, 0); return; }
    goView(v); window.scrollTo(0, 0);
  };
  function unitStrip(){
    if(!unit || !has(unit.centralIdea)) return;
    const onSum = view === "summative" && sumId === unit.id;
    if(!(view === "builder" || view === "cycle" || view === "lessons" || onSum)) return;
    const m = $("#main"); if(!m || m.querySelector(".wn-strip")) return;
    const top = m.querySelector(".top"); if(!top) return;
    const saved = savedUnits().some(u => u.id === unit.id);
    const item = (v, label, on) => `<button class="btn small ghost ${on ? "on" : ""}" ${on ? 'aria-current="page"' : ""} onclick="wnGo('${v}')">${label}</button>`;
    top.insertAdjacentHTML("afterend", `<nav class="wn-strip" aria-label="Pages for this unit"><span>This unit:</span>${item("builder", "🛠️ Unit builder", view === "builder")}${item("cycle", "🎡 Inquiry cycle", view === "cycle")}${item("lessons", "📝 Weekly lesson plan", view === "lessons")}${saved ? item("summative", "🎯 Summative task", onSum) : ""}</nav>`);
  }

  /* ---------- weekly lesson plan: days and weeks ---------- */
  window.wnDay = function(i){ const d = document.getElementById("wn-day-" + i); if(d) d.scrollIntoView({ block: "start", behavior: "smooth" }); };
  window.wnWeek = function(k){ wkS.week = k; render(); window.scrollTo(0, 0); };
  function lessonNav(){
    if(view !== "lessons") return;
    const m = $("#main"), table = m && m.querySelector("table.lps"); if(!table || m.querySelector(".wn-days")) return;
    const days = [...table.querySelectorAll("th.lps-day")];
    days.forEach((th, i) => { th.id = "wn-day-" + i; th.style.scrollMarginTop = "16px"; });
    const card = table.closest(".card");
    if(days.length > 1) card.insertAdjacentHTML("beforebegin", `<div class="wn-days"><span>Jump to:</span>${days.map((th, i) => `<button class="btn small ghost" onclick="wnDay(${i})">${esc(th.textContent.trim())}</button>`).join("")}</div>`);
    const W = (unit.weeks || []).length, k = Math.min(wkS.week, W - 1);
    if(W > 1) card.insertAdjacentHTML("afterend", `<div class="wn-weeknav"><div>${k > 0 ? `<button class="btn ghost" onclick="wnWeek(${k - 1})">← Week ${k}</button>` : ""}</div><div>${k < W - 1 ? `<button class="btn ghost" onclick="wnWeek(${k + 1})">Week ${k + 2} →</button>` : ""}</div></div>`);
  }

  /* ---------- hook into render ---------- */
  const _render = render;
  render = function(){
    _render();
    [remember, stepBar, prevButton, unitStrip, lessonNav].forEach(f => { try{ f(); }catch(e){ console.warn("wn-nav", e); } });
  };
  render();
})();
