# SPEC seat C — lesson 4.3 'The Design-Issues Census'

id `db-design-issues-census`, number `4.3`, prereqs `db-er-model-cardinality`,
`db-reducing-er-to-relations`. Quiz key (PINNED, probed free vs 926): **[0, 1, 1, 2, 4]**.

## The pinned censuses (recompute in the engine)

1. TERNARY-vs-BINARY phantom census — the club's SITS(Member, Hall, Hour)
   witness: 4 triples (m1, Alpha, 6), (m1, Beta, 8), (m3, Alpha, 8),
   (m6, Beta, 6). The two binaries hold 4 + 4 rows but ADMIT 8 combinations;
   witnessed 4; **phantoms = 8 − 4 = 4** (never lose a witnessed fact, but
   admit 4 the club never saw). The ternary table = (mid, hid, hour), 3 cols.
2. AGGREGATION — EVALUATES(Member, SCREENS): the SCREENS relationship boxed;
   reduces to screening_eval(mid, fid, hid, hour), **4 columns**, key = the
   4-part union. Without aggregation: EVALUATES(Member, Hall) + EVALUATES
   (Member, Film) = 2 tables that cannot say "this member judged THAT SCREENING".
3. ENTITY-vs-ATTRIBUTE — phone: multivalued → member_phone table; genre: an
   attribute of FILM (not of BORROWS — the relocation of 4.2); address:
   composite flattened. The honest question an attribute answers: does it have
   its own facts? If yes, it wants to be an entity (or at least its own table).
4. ENTITY-vs-RELATIONSHIP — SCREENING as entity vs as relationship: the club
   prices BOTH (as a relationship SCREENS it carries hour; as an entity it
   would need its own key sid — honest tradeoff: identity vs economy).
5. The NULL price — Farid's null city (the shipped 3.6 witness): the E-R
   answer is optional-attribute modeling; the relational price is the three-
   valued logic of ch.3. A design that forbids nulls by decomposition pays in
   joins (member split member_core + member_city = 1 extra table + 1 join).

## Outline (headings in this order)

1. Opening — two designers, two diagrams, both "correct": the design issues are
   the honest tradeoffs the notation does not decide for you.
2. Entity vs attribute — the phone/genre/address trio priced; the "own facts?"
   test; warn callout: the attribute that secretly wants to be an entity.
3. Entity vs relationship — the SCREENING pricing; the club's verdict.
4. Binary vs ternary — the SITS phantom census (derivation block computes
   admitted 8, witnessed 4, phantoms 4); when pairs suffice (a true functional
   dependency between two participants) and when only the ternary is honest.
5. Aggregation — the EVALUATES census; the boxed-relationship diagram; the
   4-column reduction; when to reach for it (a relationship ABOUT a
   relationship).
6. Weak vs strong choice — COMPANION could be a strong entity with its own id;
   the club's verdict (identification by owner is the honest model; the id
   would be an invention).
7. The null price + the design checklist (the algorithm block: the 7-question
   design gate) + the chapter close: 4.1's vocabulary + 4.2's recipe + 4.3's
   judgment = the craft; exam corner (GATE S9 + UGC-NET U4 + the university
   paper's design question).

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the entity-vs-attribute decision tree (own facts? → entity).
- Fig 2 (body): the SITS ternary diagram + the two-binary phantom board
  (8 admitted / 4 witnessed / 4 phantom, red phantoms).
- Fig 3 (body): the aggregation diagram — SCREENS diamond inside a box,
  EVALUATES diamond outside attaching to the box.
- Fig 4 (body): the null-price ledger — Farid's row in one-table vs
  two-table designs.
- Fig 5 (body): the 7-question design checklist as a flowchart.
- Sol Fig 1: the ternary→table reduction (mid, hid, hour) with the key census.
- Sol Fig 2: the aggregation reduction board (screening_eval 4 cols).
- Sol Fig 3: the SCREENING-as-entity vs as-relationship verdict diagram.

## Illustrations (example blocks)

- Il 1: decide whether "seat number" is an attribute of SITS or an entity
  SEAT (the club's verdict with the honest test).
- Il 2: price the RESERVES(Member, Film, Hour) ternary against two binaries
  with a fresh witness (3 triples) — compute admitted/witnessed/phantoms.

## Terms block

design issue, ternary relationship, aggregation, identifying relationship,
optional attribute, design gate.
