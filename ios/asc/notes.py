import os,time,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=open(os.path.expanduser('~/private_keys/AuthKey_%s.p8'%KID)).read()
B='https://api.appstoreconnect.apple.com/v1';LOG=open('/tmp/asc.log','w')
def log(*a):
    s=' '.join(str(x) for x in a);print(s);LOG.write(s+'\n');LOG.flush()
def H():
    t=jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
    return {'Authorization':'Bearer '+t,'Content-Type':'application/json'}
def req(m,p,b=None):
    r=requests.request(m,B+p,headers=H(),json=b,timeout=60)
    if r.status_code>=300: log('ERR',m,p,r.status_code,r.text[:600]);return None
    return r.json() if r.text else {}
AID=req('GET','/apps?filter[bundleId]=com.daikm.app')['data'][0]['id']
vs=req('GET',f'/apps/{AID}/appStoreVersions?filter[platform]=IOS')['data']
for v in vs: log('version',v['attributes']['versionString'],v['attributes']['appStoreState'])
VID=vs[0]['id']
cur=req('GET',f'/appStoreVersions/{VID}/appStoreReviewDetail')
notes=open('ios/asc/notes.txt').read().strip()
if cur and cur.get('data'):
    rid=cur['data']['id'];r=req('PATCH',f'/appStoreReviewDetails/{rid}',{'data':{'type':'appStoreReviewDetails','id':rid,'attributes':{'notes':notes}}});log('NOTES UPDATED' if r else 'notes failed')
log('DONE')
