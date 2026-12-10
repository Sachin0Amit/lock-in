# SPEC cell204 — lesson 2.4 "The Plasmid and the Endospore" (EXAM-GAP LANE RUN 11, cell-biology ch.2)

You are authoring agent cell204 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch02-wip/v-cell204.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/cellbio-ch02-wip/part-cell204.ts` — the lesson object (export const lessonCell204: Lesson), >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-cell204.ts` ALL GREEN before any prose). Then `part-cell204.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell204.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/pin_check_cell201.py` (THE PIN REGISTER — 123/123 GREEN; the 2.4 section + the whole-book laws are YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch01-wip/part-cell101.ts` + `v-cell101.ts` (the SAME BOOK's exemplars — house voice, the palette block you copy VERBATIM renamed c24/f24, helpers prefixed cell2D; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/docs/research/stat-ch03-wip/v-stat301.ts` (the newest harness contract — engine-wins-over-spec discipline, the census shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-plasmid-and-the-endospore'`, `number: '2.4'`, `title: 'The Plasmid and the Endospore'`
- `concepts` (5-8): plasmid, episome, R plasmid, Ti plasmid, copy number, endospore, dipicolinic acid, cortex
- `prerequisites: ['cell-attachment-and-motion']` (2.3 — the sex pilus bridge lands its payoff here)
- `sources: ['frost-f-plasmid', 'cohn-1876-spores', 'madigan-brock-spores', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: [1, 0, 4, 2, 2] (exactly 5 items, 5 options each, explain >= 40 chars each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_cell201.py)
1. **Opening motivation**: the architecture priced (inside 2.1, boundary 2.2, surface 2.3); this lesson prices the two OPTIONAL extras that make the prokaryote the exam boards' favourite: the small extra circle that carries resistance, and survival's hardest form.
2. **The plasmid** (definition callout + THE census table): circular double-stranded DNA with its OWN replication origin, independent of the chromosome; the NCERT line priced honestly — plasmids confer unique phenotypic characters such as antibiotic resistance. THE CENSUS TABLE (the chapter's second shared table): F plasmid ~100 kb (= 100,000/4,639,221 = 2.16% of the K-12 chromosome — the engine computes; say "about 2.2%"), conjugation; ColE1 6,646 bp (~6.6 kb), colicins; pUC18 2,686 bp, ~500 copies, the cloning workhorse; R plasmids — resistance, the 1950s Japan Shigella register, beta-lactamase named; Ti plasmid of Agrobacterium tumefaciens ~200 kb — crown gall, the plant biotechnology register (the biotechnology book owns the engineering — cross-reference). Figure F1: the plasmid gallery — the chromosome circle with the four plasmid circles drawn to relative size (F 100 kb, Ti 200 kb, ColE1 6.6 kb, pUC18 2.7 kb — log-scale honest, the scale annotated).
3. **Copy number and the episome** (insight + warn callouts): high-copy vs low-copy classes (pUC18 ~500 copies against the F plasmid's 1-2); THE COPY ARITHMETIC (derivation 1): 500 copies x 2,686 bp = 1,343,000 bp of plasmid DNA = 1.34 Mb = 28.9% of the genome's base pairs (1,343,000/4,639,221 — the engine computes) — the small circle is not small in census. The episome: F can integrate (Hfr named once; the genetics book owns the mapping — cross-reference).
4. **The conjugation payoff** (definition callout + Figure F2): the sex pilus bridge (2.3's promise); the census law: F+ x F- -> BOTH F+ (a copy of F transfers); Lederberg & Tatum 1946 named; transformation and transduction named-and-deferred to the genetics book (the no-duplication contract).
5. **The endospore** (definition callout — survival's hardest form): the two sporing genera (the exam census): Bacillus and Clostridium. The history: Ferdinand Cohn 1876 (Bacillus subtilis spores resisted boiling — the discovery register); Tyndall's intermittent boiling (tyndallization, 1876-77) named. THE STRUCTURE (Figure F3: the endospore cross-section, every layer labelled): the CORE (the dried cytoplasm with the chromosome + calcium-dipicolinate), the inner membrane, the CORTEX (loosely cross-linked peptidoglycan — the 2.2 craft revisited), the COAT (protein layers), the exosporium (some species). The chemistry of survival (derivation 2): the core is dried to ~10-25% of the vegetative water content; calcium-dipicolinate is 5-15% of the spore's dry weight (pin ~10%); the heat ladder — boiling survivable for HOURS, killed only by the autoclave standard (121 C at 15 psi, 15-20 min). Figure F4: the heat-resistance ladder drawn (vegetative cell dies ~60-70 C -> spores survive boiling hours -> autoclave kills).
6. **The one-in-one-out law** (warn callout — the exam's trap): one vegetative cell -> ONE endospore -> one vegetative cell on germination: an endospore is NOT reproduction. The position census: terminal (Clostridium tetani's drumstick), subterminal, central — the table with the three positions.
7. **Worked Illustrations** (>= 3, >= 4 steps): (a) the F-plasmid share — 100 kb as 2.16% of 4.64 Mb (every column shown); (b) the copy-number arithmetic — the 500-copy pUC census as 28.9% of the genome's bp; (c) the heat ladder — ordering the sterilization regimes by what each kills (boiling vs autoclave; the why of 121 C).
8. **Exam corner** (tone 'exam'): NEET Unit I (the plasmid line is a direct NCERT quotation target); NEET PG / FMGE (the sterilization register); CUET biology; the biotechnology register (Ti) for the CUET/engineering entrances.
9. **Quiz** (5 MCQs, key [1,0,4,2,2]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the plasmid-share ruler, the copy-number bar, the heat ladder).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose; NO caret in plain text — powers are Unicode superscripts or `$...$` KaTeX inside RichText fields only. H+/F+ in SVG text: write the plus plainly (F+, H⁺ superscript), never H^+.
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c24; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a terminal `answer`; derivation titles and step labels PLAIN.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones must include definition + exam + warn + insight across the lesson.
