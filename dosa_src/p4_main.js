
/* ================= CRANE (학) ================= */
const CRANE_P=[[446,184],[520,118],[650,86],[800,138],[960,246],[1060,306],[1210,248],[1380,120],[1540,30],[1760,-60]];
const T_TAKE=T_CRANE+.38;
function cranePos(t){const u=clamp((t-T_TAKE)/7.5);const e=Math.pow(u,1.15);const n=CRANE_P.length-1;const f=e*n;const i=Math.min(n-1,Math.floor(f));const k=f-i;
 const g=j=>CRANE_P[Math.max(0,Math.min(n,j))];const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),t2=k*k,t3=t2*k;
 const f2=(a,b,c_,d)=>.5*(2*b+(-a+c_)*k+(2*a-5*b+4*c_-d)*t2+(-a+3*b-3*c_+d)*t3);return[f2(p0[0],p1[0],p2[0],p3[0]),f2(p0[1],p1[1],p2[1],p3[1])]}
const BODY_P=[[-44,16],[-30,2],[-6,-12],[18,-12],[34,-2],[34,12],[18,24],[-8,28],[-30,26]];
const BODY_F=[[-42,4],[-30,-6],[-8,-12],[16,-12],[33,-4],[34,5],[18,13],[-8,14],[-28,11]];
const NECK_P=[[30,-4],[46,-18],[42,-38],[30,-50],[40,-66]];
const NECK_F=[[30,-2],[48,-5],[68,-8],[86,-9],[100,-8]];
const LEG_P=[[[-4,24],[-5,52],[-3,76]],[[6,24],[7,52],[8,76]]];
const LEG_F=[[[-28,8],[-68,13],[-108,16]],[[-28,10],[-68,19],[-104,25]]];
const pl=(A,B,f)=>A.map((p,i)=>[lerp(p[0],B[i][0],f),lerp(p[1],B[i][1],f)]);
function craneWing(c,S,th1,th2,w,sd,far){const l1=lerp(24,56,w),l2=lerp(40,98,w);
 const E=[S[0]+Math.cos(th1)*l1,S[1]+Math.sin(th1)*l1],T=[E[0]+Math.cos(th2)*l2,E[1]+Math.sin(th2)*l2],Rr=[-34,8];
 const lead=u=>u<.3?[lerp(S[0],E[0],u/.3),lerp(S[1],E[1],u/.3)]:[lerp(E[0],T[0],(u-.3)/.7),lerp(E[1],T[1],(u-.3)/.7)];
 const bulge=74*w*w+4;const Q=[];for(let k=0;k<=8;k++){const u=k/8;const sw=Math.sin(u*Math.PI)*bulge;Q.push([lerp(T[0],Rr[0],u)-sw*.9,lerp(T[1],Rr[1],u)+sw*.35])}
 const white=far?'rgb(210,212,226)':'rgb(250,248,242)',blk=far?'rgb(34,32,44)':'rgb(26,24,36)';
 for(let k=0;k<8;k++){const L0=lead(1-k/8*.98),L1=lead(1-(k+1)/8*.98);const q0=Q[k],q1=Q[k+1];const m0=[lerp(L0[0],q0[0],.52),lerp(L0[1],q0[1],.52)],m1=[lerp(L1[0],q1[0],.52),lerp(L1[1],q1[1],.52)];
  c.beginPath();c.moveTo(L0[0],L0[1]);c.lineTo(L1[0],L1[1]);c.lineTo(m1[0],m1[1]);c.lineTo(m0[0],m0[1]);c.closePath();c.fillStyle=white;c.fill();
  c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.lineTo(q1[0],q1[1]);c.lineTo(q0[0],q0[1]);c.closePath();c.fillStyle=k>=3?blk:white;c.fill();
  if(k<3){c.beginPath();c.moveTo(q0[0],q0[1]);c.lineTo(q1[0],q1[1]);c.lineTo(lerp(q1[0],m1[0],.65),lerp(q1[1],m1[1],.65));c.lineTo(lerp(q0[0],m0[0],.65),lerp(q0[1],m0[1],.65));c.fillStyle=far?'rgb(60,56,74)':'rgb(40,36,50)';c.fill()}
  inkLine(c,[L0,m0,q0],{w:1.1,col:'rgba(40,36,56,.55)',t0:.1,t1:.4,seed:sd+k,seg:3,jit:.2})}
 const outline=[S,E,T].concat(Q.slice(1),[[-24,0]]);
 inkLine(c,[S,E,T],{w:2.4,seed:sd+20,jit:.3,t0:.1,t1:.2,seg:4});inkLine(c,[T].concat(Q.slice(1,6)),{w:1.7,seed:sd+21,jit:.3,t0:.1,t1:.4,seg:3})}
function drawCrane(c,t,sd,lit,ov){
 const takeoff=!!ov||t>=T_TAKE;let x,y,ang=0,f=0,w=0,ph=0,scl=1.2;
 const pre=sst(T_CRANE-.5,T_CRANE+.05,t)*(1-sst(T_CRANE+.05,T_TAKE+.1,t));
 if(!takeoff){x=CRANE_P[0][0];y=CRANE_P[0][1]+pre*9;ang=-.04*pre;
  f=0;w=pre*.55;const bob=Math.sin(t*1.1)*1.2+(t<T_CRANE-.5?Math.sin(t*.37)*1.5:0);y+=bob*.4;
  /* head turn anticipation */}
 else if(ov){x=ov.x;y=ov.y;ang=ov.ang;f=1;w=1;ph=ov.ph;scl=ov.scl}
 else{[x,y]=cranePos(t);const [x2,y2]=cranePos(t+.05);ang=Math.atan2(y2-y,x2-x)*.6-.05;f=sst(T_TAKE,T_TAKE+.55,t);w=sst(T_TAKE-.05,T_TAKE+.35,t);
  const hz=2.4*(1-.55*sst(11,14,t));ph=(t-T_TAKE)*hz*TAU;scl=lerp(1.2,1.5,sst(T_TAKE,T_TAKE+1.2,t))+.1*sst(T_TAKE+1,T_TAKE+4,t)}
 const A=ov?ov.A:1-.7*sst(12.5,15,t);
 const th1=lerp(Math.PI+.12,-.2+(-1.0)*Math.sin(ph)*A,w),th2=lerp(Math.PI,th1*.55+.6*Math.sin(ph-1.3)*A+.1,w);
 c.save();c.translate(x,y);c.rotate(ang);c.scale(scl,scl);
 const body=pl(BODY_P,BODY_F,f),neck=pl(NECK_P,NECK_F,f);const sh=[6,-8];
 /* far wing */
 craneWing(c,[sh[0]-2,sh[1]-3],th1-.22*w,th2-.18*w,w*.92,sd+100,true);
 /* legs */
 for(let i=0;i<2;i++){const lg=pl(LEG_P[i],LEG_F[i],f);inkLine(c,lg,{w:4,col:i?'#2c2832':'#141218',t0:.05,t1:.05,seed:sd+i,seg:4});
  if(f<.5){const ft=lg[2];inkLine(c,[[ft[0]-4,ft[1]],[ft[0]+9,ft[1]+1]],{w:2.6,col:'#141218',t0:.1,t1:.1})}}
 /* tail */
 const tail=pl([[-40,12],[-72,26],[-66,38],[-36,28]],[[-38,2],[-72,-2],[-70,10],[-34,10]],f);fillSmooth(c,tail,'rgb(28,26,36)',3);inkLine(c,tail,{w:1.6,closed:true,seed:sd+5});
 /* neck */
 const nk=cr(neck,5,false);ribbon(c,nk,u=>lerp(10,7,u),'rgb(40,38,50)',{raw:true});
 const hd=neck[4];
 /* body */
 const bd=fillSmooth(c,body,'rgb(250,248,242)',5);c.save();tracePath(c,bd);c.clip();c.fillStyle='rgb(206,208,226)';c.beginPath();c.moveTo(-60,10);const sb=body[7],sb2=body[6];c.lineTo(sb2[0],sb2[1]-9);c.lineTo(body[3][0],body[3][1]+12);c.lineTo(60,60);c.lineTo(-60,60);c.fill();
 if(lit>.05){c.fillStyle=`rgba(255,214,140,${.5*lit})`;c.beginPath();c.moveTo(body[3][0]-6,body[3][1]-4);c.lineTo(body[4][0]+4,body[4][1]);c.lineTo(body[5][0],body[5][1]);c.lineTo(body[3][0]-10,body[3][1]+8);c.fill()}c.restore();
 inkLine(c,body,{w:2.4,closed:true,seed:sd+8,bias:.9,jit:.3});
 if(lit>.05)inkLine(c,[body[2],body[3],body[4],body[5]],{w:2.6,col:rgb(COL.gold,.9*lit),t0:.2,t1:.2});
 /* head */
 const hp=[hd[0],hd[1]];const hdp=[[-9,-6],[2,-10],[12,-6],[14,2],[6,8],[-6,5]].map(p=>[hp[0]+p[0],hp[1]+p[1]]);fillSmooth(c,hdp,'rgb(250,248,242)',4);inkLine(c,hdp,{w:1.8,closed:true,seed:sd+9,jit:.2});
 c.fillStyle='rgb(200,36,40)';c.beginPath();c.ellipse(hp[0]+1,hp[1]-8,6,3,.1,0,TAU);c.fill();
 inkLine(c,[[hp[0]-8,hp[1]-2],[hp[0]+2,hp[1]+1],[hp[0]+10,hp[1]-1]],{w:3,col:'#1a1822',t0:.1,t1:.2});
 inkLine(c,[[hp[0]+11,hp[1]-2],[hp[0]+30,hp[1]+1],[hp[0]+46,hp[1]+4]],{w:3.4,col:'#7a6a50',t0:.05,t1:.9,seed:sd+10});
 c.fillStyle='#120e14';c.beginPath();c.arc(hp[0]+6,hp[1]-2,1.5,0,TAU);c.fill();
 /* near wing */
 craneWing(c,sh,th1,th2,w,sd+200,false);
 c.restore()}

/* ================= SUMMONED CLOUD (근두운) ================= */
const PUFFS=(()=>{const R=rng(555),a=[];for(let i=0;i<11;i++){const u=(i+.5)/11;const fx=(u-.5)*2;a.push({fx:fx*190+(R()-.5)*30,fy:(R()-.5)*14+Math.abs(fx)*34-14,sc:.62+R()*.32-Math.abs(fx)*.18,t0:T_CLOUD+R()*1.7,dur:1.5+R()*.8,side:fx<0?-1:1,front:i%3===1,k:R(),spr:(i*2)%9,flip:R()<.5})}return a})();
function drawCloud(c,t,K,front,sd){const P=K.P;const base=[P.hx,P.hy+(P.s>.5?178:30)];const app=sst(T_CLOUD-.2,T_ANT,t);if(app<=0)return;
 for(const p of PUFFS){if(p.front!==front)continue;const e=eio((t-p.t0)/p.dur);if(e<=0)continue;
  const sx=p.side*(620+300*p.k),sy=150+90*p.k;const swirl=(1-e)*2.2*p.side;
  const ox=lerp(sx,p.fx,e),oy=lerp(sy,p.fy,e);const cx=Math.cos(swirl),sn=Math.sin(swirl);const rx=ox*cx-oy*.35*sn,ry=oy+ox*sn*.2;
  const bob=Math.sin(t*1.8+p.k*6)*3*e;const spr=BG.cloudSpr[p.spr];const sc=p.sc*(.35+.65*e)*(1+.03*Math.sin(t*2+p.k*5));
  const lag=velAt(t)/1180;const w=spr.width*sc,h=spr.height*sc;
  c.save();c.translate(base[0]+rx,base[1]+ry+bob+lag*30*p.k+(front?10:0));if(p.flip)c.scale(-1,1);c.globalAlpha=Math.min(1,e*2.2);
  c.drawImage(spr,-w/2,-h*.7,w,h);c.restore()}
 if(!front&&app>.3){ /* ink scroll-cloud curls (瑞雲紋) */
  for(let i=0;i<4;i++){const sd2=i%2?1:-1;const ox=base[0]+sd2*(120+i*38),oy=base[1]+8+(i>1?10:0);const pts=[];for(let k=0;k<=18;k++){const th=k/18*TAU*1.15,rr=24*(1-k/22);pts.push([ox+sd2*(Math.cos(th*sd2)*rr+k*3.4),oy+Math.sin(th*sd2)*rr*.8])}
   c.globalAlpha=app*.8;inkLine(c,pts,{w:2.4,col:'rgba(96,84,150,.85)',t0:.05,t1:.6,seg:3,seed:sd+i});c.globalAlpha=1}}}

/* ================= FX ================= */
const NEEDLES=(()=>{const R=rng(909),a=[];for(let i=0;i<150;i++)a.push({ts:T_FAN+R()*5.5,a0:R()*TAU,w:(R()<.5?-1:1)*(1.6+R()*2.4),r0:30+R()*60,lift:20+R()*70,life:3+R()*3.5,k:R(),leaf:R()<.22,sz:.8+R()*.9});return a})();
function drawNeedles(c,t,cam,sd){const P=pose(t);const lv=velAt(t)/1180;
 for(const n of NEEDLES){const u=t-n.ts;if(u<0||u>n.life*(t>T_LAUNCH?1.8:1))continue;const f=u/n.life;
  const grow=1+.55*sst(T_CLOUD,T_ANT,t)+5*sst(T_LAUNCH,T_LAUNCH+.8,t);
  const ang=n.a0+n.w*u*(1+3*sst(T_CLOUD,T_ANT,t)+1.5*lv);const rx=(n.r0+34*u)*grow;
  const cxx=P.hx*1+(0),cyy=(t<T_LAUNCH?650:P.hy+120);
  const x=cxx+Math.cos(ang)*rx,y=cyy+Math.sin(ang)*rx*.22-n.lift*Math.min(u,3.5)*(.6+.4*grow)-lv*40*u;
  const a=Math.sin(Math.min(1,f)*Math.PI)*.95;if(a<=0.02)continue;
  c.save();c.translate(x,y);c.rotate(ang*2+n.k*6+u*4);c.globalAlpha=a;
  if(n.leaf){c.fillStyle=rgb(mix([192,104,58],[224,172,76],n.k),1);c.beginPath();c.ellipse(0,0,6*n.sz,2.8*n.sz,0,0,TAU);c.fill();inkLine(c,[[-6*n.sz,0],[6*n.sz,0]],{w:.9,col:'rgba(70,30,20,.8)',t0:.1,t1:.1})}
  else{c.strokeStyle=rgb(n.k<.4?PINE.m:n.k<.75?PINE.l:PINE.g,1);c.lineWidth=1.6*n.sz;c.lineCap='round';c.beginPath();c.moveTo(-7*n.sz,-1);c.lineTo(5*n.sz,0);c.moveTo(-7*n.sz,1.5);c.lineTo(6*n.sz,2.2);c.stroke()}
  c.restore()}}
function drawSwirlMist(c,t,front){const k=ch([[T_FAN,0],[T_CLOUD,.7],[T_ANT,1],[T_LAUNCH,1.6],[T_LAUNCH+1.2,0]],t);if(k<=.02)return;const P=pose(t);
 const cx=640+ (t<T_LAUNCH?0:(P.hx-640)),cy=(t<T_LAUNCH?648:P.hy+170);
 for(let i=0;i<9;i++){const R=rng(300+i);const a0=R()*TAU,sp=(.9+R()*.8)*(i%2?1:-1);const pts=[];const grow=(1+.8*k);
  for(let s=0;s<=1.001;s+=.07){const ang=a0+sp*t*(.6+k)+s*3.6*(i%2?1:-1);const rr=(36+s*(190+R()*60))*grow;pts.push([cx+Math.cos(ang)*rr,cy+Math.sin(ang)*rr*.2-s*(40+60*k)+ (i%2?0:-6)])}
  const isFront=Math.sin(a0+sp*t)>0;if(isFront!==front)continue;
  ribbon(c,pts,u=>Math.sin(u*Math.PI)*(18+10*k),`rgba(238,244,255,${.34*Math.min(1,k)})`,{seg:3});
  ribbon(c,pts,u=>Math.sin(u*Math.PI)*(6+4*k),`rgba(255,246,224,${.35*Math.min(1,k)})`,{seg:3,off:.3})}}
function drawTrail(c,t,sd){if(t<T_LAUNCH+.04||t>T_LAUNCH+6.5)return;const pts=[];const n=18;
 for(let k=0;k<n;k++){const tt=t-k*.045;const P=pose(Math.max(tt,T_LAUNCH-.3));pts.push([P.hx+Math.sin(k*.5+t*3)*4,P.hy+188])}
 const fade=1-sst(T_LAUNCH+3.2,T_LAUNCH+6.2,t);
 ribbon(c,pts,u=>lerp(96,6,Math.pow(u,.8)),`rgba(255,226,170,${.5*fade})`,{seg:3});
 ribbon(c,pts,u=>lerp(60,4,Math.pow(u,.8)),`rgba(255,250,236,${.7*fade})`,{seg:3,off:.15});
 ribbon(c,pts.map((p,i)=>[p[0]-26-i*1.5,p[1]+i*4]),u=>lerp(18,2,u),`rgba(255,236,200,${.5*fade})`,{seg:3});
 ribbon(c,pts.map((p,i)=>[p[0]+28+i*1.6,p[1]+i*5]),u=>lerp(14,2,u),`rgba(255,236,200,${.45*fade})`,{seg:3})}
function drawSpeed(c,t,cam,focus){const v=velAt(t)/1180;if(v<.12)return;const R=rng(77);const sc=v;
 for(let i=0;i<56;i++){const x0=(R()-.5)*1900+focus[0],sp=1200+R()*1600,off=R()*1300,lenk=.07+R()*.11;
  const y=((off+t*sp*sc)%1500)-250;const len=lenk*sp*sc*.45;const dx=(x0-focus[0])*.04;
  inkLine(c,[[x0,y-len],[x0+dx*len*.02,y]],{w:1.2+R()*2.6,col:`rgba(255,244,218,${(.2+R()*.4)*Math.min(1,v*1.4)})`,t0:.9,t1:.1,raw:true,seg:1})}}
function drawShock(c,t,focus){const u=t-T_LAUNCH;if(u<0||u>1.3)return;const e=1-Math.pow(1-clamp(u/1.3),2.6);const rx=40+900*e,ry=rx*.2;const a=1-clamp(u/1.3);
 const pts=[];for(let k=0;k<=40;k++){const th=k/40*TAU;pts.push([focus[0]+Math.cos(th)*rx,focus[1]+Math.sin(th)*ry])}
 inkLine(c,pts,{w:26*a+3,col:`rgba(30,24,40,${.35*a})`,closed:true,seg:2,seed:5,bias:0,jit:2});
 inkLine(c,pts,{w:14*a+2,col:`rgba(255,244,222,${.85*a})`,closed:true,seg:2,seed:9,jit:1.5})}
const GLINTS=(()=>{const R=rng(31),a=[];for(let i=0;i<90;i++)a.push({x:R()*W,y:R()*1000,p:.6+R()*1.3,s:2+R()*5.5,ph:R()*TAU,sp:2+R()*4});return a})();
function drawGlints(c,t,cam){const a=sst(T_LAUNCH+.4,T_LAUNCH+2,t)*(1-sst(27.4,29,t)*.5);if(a<=0)return;
 for(const g of GLINTS){const y=((g.y+cam*g.p*.6)%1100)-120;const tw=Math.pow(Math.max(0,Math.sin(t*g.sp+g.ph)),3);if(tw<.05)continue;const s=g.s*(.5+tw);
  c.strokeStyle=`rgba(255,240,196,${a*tw})`;c.lineWidth=1.2;c.beginPath();c.moveTo(g.x-s,y);c.lineTo(g.x+s,y);c.moveTo(g.x,y-s);c.lineTo(g.x,y+s);c.stroke();
  c.fillStyle=`rgba(255,250,230,${a*tw})`;c.beginPath();c.arc(g.x,y,s*.18,0,TAU);c.fill()}}

/* ================= SKY / SUN / RAYS ================= */
function drawSky(c,t,cam){const d=sst(0,10,t),hi=clamp(cam/3400,0,1);
 const stops=[[0,mix(mix([20,28,66],[70,98,166],d),[86,130,190],hi)],[.3,mix(mix([54,56,108],[160,134,172],d),[150,150,200],hi)],[.56,mix(mix([100,84,136],[236,166,152],d),[244,176,156],hi)],[.78,mix(mix([148,114,140],[255,204,152],d),[255,210,162],hi)],[1,mix(mix([176,138,140],[255,226,172],d),[255,230,184],hi)]];
 const y0=-250+cam*.05,y1=760+cam*.1;const g=c.createLinearGradient(0,y0,0,y1);for(const [p,col] of stops)g.addColorStop(p,rgb(col));c.fillStyle=g;c.fillRect(-300,-600,W+600,H+1600);
 c.globalAlpha=.5;c.drawImage(BG.wash,-40,-OY-30+cam*.04,W+80,H+60);c.globalAlpha=1}
function sunPos(t,cam){const u=sunUpAt(t);return[SUN.x,lerp(SUN.yStart,SUN.yEnd,eio(u))-14*sst(10,28,t)+cam*.002]}
function drawSun(c,t,cam){const [sx,sy]=sunPos(t,cam);const u=sunUpAt(t);const R=SUN.r*(1+.12*sst(16,26,t));
 const warm=mix([236,84,60],[255,232,176],sst(.1,1.2,u+sst(9,16,t)*.6));
 const halo=[[R*6.4,.05],[R*4.2,.08],[R*2.8,.12],[R*1.8,.2]];
 for(const [r,a] of halo){c.beginPath();for(let k=0;k<=48;k++){const th=k/48*TAU,rr=r*(1+.02*Math.sin(th*7+t*.4)+.02*Math.sin(th*3));k?c.lineTo(sx+Math.cos(th)*rr,sy+Math.sin(th)*rr):c.moveTo(sx+Math.cos(th)*rr,sy+Math.sin(th)*rr)}c.closePath();c.fillStyle=`rgba(255,${180+u*30|0},${120+u*30|0},${a*(.4+.6*u)})`;c.fill()}
 const g=c.createRadialGradient(sx,sy,R*.9,sx,sy,R*9);g.addColorStop(0,`rgba(255,200,130,${.35*u})`);g.addColorStop(1,'rgba(255,200,130,0)');c.fillStyle=g;c.fillRect(sx-R*9,sy-R*9,R*18,R*18);
 c.beginPath();for(let k=0;k<=60;k++){const th=k/60*TAU,rr=R*(1+.012*Math.sin(th*9+1)+.01*Math.sin(th*5));k?c.lineTo(sx+Math.cos(th)*rr,sy+Math.sin(th)*rr):c.moveTo(sx+Math.cos(th)*rr,sy+Math.sin(th)*rr)}c.closePath();
 c.fillStyle=rgb(warm);c.fill();c.save();c.clip();c.fillStyle=rgb(mix(warm,[255,250,230],.5),.9);c.beginPath();c.arc(sx-R*.12,sy-R*.14,R*.8,0,TAU);c.fill();c.fillStyle='rgba(255,255,244,.8)';c.beginPath();c.arc(sx-R*.2,sy-R*.22,R*.52,0,TAU);c.fill();c.restore();
 return [sx,sy]}
function drawRays(c,t,cam){const u=sunUpAt(t);if(u<=0.02)return;const [sx,sy]=sunPos(t,cam);c.save();c.globalCompositeOperation='lighter';
 const k=u*(1-.35*sst(19,26,t));
 for(let i=0;i<9;i++){const base=Math.PI*(.5+i*.06)+(vnoise(i*1.7,t*.1)-.5)*.1;const wd=.02+.05*vnoise(i*3.1,7.7);const L=1900;const a=(.025+.04*vnoise(t*.4+i*2.3,i))*k;
  const x1=sx+Math.cos(base-wd)*L,y1=sy+Math.sin(base-wd)*L,x2=sx+Math.cos(base+wd)*L,y2=sy+Math.sin(base+wd)*L;
  const g=c.createLinearGradient(sx,sy,sx+Math.cos(base)*L*.8,sy+Math.sin(base)*L*.8);g.addColorStop(0,`rgba(255,214,150,${a*1.6})`);g.addColorStop(1,'rgba(255,214,150,0)');
  c.fillStyle=g;c.beginPath();c.moveTo(sx,sy);c.lineTo(x1,y1);c.lineTo(x2,y2);c.closePath();c.fill()}
 c.restore()}

/* ================= INTRO LIFE (birds, drifting needles) & COMPANION CRANE ================= */
const BIRDS=[{x0:-100,y:190,sp:120,t0:1.0,s:2.0,k:0},{x0:-220,y:225,sp:105,t0:2.0,s:1.6,k:1.7},{x0:-80,y:165,sp:130,t0:3.6,s:1.4,k:3.1},{x0:-300,y:210,sp:100,t0:4.4,s:1.2,k:4.4}];
function drawBirds(c,TRx){for(const b of BIRDS){const u=TRx-b.t0;if(u<0)continue;const x=b.x0+u*b.sp,y=b.y+Math.sin(u*.5+b.k)*14-u*3;if(x>W+80)continue;const a=sst(0,1.5,u)*(1-sst(7,9,TRx));if(a<=.02)continue;
  const fl=Math.sin(u*7+b.k)*.9;c.save();c.translate(x,y);c.scale(b.s,b.s);c.globalAlpha=a*.85;
  inkLine(c,[[-16,-5*fl-2],[-8,-9*fl-5],[0,0]],{w:2.2,col:'#d8d0e6',t0:.1,t1:.1,seg:3});inkLine(c,[[0,0],[8,-9*fl-5],[16,-5*fl-2]],{w:2.2,col:'#d8d0e6',t0:.1,t1:.1,seg:3});c.restore()}c.globalAlpha=1}
const DRIFT=(()=>{const R=rng(4242),a=[];for(let i=0;i<16;i++)a.push({x:90+R()*300,y0:300+R()*260,sp:14+R()*14,ph:R()*TAU,k:R(),t0:R()*9,leaf:R()<.2});return a})();
function drawDrift(c,TRx){if(TRx>16)return;const fa=1-sst(9,14,TRx);for(const d of DRIFT){const u=TRx-d.t0;if(u<0)continue;const L=22;const f=(u%L)/L;const x=d.x+Math.sin(u*.9+d.ph)*26+f*60,y=d.y0+f*420;const a=Math.sin(f*Math.PI)*.85*fa;if(a<=.02)continue;
  c.save();c.translate(x,y);c.rotate(u*.9+d.ph);c.globalAlpha=a;
  if(d.leaf){c.fillStyle=rgb(mix([192,104,58],[224,172,76],d.k),1);c.beginPath();c.ellipse(0,0,5,2.4,0,0,TAU);c.fill()}
  else{c.strokeStyle=rgb(d.k<.5?PINE.m:PINE.l,1);c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(-6,0);c.lineTo(5,0);c.moveTo(-6,2);c.lineTo(6,2.5);c.stroke()}
  c.restore()}c.globalAlpha=1}
function compPos(TRx,hx,cy){const e1=eio((TRx-24)/5),e3=Math.pow(clamp((TRx-35.5)/4.5),2);
 const bx=lerp(-260,hx-330,e1),by=lerp(cy-470,cy-150,e1);
 const dr=sst(29,31,TRx);const x=lerp(bx+dr*36*Math.sin((TRx-29)*.5),1980,e3),y=lerp(by+dr*14*Math.sin((TRx-29)*.8),cy-150-500,e3);return[x,y]}
function drawCompanion(c,t,cam,sd){if(TR<24||TR>TR_END-1.2)return;const P=pose(t);const cy=P.hy+cam;const [x,yc]=compPos(TR,P.hx,cy);const [x2,y2c]=compPos(TR+.1,P.hx,cy);
 const ang=clamp(Math.atan2(y2c-yc,x2-x+9),-.6,.6)*.6-.05;const sc=1.35;
 drawCrane(c,t,sd,litAt(t),{x:x,y:yc-cam*.9,ang:ang,ph:TR*5.8,A:.5,scl:sc})}

/* ================= FRAME RENDER ================= */
const cvs=document.getElementById('c'),ctx=cvs.getContext('2d');
const CL=mk(W,H),cl=CL.getContext('2d');
function zoomAt(t){return 1+.05*eio((t-10)/6)+.07*sst(T_LAUNCH-.1,T_LAUNCH+.4,t)-.2*sst(21,28,t)}
function shakeAt(t,fi){const A=ch([[10.8,0],[T_CLOUD,1.3],[T_ANT,3.2],[T_LAUNCH-.1,.3],[T_LAUNCH+.1,9],[T_LAUNCH+1.4,3],[20.5,.6],[22,0]],t);const r=rng(fi*13+3);return[(r()-.5)*2*A,(r()-.5)*2*A*1.2]}
function setWorld(c,t,shk){const ik=1-eio(TR/9);const g2=sst(.8,2.6,TR)*(1-sst(5.6,8,TR));const z=zoomAt(t)*(1+.08*ik*(1-g2))*(1+.32*g2);const cx=lerp(W/2,740,g2),cy=lerp(H/2,545-OY,g2);c.setTransform(1,0,0,1,0,0);c.translate(W/2,H/2);c.scale(z,z);c.translate(-cx+shk[0]+56*ik*(1-g2),-cy+shk[1]);c.translate(0,-OY)}
function hold(t){return t<T_CRANE-1?12:(t<T_LAUNCH-.5?12:(t<22.5?24:12))}
function render(Tr){
 TR=clamp(Tr,0,TR_END);const t=warp(TR);const cam=camUpAt(t);const fi=Math.floor(TR*24);const shk=shakeAt(t,fi);
 const hz=hold(t),qt=warp(Math.floor(TR*hz+1e-6)/hz),seedF=(Math.floor(TR*hz+1e-6)%3)*2.31;
 /* ---- background ---- */
 setWorld(ctx,t,shk);ctx.globalAlpha=1;
 drawSky(ctx,t,cam);
 /* far high clouds */
 const cloudPass=(lo,hi)=>{const reveal=sst(120,800,cam);if(reveal<=0)return;for(const k of BG.clouds){if(k.p<lo||k.p>=hi)continue;const sy=k.wy+cam*k.p;if(sy<-260||sy>1000)continue;const spr=BG.cloudSpr[k.spr];const w=spr.width*k.sc,h=spr.height*k.sc;const x=((k.x-t*4*k.p)%(W+500)+W+500)%(W+500)-250;
   let oa=1;if(t>12){const sp=sunPos(t,cam);const ddx=Math.abs(x-sp[0]),ddy=Math.abs(sy-OY*0-sp[1]);const sunHit=ddx<w*.5+110&&ddy<h*.38+110;const cp=pose(t);const cxp=cp.hx,cyp=cp.hy+cam;const chHit=t>T_LAUNCH-.5&&Math.abs(x-cxp)<w*.5+120&&Math.abs(sy-cyp)<h*.4+200;if(sunHit)oa*=.12;if(chHit&&k.p>=.6)oa*=.1}
   ctx.globalAlpha=k.al*reveal*oa;ctx.save();ctx.translate(x,sy);if(k.flip)ctx.scale(-1,1);ctx.drawImage(spr,-w/2,-h/2,w,h);ctx.restore()}ctx.globalAlpha=1};
 cloudPass(0,.6);
 const sunP=drawSun(ctx,t,cam);drawBirds(ctx,TR);
 const layer=(L,p)=>{ctx.drawImage(L.cv,0,L.y0+cam*p);const lit=litAt(t);if(lit>.02){ctx.globalAlpha=.9*lit;ctx.drawImage(L.rim,0,L.y0+cam*p);ctx.globalAlpha=1}};
 const aW=sst(4.5,10.5,t);
 const mist=(m)=>{const off=((t*m.sp)%W+W)%W;const y=m.y-60+cam*m.p;
  for(const [cv,al] of [[m.cool,1-aW*.75],[m.warm,aW]]){if(al<=.01)continue;ctx.globalAlpha=al;ctx.drawImage(cv,-off,y);ctx.drawImage(cv,W-off,y)}ctx.globalAlpha=1};
 layer(BG.L1,.1);mist(BG.mist[0]);layer(BG.L2,.2);mist(BG.mist[1]);layer(BG.L3,.36);mist(BG.mist[2]);layer(BG.L4,.6);mist(BG.mist[3]);
 cloudPass(.6,.8);
 /* cliff + great pine (pine shivers when the crane pushes off) */
 ctx.drawImage(BG.cliff,0,cam);ctx.globalAlpha=.85*litAt(t);ctx.drawImage(BG.foreRim,0,cam);ctx.globalAlpha=1;
 {const u=t-(T_CRANE+.32);const sw=u>0?.018*Math.exp(-2.4*u)*Math.sin(15*u):0;const sw2=.002*Math.sin(t*.6);ctx.save();ctx.translate(210,cam+880);ctx.rotate(sw+sw2);ctx.translate(-210,-880);ctx.drawImage(BG.pine,0,0);
  if(litAt(t)>.02){ctx.globalCompositeOperation='source-atop'}ctx.restore()}
 drawDrift(ctx,TR);
 /* ---- crane ---- */
 if(t<T_TAKE+8){ctx.save();ctx.translate(0,cam*.9);drawCrane(ctx,qt<T_CRANE-1?t:warp(Math.floor(TR*12)/12),seedF,litAt(t));ctx.restore()}
 ctx.save();ctx.translate(0,cam*.9);drawCompanion(ctx,t,cam,seedF);ctx.restore();
 /* mist swirl at the feet (back half) */
 ctx.save();ctx.translate(0,cam);drawSwirlMist(ctx,t,false);ctx.restore();
 ctx.save();ctx.translate(0,cam);drawTrail(ctx,t,seedF);ctx.restore();
 /* ---- character layer ---- */
 cl.setTransform(1,0,0,1,0,0);cl.clearRect(0,0,W,H);setWorld(cl,t,shk);cl.translate(0,cam);
 const K0=kin(qt);const cs=K0.P.cs;cl.save();cl.translate(K0.P.hx,K0.P.hy);cl.scale(cs,cs);cl.translate(-K0.P.hx,-K0.P.hy);
 drawCloud(cl,t,K0,false,seedF);drawChar(cl,qt,seedF*1.0+1,seedF);drawCloud(cl,t,K0,true,seedF+4);cl.restore();
 cl.setTransform(1,0,0,1,0,0);cl.globalCompositeOperation='source-atop';
 const ambK=sst(3,10,t);cl.fillStyle=rgb(mix([70,92,170],[255,196,130],ambK),.22*(1-.45*ambK));cl.fillRect(0,0,W,H);cl.globalCompositeOperation='source-over';
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(CL,0,0);
 setWorld(ctx,t,shk);
 /* front swirl, foreground mist */
 ctx.save();ctx.translate(0,cam);drawSwirlMist(ctx,t,true);ctx.restore();
 mist(BG.mist[4]);
 /* motion fx in screen-ish space */
 {const K=K0;const focus=[K.P.hx,K.P.hy+cam];
  ctx.save();ctx.translate(0,cam);drawNeedles(ctx,t,cam,seedF);ctx.restore();
  ctx.save();drawSpeed(ctx,t,cam,focus);drawShock(ctx,t,[K.P.hx,650+cam*0+(t>T_LAUNCH?K.P.hy+cam+170-(650):0)]);ctx.restore()}
 cloudPass(.8,9);
 drawRays(ctx,t,cam);drawGlints(ctx,t,cam);
 /* ---- grade & finish (screen space) ---- */
 ctx.setTransform(1,0,0,1,0,0);
 {const d=sst(0,9,t);ctx.globalCompositeOperation='multiply';ctx.fillStyle=rgb(mix([150,160,214],[255,236,214],d),1);ctx.globalAlpha=.32*(1-d*.7);ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
  ctx.globalCompositeOperation='soft-light';const [sx,sy]=sunP;const rg=ctx.createRadialGradient(sx,sy-OY,10,sx,sy-OY,900);rg.addColorStop(0,`rgba(255,196,110,${.9*sunUpAt(t)})`);rg.addColorStop(1,'rgba(255,150,100,0)');ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='source-over'}
 const fl=t>T_LAUNCH?Math.exp(-(t-T_LAUNCH)*8)*.55:0;if(fl>.01){ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(255,226,170,${fl})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}
 {const vg=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(10,8,20,0)');vg.addColorStop(1,'rgba(10,8,22,.5)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)}
 {const r=rng(Math.floor(t*12)+1);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.62;ctx.drawImage(BG.paper,-6+r()*6,-6+r()*6,W+12,H+12);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 drawShout(ctx,t);drawTitle(ctx,t);
 const fin=Math.max(1-sst(0,2.4,TR),sst(TR_END-3.2,TR_END-.1,TR));if(fin>0){ctx.fillStyle=`rgba(7,8,11,${fin})`;ctx.fillRect(0,0,W,H)}
}
const SHOUTS=[{txt:'구름아, 솟아라!',a:13.0,b:16.2,x:150,y:250,sz:72,rot:-.05},{txt:'더 높이!',a:17.45,b:20.4,x:190,y:330,sz:120,rot:-.08,sk:1},{txt:'더 높이!!',a:21.7,b:24,x:170,y:250,sz:78,rot:-.04}];
function drawShout(c,t,shk0){for(const s of SHOUTS){if(t<s.a||t>s.b)continue;const al=sst(s.a,s.a+.2,t)*(1-sst(s.b-.6,s.b,t));if(al<=.01)continue;
  c.save();c.font=`900 ${s.sz}px "Noto Serif KR","Nanum Myeongjo","Batang",serif`;c.textBaseline='alphabetic';const chars=[...s.txt];const ws=chars.map(ch_=>c.measureText(ch_).width);
  const R=rng(Math.floor(t*24)+7);const sx=s.sk?(R()-.5)*6:0,sy=s.sk?(R()-.5)*6:0;c.translate(s.x+sx,s.y+sy);c.rotate(s.rot);
  let x=0;chars.forEach((ch_,i)=>{const u=clamp((t-s.a-i*.07)/.28);const pop=1+.55*(1-eio(u));c.save();c.globalAlpha=al*sst(0,.5,u);c.translate(x+ws[i]/2,-s.sz*.3);c.scale(pop,pop);c.translate(-ws[i]/2,s.sz*.3);
   c.lineJoin='round';c.lineWidth=s.sz*.14;c.strokeStyle='rgba(22,16,28,.95)';c.strokeText(ch_,0,0);c.fillStyle=s.sk?'rgb(255,230,160)':'rgb(252,244,224)';c.fillText(ch_,0,0);c.restore();x+=ws[i]*.98});
  c.restore()}}
function drawTitle(c,t){const a=sst(24.4,26.4,t);if(a<=0)return;c.save();c.globalAlpha=a;
 c.font='700 54px "Noto Serif KR","Nanum Myeongjo","Batang",serif';c.fillStyle='rgba(30,22,34,.92)';c.textAlign='center';
 const txt='새벽의도사';let y=170;for(const ch_ of txt){c.fillText(ch_,230,y);y+=(ch_==='의'?72:62)}
 c.font='400 20px "Noto Serif KR","Batang",serif';c.fillStyle='rgba(60,40,44,.8)';let y2=190;for(const ch_ of '曉道士昇天'){c.fillText(ch_,160,y2);y2+=30}
 c.fillStyle='rgb(176,44,36)';c.fillRect(150,y+10,44,44);c.fillStyle='rgb(250,226,208)';c.font='700 30px "Noto Serif KR","Batang",serif';c.fillText('道',172,y+43);c.restore()}

/* ================= RUN ================= */
let T=0,last=0,playing=true,ready=false;
function frame(now){if(!ready)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(playing){T=Math.min(TR_END,T+dt)}render(T);
 if(T>=TR_END-.01)document.getElementById('hud').style.opacity='.8';requestAnimationFrame(frame)}
window.__seek=t=>{T=t;render(t)};window.__end=()=>TR_END;
window.addEventListener('keydown',e=>{if(e.code==='Space'){playing=!playing;e.preventDefault()}});
cvs.addEventListener('click',()=>{T=0;playing=true;document.getElementById('hud').style.opacity='0'});
setTimeout(()=>{try{buildBackground();runSim();ready=true;playing=false;render(0);const l=document.getElementById('load');setTimeout(()=>{l.style.opacity=0;setTimeout(()=>l.remove(),1500);playing=true},window.__fast?0:3200);last=performance.now();requestAnimationFrame(frame);window.__ready=true}catch(e){document.getElementById('load').textContent='오류: '+e.message;console.error(e)}},60);
</script></body></html>
