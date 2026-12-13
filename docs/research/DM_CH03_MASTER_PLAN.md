# DISCRETE MATHEMATICS — CHAPTER 3 MASTER PLAN (DM RUN 3, maths lane — the owner's whole-book directive)

> CLOSED COMPLETE 2026-12-14 — DM RUN 3: all three seats landed and gated.
> dm301 16,237 words (key 00213, seat A); dm302 15,019 words (key 00324,
> seat B — both parallel seats died at the context deadline but the staged
> saves held: complete files verified on the filesystem, all gates green
> on first check); dm303 16,471 words (key 00341, seat C — the derivation
> block added by the orchestrator to close the block census). Chapter total
> 47,727 words; 33 SVGs XML-audited clean; eaten-latex clean; harness
> v-dm301.ts 97/97; pins 51/51; scoped tsc 0; eslint 0; lib:pack +
> lib:check PASS (844 lessons, 6,464,525 words, pack v4); routes 200 ×3
> with the Fibonacci register and Hanoi rendering live; the ch-02
> overwrite incident (assemble_dm3 output path) repaired in-session —
> assemble_dm2 re-run byte-identical. Pushed on the working token.
> NEXT: DM RUN 4 — chapter 4 'Advanced Counting' (specs to bank; the
> pigeonhole at depth, generalized permutations, inclusion-exclusion,
> linear recurrences; Combinatorics owns the generating functions).

Recursion and Induction at Work (slug `recursion-and-induction`), the THIRD
chapter of the discrete-mathematics book. Three planned lessons (the last
carries the chapter synthesis). Whole-chapter swarm, one authoring agent per
lesson, launched at most TWO at a time (the standing law; the filesystem, not
the report, is truth for timed-out seats — check the part files).

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 3.1 | dm-recursive-definitions | 3.1 | Recursive Definitions | 00213 | [0,0,2,1,3] |
| 3.2 | dm-strong-induction-well-ordering-and-the-proof-census | 3.2 | Strong Induction, Well-Ordering and the Proof Census | 00324 | [0,0,3,2,4] |
| 3.3 | dm-recursive-algorithms-and-their-correctness | 3.3 | Recursive Algorithms and Their Correctness | 00341 | [0,0,3,4,1] |

All three keys from the ONE-REPEAT class (the distinct-digit pool is
EXHAUSTED — the census tool scripts/dm1_key_census.ts), all free against the
live registry, pairwise distinct.

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 5 'Induction and Recursion' (recursive definitions, strong
induction, recursive algorithms, program verification) as SCOPE register only;
OpenStax + GATE CS syllabus registers; the library's own siblings — this
book's ch.1 (the floor/ceiling quartet, the bit-string census 2ⁿ, the
Collatz path of 6 from 2.1), ch.2 (the probe census ⌊log₂ n⌋ + 1 now PROVED,
the tractability wall), Advanced Algebra's domino-principle lessons (the weak
induction ground this chapter industrializes — cross-referenced by book name
and lesson id), the CS shelf's books by name for the verification theory.

## The spine world (engine-pinned: scripts/pins_dm3.py — 51 checks ALL GREEN)

dm301: the factorial recursion (0! = 1 the base; 5! = 120 = 5·4·3·2·1); the
Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 with F10 = 55,
F12 = 144 and the ratio 55/34 = 1.6176471 (7dp) tending to φ =
1.6180339887; the Towers of Hanoi T(n) = 2T(n−1) + 1 with T(1) = 1, 3 disks
= 7 moves, 10 disks = 1023 = 2¹⁰ − 1, 20 disks = 1,048,575 = 2²⁰ − 1; the
recursive sum S(n) = S(n−1) + n with S(100) = 5050 (recursion meeting the
Gauss formula); the bit-string recursion b(n) = 2·b(n−1), b(0) = 1 → 1024
at n = 10; the set recursion generating the odds 1, 3, 5, 7, 9, 11; the
Collatz recursion recalled from 2.1 with its honest no-termination-proof
note.

dm302: the postage register — 4- and 5-cent stamps make every n ≥ 12 (12 =
4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, then n − 4 + one more 4), the
not-payable set {1, 2, 3, 6, 7, 11} with the Frobenius number 11; the
first-n-odds law 1+3+5+⋯+(2n−1) = n² (25 at n = 5, 100 at n = 10); the FTA
witnesses by strong induction (30 = 2·3·5, 60 = 2²·3·5, 360 = 2³·3²·5, 97
prime; the two-step decomposition 30 = 2·15 → 15 = 3·5); well-ordering as
the anchor (every nonempty set of nonnegative integers has a least element)
with the minimal-counterexample method named; polygon triangulation n − 2
(3 at n = 5, 8 at n = 10) with the interior-angle law (540°, 1440°); the
√2 = 1.4142136 descent recalled from 1.4.

dm303: merge sort's comparison law T(n) = 2T(n/2) + (n−1) with T(1) = 0 —
T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321, the
closed form n·log₂ n − n + 1 matching at every power of two; the iterative
factorial (4 multiplications, no stack) against the recursive (5 nested
calls — the stack cost); the recursive search (worst 6 on ch.2's register)
and recursive maximum (n − 1 = 4); the probe census from 2.3 now PROVED
(16 → 5, 100 → 7, 1,000,000 → 20); the interval variant high − low + 1 at
least halving per probe (the termination measure); the three-part
correctness pattern: precondition + invariant + variant.

## Seat plan (the ch.1/ch.2 laws — see DM_CH01_MASTER_PLAN.md)

Every seat: ≥ 8 body figures + ≥ 3 solution figures (code-computed SVG,
vivid palette exact hexes — ink #166534, mid #65a30d, green #16a34a, teal
#0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels
#fef3c7/#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5 —
helpers prefixed dm30N, palette const dm30Nc, font f30N;
the cross-seat collision law); ≥ 8,000 REAL words (aim 9,000–12,000); 15
exercises L1x2 L2x2 L3x3 L4x3 L5x3 L6x2; 5-item quiz on the pinned key;
terms ≥ 8; formula cards 5–6; ≥ 2 tables; algorithm blocks natural where
they fit (dm303 owns them); exam callouts (GATE CS — L5 exam-style);
prerequisites pinned (dm301: ['dm-sets-functions-and-sequences-at-work',
'dm-the-growth-of-functions-big-o-and-its-kin']; dm302:
['dm-recursive-definitions']; dm303: ['dm-recursive-definitions',
'dm-strong-induction-well-ordering-and-the-proof-census']).

## The whole-chapter cadence

specs spec-dm301..303.md; the swarm (two, then one); harness v-dm301.ts (the
v-dm201.ts pattern); assemble_dm3.py → ch-03.ts + book.ts chapter3 swap;
tsconfig.dm-ch03.json; the full gate battery (pins re-run, harness, scoped
tsc, eslint, SVG XML audit via scripts/svg_dump.ts + svg_audit_json.py, the
eaten-latex scan, lib:pack + lib:check, routes 200); ledgers + the push on
the working token after the close.
