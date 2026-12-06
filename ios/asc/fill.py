import os,sys,time,json,glob,hashlib,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=open(os.path.expanduser('~/private_keys/AuthKey_%s.p8'%KID)).read()
B='https://api.appstoreconnect.apple.com/v1'
LOG=open('/tmp/asc.log','w')
def log(*a):
    s=' '.join(str(x) for x in a);print(s);LOG.write(s+'\n');LOG.flush()
def H():
    t=jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
    return {'Authorization':'Bearer '+t,'Content-Type':'application/json'}
def req(m,path,body=None,ok=True):
    r=requests.request(m,path if path.startswith('http') else B+path,headers=H(),json=body,timeout=60)
    if r.status_code>=300:
        log('ERR',m,path,r.status_code,r.text[:900])
        if ok: return None
    return r.json() if r.text else {}
T=json.load(open('ios/asc/text.json'))
app=req('GET','/apps?filter[bundleId]=com.daikm.app')['data'][0];AID=app['id'];log('app',AID)
# version
vs=req('GET',f'/apps/{AID}/appStoreVersions?filter[platform]=IOS')['data']
v=[x for x in vs if x['attributes']['appStoreState'] in('PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED','REJECTED','METADATA_REJECTED')][0];VID=v['id']
log('version',VID,v['attributes'])
req('PATCH',f'/appStoreVersions/{VID}',{'data':{'type':'appStoreVersions','id':VID,'attributes':{'versionString':'2.20.0','copyright':'© 2026 Daikm','releaseType':'AFTER_APPROVAL'}}})
# build: newest valid
for i in range(40):
    bs=req('GET',f'/builds?filter[app]={AID}&sort=-uploadedDate&limit=5')['data']
    bs=[b for b in bs if b['attributes']['processingState']=='VALID']
    if bs: break
    log('waiting build');time.sleep(30)
b=bs[0];log('build',b['attributes']['version'],b['id'])
if b['attributes'].get('usesNonExemptEncryption') is None:
    req('PATCH',f'/builds/{b["id"]}',{'data':{'type':'builds','id':b['id'],'attributes':{'usesNonExemptEncryption':False}}})
req('PATCH',f'/appStoreVersions/{VID}/relationships/build',{'data':{'type':'builds','id':b['id']}})
# version localization
locs=req('GET',f'/appStoreVersions/{VID}/appStoreVersionLocalizations')['data'];loc=[l for l in locs if l['attributes']['locale']=='en-US'][0];LID=loc['id']
req('PATCH',f'/appStoreVersionLocalizations/{LID}',{'data':{'type':'appStoreVersionLocalizations','id':LID,'attributes':{
 'description':T['desc'],'keywords':'quran,prayer times,adhan,qibla,hadith,dua,azkar,kurdish,islam,muslim,tasbih,ramadan,kids',
 'promotionalText':"Free Islamic app — no ads, no accounts. Quran, prayer times, adhkar and kids' lessons in 21 languages.",
 'supportUrl':'https://daikm-app.github.io/daikm/support.html','marketingUrl':'https://daikm-app.github.io/daikm/'}}})
# app info localization
ai=req('GET',f'/apps/{AID}/appInfos')['data'];ai=[x for x in ai if x['attributes'].get('appStoreState')!='READY_FOR_SALE'][0]
for l in req('GET',f'/appInfos/{ai["id"]}/appInfoLocalizations')['data']:
    if l['attributes']['locale']=='en-US':
        req('PATCH',f'/appInfoLocalizations/{l["id"]}',{'data':{'type':'appInfoLocalizations','id':l['id'],'attributes':{'subtitle':'Quran, Prayer Times & Hadith','privacyPolicyUrl':'https://daikm-app.github.io/daikm/privacy.html'}}})
# review detail
RD={'contactFirstName':'Najmadeen','contactLastName':'Saeed','contactPhone':'+9647701533372','contactEmail':'haminahmedmustafa@gmail.com','demoAccountRequired':False,'notes':T['notes']}
cur=req('GET',f'/appStoreVersions/{VID}/appStoreReviewDetail',ok=True)
if cur and cur.get('data'):
    rid=cur['data']['id'];req('PATCH',f'/appStoreReviewDetails/{rid}',{'data':{'type':'appStoreReviewDetails','id':rid,'attributes':RD}})
else:
    req('POST','/appStoreReviewDetails',{'data':{'type':'appStoreReviewDetails','attributes':RD,'relationships':{'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
# screenshots
def upload_set(dtype,files):
    sets=req('GET',f'/appStoreVersionLocalizations/{LID}/appScreenshotSets')['data']
    s=[x for x in sets if x['attributes']['screenshotDisplayType']==dtype]
    if s:
        SID=s[0]['id']
        for sh in req('GET',f'/appScreenshotSets/{SID}/appScreenshots')['data']: req('DELETE',f'/appScreenshots/{sh["id"]}')
    else:
        r=req('POST','/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':dtype},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':LID}}}}})
        if not r: log('SET FAIL',dtype);return
        SID=r['data']['id']
    for f in files:
        data=open(f,'rb').read()
        r=req('POST','/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':os.path.basename(f),'fileSize':len(data)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':SID}}}}})
        if not r: continue
        sid=r['data']['id']
        for op in r['data']['attributes']['uploadOperations']:
            hd={h['name']:h['value'] for h in op['requestHeaders']}
            requests.request(op['method'],op['url'],headers=hd,data=data[op['offset']:op['offset']+op['length']],timeout=120)
        req('PATCH',f'/appScreenshots/{sid}',{'data':{'type':'appScreenshots','id':sid,'attributes':{'uploaded':True,'sourceFileChecksum':hashlib.md5(data).hexdigest()}}})
        log('shot',dtype,os.path.basename(f))
upload_set('APP_IPHONE_67',sorted(glob.glob('ios/asc/shots/iphone/*.png')))
upload_set('APP_IPAD_PRO_3GEN_129',sorted(glob.glob('ios/asc/shots/ipad/*.png')))
# list display types present + try duo guesses
for g in ['APP_IPHONE_DUO','APP_IPHONE_FOLD','APP_IPHONE_FOLDABLE']:
    r=req('POST','/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':g},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':LID}}}}})
    if r:
        log('duo type',g);req('DELETE',f'/appScreenshotSets/{r["data"]["id"]}')
        upload_set(g,sorted(glob.glob('ios/asc/shots/duo/*.png')));break
time.sleep(20)
for x in req('GET',f'/appStoreVersionLocalizations/{LID}/appScreenshotSets?include=appScreenshots')['data']:
    log('SET',x['attributes']['screenshotDisplayType'])
log('DONE')
