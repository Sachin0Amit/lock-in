# SPEC cell405 — lesson 4.5 "Membrane Assembly and Protein Targeting" (EXAM-GAP LANE RUN 43, cell-biology ch.4 'The Endomembrane System')

You are authoring agent cell405 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch04-wip/v-cell405.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch04-wip/part-cell405.ts` — the lesson object (`export const lessonCell405: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.5 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell405.ts ALL GREEN before prose). Then part-cell405.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell405.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch04-wip/pin_check_cell401.py` (THE PIN REGISTER — ALL GREEN; your section pins YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/part-cell301.ts` + `v-cell301.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c45/f45, helpers prefixed cell4; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-03.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-membrane-assembly-and-protein-targeting'`, `number: '4.5'`, `title: 'Membrane Assembly and Protein Targeting'`
- `concepts` (5-8): signal peptide, signal recognition particle, Sec61 translocon, COPII, COPI, clathrin, KDEL retrieval, SNARE
- `prerequisites: ['cell-lysosomes-and-vacuoles']` (WRITTEN)
- `sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: **[0, 4, 2, 1, 0]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)
## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell401.py section (F); recompute each in your engine)
1. **Opening**: the whole system's traffic rules in one lesson — how a protein born at a free ribosome finds the ER, how vesicles bud and dock, and how the insulin molecule's 110 letters become the 51-residue hormone. The chapter's five stations closed into one map.
2. **The signal hypothesis** (definition callout — the lesson's spine): a NEW protein's N-terminus carries a signal peptide of 15-30 hydrophobic residues (PINNED window); the SRP (one 7SL RNA + six proteins, PINNED) grabs it mid-translation, pauses elongation, docks the ribosome at the ER's Sec61 translocon (PINNED name); translation resumes INTO the lumen. Blobel's 1999 Nobel (the register named). Figure F1: the signal handshake — free ribosome -> SRP capture -> docking -> resumed synthesis through Sec61, four stages with arrows.
3. **Insulin — the full arithmetic** (the worked spine): preproinsulin 110 aa; the 24-aa signal peptide cleaved -> proinsulin 86 aa (110-24 = 86, PINNED); the C-peptide's 35 residues excised -> insulin = A(21) + B(30) = 51 (21+30 = 51, 86-51 = 35, PINNED). Figure F2: the insulin chain arithmetic ladder (110 -> 86 -> 51 with the cleaved pieces labelled — the exam's classic).
4. **The coat census** (the traffic table): COPII buds ER->Golgi (anterograde, Sar1-GTP); COPI returns Golgi->ER (retrograde, Arf1-GTP, the KDEL/KKXX retrieval run); clathrin buds TGN->endosome and plasma-membrane endocytosis. Three families, three directions (PINNED). Figure F3: the three-lane traffic map — the ER and Golgi as two stations, the three coat lanes drawn with direction arrows and their cargo examples.
5. **Docking craft** (insight callout): v-SNARE/t-SNARE zippering fuses the vesicle; NSF untangles the zip for reuse; the retrieval tags — KDEL (luminal residents) and KKXX (membrane residents) — PINNED; the escape-and-fetch honesty of the whole system (sorting is statistical, retrieval makes it honest).
6. **The chapter's map closed** (terms): all five stations — envelope gates, ER workshops, Golgi sorting, lysosomal recycling, vesicular traffic — one table, one paragraph of synthesis; the exam's systems question pre-answered.
7. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the insulin arithmetic — the full 110/24/86/35/51 chain, each cut verified; (b) the SRP census — one 7SL RNA (~300 nt) + 6 proteins, the pause-and-dock timing hedged honestly; (c) the coat-direction logic — given a cargo named (ER resident / secreted enzyme / LDL particle), predict its coat and lane (three worked predictions).
8. **Exam corner** (tone 'exam'): NEET (the secretory path); MCAT (protein targeting — the signal hypothesis is a direct MCAT line); IBO (vesicular traffic's molecular cast); IB/A-Level/AP Bio.
9. **Quiz** (5 MCQs, key [0, 4, 2, 1, 0]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full steps-array solutions; >= 3 solutions carry small SVGs — the insulin ladder, the three-lane map, the SNARE zipper).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c45/f45); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2. NO blue (#2563eb family) / indigo — the DLD slate family only.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
- Exercises: 15 total, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a steps array ending in an answer; >= 3 of the solutions carry a small SVG.
