#!/usr/bin/env python3
"""audit_dm_svgs_static.py — OWNER-DIRECTED SVG AUDIT (discrete-mathematics book).

Gates on every shipped SVG string in /tmp/dm-svgs.json (dumped from ch-01..ch-10):
  G1  XML well-formedness
  G2  viewBox present, 4 finite positive numbers
  G3  no NaN/undefined/Infinity/None in any attribute
  G4  no raster embeds (<image>, data:image) — three-instrument law: SVG stays code-computed
  G5  no external refs (http/https href/src) — no hotlinks, no downloads-in-svg
  G6  watermark-ish visible text (www., http, .com/.org/.in domains, (c)/©, 'source:', credit)
  G7  url(#id) references resolve within the SAME svg
  G8  duplicate ids across DIFFERENT figures of the SAME lesson (page-scope collision)
  G9  degenerate geometry (empty/absent d= on <path>, zero commands)
  G10 text-overflow heuristic: est. text width > viewBox width - margin
  G11 negative or absurd coordinate sentinels (x=-9999, 1e9 etc.)
Outputs a JSON report + console summary.
"""
import json, re, sys
import xml.etree.ElementTree as ET

DUMP = sys.argv[1] if len(sys.argv) > 1 else '/tmp/dm-svgs.json'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/dm-svg-static-report.json'
data = json.load(open(DUMP))

BAD_ATTR = re.compile(r'(NaN|undefined|Infinity|null)\b')
WM_PATTERNS = [r'www\.', r'https?://', r'\.(com|org|net|in)\b', r'©', r'\(c\)\s*\d{4}', r'watermark', r'source\s*:', r'credit', r'stock', r'shutterstock', r'getty', r'alamy', r'istock']
NUM_SENTINEL = re.compile(r'(-?\d{4,}|1e[5-9])')

def est_text_w(txt, fs):
    # rough: avg glyph ~0.55em for sans, a bit more for wide chars
    return len(txt) * fs * 0.58

report = []
tally = {}
for item in data:
    where, svg = item['where'], item['svg']
    issues = []
    # G1 XML parse
    root = None
    try:
        root = ET.fromstring(svg)
    except ET.ParseError as e:
        issues.append(('G1-xml', str(e)))
    if root is not None:
        vb = (root.get('viewBox') or '').replace(',', ' ').split()
        # G2 viewBox
        if not vb:
            issues.append(('G2-viewBox', 'missing'))
        else:
            if len(vb) != 4:
                issues.append(('G2-viewBox', f'len={len(vb)}'))
            else:
                try:
                    nums = [float(v) for v in vb]
                    if any(n != n or abs(n) > 1e6 for n in nums):
                        issues.append(('G2-viewBox', f'bad nums {nums}'))
                    if nums[2] <= 0 or nums[3] <= 0:
                        issues.append(('G2-viewBox', f'non-positive size {nums}'))
                except ValueError:
                    issues.append(('G2-viewBox', f'unparseable {vb}'))
        # G3 bad attribute values / G11 sentinels, walked over raw attrs
        for el in root.iter():
            for k, v in el.attrib.items():
                m = BAD_ATTR.search(v)
                if m and 'nan' not in k.lower():
                    issues.append(('G3-badattr', f'{k}={v[:40]}'))
                if k in ('d', 'points', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'dx', 'dy', 'font-size'):
                    if NUM_SENTINEL.search(v):
                        try:
                            for tok in re.findall(r'-?\d+(?:\.\d+)?(?:e-?\d+)?', v):
                                if abs(float(tok)) >= 1000:
                                    issues.append(('G11-sentinel', f'{k}={v[:40]}'))
                                    break
                        except ValueError:
                            pass
            # G4 raster embeds
            tag = el.tag.split('}')[-1]
            if tag == 'image':
                issues.append(('G4-raster', 'image element'))
            for k, v in el.attrib.items():
                if 'data:image' in v:
                    issues.append(('G4-raster', f'{k} data:image'))
                # G5 external refs
                if k in ('href', 'src', 'xlink:href') and re.match(r'(https?:)?//', v):
                    issues.append(('G5-external', f'{k}={v[:60]}'))
        # G6 watermark text
        texts = []
        for el in root.iter():
            tag = el.tag.split('}')[-1]
            if tag in ('text', 'textPath', 'tspan'):
                t = ''.join(el.itertext()).strip()
                if t:
                    texts.append((el, t))
        for el, t in texts:
            for p in WM_PATTERNS:
                if re.search(p, t, re.I):
                    issues.append(('G6-watermark', f'{t[:50]!r} ~ /{p}/'))
                    break
        # G7 url(#refs) resolve within same svg
        ids = set()
        for el in root.iter():
            i = el.get('id')
            if i:
                ids.add(i)
        for el in root.iter():
            for k, v in el.attrib.items():
                for ref in re.findall(r'url\(#([^)]+)\)', v):
                    if ref not in ids:
                        issues.append(('G7-dangling-ref', f'url(#{ref})'))
                for href in re.findall(r'href="#([^"]+)"', v):
                    if href not in ids:
                        issues.append(('G7-dangling-ref', f'href=#{href}'))
        # G9 degenerate paths
        for el in root.iter():
            if el.tag.split('}')[-1] == 'path':
                d = el.get('d')
                if d is None or not d.strip():
                    issues.append(('G9-degenerate', 'empty d'))
                else:
                    cmds = re.findall(r'[MmLlHhVvCcSsQqTtAaZz]', d)
                    if len(cmds) == 0:
                        issues.append(('G9-degenerate', f'no commands: {d[:30]}'))
                    elif len(cmds) == 1 and cmds[0] in 'Mm':
                        issues.append(('G9-degenerate', f'move-only: {d[:30]}'))
        # G10 moved to the rendered audit (getBBox is the truth); keep static pass lean
    # G8 duplicate ids across figures of same lesson (collected separately below)
    report.append({'where': where, 'issues': issues})
    for code, _ in issues:
        tally[code] = tally.get(code, 0) + 1

# G8: page-scope id collisions (same lesson, different figure)
by_lesson = {}
for item in data:
    les = item['where'].split('/')[1]
    by_lesson.setdefault(les, []).append(item)
for les, items in by_lesson.items():
    seen = {}
    for it in items:
        ids = re.findall(r'\bid="([^"]+)"', it['svg'])
        for i in ids:
            if i in seen and seen[i] != it['where']:
                for r in report:
                    if r['where'] == it['where']:
                        r['issues'].append(('G8-dup-id', f'id={i} also in {seen[i]}'))
            seen[i] = it['where']

json.dump(report, open(OUT, 'w'), indent=1)
bad = [r for r in report if r['issues']]
print(f'audited {len(report)} svgs -> {OUT}')
print(f'figures with issues: {len(bad)} / {len(report)}')
for code, n in sorted(tally.items()):
    print(f'  {code}: {n}')
for r in bad[:60]:
    print(r['where'])
    for code, det in r['issues']:
        print(f'   - {code}: {det}')
