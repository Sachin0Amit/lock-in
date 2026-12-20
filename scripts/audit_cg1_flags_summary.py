#!/usr/bin/env python3
"""Analyze the ch.1 135-flag audit artifacts: count and categorize issues per lesson."""
import json, glob, os, collections

grand = collections.Counter()
per_lesson = {}
detail = collections.Counter()
for f in sorted(glob.glob('docs/research/cg-ch01-wip/_audit151/*.expanded.json')):
    lesson = os.path.basename(f).replace('.expanded.json', '')
    raw = json.load(open(f))
    if isinstance(raw, str):
        raw = json.loads(raw)
    n = 0
    types = collections.Counter()
    samples = collections.defaultdict(list)
    for rec in raw:
        for iss in rec.get('issues', []):
            n += 1
            t = iss.get('type', '?')
            types[t] += 1
            grand[t] += 1
            key = (t, iss.get('g', iss.get('vb', '')))
            if len(samples[t]) < 3:
                samples[t].append(iss)
    per_lesson[lesson] = (n, dict(types))
    print(f"{lesson}: {n} issues")
    for t, c in types.most_common():
        print(f"   {t}: {c}")
print("\nGRAND TOTAL:", sum(v[0] for v in per_lesson.values()))
print("BY TYPE:", dict(grand))
