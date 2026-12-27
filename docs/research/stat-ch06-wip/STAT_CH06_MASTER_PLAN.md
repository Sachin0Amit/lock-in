# STAT_CH06_MASTER_PLAN — statistics ch.6 'Estimation and Confidence'
(banked by exam-gap RUN 55, 2026-12-28, BEFORE any prose — the run-41 staged-ground shape)

## The chapter (book.ts plannedLessons, re-derived at STATE time)
ch.6 'Estimation and Confidence', slug 'estimation-and-confidence', 4 planned lessons:
1. Point Estimates and Their Properties
2. Confidence Intervals for Means
3. Proportions and Sample Size
4. What Confidence Does and Does Not Mean

## Verify-first (DONE this fire)
- docs/research/stat-ch06-wip/pin_check_stat6.py — 131/131 ALL GREEN pre-prose
  (closed forms df 1-2 + symmetric Simpson df>=3, scipy cross-checked 12/12;
  the engine caught 4 real pin slips + the Simpson infinite-tail bug before any prose).
- scripts/probe_stat6_keys.py — 4 keys seated FREE vs the LIVE 810-distinct census +
  the 18-key statistics bank (pairwise spread >= 4, >= 4 distinct digits each):
  6.1 [1, 2, 3, 1, 4] / 6.2 [1, 3, 3, 4, 2] / 6.3 [3, 0, 0, 4, 1] / 6.4 [1, 4, 4, 3, 0]
- docs/research/stat-ch06-wip/quiz_census.json — the fresh dump (1152 lessons, 810 distinct).

## Reference-scan ground (SOURCE_LOG keys banked this fire)
- jam-ms-2026-syllabus: the OFFICIAL JAM 2026 Mathematical Statistics syllabus PDF
  (jam2026.iitb.ac.in/files/syllabus_MS.pdf, 604,992 bytes, pdftotext-parsed) —
  Section 9 'Estimation' transcribed verbatim (unbiasedness, sufficiency,
  consistency, relative efficiency, method of moments, maximum likelihood,
  least squares; 'Confidence intervals and confidence coefficient. Confidence
  intervals for the parameters of univariate normal, two independent normal,
  and exponential distributions.') — the chapter's flagship exam driver.
- openstax-intro-stats-ci: OpenStax Introductory Statistics 2e ch.8 (8.1 single mean
  known sigma, 8.2 Student t, 8.3 proportion) live-fetched via web search.

## Seat plan (ONE seat per lesson, part files, the stat-ch05 pattern)
- seat A: part-stat601.ts, lesson 6.1, prefix statA, quiz key [1, 2, 3, 1, 4]
- seat B: part-stat602.ts, lesson 6.2, prefix statB, quiz key [1, 3, 3, 4, 2]
- seat C: part-stat603.ts, lesson 6.3, prefix statC, quiz key [3, 0, 0, 4, 1]
- seat D: part-stat604.ts, lesson 6.4, prefix statD, quiz key [1, 4, 4, 3, 0]
- check_stat6_all.ts is BANKED (the ch.5 aggregator pattern, seats A-D).
- Assembly: scripts/assemble_stat6.py (adapt assemble_stat5.py; strip the per-part
  import line, stitch, swap book.ts planned ch.6 -> complete, refresh STATUS).
- Verifier: scripts/verify-stat-ch06.ts (verify-stat-ch05.ts pattern + the Z census:
  word floors >= 6000/lesson, 22 whole-book keys pairwise distinct, census 2/3/3/3/2/2,
  >= 4 body + >= 3 solution figures, prereqs resolve, palette/TeX/U+2212 laws).

## ELI5 LAW (owner directive 2026-12-28 — BINDING on these new lessons)
Every lesson carries the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences
(aim <= 15 words, hard cap ~25), home-first analogies (the child's world first, the
technical name second), name-and-gloss bolds, warm coach voice, show-then-tell. The
Cengage anchors stay: definition callouts keep the formal 'X is said to be ...' anchor
and gain an 'In five-year-old words: ...' gloss line inside the same callout; solution
chains keep the connective staircase (Sol. inline, Now,/So,/Check/Hence, terminal
answer, no step numbers); math stays math ($...$ exact). Depth is untouched: >= 6000
counted words per lesson, never thin.
