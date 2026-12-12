# SPEC seat 24 — 'Arrays, 2D Arrays and the IO Census' (part files part-jav24-a/b/c.ts, blocks24a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-arrays-io-census, number 2.4. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the club's numbers want a home: the km ledger {412, 265, 388, 154, 301} as ONE variable. Arrays: a fixed-size, same-type sequence, created with a length that never changes (the honest size law against the list that grows).
2. THE 1D WALK: declaration and initialization (int[] km = ...); the index law (0-based: km[0] = 412 Asha, km[4] = 301 Esha; km[5] → ArrayIndexOutOfBoundsException — the fence-post honesty); the aggregate walk (sum 1,520, mean 304.0, max 412, min 154); the enhanced for (for-each: walks 412, 265, 388, 154, 301 without an index); Arrays.toString and Arrays.sort (the utility bench named, the theory owned by the Algorithms shelf); the two-worlds echo (an int[] holds VALUES; a String[] holds REFERENCES — the null slot priced).
3. THE 2D WALK (the AP craft): the trips matrix 3 trails × 2 years {{7, 5}, {2, 4}, {2, 3}} — trips[0][1] = 5 (Kalsubai in 2026); the 2026 column 5 + 4 + 3 = 12 (the ch.1 pin held); the 2025 column 7 + 2 + 2 = 11; the row sums 12/6/5; the grand total 23; row-major vs column-major traversal (the same 6 values, two orders); the row-length honesty trips[r].length and the jagged legality (rows may differ).
4. THE IO CENSUS: Scanner on System.in (nextInt, nextLine, the nextInt-then-nextLine newline trap priced); println out; printf with the format codes %d %s %.2f (304.00); reading the roster from the keyboard as the worked walk.
5. Close — arrays as the data home that ch.5's exceptions and ch.6's collections will push against (the fixed-size honesty vs the growing list). Forward: the algorithmic spine. AP/OCA lens: the AP Unit 6-7 (arrays incl. 2D) roster is THIS seat exactly — the 2D traversal, the row-sum, the column-sum, the index-out-of-bounds trap are standing exam questions.

**Pinned witnesses (pins-jav2.txt PIN D):** the km array 5 slots; km[0]=412/km[4]=301/km[5] throws; sum 1,520 / mean 304.0 / max 412 / min 154; the for-each order; Arrays.sort → {154, 265, 301, 388, 412}; the trips matrix; trips[0][1] = 5; the columns 12 and 11; rows 12/6/5; grand 23; the 6-value nested walk; %.2f = "304.00"; the value-array vs reference-array echo.

**Quiz key (V-JAV24): [2, 0, 3, 3, 2]**

**Figure plan:** body: (1) THE ARRAY MEMORY MAP — 5 indexed cells with the values 412/265/388/154/301, the index ruler below, km[5] shown just past the fence with the exception card; (2) THE 2D TRIP GRID — 3 rows × 2 columns with the 2025/2026 headers, row sums on the right rail, column sums on the bottom rail, the grand 23 in the corner; (3) THE TRAVERSAL PAIR — row-major and column-major arrows walking the same grid in two orders. SOLUTION figures: the for-each vs indexed loop plate (the index hand vs the value hand); the Scanner newline trap (the buffer drawn with the leftover newline token).

**Illustrations:** Illustration 1 walk the aggregate census over the km array; Illustration 2 read the trips grid both ways (row sums, then column sums). Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav24ArraySvg()`; part-b: `jav24GridSvg()`; part-c: `jav24TraverseSvg()`.

---

