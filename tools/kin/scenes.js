// ---- kinetic typography + Kettle 71 part 2 scenes (appended to series.html helpers by build.sh)
// phone with content drawn in a fixed 340x700 coordinate space, scaled
function phone(cx,cy,s,inner){rr(cx-190*s,cy-380*s,380*s,760*s,46*s,'#120a22',LI,4);x.save();x.beginPath();x.roundRect(cx-170*s,cy-350*s,340*s,700*s,30*s);x.clip();x.translate(cx-170*s,cy-350*s);x.scale(s,s);inner(0,0,340,700);x.restore()}
const V=q.get('v')||'A', WENT=q.get('went')==='1', WA='#25D366';
function idx(t){let i=0;while(i<D.length-1&&t>=starts[i+1])i++;return i}
function shake(k,amt){return amt*Math.sin(k*90)*Math.max(0,1-k*4)}
function slam(s,X,Y,size,col,k,font='IB'){ // text that slams in from big to normal
 const e=eo(k*5);const sc=1+(1-e)*0.6;x.save();x.translate(X+shake(k,14),Y+shake(k+0.3,10));x.scale(sc,sc);x.globalAlpha=cl(0.55+k*8);
 x.font=`${size}px ${font}`;x.textAlign='center';x.lineWidth=size/9;x.strokeStyle='rgba(0,0,0,.55)';x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore();x.globalAlpha=1;x.textAlign='left'}
function burst(cx,cy,k,col1=PE,col2=LI,n=28,R=520){if(k<0||k>1)return;for(let j=0;j<n;j++){const a=j/n*6.283+j;const r=60+eo(k)*R*(0.6+0.4*((j*7)%5)/5);x.globalAlpha=1-k;x.fillStyle=j%2?col1:col2;x.beginPath();x.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,6+(j%3)*3,0,7);x.fill()}x.globalAlpha=1}
function tp0(){x.setTransform(1,0,0,1,0,0)}
function wrapC(s,X,Y,size,col,maxW,lh,a=1){x.font=`${size}px IB`;const ws=s.split(' ');let ln='',yy=Y;for(const w of ws){const tt=(ln+' '+w).trim();if(x.measureText(tt).width>maxW&&ln){txt(ln,X,yy,size,col,'IB','center',a);ln=w;yy+=lh}else ln=tt}txt(ln,X,yy,size,col,'IB','center',a)}
function tap(cx,cy,k){if(k<0||k>0.6)return;const r=10+k*160;x.globalAlpha=1-k/0.6;x.strokeStyle=WH;x.lineWidth=6;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(cx,cy,28,0,7);x.fill();x.globalAlpha=1}

// ===== real-estate hook (beats 0-1)
function HRE(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);cam(t,i,p);
 if(i===0){slam('STOP',540,560,230,RED,k);
  if(p>0.25)slam('SELLING OFF-PLAN',540,700,84,WH,(p-0.25)*D[0]);
  const q=cl((p-0.4)/0.25),cr=cl((p-0.72)/0.28);
  if(q>0){x.save();x.translate(540,900);x.rotate(cr*0.5);x.scale(1-cr*0.55,1-cr*0.55);x.globalAlpha=eo(q)*(1-cr*0.3);
   rr(-150,-120,300,240,18,'#f4f1ea',null);x.fillStyle='#d8d2c4';x.beginPath();x.moveTo(110,-120);x.lineTo(150,-80);x.lineTo(110,-80);x.closePath();x.fill();
   rr(-120,-90,120,46,8,RED,null);txt('PDF',-60,-56,34,WH,'IB','center');for(let j=0;j<4;j++)rr(-120,-20+j*34,240-(j%2)*60,14,7,'#cfc8b8',null);
   txt('brochure_final_v7.pdf',0,150,26,'#cfc8b8','I','center');x.restore();x.globalAlpha=1;
   if(cr>0){x.strokeStyle=RED;x.lineWidth=18;x.lineCap='round';const L=170*eo(cr*2);x.beginPath();x.moveTo(540-L,900-L);x.lineTo(540+L,900+L);x.moveTo(540+L,900-L);x.lineTo(540-L,900+L);x.stroke()}}
  tp0();txt('WITH A PDF',540,1460,64,PE,'IB','center',cl(p*3-0.6))}
 if(i===1){slam('WALK THE HOME',540,470,104,WH,k);
  const H0=[[300,1040],[300,760],[540,600],[780,760],[780,1040],[300,1040]];line(H0,cl(p*2),LI,7);
  line([[480,1040],[480,900],[600,900],[600,1040]],cl(p*2.4-0.6),PE,6);
  for(let j=0;j<2;j++)rect(350+j*330,800,70,70,cl(p*2.5-0.8),LI,5);
  const px=180+eo(cl(p*1.3))*360;person(px,1010,1.1,PE,1);
  tp0();txt("BEFORE IT'S BUILT",540,1460,62,PE,'IB','center',cl(p*3-0.3))}}

// ===== clinic hook (beats 0-1)
function HCL(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);cam(t,i,p);
 if(i===0){const cx=540,cy=700,R=230;x.strokeStyle=LI;x.lineWidth=10;x.beginPath();x.arc(cx,cy,R,0,6.283*eo(p*3));x.stroke();
  for(let h=0;h<12;h++){const a=h/12*6.283;x.globalAlpha=cl(p*4-h*0.05);x.fillStyle=WH;x.beginPath();x.arc(cx+Math.sin(a)*(R-34),cy-Math.cos(a)*(R-34),7,0,7);x.fill()}x.globalAlpha=1;
  const ha=-0.6+eo(cl(p*1.6))*(9/12*6.283+0.6)-6.283*0, ma=eo(cl(p*1.6))*6.283*3;
  x.lineCap='round';x.strokeStyle=WH;x.lineWidth=16;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(ha)*120,cy-Math.cos(ha)*120);x.stroke();
  x.strokeStyle=PE;x.lineWidth=9;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(ma)*180,cy-Math.cos(ma)*180);x.stroke();
  if(p>0.55){slam('9:00 PM',540,1060,110,WH,(p-0.55)*D[0])}
  tp0();const q=cl((p-0.3)*3);rr(160,1395,760,90,45,'rgba(255,92,122,.18)',RED,3);x.globalAlpha=q;x.fillStyle=RED;x.beginPath();x.arc(215,1440,14,0,7);x.fill();x.globalAlpha=1;txt('RECEPTIONIST: OFFLINE',560,1456,46,RED,'IB','center',q)}
 if(i===1){slam("YOUR CUSTOMERS",540,370,96,WH,k);if(p>0.3)slam("DON'T.",540,480,110,PE,(p-0.3)*D[1]);
  phone(540,830,0.85,(X,Y,W,H)=>{x.fillStyle='#0f0a1c';x.fillRect(X,Y,W,H);txt('11:48',X+W/2,Y+90,64,WH,'IB','center');
   const msgs=['Can I book for tomorrow?','Any slots on Monday?','Are you open Saturday?','How much is whitening?'];
   msgs.forEach((m,j)=>{const a=eo(cl(p*5-j*0.9));if(a<=0)return;const yy=Y+140+j*96+(1-a)*40;x.globalAlpha=a;rr(X+12,yy,W-24,84,18,'rgba(255,255,255,.14)',null);txt('New message',X+28,yy+30,20,LI,'IB');txt(m,X+28,yy+64,24,WH,'I');x.globalAlpha=1})});
  tp0();txt('11:48 PM',540,1460,60,PE,'IB','center',cl(p*3))}}

// ===== $99 one-page (all beats)
function pageMock(X,Y,W,H,p,t){x.fillStyle='#fffaf3';x.fillRect(X,Y,W,H);const st=n=>eo(cl(p*6-n));
 x.globalAlpha=st(0);rr(X+16,Y+20,W-32,36,18,'#fff',null);txt('your business',X+30,Y+44,15,'#e0663a','IB');x.globalAlpha=st(1);
 rr(X+16,Y+72,W-32,200,18,'#ffd9a8',null);txt('Hello,',X+32,Y+140,34,'#3a2418','IB');txt('neighbour.',X+32,Y+178,34,'#e0663a','IB');x.globalAlpha=st(2);
 for(let j=0;j<3;j++)rr(X+16,Y+290+j*26,W-32-j*50,14,7,'#e8ddd0',null);x.globalAlpha=st(3);rr(X+16,Y+380,150,44,22,'#e0663a',null);txt('Get in touch',X+34,Y+408,15,'#fff','IB');
 x.globalAlpha=st(4);for(let j=0;j<3;j++)rr(X+16+j*104,Y+450,94,110,14,['#f2c48e','#e8b27a','#d08a5a'][j],null);x.globalAlpha=1}
function L99(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);cam(t,i,p);
 if(i===0){txt('FROM',540,470,60,LI,'IB','center',cl(k*4));slam('$99',540,800,380,WH,k);burst(540,700,k*1.4);tp0();txt('USD',540,1460,56,PE,'IB','center',cl(k*3-0.5))}
 if(i===1){slam('ONE PAGE',540,370,110,WH,k);phone(540,790,0.9,(X,Y,W,H)=>pageMock(X,Y,W,H,p*1.4,t));tp0();txt('CUSTOM DESIGNED',540,1460,60,PE,'IB','center',cl(p*3-0.5))}
 if(i===2){slam('FORM + WHATSAPP',540,370,88,WH,k);phone(540,790,0.9,(X,Y,W,H)=>{x.fillStyle='#fffaf3';x.fillRect(X,Y,W,H);txt('Get in touch',X+24,Y+70,30,'#3a2418','IB');
   const flds=[['Name','Sam'],['Phone','+971 ...'],['Message','Do you do weekends?']];flds.forEach(([l,v],j)=>{txt(l,X+24,Y+120+j*96,16,'#7a5a48','I');rr(X+20,Y+130+j*96,W-40,50,12,'#fff','#e8ddd0',2);txt(v.slice(0,Math.floor(cl(p*3-j*0.45)*v.length)),X+36,Y+162+j*96,18,'#3a2418','I')});
   const wq=cl((p-0.55)/0.3),pul=1+0.06*Math.sin(t*10);x.save();x.translate(X+W/2,Y+480);x.scale(pul*eo(wq),pul*eo(wq));rr(-130,-36,260,72,36,WA,null);txt('WhatsApp us',0,10,26,'#fff','IB','center');x.restore();
   if(wq>0.5){x.globalAlpha=0.35*(1-((t*1.5)%1));x.strokeStyle=WA;x.lineWidth=4;x.beginPath();x.roundRect(X+W/2-130-((t*1.5)%1)*30,Y+444-((t*1.5)%1)*20,260+((t*1.5)%1)*60,72+((t*1.5)%1)*40,50);x.stroke();x.globalAlpha=1}});
  tp0();txt('ENQUIRIES STRAIGHT TO YOU',540,1460,50,PE,'IB','center',cl(p*3-0.5))}
 if(i===3){const url='yourbusiness.com',n=Math.floor(cl(p*1.8)*url.length);rr(110,620,860,140,70,'#fff',null);x.fillStyle='#2a7';x.beginPath();x.arc(190,690,20,0,7);x.fill();
  txt(url.slice(0,n),240,712,64,'#222','IB');if(Math.floor(t*3)%2===0){x.font='64px IB';rr(244+x.measureText(url.slice(0,n)).width,650,6,80,3,VI,null)}
  if(p>0.6)slam('YOURS.',540,1000,170,PE,(p-0.6)*D[3]);tp0();txt('YOUR OWN DOMAIN',540,1460,60,WH,'IB','center',cl(p*3))}
 if(i===4){slam('3–5 DAYS',540,440,150,WH,k);for(let d=0;d<5;d++){const X=130+d*170,a=eo(cl(p*2-d*0.2));rr(X,620+(1-a)*80,150,190,20,'#1a1030',LI,3);x.globalAlpha=a;txt('DAY',X+75,680+(1-a)*80,26,DIM,'I','center');txt(String(d+1),X+75,770+(1-a)*80,80,WH,'IB','center');x.globalAlpha=1;
   const c=cl(p*2.4-0.4-d*0.22);if(c>0){x.strokeStyle=GR;x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(X+40,880);x.lineTo(X+40+30*cl(c*2),880+30*cl(c*2));if(c>0.5)x.lineTo(X+70+50*cl((c-0.5)*2),910-60*cl((c-0.5)*2));x.stroke()}}
  tp0();txt('ABOUT THREE TO FIVE',540,1460,56,PE,'IB','center',cl(p*3-0.4))}
 if(i===5){txt('IN THE UAE',540,470,60,LI,'IB','center',cl(k*4));slam('AED 349',540,800,190,WH,k);burst(540,720,k*1.4,GO,PE);const a5=eo(cl((p-0.45)*3));rr(240,900+(1-a5)*60,600,100,50,'rgba(139,76,255,.3)',LI,3);txt('ONE-PAGE WEBSITE',540,966+(1-a5)*60,44,WH,'IB','center',a5)}
 if(i===6){txt('IN INDIA',540,470,60,LI,'IB','center',cl(k*4));slam('₹9,999',540,780,200,WH,k);burst(540,700,k*1.4,GR,LI);
  ['$99','AED 349','₹9,999'].forEach((s,j)=>{const a=eo(cl((p-0.45)*3-j*0.3));rr(115+j*290,930+(1-a)*60,270,110,55,j===2?VI:'rgba(139,76,255,.25)',LI,3);txt(s,250+j*290,1003+(1-a)*60,48,WH,'IB','center',a)})}}

// ===== texts every business gets
const MSG=[['Price?','PRICE?','11:48 PM'],['Are you open now?','OPEN NOW?','6:02 AM'],['Where are you exactly?','WHERE?','2:14 PM'],['Do you deliver?','DELIVER?','9:37 PM'],['Can you send the menu?','MENU?','1:05 AM']];
function chat(X,Y,W,H,upto,p,t,flood){x.fillStyle='#0f0a1c';x.fillRect(X,Y,W,H);rr(X,Y,W,80,0,'#1a1030',null);x.fillStyle=VI;x.beginPath();x.arc(X+42,Y+42,24,0,7);x.fill();txt('Customer',X+78,Y+52,26,WH,'IB');
 let yy=Y+110;for(let j=0;j<=Math.min(upto,4);j++){const cur=j===upto;const a=cur?eo(cl((p-0.25)*4)):1;
  if(cur&&p<0.25){rr(X+16,yy,100,60,30,'rgba(255,255,255,.14)',null);for(let d=0;d<3;d++){x.globalAlpha=0.4+0.6*Math.abs(Math.sin(t*6+d));x.fillStyle=WH;x.beginPath();x.arc(X+44+d*22,yy+30,7,0,7);x.fill()}x.globalAlpha=1;break}
  x.font='28px I';const w=Math.min(W-24,x.measureText(MSG[j][0]).width+40);x.globalAlpha=a;rr(X+12,yy+(1-a)*20,w,68,28,'rgba(255,255,255,.18)',null);txt(MSG[j][0],X+32,yy+45+(1-a)*20,28,WH,'I');txt(MSG[j][2],X+W-14,yy+84,16,DIM,'I','right');x.globalAlpha=1;yy+=102}
 if(flood){for(let j=0;j<12;j++){const a=eo(cl(flood*3-j*0.2));if(a<=0)continue;const m=MSG[j%5][0];x.font='26px I';const w=Math.min(W-50,x.measureText(m).width+40);x.globalAlpha=a;rr(X+12+(j%2)*30,Y+96+j*50,w,46,20,'rgba(139,76,255,.55)',null);txt(m,X+30+(j%2)*30,Y+128+j*50,26,WH,'I');x.globalAlpha=1}}}
function TXT(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);cam(t,i,p);
 if(i===0){slam('THESE',540,330,130,WH,k);if(p>0.35)slam('MESSAGES',540,440,100,PE,(p-0.35)*D[0]);
  phone(540,860,0.95,(X,Y,W,H)=>{x.fillStyle='#0f0a1c';x.fillRect(X,Y,W,H);for(let j=0;j<7;j++){const a=eo(cl(p*4-j*0.45));if(a<=0)continue;const yy=Y+30+j*92;x.globalAlpha=a;rr(X+10,yy,W-20,80,18,'rgba(255,255,255,.14)',null);txt('New message',X+26,yy+32,20,LI,'IB');txt(MSG[j%5][0],X+26,yy+64,26,WH,'I');x.globalAlpha=1}});
  tp0();const n=Math.floor(cl(p*1.2)*99);rr(720,600,130,80,40,RED,null);txt(String(n),785,656,48,WH,'IB','center');return}
 if(i>=1&&i<=5){const j=i-1;tp0();for(let d=0;d<5;d++)rr(160+d*156,200,140,14,7,d<=j?PE:DIM,null);cam(t,i,p);
  slam(MSG[j][1],540,340,MSG[j][1].length>7?110:130,WH,k);
  phone(540,810,1.05,(X,Y,W,H)=>chat(X,Y,W,H,j,p,t,0));tp0();txt(MSG[j][2],540,1460,56,PE,'IB','center',cl(p*3));return}
 if(i===6){const w=['EVERY.','SINGLE.','DAY.'];w.forEach((s,j)=>{const kk=k-j*D[6]/3.2;if(kk>0)slam(s,540,360+j*120,120,j===2?PE:WH,kk)});
  phone(540,930,0.7,(X,Y,W,H)=>chat(X,Y,W,H,5,1,t,p));}}

// ===== Kettle 71 part 2
const TH={A:{bg:'#0d0b14',card:'#1a1424',ink:WH,sub:'rgba(246,242,255,.65)',acc:GO,btn:'#0d0b14',name:'KETTLE 71',h1:'Karak',h2:'after dark.',cta:'Order karak',tag:'Slow-brewed, saffron-laced. Open late.'},
 B:{bg:CR,card:'#fff',ink:'#3a2418',sub:'#7a5a48',acc:TC,btn:'#fff',name:'kettle 71',h1:'Good morning,',h2:'karak.',cta:'Order ahead',tag:'Fresh karak from 6am. Order on the way in.'}};
function site(th,X,Y,W,H,t,scroll,fill,tapCup,mapPin){const T=TH[th];const s=W/340;x.fillStyle=T.bg;x.fillRect(X,Y,W,H);x.save();x.translate(0,-scroll*s);
 txt(T.name,X+20*s,Y+40*s,18*s,T.acc,'IB');txt('Menu  Visit  Order',X+190*s,Y+40*s,11*s,T.sub,'I');
 if(th==='A'){const g=x.createRadialGradient(X+W*.6,Y+300*s,10,X+W*.6,Y+300*s,200*s);g.addColorStop(0,'rgba(212,166,74,.35)');g.addColorStop(1,'rgba(212,166,74,0)');x.fillStyle=g;x.fillRect(X,Y,W,700*s)}
 else{x.fillStyle='#ffd9a8';x.beginPath();x.arc(X+W*.72,Y+170*s,70*s,0,7);x.fill()}
 txt(T.h1,X+20*s,Y+(th==='A'?130:120)*s,(th==='A'?46:38)*s,T.ink,'IB');txt(T.h2,X+20*s,Y+(th==='A'?180:165)*s,(th==='A'?46:44)*s,T.acc,'IB');txt(T.tag,X+20*s,Y+215*s,12*s,T.sub,'I');
 // cup with liquid level
 const cx=X+W*.55,cy=Y+330*s;x.save();x.beginPath();x.roundRect(cx-60*s,cy-50*s,120*s,100*s,18*s);x.clip();x.fillStyle=T.card;x.fillRect(cx-60*s,cy-50*s,120*s,100*s);x.fillStyle='#c58a4a';const lv=100*s*fill;x.fillRect(cx-60*s,cy+50*s-lv,120*s,lv);
 x.fillStyle='rgba(255,255,255,.25)';x.fillRect(cx-60*s,cy+50*s-lv,120*s,4*s);x.restore();cup(cx,cy,s,T.acc,null);
 if(fill<1){x.strokeStyle='#c58a4a';x.lineWidth=10*s;x.beginPath();x.moveTo(cx,cy-160*s);x.lineTo(cx,cy+50*s-100*s*fill);x.stroke()}
 if(fill>0.9)steam(cx,cy-60*s,t,s,T.acc);
 rr(X+20*s,Y+430*s,150*s,44*s,22*s,T.acc,null);txt(T.cta,X+42*s,Y+458*s,15*s,th==='A'?'#0d0b14':'#fff','IB');
 txt('Signature cups',X+20*s,Y+530*s,22*s,T.ink,'IB');
 ['Classic','Zafran','Ginger'].forEach((n,i)=>{const cX=X+(20+i*103)*s,cY=Y+550*s;rr(cX,cY,93*s,150*s,16*s,T.card,th==='A'?'rgba(212,166,74,.5)':null,2);x.fillStyle=['#7a4a1c','#c58a2e','#5a3a18'][i];x.beginPath();x.arc(cX+46*s,cY+50*s,28*s,0,7);x.fill();
  txt(n,cX+12*s,cY+105*s,13*s,T.ink,'I');const on=tapCup>0.35&&i===1;rr(cX+12*s,cY+115*s,69*s,24*s,12*s,on?GR:T.acc,null);txt(on?'Added':'+ Add',cX+46*s,cY+132*s,11*s,on?'#0b0716':(th==='A'?'#0d0b14':'#fff'),'IB','center')});
 // map
 txt('Find us',X+20*s,Y+760*s,22*s,T.ink,'IB');const mX=X+20*s,mY=Y+780*s,mW=W-40*s,mH=220*s;rr(mX,mY,mW,mH,16*s,th==='A'?'#171226':'#f3e7d6',null);
 x.save();x.beginPath();x.roundRect(mX,mY,mW,mH,16*s);x.clip();x.strokeStyle=th==='A'?'#2a2240':'#fff';x.lineWidth=10*s;for(let r=0;r<4;r++){x.beginPath();x.moveTo(mX,mY+(30+r*55)*s);x.lineTo(mX+mW,mY+(10+r*60)*s);x.stroke()}for(let c=0;c<3;c++){x.beginPath();x.moveTo(mX+(60+c*100)*s,mY);x.lineTo(mX+(40+c*110)*s,mY+mH);x.stroke()}
 x.restore();const pd=eo(mapPin),px=mX+mW/2,py=mY+mH/2-(1-pd)*120*s;x.globalAlpha=cl(mapPin*3);x.fillStyle=T.acc;x.beginPath();x.arc(px,py-26*s,20*s,0,7);x.fill();x.beginPath();x.moveTo(px-14*s,py-16*s);x.lineTo(px,py+4*s);x.lineTo(px+14*s,py-16*s);x.fill();x.globalAlpha=1;
 rr(X+20*s,Y+1020*s,170*s,44*s,22*s,T.acc,null);txt('Open in Maps',X+44*s,Y+1048*s,15*s,th==='A'?'#0d0b14':'#fff','IB');txt(th==='A'?'Open late, every night':'Open from 6am',X+20*s,Y+1110*s,14*s,T.sub,'I');txt('Kettle 71 · concept brand',X+20*s,Y+1140*s,12*s,T.sub,'I');
 x.restore()}
function buildCup(X,Y,W,H,t,p){x.fillStyle=CR;x.fillRect(X,Y,W,H);const s=W/340;txt('Build your karak',X+20*s,Y+50*s,24*s,'#3a2418','IB');
 const sug=0.3+0.5*(0.5+0.5*Math.sin(t*2.2)),saf=0.5+0.4*Math.sin(t*1.7+1),size=Math.floor(t*1.4)%3;const sc=[0.8,1,1.2][size];
 x.save();x.translate(X+W/2,Y+200*s);x.scale(sc,sc);x.fillStyle=`rgb(${190+40*saf},${120+30*saf},${50})`;rr(-60*s,-50*s,120*s,100*s,18*s,null,null);x.beginPath();x.roundRect(-60*s,-50*s,120*s,100*s,18*s);x.fill();cup(0,0,s,TC,null);x.restore();steam(X+W/2,Y+120*s,t,s,TC);
 [['Sugar',sug],['Saffron',saf],['Size',[0.15,0.5,0.85][size]]].forEach(([n,v],i)=>{const yy=Y+(330+i*70)*s;txt(n,X+20*s,yy,15*s,'#3a2418','IB');rr(X+20*s,yy+12*s,W-40*s,10*s,5*s,'#ead8c0',null);rr(X+20*s,yy+12*s,(W-40*s)*v,10*s,5*s,TC,null);x.fillStyle='#fff';x.beginPath();x.arc(X+20*s+(W-40*s)*v,yy+17*s,12*s,0,7);x.fill();x.strokeStyle=TC;x.lineWidth=3;x.stroke()});
 rr(X+20*s,Y+560*s,W-40*s,48*s,24*s,'#3a2418',null);txt('Add my cup',X+W/2,Y+591*s,17*s,'#fff','IB','center')}
function shelf(X,Y,W,H,t,p){x.fillStyle='#0d0b14';x.fillRect(X,Y,W,H);const s=W/340;txt('The shelf',X+20*s,Y+50*s,24*s,WH,'IB');
 const names=['Classic','Zafran','Ginger','Cardamom','Rose','Iced'];names.forEach((n,i)=>{const cX=X+(20+(i%2)*155)*s,cY=Y+(80+Math.floor(i/2)*170)*s,a=eo(cl(p*4-i*0.3));x.globalAlpha=a;rr(cX,cY,145*s,155*s,16*s,'#1a1424','rgba(212,166,74,.5)',2);
  x.fillStyle=['#7a4a1c','#c58a2e','#5a3a18','#8FAF6B','#c46a7a','#9a7a5a'][i];x.beginPath();x.arc(cX+72*s,cY+60*s,34*s,0,7);x.fill();txt(n,cX+16*s,cY+130*s,15*s,WH,'I');x.globalAlpha=1});
 tap(X+(20+155+72)*s,Y+(80+170+60)*s,(p-0.5)*1.5)}
function K2(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 for(let j=0;j<5;j++)rr(160+j*156,235,140,14,7,j<2?LI:DIM,null);txt('PART 2 / 5',540,330,64,WH,'IB','center');cam(t,i,p);
 const th=V;
 if(i===0){txt('YESTERDAY',540,470,54,PE,'IB','center',cl(k*4));const st=Math.min(2,Math.floor(p*3));
  if(st===0){slam('KETTLE',540,720,170,WH,k);slam('71',540,900,220,SA,k-0.15)}
  if(st===1){const kk=k-D[0]/3;[[SA,'Saffron'],[CA,'Cardamom'],[MB,'Midnight']].forEach(([c,n],j)=>{const e=eo(cl(kk*3-j*0.25));x.globalAlpha=e;rr(180+j*250,560+(1-e)*-200,220,320,30,c,'rgba(255,255,255,.4)',3);txt(n,290+j*250,940,40,WH,'IB','center');x.globalAlpha=1})}
  if(st===2){const kk=(p-2/3)*3;x.fillStyle=MB;x.beginPath();x.arc(540,760,240*eo(kk*3),0,7);x.fill();kettle(540,750,1.5,cl(kk*1.6),SA);txt('71',540,810,74,SA,'IB','center',cl(kk*3-1.2))}
  tp0();['NAME','COLOURS','LOGO'].forEach((n,j)=>{const on=j<=st;rr(150+j*270,1400,240,80,40,on?'rgba(139,76,255,.35)':'rgba(255,255,255,.06)',on?LI:DIM,3);txt((on?'✓ ':'')+n,270+j*270,1453,34,on?WH:DIM,'IB','center')})}
 if(i===1){const e=eo(cl(p*2.2));const win=th,lose=th==='A'?'B':'A';
  const pos={A:285,B:795};const wx=pos[win]+(540-pos[win])*e,lx=pos[lose]+(pos[lose]>540?1:-1)*600*e;
  phoneAt(lx,830,0.72,lose==='A'?homeA:homeB,t);phoneAt(wx,830,0.72+0.16*e,win==='A'?homeA:homeB,t);
  badge(wx,480,win,win==='A'?GO:TC,1,1+0.1*Math.sin(t*8));
  tp0();txt(WENT?'WE WENT WITH '+win:'YOU PICKED '+win,540,1460,70,win==='A'?GO:TC,'IB','center',cl(p*4));cam(t,i,p);if(!WENT)burst(540,600,(p-0.2)*1.3,win==='A'?GO:TC,PE,40,600)}
 const T0=starts[2];
 if(i>=2&&i<=5){const g=t-T0;const sc0=eo(cl((t-T0)/0.6));const s=0.75+0.3*sc0;
  let scroll=0,fill=0.05,tc=0,pin=0;
  if(i===2){fill=0.05}
  if(i===3){fill=eo(p);scroll=40*p}
  if(i===4){fill=1;scroll=40+400*eo(cl(p*2));tc=p}
  if(i===5){fill=1;scroll=440+190*eo(cl(p*2));pin=cl((p-0.3)*2);tc=1}
  phone(540,740,s,(X,Y,W,H)=>site(th,X,Y,W,H,t,scroll,fill,tc,pin));
  if(i===4){tap(540-170*s+169*s,740-350*s+(677-scroll)*s,(p-0.35)*1.4)}
  tp0();txt(['THE HOMEPAGE','POURS AS YOU SCROLL','ONE TAP TO ORDER','STRAIGHT TO THE CAFÉ'][i-2],540,1460,58,th==='A'?GO:TC,'IB','center',cl(p*4));
  rr(370,1500,340,50,25,'rgba(255,255,255,.06)',null);txt(th==='A'?'Option A · dark & gold':'Option B · warm & bright',540,1534,26,DIM,'I','center')}
 if(i===6){const e=eo(cl(p*2.5));const off=(1-e)*500;txt('PART 3 · THE MENU',540,415,62,PE,'IB','center',e);
  phone(285-off,840,0.74,(X,Y,W,H)=>buildCup(X,Y,W,H,t,p));phone(795+off,840,0.74,(X,Y,W,H)=>shelf(X,Y,W,H,t,p));badge(130,540,'A',TC,e,0.9);badge(950,540,'B',GO,e,0.9);
  tp0();txt('YOU CHOOSE',540,1460,64,WH,'IB','center',e)}
 if(i===7){const e=eo(p*2);phone(540,760,0.8+0.22*e,(X,Y,W,H)=>buildCup(X,Y,W,H,t,p));badge(150,470,'A',TC,1,1+0.06*Math.sin(t*8));tp0();txt('A · BUILD YOUR OWN CUP',540,1460,56,TC,'IB','center',e)}
 if(i===8){const e=eo(p*2);phone(540,760,0.8+0.22*e,(X,Y,W,H)=>shelf(X,Y,W,H,t,p));badge(930,470,'B',GO,1,1+0.06*Math.sin(t*8));tp0();txt('B · PICK FROM THE SHELF',540,1460,56,GO,'IB','center',e)}}
window.render=(t)=>{({hre:HRE,hcl:HCL,l99:L99,txt:TXT,k2:K2})[R](t)};
