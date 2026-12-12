# SPEC cell202 — lesson 2.2 "The Wall and the Gram Stain" (EXAM-GAP LANE RUN 11, cell-biology ch.2)

You are authoring agent cell202 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch02-wip/v-cell202.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/cellbio-ch02-wip/part-cell202.ts` — the lesson object (export const lessonCell202: Lesson), >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-cell202.ts` ALL GREEN before any prose). Then `part-cell202.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell202.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/pin_check_cell201.py` (THE PIN REGISTER — 123/123 GREEN; the 2.2 section + the whole-book laws are YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch01-wip/part-cell101.ts` + `v-cell101.ts` (the SAME BOOK's exemplars — house voice, the palette block you copy VERBATIM renamed c22/f22, helpers prefixed cell2B; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/docs/research/stat-ch03-wip/v-stat301.ts` (the newest harness contract — engine-wins-over-spec discipline, the census shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-wall-and-the-gram-stain'`, `number: '2.2'`, `title: 'The Wall and the Gram Stain'`
- `concepts` (5-8): cell envelope, peptidoglycan, N-acetylmuramic acid, Gram stain, teichoic acid, outer membrane, lipopolysaccharide, periplasm
- `prerequisites: ['cell-the-nucleoid-and-the-ribosomes']` (2.1 — the inside is priced first, then the boundary)
- `sources: ['gram-1884-farbung', 'ncert-11-cell-unit-of-life', 'brock-biology-microorganisms']`
- quiz key PINNED: [0, 4, 1, 0, 3] (exactly 5 items, 5 options each, explain >= 40 chars each)

## PLANNING NOTE (the expansion this lesson rides — cite it in your part header)
The book plan's ch.2 plannedLessons carried THREE lines; the chapter's own summary prices the wall-and-peptidoglycan craft with the Gram stain, which the three titles left homeless. The exam-gap mandate (include missing topics) adds THIS lesson as the chapter's second seat; the expansion is recorded in the assembler docstring, WORKLOG and pointer history (the run-3 record-don't-trim precedent, in reverse). Do NOT change book.ts — the orchestrator owns the swap.

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_cell201.py)
1. **Opening motivation**: 2.1 priced the inside (nucleoid, ribosomes); this lesson prices the boundary — the three-part envelope, and the physician's oldest quick test built on it. The NCERT ladder (definition callout): glycocalyx (outermost) -> cell wall -> plasma membrane.
2. **The plasma membrane's line** (brief, honest): the selective barrier named; the deep transport census belongs to ch.3 'Membranes and Transport' — cross-reference, do not duplicate.
3. **The peptidoglycan craft** (definition callout + THE spine derivation): alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) sugars joined by beta-1,4 glycosidic bonds; each NAM carries a tetrapeptide stem L-Ala–D-Glu–meso-DAP–D-Ala (the D-amino-acid honesty — bacteria's signature); cross-links: Gram-negative direct, Gram-positive through pentaglycine bridges. The two knives: lysozyme hydrolyses the beta-1,4 bond (Fleming's FIRST discovery, 1922 — before penicillin 1928); penicillin blocks the transpeptidation that seals the cross-links. Figure F1: the peptidoglycan wall's architecture — the two sugar classes, the stems, the cross-bridge.
4. **Gram-positive against Gram-negative** (definition callouts + THE chapter's shared table): Gram+ wall = thick peptidoglycan 20-80 nm with teichoic and lipoteichoic acids; Gram- = thin peptidoglycan 2-7 nm PLUS the outer membrane (lipopolysaccharide: lipid A endotoxin + core polysaccharide + O antigen; porins), the periplasm ~12-15 nm between. The comparative table (subtable per row: PG thickness / teichoic acids / outer membrane / LPS / periplasm / examples). Figure F2: the two wall cross-sections side by side, drawn to one scale. Even the thinnest Gram+ wall (~20 nm) is ~2.9x the thickest Gram- PG (~7 nm).
5. **The Gram stain** (the physician's oldest quick test — historical callout): Hans Christian Gram, 1884. The four steps IN ORDER (a derivation-strength list): crystal violet (the primary stain) -> Gram's iodine (the mordant; the crystal-violet–iodine complex) -> alcohol/acetone decolorizer -> safranin (the counterstain). Gram+ holds purple (the thick dehydrating wall traps the complex); Gram- goes pink (the decolorizer dissolves the outer membrane; the thin PG cannot hold the complex). Figure F3: the four-step stain strip — the same smear through the four steps, the color decision drawn. The examples census (the exam's favorite table): Gram+ purple — Staphylococcus aureus, Streptococcus, Bacillus, Clostridium; Gram- pink — E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. Mycoplasma: NO wall — stains neither (ch.1's 100-nm cell cross-referenced).
6. **Why the test survived 140 years** (insight callout): the wall's chemistry is the quickest phenotype a physician can read; the antibiotic register (penicillin prefers Gram+ targets; the outer membrane shields Gram-) priced one paragraph deep, the clinical consequences deferred to their owning books (the no-duplication contract).
7. **Worked Illustrations** (>= 3, >= 4 steps): (a) the thickness ledger — 20-80 vs 2-7 nm on one scale bar, the ~2.9x honest ratio at the edges; (b) the stain logic — tracing the crystal-violet–iodine complex through all four steps for BOTH wall types (the mechanism as a chain); (c) the examples census — sorting eight genera by wall type with the reason each sits where it sits.
8. **Exam corner** (tone 'exam'): NEET Unit I (the three-part envelope is a direct NCERT line; the Gram contrast rides the medical entrances); NEET PG / FMGE microbiology ground; A-Level/AP Bio; CUET biology.
9. **Quiz** (5 MCQs, key [0,4,1,0,3]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the thickness scale bar, the stain-step flowchart, the Gram census sorter).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose; NO caret in plain text — powers are Unicode superscripts or `$...$` KaTeX inside RichText fields only.
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c22; NO retired muted hexes, NO blue/indigo). The stain strip renders the PURPLE as a warm-palette stand-in (deep green-ink + orange pair), NOT blue — annotate the stand-in in the caption.
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a terminal `answer`; derivation titles and step labels PLAIN.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones must include definition + exam + warn + insight across the lesson.
