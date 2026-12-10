# SPEC cell201 — lesson 2.1 "The Nucleoid and the Ribosomes" (EXAM-GAP LANE RUN 11, cell-biology ch.2)

You are authoring agent cell201 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch02-wip/v-cell201.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/cellbio-ch02-wip/part-cell201.ts` — the lesson object (export const lessonCell201: Lesson), >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-cell201.ts` ALL GREEN before any prose). Then `part-cell201.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell201.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/pin_check_cell201.py` (THE PIN REGISTER — 123/123 GREEN; the 2.1 section + the whole-book laws are YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch01-wip/part-cell101.ts` + `v-cell101.ts` (the SAME BOOK's exemplars — house voice, the palette block you copy VERBATIM renamed c21/f21, helpers prefixed cell2A; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/docs/research/stat-ch03-wip/v-stat301.ts` (the newest harness contract — engine-wins-over-spec discipline, the census shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-nucleoid-and-the-ribosomes'`, `number: '2.1'`, `title: 'The Nucleoid and the Ribosomes'`
- `concepts` (5-8): nucleoid, supercoiling, nucleoid-associated proteins, DNA gyrase, 70S ribosome, 50S and 30S subunits, polysome, inclusion body
- `prerequisites: ['cell-the-two-electron-microscopes', 'cell-the-centrifuges-layers']` (both WRITTEN ch.1 lessons — the EM saw this ultrastructure, the centrifuge separated it)
- `sources: ['blattner-1997-ecoli-genome', 'bionumbers-ecoli-census', 'ncert-11-cell-unit-of-life', 'campbell-prokaryote-register']`
- quiz key PINNED: [2, 1, 0, 2, 3] (exactly 5 items, 5 options each, explain >= 40 chars each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_cell201.py)
1. **Opening motivation**: ch.1 priced the tools (the EM, the centrifuge); ch.2 opens the smallest complete cell. The chapter's shared reference cell: the E. coli census cell, a rod 0.5 um wide x 2 um long; cylinder-model volume pi x 0.25^2 x 2 ~ 0.3929 um^3 ~ 0.39 fL (1 um^3 = 1 fL — under half a femtolitre). Everything in this lesson lives inside that volume.
2. **The nucleoid** (definition callout): the gene region WITHOUT a membrane — the prokaryote's defining negative. The genome arithmetic (the lesson's spine derivation): 4,639,221 bp (Blattner et al. 1997, verbatim) x 0.34 nm/bp = 1,577,335.14 nm ~ 1.58 mm of DNA folded into a 2-um cell — a fold ratio of ~788.7 (say "about 790 times"). 4,288 protein-coding genes, 38% with no attributed function (the abstract's honesty). The folding machinery: negative supercoiling by DNA gyrase, the nucleoid-associated proteins (HU, IHF, H-NS, Fis) as the folding's hand-tools, the classic ~50-100 supercoiled loops/domains. Figure F1: the nucleoid layout — the looped chromosome, the NAP dots, the gyrase annotation.
3. **No nuclear membrane — the honest contrast**: what the absence costs and buys (coupled transcription-translation, the polysome consequence priced in section 5; the eukaryote's envelope deferred to ch.4). NCERT's line priced: one circular chromosome, naked (not enveloped).
4. **The 70S ribosome** (definition callout + THE census table): 70S = 50S + 30S; masses 2.5 / 1.6 / 0.9 MDa (the subunits add; the 50S is 64%, the 30S 36%); the rRNA census 16S 1,542 nt (30S), 23S 2,904 nt + 5S 120 nt (50S) — three rRNAs, 4,566 nt total; the protein census 21 (S1-S21) + 31-34 in the 50S; rRNA:protein ~ 65:35 by mass (about 2:1). Table: subunit / rRNA components / nt counts / protein count / mass share. Figure F2: the 70S ribosome anatomy drawn to scale with the two subunits and the rRNA/protein mass bar.
5. **The polysome** (insight callout): no nuclear membrane -> mRNA translated WHILE transcribed; several ribosomes on one mRNA (beads on a string). Figure F3: the polysome train. The growth-rate honesty: ~20,000 ribosomes per fast-growing cell, 15,000 at the 60-minute doubling, fewer when starving — ribosomes as the growth's budget.
6. **Inclusion bodies** (terms + list): the storage register — phosphate granules (volutin, metachromatic), glycogen, poly-beta-hydroxybutyrate (PHB), sulfur granules, gas vacuoles (the buoyancy craft of the water-column bacteria), magnetosomes (the compass of the magnetotactic bacteria). Figure F4: the inclusion-body gallery inside the census cell.
7. **The mesosome honesty** (warn callout): NCERT's vesicular infolding priced — the modern view (fixation artifact) said honestly beside the school ladder's line. Define, price, move on.
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) the genome arithmetic — bp to mm to fold ratio (the spine derivation as an Illustration too, every column shown); (b) the ribosome mass ledger — subunit masses as percentages, the rRNA/protein 65:35 split; (c) the growth budget — how 20,000 vs 15,000 ribosomes tracks the doubling time (arithmetic honest, order-of-magnitude framed).
9. **Exam corner** (tone 'exam'): NEET Unit I (the prokaryotic cell — nucleoid, 70S = 50S + 30S, polysome, inclusion bodies are direct NCERT lines); IB/A-Level/AP Bio cell structure; MCAT biological foundations.
10. **Quiz** (5 MCQs, key [2,1,0,2,3]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the bp-to-mm ruler, the ribosome mass-fraction bar, the fold-ratio ladder).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose; NO caret in plain text — powers are Unicode superscripts (10⁻³) or `$...$` KaTeX inside RichText fields only.
- TeX in TS strings DOUBLE-BACKSLASHED (`\\frac{...}{...}`); no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c21; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a terminal `answer`; derivation titles and step labels PLAIN (no $...$); result boxes carry math inside `$...$` in short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones must include definition + exam + warn + insight across the lesson.
