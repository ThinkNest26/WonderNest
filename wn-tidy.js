/* WonderNest: tidier pages (December 2026)
   Only changes order and adds ways to move around. It never changes, adds to or removes any page's text.
   Remove the <script src="wn-tidy.js"> line in app.html to switch it off.
   1. "On this page" links at the top of Teacher resources, Transdisciplinary learning and PYP basics.
   2. The Stories page gets the same "‹ Back" and "WonderNest home" bar as every other page.
   3. PYP basics moves in the sidebar from School to Resources.
   4. Teacher resources: the "How to use them" steps move up, under the introduction. */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .wn-otp{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 16px}
  .wn-otp span{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5b6782;margin-right:2px}
  .wn-otp a{font-size:14px;font-weight:700;color:#1f4fb0;background:#fff;border:1.5px solid #cfe0fb;border-radius:999px;padding:7px 14px;min-height:38px;display:inline-flex;align-items:center;text-decoration:none}
  .wn-otp a:hover{background:#eef4ff}
  .wn-anchor{scroll-margin-top:16px}
  @media print{.wn-otp{display:none}}`;
  document.head.appendChild(st);

  /* ---------- 3. PYP basics under Resources ---------- */
  function moveBasics(){
    const side = document.querySelector(".side"); if(!side) return;
    const b = side.querySelector('.nav[data-view="basics"]'); if(!b || b.dataset.wnMoved) return;
    const after = side.querySelector('.nav[data-view="cpdstories"]') || side.querySelector('.nav[data-view="tres"]');
    if(after){ after.after(b); b.dataset.wnMoved = "1"; }
  }

  const txt = el => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
  const first = (el, sel) => el && el.querySelector(sel);

  /* ---------- 1 + 4. sections ---------- */
  function sections(m){
    const out = [];
    if(view === "tres"){
      const how = m.querySelector(".tres-how"), hero = m.querySelector(".tres-hero");
      if(how && hero && hero.nextElementSibling !== how) hero.after(how);               // 4. steps under the introduction
      if(how) out.push([how, txt(first(how, ".label"))]);
      const grids = m.querySelectorAll(".tres-grid");
      if(grids[0]){ const h = first(grids[0], "h2"); out.push([grids[0], "Toolkit"]); }
      const tops = [...m.querySelectorAll(":scope > .top")];
      if(tops[1]) out.push([tops[1], txt(first(tops[1], "h1,h2")) || "Worksheets"]);
    } else if(view === "td"){
      const hero = first(m, ".td-hero h2"); if(hero) out.push([hero.closest(".td-hero"), txt(hero)]);
      m.querySelectorAll(":scope > .card .label").forEach(l => out.push([l, txt(l)]));
    } else if(view === "basics"){
      m.querySelectorAll(":scope > .card > .label").forEach(l => out.push([l.closest(".card"), txt(l)]));
      const why = first(m, ":scope > details.why > summary"); if(why) out.push([why.parentElement, txt(why)]);
    }
    return out.filter(([el, t]) => el && t);
  }
  function onThisPage(){
    const m = document.querySelector("#main"); if(!m || !["tres", "td", "basics"].includes(view)) return;
    if(m.querySelector(".wn-otp")) return;
    const S = sections(m); if(S.length < 2) return;
    const nav = document.createElement("nav"); nav.className = "wn-otp"; nav.setAttribute("aria-label", "On this page");
    nav.innerHTML = "<span>On this page</span>";
    S.forEach(([el, t], i) => {
      el.classList.add("wn-anchor"); if(!el.id) el.id = "wn-sec-" + view + "-" + i;
      const a = document.createElement("a"); a.href = "#" + el.id; a.textContent = t.length > 48 ? t.slice(0, 46) + "…" : t;
      a.addEventListener("click", e => { e.preventDefault(); el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); });
      nav.appendChild(a);
    });
    const top = m.querySelector(":scope > .top"); if(top) top.after(nav); else m.prepend(nav);
  }

  /* ---------- 2. Back bar on Stories ---------- */
  function storiesBar(){
    if(view !== "cpdstories") return;
    const m = document.querySelector("#main"); if(!m || m.querySelector(".navbar")) return;
    let back = false; try{ back = navS.stack.length > 0; }catch(e){}
    m.insertAdjacentHTML("afterbegin", `<div class="navbar">${back ? `<button class="navback" onclick="history.back()">‹ Back</button>` : ""}<a class="navhome" href="./">🏠 WonderNest home</a></div>`);
    if(window.wnIcons) try{ window.wnIcons(); }catch(e){}
  }

  const _render = render;
  render = function(){ _render(); try{ moveBasics(); storiesBar(); onThisPage(); }catch(e){ console.warn("wn-tidy", e); } };
  moveBasics();
})();
