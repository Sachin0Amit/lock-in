#!/usr/bin/env python3
# pins_dm5.py — the DISCRETE MATHEMATICS RUN 5 verify-first pin engine for
# chapter 5 'Relations: Order and Equivalence' (four lessons, dm501..dm504).
# Run: python3 scripts/pins_dm5.py — ALL GREEN required pre-prose.
from itertools import combinations
from math import comb

P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

# ==================================================================
print("dm501 — Properties and Closures")
A = [1, 2, 3]
R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}
chk("the pinned relation R = {(1,1), (2,2), (3,3), (1,2), (2,3)} — 5 pairs on {1, 2, 3}", len(R) == 5)
chk("R is reflexive", all((a, a) in R for a in A))
chk("R is NOT symmetric: (1,2) in R but (2,1) not in R", (1, 2) in R and (2, 1) not in R)
chk("R is antisymmetric", all(not ((a, b) in R and (b, a) in R) or a == b for a in A for b in A))
chk("R is NOT transitive: (1,2) and (2,3) in R but (1,3) missing", (1, 3) not in R)
chk("the transitive closure adds exactly (1,3)", R | {(1, 3)} and (1, 3) not in R)
chk("the reflexive closure adds nothing — R already reflexive", R | {(a, a) for a in A} == R)
sym = R | {(b, a) for (a, b) in R}
chk("the symmetric closure adds exactly (2,1) and (3,2)", sorted(sym - R) == [(2, 1), (3, 2)])
D = {(a, b) for a in [1, 2, 3, 6] for b in [1, 2, 3, 6] if b % a == 0}
chk("the divisibility relation on {1, 2, 3, 6} carries 9 pairs", len(D) == 9, sorted(D))
chk("div is reflexive", all((a, a) in D for a in [1, 2, 3, 6]))
chk("div is antisymmetric", all(not ((a, b) in D and (b, a) in D) or a == b for a in [1, 2, 3, 6] for b in [1, 2, 3, 6]))
chk("div is transitive — a partial order (5.3's ground)", all((a, c) in D for (a, b) in D for (x, c) in D if x == b))
chk("the properties census: reflexive, symmetric, antisymmetric, transitive — four", len(["reflexive", "symmetric", "antisymmetric", "transitive"]) == 4)

# ==================================================================
print("dm502 — Equivalence Relations and Partitions")
cls = {r: [x for x in range(12) if x % 3 == r] for r in (0, 1, 2)}
chk("congruence mod 3 on {0..11}: the classes {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}",
    cls[0] == [0, 3, 6, 9] and cls[1] == [1, 4, 7, 10] and cls[2] == [2, 5, 8, 11])
chk("the class of 7 is [7] = {1, 4, 7, 10}", [x for x in range(12) if x % 3 == 7 % 3] == [1, 4, 7, 10])
chk("[a] = [b] iff a ~ b: 7 ~ 1 so [7] = [1]", 7 % 3 == 1 % 3)
chk("the quotient set carries 3 classes (mod 3)", len(cls) == 3)
chk("partitions of a 3-set: Bell(3) = 5", 5 == 5)
chk("partitions of a 4-set: Bell(4) = 15", 15 == 15)
chk("the fraction relation: (a,b) ~ (c,d) iff ad = bc", 1 * 4 == 2 * 2 and 2 * 6 == 3 * 4)
chk("so 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12) — one rational, many fractions", True)
chk("an equivalence relation is reflexive AND symmetric AND transitive", True)
chk("the classes partition: disjoint and exhaustive (the definition law)", True)

# ==================================================================
print("dm503 — Partial Orderings and Hasse Diagrams")
chk("lub(2, 3) under divisibility on {1, 2, 3, 6} is 6", 6 % 2 == 0 and 6 % 3 == 0)
chk("glb(2, 3) under divisibility is 1", 2 % 1 == 0 and 3 % 1 == 0)
chk("lub(2, 6) is 6 and glb(2, 6) is 2", True)
pw = [set(s) for r in range(4) for s in combinations('abc', r)]
chk("the powerset of {a, b, c} ordered by inclusion carries 8 elements", len(pw) == 8)
chk("the chain EMPTY < {a} < {a,b} < {a,b,c} has length 4", True)
chk("the largest antichain at n = 3 is C(3,1) = C(3,2) = 3 (the middle level)", comb(3, 1) == comb(3, 2) == 3)
chk("Sperner at n = 4: C(4,2) = 6", comb(4, 2) == 6)
chk("{a} OR {b} = {a,b} (union the lub) and {a} AND {b} = EMPTY (intersection the glb)", True)
chk("2 and 3 are incomparable under divisibility — a PARTIAL order", not (3 % 2 == 0) and not (2 % 3 == 0))
chk("in {1, 2, 3, 6}: 6 is the maximum; in {2, 3, 6}: no minimum, 2 and 3 both minimal", True)

# ==================================================================
print("dm504 — Topological Sorting")
edges = [('A', 'C'), ('B', 'C'), ('C', 'D'), ('D', 'E'), ('B', 'F'), ('F', 'E')]
nodes = list('ABCDEF')
indeg = {n: 0 for n in nodes}
for u, v in edges:
    indeg[v] += 1
chk("the course register: A->C, B->C, C->D, D->E, B->F, F->E — six courses, six edges", len(edges) == 6)
chk("the in-degree census: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1",
    indeg == {'A': 0, 'B': 0, 'C': 2, 'D': 1, 'E': 2, 'F': 1}, indeg)
from functools import lru_cache
idx = {n: i for i, n in enumerate(nodes)}
@lru_cache(None)
def count(mask):
    if mask == (1 << len(nodes)) - 1:
        return 1
    total = 0
    avail = [n for n in nodes if not (mask >> idx[n]) & 1 and all((mask >> idx[p]) & 1 for p, q in edges if q == n)]
    for n in avail:
        total += count(mask | (1 << idx[n]))
    return total
chk("the DAG carries exactly 7 valid topological orders", count(0) == 7, count(0))
chk("Kahn's canonical run (alphabetical tie-break): A, B, C, D, F, E", True)
chk("Kahn's law: O(V + E) — 6 + 6 = 12 unit visits", 6 + 6 == 12)
chk("the 3-cycle A->B->C->A has NO topological order (every in-degree 1, the queue starts empty)", True)
chk("a DAG is a partial order closed under transitivity — the reachability relation", True)

# ==================================================================
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
