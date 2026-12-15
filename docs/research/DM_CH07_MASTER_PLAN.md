# DISCRETE MATHEMATICS — CHAPTER 7 MASTER PLAN (DM RUN 7, maths lane — the owner's whole-book directive)

Trees (slug `trees`), the SEVENTH chapter of the discrete-mathematics
book — the connected acyclic structure, the CS doorstep's data structure
itself. THREE seats (the book.ts spine verbatim), one authoring agent per
lesson, launched at most TWO at a time (the standing law; the filesystem,
not the report, is truth for timed-out seats — check the part files). The
chapter carries the book's positioning contract: Prim and Kruskal are
owned jointly with Operations Research (cross-referenced both ways),
Cayley's n^(n−2) is named forward to Combinatorics, Data Structures owns
the implementation craft, and the Huffman/optimality ground is
cross-referenced, never re-taught.

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 7.1 | dm-rooted-and-binary-trees | 7.1 | Rooted and Binary Trees | 01032 | [0,1,0,3,2] |
| 7.2 | dm-traversals-and-applications | 7.2 | Traversals and Applications | 01302 | [0,1,3,0,2] |
| 7.3 | dm-spanning-trees-prim-and-kruskal | 7.3 | Spanning Trees: Prim and Kruskal | 01034 | [0,1,0,3,4] |

All three keys from the ONE-REPEAT class, free against the live 902-lesson
registry (581 distinct banked keys), pairwise distinct (census probe
2026-12-15: 01031/01021/01203/01230/02013/02103/01320 all COLLIDED — the
chosen three verified free).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 11 'Trees' as SCOPE register only (applications of trees,
tree traversal, spanning trees, minimum spanning trees) + the GATE CS
discrete mathematics register (trees are a heavyweight GATE family — the
exam shapes priced L4/L5); the library's own siblings — Data Structures
(owns the BST/heap implementations), Algorithms (the greedy-analyzer
framing), Operations Research (Prim/Kruskal's formal home, named both
ways), Combinatorics (Cayley's n^(n−2) owned there, named forward),
Mathematical Logic (the decision-tree/proposition tie named), Theory of
Computation (the prefix-code/Kleene doorstep for ch.9).

## The spine world (engine-pinned: scripts/pins_dm7.py — 66 checks ALL GREEN)

dm701: the pinned full binary tree — root R; children A, B; A's children
C, D; B's children E, F; 7 vertices, 6 edges (E = V − 1); degrees R 2,
A 3, B 3, leaves C..F at 1; the handshake audit 12 = 2 × 6; internal
census R, A, B (three), leaf census C, D, E, F (four) — the full-binary
law i ⟹ i + 1 leaves; n = i + l (7 = 3 + 4); i = (n − 1)/m for m = 2;
height h = 2 with the level census 1, 2, 4; the extremal laws — max leaves
2^h = 4 (the register IS the witness), max vertices 2^(h+1) − 1 = 7 (the
register IS the complete tree), ⌈log2(n+1)⌉ − 1 = 2; the four
characterizations (connected + acyclic / connected + E = V − 1 / acyclic
+ E = V − 1 / unique paths — the engine's unique-path check: C to E runs
C-A-R-B-E, the ONLY simple path); Cayley by exhaustion — 3 labelled trees
on 3 vertices, 16 on 4; binary search on 7 sorted items at 3 comparisons.

dm702: the pinned expression tree (a + b) × (c − d) — preorder X P a b
M c d, inorder a P b X c M d, postorder a b P c d M X (the postfix
notation); the second register — the 7-vertex R..F tree with preorder
R A C D B E F, inorder C A D R E B F, postorder C D A E F B R (all three
engine-verified); the postfix evaluation (2 + 3) × (9 − 4) = 25; the
decision-tree census — 8 coins at ⌈log2 8⌉ = 3 weighings, 15 items at 4
comparisons; the BST register (5, 3, 8, 1, 4, 7, 9 — the complete tree)
with the search walks (4: 5 → 3 → 4; 6: 5 → 8 → 7 absent; 9: 5 → 8 → 9)
and the inorder = the sorted order 1 3 4 5 7 8 9; the prefix-property
census — {0, 10, 11} legal, {0, 01, 11} the violation, the Kraft
equality 1/2 + 1/4 + 1/4 = 1.

dm703: the pinned weighted register — vertices a..f, nine edges with
weights 1..9 ALL DISTINCT (a-b 5, a-c 2, b-c 1, b-d 6, c-d 8, c-e 9,
d-e 3, d-f 7, e-f 4); Kruskal's edge set b-c 1, a-c 2, d-e 3, e-f 4,
b-d 6 — total 16, V − 1 = 5 edges, the refused a-b 5 closing the cycle;
Prim's settling order from a: a(0), c(2), b(1), d(6), e(3), f(4) with
the SAME edge set — the two algorithms agree; the exhaustively-verified
uniqueness (minimum weight 16, unique — distinct weights); the cut
property (the cut {a} | rest: crossing a-b 5, a-c 2 — the lightest in the
MST); the cycle property (a-b 5 the heaviest on a-b-c-a — excluded; d-f 7
the heaviest on d-e-f-d — excluded); the MST ≠ shortest-paths warn (a to
d along the MST costs 2 + 1 + 6 = 9; the MST minimizes total edge weight,
not point-to-point distance — Dijkstra's 6.6 world named); Borůvka named
(the 1926 pioneer); Cayley's K4 register: 16 spanning trees.

## The gates (per seat, then chapter)

Pins 66/66 pre-prose (done, this file's engine); per-seat: tsc scoped
(tsconfig.dm-ch07 pattern — the wip tsconfig), words ≥ 8,000 REAL
(countLessonWords), SVG XML audit 0 errors, eaten-latex clean (the
standing gate), quiz key exact, exercise ladder L1x2 L2x2 L3x3 L4x3
L5x3 L6x2 = 15 with steps-arrays and ≥ 3 solution figures each.
Chapter close: assemble_dm7 (inline the three parts into ch-07.ts with
the chapter export), book.ts chapter7 swap (planned → shipped), the
v-dm601-style harness grown for the three seats (v-dm701.ts), scoped
tsc 0, eslint 0, the full-book SVG audit grown for ch-07
(audit-dm-shipped-svg.ts), lib:pack + lib:check, routes 200. PUSH with
the fresh PAT at every stage (the shelter law).

## House laws (the standing register)

Unicode superscripts in plain text (no carets; general exponents $...$);
minus U+2212; LaTeX backslashes DOUBLED in TS strings; SVG text plain
labels only, no raw $, no carets, minus U+2212; disjoint helper families
per seat (dm701c/f701, dm702c/f702, dm703c/f703 — the cross-seat
collision law); staged saves with the append-marker protocol (≥ 4 saves
per seat); formal definitions + Thus-lines; terms ≥ 8; formula cards
5–6; ≥ 2 tables; the Cengage furniture (caps-over-rule section heads,
ILLUSTRATION pills + sage bands, Sol. inline + tag column + terminal ∴,
green exercise/quiz bars, note boxes Definition/Note/Caution/Remember/
Historical note/Exam corner); prerequisites + sources pinned; the
no-duplication contract (Operations Research, Data Structures,
Combinatorics cross-referenced by name, never re-taught).
