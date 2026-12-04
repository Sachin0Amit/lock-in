import type { Block } from '../../../src/data/library/types'
import { dld42RippleSvg, dld42BorrowSvg } from './part-dld42-a'

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part B: the MIDDLE THIRD — the 4-bit ripple flagship with its delay
 * derivation, the subtractor family with the borrow cascade, and the
 * opening of the 2's-complement reading.
 * ===================================================================== */

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'The Ripple Flagship: Four Cells, One Number',
  },
  {
    kind: 'para',
    text: "Wire four full adders in a row and you can add two 4-bit numbers. Cell i receives the operand bits $a_i$ and $b_i$ plus the carry $c_i$ from the cell of the next lower weight, and it produces the sum bit $S_i$ and the carry $c_{i+1}$ for the cell of the next higher weight. The only wires that cross cell boundaries are these carries — three of them inside a 4-bit chain, plus the carry-in $c_0$ entering at the bottom and the carry-out $c_4$ leaving at the top. The operand bits all arrive at once, which is why the architecture is called a parallel adder; the answer's digits all leave at once too. But honest advertising would print the second name at the same font size: ripple carry adder, because the one quantity no cell can compute alone — the chain's carry — must travel through every cell between its birth and the top.",
  },
  {
    kind: 'para',
    text: "Fix the witness numbers now; the engine has pinned every row. Add $a = 0111$ (that is 7) to $b = 0011$ (that is 3) on a 4-bit chain with $c_0 = 0$. Column by column: bit 0 adds (1, 1, 0); bit 1 adds (1, 1, 1); bit 2 adds (1, 0, 1); bit 3 adds (0, 0, 1). Expected answer: $1010$, which is 10, with no carry escaping past the top. Figure 2 shows the four cells with their input rows and outputs; the carry wires — 1, then 1, then 1 again, then 0 out — are the entire story of the machine's patience.",
  },
  {
    kind: 'figure',
    caption: "Figure 2. The 4-bit ripple adder computing 0111 + 0011: each cell shows its column's inputs (aᵢ, bᵢ, carry-in) and its outputs; the carry values 1, 1, 1 ripple rightward cell by cell, the final carry-out is 0, and the sum reads S₃S₂S₁S₀ = 1010.",
    svg: dld42RippleSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run 0111 + 0011 through the four-cell ripple, column by column.',
    steps: [
      "Take bit 0, weight 1: the row is $(a_0, b_0, c_0) = (1, 1, 0)$, and $1 + 1 + 0 = 2 = 10_2$ — so $S_0 = 0$ and the carry $c_1 = 1$ leaves the cell.",
      "So bit 1, weight 2, receives it: $(1, 1, 1)$ adds to $3 = 11_2$ — $S_1 = 1$, and $c_2 = 1$ again.",
      "Now bit 2, weight 4: $(1, 0, 1)$ adds to $2 = 10_2$ — $S_2 = 0$, and $c_3 = 1$ keeps rippling.",
      "Check bit 3, weight 8: $(0, 0, 1)$ adds to 1 — $S_3 = 1$, and $c_4 = 0$: the ripple dies at the top with nothing left to carry.",
      "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with final carry-out 0 — $7 + 3 = 10$, engine-verified row by row — and notice that every cell after the first needed its predecessor's answer before it could even begin.",
    ],
  },
  {
    kind: 'table',
    caption: "The ripple trace of 0111 + 0011 as a table: each row is one cell's moment, and each carry-out is the next row's carry-in.",
    head: ['Column', 'Inputs (a, b, carry-in)', 'Sum bit', 'Carry-out', "The column's arithmetic"],
    rows: [
      ['bit 0 · weight 1', '(1, 1, 0)', 'S₀ = 0', 'c₁ = 1', '1 + 1 + 0 = 2 = 10₂'],
      ['bit 1 · weight 2', '(1, 1, 1)', 'S₁ = 1', 'c₂ = 1', '1 + 1 + 1 = 3 = 11₂'],
      ['bit 2 · weight 4', '(1, 0, 1)', 'S₂ = 0', 'c₃ = 1', '1 + 0 + 1 = 2 = 10₂'],
      ['bit 3 · weight 8', '(0, 0, 1)', 'S₃ = 1', 'c₄ = 0', '0 + 0 + 1 = 1'],
    ],
  },
  {
    kind: 'para',
    text: "Now the question every examiner asks about this circuit: what does the ripple cost in time? The unit is the gate level — one gate crossed, one level spent — and a path's level count is the honest structural delay, independent of any particular chip's speed. In the two-half-adder cell, look at what the incoming carry must cross. The operand-only signals settle first: $S_1 = a \\oplus b$ and $C_1 = ab$ depend on no carry, so they are ready before any ripple begins. When $c_i$ then arrives, it enters the product $C_2 = S_1 c_i$ — one AND — and the result joins $C_1$ at the OR gate — one more level. Two gates per cell, and only the carry path matters for the chain's worst case, because it is the only path that repeats across cells.",
  },
  {
    kind: 'derivation',
    title: 'The honest price of rippling',
    statement: "Derive, structurally, the worst-case gate-level price of the carry-out of a 4-stage ripple adder built from two-half-adder cells — a derivation about the wiring, not a datasheet about any chip.",
    steps: [
      {
        label: 'Operand front end',
        formula: "S_1 = a \\oplus b, \\;\\; C_1 = ab",
        explanation: "Each cell's first half adder sees only its own operand bits, so these signals settle once, ahead of the ripple; they are not on the carry-in to carry-out path.",
      },
      {
        label: 'The carry crosses two gates',
        formula: "C_{\\text{out}} = C_1 + S_1 \\cdot c_{\\text{in}}",
        explanation: "The incoming carry passes one AND — forming the product with the already-settled S₁ — and then one OR, joining C₁: 2 gate levels per cell, on the worst path.",
      },
      {
        label: 'Chain four cells',
        formula: "c_4 \\;\\text{waits}\\; 4 \\times 2 = 8 \\;\\text{levels}",
        explanation: "The worst case is a carry born at bit 0 — the (1, 1, 0) row of our trace — that must exit at the top, paying 2 levels in each of the four cells it crosses.",
      },
      {
        label: 'The topmost sum waits longer still',
        formula: "S_3 = S_{1,3} \\oplus c_3",
        explanation: "The last sum bit XORs the settled half-sum with $c_3$, which has already paid $3 \\times 2$ levels inside the first three cells — so the top sum is the chain's last honest output.",
      },
    ],
    result: "A 4-stage ripple prices its worst-case carry-out at $4 \\times 2 = 8$ gate levels, and its topmost sum bit can wait on $3 \\times 2$ levels plus a final XOR — the structural price of carrying one bit at a time.",
  },
  {
    kind: 'para',
    text: "The number 8 deserves its box, but the shape of the argument deserves more: the price is linear in the width. The same derivation prices an n-cell chain at 2n levels — double the digits, double the wait — and linear waits do not scale to wide machines. The escape, previewed in the NPTEL combinational lectures (L19) and priced fully in chapter 5 and in Computer Organization and Architecture, is the carry look-ahead adder: observe that the factored form $C = C_1 + S_1 c_{\\text{in}}$ already names each cell's two contributions — $C_1$ generates a carry regardless of the neighbor, $S_1$ propagates an incoming carry — and compute all the carries at once from the operand pairs instead of waiting for them to walk. The ripple adder remains the canonical trade: the fewest wires and the simplest control, bought with the slowest carry in the business.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE reflex: count levels, not nanoseconds',
    text: "Examinations ask this circuit's delay question in exactly one honest form — gate levels — and the ripple adder is the standard prop. Train three reflexes. First, only the carry path repeats across cells; the operand front end settles once. Second, per cell the carry crosses an AND and then an OR — 2 levels — so n cells price at 2n, and the pinned 4-bit case answers 8. Third, the slowest output is not the final carry but the top sum bit, which waits for the carry into the last cell and then pays its own XOR. A fourth reflex guards the wording: 'the propagation delay of which output' — read carefully, because $c_4$ and $S_3$ price differently. Combinational arithmetic is among the most-asked circuit skills in the GATE examination's Digital Logic section, and this one derivation covers half of it.",
  },
  {
    kind: 'heading',
    text: 'Subtractors and the Borrow Cascade',
  },
  {
    kind: 'para',
    text: "Subtraction on paper is addition's mirror with one new move: the borrow. Work column by column, lowest weight first; when the minuend bit cannot pay the subtrahend bit — 0 minus 1 — take 1 from the next-higher column, where it is worth 2, and the debt travels upward as a signal, exactly as the carry did. The design procedure therefore produces a mirror family: the half subtractor, with two inputs and two outputs — difference D and borrow B — and the full subtractor, with the third input z for the borrow arriving from the column below. Nothing about the procedure changes; only the arithmetic inside the rows does, and the engine has pinned those rows too.",
  },
  {
    kind: 'table',
    caption: "The half subtractor's four rows, engine-pinned: D = [0, 1, 1, 0] — the same column as the half adder's S — and B = [0, 1, 0, 0], the borrow firing only on 0 − 1.",
    head: ['x (minuend)', 'y (subtrahend)', 'D (difference)', 'B (borrow)'],
    rows: [
      ['0', '0', '0', '0'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "Read the columns. D is 1 exactly when the inputs disagree — $D = x \\oplus y$, the very same function as the half adder's sum; one logic, two meanings, and the gate neither knows nor cares. B is 1 exactly on the row x = 0, y = 1 — $B = x'y$: the borrow is the AND of 'the minuend is short' with 'the subtrahend demands'. The arithmetic checks out row by row through the identity $D = 2B + x - y$: on the borrowing row, $2 \\cdot 1 + 0 - 1 = 1 = D$; on every other row B = 0 and D is simply $x - y$. Notice how the two-output discipline carries the whole story: the pair (D, B) is a two-bit sentence — 'here is this column's answer, and here is what it owes its neighbor'.",
  },
  {
    kind: 'para',
    text: "The full subtractor adds the third input — z, the borrow already owed by the column below — and subtracts all three at once: $x - y - z$. The engine's eight rows are pinned, and they hide one identity and one difference, each worth its own headline. The identity: the D column is [0, 1, 1, 0, 1, 0, 0, 1] — bit for bit the full adder's S column, because $x - y - z$ leaves the same odd-count footprint on the low bit that $x + y + z$ does. The difference: the B column is [0, 1, 1, 1, 0, 0, 0, 1], and that is NOT the full adder's C column [0, 0, 0, 1, 0, 1, 1, 1] — the two output columns disagree on four of the eight rows: 001, 010, 101 and 110.",
  },
  {
    kind: 'table',
    caption: "The full subtractor's eight rows, engine-pinned. The D column repeats the full adder's S exactly; the B column [0, 1, 1, 1, 0, 0, 0, 1] is a different function from the carry column [0, 0, 0, 1, 0, 1, 1, 1] — compare rows 001, 010, 101 and 110.",
    head: ['x', 'y', 'z (borrow-in)', 'D (difference)', 'B (borrow-out)'],
    rows: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '1', '1', '1'],
      ['0', '1', '0', '1', '1'],
      ['0', '1', '1', '0', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '0', '1', '0', '0'],
      ['1', '1', '0', '0', '0'],
      ['1', '1', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Algebra explains the difference precisely. The borrow simplifies to $B = x'y + x'z + yz$ — the voter's three pairs with the minuend's complement standing in for the minuend in the two products that mention it, so B is exactly the carry formula evaluated with x complemented where x appears. The mismatch rows follow from that polarity: when x = 1 the carry counts x as a vote in favor of carrying, while the borrow counts x = 1 as money in the bank — a vote against borrowing. The four rows where this shows are exactly 001 and 010, where the subtractor must borrow although the adder does not carry, and 101 and 110, where the adder carries but the subtractor, being rich in minuend, needs nothing. One complemented input, four flipped rows — that is the entire distance between the two circuits.",
  },
  {
    kind: 'equation',
    latex: "D = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad B = x'y + x'z + yz",
    note: "The full subtractor's pinned pair: the difference is the full adder's sum to the last bit; the borrow is the carry's algebra with the minuend complemented — a different function on four of eight rows.",
  },
  {
    kind: 'figure',
    caption: "Figure 3. The borrow cascade of 0110 − 0011 as a vertical chain of four full subtractors: the borrow-in is 0 at the bottom, the values 1 and 1 ripple upward through the first two cells, 0 through the third, and the borrow-out is 0 at the top; the difference reads D₃D₂D₁D₀ = 0011.",
    svg: dld42BorrowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Run 0110 − 0011 through the full-subtractor cascade.',
    steps: [
      "Take bit 0, weight 1: $(x_0, y_0, z) = (0, 1, 0)$ — 0 cannot pay 1, so the column borrows: $D_0 = 1$ and a borrow of 1 goes up.",
      "So bit 1 receives the debt: $(1, 1, 1)$ — $1 - 1 - 1 = -1$, borrow again: $D_1 = 1$, and the borrow of 1 continues upward.",
      "Now bit 2: $(1, 0, 1)$ — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, the outgoing borrow is 0, and the cascade heals.",
      "Check bit 3: $(0, 0, 0)$ — nothing to subtract, nothing owed: $D_3 = 0$, final borrow-out 0.",
      "Hence $D_3D_2D_1D_0 = 0011$ with no outstanding debt — $6 - 3 = 3$, engine-pinned row by row — and the borrow's upward walk mirrors the carry's exactly.",
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The borrow is not the carry',
    text: "Two slips account for most lost marks here. The first: 'the full subtractor is a full adder with relabelled ports' — false on four of eight rows; the D column matches S, but B does not match C, so a circuit built to carry will mis-borrow exactly on rows 001, 010, 101 and 110. The second slip is directional: in the cascade the borrow travels from lower weight to higher weight — upward in Figure 3, rightward in a horizontal drawing — the same direction as the carry, because both signals address the next-higher column. But they mean opposite things: a carry is value a column sends up because it cannot hold it, while a borrow is value a column takes from above because it cannot pay. Same wire direction, opposite arithmetic sign — the double reading of one cascade.",
  },
  {
    kind: 'para',
    text: "There is a second, deeper way to subtract, and chapter 1 promised it. Lesson 1.3 established that subtraction can be replaced by addition of the complement — no borrows anywhere, at the price of one complementation. Now that a real adding machine exists, that promise becomes wiring, and it is the wiring real machines chose. The next section spends it.",
  },
  {
    kind: 'heading',
    text: 'Subtraction as Addition: The Adder-Subtractor',
  },
  {
    kind: 'para',
    text: "Fix the witness again: $7 - 3$ on 4-bit words. The subtrahend is 0011; its 4-bit 2's complement is 1101 — engine-pinned, and derivable two ways that must agree. The procedural way: invert every bit, 0011 → 1100, then add 1, so $1100 + 1 = 1101$. The value way: a 4-bit word measures value mod $2^4 = 16$, and the complement of 3 is $16 - 3 = 13 = 1101$. Now add instead of subtracting: $0111 + 1101 = 7 + 13 = 16 + 4$, a five-bit raw sum whose leading bit is worth exactly 16 — and in mod-16 arithmetic that bit is discarded, leaving $0100 = 4 = 7 - 3$. The engine pins the identity complete: 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3. No borrow was ever computed; the cascade of Figure 3 and this addition are two machines for the same difference.",
  },
  {
    kind: 'example',
    title: 'Illustration 5. Compute 7 − 3 by complement addition on the 4-bit chain.',
    steps: [
      "Take the subtrahend 0011 and complement it: invert each bit to reach 1100, then add 1 to reach 1101 — the engine-pinned 2's complement, equivalently $16 - 3 = 13$.",
      "So feed the adder 0111 and 1101 instead of 0111 and 0011: the chain runs its ordinary ripple, exactly as in Figure 2.",
      "Now read the raw result: $7 + 13 = 16 + 4$, so the five wires carry 1 0100 — the sum string 0100 plus a carry-out 1 worth 16.",
      "Check the discard: mod-16 arithmetic drops the 16, and $0100 = 4$ remains.",
      "Hence the same four cells that answered 1010 for $7 + 3$ now answer 0100 for $7 - 3$ — one machine, two operations, zero extra cells.",
    ],
  },
  {
    kind: 'para',
    text: "How does a machine switch between the two readings without rewiring? The adder-subtractor adds one XOR gate per bit and one wire. Each subtrahend bit $b_i$ passes through $b_i \\oplus M$ before reaching its cell, where M is the mode line; and M also feeds the chain's carry-in $c_0$. With M = 0, every XOR passes its bit through unchanged and $c_0 = 0$: the box adds, and on our operands it produces the flagship trace 1010. With M = 1, every XOR inverts its bit — 0011 becomes 1100, the 1's complement — and the $c_0 = 1$ supplies the increment: the chain effectively adds $0111 + 1100 + 1 = 0111 + 1101$, the pinned complement sum, and answers 0100. The XOR as a controlled inverter is lesson 4.5's territory — the engine pins the word-level law that any 4-bit word XOR 1111 is its own bitwise complement — and here it is doing arithmetic duty on the subtrahend bus.",
  },
  {
    kind: 'algorithm',
    title: "The adder-subtractor's mode switch",
    lines: [
      { code: 'M ← 0 for addition, 1 for subtraction', note: 'One line chooses the operation for the whole chain.' },
      { code: 'b*ᵢ ← bᵢ ⊕ M, for every column i', note: 'The controlled inverter: M = 0 passes bits through untouched; M = 1 complements them — 0011 becomes 1100.' },
      { code: 'c₀ ← M', note: 'The mode bit enters as the bottom carry, supplying the +1 that turns the 1\u2019s complement into the 2\u2019s complement: 1100 + 1 = 1101.' },
      { code: '(Sᵢ, cᵢ₊₁) ← FA(aᵢ, b*ᵢ, cᵢ)', note: 'The same four full-adder cells ripple exactly as in pure addition — nothing else changes.' },
      { code: 'answer ← S₃S₂S₁S₀; discard c₄', note: 'In subtract mode a c₄ of 1 is the discarded 16 of mod-16 arithmetic; in add mode it is overflow information for a wider story.' },
    ],
    note: 'On the pinned operands: M = 0 gives the ripple trace 0111 + 0011 = 1010; M = 1 gives 0111 + 1101 = 0100 (mod 16) — that is, 7 + 3 = 10 or 7 − 3 = 4 from one box.',
  },
]
