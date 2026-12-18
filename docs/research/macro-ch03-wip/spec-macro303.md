# SPEC seat 33-c — lesson 3.3 "The Thrift Paradox"
Part: docs/research/macro-ch03-wip/part-macro303.ts | Engine: v-macro303.ts
Palette prefix macro3C. Export `lessonMacro303`.

- id: `macro-kc-thrift-paradox` | number: `3.3` | title: `The Thrift Paradox`
- prerequisites: `['macro-kc-multiplier-geometry']`
- sources: `['ncert-macro-income-determination', 'mankiw-macro-arc']`
- quiz key (EXACT): `answer` = [4,4,4,0,1]

World W: C = 120 + 0.75Y, I = 150 fixed; thrift: autonomous consumption
falls Δa = −30 → a = 90 → Y falls 1080 → 960; S pinned at 150.

PINNED NUMBERS (engine recomputes from primitives):
- Initial: Y* = (120+150)/0.25 = 1080; S* = −120 + 0.25×1080 = 150 = I.
- After thrift: Y′ = (90+150)/0.25 = 960; ΔY = −120 = k×(−30) = 4×(−30).
- Equilibrium saving UNCHANGED: S′ = −90 + 0.25×960 = 150 = I (the paradox core).
- APS at equilibrium RISES: 150/1080 = 25/180 ≈ 0.1389 → 150/960 = 5/32
  = 0.15625 (income fell, saving did not — the averages move against the
  level).
- Contraction rounds: −30, −22.5, −16.875, −12.65625, −9.4921875; sums to
  −120 = k×(−30).
- New S schedule at 480/600/800/1000: 30 / 60 / 110 / 160 (each 30 above
  the old schedule: 0 / 30 / 80 / 130).
- The honest boundary: with I autonomous (two-sector cross), the paradox
  binds; if investment were interest-elastic the classical reply could
  break it — named, not resolved.

OUTLINE (headings):
1. The virtue that misfires (thrift as individual prudence vs the aggregate
   demand read; the two-sector assumption named up front).
2. The shift in the consumption function (a 120 → 90; the schedule moves
   DOWN 30 at every income; the saving schedule moves UP 30).
3. The collapse arithmetic (Y 1080 → 960; the round-by-round contraction
   table; the −120 = 4×(−30) tie).
4. Why saving does not rise (S pinned at 150 = I; the S-schedule shift vs
   the equilibrium point sliding ALONG I; the APS rise 0.1389 → 0.15625
   read honestly).
5. The exam corner (CBSE paradox numericals; UGC-NET unit 2; the
   Keynes-vs-classical boundary named; CUET).

BLOCK CONTRACT: 4 body figures + table (contraction rounds) + >= 1
derivation (S = I at both equilibria) + >= 1 terms + >= 1 formula + >= 1
example + callouts (warn + insight + definition + exam); >= 6 solution
figures. Word floor 6000, aim 6,300–7,000.

FIGURE PLAN (SVG, palette macro3C only):
- F1 the downward consumption shift: C₀ line (intercept 120) vs C₁ line
  (intercept 90), E at (1080,1080) → E″ at (960,960), the −30 gap at any Y.
- F2 the saving schedule shifts up: S₀ from (0,−120), S₁ from (0,−90), the
  flat I = 150 line, both crossings at 150 — S pinned.
- F3 the contraction bars: −30/−22.5/−16.875/−12.66/−9.49 → the −120 limit.
- F4 the APS pair: 0.1389 vs 0.15625 columns on a shared scale, income
  1080 vs 960 beneath.
- Solution figures: the S=I crossing read at both equilibria; the
  along-the-schedule slide.

15 EXERCISES L1..L6 = 2/3/3/3/2/2: worlds W plus variant V3 (a=140, b=0.6,
I=100 → Y* 600; thrift Δa = −20 → 550; k = 2.5; S pinned at 100). L6 = the
pinning proof (S′ = S = I at both equilibria) + the classical-boundary essay.
