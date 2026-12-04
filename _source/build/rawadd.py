"""add res/raw/adhan_<key>.mp3 as a new raw resource to resources.arsc (APK).  rawadd.py in.arsc out.arsc key"""
import struct,sys
exec(open('/home/claude/rel/arscname.py').read().split('def pack(')[0])
src,dst,key=sys.argv[1:4]
NAME='adhan_'+key;PATH='res/raw/%s.mp3'%NAME
d=bytearray(open(src,'rb').read())
th,ths,tsz,pc=struct.unpack('<HHII',d[:12])
gs,gsz,gfl=readpool(d,ths)
assert PATH not in gs
gpool=buildpool(gs+[PATH],gfl);sidx=len(gs)
pkg=bytearray(d[ths+gsz:]);ph,phs,psz=struct.unpack('<HHI',pkg[:8])
typeStrOff,lastType,keyStrOff,lastKey=struct.unpack('<IIII',pkg[268:284])
tn,tsz2,_=readpool(pkg,typeStrOff);kn,ksz,kfl=readpool(pkg,keyStrOff)
assert keyStrOff==typeStrOff+tsz2 and phs==typeStrOff
kidx=len(kn);kpool=buildpool(kn+[NAME],kfl)
rid=tn.index('raw')+1
out=bytearray(pkg[:keyStrOff])+kpool
struct.pack_into('<I',out,280,len(kn)+1) if lastKey==len(kn) else None
q=keyStrOff+ksz;newidx=None
while q<psz:
    t,hs,sz=struct.unpack('<HHI',pkg[q:q+8]);ch=bytearray(pkg[q:q+sz])
    if t==0x0202 and ch[8]==rid:
        ec=struct.unpack('<I',ch[12:16])[0];newidx=ec
        ch[12:16]=struct.pack('<I',ec+1);ch+=struct.pack('<I',0);ch[4:8]=struct.pack('<I',len(ch))
    elif t==0x0201 and ch[8]==rid:
        assert ch[9]==0,'sparse/offset16 type not handled'
        ec,es=struct.unpack('<II',ch[12:20])
        offs=list(struct.unpack('<%dI'%ec,ch[hs:hs+4*ec]));ent=bytes(ch[es:])
        offs.append(len(ent));ent+=struct.pack('<HHI',8,0,kidx)+struct.pack('<HBBI',8,0,0x03,sidx)
        es2=hs+4*(ec+1);ch=bytearray(ch[:hs])+b''.join(struct.pack('<I',x) for x in offs)+ent
        ch[12:16]=struct.pack('<I',ec+1);ch[16:20]=struct.pack('<I',es2);ch[4:8]=struct.pack('<I',len(ch))
    out+=ch;q+=sz
assert newidx is not None
out[4:8]=struct.pack('<I',len(out))
res=bytearray(struct.pack('<HHII',th,ths,0,pc))+gpool+out;res[4:8]=struct.pack('<I',len(res))
open(dst,'wb').write(res);print('arsc: added',NAME,'index',newidx,'id 0x%02x%02x%04x'%(0x7f,rid,newidx))
