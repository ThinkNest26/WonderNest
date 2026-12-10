/* WonderNest: Beyond the Objective
   National Curriculum for England objectives broken down into knowledge, skills,
   vocabulary, "I can" targets, success criteria, evidence and common mistakes.
   The unpacked content lives in one file per grade (unpack-kg2.js, ...), keyed by the objective wording in objectives.js.
   Schools can edit any objective; edits are saved in the school's settings (settings.unpack). */

window.UNPACK = window.UNPACK || {};

/* ---------- page ---------- */
const upS = { grade: "KG2", sub: "Maths", strand: "", q: "", open: null, edit: false };
const UP_FIELDS = [
  ["k", "Knowledge", "What children need to know"],
  ["s", "Skills", "What children need to be able to do"],
  ["t", "Level of thinking", ""],
  ["v", "Vocabulary", ""],
  ["i", "“I can” targets", "One target per line"],
  ["c", "Success criteria", "One per line"],
  ["e", "Evidence", "How children will show it"],
  ["m", "Common mistakes", "One per line"],
  ["p", "Prior learning", ""],
  ["n", "Leads to", ""],
  ["sc", "", ""],
  ["atl", "ATL skill", ""]
];
const upGrades = () => Object.keys(window.NC_YEARS || {});
const upPrevGrade = g => { const all = ["Pre-K", "KG1"].concat(upGrades()); const i = all.indexOf(g); return i > 0 ? all[i - 1] : ""; };
const upNextGrade = g => { const all = upGrades(); const i = all.indexOf(g); return i >= 0 && i < all.length - 1 ? all[i + 1] : ""; };
const upLabel = f => f === "sc" ? (settings.conceptLabel || "Specified concepts").replace(/s$/, "") : f === "p" ? `Prior learning (${upPrevGrade(upS.grade)})` : f === "n" ? `Leads to (${upNextGrade(upS.grade)})` : (UP_FIELDS.find(x => x[0] === f) || [])[1];
const upList = () => (((window.NC_BANK || {})[upS.grade] || {})[upS.sub] || []);
const upReady = (g, s) => !!(((window.UNPACK || {})[g] || {})[s]);
const upKey = o => upS.grade + "|" + upS.sub + "|" + o[1];
const upSchool = o => ((settings.unpack || {})[upKey(o)]) || null;
const upBase = o => (((window.UNPACK[upS.grade] || {})[upS.sub] || {})[o[1]]) || null;
const upData = o => upSchool(o) || upBase(o);
const upLines = v => Array.isArray(v) ? v : String(v || "").split("\n").map(x => x.trim()).filter(Boolean);
const upCell = (f, v) => { const L = upLines(v); return ["i", "c", "m"].includes(f) || L.length > 1 ? `<ul>${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : esc(L[0] || ""); };

function upView(){
  const list = upList(), strands = [...new Set(list.map(o => o[0]))];
  const q = upS.q.trim().toLowerCase();
  const shown = list.map((o, i) => [o, i]).filter(([o]) => (!upS.strand || o[0] === upS.strand) && (!q || (o[1] + " " + (o[2] || "")).toLowerCase().includes(q)));
  const ready = upReady(upS.grade, upS.sub);
  const gradeSel = `<select onchange="upS.grade=this.value;upS.open=null;upS.edit=false;upS.strand='';render()">${upGrades().map(g => `<option value="${esc(g)}" ${g === upS.grade ? "selected" : ""} ${upReady(g, upS.sub) ? "" : "disabled"}>${esc(g)} (${esc(window.NC_YEARS[g])})${upReady(g, upS.sub) ? "" : " · coming soon"}</option>`).join("")}</select>`;
  const subBtns = ["English", "Maths", "Science"].map(s => upReady(upS.grade, s)
    ? `<button class="up-chip ${s === upS.sub ? "on" : ""}" onclick="upS.sub='${s}';upS.open=null;upS.edit=false;upS.strand='';render()">${s}</button>`
    : `<span class="up-chip off" title="Coming soon">${s} <small>soon</small></span>`).join("");
  const items = shown.map(([o, i]) => `<button class="up-item ${upS.open === i ? "on" : ""}" onclick="upS.open=${i};upS.edit=false;render()">
      <small>${esc(o[0])}</small><b>${esc(o[1])}</b>${upSchool(o) ? `<em>School version</em>` : ""}</button>`).join("") || `<p class="hint" style="padding:12px">No objectives match. Try another strand or search word.</p>`;
  return `<div class="top"><div><div class="crumb">WonderNest › Planning</div><h1>📦 Beyond the Objective</h1></div></div>
  <div class="card up-intro"><div>
    <div class="label">National Curriculum for England</div>
    <p><b>Beyond the Objective</b> unpacks each objective into what children need to <b>know</b>, what they need to <b>do</b>, and how they will <b>show</b> it. Choose an objective to see it unpacked. You can edit any part and save it, so every teacher in your school plans from the same version.</p></div>
    ${ready ? `<button class="btn small ghost" onclick="upWordAll()">Download all (Word)</button>` : ""}</div>
  <div class="up-bar">${gradeSel}<div class="up-chips">${subBtns}</div>
    <select onchange="upS.strand=this.value;render()"><option value="">All strands</option>${strands.map(s => `<option ${s === upS.strand ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
    <input type="search" placeholder="Search objectives" value="${esc(upS.q)}" oninput="upS.q=this.value;upRefreshList()"></div>
  <div class="up-grid"><div class="up-list" id="upList">${items}</div>
    <div class="up-detail">${upS.open === null || !list[upS.open] ? `<div class="card up-empty"><b>Choose an objective</b><p class="hint">Pick one from the list to see it unpacked.</p></div>` : (upS.edit ? upEditView(list[upS.open]) : upDetailView(list[upS.open]))}</div></div>`;
}
function upRefreshList(){ const m = $("#main"), y = window.scrollY; if(m){ const pos = document.activeElement && document.activeElement.type === "search"; m.innerHTML = upView(); if(pos){ const s = m.querySelector('input[type="search"]'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); } window.scrollTo(0, y); } }
function upHead(o){ return `<div class="up-dh"><div><div class="label">${esc(upS.grade)} (${esc(window.NC_YEARS[upS.grade])}) · ${esc(upS.sub)} · ${esc(o[0])}</div><h2>${esc(o[1])}</h2>${o[2] ? `<p class="hint">For example: ${esc(o[2])}</p>` : ""}</div></div>`; }
function upDetailView(o){
  const d = upData(o);
  if(!d) return `<div class="card">${upHead(o)}<p class="hint">This objective has not been unpacked yet.</p><button class="btn small" onclick="upS.edit=true;render()">Unpack it yourself</button></div>`;
  const rows = UP_FIELDS.map(([f]) => `<tr><th>${esc(upLabel(f))}</th><td>${upCell(f, d[f])}</td></tr>`).join("");
  return `<div class="card">${upHead(o)}
    ${upSchool(o) ? `<div class="up-flag">Your school’s version</div>` : ""}
    <table class="up-tbl">${rows}</table>
    <div class="up-act"><button class="btn small" onclick="upS.edit=true;render()">Edit</button><button class="btn small ghost" onclick="upWord()">Download (Word)</button><button class="btn small ghost" onclick="upPrint()">Print</button></div></div>`;
}
function upEditView(o){
  const d = upData(o) || {};
  const fields = UP_FIELDS.map(([f, , h]) => { const v = upLines(d[f]).join("\n"); const rows = Math.max(2, Math.min(6, upLines(d[f]).length + 1));
    return `<label class="up-f"><span>${esc(upLabel(f))}${h ? ` <small>${esc(h)}</small>` : ""}</span><textarea id="up_${f}" rows="${rows}">${esc(v)}</textarea></label>`; }).join("");
  const who = db && sch.school ? (schoolAdmin() ? "Saving updates it for your whole school." : "Only your school admin can save it for everyone. Your changes will be saved on this device.") : "Your changes will be saved on this device.";
  return `<div class="card">${upHead(o)}<p class="hint" style="margin-bottom:10px">${who}</p>${fields}
    <div class="up-act"><button class="btn small" onclick="upSave()">Save</button><button class="btn small ghost" onclick="upS.edit=false;render()">Cancel</button>
    ${upSchool(o) && upBase(o) ? `<button class="link" style="margin-left:auto" onclick="upReset()">Go back to the original version</button>` : ""}</div></div>`;
}
async function upPush(msg){
  store.set("wn_settings", settings);
  if(db && sch.school){
    if(!schoolAdmin()) toast("Saved on this device. Ask your school admin to save it for everyone.");
    else { const { error: e } = await db.from("schools").update({ settings }).eq("id", sch.school.id); toast(e ? "Saved on this device only: " + tcErr(e) : msg); }
  } else toast("Saved on this device ✓");
}
async function upSave(){
  const o = upList()[upS.open]; if(!o) return;
  const d = {}; UP_FIELDS.forEach(([f]) => { const v = ($("#up_" + f) || {}).value || ""; d[f] = ["i", "c", "m"].includes(f) ? upLines(v) : v.trim(); });
  settings.unpack = Object.assign({}, settings.unpack || {}, { [upKey(o)]: d });
  upS.edit = false; render(); await upPush("Saved for your whole school ✓");
}
async function upReset(){
  const o = upList()[upS.open]; if(!o || !confirm("Remove your school’s changes and go back to the original version?")) return;
  const u = Object.assign({}, settings.unpack || {}); delete u[upKey(o)]; settings.unpack = u;
  upS.edit = false; render(); await upPush("Original version restored ✓");
}
function upDocTable(o){
  const d = upData(o); if(!d) return "";
  return `<h2>${esc(o[1])}</h2><p><b>${esc(upS.grade)} (${esc(window.NC_YEARS[upS.grade])}) · ${esc(upS.sub)} · ${esc(o[0])}</b>${o[2] ? `<br>For example: ${esc(o[2])}` : ""}</p>
    <table>${UP_FIELDS.map(([f]) => `<tr><th style="width:24%;text-align:left">${esc(upLabel(f))}</th><td>${upCell(f, d[f])}</td></tr>`).join("")}</table>`;
}
const upTitle = () => `Beyond the Objective - ${upS.grade} ${upS.sub}`;
function upWord(){ const o = upList()[upS.open]; if(o) wordDownload("Beyond the Objective - " + upS.grade + " " + upS.sub + " - " + o[1].slice(0, 40), `<h1>Beyond the Objective</h1>` + upDocTable(o)); }
function upPrint(){ const o = upList()[upS.open]; if(o) printWin("Beyond the Objective", upDocTable(o), "table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9d1de;padding:6px;vertical-align:top}th{background:#eef4ff;color:#14325c}"); }
function upWordAll(){ const body = upList().filter(o => upData(o)).map(o => upDocTable(o)).join(`<br style="page-break-before:always">`); wordDownload(upTitle(), `<h1>${esc(upTitle())}</h1><p>${esc(settings.school || "")} · National Curriculum for England</p>` + body); }

(function(){
  const ref = document.querySelector('.nav[data-view="td"]') || document.querySelector('.nav[data-view="summative"]');
  if(ref){ const b = document.createElement("button"); b.className = "nav"; b.dataset.view = "unpack"; b.textContent = "📦 Beyond the Objective"; ref.after(b);
    b.addEventListener("click", () => { view = "unpack"; error = ""; upS.edit = false; render(); }); }
  const st = document.createElement("style"); st.textContent = `
  .up-intro{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}.up-intro p{line-height:1.55}
  .up-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.up-bar select,.up-bar input{width:auto;min-width:180px;padding:9px 12px;border-radius:12px}.up-bar input{flex:1;min-width:200px}
  .up-chips{display:flex;gap:6px}.up-chip{border:1.5px solid var(--navy);color:var(--navy);background:#fff;border-radius:999px;padding:6px 14px;font-weight:700;font-size:13.5px}.up-chip.on{background:var(--navy);color:#fff}.up-chip.off{border-color:var(--line);color:var(--muted);cursor:default}.up-chip small{font-size:10.5px;font-weight:700;opacity:.8}
  .up-grid{display:grid;grid-template-columns:minmax(260px,360px) 1fr;gap:16px;align-items:start}
  .up-list{display:flex;flex-direction:column;gap:8px;max-height:calc(100vh - 220px);overflow:auto;padding-right:4px}
  .up-item{display:flex;flex-direction:column;gap:3px;text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;width:100%}
  .up-item small{font-size:11.5px;font-weight:700;color:var(--muted)}.up-item b{font-size:13.5px;line-height:1.4;color:var(--ink);font-weight:700}.up-item em{font-style:normal;font-size:11px;font-weight:800;color:#8a5a00;background:#fff4d6;border-radius:99px;padding:1px 8px;align-self:flex-start}
  .up-item:hover{border-color:var(--blue)}.up-item.on{border-color:var(--navy);box-shadow:inset 4px 0 0 var(--sun);background:var(--sky)}
  .up-detail{position:sticky;top:12px}.up-detail h2{font-family:"Fredoka",sans-serif;color:var(--navy);font-size:21px;line-height:1.3;margin:2px 0 4px}
  .up-empty{text-align:center;padding:40px 20px;color:var(--navy)}
  .up-flag{display:inline-block;font-size:12px;font-weight:800;color:#8a5a00;background:#fff4d6;border-radius:99px;padding:3px 10px;margin:4px 0 8px}
  .up-tbl{width:100%;border-collapse:collapse;margin-top:10px;font-size:13.5px}.up-tbl th,.up-tbl td{border:1px solid var(--line);padding:8px 10px;vertical-align:top;text-align:left;line-height:1.45}
  .up-tbl th{width:26%;background:var(--bg);color:var(--navy);font-weight:800}.up-tbl ul{margin:0;padding-left:18px}.up-tbl li{margin:2px 0}
  .up-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}
  .up-f{display:block;margin:0 0 10px}.up-f span{display:block;font-weight:800;font-size:13.5px;color:var(--navy);margin-bottom:4px}.up-f small{font-weight:600;color:var(--muted)}.up-f textarea{width:100%;font-size:13.5px;line-height:1.45}
  @media (max-width:900px){.up-grid{grid-template-columns:1fr}.up-list{max-height:none}.up-detail{position:static}.up-intro{flex-direction:column}}`;
  document.head.appendChild(st);
})();
const _renderUP = render;
render = function(){
  if(view === "unpack"){ _renderUP(); const m = $("#main"); if(m){ m.innerHTML = upView(); document.querySelectorAll(".nav[data-view]").forEach(n => n.classList.toggle("on", n.dataset.view === "unpack")); try{ orgSide(); }catch(e){} } return; }
  _renderUP();
};
