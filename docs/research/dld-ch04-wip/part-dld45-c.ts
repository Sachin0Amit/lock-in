import type { Block } from '../../../src/data/library/types'
import {
  dld45ControlledInverterSvg,
  dld45HammingBridgeSvg,
  dld45IdentityLadderSvg,
  dld45OddCensusSvg,
} from './part-dld45-a'

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part C: the controlled inverter, the unit census, quiz, exercises  */
/* ------------------------------------------------------------------ */

export const blocks45c: Block[] = [
  {
    kind: 'heading',
    text: 'The Controlled Inverter: Pass or Complement',
  },
  {
    kind: 'para',
    text: "The last job is the strangest and the most useful. Take the identity pair $b \\oplus 0 = b$ and $b \\oplus 1 = b'$ and read it backwards, as a promise: wire a data bit into one input of an XOR gate and a control line into the other, and the gate becomes a programmable inverter — control 0 delivers the bit unchanged, control 1 delivers its complement. Replicate that gate once per bit of a word, drive every control input from one shared line, and the whole word now passes or complements on a single signal. The engine has checked the extreme case across the whole space: word ⊕ 1111 lands on the bitwise complement for all sixteen 4-bit words, with 0111 landing on 1000 as the running example.",
  },
  {
    kind: 'equation',
    latex: "b \\oplus 0 = b \\qquad b \\oplus 1 = b'",
    note: 'One bit of the controlled inverter: the control line chooses between the null law and the complement law.',
  },
  {
    kind: 'figure',
    caption:
      "The controlled inverter as a panel. Left: control 0 — every XOR gate passes its bit, and the word 0111 arrives unchanged. Right: control 1 — the same word through the same gates comes out complemented as 1000, one instance of the engine census that holds for all sixteen words.",
    svg: dld45ControlledInverterSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Drive the controlled inverter.',
    steps: [
      "Take the word 0111 on the data lines and the control word 0000 — INV de-asserted.",
      "So, every gate applies the null law $b \\oplus 0 = b$: the word 0111 passes through unchanged.",
      "Now, assert INV: the control word becomes 1111 and every gate applies the complement law $b \\oplus 1 = b'$.",
      "So, bit by bit: $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$ — the output word is 1000.",
      "Check the census: the engine drove word ⊕ 1111 through all sixteen 4-bit words, and every one landed on its bitwise complement; 0111 lands on 1000.",
    ],
    answer: "Control 0000 passes 0111; control 1111 complements it to 1000 — and the census covers all sixteen words.",
  },
  {
    kind: 'para',
    text: "Now the honest paragraph that ties three seats together, because this small panel has been working inside the unit all along. Chapter 1.3 taught complement subtraction as a paper method: complement the subtrahend, add, and settle the end carry. Seat 4.2 mechanized it: in the 4-bit adder-subtractor, one mode line feeds the XOR bank in front of the adder — mode 0 passes the word B for plain addition, mode 1 complements every B bit while the carry-in supplies the +1 — so a single adder performs both operations, and the engine witnessed $0111 + 1101 = 0100 = 4 = 7 - 3$ flowing through exactly this path. Seat 4.3 then leaned on the same machinery in software rhythm: Booth's subtract step — the A -= B move on a 10 pair — is executed by that very negate-and-add path inside the datapath. One identity pair, one gate bank, three appearances: paper method, wired datapath, sequenced algorithm.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Subtraction is addition under controlled inversion',
    text: "In two's-complement arithmetic, $x - y$ is computed as $x + (y \\oplus 1111) + 1$: complement the subtrahend word with the XOR bank, let the carry-in add the one, and the adder never learns that subtraction happened. The identity $b \\oplus 1 = b'$ is the entire mechanism — every subtraction in unit 4's machines, whether paper (1.3), wired (4.2) or sequenced (4.3), is this one law wearing different clothes.",
  },
  {
    kind: 'para',
    text: "One more pass over the panel sharpens the picture. Complementing twice must return the original — the self-inverse character from the identity set — and indeed control 1111 applied twice delivers the word back: w ⊕ 1111 ⊕ 1111 = w. The bank is therefore safe to pulse: an inverter asserted for one cycle and released leaves no residue. And because the bank complements all bits at once, it is the word-level version of the one-bit complement law, just as the parity tree was the word-level version of the toggle argument. Unit 4 keeps handing us the same trade: a law about bits, lifted by repetition into a law about words.",
  },
  {
    kind: 'para',
    text: "Close the album with the census this seat promised at the opening. Exclusive-OR ran unit 4 as four different workers, and each worker's engine receipt is printed somewhere above. One line each, in the order the jobs appeared:",
  },
  {
    kind: 'list',
    items: [
      "The odd function and parity: the n-input XOR flags odd weight — 8 of the 16 four-bit words — and the generator P with its checker C ride it, C = 0 exactly on clean even-parity words.",
      "The equality detector: four XNORs into one AND, firing on exactly 16 of the 256 ordered pairs — the finished middle slice of chapter 5's magnitude comparator.",
      "The controlled inverter: control word 0000 passes and 1111 complements — word ⊕ 1111 = the bitwise complement on all sixteen words — and negate-and-add subtraction lives inside it.",
      "The sum and difference bits: $S = x \\oplus y$ at the half adder and $S = x \\oplus y \\oplus z$ at the full adder (4.2), with the Gray chains $G_i = B_{i+1} \\oplus B_i$ (4.4) as disagreement turned into adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "Forward, the family keeps growing. Chapter 5's MSI blocks put these circuits into catalogue form: the magnitude comparator with this seat's detector at its core, parity bits stored and re-checked inside ROM and PLA data words, and decoders and multiplexers assembled from the same gate stock. Computer Organization and Architecture meets the XOR bank again as the ALU's difference machinery — the mode line of the adder-subtractor is, at the architecture level, one bit of an instruction. And for the GATE candidate the message is blunt: XOR identities, odd-function minterm counts and parity questions are quick marks, because the laws are eight, the censuses are small, and both fit in memory the night before the paper.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens: the exclusive-OR quick marks',
    text: "In the GATE Digital Logic paper, exclusive-OR returns in three repeatable shapes. Simplification items: the eight laws do all the work — watch especially for the $x \\oplus x = 0$ cancel hiding inside longer chains. Count-the-minterms items: an n-input XOR carries exactly half the truth table as 1s — the odd-weight words, 8 of 16 at four variables. Parity items: generator plus checker, one flip flagged, two flips invisible. All three shapes are one-step questions once the identity card is memorized, which is why this seat's table is worth committing outright.",
  },
  {
    kind: 'para',
    text: "Before the quiz, check the exit criteria. You should now be able to state all eight identities and verify each on a live point; convert between the ⊕ form and the SOP form in either direction; explain why an n-input XOR is the odd function and count its minterms — 8 of 16 at four variables; wire the generator-checker pair and say exactly what C = 0 and C = 1 mean; drive a controlled inverter and trace negate-and-add subtraction through it; and build the 4-bit equality detector with its 16-of-256 census. Every one of those sentences is a job XOR was already doing for you elsewhere in this book — the only change is that now you can do it back.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Simplify $x \\oplus x \\oplus x'$ completely.",
        options: ['$x$', '$0$', '$1$', "$x'$", "$x \\oplus x'$"],
        answer: 3,
        explain:
          "Group the left pair first — associativity lets us choose — and the self-cancel law gives $x \\oplus x = 0$, so the expression becomes $0 \\oplus x'$. The null law $x \\oplus 0 = x$, read right-to-left with $x'$ as the operand, turns $0 \\oplus x'$ into $x'$, so the whole expression equals $x'$. The option $x$ would follow from $x \\oplus 0$, not $x \\oplus x$; the option $0$ is the value of $x \\oplus x$ alone, before the third term arrives; the option $1$ is the value of $x \\oplus x'$ alone; and the last option merely restates an unsimplified subexpression — it equals 1, not $x'$.",
      },
      {
        q: 'The 4-input exclusive-OR $A \\oplus B \\oplus C \\oplus D$ is fed all sixteen 4-bit words in turn. For how many of them does it output 1?',
        options: [
          '8 — the odd-weight words',
          '4 — only the weight-1 words',
          '6 — the words with index 1 through 6',
          '10 — the words of weight 2 or 3',
          '16 — every word',
        ],
        answer: 0,
        explain:
          'The engine census for this exact function pins the answer: the 4-input exclusive-OR is the odd function, and exactly 8 of the 16 words carry odd weight — as indices, 1, 2, 4, 7, 8, 11, 13, 14. The weight-1 words are only four of those eight; their partners are the four weight-3 words. Six matches no structural cut here — indices 1 through 6 include even-weight words such as 0011 and exclude odd-weight words such as 1000. Ten counts the words of weight 2 or 3, but the weight-2 words drive the output to 0, so ten is not a count of 1-outputs. And sixteen would require every word to fire, which 0000 already disproves.',
      },
      {
        q: 'An even-parity link sends $P = d_0 \\oplus d_1 \\oplus d_2$ alongside the data, and the receiver computes $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$. The link is healthy when the checker reads:',
        options: [
          '$C = 1$ — an odd number of received bits are 1',
          '$C = 0$ — the received word $d_0 d_1 d_2 p$ carries even weight',
          '$C = 0$ — only when all four received bits are 0',
          '$C = 1$ — the checker complements the parity bit',
          '$C = 0$ — the checker ignores the parity bit',
        ],
        answer: 1,
        explain:
          'The engine-verified law reads: $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ equals 0 exactly when the received word is even-parity clean. The generator chose $P$ precisely so that the four-bit word would weigh even; a clean delivery therefore weighs even and the checker stays silent at $C = 0$. The two options claiming $C = 1$ describe the error case — an odd number of received 1s — and no complementing happens anywhere in the checker. The all-zeros option names just one of the eight clean words and mistakes a special case for the rule. And the checker ignores nothing: remove $p$ from the formula and no check remains to read.',
      },
      {
        q: 'A 4-bit controlled inverter drives every data bit $b_i$ through $b_i \\oplus k_i$. With the word 0111 on the data lines and the control word $k = 1111$, the output word is:',
        options: [
          '0111 — a control of all 1s passes the word',
          '1111 — the output copies the control word',
          '1000 — every bit is complemented',
          '0000 — an XOR with all 1s clears the word',
          '0110 — only the lowest bit is complemented',
        ],
        answer: 2,
        explain:
          'Run it bit by bit: $0 \\oplus 1 = 1$, then $1 \\oplus 1 = 0$ three times, giving 1000 — the pinned census says word ⊕ 1111 is the bitwise complement on all sixteen words, and 0111 is one of them. Passing requires the control word 0000, not 1111: the pass case is the null law, and all-1s is the complement law. The output never copies the control word — XOR is not a multiplexer. The clears-the-word option confuses XOR with AND against 0000. Complementing only the lowest bit would take the control 0001, and that different question would answer 0110.',
      },
      {
        q: 'A 4-bit equality detector — four XNOR gates into one AND — is exercised with all 256 ordered pairs of 4-bit words $(A, B)$. Its output fires for exactly:',
        options: [
          '1 pair — only $A = B = 0000$',
          '4 pairs — one per bit position',
          '15 pairs — one per nonzero word',
          '32 pairs — two per word',
          '16 pairs — exactly one $A$ for every $B$',
        ],
        answer: 4,
        explain:
          'The engine ran the full detector over all 256 ordered pairs and the AND fired on exactly 16. The counting argument: for each of the sixteen possible words on the B side there is exactly one word on the A side that agrees with it in all four positions — the same word — and agreement in all four positions is precisely what lights all four XNORs and the AND behind them. Only 0000 against 0000 is one special case of the sixteen, not the answer. The one-per-bit-position option mistakes a single XNOR job for the whole detector job. Fifteen excludes the all-zero agreement, which certainly fires. Thirty-two has no mechanism behind it: agreement is all-or-nothing per word, never two hits per word.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Evaluate the pinned identity set on live witnesses. (a) At $x = 1$, compute $x \\oplus 0$, $x \\oplus 1$, $x \\oplus x$ and $x \\oplus x'$. (b) At $(x, y) = (0, 1)$, check the commutative law. (c) At $(x, y) = (1, 0)$, evaluate the SOP form $x'y + xy'$ and compare it with $x \\oplus y$.",
            solution: [
              "Take $x = 1$: the null law gives $1 \\oplus 0 = 1$; the complement law gives $1 \\oplus 1 = 0$, which is $x'$ at this point; the self-cancel law gives $1 \\oplus 1 = 0$; the excluded middle gives $1 \\oplus 0 = 1$, since $x' = 0$ here.",
              'So, the four one-variable laws return 1, 0, 0, 1 on this witness: pass, complement, cancel, saturate.',
              'Now, commutativity at $(0, 1)$: $0 \\oplus 1 = 1$ and $1 \\oplus 0 = 1$ — the same value from both orderings.',
              "Now, the SOP form at $(1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$.",
              'Check against the direct evaluation: $1 \\oplus 0 = 1$ — the form and the operator agree on the witness.',
            ],
            answer: "At $x = 1$: 1, 0, 0, 1. Commutativity holds at $(0, 1)$. The SOP form gives $0 \\cdot 0 + 1 \\cdot 1 = 1 = 1 \\oplus 0$.",
            figures: [
              {
                caption: 'The identity ladder: all eight pinned laws, each evaluated on a live witness point.',
                svg: dld45IdentityLadderSvg(),
              },
            ],
          },
          {
            q: 'List all eight 4-bit words of odd weight, give the weight of each, and evaluate $F = A \\oplus B \\oplus C \\oplus D$ for the words 1011 and 0110.',
            solution: [
              'Take the weights in order: a 4-bit word weighs odd exactly when it holds one or three 1s.',
              'So, the weight-1 words are 0001, 0010, 0100 and 1000, and the weight-3 words are 0111, 1011, 1101 and 1110 — eight words in all, matching the engine census of 8 out of 16.',
              'Now, 1011 holds three 1s — odd — so $F(1011) = 1$; through the tree, $1 \\oplus 0 = 1$, then $1 \\oplus 1 = 0$, then $1 \\oplus 0 = 1$.',
              'Now, 0110 holds two 1s — even — so $F(0110) = 0$.',
              'Check the pairing: every word not on the list weighs 0, 2 or 4 — even — and lands on $F = 0$, eight dark words against eight lit.',
            ],
            answer: 'Odd-weight words: 0001, 0010, 0100, 1000, 0111, 1011, 1101, 1110 (weights 1, 1, 1, 1, 3, 3, 3, 3); $F(1011) = 1$ and $F(0110) = 0$.',
            figures: [
              {
                caption: 'The odd-function census grid: all sixteen words shaded by the output they produce — eight lit, eight dark.',
                svg: dld45OddCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'An even-parity link carries three data bits. For the data $d_0 = 1$, $d_1 = 0$, $d_2 = 1$: (a) compute the generator bit $P = d_0 \\oplus d_1 \\oplus d_2$ and the traveling word; (b) evaluate the checker $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ on a clean delivery; (c) evaluate $C$ after the bit $d_1$ flips in transit.',
            solution: [
              'Take the generator: $P = 1 \\oplus 0 \\oplus 1$; pairing left to right, $1 \\oplus 0 = 1$ and then $1 \\oplus 1 = 0$, so $P = 0$.',
              'So, the traveling word $d_0 d_1 d_2 p$ is 1010, which weighs 2 — even, exactly as the parity contract demands.',
              'Now, the clean delivery: $C = 1 \\oplus 0 \\oplus 1 \\oplus 0 = 0$ — the checker stays silent, and the engine verified this silence rule on all sixteen received words.',
              'Now, the flip: $d_1$ arrives as 1, so the receiver sees 1110, which weighs 3 — odd.',
              'Check: $C = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$ — the error flag rises, and the single flip is caught.',
            ],
            answer: '$P = 0$ and the traveling word is 1010; a clean delivery gives $C = 0$; after $d_1$ flips, $C = 1$ — detected.',
            figures: [
              {
                caption: "The Hamming bridge: this seat's single check bit over everything, versus 1.5's split watches that buy location.",
                svg: dld45HammingBridgeSvg(),
              },
            ],
          },
          {
            q: 'Feed the 4-bit equality detector $A = 1011$ and $B = 1010$. Compute all four XNOR outputs, the AND output, and state how many of the 256 ordered pairs of 4-bit words make the detector fire.',
            solution: [
              'Take the bit pairs in position order: bit 3 sees $(1, 1)$, bit 2 sees $(0, 0)$, bit 1 sees $(1, 1)$, bit 0 sees $(1, 0)$.',
              'So, the XNORs read $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$ and $1 \\odot 0 = 0$ — the agreement form gives $1 \\cdot 0 + 0 \\cdot 1 = 0$ at bit 0.',
              'Now, the AND collects the four values: $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$ — the detector declares the words unequal, failing at exactly one position.',
              'Check the census: for each of the sixteen possible words on the B side, exactly one A-side word — the same word — lights all four XNORs, so exactly 16 of the 256 ordered pairs fire.',
            ],
            answer: 'XNOR outputs 1, 1, 1, 0; AND output 0 — unequal; exactly 16 of the 256 pairs fire the detector.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Inside the 4-bit adder-subtractor of seat 4.2, subtraction runs as negate-and-add: an XOR bank complements the subtrahend word and the carry-in supplies the +1. Trace the computation $0111 - 0011$: give the bank's output on 0011, the two's complement it becomes, and the final sum.",
            solution: [
              'Take the subtrahend 0011 and drive the bank with the control word 1111: bit by bit, $0 \\oplus 1 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$.',
              'So, the bank outputs 1100 — the bitwise complement of 0011, one instance of the census that holds for all sixteen words.',
              "Now, the carry-in adds the 1: $1100 + 1 = 1101$, the engine-pinned two's complement of 0011.",
              'Now, the adder finishes: $0111 + 1101 = 0100$ in 4-bit arithmetic — the pinned witness — which is 4, and indeed $7 - 3 = 4$.',
              'Check the pass case: with control 0000 the bank delivers 0011 unchanged and the carry-in stays 0, so the same hardware performs the plain addition $0111 + 0011 = 1010$, the pinned ripple witness of seat 4.2.',
            ],
            answer: '$0011 \\oplus 1111 = 1100$; with the carry-in it becomes 1101; and $0111 + 1101 = 0100 = 4 = 7 - 3$.',
          },
          {
            q: "Seat 2.4 wired exclusive-OR from four NAND gates: $n_1 = \\overline{xy}$, $n_2 = \\overline{x n_1}$, $n_3 = \\overline{y n_1}$, output $= \\overline{n_2 n_3}$. Verify the construction on all four input points and confirm the pinned bridge that it equals XOR.",
            solution: [
              'Take $(x, y) = (0, 0)$: $n_1 = \\overline{0 \\cdot 0} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{0 \\cdot 1} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $0 \\oplus 0 = 0$, a match.',
              'Now, $(0, 1)$: $n_1 = \\overline{0 \\cdot 1} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{1 \\cdot 1} = 0$, output $= \\overline{1 \\cdot 0} = 1$ — and $0 \\oplus 1 = 1$, a match.',
              'Now, $(1, 0)$: swapping x and y merely swaps $n_2$ and $n_3$, and the output gate cannot tell, so the output is 1 — and $1 \\oplus 0 = 1$, a match.',
              'Now, $(1, 1)$: $n_1 = \\overline{1 \\cdot 1} = 0$, $n_2 = \\overline{1 \\cdot 0} = 1$, $n_3 = \\overline{1 \\cdot 0} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $1 \\oplus 1 = 0$, a match.',
              'Hence the network reproduces the column 0, 1, 1, 0 on all four points — exactly the XOR column, the pinned bridge to seat 2.4.',
            ],
            answer: 'The four-NAND network outputs 0, 1, 1, 0 on the four points in order — the exclusive-OR column, re-verified point by point.',
          },
        ],
      },
    ],
  },
]
