# SPEC dm401 — Discrete Mathematics 4.1 "The Pigeonhole Principle at Depth" (DM RUN 4, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch04-wip/part-dm401.ts`**
Export `export const lessonDm401: Lesson` — a complete TS lesson file, TypeScript-clean, in the house voice. **At least 4 STAGED SAVES** (palette + SVG helpers + opening sections ending with the append marker `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` just before `  ],\n}`; Edit-append later sections above the marker). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH04_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm4.py (the dm401 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch03-wip/part-dm301.ts (THE house sibling); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-the-pigeonhole-principle-at-depth', number '4.1', title 'The Pigeonhole Principle at Depth', concepts: ['the pigeonhole principle', 'the generalized pigeonhole', 'the divisibility theorem', 'Ramsey R(3,3)', 'the birthday census', 'the odd-part write'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'aa-the-fundamental-principle-of-counting'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm4.py's `dm401` section MUST appear exactly
The basics census: **13 people, 12 months → two share a birth month; 3 sock colours → 4 socks guarantee a pair; 367 people → shared birthday (365 days + Feb 29)**. The divisibility theorem: **any n + 1 from {1..2n} contain a divisible pair** — verified exhaustively at **n = 3** (any 4 from {1..6}) and **n = 4** (any 5 from {1..8}); the **odd-part write k = odd × 2ʲ** as the pigeonhole key (each of {1..2n} has an odd part among 1, 3, …, 2n − 1). Ramsey **R(3,3) = 6**: every 2-colouring of **K₆** has a monochromatic triangle (exhaustive check); **K₅** avoids. The unit-square theorem: **5 points → two within √2/2 = 0.7071068**. The birthday census: **23 people: P(no shared) = 0.4927028, P(shared) = 0.5072972** just past even; **22 people still under at 0.4756953**. The generalized law: **kn + 1 objects in n boxes force k + 1 in some box** (13 cards, 4 suits → 4 of some suit).

## 3. STRUCTURE
(i) "The Obvious Principle, Stated" — the formal statement (n + 1 objects into n boxes → some box holds ≥ 2); the proof by contradiction (all boxes ≤ 1 → at most n objects); the basics census run warm (13/12, 4/3, 367/366); the warn callout: the principle guarantees EXISTENCE, never tells you WHERE.
(ii) "The Generalized Form" — kn + 1 into n boxes → some box holds ≥ k + 1; the card register (13 cards → 4 of a suit); the ceiling form ⌈(kn+1)/n⌉ = k + 1.
(iii) "The Divisibility Theorem" — the theorem stated; the odd-part write k = odd × 2ʲ; each of {1..2n} carries an odd part among the n odd numbers → n + 1 chosen numbers → two share an odd part → the smaller divides the larger; the exhaustive witnesses at n = 3 and n = 4.
(iv) "Geometry and Friendship: the Square and K₆" — the unit square: 4 quadrants of side 1/2, 5 points → two in one quadrant → distance ≤ √2/2 = 0.7071068; Ramsey R(3,3) = 6: friends/strangers, the exhaustive K₆ argument (fix one person, 5 edges, 3 same colour, among those 3…), K₅ avoids; named forward to the Combinatorics book's Ramsey ground.
(v) "The Birthday Census" — 23 people: the complement computation P(no shared) = 365/365 × 364/365 × ⋯ × 343/365 = 0.4927028, so P(shared) = 0.5072972; 22 stays under at 0.4756953; the surprise priced honestly (the census asks about PAIRS: C(23,2) = 253 pairs).
(vi) "The exam shape" — the GATE CS callout (minimum guarantees, the generalized law, birthday-style complements — L5 exam-style); the chapter-arc naming (4.2 the overlap corrections, 4.3 the recurrences).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette exact hexes, helpers prefixed `dm401`, palette const `dm401c`, font const `f401`.
REQUIRED: F1 the n + 1 into n boxes machine; F2 the generalized kn + 1 form (the card register: 13 cards → 4 of a suit); F3 the odd-part write ladder (each number as odd × 2ʲ, two sharing an odd part joined); F4 the divisibility board ({1..6}, a chosen 4 highlighted, the divisible pair circled); F5 the unit square with 5 points and 4 quadrants (the close pair measured at ≤ 0.7071068); F6 the K₆ 2-colouring (a drawn K₆ with a monochromatic triangle highlighted; the K₅ escape inset); F7 the birthday complement curve (P(shared) rising past 0.5 between 22 and 23); F8 the principle census table-figure (which guarantees each pinned witness). Solution figures: a divisibility pair found; a quadrant pair measured; a birthday census re-run.

## 5. QUIZ (key [0,0,2,4,1] — PINNED 00241) — 5 items × 5 options; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-array solutions, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: minimum-guarantee items, generalized counts); L6 research-flavoured (e.g. prove the divisibility theorem in full by the odd-part pigeonhole; prove R(3,3) ≤ 6 by the argument and R(3,3) > 5 by the K₅ witness).

## 7. LAWS — no carets in plain text (Unicode; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings (the eaten-latex law); formal definitions + Thus-lines; terms ≥ 8 (the pigeonhole principle, the generalized pigeonhole, the odd-part write, the divisibility theorem, Ramsey number, the birthday census, the guarantee, the complement method); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch04-wip/part-dm401.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm401} = await import('/home/z/my-project/docs/research/dm-ch04-wip/part-dm401.ts'); const {countLessonWords} = await import('/home/z/my-project/src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm401))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch04-wip/part-dm401.ts` — empty.
4. SVG XML audit (svg_dump.ts + svg_audit_json.py) — zero parse errors.
5. Eaten-latex scan — clean.
Report: word count, body figures, solution figures, exercise census, quiz key, tsc result, pinned-number confirmation.
