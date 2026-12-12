# SPEC seat 22 — 'The Relational Algebra, Proved' (part files part-db22-a/b/c.ts, blocks22a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-relational-algebra-proved, number 2.2. Sources: cs-db-sks7e-ch2 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — a query language as mathematics: procedural, operation by operation, every result a relation again (the closure law — the algebra composes like arithmetic).
2. THE UNARY PAIR (the seat's first engine): σ the selection — σ_city='Pune'(member) → 2 tuples (Ana, Cara); σ_city='Delhi'(member) → 2 (Bala, Esha); predicates combine with ∧ ∨ ¬; π the projection — π_name(member) → 5 values; π_city(member) → 3 (Pune, Delhi, Nashik — the 5-to-3 collapse, the set-dedup witness); π_genre(loan) → 3 (classic, drama, thriller).
3. THE SET OPERATIONS: ∪ the union — the Pune mids ∪ the Delhi mids = 4 (m1, m2, m3, m5) with the ARITY discipline (union needs same-arity inputs); − the difference — members with no loan = Esha alone (the m5 witness).
4. × AND ⋈ (the seat's second engine): the cartesian product member × loan = 25 tuples (5 × 5, the pairing census); the natural join member ⋈ loan on mid = 5 tuples — Cara doubled (2 loans through the join, the duplication witness) and Esha dropped (0 rows, the drop-out witness — the join is the product SELECTED, not the product).
5. THE COMPOSITION + THE NAMING CENSUS: expressions composed (π over σ over a join — the algebra is CLOSED); ρ the rename and ← the assignment named honestly (the temporary-relation census). PROVED = every operation above computed on the film club, every count engine-checked. GATE lens: the algebra expression writing is a standing S9 set (σ/π/∪/−/×/⋈ on small relations).

**Pinned witnesses you may print (all engine-verified in pins-db2.txt PIN 2):** σ Pune 2 / Delhi 2; π name 5; π city 5→3; π genre 3; the union 4 with the arity law; the difference {m5}; × 25; ⋈ 5 with Cara 2 and Esha 0; the closure law; the ρ/← census.

**Quiz key (V-DB22): [2, 3, 4, 1, 0]**

**Figure plan:** body: (1) THE UNARY PAIR — σ and π walked on the member table with the 5-to-3 city collapse; (2) THE JOIN ENGINE — the cartesian 25-cell grid with the 5 matched cells highlighted (Cara's two, Esha's empty row). SOLUTION figures: the set-operation board (∪ and − with the arity gate); the composition pipe (π over σ over ⋈ as a three-stage pipe).

**Illustrations:** Illustration 1 walk σ and π; Illustration 2 walk the join against the product. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db22SigmaPiSvg()`; part-b: `db22SetOpsSvg()`; part-c: `db22JoinSvg()`.

---
