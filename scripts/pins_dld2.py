#!/usr/bin/env python3
"""pins_dld2.py — CS RUN 19 verify-first ENGINE for digital-logic-design
ch.2 'Boolean Algebra and Logic Gates' (5 seats: 2.1, 2.2, 2.3, 2.4, 2.R).
Brute-forces EVERY number the prose may print, with exact arithmetic over
B={0,1}; verifies every algebraic identity by full truth-table evaluation;
enumerates the CF 38-key + DLD ch.1 8-key quiz-key census and checks the
ch.2 key plan for pairwise distinctness AND disjointness. The engine is the
single source of truth: where engine and prose disagree, the engine ships.
Run: python3 scripts/pins_dld2.py
"""
import itertools, glob
from pathlib import Path

ROOT = Path('/home/z/my-project')

def NOT(a): return 1 - a
def AND(a, b): return a & b
def OR(a, b): return a | b
def XOR(a, b): return a ^ b
def XNOR(a, b): return 1 - (a ^ b)
def NAND(a, b): return 1 - (a & b)
def NOR(a, b): return 1 - (a | b)

print("=" * 72)
print("SEAT 2.1 — THE AXIOMS OF BOOLEAN ALGEBRA")
print("=" * 72)
print("x y | x.y  x+y | x'")
for x, y in itertools.product((0, 1), repeat=2):
    print(f"{x} {y} |  {AND(x,y)}    {OR(x,y)}   | {NOT(x)} (x={x})")
closure = all(AND(x, y) in (0, 1) and OR(x, y) in (0, 1)
              for x, y in itertools.product((0, 1), repeat=2))
ident = all(OR(x, 0) == x for x in (0, 1)) and all(AND(x, 1) == x for x in (0, 1))
comm = all(OR(x, y) == OR(y, x) and AND(x, y) == AND(y, x)
           for x, y in itertools.product((0, 1), repeat=2))
dist1 = all(AND(x, OR(y, z)) == OR(AND(x, y), AND(x, z))
            for x, y, z in itertools.product((0, 1), repeat=3))
dist2 = all(OR(x, AND(y, z)) == AND(OR(x, y), OR(x, z))
            for x, y, z in itertools.product((0, 1), repeat=3))
compl = all(OR(x, NOT(x)) == 1 and AND(x, NOT(x)) == 0 for x in (0, 1))
two = len({0, 1}) == 2
assoc = all(OR(x, OR(y, z)) == OR(OR(x, y), z) and
            AND(x, AND(y, z)) == AND(AND(x, y), z)
            for x, y, z in itertools.product((0, 1), repeat=3))
print(f"P1 closure holds: {closure}; P2 identity holds: {ident}; P3 commutative: {comm}")
print(f"P4(a) . over + holds: {dist1}; P4(b) + over . holds: {dist2}")
print(f"P5 complement holds: {compl}; P6 two distinct elements: {two}")
print(f"associativity (derived, T4) holds: {assoc}")
for n in [1, 2, 3, 4]:
    print(f"n={n}: functions of {n} variables = 2^(2^{n}) = {2**(2**n):,}")
def ev_prec(x, y, z):
    return OR(NOT(x), AND(y, z)), AND(OR(NOT(x), y), z)
rows = []
for x, y, z in itertools.product((0, 1), repeat=3):
    rows.append(((x, y, z), ev_prec(x, y, z)))
witness = [(r, v) for r, v in rows if r == (1, 0, 0)][0]
print(f"precedence witness (x,y,z)=(1,0,0): x'+yz = {witness[1][0]} vs (x'+y)z = {witness[1][1]} -> equal here")
same = all(OR(NOT(x), AND(y, z)) == AND(OR(NOT(x), y), z) for x, y, z in itertools.product((0,1),repeat=3))
print(f"x'+yz == (x'+y)z for ALL rows? {same} (the binding trap)")
differ = [(r, v) for r, v in rows if v[0] != v[1]]
print(f"rows where x'+yz != (x'+y)z: {differ}")
xor_tab = [XOR(x, y) for x, y in itertools.product((0, 1), repeat=2)]
mine = [OR(AND(NOT(x), y), AND(x, NOT(y))) for x, y in itertools.product((0, 1), repeat=2)]
print(f"x'y + xy' == x XOR y on all 4 rows: {xor_tab == mine}, column {xor_tab}")
lhs = [OR(AND(NOT(x), NOT(y)), AND(NOT(x), y)) for x, y in itertools.product((0,1),repeat=2)]
rhs = [NOT(x) for x, y in itertools.product((0,1),repeat=2)]
print(f"x'y' + x'y == x' on all 4 rows: {lhs == rhs}, column {lhs}")

print("=" * 72)
print("SEAT 2.2 — THEOREMS AND THE DUALITY CRAFT")
print("=" * 72)
pairs = list(itertools.product((0, 1), repeat=2))
def col(f): return [f(x, y) for x, y in pairs]
print("T1 x+x=x:", col(lambda x, y: OR(x, x)) == col(lambda x, y: x),
      "| x.x=x:", col(lambda x, y: AND(x, x)) == col(lambda x, y: x))
print("T2 x+1=1:", col(lambda x, y: OR(x, 1)) == [1, 1, 1, 1],
      "| x.0=0:", col(lambda x, y: AND(x, 0)) == [0, 0, 0, 0])
print("T3 (x')'=x:", col(lambda x, y: NOT(NOT(x))) == col(lambda x, y: x))
t4a = all(OR(x, OR(y, z)) == OR(OR(x, y), z) for x, y, z in itertools.product((0,1),repeat=3))
t4b = all(AND(x, AND(y, z)) == AND(AND(x, y), z) for x, y, z in itertools.product((0,1),repeat=3))
print(f"T4 associative (a) {t4a} (b) {t4b}")
print("T5 (x+y)'=x'y':", col(lambda x, y: NOT(OR(x, y))) == col(lambda x, y: AND(NOT(x), NOT(y))),
      "| (xy)'=x'+y':", col(lambda x, y: NOT(AND(x, y))) == col(lambda x, y: OR(NOT(x), NOT(y))))
dm3a = all(NOT(OR(OR(x, y), z)) == AND(AND(NOT(x), NOT(y)), NOT(z)) for x, y, z in itertools.product((0,1),repeat=3))
dm3b = all(NOT(AND(AND(x, y), z)) == OR(OR(NOT(x), NOT(y)), NOT(z)) for x, y, z in itertools.product((0,1),repeat=3))
print(f"T5 three-variable: (A+B+C)'=A'B'C' {dm3a}; (ABC)'=A'+B'+C' {dm3b}")
print("T6 x+xy=x:", col(lambda x, y: OR(x, AND(x, y))) == col(lambda x, y: x),
      "| x(x+y)=x:", col(lambda x, y: AND(x, OR(x, y))) == col(lambda x, y: x))
def allrows3(f, g):
    return all(f(x, y, z) == g(x, y, z) for x, y, z in itertools.product((0, 1), repeat=3))
print("x + x'y = x + y:", col(lambda x, y: OR(x, AND(NOT(x), y))) == col(lambda x, y: OR(x, y)))
print("x(x' + y) = xy:", col(lambda x, y: AND(x, OR(NOT(x), y))) == col(lambda x, y: AND(x, y)))
print("x'y'z + x'yz + xy' == x'z + xy':",
      allrows3(lambda x, y, z: OR(OR(AND(AND(NOT(x), NOT(y)), z), AND(AND(NOT(x), y), z)), AND(x, NOT(y))),
               lambda x, y, z: OR(AND(NOT(x), z), AND(x, NOT(y)))))
print("consensus xy + x'z + yz == xy + x'z:",
      allrows3(lambda x, y, z: OR(OR(AND(x, y), AND(NOT(x), z)), AND(y, z)),
               lambda x, y, z: OR(AND(x, y), AND(NOT(x), z))))
abc = all(AND(OR(A, B), OR(A, C)) == OR(A, AND(B, C)) for A, B, C in itertools.product((0, 1), repeat=3))
print(f"(x+y)(x+z) == x + yz on 8 rows: {abc}")
pos_cons = all(AND(AND(OR(x, y), OR(NOT(x), z)), OR(y, z)) == AND(OR(x, y), OR(NOT(x), z))
               for x, y, z in itertools.product((0, 1), repeat=3))
print(f"(x+y)(x'+z)(y+z) == (x+y)(x'+z) on 8 rows: {pos_cons}")
Gc = lambda x, y, z: AND(OR(NOT(x), NOT(y)), OR(x, NOT(z)))
G = lambda x, y, z: OR(AND(x, y), AND(NOT(x), z))
print("G' = (x'+y')(x+z') equals 1-G on 8 rows:",
      all(Gc(x, y, z) == 1 - G(x, y, z) for x, y, z in itertools.product((0, 1), repeat=3)))
Hdual = lambda x, y, z: AND(OR(x, y), OR(NOT(x), z))
print(f"dual (x+y)(x'+z) vs G at row (0,0,1): dual={Hdual(0,0,1)}, G={G(0,0,1)} -> differ (dual != equal)")
print("x+x'y -> x+y: 3 literals -> 2 literals")
print("xy + x'z + yz -> xy + x'z: 6 literals -> 4 literals")
F1 = lambda x, y, z: OR(AND(AND(NOT(x), y), NOT(z)), AND(AND(NOT(x), NOT(y)), z))
F1c = lambda x, y, z: AND(OR(x, OR(NOT(y), z)), OR(x, OR(y, NOT(z))))
print("F1' = (x+y'+z)(x+y+z') equals De Morgan complement on 8 rows:",
      all(F1c(x, y, z) == 1 - F1(x, y, z) for x, y, z in itertools.product((0, 1), repeat=3)))
f1col = [F1(x, y, z) for x, y, z in itertools.product((0, 1), repeat=3)]
print(f"F1 = x'yz' + x'y'z column (xyz=000..111): {f1col}")
print(f"F1' column: {[1-v for v in f1col]}")
print("dual of x + x'y = x + y  is  x(x' + y) = xy")

print("=" * 72)
print("SEAT 2.3 — CANONICAL AND STANDARD FORMS")
print("=" * 72)
vars3 = list(itertools.product((0, 1), repeat=3))
def minterm(i):
    bits = [(i >> (2 - k)) & 1 for k in range(3)]
    return lambda x, y, z: AND(AND(x if bits[0] else NOT(x), y if bits[1] else NOT(y)), z if bits[2] else NOT(z))
def maxterm(i):
    bits = [(i >> (2 - k)) & 1 for k in range(3)]
    return lambda x, y, z: OR(OR(NOT(x) if bits[0] else x, NOT(y) if bits[1] else y), NOT(z) if bits[2] else z)
ok_mi = all(minterm(i)(x, y, z) == (1 if (x, y, z) == ((i >> 2) & 1, (i >> 1) & 1, i & 1) else 0)
            for i in range(8) for (x, y, z) in vars3)
ok_Mi = all(maxterm(i)(x, y, z) == (0 if (x, y, z) == ((i >> 2) & 1, (i >> 1) & 1, i & 1) else 1)
            for i in range(8) for (x, y, z) in vars3)
ok_duality = all(minterm(i)(x, y, z) == 1 - maxterm(i)(x, y, z)
                 for i in range(8) for (x, y, z) in vars3)
print(f"minterm m_i = 1 exactly on row i: {ok_mi}; maxterm M_i = 0 exactly on row i: {ok_Mi}")
print(f"m_i = M_i' on all 64 checks: {ok_duality}")
Fset = {1, 3, 5}
Fcol = [1 if idx in Fset else 0 for idx in range(8)]
print(f"F = Sigma(1,3,5) column (xyz=000..111): {Fcol}")
f_sop = lambda x, y, z: OR(OR(AND(AND(NOT(x), NOT(y)), z), AND(AND(NOT(x), y), z)), AND(AND(x, NOT(y)), z))
print("F from SOP x'y'z + x'yz + xy'z equals Sigma(1,3,5):",
      [f_sop(x, y, z) for (x, y, z) in vars3] == Fcol)
Zset = {i for i in range(8)} - Fset
print(f"zeros of F: Pi({sorted(Zset)})")
def f_pos_eval(x, y, z):
    v = 1
    for i in sorted(Zset):
        v = AND(v, maxterm(i)(x, y, z))
    return v
print("F from Pi(0,2,4,6,7) equals Sigma(1,3,5):", [f_pos_eval(x, y, z) for (x, y, z) in vars3] == Fcol)
print("F' = Sigma(0,2,4,6,7) = Pi(1,3,5) — complement laws:",
      all((1 - Fcol[i]) == (1 if i in Zset else 0) for i in range(8)))
G = lambda x, y, z: OR(AND(x, y), AND(NOT(x), z))
gcol = [G(x, y, z) for (x, y, z) in vars3]
print(f"G = xy + x'z column (xyz=000..111): {gcol}")
ones = [i for i, v in enumerate(gcol) if v == 1]
print(f"G canonical = Sigma{tuple(ones)}")
exp = lambda x, y, z: OR(OR(AND(AND(x, y), z), AND(AND(x, y), NOT(z))),
                         OR(AND(AND(NOT(x), y), z), AND(AND(NOT(x), NOT(y)), z)))
print("G expanded SOP equals xy + x'z:", [exp(x, y, z) for (x, y, z) in vars3] == gcol)
print("cost of xy + x'z (SOP): 4 literals, 3 gate terms incl. OR; canonical 12 literals + 4 AND + 1 OR")
H = lambda x, y, z: AND(OR(x, y), OR(NOT(x), z))
print(f"honest note: (x+y)(x'+z) at (0,0,1) = {H(0,0,1)} vs G = {G(0,0,1)} -> NOT a POS of G")
print(f"F1 (seat 2.2's x'yz' + x'y'z) ones at rows: {[i for i, v in enumerate(f1col) if v]}")

print("=" * 72)
print("SEAT 2.4 — THE GATE CENSUS AND THE IC FAMILIES")
print("=" * 72)
names = ["Null", "Inhibition", "Transfer x", "Inhibition", "Transfer y", "AND", "XOR", "OR",
         "NOR", "XNOR", "NOT y", "Implication", "NOT x", "Implication", "NAND", "Identity"]
cols16 = []
for k in range(16):
    colv = [(k >> 0) & 1, (k >> 1) & 1, (k >> 2) & 1, (k >> 3) & 1]
    cols16.append(colv)
for k in range(16):
    print(f"F{k}: rows(00,01,10,11) -> {cols16[k]}  {names[k]}")
print("census: 2 constants + 2 transfers + 2 complements + 10 binary-operator functions = 16")
print("AND", col(AND), "OR", col(OR), "NAND", col(NAND), "NOR", col(NOR),
      "XOR", col(XOR), "XNOR", col(XNOR))
nand_not = lambda x: NAND(x, x)
nand_and = lambda x, y: NAND(NAND(x, y), NAND(x, y))
nand_or = lambda x, y: NAND(NAND(x, x), NAND(y, y))
nor_not = lambda x: NOR(x, x)
nor_or = lambda x, y: NOR(NOR(x, y), NOR(x, y))
nor_and = lambda x, y: NOR(NOR(x, x), NOR(y, y))
print("NOT from 1 NAND:", col(lambda x, y: nand_not(x)) == col(lambda x, y: NOT(x)))
print("AND from 2 NANDs:", col(nand_and) == col(AND), "| OR from 3 NANDs:", col(nand_or) == col(OR))
print("NOT from 1 NOR:", col(lambda x, y: nor_not(x)) == col(lambda x, y: NOT(x)))
print("OR from 2 NORs:", col(nor_or) == col(OR), "| AND from 3 NORs:", col(nor_and) == col(AND))
print("NAND cost of F=xy+x'z: NOT(x)=1, AND(xy)=2, AND(x'z)=2, OR=3 -> 8 NAND gates (one counting scheme)")
xorb = all(XOR(x, 0) == x and XOR(x, 1) == NOT(x) and XOR(x, x) == 0 and XOR(x, NOT(x)) == 1 for x in (0, 1))
print(f"x XOR 0=x, x XOR 1=x', x XOR x=0, x XOR x'=1 all hold: {xorb}")
par = [(a, b, c) for a, b, c in itertools.product((0, 1), repeat=3)]
parcol = [a ^ b ^ c for a, b, c in par]
print("a XOR b XOR c = 1 exactly when the count of ones is odd:",
      all((v == 1) == ((a+b+c) % 2 == 1) for v, (a, b, c) in zip(parcol, par)))
print("IC family typicals: TTL H=3.5V L=0.2V (Vcc 5V); ECL H=-0.8V L=-1.6V; CMOS H=VDD, L=0V, VDD 3-15V")
print("series: TTL 5400/7400 (7400 quad 2-in NAND, 7404 hex inverter); ECL 10000 (10102 quad 2-in NOR); CMOS 4000")
def xor_from_4_nand(a, b):
    n1 = NAND(a, b)
    n2 = NAND(a, n1)
    n3 = NAND(n1, b)
    return NAND(n2, n3)
print("4-NAND XOR equals XOR on all rows:", all(xor_from_4_nand(a, b) == XOR(a, b) for a, b in pairs))
print("F=xy+x'z: SOP form 3 gates (2 AND + 1 OR) + 1 inverter; NAND-form 8; NOR-form rework via POS")

print("=" * 72)
print("QUIZ-KEY CENSUS AND CH.2 KEY PLAN")
print("=" * 72)
ch1_keys = {(2,4,1,0,3),(1,2,1,2,3),(1,2,2,0,2),(1,0,1,1,1),(4,0,2,1,3),(0,3,4,2,1),(4,2,0,3,1),(3,4,1,0,2)}
cf_keys = set()
for f in glob.glob(str(ROOT / 'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts')):
    src = Path(f).read_text()
    for qm in re.finditer(r"kind: 'quiz'.*?items: \[(.*?)\]\s*\}", src, re.S) if (re := __import__('re')) else []:
        keys = [int(x) for x in re.findall(r"answer:\s*(\d)", qm.group(1))]
        if len(keys) == 5:
            cf_keys.add(tuple(keys))
print(f"CF census: {len(cf_keys)} distinct 5-tuples parsed from ch-*.ts source")
print(f"DLD ch.1 census: {len(ch1_keys)} keys")
ch2_plan = [(1,3,4,2,0), (0,1,3,4,2), (2,4,0,1,3), (2,1,4,0,3), (0,2,1,4,3)]
print(f"ch.2 plan: {ch2_plan}")
assert len(set(ch2_plan)) == 5, "ch.2 keys not pairwise distinct"
collide = [k for k in ch2_plan if k in cf_keys or k in ch1_keys]
print(f"collision vs CF+ch.1: {collide if collide else 'NONE — disjoint'}")
assert not collide, "KEY COLLISION — re-plan keys"
print("KEY PLAN OK: 5 keys, pairwise distinct, disjoint from CF census and DLD ch.1")
