# SPEC seat B — lesson 5.2 'Functional Dependencies and Closure'

id `db-functional-dependencies-closure`, number `5.2`,
title `Functional Dependencies and Closure`.
prerequisites: `["db-anomaly-census", "db-relational-algebra-proved"]`.
Quiz key (PINNED, probed free vs the live census): **[4, 1, 3, 2, 2]**.
concepts: functional dependency, Armstrong's axioms, attribute closure,
candidate key, prime attribute, minimal cover, the seasonal rule, key census.
sources: ["cs-db-sks7e-ch7", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)

1. **From symptoms to laws** — 5.1 priced the symptoms; the cure needs the
   disease's cause: the dependencies. An FD X → A defined formally (every
   pair of rows agreeing on X agrees on A) and priced on the ledger's
   instance: mid → mname VERIFIED against all 5 rows (m3 twice, agreeing),
   the FD as the club's business rule, not a data accident.
2. **The six business rules** — the minimal-cover FD set verbatim: F1 mid →
   mname, mcity; F2 ftitle → fgenre, fminutes; F3 hall → seats, cname;
   F4 (mid, ftitle) → amount, paid_on, slip (the fee's shipped key + the
   slip is 1:1 with the fee); F5 slip → mid, ftitle; F6 ftitle → hall, hour
   (THE SEASONAL RULE — one fixed screening per film this season; name it as
   a seasonal assumption, 5.4 re-visits). Table: the six FDs with their club
   gloss.
3. **Armstrong's axioms** — reflexivity (mid, ftitle → mid — any attr set
   determines its subset, priced on the club), augmentation (mid → mname
   gives (mid, ftitle) → (mname, ftitle)), transitivity (slip → mid and
   mid → mname gives slip → mname — the chain that makes slip+ everything).
   Derivation: the three axioms formally + the two derived rules (union,
   decomposition). Historical callout: William W. Armstrong, 1974, dependency
   structures of data relationships (TCS 2(3) 1974 — the axiomatization;
   completeness = every FD implied by F is derivable).
4. **The closure algorithm, walked** — the r+ loop on the club: mid+ (start
   {mid}, pass 1 fires F1 → 3 attrs, pass 2 nothing — converged, 3 attrs);
   ftitle+ (pass 1 fires F2 → 3 attrs, pass 2 fires F6 + F3 chain → 7 attrs,
   pass 3 nothing); (mid, ftitle)+ (pass 1 fires F1, F2, F4 → 11 attrs,
   pass 2 fires F3 → 13 = ALL); slip+ (pass 1 F5 → 3, pass 2 F1/F2/F4 → 11,
   pass 3 F3 → 13). Every intermediate size pinned. Algorithm block: the
   textbook loop pseudocode. The closure's USE: testing superkeys.
5. **The key census by lattice** — a candidate key = minimal attr set whose
   closure is everything; the lattice walk finds EXACTLY TWO keys on the
   ledger: {slip} and {mid, ftitle}. Prime attrs {slip, mid, ftitle};
   non-prime the other 10. The two keys' meanings: the print artifact's
   serial vs the fee's identity. Why (mid, ftitle) is minimal (mid+ = 3, 
   ftitle+ = 7 — neither alone suffices) and why nothing smaller than slip
   exists.
6. **The seasonal probe** — drop F6, let each slip carry its own hall/hour
   (slip → hall, hour): the key census HOLDS at two ({slip}, {mid, ftitle} —
   the slip bridges the screening via F4/F5); ftitle+ DROPS to 3 (the film
   card loses hall/hour/seats/cname); hall/hour migrate from the film's
   side to the slip's side. THE LESSON: the FD set is the schema's
   argument — change a business rule and the keys and decompositions move.
   Exam corner: GATE S9 + UGC-NET U4 ask closure/key questions on exactly
   this machinery.
7. **The minimal cover** — right-splitting (F4 → three FDs), the extraneous
   check ((mid, ftitle) → amount: mid+ lacks amount, ftitle+ lacks amount —
   neither LHS attr is extraneous), the merged minimal cover = the six FDs
   the ledger ships. The census: 6 FDs, 13 RHS slots.

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the FD map — the 13 attributes as nodes in ledger-column
  order, the six FDs as arrows (color: F1/F2/F3 teal entity cards, F4/F5
  amber fee pairs, F6 violet the seasonal rule), arrowheads plain markers.
- Fig 2 (body): the closure walkways — three rails showing mid+ (3 nodes),
  ftitle+ (7), (mid,ftitle)+ (13 = ALL highlighted), pass-1/pass-2 pass
  labels at each rail.
- Fig 3 (body): the lattice key census — the subset lattice sketched at the
  informative corner ({slip}, {mid, ftitle} boxed as the two keys, prime
  attrs violet, the failed subsets crossed red with their closure sizes).
- Fig 4 (body): the seasonal probe panel — before/after arrows: F6 dies,
  slip gains hall/hour; ftitle+ shrinks 7 → 3 (computed sizes shown).
- Sol Fig 1: the slip+ walk rail (pass sizes 1 → 3 → 11 → 13).
- Sol Fig 2: the extraneous-attribute test panel (both probes red-fail).
- Sol Fig 3: the axiom ladder (reflexivity/augmentation/transitivity with
  club instances).

## Table data

- The six FDs table (LHS, RHS, club gloss, closure sizes they feed).
- The closure walks table (start set, pass 1 size, pass 2 size, final).

## Terms block

functional dependency, attribute closure, superkey, candidate key, prime
attribute, minimal cover, Armstrong's axioms, reflexivity/augmentation/
transitivity.

## Engine v-db5B.ts (~45 checks)

Rebuild the FDSET + closure algorithm in TS; recompute ALL closures (mid+ 3,
ftitle+ 7, (mid,ftitle)+ 13, slip+ 13, hall+ 3), the key census (exactly 2:
{slip}, {mid,ftitle} — brute-force the lattice), the prime/non-prime census
(3/10), the no-season probe (keys hold at 2, ftitle+ 3, hall/hour via slip),
the minimal-cover counts (6 FDs, 13 RHS slots), the axiom instances, plus
the format checks (quiz key [4,1,3,2,2], 15 exercises 2/3/3/3/2/2, figure
floors, word floor, DLD slate palette).
