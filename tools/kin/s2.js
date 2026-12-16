// 12-16 run: Series 2 Part 1 (scene s2; query b=salon|gym, went=1 -> "we went with") and the GLOW-UP reach reel (scene glow)
const S2B=q.get('b')||'salon', S2WENT=q.get('went')==='1';
const BR={
 salon:{name:'LUNE',full:'LUNE HAIR STUDIO',kind:'A HAIR SALON',letter:'A',acc:'#E7A1B0',c:[['#E7A1B0','Rose'],['#FFF3EA','Cream'],['#3B1631','Plum']],
  names:['Hair Point','Glam Spot','Style Zone','Cut & Go'],hA:'DARK & LUXE',hB:'SOFT & BRIGHT'},
 gym:{name:'FORGE 24',full:'FORGE 24 GYM',kind:'A GYM',letter:'B',acc:'#C6FF3D',c:[['#C6FF3D','Volt'],['#151812','Carbon'],['#8A94A6','Steel']],
  names:['Fit Zone','Power Gym','Muscle Hub','Gym Pro'],hA:'DARK & LOUD',hB:'CLEAN & BRIGHT'}};
const BB=BR[S2B];
function luneLogo(cx,cy,s,p,col,bgc='#3B1631'){ // filled crescent + spark, pops in
 const e=eo(cl(p*1.5));if(e<=0)return;x.save();x.translate(cx,cy);x.scale(e,e);x.shadowColor=col;x.shadowBlur=30*s;
 x.fillStyle=col;x.beginPath();x.arc(0,0,100*s,0,7);x.fill();x.shadowBlur=0;x.fillStyle=bgc;x.beginPath();x.arc(42*s,-30*s,86*s,0,7);x.fill();
 const e3=cl(p*2.2-1.1);if(e3>0){x.globalAlpha=e3;x.fillStyle=col;const sx=78*s,sy=-62*s,r=26*s*e3;x.beginPath();x.moveTo(sx,sy-r);x.quadraticCurveTo(sx,sy,sx+r,sy);x.quadraticCurveTo(sx,sy,sx,sy+r);x.quadraticCurveTo(sx,sy,sx-r,sy);x.quadraticCurveTo(sx,sy,sx,sy-r);x.fill()}
 x.restore();x.globalAlpha=1}
function forgeLogo(cx,cy,s,p,col){x.save();x.strokeStyle=col;x.lineWidth=9*s;x.lineJoin='round';x.lineCap='round';x.shadowColor=col;x.shadowBlur=24*s;
 const pts=[];for(let k=0;k<=6;k++){const a=Math.PI/6+k*Math.PI/3;pts.push([cx+Math.cos(a)*110*s,cy+Math.sin(a)*110*s])}x.restore();line(pts,cl(p*1.5),col,9*s);
 const e=cl(p*2-0.7);if(e>0){x.save();x.globalAlpha=e;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=20;
  x.fillRect(cx-62*s,cy-8*s,124*s,16*s);[-1,1].forEach(d=>{x.fillRect(cx+d*62*s-(d>0?0:22*s),cy-36*s,22*s,72*s);x.fillRect(cx+d*84*s-(d>0?0:12*s),cy-24*s,12*s,48*s)});x.restore()}x.globalAlpha=1}
function s2Logo(cx,cy,s,p){S2B==='salon'?luneLogo(cx,cy,s,p,BB.acc,'#3B1631'):forgeLogo(cx,cy,s,p,BB.acc)}
// homepages drawn in phone space 340x700
function luneA(W,H,t){x.fillStyle='#1b0c17';x.fillRect(0,0,W,H);statusBar(W,'9:41','#f6e7ee');
 const g=x.createRadialGradient(250,230,10,250,230,240);g.addColorStop(0,'rgba(231,161,176,.38)');g.addColorStop(1,'rgba(231,161,176,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 txt('LUNE',22,72,24,'#E7A1B0','IB');txt('Book · Menu · Visit',190,72,12,'rgba(246,231,238,.6)','I');
 x.save();x.translate(0,0);luneLogo(250,220,0.55,1,'#d9b36c','#5e3c49');x.restore();
 txt('Your hair,',22,320,38,'#fff','IB');txt('your hour.',22,366,38,'#d9b36c','IB');txt('Open late. Book in three taps.',22,400,14,'rgba(246,231,238,.7)','I');
 const pul=1+0.04*Math.sin(t*8);x.save();x.translate(100,450);x.scale(pul,pul);rr(-78,-24,156,48,24,'#d9b36c',null);txt('Book a chair',0,7,16,'#1b0c17','IB','center');x.restore();
 ['Blow-dry','Colour','Bridal'].forEach((n,j)=>{rr(16+j*106,500,98,130,16,'#2a1524','rgba(217,179,108,.45)',2);x.fillStyle=['#E7A1B0','#b07aa1','#d9b36c'][j];x.beginPath();x.arc(65+j*106,545,24,0,7);x.fill();txt(n,65+j*106,605,14,'#fff','I','center')})}
function luneB(W,H,t){x.fillStyle='#FFF3EA';x.fillRect(0,0,W,H);statusBar(W,'9:41','#3B1631');
 rr(14,40,W-28,44,22,'#fff',null);txt('lune',32,70,20,'#3B1631','IB');txt('book · menu',220,70,12,'#9a6a7a','I');
 x.fillStyle='#F7C9D2';x.beginPath();x.arc(240,210,82+4*Math.sin(t*2),0,7);x.fill();luneLogo(240,210,0.45,1,'#3B1631','#F7C9D2');
 txt('Soft',22,320,40,'#3B1631','IB');txt('hair days.',22,366,40,'#c2185b','IB');txt('Walk in tired. Walk out glowing.',22,400,14,'#7a4a5a','I');
 rr(22,426,156,48,24,'#3B1631',null);txt('Book now',100,457,16,'#fff','IB','center');
 ['Blow-dry','Colour','Nails'].forEach((n,j)=>{rr(16+j*106,500,98,130,26,'#fff',null);x.fillStyle=['#F7C9D2','#e1bee7','#ffd8c2'][j];x.beginPath();x.arc(65+j*106,545,24,0,7);x.fill();txt(n,65+j*106,605,14,'#3B1631','I','center')})}
function forgeA(W,H,t){x.fillStyle='#0b0d09';x.fillRect(0,0,W,H);statusBar(W,'9:41','#eaffd0');txt('FORGE 24',22,72,22,'#C6FF3D','IB');txt('Plans · Classes',200,72,12,'#9fb08a','I');
 forgeLogo(250,210,0.5,1,'#C6FF3D');txt('NO EXCUSES',22,320,36,'#fff','IB');txt('AFTER 9PM.',22,362,36,'#C6FF3D','IB');txt('Open 24 hours. Join online.',22,396,14,'#9fb08a','I');
 const pul=1+0.04*Math.sin(t*8);x.save();x.translate(100,446);x.scale(pul,pul);rr(-78,-24,156,48,8,'#C6FF3D',null);txt('Start a trial',0,7,16,'#0b0d09','IB','center');x.restore();
 ['HIIT','Strength','Boxing'].forEach((n,j)=>{rr(16+j*106,500,98,130,10,'#161b12','#2a3322',2);txt(n,65+j*106,575,15,'#fff','IB','center')})}
function forgeB(W,H,t){x.fillStyle='#f5f7f2';x.fillRect(0,0,W,H);statusBar(W,'9:41','#151812');rr(14,40,W-28,44,22,'#fff',null);txt('forge 24',32,70,19,'#151812','IB');txt('plans · join',220,70,12,'#6b7280','I');
 x.fillStyle='#e7ffc0';x.beginPath();x.arc(240,210,82,0,7);x.fill();forgeLogo(240,210,0.42,1,'#151812');
 txt('Strong',22,320,40,'#151812','IB');txt('starts here.',22,366,40,'#4c8a00','IB');txt('Friendly coaches. Book a free trial.',22,400,14,'#6b7280','I');
 rr(22,426,156,48,24,'#151812',null);txt('Book a trial',100,457,16,'#fff','IB','center');
 ['Yoga','Strength','Spin'].forEach((n,j)=>{rr(16+j*106,500,98,130,26,'#fff',null);x.fillStyle=['#e7ffc0','#dbeafe','#fde68a'][j];x.beginPath();x.arc(65+j*106,545,24,0,7);x.fill();txt(n,65+j*106,605,14,'#151812','I','center')})}
const HA=S2B==='salon'?luneA:forgeA, HB=S2B==='salon'?luneB:forgeB;
function foot2(s,p,col=PE,size=58){tp0();txt(s,540,1590,size,col,'IB','center',cl(p*4))}
function S2(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 for(let j=0;j<5;j++)rr(160+j*156,200,140,14,7,j===0?LI:DIM,null);txt('PART 1 / 5',540,275,54,WH,'IB','center');txt('SERIES 2 · BUILT FROM ZERO',540,330,30,PE,'IB','center');
 const ac=BB.acc;
 if(i===0){slam('FROM ZERO',540,560,150,WH,k+0.2);camS(t,p);txt(BB.kind.replace('A ','')+'?',540,700,64,ac,'IB','center',cl(p*3));
  for(let j=0;j<9;j++)line([[150+j*97.5,780],[150+j*97.5,1000]],cl(p*3-j*.1),'rgba(196,160,255,.25)',2);foot2('BRAND · LOGO · WEBSITE',p,PE,46);return}
 if(i===1){txt('LAST SERIES',540,460,58,PE,'IB','center',cl(k*4));camS(t,p);const e=eo(cl(p*2.5));x.save();x.globalAlpha=e;phone(540,860,0.62,(X,Y,W,H)=>homeA(0,0,W,H,t));x.restore();
  x.globalAlpha=e;rr(700,560,250,90,45,GO,null);txt('DONE ✓',825,620,42,'#0b0716','IB','center');x.globalAlpha=1;foot2('KETTLE 71 · A CAFÉ, BUILT IN 5 PARTS',p,GO,44);return}
 if(i===2){const e=eo(cl(p*3));badge(540,580,BB.letter,ac,e,1.6+0.06*Math.sin(t*8));slam(S2WENT?'WE WENT WITH '+BB.letter:'YOU PICKED '+BB.letter,540,820,96,WH,k);txt(BB.kind,540,920,64,ac,'IB','center',e);if(!S2WENT)burst(540,580,(p-0.1)*1.3,ac,PE,40,600);return}
 if(i===3){const e=eo(cl(p*3));camS(t,p);rr(170,480+(1-e)*200,740,600,36,'#120a22',LI,4);x.globalAlpha=e;txt('THE BRIEF',220,565+(1-e)*200,40,PE,'IB');
  const rows=[[S2B==='salon'?'Hair salon · Dubai':'Gym · Dubai',WH],['Name'],['Logo'],['Website']];
  rows.forEach((r,j)=>{const a=cl(p*5-0.6-j*.55);const y=660+j*100+(1-e)*200;if(j===0)txt(r[0],220,y,48,WH,'IB','left',a);else{txt(r[0],220,y,44,WH,'I','left',a);txt('none',860,y,42,RED,'IB','right',a)}});x.globalAlpha=1;return}
 if(i===4){txt('THE NAME',540,520,70,PE,'IB','center');const nm=BB.names;const kk=Math.min(3,Math.floor(p*4.4));
  nm.forEach((n,j)=>{if(j>kk)return;const y=680+j*115;txt(n,540,y,68,j<kk?DIM:WH,'IB','center');if(j<kk){x.strokeStyle=RED;x.lineWidth=8;x.beginPath();x.moveTo(320,y-24);x.lineTo(760,y-24);x.stroke()}});return}
 if(i===5){const e=eo(cl(p*2.5));x.save();x.translate(540,760);x.scale(0.6+0.4*e+0.02*Math.sin(t*6),0.6+0.4*e);x.shadowColor=ac;x.shadowBlur=60*e;
  if(S2B==='salon'){txt('LUNE',0,40,240,WH,'IB','center',e);txt('HAIR STUDIO',0,150,64,ac,'IB','center',e)}else{txt('FORGE',0,20,200,WH,'IB','center',e);txt('24',0,210,230,ac,'IB','center',e)}
  x.restore();x.shadowBlur=0;for(let j=0;j<24;j++){const a=j/24*6.283;const r=120+p*520;x.globalAlpha=1-p;x.fillStyle=j%2?ac:LI;x.beginPath();x.arc(540+Math.cos(a)*r,760+Math.sin(a)*r*.7,8,0,7);x.fill()}x.globalAlpha=1;return}
 if(i===6){txt('THE COLOURS',540,520,70,PE,'IB','center');BB.c.forEach(([c,n],j)=>{const e=eo(cl(p*3-j*.45));const X=180+j*250,Y=620+(1-e)*-400;
  x.globalAlpha=e;rr(X,Y,220,320,30,c,'rgba(255,255,255,.4)',3);txt(n,X+110,Y+380,42,WH,'IB','center');txt(c,X+110,Y+430,28,DIM,'I','center');x.globalAlpha=1});return}
 if(i===7){const bgc=S2B==='salon'?'#3B1631':'#151812';x.fillStyle=bgc;x.beginPath();x.arc(540,760,270*eo(cl(p*5)),0,7);x.fill();x.strokeStyle=ac;x.lineWidth=6;x.beginPath();x.arc(540,760,250*eo(cl(p*3)),0,7*eo(cl(p*2)));x.stroke();
  s2Logo(540,750,1.1,cl(p*1.8));txt(BB.full,540,1120,52,WH,'IB','center',cl(p*3-1.4));return}
 if(i===8){const e=eo(cl(p*2.5));const off=(1-e)*500;txt('PART 2 · THE HOMEPAGE',540,450,46,PE,'IB','center',e);
  phone(285-off,850,0.62,(X,Y,W,H)=>HA(W,H,t));phone(795+off,850,0.62,(X,Y,W,H)=>HB(W,H,t));badge(285,560,'A',GO,e,1);badge(795,560,'B',ac==='#C6FF3D'?ac:'#F7C9D2',e,1);foot2('YOU CHOOSE',p,WH,60);return}
 if(i===9){const e=eo(cl(p*2));camS(t,p);phone(540,800,0.74+0.16*e,(X,Y,W,H)=>HA(W,H,t));badge(170,500,'A',GO,1,1+0.06*Math.sin(t*8));foot2('A · '+BB.hA,p,GO,62);return}
 if(i===10){const e=eo(cl(p*2));camS(t,p);phone(540,800,0.74+0.16*e,(X,Y,W,H)=>HB(W,H,t));badge(910,500,'B',ac==='#C6FF3D'?ac:'#F7C9D2',1,1+0.06*Math.sin(t*8));foot2('B · '+BB.hB,p,ac==='#C6FF3D'?ac:'#F7C9D2',62);return}}

// ===== GLOW-UP reach reel: same made-up bakery site, ugly -> designed, section by section
function oldSite(W,H,t){x.fillStyle='#ffffff';x.fillRect(0,0,W,H);
 x.fillStyle='#0000aa';x.fillRect(0,0,W,90);txt('~*~ CRUMB & CO BAKERY ~*~',W/2,40,17,'#ffff00','serif','center');txt('Home | About | Menu | Contact',W/2,72,13,'#ffffff','serif','center');
 const mq=(t*90)%(W+260);txt('WELCOME TO OUR WEBSITE!!! FRESH BREAD!!!',W-mq,118,15,'#ff0000','serif');
 x.fillStyle='#c0c0c0';x.fillRect(40,140,W-80,170);x.strokeStyle='#808080';x.lineWidth=3;x.strokeRect(40,140,W-80,170);txt('[ image ]',W/2,232,18,'#606060','serif','center');
 txt('Click here to download our menu',W/2,350,15,'#0000ee','serif','center');x.fillStyle='#0000ee';x.fillRect(60,354,W-120,1.5);txt('(menu_2019.pdf, 14 MB)',W/2,374,12,'#555','serif','center');
 ['Croissant','Sourdough','Cinnamon roll','Cookies'].forEach((n,j)=>txt('• '+n,30,420+j*30,15,'#000','serif'));
 rr(90,560,160,40,0,'#dddddd','#888',2);txt('Call us to order',170,586,14,'#000','serif','center');txt('Best viewed in 1024x768',W/2,650,11,'#999','serif','center')}
function newSite(W,H,t){x.fillStyle='#fbf3e8';x.fillRect(0,0,W,H);
 rr(14,18,W-28,58,29,'#fff',null);txt('Crumb & Co.',34,54,20,'#3a2418','IB');rr(W-118,30,90,34,17,'#3a2418',null);txt('Order',W-73,53,14,'#fff','IB','center');
 txt('Baked at five.',24,124,30,'#3a2418','IB');txt('Warm by seven.',24,160,30,'#d2713a','IB');
 const g=x.createLinearGradient(0,180,0,320);g.addColorStop(0,'#f6c48a');g.addColorStop(1,'#e8955a');rr(20,180,W-40,140,24,g,null);
 x.fillStyle='#fff3e0';x.beginPath();x.ellipse(W/2,262,92,38,0,0,7);x.fill();x.strokeStyle='#d2713a';x.lineWidth=4;for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(W/2+k*30-12,240);x.lineTo(W/2+k*30+12,282);x.stroke()}
 for(let k=0;k<3;k++){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;x.beginPath();for(let j=0;j<=14;j++){const yy=228-j*3.5;const xx=W/2-40+k*40+Math.sin(j*0.5+t*4+k)*6;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()}
 txt("Today's bakes",24,360,18,'#3a2418','IB');
 [['Croissant','#f0b46a'],['Sourdough','#c98b4e'],['Cinnamon roll','#e3a15e'],['Cookies','#b97a3f']].forEach(([n,c],j)=>{const X=20+(j%2)*154,Y=376+Math.floor(j/2)*86;rr(X,Y,146,76,18,'#fff',null);x.fillStyle=c;x.beginPath();x.arc(X+34,Y+38,20,0,7);x.fill();txt(n,X+62,Y+44,13,'#3a2418','IB')});
 const pul=1+0.035*Math.sin(t*7);x.save();x.translate(W/2,600);x.scale(pul,pul);rr(-130,-28,260,56,28,'#d2713a',null);txt('Order for pickup',0,8,17,'#fff','IB','center');x.restore();
 txt('Open daily · 7am to 7pm',W/2,660,12,'#9a7a62','I','center')}
const GSEC=[[0,130],[130,330],[330,550],[550,700]];
function glowSite(W,H,t,qs){oldSite(W,H,t);GSEC.forEach(([y0,y1],j)=>{const qq=cl(qs[j]);if(qq<=0)return;const ew=W*eo(qq);x.save();x.beginPath();x.rect(0,y0,ew,y1-y0);x.clip();newSite(W,H,t);x.restore();
  if(qq<1){x.save();x.shadowColor='#fff';x.shadowBlur=30;x.fillStyle='#fff';x.fillRect(ew-3,y0,6,y1-y0);x.restore();for(let k=0;k<6;k++){x.globalAlpha=0.8;x.fillStyle=k%2?PE:'#fff';x.beginPath();x.arc(ew+((k*37)%20)-10,y0+((k*53+t*400)%(y1-y0)),3+(k%3),0,7);x.fill()}x.globalAlpha=1}})}
function splitSite(W,H,t,s){newSite(W,H,t);const ew=W*s;x.save();x.beginPath();x.rect(0,0,ew,H);x.clip();oldSite(W,H,t);x.restore();x.save();x.shadowColor='#fff';x.shadowBlur=24;x.fillStyle='#fff';x.fillRect(ew-3,0,6,H);x.restore();
 x.fillStyle='#fff';x.beginPath();x.arc(ew,H/2,22,0,7);x.fill();txt('‹ ›',ew,H/2+7,20,'#3a2418','IB','center')}
function GLOW(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 const S=1.25,CY=920;
 const sec=j=>i>j+1?1:i===j+1?p:0; // beat j+1 wipes section j
 const top=(a,b,col=WH,sz=86)=>{slam(a,540,330,sz,col,k);if(b)txt(b,540,410,40,PE,'IB','center',cl(k*4))};
 if(i===0){top('GLOW-UP','SAME BAKERY · SAME WORDS',PE,120);camS(t,p);phone(540,CY,S,(X,Y,W,H)=>oldSite(W,H,t));return}
 if(i>=1&&i<=4){const labs=['THE HEADER','THE PHOTO','THE MENU','THE BUTTON'];top(labs[i-1],'STEP '+i+' OF 4',WH,90);camS(t,p);phone(540,CY,S,(X,Y,W,H)=>glowSite(W,H,t,[sec(0),sec(1),sec(2),sec(3)]));return}
 if(i===5){top('BEFORE / AFTER','',PE,96);camS(t,p);const s=0.5+0.48*Math.sin(p*Math.PI*2.2+Math.PI/2);phone(540,CY,S,(X,Y,W,H)=>splitSite(W,H,t,s));return}
 if(i===6){top('RATE IT','1 TO 10',GR,120);camS(t,p);phone(540,CY,S,(X,Y,W,H)=>newSite(W,H,t));burst(540,CY-120,(p-0.05)*1.4,PE,GR,36,560);return}}
const _rS2=window.render;window.render=(t)=>{R==='s2'?S2(t):R==='glow'?GLOW(t):_rS2(t)};
