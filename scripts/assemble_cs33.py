#!/usr/bin/env python3
"""assemble_cs33.py — CS RUN 33 chapter assembler for DLD ch.10
'The Synthesis and the Doorstep', WHOLE-CHAPTER OPEN-AND-CLOSE 3-of-3
(seats 10.1, 10.2, 10.3 authored by the swarm — 9 part files across two
waves, recovered and re-banked after the mid-run sandbox recycle).
Concatenates the 9 staged part files into
src/data/library/books/computer-science/digital-logic-design/ch-10.ts
with lesson exports + the chapter10 export (status 'complete', lessons
10.1..10.3, plannedLessons []). Because ch.10 is the LAST chapter, this
assembler also CLOSES THE BOOK: book.ts status -> 'complete', the STATUS
header rewritten to BOOK COMPLETE. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/dld-ch10-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['101', '102', '103']
PARTS = {s: [f'part-dld{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 10 "The Synthesis and the Doorstep"
 * (whole-chapter 3-of-3, the BOOK CLOSES here: CS RUN 33, 2026-12-08 —
 * opened at lesson 1 and closed in one run by the swarm: nine part files
 * across two waves, all green; the mid-run sandbox recycle wiped the
 * uncommitted bank and it was rebuilt and re-committed before assembly).
 * The pins engine ALL GREEN first (scripts/pins_dld10.py ->
 * pins-dld10.txt): the whole-book census (10 chapters, 52 lessons:
 * 8+5+5+6+6+5+6+4+4+3), Huntington's P1-P6, the flagship minimisation
 * F = Σm(0, 2, 5, 7, 8, 10, 13, 15) = B'D' + BD = B ⊙ D engine-verified
 * on all 16 rows, the mod-6 census (6 states, 3 FFs, the unused pair
 * 110/111) with the Johnson cousin, the banked 200-vs-70 ns law, the
 * worked timing witness 1.2 + 2×2.4 + 0.8 = 6.8 ns, the complements
 * (0101→1011, 1010→0110, 7−3 = 4 with the discarded carry), the fetch
 * cycle's four transfers, the seven-transfer add census and the doorstep
 * register census (PC, IR, MAR, MDR, ACC + ALU + control).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, the banked ch.5 extract: the MSI layer of the map and the
 * machine's blocks) and cs-dld-proglogic-census (the ch.9 web census:
 * the modern layer of the map and the flow doorstep; URLs logged in
 * SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_dld10.py and closed per-lesson by the Z census
 * (verify-cs-dld-ch10.ts).
 */
'''

LESSON_META = {
    '101': ("lesson101", 'dld-the-map-from-axioms-to-data-paths', '10.1',
            'The Map: from Axioms to Data Paths',
            ['the whole-book census: 10 chapters, 52 lessons, each layer named with its own lesson numbers', 'the layer census: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, the machine', 'the bridge sentences: what each layer added and what it left for the next', 'Huntington\u2019s postulates P1-P6 under the ALU\u2019s gates', 'the K-map under every minimisation the tools now do', 'the flip-flop under every register on the page', 'the map as a reading order: each layer assumed the one below'],
            ['recite the seven layers in order with their home chapters', 'walk any one layer\u2019s census with its own lesson numbers', 'state the bridge sentence between adjacent layers', 'audit a half-adder down all seven layers, from P1-P6 to a data-path slice', 'explain why the map is a reading order, not a menu'],
            ['dld-boolean-algebra-axioms', 'dld-register-transfer-language', 'dld-synthesis-flow-verification'],
            ['cs-dld-mano-ch5', 'cs-dld-proglogic-census']),
    '102': ("lesson102", 'dld-the-craft-census', '10.2',
            'The Craft Census',
            ['five crafts, five flagships: the map method, counter design, timing analysis, number-system arithmetic, the modern arm', 'the flagship minimisation: two 4-cell groups, the wrapping group, the XNOR punchline', 'the mod-6 census: 6 states, 3 flip-flops, the unused pair', 'the 200-vs-70 ns law and the worked 6.8 ns witness', 'the complement flagship with the discarded carry', 'the 8-LUT 4-bit adder at depth 4', 'the census table: each craft mapped to its home chapter and its drill'],
            ['minimise a 4-variable function on the map and read the wrap law honestly', 'build a mod-6 counter\u2019s excitation table and audit the unused pair', 'price a register-to-register path through gate delays and setup', 'subtract in 2\u2019s complement and explain why the carry is discarded', 'route a small RTL excerpt through the synthesis flow\u2019s stations with each verifier named', 'take the census as the exam\u2019s numerical register'],
            ['dld-the-map-from-axioms-to-data-paths', 'dld-counter-design-procedure', 'dld-synthesis-flow-verification'],
            ['cs-dld-mano-ch5', 'cs-dld-proglogic-census']),
    '103': ("lesson103", 'dld-the-doorstep-register-level-machines', '10.3',
            'The Doorstep: Register-Level Machines',
            ['the register census: PC, IR, MAR, MDR, ACC plus the ALU and the control unit', 'the fetch cycle\u2019s four register transfers walked transfer by transfer', 'the seven-transfer add-from-memory census', 'the control unit as a state machine at machine scale', 'the encoding-width census and the hardwired-versus-microcoded trade', 'the machine on the flow: the same machine in an HDL, mapped to fabric', 'the doorstep census: COA, ToC, the C book, the OS book'],
            ['name every register of the doorstep machine and its ch.7 job', 'walk the fetch cycle transfer by transfer, naming the gates that open', 'count and time the add instruction\u2019s register transfers', 'build the control unit\u2019s state diagram from the transfer sequence', 'read a small machine\u2019s RTL description and say what the flow does with it', 'state honestly where each shelf book takes this machine'],
            ['dld-the-map-from-axioms-to-data-paths', 'dld-register-transfer-language', 'dld-memory-unit-logic-level'],
            ['cs-dld-mano-ch5', 'cs-dld-proglogic-census']),
}

CHAPTER_META = (10, 'the-synthesis-and-the-doorstep', 'The Synthesis and the Doorstep',
                "The closing synthesis: the whole map from axiom to register-transfer (one page from "
                "Huntington\u2019s postulates to a data path), the craft census (K-map groupings, counter design, "
                "timing analysis at gate-exam level), and the doorstep \u2014 Computer Organization and Architecture "
                "takes the register-level machine and builds the processor; Theory of Computation asks what such "
                "machines can never do.")

def strip_imports(text: str) -> str:
    lines = [ln for ln in text.splitlines() if not ln.startswith('import ')]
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

# ---- 2) assemble ch-10.ts (whole-chapter 3-of-3) ----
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
num10, slug10, title10, summary10 = CHAPTER_META
out.append(f'''export const chapter10: Chapter = {{
  number: {num10},
  slug: '{slug10}',
  title: '{title10}',
  summary:
    '{summary10}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-10.ts'
target.write_text(''.join(out))
print(f'ch-10.ts written: {len("".join(out)):,} bytes (whole-chapter 3-of-3)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh + BOOK CLOSE ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter10 } from './ch-10'" not in bt:
    bt = bt.replace("import { chapter9 } from './ch-09'",
                    "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'")
    print('book.ts: chapter10 import added')
m = re.search(r"  \{\n    number: 10,\n    slug: 'the-synthesis-and-the-doorstep',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter10,\n' + bt[m.end():]
    print('book.ts: planned ch.10 object replaced by chapter10 entry')
elif '  chapter10,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.10 object nor a chapter10 entry — unexpected state')
# refresh the STATUS header to the BOOK COMPLETE close
m = re.search(r" \* STATUS: chapters 1-9 COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
if m is None:
    m = re.search(r" \* STATUS: BOOK COMPLETE[^\n]*\n( \*   [^\n]*\n)*", bt)
if m is None:
    m = re.search(r" \* STATUS: IN-PROGRESS.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: BOOK COMPLETE (CS RUNS 16-33, 2026-12-01 to 2026-12-08) —\n"
              " *   all 10 chapters written: 'Binary Systems' 8/8, 'Boolean Algebra\n"
              " *   and Logic Gates' 5/5, 'Simplification of Boolean Functions' 5/5,\n"
              " *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'\n"
              " *   6/6, 'Sequential Logic' 5/5, 'Registers, Counters and the\n"
              " *   Memory Unit' 6/6, 'Asynchronous and Pulse-Mode Circuits' 4/4,\n"
              " *   'Programmable and Modern Logic' 4/4 and 'The Synthesis and\n"
              " *   the Doorstep' 3/3 = 52 lessons, ~430k words. The book is\n"
              " *   CLOSED; operating-systems ch.2 is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
# flip the book-level status to complete (if not already)
bt = re.sub(r"status: 'in-progress',", "status: 'complete',", bt, count=1)
book.write_text(bt)
print('book.ts: BOOK CLOSED — status complete, STATUS header rewritten (10/10 chapters, 52 lessons)')
