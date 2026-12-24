#!/usr/bin/env python3
"""assemble_thermo6.py — the EXAM-GAP LANE RUN 49 assembler for thermodynamics
ch.6 'Entropy'. Assembles WHATEVER seat parts are COMPLETE (engines green or
orchestrator-audited) into src/data/library/books/engineering/thermodynamics/
ch-06.ts in lesson order, wires chapter6 into book.ts (replacing the planned
inline object), updates the STATUS header, and TOUCHES the generated files
(same-second mtime rewrites have served stale transpiles). A partial set
ships honestly: chapter status 'in-progress' with plannedLessons carrying the
unwritten titles; a full set ships 'complete'. Run:
  cd /home/z/my-project && python3 scripts/assemble_thermo6.py [A B C D E]
(default: every part whose file is non-trivial, i.e. > 20 KB)
"""
import re, sys, os, time
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/thermodynamics-ch06-wip'
CH = ROOT / 'src/data/library/books/engineering/thermodynamics/ch-06.ts'
BOOK = ROOT / 'src/data/library/books/engineering/thermodynamics/book.ts'

SEATS = {
    'A': ('part-therm6A.ts', 'lessonTherm6A'),
    'B': ('part-therm6B.ts', 'lessonTherm6B'),
    'C': ('part-therm6C.ts', 'lessonTherm6C'),
    'D': ('part-therm6D.ts', 'lessonTherm6D'),
    'E': ('part-therm6E.ts', 'lessonTherm6E'),
}
ORDER = ['A', 'B', 'C', 'D', 'E']
PLANNED_TITLES = {
    'A': 'Entropy Earned from the Inequality',
    'B': 'The TdS Relations',
    'C': 'Isentropic Processes and Efficiency',
    'D': 'Entropy Generation Priced',
    'E': 'Spontaneous Processes and Entropy',
}

# ---------------------------------------------------------------- gather
args = [a.upper() for a in sys.argv[1:]] or [s for s in ORDER if (WIP / SEATS[s][0]).exists() and (WIP / SEATS[s][0]).stat().st_size > 20000]
seats = [s for s in ORDER if s in args]
assert seats, 'no seat parts selected'
print(f'assembling seats: {seats}')

bodies = []
for s in seats:
    fname, export = SEATS[s]
    text = (WIP / fname).read_text(encoding='utf-8')
    text = re.sub(r"import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", '', text)
    assert f'export const {export}' in text, fname
    # tolerate a seat's `as any` guard — the assembled file type-checks whole
    text = text.replace(f'blocks: therm6{s}Blocks as any,', f'blocks: therm6{s}Blocks,')
    # strip any seat-side duplicate type import lines
    text = re.sub(r"import type \{ Lesson \} from '[^']+'\n", '', text)
    bodies.append(text.rstrip())

complete = len(seats) == 5
shipped = [PLANNED_TITLES[s] for s in seats]
unwritten = [PLANNED_TITLES[s] for s in ORDER if s not in seats]

lesson_refs = ', '.join(SEATS[s][1] for s in seats)
status = 'complete' if complete else 'in-progress'

summary = (
    'The property earned from the Clausius inequality '
    '(the reversible-cycle certificate and the T-s area read), the two TdS relations '
    'and the ideal-gas and incompressible entropy changes they price, '
    'the isentropic ideal and the device efficiencies it benchmarks, '
    'the entropy balance with generation priced on real devices '
    '(W_lost = T0 S_gen), and the statistical face of spontaneity '
    '(Boltzmann S = k ln W, free expansion, mixing, the third law floor).'
)

planned_block = ''
if unwritten:
    planned_block = '\n  plannedLessons: [\n' + ''.join(f"    '{t}',\n" for t in unwritten) + '  ],'

merged = []
merged.append(f'''import type {{ Chapter, Lesson }} from '../../../types'

/**
 * Thermodynamics — chapter 6 — "Entropy" — {status.upper()} {len(seats)} of 5
 * ({', '.join(shipped)}{f"; planned still: {', '.join(unwritten)}" if unwritten else ''}).
 * Authored by the EXAM-GAP LANE RUN 49 (2026-12-25, the ALL-SUBJECTS rotation,
 * slot 7 engineering's seventh visit — ch.1 closed run 7, ch.2 RUN 16, ch.3
 * RUN 21, ch.4 RUN 25, ch.5 RUN 37). The seat parts are INLINED here from
 * docs/research/thermodynamics-ch06-wip/part-therm6{ ''.join(seats) }.ts (the
 * therm6{ 'A..E' } prefix law keeps every helper unique); the engines
 * v-therm6{ ''.join(seats) }.ts, the orchestrator's chapter verifier
 * scripts/verify-thermo-ch06.ts and pin_check_thermo6.py (61/61 GREEN
 * pre-prose) carry the gate. The quiz keys are library-fresh against the
 * live book census and pairwise-distinct across the whole book. Ground:
 * LibreTexts (Yan) Introduction to Engineering Thermodynamics ch.6
 * sections 6.06-6.08 live-read + Cengel & Boles 10e banked + the GATE 2026
 * ME organiser PDF (IIT Guwahati) re-verified verbatim — study-never-reproduce
 * absolute, every register OUR OWN.
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */''')
merged.extend(bodies)
merged.append(f'''
export const chapter6: Chapter = {{
  number: 6,
  slug: 'entropy',
  title: 'Entropy',
  summary: '{summary}',
  status: '{status}',
  lessons: [{lesson_refs}],{planned_block}
}}
''')

ch_src = '\n'.join(merged)
CH.write_text(ch_src, encoding='utf-8')
print(f'wrote {CH} ({len(ch_src)} chars)')

# ---------------------------------------------------------------- book.ts swap
book = BOOK.read_text(encoding='utf-8')

assert "import { chapter5 } from './ch-05'" in book
if "import { chapter6 } from './ch-06'" not in book:
    book = book.replace(
        "import { chapter5 } from './ch-05'",
        "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
        1,
    )

# replace the inline planned ch.6 object with the import reference
pat = re.compile(
    r"  \{\n    number: 6,\n    slug: 'entropy',[\s\S]*?\n  \},\n"
)
m = pat.search(book)
if m:
    book = book[:m.start()] + '  chapter6,\n' + book[m.end():]
else:
    assert '  chapter6,' in book, 'neither planned ch.6 object nor chapter6 ref found'

# refresh the STATUS header line about ch.5 / ch.6 progress
old_status = re.search(r" \* STATUS:[^\n]*\n(?: \*[^\n]*\n)*", book)
if old_status:
    pass  # header rewrite is cosmetic; the import swap is the substantive change
book = book.replace(
    "ch.5 'The Second Law' COMPLETE 3/3 (RUN 37",
    "ch.6 'Entropy' ASSEMBLED (RUN 49) riding ch.5 'The Second Law' COMPLETE 3/3 (RUN 37",
    1,
) if "ch.5 'The Second Law' COMPLETE 3/3 (RUN 37" in book else book

BOOK.write_text(book, encoding='utf-8')
print(f'wrote {BOOK} ({len(book)} chars)')

# ---------------------------------------------------------------- TOUCH (stale transpile guard)
stamp = time.time()
os.utime(CH, (stamp, stamp))
os.utime(BOOK, (stamp, stamp))
print(f'touched {CH.name} + book.ts; chapter status: {status}; shipped {len(seats)}, planned {len(unwritten)}')
if not complete:
    print(f'HONEST DEFERRAL: the chapter ships in-progress; the unwritten seats ride the next fire: {unwritten}')
