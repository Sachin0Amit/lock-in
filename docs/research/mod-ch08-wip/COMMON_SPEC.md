# COMMON_SPEC — modern-physics ch.8 'The Modern Synthesis' (EXAM-GAP LANE RUN 68, job 555249, THE BOOK CLOSE)

Every seat MUST read this file in full, plus `GROUND.md`, before writing anything.
You are one seat of a 4-lesson whole-chapter swarm. Your deliverables (in order):
1. `docs/research/mod-ch08-wip/v-mod8X.ts` — YOUR engine (a bun-runnable TS
   script with numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/mod-ch08-wip/v-mod8X.ts`), print a `TOTAL: n pass, m fail`
   line, save often. If a check fails, fix the PROSE PLAN (or the check) —
   never ship a number the engine contradicts.
2. `docs/research/mod-ch08-wip/check_mod8X.ts` — your census harness (the
   `docs/research/mod-ch07-wip/check_mod7A.ts` pattern: words, quiz census +
   key match, exercises census + Sol. lead + solution arrays + answer
   presence, connective-led move census, figure census, table/derivation/
   example census, caret scan, lone-backslash scan, Figure-N scan). Run it
   clean (`bun run docs/research/mod-ch08-wip/check_mod8X.ts`).
3. `docs/research/mod-ch08-wip/part-mod8X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonMod8X: Lesson`.

## THE BORN-ELI5 LAW (amendment 17/18 — binding, this chapter is NEW)

Every paragraph is written in ELI5 pedagogy per `docs/project/ELI5_PEDAGOGY.md`
from the FIRST draft: tiny sentences (aim <= 15 words, hard cap ~25), one idea
per sentence; home-first analogies from a child's world before the technical
name arrives; name-and-gloss at every technical term's first use (the bold
name + a one-line plain gloss right beside it); warm coach voice (direct
"you", tiny questions, steady encouragement — never baby talk); show-then-tell
(a tiny concrete scene before every formal statement). THE CENGAGE ANCHORS
STAY: every `definition` callout opens formally ("X is said to be ... if ...")
and carries, INSIDE the same callout, a second line beginning exactly
"In five-year-old words: ..." with the plain gloss; solution chains keep the
Sol./Now,/So,/Hence staircase with the terminal `answer:` line, no step
numbers. Math, figures, quiz keys, answers and pinned facts stay exact — only
the words around them simplify. Never thin: >= 6,300 counted words of body
prose per lesson (write ~7,000 raw to be safe).

## The world (pinned by pin_check_mod8.py 152/152 GREEN — never invent a digit)

Read `GROUND.md` for the full number census. The short form:
- the CODATA-2018 register: h = 6.62607015e-34 J·s, e = 1.602176634e-19 C,
  c = 2.99792458e8 m/s, k_B = 1.380649e-23 J/K, m_e = 9.1093837015e-31 kg,
  m_p = 1.67262192369e-27, m_n = 1.67492749804e-27, ħ = 1.0545718176e-34,
  ħ/2 = 5.2728591e-35, hc = 1239.841984 eV·nm, λ_C = 2.426310238683092e-12 m,
  R∞ = 1.0973731568539e7 /m, R_H = 1.0967758e7 /m, α = 7.2973525693e-3,
  μ_B = 9.2740100783e-24 J/T = 5.788382e-5 eV/T, Wien b = 2.897771955e-3 m·K,
  V_T(300 K) = 25.852 mV, kT(300 K) = 0.025852 eV.
- the photon-price ladder: 500 nm → 2.479684 eV; 400 nm → 3.099605;
  250 nm → 4.959368; 700 nm → 1.771203; 656.47 nm → 1.888650;
  121.57 nm → 10.198585; p(500 nm) = 1.32521403e-27 kg·m/s;
  λ_min(50 kV) = 24.796840 pm.
- the matter-wave ledger (ch.5 re-anchors): electron λ(Å) = 12.264260/√V —
  1 V → 12.264260; 10 V → 3.878299; 54 V → 1.668954; 100 V → 1.226426;
  150 V → 1.001373; 1000 V → 0.387830; λ = 1 Å at 150.412 V; proton 1 V →
  0.286211 Å (√(m_p/m_e) = 42.850352), 100 V → 2.862114 pm; thermal proton
  λ = 1.780081 Å, thermal neutron λ = 1.778856 Å at 300 K; DG: d = 1.65 Å,
  Bragg 2d = 1.82 Å, 44 V → 1.848907 (no first order), 48 V → 1.770193,
  the 50-degree detector register.
- the complementarity registers: the Englert bound V² + D² ≤ 1 —
  D = 0 → V ≤ 1; D = 0.6 → V ≤ 0.8 EXACT; D = 0.8 → V ≤ 0.6;
  D = 0.28 → V ≤ 0.96 EXACT; Δx = 0.1 nm → Δp ≥ 5.272859088230783e-25
  kg·m/s → Δv ≥ 578838.1806073801 m/s ≈ 5.79e5 m/s (α·c = 2187691.2636430627
  m/s → the shipped 2.1877e6).
- the door registers: box E₁ = 0.376030 eV (electron, L = 1 nm), E₂ =
  1.504121, E₃ = 3.384271, the 1→2 photon = 1099.06 nm (infrared named);
  21-cm line: ν = 1.42040575177e9 Hz → 21.106114 cm, E = 5.874326e-6 eV;
  liquid-drop Krane register (a_v 15.5, a_s 16.8, a_c 0.72, a_a 23.0): Fe-56
  walk surface 4.391167 + Coulomb 2.184381 (468/214.248) + asymmetry 0.117347
  → B/A = 8.807105 vs MEASURED 8.7904 (the 0.0167 gap named); magic numbers
  2, 8, 20, 28, 50, 82, 126; R = 1.2·A^(1/3): 27 → 3.6 fm EXACT; band gaps
  Si 1.12 / Ge 0.72 eV; n_i(Si) = 1.0e10 /cm³.
- the arc spine re-anchors: Wien Sun 5778 K → 501.518 nm, 300 K → 9.66 µm,
  966 K → 3.00 µm; E₁ = 13.605693 eV; the series census (Lyman-α 121.57 nm;
  Balmer 656.47 vacuum / 656.28 air named, 486.27, 434.17, 410.29);
  Ra-226 1600 y → λ 1.37278e-11 s⁻¹; C-14 5730 y → λ 3.83330e-12 s⁻¹;
  the Ni-62 peak 8.7946 MeV/n; 1 g U-235 → 82.1 TJ/kg; m_e c² = 511 keV.

## THE CHAPTER'S TEACHING ARC (the spine — the BOOK CLOSE)

Ch.7 closed the devices door. Ch.8 steps BACK to see the whole map: what the
seven chapters built, how the two faces (wave and particle) fit together,
and where the deep books wait. 8.1 'The Duality Ledger' reads the double
experiment: light shows BOTH faces (photoelectric = the particle face,
interference = the wave face) and matter shows BOTH faces (cathode tracks =
the particle face, DG diffraction = the wave face) — one ledger, four
entries, every number already shipped in chs 2+5 re-priced in one table.
8.2 'Complementarity Read' names the honest grammar: the two faces never
appear in ONE experiment — which-path knowledge dims the fringes (the
Englert bound V² + D² ≤ 1 priced) and the uncertainty pair is the same
grammar in the position-momentum drawer. 8.3 'The Deep Map' walks the four
deep doors — quantum mechanics (the formalism), atomic physics (the spectra
deep), nuclear physics (the nucleus deep), solid-state physics (the bands
deep) — with one worked taste register per door. 8.4 'The Doors Named'
names each door's exam register (what JEE Main / NEET / boards / the
university papers price in each), re-reads the whole book's arc in one
summary (blackbody → photon → atom → X-ray → wave → nucleus → device →
synthesis), and closes with the survey's honest limits. NOTE the deliberate
arc: the map (8.3) comes BEFORE the exam-facing doors (8.4) — understand
first, then aim.

## Format contract (BOOK_FORMAT essentials)

- Block types you may use: para, heading, callout (insight/warn/definition/
  theorem/historical/exam), terms, equation, derivation, example, figure
  (inline SVG string), table, list (marker 'roman' for example runs),
  quiz (5 questions), exercises (15 questions L1..L6 = 2/3/3/3/2/2 with
  steps-array solutions), formula, algorithm.
- Every exercise `solution` is a steps ARRAY (>= 3 steps; Cengage chain:
  first line sets up with "Sol. ...", one move per line, connective-led lines
  start Take/Try/Check/Now,/So,/or/Hence/Split/But/And/Case, final `answer:`
  line — never "Answer:" prefix text, no step numbers). >= 4 of the 15
  questions must be labeled "exam-style" in their question text (JEE Main /
  NEET / board style).
- Quiz: 5 items, `answer` = option INDEX (0-based), `explain` says why wrong
  options fail (>= 80 chars each). YOUR KEY IS PINNED — arrange the options
  so the correct answers sit at the pinned indices. Never mention "answer"
  in the q text. Quiz sits as the LAST content block before exercises;
  exercises LAST.
- The result-box convention: derivation `result` math inside `$...$` with
  SHORT clauses; derivation `title`s and step `label`s render PLAIN (no
  $...$). THE DERIVATIONSTEP LAW: derived results ride the BLOCK level
  (derivation `result`), step math rides the step `formula` field (KaTeX, no
  $ delimiters) — never bury a result inside a step's formula.
- Inline math in paras/table cells: `$...$` KaTeX. TeX commands in TS string
  literals need DOUBLE backslashes (`\\rightarrow`). In SVG text: PLAIN text
  only — no $, no markup; minus is U+2212 '−'; no caret `^` (superscripts in
  plain text use Unicode superscripts like 10⁻³¹, ms⁻¹, ⁵⁶Fe; in math use
  KaTeX).
- Long inline math: split `$...$` spans into short clauses so 390px never
  overflows (the long-inline-math clause law).
- Figures: self-contained SVG strings (viewBox, `role="img"`, aria-label),
  the vivid warm palette ONLY (15 hexes below), font const
  "'Segoe UI', 'Helvetica Neue', Arial, sans-serif", centered labels use
  `text-anchor="middle"`, every `<text>` carries the white halo
  (`stroke="#ffffff" stroke-width="3" paint-order="stroke"`; the ONLY exempt
  text is pure white fill on dark fills). Strokes >= 1.2. Labels >= 11px.
  >= 4 body figures + EXACTLY 3 solution figures (attached to 3 distinct
  exercise questions via `figures: [{caption, svg}]`, 0-2 per question).
  Every figure referenced by surrounding prose; captions teach (no 'Figure N'
  prefixes — the reader auto-numbers).
- Terms: 5-8 term/def pairs per lesson (feeds flashcards). concepts: 5-8
  phrases. objectives: "by the end you will..." list, >= 4 items.
- >= 18 paras, >= 6 headings, every heading followed by >= 2 paras; >= 4
  callouts (one definition with the five-year-old line); >= 1 terms block;
  >= 1 derivation with >= 3 steps; >= 2 examples with >= 3 steps each;
  >= 1 table; >= 1 roman list; >= 3 formula cards; >= 1 equation block.

## THE VIVID WARM PALETTE (the physics shelf's set — the ONLY colors any figure may use)

ink #1c1917, mid #65a30d, green #16a34a, greenInk #166534, teal #0d9488,
tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, panel #fef3c7,
panel2 #ffedd5, sep #fcd34d, grid #5eead4, white #ffffff, paper #fffdf5.
NEVER blue/indigo (#2563eb #3b82f6 #4338ca #4f46e5 #6366f1 #1d4ed8 #60a5fa
#93c5fd #1e40af #1e3a8a). NO retired hexes (#3f6212 #365314 #6b7a72 #b45309
#9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2
#b9c6bd #b9c4bd #7c5a2e).

## Hard floors (the verifier enforces)

- >= 6,300 counted words of body prose per lesson (countLessonWords; write
  ~7,000 raw to be safe).
- 15 exercises, levels exactly L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6
  (2/3/3/3/2/2), every one with a full steps-array solution (>= 3 steps) and
  an `answer`.
- 5 quiz items with the pinned key. >= 4 body figures; EXACTLY 3 solution
  figures total, spread over exactly 3 questions (1 each is cleanest).
- Lesson id and prerequisites exactly as pinned in your seat spec —
  prerequisites MUST resolve to WRITTEN lessons (all chs 1-7 mod-* ids are
  live; the dld-boolean-algebra-axioms cross-shelf id is live).

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonMod8X: Lesson = { id, number: '8.N', title, concepts, objectives, prerequisites, sources, blocks }
export { lessonMod8X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (m8ATxt, m8AFig1...) so no cross-seat name can collide.
- No lone backslash-letter anywhere; TeX inside TS strings double-backslashed.
- Word count: aim 6,800-7,500 raw words. Quality > padding: every number from
  the pinned census, every claim earned.

## Hygiene laws (amendments 15/16 + the raw-TeX repair)

- No caret `^` in any PLAIN text (SVG text incl. aria-labels, table cells,
  quiz q/options/explain, captions, objectives, terms, concepts, titles) —
  powers are Unicode superscripts (10⁻³¹, ms⁻¹, 10⁻¹⁰, Å, fm) or $...$ KaTeX.
- SVG text elements: plain text, U+2212 minus '−', no raw tags inside, no
  `->` (use → or words), no `##`.
- No blue/indigo/retired hexes; the vivid warm set only. No emoji anywhere.
  No "TODO". No placeholders. No markdown symbols (**, ##, |---|) outside
  block text where the reader renders them.
- Straight apostrophes in double-quoted TS strings. NO curly quotes.
- Byte-honesty: the engines re-run inside the chapter verifier — a number
  the engine cannot reproduce must NOT appear in the prose.
- STAGE EARLY: write your engine first, run it, then write the part file in
  sections (helpers + figure builders FIRST, then prose blocks, then quiz +
  exercises LAST), SAVING after every major section (the staged-window law —
  a seat that dies must leave a staged engine + partial part behind).
- Synthesis honesty: the two faces are EXHIBITS, not metaphors — every
  duality claim names its experiment; the Englert bound is a real
  inequality (V and D defined precisely in prose before the bound is
  priced); the map's door registers are the ALREADY-SHIPPED numbers re-read,
  never new physics invented; the deep books are NAMED as the library's own
  next rungs (quantum-mechanics, atomic-physics, nuclear-physics,
  solid-state-physics — named as books, not lesson ids, in the map).
