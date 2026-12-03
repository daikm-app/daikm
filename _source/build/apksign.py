#!/usr/bin/env python3
"""Rebuild an APK zip with 4-byte alignment and add an APK Signature Scheme v2 block.
usage: apksign.py in.apk out.apk key.p12 password"""
import sys, zipfile, struct, hashlib
from cryptography.hazmat.primitives.serialization import pkcs12, Encoding, PublicFormat
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes

src, dst, p12, pw = sys.argv[1:5]

# 1) aligned rewrite
tmp = dst + '.aligned'
zi = zipfile.ZipFile(src)
zo = zipfile.ZipFile(tmp, 'w')
for it in zi.infolist():
    d = zi.read(it.filename)
    ni = zipfile.ZipInfo(it.filename, date_time=it.date_time)
    ni.compress_type = it.compress_type
    ni.external_attr = it.external_attr
    if it.compress_type == zipfile.ZIP_STORED:
        off = zo.fp.tell()
        hdr = 30 + len(it.filename.encode('utf-8'))
        align = 4096 if it.filename.endswith('.so') else 4
        pad = (align - (off + hdr + 4) % align) % align  # 4 bytes for the extra header itself
        ni.extra = struct.pack('<HH', 0xd935, pad) + b'\0' * pad
    zo.writestr(ni, d)
zo.close()

data = open(tmp, 'rb').read()
# locate EOCD
eocd = data.rfind(b'PK\x05\x06')
cd_off = struct.unpack('<I', data[eocd + 16:eocd + 20])[0]
cd_size = struct.unpack('<I', data[eocd + 12:eocd + 16])[0]
entries, cd, eo = data[:cd_off], data[cd_off:cd_off + cd_size], data[eocd:]

def chunks(b):
    for i in range(0, len(b), 1 << 20):
        yield b[i:i + (1 << 20)]

def top_digest():
    ds = []
    for sec in (entries, cd, eo):
        for c in chunks(sec):
            ds.append(hashlib.sha256(b'\xa5' + struct.pack('<I', len(c)) + c).digest())
    return hashlib.sha256(b'\x5a' + struct.pack('<I', len(ds)) + b''.join(ds)).digest()

lp = lambda b: struct.pack('<I', len(b)) + b
key, cert, _ = pkcs12.load_key_and_certificates(open(p12, 'rb').read(), pw.encode())
cert_der = cert.public_bytes(Encoding.DER)
pub_der = key.public_key().public_bytes(Encoding.DER, PublicFormat.SubjectPublicKeyInfo)
ALG = 0x0103
dig = top_digest()
signed_data = lp(lp(struct.pack('<I', ALG) + lp(dig))) + lp(lp(cert_der)) + lp(b'')
sig = key.sign(signed_data, padding.PKCS1v15(), hashes.SHA256())
signer = lp(signed_data) + lp(lp(struct.pack('<I', ALG) + lp(sig))) + lp(pub_der)
v2 = lp(lp(signer))
pair = struct.pack('<Q', 4 + len(v2)) + struct.pack('<I', 0x7109871a) + v2
size = len(pair) + 8 + 16
block = struct.pack('<Q', size) + pair + struct.pack('<Q', size) + b'APK Sig Block 42'
new_cd_off = len(entries) + len(block)
eo2 = eo[:16] + struct.pack('<I', new_cd_off) + eo[20:]
open(dst, 'wb').write(entries + block + cd + eo2)
import os; os.remove(tmp)
print('signed', dst, len(entries + block + cd + eo2))
