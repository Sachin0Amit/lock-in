#!/usr/bin/env python3
"""assemble_cs32.py — CS RUN 32 chapter assembler for DLD ch.9
'Programmable and Modern Logic', WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4
(seats 9.1, 9.2, 9.3, 9.R authored in one run by the swarm — 12 part files
across two waves). Concatenates the 12 staged part files into
src/data/library/books/computer-science/digital-logic-design/ch-09.ts with
lesson exports + the chapter9 export (status 'complete', lessons 9.1..9.R,
plannedLessons []). Strips import lines; collision check over top-level
names. book.ts: wires the chapter9 import + entry (replacing the planned
object) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/dld-ch09-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = ['91', '92', '93', '9R']
PARTS = {s: [f'part-dld{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 9 "Programmable and Modern Logic"
 * (whole-chapter 4-of-4: CS RUN 32, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: twelve part files across two waves, all
 * green). The pins engine ALL GREEN first (scripts/pins_dld9.py ->
 * pins-dld9.txt): the LUT law (2-LUT: 4 bits, 4-LUT: 16 bits, 6-LUT: 64
 * bits) with the mux-tree readout census (15/63 muxes) and the function
 * census (2^(2^k): 65,536 functions of 4 variables), the fracturable pair,
 * the small-PLA flagship (F1 = A·B + A'C, F2 = A' + B'C — 4 distinct PTs,
 * the 3-in x 5-PT x 2-out census) beside the banked 82S100 16 x 48 x 8,
 * the standards census (Verilog 1364-2005 + the 1364.1-2002 synthesis
 * subset, SystemVerilog 1800, VHDL 1076), the register and counter
 * flagships (4 D-FFs; D0 = Q0', D1 = Q1 XOR Q0, D2 = Q2 XOR (Q1·Q0)), the
 * 7-station synthesis flow, the 2-LUT full-adder slice, the 64-LUT
 * depth-32 ripple flagship, the 5-state/3-FF encoding, the 18.0 ns timing
 * budget and the verification census (testbench, coverage, equivalence,
 * STA, gate-level). Chapter 9 COMPLETE: 9.1, 9.2, 9.3, 9.R = 49 lessons
 * in the book. Chapter 10 "The Synthesis and the Doorstep" is next per
 * the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-proglogic-census (the programmable-logic /
 * HDL / synthesis-flow web census — the LUT law, the standards roster, the
 * 7-station flow, the open-tool roster; URLs logged in SOURCE_LOG.md) and
 * cs-dld-mano-ch5 (Mano, Digital Logic and Computer Design, the banked
 * ch.5 extract: the PLA program-table discipline and the 82S100 array).
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld9.py and
 * closed per-lesson by the Z census (verify-cs-dld-ch09.ts).
 */
'''

LESSON_META = {
    '91': ("lesson91", 'dld-hardware-description-languages', '9.1',
           'Hardware Description Languages: the RTL Idea',
           ['the RTL idea: registers and the combinational clouds between them, written as code', 'the standards census: Verilog IEEE 1364 with the 1364.1 synthesis subset, SystemVerilog IEEE 1800, VHDL IEEE 1076', 'the three description styles: structural, dataflow, behavioural', 'the register flagship: a 4-bit register with synchronous reset inferred as 4 D flip-flops', 'the counter flagship: the 3-bit up counter\u2019s next-state equations re-derived from code', 'the two readers: simulator and synthesiser, the synthesizable-subset law', 'HDL as specification, not program'],
           ['state the RTL trio and match it to 7.4\u2019s register-transfer notation', 'classify an HDL excerpt as structural, dataflow or behavioural', 'read a posedge block and count the flip-flops it infers', 'derive the counter next-state equations from the always block', 'separate the synthesizable subset from simulation-only constructs', 'explain why an HDL is a specification of hardware, not a program'],
           ['dld-flip-flops-triggering', 'dld-counter-design-procedure', 'dld-register-transfer-language'],
           ['cs-dld-proglogic-census', 'cs-dld-mano-ch5']),
    '92': ("lesson92", 'dld-from-pla-to-fpga', '9.2',
           'From PLA to FPGA: the Programmable Ladder',
           ['the PLA: programmable AND plane and programmable OR plane, the shared product-term economy', 'the 82S100 census: 16 inputs x 48 product terms x 8 outputs', 'the PAL trade: programmable AND, fixed OR — faster, cheaper, no sharing', 'the CPLD: PAL macrocell blocks plus a programmable interconnect', 'the LUT law: a k-input LUT holds 2^k configuration bits read by 2^k − 1 muxes', 'the FPGA fabric: LUT and flip-flop elements, routing sea, IO blocks, block RAM and DSP', 'the fracturable pair: two 4-LUTs and a mux cover any 5-input function', 'the ladder census: which rung still wins which job'],
           ['program a small PLA from a two-output function pair and count the distinct product terms', 'state the PAL trade against the PLA in one sentence each way', 'place the CPLD between the PAL and the FPGA on the ladder', 'compute LUT bit counts and mux-tree sizes with the 2^k laws', 'trace a LUT readout for one input combination', 'walk the ladder census table rung by rung'],
           ['dld-rom-pla-logic-as-memory', 'dld-multiplexers-data-selector', 'dld-memory-unit-logic-level'],
           ['cs-dld-proglogic-census', 'cs-dld-mano-ch5']),
    '93': ("lesson93", 'dld-synthesis-flow-verification', '9.3',
           'The Synthesis Flow and Verification Craft',
           ['the 7-station flow: elaboration, synthesis, technology mapping, placement, routing, static timing, bitstream', 'the arithmetic of mapping: the full adder as a one-bit 2-LUT slice', 'the ripple flagship: 64 LUTs at carry depth 32', 'the timing budget: 32 stages x 0.5 ns + 1.2 + 0.8 = 18.0 ns', 'the verification census: testbench, coverage, equivalence, static timing, gate-level simulation', 'the open-tool roster: Yosys, nextpnr, Verilator, Icarus Verilog', 'mappings followed by verifiers: the flow as a chain of proof obligations'],
           ['recite the seven stations and name each station\u2019s verifier', 'map a full adder onto two 4-LUTs by hand', 'scale the LUT count and carry depth for n-bit ripple adders', 'compute the timing budget of a ripple chain and state the pipelining trade', 'write a testbench skeleton for the counter flagship', 'distinguish what the simulator proves from what equivalence and static timing prove'],
           ['dld-hardware-description-languages', 'dld-from-pla-to-fpga', 'dld-analysis-sequential-circuits'],
           ['cs-dld-proglogic-census', 'cs-dld-mano-ch5']),
    '9R': ("lesson9R", 'dld-unit-9-completion-review', '9.R',
           'Unit 9 Completion Review',
           ['the unit census: three seats, three engine-verified flagships', 'the concept map: notation to code to fabric to bitstream', 'the three bloodlines: abstraction, economics, verification', 'the honest trades recap: hand-drawn versus synthesised, PLA sharing versus PAL speed, ripple depth versus pipeline', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition week plan', 'the doorstep: ch.10\u2019s whole-book map and COA\u2019s data path'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'trace the three bloodlines through the unit and into the shelf', 'take the ten-question self-test cold and grade honestly', 'schedule the week\u2019s drills against the censuses'],
           ['dld-hardware-description-languages', 'dld-from-pla-to-fpga', 'dld-synthesis-flow-verification'],
           ['cs-dld-proglogic-census', 'cs-dld-mano-ch5']),
}

CHAPTER_META = (9, 'programmable-and-modern-logic', 'Programmable and Modern Logic',
                "The modern arc the classic chapters door into: hardware description languages (Verilog/VHDL structure and the RTL idea), "
                "the programmable ladder from PLA/PAL to CPLD and FPGA (the look-up-table idea), the synthesis flow, and a census of how real "
                "digital products are built today — with the logic-verification craft named.")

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

# ---- 2) assemble ch-09.ts (whole-chapter 4-of-4) ----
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
num9, slug9, title9, summary9 = CHAPTER_META
out.append(f'''export const chapter9: Chapter = {{
  number: {num9},
  slug: '{slug9}',
  title: '{title9}',
  summary:
    '{summary9}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-09.ts'
target.write_text(''.join(out))
print(f'ch-09.ts written: {len("".join(out)):,} bytes (whole-chapter 4-of-4)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter9 } from './ch-09'" not in bt:
    bt = bt.replace("import { chapter8 } from './ch-08'",
                    "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'")
    print('book.ts: chapter9 import added')
m = re.search(r"  \{\n    number: 9,\n    slug: 'programmable-and-modern-logic',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter9,\n' + bt[m.end():]
    print('book.ts: planned ch.9 object replaced by chapter9 entry')
elif '  chapter9,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.9 object nor a chapter9 entry — unexpected state')
m = re.search(r" \* STATUS: chapters 1-8 COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
if m is None:
    m = re.search(r" \* STATUS: chapters 1-9 COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-9 COMPLETE (CS RUNS 16-32, 2026-12-01 to\n"
              " *   2026-12-08): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
              " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5,\n"
              " *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'\n"
              " *   6/6, 'Sequential Logic' 5/5, 'Registers, Counters and the\n"
              " *   Memory Unit' 6/6, 'Asynchronous and Pulse-Mode Circuits' 4/4\n"
              " *   and 'Programmable and Modern Logic' 4/4 (whole-chapter\n"
              " *   open-and-close by RUN 32) = 49 lessons. Chapter 10 'The\n"
              " *   Synthesis and the Doorstep' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (9-of-10 chapters, 49 lessons)')
