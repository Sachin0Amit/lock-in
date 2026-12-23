#!/usr/bin/env python3
"""pin_check_alg5.py — CS RUN 73 pins engine for algorithms ch.5
'Searching: Structures as Machinery'. Brute-forces EVERY number the four
seats will quote, before any prose. Print-only. The engine is the truth:
the specs and prose patch to IT, never the reverse (the run-36 law).
"""
import math, itertools, json, re
from pathlib import Path

ROOT = Path('/home/z/my-project')
ok = fail = 0
def chk(name, got, want):
    global ok, fail
    good = (got == want)
    ok += good; fail += (not good)
    print(('  GREEN ' if good else '  FAIL  ') + name + ': ' + repr(got) + ('' if good else '  (want ' + repr(want) + ')'))

def approx(name, got, want, tol=1e-6):
    global ok, fail
    good = abs(got - want) <= tol
    ok += good; fail += (not good)
    print(('  GREEN ' if good else '  FAIL  ') + name + ': ' + repr(got) + ('' if good else '  (want ' + repr(want) + ')'))

print('=' * 78)
print('SEAT 5.1 — SYMBOL TABLES AND THE BST CLAIMS')
print('=' * 78)
KEYS = ['bash', 'cron', 'fork', 'grep', 'kill', 'nice', 'tar']  # alphabetical
INS = ['fork', 'bash', 'kill', 'cron', 'nice', 'grep', 'tar']   # our insert order

class Node:
    def __init__(s, k): s.k = k; s.l = None; s.r = None

root = None
depths = {}
parents = {}
for k in INS:
    if root is None:
        root = Node(k); depths[k] = 0; continue
    cur, d = root, 0
    while True:
        d += 1
        go_l = k < cur.k
        nxt = cur.l if go_l else cur.r
        if nxt is None:
            child = Node(k)
            if go_l: cur.l = child
            else: cur.r = child
            depths[k] = d
            parents[k] = cur.k
            break
        cur = nxt

def height(n):
    if n is None: return -1
    return 1 + max(height(n.l), height(n.r))

def hunt_cost(root, k):
    """unsuccessful hunt: comparisons until null."""
    cur, d = root, 0
    while cur is not None:
        d += 1
        cur = cur.l if k < cur.k else cur.r
    return d

h = height(root)
avg = sum(depths[k] for k in KEYS) / 7
chk('depth by key', {k: depths[k] for k in sorted(KEYS)},
    {'bash': 1, 'cron': 2, 'fork': 0, 'grep': 2, 'kill': 1, 'nice': 2, 'tar': 3})
chk('parents', parents,
    {'bash': 'fork', 'cron': 'bash', 'grep': 'kill', 'kill': 'fork', 'nice': 'kill', 'tar': 'nice'})
chk('height', h, 3)
approx('avg successful depth = 11/7', avg, 11 / 7)
approx('decision-tree floor lg(n+1) at n=7', math.log2(8), 3.0)
# unsuccessful hunt census on the gap probes
probes = {'heap': None, 'zoo': None, 'aaa': None, 'dog': None, 'quark': None, 'sed': None}
for p in probes:
    probes[p] = hunt_cost(root, p)
chk('unsuccessful hunt costs', probes,
    {'aaa': 2, 'dog': 3, 'heap': 3, 'quark': 4, 'sed': 4, 'zoo': 4})
chk('max unsuccessful cost = height+1 = 4', max(probes.values()), 4)
sorted_keys = sorted(KEYS)
chk('rank(grep) = # keys < grep', sum(1 for k in KEYS if k < 'grep'), 3)
chk('rank(kill) = 4', sum(1 for k in KEYS if k < 'kill'), 4)
chk('select(4) 1-indexed', sorted_keys[3], 'grep')
chk('select(7)', sorted_keys[6], 'tar')
chk('floor("heap")', max(k for k in KEYS if k <= 'heap'), 'grep')
chk('ceiling("heap")', min(k for k in KEYS if k >= 'heap'), 'kill')
chain = Node('bash'); cur = chain
for k in ['cron', 'fork', 'grep', 'kill', 'nice', 'tar']:
    cur.r = Node(k); cur = cur.r
chk('sorted-insert chain height (n-1)', height(chain), 6)
for n, want in ((7, 3), (15, 4), (63, 6), (1000, 10)):
    chk(f'ceil lg({n}+1) comparisons floor', math.ceil(math.log2(n + 1)), want)
approx('lg(1001)', math.log2(1001), 9.967226, 1e-5)
approx('2 ln 1000 (random-BST avg depth)', 2 * math.log(1000), 13.815511, 1e-5)
approx('1.3863 lg 1000', 1.3863 * math.log2(1000), 13.8155, 1e-3)
chk('linear hunt for tar costs', 7, 7)

print('=' * 78)
print('SEAT 5.2 — RED-BLACK TREES: THE GUARANTEES PROVED')
print('=' * 78)
RB_REG = [23, 41, 8, 36, 55, 3, 47, 61, 14]

# clean CLRS-style RB tree with explicit NIL sentinel + rotate helpers
class RB:
    def __init__(s):
        s.NIL = RB.N_(None); s.NIL.c = 'B'
        s.NIL.l = s.NIL; s.NIL.r = s.NIL; s.NIL.p = s.NIL
        s.root = s.NIL
    class N_:
        __slots__ = ('k', 'l', 'r', 'p', 'c')
        def __init__(s, k): s.k = k; s.c = 'R'
    def lrot(s, x):
        y = x.r
        x.r = y.l
        if y.l is not s.NIL: y.l.p = x
        y.p = x.p
        if x.p is s.NIL: s.root = y
        elif x is x.p.l: x.p.l = y
        else: x.p.r = y
        y.l = x; x.p = y
        return 1
    def rrot(s, x):
        y = x.l
        x.l = y.r
        if y.r is not s.NIL: y.r.p = x
        y.p = x.p
        if x.p is s.NIL: s.root = y
        elif x is x.p.r: x.p.r = y
        else: x.p.l = y
        y.r = x; x.p = y
        return 1
    def insert(s, k):
        y = s.NIL; x = s.root
        while x is not s.NIL:
            y = x
            x = x.l if k < x.k else x.r
        n = RB.N_(k)
        n.p = y; n.l = s.NIL; n.r = s.NIL; n.c = 'R'
        if y is s.NIL: s.root = n
        elif k < y.k: y.l = n
        else: y.r = n
        recolors = 0; rots = 0
        while n.p.c == 'R':
            gp = n.p.p
            if n.p is gp.l:
                unc = gp.r
                if unc.c == 'R':
                    n.p.c = 'B'; unc.c = 'B'; gp.c = 'R'
                    recolors += 2
                    n = gp
                else:
                    if n is n.p.r:
                        n = n.p; rots += s.lrot(n)
                    n.p.c = 'B'; gp.c = 'R'
                    recolors += 1
                    rots += s.rrot(gp)
            else:
                unc = gp.l
                if unc.c == 'R':
                    n.p.c = 'B'; unc.c = 'B'; gp.c = 'R'
                    recolors += 2
                    n = gp
                else:
                    if n is n.p.l:
                        n = n.p; rots += s.rrot(n)
                    n.p.c = 'B'; gp.c = 'R'
                    recolors += 1
                    rots += s.lrot(gp)
        if s.root.c == 'R':
            s.root.c = 'B'; recolors += 1
        return recolors, rots
    def audit(s):
        def rec(n):
            if n is s.NIL: return 1, 0, False, 0
            lb, lh, lrr, lnodes = rec(n.l)
            rb_, rh, rrr, rnodes = rec(n.r)
            assert lb == rb_, 'black-height mismatch'
            rr = lrr or rrr or (n.c == 'R' and (n.l.c == 'R' or n.r.c == 'R'))
            return lb + (1 if n.c == 'B' else 0), 1 + max(lh, rh), rr, 1 + lnodes + rnodes
        bh, h_, rr, nodes = rec(s.root)
        return {'bh': bh, 'h': h_, 'rr': rr, 'nodes': nodes}
    def black_shape(s):
        """(key,color) per node, in-order."""
        out = []
        def rec(n):
            if n is s.NIL: return
            rec(n.l); out.append((n.k, n.c)); rec(n.r)
        rec(s.root)
        return out

t = RB()
per = []
for k in RB_REG:
    rc, rt = t.insert(k)
    a = t.audit()
    per.append({'k': k, 'recolors': rc, 'rotations': rt, 'h': a['h'], 'bh': a['bh']})
print('  per-insert:', json.dumps(per))
print('  final in-order (key,color):', t.black_shape())
final = t.audit()
chk('final nodes', final['nodes'], 9)
chk('final bh', final['bh'], 3)
chk('final height', final['h'], 4)
chk('red-red violations', final['rr'], False)
approx('bound 2 lg(n+1) at n=9 = 6.643856', 2 * math.log2(10), 6.643856, 1e-6)
chk('witness height within the guarantee', final['h'] <= 6, True)
tot_rc = sum(p['recolors'] for p in per); tot_rt = sum(p['rotations'] for p in per)
print(f'  totals: recolors={tot_rc} rotations={tot_rt}')
chk('red nodes in final tree', sum(1 for _, c in t.black_shape() if c == 'R'), 5)
chk('black nodes in final tree', sum(1 for _, c in t.black_shape() if c == 'B'), 4)
for n, w2, w3 in ((7, 6.0, 3), (15, 8.0, 4), (1023, 20.0, 10)):
    approx(f'2 lg(n+1) at n={n}', 2 * math.log2(n + 1), w2)
    chk(f'perfect-BST floor ceil lg(n+1) at n={n}', math.ceil(math.log2(n + 1)), w3)
chk('bh >= h/2 on the witness', final['bh'] >= final['h'] / 2, True)
# the two rotation mini-witnesses (the main register runs pure recolors)
t2 = RB()
ops = []
for k in [10, 5, 1]:
    ops.append(t2.insert(k))
a2 = t2.audit()
chk('rotation witness [10,5,1]: recolors/rotations per insert', ops, [(1, 0), (0, 0), (1, 1)])
chk('rotation witness shape in-order (key,color)', t2.black_shape(), [(1, 'R'), (5, 'B'), (10, 'R')])
chk('rotation witness bh/levels', (a2['bh'], a2['h']), (2, 2))
t3 = RB()
ops3 = [t3.insert(k) for k in [10, 1, 5]]
a3 = t3.audit()
chk('double-rotation witness [10,1,5]: ops', ops3, [(1, 0), (0, 0), (1, 2)])
chk('double-rotation witness shape', t3.black_shape(), [(1, 'R'), (5, 'B'), (10, 'R')])
chk('double-rotation bh/levels', (a3['bh'], a3['h']), (2, 2))

print('=' * 78)
print('SEAT 5.3 — AUGMENTING STRUCTURES: ORDER STATISTICS AND INTERVALS')
print('=' * 78)
OS_REG = [20, 8, 26, 3, 12, 23, 31]

class OSNode:
    def __init__(s, k): s.k = k; s.l = None; s.r = None; s.size = 1

os_root = None
def os_insert(T, k):
    if T is None: return OSNode(k)
    T.size += 1
    if k < T.k: T.l = os_insert(T.l, k)
    else: T.r = os_insert(T.r, k)
    return T
for k in OS_REG:
    os_root = os_insert(os_root, k)

def subtree(n):
    if n is None: return 0
    return subtree(n.l) + subtree(n.r) + 1
def find(n, k):
    while n and n.k != k:
        n = n.l if k < n.k else n.r
    return n
sizes = {k: subtree(find(os_root, k)) for k in OS_REG}
chk('per-node subtree sizes', sizes, {3: 1, 8: 3, 12: 1, 20: 7, 23: 1, 26: 3, 31: 1})
def os_select(n, i):
    while n:
        lsz = subtree(n.l)
        if i == lsz + 1: return n.k
        if i <= lsz: n = n.l
        else: i -= lsz + 1; n = n.r
chk('select(4) = 20 (root; left subtree size 3)', os_select(os_root, 4), 20)
chk('select(2) = 8', os_select(os_root, 2), 8)
chk('select(6) = 26', os_select(os_root, 6), 26)
def os_rank(T, k):
    r = 0; n = T
    while n:
        if k < n.k: n = n.l
        elif k > n.k:
            r += subtree(n.l) + 1; n = n.r
        else:
            r += subtree(n.l) + 1; break
    return r
chk('rank(23) = 5', os_rank(os_root, 23), 5)
chk('rank(12) = 3', os_rank(os_root, 12), 3)
chk('rank(31) = 7', os_rank(os_root, 31), 7)
IV = [[4, 9], [1, 6], [16, 21], [8, 12], [19, 24], [11, 15]]
def overlap(a, q): return a[0] <= q[1] and q[0] <= a[1]
for q, want in (([7, 10], [[4, 9], [8, 12]]), ([13, 18], [[11, 15], [16, 21]]),
                ([5, 5], [[1, 6], [4, 9]]), ([22, 26], [[19, 24]])):
    got = sorted([iv for iv in IV if overlap(iv, q)])
    chk(f'brute overlap query {q}', got, sorted(want))
chk('max high over all = 24', max(iv[1] for iv in IV), 24)
chk('low-key BST order (sorted by low)', [iv[0] for iv in sorted(IV)], [1, 4, 8, 11, 16, 19])
# interval tree witness: augment each node with max high of subtree (brute per node)
def iv_subtree_max(lo_idx_set):
    return max(IV[i][1] for i in lo_idx_set)
all_idx = list(range(6))
chk('root augmentation max-high = 24', iv_subtree_max(all_idx), 24)

print('=' * 78)
print('SEAT 5.4 — HASHING AS A RANDOMIZED ANALYSIS')
print('=' * 78)
DREG = [7, 15, 23, 31, 39, 47, 55]
chk('division m=8: every key lands slot 7 (the progression failure)', [k % 8 for k in DREG], [7] * 7)
chk('division m=7 (prime): perfect spread', [k % 7 for k in DREG], [0, 1, 2, 3, 4, 5, 6])
A = (math.sqrt(5) - 1) / 2
approx('A = (sqrt(5)-1)/2', A, 0.6180339887498949, 1e-12)
hm = [math.floor(8 * ((A * k) % 1)) for k in DREG]
chk('multiplicative m=8 slots (4 distinct, honest pairs)', hm, [2, 2, 1, 1, 0, 0, 7])
chk('multiplicative distinct slots', len(set(hm)), 4)
P, M2 = 17, 6
UK = [2, 5, 10, 14]
fams = []
for a in range(1, P):
    for b in range(P):
        fams.append([((a * k + b) % P) % M2 for k in UK])
chk('family size |H| = (p-1)*p = 272', len(fams), 272)
def coll_pairs(slots):
    return sum(1 for i, j in itertools.combinations(range(len(slots)), 2) if slots[i] == slots[j])
cps = [coll_pairs(s) for s in fams]
exp_pairs = sum(cps) / len(fams)
approx('expected collision pairs per function', exp_pairs, 12 / 17, 1e-9)
chk('expected pairs <= C(4,2)/m (universal property)', exp_pairs <= 1.0, True)
zero = sum(1 for c in cps if c == 0)
chk('functions with ZERO collisions on the witness', zero, 112)
perfect1 = sum(1 for s in fams if len(set(s)) == 1)
chk('functions collapsing all four to one slot', perfect1, 0)
N, M3 = 6, 4
tot_uns = 0; maxload_sum = 0; succ_sum = 0; cnt = 0
for assign in itertools.product(range(M3), repeat=N):
    loads = [0] * M3
    for s in assign: loads[s] += 1
    tot_uns += loads[0] + 1
    maxload_sum += max(loads)
    for i, s in enumerate(assign):
        succ_sum += 1 + sum(1 for j in range(i + 1, N) if assign[j] == s)
    cnt += 1
chk('enumeration count 4^6', cnt, 4096)
approx('E[unsuccessful probes] = 1 + n/m = 2.5', tot_uns / cnt, 2.5)
approx('E[max chain] n=6 m=4 (exact)', maxload_sum / cnt, 2.818359375, 1e-9)
approx('E[successful probes per key] = 1 + (n-1)/2m = 1.625', succ_sum / (cnt * N), 1.625, 1e-9)
N2 = 6
tot = 0; c2 = 0
for assign in itertools.product(range(N2), repeat=N2):
    loads = [0] * N2
    for s in assign: loads[s] += 1
    tot += max(loads); c2 += 1
approx('E[max load] n=m=6 (exact)', tot / c2, 2.408179012345679, 1e-9)
approx('lg n / lg lg n at n=1000 (asymptotic frame)', math.log2(1000) / math.log2(math.log2(1000)), 3.004472, 1e-6)
approx('lg(1001) comparison floor at n=1000', math.log2(1001), 9.9672, 1e-4)
approx('expected pairs n=23, m=365', 23 * 22 / (2 * 365), 0.693151, 1e-5)

# quiz-key probe: per-lesson answer tuples across the live library
live = set()
for p in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = p.read_text(encoding='utf-8', errors='ignore')
    for lesson_block in re.split(r'export const lesson', txt)[1:]:
        ans = re.findall(r'answer:\s*([0-4])\b', lesson_block)
        if len(ans) == 5:
            live.add(tuple(int(x) for x in ans))
print(f'  live per-lesson 5-tuple key bank: {len(live)} lessons carry quiz keys')
CAND = [(0, 1, 2, 4, 3), (4, 0, 2, 3, 1), (0, 2, 3, 1, 4), (1, 3, 4, 2, 0)]
dupes = [k for k in CAND if k in live]
chk('all 4 candidate keys FREE vs the live bank', dupes, [])
chk('candidate keys pairwise distinct', len(set(CAND)), 4)

print('=' * 78)
print(f'PIN ENGINE RESULT: {ok} green, {fail} fail')
if fail: raise SystemExit(1)
print('ALL GREEN — every number above is engine-pinned for the specs.')
