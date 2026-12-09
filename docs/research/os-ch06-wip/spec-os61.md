# SPEC seat # SPEC6.1 — 'Contiguous Allocation and Its Disease' (part files part-os61-a/b/c.ts, blocks61a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-contiguous-allocation-disease, number 6.1. Sources: cs-os-osc10e-ch9-10 (the banked extract osc-ch9-10-ref.txt — 9.1/9.2) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the userspace view of addresses).

**Arc (sections):**
1. Opening — ch.5 priced dedicated resources; memory is the biggest resource of all and the one the OS slices most finely. This lesson owns the FIRST allocation discipline (contiguous blocks) and its named disease (fragmentation).
2. THE TWO ADDRESSES (banked 9.1): logical vs physical addresses; the MMU as the run-time mapper; the simplest MMU — the base/relocation register plus the limit register. OUR OWN relocation walk pinned: base 4,096, limit 1,024 — logical 730 → physical 4,826; logical 500 → 4,596; logical 1,024 and 1,500 TRAP (>= the limit).
3. CONTIGUOUS ALLOCATION (banked 9.2): the whole program in one block; variable partitions; the three fit policies — OUR OWN hole census (free holes at offsets 100 (50 KB), 180 (80 KB), 270 (60 KB)): the 40-KB request takes the hole at 100 under both first-fit and best-fit; the 55-KB request SEPARATES the policies — first-fit takes 180, best-fit takes 270 (60 the smallest fitting, 5 left), worst-fit takes 180 (80 the largest, 25 left).
4. THE DISEASE (banked 9.2): EXTERNAL fragmentation — the three free holes sum to 190 KB yet a 100-KB request cannot be placed (no single hole fits; all three policies refuse) — the memory is there, the contiguity is not; INTERNAL fragmentation (the allocated-but-unused inside fixed partitions); the 50-percent rule (first-fit empirically leaves about half the holes unusably small — named, not derived).
5. THE CURE AT THIS LEVEL (banked 9.2): compaction — slide the used blocks together; possible ONLY because the MMU adds the base at run time (a moved process just gets a new base register); the honest cost (every block copied; the CPU spent on shuffling).
6. Close: the contiguous discipline dies of its own arithmetic — the cure that survives is to stop demanding contiguity at all. Forward to 6.2 (paging — the frame-sized pieces). GATE lens: the base/limit translation and the fit-policy picks are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os6.txt section A):** the two-addresses census; the relocation walk (4,826 / 4,596 / the traps); the three fit policies on the 55-KB request; the external-fragmentation witness (190 KB free, 100 KB refused); the fragmentation census; the compaction honesty.

**Quiz key (V-OS61): [0, 1, 3, 2, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE RELOCATION PANEL — the base+limit MMU walk with the three logical addresses (two mapped, two trapped); (2) THE HOLE LEDGER — the memory map with the three free holes, the 55-KB request placed three ways (first/best/worst). SOLUTION figures (2-3): the external-fragmentation witness (190 KB free, the 100-KB request refused by all policies); the compaction before/after panel; the internal-vs-external comparison.

**Illustrations:** Illustration 1 the relocation walk computed; Illustration 2 the fit policies walked; Illustration 3 the fragmentation witness audited. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os61RelocationPanelSvg()`, `os61HoleLedgerSvg()`; part-b: `os61FragmentationWitnessSvg()`, `os61CompactionPanelSvg()`; part-c: `os61ComparisonSvg()`.

---
