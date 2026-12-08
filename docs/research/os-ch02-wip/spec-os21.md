# SPEC seat 2.1 — 'The Process Concept and Its State Diagram' (part files part-os21-a/b/c.ts, blocks21a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-the-process-concept, number 2.1. Sources: cs-os-osc10e-ch3-4 (Silberschatz OSC 10e ch.3-4, the banked extract osc-ch3-ref.txt + osc-ch4-ref.txt) + cs-os-hlw3e-ch1-5-6 (How Linux Works 3e, the banked ch.1/5/6 extracts — the userspace view).

**Arc (sections):**
1. Opening — 1.1 called the OS a manager; this chapter names WHAT it manages: the process, the program in motion. The program-versus-process census: a program is a PASSIVE entity (an executable file on disk); a process is an ACTIVE entity (a program counter plus the resources it holds). The honest pair stated once, then used everywhere.
2. THE STATE CENSUS (the seat's spine): FIVE states — new, ready, running, waiting, terminated — each defined in one honest sentence (banked). The state diagram with its SIX named transitions: new→ready (admitted), ready→running (scheduler dispatch), running→ready (interrupt), running→terminated (exit), running→waiting (I/O or event wait), waiting→ready (I/O or event completion). The single-core law: only ONE process can be running on any processor core at any instant; many may be ready and waiting.
3. THE STATE DIAGRAM PRICED ON A TRACE (our own flagship): one honest trace — a process admitted, dispatched, preempted, dispatched again, waiting on a read, completing, running, exiting — walked event by event on the diagram; every transition named as it fires. A second trace where the process waits twice (the waiting state is not once-only).
4. THE PCB CENSUS (the repository): the process control block holds (1) process state, (2) process number (pid), (3) program counter, (4) CPU registers, (5) CPU-scheduling information, (6) memory-management information, (7) accounting information, (8) I/O status — 'the repository for all the data needed to start, or restart, a process'. The context-switch reading: the register save/restore the PCB enables (1.2's mode transitions return); the switch cost honesty.
5. THE LINUX GROUND: the PCB is the C structure task_struct; processes are identified by a unique integer pid; systemd the initial process at the tree's root (1.4's boot tour returns); the /proc window (each process a directory) named in one paragraph.
6. THE QUEUE PREVIEW (one section, honest boundary): the ready queue, the device queues, the job pool; the long-term and short-term scheduler pair NAMED — the discipline is ch.3's (this chapter only builds the vocabulary the queues hold).
7. Close: the process is the manager's unit of currency — every later chapter (scheduling ch.3, synchronization ch.4, memory ch.6, files ch.7) prices its subject in processes. Forward to 2.2 (how processes are BORN — the fork/exec discipline). GATE lens: the state-transition question (which transitions are legal, what fires each) is a repeat mark.

**Pinned witnesses you may print (all engine-verified in pins-os2.txt section A):** the five-state census; the six-transition census; the single-core law; the program/process pair; the eight-field PCB census; task_struct, pid, systemd; the queue preview.

**Quiz key (V-OS21): [4, 1, 0, 4, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE STATE DIAGRAM — the five states as circles with the six named transitions as labelled arrows (the seat's flagship; warm palette, the running state highlighted); (2) THE PCB PANEL — the eight fields as a stacked card with the register-save note. SOLUTION figures (2-3): the trace walk (one process's path through the diagram with the events numbered); the queue view (ready queue + one device queue, PCBs linked); the trace of the twice-waiting process.

**Illustrations:** Illustration 1 the trace walked transition by transition; Illustration 2 the PCB walked field by field; Illustration 3 the queues audited. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os21StateDiagramSvg()`, `os21PcbPanelSvg()`; part-b: `os21TraceWalkSvg()`, `os21QueueViewSvg()`; part-c: `os21ProcWindowSvg()`.
