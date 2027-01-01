# COMMON_SPEC — modern-physics ch.6 'The Nucleus at First Pass' (EXAM-GAP LANE RUN 66, job 555249)

Every seat MUST read this file in full, plus `GROUND.md`, before writing anything.
You are one seat of a 5-lesson whole-chapter swarm. Your deliverables (in order):
1. `docs/research/mod-ch06-wip/v-mod6X.ts` — YOUR engine (a bun-runnable TS
   script with numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/mod-ch06-wip/v-mod6X.ts`), print a `TOTAL: n pass, m fail`
   line, save often. If a check fails, fix the PROSE PLAN (or the check) —
   never ship a number the engine contradicts.
2. `docs/research/mod-ch06-wip/check_mod6X.ts` — your census harness (the
   `docs/research/mod-ch05-wip/check_mod5A.ts` pattern: words, quiz census +
   key match, exercises census + Sol. lead + solution arrays + answer
   presence, connective-led move census, figure census, table/derivation/
   example census, caret scan, lone-backslash scan, Figure-N scan). Run it
   clean (`bun run docs/research/mod-ch06-wip/check_mod6X.ts`).
3. `docs/research/mod-ch06-wip/part-mod6X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonMod6X: Lesson`.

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

## The world (pinned by pin_check_mod6.py 188/188 GREEN — never invent a digit)

Read `GROUND.md` for the full number census. The short form:
- the AME2020/CODATA register: 1 u = 931.49410242 MeV; mH-1 atom
  1.007825031898 u; neutron 1.00866491595 u; proton 1.007276466621 u;
  electron 0.000548579909065 u; the Fe-56 ledger 26·mH + 30·mn = 56.463399 u
  vs 55.93493633 u (Δm = 0.528462 u).
- the binding ledger: deuteron 2.224566 MeV (1.112283/n); ⁴He 28.2956 MeV
  (7.0739/n); ¹²C 92.1617 (7.6801/n); ¹⁴N 104.6598 (7.4750/n); ¹⁶O 127.6193
  (7.9762/n); ⁵⁶Fe 492.2537 (8.7904/n); ⁵⁸Fe 8.7923/n; ⁶²Ni 545.2612
  (8.7946/n — the TRUE peak, +0.0042 over Fe-56); ²³⁸U 1801.69 (7.5701/n);
  ²²⁶Ra 7.6625/n.
- the radioactivity ledger: λ = ln2/T½; Ra-226 λ = 1.37278e-11 s⁻¹ at 1600 y,
  1 g → 3.65658e10 Bq vs Ci 3.7e10 (the −1.1749 percent gap NAMED); C-14
  λ = 3.83330e-12 s⁻¹ at 5730 y, pure C-14 1.64939e11 Bq/g, living carbon
  engine 0.23078 Bq/g vs the 0.226 standard (the −2.077 percent gap NAMED),
  ages 5730/11460/5752.9/22920 y; I-131 λ = 9.99668e-7 s⁻¹ at 8.0252 d,
  24 d → 0.12582, 48 d → 0.01583; Co-60 λ = 4.16673e-9 s⁻¹ at 5.2714 y;
  U-238 λ = 4.91589e-18 s⁻¹ at 4.468e9 y; U-235 λ = 3.11996e-17 s⁻¹ at
  7.04e8 y (ratio 6.3432); the ladder 0.5/0.25/0.125/0.0625; e⁻¹ = 0.36787944.
- the fission ledger: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n, Δm = 0.18603287 u →
  PROMPT 173.2927 MeV (the ~170 WNA register), cascade carry ≈ 26.7 MeV, the
  canonical ~200 MeV total (3.204353268e-11 J; 0.734293 MeV/nucleon); 1 g →
  2.562123e21 fissions → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg
  of coal at 30 MJ/kg; ~2.43 prompt neutrons; delayed fraction 0.66 percent.
- the fusion ledger: 4¹H → ⁴He + 2e⁺ + 2ν, Δm = 0.0286968735 u → 26.7309 MeV
  (6.6827/n); D-T 17.5886 MeV (3.5177/n); 9.1016× per-nucleon over fission;
  the Sun ṁ = 4.27925e9 kg/s, lifetime 10.309 Gyr; the D-T barrier 0.444126
  MeV at 3.24258 fm vs solar kT 1.35387 keV (0.003049 — tunneling); NIF 2022
  gain 3.15/2.05 = 1.5366.
- the size ledger: R = 1.2·A^(1/3) fm — 27 → 3.6 EXACTLY; 56 → 4.59103; 208 →
  7.10999; 238 → 7.43659; density 2.29412e17 kg/m³ (A-independent), teaspoon
  1.14706e12 kg, 2.02304e13 × lead; the 1911 bound 41.3626 fm (5.9244× the
  true Au radius); ħc = 197.3269804 MeV·fm, the 200-MeV electron probe
  0.986635 fm.

## THE CHAPTER'S TEACHING ARC (the spine)

Ch.5 left the wave-particle door open (mod-thought-experiments). Ch.6 walks
INTO the nucleus — the first pass that the deep nuclear-physics book will
deepen later. 6.1 counts the nucleus's contents (Z, A, N, isotopes, isobars,
isotones — the notation every exam assumes); 6.2 builds the mass-defect
ledger and the binding-energy curve with the Ni-62 peak named honestly; 6.3
reads radioactivity's law with the half-life craft and the dating + medical
registers; 6.4 previews the curve's two arms — fission and fusion — with
their energy honesty; 6.5 sizes the nucleus and reads the constant density —
the doorway to the liquid drop. NOTE the deliberate TOC order: fission/fusion
(6.4) sits BEFORE size (6.5) — the energy story completes before the geometry
story opens.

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
  prerequisites MUST resolve to WRITTEN lessons (all mod-* ids of ch.1-5 are
  live; the foundation-physics and chemistry ids are live).

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonMod6X: Lesson = { id, number: '6.N', title, concepts, objectives, prerequisites, sources, blocks }
export { lessonMod6X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (m6ATxt, m6AFig1...) so no cross-seat name can collide.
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
- Physics honesty: the mass ledgers use ATOMIC masses with the electron
  books named as canceled; the ~200 MeV fission register is the TOTAL
  available (the 173.2927 MeV prompt is the channel's mass ledger — name
  both, never conflate); the Ci and the 0.226 Bq/g standard are HISTORICAL
  registers whose small gaps from today's engine values are NAMED; Ni-62,
  not Fe-56, tops the curve.
