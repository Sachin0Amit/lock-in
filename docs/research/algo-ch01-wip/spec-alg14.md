# SPEC seat # SPEC1.4 — 'Modeling: from Story to Structure' (part files part-alg14-a/b/c.ts, blocks14a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-modeling-story-to-structure, number 1.4. Sources: cs-alg-skiena3e-ch1 (the banked extract skiena-ch1-ref.txt — 1.1/1.2/1.5) + cs-alg-clrs3e-ch1-2 (the banked extract clrs-ch1-2-ref.txt — the problem/instance census).

**Arc (sections):**
1. Opening — Skiena's discipline (banked): the algorithm is the easy part; the MODELLING — turning a story into a structure the algorithms literature already knows — is the real craft. 1.3's four approaches are applied here to whole stories.
2. THE COMBINATORIAL-OBJECTS CENSUS (banked Skiena 1.5): the modeller's shelf — PERMUTATIONS (ordered arrangements; {1,4,3,2} and {4,3,2,1} distinct), SUBSETS (order-free selections), TREES (hierarchies), GRAPHS (pairwise relations), POINTS (positions), POLYGONS (regions), STRINGS (text), SETS (unordered distinct members); the recursive view — basis cases: the empty set for permutations/subsets of nothing, a single vertex for tree/graph, a triangle for polygon, the empty string.
3. THE FILM-FESTIVAL STORY (OUR OWN, engine-computed): 8 films — Ashfall (1,4), Blue Umbrella (3,5), Crimson Tide (0,2), Dune Sea (5,7), Echo Park (4,6), Frost Line (6,9), Granite Peak (2,8), High Tide (8,10) — modelled as INTERVALS on a line; the earliest-end-first rule picks Crimson Tide, Blue Umbrella, Dune Sea, High Tide (4 of 8) while the plausible longest-film-first trap picks only Granite Peak and High Tide (2 of 8 — the 6-hour epic eats the afternoon); ch.8 owns the exchange-argument proof, previewed only.
4. THE EXAM-CLASH STORY (OUR OWN, engine-computed): 5 students (Ada, Ben, Chen, Devi, Eshwar) each enrolled in 2 of Biology, Chemistry, Maths, Physics — modelled as a GRAPH: 5 edges (Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics); Biology carries the largest adjacency; the engine finds TWO triangles (Biology-Chemistry-Maths, Biology-Chemistry-Physics) — the clash graph is NOT 2-colourable, three exam slots forced.
5. THE COURIER STORY (OUR OWN, banked at 1.2's counterexample): the 6-stop grid map models as a PERMUTATION question — 120 orderings from the fixed depot, brute-forceable at 6 stops, hopeless at 50 (254,251,200 orderings already); the travelling-salesman problem named; the modelling seat prices the OBJECT before any algorithm is chosen.
6. Close: story → structure is the whole move — the rest of the book is the structure → algorithm walk. GATE/UGC-NET lens: recognising the combinatorial object behind a story is a repeat mark.

**Pinned witnesses you may print (all engine-verified in pins-alg1.txt section D):** the objects census; the film census (the four picks and the two-film trap, both rule orders as pinned); the clash census (5 edges, the adjacency, the two triangles, three slots); the courier census (120 orderings; 254,251,200 at 50 stops).

**Quiz key (V-ALG14): [3, 4, 0, 2, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FILM TIMELINE — the eight films as labelled bars on the 0-10 hour line, the four picks marked; (2) THE CLASH GRAPH — four subject vertices, the five edges, the two triangles highlighted. SOLUTION figures (2-3): the objects shelf (eight labelled silhouettes); the trap walk (the longest-film-first rule taking Granite Peak then refusing six films); the ordering explosion (120 vs 254,251,200 as a growth strip).

**Illustrations:** Illustration 1 the festival picked; Illustration 2 the clash graph coloured; Illustration 3 the courier priced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg14ObjectsShelfSvg()`; part-b: `alg14TimelineStripSvg()`, `alg14ClashGraphSvg()`; part-c: `alg14OrderingExplosionSvg()`.

---
