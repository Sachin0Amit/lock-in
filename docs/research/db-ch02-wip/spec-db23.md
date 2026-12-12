# SPEC seat 23 — 'Relational Calculus: the Tuple and Domain Flavors' (part files part-db23-a/b/c.ts, blocks23a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-relational-calculus, number 2.3. Sources: cs-db-sks7e-ch2 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the procedural against the declarative (banked 2.5 ground): the algebra says HOW step by step; the calculus says WHAT the answer must satisfy. Two flavors, one mathematics.
2. THE TUPLE FLAVOR (the seat's engine): { t | t ∈ loan ∧ t_due = '03-02' } — the walk computed: 2 loans (Sahib m1, Vastra m3); the tuple variable ranges over whole tuples; the membership predicate; the attribute access t[due].
3. THE DOMAIN FLAVOR (the seat's second engine): { ⟨f⟩ | ∃m,g,d ( ⟨m,f,g,d⟩ ∈ loan ∧ d = '03-02' ) } — the same 2 films from the shared attribute; the ∃ quantifier binding attributes; the free-variable discipline (what is not bound is the answer).
4. THE EQUIVALENCE (the completeness census): every algebra expression has a calculus mirror and back — the σ/π/⋈ mirrors written out; the quantifier census (∈ and ∃ so far; the ∀ of the universal shown in the safety-honesty preview — 'every member with no loan' both ways).
5. Close — the Mathematics shelf owns the formal ground (Set Theory for the membership, First-Order Logic for the quantifiers — cross-referenced, never duplicated); the GATE S9 lens: calculus expression identification is the standing trap set; the SQL doorstep named (ch.3's where-clause IS a calculus predicate — named, not opened). GATE lens: the tuple-vs-domain identification and the safe/unsafe expression honesty.

**Pinned witnesses you may print (all engine-verified in pins-db2.txt PIN 3):** the tuple walk 2 loans due 03-02 (Sahib, Vastra); the domain walk naming the same 2 films; the equivalence census; the quantifier census.

**Quiz key (V-DB23): [3, 1, 0, 4, 2]**

**Figure plan:** body: (1) THE TWO FLAVORS — the same query written twice: the tuple form on the left, the domain form on the right, the shared result table under both; (2) THE MIRROR MAP — algebra expressions and their calculus mirrors side by side. SOLUTION figures: the quantifier ladder (∃ vs ∀ with the safety boundary); the free-variable panel (bound variables shaded, the answer free).

**Illustrations:** Illustration 1 walk the tuple query; Illustration 2 rewrite it in the domain flavor. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db23TupleSvg()`; part-b: `db23DomainSvg()`; part-c: `db23MirrorSvg()`.

---
