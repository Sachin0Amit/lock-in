#!/usr/bin/env python3
"""dm_svg_patch.py — apply font-size patches to the DM chapter sources from the
browser-measured fix plan.

Defect classes handled:
  CLIP (mag>=3)  : text spills past viewBox edge  -> shrink to fit (8px margins)
  RECT (mag>=3)  : text spills past container box -> shrink to fit box (8/6px pad)
  TINY (>1.6px)  : pill/chip label under 9.5px    -> bump to 9.5 (only mild, no shrink-defect)
Skipped (residual report): short texts (<12 chars, ambiguous match), T2T pairs,
  non-literal size args, unmatched fragments.
Patches: locate the text literal in ch-XX.ts, then rewrite the numeric size
arg that follows it (the 4th positional arg of the dmXXXTxt helper).
"""
import json, re, os, sys

DM = '/home/z/my-project/lock-in/src/data/library/books/mathematics/discrete-mathematics'
RES = '/tmp/dm-svg-audit/results'
FLOOR = 8.0

import os
data = json.load(open(os.environ.get('DM_DUMP', '/tmp/dm-svgs2.json')))
from collections import defaultdict
by_ch = defaultdict(list)
for it in data:
    by_ch[it['where'].split('/')[0]].append(it['where'])

def load_raw(name):
    s = open(f'{RES}/{name}').read().strip()
    d = s
    for _ in range(3):
        if isinstance(d, str):
            try: d = json.loads(d)
            except Exception: break
    return d

def source_frag(text):
    """longest leading fragment without quote/backslash/dollar-brace chars"""
    frag = ''
    for ch in text[:44]:
        if ch in ("'", '"', '\\', '`'):
            break
        frag += ch
    return frag.strip()

def find_size_arg(src, pos, frag_len):
    """from the fragment position, find the string literal end, then the
    numeric 4th arg; returns (q_idx, num_span, num) or None"""
    q = src.find("'", pos + frag_len)
    if q == -1:
        return None
    m = re.match(r"\s*,\s*([0-9]+(?:\.[0-9]+)?)(?=\s*[,)])", src[q+1:q+60])
    if not m:
        return None
    return (q, q + 1 + m.start(1), q + 1 + m.end(1), float(m.group(1)))

stats = defaultdict(int)
residuals = []
patched_files = {}

for n in range(1, 11):
    ch = f'ch-{n:02d}'
    plan = load_raw(f'{ch}.fix.json')
    if not plan:
        continue
    path = f'{DM}/{ch}.ts'
    if ch not in patched_files:
        patched_files[ch] = open(path).read()
    src = patched_files[ch]
    for fig in plan:
        where = by_ch[ch][fig['svg']]
        W, H = fig['W'], fig['H']
        for t in fig['texts']:
            txt = t['s']
            fs = t['fs']
            scales = []
            bumps = []
            has_shrink = False
            for d in t['defects']:
                if d['type'] == 'CLIP' and d['mag'] >= 3:
                    avail = W - 16
                    if t['w'] > avail:
                        scales.append(avail / t['w']); has_shrink = True
                elif d['type'] == 'RECT' and d['mag'] >= 3 and d.get('box'):
                    bw, bh = d['box']['w'], d['box']['h']
                    if t['w'] > bw - 8:
                        scales.append((bw - 8) / t['w']); has_shrink = True
                    if t['h'] > bh - 6:
                        scales.append((bh - 6) / t['h']); has_shrink = True
                elif d['type'] == 'TINY':
                    bumps.append(d['floor'] / fs if fs else 1)
            newfs = None
            if has_shrink and scales:
                newfs = max(FLOOR, fs * min(scales))
                if newfs > fs - 0.15:
                    newfs = None; stats['shrink-noop'] += 1
            elif bumps and not has_shrink:
                sc = max(bumps)
                if sc <= 1.12:
                    newfs = fs * sc
            if newfs is None:
                if any(d['type'] == 'T2T' for d in t['defects']):
                    residuals.append({'where': where, 'type': 'T2T', 'text': txt[:60], 'fs': fs})
                elif len(txt) < 12:
                    residuals.append({'where': where, 'type': 'SHORT-' + ','.join(d['type'] for d in t['defects']), 'text': txt, 'fs': fs})
                else:
                    residuals.append({'where': where, 'type': 'NOOP', 'text': txt[:60], 'fs': fs})
                continue
            newfs = round(newfs, 2)
            frag = source_frag(txt)
            if len(frag) < 12:
                residuals.append({'where': where, 'type': 'FRAG-SHORT-' + ','.join(d['type'] for d in t['defects']), 'text': txt[:60], 'fs': fs})
                continue
            hits = [m.start() for m in re.finditer(re.escape(frag), src)]
            if not hits:
                residuals.append({'where': where, 'type': 'NOT-FOUND-' + ','.join(d['type'] for d in t['defects']), 'text': txt[:60], 'fs': fs})
                continue
            # parse size arg at each hit; patch hits whose size == fs
            applied = 0
            for h in hits:
                r = find_size_arg(src, h, len(frag))
                if r and abs(r[3] - fs) < 0.3:
                    src = src[:r[1]] + repr(newfs) + src[r[2]:]
                    applied += 1
            if applied:
                stats[f'{ch}-patched'] += applied
            else:
                residuals.append({'where': where, 'type': 'SIZE-ARG-NOT-LITERAL', 'text': txt[:60], 'fs': fs})
    patched_files[ch] = src

for ch, src in patched_files.items():
    open(f'{DM}/{ch}.ts', 'w').write(src)

json.dump(residuals, open('/tmp/dm-patch-residuals.json', 'w'), indent=1)
print('patched:', dict(stats))
print('total patches:', sum(v for k, v in stats.items() if k.endswith('-patched')))
from collections import Counter
print('residuals:', len(residuals), dict(Counter(r['type'].split('-')[0] for r in residuals)))
