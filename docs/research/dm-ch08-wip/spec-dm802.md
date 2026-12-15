# SPEC dm802 — Discrete Mathematics 8.2 "Gates and Combinational Circuits" (DM RUN 8, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch08-wip/part-dm802.ts`** — export `export const lessonDm802: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH08_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm8.py (dm802 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch07-wip/part-dm701.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-gates-and-combinational-circuits', number '8.2', title 'Gates and Combinational Circuits', concepts: ['the gate census — AND, OR, NOT, XOR, NAND, NOR', 'the half and full adders', 'the ripple carry', 'NAND completeness (the universal gate)', 'the multiplexer', 'combinational versus sequential (the honest door)'], prerequisites ['dm-boolean-expressions-and-their-algebra', 'dm-algorithms-as-objects'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm8.py's dm802 section MUST appear exactly
The gate census, each on the full input table (engine-verified): **AND (0,0->0; 0,1->0; 1,0->0; 1,1->1), OR (0,0->0; 0,1->1; 1,0->1; 1,1->1), NOT (0->1; 1->0), XOR (the inequality detector: 0,1->1; 1,0->1; 1,1->0), NAND (0,0->1; 0,1->1; 1,0->1; 1,1->0 — the universal gate), NOR (0,0->1; else 0)**; the half adder **(sum = x XOR y, carry = x AND y; the census 0+0 = 00, 0+1 and 1+0 = sum 1 carry 0, 1+1 = sum 0 carry 1; exactly 2 gates: one XOR, one AND)**; the full adder **(sum = x XOR y XOR cin; cout = (x AND y) OR (cin AND (x XOR y)); the five-gate census: 2 XOR, 2 AND, 1 OR — two half adders plus the OR; the eight-row arithmetic audit full(x, y, cin) = ((x+y+cin) % 2, (x+y+cin) // 2); 1+1+1 = 11 in binary)**; the ripple register **11 + 1 = 100 (three plus one is four)**; the NAND-completeness trio **(NOT x = x NAND x; x AND y = (x NAND y) NAND (x NAND y); x OR y = (x NAND x) NAND (y NAND y) — De Morgan in silicon, all engine-verified)**; the multiplexer **out = (s AND x) OR (NOT s AND y)**; the circuit duality.

## 3. STRUCTURE
(i) "From Algebra to Silicon" — the gate as the physical law (the Boolean operations drawn as circuit symbols); the gate census panel (six gates, six tables, engine-verified); the honest door named: this chapter owns COMBINATIONAL circuits (outputs = functions of inputs alone); the sequential world (memory, flip-flops, clocks) is Digital Logic Design's ground — cross-referenced by name.
(ii) "The Adders" — the half adder built from the algebra (the XOR/AND pair; the two-gate census; the four-row register); the full adder built from two halfs plus an OR (the five-gate census; the eight-row arithmetic audit; 1+1+1 = 11); the sum/carry split as the positional-notation engine; the adder as the ALU's atom (Computer Organization named).
(iii) "The Ripple Carry" — chaining adders: the two-bit register 11 + 1 = 100 walked bit by bit (the carry rippling through); the honest cost: the ripple delay (the longest carry chain — the complexity named without the timing theory, which is DLD's); the n-bit extrapolation.
(iv) "NAND Completeness" — the universal gate: NOT from x NAND x; AND from the double NAND; OR from the two self-NANDs (each construction engine-verified on all inputs); De Morgan in silicon (the OR construction IS De Morgan); why the world builds from NAND (the transistor economics — one gate type to fabricate); the NOR mirror named.
(v) "The Multiplexer and the Data Path" — the 2-to-1 mux out = (s AND x) OR (NOT s AND y) (engine-verified); the decoder named; the gate-count census; the abstraction ladder (gates -> adders -> datapaths -> processors — Computer Organization's ladder named).
(vi) "The exam shape" — the GATE CS callout (gate-table reading, the adder outputs on given inputs, the NAND-construction item — L4/L5); the chapter arc naming (8.3 the minimization — fewer gates, same function).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm802c`/`f802`.
REQUIRED: F1 the six-gate census panel (symbols + tables); F2 the half adder circuit with its four-row register; F3 the full adder circuit (two halfs + OR) with the eight-row audit; F4 the ripple register 11 + 1 = 100 (the carry rippling bit by bit); F5 the NAND-completeness trio (the three constructions drawn as circuits); F6 the multiplexer drawn with its selector equation; F7 the gate-count census table-figure; F8 the abstraction ladder (gates to processors). Solution figures: a full-adder output on given inputs; a NAND construction of a new expression; a ripple walk on a new two-bit register.

## 5. QUIZ (key [0,1,3,3,2] — PINNED 01332) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the full adder's sum and carry formulas correct by the eight-row audit and by the algebra; prove NAND completeness formally — the three constructions as algebraic identities).

## 7. LAWS — Unicode superscripts in plain text (no carets); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (logic gate, the six gates, half adder, full adder, ripple carry, combinational circuit, multiplexer, the universal gate); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors (no raw < or > in SVG text); eaten-latex clean; quiz key exactly 0, 1, 3, 3, 2. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
