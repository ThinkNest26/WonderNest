/* WonderNest: easier moving around, part 2 (December 2026)
   Only changes how you move around a page. No page content is changed.
   Remove the <script src="wn-extra.js"> line in app.html to switch it off.
   1. Unit builder: the step bar stays at the top of the screen while you scroll a long step.
   2. PYP Exhibition: tabs numbered in the order of the exhibition journey, with Previous / Next tab buttons at the bottom.
   3. A "Back to top" button appears on long pages once you scroll down. */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  #main > .steps{position:sticky;top:0;z-index:15;background:#f5f9ff;padding:8px 0;margin-left:-4px;margin-right:-4px;padding-left:4px;padding-right:4px;box-shadow:0 8px 12px -12px rgba(27,37,64,.35)}
  .extabs .wn-n{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#eaf0fa;color:#1f4fb0;font-size:11.5px;font-weight:800;margin-right:7px;flex:none}
  .extabs button.on .wn-n{background:#fff;color:#1f4fb0}
  .wn-exnav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:18px 0 8px}
  .wn-top{position:fixed;right:22px;bottom:22px;z-index:40;display:none;align-items:center;gap:6px;min-height:44px;padding:10px 16px;border-radius:999px;border:0;background:#1f4fb0;color:#fff;font:inherit;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 8px 22px rgba(31,79,176,.3)}
  .wn-top.show{display:inline-flex}
  .wn-top svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
  @media print{.wn-top,.wn-exnav{display:none!important}}`;
  document.head.appendChild(st);

  /* ---------- 2. PYP Exhibition tabs in journey order ---------- */
  const ORDER = ["kids", "timeline", "groups", "mentors", "meet", "journals", "day", "assess"];
  const keyOf = b => ((b.getAttribute("onclick") || "").match(/exS\.tab='([a-z]+)'/) || [])[1];
  window.wnExTab = function(k){ exS.tab = k; exS.group = null; exS.kid = null; render(); window.scrollTo(0, 0); };
  function exTabs(){
    if(view !== "exh") return;
    const bar = document.querySelector("#main .tabs.extabs"); if(!bar) return;
    const btns = [...bar.querySelectorAll("button")].filter(keyOf);
    if(!btns.length) return;
    btns.sort((a, b) => { const x = ORDER.indexOf(keyOf(a)), y = ORDER.indexOf(keyOf(b)); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
    btns.forEach((b, i) => { bar.appendChild(b); if(!b.querySelector(".wn-n")) b.insertAdjacentHTML("afterbegin", `<span class="wn-n" aria-hidden="true">${i + 1}</span>`); });
    const m = $("#main"); if(!m || exS.group || exS.kid || m.querySelector(".wn-exnav")) return;
    const keys = btns.map(keyOf), i = keys.indexOf(exS.tab); if(i < 0) return;
    const label = b => b.textContent.replace(/^\d+/, "").trim();
    const prev = i > 0 ? `<button class="btn ghost" onclick="wnExTab('${keys[i - 1]}')">← ${esc(label(btns[i - 1]))}</button>` : "<span></span>";
    const next = i < keys.length - 1 ? `<button class="btn" onclick="wnExTab('${keys[i + 1]}')">${esc(label(btns[i + 1]))} →</button>` : "<span></span>";
    m.insertAdjacentHTML("beforeend", `<div class="wn-exnav">${prev}${next}</div>`);
  }

  window.wnExTabsRun = exTabs;

  /* ---------- 3. Back to top ---------- */
  const top = document.createElement("button");
  top.className = "wn-top"; top.type = "button";
  top.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>Back to top`;
  top.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); const h = document.querySelector("#main h1"); if(h){ h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } });
  document.body.appendChild(top);
  const onScroll = () => top.classList.toggle("show", window.scrollY > 700);
  window.addEventListener("scroll", onScroll, { passive: true });

  const _render = render;
  render = function(){ _render(); try{ exTabs(); }catch(e){ console.warn("wn-extra", e); } onScroll(); };
  render();
})();
