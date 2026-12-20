/* Line-art skylines of each campus' landmark buildings.
   viewBox 200x60, ground at y=56.5. Three line weights: outline 1.1, structure .6, detail .4.
   Every mark is a stroked path, so the stop cards can ink them in with pathLength. */
const skySvg=(body,title)=>'<svg viewBox="0 0 200 60" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"><title>'+title+'</title>'+body+'<path d="M0 56.5H200" stroke-width="1.4"/></svg>'
const F='fill="currentColor" fill-opacity=".16"'
const r1=n=>Math.round(n*100)/100
/* hatching: horizontal or vertical rules inside a box */
const lines=(x1,x2,y1,y2,step,dir,w)=>{let s='';if(dir==='h'){for(let y=y1;y<=y2+.01;y+=step)s+='M'+x1+' '+r1(y)+'H'+x2}else{for(let x=x1;x<=x2+.01;x+=step)s+='M'+r1(x)+' '+y1+'V'+y2}return '<path d="'+s+'" stroke-width="'+(w||.45)+'" opacity=".85"/>'}
/* window grid: cols x rows small rectangles */
const wins=(x,y,cols,rows,w,h,gx,gy)=>{let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=r1(x+c*gx),b=r1(y+r*gy);s+='M'+a+' '+b+'h'+w+'v'+h+'h-'+w+'Z'}return '<path d="'+s+'" stroke-width=".4"/>'}
/* trees */
const cyp=(x,h)=>'<path d="M'+x+' 56.5V54M'+x+' 54C'+r1(x-2.1)+' '+r1(54-h*.35)+' '+r1(x-1.1)+' '+r1(54-h*.85)+' '+x+' '+r1(54-h)+'C'+r1(x+1.1)+' '+r1(54-h*.85)+' '+r1(x+2.1)+' '+r1(54-h*.35)+' '+x+' 54Z" '+F+' stroke-width=".6"/>'
const tree=(x,r)=>{const cy=r1(56.5-2.2-r);return '<path d="M'+x+' 56.5V'+r1(cy+r*.6)+'M'+r1(x-r)+' '+cy+'A'+r+' '+r+' 0 1 1 '+r1(x+r)+' '+cy+'A'+r+' '+r+' 0 1 1 '+r1(x-r)+' '+cy+'Z" '+F+' stroke-width=".6"/>'}
const olive=(x,r)=>{const b=r1(56.5-2.6),t=r1(b-r*1.5);return '<path d="M'+x+' 56.5C'+r1(x-.8)+' 55 '+r1(x+.7)+' 54 '+x+' '+b+'M'+x+' '+r1(b+.6)+'L'+r1(x+1.4)+' '+r1(b-.4)+'" stroke-width=".6"/><path d="M'+r1(x-r*1.5)+' '+b+'C'+r1(x-r*1.9)+' '+r1(b-r*.9)+' '+r1(x-r*.9)+' '+r1(t-r*.2)+' '+r1(x-r*.3)+' '+r1(t+r*.25)+'C'+r1(x)+' '+r1(t-r*.45)+' '+r1(x+r*1.2)+' '+r1(t-r*.3)+' '+r1(x+r*1.1)+' '+r1(t+r*.45)+'C'+r1(x+r*2)+' '+r1(t+r*.4)+' '+r1(x+r*1.9)+' '+r1(b+.2)+' '+r1(x+r*1.3)+' '+b+'Z" '+F+' stroke-width=".6"/>'}
const palm=(x,h)=>{const t=56.5-h,tx=x+1.2;let s='<path d="M'+x+' 56.5Q'+r1(x+1.6)+' '+r1(56.5-h/2)+' '+tx+' '+r1(t)+'" stroke-width=".8"/><path d="';
  [[-7,3],[-5,-1.5],[0,-3.5],[5,-1.5],[7,3],[-3,4.5],[3,4.5]].forEach(([dx,dy])=>{s+='M'+tx+' '+r1(t)+'Q'+r1(tx+dx*.5)+' '+r1(t-2.2+dy*.3)+' '+r1(tx+dx)+' '+r1(t+dy)});return s+'" stroke-width=".6"/>'}
/* a lattice pylon from (xb±wb) at the ground to (xt±wt) at ytop */
const pylon=(x,wb,wt,ytop,n)=>{const L=y=>r1(x-wt-(wb-wt)*(y-ytop)/(56.5-ytop)),R=y=>r1(x+wt+(wb-wt)*(y-ytop)/(56.5-ytop));
  let s='<path d="M'+L(56.5)+' 56.5L'+L(ytop)+' '+ytop+'H'+R(ytop)+'L'+R(56.5)+' 56.5" stroke-width=".9"/><path d="';
  for(let k=0;k<n;k++){const y1=r1(56.5-(56.5-ytop)*k/n),y2=r1(56.5-(56.5-ytop)*(k+1)/n);s+='M'+L(y1)+' '+y1+'L'+R(y2)+' '+y2+'M'+R(y1)+' '+y1+'L'+L(y2)+' '+y2+'M'+L(y2)+' '+y2+'H'+R(y2)}
  return s+'" stroke-width=".4"/>'}
const ridge=d=>'<path d="'+d+'" stroke-width=".5" opacity=".45"/>'

/* ---------------------------------------------------------------- Technion */
const vault=()=>{let s='';for(let i=1;i<8;i++){const t=i/8;s+='M'+r1(61+62*t)+' 44V'+r1(44-34*t*(1-t))}return '<path d="'+s+'" stroke-width=".4"/>'}
const SKY={
/* Technion: housing slabs on the Carmel slope, the obelisk, Churchill Auditorium vault, a domed pavilion, the cable car */
technion:skySvg(
'<path d="M2 56V30H16V56" '+F+'/><path d="M1 30H17" stroke-width=".7"/>'+wins(4,32.6,3,7,2.6,1.6,4,3.1)+
'<path d="M18 56V20.5H32V56" '+F+'/><path d="M17 20.5H33M23 20.5V18H27V20.5" stroke-width=".7"/>'+wins(20,23,3,9,2.6,1.6,4,3.1)+'<path d="M23 56V52.5H27V56" stroke-width=".5"/>'+
/* the obelisk: a slender fluted steel column on a white conical base, in a round plaza with bollards */
'<path d="M33.5 56.5H54.5" stroke-width=".5"/><path d="M35.2 56.5V55.2M38.4 56.5V55.2M49.6 56.5V55.2M52.8 56.5V55.2" stroke-width=".8"/>'+
'<path d="M41.5 56.5L42.2 50H45.8L46.5 56.5Z" stroke-width=".8"/>'+
'<path d="M42.45 50C42 38 42.55 22 43.15 6Q44 2.6 44.85 6C45.45 22 46 38 45.55 50Z" '+F+'/>'+
'<path d="M43.13 50 C42.88 38 43.19 22 43.52 6M43.75 50 C43.68 38 43.77 22 43.86 6M44.31 50 C44.40 38 44.29 22 44.17 6M44.93 50 C45.20 38 44.87 22 44.51 6" stroke-width=".3"/>'+
'<path d="M42.3 41H45.7M42.6 27H45.4M43 14H45" stroke-width=".25" opacity=".7"/>'+
tree(56,3)+
/* Churchill Auditorium */
'<path d="M60 56V44H124V56" '+F+'/><path d="M59 44H125M60 46H124" stroke-width=".6"/><path d="M61 44Q92 27 123 44Z" '+F+'/>'+vault()+
lines(64,120,46.8,52.6,4,'v',.5)+'<path d="M62 52.6H122" stroke-width=".5"/><path d="M84 56.5V54.6H100V56.5M86 54.6V53.2H98V54.6" stroke-width=".55"/>'+
cyp(128,13)+
/* domed pavilion */
'<path d="M132 56V47H153V56" '+F+'/><path d="M133 47Q142.5 37.5 152 47" '+F+'/><path d="M142.5 41.3V38.5" stroke-width=".6"/>'+lines(135.5,149.5,49,54.5,3.5,'v')+
cyp(157,10)+
/* cable car */
pylon(168,4.6,1.3,14,5)+'<path d="M164.5 14H171.5" stroke-width=".8"/>'+
'<path d="M168 14.2L200 26.6M168 14.2L128 1.5" stroke-width=".45"/><path d="M186 21.2V23.2" stroke-width=".6"/>'+
'<path d="M181.2 23.2H190.8V30.2H181.2Z" '+F+' stroke-width=".8"/><path d="M182.6 24.6H189.4V27.4H182.6ZM186 24.6V27.4" stroke-width=".4"/>',
'הטכניון: האובליסק, אודיטוריום צ׳רצ׳יל והרכבלית'),

/* ---------------------------------------------------------------- Ben-Gurion */
/* BGU: Mexico Bridge, Aranne Library (sawtooth roof, central tower), the louvred cube, palms and dunes */
bgu:skySvg(
(()=>{let top='M2 38',tr='';for(let x=2;x<=60;x+=4){const t=(x-2)/58,y=r1(38-10*t*(1-t));top+=(x===2?'':'L'+x+' '+y);tr+='M'+x+' '+y+'V46';if(x<60){const t2=(x+2-2)/58;tr+='M'+x+' 46L'+(x+2)+' '+r1(38-10*t2*(1-t2))+'L'+(x+4)+' 46'}}
  return '<path d="'+top+'L60 38" stroke-width="1"/><path d="M1 46H61" stroke-width="1.2"/><path d="M1 48.2H61" stroke-width=".6"/><path d="'+tr+'" stroke-width=".4"/>'+
  '<path d="M8 48.2V56.5M30 48.2V56.5M53 48.2V56.5" stroke-width="1"/><path d="M6.5 56.5H9.5M28.5 56.5H31.5M51.5 56.5H54.5" stroke-width=".6"/>'})()+
palm(63.5,15)+
'<path d="M68 56V38H162V56" '+F+'/><path d="M68 38'+Array.from({length:12},(_,i)=>'L'+(72+i*8)+' 33L'+(76+i*8)+' 38').join('')+'L162 38" '+F+'/>'+
'<path d="M70 42.5H104M70 46.5H104M124 42.5H160M124 46.5H160" stroke-width=".45"/>'+lines(72,100,48.5,56,4,'v',.4)+lines(128,158,48.5,56,4,'v',.4)+
'<path d="M106 56V21H122V56" '+F+'/><path d="M104.6 21H123.4" stroke-width=".7"/>'+lines(108,120,23,36,2,'v',.4)+'<path d="M108 39H120V56" stroke-width=".55"/><path d="M111 56V49H117V56" stroke-width=".5"/>'+
palm(164.5,13)+
'<path d="M170 56V48H196V56" '+F+'/><path d="M167 48V27H199V48Z" '+F+'/><path d="M166 27H200" stroke-width=".7"/>'+lines(169.5,196.5,29,46,2.7,'v',.4)+lines(172,194,50,56,4.4,'v',.4),
'בן־גוריון: ספריית ארן וגשר מקסיקו'),

/* ---------------------------------------------------------------- Bar-Ilan */
/* Bar-Ilan: Wohl Centre (Libeskind), the campus tower, the Jewish Heritage blades, Ramat Gan towers behind */
biu:skySvg(
'<path d="M62 56V30H72V56M176 56V22H190V56M192 56V34H200" stroke-width=".5" opacity=".4"/>'+lines(64,70,33,53,3,'h',.3).replace('opacity=".85"','opacity=".3"')+lines(178,188,25,53,3,'h',.3).replace('opacity=".85"','opacity=".3"')+
'<path d="M6 56V25L13 21L51 33.5L60 30.8V44.2L48 45.2V56Z" '+F+'/><path d="M13 21V56M48 45.2V35" stroke-width=".55"/>'+
'<path d="M17 28L24 36M23 30.5L31 39M30 33L37 41M37 35.5L43 42M18 40L25 47M27 42.5L33 49M36 44L41 49" stroke-width=".55"/>'+lines(9,45,51,56,3,'v',.4)+
tree(76,3.4)+
'<path d="M91.5 56V16H101.5V56" '+F+'/><path d="M86.5 9H106.5L103.5 16H89.5Z" '+F+'/><path d="M88.5 12.5H104.5M96.5 9V3.2" stroke-width=".6"/>'+
lines(93.8,99.2,19,53,1.8,'v',.35)+'<path d="M94 56V51H99V56" stroke-width=".5"/>'+
tree(112,3)+cyp(118,11)+
'<path d="M131 56L126 22M136 56L133 19M141 56L142 19M146 56L150 22" stroke-width="1.6"/><path d="M127.4 30.5H148.6M126.4 25H149.4M128.8 39H147.6" stroke-width=".45"/>'+
'<path d="M152 56V36H174V56" '+F+'/><path d="M151 36H175" stroke-width=".7"/>'+wins(154.5,38.5,4,5,3,2.2,4.5,3.4),
'בר־אילן: מרכז וואהל, המגדל ומרכז המורשת'),

/* ---------------------------------------------------------------- Hebrew University */
/* Givat Ram: the computer science block, the stone-pilastered library hall, a slender tower, olive trees and an arched stone terrace */
huji:skySvg(
'<path d="M4 56V36H46V56" '+F+'/><path d="M3 36H47" stroke-width=".7"/>'+wins(7,39,9,3,2.8,2,4.4,4.2)+lines(4,46,52,56,3,'v',.4)+
cyp(50,12)+
'<path d="M56 56V34H122V56" '+F+'/><path d="M54.5 34H123.5M56 31.5H122" stroke-width=".7"/>'+lines(60,118,35.6,55,5.6,'v',.55)+'<path d="M80 56V50H98V56" stroke-width=".6"/>'+
tree(126,3)+
'<path d="M131 56V14H149V56" '+F+'/><path d="M129.5 14H150.5" stroke-width=".7"/>'+wins(133.2,17,4,9,2.4,1.8,3.6,4.2)+
olive(158,3)+
'<path d="M164 56V44H198V56" '+F+'/><path d="M163 44H199" stroke-width=".7"/><path d="M167 56V50.5A2.5 2.5 0 0 1 172 50.5V56M175 56V50.5A2.5 2.5 0 0 1 180 50.5V56M183 56V50.5A2.5 2.5 0 0 1 188 50.5V56M191 56V50.5A2.5 2.5 0 0 1 196 50.5V56" stroke-width=".6"/>'+lines(166,196,46,48.5,4,'v',.35),
'האוניברסיטה העברית: קמפוס גבעת רם'),

/* ---------------------------------------------------------------- Haifa */
/* Haifa: Niemeyer's long main building on pilotis, Eshkol Tower with its crown and mast, the Carmel pines */
haifa:skySvg(
cyp(7,10)+
'<path d="M12 52.2V44H110V52.2Z" '+F+'/><path d="M11 44H111" stroke-width=".7"/>'+lines(13,109,45.8,50.6,1.6,'h',.35)+lines(15,107,52.2,56.5,8,'v',.8)+
'<path d="M111.5 56V10H128.5V56" '+F+'/><path d="M115.5 10V56M124.5 10V56" stroke-width=".6"/>'+lines(111.5,128.5,12.6,54,2.6,'h',.35)+
'<path d="M109.5 10H130.5V6.6H109.5Z" '+F+' stroke-width=".8"/><path d="M112 6.6V4.4H128V6.6" stroke-width=".6"/><path d="M120 4.4V.8" stroke-width=".6"/><path d="M117 56V52H123V56" stroke-width=".5"/>'+
tree(133.5,2.6)+
'<path d="M137 56V44Q137 39 142 39H167V56" '+F+'/><path d="M137 46.5H167M137 51.5H167" stroke-width=".45"/>'+lines(141,165,39.6,56,3,'v',.35)+
cyp(171,9)+'<path d="M175 56V48H197V56" '+F+'/>'+wins(177.5,50,4,2,3,1.8,4.8,3),
'אוניברסיטת חיפה: מגדל אשכול והבניין הראשי'),

/* ---------------------------------------------------------------- Ariel */
/* Ariel: stone-clad blocks, the prow building, the library (wedge + inverted cone), a stone drum, olive trees, Samarian hills */
ariel:skySvg(
'<path d="M5 56V37H38V56" '+F+'/><path d="M4 37H39" stroke-width=".7"/>'+lines(5,38,39.5,54,2.5,'h',.3)+wins(8.5,40,5,4,3,2.2,6,3.6)+
olive(41.5,2.8)+
'<path d="M46 56V44H77V56" '+F+'/><path d="M46 44V33L87 29L78 44Z" '+F+'/><path d="M48 35.4L84 31.6" stroke-width=".45"/>'+lines(50,74,47,56,4,'v',.4)+
'<path d="M90 56V44H138V56" '+F+'/><path d="M90 44V32L106 39V44" '+F+'/><path d="M106 56V40H118V56" stroke-width=".7"/>'+lines(108,116,40,56,2.6,'v',.4)+lines(120,136,46.5,54,2.5,'h',.3)+
'<path d="M138 26H167L161 52H144Z" '+F+'/><path d="M137 26H168" stroke-width=".8"/>'+lines(140,165,29.5,49,3.9,'h',.4)+'<path d="M152.5 26V52" stroke-width=".4"/><path d="M146 56.5V52H159V56.5" stroke-width=".6"/>'+
'<path d="M172.5 56V36H184.5V56" '+F+'/><path d="M172.5 36A6 1.6 0 1 0 184.5 36A6 1.6 0 1 0 172.5 36Z" stroke-width=".8"/>'+lines(175,182,39,54,3.5,'v',.35)+
olive(191,3.2),
'אריאל: ספריית הכט וקמפוס האבן')
}
