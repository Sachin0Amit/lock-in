#!/usr/bin/env python3
"""ncert_fetch_chunked.py — chunked Range-request fetch for flaky large NCERT
PDFs. Usage: python3 ncert_fetch_chunked.py <code> <out.pdf>"""
import ssl
import sys
import time
import urllib.request

code, out = sys.argv[1], sys.argv[2]

certs = open('/tmp/pf8-refs/chain.pem').read().split('-----END CERTIFICATE-----')
certs = [c + '-----END CERTIFICATE-----' for c in certs if 'BEGIN CERT' in c]
inter = certs[1] if len(certs) > 1 else certs[0]
ctx = ssl.create_default_context()
ctx.load_verify_locations(cadata=inter)
ctx.verify_flags |= ssl.VERIFY_X509_PARTIAL_CHAIN

url = f'https://ncert.nic.in/textbook/pdf/{code}.pdf'


def head_size():
    req = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60, context=ctx) as r:
        return int(r.headers['Content-Length'])


def get_range(a, b):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Range': f'bytes={a}-{b}'})
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=120, context=ctx) as r:
                return r.read()
        except Exception as e:
            print(f'  range {a}-{b}: attempt {attempt+1} failed ({type(e).__name__}), retrying', flush=True)
            time.sleep(3)
    raise RuntimeError(f'range {a}-{b} failed after retries')


total = head_size()
print(f'{code}: {total} bytes total, fetching in 2 MB chunks', flush=True)
CHUNK = 2 * 1024 * 1024
buf = bytearray()
while len(buf) < total:
    end = min(len(buf) + CHUNK, total) - 1
    block = get_range(len(buf), end)
    if not block:
        raise RuntimeError('empty range block')
    buf += block
    print(f'  {len(buf)}/{total} bytes ({100*len(buf)//total}%)', flush=True)
if bytes(buf[:4]) == b'%PDF':
    open(out, 'wb').write(buf)
    print(f'{code}: OK {len(buf)} bytes -> {out}')
else:
    print(f'{code}: payload is not a PDF (head {bytes(buf[:8])!r})')
    sys.exit(1)
