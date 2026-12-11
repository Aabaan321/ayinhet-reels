// ---- 12-12 scenes: 2D mini-stories (salon, gym, car rental), Kettle 71 Part 3, spot-the-mistakes
// Layout rule: headline 300-480, content 500-1100, caption band 1130-1260 kept clear, foot label at 1460.
function camS(t,p){const z=1+0.03*p;x.setTransform(z,0,0,z,540-540*z,800-800*z+Math.sin(t*.7)*4)}
function foot(s,p,col=PE,size=58){tp0();txt(s,540,1460,size,col,'IB','center',cl(p*4))}
function chk(cx,cy,r,p,col=GR){if(p<=0)return;x.fillStyle=col;x.beginPath();x.arc(cx,cy,r*eo(cl(p*2)),0,7);x.fill();const q=cl(p*2-0.6);if(q>0){x.strokeStyle='#0b0716';x.lineWidth=r*0.18;x.lineCap='round';x.beginPath();x.moveTo(cx-r*.42,cy);x.lineTo(cx-r*.1,cy+r*.32*cl(q*2));if(q>.5)x.lineTo(cx-r*.1+r*.55*cl((q-.5)*2),cy+r*.32-r*.62*cl((q-.5)*2));x.stroke()}}
function notif(X,Y,W,title,body,a,col=GR){if(a<=0)return;x.globalAlpha=a;rr(X,Y,W,120,26,'rgba(20,12,36,.96)',col,3);x.fillStyle=col;x.beginPath();x.roundRect(X+22,Y+26,68,68,16);x.fill();txt('✓',X+56,Y+76,44,'#0b0716','IB','center');txt(title,X+110,Y+52,30,WH,'IB');txt(body,X+110,Y+94,26,'rgba(246,242,255,.75)','I');x.globalAlpha=1}
function chipL(X,Y,label,on,acc,ink='#222',w){x.font='15px IB';const ww=w||x.measureText(label).width+28;rr(X,Y,ww,34,17,on?acc:'rgba(0,0,0,.06)',on?null:'rgba(0,0,0,.15)',1.5);txt(label,X+ww/2,Y+23,15,on?'#fff':ink,'IB','center');return ww}
function clockF(cx,cy,R,h,m,col=WH){x.strokeStyle=col;x.lineWidth=R*0.07;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.lineCap='round';const ha=(h%12+m/60)/12*6.283,ma=m/60*6.283;
 x.lineWidth=R*0.09;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(ha)*R*.5,cy-Math.cos(ha)*R*.5);x.stroke();x.strokeStyle=PE;x.lineWidth=R*0.05;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(ma)*R*.78,cy-Math.cos(ma)*R*.78);x.stroke()}
function walkP(X,Y,s,col,t){person(X,Y,s,col,1);}
function statusBar(W,time,ink){txt(time,22,26,15,ink,'IB');rr(W-58,14,36,14,4,null,ink,1.5);rr(W-56,16,24,10,2,ink,null)}

// ================= SALON =================
const SB='#c2185b',SBL='#fde4ec';
function salonSite(X,Y,W,H,t,stage,p){ // stage 0 hero, 1 booking, 2 booked
 x.fillStyle='#fff8f9';x.fillRect(0,0,W,H);statusBar(W,'11:04',"#3a1a28");
 txt('your salon',22,70,20,SB,'IB');txt('Book  ·  Prices  ·  Visit',150,70,12,'#9a6a7a','I');
 if(stage===0){x.fillStyle=SBL;x.beginPath();x.roundRect(16,92,W-32,260,22);x.fill();
  x.strokeStyle=SB;x.lineWidth=5;x.beginPath();x.arc(250,210,40,0,7);x.stroke();x.beginPath();x.moveTo(250,250);x.quadraticCurveTo(220,300,250,330);x.stroke(); // stylised head
  x.beginPath();x.moveTo(210,190);x.quadraticCurveTo(250,130,292,200);x.stroke();
  txt('Hair. Nails.',32,150,30,'#3a1a28','IB');txt('Glow.',32,188,30,SB,'IB');txt('Book any time,',32,230,15,'#7a4a5a','I');txt('day or night.',32,250,15,'#7a4a5a','I');
  const pul=1+0.05*Math.sin(t*9);x.save();x.translate(110,300);x.scale(pul,pul);rr(-80,-24,160,48,24,SB,null);txt('Book now',0,7,17,'#fff','IB','center');x.restore();
  txt('Popular',22,400,20,'#3a1a28','IB');['Blow-dry','Colour','Nails'].forEach((n,j)=>{rr(16+j*106,416,98,120,16,'#fff','#f2c8d6',2);x.fillStyle=['#f48fb1','#ce93d8','#ffab91'][j];x.beginPath();x.arc(65+j*106,460,24,0,7);x.fill();txt(n,65+j*106,515,14,'#3a1a28','I','center')});
  if(p>0.5)tap(110,300,(p-0.5)*1.6);return}
 if(stage===1){txt('Book an appointment',22,120,22,'#3a1a28','IB');
  const s1=p>0.12,s2=p>0.45,s3=p>0.78;
  txt('1. Service',22,165,15,'#9a6a7a','IB');let xx=22;['Haircut','Blow-dry','Colour','Nails'].forEach((n,j)=>{xx+=chipL(xx,178,n,s1&&j===1,SB,'#3a1a28')+8});
  if(s1&&p<0.3)tap(130,195,(p-0.12)*3);
  x.globalAlpha=cl(p*3-0.3);txt('2. Stylist',22,260,15,'#9a6a7a','IB');['Any','Maya','Leen'].forEach((n,j)=>{const on=s2&&j===2;x.fillStyle=on?SB:['#f8bbd0','#e1bee7','#ffccbc'][j];x.beginPath();x.arc(60+j*90,310,32,0,7);x.fill();if(on){x.strokeStyle=SB;x.lineWidth=4;x.beginPath();x.arc(60+j*90,310,38,0,7);x.stroke()}txt(n,60+j*90,370,14,'#3a1a28','I','center')});
  if(s2&&p<0.62)tap(240,310,(p-0.45)*3);x.globalAlpha=1;
  x.globalAlpha=cl(p*3-1.2);txt('3. Time · Sat',22,410,15,'#9a6a7a','IB');['9:00','10:00','11:30','1:00','3:30','5:00'].forEach((n,j)=>{const X=22+(j%3)*100,Y=425+Math.floor(j/3)*50;const on=s3&&j===1;rr(X,Y,90,40,12,on?SB:'#fff',on?null:'#f2c8d6',2);txt(n,X+45,Y+27,16,on?'#fff':'#3a1a28','IB','center')});
  if(s3)tap(167,445,(p-0.78)*3);x.globalAlpha=1;
  rr(22,560,W-44,52,26,s3?SB:'#e8c8d2',null);txt('Confirm booking',W/2,593,17,'#fff','IB','center');return}
 if(stage===2){chk(W/2,240,80,p*1.6,'#2bb673');txt('Booked',W/2,370,34,'#3a1a28','IB','center',cl(p*3-0.6));txt('Blow-dry · Leen',W/2,410,17,'#7a4a5a','I','center',cl(p*3-0.8));txt('Saturday · 10:00 AM',W/2,436,17,'#7a4a5a','I','center',cl(p*3-0.9));
  rr(60,480,W-120,46,23,'#fde4ec',null);txt('Added to calendar',W/2,509,15,SB,'IB','center',cl(p*3-1))}}
function chair(cx,cy,s,col){x.strokeStyle=col;x.lineWidth=6*s;x.lineCap='round';x.beginPath();x.moveTo(cx-60*s,cy);x.lineTo(cx+60*s,cy);x.moveTo(cx-50*s,cy);x.lineTo(cx-50*s,cy-110*s);x.moveTo(cx,cy);x.lineTo(cx,cy+70*s);x.moveTo(cx-50*s,cy+70*s);x.lineTo(cx+50*s,cy+70*s);x.stroke()}
function SAL(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 if(i===0){const n=1+Math.min(2,Math.floor(p*3.2));slam('MISSED CALL',540,360,118,RED,k);txt('×'+n,540,470,96,WH,'IB','center');camS(t,p);
  // salon scene: mirror, chair, client, stylist with scissors
  rr(180,560,260,330,130,null,LI,5);chair(310,900,1.3,LI);person(300,860,1.3,WH,1);person(450,900,1.45,PE,1);
  const sn=Math.sin(t*18)*0.35;x.save();x.translate(400,770);x.rotate(sn);x.strokeStyle=PE;x.lineWidth=5;x.beginPath();x.moveTo(-30,-8);x.lineTo(30,8);x.moveTo(-30,8);x.lineTo(30,-8);x.stroke();x.restore();
  // phone on counter ringing
  const vib=Math.sin(t*70)*6;x.save();x.translate(780+vib,820);x.rotate(Math.sin(t*50)*0.05);rr(-70,-130,140,260,22,'#1a1030',RED,5);txt('📞',0,-10,64,WH,'IB','center');txt('Missed',0,60,24,RED,'IB','center');x.restore();
  for(let r=0;r<3;r++){const q=((t*1.6+r/3)%1);x.globalAlpha=1-q;x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.arc(780,820,120+q*120,-1.2,1.2);x.stroke();x.beginPath();x.arc(780,820,120+q*120,1.94,4.34);x.stroke()}x.globalAlpha=1;
  rr(660,600+(n-1)*0,240,70,35,RED,null);txt(n+' missed',780,647,32,WH,'IB','center');foot("YOU WERE MID-HAIRCUT",p,WH,56);return}
 if(i===1){slam('SHE BOOKED',540,360,120,WH,k);if(p>0.3)slam('SOMEWHERE ELSE',540,460,84,RED,(p-0.3)*D[1]);camS(t,p);
  // two shopfronts
  rr(120,640,330,380,20,'rgba(255,255,255,.04)',DIM,4);txt('YOUR SALON',285,700,30,DIM,'IB','center');txt('closed?',285,860,30,DIM,'I','center');
  rr(630,640,330,380,20,'rgba(92,255,176,.06)',GR,5);txt('OTHER SALON',795,700,30,WH,'IB','center');const gl=0.6+0.4*Math.sin(t*6);rr(660,740,270,70,35,'rgba(92,255,176,'+(0.25*gl)+')',GR,3);txt('BOOK ONLINE',795,786,30,GR,'IB','center');
  const px=260+eo(cl(p*1.2))*520;person(px,990,1.2,PE,1);return}
 if(i===2){slam('NOW PICTURE THIS',540,360,92,WH,k);camS(t,p);const s=0.6+0.32*eo(cl(p*2));phone(540,800,s,(X,Y,W,H)=>salonSite(X,Y,W,H,t,0,0));foot('A SALON WEBSITE',p);return}
 if(i===3){slam('11:04 PM',540,360,140,PE,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>salonSite(X,Y,W,H,t,0,p));clockF(900,600,60,11,4+p*2,LI);
  x.fillStyle=LI;x.beginPath();x.arc(170,600,46,0,7);x.fill();x.fillStyle='#07040d';x.beginPath();x.arc(192,585,42,0,7);x.fill();foot('SHE OPENS YOUR SITE',p);return}
 if(i===4){const st=['SERVICE','STYLIST','TIME'][Math.min(2,Math.floor(p*3))];slam(st,540,360,130,WH,t-starts[4]-Math.min(2,Math.floor(p*3))*D[4]/3);camS(t,p);
  phone(540,790,0.92,(X,Y,W,H)=>salonSite(X,Y,W,H,t,1,p));foot('3 TAPS',p);return}
 if(i===5){slam('BOOKED',540,360,150,GR,k);camS(t,p);phone(540,790,0.88,(X,Y,W,H)=>salonSite(X,Y,W,H,t,2,p));
  const a=eo(cl((p-0.4)*3));notif(150,560-(1-a)*120,780,'New booking','Blow-dry · Sat 10:00 AM',a);
  const sun=eo(cl(p*2));x.fillStyle=PE;x.beginPath();x.arc(900,1060-sun*120,46,0,7);x.fill();foot('YOU SEE IT IN THE MORNING',p);return}}

// ================= GYM =================
const NE='#c6ff3d';
function gymSite(X,Y,W,H,t,stage,p){x.fillStyle='#0c0f0a';x.fillRect(0,0,W,H);statusBar(W,'12:03','#eaffd0');txt('YOUR GYM',22,70,20,NE,'IB');txt('Plans · Classes · Join',170,70,12,'#9fb08a','I');
 if(stage===0){txt('Train on',22,140,36,'#fff','IB');txt('your time.',22,182,36,NE,'IB');
  ['Starter','Pro','Annual'].forEach((n,j)=>{const a=eo(cl(p*3-j*0.5));const Y=220+j*132+(1-a)*80;x.globalAlpha=a;rr(16,Y,W-32,118,18,'#161b12',j===1?NE:'#2a3322',j===1?3:2);txt(n,34,Y+38,22,'#fff','IB');
   for(let f=0;f<2;f++){txt('✓',34,Y+70+f*26,16,NE,'IB');rr(56,Y+60+f*26,120+f*30,10,5,'#3a4530',null)}
   rr(W-128,Y+40,96,40,20,j===1?NE:'#2a3322',null);txt('Choose',W-80,Y+66,15,j===1?'#0c0f0a':'#fff','IB','center');if(j===1){rr(W-118,Y-10,86,24,12,NE,null);txt('POPULAR',W-75,Y+7,11,'#0c0f0a','IB','center')}x.globalAlpha=1});return}
 if(stage===1){txt('Book a trial class',22,125,24,'#fff','IB');const days=['Mon','Tue','Wed','Thu','Fri'];days.forEach((d,j)=>{const on=p>0.2&&j===1;rr(16+j*62,150,56,70,14,on?NE:'#161b12',null);txt(d,44+j*62,180,14,on?'#0c0f0a':'#9fb08a','IB','center');txt(String(14+j),44+j*62,206,20,on?'#0c0f0a':'#fff','IB','center')});
  if(p<0.4)tap(106,185,(p-0.2)*3);
  ['6:30 AM · HIIT','7:00 AM · Strength','6:00 PM · Spin','7:30 PM · Boxing'].forEach((n,j)=>{const a=eo(cl(p*4-0.8-j*0.25));const Y=250+j*70;x.globalAlpha=a;const on=p>0.62&&j===1;rr(16,Y,W-32,58,14,on?NE:'#161b12',on?null:'#2a3322',2);txt(n,34,Y+37,17,on?'#0c0f0a':'#fff','IB');x.globalAlpha=1});
  if(p>0.62)tap(170,349,(p-0.62)*3);if(p>0.8){rr(16,560,W-32,54,27,NE,null);txt('Trial booked ✓',W/2,594,18,'#0c0f0a','IB','center')}return}
 if(stage===2){txt('Join Pro',22,125,28,'#fff','IB');const flds=[['Name','Omar'],['Phone','+971 5• ••• ••••'],['Start date','Tue 14']];flds.forEach(([l,v],j)=>{txt(l,22,170+j*80,14,'#9fb08a','I');rr(16,180+j*80,W-32,48,12,'#161b12','#2a3322',2);txt(v.slice(0,Math.floor(cl(p*3-j*0.4)*v.length)),32,211+j*80,18,'#fff','I')});
  const jb=p>0.6;rr(16,430,W-32,56,28,jb?'#2bb673':NE,null);txt(jb?'Welcome to the gym ✓':'Join now',W/2,465,18,'#0c0f0a','IB','center');if(p>0.55&&p<0.85)tap(W/2,458,(p-0.55)*3);
  if(jb)chk(W/2,570,40,(p-0.6)*3,NE)}}
function GYM(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 if(i===0){slam('12:00 AM',540,360,150,PE,k);camS(t,p);txt('JOIN YOUR GYM?',540,480,58,WH,'IB','center',cl(k*3));
  // sofa + person with phone glow + thought bubble dumbbell
  rr(250,880,560,120,40,null,LI,6);rr(250,800,80,200,30,null,LI,6);rr(730,800,80,200,30,null,LI,6);person(520,880,1.3,WH,1);
  const g=x.createRadialGradient(560,800,4,560,800,120);g.addColorStop(0,'rgba(198,255,61,.55)');g.addColorStop(1,'rgba(198,255,61,0)');x.fillStyle=g;x.fillRect(400,680,320,240);rr(548,790,24,40,6,NE,null);
  const b=eo(cl(p*2-0.3));x.globalAlpha=b;for(let j=0;j<3;j++){x.fillStyle=WH;x.beginPath();x.arc(600+j*40,720-j*40,8+j*6,0,7);x.fill()}rr(660,560,260,120,60,'rgba(255,255,255,.1)',WH,3);
  x.strokeStyle=NE;x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(730,620);x.lineTo(850,620);x.stroke();rr(705,590,30,60,8,NE,null);rr(845,590,30,60,8,NE,null);x.globalAlpha=1;clockF(200,640,70,0,p*3,LI);return}
 if(i===1){slam('"DM FOR PRICES"',540,360,100,RED,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);statusBar(W,'12:01','#222');x.fillStyle='#222';x.beginPath();x.arc(70,120,44,0,7);x.fill();txt('🏋',70,136,40,'#fff','IB','center');
   txt('your_gym',130,110,20,'#222','IB');txt('Fitness centre',130,136,14,'#888','I');for(let j=0;j<2;j++)rr(22,190+j*26,W-80-j*60,12,6,'#e5e5e5',null);const bl=0.5+0.5*Math.sin(t*10);rr(18,250,200,40,10,'rgba(255,92,122,'+(0.15+0.2*bl)+')',RED,2);txt('DM for prices 💪',30,277,18,'#222','IB');
   for(let j=0;j<6;j++)rr(10+(j%3)*110,320+Math.floor(j/3)*112,104,106,4,['#d7d7d7','#cfcfcf','#e1e1e1'][j%3],null)});foot('ON YOUR PAGE',p);return}
 if(i===2){slam('NO REPLY',540,360,140,RED,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);const hh=12+Math.floor(p*2);statusBar(W,(hh>12?hh-12:hh)+':'+String(Math.floor(p*180)%60).padStart(2,'0'),'#222');rr(0,40,W,60,0,'#f5f5f5',null);txt('your_gym',W/2,78,18,'#222','IB','center');
   x.font='18px I';const m='Hi! How much is a membership?';rr(W-20-x.measureText(m).width-36,140,x.measureText(m).width+36,52,24,'#8b4cff',null);txt(m,W-38,173,18,'#fff','I','right');txt(p>0.3?'Seen':'Delivered',W-24,214,13,'#888','I','right');
   if(p>0.5){const m2='Hello?';x.font='18px I';rr(W-20-x.measureText(m2).width-36,240,x.measureText(m2).width+36,52,24,'#8b4cff',null);txt(m2,W-38,273,18,'#fff','I','right')}
   txt('z',W/2-30,420-((t*40)%60),30+((t*20)%10),'#bbb','IB');txt('z',W/2+10,460-((t*40+30)%60),22,'#bbb','IB')});clockF(900,620,60,12+p*2,(p*120)%60,LI);foot('HE GAVE UP',p,WH);return}
 if(i===3){slam('EVERY PLAN',540,360,130,NE,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>gymSite(X,Y,W,H,t,0,p));foot('WITH A WEBSITE',p,WH);return}
 if(i===4){slam('TRIAL CLASS',540,360,130,WH,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>gymSite(X,Y,W,H,t,1,p));foot('BOOKED IN TWO TAPS',p);return}
 if(i===5){slam('NEW MEMBER',540,360,130,NE,k);camS(t,p);phone(540,790,0.88,(X,Y,W,H)=>gymSite(X,Y,W,H,t,2,p));const a=eo(cl((p-0.55)*3));notif(150,560-(1-a)*120,780,'New member','Pro plan · starts Tue',a,NE);foot('BEFORE YOU WAKE UP',p);return}}

// ================= CAR RENTAL =================
function carL(cx,cy,s,col,kind=0){x.strokeStyle=col;x.lineWidth=5*s;x.lineJoin='round';x.lineCap='round';const top=kind===2?-34:kind===0?-62:-50;
 x.beginPath();x.moveTo(cx-110*s,cy);x.lineTo(cx-110*s,cy-30*s);x.lineTo(cx-60*s,cy-36*s);x.lineTo(cx-30*s,cy+top*s);x.lineTo(cx+40*s,cy+top*s);x.lineTo(cx+70*s,cy-36*s);x.lineTo(cx+110*s,cy-30*s);x.lineTo(cx+110*s,cy);x.closePath();x.stroke();
 if(kind!==2){x.beginPath();x.moveTo(cx+5*s,cy+top*s);x.lineTo(cx+5*s,cy-36*s);x.stroke()}
 for(const wx of[-62,62]){x.fillStyle='#07040d';x.beginPath();x.arc(cx+wx*s,cy,20*s,0,7);x.fill();x.beginPath();x.arc(cx+wx*s,cy,20*s,0,7);x.stroke();x.beginPath();x.arc(cx+wx*s,cy,6*s,0,7);x.stroke()}}
function skyline(p,col=DIM){const B=[[80,300],[170,380],[250,330],[330,460],[420,350],[500,640],[580,420],[660,360],[740,480],[830,340],[920,400],[990,300]];
 B.forEach(([bx,h],j)=>{const hh=h*eo(cl(p*2-j*0.05));if(j===5){line([[bx-30,1000],[bx-30,1000-hh*0.8],[bx,1000-hh],[bx+30,1000-hh*0.8],[bx+30,1000]],1,LI,4)}else rect(bx-35,1000-hh*0.6,70,hh*0.6,1,col,3)})}
function carSite(X,Y,W,H,t,stage,p){x.fillStyle='#f4f6fb';x.fillRect(0,0,W,H);statusBar(W,'4:12','#1a2340');txt('your car rental',22,70,19,'#1f5eff','IB');
 if(stage===0){txt('Pick your car',22,125,28,'#1a2340','IB');const off=-eo(cl(p*1.4))*200;
  [['SUV',0],['Sedan',1],['Convertible',2],['Family van',0]].forEach(([n,kd],j)=>{const Y0=150+j*140+off;if(Y0<90||Y0>660)return;rr(16,Y0,W-32,128,18,'#fff','#d9e0f0',2);x.save();x.translate(0,0);carL(110,Y0+88,0.62,'#1f5eff',kd);x.restore();txt(n,200,Y0+50,20,'#1a2340','IB');rr(200,Y0+66,90,12,6,'#e3e8f4',null);rr(200,Y0+88,60,12,6,'#e3e8f4',null)});return}
 if(stage===1){txt('Your dates',22,125,26,'#1a2340','IB');txt('December',22,160,16,'#5a6890','IB');['M','T','W','T','F','S','S'].forEach((d,j)=>txt(d,40+j*42,192,14,'#8a96b8','IB','center'));
  const a0=12,a1=12+Math.round(cl(p*2-0.2)*4);for(let d=1;d<=28;d++){const c=(d+1)%7,r=Math.floor((d+1)/7);const cx=40+c*42,cy=225+r*44;const on=d>=a0&&d<=a1&&p>0.1;if(on){rr(cx-19,cy-19,38,38,19,d===a0||d===a1?'#1f5eff':'#d6e1ff',null)}txt(String(d),cx,cy+6,15,on&&(d===a0||d===a1)?'#fff':'#1a2340','I','center')}
  if(p>0.1&&p<0.35)tap(40+((a0+1)%7)*42,225+Math.floor((a0+1)/7)*44,(p-0.1)*3);
  const wa=cl((p-0.55)*3);x.globalAlpha=wa;const pul=1+0.05*Math.sin(t*10);x.save();x.translate(W/2,520);x.scale(pul,pul);rr(-140,-30,280,60,30,WA,null);txt('Confirm on WhatsApp',0,8,17,'#fff','IB','center');x.restore();x.globalAlpha=1;if(p>0.8)tap(W/2,520,(p-0.8)*3);return}
 if(stage===2){chk(W/2,230,80,p*1.6,'#2bb673');txt('Booked',W/2,360,34,'#1a2340','IB','center',cl(p*3-0.6));txt('SUV · 12 to 16 Dec',W/2,398,17,'#5a6890','I','center',cl(p*3-0.8));txt('Pick-up: airport',W/2,424,17,'#5a6890','I','center',cl(p*3-0.9))}}
function CAR(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 if(i===0){slam('JUST LANDED',540,360,130,WH,k);camS(t,p);skyline(p);const px=-120+eo(cl(p*1.3))*820,py=560+eo(cl(p*1.3))*300;x.save();x.translate(px,py);x.rotate(0.32*(1-cl(p*1.3)));x.strokeStyle=LI;x.lineWidth=6;x.beginPath();x.moveTo(-90,0);x.lineTo(90,0);x.moveTo(-10,0);x.lineTo(-40,-50);x.moveTo(-10,0);x.lineTo(-40,50);x.moveTo(-90,0);x.lineTo(-100,-26);x.stroke();x.restore();
  line([[100,1010],[980,1010]],1,DIM,3);const q='car rental near me',n=Math.floor(cl(p*2-0.6)*q.length);rr(170,1050,740,70,35,'#fff',null);txt('🔍',215,1097,30,'#222','I','center');txt(q.slice(0,n),250,1097,32,'#222','IB');
  foot('IN DUBAI',p);return}
 if(i===1){slam('"CALL FOR',540,320,110,RED,k);slam('AVAILABILITY"',540,395,86,RED,k-0.15);camS(t,p);phone(540,790,0.9,(X,Y,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);statusBar(W,'4:09','#222');txt('Your Car Rental',22,90,22,'#222','IB');txt('★ ★ ★ ★',22,118,16,'#bbb','I');
   rr(22,140,W-44,180,12,'#eee',null);txt('Call for availability',22,360,20,RED,'IB');const cg=p>0.35;rr(22,390,W-44,56,28,cg?'#999':'#2a7',null);txt(cg?'Calling…':'Call',W/2,425,18,'#fff','IB','center');
   if(cg)for(let r=0;r<3;r++){const q=((t*1.5+r/3)%1);x.globalAlpha=1-q;x.strokeStyle='#999';x.lineWidth=3;x.beginPath();x.arc(W/2,418,40+q*90,0,7);x.stroke()}x.globalAlpha=1});foot('ON YOUR PAGE',p,WH);return}
 if(i===2){slam('NO ANSWER',540,360,140,RED,k);camS(t,p);rr(140,640,320,240,20,null,DIM,4);txt('YOU',300,770,40,DIM,'IB','center');rr(620,640,320,240,20,null,GR,4);txt('NEXT RESULT',780,700,30,GR,'IB','center');
  const pp=eo(cl(p*2));person(300+pp*400,990,1.2,PE,cl(1.6-p*1.6));const cx=780+eo(cl((p-0.55)*2.2))*500;carL(cx,1000,1.1,GR,0);foot('THEY BOOK SOMEONE ELSE',p);return}
 if(i===3){slam('EVERY CAR',540,360,140,WH,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>carSite(X,Y,W,H,t,0,p));foot('WITH A WEBSITE',p);return}
 if(i===4){slam('PICK THE DATES',540,360,112,WH,k);camS(t,p);phone(540,790,0.92,(X,Y,W,H)=>carSite(X,Y,W,H,t,1,p));foot('CONFIRM ON WHATSAPP',p,GR);return}
 if(i===5){slam('BOOKED',540,360,150,GR,k);camS(t,p);phone(540,790,0.88,(X,Y,W,H)=>carSite(X,Y,W,H,t,2,p));const a=eo(cl((p-0.4)*3));notif(150,560-(1-a)*120,780,'New booking','SUV · 12 to 16 Dec',a);foot('BEFORE BAGGAGE CLAIM',p);return}}

// ================= KETTLE 71 PART 3 =================
const KV=q.get('v')||'A',KWENT=q.get('went')==='1';
function menuTop(W,cart,t){x.fillStyle='#0d0b14';x.fillRect(0,0,W,700);txt('KETTLE 71',20,40,18,GO,'IB');txt('The menu',20,92,30,WH,'IB');x.strokeStyle=GO;x.lineWidth=3;x.beginPath();x.roundRect(W-62,20,40,32,6);x.stroke();x.beginPath();x.arc(W-42,20,10,3.14,0);x.stroke();
 if(cart>0){const b=eo(cl(cart*3));x.fillStyle=RED;x.beginPath();x.arc(W-24,22,13*b,0,7);x.fill();txt('1',W-24,28,15,WH,'IB','center',b)}}
function menuBuild(W,H,t,p,ph,cart){menuTop(W,cart,t);txt('Build your own cup',20,124,14,'rgba(246,242,255,.6)','I');
 const sug=ph>=1?0.25+0.4*eo(cl(p*1.2)):0.65,saf=ph>=2?0.2+0.6*eo(cl(p*1.5)):0.2,size=ph>=2?(p>0.6?2:1):1;const sc=[0.75,0.9,1.08][size];
 x.save();x.translate(W/2,240);x.scale(sc,sc);x.save();x.beginPath();x.roundRect(-60,-50,120,100,18);x.clip();x.fillStyle=`rgb(${150+80*saf},${95+50*saf},${40})`;x.fillRect(-60,-50,120,100);x.restore();cup(0,0,1,GO,null);x.restore();steam(W/2,170,t,1,GO);
 [['Sugar',sug,ph===1],['Saffron',saf,ph===2]].forEach(([n,v,hl],j)=>{const yy=360+j*64;txt(n,20,yy,15,hl?GO:WH,'IB');txt(n==='Sugar'?(v<0.4?'less':'normal'):(v>0.5?'extra':'a little'),W-20,yy,13,'rgba(246,242,255,.6)','I','right');rr(20,yy+12,W-40,10,5,'#2a2238',null);rr(20,yy+12,(W-40)*v,10,5,GO,null);x.fillStyle=WH;x.beginPath();x.arc(20+(W-40)*v,yy+17,hl?14:11,0,7);x.fill()});
 txt('Size',20,500,15,ph===2?GO:WH,'IB');['S','M','L'].forEach((s,j)=>{const on=j===size;rr(20+j*70,512,60,40,12,on?GO:'#1a1424',on?null:'rgba(212,166,74,.4)',2);txt(s,50+j*70,540,17,on?'#0d0b14':WH,'IB','center')});if(ph===2&&p>0.55&&p<0.9)tap(190,532,(p-0.55)*3);
 rr(20,590,W-40,52,26,GO,null);txt('Add to cart',W/2,623,18,'#0d0b14','IB','center')}
function menuShelf(W,H,t,p,ph,cart){menuTop(W,cart,t);txt('Pick from the shelf',20,124,14,'rgba(246,242,255,.6)','I');
 const names=['Classic','Zafran','Ginger','Cardamom','Rose','Iced'];names.forEach((n,i)=>{const cX=20+(i%2)*155,cY=145+Math.floor(i/2)*150,a=ph>=1?eo(cl(p*4-i*0.35)):1;const sel=ph>=2&&i===1&&p>0.3;
  x.globalAlpha=a;rr(cX,cY,145,138,16,sel?'#2a2010':'#1a1424',sel?GO:'rgba(212,166,74,.4)',sel?4:2);x.fillStyle=['#7a4a1c','#c58a2e','#5a3a18','#8FAF6B','#c46a7a','#9a7a5a'][i];x.beginPath();x.arc(cX+72,cY+56,32,0,7);x.fill();txt(n,cX+16,cY+118,15,WH,'I');x.globalAlpha=1});
 if(ph===2&&p<0.6)tap(20+155+72,145+56,(p-0.2)*2);rr(20,610,W-40,52,26,GO,null);txt(ph>=2&&p>0.3?'Add Zafran to cart':'Add to cart',W/2,643,18,'#0d0b14','IB','center')}
function waChat(W,H,t,p){x.fillStyle='#0b141a';x.fillRect(0,0,W,H);rr(0,0,W,70,0,'#1f2c34',null);x.fillStyle=GO;x.beginPath();x.arc(40,36,20,0,7);x.fill();txt('Kettle 71 orders',72,44,17,WH,'IB');
 const a=eo(cl(p*3));x.globalAlpha=a;rr(16,100+(1-a)*30,W-60,150,16,'#005c4b',null);txt('New order',32,132,17,WA,'IB');txt('Zafran karak · large',32,162,15,WH,'I');txt('Less sugar, extra saffron',32,186,15,WH,'I');txt('Pick-up in 10 min',32,210,15,WH,'I');txt('9:41 ✓✓',W-56,238,12,'#8696a0','I','right');x.globalAlpha=1}
function kds(W,H,t,p){x.fillStyle='#14110c';x.fillRect(0,0,W,H);txt('KITCHEN · LIVE',20,40,18,GO,'IB');x.fillStyle=GR;x.beginPath();x.arc(W-30,34,8+2*Math.sin(t*8),0,7);x.fill();
 [['#071','Zafran · L','less sugar'],['#070','Classic · M',''],['#069','Ginger · S','']].forEach(([n,a,b],j)=>{const e=j===0?eo(cl(p*3)):1;const Y=70+j*130+(j===0?(1-e)*-60:0);x.globalAlpha=j===0?e:0.7;rr(16,Y,W-32,116,14,j===0?'#2a2010':'#1f1a12',j===0?GO:null,3);txt(n,32,Y+36,20,j===0?GO:WH,'IB');txt(a,32,Y+68,17,WH,'I');if(b)txt(b,32,Y+94,14,'rgba(246,242,255,.6)','I');txt(j===0?'NEW':'brewing',W-32,Y+36,13,j===0?RED:'rgba(246,242,255,.6)','IB','right');x.globalAlpha=1})}
function K3(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();for(let j=0;j<5;j++)rr(160+j*156,200,140,14,7,j<3?LI:DIM,null);txt('PART 3 / 5',540,275,54,WH,'IB','center');
 const win=KV,winC=win==='A'?GO:TC;const mfn=(W,H,pp,ph,cart)=>win==='A'?menuBuild(W,H,t,pp,ph,cart):menuShelf(W,H,t,pp,ph,cart);
 if(i===0){txt('YESTERDAY',540,390,54,PE,'IB','center',cl(k*4));camS(t,p);phoneAt(540,790,0.82+0.06*eo(p),homeA,t);badge(250,520,'A',GO,1,0.8);foot('THE DARK & GOLD HOMEPAGE',p,GO,52);return}
 if(i===1){camS(t,p);badge(540,560,win,winC,eo(cl(k*4)),1.6+0.08*Math.sin(t*8));slam(KWENT?'WE WENT WITH '+win:'YOU PICKED '+win,540,780,104,WH,k);if(!KWENT)burst(540,560,(p-0.1)*1.3,winC,PE,40,600);
  txt(win==='A'?'BUILD YOUR OWN CUP':'PICK FROM THE SHELF',540,900,62,winC,'IB','center',cl(p*3-0.4));return}
 if(i===2){slam("HERE'S THE MENU",540,395,86,WH,k);camS(t,p);phone(540,800,0.6+0.28*eo(cl(p*2)),(X,Y,W,H)=>mfn(W,H,0,0,0));foot('KETTLE 71 · MENU PAGE',p,GO,50);return}
 if(i===3){slam(win==='A'?'SLIDE THE SUGAR':'SIX CUPS',540,395,86,WH,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>mfn(W,H,p,1,0));foot(win==='A'?'SWEET OR LESS SWEET':'THE WHOLE SHELF',p,GO,54);return}
 if(i===4){slam(win==='A'?'SAFFRON + SIZE':'TAP YOUR CUP',540,395,86,WH,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>mfn(W,H,p,2,0));foot(win==='A'?'YOUR CUP, YOUR WAY':'ONE TAP',p,GO,54);return}
 if(i===5){slam('ADDED',540,420,96,GR,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>{mfn(W,H,1,3,p>0.5?1:0);if(p<0.55)tap(W/2,win==='A'?616:636,p*2.5);if(p>0.2&&p<0.6){const f=(p-0.2)/0.4;const fx=W/2+(W-42-W/2)*f,fy=(win==='A'?240:200)+(36-(win==='A'?240:200))*f-Math.sin(f*3.14)*80;x.globalAlpha=1-f*0.4;x.fillStyle='#c58a2e';x.beginPath();x.arc(fx,fy,26*(1-f*0.6),0,7);x.fill();x.globalAlpha=1}});foot('IN THE CART',p,GO,54);return}
 if(i===6){const e=eo(cl(p*2.5));const off=(1-e)*500;txt('PART 4 · YOUR ORDER GOES…',540,390,52,PE,'IB','center',e);camS(t,p);phone(285-off,800,0.68,(X,Y,W,H)=>waChat(W,H,t,p));phone(795+off,800,0.68,(X,Y,W,H)=>kds(W,H,t,p));badge(130,520,'A',WA,e,0.9);badge(950,520,'B',GO,e,0.9);foot('YOU CHOOSE',p,WH,64);return}
 if(i===7){const e=eo(p*2);camS(t,p);phone(540,790,0.78+0.1*e,(X,Y,W,H)=>waChat(W,H,t,p));badge(150,520,'A',WA,1,1+0.06*Math.sin(t*8));foot('A · STRAIGHT TO WHATSAPP',p,WA,56);return}
 if(i===8){const e=eo(p*2);camS(t,p);phone(540,790,0.78+0.1*e,(X,Y,W,H)=>kds(W,H,t,p));badge(930,520,'B',GO,1,1+0.06*Math.sin(t*8));foot('B · LIVE KITCHEN SCREEN',p,GO,56);return}}

// ================= SPOT THE MISTAKES =================
function badSite(W,H,t,scroll,popup){x.fillStyle='#fffdf7';x.fillRect(0,0,W,H);x.save();x.translate(0,-scroll);statusBar(W,'5:30','#222');
 txt('Crumb & Co',W/2,72,26,'#7a4a1c','IB','center');txt('Home | About | Gallery | Contact',W/2,96,12,'#0000cc','I','center');
 const g=x.createLinearGradient(0,110,0,260);g.addColorStop(0,'#f2c48e');g.addColorStop(1,'#d08a5a');x.fillStyle=g;x.fillRect(16,110,W-32,150);x.fillStyle='#a8642c';for(let j=0;j<3;j++){x.beginPath();x.ellipse(90+j*80,200,32,20,0,0,7);x.fill()}
 txt('Welcome to our website!!!',W/2,295,17,'#cc0000','IB','center');
 ['Sourdough','Croissant','Cinnamon roll'].forEach((n,j)=>{rr(16+j*106,320,98,130,10,'#fff','#e8ddd0',2);x.fillStyle=['#c58a4a','#e0a860','#b8744a'][j];x.beginPath();x.ellipse(65+j*106,370,30,22,0,0,7);x.fill();txt(n,65+j*106,425,12,'#333','I','center')});
 txt('To order, please visit us in store.',W/2,486,14,'#555','I','center');
 rr(16,510,W-32,90,10,'#f3ece2',null);txt('Contact',30,538,16,'#333','IB');txt('Find us: Al Wasl Rd',30,562,13,'#555','I');txt('Hours:',30,586,13,'#555','I');
 x.restore();if(popup>0){const a=eo(cl(popup));x.fillStyle='rgba(0,0,0,'+(0.5*a)+')';x.fillRect(0,0,W,H);rr(30,180+(1-a)*300,W-60,300,18,'#fff',null);txt('WAIT!',W/2,240+(1-a)*300,40,'#cc0000','IB','center');txt('Join our newsletter',W/2,280+(1-a)*300,18,'#333','I','center');rr(60,320+(1-a)*300,W-120,50,25,'#cc0000',null);txt('Subscribe',W/2,352+(1-a)*300,18,'#fff','IB','center');txt('x',W-50,208+(1-a)*300,14,'#ccc','I')}}
function ring(X,Y,W,H,p){x.strokeStyle=RED;x.lineWidth=7;x.beginPath();x.ellipse(X+W/2,Y+H/2,W/2+16,H/2+16,0,-1.6,-1.6+6.6*eo(cl(p*2)));x.stroke()}
function SP(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();
 if(i===0){slam('SPOT THE',540,300,120,WH,k);slam('MISTAKES',540,395,120,RED,k-0.12);camS(t,p);phone(540,790,0.9,(X,Y,W,H)=>badSite(W,H,t,0,0));txt('?',880,700,160,PE,'IB','center',cl(k*3));txt('?',190,900,120,LI,'IB','center',cl(k*3-0.4));return}
 if(i===1){const left=Math.max(1,5-Math.floor(k/(D[1]/5)));slam(String(left),540,330,170,left<=2?RED:WH,k-(5-left)*(D[1]/5));const fr=(k%(D[1]/5))/(D[1]/5);x.strokeStyle=left<=2?RED:LI;x.lineWidth=12;x.beginPath();x.arc(540,275,100,-1.57,-1.57+6.283*(1-fr));x.stroke();
  camS(t,p);phone(540,800,0.86,(X,Y,W,H)=>badSite(W,H,t,Math.sin(p*3.14)*0,p>0.55&&p<0.85?(p-0.55)*6:0));foot('HOW MANY DO YOU SEE?',p,PE,56);return}
 if(i===2){slam('ANSWERS',540,395,120,GR,k);camS(t,p);phone(540,790,0.9,(X,Y,W,H)=>badSite(W,H,t,0,0));return}
 const ph=i-3,labels=['1 · NO PRICES','2 · NO ONLINE ORDERING','3 · POP-UP BLOCKS IT ALL','4 · NO OPENING HOURS'];
 if(ph>=0&&ph<=3){tp0();for(let j=0;j<4;j++)rr(220+j*170,220,150,16,8,j<=ph?RED:DIM,null);slam(labels[ph],540,350,ph===2?70:78,WH,k);camS(t,p);
  phone(540,790,0.9,(X,Y,W,H)=>{badSite(W,H,t,0,ph===2?p*3:0);if(ph===0)ring(16,320,W-32,130,p);if(ph===1)ring(30,470,W-60,24,p);if(ph===2)ring(30,180,W-60,300,p-0.2);if(ph===3)ring(24,572,120,20,p)});
  foot(['WHAT DOES IT COST?','HOW DO I BUY?','CLOSED BEFORE IT LOADS','ARE YOU EVEN OPEN?'][ph],p,PE,54)}}

const _rKin=window.render;window.render=(t)=>{const m={sal:SAL,gym:GYM,car:CAR,k3:K3,sp:SP};m[R]?m[R](t):_rKin(t)};
