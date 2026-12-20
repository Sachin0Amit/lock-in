#!/usr/bin/env python3
"""Digest the ch.1 audit JSONs into compact per-lesson flag files for the fix agents."""
import json, glob, os

for f in sorted(glob.glob('docs/research/cg-ch01-wip/_audit151/*.expanded.json')):
    lesson = os.path.basename(f).replace('.expanded.json', '')
    raw = json.load(open(f))
    if isinstance(raw, str):
        raw = json.loads(raw)
    out = [f"# AUDIT FLAGS — {lesson}", ""]
    for rec in raw:
        iss = rec.get('issues', [])
        if not iss:
            continue
        cap = str(rec.get('cap', ''))[:150]
        out.append(f"## SVG index {rec.get('svg')}  [{rec.get('W')}x{rec.get('H')}]  «{cap}»")
        for i, x in enumerate(iss):
            t = x.get('type')
            a = str(x.get('a', ''))[:120]
            line = f"- ({i+1}) {t}: text «{a}»"
            if x.get('aAt'):
                line += f"  textBBox={x['aAt']}  [x,y,w,h]"
            if x.get('g'):
                line += f"  vs {x['g']}"
            if x.get('at'):
                line += f"  otherAt={x['at']}"
            if x.get('vb'):
                line += f"  viewBox={x['vb']}"
            if x.get('ov'):
                line += f"  overlap={x['ov']}"
            out.append(line)
        out.append("")
    dst = f"docs/research/cg-ch01-wip/_audit151/{lesson}.FLAGS.md"
    open(dst, 'w').write('\n'.join(out))
    n = sum(1 for l in out if l.startswith('- ('))
    print(dst, '->', n, 'flags')
