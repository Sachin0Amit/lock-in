# BRIEF anat701 — lesson 7.1 "The Neural-Tube and the Folate Honesty" (RUN 58, anatomy ch.7)

Read `docs/research/anatomy-ch07-wip/SPEC-CORE.md` FIRST — it binds everything below.

- id: `anat-the-neural-tube-and-the-folate-honesty`  number: '7.1'
- title: `The Neural-Tube and the Folate Honesty`
- concepts (6-8): gamete census, blastocyst, bilaminar disc, primitive streak, gastrulation, neural plate, neuropore closure, neural tube defect
- prerequisites: `['anat-the-circle-and-the-stroke-register']` (WRITTEN — the ch.6 tail)
- sources: `['moore-developing-human-register', 'langman-embryology-register', 'mrc-vitamin-study-1991', 'cdc-folic-acid-register', 'openstax-anatomy-development']`
- quiz key PINNED: **[1, 3, 0, 0, 2]**
- engine file: v-anat701.ts; part file: part-anat701.ts; helpers/palette prefix: **a71** (const a71 = {...}, f71 helpers).

## CONTENT OUTLINE (EVERY number pinned in pin_check_anat7.py section (A); recompute each in YOUR engine)
1. **Opening**: ch.6 climbed into the skull; this chapter steps BACK to week one — every later structure the other chapters walked was once a flat plate of cells. One paragraph: the clinic meets the embryo at the start.
2. **The gamete registers**: diploid 46 = 23 pairs; gametes haploid 23 (engine: 46/2 = 23); sperm ~200-300 million per ejaculate; the oocyte ladder ~2,000,000 at birth -> ~400,000 at puberty (engine: 400k/2M = 0.20) -> ~400 ovulated (engine: 400/400,000 = 0.001 = 0.1%). Figure F1: the oocyte census ladder (a shrinking funnel with the three pinned counts and the two share-annotations).
3. **Week one, the journey**: fertilisation in the ampulla; morula ~day 3 at 12-16 cells; blastocyst ~day 5; implantation begins ~day 6-7, completed ~day 11-12 (engine: the window span 11.5 - 6.5 = 5.0 days).
4. **Week two, the week of twos**: the bilaminar disc (epiblast + hypoblast); trophoblast splits cytotrophoblast + syncytiotrophoblast; two cavities (amniotic + yolk sac) — the engine's 2+2+2 = 6 census. Figure F2: the bilaminar disc cross-section with the two layers, the two cavities and the two trophoblast layers labelled.
5. **Week three, gastrulation**: primitive streak ~day 15; the three germ layers (ectoderm, mesoderm, endoderm) and what each becomes (engine: count = 3).
6. **Neurulation, the lesson's spine**: neural plate ~day 18; fusion begins ~day 22 (cervical region); rostral neuropore closes ~day 25, caudal ~day 27-28 (engine: the spread 27.5 - 25 = 2.5 days); somites ~day 20 onward at ~3/day, ~42-44 pairs (engine: 4+8+12+5+5+8 = 42, +2 = 44). Figure F3: the folding plate — neural plate -> folds -> tube with both neuropore closure days pinned. Figure F4: the failure map — rostral failure = anencephaly, caudal failure = spina bifida (myelomeningocele), ~1 per 1000 births pinned.
7. **The folate honesty (the receipt priced straight)**: MRC Vitamin Study 1991 — 4 mg/day -> 72% recurrence reduction (engine: 0.72); the public register 400 ug/day periconceptional -> up to ~70% first-occurrence reduction; the honesty: 72% is the TRIAL's recurrence number, ~70% the population register (engine: 0.72 > 0.70); the neural crest as the folds' fourth gift (one short section).
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the oocyte-share arithmetic (2M -> 400k -> 400: 0.20 then 0.001); (b) the closure-window arithmetic (day 25 rostral vs day 27-28 caudal; what a 2.5-day spread means for a closing tube); (c) the folate receipt (4 mg vs 400 ug: 10x the dose; 72% vs ~70%: the two registers' honest separation).
9. **Exam corner** (tone 'exam'): NEET PG/FMGE/NEXT (the closure-window + NTD-mapping questions), USMLE Step 1 (the folate receipt), MCAT (the germ-layer fate table).
10. Quiz (key [1,3,0,0,2]) + Exercises (15, 2/3/3/3/2/2; >= 3 solutions carry small SVGs — the oocyte funnel, the tube-closure timeline, the three-layer fate strip).

## FIGURE LAW
Body F1-F4 above; >= 3 solution SVGs. Vivid palette copied from the ch.6 exemplar renamed a71/f71; SVG text PLAIN (minus U+2212, en dashes, no carets, no '*'); labels match the prose terms; strokes >= 1.2.
