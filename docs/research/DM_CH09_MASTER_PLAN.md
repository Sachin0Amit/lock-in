# DISCRETE MATHEMATICS — CHAPTER 9 MASTER PLAN (DM RUN 9, maths lane — the owner's whole-book directive)

Models of Computation (slug `models-of-computation`), the NINTH chapter — Rosen's closing arc given its own room. THREE seats (the book.ts spine: 'Languages and Grammars' / 'Finite-State Machines with Output' / 'Finite-State Machines without Output and Language Recognition'), one agent per lesson, at most TWO at a time; THE SHELTER LAW IS ABSOLUTE: PUSH EVERY SEAT THE MOMENT IT LANDS. The no-duplication contract: Theory of Computation (CS shelf) owns the Turing ground and the proofs; this chapter owns the discrete meeting — the languages, the machines, the hierarchy — with Turing named forward to Theory of Computation and Mathematical Logic's computability chapter.

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 9.1 | dm-languages-and-grammars | 9.1 | Languages and Grammars | 01343 | [0,1,3,4,3] |
| 9.2 | dm-finite-state-machines-with-output | 9.2 | Finite-State Machines with Output | 01344 | [0,1,3,4,4] |
| 9.3 | dm-finite-state-machines-without-output | 9.3 | Finite-State Machines without Output and Language Recognition | 01413 | [0,1,4,1,3] |

All three keys from the ONE-REPEAT class, free against the live 908-lesson registry (583+ distinct banked keys), pairwise distinct (census probe 2026-12-15).

## Reference ground (SOURCE_LOG rows dm-ch01-rosen-8e-scope + dm-ch01-web-ground — the standing rows)

Rosen 8e ch. 13 'Modeling Computation' as SCOPE register only (languages and grammars, finite-state machines with output, language recognition, Turing machines named); the GATE CS register (regular languages and Kleene's theorem are GATE CS ground — the exam shapes priced L4/L5); the siblings — Theory of Computation (owns the Turing ground), Mathematical Logic (owns computability), Data Structures (the parser/lexer doorstep), Digital Logic Design (the state machine as sequential circuit — cross-referenced).

## The spine world (engine-pinned: scripts/pins_dm9.py — 38 checks ALL GREEN)

dm901: the grammar G1 S -> 0S1 | 01 deriving 0^n 1^n (01, 0011, 000111 — the unique parse per n, the derivation census); the grammar G2 S -> aSb | bSa | SS | ε deriving the balanced world (ab, ba, abab, abba, baab, baba, aabb, bbaa engine-enumerated; aa, bb, aba, abb refused); the Chomsky hierarchy (types 0-3, the strict inclusions, the witness pair 0^n 1^n context-free-not-regular and a^n b^n c^n named forward); the regular register 0*1* with its type-3 grammar; ambiguity named (the compiler's warning).

dm902: the pinned Mealy machine — two states A (even 0s), B (odd 0s), output 1 exactly on the transition into odd; the runs 0 -> B/1, 1010 -> A/0100 (the full four-transition trace), 1001000 -> B/0100101; the Moore contrast (the same register in Moore form: 1010 gives 00110 — one more output, the initial state's); the unit-delay register (1011 -> 0101); the vending machine named; the FSM-as-transducer census (Mealy: |output| = |input|; Moore: +1); the state-diagram census.

dm903: the pinned recognizer — binary strings divisible by 3 (states S0/S1/S2, accept S0): 0 accepts, 1/10 reject, 11/110/1001 accept, 111 rejects; the engine audit over all 512 words up to length 9; Kleene's theorem named; the pumping lemma named (0^n 1^n the classic witness); the NFA named (the subset construction — CS shelf ground); the empty string accepted (0 divisible by 3); the minimal-machine census; the Turing doorstep (the unbounded tape — named forward to Theory of Computation and Mathematical Logic).

## The gates (per seat, then chapter)

Pins 38/38 pre-prose; per-seat: tsc scoped (tsconfig.dm-ch09 pattern), words >= 8,000 REAL, SVG XML audit 0 errors, eaten-latex clean, quiz key exact, exercise ladder L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15 with steps-arrays and >= 3 solution figures each. Chapter close: assemble_dm9 -> ch-09.ts + book.ts swap + the v-dm901 harness + scoped tsc 0 + eslint 0 + the SVG audit grown for ch-09 + lib:pack + lib:check + routes 200. PUSH WITH THE PAT AT EVERY STAGE.

## House laws (the standing register)

Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; SVG text plain labels only, no raw $, no carets, no raw < or > (escape as &lt; &gt;), minus U+2212; disjoint helper families per seat (dm901c/f901, dm902c/f902, dm903c/f903); staged saves with the append-marker protocol (>= 4 saves per seat); formal definitions + Thus-lines; terms >= 8; formula cards 5-6; >= 2 tables; the Cengage furniture; prerequisites + sources pinned; the no-duplication contract.
