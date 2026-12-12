# SPEC seat 72 — 'The Memory Model's Happens-Before' (part files part-jav72-a/b/c.ts, blocks72a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-happens-before, number 7.2. Sources: cs-jav-cj12e + cs-jav-jcip.

**Arc (sections):**
1. Opening — why did the broken counter break? Not bad luck: the machine is ALLOWED to do what it did. THE JMM VERDICT: the Java Memory Model is the CONTRACT that says which reads may see which writes — without it, the compiler and the CPU may reorder freely and the program has no promises.
2. THE REORDERING HONESTY: the compiler may reorder, the CPU may reorder, the caches may delay — the single-threaded illusion is preserved, the multi-threaded program sees through it. A single thread never notices; two desks do.
3. THE HAPPENS-BEFORE CENSUS, rule by rule: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns. The piggy-back rule: A before B before C chains — the rules are transitive.
4. THE DATA RACE DEFINED: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before — a data race; a correctly synchronised program has NONE. THE PUBLICATION WALK: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT by another thread (the default of a field observed before the constructor ran) — the JMM terms this an improperly published object.
5. THE TWO-DESK LEDGER + THE CLOSE: desk A completes the sign-up batch INSIDE the lock and releases; desk B acquires the same lock — the unlock-lock edge carries EVERYTHING desk A did before the release; the ledger reads complete, not half. The final-field guarantee: a properly constructed object with final fields is seen with its final fields set — even through a data race on the publication (the 7.3 ground laid here). The OS cross-reference: Operating Systems owns the scheduling theory; this chapter owns the Java memory contract. OCP lens: the rule recognition, the race identification are standing exams.

**Pinned witnesses (pins-jav7.txt PIN B):** the JMM verdict; the reordering census; the FIVE rules; the piggy-back transitivity; the data-race definition; the half-built improperly published object; the unlock-carries-all walk; the final-field guarantee; the OS cross-reference; the exam census.

**Quiz key (V-JAV72): [1, 3, 3, 0, 4]**

**Figure plan:** body: (1) THE CONTRACT — the JMM as the rulebook between the two desks and the machine (the compiler/CPU/cache reordering arrows beneath a single-threaded illusion); (2) THE FIVE RULES — the happens-before ladder: program order, unlock→lock, volatile write→read, start, join — each drawn as an ordered edge; (3) THE HALF-BUILT LEDGER — the publication walk: the improperly published object seen with an unset field beside the properly published one. SOLUTION figures: the piggy-back chain (A→B→C transitivity walk); the unlock-carries-all timeline (desk A's batch inside the lock, the release edge, desk B's acquire seeing everything).

**Illustrations:** Illustration 1 order five given edges and say which rule carries each; Illustration 2 identify the data races in a two-desk walk and remove each by a rule. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav72ContractSvg()`; part-b: `jav72RulesSvg()`; part-c: `jav72LedgerSvg()`.

---
