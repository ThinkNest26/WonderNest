/* WonderNest UX phase 1 (December 2026)
   Loaded last, after builder-fill.js. Remove the <script src="ux-phase1.js"> line in app.html to switch all of it off.
   1. Unit builder step bar: ticks on finished steps, any reached step opens with one click, locked steps explain why.
   2. Resume: opening a unit goes back to where the teacher stopped; This week opens the last unit automatically.
   3. Weekly lesson plan: day tabs with "x of N planned", one card per lesson, a pop-up to plan one lesson at a time,
      "Save and plan next lesson", and copy buttons (every day, Monday to the week, last week). The old table stays one click away. */
(function(){
  const ux = { lpMode: (store.get("wn_ux_lpmode", "cards")), edit: null, autoTried: false };
  window.uxS = ux;

  /* ---------- styles ---------- */
  const st = document.createElement("style");
  st.textContent = `
  .steps{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px;overflow:visible!important}
  .steps .step{min-width:0!important;cursor:pointer}
  .steps .step.done b{background:#2f7d57;color:#fff}
  .steps .step.ux-open{color:var(--ink)}
  .steps .step.ux-lock{opacity:.55;cursor:not-allowed}
  .steps .step.ux-lock b{background:#eef1f6;color:#8a93a8}
  .ux-resume{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#1f4fb0;color:#fff;border-radius:18px;padding:16px 20px;margin-bottom:18px}
  .ux-resume small{display:block;color:#dbe7ff;font-weight:600}.ux-resume b{font-size:16px}
  .ux-resume .btn{background:#f5b921;color:#1b2540;border:0}
  .ux-bar{height:10px;border-radius:99px;background:#e3e9f4;overflow:hidden;flex:1}.ux-bar i{display:block;height:100%;background:#2f7d57;border-radius:99px}
  .ux-days{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
  .ux-days button{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:8px 14px;min-height:48px;font:inherit;font-weight:700;color:var(--ink);cursor:pointer;text-align:left}
  .ux-days button small{display:block;font-weight:500;font-size:12px;color:var(--muted)}
  .ux-days button.on{background:var(--navy);border-color:var(--navy);color:#fff}.ux-days button.on small{color:#dbe7ff}
  .ux-days button.full small::before{content:"✓ "}
  .ux-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:4px 0 14px}
  .ux-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
  .ux-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;background:#fff;border:1.5px dashed #c3cde0;border-radius:16px;padding:14px 16px;min-height:112px;font:inherit;color:var(--ink);cursor:pointer}
  .ux-card:hover,.ux-card:focus-visible{border-color:var(--navy)}
  .ux-card.done{border-style:solid;border-color:var(--line);border-left:6px solid #2f7d57}
  .ux-card .s{font-size:13px;font-weight:800}
  .ux-card .i{font-size:14px;color:var(--muted);line-height:1.4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .ux-pill{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:800}
  .ux-pill.ok{background:#e6f5ec;color:#2f7d57}.ux-pill.todo{background:#fff4d1;color:#7a5200}
  .ux-add{border:1.5px dashed #c3cde0;border-radius:16px;display:flex;align-items:center;padding:10px 12px;min-height:112px}
  .ux-add select{width:100%}
  .ux-modal{width:min(660px,94vw);padding:0}
  .ux-mh{padding:18px 22px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
  .ux-mh small{display:block;font-weight:800;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--navy)}
  .ux-mh h3{margin:2px 0 0;color:var(--ink);font-size:20px}
  .ux-mb{padding:16px 22px;display:flex;flex-direction:column;gap:14px}
  .ux-mb label{display:block;font-weight:800;font-size:13.5px;margin-bottom:5px}
  .ux-mb textarea{min-height:70px}
  .ux-diff{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  .ux-diff label{font-weight:600}
  .ux-mf{padding:14px 22px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}
  .ux-x{width:44px;height:44px;border-radius:12px;border:0;background:var(--sky);color:var(--navy);font-size:20px;cursor:pointer;flex:none}
  .ux-chk{display:flex;gap:10px;align-items:center;font-weight:600;min-height:44px}.ux-chk input{width:20px;height:20px}
  @media(max-width:700px){.ux-diff{grid-template-columns:1fr}.steps{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}}`;
  document.head.appendChild(st);

  /* ---------- 1. step bar ---------- */
  const has = v => Array.isArray(v) ? v.length > 0 : !!String(v || "").trim();
  function reach(u){
    if(!u) return 1;
    let r = 1;
    if(u.theme && u.grade) r = 2;
    if(has(u.centralIdea)) r = 3;
    if(r >= 3 && (u.lines || []).some(l => has(l && l.text))) r = 4;
    if(r >= 4 && (has(u.sdgs) || has(u.routines) || has(u.books) || u.story)) r = 5;
    if(r >= 5 && (has(u.routines) || has(u.books) || u.story)) r = 6;
    if(r >= 6 && has(u.subjects)) r = 7;
    if(r >= 7 && (u.weeks || []).some(w => w && (w.line || has(w.focus) || Object.values(w.cells || {}).some(has)))) r = 8;
    return Math.min(STEP_NAMES.length, Math.max(r, u.maxStep || 1, u.step || 1));
  }
  window.uxReach = reach;

  window.uxStep = function(s){
    const r = reach(unit);
    if(s > r){ toast(`Finish "${STEP_NAMES[r - 1]}" first, then "${STEP_NAMES[s - 1]}" opens.`); return; }
    goStep(s);
  };

  const _goStep = goStep;
  goStep = function(s){
    const seen = Math.max(unit.maxStep || 1, unit.step || 1);
    if(s <= seen){ unit.step = s; error = ""; saveCurrent(); render(); window.scrollTo(0, 0); return; }
    return _goStep(s);
  };

  const _header = header;
  header = function(title){
    if(unit.step === 1 && has(unit.centralIdea) && title === "Start a new unit of inquiry") title = "Theme and grade";
    unit.maxStep = Math.max(unit.maxStep || 1, unit.step || 1);
    const h = _header(title), cut = h.lastIndexOf('<div class="steps">');
    if(cut < 0) return h;
    const r = reach(unit);
    const bar = `<div class="steps" role="list" aria-label="Unit builder steps">${STEP_NAMES.map((n, i) => {
      const s = i + 1, now = s === unit.step, done = !now && s < r, open = !now && s <= r, lock = s > r;
      const cls = now ? "now" : done ? "done" : open ? "ux-open" : "ux-lock";
      const lab = `Step ${s}: ${n}${now ? ", current step" : done ? ", done" : lock ? ", not ready yet" : ""}`;
      return `<button class="step ${cls}" role="listitem" aria-label="${esc(lab)}" ${now ? 'aria-current="step"' : ""} onclick="uxStep(${s})"><b>${done ? "✓" : lock ? "🔒" : s}</b>${esc(n)}</button>`;
    }).join("")}</div>`;
    return h.slice(0, cut) + bar;
  };

  /* ---------- 2. resume where you left off ---------- */
  const _openUnit2 = openUnit;
  openUnit = async function(id){
    await _openUnit2(id);
    if(unit && unit.id === id){
      const r = reach(unit);
      unit.maxStep = Math.max(unit.maxStep || 1, r);
      if((unit.step || 1) <= 1 && r > 1) unit.step = r;
      store.set("wn_ux_last", id);
      saveCurrent(); render();
    }
  };

  function lastUnit(){
    const us = savedUnits().filter(u => has(u.centralIdea) && !u._partial);
    if(!us.length) return null;
    const id = store.get("wn_ux_last", null);
    return us.find(u => u.id === id) || us.slice().sort((a, b) => String(b.updated || "").localeCompare(String(a.updated || "")))[0];
  }

  function resumeCard(){
    if(!unit || !has(unit.centralIdea)) return "";
    const r = reach(unit), s = Math.min(Math.max(unit.step || 1, 1), STEP_NAMES.length);
    return `<div class="ux-resume"><div style="flex:1 1 320px;min-width:0"><small>Continue where you left off · step ${s} of ${STEP_NAMES.length}: ${esc(STEP_NAMES[s - 1])}</small><b>${esc(unit.centralIdea)}</b>
      <div class="ux-bar" style="max-width:320px;margin-top:10px;background:rgba(255,255,255,.25)"><i style="width:${Math.round((r - 1) / (STEP_NAMES.length - 1) * 100)}%;background:#f5b921"></i></div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" onclick="view='builder';render();window.scrollTo(0,0)">Continue: ${esc(STEP_NAMES[s - 1])} →</button><button class="btn ghost" style="background:#fff" onclick="goView('lessons')">📝 This week's lessons</button></div></div>`;
  }

  const _weekView = weekView;
  weekView = function(){
    if(db && tc.user && (!unit || !has(unit.centralIdea))){
      const last = lastUnit();
      if(last && !ux.autoTried){
        ux.autoTried = true;
        openUnit(last.id).then(() => { view = "week"; render(); }).catch(() => {});
        return `<div class="top"><div><div class="crumb">WonderNest</div><h1>🏠 This week</h1></div></div><div class="card empty">⏳<br><br><b>Opening your last unit…</b></div>`;
      }
    }
    const h = _weekView(), mark = "</h1></div></div>", i = h.indexOf(mark);
    return i < 0 ? h : h.slice(0, i + mark.length) + resumeCard() + h.slice(i + mark.length);
  };

  /* ---------- 3. weekly lesson plan: one lesson at a time ---------- */
  const filled = r => has(r && r.intention) || has(r && r.activities);
  const dayRows = (k, d) => lpRows(k, d);
  const dayCount = (k, d) => { const R = dayRows(k, d); return [R.filter(filled).length, R.length]; };
  const copyRow = r => ({ s: r.s, intention: r.intention || "", activities: r.activities || "", diff: Object.assign({}, r.diff || {}) });

  function fillInto(k, d, src){
    const R = dayRows(k, d), r = R.find(x => x.s === src.s);
    if(!r){ R.push(copyRow(src)); return 1; }
    if(filled(r)) return 0;
    Object.assign(r, copyRow(src)); return 1;
  }

  window.uxLpMode = function(m){ ux.lpMode = m; store.set("wn_ux_lpmode", m); render(); };
  window.uxDay = function(i){ wlpS.day = i; render(); };
  window.uxOpen = function(k, d, i){ ux.edit = { k, d, i }; render(); };
  window.uxClose = function(){ ux.edit = null; render(); };
  window.uxCopyMonday = function(k){
    let n = 0; dayRows(k, LP_DAYS[0]).filter(filled).forEach(r => LP_DAYS.slice(1).forEach(d => n += fillInto(k, d, r)));
    saveCurrent(); render(); toast(n ? `Monday copied into ${n} empty lesson${n > 1 ? "s" : ""}, Tuesday to Friday` : "Nothing to copy: plan some Monday lessons first, or the other days are already filled");
  };
  window.uxCopyLastWeek = function(k){
    if(k < 1){ toast("Week 1 has no week before it"); return; }
    let n = 0; LP_DAYS.forEach(d => dayRows(k - 1, d).filter(filled).forEach(r => n += fillInto(k, d, r)));
    saveCurrent(); render(); toast(n ? `Week ${k} copied into ${n} empty lesson${n > 1 ? "s" : ""}` : `Nothing new to copy from week ${k}`);
  };
  window.uxAllDays = function(){
    const e = ux.edit; if(!e) return; const src = dayRows(e.k, e.d)[e.i]; if(!src || !filled(src)){ toast("Write the learning intention or activities first"); return; }
    let n = 0; LP_DAYS.filter(d => d !== e.d).forEach(d => n += fillInto(e.k, d, src));
    saveCurrent(); toast(n ? `Copied to ${n} other day${n > 1 ? "s" : ""} (only empty lessons are filled)` : "The other days already have this lesson planned");
  };
  window.uxNext = function(){
    const e = ux.edit; if(!e) return;
    const di = LP_DAYS.indexOf(e.d);
    for(let x = 0; x < LP_DAYS.length; x++){
      const dd = LP_DAYS[(di + x) % LP_DAYS.length], R = dayRows(e.k, dd);
      const j = R.findIndex((r, idx) => !filled(r) && !(x === 0 && idx === e.i));
      if(j >= 0){ if(x){ wlpS.day = (di + x) % LP_DAYS.length; toast(`${e.d} is fully planned. Now ${dd}.`); } ux.edit = { k: e.k, d: dd, i: j }; render(); return; }
    }
    ux.edit = null; render(); toast("Every lesson this week is planned ✓");
  };
  window.uxObjective = function(){ const e = ux.edit; if(!e) return; lpRowObj(e.k, e.d, e.i); };
  window.uxRemove = function(){ const e = ux.edit; if(!e) return; ux.edit = null; lpRowDel(e.k, e.d, e.i); };

  function lessonModal(){
    const e = ux.edit; if(!e) return "";
    const R = dayRows(e.k, e.d), r = R[e.i]; if(!r){ ux.edit = null; return ""; }
    const left = LP_DAYS.reduce((n, d) => n + dayRows(e.k, d).filter((x, idx) => !filled(x) && !(d === e.d && idx === e.i)).length, 0);
    const ar = /arabic|عرب/i.test(r.s);
    const ta = (f, ph) => `<textarea id="ux-${f.replace(".", "-")}" placeholder="${esc(ph)}" oninput="lpRowSet(${e.k},'${e.d}',${e.i},'${f}',this.value)">${esc(f.startsWith("diff.") ? (r.diff || {})[f.slice(5)] || "" : r[f] || "")}</textarea>`;
    return `<div class="modal-bg" onclick="if(event.target===this)uxClose()"><div class="modal ux-modal" role="dialog" aria-modal="true" aria-labelledby="ux-title">
      <div class="ux-mh"><div><small>${esc(e.d)} · week ${e.k + 1}</small><h3 id="ux-title" ${ar ? 'dir="auto"' : ""}>${esc(r.s)}</h3></div><button class="ux-x" aria-label="Close" onclick="uxClose()">✕</button></div>
      <div class="ux-mb">
        <div><label for="ux-intention">Learning intention</label>${ta("intention", "We are learning to…")}
          ${obSubj(r.s) ? `<button class="link" style="margin-top:6px" onclick="uxObjective()">📋 Choose National Curriculum objectives</button>` : ""}</div>
        <div><label for="ux-activities">Activities</label>${ta("activities", "What children do…")}</div>
        <div><label>Differentiation</label><div class="ux-diff">${LP_MEDALS.map(([key, ic, lab]) => `<div><label for="ux-diff-${key}">${ic} ${lab}</label>${ta("diff." + key, lab)}</div>`).join("")}</div></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between"><button class="btn ghost" onclick="uxAllDays()">📋 Use this plan for every day this week</button><button class="link danger" onclick="uxRemove()">Remove ${esc(r.s)} from ${esc(e.d)}</button></div>
      </div>
      <div class="ux-mf"><span class="hint">${left ? `${left} lesson${left > 1 ? "s" : ""} left to plan this week` : "This is the last lesson to plan this week"}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" onclick="uxClose()">Save and close</button><button class="btn" onclick="uxNext()">${left ? "Save and plan next lesson →" : "Save and finish ✓"}</button></div></div>
    </div></div>`;
  }

  function cardsBody(k){
    const di = Math.min(wlpS.day || 0, LP_DAYS.length - 1), d = LP_DAYS[di], R = dayRows(k, d), [n, tot] = dayCount(k, d);
    const all = [LP_UOI, ...subOrder((unit.subjects || []).map(x => x.subject))], left = all.filter(s => !R.some(r => r.s === s));
    return `<div class="card">
      <div class="ux-days" role="tablist" aria-label="Days">${LP_DAYS.map((x, i) => { const [a, b] = dayCount(k, x); return `<button role="tab" aria-selected="${i === di}" class="${i === di ? "on" : ""} ${b && a === b ? "full" : ""}" onclick="uxDay(${i})">${x}<small>${a} of ${b} planned</small></button>`; }).join("")}</div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><div class="ux-bar"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></div><b style="font-size:14px;white-space:nowrap">${n} of ${tot} lessons planned on ${d}</b></div>
      <div class="ux-cards">${R.map((r, i) => `<button class="ux-card ${filled(r) ? "done" : ""}" onclick="uxOpen(${k},'${d}',${i})"><span class="s" style="color:${lpSubCol(r.s)}" dir="auto">${esc(r.s)}</span>
        ${filled(r) ? `<span class="i">${esc(r.intention || r.activities)}</span><span class="ux-pill ok">✓ Planned</span>` : `<span class="ux-pill todo">＋ Plan this lesson</span>`}</button>`).join("")}
        ${left.length ? `<div class="ux-add"><select aria-label="Add a subject to ${d}" onchange="lpRowAdd(${k},'${d}',this.value)"><option value="">＋ Add a subject to ${d}…</option>${left.map(s => `<option>${esc(s)}</option>`).join("")}</select></div>` : ""}</div></div>`;
  }

  const _lpView = lpView;
  lpView = function(){
    const h = _lpView();
    if(ux.lpMode === "table" || !unit || !(unit.centralIdea || (unit.weeks || []).length)){
      const sw = `<div class="ux-tools" style="justify-content:flex-end"><button class="btn ghost" onclick="uxLpMode('cards')">🗂️ Plan one lesson at a time</button></div>`;
      const c = h.indexOf('<div class="card"><table class="lps">');
      return c < 0 ? h : h.slice(0, c) + sw + h.slice(c);
    }
    const k = Math.min(wkS.week, weeksObj().length - 1), c = h.indexOf('<div class="card"><table class="lps">');
    if(c < 0) return h;
    const tools = `<div class="ux-tools"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" onclick="uxCopyMonday(${k})">Copy Monday to the rest of the week</button>${k ? `<button class="btn ghost" onclick="uxCopyLastWeek(${k})">Copy from week ${k}</button>` : ""}<button class="btn ghost" onclick="lpSuggest(${k})">Suggest the empty boxes</button></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" onclick="uxLpMode('table')">📅 Table view</button><button class="btn ghost" onclick="lpWord(${k})">⬇️ Word</button><button class="btn" onclick="lpPrint(${k})">🖨️ Print</button></div></div>`;
    const L = lpObj(k);
    const notes = `<div class="card"><label class="lps-notes" for="ux-notes">Notes and reflection</label><textarea id="ux-notes" style="min-height:80px" oninput="lpSet(${k},'notes',this.value)">${esc(L.notes || "")}</textarea></div>`;
    return h.slice(0, c) + tools + cardsBody(k) + notes;
  };

  /* ---------- render: add the lesson pop-up and keep focus inside it ---------- */
  const _render = render;
  render = function(){
    _render();
    if(view === "lessons" && ux.edit && !(typeof obS !== "undefined" && obS.open)){
      const m = $("#main"); if(!m) return;
      m.insertAdjacentHTML("beforeend", lessonModal());
      const f = document.getElementById("ux-intention"); if(f && !ux._focused){ f.focus(); ux._focused = true; }
    } else ux._focused = false;
    if(view !== "lessons") ux.edit = null;
  };
  const _uxNextFocus = window.uxNext; window.uxNext = function(){ ux._focused = false; _uxNextFocus(); };
  const _uxOpenFocus = window.uxOpen; window.uxOpen = function(k, d, i){ ux._focused = false; _uxOpenFocus(k, d, i); };
  document.addEventListener("keydown", ev => { if(ev.key === "Escape" && ux.edit && !(typeof obS !== "undefined" && obS.open)){ uxClose(); } });

  render();
})();
