import zipfile,sys
src,dst=sys.argv[1:3]
NAMES=[("ku","دایکم"),("ckb","دایکم"),("fa","دایکم"),("ar","دايكم")]
def rv(b,i):
  r=0;s=0
  while True:
    c=b[i];i+=1;r|=(c&0x7f)<<s;s+=7
    if c<128:return r,i
def wv(n):
  o=bytearray()
  while True:
    c=n&0x7f;n>>=7
    if n:o.append(c|0x80)
    else:o.append(c);return bytes(o)
def parse(b):
  i=0;out=[]
  while i<len(b):
    k,i=rv(b,i);f,t=k>>3,k&7
    if t==0:v,i=rv(b,i)
    elif t==2:l,i=rv(b,i);v=bytes(b[i:i+l]);i+=l
    elif t==5:v=b[i:i+4];i+=4
    elif t==1:v=b[i:i+8];i+=8
    out.append([f,t,v])
  return out
def ser(lst):
  o=bytearray()
  for f,t,v in lst:
    o+=wv(f<<3|t)
    if t==0:o+=wv(v)
    elif t==2:o+=wv(len(v))+v
    else:o+=v
  return bytes(o)
def L(f,b):return wv(f<<3|2)+wv(len(b))+b
def cv(loc,name):
  s=L(1,name.encode())          # String.value
  item=L(2,s)                   # Item.str
  val=L(4,item)                 # Value.item
  cfg=L(3,loc.encode())         # Configuration.locale
  return L(1,cfg)+L(2,val)      # ConfigValue
zi=zipfile.ZipFile(src);zo=zipfile.ZipFile(dst,'w');done=0
for it in zi.infolist():
  d=zi.read(it.filename)
  if it.filename=='base/resources.pb':
    top=parse(d)
    for P in top:
      if P[0]!=2:continue
      pk=parse(P[2])
      for T in pk:
        if T[0]!=3:continue
        ty=parse(T[2])
        if [x[2] for x in ty if x[0]==2]!=[b'string']:continue
        for E in ty:
          if E[0]!=3:continue
          e=parse(E[2])
          if [x[2] for x in e if x[0]==2]==[b'app_name']:
            for loc,nm in NAMES:e.append([6,2,cv(loc,nm)])
            E[2]=ser(e);done+=1
        T[2]=ser(ty)
      P[2]=ser(pk)
    d=ser(top)
  ni=zipfile.ZipInfo(it.filename,date_time=it.date_time);ni.compress_type=it.compress_type;ni.external_attr=it.external_attr
  zo.writestr(ni,d)
zo.close();print('app_name patched',done)
