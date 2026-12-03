import struct,sys
NAMES=[("ku","دایکم"),("ckb","دایکم"),("fa","دایکم"),("ar","دايكم")]
def u8len(n):
    return bytes([n]) if n<0x80 else bytes([0x80|(n>>8),n&0xff])
def readpool(d,o):
    t,hs,sz,sc,stc,fl,ss,sts=struct.unpack('<HHIIIIII',d[o:o+28])
    offs=struct.unpack('<%dI'%sc,d[o+28:o+28+4*sc]);strs=[]
    for of in offs:
        p=o+ss+of
        if fl&0x100:
            n=d[p];p+=1
            if n&0x80:p+=1
            bl=d[p];p+=1
            if bl&0x80:bl=((bl&0x7f)<<8)|d[p];p+=1
            strs.append(bytes(d[p:p+bl]).decode('utf8'))
        else:
            n=struct.unpack('<H',d[p:p+2])[0];p+=2
            if n&0x8000:n=((n&0x7fff)<<16)|struct.unpack('<H',d[p:p+2])[0];p+=2
            strs.append(bytes(d[p:p+2*n]).decode('utf-16le'))
    return strs,sz,fl
def buildpool(strs,fl):
    data=bytearray();offs=[]
    for s in strs:
        offs.append(len(data));b=s.encode('utf8')
        data+=u8len(len(s))+u8len(len(b))+b+b'\x00'
    while len(data)%4:data+=b'\x00'
    hs=28;ss=hs+4*len(strs);sz=ss+len(data)
    return struct.pack('<HHIIIIII',1,hs,sz,len(strs),0,fl,ss,0)+b''.join(struct.pack('<I',x) for x in offs)+bytes(data)
def pack(lang):
    if len(lang)==2:return lang.encode()
    a,b,c=[ord(x)-97 for x in lang]
    return bytes([0x80|(c<<2)|(b>>3),((b<<5)|a)&0xff])
d=bytearray(open(sys.argv[1],'rb').read())
th,ths,tsz,pc=struct.unpack('<HHII',d[:12])
gs,gsz,gfl=readpool(d,ths);assert gfl&0x100
base=len(gs);newstr=[];idx={}
for _,nm in NAMES:
    if nm not in idx:idx[nm]=base+len(newstr);newstr.append(nm)
pool=buildpool(gs+newstr,gfl)
po=ths+gsz
pkg=bytearray(d[po:])
ph,phs,psz=struct.unpack('<HHI',pkg[:8])
typeStrOff,lastType,keyStrOff,lastKey=struct.unpack('<IIII',pkg[268:284])
tnames,_,_=readpool(pkg,typeStrOff);knames,_,_=readpool(pkg,keyStrOff)
sid=tnames.index('string')+1;kidx=knames.index('app_name')
q=phs;out=bytearray(pkg[:phs]);done=False
while q<psz:
    t,hs,sz=struct.unpack('<HHI',pkg[q:q+8]);ch=bytearray(pkg[q:q+sz])
    if t==0x0202 and ch[8]==sid:
        ec=struct.unpack('<I',ch[12:16])[0]
    if t==0x0201 and ch[8]==sid and not done and ch[20+8:20+10]==b'\x00\x00':
        ec,es=struct.unpack('<II',ch[12:20])
        offs=struct.unpack('<%dI'%ec,ch[hs:hs+4*ec])
        ent=None
        for i,of in enumerate(offs):
            if of==0xFFFFFFFF:continue
            p=es+of;esz,efl,key=struct.unpack('<HHI',ch[p:p+8])
            if key==kidx:ent=i
        assert ent is not None
        out+=ch
        for loc,nm in NAMES:
            hdr=bytearray(ch[:hs]);cfg=bytearray(64);cfg[0:4]=struct.pack('<I',64);cfg[8:10]=pack(loc)
            hdr[20:84]=cfg
            eo=[0xFFFFFFFF]*ec;eo[ent]=0
            arr=b''.join(struct.pack('<I',x) for x in eo)
            entries=struct.pack('<HHI',8,0,kidx)+struct.pack('<HBBI',8,0,0x03,idx[nm])
            es2=hs+len(arr);sz2=es2+len(entries)
            hdr[4:8]=struct.pack('<I',sz2);hdr[16:20]=struct.pack('<I',es2)
            out+=hdr+arr+entries
        done=True;q+=sz;continue
    if t==0x0202 and ch[8]==sid:
        ec=struct.unpack('<I',ch[12:16])[0]
        # mark the app_name entry as varying by locale (CONFIG_LOCALE=0x4)
        out+=ch;spec_at=len(out)-sz;q+=sz;continue
    out+=ch;q+=sz
assert done
# set locale flag on spec
# find spec of string type again in out
q=phs
while q<len(out):
    t,hs,sz=struct.unpack('<HHI',out[q:q+8])
    if t==0x0202 and out[q+8]==sid:
        p=q+hs+4*kidx_ent if False else None
        break
    q+=sz
spec_q=q
# entry index ent -> flags at spec_q+16+4*ent
fo=spec_q+16+4*ent;f=struct.unpack('<I',out[fo:fo+4])[0]|0x4;out[fo:fo+4]=struct.pack('<I',f)
out[4:8]=struct.pack('<I',len(out))
res=bytearray(struct.pack('<HHII',th,ths,0,pc))+pool+out
res[4:8]=struct.pack('<I',len(res))
open(sys.argv[2],'wb').write(res)
print('ok strings',len(gs),'->',len(gs)+len(newstr),'entry',ent,'size',len(d),'->',len(res))
