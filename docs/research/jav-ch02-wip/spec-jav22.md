# SPEC seat 22 — 'Selection and Iteration: the Control-Flow Census' (part files part-jav22-a/b/c.ts, blocks22a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-selection-iteration-census, number 2.2. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the club needs decisions and repetition: who guides, who trains, what the fee ledger sums to. Control flow as the second vocabulary (after types): the branch census and the loop census, each walked on the roster.
2. THE SELECTION CENSUS: if / if-else / else-if chains (the threshold walk: age >= 30 → Asha, Chetan, Esha — 3 of 5); the switch statement and its arrow form (case G → guide duty, case M → maintenance, case T → trekker; the default the honest else; the fall-through trap in the old form priced); the ternary operator ((km >= 300) ? "fit" : "training" → Asha fit at 412, Bala training at 265); the == vs equals trap inside conditions (the 2.1 bridge).
3. THE BOOLEAN CRAFT: && and || short-circuit (tier == G && km > 350 → Asha only, Esha's 301 fails the second test — the right-hand side never runs when the left is false); ! the negation; the condition as a boolean expression (boolean variables carrying the condition honestly, no if (x == true)).
4. THE LOOP CENSUS: while (the gate-checked loop); do-while (the body-first honesty — the trek that starts before the weather check: the body runs at least once); the classic for (init / test / update read as three slots); for-each over the roster (no index — the 2.4 preview). break and continue (break exits, continue skips to the next iteration); the labeled break named (the nested escape).
5. THE WORKED SPINE + Close: the fee-sum loop (2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400) traced variable by variable with a loop-table; the city census by iteration (Pune 2, Delhi 2, Nashik 1); the nested 5 × 3 name-trail pair walk (15 lines — the 2D census preview); the infinite-loop and off-by-one traps priced honestly. Forward: strings. AP/OCA lens: the predict-the-output of loops with the off-by-one, the switch fall-through, the short-circuit side-effect questions are THE standing OCA set; AP Unit 3 (Boolean expressions + if) and Unit 4 (iteration) ride this seat exactly.

**Pinned witnesses (pins-jav2.txt PIN B):** the 5 selection forms; the guides census (Asha, Esha); the age-30 census (Asha, Chetan, Esha); the short-circuit walk (Asha only); the switch cases; the 4 loop forms; the fee sum 10,400; the city census (2/2/1); the 15-line nested walk; the ternary pair (fit/training); do-while body-first.

**Quiz key (V-JAV22): [0, 1, 4, 2, 4]**

**Figure plan:** body: (1) THE DECISION TREE — the roster walking the age >= 30 branch, both outcomes populated with names; (2) THE LOOP CENSUS PLATE — four loop shapes side by side (while/do-while/for/for-each) each with its one-line honesty; (3) THE FEE-SUM LOOP TABLE — the accumulator variable traced iteration by iteration (start 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400). SOLUTION figures: the short-circuit gate (the && as a gate that closes early, the right side never evaluated); the nested-loop grid (5 rows × 3 columns = 15 cells walked row-major).

**Illustrations:** Illustration 1 trace the fee-sum loop in a variable table; Illustration 2 walk the short-circuit on the guides census. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav22TreeSvg()`; part-b: `jav22LoopsSvg()`; part-c: `jav22TraceSvg()`.

---

