#!/usr/bin/env python3
"""assemble_cs30.py — CS RUN 30 chapter assembler for DLD ch.7 'Registers,
Counters and the Memory Unit', WHOLE-CHAPTER OPEN-AND-CLOSE 6-of-6 (seats
7.1, 7.2, 7.3, 7.4, 7.5, 7.R all authored in one run by the single-part
swarm — 18 part files in waves 1-4). Concatenates the 18 staged part files
into src/data/library/books/computer-science/digital-logic-design/ch-07.ts
with lesson exports + the chapter7 export (status 'complete', lessons
7.1..7.R, plannedLessons []). Strips import lines (the import-type lines AND
the one sibling import in part-dld75-b — assembly order puts part a's
definition above part b's call, so the file stays self-contained);
collision check over top-level names. book.ts: wires the chapter7 import +
entry (replacing the planned object) and refreshes the STATUS header.
Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch07-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['71', '72', '73', '74', '75', '7R']
PARTS = {s: [f'part-dld{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 7 "Registers, Counters and the Memory
 * Unit" (whole-chapter 6-of-6: CS RUN 30, 2026-12-08 - opened at lesson 1
 * and closed in one run by the single-part swarm: eighteen part files
 * landed in waves 1-4, with two gateway-timeout seats re-launched clean
 * (7.1-a's file landed before its report timed out; 7.2-b re-authored
 * whole). The pins engine ALL GREEN first (scripts/pins_dld7.py ->
 * pins-dld7.txt): the 32-row parallel-load mux census, the shift-register
 * witness 1011 (0000->1000->1100->0110->1011), the circulation law and the
 * serial-transfer traces, the 64-row universal-register census, the serial
 * adder (0111+0011=1010, carries 1,1,1,0) with the overflow witness
 * 1011+0110=10001, the ripple 16/16 census with the four-fall witness
 * 0111->1000, the 200-vs-70 ns timing law, the BCD ripple walk with the
 * 1010 transient, the synchronous T law, the up-down censuses, the BCD
 * synchronous D-quartet (D0=Q0', D1=Q3'(Q1 XOR Q0), D2=Q2 XOR (Q1Q0),
 * D3=Q3Q0'+Q2Q1Q0) with the two-pulse self-correction, the load/RCO
 * witness, the RAM-cell 8-row census, the 4x3 write/read witness, the
 * 2^k and 2^k.k laws, the 8-chip 16Kx8 expansion (14=12+2, 131,072 bits),
 * the coincident-current law, the four-shift distinction on 1011, the
 * 2's-complement route, the doubling program with the truncation witness,
 * the ring/orbit census 1,1,2,4,4,4, the Johnson 8-state walk and two-orbit
 * census, the boundary decode table with the uniform-state honesty, the
 * 3-bit mod-6 Johnson with the 010<->101 trap and forced reset, the duty
 * and frequency-division censuses. Chapter 7 COMPLETE: 7.1, 7.2, 7.3, 7.4,
 * 7.5, 7.R = 41 lessons in the book. Chapter 8 "Asynchronous and
 * Pulse-Mode Circuits" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-mano-ch7 (Mano, Digital Logic and Computer
 * Design, ch.7 'Registers, Counters, and the Memory Unit' - Drive cs-14,
 * real book; extract docs/research/dld-ch07-wip/mano-ch7-ref.txt, PDF
 * pp.242-285 = book pp.229-270, 3,403 lines) and cs-dld-nptel-seq (NPTEL
 * 'Digital Circuits and Systems', Prof. S. Srinivasan, IIT Madras, course
 * 117106086, the banked sequential census incl. L27-L29 up/down counters
 * and shift registers - internet, logged in SOURCE_LOG.md) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld7.py and closed per-lesson by the Z census
 * (verify-cs-dld-ch07.ts).
 */
'''

LESSON_META = {
    '71': ("lesson71", 'dld-register-family-shift-registers', '7.1',
           'The Register Family and Shift Registers',
           ['the register as a bank of flip-flops plus the gates that effect their transition', 'the latch-versus-register honesty: pulse duration versus pulse transition', 'the parallel-load mux law $d = L \\cdot I + L′ \\cdot Q$ on the 32-row census', 'the shift-register chain and the witness word 1011 fed LSB-first', 'serial transfer with the circulation law: the sender rotates home after n pulses', 'the universal register: hold, shift-right, shift-left, parallel load behind two select lines', 'the serial adder flagship: one full adder plus one carry flip-flop'],
           ['state the broadest register definition and the latch-versus-register distinction', 'derive the parallel-load mux law and verify it on the 32-row census', 'trace the witness word 1011 through a zeroed shift register pulse by pulse', 'narrate a serial transfer and prove the circulation law restores the sender', 'run the universal register through all four modes on the pinned witness trace', 'walk the serial adder on 0111+0011 and read the overflow witness on 1011+0110'],
           ['dld-flip-flops-triggering', 'dld-gate-census-ic-families', 'dld-binary-codes-and-storage-registers'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
    '72': ("lesson72", 'dld-ripple-versus-synchronous-counters', '7.2',
           'Counters: Ripple versus Synchronous',
           ['the counter defined: a register that walks a predetermined sequence', 'the ripple family: neighbour-clocked flip-flops and the four-fall witness', 'the ripple timing law: 4 x 50 ns = 200 ns versus the synchronous 70 ns', 'the BCD ripple counter: the 10-state cycle and the 1010 transient', 'the synchronous family: the T law and the up-down censuses', 'the BCD synchronous D-quartet with the two-pulse self-correction', 'parallel-load counters and the ripple-carry output'],
           ['define the two counter families and their honest trade', 'trace the 16/16 ripple census and narrate the four-fall witness 0111 to 1000', 'compute worst-case settling for ripple and synchronous routes', 'wire and audit the BCD ripple decode-and-clear including its transient', 'derive the up-down T law and run the mixed-mode witness', 'verify the BCD D-quartet on 10/10 transitions and audit the six unused codes'],
           ['dld-register-family-shift-registers', 'dld-flip-flops-triggering', 'dld-counter-design-procedure'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
    '73': ("lesson73", 'dld-memory-unit-logic-level', '7.3',
           'The Memory Unit at Logic Level',
           ['operational versus storage registers; the memory unit as banked storage', 'RAM honestly named read-write memory; the ROM distinction', 'the binary cell: the 8-row census on select, input and state', 'the address law 2^k and the decoder literal law 2^k times k', 'the 4x3 RAM flagship: write then read back in any order', 'the expansion flagship: 16Kx8 from 4Kx4 chips (8 chips, 14 = 12 + 2)', 'the coincident-current law of the magnetic-core honesty'],
           ['state the two-control-two-register interface (MAR, MBR, read, write)', 'derive the binary-cell census and the shared-select economy', 'size the address bits and decoder literals for the pinned word counts', 'walk the 4x3 write-then-read witness address by address', 'compute the 16Kx8 expansion on both bit ledgers', 'explain the core plane and its destructive read with the rewrite cycle'],
           ['dld-rom-pla-logic-as-memory', 'dld-decoders-encoders', 'dld-register-family-shift-registers'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
    '74': ("lesson74", 'dld-register-transfer-language', '7.4',
           'Register-Transfer: the Machine Language of Design',
           ['the notation wall: why logic diagrams stop communicating', 'the statement grammar: control function, colon, microoperation', 'the timing law: an operation fires at a clock pulse when its control is 1', 'the shared bus and the multiplexer select census', 'the microoperation triad: arithmetic, logic, shift', 'the four-shift distinction: the wrap bit is the whole difference', 'the doubling program and the truncation-overflow witness'],
           ['read a register-transfer statement aloud with its two-clause timing semantics', 'apply the grammar census to name registers and conditional transfers', 'price the bus economy against private wiring', 'execute the arithmetic census including the 2’s-complement subtraction route', 'distinguish shl, shr, cil and cir on the witness word 1011', 'trace the two-line doubling program and name the overflow flag'],
           ['dld-register-family-shift-registers', 'dld-complements-and-signed-representation', 'dld-adders-subtractors'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
    '75': ("lesson75", 'dld-modulo-n-counter-timing', '7.5',
           'Modulo-n counter: a timing example',
           ['the timing-signal problem: one-interval, distinguishable, repeating phases', 'the ring counter: the circulating 1 and the zero-decoder economy', 'the lockout defect: rotation preserves weight, the 6-orbit census', 'the Johnson switch-tail: 2n states and the two-orbit census', 'the boundary decode table and the uniform-state honesty', 'the 3-bit mod-6 Johnson: the odd-n trap and the forced reset', 'word-time, duty and the frequency-division census'],
           ['state the three requirements of a timing signal', 'trace the ring counter and audit its orbit census', 'trace the Johnson walk and name its two-orbit lockout duty', 'build the boundary decode table and the four-literal uniform decodes', 'design the 3-bit mod-6 Johnson end to end with its correction', 'compute the duty and frequency-division censuses for a counter'],
           ['dld-ripple-versus-synchronous-counters', 'dld-decoders-encoders', 'dld-counter-design-procedure'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
    '7R': ("lesson7R", 'dld-unit-7-completion-review', '7.R',
           'Unit 7 Completion Review',
           ['the unit census: five seats, five engine-verified flagships', 'the concept map: flip-flop to register to counter to memory to language to timing', 'the three bloodlines: register, decode, lockout', 'the honest trades recap: ripple versus sync, serial versus parallel, ring versus Johnson', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: forgettables against keepers', 'the doorstep: asynchronous circuits, HDL, the register-transfer machine'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name the bridge each edge carries', 'trace the three bloodlines through the unit and into the shelf', 'take the ten-question self-test cold and grade against the pinned witnesses', 'schedule the week: drill the decode table and expansion arithmetic, keep the traces'],
           ['dld-register-family-shift-registers', 'dld-ripple-versus-synchronous-counters', 'dld-memory-unit-logic-level', 'dld-register-transfer-language', 'dld-modulo-n-counter-timing'],
           ['cs-dld-mano-ch7', 'cs-dld-nptel-seq']),
}

CHAPTER_META = (7, 'registers-counters-memory', 'Registers, Counters and the Memory Unit',
                "The register family (shift registers, universal registers, the ripple-versus-synchronous counter census and their timing), "
                "the memory unit at logic level (RAM cells, memory arrays, read/write cycles), and the register-transfer language that "
                "describes machines moving data — the doorstep to Computer Organization and Architecture.")

def strip_imports(text: str) -> str:
    # strip import-type lines AND sibling imports (assembly order resolves them)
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

# ---- 2) assemble ch-07.ts (whole-chapter 6-of-6) ----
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
num7, slug7, title7, summary7 = CHAPTER_META
out.append(f'''export const chapter7: Chapter = {{
  number: {num7},
  slug: '{slug7}',
  title: '{title7}',
  summary:
    '{summary7}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-07.ts'
target.write_text(''.join(out))
print(f'ch-07.ts written: {len("".join(out)):,} bytes (whole-chapter 6-of-6)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter7 } from './ch-07'" not in bt:
    bt = bt.replace("import { chapter6 } from './ch-06'",
                    "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'")
    print('book.ts: chapter7 import added')
# replace the inline planned ch.7 object with the chapter7 entry
m = re.search(r"  \{\n    number: 7,\n    slug: 'registers-counters-memory',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter7,\n' + bt[m.end():]
    print('book.ts: planned ch.7 object replaced by chapter7 entry')
elif '  chapter7,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.7 object nor a chapter7 entry — unexpected state')
# refresh the STATUS header
m = re.search(r" \* STATUS: chapters 1-[67] COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-7 COMPLETE (CS RUNS 16-30, 2026-12-01 to\n"
              " *   2026-12-08): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
              " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5,\n"
              " *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'\n"
              " *   6/6, 'Sequential Logic' 5/5 and 'Registers, Counters and the\n"
              " *   Memory Unit' 6/6 (whole-chapter open-and-close by RUN 30) = 41\n"
              " *   lessons. Chapter 8 'Asynchronous and Pulse-Mode Circuits' is\n"
              " *   next per the CS lane pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (7-of-10 chapters, 41 lessons)')
