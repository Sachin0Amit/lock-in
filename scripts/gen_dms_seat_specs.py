#!/usr/bin/env python3
"""gen_dms_seat_specs.py — RUN 14: copy SPEC-CORE into every DBMS wip dir
and generate the per-seat spec files (spec-seat-dms<SEAT>.md) from the
banked pins + the chapter verifiers' MUST-KEEP prose tokens.

    python3 scripts/gen_dms_seat_specs.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIPROOT = os.path.join(ROOT, 'docs/research')
CORE = os.path.join(WIPROOT, 'eli5-dms-ch01-wip', 'SPEC-CORE.md')
VERPINS = json.load(open('/tmp/dms-verifier-pins.json'))

core = open(CORE).read()

for nn in [f'{i:02d}' for i in range(1, 8)]:
    wip = os.path.join(WIPROOT, f'eli5-dms-ch{nn}-wip')
    if not os.path.isdir(wip):
        continue
    with open(os.path.join(wip, 'SPEC-CORE.md'), 'w') as f:
        f.write(core)
    census = json.load(open(os.path.join(wip, 'census-before.json')))
    wc = census['_wordCounts']
    must = VERPINS.get(nn, {})
    seats = [l.strip() for l in open(os.path.join(wip, 'manifest.txt')) if l.strip()]
    keys = [k for k in census if k not in ('chapter', '_wordCounts')]
    if len(keys) != len(seats):
        raise SystemExit(f'ch{nn}: {len(keys)} census keys vs {len(seats)} manifest seats')
    for key, seat in zip(keys, seats):
        e = census[key]
        num = e['number']
        part = f'part-eli5-dms{seat}.ts'
        arc = '\n'.join(f'  - {c}' for c in e['concepts'])
        must_block = ''
        if num in must and must[num]:
            toks = '\n'.join(f'  - {t}' for t in must[num])
            must_block = f"""
MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
{toks}
"""
        spec = f"""# SEAT dms{seat} — chapter {nn} — lesson {num} "{e['title']}"

FILE (input = output, edit in place):
/home/z/my-project/{wip.replace(ROOT + os.sep, '')}/{part}
PINS: /home/z/my-project/{wip.replace(ROOT + os.sep, '')}/pins-dms{seat}.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/{wip.replace(ROOT + os.sep, '')}/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
{arc}
{must_block}
MECHANICAL FACTS: {sum(e['blockCounts'].values())} blocks, quiz key {e['quizKeys']}, {len(e['exerciseAnswers'])} exercise answers pinned, {len(e['termNames'])} terms.
WORD FLOOR: {wc[num]} (aim +2-5%, ~{int(wc[num] * 1.03)}).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py {nn} {seat}
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts {wip.replace(ROOT + os.sep, '')}/{part}
"""
        with open(os.path.join(wip, f'spec-seat-dms{seat}.md'), 'w') as f:
            f.write(spec)
        print(f"ch{nn} spec-seat-dms{seat}.md ({num} '{e['title']}', floor {wc[num]}, must-keep {len(must.get(num, []))})")
print('done')
