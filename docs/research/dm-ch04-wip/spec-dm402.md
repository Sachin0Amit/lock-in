# SPEC dm402 — Discrete Mathematics 4.2 "Inclusion–Exclusion and Derangements" (DM RUN 4, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch04-wip/part-dm402.ts`**
Export `export const lessonDm402: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES** (marker protocol). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH04_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm4.py (the dm402 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch03-wip/part-dm302.ts (THE house sibling); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-inclusion-exclusion-and-derangements', number '4.2', title 'Inclusion–Exclusion and Derangements', concepts: ['inclusion-exclusion', 'the alternating census', 'surjections', 'derangements', 'the hat-check problem', "Euler's totient"], prerequisites ['dm-the-pigeonhole-principle-at-depth', 'dm-sets-functions-and-sequences-at-work'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm4.py's `dm402` section MUST appear exactly
The ch.1 census recalled: **22 + 18 − 9 = 31**. Divisible by 3 or 5 in 1..100: **33 + 20 − 6 = 47**. The triple law: **50 + 33 + 20 − 16 − 10 − 6 + 3 = 74** (divisible by 2, 3 or 5 in 1..100). The surjection count from a 6-set onto a 3-set: **3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540**. The derangement register: **!3 = 2, !4 = 9, !5 = 44, !6 = 265**; the hat-check proportion **!6/6! = 0.3680556** tending to **1/e = 0.3678794**. The totient by inclusion-exclusion: **φ(12) = 4, φ(60) = 16, φ(360) = 96**. The two-set law |A ∪ B| = |A| + |B| − |A ∩ B|; the three-set law singles − pairs + triple (the alternating census).

## 3. STRUCTURE
(i) "The Overlap Correction" — why naive addition overcounts; the two-set law derived (the union census); the ch.1 witness 22 + 18 − 9 = 31 recalled as this lesson's anchor; the Venn machine drawn.
(ii) "The Alternating Census" — the three-set law derived (singles − pairs + triple); the n-set law stated (the alternating sum); the pinned computation: divisible by 2, 3 or 5 in 1..100 = 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the 3-or-5 register 33 + 20 − 6 = 47 as the warm-up.
(iii) "Surjections, Counted" — onto functions by inclusion-exclusion: onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + ⋯; the pinned witness 6 → 3: 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540; the connection to Stirling numbers named forward (Combinatorics owns the deeper ground).
(iv) "Derangements: the Hat-Check Problem" — the derangement defined (no fixed point); the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 computed by the formula !n = n!·Σ(−1)ᵏ/k!; the hat-check story told honestly; the proportion !6/6! = 0.3680556 tending to 1/e = 0.3678794 (the limit named honestly — Real Analysis owns the destination).
(v) "The Totient, Counted" — φ by inclusion-exclusion: φ(n) = n·∏(1 − 1/p) over the prime factors; the witnesses φ(12) = 4, φ(60) = 16, φ(360) = 96; the coprime reading; the connection to Number Theory named (that book owns the deep ground).
(vi) "The exam shape" — the GATE CS callout (union counts, the alternating law, derangement values — L5 exam-style); the chapter-arc naming (4.3 the recurrences that count the same objects by other means).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, vivid palette exact hexes, helpers prefixed `dm402`, palette const `dm402c`, font const `f402`.
REQUIRED: F1 the two-set Venn with the overlap subtracted; F2 the three-set Venn with the alternating census colour-coded; F3 the divisibility register (1..100 grid, 3s, 5s, the 15s double-counted); F4 the surjection machine (6 → 3, the 540 count built from 729 − 192 + 3); F5 the derangement register (!3 through !6 as counted arrangements); F6 the hat-check story (6 hats, the 265 wrong-ways against 720 total); F7 the proportion curve (!n/n! falling to 1/e = 0.3678794); F8 the totient machine (φ(12) = 4: {1, 5, 7, 11} among 1..12). Solution figures: a union count verified; a derangement listed; a totient computed.

## 5. QUIZ (key [0,0,3,1,4] — PINNED 00314) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: union counts, derangement values); L6 research-flavoured (e.g. prove the derangement formula !n = n!·Σ(−1)ᵏ/k! by inclusion-exclusion on the fixed points; prove the surjection formula).

## 7. LAWS — no carets in plain text (Unicode 3⁶, n! fine; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (inclusion-exclusion, the alternating census, surjection, derangement, the hat-check problem, the fixed point, Euler's totient, coprime); formula cards 5–6 (the two-set law, the n-set alternating law, the surjection formula, the derangement formula, the totient product); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES
1. tsc — exit 0 (the standing command).
2. words ≥ 8000 (the standing bun command).
3. placeholder grep — empty.
4. SVG XML audit — zero parse errors.
5. Eaten-latex scan — clean.
Report: word count, body figures, solution figures, exercise census, quiz key, tsc result, pinned-number confirmation.
