# SPEC seat 13-d — lesson 2.4 "The Rate Ladder Previewed" → part-macro204.ts / v-macro204.ts
- id `macro-mon-rate-ladder`, number `2.4`, title `The Rate Ladder Previewed`
- quiz key **[1,4,4,0,4]** (library-fresh repeated-digit tuple)
- prerequisites `['macro-mon-lm-groundwork']`
- sources `['rbi-mpc-framework', 'rbi-act-45za', 'ugc-net-econ-syllabus']`
- concepts: monetary policy committee, inflation targeting 4 ± 2, repo rate,
  CRR and SLR, open-market operations, LAF corridor, policy transmission

## Teaching arc
1. **The central bank's mandate, written into law** — flexible inflation
   targeting: CPI target 4%, tolerance band ±2% (2–6%), the RBI Act
   section 45ZA frame; the failure clause (three consecutive quarters
   outside the band → a written report to the Government); the MPC.
2. **The MPC census** — six members (the Governor as chair, a Deputy
   Governor in charge of monetary policy, one RBI officer, three external
   members appointed by the Government); majority decision, the Governor's
   casting vote; the bi-monthly cycle (at least one meeting every two
   months); every change announced with the resolution + minutes.
3. **The instrument rack** — the repo rate (the LAF's overnight anchor);
   the corridor: SDF = repo − 25 bp (the floor), MSF = repo + 25 bp (the
   ceiling); the bank rate as the penal/long-standby rate; CRR (cash with
   the RBI, no interest) and SLR (the bank's own liquid-asset stock);
   open-market operations (g-sec sales/purchases); the pinned CRR/SLR
   arithmetic.
4. **The transmission ladder** — policy rate → overnight market rates →
   deposit and lending rates → credit demand → aggregate demand (five
   rungs); the honest lags paragraph (monetary policy works with lags —
   the exam framing).
5. **The doorway** — the deep side (money multiplier in detail, the
   banking book, the term structure) is the monetary-economics book's
   ground — previewed here, never duplicated (the book's no-duplication
   contract, verbatim from book.ts).

## PINNED NUMBERS (recompute in the engine; print EXACTLY these)
- Inflation target **4% CPI**, band **±2%** (2–6%); failure = **three
  consecutive quarters** outside the band; MPC size **6**; external
  members **3**; meetings **at least once every two months** (the
  bi-monthly cycle); decision rule: **majority, Governor holds the casting
  vote**.
- Corridor: **SDF = repo − 25 bp** (floor), **MSF = repo + 25 bp**
  (ceiling) — a **50 bp corridor**.
- CRR/SLR teaching arithmetic (OUR OWN illustrative NDTL = 10,000, the
  percentages marked illustrative): CRR at 4% → **400** held as cash with
  the RBI; SLR at 18% → **1,800** in the bank's own liquid assets;
  lendable base ≈ 10,000 − 400 − 1,800 = **7,800**.
- Transmission ladder: exactly 5 rungs (policy rate → overnight market →
  deposit/lending rates → credit demand → aggregate demand).
- Instrument census: repo, SDF, MSF, bank rate, CRR, SLR, OMO — 7 named.

## Figure plan (5 body figures)
F1 the mandate dial (the 4% bullseye with the 2–6% band ring and the
three-quarter failure clause as a footnote chip); F2 the MPC table-map
(six seats around the resolution table, the casting-vote chip on the
chair); F3 the LAF corridor (repo mid-rail, SDF floor − 25 bp, MSF ceiling
+ 25 bp, the overnight market rate bouncing between); F4 the reserve
arithmetic stack (NDTL 10,000 splitting into cash 400 + liquid 1,800 +
lendable 7,800); F5 the five-rung transmission ladder (policy rate at the
top, aggregate demand at the bottom, the lag honesty chip alongside).
Solution figures: the corridor bar, the NDTL split bar, the ladder walk.
Obey the svg hygiene law (percent signs plain, U+2212 not needed, no
carets — '25 bp' written plain).

## Quiz (key [1,4,4,0,4])
Q1 the CPI target → 4% (index 1); Q2 the MPC's size → 6 (index 4);
Q3 the corridor's width → 50 bp (index 4); Q4 CRR is → cash reserves with
the RBI bearing no interest (index 0); Q5 the failure clause → a report
after three consecutive quarters outside 2–6% (index 4). 5 options +
explains.

## Exercise answer pins (the computational ones)
- CRR arithmetic (L2): NDTL 10,000 at 4% → 400.
- SLR arithmetic (L2): 18% → 1,800.
- Lendable base (L3): 7,800.
- Corridor arithmetic (L3): repo 6.00% → SDF 5.75%, MSF 6.25%.
- Corridor shift (L4): repo 6.50% → corridor 6.25–6.75%.
- Band drill (L4): CPI prints 6.4% — inside the band? NO (above 6) — the
  band is 2–6.
- Meeting census (L3): at least one meeting every two months → at least 6
  per year.
Conceptual: why the target is flexible not strict; the external members'
term-bound independence; CRR vs SLR's difference in custody and interest;
OMO's durable-liquidity role vs the LAF's overnight role; why transmission
has lags; the no-duplication doorway.

## Craft floors
terms ≥ 2 (repo rate, CRR), derivations ≥ 1 (the corridor arithmetic as a
reasoned chain — or the lendable-base decomposition), formulas ≥ 1 (the
corridor; the lendable base), examples ≥ 1, tables ≥ 1 (the instrument
rack table). Callout tones: definition + exam + warn + insight all present.
