# SALVAGE SPEC stat101-S2 — complete lesson 1.1 "Populations, Samples and Data Types" (the staged part exists)

CONTEXT: the first seat died at the gateway deadline AFTER staging (the v9.1
law working as designed): `docs/research/stat-ch01-wip/v-stat101.ts` (the
engine, 494 lines, COMPLETE and authoritative) and
`docs/research/stat-ch01-wip/part-stat101.ts` (the part, ~20% complete: the
opening, the population/sample/census definitions, one figure, one formula,
1,286 words). YOUR JOB: finish the part until the engine is ALL GREEN.

## YOUR ONLY DELIVERABLE
`/home/z/my-project/docs/research/stat-ch01-wip/part-stat101.ts` — completed to ALL GREEN.

## WORKING DISCIPLINE
- Run: `cd /home/z/my-project && bun run docs/research/stat-ch01-wip/v-stat101.ts`
  Read its FAIL lines — they are your precise TODO list. Do not modify the
  engine unless one of its checks is genuinely wrong (then note it in your
  report; the engine wins otherwise).
- Write the part SECTION BY SECTION, appending to what exists; SAVE OFTEN.
- ~35 minutes of effort. A COMPLETE ALL-GREEN part beats a longer partial one.

## THE FULL SPEC (still binding for CONTENT)
Read `/home/z/my-project/docs/research/stat-ch01-wip/spec-stat101.md` — the
content outline (sections 4-10 are missing: data-type tree, the
type-decides-instrument table, the sampling disciplines, the Literary Digest
historical callout, the vocabulary terms, the Illustrations, the exam
corner, the quiz, the 15 exercises) and the pinned numbers. Also read
`/home/z/my-project/docs/research/STAT_CH01_MASTER_PLAN.md` (scope guards)
and, for the house conventions, the COMPLETE sibling exemplar
`/home/z/my-project/docs/research/stat-ch01-wip/part-stat102.ts` (SAME
chapter, SAME palette names c11/f11, helpers stat1B — yours are stat1A;
match its structure, voice, block usage and figure discipline).

## KEY PINS (from pin_check_stat101.py — 84/84 GREEN)
- The 40-height raw order (embed EXACTLY once, in the frame section — the
  engine checks occurrences=1): run `python3 docs/research/stat-ch01-wip/pin_check_stat101.py`
  and copy the printed raw order.
- sum 6580, mean 164.5, median 164.5, mode 164 (f=4), range 29, min 150,
  max 179; sample fraction 40/800 = 5% = 0.05; 240 of 800 = 30%.
- quiz key [1,3,0,2,1]; 15 exercises census L1..L6 = 2/3/3/3/2/2 with
  steps-array solutions; >= 3 solution figures; word floor 6,000.
- F1 needs EXACTLY 40 orange sample dots + 60 faint field dots (the current
  draft has 41 orange — fix). F3 the bias two-panel; F4 the parameter-vs-
  statistic flow; plus the solution figures the engine's P21 checks demand
  (the 500-household village panel: 25 orange of 30 faint; the
  fraction-strip: 20 rects with one filled).
- The callout census (P18): an 'exam' callout, a 'warn' Caution, a
  'historical' note (the Literary Digest 1936 story, hedged: about 2.4
  million ballots, drawn from car registrations and telephone directories
  in a depression decade, called the wrong winner).
- The tables (P19, P22a, P22b): the frame-at-a-glance table (800, 40, 6580,
  164.5, 164, 29); the measurement-level table (nominal/ordinal/interval/
  ratio); the type-to-instrument table (categorical->bar chart+mode, etc.).
- >= 3 examples >= 4 steps; >= 2 derivations (the relative-frequency
  partition law at sample level; the representativeness argument);
  >= 2 roman-marker lists; >= 8 terms; >= 3 formula cards.
- KATEX ESCAPE LAW: every TeX command in TS strings double-backslashed
  (\\bar{x}, \\mu, \\sigma, \\times). No `\qquad`, no `$$`, headings plain.
- SVG text: no `$`, minus U+2212, aria-labels, >= 20px label clearance,
  vivid palette only (the c11 constants), no blue/indigo, no retired hexes.

Report back: the final engine score (X/X GREEN), the word count, figure
counts, and any genuine engine errors you found (with evidence).
