# SPEC seat C — lesson 5.3 'The Normal-Form Ladder'

id `db-normal-form-ladder`, number `5.3`, title `The Normal-Form Ladder`.
prerequisites: `["db-functional-dependencies-closure"]`.
Quiz key (PINNED, probed free vs the live census): **[1, 3, 4, 0, 0]**.
concepts: first normal form, second normal form, partial dependency, third
normal form, BCNF, lossless join, dependency preservation, the circle witness.
sources: ["cs-db-sks7e-ch7", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)

1. **1NF: the atomic domains** — the ledger is already 1NF (every cell
   atomic). The anti-example first: Ana's phones packed as one cell
   "555-0101, 555-0102" defeats where phone = '555-0102' (the search that
   cannot find); the atomic-domain law: each cell one value of one type; the
   club's loan table's genre column is atomic (one genre per row). 1NF is
   the entry rung — the ledger PASSES it and still lies (5.1's census):
   the ladder has four rungs for a reason.
2. **2NF: no partial dependency** — defined w.r.t. each candidate key:
   a non-prime attribute must not depend on a proper subset of a key. The
   ledger's census (5.2's keys): {slip} is single-attribute (no partials
   possible), {mid, ftitle} carries THREE partials: mid → mname, mcity;
   ftitle → fgenre, fminutes; ftitle → hall, hour (6 non-prime RHS
   columns). The decomposition discipline: split each partial into its own
   table KEEPING the splitting key: member2(mid, mname, mcity) 3 attrs;
   film2(ftitle, fgenre, fminutes, hall, hour, seats, cname) 7 attrs;
   fee2(slip, mid, ftitle, amount, paid_on) 5 attrs. THE LOSSLESS TEST at
   every split: the pairwise theorem (R1 ∩ R2 → R1 or R2): member/fee via
   mid (lossless, computed), film/fee via ftitle (lossless), the DIRECT
   member/film pair has an EMPTY common — the fee bridge carries the
   3-way union (the theorem applied honestly). Derivation: the lossless-join
   theorem + the split sequence.
3. **3NF: the transitive sweep** — the definition priced per FD: X → A is
   allowed iff X is a superkey, OR A is prime, OR (X ⊆ some key — the
   exam's third clause). The census: member2 clean, fee2 clean, film2
   carries exactly ONE violation: hall → seats, cname (hall not a superkey
   of film2; seats/cname non-prime). Split: film3(ftitle, fgenre, fminutes,
   hall, hour) + hallinfo(hall, seats, cname) — lossless via hall (computed).
   The ledger now lands on FOUR tables.
4. **BCNF: every FD's LHS a superkey** — the strictest rung: for EVERY
   non-trivial FD, LHS is a superkey of THAT table. The census: all four
   tables clean (member2: mid+ covers; film3: ftitle+ covers 5; hallinfo:
   hall+ covers 3; fee2: slip+ and (mid,ftitle)+ both cover 5 — the dual
   key stays). FD preservation computed: ALL 6 FDs survive the projection
   (6 of 6) — the BCNF schema is dependency-preserving. THE CENSUS LINE:
   4 tables, 3+5+3+5 = 16 attr slots, lossless, preserving — the machinery
   REDISCOVERED ch.4's hand-built design (member/film/hall/fee).
5. **The circle witness: when BCNF costs preservation** — circle(mid, genre,
   cid): the club's film circles; FDs (mid, genre) → cid (each membership
   names its curator) and cid → genre (each staff curator leads one genre's
   circle). The census: exactly 2 candidate keys {mid, genre}, {mid, cid};
   all 3 attrs prime; exactly ONE BCNF violation (cid → genre: cid+ = 2
   attrs, not a superkey). The BCNF split: R1(cid, genre) + R2(mid, cid) —
   lossless (common cid; cid → R1, computed). THE LOSS: (mid, genre) → cid
   cannot be enforced in any single table — preservation 1 of 2 (computed).
   The 3NF route keeps the whole circle (lossless + preserving) at the
   redundancy price. The exam trade stated plainly: BCNF = lossless always,
   preservation not guaranteed; 3NF = both, plus redundancy.
6. **The ladder read at a glance** — the census table: rung, law, the
   ledger's verdict at that rung, the split that fixed it (1NF pass /
   2NF fail → 3-way split / 3NF fail on film2 → hallinfo split / BCNF pass
   after it; the circle as the BCNF-cost witness). Exam corner: GATE S9
   'Integrity constraints, normal forms' + UGC-NET U4 — the ladder IS the
   question bank's spine.

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the four-rung ladder (1NF → 2NF → 3NF → BCNF) with the
  ledger's verdict stamped at each rung (PASS teal / SPLIT amber / PASS).
- Fig 2 (body): the 2NF partial map — the composite key {mid, ftitle} with
  its three partial arrows to the 6 non-prime columns (computed sizes).
- Fig 3 (body): the split tree — ledger(13) → member2(3) + film2(7) +
  fee2(5) → film3(5) + hallinfo(3), each edge labeled with the lossless
  test's common attribute.
- Fig 4 (body): the circle witness — the 3-attribute relation with its two
  keys, the violating FD in red, the split into R1/R2 with the lost FD
  crossed (preservation 1 of 2, computed).
- Sol Fig 1: the film2 3NF-violation panel (hall → seats/cname vs the
  superkey test failing).
- Sol Fig 2: the fee2 dual-key panel (slip+ and (mid,ftitle)+ both covering
  the 5 attrs).
- Sol Fig 3: the preservation census bars (6 of 6 for the ledger's BCNF vs
  1 of 2 for the circle).

## Table data

- The ladder census table: rung | the law (one clause) | the ledger's
  verdict | the split.
- The FD-projection preservation table (6 FDs x where enforced).

## Terms block

first normal form, second normal form, partial dependency, third normal
form, Boyce-Codd normal form, lossless join, dependency preservation,
non-prime attribute.

## Engine v-db5C.ts (~45 checks)

Recompute in TS: the partial census (3 partials, 6 columns), the 2NF split
(3+7+5, union covers 13), the lossless tests (member/fee via mid TRUE,
film/fee via ftitle TRUE, member/film direct FALSE), the 3NF violation
census (film2 exactly 1: hall → seats/cname; member2/fee2 clean), the
hallinfo split (5+3, lossless), the BCNF superkey checks (4 tables), the
preservation census (6 of 6), the circle census (2 keys, 1 violation,
split lossless, preservation 1 of 2), plus format checks (quiz key
[1,3,4,0,0], 15 exercises 2/3/3/3/2/2, figure floors, word floor, palette).
