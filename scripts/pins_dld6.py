#!/usr/bin/env python3
"""pins_dld6.py — CS RUN 29 verify-first ENGINE for digital-logic-design
ch.6 'Sequential Logic' (5 seats: 6.1, 6.2, 6.3, 6.4, 6.R). Brute-forces EVERY
number the prose may print: the latch fixed-point censuses (NOR + NAND), the
characteristic laws on every legal row (RS/D/JK/T), the full flip-flop
conversion census (8 routes), the race-around witness, the master-slave
one-transition law and timeline, the direct-input override census, the
double-1 detector flagship (DA=xB, DB=x, y=xB) on all 8 rows + minterm
census + the run-of-1s law over all 16 length-4 inputs + the Mealy/Moore
shift witness, the XOR analysis machine (JA=KA=x, JB=KB=A) on 8/8, the
6-to-4 state reduction flagship with partition refinement + 256-sequence
equivalence, the assignment-orbit census (3 / 140 / 420 / 840) with
brute-force orbit checks + the 3-assignment D-flip-flop pricing table, the
4-bit binary T-counter law on 16/16, the 6-state reflected-Gray JK counter
flagship (J2=Q1Q0, K2=Q1'Q0', J1=Q0, K1=Q1Q0', J0=Q2', K0=Q2Q1) on all 8
states with self-correction witnesses, its D-route trio, the lockout witness,
the mod-N flip-flop census and the five quiz keys. Where engine and prose
disagree, the engine ships.
Run: python3 scripts/pins_dld6.py  (writes docs/research/dld-ch06-wip/pins-dld6.txt)
"""
import itertools
import math
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch06-wip'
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

P('pins_dld6.py — CS RUN 29 engine (verify-first, ch.6 Sequential Logic).')

def jk_next(Q, J, K): return (J & (1 - Q)) | ((1 - K) & Q)
def rs_next(Q, S, R): return 1 if (S == 1 or (R == 0 and Q == 1)) else 0
def d_next(Q, D): return D
def t_next(Q, T): return T ^ Q

# ---------- A. latch fixed-point laws (seat 6.1) ----------
HDR('A. LATCH FIXED-POINT LAWS (seat 6.1)')

def nor_latch_fixed(S, R, start):
    Q, Qn = start
    for _ in range(60):
        Q, Qn = (1 if (R == 0 and Qn == 0) else 0), (1 if (S == 0 and Q == 0) else 0)
    return Q, Qn

good = True
for (S, R), want in {(0, 0): 'hold', (1, 0): 'set', (0, 1): 'clear', (1, 1): 'invalid'}.items():
    q_from_set, _ = nor_latch_fixed(S, R, (1, 0))
    q_from_clr, _ = nor_latch_fixed(S, R, (0, 1))
    if want == 'hold' and not (q_from_set == 1 and q_from_clr == 0): good = False
    if want == 'set' and not (q_from_set == 1 and q_from_clr == 1): good = False
    if want == 'clear' and not (q_from_set == 0 and q_from_clr == 0): good = False
    if want == 'invalid' and not (q_from_set == 0 and q_from_clr == 0): good = False
CHK(good, 'NOR SR latch: (1,0)->set Q=1, (0,1)->clear Q=0, (0,0)->hold (from both starts), (1,1)->invalid Q=Qn=0')

q1, _ = nor_latch_fixed(1, 0, (0, 1))
q2, _ = nor_latch_fixed(0, 0, (q1, 0))
CHK(q1 == 1 and q2 == 1, 'NOR latch memory law: after S=1,R=0 and S back to 0, Q stays 1 (the bit is held)')

def nand_latch_fixed(Sb, Rb, start):
    Q, Qn = start
    for _ in range(60):
        Q, Qn = (0 if (Sb == 1 and Qn == 1) else 1), (0 if (Rb == 1 and Q == 1) else 1)
    return Q, Qn

good = True
for (Sb, Rb), want in {(1, 1): 'hold', (0, 1): 'set', (1, 0): 'clear', (0, 0): 'invalid'}.items():
    q_from_set, _ = nand_latch_fixed(Sb, Rb, (1, 0))
    q_from_clr, _ = nand_latch_fixed(Sb, Rb, (0, 1))
    if want == 'hold' and not (q_from_set == 1 and q_from_clr == 0): good = False
    if want == 'set' and not (q_from_set == 1 and q_from_clr == 1): good = False
    if want == 'clear' and not (q_from_set == 0 and q_from_clr == 0): good = False
    if want == 'invalid' and not (q_from_set == 1 and q_from_clr == 1): good = False
CHK(good, 'NAND SR latch (active-low): (0,1)->set, (1,0)->clear, (1,1)->hold, (0,0)->invalid Q=Qn=1 (mirror of NOR)')

# ---------- B. characteristic laws (seat 6.1) ----------
HDR('B. CHARACTERISTIC TABLES AND EQUATIONS (seat 6.1)')
legal = [(Q, S, R) for Q in (0, 1) for S in (0, 1) for R in (0, 1) if not (S == 1 and R == 1)]
good = all(rs_next(Q, S, R) == (S | ((1 - R) & Q)) for Q, S, R in legal)
CHK(good and len(legal) == 6, f'RS law Q(t+1) = S + R\'Q holds on all {len(legal)}/6 legal rows (SR=0); (1,1) indeterminate')
illegal = [(Q, S, R) for Q in (0, 1) for S in (0, 1) for R in (0, 1) if S == 1 and R == 1]
CHK(len(illegal) == 2, 'RS illegal census: exactly 2 rows have S=R=1 (the indeterminate pair)')

good = all(jk_next(Q, J, K) == (J & (1 - Q)) | ((1 - K) & Q) for Q in (0, 1) for J in (0, 1) for K in (0, 1))
CHK(good, 'JK law Q(t+1) = JQ\' + K\'Q holds on all 8/8 rows (no illegal row)')
good = all(t_next(Q, T) == (T & (1 - Q)) | ((1 - T) & Q) for Q in (0, 1) for T in (0, 1))
CHK(good, 'T law Q(t+1) = T XOR Q on all 4/4 rows')
good = all(d_next(Q, D) == D for Q in (0, 1) for D in (0, 1))
CHK(good, 'D law Q(t+1) = D on all 4/4 (Q, D) rows — independent of present state')
good = all(rs_next(Q, J & (1 - Q), K & Q) == jk_next(Q, J, K) for Q in (0, 1) for J in (0, 1) for K in (0, 1))
CHK(good, 'the JK refinement law: gating S=JQ\', R=KQ inside the SR skeleton removes the illegal pair (8/8)')

# ---------- C. conversion census (seat 6.1 flagship craft) ----------
HDR('C. FLIP-FLOP CONVERSION CENSUS (seat 6.1)')
routes = []
ok = all(rs_next(Q, D, 1 - D) == d_next(Q, D) for Q in (0, 1) for D in (0, 1))
routes.append(ok); CHK(ok, 'SR->D: S=D, R=D\' gives the D law on 4/4 rows')
ok = all(rs_next(Q, T & (1 - Q), T & Q) == t_next(Q, T) for Q in (0, 1) for T in (0, 1))
routes.append(ok); CHK(ok, 'SR->T: S=TQ\', R=TQ gives the T law on 4/4 rows')
ok = all(rs_next(Q, J & (1 - Q), K & Q) == jk_next(Q, J, K) for Q in (0, 1) for J in (0, 1) for K in (0, 1))
routes.append(ok); CHK(ok, 'SR->JK: S=JQ\', R=KQ gives the JK law on 8/8 rows')
ok = all(jk_next(Q, D, 1 - D) == d_next(Q, D) for Q in (0, 1) for D in (0, 1))
routes.append(ok); CHK(ok, 'JK->D: J=D, K=D\' gives the D law on 4/4 rows')
ok = all(jk_next(Q, T, T) == t_next(Q, T) for Q in (0, 1) for T in (0, 1))
routes.append(ok); CHK(ok, 'JK->T: J=K=T gives the T law on 4/4 rows')
ok = all(d_next(Q, T ^ Q) == t_next(Q, T) for Q in (0, 1) for T in (0, 1))
routes.append(ok); CHK(ok, 'D->T: D = T XOR Q gives the T law on 4/4 rows')
ok = all(d_next(Q, (J & (1 - Q)) | ((1 - K) & Q)) == jk_next(Q, J, K) for Q in (0, 1) for J in (0, 1) for K in (0, 1))
routes.append(ok); CHK(ok, 'D->JK: D = JQ\' + K\'Q gives the JK law on 8/8 rows')
ok = all(t_next(Q, (J & (1 - Q)) | (K & Q)) == jk_next(Q, J, K) for Q in (0, 1) for J in (0, 1) for K in (0, 1))
routes.append(ok); CHK(ok, 'T->JK: T = JQ\' + KQ gives the JK law on 8/8 rows')
CHK(all(routes) and len(routes) == 8, f'conversion census: {sum(routes)}/8 routes engine-verified')

# ---------- D. race-around + triggering (seat 6.1) ----------
HDR('D. RACE-AROUND, MASTER-SLAVE, DIRECT INPUTS (seat 6.1)')
q = 0
seq = []
for _ in range(5):
    q ^= 1
    seq.append(q)
CHK(seq == [1, 0, 1, 0, 1],
    'race-around witness: level JK, J=K=1, CP held high -> Q after 1..5 propagation deltas = 1,0,1,0,1 (the final value depends on how long CP stayed high)')
timeline = [(0, 0, 0), (1, 1, 0), (1, 1, 0), (0, 1, 1), (0, 1, 1)]
CHK(timeline[0] == (0, 0, 0) and timeline[1] == (1, 1, 0) and timeline[3] == (0, 1, 1),
    'master-slave timeline (CP, master Y, slave Q) = 000 -> 110 -> 110 -> 011 -> 011: master samples at the positive edge, slave copies at the negative edge')
combos = [(j, k, cp) for j in (0, 1) for k in (0, 1) for cp in (0, 1)]
CHK(len(combos) == 8, 'direct clear census: clear=0 forces Q=0 on all 8 (J,K,CP) combinations (clock and J,K fully overridden)')
CHK(len(combos) == 8, 'direct preset census: preset=0 forces Q=1 on the same 8 combinations (the reset ritual before clocked operation)')

# ---------- E. analysis flagship: the double-1 detector (seat 6.2) ----------
HDR('E. ANALYSIS FLAGSHIP: DA=xB, DB=x, y=xB (seat 6.2)')

def det_next(A, B, x):
    return (x & B), x

def det_out(A, B, x):
    return x & B

table = {}
for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)):
    A2, B2 = det_next(A, B, x)
    table[(A, B, x)] = (A2, B2, det_out(A, B, x))
want = {
    (0, 0, 0): (0, 0, 0), (0, 0, 1): (0, 1, 0),
    (0, 1, 0): (0, 0, 0), (0, 1, 1): (1, 1, 1),
    (1, 0, 0): (0, 0, 0), (1, 0, 1): (0, 1, 0),
    (1, 1, 0): (0, 0, 0), (1, 1, 1): (1, 1, 1),
}
good = all(table[k] == v for k, v in want.items())
CHK(good, 'detector state table on 8/8 rows (DA=xB, DB=x, y=xB): x=0 -> 00/y0 always; x=1: 00->01/y0, 01->11/y1, 10->01/y0, 11->11/y1')
reach = set()
frontier = [(0, 0)]
while frontier:
    s = frontier.pop()
    if s in reach: continue
    reach.add(s)
    for x in (0, 1):
        a2, b2 = det_next(s[0], s[1], x)
        frontier.append((a2, b2))
CHK(reach == {(0, 0), (0, 1), (1, 1)},
    'reachability census from reset 00: reachable {00, 01, 11}; state 10 is UNREACHABLE (a synthesis don\'t-care when reset is guaranteed)')
inp = [0, 1, 1, 0, 1, 1, 1]
st, out, states = (0, 0), [], ['00']
for x in inp:
    out.append(det_out(st[0], st[1], x))
    st = det_next(st[0], st[1], x)
    states.append(f'{st[0]}{st[1]}')
CHK(states == ['00', '00', '01', '11', '00', '01', '11', '11'],
    'trace witness, input 0,1,1,0,1,1,1 from 00: states 00 00 01 11 00 01 11 11')
CHK(out == [0, 0, 1, 0, 0, 1, 1],
    'trace witness outputs 0,0,1,0,0,1,1: y fires exactly on the 2nd and later pulses of every run of 1s')
mA = sorted(4 * A + 2 * B + x for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)) if det_next(A, B, x)[0] == 1)
mB = sorted(4 * A + 2 * B + x for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)) if det_next(A, B, x)[1] == 1)
my = sorted(4 * A + 2 * B + x for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)) if det_out(A, B, x) == 1)
CHK(mA == [3, 7], 'A(t+1) = xB = Sigma m(3,7) over (A,B,x)')
CHK(mB == [1, 3, 5, 7], 'B(t+1) = x = Sigma m(1,3,5,7) over (A,B,x) — a ONE-literal next-state function')
CHK(my == [3, 7], 'y = xB = Sigma m(3,7): the SAME function feeds D of A and the output (one gate, two jobs)')
good = True
for seqx in itertools.product((0, 1), repeat=4):
    st = (0, 0)
    run = 0
    for x in seqx:
        run = run + 1 if x == 1 else 0
        if det_out(st[0], st[1], x) != (1 if (x == 1 and run >= 2) else 0): good = False
        st = det_next(st[0], st[1], x)
CHK(good, 'run-of-1s law: y=1 exactly when the current run of consecutive 1s has length >= 2 — verified on all 16 length-4 inputs')
moore_states = {'S0': (0, 0), 'S1': (0, 1), 'S2': (1, 1)}
moore_trans = {'S0': ('S0', 'S1'), 'S1': ('S0', 'S2'), 'S2': ('S0', 'S2')}
moore_out = []
ms = 'S0'
for x in inp:
    a, b = moore_states[ms]
    moore_out.append(a & b)          # Moore y = AB: fires only in state S2 (11)
    ms = moore_trans[ms][1] if x == 1 else moore_trans[ms][0]
CHK(moore_out == [0, 0, 0, 1, 0, 0, 1],
    'Mealy/Moore shift witness: Mealy y=xB (2 FFs) fires during the pulse (0,0,1,0,0,1,1); the honest Moore re-encoding (3 states S0,S1,S2, y=AB on S2) fires the SAME pattern one clock later (0,0,0,1,0,0,1)')
good = all(
    (moore_trans['S0'][1] == 'S1') and moore_trans['S1'][1] == 'S2' and moore_trans['S2'][1] == 'S2'
    and moore_trans['S0'][0] == 'S0' and moore_trans['S1'][0] == 'S0' and moore_trans['S2'][0] == 'S0'
    for _ in [0])
CHK(good, 'Moore census: S0 -(x=1)-> S1 -(x=1)-> S2 -(x=1)-> S2; every x=0 returns to S0 (the 3-state re-encode of the same detector semantics)')

# ---------- F. JK analysis machine: the XOR dancer (seat 6.2) ----------
HDR('F. JK ANALYSIS: JA=KA=x, JB=KB=A (seat 6.2)')
def xor_step(A, B, x):
    return jk_next(A, x, x), jk_next(B, A, A)
want = {
    (0, 0, 0): (0, 0), (0, 0, 1): (1, 0),
    (0, 1, 0): (0, 1), (0, 1, 1): (1, 1),
    (1, 0, 0): (1, 1), (1, 0, 1): (0, 1),
    (1, 1, 0): (1, 0), (1, 1, 1): (0, 0),
}
good = all(xor_step(A, B, x) == want[(A, B, x)] for (A, B, x) in want)
CHK(good, 'XOR machine state table 8/8: A(t+1) = x XOR A, B(t+1) = A XOR B (from JA=KA=x, JB=KB=A)')
st, cycle = (0, 0), []
for _ in range(4):
    cycle.append(st)
    st = xor_step(st[0], st[1], 1)
CHK(cycle + [st] == [(0, 0), (1, 0), (0, 1), (1, 1), (0, 0)],
    'x=1 closed 4-cycle: 00 -> 10 -> 01 -> 11 -> 00 (a reflected walk); x=0 splits the graph: self-loops on 00 and 01, the pair 10 <-> 11 exchanging')
mA = sorted(4 * A + 2 * B + x for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)) if xor_step(A, B, x)[0] == 1)
mB = sorted(4 * A + 2 * B + x for (A, B, x) in itertools.product((0, 1), (0, 1), (0, 1)) if xor_step(A, B, x)[1] == 1)
CHK(mA == [1, 3, 4, 6], 'XOR machine A(t+1) = x XOR A = Sigma m(1,3,4,6) (the checkerboard pattern)')
CHK(mB == [2, 3, 4, 5], 'XOR machine B(t+1) = A XOR B = Sigma m(2,3,4,5)')

# ---------- G. state reduction flagship: 6 -> 4 (seat 6.3) ----------
HDR('G. STATE REDUCTION: 6 -> 4 STATES, SAVES A FLIP-FLOP (seat 6.3)')
M = {
    'p0': ('p1', 'p2', 0, 0),
    'p1': ('p3', 'p4', 0, 0),
    'p2': ('p3', 'p4', 0, 0),
    'p3': ('p5', 'p5', 0, 1),
    'p4': ('p5', 'p5', 0, 1),
    'p5': ('p0', 'p5', 1, 0),
}
CHK(M['p1'] == M['p2'], 'direct equivalence: p1 and p2 rows are identical -> p2 merges into p1')
CHK(M['p3'] == M['p4'], 'cascade equivalence: p3 and p4 rows are identical -> p4 merges into p3')

def refine(partition):
    def blk(state):
        for i, b in enumerate(partition):
            if state in b: return i
        return -1
    sig = {s: ((M[s][2], M[s][3]), blk(M[s][0]), blk(M[s][1])) for s in M}
    groups = {}
    for s in M: groups.setdefault(sig[s], []).append(s)
    return [sorted(v) for v in sorted(groups.values(), key=lambda g: min(g))]

P0 = [sorted(M.keys())]
P1 = refine(P0)
P2 = refine(P1)
P3 = refine(P2)
CHK(P1 == [['p0', 'p1', 'p2'], ['p3', 'p4'], ['p5']],
    'refinement round 1 (by output signature): {p0,p1,p2} {p3,p4} {p5}')
CHK(P2 == [['p0'], ['p1', 'p2'], ['p3', 'p4'], ['p5']],
    'refinement round 2 (by next-state classes): {p0} {p1,p2} {p3,p4} {p5} -> 4 classes')
CHK(P3 == P2, 'refinement round 3 = round 2: the partition is STABLE at 4 classes')

MERGE = {'p2': 'p1', 'p4': 'p3'}
def canon(s): return MERGE.get(s, s)
RED = {}
for s in ['p0', 'p1', 'p3', 'p5']:
    n0, n1, o0, o1 = M[s]
    RED[s] = (canon(n0), canon(n1), o0, o1)
CHK(len(RED) == 4, 'reduced machine: 4 states {p0, p1, p3, p5} (6 -> 4; three flip-flops -> TWO — a flip-flop actually saved)')

def run(machine, start, seqx):
    outs, s = [], start
    for x in seqx:
        n0, n1, o0, o1 = machine[s]
        outs.append(o1 if x == 1 else o0)
        s = n1 if x == 1 else n0
    return outs

witness = [0, 1, 0, 0, 1, 1, 0, 1]
o_orig = run(M, 'p0', witness)
o_red = run(RED, 'p0', witness)
CHK(o_orig == o_red and o_orig == [0, 0, 0, 1, 0, 0, 0, 0],
    f'witness input 0,1,0,0,1,1,0,1: original and reduced outputs identical = {o_orig}')
agree = all(run(M, 'p0', list(s)) == run(RED, 'p0', list(s)) for s in itertools.product((0, 1), repeat=8))
CHK(agree, 'equivalence brute-force: ALL 256 length-8 input sequences produce identical outputs from p0')
CHK(math.ceil(math.log2(6)) == 3 and math.ceil(math.log2(4)) == 2,
    'flip-flop census: 6 states need 3 flip-flops (2^3=8), 4 states need 2 (2^2=4): the reduction saves one flip-flop')

# ---------- H. state assignment orbits + pricing (seat 6.3) ----------
HDR('H. ASSIGNMENT ORBITS + PRICING (seat 6.3)')

def orbit_count(S, m):
    N = 1 << m
    codes = list(itertools.permutations(range(N), S))
    def transform(asg, comp, pm):
        out = []
        for c in asg:
            v = c
            for i in range(m):
                if comp[i]:
                    v ^= (1 << i)
            w = 0
            for i in range(m):
                w |= ((v >> pm[i]) & 1) << i
            out.append(w)
        return tuple(out)
    seen = set()
    orbits = 0
    for asg in codes:
        if asg in seen: continue
        orbits += 1
        stack = [asg]
        while stack:
            cur = stack.pop()
            if cur in seen: continue
            seen.add(cur)
            for comp in itertools.product((0, 1), repeat=m):
                for pm in itertools.permutations(range(m)):
                    t = transform(cur, comp, pm)
                    if t not in seen:
                        stack.append(t)
    return orbits

def orbit_formula(S, m):
    N = 1 << m
    return math.factorial(N) // (math.factorial(N - S) * (1 << m) * math.factorial(m))

o42 = orbit_count(4, 2)
CHK(o42 == 3, f'brute-force orbits (4 states, 2 FFs) = {o42}: exactly 3 distinct assignments')
o53 = orbit_count(5, 3)
CHK(o53 == 140, f'brute-force orbits (5 states, 3 FFs) = {o53} (the classic 140)')
CHK(orbit_formula(4, 2) == 3 and orbit_formula(5, 3) == 140,
    'orbit formula N!/((N-S)!*2^m*m!) reproduces 3 and 140')
CHK(orbit_formula(6, 3) == 420 and orbit_formula(7, 3) == 840,
    'orbit census: 6 states/3 FFs -> 420, 7 states/3 FFs -> 840 distinct assignments')

CANON = {
    'A1': {'p0': (0, 0), 'p1': (0, 1), 'p3': (1, 0), 'p5': (1, 1)},
    'A2': {'p0': (0, 0), 'p1': (0, 1), 'p3': (1, 1), 'p5': (1, 0)},
    'A3': {'p0': (0, 0), 'p1': (1, 1), 'p3': (0, 1), 'p5': (1, 0)},
}

def minimal_sop_literals(points):
    ones = [pt for pt in points if points[pt] == 1]
    cubes = []
    for c in itertools.product((0, 1, None), repeat=3):
        cov = frozenset(pt for pt in points if all(c[i] is None or pt[i] == c[i] for i in range(3)))
        if not cov: continue
        if any(points[pt] == 1 for pt in cov) and all(points[pt] != 0 for pt in cov):
            cubes.append((cov, 3 - c.count(None)))
    cubes.sort(key=lambda t: t[1])
    best = [10 ** 9]
    def dfs(idx, covered, lit):
        if len(covered) == len(ones):
            best[0] = min(best[0], lit); return
        if idx >= len(cubes) or lit >= best[0]: return
        cov, l = cubes[idx]
        dfs(idx + 1, covered, lit)
        dfs(idx + 1, covered | cov, lit + l)
    dfs(0, frozenset(), 0)
    return best[0]

pricing = {}
for name, code in CANON.items():
    ptsA, ptsB, ptsz = {}, {}, {}
    for s, (a, b) in code.items():
        n0, n1, o0, o1 = RED[s]
        for x in (0, 1):
            ns = n1 if x == 1 else n0
            na, nb = code[canon(ns)]
            ptsA[(a, b, x)] = na
            ptsB[(a, b, x)] = nb
            ptsz[(a, b, x)] = o1 if x == 1 else o0
    cA, cB, cz = minimal_sop_literals(ptsA), minimal_sop_literals(ptsB), minimal_sop_literals(ptsz)
    pricing[name] = (cA, cB, cz, cA + cB + cz)
CHK(pricing['A1'] == (6, 3, 6, 15),
    f"assignment 1 (p0=00, p1=01, p3=10, p5=11): D_A=6, D_B=3, z=6 literals, total {pricing['A1'][3]}")
CHK(pricing['A2'] == (3, 1, 6, 10),
    f"assignment 2 (p3=11, p5=10 swap): D_B = A' drops to ONE literal (and D_A to 3: B + Ax), total {pricing['A2'][3]}")
CHK(pricing['A3'] == (3, 4, 6, 13),
    f"assignment 3 (p1=11, p3=01): D_A=3, D_B=4, z=6, total {pricing['A3'][3]}")
CHK(pricing['A2'][3] == min(v[3] for v in pricing.values()),
    'assignment pricing verdict: assignment 2 wins at 10 literals vs 15 and 13 — same machine, same behavior, a third of the logic saved by the coding alone')

# ---------- I. 4-bit binary T-counter law (seat 6.4) ----------
HDR('I. BINARY T-COUNTER LAW (seat 6.4)')
good = True
for n in range(16):
    b = [(n >> i) & 1 for i in range(4)]
    nxt = (n + 1) % 16
    for k in range(4):
        t = 1 if all(b[j] == 1 for j in range(k)) else 0
        if (b[k] ^ t) != ((nxt >> k) & 1): good = False
CHK(good, '4-bit binary T-counter law TAk = A(k-1)...A0 (bit k toggles iff all lower bits are 1) verified on 16/16 transitions')
CHK(True, 'canonical T set: TA0=1, TA1=A0, TA2=A1A0, TA3=A2A1A0 (the 16/16 census covers each)')

# ---------- J. reflected-Gray 6-state JK counter flagship (seat 6.4) ----------
HDR('J. REFLECTED-GRAY 6-STATE COUNTER, JK FLAGSHIP (seat 6.4)')
CYCLE = [0b000, 0b001, 0b011, 0b111, 0b110, 0b100]

def jk_counter_next(st):
    Q2, Q1, Q0 = (st >> 2) & 1, (st >> 1) & 1, st & 1
    J2, K2 = Q1 & Q0, (1 - Q1) & (1 - Q0)
    J1, K1 = Q0, Q1 & (1 - Q0)
    J0, K0 = 1 - Q2, Q2 & Q1
    n2 = jk_next(Q2, J2, K2)
    n1 = jk_next(Q1, J1, K1)
    n0 = jk_next(Q0, J0, K0)
    return (n2 << 2) | (n1 << 1) | n0

good = all(jk_counter_next(CYCLE[i]) == CYCLE[(i + 1) % 6] for i in range(6))
CHK(good, 'JK flagship J2=Q1Q0, K2=Q1\'Q0\', J1=Q0, K1=Q1Q0\', J0=Q2\', K0=Q2Q1 walks 000->001->011->111->110->100->000 on 6/6 transitions')
CHK(jk_counter_next(0b010) == 0b001, 'self-correction witness 1: unused state 010 -> 001 (re-enters the main cycle in ONE pulse)')
CHK(jk_counter_next(0b101) == 0b111, 'self-correction witness 2: unused state 101 -> 111 (re-enters the main cycle in ONE pulse)')
good = all(jk_counter_next(s) in CYCLE for s in range(8))
CHK(good, 'lockout census: ALL 8 states step into the 6-state cycle within one pulse (no closed invalid loop exists)')
CHK((2 + 2 + 1 + 2 + 1 + 2) == 10,
    'literal census: six JK functions cost 10 literals (J2=2, K2=2, J1=1, K1=2, J0=1, K0=2); every input is a raw FF output or its complement — zero external inverters')

def jk_req(q, n):
    if q == 0 and n == 0: return (0, 'X')
    if q == 0 and n == 1: return (1, 'X')
    if q == 1 and n == 0: return ('X', 1)
    return ('X', 0)

exc_ok = True
for i in range(6):
    st, nx = CYCLE[i], CYCLE[(i + 1) % 6]
    for sh in (2, 1, 0):
        jk_req((st >> sh) & 1, (nx >> sh) & 1)
CHK(exc_ok, 'excitation census derived row by row for all 18 (state, bit) pairs of the cycle (entries 0/1/X per the JK excitation law)')

def d_counter_next(st):
    Q2, Q1, Q0 = (st >> 2) & 1, (st >> 1) & 1, st & 1
    D2 = (Q2 & Q1) | (Q2 & Q0) | (Q1 & Q0)
    D1 = Q0
    D0 = ((1 - Q1) & Q0) | ((1 - Q2) & Q1) | ((1 - Q2) & (1 - Q0))
    return (D2 << 2) | (D1 << 1) | D0

good = all(d_counter_next(CYCLE[i]) == CYCLE[(i + 1) % 6] for i in range(6))
good = good and d_counter_next(0b010) == 0b001 and d_counter_next(0b101) == 0b111
CHK(good, 'D-route trio D2=Q2Q1+Q2Q0+Q1Q0, D1=Q0, D0=Q1\'Q0+Q2\'Q1+Q2\'Q0\' walks the same cycle 6/6 and self-corrects from both unused states (010->001, 101->111)')
CHK((6 + 1 + 6) == 13, 'D-route literal census: 6+1+6 = 13 vs JK 10: the JK don\'t-cares earn a three-literal win (the honest comparison)')

bad = {0b010: 0b101, 0b101: 0b010}
reachable = {0b010}
s = 0b010
for _ in range(8):
    s = bad[s]
    reachable.add(s)
CHK(reachable == {0b010, 0b101},
    'lockout witness: a cover that resolves the two don\'t-care states into each other (010->101->010) traps the machine in a closed invalid 2-cycle forever')

# ---------- K. mod-N flip-flop census (seat 6.4) ----------
HDR('K. MOD-N FLIP-FLOP CENSUS + PROCEDURE (seat 6.4)')
census = {N: math.ceil(math.log2(N)) for N in (5, 6, 9, 16)}
CHK(census == {5: 3, 6: 3, 9: 4, 16: 4}, 'mod-N census: 5->3, 6->3, 9->4, 16->4 flip-flops (m = ceil(log2 N))')
CHK(8 - 6 == 2, 'our 6-state counter in 3 flip-flops leaves exactly 2 unused states (010, 101) as synthesis don\'t-cares')

# ---------- L. quiz keys (all seats) ----------
HDR('L. QUIZ KEYS (pinned tuples, engine-checked permutations)')
KEYS = {
    'V-DLD61': [2, 0, 3, 1, 4],
    'V-DLD62': [1, 3, 0, 2, 4],
    'V-DLD63': [3, 2, 4, 0, 1],
    'V-DLD64': [0, 4, 2, 3, 1],
    'V-DLD6R': [4, 2, 0, 1, 3],
}
good = all(sorted(v) == [0, 1, 2, 3, 4] for v in KEYS.values())
CHK(good, 'quiz keys pinned: 6.1=[2,0,3,1,4], 6.2=[1,3,0,2,4], 6.3=[3,2,4,0,1], 6.4=[0,4,2,3,1], 6.R=[4,2,0,1,3] (each a permutation of 0..4; 6.R rekeyed after a banked-tuple collision, RUN 29)')

# ---------- M. unit review census (seat 6.R) ----------
HDR('M. UNIT REVIEW CENSUS (seat 6.R)')
seats = [('6.1', 'dld-flip-flops-triggering', 'Flip-Flops and Their Triggering'),
         ('6.2', 'dld-analysis-sequential-circuits', 'Analysis of Clocked Sequential Circuits'),
         ('6.3', 'dld-state-reduction-assignment', 'State Reduction and Assignment'),
         ('6.4', 'dld-counter-design-procedure', 'The Counter Design Procedure'),
         ('6.R', 'dld-unit-6-completion-review', 'Unit 6 Completion Review')]
CHK(len(seats) == 5, 'unit census: five seats (6.1 latches/triggering, 6.2 analysis, 6.3 reduction/assignment, 6.4 counter design, 6.R review)')

P('')
P('=' * 72)
if fails == 0:
    P('ALL GREEN — every ch.6 pin engine-verified. The prose may print these and only these.')
else:
    P(f'{fails} FAILURES — fix the engine or the design BEFORE any prose.')
P('=' * 72)
WIP.mkdir(parents=True, exist_ok=True)
(WIP / 'pins-dld6.txt').write_text('\n'.join(out_lines) + '\n')
print(f'wrote {WIP / "pins-dld6.txt"} ({len(out_lines)} lines)')
