import base64,cv2
im=cv2.imread('/home/claude/bawkm/icons/icon_1024.png');cv2.imwrite('/tmp/blogo.jpg',cv2.resize(im,(256,256),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,90])
logo='data:image/jpeg;base64,'+base64.b64encode(open('/tmp/blogo.jpg','rb').read()).decode()
D='/home/claude/bawkm2/'
js='\n'.join(open(D+f,encoding='utf8').read() for f in ('data1.js','data2.js','data3.js','din.js','i18n.js','app2.js'))
s=open(D+'shell2.html',encoding='utf8').read().replace('__LOGO__',logo).replace('__JS__',js)
open(D+'www/index.html','w',encoding='utf8').write(s);print(len(s))
