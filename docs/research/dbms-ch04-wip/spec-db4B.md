# SPEC seat B — lesson 4.2 'Reducing Diagrams to Relations'

id `db-reducing-er-to-relations`, number `4.2`, prereqs `db-er-model-cardinality`,
`db-relational-algebra-proved`. Quiz key (PINNED, probed free vs 926): **[0, 1, 0, 4, 2]**.

## The pinned reduction arithmetic (recompute in the engine)

The 4.1 design reduces rule-by-rule; the UNFOLDED route = **10 tables, 31
columns**; the FOLD route (the 1:1 HOLDS folded into member) = **9 tables, 30
columns** — folding saves exactly **1 table and 1 column** (card's own mid FK
absorbed). The N:1 rule is NOT a fold: the FK cid rides hall in BOTH routes.

| table | columns | count | key |
|---|---|---|---|
| member | mid, name, city, joined_on | 4 | mid |
| member_phone | mid, phone | 2 | (mid, phone) |
| card | mid, card_no, issued | 3 | mid (or card_no) |
| film | fid, title, genre, minutes | 4 | fid |
| hall | hid, hall, seats, cid | 4 | hid |
| caretaker | cid, name | 2 | cid |
| screening | fid, hid, hour | 3 | (fid, hid, hour) |
| loan | mid, film, due | 3 | (mid, film) |
| fee | mid, film, amount, paid_on | 4 | (mid, film) |
| companion | mid, name | 2 | (mid, name) |

Fold route: member grows to 6 (card_no + issued ride member); card table gone.

## The rules (each priced, each an algorithm step)

1. Strong entity → own table; key attribute → PK (member, film, hall).
2. Weak entity → own table with the owner's key + discriminator
   (companion(mid, name), PK (mid, name)).
3. M:N relationship → OWN table, key = union of the two participant keys
   (loan(mid, film, due) PK (mid, film); screening(fid, hid, hour) PK
   (fid, hid, hour); fee(mid, film, amount, paid_on) PK (mid, film)).
4. 1:1 → fold EITHER side (card into member) or own table — price both.
5. N:1 → FK on the N side (cid into hall); never a relationship table.
6. Multivalued attribute → own table with the owner key (member_phone(mid, phone)
   PK (mid, phone)) — NEVER folds.
7. Composite attribute → flatten (address → street, city, pin ride member).
8. Derived attribute → stored NOWHERE (years_in_club computed: 0 columns).
9. The honest note: the reduction reproduces ch-03's shipped DDLs — loan's key
   pair (mid, film) survives; fee stays 4 columns; genre MOVES from loan to
   film (loan 4→3, film 3→4 — the design-issues upgrade the club never made).

## Outline (headings in this order)

1. Opening — the diagram is not the database: ch.3 declared DDL by hand; the
   E-R design now MACHINES the declaration. The reduction is a recipe.
2. The strong-entity rule (member/film/hall) + the composite flatten.
3. The weak-entity rule (companion) — owner key cascade + discriminator.
4. The relationship census — M:N own tables (loan/screening/fee priced; the
   union-key derivation: why (mid, film) identifies a fee row exactly as
   ch.2's identification craft said).
5. The fold arithmetic — 1:1 both routes priced (the 10→9 tables / 31→30
   columns derivation); N:1 the FK rule; the derivation block computes BOTH
   censuses. Warn: the two illegal folds (M:N, multivalued) and the phantom
   rows they would admit.
6. The multivalued split + the derived attribute (0 columns) — the honest
   engine: compute, don't store.
7. The genre relocation + the full-schema map (10 tables / 31 cols unfolded,
   9 / 30 folded) — the shipped-ch.3 DDL comparison table; exam corner.

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the reduction pipeline — E-R fragments → rule cards → tables.
- Fig 2 (body): the M:N own-table craft — BORROWS diamond → loan table with
  the union key highlighted.
- Fig 3 (body): the multivalued split — member(4) + member_phone(2) two-table
  board with 3 phone rows for Ana.
- Fig 4 (body): the fold-vs-own tradeoff board — 10/31 vs 9/30 columns.
- Fig 5 (body): the final 10-table schema map with FK arrows (cid→hall etc.).
- Sol Fig 1: the weak-entity reduction diagram (companion with the cascade).
- Sol Fig 2: the illegal-fold phantom diagram (the M:N fold admitting a
  phantom (mid) row — red verdict).
- Sol Fig 3: the genre-relocation before/after (loan 4 cols → 3, film 3 → 4).

## Illustrations (example blocks)

- Il 1: reduce SCREENS(Film, Hall, hour) → screening(fid, hid, hour) with the
  key arithmetic; Il 2: the fee reduction mirroring the shipped fee DDL.

## Terms block

reduction, union key, fold, foreign key, multivalued split, derived attribute.
