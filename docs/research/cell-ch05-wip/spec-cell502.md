# SPEC — seat B — lesson 5.2 'The Endosymbiotic Evidence' (cell-the-endosymbiotic-evidence)

You are swarm seat B of the exam-gap RUN 57 chapter swarm. Write ONE lesson
as a TypeScript part file. Self-contained brief; follow it exactly.

## The Lesson object (exact shape)
`export const lessonCell5B: Lesson = { id: 'cell-the-endosymbiotic-evidence', number: '5.2', title: 'The Endosymbiotic Evidence',
prerequisites: ['cell-the-two-power-plants', 'cell-the-nucleoid-and-the-ribosomes'], concepts: ['endosymbiosis', 'symbiogenesis', 'alpha-proteobacteria', 'cyanobacteria', 'binary fission', 'gene transfer', 'Margulis'],
objectives: [4-5 'by the end you can ...' ELI5-voiced items], sources: ['openstax-bio2e-ch7-respiration', 'margulis-1967', 'ncert11-cell'],
blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/cell-ch05-wip/part-cell502.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- docs/project/ELI5_PEDAGOGY.md (the VOICE law — binding, owner directive 2026-12-28)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- src/data/library/books/biology/cell-biology/ch-04.ts (the book's own voice; copy the SHAPE)
- docs/research/stat-ch06-wip/part-stat602.ts (the swarm part shape: header comment,
  palette consts, helper functions building SVG strings, staged structure)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`
  (the assembler strips it later).
- A short header comment block (seat B, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `cell5B` — disjoint from the other seats.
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
- Dates: Konstantin Mereschkowsky proposed symbiogenesis in 1905; Lynn Margulis published
  'On the origin of mitosing cells' in 1967 in the Journal of Theoretical Biology.
- Ancestry: the mitochondrion descends from an alpha-proteobacterium; the chloroplast
  descends from a cyanobacterium.
- The gene-transfer census: the human mtDNA keeps 13 protein genes; the mitochondrion
  needs ~1100 different proteins; 13/1100 = 1.18% stays organelle-encoded; 98.82% are
  nuclear-encoded (translated on cytoplasmic ribosomes, then imported).
- The fission ladder: organelles divide by binary fission like bacteria — 1 -> 2 -> 4 -> 8
  over three doublings.
- Secondary endosymbiosis: a eukaryote engulfs a green alga -> 2 + 2 = 4 membranes around
  the plastid (euglenoids carry the four-membrane register).
- Ribosome S registers: bacterial/organelle ribosomes are 70S-type (50S + 30S); the
  eukaryotic cytoplasmic ribosome is 80S (60S + 40S); S IS NOT ADDITIVE (50 + 30 = 80 but
  the particle is 70S; 60 + 40 = 100 but the particle is 80S); the animal mitoribosome
  refinement ~55S with the 70S-type architecture kept.
- The antibiotic register: chloramphenicol blocks the 70S-type (bacterial AND organelle)
  ribosomes; cycloheximide blocks the 80S cytoplasmic ribosomes — the classic twin-drug test.
- The double-membrane logic: the inner membrane was the guest bacterium's own; the outer
  membrane came from the host's food vacuole (the engulfment bubble it arrived in).
- Quiz key (answer-index sequence, EXACT): [2, 2, 1, 4, 3].

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'The Meal That Stayed' — the engulfment story in ELI5 (a guest that never got digested);
   the theory named: endosymbiosis; Mereschkowsky 1905 + Margulis 1967 named with dates;
   the two guests: an alpha-proteobacterium (became the mitochondrion) and a cyanobacterium
   (became the chloroplast).
2. 'Evidence Line 1: The Double Wall' — the two membranes; inner = the guest's own,
   outer = the host's food-vacuole bubble; why a plain fold-up could never give TWO walls.
3. 'Evidence Line 2 + 3: The Own-DNA and the 70S Ribosomes' — circular DNA like bacteria;
   the 70S-type ribosomes (50S + 30S) vs the cytoplasmic 80S (60S + 40S); the S-not-additive
   trap taught honestly; the twin-drug antibiotic test (chloramphenicol vs cycloheximide).
4. 'Evidence Line 4: They Divide on Their Own' — binary fission independent of the nuclear
   cycle; the 1 -> 2 -> 4 -> 8 ladder; the timing register (organelle fission ≠ mitosis).
5. 'The Strongest Line Today: The Sequences Say So' — DNA/rRNA sequence phylogenies place
   mitochondria with alpha-proteobacteria and plastids with cyanobacteria; the gene-transfer
   census (13 of ~1100 = 1.18% kept, 98.82% nuclear) as the why-most-genes-moved register;
   secondary endosymbiosis (2 + 2 = 4 membranes) as the theory's own prediction that held.
6. Closing calibration: how the four classical lines + the sequence line rank as evidence;
   the honest register (early resistance to Margulis's paper; today the theory is
   textbook consensus); terms block (8 terms: endosymbiosis, symbiogenesis,
   alpha-proteobacteria, cyanobacteria, binary fission, endosymbiotic gene transfer,
   secondary endosymbiosis, food vacuole); an exam callout (NEET/IBO/AP price the
   evidence lines directly).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- cell5BFig1: the engulfment 4-panel strip (free bacterium -> wrapped in the host's bubble
  -> the guest stays -> the two-walled organelle; label inner = guest's own, outer = host's
  bubble) + caption.
- cell5BFig2: the four evidence lines icon strip (two walls / circular DNA / 70S ribosomes /
  fission arrows) + caption.
- cell5BFig3: the mini phylogeny tree (Bacteria split: alpha-proteobacteria branch ->
  mitochondrion; cyanobacteria branch -> chloroplast; Eukarya branch -> you) + caption.
- cell5BFig4: the twin-drug test 2x2 (rows: bacterial, organelle, cytoplasmic ribosomes;
  columns: chloramphenicol, cycloheximide; stops / stops / safe pattern) + caption.
- SOLUTION figures: cell5BSol1 on the L3 gene-transfer census (13 of ~1100 bar/donut with
  1.18% vs 98.82%); cell5BSol2 on the L3 fission ladder (1-2-4-8 dots); cell5BSol3 on the
  L4 secondary-endosymbiosis membrane count (2 + 2 = 4 nested walls). Captions accurate +
  referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): state the theory in one sentence and name both dates (1905, 1967) + authors;
  name the two ancestral groups (alpha-proteobacteria; cyanobacteria) and which organelle each became.
- L2 (3): the double-wall logic (inner = guest's own membrane, outer = the food-vacuole
  bubble); the ribosome pairs (70S = 50S + 30S; 80S = 60S + 40S); the twin-drug test:
  which drug stops organelle ribosomes and why that matters (chloramphenicol — they are
  70S-type).
- L3 (3): compute the gene-transfer census: 13/1100 = 1.18% kept, 98.82% moved; the fission
  ladder: one organelle doubling for 3 generations -> 8; classify DNA shapes (bacterial
  circular; mtDNA circular; nuclear linear).
- L4 (3): the pedigree arithmetic: a mother passes mtDNA to all her children, a father to
  none — a mother of 4 -> 4 carriers, the father -> 0 (the door into 5.4); secondary
  endosymbiosis: count 2 + 2 = 4 membranes; explain why sequence similarity outranks every
  classical line (it encodes history directly).
- L5 (2): derive the double-wall prediction from the engulfment model (host bubble + guest
  wall = 2) and show chloroplasts fit the same prediction; the honest-deviation register:
  some mitochondrial codes read UGA as tryptophan — explain why a SMALL deviation still
  fits a shared bacterial ancestor (long independent evolution).
- L6 (2): derive the why-keep-any-genes argument (hydrophobic proteins + local control)
  with the 13-retained census; essay: the evidence as a court case — rank the five lines
  and defend the ranking (no invented claims; use only the pinned registers).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [2, 2, 1, 4, 3]; every explain >= 40 chars and says why the wrong options fail; design the
questions so the correct option lands on the pinned index)

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command
  DOUBLE-backslashed in TS source; derivation `result` math inside $...$ clause-wise;
  plain-text fields show NO '^' (use Unicode superscripts) and use U+2212 for minus; no
  lone backslash-letter anywhere outside math.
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
