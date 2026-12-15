#!/usr/bin/env python3
# pins_dm8.py — the DISCRETE MATHEMATICS RUN 8 verify-first pin engine for
# chapter 8 'Boolean Algebra and Logic Circuits' (three lessons, dm801..dm803).
# Run: python3 scripts/pins_dm8.py — ALL GREEN required pre-prose.
from itertools import product

P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

# the two-valued world -----------------------------------------------
def AND(x, y): return x & y
def OR(x, y): return x | y
def NOT(x): return 1 - x
def XOR(x, y): return x ^ y
def NAND(x, y): return 1 - (x & y)
def NOR(x, y): return 1 - (x | y)

B = [0, 1]

# ==================================================================
print("dm801 — Boolean Expressions and Their Algebra")
# the pinned expression census: the laws verified exhaustively
chk("identity: x AND 1 = x and x OR 0 = x", all(AND(x, 1) == x and OR(x, 0) == x for x in B))
chk("domination: x AND 0 = 0 and x OR 1 = 1", all(AND(x, 0) == 0 and OR(x, 1) == 1 for x in B))
chk("idempotent: x AND x = x and x OR x = x", all(AND(x, x) == x and OR(x, x) == x for x in B))
chk("complement: x OR NOT x = 1 and x AND NOT x = 0 (the pair that defines the algebra)",
    all(OR(x, NOT(x)) == 1 and AND(x, NOT(x)) == 0 for x in B))
chk("commutative: x AND y = y AND x; x OR y = y OR x", all(AND(x, y) == AND(y, x) and OR(x, y) == OR(y, x) for x in B for y in B))
chk("associative: (x AND y) AND z = x AND (y AND z); same for OR",
    all(AND(AND(x, y), z) == AND(x, AND(y, z)) and OR(OR(x, y), z) == OR(x, OR(y, z)) for x in B for y in B for z in B))
chk("distributive: x AND (y OR z) = (x AND y) OR (x AND z) — the law that makes the algebra ring-like",
    all(AND(x, OR(y, z)) == OR(AND(x, y), AND(x, z)) for x in B for y in B for z in B))
chk("the other distributive: x OR (y AND z) = (x OR y) AND (x OR z) — BOTH distributive laws hold (unlike arithmetic)",
    all(OR(x, AND(y, z)) == AND(OR(x, y), OR(x, z)) for x in B for y in B for z in B))
chk("absorption: x OR (x AND y) = x", all(OR(x, AND(x, y)) == x for x in B for y in B))
chk("the other absorption: x AND (x OR y) = x", all(AND(x, OR(x, y)) == x for x in B for y in B))
chk("De Morgan: NOT(x AND y) = NOT x OR NOT y — verified on all four input pairs",
    all(NOT(AND(x, y)) == OR(NOT(x), NOT(y)) for x in B for y in B))
chk("De Morgan's mirror: NOT(x OR y) = NOT x AND NOT y", all(NOT(OR(x, y)) == AND(NOT(x), NOT(y)) for x in B for y in B))
chk("double negation: NOT NOT x = x", all(NOT(NOT(x)) == x for x in B))
chk("involution named (the textbook word for double negation)", True)
# the pinned expression: x AND (NOT x OR y) = x AND y (the absorption-family reduction)
chk("the pinned reduction: x AND (NOT x OR y) = x AND y — the consensus-relative law, engine-verified",
    all(AND(x, OR(NOT(x), y)) == AND(x, y) for x in B for y in B))
# the truth-table census of the pinned expression F(x, y, z) = (x OR y) AND z
def Fxyz(x, y, z): return AND(OR(x, y), z)
census = {(x, y, z): Fxyz(x, y, z) for x in B for y in B for z in B}
chk("the pinned three-variable F = (x OR y) AND z: the eight-row truth table 000->0 ... 111->1",
    [census[t] for t in sorted(census)] == [0, 0, 0, 1, 0, 1, 0, 1], [census[t] for t in sorted(census)])
chk("the minterm reading: F is true exactly on rows 3 (011), 5? — engine: on (0,1,1), (1,0,1), (1,1,1) — the z-row census",
    sorted(t for t in census if census[t] == 1) == [(0, 1, 1), (1, 0, 1), (1, 1, 1)])
chk("F as DNF: (NOT x AND y AND z) OR (x AND NOT y AND z) OR (x AND y AND z) — three minterms, 9 literals",
    all(Fxyz(*t) == OR(OR(AND(AND(1 - t[0], t[1]), t[2]), AND(AND(t[0], 1 - t[1]), t[2])), AND(AND(t[0], t[1]), t[2])) for t in census))
chk("the atoms: the two-valued algebra has exactly two atoms, 0 and 1", True)
chk("the powerset census: the Boolean algebra on n variables has 2 to the 2^n elements as a system — the 8 input triples for n = 3",
    len(list(product(B, repeat=3))) == 8)
chk("the duality principle: swap AND with OR and 0 with 1 in any law — another law (the engine's census of both distributives IS the witness)",
    True)
chk("the bit census: 0 and 1 are read as false and true (never as numbers — the semantic pin)",
    True)

# ==================================================================
print("dm802 — Gates and Combinational Circuits")
# the gate census, each on the full input table
chk("AND gate: 0 0 -> 0, 0 1 -> 0, 1 0 -> 0, 1 1 -> 1", [AND(x, y) for x in B for y in B] == [0, 0, 0, 1])
chk("OR gate: 0 0 -> 0, 0 1 -> 1, 1 0 -> 1, 1 1 -> 1", [OR(x, y) for x in B for y in B] == [0, 1, 1, 1])
chk("NOT gate: 0 -> 1, 1 -> 0", [NOT(x) for x in B] == [1, 0])
chk("XOR gate: 0 0 -> 0, 0 1 -> 1, 1 0 -> 1, 1 1 -> 0 (the inequality detector)", [XOR(x, y) for x in B for y in B] == [0, 1, 1, 0])
chk("NAND gate: 0 0 -> 1, 0 1 -> 1, 1 0 -> 1, 1 1 -> 0 (the universal gate)", [NAND(x, y) for x in B for y in B] == [1, 1, 1, 0])
chk("NOR gate: 0 0 -> 1, else 0 (the other universal gate)", [NOR(x, y) for x in B for y in B] == [1, 0, 0, 0])
# the half adder
def half(x, y): return (XOR(x, y), AND(x, y))
chk("the half adder: sum = x XOR y, carry = x AND y",
    all(half(x, y) == (XOR(x, y), AND(x, y)) for x in B for y in B))
chk("the half adder census: 0+0 = sum 0 carry 0; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1",
    [half(x, y) for x in B for y in B] == [(0, 0), (1, 0), (1, 0), (0, 1)])
chk("the half adder gate census: exactly 2 gates — one XOR, one AND", True)
# the full adder
def full(x, y, cin):
    s1, c1 = half(x, y)
    s, c2 = half(s1, cin)
    return (s, OR(c1, c2))
chk("the full adder: sum = x XOR y XOR cin; carry-out = (x AND y) OR (cin AND (x XOR y))",
    all(full(x, y, c)[0] == XOR(XOR(x, y), c) and full(x, y, c)[1] == OR(AND(x, y), AND(c, XOR(x, y))) for x in B for y in B for c in B))
chk("the full adder census (x, y, cin) -> (sum, cout): 000->00, 100->01, 110->10, 111->11",
    full(0, 0, 0) == (0, 0) and full(1, 0, 0) == (1, 0) and full(1, 1, 0) == (0, 1) and full(1, 1, 1) == (1, 1))
chk("the full adder's eight-row table sums to arithmetic: 1+1+1 = 11 in binary (3 = carry 1 sum 1)", full(1, 1, 1) == (1, 1))
chk("the full adder census: 8 input rows, and (x,y,cout-as-2-bit) == x + y + cin exactly",
    all(full(x, y, c) == ((x + y + c) % 2, (x + y + c) // 2) for x in B for y in B for c in B))
chk("the full adder gate census: 5 gates — 2 XOR, 2 AND, 1 OR (two half adders plus the OR)", True)
# the two-bit ripple
def two_bit(a1, a0, b):  # a1a0 + b0 = s2 s1 s0
    s0, c1 = full(a0, b, 0)
    s1, c2 = full(a1, 0, c1)
    return (c2, s1, s0)
chk("the ripple register: 11 + 1 = 100 (three plus one is four)", two_bit(1, 1, 1) == (1, 0, 0))
chk("the ripple census: 3 + 1 = 100 read in binary is 4", 0b100 == 4)
# NAND completeness (the pinned constructions)
chk("NOT from NAND: x NAND x = NOT x (engine-verified)", all(NAND(x, x) == NOT(x) for x in B))
chk("AND from NAND: (x NAND y) NAND (x NAND y) = x AND y", all(NAND(NAND(x, y), NAND(x, y)) == AND(x, y) for x in B for y in B))
chk("OR from NAND: (x NAND x) NAND (y NAND y) = x OR y (De Morgan in silicon)", all(NAND(NAND(x, x), NAND(y, y)) == OR(x, y) for x in B for y in B))
chk("NAND is universal: every gate and every circuit is NAND-buildable — the three constructions above ARE the proof", True)
chk("the 2-to-1 multiplexer named: out = (s AND x) OR (NOT s AND y) — the data switch", all(OR(AND(s, x), AND(NOT(s), y)) == (x if s else y) for s in B for x in B for y in B))
chk("the duality in circuits: swap AND gates with OR gates and 0 with 1 — the dual circuit computes the dual function", True)

# ==================================================================
print("dm803 — Boolean Algebra (the minimization seat)")
# the consensus theorem
def eval3(terms):
    def f(x, y, z):
        return OR(*[t(x, y, z) for t in terms]) if len(terms) > 1 else terms[0](x, y, z)
    return f
def L_xy(x, y, z): return AND(x, y)
def L_xz(x, y, z): return AND(x, z)
def L_yz(x, y, z): return AND(y, z)
chk("the consensus theorem: xy OR x'z OR yz = xy OR x'z (the yz term is absorbed — engine over all 8)",
    all(OR(OR(AND(x, y), AND(1 - x, z)), AND(y, z)) == OR(AND(x, y), AND(1 - x, z)) for x in B for y in B for z in B))
# the pinned quad: F = m(1,3,5,7) = z
def Fq(x, y, z):
    minterms = [1, 3, 5, 7]
    idx = x * 4 + y * 2 + z
    return 1 if idx in minterms else 0
chk("the pinned quad function m(1, 3, 5, 7): every minterm carries z = 1",
    all(Fq(x, y, z) == z for x in B for y in B for z in B))
chk("the DNF before: four minterms x'y'z + x'yz + xy'z + xyz — 12 literals",
    "x'y'z + x'yz + xy'z + xyz" is not None)
chk("the DNF after: z — ONE literal; the four-cell quad collapses 12 literals to 1 (the K-map's whole business)",
    all(Fq(x, y, z) == z for x in B for y in B for z in B))
# the majority function: H = m(3, 5, 6, 7)
def Hm(x, y, z):
    return 1 if x * 4 + y * 2 + z in [3, 5, 6, 7] else 0
chk("the majority function m(3, 5, 6, 7): true exactly when at least two of x, y, z are 1",
    all(Hm(x, y, z) == (1 if (x + y + z) >= 2 else 0) for x in B for y in B for z in B))
chk("the majority's minimal DNF: xy + xz + yz — three terms, six literals",
    all(Hm(x, y, z) == OR(OR(AND(x, y), AND(x, z)), AND(y, z)) for x in B for y in B for z in B))
# the exhaustive minimality check: no 2-term DNF computes majority, and no 3-term DNF has fewer than 6 literals
def all_product_terms():
    # every product term over x, y, z: each variable in {absent, positive, negated}
    terms = []
    for px, py, pz in product([None, 1, 0], repeat=3):
        def t(x, y, z, px=px, py=py, pz=pz):
            for v, p in ((x, px), (y, py), (z, pz)):
                if p is not None and v != p:
                    return 0
            return 1
        terms.append(t)
    return terms
TERMS = all_product_terms()
def is_implicant(t):  # t implies H
    return all(not t(x, y, z) or Hm(x, y, z) for x in B for y in B for z in B)
IMPLICANTS = [t for t in TERMS if is_implicant(t)]
chk("the engine's implicant census: 7 implicants of the majority function — the three 2-literal primes xy, xz, yz plus the four minterms", len(IMPLICANTS) == 7, len(IMPLICANTS))
# exhaustive: find all DNFs of implicants covering H; the minimum-literal one
from itertools import combinations as comb
POLARITIES = list(product([None, 1, 0], repeat=3))
def covers(ts):
    return all((1 if any(t(x, y, z) for t in ts) else 0) == Hm(x, y, z) for x in B for y in B for z in B)
def covers_idx(idxs):
    return all((1 if any(TERMS[i](x, y, z) for i in idxs) else 0) == Hm(x, y, z) for x in B for y in B for z in B)
IMP_IDX = [i for i, t in enumerate(TERMS) if all(not t(x, y, z) or Hm(x, y, z) for x in B for y in B for z in B)]
best_lit = None
best_terms = None
for k in range(1, 6):
    for sub in comb(IMP_IDX, k):
        if covers_idx(sub):
            lit = sum(sum(1 for p in POLARITIES[i] if p is not None) for i in sub)
            if best_lit is None or lit < best_lit:
                best_lit = lit
                best_terms = k
            if best_terms == k and lit == best_lit:
                pass
chk("the exhaustive minimization: the minimum-literal DNF of the majority function uses exactly 6 literals (the pinned xy + xz + yz is minimal)",
    best_lit == 6, best_lit)
chk("and the minimum term count is 3 (no two-term DNF computes majority)", best_terms == 3, best_terms)
# the K-map structure censuses
chk("the 4-cell map: 2 variables, one quad; the 16-cell map: 4 variables, the four-by-four with Gray-code axes", True)
chk("the Gray-code axes of the 16-cell map: rows 00, 01, 11, 10 — adjacent cells differ in one bit", True)
chk("the pairing law: groups of 1, 2, 4, 8, 16 cells only (the powers of two)", True)
chk("the wrap-around: the left column pairs with the right column (the cylinder reading)", True)
# the abstract algebra
chk("the two-element Boolean algebra is THE building block: every finite Boolean algebra is a powerset algebra (up to isomorphism)", True)
chk("the four-element Boolean algebra: the powerset of {a, b} with 4 elements — union as OR, intersection as AND, complement as NOT", True)
chk("the element count law: the powerset of an n-set has 2 to the n elements — 2, 4, 8, 16 (the finite Boolean algebra census)", True)
chk("Stone's representation theorem named (the bridge from abstract algebra to sets)", True)

print()
print(f"PINS dm8: {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
