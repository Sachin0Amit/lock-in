# DISCRETE MATHEMATICS — CHAPTER 5 MASTER PLAN (DM RUN 5, maths lane — the owner's whole-book directive)

> CLOSED COMPLETE 2026-12-14 — DM RUN 5: all four seats landed and gated
> on the union line. dm501 13,634 words (key 00143) and dm502 14,390 words
> (key 00214) — re-authored after the second recycle wiped the first
> completions; dm503 12,636 words (key 00231, orchestrator-completed with
> the derivation, example and F5/F6/F7 attachments) and dm504 14,468 words
> (key 00234) — recovered from the push after the first recycle. Chapter
> total 55,128 words; 44 SVGs XML-audited clean; harness v-dm501.ts
> 113/113; pins_dm5.py 40/40; scoped tsc 0; eslint 0; lib:pack +
> lib:check PASS (859 lessons, 6,625,741 words, pack v2 — after killing a
> 1.4GB leftover next-server); routes 200 ×3 with Kahn's A, B, C, D, F, E
> rendering live. TWO sandbox recycles ridden: the fleet's FIRST-SHIPPED-
> STANDS union line (d582fcb8) carries DM ch.1-4 + all scaffolding; the
> seats ride it now. NEXT: DM RUN 6 — chapter 6 'Graphs: the Mathematics
> of Connections' (specs to bank; the cadence continues).

Relations: Order and Equivalence (slug `relations-order-and-equivalence`), the
FIFTH chapter of the discrete-mathematics book. FOUR planned lessons (the
last carries the chapter synthesis). Whole-chapter swarm, one authoring
agent per lesson, launched at most TWO at a time (the standing law; the
filesystem, not the report, is truth for timed-out seats — check the part
files).

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 5.1 | dm-properties-and-closures | 5.1 | Properties and Closures | 00143 | [0,0,1,4,3] |
| 5.2 | dm-equivalence-relations-and-partitions | 5.2 | Equivalence Relations and Partitions | 00214 | [0,0,2,1,4] |
| 5.3 | dm-partial-orderings-and-hasse-diagrams | 5.3 | Partial Orderings and Hasse Diagrams | 00231 | [0,0,2,3,1] |
| 5.4 | dm-topological-sorting | 5.4 | Topological Sorting: Order for the Algorithm | 00234 | [0,0,2,3,4] |

All four keys from the ONE-REPEAT class, free against the live 847-lesson
registry, pairwise distinct (census tool scripts/dm1_key_census.ts).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 9 'Relations' (properties, closures, equivalence, partial
orderings) as SCOPE register only; OpenStax + GATE CS syllabus registers;
the library's own siblings — Advanced Algebra ch.1 (the set-of-pairs view
this chapter deepens — book name + lesson id), Arithmetic and Number
Systems (the residue classes revealed as THE canonical equivalence), Set
Theory (partitions and order theory), Topology (the quotient ground), the
CS shelf (Warshall, Kahn, databases, DAG schedulers).

## The spine world (engine-pinned: scripts/pins_dm5.py — 40 checks ALL GREEN)

dm501: the pinned relation R = {(1,1), (2,2), (3,3), (1,2), (2,3)} on
{1, 2, 3} — reflexive ✓, NOT symmetric ((1,2) in, (2,1) out), antisymmetric
✓, NOT transitive (missing (1,3)); the transitive closure adds exactly
(1,3); the reflexive closure adds nothing; the symmetric closure adds
exactly (2,1) and (3,2); the divisibility relation on {1, 2, 3, 6} (9
pairs, reflexive + antisymmetric + transitive — a partial order, 5.3's
ground); the properties census (reflexive, symmetric, antisymmetric,
transitive — four); zero-one matrices and digraphs as the two
representations; Warshall named (the CS shelf).

dm502: congruence mod 3 on {0..11} — the classes {0, 3, 6, 9}, {1, 4, 7,
10}, {2, 5, 8, 11}; the class of 7 is [7] = {1, 4, 7, 10}; [a] = [b] iff
a ~ b (7 ~ 1); the quotient set carries 3 classes; partitions of a 3-set
= Bell(3) = 5, of a 4-set = Bell(4) = 15; the fraction relation (a,b) ~
(c,d) iff ad = bc: 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 =
12) — one rational, many fractions; the definition law (reflexive AND
symmetric AND transitive); the classes partition (disjoint, exhaustive).

dm503: the divisibility lattice on {1, 2, 3, 6} — lub(2, 3) = 6, glb(2, 3)
= 1, lub(2, 6) = 6; the powerset of {a, b, c} by inclusion — 8 elements,
the chain ∅ ⊂ {a} ⊂ {a,b} ⊂ {a,b,c} of length 4, the largest antichain
C(3,1) = C(3,2) = 3 (the middle level); Sperner at n = 4: C(4,2) = 6; {a}
∨ {b} = {a,b}, {a} ∧ {b} = ∅; 2 and 3 incomparable (a PARTIAL order); in
{1, 2, 3, 6}: 6 is the maximum; in {2, 3, 6}: no minimum, 2 and 3 both
minimal; Hasse diagrams; lattices named.

dm504: the course register A→C, B→C, C→D, D→E, B→F, F→E (six courses, six
edges); the in-degree census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1; exactly 7
valid topological orders (engine-counted by the linear-extension DP);
Kahn's canonical run (alphabetical tie-break): A, B, C, D, F, E; Kahn's
law O(V + E) — 6 + 6 = 12 unit visits; the 3-cycle A→B→C→A has NO
topological order (every in-degree 1, the queue starts empty); a DAG's
reachability relation is a partial order closed under transitivity.

## Seat plan (the standing laws — see DM_CH01_MASTER_PLAN.md)

Every seat: ≥ 8 body figures + ≥ 3 solution figures (code-computed SVG,
vivid palette exact hexes; helpers prefixed dm50N, palette const dm50Nc,
font f50N; the cross-seat collision law); ≥ 8,000 REAL words (aim
9,000–12,000); 15 exercises L1x2 L2x2 L3x3 L4x3 L5x3 L6x2; 5-item quiz on
the pinned key; terms ≥ 8; formula cards 5–6; ≥ 2 tables; exam callouts
(GATE CS — L5 exam-style); prerequisites pinned (dm501:
['dm-sets-functions-and-sequences-at-work',
'aa-relations-the-set-of-pairs-view']; dm502: ['dm-properties-and-
closures']; dm503: ['dm-properties-and-closures']; dm504:
['dm-partial-orderings-and-hasse-diagrams']).

## The whole-chapter cadence

specs spec-dm501..504.md; the swarm (two, then two); harness v-dm501.ts (the
v-dm401.ts pattern); assemble_dm5.py → ch-05.ts + book.ts chapter5 swap;
tsconfig.dm-ch05.json; the full gate battery (pins re-run, harness, scoped
tsc, eslint, SVG XML audit, eaten-latex scan, lib:pack + lib:check, routes
200); ledgers + the push on the working token after the close. NOTE: the
chemistry lane runs in parallel — pull --rebase before every push, the
conflict-free precedent of RUN 4.
