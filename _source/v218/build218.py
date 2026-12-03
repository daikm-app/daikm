#!/usr/bin/env python3
# Builds the 2.18.0 index.html from the recovered 2.17.2 file + v218 parts.
import sys, re
SRC='/home/claude/rec/work/index.orig.html'
OUT='/home/claude/rec/work/index.html'
D='/home/claude/rec/v218/'
s=open(SRC,encoding='utf8').read()

def rep(old,new,count=1):
    global s
    n=s.count(old)
    if n!=count:
        sys.exit(f'PATCH FAIL ({n} found, {count} expected): {old[:80]}')
    s=s.replace(old,new)

# version
rep('const PK=["fajr"','function hiK(pt,nx){try{const c=cityNow(),h=c.getUTCHours()+c.getUTCMinutes()/60;if(h>=pt[0]&&h<pt[1])return "sunrise"}catch(_){}return nx?nx.k:""}\nconst PK=["fajr"')
rep("const APP_VER='2.17.2'","const APP_VER='2.18.0'")
# sunrise highlight (home strip + prayer page)
rep('${nx&&nx.k===PK[i]?"on":""}','${hiK(pt,nx)===PK[i]?"on":""}')
rep('${nx&&nx.k===k?"next":""}','${hiK(pt,nx)===k?"next":""}')
# reminder strip: no daily cap; every 5 min (often 3); first 20 s after opening / returning
rep('const c=st.rmdC||{};const max=freq()===2?6:3;if(c.d===today()&&c.n>=max)return false;\n','')
rep('(freq()===2?10:25)*60000','(freq()===2?3:5)*60000')
rep('setTimeout(show,4000);setInterval(show,60000);','setTimeout(show,20000);setInterval(show,30000);')
rep('document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(show,3000)});',
    'document.addEventListener("visibilitychange",()=>{if(!document.hidden){window._rmdLast=0;clearTimeout(window._rmdT);window._rmdT=setTimeout(show,20000)}});')
# night card: words next to the icons
rep(""">🧾</button>""",""">🧾 ${S("nbMh")}</button>""")
rep("""data-go='{"n":"section","sec":"azkar"}'>🤲</button>""","""data-go='{"n":"section","sec":"azkar"}'>🤲 ${S("nbAz")}</button>""")
# Kurdish wording: «تەحیات» instead of «تەشەهود»
s=s.replace('تەشەهوود','تەحیات').replace('تەشەهود','تەحیات')

parts=[open(D+f,encoding='utf8').read() for f in ('tr218.js','data218.js','v218.js')]
inject='<script>\n'+'\n'.join(parts)+'\n</script>\n'
rep('</script>\n</body></html>','</script>\n'+inject+'</body></html>')
open(OUT,'w',encoding='utf8').write(s)
print('built',len(s))
