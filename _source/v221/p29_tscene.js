/* ===================== v2.21 — tasbih scenes per dhikr (C12) ===================== */
(function(){
let x=null,W=880,H=660,P=0,K="star",run=false,raf=0,t0=performance.now();let drops=[],ripples=[];
const R=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join()})`;
function sky(top,bot){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,W,H)}
function hills(col,y0=.72){x.fillStyle=col;x.beginPath();x.moveTo(0,H);x.lineTo(0,H*y0);x.bezierCurveTo(W*.25,H*(y0-.12),W*.45,H*(y0+.05),W*.6,H*(y0-.04));x.bezierCurveTo(W*.78,H*(y0-.12),W*.9,H*(y0-.02),W,H*(y0-.06));x.lineTo(W,H);x.fill()}
function draw(now){if(!x)return;const p=Math.max(0,Math.min(1,P)),T=(now-t0)/1000,k=K;x.clearRect(0,0,W,H);
 if(k==="rain"){sky(mix([120,128,140],[150,200,235],p),mix([170,170,165],[210,235,240],p));
  // clouds
  x.fillStyle=`rgba(90,98,112,${.9-p*.5})`;for(let i=0;i<5;i++){const cx=(i*210+T*12)%(W+200)-100;x.beginPath();x.ellipse(cx,90+(i%2)*25,120,45,0,0,7);x.fill()}
  hills(mix([150,118,80],[70,150,80],p));
  // river grows
  if(p>.25){x.strokeStyle="#3a8fd6";x.lineWidth=18*Math.min(1,(p-.25)*2);x.lineCap="round";x.beginPath();x.moveTo(W*.05,H*.95);x.bezierCurveTo(W*.3,H*.8,W*.5,H*.98,W*.95*Math.min(1,(p-.25)*1.6)+W*.05,H*.83);x.stroke()}
  // plants
  const r=R(7);for(let i=0;i<Math.floor(p*40);i++){const px=r()*W,py=H*.78+r()*H*.2;x.strokeStyle="#2f7d3a";x.lineWidth=4;x.beginPath();x.moveTo(px,py);x.lineTo(px,py-14-r()*16);x.stroke();if(i%4==0){x.fillStyle=["#ffd23f","#ff7aa8","#ffffff"][i%3];x.beginPath();x.arc(px,py-26,6,0,7);x.fill()}}
  // drops
  const want=20+p*160;while(drops.length<want)drops.push({x:Math.random()*W,y:-Math.random()*H,v:9+Math.random()*7});
  x.strokeStyle="rgba(170,210,255,.85)";x.lineWidth=3;drops.forEach(d=>{d.y+=d.v;if(d.y>H*.8){ripples.push({x:d.x,y:H*.8+Math.random()*H*.15,r:0,a:.6,s:1});d.y=-20;d.x=Math.random()*W}x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x-2,d.y+16);x.stroke()});}
 else drops=[];
 if(k==="tree"){sky("#bfe3f5","#eaf6ea");hills("#7cb36a",.8);
  const lv=1+p*8;function br(X,Y,len,a,d){if(d>lv)return;const f=Math.min(1,lv-d);const X2=X+Math.cos(a)*len*f,Y2=Y+Math.sin(a)*len*f;x.strokeStyle="#6b4a2b";x.lineWidth=Math.max(2,18-d*2.2);x.lineCap="round";x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();
   if(d>2&&p>.15){x.fillStyle=`hsla(${110+d*6},55%,${38+d*3}%,.85)`;x.beginPath();x.arc(X2,Y2,8+p*6,0,7);x.fill()}
   const sw=Math.sin(T*1.3+d)*.04;br(X2,Y2,len*.76,a-.42+sw,d+1);br(X2,Y2,len*.76,a+.38+sw,d+1)}
  br(W/2,H*.86,110,-Math.PI/2,1);
  if(p>.9){x.fillStyle="#e8534a";const r=R(3);for(let i=0;i<14;i++){x.beginPath();x.arc(W/2-200+r()*400,H*.2+r()*230,8,0,7);x.fill()}}}
 if(k==="flow"){sky("#cfe9ff","#fff5e1");hills("#8cc46b",.7);
  const N=11;for(let i=0;i<N;i++){const fx=W*(.07+i*.086),fy=H*(.83+((i%3)*.04)),o=Math.max(0,Math.min(1,p*N-i)),sw=Math.sin(T*1.5+i)*4;
   x.strokeStyle="#3f8a3a";x.lineWidth=5;x.beginPath();x.moveTo(fx,H);x.quadraticCurveTo(fx+sw,fy+40,fx+sw,fy);x.stroke();
   const cols=["#ff6f91","#ffc75f","#c34a9b","#ff9671","#f9f871"];x.fillStyle=cols[i%5];
   for(let j=0;j<6;j++){const a=j*Math.PI/3+T*.2;x.beginPath();x.ellipse(fx+sw+Math.cos(a)*14*o,fy+Math.sin(a)*14*o,6+12*o,5+6*o,a,0,7);x.fill()}
   x.fillStyle="#ffde59";x.beginPath();x.arc(fx+sw,fy,6+5*o,0,7);x.fill()}
  // butterflies
  if(p>.5)for(let b=0;b<3;b++){const bx=W*.2+b*250+Math.sin(T*.8+b)*60,by=H*.35+Math.cos(T*1.1+b)*40,fl=Math.abs(Math.sin(T*9+b));x.fillStyle="#7d5fff";x.beginPath();x.ellipse(bx-8,by,12*fl+3,9,0,0,7);x.ellipse(bx+8,by,12*fl+3,9,0,0,7);x.fill()}}
 if(k==="sun"){sky(mix([20,28,70],[110,190,255],p),mix([60,50,90],[255,200,140],Math.min(1,p*1.3)));
  const sy=H*.85-p*H*.6;const g=x.createRadialGradient(W*.5,sy,10,W*.5,sy,160);g.addColorStop(0,"rgba(255,240,180,1)");g.addColorStop(.3,"rgba(255,200,90,.9)");g.addColorStop(1,"rgba(255,180,80,0)");x.fillStyle=g;x.beginPath();x.arc(W*.5,sy,160,0,7);x.fill();
  x.fillStyle="#ffd34d";x.beginPath();x.arc(W*.5,sy,55,0,7);x.fill();
  if(p>.3){x.strokeStyle=`rgba(255,220,120,${(p-.3)})`;x.lineWidth=5;for(let i=0;i<12;i++){const a=i*Math.PI/6+T*.15;x.beginPath();x.moveTo(W*.5+Math.cos(a)*75,sy+Math.sin(a)*75);x.lineTo(W*.5+Math.cos(a)*110,sy+Math.sin(a)*110);x.stroke()}}
  x.fillStyle=mix([25,20,40],[70,90,120],p);x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.62);x.lineTo(W*.22,H*.42);x.lineTo(W*.4,H*.66);x.lineTo(W*.62,H*.38);x.lineTo(W*.82,H*.6);x.lineTo(W,H*.48);x.lineTo(W,H);x.fill();
  hills(mix([20,30,30],[80,140,80],p),.86)}
 if(k==="star"){sky("#050a2a","#1a1f4a");const r=R(11),n=Math.floor(p*160);for(let i=0;i<n;i++){const sx=r()*W,sy=r()*H*.75,tw=.5+.5*Math.sin(T*2+i);x.fillStyle=`rgba(255,255,255,${.4+.6*tw})`;x.beginPath();x.arc(sx,sy,1.5+r()*2.5,0,7);x.fill()}
  x.fillStyle="#fff7c2";x.beginPath();x.arc(W*.78,H*.2,46,0,7);x.fill();x.fillStyle="#050a2a";x.beginPath();x.arc(W*.8+14,H*.2-10,42,0,7);x.fill();
  if(p>.6){const m=(T*.3)%1;x.strokeStyle=`rgba(255,255,255,${1-m})`;x.lineWidth=3;x.beginPath();x.moveTo(W*(.1+m*.5),H*(.1+m*.2));x.lineTo(W*(.1+m*.5)-60,H*(.1+m*.2)-20);x.stroke()}
  hills("#020418",.8)}
 if(k==="bird"){sky("#9fd3f7","#fdf1d8");hills("#9cc98a",.82);const n=1+Math.floor(p*28);for(let i=0;i<n;i++){const bx=((i*97+T*(60+i%5*12))%(W+120))-60,by=H*(.15+(i*37%45)/100)+Math.sin(T*2+i)*8,f=Math.sin(T*8+i)*10;x.strokeStyle="#2a3a4a";x.lineWidth=3;x.beginPath();x.moveTo(bx-16,by+f*.6);x.quadraticCurveTo(bx-6,by-f,bx,by);x.quadraticCurveTo(bx+6,by-f,bx+16,by+f*.6);x.stroke()}}
 if(k==="lamp"){sky("#0d1b2a","#23395b");hills("#0a1420",.84);
  function palm(px,s){x.strokeStyle="#2c2418";x.lineWidth=10*s;x.beginPath();x.moveTo(px,H*.9);x.quadraticCurveTo(px+20*s,H*.6,px+10*s,H*.42);x.stroke();x.strokeStyle="#16351f";x.lineWidth=7*s;for(let j=0;j<7;j++){const a=-Math.PI/2+(j-3)*.45+Math.sin(T+j)*.03;x.beginPath();x.moveTo(px+10*s,H*.42);x.quadraticCurveTo(px+10*s+Math.cos(a)*60*s,H*.42+Math.sin(a)*40*s,px+10*s+Math.cos(a)*110*s,H*.42+Math.sin(a)*20*s+40*s);x.stroke()}}
  palm(W*.15,1);palm(W*.5,1.15);palm(W*.85,1);
  const N=12;for(let i=0;i<N;i++){const lx=W*(.06+i*.08),ly=H*(.2+Math.sin(i*1.7)*.05),on=Math.max(0,Math.min(1,p*N-i));x.strokeStyle="#6b5a3a";x.lineWidth=2;x.beginPath();x.moveTo(lx,0);x.lineTo(lx,ly-18);x.stroke();
   if(on>0){const g=x.createRadialGradient(lx,ly,2,lx,ly,60);g.addColorStop(0,`rgba(255,210,120,${.7*on})`);g.addColorStop(1,"rgba(255,210,120,0)");x.fillStyle=g;x.beginPath();x.arc(lx,ly,60,0,7);x.fill()}
   x.fillStyle=on>0?`rgb(255,${180+60*on},${90+60*on})`:"#4a4030";x.beginPath();x.roundRect(lx-11,ly-18,22,34,8);x.fill()}}
 ripples=ripples.filter(r=>r.a>0);ripples.forEach(r=>{r.r+=r.s?2:6;r.a-=r.s?.04:.03;x.strokeStyle=`rgba(255,255,255,${r.a})`;x.lineWidth=r.s?2:4;x.beginPath();x.ellipse(r.x,r.y,r.r,r.s?r.r*.35:r.r,0,0,7);x.stroke()});
 if(run)raf=requestAnimationFrame(draw)}

window.TSC={start(cv,k){x=cv.getContext("2d");W=cv.width;H=cv.height;K=k;drops=[];ripples=[];if(!run){run=true;raf=requestAnimationFrame(draw)}},
 set(p){P=p},tap(){ripples.push({x:W/2,y:H*.5,r:0,a:1})},stop(){run=false;cancelAnimationFrame(raf);x=null},
 still(cv,k,p){x=cv.getContext("2d");W=cv.width;H=cv.height;K=k;P=p;run=false;draw(performance.now()+8000)}};
})();
