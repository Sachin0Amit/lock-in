# SPEC dm403 — Discrete Mathematics 4.3 "Linear Recurrence Relations" (DM RUN 4, seat C — the chapter synthesis close)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch04-wip/part-dm403.ts`**
Export `export const lessonDm403: Lesson`. **At least 4 STAGED SAVES** (marker protocol). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/dm-ch04-wip/spec-dm403.md (this file); /home/z/my-project/docs/research/DM_CH04_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm4.py (the dm403 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch03-wip/part-dm303.ts (THE house sibling — the chapter-synthesis close pattern); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-linear-recurrence-relations', number '4.3', title 'Linear Recurrence Relations', concepts: ['linear recurrence', 'the characteristic equation', 'distinct real roots', 'the repeated root', "Binet's formula", 'the closed form'], prerequisites ['dm-recursive-definitions', 'dm-the-growth-of-functions-big-o-and-its-kin'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm4.py's `dm403` section MUST appear exactly
The spine recurrence **aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5**: register **1, 5, 19, 65, 211, 665**; the characteristic **r² − 5r + 6 = 0** with roots **r = 2, r = 3**; the closed form **aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹** matching the whole register. The Fibonacci characteristic **r² = r + 1** with roots **φ = 1.6180339887** and **ψ = −0.6180339887**; **Binet's formula gives F₁₀ = 55** (the register recalled from 3.1). The repeated-root recurrence **aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4**: register **1, 4, 12, 32, 80**; the characteristic **(r − 2)²**; the closed form **aₙ = (1 + n)·2ⁿ**. The Hanoi recurrence closed by the method: **aₙ = 2ⁿ − 1, n = 10 → 1023** (the 3.1 law now earned by the machine). The method census: distinct real roots → **A·r₁ⁿ + B·r₂ⁿ**; repeated root → **(A + Bn)·rⁿ**.

## 3. STRUCTURE (the chapter-synthesis close)
(i) "The Method, Stated" — what a linear recurrence is (each term a fixed linear combination of the previous d terms); the characteristic equation defined; the census of cases: distinct real roots (the general solution A·r₁ⁿ + B·r₂ⁿ, constants from the initial conditions), the repeated root ((A + Bn)·rⁿ), the nonhomogeneous case named (a particular solution added — Hanoi's aₙ = 2aₙ₋₁ + 1 met as the warm-up, its 2ⁿ − 1 closed by the method); complex roots named forward honestly (the oscillating registers — trigonometry's book).
(ii) "The Spine Recurrence, Solved in Full" — aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 5: the register 1, 5, 19, 65, 211, 665 run by hand; the characteristic r² − 5r + 6 = (r − 2)(r − 3) = 0; the general solution A·2ⁿ + B·3ⁿ; the constants solved (A + B = 1, 2A + 3B = 5 → A = −2, B = 3); the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ checked at every station; the derivation as a derivation block.
(iii) "Fibonacci, Closed" — the characteristic r² = r + 1; the roots φ = 1.6180339887 and ψ = −0.6180339887; Binet's formula Fₙ = (φⁿ − ψⁿ)/√5; the check F₁₀ = 55; the 55/34 = 1.6176471 convergence of 3.1 now explained — the closed form IS the reason.
(iv) "The Repeated Root" — aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4: register 1, 4, 12, 32, 80; the characteristic (r − 2)²; why one root means one solution family and the n-multiplied second family; the closed form (1 + n)·2ⁿ checked at every station.
(v) "The Recurrences Census, Closed" — Hanoi revisited: aₙ = 2aₙ₋₁ + 1, the particular −1, aₙ = C·2ⁿ − 1, the initial a₁ = 1 → aₙ = 2ⁿ − 1 (n = 10 → 1023); the merge-sort recurrence named (2T(n/2) + n − 1 from 3.3 — the divide-and-conquer family); generating functions named forward (Combinatorics owns the deeper machine).
(vi) "The Chapter in One Page" — the synthesis census table (4.1 the guarantees — pigeonhole; 4.2 the corrections — inclusion-exclusion; 4.3 the dynamics — recurrences; with the witnesses per row) + the book map re-issued (ch.5 relations ahead; the CS shelf ahead).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, vivid palette exact hexes, helpers prefixed `dm403`, palette const `dm403c`, font const `f403`.
REQUIRED: F1 the method machine (recurrence → characteristic → roots → constants → closed form); F2 the spine register ladder (1, 5, 19, 65, 211, 665); F3 the characteristic factored ((r − 2)(r − 3) as the two-root picture); F4 the closed-form check (3ⁿ⁺¹ − 2ⁿ⁺¹ landing on every register value); F5 the Fibonacci spiral register with φ = 1.6180339887; F6 Binet's check at F₁₀ = 55; F7 the repeated-root ladder (1, 4, 12, 32, 80 against (1+n)·2ⁿ); F8 the chapter synthesis map (4.1 → 4.2 → 4.3 stations + the book ahead). Solution figures: a characteristic solved; a closed form checked at a new station; Hanoi closed by the method.

## 5. QUIZ (key [0,0,3,4,2] — PINNED 00342) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: characteristic roots, register values, closed-form identification); L6 research-flavoured (e.g. derive Binet's formula in full and prove it by strong induction; solve the Fibonacci-like recurrence aₙ = aₙ₋₁ + aₙ₋₂ with new initial conditions and verify).

## 7. LAWS — no carets in plain text (Unicode nⁿ, 2ⁿ, aₙ; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (linear recurrence, the characteristic equation, distinct roots, the repeated root, the closed form, the initial conditions, the particular solution, the homogeneous part); formula cards 5–6 (the method census, the distinct-roots solution, the repeated-root solution, Binet's formula, the Hanoi closure); ≥ 2 tables (the synthesis census REQUIRED); word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES
1. tsc — exit 0 (the standing command).
2. words ≥ 8000 (the standing bun command).
3. placeholder grep — empty.
4. SVG XML audit — zero parse errors.
5. Eaten-latex scan — clean.
Report: word count, body figures, solution figures, exercise census, quiz key, tsc result, pinned-number confirmation.
