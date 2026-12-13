# SPEC dm504 — Discrete Mathematics 5.4 "Topological Sorting: Order for the Algorithm" (DM RUN 5, seat D — the chapter synthesis close)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch05-wip/part-dm504.ts`** — export `export const lessonDm504: Lesson`, ≥ 4 STAGED SAVES, marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/dm-ch05-wip/spec-dm504.md (this file); /home/z/my-project/docs/research/DM_CH05_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm5.py (dm504 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch04-wip/part-dm403.ts (the house sibling — the synthesis-close pattern); /home/z/my-project/src/data/library/types.ts (the algorithm block is natural here).

## 1. IDENTITY (verbatim)
id 'dm-topological-sorting', number '5.4', title 'Topological Sorting: Order for the Algorithm', concepts: ['the DAG', "Kahn's algorithm", 'the in-degree census', 'linear extensions', 'cycle detection', 'the precedence relation'], prerequisites ['dm-partial-orderings-and-hasse-diagrams'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm5.py's dm504 section MUST appear exactly
The course register **A→C, B→C, C→D, D→E, B→F, F→E** (six courses, six edges); the in-degree census **A: 0, B: 0, C: 2, D: 1, E: 2, F: 1**; exactly **7 valid topological orders** (engine-counted by the linear-extension DP); Kahn's canonical run (alphabetical tie-break): **A, B, C, D, F, E**; Kahn's law **O(V + E)** — **6 + 6 = 12** unit visits; the 3-cycle **A→B→C→A has NO topological order** (every in-degree 1, the queue starts empty); a DAG's reachability relation is a partial order closed under transitivity.

## 3. STRUCTURE (the chapter-synthesis close)
(i) "From Order to Sequence" — the problem: a partial order needs a linear respect; the DAG defined (directed, acyclic); the course register introduced with the six edges; the in-degree census table.
(ii) "Kahn's Algorithm" — the queue of in-degree-0 nodes; the canonical run A, B, C, D, F, E worked step by step (the in-degrees falling); ≥ 1 algorithm block; the O(V + E) census (12 unit visits on the register); the tie-break honesty (several valid orders exist — exactly 7).
(iii) "The Seven Orders" — the linear-extension census: all 7 listed or accounted; the DP that counts them; the multiplicity as the partial order's freedom.
(iv) "The Cycle Wall" — the 3-cycle A→B→C→A: every in-degree 1, the queue starts empty, NO order exists; cycle detection BY Kahn's (the queue stalls before V nodes); the equivalence: topological order exists ⟺ the digraph is a DAG.
(v) "The Chapter in One Page" — the synthesis census table (5.1 the properties — the grammar; 5.2 the equivalence world — the partitions; 5.3 the order world — the lattices; 5.4 the algorithm — the sequences; with the witnesses per row); the book map re-issued (ch.6 graphs ahead — the DAG's big sibling; the CS shelf's schedulers, build systems, spreadsheets by book name).
(vi) "The exam shape" — the GATE CS callout (valid-order counting, cycle detection, Kahn runs — L5 exam-style).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm504`/`dm504c`/`f504`.
REQUIRED: F1 the course DAG drawn (six nodes, six edges, the layers); F2 the in-degree census panels (A: 0 through F: 1); F3 Kahn's queue trace (the six removals, the in-degrees falling); F4 the seven orders ladder (all 7 linear extensions listed); F5 the cycle wall (A→B→C→A, the empty start queue); F6 the DAG-as-partial-order bridge (reachability = the transitive closure from 5.1); F7 the scheduler machine (prereqs → the order → the plan); F8 the chapter synthesis map (5.1 → 5.2 → 5.3 → 5.4 stations + ch.6 ahead). Solution figures: a Kahn run on a modified register; a cycle detected; an order counted.

## 5. QUIZ (key [0,0,2,3,4] — PINNED 00234) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (e.g. prove a topological order exists iff the digraph is a DAG — both directions; prove Kahn's runs in O(V + E) with the adjacency-list accounting).

## 7. LAWS — Unicode superscripts in plain text; minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (DAG, topological order, Kahn's algorithm, in-degree, linear extension, the source, the sink, cycle detection, precedence relation — pick ≥ 8); formula cards 5–6; ≥ 2 tables (the synthesis census REQUIRED); word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 2, 3, 4. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
