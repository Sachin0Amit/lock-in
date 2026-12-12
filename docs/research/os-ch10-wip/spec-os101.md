# SPEC seat # SPEC10.1 — 'The Manager on One Page' (part files part-os101-a/b/c.ts, blocks101a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-manager-on-one-page, number 10.1. Sources: cs-os-osc10e-ch20 (the banked extract osc-ch20-linux-ref.txt — the Linux case study) + cs-os-osc10e-ch16-18 (the book's own ch.9 ground, the ladder's guard station).

**Arc (sections):**
1. Opening — nine chapters built the manager piece by piece; this chapter assembles the whole machine on one page. THE ONE-PAGE LADDER (the seat's first engine): ten chapters, each named with its flagship mechanism — ch.1 the mode bit and the trap census, ch.2 fork/exec/wait and the PCB census, ch.3 the Gantt trace and the criteria panel, ch.4 Peterson/semaphores/monitors, ch.5 the four conditions and the Banker walk, ch.6 the page-table walk and the TLB arithmetic, ch.7 the inode reach ladder and the journal replay, ch.8 the single tree and the permissions arithmetic, ch.9 the access matrix and the hypervisor ladder.
2. THE ARC WALKED (the seat's second engine): ten stations — boot -> process -> schedule -> synchronize -> deadlock -> memory -> file -> practice -> guard -> synthesis; walk one command from keystroke to disk through every station (the book's own arc as a single narrative).
3. THE LINUX CASE STUDY (banked OSC ch.20): the history census — 1991, Linus Torvalds, a small self-contained kernel for the 80386 (the first true 32-bit Intel processor), the first release with NO networking; the design principles; the loadable kernel modules (ch.1's LKM census — the case study); the task_struct/PCB echo, the scheduler echo (CFS), the ext-family journaling echo.
4. THE SYNTHESIS HONESTY: every mechanism the book built IS Linux's actual machinery under different names; the census is the payoff.
5. Close: one page, one machine, one arc — the doorstep handed to 10.2 (the craft repriced cold). GATE lens: this lesson IS the syllabus's whole S8 line on a page.

**Pinned witnesses you may print (all engine-verified in pins-os10.txt section A):** the ten-chapter ladder with its mechanisms; the ten-station arc; the Linux history census (1991, the 80386, the no-networking first release); the LKM discipline; the echoes census.

**Quiz key (V-OS101): [0, 1, 4, 3, 2]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE ONE-PAGE LADDER — ten stations top to bottom with the flagship mechanism beside each; (2) THE ARC WALK — one command's journey through every station; (3) THE LINUX CASE STUDY — the book's mechanisms beside Linux's names. SOLUTION figures (2-3): the boot-to-guard ladder cousin; the echo panel.

**Illustrations:** Illustration 1 read the ladder aloud; Illustration 2 walk one command. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os101LadderSvg()`, `os101ArcWalkSvg()`; part-b: `os101LinuxCaseSvg()`; part-c: `os101EchoPanelSvg()`.

---
