#!/usr/bin/env python3
"""ncert_fetch_pf8.py — fetch NCERT textbook PDFs through the ISRG Root YE
partial-chain trust (the box's CA bundle predates the root) with flaky-connection
retries. Usage: python3 ncert_fetch_pf8.py <code> <out.pdf>"""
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
for attempt in range(6):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req, timeout=120, context=ctx).read()
        if len(data) > 100000 and data[:4] == b'%PDF':
            open(out, 'wb').write(data)
            print(f'{code}: OK {len(data)} bytes -> {out}')
            sys.exit(0)
        print(f'{code}: attempt {attempt+1} bad payload ({len(data)} bytes, head {data[:8]!r})')
    except Exception as e:
        print(f'{code}: attempt {attempt+1} failed: {type(e).__name__}: {e}')
    time.sleep(5)
print(f'{code}: FAILED after retries')
sys.exit(1)
