import type { Block } from '../../../src/data/library/types'
import { dld45EqualitySvg, dld45ParityTreeSvg } from './part-dld45-a'

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part B: the odd function, parity, the equality detector (middle)   */
/* ------------------------------------------------------------------ */

export const blocks45b: Block[] = [
  {
    kind: 'heading',
    text: 'The Odd Function: Eight Words of Sixteen',
  },
  {
    kind: 'para',
    text: "Feed an exclusive-OR tree more than two inputs and a pattern appears that deserves its own name. Watch the output as the inputs arrive one at a time: each new 1 toggles the running value, and each new 0 leaves it alone — that is the complement law and the null law doing shift work. When the last input has been absorbed, the output is 1 exactly when the input word contains an odd number of 1s. A function with that property is called an odd function; its complement, which fires on even-weight words, is the even function. For four inputs the engine census is exact: of the sixteen 4-bit words, exactly eight — the odd-weight ones — drive $A \\oplus B \\oplus C \\oplus D$ to 1.",
  },
  {
    kind: 'equation',
    latex: 'F = A \\oplus B \\oplus C \\oplus D',
    note: "The odd function on four inputs: 1 exactly on the eight odd-weight words — indices 1, 2, 4, 7, 8, 11, 13, 14 — and 0 on the other eight.",
  },
  {
    kind: 'derivation',
    title: 'Why an n-input exclusive-OR is the odd function',
    statement: "Show that a tree of exclusive-OR gates over n inputs fires exactly on words of odd weight.",
    steps: [
      {
        label: 'Two inputs first',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The disagreement form fires on 01 and 10 — the two weight-1 words; the weight-0 word 00 and the weight-2 word 11 stay dark.",
      },
      {
        label: 'Extend by one input',
        formula: "(x \\oplus y) \\oplus z",
        explanation: "By associativity, growing the tree by one input just XORs the previous output with the new bit — no regrouping is ever needed.",
      },
      {
        label: 'Watch the toggle',
        formula: "F \\oplus 0 = F, \\qquad F \\oplus 1 = F'",
        explanation: "The null and complement laws do all the work: a 0 input preserves the running value, a 1 input flips it.",
      },
      {
        label: 'Count the flips',
        formula: "\\text{output} = \\text{weight} \\bmod 2",
        explanation: "Starting from 0, each 1 in the word flips the running value exactly once, so the output ends on 1 precisely when the number of flips — the weight — is odd.",
      },
    ],
    result: "An $n$-input exclusive-OR is the odd function: output 1 exactly on odd-weight words. For four inputs the census is pinned — eight of the sixteen words, indices 1, 2, 4, 7, 8, 11, 13, 14.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-input parity tree: three two-input XOR gates in the tree shape. The word 1011 flows left to right — the top gate computes $1 \\oplus 0 = 1$, the bottom gate $1 \\oplus 1 = 0$, and the output gate $1 \\oplus 0 = 1$. Three 1s in, odd weight, output 1; exactly eight of the sixteen words end this way.",
    svg: dld45ParityTreeSvg(),
  },
  {
    kind: 'para',
    text: "Read the drawing from the inputs. The word 1011 arrives; the top gate takes $A$ and $B$ and produces $1 \\oplus 0 = 1$; the bottom gate takes $C$ and $D$ and produces $1 \\oplus 1 = 0$; the output gate combines $1 \\oplus 0 = 1$. The tree shape matters only for speed: two gates work in parallel and the third waits on both, so a four-input word is judged in two gate levels, while a straight chain of the same three gates — 4.2's full-adder sum $S = x \\oplus y \\oplus z$ is exactly a three-input chain — needs one level per extra input. Associativity guarantees that the two drawings compute the same function; only the stopwatch can tell them apart.",
  },
  {
    kind: 'para',
    text: "The tree also explains a coincidence you met in 4.2. The full adder's sum column 0, 1, 1, 0, 1, 0, 0, 1 is the odd function on three variables in disguise: read the eight rows as 3-bit words and the 1s sit exactly on 001, 010, 100 and 111 — the four odd-weight words, $\\Sigma(1, 2, 4, 7)$ in 2.3's notation. That is no accident. A sum bit answers the question 'did an odd number of 1s arrive at this position?', and that question is the odd function's whole personality. The half adder's 0, 1, 1, 0 is the two-variable case, where odd weight and plain disagreement coincide.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The checkerboard no map can group',
    text: "Draw the odd function on a four-variable Karnaugh map from 3.1 and the 1s form a checkerboard: no two of them share an edge, because two odd-weight words always differ in an even, nonzero number of positions — at least two. Grouping is impossible, and two-level simplification is powerless. Seat 4.2's engine census priced the three-input odd function — the full-adder sum $\\Sigma(1, 2, 4, 7)$ — at four 3-input ANDs plus one 4-input OR for that single output, while the XOR realization needs just two XOR gates. 3.3's two-level NAND/NOR law and 3.4's tabulation method both hunt for smaller AND-OR covers; the odd function is the standing proof that sometimes the winning move is a different operator, not a smaller cover.",
  },
  {
    kind: 'para',
    text: "The even function is the odd function's complement, and it is where the equivalence gate comes home. On four inputs the even function fires on the eight even-weight words — including 0000, which the odd function never touches — and it is naturally written with ⊙. For an even number of inputs the two functions are complements, exactly as $x \\odot y = (x \\oplus y)'$ states. For an odd number of inputs the roles merge: a three-bit word with an even number of 0s necessarily holds an odd number of 1s, so the equivalence and the exclusive-OR of three inputs land on the same truth table. That merger deserves one slow read — it is the reason a three-input XNOR is not simply 'the complement of a three-input XOR', while a two-input XNOR always is.",
  },
  {
    kind: 'heading',
    text: 'Parity: The Generator and the Checker',
  },
  {
    kind: 'para',
    text: "Chapter 1.5 introduced parity as the cheapest insurance a binary message can carry: append one extra bit, chosen so that the whole word always holds an even number of 1s — or always an odd number, so long as both ends agree on the convention — and a single flip in transit breaks the invariant where the receiver can see it. What 1.5 stated as a coding idea, this section builds as a circuit, and the builder is the odd function wearing its work clothes. The transmitter's circuit is the parity generator; the receiver's is the parity checker; both are XOR trees with modest makeovers.",
  },
  {
    kind: 'equation',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2',
    note: "The even-parity generator on three data bits: P lands so that the transmitted word $d_0 d_1 d_2 p$ always carries even weight.",
  },
  {
    kind: 'table',
    caption: 'The even-parity generator over all eight data triples — the traveling word never weighs odd.',
    head: ['$d_0$', '$d_1$', '$d_2$', '$P$', 'Word $d_0 d_1 d_2 p$', 'Weight'],
    rows: [
      ['0', '0', '0', '0', '0000', '0 — even'],
      ['0', '0', '1', '1', '0011', '2 — even'],
      ['0', '1', '0', '1', '0101', '2 — even'],
      ['0', '1', '1', '0', '0110', '2 — even'],
      ['1', '0', '0', '1', '1001', '2 — even'],
      ['1', '0', '1', '0', '1010', '2 — even'],
      ['1', '1', '0', '0', '1100', '2 — even'],
      ['1', '1', '1', '1', '1111', '4 — even'],
    ],
  },
  {
    kind: 'para',
    text: "Read the two rightmost columns and the design intent is visible: whatever the data, the traveling word always weighs 0, 2 or 4 — never odd. The generator computes nothing about the data as a number; it tracks only the parity of the weight, which is why two two-input XOR gates in a chain suffice for three data bits. The checker at the far end is the same tree with one more input: it XORs the three received data bits together with the received parity bit, and lets the single output speak.",
  },
  {
    kind: 'equation',
    latex: 'C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: "The even-parity checker: C = 0 exactly when the received word is clean — the engine verified this law on all sixteen received words.",
  },
  {
    kind: 'para',
    text: "A note on conventions, because both live in the wild. This seat uses even parity, so the generator is the bare XOR tree and a clean word reads $C = 0$. Odd parity flips both readings: the generator complements the tree — fire when the data weighs even, so that data plus parity weighs odd — and a clean word then reads $C = 1$. The hardware is the same XOR tree either way; only the interpretation of one output changes. Examination papers always state the convention; read it before the first line of the solution, not after.",
  },
  {
    kind: 'para',
    text: "A small economy closes the section. The checker is the generator plus one input; conversely, if you hold the checker's parity input at 0, the null law erases that input and the checker computes exactly the generator's P. One XOR tree, wired once, therefore serves both ends of the link: the transmitter drives it with the three data bits and reads P, and the receiver drives it with the three data bits plus the received p and reads C. Designers love this kind of doubling — it is the same instinct that made 4.2's adder-subtractor one machine instead of two, and it reappears in chapter 5's MSI parity parts, where a single catalogue block is strung to generate on transmit and to check on receive.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Generate, send, flip, and catch.',
    steps: [
      "Take the data $d_0 = 1$, $d_1 = 1$, $d_2 = 0$ — weight 2, already even.",
      "So, the generator computes $P = 1 \\oplus 1 \\oplus 0 = 0$; the word that travels is 1100, weighing 2 — even, exactly as the contract demands.",
      "Now, the clean delivery: the checker reads $C = 1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ — no complaint.",
      "Now, let the parity bit itself flip in transit: the receiver sees 1101, which weighs 3 — odd.",
      "Check: $C = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ — the flag rises, and the engine verified this exact law on all sixteen possible received words.",
    ],
    answer: "$P = 0$ for data 110; the clean word 1100 gives $C = 0$; the flipped word 1101 gives $C = 1$ — one flip, caught.",
  },
  {
    kind: 'para',
    text: "Two honest limits keep the picture true. First, parity detects any odd number of flips — one flip, or three — but an even number of flips restores the invariant and slips through unnoticed; single-flip detection is the contract, and it is the contract that healthy buses and memories overwhelmingly sign. Second, detection is not correction: the checker announces that something is wrong, never which bit fell. Both limits are exactly where 1.5's Hamming code picks up the story — several check bits, each watching its own subset of positions, so that the pattern of broken checks names the flipped position. The single parity bit of this section is the one-check-bit case of that bigger machine: one watch over everything buys detection, split watches buy location. We cross-reference and leave the positioning to 1.5, where it belongs.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Detection buys one bit of insurance',
    text: "A parity system is a bet: one extra bit of bandwidth against the assumption that flips are rare and solitary. When that assumption holds, every single-bit error in a word of any length is caught, at the cost of one XOR tree at each end of the link. When it fails, it fails silently — two flips cancel exactly. Hamming's move in 1.5 was to stop trusting the channel and start interrogating positions.",
  },
  {
    kind: 'formula',
    name: 'Even-parity generator and checker',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2 \\qquad C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: 'The generator lands P so the word weighs even; the checker reads 0 exactly on clean words — all sixteen rows engine-verified.',
  },
  {
    kind: 'heading',
    text: 'The Equality Detector: Agreement as a Signal',
  },
  {
    kind: 'para',
    text: "Turn the equivalence form around and it stops being algebra and becomes a question: do these two bits match? The XNOR gate answers it — 1 for a match, 0 for a mismatch — and its form $xy + x'y'$ lists the two ways of matching: both 1, or both 0. Two words match bit for bit exactly when every one of their bit pairs matches, so a word comparator is a row of XNOR gates whose outputs must all read 1 at once — and 'all 1 at once' is precisely the question an AND gate exists to ask.",
  },
  {
    kind: 'table',
    caption: 'Disagreement and agreement as complementary columns.',
    head: ['$x$', '$y$', '$x \\oplus y$', '$x \\odot y$'],
    rows: [
      ['0', '0', '0', '1'],
      ['0', '1', '1', '0'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The naming is again untidy. XNOR reads as 'not exclusive-OR', and the gate is drawn as an XOR body with a small inversion bubble on its output — the same bubble convention that NAND and NOR borrow from NOT in 2.4's gate zoo. For design purposes what matters is the form: two products, one per way of agreeing, with the 1s of the truth table sitting exactly where the XOR's 0s sit. Every XNOR below can be read as 'XOR then invert', and the drawings mark the bubble explicitly so that the reading stays mechanical.",
  },
  {
    kind: 'para',
    text: "Before wiring the detector, notice what the row of XNOR outputs is besides a checklist: it is a mask of agreement. Wherever the two words match, the mask reads 1; wherever they differ, it reads 0 — and its complement, the row of XOR outputs, marks the differing positions with 1s. A comparator that must report not just whether two words differ but where can read that mask directly; one that only needs the whether collapses it with the AND. The same mask idea returns in Computer Organization and Architecture as the ALU's first move in subtraction — find where the words differ — and in chapter 5's comparator, which ranks the differing positions by weight.",
  },
  {
    kind: 'para',
    text: "The 4-bit equality detector wires four XNOR gates — one per bit position — into a single AND gate, and the engine has exercised the whole circuit across all 256 ordered pairs of 4-bit words: the AND fires on exactly 16 of them. The count deserves a moment's thought, because it explains the detector's character. For each of the sixteen words the right input might hold, there is exactly one left input that agrees with it in every position — the same word. Sixteen possible matches, sixteen hits; every other pair fails at least one XNOR, and the AND, being unforgiving by nature, stays dark.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-bit equality detector on two live pairs. Left: $A = B = 1011$ — all four XNORs read 1 and the AND fires, one of the 16 firing pairs among 256. Right: the near miss $A = 1011$, $B = 1010$ fails only at bit 0 (the red path), so the AND reads 0 and the words are declared unequal.",
    svg: dld45EqualitySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run the equality detector on a near miss.',
    steps: [
      "Take $A = 1011$ and $B = 1010$ — a near miss that differs only in bit 0.",
      "So, the top three positions agree: $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$.",
      "Now, bit 0 disagrees: $1 \\odot 0 = 0$, and the agreement form confirms it — $xy + x'y' = 1 \\cdot 0 + 0 \\cdot 1 = 0$.",
      "So, the AND collects the four values $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$: the detector declares the words unequal, and the single failing position is visible in the gate outputs themselves.",
      "Check the twin case $B = 1011$: all four XNORs read 1, the AND fires, and the pair counts among the engine's 16 firing pairs out of 256.",
    ],
    answer: "The near miss fails at bit 0 — XNOR outputs 1, 1, 1, 0 and the AND reads 0; the true equal pair lights all four XNORs and fires, one of 16 hits in 256.",
  },
  {
    kind: 'para',
    text: "Equality is the middle slice of a bigger machine. A magnitude comparator — one of chapter 5's MSI showcase blocks — must report $A > B$, $A = B$ or $A < B$, and its equal output is precisely this detector: the XNOR row and the collecting AND. The greater-than and less-than slices demand more — weighted comparisons from the most significant position downward — and chapter 5 builds them with decoders and multiplexers already in the toolkit. What this seat contributes is the finished middle slice, engine-counted and ready to be lifted. When you meet the comparator there, recognize the family photograph.",
  },
  {
    kind: 'formula',
    name: 'The 4-bit equality detector',
    latex: 'E = (a_3 \\odot b_3)(a_2 \\odot b_2)(a_1 \\odot b_1)(a_0 \\odot b_0)',
    note: 'Four agreements ANDed into one signal — fires on exactly 16 of the 256 ordered pairs of 4-bit words.',
  },
]
