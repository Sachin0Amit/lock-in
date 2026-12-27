# SPEC cg503 — Seat 5.3 'Tangents and Normals to the Parabola' (MATHS RUN 160)

You author ONE lesson of the LockIn Library (coordinate-geometry book, ch.5 'The
Parabola'). Workhorse for the whole chapter: **y² = 12x (a = 3)** — focus (3, 0),
directrix x = −3, latus rectum 12, semi-latus rectum 6. Parametric point
P(t) = (3t², 6t). Read these repo files first (they are your full contract):

1. `docs/research/cg-ch05-wip/part-cg502-helpers.ts` — the builder pattern (copy
   the conventions exactly, prefix everything `cg503`).
2. `docs/research/cg-ch05-wip/part-cg502-body.ts` — the Lesson-object pattern
   (block kinds, exercises ladder, quiz, formula rows).
3. `docs/project/ELI5_PEDAGOGY.md` — the voice law (BINDING: this lesson is
   authored 2026-12-28, after the ELI5 amendment).
4. `scripts/pin_check_cg5.py` — the pin engine (96/96 GREEN). Your numbers
   below are the 53xx block.

## DELIVERABLES (staged; write to disk EARLY, after each stage)

- **STAGE A** → `docs/research/cg-ch05-wip/part-cg503-helpers.ts`
  Pure SVG builders, prefix `cg503` (palette const `cg503C`, font, Txt/Halo/
  Line/Dot/Rect/Axes/Plate/Parab/Svg helpers on the cg502 pattern). Then these
  7 BODY figure builders + 3 SOLUTION figure builders (true-to-scale for
  y² = 12x, on the scale-13 px/unit pattern of cg502):
  1. `cg503TangentPointSvg` — tangent at (3, 6): line y = x + 3, contact dot,
     focus, directrix x = −3, the tangent meeting the axis at (−3, 0).
  2. `cg503SlopeFormSvg` — two slope-form tangents m = 4/3 (contact
     (27/16, 9/2)) and the t = 2 tangent 2y = x + 12 (slope 1/2), contacts marked.
  3. `cg503DirectrixMeetSvg` — the focal chord P(2)→P(−½) and its two tangents
     meeting at (−3, 9/2) ON the directrix x = −3.
  4. `cg503PairTangentsSvg` — pair of tangents from (−1, 2): y = x + 3 and
     y = −3x − 1, contacts (3, 6) and (1/3, −2), chord of contact y = 3x − 3.
  5. `cg503NormalAnatomySvg` — at (3, 6): tangent y = x + 3 meeting axis at
     (−3, 0) (subtangent 6 = 2x₁), normal y + x = 9 meeting axis at (9, 0)
     (subnormal 6 = 2a), lengths 6√2 both.
  6. `cg503ThreeNormalsSvg` — the three normals from (12, 0): contacts (0, 0),
     (6, 6√2), (6, −6√2), slopes 0, ±√2, conormal sum 0.
  7. `cg503ReflectionSvg` — a ray parallel to the axis hitting P(1) = (3, 6),
     reflecting through the focus (3, 0); the tangent as the mirror.
  Solution figures (attached to exercise questions via the `figures` field,
  `SolutionFigure` = { caption, svg }):
  SF1 on the point-form exercise — tangent construction at (12, 12):
     tangent 12y = 6(x + 12), y = x/2 + 6... (use the pinned t = 2 tangent).
  SF2 on the three-normals exercise — the (12, 0) cubic picture.
  SF3 on the subnormal exercise — the subtangent/subnormal strip at (3, 6).
  EVERY string caret-free (x², t₁, √2 as Unicode) and dollar-free; every svg
  carries aria-label + <title> + <desc> + viewBox; no text overlaps; numbers
  ≥ 9.5 units; no white-on-white (the cg502Halo white-stroke ink-fill pattern
  on saturated fills, plain ink text on plates).

- **STAGE B** → `docs/research/cg-ch05-wip/part-cg503-body.ts`
  `import type { Lesson } from '../../../src/data/library/types'` then
  `export const lessonCg503: Lesson = {...}` with:
  - id `'cg-tangents-normals-parabola'`, number `'5.3'`, title
    `'Tangents and Normals to the Parabola'` (EXACT), prerequisites
    `['cg-focal-chords-parametric-form']`, sources
    `['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground']`, concepts 6 chips.
  - objectives: 6 items, each carrying pinned numbers.
  - blocks: 19–22 paras + 8 headings + 2–3 callouts + 7 figures (the 7 builders)
    + 10 equations tagged (5.21)…(5.30) + 1 derivation + 1 example + terms
    (8 items) + 6 formula rows + quiz + exercises. Word floor **6000 counted
    words** (aim 6,200–6,800).
  - **ELI5 VOICE (the owner's 2026-12-28 law)**: tiny sentences (≤ 15 words,
    cap 25); every idea opens home-first (mirror, slide, flashlight, drawing
    paper) then names the term; every technical word glossed at first use;
    warm coach voice (you, small questions); math stays math — $...$ KaTeX
    spans, latex fields and equation blocks keep exact source; the Cengage
    anchors stay (formal definition callouts keep 'is said to be' + gain an
    'In five-year-old words: …' gloss line inside the same callout; solution
    chains keep Split/Take/Now,/So,/Hence/∴ connectives, no step numbers).

## THE PINS (every number must appear in the shipped strings; verifier greps them)

- Tangent at (3, 6) point form: 6y = 6(x + 3) → y = x + 3 (slope 1); parametric
  tangent at t = 1 same line; tangent at t = 2: 2y = x + 12, slope 1/2 = 1/t.
- Slope form y = mx + a/m: m = 4/3 gives y = (4/3)x + 9/4 with contact
  (27/16, 9/2) — on the curve (81/256 vs 12·27/16 = 81/16·... certified as
  (9/2)² = 81/4 = 12·(27/16)·... show the check honestly: (9/2)² = 81/4 and
  12·27/16 = 81/4).
- Tangents at focal-chord ends t₁ = 2, t₂ = −½ meet at (3t₁t₂, 3(t₁ + t₂)) =
  (−3, 9/2) — ON the directrix x = −3. Perpendicular tangents ⟺ t₁t₂ = −1.
- Pair of tangents from (−1, 2): S₁ = 2² − 12·(−1) = 16; T = 2y − 6x + 6;
  (2y − 6x + 6)² = 16(y² − 12x) expands to y² + 2xy − 3x² − 2y − 10x − 3 = 0
  and factors (y − x − 3)(y + 3x + 1). Tangent 1 y = x + 3 through (−1, 2)
  touches at (3, 6). Tangent 2 y = −3x − 1 through (−1, 2), contact (1/3, −2),
  t = −1/3 (check: (−1/3)(−2) = 1/3 + 3·(1/9) = 2/3... use the pin's exact
  form: −(1/3)·(−2) = 1/3 + 1/3, i.e. t·y = x + at² → (−1/3)(−2) = 1/3 + 3/9).
- Chord of contact from (−1, 2): T = 0 → y = 3x − 3 through (3, 6) and (1/3, −2).
- Normal at (3, 6): slope −1 (product with tangent slope 1 = −1); meets the
  axis at x₁ + 2a = 9 → y + x = 9; parametric y + tx = 2at + at³ → 6 + 3 = 6 + 3.
- Normal slope form y = mx − 2am − am³ = mx − 6m − 3m³; contact (am², −2am);
  m = √2 → contact (6, −6√2) and that normal passes through (12, 0).
- Three normals from (12, 0): 3m³ + (6 − 12)m = 3m(m² − 2) = 0 → m = 0, ±√2;
  contacts (0, 0), (6, ±6√2); conormal points t = 0, ∓√2 with sum 0.
- Subtangent/subnormal at (3, 6): tangent meets axis (−3, 0), subtangent
  3 − (−3) = 6 = 2x₁; normal meets axis (9, 0), subnormal 9 − 3 = 6 = 2a;
  tangent length = normal length = 6√2 (both √(36 + 36)).
- Reflection property: a ray parallel to the axis reflects through the focus
  (structural pin; the constant subnormal underlies the mirror law).

## QUIZ — key 20431 EXACTLY (answers 2, 0, 4, 3, 1; 5 items, options carry the
## pinned facts; explains ≥ 60 words each, honest distractor teardowns)

## EXERCISES — title 'Exercises 5.3', ladder L1: 3 / L2: 3 / L3: 2 / L4: 1 /
## L5: 1 (10 total), every question `solution: string[]` on the Split/Take/
## Now,/Hence connective chain + `answer` terminal line; SF1-SF3 attached.
## Exercise ground (all on the workhorse unless said): tangent at P(3);
## tangency condition of lines y = mx + c; the tangent pair from (−3, 6);
## chord of contact from (12, 12); normal at P(2); normal at (27/16, 9/2);
## the cubic from (12, 0) again at L4 on y² = 4ax generic; L5 guided proof:
## (i) derive the tangent point form from the slope form, (ii) the intersection
## point of parametric tangents, (iii) hence the directrix meeting theorem.

## QUALITY BARS (absolute)
- No fabricated numbers: EVERY number from the pin list above or derived on
  the page honestly with the check shown.
- Equation tags (5.21)-(5.30) appear in order, one per `equation` block.
- No `^` anywhere outside $...$ KaTeX; no raw `$` inside SVG strings; Unicode
  superscripts x², y², t₁, a√2 · in plain text fields.
- Do NOT touch any file other than the two stage files above.
- Return: the two file paths + a 12-line summary (census: words, blocks,
  figures, quiz key, exercise ladder).
