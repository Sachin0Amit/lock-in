# SPEC seat 21 — 'Arrays: the Contiguous Contract' (part files part-ds21-a/b/c.ts, blocks21a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-arrays-contiguous-contract, number 2.1. Sources: cs-ds-skiena3e + cs-ds-csapp3e + cs-ds-gate-s4. Prerequisites: ds-why-organisation-beats-brute-force, ds-abstract-data-type-idea.

**Arc (sections):**
1. Opening — the first structure walks onto the table: the coach C2, 72 berths numbered 1..72, one roster record (a 4-byte PNR int) per berth. The contract named honestly: CONTIGUOUS (berth i+1 sits immediately after berth i in memory), FIXED CAPACITY (72 declared at build time, no growth mid-journey), CONSTANT-TIME ACCESS (berth i computed, never searched — ch.1's O(1) witness made real).
2. THE CONTIGUOUS WITNESS: berth i at offset base + 4·(i−1) — berth 37 at base + 144; the adjacency honesty (berth 37 → berth 60 is 23 berths forward, berth 37 → berth 1 is 36 back — contiguity is symmetric arithmetic, both directions one subtraction); the position-blind access: berth 1 (base + 0) and berth 72 (base + 284) both cost one probe.
3. THE INSERT TRAP: inserting a passenger at berth 5 of a full coach shifts berths 6..72 — 67 shifts (72 − 5) — and the 73rd passenger is REFUSED (the full-coach honesty; the array cannot grow); the tail-delete honesty (cancelling berth 72: zero shifts — the one-cheap-seat case); the in-place update (berth 40's passenger swaps with zero shifts).
4. THE COST TABLE'S FIRST ROWS: access O(1), update O(1), head insert O(n) with the 67-shift witness, tail delete O(1) — the ch.1 preview honoured on a real structure; the trade-off named: contiguity BUYS the arithmetic and CHARGES the shifting.
5. Close — the fixed-capacity door: what the array cannot do (grow, shrink, insert cheaply) is exactly ch.3's sales pitch (the coupling). GATE S4 lens: the access/insert complexity identification is a standing MCQ family. Close forward — the arithmetic beneath the contract (2.2).

**Pinned witnesses (pins-ds2.txt PIN A01-A08):** 72 berths, w = 4; berth 37 → base + 144; 23/36 adjacency; the 67-shift insert trap with the 73rd refused; berth 72 at base + 284; the cost census O(1)/O(1)/O(n)/O(1).

**Quiz key (V-DS21): [3, 0, 1, 4, 3]**

**Figure plan:** body: (1) THE BERTH STRIP — the 72-berth coach as a contiguous cell strip with berth 37 marked at base + 144, the walk arrows 37 → 60 (23 forward) and 37 → 1 (36 back); (2) THE INSERT TRAP — the full coach with berth 5's insertion rippling the 67 shifts and the 73rd passenger refused at the door. SOLUTION figures: the cost-table plate (the four operations priced with the witnesses); the offset ladder (berths 1, 37, 40, 72 with their offsets 0, 144, 156, 284).

**Illustrations:** Illustration 1 walk the offsets; Illustration 2 walk the insert trap. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds21BerthStripSvg()`; part-b: `ds21InsertTrapSvg()`; part-c: `ds21CostTableSvg()` (solution) and `ds21OffsetLadderSvg()` (solution).

---
