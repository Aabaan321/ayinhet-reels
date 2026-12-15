// 12-15 Kettle 71 Part 5 (scene k5). query v=A|B (which launch won), went=1 -> "we went with"
function loyal8(W,H,t,p,n0,n1){x.fillStyle='#0d0b14';x.fillRect(0,0,W,H);txt('KETTLE 71',20,40,18,GO,'IB');txt('Loyalty card',20,92,30,WH,'IB');
 rr(20,130,W-40,270,22,'#1a1424',GO,3);txt('Your stamps',40,172,16,'rgba(246,242,255,.7)','I');
 const f=n0+(n1-n0)*cl(p*1.15);const n=Math.floor(f);
 for(let j=0;j<8;j++){const cx=62+(j%4)*72,cy=232+Math.floor(j/4)*92;x.strokeStyle='rgba(212,166,74,.5)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,28,0,7);x.stroke();
  if(j<n||(j===n&&f>n)){const e=j<n?1:eo(cl((f-n)*2.2));const pop=1+0.25*Math.max(0,1-(f-j)*3)*(j<n?1:0);x.fillStyle=GO;x.beginPath();x.arc(cx,cy,26*e*pop,0,7);x.fill();txt('71',cx,cy+7,17,'#0d0b14','IB','center',e)}}
 txt(n>=8?'Card full':'Every cup earns a stamp',W/2,450,17,n>=8?GR:WH,'IB','center');
 if(n>=8){const a=eo(cl((f-8)*3+0.4));rr(30,480,W-60,110,20,'rgba(92,255,176,.14)',GR,3);txt('Next karak is on us',W/2,530,20,WH,'IB','center',a);txt('Show this at the counter',W/2,562,14,'rgba(246,242,255,.65)','I','center',a)}}
function cntK(W,H,t,p){countdown(W,H,t,p)}
function shot(cx,cy,s,fn){phone(cx,cy,s,fn)}
function priceCard(e){const Y=560+(1-e)*120;x.globalAlpha=e;rr(130,Y,820,560,40,'rgba(20,12,36,.95)',LI,4);
 txt('AYINHET WEBSITES',540,Y+90,40,PE,'IB','center');
 txt('One page',190,Y+200,48,WH,'IB');txt('from $99',890,Y+200,48,GO,'IB','right');txt('AED 349 · ₹9,999',190,Y+255,32,'rgba(246,242,255,.6)','I');
 x.strokeStyle='rgba(196,160,255,.3)';x.lineWidth=2;x.beginPath();x.moveTo(190,Y+305);x.lineTo(890,Y+305);x.stroke();
 txt('Basic site',190,Y+390,48,WH,'IB');txt('from $499',890,Y+390,48,GO,'IB','right');txt('AED 999 · ₹24,999',190,Y+445,32,'rgba(246,242,255,.6)','I');
 txt('as on ayinhet.com',540,Y+520,28,'rgba(246,242,255,.45)','I','center');x.globalAlpha=1}
function K5(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();for(let j=0;j<5;j++)rr(160+j*156,200,140,14,7,LI,null);txt('PART 5 / 5',540,275,54,WH,'IB','center');
 const win=KV,wc=win==='A'?GO:LI;const launch=(W,H,pp)=>win==='A'?loyal8(W,H,t,pp,0,6):cntK(W,H,t,pp);
 if(i===0){slam('LAUNCH DAY',540,420,118,PE,k);camS(t,p);phoneAt(540,960,0.78+0.05*eo(p),homeA,t);foot('KETTLE 71 · A CONCEPT BRAND',p,GO,44);return}
 if(i===1){txt('SO FAR',540,390,58,PE,'IB','center',cl(k*4));const items=[['NAME',(X,Y,W,H)=>{x.fillStyle='#141B3D';x.fillRect(0,0,W,H);kettle(170,300,1.3,1,SA);txt('KETTLE 71',170,470,40,WH,'IB','center')}],['HOMEPAGE',(X,Y,W,H)=>homeA(0,0,W,H,t)],['MENU',(X,Y,W,H)=>menuBuild(W,H,t,1,3,1)],['WHATSAPP',(X,Y,W,H)=>waChat(W,H,t,1)]];
  items.forEach(([lab,fn],j)=>{const a=eo(cl(p*4.2-j*0.75));if(a<=0)return;const cx=180+j*240,cy=740;x.save();x.globalAlpha=a;x.translate(0,(1-a)*80);phone(cx,cy,0.56,fn);txt(lab,cx,cy+270,30,j===3?WA:WH,'IB','center');x.restore();x.globalAlpha=1});return}
 if(i===2){const e=eo(cl(p*3));badge(540,560,win,wc,e,1.6+0.06*Math.sin(t*8));slam(KWENT?'WE WENT WITH '+win:'YOU PICKED '+win,540,790,96,WH,k);txt(win==='A'?'A LOYALTY CARD':'A PRE-ORDER COUNTDOWN',540,880,58,wc,'IB','center',e);if(!KWENT)burst(540,560,(p-0.1)*1.3,wc,PE,40,600);return}
 if(i===3){slam(win==='A'?'A STAMP FOR EVERY CUP':'THE CLOCK STARTS',540,395,win==='A'?78:86,GO,k);camS(t,p);phone(540,800,0.9,(X,Y,W,H)=>launch(W,H,p));foot(win==='A'?'RIGHT ON THEIR PHONE':'PRE-ORDER BEFORE IT OPENS',p,WH,52);return}
 if(i===4){slam(win==='A'?'CARD FULL':'DAY ONE: NO QUEUE',540,395,win==='A'?108:80,GR,k);camS(t,p);phone(540,800,0.9,(X,Y,W,H)=>win==='A'?loyal8(W,H,t,p,6,8.6):cntK(W,H,t,1));if(win==='A')burst(540,700,(p-0.45)*1.4,GO,GR,36,560);foot(win==='A'?'THE NEXT KARAK IS ON US':'THEIR CUP IS WAITING',p,PE,54);return}
 if(i===5){slam('WHAT WOULD IT COST?',540,420,84,PE,k);priceCard(eo(cl(p*2.5)));return}
 if(i===6){const e=eo(cl(p*2.5));slam('NEXT SERIES',540,420,112,WH,k);txt('WHAT DO WE BUILD FROM ZERO?',540,520,46,PE,'IB','center',e);const off=(1-e)*500;
  phone(285-off,840,0.64,(X,Y,W,H)=>salonSite(X,Y,W,H,t,0,1));phone(795+off,840,0.64,(X,Y,W,H)=>gymSite(X,Y,W,H,t,0,1));badge(110,620,'A',PE,e,0.85);badge(970,620,'B',GR,e,0.85);return}
 if(i===7){const e=eo(p*2);camS(t,p);phone(540,820,0.8+0.1*e,(X,Y,W,H)=>salonSite(X,Y,W,H,t,0,1));badge(150,520,'A',PE,1,1+0.06*Math.sin(t*8));foot('A · A HAIR SALON',p,PE,64);return}
 if(i===8){const e=eo(p*2);camS(t,p);phone(540,820,0.8+0.1*e,(X,Y,W,H)=>gymSite(X,Y,W,H,t,0,1));badge(930,520,'B',GR,1,1+0.06*Math.sin(t*8));foot('B · A GYM',p,GR,64);return}}
const _rK5=window.render;window.render=(t)=>{R==='k5'?K5(t):_rK5(t)};
