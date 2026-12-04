#!/usr/bin/env python3
"""assemble_cs25.py — CS RUN 26 chapter assembler for DLD ch.5 'Combinational
MSI and LSI Blocks', OPEN 1-of-6 mode: seat 5.1 only (the RUN 25 resume
contract). Concatenates the three staged part files of seat 51 into
src/data/library/books/computer-science/digital-logic-design/ch-05.ts with
the lesson51 export + the chapter5 export in the OPEN shape (status
'in-progress', lessons [lesson51], plannedLessons the remaining five).
Strips import-type lines; collision check over top-level names. book.ts:
wire the chapter5 import + entry, refresh the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch05-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['51']
PARTS = {s: [f'part-dld{s}-a.ts', f'part-dld{s}-b.ts', f'part-dld{s}-c.ts'] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 5 "Combinational MSI and LSI Blocks"
 * (OPEN 1-of-6: CS RUN 26, 2026-12-05, scheduled Sat 03:05 IST fire —
 * the RUN 25 resume contract executed. Seat 5.1 'Decoders and Encoders'
 * (V-DLD51, key [1,0,3,2,4], 7,613 counted words, orchestrator-solo per
 * the RUN 25 precedent) shipped from the banked part files; seats 5.2,
 * 5.3, 5.4, 5.5 and 5.R remain staged under specs-dld52/53/54/55/5R.md
 * with the pins engine ALL GREEN (scripts/pins_dld5.py -> pins-dld5.txt).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, ch.5 'Combinational Logic with MSI and LSI' — Drive cs-14, real
 * book; extract docs/research/dld-ch05-wip/mano-ch5-ref.txt, PDF pp.
 * 150-189 = book pp. 138-177) and cs-dld-nptel-comb (banked NPTEL lecture
 * censuses) — both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-
 * REPRODUCE absolute: every roster, figure, quiz item and exercise below
 * is OUR OWN, engine-pinned in scripts/pins_dld5.py (one-hot/one-cold
 * censuses, the expander tree, the minterm-generator flagships, the ten
 * BCD covers + absorption ledger, the priority encoder on 16/16, the demux
 * product law, the banked quiz-key census) and closed per-lesson by the Z
 * census (verify-cs-dld-ch05.ts).
 */
'''

LESSON_META = {
    '51': ("lesson51", 'dld-decoders-encoders', '5.1',
           'Decoders and Encoders',
           ['the catalogue inversion: packages and wires replace gate counts', 'the decoder as a minterm factory', 'the one-hot and one-cold readings', 'the enable as the growth seam and the chip-select', 'decoders realize logic: the minterm-generator law', 'the full adder as two catalogue purchases', "the BCD-to-decimal decoder and its don\\'t-care covers", 'encoders and their two honest defects', 'the priority encoder and the valid bit', 'the demux = decoder + enable equivalence'],
           ['price a design in packages and wires instead of raw gate count', 'trace any input row through a decoder one-hot or one-cold', 'grow a wide decoder from enabled narrow ones and state the composition laws', 'realize any function of n variables as decoder taps plus one collector gate', "derive the ten BCD-to-decimal covers and audit their don\\'t-care risk", 'derive the priority-encoder equations from the highest-index-wins law', 'route data with the demux law Yi = D·mi'],
           ['dld-canonical-standard-forms', 'dld-map-method-two-three-vars', 'dld-xor-equivalence-functions'],
           ['cs-dld-mano-ch5', 'cs-dld-nptel-comb']),
}

CHAPTER_SUMMARY = ("The medium-scale blocks real machines are built from: decoders and encoders (and the demux reading), "
                   "multiplexers as data selectors (plus the Mux-realizes-any-function trick), magnitude comparators, binary "
                   "parallel and decimal adders, and the programmable read-only memories — ROM and PLA as logic.")

REMAINING = [
    'Multiplexers: the Data Selector',
    'Magnitude Comparators and Decimal Adders',
    'ROM and PLA: Logic as Memory',
    'Combinational functions available as ICs',
    'Unit 5 Completion Review',
]

def strip_imports(text: str) -> str:
    lines = [ln for ln in text.splitlines() if not ln.startswith('import type')]
    return '\n'.join(lines).strip() + '\n\n'

# ---- 1) collision check over all top-level names ----
names = {}
collisions = []
for s in SEATS:
    for part in PARTS[s]:
        t = (WIP / part).read_text()
        for m in re.finditer(r'^export (?:const|function) ([A-Za-z0-9_]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-05.ts (OPEN 1-of-6) ----
out = [HEADER]
for s in SEATS:
    for part in PARTS[s]:
        out.append(f'// ==================== seat {s} — {part} ====================\n\n')
        out.append(strip_imports((WIP / part).read_text()))
for s in SEATS:
    var, lid, num, title, concepts, objectives, prereqs, sources = LESSON_META[s]
    blk = ', '.join(f'...blocks{s}{x}' for x in ['a', 'b', 'c'])
    concepts_s = ', '.join(f"'{c}'" for c in concepts)
    objectives_s = ', '.join(f"'{o}'" for o in objectives)
    prereqs_s = ', '.join(f"'{p}'" for p in prereqs)
    sources_s = ', '.join(f"'{x}'" for x in sources)
    out.append(f'''// ---------------------------------------------------------------------------
// Lesson {num} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{num}',
  title: '{title}',
  concepts: [{concepts_s}],
  objectives: [{objectives_s}],
  prerequisites: [{prereqs_s}],
  sources: [{sources_s}],
  blocks: [{blk}],
}}

''')
lessons = ', '.join(f'lesson{s}' for s in SEATS)
remaining_s = '\n'.join(f"      '{t}'," for t in REMAINING)
out.append(f'''export const chapter5: Chapter = {{
  number: 5,
  slug: 'msi-and-lsi-blocks',
  title: 'Combinational MSI and LSI Blocks',
  summary:
    '{CHAPTER_SUMMARY}',
  status: 'in-progress',
  lessons: [
    {lessons},
  ],
  plannedLessons: [
{remaining_s}
  ],
}}
''')
target = BOOK / 'ch-05.ts'
target.write_text(''.join(out))
print(f'ch-05.ts written: {len("".join(out)):,} bytes (OPEN 1-of-6)')

# ---- 3) book.ts wiring ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "chapter5" not in bt:
    m = re.search(r"(import \{ chapter4 \} from '[^']*')", bt)
    if not m:
        raise SystemExit('chapter4 import line not found in book.ts')
    bt = bt.replace(m.group(1), m.group(1) + "\nimport { chapter5 } from './ch-05'", 1)
# replace the literal ch.5 object with the import reference
m2 = re.search(r'\n  \{\n    number: 5,\n    slug: \'msi-and-lsi-blocks\',.*?\n  \},\n', bt, re.S)
if m2:
    bt = bt.replace(m2.group(0), '\n  chapter5,\n', 1)
    print('book.ts: literal ch.5 object replaced by chapter5 import')
else:
    if '  chapter5,\n' in bt:
        print('book.ts: chapter5 entry already present')
    else:
        raise SystemExit('ch.5 literal not found and chapter5 entry absent')
# ---- 4) refresh the STATUS header ----
bt = bt.replace(
    "STATUS: IN-PROGRESS - chapters 1-4 COMPLETE (CS RUNS 16-24, 2026-12-01\n *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5, 'Combinational\n *   Design' 6/6 = 24 lessons.",
    "STATUS: IN-PROGRESS - chapters 1-4 COMPLETE (CS RUNS 16-24, 2026-12-01\n *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5, 'Combinational\n *   Design' 6/6 = 24 lessons. Chapter 5 'Combinational MSI and LSI\n *   Blocks' OPENED by CS RUN 26 (2026-12-05): 1 of 6 written\n *   (5.1 'Decoders and Encoders', 7,613 words); 5.2-5.5 + 5.R staged\n *   under docs/research/dld-ch05-wip/ with the pins engine ALL GREEN.")
book.write_text(bt)
print('book.ts: chapter5 wired, STATUS header refreshed')
