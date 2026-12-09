# SPEC seat # SPEC1.5 — 'The Engine Census' (part files part-db15-a/b/c.ts, blocks15a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-engine-census, number 1.5. Sources: cs-db-sks7e-ch1 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the abstract contract needs a machine; the components a real system owns.
2. THE ENGINE CENSUS (the seat's engine): the storage manager, the query processor, the transaction manager — 3 components.
3. THE SUB-CENSUSES (banked 1.6.1-1.6.3): the storage manager owns the file manager, the buffer manager, the authorization and integrity manager, the DDL interpreter (4); the query processor owns the DML compiler, the query interpreter, the query optimizer (3); the transaction manager owns concurrency control, recovery, the deadlock echo (the OS book's ch.4/5 cross-reference).
4. THE ARCHITECTURE CENSUS (banked 1.7): centralized, client/server two-tier, client/server three-tier (the web-tier arc).
5. Close: the engine census IS the book's table of contents in disguise (ch.5-9 own the components one by one). GATE lens: the component-to-function match is a repeat MCQ.

**Pinned witnesses (pins-db1.txt section E):** the 3-component engine census; the 4/3/3 sub-censuses; the 3-architecture census.

**Quiz key (V-DB15): [2, 1, 3, 4, 0]**

**Figure plan:** body: (1) THE ENGINE MAP — the three components over the disk with the sub-components listed; (2) THE ARCHITECTURE CENSUS — the three tiers. SOLUTION: the query-path walk.

**Illustrations:** Illustration 1 read the engine map; Illustration 2 the tiers. Word floor 7,300.

**Builder-name registry:** part-a: `db15EngineMapSvg()`; part-b: `db15ArchitectureSvg()`; part-c: `db15QueryPathSvg()`.

---
