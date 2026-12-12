# SPEC seat 23 — 'Strings as Structures' (part files part-ds23-a/b/c.ts, blocks23a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-strings-as-structures, number 2.3. Sources: cs-ds-webref + cs-ds-clrs3e + cs-ds-gate-s4. Prerequisites: ds-address-arithmetic.

**Arc (sections):**
1. Opening — the name board as a structure: a string is an array of characters with a LENGTH QUESTION — where does the string end? Two classic answers: the NUL sentinel (C's answer) and the length prefix (Pascal's answer); the station-name board walked: Ambavane 8, Bhorgiri 8, Cheladi 7, Dhamane 7, Ekveera 7, Fagane 6, Ghodegoan 9, Hadshi 6 characters.
2. THE NULL-TERMINATED BOARD: the byte census len + 1 — 9/9/8/8/8/7/10/7 bytes (the sentinel always rides); THE LENGTH CENSUS: strlen on Ghodegoan walks 9 probes to find the NUL (O(n)) — and a NON-terminated board over-reads until it happens on a zero byte (the sentinel's absence is the only evidence — the over-read hazard named honestly).
3. THE LENGTH-PREFIXED BOARD: 1-byte prefix, the SAME byte count on this board (len + 1 — space ties here); the difference is the LENGTH ACCESS: the prefix reads O(1), the sentinel walks O(n); THE SENTINEL HONESTY: a NUL inside the payload truncates the string — a board holding Amba NUL vane reads as Amba (4 chars) and the census is silently wrong (the classic bug witness); the embedded-NUL restriction named (the sentinel cannot hold what it uses).
4. THE OPERATION CENSUS: the concatenation witness — Fagane + Hadshi = 12 characters, 13 bytes null-terminated; the capacity law — a 16-slot board holds Ghodegoan (10 of 16 slots: length 10, capacity 16) but concatenating two such boards needs 20 slots and overflows; the comparison honesty — equality walks both strings to the FIRST difference (the early-exit discipline); the roster census — the longest passenger name Indrayani at 9 characters (10 bytes with the sentinel).
5. Close — THE TWO VERDICTS priced honestly: the prefix wins the O(1) length and the safe concat accounting but pays a byte per string; the sentinel saves a byte on ASCII boards yet costs the O(n) walk and cannot hold a NUL in the payload; the language libraries cross-referenced (the C and Java books own their string classes — this book owns the structure). GATE lens: the string walks are the standing trace family. Close forward — the review, then ch.3's coupling.

**Pinned witnesses (pins-ds2.txt PIN C01-C10):** the 8-name census 8/8/7/7/7/6/9/6; the byte census 9/9/8/8/8/7/10/7; the O(1)-vs-O(n) length; the Amba-NUL truncation to 4 chars; Fagane+Hadshi 12/13; the 16-slot capacity with the 20-slot overflow; Indrayani 9.

**Quiz key (V-DS23): [4, 2, 0, 1, 2]**

**Figure plan:** body: (1) THE TWO BOARDS — the Ghodegoan board drawn twice: null-terminated with the NUL sentinel cell at byte 10, length-prefixed with the 9-prefix cell at byte 1 — the same 10 bytes, the length read in different places; (2) THE SENTINEL TRAP — the Amba-NUL-vane board with the silent truncation drawn: the string reads Amba at 4 chars while the payload holds 9 — the classic bug witness. SOLUTION figures: the concat walk (Fagane + Hadshi laying out 12 chars + sentinel = 13 bytes); the capacity plate (the 16-slot board at 10/16 with the 20-slot concat overflow).

**Illustrations:** Illustration 1 walk the two boards; Illustration 2 walk the sentinel trap. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds23TwoBoardsSvg()`; part-b: `ds23SentinelTrapSvg()`; part-c: `ds23ConcatWalkSvg()` (solution) and `ds23CapacityPlateSvg()` (solution).

---
