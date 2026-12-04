import type { Block } from '../../../src/data/library/types'
import { dld43BoothMachineSvg } from './part-dld43-a'

/**
 * Digital Logic Design 4.3 — Multiplication and Division: the
 * Shift-and-Add Discipline. Part B: the middle third — Booth's signed
 * reading: the pair rule, the string census, the two engine-pinned
 * traces, and the no-sign-correction theorem. Every numeric claim is
 * engine-pinned in docs/research/dld-ch04-wip/pins-dld4.txt.
 */

export const blocks43b: Block[] = [
  { kind: 'heading', text: "Booth's Signed Reading" },

  {
    kind: 'para',
    text: "Run the unsigned machine on a signed multiplier and it quietly multiplies by the wrong number. Take the four-bit word $1101$: to the arithmetic of chapter 1.3 it is $-3$ — the sign bit carries weight $-8$, not $+8$ — but to the unsigned machine it is thirteen, and a product computed from thirteen is not a product computed from negative three. One repair is brute force: work with magnitudes, multiply unsigned, then inspect the operand signs and complement the product when they disagree. It works, and it wastes the closing effort. The repair that ships in real hardware is cleverer: Andrew Booth's recoding, which reads the multiplier in pairs of bits and produces two's-complement products that are correct as they stand, with no correction pass at all.",
  },
  {
    kind: 'para',
    text: "Booth's control looks at two bits instead of one: the multiplier's current least significant bit $Q_0$, and a one-bit latch $Q_{-1}$ that sits logically just to its right and holds the bit the machine examined one cycle ago. The latch is initialized to 0 — as if an imaginary 0 sat to the right of the multiplier's LSB — and thereafter it simply trails $Q$. The pair $(Q_0, Q_{-1})$ tells the control where it stands inside the multiplier's runs of ones and zeros. Equal bits mean no boundary was crossed, so nothing is owed and the cycle is a pure shift. Unequal bits mean a run's edge just went past, and the recoding collects the whole run's cost in exactly two payments.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "The pair rule",
    text: "Booth's control reads two bits: the multiplier's LSB $Q_0$ and the latch $Q_{-1}$, initialized to 0. The pair $(0,0)$ or $(1,1)$ — no boundary — shifts only. The pair $(1,0)$ — a run's bottom — fires $A \\leftarrow A - B$. The pair $(0,1)$ — a run's top — fires $A \\leftarrow A + B$. Every cycle then closes with one arithmetic shift right of the triple $[A \\,|\\, Q \\,|\\, Q_{-1}]$, the sign bit of $A$ repeating into itself.",
  },
  {
    kind: 'table',
    caption: "Booth's pair rule on $(Q_0, Q_{-1})$ — the engine-pinned decision table that drives every cycle.",
    head: ["Pair $(Q_0, Q_{-1})$", "Reading", "Action"],
    rows: [
      ["$0\\,0$", "inside a run of 0s", "shift only"],
      ["$0\\,1$", "a run's top", "$A \\leftarrow A + B$"],
      ["$1\\,0$", "a run's bottom", "$A \\leftarrow A - B$"],
      ["$1\\,1$", "inside a run of 1s", "shift only"],
    ],
  },
  {
    kind: 'figure',
    caption: "The Booth register machine: the double register $[A \\,|\\, Q]$ with the latch $Q_{-1}$ on its right, the multiplicand $B$ feeding a single adder that serves both $A + B$ and $A - B$, and the pair rule driving every cycle. The violet arrows mark the arithmetic shift right — $A$'s LSB walks into $Q$, $Q$'s LSB into the latch, and $A$'s sign bit repeats.",
    svg: dld43BoothMachineSvg(),
  },
  {
    kind: 'para',
    text: "Pause on how small the decision hardware is, because it is a chapter 2 and chapter 3 story in miniature. The pair test reads two input bits, so its action table has exactly four rows — the four minterms of section 2.3 — and 'the bits differ' is precisely the exclusive-OR function of section 2.4, whose four-NAND construction you have already met and whose full family portrait seat 4.5 paints. Choosing between add, subtract and idle needs no map work beyond recognizing the two equal pairs as one case; a two-variable decode of the kind chapter 5 will formalize turns the pair into one of three control lines. The arithmetic sequence is the expensive part of Booth's machine; the brain driving it is nearly free.",
  },
  {
    kind: 'para',
    text: "Why pairs? Because runs of ones can be paid for at their edges. The census that makes Booth worthwhile is this: a run of $j$ consecutive ones would cost $j$ separate adds in the plain ladder — one per bit — but Booth charges each run exactly twice, once at each end. Reading LSB first, the machine meets a run at its bottom, where the pair goes $(1, 0)$: current bit 1, previous bit 0, so a subtract fires. It meets the same run's top later, where the pair goes $(0, 1)$: current bit 0, previous bit 1, so an add fires. Between those two edges the pair is $(1, 1)$ and the machine simply shifts, owing nothing. The engine's string census states it exactly: Booth reads a run of $j$ ones as $+2^{k}$ at its top and $-2^{m}$ at its bottom — at most one add per run instead of $j$ adds.",
  },
  {
    kind: 'derivation',
    title: "Why one subtract and one add suffice",
    statement: "A run of consecutive ones, anywhere in the multiplier, is arithmetically equal to one power of two minus another — so two register operations can stand in for as many adds as the run has bits.",
    steps: [
      {
        label: "Weigh the run",
        formula: "2^{m} + 2^{m+1} + \\cdots + 2^{k} \\;=\\; 2^{k+1} - 2^{m}",
        explanation: "A run of ones stretching from weight $2^{m}$ up to weight $2^{k}$ telescopes: each term is half its successor, so the whole run collapses to a single power above the run minus a single power at its base.",
      },
      {
        label: "Witness 0111",
        formula: "0111 \\;=\\; 1000 - 0001",
        explanation: "The first pinned witness: the run $0111$ is worth $7 = 8 - 1$. The run's top pays $+8$ and its bottom pays $-1$, so three adds collapse into one add and one subtract.",
      },
      {
        label: "Witness 01110",
        formula: "01110 \\;=\\; 10000 - 00010",
        explanation: "The second pinned witness: $14 = 16 - 2$. Slide the run up one weight and both payments slide with it — the top add lands at 16, the bottom subtract at 2.",
      },
      {
        label: "Count the work",
        explanation: "A run of $j$ ones costs $j$ adds in the plain ladder. Recoded, it costs one add at its top and one subtract at its bottom — at most one add per run instead of $j$ adds, wherever the run sits and however long it is.",
      },
    ],
    result: "Every run of ones is a $2^{k+1} - 2^{m}$ pair in disguise — the engine's reading $x0111x0 = x1000x0 - x0001x0$ — so Booth fires at most one add and one subtract per run.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: "Booth, 1951",
    text: "Andrew Donald Booth devised the recoding while building computers for X-ray crystallography work at Birkbeck College, London, and published it in 1951; the multiplication counts of crystallographic sums pushed him to make runs of ones cheap. The idea outlived its hardware — pair-rule multipliers and their radix-4 descendants, which examine three bits at a time, still ship in processors today.",
  },
  {
    kind: 'para',
    text: "Both flagship traces below run on four-bit registers, and the tables print register contents the way the engine pins them: as unsigned decimal readings of the bit patterns. A register holding $1101$ prints as 13 even when the arithmetic meaning is $-3$; the sign is never lost — it lives in the pattern — and the prose beside each table says which reading is intended. Each row shows the cycle's pair, the operation it fires, the register values carried into the cycle's closing shift ($A$, $Q$ before the arrow), and the values after that shift ($A'$, $Q'$, $Q_{-1}'$). Every number in both tables is engine-pinned; nothing is rounded, nothing is skipped.",
  },
  {
    kind: 'equation',
    latex: "A - B \\;=\\; A + B' + 1",
    note: "The subtract the pair rule fires is seat 4.2's adder–subtractor identity: complement the multiplicand, add one, add — one parallel adder serves both signs of arithmetic, which is why the register machine above shows a single ± box.",
  },
  {
    kind: 'para',
    text: "One register detail carries the sign, and it deserves its own paragraph: the shift that closes every Booth cycle is an arithmetic shift right, not a logical one. A logical shift feeds 0 into the vacated most significant bit; an arithmetic shift feeds the sign bit back into itself, so the pattern $1110$ shifts to $1111$ and stays negative. Lose that detail and negative partial products decay toward zero as they slide — the classic corrupted trace. The unsigned machine of the last section could afford a logical shift precisely because it never holds a negative pattern; Booth's machine cannot, and does not.",
  },
  {
    kind: 'example',
    title: "Illustration 2. Booth multiply (+3) × (+2)",
    steps: [
      "Take the machine as it loads: multiplicand $B = +3 = 0011$, multiplier $Q = +2 = 0010$, accumulator $A = 0$, latch $Q_{-1} = 0$ — four cycles ahead, and the multiplier's structure is a single run of one 1.",
      "Cycle 0 reads the pair $(Q_0, Q_{-1}) = (0, 0)$ — no boundary, no arithmetic: the shift alone takes $A = 0$, $Q = 2$ to $A' = 0$, $Q' = 1$, $Q_{-1}' = 0$.",
      "Cycle 1 reads $(1, 0)$ — the run's bottom, the subtract fires: $A \\leftarrow A - B = 0 - 3 = -3$, the pattern $1101$, printed as its unsigned reading 13; the shift closes the cycle at $A' = 14$, $Q' = 8$, $Q_{-1}' = 1$.",
      "Cycle 2 reads $(0, 1)$ — the run's top, the add fires: $A \\leftarrow A + B = 14 + 3 = 17$, which wraps to $0001 = 1$ in the four-bit register; the shift closes at $A' = 0$, $Q' = 12$, $Q_{-1}' = 0$.",
      "Cycle 3 reads $(0, 0)$ — shift only: $A' = 0$, $Q' = 6$, $Q_{-1}' = 0$, and the four multiplier bits are spent.",
      "Hence $[A:Q] = 0000\\,0110 = 00000110 = +6$, and indeed $3 \\times 2 = 6$: one subtract and one add did the entire run's work.",
    ],
    answer: "final $[A:Q] = 00000110 = +6$ — the pinned trace, cycle by cycle",
  },
  {
    kind: 'table',
    caption: "The pinned Booth trace for $(+3) \\times (+2)$. For the add and subtract cycles the left-hand register is the post-arithmetic, pre-shift value; the arrow closes each cycle's shift. Final $[A:Q] = 00000110 = +6$.",
    head: ["Cycle", "Pair", "Op", "$A \\to A'$", "$Q \\to Q'$", "$Q_{-1}'$"],
    rows: [
      ["0", "$(0,0)$", "shift", "$0 \\to 0$", "$2 \\to 1$", "0"],
      ["1", "$(1,0)$", "sub", "$13 \\to 14$", "$1 \\to 8$", "1"],
      ["2", "$(0,1)$", "add", "$1 \\to 0$", "$8 \\to 12$", "0"],
      ["3", "$(0,0)$", "shift", "$0 \\to 0$", "$12 \\to 6$", "0"],
    ],
  },
  {
    kind: 'para',
    text: "Check the arithmetic of the two non-trivial cycles against seat 4.2 before moving on. Cycle 1's subtract is $0 - 3 = -3$: in four-bit two's complement that is the pattern $1101$, printed 13, and the pinned complement identity of seat 4.2 — the two's complement of $0011$ is $1101$ — is the very same fact. Cycle 2's add is $14 + 3 = 17$, which wraps to $0001 = 1$ in a four-bit register: the machine works modulo 16 throughout, and the wrap is not an error but the register arithmetic doing its job. The closing shift of cycle 2 then slides $A$'s single 1 into the top of $Q$, and the pair finishes at $[A:Q] = 00000110 = +6$ — three times two, as promised.",
  },
  {
    kind: 'example',
    title: "Illustration 3. Booth multiply (−3) × (+2)",
    steps: [
      "Take the same multiplier $Q = +2 = 0010$ but a negative multiplicand: $B = -3 = 1101$ in two's complement — seat 4.2's pinned complement of $0011$ — with $A = 0$ and $Q_{-1} = 0$ as always.",
      "Cycle 0 reads $(0, 0)$ and shifts only — $A = 0$, $Q = 2$ becomes $A' = 0$, $Q' = 1$, $Q_{-1}' = 0$: so far the trace is letter-for-letter the positive one, because the pair test has not yet touched the multiplicand.",
      "Cycle 1 reads $(1, 0)$ — the subtract fires, but against a negative $B$: $A \\leftarrow A - B = 0 - (-3) = +3$, the pattern $0011$, printed 3; the shift closes at $A' = 1$, $Q' = 8$, $Q_{-1}' = 1$.",
      "Cycle 2 reads $(0, 1)$ — the add fires with the same negative $B$: $A \\leftarrow A + B = 1 + (-3) = -2$, the pattern $1110$, printed 14; the arithmetic shift repeats the sign as it slides, closing at $A' = 15$ — the pattern $1111$, which is $-1$ signed — with $Q' = 4$, $Q_{-1}' = 0$.",
      "Cycle 3 reads $(0, 0)$ — shift only, and the sign repeats again: $A' = 15$, $Q' = 10$, $Q_{-1}' = 0$.",
      "Hence $[A:Q] = 1111\\,1010 = 11111010$, which reads as $-6$ in two's complement — $(-3) \\times 2 = -6$, correct to the last bit, with no correction cycle anywhere in the trace.",
    ],
    answer: "final $[A:Q] = 11111010 = -6$ — no sign correction needed or performed",
  },
  {
    kind: 'table',
    caption: "The pinned Booth trace for $(-3) \\times (+2)$, same register conventions. The final word $11111010$ is the two's-complement encoding of $-6$ — reached directly, with no fix-up cycle.",
    head: ["Cycle", "Pair", "Op", "$A \\to A'$", "$Q \\to Q'$", "$Q_{-1}'$"],
    rows: [
      ["0", "$(0,0)$", "shift", "$0 \\to 0$", "$2 \\to 1$", "0"],
      ["1", "$(1,0)$", "sub", "$3 \\to 1$", "$1 \\to 8$", "1"],
      ["2", "$(0,1)$", "add", "$14 \\to 15$", "$8 \\to 4$", "0"],
      ["3", "$(0,0)$", "shift", "$15 \\to 15$", "$4 \\to 10$", "0"],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Booth needs no sign correction",
    text: "The pair rule computes correct two's-complement products with no final fix-up pass. The reason is algebraic: every add and subtract is performed in the same two's-complement register arithmetic as the operands, and the arithmetic shift right repeats $A$'s sign bit, so negative partial products stay negative as they slide. The negative flagship closes at $[A:Q] = 11111010 = -6$ directly. Contrast the magnitude-then-complement scheme, which must inspect the operand signs afterwards and patch the product — that is precisely the pass Booth deletes.",
  },
  {
    kind: 'para',
    text: "Set the two traces side by side and the discipline shows its shape. The pair sequences are identical — $(0,0)$, $(1,0)$, $(0,1)$, $(0,0)$ — because the multiplier is $+2 = 0010$ in both runs and the pair test reads only the multiplier's bits and the latch. The operations are therefore identical too: shift, subtract, add, shift. What differs is the value swept into $A$ at each arithmetic cycle, because the multiplicand changed sign — the subtract against $+3$ and the subtract against $-3$ land on complementary patterns, and the two adds mirror each other the same way — and the difference propagates into every later reading. The positive run closes at $00000110$; the negative run closes at $11111010$; both are correct two's-complement products, and neither spent a cycle on correction.",
  },
  {
    kind: 'para',
    text: "Two further engine witnesses extend the pattern, and the exercise set takes both up. Negating the multiplier instead of the multiplicand gives $(-3) \\times (-2)$: the engine certifies the final word $00000110 = +6$ — the same word as the positive flagship, reached from the opposite sign corner. A longer run structure comes from $(+5) \\times (+3)$, whose multiplier $0011$ is a single run of two ones: the engine certifies $00001111 = +15$. Four products, three sign combinations, one rule, zero corrections — that is the whole of Booth's promise.",
  },
]
