# SPEC seat 33 — 'The Function Census: Math, Text, Date, Aggregates' (part files part-db33-a/b/c.ts, blocks33a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-function-census, number 3.3. Sources: cs-db-sks7e-ch3 + cs-db-mysql-ref + cs-db-gate-s9.

**Arc (sections):**
1. Opening — SQL is a language WITH a toolbox: the function families census (math, text, date, the aggregates) — the register priced on the club's own values (MySQL 8 the named dialect, the manual cited; the standard-SQL core named).
2. THE MATH FAMILY: ABS(-40) = 40 (a waived fine); ROUND(102.6) = 103; CEIL(2.1) = 3 and FLOOR(2.9) = 2 (the rounding pair); MOD(7,2) = 1; POWER(2,10) = 1024; the arithmetic in select expressions (`amount + 30`).
3. THE TEXT FAMILY: CONCAT('Sahib', ' disc') = 'Sahib disc'; UPPER('classic') = 'CLASSIC' (and LOWER the mirror); LENGTH('Ravan') = 5; SUBSTRING('Vastra', 1, 3) = 'Vas'; REPLACE('classic', 'c', 'k') = 'klassik'; TRIM on padded input; the like-pattern echo from seat 3.1.
4. THE DATE FAMILY: the club year 2026 declared; YEAR('2026-03-02') = 2026, MONTH = 3, DAY = 2; DATEDIFF('2026-03-05', '2026-03-02') = 3 (Ravan due 3 days after the 03-02 pair); DATEDIFF('2026-03-12', '2026-03-02') = 10; DATE_FORMAT('2026-03-02', '%d/%m') = '02/03'; CURDATE()/NOW() the clock functions named (pinned examples always on literal dates — the clock itself is not a pin).
5. THE AGGREGATE FIVE (the bridge to seat 3.4): avg, min, max, sum, count over the fee table — avg(amount) = 102, sum = 510, max = 260 (Ravan m2), min = 0 (Divya's Sahib), count(*) = 5, count(distinct mid) = 4 (Cara's pair collapses); THE RETENTION HONESTY: duplicates kept inside aggregates (add m1's 120 again → avg 105 not 102 — the sum's 4th-instructor echo priced on the club); distinct inside aggregates named. Close — the grouping engine next. GATE lens: the aggregate-function identification + the null-behavior of aggregates are standing S9 traps.

**Pinned witnesses (pins-db3.txt PIN C):** ABS/ROUND/CEIL/FLOOR/MOD/POWER values; CONCAT/UPPER/LENGTH/SUBSTRING/REPLACE/TRIM values; YEAR/MONTH/DAY = 2026/3/2; the two DATEDIFF walks (3 and 10); DATE_FORMAT = 02/03; avg 102, sum 510, max 260, min 0, count 5; count distinct mid = 4; the duplicate-retention avg 105.

**Quiz key (V-DB33): [3, 4, 0, 2, 1]**

**Figure plan:** body: (1) THE FUNCTION SHELF — the four families as labelled shelves with one pinned worked example per family; (2) THE DATE LINE — the club's March 2026 timeline with the three due-date groups (03-02 pair, 03-05, 03-12 pair) and the DATEDIFF spans 3 and 10 marked. SOLUTION figures: the aggregate board (the five fee rows rolling up to 102/510/260/0/5); the retention panel (the sixth duplicate row changing avg 102 → 105).

**Illustrations:** Illustration 1 price the math and text families on club values; Illustration 2 walk the date line with the DATEDIFF spans. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db33FunctionShelfSvg()`; part-b: `db33DateLineSvg()`; part-c: `db33AggregateBoardSvg()`.

---
