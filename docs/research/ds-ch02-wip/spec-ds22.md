# SPEC seat 22 — 'The Address Arithmetic' (part files part-ds22-a/b/c.ts, blocks22a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-address-arithmetic, number 2.2. Sources: cs-ds-csapp3e + cs-ds-webref + cs-ds-gate-s4. Prerequisites: ds-arrays-contiguous-contract.

**Arc (sections):**
1. Opening — the arithmetic beneath the contract: memory as a numbered byte street, the reservation grid R[1..8][1..72] (8 coaches × 72 berths, each cell a 4-byte PNR record — 576 cells, 2,304 bytes the whole rake's grid); the 1D law recited and extended: LOC(PNR[i]) = base + 4·(i−1) — Indrayani at position 9 sits at base + 32 (ch.1's walk priced as memory).
2. THE TWO DIALECTS: ROW-MAJOR — the grid stored coach by coach: berth (3,25) at element offset 72·(3−1) + (25−1) = 168 → byte offset 672; COLUMN-MAJOR — berth by berth: the same berth at 8·(25−1) + (3−1) = 194 → 776; THE DISAGREEMENT WITNESS: the two dialects map one berth 26 elements (104 bytes) apart — same grid, two maps; the corner witnesses: (1,1) is base in both, (8,72) is the last element in row-major (offset 575).
3. THE EXAM'S TWO FORMULA FAMILIES: 0-based base + 4·(72·i + j) against 1-based base + 4·(72·(i−1) + (j−1)) — 0-based (2,24) and 1-based (3,25) name the SAME berth at byte offset 672; the dialect trap named (never mix a 0-based index into a 1-based formula — the exam's standing trap).
4. THE w-TRAP AND THE 3D EXTENSION: the element size is the formula's silent partner — PNR records at 8 bytes keep the 576 cells but double the grid to 4,608 bytes; the rake's bay levels (8 × 72 × 3 = 1,728 cells) — the 3D walk pinned: level 2 of coach 3 berth 25 at 1·576 + 168 = element offset 744; the probe census re-priced (the arithmetic computes in one what a byte-walk pays 168).
5. Close — the locality honesty named lightly (row-major keeps a coach's berths adjacent — the machine's cache walks rows kindly; the deep cache story lives in the COA book, cross-referenced); GATE S4 lens: the address-arithmetic trace MCQ is the standing form. Close forward — the boards the berths hold: strings (2.3).

**Pinned witnesses (pins-ds2.txt PIN B01-B10):** base + 32; the 576-cell / 2,304-byte grid; row-major (3,25) → 168 / 672; column-major → 194 / 776; the 26-element / 104-byte disagreement; (1,1) base both dialects; (8,72) → 575; the 0-based/1-based same-berth 672; the 4,608-byte double; the 1,728-cell 3D census with the 744 offset.

**Quiz key (V-DS22): [2, 4, 2, 0, 3]**

**Figure plan:** body: (1) THE GRID DIALECT MAP — the 8×72 reservation grid drawn twice: row-major laying coaches C1..C8 end to end with (3,25) at the 168th cell, column-major laying berth columns with the same berth at the 194th — the 104-byte disagreement drawn between the two maps; (2) THE OFFSET STREET — memory as a numbered byte street with base, the 1D roster, and the (3,25) cell landing at byte 672 (row) and 776 (column). SOLUTION figures: the two-dialects formula plate (0-based vs 1-based walked on the same berth); the 3D level walk (the bay stack with the 744 offset traced).

**Illustrations:** Illustration 1 walk the row-major map; Illustration 2 walk the column-major map on the same berth. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds22DialectMapSvg()`; part-b: `ds22OffsetStreetSvg()`; part-c: `ds22FormulaPlateSvg()` (solution) and `ds22LevelWalkSvg()` (solution).

---
