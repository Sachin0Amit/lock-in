#!/usr/bin/env python3
"""
svg-audit/report.py — build download/svg-audit-report.md from the current
audit state (state/audit-results.jsonl + state/autofix-result.json).
"""
import json
import os
from collections import Counter, defaultdict
from datetime import datetime

ROOT = '/home/z/my-project'
STATE = f'{ROOT}/scripts/svg-audit/state'
OUT = f'{ROOT}/download/svg-audit-report.md'

def load_jsonl(path):
    out = []
    if not os.path.exists(path):
        return out
    with open(path) as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except Exception:
                    pass
    return out

def dedup_latest(results):
    """keep the LATEST result per lesson (smoke re-runs and --force re-audits append)"""
    latest = {}
    for r in results:
        latest[r.get('lessonId')] = r
    return list(latest.values())

def main():
    reg = json.load(open(f'{STATE}/registry.json'))
    l2b = {r['lessonId']: r for r in reg}
    results = [r for r in dedup_latest(load_jsonl(f'{STATE}/audit-results.jsonl'))
               if not r.get('navFail') and not r.get('parseFail')]
    nav_fails = [r for r in load_jsonl(f'{STATE}/audit-results.jsonl') if r.get('navFail') or r.get('parseFail')]
    autofix = {}
    if os.path.exists(f'{STATE}/autofix-result.json'):
        autofix = json.load(open(f'{STATE}/autofix-result.json'))

    figs = 0
    err_figs = 0
    type_counts = Counter()
    flagged_lessons = []
    for res in results:
        lesson_figs = res.get('figures', [])
        figs += len(lesson_figs)
        errs = [f for f in lesson_figs if f.get('issues')]
        if errs:
            flagged_lessons.append((res, errs))
            err_figs += len(errs)
            for f in errs:
                for i in f['issues']:
                    type_counts[i.get('type', '?')] += 1

    audited = len(results)
    lines = []
    lines.append('# LockIn Library — SVG Deep Audit Report')
    lines.append('')
    lines.append(f'Generated {datetime.now().strftime("%Y-%m-%d %H:%M")} · detector: root-space (CTM-mapped), '
                 'house halo law (paint-order stroke + white stroke = clean), clip tolerance 1.5u, '
                 'intentional strike / box / ring seatings exempt.')
    lines.append('')
    lines.append('## Scope')
    lines.append('')
    total_reg = len(reg)
    lines.append(f'- Lessons audited: **{audited} / {total_reg}** registered written lessons'
                 + (f' ({len(nav_fails)} nav/parse failures excluded — re-run them)' if nav_fails else ''))
    lines.append(f'- Figures audited: **{figs}** (body figures + solution figures rendered in-page)')
    lines.append(f'- Error-figures: **{err_figs}** across {len(flagged_lessons)} lessons')
    lines.append('- Issue census: ' + (', '.join(f'{k} ×{v}' for k, v in type_counts.most_common()) if type_counts else 'none'))
    lines.append('')
    if autofix.get('applied'):
        lines.append(f"## Autofixes applied this cycle ({len(autofix['applied'])})")
        lines.append('')
        for a in autofix['applied']:
            lines.append(f"- `{a['lesson']}` fig#{a['fig']} — {a['action']}")
        lines.append('')
    lines.append('## Flagged lessons')
    lines.append('')
    if flagged_lessons:
        lines.append('| lesson | book | error-figs | types |')
        lines.append('|---|---|---|---|')
        for res, errs in sorted(flagged_lessons, key=lambda x: -len(x[1])):
            rr = l2b.get(res['lessonId'], {})
            types = Counter()
            for f in errs:
                for i in f['issues']:
                    types[i.get('type', '?')] += 1
            lines.append(f"| `{res['lessonId']}` | {rr.get('bookTitle', res.get('bookId','?'))} | {len(errs)} | "
                         + ', '.join(f'{k}×{v}' for k, v in types.most_common()) + ' |')
        lines.append('')
        lines.append('## Unresolved issues needing judgment')
        lines.append('')
        lines.append('Every remaining flag below needs a source-level decision in '
                     '`src/data/library/books/**` (labels repositioned or haloed, viewBox/layout math '
                     'adjusted in factories). Exact location: book / lesson / figure index (0-based, '
                     'in page order) / type / label.')
        lines.append('')
        for res, errs in sorted(flagged_lessons, key=lambda x: -len(x[1])):
            rr = l2b.get(res['lessonId'], {})
            lines.append(f"### `{res['lessonId']}` — {rr.get('bookTitle','')} ({res.get('bookId','')})")
            lines.append('')
            for f in errs:
                vb = f.get('vb', '?')
                cap = (f.get('cap') or '')[:80]
                lines.append(f"- **fig#{f.get('i')}** `{vb}` — «{cap}»")
                for i in f['issues']:
                    t = i.get('type', '?')
                    a = i.get('a') or i.get('detail') or ''
                    b = i.get('b') or ''
                    g = i.get('g') or ''
                    extra = []
                    if i.get('aAt'):
                        extra.append(f'text box {i["aAt"]}')
                    if i.get('bb'):
                        extra.append(f'geo box {i["bb"]}')
                    if i.get('vb'):
                        extra.append(f'viewBox {i["vb"]}')
                    if i.get('gAttrs'):
                        extra.append('geo attrs «' + str(i['gAttrs'])[:120] + '»')
                    ex = ('; '.join(extra)) if extra else ''
                    pair = f' × «{b[:40]}»' if b else (f' vs {g}' if g else '')
                    lines.append(f"  - `{t}` «{a[:70]}»{pair}{' — ' + ex if ex else ''}")
            lines.append('')
    else:
        lines.append('None — every audited figure is clean.')
        lines.append('')

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w') as f:
        f.write('\n'.join(lines) + '\n')
    print(f'report: {OUT} ({audited} lessons, {figs} figures, {err_figs} error-figures)')

if __name__ == '__main__':
    main()
