/* WonderNest: Stories (December 2026)
   Adds a "Stories" button to the sidebar (under Resources). It opens a page where teachers can watch
   the CPD storybooks, chapter by chapter, inside WonderNest. Nothing else in WonderNest is changed.
   Remove the <script src="wn-stories.js"> line in app.html to switch it off. */
(function(){
  const STORIES = [{
    id: "bottle-that-breathed",
    title: "The Bottle That Breathed",
    tag: "Grade 5 · Sharing the Planet · Teacher CPD",
    blurb: "A story for teachers. It follows one Grade 5 class through one unit of inquiry, from a sealed bottle on the first morning to the Summative Assessment Task, told by Ms Sara, an experienced teacher who watches a colleague for six weeks.",
    chapters: ["The Bottle That Breathed", "A Key to Everything", "The Day the Web Fell Apart", "Balloons and Bread", "Who Cleared the Mangroves?", "Restoring the Balance"],
    ready: [1], cover: "#1F4A37",
    printables: { 1: [["chapter1-printables.pdf","PDF","Printables to cut out"],["chapter1-facilitator-guide.pdf","PDF","Facilitator guide"],["chapter1-workshop-pack.docx","Word","Whole workshop pack (editable)"]] }
  }, {
    id: "rice-that-danced",
    title: "The Rice That Danced",
    tag: "Grade 3 · How the World Works · Teacher CPD",
    blurb: "A story for teachers. It follows one Grade 3 class through a unit on sound, from a drum covered in rice on the first morning to the Summative Assessment Task, told by Ms Rania, the music teacher, who worries that her subject will become a servant of science.",
    chapters: ["The Rice That Danced", "The Fork That Splashed", "The Line Went Dead", "Two Groups, Two Answers", "Too Loud to Hear", "The Sound Studio"],
    ready: [1, 2, 3, 4, 5, 6], cover: "#14325c", readAlong: true,
    printables: { all: [["the-rice-that-danced-story.docx","Word","The story (Word, 31 pages)"]] }
  }];
  const stS = { story: 0, ch: 1 };

  const st = document.createElement("style");
  st.textContent = `
  .wn-story{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:start}
  .wn-story .bk{aspect-ratio:3/4;border-radius:4px 10px 10px 4px;background:#1F4A37;color:#D6B25C;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px;font-family:Lora,Georgia,serif;font-weight:700;font-size:17px;line-height:1.2;box-shadow:inset 8px 0 12px rgba(0,0,0,.3),0 8px 18px rgba(20,40,30,.25);border:2px solid #D6B25C;outline:1px solid #D6B25C;outline-offset:-8px}
  .wn-story h2{margin:0 0 4px}
  .wn-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
  .wn-chips button{font:inherit;font-size:14px;font-weight:700;padding:8px 14px;border-radius:999px;border:1px solid #c9d8f3;background:#fff;color:#1f4fb0;cursor:pointer}
  .wn-chips button.on{background:#1f4fb0;color:#fff;border-color:#1f4fb0}
  .wn-chips button:disabled{color:#9aa6b8;border-style:dashed;cursor:default;background:#f7f9fc}
  .wn-soon{margin-top:6px;font-size:13px}
  .wn-shelf{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 16px}
  .wn-shelf button{display:flex;align-items:center;gap:12px;text-align:left;font:inherit;background:#fff;border:1.5px solid #dfe6f2;border-radius:14px;padding:10px 16px 10px 10px;cursor:pointer;min-height:64px;flex:1 1 260px;max-width:420px}
  .wn-shelf button.on{border-color:#1f4fb0;box-shadow:0 0 0 3px rgba(47,111,214,.15)}
  .wn-shelf .mini{flex:none;width:40px;height:52px;border-radius:2px 6px 6px 2px;color:#D6B25C;font:700 7px/1.15 Lora,Georgia,serif;display:flex;align-items:center;justify-content:center;text-align:center;padding:3px;border:1px solid #D6B25C}
  .wn-shelf b{display:block;font-size:15px;color:#14325c}.wn-shelf small{display:block;font-size:12.5px;color:#5b6782;margin-top:2px}
  .wn-player.sized{aspect-ratio:auto}
  .wn-player{width:100%;aspect-ratio:16/10.4;border:0;border-radius:14px;display:block;background:#f6f8fb}
  .wn-open{display:inline-flex;margin-top:8px}
  .wn-pr{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  @media (max-width:700px){.wn-story{grid-template-columns:1fr}.wn-story .bk{max-width:140px}.wn-player{aspect-ratio:16/13}}`;
  document.head.appendChild(st);

  /* sidebar button, under Teacher resources */
  const side = document.querySelector(".side");
  if(side){
    const ref = side.querySelector('.nav[data-view="tres"]');
    const b = document.createElement("button"); b.className = "nav"; b.dataset.view = "cpdstories"; b.textContent = "📖 Stories";
    if(ref) ref.after(b); else side.appendChild(b);
    b.addEventListener("click", () => { view = "cpdstories"; error = ""; render(); window.scrollTo(0, 0); });
  }

  window.wnStoryCh = function(n){ stS.ch = n; render(); };
  window.wnStoryPick = function(i){ if(stS.story !== i){ stS.story = i; stS.ch = 1; render(); } };

  function page(){
    const s = STORIES[stS.story];
    const src = `stories/${s.id}/?embed=1&ch=${stS.ch}&v=20261219b`;
    const pr = (s.printables || {})[stS.ch] || (s.printables || {}).all || [];
    const shelf = `<div class="wn-shelf" role="tablist" aria-label="Choose a story">${STORIES.map((x, i) => `<button role="tab" aria-selected="${i === stS.story}" class="${i === stS.story ? "on" : ""}" onclick="wnStoryPick(${i})"><span class="mini" style="background:${x.cover}">${esc(x.title)}</span><span><b>${esc(x.title)}</b><small>${esc(x.tag)}</small></span></button>`).join("")}</div>`;
    const how = s.readAlong ? `<div class="hint">Read-along book: tap <b>Next</b> to turn the pages, or press <b>Read aloud</b>.</div>` : "";
    return `<div class="top"><div><div class="crumb">WonderNest</div><h1>📖 Stories</h1></div></div>${shelf}
    <div class="card"><div class="wn-story"><div class="bk" style="background:${s.cover}">${esc(s.title)}</div>
      <div><h2>${esc(s.title)}</h2><div class="hint">${esc(s.tag)}</div><p style="margin-top:10px">${esc(s.blurb)}</p>
      <div class="wn-chips">${s.chapters.map((c, i) => { const n = i + 1; return s.ready.includes(n) ? `<button class="${stS.ch === n ? "on" : ""}" onclick="wnStoryCh(${n})" title="${esc(c)}">Chapter ${n}</button>` : ""; }).join("")}</div>
      ${s.ready.length < s.chapters.length ? `<div class="hint wn-soon">Coming soon: ${s.chapters.map((c, i) => s.ready.includes(i + 1) ? "" : `Chapter ${i + 1}, ${esc(c)}`).filter(Boolean).join(" · ")}</div>` : ""}
      <div class="hint">Chapter ${stS.ch}: ${esc(s.chapters[stS.ch - 1])}</div>${how}</div></div></div>
    <div class="card"><iframe class="wn-player" src="${src}" title="${esc(s.title)}, Chapter ${stS.ch}" allow="fullscreen; autoplay" allowfullscreen></iframe>
      <a class="btn ghost small wn-open" href="stories/${s.id}/?ch=${stS.ch}">Open on its own page</a> <a class="btn small wn-open" href="stories/${s.id}/?ch=${stS.ch}&mode=workshop" title="Opens full page: at each stop the facilitator\u2019s activity and a timer appear">Run as a workshop</a></div>`
    + (pr.length ? `<div class="card"><h3 style="margin:0 0 4px">Printable materials</h3><div class="hint">Print these before you run the workshop.</div>
      <div class="wn-pr">${pr.map(([f,k,t]) => `<a class="btn ghost small" href="stories/${s.id}/printables/${f}" download>${k} · ${t}</a>`).join("")}</div></div>` : "");
  }

  const _render = render;
  render = function(){
    _render();
    if(view !== "cpdstories") return;
    const m = $("#main"); if(!m) return;
    m.innerHTML = page();
    document.querySelectorAll(".nav[data-view]").forEach(n => n.classList.toggle("on", n.dataset.view === "cpdstories"));
    if(window.wnIcons) window.wnIcons();
  };
  /* the story player tells us its height, so nothing is cut off */
  window.addEventListener("message", e => {
    const h = e.data && e.data.wnStoryHeight; if(!h) return;
    const f = document.querySelector(".wn-player"); if(!f || e.source !== f.contentWindow) return;
    f.classList.add("sized"); f.style.height = h + "px";
  });
  /* coming back from a story page (its Back button links to app.html#stories): open Stories,
     and keep it open while WonderNest finishes signing in, unless the teacher clicks somewhere first */
  if(location.hash === "#stories"){
    history.replaceState(null, "", location.pathname + location.search);
    const until = Date.now() + 6000; let moved = false;
    document.addEventListener("click", e => { if(e.target.closest(".side .nav, #main")) moved = true; }, true);
    const keep = render;
    render = function(){ if(!moved && Date.now() < until && view !== "cpdstories"){ view = "cpdstories"; error = ""; } keep(); };
    setTimeout(() => { view = "cpdstories"; error = ""; render(); }, 0);
  }
})();
