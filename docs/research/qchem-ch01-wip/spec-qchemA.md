# SPEC seat A — qchem-the-crisis-registers (Quantum Chemistry ch.1 'The Chemical Origins of Quantum', lesson 1.1)

EXAM-GAP LANE RUN 9, rotation slot 10 (chemistry/quantum-chemistry — the book's FIRST written chapter).
STATE: chemistry-lane collision NEGATIVE (they are on foundation-chemistry ch.4; quantum-chemistry is 8th in their registry order).
Pin register (GREEN 128/128, run BEFORE prose): docs/research/qchem-ch01-wip/pin_check_qchem1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch01-wip/part-qchemA.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonQchemA: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch01-wip/v-qchemA.ts
   - imports countLessonWords from '../../../src/data/library/types' and { lessonQchemA as lesson } from './part-qchemA'
   - ENGINE section recomputes EVERY pinned number you use (E01..E20+), PINS section audits the part (P01..P25+)
   - final line prints exactly `qchemA TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/qchem-ch01-wip/v-qchemA.ts

## STAGED SAVES (mandatory — write early, often)
Skeleton first (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]),
then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running the engine after each stage.

## Lesson identity
- id: 'qchem-the-crisis-registers'; number: '1.1'; title: 'The Crisis Registers'
- prerequisites: ['mod-the-classical-failure', 'mod-plancks-postulate']
- concepts (5-8): photoelectric effect, work function, threshold wavelength, Dulong-Petit rule, Einstein heat capacity,
  Balmer series, line spectrum, quantization
- objectives: exactly 5 items; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata']
- NO 'words' field (honest counts only)

## THE VOICE (Cengage style, binding)
- Definitions open formally — "*X* is said to be ... if ..." — symbolic restatement on its own line.
- Example runs: "For example," + `list` marker 'roman' ((i),(ii),(iii)).
- Notes/cautions single-idea callouts (insight -> Note, warn -> Caution, definition, exam -> Exam corner).
- Exam corner: GATE CY physical-chemistry Section 1 ground, CSIR-NET chemical sciences Part B, JEE Advanced
  modern-physics bridge (cross-ref the physics shelf's modern book, written ch.1), university physical-chemistry papers.
- Every non-trivial formula gets a `derivation` block (steps one move per line, Result in $...$ clauses).
- This is the CHEMIST's telling: position every register from the bench (molar units, kJ/mol, the electron in the metal).
  The blackbody ground is CROSS-REFERENCED to mod-the-classical-failure / mod-plancks-postulate (written) — recall briefly
  in one para + callout, do NOT re-derive it here.

## Numbers you MUST use (from the pin register — no others)
- h/e = 4.135667696e-15 V s; hc = 1239.841984 eV nm.
- Work functions (handbook, cited as such): Cs 2.14 eV -> threshold 579.37 nm; Zn 4.3 eV -> 288.34 nm; Pt 6.35 eV -> 195.25 nm.
- 2.50 eV photon on Cs: KE_max = 0.360 eV. The Balmer-alpha photon 1.88865 eV < 2.14: no emission from Cs;
  the Balmer-beta photon 2.54968 eV > 2.14: KE_max = 0.40968 eV (the sodium-lamp-vs-cesium story).
- Einstein 1907 heat capacity: 3R = 24.9434 J/mol/K; C_v(T = theta_E/4) = 7.5850 J/mol/K = 30.41% of 3R;
  C_v(T = theta_E) = 22.9647 = 92.07% of 3R; the high-T limit x^2 e^x/(e^x-1)^2 -> 1.
- Balmer's 1885 empirical formula lambda = 364.56 n^2/(n^2-4) nm (air): 656.2852 / 486.2737 / 434.1719 / 410.2947 nm for n = 3..6.
- Historical: Hertz 1887 (the discovery), Lenard 1902 (energy independent of intensity), Einstein 1905, Millikan 1916
  (h from the stopping-voltage slope); Dulong-Petit 1819; Einstein 1907; Debye 1912 (T^3, named not derived);
  Balmer 1885 (a schoolteacher's arithmetic), Rydberg 1888 (the general form). No invented quotes.

## Figures (>= 4 body, kind:'figure', self-contained SVG via builders qchemAFig1..N)
Palette: DLD SLATE census — const cA = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706',
orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8',
white:'#ffffff', paper:'#ffffff' } — HARD-CODED hexes ONLY; these 11 hexes are the WHOLE allowed census (no other hex; no currentColor).
Font const fA = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
SVG laws: structure strokes >= 1.2 px; text via helper `qchemATxt` with stroke="#ffffff" stroke-width="3" paint-order="stroke"
halo; minus is U+2212 NEVER ASCII hyphen in figure text; NO caret ^ in SVG text args — superscripts as Unicode (10⁻³, s⁻¹)
or reword; labels match prose terminology; viewBox sized for 390px readability; no label overlaps (>= 30 px clearance).
Body figure plan:
  Fig1 The four crisis registers — a 2x2 map: the blackbody (cross-ref tag), the photoelectron, the heat capacity, the line spectrum.
  Fig2 The threshold ladder — Cs/Zn/Pt work-function bars with their pinned threshold wavelengths on a wavelength axis.
  Fig3 The Einstein heat-capacity curve — C_v/(3R) vs T/theta_E with the two pinned points (1/4 -> 30.41%, 1 -> 92.07%) marked.
  Fig4 The Balmer strip — the four pinned lines on a 400-700 nm axis, the 364.56 nm limit tick off-scale-left.
Solution figures (>= 3, embedded in exercise questions' figures arrays): the threshold-ladder panel for the photoelectric
exercise, the Einstein-curve panel for the heat-capacity exercise, the Balmer-strip panel for the series exercise.
Every drawn value computed from that solution's own numbers.

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [1,3,2,0,4] (the answer INDICES in order). Q themes: work function meaning; threshold
arithmetic 1239.84/phi; the Einstein low-T drop; Balmer's n^2/(n^2-4); the photoelectric intensity-independence.
Every option plausible, `explain` > 40 chars. Prose numbers inside q/options/explain obey the superscript law (no carets).

## Exercises (kind:'exercises' BLOCK; census L1..L6 = 2/3/3/3/2/2 = 15 questions)
Levels: L1 x2, L2 x3, L3 x3, L4 x3, L5 x2, L6 x2. Every question: `q`, full worked `solution` as a STEPS ARRAY
(one move per line, connectives lead: 'Now,'/'So,'/'Hence'), terminal `answer` field.
Pinned answers include: threshold of Cs = 579.37 nm; KE_max of a 2.50 eV photon on Cs = 0.360 eV; C_v at T = theta_E/4
= 7.5850 J/mol/K; the Balmer n=5 line = 434.17 nm (air); the Balmer-beta-on-cesium KE = 0.40968 eV.
>= 3 questions carry `figures` arrays with solution SVGs built from the same helper.

## Formula cards (kind:'formula', KaTeX escaped: every TeX command double-backslashed in TS strings)
Einstein photoelectric E = h nu = phi + KE_max; threshold lambda_0 = hc/phi; Einstein heat capacity
C_v = 3R x^2 e^x/(e^x-1)^2 with x = theta_E/T; Balmer lambda = B n^2/(n^2-4).

## Word floor: countLessonWords(lesson) >= 6000 (target 6,100-6,800). Run the engine after every stage.
