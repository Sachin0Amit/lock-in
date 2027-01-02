#!/usr/bin/env python3
"""bank_dms_grounds.py — RUN 14 database-management-systems ground banking:
for each chapter: census-before.json (via eli5_census_gate.ts) + per-seat
pins-dms<SEAT>.txt (census fields + word floor), zipped with the
splitter's manifest seat order (both are file order).

    python3 scripts/bank_dms_grounds.py [NN ...]     (default 01..07)
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/database-management-systems')
WIPROOT = os.path.join(ROOT, 'docs/research')

def bank(nn):
    ch = os.path.join(BOOK, f'ch-{nn}.ts')
    wip = os.path.join(WIPROOT, f'eli5-dms-ch{nn}-wip')
    os.makedirs(wip, exist_ok=True)
    out = subprocess.run(['bun', 'run', os.path.join(ROOT, 'scripts/eli5_census_gate.ts'), ch],
                         capture_output=True, text=True)
    if out.returncode != 0:
        print(f'ch{nn}: CENSUS CRASH'); print(out.stderr[-1500:]); return False
    m = re.search(r'\{.*\}', out.stdout, re.S)
    if not m:
        print(f'ch{nn}: NO JSON'); return False
    census = json.loads(m.group(0))
    with open(os.path.join(wip, 'census-before.json'), 'w') as f:
        json.dump(census, f, indent=1)
    wc = census.pop('_wordCounts')
    keys = [k for k in census if k != 'chapter']
    man_path = os.path.join(wip, 'manifest.txt')
    if not os.path.exists(man_path):
        print(f'ch{nn}: NO MANIFEST — run eli5_dms.py split {nn} first'); return False
    seats = [l.strip() for l in open(man_path) if l.strip()]
    if len(keys) != len(seats):
        print(f'ch{nn}: census has {len(keys)} lessons but manifest has {len(seats)} seats'); return False
    for key, seat in zip(keys, seats):
        entry = census[key]
        pins = dict(entry)
        pins['words'] = wc[entry['number']]
        with open(os.path.join(wip, f'pins-dms{seat}.txt'), 'w') as f:
            f.write(key + '\n' + json.dumps(pins, indent=1) + '\n')
        print(f"ch{nn} seat dms{seat} ({key} '{entry['title']}'): words floor {wc[entry['number']]}, "
              f"blocks {sum(entry['blockCounts'].values())}, quiz {entry['quizKeys']}")
    return True

if __name__ == '__main__':
    args = sys.argv[1:] or [f'{i:02d}' for i in range(1, 8)]
    ok = True
    for nn in args:
        ok = bank(nn) and ok
    sys.exit(0 if ok else 1)
