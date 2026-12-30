# SPEC md301 — seat 3.1 'The Endurance Limit and Its Modifiers' (machine-design ch.3, ENG RUN 56)

## Output contract
File: `docs/research/md-ch03-wip/part-md301.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M13/M14, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdJ` (palette `c742`, font `f742`; copy the helper PATTERN
from `docs/research/md-ch02-wip/part-md201.ts` lines 30-77: mdGSvg/Txt/Line/
Circ/Dot/Arrow/Halo/Poly/Rect/Pill/Badge/Plate renamed mdJ* — no template
literals, no `$` anywhere), body figures F1..F6 as local functions, then
`export const lessonMd301: Lesson = { ... }` and `export default lessonMd301`.
Lesson: `id: 'md-endurance-limit-modifiers'`, `number: '3.1'`,
`title: 'The Endurance Limit and Its Modifiers'`,
`concepts: ['fatigue', 'S-N diagram', 'endurance limit', 'stress-life method', 'Marin factors', 'surface factor', 'size factor', 'reliability factor']`,
`prerequisites: ['md-stress-concentration-design']`,
`sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-marin-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md3.py 83/83 — write EXACTLY)
- The witness steel (ours, declared): hot-rolled bar, S_ut = 600 MPa,
  S_y = 380 MPa (Soderberg's anchor, named for 3.2).
- Fatigue is a NAME for the way parts die under repeated load: a crack starts,
  grows a little every cycle, and one day the remaining section is too small —
  the part snaps at a load it carried proudly a million times before.
  Wöhler's railroad axles 1860-1870 are the origin scene (the axle turns,
  every spot on its surface gets stretched and released once per turn).
- Se' = 0.5·S_ut = 0.5·600 = 300 EXACT (the rotating-beam specimen's own
  endurance limit for steels of this grade); the cutpoints: 10³ cycles and
  10⁶ cycles; below 10³ the S-N curve flattens toward the static anchor
  S_f = 0.9·S_ut = 540 EXACT; the knee at 10⁶ — at or below Se the part
  NEVER quits (the free-lunch law).
- The S-N diagram: amplitude (vertical) vs cycles to failure N (horizontal,
  log); the Basquin log-log line from (10³, 540) down to (10⁶, Se);
  slope b = log10(Se/540)/3 = -0.150714 (one number for the whole descent);
  reads: amplitude 381.662 -> N = 10⁴ EXACT; amplitude 269.752 -> N = 10⁵
  EXACT; amplitude 300 MPa -> N = 49402.72 cycles (finite, above Se).
- THE FUNNEL (the lesson's spine): the lab specimen's Se' = 300 MPa is a
  promise about a perfect little bar; YOUR part collects discounts:
  ka·kb·kc·kd·ke in a chain of multiplications. With kc = 1 (bending) and
  kd = 1 (room temperature):
  ka machined surface = 4.51·S_ut^-0.265 = 0.827878 (at 600 MPa);
  ka hot-rolled = 2.70·S_ut^-0.265 = 0.495626; ka forged = 0.755·S_ut^-0.265 =
  0.138592 (polished ceiling 1.0 EXACT) — the surface skin is where cracks
  are born, so the finish decides;
  kb size = 1.24·32^-0.107 = 0.855797 on our d = 32 mm bar (the band
  2.79-51 mm) — big bars are tired bars (more skin to find a flaw);
  kc load: bending 1 EXACT (the calibration load), axial 0.85 declared,
  torsion 0.59 declared;
  kd room temperature 1 EXACT; ke reliability 0.897 at 90%, 0.814 at 99%
  (the promise you buy: fewer failures allowed, lower Se);
  Se = ka·kb·kc·kd·ke·Se' = 0.827878·0.855797·1·1·0.897·300 = 190.656140 MPa;
  the funnel ratio Se/Se' = 0.635520 — your real part holds only ~63.6% of
  the specimen's promise.
- The Marin ladder named: ka surface, kb size, kc loading, kd temperature,
  ke reliability, kf miscellaneous — six discounts, one product.
- Born ELI5: open INSIDE the child's world (the paperclip bent back and
  forth until it snapped — nobody pulled it apart in one go) BEFORE the word
  fatigue arrives; home-first analogies throughout (the funnel of discounts:
  the sticker price vs the checkout total; the knee: below a gentle wobble
  the swing can swing forever); name-and-gloss at every term's first use
  (fatigue, cycle, S-N diagram, endurance limit, Marin factors); the formal
  definition callout opens with the grown-up words and carries the
  'In five-year-old words: ...' gloss inside the same callout.
- HARD LAWS: >= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with
  Sol./Now,/So,/Hence/∴ staircase solutions in `steps` arrays (no step
  numbers), >= 2 with worked solution FIGURES (mdJS1, mdJS2); >= 6 body
  figures (mdJF1..mdJF6) in the c742 design system, aria-label on every svg,
  fontSize >= 9.5, nothing outside the viewBox, labels on plates or haloed
  never on strokes, NO `^` (use 10³/10⁴/10⁵/10⁶ unicode superscripts), no
  `$`, no LaTeX commands inside svg text; quiz 5 questions x 5 options with
  the seated key [4,0,4,3,2] (answers EXACTLY in that order — option index,
  zero-based) and every explain >= 60 chars; prereq chip
  md-stress-concentration-design; the ch.2 carries named (Kt = 3, Kf = 2.8
  teased for 3.2/3.3; the tie audit remembered not re-derived).
