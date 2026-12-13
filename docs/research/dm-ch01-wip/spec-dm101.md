# SPEC dm101 — Discrete Mathematics 1.1 "Continuous versus Discrete" (DM RUN 1, seat A — the chapter umbrella; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts`**
Export `export const lessonDm101: Lesson` — a complete TS lesson file, TypeScript-clean, in the LockIn Discrete Mathematics book voice. **Write it in at least 4 STAGED SAVES** (create the file with palette + SVG helpers + the opening sections ending with the append marker `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` just before `  ],\n}`, then Edit-append each later section with Edit). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm101 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR — study its SHAPE; NEVER copy its content); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-continuous-versus-discrete', number '1.1', title 'Continuous versus Discrete', concepts: ['the discrete viewpoint', 'counting versus measuring', 'density of the rationals', 'floor and ceiling functions', 'bits and the powers-of-two census', 'the discrete structures map'], prerequisites ['fm-numbers-digits-place-value', 'ans-architecture-of-counting-successors-order'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm101` section MUST appear exactly
The density witness: between 1/2 and 2/3 lies **7/12 = 0.5833333** (and between any two rationals another — ℚ dense; the integers have NO such between-ness: nothing integer lives strictly between 3 and 4). Floor/ceil quartet: **⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2** (floor goes DOWN, never toward zero — the classic trap). The powers-of-two census n = 0..10: **1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024**; 10 bits carry **1024** patterns, a byte **256 = 2⁸**. Decimal strings: 3 digits carry **1000** strings (000–999). The pixel grid: **1920 × 1080 = 2,073,600** pixels. Gauss: 1+2+⋯+100 = **5050**. π to 7dp = **3.1415927**. The handshake teaser: C(10,2) = **45**. The countable listing of ℤ: **0, 1, −1, 2, −2, ⋯, 5, −5** (11 terms — countable named forward to Set Theory). Sampling: 44.1 kHz for one second = **44,100** samples. Witnesses 24.7 °C vs the class census of 31. FOLD (chapter-umbrella): this lesson OPENS the book and chapter — the discrete viewpoint against the continuous shelf (Foundation Mathematics through Calculus own the continuum), the closing names the book's whole map (structures, algorithms, proofs).

## 3. STRUCTURE (Cengage-style)
(i) "Measuring versus Counting" — 24.7 °C against the class census of 31; between any two temperatures a third; no 30.5 students; both are number questions but only counting survives the word BETWEEN.
(ii) "The Number-Line Census" — ℕ ⊂ ℤ ⊂ ℚ; the density witness 7/12 = 0.5833333 (worked derivation: the average); the integer gap (nothing between 3 and 4); ℤ countable by the listing 0, 1, −1, 2, −2, ⋯ (countability named forward to Set Theory, kept honest); the book's universe: finite or countable.
(iii) "The Bridges: floor, ceiling and sampling" — ⌊x⌋ and ⌈x⌉ defined formally ("the floor of x is said to be … if …"); the quartet; the trap (floor rounds DOWN); the sampling grid 44,100; π = 3.1415927 as the approximation honesty.
(iv) "The Information Census" — bits: n bits carry 2ⁿ patterns (the census table n=0..10); the byte 256; the decimal-string contrast 10³ = 1000; the pixel grid 2,073,600 (the screen is FINITE); why computers are discrete at the bottom.
(v) "The Structures Ahead" — the book's continents named in one table (sets/relations; counting/recursion; graphs/trees; Boolean algebra/machines); the handshake teaser C(10,2) = 45; the Gauss 5050 story told ONCE.
(vi) "The exam shape and the map" — the exam callout (GATE CS + university course, L5, exam-style); the chapter-arc naming (1.2 logic, 1.3 sets/sequences, 1.4 proofs, 1.5 functions, 1.6 products).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, all code-computed SVG, viewBox 760, vivid palette EXACT hexes (ink #166534, mid #65a30d, green #16a34a, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels #fef3c7/#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5). Helpers prefixed `dm101` (dm101Txt, dm101Line, dm101Dot, dm101Arrow, dm101Badge, dm101Rect, dm101Svg); palette const named `dm101c`-style per-seat (NOT bare dm/fdm — cross-seat collision law), font const per-seat named (NOT bare fdm).
REQUIRED: F1 the two worlds side by side (a smooth thermometer curve vs a bar census of dots); F2 the nested sets ℕ ⊂ ℤ ⊂ ℚ; F3 the density picture (1/2 and 2/3 on a line with 7/12 marked between, and the integer gap 3–4 shown EMPTY beside it); F4 the staircase: the floor/ceil quartet on one number line; F5 the powers-of-two census (the 11-bar doubling chart 1→1024 true-to-scale); F6 the bit string census (the 8 = 2³ three-bit strings as a branching tree); F7 the pixel grid (the census callout 2,073,600); F8 the book map (the continents as stations on the spine). Solution figures: the density midpoint computation drawn; the floor/ceil quartet resolved on the negative side; the 2ⁿ doubling verified.

## 5. QUIZ (key [0,3,4,1,3] — PINNED 03413) — 5 items × 5 options; explains refute with pinned witnesses.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-array Cengage solutions, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE-CS register); L6 research-flavoured (e.g. the countability of ℤ argued from the listing).

## 7. LAWS — no carets in plain text (Unicode superscripts 2ⁿ, 2¹⁰); minus U+2212; formal definitions + Thus-lines; terms ≥ 8 (the discrete viewpoint, density, floor, ceiling, bit, byte, countable, the information census); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–11,000); cross-reference the shelf by book NAME; the sources render at the footer.

## 8. SELF-GATES (run; fix until ALL green)
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm101.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm101} = await import('./docs/research/dm-ch01-wip/part-dm101.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm101))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm101.ts` — empty.
Report: word count, body figures, solution figures, exercise census per level, quiz key, tsc result, pinned-number confirmation.
