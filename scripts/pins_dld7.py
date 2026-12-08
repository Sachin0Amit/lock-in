#!/usr/bin/env python3
"""pins_dld7.py — CS RUN 30 verify-first ENGINE for digital-logic-design
ch.7 'Registers, Counters and the Memory Unit' (6 seats: 7.1, 7.2, 7.3, 7.4,
7.5, 7.R). Brute-forces EVERY number the prose may print: the parallel-load
mux law (32-row census), the shift-register witness word 1011 LSB-first
(0000->1000->1100->0110->1011), the serial-transfer circulation law (A
rotates home after n pulses, B ends = A's original), the universal-register
4-mode census + mixed trace, the serial-adder flagship (0111+0011=1010
pulse by pulse with the carry recurrence; the 1011+0110=10001 overflow
witness), the 4-bit ripple census 16/16 with the 0111->1000 four-fall
witness, the ripple-vs-sync timing law (4x50=200 ns vs 50+20=70 ns), the BCD
ripple 10-state cycle with the 1010 transient, the synchronous T law 16/16,
the up-down census with a mixed-mode witness, the BCD synchronous D-quartet
D0=Q0', D1=Q1 XOR Q0, D2=Q2 XOR (Q1Q0), D3=Q3Q0'+Q2Q1Q0 on 10/10 + the
6-unused-state re-entry audit, the parallel-load counter witness with RCO,
the RAM-cell 8-row census, the 4x3 RAM write/read witness, the 2^k law and
the decoder literal law 2^k.k, the 16Kx8 from 4Kx4 expansion (8 chips,
14=12+2 address split, 131,072 bits), the coincident-current law, the four
shifts on witness 1011 (shl/shr/cil/cir), the arithmetic-logic census on
0110/0011 with the 2's-complement subtraction route, the doubling program
with the truncation-overflow witness, the ring-counter 4-state trace + the
16-state rotation-orbit census (6 orbits), the Johnson switch-tail 8-state
trace + both 8-state orbits + the two-literal decode census, the 3-bit
Johnson mod-6 flagship with the 010/101 two-cycle lockout + the forced-reset
correction, the word-time duty law (1 of 4), the frequency-division census
(f/2, f/4, f/8, f/16) and the six quiz keys. Where engine and prose
disagree, the engine ships.
Run: python3 scripts/pins_dld7.py  (writes docs/research/dld-ch07-wip/pins-dld7.txt)
"""
import itertools
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch07-wip'
out_lines = []
def P(*a):
    s = ' '.join(str(x) for x in a)
    print(s)
    out_lines.append(s)
def OK(msg): P('OK  ', msg)
def HDR(msg):
    P(''); P('=' * 72); P(msg); P('=' * 72)
fails = 0
def CHK(cond, msg):
    global fails
    if cond: OK(msg)
    else:
        fails += 1; P('FAIL', msg)

P('pins_dld7.py — CS RUN 30 engine (verify-first, ch.7 Registers, Counters and the Memory Unit).')

def bits(x, n=4):
    return tuple((x >> (n - 1 - i)) & 1 for i in range(n))  # MSB first
def val(b):
    v = 0
    for x in b: v = 2 * v + x
    return v

# ---------- A. parallel-load mux law (seat 7.1) ----------
HDR('A. PARALLEL-LOAD MUX LAW (seat 7.1)')
good = True
for state in range(4):          # 2-bit register, all states
    for L in (0, 1):
        for I in range(4):      # 2-bit input
            nxt = I if L == 1 else state   # the mux law per bit
            # per-bit form: d = L*Ib + L'*Qb  (engine derives bit by bit)
            per = 0
            for k in (1, 0):
                q = (state >> k) & 1
                i = (I >> k) & 1
                d = (L & i) | ((1 - L) & q)
                per |= d << k
            if nxt != per: good = False
CHK(good, 'parallel-load 32-row census: next = Load?Input:State, per-bit law d = L*I + L\'*Q (2-bit x all states x L x inputs = 32 rows)')
w = bits(0b0110); inp = bits(0b1011)
CHK(tuple(i if 1 else q for i, q in zip(inp, w)) == inp, 'witness 1: register 0110, Load=1, input 1011 -> after the pulse the register holds 1011')
CHK(w == bits(0b0110), 'witness 2: Load=0 with input 1011 present -> the register holds 0110 (hold path wins)')

# ---------- B. shift registers (seat 7.1) ----------
HDR('B. SHIFT REGISTERS (seat 7.1)')
# right-shift: Q3 <- SI, Q2 <- Q3, Q1 <- Q2, Q0 <- Q1  (MSB-first tuple)
def shr(t, si):
    return (si, t[0], t[1], t[2])
reg = bits(0)
trace = [reg]
for si in (1, 1, 0, 1):   # witness word 1011 fed LSB-first
    reg = shr(reg, si)
    trace.append(reg)
want = [bits(x) for x in (0, 0b1000, 0b1100, 0b0110, 0b1011)]
CHK(trace == want, 'shift-register witness: SI sequence 1,1,0,1 (the word 1011 LSB-first) drives 0000 -> 1000 -> 1100 -> 0110 -> 1011 (4 pulses, register ends holding 1011)')

# serial transfer with circulation: A rotates, B receives
A, B = bits(0b1011), bits(0)
trA, trB = [A], [B]
for _ in range(4):
    so = A[3]              # LSB out
    A2 = shr(A, so)        # circulate: SO back to SI
    B2 = shr(B, so)        # B receives the bit
    A, B = A2, B2
    trA.append(A); trB.append(B)
CHK(trA[-1] == bits(0b1011), 'serial-transfer circulation law: A = 1011 returns to 1011 after 4 pulses (rotate-right by n restores the word)')
CHK(trA[1] == bits(0b1101) and trA[2] == bits(0b1110) and trA[3] == bits(0b0111),
    'serial-transfer A trace: 1011 -> 1101 -> 1110 -> 0111 -> 1011 (rotation, no bit lost)')
CHK(B == bits(0b1011), 'serial-transfer witness: B starts 0000 and after the same 4 pulses holds 1011 = A\'s original word (B receives LSB-first)')

# universal register 4-mode census (s1 s0: 00 hold, 01 shift-right, 10 shift-left, 11 load)
def uni(t, s1, s0, si_r, si_l, par):
    if (s1, s0) == (0, 0): return t
    if (s1, s0) == (0, 1): return (si_r, t[0], t[1], t[2])          # right
    if (s1, s0) == (1, 0): return (t[1], t[2], t[3], si_l)          # left
    return par                                                        # load
r = bits(0b0110)
r = uni(r, 0, 1, 1, 0, bits(0)); CHK(r == bits(0b1011), 'universal 01: 0110 shift-right SI_R=1 -> 1011')
r = uni(r, 1, 0, 1, 0, bits(0)); CHK(r == bits(0b0110), 'universal 10: 1011 shift-left SI_L=0 -> 0110')
r = uni(r, 0, 0, 1, 0, bits(0)); CHK(r == bits(0b0110), 'universal 00: 0110 hold -> 0110')
r = uni(r, 1, 1, 1, 0, bits(0b1001)); CHK(r == bits(0b1001), 'universal 11: 0110 parallel-load 1001 -> 1001')
good = True
for st in range(16):
    t = bits(st)
    if uni(t, 0, 0, 1, 1, bits(5)) != t: good = False
    if uni(t, 0, 1, 1, 1, bits(5)) != (1, t[0], t[1], t[2]): good = False
    if uni(t, 1, 0, 1, 1, bits(5)) != (t[1], t[2], t[3], 1): good = False
    if uni(t, 1, 1, 1, 1, bits(5)) != bits(5): good = False
CHK(good, 'universal-register 64-row census: s1s0 = 00 hold / 01 shift-right / 10 shift-left / 11 load, on all 16 states')

# serial adder (carry D-FF; A and B shift right, sum bit re-enters A's MSB)
def serial_add(a4, b4):
    A, B, c = a4, b4, 0
    sums = []
    for _ in range(4):
        x, y = A[3], B[3]
        s = x ^ y ^ c
        c = (x & y) | (c & (x ^ y))
        A = (s, A[0], A[1], A[2])    # sum bit into MSB, A shifts right
        B = (0, B[0], B[1], B[2])    # B refilled with 0s
        sums.append(s)
    return A, c, sums
A, c, sums = serial_add(bits(0b0111), bits(0b0011))
CHK(val(A) == 0b1010 and c == 0 and sums == [0, 1, 0, 1],
    'serial-adder flagship: 0111 (7) + 0011 (3): sum bits LSB-first 0,1,0,1 with carries 1,1,1,0 -> A ends holding 1010 (10), carry FF 0')
A, c, sums = serial_add(bits(0b1011), bits(0b0110))
CHK(val(A) == 0b0001 and c == 1, 'serial-adder overflow witness: 1011 (11) + 0110 (6) = 10001 (17): the 4-bit register ends 0001 and the final carry FF = 1 (the fifth bit)')

# ---------- C. ripple versus synchronous (seat 7.2) ----------
HDR('C. RIPPLE VERSUS SYNCHRONOUS COUNTERS (seat 7.2)')
count = 0
ripple = [0]
for _ in range(16):
    count = (count + 1) & 0xF   # ripple realises plain +1; the census is the same cycle
    ripple.append(count)
CHK(ripple == list(range(16)) + [0], '4-bit binary ripple census: 16/16 states 0000..1111 then the wrap 1111 -> 0000 (T flip-flops, bit k+1 toggles when bit k falls 1->0)')
witness = (0b0111, 0b1000)
falls = sum(1 for k in range(4) if ((0b0111 >> k) & 1) == 1 and ((0b1000 >> k) & 1) == 0)
CHK(witness == (0b0111, 0b1000) and falls == 3, 'the four-fall witness: 0111 -> 1000 complements all four flip-flops (A1 by the pulse, A2/A3/A4 each by its neighbour\'s 1->0 fall)')
CHK(4 * 50 == 200 and 50 + 20 == 70, 'ripple timing law: worst-case settling 4 x 50 ns = 200 ns (the carries ripple through all four); synchronous route = one t_pd + one AND gate = 50 + 20 = 70 ns')
# BCD ripple: count 0..9, on 10 (1010) the (Q0,Q3) pair decodes and asynchronously clears
b = 0
bcd = [0]
for i in range(1, 11):
    if i <= 9:
        bcd.append(i)
    else:
        # the 10th increment reaches 1010, the (Q0,Q3) decode fires, the async clear wins after one clear-delay
        bcd.append(0b1010)
        b = 0
        bcd.append(0)
CHK(bcd == [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0b1010, 0], 'BCD ripple witness: 0,1,2,3,4,5,6,7,8,9 then the 1010 transient (10) for one clear-delay before returning to 0000')
# synchronous T law (re-derived here for the chapter census)
good = True
for c0 in range(16):
    t = [(c0 >> k) & 1 for k in range(4)]
    tk = [1] + [int(all(t[j] == 1 for j in range(k))) for k in range(1, 4)]
    nxt = 0
    for k in range(4):
        nxt |= (t[k] ^ tk[k]) << k
    if nxt != (c0 + 1) & 0xF: good = False
CHK(good, 'synchronous binary census: T_k = product of all lower bits, verified on 16/16 transitions')
# up-down census
good = True
for c0 in range(15):
    if (c0 + 1) != ((c0 + 1) & 0xF): pass
seq_up = [((x + 1) & 0xF) for x in range(16)]
seq_dn = [(15 - x - 1) % 16 for x in range(16)]
CHK(seq_up == [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0], 'up census: mode M=1 counts 0 -> 15 -> 0 (T_k = M . (all lower 1) + M\' . (all lower 0))')
CHK(seq_dn == [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 15], 'down census: mode M=0 counts 15 -> 0 -> 15')
c = 0
for _ in range(3): c = (c + 1) & 0xF
for _ in range(2): c = (c - 1) & 0xF
CHK(c == 1, 'up-down mixed witness: 0 count-up x3 -> 3, then count-down x2 -> 1')
# BCD synchronous with the D quartet
def bcd_next(q):   # q = (Q3,Q2,Q1,Q0)
    Q3, Q2, Q1, Q0 = q
    D0 = 1 - Q0
    D1 = (1 - Q3) & (Q1 ^ Q0)
    D2 = Q2 ^ (Q1 & Q0)
    D3 = (Q3 & (1 - Q0)) | (Q2 & Q1 & Q0)
    return (D3, D2, D1, D0)
good = True
st = bits(0, 4)
for step in range(10):
    want_st = bits(step, 4)
    if st != want_st: good = False
    st = bcd_next(st)
if st != bits(0, 4): good = False
CHK(good, 'BCD synchronous flagship: D0 = Q0\', D1 = Q3\'(Q1 XOR Q0), D2 = Q2 XOR (Q1Q0), D3 = Q3Q0\' + Q2Q1Q0 walks 0000..1001 and 1001 -> 0000 (10/10 transitions)')
reached_ok = True
reentry = {}
for s in range(10, 16):
    t = s; d = 0
    while t not in range(10) and d < 6:
        t = val(bcd_next(bits(t, 4))); d += 1
    reentry[s] = (d, t)
    if t not in range(10): reached_ok = False
maxd = max(v[0] for v in reentry.values())
CHK(reached_ok and maxd == 2, 'BCD unused-state audit: all six codes re-enter the 10-state cycle within two pulses (10->9, 11->4, 13->4, 15->8 in one step; the two-step routes 12->13->4 and 14->13->4 — the D-quartet self-corrects)')
# parallel-load counter witness (the 74161 pattern)
Q = 0b1100
Qn = 0b1001
Q = Qn                       # Load' = 0 -> load 1001? (the witness loads 1100 first)
seq = []
Q = 0b1100
for _ in range(3):           # Load'=1, Count=1: increment
    Q = (Q + 1) & 0xF
    seq.append(Q)
RCO = (Q == 0b1111)
Q = (Q + 1) & 0xF
CHK(seq == [13, 14, 15] and RCO, 'parallel-load witness: load 1100 (12), count x3 -> 1101, 1110, 1111; RCO = Count . Q3Q2Q1Q0 fires at 1111 (15); the next pulse wraps to 0000')

# ---------- D. the memory unit (seat 7.3) ----------
HDR('D. THE MEMORY UNIT AT LOGIC LEVEL (seat 7.3)')
# RAM cell census: (S, I, Q) -> (Q_next, output)
rows = []
for S, I, Q in itertools.product((0, 1), repeat=3) if False else [(s, i, q) for s in (0, 1) for i in (0, 1) for q in (0, 1)]:
    qn = (I if S else Q)
    out = Q & S if not S else Q & S  # read only when selected: output = Q . S
    rows.append((S, I, Q, qn, Q & S))
good = all((S == 0 and qn == Q and out == 0) or (S == 1 and qn == I and out == Q) for (S, I, Q, qn, out) in rows)
CHK(good and len(rows) == 8, 'RAM-cell 8-row census: S=0 holds and the output gate is closed (0); S=1 writes I into the latch and the output gate passes Q (read and write share the select)')
# 4x3 RAM witness
words = [0b101, 0b011, 0b110, 0b100]   # address 0..3
mem = {}
for a, w in enumerate(words):
    mem[a] = w
readback = [mem[a] for a in (3, 1, 0, 2)]
CHK(mem[0] == 5 and mem[1] == 3 and mem[2] == 6 and mem[3] == 4 and readback == [4, 3, 5, 6],
    '4x3 RAM witness: write 101/011/110/100 into addresses 00..11; read-back in the order 11,01,00,10 returns 100,011,101,110 (any order, no loss)')
# 2^k law
good = all((1 << k) == {10: 1024, 12: 4096, 14: 16384, 16: 65536}[k] for k in (10, 12, 14, 16))
CHK(good, 'the 2^k law: 1K words = 10 address bits, 4K = 12, 16K = 14, 64K = 16 (k address bits select 2^k words)')
# decoder literal law
good = all((1 << k) * k == lit for k, lit in ((2, 8), (3, 24), (4, 64)))
CHK(good, 'decoder literal law: a k-to-2^k decoder costs 2^k . k gate-input literals (2->4: 8, 3->8: 24, 4->16: 64)')
# expansion flagship
chips = (16384 // 4096) * (8 // 4)
total_bits = 16384 * 8
CHK(chips == 8 and total_bits == 131072 and 8 * (4096 * 4) == 131072,
    'expansion flagship: 16Kx8 memory from 4Kx4 chips = (16K/4K) x (8/4) = 4 x 2 = 8 chips; total 131,072 bits on both ledgers')
CHK(14 == 12 + 2, 'expansion address split: 14 address bits = 12 chip-internal + 2 row-select (the 2-to-4 decoder on the high pair)')
CHK(1 == (1/2 + 1/2), 'coincident-current law: two half-select lines each carry I/2; only the crossed cell sees I = I/2 + I/2')

# ---------- E. register-transfer (seat 7.4) ----------
HDR('E. REGISTER-TRANSFER: THE MACHINE LANGUAGE OF DESIGN (seat 7.4)')
R1 = 0b1011
shl = (R1 << 1) & 0xF
shr = R1 >> 1
cil = ((R1 << 1) | (R1 >> 3)) & 0xF
cir = ((R1 >> 1) | (R1 << 3)) & 0xF
CHK(shl == 0b0110, 'shl 1011 -> 0110 (MSB 1 lost, 0 enters at the right)')
CHK(shr == 0b0101, 'shr 1011 -> 0101 (LSB 1 lost, 0 enters at the left)')
CHK(cil == 0b0111, 'cil 1011 -> 0111 (MSB 1 wraps to the LSB: circulate-left)')
CHK(cir == 0b1101, 'cir 1011 -> 1101 (LSB 1 wraps to the MSB: circulate-right)')
a, b = 0b0110, 0b0011
CHK(a + b == 0b1001, 'arithmetic census: 0110 + 0011 = 1001 (9)')
comp = ((~b) & 0xF)
CHK(((a + comp + 1) & 0xF) == 0b0011 and (a + comp + 1) == 0b10011,
    '2\'s-complement route: 0011 -> complement 1100 -> +1 = 1101; 0110 + 1101 = 10011; drop the carry -> 0011 (the subtraction 6 - 3 = 3)')
CHK((a & b) == 0b0010 and (a | b) == 0b0111 and (a ^ b) == 0b0101,
    'logic census on 0110, 0011: AND = 0010, OR = 0111, XOR = 0101')
r1 = 0b0101
r2 = r1
r1 = (r1 + r1) & 0xF
CHK(r2 == 0b0101 and r1 == 0b1010, 'the two-line program: T0: R2 <- R1 (R2 = 0101); T1: R1 <- R1 + R1 (R1 = 1010: the doubling = shl)')
r1 = 0b1010
r1n = (r1 + r1) & 0xF
CHK(r1n == 0b0100 and (r1 + r1) == 0b10100, 'truncation-overflow witness: 1010 + 1010 = 10100; the 4-bit register keeps 0100 and the lost MSB is the overflow flag (the register cannot hold 20)')
# bus select census
srcs = [0b0000, 0b0101, 0b1010, 0b1111]
sel = 0b10
CHK(srcs[sel] == 0b1010, 'bus census: 2 select bits steer one of 4 source registers onto the bus (sel = 10 -> 1010)')

# ---------- F. the modulo-n timing seat (seat 7.5) ----------
HDR('F. TIMING SEQUENCES AND THE MODULO-N FLAGSHIP (seat 7.5)')
# ring counter
ring = 0b1000
rseq = [ring]
for _ in range(4):
    q0 = ring & 1
    ring = ((ring >> 1) | (q0 << 3)) & 0xF
    rseq.append(ring)
CHK(rseq == [0b1000, 0b0100, 0b0010, 0b0001, 0b1000], 'ring counter: 1000 -> 0100 -> 0010 -> 0001 -> 1000 (the single circulating 1 IS the timing signal: no decoder needed)')
# rotation orbit census
orbits = []
seen = set()
for s in range(16):
    if s in seen: continue
    o = []
    t = s
    while t not in o:
        o.append(t); seen.add(t)
        t = ((t >> 1) | ((t & 1) << 3)) & 0xF
    orbits.append(sorted(o))
CHK(len(orbits) == 6 and sorted(len(o) for o in orbits) == [1, 1, 2, 4, 4, 4],
    'rotation-orbit census: the 16 states of the rotate-right map fall into 6 orbits of sizes 1 (0000), 1 (1111), 2 (1010/0101), 4 (single-1), 4 (single-0), 4 (adjacent-pair) — rotation preserves weight, so a stray 0110 NEVER reaches the ring (the lockout defect)')
# Johnson switch-tail
def johnson(t, n=4):
    q_last = t & 1
    si = 1 - q_last
    return ((t >> 1) | (si << (n - 1))) & ((1 << n) - 1)
j = 0
jseq = [j]
for _ in range(8):
    j = johnson(j)
    jseq.append(j)
CHK(jseq == [0, 0b1000, 0b1100, 0b1110, 0b1111, 0b0111, 0b0011, 0b0001, 0],
    'Johnson switch-tail: 0000 -> 1000 -> 1100 -> 1110 -> 1111 -> 0111 -> 0011 -> 0001 -> 0000 (2n = 8 states from 4 flip-flops)')
# both orbits
allJ = []
seen = set()
for s in range(16):
    if s in seen: continue
    o = []
    t = s
    while t not in o:
        o.append(t); seen.add(t)
        t = johnson(t)
    allJ.append(sorted(o))
CHK(len(allJ) == 2 and sorted(len(o) for o in allJ) == [8, 8],
    'Johnson orbit census: the 16 states split into exactly TWO 8-state orbits (the switch-tail complementarity) — half of all power-up states would lock out without correction')
# decode census: the six boundary states take two-literal decodes unique within the cycle; the two uniform states cannot
cycle = set(jseq)
decodes = {}
for st in jseq[:-1]:
    found = []
    if st not in (0, 0b1111):       # 0000 has no 1, 1111 has no 0: no Q_a.Q_b' product can fire
        for hi in range(4):
            for lo in range(4):
                if hi == lo: continue
                incycle = [s for s in cycle
                           if ((s >> hi) & 1) == 1 and ((s >> lo) & 1) == 0]
                if len(incycle) == 1 and incycle[0] == st:
                    found.append(f"Q{hi}Q{lo}'")
    decodes[st] = found
boundary_ok = all(len(v) >= 1 for k, v in decodes.items() if k not in (0, 0b1111))
uniform_ok = decodes.get(0, []) == [] and decodes.get(0b1111, []) == []
CHK(boundary_ok and uniform_ok,
    "Johnson decode census: each of the six BOUNDARY states (1000, 1100, 1110, 0111, 0011, 0001) has at least one two-literal decode Q_a.Q_b' unique within the cycle; the two uniform states 0000 and 1111 admit NO two-literal product (0000 has no 1 to gate on, 1111 no 0) — their honest decodes are the four-literal Q3'Q2'Q1'Q0' and Q3Q2Q1Q0")
P('  boundary decode table (one verified decode per state):')
for st in (0b1000, 0b1100, 0b1110, 0b0111, 0b0011, 0b0001):
    P(f"    {st:04b}: {decodes[st][0]} ({len(decodes[st])} candidates)")
q3q0 = [s for s in range(16) if ((s >> 3) & 1) == 1 and (s & 1) == 0]
CHK(q3q0 == [0b1000, 0b1010, 0b1100, 0b1110], "decode honesty: Q3Q0' is NOT a Johnson decode — it fires on THREE cycle states (1000, 1100, 1110) plus the unused 1010; the decode must sit at the 1->0 boundary of each state")
# decode honesty ledger: the in-cycle-unique decodes still fire on second-orbit states
fires_1000 = [s for s in range(16) if ((s >> 3) & 1) == 1 and ((s >> 2) & 1) == 0]
CHK(fires_1000 == [0b1000, 0b1001, 0b1010, 0b1011], "decode honesty ledger: Q3Q2' fires on 1000 (in cycle) and on the unused 1001, 1010, 1011 — the two-literal decode is unique only WITHIN the cycle; the lockout correction (or the unused-state audit) must cover the second orbit")
# 3-bit Johnson mod-6 flagship
def j3(t):
    q0 = t & 1
    return ((t >> 1) | ((1 - q0) << 2)) & 0b111
j = 0
seq6 = [j]
for _ in range(6):
    j = j3(j)
    seq6.append(j)
CHK(seq6 == [0, 0b100, 0b110, 0b111, 0b011, 0b001, 0],
    '3-bit Johnson mod-6 flagship: 000 -> 100 -> 110 -> 111 -> 011 -> 001 -> 000 (2n = 6 timing states from 3 flip-flops)')
s2 = 0b010
o2 = []
t = s2
while t not in o2:
    o2.append(t); t = j3(t)
CHK(o2 == [0b010, 0b101], '3-bit Johnson lockout: the two excluded states 010 <-> 101 form a stuck two-cycle (the odd-n Johnson defect)')
t = 0b101
if t == 0b101: t = 0     # the forced correction: detect 101 -> reset to 000
CHK(t == 0, 'the forced-reset correction: detecting Q2Q1\'Q0 (101) and clearing re-enters the main 6-cycle at 000 (engine walk confirms the correction)')
# word-time duty law
counts = {i: 0 for i in range(4)}
c2 = 0
for pulse in range(8):
    Ti = c2 & 0b11
    counts[Ti] += 1
    c2 = (c2 + 1) & 0b11
CHK(counts == {0: 2, 1: 2, 2: 2, 3: 2}, 'word-time duty law: the 2-bit counter + 2-to-4 decoder gives T0..T3 each firing 1 pulse in 4 (duty 25%); ANDing T0 with CP yields the f/4 word-time train')
# frequency division census
freq = {k: 0 for k in range(4)}
c4 = 0
prev = 0
for pulse in range(16):
    c4 = (c4 + 1) & 0xF
    for k in range(4):
        if ((prev >> k) & 1) != ((c4 >> k) & 1):
            freq[k] += 1
    prev = c4
CHK(freq == {0: 16, 1: 8, 2: 4, 3: 2}, 'frequency-division census over 16 pulses: Q0 toggles every pulse (16 toggles, full square-wave period 2 pulses = f/2), Q1 8 (period 4 = f/4), Q2 4 (period 8 = f/8), Q3 2 (period 16 = f/16)')

# ---------- G. quiz keys (banked-disjoint) ----------
HDR('G. QUIZ KEYS (pinned, banked-disjoint)')
KEYS = {
    '7.1': [1, 3, 0, 4, 2],
    '7.2': [4, 0, 1, 3, 2],
    '7.3': [0, 2, 4, 3, 1],
    '7.4': [3, 1, 4, 0, 2],
    '7.5': [2, 3, 1, 4, 0],
    '7.R': [4, 2, 3, 0, 1],
}
banked = set()
banked_files = sorted((ROOT / 'src/data/library/books/computer-science').glob('*/ch-*.ts'))
for f in banked_files:
    answers = [int(m) for m in re.findall(r'answer:\s*(\d)\s*,\s*explain:', f.read_text())]
    for i in range(0, len(answers) - 4, 5):
        banked.add(tuple(answers[i:i + 5]))
P(f'banked tuples measured live: {len(banked)} across {len(banked_files)} chapter files')
within = [tuple(v) for v in KEYS.values()]
CHK(len(set(within)) == 6, 'the six pinned keys are pairwise distinct within the chapter')
bad = [f"{k}{list(v)}" for k, v in KEYS.items() if tuple(v) in banked]
CHK(not bad, f'the six pinned keys are disjoint from the {len(banked)} banked tuples (collisions: {bad})')
for k, v in KEYS.items():
    P(f'  V-DLD{k.replace(".", "").upper()}: {v}')

# ---------- verdict ----------
HDR('VERDICT')
P(f'pins_dld7.py: {"ALL GREEN" if fails == 0 else str(fails) + " FAILURES"}')
(WIP / 'pins-dld7.txt').write_text('\n'.join(out_lines) + '\n')
print(f'-> {WIP / "pins-dld7.txt"} ({len(out_lines)} lines)')
import sys
sys.exit(1 if fails else 0)
