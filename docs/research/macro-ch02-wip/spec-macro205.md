# SPEC seat 13-e — lesson 2.5 "Introductory Macroeconomics: Money and Banking" → part-macro205.ts / v-macro205.ts
- id `macro-mon-ncert-money-banking`, number `2.5`, title
  `Introductory Macroeconomics: Money and Banking`
  (the planned lesson title VERBATIM from the book's plan — keep it exactly)
- quiz key **[1,4,3,1,3]** (library-fresh repeated-digit tuple)
- prerequisites `['macro-mon-rate-ladder']`
- sources `['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus']`
- concepts: barter and double coincidence, credit creation, deposit
  multiplier ladder, central bank functions, lender of last resort,
  the unit review census

## Teaching arc (the capstone: synthesize the chapter + walk the NCERT arc)
1. **From barter to money** — the double coincidence of wants; money's
   four functions RECAP (cross-ref 2.1, no re-derivation); fiat's trust
   base one paragraph.
2. **Commercial banks: the credit-creation engine** — the balance-sheet
   idea (deposits are the bank's liability, loans its asset); the reserve
   ratio; THE LADDER (pinned below) walked round by round; the geometric
   sum derived; the multiplier = 1/rr; the leakage honesty (cash drainage
   shrinks it — recap 2.1's refined multiplier with the cr = 0.2 pinned
   case).
3. **The central bank's five functions** — monopoly of note issue;
   banker to the government; bankers' bank + lender of last resort;
   custodian of foreign-exchange reserves; controller of credit (CRR/SLR/
   OMO recap cross-ref 2.4). Each function one tight paragraph + the terms
   block.
4. **The chapter re-run** — the four witnesses re-walked in one sweep:
   the M-census table (760/785/1,200/1,235), the bond-price law
   (100/80/125/200), the LM pairs ((2000,0)…(2600,6)), the corridor
   (repo ± 25 bp) — as a review table + prose, the Cengage
   "from the above discussion" register.
5. **Fresh drills + the doorway** — the review exercises carry the new
   drills below; the closing paragraph points to ch.3 (the Keynesian
   cross) as the next examination of demand.

## PINNED NUMBERS (recompute in the engine; print EXACTLY these)
- Credit-creation ladder: initial deposit **1,000**, reserve ratio **10%**:
  round 1 deposit 1,000 → loans 900; round 2 deposit 900 → loans 810;
  round 3 deposit 810 → loans 729; round 4 deposit 729 → loans 656.1;
  round 5 deposit 656.1 → loans 590.49; total deposits
  **1,000 × 1/(1 − 0.9) = 10,000**; total loans 9,000; total reserves
  1,000. Multiplier = **1/0.10 = 10**.
- Leakage honesty: cr = 0.2, rr = 0.1 → refined multiplier
  **(1 + 0.2)/(0.2 + 0.1) = 1.2/0.3 = 4** (vs 10 — the cash drain bites);
  with H = 1,000 → M = 4,000.
- Review witnesses (re-walked, all pinned in the sibling specs — the
  engine re-derives each): M1 760 / M2 785 / M3 1,200 / M4 1,235;
  bond prices 100 / 80 / 125 / 200; LM pairs (2000,0) (2200,2) (2400,4)
  (2600,6) with slope 0.01; corridor SDF repo − 25 bp / MSF repo + 25 bp.
- Functions census: exactly 5 named as in section 3.

## Figure plan (4–5 body figures)
F1 barter's maze (three traders, the double-coincidence gap highlighted,
money's doorway resolving it); F2 the credit-creation ladder (rounds 1–5
as descending deposit bars 1,000 → 590.49 with the reserve slice carved
off each, the 10,000 total chip); F3 the central bank's five-function
map (hub-and-spokes with the five named spokes); F4 the chapter's one-page
review rail (four witness chips along a rail: census, bond law, LM pairs,
corridor). Solution figures: the ladder sum bar (geometric decay to 10,000),
the leakage multiplier comparison bars (10 vs 4), one more of your choice.
Obey the svg hygiene law (656.1 and 590.49 plain; no carets; U+2212 for
the corridor's minus: 'repo − 25 bp').

## Quiz (key [1,4,3,1,3])
Q1 the double coincidence problem → barter's defining failure (index 1);
Q2 total deposits after full credit creation at the pinned world → 10,000
(index 4); Q3 the refined multiplier at cr 0.2 / rr 0.1 → 4 (index 3);
Q4 lender of last resort = the central bank's function (index 1);
Q5 total loans in the ladder → 9,000 (index 3). 5 options + explains.

## Exercise answer pins (the computational ones)
- Ladder round (L2): round 3 deposit 810, round 4 loans 656.1.
- Ladder sum (L3): 10,000; loans 9,000; reserves 1,000.
- Multiplier reverse (L3): rr = 12.5% → multiplier 8 → deposits 8,000
  from 1,000.
- Leakage drill (L4): cr 0.2 / rr 0.1 → 4; H 1,000 → M 4,000.
- Ladder seed (L2): rr 20% → multiplier 5 → deposits 5,000.
- M-census re-run (L2): M3 = M1 + time deposits = 760 + 440 = 1,200.
- Bond re-run (L3): coupon 10 at r 12.5% → 80.
- LM re-run (L4): at Y = 2,400 the pinned LM gives r = 4.
Conceptual: why banks lend out most of deposits; why the ladder's sum is
geometric; the five functions matched to real operations; the review
witnesses' exam mappings; the doorway to ch.3.

## Craft floors
terms ≥ 2 (credit creation, lender of last resort), derivations ≥ 1 (the
geometric sum), formulas ≥ 2 (multiplier 1/rr, the refined (1+cr)/(cr+rr)),
examples ≥ 2 (the ladder walk; the review sweep), tables ≥ 1 (the review
table). Callout tones: definition + exam + warn + insight all present.
This lesson closes the chapter — end with the synthesis paragraph (no
"End of chapter" marker; the prose simply points to ch.3).
