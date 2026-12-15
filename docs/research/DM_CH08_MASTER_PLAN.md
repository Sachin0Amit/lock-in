# DISCRETE MATHEMATICS — CHAPTER 8 MASTER PLAN (DM RUN 8, maths lane — the owner's whole-book directive)

Boolean Algebra and Logic Circuits (slug `boolean-algebra-and-circuits`), the EIGHTH chapter of the discrete-mathematics book — the two-valued world, the computer-science doorstep in its most concrete form. THREE seats (the book.ts spine verbatim: 'Boolean Expressions and Their Algebra' / 'Gates and Combinational Circuits' / 'Boolean Algebra'), one authoring agent per lesson, launched at most TWO at a time (the standing law; the filesystem, not the report, is truth for timed-out seats). THE SHELTER LAW IS ABSOLUTE since RUN 7's disaster: PUSH EVERY SEAT THE MOMENT IT LANDS. The chapter carries the book's positioning contract: this is Mathematical Logic's propositional calculus wearing silicon — the logic shelf owns the proof theory, this chapter owns the algebra and the circuits; Digital Logic Design owns the hardware depth (cross-referenced, never re-taught).

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 8.1 | dm-boolean-expressions-and-their-algebra | 8.1 | Boolean Expressions and Their Algebra | 01233 | [0,1,2,3,3] |
| 8.2 | dm-gates-and-combinational-circuits | 8.2 | Gates and Combinational Circuits | 01332 | [0,1,3,3,2] |
| 8.3 | dm-boolean-algebra-minimization | 8.3 | Boolean Algebra: Minimization and the Karnaugh Map | 01341 | [0,1,3,4,1] |

All three keys from the ONE-REPEAT class, free against the live 905-lesson registry (583 distinct banked keys), pairwise distinct (census probe 2026-12-15).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 12 'Boolean Algebra' as SCOPE register only (Boolean functions and expressions, the identities, duality, the Boolean sum/product/complement; logic gates, combinatorial circuits, minimization via Karnaugh maps) + the GATE CS register (digital logic is a heavyweight GATE family — the exam shapes priced L4/L5); the library's own siblings — Mathematical Logic (owns the propositional proof theory — cross-referenced by name), Digital Logic Design (owns the hardware: timing, flip-flops, sequential circuits — named as the next door), Set Theory (the powerset algebra named), Computer Organization (the adder as the ALU's atom).

## The spine world (engine-pinned: scripts/pins_dm8.py — 61 checks ALL GREEN)

dm801: the law census verified exhaustively — identity, domination, idempotent, complement, commutative, associative, BOTH distributive laws (the algebra's signature), absorption both ways, De Morgan both directions, double negation (involution named); the pinned reduction x AND (NOT x OR y) = x AND y; the pinned three-variable F = (x OR y) AND z with its eight-row truth table (engine: 0,0,0,1,0,1,0,1 — minterms 3, 5, 7) and its three-minterm nine-literal DNF; the 8-triple input census for three variables; the duality principle; the two atoms; the bit census (0 and 1 as false and true, never numbers).

dm802: the gate census — AND, OR, NOT, XOR, NAND, NOR each on the full input table (engine-verified); the half adder (sum = XOR, carry = AND; the 2-gate census) and its four-row register; the full adder (sum = x XOR y XOR cin, cout = xy OR cin(x XOR y); the 5-gate census; the eight-row arithmetic audit full(x,y,c) = (sum, cout) = ((x+y+c)%2, (x+y+c)//2)); the ripple register 11 + 1 = 100 (three plus one is four); the NAND-completeness trio (NOT from x NAND x, AND from double NAND, OR from NAND NANDs — De Morgan in silicon, all engine-verified); the multiplexer out = (s AND x) OR (NOT s AND y); the circuit duality.

dm803: the consensus theorem xy + x'z + yz = xy + x'z (engine over all 8); the pinned quad m(1, 3, 5, 7) = z — four minterms, 12 literals, collapsing to ONE literal; the majority function m(3, 5, 6, 7) with its minimal DNF xy + xz + yz (three terms, six literals) — the engine's exhaustive minimization (7 implicants: the three 2-literal primes plus four minterms; minimum-literal DNF = 6, minimum term count = 3, both engine-verified); the K-map structure censuses (the 4-cell and 16-cell maps, the Gray-code axes, the powers-of-two groups, the wrap-around); the abstract algebra (the two-element Boolean algebra as THE building block, the powerset correspondence, the 2, 4, 8, 16 element census, Stone's representation theorem named).

## The gates (per seat, then chapter)

Pins 61/61 pre-prose (done, this file's engine); per-seat: tsc scoped (tsconfig.dm-ch08 pattern), words ≥ 8,000 REAL (countLessonWords), SVG XML audit 0 errors, eaten-latex clean, quiz key exact, exercise ladder L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15 with steps-arrays and ≥ 3 solution figures each. Chapter close: assemble_dm8 -> ch-08.ts + book.ts swap + the v-dm801 harness + scoped tsc 0 + eslint 0 + the SVG audit grown for ch-08 + lib:pack + lib:check + routes 200. PUSH WITH THE PAT AT EVERY STAGE — the shelter law is absolute.

## House laws (the standing register)

Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; SVG text plain labels only, no raw $, no carets, no raw < or > (escape as &lt; &gt;), minus U+2212; disjoint helper families per seat (dm801c/f801, dm802c/f802, dm803c/f803); staged saves with the append-marker protocol (≥ 4 saves per seat); formal definitions + Thus-lines; terms ≥ 8; formula cards 5–6; ≥ 2 tables; the Cengage furniture; prerequisites + sources pinned; the no-duplication contract (Mathematical Logic and Digital Logic Design cross-referenced by name, never re-taught).
