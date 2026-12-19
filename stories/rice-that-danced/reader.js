/* The Rice That Danced: read-along storybook for WonderNest (December 2026)
   Pages turn with Next / arrow keys. "Read aloud" uses the device's own voices and turns pages by itself.
   At the end of each chapter: a question (Questions mode) or the facilitator's activity, then the question (Workshop mode). */
(function(){
  const $=id=>document.getElementById(id);
  const stage=$('stage'), bookEl=$('rbook');
  const escH=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const store={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
  const Q=new URLSearchParams(location.search);
  if(Q.get('embed')==='1')document.body.classList.add('embed');
  let story, pages, idx=0, mode='questions', asking=false, reading=false, token=0; const done=new Set();
  const SESSION=(()=>{try{let s=sessionStorage.getItem('wn_vote_session_rice');if(!s){s=Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');sessionStorage.setItem('wn_vote_session_rice',s)}return s}catch(e){return 'R'+Date.now().toString(36).toUpperCase()}})();
  const qrSVG=txt=>{try{const q=qrcode(0,'M');q.addData(txt);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return ''}};

  /* ---------- pages ---------- */
  function render(dir){
    const p=pages[idx], n=pages.length;
    bookEl.className='rbook'+(['visual','unit','cover'].includes(p.type)?' full':'')+(dir<0?' back':'');
    let h='';
    if(p.type==='cover'){
      h=`<div class="rcover" style="background-image:url('${p.img}')"><div class="ct"><h1>${escH(p.title)}</h1><p>${escH(p.sub)}</p><button class="go" type="button">Open the book</button></div></div>`;
    }else if(p.type==='chapter'){
      h=`<div class="lp copen"><div class="kick">${escH(p.kicker)}</div><h2>${escH(p.title)}</h2>${p.focus?`<div class="focus">Focus: ${escH(p.focus)}</div>`:''}${p.ch<7?`<img src="${p.img}" alt="Unit tracker for Week ${p.ch}">`:''}</div>
         <div class="rp">${p.ch===7?`<img src="${p.img}" alt="Ms Rania’s notebook" style="width:100%;border-radius:6px">`:`<img src="${sceneFor(p.ch)}" alt="" style="width:100%;border-radius:6px">`}<span class="pg">${idx+1}</span></div>`;
    }else if(p.type==='text'||p.type==='bts'){
      const img=p.type==='bts'?sceneFor(p.ch):p.img;
      h=`<div class="lp"><img class="scene" src="${img}" alt=""></div><div class="rp">${p.html}<span class="pg">${idx+1}</span></div>`;
    }else if(p.type==='visual'){
      h=`<div class="vfull"><h3>${escH(p.title)}</h3><div class="vimg"><img src="${p.img}" alt="${escH(p.title)}" title="Click to enlarge"></div></div>`;
    }else if(p.type==='unit'){
      h=`<div class="ufull">${p.html}</div>`;
    }
    bookEl.innerHTML=h;
    void bookEl.offsetWidth; if(dir)bookEl.classList.add('turn');
    const go=bookEl.querySelector('.go'); if(go)go.onclick=()=>next();
    const vi=bookEl.querySelector('.vimg img'); if(vi)vi.onclick=()=>zoom(vi.src,vi.alt);
    $('pageNo').textContent=(idx+1)+' / '+n;
    $('fill').style.width=(100*idx/(n-1))+'%';
    const b=$('bar'); b.setAttribute('aria-valuemax',n); b.setAttribute('aria-valuenow',idx+1); b.setAttribute('aria-valuetext','Page '+(idx+1)+' of '+n);
    const c=p.ch; $('chapterSelect').value=String(c===0?0:c);
    $('prevBtn').disabled=idx===0; $('nextBtn').disabled=idx===n-1;
    if(dir&&window.innerWidth<=760){const r=stage.getBoundingClientRect();if(r.top<0)stage.scrollIntoView({block:'start'})}
    if(reading)speakPage();
    sendHeight();
  }
  const sceneFor=c=>{const t=pages.find(x=>x.ch===c&&x.type==='text');return t?t.img:pages[0].img};
  function zoom(src,alt){const z=document.createElement('div');z.className='zoombox';z.innerHTML=`<img src="${src}" alt="${escH(alt)}">`;z.onclick=()=>z.remove();document.body.appendChild(z)}
  function go(i,dir){idx=Math.max(0,Math.min(pages.length-1,i));stopSpeech(false);render(dir)}
  function next(){
    if(asking)return;
    const p=pages[idx];
    if(p.endOf&&!done.has(p.endOf)&&mode!=='off'){return runStop(p.endOf,()=>{done.add(p.endOf);if(idx<pages.length-1)go(idx+1,1)})}
    if(idx<pages.length-1)go(idx+1,1); else setReading(false);
  }
  function prev(){if(!asking&&idx>0)go(idx-1,-1)}

  /* ---------- stops ---------- */
  function runStop(n,after){
    const chObj=story.chapters.find(c=>c.n===n); if(!chObj)return after();
    const steps=mode==='workshop'?chObj.workshop:[{type:'question',k:0}];
    asking=true; stopSpeech(false); let j=0;
    const nx=()=>{if(j<steps.length){const s=steps[j++];const more=j<steps.length;s.type==='question'?ask(chObj,s.k,nx,more):activity(s,nx,more)}else{asking=false;after()}};
    nx();
  }
  function ask(chObj,k,next,more){
    const q=chObj.questions[k];
    const qKey='wn_story_rice_'+chObj.n+'_q'+k;
    const url=new URL('vote.html?s='+SESSION+'&ch='+chObj.n+'&q='+k,location.href).href;
    const box=document.createElement('div'); box.className='qbox';
    box.innerHTML=`<div class="qcard" role="dialog" aria-modal="true" aria-labelledby="qh">
      <div class="qtop"><div><div class="qtag">Pause and think · Chapter ${chObj.n}</div>
      <h2 id="qh">${escH(q.title)}</h2>
      <p class="qq">${escH(q.q)}</p></div>
      ${window.WN_VOTE?`<div class="vpanel"><div class="vqr">${qrSVG(url)}</div><div class="vhint">Scan to vote<br><span class="vcount">No votes yet</span></div></div>`:''}</div>
      <div class="qopts">${q.options.map((o,i)=>`<button class="qopt" data-i="${i}"><span class="ql">${'ABCD'[i]}</span><span class="qt">${escH(o)}</span><span class="vbar" hidden><i></i><em></em></span></button>`).join('')}</div>
      <div class="qfb" hidden></div>
      <div class="qref" hidden><div class="qrh">Reflect</div><p>${escH(q.reflect)}</p>
        <textarea rows="3" placeholder="Your thoughts (saved on this device only)">${escH(store.get(qKey))}</textarea></div>
      <div class="qact"><button class="qskip">Skip question</button><button class="qgo">${more?'Next: the activity':'Continue the story'}</button></div></div>`;
    stage.appendChild(box);
    const fb=box.querySelector('.qfb'), ref=box.querySelector('.qref'), gob=box.querySelector('.qgo');
    box.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.i, ok=i===q.correct;
      box.querySelectorAll('.qopt').forEach(x=>{x.disabled=true;const j=+x.dataset.i;if(j===q.correct)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
      fb.hidden=false; fb.className='qfb '+(ok?'ok':'no');
      fb.innerHTML=`<b>${ok?'Yes, that\'s right.':'Not quite. The answer is '+'ABCD'[q.correct]+'.'}</b> ${escH(q.feedback)}`;
      ref.hidden=false; box.querySelector('.qskip').hidden=true; gob.classList.add('ready');
      ref.querySelector('textarea').addEventListener('input',e=>store.set(qKey,e.target.value));
      fb.scrollIntoView({block:'nearest'});
    });
    let vt=0;
    if(window.WN_VOTE){const poll=()=>WN_VOTE.rpc('story_vote_counts',{p_session:SESSION,p_ch:chObj.n,p_q:k}).then(rows=>{
        const c=[0,0,0,0];(rows||[]).forEach(r=>{if(r.choice>=0&&r.choice<4)c[r.choice]=+r.n});const tot=c[0]+c[1]+c[2]+c[3];
        box.querySelector('.vcount').textContent=tot?tot+(tot===1?' vote':' votes'):'No votes yet';
        box.querySelectorAll('.qopt').forEach(b=>{const i=+b.dataset.i,vb=b.querySelector('.vbar');vb.hidden=!tot;if(tot){const p=Math.round(100*c[i]/tot);vb.querySelector('i').style.width=p+'%';vb.querySelector('em').textContent=c[i]+' · '+p+'%'}});
      }).catch(()=>{});
      poll(); vt=setInterval(poll,2500);}
    const close=()=>{clearInterval(vt);box.remove();next()};
    gob.onclick=close; box.querySelector('.qskip').onclick=close;
    setTimeout(()=>box.querySelector('.qopt').focus(),50);
  }
  function activity(a,next,more){
    const box=document.createElement('div'); box.className='qbox ws';
    const li=x=>`<li>${escH(x)}</li>`;
    box.innerHTML=`<div class="qcard wcard" role="dialog" aria-modal="true" aria-labelledby="wh">
      <div class="whead"><div><div class="qtag wtag">Workshop · ${escH(a.tag)} · ${a.mins} min</div><h2 id="wh">${escH(a.title)}</h2></div>
        <div class="timer"><button class="tnum" title="Click to type the minutes">${a.mins}:00</button><label class="tset" hidden><input type="number" min="1" max="120" value="${a.mins}" aria-label="Minutes"> min</label>
          <div class="tbtns"><button class="tminus" aria-label="Take off one minute">−1</button><button class="tgo">Start timer</button><button class="tplus" aria-label="Add one minute">+1</button></div>
          <button class="treset">Reset</button></div></div>
      <p class="why">${escH(a.why)}</p>
      <ol class="wsteps">${a.steps.map(li).join('')}</ol>
      ${a.say&&a.say.length?`<div class="say"><div class="qrh">Say this</div>${a.say.map(x=>`<p>${escH(x)}</p>`).join('')}</div>`:''}
      ${a.link?`<div class="wlink"><b>Connect it to the story:</b> ${escH(a.link)}</div>`:''}
      <div class="qact"><button class="qgo ready">${more?'Next: the question':'Continue the story'}</button></div></div>`;
    stage.appendChild(box);
    let left=a.mins*60, iv=0, base=a.mins*60; const num=box.querySelector('.tnum'), tg=box.querySelector('.tgo');
    const draw=()=>{num.textContent=fmt(left);num.classList.toggle('up',left<=0)};
    const stopT=()=>{clearInterval(iv);iv=0;tg.textContent='Start timer'};
    tg.onclick=()=>{if(iv){stopT();tg.textContent='Resume'}else{tg.textContent='Pause timer';iv=setInterval(()=>{left=Math.max(0,left-1);draw();if(!left)stopT()},1000)}};
    box.querySelector('.tplus').onclick=()=>{left+=60;draw()};
    box.querySelector('.tminus').onclick=()=>{left=Math.max(0,left-60);draw()};
    box.querySelector('.treset').onclick=()=>{stopT();left=base;draw()};
    const set=box.querySelector('.tset'), inp=set.querySelector('input');
    num.onclick=()=>{stopT();inp.value=Math.max(1,Math.round(left/60));num.hidden=true;set.hidden=false;inp.focus();inp.select()};
    const apply=()=>{if(set.hidden)return;const m=Math.min(120,Math.max(1,parseInt(inp.value)||a.mins));base=left=m*60;set.hidden=true;num.hidden=false;draw()};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply()}});
    inp.addEventListener('blur',apply);
    box.querySelector('.qgo').onclick=()=>{clearInterval(iv);box.remove();next()};
    setTimeout(()=>tg.focus(),50);
  }

  /* ---------- read aloud (device voices) ---------- */
  const synth=window.speechSynthesis; let voices=[];
  function loadVoices(){
    if(!synth)return; voices=synth.getVoices().filter(v=>/^en/i.test(v.lang));
    const sel=$('voiceSel'), saved=store.get('wn_reader_voice');
    sel.innerHTML=voices.map((v,i)=>`<option value="${i}">${escH(v.name.replace(/\s*\(.*\)$/,''))} · ${escH(v.lang)}</option>`).join('');
    let k=voices.findIndex(v=>v.name===saved); if(k<0)k=voices.findIndex(v=>/en-GB/i.test(v.lang)); if(k<0)k=0;
    sel.value=String(k); sel.hidden=!voices.length;
  }
  const chunks=t=>{const out=[];String(t).split(/(?<=[.!?”"])\s+/).forEach(s=>{if(out.length&&(out[out.length-1]+' '+s).length<220)out[out.length-1]+=' '+s;else out.push(s)});return out.filter(Boolean)};
  function speakPage(){
    if(!synth)return; const my=++token; synth.cancel();
    const p=pages[idx], parts=chunks(p.speak||''); let i=0;
    const v=voices[+$('voiceSel').value];
    const say=()=>{
      if(my!==token||!reading)return;
      if(i>=parts.length){ // page finished
        const wait=['visual','unit','bts'].includes(p.type)?3500:700;
        setTimeout(()=>{if(my===token&&reading&&!asking)next()},wait); return;
      }
      const u=new SpeechSynthesisUtterance(parts[i++]); if(v){u.voice=v;u.lang=v.lang}
      u.rate=0.95; u.onend=say; u.onerror=say; synth.speak(u);
    };
    say();
  }
  function stopSpeech(off){token++; if(synth)synth.cancel(); if(off)setReading(false)}
  function setReading(on){reading=on;const b=$('readBtn');b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=on?'Stop reading':'Read aloud';if(on)speakPage();else{token++;if(synth)synth.cancel()}}

  /* ---------- controls ---------- */
  $('nextBtn').onclick=next; $('prevBtn').onclick=prev;
  $('readBtn').onclick=()=>setReading(!reading);
  $('voiceSel').onchange=e=>{const v=voices[+e.target.value];if(v)store.set('wn_reader_voice',v.name);if(reading)speakPage()};
  $('modeSel').onchange=e=>{mode=e.target.value;done.clear();drawTicks()};
  $('chapterSelect').onchange=e=>{const c=+e.target.value;const i=c===0?0:pages.findIndex(p=>p.type==='chapter'&&p.ch===c);go(i,0)};
  $('bar').addEventListener('click',e=>{if(e.target.closest('b'))return;const r=e.currentTarget.getBoundingClientRect();go(Math.round((e.clientX-r.left)/r.width*(pages.length-1)),0)});
  $('bar').addEventListener('keydown',e=>{const m={ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1,PageUp:5,PageDown:-5}[e.key];if(m!==undefined){e.preventDefault();e.stopPropagation();go(idx+m,m)}else if(e.key==='Home'){e.preventDefault();go(0,0)}else if(e.key==='End'){e.preventDefault();go(pages.length-1,0)}});
  $('fsBtn').onclick=()=>{document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen&&stage.requestFullscreen()};
  document.addEventListener('keydown',e=>{if(asking||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.id==='bar')return;
    if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}});
  function drawTicks(){
    const t=$('ticks'); t.innerHTML=''; const n=pages.length;
    pages.forEach((p,i)=>{
      if(p.type==='chapter'){const m=document.createElement('i');m.style.left=(100*i/(n-1))+'%';t.appendChild(m)}
      if(p.endOf&&mode!=='off'){const m=document.createElement('b');m.style.left=(100*i/(n-1))+'%';m.title=(mode==='workshop'?'Activity and question':'Question')+', end of Chapter '+p.endOf;m.onclick=()=>go(i,0);t.appendChild(m)}
    });
    document.body.classList.toggle('wsmode',mode==='workshop');
  }
  function sendHeight(){if(document.body.classList.contains('embed')&&window.parent!==window)window.parent.postMessage({wnStoryHeight:Math.ceil(document.querySelector('main').getBoundingClientRect().height)},'*')}

  fetch('story.json?v=20261219r1').then(r=>r.json()).then(d=>{
    story=d; pages=d.pages;
    const cs=$('chapterSelect');
    cs.innerHTML=`<option value="0">Beginning</option>`+d.chapters.map(c=>`<option value="${c.n}">${escH(c.title)}</option>`).join('')+`<option value="7">Epilogue</option>`;
    const pl=$('plist'); pl.innerHTML=(d.printables||[]).map(p=>`<a class="pitem" href="${p.file}" download><span class="pkind ${p.kind}">${p.kind}</span><span><b>${escH(p.title)}</b><span class="d">${escH(p.desc)}</span><span class="dl">Download</span></span></a>`).join('');
    if(Q.get('mode')&&['questions','workshop','off'].includes(Q.get('mode')))mode=Q.get('mode');
    $('modeSel').value=mode;
    if(!synth)$('readBtn').parentElement.hidden=true; else{loadVoices();synth.onvoiceschanged=loadVoices}
    drawTicks();
    const c=+Q.get('ch'); idx=c>=1&&c<=7?Math.max(0,pages.findIndex(p=>p.type==='chapter'&&p.ch===c)):0;
    render(0);
    if(document.body.classList.contains('embed')&&window.ResizeObserver)new ResizeObserver(sendHeight).observe(document.body);
  });
})();
