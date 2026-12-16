/* WonderNest UX phase 2 (December 2026)
   Loaded after ux-phase1.js. Remove the <script src="ux-phase2.js"> line in app.html to switch all of it off.
   1. Unit builder wizard: each step shows one part at a time ("Part 1 of 2"), with one Back / Next bar.
   2. Shorter menu: the main jobs stay in view; planning tools, Grade 5 and school settings fold away.
   3. "Your next steps" on This week: lessons left to plan, summative task, unit steps left. */
(function(){
  const ux = window.uxS || (window.uxS = {});
  ux.part = ux.part || {};
  const has = v => Array.isArray(v) ? v.length > 0 : !!String(v || "").trim();

  const st = document.createElement("style");
  st.textContent = `
  .ux-wiz{display:flex;scroll-margin-bottom:24px;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px 18px;margin:18px 0 8px;position:sticky;bottom:12px;z-index:5;box-shadow:0 10px 30px rgba(31,79,176,.12)}
  .ux-wiz .mid{flex:1 1 200px;text-align:center;color:var(--muted);font-size:14px;font-weight:600}
  .ux-dots{display:flex;gap:6px;justify-content:center;margin-bottom:4px}.ux-dots i{width:9px;height:9px;border-radius:50%;background:#d5dceb}.ux-dots i.on{background:var(--navy);width:22px;border-radius:9px}.ux-dots i.done{background:#2f7d57}
  .ux-wiz .btn{min-height:46px}
  .side .navg{display:none}
  .ux-mainnav{display:flex;flex-direction:column;gap:6px}
  .ux-more{border-top:1px solid rgba(255,255,255,.16);padding-top:6px}
  .ux-more summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:12px;font-size:12.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#dbe7ff;min-height:44px}
  .ux-more summary::-webkit-details-marker{display:none}
  .ux-more summary::after{content:"▾";font-size:14px;transition:transform .15s}.ux-more[open] summary::after{transform:rotate(180deg)}
  .ux-more summary:hover{background:rgba(255,255,255,.08)}
  .ux-more > div{display:flex;flex-direction:column;gap:4px;padding-bottom:6px}
  .ux-next{margin-bottom:18px}
  .ux-next h2{font-size:20px;margin:0 0 6px;color:var(--ink)}
  .ux-todo{display:flex;gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}
  .ux-todo:first-of-type{border-top:0}
  .ux-todo .ic{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}
  .ux-todo div{flex:1;min-width:0}.ux-todo small{display:block;color:var(--muted)}
  @media(max-width:900px){.ux-mainnav{flex-direction:row;flex-wrap:wrap}.ux-more{width:100%}.ux-wiz{position:static}}
  @media(prefers-reduced-motion:reduce){.ux-more summary::after{transition:none}}`;
  document.head.appendChild(st);

  /* ---------- 1. wizard: one part of a step at a time ---------- */
  const stepNo = () => unit.step || 1;
  const partKey = () => (unit.id || "u") + ":" + stepNo();
  const titleOf = (p, j) => { for(const e of p){ const l = e.matches(".label") ? e : e.querySelector(".label"); if(l){ let t = (l.textContent || "").split(" · ")[0].replace(/^[^A-Za-z\u0600-\u06FF]+/, "").replace(/^\d+\.\s*/, "").trim(); if(t){ t = t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(); return t.length > 42 ? t.slice(0, 40).replace(/\s+\S*$/, "") + "…" : t; } } } return "Part " + (j + 1); };
  const PART_NAMES = { 3: ["Lines of inquiry and concepts", "Conceptual questions"], 8: ["How to use this step", "Goals, assessment and reflection"] };
  const hasCtl = p => p.some(e => e.matches("button,input,textarea,select") || e.querySelector("input,textarea,select,button:not(.link)"));
  let cur = { panels: [], trail: null };

  window.uxPart = function(d){
    const n = cur.panels.length, k = partKey(), p = Math.max(0, Math.min(n - 1, ux.part[k] || 0));
    if(d < 0){
      if(p > 0){ ux.part[k] = p - 1; render(); scrollSteps(); return; }
      if(stepNo() > 1){ ux.part[(unit.id || "u") + ":" + (stepNo() - 1)] = 99; goStep(stepNo() - 1); scrollSteps(); }
      return;
    }
    if(p < n - 1){ ux.part[k] = p + 1; render(); scrollSteps(); return; }
    finishStep();
  };
  function scrollSteps(){ const s = document.querySelector("#main > .steps"); if(s) s.scrollIntoView({ block: "start", behavior: "auto" }); }
  function primaryIn(el){ if(!el) return null; return [...el.querySelectorAll(".actions .btn:not(.ghost), .btn:not(.ghost)")].find(b => b.offsetParent !== null || b.style.display !== "none") || null; }
  function finishStep(){
    const s = stepNo();
    if(s >= STEP_NAMES.length){ if(typeof goView === "function") goView("lessons"); return; }
    const tb = cur.trail && [...cur.trail.querySelectorAll("button")].find(b => /^next/i.test((b.textContent || "").trim()));
    if(tb){ tb.click(); return; }
    const ready = s === 1 ? (has(unit.centralIdea) || has(unit.centralIdeaOptions)) : s === 2 ? (unit.lines || []).some(l => has(l && l.text)) : (typeof uxReach === "function" ? uxReach(unit) > s : true);
    if(ready){ uxStep(s + 1); return; }
    if(cur.nextBtns && cur.nextBtns.length){ cur.nextBtns[cur.nextBtns.length - 1].click(); return; }
    const last = cur.panels[cur.panels.length - 1], pb = last && last.map(e => e.matches(".actions") ? e : e.querySelector(".actions")).filter(Boolean).map(a => a.querySelector(".btn:not(.ghost)")).filter(Boolean).pop();
    if(pb){ pb.click(); return; }
    uxStep(s + 1);
  }

  function wizard(){
    cur = { panels: [], trail: null };
    if(view !== "builder") return;
    const m = $("#main"); if(!m) return;
    const steps = m.querySelector(":scope > .steps"); if(!steps) return;
    const kids = [...m.children], after = kids.slice(kids.indexOf(steps) + 1).filter(e => !e.matches(".modal-bg,.ux-wiz,script,style"));
    let trail = null;
    if(after.length && after[after.length - 1].matches("div.actions")) trail = after.pop();
    const panels = []; let p = null;
    for(const e of after){
      if(!p && e.matches("details,.actions,.err,.demo,.savenote")) continue;
      const prevLabel = p && p.length && p[p.length - 1].matches(".label");
      const start = e.matches(".label,.card,.grid2") && !e.matches(".themebox") && !prevLabel;
      if(start || !p){ p = []; panels.push(p); }
      p.push(e);
    }
    const merged = []; let carry = [];
    for(const q of panels){ if(!hasCtl(q)){ carry.push(...q); continue; } merged.push([...carry, ...q]); carry = []; }
    if(carry.length){ if(merged.length) merged[merged.length - 1].push(...carry); else merged.push(carry); }
    if(!merged.length) return;
    const nameOf = (q, j) => ((PART_NAMES[stepNo()] && merged.length === PART_NAMES[stepNo()].length) ? PART_NAMES[stepNo()][j] : titleOf(q, j));
    const n = merged.length, k = partKey(); let part = ux.part[k] || 0; if(part >= n) part = n - 1; ux.part[k] = part;
    merged.forEach((q, j) => q.forEach(e => { e.style.display = (n > 1 && j !== part) ? "none" : ""; }));
    if(trail){
      [...trail.querySelectorAll("button")].forEach(b => { if(/^next/i.test((b.textContent || "").trim())) b.style.display = "none"; });
      const left = [...trail.querySelectorAll("button")].some(b => b.style.display !== "none") || (trail.innerText || "").replace(/next.*$/i, "").trim().length > 0;
      trail.style.display = left ? "" : "none";
    }
    const nextBtns = [];
    merged.forEach(q => q.forEach(e => e.querySelectorAll("button.btn").forEach(b => { if(/^next\b/i.test((b.textContent || "").trim())){ b.style.display = "none"; nextBtns.push(b); } })));
    cur = { panels: merged, trail, nextBtns };
    const s = stepNo(), lastPart = part === n - 1;
    const nextLab = !lastPart ? `Next: ${nameOf(merged[part + 1], part + 1)} →` : s >= STEP_NAMES.length ? "Finish: plan this week's lessons →" : `Next: ${STEP_NAMES[s]} →`;
    const backLab = part > 0 ? `← Back: ${nameOf(merged[part - 1], part - 1)}` : s > 1 ? `← Back: ${STEP_NAMES[s - 2]}` : "";
    const dots = n > 1 ? `<div class="ux-dots" aria-hidden="true">${merged.map((_, j) => `<i class="${j === part ? "on" : j < part ? "done" : ""}"></i>`).join("")}</div>` : "";
    const bar = `<div class="ux-wiz" role="navigation" aria-label="Step navigation">
      <div>${backLab ? `<button class="btn ghost" onclick="uxPart(-1)">${esc(backLab)}</button>` : ""}</div>
      <div class="mid">${dots}Step ${s} of ${STEP_NAMES.length}${n > 1 ? ` · part ${part + 1} of ${n}: ${esc(nameOf(merged[part], part))}` : `: ${esc(STEP_NAMES[s - 1])}`}</div>
      <div><button class="btn" onclick="uxPart(1)">${esc(nextLab)}</button></div></div>`;
    const anchor = trail && trail.style.display !== "none" ? trail : merged[part][merged[part].length - 1];
    anchor.insertAdjacentHTML("afterend", bar);
  }

  /* ---------- 2. shorter menu ---------- */
  const MAIN = ["week", "home", "builder", "lessons", "summative", "wlib"];
  const GROUPS = [["plan", "Planning tools", ["poiup", "cycle", "td", "unpack", "tres", "poi"]], ["g5", "Grade 5", ["exh"]], ["school", "School & settings", ["school", "reviews", "settings", "coord", "basics"]]];
  function menu(){
    const side = document.querySelector(".side"); if(!side) return;
    let mainBox = side.querySelector(".ux-mainnav");
    if(!mainBox){
      mainBox = document.createElement("div"); mainBox.className = "ux-mainnav";
      (side.querySelector(".cunit") || side.querySelector(".logo")).after(mainBox);
      let last = mainBox;
      GROUPS.forEach(([id, name]) => { const d = document.createElement("details"); d.className = "ux-more"; d.dataset.g = id; d.innerHTML = `<summary>${name}</summary><div></div>`; last.after(d); last = d; });
    }
    const cu = side.querySelector(".cunit"); if(cu && cu.nextElementSibling !== mainBox) cu.after(mainBox);
    const navs = [...side.querySelectorAll(".nav")].filter(n => !n.closest(".navhidden"));
    const place = (n, box, order) => { n.style.order = order; if(n.parentElement !== box) box.appendChild(n); };
    navs.forEach(n => {
      const v = n.dataset.view || "";
      const mi = MAIN.indexOf(v);
      if(mi >= 0){ place(n, mainBox, mi); return; }
      const g = GROUPS.find(x => x[2].includes(v)) || (n.tagName === "A" || /sign out/i.test(n.textContent) ? GROUPS[2] : GROUPS[0]);
      const box = side.querySelector(`.ux-more[data-g="${g[0]}"] > div`); if(!box) return;
      const oi = g[2].indexOf(v); place(n, box, oi >= 0 ? oi : 50);
    });
    [...mainBox.children].sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).forEach(n => mainBox.appendChild(n));
    side.querySelectorAll(".ux-more").forEach(d => {
      const box = d.querySelector(":scope > div");
      [...box.children].sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).forEach(n => box.appendChild(n));
      const visible = [...box.children].some(n => n.style.display !== "none");
      d.style.display = visible ? "" : "none";
      if(box.querySelector(".nav.on") && !d.dataset.auto){ d.open = true; d.dataset.auto = "1"; }
      if(!box.querySelector(".nav.on")) delete d.dataset.auto;
    });
  }

  /* ---------- 3. Your next steps on This week ---------- */
  function rowsOf(k, d){ const D = (((unit.weeks || [])[k] || {}).lesson || {}).days; const R = D && D[d] && D[d].rows; return Array.isArray(R) ? R : null; }
  function nextSteps(){
    if(!unit || !has(unit.centralIdea)) return "";
    const W = unit.weeks || [], k = Math.max(0, Math.min(W.length - 1, ((unit.now || {}).week || 1) - 1));
    let left = 0, total = 0;
    if(W.length && typeof LP_DAYS !== "undefined"){
      const core = typeof coreSubs === "function" ? Math.max(coreSubs().length, 1) : 1;
      LP_DAYS.forEach(d => { const R = rowsOf(k, d); if(R){ total += R.length; left += R.filter(r => !has(r.intention) && !has(r.activities)).length; } else { total += core; left += core; } });
    }
    const r = typeof uxReach === "function" ? uxReach(unit) : STEP_NAMES.length, stepsLeft = r < STEP_NAMES.length ? STEP_NAMES.length - r + 1 : 0;
    const items = [];
    if(W.length) items.push(left
      ? `<div class="ux-todo"><span class="ic" style="background:#fff4d1">📝</span><div><b>Week ${k + 1}: ${left} of ${total} lessons not planned yet</b><small>Plan them one at a time, or copy Monday to the rest of the week</small></div><button class="btn ghost" onclick="wkS.week=${k};goView('lessons')">Plan lessons</button></div>`
      : `<div class="ux-todo"><span class="ic" style="background:#e6f5ec">✅</span><div><b>Week ${k + 1} lessons are all planned</b><small>Print or download them for your team</small></div><button class="btn ghost" onclick="wkS.week=${k};goView('lessons')">Open</button></div>`);
    if(!unit.summative) items.push(`<div class="ux-todo"><span class="ic" style="background:#eaf3ff">🎯</span><div><b>No summative task yet</b><small>Add one so children know how they will show their learning</small></div><button class="btn ghost" onclick="goView('summative');openSum('${esc(unit.id)}')">Create task</button></div>`);
    if(stepsLeft > 0) items.push(`<div class="ux-todo"><span class="ic" style="background:#e6f5ec">🛠️</span><div><b>Finish the unit: ${stepsLeft} step${stepsLeft > 1 ? "s" : ""} left</b><small>Next: ${esc(STEP_NAMES[r - 1])}</small></div><button class="btn ghost" onclick="view='builder';uxStep(${r})">Continue</button></div>`);
    if(!items.length) return "";
    return `<div class="card ux-next"><h2>Your next steps</h2>${items.join("")}</div>`;
  }
  const _weekView = weekView;
  weekView = function(){
    const h = _weekView(), i = h.indexOf('<div class="ux-resume"');
    if(i < 0) return h;
    const re = /<div\b|<\/div>/g; re.lastIndex = i; let depth = 0, m, end = -1;
    while((m = re.exec(h))){ depth += m[0] === "</div>" ? -1 : 1; if(depth === 0){ end = re.lastIndex; break; } }
    if(end < 0) return h;
    let ns = ""; try{ ns = nextSteps(); }catch(e){ console.warn("ux next steps", e); }
    return h.slice(0, end) + ns + h.slice(end);
  };

  /* ---------- hook into render ---------- */
  const _render = render;
  render = function(){ _render(); try{ wizard(); }catch(e){ console.warn("ux wizard", e); } try{ menu(); }catch(e){ console.warn("ux menu", e); } };
  const _goStep2 = goStep;
  goStep = function(s){ const k = (unit.id || "u") + ":" + s; if(ux.part[k] === 99) { /* coming back: show the last part */ } else if(s !== stepNo()) ux.part[k] = 0; return _goStep2(s); };
  render();
})();
