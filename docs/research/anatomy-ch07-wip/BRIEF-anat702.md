# BRIEF anat702 — lesson 7.2 "The Heart's Septation Registers" (RUN 58, anatomy ch.7)

Read `docs/research/anatomy-ch07-wip/SPEC-CORE.md` FIRST — it binds everything below.

- id: `anat-the-hearts-septation-registers`  number: '7.2'
- title: `The Heart's Septation Registers`
- concepts (6-8): heart tube, looping, endocardial cushions, septum primum, foramen ovale, aorticopulmonary septum, tetralogy of Fallot, ductus arteriosus
- prerequisites: `['anat-the-neural-tube-and-the-folate-honesty']` (7.1 — in ship order, WRITTEN at assembly)
- sources: `['moore-developing-human-register', 'langman-embryology-register', 'statpearls-cardiac-septation', 'cdc-chd-register']`
- quiz key PINNED: **[0, 4, 2, 0, 1]**
- engine file: v-anat702.ts; part file: part-anat702.ts; helpers/palette prefix: **a72** (const a72 = {...}, f72 helpers).

## CONTENT OUTLINE (EVERY number pinned in pin_check_anat7.py section (B); recompute each in YOUR engine)
1. **Opening**: 7.1 built the tube that will become the brain; this lesson follows the beat. One paragraph: the heart is the first organ to work — its register is the clinic's most-examined embryology.
2. **The tube and its first beat**: cardiogenic cords days 18-19; paired tubes fuse ~day 22; beating begins ~day 22-23 (engine: 22 <= 22.5 <= 23); the five segments (truncus arteriosus, bulbus cordis, primitive ventricle, primitive atrium, sinus venosus — engine: count 5); looping days 23-28. Figure F1: the heart-tube segments in a row, then the U-loop drawn with the day windows pinned.
3. **The atrial septum's two-door craft**: septum primum grows toward the cushions (end of week 4); ostium primum never seals solidly — perforations coalesce into the ostium secundum; the septum secundum's thick fold; the foramen ovale = the OFFSET OVERLAP (the secundum's edge over the primum's floor); at birth the pressure flip closes it functionally, anatomical fusion commonly within the first year. Figure F2: the two-septum window — primum + secundum drawn with the overlap marked, the fetal arrows (right-to-left) and the birth flip.
4. **The cushions and the ventricular wall**: endocardial cushions fuse ~week 5 (the AV septum; AVSD's Down's association); muscular IV septum from the floor week 4; the membranous part completed by cushions + bulbar ridges by week 7's end (engine: the week numbers 5, 4, 7).
5. **The CHD census (the clinic's receipt)**: CHD ~1% of live births (engine: 10/1000 = 0.01); VSD the most common, ~25-30% of the CHD pool, the MEMBRANOUS subtype the most common VSD. Figure F3: the septation-defect map — where each defect sits on the finished four-chambered heart (primum/secundum ASD, AVSD, muscular + membranous VSD, TOF's four).
6. **The outflow tract's spiral**: the aorticopulmonary septum spirals weeks 5-7, neural crest migrates; non-spiral -> TGA; unequal division -> tetralogy of Fallot (engine: the FOUR features — pulmonary stenosis, overriding aorta, VSD, RVH — count 4); TOF the most common cyanotic CHD.
7. **The ductus arteriosus (the shunt flip)**: from the LEFT 6th arch distal part; functional closure ~10-15 hours after birth (engine: 10 <= 12.5 <= 15 and 15 < 24); anatomical closure weeks 1-3 -> ligamentum arteriosum (engine: 1x24x7 = 168, 3x24x7 = 504); the three fetal shunts named (ductus venosus, foramen ovale, ductus arteriosus — engine: count 3).
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the first-beat ladder (day 18-19 -> 22 -> 22-23 -> looping 23-28, each window checked); (b) the ductus-hours conversion (10-15 h under half a day; 1-3 weeks = 168-504 h; why the flip is fast functionally and slow anatomically); (c) the CHD census arithmetic (1% of live births; VSD's ~25-30% share; TOF's four features counted).
9. **Exam corner** (tone 'exam'): NEET PG/FMGE/NEXT (the septation-defect map), USMLE Step 1 (the shunt flip + the TOF four), MCAT (the pressure-flip logic).
10. Quiz (key [0,4,2,0,1]) + Exercises (15, 2/3/3/3/2/2; >= 3 solutions carry small SVGs — the two-door window, the shunt-flip strip, the TOF-four panel).

## FIGURE LAW
Body F1-F3 above; >= 3 solution SVGs. Vivid palette copied renamed a72/f72; SVG text PLAIN (minus U+2212, en dashes, no carets, no '*'); labels match the prose terms; strokes >= 1.2.
