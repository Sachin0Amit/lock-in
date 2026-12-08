#!/usr/bin/env python3
"""assemble_cs31.py — CS RUN 31 chapter assembler for DLD ch.8
'Asynchronous and Pulse-Mode Circuits', WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4
(seats 8.1, 8.2, 8.3, 8.R authored in one run by the single-part swarm —
12 part files in two waves). Concatenates the 12 staged part files into
src/data/library/books/computer-science/digital-logic-design/ch-08.ts with
lesson exports + the chapter8 export (status 'complete', lessons 8.1..8.R,
plannedLessons []). Strips import lines; collision check over top-level
names. book.ts: wires the chapter8 import + entry (replacing the planned
object) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch08-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['81', '82', '83', '8R']
PARTS = {s: [f'part-dld{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 8 "Asynchronous and Pulse-Mode Circuits"
 * (whole-chapter 4-of-4: CS RUN 31, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the single-part swarm: twelve part files landed in
 * two waves, all green on first launch). The pins engine ALL GREEN first
 * (scripts/pins_dld8.py -> pins-dld8.txt): the SR-latch fundamental-mode
 * census (Y = S + R'y, the (0,0) double-stable memory column), the gated-D
 * census (Y = DE + yE'), the oscillation witness (Y = xy' with x=1, no
 * stable state), the 16-total-state census, the non-critical race witness
 * (both orders reach 11) and the critical witness (00 -> 10 vs 00 -> 01,
 * different stable states), the race-free coding a=00,b=01,d=11,c=10
 * versus the racing a-b at distance 2, the essential-hazard witness
 * (0 -> 1 -> 0 from one input change) with the 3-vs-1 delay-order cure,
 * the static-1 census [1,0,1] with the consensus cure yz redundant on all
 * 8 rows, the static-0 dual, the six-step analysis procedure, the
 * Y = S + Ey flagship census and the five-leg walk. Chapter 8 COMPLETE:
 * 8.1, 8.2, 8.3, 8.R = 44 lessons in the book. Chapter 9 "Programmable
 * and Modern Logic" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch6 (Mano, Digital Logic and Computer
 * Design, §6.1's asynchronous passages — the delay-as-memory block
 * diagram, the combinational-with-feedback framing, the instability
 * warning; the banked extract docs/research/dld-ch06-wip/mano-ch6-ref.txt)
 * and cs-dld-async-census (the canonical university Unit-IV arc on
 * asynchronous sequential circuits — fundamental mode, pulse mode, races,
 * race-free assignment, essential hazards, static/dynamic hazards; web
 * census, URLs logged in SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_dld8.py and closed per-lesson by the Z
 * census (verify-cs-dld-ch08.ts).
 */
'''

LESSON_META = {
    '81': ("lesson81", 'dld-designing-without-the-clock', '8.1',
           'Designing Without the Clock',
           ['the async block diagram: memory as time-delay devices in the feedback paths', 'the excitation-variable view: Y the excitation, y the secondary, stability iff Y = y', 'the total-state census: 2^n inputs x 2^m secondaries', 'the fundamental-mode contract: one input change at a time, only on a stable circuit', 'the SR latch as a fundamental-mode circuit: the memory column', 'the gated D latch at async level: Y = DE + yE′', 'the oscillation witness: a column with no stable state'],
           ['state the async block diagram and the combinational-with-feedback framing', 'label feedback paths and define stability cell by cell', 'count total states with the 2^n x 2^m census', 'recite the two fundamental-mode laws and the pulse-mode contrast', 'walk the SR-latch census column by column and name the memory column', 'prove the oscillation witness and connect it to 6.1’s race-around'],
           ['dld-flip-flops-triggering', 'dld-binary-codes-and-storage-registers', 'dld-boolean-algebra-axioms'],
           ['cs-dld-mano-ch6', 'cs-dld-async-census']),
    '82': ("lesson82", 'dld-races-essential-hazards', '8.2',
           'Races and the Essential Hazards',
           ['the race defined: two secondaries commanded to change simultaneously', 'non-critical versus critical: the order-sensitivity taxonomy', 'the two witnesses: both orders to 11 versus the diversion to different basins', 'the race-free assignment: adjacency at Hamming distance 1', 'the essential hazard: unequal delays along two paths from one input', 'the essential-hazard cure: make the affected path the longest', 'the combinational cousins: static-1, static-0 and dynamic hazards with the consensus cure'],
           ['define a race and explain why physical delay equality is impossible', 'classify a race from its two variable orders using the honest taxonomy', 'construct a race-free coding for a state-transition cycle', 'narrate the essential-hazard double transition and its delay-order cure', 'apply the consensus term to a static-1 hazard and prove its 8-row redundancy', 'state the static-0 dual and name the dynamic hazard'],
           ['dld-designing-without-the-clock', 'dld-state-reduction-assignment', 'dld-flip-flops-triggering'],
           ['cs-dld-mano-ch6', 'cs-dld-async-census']),
    '83': ("lesson83", 'dld-analysis-fundamental-mode', '8.3',
           'Analysis of Fundamental-Mode Circuits',
           ['the six-step analysis procedure: from labelled loops to the flow table', 'the flagship analysis: Y = S + Ey, the set-dominant gated cell', 'the stability census: the enabled-hold column with two stable states', 'the five-leg analysis walk read straight off the census', 'from transition table to flow table: naming states and merging rows', 'the output map and the Mealy/Moore honesty at async level', 'latches as the honest async subset: the sync cures for async diseases'],
           ['recite the six steps and map them to 6.2’s four instruments', 'build a transition table from an excitation equation and circle the stable cells', 'walk a census leg by leg and read each settlement', 'merge equivalent rows into a named flow table', 'audit a flow table for oscillation columns', 'explain why level-sensitive latches never belong in feedback paths'],
           ['dld-designing-without-the-clock', 'dld-races-essential-hazards', 'dld-analysis-sequential-circuits'],
           ['cs-dld-mano-ch6', 'cs-dld-async-census']),
    '8R': ("lesson8R", 'dld-unit-8-completion-review', '8.R',
           'Unit 8 Completion Review',
           ['the unit census: three seats, three engine-verified flagships', 'the concept map: clocked flip-flop to the async view to the race problem to the analysis discipline to the honest verdict', 'the three bloodlines: instability, coding, census', 'the honest trades recap: clocked versus clockless, fundamental versus pulse, coding versus delay control', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: forgettables against keepers', 'the doorstep: programmable logic, handshakes and arbiters'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name the bridge each edge carries', 'trace the three bloodlines through the unit and into the shelf', 'take the ten-question self-test cold and grade against the pinned witnesses', 'schedule the week: drill the race taxonomy and the essential-hazard cause, keep the censuses'],
           ['dld-designing-without-the-clock', 'dld-races-essential-hazards', 'dld-analysis-fundamental-mode'],
           ['cs-dld-mano-ch6', 'cs-dld-async-census']),
}

CHAPTER_META = (8, 'asynchronous-circuits', 'Asynchronous and Pulse-Mode Circuits',
                "Designing without the clock: asynchronous circuits and their timing hazards (races and the essential hazard census), "
                "analysis of asynchronous fundamental-mode circuits, pulse-mode design, and the honest engineering trade — why the "
                "synchronous discipline won, and where asynchronous still earns its keep.")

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

# ---- 2) assemble ch-08.ts (whole-chapter 4-of-4) ----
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
num8, slug8, title8, summary8 = CHAPTER_META
out.append(f'''export const chapter8: Chapter = {{
  number: {num8},
  slug: '{slug8}',
  title: '{title8}',
  summary:
    '{summary8}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-08.ts'
target.write_text(''.join(out))
print(f'ch-08.ts written: {len("".join(out)):,} bytes (whole-chapter 4-of-4)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter8 } from './ch-08'" not in bt:
    bt = bt.replace("import { chapter7 } from './ch-07'",
                    "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'")
    print('book.ts: chapter8 import added')
m = re.search(r"  \{\n    number: 8,\n    slug: 'asynchronous-circuits',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter8,\n' + bt[m.end():]
    print('book.ts: planned ch.8 object replaced by chapter8 entry')
elif '  chapter8,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.8 object nor a chapter8 entry — unexpected state')
m = re.search(r" \* STATUS: chapters 1-[78] COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-8 COMPLETE (CS RUNS 16-31, 2026-12-01 to\n"
              " *   2026-12-08): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
              " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5,\n"
              " *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'\n"
              " *   6/6, 'Sequential Logic' 5/5, 'Registers, Counters and the\n"
              " *   Memory Unit' 6/6 and 'Asynchronous and Pulse-Mode Circuits'\n"
              " *   4/4 (whole-chapter open-and-close by RUN 31) = 45 lessons.\n"
              " *   Chapter 9 'Programmable and Modern Logic' is next per the CS\n"
              " *   lane pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (8-of-10 chapters, 45 lessons)')
