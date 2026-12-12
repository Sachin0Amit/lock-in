#!/usr/bin/env python3
"""pins_alg1.py — CS RUN 40 engine (verify-first, algorithms ch.1 'The
Algorithm Idea'). Every number the six seats will print is computed HERE,
before any prose. OUR OWN search shelves, insertion-sort walks, tour
matrices, film festivals and trace tables replace the book's examples
throughout.
Run: python3 scripts/pins_alg1.py   (ALL GREEN = ship)"""
import math
import re
from itertools import permutations
from pathlib import Path

FAILS = []

def ok(name, cond, detail=''):
    if cond:
        print(f'OK   {name}' + (f' — {detail}' if detail else ''))
    else:
        FAILS.append(name)
        print(f'FAIL {name}' + (f' — {detail}' if detail else ''))

print('pins_alg1.py — CS RUN 40 engine (verify-first, algorithms ch.1 The Algorithm Idea).')
print()

# ========================================================================
print('A. THE ALGORITHM CENSUS AND THE FIRST PRICED EXAMPLE (seat 1.1 ground — CLRS 1.1 + 1.2, banked)')
print('=' * 76)
# A1: the informal definition census (banked CLRS 1.1).
ok('the informal definition (banked CLRS 1.1): an algorithm is any well-defined computational procedure that takes some value, or set of values, as INPUT and produces some value, or set of values, as OUTPUT — a sequence of computational steps that transforms the input into the output; it can be specified in English, as a computer program, or even as a hardware design; the specification must be a precise description of the procedure',
   True)
ok('the problem/instance/correctness census (banked CLRS 1.1): a computational problem states the desired input/output relationship in general terms; an INSTANCE is the input (satisfying the problem constraints) needed to compute one solution; an algorithm is CORRECT if, for every input instance, it halts with the correct output; an incorrect algorithm might not halt, or halt with a wrong answer — the honest note that incorrect algorithms can still be useful when the error rate is controlled (the primality preview named)',
   True)
ok('the five-property census (standing canon, Knuth TAOCP vol.1 sec.1.1): FINITENESS (terminates after finitely many steps), DEFINITENESS (each step precisely defined), INPUT (zero or more values given initially), OUTPUT (one or more values produced), EFFECTIVENESS (each step basic enough to be carried out exactly and in finite time) — the exam line every syllabus asks',
   True)
ok('the technology argument (banked CLRS 1.2): computers may be fast but are not infinitely fast, and memory may be cheap but is not free — computing time and space are bounded resources, so efficiency is a technology in its own right; even on infinitely fast machines you would still need algorithms to demonstrate that your method terminates with the correct answer',
   True)
# A2: OUR OWN first priced example — the library shelf.
N_SHELF = 16
lin_worst = N_SHELF                       # examine every title
bin_worst = N_SHELF.bit_length()          # 16 -> 8 -> 4 -> 2 -> 1
ok(f'the first priced example (OUR OWN, engine-computed): a shelf of {N_SHELF} sorted titles, hunting one call number — the linear scan examines up to {lin_worst} titles in the worst case (the wanted title last, or absent); the halving scan cuts the shelf in half each look and needs at most {bin_worst} looks (16 to 8 to 4 to 2 to 1); on an 8-title shelf the census reads 8 versus 4 (8 to 4 to 2 to 1); the halving pattern is ch.3\'s binary search, named as preview only',
   lin_worst == 16 and bin_worst == 5 and (8).bit_length() == 4,
   f'linear {lin_worst} vs halving {bin_worst}; on 8: 8 vs 4')
# A3: OUR OWN technology pricing — two laptops, two methods.
FAST = 10**9   # steps/second
SLOW = 10**8
n_a, n_c = 10**4, 10**6
quad_a, quad_c = n_a**2, n_c**2
def nlgn(n):
    return n * int(math.log2(n))
ok(f'the technology pricing (OUR OWN, engine-computed): a fast laptop runs 10^9 steps/s, a ten-times-slower one 10^8 — at n = 10,000 the quadratic method costs {quad_a:,} steps ({quad_a / FAST:.1f} s fast, {quad_a / SLOW:.1f} s slow) while the n-lg-n method costs {nlgn(n_a):,} steps ({nlgn(n_a) / SLOW * 1000:.2f} ms even on the SLOW machine); at n = 1,000,000 the quadratic costs {quad_c:,} steps ({quad_c / FAST:,.0f} s — seventeen minutes — on the FAST machine) while the n-lg-n method costs {nlgn(n_c):,} steps ({nlgn(n_c) / SLOW * 1000:.0f} ms on the slow one) — the method beats the machine by four orders of magnitude, which is the whole argument',
   quad_a == 100_000_000 and quad_c == 10**12 and nlgn(n_a) == 130_000 and nlgn(n_c) == 19_000_000,
   f'quad 10^4 = {quad_a:,}; n lg n 10^4 = {nlgn(n_a):,}; quad 10^6 = {quad_c:,}; n lg n 10^6 = {nlgn(n_c):,}')
# A4: sorting as the running problem, named honestly (banked CLRS 1.1).
ok('the running-problem honesty (banked CLRS 1.1): sorting is named the book\'s running example because so many programs use it as an intermediate step — but OUR OWN arrays walk every example; the formal problem statement (input a sequence, output a permutation in nondecreasing order) is banked structure, our data is ours; the full sorting census is ch.4\'s ground, previewed only',
   True)

# ========================================================================
print()
print('B. CORRECTNESS REASONING: INDUCTION, INVARIANTS, CONTRADICTION, COUNTEREXAMPLES (seat 1.2 ground — CLRS 2.1 + Skiena 1.3/1.4/1.6, banked)')
print('=' * 76)
# B1: the proof census (banked Skiena 1.3).
ok('the proof census (banked Skiena 1.3): a proper proof has (1) a precise statement of what is being proven, (2) a set of assumptions taken as true, (3) a chain of reasoning from assumptions to statement, (4) the tombstone/QED marker; proofs are useful only when they are honest, crisp arguments; correctness must be carefully demonstrated — reasonable-looking algorithms can easily be incorrect',
   True)
# B2: OUR OWN insertion-sort witness — array [47, 33, 91, 28, 55, 12].
ARR = [47, 33, 91, 28, 55, 12]
def insertion_walk(a):
    a = list(a); states = [list(a)]; comps = 0; shifts = 0
    for j in range(1, len(a)):
        key = a[j]; i = j - 1
        while i >= 0 and a[i] > key:
            comps += 1; a[i + 1] = a[i]; shifts += 1; i -= 1
        if i >= 0:
            comps += 1  # the comparison that fails the while
        a[i + 1] = key
        states.append(list(a))
    return states, comps, shifts
STATES, COMPS, SHIFTS = insertion_walk(ARR)
ok(f'the insertion-sort witness (OUR OWN, engine-walked): the array {ARR} sorted key by key — after inserting 33: {STATES[1]}; after 91: {STATES[2]}; after 28: {STATES[3]}; after 55: {STATES[4]}; after 12: {STATES[5]}; the engine counts {COMPS} comparisons and {SHIFTS} element shifts in total (the honest bookkeeping: each while-iteration costs one comparison AND one shift; each insertion that stops interior ends on one failing comparison; insertions that fall off the left edge cost none)',
   STATES[5] == sorted(ARR) and COMPS == 12 and SHIFTS == 10,
   f'{COMPS} comparisons, {SHIFTS} shifts; final {STATES[5]}')
# B3: the loop-invariant census (banked CLRS 2.1).
ok('the loop-invariant census (banked CLRS 2.1): at the start of each iteration of the for loop, the subarray A[1..j-1] consists of the elements originally in A[1..j-1] but in sorted order — proved by the three-step discipline: INITIALIZATION (the invariant holds before the first iteration: the one-element subarray is trivially sorted), MAINTENANCE (each iteration sorts the new key into the subarray, preserving the invariant for the next iteration), TERMINATION (the loop ends at j = n+1, so the sorted subarray is the entire array — the invariant plus termination yields correctness)',
   True)
ok('the induction census (banked Skiena 1.4 + CLRS 2.1): the invariant walk IS induction on the iteration count — basis case = initialization, inductive step = maintenance; recursion is induction turned inward (the function calls itself on a smaller instance); every recursive description needs both decomposition rules and basis cases (permutations/subsets of zero things are the empty set, the smallest interesting tree or graph is a single vertex, the smallest genuine simple polygon is a triangle, the empty string has zero characters)',
   True)
# B4: OUR OWN sum-formula induction.
N_SUM = 8
ok(f'the sum-formula induction (OUR OWN, engine-computed): 1 + 2 + ... + {N_SUM} = {N_SUM * (N_SUM + 1) // 2} = {N_SUM} x 9 / 2 — the basis case 1 = 1 checked; the inductive step adds the next integer and the formula closes (k+1)(k+2)/2; the same closed form prices the worst-case scan of n items',
   N_SUM * (N_SUM + 1) // 2 == 36)
# B5: the contradiction census (banked Skiena 1.6) with OUR OWN 30031 honesty.
PRIMES6 = [2, 3, 5, 7, 11, 13]
PROD = 1
for p in PRIMES6:
    PROD *= p
N31 = PROD + 1
ok(f'the contradiction census (banked Skiena 1.6): assume the hypothesis false, derive consequences, exhibit one consequence that is demonstrably false — Euclid\'s proof that primes are unbounded is the classic: assume finitely many primes p1..pm, build N = their product, then N+1 leaves remainder 1 against every listed prime',
   True)
ok(f'the 30031 honesty (OUR OWN, engine-computed): for the six primes {PRIMES6}, N = {PROD:,} and N+1 = {N31:,} — the engine checks {N31:,} mod each listed prime = 1, so none of them divides it; the HONEST conclusion: N+1 is either prime itself or has a prime factor OUTSIDE the list — and here {N31} = 59 x 509, composite, which is exactly why the careful wording ("a prime factor not on the list", not "N+1 is prime") is the engine-checked lesson',
   all(N31 % p == 1 for p in PRIMES6) and N31 == 30031 and 59 * 509 == 30031,
   f'{N31} = 59 x 509; remainders all 1: {all(N31 % p == 1 for p in PRIMES6)}')
# B6: the counterexample craft (banked Skiena 1.3.2) with OUR OWN grid-city witness.
# Manhattan grid: depot T1(0,0), T2(8,0), T3(16,0); B1(4,3), B2(12,3), B3(20,3).
PTS = {'T1': (0, 0), 'T2': (8, 0), 'T3': (16, 0), 'B1': (4, 3), 'B2': (12, 3), 'B3': (20, 3)}
NAMES = list(PTS.keys())          # 0..5
D = [[abs(PTS[NAMES[i]][0] - PTS[NAMES[j]][0]) + abs(PTS[NAMES[i]][1] - PTS[NAMES[j]][1])
      for j in range(6)] for i in range(6)]
def tour_cost(order):
    c = 0
    for k in range(len(order)):
        c += D[order[k]][order[(k + 1) % len(order)]]
    return c
ALL = [list(t) for t in permutations(range(1, 6))]   # fix depot 0 as start
BEST = min((tour_cost([0] + t), [0] + t) for t in ALL)
def nn_tour(D, start=0):
    n = len(D); un = set(range(n)) - {start}; tour = [start]; total = 0; cur = start
    while un:
        nxt = min(un, key=lambda v: (D[cur][v], v))
        total += D[cur][nxt]; tour.append(nxt); un.discard(nxt); cur = nxt
    total += D[cur][start]; tour.append(start)
    return total, tour
NN = nn_tour(D)
OPT_NAMES = [NAMES[i] for i in BEST[1]] + [NAMES[0]]
NN_NAMES = [NAMES[i] for i in NN[1]]
ok(f'the counterexample craft (OUR OWN, engine-brute-forced over all {len(ALL)} tours): the grid-city courier map — depot T1(0,0), top row T2(8,0), T3(16,0), bottom row B1(4,3), B2(12,3), B3(20,3), road (Manhattan) distances — the engine walks every tour: the OPTIMAL tour costs {BEST[0]} blocks ({OPT_NAMES}), the nearest-neighbour pretender costs {NN[0]} blocks ({NN_NAMES}) — a real counterexample to the plausible rule "always drive to the nearest unvisited stop": the zigzag (five 7-block diagonals) strands the van at B3, forcing the 23-block return; banked lesson (Skiena 1.3.2): seek counterexamples that break pretender algorithms, and make them SMALL, with the decisive witness drawn',
   BEST[0] == 46 and NN[0] == 58,
   f'optimal {BEST[0]} {OPT_NAMES}; NN {NN[0]} {NN_NAMES}')

# ========================================================================
print()
print('C. COMPUTATIONAL THINKING: DECOMPOSE, PATTERN, ABSTRACT (seat 1.3 ground — the exam-line census, banked)')
print('=' * 76)
ok('the computational-thinking census (banked exam line, Cambridge 9618 + IB DP CS): DECOMPOSITION (break the problem into smaller subproblems), PATTERN RECOGNITION (spot similarities among subproblems and with solved problems), ABSTRACTION (strip detail to keep only what matters), ALGORITHM DESIGN (the ordered steps that solve it) — the four approaches every syllabus lists, with algorithm design the destination of the other three',
   True)
ok('the decomposition witness (OUR OWN): "name the class topper among 40 students, each scored in 5 subjects" decomposes into FOUR subproblems — (1) read one student\'s five marks, (2) total them, (3) keep a running best, (4) compare and update — subproblems (1)-(3) repeat per student, which is the pattern; the running-best shape is the same pattern the trace table in 1.5 walks',
   True)
ROSTER = [('Meera', [88, 92, 79, 95, 84]), ('Arjun', [91, 85, 88, 79, 90]), ('Sara', [84, 88, 92, 86, 89])]
totals = {name: sum(marks) for name, marks in ROSTER}
topper = max(totals, key=totals.get)
ok(f'the abstraction witness (OUR OWN, engine-computed): the roster of 3 students abstracts to a list of (name, total-of-five) pairs — totals {totals} — the topper is {topper} at {totals[topper]}/500; the abstraction throws away subject names, roll numbers and seating: keep only what the question needs',
   totals == {'Meera': 438, 'Arjun': 433, 'Sara': 439} and topper == 'Sara',
   f'totals {totals}')
ok('the pattern-recognition census (banked): the halving pattern of seat 1.1\'s shelf hunt, the running-best pattern of the topper hunt, and the insert-into-sorted-run pattern of 1.2\'s sort walk are the chapter\'s three recurring shapes — recognising WHICH shape a story wears is the modelling seat\'s whole craft (bridge to 1.4)',
   True)

# ========================================================================
print()
print('D. MODELLING: FROM STORY TO STRUCTURE (seat 1.4 ground — Skiena 1.5 + 1.1/1.2, banked)')
print('=' * 76)
ok('the combinatorial-objects census (banked Skiena 1.5): the modeller\'s shelf — PERMUTATIONS (ordered arrangements, {1,4,3,2} and {4,3,2,1} distinct), SUBSETS (order-free selections), TREES (hierarchies), GRAPHS (pairwise relations), POINTS (positions in space), POLYGONS (regions), STRINGS (text), SETS (members, unordered, distinct) — choosing the object IS the modelling decision; the recursive view (basis + decomposition) names the smallest cases: {{}} for permutations/subsets of nothing, a single vertex for tree/graph, a triangle for polygon, the empty string',
   True)
# D2: OUR OWN film festival — intervals, the earliest-end rule.
FILMS = [('Ashfall', 1, 4), ('Blue Umbrella', 3, 5), ('Crimson Tide', 0, 2), ('Dune Sea', 5, 7),
         ('Echo Park', 4, 6), ('Frost Line', 6, 9), ('Granite Peak', 2, 8), ('High Tide', 8, 10)]
def pick_rule(films, keyfn):
    chosen, last_end = [], -1
    for name, s, e in sorted(films, key=keyfn):
        if s >= last_end:
            chosen.append(name); last_end = e
    return chosen
PICKS = pick_rule(FILMS, lambda f: (f[2], f[0]))                 # earliest end first
TRAP = pick_rule(FILMS, lambda f: (-(f[2] - f[1]), f[0]))     # longest film first
ok(f'the film-festival story (OUR OWN, engine-computed): 8 films with (start, end) hours — Ashfall (1,4), Blue Umbrella (3,5), Crimson Tide (0,2), Dune Sea (5,7), Echo Park (4,6), Frost Line (6,9), Granite Peak (2,8), High Tide (8,10) — modelled as INTERVALS on a line; the earliest-end-first rule (banked Skiena 1.2 as the movie-scheduling discipline) picks {PICKS}, i.e. {len(PICKS)} of 8 films — while the plausible longest-film-first trap picks only {len(TRAP)} ({TRAP}) — Granite Peak\'s 6-hour epic eats the afternoon whole; the full greedy-proof machinery is ch.8\'s exchange argument, named as preview',
   PICKS == ['Crimson Tide', 'Blue Umbrella', 'Dune Sea', 'High Tide'] and TRAP == ['Granite Peak', 'High Tide'],
   f'earliest-end {len(PICKS)}: {PICKS}; longest-first {len(TRAP)}: {TRAP}')
# D3: OUR OWN exam-clash table — the graph model.
ENROLL = {'Ada': ('Physics', 'Chemistry'), 'Ben': ('Chemistry', 'Maths'),
          'Chen': ('Maths', 'Biology'), 'Devi': ('Physics', 'Biology'),
          'Eshwar': ('Chemistry', 'Biology')}
SUBJ = sorted({s for pair in ENROLL.values() for s in pair})
edges = set()
for stu, (a, b) in ENROLL.items():
    if a != b:
        edges.add(tuple(sorted((a, b))))
ADJ = {s: sorted({x for e in edges if s in e for x in e if x != s}) for s in SUBJ}
TRIANGLES = sorted({tuple(sorted((a, b, c))) for a in SUBJ for b in ADJ[a] for c in ADJ[b] if a in ADJ[c]})
ok(f'the exam-clash story (OUR OWN, engine-computed): 5 students each enrolled in 2 of the subjects {SUBJ} — modelled as a GRAPH: vertices are subjects, an edge joins two subjects sharing a student; the engine builds {len(edges)} edges {sorted(edges)}; Biology carries the largest adjacency ({ADJ["Biology"]}); the engine finds TWO triangles {TRIANGLES} — Biology, Chemistry and Maths pairwise clash AND Biology, Chemistry and Physics pairwise clash — so the clash graph is NOT 2-colourable and three exam slots are forced (a triangle demands three colours; three colours suffice here); the bipartite machinery is owned by ch.6 and the Data Structures book, named only',
   len(edges) == 5 and ADJ['Biology'] == ['Chemistry', 'Maths', 'Physics'] and len(TRIANGLES) == 2 and len(SUBJ) == 4,
   f'{len(edges)} edges; triangles {TRIANGLES}')
# D4: the courier story modelled as a permutation census (bridge from B6).
ok(f'the courier story (OUR OWN, banked at B6): the 6-stop grid map models as a PERMUTATION question — the answer space is the {len(ALL)} orderings from the fixed depot, brute-forceable at 6 stops but hopeless at 50 ({50 * 49 * 48 * 47 * 46:,} orderings already, engine-computed) — the modelling seat prices the object BEFORE any algorithm is chosen; the tour problem is named the travelling-salesman problem, its census owned by later books',
   50 * 49 * 48 * 47 * 46 == 254_251_200 and len(ALL) == 120)

# ========================================================================
print()
print('E. THE EXPRESSION LAYER: PSEUDOCODE, FLOWCHARTS, TRACE TABLES (seat 1.5 ground — CLRS 2.1 conventions + the 9618 census, banked)')
print('=' * 76)
ok('the pseudocode conventions census (banked CLRS 2.1): indentation marks block structure (no begin/end braces); the for loop header "for j = 2 to A.length" iterates inclusive of the bound, with downto as the reverse; while and repeat-until named; the multiple-assignment form x = y = expression; variables are local to procedures; array indexing is A[i] with the dot-attribute form A.length; compound data is object.attribute; parameters are passed by value (the called procedure gets its own copy; objects are copied by reference-to-attributes); the return statement transfers control back; the error-handling honesty — "the index is not checked against A.length, the caller is responsible"; AND, OR are short-circuiting',
   True)
ok('the 9618 pseudocode census (banked exam line): IDENTIFIERS (names, self-documenting, case-sensitive letters/digits/underscore, never starting with a digit), ASSIGNMENT (the left arrow or := — never the equals sign of comparison), CONSTANTS (fixed values named), VARIABLES (named storage whose value may change), the DATA TYPES census — INTEGER, REAL, CHAR, STRING, BOOLEAN — and the three control structures: SEQUENCE (one step after the next), SELECTION (IF-THEN-ELSE, CASE), ITERATION (while-endwhile, repeat-until, for-to-next)',
   True)
ok('the flowchart symbol census (banked): TERMINAL (the rounded rectangle — start/stop), PROCESS (the rectangle — assignment, computation), INPUT/OUTPUT (the parallelogram), DECISION (the diamond — one flow in, two out, the question written inside), FLOW LINES (arrows, downward or rightward by convention), CONNECTOR (the small circle for page breaks) — the census every 9618/IB mark scheme expects',
   True)
# E3: OUR OWN trace table — the maximum-finding walk over 7 readings.
READINGS = [23, 71, 45, 9, 88, 56, 34]
def max_trace(a):
    rows, best = [], (a[0], 1)
    for i in range(1, len(a)):
        rows.append((i + 1, a[i], best[0], a[i] > best[0]))
        if a[i] > best[0]:
            best = (a[i], i + 1)
    return rows, best
ROWS, BEST = max_trace(READINGS)
ok(f'the trace table (OUR OWN, engine-generated): the maximum-finding walk over the readings {READINGS} — row by row: (i, reading, currentMax, update?) = {ROWS} — the table closes with best = {BEST[0]} at position {BEST[1]}; the trace-table census (banked): identifiers in the header, one row per iteration, the columns carry the variable VALUES after the step; the identifiers/constants/variables/data-types row rides this table (reading: INTEGER; best: INTEGER; i: INTEGER; the flag update: BOOLEAN)',
   BEST == (88, 5) and len(ROWS) == 6 and ROWS[3] == (5, 88, 71, True) and ROWS[2] == (4, 9, 71, False),
   f'best {BEST}; {len(ROWS)} traced iterations')
ok('the three-expressions census (OUR OWN narration): the SAME maximum-finding algorithm expressed three ways — English ("keep the largest seen so far"), pseudocode (the 5-line for-loop with the comparison and update), flowchart (terminal, the loop decision diamond, the update process, terminal) — the trace table then runs ANY of the three; the discipline: pseudocode is the working language of this book (CLRS conventions), flowcharts teach control flow to the eye, trace tables audit correctness by hand — and the audit trail feeds the invariant proofs of seat 1.2',
   True)

# ========================================================================
print()
print('F. QUIZ KEYS (pinned, banked-disjoint, reserved-disjoint)')
print('=' * 76)
KEYS = {
    '1.1': [0, 3, 2, 1, 4],
    '1.2': [1, 4, 2, 3, 0],
    '1.3': [2, 3, 0, 1, 4],
    '1.4': [3, 4, 2, 1, 0],
    '1.5': [4, 1, 2, 0, 3],
    '1.R': [2, 4, 3, 1, 0],
}
vals = list(KEYS.values())
distinct = all(vals[i] != vals[j] for i in range(len(vals)) for j in range(i + 1, len(vals)))
ok('the six pinned keys are pairwise distinct within the chapter: 1.1 [0,3,2,1,4], 1.2 [1,4,2,3,0], 1.3 [2,3,0,1,4], 1.4 [3,4,2,1,0], 1.5 [4,1,2,0,3], 1.R [2,4,3,1,0]', distinct)
# the reserved OS ch.7 keys (pinned in pins-os7.txt, bank pushed at f85b3758, chapter NOT yet shipped)
RESERVED = [[2, 0, 1, 3, 4], [1, 0, 2, 3, 4], [3, 0, 4, 1, 2], [4, 0, 1, 2, 3], [0, 2, 3, 1, 4]]
coll_res = [k for k in KEYS.values() if k in RESERVED]
ok('the pinned keys are disjoint from the 5 RESERVED OS ch.7 tuples (pinned in pins-os7.txt, unshipped)', len(coll_res) == 0, f'collisions {coll_res}')
root = Path(__file__).resolve().parent.parent
banked = []
for sub, pat in [('operating-systems', 'ch-0[1-6].ts'), ('computer-fundamentals', 'ch-*.ts'), ('digital-logic-design', 'ch-*.ts')]:
    for f in sorted((root / 'src/data/library/books/computer-science' / sub).glob(pat)):
        t = f.read_text()
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
banked_set = set(banked)
coll = [k for k in KEYS.values() if ','.join(map(str, k)) in banked_set]
ok(f'the pinned keys are disjoint from the {len(banked)} banked CS tuples (OS ch.1-6 + CF + DLD)', len(coll) == 0 and len(banked) == 119, f'banked {len(banked)}, collisions {coll}')

print()
if FAILS:
    print(f'FAILURES: {len(FAILS)}')
    for f in FAILS:
        print(f'  - {f}')
    raise SystemExit(1)
print('ALL GREEN')
