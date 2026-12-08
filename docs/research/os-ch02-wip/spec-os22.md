# SPEC seat 2.2 — 'Fork and Exec: Creation the Unix Way' (part files part-os22-a/b/c.ts, blocks22a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-fork-exec-creation, number 2.2. Sources: cs-os-osc10e-ch3-4 (the banked extract osc-ch3-ref.txt — 3.3's fork/exec/wait discipline) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the Linux userspace view of process creation).

**Arc (sections):**
1. Opening — processes must come from somewhere: the creation census. The parent/child vocabulary; the process TREE (each child may in turn create processes); systemd at the root (1.4's boot tour ends here — the root of everything userspace).
2. THE FORK CENSUS (the seat's engine): a new process is created by the fork() system call (1.2's syscall doorway). The child gets a COPY of the parent's address space; BOTH continue at the instruction after fork(); the ONLY difference — the return code: 0 in the child, the child's pid (a positive integer) in the parent, −1 on error. The honest note: the parent and child then run CONCURRENTLY, in any interleaving.
3. THE EXEC CENSUS: after a fork, one of the two typically uses exec() — execlp("/bin/ls", "ls", NULL) overlays the process's address space with the new program; exec() does NOT return control unless an error occurs. The child inherits privileges, scheduling attributes and open files. The alternative honestly stated: the child may keep running the parent's code (two concurrent copies, each with its own copy of any data).
4. THE WAIT/EXIT PAIRING: the parent issues wait() — moved off the ready queue until the child terminates; the child signals exit(); the parent resumes from the wait call. The zombie/orphan honesty (named in one paragraph, the Linux reaping discipline cross-referenced to HLW's view); the Windows contrast: CreateProcess() loads a specified program — no address-space inheritance.
5. THE FOLD: FORK + EXEC + WAIT AS ONE PROGRAM (the flagship walk): the banked /bin/ls shape — fork, the child execs ls, the parent waits, the listing prints, the child exits, the parent resumes — walked as an algorithm block AND a timeline figure; every syscall named at 1.2's doorway (user mode → kernel → back).
6. THE FORK-COUNT ARITHMETIC (our own, the exam's numerical register): n plain forks from one parent create 2ⁿ processes in all (the parent plus 2ⁿ − 1 children): 3 forks → 8 processes; 4 forks → 16 processes, 15 of them children; WITH a wait() between every two forks the census collapses to n + 1 (the parent waits, the chain never doubles). The binary-tree picture (each fork doubles the population); the counting method taught honestly (count the edges, not the nodes).
7. Close: creation Unix-style is COPY THEN REPLACE — the honest two-step against Windows' single-step load. Forward to 2.3 (what if the copy step is skipped and the two just SHARE — the thread). GATE lens: the fork-count question and the return-code question are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os2.txt section B):** the fork census (copy, both continue, 0/child-pid/−1); the /bin/ls flagship; the inheritance census; the wait/exit pairing; CreateProcess's contrast; the fork-count arithmetic (2ⁿ, 2ⁿ − 1, 3→8, 4→16/15, the wait-collapsing n+1); the tree census.

**Quiz key (V-OS22): [0, 3, 4, 2, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FORK MOMENT — the parent's timeline splitting into the child's (the copy of the address space drawn as the fork seam, the return codes 0 and pid labelled on each lane); (2) THE FOLD TIMELINE — fork → exec → wait → exit → resume as a two-lane timeline with the kernel-doorway markers. SOLUTION figures (2-3): the fork tree of 4 forks (16 processes, the parent at the root); the wait-collapsed chain (5 processes for 4 waited forks); the /bin/ls walk panel.

**Illustrations:** Illustration 1 the /bin/ls fold walked syscall by syscall; Illustration 2 the 4-fork tree counted two ways (nodes and edges); Illustration 3 the wait-collapsing shown on the same tree. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os22ForkMomentSvg()`, `os22FoldTimelineSvg()`; part-b: `os22ForkTreeSvg()`, `os22WaitChainSvg()`; part-c: `os22LsWalkSvg()`.
