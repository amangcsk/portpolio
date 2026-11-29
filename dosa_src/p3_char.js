
/* ================= TIMELINE CHANNELS ================= */
const HIP0=[640,603];
const T_CRANE=8.0, T_EYES=9.75, T_FAN=11.4, T_CLOUD=13.6, T_ANT=16.7, T_LAUNCH=17.25;
const COL={ink:'#17121a',robe:[46,88,164],robeS:[24,42,112],robeH:[116,156,214],ivory:[240,232,210],ivoryS:[198,198,210],skin:[246,216,186],skinS:[214,166,138],hair:[28,26,36],sash:[190,58,46],sashS:[118,34,36],gold:[255,214,130]};
function velAt(t){const u=t-T_LAUNCH;if(u<0)return 0;return 1180*(1-Math.exp(-u/.17))*(.12+.88*(1-sst(2.3,5.8,u)))*(1-sst(9.3,11.6,u))}
const ALT=[],REL=[];
(function(){let a=0;const N=Math.ceil(T_END*60)+2;for(let i=0;i<N;i++){const t=i/60;a+=velAt(t)/60;ALT.push(a)}})();
const altL=t=>ALT[Math.min(ALT.length-1,Math.max(0,Math.round(t*60)))];
const hoverAt=t=>ch([[T_CLOUD+1,0],[T_ANT,46]],t)+(t>T_CLOUD+1&&t<T_LAUNCH?2.4*Math.sin((t-T_CLOUD)*2.1):0);
const relAt=t=>ch([[T_LAUNCH,0],[T_LAUNCH+.9,120],[21,70],[24.5,200],[28,270]],t);
const camUpAt=t=>Math.max(0,.4*hoverAt(t)+altL(t)-relAt(t));
const sunUpAt=t=>sst(4.6,9.6,t);
const litAt=t=>sst(6.2,9.4,t);
/* ---- time warp: real time TR (0..~60s) -> internal scene time t (0..29). slow calm beats, keep launch burst 1x ---- */
const WS=[[0,1.3],[6.5,1.3],[8.5,1.1],[15,1.1],[16.8,1],[18.2,1],[21,2],[29,2]];
const WT=[0];(function(){const n=Math.ceil(T_END*240);let a=0;for(let i=0;i<n;i++){a+=ch(WS,(i+.5)/240)/240;WT.push(a)}})();
const TR_END=WT[WT.length-1];let TR=0;
function warp(x){x=clamp(x,0,TR_END);let lo=0,hi=WT.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(WT[m]<=x)lo=m;else hi=m}const f=(x-WT[lo])/((WT[hi]-WT[lo])||1);return(lo+f)/240}

function pose(t){
 const gr=ch([[0,0],[.6,0],[1.6,1],[3.6,1],[4.7,0]],t);
 const s=ch([[0,0],[14.4,0],[16.5,1]],t);
 const crouch=ch([[T_ANT,0],[T_LAUNCH-.1,1],[T_LAUNCH+.35,0]],t);
 const hover=hoverAt(t);
 const lean=.4*gr+ch([[0,.02],[T_ANT,0],[T_LAUNCH-.1,.2],[T_LAUNCH+.4,-.12],[20,-.1],[24,.08],[28,.1]],t);
 const tilt=.12*gr+ch([[0,.12],[T_CRANE,.12],[9.9,.03],[10.8,-.1],[13,-.22],[16.4,-.3],[T_LAUNCH-.1,.1],[T_LAUNCH+.5,-.5],[22,-.5],[28,-.42]],t);
 const eye=ch([[0,0],[T_EYES,0],[T_EYES+.3,.32],[T_EYES+.95,.34],[T_EYES+1.5,1],[99,1]],t);
 const brow=ch([[0,0],[T_FAN,0],[14,.7],[17,1]],t);
 const a1=ch([[0,1.5],[T_FAN,1.5],[T_CLOUD+.2,-.45],[T_ANT,-.7],[T_LAUNCH-.1,-.2],[T_LAUNCH+.35,-.62],[24,-.6]],t);
 const a2=ch([[0,.7],[T_FAN,.7],[T_CLOUD+.2,-1.0],[T_ANT,-1.05],[T_LAUNCH-.1,-.5],[T_LAUNCH+.35,-.95],[24,-.9]],t);
 const fanA=ch([[0,2.54],[T_FAN,2.54],[T_FAN+1.3,1.3],[T_CLOUD,.35],[T_LAUNCH-.1,.5],[T_LAUNCH+.3,.25]],t);
 const b1=ch([[0,1.15],[12,1.15],[14.2,.55],[T_ANT,.35],[T_LAUNCH+.35,.1]],t);
 const b2=ch([[0,.75],[12.6,.75],[14.6,.45],[T_ANT,.3],[T_LAUNCH+.35,-.12]],t);
 const breath=Math.sin(t*1.55)*(1-sst(9,12,t)*.4);
 const cs=1.3*(1-.55*sst(20.6,27.5,t));
 const hx=HIP0[0]+420*Math.pow(sst(T_LAUNCH+.1,25,t),1.25);
 const hy=HIP0[1]-hover-altL(t)+ (crouch*22);
 return {gr,s,crouch,hover,lean,tilt,eye,brow,a1,a2,fanA,b1,b2,breath,cs,hx,hy,t}}

const SEAT=[[-8,-128],[-30,-108],[-38,-60],[-44,-10],[-86,20],[-100,32],[-20,38],[50,38],[104,34],[108,18],[96,2],[70,-2],[44,-18],[34,-50],[30,-86],[24,-112],[12,-128]];
const STAND=[[-8,-128],[-32,-108],[-42,-60],[-46,-10],[-50,60],[-56,130],[-44,168],[0,172],[36,170],[42,140],[40,90],[38,40],[36,-10],[34,-50],[30,-86],[24,-112],[12,-128]];
const bodyLocal=(s,i)=>[lerp(SEAT[i][0],STAND[i][0],s),lerp(SEAT[i][1],STAND[i][1],s)];

function kin(t){const P=pose(t);const cr_=1-.13*P.crouch;const ca=Math.cos(P.lean),sa=Math.sin(P.lean);
 const tp=(lx,ly)=>{ly*=cr_;ly+=P.breath*(ly<-40?-1.2:0);return[P.hx+lx*ca-ly*sa,P.hy+lx*sa+ly*ca]};
 const K={P,tp,ca,sa};
 K.neck=tp(10,-126);
 const shN=tp(10,-104),shF=tp(-12,-108);K.shN=shN;K.shF=shF;
 const arm=(sh,a1,a2,u,f)=>{const A1=a1+P.lean,A2=a2+P.lean;const e=[sh[0]+Math.cos(A1)*u,sh[1]+Math.sin(A1)*u];const w=[e[0]+Math.cos(A2)*f,e[1]+Math.sin(A2)*f];return{e,w,A1,A2}};
 const ik=(sh,tg,l1,l2)=>{let dx=tg[0]-sh[0],dy=tg[1]-sh[1];const dm=Math.hypot(dx,dy)||1;const d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+1,dm));const a=Math.atan2(dy,dx);const th=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const A1=a+th;const e=[sh[0]+Math.cos(A1)*l1,sh[1]+Math.sin(A1)*l1];return[A1,Math.atan2(tg[1]-e[1],tg[0]-e[0])]};
 const th_=t*10.2;K.th=th_;K.ST=[P.hx+132,P.hy+43];/* inkstone top centre (ground-fixed) */
 let a1=P.a1,a2=P.a2,b1=P.b1,b2=P.b2;
 if(P.gr>.001){const tg=[K.ST[0]-4+17*Math.cos(th_),K.ST[1]-22+4.5*Math.sin(th_)];const r=ik(shN,tg,64,58);a1=lerp(a1,r[0]-P.lean,P.gr);a2=lerp(a2,r[1]-P.lean,P.gr);
  const tf=[P.hx+84,P.hy+4];const rf=ik(shF,tf,62,54);b1=lerp(b1,rf[0]-P.lean,P.gr);b2=lerp(b2,rf[1]-P.lean,P.gr)}
 K.armN=arm(shN,a1,a2,64,58);K.armF=arm(shF,b1,b2,62,54);
 const hc=(()=>{const a=P.tilt+P.lean;const cx=K.neck[0]+Math.cos(a)*0-Math.sin(a)*(-30)+Math.cos(a)*4,cy=K.neck[1]+Math.sin(a)*4+Math.cos(a)*(-30);return[cx,cy,a]})();
 K.head=hc;K.hw=(x,y)=>{const a=hc[2],c=Math.cos(a),s=Math.sin(a);return[hc[0]+x*c-y*s,hc[1]+x*s+y*c]};
 K.body=[];for(let i=0;i<17;i++){const b=bodyLocal(P.s,i);K.body.push(tp(b[0],b[1]))}
 return K}

/* ================= CLOTH / HAIR SIMULATION (verlet, precomputed => drag & overlap) ================= */
const perpDown=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;if(ny<0){nx=-nx;ny=-ny}return[nx,ny]};
const DEFS=[
 {id:'nsw',n:5,len:K=>60,anc:K=>{const p=perpDown(K.armN.e,K.armN.w);return[K.armN.w[0]+p[0]*17,K.armN.w[1]+p[1]*17]},wk:1},
 {id:'nse',n:5,len:K=>32,anc:K=>{const p=perpDown(K.armN.e,K.armN.w);return[lerp(K.armN.e[0],K.armN.w[0],.16)+p[0]*15,lerp(K.armN.e[1],K.armN.w[1],.16)+p[1]*15]},wk:1},
 {id:'fsw',n:5,len:K=>54,anc:K=>{const p=perpDown(K.armF.e,K.armF.w);return[K.armF.w[0]+p[0]*15,K.armF.w[1]+p[1]*15]},wk:1},
 {id:'fse',n:5,len:K=>28,anc:K=>{const p=perpDown(K.armF.e,K.armF.w);return[lerp(K.armF.e[0],K.armF.w[0],.16)+p[0]*13,lerp(K.armF.e[1],K.armF.w[1],.16)+p[1]*13]},wk:1},
 {id:'bp1',n:7,len:K=>16+120*K.P.s,anc:K=>K.tp(-42,-14),wk:1.5},
 {id:'bp2',n:7,len:K=>12+92*K.P.s,anc:K=>K.tp(-46,8),wk:1.7},
 {id:'sa1',n:5,len:K=>76,anc:K=>K.tp(-40,-34),wk:1.9},
 {id:'sa2',n:5,len:K=>58,anc:K=>K.tp(-38,-32),wk:2.1},
 {id:'hb1',n:6,len:K=>66,anc:K=>K.hw(-24,-19),wk:2.3},
 {id:'hb2',n:6,len:K=>52,anc:K=>K.hw(-24,-17),wk:2.5},
 {id:'hr1',n:6,len:K=>70,anc:K=>K.hw(-23,-6),wk:2.6},
 {id:'hr2',n:6,len:K=>86,anc:K=>K.hw(-24,4),wk:2.8},
 {id:'hr3',n:6,len:K=>60,anc:K=>K.hw(-19,13),wk:2.4},
 {id:'hm1',n:3,len:K=>6+30*K.P.s,anc:K=>{const b=bodyLocal(K.P.s,5);return K.tp(b[0],b[1])},wk:1.3},
 {id:'hm2',n:3,len:K=>6+30*K.P.s,anc:K=>{const b=bodyLocal(K.P.s,6);return K.tp(b[0],b[1])},wk:1.1},
 {id:'hm3',n:3,len:K=>6+26*K.P.s,anc:K=>{const b=bodyLocal(K.P.s,7);return K.tp(b[0],b[1])},wk:1},
 {id:'hm4',n:3,len:K=>6+26*K.P.s,anc:K=>{const b=bodyLocal(K.P.s,8);return K.tp(b[0],b[1])},wk:1}];
DEFS.forEach((d,i)=>d.i=i);
const SIM={frames:[],ix:{}};DEFS.forEach(d=>SIM.ix[d.id]=d.i);
function runSim(){const N=Math.ceil(T_END*60)+1;const ch_=DEFS.map(d=>({p:[],q:[]}));
 const K0=kin(0);DEFS.forEach((d,i)=>{const a=d.anc(K0),L=d.len(K0),c=ch_[i];for(let j=0;j<d.n;j++){c.p.push([a[0],a[1]+L*j/(d.n-1)]);c.q.push([a[0],a[1]+L*j/(d.n-1)])}});
 const dt=1/60;
 for(let s=0;s<N;s++){const t=s*dt,K=kin(t),v=velAt(t)/1180;
  DEFS.forEach((d,i)=>{const c=ch_[i],a=d.anc(K),L=d.len(K),seg=L/(d.n-1);c.p[0]=[a[0],a[1]];
   for(let j=1;j<d.n;j++){const p=c.p[j],q=c.q[j];
    const turb=(vnoise(t*1.9+d.i*3.7,j*.8)-.5)*2,turb2=(vnoise(t*1.5+d.i*5.1,j*.9+20)-.5)*2;
    const wx=(-170*(.55+.45*Math.sin(t*.8+d.i))-v*1500+turb*(260+1500*v))*d.wk*.6;
    const wy=(turb2*(160+900*v)+ v*2600)*d.wk*.55;
    const ax=wx,ay=520+wy;
    const vx=(p[0]-q[0])*.985,vy=(p[1]-q[1])*.985;q[0]=p[0];q[1]=p[1];p[0]+=vx+ax*dt*dt;p[1]+=vy+ay*dt*dt;if(t<T_CLOUD+.8&&p[1]>646)p[1]=646}
   for(let it=0;it<6;it++){for(let j=1;j<d.n;j++){const a_=c.p[j-1],b=c.p[j];let dx=b[0]-a_[0],dy=b[1]-a_[1];const l=Math.hypot(dx,dy)||.001;const k=(l-seg)/l;if(j===1){b[0]-=dx*k;b[1]-=dy*k}else{b[0]-=dx*k*.5;b[1]-=dy*k*.5;a_[0]+=dx*k*.5;a_[1]+=dy*k*.5;c.p[0]=[a[0],a[1]]}}}
   c.p[0]=[a[0],a[1]]});
  SIM.frames.push(ch_.map(c=>c.p.map(pt=>[pt[0],pt[1]])))}}
const simAt=qt=>SIM.frames[Math.min(SIM.frames.length-1,Math.max(0,Math.round(qt*60)))];

/* ================= CHARACTER DRAWING ================= */
function hand(c,w,ang,grip,sd,lit){ // fist/open hand, skin with cel shadow & ink
 const ca=Math.cos(ang),sa=Math.sin(ang);const P=(x,y)=>[w[0]+x*ca-y*sa,w[1]+x*sa+y*ca];
 const pts=[P(-4,-7),P(5,-8),P(13,-6),P(16,-1),P(14,6),P(6,8),P(-4,7)];
 const d=fillSmooth(c,pts,rgb(COL.skin),4);c.save();tracePath(c,d);c.clip();c.fillStyle=rgb(COL.skinS);c.beginPath();const sh=[P(-6,2),P(16,2),P(16,10),P(-6,10)];c.moveTo(sh[0][0],sh[0][1]);for(const p of sh)c.lineTo(p[0],p[1]);c.fill();c.restore();
 inkLine(c,pts,{w:2.2,closed:true,seed:sd,bias:.6,jit:.35});
 const th=[P(2,-6),P(9,-12),P(15,-9)];inkLine(c,th,{w:1.9,seed:sd+2,jit:.3});
 for(let i=0;i<3;i++)inkLine(c,[P(8+i*1.5,-3+i*3.4),P(15,-2+i*3.5)],{w:1.3,seed:sd+i,t0:.1,t1:.4,jit:.2});
 if(lit>.05)inkLine(c,[P(10,-8),P(16,-2),P(14,5)],{w:2,col:rgb(COL.gold,.8*lit),t0:.3,t1:.3})}

function featherFan(c,base,ang,sc,sd,lit){const ca=Math.cos(ang),sa=Math.sin(ang);const P=(x,y)=>[base[0]+(x*ca-y*sa)*sc,base[1]+(x*sa+y*ca)*sc];
 const blade=[P(24,0),P(44,-24),P(84,-38),P(124,-18),P(134,0),P(124,18),P(84,38),P(44,24)];
 inkLine(c,[P(-8,0),P(30,0)],{w:4.5*sc,col:'#2a1a14',seed:sd,t0:.05,t1:.05});
 const d=fillSmooth(c,blade,'rgb(250,248,240)',5);
 c.save();tracePath(c,d);c.clip();
 c.fillStyle='rgb(206,208,224)';c.beginPath();let q=P(24,2);c.moveTo(q[0],q[1]);for(const p of [P(60,6),P(100,2),P(140,-6),P(140,50),P(30,50)])c.lineTo(p[0],p[1]);c.fill();
 c.fillStyle='rgb(54,50,64)';c.beginPath();q=P(100,-30);c.moveTo(q[0],q[1]);for(const p of [P(140,-24),P(140,24),P(100,30),P(112,0)])c.lineTo(p[0],p[1]);c.fill();
 c.restore();
 for(let i=-4;i<=4;i++){const e=P(112+Math.cos(i*.3)*10,i*8.2);const m=P(70,i*5);inkLine(c,[P(32,i*1.2),m,e],{w:1.1*sc,col:'rgba(70,68,86,.7)',seed:sd+i+6,t0:.1,t1:.3,jit:.2})}
 inkLine(c,blade,{w:2.6*sc,closed:true,seed:sd+30,bias:.8,jit:.4});
 if(lit>.05)inkLine(c,[P(84,-38),P(124,-18),P(134,0),P(124,18)],{w:3*sc,col:rgb(COL.gold,.85*lit),t0:.2,t1:.2})}

function sleeveShape(c,E,W,cw,ce,sd,lit,front){
 const nUp=(()=>{const p=perpDown(E,W);return[-p[0],-p[1]]})();
 const rE=16,rW=14;
 const top=[[E[0]+nUp[0]*rE,E[1]+nUp[1]*rE],[lerp(E[0],W[0],.5)+nUp[0]*(rE+2),lerp(E[1],W[1],.5)+nUp[1]*(rE+2)],[W[0]+nUp[0]*rW,W[1]+nUp[1]*rW]];
 const hemA=cw.slice(0),hemB=ce.slice().reverse();
 /* cloth between the two hanging edges */
 const poly=top.concat(hemA,hemB);
 const d=cr(poly,4,true);
 tracePath(c,d);c.fillStyle=rgb(COL.robeS);c.fill();
 c.save();tracePath(c,d);c.clip();c.translate(13,-6);tracePath(c,d);c.fillStyle=rgb(COL.robe);c.fill();c.translate(10,-5);tracePath(c,d);c.fillStyle=rgb(mix(COL.robe,COL.robeH,.45));c.fill();c.restore();
 /* folds */
 for(let k=1;k<4;k++){const u=k/4;const a=[lerp(top[0][0],top[2][0],u),lerp(top[0][1],top[2][1],u)];const bi=Math.floor(u*(hemA.length-1));const b=hemA[hemA.length-1];const e2=[lerp(hemB[hemB.length-1][0],b[0],u),lerp(hemB[hemB.length-1][1],b[1],u)];
  inkLine(c,[a,[lerp(a[0],e2[0],.5)+(k-2)*4,lerp(a[1],e2[1],.5)],e2],{w:1.7,seed:sd+k,t0:.1,t1:.4,jit:.3,col:'rgba(18,22,52,.85)'})}
 /* ivory lining along the cuff hem */
 const hem=[cw[cw.length-1],[lerp(cw[cw.length-1][0],ce[ce.length-1][0],.5),lerp(cw[cw.length-1][1],ce[ce.length-1][1],.5)+6],ce[ce.length-1]];
 inkLine(c,hem,{w:7,col:rgb(COL.ivory),t0:.05,t1:.05,seed:sd});
 inkLine(c,hem,{w:1.8,col:'rgba(20,18,30,.6)',t0:.1,t1:.1,seed:sd+1});
 inkLine(c,poly,{w:2.7,closed:true,bias:.9,seed:sd+9,jit:.4});
 if(lit>.05)inkLine(c,top,{w:3,col:rgb(COL.gold,.85*lit),t0:.1,t1:.1,seed:sd+3})}

function drawHead(c,K,sd,lit,P){const hw=K.hw;const M=a=>a.map(p=>hw(p[0],p[1]));
 /* back hair + topknot */
 const hairBack=M([[22,-34],[8,-46],[-12,-48],[-29,-32],[-31,-4],[-27,18],[-17,28],[-12,10],[-14,-6],[-4,-20],[8,-26],[18,-27]]);
 fillSmooth(c,hairBack,rgb(COL.hair),5);
 const knot=M([[-12,-44],[-18,-58],[-8,-70],[4,-66],[6,-52],[-2,-44]]);fillSmooth(c,knot,rgb(COL.hair),5);
 inkLine(c,knot,{w:2,closed:true,seed:sd+2,bias:.7,jit:.3});
 inkLine(c,M([[-14,-50],[-1,-54]]),{w:3,col:'#b43c32',t0:.1,t1:.1});
 /* neck */
 const nk=[hw(-9,18),hw(-8,34),K.tp(6,-116),K.tp(14,-120),hw(11,28),hw(6,22)];
 {const d=fillSmooth(c,nk,rgb(COL.skin),3);c.save();tracePath(c,d);c.clip();c.fillStyle=rgb(COL.skinS);const s1=hw(-12,18),s2=hw(8,28),s3=hw(10,44),s4=hw(-12,44);c.beginPath();c.moveTo(s1[0],s1[1]);c.lineTo(s2[0],s2[1]);c.lineTo(s3[0],s3[1]);c.lineTo(s4[0],s4[1]);c.fill();c.restore();inkLine(c,nk,{w:2,closed:true,seed:sd+3,jit:.3})}
 /* ear */
 const ear=M([[-11,-2],[-6,-6],[-1,-1],[-3,8],[-9,9]]);fillSmooth(c,ear,rgb(COL.skin),3);inkLine(c,ear,{w:1.6,closed:true,seed:sd+4,jit:.25});
 /* face */
 const face=M([[-4,-30],[14,-28],[24,-18],[25,-9],[24,-3],[31,6],[24,9],[25,14],[22,18],[23,23],[14,30],[2,29],[-12,20],[-20,6],[-22,-10],[-16,-24]]);
 const fd=fillSmooth(c,face,rgb(COL.skin),5);
 c.save();tracePath(c,fd);c.clip();
 c.fillStyle=rgb(COL.skinS);const sh=M([[-24,-12],[-12,-10],[-4,-2],[2,10],[8,26],[14,34],[-30,34]]);c.beginPath();c.moveTo(sh[0][0],sh[0][1]);for(const p of sh)c.lineTo(p[0],p[1]);c.fill();
 const sh2=M([[-16,-24],[24,-22],[25,-14],[0,-17]]);c.fillStyle='rgba(150,98,92,.28)';c.beginPath();c.moveTo(sh2[0][0],sh2[0][1]);for(const p of sh2)c.lineTo(p[0],p[1]);c.fill();
 const chn=M([[2,29],[14,30],[23,23],[18,22],[8,26]]);c.fillStyle='rgba(150,98,92,.3)';c.beginPath();c.moveTo(chn[0][0],chn[0][1]);for(const p of chn)c.lineTo(p[0],p[1]);c.fill();
 if(lit>.05){c.fillStyle=`rgba(255,200,120,${.4*lit})`;const gl=M([[16,-26],[28,-8],[34,6],[28,12],[26,24],[18,28],[22,6],[20,-10]]);c.beginPath();c.moveTo(gl[0][0],gl[0][1]);for(const p of gl)c.lineTo(p[0],p[1]);c.fill()}
 c.fillStyle='rgba(244,140,124,.3)';const ch1=hw(13,12);c.beginPath();c.ellipse(ch1[0],ch1[1],8,5,P.tilt+P.lean,0,TAU);c.fill();
 c.restore();
 /* broken, pressure-varied contour: heavy front stroke + lighter jaw stroke with a gap, like a pen line */
 inkLine(c,face.slice(0,14),{w:3,seed:sd+5,jit:.35,t0:.12,t1:.22});
 inkLine(c,face.slice(12).concat([face[0]]),{w:1.5,seed:sd+6,jit:.4,t0:.35,t1:.5,col:'rgba(22,16,28,.8)'});
 inkLine(c,M([[-21,2],[-18,12],[-10,21]]),{w:.9,col:'rgba(70,40,46,.4)',t0:.3,t1:.4,seed:sd+30});
 for(let i=0;i<3;i++)inkLine(c,M([[-12+i*4,12+i*2.5],[-7+i*4,16+i*2.2]]),{w:.9,col:'rgba(130,70,70,.38)',t0:.2,t1:.5,seed:sd+31+i});
 inkLine(c,M([[-6,-24],[2,-22.5],[10,-23.5]]),{w:.9,col:'rgba(120,70,70,.35)',t0:.3,t1:.4,seed:sd+34});
 /* front hair, hairline and 망건 headband */
 const hairF=M([[22,-32],[8,-45],[-12,-47],[-28,-32],[-26,-14],[-14,-16],[-4,-24],[6,-28],[16,-28],[22,-26]]);fillSmooth(c,hairF,rgb(COL.hair),4);
 for(let i=0;i<6;i++)inkLine(c,M([[18-i*8,-40-i*.3],[8-i*7,-34],[-4-i*5,-24+i]]),{w:1.1,col:'rgba(120,120,150,.45)',t0:.2,t1:.4,seed:sd+i});
 const hb=M([[24,-23],[12,-26],[0,-24],[-12,-20],[-24,-14]]);inkLine(c,hb,{w:7,col:'#14131c',t0:.04,t1:.04,seed:sd+8});inkLine(c,hb,{w:1.4,col:'rgba(150,160,200,.5)',t0:.2,t1:.2});
 /* sideburn lock */
 inkLine(c,M([[-15,-14],[-14,-4],[-16,8]]),{w:2.4,col:'#14131c',t0:.1,t1:.5,seed:sd+10});
 /* brows */
 const e=P.brow;inkLine(c,M([[2,-14+e*1.2],[11,-17+e*.5],[22,-14-e*1.8]]),{w:2.8,col:'#171420',t0:.1,t1:.5,seed:sd+11,jit:.2});
 /* eyes */
 const o=P.eye;const topY=lerp(2.2,-9,o),botY=lerp(2.6,1.8,o);
 const eyeShape=M([[3,-3],[11,topY-2],[19.5,-4.5],[11,botY+.4]]);
 if(o>.12){const ed=fillSmooth(c,eyeShape,'rgb(252,248,240)',5);c.save();tracePath(c,ed);c.clip();
  const ir=hw(13.2,-3.8+ (1-o)*2.5-(P.tilt<-.1?1:0));c.fillStyle='rgb(46,30,26)';c.beginPath();c.arc(ir[0],ir[1],5.4,0,TAU);c.fill();c.fillStyle='rgb(150,96,60)';c.beginPath();c.arc(ir[0]+.6,ir[1]+1.6,3.4,0,TAU);c.fill();c.fillStyle='#0c0810';c.beginPath();c.arc(ir[0],ir[1],2.4,0,TAU);c.fill();
  const hl=hw(14.8,-6);c.fillStyle='#fff';c.beginPath();c.arc(hl[0],hl[1],1.5,0,TAU);c.fill();c.restore();
  c.fillStyle='rgba(60,40,50,.28)';const lidS=M([[3,-3],[11,topY-2],[19.5,-4.5],[18,-3],[11,topY+3],[4,-2]]);c.beginPath();c.moveTo(lidS[0][0],lidS[0][1]);for(const p of lidS)c.lineTo(p[0],p[1]);c.fill()}
 inkLine(c,M([[1.5,-2.5],[6,topY*.9-2.2],[12,topY-2.8],[19,-4.6],[21,-2.6]]),{w:3.2+o*.8,col:'#120e16',t0:.12,t1:.1,seed:sd+12,jit:.2});
 if(o>.12)inkLine(c,M([[4,-2],[11,botY],[18,-3.2]]),{w:1.2,col:'rgba(40,24,32,.7)',t0:.2,t1:.2,seed:sd+13});
 if(o>.3)inkLine(c,M([[5,topY-3.8],[11,topY-5.6],[18,-7.2]]),{w:1,col:'rgba(70,40,46,.55)',t0:.25,t1:.4,seed:sd+36,jit:.2});
 if(o>.12)inkLine(c,M([[9,botY+2.2],[13,botY+2.6]]),{w:.8,col:'rgba(120,70,70,.35)',t0:.3,t1:.3,seed:sd+37});
 /* loose flyaway strands at the topknot */
 for(let i=0;i<3;i++)inkLine(c,M([[-4+i*3,-62+i*2],[-9+i*4,-70-i*2],[-14+i*6,-73-i*3]]),{w:.9,col:'rgba(26,24,40,.8)',t0:.1,t1:.7,seed:sd+40+i});
 for(let i=0;i<3;i++)inkLine(c,M([[3-i*1.2,-3+i*.8],[.6-i*1.6,-5+i*1.5]]),{w:1.2,col:'#120e16',t0:.1,t1:.6,seed:sd+14+i});
 /* far eye, nose, mouth */
 inkLine(c,M(o>.12?[[22.5,-6.5],[25.5,-8.5],[28,-6]]:[[22.5,-5],[25.5,-3.8],[28,-5.5]]),{w:1.9,col:'#120e16',t0:.2,t1:.3,seed:sd+15});
 inkLine(c,M([[25.5,2],[27.5,6],[24.5,8.5]]),{w:1.4,col:'rgba(120,70,60,.8)',t0:.3,t1:.3,seed:sd+16});
 inkLine(c,M([[17,17.5],[21,16.8],[24.5,17.6]]),{w:1.9,col:'#8a3430',t0:.2,t1:.3,seed:sd+17});
 if(lit>.05)inkLine(c,M([[24,-18],[25,-9],[24,-3],[31,6],[24,9],[25,14],[22,18],[23,23]]),{w:1.6,col:rgb(COL.gold,.7*lit),t0:.3,t1:.4,seed:sd+18,seg:2});
 if(lit>.05)inkLine(c,M([[8,-46],[-12,-48],[-28,-34]]),{w:2,col:rgb(COL.gold,.55*lit),t0:.3,t1:.3})}

function drawInkstone(c,K,t,sd){const P=K.P;if(P.gr<=.001&&t>8.4)return;const [x,y]=K.ST;const a=sst(.2,1.6,t)*(1-sst(7.2,8.2,t));if(a<=.01)return;c.save();c.globalAlpha=a;
 const ink=sst(1.8,7.2,t); /* ink pool darkens as he grinds */
 /* contact shadow */
 c.fillStyle='rgba(10,8,18,.35)';c.beginPath();c.ellipse(x+4,y+17,48,8,0,0,TAU);c.fill();
 /* slab: body + top face */
 const body=[[x-44,y+2],[x+44,y+2],[x+48,y+15],[x+40,y+19],[x-40,y+19],[x-48,y+15]];fillSmooth(c,body,'rgb(34,32,44)',3);inkLine(c,body,{w:2,closed:true,seed:sd+201,jit:.25});
 c.fillStyle='rgba(120,120,150,.25)';c.beginPath();c.moveTo(x-44,y+3);c.lineTo(x+44,y+3);c.lineTo(x+46,y+7);c.lineTo(x-46,y+7);c.closePath();c.fill();
 c.save();c.beginPath();c.ellipse(x,y,46,12,0,0,TAU);c.fillStyle='rgb(58,56,72)';c.fill();c.restore();inkLine(c,cr_ell(x,y,46,12),{w:2,closed:true,seed:sd+202,jit:.25,raw:true});
 /* grinding slope + well */
 c.beginPath();c.ellipse(x-4,y+1,30,7.5,0,0,TAU);c.fillStyle='rgb(40,38,52)';c.fill();
 c.beginPath();c.ellipse(x+14,y+1,19*(.6+.4*ink),5*(.6+.4*ink),0,0,TAU);c.fillStyle=`rgb(${(18-10*ink)|0},${(16-10*ink)|0},${(24-10*ink)|0})`;c.fill();
 c.strokeStyle=`rgba(190,200,230,${.18+.3*ink})`;c.lineWidth=1.2;c.beginPath();c.ellipse(x+12,y-.5,12,3,0,Math.PI*1.05,Math.PI*1.7);c.stroke();
 /* ripples following the stick */
 const wx=x-4+17*Math.cos(K.th),wy=y+4.5*Math.sin(K.th);if(P.gr>.4){c.strokeStyle='rgba(210,216,240,.28)';c.lineWidth=1;for(let i=0;i<2;i++){const r=3+((K.th*.4+i*.5)%1)*9;c.beginPath();c.ellipse(wx,wy+22*0,r*1.6,r*.45,0,0,TAU);c.stroke()}}
 c.restore()}
function cr_ell(x,y,rx,ry){const o=[];for(let k=0;k<=32;k++){const th=k/32*TAU;o.push([x+Math.cos(th)*rx,y+Math.sin(th)*ry])}return o}
function drawInkStick(c,K,hp,sd){const P=K.P;const a=sst(.02,.5,P.gr);const held=sst(.15,.6,P.gr);const [x,y]=K.ST;
 const bH=[hp[0]+3,hp[1]-14],tH=[hp[0]+(Math.cos(K.th)*1.2),hp[1]+27];const bL=[x-26,y-4],tL=[x+14,y-9];
 const b=[lerp(bL[0],bH[0],held),lerp(bL[1],bH[1],held)],t=[lerp(tL[0],tH[0],held),lerp(tL[1],tH[1],held)];c.save();c.globalAlpha=a;
 const sp=(u0,u1,dx=0,dy=0)=>{const o=[];for(let k=0;k<=6;k++){const u=lerp(u0,u1,k/6);o.push([lerp(b[0],t[0],u)+dx,lerp(b[1],t[1],u)+dy])}return o};
 inkLine(c,sp(0,1),{w:11,col:'#0e0c14',raw:true,t0:.04,t1:.04});
 inkLine(c,sp(.08,.55,1,0),{w:2.4,col:rgb(COL.gold,.9),raw:true,t0:.1,t1:.1});
 inkLine(c,sp(.1,.95,-3,-1),{w:1.4,col:'rgba(150,160,200,.4)',raw:true,t0:.1,t1:.1});
 c.restore()}
function drawChar(c,qt,sd,seedF){
 const K=kin(qt),P=K.P,S=simAt(qt),lit=litAt(qt),tp=K.tp;const Cn=id=>S[SIM.ix[id]];
 const ribbonChain=(pts,w0,w1,col,edge)=>{const wf=u=>lerp(w0,w1,u)*(1+.1*Math.sin(u*9+seedF));const r=ribbon(c,pts,wf,col,{seg:4});if(edge&&r){inkLine(c,r.L.concat(r.R.slice().reverse()),{w:edge,closed:true,raw:true,col:'rgba(14,12,24,.85)',seed:seedF+3,bias:.6})}};
 /* ---- back robe panels (robe-tails streaming behind) ---- */
 {const p1=Cn('bp1'),p2=Cn('bp2');
  ribbonChain(p2,34,14,rgb(COL.robeS),2.4);ribbonChain(p1,40,18,rgb(mix(COL.robeS,COL.robe,.35)),2.6);
  if(lit>.05)inkLine(c,p1,{w:2.2,col:rgb(COL.gold,.55*lit),t0:.2,t1:.3,seg:3});}
 /* ---- far hair/headband tails (behind) ---- */
 /* ---- far arm + sleeve ---- */
 {const A=K.armF;const nUp=[0,-1];
  const tube=[[K.shF[0],K.shF[1]-12],[A.e[0],A.e[1]-12],[A.e[0],A.e[1]+12],[K.shF[0],K.shF[1]+12]];
  fillSmooth(c,tube,rgb(COL.robeS),3);
  sleeveShape(c,A.e,A.w,Cn('fsw'),Cn('fse'),seedF+50,0,false);
  hand(c,[A.w[0]+Math.cos(A.A2)*6,A.w[1]+Math.sin(A.A2)*6],A.A2,0,seedF+60,lit)}
 /* ---- robe body ---- */
 const hemO=['hm1','hm2','hm3','hm4'];const body=K.body.map(p=>p.slice());
 for(let k=0;k<4;k++){const i=5+k;const ch_=Cn(hemO[k]);const end=ch_[ch_.length-1];const a=ch_[0];body[i]=[body[i][0]+(end[0]-a[0]),body[i][1]+(end[1]-a[1])*1]}
 const bd=cr(body,6,true);
 tracePath(c,bd);c.fillStyle=rgb(COL.robeS);c.fill();
 c.save();tracePath(c,bd);c.clip();
 c.translate(16,-5);tracePath(c,bd);c.fillStyle=rgb(COL.robe);c.fill();
 c.translate(14,-4);tracePath(c,bd);c.fillStyle=rgb(mix(COL.robe,COL.robeH,.5));c.fill();c.translate(-30,9);
 /* folds: cel shadow wedges */
 for(let k=0;k<5;k++){const u=(k+.7)/5.6;const a=[lerp(body[3][0],body[12][0],u),lerp(body[3][1],body[12][1],u)];const b=[lerp(body[5][0],body[8][0],u),lerp(body[5][1],body[8][1],u)];
  c.fillStyle='rgba(20,28,70,.28)';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0]+10,b[1]);c.lineTo(b[0]-14,b[1]);c.closePath();c.fill()}
 c.restore();
 for(let k=0;k<6;k++){const u=(k+.5)/6;const a=[lerp(body[3][0],body[12][0],u),lerp(body[3][1],body[12][1],u)];const b=[lerp(body[5][0],body[8][0],u),lerp(body[5][1],body[8][1],u)];
  const mid=[lerp(a[0],b[0],.55)+(k-2.5)*5,lerp(a[1],b[1],.55)];inkLine(c,[a,mid,b],{w:1.9,seed:seedF+70+k,t0:.12,t1:.5,jit:.35,col:'rgba(14,18,48,.88)'})}
 inkLine(c,body,{w:3.4,closed:true,bias:1,seed:seedF+80,jit:.4,seg:6});
 if(lit>.05)inkLine(c,[body[8],body[9],body[10],body[11],body[12],body[13],body[14],body[15],body[16]],{w:3,col:rgb(COL.gold,.9*lit),t0:.2,t1:.2,seed:seedF+1});
 /* collar (jeoksam ivory + ink) */
 {const col=[tp(-8,-126),tp(8,-118),tp(20,-96),tp(30,-62),tp(35,-40)];inkLine(c,col,{w:12,col:'#14121c',seed:seedF+90,t0:.08,t1:.08});inkLine(c,col,{w:7,col:rgb(COL.ivory),seed:seedF+91,t0:.08,t1:.08});
  const c2=[tp(-2,-124),tp(12,-110),tp(26,-84)];inkLine(c,c2,{w:3,col:rgb(COL.ivoryS),seed:seedF+92,t0:.1,t1:.1})}
 /* sash (띠) */
 {const sb=[tp(-44,-36),tp(-12,-30),tp(20,-28),tp(37,-32)];inkLine(c,sb,{w:13,col:'#1a1218',seed:seedF+93,t0:.04,t1:.04});inkLine(c,sb,{w:9,col:rgb(COL.sash),seed:seedF+94,t0:.04,t1:.04});inkLine(c,[tp(-44,-39),tp(-12,-33),tp(20,-31)],{w:2,col:'rgba(255,170,130,.7)',t0:.1,t1:.3});
  ribbonChain(Cn('sa2'),10,5,rgb(COL.sashS),1.6);ribbonChain(Cn('sa1'),12,6,rgb(COL.sash),1.8)}
 /* shoes when standing */
 if(P.s>.45){const f=bodyLocal(P.s,7);const fa=tp(f[0]-4,f[1]-6),fb=tp(f[0]+34,f[1]-4),fc=tp(f[0]+44,f[1]+4),fd2=tp(f[0]+8,f[1]+6);const sp=[fa,fb,fc,fd2];fillSmooth(c,sp,'#15131a',3);inkLine(c,sp,{w:1.8,closed:true,seed:seedF+95})}
 /* far hand resting on the knee while grinding */
 if(P.gr>.25){const A=K.armF;c.globalAlpha=sst(.25,.7,P.gr);hand(c,[A.w[0]+Math.cos(A.A2)*6,A.w[1]+Math.sin(A.A2)*6],A.A2,0,seedF+66,lit);c.globalAlpha=1}
 /* ---- head ---- */
 /* hair strands & headband tails (flowing) */
 for(const [id,w] of [['hb1',7],['hb2',6]]){const p=Cn(id);ribbonChain(p,w,3,'#15131c',0)}
 for(const [id,w] of [['hr1',3.2],['hr2',3.4],['hr3',3]]){const p=Cn(id);inkLine(c,p,{w:w,col:'#141220',seg:4,t0:.05,t1:.9,seed:seedF+id.charCodeAt(2)});if(lit>.05)inkLine(c,p.map(q=>[q[0]+1.5,q[1]-1]),{w:1,col:rgb(COL.gold,.6*lit),seg:4,t0:.2,t1:.8})}
 drawHead(c,K,seedF+100,lit,P);
 /* ---- near arm: upper sleeve tube, forearm sleeve, fan, hand ---- */
 {const A=K.armN;const shn=K.shN;
  const tube=[[shn[0]-6,shn[1]-14],[lerp(shn[0],A.e[0],.5),lerp(shn[1],A.e[1],.5)-16],[A.e[0],A.e[1]-15],[A.e[0],A.e[1]+13],[lerp(shn[0],A.e[0],.5),lerp(shn[1],A.e[1],.5)+15],[shn[0]-4,shn[1]+14]];
  const td=fillSmooth(c,tube,rgb(COL.robe),4);c.save();tracePath(c,td);c.clip();c.fillStyle=rgb(COL.robeS);c.beginPath();c.moveTo(tube[0][0],tube[0][1]+10);for(const p of tube)c.lineTo(p[0]-4,p[1]+10);c.fill();c.restore();
  inkLine(c,tube,{w:2.6,closed:true,bias:.9,seed:seedF+110,jit:.35});
  const hp=[A.w[0]+Math.cos(A.A2)*6,A.w[1]+Math.sin(A.A2)*6];
  drawInkstone(c,K,qt,sd);
  if(P.gr<.8){c.globalAlpha=1-sst(.1,.8,P.gr);featherFan(c,hp,A.A2+P.fanA*1.0,1.0,seedF+120,lit);c.globalAlpha=1}
  if(P.gr>.02)drawInkStick(c,K,hp,seedF);
  sleeveShape(c,A.e,A.w,Cn('nsw'),Cn('nse'),seedF+130,lit,true);
  hand(c,hp,A.A2,1,seedF+140,lit)}
 return K}
