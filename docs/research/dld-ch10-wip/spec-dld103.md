# SPEC seat 10.3 — 'The Doorstep: Register-Level Machines' (part files part-dld103-a/b/c.ts, blocks103a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-the-doorstep-register-level-machines, number 10.3. Sources: cs-dld-mano-ch5 (the banked ch.5 extract — the MSI blocks the machine is wired from) + cs-dld-proglogic-census (the modern-flow doorstep of the same machine).

**Arc (sections):**
1. Opening — the book built you every part; this lesson assembles ONE machine and stands at the door. The register-level machine: the honest claim — everything a processor does, you can now READ at the register-transfer level of 7.4.
2. THE REGISTER CENSUS: PC, IR, MAR, MDR, ACC — five registers plus the ALU and the control unit; each named with its ch.7 job; a small teaching machine drawn whole.
3. THE FETCH CYCLE (the four transfers): MAR ← PC; MDR ← M[MAR]; IR ← MDR; PC ← PC + 1 — walked transfer by transfer.
4. THE EXECUTE EXAMPLE — ADD FROM MEMORY: fetch 4 transfers + operand read 2 + the add 1 = SEVEN register transfers; the ALU is 4.2's adder; the timing priced.
5. THE CONTROL UNIT — a STATE MACHINE (6.2 at machine scale): the sequencing FSM, its state diagram, the encoding-width census, the hardwired-versus-microcoded trade named.
6. THE MACHINE ON THE FLOW (the modern doorstep): the same machine in an HDL, mapped to fabric, closed by 9.3's flow; the soft-processor paragraph.
7. THE DOORSTEP CENSUS (the close): COA builds the processor; ToC asks what machines can never do; the C book compiles to these transfers; the OS book runs ON this machine; the GATE lens; the book's last paragraph — the honest summary of the whole arc.

**Pinned witnesses you may print (all engine-verified in pins-dld10.txt section C):** the register census; the fetch cycle's four transfers; the seven-transfer add census; the 7-state → 3-encoding-bit census; the doorstep census.

**Quiz key (V-DLD103): [3, 1, 2, 4, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE DOORSTEP MACHINE — the whole teaching machine drawn; (2) THE FETCH WALK. SOLUTION figures (2-3): the seven-transfer panel; the control state diagram; the machine-on-fabric panel.

**Illustrations:** Illustration 1 the fetch cycle walked on the machine; Illustration 2 the add instruction's seven transfers timed; Illustration 3 the control state machine built. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `dld103DoorstepMachineSvg()`, `dld103FetchWalkSvg()`; part-b: `dld103SevenTransferSvg()`, `dld103ControlStatesSvg()`; part-c: `dld103FabricPanelSvg()`.
