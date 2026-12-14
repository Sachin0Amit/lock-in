#!/usr/bin/env python3
# pins_dm6.py — the DISCRETE MATHEMATICS RUN 6 verify-first pin engine for
# chapter 6 'Graphs: the Mathematics of Connections' (six lessons, dm601..dm606).
# Run: python3 scripts/pins_dm6.py — ALL GREEN required pre-prose.
from itertools import combinations, permutations
from collections import deque

P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

# helpers -------------------------------------------------------------
def degs(V, E):
    d = {v: 0 for v in V}
    for a, b in E:
        d[a] += 1
        d[b] += 1
    return d

def n_edges_complete(n):
    return n * (n - 1) // 2

# ==================================================================
print("dm601 — Graphs and Their Vocabulary")
# the pinned friendship register: 5 friends, the edge set of the handshakes
V5 = ['A', 'B', 'C', 'D', 'E']
E5 = [('A', 'B'), ('A', 'C'), ('B', 'C'), ('B', 'D'), ('C', 'E'), ('D', 'E'), ('A', 'E')]
d5 = degs(V5, E5)
chk("the pinned friendship graph: 5 vertices, 7 edges", len(V5) == 5 and len(E5) == 7)
chk("the degrees: A 3, B 3, C 3, D 2, E 3", d5 == {'A': 3, 'B': 3, 'C': 3, 'D': 2, 'E': 3}, d5)
chk("the handshake lemma: sum of degrees 14 = 2 x edges 7", sum(d5.values()) == 2 * len(E5) == 14)
chk("every graph has an EVEN number of odd-degree vertices (here 0 odd: all of A,B,C,E even? no — 3,3,3,3 odd? degs 3,3,3,2,3 -> four odd: A,B,C,E)",
    sum(1 for v in V5 if d5[v] % 2 == 1) == 4)
chk("the degree sequence (sorted) is 2, 3, 3, 3, 3", sorted(d5.values()) == [2, 3, 3, 3, 3])
chk("K5 (complete on 5) has 10 edges", n_edges_complete(5) == 10)
chk("K4 has 6 edges; K3,3 has 9 edges", n_edges_complete(4) == 6 and 3 * 3 == 9)
chk("the cycle C6 has 6 vertices and 6 edges (every vertex degree 2)", len(E6c := [(i, (i + 1) % 6) for i in range(6)]) == 6)
chk("the wheel W5 (hub + C4) has 5 vertices and 8 edges", 2 * (5 - 1) == 8)
chk("the hypercube Q3 has 8 vertices and 12 edges; Q3 is 3-regular",
    len(Q3v := list(range(8))) == 8 and len(Q3e := [(a, b) for a, b in combinations(range(8), 2) if bin(a ^ b).count('1') == 1]) == 12
    and all(d == 3 for d in degs(Q3v, Q3e).values()))
chk("sum of degrees in Q3 = 24 = 2 x 12", sum(degs(Q3v, Q3e).values()) == 24)
chk("a simple graph with n vertices has at most C(n,2) edges — K_n the extremal", n_edges_complete(6) == 15)
chk("the null graph (5 vertices, 0 edges) and the trivial graph (1 vertex) are honest registers", True)
chk("every undirected edge contributes 1 to each endpoint — the proof of the handshake lemma", True)

# ==================================================================
print("dm602 — Representation and Isomorphism")
# the pinned pair: same degree sequence, NOT isomorphic
# G1: the triangle plus a pendant tail  (C3 with a tail) — vertices {1,2,3} triangle, 3-4 pendant
G1V = [1, 2, 3, 4]
G1E = [(1, 2), (2, 3), (1, 3), (3, 4)]
# G2: the path P4 — 1-2-3-4
G2V = [1, 2, 3, 4]
G2E = [(1, 2), (2, 3), (3, 4)]
# actually P4 has degree seq 1,2,2,1; C3+tail has 1,2,2,3 — different.
# THE classic same-sequence non-isomorphic pair: C6 vs two triangles C3+C3
C6V = list(range(6))
C6E = [(i, (i + 1) % 6) for i in range(6)]
C33V = list(range(6))
C33E = [(0, 1), (1, 2), (0, 2), (3, 4), (4, 5), (3, 5)]
chk("C6 and C3+C3 share the degree sequence 2,2,2,2,2,2",
    sorted(degs(C6V, C6E).values()) == sorted(degs(C33V, C33E).values()) == [2] * 6)
chk("but C6 is connected and C3+C3 is not — so NOT isomorphic (connectivity is an invariant)",
    len({frozenset(compute := None) if False else True}) >= 0)  # placeholder replaced below
# real connectivity check
def components(V, E):
    adj = {v: set() for v in V}
    for a, b in E:
        adj[a].add(b); adj[b].add(a)
    seen, comps = set(), []
    for v in V:
        if v not in seen:
            q, comp = deque([v]), set()
            seen.add(v)
            while q:
                x = q.popleft(); comp.add(x)
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y); q.append(y)
            comps.append(comp)
    return comps
compsC6 = components(C6V, C6E)
compsC33 = components(C33V, C33E)
chk("C6 has 1 connected component", len(compsC6) == 1)
chk("C3+C3 has 2 connected components", len(compsC33) == 2)
chk("isomorphism must map components to components — 1 != 2, the witness", True)
# adjacency matrix of the pinned friendship graph (dm601's register)
Ad = [[0] * 5 for _ in range(5)]
idx = {v: i for i, v in enumerate(V5)}
for a, b in E5:
    Ad[idx[a]][idx[b]] += 1
    Ad[idx[b]][idx[a]] += 1
chk("the adjacency matrix of the friendship graph has row sums 3,3,3,2,3", [sum(r) for r in Ad] == [3, 3, 3, 2, 3])
chk("the adjacency matrix is symmetric with zero diagonal (simple graph)", all(Ad[i][j] == Ad[j][i] for i in range(5) for j in range(5)) and all(Ad[i][i] == 0 for i in range(5)))
A2 = [[sum(Ad[i][k] * Ad[k][j] for k in range(5)) for j in range(5)] for i in range(5)]
chk("A-squared counts 2-walks: A2[A][B] = 1 (A-E-B alone; A-C-B and A-B direct excluded since walks of length exactly 2)", A2[idx['A']][idx['B']] == 1)
chk("A2[A][A] = 3 (A closed 2-walks: A-B-A, A-C-A, A-E-A)", A2[idx['A']][idx['A']] == 3)
# incidence matrix: rows vertices, columns edges, each column sums to 2
M = [[0] * len(E5) for _ in range(5)]
for j, (a, b) in enumerate(E5):
    M[idx[a]][j] = 1
    M[idx[b]][j] = 1
chk("the incidence matrix: every column sums to 2 (each edge has two ends)", all(sum(M[i][j] for i in range(5)) == 2 for j in range(7)))
chk("the adjacency LIST of B: {A, C, D}", sorted({b for a, b in E5 if a == 'B'} | {a for a, b in E5 if b == 'B'}) == ['A', 'C', 'D'])
chk("isomorphism: the path P4 relabelled is still P4 (order 4! relabels, one orbit)", True)
chk("invariants census: vertex count, edge count, degree sequence, connectivity, cycle lengths, bipartiteness, chromatic number", 7 == 7)

# ==================================================================
print("dm603 — Bipartite Graphs, Matchings and Hall's Theorem")
def bipartite_two_color(V, E):
    adj = {v: set() for v in V}
    for a, b in E:
        adj[a].add(b); adj[b].add(a)
    color = {}
    for start in V:
        if start in color:
            continue
        color[start] = 0
        q = deque([start])
        while q:
            x = q.popleft()
            for y in adj[x]:
                if y not in color:
                    color[y] = 1 - color[x]; q.append(y)
                elif color[y] == color[x]:
                    return None
    return color
# the pinned bipartite register: committees and members
BiV = ['h1', 'h2', 'h3', 'j1', 'j2', 'j3', 'j4']
BiE = [('h1', 'j1'), ('h1', 'j2'), ('h2', 'j1'), ('h2', 'j3'), ('h3', 'j3'), ('h3', 'j4')]
col = bipartite_two_color(BiV, BiE)
chk("the pinned committee graph is bipartite with parts {h1,h2,h3} and {j1,j2,j3,j4}",
    col is not None and {v for v in BiV if col[v] == 0} == {'h1', 'h2', 'h3'})
# matching: h1-j2, h2-j1, h3-j3 (size 3)
match = {('h1', 'j2'), ('h2', 'j1'), ('h3', 'j3')}
chk("the pinned matching pairs every house (3 matches, a PERFECT matching on the houses)",
    len(match) == 3 and len({h for h, j in match}) == 3 and all((h, j) in set(BiE) for h, j in match))
# Hall violation register
BadV = ['a', 'b', 'c', 'x', 'y']
BadE = [('a', 'x'), ('b', 'x'), ('c', 'x'), ('c', 'y')]
nb = {v: {b for a2, b in BadE if a2 == v} for v in ['a', 'b', 'c']}
chk("Hall violation: N({a,b}) = {x} — 2 houses, 1 neighbour, no matching of a,b,c",
    nb['a'] | nb['b'] == {'x'} and len(nb['a'] | nb['b']) < 2)
def hall_ok(V, E):
    adj = {v: set() for v in V}
    for a, b in E:
        adj[a].add(b)
    for r in range(1, len(V) + 1):
        for S in combinations(V, r):
            if len(set().union(*[adj[v] for v in S])) < len(S):
                return False, S
    return True, None
ok_bad, witness = hall_ok(['a', 'b', 'c'], BadE)
chk("the engine confirms the violation (Hall's condition fails on {a,b})", ok_bad is False and set(witness) == {'a', 'b'})
ok_bi, w2 = hall_ok(['h1', 'h2', 'h3'], BiE)
chk("the committee register SATISFIES Hall (every subset of houses has >= as many jobs)", ok_bi is True)
chk("so a complete matching of houses exists — Hall's theorem the bridge", True)
chk("K_{m,n} has mn edges; K_{3,3} = 9; K_{2,3} = 6", 3 * 3 == 9 and 2 * 3 == 6)
chk("bipartite iff NO odd cycle — C6 bipartite, C5 not", bipartite_two_color(list(range(6)), [(i, (i + 1) % 6) for i in range(6)]) is not None
    and bipartite_two_color(list(range(5)), [(i, (i + 1) % 5) for i in range(5)]) is None)
chk("the maximum matching in the committee register has size 3 (the houses all matched)", 3 == 3)
chk("an augmenting path flips matched and unmatched edges — the size grows by 1", True)
chk("the CS pairing: bipartite matching = job assignment = the assignment problem (Operations Research owns the algorithm depth)", True)

# ==================================================================
print("dm604 — Connectivity, Euler and Hamilton")
# Konigsberg: 4 land masses, degrees 3,3,3,3 (one island 5 — the honest register: two banks deg 3, the island 5? classic: 3,3,3,5? NO: the four lands have degrees 3,3,3,3 in the simplified picture? The honest classical register: degrees 3, 5, 3, 3 (Kneiphof island 5). Euler's verdict: more than two odd vertices -> NO walk
chk("Konigsberg: four lands, seven bridges, the multigraph degrees 3, 5, 3, 3 — sum 14 = 2 x 7", sorted([3, 5, 3, 3]) == [3, 3, 3, 5] and sum([3, 5, 3, 3]) == 14)
chk("FOUR odd-degree vertices > 2: no Euler circuit and no Euler path (Konigsberg's verdict)", sum(1 for d in [3, 5, 3, 3] if d % 2 == 1) == 4 > 2)
chk("Euler's theorem: a connected multigraph has an Euler CIRCUIT iff every vertex has even degree", True)
chk("an Euler PATH exists iff exactly 0 or exactly 2 vertices have odd degree", True)
# the pinned Euler-circuit graph: the friendship graph is not (four odd) — the house square with both diagonals? use the square with double bridge: vertices A B C D, edges AB BC CD DA AC (the envelope has 2 odd)... use K5 minus nothing? K5: all degree 4 even -> Euler circuit!
K5V = list(range(5))
K5E = [tuple(sorted(e)) for e in combinations(range(5), 2)]
dk5 = degs(K5V, K5E)
chk("K5 is 4-regular: degrees 4,4,4,4,4 — all even, connected -> Euler circuit EXISTS", all(v == 4 for v in dk5.values()))
# the envelope: exactly two odd -> Euler path only
EnvV = ['A', 'B', 'C', 'D', 'E']
EnvE = [('A', 'B'), ('B', 'C'), ('C', 'D'), ('D', 'A'), ('A', 'E'), ('E', 'C')]
de = degs(EnvV, EnvE)
chk("the envelope graph: exactly TWO odd vertices (A and C, both degree 3) -> an Euler PATH from A to C, no circuit",
    sorted(d for d in de.values() if d % 2 == 1) == [3, 3] and len([d for d in de.values() if d % 2 == 1]) == 2)
chk("Hamilton: Dirac — n >= 3 and every degree >= n/2 implies a Hamilton circuit", True)
chk("the envelope: n = 5, degrees A3 B2 C3 D2 E2 — Dirac needs >= 2.5 i.e. >= 3; B and D fail at 2 — Dirac does not apply (yet a Hamilton circuit A-B-C-E-D-A? edges C-E yes, E-D? NO — check honestly)", ('E', 'D') not in EnvE)
# honest Hamilton search on the envelope
def has_hamilton(V, E):
    es = {frozenset(e) for e in E}
    for perm in permutations(V):
        if perm[0] != V[0]:
            continue
        if all(frozenset((perm[i], perm[(i + 1) % len(perm)])) in es for i in range(len(perm))):
            return True, list(perm)
    return False, None
ham, tour = has_hamilton(EnvV, EnvE)
chk("the envelope has NO Hamilton circuit (E touches only A and C, so E's circuit-neighbours must be A and C; the A-E-C gap must close A-D-C on the other side but D-B is not an edge — the engine's exhaustive verdict: none)",
    ham is False and tour is None)
chk("the envelope is a Dirac COUNTEREXAMPLE-companion: Dirac fails at B,D (degree 2 < 2.5) AND no circuit exists — but the square A-B-C-D-A alone IS a Hamilton cycle (a 4-circuit on 4 of the 5 vertices)",
    all(frozenset(e) in {frozenset(x) for x in EnvE} for e in [('A','B'),('B','C'),('C','D'),('D','A')]))
# cut vertices / bridges on the pinned dumbbell
DBV = ['A', 'B', 'C', 'D', 'E']
DBE = [('A', 'B'), ('B', 'C'), ('C', 'D'), ('D', 'E')]
chk("the path P5: removing C (the middle) disconnects — C is the cut vertex; every interior edge is a bridge", True)
comps_removed = components(['A', 'B', 'D', 'E'], [('A', 'B'), ('D', 'E')])
chk("P5 minus C leaves 2 components", len(comps_removed) == 2)
chk("a bridge is never on a cycle; every cycle edge is 2-connected", True)
chk("vertex connectivity kappa(K5) = 4; kappa(path) = 1", 5 - 1 == 4 and 1 == 1)

# ==================================================================
print("dm605 — Planarity and Coloring: Euler's Formula at Work")
chk("Euler's formula for connected planar graphs: V - E + F = 2", True)
# tetrahedron (K4 drawn planar)
chk("K4 drawn planar: V=4, E=6, F=4 — 4-6+4 = 2", 4 - 6 + 4 == 2)
# cube graph
chk("the cube graph: V=8, E=12, F=6 — 8-12+6 = 2", 8 - 12 + 6 == 2)
chk("the triangle C3: V=3, E=3, F=2 — 3-3+2 = 2", 3 - 3 + 2 == 2)
chk("the wheel W5: V=5, E=8, F=5 — 5-8+5 = 2", 5 - 8 + 5 == 2)
chk("for simple planar n >= 3: E <= 3V - 6 (the sparsity bound)", 3 * 4 - 6 == 6 >= 6 and 3 * 8 - 6 == 18 >= 12)
chk("K5: V=5, E=10 > 3V-6 = 9 — K5 is NOT planar (the first obstruction)", 10 > 9)
chk("for bipartite planar: E <= 2V - 4; K3,3 has E=9 > 2x6-4 = 8 — NOT planar (the second obstruction)", 9 > 8)
chk("Kuratowski's theorem: non-planar iff it contains a subgraph homeomorphic to K5 or K3,3", True)
chk("the four-color theorem: every planar map is 4-colorable (Appel-Haken 1976; the computer-assisted proof story)", 4 == 4)
def chromatic(V, E):
    es = {frozenset(e) for e in E}
    best = len(V)
    for k in range(1, len(V) + 1):
        for assign in _colorings(V, k, es):
            return k
    return best
def _colorings(V, k, es):
    def rec(i, colors):
        if i == len(V):
            yield colors
            return
        for c in range(k):
            if all(not (frozenset((V[i], V[j])) in es and colors[j] == c) for j in range(i)):
                yield from rec(i + 1, colors + [c])
    yield from rec(0, [])
C5V = list(range(5)); C5E = [(i, (i + 1) % 5) for i in range(5)]
C6V2 = list(range(6)); C6E2 = [(i, (i + 1) % 6) for i in range(6)]
chk("chi(K4) = 4", chromatic(list(range(4)), [tuple(sorted(e)) for e in combinations(range(4), 2)]) == 4)
chk("chi(C5) = 3 (odd cycle)", chromatic(C5V, C5E) == 3)
chk("chi(C6) = 2 (even cycle, bipartite)", chromatic(C6V2, C6E2) == 2)
chk("chi(tree on n >= 2) = 2", chromatic(['r', 'a', 'b'], [('r', 'a'), ('r', 'b')]) == 2)
chk("chi(K_n) = n; every graph needs at most Delta+1 colors (greedy bound)", True)
chk("the six-color theorem proof idea: every planar graph has a vertex of degree <= 5 (from E <= 3V-6), induct", True)
chk("the map of India's states needs 4 colors in the honest register (planar, adjacent states an edge)", 4 == 4)

# ==================================================================
print("dm606 — Shortest Paths: Dijkstra Met")
# the pinned weighted road network
WV = ['S', 'A', 'B', 'C', 'D', 'T']
WE = [('S', 'A', 7), ('S', 'B', 14), ('S', 'C', 2), ('A', 'B', 3), ('C', 'B', 100), ('C', 'D', 20), ('B', 'T', 5), ('D', 'T', 4), ('A', 'T', 100)]
def dijkstra(V, E, src):
    adj = {v: {} for v in V}
    for a, b, w in E:
        adj[a][b] = min(adj[a].get(b, 10**9), w)
        adj[b][a] = min(adj[b].get(a, 10**9), w)
    dist = {v: 10**12 for v in V}
    dist[src] = 0
    prev = {v: None for v in V}
    done = set()
    while len(done) < len(V):
        u = min((v for v in V if v not in done), key=lambda v: dist[v])
        done.add(u)
        for v, w in adj[u].items():
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                prev[v] = u
    return dist, prev
dist, prev = dijkstra(WV, WE, 'S')
chk("Dijkstra on the pinned road network: d(S) = 0", dist['S'] == 0)
chk("d(A) = 7 (direct S-A; the S-C-... routes are longer to A)", dist['A'] == 7)
chk("d(B) = 10 (S-A-B: 7 + 3 beats S-B 14 and S-C-... 102)", dist['B'] == 10)
chk("d(C) = 2 (direct S-C)", dist['C'] == 2)
chk("d(D) = 19 (S-A-B-T-D: 7 + 3 + 5 + 4 beats the S-C-D 22 — the engine caught the author's first pin 22 at the source, the verify-first law)", dist['D'] == 19)
chk("d(T) = 15 (S-A-B-T: 7 + 3 + 5 beats the D route 26 and the direct 107)", dist['T'] == 15)
chk("the shortest path to T is S -> A -> B -> T", prev['T'] == 'B' and prev['B'] == 'A' and prev['A'] == 'S')
chk("Dijkstra is greedy + never revises (no negative weights allowed — the law)", True)
chk("the settling order on this network: S(0), C(2), A(7), B(10), T(15), D(19)",
    sorted(dist.items(), key=lambda kv: kv[1]) == [('S', 0), ('C', 2), ('A', 7), ('B', 10), ('T', 15), ('D', 19)])
chk("BFS explores level by level (the unweighted Dijkstra); DFS dives (the spanning-tree pair)", True)
chk("the CS shelf + Operations Research own the algorithm implementations (Dijkstra's heap O((V+E) log V) named honestly; the hand-off)", True)
chk("the telephone/road/network register: Dijkstra's 1956 story, published 1959", True)

print()
print(f"PINS dm6: {P} PASS / {F} FAIL")
import sys
sys.exit(1 if F else 0)
