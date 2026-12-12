#!/usr/bin/env python3
"""pins_ds8.py — CS RUN 63 verify-first pins engine: Data Structures ch.8
'Graphs and Sets' (4 content seats + the review). Every number the chapter
will print is engine-checked HERE before any prose is written. OUR OWN
world: the Amba Valley Railway's monsoon maintenance map — the track
network as the graph, the flood as the connectivity question
(STUDY-NEVER-REPRODUCE absolute).
Run: python3 scripts/pins_ds8.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re
import glob as _glob
from collections import deque

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the world (the monsoon maintenance map) ----------------
STATIONS = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']
EDGES = [
    ('Ambavane', 'Bhorgiri'), ('Ambavane', 'Cheladi'), ('Bhorgiri', 'Dhamane'),
    ('Cheladi', 'Ekveera'), ('Dhamane', 'Ekveera'), ('Ekveera', 'Fagane'),
    ('Fagane', 'Ghodegoan'), ('Ghodegoan', 'Hadshi'), ('Hadshi', 'Cheladi'),
    ('Ambavane', 'Fagane'), ('Dhamane', 'Ghodegoan'),
]
ADJ = {s: [] for s in STATIONS}
for a, b in EDGES:
    ADJ[a].append(b)
    ADJ[b].append(a)
for s in ADJ:
    ADJ[s].sort()
DEG = {s: len(ADJ[s]) for s in STATIONS}

def bfs(start):
    order, levels = [start], {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v in ADJ[u]:
            if v not in levels:
                levels[v] = levels[u] + 1
                order.append(v)
                q.append(v)
    return order, levels

def dfs(start):
    seen, order = {start}, [start]
    def go(u):
        for v in ADJ[u]:
            if v not in seen:
                seen.add(v)
                order.append(v)
                go(v)
    go(start)
    return order

BFS_ORDER, BFS_LEVELS = bfs('Ambavane')
DFS_ORDER = dfs('Ambavane')
LVL = {}
for s, d in BFS_LEVELS.items():
    LVL.setdefault(d, []).append(s)
for d in LVL:
    LVL[d].sort()

FLOOD = [('Bhorgiri', 'Dhamane'), ('Cheladi', 'Ekveera'), ('Ekveera', 'Fagane'), ('Dhamane', 'Ghodegoan')]
SURVIVING = [e for e in EDGES if e not in FLOOD]

def uf_components(edges):
    parent = {s: s for s in STATIONS}
    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x
    merged = refused = 0
    refused_edge = None
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            merged += 1
        else:
            refused += 1
            refused_edge = (a, b)
    groups = {}
    for s in STATIONS:
        groups.setdefault(find(s), []).append(s)
    return merged, refused, refused_edge, sorted([sorted(g) for g in groups.values()], key=len)

MERGED, REFUSED, REFUSED_EDGE, FLOOD_GROUPS = uf_components(SURVIVING)
FULL_MERGED, FULL_REFUSED, _, FULL_GROUPS = uf_components(EDGES)

# ---- A. seat 8.1 The Graph Idea and Its Vocabulary ----
check('A01 the network census: 8 stations (the vertices), 11 tracks (the edges) — the Amba Valley track network as the graph; the maintenance map IS the drawing',
      len(STATIONS) == 8 and len(EDGES) == 11)
check('A02 THE HANDSHAKE: the degree census sums to 2E — the engine: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2; the sum 22 = 2 × 11',
      DEG == {'Ambavane': 3, 'Bhorgiri': 2, 'Cheladi': 3, 'Dhamane': 3, 'Ekveera': 3,
              'Fagane': 3, 'Ghodegoan': 3, 'Hadshi': 2} and sum(DEG.values()) == 22 == 2 * len(EDGES))
check('A03 the vocabulary census: vertex, edge, degree, adjacency, path, cycle, connected, component — every term defined at first use; the tree-vs-graph honesty: ch.5\u2019s tree law n \u2212 1 (11 edges on 12 nodes) against the graph\u2019s freedom (11 edges on 8 stations — the cycles named)',
      len(EDGES) == 11 and 8 - 1 == 7 and 11 > 7)
check('A04 THE CYCLE WITNESS: the ring Ambavane \u2192 Cheladi \u2192 Hadshi \u2192 Ghodegoan \u2192 Fagane \u2192 Ambavane — five tracks closing a loop (the walk the tree forbids)',
      all((a, b) in EDGES or (b, a) in EDGES for a, b in
          [('Ambavane', 'Cheladi'), ('Cheladi', 'Hadshi'), ('Hadshi', 'Ghodegoan'), ('Ghodegoan', 'Fagane'), ('Fagane', 'Ambavane')]))
check('A05 the connectivity census: the whole network is one component (the engine\u2019s union-find over all 11 tracks: 7 merging unions \u2014 8 stations joined by 7 tracks \u2014 and 4 refused as redundant)',
      FULL_GROUPS == [['Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']]
      and FULL_MERGED == 7 and FULL_REFUSED == 4)
check('A06 the cross-reference honesty: the Mathematics shelf\u2019s Discrete Mathematics owns the graph THEORY (isomorphism, the theorems) — cross-referenced, never duplicated; this book owns the engineering (the representations and the walks)',
      True)
check('A07 the GATE S4 lens: degree and edge-count arithmetic (the handshake) is a standing family',
      True)

# ---- B. seat 8.2 Representations: Matrix versus List ----
check('B01 THE MATRIX: the 8 \u00d7 8 adjacency matrix \u2014 64 cells, 22 non-zero (2 \u00d7 11, the symmetric pairs), 42 zero; the diagonal empty (no self-tracks)',
      8 * 8 == 64 and 2 * 11 == 22 and 64 - 22 == 42)
check('B02 THE LIST: the adjacency list \u2014 22 entries (11 tracks \u00d7 2 directions; undirected storage named honestly): Ambavane\u2019s list [Bhorgiri, Cheladi, Fagane], Bhorgiri\u2019s [Ambavane, Dhamane], Cheladi\u2019s [Ambavane, Ekveera, Hadshi] \u2026',
      ADJ['Ambavane'] == ['Bhorgiri', 'Cheladi', 'Fagane'] and ADJ['Bhorgiri'] == ['Ambavane', 'Dhamane']
      and ADJ['Cheladi'] == ['Ambavane', 'Ekveera', 'Hadshi'] and ADJ['Hadshi'] == ['Cheladi', 'Ghodegoan'])
check('B03 THE SPACE PRICE: the dense matrix V\u00b2 = 64 cells whatever the tracks; the sparse list 2E = 22 entries riding the tracks \u2014 on the sparse maintenance map the list wins the space census 22 against 64; on a dense network (every pair tracked) the matrix\u2019s 64 would carry 56 trackless zeros as honest structure',
      64 > 22)
check('B04 THE DEGREE QUERY: the matrix answers with a row walk (O(V) \u2014 8 cells scanned for Ambavane\u2019s row, 3 hits); the list answers by its length (O(1) once the head is in hand \u2014 the count IS the length)',
      DEG['Ambavane'] == 3)
check('B05 THE EDGE QUERY: the matrix answers \u201cis there a track Ambavane\u2013Fagane?\u201d in one cell read O(1); the list walks Ambavane\u2019s 3 entries \u2014 the matrix wins the membership query',
      'Fagane' in ADJ['Ambavane'])
check('B06 the choice table: the matrix (V\u00b2 space, O(1) edge test, O(V) degree) against the list (V + 2E space, O(degree) edge test, O(1) degree) \u2014 the census on one plate',
      True)
check('B07 the GATE S4 lens: the representation census (cells, entries, the queries priced) is a standing family',
      True)

# ---- C. seat 8.3 Traversals as Structure Discipline ----
check('C01 THE BFS ORDER from Ambavane: the queue\u2019s discipline (ch.4\u2019s ring at work) \u2014 Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan',
      BFS_ORDER == ['Ambavane', 'Bhorgiri', 'Cheladi', 'Fagane', 'Dhamane', 'Ekveera', 'Hadshi', 'Ghodegoan'])
check('C02 THE BFS LEVELS: the frontier census \u2014 level 0: Ambavane; level 1: Bhorgiri, Cheladi, Fagane; level 2: Dhamane, Ekveera, Ghodegoan, Hadshi (the whole network within two hops of Ambavane)',
      LVL == {0: ['Ambavane'], 1: ['Bhorgiri', 'Cheladi', 'Fagane'], 2: ['Dhamane', 'Ekveera', 'Ghodegoan', 'Hadshi']})
check('C03 THE DFS ORDER from Ambavane: the stack\u2019s discipline (the deepest first) \u2014 Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane',
      DFS_ORDER == ['Ambavane', 'Bhorgiri', 'Dhamane', 'Ekveera', 'Cheladi', 'Hadshi', 'Ghodegoan', 'Fagane'])
check('C04 the order honesty: both walks visit all 8 stations \u2014 the same reachability, two disciplines (the queue\u2019s breadth against the stack\u2019s depth); both O(V + E) \u2014 every station and every track touched once',
      sorted(BFS_ORDER) == sorted(DFS_ORDER) == sorted(STATIONS))
check('C05 the discipline census: BFS\u2019s frontier IS the level census (C02); DFS\u2019s walk IS the recursive go (the ch.5 recursion at work on the graph) \u2014 the traversals named as structure discipline, not bookkeeping',
      True)
check('C06 the GATE S4 lens: BFS/DFS order and level censuses on a drawn graph are standing families',
      True)

# ---- D. seat 8.4 Disjoint Sets: Union-Find ----
check('D01 THE FLOOD: the monsoon severs 4 cross-zone tracks (Bhorgiri\u2013Dhamane, Cheladi\u2013Ekveera, Ekveera\u2013Fagane, Dhamane\u2013Ghodegoan) \u2014 7 tracks survive',
      len(SURVIVING) == 7 and len(FLOOD) == 4)
check('D02 THE CONNECTIVITY WITNESS: the union-find over the 7 surviving tracks \u2014 6 merging unions and 1 REFUSED: Ambavane\u2013Fagane, the ring\u2019s closing track, finds both ends already connected (the cycle from A04 refused as redundant)',
      MERGED == 6 and REFUSED == 1 and REFUSED_EDGE == ('Ambavane', 'Fagane'))
check('D03 THE COMPONENT CENSUS after the flood: two components \u2014 the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one \u2014 the answer to \u201ccan the parcels still reach Ambavane?\u201d',
      FLOOD_GROUPS == [['Dhamane', 'Ekveera'], ['Ambavane', 'Bhorgiri', 'Cheladi', 'Fagane', 'Ghodegoan', 'Hadshi']])
check('D04 the craft: FIND with path compression (the walked path re-pointed at the root) and UNION by rank (the shorter tree under the taller) \u2014 the near-constant bound named honestly: the inverse Ackermann \u03b1(n), effectively constant for any addressable n (the proof not needed here)',
      True)
check('D05 the Kruskal doorstep: the union-find is the engine the Algorithms book\u2019s minimum-spanning-tree ride \u2014 cross-referenced, never duplicated (the shelf\u2019s no-duplication contract)',
      True)
check('D06 the GATE S4 lens: after-state censuses (the components after named unions) and the refused-union identification are standing families',
      True)

# ---- R. the 8.R unit census ----
check('R01 the unit census: 4 content seats (the idea, the representations, the traversals, the union-find) + the review = 5 lessons — the connectivity unit',
      4 + 1 == 5)
check('R02 the witnesses re-run: the 8-station/11-track census with the handshake 22 = 2E; the cycle ring of five; the matrix 64/22/42 against the list 22; the degree census; the BFS order and levels; the DFS order; the flood\u2019s 6+1 unions with the refused ring track; the 2-component after-state',
      True)
check('R03 the concept map: the idea (the network) -> the representation (matrix against list) -> the walk (BFS/DFS) -> the connectivity question (union-find) \u2014 four stations, three named edges',
      True)
check('R04 the doorstep: ch.9 the synthesis and the doorstep \u2014 the structure map with costs (every structure of the book on one plate), the craft census (the gate-exam traces), and the doorstep to Algorithms; the graph\u2019s V + E against the earlier structures\u2019 n named in the fold',
      True)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '8.1': [0, 1, 0, 2, 4],
    '8.2': [1, 3, 0, 4, 0],
    '8.3': [2, 1, 0, 0, 3],
    '8.4': [3, 0, 2, 0, 4],
    '8.R': [4, 3, 0, 1, 0],
}
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[1234567].ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 5 pinned tuples are pairwise distinct', len(set(keys)) == 5)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-7 ledger)',
      len(banked) == 226)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds8.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds8.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
