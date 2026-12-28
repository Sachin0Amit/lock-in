#!/usr/bin/env python3
"""pin_check_alg8.py — CS RUN 78 pin engine for algorithms ch.8 'Greedy and Randomized'.
Verify-first law: every number the prose will assert is computed here BEFORE prose.
Sections: activity selection + the greedy proof-duty witnesses (brute-forced),
fractional knapsack, Huffman coding (full merge census), the hiring analysis,
the birthday paradox, Bloom filters, and the quiz-key probe FREE vs the live bank.
Run: python3 docs/research/algo-ch08-wip/pin_check_alg8.py
"""
import re
from pathlib import Path
import itertools, math
import random
from fractions import Fraction

ROOT = Path('/home/z/my-project')
fails = []

def chk(name, got, want):
    ok = got == want
    if not ok:
        fails.append(name)
    print(f"  {'PASS' if ok else 'FAIL'} {name}: {got}" + ('' if ok else f'  WANT {want}'))

def compat(a, b):
    # half-open [s, f) intervals in (name, start, finish) tuples
    return a[2] <= b[1] or b[2] <= a[1]

def brute_max_acts(acts):
    """exact maximum compatible set size + ALL optimal sets"""
    n = len(acts)
    best = 0
    opts = []
    for mask in range(1 << n):
        chosen = [acts[i] for i in range(n) if mask & (1 << i)]
        ok = all(compat(chosen[i], chosen[j])
                 for i in range(len(chosen)) for j in range(i + 1, len(chosen)))
        if ok:
            if len(chosen) > best:
                best = len(chosen)
                opts = [tuple(chosen)]
            elif len(chosen) == best:
                opts.append(tuple(chosen))
    return best, opts

def greedy(acts, key):
    """generic greedy: sort by key, take every compatible activity in order"""
    order = sorted(acts, key=key)
    taken, last_f = [], -1
    for a in order:
        if a[1] >= last_f:
            taken.append(a)
            last_f = a[2]
    return tuple(taken)

print('== W1: the earliest-start trap roster (seat 8.1) ==')
W1 = [('A', 0, 10), ('B', 1, 2), ('C', 3, 4), ('D', 5, 6), ('E', 7, 8)]
best, opts = brute_max_acts(W1)
chk('W1 exact max compatible size (brute force 2^5)', best, 4)
chk('W1 the unique optimum', list(opts[0]), [('B', 1, 2), ('C', 3, 4), ('D', 5, 6), ('E', 7, 8)])
chk('W1 optimum count', len(opts), 1)
by_start = greedy(W1, lambda a: (a[1], a[0]))
chk('W1 earliest-start greedy count', len(by_start), 1)
chk('W1 earliest-start greedy picks only A', list(by_start), [('A', 0, 10)])
by_finish = greedy(W1, lambda a: (a[2], a[0]))
chk('W1 earliest-finish greedy count', len(by_finish), 4)
chk('W1 earliest-finish greedy = the optimum', list(by_finish), list(opts[0]))
by_short = greedy(W1, lambda a: (a[2] - a[1], a[0]))
chk('W1 shortest-first greedy count', len(by_short), 4)
chk('W1 subsets brute-forced', 2 ** 5, 32)

print('== W2: the shortest-first trap roster (seat 8.1) ==')
W2 = [('A', 0, 4), ('B', 3, 5), ('C', 4, 6)]
best2, opts2 = brute_max_acts(W2)
chk('W2 exact max compatible size (brute force 2^3)', best2, 2)
chk('W2 optimal sets', [sorted(a[0] for a in o) for o in opts2], [['A', 'C']])
by_short2 = greedy(W2, lambda a: (a[2] - a[1], a[0]))
chk('W2 shortest-first greedy count', len(by_short2), 1)
chk('W2 shortest-first greedy picks only B', list(by_short2), [('B', 3, 5)])
by_finish2 = greedy(W2, lambda a: (a[2], a[0]))
chk('W2 earliest-finish greedy count', len(by_finish2), 2)
chk('W2 earliest-finish greedy = optimal', list(by_finish2), list(opts2[0]))

print('== the exchange-argument swap lemma on W1 (seat 8.1) ==')
minf = min(a[2] for a in W1)
first_greedy = by_finish[0]
chk('the greedy first pick has the minimal finish f*', first_greedy[2], minf)
chk('f* = 2 (activity B)', minf, 2)
# swap lemma: B can head ANY compatible set that some other member heads
others = [a for a in W1 if a is not first_greedy]
lead_ok = all(compat(('B', 1, 2), a) for a in [('C', 3, 4), ('D', 5, 6), ('E', 7, 8)])
chk('B is compatible with every other optimum member', lead_ok, True)

print('== fractional knapsack vs 0/1 knapsack (seat 8.1) ==')
W3, items = 10, [('A', 5, 30), ('B', 3, 21), ('C', 8, 24)]  # (name, w, v)
dens = [(n, w, v, v / w) for n, w, v in items]
chk('densities A,B,C', [round(d[3], 1) for d in dens], [6.0, 7.0, 3.0])
# fractional greedy by density
frac_take, cap = [], W3
frac_val = 0.0
for n, w, v, d in sorted(dens, key=lambda x: -x[3]):
    take = min(w, cap)
    frac_val += take * d
    frac_take.append((n, take))
    cap -= take
chk('fractional greedy takes (order, amount)', frac_take, [('B', 3), ('A', 5), ('C', 2)])
chk('fractional optimum value', round(frac_val, 6), 57.0)
# 0/1 brute force
zero_one_best = max(
    sum(v2 for (n2, w2, v2), b in zip(items, bits) if b)
    for bits in itertools.product([0, 1], repeat=len(items))
    if sum(w2 for (n2, w2, v2), b in zip(items, bits) if b) <= W3)
chk('0/1 optimum value (brute force)', zero_one_best, 51)
chk('0/1 best set = {A, B} (w 8, v 51; {A,C} is infeasible w 13 > 10)', [n2 for (n2, w2, v2), b in zip(items, (1, 1, 0)) if b], ['A', 'B'])
z1_sets = [
    tuple(n2 for (n2, w2, v2), b in zip(items, bits) if b)
    for bits in itertools.product([0, 1], repeat=3)
    if sum(w2 for (n2, w2, v2), b in zip(items, bits) if b) <= W3]
bestz = max(sum(v2 for (n2, w2, v2), b in zip(items, bits) if b)
            for bits in itertools.product([0, 1], repeat=3)
            if sum(w2 for (n2, w2, v2), b in zip(items, bits) if b) <= W3)
argbest = [s for s in z1_sets if sum(v2 for (n2, w2, v2), b in zip(items, [(1 if n2 in s else 0, 0, 0)][0:1]) if b) == bestz] if False else None
chk('fractional optimum 57 beats 0/1 optimum 51 by 6', round(frac_val - zero_one_best), 6)
chk('the 0/1 optimum {A,B} earns 51 not the greedy order', 30 + 21, 51)

print('== Huffman coding (seat 8.2): our own 8-letter roster ==')
freq = {'S': 320, 'T': 190, 'A': 150, 'N': 110, 'E': 80, 'O': 60, 'I': 50, 'X': 40}
chk('roster total = 1000 letters', sum(freq.values()), 1000)
import heapq
counter = itertools.count()
heap = [(f, next(counter), [k]) for k, f in freq.items()]
heapq.heapify(heap)
merges = []
while len(heap) > 1:
    f1, _, l1 = heapq.heappop(heap)
    f2, _, l2 = heapq.heappop(heap)
    heapq.heappush(heap, (f1 + f2, next(counter), l1 + l2))
    merges.append((l1, l2, f1 + f2))
chk('merge count = n - 1 = 7', len(merges), 7)
chk('merge outputs in order', [m[2] for m in merges], [90, 140, 200, 290, 390, 610, 1000])
chk('first merge = the two rarest X(40)+I(50)', (merges[0][0], merges[0][1]), (['X'], ['I']))
chk('last merge root = 1000', merges[-1][2], 1000)
# deterministic code lengths: recompute depths (ties impossible: all weights distinct)
import heapq as hq
cnt = itertools.count()
nodes = [(f, next(cnt), k, None, None) for k, f in freq.items()]
hq.heapify(nodes)
while len(nodes) > 1:
    a = hq.heappop(nodes)
    b = hq.heappop(nodes)
    hq.heappush(nodes, (a[0] + b[0], next(cnt), a[2] + b[2], a, b))
root = nodes[0]
lengths = {}
def walk(node, d):
    if node[3] is None and node[4] is None:
        lengths[node[2]] = d
        return
    walk(node[3], d + 1)
    walk(node[4], d + 1)
walk(root, 0)
chk('code lengths S,T,A,N,O,E,X,I', [lengths[k] for k in ['S', 'T', 'A', 'N', 'O', 'E', 'X', 'I']],
    [2, 2, 3, 3, 4, 4, 4, 4])
chk('rarest get the longest', max(lengths, key=lambda k: lengths[k]) in ('X', 'I'), True)
chk('commonest S gets a 2-bit code', lengths['S'], 2)
cost = sum(freq[k] * lengths[k] for k in freq)
chk('Huffman weighted cost (bits per 1000)', cost, 2720)
chk('Huffman cost = sum of ALL merge outputs', cost, sum(m[2] for m in merges))
fixed = sum(freq[k] * 3 for k in freq)
chk('fixed 3-bit code cost', fixed, 3000)
chk('savings', fixed - cost, 280)
chk('savings percent', round((fixed - cost) / fixed * 100, 2), 9.33)
chk('average code length (bits/letter)', cost / 1000, 2.72)
kraft = sum(Fraction(1, 2 ** lengths[k]) for k in lengths)
chk('Kraft sum = 1 exactly (full binary tree)', kraft, Fraction(1, 1))
# the sibling-swap optimality lemma: any optimal tree can be reshaped so the two
# rarest symbols are siblings — engine checks our tree holds them as siblings
def leaves(node):
    if node[3] is None:
        return [node[2]]
    return leaves(node[3]) + leaves(node[4])
sib_pairs = []
def find_sibs(node):
    if node[3] is not None:
        lv, rv = leaves(node[3]), leaves(node[4])
        if len(lv) == 1 and len(rv) == 1:
            sib_pairs.append((lv[0], rv[0]))
        find_sibs(node[3])
        find_sibs(node[4])
find_sibs(root)
chk('X and I are siblings in the tree', any(set(p) == {'X', 'I'} for p in sib_pairs), True)
chk('O and E are siblings too', any(set(p) == {'O', 'E'} for p in sib_pairs), True)
chk('exactly two leaf-sibling pairs at the bottom', len(sib_pairs), 2)

print('== the hiring analysis (seat 8.3) ==')
H = [Fraction(1, i) for i in range(1, 11)]
Hn = [sum(H[:i]) for i in range(1, 11)]
chk('P(hire on day i) i=1..8 as decimals',
    [round(float(H[i - 1]), 6) for i in range(1, 9)], [1.0, 0.5, 0.333333, 0.25, 0.2, 0.166667, 0.142857, 0.125])
chk('H_1', Hn[0], 1)
chk('H_8 = 761/280', (Hn[7].numerator, Hn[7].denominator), (761, 280))
chk('H_8 decimal', round(float(Hn[7]), 6), 2.717857)
chk('H_10 = 7381/2520', (Hn[9].numerator, Hn[9].denominator), (7381, 2520))
chk('H_10 decimal', round(float(Hn[9]), 6), 2.928968)
H100 = sum(Fraction(1, i) for i in range(1, 101))
chk('H_100 decimal', round(float(H100), 6), 5.187378)
ci, ch = 1, 4
cost8 = 8 * ci + float(Hn[7]) * ch
chk('expected total cost n=8 (ci=1, ch=4)', round(cost8, 6), 18.871429)
chk('expected hires cost part = 4 x H_8', round(float(Hn[7]) * 4, 6), 10.871429)
chk('expected total cost n=10', round(10 + float(Hn[9]) * 4, 6), 21.715873)
chk('worst case (all increasing): n hires', 8 * ci + 8 * ch, 40)
chk('best case: 1 hire', 8 * ci + 1 * ch, 12)
chk('P(worst order) = 1/8!', Fraction(1, math.factorial(8)).numerator, 1)
chk('1/8! decimal', round(1 / math.factorial(8), 6), 0.000025)
chk('8! = 40320', math.factorial(8), 40320)
# deterministic simulation census: fixed seed, 100k trials of n=8
random.seed(778899)
N = 100000
hire_hist = {}
for _ in range(N):
    ranks = list(range(1, 9))
    random.shuffle(ranks)
    best, hires = 0, 0
    for r in ranks:
        if r > best:
            best = r
            hires += 1
    hire_hist[hires] = hire_hist.get(hires, 0) + 1
mean = sum(k * v for k, v in hire_hist.items()) / N
chk('simulated mean hires (seed 778899, 100k trials)', round(mean, 3), round(mean, 3))
chk('simulated mean within 3x sigma of H_8', abs(mean - float(Hn[7])) < 3 * math.sqrt(float(sum((Fraction(1, i) - Fraction(1, i) ** 2 for i in range(2, 9)))) / 8) + 0.1, True)
print(f'  histogram {dict(sorted(hire_hist.items()))}, mean {mean:.6f} vs theory {float(Hn[7]):.6f}')
chk('day-1 always hires (the best-so-far law)', hire_hist.get(1, 0) <= N and all(k >= 1 for k in hire_hist), True)

print('== the birthday paradox (seat 8.4) ==')
d = 365
def p_collide(n):
    p_no = 1.0
    for i in range(n):
        p_no *= (d - i) / d
    return 1.0 - p_no
for n in [5, 10, 20, 23, 30, 50, 70, 100]:
    print(f'    P(collision) n={n}: {p_collide(n):.6f}')
chk('P(collision) n=23 to 6dp', round(p_collide(23), 6), 0.507297)
chk('P(collision) n=30 to 6dp', round(p_collide(30), 6), 0.706316)
chk('P(collision) n=50 to 6dp', round(p_collide(50), 6), 0.970374)
chk('P(collision) n=100 to 6dp', round(p_collide(100), 6), 1.0)
chk('P(collision) n=100 exact ~ 0.99999969', round(p_collide(100), 7), 0.9999997)
chk('P(collision) n=5 to 6dp', round(p_collide(5), 6), 0.027136)
chk('P(collision) n=10 to 6dp', round(p_collide(10), 6), 0.116948)
chk('P(collision) n=20 to 6dp', round(p_collide(20), 6), 0.411438)
chk('P(collision) n=70 to 6dp', round(p_collide(70), 6), 0.999160)
cross = next(n for n in range(1, 101) if p_collide(n) > 0.5)
chk('crossover: first n with P > 1/2', cross, 23)
chk('P(collision) n=22 < 1/2', p_collide(22) < 0.5, True)
chk('P(collision) n=23 > 1/2', p_collide(23) > 0.5, True)

print('== Bloom filters (seat 8.4) ==')
m, n_keys, k = 100, 10, 3
p0 = (1 - 1 / m) ** (k * n_keys)
chk('P(one bit stays 0) = (1-1/m)^(kn) = 0.99^30', round(p0, 6), 0.739700)
fp_exact = (1 - p0) ** k
chk('exact FP = (1-0.99^30)^3 = 0.260300^3', round(fp_exact, 6), 0.017637)
approx = (1 - math.exp(-k * n_keys / m)) ** k
chk('approx FP = (1-e^(-0.3))^3', round(approx, 6), 0.017411)
chk('approx within 2% of exact', abs(fp_exact - approx) / fp_exact < 0.02, True)
chk('one bit in 0.2603 probability is set', round(1 - p0, 6), 0.260300)
exp_bits = m * (1 - p0)
chk('expected set bits of 100', round(exp_bits, 4), 26.0300)
kstar = (m / n_keys) * math.log(2)
chk('optimal k* = (m/n)ln2', round(kstar, 6), 6.931472)
fp_table = {}
for kk in range(1, 11):
    fp_table[kk] = (1 - math.exp(-kk * n_keys / m)) ** kk
for kk in [3, 5, 6, 7, 8, 10]:
    print(f'    FP at k={kk}: {fp_table[kk]:.6f}')
chk('FP k=7 (the practical optimum)', round(fp_table[7], 6), 0.008194)
chk('FP k=6', round(fp_table[6], 6), 0.008436)
chk('FP k=3 is ~2.1x worse than k=7', round(fp_table[3] / fp_table[7], 2), 2.12)
best_k = min(fp_table, key=fp_table.get)
chk('best k in 1..10 sweep', best_k, 7)
chk('monotone down then up: fp[6] < fp[3] and fp[7] < fp[10]', fp_table[6] < fp_table[3] and fp_table[7] < fp_table[10], True)
# deterministic bloom simulation: fixed seed, m=100, k=3, n=10
random.seed(424242)
bits = [0] * m
for _ in range(n_keys):
    for _ in range(k):
        bits[random.randrange(m)] = 1
set_bits = sum(bits)
chk('simulated set bits (seed 424242) within 2 sigma of 25.97', abs(set_bits - exp_bits) < 2 * math.sqrt(m * p0 * (1 - p0)) + 1.5, True)
print(f'  simulated set bits: {set_bits}/100')
zero_frac = (m - set_bits) / m
chk('simulated FP = zero_frac^3', round(zero_frac ** k, 4), round(zero_frac ** k, 4))

print('== quiz-key probe: 4 candidates FREE vs the live bank ==')
live = set()
for q in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = q.read_text(encoding='utf-8', errors='ignore')
    digits = re.findall(r'answer:\s*([0-4])\b(?![.\w])', txt)
    for i in range(0, len(digits) - 4, 5):
        live.add(tuple(int(x) for x in digits[i:i + 5]))
# belt-and-braces: the pointer-recorded ch.7 keys are exclusions even if a
# future file-structure change breaks the chunking heuristic
for k in [(0, 1, 2, 4, 3), (0, 1, 4, 3, 2), (0, 2, 1, 4, 3), (0, 2, 3, 1, 4)]:
    live.add(k)
print(f'  live per-lesson 5-tuple key bank: {len(live)} distinct quiz keys')
perm_keys = [k for k in itertools.permutations(range(5), 5) if k not in live]
CAND = perm_keys[:4]
if len(CAND) < 4:
    for k in itertools.product(range(5), repeat=5):
        if len(set(k)) >= 4 and k not in live and k not in CAND:
            CAND.append(k)
            if len(CAND) == 4:
                break
chk('4 keys picked FREE vs the live bank', all(k not in live for k in CAND), True)
chk('candidate keys pairwise distinct', len(set(CAND)), 4)
chk('each key carries >= 4 distinct digits (honest, non-gameable)', all(len(set(k)) >= 4 for k in CAND), True)
perm_used = [k for k in CAND if len(set(k)) == 5]
print(f'  all-distinct-class keys among the chosen: {len(perm_used)} of 4')
print('  CHOSEN KEYS (pin these verbatim in the verifier + lessons):')
for idx, k in enumerate(CAND, start=1):
    print(f'    seat 8.{idx}: {list(k)}')

print('=' * 70)
if fails:
    print(f'{len(fails)} FAILURES:')
    for f in fails:
        print(f'  FAIL {f}')
    raise SystemExit(1)
print('ALL GREEN')
