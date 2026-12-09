# SPEC seat # SPEC1.3 — 'The Three-Schema Architecture and Data Independence' (part files part-db13-a/b/c.ts, blocks13a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-three-schema-data-independence, number 1.3. Sources: cs-db-sks7e-ch1 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the book's central engineering idea: three descriptions of one database, insulated from each other.
2. THE LEVELS CENSUS (the seat's engine): external (the views), conceptual (the logical whole), internal (the physical files) — walked as a ladder.
3. THE TWO INDEPENDENCES (the seat's second engine): logical data independence = the CONCEPTUAL changes without breaking the EXTERNAL views; physical data independence = the INTERNAL changes without breaking the CONCEPTUAL.
4. THE DIRECTION CENSUS: physical independence is the everyday one (a new index, a reorganized file); logical the rarer one (a recombined relation) — the view layer absorbs it.
5. THE LANGUAGE CENSUS (banked 1.4): DDL (define), DML (manipulate) — the SQL preview named as ch.3's subject.
6. Close: independence is insulation — the map for every migration story the book tells. GATE lens: physical vs logical independence is a repeat MCQ.

**Pinned witnesses (pins-db1.txt section C):** the 3 levels; the 2 independences with their directions; the DDL/DML census.

**Quiz key (V-DB13): [2, 0, 3, 4, 1]**

**Figure plan:** body: (1) THE THREE-SCHEMA LADDER — the three levels with the two independence arrows between; (2) THE ABSORPTION PANEL — a storage change absorbed below, a schema change absorbed above. SOLUTION: the view-recombination walk.

**Illustrations:** Illustration 1 walk the ladder; Illustration 2 price the insulation. Word floor 7,300.

**Builder-name registry:** part-a: `db13SchemaLadderSvg()`; part-b: `db13IndependencesSvg()`; part-c: `db13LanguageCensusSvg()`.

---
