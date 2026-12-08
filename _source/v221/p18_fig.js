/* prayer-lesson figure (v2.21) */
/* پیاوی کورد بە جلی کوردی — ئەنیمەیشنی نوێژ (SVG, جووڵەی نەرم بە IK) */
(function(){
const L={torso:100,neck:14,head:23,ua:60,fa:56,hand:15,th:82,sh:78,foot:30};
const C={suit:"#5d5042",suitD:"#4a3f34",suitL:"#6e604f",sash:"#8e1f2f",sashS:"#e2b04a",skin:"#e0b48f",skinD:"#c99673",beard:"#4a4038",shirt:"#f4f1ea",jam1:"#1c1c1c",jam2:"#f2f2f2",rug:"#9c2b2b",rugB:"#d9a441",rugI:"#7a1f22"};
const rad=a=>a*Math.PI/180;
const add=(p,a,l)=>[p[0]+Math.sin(rad(a))*l,p[1]-Math.cos(rad(a))*l]; // a: 0 = up, 90 = forward(right), 180 = down
function ik(S,T,l1,l2,bend){let dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);const mx=l1+l2-0.5;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}d=Math.max(d,Math.abs(l1-l2)+0.5);
 const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));const th=Math.atan2(dy,dx)+bend*a;return [S[0]+Math.cos(th)*l1,S[1]+Math.sin(th)*l1]}
const P=p=>p[0].toFixed(1)+","+p[1].toFixed(1);
/* tapered limb: from A (width wa) to B (width wb), with optional bulge */
function limb(A,B,wa,wb,fill,bulge=0,stroke,cap=true){const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
 const a1=[A[0]+nx*wa/2,A[1]+ny*wa/2],a2=[A[0]-nx*wa/2,A[1]-ny*wa/2],b1=[B[0]+nx*wb/2,B[1]+ny*wb/2],b2=[B[0]-nx*wb/2,B[1]-ny*wb/2];
 const m=[(A[0]+B[0])/2,(A[1]+B[1])/2],mw=(wa+wb)/2+bulge;const c1=[m[0]+nx*mw/2,m[1]+ny*mw/2],c2=[m[0]-nx*mw/2,m[1]-ny*mw/2];
 const st=stroke?`stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"`:"";
 let s="";if(cap){s+=`<circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${(wa/2).toFixed(1)}" fill="${fill}" ${st}/><circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="${(wb/2).toFixed(1)}" fill="${fill}" ${st}/>`}
 return s+`<path d="M${P(a1)} Q${P(c1)} ${P(b1)} L${P(b2)} Q${P(c2)} ${P(a2)} Z" fill="${fill}" ${st}/>`+(cap&&stroke?`<circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${(wa/2-0.8).toFixed(1)}" fill="${fill}"/><circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="${(wb/2-0.8).toFixed(1)}" fill="${fill}"/>`:"")}
function circ(c,r,f,extra=""){return `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r}" fill="${f}" ${extra}/>`}
/* hand: small mitten oriented along a */
function hand(W,a,point,open){const tip=add(W,a,L.hand);let s=limb(W,tip,11,9,C.skin,2,C.skinD);
 if(point){const f=add(tip,a-70,12);s+=`<line x1="${tip[0]}" y1="${tip[1]}" x2="${f[0]}" y2="${f[1]}" stroke="${C.skin}" stroke-width="4" stroke-linecap="round"/>`}
 return s}
function foot(A,a){const toe=add(A,a,L.foot),heel=add(A,a+180,6);return limb(heel,toe,13,9,C.skin,2,C.skinD)}
/* head: yaw 0 profile (facing +x), 1 = towards viewer, -1 = away */
function head(N,a,yaw){const c=add(N,a,L.neck+L.head-4);const g=[];
 const rot=`rotate(${(a).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})`;
 g.push(`<g transform="${rot}">`);
 const cx=c[0],cy=c[1],r=L.head;
 // neck
 g.push(`<rect x="${cx-7}" y="${cy+r-10}" width="14" height="${L.neck+6}" fill="${C.skinD}" rx="4"/>`);
 const prof=Math.max(0,1-Math.abs(yaw)),fr=Math.max(0,yaw),bk=Math.max(0,-yaw);
 // face base
 g.push(`<ellipse cx="${cx+2*prof}" cy="${cy+2}" rx="${r-1}" ry="${r+1}" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1"/>`);
 if(prof>0.01){g.push(`<g opacity="${prof.toFixed(2)}">`+
  `<path d="M${cx+r-2},${cy-2} q7,6 1,11 q-2,1 -3,0" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.2"/>`+ // nose
  `<circle cx="${cx+r-10}" cy="${cy-4}" r="2.3" fill="#2b221c"/>`+ // eye
  `<path d="M${cx+r-15},${cy-10} q5,-3 10,0" stroke="${C.beard}" stroke-width="2.4" fill="none"/>`+ // brow
  `<path d="M${cx-2},${cy+4} Q${cx+4},${cy+r+12} ${cx+r-3},${cy+r-1} Q${cx+r+1},${cy+12} ${cx+r-4},${cy+10} Q${cx+r-10},${cy+13} ${cx+6},${cy+8} Z" fill="${C.beard}"/>`+ // beard
  `<path d="M${cx+r-11},${cy+9} q5,2 9,-1" stroke="${C.beard}" stroke-width="4" stroke-linecap="round" fill="none"/>`+ // moustache
  `<ellipse cx="${cx-4}" cy="${cy+2}" rx="4" ry="6" fill="${C.skinD}"/>`+ // ear
  `</g>`)}
 if(fr>0.01){g.push(`<g opacity="${fr.toFixed(2)}">`+
  `<circle cx="${cx-8}" cy="${cy-3}" r="2.4" fill="#2b221c"/><circle cx="${cx+8}" cy="${cy-3}" r="2.4" fill="#2b221c"/>`+
  `<path d="M${cx-13},${cy-9} q5,-3 9,0 M${cx+4},${cy-9} q5,-3 9,0" stroke="${C.beard}" stroke-width="2.3" fill="none"/>`+
  `<path d="M${cx},${cy-1} l-3,9 h5" stroke="${C.skinD}" stroke-width="1.6" fill="none"/>`+
  `<path d="M${cx-r+3},${cy+2} Q${cx-r+4},${cy+r+12} ${cx},${cy+r+13} Q${cx+r-4},${cy+r+12} ${cx+r-3},${cy+2} Q${cx+r-6},${cy+13} ${cx},${cy+12} Q${cx-r+6},${cy+13} ${cx-r+3},${cy+2}Z" fill="${C.beard}"/>`+
  `<path d="M${cx-9},${cy+10} q9,4 18,0" stroke="${C.beard}" stroke-width="4" stroke-linecap="round" fill="none"/>`+
  `</g>`)}
 if(bk>0.01){g.push(`<ellipse cx="${cx}" cy="${cy+4}" rx="${r-1}" ry="${r}" fill="${C.beard}" opacity="${(bk*0.35).toFixed(2)}"/>`)}
 // جامانە: black & white checked wrap
 const jx=cx-r-3,jy=cy-r-8,jw=2*r+6;
 g.push(`<path d="M${jx},${cy-3} Q${jx-2},${jy-2} ${cx},${jy-4} Q${jx+jw+2},${jy-2} ${jx+jw},${cy-3} Q${cx},${cy-10} ${jx},${cy-3}Z" fill="url(#jam)" stroke="#111" stroke-width="1"/>`);
 g.push(`<path d="M${jx-1},${cy-4} Q${cx},${cy-12} ${jx+jw+1},${cy-4}" stroke="#111" stroke-width="3" fill="none"/>`);
 // fringe (rîşî) hanging at the back
 const fx=prof>0.3?jx+2:(bk>0.3?cx:jx+jw-2);
 let fringe="";for(let i=0;i<6;i++){fringe+=`<line x1="${fx-6+i*2.4}" y1="${cy-4}" x2="${fx-7+i*2.4}" y2="${cy+6+(i%2)*3}" stroke="#111" stroke-width="1.4"/>`}
 g.push(fringe);
 g.push(`</g>`);return g.join("")}
const ang=(A,B)=>Math.atan2(B[0]-A[0],-(B[1]-A[1]))*180/Math.PI;
/* targets -> joint angles (so that motion between poses keeps limb lengths) */
function solve(p){const H=p.hip,S=add(H,p.t,L.torso);const o={hip:H.slice(),t:p.t,hd:p.hd||0,yaw:p.yaw||0,pt:p.pt?1:0,legs:[],arms:[]};
 [[p.af||p.a,-6,p.ffa??p.fa],[p.a,0,p.fa]].forEach(([A,dx,fa])=>{const Hh=[H[0]+dx*Math.cos(rad(p.t)),H[1]];const K=ik(Hh,A,L.th,L.sh,p.kb||-1);o.legs.push({dx,th:ang(Hh,K),sn:ang(K,A),fa})});
 [[p.hf||p.hn,-5],[p.hn,0]].forEach(([T,dx])=>{const Sh=add(S,p.t-90,dx);const E=ik(Sh,T,L.ua,L.fa,p.eb||1);o.arms.push({dx,ua:ang(Sh,E),fa:ang(E,T),ha:p.ha??ang(E,T)})});
 return o}
function lerpA(a,b,k){let d=((b-a)%360+540)%360-180;return a+d*k}
function mix(A,B,k){const o={hip:[A.hip[0]+(B.hip[0]-A.hip[0])*k,A.hip[1]+(B.hip[1]-A.hip[1])*k],t:lerpA(A.t,B.t,k),hd:lerpA(A.hd,B.hd,k),yaw:A.yaw+(B.yaw-A.yaw)*k,pt:A.pt+(B.pt-A.pt)*k,legs:[],arms:[]};
 for(let i=0;i<2;i++){const a=A.legs[i],b=B.legs[i];o.legs.push({dx:a.dx,th:lerpA(a.th,b.th,k),sn:lerpA(a.sn,b.sn,k),fa:lerpA(a.fa,b.fa,k)});
  const c=A.arms[i],d=B.arms[i];o.arms.push({dx:c.dx,ua:lerpA(c.ua,d.ua,k),fa:lerpA(c.fa,d.fa,k),ha:lerpA(c.ha,d.ha,k)})}return o}
function figure(q){if(!q.legs)q=solve(q);const out=[];
 const H=q.hip,S=add(H,q.t,L.torso),N=add(S,q.t,6);
 const legSvg=q.legs.map((g,i)=>{const Hh=[H[0]+g.dx*Math.cos(rad(q.t)),H[1]];const K=add(Hh,g.th,L.th),A=add(K,g.sn,L.sh);const col=i?C.suit:C.suitD;
  return foot(A,g.fa)+limb(Hh,K,46,40,col,8)+limb(K,A,40,17,col,6)+`<circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="8" fill="${C.suitD}"/>`});
 const armSvg=q.arms.map((g,i)=>{const Sh=add(S,q.t-90,g.dx);const E=add(Sh,g.ua,L.ua),T=add(E,g.fa,L.fa);const col=i?C.suit:C.suitD;
  return limb(Sh,E,26,22,col,4)+limb(E,T,22,15,col,3)+limb(add(T,g.fa+180,6),T,15,14,C.shirt,0)+hand(T,g.ha,i===1&&q.pt>0.5)});
 out.push(legSvg[0],armSvg[0],legSvg[1]);
 out.push(limb(H,S,52,48,C.suit,10,C.suitD));
 out.push(limb(add(H,q.t,L.torso-34),add(S,q.t,-4),34,26,C.suitL,0,null,false));
 out.push(`<path d="M${P(add(S,q.t+90,9))} L${P(add(add(H,q.t,24),q.t+90,10))}" stroke="${C.suitD}" stroke-width="1.5" fill="none"/>`);
 out.push(limb(add(H,q.t,4),add(H,q.t,22),57,55,"url(#sash)",0,null,false));
 out.push(head(N,q.t+q.hd,q.yaw));
 out.push(armSvg[1]);
 return out.join("")}
const defs=`<defs>
<pattern id="jam" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${C.jam2}"/><rect width="3" height="3" fill="${C.jam1}"/><rect x="3" y="3" width="3" height="3" fill="${C.jam1}"/></pattern>
<pattern id="sash" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="10" height="10" fill="${C.sash}"/><rect width="10" height="2" fill="${C.sashS}"/><rect y="5" width="10" height="1" fill="#2a6f5a"/></pattern>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7efdc"/><stop offset="1" stop-color="#efe2c4"/></linearGradient>
</defs>`;
function rug(){return `<rect x="-150" y="0" width="420" height="16" rx="3" fill="${C.rug}"/><rect x="-144" y="2" width="408" height="12" rx="2" fill="none" stroke="${C.rugB}" stroke-width="2"/>
<path d="M246,2 l12,6 l-12,6" fill="none" stroke="${C.rugB}" stroke-width="2"/><g fill="${C.rugB}">${Array.from({length:14},(_,i)=>`<circle cx="${-130+i*28}" cy="8" r="1.8"/>`).join("")}</g>
<g stroke="${C.rugB}" stroke-width="1.5">${Array.from({length:12},(_,i)=>`<line x1="${-150-1}" y1="${2+i}" x2="${-158}" y2="${3+i}"/>`).join("")}</g>`}
window.PrayFig={figure,defs,rug,L,solve,mix};
})();

window.POSES={
stand:{hip:[0,-166],t:0,a:[2,-9],fa:90,hn:[8,-150],eb:1,kb:-1,hd:5},
takbir:{hip:[0,-166],t:0,a:[2,-9],fa:90,hn:[38,-288],eb:-1,kb:-1,hd:0,ha:0},
qiyam:{hip:[0,-166],t:0,a:[2,-9],fa:90,hn:[30,-228],eb:1,kb:-1,hd:12,ha:95},
ruku:{hip:[-8,-166],t:90,a:[2,-9],fa:90,hn:[4,-92],eb:1,kb:-1,hd:0,ha:200},
sujud:{hip:[40,-90],t:120,a:[-8,-34],fa:190,hn:[162,-5],eb:-1,kb:-1,hd:6,ha:95},
sit:{hip:[0,-48],t:0,a:[-4,-18],fa:250,ffa:200,hn:[66,-60],eb:1,kb:-1,hd:8,ha:110},
tash:{hip:[0,-48],t:0,a:[-4,-18],fa:250,ffa:200,hn:[68,-62],eb:1,kb:-1,hd:8,ha:110,pt:1},
salR:{hip:[0,-48],t:0,a:[-4,-18],fa:250,ffa:200,hn:[66,-60],eb:1,kb:-1,hd:0,ha:110,yaw:1},
salL:{hip:[0,-48],t:0,a:[-4,-18],fa:250,ffa:200,hn:[66,-60],eb:1,kb:-1,hd:0,ha:110,yaw:-1}
};
POSES.kneel={hip:[24,-84],t:28,a:[-36,-30],fa:200,hn:[76,-60],eb:1,kb:-1,hd:10,ha:150};
POSES.takbir.hn=[40,-290];POSES.takbir.eb=1;POSES.sujud.hn=[124,-5];POSES.sujud.eb=-1;POSES.sujud.ha=90;
