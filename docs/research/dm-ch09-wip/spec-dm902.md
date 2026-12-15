# SPEC dm902 — Discrete Mathematics 9.2 "Finite-State Machines with Output" (DM RUN 9, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch09-wip/part-dm902.ts`** — export `export const lessonDm902: Lesson`, >= 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH09_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm9.py (dm902 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch08-wip/part-dm801.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-finite-state-machines-with-output', number '9.2', title 'Finite-State Machines with Output', concepts: ['the finite-state machine as a transducer', 'Mealy machines — output on transitions', 'Moore machines — output on states', 'the state diagram', 'the unit-delay register', 'the vending-machine register'], prerequisites ['dm-languages-and-grammars', 'dm-gates-and-combinational-circuits'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25-45 words.

## 2. THE ENGINE — every pinned number in pins_dm9.py's dm902 section MUST appear exactly
**The pinned Mealy machine: two states A (even 0s), B (odd 0s); output 1 exactly on the transition into odd** — **run 0 -> state B, output 1; run 1010 -> state A, outputs 0100 (the four-transition trace written out: 1: A->A out 0, 0: A->B out 1, 1: B->B out 0, 0: B->A out 0); run 1001000 -> state B, outputs 0100101**; **the Moore twin: same two states, output on entry — 1010 gives 00110 (the initial state's 0, then 0, 1, 1, 0)**; **the unit-delay register: 1011 -> 0101 (echoes each bit one step late, leading 0)**; **the vending machine named (the textbook Mealy: coins in, change out)**; **the transducer census: Mealy |output| = |input|; Moore |output| = |input| + 1**; **the state-diagram census: two circles, four arrows, each arrow labelled in/out**.

## 3. STRUCTURE
(i) "The Machine as a Transducer" — the finite-state machine with output defined (states, input alphabet, output alphabet, transition function, output function); the transducer census (string in -> string out); 8.2's combinational circuits recalled (gates: memoryless; the FSM: one bit of memory — Digital Logic Design's flip-flop named as the hardware mirror).
(ii) "The Mealy Machine" — output on transitions; the pinned two-state register introduced and drawn; the three runs traced fully (0; 1010 with all four transitions; 1001000 with the 0100101 output tape); the state-diagram census.
(iii) "The Moore Machine" — output on states (entry); the same register in Moore form (the 00110 trace); the +1 output census; the Mealy/Moore conversion named (either form simulates the other).
(iv) "The Unit-Delay Register" — the one-bit-memory application: 1011 -> 0101; why a machine with finitely many states CAN delay one step but not remember an unbounded past (the 9.3 wall previewed).
(v) "The Vending Machine and the Model Census" — the textbook register (coins in, change out, the states as credit levels); the model census table (elevator controllers, traffic lights, protocol handlers — each a row); the honest door: output machines compute FUNCTIONS, not languages — recognition is 9.3's business.
(vi) "The exam shape" — the GATE CS callout (trace-the-machine items: given a state diagram and input, the output tape; the Mealy/Moore distinction — L4/L5); the chapter arc naming.

## 4. FIGURES — >= 8 BODY + >= 3 SOLUTION, viewBox 760, exact palette, helpers `dm902c`/`f902`.
REQUIRED: F1 the pinned Mealy state diagram (two circles, four labelled arrows); F2 the 1010 trace (the four transitions drawn as a walk with the output tape); F3 the 1001000 trace (the seven-transition table); F4 the Moore twin's diagram (output labels inside the states); F5 the Moore 00110 trace; F6 the unit-delay register (the one-bit memory drawn); F7 the vending machine diagram; F8 the Mealy-vs-Moore comparison panel. Solution figures: a new input traced on the pinned machine; a new machine (three states) read; a Moore-form conversion.

## 5. QUIZ (key [0,1,3,4,4] — PINNED 01344) — 5 x 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, >= 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the pinned Mealy machine outputs 1 exactly on the odd-numbered 0s, by induction on the input length; prove the Mealy/Moore equivalence — each simulates the other with a bounded state change).

## 7. LAWS — Unicode superscripts in plain text (no carets); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms >= 8 (finite-state machine, Mealy machine, Moore machine, state diagram, transducer, transition function, output function, the unit delay); formula cards 5-6; >= 2 tables; word floor >= 8,000 REAL (aim 9,000-12,000).

## 8. SELF-GATES — tsc exit 0; words >= 8000; placeholder grep empty; SVG XML audit zero errors (no raw < or > in SVG text); eaten-latex clean; quiz key exactly 0, 1, 3, 4, 4. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
