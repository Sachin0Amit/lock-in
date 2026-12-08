# SEAT B BRIEF — macro-nia-deflator-arithmetic 'The Deflator Arithmetic' (1.2)

Read `docs/research/macroeconomics-ch01-wip/SPEC_CORE.md` FIRST — binding. Output: `part-macro1B.ts`, export
`lessonMacro1B: Lesson`, id `macro-nia-deflator-arithmetic`, number '1.2', title 'The Deflator Arithmetic', key [1,2,4,0,3],
prereq ['macro-nia-three-lenses'], sources ['ncert-12-macro-leec102','mospi-pe-fy2024-25','mospi-new-series-2022-23'], concepts 5-8, objectives 5.

OUTLINE (~6,300 words):
1. 'The rupee is a slippery ruler' — motivation: nominal totals mix quantity and price; the two-subscript trick (P×Q);
   Figure B1: nominal 330.68 vs real 187.97 twin bars — the gap IS the deflator's work.
2. 'Nominal, real and the deflator defined' — formal definitions (GDP at current vs constant prices; deflator =
   nominal/real × 100); derivation of the decomposition g_nominal ≈ g_real + g_deflator; the official decomposition
   1.098/1.065 − 1 = 3.10%; example run on the tea census (2,000/3,120/2,400/130 exactly; +20% real, +56% nominal);
   Figure B2: the tea economy price-quantity panel.
3. 'The official pair, base 2011-12' — FY25 PE nominal 330.68 (+9.8%) / real 187.97 (+6.5%) → deflator 175.92; what 175.92
   MEANS (prices ≈ 1.759× their 2011-12 selves); the FY24 comparators 301.23/176.51.
4. 'The new base changes the ruler, not the economy' — new series (27 Feb 2026, base 2022-23): SAE FY26 nominal 345.47
   (+8.6% over 318.07) / real 322.58 (+7.6%) → deflator 107.10; the 175.92-vs-107.10 contrast — levels are base-relative,
   growth rates travel; same-year level rewrite 330.68 → 318.07; Figure B3: the two-base deflator ladder.
5. 'The deflator against the CPI' — basket breadth (all domestic final production vs a fixed consumption basket incl.
   imports); weights that move vs weights frozen; the two-goods census: Laspeyres 110.0 vs Paasche 107.826 (quote 107.83),
   why the current-weight index sits lower when buyers dodge the dearer good; the deflator is Paasche-like/implicit;
   Figure B4: the two index families side by side.
6. 'Real rates and real quantities' — the Fisher turn: 8% nominal − 5% inflation → exact 2.86%, approximation 3%;
   real wage/real interest honesty; derivation: (1+n)/(1+i) − 1; callout warn: the approximation overshoots.
7. 'Exam register' — NCERT 2.4's nominal-vs-real + deflator lines; UGC NET unit 2; CUET numericals; summary roman list.

QUIZ (key [1,2,4,0,3]): Q1 idx1 (deflator formula), Q2 idx2 (tea deflator 130), Q3 idx4 (the base-change moral: levels base-relative),
Q4 idx0 (Paasche < Laspeyres here because buyers dodge the dearer good), Q5 idx3 (exact real rate 2.86% not 3%).
FIGURES: B1 nominal-vs-real twin bars · B2 tea panel · B3 two-base ladder (175.92 vs 107.10) · B4 Laspeyres-vs-Paasche panel.
SOLUTION FIGURES (3): S1 the 3.10% decomposition bar · S2 the two-goods index census (2,200/2,000 vs 2,480/2,300) ·
S3 the Fisher panel (8/5/2.86/3).

EXERCISES 15 (L1×2, L2×3, L3×3, L4×3, L5×2, L6×2): deflator computations on fresh censuses (self-contained fractions),
nominal→real conversions, decomposition back-solves, Laspeyres/Paasche on a two-good basket, Fisher exact-vs-approx (L5),
a base-rebase case study (L6). Steps-array solutions with `answer`.

HARNESS: same contract as seat A (recompute all pinned numbers; key [1,2,4,0,3]; census {L1:2,L2:3,L3:3,L4:3,L5:2,L6:2};
words ≥ 6,300; figures 4+3; palette/escape/minus/caret laws; prereq resolve).
