#!/usr/bin/env python3
"""assemble_cs77.py — CS RUN 77: inline the 12 staged seat parts into
src/data/library/books/computer-science/algorithms/ch-07.ts, then swap the
planned ch.7 object in book.ts for the shipped import.
Run: python3 docs/research/algo-ch07-wip/assemble_cs77.py
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch07-wip'
BOOKDIR = ROOT / 'src/data/library/books/computer-science/algorithms'

LESSONS = [
    (1, 'alg-overlapping-subproblems-the-disease', 'Overlapping Subproblems: the Disease',
     ['alg-recurrences-three-methods'],
     ['The naive fib tree: 25 calls for 7 distinct questions — the disease made visible (multiplicity 5, 8, 5, 3, 2, 1, 1)',
      'The call census C(n) = 1 + C(n-1) + C(n-2): 177 at n = 10, 2,692,537 at n = 30, climbing about 1.62× per step',
      'The sticky-note cure: memo calls exactly 2n − 1 (misses n − 1, seeds 2, repeat hits n − 2) — 59 calls at n = 30',
      'The tree folds into a 7-node, 10-arrow DAG — dynamic programming sees the map instead of the tree',
      'fib(2) is invoked 34 times inside fib(10): repeats walk the fibonacci ladder backwards',
      'The two-condition gate: optimal substructure + overlapping subproblems — both green or no table'],
     ['diagnose overlapping subproblems in any recursive formulation and measure the calls-versus-questions gap',
      'walk the naive call census C(n) rung by rung from the recurrence and verify it against the multiplicity ledger',
      'derive the memoized census 2n − 1 as misses plus seeds plus repeat hits and price the discount at any n',
      'redraw a call tree as the honest subproblem DAG and count its boxes and arrows',
      'apply the two-condition gate to sort DP territory from divide-and-conquer territory',
      'memoize safely: exact-state keys, seeds written first, naive-twin verification on small inputs']),
    (2, 'alg-from-recursion-to-tables', 'From Recursion to Tables',
     ['alg-overlapping-subproblems-the-disease'],
     ['The rod-cutter witness: prices 1, 5, 8, 9, 10, 17, 17, 20, 24, 30 — revenues 1, 5, 8, 10, 13, 17, 18, 22, 25, 30',
      'The naive census T(n) = 2ⁿ doubles per inch: 1,024 calls at n = 10 against 55 bottom-up inner loops',
      'The memo-to-table discipline: same answers, one chosen fill order, dependency arrows respected',
      'The split table s = 1, 2, 3, 2, 2, 6, 1, 2, 3, 10 reconstructs n = 9 as pieces 3 + 6 worth 25',
      'The n = 4 snap: two 2-inch pieces pay 10, beating the 9-dollar sticker — the table finds what instinct splits wrong',
      'The per-inch trap priced: for n = 6 the whole 6-inch piece (17/6 ≈ 2.83 per inch) is the best single buy'],
     ['fill the rod-cutting r and s tables bottom-up from the pinned price table and reconstruct optimal splits',
      'price the naive census 2ⁿ against the bottom-up loop census n(n+1)/2 and the memoized Θ(n)',
      'choose a dependency-safe fill order for any one-dimensional DP table and defend it',
      'read the s-table as the which-way companion of the how-much table and walk reconstructions',
      'explain why memoization and tabulation share one recurrence and differ only in bookkeeping',
      'audit a DP table by its corners: seeds honest, dependencies finished, answer cell consistent']),
    (3, 'alg-lcs-matrix-chain-knapsack-census', 'The Canonical Census: LCS, Matrix-Chain, Knapsack',
     ['alg-from-recursion-to-tables'],
     ['LCS witness: riverbed × driver fills 63 cells with 48 comparisons and walks the diagonal r-i-v-e-r to length 5',
      'The two-branch c-rule: diagonal-plus-one on a match, max-of-above-and-left otherwise — a proved sentence per cell',
      'Matrix-chain witness: dimensions (20, 15, 40, 10, 25, 5, 30) — optimum 10,750 scalars via ((A1(A2(A3(A4A5))))A6)',
      'The order spread priced: left-to-right 30,500, worst 79,750, 41 distinct costs — a 7.4× lever closed by 15 cells',
      'Knapsack witness: capacity 11, items A(2,7) B(3,11) C(5,16) D(7,24) E(4,14) — optimum 38 at the exactly-full pack {D,E}',
      'The census table: states first, cells second, neighbours third — Θ(mn), Θ(n³), Θ(nW) as three growth personalities'],
     ['fill an LCS table from the two-branch rule and reconstruct the shared spine by the diagonal walk',
      'fill a matrix-chain triangle band by band, read the optimum from m[1,n] and the order from the s-table',
      'fill a 0/1 knapsack row by row with the take-or-skip rule and trace the chosen set from the take marks',
      'state each canonical recurrence as a proved sentence and identify its dependency direction',
      'compute any census line — cells, comparisons, split trials — from the pinned witnesses',
      'read a filled table as a price list and answer neighbouring questions without refilling']),
    (4, 'alg-recognising-dp-in-the-wild', 'Recognising DP in the Wild',
     ['alg-lcs-matrix-chain-knapsack-census'],
     ['The two-question gate: optimal substructure plus overlapping subproblems — both green or no table',
      'Coin witness: coins {1, 3, 4} fill T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 — greedy takes 3 coins at 6, the table 2 (3+3)',
      'LIS witness: [5, 2, 8, 6, 3, 9] fills L = 1, 1, 2, 2, 2, 3 with witness chain 5→8→9 and honest ties named',
      'The state-space census: 31, 10, 63, 21, 72, 9, 6 cells across the seven witnesses — states × neighbours = work',
      'The three state shapes: index (fib, coin), pair (LCS, pack), interval (chain) — write the state sentence first',
      'The boundaries: strangers vs overlaps splits D&C from DP; proved vs plausible splits greedy from DP; memo changes bookkeeping, never maths'],
     ['run the two-question recognition gate on a new problem and cite the cut-and-paste check for light one',
      'fill a coin-change row for a given coin set and demonstrate a greedy counterexample honestly',
      'fill an LIS ladder with an ends-here state and walk the pointer chain with its ties named',
      'quote the state-space census for the seven witnesses and price any line as cells times neighbours',
      'classify new problems as index, pair or interval state shapes and draft the recurrence sentence',
      'place a problem on the family map: DP, divide-and-conquer, greedy, or the exponential-state frontier'],
)]

def load(part):
    txt = (WIP / part).read_text(encoding='utf-8')
    txt = txt.replace("import type { Block } from '../../../src/data/library/types'\n", '')
    return txt.strip()

chunks = []
header = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 7 "Dynamic Programming" (CLOSED COMPLETE
 * 4 of 4 by the CS RUN 77 swarm, 2026-12-29, the scheduled 01:05 IST
 * Tue fire, under the whole-chapter cadence). Seat 7.2 'From Recursion
 * to Tables' landed via the swarm agent (the one seat of the wave that
 * survived — 11 launches now across RUNS 75-77); seats 7.1, 7.3 and 7.4
 * were carried whole by the orchestrator direct-write fallback on the
 * banked specs, exactly as RUNS 75-76 carried their wave-dead seats.
 * Keys [0,1,2,4,3] / [0,1,4,3,2] / [0,2,1,4,3] / [0,2,3,1,4] seated FREE
 * vs the 477-lesson live bank by pin_check_alg7.py 74/74 ALL GREEN
 * (all-distinct digit class, pairwise distinct).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch07-ground): CLRS 3e ch.15 Dynamic
 * Programming (Drive cs-22 re-downloaded, PDF pp. 363-400 = book pp.
 * 342-379, 78,327 chars extracted to docs/research/algo-ch07-wip/
 * clrs3e-ch15-ref.txt — 15.1 rod cutting, 15.2 matrix-chain, 15.3 the
 * two characteristics, 15.4 LCS) + the GATE CSE dynamic-programming web
 * pole. STUDY-NEVER-REPRODUCE: every register below is OUR OWN engine
 * output (pin_check_alg7.py, 74/74 ALL GREEN before any prose).
 *
 * SEAT 7.1 pinned registers: naive census C(n)=1+C(n-1)+C(n-2),
 * C(0..6)=[1,1,3,5,9,15,25], C(10)=177, C(15)=1973, C(20)=21891,
 * C(25)=242785, C(30)=2692537; fib(6) tree multiplicity k=0..6 =
 * [5,8,5,3,2,1,1]; fib(2) invoked 34x inside fib(10); memo calls
 * 2n-1 (11/19/59 at n=6/10/30); distinct subproblems n+1; bottom-up
 * additions n-1; ratios 177/19≈9.3 and 2692537//59=45636; growth
 * ≈1.62x/step.
 *
 * SEAT 7.2 pinned registers: prices p1..p10=[1,5,8,9,10,17,17,20,24,30];
 * revenues r1..r10=[1,5,8,10,13,17,18,22,25,30]; splits
 * s1..s10=[1,2,3,2,2,6,1,2,3,10]; reconstructions 9→(3,6)=25, 8→(2,6)=22,
 * 7→(1,6)=18, 10→(10)=30; n=4 → p2+p2=10; naive calls T(n)=2^n
 * (T1..T10=[2,4,8,16,32,64,128,256,512,1024]); bottom-up inner loops
 * n(n+1)/2 (55 at n=10); per-inch best for n=6 is the 6-inch piece.
 *
 * SEAT 7.3 pinned registers: LCS riverbed(8)×driver(6) → 'river' (5),
 * cells 63, comparisons 48; LCS(station,saint)=4 ('sain'); MCM
 * p=(20,15,40,10,25,5,30), m[1,2]=12000, m[2,3]=6000, m[1,6]=10750,
 * parens ((A1(A2(A3(A4A5))))A6), cells 15, split trials 35, L2R 30500,
 * worst 79750, 41 distinct costs; knapsack W=11, items A(2,7) B(3,11)
 * C(5,16) D(7,24) E(4,14), optimum 38={D,E} at weight 11, cells 72,
 * K[4][11]=35, E's lift +3.
 *
 * SEAT 7.4 pinned registers: coins {1,3,4} → T[0..8]=[0,1,2,1,1,2,2,2,2],
 * greedy on 6 = 3 coins (4+1+1) vs DP 2 (3+3), greedy ties on 7;
 * LIS [5,2,8,6,3,9] → L=[1,1,2,2,2,3], witness 5→8→9, ties 2→6→9 and
 * 2→3→9, comparisons 15; state census fib 31 / rod 10 / LCS 63 / MCM 21
 * / pack 72 / coins 9 / LIS 6 with work Θ(n) Θ(n²) Θ(mn) Θ(n³) Θ(nW)
 * Θ(A·k) Θ(n²).
 */

/* =================================================================== */

"""
chunks.append(header)

for num, lid, title, prereqs, concepts, objectives in LESSONS:
    for part in ('a', 'b', 'c'):
        chunks.append(load(f'part-alg7{num}-{part}.ts') + '\n\n')
    blocks = f'blocks7{num}a'
    prereq_str = ',\n    '.join(f"'{p}'" for p in prereqs)
    concept_str = ',\n    '.join(f"'{c}'" for c in concepts)
    obj_str = ',\n    '.join(f"'{o}'" for o in objectives)
    chunks.append(f"""// ---------------------------------------------------------------------------
// Lesson 7.{num} export (seat 7.{num}: blocks assembled from the staged parts)
// ---------------------------------------------------------------------------

export const lesson7{num}: Lesson = {{
  id: '{lid}',
  number: '7.{num}',
  title: '{title}',
  concepts: [
    {concept_str},
  ],
  objectives: [
    {obj_str},
  ],
  prerequisites: [
    {prereq_str},
  ],
  sources: [
    'cs-alg-clrs3e-ch15',
    'cs-alg-gate-cse-dp',
  ],
  blocks: [...blocks7{num}a, ...blocks7{num}b, ...blocks7{num}c],
}}

""")
chunks.append(f"""// ---------------------------------------------------------------------------
// Chapter 7 export — CLOSED COMPLETE 4 of 4 (CS RUN 77)
// ---------------------------------------------------------------------------

export const chapter7: Chapter = {{
  number: 7,
  slug: 'dynamic-programming',
  title: 'Dynamic Programming',
  summary:
    'The DP idea from overlapping subproblems and optimal substructure (each priced on a first example where recursion\\u2019s tree is the disease), the memo-to-table discipline, the canonical census — rod cutting, LCS, matrix-chain, knapsack — and the honest craft of recognizing a DP problem in the wild.',
  status: 'complete',
  lessons: [lesson71, lesson72, lesson73, lesson74],
}}
""")

out = BOOKDIR / 'ch-07.ts'
out.write_text('\n'.join(chunks), encoding='utf-8')
print(f'wrote {{out}} ({{out.stat().st_size}} bytes)')

# --- book.ts swap ---
bt = BOOKDIR / 'book.ts'
txt = bt.read_text(encoding='utf-8')
if "import { chapter7 } from './ch-07'" not in txt:
    txt = txt.replace("import { chapter6 } from './ch-06'\n",
                      "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'\n")
planned = re.search(r"  \{\n    number: 7,\n    slug: 'dynamic-programming',[\s\S]*?\n  \},\n", txt)
if planned:
    txt = txt[:planned.start()] + '  chapter7,\n' + txt[planned.end():]
    bt.write_text(txt, encoding='utf-8')
    print('book.ts: ch.7 planned object -> shipped import')
else:
    print('book.ts: ch.7 object pattern NOT FOUND — inspect manually')
    raise SystemExit(1)
print('ASSEMBLE DONE')
