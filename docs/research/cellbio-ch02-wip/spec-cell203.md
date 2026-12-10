# SPEC cell203 — lesson 2.3 "Attachment and Motion" (EXAM-GAP LANE RUN 11, cell-biology ch.2)

You are authoring agent cell203 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch02-wip/v-cell203.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/cellbio-ch02-wip/part-cell203.ts` — the lesson object (export const lessonCell203: Lesson), >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-cell203.ts` ALL GREEN before any prose). Then `part-cell203.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell203.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/pin_check_cell201.py` (THE PIN REGISTER — 123/123 GREEN; the 2.3 section + the whole-book laws are YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch01-wip/part-cell101.ts` + `v-cell101.ts` (the SAME BOOK's exemplars — house voice, the palette block you copy VERBATIM renamed c23/f23, helpers prefixed cell2C; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/docs/research/stat-ch03-wip/v-stat301.ts` (the newest harness contract — engine-wins-over-spec discipline, the census shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-attachment-and-motion'`, `number: '2.3'`, `title: 'Attachment and Motion'`
- `concepts` (5-8): glycocalyx, capsule, slime layer, fimbriae, pilus, pilin, flagellin, run-and-tumble
- `prerequisites: ['cell-the-wall-and-the-gram-stain']` (2.2 — the wall first, then what hangs off it)
- `sources: ['berg-motility-register', 'prescott-microbiology-census', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: [3, 3, 0, 1, 4] (exactly 5 items, 5 options each, explain >= 40 chars each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_cell201.py)
1. **Opening motivation**: the wall priced (2.2); this lesson prices everything that hangs OUTSIDE it — the surface's sticky and swimming apparatus, the parts the exam boards quote line-for-line from NCERT. The chapter's shared census cell returns: E. coli, a rod 0.5 um x 2 um.
2. **The glycocalyx** (definition callouts): the outermost coating. Two forms: the CAPSULE — organized, firmly attached (definition callout); the SLIME LAYER — unorganized, loose. The capsule's register: Streptococcus pneumoniae's polysaccharide capsule with 90+ serotypes, the quellung reaction (the swelling test that types it), antiphagocytic — the virulence honesty (the 1928 Griffith rough-smooth register named; the genetics book owns the transformation story — cross-reference, do not retell). The slime layer's craft: biofilms, the tooth plaque register. Figure F1: capsule against slime layer on the same wall.
3. **Fimbriae** (definition callout + the census): small bristle-like fibres, 3-10 nm wide, 100-500 per cell, shorter than flagella; the attachment function (host tissues, surfaces); the NCERT line priced (rocks in streams / host tissues). Figure F2: the appendage scale census — fimbriae, sex pilus, flagellum drawn to one scale with the nm labels.
4. **Pili** (definition callout): longer, fewer (sex pili 1-10 per cell), built of pilin subunits; the sex pilus as the conjugation bridge — F+ x F- named HERE, the full transfer arithmetic deferred to 2.4 (one sentence + cross-reference); type IV pili and the twitching motility (the grappling-hook walk). Lederberg & Tatum 1946 named in the historical callout.
5. **The flagellum** (the lesson's spine — definition callout + derivation): three parts: the filament ~20 nm thick of flagellin; the hook; the basal body. THE RING CENSUS (the exam's favorite): Gram-negative = FOUR rings (L, P, MS, C — the outer pair through the LPS and peptidoglycan, the inner pair the rotor); Gram-positive = TWO rings (MS, C — no outer membrane, no outer rings). Figure F3: both basal bodies side by side, rings labelled, one scale. The MOTOR (derivation 1): the MotA/MotB stator units conduct protons (H+); the torque is proton-motive-force driven; up to ~300 revolutions per second (the engine converts: 300 x 60 = 18,000 rpm); of the order of a thousand protons per revolution (the honest magnitude). The SPEED ledger: swimming ~20-30 um/s (pin 25); at the census cell that is 25/2 = 12.5 body lengths per second; a ~1-second run carries the cell ~25 um.
6. **Run-and-tumble** (insight callout + Figure F4): the switch law — counter-clockwise rotation bundles the filaments (the RUN, ~1 s); clockwise breaks the bundle (the TUMBLE, ~0.1 s); chemotaxis: an attractant lengthens the runs (the CheA/CheY relay named once, the signalling cascade deferred to ch.9 cell communication — cross-reference). Figure F4: the run-and-tumble path with the attractant gradient and the run/tumble legs drawn.
7. **The -trichous taxonomy** (the exam's matching table): monotrichous (one), amphitrichous (both ends), lophotrichous (tufts), peritrichous (all over); E. coli and Salmonella peritrichous; the table with one drawn example each (small SVG allowed inside the table's cell captions? NO — keep figures outside tables; the table lists + the F3 figure carries the shapes).
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) the motor conversion — rev/s to rpm (300 -> 18,000) and the body-lengths-per-second ledger (25/2 = 12.5, vs the human sprinter's ~5 body lengths/s framed honestly); (b) the run-and-tumble arithmetic — how a ~1 s run at 25 um/s spans ~25 um and why the tumble at ~0.1 s re-aims; (c) the appendage census — sorting fimbriae/pilus/flagellum by diameter, count and job.
9. **Exam corner** (tone 'exam'): NEET Unit I (fimbriae/pili/flagella NCERT lines; the ring census and the -trichous matching ride the medical entrances); NEET PG; A-Level/AP Bio; IB.
10. **Quiz** (5 MCQs, key [3,3,0,1,4]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the ring census chart, the body-length speed bar, the run/tumble strip).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose; NO caret in plain text — powers are Unicode superscripts or `$...$` KaTeX inside RichText fields only. H+ in SVG text is written H⁺ (Unicode superscript), never H^+.
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c23; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a terminal `answer`; derivation titles and step labels PLAIN.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones must include definition + exam + warn + insight across the lesson.
