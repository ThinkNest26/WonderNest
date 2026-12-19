/* WonderNest: easier to find, easier to read (December 2026)
   Only adds ways to find things and move around, and changes how things look.
   It never changes, adds to or removes any unit, plan, activity, story or resource text.
   Remove the <script src="wn-easy.js"> line in app.html to switch it off.
   1. "Find…" box at the top of the sidebar (also Cmd+K / Ctrl+K): pages, your units, Library stories, Stories.
   2. This week: a "Next step" card with one clear action.
   3. This week: focus on your class's phase; the other phases fold into one line each ("Show all phases").
   4. This week: your class's phase card stands out; the repeated tap instruction under the phase buttons is hidden.
   5. Back to top: a small round button that never covers text. */
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const mem = { get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
                set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };

  const st = document.createElement("style");
  st.textContent = `
  /* 1. find */
  .wn-find{position:relative;margin:4px 0 14px}
  .wn-find input{width:100%;min-height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:15px;padding:9px 12px 9px 36px}
  .wn-find input::placeholder{color:rgba(255,255,255,.75)}
  .wn-find input:focus{outline:none;background:#fff;color:#1d2433;border-color:#fff}
  .wn-find input:focus::placeholder{color:#7a8499}
  .wn-find svg{position:absolute;left:11px;top:12px;width:18px;height:18px;stroke:rgba(255,255,255,.85);fill:none;stroke-width:2.2;stroke-linecap:round;pointer-events:none}
  .wn-find input:focus + svg{stroke:#2f6fd6}
  .wn-find kbd{position:absolute;right:10px;top:11px;font:700 11px inherit;color:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:2px 6px;pointer-events:none}
  .wn-find input:focus ~ kbd{display:none}
  .wn-fres{position:fixed;z-index:200;width:min(460px,calc(100vw - 24px));max-height:min(70vh,520px);overflow:auto;background:#fff;border-radius:14px;box-shadow:0 18px 44px rgba(16,30,60,.28);padding:6px;color:#1d2433}
  .wn-fres[hidden]{display:none}
  .wn-fres h6{margin:8px 10px 4px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:#5b6782}
  .wn-fres button{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;border-radius:10px;padding:9px 10px;font:inherit;font-size:14.5px;color:#1d2433;cursor:pointer;min-height:44px}
  .wn-fres button span small{display:block;color:#6b7689;font-size:12.5px;margin-top:2px}
  .wn-fres button.on,.wn-fres button:hover{background:#eef4ff}
  .wn-fres .none{padding:12px;color:#6b7689;font-size:14px}
  /* 2. next step */
  .wn-next{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#fff;border:1.5px solid #cfe0fb;border-left:6px solid #2f6fd6;border-radius:16px;padding:14px 18px;margin:0 0 16px}
  .wn-next .t{flex:1;min-width:220px}
  .wn-next small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#2f6fd6;margin-bottom:2px}
  .wn-next b{font-size:17px;color:#14325c}
  .wn-next p{margin:2px 0 0;font-size:14px;color:#5b6782}
  /* 3 + 4. this week */
  .hbweek .hbjourney + .hint{display:none}
  .hbweek .hbph.on{background:#f3f8ff;border:2px solid #2f6fd6!important;box-shadow:0 6px 18px rgba(47,111,214,.14)}
  .hbweek .hbph.on > b::after{content:"Your class is here";margin-left:10px;vertical-align:2px;font-size:11.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:#2f6fd6;border-radius:999px;padding:3px 9px}
  .wn-focusbar{display:flex;justify-content:flex-end;margin:12px 0 -4px}
  .wn-focusbar button{font:inherit;font-weight:700;font-size:14px;color:#1f4fb0;background:#fff;border:1.5px solid #cfe0fb;border-radius:999px;padding:7px 14px;min-height:40px;cursor:pointer}
  .hbweek .hbphases.wn-focus{display:flex;flex-wrap:wrap;align-items:flex-start}
  .hbweek .hbphases.wn-focus .hbph{flex:1 1 calc(33% - 14px);min-width:220px}
  .hbweek .hbphases.wn-focus .hbph.on{flex-basis:100%}
  .hbweek .hbphases.wn-focus .hbph:not(.on):not(.wn-open){padding:10px 14px;gap:0;cursor:pointer;justify-content:center}
  .hbweek .hbphases.wn-focus .hbph:not(.on):not(.wn-open) > :not(b){display:none}
  .hbweek .hbphases.wn-focus .hbph:not(.on) > b{display:flex;align-items:center;gap:8px}
  .hbweek .hbphases.wn-focus .hbph:not(.on) > b::after{content:"Show";margin-left:auto;font-size:13px;font-weight:700;color:#1f4fb0}
  .hbweek .hbphases.wn-focus .hbph.wn-open:not(.on) > b::after{content:"Hide"}
  /* 5. back to top */
  .wn-top{width:48px;height:48px;padding:0!important;justify-content:center;font-size:0!important;gap:0!important;right:18px!important;bottom:18px!important}
  .wn-top svg{width:22px!important;height:22px!important}
  #main{padding-bottom:84px}`;
  document.head.appendChild(st);

  /* ---------- 5. back to top: label for screen readers, round icon button ---------- */
  const fixTop = () => { const t = document.querySelector(".wn-top"); if(t && !t.getAttribute("aria-label")){ t.setAttribute("aria-label", "Back to top"); t.title = "Back to top"; } };

  /* ---------- 1. find ---------- */
  const side = document.querySelector(".side");
  let box, inp, res, hits = [], sel = 0;
  if(side){
    box = document.createElement("div"); box.className = "wn-find"; box.setAttribute("role", "search");
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    box.innerHTML = `<input type="search" id="wnFind" placeholder="Find…" autocomplete="off" aria-label="Find a page, unit or story" aria-controls="wnFindRes" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><kbd>${mac ? "⌘K" : "Ctrl K"}</kbd>`;
    const logo = side.querySelector(".logo");
    if(logo) logo.after(box); else side.prepend(box);
    inp = box.querySelector("input");
    res = document.createElement("div"); res.className = "wn-fres"; res.id = "wnFindRes"; res.hidden = true; res.setAttribute("role", "listbox");
    document.body.appendChild(res);
  }

  const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  const clean = s => String(s || "").replace(/^[^\p{L}\p{N}]+/u, "").trim(); // drop leading emoji
  function index(){
    const out = [];
    const seen = new Set();
    document.querySelectorAll(".side .nav[data-view]").forEach(b => {
      const v = b.dataset.view; if(seen.has(v) || b.closest("[hidden]") || b.style.display === "none") return; seen.add(v);
      out.push({ g: "Pages", t: clean(b.textContent), s: "", go: () => b.click() });
    });
    try{
      (store.get("wn_units", []) || []).forEach(u => {
        if(!u || !u.id) return;
        const th = (typeof poiTh === "function" && u.theme) ? poiTh(u.theme).name : "";
        const t = [u.grade, th].filter(Boolean).join(" · ") || "Unit";
        out.push({ g: "My units", t, s: u.centralIdea || u.description || "", extra: (u.lines || []).map(l => l && l.text).join(" "), go: () => openUnit(u.id) });
      });
    }catch(e){}
    out.push({ g: "Stories", t: "The Bottle That Breathed", s: "Grade 5 · Sharing the Planet · Teacher CPD story", go: () => { view = "cpdstories"; error = ""; render(); window.scrollTo(0, 0); } });
    try{
      (window.WONDER_LIBRARY || []).forEach(x => {
        const t = (x.title && (x.title.en || x.title)) || ""; if(!t) return;
        const pl = (x.place && (x.place.en || x.place)) || "";
        out.push({ g: "Library", t, s: [pl, x.year].filter(Boolean).join(" · "), go: () => {
          try{ wlT.q = t; }catch(e){}
          const b = document.querySelector('.side .nav[data-view="wlib"]'); if(b) b.click(); else { view = "wlib"; render(); }
        }});
      });
    }catch(e){}
    return out;
  }
  function search(q){
    const words = norm(q).split(/\s+/).filter(Boolean); if(!words.length) return [];
    const all = index(), scored = [];
    all.forEach(x => {
      const T = norm(x.t), S = norm(x.s + " " + (x.extra || ""));
      if(!words.every(w => T.includes(w) || S.includes(w))) return;
      let sc = 0; words.forEach(w => { if(T.startsWith(w)) sc += 3; else if(T.includes(w)) sc += 2; else sc += 1; });
      if(x.g === "Pages") sc += 1;
      scored.push([sc, x]);
    });
    scored.sort((a, b) => b[0] - a[0]);
    const order = ["Pages", "My units", "Stories", "Library"], byG = {};
    scored.forEach(([, x]) => { (byG[x.g] = byG[x.g] || []); if(byG[x.g].length < (x.g === "Library" ? 5 : 6)) byG[x.g].push(x); });
    return order.flatMap(g => byG[g] || []);
  }
  function place(){
    const r = inp.getBoundingClientRect();
    res.style.left = Math.max(12, Math.min(r.left, window.innerWidth - res.offsetWidth - 12)) + "px";
    res.style.top = (r.bottom + 6) + "px";
  }
  function draw(){
    const q = inp.value.trim();
    if(!q){ res.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
    hits = search(q); sel = 0;
    let g = "", h = "";
    hits.forEach((x, i) => {
      if(x.g !== g){ g = x.g; h += `<h6>${E(g)}</h6>`; }
      h += `<button role="option" id="wnF${i}" data-i="${i}" class="${i === sel ? "on" : ""}"><span>${E(x.t)}${x.s ? `<small>${E(x.s.length > 110 ? x.s.slice(0, 110) + "…" : x.s)}</small>` : ""}</span></button>`;
    });
    res.innerHTML = h || `<div class="none">Nothing found for “${E(q)}”. Try a shorter word.</div>`;
    res.hidden = false; inp.setAttribute("aria-expanded", "true"); place();
    res.querySelectorAll("button").forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => pick(+b.dataset.i); });
  }
  function mark(){ res.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === sel)); const b = res.querySelector("#wnF" + sel); if(b){ b.scrollIntoView({ block: "nearest" }); inp.setAttribute("aria-activedescendant", b.id); } }
  function pick(i){ const x = hits[i]; if(!x) return; inp.value = ""; res.hidden = true; inp.setAttribute("aria-expanded", "false"); inp.blur(); x.go(); }
  if(inp){
    inp.addEventListener("input", draw);
    inp.addEventListener("focus", () => { if(inp.value.trim()) draw(); });
    inp.addEventListener("blur", () => setTimeout(() => { res.hidden = true; inp.setAttribute("aria-expanded", "false"); }, 120));
    inp.addEventListener("keydown", e => {
      if(e.key === "ArrowDown"){ e.preventDefault(); if(hits.length){ sel = (sel + 1) % hits.length; mark(); } }
      else if(e.key === "ArrowUp"){ e.preventDefault(); if(hits.length){ sel = (sel - 1 + hits.length) % hits.length; mark(); } }
      else if(e.key === "Enter"){ e.preventDefault(); pick(sel); }
      else if(e.key === "Escape"){ inp.value = ""; draw(); inp.blur(); }
    });
    window.addEventListener("resize", () => { if(!res.hidden) place(); });
    document.addEventListener("keydown", e => {
      if((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")){ e.preventDefault(); inp.focus(); inp.select(); }
    });
  }

  /* ---------- 2, 3, 4. this week ---------- */
  function week(){
    const card = document.querySelector("#main .hbweek"); if(!card) return;
    const phases = card.querySelector(".hbphases"), on = card.querySelector(".hbph.on"), btnOn = card.querySelector(".hbjourney button.on");
    // focus on your class's phase
    if(phases && on && phases.children.length > 1){
      const focus = mem.get("wn_week_focus", true);
      phases.classList.toggle("wn-focus", focus);
      if(!card.querySelector(".wn-focusbar")){
        const bar = document.createElement("div"); bar.className = "wn-focusbar";
        bar.innerHTML = `<button type="button" aria-pressed="${!focus}">${focus ? "Show all phases" : "Show only my class's phase"}</button>`;
        bar.firstChild.onclick = () => { mem.set("wn_week_focus", !mem.get("wn_week_focus", true)); week(); };
        phases.before(bar);
      } else {
        const b = card.querySelector(".wn-focusbar button"); b.textContent = focus ? "Show all phases" : "Show only my class's phase"; b.setAttribute("aria-pressed", String(!focus));
      }
      phases.querySelectorAll(".hbph:not(.on)").forEach(p => {
        if(p.dataset.wnf) return; p.dataset.wnf = "1";
        const head = p.querySelector(":scope > b"); if(head){ head.setAttribute("role", "button"); head.tabIndex = 0; }
        const tog = e => { if(!phases.classList.contains("wn-focus")) return; if(e.target.closest("button,a,.stag")) return; p.classList.toggle("wn-open"); };
        p.addEventListener("click", tog);
        if(head) head.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); p.classList.toggle("wn-open"); } });
      });
    } else {
      const bar = card.querySelector(".wn-focusbar"); if(bar) bar.remove(); if(phases) phases.classList.remove("wn-focus");
    }
    // next step
    const old = document.querySelector("#main .wn-next"); if(old) old.remove();
    const waitingCard = [...document.querySelectorAll("#main .card")].find(c => /Waiting for you/.test(c.textContent));
    const waiting = waitingCard && !/Nothing waiting/.test(waitingCard.textContent);
    const editBtn = [...card.querySelectorAll("button")].find(b => /Plan the weeks/.test(b.textContent));
    let step;
    if(editBtn) step = { b: "Plan this unit's weeks", p: "The weekly plan is empty. Draft the weeks in the Unit builder, step 7.", btn: "Plan the weeks", go: () => editBtn.click() };
    else if(!btnOn) step = { b: "Mark where your class is in the inquiry cycle", p: "Tap the phase your class is working on this week.", btn: "Choose the phase", go: () => { const j = card.querySelector(".hbjourney"); j.scrollIntoView({ behavior: "smooth", block: "center" }); const f = j.querySelector("button"); if(f) f.focus({ preventScroll: true }); } };
    else if(waiting) step = { b: "Check what's waiting for you", p: "There are items waiting in your class.", btn: "Open", go: () => { const b = waitingCard.querySelector("button.link"); if(b) b.click(); } };
    else step = { b: "Read this week's plan for " + clean(on ? on.querySelector("b").textContent : btnOn.textContent), p: "Your class's phase is highlighted below.", btn: "Go to it", go: () => { (on || card).scrollIntoView({ behavior: "smooth", block: "center" }); } };
    const n = document.createElement("div"); n.className = "wn-next"; n.setAttribute("role", "region"); n.setAttribute("aria-label", "Next step");
    n.innerHTML = `<div class="t"><small>Next step</small><b>${E(step.b)}</b><p>${E(step.p)}</p></div><button class="btn small" type="button">${E(step.btn)}</button>`;
    n.querySelector("button").onclick = step.go;
    const anchor = document.querySelector("#main .top"); if(anchor) anchor.after(n); else card.before(n);
  }

  const _render = render;
  render = function(){ _render(); fixTop(); if(view === "week"){ try{ week(); }catch(e){ console.warn("wn-easy", e); } } };
  window.wnEasyWeek = week;
  fixTop();
})();
