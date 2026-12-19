(function(){
  const $=id=>document.getElementById(id);
  const stage=$('stage'), book=$('book'), pic=$('pic'), audio=$('audio');
  const oldLeft=$('oldLeft').querySelector('.inner');
  const front=$('flipper').querySelector('.front .inner');
  const back=$('flipper').querySelector('.back .inner');
  const FLIP=1100, ZOOM=1.06;
  let story, ch, cur=-1, flipping=false, opened=false, raf=0;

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
    go(sceneAt(t),t,true);
    $('fill').style.width=(100*t/ch.duration)+'%';
    $('time').textContent=fmt(t)+' / '+fmt(ch.duration);
    raf=requestAnimationFrame(tick);
  }
  function seek(t){
    t=Math.min(Math.max(0,t),ch.duration-0.2);
    audio.currentTime=t; cur=-1; const i=sceneAt(t); go(i,t,false);
    if(ch.scenes[i].type!=='cover'){opened=true;book.classList.remove('closed','open');book.classList.add('opened')}
    $('fill').style.width=(100*t/ch.duration)+'%'; $('time').textContent=fmt(t)+' / '+fmt(ch.duration);
  }
  function play(){audio.play();}
  function pause(){audio.pause();}
  audio.addEventListener('play',()=>{document.body.classList.add('playing');pic.style.animationPlayState='running';cancelAnimationFrame(raf);tick()});
  audio.addEventListener('pause',()=>{document.body.classList.remove('playing');pic.style.animationPlayState='paused';cancelAnimationFrame(raf)});
  audio.addEventListener('ended',()=>{document.body.classList.remove('playing')});

  $('bigPlay').onclick=play;
  $('playBtn').onclick=()=>audio.paused?play():pause();
  $('nextBtn').onclick=()=>{const i=Math.min(ch.scenes.length-1,sceneAt(audio.currentTime)+1);seek(ch.scenes[i].start+0.05)};
  $('prevBtn').onclick=()=>{const t=audio.currentTime,i=sceneAt(t);const j=(t-ch.scenes[i].start>3||i===0)?i:i-1;seek(ch.scenes[j].start+0.05)};
  $('bar').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();seek(ch.duration*(e.clientX-r.left)/r.width)};
  $('fsBtn').onclick=()=>{document.fullscreenElement?document.exitFullscreen():(stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage)};
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='SELECT'){e.preventDefault();audio.paused?play():pause()}
    if(e.code==='ArrowRight')$('nextBtn').click(); if(e.code==='ArrowLeft')$('prevBtn').click()});

  function loadChapter(k){
    ch=story.chapters[k]; cur=-1; pause();
    audio.src=ch.audio; audio.currentTime=0;
    $('bigPlayText').textContent='Play '+ch.title.split(' · ')[0];
    const ticks=$('ticks'); ticks.innerHTML='';
    ch.scenes.forEach(s=>{if(s.start>0){const m=document.createElement('i');m.style.left=(100*s.start/ch.duration)+'%';ticks.appendChild(m)}});
    ch.scenes.forEach(s=>{if(s.img){const im=new Image();im.src=s.img}}); // preload pages
    closeCover(); go(0,0,false);
    $('fill').style.width='0'; $('time').textContent='0:00 / '+fmt(ch.duration);
  }
  fetch('story.json').then(r=>r.json()).then(d=>{
    story=d; const sel=$('chapterSelect');
    for(let n=1;n<=6;n++){const o=document.createElement('option');const c=d.chapters.find(c=>c.n===n);
      o.value=c?d.chapters.indexOf(c):'';o.textContent=c?c.title:`Chapter ${n} · coming soon`;o.disabled=!c;sel.appendChild(o)}
    sel.onchange=()=>loadChapter(+sel.value);
    const q=new URLSearchParams(location.search); if(q.get('embed'))document.body.classList.add('embed');
    let k=d.chapters.findIndex(c=>c.n===+(q.get('ch')||1)); if(k<0)k=0; sel.value=k;
    book.classList.add('closed'); loadChapter(k);
  });
})();
