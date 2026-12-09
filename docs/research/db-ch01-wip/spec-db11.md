# SPEC seat # SPEC1.1 — 'Why Files Stop Being Enough' (part files part-db11-a/b/c.ts, blocks11a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-why-files-stop-being-enough, number 1.1. Sources: cs-db-sks7e-ch1 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — every database course begins with a failure: the spreadsheet that grew. OUR OWN two-file roster: a firm of 6 employees — payroll.txt (name + address + salary) and benefits.txt (name + address + plan), 12 rows total, the address column riding BOTH files (6 duplicated values — the redundancy priced).
2. THE UPDATE ANOMALY WALKED (the seat's engine): an employee moves — 2 copies of one address to update; miss one and the two files DISAGREE (the inconsistency witness); the database answer: one fact stored once.
3. THE DUPLICATION CENSUS: d = 2 → every update touches 2 copies; d = 3 → 3; one miss = the disagreement — redundancy, inconsistency and the anomaly all priced on the same d.
4. THE FILE-PROBLEM CENSUS (banked 1.2): redundancy, inconsistency, isolation (files hard to share programmatic access) — plus the atomicity/security/integrity echo named honestly.
5. Close: the contract the database offers — the addressed problems become the first chapter's promise. GATE lens: the file-vs-database question is the classic S9 opener.

**Pinned witnesses you may print (all engine-verified in pins-db1.txt section A):** the 12-row roster; the 6 duplicated addresses; the 2-copy anomaly; the d-census; the file-problem census.

**Quiz key (V-DB11): [1, 2, 3, 0, 4]**

**Figure plan:** body: (1) THE TWO FILES — payroll.txt and benefits.txt side by side with the duplicated address column highlighted; (2) THE ANOMALY — one move, two copies, one missed (the disagreement). SOLUTION figures: the d-census panel; the problem census.

**Illustrations:** Illustration 1 price the redundancy; Illustration 2 walk the anomaly. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db11TwoFilesSvg()`; part-b: `db11AnomalySvg()`; part-c: `db11DCensusSvg()`.

---
