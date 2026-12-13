# DISCRETE MATHEMATICS — CHAPTER 2 MASTER PLAN (DM RUN 2, maths lane — the owner's 2026-12-13 whole-book directive; REBUILT after the sandbox-recycle loss)

> CLOSED COMPLETE 2026-12-14 — DM RUN 2: all three seats landed and gated.
> dm201 15,481 words (key 01412, seat A); dm202 14,306 words (key 30242,
> orchestrator-completed after the seat died mid-file — quiz, exercises,
> cards, terms, close authored on the seat's body, 8+3 figures); dm203
> 15,329 words (key 31242, seat C completing the surviving 675-line
> partial). Chapter total 45,116 words; 33 SVGs XML-audited clean (33/33);
> the eaten-latex sweep (zero single-backslash commands — dm201 needed 40
> doublings, dm202 four, dm203 pre-fixed by seat C); harness v-dm201.ts
> 94/94; pins 52/52; scoped tsc 0; eslint 0; lib:pack + lib:check PASS
> (841 lessons, 6,416,798 words, pack v3); routes 200 ×3; the first push
> on the working token (the 401 resolved) landed RUN 2 on origin/main.
> NEXT: DM RUN 3 — chapter 3 'Recursion and Induction at Work' (specs to
> bank on the ch.3 master plan; the cadence continues).

Algorithms and Their Growth (slug `algorithms-and-their-growth`), the SECOND chapter of
the discrete-mathematics book. Three planned lessons (the last carries the chapter
synthesis). Whole-chapter swarm, one authoring agent per lesson, launched at most TWO
at a time (the six-at-once wave died twice; the filesystem, not the report, is truth
for timed-out seats — check the part files).

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 2.1 | dm-algorithms-as-objects | 2.1 | Algorithms as Objects | 01412 | [0,1,4,1,2] |
| 2.2 | dm-the-growth-of-functions-big-o-and-its-kin | 2.2 | The Growth of Functions: Big-O and Its Kin | 30242 | [3,0,2,4,2] |
| 2.3 | dm-the-complexity-census | 2.3 | The Complexity Census | 31242 | [3,1,2,4,2] |

All three keys from the ONE-REPEAT class (the distinct-digit pool is EXHAUSTED —
518 distinct keys shipped; scripts/dm1_key_census.ts is the census tool), all free
against the live registry, pairwise distinct.

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — re-logged at the rebuilt RUN 1 close)

Rosen 8e ch. 3 'Algorithms' (pseudocode, growth, complexity) as SCOPE register only;
OpenStax + GATE CS syllabus registers; the library's own siblings (aa ch.5 GP ground,
aa ch.6 counting, this book's ch.1 spine witnesses: the 2ⁿ census grown to 2²⁰ =
1,048,576, the Gauss 5050 pairing become an algorithm, the AP accumulator 3+7+⋯+39 =
210); the CS shelf's books by name for the deeper implementations.

## The spine world (engine-pinned: scripts/pins_dm2.py — 52 checks ALL GREEN)

The spine polynomial f(x) = 3x² + 7x + 2 (f(1) = 12 = 12·1² the k = 1 witness; f(10) =
372; the Θ sandwich 3x² ≤ f(x) ≤ 12x²); the search register [17, 23, 8, 41, 15, 29]
(41 → 4 comparisons, 29 → 6 = worst, 99 absent); the maximum register [7, 12, 3, 19,
8] (the story 7 → 12 → 12 → 19 → 19, n − 1 = 4); the ceiling-halving chain 100 → 50
→ 25 → 13 → 7 → 4 → 2 → 1 (7 = ⌈log₂ 100⌉); binary search's probe census (⌊log₂ n⌋
+ 1: 16 → 5, 100 → 7, 1000 → 10, 10⁶ → 20); bubble sort's n(n−1)/2 (10 on [5, 2, 8,
1, 9]; 45 at n = 10; 4,950 at n = 100); the hierarchy at n = 10 (3.32 / 33.22 / 100 /
1000 / 1024 / 3,628,800) and n = 20 (1,048,576 vs 400 vs 20!; the quotient 20!/2²⁰ =
2,320,196,159,531); the tractability wall (2⁵⁰ = 1,125,899,906,842,624 ns ≈ 13.0
days; 2⁶⁰ ≈ 36.53 years); the Collatz path of 6 (8 steps); 2¹⁰ = 1024 within 2.4% of
10³; log₂(50) = 5.6438562; the doubling law quartet.

## Seat plan (the ch.1 laws — see DM_CH01_MASTER_PLAN.md)

Every seat: ≥ 8 body figures + ≥ 3 solution figures (code-computed SVG, vivid palette
exact hexes, helpers prefixed dm20N, palette const dm20Nc — the cross-seat collision
law); ≥ 8,000 REAL words (aim 9,000–12,000); 15 exercises L1x2 L2x2 L3x3 L4x3 L5x3
L6x2; 5-item quiz on the pinned key; terms ≥ 8; formula cards 5–6; ≥ 2 tables;
algorithm blocks are this chapter's natural instrument; exam callouts (GATE CS — L5
exam-style); prerequisites pinned (dm201: ['dm-continuous-versus-discrete',
'dm-sets-functions-and-sequences-at-work']; dm202: ['dm-algorithms-as-objects',
'dm-sets-functions-and-sequences-at-work']; dm203: ['dm-algorithms-as-objects',
'dm-the-growth-of-functions-big-o-and-its-kin']).

## The whole-chapter cadence

specs spec-dm201..203.md; the swarm (two, then one); harness v-dm201.ts (the
v-dm101.ts pattern); assemble_dm2.py → ch-02.ts + book.ts chapter2 swap;
tsconfig.dm-ch02.json; the full gate battery (pins re-run, harness, scoped tsc,
eslint, SVG XML audit, lib:pack + lib:check, routes 200, VLM samples); ledgers + the
push attempt (a working token rides with the owner; the commits queue on the clean
chain).
