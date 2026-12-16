/* DataCampus: page-specific behaviour.
   The route horizon (hero dock + persistent rail), the southbound stops, and the comparison. */
(function(){
const $=s=>document.querySelector(s)
const byId=Object.fromEntries(U.map(u=>[u.id,u]))
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const N=ORDER.length
const phoneMQ=matchMedia('(max-width: 760px)'),swipe=phoneMQ.matches&&!reduce
phoneMQ.addEventListener('change',()=>{if(!reduce&&phoneMQ.matches!==swipe)location.reload()})

/* ---------- the horizon drawing: five campus skylines, north on the right ---------- */
const inner=id=>SKY[id].replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<title>.*?<\/title>/,'')
function horizon(){
  return '<svg viewBox="0 0 1000 66" preserveAspectRatio="xMidYMax meet">'+ORDER.map((id,i)=>
    '<g class="seg" data-i="'+i+'" style="color:'+BRAND[id].draw+'"><svg x="'+(800-200*i)+'" y="0" width="200" height="60" viewBox="0 0 200 60" overflow="visible" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+inner(id)+'</svg></g>').join('')+
    '<path class="route" d="M0 62.5H1000"/></svg>'}
/* hero: the same five campuses as separate pieces, so each can start where it is best seen and fly to its rail slot */
$('#heroHorizon').innerHTML=ORDER.map((id,i)=>'<div class="hseg'+(i%2?' back':'')+'" style="color:'+BRAND[id].draw+'"><svg viewBox="0 0 200 66" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+inner(id)+'<path class="route" d="M0 62.5H200" stroke="#0F1720" stroke-width=".6" stroke-dasharray="3 3" opacity=".5"/></svg></div>').join('')
const hsegs=[...document.querySelectorAll('.hseg')]
$('#railHorizon').innerHTML=horizon()

/* rail hit targets */
const rail=$('#rail'),barEl=$('.bar')
rail.insertAdjacentHTML('beforeend',ORDER.map((id,i)=>'<button class="rail__hit" style="right:'+(i*20)+'%" data-i="'+i+'" aria-label="'+byId[id].name+'"><span>'+byId[id].name+'</span></button>').join(''))
const railSegs=[...rail.querySelectorAll('.seg')]

/* hero stations: the five logos standing over their campuses */
$('#stations').innerHTML=ORDER.map(id=>'<button class="station" data-go="'+id+'" aria-label="מעבר אל '+byId[id].name+'"><img src="'+BRAND[id].logo+'" alt=""></button>').join('')
const stations=[...document.querySelectorAll('.station')]

/* ---------- act 2: the two ways ---------- */
const pill=id=>'<li><button data-go="'+id+'"><img src="'+BRAND[id].logo+'" alt="">'+byId[id].name+'</button></li>'
$('#wayEng').innerHTML='<h3>עתודה · תואר הנדסי</h3><span class="deg">B.Sc. · 4 שנים</span><p>ארבע שנים לתואר ראשון הנדסי בפקולטה להנדסה או למדעי הנתונים, עם פרויקטים ומעבדות.</p><ul>'+['technion','biu','bgu'].map(pill).join('')+'</ul>'
$('#wayAtuda').innerHTML='<h3>עתודה · ראשון ושני</h3><span class="deg">B.Sc. + M.Sc. · 4 עד 4.5 שנים</span><p>שלוש שנים לתואר ראשון במדעי הנתונים ואחריהן תואר שני: שנה ללא תזה בחיפה ובאריאל, וכשנה וחצי עם מחקר בתוכנית אלונים בטכניון.</p><ul>'+['technion','haifa','ariel'].map(pill).join('')+'</ul>'

/* ---------- act 3: the stops ---------- */
const plus='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>'
const tick='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m5 12 5 5 9-10"/></svg>'
$('#track').innerHTML=ORDER.map(id=>{const u=byId[id],b=BRAND[id]
  return '<article class="stop" style="--c:'+b.draw+'" aria-label="'+u.name+'">'+
  '<div class="stop__left"><div class="stop__id"><button class="stop__logo" data-open="'+id+'" aria-label="פרטים מלאים על '+u.name+'"><img src="'+b.logo+'" alt="סמל '+u.name+'"></button><div><h3>'+u.name+'</h3><span class="stop__city">'+u.city+' · '+u.subject+'</span></div></div>'+
  '<dl class="stop__facts"><dt>מסלול</dt><dd>'+u.type+'</dd><dt>תארים</dt><dd><bdi>'+u.degrees+'</bdi></dd><dt>משך</dt><dd>'+u.years+'</dd><dt>היקף</dt><dd>'+u.credits+'</dd></dl>'+
  '<p class="stop__desc">'+u.desc+'</p>'+
  '<div class="stop__acts"><button class="btn" data-open="'+id+'">פרטים מלאים</button><button class="btn add" data-add="'+id+'" aria-pressed="false"></button></div></div>'+
  '<div class="stop__draw" aria-hidden="true">'+SKY[id]+'</div></article>'}).join('')
$('#track').insertAdjacentHTML('beforebegin','<nav class="pager" aria-label="מעבר בין הקמפוסים">'+ORDER.map(id=>'<button data-go="'+id+'" style="--c:'+BRAND[id].draw+'" aria-label="'+byId[id].name+'"><img src="'+BRAND[id].logo+'" alt=""></button>').join('')+'</nav>')
const pagerBtns=[...document.querySelectorAll('.pager button')]
document.querySelectorAll('.stop__draw path,.stop__draw ellipse').forEach(p=>p.setAttribute('pathLength','1'))
const stops=[...document.querySelectorAll('.stop')],drawn=stops.map(()=>reduce?1:0)
stops.forEach((s,i)=>s.style.setProperty('--d',drawn[i]))

/* ---------- act 4: compare ---------- */
let sel=['technion','haifa'],topic=0
const TOPICS=[
 ['בקצרה',[['city','עיר'],['subject','תחום'],['type','מסלול'],['degrees','תארים'],['years','משך'],['credits','נקודות זכות']]],
 ['מה לומדים',[['faculty','פקולטה'],['structure','מבנה'],['list','נושאים']]],
 ['קבלה וקישורים',[['admission','תנאי קבלה'],['links','מסמכים וקישורים']]]]
function val(u,k){
  if(k==='list')return '<ul>'+u.list.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
  if(k==='links')return u.links.map(([t,h])=>'<a href="'+h+'" target="_blank" rel="noopener">'+t+'</a>').join('')
  if(k==='degrees')return '<bdi>'+u.degrees+'</bdi>'
  return u[k]}
function renderPicks(){
  $('#picks').innerHTML=ORDER.map(id=>'<button class="pick" style="--c:'+BRAND[id].draw+'" data-pick="'+id+'" aria-pressed="'+sel.includes(id)+'"><img src="'+BRAND[id].logo+'" alt="">'+byId[id].name+'</button>').join('')
  document.querySelectorAll('[data-add]').forEach(b=>{const on=sel.includes(b.dataset.add);b.setAttribute('aria-pressed',on);b.innerHTML=(on?tick+'בהשוואה':plus+'להשוואה')})}
function renderTopics(){
  $('#topics').innerHTML=TOPICS.map(([t],i)=>'<button class="topic" role="tab" aria-selected="'+(i===topic)+'" data-topic="'+i+'">'+t+'</button>').join('')}
function renderTable(){
  const us=ORDER.filter(id=>sel.includes(id)).map(id=>byId[id])
  if(!us.length){$('#table').innerHTML='<p class="empty">בחרו מוסד אחד לפחות.</p>';return}
  let h='<div class="table" style="--n:'+us.length+'"><div class="corner"></div>'+us.map(u=>'<div class="th" style="--c:'+BRAND[u.id].draw+'"><button data-go="'+u.id+'" title="מעבר אל '+u.name+'"><img src="'+BRAND[u.id].logo+'" alt="">'+u.name+'</button></div>').join('')
  TOPICS[topic][1].forEach(([k,l],r)=>{h+='<div class="rh">'+l+'</div>'+us.map((u,c)=>'<div class="cell-in" style="--c:'+BRAND[u.id].draw+';animation-delay:'+(r*30+c*40)+'ms">'+val(u,k)+'</div>').join('')})
  h+='</div>'
  if(topic===0&&sel.includes('ariel'))h+='<p class="note">* באריאל מוצגים נתוני עדכון העתודה. בגיליון תשפ״ו מופיעות 116 נק״ז לתואר הראשון. שיטות הניקוד שונות בין המוסדות, ולכן מספר הנקודות לבדו אינו מדד לעומס.</p>'
  $('#table').innerHTML=h}
function toggle(id){
  if(sel.includes(id))sel=sel.filter(x=>x!==id)
  else{sel.push(id);if(sel.length>3)sel.shift()}
  renderPicks();renderTable()}
renderPicks();renderTopics();renderTable()

/* ---------- details dialog ---------- */
const DISCLAIMER='הנתונים נכונים ל־16 בדצמבר 2026. האוניברסיטאות רשאיות לשנות את תוכניות הלימודים, היקף הנקודות ותנאי הקבלה בכל עת, ובכל מקרה של סתירה, מה שכתוב באתר האוניברסיטה הוא הקובע.'
const dlg=$('#dlg');window.dlg=dlg
const arrow='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 19 5 5m0 13V5h13"/></svg>'
function openDetails(id){const u=byId[id],b=BRAND[id]
  $('#dlgLogo').src=b.logo;$('#dlgLogo').dataset.go=id;$('#dlgTitle').textContent=u.name+' · '+u.city
  const body=$('#dlgBody');body.style.setProperty('--c',b.draw)
  body.innerHTML='<h2>'+u.subject+'</h2><p>'+u.desc+'</p><h4>מה לומדים</h4><ul>'+u.list.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>לפני ההרשמה</h4><p>'+u.note+'</p><h4>מסמכים וקישורים</h4>'+u.links.map(([t,h])=>'<a class="dlg__link" href="'+h+'" target="_blank" rel="noopener">'+t+arrow+'</a>').join('')+'<p class="dlg__note">'+DISCLAIMER+'</p>'
  dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-open],[data-add],[data-pick],[data-topic],.rail__hit');if(!t)return
  if(t.dataset.go){if(dlg.open)dlg.close();goStop(ORDER.indexOf(t.dataset.go))}
  else if(t.dataset.open)openDetails(t.dataset.open)
  else if(t.dataset.add)toggle(t.dataset.add)
  else if(t.dataset.pick)toggle(t.dataset.pick)
  else if(t.dataset.topic){topic=+t.dataset.topic;renderTopics();renderTable()}
  else goStop(+t.dataset.i)})

/* ---------- scroll choreography ---------- */
const hero=$('.hero'),far=$('.hz-far'),stopsSec=$('#stops'),track=$('#track'),dot=$('#railDot')
if(swipe){stopsSec.removeAttribute('data-sc-act');stopsSec.classList.add('swipe')}
if(reduce){hero.querySelectorAll('[data-sc-cue]').forEach(n=>n.removeAttribute('data-sc-cue'));hero.removeAttribute('data-sc-act');stopsSec.removeAttribute('data-sc-act');hero.querySelector('[data-sc-stage]').style.height='100svh'}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
const pinP=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))}
function stopFrac(i){
  const over=Math.max(1,track.scrollWidth-innerWidth),r0=stops[0].getBoundingClientRect().right
  return clamp((r0-stops[i].getBoundingClientRect().right)/over)}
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

let ticking=false
function frame(){
  ticking=false
  const vw=innerWidth,vh=innerHeight,phone=vw<760
  /* hero: the big horizon pushes in, then shrinks and docks into the rail */
  const hp=reduce?0:pinP(hero)
  const bw=vw/5,bh=bw*.33
  /* where each campus starts on the first screen: desktop one deep row, phone three rows north to south */
  function start(i){
    if(phone){
      const s=2.2,w=bw*s,h=bh*s,g=Math.max(14,vw*.04),row=[0,0,1,1,2][i]
      const x=i===4?(vw-w)/2:(i%2===0?vw-g-w:g)
      const yb=Math.max(vh*.52,400)+row*(h+58)
      return {x,y:yb-h,s,o:1}}
    const back=i%2===1,s=back?1.12:1.48,w=bw*s,h=bh*s
    const cx=vw-(i+.5)*bw,yb=vh*(back?.79:.85)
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
  pagerBtns.forEach((b,i)=>b.setAttribute('aria-current',Math.round(pos)===i?'true':'false'))
  railSegs.forEach((g,i)=>{g.classList.toggle('inked',drawn[i]>.85);g.classList.toggle('here',Math.round(pos)===i)})
  dot.style.transform='translate3d('+(vw-(100+200*pos)/1000*vw).toFixed(1)+'px,0,0)'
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
  ys.push($('.ways').getBoundingClientRect().top+scrollY,$('#compare').getBoundingClientRect().top+scrollY)
  return [...new Set(ys.map(Math.round))].sort((a,b)=>a-b)}
let wheelLock=false,quiet=0,target=null
function release(){clearTimeout(quiet);quiet=setTimeout(()=>{if(target===null||Math.abs(scrollY-target)<3){wheelLock=false;target=null}else release()},170)}
addEventListener('wheel',e=>{
  if(reduce||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||dlg.open)return
  const ys=snapYs(),cmp=ys[ys.length-1],y=scrollY,down=e.deltaY>0
  if(y>cmp+3||(down&&y>=cmp-3))return            /* inside the comparison: free reading */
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
addEventListener('touchstart',e=>{if(e.touches.length===1){tY=e.touches[0].clientY;tX=e.touches[0].clientX;tStart=scrollY}},{passive:true})
addEventListener('touchend',e=>{
  if(reduce||tY===null||dlg.open)return
  const ct=e.changedTouches[0],dy=tY-(ct?ct.clientY:tY),dx=tX-(ct?ct.clientX:tX);tY=null
  if(Math.abs(dy)<36||Math.abs(dx)>Math.abs(dy))return
  let last=scrollY,t=setInterval(()=>{if(Math.abs(scrollY-last)>.5){last=scrollY;return}clearInterval(t)
    if(Math.abs(scrollY-tStart)>3)return              /* the browser already moved a step */
    const ys=snapYs(),cmp=ys[ys.length-1],y=scrollY,down=dy>0
    if(y>cmp+3||(down&&y>=cmp-3))return
    const next=down?ys.find(v=>v>y+3):[...ys].reverse().find(v=>v<y-3)
    if(next!==undefined)scrollTo({top:next,behavior:'smooth'})},90)
},{passive:true})
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);track.addEventListener('scroll',req,{passive:true})
window.addEventListener('load',req);req()
})()
