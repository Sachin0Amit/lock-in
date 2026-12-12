# SPEC seat # SPEC1.1 — 'What an Algorithm Owes' (part files part-alg11-a/b/c.ts, blocks11a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-what-an-algorithm-owes, number 1.1. Sources: cs-alg-clrs3e-ch1-2 (the banked extract clrs-ch1-2-ref.txt — 1.1 + 1.2) + cs-alg-skiena3e-ch1 (the banked extract skiena-ch1-ref.txt).

**Arc (sections):**
1. Opening — the book opens here: a procedure is not yet an algorithm; this chapter prices what the word owes. The shelf hunt as the opening scene: 16 sorted titles, one wanted call number.
2. THE DEFINITION CENSUS (banked CLRS 1.1): the informal definition (well-defined computational procedure, input → output, a sequence of computational steps); problem versus instance versus correct (halts with the correct output on EVERY instance); the honest note — incorrect algorithms can be useful when the error rate is controlled (the primality preview). The five-property census (Knuth standing canon): finiteness, definiteness, input, output, effectiveness — each priced on the shelf hunt.
3. THE FIRST PRICED EXAMPLE (the seat's engine): the linear scan examines up to 16 titles; the halving scan needs at most 5 looks (16 → 8 → 4 → 2 → 1); on 8 titles the census reads 8 versus 4; the halving pattern named as ch.3's binary search, preview only.
4. ALGORITHMS AS A TECHNOLOGY (banked CLRS 1.2): computers are not infinitely fast, memory is not free — the two-laptops pricing (fast 10⁹ steps/s, slow 10⁸): at n = 10,000 the quadratic method costs 100,000,000 steps (0.1 s fast / 1.0 s slow) against the n-lg-n method's 130,000 steps (1.30 ms on the slow machine); at n = 1,000,000 the quadratic costs 1,000,000,000,000 steps (1,000 s — seventeen minutes — on the FAST machine) against 19,000,000 steps (190 ms slow) — the method beats the machine by four orders of magnitude.
5. THE RUNNING-PROBLEM HONESTY: sorting named the book's running problem (banked CLRS 1.1 — many programs use it as an intermediate step); OUR OWN arrays carry every example from here on; ch.4 owns the full census.
6. Close: what an algorithm owes is finite, definite, effective steps AND a defensible price — the price question opens ch.2. GATE/UGC-NET lens: the five-property census and the correctness definition are repeat marks with direct answers.

**Pinned witnesses you may print (all engine-verified in pins-alg1.txt section A):** the informal definition; the instance/correctness census; the five properties; the shelf hunt (16 vs 5; 8 vs 4); the two-laptops pricing (all figures as pinned); the technology argument.

**Quiz key (V-ALG11): [0, 2, 4, 0, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE DEFINITION CENSUS — the input → steps → output pipeline with the five properties as tollgates; (2) THE SHELF HUNT — the 16-title shelf drawn, the linear arrow walking all 16, the halving arrows cutting 16 → 8 → 4 → 2 → 1. SOLUTION figures (2-3): the two-laptops step-count race (the four n-values as pinned panels); the property-failure gallery (a non-finite loop, a vague step, an ineffective step — three small refusal panels).

**Illustrations:** Illustration 1 the shelf hunt priced; Illustration 2 the laptops raced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg11DefinitionCensusSvg()`, `alg11ShelfHuntSvg()`; part-b: `alg11MachineRaceSvg()`; part-c: `alg11PropertyGallerySvg()`.

---
