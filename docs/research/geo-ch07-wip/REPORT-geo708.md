# REPORT — geo708 (Task 2-e, seat geo708, run 136)

Lesson **7.8 — 'The Nine-Point Circle and Euler's Line'** (the circle book's closing lesson)

## Output files (the only files touched)

1. `docs/research/geo-ch07-wip/part-geo708.ts` — the part (palette `c78` slate, `geo78*` helpers, 7 sections, 10 body figures, 3 Illustrations, census + register tables, 5 formula cards, 10 terms, quiz, 15 exercises with 3 solution figures, APPEND TAIL marker in place).
2. `docs/research/geo-ch07-wip/v-geo78.ts` — verify-first ENGINE + PIN harness (engine recomputes every pinned number on the witness triangle A(0,0), B(6,0), C(2,4) by brute force BEFORE any prose is trusted; pins audit the part; staged-seat tolerant of a missing part).
3. `docs/research/geo-ch07-wip/REPORT-geo708.md` — this report.

## Scores

- **Engine: 40 pass, 0 fail** (E01–E40: the altitude slopes and H(2,2); the bisectors, O(3,1) and R = √10 = 3.1622777 three ways; G(8/3, 4/3) with the t = 2/3 median seat; the Euler vectors OG = (−1/3, 1/3) and GH = (−2/3, 2/3) = 2 × OG with the 1 : 2 ratio, H = 3G − 2O and |GN| = √2/6; the three families of nine points computed from their definitions; N(2.5, 1.5) with the nine-fold distance² 2.5 census; both homothety engines landing on the same circle; the reflections P_A(4,4), P_B(0.4, 2.8), P_C(2,−2) on the circumcircle with the feet as their homothety images; the second triangle A(0,0), B(4,0), C(1,3) full census at distance² 1.25; the equilateral collapse (six distinct points at distance² 1/3); the right-triangle case (five distinct points at distance² 1.5625, |OH| = R); the Feuerbach witness (r = 1.4880039, |NI| = 0.0931350 = R/2 − r, all three excircle tangencies |N−I_ex| = R/2 + r_ex); the exercise and quiz witnesses; and seven true-to-scale figure seats in pixel space).
- **Pins: 46 pass, 0 fail** (P01–P20 incl. quiz-key [4,2,1,0,3], 15 exercises L1–L6 with full step solutions, ≥9 body + ≥3 solution figures, SVG hygiene (role/aria/viewBox, plain text, U+2212 minus, c78 hexes, strokes ≥ 1.2, fonts 11–14.5, no label clipping), math-span laws (no \qquad, no $$, no raw TeX, plain headings), identity/title with U+2019, sources, prerequisites, concepts, words-field omission, 3+ examples ≥ 4 steps, 2 derivations, exam callout, both tables).
- `bun run docs/research/geo-ch07-wip/v-geo78.ts` → **TOTAL: 86 pass, 0 fail, exit 0**.
- Master pin engine unchanged: `python3 scripts/pin_check_geo135.py` → **ALL 65 PINS GREEN** (the 708 block 708-01..708-14 reproduced exactly).

## Word count

`countLessonWords(lessonGeo708)` = **10,326** (floor 8,000; target ~10,000–11,000 met).

## Figures

- **Body figures: 10** (F1 three-centres assembly with legend; F2 the altitude machine with the two slopes and three right-angle marks; F3 the circumcentre with both bisectors, the circumcircle arc and the three √10 radii; F4 Euler's line with the OG/GH vectors and 1 : 2 ratio ticks; F5 the vector identity H = 3G − 2O as origin-anchored arrows; F6 the nine points in three colour families with the dashed nine-point circle; F7 the nine-point circle R/2 vs the circumcircle R; F8 the homothety proof with both image routes; F9 the generalization register in three panels (second triangle / equilateral collapse / right triangle); F10 Feuerbach with incircle, three excircles, four tangency points and an ×8 zoom inset at the Feuerbach point) — all code-computed SVG, all referenced by name in prose.
- **Solution figures: 3** (the find-the-centres drill on the right triangle A(0,0), B(6,0), C(0,4) in the L4 exercise; the Euler-ratio chase with the four audited lengths in the L5 exercise; the second-triangle census fully solved in the L3 exercise) — 0 in examples, 3 in exercises.
- True-to-scale law honoured in pixel space and engine-checked: E34 (F6: the drawn circle at pixel radius (√10/2)·62 = 98.0306 passes through all nine drawn points), E35 (F7: R_pix = 183.4121, (R/2)_pix = 91.7061, nine points on the small circle), E36 (F4: O, G, H pixels collinear with pixel ratio exactly 1 : 2), E37 (S3: radius (√5/2)·72 = 80.4984 through all nine), E38 (F10: |NI|_pix = (R/2 − r)·27 exactly, |NI_A|_pix = (R/2 + r_A)·27), E39 (S1: radius (√13/2)·58 = 104.5609 through the five distinct points), E40 (F9 panels 1 and 3). Labels placed with ≥ 3 px clearance from every stroke; no viewBox clipping.

## Quiz key

**[4, 2, 1, 0, 3]** — verified pairwise-distinct, legal, item 1 carries five options. Tokens pinned in the correct options: '(2, 2)', '2 : 1', '1 : 2', 'R/2', '(2.5, 1.5)'.

## Sections landed

1. Three centres, one triangle: the promise paid (7.1's debt named; the three-centres definition callout; F1)
2. The witness computation: finding H, O and G (slope machine altitudes → H(2,2); bisectors → O(3,1) with R = √10 three ways; the average formula with the t = 2/3 median audit; Illustration 1; F2, F3)
3. Euler's line: the collinearity and the ratio 1 : 2 (vectors OG, GH; median-homothety derivation → H = 3G − 2O; Illustration 2; F4, F5)
4. The nine points: three families of three (side midpoints, altitude feet by projection, Euler midpoints; the feet/Euler-midpoint and centroid-inside warn callout; F6)
5. The nine-point circle: N, the radius R/2, and the machine check (nine-fold census Illustration 3 + census table; two-homothety derivation with the reflection engine; nine-point theorem callout; the medial/orthic triple-circumcircle reading; F7, F8)
6. The generalization register: another triangle, the collapses (second triangle A(0,0), B(4,0), C(1,3) full rerun; register table with the equilateral and right rows; the witness-method epistemology; F9)
7. The outer register: Feuerbach stated, and the doors out (seven-decimal incircle and excircle tangencies; Feuerbach theorem callout with proof deferred to the trigonometry book; exam corner; the three doors; closing ledger; F10)
+ formula cards (5: Euler ratio; vector identity; nine-point centre; nine-point radius; the two homotheties), terms (10 incl. the eight pinned), quiz (5, key [4,2,1,0,3]), exercises (15: L1×2, L2×3, L3×3, L4×3, L5×2, L6×2, full Cengage step chains, 3 with solution figures).

## Pins re-derived / catches

All 14 master pins (708-01..708-14) reproduce exactly — **no pinned number deviated**. Engine catches during staging, all fixed to the engine's value (none touched a pin):

1. **Right-triangle nine-point centre** (development truth-sheet): N for the 3-4-5 triangle A(0,0), B(4,0), C(0,3) was first hand-written as (1.25, 0.75); the engine's N = (O + H)/2 = (1, 0.75) is the truth (squared distance 1.5625 = 25/16 for all five distinct points). Prose, table and figure written to the engine's value.
2. **Altitude-second-point reflections**: P_A/P_B/P_C were first approached by a buggy line-circle bisection; replaced by the reflection engine (reflect H in each side line), which lands exactly on the circumcircle — P_B = (0.4, 2.8) = reflection of H in AC, with the feet as midpoints of H and P. The reflection route is what the derivation and Exercise 13 now teach.
3. **E01 slope bookkeeping**: the first engine assertion conflated AB-horizontal with BC (BC has slope −1, so the altitude from A has slope +1); the check now reads all four slopes (AC = 2, alt-from-B = −1/2, AB = 0 → alt-from-C vertical, BC = −1 → alt-from-A = +1).

Also re-derived by the engine (values printed in prose): √10 ≈ 3.1622777; √10/2 ≈ 1.5811388; √2/3 ≈ 0.4714045; 2√2/3 ≈ 0.9428090; √2 ≈ 1.4142136; √2/6 ≈ 0.2357023; √5 ≈ 2.2360680 and √5/2 ≈ 1.1180340; 1/√3 ≈ 0.5773503 and 2/√3 ≈ 1.1547005; √13 ≈ 3.6055513 and √13/2 ≈ 1.8027756 with foot (24/13, 36/13) = (1.8462, 2.7692); 2√13 ≈ 7.2111026, 2√13/3 ≈ 2.4037009, 4√13/3 ≈ 4.8074017, √13/3 ≈ 1.2018504; the Feuerbach ledger r = 1.4880039, I = (2.4076409, 1.4880039), |NI| = R/2 − r = 0.0931350, |NI_A| = 6.5652709, |NI_B| = 4.9215621, |NI_C| = 7.3936980, Feuerbach point (0.9320, 1.2963).

## Discipline notes

- Staged seat honoured: v-geo78.ts engine went green (40/40) BEFORE any prose existed; the part was saved skeleton-first (palette + helpers + figures + shell with the APPEND TAIL marker), then sections landed in stages with the harness re-run after every stage — valid TypeScript at each save (the staged run showed exactly the expected not-yet-written pin failures at each step).
- Every number in the prose was copied from engine/truth-sheet output; the engine wins, and the three catches above were prose-side fixes only.
- Original content only; house voice (reasons before results, every number earned); prose math inline $...$ only; SVG text plain with U+2212 minus.
- No other part/v/spec/report file, no ch-0*.ts, no book.ts, no scripts modified; no git commits.
