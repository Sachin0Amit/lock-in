# SPEC dm301 — Discrete Mathematics 3.1 "Recursive Definitions" (DM RUN 3, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch03-wip/part-dm301.ts`**
Export `export const lessonDm301: Lesson` — a complete TS lesson file, TypeScript-clean, in the LockIn Discrete Mathematics book voice. **Write it in at least 4 STAGED SAVES** (create with palette + SVG helpers + the opening sections ending with the append marker `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` just before `  ],\n}`, then Edit-append each later section above the marker). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH03_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm3.py (the dm301 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch02-wip/part-dm201.ts (THE house sibling — study its SHAPE, never copy content); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-recursive-definitions', number '3.1', title 'Recursive Definitions', concepts: ['recursion', 'base case and recursive clause', 'the factorial', 'the Fibonacci register', 'the Towers of Hanoi', 'structural definition'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'dm-the-growth-of-functions-big-o-and-its-kin'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm3.py's `dm301` section MUST appear exactly
The factorial recursion: **0! = 1** the base, **(k+1)! = (k+1)·k!** the clause, **5! = 120 = 5·4·3·2·1**. The Fibonacci register **1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144** with **F10 = 55**, **F12 = 144**, and the ratio **55/34 = 1.6176471** (7dp) tending to **φ = 1.6180339887**. The Towers of Hanoi **T(n) = 2T(n−1) + 1**, **T(1) = 1**: **3 disks = 7 moves**, **10 disks = 1023 = 2¹⁰ − 1**, **20 disks = 1,048,575 = 2²⁰ − 1**. The recursive sum **S(n) = S(n−1) + n, S(1) = 1** with **S(100) = 5050** (recursion meeting the Gauss formula 100·101/2). The bit-string recursion **b(n) = 2·b(n−1), b(0) = 1** giving **1024** at n = 10. The set recursion: **1 ∈ S; k ∈ S → k+2 ∈ S** generating the odds **1, 3, 5, 7, 9, 11**. The Collatz recursion recalled from 2.1 — the path of 6 in 8 steps, with the honest note that no one has PROVED every Collatz recursion halts.

## 3. STRUCTURE
(i) "The Self-Referential Contract" — what a recursive definition IS: a base case (the anchor, explicit, non-circular) + a recursive clause (each later value defined from EARLIER ones); the two failure modes (no base = the definition that never starts; circularity = a value defined from itself or from later values — the Collatz contrast); the definition-callout with the formal Thus-line.
(ii) "The First Recursions" — the factorial (the register unpacked 5! = 5·4·3·2·1 with the base 0! = 1 priced honestly — why the empty product is 1); the recursive sum S(n) meeting the Gauss formula at S(100) = 5050; the bit-string recursion meeting ch.1's census at 1024.
(iii) "The Fibonacci Register" — the two-seed recursion (F1 = F2 = 1 as the double base), the register 1 through 144 drawn, the ratio 55/34 = 1.6176471 tending to φ = 1.6180339887 (the convergence named honestly, the limit not proved — Real Analysis owns it), the recursive-clause census (how many earlier values each definition reads).
(iv) "The Towers of Hanoi" — the legend told honestly (the 64-disk temple: 2⁶⁴ − 1 moves), the recursion T(n) = 2T(n−1) + 1 unpacked on 3 disks = 7 moves, the law 2ⁿ − 1 with 10 disks = 1023 and 20 disks = 1,048,575, the trace drawn; the exponential wall of 2.2 met again.
(v) "Recursively Defined Sets" — structural definition: the odds by 1 ∈ S, k ∈ S → k+2 ∈ S; the smallest-set law (the intersection of all closed sets); the strings-with-balanced-parens example named; structural induction named forward (proving properties of recursively-defined SETS — 3.2's cousin method).
(vi) "The exam shape" — the GATE CS callout (trace a recursion, count the calls, Hanoi counts — L5 exam-style); the chapter-arc naming (3.2 the proofs for the recurrences, 3.3 the algorithms and their correctness).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes (see master plan), helpers prefixed `dm301` with palette const `dm301c` and font const `f301`.
REQUIRED: F1 the two-part contract (base anchor + recursive clause arrow chain); F2 the factorial unpacking (120 = 5·4·3·2·1 cascading down to 0! = 1); F3 the Fibonacci register (the twelve values 1..144 with the seed pair highlighted); F4 the ratio convergence (55/34 = 1.6176471 against φ = 1.6180339887); F5 the Hanoi 3-disk trace (the 7 moves drawn as the state ladder); F6 the Hanoi law (2ⁿ − 1 bars: 7, 1023, 1,048,575); F7 the set recursion ladder (the odds 1, 3, 5, 7, 9, 11 generated); F8 the recursion census table-figure (calls per definition — factorial 1 seed, Fibonacci 2 seeds, Hanoi 2 subcalls). Solution figures: a recursion traced to its base; the call count for 5!; a register value verified two ways.

## 5. QUIZ (key [0,0,2,1,3] — PINNED 00213) — 5 items × 5 options; explains refute with the pinned traces.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-array solutions, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: trace outputs, call counts); L6 research-flavoured (e.g. argue Hanoi's 2ⁿ − 1 by the recursion unpacking; argue every Collatz path reaching a power of 2 halts).

## 7. LAWS — no carets in plain text (2ⁿ, 2¹⁰ Unicode; general exponents $...$); minus U+2212; LaTeX in TS strings uses DOUBLE backslashes (\\\\cdot — the eaten-latex law); formal definitions + Thus-lines; terms ≥ 8 (recursion, base case, recursive clause, the factorial, the Fibonacci register, the Towers of Hanoi, structural definition, the smallest-set law); formula cards 5–6 (the factorial recursion, the Fibonacci recursion, the Hanoi recursion + its closed form, the recursive sum, the bit-string recursion); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES (run; fix until ALL green)
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch03-wip/part-dm301.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm301} = await import('/home/z/my-project/docs/research/dm-ch03-wip/part-dm301.ts'); const {countLessonWords} = await import('/home/z/my-project/src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm301))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch03-wip/part-dm301.ts` — empty.
4. SVG XML audit: `cd /home/z/my-project && bun scripts/svg_dump.ts ./docs/research/dm-ch03-wip/part-dm301.ts lessonDm301 /tmp/dm301_svgs.json && python3 scripts/svg_audit_json.py /tmp/dm301_svgs.json` — zero parse errors.
5. Eaten-latex scan: no single-backslash LaTeX commands in string literals.
Report: word count, body figures, solution figures, exercise census per level, quiz key, tsc result, pinned-number confirmation.
