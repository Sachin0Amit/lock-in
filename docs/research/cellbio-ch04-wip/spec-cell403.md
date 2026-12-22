# SPEC cell403 — lesson 4.3 "The Golgi's Sorting Craft" (EXAM-GAP LANE RUN 43, cell-biology ch.4 'The Endomembrane System')

You are authoring agent cell403 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch04-wip/v-cell403.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch04-wip/part-cell403.ts` — the lesson object (`export const lessonCell403: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.5 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell403.ts ALL GREEN before prose). Then part-cell403.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell403.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch04-wip/pin_check_cell401.py` (THE PIN REGISTER — ALL GREEN; your section pins YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/part-cell301.ts` + `v-cell301.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c43/f43, helpers prefixed cell4; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-03.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-golgis-sorting-craft'`, `number: '4.3'`, `title: 'The Golgi's Sorting Craft'`
- `concepts` (5-8): cis face, trans face, cisternae, N-linked glycosylation, O-linked glycosylation, mannose-6-phosphate, I-cell disease, vesicular transport
- `prerequisites: ['cell-the-two-faces-of-the-er']` (WRITTEN)
- `sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: **[0, 3, 1, 3, 2]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)
## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell401.py section (D); recompute each in your engine)
1. **Opening**: the ER builds; the Golgi decides. The post-office register: entry at the CIS face, exit at the TRANS face (cis+trans = the two faces, PINNED framing), and in between the sugar-writers stamp every departing protein's address.
2. **The stack's geometry** (definition callout): a typical mammalian stack carries 4-8 cisternae (PINNED 4 <= 8); the cis-to-trans maturation model vs the vesicular shuttle model — both named honestly, the evidence split (cisternal maturation: giant cargo stuck mid-stack; vesicular: fast enzymes hop).
3. **The N-linked sugar census** (the lesson's spine): glycosylation STARTS in the ER — the en-bloc precursor Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine = 14 sugars (PINNED sum) transferred onto an Asn of the N-X-S/T sequon; the Golgi then EDITS the tree station by station (mannosidases trim, GlcNAc/galactose/sialic acid add) — the sequential-processing register as a table.
   Figure F1: the 14-sugar en-bloc tree drawn as a labelled diagram (the three branches, the 3/9/2 census as a bar inset, the Asn anchor).
4. **O-linked craft** (terms): Golgi-only, onto Ser/Thr, no en-bloc precursor — sugar by sugar; the mucin register.
5. **The M6P tag and I-cell disease** (warn callout — the exam's favourite): lysosomal enzymes are tagged with mannose-6-phosphate in the CIS Golgi by GlcNAc phosphotransferase; the tag is read at the TGN by M6P receptors; I-cell disease (mucolipidosis II) = the missing phosphotransferase — the enzymes are secreted instead of targeted, lysosomes starve (PINNED: the tag-writer's name and the disease's logic). Figure F2: the M6P decision tree — enzyme arrives at cis, tag written (the phosphotransferase badge), TGN reads the tag (receptor bud) -> lysosome; the I-cell branch: tag missing -> default secretory exit.
6. **The station walk** (insight callout): cis (mannosidase I) -> medial (GlcNAc-transferase I) -> trans (galactosyltransferase, sialyltransferase) — the enzyme residency map as a Figure F3 ladder; KDEL-retained ER residents escape to the Golgi and are fetched BACK (the retrieval loop, KDEL PINNED at 4.5 but named here).
7. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the 14-sugar census — 3+9+2 = 14, the three branches' names, why 'en-bloc'; (b) the M6P address logic — no tag = secretion, tag = lysosome; the I-cell phenotype predicted from the missing writer; (c) the stack arithmetic — 4-8 cisternae, ~3 processing stations per rung, the sequential-edit ladder's combinatorics hedged honestly.
8. **Exam corner** (tone 'exam'): NEET (Golgi apparatus — packaging unit, glycosylation); IBO cell biology (M6P/I-cell is a classic deep question); MCAT (post-translational trafficking); IB/A-Level.
9. **Quiz** (5 MCQs, key [0, 3, 1, 3, 2]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full steps-array solutions; >= 3 solutions carry small SVGs — the 14-sugar tree, the M6P decision tree, the station ladder).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c43/f43); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2. NO blue (#2563eb family) / indigo — the DLD slate family only.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
- Exercises: 15 total, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a steps array ending in an answer; >= 3 of the solutions carry a small SVG.
