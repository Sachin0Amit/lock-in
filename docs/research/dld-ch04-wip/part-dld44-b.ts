import type { Block } from '../../../src/data/library/types'
import { dld44GrayRingsSvg } from './part-dld44-a'

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part B: the MIDDLE third — the reverse excess-3→BCD converter (this
 * book's own addition), the binary↔Gray XOR chains, and the adjacency
 * census with its ring figure.
 * ===================================================================== */

export const blocks44b: Block[] = [
  {
    kind: 'heading',
    text: 'The reverse direction: excess-3 to BCD',
  },
  {
    kind: 'para',
    text: "Every converter begs a question the classic reference leaves unanswered: what does the translation look like in the other direction? A receiver that stores excess-3 and must display BCD, or hand BCD to a neighboring unit, needs the reverse map — and the honest answer is that the reverse converter is not the same circuit read backwards. It is a fresh design with its own truth table, its own maps, and — the interesting part — its own don't-care freedom. The classic chapter works only the forward direction; this section works the reverse, because the comparison is where the understanding lives.",
  },
  {
    kind: 'para',
    text: "Write the reverse specification. The inputs are now the excess-3 word, carried on variables w, x, y, z (w the most significant bit), and the outputs are the BCD digit A, B, C, D. The care inputs are the ten legal excess-3 words 0011 through 1100 — minterms 3 through 12 — because those, and only those, are the words the code produces. The other six four-bit words are this design's don't-cares: 0000, 0001 and 0010 lie below the excess-3 range, and 1101, 1110, 1111 lie above it. Compare that with the forward design, whose don't-cares were 1010…1111 — a different six, overlapping the reverse set only in 1101, 1110 and 1111.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two codes, three fates for sixteen words',
    text: "Lay the two legality sets side by side. Seven words — 0011 through 1001 — are legal in both codes, being at once BCD digits 3…9 and excess-3 digits 0…6, so they are care rows in both designs. Six words are legal in exactly one code: 0000, 0001, 0010 are BCD-only, and 1010, 1011, 1100 are excess-3-only — care rows in one converter, don't-cares in the other. The last three words — 1101, 1110, 1111 — are legal in neither code, don't-cares in both designs. Sixteen words, three fates; the picture is worth drawing once and remembering.",
  },
  {
    kind: 'table',
    caption: 'The reverse table, engine-pinned row by row: each excess-3 input word maps to the BCD digit that is word − 3.',
    head: ['w', 'x', 'y', 'z', 'digit', 'A', 'B', 'C', 'D'],
    rows: [
      ['0', '0', '1', '1', '0', '0', '0', '0', '0'],
      ['0', '1', '0', '0', '1', '0', '0', '0', '1'],
      ['0', '1', '0', '1', '2', '0', '0', '1', '0'],
      ['0', '1', '1', '0', '3', '0', '0', '1', '1'],
      ['0', '1', '1', '1', '4', '0', '1', '0', '0'],
      ['1', '0', '0', '0', '5', '0', '1', '0', '1'],
      ['1', '0', '0', '1', '6', '0', '1', '1', '0'],
      ['1', '0', '1', '0', '7', '0', '1', '1', '1'],
      ['1', '0', '1', '1', '8', '1', '0', '0', '0'],
      ['1', '1', '0', '0', '9', '1', '0', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The reverse table is the forward table read upside down — input 0011 maps to output 0000, input 1100 to output 1001 — because excess-3 minus 3 is the digit. Reading the output columns gives four new ones lists: A carries 1s at the inputs [11, 12]; B at [7, 8, 9, 10]; C at [5, 6, 9, 10]; D at [4, 6, 8, 10, 12]. Four maps again, but now the X's sit in the top-left corner cells 0, 1, 2 and the bottom rows 13, 14, 15 — a visibly different freedom from the forward quartet's uniform bottom block, and the proofs of it are in the exercise set's map quartet.",
  },
  {
    kind: 'para',
    text: "The engine's minimal covers for the reverse direction: A = wyz + wx at 5 literals, B = x′z′ + x′y′ + xyz at 7, C = y′z + yz′ at 4, and D = z′ at 1 — every cover engine-verified over its care rows. And now the payoff: hold the two censuses side by side. Forward w, x, y, z cost 5, 7, 4, 1 literals; reverse A, B, C, D cost 5, 7, 4, 1. The same census, position by position — the two directions of translation price identically, which nobody would have dared to assume before checking.",
  },
  {
    kind: 'table',
    caption: "The reverse converter's four outputs: engine-pinned ones lists, minimal covers and literal counts — the forward census, exactly.",
    head: ['Output', 'Ones over excess-3 inputs', 'Engine-minimal cover', 'Literals'],
    rows: [
      ['A', '11, 12', 'wyz + wx', '5'],
      ['B', '7, 8, 9, 10', 'x′z′ + x′y′ + xyz', '7'],
      ['C', '5, 6, 9, 10', 'y′z + yz′', '4'],
      ['D', '4, 6, 8, 10, 12', 'z′', '1'],
    ],
  },
  {
    kind: 'formula',
    name: 'Excess-3 to BCD: the four minimal covers',
    latex: "A = wyz + wx \\qquad B = x'z' + x'y' + xyz \\qquad C = y'z + yz' \\qquad D = z'",
    note: "Engine-minimal over the ten care inputs 0011…1100; the literal census 5 + 7 + 4 + 1 mirrors the forward direction exactly.",
  },
  {
    kind: 'para',
    text: "The symmetry goes deeper than the count. The forward converter's cheapest output was z = D′ — the low input bit, complemented; the reverse converter's cheapest output is D = z′ — again the low input bit, complemented. Each direction's one-literal output is the complement of the other direction's low bit. The forward y = C′D′ + CD is the equivalence function of C and D; the reverse C = y′z + yz′ is the exclusive-OR of y and z — the two shapes that seat 4.5 will marry as a family. Even the expensive middles rhyme: x = B′D + B′C + BC′D′ forward, B = x′z′ + x′y′ + xyz reverse. The mirror reflects that both converters translate between the same two sets of ten words, so their information content — and roughly their circuit prices — must agree.",
  },
  {
    kind: 'para',
    text: "One caution keeps the symmetry honest: identical literal censuses do not mean identical circuits. The forward x cover and the reverse B cover cost 7 literals each, but they group different cells on different maps; the wires do not rhyme, only the invoices. Multiple-output sharing could shift either price — a designer allowed to share terms between B and C might beat the 7 + 4 split — but the engine's per-output minimums are the honest baseline, and both directions stand on it. The mirror is a census symmetry, not a wiring identity, and stating that plainly is the difference between admiring a coincidence and understanding one.",
  },
  {
    kind: 'heading',
    text: 'Binary and Gray: the XOR chains',
  },
  {
    kind: 'para',
    text: "The BCD↔excess-3 converters are general-purpose designs: four arbitrary-looking output functions, four maps, no structural shortcut. The binary↔Gray converters are the opposite extreme, and the reason sits in chapter 1's definition of the Gray code: successive code words differ in exactly one bit position. That property cannot be an accident of a lucky word list — it must be built into the encoding rule, and the rule that builds it is a chain of exclusive-ORs. Chapter 2 introduced ⊕ as the complement-friendly odd function of two variables; this is where it earns its keep as a machine instruction.",
  },
  {
    kind: 'para',
    text: "The binary-to-Gray rule, engine-verified on all 16 rows for four-bit words: G3 = B3, G2 = B3 ⊕ B2, G1 = B2 ⊕ B1, G0 = B1 ⊕ B0. The most significant Gray bit is simply passed through; every other Gray bit compares a binary bit with its left-hand neighbor. Compactly: the Gray word of n is n ⊕ (n shifted right one place) — the same rule at any bit width. Three XOR gates and one wire convert a four-bit binary word to Gray; no maps, no covers, no don't-cares. Some functions are born factored, and the honest response is to not factor them further.",
  },
  {
    kind: 'formula',
    name: 'Binary to Gray (4-bit)',
    latex: "G_3 = B_3 \\qquad G_2 = B_3 \\oplus B_2 \\qquad G_1 = B_2 \\oplus B_1 \\qquad G_0 = B_1 \\oplus B_0",
    note: "Engine-verified on all 16 rows; compactly, the Gray word of n is n XOR (n shifted right one place) — three XOR gates and a wire.",
  },
  {
    kind: 'table',
    caption: 'All sixteen binary↔Gray rows, engine-verified in both directions — read left to right for binary→Gray, right to left for Gray→binary.',
    head: ['Binary B3…B0', 'n', 'Gray G3…G0'],
    rows: [
      ['0000', '0', '0000'],
      ['0001', '1', '0001'],
      ['0010', '2', '0011'],
      ['0011', '3', '0010'],
      ['0100', '4', '0110'],
      ['0101', '5', '0111'],
      ['0110', '6', '0101'],
      ['0111', '7', '0100'],
      ['1000', '8', '1100'],
      ['1001', '9', '1101'],
      ['1010', '10', '1111'],
      ['1011', '11', '1110'],
      ['1100', '12', '1010'],
      ['1101', '13', '1011'],
      ['1110', '14', '1001'],
      ['1111', '15', '1000'],
    ],
  },
  {
    kind: 'para',
    text: "Reading the table left to right performs the forward conversion. Reading it right to left raises the reverse question, and the reverse chain is an accumulator: B3 = G3, B2 = B3 ⊕ G2, B1 = B2 ⊕ G1, B0 = B1 ⊕ G0. Each binary bit is the running XOR of the Gray bits from the top down — recover the top bit, then fold in one Gray bit at a time. The engine pins equality on all 16 rows, and the proof of correctness is a one-line unwinding: since G2 = B3 ⊕ B2, we have B2 = B3 ⊕ G2 once B3 is known; likewise down the chain, each recovered bit unlocks the next.",
  },
  {
    kind: 'formula',
    name: 'Gray to binary (4-bit)',
    latex: "B_3 = G_3 \\qquad B_2 = B_3 \\oplus G_2 \\qquad B_1 = B_2 \\oplus G_1 \\qquad B_0 = B_1 \\oplus G_0",
    note: "The accumulator pattern: each binary bit folds in one more Gray bit from the top; engine-verified on all 16 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Binary to Gray by the XOR chain',
    steps: [
      "Take the word $B = 1010$ and the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$.",
      "So, compute bit by bit: $G_3 = 1$, then $G_2 = 1 \\oplus 0 = 1$, then $G_1 = 0 \\oplus 1 = 1$, then $G_0 = 1 \\oplus 0 = 1$ — the Gray word is $1111$.",
      "Now, check it against the engine's 16-row table: the row $1010 \\to 1111$ is pinned there, so the chain and the table agree on this word as on all fifteen others.",
      "Check the neighbours too: in the Gray cycle the word $1111$ sits between $1101$ and $1110$, and each neighbour differs from it in exactly one bit — the adjacency property doing its job in the wild.",
      "Hence the whole converter is three XOR gates and a wire — $G_3$ is $B_3$ passed straight through — and the reverse direction is the same three gates re-chained as an accumulator.",
    ],
    answer: 'Gray(1010) = 1111, with cycle neighbours 1101 and 1110 at one bit each — three XORs and a wire',
  },
  {
    kind: 'para',
    text: "Why would anyone want this code? Count what a counter does. Step a four-bit register through natural binary from 0000 upward and watch the bits: sixteen cyclic transitions, counting the wrap from 1111 back to 0000, and the bits flip in mixed handfuls. The engine's census: only 8 of the 16 transitions flip exactly one bit — the even-to-odd steps. Four transitions flip two bits, two flip three bits, and two flip all four: the step 0111→1000 and the wrap 1111→0000. A physical encoder — brushes on a commutator segment, optical slots on a disk — whose position is read off as raw binary would chatter through every intermediate combination on those wide flips, and a controller sampling mid-transition could read a word that belongs to neither endpoint.",
  },
  {
    kind: 'para',
    text: "Now count the Gray cycle. Order the sixteen words as the Gray column of the table reads them — 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000 — and every one of the sixteen cyclic steps flips exactly one bit: the census is 16 of 16. That single-bit property is not a lucky inspection of sixteen pairs; it is a theorem of the XOR chain, and it deserves a proof rather than a spot check.",
  },
  {
    kind: 'table',
    caption: 'The adjacency census: bits flipped per cyclic step — Gray 16 of 16 single-bit; natural binary 8 of 16, with the two all-four transitions pinned.',
    head: ['Bits flipped per step', 'Cyclic steps (of 16)', 'Which binary steps'],
    rows: [
      ['exactly 1 bit', '8', '0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13, 14→15'],
      ['exactly 2 bits', '4', '1→2, 5→6, 9→10, 13→14'],
      ['exactly 3 bits', '2', '3→4, 11→12'],
      ['all 4 bits', '2', '0111→1000, and the wrap 1111→0000'],
    ],
  },
  {
    kind: 'derivation',
    title: 'Why the Gray chain steps exactly one bit',
    statement: 'Incrementing a binary word moves its Gray image by exactly one bit — including the 1111→0000 wrap.',
    steps: [
      {
        label: 'Where the flip lands',
        formula: 'n \\to n + 1',
        explanation: "When a binary word increments, let k be the position of its lowest 0-bit: bits 0 through k−1 were all 1 and fall to 0, bit k rises to 1, and every bit above k stands completely still.",
      },
      {
        label: 'Both or neither, below k',
        formula: "G_j = B_{j+1} \\oplus B_j \\quad (j < k)",
        explanation: "For every j below k, both operands $B_{j+1}$ and $B_j$ lie inside the flipped block, and XOR of two complemented bits keeps its value — $(x' \\oplus y') = x \\oplus y$ — so those Gray bits hold still.",
      },
      {
        label: 'The lone flip at k',
        formula: "G_k = B_{k+1} \\oplus B_k",
        explanation: "At position k the upper operand $B_{k+1}$ stands still while $B_k$ flips, so $G_k$ flips; and for every j above k neither operand moves at all. Exactly one Gray bit changes.",
      },
      {
        label: 'The wrap',
        formula: '1111 \\to 0000',
        explanation: "At the wrap every binary bit flips at once. $G_0$ through $G_2$ each see both operands flip and hold their value; $G_3 = B_3$ has no upper partner and flips alone — Gray 1000 steps to 0000, again one bit.",
      },
    ],
    result: 'Every cyclic step of the binary count — all sixteen of them, wrap included — moves the Gray word by exactly one bit: the 16-of-16 census, engine-verified.',
  },
  {
    kind: 'figure',
    caption: 'Two cycles of sixteen words. Left: the Gray cycle — every one of the 16 steps (edges) flips exactly one bit, so all edges are green. Right: the natural binary cycle — 8 of 16 steps flip one bit (green), four flip two (amber), two flip three (red), and the two purple steps flip all four: 0111→1000 and the wrap 1111→0000.',
    svg: dld44GrayRingsSvg(),
  },
  {
    kind: 'para',
    text: "The engineering story follows straight from the census. An encoder disk cut in Gray code presents its sensor array with words that never differ by more than one bit between neighboring positions, so a read taken mid-transition can be wrong in at most that one undecided bit — never garbled across four positions at once, as raw binary would be at the 0111→1000 boundary. That is why shaft encoders speak Gray, and why asynchronous interfaces that must cross clock domains hand over Gray-coded counters. And there is a quieter family tie: the Karnaugh maps of chapter 3 label their rows and columns in Gray order precisely so that adjacent cells differ in one variable — the map's whole grouping law is this adjacency property wearing a pedagogical hat.",
  },
  {
    kind: 'para',
    text: "The Gray converters also close an exclusive-OR family album that this chapter has been filling page by page. Chapter 2 built XOR from four NAND gates; chapter 3's map cells owed their adjacency to Gray ordering; seat 4.2's sum bits were XORs of the operand bits; seat 4.3's Booth rule tested a bit pair with XOR logic; and now an entire converter family is three XOR gates and a wire. Seat 4.5 gathers the family properly — parity, the odd function, equality detection and the controlled inverter — and the Gray chain will sit in the reunion photograph. For now, note the census: XOR has stopped being a curiosity and started being a workload.",
  },
]
