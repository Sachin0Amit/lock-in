#!/usr/bin/env python3
"""assemble_cs24.py — CS RUN 24 chapter assembler for DLD ch.4 'Combinational
Design' (SIX seats: 4.1, 4.2, 4.3, 4.4, 4.5, 4.R — the whole-chapter close).
Concatenates the eighteen staged part files into src/data/library/books/
computer-science/digital-logic-design/ch-04.ts with the six lesson exports +
the chapter4 export (status complete, plannedLessons [] — the CLOSED shape).
Strips import-type lines AND sibling part-import lines (the ch-04 file is
self-contained). Cross-seat top-level name collision check before writing.
book.ts: wire the chapter4 import + chapters entry, refresh the STATUS header
and RELEASE the owner hold note (directive 2026-12-04 'resume the digital
logic book'). Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch04-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['41', '42', '43', '44', '45', '4R']
PARTS = {s: [f'part-dld{s}-a.ts', f'part-dld{s}-b.ts', f'part-dld{s}-c.ts'] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 4 "Combinational Design"
 * (CLOSED COMPLETE: CS RUN 24, 2026-12-04, manual fire honored per the
 * MANUAL-RUN LAW - the owner directive 'resume the digital logic book'
 * RELEASED the 2026-12-04 hold; all SIX seats shipped in the single fire:
 * 4.1 'The Design Procedure as a Discipline' (V-DLD41, key [0,2,4,1,3],
 * 7,024 words, orchestrator-solo after two subagent gateway deaths),
 * 4.2 'Adders and Subtractors' (V-DLD42, [2,4,0,3,1], 10,410 w), 4.3
 * 'Multiplication and Division: the Shift-and-Add Discipline' (V-DLD43,
 * [3,1,4,2,0], 8,737 w), 4.4 'Code Converters and Multilevel Circuits'
 * (V-DLD44, [1,3,2,4,0], 9,352 w), 4.5 'Exclusive-OR and Equivalence
 * Functions' (V-DLD45, [3,0,1,2,4], 8,761 w), 4.R 'Unit 4 Completion
 * Review' (V-DLD4R, [4,0,2,3,1], 7,864 w) - 52,148 words, 36 figures).
 *
 * PROVENANCE: ground = the RUN 24 reference scans banked under citation
 * keys `cs-dld-mano-ch4` (Mano, Digital Logic and Computer Design, ch.4 -
 * Drive cs-14, real book; extract docs/research/dld-ch04-wip/mano-ch4-ref.txt,
 * PDF pages 116-149 = book pages 104-137), `cs-dld-mano-ch8` (the register-
 * transfer ground, PDF pp. 289-300, extract mano-ch8-arith-ref.txt),
 * `cs-dld-stallings-ch11` (Stallings, Computer Organization and
 * Architecture 11e, ch.11 Computer Arithmetic - Drive cs-08, real book;
 * extract stallings-ch11-arith-ref.txt, PDF pp. 433-459) and
 * `cs-dld-nptel-comb` (NPTEL Digital Circuits and Systems 117106086 +
 * Digital Systems Design 117105080 lecture censuses, internet; extract
 * nptel-comb-ref.txt) - all logged in docs/project/SOURCE_LOG.md.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld4.py
 * (full truth tables, register traces for shift-and-add, Booth and
 * restoring division, exact minimal covers for both converter
 * directions, gate-level NAND/NOR network simulation, the banked
 * quiz-key census) and closed by the Z census (verify-cs-dld-ch04.ts).
 */
'''

LESSON_META = {
    '41': ("lesson41", 'dld-design-procedure-discipline', '4.1',
           'The Design Procedure as a Discipline',
           ['combinational circuits defined', 'the six-step design procedure', 'the interpretation danger', 'the five practical constraints', 'multi-output tables and independent covers', 'the selector as a first multiplexer', 'the analysis procedure', 'analysis catching redundancy', 'specification styles', 'verification as the seventh step'],
           ['state a problem precisely enough to tabulate it', 'derive the truth table and simplify every output', 'read a cover back as English against the specification', 'analyze a given circuit to its function, table and verbal description', 'price a design under the five practical constraints'],
           ['dld-map-method-two-three-vars', 'dld-boolean-theorems-duality'],
           ['cs-dld-mano-ch4', 'cs-dld-nptel-comb']),
    '42': ("lesson42", 'dld-adders-subtractors', '4.2', 'Adders and Subtractors',
           ['the half adder', 'the full adder and its two carry forms', 'the two-half-adder construction', 'gate censuses XOR-form versus SOP-form', 'the ripple carry chain and its structural delay', 'half and full subtractors', 'the borrow cascade', 'subtraction as two-complement addition', 'the adder-subtractor'],
           ['derive the half and full adder from specification to circuit', 'trace carries and borrows through a multi-bit chain bit by bit', 'explain the two carry forms and the shared-XOR construction', 'perform subtraction through complement addition and name the parts of the adder-subtractor'],
           ['dld-complements-and-signed-representation', 'dld-design-procedure-discipline'],
           ['cs-dld-mano-ch4', 'cs-dld-nptel-comb', 'cs-dld-stallings-ch11']),
    '43': ("lesson43", 'dld-multiplication-division-shift-add', '4.3',
           'Multiplication and Division: the Shift-and-Add Discipline',
           ['multiply and divide as microoperation sequences', 'shift-and-add multiplication', 'the register machine view', 'the Booth pair rule', 'runs of ones and the string recoding', 'signed multiplication without correction', 'restoring division', 'the all-combinational array alternative'],
           ['trace an unsigned multiplication cycle by cycle in the [A:Q] register machine', 'apply the Booth pair rule and run a signed trace to its 2-complement product', 'explain why Booth needs no sign correction', 'trace a restoring division and read quotient and remainder', 'price the array alternative against the sequence'],
           ['dld-adders-subtractors', 'dld-complements-and-signed-representation'],
           ['cs-dld-mano-ch8', 'cs-dld-stallings-ch11', 'cs-dld-nptel-comb']),
    '44': ("lesson44", 'dld-code-converters-multilevel', '4.4',
           'Code Converters and Multilevel Circuits',
           ['code converters as compatibility circuits', 'BCD to excess-3 with don-t-care freedom', 'the reverse converter and its different freedom', 'binary to Gray and back', 'the adjacency census', 'multilevel NAND beyond the two-level law', 'the block-method steps', 'multilevel NOR'],
           ['tabulate a code converter and minimize all outputs over its care set', 'derive both XOR chains of the binary-Gray pair', 'explain why the two converter directions have different don-t-cares', 'transform a multilevel AND-OR circuit to NAND-only or NOR-only by the block method'],
           ['dld-binary-codes-and-storage-registers', 'dld-nand-nor-implementation'],
           ['cs-dld-mano-ch4', 'cs-dld-nptel-comb']),
    '45': ("lesson45", 'dld-xor-equivalence-functions', '4.5',
           'Exclusive-OR and Equivalence Functions',
           ['the XOR identity set', 'odd and even functions', 'parity generator and checker', 'the controlled inverter', 'equivalence as agreement', 'the multi-bit equality detector', 'the XOR family census across the book'],
           ['verify and use the eight XOR identities', 'build parity generation and checking for any word length', 'use XOR as a controlled inverter and tie it to complement arithmetic', 'construct an equality detector from equivalence functions and count its hits'],
           ['dld-canonical-standard-forms', 'dld-error-detection-and-correction'],
           ['cs-dld-mano-ch4', 'cs-dld-nptel-comb']),
    '4R': ("lesson4R", 'dld-unit-4-completion-review', '4.R', 'Unit 4 Completion Review',
           ['the unit census', 'the concept map', 'the whole-unit self-test', 'spaced repetition for the two forgettables', 'the GATE lens on unit 4'],
           ['re-derive the five seats flagship witnesses from memory', 'connect every cross-link of the unit concept map', 'score honestly on the ten-question self-test with worked solutions', 'plan a revision week around the Booth traces and the map quartets'],
           ['dld-design-procedure-discipline', 'dld-adders-subtractors', 'dld-multiplication-division-shift-add', 'dld-code-converters-multilevel', 'dld-xor-equivalence-functions'],
           ['cs-dld-mano-ch4', 'cs-dld-mano-ch8', 'cs-dld-stallings-ch11', 'cs-dld-nptel-comb']),
}

CHAPTER_SUMMARY = ("The design procedure as a discipline (specification \u2192 truth table \u2192 simplification \u2192 circuit), "
                   "the arithmetic engine: half and full adders, subtractors and the borrow cascade, the multiplication "
                   "and division algorithms at gate level (the shift-and-add discipline, the Booth signed reading \u2014 COA "
                   "prices the architectural view), code converters, multilevel NAND/NOR circuits, and exclusive-OR and "
                   "equivalence functions \u2014 the first circuits that genuinely compute.")

def strip_imports(text: str) -> str:
    import re as _re
    text = _re.sub(r"import \{[^}]*\} from '\./part-dld4[^']*'\n?", '', text)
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

# ---- 2) assemble ch-04.ts ----
out = [HEADER]
for s in SEATS:
    for part in PARTS[s]:
        out.append(f'// ==================== seat {s} \u2014 {part} ====================\n\n')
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
out.append(f'''export const chapter4: Chapter = {{
  number: 4,
  slug: 'combinational-design',
  title: 'Combinational Design',
  summary:
    '{CHAPTER_SUMMARY}',
  status: 'complete',
  lessons: [
{chr(10).join("    " + l + "," for l in ["lesson41", "lesson42", "lesson43", "lesson44", "lesson45", "lesson4R"])}
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-04.ts'
target.write_text(''.join(out))
print(f'ch-04.ts written: {len("".join(out)):,} bytes')

# ---- 3) book.ts wiring ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "chapter4" not in bt:
    m = re.search(r"(import \{ chapter3 \} from '[^']*')", bt)
    if not m:
        raise SystemExit('chapter3 import line not found in book.ts')
    bt = bt.replace(m.group(1), m.group(1) + "\nimport { chapter4 } from './ch-04'", 1)
# replace the literal ch.4 object with the import reference
m2 = re.search(r'\n  \{\n    number: 4,\n    slug: \'combinational-design\',.*?\n  \},\n', bt, re.S)
if m2:
    bt = bt.replace(m2.group(0), '\n  chapter4,\n', 1)
    print('book.ts: literal ch.4 object replaced by chapter4 import')
else:
    if '  chapter4,\n' in bt:
        print('book.ts: chapter4 entry already present')
    else:
        raise SystemExit('ch.4 literal not found and chapter4 entry absent')
# ---- 4) refresh the STATUS header + release the hold ----
bt = bt.replace(
    "STATUS: IN-PROGRESS - chapters 1-3 COMPLETE (CS RUNS 16-22, 2026-12-01\n *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5 = 18 lessons.",
    "STATUS: IN-PROGRESS - chapters 1-4 COMPLETE (CS RUNS 16-24, 2026-12-01\n *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5, 'Combinational\n *   Design' 6/6 = 24 lessons.")
bt = bt.replace(
    "OWNER HOLD (directive 2026-12-04, 'put hold no digital logic annd start\n *   operating system book'): DLD authoring is PAUSED at the ch.3 close\n *   (ch.1-3 COMPLETE, 18 lessons, RUNS 16-22); ch.4+ remain planned and\n *   ride a LATER owner release - the CS lane moved to operating-systems.",
    "OWNER HOLD RELEASED (directive 2026-12-04 'resume the digital logic book'):\n *   DLD authoring RESUMED at ch.4, CLOSED COMPLETE 6/6 by CS RUN 24 in the\n *   same fire; the operating-systems book (ch.1 closed by RUN 23) stays\n *   OPEN and rides the next owner directive.")
book.write_text(bt)
print('book.ts: STATUS header refreshed, hold released')
