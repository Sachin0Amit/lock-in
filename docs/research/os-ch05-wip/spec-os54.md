# SPEC seat # SPEC5.4 — 'Detection and Recovery' (part files part-os54-a/b/c.ts, blocks54a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-detection-and-recovery, number 5.4. Sources: cs-os-osc10e-ch8 (the banked extract — 8.7/8.8) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — prevention is expensive, avoidance needs the maximum-claim fiction; the third road is the confession: LET the system deadlock, then DETECT it and RECOVER. The ostrich of 8.4 becomes an engineering position with tools.
2. DETECTION, SINGLE-INSTANCE (the seat's first engine): the wait-for graph + the depth-first cycle walk — OUR OWN census: P1 waits for P2, P2 for P3, P3 for P1, P4 waits for nobody — the walk finds the 3-cycle P1→P2→P3→P1; the deadlocked set {P1, P2, P3}; P4 is merely hungry. The verdict table: every process ON a cycle is dead; every process NOT on a cycle is at worst starving.
3. DETECTION, MULTIPLE INSTANCES (banked 8.7.2 — the matrix walk): Work and Finish; scan for an unfinished process whose request row fits Work; add its allocation to Work; repeat until nothing fits. OUR OWN two states: (i) the healthy walk — Work starts (0,0,0), P0 releases first (request row zero), then P2, P3, P4, P1 — Work grows to (4,4,3), every Finish true, NO deadlock; (ii) the deadlock case — raise P2's request to (0,1,1) and the walk stops after P0 (Work (1,0,0)): Finish false for P1, P2, P3, P4 — the deadlocked set, printed honestly.
4. THE CONFERENCE HONESTY (banked): the detection algorithm is the Banker's safety walk wearing different numbers — the safety walk asks 'can everyone finish?' (declared maxima), the detection walk asks 'can anyone proceed?' (current requests); name the twin shapes.
5. RECOVERY (banked 8.8): (a) process termination — abort all deadlocked processes (expensive, honest) or abort one at a time until the cycle breaks (each abort forces a re-run of detection — the honest cost); (b) resource preemption — select a VICTIM by cost (process priority, work done, preemption count), ROLL it back to a safe state (total rollback = restart; partial rollback is hard — the checkpoint honesty), and guard against the victim STARVING (a process always picked as victim can starve forever — the wait-count rule). The three preemption questions (select victim, rollback, starvation) named.
6. THE HONEST CLOSE: prevention/avoidance/detection are a cost ladder; real systems pick by resource class (the CPU is preemptible — scheduling handles it; memory is paginated — ch.6's virtual memory is the rollback machinery; files and printers are neither — the total order and the spooler are the cures). Forward to ch.6 'Memory Management' — the biggest preemptible resource of all. GATE lens: the detection walk's Finish/Work arithmetic and the recovery census are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os5.txt section D):** the 3-cycle census with hungry P4; the healthy detection walk to (4,4,3); the deadlock case (P2's request (0,1,1), deadlocked {P1,P2,P3,P4}, Work stuck (1,0,0)); the recovery census; the rollback honesty.

**Quiz key (V-OS54): [3, 2, 4, 1, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE WAIT-FOR RING — the 3-cycle with hungry P4 drawn as the outsider whose queue never ends but never freezes; (2) THE DETECTION WALK PANEL — the two states side by side: the healthy run (Work growing to (4,4,3)) against the stuck run (Work (1,0,0), four Finish flags false). SOLUTION figures (2-3): the victim-selection ledger (three candidate victims priced by the cost function, one chosen, the ring broken); the cost-ladder diagram (prevention / avoidance / detection-recovery priced against each other); the Finish-flags grid walked (the five flags flipping in the healthy case, stuck after P0 in the deadlock case).

**Illustrations:** Illustration 1 the wait-for ring walked; Illustration 2 the matrix detection walk worked on both states; Illustration 3 a victim selected and the ring broken. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os54WaitForRingSvg()`, `os54DetectionPairSvg()`; part-b: `os54VictimLedgerSvg()`, `os54CostLadderSvg()`; part-c: `os54FinishGridSvg()`.

---
