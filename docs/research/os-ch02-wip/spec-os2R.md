# SPEC seat 2.R — 'Unit 2 Completion Review' (part files part-os2R-a/b/c.ts, blocks2Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-unit-2-completion-review, number 2.R. Sources: cs-os-osc10e-ch3-4 + cs-os-hlw3e-ch1-5-6 (the unit's two ground keys, both logged in SOURCE_LOG.md).

**Arc (sections):**
1. The unit census — four seats, four engine-verified flagships: 2.1 the process concept (five states, six transitions, the eight-field PCB); 2.2 fork and exec (the 0/child-pid/−1 census, the /bin/ls fold, the 2ⁿ fork arithmetic with the wait-collapse); 2.3 threads (the own/share census, the four benefits, the concurrency/parallelism distinction); 2.4 libraries and IPC (the three libraries, the three models, the implicit census, the 4-slot ring).
2. The concept map — one honest edge chain: 1.2's system-call doorway → fork()/exec() (2.2) → the process tree (2.1's PCB as each node) → the copy price motivating the thread (2.3's sharing) → the libraries that herd threads (2.4) → the shared buffer that ch.4 must guard. Name the bridge each edge carries.
3. The three bloodlines: (i) the ABSTRACTION line — program → process → thread (each step a finer unit of execution); (ii) the ECONOMICS line — copy-then-replace (fork+exec) versus share-outright (threads) versus reuse (thread pools); (iii) the DANGER line — concurrency (interleaving on one core) → parallelism (real simultaneity) → the shared-data race (named twice, owned by ch.4).
4. The honest trades recap: fork's simplicity versus its copy price; one-to-one's parallelism versus its kernel-thread cost; shared memory's speed versus its unsynchronised danger; message passing's safety walls versus its copies.
5. The self-test ladder: a 10-question self-test spanning L1 recall (the five states, the fork return codes), L2 combine (count processes in a mixed fork/wait program; walk a state trace with two waits), L3 synthesize (plan a browser's threads and say what each owns and shares). Answers worked, keys honest — the reader grades themselves.
6. The spaced-repetition schedule: forgettables (the library names, the model census, the IEEE numbers) versus keepers (the own/share census, the state diagram, the fork arithmetic) — a one-week drill plan against the unit's censuses.
7. The doorstep: ch.3 takes the ready queue and disciplines it (CPU scheduling); ch.4 guards the shared buffer (synchronization); the GATE exam's process/thread numericals are this unit's register.

**Pinned witnesses you may print (all engine-verified in pins-os2.txt):** the four flagships' numbers (5 states/6 transitions/8 PCB fields; 2ⁿ arithmetic; the own/share census; the three libraries/models; the summation 15/36/55/5,050; the 4-slot ring).

**Quiz key (V-OS2R): [4, 2, 1, 0, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE UNIT MAP — the four seats as islands with the bridges named; (2) THE TRADES LEDGER — the four honest trades as a two-column panel. SOLUTION figures (1-2): the self-test grading panel; the week drill calendar.

**Illustrations:** Illustration 1 the self-test worked (three questions solved end to end); Illustration 2 the bloodlines walked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os2RUnitMapSvg()`, `os2RTradesLedgerSvg()`; part-b: `os2RSelfTestSvg()`; part-c: `os2RWeekPlanSvg()`.
