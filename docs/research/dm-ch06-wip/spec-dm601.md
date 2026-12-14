# SPEC dm601 — Discrete Mathematics 6.1 "Graphs and Their Vocabulary" (DM RUN 6, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch06-wip/part-dm601.ts`** — export `export const lessonDm601: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH06_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm6.py (dm601 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch05-wip/part-dm501.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-graphs-and-their-vocabulary', number '6.1', title 'Graphs and Their Vocabulary', concepts: ['graph, vertex, edge', 'the handshake lemma', 'degree and degree sequence', 'the special families — complete, cycle, wheel, cube, bipartite', 'simple versus multigraph', 'subgraph and the census mindset'], prerequisites ['dm-the-discrete-viewpoint', 'dm-sets-functions-and-sequences-at-work'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm6.py's dm601 section MUST appear exactly
The pinned friendship graph — **A, B, C, D, E; 7 edges AB, AC, BC, BD, CE, DE, AE**; the degrees **A 3, B 3, C 3, D 2, E 3**; the handshake lemma **sum 14 = 2 × 7**; **exactly four odd-degree vertices** (A, B, C, E); degree sequence **2, 3, 3, 3, 3**; **K5 has 10 edges; K4 has 6; K_{3,3} has 9; C6 has 6 edges every vertex degree 2; W5 (hub + C4) has 5 vertices and 8 edges; Q3 has 8 vertices and 12 edges, 3-regular, degree sum 24**; the **C(n,2)** extremal law (K6 = 15); the null graph and the trivial graph as honest registers; every undirected edge contributes 1 to each endpoint (the proof of the handshake lemma).

## 3. STRUCTURE
(i) "A Graph Is a Set with a Set of Pairs" — the definition G = (V, E), the discrete viewpoint recalled by book name, the friendship register introduced and drawn, simple graph versus multigraph (Königsberg previewed — 6.4 owns the story), the null and trivial registers.
(ii) "Degree and the Handshake Lemma" — deg(v) defined; the friendship degrees read off the picture; the lemma STATED and PROVED (each edge adds 2 to the degree sum) with the Thus-line; the corollary — the number of odd-degree vertices is even — the friendship graph's four odd vertices as the witness; the classic party question (the odd number of people who shake hands an odd number of times is even).
(iii) "The Special Families" — the complete graphs K_n with the C(n,2) law (K4 6, K5 10, K6 15), the cycles C_n (C6 the register), the wheels W_n (W5 = hub + C4, 8 edges), the hypercube Q3 (the 8-vertex 12-edge 3-regular register — two coordinates differing in one bit, the CS doorstep named), the bipartite preview (K_{3,3} = 9 edges — 6.3 owns the theory).
(iv) "Degree Sequences and Subgraphs" — the degree sequence as a signature; H a subgraph of G defined; the friendship graph's subgraph census (the triangle ABC; the square BCDE); the counting mindset — 2^C(5,2) = 1024 labelled simple graphs on 5 vertices (the census Combinatorics owns priced as a name).
(v) "Models Everywhere" — the model census table (social networks, road maps, the web graph, dependency graphs, molecules) — each a row with vertices/edges/what the model asks; the CS shelf named as the customer (Data Structures, Algorithms, Operating Systems).
(vi) "The exam shape" — the GATE CS callout (handshake-lemma arithmetic, family edge counts, degree sums — L4/L5 exam-style); the chapter-arc naming (6.2 representation, 6.3 bipartite matching, 6.4 traversals, 6.5 planarity, 6.6 Dijkstra).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm601c`/`f601`.
REQUIRED: F1 the friendship graph drawn (the 7 edges, vertex dots, degree labels); F2 the handshake lemma proof panel (each edge adding 2 tokens to the sum — the 14 = 2 × 7 register); F3 the odd-vertex census (the four odd degrees highlighted); F4 the family gallery — K4, K5, C6, W5, Q3 drawn small in a row with edge counts; F5 the hypercube Q3 alone (the 8 vertices, 12 edges, the two-coordinate register); F6 K_{3,3} drawn (the bipartite preview, 9 edges); F7 the null graph, the trivial graph, a multigraph with a loop (the definitions census); F8 the model census table-figure (five rows: network / map / web / dependencies / molecule). Solution figures: a degree-sum check on a new 6-vertex register; a K6 edge count walked (C(6,2) = 15); the party question walked.

## 5. QUIZ (key [0,0,4,1,2] — PINNED 00412) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the odd-vertex corollary from the lemma; count the labelled graphs on n = 3 vertices honestly — 8 — and name the 2^C(n,2) law).

## 7. LAWS — Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; formal definitions + Thus-lines; terms ≥ 8 (graph, vertex, edge, degree, handshake lemma, degree sequence, simple graph, multigraph, subgraph, the special families); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 4, 1, 2. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
