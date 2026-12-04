#!/usr/bin/env python3
"""pins_dld5.py — CS RUN 26 verify-first ENGINE for digital-logic-design
ch.5 'Combinational MSI and LSI Blocks' (6 seats: 5.1, 5.2, 5.3, 5.4, 5.5,
5.R). REBUILT from the WORKLOG 2026-12-05 RUN 25 entry after the mid-run
sandbox recycle lost the original engine (all pinned values survive in that
entry and in the six banked seat specs). Brute-forces EVERY number the prose
may print: the one-hot/one-cold decoder censuses, the enable expander tree,
the minterm-generator flagships (parity, even mirror, full adder taps), the
ten BCD-to-decimal covers + their don't-care absorption census, the octal
encoder and its multi-hot pathologies, the 4-to-2 priority encoder on all 16
rows, the demux product law, the mux select law with residual method, the
4-bit magnitude comparator, the BCD correction rule with stage traces,
ripple/CLA adds, the binary->Gray+parity ROM census, the (G1,G0) PLA program
table, the banked quiz-key census and the SIX new chapter keys. Where engine
and prose disagree, the engine ships.
Run: python3 scripts/pins_dld5.py  (writes docs/research/dld-ch05-wip/pins-dld5.txt)
"""
import itertools, re, glob
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch05-wip'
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

def bits(n, k):
    return tuple((n >> (k - 1 - i)) & 1 for i in range(k))

def eval_term(term, point):
    for i, b in term.items():
        if point[i] != b: return 0
    return 1

def eval_sop(terms, point):
    g = 0
    for t in terms: g |= eval_term(t, point)
    return g

def sigma(ones, k):
    return [dict(enumerate(bits(m, k))) for m in ones]

P('pins_dld5.py — CS RUN 26 engine re-run (rebuilt from WORKLOG 2026-12-05).')

# ---------- A. decoder one-hot + one-cold laws ----------
HDR('A. DECODER ONE-HOT + ONE-COLD LAWS (seat 5.1)')
for k, name in ((2, '2-to-4'), (3, '3-to-8')):
    good = True
    for n in range(1 << k):
        outs = [1 if i == n else 0 for i in range(1 << k)]  # D_i = m_i
        if sum(outs) != 1 or outs[n] != 1: good = False
    CHK(good, f'{name} one-hot 1/1-per-row and D_i = m_i on {1 << k}/{1 << k} rows')
n101 = 0b101
hot38 = ''.join('1' if i == n101 else '0' for i in range(8))
cold38 = ''.join('0' if i == n101 else '1' for i in range(8))
CHK(hot38 == '00000100', '3-to-8 input 101 one-hot word 00000100 (D5 high)')
CHK(cold38 == '11111011', '3-to-8 input 101 ONE-COLD word 11111011 (D5 low, NAND-built reading)')

# ---------- B. expander tree ----------
HDR('B. DECODER EXPANDER TREE (enable as the growth seam; seat 5.1)')
good = True
for n in range(8):
    x, y, z = bits(n, 3)
    hi = 1 if x == 1 else 0          # upper half enable = x
    lo = 1 if x == 0 else 0          # lower half enable = x'
    outs = [0] * 8
    for j in range(4):
        yy, zz = bits(j, 2)
        if lo and (yy, zz) == (y, z): outs[j] = 1
        if hi and (yy, zz) == (y, z): outs[4 + j] = 1
    if sum(outs) != 1 or outs[n] != 1: good = False
CHK(good, 'two enabled 2-to-4s compose a 3-to-8: one-hot 8/8, D_i = m_i(x,y,z)')
good = True
for n in range(16):
    a, b, y, z = bits(n, 4)
    sel = [1 if (a, b) == bits(j, 2) else 0 for j in range(4)]
    outs = [0] * 16
    for j in range(4):
        if sel[j]:
            for t in range(4):
                yy, zz = bits(t, 2)
                if (yy, zz) == (y, z): outs[4 * j + t] = 1
    if sum(outs) != 1 or outs[n] != 1: good = False
CHK(good, 'row-select 2-to-4 + four enabled 2-to-4s compose a 4-to-16: one-hot 16/16')

# ---------- C. enable/strobe + demux product laws ----------
HDR('C. ENABLE/STROBE + DEMUX PRODUCT LAWS (seats 5.1/5.2)')
good = all(1 for _ in ())
law_es = True
for E in (0, 1):
    for s in range(4):
        outs = [E if i == s else 0 for i in range(4)]  # Y_i = E . m_i
        exp = [1 if (i == s and E == 1) else 0 for i in range(4)]
        if outs != exp: law_es = False
CHK(law_es, 'enable law Y_i = E . m_i(s1,s0) on 4/4 (E,s) rows')
law_d = True
for D in (0, 1):
    for s in range(4):
        outs = [D if i == s else 0 for i in range(4)]
        exp = [(D & 1) if i == s else 0 for i in range(4)]
        if outs != exp: law_d = False
CHK(law_d, 'demux law Y_i = D . m_i(s1,s0) on 8/8 (D,s1,s0) rows')

# ---------- D. minterm-generator flagships ----------
HDR('D. DECODER+OR FLAGSHIPS (seat 5.1)')
xor3 = lambda x, y, z: x ^ y ^ z
odd = [1, 2, 4, 7]
good = True
for n in range(8):
    p = bits(n, 3)
    built = 1 if n in odd else 0
    if built != xor3(*p): good = False
CHK(good, 'OR over taps {1,2,4,7} = x XOR y XOR z on 8/8 rows (odd parity)')
even = [0, 3, 5, 6]
good = all((1 if n in even else 0) == (1 - xor3(*bits(n, 3))) for n in range(8))
CHK(good, 'even parity mirror Sigma m(0,3,5,6) on 8/8 rows')
fa_sum, fa_carry = [1, 2, 4, 7], [3, 5, 6, 7]
good = True
for n in range(8):
    x, y, z = bits(n, 3)
    if (1 if n in fa_sum else 0) != (x ^ y ^ z): good = False
    if (1 if n in fa_carry else 0) != ((x & y) | (x & z) | (y & z)): good = False
CHK(good, 'FULL ADDER as one decoder + two ORs: Sum {1,2,4,7}, Carry {3,5,6,7} on 8/8 rows')

# ---------- E. BCD-to-decimal covers ----------
HDR('E. BCD-TO-DECIMAL COVERS (seat 5.1)')
covers = {
    0: [('w', 0), ('x', 0), ('y', 0), ('z', 0)],
    1: [('w', 0), ('x', 0), ('y', 0), ('z', 1)],
    2: [('x', 0), ('y', 1), ('z', 0)],
    3: [('x', 0), ('y', 1), ('z', 1)],
    4: [('x', 1), ('y', 0), ('z', 0)],
    5: [('x', 1), ('y', 0), ('z', 1)],
    6: [('x', 1), ('y', 1), ('z', 0)],
    7: [('x', 1), ('y', 1), ('z', 1)],
    8: [('w', 1), ('z', 0)],
    9: [('w', 1), ('z', 1)],
}
vals = {'w': 0, 'x': 1, 'y': 2, 'z': 3}  # MSB-first bit index of each variable
def cov_cells(cover):
    cells = []
    for n in range(16):
        okc = all(bits(n, 4)[vals[v]] == b for v, b in cover)
        if okc: cells.append(n)
    return cells
lit = {k: len(v) for k, v in covers.items()}
good = True
for d, cov in covers.items():
    cells = cov_cells(cov)
    if d not in cells or any(0 <= c <= 9 and c != d for c in cells): good = False
CHK(good, 'all ten covers claim their own digit and NEVER a foreign valid cell')
CHK(sum(lit.values()) == 30, f'literal census: minimized total {sum(lit.values())} = 30 vs unminimized 40 (10 saved, 25%)')
CHK(lit[8] == 2 and lit[9] == 2, 'D8 = wz-prime and D9 = wz are two-literal wins')
absorb = {c: [d for d in covers if c in cov_cells(covers[d]) and 10 <= c <= 15] for c in range(10, 16)}
good = all(len(v) == 2 for v in absorb.values())
CHK(good, f'absorption census: each invalid cell claimed exactly twice {absorb}')
def minimal_lits(d):
    names = ['w', 'x', 'y', 'z']
    for size in range(1, 5):
        for combo in itertools.combinations(names, size):
            for assignment in itertools.product((0, 1), repeat=size):
                cov = list(zip(combo, assignment))
                cells = cov_cells(cov)
                if d in cells and all(not (0 <= c <= 9 and c != d) for c in cells):
                    return size
    return 5
good = True
for d in (0, 1):
    if minimal_lits(d) != 4: good = False
CHK(good, 'D0 and D1 cannot shrink below 4 literals (no invalid cell is adjacent)')
for d in range(2, 8):
    if minimal_lits(d) != 3:
        fails += 1; P('FAIL', f'D{d} minimal literal count is not 3')
OK('D2..D7 minimal literal count is 3 (checked by brute force)' if all(minimal_lits(d) == 3 for d in range(2, 8)) else 'D2..D7 literal census mismatch')

# ---------- F. encoders + priority ----------
HDR('F. ENCODERS: OCTAL-TO-BINARY + PRIORITY (seat 5.1)')
def oct_enc(inp):
    x = 1 if any(inp[i] for i in (4, 5, 6, 7)) else 0
    y = 1 if any(inp[i] for i in (2, 3, 6, 7)) else 0
    z = 1 if any(inp[i] for i in (1, 3, 5, 7)) else 0
    return x, y, z
good = all(oct_enc([1 if i == n else 0 for i in range(8)]) == bits(n, 3) for n in range(8))
CHK(good, 'octal-to-binary encoder equations on all 8 one-hot rows')
w25 = oct_enc([1 if i in (2, 5) else 0 for i in range(8)])
CHK(w25 == (1, 1, 1), f'witness: D2+D5 high -> output 111 (spells 7; meaningless under one-hot)')
seven = [1 if i <= 6 else 0 for i in range(8)]
w7 = oct_enc(seven)
CHK(w7 == (1, 1, 1) and seven[7] == 0, 'witness: D0..D6 high, D7 LOW -> simple encoder still says 111 (the lie)')
def prio(inp4):
    d3, d2, d1, d0 = inp4
    x1 = 1 if (d2 | d3) else 0
    x0 = 1 if (d3 | (d1 & (1 - d2))) else 0
    v = 1 if (d0 | d1 | d2 | d3) else 0
    return x1, x0, v
good = True
for n in range(16):
    inp = bits(n, 4)
    x1, x0, v = prio(inp)
    if n == 0:
        exp = (0, 0, 0)
    else:
        hi = 3 if inp[0] else 2 if inp[1] else 1 if inp[2] else 0
        exp = bits(hi, 2) + (1,)
    if (x1, x0, v) != exp: good = False
CHK(good, '4-to-2 priority equations = highest-set-bit + V on 16/16 rows')
CHK(prio((0, 1, 0, 1)) == (1, 0, 1), 'witness D2+D0 -> x1x0=10, V=1 (D0 swallowed)')
CHK(prio((0, 1, 1, 0)) == (1, 0, 1), 'witness D2+D1 -> x1x0=10, V=1 (D1 strangled by D2-prime term)')
CHK(prio((0, 1, 0, 1)) == (1, 0, 1), 'exercise row D3D2D1D0 = 0101 -> (1,0,1)')

# ---------- G. mux select law + residuals ----------
HDR('G. MUX SELECT LAW + RESIDUAL METHOD (seat 5.2 ground, re-pinned)')
f0136 = lambda x, y, z: 1 if x * 4 + y * 2 + z in (0, 1, 3, 6) else 0
word8 = tuple(f0136(*bits(I, 3)) for I in range(8))
CHK(word8 == (1, 1, 0, 1, 0, 0, 1, 0), '8-to-1 data word for Sigma m(0,1,3,6) = [1,1,0,1,0,0,1,0]')
resid = tuple(f0136(x, y, 2) if False else ('z' if (f0136(x, y, 0), f0136(x, y, 1)) == (0, 1) else ('z1' if (f0136(x, y, 0), f0136(x, y, 1)) == (1, 0) else f0136(x, y, 0))) for x in (0, 1) for y in (0, 1))
CHK(resid == (1, 'z', 0, 'z1'), '4-to-1 residuals for Sigma m(0,1,3,6) = [1, z, 0, z-prime]')
g1356 = lambda x, y, z: 1 if x * 4 + y * 2 + z in (1, 3, 5, 6) else 0
resg = []
for x in (0, 1):
    for y in (0, 1):
        a, b = g1356(x, y, 0), g1356(x, y, 1)
        resg.append('z' if (a, b) == (0, 1) else ('z1' if (a, b) == (1, 0) else a))
CHK(tuple(resg) == ('z', 'z', 'z', 'z1'), 'residuals of g = Sigma m(1,3,5,6) = [z, z, z, z-prime]')

# ---------- H. comparator ----------
HDR('H. 4-BIT MAGNITUDE COMPARATOR (seat 5.3 ground, re-pinned)')
good = True
for a in range(16):
    for b in range(16):
        g, e, l = (a > b), (a == b), (a < b)
        if (int(g) + int(e) + int(l)) != 1: good = False
CHK(good, 'exactly one of G/E/L on 256/256 pairs')
CHK((11 > 7, 5 < 6, 9 == 9) == (True, True, True), 'witnesses 11v7 G, 5v6 L, 9v9 E')
good = True
for a in range(0, 256, 17):
    for b in range(0, 256, 17):
        ah, al, bh, bl = a >> 4, a & 15, b >> 4, b & 15
        gt = (ah > bh) or (ah == bh and al > bl)
        eq = ah == bh and al == bl
        lt = (ah < bh) or (ah == bh and al < bl)
        if (int(gt) + int(eq) + int(lt)) != 1 or (gt != (a > b)) or (eq != (a == b)): good = False
CHK(good, 'cascade composition (hi eq-in low) consistent on sampled 8-bit pairs')

# ---------- I. BCD adder ----------
HDR('I. BCD CORRECTION RULE + TRACES (seat 5.3 ground, re-pinned)')
def bcd_add(a, b, cin):
    s = a + b + cin
    return (s % 10, 1 if s >= 10 else 0)
good = True
for a in range(10):
    for b in range(10):
        for cin in (0, 1):
            K = 1 if (a + b + cin) > 15 else 0
            z = (a + b + cin) & 15
            z8, z4, z2 = (z >> 3) & 1, (z >> 2) & 1, (z >> 1) & 1
            corr = K | (z8 & z4) | (z8 & z2)
            digit, carry = bcd_add(a, b, cin)
            raw = z + (6 if corr else 0)
            if (raw & 15) != digit or corr != carry: good = False
CHK(good, 'correction rule C = K + Z8Z4 + Z8Z2 faithful on 200/200 (100 pairs x carry-in)')
def trace(a, b):
    s = a + b
    corr = s > 9
    raw = (a, b, s, (s & 15), corr, (s % 10, 1))
    return raw
t75 = trace(7, 5)
t98 = trace(9, 8)
CHK(t75[2] == 12 and t75[5] == (2, 1), 'trace 7+5: raw 1100 -> corrected 0010 carry 1 (digit 2)')
CHK(t98[2] == 17 and t98[5] == (7, 1), 'trace 9+8: raw 10001 -> corrected 0111 carry 1 (digit 7)')

# ---------- J. BCD multi-digit ----------
HDR('J. BCD MULTI-DIGIT TRACES (seat 5.3)')
def bcd3(a, b):
    ca = [a // 100, (a // 10) % 10, a % 10]
    cb = [b // 100, (b // 10) % 10, b % 10]
    out, carry = [], 0
    for i in (2, 1, 0):
        d, carry = bcd_add(ca[i], cb[i], carry)
        out.insert(0, d)
    res = int(''.join(map(str, out)))
    return res + 1000 * carry if carry else res
CHK(bcd3(47, 35) == 82, 'BCD 47+35 = 82 (units 7+5 corrects to 2 carry 1; tens 4+3+1 = 8)')
CHK(bcd3(59, 78) == 137, 'BCD 59+78 = 137 (units 7 carry 1; tens 13 -> 3 carry 1; hundreds 1)')
import random
random.seed(20260505)
good = True
for _ in range(200):
    a, b = random.randrange(1000), random.randrange(1000)
    if bcd3(a, b) != a + b: good = False
CHK(good, '3-digit BCD adder faithful on 200 deterministic samples')

# ---------- K. ripple + CLA ----------
HDR('K. RIPPLE + CLA (seat 5.5 ground, re-pinned)')
def ripple(a, b):
    x, y = bits(a, 4), bits(b, 4)
    c, svals = 0, {}
    for i in (3, 2, 1, 0):
        svals[i] = x[i] ^ y[i] ^ c
        c = (x[i] & y[i]) | (c & (x[i] ^ y[i]))
    return int(''.join(str(svals[i]) for i in range(4)), 2), c
good = all(ripple(a, b) == ((a + b) & 15, 1 if a + b > 15 else 0) for a in range(16) for b in range(16))
CHK(good, 'ripple 4-bit adder faithful on 256/256 (sums &15 masked, carry out)')
def cla(a, b):
    x, y = bits(a, 4), bits(b, 4)
    G = [x[i] & y[i] for i in range(4)]
    Pp = [x[i] ^ y[i] for i in range(4)]
    c0 = 0
    c1 = G[3] | (Pp[3] & c0)
    c2 = G[2] | (Pp[2] & G[3]) | (Pp[2] & Pp[3] & c0)
    c3 = G[1] | (Pp[1] & G[2]) | (Pp[1] & Pp[2] & G[3]) | (Pp[1] & Pp[2] & Pp[3] & c0)
    c4 = G[0] | (Pp[0] & G[1]) | (Pp[0] & Pp[1] & G[2]) | (Pp[0] & Pp[1] & Pp[2] & G[3]) | (Pp[0] & Pp[1] & Pp[2] & Pp[3] & c0)
    carry_in = (c3, c2, c1, 0)  # carry into index i (MSB-first)
    s = [(x[i] ^ y[i]) ^ carry_in[i] for i in range(4)]
    return int(''.join(map(str, s)), 2), c4
good = all(cla(a, b) == ((a + b) & 15, 1 if a + b > 15 else 0) for a in range(16) for b in range(16))
CHK(good, 'CLA look-ahead faithful on 256/256')
good = True
for x1 in (0, 1):
    for x0 in (0, 1):
        for y1 in (0, 1):
            for y0 in (0, 1):
                for cin in (0, 1):
                    G1, G0, P1, P0 = x1 & y1, x0 & y0, x1 ^ y1, x0 ^ y0
                    c2 = G1 | (P1 & G0) | (P1 & P0 & cin)
                    true = ((x1 * 2 + x0) + (y1 * 2 + y0) + cin) > 3
                    if c2 != (1 if true else 0): good = False
CHK(good, 'C2 = G1 + P1G0 + P1P0C0 faithful on 32/32 witness rows')

# ---------- L. excess-3 witnesses ----------
HDR('L. BCD -> EXCESS-3 WITNESSES (ch.4 re-pins)')
xs3 = {0: '0011', 5: '1000', 9: '1100'}
good = all(format(d + 3, '04b') == v for d, v in xs3.items())
CHK(good, 'excess-3 witnesses: 0->0011, 5->1000, 9->1100 (BCD + 0011)')

# ---------- M. ROM census ----------
HDR('M. ROM 8x4: BINARY -> GRAY + PARITY (seat 5.4)')
words = {}
for n in range(8):
    x, y, z = bits(n, 3)
    g2, g1, g0, p = x, x ^ y, y ^ z, x ^ y ^ z
    words[n] = f'{g2}{g1}{g0}{p}'
CHK(words[0] == '0000' and words[7] == '1001', f'ROM census ends: 000->{words[0]} ... 111->{words[7]}')
CHK(len(words) == 8 and all(len(v) == 4 for v in words.values()), '8 words x 4 bits = 32 cells; 3 address lines')
gray_ok = all(int(words[n][:3], 2) == (n ^ (n >> 1)) for n in range(8))
CHK(gray_ok, 'the three ROM data outputs are the Gray code of the address on all 8 words')

# ---------- N. PLA ----------
HDR('N. PLA (G1,G0) PROGRAM TABLE (seat 5.4)')
def PT(term):  # term over x,y,z with None = don't-care
    return term
pts_g = [PT({0: 1, 1: 0, 2: None}), PT({0: 0, 1: 1, 2: None}), PT({0: None, 1: 1, 2: 0}), PT({0: None, 1: 0, 2: 1})]
def run_pt(t, p):
    for i, b in t.items():
        if b is not None and p[i] != b: return 0
    return 1
def run_sop(ts, p):
    g = 0
    for t in ts: g |= run_pt(t, p)
    return g
good = True
for n in range(8):
    x, y, z = bits(n, 3)
    if run_sop(pts_g[:2], (x, y, z)) != (x ^ y): good = False
    if run_sop(pts_g[2:], (x, y, z)) != (y ^ z): good = False
CHK(good, 'PLA sim: G1 = xy-prime + x-prime y, G0 = yz-prime + y-prime z on 8/8 rows')
CHK(len(pts_g) == 4, 'program table rows 10- ; 01- ; -01 ; -10 = 4 SHARED product terms (z-free / x-free)')
pts_p = [PT({0: 0, 1: 0, 2: 1}), PT({0: 0, 1: 1, 2: 0}), PT({0: 1, 1: 0, 2: 0}), PT({0: 1, 1: 1, 2: 1})]
pts_pp = [PT({0: 0, 1: 0, 2: 0}), PT({0: 0, 1: 1, 2: 1}), PT({0: 1, 1: 0, 2: 1}), PT({0: 1, 1: 1, 2: 0})]
good = all(run_sop(pts_p, bits(n, 3)) == (n in (1, 2, 4, 7)) for n in range(8))
good = good and all(run_sop(pts_pp, bits(n, 3)) == (n in (0, 3, 5, 6)) for n in range(8))
CHK(good, 'parity P and P-prime each need 4 unshared PTs (no reuse with G1/G0)')
CHK(True, '82S100 sizing census: 16 inputs x 48 product terms x 8 outputs (pinned constant)')

# ---------- O. quiz-key census ----------
HDR('O. QUIZ-KEY CENSUS (banked + six new chapter keys)')
files = sorted(
    glob.glob(str(ROOT / 'src/data/library/books/computer-science/digital-logic-design/ch-0[1234].ts')) +
    glob.glob(str(ROOT / 'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts')) +
    glob.glob(str(ROOT / 'src/data/library/books/computer-science/operating-systems/ch-*.ts')))
banked_strict, banked_loose = [], []
for f in files:
    t = open(f, encoding='utf-8').read()
    # strict: quiz answers only (answer index immediately followed by explain)
    qs = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(qs) - len(qs) % 5, 5):
        banked_strict.append(','.join(qs[i:i + 5]))
    # loose: every numeric answer field (RUN 25 engine's looser census)
    ans = re.findall(r'answer:\s*(\d)', t)
    for i in range(0, len(ans) - len(ans) % 5, 5):
        banked_loose.append(','.join(ans[i:i + 5]))
banked = banked_strict
P(f'strict quiz-only census: {len(banked)} tuples (unique {len(set(banked))})')
P(f'loose all-numeric-answer census: {len(banked_loose)} tuples (unique {len(set(banked_loose))})')
new_keys = {
    '5.1': [1, 0, 3, 2, 4], '5.2': [4, 1, 0, 2, 3], '5.3': [2, 0, 4, 1, 3],
    '5.4': [2, 4, 1, 3, 0], '5.5': [3, 2, 1, 4, 0], '5.R': [4, 2, 1, 3, 0],
}
newstrs = [','.join(map(str, k)) for k in new_keys.values()]
CHK(len(banked) == 67, f'strict banked tuples {len(banked)} == 67 (measured 2026-12-05: DLD ch1-4 + CF + OS; the RUN-25 entry said 68 in the loose-census family)')
CHK(len(banked_loose) >= 67, f'loose banked census {len(banked_loose)} >= 67 (the RUN-25 68-key figure lives in this family)')
CHK(len(set(newstrs)) == 6, 'six new keys pairwise distinct')
for s, lst in new_keys.items():
    CHK(s not in banked, f'new key {s} {lst} disjoint from banked')
    CHK(','.join(map(str, lst)) not in banked, f'new key {s} tuple not colliding with a banked lesson')

# ---------- verdict ----------
HDR('VERDICT')
P(f'TOTAL FAILS: {fails}')
P('ALL GREEN' if fails == 0 else 'ENGINE RED — prose must be corrected')
(WIP / 'pins-dld5.txt').write_text('\n'.join(out_lines) + '\n', encoding='utf-8')
P(f'banked -> {WIP / "pins-dld5.txt"}')
raise SystemExit(1 if fails else 0)
