# SPEC seat 13-a — lesson 2.1 "The Measures Census" → part-macro201.ts / v-macro201.ts
- id `macro-mon-measures-census`, number `2.1`, title `The Measures Census`
- quiz key **[0,0,2,1,1]** (library-fresh repeated-digit tuple; 0 free distinct
  permutations remain library-wide — the run-10/12 re-key precedent)
- prerequisites `['macro-nia-three-lenses']` (written ch.1 lesson)
- sources `['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus']`
- concepts: measures of money supply, M1 M2 M3 M4, liquidity ladder,
  high-powered money, money multiplier, fiat money, functions of money

## Teaching arc (sections)
1. **Why money needs a census** — barter's double-coincidence problem → the
   four functions of money (medium of exchange, measure of value, standard
   of deferred payments, store of value); fiat money accepted by law/trust;
   the definitional callout. Cross-ref ch.1's real-vs-nominal lens.
2. **The measures ladder M1 → M4** — the RBI aggregates; the definition
   equations; the census table (below); liquidity vs size honesty (M1 most
   liquid but smallest; M4 largest but least liquid; M2's post-office
   extension).
3. **High-powered money (reserve money)** — currency in circulation +
   bankers' deposits with the RBI + other deposits with the RBI; why it is
   the base the banking system multiplies.
4. **The multiplier seed** — the simple deposit multiplier 1/rr; the
   refined money multiplier m = (1+cr)/(cr+rr) with the derivation; the two
   levers (cr up → m down; rr up → m down) and the H→M supply arithmetic.
5. **The exam corner + synthesis** — CUET/UGC-NET/IES mappings; the honest
   limits (the aggregates are redefined by the RBI over time; the census
   here is the teaching canon).

## PINNED NUMBERS (recompute in the engine; print EXACTLY these)
- Illustrative census table (OUR OWN teaching numbers, captioned as such):
  currency with the public 400; demand deposits 350; other deposits with
  the RBI 10 → **M1 = 760**; post-office savings deposits 25 → **M2 = 785**;
  time deposits with commercial banks 440 → **M3 = 1,200**; total
  post-office deposits (excluding NSCs) 35 → **M4 = 1,235**.
  Liquidity order pinned: M1 > M2 > M3 > M4; size order: M4 (1,235) > M3
  (1,200) > M2 (785) > M1 (760).
- High-powered money census: currency in circulation 380 + bankers'
  deposits with the RBI 60 + other deposits with the RBI 10 = **450**.
- Simple deposit multiplier: rr = 10% → **1/0.10 = 10**.
- Refined money multiplier: cr = 0.5, rr = 0.1 → **(1+0.5)/(0.5+0.1) =
  1.5/0.6 = 2.5**; with H = 1,000 → money supply **M = 2,500**.
- Lever drills: cr = 0.6, rr = 0.1 → **1.6/0.7 ≈ 2.286** (m FALLS as cr
  rises); cr = 0.5, rr = 0.2 → **1.5/0.7 ≈ 2.143** (m FALLS as rr rises).
- Functions of money: exactly 4 named as above.

## Figure plan (5 body figures)
F1 the barter-to-money doorway (double coincidence → the four-function
doorway); F2 the M1→M4 nesting ladder (boxes nested left→right with the
liquidity arrow decaying and the size arrow growing); F3 the high-powered
money stack (three component boxes summing to 450 with a base-plate label);
F4 the multiplier engine (H enters, rr and cr gear the ratio, M exits —
2,500 at the pinned world); F5 the two-lever map (cr on one axis, rr on the
other, m falling in both directions — the pinned 2.5 / 2.286 / 2.143
chips). Solution figures: the M-census bar stack (the 760/785/1,200/1,235
ladder), the multiplier two-gear walk, and one more (the cr-levitation
drill). Every figure obeys the COMMON_SPEC svg law (plain text, U+2212,
no overlaps, vivid palette).

## Quiz (key [0,0,2,1,1])
Q1 M1 = C + DD + OD arithmetic on the census (answer index 0);
Q2 which aggregate adds post-office TOTAL deposits to M3 — M4 (index 0);
Q3 high-powered money = currency in circulation + bankers' deposits + other
deposits (index 2); Q4 the refined multiplier at cr 0.5 / rr 0.1 → 2.5
(index 1); Q5 which is MOST liquid — M1 (index 1). Every item 5 options +
explain naming why each distractor fails.

## Exercise answer pins (the computational ones)
- M-census arithmetic (L2): M1 = 760; M3 = 1,200; M4 = 1,235.
- High-powered money sum (L2): 450.
- Multiplier world (L3): m = 2.5, M = 2,500 from H = 1,000.
- Lever drill (L3): cr 0.6/rr 0.1 → 2.286 (≈ 1.6/0.7).
- Reverse drill (L4): m = 2.5 with H = 800 → M = 2,000.
- Ladder seed (L4): rr 12.5% → 1/0.125 = 8.
- Contrast (L4): cr = 0 (no cash leakage) → m = 1/rr = 10 — the pure
  deposit-multiplier case.
Conceptual exercises fill the census (money vs barter; the functions; the
liquidity-vs-size honesty; why M2's PO extension is small; fiat's trust
base; the RBI's redefinition freedom; the multiplier's assumptions).

## Craft floors
terms ≥ 2 (money supply, high-powered money, money multiplier — pick any
two plus), derivations ≥ 1 (the refined multiplier), formulas ≥ 2 (M1, m),
examples ≥ 1 (the census walk), tables ≥ 1 (the census table). Callout
tones: definition + exam + warn + insight all present across the lesson.
