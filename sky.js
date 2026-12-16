/* Line-art skylines of each campus' landmark buildings (viewBox 200x60, ground at y=56) */
const skySvg=(body,title)=>'<svg viewBox="0 0 200 60" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"><title>'+title+'</title>'+body+'<path d="M0 56.5H200" stroke-width="1.4"/></svg>'
const F='fill="currentColor" fill-opacity=".16"'
const lines=(x1,x2,y1,y2,step,dir)=>{let s='';if(dir==='h'){for(let y=y1;y<=y2;y+=step)s+='M'+x1+' '+y+'H'+x2}else{for(let x=x1;x<=x2;x+=step)s+='M'+x+' '+y1+'V'+y2}return '<path d="'+s+'" stroke-width=".5" opacity=".8"/>'}
const SKY={
/* Technion: slab cluster on the Carmel slope, Churchill Auditorium vault, cable-car station + pylon */
technion:skySvg(
'<path d="M0 52Q20 44 40 46" stroke-width=".6" opacity=".6"/>'+
'<path d="M4 56V32H20V56M22 56V24H38V56M40 56V36H58V56" '+F+'/>'+lines(6,18,35,53,3,'h')+lines(24,36,27,53,3,'h')+lines(42,56,39,53,3,'h')+
'<path d="M64 56V45H128V56" '+F+'/><path d="M67 45Q96 31 125 45Z" '+F+'/>'+lines(72,120,40,45,6,'v')+
'<path d="M134 56V46H156V56M134 46Q145 37 156 46" '+F+'/>'+
'<path d="M166 56L170 12L174 56M167 42H173M168 28H172M166.5 50L173 34M173.5 50L167 34" stroke-width=".8"/>'+
'<path d="M170 12L200 30M170 13L145 3" stroke-width=".5"/><path d="M186 21.5V24M182 24H190V30H182Z" '+F+' stroke-width=".8"/>','הטכניון: אודיטוריום צ׳רצ׳יל והרכבלית'),
/* BGU: Mexico Bridge, Aranne Library (sawtooth roof + twin tower), biotech cube, desert dunes */
bgu:skySvg(
'<path d="M0 52Q30 47 60 52T120 51T200 50" stroke-width=".6" opacity=".6"/>'+
'<path d="M2 38Q31 34 60 38M2 44H60" stroke-width="1"/><path d="M4 56L10 44L16 56L22 44L28 56L34 44L40 56L46 44L52 56L58 44" stroke-width=".7"/>'+lines(6,58,38,44,4,'v')+
'<path d="M68 56V38H162V56" '+F+'/><path d="M68 38'+Array.from({length:12},(_,i)=>'L'+(72+i*8)+' 33L'+(76+i*8)+' 38').join('')+'L162 38" '+F+'/>'+
'<path d="M107 56V22H123V56" '+F+'/><path d="M115 22V56" stroke-width=".6"/>'+lines(72,158,43,53,5,'h').replace('opacity=".8"','opacity=".4"')+
'<path d="M170 56V47H196V56" '+F+'/><path d="M168 47V28H198V47Z" '+F+'/>'+lines(171,195,28,47,3,'v'),'בן־גוריון: ספריית ארן וגשר מקסיקו'),
/* Bar-Ilan: Wohl Centre (Libeskind), the campus tower, Jewish Heritage Center blades, city behind */
biu:skySvg(
'<path d="M62 56V30H72V56M176 56V22H190V56M192 56V34H200" stroke-width=".5" opacity=".45"/>'+
'<path d="M8 56V24L13 21L50 34L60 31L60 44L48 45L48 56Z" '+F+'/><path d="M18 30L26 38M30 34L36 42M40 37L44 44M20 44L27 50" stroke-width=".7"/>'+
'<path d="M92 56V16H101V56" '+F+'/><path d="M87 9H106L103 16H90Z" '+F+'/><path d="M89 12H104M96.5 9V2" stroke-width=".7"/><path d="M94 18V36H99V18" stroke-width=".5"/>'+
'<path d="M131 56L126 22M136 56L133 19M141 56L142 19M146 56L150 22" stroke-width="1.6"/><path d="M128 36H149M127 28H149" stroke-width=".5"/>'+
'<path d="M152 56V36H174V56" '+F+'/>'+lines(155,171,36,56,4,'v'),'בר־אילן: מרכז וואהל, המגדל ומרכז המורשת'),
/* Haifa: Eshkol Tower (Niemeyer) with rooftop mast, long main building, Carmel ridge, glass building */
haifa:skySvg(
'<path d="M0 50Q30 40 70 44T140 42T200 46" stroke-width=".6" opacity=".6"/>'+
'<path d="M14 56V47H111V56" '+F+'/>'+lines(18,108,47,56,6,'v')+
'<path d="M111 56V9H129V56" '+F+'/><path d="M115 9V56M125 9V56" stroke-width=".7"/>'+lines(115,125,12,54,2.6,'h')+
'<path d="M116 9V5H124V9M120 5V-1M118 1.5H122" stroke-width=".8"/>'+
'<path d="M136 56V44Q136 39 141 39H166V56" '+F+'/>'+lines(140,164,40,56,3,'v'),'אוניברסיטת חיפה: מגדל אשכול'),
/* Ariel: stone blocks, prow-like wedge building, Hecht Library (wedge + inverted cone), stone cylinder, Samarian hills */
ariel:skySvg(
'<path d="M0 50Q40 38 90 44T200 44" stroke-width=".6" opacity=".6"/>'+
'<path d="M6 56V38H38V56" '+F+'/>'+lines(9,35,41,53,4,'h')+
'<path d="M44 56V44H76V56" '+F+'/><path d="M44 44V33L86 29L77 44Z" '+F+'/>'+
'<path d="M90 56V44H138V56" '+F+'/><path d="M90 44V32L106 39V44" '+F+'/><path d="M106 56V40H118V56" stroke-width=".7"/>'+lines(108,116,40,56,3,'v')+
'<path d="M138 26H167L161 52H144Z" '+F+'/>'+lines(140,165,30,48,4.5,'h')+
'<path d="M173 56V36H184V56" '+F+'/><ellipse cx="178.5" cy="36" rx="5.5" ry="1.5" stroke-width=".8"/>','אריאל: ספריית הכט')
}
