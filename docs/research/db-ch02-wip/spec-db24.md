# SPEC seat 24 — 'The Identification Craft: Superkeys to Foreign Keys' (part files part-db24-a/b/c.ts, blocks24a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-identification-craft, number 2.4. Sources: cs-db-sks7e-ch2 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — identification is a SCHEMA PROMISE (a property of the whole relation, not of any single tuple): the craft from the superkey to the foreign key.
2. THE PATRON ROSTER (the seat's engine, OUR OWN): patron(pid, name, email, phone) — 5 tuples, 4 attributes; Ravi appears TWICE (name is NOT a key); pid and email each identify all 5 — TWO candidate keys; {pid, name} identifies but is NOT minimal (the extraneous-attribute witness: a superkey that is not a candidate). The ladder: superkey → candidate key (minimal) → primary key (chosen) → alternate keys (the runners-up).
3. THE COMPOSITE KEY (the seat's second engine, the time_slot-shaped witness OUR OWN): screening(hall, hour, film) — 4 tuples over 2 halls × 2 hours; hall alone repeats, hour alone repeats, only {hall, hour} identifies a screening (the composite-key census engine-checked: 4 distinct pairs).
4. THE FOREIGN KEY (the referential-integrity craft): loan.mid → member.mid — every loan's member must EXIST (the census engine-checked: every borrower ∈ member); the dangling refusal witness: inserting loan(m9, …) is REFUSED (the constraint is a promise the database keeps); the schema-diagram discipline (the arrow from the foreign key to the primary key, the underline convention).
5. Close — the choosing discipline (never a changing value in the key: the address warning, the generated identifier honesty); the GATE S9 lens: candidate-key identification on small relations is the standing trap set. GATE lens: key identification is a standing S9 numerical set.

**Pinned witnesses you may print (all engine-verified in pins-db2.txt PIN 4):** the patron roster 5×4 with Ravi twice (name → 4 distinct of 5); pid and email the two candidate keys; the {pid, name} non-minimal superkey; the screening composite census (4 tuples, 2 halls, 2 hours, 4 distinct pairs); the referential-integrity census; the m9 dangling refusal.

**Quiz key (V-DB24): [3, 1, 2, 0, 4]**

**Figure plan:** body: (1) THE KEY LADDER — superkey → candidate → primary → alternate, priced on the patron roster (Ravi's duplicate killing the name column, the two candidate keys highlighted); (2) THE COMPOSITE GRID — the screening roster as a hall × hour grid with the 4 key pairs. SOLUTION figures: the foreign-key arrow panel (loan.mid → member.mid with the m9 refusal); the schema-diagram convention plate (underlines + arrows).

**Illustrations:** Illustration 1 climb the key ladder on the patron roster; Illustration 2 price the composite key on the screening grid. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db24KeyLadderSvg()`; part-b: `db24CompositeSvg()`; part-c: `db24ForeignKeySvg()`.

---
