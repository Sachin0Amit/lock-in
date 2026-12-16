# SPEC seat A — lesson 4.1 'The E-R Model and Cardinality'

id `db-er-model-cardinality`, number `4.1`, prereqs `db-relations-tuples-keys`,
`db-identification-craft`. Quiz key (PINNED, probed free vs 926): **[0, 0, 4, 1, 3]**
(option order is the seat's to design; `answer` indices must spell exactly 0,0,4,1,3).

## Outline (headings in this order)

1. Opening — why design before typing: the club's shipped loan table carries
   `film` and `genre` as plain varchar columns; three questions the table cannot
   answer honestly (which halls screened a film; who brought whom as a guest;
   which member has two phones). Design happens in a model, not in DDL.
2. The E-R vocabulary — entity vs entity set vs entity instance (the six members
   are the set MEMBER's instances); attributes: simple, composite (address →
   street/city/pin), single-valued, multivalued (phone), derived
   (years_in_club from joined_on — computed 2026 − joined year, null when the
   join date is unknown), key attribute (mid). Callout: definition (entity set),
   historical (P. P. Chen, 'The Entity-Relationship Model — Toward a Unified
   View of Data', ACM TODS 1(1) March 1976, pp. 9–36 — verified 2026-12-16).
3. Relationship sets — BORROWS(Member, Film), SETTLES(Member, Film), SCREENS(Film,
   Hall), HOLDS(Member, Card), CARES(Caretaker, Hall); descriptive attributes
   (due on BORROWS; amount + paid_on on SETTLES; hour on SCREENS); degree:
   binary vs ternary (SITS(Member, Hall, Hour)); roles (recursive REFERRAL
   relationship on Member: referrer/referred).
4. Mapping cardinalities — the four shapes priced on the club: 1:1
   HOLDS (one card per member, one member per card); 1:N CARES (one caretaker
   for many halls — from hall's view many halls : 1 caretaker); N:1 the mirror;
   M:N BORROWS (a member borrows many films; a film borrowed by many members).
   Derivation: the arrow/line notation reading (many side = plain line, one
   side = arrow) and WHY M:N cannot fold (the run-26 pin: the pair is the key).
5. Participation — total (double line: every FILM in the club's E-R world
   participates totally in SCREENS — every film screens somewhere) vs partial
   (BORROWS is partial on both sides — m6 borrowed nothing yet; SETTLES partial:
   the fee census holds 5 rows for 6 members). Warn callout: confusing total
   participation with the key constraint.
6. Weak entity sets — COMPANION (a guest identified by owner mid + guest name);
   the discriminator (partial key); total participation of a weak set in its
   identifying relationship; the owner's key cascades.
7. The club's E-R census — 4 entity sets (MEMBER, FILM, HALL strong; COMPANION
   weak) + CARD, CARETAKER (2 more strong sets) + 5 relationship sets (HOLDS,
   CARES, SCREENS, BORROWS, SETTLES) + 1 ternary considered (SITS) — exam
   corner: GATE S9 'ER-model', UGC-NET U4 'Data modeling: entity-relationship
   diagram'; the 2026 exam demand line.

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): the club's first E-R diagram — rectangles MEMBER/FILM/HALL,
  diamonds BORROWS/SCREENS/SETTLES, cardinality labels (M, N, 1) + due/amount/hour
  descriptive chips.
- Fig 2 (body): the attribute census on MEMBER — simple (mid, name), composite
  (address), multivalued (phone bubbles), derived (years_in_club dashed).
- Fig 3 (body): the four cardinality shapes grid — four mini-diagrams with the
  club captions (HOLDS 1:1 / CARES 1:N / the N:1 mirror / BORROWS M:N).
- Fig 4 (body): participation census — double-line total (FILM–SCREENS) vs
  single-line partial (BORROWS), the m6 no-loan note.
- Fig 5 (body): the weak entity COMPANION — double rectangle, double diamond,
  discriminator dashed, owner key cascade.
- Sol Fig 1 (exercise L3/L4): the cardinality-verdict diagram for the
  REFERRAL self-relationship (roles on a recursive diamond).
- Sol Fig 2: the participation-repair diagram (a partial made total + the rule).
- Sol Fig 3: the ternary SITS diamond with its (mid, hid, hour) key census.

## Table data (real, pinned)

- The six members (mids, names, cities) + joined_on years 2019–2025 (invent
  six honest years, one member joined 2026 for the derived-zero case).
- The BORROWS witness rows (mid, film, due): reuse Kantara/Sahib/Navrang +
  '2026-03-20' (the shipped loan witness).

## Terms block

entity set, attribute (multivalued), relationship set, mapping cardinality,
participation, discriminator.
