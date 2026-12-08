# SEAT A BRIEF — macro-nia-three-lenses 'The Three Lenses' (1.1)

Read `docs/research/macroeconomics-ch01-wip/SPEC_CORE.md` FIRST — the part contract + pinned numbers are binding.
Output: `docs/research/macroeconomics-ch01-wip/part-macro1A.ts`, export `lessonMacro1A: Lesson`, id `macro-nia-three-lenses`,
number '1.1', title 'The Three Lenses', key [3,0,1,4,2], prereq ['fecon-the-circular-flow'],
sources ['ncert-12-macro-leec102','mospi-pe-fy2024-25','ugc-net-econ-syllabus'], concepts 5-8, objectives 5.

OUTLINE (headings → developed prose; ~6,600 words):
1. 'Why one number has three doors' — opening motivation: GDP as the economy's single final-expenditure total; the three
   doors (who spends it, who earns it, who adds value) must open onto the same room; circular flow preview.
2. 'The circular flow at depth' — households/firms, goods market + factor market, the four flows; leakages (S+T+M) against
   injections (I+G+X); formal definition callout; Figure B1: the two-sector/two-market circular flow with the four arrows.
3. 'Lens one — the value-added method' — formal definition (value added ≡ output − intermediate consumption); the
   double-count disease; example run (i)-(iii) on the three-firm chain farm 500/mill/bakery; Figure B2: the chain with VA
   bars 500/600/700; the output-sum trap 3,400 vs 1,800 and the 1,600 overcount; derivation: sum of VA ≡ value of final output.
4. 'Lens two — the expenditure method' — Y = C + I + G + NX; each component defined; our small economy 9,200 instance;
   the OFFICIAL Indian table (real, FY25): the seven-row identity summing to 1,87,96,955 crore incl. CIS + Valuables +
   Discrepancies −2,92,131 (the official formula line quoted); shares 56.5/9.1/33.7/1.7/1.4/21.6/22.5; NX −0.9%;
   Figure B3: the FY25 shares bar panel; callout exam: CUET/UGC-NET ask the identity and the shares.
5. 'Lens three — the income method' — wages/rent/interest/profit; the 1,800 instance; NDp at factor cost bridge to
   basic prices/market prices (one paragraph, cross-ref seat D); derivation: expenditure ≡ income ≡ value added.
6. 'The per-capita chain' — GDP → GNI → NNI (the official real chain 187.97/185.23/161.51 lakh crore; per-capita ₹1,33,501
   and ₹1,14,710; population 1,408 million); why GNI ≠ GDP (net factor income from abroad, one worked line).
7. 'The three-door theorem and its uses' — the equilibrium identity S+T+M = I+G+X derived from the doors; summary roman
   list; exam corner mapping NCERT 2.2 + UGC NET unit 2 lines.

QUIZ (key [3,0,1,4,2]): Q1 ans idx3 (sum of VA = final expenditure), Q2 idx0 (the 1,600 overcount), Q3 idx4 (NX −230 → Y 9,200),
Q4 idx1 (which is NOT a leakage — answer I), Q5 idx2 (per-capita chain order GDP→GNI→NNI). 5 options each, explains on all distractors.
FIGURES: B1 circular flow (two boxes, two markets, four labeled arrows) · B2 the three-firm chain VA stack (500/600/700 vs the 3,400 trap) ·
B3 FY25 expenditure shares bar panel (56.5/9.1/33.7/1.7/1.4/21.6/22.5/−1.6 — U+2212) · B4 the three-lens triangle converging on GDP.
SOLUTION FIGURES (3): S1 output-sum vs VA-sum twin bars (3,400 vs 1,800) · S2 the 9,200 expenditure arithmetic panel ·
S3 the income-split bars 900/240/180/480.

EXERCISES 15: L1×2, L2×3, L3×3, L4×3, L5×2, L6×2 — mix: VA arithmetic on new chains (all values pinned by simple fractions),
identity solving for the missing component, shares-to-levels conversions, a leakages=injections proof (L5/L6), a
three-lens reconciliation case (L6). Every solution a steps array with `answer`.

HARNESS (write in-file at the bottom, run with `bun docs/research/macroeconomics-ch01-wip/part-macro1A.ts` — it must print
ALL GREEN and exit 0): recomputes every seat-A number above from primitives; asserts the quiz key [3,0,1,4,2] (5 items, 5 options,
answer indices); asserts 15 exercises with level census {L1:2,L2:3,L3:3,L4:3,L5:2,L6:2} and steps-array solutions with answer fields;
counts words (strip SVG/KaTeX, count prose — target ≥ 6,600); counts body figures ≥ 4 + solution figures ≥ 3; asserts id/title/number/prereqs;
asserts palette hygiene (no #3f62../#365314../blue/indigo hexes, no '^' and no ASCII '-' as minus inside SVG text, U+2212 used);
asserts every TeX command in the source is double-backslashed (no lone \letter); asserts prerequisites resolve to written lessons.
