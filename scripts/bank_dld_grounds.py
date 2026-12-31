#!/usr/bin/env python3
"""bank_dld_grounds.py — RUN 9 operating-systems ground banking:
for each chapter: census-before.json (via eli5_census_gate.ts),
pins-dld<SEAT>.txt per seat (census fields + word floor from _wordCounts),
and prints the seat manifest for spec generation.

    python3 scripts/bank_dld_grounds.py [NN ...]
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/digital-logic-design')
WIPROOT = os.path.join(ROOT, 'docs/research')

def bank(nn):
    ch = os.path.join(BOOK, f'ch-{nn}.ts')
    wip = os.path.join(WIPROOT, f'eli5-dld-ch{nn}-wip')
    os.makedirs(wip, exist_ok=True)
    out = subprocess.run(['bun', 'run', os.path.join(ROOT, 'scripts/eli5_census_gate.ts'), ch],
                         capture_output=True, text=True)
    if out.returncode != 0:
        print(f'ch{nn}: CENSUS CRASH'); print(out.stderr[-1500:]); return False
    # gate prints the census line-prefixed? no: pure JSON on stdout (plus a
    # status line on stderr). Extract the JSON object.
    m = re.search(r'\{.*\}', out.stdout, re.S)
    if not m:
        print(f'ch{nn}: NO JSON'); return False
    census = json.loads(m.group(0))
    with open(os.path.join(wip, 'census-before.json'), 'w') as f:
        json.dump(census, f, indent=1)
    wc = census.pop('_wordCounts')
    n = 0
    for key, entry in census.items():
        if key == 'chapter':
            continue
        num = entry['number']
        seat = num.replace('.', '')
        if seat[-1] in '0123456789':
            # lesson 1.1 -> seat 11 stays; review '1.R' -> '1R'
            pass
        pins = dict(entry)
        pins['words'] = wc[num]
        with open(os.path.join(wip, f'pins-dld{seat}.txt'), 'w') as f:
            f.write(key + '\n' + json.dumps(pins, indent=1) + '\n')
        n += 1
        print(f"ch{nn} seat dld{seat} ({key} '{entry['title']}'): words floor {wc[num]}, blocks {sum(entry['blockCounts'].values())}, quiz {entry['quizKeys']}")
    return True

if __name__ == '__main__':
    args = sys.argv[1:] or [f'{i:02d}' for i in range(1, 11)]
    ok = True
    for nn in args:
        ok = bank(nn) and ok
    sys.exit(0 if ok else 1)
