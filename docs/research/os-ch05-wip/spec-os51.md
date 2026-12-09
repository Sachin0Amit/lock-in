# SPEC seat # SPEC5.1 — 'The Four Conditions, Derived' (part files part-os51-a/b/c.ts, blocks51a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-the-four-conditions-derived, number 5.1. Sources: cs-os-osc10e-ch8 (the banked extract osc-ch8-ref.txt — 8.1/8.2/8.3) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the userspace view of resource waits).

**Arc (sections):**
1. Opening — ch.4 named the disease in one sentence at a time (the two-lock cycle of 4.2, the reversed buffer and the all-left table of 4.4). This chapter takes the disease apart: first its ANATOMY, then its diagnostic picture, then the two families of cure, then the detection-and-recovery confession.
2. THE SYSTEM MODEL (banked 8.1): a resource is anything a process must acquire to proceed; the four resource operations (request, use, release); the census of resource kinds (sharable vs dedicated, preemptible vs non-preemptible — the two axes that decide the cure space). The deadlock definition: a set of processes, each holding a resource and waiting for a resource another member of the set holds.
3. THE WITNESS, WALKED (the seat's engine): OUR OWN two-process, two-resource witness — P1 holds R1 and waits for R2; P2 holds R2 and waits for R1; both block forever. Then the pthread echo (banked 8.2): two threads acquiring two mutex locks in opposite orders — the same circular wait wearing library clothes; the lock-ordering cure named as the total-order preview.
4. THE FOUR CONDITIONS, DERIVED (banked 8.3.1 — the seat's spine): mutual exclusion, hold and wait, no preemption, circular wait — each defined honestly in the banked wording, each derived from the witness, and each given its OWN counterfactual walk (the pins section A walks: shareable R1 dissolves mutual exclusion; the all-or-nothing atomic request dissolves hold-and-wait; preempting R2 dissolves no-preemption; the total resource order dissolves circular wait). The necessity logic: all four must hold simultaneously; break ANY one and the deadlock cannot form.
5. THE STARVATION DISTINCTION (banked 8.3.2): starvation is indefinite waiting WITHOUT a cycle; deadlock is a frozen SET (every member waits forever, no member can ever proceed); a deadlocked set starves, a starving process need not be deadlocked. The hungry-but-alive reader (ch.3's scheduling) meets the frozen-forever distinction here.
6. Close: the anatomy names the disease; the next seat draws it. Forward to 5.2 (the resource-allocation graph — the diagnostic picture). GATE lens: the four conditions and the necessity logic are repeat marks (asked as 'which condition is violated if…').

**Pinned witnesses you may print (all engine-verified in pins-os5.txt section A):** the deadlock witness walk; the four counterfactual walks; the four-conditions census; the starvation-vs-deadlock honesty; the pthread lock-ordering witness.

**Quiz key (V-OS51): [1, 0, 4, 3, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE WITNESS PANEL — the two-process, two-resource circular wait drawn as two process nodes holding one resource each, request arrows crossing to form the ring; (2) THE FOUR-CONDITION LEDGER — four panels each naming the condition, its derivation and its counterfactual escape. SOLUTION figures (2-3): the pthread opposite-order lock ladder (thread 1 A-then-B, thread 2 B-then-A, the crossing waits); the total-order staircase (resources in a column, every acquirer climbing upward — the closed chain impossible); the starvation-vs-deadlock comparison panel (a waiting queue against a frozen ring).

**Illustrations:** Illustration 1 the witness walked event by event; Illustration 2 the four counterfactuals audited; Illustration 3 the starvation distinction drawn. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os51WitnessRingSvg()`, `os51FourConditionsSvg()`; part-b: `os51LockLadderSvg()`, `os51OrderStaircaseSvg()`; part-c: `os51StarvationPanelSvg()`.

---
