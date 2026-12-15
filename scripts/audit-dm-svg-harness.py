#!/usr/bin/env python3
"""gen_harness.py — build static HTML harness pages for the rendered SVG audit.
One page per DM chapter: every dumped SVG wrapped as <figure data-lesson data-cap>.
DOM contract matches scripts/audit-svg-overlaps.page.js (figure > svg[aria-label]).
"""
import json, os, re, html

OUT = '/tmp/dm-svg-audit'
os.makedirs(OUT, exist_ok=True)
data = json.load(open('/tmp/dm-svgs4.json'))

CSS = """
body { margin: 0; background: #fff; }
figure { margin: 8px 0; width: 780px; }
figure svg { display: block; }
.figcap { font: 12px sans-serif; color: #666; }
"""

by_ch = {}
for item in data:
    ch = item['where'].split('/')[0]
    by_ch.setdefault(ch, []).append(item)

for ch, items in sorted(by_ch.items()):
    parts = [f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>']
    for it in items:
        where = it['where']
        svg = it['svg']
        les, figid = where.split('/')[1], where.split('/')[2]
        # ensure svg root keeps aria-label (already present) — figure carries provenance
        cap = re.search(r'aria-label="([^"]*)"', svg)
        captxt = html.escape(cap.group(1)) if cap else ''
        parts.append(
            f'<figure data-file="{html.escape(where)}" data-lesson="{html.escape(les)}" '
            f'data-cap="{html.escape(figid)}: {captxt}">\n{svg}\n<figcaption class="figcap">{html.escape(where)}</figcaption>\n</figure>'
        )
    parts.append('</body></html>')
    p = os.path.join(OUT, f'{ch}.html')
    open(p, 'w').write('\n'.join(parts))
    print(f'{p}: {len(items)} figures')
print('harness ready')
