"""AAB: add raw resource adhan_<key> (copy of adhan_dosari entry) to base/resources.pb.  pbraw.py in.aab out.aab key mp3"""
import zipfile,sys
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
src,dst,key,mp3=sys.argv[1:5]
assert len(key)==len('dosari')
def fixpb(d):
    top=parse(d);added=None
    for P in top:
        if P[0]!=2:continue
        pk=parse(P[2])
        for T in pk:
            if T[0]!=3:continue
            ty=parse(T[2])
            if not any(f==2 and v==b'raw' for f,t,v in ty):continue
            ents=[x for x in ty if x[0]==3];ids=[]
            src_e=None
            for e in ents:
                ef=parse(e[2]);nm=[v for f,t,v in ef if f==2][0]
                eid=[parse(v) for f,t,v in ef if f==1];ids.append(eid[0][0][2] if eid and eid[0] else 0)
                if nm==b'adhan_dosari':src_e=e[2]
                assert nm!=b'adhan_'+key.encode()
            nb=src_e.replace(b'dosari',key.encode())
            ef=parse(nb);new_id=max(ids)+1
            for x in ef:
                if x[0]==1:x[2]=ser([[1,0,new_id]])
            ty.append([3,2,ser(ef)]);T[2]=ser(ty);added=new_id
        P[2]=ser(pk)
    assert added is not None
    return ser(top),added
zi=zipfile.ZipFile(src);zo=zipfile.ZipFile(dst,'w')
for it in zi.infolist():
    d=zi.read(it.filename)
    if it.filename=='base/resources.pb':d,nid=fixpb(d);print('pb: added adhan_%s id'%key,nid)
    ni=zipfile.ZipInfo(it.filename,date_time=it.date_time);ni.compress_type=it.compress_type;ni.external_attr=it.external_attr
    zo.writestr(ni,d)
ni=zipfile.ZipInfo('base/res/raw/adhan_%s.mp3'%key,date_time=(1981,1,1,1,1,2));ni.compress_type=zipfile.ZIP_STORED
zo.writestr(ni,open(mp3,'rb').read());zo.close()
