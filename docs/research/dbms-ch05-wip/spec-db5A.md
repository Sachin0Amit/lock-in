# SPEC seat A — lesson 5.1 'The Anomaly Census'

id `db-anomaly-census`, number `5.1`, title `The Anomaly Census`.
prerequisites: `["db-relations-tuples-keys", "db-reducing-er-to-relations"]`.
Quiz key (PINNED, probed free vs the live census): **[2, 0, 3, 1, 1]** — arrange
each quiz item's options so the correct answer sits at these indices.
concepts (5-8): the season ledger, update anomaly, insert anomaly, delete
anomaly, redundancy census, fact-copies, the redesign preview, storage scaling.
sources: ["cs-db-sks7e-ch7", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)

1. **The door desk's sheet** — why the club office printed one wide sheet: the
   door desk wants everything on one page; the season ledger unfolds each
   shipped fee row to 13 columns (slip, mid, mname, mcity, ftitle, fgenre,
   fminutes, hall, hour, seats, cname, amount, paid_on). Show THE FULL 5-row
   instance as a table (verbatim from COMMON_SPEC). The sheet is honest 1NF
   (every cell atomic) — say so early: the disease is redundancy, not
   atomicity. 65 cells for what the shipped design stores more carefully.
2. **The redundancy census** — fact-copies computed per column: city 5 cells
   for 3 distinct (2 redundant), genre 3, minutes 2, hall 2, hour 3, seats 2,
   caretaker 2, member-name 1 — total 17 redundant copies of facts the club
   already stores once. Derivation: the fact-count arithmetic (cells −
   distinct values per column), the 65-cell total, and the honest note that
   at 5 slips the cell delta (65 vs 61) is modest — the REAL price is the
   anomaly costs and the scaling law, not raw cells.
3. **The update anomaly** — Cara moves Pune → Mumbai: her 2 slips must both
   change; the missed-row walk (update slip 3 only) leaves the sheet
   self-contradictory: Pune on slip 4, Mumbai on slip 3, and NO error
   message — the database happily stores the lie. Ana's move touches 1 row
   (she rides one slip) — the cost scales with copies, not with members.
4. **The insert anomaly** — Ranbhoomi (drama, 133) arrives unscheduled: the
   film card fills only 3 cells; 10 of 13 must be null (no member, no slip,
   no fee). Scheduled-but-unattended: 7 fill, 6 null. The shipped design's
   film table takes the same film with ZERO nulls (a full 5-cell row: title,
   genre, minutes, hall, hour). Warn callout: nulls that mean "not yet" vs
   "does not exist" (ch.3's null lesson echoes).
5. **The delete anomaly** — delete slip 5 (Divya's 0 fee leaves the sheet):
   the ONLY Nashik row vanishes, Divya's name vanishes; Sahib survives via
   slip 1 — the film survives, the member does not. The club's membership
   facts become hostages of the fee activity.
6. **The scaling law** — S slips at the same member/film/hall world: ledger
   13S cells vs the BCNF rebuild 36+5S; crossover S = 4.5 (S ≥ 5 wins); at
   20 slips 260 vs 136; at 100 slips 1300 vs 536; the per-new-slip ratio
   13/5 = 2.6x. Derivation: both formulas, the crossover algebra
   (13S = 36+5S → S = 4.5), the honest note that the crossover is tiny —
   the club crossed it on week one.
7. **The redesign preview** — the fix is a SPLIT, not a bigger sheet; ch.4
   built the design by hand (member, film, hall, caretaker, fee); this
   chapter builds the MACHINERY that derives it (FDs → closure → the normal
   forms). Exam corner: GATE S9 prices 'Integrity constraints, normal forms'
   and UGC-NET U4 prices 'Normalization: functional dependencies, normal
   forms' — the anomaly census is the opening argument of both.

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the full 5-row ledger as an SVG grid (13 columns compressed
  to groups: slip+member, film, screening, fee; color-code the duplicated
  fact-copies in amber, originals in teal) — labels plain text.
- Fig 2 (body): the update-anomaly walk — Cara's two rows with the missed-row
  split (slip 3 says Mumbai, slip 4 still says Pune) in red for the lie.
- Fig 3 (body): the insert-anomaly panel — a Ranbhoomi row skeleton showing
  3 filled vs 10 null cells (red voids), beside the BCNF film row (5 filled).
- Fig 4 (body): the scaling chart — 13S vs 36+5S as two lines crossing at
  S = 4.5 (x-axis slips 0..12, y cells 0..160), the ledger line above from
  S = 5 on, crossover marked; computed coordinates only.
- Sol Fig 1 (exercise): the fact-copy column bars (genre 3, hour 3, city 2,
  minutes 2, hall 2, seats 2, caretaker 2, name 1, total 17).
- Sol Fig 2: the delete-anomaly before/after sheet strips (slip 5 leaving
  with Nashik boxed in red).
- Sol Fig 3: the 2.6x per-slip ratio bar (13 cells vs 5 cells per new slip).

## Terms block

redundancy, update anomaly, insert anomaly, delete anomaly, fact-copy,
storage scaling, atomic cell (1NF), decomposition.

## Engine v-db5A.ts (~45 checks)

Recompute from the LEDGER instance (rebuild it in TS from COMMON_SPEC): the
65-cell census, the 17 fact-copies (per column), Cara's 2-row cost, Ana's
1-row cost, the insert nulls (10 and 6), the delete losses, 13S/36+5S at
S = 5/20/100, the crossover 4.5, the ratio 2.6, the amount census re-check
(510/102/260/0), plus the format checks (quiz key [2,0,3,1,1] extractable
from your part's quiz answers, 15 exercises with the L1..L6 = 2/3/3/3/2/2
spread, >= 4 body + >= 3 solution figures, word floor). Assert the palette
hexes used are within the DLD slate 11.
