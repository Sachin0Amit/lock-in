# SPEC seat # SPEC10.2 — 'The Craft Census' (part files part-os102-a/b/c.ts, blocks102a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-craft-census, number 10.2. Sources: cs-os-osc10e-ch5-6 (the book's own scheduling and memory ground — the engines repriced) + cs-os-osc10e-ch16-18 (the book ground).

**Arc (sections):**
1. Opening — the GATE asks four kinds of numbers: Gantt traces, banker's tables, fault arithmetic, fork counts. This seat is the whole book's engines repriced COLD on fresh cousin numbers — the craft census.
2. THE GANTT COUSIN (OUR OWN, the seat's first engine): workload W 10 / X 4 / Y 16 / Z 8, all arrive 0 — FCFS order W,X,Y,Z: waits [0, 10, 14, 30], turnarounds [10, 14, 30, 38], avg wait 13.5, avg turnaround 23; SJF order X,Z,W,Y: waits [0, 4, 12, 22], turnarounds [4, 12, 22, 38], avg wait 9.5, avg turnaround 19 — SJF saves 16 wait-seconds, the avg-wait gap 4.0.
3. THE BANKER'S COUSIN (OUR OWN, the seat's second engine): 3 processes, 2 resource types — Alloc P1 (0,1) P2 (2,0) P3 (3,3); Max P1 (7,5) P2 (3,2) P3 (4,4); Need P1 (7,4) P2 (1,2) P3 (1,1); Available (3,3): the safety walk P2 -> P3 -> P1 (after P2, (5,3); after P3, (8,6); after P1, (8,7) == the system total (3,3) + (5,4)) — SAFE; the unsafe cousin: Available (0,1) leaves NO first candidate — the stuck state.
4. THE EAT COUSIN (OUR OWN, the seat's third engine): TLB 20 ns, memory 100 ns, hit 80% — EAT = 0.8 x 120 + 0.2 x 220 = 140 ns; the fork-count cousin: 4 forks -> 16 processes, 15 children.
5. THE CENSUS AS METHOD: why these four types (the criteria panel, the four conditions, the translation walk, the process tree — each a named chapter engine); how to price each cold in ninety seconds; the classic distractors.
6. Close: the craft is the book compressed to arithmetic — 10.3 opens the door out of the machine room. GATE lens: the four numerical types ARE the GATE CSE S8 paper's OS section.

**Pinned witnesses you may print (all engine-verified in pins-os10.txt section B):** the Gantt cousin with all its numbers; the Banker's cousin with the safe walk and the stuck state; the 140-ns EAT; the 16-process fork count.

**Quiz key (V-OS102): [0, 3, 2, 1, 4]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE GANTT COUSIN — both traces side by side with the waits priced; (2) THE BANKER'S COUSIN — the table and the safety walk's three steps. SOLUTION figures (2-3): the EAT panel (hit vs miss paths); the fork tree (16 leaves); the stuck-state panel.

**Illustrations:** Illustration 1 price the Gantt cousin cold; Illustration 2 walk the Banker's cousin; Illustration 3 the fork tree. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os102GanttCousinSvg()`; part-b: `os102BankerCousinSvg()`; part-c: `os102EatPanelSvg()`, `os102ForkTreeSvg()`.

---
