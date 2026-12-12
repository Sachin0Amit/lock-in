# SPEC seat # SPEC1.3 — 'Computational Thinking: Decompose, Pattern, Abstract' (part files part-alg13-a/b/c.ts, blocks13a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-computational-thinking, number 1.3. Sources: cs-alg-clrs3e-ch1-2 (the banked extract clrs-ch1-2-ref.txt — the problem/instance framing) + cs-alg-skiena3e-ch1 (the banked extract skiena-ch1-ref.txt — the modelling mindset 1.3/1.5).

**Arc (sections):**
1. Opening — before any algorithm is designed, the problem must be MADE computable: this seat owns the syllabus-named discipline (Cambridge 9618 + IB DP CS) that every exam line asks first.
2. THE FOUR APPROACHES (the seat's spine): DECOMPOSITION (break the problem into smaller subproblems), PATTERN RECOGNITION (spot similarities among subproblems and with solved problems), ABSTRACTION (strip detail to keep only what matters), ALGORITHM DESIGN (the ordered steps) — the fourth is the destination of the first three, carried by 1.5's expression layer.
3. THE DECOMPOSITION WITNESS (OUR OWN): 'name the class topper among 40 students, each scored in 5 subjects' decomposes into FOUR subproblems — (1) read one student's five marks, (2) total them, (3) keep a running best, (4) compare and update; subproblems (1)-(3) repeat per student — the repetition IS the pattern.
4. THE ABSTRACTION WITNESS (OUR OWN, engine-computed): the roster Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90], Sara [84, 88, 92, 86, 89] abstracts to (name, total) pairs — totals Meera 438, Arjun 433, Sara 439 — topper Sara at 439/500; what is thrown away (subject names, roll numbers, seating) is as important as what is kept.
5. THE PATTERN CENSUS (the chapter's three recurring shapes): the halving pattern (1.1's shelf hunt), the running-best pattern (the topper hunt), the insert-into-sorted-run pattern (1.2's sort walk) — recognising which shape a story wears is 1.4's modelling craft; the bridge drawn explicitly.
6. Close: computational thinking is the discipline of seeing problems the machine's way; 1.4 applies it to stories, 1.5 writes the result down. GATE/9618/IB lens: the four approaches are repeat marks with direct answers; the topper roster is exam-style.

**Pinned witnesses you may print (all engine-verified in pins-alg1.txt section C):** the four-approach census; the topper decomposition (four subproblems); the roster abstraction (438/433/439, Sara 439/500); the three-pattern census.

**Quiz key (V-ALG13): [2, 3, 0, 1, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FOUR APPROACHES — a four-panel pipeline (the problem block shrinking stage by stage to the designed steps); (2) THE DECOMPOSITION GRID — the topper problem split into its four subproblems with the repetition band marked. SOLUTION figures (2-3): the abstraction funnel (the roster with five columns collapsing to name + total); the three-pattern gallery (three small recognisable silhouettes: the halving arrows, the running-best bar, the sorted run).

**Illustrations:** Illustration 1 the topper decomposed; Illustration 2 the roster abstracted. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg13FourApproachesSvg()`; part-b: `alg13DecomposeGridSvg()`, `alg13AbstractionFunnelSvg()`; part-c: `alg13PatternGallerySvg()`.

---
