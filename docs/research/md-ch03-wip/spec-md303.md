# SPEC md303 — seat 3.3 'Cumulative Damage by Miner's Rule' (machine-design ch.3, ENG RUN 56)

## Output contract
File: `docs/research/md-ch03-wip/part-md303.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M16a/M16b, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdL` (palette `c762`, font `f762`; copy the helper PATTERN
from `docs/research/md-ch02-wip/part-md201.ts` lines 30-77 renamed mdL* — no
template literals, no `$` anywhere), body figures F1..F6 as local functions,
then `export const lessonMd303: Lesson = { ... }` and
`export default lessonMd303`.
Lesson: `id: 'md-miners-rule-cumulative'`, `number: '3.3'`,
`title: 'Cumulative Damage by Miner\u2019s Rule'` (the RIGHT SINGLE QUOTE
\u2019 escape in the title string, matching book.ts),
`concepts: ['variable amplitude', 'load spectrum', 'damage fraction', 'Miner\u2019s rule', 'Palmgren-Miner', 'linear damage', 'first passage', 'sequence effects']`,
`prerequisites: ['md-goodman-soderberg-gerber']`,
`sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-miner-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md3.py 83/83 — write EXACTLY)
- The real machines never repeat one cycle forever: trucks meet potholes,
  wind meets gusts, presses meet thick and thin sheets — the load is a
  SPECTRUM of blocks. The lesson's question: how do many different amplitudes
  add up?
- Each block's life N is read off OUR S-N line (3.1's Basquin line): block A
  amplitude 540 -> N = 10³ EXACT (the anchor); block B amplitude 381.662 ->
  N = 10⁴ EXACT (by construction on the line); block C amplitude 269.752 ->
  N = 10⁵ EXACT (by construction).
- Miner's rule (the linear damage hypothesis): each block spends a FRACTION
  of its life — damage fraction n_i/N_i — and the fractions simply ADD:
  M = sum(n_i/N_i). Failure when the running sum FIRST reaches 1 (design
  criterion sum n_i/N_i = 1). History carried: Wöhler 1860-1870 railroad
  axles (the endurance limit named there), Basquin 1910 the log-log law,
  Palmgren 1924 the linear hypothesis (ball bearings), Miner 1945 the
  populariser.
- THE SAFE SPECTRUM (ours): block A n = 300 of 1,000 -> 0.3 EXACT; block B
  n = 3,000 of 10,000 -> 0.3 EXACT; block C n = 20,000 of 100,000 ->
  0.2 EXACT; M = 0.3 + 0.3 + 0.2 = 0.8 EXACT; reserve = 1 - 0.8 = 0.2 EXACT
  — the schedule survives with a fifth of its life left.
- THE OVER-SCHEDULE: n = 300 / 4,000 / 60,000 -> 0.3 + 0.4 + 0.6 = 1.3 EXACT
  — the part quits BEFORE the schedule completes (the sum crosses 1 midway;
  the first-passage picture).
- THE FREE LUNCH (the knee law priced): a fourth block at amplitude
  180 MPa < Se = 190.656140 runs 500,000 cycles and adds ZERO damage —
  below the knee the S-N line never lands, so those cycles are free. The
  designer's honest caution: keep the everyday amplitude under Se and the
  count stops mattering.
- FATIGUE FEELS EVERY NOTCH (the ch.2 carry priced on the de-rated cycle):
  our hole Kt = 3, notch sensitivity q = 0.9 -> Kf = 1 + q·(Kt - 1) = 2.8
  EXACT; the de-rated cycle (sigma_m 90, sigma_a 120) becomes LOCAL
  (252, 336) EXACT (both amplitudes x2.8); Goodman through the notch:
  1/n = 336/Se + 252/600 -> n = 0.458225 — the hole eats the whole margin.
  THE LAW: the notch divides the margin by Kf — n_local = n_free/Kf EXACT
  (1.283029/2.8 = 0.458225). The responses named: a bigger fillet radius
  (q drops as radius grows), removing the notch, upsizing the section.
- The honesty note (the rule's limits, named not hidden): the linear rule
  ignores SEQUENCE — an overload block first stretches life (the skin gets
  work-hardened and friendly), an underload first shortens it — so Miner is
  the honest FIRST approximation, and the design keeps a reserve (our
  0.2 EXACT) rather than spending the whole dollar.
- The reserve walk (the constructive close): schedule the same three blocks
  at HALF their over-schedule counts (150 / 2,000 / 30,000) -> 0.15 + 0.2 +
  0.3 = 0.65 EXACT, reserve 0.35 EXACT — the same arithmetic that priced the
  failure now buys the margin. (These fractions are OUR OWN simple walks —
  quote them exactly as written.)
- Born ELI5: open INSIDE the child's world (a piggy bank of life: every hard
  day drops in some coins; when the jar is full, the holiday is over)
  BEFORE damage fraction arrives; home-first analogies throughout (the jar
  fills block by block; the free-lunch block is a day with no spending; the
  over-schedule is spending next month's allowance); name-and-gloss at every
  term's first use; the formal definition callout carries the
  'In five-year-old words: ...' gloss inside it; warm coach voice.
- HARD LAWS: >= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with
  Sol./Now,/So,/Hence/∴ staircase solutions in `steps` arrays (no step
  numbers), >= 2 with worked solution FIGURES (mdLS1, mdLS2); >= 6 body
  figures (mdLF1..mdLF6) in the c762 design system, aria-label on every svg,
  fontSize >= 9.5, in-viewBox, labels on plates or haloed never on strokes,
  NO `^` (unicode superscripts only), no `$`, no LaTeX commands inside svg
  text; quiz 5 questions x 5 options with the seated key [4,4,2,0,3]
  (answers EXACTLY in that order — option index, zero-based) and every
  explain >= 60 chars; prereq chip md-goodman-soderberg-gerber; the chapter
  close beats: 3.1 gave the discount funnel (Se 190.656140), 3.2 drew the
  fences (the three lines), 3.3 fills the jar — the whole chapter reads as
  one machine: discount the promise, fence the state, count the damage.
