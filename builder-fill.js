/* WonderNest unit builder: every section can be suggested for you AND written or edited by the teacher.
   Loaded after app.html's main script. Overrides steps 3–5 sections that were suggest-only or type-only. */
(function(){
  const LP = LEARNER_PROFILE;
  const aTxt = v => String(v || "").split("\n").map(s => s.trim()).filter(Boolean);

  /* ---------- shared: apply an "inquiry" suggestion to parts of the unit, keeping the teacher's lines ---------- */
  async function suggestParts(parts, msg){
    if(!(unit.centralIdea||"").trim()){ error = "Please choose or write a central idea first."; return render(); }
    const lines = ownLineTexts();
    error = ""; loading(true, msg);
    try{
      const d = await ai("inquiry", unit, {description: ((unit.description||"").trim() ? unit.description.trim() + "\n" : "") +
        (lines.length ? "The team's lines of inquiry are: " + lines.map((t,i) => (i+1) + ". " + t).join(" ") + ". Base every suggestion on this central idea and these lines." : "")});
      if(parts.includes("related")) unit.relatedConcepts = [...new Set([...(unit.relatedConcepts||[]), ...(d.relatedConcepts||[])])];
      if(parts.includes("atl")){
        unit.atl = unit.atl || []; unit.atlWhy = unit.atlWhy || {};
        (d.atl || []).forEach(a => {
          const cat = Object.keys(ATL).find(c => c.toLowerCase() === String(a.category||"").toLowerCase());
          const skill = cat && ATL[cat].find(x => x.toLowerCase() === String(a.skill||"").toLowerCase());
          if(skill){ const k = cat + " · " + skill; if(!unit.atl.includes(k)) unit.atl.push(k); if(!unit.atlWhy[k]) unit.atlWhy[k] = a.why || ""; }
        });
      }
      if(parts.includes("lp")) (d.learnerProfile||[]).forEach(l => { const x = LP.find(y => y.toLowerCase() === String(l).toLowerCase()); if(x && !unit.learnerProfile.includes(x)) unit.learnerProfile.push(x); });
      if(parts.includes("concepts")) (d.keyConcepts||[]).forEach(k => { const x = KEY_CONCEPTS.find(y => y.toLowerCase() === String(k).toLowerCase()); if(x && !unit.keyConcepts.includes(x)) unit.keyConcepts.push(x); });
      if(parts.includes("sdgs")){
        unit.sdgs = unit.sdgs || []; unit.sdgWhy = unit.sdgWhy || {};
        (d.sdgs || []).forEach(x => { const n = Number(x.number); if(n>=1 && n<=17 && !unit.sdgs.includes(n)){ unit.sdgs.push(n); unit.sdgWhy[n] = x.why || ""; } });
      }
      saveCurrent();
    }catch(e){ error = e.message || "Something went wrong. Please try again."; }
    finally{ loading(false); render(); }
  }
  window.bfSuggest3 = () => suggestParts(["concepts","related","atl","lp"], "Matching concepts and skills to your lines…");
  window.bfSuggestSdg = () => suggestParts(["sdgs"], "Matching goals to your unit…");

  /* ---------- step 3: suggest button for concepts/skills + teacher-written ATL reasons ---------- */
  const _s3 = step3;
  step3 = function(){
    let h = _s3();
    const bar = `<div class="actions" style="margin:0 0 10px"><span class="hint">Choose below, or let WonderNest suggest them from your central idea and lines. Your choices are kept.</span><button class="btn small ghost" onclick="bfSuggest3()">Suggest concepts and skills</button></div>`;
    h = h.replace(`<div class="label">${esc(settings.conceptLabel || "Specified concepts")}</div>`, m => bar + m);
    /* ATL reason: editable by the teacher */
    h = h.replace(/<div class="why">💡 <b>([^<]*):<\/b> [^<]*<\/div>/g, "");
    h = h.replace(/(<div class="label" style="margin-top:6px">Learner profile<\/div>)/, () => `${unit.atl.length ? `<div class="label" style="margin-top:8px">Why these ATL skills? (optional)</div>${unit.atl.map(a=>`<div class="bfrow"><b>${esc(a.split(" · ")[1])}</b><input type="text" value="${esc((unit.atlWhy||{})[a]||"")}" placeholder="How children will use this skill in the unit" oninput="unit.atlWhy=unit.atlWhy||{};unit.atlWhy['${a}']=this.value;saveCurrent()"></div>`).join("")}` : ""}<div class="label" style="margin-top:6px">Learner profile</div>`);
    return h;
  };

  /* ---------- step 3: conceptual questions, written by the team or suggested ---------- */
  const _cq = conceptQCard;
  conceptQCard = function(){
    const base = _cq();
    unit.conceptQuestions = unit.conceptQuestions || [];
    const L = (unit.lines||[]).filter(l => (l.text||"").trim());
    const KIND = [["factual","Factual"],["conceptual","Conceptual"],["debatable","Debatable"]];
    const edit = L.length ? L.map((l,i) => { const q = unit.conceptQuestions[i] || {};
      return `<div class="cqline"><b>Line ${i+1} · ${esc(l.concept||"")}</b> <span class="hint">${esc(l.text)}</span>
        <div class="bfq">${KIND.map(([k,lab]) => `<div><label>${lab} (one per line)</label><textarea rows="3" oninput="bfCq(${i},'${k}',this.value)" placeholder="${k==="factual"?"What is…?":k==="conceptual"?"How… / Why…?":"Should…? To what extent…?"}">${esc((q[k]||[]).join("\n"))}</textarea></div>`).join("")}</div></div>`; }).join("")
      : `<p class="hint">Add your lines of inquiry first, then write or suggest questions for each line.</p>`;
    /* replace the read-only list with editable boxes */
    return base.replace(/<div class="cqline">[\s\S]*?(?=<div class="label" style="margin-top:10px">Add related concepts)/, "")
      .replace(`<button class="btn small ghost" onclick="cqMake()">Write questions</button></div>`, `<button class="btn small ghost" onclick="cqMake()">Suggest questions</button></div>${edit}`)
      .replace("Teacher questions that move children from facts to the big idea.", "Teacher questions that move children from facts to the big idea. Write your own, or let WonderNest suggest them and edit.");
  };
  window.bfCq = (i, k, v) => {
    const L = (unit.lines||[]).filter(l => (l.text||"").trim());
    unit.conceptQuestions = unit.conceptQuestions || [];
    const q = unit.conceptQuestions[i] = unit.conceptQuestions[i] || {};
    q.concept = (L[i]||{}).concept || q.concept || ""; q[k] = aTxt(v); saveCurrent();
  };
  /* suggesting questions fills empty boxes only, so the team's own questions stay */
  const _cqMake = cqMake;
  cqMake = async function(){
    const before = JSON.parse(JSON.stringify(unit.conceptQuestions || []));
    await _cqMake();
    const after = unit.conceptQuestions || [];
    unit.conceptQuestions = after.map((q,i) => { const b = before[i] || {}; const o = Object.assign({}, q);
      ["factual","conceptual","debatable"].forEach(k => { if((b[k]||[]).length) o[k] = b[k]; }); return o; });
    before.forEach((b,i) => { if(!unit.conceptQuestions[i]) unit.conceptQuestions[i] = b; });
    saveCurrent(); render();
  };

  /* ---------- step 4: SDGs, suggest at any time, editable connection ---------- */
  step4 = function(){
    const chosen = SDGS.filter(s => unit.sdgs.includes(s[0]));
    return `<div class="card">
      <div class="actions" style="margin-top:0"><div class="label" style="margin:0">Tap the goals this unit connects to</div><button class="btn small ghost" onclick="bfSuggestSdg()">Suggest goals</button></div>
      <div class="sdgs">${SDGS.map(([n,name,col])=>`<button class="sdg ${unit.sdgs.includes(n)?"on":""}" style="background:${col}" onclick="toggle(unit.sdgs,${n});saveCurrent();render()"><b>${n}</b>${name}</button>`).join("")}</div>
    </div>
    ${chosen.length ? `<div class="card"><div class="label">How this unit connects (edit or write your own)</div>${chosen.map(([n,name,col])=>`<div class="sdg-why"><span style="background:${col}">${n}</span><div style="flex:1"><b>${name}</b><textarea rows="2" style="margin-top:4px" placeholder="How does this unit connect to this goal?" oninput="unit.sdgWhy=unit.sdgWhy||{};unit.sdgWhy[${n}]=this.value;saveCurrent()">${esc((unit.sdgWhy||{})[n] || "")}</textarea></div></div>`).join("")}</div>` : ""}
    <div class="actions"><span class="hint">Tap goals to add or remove them, or click Suggest goals. Suggestions never remove the goals you chose.</span><button class="btn" onclick="bfGo5()">Next: stories & routines →</button></div>`;
  };
  /* moving on only suggests resources the first time, so nothing the team kept is wiped */
  window.bfGo5 = () => {
    const has = (unit.books||[]).length || (unit.routines||[]).length || (unit.provocations||[]).length || unit.story || unit.spark;
    if(has) goStep(5); else suggestResources();
  };

  /* ---------- step 5: suggest again keeps the team's own items ---------- */
  suggestResources = function(){
    const own = k => (unit[k]||[]).filter(x => x && x.own);
    const keepStory = unit.story && unit.story.own ? unit.story : null, keepSpark = unit.sparkOwn ? unit.spark : "";
    run("resources", "Finding stories and routines…", d => {
      unit.books = own("books").concat(d.books || []);
      unit.routines = own("routines").concat(d.routines || []);
      unit.provocations = own("provocations").concat(d.provocations || []);
      unit.story = keepStory || d.story || null; unit.spark = keepSpark || d.spark || "";
      unit.step = 5;
    });
  };

  /* ---------- step 5: add, edit and remove books, routines, provocations and the story ---------- */
  window.bfE = null; /* {kind, i, f:{}} */
  const FORM = {
    books: [["title","Title"],["author","Author"],["why","Why this book? (optional)"],["line","Line of inquiry (optional)"]],
    routines: [["name","Routine name"],["when","When to use it"],["how","How it works","ta"]],
    provocations: [["title","Title"],["text","What children will see or do","ta"]],
    story: [["title","Story title"],["text","Story","ta"],["spark","Story spark for children (optional)"]]
  };
  const LABEL = {books:"book", routines:"thinking routine", provocations:"provocation", story:"story"};
  window.bfOpen = (kind, i) => {
    let f = {};
    if(kind === "story") f = {title:(unit.story||{}).title||"", text:(unit.story||{}).text||"", spark:unit.spark||""};
    else if(i >= 0) f = Object.assign({}, unit[kind][i]);
    bfE = {kind, i, f}; render();
  };
  window.bfSave = () => {
    const {kind, i, f} = bfE;
    if(kind === "story"){
      if(!(f.title||"").trim() && !(f.text||"").trim() && !(f.spark||"").trim()){ unit.story = null; unit.spark = ""; }
      else { unit.story = (f.title||f.text) ? Object.assign({}, unit.story||{}, {title:f.title, text:f.text, own:true}) : null; unit.spark = f.spark||""; unit.sparkOwn = !!(f.spark||"").trim(); }
      s5Tab = "story";
    } else {
      const req = FORM[kind][0][0];
      if(!(f[req]||"").trim()) return toast("Please add the " + FORM[kind][0][1].toLowerCase());
      unit[kind] = unit[kind] || [];
      const item = Object.assign({}, f, {own:true});
      if(kind === "books" && i >= 0 && (unit.books[i].title !== f.title || unit.books[i].author !== f.author)){ delete item.ol; delete item.olChecked; }
      if(i >= 0) unit[kind][i] = item; else unit[kind].push(item);
      s5Tab = kind === "provocations" ? "prov" : kind;
    }
    bfE = null; saveCurrent(); render();
  };
  window.bfDel = (kind, i) => { if(!confirm("Remove this " + LABEL[kind] + "?")) return; unit[kind].splice(i,1); saveCurrent(); render(); };
  window.bfSet = (k, v) => { bfE.f[k] = v; };
  function formHTML(){
    if(!bfE) return "";
    const {kind, i, f} = bfE;
    return `<div class="modal-bg" onclick="if(event.target===this){bfE=null;render()}"><div class="np-modal" style="max-width:560px">
      <h3 style="margin-top:0">${i >= 0 || kind === "story" ? "Edit" : "Add your own"} ${LABEL[kind]}</h3>
      ${FORM[kind].map(([k,lab,t]) => `<label>${lab}</label>${t==="ta" ? `<textarea rows="${kind==="story"&&k==="text"?8:4}" oninput="bfSet('${k}',this.value)">${esc(f[k]||"")}</textarea>` : `<input type="text" value="${esc(f[k]||"")}" oninput="bfSet('${k}',this.value)">`}`).join("")}
      <div class="actions"><button class="link" onclick="bfE=null;render()">Cancel</button><button class="btn" onclick="bfSave()">Save</button></div></div></div>`;
  }
  const tools = (kind, i) => `<div class="bftools"><button class="link" onclick="bfOpen('${kind}',${i})">Edit</button><button class="link danger" onclick="bfDel('${kind}',${i})">Remove</button></div>`;
  const _s5 = step5;
  step5 = function(){
    const B = unit.books || [], R = unit.routines || [], P = unit.provocations || [];
    /* always show a Story tab so the team can write one */
    const noStory = !(unit.story || unit.spark);
    if(noStory) unit.spark = "\u200b";
    let h = _s5();
    if(noStory){ unit.spark = ""; h = h.replace(/<div class="spark">✍️ Story spark for children: \u200b<\/div>/, `<p class="hint">No story yet.</p>`); }
    /* edit and remove on every card */
    let bi = 0; h = h.replace(/<div class="s5-card">/g, () => `<div class="s5-card">${tools("books", bi++)}`);
    let ri = 0; h = h.replace(/<div class="routine" /g, () => `<div class="routine" data-i="${ri++}" `).replace(/(<div class="routine" data-i="(\d+)"[^>]*>)/g, (m,a,n) => a + tools("routines", +n));
    let pi = 0; h = h.replace(/<div class="prov">/g, () => `<div class="prov">${tools("provocations", pi++)}`);
    const add = {books:["books","＋ Add my own book"], routines:["routines","＋ Add my own routine"], prov:["provocations","＋ Add my own provocation"]}[s5Tab];
    const empty = {books:"No books yet. Add your own, or click Suggest.", routines:"No routines yet. Add your own, or click Suggest.", prov:"No provocations yet. Add your own, or click Suggest."};
    h = h.replace("No books yet. Click ↻ Suggest again.", empty.books).replace("No routines yet.", empty.routines).replace("No provocations yet.", empty.prov);
    const addBar = add ? `<div class="actions" style="margin:8px 0 0"><button class="btn small ghost" onclick="bfOpen('${add[0]}',-1)">${add[1]}</button><span class="hint">Items you add or edit stay when you click Suggest again.</span></div>`
      : `<div class="actions" style="margin:8px 0 0"><button class="btn small ghost" onclick="bfOpen('story',-1)">${unit.story||unit.spark ? "Edit the story" : "＋ Write our own story"}</button><span class="hint">Write your own story, or click Suggest to get one.</span></div>`;
    h = h.replace(`onclick="suggestResources()">↻ Suggest again</button></div>`, `onclick="suggestResources()">${B.length||R.length||P.length ? "↻ Suggest again" : "Suggest"}</button></div>` + addBar.replace('margin:8px 0 0','margin:0 0 12px'));
    return h + formHTML();
  };

  const st = document.createElement("style");
  st.textContent = `.bfrow{display:flex;gap:8px;align-items:center;margin:4px 0}.bfrow b{min-width:150px;font-size:13px}.bfrow input{flex:1}
    .bfq{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.bfq label{font-size:12px}.bfq textarea{width:100%}
    .bftools{display:flex;gap:12px;justify-content:flex-end;font-size:12px;margin-bottom:4px}
    @media(max-width:800px){.bfq{grid-template-columns:1fr}}`;
  document.head.appendChild(st);
})();
