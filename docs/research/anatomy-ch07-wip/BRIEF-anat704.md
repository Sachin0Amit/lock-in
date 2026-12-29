# BRIEF anat704 — lesson 7.4 "The Critical-Period Receipt Priced Straight" (RUN 58, anatomy ch.7)

Read `docs/research/anatomy-ch07-wip/SPEC-CORE.md` FIRST — it binds everything below.

- id: `anat-the-critical-period-receipt-priced`  number: '7.4'
- title: `The Critical-Period Receipt Priced Straight`
- concepts (6-8): dizygotic, monozygotic, chorionicity, amnionicity, critical period, teratogen, thalidomide, fetal alcohol spectrum
- prerequisites: `['anat-the-arch-and-pouch-craft']` (7.3 — in ship order, WRITTEN at assembly)
- sources: `['moore-developing-human-register', 'langman-embryology-register', 'cdc-fasd-register', 'thalidomide-trust-register']`
- quiz key PINNED: **[2, 3, 4, 1, 4]**
- engine file: v-anat704.ts; part file: part-anat704.ts; helpers/palette prefix: **a74** (const a74 = {...}, f74 helpers).

## CONTENT OUTLINE (EVERY number pinned in pin_check_anat7.py section (D); recompute each in YOUR engine)
1. **Opening**: 7.3 finished the head's scaffolding; this closing lesson prices the two registers every clinic asks about — how twins come to be, and when the embryo is fragile. One paragraph: the chapter's receipt page.
2. **The twin census**: dizygotic ~2/3 of twins (engine: 0.70 >= 0.6667); monozygotic ~1/3 (engine: 1 - 0.70 = 0.30); dizygotic risk rises with maternal age and assisted reproduction (one honest paragraph). Figure F1: the twin-census bar (2/3 vs 1/3 with the shares pinned).
3. **The split ladder (the lesson's spine)**: MZ split timing -> the chorion-and-amnion consequence, FOUR rungs (engine: count 4, ordered 1 <= 3 <= 8 <= 13): days 1-3 (morula) -> dichorionic-diamniotic (~25-30% of MZ); days 3-8 (blastocyst/ICM) -> monochorionic-diamniotic — the MOST common (~65-70% of MZ); days 8-13 (bilaminar disc) -> monochorionic-monoamniotic (~1-2%); after day 13 -> conjoined (~1 per 50,000-100,000 births). Engine arithmetic: the shares sum ~100% (0.30 + 0.70 + 0.015 = 1.015 within tolerance); the share of ALL twins that is MC/DA-monozygotic = 0.30 x 0.70 = 0.21. Figure F2: the split ladder — four rungs with the day windows and the chorion/amnion house-drawings (two houses / one house two rooms / one house one room).
4. **The critical period**: weeks 3-8 post-fertilisation = organogenesis = maximum structural sensitivity (engine: 3 <= 8); week 3 = days 15-21, week 8 ends day 56 (engine: 3x7 = 21, 8x7 = 56); before week 3 the all-or-none law; after week 8 growth + functional defects, the CNS keeps going longest. Figure F3: the sensitivity curve across weeks 1-38 with the weeks 3-8 band shaded and the all-or-none / structural / functional zones labelled.
5. **The receipt priced straight (the agents)**: thalidomide — sensitive days 20-36 post-fertilisation (engine: 20 >= 15 and 36 <= 56, so the window sits INSIDE weeks 3-8), withdrawn 1961, ~10,000 affected worldwide, phocomelia the receipt; alcohol — fetal alcohol spectrum, the leading PREVENTABLE cause of intellectual disability, no safe threshold named; isotretinoin (a retinoid); warfarin (weeks 6-9, nasal hypoplasia); valproate (NTD risk ~1-2%, cross-referenced to 7.1's folate honesty); rubella (the early-weeks triad cataract + deafness + heart). The three teratogen principles: genotype + dose + timing (engine: count 3).
6. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the ladder walk (the four rungs with the share arithmetic walked); (b) the calendar conversion (weeks <-> days; the thalidomide window checked against the band); (c) the all-twins share arithmetic (0.30 x 0.70 = 0.21 embodied in a census walk).
7. **Exam corner** (tone 'exam'): NEET PG/FMGE/NEXT (the split ladder + the critical-period band), USMLE Step 1 (the teratogen-timing table), MCAT (the all-or-none logic).
8. Quiz (key [2,3,4,1,4]) + Exercises (15, 2/3/3/3/2/2; >= 3 solutions carry small SVGs — the ladder strip, the sensitivity band, the share bar).
9. **The chapter close in-prose**: one short closing section — the chapter's four lessons re-tallied (7.1 the tube + the folate receipt; 7.2 the heart's septation + the shunt flip; 7.3 the arch-and-pouch craft + the descent irony; 7.4 this receipt) and the ch.8 hand-off (the sectional-and-imaging correlate reads the FINISHED body — this chapter built it).

## FIGURE LAW
Body F1-F3 above; >= 3 solution SVGs. Vivid palette copied renamed a74/f74; SVG text PLAIN (minus U+2212, en dashes, no carets, no '*'); labels match the prose terms; strokes >= 1.2.
