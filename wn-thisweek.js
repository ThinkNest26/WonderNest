/* WonderNest This week: calmer layout (December 2026)
   Only changes how the This week card looks. Every activity, subject name and link stays exactly as it is.
   Remove the <script src="wn-thisweek.js"> line in app.html to switch it off.
   - "Where is your class" phases: one slim row of buttons; your class's phase is highlighted.
   - Subjects: a short list with a coloured dot, under a small "Subjects" heading (full names, nothing cut).
   - Resource links: small links at the bottom of each card. */
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .hbweek .hbjourney{display:flex;flex-wrap:wrap;gap:8px;background:#f5f8fd;border-radius:14px;padding:8px;margin-top:8px}
  .hbweek .hbjourney button{flex-direction:row;align-items:center;gap:6px;font-size:15px;padding:7px 14px;min-height:40px;border-radius:999px;background:#fff;border:1.5px solid #dfe6f2;cursor:pointer}
  .hbweek .hbjourney button span{font-size:13.5px;font-weight:700;color:#3d4864}
  .hbweek .hbjourney button.on{background:#1f4fb0;border-color:#1f4fb0}
  .hbweek .hbjourney button.on span{color:#fff}
  .hbweek .hbjourney + .hint{font-size:12.5px;margin:6px 0 0}
  .hbweek .hbphases{gap:14px;margin-top:14px}
  .hbweek .hbph{padding:16px;border-radius:16px;display:flex;flex-direction:column;gap:10px}
  .hbweek .hbph > b{font-size:17px}
  .hbweek .hbph p{font-size:14px;line-height:1.5;margin:0}
  .hbweek .wn-subs{display:flex;flex-direction:column;gap:6px;border-top:1px solid #eef2f8;padding-top:10px}
  .hbweek .wn-subs small{font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5b6782}
  .hbweek .wn-subs .stag,.hbweek .wn-subs .stag.on{display:flex;align-items:flex-start;gap:8px;background:none!important;border:0!important;border-radius:0;color:#3d4864!important;font-size:13px;font-weight:500;line-height:1.35;padding:0;margin:0;cursor:default}
  .hbweek .wn-subs .stag::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--wn-c,#8a93a8);flex:none;margin-top:4px}
  .hbweek .hbtools{gap:4px 14px;margin-top:auto;border-top:1px solid #eef2f8;padding-top:10px}
  .hbweek .hbtools button{background:none;padding:6px 0;font-size:13.5px;font-weight:700;color:#1f4fb0;border-radius:6px}
  .hbweek .hbtools button:hover{background:none;text-decoration:underline}
  @media(max-width:900px){.hbweek .hbphases{grid-template-columns:1fr}}`;
  document.head.appendChild(st);

  window.wnThisWeek = function(){
    document.querySelectorAll(".hbweek .hbph").forEach(card => {
      [...card.children].forEach(div => {
        if(div.tagName !== "DIV" || div.classList.contains("hbtools") || div.classList.contains("wn-subs") || !div.querySelector(".stag")) return;
        div.classList.add("wn-subs");
        div.querySelectorAll(".stag").forEach(t => { const c = t.style.backgroundColor || t.style.borderColor; if(c) t.style.setProperty("--wn-c", c); t.title = t.textContent.trim(); });
        div.insertAdjacentHTML("afterbegin", "<small>Subjects</small>");
      });
    });
  };

  const _render = render;
  render = function(){ _render(); if(view === "week"){ try{ wnThisWeek(); }catch(e){ console.warn("wn-thisweek", e); } } };
  render();
})();
