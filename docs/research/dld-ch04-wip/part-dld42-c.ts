import type { Block } from '../../../src/data/library/types'
import { dld42HaGridSvg, dld42TwosCompSvg, dld42CensusSvg } from './part-dld42-a'

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part C: the LAST THIRD — the COA bridge and the close, the recap
 * terms and formula cards, the quiz (key V-DLD42: [2, 4, 0, 3, 1])
 * and the exercises with their three solution figures.
 * ===================================================================== */

export const blocks42c: Block[] = [
  {
    kind: 'para',
    text: "Stallings frames exactly this reading one level up, in Computer Organization and Architecture: the ALU keeps one adder and manufactures subtraction as complement addition, because one adder plus a bank of inverters is cheaper than an adder and a subtractor. The mode line M of our algorithm is the ancestor of the ALU's function-select lines. What the 4-bit box does not yet decide is signed arithmetic: when the minuend is smaller than the subtrahend, the same wiring still runs — the complement addition simply ends without the discardable carry, and the answer stands there in 2's-complement dress, a negative number waiting for its sign story. That story — overflow, signed results, the flags a processor really tests — belongs to chapter 5's MSI view and to computer organization proper; the wiring itself is already finished here.",
  },
  {
    kind: 'para',
    text: "Step back and read the adder as the design procedure's canonical walkthrough, because it touches every motif of this book in one circuit. A verbal specification became a counted input and output list; the list became a two-output truth table; the columns became Σ-lists by 2.3's recipe; maps from 3.1 priced the simplification; the voter of 4.1 reappeared as the carry; a multilevel construction beat the two-level law of 3.3 on gate census — 5 gates against 9 — and the saving compounded when four cells chained into a 4-bit machine of twenty XOR-form gates. Then the machine was measured: 8 gate levels of worst-case carry ripple, derived rather than asserted. And finally the machine was re-read as a subtractor without touching a single cell. Specification, table, algebra, minimization, census, delay, semantics — seven moves, one circuit.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One box, two operations — the seed of the ALU',
    text: "The adder-subtractor is the first circuit in this book whose behavior is selected by an input rather than fixed by the wiring — M = 0 adds, M = 1 subtracts, and the same gates obey either command. That is the whole idea of an arithmetic logic unit, compressed to one bit of control: hardware that computes a family of functions, chosen by control lines. When chapter 5 and Computer Organization and Architecture widen the family — increment, negate, AND, OR, shift — the pattern stays: data paths fixed, meaning chosen. If you keep one conceptual image from this lesson, let it be Figure 2's four cells computing 1010 and then, with M flipped, computing 0100 — identical gates, opposite arithmetic.",
  },
  {
    kind: 'para',
    text: "The road ahead bends in four directions at once. Lesson 4.3 builds the multiplication machine on this very adder: shift-and-add multiplies by repeated addition — its pinned witness 0111 × 0011 = 00010101 runs on adder passes — and restoring division mirrors it with subtractions. Chapter 5 packages what we hand-built: the MSI 4-bit parallel adder as a single catalog part, the BCD adder that corrects the sum when decimal digits overflow (the BCD code of 1.6 meeting the carry of 4.2; NPTEL L21), the carry look-ahead adder that breaks the 2n-level barrier (L19), and the decoder–multiplexer–ROM family that will re-express combinational design itself. Computer Organization and Architecture receives the adder as the ALU's heart and asks the signed questions we deferred. And for the GATE examination this lesson is bankable: adders, subtractors and their delays are the most-asked combinational skills on the digital logic syllabus, and every one of them traces back to a table in these sections.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'ripple carry adder', def: 'A parallel adder built from full-adder cells whose only inter-cell wires are the carries; each carry must pass through every cell between its origin and the top.' },
      { term: 'gate level', def: 'One gate crossing on a signal\u2019s path; level counts give the structural delay. A 4-cell ripple prices its worst-case carry-out at 2 levels per cell — 8 in all.' },
      { term: 'half subtractor', def: 'The combinational circuit computing D = x ⊕ y and B = x′y — the difference and the borrow for x − y.' },
      { term: 'full subtractor', def: 'The combinational circuit computing D = x ⊕ y ⊕ z and B = x′y + x′z + yz for x − y − z, with z the borrow arriving from the next-lower column.' },
      { term: 'borrow', def: 'The upward-traveling signal meaning \u2018this column took 1 from its higher neighbor\u2019; worth 2 at the next weight, mirroring the carry\u2019s worth.' },
      { term: "2's-complement subtraction", def: 'Computing a − b as a + (2⁴ − b) on 4-bit words: complement the subtrahend\u2019s bits, add 1 through the carry input, add, and discard the final carry.' },
      { term: 'adder-subtractor', def: 'A ripple adder with a mode line M: XOR gates conditionally complement the b inputs and M feeds c₀, so one chain serves both operations.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Full adder sum',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7)",
    note: "Fires on an odd count of 1s — the parity pattern that lesson 4.5 develops; no two of its map 1s are adjacent, so no two-level form simplifies it.",
  },
  {
    kind: 'formula',
    name: 'Full adder carry — both forms',
    latex: "C = xy + xz + yz = xy + z(x \\oplus y)",
    note: "The majority vote — lesson 4.1's voter on (x, y, z); the factored form is the two-half-adder wiring, and an incoming carry crosses only the AND and the OR: 2 gate levels per cell.",
  },
  {
    kind: 'formula',
    name: 'Full subtractor borrow',
    latex: "B = x'y + x'z + yz",
    note: "The carry's algebra with the minuend complemented; column [0, 1, 1, 1, 0, 0, 0, 1] against the carry's [0, 0, 0, 1, 0, 1, 1, 1] — four rows differ.",
  },
  {
    kind: 'formula',
    name: 'Ripple carry delay',
    latex: "T_{\\text{carry-out}} = 2n \\text{ gate levels} \\;\\Rightarrow\\; n = 4: 8",
    note: "Structural derivation: each cell's carry path is an AND then an OR; the topmost sum bit additionally waits on the carry into the last cell plus a final XOR.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A half adder receives x = 1 and y = 1. What do its two outputs report?',
        options: [
          '$S = 1$ and $C = 0$ — the OR reading',
          '$S = 1$ and $C = 1$ — one output echoes each input',
          '$S = 0$ and $C = 1$ — the arithmetic is 1 + 1 = 10: low bit 0, high bit 1',
          '$S = 0$ and $C = 0$ — equal inputs cancel',
          'The question is ill-posed — a half adder has only one output wire',
        ],
        answer: 2,
        explain: "Row (1, 1) of the pinned table gives S = 0 and C = 1, because $1 + 1 = 10$ in binary and the two outputs are that two-bit answer: the sum bit holds the 0, the carry bit holds the 1. Option 0 is the classic OR slip — the Boolean OR answers 1 on this row, but the arithmetic answers 10, and the lost carry is exactly the information C exists to carry. Option 1 double-counts: it would make the pair report 11, which is 3, not any sum of two bits. Option 3 reports 00, which is the correct pair only for the row (0, 0); on (1, 1) the answer is 2, not 0. Option 4 denies the two-output discipline itself — the half adder is its standard counterexample, one column per output, both defined on all four rows.",
      },
      {
        q: 'In the two-half-adder construction, HA₁ produces S₁ = x ⊕ y and C₁ = xy, and HA₂ combines S₁ with the carry-in z. The signal C₂ that feeds the final OR gate is:',
        options: [
          '$C_2 = xy$ — the same product HA₁ already computed',
          '$C_2 = xz$ — one term of the SOP carry',
          '$C_2 = z$ — the incoming carry passes straight to the OR',
          '$C_2 = x \\oplus z$ — HA₂\u2019s sum output, borrowed for carry duty',
          '$C_2 = S_1 \\cdot z = (x \\oplus y)z$ — HA₂\u2019s own carry output',
        ],
        answer: 4,
        explain: "HA₂ is a half adder on the inputs S₁ and z, so its carry output is the product of its inputs, $C_2 = S_1 z = (x \\oplus y)z$ — and the engine verified the whole five-signal chain on all eight rows. Option 0 duplicates C₁; the construction shares S₁ between the stages, never C₁. Option 1 names a piece of the SOP expansion, but one wire carries both of its products at once: $(x \\oplus y)z$ covers $x'yz$ and $xy'z$ together. Option 2 removes HA₂'s AND gate entirely; on the pinned row (0, 0, 1) it would force C = 0 + 1 = 1 while the table says C = 0 for that row — a genuine malfunction, not a style choice. Option 3 confuses the stages: $x \\oplus z$ is computed nowhere in the chain, and HA₂'s sum output is S itself, the machine's answer, not a carry.",
      },
      {
        q: 'The 4-bit ripple adder is computing 0111 + 0011. The carry c₂ — the one entering the bit-2 cell — is:',
        options: [
          '1 — the bit-1 column (1, 1, 1) produces sum 1 and carry-out 1',
          '0 — no column below bit 2 holds two 1s',
          '1 only in the worst case; the settled value depends on gate delays',
          'the borrow b₂, supplied by the subtractor side of the chain',
          '$a_2 \\oplus b_2$ — the bit-2 cell\u2019s propagate term',
        ],
        answer: 0,
        explain: "Walk the pinned trace: bit 0 adds (1, 1, 0) and emits carry 1; bit 1 adds (1, 1, 1) — three 1s — and emits carry 1 again; that second carry is c₂, so c₂ = 1. Option 1 miscounts the columns below: bit 0 held a pair of 1s and bit 1 held three of them. Option 2 mistakes timing for value — gate delays decide when a combinational circuit settles, never what it settles to; the trace is a fact about arithmetic, not about speed. Option 3 imports the wrong machine: borrows belong to the subtractor cascade, and no subtractor is wired into this question. Option 4 names a real signal of the bit-2 cell — its operand pair is (1, 0), so the propagate term is 1 — but propagate describes what the cell would do with an arriving carry, not the value arriving on the carry wire; the arriving value is c₂ = 1.",
      },
      {
        q: 'Compare the pinned 8-row tables of the full adder and the full subtractor. Which statement is exactly right?',
        options: [
          'The two circuits are identical: S matches D and C matches B on every row',
          'Everything differs: S disagrees with D on most rows, and C with B',
          'S and D agree everywhere, and C and B agree everywhere — only the names changed',
          'S and D agree on all eight rows (both are [0, 1, 1, 0, 1, 0, 0, 1]), but C = [0, 0, 0, 1, 0, 1, 1, 1] and B = [0, 1, 1, 1, 0, 0, 0, 1] differ on rows 001, 010, 101 and 110',
          'D differs from S exactly on the rows where the borrow fires',
        ],
        answer: 3,
        explain: "Both D and S equal $x \\oplus y \\oplus z$ — subtraction and addition leave the same odd-count footprint on the low bit — so their columns are identical, [0, 1, 1, 0, 1, 0, 0, 1]. The high columns differ: C is the majority vote of (x, y, z), while B = x′y + x′z + yz votes with the minuend complemented, and exactly the four rows 001, 010, 101 and 110 — the rows where the polarity of x decides — flip between them. That kills options 0 and 2, which both claim C matches B; on row 001 the carry is 0 but the borrow is 1. Option 1 overshoots in the other direction: the sum half of the table is a perfect match. Option 4 invents sum-side differences — D never differs from S, on borrowing rows or anywhere else; the borrow's whole effect lives in the B column.",
      },
      {
        q: 'A 4-bit adder-subtractor computes 7 − 3 with the minuend 0111 on the a inputs. With mode M = 1, what do the b inputs and the carry-in c₀ together present to the chain?',
        options: [
          '0011 with c₀ = 0 — subtraction mode leaves the subtrahend untouched',
          'The inverted word 1100 with c₀ = 1 — together the addend 1100 + 1 = 1101, and the chain answers 0111 + 1101 = 0100 with the carry worth 16 discarded',
          'The inverted word 1100 with c₀ = 0 — the chain adds the 1\u2019s complement alone',
          '1101 with c₀ = 1 — the 2\u2019s complement on the b inputs and the +1 again through the carry',
          '0000 with c₀ = 1 — subtracting means clearing the subtrahend',
        ],
        answer: 1,
        explain: "Mode M = 1 does exactly two things: every $b_i$ passes through $b_i \\oplus 1$ and flips — 0011 becomes 1100, the 1's complement, by the word-level law that any 4-bit word XOR 1111 is its bitwise complement — and M itself enters as $c_0$, supplying the +1 that finishes the 2's complement: the effective addend is 1101. The chain then computes the pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, discarding the carry worth 16. Option 0 is add mode — it would replay the ripple trace and answer 1010. Option 2 forgets the increment: the 1's complement 1100 stands one short of 1101, so its answer lands one below the true difference. Option 3 double-counts the +1 — with 1101 already on the b inputs, the extra $c_0 = 1$ makes the effective addend $1101 + 1$, one past the complement, and the answer overshoots by one. Option 4 clears the subtrahend and injects the 1: the chain computes $7 + 1 = 8$, an increment, not $7 - 3$.",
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
            q: 'Build the half adder from scratch: write the verbal specification as a four-row truth table, derive both output equations from their columns, and confirm that every row is the arithmetic x + y.',
            solution: [
              "Take the specification — add the bits x and y — and count: two inputs, and an answer that can reach the value 2, so two outputs, the sum bit S and the carry bit C.",
              "So write the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the engine-pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
              "Now read the columns separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y = x'y + xy'$; C fires only when both are 1 — $C = xy$.",
              "Check the arithmetic row by row: the two output bits read as 00, 01, 01 and 10 — that is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2, high bit first, in every row.",
              "Hence the half adder is one XOR gate and one AND gate on the same two wires — two outputs from four rows, the smallest circuit in this book that computes a number.",
            ],
            answer: '$S = x \\oplus y$ and $C = xy$ — columns [0, 1, 1, 0] and [0, 0, 0, 1], each row the two-bit arithmetic of x + y.',
            figures: [
              {
                caption: "The half adder's four rows beside their arithmetic column: only x = y = 1 writes the two-bit result 10, which is why the carry column fires exactly once.",
                svg: dld42HaGridSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the full adder on the input row x = 1, y = 1, z = 1 twice — once through the SOP equations S = Σ(1, 2, 4, 7) and C = Σ(3, 5, 6, 7), and once through the two-half-adder chain — and confirm both routes land on the pinned row.',
            solution: [
              "Take the SOP route first: the row xyz = 111 is minterm $m_7$, and 7 appears in both Σ-lists — $S = \\Sigma(1, 2, 4, 7)$ contains it, so S = 1, and $C = \\Sigma(3, 5, 6, 7)$ contains it, so C = 1.",
              "So the two-level form fires the term xyz for both outputs: $1 \\cdot 1 \\cdot 1 = 1$ sends S to 1 and the same product sends C to 1.",
              "Now the two-half-adder route: HA₁ gives $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = xy = 1$; HA₂ gives $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 z = 0 \\cdot 1 = 0$.",
              "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$.",
              "Hence both implementations answer S = 1, C = 1 on row 111 — the arithmetic $1 + 1 + 1 = 11$ — and the engine certifies the agreement on all eight rows, not just this one.",
            ],
            answer: 'Row 111: S = 1 and C = 1 by both routes — m₇ belongs to both Σ-lists, and the chain gives S₁ = 0, C₁ = 1, S = 1, C₂ = 0, C = 1.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run 0111 + 0011 through the 4-bit ripple adder cell by cell: for each column give the input row (aᵢ, bᵢ, cᵢ) and the outputs (Sᵢ, cᵢ₊₁), state the final sum and carry-out, and identify which cell waits longest for its inputs.',
            solution: [
              "Take the operands bit by bit: a = 0111 gives $a_0 = 1$, $a_1 = 1$, $a_2 = 1$, $a_3 = 0$; b = 0011 gives $b_0 = 1$, $b_1 = 1$, $b_2 = 0$, $b_3 = 0$; the chain starts with $c_0 = 0$.",
              "So bit 0 adds (1, 1, 0): $1 + 1 + 0 = 2 = 10_2$ — $S_0 = 0$ and $c_1 = 1$.",
              "Now bit 1 adds (1, 1, 1): $1 + 1 + 1 = 3 = 11_2$ — $S_1 = 1$ and $c_2 = 1$.",
              "Now bit 2 adds (1, 0, 1): $1 + 0 + 1 = 2 = 10_2$ — $S_2 = 0$ and $c_3 = 1$.",
              "Check bit 3, the last column: (0, 0, 1) adds to 1 — $S_3 = 1$ and the final carry-out $c_4 = 0$.",
              "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with carry-out 0 — $7 + 3 = 10$, engine-verified row by row — and the bit-3 cell waits longest, since its incoming carry $c_3$ had to be produced by all three cells below it.",
            ],
            answer: 'Rows: bit0 (1, 1, 0) → S₀ = 0, c₁ = 1; bit1 (1, 1, 1) → S₁ = 1, c₂ = 1; bit2 (1, 0, 1) → S₂ = 0, c₃ = 1; bit3 (0, 0, 1) → S₃ = 1, c₄ = 0; sum 1010, carry-out 0; the top cell is the last to settle.',
          },
          {
            q: "Run 0110 − 0011 through the full-subtractor cascade: give each column's row (xᵢ, yᵢ, z) and outputs (Dᵢ, borrow-out), verify the difference and the final borrow-out, and cross-check the answer against the complement addition 0110 + 1101.",
            solution: [
              "Take the operands by column: x = 0110 gives $x_0 = 0$, $x_1 = 1$, $x_2 = 1$, $x_3 = 0$; y = 0011 gives $y_0 = 1$, $y_1 = 1$, $y_2 = 0$, $y_3 = 0$; the chain starts with borrow-in 0.",
              "So bit 0 subtracts (0, 1, 0): 0 cannot pay 1 — $D_0 = 1$ and a borrow of 1 goes up, the half subtractor's pinned borrowing row.",
              "Now bit 1 receives the debt: (1, 1, 1) — $1 - 1 - 1 = -1$ borrows again: $D_1 = 1$, borrow 1 continues.",
              "Now bit 2: (1, 0, 1) — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, borrow 0, and the cascade heals.",
              "Check bit 3: (0, 0, 0) — $D_3 = 0$, final borrow-out 0.",
              "Hence $D_3D_2D_1D_0 = 0011$ with borrow-out 0 — $6 - 3 = 3$, engine-pinned row by row. The complement cross-check agrees: adding the pinned 2's complement 1101 to 0110 wraps past 16 — $6 + 13 = 16 + 3$ — and discarding the 16 leaves 0011, the same difference the cascade produced.",
            ],
            answer: 'Rows: bit0 (0, 1, 0) → D₀ = 1, borrow 1; bit1 (1, 1, 1) → D₁ = 1, borrow 1; bit2 (1, 0, 1) → D₂ = 0, borrow 0; bit3 (0, 0, 0) → D₃ = 0, borrow 0; difference 0011, borrow-out 0 — and 6 + 13 = 16 + 3 confirms it.',
          },
          {
            q: "Compute 7 − 3 on the adder-subtractor: derive the 4-bit 2's complement of the subtrahend both by the invert-then-add-1 procedure and by the subtraction 2⁴ − 3, run the addition, discard the carry, and confirm the engine's pinned identity.",
            solution: [
              "Take the subtrahend 0011. The procedural route inverts every bit — 0011 → 1100 — then adds 1: $1100 + 1 = 1101$.",
              "So the value route agrees: a 4-bit word holds values mod $2^4 = 16$, and $16 - 3 = 13 = 1101$ — the same word the engine pinned as the 2's complement of 0011.",
              "Now run the adder: $0111 + 1101 = 7 + 13 = 16 + 4$ — a five-bit raw sum 1 0100 whose leading bit is worth 16.",
              "Check the discard: mod-16 arithmetic drops the 16, leaving $0100 = 4$.",
              "Hence $7 - 3 = 4$ through the very same four cells that computed $7 + 3 = 1010$ — the engine's pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3.",
            ],
            answer: '1101 by both routes (invert-and-increment; 16 − 3 = 13); 0111 + 1101 = 1 0100 → discard the 16 → 0100 = 4 = 7 − 3.',
            figures: [
              {
                caption: "The three panels of complement subtraction: invert-and-increment builds 1101 from 0011; the adder forms the raw 1 0100; discarding the carry worth 16 leaves 0100 = 4.",
                svg: dld42TwosCompSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the full adder twice: count the gates of the SOP implementation that lesson 3.3\u2019s two-level law blesses from the two Σ-lists, then count the XOR-form implementation, and explain why the S map refuses to simplify while the C map groups.',
            solution: [
              "Take the sum first: $S = \\Sigma(1, 2, 4, 7)$ — four minterms, and on the three-variable map they sit at a checkerboard's spacing ($m_1$ touches none of $m_2$, $m_4$, $m_7$), so no two are adjacent, no group forms, and S keeps all four of its 3-input AND terms into one 4-input OR.",
              "So the carry: $C = \\Sigma(3, 5, 6, 7)$ — the majority pattern — closes three overlapping pairs on its map: $xy$ over $m_3$ and $m_7$, $xz$ over $m_5$ and $m_7$, $yz$ over $m_6$ and $m_7$: three 3-input ANDs into one 3-input OR.",
              "Now total the SOP form: $4 + 3 = 7$ AND gates and 2 OR gates — 9 gates, all two levels deep, exactly what 3.3's law prescribes.",
              "Check the XOR form: $S_1 = x \\oplus y$ is computed once and shared; the second XOR makes S; the carry costs two ANDs ($C_1 = xy$ inside HA₁, $C_2 = S_1 z$ inside HA₂) and one OR — 2 XOR + 2 AND + 1 OR = 5 gates.",
              "Hence the multilevel form wins 5 to 9: the sharing of $S_1$ and the XOR's compression of the checkerboard are precisely what no two-level form can express — the theme lesson 4.4 generalizes into a discipline.",
            ],
            answer: 'SOP form: 7 AND + 2 OR = 9 gates (S: 4×3-input AND + 1×4-input OR; C: 3×3-input AND + 1×3-input OR); XOR form: 2 XOR + 2 AND + 1 OR = 5 gates with S₁ shared.',
            figures: [
              {
                caption: 'The gate census side by side: the XOR form\u2019s 2 + 2 + 1 = 5 gates against the SOP form\u2019s 7 AND + 2 OR = 9 — the same eight rows, two very different bills.',
                svg: dld42CensusSvg(),
              },
            ],
          },
          {
            q: 'Program the 4-bit adder-subtractor for both operations on the same operands 0111 and 0011: state what the mode line M does to the b inputs and to c₀ in each mode, and give the chain\u2019s answer in each case.',
            solution: [
              "Take addition mode, M = 0: each $b_i \\oplus 0 = b_i$ passes its bit through untouched — the pinned identity $x \\oplus 0 = x$ — and $c_0 = 0$, so the chain adds 0111 + 0011: the flagship ripple trace, answer 1010 with carry-out 0.",
              "So subtraction mode, M = 1: each $b_i \\oplus 1$ flips its bit — the word 0011 becomes 1100, since any 4-bit word XOR 1111 is its bitwise complement — and $c_0 = M = 1$ injects the increment.",
              "Now the effective addend: $1100 + 1 = 1101$ — the engine-pinned 2's complement of the subtrahend.",
              "Check the chain: it computes 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, the pinned identity, with the discarded carry worth 16.",
              "Hence one chain answers 1010 in add mode and 0100 in subtract mode: the mode line's XOR bank plus the $c_0$ wire is the entire difference between the two operations.",
            ],
            answer: 'M = 0: 0111 + 0011 = 1010 with carry-out 0; M = 1: complement to 1100 with c₀ = 1 — effectively 0111 + 1101 — and the answer is 0100 (mod 16), that is, 7 − 3 = 4.',
          },
        ],
      },
    ],
  },
]
