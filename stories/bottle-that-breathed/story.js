(function(){
  const $=id=>document.getElementById(id);
  const stage=$('stage'), book=$('book'), pic=$('pic'), audio=$('audio');
  const oldLeft=$('oldLeft').querySelector('.inner');
  const front=$('flipper').querySelector('.front .inner');
  const back=$('flipper').querySelector('.back .inner');
  const FLIP=1100, ZOOM=1.06;
  let story, ch, cur=-1, flipping=false, opened=false, raf=0, lastT=0, asking=false, mode='questions'; const done=new Set();
  const stops=()=>mode==='off'?[]:mode==='workshop'?(ch.workshop||[]):(ch.questions||[]).map((q,k)=>({at:q.at,steps:[{type:'question',k}]}));

  const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const sceneAt=t=>{let i=0;ch.scenes.forEach((s,k)=>{if(s.start<=t+0.05)i=k});return i};
  const zoomDir=i=>(i%2?'zin':'zout');
  // scale a page shows at time t within its scene (matches the CSS animation)
  const scaleAt=(i,t)=>{const s=ch.scenes[i];if(!s||s.type==='cover')return 1;
    const p=Math.min(1,Math.max(0,(t-s.start)/(s.end-s.start)));
    return zoomDir(i)==='zin'?1+(ZOOM-1)*p:ZOOM-(ZOOM-1)*p};
  const setImg=(el,i,scale)=>{const s=ch.scenes[i];el.style.backgroundImage=s&&s.img?`url("${s.img}")`:'none';el.style.transform=`scale(${scale})`};

  function showPage(i,t){ // put scene i on the spread, zoom running from time t
    const s=ch.scenes[i];
    pic.className='pic'; pic.style.backgroundImage=`url("${s.img}")`;
    const left=Math.max(0.1,s.end-t), dur=s.end-s.start;
    pic.style.setProperty('--dur',dur+'s');
    void pic.offsetWidth;
    pic.classList.add(zoomDir(i));
    pic.style.animationDelay=(-(dur-left))+'s';
    pic.style.animationPlayState=audio.paused?'paused':'running';
  }
  function openCover(){
    if(opened)return; opened=true;
    book.classList.remove('closed'); book.classList.add('open');
    setTimeout(()=>book.classList.add('opened'),FLIP+50);
  }
  function closeCover(){
    opened=false; book.classList.remove('open','opened'); book.classList.add('closed');
  }
  function go(i,t,animate){
    if(i===cur)return;
    const prev=cur; cur=i;
    const s=ch.scenes[i];
    if(s.type==='cover'){closeCover();return}
    if(prev<=0 || ch.scenes[prev].type==='cover'){ // opening the book
      showPage(i,t); if(animate)openCover(); else {opened=true;book.classList.remove('closed','open');book.classList.add('opened')}
      return;
    }
    if(!animate||flipping){showPage(i,t);return}
    // page turn: old left half stays, old right half turns over to reveal the new page
    const oldScale=scaleAt(prev,ch.scenes[prev].end);
    setImg(oldLeft,prev,oldScale); setImg(front,prev,oldScale); setImg(back,i,scaleAt(i,s.start));
    showPage(i,t);
    flipping=true; book.classList.remove('flipping'); void book.offsetWidth; book.classList.add('flipping');
    setTimeout(()=>{book.classList.remove('flipping');flipping=false},FLIP+30);
  }
  function tick(){
    const t=audio.currentTime;
    if(!asking){const S=stops(),k=S.findIndex((q,i)=>!done.has(i)&&lastT<q.at&&t>=q.at);
      if(k>=0){lastT=t;audio.pause();audio.currentTime=S[k].at;runStop(k,S[k]);return}}
    lastT=t;
    go(sceneAt(t),t,true);
    showT(t);
    raf=requestAnimationFrame(tick);
  }
  let lastAria=-1;
  function showT(t){
    $('fill').style.width=(100*t/ch.duration)+'%'; $('time').textContent=fmt(t)+' / '+fmt(ch.duration);
    const s=Math.floor(t); if(s!==lastAria){lastAria=s;const b=$('bar');b.setAttribute('aria-valuenow',s);b.setAttribute('aria-valuetext',fmt(t)+' of '+fmt(ch.duration))}
  }
  function seek(t){
    t=Math.min(Math.max(0,t),ch.duration-0.2);
    audio.currentTime=t; lastT=t; cur=-1; const i=sceneAt(t); go(i,t,false);
    if(ch.scenes[i].type!=='cover'){opened=true;book.classList.remove('closed','open');book.classList.add('opened')}
    showT(t);
  }
  const SESSION=(()=>{try{let s=sessionStorage.getItem('wn_vote_session');if(!s){s=Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');sessionStorage.setItem('wn_vote_session',s)}return s}catch(e){return 'S'+Date.now().toString(36).toUpperCase()}})();
  const voteURL=k=>new URL('vote.html?s='+SESSION+'&ch='+ch.n+'&q='+k,location.href).href;
  const qrSVG=txt=>{try{const q=qrcode(0,'M');q.addData(txt);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return ''}};
  const qKey=i=>'wn_story_'+(ch.n)+'_q'+i;
  const store={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
  const escH=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function runStop(i,st){asking=true;let j=0;const nx=()=>{if(j<st.steps.length){const sp=st.steps[j++];sp.type==='question'?ask(sp.k,nx,j<st.steps.length):activity(sp,nx,j<st.steps.length)}else{done.add(i);asking=false;play()}};nx()}
  function ask(k,next,more){
    const q=ch.questions[k], n=ch.questions.length;
    const box=document.createElement('div'); box.className='qbox';
    box.innerHTML=`<div class="qcard" role="dialog" aria-modal="true" aria-labelledby="qh">
      <div class="qtop"><div><div class="qtag">Pause and think · ${k+1} of ${n}</div>
      <h2 id="qh">${escH(q.title)}</h2>
      <p class="qq">${escH(q.q)}</p></div>
      ${window.WN_VOTE?`<div class="vpanel"><div class="vqr">${qrSVG(voteURL(k))}</div><div class="vhint">Scan to vote<br><span class="vcount">No votes yet</span></div></div>`:''}</div>
      <div class="qopts">${q.options.map((o,i)=>`<button class="qopt" data-i="${i}"><span class="ql">${'ABCD'[i]}</span><span class="qt">${escH(o)}</span><span class="vbar" hidden><i></i><em></em></span></button>`).join('')}</div>
      <div class="qfb" hidden></div>
      <div class="qref" hidden><div class="qrh">Reflect</div><p>${escH(q.reflect)}</p>
        <textarea rows="3" placeholder="Your thoughts (saved on this device only)">${escH(store.get(qKey(k)))}</textarea></div>
      <div class="qact"><button class="qskip">Skip question</button><button class="qgo">${more?'Next: the activity':'Continue the story'}</button></div></div>`;
    stage.appendChild(box);
    const fb=box.querySelector('.qfb'), ref=box.querySelector('.qref'), go=box.querySelector('.qgo');
    box.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.i, ok=i===q.correct;
      box.querySelectorAll('.qopt').forEach(x=>{x.disabled=true;const j=+x.dataset.i;if(j===q.correct)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
      fb.hidden=false; fb.className='qfb '+(ok?'ok':'no');
      fb.innerHTML=`<b>${ok?'Yes, that\'s right.':'Not quite. The answer is '+'ABCD'[q.correct]+'.'}</b> ${escH(q.feedback)}`;
      ref.hidden=false; box.querySelector('.qskip').hidden=true; go.classList.add('ready');
      ref.querySelector('textarea').addEventListener('input',e=>store.set(qKey(k),e.target.value));
      box.querySelector('.qcard').scrollTop=0; fb.scrollIntoView({block:'nearest'});
    });
    let vt=0;
    if(window.WN_VOTE){const poll=()=>WN_VOTE.rpc('story_vote_counts',{p_session:SESSION,p_ch:ch.n,p_q:k}).then(rows=>{
        const c=[0,0,0,0];(rows||[]).forEach(r=>{if(r.choice>=0&&r.choice<4)c[r.choice]=+r.n});const tot=c[0]+c[1]+c[2]+c[3];
        box.querySelector('.vcount').textContent=tot?tot+(tot===1?' vote':' votes'):'No votes yet';
        box.querySelectorAll('.qopt').forEach(b=>{const i=+b.dataset.i,vb=b.querySelector('.vbar');vb.hidden=!tot;if(tot){const p=Math.round(100*c[i]/tot);vb.querySelector('i').style.width=p+'%';vb.querySelector('em').textContent=c[i]+' · '+p+'%'}});
      }).catch(()=>{});
      poll(); vt=setInterval(poll,2500);}
    const close=()=>{clearInterval(vt);box.remove();next()};
    go.onclick=close; box.querySelector('.qskip').onclick=close;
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
      ${a.reveal?`<div class="reveal"><button class="rbtn">Reveal the central idea</button><p class="rtext" hidden>${escH(a.reveal)}</p></div>`:''}
      ${a.say&&a.say.length?`<div class="say"><div class="qrh">Say this</div>${a.say.map(x=>`<p>${escH(x)}</p>`).join('')}</div>`:''}
      ${a.link?`<div class="wlink"><b>Connect it to the story:</b> ${escH(a.link)}</div>`:''}
      <div class="qact"><button class="qgo ready">${more?'Next: the question':'Continue the story'}</button></div></div>`;
    stage.appendChild(box);
    let left=a.mins*60, iv=0; const num=box.querySelector('.tnum'), tg=box.querySelector('.tgo');
    const draw=()=>{num.textContent=fmt(left);num.classList.toggle('up',left<=0)};
    const stopT=()=>{clearInterval(iv);iv=0;tg.textContent='Start timer'};
    tg.onclick=()=>{if(iv){stopT();tg.textContent='Resume'}else{tg.textContent='Pause timer';iv=setInterval(()=>{left=Math.max(0,left-1);draw();if(!left)stopT()},1000)}};
    box.querySelector('.tplus').onclick=()=>{left+=60;draw()};
    box.querySelector('.tminus').onclick=()=>{left=Math.max(0,left-60);draw()};
    let base=a.mins*60;
    box.querySelector('.treset').onclick=()=>{stopT();left=base;draw()};
    const set=box.querySelector('.tset'), inp=set.querySelector('input');
    num.onclick=()=>{stopT();inp.value=Math.max(1,Math.round(left/60));num.hidden=true;set.hidden=false;inp.focus();inp.select()};
    const apply=()=>{if(set.hidden)return;const m=Math.min(120,Math.max(1,parseInt(inp.value)||a.mins));base=left=m*60;set.hidden=true;num.hidden=false;draw()};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply()}});
    inp.addEventListener('blur',apply);
    const rb=box.querySelector('.rbtn'); if(rb)rb.onclick=()=>{rb.hidden=true;box.querySelector('.rtext').hidden=false};
    box.querySelector('.qgo').onclick=()=>{clearInterval(iv);box.remove();next()};
    setTimeout(()=>tg.focus(),50);
  }
  function play(){audio.play();}
  function pause(){audio.pause();}
  audio.addEventListener('play',()=>{document.body.classList.add('playing');pic.style.animationPlayState='running';cancelAnimationFrame(raf);tick()});
  audio.addEventListener('pause',()=>{document.body.classList.remove('playing');pic.style.animationPlayState='paused';cancelAnimationFrame(raf)});
  audio.addEventListener('ended',()=>{document.body.classList.remove('playing')});

  $('bigPlay').onclick=play;
  const setMode=m=>{mode=m;$('modeSel').value=m;done.clear();lastT=audio.currentTime;drawStops();document.body.classList.toggle('wsmode',m==='workshop')};
  $('modeSel').onchange=e=>setMode(e.target.value);
  $('playBtn').onclick=()=>audio.paused?play():pause();
  $('nextBtn').onclick=()=>{const i=Math.min(ch.scenes.length-1,sceneAt(audio.currentTime)+1);seek(ch.scenes[i].start+0.05)};
  $('prevBtn').onclick=()=>{const t=audio.currentTime,i=sceneAt(t);const j=(t-ch.scenes[i].start>3||i===0)?i:i-1;seek(ch.scenes[j].start+0.05)};
  $('bar').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();seek(ch.duration*(e.clientX-r.left)/r.width)};
  $('bar').addEventListener('keydown',e=>{const t=audio.currentTime,m={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10,PageUp:60,PageDown:-60}[e.key];
    if(m!==undefined){e.preventDefault();e.stopPropagation();seek(t+m)}else if(e.key==='Home'){e.preventDefault();e.stopPropagation();seek(0)}else if(e.key==='End'){e.preventDefault();e.stopPropagation();seek(ch.duration)}});
  $('fsBtn').onclick=()=>{document.fullscreenElement?document.exitFullscreen():(stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage)};
  document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)||e.target.id==='bar')return;
    if(e.code==='Space'){e.preventDefault();audio.paused?play():pause()}
    if(e.code==='ArrowRight')$('nextBtn').click(); if(e.code==='ArrowLeft')$('prevBtn').click()});

  function drawStops(){
    const ticks=$('ticks'); ticks.querySelectorAll('b').forEach(b=>b.remove());
    stops().forEach(st=>{const m=document.createElement('b');m.title=st.steps.map(x=>x.type==='question'?'Question '+(x.k+1):x.tag).join(' + ');m.style.left=(100*st.at/ch.duration)+'%';ticks.appendChild(m)});
  }
  function loadChapter(k){
    ch=story.chapters[k]; cur=-1; pause();
    audio.src=ch.audio; audio.currentTime=0;
    $('bigPlayText').textContent='Play '+ch.title.split(' · ')[0];
    const ticks=$('ticks'); ticks.innerHTML='';
    ch.scenes.forEach(s=>{if(s.start>0){const m=document.createElement('i');m.style.left=(100*s.start/ch.duration)+'%';ticks.appendChild(m)}});
    drawStops();
    const pl=$('plist'); pl.innerHTML=(ch.printables||[]).map(p=>`<a class="pitem" href="${p.file}" download><span class="pkind ${p.kind}">${p.kind}</span><span><b>${escH(p.title)}</b><span class="d">${escH(p.desc)}</span><span class="dl">Download</span></span></a>`).join('');
    $('printables').hidden=!(ch.printables||[]).length;
    done.clear(); lastT=0; document.querySelectorAll('.qbox').forEach(b=>b.remove()); asking=false;
    ch.scenes.forEach(s=>{if(s.img){const im=new Image();im.src=s.img}}); // preload pages
    closeCover(); go(0,0,false);
    $('bar').setAttribute('aria-valuemax',Math.floor(ch.duration)); showT(0);
  }
  fetch('story.json?v=20261219b').then(r=>r.json()).then(d=>{
    story=d; const sel=$('chapterSelect');
    for(let n=1;n<=6;n++){const o=document.createElement('option');const c=d.chapters.find(c=>c.n===n);
      o.value=c?d.chapters.indexOf(c):'';o.textContent=c?c.title:`Chapter ${n} · coming soon`;o.disabled=!c;sel.appendChild(o)}
    sel.onchange=()=>loadChapter(+sel.value);
    const q=new URLSearchParams(location.search); if(q.get('embed'))document.body.classList.add('embed');
    if(q.get('mode'))mode=q.get('mode');
    let k=d.chapters.findIndex(c=>c.n===+(q.get('ch')||1)); if(k<0)k=0; sel.value=k;
    book.classList.add('closed'); loadChapter(k); setMode(mode);
    if(document.body.classList.contains('embed')&&window.parent!==window){
      const send=()=>window.parent.postMessage({wnStoryHeight:Math.ceil(document.querySelector('main').getBoundingClientRect().height)},'*');
      new ResizeObserver(send).observe(document.body); send();
    }
  });
})();
