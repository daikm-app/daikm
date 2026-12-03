import zipfile,sys
NEW=open('/home/claude/rec/work/index.html','rb').read()
def copy(src,dst,fix,skipsig=True):
    zi=zipfile.ZipFile(src);zo=zipfile.ZipFile(dst,'w')
    for it in zi.infolist():
        n=it.filename
        if skipsig and n.startswith('META-INF/') and n.rsplit('.',1)[-1] in('SF','RSA','MF','DSA','EC'):continue
        d=fix(n,zi.read(n))
        ni=zipfile.ZipInfo(n,date_time=it.date_time);ni.compress_type=it.compress_type;ni.external_attr=it.external_attr
        zo.writestr(ni,d)
    zo.close()
def faab(n,d):
    if n=='base/assets/index.html':return NEW
    if n=='base/manifest/AndroidManifest.xml':
        a=b'versionCode\x1a\x0256"\x02\x08\x02(\x9b\x84\x84\x082\x04:\x0208'
        assert d.count(a)==1;d=d.replace(a,a.replace(b'\x0256',b'\x0258')[:-1]+b':')
        assert d.count(b'\x062.18.0')==1;d=d.replace(b'\x062.18.0',b'\x062.19.1')
    return d
def fapk(n,d):
    if n=='assets/index.html':return NEW
    if n=='resources.arsc':return open('/tmp/res2.arsc','rb').read()
    if n=='AndroidManifest.xml':
        a=b'\x08\x00\x00\x10\x38\x00\x00\x00';assert d.count(a)==1;d=d.replace(a,b'\x08\x00\x00\x10\x3a\x00\x00\x00')
        u='2.18.0'.encode('utf-16le');assert d.count(u)==1;d=d.replace(u,'2.19.1'.encode('utf-16le'))
    return d
copy('Daikm-2.18.0-56.aab','unsigned2191.aab',faab)
copy('apk_unsigned.apk','apk_unsigned2191.apk',fapk,False)
print('ok')
