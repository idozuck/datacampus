/* DataCampus: page-specific behaviour.
   The route horizon (hero dock + persistent rail) and the southbound stops. */
(function(){
const $=s=>document.querySelector(s)
const byId=Object.fromEntries(U.map(u=>[u.id,u]))
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const N=ORDER.length
const phoneMQ=matchMedia('(max-width: 760px)'),swipe=phoneMQ.matches&&!reduce
phoneMQ.addEventListener('change',()=>{if(!reduce&&phoneMQ.matches!==swipe)location.reload()})

/* ---------- the horizon drawing: campus skylines, north on the right ---------- */
const inner=id=>SKY[id].replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<title>.*?<\/title>/,'')
function horizon(){
  return '<svg viewBox="0 0 '+200*N+' 66" preserveAspectRatio="xMidYMax meet">'+ORDER.map((id,i)=>
    '<g class="seg" data-i="'+i+'" style="color:'+BRAND[id].draw+'"><svg x="'+(200*(N-1)-200*i)+'" y="0" width="200" height="60" viewBox="0 0 200 60" overflow="visible" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+inner(id)+'</svg></g>').join('')+
    '<path class="route" d="M0 62.5H'+200*N+'"/></svg>'}
/* hero: the same five campuses as separate pieces, so each can start where it is best seen and fly to its rail slot */
$('#heroHorizon').innerHTML=ORDER.map((id,i)=>'<div class="hseg'+(i%2?' back':'')+'" style="color:'+BRAND[id].draw+'"><svg viewBox="0 0 200 66" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+inner(id)+'<path class="route" d="M0 62.5H200" stroke="#0F1720" stroke-width=".6" stroke-dasharray="3 3" opacity=".5"/></svg></div>').join('')
const hsegs=[...document.querySelectorAll('.hseg')]
$('#railHorizon').innerHTML=horizon()

/* rail hit targets */
const rail=$('#rail'),barEl=$('.bar')
rail.insertAdjacentHTML('beforeend',ORDER.map((id,i)=>'<button class="rail__hit" style="right:'+(i*100/N)+'%;width:'+100/N+'%" data-i="'+i+'" aria-label="'+byId[id].name+'"><span>'+byId[id].name+'</span></button>').join(''))
const railSegs=[...rail.querySelectorAll('.seg')]

/* hero stations: the five logos standing over their campuses */
$('#stations').innerHTML=ORDER.map(id=>'<button class="station" data-go="'+id+'" aria-label="מעבר אל '+byId[id].name+'"><img src="'+BRAND[id].logo+'" alt=""><span class="nm">'+byId[id].short+'</span></button>').join('')
const stations=[...document.querySelectorAll('.station')]


/* ---------- act 3: the stops ---------- */
const courses=u=>!u.courses?'':'<details class="stop__courses"><summary>קורסי חובה לעתודאים<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="stop__cbody">'+u.courses.groups.map(g=>'<h4>'+g[0]+'</h4><ul>'+g[1].map(c=>'<li><span>'+c[0]+'</span>'+(c[1]?'<b>'+c[1]+'</b>':'')+'</li>').join('')+'</ul>').join('')+(u.courses.note?'<p class="cnote">'+u.courses.note+'</p>':'')+'</div></details>'
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 19 5 5m0 13V5h13"/></svg>'
const body=u=>'<div class="stop__facts"><span class="f1">'+u.faculty+'</span>'+(u.degree?'<span class="f2">'+u.degree+'</span>':'')+''+(u.opts||[[u.type,u.years,u.deg]]).map(o=>'<span class="stop__tag">'+[o[0],o[1],o[2]?'<bdi dir="ltr">'+o[2]+'</bdi>':''].filter(Boolean).join(' · ')+'</span>').join('')+'</div>'+
  (u.links&&u.links.length?'<ul class="stop__links">':'<ul class="stop__links" hidden>')+(u.links||[]).map(([t,h])=>'<li><a href="'+h+'" target="_blank" rel="noopener">'+t+arrow+'</a></li>').join('')+'</ul>'+courses(u)
/* a campus with several reservist tracks shows one at a time behind a switch */
const tracks=u=>!u.tracks?body(u):'<p class="trk__h">שימו לב: כאן <b>'+u.tracks.length+' מסלולים שונים</b></p><div class="trk" role="group" aria-label="מסלולים">'+u.tracks.map((t,i)=>'<button type="button" aria-pressed="'+!i+'" data-trk="'+i+'"><small>מסלול '+'אבגד'[i]+'׳</small><b>'+t.label+'</b><span>'+t.degree+'</span></button>').join('')+'</div>'+u.tracks.map((t,i)=>'<div class="trk__p"'+(i?' hidden':'')+'>'+body(t)+'</div>').join('')
$('#track').innerHTML=ORDER.map(id=>{const u=byId[id],b=BRAND[id]
  return '<article class="stop" style="--c:'+b.draw+'" aria-label="'+u.name+'">'+
  '<div class="stop__left"><div class="stop__id"><div class="stop__logo"><img src="'+b.logo+'" alt="סמל '+u.name+'"></div><div><h3>'+u.name+'</h3></div></div>'+
  tracks(u)+'</div>'+
  '<div class="stop__draw" aria-hidden="true">'+SKY[id]+'</div></article>'}).join('')
$('#track').insertAdjacentHTML('beforebegin','<nav class="pager" aria-label="מעבר בין הקמפוסים">'+ORDER.map(id=>'<button data-go="'+id+'" style="--c:'+BRAND[id].draw+'" aria-label="'+byId[id].name+'"><span class="lg"><img src="'+BRAND[id].logo+'" alt=""></span><span class="nm">'+byId[id].short+'</span></button>').join('')+'</nav>')
const pagerBtns=[...document.querySelectorAll('.pager button')]
document.querySelectorAll('.stop__draw path,.stop__draw ellipse').forEach(p=>p.setAttribute('pathLength','1'))
const stops=[...document.querySelectorAll('.stop')],drawn=stops.map(()=>reduce?1:0)
stops.forEach((s,i)=>s.style.setProperty('--d',drawn[i]))

document.querySelector('.home').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:reduce?'auto':'smooth'})})
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-trk]');if(!t)return
  const s=t.closest('.stop')
  s.querySelectorAll('[data-trk]').forEach(b=>b.setAttribute('aria-pressed',b===t))
  s.querySelectorAll('.trk__p').forEach((p,i)=>{p.hidden=i!==+t.dataset.trk;p.querySelectorAll('details').forEach(x=>x.open=false)})})
/* ---------- logos jump to their campus ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],.rail__hit');if(!t)return
  if(t.dataset.go)goStop(ORDER.indexOf(t.dataset.go))
  else goStop(+t.dataset.i)})

/* ---------- scroll choreography ---------- */
const hero=$('.hero'),far=$('.hz-far'),stopsSec=$('#stops'),track=$('#track'),dot=$('#railDot')
if(swipe){stopsSec.removeAttribute('data-sc-act');stopsSec.classList.add('swipe')}
if(reduce){hero.querySelectorAll('[data-sc-cue]').forEach(n=>n.removeAttribute('data-sc-cue'));hero.removeAttribute('data-sc-act');stopsSec.removeAttribute('data-sc-act');hero.querySelector('[data-sc-stage]').style.height='100svh'}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
const pinP=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))}
/* each desktop stop is a full-width page, so stop i sits alone on screen at i/(N-1) of the travel */
function stopFrac(i){return clamp(i/(N-1))}
function goStop(i){
  if(i<0)return
  if(reduce){stops[i].scrollIntoView({behavior:'auto',block:'center'});return}
  if(swipe){
    const pg=document.querySelector('.pager'),bar=document.querySelector('.bar').getBoundingClientRect().bottom
    const dy=pg.getBoundingClientRect().top-bar-6,near=Math.abs(dy)<60
    const tr=track.getBoundingClientRect(),pad=parseFloat(getComputedStyle(track).paddingRight)||0
    track.scrollTo({left:track.scrollLeft+stops[i].getBoundingClientRect().right-(tr.right-pad),behavior:near?'smooth':'instant'})
    if(!near)scrollTo({top:scrollY+dy,behavior:'smooth'});return}
  const r=stopsSec.getBoundingClientRect(),top=scrollY+r.top
  scrollTo({top:top+stopFrac(i)*(r.height-innerHeight),behavior:'smooth'})}

let curPos=0
const nextBtn=$('#stopsPrev')   /* RTL: the next campus is to the left, so the left button goes on */
nextBtn.addEventListener('click',()=>goStop(Math.min(N-1,Math.floor(curPos+.01)+1)))
const prevBtn=$('#stopsNext')
prevBtn.addEventListener('click',()=>goStop(Math.max(0,Math.ceil(curPos-.01)-1)))
let ticking=false
function frame(){
  ticking=false
  const vw=innerWidth,vh=innerHeight,phone=vw<760
  /* hero: the big horizon pushes in, then shrinks and docks into the rail */
  const hp=reduce?0:pinP(hero)
  const bw=vw/N,bh=bw*.33
  /* where each campus starts on the first screen: desktop one deep row, phone three rows north to south */
  function start(i){
    if(phone){
      const tier=vh<720?0:vh<760?1:2,k=[1.3,1.8,2.2][tier],gap=[80,96,118][tier],s=k,w=bw*s,h=bh*s,g=Math.max(14,vw*.04),row=Math.floor(i/2)
      const x=(i===N-1&&N%2===1)?(vw-w)/2:(i%2===0?vw-g-w:g)
      const yb=(tier===0?vh*.545:Math.max(vh*.5,380))+row*(h+gap)
      return {x,y:yb-h,s,o:1}}
    const back=i%2===1,f=clamp(vh/860,.78,1),s=(back?1.12:1.48)*f,w=bw*s,h=bh*s
    const cx=vw-(i+.5)*bw,yb=vh*(back?.82:.9)
    return {x:Math.min(Math.max(cx-w/2,vw*.012),vw*.988-w),y:yb-h,s,o:back?.82:1}}
  hsegs.forEach((g,i)=>{
    const a=start(i),ei=reduce?0:ease(clamp((hp-.12-i*.035)/.7))
    const x=lerp(a.x,vw-(i+1)*bw,ei),y=lerp(a.y,vh-2-bh,ei),s=lerp(a.s,1,ei)
    g.style.width=bw+'px'
    g.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+s.toFixed(4)+')'
    g.style.filter='grayscale('+ei.toFixed(3)+')'
    g.style.opacity=hp>.985?0:lerp(a.o,.32,ei).toFixed(3)
    const st=stations[i],stalk=phone?22:40,disc=phone?38:Math.min(72,Math.max(46,vw*.046))
    st.style.left='0px';st.style.top='0px';st.style.setProperty('--stalk',stalk+'px')
    st.style.transform='translate3d('+(x+bw*s*.5).toFixed(1)+'px,'+(y-stalk-disc/2-ei*vh*.3).toFixed(1)+'px,0) translate(-50%,-50%)'
    st.style.opacity=clamp(1-ei*1.6).toFixed(3)})
  const e=reduce?0:ease(clamp((hp-.12)/.8))
  if(!reduce){
    far.style.transform='translate3d(0,'+(-hp*vh*.05).toFixed(1)+'px,0)'
    far.style.opacity=(1-e*.75).toFixed(3)
  }
  /* the rail appears once the hero horizon has docked */
  rail.classList.toggle('on',reduce||hp>.985)
  barEl.classList.toggle('solid',scrollY>vh*.5)

  /* stops: travel south (content moves right, revealing the next campus on the left) */
  const sp=reduce||swipe?0:pinP(stopsSec)
  if(!reduce&&!swipe){
    const over=Math.max(0,track.scrollWidth-vw)
    track.style.transform='translate3d('+(over*sp).toFixed(1)+'px,0,0)'
  }
  stops.forEach((s,i)=>{
    if(reduce)return
    const r=s.getBoundingClientRect(),cx=r.left+r.width/2
    const horiz=clamp(1-(Math.abs(cx-vw/2)-vw*.12)/(vw*.42))
    const vert=clamp((vh*.95-r.top)/(vh*.55))
    const d=Math.min(horiz,vert)
    if(d>drawn[i]){drawn[i]=d;s.style.setProperty('--d',d.toFixed(3))}})

  /* rail: ink every campus you have passed, move the marker */
  const sr=stopsSec.getBoundingClientRect()
  let pos
  if(reduce){const c=stops.findIndex(s=>s.getBoundingClientRect().bottom>vh*.5);pos=c<0?N-1:c}
  else if(swipe){const m=track.scrollWidth-track.clientWidth;pos=m>0?Math.abs(track.scrollLeft)/m*(N-1):0}
  else pos=sr.top>0?0:sp*(N-1)
  curPos=pos;nextBtn.classList.toggle('off',swipe||pos>N-1.05);prevBtn.classList.toggle('off',swipe||pos<.05)
  pagerBtns.forEach((b,i)=>b.setAttribute('aria-current',Math.round(pos)===i?'true':'false'))
  railSegs.forEach((g,i)=>{g.classList.toggle('inked',drawn[i]>.85);g.classList.toggle('here',Math.round(pos)===i)})
  dot.style.transform='translate3d('+(vw-(100+200*pos)/(200*N)*vw).toFixed(1)+'px,0,0)'
}
/* ---------- snap points: one scroll gesture moves one beat ---------- */
function mark(sec,top,key){let el=sec.querySelector(':scope>.snap-mark[data-k="'+key+'"]')
  if(!el){el=document.createElement('span');el.className='snap-mark';el.dataset.k=key;el.setAttribute('aria-hidden','true');sec.appendChild(el)}
  el.style.top=Math.round(top)+'px'}
function placeMarks(){
  if(reduce)return
  const vh=innerHeight
  mark(hero,0,'a')
  if(swipe)mark(stopsSec,0,'s0')
  else for(let i=0;i<N;i++)mark(stopsSec,stopFrac(i)*Math.max(0,stopsSec.offsetHeight-vh),'s'+i)
  document.documentElement.classList.add('snap')}
addEventListener('load',placeMarks);addEventListener('resize',placeMarks);setTimeout(placeMarks,60)
/* wheel and trackpad: any movement is one step; the rest of that gesture (trackpad momentum) is absorbed */
const snapYs=()=>{const ys=[...document.querySelectorAll('.snap-mark')].map(m=>m.getBoundingClientRect().top+scrollY)
  ys.push(document.documentElement.scrollHeight-innerHeight)
  return [...new Set(ys.map(Math.round))].sort((a,b)=>a-b)}
let wheelLock=false,quiet=0,target=null
function release(){clearTimeout(quiet);quiet=setTimeout(()=>{if(target===null||Math.abs(scrollY-target)<3){wheelLock=false;target=null}else release()},170)}
addEventListener('wheel',e=>{
  if(reduce||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
  const cb=e.target.closest&&e.target.closest('.stop__cbody')
  if(cb&&cb.scrollHeight>cb.clientHeight+1&&!((e.deltaY<0&&cb.scrollTop<=0)||(e.deltaY>0&&cb.scrollTop+cb.clientHeight>=cb.scrollHeight-1)))return
  const ys=snapYs(),y=scrollY,down=e.deltaY>0
  e.preventDefault()
  if(wheelLock){release();return}
  if(Math.abs(e.deltaY)<2)return
  const next=down?ys.find(v=>v>y+3):[...ys].reverse().find(v=>v<y-3)
  if(next===undefined)return
  wheelLock=true;target=next
  scrollTo({top:next,behavior:'smooth'})
  release();setTimeout(()=>{wheelLock=false;target=null},1600)
},{passive:false})
/* touch: a short swipe that the browser snapped back still counts as one step in its direction */
let tY=null,tX=0,tStart=0
addEventListener('touchstart',e=>{if(e.target.closest&&e.target.closest('.stop__cbody')){tY=null;return}if(e.touches.length===1){tY=e.touches[0].clientY;tX=e.touches[0].clientX;tStart=scrollY}},{passive:true})
addEventListener('touchend',e=>{
  if(reduce||tY===null)return
  const ct=e.changedTouches[0],dy=tY-(ct?ct.clientY:tY),dx=tX-(ct?ct.clientX:tX);tY=null
  if(Math.abs(dy)<36||Math.abs(dx)>Math.abs(dy))return
  let last=scrollY,t=setInterval(()=>{if(Math.abs(scrollY-last)>.5){last=scrollY;return}clearInterval(t)
    if(Math.abs(scrollY-tStart)>3)return              /* the browser already moved a step */
    const ys=snapYs(),y=scrollY,down=dy>0
    const next=down?ys.find(v=>v>y+3):[...ys].reverse().find(v=>v<y-3)
    if(next!==undefined)scrollTo({top:next,behavior:'smooth'})},90)
},{passive:true})
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);track.addEventListener('scroll',req,{passive:true})
/* desktop: drag the stops with the mouse; the release lands on the next or previous stop */
let drag=null,swallow=0
/* a press on a link would otherwise start the browser's own link drag and cancel ours */
stopsSec.addEventListener('dragstart',e=>e.preventDefault())
stopsSec.addEventListener('pointerdown',e=>{
  if(reduce||swipe||e.pointerType!=='mouse'||e.button!==0||e.target.closest('.stop__courses,.trk'))return
  drag={x:e.clientX,last:e.clientX,lt:e.timeStamp,v:0,moved:false}})
addEventListener('pointermove',e=>{
  if(!drag)return
  if(!drag.moved){if(Math.abs(e.clientX-drag.x)<6)return;drag.moved=true;document.documentElement.classList.add('dragging')}
  const dx=e.clientX-drag.last,dt=Math.max(1,e.timeStamp-drag.lt)
  drag.v=.8*drag.v+.2*dx/dt;drag.last=e.clientX;drag.lt=e.timeStamp
  const H=stopsSec.offsetHeight-innerHeight,over=Math.max(1,track.scrollWidth-innerWidth)
  scrollTo({top:scrollY+dx*H/over,behavior:'instant'})})
function endDrag(){
  if(!drag)return
  const d=drag;drag=null
  document.documentElement.classList.remove('dragging')
  if(!d.moved)return
  swallow=performance.now()
  const pos=pinP(stopsSec)*(N-1)
  let t=Math.round(pos)
  if(d.v>.3)t=Math.floor(pos+.01)+1       /* a quick drag to the right (the stops slide right) goes on */
  else if(d.v<-.3)t=Math.ceil(pos-.01)-1  /* a quick drag to the left goes back */
  goStop(clamp(t,0,N-1))}
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag)
/* a drag must not also count as a click on a link or card */
addEventListener('click',e=>{if(performance.now()-swallow<400){e.preventDefault();e.stopPropagation()}},true)
window.addEventListener('load',req);req()
})()
