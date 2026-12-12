# SPEC seat # SPEC8.4 — 'The Windows Pole: Registry, NTFS, Terminal Services' (part files part-os84-a/b/c.ts, blocks84a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-windows-pole, number 8.4. Sources: cs-os-osc10e-ch21 (the banked extract osc-ch21-windows-ref.txt) + cs-os-hlw3e-ch1-5-6 (the two-pole comparison).

**Arc (sections):**
1. Opening — the other pole the syllabi name: Windows 10 priced as the same manager discipline in a different dress. Not a tour — a comparison ledger.
2. THE DESIGN PRINCIPLES (banked 21.2): the layers — HAL, kernel, executive (the object manager, process manager, VM manager, I/O manager, security reference monitor), the environment subsystems; the hybrid honesty (microkernel-inspired layering, monolithic delivery).
3. THE REGISTRY (banked): the centralised configuration store — the tree with the five roots (HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG), keys and values; AGAINST the Unix answer of scattered text files in /etc (8.1's single tree, priced as a design choice).
4. NTFS (banked 21.4 + the 7.4 bridge): a journaling filesystem — the Master File Table as the inode census's cousin, one row per file with the small-file win (the record holds the data directly when it fits); the metadata journaling and recoverability bridge back to 7.4's durability ledger.
5. TERMINAL SERVICES (banked 21.6): the session-based architecture, fast user switching, the remote-desktop line — against the Unix multi-seat honesty.
6. THE TWO-POLE LEDGER (the close): Unix — everything is a file, the single tree, text configuration, small tools piped; Windows — the object namespace, the registry, the graphical subsystem, the API surface. TWO disciplined answers to the same manager problems.
7. Close: both poles walked, the book's practice ground complete; ch.9 takes the protection/security question. GATE lens: the registry roots and the NTFS/MFT facts are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os8.txt section D):** the design-principles census; the registry census (the five roots); the NTFS census; the terminal-services census; the two-pole ledger.

**Quiz key (V-OS84): [4, 1, 2, 0, 3]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE WINDOWS LAYERS — HAL/kernel/executive/subsystems as a stack with the honest hybrid note; (2) THE REGISTRY TREE — the five HKEY roots against the /etc file tree (the two-pole contrast drawn side by side). SOLUTION figures (2-3): the MFT row (one record, the small-file win); the two-pole ledger table; the NTFS-journal bridge back to 7.4.

**Illustrations:** Illustration 1 the layers priced; Illustration 2 the registry walked; Illustration 3 the two-pole ledger drawn. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os84WindowsLayersSvg()`, `os84RegistryTreeSvg()`; part-b: `os84MftRowSvg()`, `os84TwoPoleLedgerSvg()`; part-c: `os84JournalBridgeSvg()`.

---
