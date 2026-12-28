# SPEC — seat C — lesson 5.3 'The Plastid Family' (cell-the-plastid-family)

You are swarm seat C of the exam-gap RUN 57 chapter swarm. Write ONE lesson
as a TypeScript part file. Self-contained brief; follow it exactly.

## The Lesson object (exact shape)
`export const lessonCell5C: Lesson = { id: 'cell-the-plastid-family', number: '5.3', title: 'The Plastid Family',
prerequisites: ['cell-the-plastid-family' === NO — use ['cell-the-two-power-plants', 'cell-the-endosymbiotic-evidence']],
concepts: ['plastid', 'proplastid', 'chloroplast', 'chromoplast', 'amyloplast', 'leucoplast', 'chlorophyll', 'plastome'],
objectives: [4-5 'by the end you can ...' ELI5-voiced items], sources: ['openstax-bio2e-ch8-photosynthesis', 'ncert11-cell'],
blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/cell-ch05-wip/part-cell503.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- docs/project/ELI5_PEDAGOGY.md (the VOICE law — binding, owner directive 2026-12-28)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- src/data/library/books/biology/cell-biology/ch-04.ts (the book's own voice; copy the SHAPE)
- docs/research/stat-ch06-wip/part-stat603.ts (the swarm part shape: header comment,
  palette consts, helper functions building SVG strings, staged structure)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`
  (the assembler strips it later).
- A short header comment block (seat C, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `cell5C` — disjoint from the other seats.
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
- The plastome: the chloroplast genome is a circular DNA of ~120-160 kb with ~120 genes;
  vs the human mtDNA 16,569 bp the plastome is 7.24x-9.66x longer (120000/16569 = 7.24;
  160000/16569 = 9.66).
- Chlorophyll a: C55H72MgN4O5, computed mass ~893.5 g/mol; chlorophyll b: C55H70MgN4O6,
  ~907.5 g/mol; BOTH carry one central Mg atom; the a:b ratio in land plants ~3:1.
- Carotenoids: lycopene (tomato red) and beta-carotene (carrot orange) BOTH have the
  formula C40H56 and a computed mass ~536.9 g/mol.
- Chloroplast size register (carried): 4-6 um across, lens-shaped; 20-40 per mesophyll
  cell; 70S-type ribosomes; divides by fission.
- The thylakoid ladder (carried): 10-20 thylakoids per granum x 10-100 grana = 100-2000
  thylakoids per chloroplast.
- The Calvin ledger (carried): per G3P 9 ATP + 6 NADPH (6 reduction + 3 regeneration);
  per glucose 18 ATP + 12 NADPH on 6 CO2; the carbon-conservation arithmetic:
  RuBP (5C) + CO2 (1C) -> 2 x 3-PGA (2 x 3 = 6C): 5 + 1 = 6 carbons conserved.
- The family tree: proplastid (the stem cell of the family) -> chloroplast (green,
  photosynthesis), chromoplast (colored pigments), amyloplast (starch storage), elaioplast
  (oil), proteinoplast (protein); leucoplast = the colorless umbrella name for the
  storage group; etioplast = the dark-grown seedling form (its prolamellar body turns
  into thylakoids in the light).
- Quiz key (answer-index sequence, EXACT): [2, 1, 4, 3, 4].

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'One Grandmother, Many Jobs' — the family idea: every plastid is born from a proplastid
   (a small blank organelle) and grows into a job; ELI5: one toy box that can become a
   kitchen, a paint box, a pantry or a treasure chest; the family tree named.
2. 'The Chloroplast Again, Through the Family Lens' — the structure recap from 5.1 carried
   (envelope, stroma, grana, the 100-2000 thylakoid ladder, 4-6 um, 20-40 per mesophyll
   cell, 70S-type ribosomes, fission); the plastome register: 120-160 kb, ~120 genes,
   the 7.24x-9.66x mtDNA comparison.
3. 'The Color Story: Chromoplasts and Their Pigments' — chlorophyll a/b formulas + masses
   (C55H72MgN4O5 ~893.5; C55H70MgN4O6 ~907.5; the central Mg), the ~3:1 ratio; the
   carotenoids: lycopene and beta-carotene, both C40H56 ~536.9; why a ripening tomato
   goes green -> red (the chloroplast -> chromoplast interconversion).
4. 'The Storage Wing: Amyloplasts, Elaioplasts, Proteinoplasts, Leucoplasts' — the
   starch pantry (potato tuber amyloplasts), the oil drops, the protein bodies; the
   leucoplast umbrella; the gravity trick: dense starch grains sink — amyloplasts as
   statoliths in the root cap.
5. 'The Family Tree as a Two-Way Map' — proplastid -> any plastid; chloroplast ->
   chromoplast in the ripening fruit; the etioplast story: dark-grown seedlings stay
   pale with prolamellar bodies; first light -> thylakoids build -> green; the honest
   register: interconversions are real, the proplastid is the stem.
6. Closing calibration: why the family matters in exams (NEET prices plastid structure +
   pigments; IBO prices the family tree; AP prices the interconversion); the Rubisco note:
   the large subunit is plastid-encoded (rbcL) and Rubisco is often called the most
   abundant enzyme on Earth — the carbon conservation 5 + 1 = 6 taught in one line;
   terms block (8 terms: plastid, proplastid, chloroplast, chromoplast, amyloplast,
   leucoplast, etioplast, plastome); an exam callout.

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- cell5CFig1: the plastid family tree (proplastid at the root; five branches + the
  leucoplast umbrella bracket; one interconversion arrow chloroplast -> chromoplast) + caption.
- cell5CFig2: the granum stack (a coin stack of 10-20 thylakoids inside the stroma, the
  100-2000 ladder marked) + caption.
- cell5CFig3: the pigment bars (chlorophyll a 893.5 vs b 907.5 vs carotenoid 536.9 g/mol;
  the C40H56 twin named for lycopene AND beta-carotene) + caption.
- cell5CFig4: the ripening tomato (green chloroplast -> orange/red chromoplast two-panel,
  the C40H56 lycopene named) + caption.
- SOLUTION figures: cell5CSol1 on the L2 plastome ratio (two bars 16,569 bp vs 120-160 kb
  with 7.24x-9.66x); cell5CSol2 on the L3 Calvin ledger (9 ATP = 6 + 3, 6 NADPH);
  cell5CSol3 on the L5 etioplast greening (prolamellar body -> thylakoids arrow panel).
  Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): name the family head (proplastid) and the five job-bearing members; which plastid
  fills a potato tuber (amyloplast) and which colors a tomato (chromoplast).
- L2 (3): the plastome register: 120-160 kb, ~120 genes, circular; compute the mtDNA ratio
  120000/16569 = 7.24 and 160000/16569 = 9.66; the thylakoid ladder 10-20 x 10-100 =
  100-2000.
- L3 (3): chlorophyll a vs b formulas + the central Mg atom; the a:b ~ 3:1 register;
  lycopene and beta-carotene: same formula C40H56, mass ~536.9 — why different colors can
  share one formula (the molecule's shape/electron arrangement, not its composition, sets
  the absorbed wavelengths).
- L4 (3): the Calvin ledger 6 + 3 = 9 ATP, 6 NADPH per G3P in the stroma; the carbon
  conservation 5 + 1 = 2 x 3 = 6; the storage wing: name elaioplast (oil) and proteinoplast
  (protein) jobs.
- L5 (2): the etioplast story: why a dark-grown seedling is pale and what the first light
  does (prolamellar body -> thylakoids -> chloroplast); the statolith trick: why starch
  density makes amyloplasts the gravity sensors in the root cap.
- L6 (2): derive the plastome-ratio register from raw numbers (120000/16569, 160000/16569)
  and say what the ratio implies (the plastid kept MORE of its genome than the mitochondrion
  — ~120 genes vs 13); essay: one family, one genome, many jobs — argue why the family tree
  (not five separate organelles) is the right model, using the proplastid stem + the
  interconversion registers.

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [2, 1, 4, 3, 4]; every explain >= 40 chars and says why the wrong options fail; design the
questions so the correct option lands on the pinned index)

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command
  DOUBLE-backslashed in TS source; derivation `result` math inside $...$ clause-wise;
  plain-text fields show NO '^' (chemical formulas in plain text use Unicode subscripts:
  C\u2084\u2080H\u2085\u2086, C\u2085\u2085H\u2087\u2082MgN\u2084O\u2085 — NEVER bare digits glued to
  letters; inside $...$ math write \\text{C}_{55}\\text{H}_{72}\\text{Mg}\\text{N}_4\\text{O}_5
  with DOUBLE backslashes) and use U+2212 for minus; no lone backslash-letter anywhere
  outside math.
- NO literal '*' character in ANY reader-facing field: write '\\ast' inside math, U+2217
  in prose, or reword.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^', formulas with
  Unicode subscripts), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at
  360-400px wide viewBox; minus in SVG text U+2212; every SVG honest aria-label or title/desc.
- Word floor: >= 6000 counted words — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then
  quiz) and SAVE after each stage. Do NOT run any repo gates; do NOT touch any other
  file. Return the file path + a 10-line summary (word estimate, the census you built,
  the figure count).
