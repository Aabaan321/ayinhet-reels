// 12-17 run: "MYTH OR FACT?" reach reel (scene myth). Beats: 0 intro, 1/3/5/7 statements, 2/4/6/8 verdicts, 9 score.
const MF=[
 {s:'A website costs thousands',v:'MYTH'},
 {s:'A website can take bookings while you sleep',v:'FACT'},
 {s:"If you're on Instagram, you don't need a website",v:'MYTH'},
 {s:'Your website should be built for phones first',v:'FACT'}];
function mfCard(st,p,k,dim){const e=eo(cl(k*4));x.save();x.translate(540,575+(1-e)*60);x.globalAlpha=e*(dim?0.55:1);
 rr(-430,-185,860,370,40,'#f6f2ff',null);txt('“',-372,-70,140,'#c4a0ff','IB');wrapC(st,0,-28,66,'#140a26',700,80,1);x.restore();x.globalAlpha=1}
function stamp(v,k){const col=v==='MYTH'?RED:GR;const e=eo(cl(k*6));const sc=1+(1-e)*1.4;x.save();x.translate(760,420);x.rotate(-0.16);x.scale(sc,sc);x.globalAlpha=cl(k*8);
 rr(-190,-70,380,140,22,'rgba(7,4,13,.88)',col,10);x.font='108px IB';x.textAlign='center';x.fillStyle=col;x.fillText(v,0,38);x.restore();x.globalAlpha=1;x.textAlign='left';burst(760,420,(k-0.02)*2.2,col,WH,26,380)}
function priceTags(p){const L=[['$99','one page'],['AED 349','one page'],['₹9,999','one page']];L.forEach(([a,b],j)=>{const q=eo(cl(p*3-j*0.35));if(q<=0)return;const X=110+j*300,Y=880+(1-q)*50;x.globalAlpha=q;rr(X,Y,260,150,28,'rgba(20,12,36,.96)',PE,4);txt(a,X+130,Y+78,54,PE,'IB','center');txt('from · '+b,X+130,Y+122,24,'rgba(246,242,255,.7)','I','center');x.globalAlpha=1})}
function sleepBook(t,p){const q=eo(cl(p*2.5));x.globalAlpha=q;clockF(250,960,95,2,4,LI);txt("2:04 AM",250,1095,34,LI,"IB","center");
 for(let j=0;j<3;j++){const a=cl(Math.sin(t*3+j)*0.5+0.5);txt('z',150+j*36,880-j*34-((t*40+j*20)%30),34+j*8,WH,'IB','left',a*q)}
 x.globalAlpha=1;notif(400,930,600,'New booking','Fri · 2:04 AM · Haircut',eo(cl(p*2.5-0.5)),GR)}
function igToSite(t,p){const a=eo(cl(p*3)),b=eo(cl(p*3-0.9)),c=eo(cl(p*3-1.5));
 x.globalAlpha=a;rr(110,860,330,300,36,'rgba(20,12,36,.96)',LI,4);for(let j=0;j<6;j++){rr(140+(j%3)*95,890+Math.floor(j/3)*95,85,85,12,j%2?'#3a2560':'#5a3a8a',null)}txt('They find you',275,1120,28,WH,'IB','center');
 x.globalAlpha=b;x.strokeStyle=PE;x.lineWidth=10;x.lineCap='round';const ax=470+40*b;x.beginPath();x.moveTo(470,1010);x.lineTo(ax+60,1010);x.moveTo(ax+30,980);x.lineTo(ax+62,1010);x.lineTo(ax+30,1040);x.stroke();
 x.globalAlpha=c;rr(640,860,330,300,36,'#f6f2ff',null);txt('Your website',805,920,28,'#140a26','IB','center');const pul=1+0.05*Math.sin(t*8);x.save();x.translate(805,1010);x.scale(pul,pul);rr(-120,-36,240,72,36,VI,null);txt('Book now',0,12,32,WH,'IB','center');x.restore();
 rr(685,1060,240,56,28,null,VI,3);txt('Order',805,1098,28,VI,'IB','center');x.globalAlpha=1}
function phoneFirst(t,p){const q=eo(cl(p*2));x.globalAlpha=q;rr(640,900,300,190,14,'rgba(20,12,36,.9)',DIM,3);rr(610,1090,360,14,7,DIM,null);x.globalAlpha=q*0.6;txt('laptop',790,1005,26,'rgba(246,242,255,.5)','I','center');x.globalAlpha=q;
 x.save();x.translate(330,1010);const s=0.34+0.02*Math.sin(t*3);rr(-190*s*1.0-0,-380*s,380*s,760*s,46*s,'#120a22',GR,4);rr(-150*s,-320*s,300*s,120*s,20*s,'#2a1a48',null);rr(-150*s,-170*s,300*s,60*s,30*s,GR,null);for(let j=0;j<3;j++)rr(-150*s,(-80+j*80)*s,300*s,56*s,14*s,'#1e1236',null);x.restore();
 chk(470,880,40,cl(p*2-0.4),GR);x.globalAlpha=1}
function MYTH(t){const i=idx(t),p=lp(t,i),k=t-starts[i];bg(t);tp0();camS(t,p);
 if(i===0){slam('MYTH',540,520,190,RED,k);if(k>0.35)slam('OR FACT?',540,700,150,GR,k-0.35);txt('4 ROUNDS · KEEP SCORE',540,840,46,PE,'IB','center',cl((k-0.7)*4));
  for(let j=0;j<4;j++){const q=eo(cl((p-0.35)*4-j*0.5));x.globalAlpha=q;rr(150+j*200,940+(1-q)*40,180,180,30,'rgba(20,12,36,.95)',LI,4);txt(String(j+1),240+j*200,1060,90,WH,'IB','center');x.globalAlpha=1}return}
 if(i>=1&&i<=8){const r=Math.floor((i-1)/2),m=MF[r],ver=(i%2===0);
  txt('ROUND '+(r+1)+' OF 4',540,300,50,PE,'IB','center',1);
  for(let j=0;j<4;j++){rr(380+j*86,330,64,12,6,j<r||(j===r&&ver)?(MF[j].v==='MYTH'?RED:GR):DIM,null)}
  if(!ver){mfCard(m.s,p,k,false);const qm=eo(cl((k-0.4)*3));txt('?',540,1040,170*qm+1,LI,'IB','center',qm);return}
  mfCard(m.s,1,9,true);stamp(m.v,k);
  if(r===0)priceTags(cl((k-0.35)/Math.max(0.6,D[i]-0.4)));
  if(r===1)sleepBook(t,cl((k-0.35)/Math.max(0.6,D[i]-0.4)));
  if(r===2)igToSite(t,cl((k-0.35)/Math.max(0.6,D[i]-0.4)));
  if(r===3)phoneFirst(t,cl((k-0.35)/Math.max(0.6,D[i]-0.4)));
  return}
 if(i===9){slam('YOUR SCORE?',540,420,120,WH,k);MF.forEach((m,j)=>{const q=eo(cl(k*3-j*0.45));x.globalAlpha=q;const Y=540+j*145;rr(110,Y,860,120,30,'rgba(20,12,36,.95)',m.v==='MYTH'?RED:GR,4);
  txt(String(j+1),170,Y+80,56,WH,'IB','center');x.font='34px IB';let s=m.s;while(x.measureText(s).width>560)s=s.slice(0,-2);if(s!==m.s)s=s.trim()+'…';txt(s,220,Y+72,34,WH,'IB');txt(m.v,920,Y+78,44,m.v==='MYTH'?RED:GR,'IB','right');x.globalAlpha=1});return}}
const _rMY=window.render;window.render=(t)=>{R==='myth'?MYTH(t):_rMY(t)};
