#!/usr/bin/env python3
"""assemble_cs29.py — CS RUN 29 chapter assembler for DLD ch.6 'Sequential
Logic', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 6.1, 6.2, 6.3, 6.4, 6.R all
authored in one run by the single-part swarm — 15 part files, waves 1-3 +
4 re-authored parts). Concatenates the 15 staged part files into
src/data/library/books/computer-science/digital-logic-design/ch-06.ts with
lesson exports + the chapter6 export (status 'complete', lessons 6.1..6.R,
plannedLessons []). Strips import-type lines; collision check over top-level
names. book.ts: wires the chapter6 import + entry (replacing the planned
object) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch06-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['61', '62', '63', '64', '6R']
PARTS = {s: [f'part-dld{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 6 "Sequential Logic" (whole-chapter
 * 5-of-5: CS RUN 29, 2026-12-07 — opened at lesson 1 and closed in one run
 * by the single-part swarm: fifteen part files landed in waves 1-3 plus a
 * four-part re-authoring wave after a sandbox incident lost seat 6.1 and
 * 6.2b; the orchestrator authored part-dld62-a itself after repeated
 * gateway timeouts on that seat. The pins engine ALL GREEN first
 * (scripts/pins_dld6.py -> pins-dld6.txt): the latch fixed-point laws,
 * the characteristic censuses, the 8-route conversion census, the
 * race-around witness, the double-1 detector (DA=xB, DB=x, y=xB), the
 * XOR machine (JA=KA=x, JB=KB=A), the 6-to-4 reduction that saves a
 * flip-flop, the 3/140/420/840 orbit census, the 15/10/13 pricing table,
 * the 16/16 T law, the reflected-Gray 6-state JK counter (J2=Q1Q0,
 * K2=Q1'Q0', J1=Q0, K1=Q1Q0', J0=Q2', K0=Q2Q1) with one-pulse
 * self-correction 010->001 and 101->111, and its D-route trio. Chapter 6
 * COMPLETE: 6.1, 6.2, 6.3, 6.4, 6.R = 35 lessons in the book. Chapter 7
 * "Registers, Counters and the Memory Unit" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch6 (Mano, Digital Logic and Computer
 * Design, ch.6 'Synchronous Sequential Logic' — Drive cs-14, real book;
 * extract docs/research/dld-ch06-wip/mano-ch6-ref.txt, PDF pp.192-241 =
 * book pp.178-227, 4,913 lines) and cs-dld-nptel-seq (NPTEL 'Digital
 * Circuits and Systems', Prof. S. Srinivasan, IIT Madras, course
 * 117106086, lectures L23-L34 + L41-L43 sequential census — internet,
 * logged in SOURCE_LOG.md) — both logged in docs/project/SOURCE_LOG.md.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld6.py and
 * closed per-lesson by the Z census (verify-cs-dld-ch06.ts).
 */
'''

LESSON_META = {
    '61': ("lesson61", 'dld-flip-flops-triggering', '6.1',
           'Flip-Flops and Their Triggering',
           ['the memoryless ceiling: why combinational machines cannot remember', 'the sequential block diagram: combinational circuit plus memory elements plus the feedback path', 'the SR latch from cross-coupled NOR and NAND gates and its forbidden pair', 'the clocked family census: RS, D, JK and T characteristic tables and equations', 'the race-around condition and its three cures: pulse-width discipline, master-slave, edge triggering', 'direct asynchronous preset and clear: the master-reset ritual', 'the 8-route flip-flop conversion census: gate by Q or feed the XOR'],
           ['state the sequential block diagram and define state, synchronous and asynchronous', 'derive the SR latch census on all 4 input pairs and explain the forbidden pair and the release race', 'derive all four characteristic equations from their tables (RS S+R′Q with SR=0, JK JQ′+K′Q on 8 rows, D, T XOR)', 'explain the race-around condition and how master-slave and edge-triggered constructions each kill it', 'use direct inputs to force an initial state on all 8 (J,K,CP) combinations', 'derive all 8 conversion wirings between the SR, JK, D and T families'],
           ['dld-gate-census-ic-families', 'dld-nand-nor-implementation', 'dld-rom-pla-logic-as-memory'],
           ['cs-dld-mano-ch6', 'cs-dld-nptel-seq']),
    '62': ("lesson62", 'dld-analysis-sequential-circuits', '6.2',
           'Analysis of Clocked Sequential Circuits',
           ['analysis as design run backwards: the four instruments', 'the double-1 detector flagship DA=xB, DB=x, y=xB and its 8-row state table', 'the state diagram with input/output edge labels and the Mealy reading', 'state equations as minterm censuses over (A,B,x)', 'the XOR machine JA=KA=x, JB=KB=A: A(t+1) = x XOR A', 'the two-letter flip-flop input function convention', 'Mealy versus Moore: the 3-state re-encode and the one-clock shift', 'unreachable states as synthesis don’t-cares'],
           ['state the census law (m flip-flops and n inputs give 2^m rows and 2^n columns)', 'derive the detector state table on all 8 rows and read its run-of-1s law', 'translate between state table, state diagram and state equations in both directions', 'analyse a JK machine by substituting its input functions into the characteristic equation', 're-encode a Mealy detector as a Moore machine and predict the one-clock output shift', 'identify unreachable states and state when their rows are don’t-cares'],
           ['dld-flip-flops-triggering', 'dld-canonical-standard-forms', 'dld-map-method-two-three-vars'],
           ['cs-dld-mano-ch6', 'cs-dld-nptel-seq']),
    '63': ("lesson63", 'dld-state-reduction-assignment', '6.3',
           'State Reduction and Assignment',
           ['the two independent cost levers: fewer states and smarter codes', 'the equivalence law and the partition-refinement procedure', 'the 6-to-4 reduction flagship that actually removes a flip-flop', 'the excitation tables of the RS, JK, D and T families (the designer’s reverse gear)', 'the assignment-orbit census: 3, 140, 420, 840 distinct assignments', 'the 15/10/13 pricing table: the coding IS logic', 'unused codes after assignment as don’t-cares with an audit duty'],
           ['state the equivalence law and refine a partition to stability', 'merge equivalent states and verify the reduction on a witness input sequence', 'count the distinct assignments with N!/((N-S)!*2^m*m!)', 'price a reduced machine under D flip-flops for all canonical assignments and pick the winner', 'derive all four excitation tables from the characteristic tables', 'explain when unused codes are don’t-cares and what the audit must check'],
           ['dld-analysis-sequential-circuits', 'dld-map-method-two-three-vars', 'dld-dont-cares-tabulation-method'],
           ['cs-dld-mano-ch6', 'cs-dld-nptel-seq']),
    '64': ("lesson64", 'dld-counter-design-procedure', '6.4',
           'The Counter Design Procedure',
           ['the condensed design procedure as the sequential twin of 4.1’s six-step discipline', 'the 4-bit binary counter canon and the T law TAk = product of all lower bits (16/16)', 'the reflected-Gray 6-state counter flagship with JK flip-flops', 'the six winning equations J2=Q1Q0, K2=Q1′Q0′, J1=Q0, K1=Q1Q0′, J0=Q2′, K0=Q2Q1 (10 literals, zero inverters)', 'self-correction and lockout: the one-pulse witnesses 010->001 and 101->111', 'the D-route trio and the honest 13-vs-10 comparison', 'the mod-N flip-flop census m = ceil(log2 N)'],
           ['run the full procedure from word specification to logic diagram', 'derive the T law and verify it on all 16 transitions of a 4-bit counter', 'build the excitation table of the reflected-Gray counter and read the six maps to the winning equations', 'audit the unused states of any chosen cover and redesign if lockout appears', 'compare the JK and D routes honestly by literal count', 'size a mod-N counter with m = ceil(log2 N) and book its unused-state ledger'],
           ['dld-state-reduction-assignment', 'dld-design-procedure-discipline', 'dld-dont-cares-tabulation-method'],
           ['cs-dld-mano-ch6', 'cs-dld-nptel-seq']),
    '6R': ("lesson6R", 'dld-unit-6-completion-review', '6.R',
           'Unit 6 Completion Review',
           ['the unit census: five seats, five engine-verified flagships', 'the concept map: latch to characteristic table to state equation to design pipeline', 'the XOR bloodline from 4.5 through the checkerboard to the reflected-Gray cycle', 'the don′t-care craft across 3.4, unused codes and unused states', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: two forgettables against two keepers', 'the doorstep to registers, counters and the memory unit'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name the bridge each edge carries', 'take the ten-question self-test cold and grade yourself against the pinned witnesses', 'schedule the week: drill the conversion census and the pricing table, keep the detector and the Gray cycle'],
           ['dld-flip-flops-triggering', 'dld-analysis-sequential-circuits', 'dld-state-reduction-assignment', 'dld-counter-design-procedure'],
           ['cs-dld-mano-ch6', 'cs-dld-nptel-seq']),
}

CHAPTER_SUMMARY = ("Circuits that remember: flip-flops (SR, JK, D, T) and their triggering (edge versus level, the race "
                   "problem), analysis of clocked sequential circuits (state tables and diagrams), state reduction and "
                   "assignment, excitation tables, and the design procedure for counters — the craft that lifts machines "
                   "from calculators to state-keepers.")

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

# ---- 2) assemble ch-06.ts (whole-chapter 5-of-5) ----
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
out.append(f'''export const chapter6: Chapter = {{
  number: 6,
  slug: 'sequential-logic',
  title: 'Sequential Logic',
  summary:
    '{CHAPTER_SUMMARY}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-06.ts'
target.write_text(''.join(out))
print(f'ch-06.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter6 } from './ch-06'" not in bt:
    bt = bt.replace("import { chapter5 } from './ch-05'",
                    "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'")
    print('book.ts: chapter6 import added')
# replace the inline planned ch.6 object with the chapter6 entry
m = re.search(r"  \{\n    number: 6,\n    slug: 'sequential-logic',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter6,\n' + bt[m.end():]
    print('book.ts: planned ch.6 object replaced by chapter6 entry')
elif '  chapter6,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.6 object nor a chapter6 entry — unexpected state')
# refresh the STATUS header
m = re.search(r" \* STATUS: (IN-PROGRESS - )?chapters 1-[56] COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-6 COMPLETE (CS RUNS 16-29, 2026-12-01 to\n"
              " *   2026-12-07): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
              " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5,\n"
              " *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'\n"
              " *   6/6 and 'Sequential Logic' 5/5 (whole-chapter open-and-close\n"
              " *   by RUN 29) = 35 lessons. Chapter 7 'Registers, Counters and\n"
              " *   the Memory Unit' is next per the CS lane pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (6-of-10 chapters, 35 lessons)')
