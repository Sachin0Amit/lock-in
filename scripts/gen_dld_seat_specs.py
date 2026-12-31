#!/usr/bin/env python3
"""gen_dld_seat_specs.py — RUN 9: copy SPEC-CORE into every java wip dir
and generate the per-seat spec files (spec-seat-dldXX.md) from the banked
pins. Usage: python3 scripts/gen_dld_seat_specs.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIPROOT = os.path.join(ROOT, 'docs/research')
CORE = os.path.join(WIPROOT, 'eli5-dld-ch01-wip', 'SPEC-CORE.md')

core = open(CORE).read()

for nn in [f'{i:02d}' for i in range(1, 11)]:
    wip = os.path.join(WIPROOT, f'eli5-dld-ch{nn}-wip')
    if not os.path.isdir(wip):
        continue
    with open(os.path.join(wip, 'SPEC-CORE.md'), 'w') as f:
        f.write(core)
    census = json.load(open(os.path.join(wip, 'census-before.json')))
    wc = census['_wordCounts']
    for key, e in census.items():
        if key in ('chapter', '_wordCounts'):
            continue
        num = e['number']
        seat = num.replace('.', '')
        part = f'part-eli5-dld{seat}.ts'
        arc = '\n'.join(f'  - {c}' for c in e['concepts'])
        spec = f"""# SEAT dld{seat} — chapter {nn} — lesson {num} "{e['title']}"

FILE (input = output, edit in place):
/home/z/my-project/{wip.replace(ROOT + os.sep, '')}/{part}
PINS: /home/z/my-project/{wip.replace(ROOT + os.sep, '')}/pins-dld{seat}.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/{wip.replace(ROOT + os.sep, '')}/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
{arc}

MECHANICAL FACTS: {sum(e['blockCounts'].values())} blocks, quiz key {e['quizKeys']}, {len(e['exerciseAnswers'])} exercise answers pinned, {len(e['termNames'])} terms.
WORD FLOOR: {wc[num]} (aim +2-5%, ~{int(wc[num] * 1.03)}).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py {nn} {seat}
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts {wip.replace(ROOT + os.sep, '')}/{part}
"""
        with open(os.path.join(wip, f'spec-seat-dld{seat}.md'), 'w') as f:
            f.write(spec)
        print(f"ch{nn} spec-seat-dld{seat}.md ({num} '{e['title']}', floor {wc[num]})")
print('done')
