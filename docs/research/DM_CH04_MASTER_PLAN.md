# DISCRETE MATHEMATICS — CHAPTER 4 MASTER PLAN (DM RUN 4, maths lane — the owner's whole-book directive)

> CLOSED COMPLETE 2026-12-14 — DM RUN 4: all three seats landed and gated.
> dm401 14,803 words (key 00241, seat A — reported green on return); dm402
> 14,845 words (key 00314, seat B — died at the network layer mid-report,
> the file complete on the filesystem, all gates green on first check);
> dm403 14,756 words (key 00342, seat C died mid-file at the exercises —
> the orchestrator completed the ladder, cards, terms and close; the
> example block added to close the census). Chapter total 44,404 words;
> 33 SVGs XML-audited clean; harness v-dm401.ts 91/91; pins 32/32; scoped
> tsc 0; eslint 0; lib:pack + lib:check PASS (847 lessons, 6,508,929
> words, pack v5); routes 200 ×3 with R(3,3) = 6 and the birthday census
> rendering live. Pushed on the working token. NEXT: DM RUN 5 — chapter 5
> 'Relations: Order and Equivalence' (specs to bank).

Advanced Counting (slug `advanced-counting`), the FOURTH chapter of the
discrete-mathematics book. Three planned lessons (the last carries the
chapter synthesis). Whole-chapter swarm, one authoring agent per lesson,
launched at most TWO at a time (the standing law; the filesystem, not the
report, is truth for timed-out seats — check the part files).

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 4.1 | dm-the-pigeonhole-principle-at-depth | 4.1 | The Pigeonhole Principle at Depth | 00241 | [0,0,2,4,1] |
| 4.2 | dm-inclusion-exclusion-and-derangements | 4.2 | Inclusion–Exclusion and Derangements | 00314 | [0,0,3,1,4] |
| 4.3 | dm-linear-recurrence-relations | 4.3 | Linear Recurrence Relations | 00342 | [0,0,3,4,2] |

All three keys from the ONE-REPEAT class, free against the live 844-lesson
registry, pairwise distinct (census tool scripts/dm1_key_census.ts).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 6 'Counting' (pigeonhole, generalized permutations and
combinations) + ch. 8 'Advanced Counting' (inclusion-exclusion, linear
recurrences) as SCOPE register only; OpenStax + GATE CS syllabus registers;
the library's own siblings — Advanced Algebra's counting chapters (the two
fundamental principles, the permutation/combination ground this chapter
opens FROM — cross-referenced by book name and lesson id), this book's ch.1
(the inclusion-exclusion witness 22 + 18 − 9 = 31 already banked), ch.2
(the 2ⁿ census), ch.3 (the Fibonacci register, Hanoi's 2ⁿ − 1); Combinatorics
owns the generating functions (named forward by book name).

## The spine world (engine-pinned: scripts/pins_dm4.py — 32 checks ALL GREEN)

dm401: the basics census (13 people → shared birth month; 3 sock colours →
4 socks guarantee a pair; 367 people → shared birthday); the divisibility
theorem (any n + 1 from {1..2n} contain a divisible pair — verified
exhaustively at n = 3 and n = 4; the odd-part write k = odd × 2ʲ as the
pigeonhole key); Ramsey R(3,3) = 6 (every 2-colouring of K₆ has a
monochromatic triangle — exhaustive check; K₅ avoids); the unit-square
theorem (5 points → two within √2/2 = 0.7071068); the birthday census (23
people: P(no shared) = 0.4927028, P(shared) = 0.5072972 just past even; 22
people still under at 0.4756953); the generalized law kn + 1 → some box
holds k + 1 (13 cards, 4 suits → 4 of some suit).

dm402: the ch.1 census recalled (22 + 18 − 9 = 31); divisible by 3 or 5 in
1..100 (33 + 20 − 6 = 47); the triple law (50 + 33 + 20 − 16 − 10 − 6 + 3 =
74); the surjection count from a 6-set onto a 3-set (3⁶ − 3·2⁶ + 3 = 729 −
192 + 3 = 540); the derangement register (!3 = 2, !4 = 9, !5 = 44, !6 =
265) with the hat-check proportion !6/6! = 0.3680556 tending to 1/e =
0.3678794; the totient by inclusion-exclusion (φ(12) = 4, φ(60) = 16,
φ(360) = 96); the two-set and three-set laws as the alternating census.

dm403: the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 5 (register
1, 5, 19, 65, 211, 665); the characteristic r² − 5r + 6 = 0 with roots 2
and 3; the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ matching the whole register; the
Fibonacci characteristic r² = r + 1 (φ = 1.6180339887, ψ = −0.6180339887)
with Binet's formula giving F₁₀ = 55; the repeated-root recurrence aₙ =
4aₙ₋₁ − 4aₙ₋₂ (register 1, 4, 12, 32, 80) with characteristic (r − 2)² and
closed form (1 + n)·2ⁿ; the Hanoi recurrence closed by the method (aₙ = 2ⁿ −
1, n = 10 → 1023); the method census (distinct real roots → A·r₁ⁿ + B·r₂ⁿ;
repeated root → (A + Bn)·rⁿ).

## Seat plan (the ch.1/ch.2/ch.3 laws — see DM_CH01_MASTER_PLAN.md)

Every seat: ≥ 8 body figures + ≥ 3 solution figures (code-computed SVG, vivid
palette exact hexes per the standing table; helpers prefixed dm40N, palette
const dm40Nc, font f40N; the cross-seat collision law); ≥ 8,000 REAL words
(aim 9,000–12,000); 15 exercises L1x2 L2x2 L3x3 L4x3 L5x3 L6x2; 5-item quiz
on the pinned key; terms ≥ 8; formula cards 5–6; ≥ 2 tables; exam callouts
(GATE CS — L5 exam-style); prerequisites pinned (dm401:
['dm-sets-functions-and-sequences-at-work',
'aa-the-fundamental-principle-of-counting']; dm402:
['dm-the-pigeonhole-principle-at-depth',
'dm-sets-functions-and-sequences-at-work']; dm403:
['dm-recursive-definitions', 'dm-the-growth-of-functions-big-o-and-its-kin']).

## The whole-chapter cadence

specs spec-dm401..403.md; the swarm (two, then one); harness v-dm401.ts (the
v-dm301.ts pattern); assemble_dm4.py → ch-04.ts + book.ts chapter4 swap;
tsconfig.dm-ch04.json; the full gate battery (pins re-run, harness, scoped
tsc, eslint, SVG XML audit, eaten-latex scan, lib:pack + lib:check, routes
200); ledgers + the push on the working token after the close.
