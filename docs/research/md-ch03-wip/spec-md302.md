# SPEC md302 — seat 3.2 'Goodman, Soderberg, Gerber' (machine-design ch.3, ENG RUN 56)

## Output contract
File: `docs/research/md-ch03-wip/part-md302.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M15, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdK` (palette `c752`, font `f752`; copy the helper PATTERN
from `docs/research/md-ch02-wip/part-md201.ts` lines 30-77 renamed mdK* — no
template literals, no `$` anywhere), body figures F1..F6 as local functions,
then `export const lessonMd302: Lesson = { ... }` and
`export default lessonMd302`.
Lesson: `id: 'md-goodman-soderberg-gerber'`, `number: '3.2'`,
`title: 'Goodman, Soderberg, Gerber'`,
`concepts: ['mean stress', 'stress amplitude', 'R ratio', 'Goodman line', 'Soderberg line', 'Gerber parabola', 'Haigh diagram', 'load line']`,
`prerequisites: ['md-endurance-limit-modifiers']`,
`sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-lines-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md3.py 83/83 — write EXACTLY)
- The vocabulary on cycle W (ours): sigma_max = 350, sigma_min = -50 ->
  sigma_m = (350 + (-50))/2 = 150 EXACT (the steady middle), sigma_a =
  (350 - (-50))/2 = 200 EXACT (the swing around the middle), R = -50/350 =
  -0.142857 (the min/max ratio), A = 200/150 = 1.333333 (the amplitude/mean
  ratio). The zoo: fully reversed (200, -200) -> sigma_m 0, R = -1;
  released (0, 300) -> sigma_m = sigma_a = 150, R = 0; static (200 held) ->
  sigma_a = 0, R = +1; any zero-to-max cycle has A = 1 EXACT.
- THE ARENA (the Haigh diagram): sigma_m across, sigma_a up; the part's
  operating point (150, 200) sits in it; the safe zone is under the boundary.
- The three lines on our numbers (Se = 190.656140 carried from 3.1, S_ut 600,
  S_y 380):
  Goodman joins (600, 0) to (0, Se): 1/n = sigma_a/Se + sigma_m/S_ut ->
  1/n = 200/190.656140 + 150/600 -> n = 0.769818;
  Soderberg joins (380, 0) to (0, Se): 1/n = sigma_a/Se + sigma_m/S_y ->
  n = 0.692643 (S_y < S_ut so ALWAYS the most conservative);
  Gerber's parabola through (600, 0) and (0, Se): (n·sigma_a/Se) +
  (n·sigma_m/S_ut)² = 1 -> n = 0.904533 (the parabola bulges outward, the
  most permissive);
  THE ORDERING LAW priced: n_Soderberg < n_Goodman < n_Gerber
  (0.692643 < 0.769818 < 0.904533) — and the verdict beat: cycle W is
  UNSAFE on ALL THREE (n < 1) — the lesson names the danger honestly.
- The geometry behind n: the load line sigma_a = A·sigma_m through the
  operating point (A = 1.333333); where it crosses the Goodman line is the
  edge of safety: sigma_m* = 115.472644, sigma_a* = 153.963526; the identity
  n = sigma_m*/sigma_m = 115.472644/150 = 0.769818 = the Goodman n (the
  ratio-of-distances along the load line IS the safety factor).
- The honest de-rate (the design walk): scale the WHOLE cycle by 0.6 ->
  sigma_max 210, sigma_min -30 -> sigma_m = 90 EXACT, sigma_a = 120 EXACT:
  Goodman n = 1.283029 (SAFE), Soderberg n = 1.154405, Gerber n = 1.507556;
  ordering law holds (1.154405 < 1.283029 < 1.507556); the straight-line
  scaling law: Goodman n grows as 1/t (0.769818/0.6 = 1.283029);
  the Soderberg-Goodman gap priced exactly: sigma_m·(1/S_y - 1/S_ut) =
  90·(1/380 - 1/600) = 0.086842 (the price of never letting the mean touch
  yield);
  the yield line: the de-rated peak 210 < S_y = 380 passes; cycle W's raw
  peak 350 < 380 passes too — but its LOCAL (notched) peak does not: the
  hook to M16a/3.3's notch pricing.
- The choice law (name it, do not legislate it): Soderberg when the mean
  itself must never reach yield (ductile, shocks); Goodman the everyday
  machine-design middle; Gerber when test data justifies the bulge —
  pick the line your shop trusts, price with it, and say so.
- Born ELI5: open INSIDE the child's world (a swing pushed gently forever vs
  pushed hard and softly by turns — the hard-soft MIX is a new kind of load)
  BEFORE mean/amplitude arrive; home-first analogies (sigma_m the steady
  middle, sigma_a the swing; the Haigh diagram a playground map with a
  fence; the three fences: strict teacher / fair teacher / generous
  teacher); name-and-gloss at every term; the formal definition callout
  carries 'In five-year-old words: ...' inside it; warm coach voice, tiny
  sentences.
- HARD LAWS: >= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with
  Sol./Now,/So,/Hence/∴ staircase solutions in `steps` arrays (no step
  numbers), >= 2 with worked solution FIGURES (mdKS1, mdKS2); >= 6 body
  figures (mdKF1..mdKF6) in the c752 design system, aria-label on every svg,
  fontSize >= 9.5, in-viewBox, labels on plates or haloed never on strokes,
  NO `^` (unicode superscripts only), no `$`, no LaTeX commands inside svg
  text; quiz 5 questions x 5 options with the seated key [2,4,3,4,1]
  (answers EXACTLY in that order — option index, zero-based) and every
  explain >= 60 chars; prereq chip md-endurance-limit-modifiers.
