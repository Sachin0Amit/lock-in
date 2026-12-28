# SPEC — seat A — lesson 5.1 'The Two Power Plants' (cell-the-two-power-plants)

You are swarm seat A of the exam-gap RUN 57 chapter swarm. Write ONE lesson
as a TypeScript part file. Self-contained brief; follow it exactly.

## The Lesson object (exact shape)
`export const lessonCell5A: Lesson = { id: 'cell-the-two-power-plants', number: '5.1', title: 'The Two Power Plants',
prerequisites: ['cell-the-fluid-mosaics-sea', 'cell-the-nucleoid-and-the-ribosomes'], concepts: ['mitochondrion', 'chloroplast', 'cristae', 'matrix', 'thylakoid', 'granum', 'stroma', 'ATP'],
objectives: [4-5 'by the end you can ...' ELI5-voiced items], sources: ['openstax-bio2e-ch7-respiration', 'openstax-bio2e-ch8-photosynthesis', 'ncert11-cell'],
blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/cell-ch05-wip/part-cell501.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- docs/project/ELI5_PEDAGOGY.md (the VOICE law — binding, owner directive 2026-12-28)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- src/data/library/books/biology/cell-biology/ch-04.ts (the book's own voice; copy the SHAPE)
- docs/research/stat-ch06-wip/part-stat601.ts (the swarm part shape: header comment,
  palette consts, helper functions building SVG strings, staged structure)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`
  (the assembler strips it later).
- A short header comment block (seat A, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `cell5A` (cell5AFig1, cell5ATxt, cell5ASol1,
  palette consts ...) — disjoint from the other seats.
- Palette consts with the vivid figure palette hexes ONLY: structure `#16a34a`,
  primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`,
  connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`,
  separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired
  hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).

## THE ELI5 VOICE (binding on every prose field)
Tiny sentences (aim <= 15 words; hard cap ~25). One idea per sentence. Home first, then
the term (a child's-world scene opens each new idea; the official name arrives second,
bold, with a one-line plain gloss). Warm coach voice (direct 'you', tiny questions,
steady encouragement — never baby talk). Show, then tell (every number arrives with a
tiny concrete scene first). Definition callouts keep the formal 'X is said to be ...'
anchor AND gain an 'In five-year-old words: ...' line inside the same callout. Solution
chains keep the Cengage staircase (first line 'Sol.', later 'Now,'/'So,'/'Check'/'Hence',
terminal answer line, no step numbers). Math stays math: $...$ spans exact.

## The pinned register (EVERY number below is pinned by pin_check_cell5.py 109/109 GREEN
— write EXACTLY these; no new numeric claims unless you recompute them yourself carefully)
- The respiration ledger: glycolysis in the cytosol nets 2 ATP (4 made − 2 invested) + 2 NADH;
  the link step (2 pyruvate -> 2 acetyl-CoA) gives 2 NADH + 2 CO2; the TCA cycle per glucose
  (two turns): 6 NADH + 2 FADH2 + 2 GTP; totals 10 NADH + 2 FADH2.
- The modern ATP ledger (P/O 2.5 for NADH, 1.5 for FADH2): 10 x 2.5 + 2 x 1.5 = 25 + 3 = 28
  oxidative + 4 substrate-level (2 glycolysis + 2 GTP) = 32 per glucose (the malate-aspartate
  register). The glycerol-phosphate-shuttle register prices the 2 cytosolic NADH at 1.5 each:
  26 oxidative + 4 = 30. The OLD register (P/O 3/2): 34 oxidative + 4 = 38; the 36 variant
  = 38 − 2 shuttle cost. Say '30-32' as the modern consensus and name the old 36-38 register honestly.
- The pmf register: 59.2 mV per pH unit at 25 °C (2.303RT/F); a modeled proton motive force
  of 150 mV membrane voltage + 1 pH unit (59 mV) = 209.2 mV ~= the ~200 mV register.
- Sizes: mitochondrion 0.5-1.0 um diameter, 1-4 um long; a liver cell carries ~1000-2000
  mitochondria; a chloroplast is typically 4-6 um across (lens-shaped); a mesophyll cell
  carries 20-40 chloroplasts (NCERT register).
- Thylakoids: each granum stacks 10-20 thylakoids; a chloroplast carries 10-100 grana;
  the product ladder: 100-2000 thylakoids per chloroplast.
- Ribosomes: bacterial + chloroplast ribosomes are 70S-type (50S + 30S); the eukaryotic
  cytoplasmic ribosome is 80S (60S + 40S); SEDIMENTATION S IS NOT ADDITIVE — the trap:
  50 + 30 = 80 but the particle is 70S; 60 + 40 = 100 but the particle is 80S. The honest
  refinement: animal mitochondrial ribosomes sediment near 55S but keep the 70S-type
  bacterial architecture.
- The Calvin ledger (in the stroma): per G3P the cycle spends 6 ATP (reduction) + 3 ATP
  (regeneration) = 9 ATP and 6 NADPH on 3 CO2 fixed; per glucose (2 G3P): 18 ATP +
  12 NADPH on 6 CO2.
- The light-reaction stoichiometry: 2 H2O -> O2 + 4 H+ + 4 e-; the Z-scheme passes each
  e- through TWO photosystems (P680 in PSII, P700 in PSI), so 4 x 2 = 8 photon captures
  per O2; 4 e- / 2 e- per NADPH = 2 NADPH per O2.
- Quiz key (answer-index sequence, EXACT): [4, 1, 1, 0, 2].

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'The Cell Keeps Two Kinds of Power Plant' — the energy problem: food energy vs light
   energy; ELI5: a kitchen that can cook meals (mitochondrion burns sugar) and a rooftop
   solar panel (chloroplast catches sunlight); both are organelles — tiny organs with jobs.
2. 'The Mitochondrion: the Respiration Site' — outer membrane (porin doors) + folded inner
   membrane (cristae — the folded workbench) + matrix (the jelly floor); glycolysis outside
   (cytosol), link step, TCA in the matrix, the electron chain on the cristae; the ATP
   ledger 30-32 (modern) with the honest old 36-38 register; sizes 0.5-1.0 um x 1-4 um;
   1000-2000 in a liver cell (table).
3. 'The Proton Ladder: How the Power Plant Really Charges' — chemiosmosis (Peter Mitchell,
   Nobel 1978); the pmf ~200 mV register built from 150 mV voltage + 59.2 mV per pH unit;
   ATP synthase (F0 in the membrane, F1 head) — a tiny water wheel spun by protons.
4. 'The Chloroplast: the Photosynthesis Site' — envelope (2 membranes), stroma (the syrupy
   floor), thylakoids stacked into grana (10-20 per stack, 10-100 stacks, the 100-2000
   ladder); the light reactions on the thylakoids (P680/P700, 2 H2O -> O2 + 4 H+ + 4 e-,
   8 photons per O2, 2 NADPH per O2), the Calvin cycle in the stroma (9 ATP + 6 NADPH per
   G3P; 18 + 12 per glucose); sizes 4-6 um, 20-40 per mesophyll cell (table).
5. 'Same Craft, Two Fuels' — the comparison table: two membranes, own circular DNA, 70S-type
   ribosomes, divide by fission, inner folded surface (cristae vs thylakoids), fuel in
   (sugar vs light + water), energy currency out (ATP both); the four shared features are
   the door into 5.2.
6. Closing calibration: why both plants matter for exams (NEET prices the organelle
   structure; the MCAT prices the ledger; IBO prices the comparison); terms block (8 terms:
   mitochondrion, cristae, matrix, chemiosmosis, chloroplast, thylakoid, granum, stroma);
   an exam callout.

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- cell5AFig1: the mitochondrion cut-open (outer membrane, folded inner membrane as cristae,
  matrix labeled; scale hint 0.5-1.0 um) + caption.
- cell5AFig2: the ATP ledger bars (glycolysis 2, link->TCA substrate 4 total? NO — draw the
  28 oxidative vs 4 substrate split of the 32 ledger, with the 30 GP-shuttle and old-38 marks
  as reference lines) + caption.
- cell5AFig3: the chloroplast cut-open (envelope, stroma, one granum of stacked coins,
  thylakoid lumen) + caption.
- cell5AFig4: the pmf ladder (150 mV + 59.2 mV = 209.2 mV near the ~200 mV bar; the ATP
  synthase wheel sketch) + caption.
- SOLUTION figures: cell5ASol1 on the L2 TCA count (the 6+2+2 census bars);
  cell5ASol2 on the L3 Calvin ledger (9 ATP = 6+3 split, 6 NADPH);
  cell5ASol3 on the L4 photon census (the Z-scheme 4 e- x 2 = 8 ledger). Captions accurate +
  referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): name the two power plants and each one's fuel + product; name the compartment
  where the TCA cycle runs (the matrix) and where the Calvin cycle runs (the stroma).
- L2 (3): compute glycolysis net ATP from 4 made - 2 invested (2) and name its site (cytosol);
  count the TCA per glucose: 6 NADH + 2 FADH2 + 2 GTP from two acetyl-CoA turns; compute the
  modern oxidative subtotal 10 x 2.5 + 2 x 1.5 (28) and the modern total 28 + 4 (32).
- L3 (3): the old register: 10 x 3 + 2 x 2 = 34 + 4 = 38; name the 36 variant's shuttle cost;
  compute the modeled pmf 150 + 59.2 = 209.2 mV ~= ~200 mV; read the S trap: 50S + 30S
  sediment as 70S although 50 + 30 = 80 — say why S is not additive.
- L4 (3): the Calvin ledger: compute 6 + 3 = 9 ATP and 6 NADPH per G3P, then 18 + 12 per
  glucose; the photon census: 4 e- x 2 photosystems = 8 per O2, and 4/2 = 2 NADPH per O2;
  the thylakoid ladder: 10-20 per granum x 10-100 grana = 100-2000.
- L5 (2): derive why per-glucose Calvin cost is exactly double the per-G3P cost (2 G3P per
  glucose); explain chemiosmosis in five-year-old words (the water-wheel) while keeping the
  pmf numbers exact.
- L6 (2): derive the full 32-ledger term by term (2 glycolysis + 5 link NADH value + 15 TCA
  NADH value + 3 FADH2 value + 2 GTP + 5 cytosolic NADH value via malate-aspartate) and show
  the GP-shuttle step to 30; essay: one shared craft, two fuels — name the four shared
  features and predict what they imply about history (the door into 5.2).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [4, 1, 1, 0, 2]; every explain >= 40 chars and says why the wrong options fail; design the
questions so the correct option lands on the pinned index)

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command
  DOUBLE-backslashed in TS source ('\\frac', '\\times'); derivation `result` math inside
  $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad'
  joins; plain-text fields (captions, terms defs, quiz q/options/explain, concepts,
  objectives) show NO '^' (use Unicode superscripts like CO\u2082, H\u2082O, m s\u207B\u00B9) and use
  U+2212 for minus; no lone backslash-letter anywhere outside math.
- NO literal '*' character in ANY reader-facing field (the run-56 markdown star-pairer bug):
  write '\\ast' inside math, the asterisk glyph U+2217 in prose, or reword.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes
  >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox;
  minus in SVG text U+2212; every SVG honest aria-label or title/desc.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) —
  write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then
  quiz) and SAVE after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT
  touch any other file. Return the file path + a 10-line summary (word estimate, the
  census you built, the figure count).
