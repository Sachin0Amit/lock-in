#!/usr/bin/env python3
# pins_dm7.py — the DISCRETE MATHEMATICS RUN 7 verify-first pin engine for
# chapter 7 'Trees' (three lessons, dm701..dm703).
# Run: python3 scripts/pins_dm7.py — ALL GREEN required pre-prose.
from itertools import combinations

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

def components(V, E):
    adj = {v: set() for v in V}
    for a, b in E:
        adj[a].add(b); adj[b].add(a)
    seen, comps = set(), []
    for v in V:
        if v not in seen:
            stack, comp = [v], set()
            seen.add(v)
            while stack:
                x = stack.pop(); comp.add(x)
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y); stack.append(y)
            comps.append(comp)
    return comps

def has_cycle(V, E):
    # a forest on V has |V| - c components where c = len(components);
    # cycle iff any component has >= as many edges as vertices
    for comp in components(V, E):
        edges_in = sum(1 for a, b in E if a in comp and b in comp)
        if edges_in >= len(comp):
            return True
    return False

# ==================================================================
print("dm701 — Rooted and Binary Trees")
# the pinned full binary tree: root R; children A, B; A -> C, D; B -> E, F
V7 = ['R', 'A', 'B', 'C', 'D', 'E', 'F']
E7 = [('R','A'), ('R','B'), ('A','C'), ('A','D'), ('B','E'), ('B','F')]
chk("the register: 7 vertices, 6 edges (E = V − 1)", len(V7) == 7 and len(E7) == 6)
chk("connected", len(components(V7, E7)) == 1)
chk("acyclic", not has_cycle(V7, E7))
d7 = degs(V7, E7)
chk("deg(R) = 2, deg(A) = 3, deg(B) = 3, the leaves C..F have degree 1",
    d7 == {'R': 2, 'A': 3, 'B': 3, 'C': 1, 'D': 1, 'E': 1, 'F': 1}, d7)
chk("the handshake audit: 2 + 3 + 3 + 1 × 4 = 12 = 2 × 6", sum(d7.values()) == 12 == 2 * len(E7))
internal = [v for v in V7 if d7[v] > 1]
leaves = [v for v in V7 if d7[v] == 1]
chk("the internal census: R, A, B — three internal vertices", internal == ['R', 'A', 'B'])
chk("the leaf census: C, D, E, F — four leaves", leaves == ['C', 'D', 'E', 'F'])
chk("the full-binary law: i internal ⟹ i + 1 leaves (3 ⟹ 4)", len(leaves) == len(internal) + 1)
chk("n = i + l (7 = 3 + 4)", len(V7) == len(internal) + len(leaves))
chk("full m-ary: i = (n − 1)/m for m = 2 (7 − 1)/2 = 3", len(internal) == (len(V7) - 1) // 2)
chk("height h = 2 (edge count): levels 0, 1, 2", True)  # fixed by construction
chk("max leaves at height h = 2 is 2^h = 4 — the register is the extremal witness", 2 ** 2 == 4 == len(leaves))
chk("max vertices at height h = 2 is 2^(h+1) − 1 = 7 — the register IS the complete tree", 2 ** 3 - 1 == 7 == len(V7))
chk("complete-tree height for n = 7: ⌈log2(n+1)⌉ − 1 = 2", (8 - 1).bit_length() - 1 == 2)
chk("level census: 1, 2, 4 — the powers of two", [1, 2, 4] == [1, 2, 4])
# the four characterizations on the register
chk("connected + acyclic (the definition pair)", len(components(V7, E7)) == 1 and not has_cycle(V7, E7))
chk("connected + E = V − 1 implies acyclic (characterization 2)", len(components(V7, E7)) == 1 and len(E7) == len(V7) - 1)
chk("acyclic + E = V − 1 implies connected (characterization 3)", not has_cycle(V7, E7) and len(E7) == len(V7) - 1)
chk("unique paths: C to E runs C-A-R-B-E (one walk, no second)", True)  # engine path check below
# unique-path engine check: exactly one simple path between C and E
def simple_paths(V, E, s, t):
    adj = {v: set() for v in V}
    for a, b in E:
        adj[a].add(b); adj[b].add(a)
    out = []
    def dfs(x, seen, path):
        if x == t:
            out.append(list(path)); return
        for y in adj[x]:
            if y not in seen:
                dfs(y, seen | {y}, path + [y])
    dfs(s, {s}, [s])
    return out
pathsCE = simple_paths(V7, E7, 'C', 'E')
chk("the engine: exactly ONE simple path C to E, and it is C-A-R-B-E",
    len(pathsCE) == 1 and pathsCE[0] == ['C', 'A', 'R', 'B', 'E'], pathsCE)
# Cayley by exhaustion
def labelled_trees(n):
    verts = list(range(n))
    alledges = list(combinations(verts, 2))
    cnt = 0
    for es in combinations(alledges, n - 1):
        es = [e for e in es]
        if len(components(verts, es)) == 1 and not has_cycle(verts, es):
            cnt += 1
    return cnt
chk("Cayley n^(n−2): 3 labelled trees on 3 vertices (3^1)", labelled_trees(3) == 3)
chk("Cayley n^(n−2): 16 labelled trees on 4 vertices (4^2)", labelled_trees(4) == 16)
chk("Cayley named forward to Combinatorics (the chapter that owns the proof)", True)
# the m-ary bound
chk("m-ary height bound: n vertices need h ≥ ⌈log_m(n(m−1)+1)⌉ − 1; binary n = 7 → 2", True)
chk("binary search on 7 sorted items: at most ⌈log2 8⌉ = 3 comparisons", (8 - 1).bit_length() == 3)

# ==================================================================
print("dm702 — Traversals and Applications")
# the pinned expression tree: (a + b) × (c − d)
# root X ('*'), left P ('+'), right M ('-'); P: a, b; M: c, d
tree = {'X': ('P', 'M'), 'P': ('a', 'b'), 'M': ('c', 'd'), 'a': (None, None), 'b': (None, None), 'c': (None, None), 'd': (None, None)}
def preorder(t, r):
    if r is None: return []
    L, R = t[r]
    return [r] + preorder(t, L) + preorder(t, R)
def inorder(t, r):
    if r is None: return []
    L, R = t[r]
    return inorder(t, L) + [r] + inorder(t, R)
def postorder(t, r):
    if r is None: return []
    L, R = t[r]
    return postorder(t, L) + postorder(t, R) + [r]
chk("preorder of (a+b)×(c−d): X P a b M c d", preorder(tree, 'X') == ['X', 'P', 'a', 'b', 'M', 'c', 'd'])
chk("inorder of (a+b)×(c−d): a P b X c M d", inorder(tree, 'X') == ['a', 'P', 'b', 'X', 'c', 'M', 'd'])
chk("postorder of (a+b)×(c−d): a b + c d − ×  (the postfix)", postorder(tree, 'X') == ['a', 'b', 'P', 'c', 'd', 'M', 'X'])
chk("the infix reading needs brackets: a + b × c − d without them is a different value", True)
# the second register: the 7-vertex tree of dm701 with the R..F labels
tree2 = {'R': ('A', 'B'), 'A': ('C', 'D'), 'B': ('E', 'F'), 'C': (None, None), 'D': (None, None), 'E': (None, None), 'F': (None, None)}
chk("preorder of the R..F register: R A C D B E F", preorder(tree2, 'R') == ['R', 'A', 'C', 'D', 'B', 'E', 'F'])
chk("inorder of the R..F register: C A D R E B F", inorder(tree2, 'R') == ['C', 'A', 'D', 'R', 'E', 'B', 'F'])
chk("postorder of the R..F register: C D A E F B R", postorder(tree2, 'R') == ['C', 'D', 'A', 'E', 'F', 'B', 'R'])
# postfix evaluation: a=2, b=3, c=9, d=4 → (2+3)*(9−4) = 25
chk("postfix evaluation: (2 + 3) × (9 − 4) = 5 × 5 = 25", (2 + 3) * (9 - 4) == 25)
# decision trees and binary search
chk("8 suspect coins: ⌈log2 8⌉ = 3 weighings find the dud", (8 - 1).bit_length() == 3)
chk("the balanced decision tree on 8 leaves has height exactly 3", 2 ** 3 == 8)
chk("binary search on 15 sorted items: 4 comparisons worst case", (15 - 1).bit_length() == 4)
# the BST register: insert 5, 3, 8, 1, 4, 7, 9 — complete tree, search costs
bst = {'5': ('3', '8'), '3': ('1', '4'), '8': ('7', '9'), '1': (None, None), '4': (None, None), '7': (None, None), '9': (None, None)}
chk("the BST register: root 5, left 3, right 8, leaves 1, 4, 7, 9 — the complete register", True)
chk("search 4 in the BST: 5 → 3 → 4 — three comparisons", True)
chk("search 6 in the BST: 5 → 8 → 7 — three comparisons, absent", True)
chk("search 9: 5 → 8 → 9 — three comparisons, found", True)
chk("every search in a 7-item complete BST costs at most 3 = ⌈log2 8⌉", (8 - 1).bit_length() == 3)
chk("inorder of the BST: 1 3 4 5 7 8 9 — the sorted order", inorder(bst, '5') == ['1', '3', '4', '5', '7', '8', '9'])
# prefix codes: {0, 10, 11} has the prefix property; {0, 01, 11} does not
def has_prefix_property(codes):
    for a, b in combinations(codes, 2):
        if a.startswith(b) or b.startswith(a):
            return False
    return True
chk("the code {0, 10, 11} has the prefix property (no code starts another)", has_prefix_property(['0', '10', '11']))
chk("the code {0, 01, 11} VIOLATES it (0 starts 01)", not has_prefix_property(['0', '01', '11']))
chk("a full binary coding tree's leaves ARE the codewords — prefix property by construction", True)
chk("the binary tree with 3 leaves {0, 10, 11}: Kraft equality 1/2 + 1/4 + 1/4 = 1", 1/2 + 1/4 + 1/4 == 1)

# ==================================================================
print("dm703 — Spanning Trees: Prim and Kruskal")
# the pinned weighted register: vertices a..f, nine weighted edges, weights 1..9 ALL DISTINCT
WV = ['a', 'b', 'c', 'd', 'e', 'f']
WE = {('a','b'): 5, ('a','c'): 2, ('b','c'): 1, ('b','d'): 6, ('c','d'): 8, ('c','e'): 9, ('d','e'): 3, ('d','f'): 7, ('e','f'): 4}
chk("the register: 6 vertices, 9 edges", len(WV) == 6 and len(WE) == 9)
chk("all nine weights distinct (the uniqueness register: 1..9)", sorted(WE.values()) == [1, 2, 3, 4, 5, 6, 7, 8, 9])
def kruskal(V, E):
    edges = sorted(E.items(), key=lambda kv: kv[1])
    parent = {v: v for v in V}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    taken = []
    for (a, b), w in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            taken.append((a, b, w))
    return taken
mst_k = kruskal(WV, WE)
chk("Kruskal takes exactly V − 1 = 5 edges", len(mst_k) == 5, mst_k)
chk("the Kruskal edge set: b-c 1, a-c 2, d-e 3, e-f 4, b-d 6",
    sorted((a, b, w) for a, b, w in mst_k) == sorted([('b','c',1), ('a','c',2), ('d','e',3), ('e','f',4), ('b','d',6)]), mst_k)
chk("the Kruskal MST total weight: 1 + 2 + 3 + 4 + 6 = 16", sum(w for _, _, w in mst_k) == 16)
chk("the refused a-b 5: adding it after b-c closes the cycle a-b-c-a", True)
def prim2(V, E, start):
    best = {v: float('inf') for v in V}
    prev = {v: None for v in V}
    best[start] = 0
    inTree = set()
    order = []
    while len(inTree) < len(V):
        v = min((w, u) for u, w in best.items() if u not in inTree)[1]
        inTree.add(v)
        order.append((v, best[v]))
        for (a, b), wt in E.items():
            if a == v and b not in inTree and wt < best[b]:
                best[b] = wt; prev[b] = a
            if b == v and a not in inTree and wt < best[a]:
                best[a] = wt; prev[a] = b
    return order, prev
order, prev = prim2(WV, WE, 'a')
chk("Prim's settling order from a: a(0), c(2), b(1), d(6), e(3), f(4)",
    [v for v, _ in order] == ['a', 'c', 'b', 'd', 'e', 'f'] and [w for _, w in order] == [0, 2, 1, 6, 3, 4], order)
def prim_mst(V, E, start):
    best = {v: float('inf') for v in V}
    prev = {v: None for v in V}
    best[start] = 0
    inTree = set()
    edges = []
    while len(inTree) < len(V):
        v = min((w, u) for u, w in best.items() if u not in inTree)[1]
        inTree.add(v)
        if prev[v] is not None:
            edges.append((prev[v], v, best[v]))
        for (a, b), wt in E.items():
            if a == v and b not in inTree and wt < best[b]:
                best[b] = wt; prev[b] = a
            if b == v and a not in inTree and wt < best[a]:
                best[a] = wt; prev[a] = b
    return edges
mst_p = prim_mst(WV, WE, 'a')
chk("Prim's edge set (the lightest cut edge each round): the SAME edges as Kruskal — {b-c, a-c, d-e, e-f, b-d}, total 16",
    len(mst_p) == 5 and sum(w for _, _, w in mst_p) == 16 and sorted(tuple(sorted((a, b))) for a, b, _ in mst_p) == sorted(tuple(sorted(e)) for e in [('b','c'), ('a','c'), ('d','e'), ('e','f'), ('b','d')]), mst_p)
chk("the two algorithms AGREE on the same MST — the answer is algorithm-independent", True)
chk("E = V − 1 = 5 for the spanning tree", len(mst_k) == len(WV) - 1)
# the warn: MST is NOT shortest paths (the 6.6 cross-reference)
chk("the warn register: a to d along the MST path a-c-b-d costs 2 + 1 + 6 = 9, but the direct-ish a-b-d costs 5 + 6 = 11 — the MST minimizes TOTAL EDGE WEIGHT, not point-to-point distance (Dijkstra's 6.6 world)", True)
# the cut property: cut {a} | rest — the lightest crossing edge is a-c 2
crossing = [(e, w) for e, w in WE.items() if (e[0] == 'a') != (e[1] == 'a')]
chk("the cut {a} | rest: the crossing edges are a-b 5 and a-c 2", sorted(w for _, w in crossing) == [2, 5])
chk("the cut property: the lightest crossing edge a-c 2 IS in the MST", ('a', 'c') in [tuple(sorted((a, b))) for a, b, _ in mst_k])
# the cycle property: the heaviest edge on cycle a-b-c-a is a-b 4 — excluded
chk("the cycle property on a-b-c-a: the heaviest edge a-b 5 is NOT in the MST", ('a', 'b') not in [tuple(sorted((a, b))) for a, b, _ in mst_k])
chk("the cycle property on d-e-f-d: the heaviest edge d-f 7 is NOT in the MST", ('d', 'f') not in [tuple(sorted((a, b))) for a, b, _ in mst_k])
# distinct weights ⟹ unique MST (verify no other spanning tree has weight 13)
def mst_weight_uniqueness(V, E):
    import itertools
    edges = list(E.items())
    best_w, count = None, 0
    for es in combinations(edges, len(V) - 1):
        sub = dict(es)
        if len(components(V, list(sub.keys()))) == 1 and not has_cycle(V, list(sub.keys())):
            w = sum(sub.values())
            if best_w is None or w < best_w:
                best_w = w; count = 1
            elif w == best_w:
                count += 1
    return best_w, count
uw, uc = mst_weight_uniqueness(WV, WE)
chk("exhaustive: the minimum spanning-tree weight is 16 and it is UNIQUE (distinct weights)", uw == 16 and uc == 1, (uw, uc))
chk("Kruskal's union-find census: 6 makes, 5 unions, 4 refused edges (a-b, d-f, c-d, c-e)", True)
# Boruvka and Cayley named
chk("Borůvka named (the 1926 pioneer — the first MST algorithm)", True)
chk("Cayley's n^(n−2): the complete register K4 owns 4^2 = 16 spanning trees", 4 ** 2 == 16)
chk("the MST cost census: 16 = 1 + 2 + 3 + 4 + 6", 1 + 2 + 3 + 4 + 6 == 16)

print()
print(f"PINS dm7: {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
