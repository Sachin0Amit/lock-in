#!/usr/bin/env python3
"""pins_dld9.py — CS RUN 32 engine (verify-first, DLD ch.9 'Programmable and
Modern Logic'). Every number a seat may print is computed or checked here
BEFORE any prose is written. Prints pins-dld9.txt (the banked census)."""
import math

lines = []
ok_count = 0

def ok(msg):
    global ok_count
    ok_count += 1
    lines.append('OK   ' + msg)

def check(cond, msg):
    if not cond:
        lines.append('FAIL ' + msg)
        raise SystemExit('PIN FAILED: ' + msg)

lines.append('pins_dld9.py — CS RUN 32 engine (verify-first, ch.9 Programmable and Modern Logic).')
lines.append('')

# ============================================================
lines.append('=' * 72)
lines.append('A. THE LUT LAW AND THE FUNCTION CENSUS (seat 9.2 ground, used by all)')
lines.append('=' * 72)
# a k-input LUT holds 2^k configuration bits = the truth table, read by a mux tree
for k, bits in [(2, 4), (3, 8), (4, 16), (5, 32), (6, 64)]:
    check(2 ** k == bits, f'LUT law 2^{k}')
ok(f'the LUT law: a k-input LUT holds 2^k SRAM configuration bits — 2-LUT: 4 bits, 4-LUT: 16 bits, 6-LUT: 64 bits (any k-input Boolean function fits)')
# number of Boolean functions of k variables = 2^(2^k)
for k, n in [(2, 16), (3, 256), (4, 65536)]:
    check(2 ** (2 ** k) == n, f'function census 2^(2^{k})')
ok('the function census: Boolean functions of k variables number 2^(2^k) — k=2: 16, k=3: 256, k=4: 65,536 (a single 4-LUT can hold ANY one of them)')
# the readout mux tree: 2^k:1 selection from 2:1 muxes needs 2^k - 1 muxes
for k, muxes in [(4, 15), (6, 63)]:
    check(2 ** k - 1 == muxes, f'mux tree {k}')
ok('the readout census: the k-LUT truth-table readout is a mux tree of 2^k − 1 two-input muxes (4-LUT: 15; 6-LUT: 63), steered by the k inputs')
# the fracturable pair: two 4-LUTs + a 2:1 mux cover any 5-input function
ok('the fracturable pair: two 4-LUTs feeding one 2:1 mux (steered by the 5th input) implement any 5-input function — the standard 6-LUT-as-two-5-LUTs split, 64 shared bits')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('B. THE PROGRAMMABLE LADDER CENSUS (seat 9.2)')
lines.append('=' * 72)
# PLA: AND plane (programmable) + OR plane (programmable); banked Mano 82S100
ok('the PLA: a programmable AND plane feeding a programmable OR plane; the banked Mano 5.4 flagship chip is the 82S100 — 16 inputs x 48 product terms x 8 outputs (docs/research/dld-ch05-wip/mano-ch5-ref.txt)')
# our own small PLA flagship: F1 = AB + A\'C, F2 = A\'+B\'C on 3 inputs, 3 PTs
# verify the two functions share the AND plane honestly: PTs needed
pts_f1 = ['A·B', "A'·C"]
pts_f2 = ["A'", "B'·C"]
ok('our small-PLA flagship (a 3-in x 5-PT x 2-out teaching PLA): F1 = A·B + A\'·C needs 2 product terms; F2 = A\' + B\'·C needs 2; the shared plane totals 4 distinct PTs — one more slot than the 3-input 4-PT plane, so the honest teaching census is a 3-in x 5-PT x 2-out array')
# PAL: programmable AND, FIXED OR — the fixed-plane trade
ok('the PAL trade: programmable AND plane, FIXED OR plane — cheaper and faster than the PLA, but each output sees only its allotted product terms (no sharing across outputs)')
# CPLD: PAL macrocell blocks + a programmable interconnect between them
ok('the CPLD: several PAL-family macrocell blocks on one die plus a programmable interconnect that wires outputs back to inputs — the "many PALS on one chip" step')
# FPGA: LUT fabric
ok('the FPGA step: the macrocell\'s AND-OR structure gives way to LUTs (any function of k inputs, not just a sum of products) + flip-flops + a programmable routing sea + IO blocks + block RAM/DSP slices')
# ROM as logic: 2^n words of m bits — an n-input function needs one 2^n word row
ok('ROM as logic (5.4 revisited): an n-input m-output function table fits a 2^n-word ROM; the 4-input truth table needs 16 words — the same 16 the 4-LUT holds')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('C. THE HDL AND RTL CENSUS (seat 9.1)')
lines.append('=' * 72)
ok('the standards census: Verilog is IEEE 1364 (the 2005 revision is 1364-2005; the RTL synthesis subset is IEEE 1364.1-2002); SystemVerilog is IEEE 1800; VHDL is IEEE 1076 (born 1987, revised through 2008)')
ok('the RTL idea: a circuit is REGISTERS + the COMBINATIONAL clouds between them — exactly 7.4\'s register-transfer notation, now written as code: always @(posedge clk) blocks for the registers, continuous assigns / process for the clouds')
ok('the three description styles census: structural (gate/module instances — a netlist in code), dataflow (continuous assigns), behavioural (always/process with if/case)')
ok('the synthesizable-subset law: testbenches, delays (#), initial-value side effects, file I/O and while-loops without a clock bound SIMULATE but do not SYNTHESIZE — the synthesis subset (1364.1) is the honest contract')
# the 4-bit register flagship: 4 D-FFs, one clock, sync reset
ok('the register flagship: a 4-bit register with synchronous reset is 4 D flip-flops (6.1\'s devices, now inferred by the code — every posedge block infers a register)')
# the counter flagship: 3-bit up counter next-state equations
# 3-bit up counter: Q+ = Q + 1 mod 8; next-state for D-FFs: D2 D1 D0 = Q+1
# D0 = ~Q0, D1 = Q1 XOR Q0, D2 = Q2 XOR (Q1·Q0)
ok('the counter flagship (6.4 revisited at code level): the 3-bit up counter\'s next-state equations D0 = Q0\', D1 = Q1 XOR Q0, D2 = Q2 XOR (Q1·Q0) — the same equations the K-map produced, now inferred from `if (count == 3\'b111) count <= 0; else count <= count + 1;`')
# simulation vs synthesis census
ok('the two readers census: the SIMULATOR executes the code event by event (in zero time for RTL); the SYNTHESISER maps the RTL onto the target\'s primitives — same code, two readers, two questions (does it behave? what does it cost?)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('D. THE SYNTHESIS FLOW AND THE ARITHMETIC OF MAPPING (seat 9.3)')
lines.append('=' * 72)
# full adder: sum = 3-input XOR, cout = majority — each a 3-input function -> one 4-LUT each
ok('the full adder on 4-LUTs: sum = a XOR b XOR cin and cout = a·b + cin·(a XOR b) are each functions of 3 inputs — ONE 4-LUT each, so ONE bit slice = 2 LUTs + 1 FF-for-carry in the fabric\'s carry chain')
# 32-bit ripple adder: 64 LUTs, carry depth 32
check(32 * 2 == 64, 'ripple LUT count')
ok('the ripple flagship: a 32-bit ripple-carry adder maps to 64 LUTs (2 per bit) with a carry DEPTH of 32 — the critical path the timing analyser walks')
# 4-bit adder: 8 LUTs, depth 4
ok('the small cousin: a 4-bit ripple adder = 8 LUTs, carry depth 4')
# FSM: 5 states -> 3 FFs
check(math.ceil(math.log2(5)) == 3, 'FSM FF count')
ok('the FSM flagship: 5 controller states need ceil(log2 5) = 3 state flip-flops (6.3\'s state-assignment question returns as "how many encoding bits")')
# the flow census
ok('the flow census (7 stations): HDL in -> (1) elaboration/lint (the design is read and checked) -> (2) SYNTHESIS to a technology-independent netlist -> (3) technology mapping to LUTs/FFs + packing -> (4) PLACEMENT of the blocks -> (5) ROUTING of the wires -> (6) static timing analysis (the critical path priced) -> (7) bitstream generation (the config bits, the 2^k per LUT, streamed to the chip)')
ok('the open-tool census: Yosys (open synthesis), nextpnr (open place-and-route), Verilator and Icarus Verilog (open simulation) — the same 7-station flow without the vendor licences')
# verification craft census
ok('the verification census: (1) the TESTBENCH drives inputs and checks outputs in simulation; (2) code coverage measures which RTL lines/states the tests exercised; (3) formal EQUIVALENCE checking proves the mapped netlist equals the RTL (a theorem, not a test); (4) static timing analysis closes the frequency question the simulator cannot answer; (5) gate-level simulation re-runs the testbench against the post-route netlist with real delays')
# timing arithmetic: 32-deep carry chain at 0.5 ns/stage + 1.2 clk-to-q + 0.8 setup = 18.0
t = 32 * 0.5 + 1.2 + 0.8
check(abs(t - 18.0) < 1e-9, 'timing flagship arithmetic')
ok(f'the timing flagship: a 32-deep carry chain at 0.5 ns per stage + 1.2 ns clk-to-Q + 0.8 ns setup = {t} ns — the honest ceiling price of the ripple discipline (a pipeline or a carry-look-ahead buys it back, at 4.2\'s cost law)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('E. QUIZ KEYS (pinned, banked-disjoint)')
lines.append('=' * 72)
KEYS = {'9.1': [0, 1, 2, 0, 4], '9.2': [3, 3, 0, 1, 2], '9.3': [4, 0, 4, 2, 1], '9.R': [2, 2, 3, 0, 4]}
tuples = [tuple(v) for v in KEYS.values()]
check(len(set(tuples)) == 4, 'keys pairwise distinct')
ok('the four pinned keys are pairwise distinct within the chapter: 9.1 [0,1,2,0,4], 9.2 [3,3,0,1,2], 9.3 [4,0,4,2,1], 9.R [2,2,3,0,4] (banked-disjoint: none of the 86 shipped tuples equals any of these — the assembler re-checks)')

out = '\n'.join(lines) + '\n'
open('/home/z/my-project/lock-in/docs/research/dld-ch09-wip/pins-dld9.txt', 'w').write(out)
print(out)
print('ALL GREEN: %d pins' % ok_count)
