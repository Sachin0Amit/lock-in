# SPEC seat D — lesson 5.4 'When to Stop Normalizing'

id `db-when-to-stop-normalizing`, number `5.4`,
title `When to Stop Normalizing`.
prerequisites: `["db-normal-form-ladder", "db-identification-craft"]`.
Quiz key (PINNED, probed free vs the live census): **[3, 2, 0, 4, 4]**.
concepts: multivalued dependency, fourth normal form, join dependency,
fifth normal form, denormalization, the stopping rule, the door-desk view.
sources: ["cs-db-sks7e-ch7", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)

1. **The ladder's blind spot** — BCNF passed the ledger, but FDs are not
   the only constraint: the MVD defined (X →→ Y: the Y-values paired with
   a given X appear with EVERY Z-value of the row, independent sets —
   priced on Ana). The shipped facts: Ana has a landline and a mobile
   (member_phone holds two rows for m1) and the club knows her companions.
2. **Ana's sheet: the cartesian signature** — fold phones AND companions
   onto one sheet member_sheet(mid, mname, phone, companion): 2 phones
   (555-0101 landline, 555-0102 mobile) x 2 companions (Ria, Tavish) =
   4 rows; each phone co-occurs with each companion (the cartesian
   signature, computed); the two independent fact sets need only 2 + 2 = 4
   stored facts — the sheet carries the SAME 4 facts as 4 rows but forces
   the pairing lie (nothing in the sheet says which phone belongs with
   which companion because NONE does). Show the 4-row instance verbatim.
3. **4NF and the split that recovers ch.4** — the MVD census: mid →→ phone
   and mid →→ companion, INDEPENDENT (neither implies the other) — the 4NF
   law: every non-trivial MVD's LHS is a superkey. The split: member_phone
   (mid, phone) + member_companion(mid, name) — 4 rows total, zero
   co-occurrence redundancy, and THE ARC CLOSES: these are the SHIPPED
   ch.4 tables (member_phone holds two rows for m1; companion keyed
   (mid, name)). 4NF = BCNF lifted to multivalued dependencies. Show the
   split side by side.
4. **5NF named, not labored** — the join dependency: a relation that
   splits losslessly into three projections but not into any pair (the
   club's three-party sponsor sheet sketched: member × hall × sponsor);
   5NF/ PJ/NF named, the honest note that GATE prices the NAME and the
   definition, not the case analysis; 6NF named for completeness (the
   per-attribute split, the temporal systems' tool).
5. **The stopping rule, stated honestly** — normalize to BCNF when
   dependency preservation holds; stop at 3NF when BCNF would drop an
   enforceable FD (the circle precedent); the redundancy the extra rung
   buys vs the query cost of the joins. THEN the reversal: the door-desk
   sheet EXISTS — as a VIEW. The ledger of 5.1 is the club's PRINT
   artifact, rebuilt from the BCNF tables by a join; storage stays
   normalized, the read-heavy surfaces denormalize on demand. The
   denormalization census: what it costs (the 17 fact-copies, the anomaly
   costs of 5.1) and what it buys (zero join latency at the desk); the
   rule: denormalize as a CACHE with a rebuild path, never as the system
   of record. The seasonal rule re-visited (5.2's probe): the assumption
   was priced, the design moved with it — the FD set is a LIVING argument.
6. **The chapter's arc, closed** — the ladder as one machine: anomalies
   (5.1) → the FDs that cause them (5.2) → the splits that cure them
   (5.3) → the honest stop (5.4); the club's design now DERIVED, not just
   declared. Exam corner: GATE S9 + UGC-NET U4 both price normalization
   questions at this exact depth (FDs, closures, keys, the ladder, MVDs).

## Figure plan (>= 4 body + >= 3 solution)

- Fig 1 (body): Ana's 4-row sheet grid (phones x companions, the cartesian
  pairing shaded amber, the 4 true facts marked teal).
- Fig 2 (body): the MVD arrows — mid →→ phone and mid →→ companion as two
  independent double-arrows, the split into member_phone + companion.
- Fig 3 (body): the stopping-rule flowchart — BCNF with preservation →
  stop; BCNF drops an FD → 3NF stop; MVDs present → 4NF check; the door
  desk's VIEW arrow looping back to the normalized tables.
- Fig 4 (body): the chapter arc — the four lessons as stations (anomaly →
  FD → ladder → stop) with the ledger-to-BCNF attr census (13 → 3+5+3+5)
  and the 2.6x scaling number stamped.
- Sol Fig 1: the 4NF split's storage bars (sheet 4 rows carrying 8 fact
  cells vs split 4 rows carrying 4).
- Sol Fig 2: the sponsor-sheet three-way join sketch (the 5NF witness
  grid, computed pair counts).
- Sol Fig 3: the denormalization trade panel (fact-copies 17, anomaly
  costs vs the join cost at the desk).

## Table data

- Ana's sheet (4 rows verbatim from COMMON_SPEC's MVD census).
- The five-forms-at-a-glance table: form | law | the club's verdict.

## Terms block

multivalued dependency, fourth normal form, join dependency, fifth normal
form, denormalization, system of record, materialized view, the stopping
rule.

## Engine v-db5D.ts (~45 checks)

Recompute in TS: Ana's sheet (2 x 2 = 4 rows, the 4 co-occurrence pairs,
2+2 = 4 true facts), the MVD independence assertion, the split's 4-row
storage with zero co-occurrence, the 5NF sketch's counts, the stopping
rule's three branches as boolean logic, the ledger arc census (13 attrs →
3+5+3+5), the scaling 2.6x re-check, plus format checks (quiz key
[3,2,0,4,4], 15 exercises 2/3/3/3/2/2, figure floors, word floor, palette).
