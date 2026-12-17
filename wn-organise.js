/* WonderNest: tidier pages (December 2026)
   Only re-arranges what is already on the page. No content is changed or removed.
   Remove the <script src="wn-organise.js"> line in app.html to switch it off.
   1. Unit builder step 7: each phase box shows the subjects chosen for it; "+ Add subject" opens the full list.
   2. Inquiry cycle: the "no plan yet" note is one short line; "Show which" opens the list of subjects.
   3. Library: page title first, then the Library tabs, then a full-width search box above the filters.
   4. Summative tasks: opens the task for the unit you are working on ("‹ All units" still lists every unit). */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .stags.wn-few .stag:not(.on){display:none}
  .wn-addsub{display:inline-flex;align-items:center;gap:4px;border:1.5px dashed #b8c4dc;background:#fff;color:#1f4fb0;border-radius:999px;padding:4px 10px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;min-height:32px}
  .wn-addsub:hover{border-color:#1f4fb0}
  .wn-fillnote{display:flex;flex-direction:column;gap:6px}
  .wn-fillnote .wn-list{display:none;font-size:14px;line-height:1.5}
  .wn-fillnote.open .wn-list{display:block}
  .wn-showwhich{background:none;border:0;color:#1f4fb0;font:inherit;font-weight:700;cursor:pointer;padding:4px 0;text-decoration:underline}
  .wn-search{display:flex;gap:10px;align-items:center;margin:0 0 12px}
  .wn-search input{flex:1;max-width:none!important;min-height:46px;font-size:16px}
  #main > .libtabs{margin-top:0}`;
  document.head.appendChild(st);

  /* ---------- 1. step 7: chosen subjects first ---------- */
  const open = {};
  window.wnSubs = function(key){ open[key] = !open[key]; render(); };
  function stepSubjects(){
    if(view !== "builder") return;
    document.querySelectorAll("#main .cyc").forEach(box => {
      const tags = box.querySelector(":scope > .stags"); if(!tags) return;
      const ph = ((box.querySelector(".cych b") || {}).textContent || "").trim(), key = (wkS && wkS.week) + "|" + ph;
      const all = [...tags.querySelectorAll(".stag")], on = all.filter(t => t.classList.contains("on")), more = all.length - on.length;
      tags.querySelectorAll(".wn-addsub").forEach(b => b.remove());
      if(!more){ tags.classList.remove("wn-few"); return; }
      tags.classList.toggle("wn-few", !open[key]);
      tags.insertAdjacentHTML("beforeend", open[key]
        ? `<button class="wn-addsub" onclick="wnSubs('${esc(key).replace(/'/g, "\\'")}')">Done</button>`
        : `<button class="wn-addsub" onclick="wnSubs('${esc(key).replace(/'/g, "\\'")}')">＋ Add subject (${more} more)</button>`);
    });
  }

  /* ---------- 2. Inquiry cycle: short note ---------- */
  window.wnWhich = function(btn){ const n = btn.closest(".wn-fillnote"); const o = n.classList.toggle("open"); btn.textContent = o ? "Hide" : "Show which"; btn.setAttribute("aria-expanded", String(o)); };
  function fillNote(){
    const card = document.querySelector("#main .uw-fill"); if(!card || card.dataset.wn) return;
    const span = card.querySelector("span"), list = span && span.querySelector("b"); if(!list) return;
    card.dataset.wn = "1";
    const n = list.textContent.split(",").map(s => s.trim()).filter(Boolean).length;
    const wrap = document.createElement("div"); wrap.className = "wn-fillnote";
    const icon = span.querySelector("svg") ? span.querySelector("svg").outerHTML : (((span.firstChild || {}).nodeValue || "").match(/^\s*(\p{Extended_Pictographic}\uFE0F?)/u) || [, ""])[1];
    const line = document.createElement("span"); line.innerHTML = `${icon ? icon + " " : ""}Some weeks have no plan yet for <b>${n} subject${n === 1 ? "" : "s"}</b>. <button class="wn-showwhich" aria-expanded="false" onclick="wnWhich(this)">Show which</button>`;
    const box = document.createElement("div"); box.className = "wn-list"; box.appendChild(list);
    wrap.appendChild(line); wrap.appendChild(box);
    span.replaceWith(wrap);
  }

  /* ---------- 3. Library: title, tabs, search ---------- */
  function libraryOrder(){
    const m = $("#main"); if(!m) return;
    const tabs = m.querySelector(":scope > .libtabs"), top = m.querySelector(":scope > .top");
    if(tabs && top && tabs.compareDocumentPosition(top) & Node.DOCUMENT_POSITION_FOLLOWING) top.after(tabs);
    const q = m.querySelector("#wlQ"); if(!q || q.closest(".wn-search")) return;
    const card = q.closest(".card"); if(!card) return;
    const row = document.createElement("div"); row.className = "wn-search";
    const label = document.createElement("label"); label.htmlFor = "wlQ"; label.className = "label"; label.style.margin = "0"; label.textContent = "Search";
    row.appendChild(label); row.appendChild(q);
    const intro = card.querySelector(":scope > p.hint");
    (intro || card.firstChild).after ? (intro ? intro.after(row) : card.prepend(row)) : card.prepend(row);
  }

  /* ---------- 4. Summative tasks: the current unit's task ---------- */
  function hookSummative(){
    document.querySelectorAll('.side .nav[data-view="summative"]').forEach(b => {
      if(b.dataset.wnSum) return; b.dataset.wnSum = "1";
      b.addEventListener("click", () => setTimeout(() => {
        if(view === "summative" && !sumId && unit && unit.id && savedUnits().some(x => x.id === unit.id) && typeof openSum === "function") openSum(unit.id);
      }, 0));
    });
  }

  const _render = render;
  render = function(){
    _render();
    [stepSubjects, fillNote, libraryOrder, hookSummative].forEach(f => { try{ f(); }catch(e){ console.warn("wn-organise", e); } });
  };
  render();
})();
