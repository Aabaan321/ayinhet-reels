// 12-13 Kettle 71 Part 4 (scene k4). query v=A|B (which Part 4 direction won), went=1 -> "we went with"
function orderBtn(W,lbl){rr(20,590,W-40,52,26,GO,null);txt(lbl,W/2,623,18,'#0d0b14','IB','center')}
function cartPage(W,H,t,p){x.fillStyle='#0d0b14';x.fillRect(0,0,W,H);txt('KETTLE 71',20,40,18,GO,'IB');txt('Your order',20,92,30,WH,'IB');
 rr(16,120,W-32,120,16,'#1a1424','rgba(212,166,74,.4)',2);x.save();x.translate(70,180);x.scale(0.45,0.45);cup(0,0,1,GO,null);x.restore();txt('Zafran karak · L',120,165,17,WH,'IB');txt('Less sugar · extra saffron',120,192,14,'rgba(246,242,255,.6)','I');
 txt('Pick-up',20,290,15,WH,'IB');['Now','10 min','20 min'].forEach((s,j)=>{const on=j===1;rr(20+j*100,302,90,40,12,on?GO:'#1a1424',on?null:'rgba(212,166,74,.4)',2);txt(s,65+j*100,329,15,on?'#0d0b14':WH,'IB','center')});
 orderBtn(W,p>0.55?'Order placed ✓':'Place order');if(p>0.3&&p<0.75)tap(W/2,616,(p-0.3)*2.4)}
function waChat2(W,H,t,p,stage){waChat(W,H,t,stage>0?1:p);if(stage<1)return;const a=eo(cl(p*3));x.globalAlpha=a;rr(60,280+(1-a)*30,W-76,96,16,'#1f2c34',null);txt('Confirmed ✓',76,312,16,GR,'IB');txt('Ready at the counter',76,338,15,WH,'I');txt('in 10 minutes.',76,360,15,WH,'I');x.globalAlpha=1;
 if(stage>=1&&p>0.15&&p<0.6)tap(W-60,240,(p-0.15)*2.2)}
function kds2(W,H,t,p,stage){kds(W,H,t,stage>0?1:p);if(stage<1)return;const a=eo(cl(p*2.5));rr(16,70,W-32,116,14,'rgba(92,255,176,'+(0.18*a)+')',GR,3*a);txt('BREWING',W-32,106,13,GR,'IB','right',a);if(p<0.5)tap(W/2,128,p*2)}
function notifK(a,title,body){if(a<=0)return;notif(150,560-(1-a)*120,780,title,body,a,GO)}
function loyalty(W,H,t,p){x.fillStyle='#0d0b14';x.fillRect(0,0,W,H);txt('KETTLE 71',20,40,18,GO,'IB');txt('Loyalty card',20,92,30,WH,'IB');
 rr(20,130,W-40,250,22,'#1a1424',GO,3);txt('Your stamps',40,175,16,'rgba(246,242,255,.7)','I');const n=Math.min(6,Math.floor(1+p*6));
 for(let j=0;j<8;j++){const cx=60+(j%4)*68,cy=230+Math.floor(j/4)*80;x.strokeStyle='rgba(212,166,74,.5)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,26,0,7);x.stroke();if(j<n){const e=j===n-1?eo(cl((p*6)%1*2)):1;x.fillStyle=GO;x.beginPath();x.arc(cx,cy,24*e,0,7);x.fill();txt('71',cx,cy+7,16,'#0d0b14','IB','center',e)}}
 txt('Every cup earns a stamp',W/2,430,16,WH,'I','center')}
function countdown(W,H,t,p){x.fillStyle='#0d0b14';x.fillRect(0,0,W,H);txt('KETTLE 71',20,40,18,GO,'IB');txt('Opening day',20,92,30,WH,'IB');
 const s=59-Math.floor(t*1.0)%60;[['DAYS','03'],['HRS','14'],['MIN','27'],['SEC',String(s).padStart(2,'0')]].forEach(([l,v],j)=>{const X=20+j*78;rr(X,140,70,90,14,'#1a1424','rgba(212,166,74,.5)',2);txt(v,X+35,200,32,GO,'IB','center');txt(l,X+35,222,11,'rgba(246,242,255,.6)','IB','center')});
 txt('Pre-order your first cup',20,290,17,WH,'IB');txt('Skip the opening-day queue',20,318,14,'rgba(246,242,255,.6)','I');orderBtn(W,'Pre-order');if(p>0.4&&p<0.9)tap(W/2,616,(p-0.4)*2)}
function K4(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();for(let j=0;j<5;j++)rr(160+j*156,200,140,14,7,j<4?LI:DIM,null);txt('PART 4 / 5',540,275,54,WH,'IB','center');
 const win=KV,wc=win==='A'?WA:GO;const scr=(W,H,pp,st)=>win==='A'?waChat2(W,H,t,pp,st):kds2(W,H,t,pp,st);
 if(i===0){txt('WHERE DOES',540,380,88,WH,'IB','center');txt('YOUR ORDER GO?',540,470,88,PE,'IB','center');camS(t,p);phone(540,960,0.72,(X,Y,W,H)=>menuBuild(W,H,t,1,3,1));foot('YESTERDAY · BUILD YOUR OWN CUP',p,GO,46);return}
 if(i===1){const e=eo(cl(p*3));badge(540,560,win,wc,e,1.6);txt(KWENT?'WE WENT WITH '+win:'YOU PICKED '+win,540,780,84,WH,'IB','center',e);txt(win==='A'?'STRAIGHT TO WHATSAPP':'A LIVE KITCHEN SCREEN',540,860,54,wc,'IB','center',e);return}
 if(i===2){slam('PLACE THE ORDER',540,395,86,WH,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>cartPage(W,H,t,p));foot('ONE TAP',p,GO,54);return}
 if(i===3){slam(win==='A'?'IT LANDS ON WHATSAPP':'IT HITS THE KITCHEN',540,395,win==='A'?78:82,wc,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>scr(W,H,p,0));foot(win==='A'?'CUP · SIZE · SUGAR · PICK-UP':'ON THE SCREEN BY THE KETTLE',p,WH,48);return}
 if(i===4){slam(win==='A'?'ONE TAP TO CONFIRM':'TAP. BREWING.',540,395,84,GR,k);camS(t,p);phone(540,800,0.88,(X,Y,W,H)=>scr(W,H,p,1));if(win==='B')notifK(eo(cl((p-0.45)*3)),'Kettle 71','Your karak is brewing');foot(win==='A'?'THE CUSTOMER GETS A REPLY':'THE CUSTOMER GETS A PING',p,GO,50);return}
 if(i===5){slam('NO PHONE CALLS',540,395,96,WH,k);camS(t,p);phone(540,800,0.84,(X,Y,W,H)=>scr(W,H,1,1));foot('NOTHING WRITTEN ON A NAPKIN',p,PE,48);return}
 if(i===6){const e=eo(cl(p*2.5));const off=(1-e)*500;txt('PART 5 · HOW DO WE LAUNCH?',540,390,52,PE,'IB','center',e);camS(t,p);phone(285-off,800,0.68,(X,Y,W,H)=>loyalty(W,H,t,p));phone(795+off,800,0.68,(X,Y,W,H)=>countdown(W,H,t,p));badge(130,520,'A',GO,e,0.9);badge(950,520,'B',LI,e,0.9);foot('YOU CHOOSE',p,WH,64);return}
 if(i===7){const e=eo(p*2);camS(t,p);phone(540,790,0.78+0.1*e,(X,Y,W,H)=>loyalty(W,H,t,p));badge(150,520,'A',GO,1,1+0.06*Math.sin(t*8));foot('A · A LOYALTY CARD',p,GO,58);return}
 if(i===8){const e=eo(p*2);camS(t,p);phone(540,790,0.78+0.1*e,(X,Y,W,H)=>countdown(W,H,t,p));badge(930,520,'B',LI,1,1+0.06*Math.sin(t*8));foot('B · A PRE-ORDER COUNTDOWN',p,LI,56);return}}
const _rK4=window.render;window.render=(t)=>{R==='k4'?K4(t):_rK4(t)};
