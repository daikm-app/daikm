/* ===================== v2.21 — calm living home header (C15) ===================== */
(function(){
const css=document.createElement("style");css.textContent=`
.homeTop{position:relative;overflow:hidden}
.homeTop>canvas.liv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.homeTop>.in{position:relative;z-index:1}
.homeTop>svg.sky{transition:transform 1.2s ease-out}
@keyframes archBreath{0%,100%{filter:drop-shadow(0 0 0 rgba(255,214,120,0))}50%{filter:drop-shadow(0 0 10px rgba(255,214,120,.95))}}
.arch.near .archSvg{animation:archBreath 2.8s ease-in-out infinite}
@keyframes lanSwing{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.homeTop .lans{position:absolute;inset:0 0 auto 0;height:0;z-index:2;pointer-events:none}
.homeTop .lan{position:absolute;top:0;width:22px;transform-origin:11px 0;animation:lanSwing 4.5s ease-in-out infinite}
.homeTop .lan:nth-child(2){animation-delay:-1.5s}.homeTop .lan:nth-child(3){animation-delay:-3s}
@media (prefers-reduced-motion: reduce){.arch.near .archSvg,.homeTop .lan{animation:none}}
`;document.head.appendChild(css);
const lanSVG=h=>`<svg class="lan" viewBox="0 0 22 ${h+42}" style="height:${h+42}px"><line x1="11" y1="0" x2="11" y2="${h}" stroke="#c99a3b" stroke-width="1.2"/><defs><radialGradient id="lg${h}"><stop offset="0" stop-color="rgba(255,210,120,.8)"/><stop offset="1" stop-color="rgba(255,210,120,0)"/></radialGradient></defs><circle cx="11" cy="${h+22}" r="20" fill="url(#lg${h})"/><path d="M4 ${h+8}h14l3 14-10 10-10-10z" fill="#d9a441"/><rect x="7" y="${h+12}" width="8" height="12" rx="2" fill="#ffe7a8"/></svg>`;
let raf=0,tilt=[0,0],tl=[0,0];
function stillMode(){return st.oldM||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}
function hijriMonth(){try{return hijriOf(new Date()).m}catch(e){return 0}}
const _home=VIEWS.home;
VIEWS.home=function(){const r=_home.apply(this,arguments);try{living()}catch(e){console.log("v221 living",e)}return r};
function living(){const top=$(".homeTop");if(!top)return;cancelAnimationFrame(raf);
 /* breathing mihrab 15 min before a prayer */
 const arch=$(".arch",top);const chk=()=>{try{const nx=nextPrayer(prayerToday());arch&&arch.classList.toggle("near",!!nx&&nx.d*60<=15)}catch(_){}};chk();clearInterval(window._nearT);window._nearT=setInterval(()=>{if(!document.body.contains(top)){clearInterval(window._nearT);return}chk()},30000);
 /* Ramadan lanterns */
 if(hijriMonth()===9&&!$(".lans",top)){top.insertAdjacentHTML("afterbegin",`<div class="lans"><span style="position:absolute;inset-inline-start:22%">${lanSVG(26)}</span><span style="position:absolute;inset-inline-start:50%">${lanSVG(14)}</span><span style="position:absolute;inset-inline-start:76%">${lanSVG(30)}</span></div>`)}
 if(stillMode())return;
 let cv=$("canvas.liv",top);if(!cv){cv=document.createElement("canvas");cv.className="liv";const sky=$("svg.sky",top);(sky||top.firstChild).after?((sky||top.firstChild).after(cv)):top.prepend(cv)}
 const x=cv.getContext("2d");const fit=()=>{const b=top.getBoundingClientRect();cv.width=Math.round(b.width*Math.min(2,devicePixelRatio||1));cv.height=Math.round(b.height*Math.min(2,devicePixelRatio||1))};fit();
 const W=()=>cv.width,H=()=>cv.height;let shoot=null,last=0;
 const clouds=Array.from({length:5},(_,i)=>({x:Math.random(),y:.06+Math.random()*.22,s:.004+Math.random()*.006,w:.18+Math.random()*.16}));
 const sky=$("svg.sky",top);
 const frame=now=>{if(!document.body.contains(cv)){cancelAnimationFrame(raf);return}raf=requestAnimationFrame(frame);if(document.hidden||now-last<33)return;const dt=Math.min(.1,(now-last)/1000);last=now;
  x.clearRect(0,0,W(),H());const night=isNightNow();
  if(night){if(!shoot&&Math.random()<.0025)shoot={x:.15+Math.random()*.6,y:.05+Math.random()*.25,t:0};
   if(shoot){shoot.t+=dt*1.1;const L=shoot.t;x.strokeStyle=`rgba(255,255,255,${Math.max(0,1-L)})`;x.lineWidth=2;x.beginPath();const sx=(shoot.x+L*.35)*W(),sy=(shoot.y+L*.15)*H();x.moveTo(sx,sy);x.lineTo(sx-.12*W(),sy-.05*H());x.stroke();if(L>=1)shoot=null}}
  else{x.fillStyle="rgba(255,255,255,.16)";clouds.forEach(c=>{c.x-=c.s*dt;if(c.x<-c.w)c.x=1+c.w;const cx=c.x*W(),cy=c.y*H(),w=c.w*W();x.beginPath();x.ellipse(cx,cy,w,w*.26,0,0,7);x.ellipse(cx+w*.45,cy-w*.12,w*.55,w*.22,0,0,7);x.fill()})}
  tl[0]+=(tilt[0]-tl[0])*.06;tl[1]+=(tilt[1]-tl[1])*.06;if(sky)sky.style.transform=`translate(${(tl[0]*6).toFixed(1)}px,${(tl[1]*4).toFixed(1)}px)`};
 raf=requestAnimationFrame(frame);
}
window.addEventListener("deviceorientation",e=>{if(e.gamma==null)return;tilt=[Math.max(-1,Math.min(1,e.gamma/25)),Math.max(-1,Math.min(1,(e.beta-45)/25))]},{passive:true});
})();
