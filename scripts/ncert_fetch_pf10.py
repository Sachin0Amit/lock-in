#!/usr/bin/env python3
"""ncert_fetch_pf10.py — PHYSICS RUN 13 reference fetch (the RUN 12 chunked-Range
pattern): jesc111 (class 10 Electricity), jesc112 (class 10 Magnetic Effects),
hesc111 (class 8 Chemical Effects of Electric Current), leph203 (class 12 Current
Electricity), leph204 (class 12 Moving Charges and Magnetism) -> docs/research/pf-ch10-wip/*.txt
Usage: python3 scripts/ncert_fetch_pf10.py"""
import os
import time
import ssl
import subprocess
import urllib.request

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "docs/research/pf-ch10-wip")
os.makedirs(OUT, exist_ok=True)

certs = open('/tmp/pf10-refs/chain.pem').read().split('-----END CERTIFICATE-----')
certs = [c + '-----END CERTIFICATE-----' for c in certs if 'BEGIN CERT' in c]
inter = certs[1] if len(certs) > 1 else certs[0]
ctx = ssl.create_default_context()
ctx.load_verify_locations(cadata=inter)
ctx.verify_flags |= ssl.VERIFY_X509_PARTIAL_CHAIN


def head_size(url):
    req = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60, context=ctx) as r:
        return int(r.headers['Content-Length'])


def get_range(url, a, b):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Range': f'bytes={a}-{b}'})
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=120, context=ctx) as r:
                return r.read()
        except Exception as e:
            print(f'  range {a}-{b}: attempt {attempt+1} failed ({type(e).__name__}), retrying', flush=True)
            time.sleep(3)
    raise RuntimeError(f'range {a}-{b} failed after retries')


def fetch(code):
    out = os.path.join(OUT, code + '.pdf')
    if os.path.exists(out) and os.path.getsize(out) > 100000:
        print(f'{code}: already fetched ({os.path.getsize(out)} bytes)', flush=True)
        return True
    url = f'https://ncert.nic.in/textbook/pdf/{code}.pdf'
    total = head_size(url)
    print(f'{code}: {total} bytes total, fetching in 2 MB chunks', flush=True)
    CHUNK = 2 * 1024 * 1024
    buf = bytearray()
    while len(buf) < total:
        end = min(len(buf) + CHUNK, total) - 1
        block = get_range(url, len(buf), end)
        if not block:
            print(f'{code}: empty range block', flush=True)
            return False
        buf += block
        print(f'  {code} {len(buf)}/{total} bytes ({100*len(buf)//total}%)', flush=True)
    if bytes(buf[:4]) == b'%PDF':
        open(out, 'wb').write(buf)
        print(f'{code}: OK {len(buf)} bytes -> {out}', flush=True)
        return True
    print(f'{code}: payload is not a PDF (head {bytes(buf[:8])!r})', flush=True)
    return False


CODES = ['jesc111', 'jesc112', 'hesc111', 'leph203', 'leph204']
results = {}
for code in CODES:
    ok = fetch(code)
    results[code] = ok
    if ok:
        pdf = os.path.join(OUT, code + '.pdf')
        txt = os.path.join(OUT, code + '.txt')
        subprocess.run(['pdftotext', '-layout', pdf, txt], check=False)
        if os.path.exists(txt):
            print(f'{code}: text layer {os.path.getsize(txt)} chars', flush=True)
print('SUMMARY', results, flush=True)
