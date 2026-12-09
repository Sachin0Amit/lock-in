# SPEC seat # SPEC8.3 — 'Signals and the Local IPC Census' (part files part-os83-a/b/c.ts, blocks83a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-signals-local-ipc-census, number 8.3. Sources: cs-os-hlw3e-ch8 (the banked extract hlw-ch8-processes-ref.txt) + cs-os-hlw3e-ch1-5-6 (the ch.2 pipeline material).

**Arc (sections):**
1. Opening — ch.2 named fork/exec and the IPC families in kernel terms; this seat walks them by hand: the shell's | and Ctrl-C are the userland faces of the same machinery.
2. THE SIGNAL CENSUS (the seat's engine): 2 SIGINT the Ctrl-C interrupt (catchable), 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), 18/19 SIGCONT/SIGSTOP the resume/stop pair (Ctrl-Z the catchable SIGTSTP cousin); the numbers printed and pinned.
3. THE DISPOSITION CENSUS: default action (terminate, core dump, stop, continue, ignore), catch (a handler runs — the cleanup chance), block (delayed while the mask holds), ignore — with the two exceptions SIGKILL and SIGSTOP that take none of it.
4. THE KILL WALK (OUR OWN narration): kill -15 4321 asks the kernel to deliver SIGTERM to 4321 — no handler: terminate; handler: the cleanup runs; kill -9 4321 skips all of it — no handler consulted (the kernel removes the process).
5. THE LOCAL IPC CENSUS: the pipe (the anonymous one-way byte stream in a kernel buffer, created before fork, wired by |; ~64-KB capacity; reads block when empty, writes block when full), the FIFO (a pipe with a filename — unrelated processes open it by path), the unix domain socket (bidirectional, the local family of the socket API, filesystem paths as addresses); ch.2's thread-IPC ground returns as userland craft.
6. THE PIPELINE TRACE (OUR OWN, engine-priced): cat data.txt | grep -c word — the shell creates the pipe, forks both children, wires cat's stdout to the write end and grep's stdin to the read end; a 4,096-byte file flows in 1 pipe write; grep counts 7 matches, prints 7, exits 0; the pipeline's exit status is the LAST command's (the shell honesty).
7. Close: the process view (ps/top from the extract) ties the seat to ch.2's process concept; 8.4 flips the pole to Windows. GATE lens: the signal numbers and dispositions are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os8.txt section C):** the signal census (2/9/15/18/19 with the honest one-liners); the disposition census; the kill walk; the IPC census; the pipeline trace (4,096 bytes, 1 write, 7 matches).

**Quiz key (V-OS83): [1, 0, 2, 4, 3]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE SIGNAL LEDGER — five signals as cards with their numbers, catchability and defaults; (2) THE PIPE — the kernel buffer between two processes with the block conditions drawn. SOLUTION figures (2-3): the disposition table (default/catch/block/ignore × the two exceptions); the FIFO-vs-pipe comparison; the pipeline trace (cat → pipe → grep with the byte count).

**Illustrations:** Illustration 1 the signal census read; Illustration 2 the kill walk narrated; Illustration 3 the pipeline traced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os83SignalLedgerSvg()`, `os83PipeSvg()`; part-b: `os83DispositionTableSvg()`, `os83FifoCompareSvg()`; part-c: `os83PipelineTraceSvg()`.

---
