# COMMON_SPEC — modern-physics ch.5 'Matter Waves and Uncertainty' (EXAM-GAP LANE RUN 65, job 555249)

Every seat MUST read this file in full, plus `GROUND.md`, before writing anything.
You are one seat of a 4-lesson whole-chapter swarm. Your deliverables (in order):
1. `docs/research/mod-ch05-wip/v-mod5X.ts` — YOUR engine (a bun-runnable TS
   script with numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/mod-ch05-wip/v-mod5X.ts`), print a `TOTAL: n pass, m fail`
   line, save often. If a check fails, fix the PROSE PLAN (or the check) —
   never ship a number the engine contradicts.
2. `docs/research/mod-ch05-wip/check_mod5X.ts` — your census harness (the
   `docs/research/mod-ch04-wip/check_mod4A.ts` pattern: words, quiz census +
   key match, exercises census + Sol. lead + solution arrays + answer
   presence, connective-led move census, figure census, table/derivation/
   example census, caret scan, lone-backslash scan, Figure-N scan). Run it
   clean (`bun run docs/research/mod-ch05-wip/check_mod5X.ts`).
3. `docs/research/mod-ch05-wip/part-mod5X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonMod5X: Lesson`.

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

## The world (pinned by pin_check_mod5.py 129/129 GREEN — never invent a digit)

Read `GROUND.md` for the full number census. The short form:
- the electron-wavelength register: λ(Å) = 12.27/√V textbook form; engine
  λ(1 V) = 12.264260 Å; 54 V → 1.668954 Å; 100 V → 1.226426 Å; thermal
  neutron 300 K → 1.778856 Å; thermal electron → 76.2765 Å; dust 1e-9 kg at
  1 m/s → 6.62607015e-25 m.
- the Davisson-Germer register: predicted 1.668954 Å vs the Bragg read
  2×0.91×sin65° = 1.649480 Å (honest 1.16%); the 44 V empty curve (> 2d);
  onset 45.408 V; Nobel 1937.
- the uncertainty register: ħ/2 = 5.2728591e-35 J·s = h/4π; electron in an
  atom KE_min 0.952496 eV; nucleon in a nucleus KE_min 51.875 keV; electron
  in a nucleus 95.250 MeV (impossible); the hydrogen estimate 13.605693 eV =
  Ry EXACTLY; linewidth Δf = 7.957747e6 Hz at τ = 1e-8 s; slit a·Δp_x = h.
- the thought-experiment register: gamma-ray microscope product = h/2 exactly
  at every (λ, α); the kick ledger 500 nm = 0.2453% vs 10 pm = 122.656× of a
  1-eV electron's momentum.

## THE CHAPTER'S TEACHING ARC (the spine)

Ch.4 left the photon carrying momentum (mod-photons-have-momentum). Ch.5
flips the coin: if waves of light can act like particles, particles of matter
must act like waves. 5.1 states de Broglie's hypothesis and prices the
wavelength arithmetic; 5.2 watches the electron diffract (Davisson-Germer) —
the vindication; 5.3 derives the price of knowing where AND how fast (the
uncertainty pair) with the hydrogen ground state as the tour de force; 5.4
prices Heisenberg's microscope and the which-path trade — the thought
experiments — and closes with complementarity read honestly.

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
  options fail (>= 40 chars each; run-64 raised floor: aim >= 80). YOUR KEY
  IS PINNED — arrange the options so the correct answers sit at the pinned
  indices. Never mention "answer" in the q text. Quiz sits as the LAST
  content block before exercises; exercises LAST.
- The result-box convention: derivation `result` math inside `$...$` with
  SHORT clauses; derivation `title`s and step `label`s render PLAIN (no
  $...$). THE DERIVATIONSTEP LAW: derived results ride the BLOCK level
  (derivation `result`), step math rides the step `formula` field (KaTeX, no
  $ delimiters) — never bury a result inside a step's formula.
- Inline math in paras/table cells: `$...$` KaTeX. TeX commands in TS string
  literals need DOUBLE backslashes (`\\rightarrow`). In SVG text: PLAIN text
  only — no $, no markup; minus is U+2212 '−'; no caret `^` (superscripts in
  plain text use Unicode superscripts like 2ⁿ, 10⁻³¹, λ′; in math use KaTeX).
- Long inline math: split `$...$` spans into short clauses so 390px never
  overflows (the long-inline-math clause law).
- Figures: self-contained SVG strings (viewBox, `role="img"`, aria-label),
  the vivid warm palette ONLY (11 hexes below), font const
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
  prerequisites MUST resolve to WRITTEN lessons (the ch.5 ids resolve after
  assembly; earlier-chapter ids are already live).

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonMod5X: Lesson = { id, number: '5.N', title, concepts, objectives, prerequisites, sources, blocks }
export { lessonMod5X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (m5ATxt, m5AFig1...) so no cross-seat name can collide.
- No lone backslash-letter anywhere; TeX inside TS strings double-backslashed.
- Word count: aim 6,800-7,500 raw words. Quality > padding: every number from
  the pinned census, every claim earned.

## Hygiene laws (amendments 15/16 + the raw-TeX repair)

- No caret `^` in any PLAIN text (SVG text incl. aria-labels, table cells,
  quiz q/options/explain, captions, objectives, terms, concepts, titles) —
  powers are Unicode superscripts (10⁻³¹, ms⁻¹, 10⁻¹⁰, Å, pm) or $...$ KaTeX.
- SVG text elements: plain text, U+2212 minus '−', no raw tags inside, no
  `->` (use → or words), no `##`.
- No blue/indigo/retired hexes; the vivid warm set only. No emoji anywhere.
  No "TODO". No placeholders. No markdown symbols (**, ##, |---|) outside
  block text where the reader renders them.
- Straight apostrophes in double-quoted TS strings.
- Byte-honesty: the engines re-run inside the chapter verifier — a number
  the engine cannot reproduce must NOT appear in the prose.
- STAGE EARLY: write your engine first, run it, then write the part file in
  sections (helpers + figure builders FIRST, then prose blocks, then quiz +
  exercises LAST), SAVING after every major section (the staged-window law —
  a seat that dies must leave a staged engine + partial part behind).
- Physics honesty: wavelengths are non-relativistic unless stated (the
  relativistic 100-keV case is pinned where used); the DG model-geometry
  3° gap is NAMED; textbook 12.27 is a rounding of 12.264260 — say so once
  and use the engine values elsewhere.
