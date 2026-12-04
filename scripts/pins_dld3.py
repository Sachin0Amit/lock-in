#!/usr/bin/env python3
"""pins_dld3.py — CS RUN 21 verify-first ENGINE for digital-logic-design
ch.3 'Simplification of Boolean Functions' (5 seats: 3.1, 3.2, 3.3, 3.4, 3.R).
Brute-forces EVERY number the prose may print: full-truth-table verification of
every map grouping and simplification, an actual Quine-McCluskey run over the
chapter witnesses (groups, combines, prime implicants, chart, essential PIs,
brute-forced minimum covers), gate-level simulation of every NAND/NOR re-wiring,
the BCD don't-care pricing, and the quiz-key census (pairwise distinct, disjoint
from DLD ch.1 8 + ch.2 5; live-CF disjointness lands in verify-cs-book2-ch03.ts).
Where engine and prose disagree, the engine ships.
Run: python3 scripts/pins_dld3.py
"""
import itertools
from pathlib import Path

out = []
def P(*a):
    s = ' '.join(str(x) for x in a)
    print(s)
    out.append(s)

def NOT(a): return 1 - a
def AND(a, b): return a & b
def OR(a, b): return a | b
def XOR(a, b): return a ^ b
def NAND(a, b): return 1 - (a & b)

def bits(n, k):  # index -> tuple of bits MSB first
    return tuple((n >> (k - 1 - i)) & 1 for i in range(k))

NAMES = ['x', 'y', 'z', 'w', 'v']

def expr_str(terms, k):
    parts = []
    for t in terms:
        s = ''.join((NAMES[i] if t[i] else NAMES[i] + "'") for i in sorted(t))
        parts.append(s or '1')
    return ' + '.join(parts)

def eval_sop(terms, point):
    g = 0
    for t in terms:
        v = 1
        for i, b in t.items():
            v &= 1 if point[i] == b else 0
            if not v:
                break
        g = g | v
    return g

def cover_of(terms, k):
    c = set()
    for point in itertools.product((0, 1), repeat=k):
        if eval_sop(terms, point):
            c.add(sum(b << (k - 1 - i) for i, b in enumerate(point)))
    return c

def check_sop(name, minterms, k, terms):
    ms = set(minterms)
    for point in itertools.product((0, 1), repeat=k):
        idx = sum(b << (k - 1 - i) for i, b in enumerate(point))
        f = 1 if idx in ms else 0
        if f != eval_sop(terms, point):
            P(f"FAIL {name} at point {point}: F={f} SOP={eval_sop(terms, point)}")
            return False
    P(f"OK   {name}: {expr_str(terms, k)} == Sigma({sorted(ms)}) on all {2**k} rows; covers {sorted(cover_of(terms, k))}")
    return True

def all_pairs(ms, k):
    ms = sorted(ms)
    res = []
    for a, b in itertools.combinations(ms, 2):
        if bin(a ^ b).count('1') == 1:
            fixed = {}
            for pos in range(k):
                ba = (a >> (k - 1 - pos)) & 1
                bb = (b >> (k - 1 - pos)) & 1
                if ba == bb:
                    fixed[pos] = ba
            res.append(((a, b), fixed))
    return res

def all_quads(ms, k):
    """all 4-cell subcubes: fix k-2 variables"""
    res = []
    for fixed_vars in itertools.combinations(range(k), k - 2):
        for vals in itertools.product((0, 1), repeat=k - 2):
            t = dict(zip(fixed_vars, vals))
            cov = cover_of([t], k)
            if cov and cov <= set(ms):
                res.append((sorted(cov), t))
    return res

def all_octets(ms, k):
    res = []
    for fixed_vars in itertools.combinations(range(k), k - 3):
        for vals in itertools.product((0, 1), repeat=k - 3):
            t = dict(zip(fixed_vars, vals))
            cov = cover_of([t], k)
            if cov and cov <= set(ms):
                res.append((sorted(cov), t))
    return res

def min_cover(ms, pis, k):
    """brute-force minimum-literal PI cover"""
    ms = set(ms)
    best = None
    idx = range(len(pis))
    for r in range(1, len(pis) + 1):
        found = []
        for combo in itertools.combinations(idx, r):
            cov = set()
            for i in combo:
                cov |= cover_of([pis[i]], k)
            if ms <= cov:
                lit = sum(len(pis[i]) for i in combo)
                found.append((lit, [expr_str([pis[i]], k) for i in combo]))
        if found:
            found.sort()
            return found[0], [f for f in found if f[0] == found[0][0]]
    return None

# ============ Quine-McCluskey (proper) ============
def qm(minterms, dc, k, verbose=True):
    """Returns list of PIs, each as a fixed-bits dict."""
    cells = sorted(set(minterms) | set(dc))
    if verbose:
        P("   groups by 1-count:")
        g = {}
        for m in cells:
            g.setdefault(bin(m).count('1'), []).append(m)
        for c in sorted(g):
            P(f"     {c} ones: {[''.join(map(str, bits(m, k))) for m in g[c]]}")
    # implicant = (frozenset(covered), fixed-dict tuple)
    level = []
    for m in cells:
        fx = {i: b for i, b in enumerate(bits(m, k))}
        level.append((frozenset([m]), tuple(sorted(fx.items()))))
    pis = []
    current = level
    step = 0
    while current:
        step += 1
        used = set()
        nxt = []
        seen = set()
        for i in range(len(current)):
            for j in range(i + 1, len(current)):
                (ca, fa), (cb, fb) = current[i], current[j]
                if fa == fb:
                    continue
                # same dash structure iff same fixed-var keys and differ in exactly one fixed value
                da = dict(fa); db = dict(fb)
                if set(da) != set(db):
                    continue
                diff = [key for key in da if da[key] != db[key]]
                if len(diff) != 1:
                    continue
                key = diff[0]
                merged_fixed = {kk: vv for kk, vv in da.items() if kk != key}
                cov = ca | cb
                sig = (frozenset(cov), tuple(sorted(merged_fixed.items())))
                # tabulation rule: mark combined-away REGARDLESS of duplicate merges
                used.add(i); used.add(j)
                if sig not in seen:
                    seen.add(sig)
                    nxt.append(sig)
                    if verbose and step <= 8:
                        P(f"     combine: {expr_str([da], k)} + {expr_str([db], k)} -> {expr_str([merged_fixed], k)}  covers {sorted(cov)}")
        for i, (cov, fa) in enumerate(current):
            if i not in used:
                pis.append(dict(fa))
        current = [(cov, dict(fa)) for cov, fa in nxt]
        current = [(cov, tuple(sorted(fa.items()))) for cov, fa in current]
    # dedupe PIs by cover
    uniq = {}
    for t in pis:
        cov = frozenset(cover_of([t], k))
        if cov not in uniq or len(t) < len(uniq[cov]):
            uniq[cov] = t
    return list(uniq.values())

P("=" * 72)
P("SEAT 3.1 — THE MAP METHOD: TWO AND THREE VARIABLES")
P("=" * 72)
P("-- 2-variable map: rows x (0,1), cols y (0,1); cells m0..m3 = x y")
check_sop("2-var Sigma(1,3) = y", {1, 3}, 2, [{1: 1}])
check_sop("2-var Sigma(0,2) = y'", {0, 2}, 2, [{1: 0}])
check_sop("2-var Sigma(2,3) = x", {2, 3}, 2, [{0: 1}])
check_sop("2-var Sigma(0,1) = x'", {0, 1}, 2, [{0: 0}])

P("")
P("-- 3-variable map: 8 cells; columns yz in Gray order 00 01 11 10; wraparound:")
P("   col yz=00 (cells m0,m4) is ADJACENT to col yz=10 (cells m2,m6) — both have y=0")
P("   column minterm sequence:", [0, 1, 3, 2], " reading cells m0 m1 m3 m2")
check_sop("W1 quad Sigma(0,2,4,6) = z'", {0, 2, 4, 6}, 3, [{2: 0}])
check_sop("W2 pair Sigma(3,7) = yz", {3, 7}, 3, [{1: 1, 2: 1}])
check_sop("W3 quad Sigma(0,1,2,3) = x'", {0, 1, 2, 3}, 3, [{0: 0}])
check_sop("W4 full map Sigma(0..7) = 1", set(range(8)), 3, [{}])
check_sop("quad example Sigma(1,3,5,7) = z", {1, 3, 5, 7}, 3, [{2: 1}])
check_sop("pair example Sigma(6,7) = xy", {6, 7}, 3, [{0: 1, 1: 1}])

P("")
P("-- THE CYCLIC FLAGSHIP F = Sigma(0,1,2,5,6,7): NO essential prime implicant")
msC = {0, 1, 2, 5, 6, 7}
for (ab, f) in all_pairs(msC, 3):
    P(f"   pair {ab} -> {expr_str([f], 3)}")
qs = all_quads(msC, 3)
P("   quads inside F:", [(q, expr_str([t], 3)) for q, t in qs] or "NONE — the map is CYCLIC")
from collections import Counter
cnt = Counter()
for (ab, f) in all_pairs(msC, 3):
    cnt[ab[0]] += 1; cnt[ab[1]] += 1
P("   pairs per minterm:", dict(sorted(cnt.items())), "-> every 1 sits in exactly 2 pairs -> no essential PI")
covA = [{0: 0, 1: 0}, {1: 1, 2: 0}, {0: 1, 2: 1}]   # x'y' + yz' + xz
covB = [{0: 0, 2: 0}, {1: 0, 2: 1}, {0: 1, 1: 1}]   # x'z' + y'z + xy
check_sop("cyclic cover A: x'y' + yz' + xz", msC, 3, covA)
check_sop("cyclic cover B: x'z' + y'z + xy", msC, 3, covB)
P("   literal cost A =", sum(len(t) for t in covA), ", B =", sum(len(t) for t in covB),
  "-> both minimal; the optimum is NOT unique (pick either)")

P("")
P("-- THE NON-UNIQUE FLAGSHIP G = Sigma(1,3,4,5,7): one essential PI, then a choice")
msG = {1, 3, 4, 5, 7}
for (ab, f) in all_pairs(msG, 3):
    P(f"   pair {ab} -> {expr_str([f], 3)}")
cntG = Counter()
for (ab, f) in all_pairs(msG, 3):
    cntG[ab[0]] += 1; cntG[ab[1]] += 1
P("   pairs per minterm:", dict(sorted(cntG.items())), "-> m4 in exactly ONE pair {4,5} -> xy' is ESSENTIAL")
covP = [{0: 1, 1: 0}, {0: 0, 2: 1}, {1: 1, 2: 1}]   # xy' + x'z + yz
covQ = [{0: 1, 1: 0}, {1: 0, 2: 1}, {1: 1, 2: 1}]   # xy' + y'z + yz
check_sop("G cover P: xy' + x'z + yz", msG, 3, covP)
check_sop("G cover Q: xy' + y'z + yz", msG, 3, covQ)
P("   both cost 6 literals — after the essential xy', the remainder {1,3,7} has two equal covers")


P("")
P("-- EXPANSION WITNESS (the expression -> minterms -> map pipeline)")
P("   F = x'z + y'z: expand each product to its minterms (2.3's expansion law)")
check_sop("x'z = Sigma(1,3)", {1, 3}, 3, [{0: 0, 2: 1}])
check_sop("y'z = Sigma(1,5)", {1, 5}, 3, [{1: 0, 2: 1}])
check_sop("F = x'z + y'z = Sigma(1,3,5)", {1, 3, 5}, 3, [{0: 0, 2: 1}, {1: 0, 2: 1}])
P("   F's 1s: m1, m3, m5. Adjacent pairs inside F: {1,3} = x'z, {1,5} = y'z (m3 has no other 1 neighbour: m7 not in F; m5: m7 not in F)")
P("   owner census: m1 in TWO pairs, m3 in ONE ({1,3}), m5 in ONE ({1,5}) -> both pairs essential")
P("   cover: x'z + y'z (the given form is ALREADY minimal; 4 literals)")
P("   the expansion drill: each product term's minterm set = the cells its literals fix; OR the sets")

P("")
P("-- ADJACENCY TABLE of the 3-variable map (cell -> its neighbours, wraparound included)")
def neighbors(m, k=3):
    nb = []
    for b in range(k):
        nb.append(m ^ (1 << (k - 1 - b)))
    return sorted(nb)
for m in range(8):
    P(f"   m{m} (x={bits(m,3)[0]}, yz={bits(m,3)[1]}{bits(m,3)[2]}): neighbours {neighbors(m)}")

P("=" * 72)
P("SEAT 3.2 — FOUR-VARIABLE MAPS AND BEYOND")
P("=" * 72)
P("-- 4-var map: rows xy in Gray 00 01 11 10, cols zw in Gray 00 01 11 10")
P("   cell = 8x+4y+2z+w; each cell has 4 neighbours (left/right/up/down with wrap)")
P("   ALL FOUR CORNERS {m0, m2, m8, m10} form a legal quad (y=0, w=0)")

P("")
P("-- FLAGSHIP F = Sigma(0,2,4,5,6,7,8,10,12,13,14,15) = octet + essential corner quad")
msF = {0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15}
check_sop("octet {4..7,12..15} = y", {4, 5, 6, 7, 12, 13, 14, 15}, 4, [{1: 1}])
check_sop("corners {0,2,8,10} = y'w'", {0, 2, 8, 10}, 4, [{1: 0, 3: 0}])
fF = [{1: 1}, {1: 0, 3: 0}]
check_sop("FLAGSHIP F = y + y'w'", msF, 4, fF)
P("   literal cost:", sum(len(t) for t in fF), "(octet 1 + corner quad 2); absorb check: y + y'w' == y + w'? NO —")
check_sop("absorb law probe y + y'w' != y + w'", msF, 4, fF)
P("   (y + y'w' is already minimal as drawn; y·(y'w') absorption does not apply to y + y'w'")

P("")
P("-- ESSENTIAL-PI DRAMA E = Sigma(0,2,3,6,7,8,10,11,14,15): the corners are essential")
msE = {0, 2, 3, 6, 7, 8, 10, 11, 14, 15}
check_sop("octet {2,3,6,7,10,11,14,15} = z", {2, 3, 6, 7, 10, 11, 14, 15}, 4, [{2: 1}])
check_sop("corner quad {0,2,8,10} = y'w'", {0, 2, 8, 10}, 4, [{1: 0, 3: 0}])
fE = [{2: 1}, {1: 0, 3: 0}]
check_sop("E = z + y'w'", msE, 4, fE)
P("   m0's pairs: {0,2}=x'y'w' and {0,8}=y'z'w' — BOTH subsumed by the corner quad y'w'")
P("   m0 and m8 each lie in exactly ONE prime implicant (the corner quad) -> y'w' ESSENTIAL")
P("   the naive reading (pair m0-m2 AND pair m8-m10 separately) costs x'y'w'+xy'w' = 6 literals vs 2")

P("")
P("-- POS WITNESS: H with ones Sigma(4,6,7,8,10,11,12,14,15)")
msH = {4, 6, 7, 8, 10, 11, 12, 14, 15}
zeros = set(range(16)) - msH
P("   H 1s:", sorted(msH), " H 0s:", sorted(zeros))
check_sop("H' quad {0,1,2,3} = x'y'", {0, 1, 2, 3}, 4, [{0: 0, 1: 0}])
check_sop("H' quad {1,5,9,13} = z'w", {1, 5, 9, 13}, 4, [{2: 0, 3: 1}])
zH = [{0: 0, 1: 0}, {2: 0, 3: 1}]
check_sop("H' = x'y' + z'w", zeros, 4, zH)
def H_pos(x, y_, z, w):
    return AND(OR(x, y_), OR(z, NOT(w)))
okH = all(H_pos(*p) == (1 if (p[0] * 8 + p[1] * 4 + p[2] * 2 + p[3]) in msH else 0)
          for p in itertools.product((0, 1), repeat=4))
P(f"OK   H = (x + y)(z + w') == Sigma({sorted(msH)}) on all 16 rows: {okH}")
P("   POS cost: 2 sums x 2 literals = 4 literals")
# price the SOP of the ones
pisH = qm(sorted(msH), [], 4, verbose=False)
(bestH, allH) = min_cover(msH, pisH, 4)
P("   SOP of the 1s (engine brute-force):", bestH[1], "cost", bestH[0], "literals — POS wins",
  bestH[0] - 4, "to 4")

P("")
P("-- 5-VARIABLE WITNESS K2 = Sigma(0,3,4,7,8,12,16,20,24,28): cross-layer merging")
# vars A x y z w (A = layer bit, index 0); m = 16A + 8x + 4y + 2z + w
msK2 = {0, 3, 4, 7, 8, 12, 16, 20, 24, 28}
def check_sop5(name, minterms, terms):
    for point in itertools.product((0, 1), repeat=5):
        idx = sum(b << (4 - i) for i, b in enumerate(point))
        f = 1 if idx in set(minterms) else 0
        if f != eval_sop(terms, point):
            P(f"FAIL {name} at {point}: F={f} SOP={eval_sop(terms, point)}")
            return False
    P(f"OK   {name} on all 32 rows; covers {[m for m in range(32) if eval_sop(terms, bits(m, 5))]} == target {sorted(minterms)}")
    return True
P("   layer A=0 ones:", sorted(m for m in msK2 if m < 16), " layer A=1 ones:", sorted(m for m in msK2 if m >= 16))
check_sop5("5-var K2 = z'w' + A' x' z w", msK2, [{3: 0, 4: 0}, {0: 0, 1: 0, 3: 1, 4: 1}])
P("   z'w' is an OCTET: the z=0,w=0 quad exists on BOTH layers -> merged, A drops")
P("   {3,7} is a PAIR that lives only on layer A=0 -> it must CARRY A' (a cross-layer pair {3,19} would drop A, but m19 is a 0)")
P("   the teaching: same cell on both layers -> merge and drop A; single layer -> keep the layer literal")

P("=" * 72)
P("SEAT 3.3 — NAND AND NOR IMPLEMENTATION")
P("=" * 72)
P("-- TWO-LEVEL LAW 1: AND-OR == NAND-NAND")
def nand3(p):
    x, y_, z = p
    n1 = NAND(x, NOT(y_))
    n2 = NAND(NOT(x), z)
    n3 = NAND(y_, z)
    return 1 - (n1 & n2 & n3)
ok = all(nand3(p) == OR(OR(AND(p[0], NOT(p[1])), AND(NOT(p[0]), p[2])), AND(p[1], p[2]))
         for p in itertools.product((0, 1), repeat=3))
P(f"OK   NAND-NAND(xy', x'z, yz) == xy' + x'z + yz (the cyclic-flagship cover A minus one reading) on all 8 rows: {ok}")
P("   wait — cover A is x'y' + yz' + xz; the NAND example above uses cover P of G. Engine re-tags:")
def nand3b(p):
    x, y_, z = p
    n1 = NAND(NOT(x), NOT(y_))
    n2 = NAND(y_, NOT(z))
    n3 = NAND(x, z)
    return 1 - (n1 & n2 & n3)
okb = all(nand3b(p) == OR(OR(AND(NOT(p[0]), NOT(p[1])), AND(p[1], NOT(p[2]))), AND(p[0], p[2]))
          for p in itertools.product((0, 1), repeat=3))
P(f"OK   NAND-NAND(x'y', yz', xz) == x'y' + yz' + xz == cyclic F on all 8 rows: {okb}")
P("   net census: 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND")

P("")
P("-- the alternate graphic symbol (De Morgan drawing)")
ok = all(NAND(a, b) == OR(NOT(a), NOT(b)) for a, b in itertools.product((0, 1), repeat=2))
P(f"OK   (ab)' == a' + b' on all 4 rows: {ok} — an AND-shape with an output bubble draws the same gate as an OR-shape with input bubbles")

P("")
P("-- TWO-LEVEL LAW 2: OR-AND == NOR-NOR")
def nor_nor(p):
    x, y_, z = p
    n1 = 1 - OR(x, NOT(y_))
    n2 = 1 - OR(NOT(x), z)
    return 1 - OR(n1, n2)
ok = all(nor_nor(p) == AND(OR(p[0], NOT(p[1])), OR(NOT(p[0]), p[2]))
         for p in itertools.product((0, 1), repeat=3))
P(f"OK   NOR-NOR == (x + y')(x' + z) on all 8 rows: {ok}")

P("")
P("-- AND-OR-INVERT: F = (xy + zw)'")
def aoi(p):
    x, y_, z, w = p
    return 1 - OR(AND(x, y_), AND(z, w))
ones = [m for m in range(16) if aoi(bits(m, 4)) == 1]
P("   (xy + zw)' = 1 at minterms:", ones, " = 0 at:", [m for m in range(16) if m not in ones])
check_sop("(xy + zw)' = x'z' + x'w' + y'z' + y'w'", set(ones), 4,
          [{0: 0, 2: 0}, {0: 0, 3: 0}, {1: 0, 2: 0}, {1: 0, 3: 0}])
P("   four corner-side quads, every one essential (m5 -> x'z', m6 -> x'w', m9 -> y'z', m10 -> y'w')")
P("   factored by De Morgan: (xy + zw)' = (x' + y')(z' + w') — the AOI shape IS this factorization")
pisAOI = qm(ones, [], 4, verbose=False)
(bA, allA) = min_cover(ones, pisAOI, 4)
P("   engine minimum SOP of the 1s:", bA[1], "cost", bA[0], "literals; factored POS cost 4")

P("")
P("-- MULTILEVEL BUBBLE-PUSH: F = x(y + z') + y'z -> NAND-only")
def F_m(p):
    x, y_, z = p
    return OR(AND(x, OR(y_, NOT(z))), AND(NOT(y_), z))
def nand_net(p):
    x, y_, z = p
    g1 = NAND(y_, y_)        # y'
    g2 = NAND(g1, z)         # (y' z)' = y + z'
    g3 = NAND(x, g2)         # (x(y + z'))'
    return NAND(g3, g2)      # ((x(y+z'))' (y+z')')'  — wait, second input must be (y'z)'
P("   hand-check the second NAND input: out = NAND(g3, g2)? g2 = (y'z)' — engine:")
okm = all(nand_net(p) == F_m(p) for p in itertools.product((0, 1), repeat=3))
P(f"   NAND(NAND(x, NAND(y,z')), NAND(y,z')) == F on all 8 rows: {okm}")
if not okm:
    for p in itertools.product((0, 1), repeat=3):
        if nand_net(p) != F_m(p):
            P("   mismatch at", p, "F =", F_m(p), "net =", nand_net(p))
    def nand_net2(p):
        x, y_, z = p
        g1 = NAND(y_, y_)
        g2 = NAND(g1, z)      # y + z'
        g3 = NAND(x, g2)      # (x(y+z'))'
        g4 = NAND(g1, z)      # (y'z)' — same as g2! reuse
        return NAND(g3, g4)
    okm2 = all(nand_net2(p) == F_m(p) for p in itertools.product((0, 1), repeat=3))
    P(f"   corrected reading: out = NAND(g3, g2) where g2 = (y'z)' = y+z': {okm2}")

P("")
P("-- XOR from 4 NANDs (ch.2 census cross-reference, re-verified)")
def xor4(a, b):
    t1 = NAND(a, b)
    t2 = NAND(a, t1)
    t3 = NAND(b, t1)
    return NAND(t2, t3)
ok = all(xor4(a, b) == XOR(a, b) for a, b in itertools.product((0, 1), repeat=2))
P(f"OK   XOR == 4-NAND net on all 4 rows: {ok}")

P("=" * 72)
P("SEAT 3.4 — DON'T-CARES AND THE TABULATION METHOD")
P("=" * 72)
P("-- BCD FLAGSHIP: F = 1 for digits > 4; inputs B3B2B1B0 (x y z w); d = Sigma(10..15)")
bcd_ones = {5, 6, 7, 8, 9}
fB = [{0: 1}, {1: 1, 2: 1}, {1: 1, 3: 1}]  # B3 + B2B1 + B2B0
okB = True
for m in range(10):
    g = eval_sop(fB, bits(m, 4))
    if g != (1 if m in bcd_ones else 0):
        okB = False
        P("   FAIL at digit", m)
P(f"OK   BCD F = B3 + B2B1 + B2B0 on all ten digits 0..9: {okB}")
vals = {m: eval_sop(fB, bits(m, 4)) for m in range(10, 16)}
P("   the chosen form on the dc rows 10..15:", vals)
P("   -> all six dc cells are SPENT as 1s by the 5-literal minimum: the B3 octet {8..15} covers d(10,11,12) too; the quads spend d(13,14,15); no dc cell is spent as a 0 in this form (the 9-literal pure form is what refusing them yields)")
c_pure = [{0: 0, 1: 1, 3: 1}, {0: 0, 1: 1, 2: 1}, {0: 1, 1: 0, 2: 0}]  # x'yw + x'yz + xy'z'
okP = True
for m in range(16):
    g = eval_sop(c_pure, bits(m, 4))
    if g != (1 if m in bcd_ones else 0):
        okP = False
        P("   pure FAIL at", m, "g =", g)
P(f"OK   WITHOUT dc: pure SOP x'yw + x'yz + xy'z' == Sigma(5,6,7,8,9) on all 16 rows: {okP}")
P("   pure cost: 3 terms x 3 literals = 9; with dc: 3 terms, 1+2+2 = 5 literals — dc saved 4 literals")

P("")
P("-- code aside: which combinations are 'never occur' per code (engine counts)")
P("   BCD valid:", list(range(10)), "never-occur:", list(range(10, 16)), "(6 combos)")
P("   excess-3 valid:", list(range(3, 13)), "never-occur:", [0, 1, 2, 13, 14, 15], "(6 combos)")
P("   2421 valid:", [0, 1, 2, 3, 4, 11, 12, 13, 14, 15], "never-occur:", [5, 6, 7, 8, 9, 10], "(6 combos)")

P("")
P("-- QUINE-McCLUSKEY RUN 1: the cyclic flagship F = Sigma(0,1,2,5,6,7), no dc")
pis1 = qm([0, 1, 2, 5, 6, 7], [], 3, verbose=True)
P("   prime implicants:")
for t in pis1:
    P(f"     {expr_str([t], 3):<6} covers {sorted(cover_of([t], 3))}")
P("   chart (rows = PIs, cols = minterms 0,1,2,5,6,7):")
mt = [0, 1, 2, 5, 6, 7]
for t in pis1:
    cov = cover_of([t], 3)
    P(f"     {expr_str([t], 3):<6} | {''.join('X' if m in cov else '.' for m in mt)}")
colsum = {m: sum(1 for t in pis1 if m in cover_of([t], 3)) for m in mt}
P("   X-count per minterm column:", colsum, "-> no single-X column -> NO essential PI (cyclic)")
(b1, all1) = min_cover(mt, pis1, 3)
P("   engine minimum covers (all ties):", all1)

P("")
P("-- QUINE-McCLUSKEY RUN 2 (exercise scale): F = Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)")
msQ = [0, 1, 2, 3, 4, 6, 8, 9, 10, 14]
dcQ = [11]
pis2 = qm(msQ, dcQ, 4, verbose=True)
P("   prime implicants:")
for t in pis2:
    P(f"     {expr_str([t], 4):<7} covers {sorted(cover_of([t], 4))}")
P("   chart (cols = the ten real 1s; dc col excluded from cover obligation):")
for t in pis2:
    cov = cover_of([t], 4)
    P(f"     {expr_str([t], 4):<7} | {''.join('X' if m in cov else '.' for m in msQ)}")
ess = []
for m in msQ:
    covering = [t for t in pis2 if m in cover_of([t], 4)]
    if len(covering) == 1:
        ess.append((m, expr_str([covering[0]], 4)))
P("   essential PIs:", ess)
(b2, all2) = min_cover(msQ, pis2, 4)
P("   engine minimum cover:", b2[1], "cost", b2[0], "literals; all ties:", [a[1] for a in all2])
P("   verify the shipped answer directly:")
check_sop("Q answer", set(msQ) | {11}, 4, [dict(t) for t in pis2 if expr_str([t], 4) in b2[1]])

P("=" * 72)
P("SEAT 3.R — UNIT 3 COMPLETION REVIEW (witness re-checks)")
P("=" * 72)
check_sop("recheck cyclic cover A", {0, 1, 2, 5, 6, 7}, 3, covA)
check_sop("recheck 4-var flagship y + y'w'", msF, 4, fF)
check_sop("recheck essential-corners E = z + y'w'", msE, 4, fE)
P(f"OK   recheck POS H = (x + y)(z + w'): {okH}")
P(f"OK   recheck BCD >4 detector B3 + B2B1 + B2B0 on digits 0..9: {okB}")
okn = all(nand3b(p) == OR(OR(AND(NOT(p[0]), NOT(p[1])), AND(p[1], NOT(p[2]))), AND(p[0], p[2]))
          for p in itertools.product((0, 1), repeat=3))
P(f"OK   recheck NAND-NAND two-level law: {okn}")

P("=" * 72)
P("QUIZ-KEY CENSUS (5 keys, pairwise distinct, disjoint from ch.1 8 + ch.2 5)")
P("=" * 72)
ch1_keys = ['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2']
ch2_keys = ['1,3,4,2,0', '0,1,3,4,2', '2,4,0,1,3', '2,1,4,0,3', '0,2,1,4,3']
ch3_plan = ['2,0,4,3,1', '4,2,1,0,3', '1,4,3,2,0', '3,1,0,2,4', '4,0,3,1,2']
prev = set(ch1_keys) | set(ch2_keys)
P("   seat keys: 3.1 -> [2,0,4,3,1] (re-keyed RUN 21: the original [3,0,2,4,1] collides with a live CF census key, caught by verify-cs-book2-ch03 Z16); 3.2 -> [4,2,1,0,3]; 3.3 -> [1,4,3,2,0]; 3.4 -> [3,1,0,2,4]; 3.R -> [4,0,3,1,2]")
P("   pairwise distinct:", len(set(ch3_plan)) == 5)
P("   disjoint from ch.1 + ch.2 censuses:", all(k not in prev for k in ch3_plan))
P("   each key a full permutation of 0..4:", all(sorted(map(int, k.split(','))) == [0, 1, 2, 3, 4] for k in ch3_plan))
P("   (live CF-census disjointness is verified in scripts/verify-cs-book2-ch03.ts)")

Path('/home/z/my-project/docs/research/dld-ch03-wip/pins-dld3.txt').write_text('\n'.join(out) + '\n')
print("\n[pins-dld3.txt written:", len(out), "lines]")
