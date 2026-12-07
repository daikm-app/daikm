import os,time,json,jwt,requests
KID=os.environ['ASC_KEY_ID'];ISS=os.environ['ASC_ISSUER_ID'];P8=open(os.path.expanduser('~/private_keys/AuthKey_%s.p8'%KID)).read()
B='https://api.appstoreconnect.apple.com/v1';LOG=open('/tmp/asc.log','w')
def log(*a):
    s=' '.join(str(x) for x in a);print(s);LOG.write(s+'\n');LOG.flush()
def H():
    t=jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+1100,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID,'typ':'JWT'})
    return {'Authorization':'Bearer '+t,'Content-Type':'application/json'}
def req(m,p,b=None):
    r=requests.request(m,B+p,headers=H(),json=b,timeout=60)
    if r.status_code>=300: log('ERR',m,p,r.status_code,r.text[:500]);return None
    return r.json() if r.text else {}
T=json.load(open('ios/asc/testers.json'))
AID=req('GET','/apps?filter[bundleId]=com.daikm.app')['data'][0]['id']
users={u['attributes']['username'].lower():u['id'] for u in req('GET','/users?limit=200')['data']}
inv={i['attributes']['email'].lower() for i in req('GET','/userInvitations?limit=200')['data']}
log('users',list(users),'pending',list(inv))
# internal group
gs=req('GET',f'/apps/{AID}/betaGroups?limit=50')['data']
g=[x for x in gs if x['attributes']['name']=='Testers']
if g: GID=g[0]['id']
else:
    r=req('POST','/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Testers','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})
    GID=r['data']['id'] if r else None
log('group',GID)
for t in T:
    e=t['email'].lower()
    if e in users:
        r=req('POST','/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':t['email'],'firstName':t['first'],'lastName':t['last']},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':GID}]}}}})
        log('TESTER ADDED' if r else 'tester add failed',e)
    elif e in inv: log('INVITE PENDING (not yet accepted)',e)
    else:
        r=req('POST','/userInvitations',{'data':{'type':'userInvitations','attributes':{'email':t['email'],'firstName':t['first'],'lastName':t['last'],'roles':['DEVELOPER'],'allAppsVisible':True,'provisioningAllowed':False}}})
        log('INVITED' if r else 'invite failed',e)
log('DONE')
