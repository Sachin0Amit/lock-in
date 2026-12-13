# SPEC dm201 — Discrete Mathematics 2.1 "Algorithms as Objects" (DM RUN 2, seat A; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch02-wip/part-dm201.ts`**
Export `export const lessonDm201: Lesson` — a complete TS lesson file, TypeScript-clean, in the LockIn Discrete Mathematics book voice. **Write it in at least 4 STAGED SAVES** (create with palette + SVG helpers + the opening sections ending with the append marker `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` just before `  ],\n}`, then Edit-append each later section above the marker). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH02_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm2.py (the dm201 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR — study its SHAPE, never copy content); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a completed DM sibling for the house pattern, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-algorithms-as-objects', number '2.1', title 'Algorithms as Objects', concepts: ['algorithm', 'pseudocode', 'linear search', 'the maximum register', 'step counting', 'the halting question'], prerequisites ['dm-continuous-versus-discrete', 'dm-sets-functions-and-sequences-at-work'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm2.py's `dm201` section MUST appear exactly
The search register **[17, 23, 8, 41, 15, 29]**: finding **41** takes **4** comparisons, **29** (the last) takes **6 = n** (the worst present case), **99** (absent) scans all six and returns not-found. The maximum register **[7, 12, 3, 19, 8]** with the register's story **7 → 12 → 12 → 19 → 19** in **4 = n − 1** comparisons, final maximum **19**. The Gauss pairing algorithm: **50 pair-sums of 101 = 5050**. The accumulator on the ch.1 AP 3, 7, 11, …, 39 sums to **210**. The halving loop on 64: **6 steps = log₂ 64**. The Collatz path of 6: **[6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps** — the halting honesty (computability named to Mathematical Logic by BOOK name). The binary-search teaser: the ceiling-halving chain **100 → 50 → 25 → 13 → 7 → 4 → 2 → 1** = **7 = ⌈log₂ 100⌉** (owned formally in 2.3, cross-referenced by lesson number). The five properties census (Knuth's classic list): **input, output, definiteness, finiteness, effectiveness**.

## 3. STRUCTURE
(i) "What an Algorithm Is" — the formal definition ("A finite sequence of precise instructions…") + the five properties census as a list; what is NOT an algorithm (a recipe's vagueness, an infinite loop); algorithms as DISCRETE objects (step counting vs time measuring — the ch.1 view recalled by lesson name).
(ii) "Pseudocode: the House Notation" — assignment, if/then/else, for, while, return; the algorithm BLOCK instrument (≥ 2 algorithm blocks in this lesson: linear search + the maximum finder); a warn callout on pseudocode's honesty (language-independent, machine-independent).
(iii) "The First Algorithms" — linear search on the pinned register worked by hand (the comparison trace); the maximum register's story; the accumulator on the AP; each as an algorithm block + a worked illustration.
(iv) "Counting Steps, Not Seconds" — the step census table for the three algorithms (worst present 6, absent 6, maximum 4, Gauss pairing 50 pair-sums); why the count is a function OF THE INPUT SIZE n — the growth question born (2.2 named forward).
(v) "The Halving Idea" — the halving loop on 64 (6 steps); the ceiling-halving chain 100 → … → 1 (7 steps); the Collatz path of 6 (8 steps) and the honest note: no one has PROVED every Collatz path halts — the halting problem named to Mathematical Logic's computability chapter (book name); the teaser that halving is a different ANIMAL of speed (2.3's ground).
(vi) "The exam shape" — the GATE CS callout (tracing pseudocode outputs, step counts, halting questions; L5, exam-style); the chapter-arc naming (2.2 the growth machine, 2.3 the census).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, all code-computed SVG, viewBox 760, vivid palette EXACT hexes (ink #166534, mid #65a30d, green #16a34a, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels #fef3c7/#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5). Helpers prefixed `dm201` with palette const named `dm201c` (NOT `dm` — cross-seat collision law) and font const `f201`.
REQUIRED: F1 the algorithm gate (input → five-property machine → output); F2 the linear-search trace (the register [17, 23, 8, 41, 15, 29] as boxes, the probe arrow advancing, the 41 hit at position 4); F3 the maximum register's story (the 7 → 12 → 12 → 19 → 19 register updates drawn); F4 the accumulator rail (3 + 7 + 11 + … + 39 building to 210); F5 the Gauss pairing (50 brackets of 101); F6 the halving chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1; F7 the Collatz path of 6 (the 8-step arc); F8 the step-census table-figure (search/maximum/pairing side by side). Solution figures: the absent-99 trace; the maximum on a new register; a step count verified.

## 5. QUIZ (key [0,1,4,1,2] — PINNED 01412) — 5 items × 5 options; explains refute with the pinned traces.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-array solutions, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: trace outputs, step counts); L6 research-flavoured (e.g. argue every Collatz path that reaches a power of 2 halts — the 16 → 8 → 4 → 2 → 1 tail).

## 7. LAWS — no carets in plain text (2ⁿ Unicode; general exponents $...$); minus U+2212; formal definitions + Thus-lines; terms ≥ 8 (algorithm, pseudocode, linear search, the maximum register, step census, halting, the five properties, the accumulator); formula cards 5–6 (the step censuses, the halving bound ⌈log₂ n⌉, the Gauss pairing, the accumulator sum); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES (run; fix until ALL green)
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch02-wip/part-dm201.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm201} = await import('./docs/research/dm-ch02-wip/part-dm201.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm201))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch02-wip/part-dm201.ts` — empty.
Report: word count, body figures, solution figures, exercise census per level, quiz key, tsc result, pinned-number confirmation.
