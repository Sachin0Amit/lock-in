# SPEC seat 12 — 'The Design Bets Priced' (part files part-jav12-a/b/c.ts, blocks12a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-design-bets-priced, number 1.2. Sources: cs-jav-cj12e + cs-jav-tij4e.

**Arc (sections):**
1. Opening — every language is a ledger of bets: what its designers believed about how programs break and who pays. Java 1995 priced its bets against C++ (the 1991 Oak origin at Sun, James Gosling; the rename and the 1995 SunWorld launch; the applet launcher that died, the platform that stayed — the historical honesty). The 1995 Sun white paper's 11 buzzwords as the design-goal census: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic — each named, most priced in this lesson or forwarded to their owning chapter.
2. THE REMOVAL LEDGER (the 'simple' bet): 6 removals priced against C++ — no pointer arithmetic (memory safety: a reference cannot be walked off an array), no operator overloading (the + on String the ONE sanctioned exception: "Kalsubai" + " trail" → "Kalsubai trail"), no unsigned types (the honest int: one signed world, unsigned arithmetic served by library methods), no goto (reserved in the grammar, never used; structured control flow is ch.2's ground), no header files (the class is the unit, the package the boundary), no manual memory management (malloc/free banished).
3. THE GC BET: C's manual malloc/free walk vs the collector — the leak ledger priced on the club (a ledger of 12 trip records with 3 abandoned needs NO free calls; the collector reclaims). What GC solves (leaks, dangling pointers, double frees) and what it charges (pauses, the collector's own overhead, unreachable-but-not-useless objects). The OS-book cross-reference (memory management owns the theory; the JVM exercises it).
4. THE SINGLE-INHERITANCE BET + THE INTERFACE INVENTION: the diamond of state priced (C++'s multiple-inheritance ambiguity vs Java's answer: one superclass, many interfaces — interfaces carry no state, so the diamond of STATE cannot form; contracts can multiply). The checked-exceptions bet priced BOTH ways (the compiler DEMANDS a recovery list; RuntimeException and Error are the unchecked escape — the debate walked, verdict at ch.5). The threads bet (concurrency built into the language and library — the club booking-counter race named as the ch.7 preview).
5. THE RELEASE LEDGER + Close: the six-month cadence since 2018 (March/September; Java 9 in 2017 was the module-system break); the LTS line 8, 11, 17, 21, 25 — every third release; Java 25 (September 2025) the current LTS as the club year 2026 runs. Every bet's two columns recited: problem solved / price charged (the honesty ledger: GC solves leaks, charges pauses; interfaces solve the diamond, charge indirection; checked exceptions solve forgotten recovery, charge ceremony). The bets' implementation begins: the first program next seat. AP/OCA lens: buzzword identification + the removal census are standing trivia ground; the priced bets are the find-the-bug spine of ch.3+.

**Pinned witnesses (pins-jav1.txt PIN B):** the 11 buzzwords (Horstmann order, Simple first, Architecture-Neutral sixth, Dynamic eleventh); the 6 removals; the 12-records-3-abandoned GC walk; one superclass many interfaces; "Kalsubai" + " trail" → "Kalsubai trail"; Oak 1991 / Java 1995 (4 years apart); cadence since 2018, six months; LTS 8/11/17/21/25 (every third release; 25 = Sept 2025 current LTS in Dec 2026); every bet two columns.

**Quiz key (V-JAV12): [3, 4, 1, 2, 0]**

**Figure plan:** body: (1) THE BETS LEDGER — a two-column ledger (problem solved | price charged) with the 6 removals and 3 additions as rows, the club's ledger style; (2) THE DIAMOND PRICED — the C++ diamond of state (two parents, one field, ambiguous) against Java's answer (one superclass + many stateless interfaces), two panels; (3) THE RELEASE TIMELINE — 1991 Oak, 1995 Java, 2017 Java 9, 2018 the cadence, the LTS stops 8/11/17/21/25 marked with 25 the current LTS in the club year 2026. SOLUTION figures: the GC leak ledger (12 records, 3 abandoned reclaimed, zero free calls); the buzzword census plate (the 11 words in the Horstmann order, the priced ones ticked).

**Illustrations:** Illustration 1 price the GC bet on the club ledger; Illustration 2 walk the diamond both ways. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav12LedgerSvg()`; part-b: `jav12DiamondSvg()`; part-c: `jav12TimelineSvg()`.

---

