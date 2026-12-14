# DISCRETE MATHEMATICS — CHAPTER 6 MASTER PLAN (DM RUN 6, maths lane — the owner's whole-book directive)

Graphs: the Mathematics of Connections (slug `graphs`), the SIXTH chapter
of the discrete-mathematics book — the CS doorstep's home ground. SIX seats
(the largest chapter of the book — the book.ts spine verbatim), one
authoring agent per lesson, launched at most TWO at a time (the standing
law; the filesystem, not the report, is truth for timed-out seats — check
the part files). The chapter carries the book's positioning contract:
adjacency matrices cross-reference Linear Algebra, Dijkstra is met here
but owned formally by Operations Research's network chapter, the CS shelf
(Data Structures, Algorithms, Operating Systems) is the named customer
throughout, and the Königsberg story is verified once.

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 6.1 | dm-graphs-and-their-vocabulary | 6.1 | Graphs and Their Vocabulary | 00412 | [0,0,4,1,2] |
| 6.2 | dm-representation-and-isomorphism | 6.2 | Representation and Isomorphism | 00421 | [0,0,4,2,1] |
| 6.3 | dm-bipartite-graphs-matchings-hall | 6.3 | Bipartite Graphs, Matchings and Hall's Theorem | 00423 | [0,0,4,2,3] |
| 6.4 | dm-connectivity-euler-and-hamilton | 6.4 | Connectivity, Euler and Hamilton | 00431 | [0,0,4,3,1] |
| 6.5 | dm-planarity-and-coloring | 6.5 | Planarity and Coloring: Euler's Formula at Work | 00432 | [0,0,4,3,2] |
| 6.6 | dm-shortest-paths-dijkstra-met | 6.6 | Shortest Paths: Dijkstra Met | 01023 | [0,1,0,2,3] |

All six keys from the ONE-REPEAT class, free against the live 867-lesson
registry (550 distinct banked keys), pairwise distinct (census tool
scripts/dm1_key_census.ts, updated this run).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 10 'Graphs' as SCOPE register only (graph terminology and
types, representation, isomorphism, connectivity, Euler and Hamilton paths,
planarity via Kuratowski, graph coloring) + ch. 11 'Trees' adjacency noted
for the W_n/Q_3 registers; OpenStax discrete listings as the open
cross-check; GATE CS discrete mathematics (graph theory is a heavyweight
GATE family — the exam shapes priced L4/L5); the library's own siblings —
Linear Algebra (the adjacency-matrix product cross-reference), Operations
Research (Dijkstra's formal home, named both ways), Data Structures +
Algorithms (BFS/DFS, the implementations), Digital Logic Design (the
combinational circuit as a bipartite matching world), Combinatorics
(Cayley's n^(n-2) named forward for ch. 7 trees).

## The spine world (engine-pinned: scripts/pins_dm6.py — 81 checks ALL GREEN)

dm601: the pinned friendship graph — 5 vertices A..E, 7 edges, degrees
A 3, B 3, C 3, D 2, E 3, sum 14 = 2 × 7 (the handshake lemma), degree
sequence 2,3,3,3,3, exactly four odd-degree vertices; the special-family
census — K5 = 10 edges, K4 = 6, K_{3,3} = 9, C6 = 6 edges all degree 2,
W5 = 8 edges, Q3 = 8 vertices 12 edges 3-regular with sum 24; the C(n,2)
extremal law; the null and trivial graphs.

dm602: the classic same-degree-sequence NON-isomorphic pair — C6 (one
component) vs C3+C3 (two components), both 2,2,2,2,2,2 — connectivity the
witness invariant; the friendship graph's adjacency matrix (row sums
3,3,3,2,3, symmetric, zero diagonal), A² with A2[A][B] = 1 and A2[A][A] = 3
(the 2-walk census), the incidence matrix (every column sums to 2), the
adjacency list of B = {A, C, D}; the seven-invariants census.

dm603: the pinned committee graph — houses {h1,h2,h3} × jobs {j1..j4},
six edges, bipartite by two-coloring; the pinned perfect matching on the
houses (h1-j2, h2-j1, h3-j3, size 3); the Hall VIOLATION register
(a,b,c → x,x,xy: N({a,b}) = {x}, 2 houses 1 neighbour — no matching) with
the engine's confirmation; Hall's condition verified exhaustively on the
committee register; bipartite ⟺ no odd cycle (C6 yes, C5 no); K_{m,n} = mn
edges; the augmenting-path law.

dm604: Königsberg — four lands, seven bridges, multigraph degrees
3,5,3,3 (sum 14 = 2 × 7), FOUR odd vertices → no circuit and no path
(Euler's verdict); K5 all-even → Euler circuit EXISTS; the envelope
graph (square A-B-C-D-A + chord A-E-C) — exactly two odd (A, C both
degree 3) → Euler PATH from A to C, and the engine's exhaustive verdict:
NO Hamilton circuit (E touches only A and C; D-B is not an edge) with the
square A-B-C-D-A a 4-circuit on four of the five vertices; Dirac's
n ≥ 3, deg ≥ n/2 law with the envelope failing it at B and D; the path P5
cut-vertex/bridge census (removing C leaves 2 components); κ(K5) = 4,
κ(path) = 1.

dm605: Euler's formula V − E + F = 2 on the pinned planar registers —
K4 (4,6,4), the cube (8,12,6), C3 (3,3,2), W5 (5,8,5); the sparsity
bounds E ≤ 3V − 6 (simple) and E ≤ 2V − 4 (bipartite) with the two
obstructions priced — K5: 10 > 9 NOT planar, K_{3,3}: 9 > 8 NOT planar;
Kuratowski's theorem named; the four-color theorem (Appel–Haken 1976, the
computer-assisted story); the chromatic census by engine — χ(K4) = 4,
χ(C5) = 3, χ(C6) = 2, χ(tree) = 2; the greedy Δ+1 bound; the six-color
induction from the degree-≤5 lemma.

dm606: the pinned road network S,A,B,C,D,T with nine weighted edges —
Dijkstra's verdicts d(S)=0, d(C)=2, d(A)=7, d(B)=10, d(T)=15 (S-A-B-T:
7+3+5), d(D)=19 (S-A-B-T-D: 7+3+5+4 — the engine caught the author's
first pin 22 at the source, the verify-first law); the settling order
S(0), C(2), A(7), B(10), T(15), D(19); prev-chain S→A→B→T; the no-negative-
weights law; BFS/DFS named; the CS shelf + OR hand-off named; Dijkstra's
1956→1959 story.

## The gates (per seat, then chapter)

Pins 81/81 pre-prose (done, this file's engine); per-seat: tsc scoped
(tsconfig.dm-ch06 pattern — the wip tsconfig), words ≥ 8,000 REAL
(countLessonWords), SVG XML audit 0 errors (svg_dump.ts + svg_audit_json.py
per seat), eaten-latex clean (audit-library-runtime-text.ts — the new
standing gate from the RUN 6 pre-flight), quiz key exact, exercise ladder
L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15 with steps-arrays and ≥ 3 solution
figures each. Chapter close: assemble_dm6 (inline the six parts into
ch-06.ts with the chapter export), book.ts chapter6 swap (planned →
shipped), v-dm601.ts harness (six seats, the v-dm501.ts pattern), scoped
tsc 0, eslint 0, the full-book SVG audit grown for ch-06
(audit-dm-shipped-svg.ts), lib:pack + lib:check, routes 200. PUSH with
the fresh PAT at the close (the standing law).

## House laws (the standing register)

Unicode superscripts in plain text (no carets; general exponents $...$);
minus U+2212; LaTeX backslashes DOUBLED in TS strings (the RUN 6
pre-flight's whole lesson — the audit tool closes at 0); SVG text plain
labels only, no raw $, no carets, minus U+2212; disjoint helper families
per seat (dm601c/f601, dm602c/f602, ... — the cross-seat collision law);
staged saves with the append-marker protocol (≥ 4 saves per seat);
formal definitions + Thus-lines; terms ≥ 8; formula cards 5–6; ≥ 2
tables; the Cengage furniture (caps-over-rule section heads,
ILLUSTRATION pills + sage bands, Sol. inline + tag column + terminal ∴,
green exercise/quiz bars, note boxes Definition/Note/Caution/Remember/
Historical note/Exam corner); prerequisites + sources pinned; the
no-duplication contract (Linear Algebra, OR, the CS shelf cross-
referenced by name, never re-taught).
