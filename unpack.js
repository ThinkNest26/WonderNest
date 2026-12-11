/* WonderNest: Beyond the Objective
   National Curriculum for England objectives broken down into knowledge, skills,
   vocabulary, "I can" targets, success criteria, evidence and common mistakes.
   Content files (one per grade):
     unpack-<grade>.js  -> window.UNPACK[grade][subject][objective]   (unpacked objective)
     checks-<grade>.js  -> window.UPCHECK[grade][subject][objective] = [[question, answer], ...]
     parents-<grade>.js -> window.UPPARENT[grade][subject][objective] = { home, ar: { o, i: [...], v, home } }
   Schools can edit any unpacked objective; edits are saved in the school's settings (settings.unpack).
   Teacher notes ("What worked") are stored in the Supabase table objective_notes. */

window.UNPACK = window.UNPACK || {};
window.UPCHECK = window.UPCHECK || {};
window.UPPARENT = window.UPPARENT || {};

/* ---------- shared helpers ---------- */
const upS = { tab: "obj", dtab: "unpacked", grade: "KG2", sub: "Maths", strand: "", q: "", open: null, edit: false, showAns: false,
  pSub: "Maths", pFam: "", rb: { grade: "KG2", sub: "", q: "", sel: [], title: "", built: null } };
const UP_SUBS = ["English", "Maths", "Science"];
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
const upYear = g => (window.NC_YEARS || {})[g] || "";
const upPrevGrade = g => { const all = ["Pre-K", "KG1"].concat(upGrades()); const i = all.indexOf(g); return i > 0 ? all[i - 1] : ""; };
const upNextGrade = g => { const all = upGrades(); const i = all.indexOf(g); return i >= 0 && i < all.length - 1 ? all[i + 1] : "Year 7"; };
const upLabelG = (f, g) => f === "sc" ? (settings.conceptLabel || "Specified concepts").replace(/s$/, "") : f === "p" ? `Prior learning (${upPrevGrade(g)})` : f === "n" ? `Leads to (${upNextGrade(g)})` : (UP_FIELDS.find(x => x[0] === f) || [])[1];
const upLabel = f => upLabelG(f, upS.grade);
const upBank = (g, s) => (((window.NC_BANK || {})[g] || {})[s] || []);
const upList = () => upBank(upS.grade, upS.sub);
const upReady = (g, s) => !!(((window.UNPACK || {})[g] || {})[s]);
const upKeyOf = (g, s, t) => g + "|" + s + "|" + t;
const upKey = o => upKeyOf(upS.grade, upS.sub, o[1]);
const upGetSchool = (g, s, t) => ((settings.unpack || {})[upKeyOf(g, s, t)]) || null;
const upGetBase = (g, s, t) => (((window.UNPACK[g] || {})[s] || {})[t]) || null;
const upGet = (g, s, t) => upGetSchool(g, s, t) || upGetBase(g, s, t);
const upSchool = o => upGetSchool(upS.grade, upS.sub, o[1]);
const upBase = o => upGetBase(upS.grade, upS.sub, o[1]);
const upData = o => upGet(upS.grade, upS.sub, o[1]);
const upLines = v => Array.isArray(v) ? v : String(v || "").split("\n").map(x => x.trim()).filter(Boolean);
const upCell = (f, v) => { const L = upLines(v); return ["i", "c", "m"].includes(f) || L.length > 1 ? `<ul>${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : esc(L[0] || ""); };
const upFind = (g, t) => { for(const s of UP_SUBS){ const o = upBank(g, s).find(x => x[1] === t); if(o) return { s, o }; } return null; };
const upGo = (g, s, t) => { const i = upBank(g, s).findIndex(x => x[1] === t); Object.assign(upS, { tab: "obj", dtab: "unpacked", grade: g, sub: s, strand: "", q: "", open: i >= 0 ? i : null, edit: false }); view = "unpack"; upU.open = false; render(); window.scrollTo(0, 0); };
const upTableHTML = (g, d) => `<table>${UP_FIELDS.map(([f]) => `<tr><th style="width:24%;text-align:left">${esc(upLabelG(f, g))}</th><td>${upCell(f, d[f])}</td></tr>`).join("")}</table>`;
const UP_DOC_CSS = "table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9d1de;padding:6px;vertical-align:top}th{background:#eef4ff;color:#14325c}";

/* ---------- page shell ---------- */
function upView(){
  const tabs = [["obj", "Objectives"], ["prog", "Progression"], ["rubric", "SAT rubric builder"]];
  const body = upS.tab === "prog" ? upProgView() : upS.tab === "rubric" ? upRubricView() : upObjView();
  return `<div class="top"><div><div class="crumb">WonderNest › Planning</div><h1>📦 Beyond the Objective</h1></div></div>
  <div class="up-tabs">${tabs.map(([k, l]) => `<button class="${upS.tab === k ? "on" : ""}" onclick="upS.tab='${k}';upS.edit=false;render()">${l}</button>`).join("")}</div>${body}`;
}

/* ---------- objectives tab ---------- */
function upObjView(){
  const list = upList(), strands = [...new Set(list.map(o => o[0]))];
  const q = upS.q.trim().toLowerCase();
  const shown = list.map((o, i) => [o, i]).filter(([o]) => (!upS.strand || o[0] === upS.strand) && (!q || (o[1] + " " + (o[2] || "")).toLowerCase().includes(q)));
  const ready = upReady(upS.grade, upS.sub);
  const gradeSel = `<select onchange="upS.grade=this.value;upS.open=null;upS.edit=false;upS.strand='';render()">${upGrades().map(g => `<option value="${esc(g)}" ${g === upS.grade ? "selected" : ""} ${upReady(g, upS.sub) ? "" : "disabled"}>${esc(g)} (${esc(upYear(g))})${upReady(g, upS.sub) ? "" : " · coming soon"}</option>`).join("")}</select>`;
  const subBtns = UP_SUBS.map(s => upReady(upS.grade, s)
    ? `<button class="up-chip ${s === upS.sub ? "on" : ""}" onclick="upS.sub='${s}';upS.open=null;upS.edit=false;upS.strand='';render()">${s}</button>`
    : `<span class="up-chip off" title="Coming soon">${s} <small>soon</small></span>`).join("");
  const items = shown.map(([o, i]) => `<button class="up-item ${upS.open === i ? "on" : ""}" onclick="upS.open=${i};upS.edit=false;upS.showAns=false;render()">
      <small>${esc(o[0])}</small><b>${esc(o[1])}</b>${upSchool(o) ? `<em>School version</em>` : ""}</button>`).join("") || `<p class="hint" style="padding:12px">No objectives match. Try another strand or search word.</p>`;
  return `<div class="card up-intro"><div>
    <div class="label">National Curriculum for England</div>
    <p><b>Beyond the Objective</b> unpacks each objective into what children need to <b>know</b>, what they need to <b>do</b>, and how they will <b>show</b> it. Choose an objective to see it unpacked, with quick checks, a version for parents and notes from your colleagues.</p></div>
    ${ready ? `<button class="btn small ghost" onclick="upWordAll()">Download all (Word)</button>` : ""}</div>
  <div class="up-bar">${gradeSel}<div class="up-chips">${subBtns}</div>
    <select onchange="upS.strand=this.value;render()"><option value="">All strands</option>${strands.map(s => `<option ${s === upS.strand ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
    <input type="search" placeholder="Search objectives" value="${esc(upS.q)}" oninput="upS.q=this.value;upRefreshList()"></div>
  <div class="up-grid"><div class="up-list" id="upList">${items}</div>
    <div class="up-detail">${upS.open === null || !list[upS.open] ? `<div class="card up-empty"><b>Choose an objective</b><p class="hint">Pick one from the list to see it unpacked.</p></div>` : upDetailShell(list[upS.open])}</div></div>`;
}
function upRefreshList(){ const m = $("#main"), y = window.scrollY; if(m){ const pos = document.activeElement && document.activeElement.type === "search"; m.innerHTML = upView(); if(pos){ const s = m.querySelector('input[type="search"]'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); } window.scrollTo(0, y); } }
function upHead(o){ return `<div class="up-dh"><div><div class="label">${esc(upS.grade)} (${esc(upYear(upS.grade))}) · ${esc(upS.sub)} · ${esc(o[0])}</div><h2>${esc(o[1])}</h2>${o[2] ? `<p class="hint">For example: ${esc(o[2])}</p>` : ""}</div></div>`; }
function upDetailShell(o){
  if(upS.edit) return upEditView(o);
  const nNotes = (upN.list[upKey(o)] || []).length;
  const dt = [["unpacked", "Unpacked"], ["checks", "Quick checks"], ["parents", "For parents"], ["notes", "What worked" + (nNotes ? ` (${nNotes})` : "")]];
  const inner = upS.dtab === "checks" ? upChecksView(o) : upS.dtab === "parents" ? upParentView(o) : upS.dtab === "notes" ? upNotesView(o) : upDetailView(o);
  return `<div class="card">${upHead(o)}<div class="up-dtabs">${dt.map(([k, l]) => `<button class="${upS.dtab === k ? "on" : ""}" onclick="upS.dtab='${k}';upS.showAns=false;render()">${l}</button>`).join("")}</div>${inner}</div>`;
}
function upDetailView(o){
  const d = upData(o);
  if(!d) return `<p class="hint">This objective has not been unpacked yet.</p><button class="btn small" onclick="upS.edit=true;render()">Unpack it yourself</button>`;
  const rows = UP_FIELDS.map(([f]) => `<tr><th>${esc(upLabel(f))}</th><td>${upCell(f, d[f])}</td></tr>`).join("");
  return `${upSchool(o) ? `<div class="up-flag">Your school’s version</div>` : ""}
    <table class="up-tbl">${rows}</table>
    <div class="up-act"><button class="btn small" onclick="upS.edit=true;render()">Edit</button><button class="btn small ghost" onclick="upWord()">Download (Word)</button><button class="btn small ghost" onclick="upPrint()">Print</button></div>`;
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
  return `<h2>${esc(o[1])}</h2><p><b>${esc(upS.grade)} (${esc(upYear(upS.grade))}) · ${esc(upS.sub)} · ${esc(o[0])}</b>${o[2] ? `<br>For example: ${esc(o[2])}` : ""}</p>` + upTableHTML(upS.grade, d);
}
const upTitle = () => `Beyond the Objective - ${upS.grade} ${upS.sub}`;
function upWord(){ const o = upList()[upS.open]; if(o) wordDownload("Beyond the Objective - " + upS.grade + " " + upS.sub + " - " + o[1].slice(0, 40), `<h1>Beyond the Objective</h1>` + upDocTable(o)); }
function upPrint(){ const o = upList()[upS.open]; if(o) printWin("Beyond the Objective", upDocTable(o), UP_DOC_CSS); }
function upWordAll(){ const body = upList().filter(o => upData(o)).map(o => upDocTable(o)).join(`<br style="page-break-before:always">`); wordDownload(upTitle(), `<h1>${esc(upTitle())}</h1><p>${esc(settings.school || "")} · National Curriculum for England</p>` + body); }

/* ---------- quick checks ---------- */
const upChecks = o => ((((window.UPCHECK[upS.grade] || {})[upS.sub]) || {})[o[1]]) || [];
function upChecksView(o){
  const Q = upChecks(o);
  if(!Q.length) return `<p class="hint up-soon">Quick checks for ${esc(upS.grade)} ${esc(upS.sub)} are coming soon.</p>`;
  return `<p class="hint">Short questions to check understanding, written to catch the common mistakes. Use them as exit tickets, hinge questions or mini whiteboard checks.</p>
    <ol class="up-q">${Q.map(([q, a]) => `<li><b>${esc(q)}</b>${upS.showAns ? `<span class="up-a">Answer: ${esc(a)}</span>` : ""}</li>`).join("")}</ol>
    <div class="up-act"><button class="btn small ghost" onclick="upS.showAns=!upS.showAns;render()">${upS.showAns ? "Hide answers" : "Show answers"}</button><button class="btn small ghost" onclick="upChecksPrint()">Print as exit tickets</button></div>`;
}
function upChecksPrint(){
  const o = upList()[upS.open]; if(!o) return; const Q = upChecks(o); if(!Q.length) return;
  const ticket = `<div class="tk"><b>${esc(o[1])}</b><p>Name: ______________________</p><ol>${Q.map(([q]) => `<li>${esc(q)}<div class="ln"></div></li>`).join("")}</ol></div>`;
  printWin("Exit tickets", ticket + ticket + `<div class="pb"></div><h2>Answers</h2><ol>${Q.map(([q, a]) => `<li>${esc(q)}<br><b>${esc(a)}</b></li>`).join("")}</ol>`, ".tk{border:2px dashed #9fb3d9;border-radius:10px;padding:12px 16px;margin-bottom:18px}.tk p{margin:4px 0 8px}.ln{border-bottom:1px solid #9aa;height:26px;margin-bottom:6px}li{margin-bottom:6px}");
}

/* ---------- parent version ---------- */
const upParent = o => ((((window.UPPARENT[upS.grade] || {})[upS.sub]) || {})[o[1]]) || null;
function upParentHTML(o, forDoc){
  const d = upData(o) || {}, P = upParent(o) || {}, ar = P.ar || null;
  const en = `<div class="up-pcol"><h3>What your child is learning</h3><p class="up-pobj">${esc(o[1])}</p>
      <h4>Your child will say…</h4><ul>${upLines(d.i).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h4>Words to use at home</h4><p>${esc(d.v || "")}</p>
      <h4>Try this at home</h4><p>${P.home ? esc(P.home) : `<span class="hint">Coming soon.</span>`}</p></div>`;
  const arc = ar ? `<div class="up-pcol" dir="rtl" lang="ar"><h3>ماذا يتعلم طفلك</h3><p class="up-pobj">${esc(ar.o || "")}</p>
      <h4>سيقول طفلك…</h4><ul>${(ar.i || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h4>كلمات نستخدمها في البيت</h4><p>${esc(ar.v || "")}</p>
      <h4>جرّبوا في البيت</h4><p>${esc(ar.home || "")}</p></div>`
    : forDoc ? "" : `<div class="up-pcol up-soon" dir="rtl" lang="ar"><h3>ماذا يتعلم طفلك</h3><p class="hint">The Arabic version is coming soon.</p></div>`;
  return forDoc ? `<table style="width:100%;border-collapse:collapse"><tr><td style="width:50%;vertical-align:top;border:0;padding-right:12px">${en}</td>${ar ? `<td style="width:50%;vertical-align:top;border:0;padding-left:12px" dir="rtl">${arc}</td>` : ""}</tr></table>` : `<div class="up-pgrid">${en}${arc}</div>`;
}
function upParentView(o){
  return `<p class="hint">A family-friendly version in English and Arabic, ready to share in a newsletter or parent guide.</p>${upParentHTML(o)}
    <div class="up-act"><button class="btn small ghost" onclick="upParentWord()">Download for parents (Word)</button><button class="btn small ghost" onclick="upParentPrint()">Print</button></div>`;
}
function upParentWord(){ const o = upList()[upS.open]; if(o) wordDownload("For parents - " + upS.grade + " " + upS.sub + " - " + o[1].slice(0, 40), `<h1>${esc(settings.school || "")} · ${esc(upS.grade)} ${esc(upS.sub)}</h1>` + upParentHTML(o, true)); }
function upParentPrint(){ const o = upList()[upS.open]; if(o) printWin("For parents", `<h1>${esc(upS.grade)} ${esc(upS.sub)}</h1>` + upParentHTML(o, true), "h3{color:#14325c}h4{color:#2f6fd6;margin:12px 0 4px}"); }

/* ---------- what worked (shared teacher notes) ---------- */
const upN = { list: {}, loading: {}, err: "", off: false };
async function upNotesLoad(key){
  if(!db || !sch.school || upN.loading[key]) return; upN.loading[key] = true;
  const { data, error: e } = await db.from("objective_notes").select("*").eq("school_id", sch.school.id).eq("objective_key", key).order("created_at", { ascending: false });
  upN.loading[key] = false;
  if(e){ upN.off = /does not exist|relation|schema cache/i.test(e.message || ""); upN.err = upN.off ? "" : tcErr(e); upN.list[key] = []; }
  else upN.list[key] = data || [];
  if(view === "unpack") render();
}
function upNotesView(o){
  const key = upKey(o);
  if(!db || !tc.user || !sch.school) return `<p class="hint up-soon">Sign in with your school account to read and share notes with your colleagues.</p>`;
  if(upN.off) return `<p class="hint up-soon">Shared notes are not switched on for your school yet.</p>`;
  if(!(key in upN.list)){ setTimeout(() => upNotesLoad(key), 0); return `<p class="hint">Loading notes…</p>`; }
  const L = upN.list[key];
  return `<p class="hint">Share an activity, resource or tip that worked when you taught this objective. Everyone in your school can see these notes.</p>
    <div class="up-nadd"><textarea id="upNote" rows="3" placeholder="What worked? For example: a game, a book, a question that helped, a common mistake you spotted…"></textarea><button class="btn small" onclick="upNoteAdd()">Share with my school</button></div>
    ${upN.err ? `<p class="hint" style="color:#b3261e">${esc(upN.err)}</p>` : ""}
    ${L.length ? `<div class="up-notes">${L.map(n => `<div class="up-note"><p>${esc(n.note)}</p><small>${esc((n.author_email || "").split("@")[0])} · ${esc(new Date(n.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }))}${(n.author_id === tc.user.id || schoolAdmin()) ? ` · <button class="link" onclick="upNoteDel('${esc(n.id)}')">Delete</button>` : ""}</small></div>`).join("")}</div>`
      : `<p class="hint up-soon">No notes yet. Be the first to share what worked.</p>`}`;
}
async function upNoteAdd(){
  const o = upList()[upS.open], el = $("#upNote"); if(!o || !el) return; const note = el.value.trim(); if(!note) return;
  const key = upKey(o);
  const { error: e } = await db.from("objective_notes").insert({ school_id: sch.school.id, objective_key: key, note, author_id: tc.user.id, author_email: tc.user.email || "" });
  if(e){ upN.err = tcErr(e); return render(); }
  upN.err = ""; delete upN.list[key]; toast("Shared with your school ✓"); upNotesLoad(key);
}
async function upNoteDel(id){
  const o = upList()[upS.open]; if(!o || !confirm("Delete this note?")) return;
  const { error: e } = await db.from("objective_notes").delete().eq("id", id);
  if(e){ upN.err = tcErr(e); return render(); }
  delete upN.list[upKey(o)]; upNotesLoad(upKey(o));
}

/* ---------- progression tab ---------- */
const UP_FAMS = {
  Maths: [["Place value", /place value/i], ["Addition and subtraction", /addition|subtraction(?!.*multiplication)/i], ["Multiplication and division", /multiplication|division/i], ["Fractions, decimals and percentages", /fraction/i], ["Ratio and proportion", /ratio/i], ["Algebra", /algebra/i], ["Measurement", /measurement/i], ["Shape", /properties of shape/i], ["Position and direction", /position/i], ["Statistics", /statistics/i]],
  English: [["Spoken language", /spoken/i], ["Word reading", /word reading/i], ["Reading comprehension", /comprehension/i], ["Grammar and punctuation", /grammar/i], ["Spelling", /spelling/i], ["Handwriting", /handwriting/i], ["Composition", /composition/i]],
  Science: [["Plants", /^plants/i], ["Animals, including humans", /animals/i], ["Living things, habitats and evolution", /living things|evolution/i], ["Materials", /material|rocks|states of matter/i], ["Seasons, Earth and space", /season|earth/i], ["Light", /light/i], ["Sound", /sound/i], ["Forces and magnets", /force/i], ["Electricity", /electric/i], ["Working scientifically", /working/i]]
};
const upFam = (sub, strand) => { const s = strand.replace(/\(.*\)/, ""); for(const [n, re] of UP_FAMS[sub]){ if(sub === "Maths" && n === "Addition and subtraction" && /multiplication/i.test(strand)) continue; if(re.test(s) || re.test(strand)) return n; } return strand; };
function upProgView(){
  const sub = upS.pSub, fams = UP_FAMS[sub].map(f => f[0]);
  if(!fams.includes(upS.pFam)) upS.pFam = fams[0];
  const cols = upGrades().map(g => ({ g, L: upBank(g, sub).filter(o => upFam(sub, o[0]) === upS.pFam) }));
  return `<div class="card up-intro"><div><div class="label">Progression</div>
    <p>See how one area of learning builds from KG2 to Grade 5. Each column is a grade; select an objective to open it unpacked.</p></div>
    <button class="btn small ghost" onclick="upProgWord()">Download (Word)</button></div>
  <div class="up-bar"><div class="up-chips">${UP_SUBS.map(s => `<button class="up-chip ${s === sub ? "on" : ""}" onclick="upS.pSub='${s}';upS.pFam='';render()">${s}</button>`).join("")}</div>
    <div class="up-chips up-wrap">${fams.map(f => `<button class="up-chip sm ${f === upS.pFam ? "on" : ""}" onclick="upS.pFam=${esc(JSON.stringify(f))};render()">${esc(f)}</button>`).join("")}</div></div>
  <div class="up-prog">${cols.map(c => `<div class="up-pc"><div class="up-pch"><b>${esc(c.g)}</b><small>${esc(upYear(c.g))}</small></div>
    ${c.L.length ? c.L.map(o => `<button class="up-pi" onclick="upGo(${esc(JSON.stringify(c.g))},'${sub}',${esc(JSON.stringify(o[1]))})">${esc(o[1])}</button>`).join("") : `<p class="hint" style="padding:6px">Not taught in this grade.</p>`}</div>`).join("")}</div>`;
}
function upProgWord(){
  const sub = upS.pSub, G = upGrades();
  const rows = G.map(g => `<tr><th style="width:16%;text-align:left">${esc(g)}<br><small>${esc(upYear(g))}</small></th><td><ul>${upBank(g, sub).filter(o => upFam(sub, o[0]) === upS.pFam).map(o => { const d = upGet(g, sub, o[1]) || {}; return `<li><b>${esc(o[1])}</b>${upLines(d.i).length ? `<br><i>${esc(upLines(d.i).join(" "))}</i>` : ""}</li>`; }).join("") || "<li>Not taught in this grade.</li>"}</ul></td></tr>`).join("");
  wordDownload(`Progression - ${sub} - ${upS.pFam}`, `<h1>Progression: ${esc(sub)} · ${esc(upS.pFam)}</h1><p>${esc(settings.school || "")} · KG2 to Grade 5 · National Curriculum for England</p><table>${rows}</table>`);
}

/* ---------- SAT rubric builder ---------- */
const upLevels = () => String(settings.rubricLevels || "Beginning, Developing, Achieving, Extending").split(",").map(x => x.trim()).filter(Boolean);
const upLc = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : "";
function upDescriptor(d, li, n){
  const C = upLines(d.c); if(!C.length) return "";
  const r = n > 1 ? li / (n - 1) : 1;
  const lead = ["With a lot of support, ", "With some support, ", "Mostly independently, ", "Independently, ", "Independently and confidently, "][Math.round(r * 4)];
  const k = Math.max(1, Math.round(C.length * (0.34 + 0.66 * Math.min(1, r * 1.5))));
  let t = lead + C.slice(0, k).map(upLc).join("; ") + ".";
  if(li === n - 1 && n > 1 && d.n) t += " Is beginning to show: " + upLc(String(d.n).replace(/^Year 7: /, "")) + ".";
  return t;
}
function upRubricBuild(){
  const R = upS.rb, L = upLevels();
  R.built = R.sel.map(k => { const [g, s, t] = k.split("|"); const d = upGet(g, s, t) || {}; return { k, s, t, cells: L.map((_, i) => upDescriptor(d, i, L.length)) }; });
  render();
}
function upRubricView(){
  const R = upS.rb, L = upLevels(), q = R.q.trim().toLowerCase();
  const subs = R.sub ? [R.sub] : UP_SUBS;
  const pick = subs.map(s => { const items = upBank(R.grade, s).filter(o => !q || o[1].toLowerCase().includes(q));
    return items.length ? `<div class="ob-strand">${s}</div>` + items.map(o => { const k = upKeyOf(R.grade, s, o[1]); return `<label class="up-rbi"><input type="checkbox" ${R.sel.includes(k) ? "checked" : ""} onchange="upRbToggle(${esc(JSON.stringify(k))})"><span>${esc(o[1])}</span></label>`; }).join("") : ""; }).join("");
  const table = R.built && R.built.length ? `<div class="card"><input class="up-rbt" id="upRbTitle" value="${esc(R.title)}" placeholder="SAT title, for example: Our class museum" oninput="upS.rb.title=this.value">
      <p class="hint">Every box can be edited: click into it and change the wording before you download.</p>
      <div class="up-rbwrap"><table class="up-rb" id="upRb"><tr><th>Objective</th>${L.map(l => `<th>${esc(l)}</th>`).join("")}</tr>
      ${R.built.map(r => `<tr><td><b>${esc(r.t)}</b><br><small>${esc(r.s)}</small></td>${r.cells.map(c => `<td contenteditable="true">${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>
      <div class="up-act"><button class="btn small" onclick="upRbWord()">Download rubric (Word)</button><button class="btn small ghost" onclick="upRbPrint()">Print</button></div></div>` : "";
  return `<div class="card up-intro"><div><div class="label">SAT rubric builder</div>
    <p>Choose the objectives your Summative Assessment Task covers. WonderNest writes a rubric from their success criteria using your school’s levels (<b>${esc(L.join(", "))}</b>). You can change the wording before you download it.</p></div></div>
  <div class="up-bar"><select onchange="upS.rb.grade=this.value;upS.rb.sel=[];upS.rb.built=null;render()">${upGrades().map(g => `<option value="${esc(g)}" ${g === R.grade ? "selected" : ""}>${esc(g)} (${esc(upYear(g))})</option>`).join("")}</select>
    <div class="up-chips"><button class="up-chip ${!R.sub ? "on" : ""}" onclick="upS.rb.sub='';render()">All</button>${UP_SUBS.map(s => `<button class="up-chip ${R.sub === s ? "on" : ""}" onclick="upS.rb.sub='${s}';render()">${s}</button>`).join("")}</div>
    <input type="search" placeholder="Search objectives" value="${esc(R.q)}" oninput="upS.rb.q=this.value;upRefreshList()"></div>
  <div class="up-grid"><div class="up-list">${pick}</div>
    <div class="up-detail"><div class="card"><b>${R.sel.length} objective${R.sel.length === 1 ? "" : "s"} chosen</b>
      ${R.sel.length ? `<ul class="up-rbsel">${R.sel.map(k => `<li>${esc(k.split("|")[2])} <button class="link" onclick="upRbToggle(${esc(JSON.stringify(k))})">Remove</button></li>`).join("")}</ul>` : `<p class="hint">Tick objectives on the left.</p>`}
      <div class="up-act"><button class="btn small" ${R.sel.length ? "" : "disabled"} onclick="upRubricBuild()">${R.built ? "Rebuild rubric" : "Build rubric"}</button>${R.sel.length ? `<button class="link" onclick="upS.rb.sel=[];upS.rb.built=null;render()">Clear</button>` : ""}</div></div>
    ${table}</div></div>`;
}
function upRbToggle(k){ const S = upS.rb.sel, i = S.indexOf(k); if(i >= 0) S.splice(i, 1); else S.push(k); render(); }
function upRbHTML(){
  const t = $("#upRb"); if(!t) return ""; const c = t.cloneNode(true); c.removeAttribute("id"); c.querySelectorAll("[contenteditable]").forEach(x => x.removeAttribute("contenteditable"));
  return `<h1>${esc(upS.rb.title || "Summative Assessment Task rubric")}</h1><p>${esc(settings.school || "")} · ${esc(upS.rb.grade)} (${esc(upYear(upS.rb.grade))})</p>` + c.outerHTML;
}
function upRbWord(){ const h = upRbHTML(); if(h) wordDownload("SAT rubric - " + (upS.rb.title || upS.rb.grade), `<style>@page{size:A4 landscape}</style>` + h); }
function upRbPrint(){ const h = upRbHTML(); if(h) printWin("SAT rubric", h, "@page{size:A4 landscape}table{border-collapse:collapse;width:100%;font-size:10pt}td,th{border:1px solid #c9d1de;padding:6px;vertical-align:top}th{background:#14325c;color:#fff}"); }

/* ---------- unit builder link ---------- */
const upU = { open: false, sub: "" };
const upUnitObjs = sub => { const g = unit.grade, s = typeof obSubj === "function" ? obSubj(sub) : ""; if(!s) return []; const chosen = typeof obUnitChosen === "function" ? obUnitChosen(sub) : [];
  return upBank(g, s).filter(o => chosen.includes(o[1])).map(o => ({ g, s, o, d: upGet(g, s, o[1]) })); };
function upUnitModal(){
  const L = upUnitObjs(upU.sub);
  return `<div class="modal-bg" onclick="if(event.target===this){upU.open=false;render()}"><div class="modal np-modal">
    <div class="np-h"><div><h2>📦 Beyond the Objective</h2><p class="hint">${esc(upU.sub)} objectives chosen for this unit · ${esc(unit.grade || "")}</p></div><button class="pg-x" onclick="upU.open=false;render()" title="Close">✕</button></div>
    ${L.length ? L.map(x => `<details class="up-ud"><summary><b>${esc(x.o[1])}</b></summary>${x.d ? `<div class="up-udb"><table class="up-tbl">${UP_FIELDS.map(([f]) => `<tr><th>${esc(upLabelG(f, x.g))}</th><td>${upCell(f, x.d[f])}</td></tr>`).join("")}</table>
      <button class="link" onclick="upGo(${esc(JSON.stringify(x.g))},'${x.s}',${esc(JSON.stringify(x.o[1]))})">Open in Beyond the Objective →</button></div>` : `<p class="hint">Not unpacked yet.</p>`}</details>`).join("")
      : `<p class="hint">Choose National Curriculum objectives for this subject first, using “Choose objectives”.</p>`}
    ${L.length ? `<div class="up-act"><button class="btn small" onclick="upUnitWord()">Download for planning (Word)</button><button class="btn small ghost" onclick="upUnitRubric()">Build a SAT rubric from these</button></div>` : ""}</div></div>`;
}
function upUnitWord(){ const L = upUnitObjs(upU.sub).filter(x => x.d); wordDownload(`Beyond the Objective - ${(themeOf(unit.theme) || {}).name || "unit"} - ${upU.sub}`, `<h1>${esc(upU.sub)} objectives for this unit</h1><p>${esc(unit.grade || "")} · ${esc(unit.centralIdea || "")}</p>` + L.map(x => `<h2>${esc(x.o[1])}</h2>` + upTableHTML(x.g, x.d)).join(`<br style="page-break-before:always">`)); }
function upUnitRubric(){ const L = upUnitObjs(upU.sub); Object.assign(upS.rb, { grade: unit.grade, sub: "", q: "", sel: L.map(x => upKeyOf(x.g, x.s, x.o[1])), title: unit.centralIdea || "", built: null }); upS.tab = "rubric"; upU.open = false; view = "unpack"; upRubricBuild(); window.scrollTo(0, 0); }
if(typeof stepSubjects === "function"){
  const _stepSubjUP = stepSubjects;
  stepSubjects = function(){
    let h = _stepSubjUP();
    (unit.subjects || []).forEach(x => { if(typeof obSubj !== "function" || !obSubj(x.subject) || !upReady(unit.grade, obSubj(x.subject))) return;
      const a = `<button class="link" onclick="obOpen(${esc(JSON.stringify(x.subject))},'unit')">📋 Choose objectives</button>`;
      const n = upUnitObjs(x.subject).length;
      h = h.replace(a, a + `<button class="link" onclick="upU.open=true;upU.sub=${esc(JSON.stringify(x.subject))};render()">📦 Beyond the Objective${n ? ` (${n})` : ""}</button>`); });
    return h;
  };
}

/* ---------- sidebar, styles, render ---------- */
(function(){
  const ref = document.querySelector('.nav[data-view="td"]') || document.querySelector('.nav[data-view="summative"]');
  if(ref){ const b = document.createElement("button"); b.className = "nav"; b.dataset.view = "unpack"; b.textContent = "📦 Beyond the Objective"; ref.after(b);
    b.addEventListener("click", () => { view = "unpack"; error = ""; upS.edit = false; render(); }); }
  const st = document.createElement("style"); st.textContent = `
  .up-tabs{display:flex;gap:4px;background:#eef3fb;border-radius:14px;padding:4px;margin:0 0 14px;width:fit-content;flex-wrap:wrap}.up-tabs button{border:0;background:none;border-radius:11px;padding:8px 16px;font-weight:800;font-size:14px;color:var(--navy)}.up-tabs button.on{background:#fff;box-shadow:0 1px 5px rgba(20,50,92,.12)}
  .up-dtabs{display:flex;gap:6px;flex-wrap:wrap;border-bottom:1.5px solid var(--line);margin:10px 0 12px}.up-dtabs button{border:0;background:none;padding:8px 10px;font-weight:800;font-size:13.5px;color:var(--muted);border-bottom:3px solid transparent;margin-bottom:-1.5px}.up-dtabs button.on{color:var(--navy);border-bottom-color:var(--sun)}
  .up-intro{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}.up-intro p{line-height:1.55}
  .up-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.up-bar select,.up-bar input{width:auto;min-width:180px;padding:9px 12px;border-radius:12px}.up-bar input{flex:1;min-width:200px}
  .up-chips{display:flex;gap:6px}.up-chips.up-wrap{flex-wrap:wrap}.up-chip{border:1.5px solid var(--navy);color:var(--navy);background:#fff;border-radius:999px;padding:6px 14px;font-weight:700;font-size:13.5px}.up-chip.sm{padding:4px 11px;font-size:12.5px}.up-chip.on{background:var(--navy);color:#fff}.up-chip.off{border-color:var(--line);color:var(--muted);cursor:default}.up-chip small{font-size:10.5px;font-weight:700;opacity:.8}
  .up-grid{display:grid;grid-template-columns:minmax(260px,360px) 1fr;gap:16px;align-items:start}
  .up-list{display:flex;flex-direction:column;gap:8px;max-height:calc(100vh - 220px);overflow:auto;padding-right:4px}
  .up-item{display:flex;flex-direction:column;gap:3px;text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;width:100%}
  .up-item small{font-size:11.5px;font-weight:700;color:var(--muted)}.up-item b{font-size:13.5px;line-height:1.4;color:var(--ink);font-weight:700}.up-item em{font-style:normal;font-size:11px;font-weight:800;color:#8a5a00;background:#fff4d6;border-radius:99px;padding:1px 8px;align-self:flex-start}
  .up-item:hover{border-color:var(--blue)}.up-item.on{border-color:var(--navy);box-shadow:inset 4px 0 0 var(--sun);background:var(--sky)}
  .up-detail{position:sticky;top:12px}.up-detail h2{font-family:"Fredoka",sans-serif;color:var(--navy);font-size:21px;line-height:1.3;margin:2px 0 4px}
  .up-empty{text-align:center;padding:40px 20px;color:var(--navy)}.up-soon{background:var(--bg);border-radius:12px;padding:14px;text-align:center}
  .up-flag{display:inline-block;font-size:12px;font-weight:800;color:#8a5a00;background:#fff4d6;border-radius:99px;padding:3px 10px;margin:4px 0 8px}
  .up-tbl{width:100%;border-collapse:collapse;margin-top:10px;font-size:13.5px}.up-tbl th,.up-tbl td{border:1px solid var(--line);padding:8px 10px;vertical-align:top;text-align:left;line-height:1.45}
  .up-tbl th{width:26%;background:var(--bg);color:var(--navy);font-weight:800}.up-tbl ul{margin:0;padding-left:18px}.up-tbl li{margin:2px 0}
  .up-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}
  .up-f{display:block;margin:0 0 10px}.up-f span{display:block;font-weight:800;font-size:13.5px;color:var(--navy);margin-bottom:4px}.up-f small{font-weight:600;color:var(--muted)}.up-f textarea{width:100%;font-size:13.5px;line-height:1.45}
  .up-q{padding-left:22px;margin:8px 0}.up-q li{margin:0 0 10px;line-height:1.5}.up-q b{color:var(--ink)}.up-a{display:block;color:#1d6b3a;font-weight:700;margin-top:2px}
  .up-pgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:8px}.up-pcol{background:var(--bg);border-radius:14px;padding:14px 16px}.up-pcol h3{font-family:"Fredoka",sans-serif;color:var(--navy);margin:0 0 4px}.up-pcol h4{color:var(--blue);margin:12px 0 4px;font-size:14px}.up-pcol ul{margin:0;padding-inline-start:20px}.up-pobj{font-weight:700}
  .up-nadd{display:flex;flex-direction:column;gap:8px;margin:8px 0 12px}.up-nadd textarea{width:100%}.up-nadd .btn{align-self:flex-start}.up-notes{display:flex;flex-direction:column;gap:8px}.up-note{border:1.5px solid var(--line);border-radius:12px;padding:10px 12px}.up-note p{margin:0 0 4px;white-space:pre-wrap;line-height:1.5}.up-note small{color:var(--muted)}
  .up-prog{display:grid;grid-template-columns:repeat(6,minmax(180px,1fr));gap:10px;overflow-x:auto;padding-bottom:6px}.up-pc{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px}.up-pch{display:flex;justify-content:space-between;align-items:baseline;padding:4px 6px 6px;border-bottom:3px solid var(--sun)}.up-pch b{color:var(--navy)}.up-pch small{color:var(--muted);font-weight:700}
  .up-pi{text-align:left;background:var(--bg);border:0;border-radius:10px;padding:8px 9px;font-size:12.5px;line-height:1.4;color:var(--ink)}.up-pi:hover{background:var(--sky)}
  .up-rbi{display:flex;gap:8px;align-items:flex-start;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:8px 10px;font-size:13px;line-height:1.4}.up-rbi input{margin-top:3px}
  .up-rbsel{padding-left:18px;font-size:13px}.up-rbsel li{margin:3px 0}.up-rbt{width:100%;font-weight:800;font-size:16px;margin-bottom:6px}
  .up-rbwrap{overflow-x:auto}.up-rb{border-collapse:collapse;width:100%;min-width:640px;font-size:12.5px}.up-rb th,.up-rb td{border:1px solid var(--line);padding:7px;vertical-align:top;text-align:left;line-height:1.4}.up-rb th{background:var(--navy);color:#fff}.up-rb td[contenteditable]:focus{outline:2px solid var(--sun);background:#fffdf3}
  .up-ud{border:1.5px solid var(--line);border-radius:12px;padding:8px 12px;margin:8px 0}.up-ud summary{cursor:pointer;color:var(--navy)}.up-udb{margin-top:6px}.up-udb .link{margin-top:8px;display:inline-block}
  @media (max-width:900px){.up-grid,.up-pgrid{grid-template-columns:1fr}.up-list{max-height:none}.up-detail{position:static}.up-intro{flex-direction:column}}`;
  document.head.appendChild(st);
})();
const _renderUP = render;
render = function(){
  if(view === "unpack"){ _renderUP(); const m = $("#main"); if(m){ m.innerHTML = upView(); document.querySelectorAll(".nav[data-view]").forEach(n => n.classList.toggle("on", n.dataset.view === "unpack")); try{ orgSide(); }catch(e){} } return; }
  _renderUP();
  if(upU.open){ const m = $("#main"); if(m) m.insertAdjacentHTML("beforeend", upUnitModal()); }
};
