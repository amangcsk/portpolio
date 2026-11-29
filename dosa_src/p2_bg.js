
/* ================= BACKGROUND PAINTING (pre-rendered gouache / suMuk layers) ================= */
const BG={};
const SUN={x:1040,yStart:575,yEnd:318,r:60};
const PINE={d:[20,38,34],m:[44,78,58],l:[118,150,86],g:[222,196,112]};

function makePaper(){const cv=mk(W,H),c=cv.getContext('2d');const id=c.createImageData(W,H),d=id.data;const R=rng(99);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;
  const v=238+(fbm(x*.016,y*.016,3)-.5)*16+(R()-.5)*9+(vnoise(x*.8,y*.035)-.5)*10;d[i]=v;d[i+1]=v-3;d[i+2]=v-11;d[i+3]=255}
 c.putImageData(id,0,0);c.lineCap='round';
 for(let i=0;i<1400;i++){const x=R()*W,y=R()*H,a=R()*TAU,l=4+R()*16;c.strokeStyle=R()<.5?'rgba(120,98,64,.10)':'rgba(255,250,236,.16)';c.lineWidth=.6+R()*.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
 return cv}

function makeRidge(seed,base,amp,freq,sharp,gap){return x=>{const n=fbm(x*freq+seed,seed*1.7,5);const r=1-Math.abs(2*fbm(x*freq*1.8+seed*3,5.5,4)-1);let h=.48*n+.7*Math.pow(r,sharp);
 const g=gap?1-gap.d*Math.exp(-Math.pow((x-gap.x)/gap.w,2)):1;return base-amp*h*g}}

function tinyPine(c,x,y,s,col,R){c.strokeStyle=col;c.lineWidth=Math.max(.8,s*.07);c.beginPath();c.moveTo(x,y+2);c.lineTo(x+(R()-.5)*2,y-s);c.stroke();
 c.lineWidth=Math.max(.9,s*.1);for(let k=0;k<3;k++){const yy=y-s*(.35+k*.28),ww=s*(.42-k*.1)*(.7+R()*.5);c.beginPath();c.moveTo(x-ww,yy+ww*.3);c.quadraticCurveTo(x,yy-ww*.25,x+ww,yy+ww*.3);c.stroke()}}

function mountain(o){const cv=mk(W,o.h),c=cv.getContext('2d'),R=rng(o.seed*31+5),ridge=o.ridge,y0=o.y0,base=o.h+y0;c.translate(0,-y0);
 const sil=()=>{c.beginPath();c.moveTo(-10,base+6);for(let x=-10;x<=W+10;x+=3)c.lineTo(x,ridge(x));c.lineTo(W+10,base+6);c.closePath()};
 sil();const g=c.createLinearGradient(0,o.gy0,0,o.gy1);g.addColorStop(0,rgb(o.top));g.addColorStop(1,rgb(o.bot));c.fillStyle=g;c.fill();
 c.save();sil();c.clip();
 for(let i=0;i<o.blots;i++){const x=R()*W,y=o.gy0+R()*(o.gy1-o.gy0),r=60+R()*180;const gg=c.createRadialGradient(x,y,0,x,y,r);const dk=R()<.6;gg.addColorStop(0,dk?rgb(o.ink,.16):'rgba(255,240,220,.12)');gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.fillRect(x-r,y-r,r*2,r*2)}
 for(let i=0;i<o.strokes*.28;i++){const x=R()*W,hy=ridge(x),y=hy+Math.pow(R(),1.7)*o.depth;const len=10+R()*o.len*.45;const slope=(ridge(x+7)-ridge(x-7))/14;
  const ang=Math.PI/2+(R()-.5)*.55+clamp(slope,-1,1)*.3;const lit=slope>.18;const shade=slope<-.05?1.7:lit?.35:1;
  const col=lit&&R()<.5?'rgb(236,214,180)':rgb(o.ink);const a=(.03+R()*.07)*o.inkA*shade;
  c.globalAlpha=Math.min(.3,a);c.strokeStyle=col;c.lineWidth=.8+R()*o.sw*.6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(ang)*len,y+Math.sin(ang)*len);c.stroke()}
 c.globalAlpha=1;
 /* sun-side faces: hard cel planes (right-facing slopes light) */
 if(o.cel){for(let x=0;x<W;x+=6){const s=(ridge(x+8)-ridge(x-8))/16;if(s>.28&&R()<.6){const y=ridge(x);const wd=10+R()*38,ht=30+R()*o.celH;c.fillStyle='rgba(255,226,186,'+(.05+R()*.07)+')';c.beginPath();c.moveTo(x,y);c.lineTo(x+wd,ridge(x+wd)+4);c.lineTo(x+wd*.6,ridge(x+wd)+ht);c.lineTo(x-4,y+ht*.8);c.closePath();c.fill()}}}
 c.restore();
 /* ridge-line dry ink */
 c.fillStyle=rgb(o.ink,.55);for(let i=0;i<o.speck;i++){const x=R()*W,y=ridge(x)+(R()-.35)*7;c.globalAlpha=.1+R()*.35;c.fillRect(x,y,1+R()*2.2,1+R()*2)}c.globalAlpha=1;
 for(let x=10;x<W;x+=o.pineGap*(.6+R()*1.2)){const y=ridge(x);const s=(o.pineS)*(.5+R());if(y<base-30&&!(o.noPineGap&&Math.abs(x-1040)<150))tinyPine(c,x,y+3,s,rgb(o.ink,.78),R)}
 /* paper show-through (dry brush gaps) */
 c.globalCompositeOperation='destination-out';for(let i=0;i<o.gaps;i++){const x=R()*W,y=o.gy0+R()*(o.gy1-o.gy0);dry(c,x,y,x+60+R()*220,y+(R()-.5)*6,3+R()*9,'#000',.1+R()*.15,R,5)}
 if(o.fade0!==undefined){const f=c.createLinearGradient(0,o.fade0,0,o.fade1);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=f;c.fillRect(0,o.fade0,W,o.fade1-o.fade0+12)}
 c.globalCompositeOperation='source-over';
 /* rim canvas: thin golden crescent on the faces that look at the sun */
 const rim=mk(W,o.h),rc=rim.getContext('2d');rc.translate(0,-y0);sil();rc.save();c.save();
 rc.beginPath();rc.moveTo(-10,base+6);for(let x=-10;x<=W+10;x+=3)rc.lineTo(x,ridge(x));rc.lineTo(W+10,base+6);rc.closePath();rc.fillStyle='rgb(255,214,140)';rc.fill();
 rc.globalCompositeOperation='destination-out';rc.translate(-6,5);rc.beginPath();rc.moveTo(-10,base+6);for(let x=-10;x<=W+10;x+=3)rc.lineTo(x,ridge(x));rc.lineTo(W+10,base+6);rc.closePath();rc.fill();rc.restore();c.restore();
 rc.setTransform(1,0,0,1,0,0);rc.globalCompositeOperation='destination-in';const rf=rc.createLinearGradient(0,0,0,o.h);rf.addColorStop(0,'rgba(0,0,0,1)');rf.addColorStop(1,'rgba(0,0,0,0)');rc.fillStyle=rf;rc.fillRect(0,0,W,o.h);
 return {cv,rim,y0}}

/* pine needle clump: radial brush strokes, dark core, lit olive on sun side */
function clump(c,x,y,r,R,gold=.5){c.save();c.translate(x,y);c.scale(1,.5);c.beginPath();c.arc(0,0,r*.36,0,TAU);c.fillStyle=rgb(PINE.d,.7);c.fill();c.restore();
 const n=Math.floor(r*2.2);c.lineCap='round';
 for(let i=0;i<n;i++){const a=-Math.PI*1.08+R()*Math.PI*1.18;const l=r*(.5+R()*.55);const ox=Math.cos(a)*r*.12,oy=Math.sin(a)*r*.07;
  const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l*.78+l*.18*R();const sunSide=Math.cos(a)>.15&&Math.sin(a)<-.1;
  let col=sunSide?(R()<gold*.35?PINE.g:(R()<.5?PINE.l:PINE.m)):(R()<.5?PINE.m:PINE.d);if(!sunSide&&R()<.3)col=PINE.d;
  c.strokeStyle=rgb(col,.5+R()*.4);c.lineWidth=.9+R()*1.1;c.beginPath();c.moveTo(x+ox,y+oy);c.quadraticCurveTo((x+ex)/2+(R()-.5)*6,(y+ey)/2-r*.1,ex,ey);c.stroke()}
 /* inked tufts at the tips for silhouette variety */
 for(let i=0;i<Math.floor(r*.35);i++){const a=-Math.PI*(.05+R()*1.0);const l=r*(.85+R()*.3);const px=x+Math.cos(a)*l,py=y+Math.sin(a)*l*.78;
  c.strokeStyle=rgb(PINE.d,.85);c.lineWidth=1.1;for(let k=0;k<5;k++){const b=a+(k-2)*.28+(R()-.5)*.2;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(b)*r*.2,py+Math.sin(b)*r*.17);c.stroke()}}}

function barkTrunk(c,pts,w0,w1,R){const wf=u=>lerp(w0,w1,Math.pow(u,.8))*(1+.07*Math.sin(u*19)+.05*Math.sin(u*43));
 ribbon(c,pts,wf,'rgb(34,26,24)',{seg:7});
 ribbon(c,pts,u=>wf(u)*.42,'rgba(190,140,86,.55)',{seg:7,off:.27});
 ribbon(c,pts,u=>wf(u)*.16,'rgba(255,222,150,.55)',{seg:7,off:.4});
 const d=cr(pts,7,false);c.lineCap='round';
 for(let i=0;i<d.length-2;i+=1){if(R()<.55){const a=d[i],b=d[i+1];const u=i/(d.length-1);const w=wf(u);const tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1;const nx=-ty/l,ny=tx/l;const s=(R()-.5)*w*.8;
   c.strokeStyle=R()<.5?'rgba(12,8,10,.5)':'rgba(150,108,70,.28)';c.lineWidth=.8+R()*1.4;c.beginPath();c.moveTo(a[0]+nx*s,a[1]+ny*s);c.lineTo(a[0]+nx*s+tx*(2+R()*5)+nx*(R()-.5)*5,a[1]+ny*s+ty*(2+R()*5)+ny*(R()-.5)*5);c.stroke()}}
 inkLine(c,pts,{w:2.2,col:'rgba(10,8,12,.8)',t0:.05,t1:.1,seg:7,jit:.5});}

function buildBackground(){
 BG.paper=makePaper();
 BG.wash=(()=>{const cv=mk(W,H),c=cv.getContext('2d'),R=rng(11);for(let i=0;i<360;i++){const y=R()*H,x=R()*W*1.1-100,l=300+R()*900,w=8+R()*46,light=R()<.55;
   dry(c,x,y,x+l,y+(R()-.5)*14,w,light?'rgb(255,244,226)':'rgb(62,58,110)',.05+R()*.08,R,8)}return cv})();
 const gap={x:SUN.x,w:250,d:.8};
 BG.L1=mountain({seed:1,ridge:makeRidge(1.3,560,260,.0016,2.0,gap),y0:230,h:520,gy0:290,gy1:700,top:[176,188,212],bot:[222,212,220],ink:[96,110,142],inkA:.9,blots:16,strokes:700,len:50,depth:150,sw:1.8,speck:300,pineGap:46,pineS:11,gaps:60,fade0:520,fade1:700,cel:true,celH:60,noPineGap:true});
 BG.L2=mountain({seed:4.2,ridge:makeRidge(4.2,610,290,.0021,2.1,{x:SUN.x,w:300,d:.55}),y0:250,h:560,gy0:300,gy1:760,top:[104,126,166],bot:[176,172,196],ink:[52,70,108],inkA:1,blots:20,strokes:1300,len:70,depth:210,sw:2.2,speck:500,pineGap:34,pineS:15,gaps:80,fade0:600,fade1:790,cel:true,celH:90});
 BG.L3=mountain({seed:8.8,ridge:makeRidge(8.8,690,300,.0028,2.2),y0:300,h:560,gy0:360,gy1:850,top:[58,80,118],bot:[122,126,156],ink:[30,44,78],inkA:1.2,blots:24,strokes:2000,len:90,depth:260,sw:2.6,speck:700,pineGap:24,pineS:24,gaps:90,fade0:690,fade1:860,cel:true,celH:120});
 /* tall crag pillars framing the shot */
 const mask=x=>{const l=1-sst(430,800,x),r=sst(1080,1330,x);return Math.max(l,r)};
 const rr=makeRidge(13.1,760,640,.0052,1.7);
 BG.L4=mountain({seed:13.1,ridge:x=>{const m=mask(x);return rr(x)*m+(1-m)*1100},y0:60,h:860,gy0:130,gy1:900,top:[28,40,64],bot:[62,72,98],ink:[14,22,42],inkA:1.5,blots:30,strokes:3600,len:120,depth:420,sw:3.2,speck:900,pineGap:60,pineS:34,gaps:100,cel:true,celH:150});
 /* pines growing out of mid crags */
 {const c=BG.L4.cv.getContext('2d'),R=rng(41);c.translate(0,-BG.L4.y0);
  const trees=[[1290,520,1.0],[1420,470,.8],[1180,640,.7],[1500,560,.9],[330,520,.8],[110,430,1.0],[480,640,.6]];
  for(const [x,y,s] of trees){const d=cr([[x,y+80],[x+(R()-.5)*30,y+30],[x+(R()-.5)*40,y-30*s],[x+(R()-.5)*40,y-70*s]],6);ribbon(c,d,u=>lerp(8,3,u)*s,'rgb(20,16,18)',{raw:true});
   for(let k=0;k<4;k++)clump(c,x+(R()-.5)*90*s,y-20-R()*80*s,(34+R()*22)*s,R,.7)}}
 /* mist bands */
 const mistCv=(seed,col,count,alpha,hard,hh)=>{const cv=mk(W,hh),c=cv.getContext('2d'),R=rng(seed);
  for(let i=0;i<count;i++){const x=R()*W,y=hh*.25+R()*hh*.6,rx=130+R()*300,ry=(14+R()*38)*(hh/300);for(const dx of [-W,0,W]){c.save();c.translate(x+dx,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,rgb(col,alpha*(.5+R()*.7)));g.addColorStop(1,rgb(col,0));c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore()}}
  for(let i=0;i<hard;i++){const x=R()*W,y=hh*.35+R()*hh*.4,wd=180+R()*380,ht=16+R()*30;for(const dx of [-W,0,W]){c.beginPath();c.moveTo(x+dx,y+ht);for(let k=0;k<=12;k++){const u=k/12;c.lineTo(x+dx+u*wd,y-Math.sin(u*Math.PI)*ht*(.6+.5*vnoise(u*3+i,i)))}c.lineTo(x+dx+wd,y+ht);c.closePath();c.fillStyle=rgb(col,.2+R()*.12);c.fill()}}
  c.globalCompositeOperation='destination-in';const g=c.createLinearGradient(0,0,0,hh);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.35,'rgba(0,0,0,1)');g.addColorStop(.75,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,hh);return cv};
 const cool=[206,220,240],warm=[255,226,190];
 BG.mist=[];const mdefs=[{y:430,p:.12,sp:6,seed:21,n:70,h:300,a:.34},{y:540,p:.28,sp:11,seed:22,n:80,h:300,a:.4},{y:620,p:.5,sp:17,seed:23,n:90,h:320,a:.46},{y:700,p:.85,sp:-24,seed:24,n:90,h:360,a:.55},{y:790,p:1.1,sp:30,seed:25,n:70,h:300,a:.6}];
 for(const m of mdefs)BG.mist.push({y:m.y,p:m.p,sp:m.sp,h:m.h,cool:mistCv(m.seed,cool,m.n,m.a,5,m.h),warm:mistCv(m.seed,warm,m.n,m.a,5,m.h)});
 buildFore();buildClouds();
}

/* ---- foreground cliff (seat of the dosa) + great pine ---- */
function buildFore(){const cv=mk(W,900);let c=cv.getContext('2d');const R=rng(77);
 const edge=[[100,900],[100,770],[130,712],[176,672],[250,658],[360,652],[470,654],[600,652],[720,654],[830,659],[905,672],[962,694],[978,736],[950,786],[968,836],[938,900]];
 let d=cr(edge,8,true);d=d.map((p,i)=>[p[0]+(fbm(i*.11,2.3)-.5)*14,p[1]+(fbm(i*.11,8.7)-.5)*10]);
 const path=()=>tracePath(c,d);
 path();const g=c.createLinearGradient(100,0,980,0);g.addColorStop(0,'rgb(30,36,52)');g.addColorStop(.5,'rgb(56,62,80)');g.addColorStop(.85,'rgb(104,96,100)');g.addColorStop(1,'rgb(168,138,114)');c.fillStyle=g;c.fill();
 c.save();path();c.clip();
 /* hard cel facets */
 for(let i=0;i<22;i++){const x=120+R()*860,y=660+R()*240,s=40+R()*150,a=R()*TAU;c.beginPath();for(let k=0;k<4;k++){const aa=a+k*TAU/4+(R()-.5)*.9,rr=s*(.5+R()*.6);k?c.lineTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr*1.3):c.moveTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr*1.3)}c.closePath();c.fillStyle=R()<.5?'rgba(8,10,22,'+(.1+R()*.14)+')':'rgba(255,224,180,'+(.05+R()*.08)+')';c.fill()}
 for(let i=0;i<1700;i++){const x=100+R()*880,y=665+Math.pow(R(),1.3)*240;const l=10+R()*60,a=Math.PI/2+(R()-.5)*.4;c.globalAlpha=(.05+R()*.14);c.strokeStyle=R()<.8?'rgb(10,14,26)':'rgb(236,208,170)';c.lineWidth=1+R()*2.6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.globalAlpha=1;
 /* moss dabs */
 for(let i=0;i<70;i++){const x=130+R()*800,y=668+R()*90;c.fillStyle=rgb(mix([62,84,58],[110,130,70],R()),.28+R()*.3);c.beginPath();c.ellipse(x,y,6+R()*20,2+R()*5,0,0,TAU);c.fill()}
 c.restore();
 /* cracks in ink */
 for(let k=0;k<9;k++){let x=150+R()*800,y=675+R()*40;const pts=[[x,y]];const n=5+Math.floor(R()*5);for(let i=0;i<n;i++){x+=(R()-.5)*26;y+=14+R()*30;pts.push([x,y])}inkLine(c,pts,{w:3+R()*2.5,col:'rgba(8,8,16,.82)',seg:3,t0:.05,t1:.5,seed:k})}
 /* top slab (lit sliver) */
 {const top=[];for(const p of d)if(p[1]<680&&p[0]>150&&p[0]<940)top.push(p);if(top.length>3){c.beginPath();c.moveTo(top[0][0],top[0][1]+16);for(const p of top)c.lineTo(p[0],p[1]+(1));for(let i=top.length-1;i>=0;i--)c.lineTo(top[i][0],top[i][1]+13+(fbm(i*.3,1)*7));c.closePath();c.fillStyle='rgba(206,186,148,.92)';c.fill();
  for(let i=0;i<150;i++){const p=top[Math.floor(R()*top.length)];c.strokeStyle='rgba(60,76,50,.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(p[0]+(R()-.5)*10,p[1]+3);c.lineTo(p[0]+(R()-.5)*14,p[1]-4-R()*9);c.stroke()}
  inkLine(c,top,{w:3.4,col:'rgba(10,10,18,.9)',seg:1,raw:true,t0:.04,t1:.04,jit:.4,seed:3})}}
 inkLine(c,d.filter(p=>!(p[1]>880)),{w:3.6,col:'rgba(10,10,18,.85)',raw:true,closed:false,t0:.02,t1:.02,seed:6});
 BG.cliff=cv;const pcv=mk(W,900);c=pcv.getContext('2d');BG.pine=pcv;
 /* great pine */
 const trunk=[[196,900],[212,790],[238,690],[262,590],[296,490],[330,400],[352,330],[366,282],[352,236],[322,176],[318,120],[336,70]];
 barkTrunk(c,trunk,64,10,R);
 const br=[
  [[352,300],[392,280],[450,268],[520,264],[600,272],[650,290]],
  [[334,430],[290,404],[236,386],[170,380],[110,396]],
  [[272,600],[222,570],[160,552],[100,560]],
  [[322,176],[372,150],[430,136],[490,142]],
  [[356,340],[410,350],[470,372],[520,392]]];
 for(const b of br)barkTrunk(c,b,18,4,R);
 const cl=[[650,288,66],[560,262,86],[470,252,70],[110,394,86],[160,372,72],[100,558,76],[170,544,66],[494,142,70],[430,132,62],[322,110,70],[340,60,60],[520,392,74],[470,372,60],[250,380,60],[300,160,56]];
 for(const [x,y,r] of cl)clump(c,x,y-6,r,R,.8);

 /* rim light for fore cliff */
 const rim=mk(W,900),rc=rim.getContext('2d');rc.beginPath();rc.moveTo(d[0][0],d[0][1]);for(const p of d)rc.lineTo(p[0],p[1]);rc.closePath();rc.fillStyle='rgb(255,206,132)';rc.fill();
 rc.globalCompositeOperation='destination-out';rc.translate(-8,6);rc.beginPath();rc.moveTo(d[0][0],d[0][1]);for(const p of d)rc.lineTo(p[0],p[1]);rc.closePath();rc.fill();BG.foreRim=rim}

/* ---- cel-shaded cloud sprites (backlit) ---- */
function lobeP(sd,x,y,r,n=18){const R=rng(sd),ph=R()*TAU,ph2=R()*TAU,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU;const k=1+.08*Math.sin(a*3+ph)+.04*Math.sin(a*5+ph2)+(R()-.5)*.03;pts.push([x+Math.cos(a)*r*k*1.05,y+Math.sin(a)*r*k*.92])}return pts}
function cloudSprite(seed,w,h,tone){const cv=mk(w,h),c=cv.getContext('2d'),R=rng(seed);const baseY=h*.7;let circles=[];const n=11+Math.floor(R()*6);
 for(let i=0;i<n;i++){const u=(i+.5)/n;const r=h*(.12+.18*Math.sin(u*Math.PI)*(.5+R()*.7));circles.push([w*(.1+.8*u)+(R()-.5)*w*.05,baseY-r*(.35+R()*.6),r,seed*31+i*17])}
 circles.sort((a,b)=>a[1]-b[1]);
 const shadow=mix([140,138,190],[176,150,180],tone),mid=mix([232,196,200],[250,206,176],tone),lit=mix([255,236,212],[255,240,200],tone);
 const INK='rgba(84,72,130,.78)';
 c.save();c.beginPath();c.rect(0,0,w,baseY+h*.05);c.clip();
 for(const [x,y,r,sd] of circles){
  const P0=cr(lobeP(sd,x,y,r),3,true);
  tracePath(c,P0);c.fillStyle=rgb(shadow);c.fill();
  c.save();tracePath(c,P0);c.clip();
  c.fillStyle=rgb(mid);tracePath(c,cr(lobeP(sd+1,x+r*.14,y-r*.17,r*.88),3,true));c.fill();
  c.fillStyle=rgb(lit);tracePath(c,cr(lobeP(sd+2,x+r*.3,y-r*.36,r*.58),3,true));c.fill();
  /* hatch strokes in the shadow side (pen hatching) */
  c.strokeStyle='rgba(104,90,158,.42)';c.lineCap='round';
  for(let k=0;k<4;k++){const hx=x-r*(.2+R()*.6),hy=y+r*(.1+R()*.5);c.lineWidth=.9+R()*.8;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(hx+r*.14,hy-r*.12,hx+r*(.18+R()*.12),hy-r*(.22+R()*.1));c.stroke()}
  c.restore();
  /* broken ink contour on the upper arc, pressure varies, with overshoot */
  const L=lobeP(sd,x,y,r,18);const a0=Math.floor(18*(.5+.06*(R()-.5))),a1=a0+10+Math.floor(R()*2);const arc=[];for(let i=a0-1;i<=a1+1;i++)arc.push(L[((i%18)+18)%18]);
  inkLine(c,arc,{w:2.5+R()*.8,col:INK,t0:.22,t1:.3,seg:4,jit:.5,seed:sd});
  if(R()<.5){const A=cr(lobeP(sd+3,x,y,r*1.04,18),3,true);const j=Math.floor(R()*A.length*.5);inkLine(c,A.slice(j,j+Math.floor(A.length*.22)),{w:1.1,col:'rgba(78,66,124,.45)',t0:.3,t1:.5,raw:true,seed:sd+5})}
 }
 /* sumi-e scroll curls (상서로운 구름무늬) inside a few puffs */
 for(let i=0;i<circles.length;i++){if(R()>.34)continue;const [x,y,r]=circles[i];const dir=R()<.5?1:-1;const pts=[];for(let k=0;k<=16;k++){const th=k/16*TAU*1.25,rr=r*.34*(1-k/19);pts.push([x+r*.05+dir*Math.cos(th*dir)*rr,y+r*.12+Math.sin(th*dir)*rr*.85])}
  inkLine(c,pts,{w:1.5,col:'rgba(96,80,150,.5)',t0:.1,t1:.6,seg:3,seed:i})}
 c.restore();
 /* flat, hand-wobbled underside */
 {const pts=[];for(let i=0;i<=8;i++)pts.push([w*(.1+.8*i/8),baseY+h*.03+Math.sin(i*1.7+seed)*h*.012]);
  c.fillStyle=rgb(shadow,.55);for(let i=0;i<6;i++){c.beginPath();c.ellipse(w*(.15+R()*.7),baseY+h*.03,w*(.08+R()*.14),h*.04,0,0,TAU);c.fill()}
  inkLine(c,pts,{w:2.2,col:'rgba(78,66,124,.7)',t0:.3,t1:.3,seg:4,jit:.6,seed:seed})}
 /* golden rim on sun-facing top-right arcs */
 for(const [x,y,r,sd] of circles){if(y>baseY-r*.7||R()<.4)continue;const A=[];for(let a=-Math.PI*.52;a<=-Math.PI*.08;a+=.14)A.push([x+Math.cos(a)*r*.98,y+Math.sin(a)*r*.9]);
  inkLine(c,A,{w:1.6+R()*1.6,col:'rgba(255,226,150,'+(.4+R()*.3)+')',t0:.25,t1:.4,seg:3,seed:sd})}
 c.globalCompositeOperation='destination-out';for(let i=0;i<40;i++)dry(c,R()*w,R()*h,R()*w,R()*h*.4+h*.3,4+R()*6,'#000',.05,R,4);
 return cv}
function buildClouds(){BG.cloudSpr=[];for(let i=0;i<9;i++)BG.cloudSpr.push(cloudSprite(300+i*7,420+(i%3)*90,190+(i%4)*30,(i%5)/4));
 const R=rng(2024);BG.clouds=[];const camMax=4600;
 const add=(p,a,sy,sc,al)=>BG.clouds.push({p,wy:-a*camMax*p+sy,x:R()*W*1.1-100,sc,spr:Math.floor(R()*9),flip:R()<.5,al});
 for(let i=0;i<34;i++)add(.9+R()*.6,R(),R()*900-60,.45+R()*.7,.9);
 for(let i=0;i<42;i++)add(.5+R()*.35,R(),R()*900-60,.5+R()*.8,.95);
 for(let i=0;i<40;i++)add(.22+R()*.2,R(),R()*900-60,.6+R()*.9,.92);
 for(let i=0;i<46;i++)add(.3+R()*.2,.88+R()*.12,500+R()*420,.9+R()*1.1,1);
 BG.clouds.sort((a,b)=>a.p-b.p)}
