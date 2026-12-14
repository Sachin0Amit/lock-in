# SPEC dm602 — Discrete Mathematics 6.2 "Representation and Isomorphism" (DM RUN 6, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch06-wip/part-dm602.ts`** — export `export const lessonDm602: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH06_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm6.py (dm602 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch06-wip/part-dm601.ts if present (SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-representation-and-isomorphism', number '6.2', title 'Representation and Isomorphism', concepts: ['adjacency list', 'adjacency matrix', 'incidence matrix', 'matrix powers count walks', 'isomorphism as relabelling', 'invariants'], prerequisites ['dm-graphs-and-their-vocabulary', 'aa-matrices-the-rectangular-census'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm6.py's dm602 section MUST appear exactly
The friendship graph's **adjacency matrix** (5 × 5, row sums **3, 3, 3, 2, 3**, symmetric, zero diagonal); **A² with A2[A][B] = 1** (the 2-walk A-E-B alone) and **A2[A][A] = 3** (the closed 2-walks A-B-A, A-C-A, A-E-A); the **incidence matrix** (5 × 7, every column sums to **2**); the **adjacency list of B = {A, C, D}**; THE classic pair — **C6 (one component) vs C3+C3 (two components), both degree sequence 2,2,2,2,2,2, NOT isomorphic** (connectivity the witness invariant); P4 relabelled is still P4 (the 4! relabels, one isomorphism class); the seven-invariants census — **vertex count, edge count, degree sequence, connectivity, cycle lengths, bipartiteness, chromatic number**.

## 3. STRUCTURE
(i) "Why Representation Matters" — the same graph, three storages; the machine's question (which storage for which job — the census table); the Linear Algebra cross-reference BY NAME (the adjacency matrix product is matrix multiplication — that book owns the algebra; this chapter owns what the product COUNTS).
(ii) "The Adjacency List" — the friendship register stored as lists; B's list {A, C, D}; the storage census (a sparse graph's honest home; the CS shelf's Data Structures named — linked storage, neighbours in O(deg)).
(iii) "The Adjacency Matrix and Its Powers" — the 5 × 5 matrix written in full; the row-sum = degree law; the square **A²** computed with the two pinned walks priced (A2[A][B] = 1, A2[A][A] = 3); the general law stated and proved (the (i,j) entry of Aⁿ counts n-walks) with the Thus-line; A + A² + ... reachability named (Warshall's cousin from 5.1 recalled).
(iv) "The Incidence Matrix" — the 5 × 7 register; every column sums to 2 (each edge has two ends — the incidence law); when incidence beats adjacency (the edge-indexed world).
(v) "Isomorphism — Same Graph, Different Drawing" — the definition (a bijection V → V' carrying edges to edges); P4 relabelled still P4; **the C6 vs C3+C3 register** — same degree sequence, different component count, NOT isomorphic; the seven invariants table with each checked on the pair; the honest warning — invariants can MATCH and the graphs still differ (the method's limit: invariants refute, never confirm; confirmation requires the bijection).
(vi) "The exam shape" — the GATE CS callout (degree-sequence matching, matrix row sums, invariant checks — L4/L5); the arc naming (6.3 the bipartite world with its matrix shape, 6.4 the traversal questions).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm602c`/`f602`.
REQUIRED: F1 the friendship graph with the adjacency list written beside it; F2 the adjacency matrix drawn as a grid with row sums; F3 the A² panel (the 2-walk A-E-B drawn on the graph, the closed walks A-B-A, A-C-A, A-E-A highlighted); F4 the incidence matrix grid (5 × 7, column sums 2); F5 C6 drawn; F6 C3+C3 drawn (the pair side by side, both 2-regular); F7 the invariant census table-figure (seven rows, both graphs checked — the two NO rows tell the story); F8 the isomorphism-as-relabel panel (P4 under a relabelling, the same graph). Solution figures: a matrix row-sum check; an A² entry computed on a new register; an invariant refutation walked on a new pair.

## 5. QUIZ (key [0,0,4,2,1] — PINNED 00421) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the n-walk law by induction on n; prove the diagonal of A² equals the degrees for a simple graph).

## 7. LAWS — Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; formal definitions + Thus-lines; terms ≥ 8 (adjacency list, adjacency matrix, incidence matrix, walk, closed walk, isomorphism, invariant, degree sequence, connected component); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 4, 2, 1. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
