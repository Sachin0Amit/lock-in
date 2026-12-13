# SPEC dm202 — Discrete Mathematics 2.2 "The Growth of Functions: Big-O and Its Kin" (DM RUN 2, seat B; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch02-wip/part-dm202.ts`**
Export `export const lessonDm202: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES** (palette + helpers + opening first, ending with `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` before `  ],\n}`; Edit-append later sections above the marker). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH02_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm2.py (the dm202 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-the-growth-of-functions-big-o-and-its-kin', number '2.2', title 'The Growth of Functions: Big-O and Its Kin', concepts: ['big-O', 'big-Omega', 'big-Theta', 'witness constants C and k', 'the growth hierarchy', 'the leading-term law'], prerequisites ['dm-algorithms-as-objects', 'dm-sets-functions-and-sequences-at-work'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm2.py's `dm202` section MUST appear exactly
The spine polynomial **f(x) = 3x² + 7x + 2**: **f(1) = 12 = 12·1² exactly** (the k = 1 witness), **f(10) = 372**, and the certificate **3x² + 7x + 2 ≤ 12x² for all x ≥ 1** (since 7x ≤ 7x² and 2 ≤ 2x²) — big-O with **C = 12, k = 1**. The Ω certificate: **3x² ≤ 3x² + 7x + 2** for x ≥ 0 (C = 3) — hence **Θ(x²)** via the sandwich 3x² ≤ f(x) ≤ 12x². The log census: **log₂(1024) = 10**, **log₂(1,048,576) = 20**, and **2¹⁰ = 1024 within 2.4% of 10³**. **√50 = 7.0710678** (7dp). The hierarchy at n = 10: **log₂ 10 ≈ 3.32, n log n ≈ 33.22, n² = 100, n³ = 1000, 2ⁿ = 1024, n! = 3,628,800**. At n = 20: **2²⁰ = 1,048,576, n² = 400, 20! = 2,432,902,008,176,640,000**, quotient **20!/2²⁰ = 2,320,196,159,531** (the factorial dwarfs the exponential). **log₂(50) = 5.6438562** (7dp), **50·log₂(50) = 282.1928095** (7dp). The leading-term law: **(7n³ + 2n²)/n³ = 7 + 2/n exactly, the gap 2/n halving as n doubles**. The sum rule witness: f + (x² + x) = **4x² + 8x + 3 ≤ 24x²** (C = 24 = 12 + 12), **(f + g)(10) = 372 + 110 = 482**. The product rule: **x²·x³ = x⁵** (exponents add).

## 3. STRUCTURE
(i) "Why Step Counts Need a Scale" — the handoff from 2.1: the counts are functions of n; machines differ, growth does not — the census metaphor made precise.
(ii) "Big-O, Defined Honestly" — the formal definition (f(x) is O(g(x)) iff ∃ constants C, k with |f(x)| ≤ C|g(x)| for x > k) + symbolic Thus-line; the spine polynomial's certificate worked in FULL (the 7x ≤ 7x², 2 ≤ 2x² argument); the definition-callout + a warn (O is an UPPER bound, not equality; "f is at worst of the order of g").
(iii) "The Kin: Ω and Θ" — big-Ω (lower bound) and big-Θ (exact order) defined formally; the sandwich 3x² ≤ f ≤ 12x²; the theorem callout: f = Θ(g) iff f = O(g) AND f = Ω(g).
(iv) "The Hierarchy" — the census 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!: the reference TABLE (the n = 10 and n = 20 pinned rows) + the growth-chart figure; the 2.4% kilo note; the factorial explosion.
(v) "The Arithmetic of Growth" — the sum rule, the product rule, the leading-term law (the 7 + 2/n gap halving); polynomial growth classified by degree; the honest note that asymptotics IGNORE constants deliberately.
(vi) "The exam shape" — GATE CS callout (find O/Ω/Θ of a given polynomial; order a list of functions; the log-trick items — L5 exam-style); the chapter-arc naming (2.3 the census puts the classes to work on real algorithms).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm202`, palette const `dm202c` (NOT `dm`), font const `f202`.
REQUIRED: F1 the certificate picture (f(x) = 3x² + 7x + 2 drawn against 12x² and 3x² — the sandwich cone); F2 the definition machine (the C, k gate: beyond k, the bound holds); F3 the log ladder (log₂ 1024 = 10 rungs); F4 the growth hierarchy chart (the eight classes as curves on one grid, log scale honest — the census table as picture); F5 the factorial wall (2²⁰ vs 20! bars, true-to-scale with the quotient callout); F6 the leading-term law (the 7 + 2/n gap halving picture); F7 the sum-rule machine (two O(x²) functions adding to O(x²), C = 24); F8 the sandwich cone zoomed (the Θ sandwich: 3x² below, 12x² above, f between). Solution figures: the k = 1 witness verified at x = 1; the hierarchy row at n = 10 computed; a bound checked at a specific x.

## 5. QUIZ (key [3,0,2,4,2] — PINNED 30242) — 5 × 5; explains refute with the certificates.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (e.g. prove n! = O(nⁿ) by pairing each factor with n; prove 2ⁿ = O(n!) honestly).

## 7. LAWS — no carets in plain text (x², 2ⁿ, 2²⁰, 10³ Unicode; n^{k+1} etc. in $...$); minus U+2212; formal definitions + Thus-lines; terms ≥ 8 (big-O, big-Omega, big-Theta, witness constants, the growth hierarchy, the leading-term law, asymptotics, the sandwich); formula cards 5–6 (the O/Ω/Θ definitions, the sum rule, the product rule, the hierarchy census, the leading-term law); ≥ 2 tables (the n = 10/n = 20 hierarchy rows REQUIRED); word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch02-wip/part-dm202.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm202} = await import('./docs/research/dm-ch02-wip/part-dm202.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm202))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch02-wip/part-dm202.ts` — empty.
Report: word count, body figures, solution figures, exercise census per level, quiz key, tsc result, pinned-number confirmation.
