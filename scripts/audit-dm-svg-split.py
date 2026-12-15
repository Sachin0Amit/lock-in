#!/usr/bin/env python3
"""dm_svg_split.py — round-3 surgical fix: SPLIT overflowing caption lines.

For each figure with CLIP (mag>=3) texts: cluster flagged lines by baseline
stack, split each into k balanced lines at its CURRENT font-size, rewrite the
cluster as K lines repositioned downward from the first line's baseline.
Source edit: locate the helper call by frag, capture the full call (helper
name verified), replace with K cloned calls.
"""
import json, re, os
from collections import defaultdict, Counter

DM = '/home/z/my-project/lock-in/src/data/library/books/mathematics/discrete-mathematics'
RES = '/tmp/dm-svg-audit/results'
data = json.load(open(os.environ.get('DM_DUMP', '/tmp/dm-svgs2.json')))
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
    frag = ''
    for ch in text[:60]:
        if ch in ("'", '"', '\\', '`'):
            break
        frag += ch
    return frag.strip()

def frag_for_source(frag):
    """map curly quotes to their TS escape form"""
    out = ''
    for c in frag:
        if c in ('\u2018', '\u2019', '\u201c', '\u201d'):
            out += '\\u%04x' % ord(c)
        else:
            out += c
    return out

def split_balanced(text, k):
    words = text.split(' ')
    target = len(text) / k
    parts, cur = [], ''
    for w in words:
        cand = (cur + ' ' + w).strip()
        if len(cand) >= target and len(parts) < k - 1:
            parts.append(cand); cur = ''
        else:
            cur = cand
    if cur: parts.append(cur)
    while len(parts) < k:
        parts.append('')
    return parts

def capture_call(src, frag_pos):
    """find the dm*Txt/dm*Halo call containing frag_pos; return (start, end, helper) or None"""
    for cand in [i for i in range(frag_pos) if src[i] == '('][:0] or []:
        pass
    positions = [i for i in range(frag_pos) if src[i] == '(']
    for start in reversed(positions[-8:]):  # nearest candidates first
        nm = re.search(r'(dm\d*[A-Za-z]*?(?:Txt|Halo))\($', src[:start+1])
        if not nm:
            continue
        depth = 0; instr = False; esc = False; end = None
        i = start
        while i < len(src):
            c = src[i]
            if instr:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == "'": instr = False
            else:
                if c == "'": instr = True
                elif c == '(': depth += 1
                elif c == ')':
                    depth -= 1
                    if depth == 0: end = i; break
            i += 1
        if end is None:
            continue
        call = src[start:end+1]
        if frag_pos < start or frag_pos > end:
            continue
        return start, end, nm.group(1), call
    return None

def parse_args(inner):
    args = []; depth = 0; instr = False; esc = False; cur = ''
    for c in inner:
        if instr:
            cur += c
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == "'": instr = False
        else:
            if c == "'": instr = True; cur += c
            elif c in '([': depth += 1; cur += c
            elif c in ')]': depth -= 1; cur += c
            elif c == ',' and depth == 0:
                args.append(cur.strip()); cur = ''
            else:
                cur += c
    if cur.strip(): args.append(cur.strip())
    return args

stats = defaultdict(int)
residual = []
files = {}

for n in range(1, 11):
    ch = f'ch-{n:02d}'
    if ch not in files:
        files[ch] = open(f'{DM}/{ch}.ts').read()
    src = files[ch]
    fix = load_raw(f'{ch}.fix.json')
    for fig in fix:
        where = by_ch[ch][fig['svg']]
        W, H = fig['W'], fig['H']
        avail = W - 24
        clip_texts = [t for t in fig['texts'] if any(d['type'] == 'CLIP' and d['mag'] >= 3 for d in t['defects'])]
        if not clip_texts:
            continue
        clip_texts.sort(key=lambda t: t['y'])
        clusters = []
        for t in clip_texts:
            if clusters and t['y'] - clusters[-1][-1]['y'] <= 16:
                clusters[-1].append(t)
            else:
                clusters.append([t])
        for clus in clusters:
            fs = clus[0]['fs']
            lh = fs * 1.32
            plan = []
            K = 0
            for t in clus:
                k = max(1, -(-int(t['w'] + 0.5) // int(avail)))
                plan.append((t, k))
                K += k
            # baseline of first line (y arg) ~ bbox.y + h*0.78
            y0 = clus[0]['y'] + clus[0]['h'] * 0.78
            bottom = y0 + (K - 1) * lh + fs * 0.4
            fs_use = fs
            if bottom > H - 4:
                fs2 = max(7.0, fs * 0.85)
                plan2 = []
                K2 = 0
                for t, k in plan:
                    k2 = max(1, -(-int(t['w'] * fs2 / t['fs'] + 0.5) // int(avail)))
                    plan2.append((t, k2))
                    K2 += k2
                lh2 = fs2 * 1.32
                bottom2 = y0 + (K2 - 1) * lh2 + fs2 * 0.4
                if bottom2 > H - 4:
                    residual.append({'where': where, 'type': 'NO-ROOM', 'K': K, 'bottom': round(bottom, 1), 'H': H, 'text': clus[0]['s'][:50]})
                    continue
                plan = plan2
                K = K2
                lh = lh2
                fs_use = fs2
            base = y0
            new_src = src
            fail = False
            for t, k in plan:
                frag = source_frag(t['s'])
                if len(frag) < 12:
                    residual.append({'where': where, 'type': 'FRAG-SHORT', 'text': t['s'][:50]})
                    fail = True; break
                m = re.search(re.escape(frag_for_source(frag)), new_src)
                if not m:
                    residual.append({'where': where, 'type': 'NOT-FOUND', 'text': t['s'][:50]})
                    fail = True; break
                cap = capture_call(new_src, m.start())
                if not cap:
                    residual.append({'where': where, 'type': 'CALL-NOT-CAPTURED', 'text': t['s'][:50]})
                    fail = True; break
                start, end, helper, call = cap
                args = parse_args(call[1:-1])
                if len(args) < 3:
                    residual.append({'where': where, 'type': 'ARGS-PARSE', 'text': t['s'][:50]})
                    fail = True; break
                try:
                    float(args[1])
                except ValueError:
                    residual.append({'where': where, 'type': 'Y-NOT-LITERAL', 'text': t['s'][:50]})
                    fail = True; break
                parts = split_balanced(t['s'], k)
                def mkcall(a_y, a_text):
                    a2 = list(args)
                    a2[1] = str(round(a_y, 1))
                    q = a_text.replace('\\', '\\\\').replace("'", "\\'")
                    a2[2] = "'" + q + "'"
                    if abs(fs_use - fs) > 1e-9:
                        sz = str(round(fs_use, 2))
                        if len(a2) > 3:
                            try:
                                float(a2[3])
                                a2[3] = sz
                            except ValueError:
                                a2.insert(3, sz)
                        else:
                            a2.insert(3, sz)
                    return helper + '(' + ', '.join(a2) + ')'
                calls = []
                yy = base
                for p in parts:
                    calls.append(mkcall(yy, p))
                    yy += lh
                base = yy
                new_src = new_src[:start] + '\n  '.join(calls) + new_src[end+1:]
                stats['added-lines'] += k - 1
            if not fail:
                src = new_src
    files[ch] = src

for ch, s in files.items():
    open(f'{DM}/{ch}.ts', 'w').write(s)

json.dump(residual, open('/tmp/dm-split-residual.json', 'w'), indent=1)
print('round-3 splits:', dict(stats))
print('residual:', len(residual), dict(Counter(r['type'] for r in residual)))
