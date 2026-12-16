/* WonderNest UX phase 3 (December 2026)
   Loaded after ux-phase2.js. Remove the <script src="ux-phase3.js"> line in app.html to switch all of it off.
   1. Weekly inquiry cycle grid (step 7) wraps instead of running off the edge on narrow screens.
   2. My units: each unit shows its progress, a clear "Continue" button, and Delete moves out of the way.
   3. Summative tasks opens the task for the unit you are working on (‹ All units still lists every unit).
   4. Wonder Library starts with stories for your unit's theme, with one click to show all themes. */
(function(){
  const ux = window.uxS || (window.uxS = {});
  const has = v => Array.isArray(v) ? v.length > 0 : !!String(v || "").trim();

  const st = document.createElement("style");
  st.textContent = `
  .cyclegrid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))!important}
  .cyc{min-width:0}.cyc select{max-width:100%}
  .ux-uprog{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}
  .ux-chip{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:700;background:#eef2f9;color:#3d4864}
  .ux-chip.ok{background:#e6f5ec;color:#2f7d57}.ux-chip.todo{background:#fff4d1;color:#7a5200}
  .ux-mini{width:90px;height:8px;border-radius:99px;background:#e3e9f4;overflow:hidden;display:inline-block}.ux-mini i{display:block;height:100%;background:#2f7d57}
  .unit-row .ux-cont{min-height:44px}
  .unit-row .ux-del{font-size:13px;opacity:.75}
  .ux-libnote{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fff4d1;border:1px solid #f5d27a;border-radius:14px;padding:10px 14px;margin:0 0 12px;font-weight:600;color:#5c3d00}`;
  document.head.appendChild(st);

  /* ---------- 2. My units: progress and a clear next action ---------- */
  function lessonsDone(u){
    let done = 0, all = 0;
    (u.weeks || []).forEach(w => { const D = (w && w.lesson && w.lesson.days) || {}; Object.values(D).forEach(d => (Array.isArray(d.rows) ? d.rows : []).forEach(r => { all++; if(has(r.intention) || has(r.activities)) done++; })); });
    return [done, all];
  }
  function enhanceUnits(){
    if(view !== "home") return;
    const units = savedUnits();
    document.querySelectorAll("#main .unit-row").forEach(row => {
      if(row.dataset.ux) return;
      const open = [...row.querySelectorAll("button")].find(b => /openUnit\(/.test(b.getAttribute("onclick") || ""));
      if(!open) return;
      const id = ((open.getAttribute("onclick") || "").match(/openUnit\('([^']+)'\)/) || [])[1];
      const u = units.find(x => x.id === id); if(!u) return;
      row.dataset.ux = "1";
      const r = typeof uxReach === "function" ? uxReach(u) : (u.step || 1), n = STEP_NAMES.length, [ld, la] = lessonsDone(u);
      const info = row.querySelector("p") || row.firstElementChild;
      info.insertAdjacentHTML("afterend", `<div class="ux-uprog"><span class="ux-chip"><span class="ux-mini" aria-hidden="true"><i style="width:${Math.round((r - 1) / (n - 1) * 100)}%"></i></span>Step ${r} of ${n}: ${esc(STEP_NAMES[r - 1])}</span>
        <span class="ux-chip ${u.summative ? "ok" : "todo"}">${u.summative ? "✓ Summative task" : "No summative task yet"}</span>
        ${la ? `<span class="ux-chip ${ld === la ? "ok" : ""}">${ld} of ${la} lessons planned</span>` : ""}</div>`);
      open.textContent = "Continue →"; open.className = "btn small ux-cont"; open.setAttribute("aria-label", "Continue " + (u.centralIdea || "this unit"));
      const del = [...row.querySelectorAll("button")].find(b => /deleteUnit\(/.test(b.getAttribute("onclick") || ""));
      if(del){ del.classList.add("ux-del"); del.setAttribute("aria-label", "Delete " + (u.centralIdea || "this unit")); const box = open.parentElement; box.style.alignItems = "center"; box.style.flexDirection = "row-reverse"; }
    });
  }

  /* ---------- 3. Summative tasks: open the current unit's task ---------- */
  function hookSummative(){
    document.querySelectorAll('.nav[data-view="summative"]').forEach(b => {
      if(b.dataset.uxSum) return; b.dataset.uxSum = "1";
      b.addEventListener("click", () => setTimeout(() => {
        if(view === "summative" && !sumId && unit && unit.id && savedUnits().some(x => x.id === unit.id)) openSum(unit.id);
      }, 0));
    });
  }

  /* ---------- 4. Wonder Library: start with the unit's theme ---------- */
  const TMAP = { organize: "organise", where: "place" };
  const libTheme = () => unit && unit.theme ? (TMAP[unit.theme] || unit.theme) : "";
  window.uxLibAll = function(){ wlT.theme = ""; ux.libShown = (unit && unit.id) || "x"; render(); };
  function libDefault(){
    if(view !== "wlib" || typeof wlT === "undefined") return false;
    const t = libTheme(), key = (unit && unit.id) || "";
    if(t && ux.libShown !== key && !wlT.theme && !wlT.q && !wlT.open){ wlT.theme = t; ux.libShown = key; ux.libAuto = true; return true; }
    return false;
  }
  function libNote(){
    if(view !== "wlib" || typeof wlT === "undefined" || !ux.libAuto || wlT.theme !== libTheme()) return;
    const m = $("#main"); if(!m || m.querySelector(".ux-libnote")) return;
    const th = (typeof WL_THEMES !== "undefined" ? WL_THEMES : []).find(x => x[0] === wlT.theme);
    const card = m.querySelector(".top + .card, .top ~ .card"); if(!card) return;
    card.insertAdjacentHTML("beforebegin", `<div class="ux-libnote"><span>⭐ Showing stories for your unit's theme: ${esc(th ? th[1] + " " + th[2] : wlT.theme)}</span><button class="btn small ghost" onclick="uxS.libAuto=false;uxLibAll()">Show all themes</button></div>`);
  }

  /* ---------- hook into render ---------- */
  const _render = render;
  render = function(){
    if(libDefault()){ /* theme set before drawing */ }
    if(view !== "wlib") ux.libAuto = false;
    _render();
    try{ enhanceUnits(); }catch(e){ console.warn("ux units", e); }
    try{ hookSummative(); }catch(e){ console.warn("ux summative", e); }
    try{ libNote(); }catch(e){ console.warn("ux library", e); }
  };
  render();
})();
