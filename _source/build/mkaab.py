import zipfile,sys
src,dst,idx=sys.argv[1:4]
newidx=open(idx,'rb').read()
zi=zipfile.ZipFile(src)
zo=zipfile.ZipFile(dst,'w')
for it in zi.infolist():
    n=it.filename
    if n.startswith('META-INF/') and (n.endswith('.SF') or n.endswith('.RSA') or n.endswith('.MF') or n.endswith('.DSA') or n.endswith('.EC')):continue
    d=zi.read(n)
    if n=='base/assets/index.html':d=newidx
    if n=='base/manifest/AndroidManifest.xml':
        a=b'versionCode\x1a\x0255"\x02\x08\x02(\x9b\x84\x84\x082\x04:\x020\x37'
        assert d.count(a)==1,'vc'
        d=d.replace(a,a[:-1].replace(b'\x0255',b'\x0256')+b'\x38')
        assert d.count(b'\x062.17.2')==1
        d=d.replace(b'\x062.17.2',b'\x062.18.0')
    ni=zipfile.ZipInfo(n,date_time=it.date_time);ni.compress_type=it.compress_type;ni.external_attr=it.external_attr
    zo.writestr(ni,d)
zo.close();print('ok')
