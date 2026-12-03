/* ===================== Daikm 2.19.1 — clear letters for children ===================== */
(function(){
/* tracing + letter cards: a clear rounded font with round dots, solid outline (no dashes) */
document.head.insertAdjacentHTML("beforeend",`<style>
.trGhost{font-family:"IBM Plex Sans Arabic","Vazirmatn","Noto Sans Arabic",system-ui,sans-serif!important;font-weight:700!important}
.trGhost svg text{font-family:"IBM Plex Sans Arabic","Vazirmatn","Noto Sans Arabic",system-ui,sans-serif!important;font-weight:700!important;fill:#f6dc9a!important;stroke:#6b4a12!important;stroke-width:1.1px!important;stroke-dasharray:none!important;paint-order:stroke}
:root[data-theme="dark"] .trGhost svg text{fill:#5a4a24!important;stroke:#f2c96a!important}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .trGhost svg text{fill:#5a4a24!important;stroke:#f2c96a!important}}
.kidCard .kl,.kidBig .kidL,.kidL,.kidCard .kw,.kidBig .kidW{font-family:"IBM Plex Sans Arabic","Vazirmatn","Noto Sans Arabic",system-ui,sans-serif!important;font-weight:700!important}
.kidCard .kl{font-size:44px!important;line-height:1.25!important}
.kidBig .kidL{line-height:1.2!important}
</style>`);
/* fit each letter inside the box with a safe margin, measured with the same font and weight */
const FAM='"IBM Plex Sans Arabic","Vazirmatn","Noto Sans Arabic",system-ui,sans-serif';
trFit=function(){const g=$(".trGhost");if(!g)return;const ch=(g.dataset.ch||g.textContent).trim();g.dataset.ch=ch;
 g.innerHTML=`<svg viewBox="0 0 100 100" style="width:100%;height:100%;overflow:hidden" aria-hidden="true"><text x="0" y="0" font-size="100" text-anchor="start" style="direction:ltr;unicode-bidi:plaintext">${esc(ch)}</text></svg>`;
 const sv=g.querySelector("svg"),tx=sv.querySelector("text");
 const fit=()=>{try{let x0,x1,y0,y1;try{const bb=tx.getBBox();if(bb.width>0){x0=bb.x;x1=bb.x+bb.width;y0=bb.y;y1=bb.y+bb.height}}catch(_){}
  const cx=document.createElement("canvas").getContext("2d");cx.font="700 100px "+FAM;const m=cx.measureText(ch);
  const ix0=-m.actualBoundingBoxLeft,ix1=m.actualBoundingBoxRight,iy0=-m.actualBoundingBoxAscent,iy1=m.actualBoundingBoxDescent;
  if(ix1-ix0>0&&iy1-iy0>0){x0=ix0;x1=ix1;y0=iy0;y1=iy1}
  if(x0==null)return;const w=x1-x0,h=y1-y0;const s=Math.max(w,h,60)*1.32;sv.setAttribute("viewBox",`${(x0+x1)/2-s/2} ${(y0+y1)/2-s/2} ${s} ${s}`)}catch(_){}};
 fit();if(document.fonts&&document.fonts.load)document.fonts.load("700 100px "+FAM,ch).then(fit).catch(()=>{});setTimeout(fit,350);setTimeout(fit,1200)};
})();
