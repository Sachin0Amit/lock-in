# SPEC seat 2.R — 'Unit 2 Completion Review' (part files part-dld2R-a/b/c.ts, blocks2Ra/b/c)

**Lesson meta:** id dld-unit-2-completion-review, number 2.R, title 'Unit 2 Completion Review', concepts: [the unit arc, cross-seat connections, review drills on the pinned witnesses, whole-unit self-test, the bridge to minimization], objectives: [recompute the flagship identities, forms and gate constructions cold, name the connection each seat feeds the next, pass a whole-unit self-test]. Prerequisites: ALL four ch.2 lesson ids (dld-boolean-algebra-axioms, dld-boolean-theorems-duality, dld-canonical-standard-forms, dld-gate-census-ic-families). Sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'].

**Arc (sections) — follow the ch.1 1.R precedent (cross-seat map + honest edges + inventory + self-test):**
1. The unit arc in one walk: axioms (2.1) → theorems/duality (2.2) → canonical/standard forms (2.3) → gates/IC families (2.4). What each seat CONTRIBUTES to the next: the postulates license the algebra; the theorems are the craft; the canonical forms are the vocabulary; the gates are the physics.
2. The Cross-Seat Map (the ch.1 1.R pattern — three chains):
   - The algebra chain: from P4(b) x + yz = (x+y)(x+z) through T5 De Morgan to the complement of F1 = x'yz' + x'y'z as (x+y'+z)(x+y+z') — one postulate, one theorem, one complement, all engine-pinned.
   - The forms chain: F = Σ(1,3,5) built as SOP x'y'z + x'yz + xy'z AND as POS Π(0,2,4,6,7); G = xy + x'z expanded to Σ(1,3,6,7); G' = (x'+y')(x+z'); the m_i = M_i' bridge gluing Σ and Π.
   - The physics chain: XOR column [0,1,1,0] as one of the 16 census functions; the 4-NAND construction; the parity law a⊕b⊕c; TTL H=3.5 V/ECL −0.8 V/CMOS VDD typicals feeding 1.1's margin discipline.
3. The Honest Edges: what unit 2 did NOT claim — no K-map yet (minimization is ch.3's map method; this unit simplified by hand only); no multi-level optimization; no timing (1.7's floor owns the analog side; gate delays ride ch.3+ circuits); the 16-census named implication and inhibition but the shelf uses only the 8 operators worth gates. Say exactly what was verified outright (every identity on every row by perfect induction) and what was named but not climbed.
4. The whole-unit skill inventory (numbered list of the 8-10 skills a reader should own cold: verify a postulate, take a dual, complement a function, simplify by consensus, read Σ/Π off a table, expand standard→canonical, construct NAND-universal networks, use XOR identities, read the IC typicals).
5. Whole-unit self-test via Illustrations that CHAIN the seats (the ch.1 1.R Illustration-4 pattern: one object run through several seats' machinery — e.g. the function G = xy + x'z: simplify-check by consensus (nothing to remove), expand to canonical Σ(1,3,6,7), complement via De Morgan (x'+y')(x+z'), implement as pure-NAND census 8, and price its two-level gate count; plus the review callout).

**Word floor: 7,300 words (engine floor 7,000).** The unit review still carries 2 body figures + 2 solution figures: body: (1) the unit mega-map (4 seats → what each contributes → arrows into ch.3), (2) the honest-floors panel (verified outright vs named-not-climbed, two columns). solution: the G-chains diagram (G through simplify → expand → complement → NAND-price as a flow); the Σ/Π bridge diagram for the self-test function.

**Quiz key (V-DLD2R): [0, 2, 1, 4, 3]** — correct option indexes exactly these. The review quiz must MIX the four seats (one item per seat roughly) and may reuse the pinned witnesses but with NEW item wording (no copying of earlier items).

**Illustrations:** Illustration 1-3 chain as described (one per seat at least in spirit), Illustration 4: the G mega-walk.
