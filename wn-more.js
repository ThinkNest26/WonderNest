/* WonderNest: easier moving around, part 4
   1. Phone and iPad: the side menu folds behind a Menu button.
   2. Weekly lesson plan: one day open at a time (or all days), nothing in the table changes.
   3. My units: grade, theme and search filters once there are 4 or more units.
   Nothing here changes any content. Remove the <script src="wn-more.js"> line to switch it all off. */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .wn-menubtn{display:none}
  @media (max-width:900px){
    .wn-menubtn{display:inline-flex;align-items:center;gap:8px;margin-left:auto;background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:10px 16px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:44px}
    .wn-menubtn svg{width:20px;height:20px}
    body.wn-mclosed .side > *:not(.logo):not(.wn-menubtn){display:none !important}
    body.wn-mclosed .side{padding:10px 14px}
    .side .logo{flex-shrink:0}
  }
  .wn-dayview{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}
  .wn-days{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .wn-days .btn.wn-open{background:#1f4fb0;color:#fff;border-color:#1f4fb0}
  tr.wn-dayrow td{padding:0 !important;background:#f5f9ff}
  tr.wn-dayrow button{display:flex;width:100%;align-items:center;gap:12px;background:none;border:0;padding:12px 14px;font:inherit;text-align:left;cursor:pointer;color:var(--navy,#1a3a7a)}
  tr.wn-dayrow button:hover{background:#e9f1ff}
  tr.wn-dayrow b{font-size:15px;min-width:110px}
  tr.wn-dayrow span{color:#5a6a85;font-size:13.5px}
  tr.wn-dayrow em{margin-left:auto;font-style:normal;font-weight:700;font-size:13.5px;color:#1f4fb0}
  .wn-ufilter{display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin-bottom:14px}
  .wn-ufilter label{display:block;font-size:12.5px;font-weight:700;color:#5a6a85;margin:0 0 4px}
  .wn-ufilter select,.wn-ufilter input{min-height:40px}
  .wn-ufilter > div{display:flex;flex-direction:column}
  .wn-ufilter .wn-uq{flex:1;min-width:200px}
  .wn-ufilter .wn-uq input{width:100%;box-sizing:border-box;margin:0}
  .wn-ucount{font-size:13px;color:#5a6a85;margin:-4px 0 10px}`;
  document.head.appendChild(st);

  /* ---------- 1. phone menu ---------- */
  const MENU_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  function setMenu(open){
    document.body.classList.toggle("wn-mclosed", !open);
    const b = document.querySelector(".wn-menubtn"); if(!b) return;
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.innerHTML = (open ? CLOSE_SVG : MENU_SVG) + (open ? "Close" : "Menu");
  }
  function phoneMenu(){
    const side = document.querySelector(".side"); if(!side || side.querySelector(".wn-menubtn")) return;
    const logo = side.querySelector(".logo");
    const b = document.createElement("button");
    b.type = "button"; b.className = "wn-menubtn"; b.setAttribute("aria-label", "Menu");
    b.onclick = () => setMenu(document.body.classList.contains("wn-mclosed"));
    (logo || side.firstChild).after(b);
    setMenu(false);
    /* choosing a page closes the menu again */
    side.addEventListener("click", e => { if(e.target.closest(".nav") && window.innerWidth <= 900) setTimeout(() => setMenu(false), 0); });
  }

  /* ---------- 2. weekly lesson plan: one day at a time ---------- */
  let openDay = null, allDays = false;
  try{ allDays = localStorage.getItem("wn_lp_all") === "1"; }catch(e){}
  function todayIndex(){ const d = new Date().getDay(); return d >= 1 && d <= 5 ? d - 1 : 0; }
  window.wnOpenDay = function(i){ openDay = i; allDays = false; try{ localStorage.setItem("wn_lp_all", "0"); }catch(e){} foldDays(true); };
  window.wnAllDays = function(on){ allDays = on; try{ localStorage.setItem("wn_lp_all", on ? "1" : "0"); }catch(e){} foldDays(true); };
  function foldDays(scroll){
    if(view !== "lessons") return;
    const m = document.getElementById("main"), table = m && m.querySelector("table.lps"); if(!table) return;
    table.querySelectorAll("tr.wn-dayrow").forEach(r => r.remove());
    const rows = [...table.tBodies[0].rows], groups = [];
    rows.forEach(r => { const th = r.querySelector("th.lps-day"); if(th) groups.push({ th, rows: [r] }); else if(groups.length) groups[groups.length - 1].rows.push(r); });
    if(groups.length < 2) return;
    if(openDay === null || openDay >= groups.length) openDay = Math.min(todayIndex(), groups.length - 1);
    const cols = Math.max(...rows.map(r => [...r.cells].reduce((n, c) => n + c.colSpan, 0)));
    groups.forEach((g, i) => {
      const show = allDays || i === openDay;
      g.rows.forEach(r => { r.style.display = show ? "" : "none"; });
      if(!show){
        const subs = g.rows.filter(r => r.querySelector(".lps-sub")).length;
        const filled = g.rows.reduce((n, r) => n + [...r.querySelectorAll("textarea")].filter(t => t.value.trim()).length, 0);
        const tr = document.createElement("tr"); tr.className = "wn-dayrow";
        tr.innerHTML = `<td colspan="${cols}"><button type="button" onclick="wnOpenDay(${i})" aria-label="Open ${esc(g.th.textContent.trim())}"><b>${esc(g.th.textContent.trim())}</b><span>${subs} subject${subs === 1 ? "" : "s"}${filled ? ` · ${filled} box${filled === 1 ? "" : "es"} filled in` : ""}</span><em>Open ›</em></button></td>`;
        g.rows[0].before(tr);
      }
    });
    const bar = m.querySelector(".wn-days");
    if(bar){
      const lab = bar.querySelector("span"); if(lab) lab.textContent = allDays ? "Jump to:" : "Day:";
      bar.querySelectorAll("button.btn").forEach((b, i) => {
        b.classList.toggle("wn-open", !allDays && i === openDay);
        b.setAttribute("aria-pressed", !allDays && i === openDay ? "true" : "false");
        b.onclick = allDays ? () => wnDay(i) : () => wnOpenDay(i);
      });
      let v = bar.querySelector(".wn-dayview");
      if(!v){ v = document.createElement("div"); v.className = "wn-dayview"; bar.appendChild(v); }
      v.innerHTML = allDays ? `<button class="btn small ghost" onclick="wnAllDays(false)">Show one day at a time</button>` : `<button class="btn small ghost" onclick="wnAllDays(true)">Show all days</button>`;
    }
    if(scroll && !allDays){ const th = groups[openDay].th; th.scrollIntoView({ block: "start", behavior: "smooth" }); }
  }
  let lastWeek = null;

  /* ---------- 3. My units filters ---------- */
  const uf = { grade: "", theme: "", q: "" };
  window.wnUnitFilter = function(){
    uf.grade = (document.getElementById("wnUG") || {}).value || "";
    uf.theme = (document.getElementById("wnUT") || {}).value || "";
    uf.q = ((document.getElementById("wnUQ") || {}).value || "").trim().toLowerCase();
    applyUnitFilter();
  };
  function applyUnitFilter(){
    const units = savedUnits(), rows = [...document.querySelectorAll("#main .unit-row")];
    let shown = 0;
    rows.forEach((r, i) => {
      const u = units[i] || {}, th = (typeof themeOf === "function" && themeOf(u.theme)) || {};
      const hay = [u.centralIdea, th.name, gradeLabel(u), (u.lines || []).map(l => l.text).join(" ")].join(" ").toLowerCase();
      const ok = (!uf.grade || gradeLabel(u) === uf.grade) && (!uf.theme || u.theme === uf.theme) && (!uf.q || hay.includes(uf.q));
      r.style.display = ok ? "" : "none"; if(ok) shown++;
    });
    const c = document.querySelector(".wn-ucount");
    if(c) c.textContent = (uf.grade || uf.theme || uf.q) ? `Showing ${shown} of ${rows.length} units` : `${rows.length} units`;
  }
  function unitFilters(){
    if(view !== "home") return;
    const m = document.getElementById("main"), card = m && m.querySelector(".card"); if(!card || m.querySelector(".wn-ufilter")) return;
    const units = savedUnits(); if(units.length < 4) return;
    const grades = [...new Set(units.map(u => gradeLabel(u)).filter(Boolean))];
    const themes = [...new Set(units.map(u => u.theme).filter(Boolean))];
    const opt = (v, t, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(t)}</option>`;
    card.insertAdjacentHTML("afterbegin", `<div class="wn-ufilter" role="search">
      <div><label for="wnUG">Grade</label><select id="wnUG" onchange="wnUnitFilter()">${opt("", "All grades", uf.grade)}${grades.map(g => opt(g, g, uf.grade)).join("")}</select></div>
      <div><label for="wnUT">Theme</label><select id="wnUT" onchange="wnUnitFilter()">${opt("", "All themes", uf.theme)}${themes.map(t => opt(t, (themeOf(t) || {}).name || t, uf.theme)).join("")}</select></div>
      <div class="wn-uq"><label for="wnUQ">Search</label><input type="search" id="wnUQ" placeholder="Central idea or line of inquiry" value="${esc(uf.q)}" oninput="wnUnitFilter()"></div>
    </div><div class="wn-ucount"></div>`);
    applyUnitFilter();
  }

  /* ---------- hook into render ---------- */
  const _render = render;
  render = function(){
    _render();
    try{ phoneMenu(); }catch(e){ console.warn("wn-more", e); }
    try{ if(view === "lessons"){ if(lastWeek !== wkS.week){ lastWeek = wkS.week; } foldDays(false); } }catch(e){ console.warn("wn-more", e); }
    try{ unitFilters(); }catch(e){ console.warn("wn-more", e); }
  };
  render();
})();
