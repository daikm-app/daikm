#!/usr/bin/env python3
"""Daikm 2.21 — base 2.18 source + v219 parts + v220 parts.  python3 build220.py [out]"""
import sys,re,base64
SRC='/home/claude/rec/work/index.218.html'
OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/rec/work/index221.html'
D9='/home/claude/rec/v219/';D0='/home/claude/rec/v220/';D1='/home/claude/rec/v221/'
s=open(SRC,encoding='utf8').read()
def rep(old,new,count=1):
    global s
    n=s.count(old)
    if n!=count: sys.exit(f'PATCH FAIL ({n} found, {count} expected): {old[:90]}')
    s=s.replace(old,new)
rep("const APP_VER='2.18.0'","const APP_VER='2.21.0'")
# ---- 2.19 source patches (same as build219) ----
rep('let _saved={};try{_saved=JSON.parse(localStorage.getItem("daikm")||"{}")||{};Object.assign(st,_saved)}catch(e){}',
 'let _saved={};try{_saved=JSON.parse(localStorage.getItem("daikm")||"{}")||{};Object.assign(st,_saved)}catch(e){}\n'
 'if(!Object.keys(_saved).length){try{const M={ckb:"ku",ku:"ku",kmr:"bad",ar:"ar",ur:"ar",en:"en",id:"id",ms:"id",bn:"bn",tr:"tr",fa:"fa",fr:"fr",zh:"zh",ha:"ha",es:"es",de:"de",hi:"hi",pt:"pt",so:"so",uz:"uz",yo:"yo",ta:"ta",bs:"bs",hr:"bs",sr:"bs",sq:"sq"};let g=null;for(const x of (navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""])){const b=String(x).toLowerCase().split(/[-_]/)[0];if(M[b]){g=M[b];break}}st.lang=g||"en";st.langAuto=1}catch(_){}}')
rep('if(Q.i<Q.list.length)playCur();else stopAudio()});','if(Q.i<Q.list.length)playCur();else{const od=Q.onDone;stopAudio();if(od)od()}});')
rep('Q.full=RR[5]?it.s:0;','Q.full=(RR[5]||(Q.lq&&!alt&&window.fullUrl&&window.fullUrl(Q.force,it.s)))?it.s:0;')
rep('audio.addEventListener("error",()=>{if(!Q.playing)return;','audio.addEventListener("error",()=>{if(!Q.playing)return;if(Q.lq){Q.lq=false;Q.full=0;playCur();return}')
rep('${it?` · ${N(it.a)}`:""}','${it&&!(Q.full||Q.lq)?`: ${N(it.a)}`:""}')
i=s.find('function fqGen(');j=s.find('\n}',i);blk=s[i:j]
if 'KID_KU.' not in blk: sys.exit('fqGen KID_KU not found')
s=s[:i]+blk.replace('KID_KU.','(KUL()?KID_KU:[]).')+s[j:]
# ---- 2.20: iPhone app bridge (WKWebView, handler "noor") ----
old_ios='''/* ===== iOS (WKWebView) bridge ===== */
(function(){try{const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.noor;if(!h)return;
  const post=o=>{try{h.postMessage(o)}catch(e){}};
  window.NoorTTS={speak:(t,l)=>post({a:"speak",t:String(t),l:String(l||"ar")}),stop:()=>post({a:"stop"})};
  window.NoorCompass={start:()=>post({a:"compassStart"}),stop:()=>post({a:"compassStop"})};
  window.NoorGeo={get:()=>post({a:"geo"})};
}catch(e){}})();'''
new_ios=open(D0+'iosbridge.js',encoding='utf8').read().strip()
rep(old_ios,new_ios)
# ---- 2.20: the app photo in good quality ----
m=re.search(r"const LOGO='data:image/jpeg;base64,[A-Za-z0-9+/=]+';",s)
if not m: sys.exit('LOGO not found')
s=s[:m.start()]+"const LOGO='data:image/jpeg;base64,"+base64.b64encode(open(D0+'logo384.jpg','rb').read()).decode()+"';"+s[m.end():]
# ---- 2.20: iPhone home-screen icon + web app manifest (web version) ----
rep('<title>Daikm</title>','<title>دایکم · Daikm</title>\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="دایکم">\n<meta name="theme-color" content="#0e4a52">')
# ---- 2.21: Hezha Nawroz full surahs hosted with the app (59), YouTube for the rest ----
rep('"الشيخ هيژا نوروز الكردي",[],null,null,"yt"]','"الشيخ هيژا نوروز الكردي",[],null,s=>`https://daikm-app.github.io/daikm/hezha/${pad(s)}.mp3`,"yt"]')
rep('if(R[6])return null;','if(R[6]&&!(R[6]==="yt"&&window.HZ_HAS&&HZ_HAS(s)))return null;')
rep('if(R0[6]==="yt"){stopAudio();openUrl(HEZHA_YT_S(it.s));return}','if(R0[6]==="yt"&&!(window.HZ_HAS&&HZ_HAS(it.s))){stopAudio();try{hzSoon(it.s)}catch(_){toast(S("hzSoon"))}return}')
rep('<button class="hbtn" data-go=\'{"n":"search"}\' aria-label="${S("gsearch")}">${ic("search")}</button>','')
# ---- C22 (11 Dec): the three Quls play al-Ikhlas, al-Falaq AND al-Nas (was only al-Ikhlas) ----
REPALL=[('au:[112,1,4]','au:[112,1,4,113,1,5,114,1,6]'),
 ('for(let a=it.au[1];a<=it.au[2];a++)l.push({s:it.au[0],a})','auList(it.au).forEach(([s,a])=>l.push({s,a}))'),
 ('const[s,a,b]=it.au;const l=[];for(let i=a;i<=b;i++)l.push([s,i]);return [{q:l}]','const l=auList(it.au);return [{q:l}]'),
 ('${N(route.i+1)}/${N(sec.items.length)}</p>`;','${(()=>{const G=grpIdx(sec,route.i);return N(G.indexOf(route.i)+1)+"/"+N(G.length)})()}</p>`;'),
 ('  const pv=route.i>0,nx=route.i<sec.items.length-1;\n  h+=`<div class="pager">${pv?`<button class="btn ghost" data-rep=\'${JSON.stringify({n:"entry",sec:sec.id,i:route.i-1})}\'>${S("prev")}</button>`:"<span></span>"}${nx?`<button class="btn" data-rep=\'${JSON.stringify({n:"entry",sec:sec.id,i:route.i+1})}\'>${S("next")}</button>`:"<span></span>"}</div>`;','  const G=grpIdx(sec,route.i),gp=G.indexOf(route.i),pI=gp>0?G[gp-1]:null,nI=gp<G.length-1?G[gp+1]:null;\n  h+=`<div class="pager">${pI!=null?`<button class="btn ghost" data-rep=\'${JSON.stringify({n:"entry",sec:sec.id,i:pI})}\'>${S("prev")}</button>`:"<span></span>"}${nI!=null?`<button class="btn" data-rep=\'${JSON.stringify({n:"entry",sec:sec.id,i:nI})}\'>${S("next")}</button>`:(it.g&&G.length>1?`<button class="btn gold" data-go=\'${JSON.stringify({n:"section",sec:sec.id})}\'>✓ ${S("grpDone")}</button>`:"<span></span>")}</div>`;'),
 ('const sep=window.MLS&&MLS.has(s+":"+a),mk=sep?end>ws.length:end>=ws.length;','const sep=window.MLS&&MLS.has(s+":"+a),mk=sep?w>ws.length:end>=ws.length;'),
 ('if(it.au){const[s,a,b]=it.au;const l=[];for(let i=a;i<=b;i++)l.push([s,i]);p=[{q:l}]}','if(it.au){const l=auList(it.au);p=Array.from({length:Math.min(3,it.n||1)},()=>({q:l}))}')]
# ---- parts ----
parts=[open(D9+f,encoding='utf8').read() for f in ('tr219.js','aud.js','qidx.js','kas_add.js','v219.js','v219b.js','v219c.js')]
parts+=[open(D0+f,encoding='utf8').read() for f in ('names2.js','tr220.js','names3.js','poses.js','v220.js')]
import glob,os
parts+=[open(f,encoding='utf8').read() for f in sorted(glob.glob(D1+'p*.js'))]
inject='<script>\n'+'\n'.join(parts)+'\n</script>\n'
rep('</body></html>',inject+'</body></html>')
for a,b in REPALL:
    n=s.count(a)
    if n<1: sys.exit('PATCH FAIL C22: '+a[:60])
    s=s.replace(a,b);print('C22',n,a[:40])
# ---- 2.20: the name of Allah — shadda + small alif (not fatha) outside the mushaf text ----
n0=s.count('اللَّه')+s.count('لِلَّهِ')
s=s.replace('اللَّه','اللّٰه').replace('لِلَّهِ','لِلّٰهِ').replace('لِلَّهُ','لِلّٰهُ')
print('Allah forms normalised:',n0)
open(OUT,'w',encoding='utf8').write(s)
print('built',len(s),'->',OUT)
