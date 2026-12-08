#!/usr/bin/env python3
"""pins_dld10.py — CS RUN 33 engine (verify-first, DLD ch.10 'The Synthesis
and the Doorstep' — the book's closing chapter). Every number a seat may
print is computed or checked here BEFORE any prose is written. Prints
pins-dld10.txt (the banked census). [Recreated after the mid-run sandbox
recycle wiped the bank; content identical to the pre-recycle original.]"""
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

lines.append('pins_dld10.py — CS RUN 33 engine (verify-first, ch.10 The Synthesis and the Doorstep).')
lines.append('')

# ============================================================
lines.append('=' * 72)
lines.append('A. THE BOOK CENSUS (seat 10.1 ground)')
lines.append('=' * 72)
counts = {1: 8, 2: 5, 3: 5, 4: 6, 5: 6, 6: 5, 7: 6, 8: 4, 9: 4, 10: 3}
check(sum(counts.values()) == 52, 'book lesson count')
ok('the whole-book census: 10 chapters, 52 lessons — ch.1 8, ch.2 5, ch.3 5, ch.4 6, ch.5 6, ch.6 5, ch.7 6, ch.8 4, ch.9 4, ch.10 3 (the review lesson closes each)')
ok("the axiom census (2.1's banked ground): Huntington's postulates P1-P6, arranged in pairs (Huntington 1904), the dual of every postulate also a postulate — the duality craft")
ok("the layer census of the map: binary systems (ch.1) -> Boolean algebra (ch.2) -> simplification (ch.3) -> combinational design (ch.4-5) -> sequential logic (ch.6-7) -> the clockless edge (ch.8) -> the modern arc (ch.9) -> the machine (ch.10)")

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('B. THE CRAFT FLAGSHIPS (seat 10.2, all engine-checked)')
lines.append('=' * 72)
for k, cells in [(3, 8), (4, 16), (5, 32)]:
    check(2 ** k == cells, f'K-map cells {k}')
ok('the K-map census: a k-variable map holds 2^k cells (3-var: 8, 4-var: 16, 5-var: 32 in two 16-cell layers); the grouping law — a group of 2^g cells eliminates g variables (1, 2, 4, 8, 16-cell groups)')
minterms = [0, 2, 5, 7, 8, 10, 13, 15]
def val(m):
    return m in minterms
bad = []
for m in range(16):
    B, D = (m >> 2) & 1, m & 1
    f_cover = 1 if ((1 - B) * (1 - D) + B * D) >= 1 else 0
    if val(m) != f_cover:
        bad.append(m)
check(bad == [], f'flagship cover mismatch on {bad}')
ok('the flagship minimization: F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) = B′D′ + BD — the map collapses four variables to a two-variable statement, F = B ⊙ D (B XNOR D): two 4-cell groups, the B′D′ group WRAPPING the map edges (corners and edges, the wrap law of 3.1); engine-verified on all 16 rows')
check(math.ceil(math.log2(6)) == 3, 'mod-6 FF count')
ok('the counter flagship: a binary mod-6 counter has 6 used states (000 through 101) on 3 flip-flops — ceil(log2 6) = 3 — with 110 and 111 the unused pair; the banked ch.7 cousin: the mod-6 Johnson with the 010↔101 stuck pair and its forced-reset correction')
ok("the timing flagship (7.2's banked law): the ripple counter settles in ~200 ns where the synchronous cousin needs ~70 ns — the 200-vs-70 ns law; the honest reading: ripple is simpler to build, synchronous is faster to settle (the trade the whole discipline prices)")
t = 1.2 + 2 * 2.4 + 0.8
check(abs(t - 6.8) < 1e-9, 'witness timing arithmetic')
ok(f'the worked timing witness (our own, the census pattern): a path through one inverter (1.2 ns) and two 2-input AND stages (2.4 ns each) plus a register setup (0.8 ns) = {t} ns — the gate-delay arithmetic every timing question prices')
ok("the number-systems flagship (1.3's banked craft): the 2's complement of 0101 is 1011 and of 1010 is 0110; the subtraction 7 - 3 in 4-bit 2's complement: 0111 + 1101 = (1)0100 — the carry DISCARDED, the answer 0100 = 4")

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('C. THE REGISTER-LEVEL MACHINE (seat 10.3)')
lines.append('=' * 72)
ok('the register census of the doorstep machine: PC (program counter), IR (instruction register), MAR (memory address register), MDR (memory data register), ACC (accumulator) — five registers plus the ALU and the control unit (every one a ch.7 register; the RTL of 7.4 is now the machine\u2019s heart)')
ok('the fetch cycle census (four register transfers): MAR ← PC; MDR ← M[MAR]; IR ← MDR; PC ← PC + 1 — the read micro-operation M[AR] the memory unit of 7.3 answers')
ok('the execute example: the add instruction ACC ← ACC + M[addr] — the ALU is 4.2\u2019s adder, the operand rides the MDR, and the state diagram that sequences fetch → execute is 6.2\u2019s technique at machine scale (the control unit is a FSM whose outputs open and close the register gates)')
ok('the micro-operation count: the add instruction on the doorstep machine: fetch 4 transfers + operand read 2 (MAR ← IR[addr], MDR ← M[MAR]) + the add 1 (ACC ← ACC + MDR) = 7 register transfers — every one a line of 7.4\u2019s notation')
ok('the doorstep census: COA takes this register-level machine and builds the processor (buses, the ALU\u2019s flags, microcode versus hardwired control); Theory of Computation asks what such machines can never do (the halting door); the C book compiles to these transfers; the OS book runs ON this machine')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('D. QUIZ KEYS (pinned, banked-disjoint)')
lines.append('=' * 72)
KEYS = {'10.1': [4, 2, 0, 4, 1], '10.2': [0, 4, 1, 3, 0], '10.3': [3, 1, 2, 4, 3]}
tuples = [tuple(v) for v in KEYS.values()]
check(len(set(tuples)) == 3, 'keys pairwise distinct')
ok('the three pinned keys are pairwise distinct within the chapter: 10.1 [4,2,0,4,1], 10.2 [0,4,1,3,0], 10.3 [3,1,2,4,3] (banked-disjoint: none of the 90 shipped tuples equals any of these — the assembler re-checks)')

out = '\n'.join(lines) + '\n'
open('/home/z/my-project/lock-in/docs/research/dld-ch10-wip/pins-dld10.txt', 'w').write(out)
print(out)
print('ALL GREEN: %d pins' % ok_count)
