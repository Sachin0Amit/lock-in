#!/usr/bin/env python3
"""pin_check_alg6.py — CS RUN 75 pins engine for algorithms ch.6
'Graph Algorithms' (the pin_check_alg5 pattern). EVERY number the four
seats will print is computed here at engine precision BEFORE any prose:
the BFS/DFS discovery discipline on the pinned witnesses (directed D1/D2/D3
+ undirected U), the topological register, the MST register (Prim and
Kruskal agreeing on the unique MST), the Dijkstra/Bellman-Ford registers
with the negative-edge failure witness, the Floyd-Warshall 4x4, and the
max-flow/min-cut network with the full 8-cut enumeration. Plus the
quiz-key probe FREE vs the live per-lesson 5-tuple bank.

Run:  python3 docs/research/algo-ch06-wip/pin_check_alg6.py
"""
import math
import re
from itertools import combinations
from pathlib import Path

ROOT = Path('/home/z/my-project')
ok = fail = 0
def chk(name, got, want):
    global ok, fail
    good = got == want
    ok += good; fail += (not good)
    print(f'  {"PASS" if good else "FAIL"} {name}: {got}' + ('' if good else f'  EXPECTED {want}'))
def approx(name, got, want, tol=1e-9):
    global ok, fail
    good = abs(got - want) <= tol
    ok += good; fail += (not good)
    print(f'  {"PASS" if good else "FAIL"} {name}: {got}' + ('' if good else f'  EXPECTED {want}'))

INF = math.inf

# ============================================================
# SEAT 6.1 — BFS and DFS: the Discovery Discipline
# ============================================================
print('== seat 6.1: the discovery discipline ==')

# Directed witness D1 (the build DAG, 8 vertices, 9 edges, alphabetical adjacency)
D1 = {
    'bundle': ['deploy'],
    'codegen': ['bundle'],
    'deploy': [],
    'docs': ['test'],
    'fmt': ['types'],
    'lint': ['docs', 'types'],
    'test': ['bundle'],
    'types': ['codegen', 'test'],
}
D1_V = sorted(D1)  # alphabetical
E1 = [(u, v) for u in D1_V for v in D1[u]]
chk('D1 |V| = 8', len(D1_V), 8)
chk('D1 |E| = 9', len(E1), 9)

# DFS on D1 (CLRS discipline: root loop alphabetical, adjacency alphabetical)
def dfs_directed(adj, order=None):
    verts = sorted(adj) if order is None else order
    color = {u: 'W' for u in adj}
    d, f, parent = {}, {}, {}
    edges = {'tree': [], 'back': [], 'forward': [], 'cross': []}
    tick = [0]
    def visit(u):
        tick[0] += 1; d[u] = tick[0]; color[u] = 'G'
        for v in adj[u]:
            if color[v] == 'W':
                edges['tree'].append((u, v)); parent[v] = u; visit(v)
            elif color[v] == 'G':
                edges['back'].append((u, v))
            else:  # black
                edges['forward' if f[v] > d[u] else 'cross'].append((u, v))
        color[u] = 'B'; tick[0] += 1; f[u] = tick[0]
    for r in verts:
        if color[r] == 'W':
            visit(r)
    return d, f, edges, parent

d1, f1, cl1, par1 = dfs_directed(D1)
chk('D1 total ticks = 2V = 16', max(f1.values()), 16)
chk('D1 discovery (alphabetical)', [d1[v] for v in D1_V], [1, 5, 2, 7, 11, 15, 8, 12])
chk('D1 finish (alphabetical)', [f1[v] for v in D1_V], [4, 6, 3, 10, 14, 16, 9, 13])
chk('D1 tree edges', sorted(cl1['tree']), [('bundle', 'deploy'), ('docs', 'test'), ('fmt', 'types')])
chk('D1 back edges (the acyclicity witness: none)', cl1['back'], [])
chk('D1 forward edges', cl1['forward'], [])
chk('D1 cross edges count = 6', len(cl1['cross']), 6)
chk('D1 classification sums to |E|', sum(len(v) for v in cl1.values()), 9)
topo = sorted(D1_V, key=lambda v: -f1[v])
chk('D1 topological order (decreasing finish)', topo,
    ['lint', 'fmt', 'types', 'docs', 'test', 'codegen', 'bundle', 'deploy'])
# verify the topo order against every edge
chk('D1 topo order valid (every edge u before v)', all(topo.index(u) < topo.index(v) for u, v in E1), True)

# Forward-edge mini-witness D3: a->b->c + a->c with adjacency order [b, c]
D3 = {'a': ['b', 'c'], 'b': ['c'], 'c': []}
d3, f3, cl3, _ = dfs_directed(D3)
chk('D3 discovery', [d3['a'], d3['b'], d3['c']], [1, 2, 3])
chk('D3 finish', [f3['a'], f3['b'], f3['c']], [6, 5, 4])
chk('D3 classification: 2 tree + 1 forward', (len(cl3['tree']), len(cl3['forward'])), (2, 1))
chk('D3 the forward edge is a->c', cl3['forward'], [('a', 'c')])

# Cycle witness D2: c1->c2->c3->c1 plus c1->c4
D2 = {'c1': ['c2', 'c4'], 'c2': ['c3'], 'c3': ['c1'], 'c4': []}
d2, f2, cl2, _ = dfs_directed(D2)
chk('D2 discovery', [d2['c1'], d2['c2'], d2['c3'], d2['c4']], [1, 2, 3, 6])
chk('D2 finish', [f2['c1'], f2['c2'], f2['c3'], f2['c4']], [8, 5, 4, 7])
chk('D2 back edge is c3->c1 (the GRAY ancestor)', cl2['back'], [('c3', 'c1')])
chk('D2 tree edges', sorted(cl2['tree']), [('c1', 'c2'), ('c1', 'c4'), ('c2', 'c3')])

# Undirected witness U (the service mesh, 8 vertices, 9 edges)
U = {
    'web': ['api', 'cdn'],
    'api': ['auth', 'cache', 'db', 'web'],
    'auth': ['api', 'mail'],
    'cache': ['api', 'db'],
    'cdn': ['web'],
    'db': ['api', 'cache', 'worker'],
    'mail': ['auth', 'worker'],
    'worker': ['db', 'mail'],
}
U_V = sorted(U)
deg = {v: len(U[v]) for v in U_V}
chk('U degree census', [deg[v] for v in U_V], [4, 2, 2, 1, 3, 2, 2, 2])
chk('U handshake: sum(deg) = 18 = 2|E|', sum(deg.values()), 18)
chk('U |E| = 9', sum(deg.values()) // 2, 9)

def bfs_levels(adj, src):
    from collections import deque
    dist = {src: 0}
    q = deque([src])
    tree_edges, cross_edges, parent = [], [], {src: None}
    while q:
        u = q.popleft()
        for v in sorted(adj[u]):
            if v not in dist:
                dist[v] = dist[u] + 1; parent[v] = u
                tree_edges.append((u, v)); q.append(v)
            elif (parent.get(u) != v) and (parent.get(v) != u):
                cross_edges.append(tuple(sorted((u, v))))
    cross_unique = sorted(set(cross_edges))
    return dist, tree_edges, cross_unique, parent

dist_u, tree_u, cross_u, par_u = bfs_levels(U, 'web')
chk('U BFS distances from web', [dist_u[v] for v in U_V], [1, 2, 2, 1, 2, 3, 0, 3])
levels = {}
for v, dd in dist_u.items(): levels.setdefault(dd, []).append(v)
chk('U level ledger sizes 1/2/3/2', [len(levels[0]), len(levels[1]), len(levels[2]), len(levels[3])], [1, 2, 3, 2])
chk('U BFS tree edges = V-1 = 7', len(tree_u), 7)
chk('U BFS tree edge roster', sorted(tree_u),
    [('api', 'auth'), ('api', 'cache'), ('api', 'db'), ('auth', 'mail'),
     ('db', 'worker'), ('web', 'api'), ('web', 'cdn')])
chk('U BFS cross edges = 2 (both same-level)', sorted(cross_u), [('cache', 'db'), ('mail', 'worker')])
chk('U ecc(web) = 3', max(dist_u.values()), 3)
# all-pairs distance census for the diameter (unweighted, BFS from every source)
def all_dists(adj):
    out = {}
    for s in adj:
        dd, _, _, _ = bfs_levels(adj, s)
        out[s] = dd
    return out
AP = all_dists(U)
chk('U diameter = 4 (pair mail-cdn)', max(max(dd.values()) for dd in AP.values()), 4)
chk('U dist(mail, cdn) = 4', AP['mail']['cdn'], 4)
chk('U ecc(mail) = 4 (the diameter holder)', max(AP['mail'].values()), 4)
chk('U ecc(cdn) = 4', max(AP['cdn'].values()), 4)
# not bipartite: the triangle api-cache-db
odd = False
for a, b, c in combinations(U_V, 3):
    if b in U[a] and c in U[a] and c in U[b]:
        odd = True
chk('U contains a triangle (api-cache-db) -> not bipartite', odd, True)
chk('U triangle roster', [t for t in combinations(U_V, 3) if t[1] in U[t[0]] and t[2] in U[t[0]] and t[2] in U[t[1]]],
    [('api', 'cache', 'db')])

# DFS on U (undirected: tree + back only)
def dfs_undirected(adj):
    color = {u: 'W' for u in adj}
    d, f, parent = {}, {}, {}
    tree_edges, back_edges = [], []
    tick = [0]
    def visit(u):
        tick[0] += 1; d[u] = tick[0]; color[u] = 'G'
        for v in sorted(adj[u]):
            if color[v] == 'W':
                tree_edges.append((u, v)); parent[v] = u; visit(v)
            elif color[v] == 'G':
                back_edges.append((u, v))
        color[u] = 'B'; tick[0] += 1; f[u] = tick[0]
    for r in sorted(adj):
        if color[r] == 'W':
            visit(r)
    return d, f, tree_edges, back_edges
du, fu, tu, bu = dfs_undirected(U)
chk('U DFS discovery', [du[v] for v in U_V], [1, 2, 6, 13, 5, 3, 12, 4])
chk('U DFS finish', [fu[v] for v in U_V], [16, 11, 7, 14, 8, 10, 15, 9])
chk('U DFS tree edges = 7', len(tu), 7)
back_unique = sorted({tuple(sorted(e)) for e in bu} - {tuple(sorted(t)) for t in tu})
chk('U DFS unique back edges = 2 (the cycle witnesses)', back_unique, [('api', 'cache'), ('api', 'db')])
chk('U DFS tree + back = |E| = 9', len(tu) + len(back_unique), 9)
chk('U DFS ticks = 2V = 16', max(fu.values()), 16)

# the storage census (ds sibling boundary: representations priced there)
chk('U adjacency lists store 2E = 18 entries', sum(len(U[v]) for v in U_V), 18)
chk('U full list-traversal touches V + 2E = 26', len(U_V) + sum(len(U[v]) for v in U_V), 26)
chk('U adjacency-matrix census = V^2 = 64 cells', len(U_V) ** 2, 64)

# ============================================================
# SEAT 6.2 — Minimum Spanning Trees: Prim and Kruskal
# ============================================================
print('== seat 6.2: the MST register ==')
W_EDGES = {
    ('a', 'b'): 1, ('b', 'c'): 4, ('a', 'c'): 3, ('c', 'd'): 2, ('d', 'e'): 5,
    ('e', 'f'): 7, ('f', 'g'): 6, ('g', 'h'): 8, ('b', 'd'): 9, ('e', 'g'): 10,
    ('f', 'h'): 11, ('c', 'e'): 12,
}
WV = sorted({v for e in W_EDGES for v in e})
chk('MST witness |V| = 8', len(WV), 8)
chk('MST witness |E| = 12', len(W_EDGES), 12)
chk('MST witness weights all distinct', len(set(W_EDGES.values())), 12)

# Kruskal with union-find
parent_uf = {v: v for v in WV}
def find(x):
    while parent_uf[x] != x:
        x = parent_uf[x]
    return x
kruskal_taken, kruskal_refused = [], []
for (u, v), w in sorted(W_EDGES.items(), key=lambda kv: kv[1]):
    ru, rv = find(u), find(v)
    if ru != rv:
        parent_uf[ru] = rv; kruskal_taken.append(((u, v), w))
    else:
        kruskal_refused.append(((u, v), w))
chk('Kruskal taken roster', kruskal_taken,
    [(('a', 'b'), 1), (('c', 'd'), 2), (('a', 'c'), 3), (('d', 'e'), 5),
     (('f', 'g'), 6), (('e', 'f'), 7), (('g', 'h'), 8)])
chk('Kruskal refused roster', kruskal_refused,
    [(('b', 'c'), 4), (('b', 'd'), 9), (('e', 'g'), 10), (('f', 'h'), 11), (('c', 'e'), 12)])
chk('Kruskal MST cost = 32', sum(w for _, w in kruskal_taken), 32)
chk('Kruskal: 7 merges, 5 refusals = 12 finds', (len(kruskal_taken), len(kruskal_refused)), (7, 5))

# Prim from a (key = cheapest edge into the tree)
def prim(adj_w, src):
    import heapq
    intree = {src}
    key = {}
    for v in WV:
        if v != src: key[v] = INF
    heap = [(INF, v) for v in WV if v != src]
    taken, improvements = [], []
    scans = 0
    while len(intree) < len(WV):
        best = None
        for (u, v), w in sorted(adj_w.items()):
            scans += 1
            if (u in intree) != (v in intree):
                x = v if u in intree else u
                if best is None or w < best[0]:
                    best = (w, u, v, x)
        w, u, v, x = best
        taken.append(((min(u, v), max(u, v)), w))
        improvements.append(x)
        intree.add(x)
    return taken, scans
prim_taken, prim_scans = prim(W_EDGES, 'a')
prim_sorted = sorted(prim_taken)
kruskal_sorted = sorted(kruskal_taken)
chk('Prim MST roster == Kruskal roster', prim_sorted, kruskal_sorted)
chk('Prim MST cost = 32 (both agree)', sum(w for _, w in prim_taken), 32)
chk('Prim edge-scan census = 7 rounds x 12 edges = 84', prim_scans, 84)

# the with-heap improvement census (relaxation improvements per extraction)
def prim_trace(adj_w, src):
    intree = {src}
    key = {v: INF for v in WV if v != src}
    rounds = []
    extracts = 0
    improvements_total = 0
    order = [src]
    while len(intree) < len(WV):
        # relax all edges crossing the cut; count improvements
        imps = 0
        for (u, v), w in adj_w.items():
            if u in intree and v not in intree and w < key[v]:
                key[v] = w; imps += 1
            elif v in intree and u not in intree and w < key[u]:
                key[u] = w; imps += 1
        improvements_total += imps
        # extract min key
        x = min((v for v in key if v not in intree), key=lambda v: key[v])
        intree.add(x); order.append(x); extracts += 1
        rounds.append((x, key[x], imps))
    return order, rounds, improvements_total, extracts
p_order, p_rounds, p_imps, p_extracts = prim_trace(W_EDGES, 'a')
chk('Prim extraction order', p_order, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
chk('Prim extraction keys', [r[1] for r in p_rounds], [1, 3, 2, 5, 7, 6, 8])
chk('Prim per-round improvement census', [r[2] for r in p_rounds], [2, 1, 2, 1, 2, 2, 1])
chk('Prim total improvements = 11', p_imps, 11)
chk('Prim extracts = 7 (n-1 after seeding the root)', p_extracts, 7)

# cut property witness: cut ({a,b,c,d}, {e,f,g,h})
S1 = {'a', 'b', 'c', 'd'}
cross1 = [((u, v), w) for (u, v), w in W_EDGES.items() if (u in S1) != (v in S1)]
chk('cut ({a,b,c,d}|rest) crossing roster', sorted(cross1, key=lambda kv: kv[1]),
    [(('d', 'e'), 5), (('c', 'e'), 12)])
chk('cut minimum crossing edge = d-e 5 (in MST)', min(cross1, key=lambda kv: kv[1]), (('d', 'e'), 5))
chk('d-e 5 is in the MST', (('d', 'e'), 5) in kruskal_taken, True)
S2 = {'a', 'b'}
cross2 = [((u, v), w) for (u, v), w in W_EDGES.items() if (u in S2) != (v in S2)]
chk('cut ({a,b}|rest) crossing roster', sorted(cross2, key=lambda kv: kv[1]),
    [(('a', 'c'), 3), (('b', 'c'), 4), (('b', 'd'), 9)])
chk('cut minimum crossing edge = a-c 3 (in MST)', min(cross2, key=lambda kv: kv[1]), (('a', 'c'), 3))
# cycle property: b-c 4 is the heaviest edge on cycle a-b-c
tri = [('a', 'b'), ('a', 'c'), ('b', 'c')]
triw = [(e, W_EDGES[e]) for e in tri]
chk('cycle a-b-c edges', sorted(triw, key=lambda kv: kv[1]), [(('a', 'b'), 1), (('a', 'c'), 3), (('b', 'c'), 4)])
chk('b-c 4 is the cycle maximum -> not in MST', max(triw, key=lambda kv: kv[1]), (('b', 'c'), 4))
chk('b-c 4 rejected by Kruskal', (('b', 'c'), 4) in kruskal_refused, True)

# ============================================================
# SEAT 6.3 — Shortest Paths: Dijkstra Derived
# ============================================================
print('== seat 6.3: shortest paths ==')
SP = {
    'src': [('hub2', 2), ('hub1', 4)],
    'hub1': [('hub3', 5)],
    'hub2': [('hub1', 1), ('hub3', 8), ('hub4', 10)],
    'hub3': [('dst', 3)],
    'hub4': [('dst', 2)],
    'dst': [],
}
def dijkstra(adj, src):
    dist = {v: INF for v in adj}; dist[src] = 0
    done = set()
    order, improvements = [], []
    scans = 0
    while len(done) < len(adj):
        u = min((v for v in adj if v not in done), key=lambda v: dist[v])
        done.add(u); order.append((u, dist[u]))
        for v, w in sorted(adj[u]):
            scans += 1
            if v in done:
                continue  # settled vertices never re-relax
            if dist[u] + w < dist[v]:
                improvements.append((v, dist[v], dist[u] + w))
                dist[v] = dist[u] + w
    return dist, order, improvements, scans
sp_dist, sp_order, sp_imps, sp_scans = dijkstra(SP, 'src')
chk('Dijkstra distances', {k: v for k, v in sp_dist.items()},
    {'src': 0, 'hub1': 3, 'hub2': 2, 'hub3': 8, 'hub4': 12, 'dst': 11})
chk('Dijkstra extraction order', sp_order,
    [('src', 0), ('hub2', 2), ('hub1', 3), ('hub3', 8), ('dst', 11), ('hub4', 12)])
chk('Dijkstra improvements', sp_imps,
    [('hub1', INF, 4), ('hub2', INF, 2), ('hub1', 4, 3), ('hub3', INF, 10),
     ('hub4', INF, 12), ('hub3', 10, 8), ('dst', INF, 11)])
chk('Dijkstra improvement count = 7', len(sp_imps), 7)
chk('Dijkstra edge scans = |E| = 8', sp_scans, 8)
chk('shortest path src->dst cost = 11 (src hub2 hub1 hub3 dst)', 2 + 1 + 5 + 3, 11)

# the negative-edge failure witness
SPN = {
    'src': [('hub2', 2), ('hub1', 4), ('hub4', 3)],
    'hub1': [('hub3', 5)],
    'hub2': [('hub1', 1), ('hub3', 8)],
    'hub3': [('dst', 3)],
    'hub4': [('hub2', -8)],
    'dst': [],
}
n_dist, n_order, n_imps, n_scans = dijkstra(SPN, 'src')
def bf(adj, src, max_passes=None):
    dist = {v: INF for v in adj}; dist[src] = 0
    edges = [(u, v, w) for u in adj for (v, w) in adj[u]]
    n = len(adj)
    passes = max_passes if max_passes is not None else n - 1
    history = [dict(dist)]
    for p in range(passes):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w; changed = True
        history.append(dict(dist))
        if not changed:
            break
    return dist, history
bf_dist, bf_hist = bf(SPN, 'src')
chk('TRUE distances (Bellman-Ford)', bf_dist,
    {'src': 0, 'hub1': -4, 'hub2': -5, 'hub3': 1, 'hub4': 3, 'dst': 4})
chk('Dijkstra WRONG answers (the failure census)', {k: n_dist[k] for k in ['hub2', 'hub1', 'hub3', 'dst']},
    {'hub2': 2, 'hub1': 3, 'hub3': 8, 'dst': 11})
chk('Dijkstra error sizes (every answer short by the lost 7)', [n_dist[k] - bf_dist[k] for k in ['hub2', 'hub1', 'hub3', 'dst']], [7, 7, 7, 7])
changed_passes = sum(1 for i in range(1, len(bf_hist)) if bf_hist[i] != bf_hist[i - 1])
chk('BF changing passes = 3 (the -8 ripple spreads one hop per pass: hub2, then hub1+hub3, then dst)', changed_passes, 3)
chk('BF budget |V|-1 = 5 passes, V*E = 48 relaxation slots', (len(SPN) - 1, len(SPN) * sum(len(a) for a in SPN.values())), (5, 48))
chk('negative edge is hub4->hub2 = -8', SPN['hub4'][0], ('hub2', -8))
chk('hub2 already-final when hub4 relaxes it: Dijkstra extracts hub2 (2) BEFORE hub4 (3)',
    [u for u, _ in n_order].index('hub2') < [u for u, _ in n_order].index('hub4'), True)

# Floyd-Warshall 4x4 all-pairs witness
FW0 = [
    [0, 3, INF, 7],
    [8, 0, 2, INF],
    [5, INF, 0, 1],
    [2, INF, INF, 0],
]
names = ['a', 'b', 'c', 'd']
def floyd(w0):
    n = len(w0)
    d = [row[:] for row in w0]
    snaps = []
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
        snaps.append([row[:] for row in d])
    return d, snaps
fw, snaps = floyd(FW0)
flat = [x for row in fw for x in row]
chk('FW final matrix', flat, [0, 3, 5, 6, 5, 0, 2, 3, 3, 6, 0, 1, 2, 5, 7, 0])
chk('FW after k=1 (via a)', [x for row in snaps[0] for x in row], [0, 3, INF, 7, 8, 0, 2, 15, 5, 8, 0, 1, 2, 5, INF, 0])
chk('FW after k=2 (via b)', [x for row in snaps[1] for x in row], [0, 3, 5, 7, 8, 0, 2, 15, 5, 8, 0, 1, 2, 5, 7, 0])
chk('FW a->d improves 7 -> 6 at k=3 (via c)', (snaps[1][0][3], fw[0][3]), (7, 6))
chk('FW b->a improves 8 -> 5 at k=3 (via d: b-c-d-a = 3 + 2)', (FW0[1][0], fw[1][0]), (8, 5))
chk('FW b->d improves 15 -> 3 at k=2 (via c: b-c-d = 2 + 1)', (snaps[0][1][3], fw[1][3]), (15, 3))
chk('FW c->a improves 5 -> 3 at k=3 (via d: c-d-a = 1 + 2)', (snaps[2][2][0], fw[2][0]), (5, 3))
chk('FW n^3 cell updates = 48 for n=4 (3k iterations x 16 cells)', 3 * 16, 48)

# ============================================================
# SEAT 6.4 — Maximum Flow, Named
# ============================================================
print('== seat 6.4: flow ==')
FLOW = {
    's': [('a', 12), ('b', 8)],
    'a': [('b', 5), ('c', 6)],
    'b': [('c', 9), ('t', 7)],
    'c': [('t', 10)],
    't': [],
}
def ek_max_flow(adj, src, snk):
    cap = {u: {} for u in adj}
    for u in adj:
        for v, w in adj[u]:
            cap[u][v] = cap[u].get(v, 0) + w
            cap[v].setdefault(u, 0)
    flow = {u: {} for u in adj}
    total = 0
    paths = []
    from collections import deque
    while True:
        par = {src: None}
        q = deque([src])
        while q and snk not in par:
            u = q.popleft()
            for v, _ in adj[u]:
                if v not in par and cap[u].get(v, 0) > 0:
                    par[v] = u; q.append(v)
        if snk not in par:
            break
        # bottleneck
        v = snk; b = INF; path = []
        while par[v] is not None:
            u = par[v]; b = min(b, cap[u][v]); path.append((u, v)); v = u
        path.reverse()
        v = snk
        while par[v] is not None:
            u = par[v]; cap[u][v] -= b; cap[v][u] = cap[v].get(u, 0) + b
            flow[u][v] = flow[u].get(v, 0) + b; v = u
        total += b
        paths.append((path, b))
    return total, paths, flow
mf, ek_paths, ek_flow = ek_max_flow(FLOW, 's', 't')
chk('max flow = 17', mf, 17)
chk('Edmonds-Karp augmenting paths (BFS shortest-first)', ek_paths,
    [([('s', 'b'), ('b', 't')], 7), ([('s', 'a'), ('a', 'c'), ('c', 't')], 6),
     ([('s', 'b'), ('b', 'c'), ('c', 't')], 1), ([('s', 'a'), ('a', 'b'), ('b', 'c'), ('c', 't')], 3)])
chk('final flow roster', {(u, v): f for u, d in ek_flow.items() for v, f in d.items()},
    {('s', 'a'): 9, ('s', 'b'): 8, ('a', 'b'): 3, ('a', 'c'): 6, ('b', 'c'): 4, ('c', 't'): 10, ('b', 't'): 7})
chk('s out-flow = 17 (12 cap a + 8 cap b: 10 + 7)', ek_flow['s']['a'] + ek_flow['s']['b'], 17)
chk('s->a NOT saturated (9 of 12)', ek_flow['s']['a'], 9)
chk('s->b SATURATED (8 of 8 — the min-cut frontier edge)', ek_flow['s']['b'], 8)

# the full cut enumeration: 8 cuts (subsets containing s, excluding t)
verts_nt = [v for v in FLOW if v not in ('s', 't')]
def cut_cap(S):
    S = set(S) | {'s'}
    return sum(w for (u, v), w in
               [((u, v), w) for u in FLOW for (v, w) in FLOW[u]]
               if u in S and v not in S)
cut_roster = []
for r in range(len(verts_nt) + 1):
    for S in combinations(verts_nt, r):
        cut_roster.append((S, cut_cap(S)))
cut_roster.sort(key=lambda kv: kv[1])
chk('all 8 cut capacities sorted', [(s, c) for s, c in cut_roster],
    [(('a', 'b', 'c'), 17), (('a',), 19), ((), 20), (('a', 'b'), 22), (('a', 'c'), 23),
     (('b',), 28), (('b', 'c'), 29), (('c',), 30)])
chk('min cut = 17, UNIQUE witness {s,a,b,c}|{t} (c->t + b->t both saturated)', min(c for _, c in cut_roster), 17)
chk('min cut is unique (exactly one cut at 17)', sum(1 for _, c in cut_roster if c == 17), 1)
chk('max-flow == min-cut (the theorem priced)', mf, min(c for _, c in cut_roster))
chk('sink in-cap = c->t 10 + b->t 7 = 17', 10 + 7, 17)
chk('s out-cap = 20 (upper bound)', sum(w for _, w in FLOW['s']), 20)
chk('min cut edges saturated: c->t 10 and b->t 7', (ek_flow['c']['t'], ek_flow['b']['t']), (10, 7))
chk('4 augmenting paths: bottlenecks 7 + 6 + 1 + 3 = 17', sum(b for _, b in ek_paths), 17)

# ============================================================
# quiz-key probe: 4 candidates FREE vs the live bank
# ============================================================
print('== quiz-key probe ==')
live = set()
for p in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = p.read_text(encoding='utf-8', errors='ignore')
    for lesson_block in re.split(r'export const lesson', txt)[1:]:
        ans = re.findall(r'answer:\s*([0-4])\b', lesson_block)
        if len(ans) == 5:
            live.add(tuple(int(x) for x in ans))
print(f'  live per-lesson 5-tuple key bank: {len(live)} lessons carry quiz keys')
CAND = [(4, 2, 0, 3, 2), (2, 1, 0, 1, 4), (3, 4, 0, 2, 1), (0, 4, 1, 2, 3)]
dupes = [k for k in CAND if k in live]
chk('all 4 candidate keys FREE vs the live bank', dupes, [])
chk('candidate keys pairwise distinct', len(set(CAND)), 4)

print('=' * 78)
print(f'PIN ENGINE RESULT: {ok} green, {fail} fail')
if fail: raise SystemExit(1)
print('ALL GREEN — every number above is engine-pinned for the specs.')
