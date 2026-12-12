# SPEC seat 13-c — lesson 2.3 "The LM Groundwork" → part-macro203.ts / v-macro203.ts
- id `macro-mon-lm-groundwork`, number `2.3`, title `The LM Groundwork`
- quiz key **[3,0,0,0,1]** (library-fresh repeated-digit tuple)
- prerequisites `['macro-mon-demand-trio']`
- sources `['ncert-12-macro-leec103', 'ugc-net-econ-syllabus', 'blanchard-macro-lm']`
- concepts: money-market equilibrium, LM curve, real balances M/P,
  LM slope k/h, LM shifts, liquidity trap segment, classical segment

## Teaching arc
1. **The money market's two sides** — supply M/P fixed by the central bank
   at a point in time; demand L(Y, r) = kY − hr assembled from 2.2's trio
   (k carries the transactions+precautionary motives, h the speculative
   responsiveness); equilibrium condition.
2. **Deriving the LM schedule** — solve L = M/P for r as a function of Y;
   walk the pinned pairs; plot; slope = k/h.
3. **The slope's two regimes** — h small → steep (classical, money demand
   rate-inelastic); h large → flat (Keynesian trap segment); the honest
   middle case.
4. **Shifts** — nominal M up → LM right (pinned +200); the price level up →
   real balances down → LM left (pinned −400); the two shift arithmetic
   drills; expected by every exam.
5. **The adjustment map** — points off the LM: excess money demand below
   the curve (r rises), excess supply above (r falls); the two pinned
   probes; the synthesis into ch.4's IS-LM doorway.

## PINNED NUMBERS (recompute in the engine; print EXACTLY these)
- Teaching world: real balances **M/P = 500**; **k = 0.25**; **h = 25**.
- LM equation: **r = 0.01Y − 20**; slope **k/h = 0.25/25 = 0.01**.
- Pinned pairs: **(2000, 0), (2200, 2), (2400, 4), (2600, 6)** — every pair
  satisfies 500 = 0.25Y − 25r (check: 0.25×2200 = 550; 550 − 50 = 500 ✓).
- Supply shift: M/P 500 → 550 (nominal M up 10% at P = 1): new LM
  **r = 0.01Y − 22**; at r = 2 → **Y = 2,400** (from 2,200): **+200
  rightward** (= Δ(M/P)/k = 50/0.25).
- Price shift: M = 500, P 1 → 1.25 → real balances **400**: LM
  **r = 0.01Y − 16**; at r = 4 → **Y = 2,000** (from 2,400): **400
  leftward** (= 100/0.25).
- Adjustment probes: at (2400, 2): L = 0.25×2400 − 25×2 = **550 > 500** →
  excess money demand → **r rises** (the point lies below/right of LM);
  at (2000, 2): L = 500 − 50 = **450 < 500** → excess money supply →
  **r falls** (above/left of LM).
- Slope extremes: h = 25 → 0.01 (the pinned middle); h → 0 → vertical
  (classical); h → ∞ → horizontal (trap).

## Figure plan (5 body figures)
F1 the money-market cross (vertical supply M/P = 500, the L curve kY − hr
with two Y-levels shown, equilibrium r read off); F2 the LM schedule
through the four pinned pairs on (Y, r) axes with the slope chip 0.01;
F3 the rightward shift (two parallel LM lines, the +200 chip at r = 2);
F4 the leftward price shift (the −400 chip at r = 4, the P = 1.25 tag);
F5 the adjustment map (LM line, four quadrant probes: ED below → r ↑, ES
above → r ↓, with the two pinned probes plotted). Solution figures: the
pair-walk table plot, the shift arithmetic bars, the probe map. Obey the
svg hygiene law (axis labels plain: Y, r, numbers; no carets; the
equation text in the figures written as plain words: 'r = 0.01·Y − 20'
with the Unicode minus).

## Quiz (key [3,0,0,0,1])
Q1 the LM equation at the pinned world → r = 0.01Y − 20 (index 3);
Q2 the slope k/h → 0.01 (index 0); Q3 the +200 rightward shift cause →
nominal M up with P fixed (index 0); Q4 the probe at (2400, 2) → excess
money demand, r rises (index 0); Q5 h → 0 gives → vertical classical LM
(index 1). 5 options + explains.

## Exercise answer pins (the computational ones)
- Pair check (L2): (2200, 2) clears the market (550 − 50 = 500).
- Equation solve (L3): r = 0.01Y − 20 at Y = 2,600 → r = 6.
- Rightward shift (L3): M/P = 550 → at r = 2, Y = 2,400 (+200).
- Leftward shift (L4): P = 1.25 → at r = 4, Y = 2,000 (−400).
- Reverse shift (L4): M/P = 450 → new intercept −18 → at r = 2, Y = 2,000
  (−200 from 2,200).
- Slope drill (L4): k = 0.25, h = 50 → slope 0.005 (flatter).
- Probe (L3): (2200, 4): L = 550 − 100 = 450 < 500 → excess supply → r
  falls.
Conceptual: why supply is vertical in (M/P, r) space; why the LM slopes
UP; the trap segment's policy meaning; the classical segment's meaning;
why P and M do the same arithmetic to real balances.

## Craft floors
terms ≥ 2 (LM curve, real balances), derivations ≥ 1 (LM from the
equilibrium condition), formulas ≥ 2 (r = (kY − M/P)/h, slope k/h),
examples ≥ 1, tables ≥ 1 (the pairs table). Callout tones: definition +
exam + warn + insight all present.
