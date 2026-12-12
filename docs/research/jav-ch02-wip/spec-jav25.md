# SPEC seat 25 — 'Searching, Sorting and Recursion in Java' (part files part-jav25-a/b/c.ts, blocks25a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-search-sort-recursion, number 2.5. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the algorithmic spine, in Java: the club asks where Divya's 154 sits, who logged the most, and wants the ledger sorted. THE STANDING DIVISION OF LABOR: the Algorithms shelf owns the THEORY (the O proofs, the merge proof); this seat owns the JAVA of it — the loop shapes on the int[] km array {412, 265, 388, 154, 301} and the sorted {154, 265, 301, 388, 412}.
2. SEARCHING: linear search for 388 (Chetan) — walks 412, 265, 388 → found at index 2, 3 comparisons; the worst/best cases (154 needs 4 comparisons at index 3; 412 is the best case, 1); binary search on the sorted array — 301 found at mid 2 with 1 comparison; 154 needs 2 probes (mid 2 = 301 → left, mid 0 = 154 found); the O honesty: linear O(n), binary O(log n) — on 1,000,000 sorted entries at most 20 probes (log2 ≈ 19.93); THE PRECONDITION: binary search demands a sorted array (the law).
3. SORTING: selection sort on {412, 265, 388, 154, 301} pass by pass (pass 1: min 154 swaps with 412; pass 2: 265 stays; pass 3: 301 swaps with 388; pass 4: 388 swaps with 412 → {154, 265, 301, 388, 412} — 4 passes, 3 swaps); insertion sort on the same array (the swap-adjacent walk, the same sorted result); merge sort NAMED with its split census (5 → 2 + 3 → singles; 3 levels) but its PROOF belongs to the Algorithms shelf (the no-duplication contract honored); Arrays.sort as the industrial answer.
4. RECURSION: the recursive sum — sum([412, 265, 388, 154, 301]) = 412 + sum([265, 388, 154, 301]) = … = 1,520 with 5 calls (the base case + 4 unwinds) drawn as a call stack; factorial 5! = 120 (the countdown walk 5 × 4 × 3 × 2 × 1); THE BASE-CASE LAW (without a floor, StackOverflowError — the Esha ladder metaphor: every step down needs a ground); the Fibonacci caution (fib(5) = 5; the naive tree recomputes fib(2) three times — the exponential honesty).
5. Close — the three disciplines (the sorted precondition, the base case, the O census) as the exam spine; the O notation echoed not proved (Algorithms owns it). Forward: ch.3 gives the ledger CLASSES — Trail objects, Member objects; the arrays of references become arrays of objects. AP/OCA lens: the trace-the-recursion, the count-the-passes, the binary-search-probe-count questions are standing exams; AP Unit 10 (recursion) rides this seat.

**Pinned witnesses (pins-jav2.txt PIN E):** linear 388: index 2, 3 comparisons; 154: index 3, 4 comparisons; 412: 1 comparison; binary 301: mid 2, 1 comparison; 154: 2 probes; the 20-probe bound on 1,000,000; selection sort 4 passes 3 swaps → {154, 265, 301, 388, 412}; insertion sort same result; the 5→2+3 merge split; the recursive sum 1,520 with 5 calls; 5! = 120; fib(5) = 5; the six-algorithm census.

**Quiz key (V-JAV25): [4, 4, 0, 3, 1]**

**Figure plan:** body: (1) THE SEARCH PROBES — the linear walk (3 arrows landing on 388) beside the binary halving (the 5-cell array halved to 2 then 1, the probe cells lit); (2) THE SELECTION-SORT PASSES — four panels, one per pass, the swap arrows and the sorted prefix growing (3 swaps counted); (3) THE RECURSION STACK — the 5-call chain of sum() frames with the unwinding additions on the right rail (412 + 1,108 = 1,520 style, base case at the bottom). SOLUTION figures: the halving ladder (the 1,000,000 → 20-probe log ladder); the base-case-missing fall (the stack frames piling until StackOverflowError).

**Illustrations:** Illustration 1 trace the binary search probes on the sorted ledger; Illustration 2 count the selection-sort swaps pass by pass. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav25ProbesSvg()`; part-b: `jav25PassesSvg()`; part-c: `jav25StackSvg()`.

---

