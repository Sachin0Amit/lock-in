# SPEC seat 43 — 'Expressions: Infix, Prefix, Postfix — Stacks at Work' (part files part-ds43-a/b/c.ts, blocks43a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-expressions-infix-prefix-postfix, number 4.3. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-the-queue-family.

**Arc (sections):**
1. Opening — why notation matters: the fare expressions declared — (40 + 12) × 2 and 40 + 12 × 2: the SAME three numbers, two different fares (104 against 64 — the parentheses decide, the 40-fare difference priced).
2. THE THREE FORMS: infix (the operator between — the human form, ambiguous without precedence); postfix (the operator AFTER its operands — the machine form, no parentheses needed); prefix (the operator BEFORE — the recursive form); the precedence census (the four arithmetic families priced: + and − the low tier, × and ÷ the high tier; the equal-tier left-to-right tiebreak; the exponent tier highest, named but kept light).
3. THE CONVERSION DISCIPLINE (the shunting yard): the operator stack holds open the low-precedence + until the closing parenthesis pops it — (40 + 12) × 2 walks: output 40; push +; output 12; the closer pops + to the output; output 2; the × rides to the end → 40 12 + 2 ×; the no-parentheses walk: 40 + 12 × 2 → the × binds first → 40 12 2 × +.
4. THE EVALUATION WALK: 40 12 + 2 × on the stack — push 40, push 12; + pops 12 and 40, pushes 52; push 2; × pops 2 and 52, pushes 104 → the fare 104; the second evaluation 40 12 2 × + → the × pops 2 and 12, pushes 24; the + pops 24 and 40, pushes 64 → the fare 64 (the precedence baked into the order).
5. THE SINGLE-SCAN CENSUS: postfix evaluation is one pass, O(n), each token touched once — the stack's discipline is what removes the re-scan; the GATE S4 lens (convert-and-evaluate MCQs are the standing exam family). Close forward — the review, then ch.5's trees (the traversal census is this chapter's close cousin named forward).

**Pinned witnesses (pins-ds4.txt PIN C01-C10):** the fares 104 and 64 (the 40-fare difference); the postfix forms 40 12 + 2 × and 40 12 2 × +; the prefix × + 40 12 2; the evaluation traces (52, then 104; 24, then 64); the conversion walk; the single-scan census.

**Quiz key (V-DS43): [0, 2, 4, 4, 1]**

**Figure plan:** body: (1) THE THREE FORMS — the fare expression written three ways side by side (infix with its parentheses, postfix with its stack discipline, prefix with its operator-first form), the 104 fare landing each way; (2) THE EVALUATION STACK — the operand stack drawn at every step of 40 12 + 2 × (push 40, push 12, the + collapse to 52, push 2, the × collapse to 104). SOLUTION figures: the shunting-yard trace (the operator stack + the output at every step of the conversion); the second-fare plate (the 64 trace with the × first).

**Illustrations:** Illustration 1 walk the conversion; Illustration 2 walk the evaluation. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds43ThreeFormsSvg()`; part-b: `ds43EvaluationStackSvg()`; part-c: `ds43ShuntingTraceSvg()` (solution) and `ds43SecondFareSvg()` (solution).
