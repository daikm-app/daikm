#!/usr/bin/env python3
import sys
SRC='/home/claude/rec/work/index.218.html'
OUT='/home/claude/rec/work/index.html'
D='/home/claude/rec/v219/'
s=open(SRC,encoding='utf8').read()
def rep(old,new,count=1):
    global s
    n=s.count(old)
    if n!=count: sys.exit(f'PATCH FAIL ({n} found, {count} expected): {old[:90]}')
    s=s.replace(old,new)
rep("const APP_VER='2.18.0'","const APP_VER='2.19.1'")
# first run: language of the phone
rep('let _saved={};try{_saved=JSON.parse(localStorage.getItem("daikm")||"{}")||{};Object.assign(st,_saved)}catch(e){}',
 'let _saved={};try{_saved=JSON.parse(localStorage.getItem("daikm")||"{}")||{};Object.assign(st,_saved)}catch(e){}\n'
 'if(!Object.keys(_saved).length){try{const M={ckb:"ku",ku:"ku",kmr:"bad",ar:"ar",ur:"ar",en:"en",id:"id",ms:"id",bn:"bn",tr:"tr",fa:"fa",fr:"fr",zh:"zh",ha:"ha",es:"es",de:"de",hi:"hi",pt:"pt",so:"so",uz:"uz",yo:"yo",ta:"ta",bs:"bs",hr:"bs",sr:"bs",sq:"sq"};let g=null;for(const x of (navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""])){const b=String(x).toLowerCase().split(/[-_]/)[0];if(M[b]){g=M[b];break}}st.lang=g||"en";st.langAuto=1}catch(_){}}')
# queue finished -> continue a multi-part dhikr
rep('if(Q.i<Q.list.length)playCur();else stopAudio()});','if(Q.i<Q.list.length)playCur();else{const od=Q.onDone;stopAudio();if(od)od()}});')
# whole-surah file for listening; fall back to verse files if it fails
rep('Q.full=RR[5]?it.s:0;','Q.full=(RR[5]||(Q.lq&&!alt&&window.fullUrl&&window.fullUrl(Q.force,it.s)))?it.s:0;')
rep('audio.addEventListener("error",()=>{if(!Q.playing)return;','audio.addEventListener("error",()=>{if(!Q.playing)return;if(Q.lq){Q.lq=false;Q.full=0;playCur();return}')
# player bar label: ":" instead of "·" before the verse number
rep('${it?` · ${N(it.a)}`:""}','${it&&!(Q.full||Q.lq)?`: ${N(it.a)}`:""}')
# family quiz: Kurdish-word questions only in Kurdish
i=s.find('function fqGen(');j=s.find('\n}',i)
blk=s[i:j]
if 'KID_KU.' not in blk: sys.exit('fqGen KID_KU not found')
s=s[:i]+blk.replace('KID_KU.','(KUL()?KID_KU:[]).')+s[j:]
parts=[open(D+f,encoding='utf8').read() for f in ('tr219.js','aud.js','qidx.js','kas_add.js','v219.js','v219b.js','v219c.js')]
inject='<script>\n'+'\n'.join(parts)+'\n</script>\n'
rep('</body></html>',inject+'</body></html>')
open(OUT,'w',encoding='utf8').write(s)
print('built',len(s))
