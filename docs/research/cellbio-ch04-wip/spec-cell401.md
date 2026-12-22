# SPEC cell401 — lesson 4.1 "The Envelope and Its Pores" (EXAM-GAP LANE RUN 43, cell-biology ch.4 'The Endomembrane System')

You are authoring agent cell401 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch04-wip/v-cell401.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch04-wip/part-cell401.ts` — the lesson object (`export const lessonCell401: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.5 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell401.ts ALL GREEN before prose). Then part-cell401.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell401.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch04-wip/pin_check_cell401.py` (THE PIN REGISTER — ALL GREEN; your section pins YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/part-cell301.ts` + `v-cell301.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c41/f41, helpers prefixed cell4; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-03.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-envelope-and-its-pores'`, `number: '4.1'`, `title: 'The Envelope and Its Pores'`
- `concepts` (5-8): nuclear envelope, nuclear pore complex, nucleoporin, nuclear localization signal, Ran-GTP gradient, nuclear lamina, importin, perinuclear space
- `prerequisites: ['cell-endocytosis-and-exocytosis']` (WRITTEN — the ch.3 tail)
- `sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: **[0, 2, 0, 4, 3]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)
## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell401.py section (B); recompute each in your engine)
1. **Opening**: ch.3 priced the membrane as the cell's boundary; now the eukaryote's defining complication — the nucleus is itself walled, and the wall's gates are the chapter's subject. The endomembrane system is introduced as the cell's internal logistics network (one paragraph, the map of the five stations this chapter walks).
2. **The envelope's architecture** (definition callout): two membranes fused at the pores; the perinuclear space (~30-50 nm) is continuous with the ER lumen — the envelope IS the ER's regional specialisation; the nuclear lamina (the intermediate-filament mesh) stiffens the inner face.
3. **The NPC's census** (the lesson's spine, as a table + figure):
   - mass ~120 MDa in vertebrates (vs the 80S ribosome's ~4.3 MDa — the x28 contrast is PINNED arithmetic: 4.3 x 28 ~= 120);
   - ~30 distinct nucleoporins, each in ~34 copies ~= ~1,000 subunits (30 x 34 = 1020, PINNED);
   - the central transport channel ~40 nm; the 22-25 nm NLS-coated gold import experiment fits inside it (PINNED).
   Figure F1: the NPC cross-section TO SCALE (the 120 nm scaffold, the 40 nm channel, cytoplasmic and nuclear rings, the 30-50 nm perinuclear space between the two membranes).
4. **The ticket system** (insight callout): the NLS (the SV40 large-T PKKKRKV — 7 residues, 4 lysines, PINNED) is read by importins; the Ran-GTP gradient (GTP-bound inside, GDP-bound outside) ratchets the cargo; export mirrors import. Figure F2: the import cycle ladder (cargo + importin dock -> channel transit -> Ran-GTP release -> importin recycling) — five stages, arrows labelled.
5. **Selectivity's edge** (warn callout): small molecules diffuse; anything big needs a ticket; the pore moves traffic BOTH ways (hundreds of events per second) — the honest numbers hedged as 'hundreds'. Figure F3: the two-way traffic strip — one pore, an import lane and an export lane, cargo dots sized by class (ions / ~5 nm proteins / 22-25 nm gold-with-NLS).
6. **The lamina and the genome's shelf** (terms): lamins A/C and B; the lamina's attachment sites organise chromatin; lamina disassembly at mitosis (phosphorylation) and reassembly — the envelope's ER-derived reformation around the daughter chromosomes.
7. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the NPC mass contrast — 4.3 MDa ribosome x 28 = ~120 MDa, and what x28 means physically; (b) the subunit census — 30 nucleoporins x 34 copies = 1,020 ~= ~1,000, the count's honest error bars; (c) the channel arithmetic — a 40 nm channel passing a 22-25 nm particle leaves 7-9 nm clearance per side (compute 40-25 = 15, /2 = 7.5).
8. **Exam corner** (tone 'exam'): NEET 'cell envelope' + nucleus questions; MCAT biological foundations (nuclear transport); IB/A-Level eukaryotic cell structure; IBO cell biology (25% of the theory paper — the NPC's selectivity is a classic).
9. **Quiz** (5 MCQs, key [0, 2, 0, 4, 3]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full steps-array solutions; >= 3 solutions carry small SVGs — the mass-contrast bars, the channel-clearance ruler, the Ran-gradient cycle).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c41/f41); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2. NO blue (#2563eb family) / indigo — the DLD slate family only.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
- Exercises: 15 total, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a steps array ending in an answer; >= 3 of the solutions carry a small SVG.
