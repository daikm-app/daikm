"""Replace strings in a binary AndroidManifest.xml string pool (rebuilds the pool).  axml_str.py in out old=new ..."""
import struct,sys
src,dst=sys.argv[1:3];reps=dict(a.split('=',1) for a in sys.argv[3:])
d=bytearray(open(src,'rb').read())
assert struct.unpack('<H',d[0:2])[0]==3
p=8;t,hs,sz,cnt,stc,fl,ss,sts=struct.unpack('<HHIIIIII',d[p:p+28]);assert t==1 and stc==0
utf8=bool(fl&0x100);offs=struct.unpack('<%dI'%cnt,d[p+28:p+28+4*cnt]);base=p+ss
def rd(o):
    q=base+o
    if utf8:
        n=d[q];q+=1
        if n&0x80:q+=1
        m=d[q];q+=1
        if m&0x80:m=((m&0x7f)<<8)|d[q];q+=1
        return d[q:q+m].decode('utf8')
    n=struct.unpack('<H',d[q:q+2])[0];q+=2
    if n&0x8000:n=((n&0x7fff)<<16)|struct.unpack('<H',d[q:q+2])[0];q+=2
    return d[q:q+2*n].decode('utf-16le')
S=[rd(o) for o in offs];done=0
for i,s in enumerate(S):
    if s in reps:S[i]=reps[s];done+=1
def enc(s):
    if utf8:
        b=s.encode('utf8');L=len(s);out=bytes([L]) if L<128 else bytes([0x80|(L>>8),L&0xff])
        out+=bytes([len(b)]) if len(b)<128 else bytes([0x80|(len(b)>>8),len(b)&0xff]);return out+b+b'\0'
    b=s.encode('utf-16le');n=len(b)//2;return struct.pack('<H',n)+b+b'\0\0'
data=b'';no=[]
for s in S:no.append(len(data));data+=enc(s)
while len(data)%4:data+=b'\0'
pool=struct.pack('<HHIIIIII',1,28,0,cnt,0,fl,28+4*cnt,0)+b''.join(struct.pack('<I',x) for x in no)+data
pool=bytearray(pool);pool[4:8]=struct.pack('<I',len(pool))
out=d[:8]+pool+d[p+sz:];out[4:8]=struct.pack('<I',len(out))
open(dst,'wb').write(out);print('replaced',done,'strings; utf8' if utf8 else 'utf16')
