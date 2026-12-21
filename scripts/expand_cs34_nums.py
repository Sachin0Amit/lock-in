#!/usr/bin/env python3
"""expand_cs34_nums.py — engine checks for the CS RUN 69 word-floor expansion
(seats 3.3/3.4). Every number to be quoted in the new prose is computed here
and printed; nothing goes in by hand."""
import math, itertools

REG = [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]

print('== maximum subarray: brute census ==')
best = max(((sum(REG[i:j]), i, j) for i in range(len(REG)) for j in range(i+1, len(REG)+1)))
print('best window 1-indexed days', best[1]+1, 'to', best[2], 'sum', best[0])
print('windows bill: n(n+1)/2 =', len(REG)*(len(REG)+1)//2)

print('== crossing census at the split mid = 8 (days 1-8 | 9-16) ==')
L, R = REG[:8], REG[8:]
print('left half', L, 'right half', R)
# best suffix of left (must end at day 8)
suf, bs = 0, (-10**9, None, None)
for i in range(7, -1, -1):
    suf += L[i]
    if suf > bs[0]: bs = (suf, i+1, 8)
print('best left suffix: sum', bs[0], 'days', bs[1], '-', bs[2], '(', L[bs[1]-1:], ')')
# best prefix of right (must start at day 9)
pre, bp = 0, (-10**9, None, None)
for j, v in enumerate(R):
    pre += v
    if pre > bp[0]: bp = (pre, 1, j+1)
print('best right prefix: sum', bp[0], 'days', bp[1]+8, '-', bp[2]+8, '(', R[:bp[2]], ')')
print('best crossing: sum', bs[0]+bp[0], 'days', bs[1], '-', bp[2]+8)
# brute crossing max for cross-check
bc = max((sum(REG[i:j]), i+1, j) for i in range(0, 8) for j in range(8, 16))
print('brute crossing check: sum', bc[0], 'days', bc[1], '-', bc[2])

print('== Strassen ledger on A=[[3,1],[2,4]] B=[[5,2],[1,6]] ==')
A11, A12, A21, A22 = 3, 1, 2, 4
B11, B12, B21, B22 = 5, 2, 1, 6
M = {
 'M1': (A11+A22)*(B11+B22),
 'M2': (A21+A22)*B11,
 'M3': A11*(B12-B22),
 'M4': A22*(B21-B11),
 'M5': (A11+A12)*B22,
 'M6': (A21-A11)*(B11+B12),
 'M7': (A12-A22)*(B21+B22),
}
print(M)
C = {
 'C11': M['M1']+M['M4']-M['M5']+M['M7'],
 'C12': M['M3']+M['M5'],
 'C21': M['M2']+M['M4'],
 'C22': M['M1']-M['M2']+M['M3']+M['M6'],
}
print(C, 'classical: 16/12/14/28')
adds_defs = 2+1+1+1+1+2+2
adds_rec = 3+1+1+3
print('add ops in the seven product definitions:', adds_defs)
print('add ops in the four recombinations:', adds_rec)
print('total adds/subs:', adds_defs+adds_rec)

print('== closest pair: ranked distance census on the 8 points ==')
PTS = [(0,12),(2,3),(3,4),(6,11),(8,0),(11,10),(13,13),(16,4)]
d = []
for (p, q) in itertools.combinations(range(len(PTS)), 2):
    dist = math.dist(PTS[p], PTS[q])
    d.append((dist, p, q))
d.sort()
for k, (dist, p, q) in enumerate(d[:8], 1):
    print(f'rank {k}: {math.sqrt(round(dist*dist,6)):.6f} = sqrt({round(dist*dist,6)})  {PTS[p]}-{PTS[q]}')
print('total pairs:', len(d))
# halves
LEFT, RIGHT = PTS[:4], PTS[4:]
bl = min((math.dist(a,b), a, b) for a, b in itertools.combinations(LEFT, 2))
br = min((math.dist(a,b), a, b) for a, b in itertools.combinations(RIGHT, 2))
print('left half closest:', bl)
print('right half closest:', br)
delta = min(bl[0], br[0])
print('delta =', delta, 'sqrt2 =', math.sqrt(2))
strip = [p for p in PTS if abs(p[0]-7) < delta]
print('strip points:', strip)
print('strip pairs and dy:')
for a, b in itertools.combinations(strip, 2):
    print('  ', a, b, 'dy =', abs(a[1]-b[1]), '>= delta' if abs(a[1]-b[1]) >= delta else '< delta')
cross = [(math.dist(PTS[p], PTS[q]), PTS[p], PTS[q]) for p in range(4) for q in range(4, 8)]
bestc = min(cross)
print('best crossing pair:', bestc)
print('== lg 7, margin ==')
print('lg 7 =', math.log2(7))
print('7^10 =', 7**10, '8^10 =', 8**10, 'ratio =', 8**10/7**10)
