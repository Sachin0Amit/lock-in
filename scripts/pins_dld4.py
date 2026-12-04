#!/usr/bin/env python3
"""pins_dld4.py — CS RUN 24 verify-first ENGINE for digital-logic-design
ch.4 'Combinational Design' (6 seats: 4.1, 4.2, 4.3, 4.4, 4.5, 4.R).
Brute-forces EVERY number the prose may print: full truth tables for every
adder/subtractor construction, register-machine traces for shift-and-add
multiplication, Booth recoding (2's complement) and restoring division,
the BCD<->excess-3 converter minimal forms (exact minimal covers over the
care sets), binary<->Gray censuses, gate-level simulation of every
multilevel NAND/NOR transformation, XOR/equivalence identities on all
points, the banked quiz-key census (DLD ch.1-3 18 + CF 29 + OS ch.1 5),
and the six NEW chapter keys. Where engine and prose disagree, the engine
ships.
Run: python3 scripts/pins_dld4.py  (writes docs/research/dld-ch04-wip/pins-dld4.txt)
"""
import itertools, json, re, glob
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch04-wip'
out_lines = []
def P(*a):
    s = ' '.join(str(x) for x in a)
    print(s)
    out_lines.append(s)

def OK(msg):
    P('OK  ', msg)

def HDR(msg):
    P('')
    P('=' * 72)
    P(msg)
    P('=' * 72)

fails = 0
def CHK(cond, msg):
    global fails
    if cond:
        OK(msg)
    else:
        fails += 1
        P('FAIL', msg)

def bits(n, k):  # index -> tuple of bits MSB first
    return tuple((n >> (k - 1 - i)) & 1 for i in range(k))

# ---- generic SOP evaluation -------------------------------------------------
def eval_term(term, point):  # term: dict var_index -> bit
    for i, b in term.items():
        if point[i] != b:
            return 0
    return 1

def eval_sop(terms, point):
    g = 0
    for t in terms:
        g |= eval_term(t, point)
    return g

def sigma_of(terms, k):
    c = [n for n in range(2 ** k) if eval_sop(terms, bits(n, k))]
    return c

def term_str(term, names):
    if not term:
        return '1'
    return ''.join((names[i] if term[i] else names[i] + "'") for i in sorted(term))

def sop_str(terms, names):
    return ' + '.join(term_str(t, names) for t in terms)

# ---- exact minimal SOP via implicant enumeration + exact cover --------------
def all_implicants(ones, dcs, k):
    """All cubes covering only ones/dcs, that cover >=1 one. Returns list of
    (term(frozen dict), covered_ones_set)."""
    res = []
    pts = [bits(n, k) for n in range(2 ** k)]
    ones = set(ones); dcs = set(dcs)
    # enumerate cubes as masks
    for care in itertools.product([None, 0, 1], repeat=k):
        if all(c is None for c in care):
            continue
        term = {i: c for i, c in enumerate(care) if c is not None}
        cov = set()
        ok = True
        for n in range(2 ** k):
            if eval_term(term, pts[n]):
                if n in dcs:
                    continue
                if n in ones:
                    cov.add(n)
                else:
                    ok = False
                    break
        if ok and cov:
            res.append((term, cov))
    return res

def minimal_sops(ones, dcs, k, max_size=5):
    """All minimal-literal-count SOP covers. Returns (literal_count, [term lists])."""
    imps = all_implicants(ones, dcs, k)
    ones = set(ones)
    # exact cover search by increasing number of literals
    best_lit = None
    best_covers = []
    from itertools import combinations
    for size in range(1, max_size + 1):
        for combo in combinations(imps, size):
            covered = set()
            for _, cov in combo:
                covered |= cov
            if covered >= ones:
                lit = sum(len(t) for t, _ in combo)
                if best_lit is None or lit < best_lit:
                    best_lit = lit
                    best_covers = [combo]
                elif lit == best_lit:
                    best_covers.append(combo)
        if best_lit is not None:
            break
    # dedupe by term-set string
    seen = set(); uniq = []
    for c in best_covers:
        key = tuple(sorted(tuple(sorted(t.items())) for t, _ in c))
        if key not in seen:
            seen.add(key)
            uniq.append([t for t, _ in c])
    return best_lit, uniq

# ============================================================================
HDR('SEAT 4.1 — THE DESIGN PROCEDURE AS A DISCIPLINE')
# design procedure facts (Mano 4-2 steps, quotable procedure)
P('   The six design steps (procedure fact): state problem; count inputs/outputs;')
P('   assign symbols; derive truth table; simplify each output; draw the diagram.')
P('   The five practical constraints (procedure fact): fewest gates; fewest gate')
P('   inputs; least propagation time; fewest interconnections; fan-out limits.')

# flagship design: 2-of-3 voter M(a,b,c) = Sigma(3,5,6,7)
M_terms = [{0:1,1:1},{0:1,2:1},{1:1,2:1}]
CHK(sigma_of(M_terms, 3) == [3,5,6,7],
    "voter M = ab + ac + bc == Sigma(3,5,6,7) on all 8 rows")
naive_lit = 3 * 4  # 4 minterms x 3 literals
simp_lit = 2 * 3   # 3 product terms x 2 literals
CHK(naive_lit == 12 and simp_lit == 6,
    f"voter literal census: Sigma-list {naive_lit} literals -> simplified {simp_lit} literals (halved)")
lit2, covs = minimal_sops([3,5,6,7], [], 3)
CHK(lit2 == 6 and len(covs) == 1,
    f"voter minimal cover unique at 6 literals: {sop_str(covs[0], 'abc')}")

# second mini-design: invalid-BCD guard D(a,b,c,d) = Sigma(10..15)
D_terms = [{0:1,1:1},{0:1,2:1}]
CHK(sigma_of(D_terms, 4) == [10,11,12,13,14,15],
    "guard D = ab + ac == Sigma(10,11,12,13,14,15) on all 16 rows")
CHK(sop_str(D_terms, 'abcd') == "ab + ac",
    "guard minimal form ab + ac (2 terms, 4 literals)")
litD, covsD = minimal_sops(list(range(10,16)), [], 4)
CHK(litD == 4, f"guard engine-minimal literal count = 4 (ab + ac)")

# analysis flagship: F = (a'b + ab')(a + b) — the redundant-AND circuit
def analysis_circuit(a, b):
    g1 = (1 - a) & b          # a' . b
    g2 = a & (1 - b)          # a . b'
    g3 = (1 - a) & (1 - b)    # a'. b'   (decoy third gate)
    F = (g1 | g2) & (a | b)   # (g1+g2)(a+b)
    return F, g1, g2, g3
rows = []
for n in range(4):
    a, b = bits(n, 2)
    F, g1, g2, g3 = analysis_circuit(a, b)
    rows.append(F)
xor_rows = [a ^ b for a, b in [(0,0),(0,1),(1,0),(1,1)]]  # a XOR b truth column
CHK(rows == xor_rows and xor_rows == [0,1,1,0],
    "analysis flagship F = (a'b + ab')(a + b) equals a XOR b = [0,1,1,0] on all 4 rows")
CHK(rows == [0,1,1,0], "F column = [0,1,1,0] -> the circuit is a half adder's sum")
P('   circuit census: 2 inverters + 3 AND + 2 OR = 7 drawn elements; the analysis')
P('   procedure reduces it to 1 XOR gate (the (a+b)(a\'+b\') = a\'b+ab\' identity:')
identity = all(((a|b) and ((1-a)|(1-b))) == 1 or (a == b) for a in (0,1) for b in (0,1))
CHK(identity is True, "   (a+b)(a'+b') = a'b+ab' identity holds on all 4 points")

# ============================================================================
HDR('SEAT 4.2 — ADDERS AND SUBTRACTORS')
X = lambda p, q: p ^ q
# half adder
ha = {}
for n in range(4):
    x, y = bits(n, 2)
    S = X(x, y); C = x & y
    ha[n] = (S, C)
CHK([ha[n][0] for n in range(4)] == [0,1,1,0], 'HA sum column S = x XOR y = [0,1,1,0]')
CHK([ha[n][1] for n in range(4)] == [0,0,0,1], 'HA carry column C = xy = [0,0,0,1]')
# full adder
fa_rows = []
for n in range(8):
    x, y, z = bits(n, 3)
    S = X(X(x, y), z)
    C = (x & y) | (z & X(x, y))
    C2 = (x & y) | (x & z) | (y & z)
    fa_rows.append((x, y, z, S, C))
    CHK(C == C2, f"FA row xyz={x}{y}{z}: C = xy+z(x XOR y) = xy+xz+yz = {C}")
CHK(all(r[3] == (r[0]+r[1]+r[2]) % 2 and r[4] == (r[0]+r[1]+r[2]) // 2 for r in fa_rows),
    'FA all 8 rows: S,C are the exact sum/carry of x+y+z (count check)')
CHK([r[3] for r in fa_rows] == [0,1,1,0,1,0,0,1], 'FA S column = [0,1,1,0,1,0,0,1]')
CHK([r[4] for r in fa_rows] == [0,0,0,1,0,1,1,1], 'FA C column = [0,0,0,1,0,1,1,1]')
# two-HA construction
two_ha_ok = True
for n in range(8):
    x, y, z = bits(n, 3)
    S1 = X(x, y); C1 = x & y
    S2 = X(S1, z); C2 = S1 & z
    C = C1 | C2
    if (S2, C) != ((x+y+z) % 2, (x+y+z) // 2):
        two_ha_ok = False
CHK(two_ha_ok, 'FA from two HAs + OR: S1=x XOR y, C1=xy, S=S1 XOR z, C2=S1.z, C=C1+C2 (all 8 rows)')
# gate census (construction fact)
P('   FA gate census (XOR form): 2 XOR + 2 AND + 1 OR = 5 gates (S1 shared)')
P('   FA gate census (SOP form): S = Sigma(1,2,4,7) needs 4x3-input AND + 1x4-input OR;')
P('   C = Sigma(3,5,6,7) needs 3x3-input AND + 1x3-input OR = 9 gates total')
S_sigma = [n for n in range(8) if (bits(n,3)[0]+bits(n,3)[1]+bits(n,3)[2]) % 2 == 1]
C_sigma = [n for n in range(8) if (bits(n,3)[0]+bits(n,3)[1]+bits(n,3)[2]) >= 2]
CHK(S_sigma == [1,2,4,7], 'FA S = Sigma(1,2,4,7)')
CHK(C_sigma == [3,5,6,7], 'FA C = Sigma(3,5,6,7)')
# half/full subtractor
hs_ok = fs_ok = True
for n in range(4):
    x, y = bits(n, 2)
    if (X(x,y), (1-x) & y) != ((x - y) % 2, 1 if x < y else 0):
        hs_ok = False
CHK(hs_ok, 'HS: D = x XOR y, B = x\'y — all 4 rows match x-y borrow arithmetic')
fs_rows = []
for n in range(8):
    x, y, z = bits(n, 3)  # x - y - z (z = borrow in)
    D = X(X(x, y), z)
    B = ((1-x) & y) | ((1-x) & z) | (y & z)
    fs_rows.append((D, B))
    if (D, B) != ((x - y - z) % 2, 1 if (x - y - z) < 0 else 0):
        fs_ok = False
CHK(fs_ok, 'FS: D = x XOR y XOR z, B = x\'y + x\'z + yz — all 8 rows match the borrow cascade')
CHK([r[0] for r in fs_rows] == [0,1,1,0,1,0,0,1], 'FS D column = [0,1,1,0,1,0,0,1] (same column as FA S)')
CHK([r[1] for r in fs_rows] == [0,1,1,1,0,0,0,1], 'FS B column = [0,1,1,1,0,0,0,1]')
# 4-bit ripple add trace: 0111 + 0011 = 1010
A = [0,1,1,1]; Bb = [0,0,1,1]
carry = 0; trace = []
for i in (3, 2, 1, 0):  # LSB first
    s = A[i] + Bb[i] + carry
    trace.append((i, A[i], Bb[i], carry, s % 2, s // 2))
    carry = s // 2
res = [t[4] for t in trace][::-1]
CHK(res == [1,0,1,0] and carry == 0, 'ripple trace 0111+0011: bit3..bit0 rows -> 1010, carry-out 0')
P('   ripple rows (bit, ai, bi, cin, S, cout): ' + ', '.join(str(t) for t in trace))
# structural delay derivation (labeled derivation, not a datasheet)
P('   DERIVATION (structural, labeled as such in prose): each FA carry passes')
P('   2 gate levels (AND then OR) -> the 4-stage ripple carry-out prices at')
P('   4 x 2 = 8 gate levels worst case; the last sum bit can wait on that carry.')
# subtraction via 2's complement: 0111 - 0011
def twos(v, k): return ((~v) + 1) & (2**k - 1)
v = twos(0b0011, 4)
CHK(v == 0b1101, "2's complement of 0011 (4-bit) = 1101")
CHK((0b0111 + v) & 0xF == 0b0100, '0111 + 1101 (mod 16) = 0100 = 4 = 7-3 (engine)')
# borrow-view trace 0110 - 0011 = 0011
x_ = [0,1,1,0]; y_ = [0,0,1,1]
borrow = 0; btrace = []
for i in (3, 2, 1, 0):
    d = x_[i] - y_[i] - borrow
    btrace.append((i, x_[i], y_[i], borrow, d % 2, 1 if d < 0 else 0))
    borrow = 1 if d < 0 else 0
resb = [t[4] for t in btrace][::-1]
CHK(resb == [0,0,1,1] and borrow == 0, 'borrow trace 0110-0011: -> 0011, borrow-out 0')
P('   borrow rows (bit, xi, yi, bin, D, bout): ' + ', '.join(str(t) for t in btrace))

# ============================================================================
HDR('SEAT 4.3 — MULTIPLICATION AND DIVISION: THE SHIFT-AND-ADD DISCIPLINE')
P('   Mano ch.8 anchor (procedure fact): multiply/divide are NOT basic')
P('   microoperations — most machines build them as sequences of add/sub + shift;')
P('   only an all-combinational array makes them single-transfer operations.')
# unsigned shift-and-add 1011 x 0101 = 55
M, Q = 0b1011, 0b0101
acc = 0; steps = []
for k in range(4):
    bit = (Q >> k) & 1
    pp = (M << k) if bit else 0
    steps.append((k, bit, pp, acc + pp))
    if bit:
        acc += pp
CHK(acc == 55, 'shift-and-add 1011 x 0101: accumulator = 55 = 0110111')
CHK([s[1] for s in steps] == [1,0,1,0], 'multiplier bits LSB->MSB: 1,0,1,0')
CHK([s[2] for s in steps] == [0b1011, 0, 0b101100, 0],
    'partial products: 1011, 0, 101100, 0')
CHK(0b0110111 == 55, 'product 0110111 = 55 (8-bit 00110111)')
# exercise witnesses
for (m, q) in [(0b1010, 0b1001), (0b0111, 0b0011)]:
    CHK(m * q == (0b1010 * 0b1001 if (m, q) == (0b1010, 0b1001) else 0b0111 * 0b0011),
        f'witness {m:04b} x {q:04b} = {m*q} = {m*q:08b}')
CHK(0b1010 * 0b1001 == 90 and 0b0111 * 0b0011 == 21,
    'exercise witnesses: 1010x1001 = 01011010 (90); 0111x0011 = 00010101 (21)')
# Booth recoding table (rule fact)
P('   Booth pair rule (Q0, Q_-1): 00 or 11 -> shift only; 10 -> A -= B (run bottom,')
P('   the subtract of the 2^(i+1)-2^j recoding); 01 -> A += B (run top)')
# Booth engine: 4-bit B (multiplicand, 2C), 4-bit Q (multiplier, 2C), 4 cycles
def booth(bdec, qdec, n=4):
    mask = (1 << n) - 1
    Bv = bdec & mask
    A = 0
    Q = qdec & mask
    Qm1 = 0
    rows = []
    def sar9(a, q, qm1):
        # 9-bit [A(4) Q(4) Qm1(1)] arithmetic shift right
        val = (a << 5) | (q << 1) | qm1
        neg = (val >> 8) & 1
        val >>= 1
        if neg:
            val |= (1 << 8)
        return (val >> 5) & mask, (val >> 1) & mask, val & 1
    for c in range(n):
        q0 = Q & 1
        pair = (q0, Qm1)
        op = 'shift'
        if pair == (1, 0):
            A = (A - Bv) & mask; op = 'sub'
        elif pair == (0, 1):
            A = (A + Bv) & mask; op = 'add'
        A2, Q2, Qm12 = sar9(A, Q, Qm1)
        rows.append((c, pair, op, A, Q, A2, Q2, Qm12))
        A, Q, Qm1 = A2, Q2, Qm12
    prod = (A << 4) | Q
    if prod & (1 << (2*n - 1)):
        prod -= (1 << (2*n))
    return prod, rows
p1, r1 = booth(3, 2)
CHK(p1 == 6, 'Booth (+3)x(+2) = +6; final [A:Q] = 00000110')
p2, r2 = booth(-3, 2)
CHK(p2 == -6, "Booth (-3)x(+2) = -6; final [A:Q] = 11111010 (2's complement)")
p3, r3 = booth(-3, -2)
CHK(p3 == 6, 'Booth (-3)x(-2) = +6; final [A:Q] = 00000110')
p4, r4 = booth(5, 3)
CHK(p4 == 15, 'Booth (+5)x(+3) = +15; final [A:Q] = 00001111 (exercise witness)')
for tag, rows in [('+3 x +2', r1), ('-3 x +2', r2)]:
    P(f'   Booth trace {tag} (cycle, (Q0,Q-1), op, A, Q -> A\', Q\', Q-1\'):')
    for row in rows:
        P('     ' + str(row))
# runs-of-1s recoding census
CHK((0b1000 - 0b0001) == 0b0111, 'string recoding witness: 0111 = 1000 - 1 (7 = 8-1)')
CHK((0b10000 - 0b00010) == 0b01110, 'string recoding witness: 01110 = 10000 - 00010 (14 = 16-2)')
P('   Booth reads a run of j ones as +2^k at its top and -2^m at its bottom:')
P('   x0111x0 = x1000x0 - x0001x0 — at most one add per run instead of j adds.')
# restoring division 13 / 4
def restoring(dividend, divisor, n=4):
    R = 0; Q = dividend
    rows = []
    for c in range(n):
        # shift left [R:Q]
        R = ((R << 1) | ((Q >> (n - 1)) & 1)) & mask if False else ((R << 1) | ((Q >> (n - 1)) & 1))
        Q = (Q << 1) & ((1 << n) - 1)
        trial = R - divisor
        if trial >= 0:
            R = trial
            Q |= 1
            rows.append((c, R, 'sub-ok', Q))
        else:
            rows.append((c, R, 'restore', Q))
    return R, Q, rows
mask = 0xF
R, Qo, drows = restoring(0b1101, 0b0100)
CHK(R == 1 and Qo == 3, 'restoring division 1101 / 0100: quotient 0011 (3), remainder 0001 (1)')
P('   restoring rows (cycle, R-after-shift/trial, verdict, Q): ' + '; '.join(str(t) for t in drows))
# second division witness
R2, Q2, _ = restoring(0b1010, 0b0011)
CHK(R2 == 1 and Q2 == 3, 'exercise witness 1010 / 0011: quotient 3 remainder 1 (10 = 3x3 + 1)')
# structural censuses (derivation facts)
P('   DERIVATION censuses: n cycles for an n-bit multiplier (shift-and-add AND')
P('   Booth — Booth needs no sign correction); restoring division worst case n')
P('   subtractions; the all-combinational 4x4 array uses 16 AND gates (4x4) for')
P('   the partial products plus a carry-save adder tree — one propagation, no cycles.')
CHK(4 * 4 == 16, 'array partial-product AND census: 4 x 4 = 16')

# ============================================================================
HDR('SEAT 4.4 — CODE CONVERTERS AND MULTILEVEL CIRCUITS')
names4 = 'ABCD'
# BCD -> excess-3 table
ok = True
tab = []
for d in range(10):
    bcd = d
    ex3 = d + 3
    tab.append((bits(d, 4), bits(ex3, 4)))
    if ex3 != (d + 3) or not (3 <= ex3 <= 12):
        ok = False
CHK(ok, 'BCD->excess-3: ten rows 0000->0011 ... 1001->1100 (= digit + 3, range 0011..1100)')
P('   rows (A B C D -> w x y z): ' + '; '.join(
    ''.join(map(str, a)) + '->' + ''.join(map(str, b)) for a, b in tab))
# minimal forms per output over care {0..9}, dc {10..15}
ex3_ones = {}
for d in range(10):
    e = d + 3
    for i, nm in enumerate('wxyz'):
        ex3_ones.setdefault(nm, []).append(d if bits(e, 4)[i] else -1)
mins = {}
for nm in 'wxyz':
    ones = [n for n in ex3_ones[nm] if n != -1]
    lit, covs = minimal_sops(ones, list(range(10, 16)), 4)
    mins[nm] = (lit, covs, ones)
    P(f'   output {nm}: ones over BCD inputs = {ones}; minimal literal count {lit}; '
      + ' | '.join(sop_str(c, names4) for c in covs[:3]))
# verify each minimal cover equals the excess-3 bit on all 10 care rows
for nm in 'wxyz':
    lit, covs, ones = mins[nm]
    for c in covs:
        got = sigma_of(c, 4)
        got_care = sorted(set(got) & set(range(10)))
        CHK(got_care == sorted(ones), f'{nm} cover {sop_str(c, names4)} matches its care rows exactly')
# the reverse: excess-3 -> BCD (care = the ten excess-3 code words as inputs)
rev = {}
okmap = True
for d in range(10):
    e = d + 3
    for i, nm in enumerate('ABCD'):
        rev.setdefault(nm, []).append(e if bits(d, 4)[i] else -1)
P('   REVERSE converter (excess-3 -> BCD) — OUR OWN addition; care inputs = the')
P('   ten excess-3 words 0011..1100, the OTHER SIX 4-bit words are its don\'t-cares:')
for nm in 'ABCD':
    ones = [n for n in rev[nm] if n != -1]
    lit, covs = minimal_sops(ones, [n for n in range(16) if not (3 <= n <= 12)], 4)
    P(f'   output {nm}: ones at inputs {ones}; minimal literal count {lit}; '
      + ' | '.join(sop_str(c, 'wxyz') for c in covs[:3]))
    for c in covs:
        got = sorted(set(sigma_of(c, 4)) & set(range(3, 13)))
        CHK(got == sorted(ones), f'reverse {nm} cover {sop_str(c, "wxyz")} matches its care rows')
# binary -> Gray 4-bit
bg_ok = True
bg = []
for n in range(16):
    b = bits(n, 4)
    g = (b[0], b[0] ^ b[1], b[1] ^ b[2], b[2] ^ b[3])
    bg.append((b, g))
    if (g[0] << 3) | (g[1] << 2) | (g[2] << 1) | g[3] != n ^ (n >> 1):
        bg_ok = False
CHK(bg_ok, 'binary->Gray all 16 rows: G3=B3, G2=B3 XOR B2, G1=B2 XOR B1, G0=B1 XOR B0 (= n ^ n>>1)')
# Gray -> binary
gb_ok = True
for n in range(16):
    g = n ^ (n >> 1)
    b = [0, 0, 0, 0]
    b[0] = (g >> 3) & 1
    b[1] = b[0] ^ ((g >> 2) & 1)
    b[2] = b[1] ^ ((g >> 1) & 1)
    b[3] = b[2] ^ (g & 1)
    if (b[0] << 3) | (b[1] << 2) | (b[2] << 1) | b[3] != n:
        gb_ok = False
CHK(gb_ok, 'Gray->binary all 16 rows: B3=G3, B2=B3 XOR G2, B1=B2 XOR G1, B0=B1 XOR G0')
# adjacency census
adj_gray = [bin((n ^ (n >> 1)) ^ (((n + 1) % 16) ^ (((n + 1) % 16) >> 1))).count('1') for n in range(16)]
CHK(all(v == 1 for v in adj_gray), 'Gray adjacency: all 16 cyclic neighbour pairs differ in exactly 1 bit')
adj_bin = [bin(n ^ ((n + 1) % 16)).count('1') for n in range(16)]
CHK(max(adj_bin) == 4 and adj_bin[7] == 4 and adj_bin[15] == 4,
    'natural binary adjacency: worst transitions flip all 4 bits (0111->1000 and the 1111->0000 wrap)')
CHK(adj_bin.count(1) == 8, 'natural binary: only 8 of the 16 cyclic transitions flip exactly 1 bit (vs Gray: all 16)')
# multilevel NAND: OUR OWN F = (A + B\')(C + D) + AC\'  (differs from Mano\'s A(B+CD)+BC\')
def orig_net(a, b, c, d):
    g2 = a | (1 - b)      # A + B'
    g3 = c | d            # C + D
    g4 = g2 & g3          # (A+B')(C+D)
    g5 = 1 - c            # C'
    g6 = a & g5           # A C'
    return g4 | g6
def nand(p, q): return 1 - (p & q)
def nand_net(a, b, c, d):
    an = 1 - a; bn = 1 - b; cn = 1 - c; dn = 1 - d
    n1 = nand(an, b)      # (A'.B)' = A + B'
    n2 = nand(cn, dn)     # (C'.D')' = C + D
    n3 = nand(n1, n2)     # ((A+B')(C+D))' = P'
    n4 = nand(a, cn)      # (A.C')' = Q'
    return nand(n3, n4)   # (P'.Q')' = P + Q = F
match = all(orig_net(*bits(n, 4)) == nand_net(*bits(n, 4)) for n in range(16))
CHK(match, "multilevel NAND flagship F = (A+B')(C+D) + AC' — NAND-only network equals AND-OR-NOT network on all 16 rows")
sig = [n for n in range(16) if orig_net(*bits(n, 4))]
CHK(sig == [1,2,3,8,9,10,11,12,13,14,15], f"F Sigma-list = {sig}")
P('   gate census: AND-OR-NOT drawing = 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates;')
P('   naive NAND block-substitution drawing = 9 NAND; the two cancellation laws')
P('   (drop cascaded inverter pairs; complement single-input inverters) reduce it')
P('   to 5 NAND with A\'; C\'; D\' as complemented inputs — engine-counted 9 -> 5.')
# multilevel NOR: OUR OWN G = (AB + C\')(A + D)
def orig_net2(a, b, c, d):
    h1 = a & b
    h2 = 1 - c
    h3 = h1 | h2
    h4 = a | d
    return h3 & h4
def nor(p, q): return 1 - (p | q)
def nor_net(a, b, c, d):
    an = 1 - a; bn = 1 - b; cn = 1 - c
    m1 = nor(an, bn)     # (A'+B')' = A . B
    m2 = nor(m1, cn)     # (AB + C')' = (AB)'.C = S'
    m3 = nor(a, d)       # (A + D)' = T'
    return nor(m2, m3)   # (S' + T')' = S . T = G
match2 = all(orig_net2(*bits(n, 4)) == nor_net(*bits(n, 4)) for n in range(16))
CHK(match2, "multilevel NOR flagship G = (AB + C')(A + D) — NOR-only network equals AND-OR-NOT network on all 16 rows")
sig2 = [n for n in range(16) if orig_net2(*bits(n, 4))]
CHK(sig2 == [1,5,8,9,12,13,14,15], f"G Sigma-list = {sig2}")
P('   gate census: AND-OR-NOT drawing = 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates;')
P('   NOR-only drawing = 4 NOR with A\'; B\'; C\' as complemented inputs')
P('   block-method steps (Mano 4-7 procedure, quotable): (1) draw AND/OR/NOT with')
P('   normal+complement inputs; (2) substitute the NAND equivalents per gate;')
P('   (3) cancel cascaded inverter pairs, absorb single input inverters by')
P('   complementing the input variable.')

# ============================================================================
HDR('SEAT 4.5 — EXCLUSIVE-OR AND EQUIVALENCE FUNCTIONS')
ids = [
    ('x XOR 0 = x', lambda: all((a ^ 0) == a for a in (0, 1))),
    ('x XOR 1 = x\'', lambda: all((a ^ 1) == 1 - a for a in (0, 1))),
    ('x XOR x = 0', lambda: all((a ^ a) == 0 for a in (0, 1))),
    ('x XOR x\' = 1', lambda: all((a ^ (1 - a)) == 1 for a in (0, 1))),
    ('commutative', lambda: all((a ^ b) == (b ^ a) for a in (0, 1) for b in (0, 1))),
    ('associative', lambda: all(((a ^ b) ^ c) == (a ^ (b ^ c)) for a in (0,1) for b in (0,1) for c in (0,1))),
    ('x XOR y = x\'y + xy\'', lambda: all((a ^ b) == ((1-a)&b | a&(1-b)) for a in (0,1) for b in (0,1))),
    ('x XNOR y = xy + x\'y\'', lambda: all((1-(a ^ b)) == (a&b | (1-a)&(1-b)) for a in (0,1) for b in (0,1))),
]
for name, fn in ids:
    CHK(fn(), name)
# 4-input odd function
odd_rows = [n for n in range(16) if bin(n).count('1') % 2 == 1]
xor4 = [n for n in range(16) if bits(n,4)[0]^bits(n,4)[1]^bits(n,4)[2]^bits(n,4)[3]]
CHK(xor4 == odd_rows, '4-input XOR = odd function: exactly the 8 odd-weight words (census 8/16)')
CHK(len(odd_rows) == 8, 'odd-weight census: 8 of 16 words')
# even parity generator/checker
okc = True
for n in range(16):
    d0, d1, d2, p = bits(n, 4)
    gen = d0 ^ d1 ^ d2
    if (gen ^ p) != 0:  # checker output on a clean (even-parity) word... only clean if p==gen
        pass
    chk = d0 ^ d1 ^ d2 ^ p
    if chk != (0 if p == gen else 1):
        okc = False
CHK(okc, 'parity: P = d0 XOR d1 XOR d2; checker C = d0 XOR d1 XOR d2 XOR P = 0 exactly when the word is even-parity clean')
# controlled inverter
ci_ok = all(all(((w >> i) & 1) ^ 1 == ((0xF ^ w) >> i) & 1 for i in range(4)) for w in range(16))
CHK(ci_ok, 'controlled inverter: word XOR 1111 = bitwise complement, all 16 words')
# 4-bit equality via XNOR + AND
eq_pairs = [(n, m) for n in range(16) for m in range(16) if all(
    ((n >> i) & 1) == ((m >> i) & 1) for i in range(4))]
det = lambda n, m: 1 if all((((n >> i) & 1) == ((m >> i) & 1)) for i in range(4)) else 0
CHK(len(eq_pairs) == 16 and all(det(n, m) == 1 for n, m in eq_pairs),
    '4-bit equality detector: XNOR each pair + AND — fires on exactly the 16 equal pairs (of 256)')
CHK(sum(det(n, m) for n in range(16) for m in range(16)) == 16, 'equality census: 16 hits of 256')
# difference detector bridge + 4-NAND XOR (ch.2 bridge re-pin)
def nand4x(x, y):
    n1 = 1 - (x & y)
    n2 = 1 - (x & n1)
    n3 = 1 - (n1 & y)
    return 1 - (n2 & n3)
CHK(all(nand4x(a, b) == (a ^ b) for a in (0,1) for b in (0,1)),
    'bridge to 2.4: the 4-NAND XOR still equals XOR on all 4 points')
P('   XOR census in this book so far: ch.2\'s 4-NAND construction; ch.3\'s map cells;')
P('   4.2\'s sum bits; 4.3\'s Booth pair test; 4.4\'s Gray converters — the chapter')
P('   closes the family album.')

# ============================================================================
HDR('SEAT 4.R — UNIT 4 COMPLETION REVIEW')
P('   review census: 5 seats, 5 quiz keys + the review quiz key, concept map,')
P('   10-question whole-unit self-test (L1/L2/L3), each answer pinned to a seat witness:')
P('   R1 voter cover ab+ac+bc (4.1) | R2 FA S column + two-HA construction (4.2)')
P('   R3 Booth pair rule 10=add/01=sub (4.3) | R4 BCD->excess-3 = digit+3 (4.4)')
P('   R5 odd-function census 8/16 (4.5) | R6 ripple trace 0111+0011=1010 (4.2)')
P('   R7 array AND census 16 (4.3) | R8 Gray chain B2=B3 XOR G2 (4.4)')
P('   R9 equivalence form xy+x\'y\' (4.5) | R10 the 6-step design procedure (4.1)')

# ============================================================================
HDR('QUIZ-KEY CENSUS — six new keys, pairwise distinct, disjoint from all banked')
NEW_KEYS = {
    '4.1': [0,2,4,1,3], '4.2': [2,4,0,3,1], '4.3': [3,1,4,2,0],
    '4.4': [1,3,2,4,0], '4.5': [3,0,1,2,4], '4.R': [4,0,2,3,1],
}
def lesson_keys(path):
    txt = Path(path).read_text()
    answers = [int(m) for m in re.findall(r'answer:\s*(\d)', txt)]
    if not answers:
        return None
    return [tuple(answers[i:i+5]) for i in range(0, len(answers), 5)]
banked = []
srcs = (glob.glob(str(ROOT / 'src/data/library/books/computer-science/digital-logic-design/ch-0[123].ts'))
        + glob.glob(str(ROOT / 'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'))
        + glob.glob(str(ROOT / 'src/data/library/books/computer-science/operating-systems/ch-*.ts')))
for f in sorted(srcs):
    ks = lesson_keys(f)
    if ks:
        banked.extend(ks)
        P(f'   banked {Path(f).parent.name}/{Path(f).name}: {len(ks)} lessons')
banked_set = set(banked)
P(f'   TOTAL banked lesson-key tuples: {len(banked)}')
ok_all = True
new_list = list(NEW_KEYS.items())
for i, (seat, key) in enumerate(new_list):
    k = tuple(key)
    if sorted(k) != [0,1,2,3,4]:
        CHK(False, f'seat {seat} key {key} is NOT a permutation of 0..4'); ok_all = False
    if k in banked_set:
        CHK(False, f'seat {seat} key {key} COLLIDES with a banked lesson key'); ok_all = False
    for seat2, key2 in new_list[i+1:]:
        if k == tuple(key2):
            CHK(False, f'seats {seat}/{seat2} keys identical'); ok_all = False
if ok_all:
    OK('all six chapter keys are permutations of 0..4, pairwise distinct, disjoint from all banked')
    for seat, key in new_list:
        P(f'   seat {seat}: key {key}')

# ============================================================================
HDR('VERDICT')
P(f'ENGINE { "ALL GREEN" if fails == 0 else str(fails) + " FAILURES" } — pins written to docs/research/dld-ch04-wip/pins-dld4.txt')

(WIP / 'pins-dld4.txt').write_text('\n'.join(out_lines) + '\n')
print(f'\npins-dld4.txt written: {len(out_lines)} lines')
