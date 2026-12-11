# SPEC seat 11 — 'Why Organisation Beats Brute Force' (part files part-ds11-a/b/c.ts, blocks11a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-why-organisation-beats-brute-force, number 1.1. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4.

**Arc (sections):**
1. Opening — the world announced: the Amba Valley Railway (AVR), a fictional narrow-gauge heritage line in the Sahyadri foothills — 8 stations (Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi); the 15-passenger roster of the 8:05 Ambavane service (PNR-sorted, pinned in pins-ds1.txt PIN A01); the problem stated honestly: a manifest arrives sorted or it does not, and someone must find one passenger in it. The chapter question: what does organisation cost, and what does it buy?
2. THE LINEAR SCAN: reading the manifest name by name — the by-NAME walk (Indrayani sits at position 9 → 9 probes; Omkar at 15 → 15 probes; an absent name also exhausts 15); the sort-honesty (the roster is PNR-sorted, NOT name-sorted — the organisation buys PNR search only; searching by name still walks); the average-case arithmetic on the Diwali Special: (1+60)/2 = 30.5 probes average success, 60 worst.
3. THE SORTED LEDGER AND THE BINARY WALK: THE CANONICAL TRACE — Kiran, PNR 47187: probe positions 8, 12, 10, 11 → found at the 4th probe, every mid named with its PNR read and its verdict (too small / too large / found); THE ABSENT WALK — PNR 46000: probe positions 8, 12, 10, 9 → exhausted at 4, the verdict landing in the gap between Indrayani 45905 and Jayant 46546 (the insertion point named); the worst-case law ⌈log₂ 15⌉ = 4 (2³ = 8 < 15 ≤ 16).
4. THE SCALE HONESTY: the Diwali census — 60 passengers: linear worst 60 vs binary worst ⌈log₂ 60⌉ = 6; the Mela Special — 1,200 passengers: linear 1,200 vs binary ⌈log₂ 1200⌉ = 11 (2¹⁰ = 1024 < 1200 ≤ 2048); the twenty-fold arithmetic: 20× the passengers for 5 extra probes (6 → 11).
5. Close — what organisation bought: the sort is paid ONCE (a later chapter's honesty: sorting itself is Algorithms' craft, cross-referenced), and every search after pays the logarithm instead of the line. The GATE S4 lens: probe-walking and trace-MCQ registers are the standing exam form. Close forward — the contract idea (1.2): what a structure PROMISES, never how.

**Pinned witnesses (pins-ds1.txt PIN A01-A10):** the 15-roster with its PNRs; the 9-probe name walk; the 15-probe worst; 60/30.5; ⌈log₂ 60⌉ = 6; the mids walk 8-12-10-11 found at 4; the absent walk 8-12-10-9 with the 45905/46546 gap; ⌈log₂ 15⌉ = 4; 1,200/11; the 20×-for-5 arithmetic.

**Quiz key (V-DS11): [2, 0, 3, 1, 0]**

**Figure plan:** body: (1) THE LINEAR LADDER — the 15-cell roster as a strip, the scan lighting cells 1 through 9 on the way to Indrayani at 9, Omkar's 15 at the end, each lit cell counted; (2) THE BINARY WALK — the same strip halved: the four probes at positions 8, 12, 10, 11 with the narrowing low/high brackets drawn and each mid's PNR + verdict labelled. SOLUTION figures: the gap panel (the absent walk 8-12-10-9 ending in the 45905/46546 gap with the insertion point named); the scale strip (60 → 6 and 1,200 → 11 against the linear 60 and 1,200, drawn as paired bars).

**Illustrations:** Illustration 1 walk the by-name scan; Illustration 2 walk the binary trace. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds11LinearLadderSvg()`; part-b: `ds11BinaryWalkSvg()`; part-c: `ds11GapPanelSvg()` (solution) and `ds11ScaleStripSvg()` (solution).

---
