/* WonderNest: easier moving around, part 5
   1. Step 8 (Plan & reflect): "On this page" links to the five sections, and Finish unit next to Previous.
   2. School settings: Save stays in view while scrolling; theme boxes grow to fit their text.
   3. Unit reviews (teachers): a button to step 8, where units are submitted.
   Nothing here changes any content. Remove the <script src="wn-finish.js"> line to switch it all off. */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .wn-onpage{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 16px}
  .wn-onpage > span{font-size:13px;font-weight:700;color:#5a6a85}
  .card.exg{scroll-margin-top:90px}
  .wn-endbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
  .wn-endbar .wn-fin{display:flex;gap:8px;flex-wrap:wrap;margin-left:auto}
  .wn-savebar{position:sticky;bottom:0;z-index:12;background:#fff;margin:16px -22px -20px !important;padding:12px 22px;border-top:1px solid #e3eaf6;border-radius:0 0 18px 18px}
  textarea.wn-grow{overflow:hidden;resize:vertical}
  .wn-rvgo{margin-top:12px}`;
  document.head.appendChild(st);

  /* ---------- 1. step 8 ---------- */
  window.wnSec = function(i){ const c = document.querySelectorAll("#main .card.exg")[i]; if(c) c.scrollIntoView({ block: "start", behavior: "smooth" }); };
  function step8(){
    if(view !== "builder" || unit.step !== 8) return;
    const m = document.getElementById("main"); if(!m || m.querySelector(".wn-onpage")) return;
    const cards = [...m.querySelectorAll(".card.exg")]; if(cards.length < 2) return;
    const names = cards.map(c => { const l = c.querySelector(".label"); return l ? l.textContent.trim() : ""; });
    const short = n => n.replace(/ and success criteria$/i, "").replace(/, international-mindedness and languages$/i, "");
    const grid = cards[0].closest(".grid2") || cards[0];
    grid.insertAdjacentHTML("beforebegin", `<nav class="wn-onpage" aria-label="On this page"><span>On this page:</span>${names.map((n, i) => n ? `<button class="btn small ghost" onclick="wnSec(${i})" title="${esc(n)}">${esc(short(n))}</button>` : "").join("")}</nav>`);
    /* Finish unit: move its buttons next to Previous at the bottom of the page */
    const prev = m.querySelector(".wn-prev"), end = prev && prev.closest(".actions");
    const finCard = [...m.querySelectorAll(".card")].find(c => !c.classList.contains("exg") && c.querySelector(".actions") && /Finish unit|Word download/.test(c.textContent));
    if(end && finCard){
      const acts = finCard.querySelector(".actions"), btns = [...acts.querySelectorAll("button")];
      if(!btns.length) return;
      const box = document.createElement("div"); box.className = "wn-fin"; btns.forEach(b => box.appendChild(b));
      end.classList.add("wn-endbar"); end.appendChild(box);
      if(!acts.textContent.trim()) acts.remove();
    }
  }

  /* ---------- 2. school settings ---------- */
  function grow(t){ t.style.height = "auto"; t.style.height = (t.scrollHeight + 2) + "px"; }
  function settings(){
    if(view !== "settings") return;
    const m = document.getElementById("main"); if(!m) return;
    m.querySelectorAll("textarea").forEach(t => { if(t.classList.contains("wn-grow")) return; t.classList.add("wn-grow"); grow(t); t.addEventListener("input", () => grow(t)); });
    const save = [...m.querySelectorAll(".actions")].find(a => /Save settings/.test(a.textContent));
    if(save) save.classList.add("wn-savebar");
  }

  /* ---------- 3. unit reviews for teachers ---------- */
  window.wnToStep8 = function(){ unit.step = 8; try{ saveCurrent(); }catch(e){} view = "builder"; render(); window.scrollTo(0, 0); };
  function reviews(){
    if(view !== "reviews") return;
    const m = document.getElementById("main"); if(!m || m.querySelector(".wn-rvgo")) return;
    const card = [...m.querySelectorAll(".card")].find(c => /Teachers submit units from the unit builder/.test(c.textContent));
    if(!card || !unit || !unit.centralIdea) return;
    card.insertAdjacentHTML("beforeend", `<div class="wn-rvgo"><button class="btn small" onclick="wnToStep8()">Go to step 8, Plan &amp; reflect →</button></div>`);
  }

  /* ---------- hook into render ---------- */
  const _render = render;
  render = function(){
    _render();
    [step8, settings, reviews].forEach(f => { try{ f(); }catch(e){ console.warn("wn-finish", e); } });
  };
  render();
})();
