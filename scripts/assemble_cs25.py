#!/usr/bin/env python3
"""assemble_cs25.py — CS RUN 27 chapter assembler for DLD ch.5 'Combinational
MSI and LSI Blocks', partial close 3-of-6: seats 5.1 (RUN 26), 5.3 and 5.4
(RUN 27; 5.3-c and 5.4-a authored orchestrator-solo after two gateway-death
agent waves). Seats 5.2 and 5.5 hold banked part-a files only and 5.R none —
they stay planned and ride the next fire with their banked parts preserved.
Concatenates the staged part files into
src/data/library/books/computer-science/digital-logic-design/ch-05.ts with
lesson exports + the chapter5 export (status 'in-progress', lessons [5.1,
5.3, 5.4], plannedLessons the remaining three). Strips import-type lines;
collision check over top-level names. book.ts: import already wired; STATUS
header refreshed. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch05-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['51', '53', '54']
PARTS = {s: [f'part-dld{s}-a.ts', f'part-dld{s}-b.ts', f'part-dld{s}-c.ts'] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 5 "Combinational MSI and LSI Blocks"
 * (partial close 3-of-6: CS RUN 27, 2026-12-05, scheduled Sat 05:05 IST
 * fire — the whole-chapter swarm ran as 15 single-part agents per the
 * staged-sub-deliverable law; 6 agent parts landed, two gateway-death
 * waves killed the rest, and the orchestrator-solo precedent (RUN 25/26)
 * closed the gap: 5.3-c and 5.4-a authored solo. Shipped: 5.1, 5.3, 5.4.
 * Banked but unwired: 5.2 (part a), 5.5 (part a) under
 * docs/research/dld-ch05-wip/ — 5.2-b/c, 5.5-b/c and all of 5.R ride the
 * next fire with the pins engine ALL GREEN (scripts/pins_dld5.py ->
 * pins-dld5.txt).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, ch.5 'Combinational Logic with MSI and LSI' — Drive cs-14, real
 * book; extract docs/research/dld-ch05-wip/mano-ch5-ref.txt, PDF pp.
 * 150-189 = book pp. 138-177) and cs-dld-nptel-comb (banked NPTEL lecture
 * censuses) — both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-
 * REPRODUCE absolute: every roster, figure, quiz item and exercise below
 * is OUR OWN, engine-pinned in scripts/pins_dld5.py (the mux select law +
 * residual method, the comparator ladder + 4-bit identity, the BCD
 * correction rule + traces, the ROM 8x4 census + PLA pair + sizing trio,
 * ripple/CLA equivalence, the banked quiz-key census) and closed per-lesson
 * by the Z census (verify-cs-dld-ch05.ts).
 */
'''

LESSON_META = {
    '51': ("lesson51", 'dld-decoders-encoders', '5.1',
           'Decoders and Encoders',
           ['the catalogue inversion: packages and wires replace gate counts', 'the decoder as a minterm factory', 'the one-hot and one-cold readings', 'the enable as the growth seam and the chip-select', 'decoders realize logic: the minterm-generator law', 'the full adder as two catalogue purchases', "the BCD-to-decimal decoder and its don\\'t-care covers", 'encoders and their two honest defects', 'the priority encoder and the valid bit', 'the demux = decoder + enable equivalence'],
           ['price a design in packages and wires instead of raw gate count', 'trace any input row through a decoder one-hot or one-cold', 'grow a wide decoder from enabled narrow ones and state the composition laws', 'realize any function of n variables as decoder taps plus one collector gate', "derive the ten BCD-to-decimal covers and audit their don\\'t-care risk", 'derive the priority-encoder equations from the highest-index-wins law', 'route data with the demux law Yi = D·mi'],
           ['dld-canonical-standard-forms', 'dld-map-method-two-three-vars', 'dld-xor-equivalence-functions'],
           ['cs-dld-mano-ch5', 'cs-dld-nptel-comb']),
    '53': ("lesson53", 'dld-magnitude-comparators-decimal-adders', '5.3',
           'Magnitude Comparators and Decimal Adders',
           ['two jobs of judgement: compare and count in tens', 'the 1-bit comparator cell and the exactly-one law', 'the MSB-first algorithm and the equality bits', 'the 2-bit ladder and the 4-bit identity (256/256)', 'the 7485 and the cascade contract', 'the decimal adder: the 512-row table and the iterative escape', 'the BCD correction rule C = K + Z8Z4 + Z8Z2 on all 200 rows', 'the digit-serial ripple and the double carry'],
           ['derive the 1-bit cell and verify the exactly-one law on all four rows', 'derive the 2-bit ladder and the 4-bit identity from the MSB-first algorithm', 'state the 7485 cascade contract and expand a wider comparator from 4-bit verdicts', 'explain the iterative escape from the 512-entry classical table', 'apply the correction rule on single-digit and digit-serial traces (47+35 = 82, 59+78 = 137)', 'read the 3-block structure and justify the ignored bottom carry'],
           ['dld-decoders-encoders', 'dld-adders-subtractors', 'dld-design-procedure-discipline'],
           ['cs-dld-mano-ch5', 'cs-dld-nptel-comb']),
    '54': ("lesson54", 'dld-rom-pla-logic-as-memory', '5.4',
           'ROM and PLA: Logic as Memory',
           ['stop wiring gates: program the wires', 'logic as memory — the two honest readings of one fabric', 'ROM anatomy: decoder, word grid, OR plane', 'the sizing trio: words, width, bits', 'the flagship 8x4 ROM: binary to Gray + odd parity, the eight-word census', 'the converter ROM: BCD to excess-3 as ten words', 'the permanence ladder: mask, PROM, EPROM, electrically erasable', 'the PLA: shared product terms and the program-table ritual', 'the honest XOR case: no discount for the checkerboard'],
           ['read a ROM two honest ways — truth-table engine and storage unit', 'run the sizing arithmetic in both directions (words/width/bits)', 'walk the flagship 8x4 census word by word and verify gates vs memory agree 8/8', 'retell the 4.4 converter as a ten-word ROM and compare the asks', 'derive the (G1, G0) PLA pair, its four shared product terms and its program table', 'state the permanence ladder and why programming is always a hardware procedure'],
           ['dld-decoders-encoders', 'dld-code-converters-multilevel', 'dld-canonical-standard-forms'],
           ['cs-dld-mano-ch5', 'cs-dld-nptel-comb']),
}

CHAPTER_SUMMARY = ("The medium-scale blocks real machines are built from: decoders and encoders (and the demux reading), "
                   "multiplexers as data selectors (plus the Mux-realizes-any-function trick), magnitude comparators, binary "
                   "parallel and decimal adders, and the programmable read-only memories — ROM and PLA as logic.")

REMAINING = [
    'Multiplexers: the Data Selector',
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

# ---- 2) assemble ch-05.ts (partial close 3-of-6) ----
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
lessons = ',\n  '.join(f'lesson{s}' for s in SEATS)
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
print(f'ch-05.ts written: {len("".join(out)):,} bytes (partial close 3-of-6)')

# ---- 3) book.ts wiring (import already present) ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter5 } from './ch-05'" not in bt:
    raise SystemExit('chapter5 import missing in book.ts — unexpected state')
if '  chapter5,\n' not in bt:
    raise SystemExit('chapter5 entry missing in book.ts — unexpected state')
print('book.ts: chapter5 import + entry already wired')

# ---- 4) refresh the STATUS header ----
m = re.search(r" \* STATUS: IN-PROGRESS - chapters 1-4 COMPLETE \(CS RUNS 16-24.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: IN-PROGRESS - chapters 1-4 COMPLETE (CS RUNS 16-24, 2026-12-01\n"
              " *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
              " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5, 'Combinational\n"
              " *   Design' 6/6 = 24 lessons. Chapter 5 'Combinational MSI and LSI\n"
              " *   Blocks' 3-of-6 after CS RUN 27 (2026-12-05): 5.1 (RUN 26), 5.3 and\n"
              " *   5.4 (RUN 27, swarm + orchestrator-solo gap-close); 5.2 and 5.5 hold\n"
              " *   banked part-a files, 5.R rides with them — next fire wires them\n"
              " *   from the staged parts under docs/research/dld-ch05-wip/.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (3-of-6)')
