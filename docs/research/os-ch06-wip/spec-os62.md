# SPEC seat # SPEC6.2 — 'Paging: the Translation Walked' (part files part-os62-a/b/c.ts, blocks62a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-paging-translation-walked, number 6.2. Sources: cs-os-osc10e-ch9-10 (the banked extract — 9.3/9.4/9.5) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the x86 page-table walks).

**Arc (sections):**
1. Opening — 6.1's disease dies only when contiguity dies; paging is the move: cut the address space into fixed-size PAGES and physical memory into same-size FRAMES; any page may land in any frame — the scattered placement kills external fragmentation by construction.
2. THE PAGE TABLE + THE WALK (banked 9.3): the page number + offset split; the frame-number re-glue — the OFFSET NEVER CHANGES. OUR OWN walk (16 pages of 1,024 bytes, OUR OWN frame map): logical 5,243 splits as page 5, offset 123; page 5 → frame 2; physical = 2 × 1,024 + 123 = 2,171. Second walk: logical 9,828 → page 9, offset 900; frame 4; physical 4,996.
3. THE TABLE-SIZE PROBLEM (banked 9.3): a 32-bit space with 4-KB pages needs 1,048,576 entries (1 M); at 4 bytes per PTE the single-level table is 4 MB — the two-level split (a 1,024-entry outer page of 4 KB pointing at inner tables; sparse spaces leave inner tables ABSENT — the memory win).
4. THE TLB (banked 9.4): the cache of TRANSLATIONS — a hit costs one memory access, a miss costs two; OUR OWN arithmetic: TLB 20 ns, memory 100 ns, hit ratio 90% — hit 120 ns, miss 220 ns, EAT = 0.9 × 120 + 0.1 × 220 = 130 ns; at 99% the EAT falls to 121 ns — the hit ratio is the whole game (locality is what the hardware is buying); the ASID note; the PTE protection bits (valid, dirty, referenced, r/w/x — the bits 6.3's replacement census will read).
5. SEGMENTATION, NAMED (banked 9.5): the logical-unit division (code, stack, heap) with base + limit per segment; paging divides by the FRAME, segmentation by MEANING; the paged-segment hybrid (the segment table points at page tables) — one honest paragraph plus the cross-reference (the full x86-64 story is COA's ground, cross-reference by name).
6. Close: the translation is now a table walk cached in hardware — the illusion of a flat, private, huge memory is complete. Forward to 6.3 (only some of it needs to be RESIDENT — virtual memory). GATE lens: the address-split arithmetic and the TLB EAT are repeat marks with numerical answers.

**Pinned witnesses you may print (all engine-verified in pins-os6.txt section B):** both translation walks (2,171 and 4,996); the frame-arithmetic census; the page-table census (1,048,576 entries, 4 MB); the two-level split; both TLB arithmetic cases (130 ns at 90%, 121 ns at 99%); the TLB census; the segmentation census; the protection-bits census.

**Quiz key (V-OS62): [0, 2, 1, 3, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE TRANSLATION WALK — the address split, the page-table lookup, the frame re-glue (both walks shown); (2) THE TLB LEDGER — the hit/miss cost tree with the EAT arithmetic at 90% and 99%. SOLUTION figures (2-3): the two-level table tree (the outer page, one inner table, an absent one); the page-size census panel (the 1-M entry arithmetic); the segment-vs-page division comparison.

**Illustrations:** Illustration 1 the first walk computed; Illustration 2 the TLB arithmetic worked; Illustration 3 the two-level split drawn. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os62TranslationWalkSvg()`, `os62TlbLedgerSvg()`; part-b: `os62TwoLevelTreeSvg()`, `os62SizeCensusSvg()`; part-c: `os62SegmentPageSvg()`.

---
