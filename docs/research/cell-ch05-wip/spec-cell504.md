# SPEC — seat D — lesson 5.4 'The Maternal Lineage' (cell-the-maternal-lineage)

You are swarm seat D of the exam-gap RUN 57 chapter swarm. Write ONE lesson
as a TypeScript part file. Self-contained brief; follow it exactly.

## The Lesson object (exact shape)
`export const lessonCell5D: Lesson = { id: 'cell-the-maternal-lineage', number: '5.4', title: 'The Maternal Lineage',
prerequisites: ['cell-the-two-power-plants', 'cell-the-endosymbiotic-evidence'], concepts: ['mtDNA', 'maternal inheritance', 'heteroplasmy', 'bottleneck', 'D-loop', 'haplogroup', 'LHON'],
objectives: [4-5 'by the end you can ...' ELI5-voiced items], sources: ['cann-1987', 'openstax-bio2e-ch7-respiration', 'ncert11-cell'],
blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/cell-ch05-wip/part-cell504.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- docs/project/ELI5_PEDAGOGY.md (the VOICE law — binding, owner directive 2026-12-28)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- src/data/library/books/biology/cell-biology/ch-04.ts (the book's own voice; copy the SHAPE)
- docs/research/stat-ch06-wip/part-stat604.ts (the swarm part shape: header comment,
  palette consts, helper functions building SVG strings, staged structure)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`
  (the assembler strips it later).
- A short header comment block (seat D, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `cell5D` — disjoint from the other seats.
- Palette consts with the vivid figure palette hexes ONLY (see spec-cell501.md for the exact
  hex list; NEVER blue/indigo; NEVER retired hexes).

## THE ELI5 VOICE (binding on every prose field)
Tiny sentences (aim <= 15 words; hard cap ~25). One idea per sentence. Home first, then
the term (a child's-world scene opens each new idea; the official name arrives second,
bold, with a one-line plain gloss). Warm coach voice. Show, then tell. Definition callouts
keep the formal 'X is said to be ...' anchor AND gain an 'In five-year-old words: ...'
line inside the same callout. Solution chains keep the Cengage staircase ('Sol.' first,
'Now,'/'So,'/'Check'/'Hence' later, terminal answer line, no step numbers). Math stays math.

## The pinned register (EVERY number below is pinned by pin_check_cell5.py 109/109 GREEN
— write EXACTLY these; no new numeric claims unless you recompute them yourself carefully)
- The mtDNA register: the human mitochondrial genome is a circular double-stranded DNA of
  16,569 bp; it carries 37 genes: 13 protein genes + 22 tRNA genes + 2 rRNA genes (12S +
  16S); the genes carry NO introns (compact); the protein rosters: Complex I 7 (ND1-ND6 +
  ND4L), Complex III 1 (cytochrome b), Complex IV 3 (COX I-III), Complex V 2 (ATP6 + ATP8):
  7 + 1 + 3 + 2 = 13.
- The D-loop (control region): ~1100 bp, 6.64% of the genome (1100/16569); it holds the
  hypervariable segments used in forensics and the H-strand origin.
- Copy registers: 2-10 mtDNA copies per mitochondrion; a liver cell carries ~1000-2000
  mitochondria -> 2,000-20,000 mtDNA copies; a human oocyte carries ~100,000 mtDNA copies.
- The nuclear share: the mitochondrion needs ~1100 proteins; only 13 come from mtDNA:
  13/1100 = 1.18%; 98.82% are nuclear-encoded.
- The bottleneck census: a mother with heteroplasmy fraction p = 0.4 passing a founder pool
  of n = 20 molecules gives Var(p-hat) = p(1-p)/n = 0.012, SD = 0.1095; with n = 5: Var
  = 0.048, SD = 0.2191 — the tighter bottleneck drifts 4x faster (the x4 law).
- The threshold register: mitochondrial disease shows when the mutant fraction crosses a
  tissue threshold, ~60-90% depending on tissue.
- The disease register: LHON — m.11778G>A in ND4, the first pathogenic mtDNA mutation
  (1988, Wallace); MELAS — m.3243A>G in the tRNA-Leu gene (1990); MERRF — m.8344A>G in
  the tRNA-Lys gene.
- The pedigree arithmetic: an affected mother passes mtDNA to ALL her children; an affected
  father passes to NONE; the teaching pedigree: a mother of 3 -> 3 children inherit; two
  of them have 3 children each -> 6 grandchildren inherit; total descendants carrying her
  mtDNA: 3 + 6 = 9; paternal contribution: 0.
- The Eve register: Cann, Stoneking and Wilson (1987, Nature) — human mtDNA lineages
  coalesce ~150,000-200,000 years ago; the honest reading: Eve was one woman among many
  alive, not the only one.
- The mechanism register (honest): paternal mitochondria are recognized and destroyed after
  fertilization (the ubiquitin-tag register in model organisms); rare human paternal-leakage
  case reports exist, but the maternal law holds universally for teaching.
- Quiz key (answer-index sequence, EXACT): [4, 2, 0, 3, 4].

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'A Family Name Written in DNA' — the inheritance law: your mtDNA came only from your
   mother; the egg carries the cytoplasm (and its organelles), the sperm carries almost
   none; the honest mechanism register (paternal mitochondria destroyed; rare leakage noted).
2. 'The Small Ring with the Big Job' — the 16,569 bp circular genome; 37 genes = 13 + 22 + 2
   (the 7+1+3+2 rosters table); no introns; the D-loop ~1100 bp = 6.64%; the copy ladder
   (2-10 per organelle -> 2,000-20,000 per liver cell -> ~100,000 per oocyte); the 13/1100
   = 1.18% nuclear-share register.
3. 'Mother Passes All, Father Passes None' — the pedigree arithmetic (3 + 6 = 9, paternal
   0); why men carry but do not pass their mother's mtDNA; surnames vs mtDNA (a name can
   change, the ring cannot).
4. 'The Bottleneck and the Threshold' — heteroplasmy (mixed copies) vs homoplasmy; the
   oocyte founder pool shrinks -> drift; the census Var 0.012 (n=20) vs 0.048 (n=5), the
   x4 law; the 60-90% threshold register -> why severity varies between siblings.
5. 'When the Ring Breaks: The Disease Register' — LHON m.11778G>A (1988, ND4), MELAS
   m.3243A>G (1990), MERRF m.8344A>G; the maternal-counseling pattern (all children of an
   affected mother at risk; none from an affected father); why the energy-hungry tissues
   (eye, muscle, brain) suffer first.
6. Closing calibration: the deep-time register — Cann/Stoneking/Wilson 1987 in Nature,
   the 150,000-200,000-year coalescence, haplogroups named as the family tree of mtDNA
   lineages, Eve honestly framed; forensics: why old bone and hair shafts still hold mtDNA
   (copy number survives where nuclear DNA fails; the D-loop's hypervariable segments);
   terms block (8 terms: mtDNA, maternal inheritance, heteroplasmy, homoplasmy, bottleneck,
   D-loop, haplogroup, threshold effect); an exam callout (NEET prices maternal inheritance;
   IBO prices the bottleneck; forensics rides the copy register).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- cell5DFig1: the mtDNA ring map (16,569 bp circle; the 13 protein / 22 tRNA / 2 rRNA
  sectors; the D-loop marked with its ~1100 bp = 6.64% register) + caption.
- cell5DFig2: the maternal pedigree (mother with ring -> 3 children all carry -> 6
  grandchildren all carry; the father's ring crossed out; the 3 + 6 = 9 register) + caption.
- cell5DFig3: the bottleneck drift (p = 0.4 funnel: n = 20 SD 0.1095 vs n = 5 SD 0.2191;
  the x4 law marked) + caption.
- cell5DFig4: the threshold curve (severity rising as the mutant fraction crosses the
  60-90% band; tissue bars) + caption.
- SOLUTION figures: cell5DSol1 on the L2 gene ledger (13 + 22 + 2 = 37 bars; the 7+1+3+2
  rosters); cell5DSol2 on the L3 bottleneck variance (Var 0.012 vs 0.048 bars); cell5DSol3
  on the L4 pedigree arithmetic (the 9-descendant count strip). Captions accurate +
  referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): state the maternal law in one sentence; name the three mtDNA gene classes with
  counts (13 proteins, 22 tRNAs, 2 rRNAs).
- L2 (3): verify 13 + 22 + 2 = 37 and the rosters 7 + 1 + 3 + 2 = 13; compute the liver
  copy range 2 x 1000 = 2,000 to 10 x 2000 = 20,000; compute the D-loop share
  1100/16569 = 6.64%.
- L3 (3): compute the nuclear share 13/1100 = 1.18% (and 98.82%); the bottleneck: compute
  Var = 0.4 x 0.6/20 = 0.012 and SD = 0.1095; explain in one line why a father with LHON
  will not pass it on (paternal mtDNA contributes 0).
- L4 (3): the pedigree arithmetic: 3 children + 6 grandchildren = 9 descendants from one
  affected grandmother; the threshold: why a mother at 70% mutant can have children with
  different severity (the bottleneck spreads the fraction); the disease register: match
  m.11778G>A -> LHON (ND4, 1988).
- L5 (2): derive the variance formula Var = p(1-p)/n from the binomial sampling idea and
  show the n = 5 case (0.048, 4x the n = 20 drift); explain why forensics prefers mtDNA in
  old bone (the copy-number ladder 2,000-100,000 vs one nuclear copy).
- L6 (2): derive why the maternal law needs no exotic machinery (the egg's cytoplasm vs the
  sperm's near-zero cytoplasm + the destruction register); essay: what the maternal lineage
  can and cannot tell (the unbroken mother-to-child chain; Eve 1987 at 150,000-200,000
  years framed honestly; surnames ≠ mtDNA; men carry but never pass).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [4, 2, 0, 3, 4]; every explain >= 40 chars and says why the wrong options fail; design the
questions so the correct option lands on the pinned index)

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command
  DOUBLE-backslashed in TS source; derivation `result` math inside $...$ clause-wise;
  plain-text fields show NO '^' (use Unicode superscripts like 10\u2074) and use U+2212 for
  minus; no lone backslash-letter anywhere outside math. Mutation names in plain text use
  the register strings verbatim (m.11778G>A etc.) — the '>' is safe; never re-format them.
- NO literal '*' character in ANY reader-facing field: write '\\ast' inside math, U+2217
  in prose, or reword.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes
  >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox;
  minus in SVG text U+2212; every SVG honest aria-label or title/desc.
- Word floor: >= 6000 counted words — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then
  quiz) and SAVE after each stage. Do NOT run any repo gates; do NOT touch any other
  file. Return the file path + a 10-line summary (word estimate, the census you built,
  the figure count).
