import type { Block } from '../../../src/data/library/types'
import { dld43ArrayGridSvg, dld43BoothNegTableSvg, dld43RecodingPanelSvg, dld43RestoreFlowSvg } from './part-dld43-a'

/**
 * Digital Logic Design 4.3 — Multiplication and Division: the
 * Shift-and-Add Discipline. Part C: the last third — restoring
 * division, the array alternative, the census, the quiz (key
 * [3, 1, 4, 2, 0]) and the exercises. Every numeric claim is
 * engine-pinned in docs/research/dld-ch04-wip/pins-dld4.txt.
 */

export const blocks43c: Block[] = [
  { kind: 'heading', text: "Restoring Division: the Trial Subtract" },

  {
    kind: 'para',
    text: "Division inverts the multiplication discipline. Instead of consuming the multiplier from the bottom while the product accumulates above it, the machine consumes the dividend from the top while the quotient grows underneath it. Paper long division already has the right shape — pull dividend bits down until the prefix can absorb one divisor, subtract, repeat — and the register machine mechanizes exactly that. Load the dividend into the double register $[R \\,|\\, Q]$ with $R$ empty, hold the divisor in $D$, and run one cycle per quotient bit. Every division must land on the unique pair satisfying the division identity below, and the restoring machine reaches it without ever knowing the identity — the check at the end is ours, not its.",
  },
  {
    kind: 'formula',
    name: "The division identity",
    latex: "N \\;=\\; q \\cdot d + r, \\qquad 0 \\le r < d",
    note: "For a dividend $N$ and divisor $d$ there is exactly one quotient $q$ and remainder $r$ with $r$ smaller than $d$; every discipline in this lesson must land on that pair.",
  },
  {
    kind: 'algorithm',
    title: "Restoring division (unsigned)",
    lines: [
      { code: "load Q ← dividend, R ← 0, D ← divisor", note: "The double register [R | Q] carries the shifting remainder and the unfinished dividend together." },
      { code: "for i = 0 … n − 1:", note: "One cycle per quotient bit — the same census as multiplication, spent on the other operation." },
      { code: "    shl [R | Q]", note: "Division shifts LEFT: the dividend is consumed from its most significant end." },
      { code: "    R ← R − D   (trial subtract)", note: "A question asked in arithmetic: does the divisor fit into the prefix examined so far?" },
      { code: "    if R < 0 then R ← R + D; Q0 ← 0", note: "The restore: undo the subtract, put the old remainder back, write quotient bit 0." },
      { code: "    else Q0 ← 1", note: "The subtract stood: keep the new remainder, write quotient bit 1." },
      { code: "quotient ← Q, remainder ← R", note: "The identity N = q·d + r with 0 ≤ r < d is guaranteed; the machine never states it, it just lands there." },
    ],
    note: "The restore step is what names the algorithm: a failed trial subtract is literally undone — restored — before the cycle closes.",
  },
  {
    kind: 'para',
    text: "The cycle's heart is the trial subtract, and it deserves honest wording. After the left shift brings the next dividend bit into $R$, the machine subtracts $D$ tentatively — a question asked in arithmetic: does the divisor fit into the prefix examined so far? If the result would go negative, the answer is no: the machine adds $D$ back — restores — and writes quotient bit 0. If the result is zero or positive, the answer is yes: the subtract stands and the quotient bit is 1. The restore is not a malfunction and not an embarrassing wasted undo; it is how the machine says 'not yet'. The worst case spends a restore in every cycle, which is exactly why the closing census prices restoring division at up to $n$ subtractions.",
  },
  {
    kind: 'example',
    title: "Illustration 4. Divide 13 by 4, restoring, four-bit",
    steps: [
      "Take the dividend $1101$ (13) loaded into the double register $[R \\,|\\, Q]$ — $R$ empty, $Q$ full — and the divisor $D = 0100$ (4); four cycles ahead, one per quotient bit, each opening with a left shift.",
      "Cycle 0: the shift brings the dividend's leading bit into $R$, the trial subtract asks whether 4 fits — it does not, the result would go negative — so the machine restores $R$ and writes quotient bit 0: the pinned row reads $(0,\\ R = 1,\\ \\text{restore},\\ Q = 10)$, with $Q$ printed as its decimal reading.",
      "Cycle 1: shift and trial subtract again — the prefix is still too small, another restore — the pinned row $(1,\\ R = 3,\\ \\text{restore},\\ Q = 4)$: two leading bits of 13 examined, and 4 has not fitted yet.",
      "Cycle 2: shift and trial subtract — this time the remainder holds, the subtract stands and the quotient bit is 1 — the pinned row $(2,\\ R = 2,\\ \\text{sub-ok},\\ Q = 9)$.",
      "Cycle 3: shift and trial subtract — clean again — the pinned row $(3,\\ R = 1,\\ \\text{sub-ok},\\ Q = 3)$, and the dividend is spent.",
      "Hence the quotient register holds $0011$ (3) and the remainder register $0001$ (1), and the identity checks on pinned numbers alone: $13 = 3 \\times 4 + 1$.",
    ],
    answer: "quotient $0011$ (3), remainder $0001$ (1) — and $13 = 3 \\times 4 + 1$",
  },
  {
    kind: 'table',
    caption: "The pinned restoring rows for $13 \\div 4$: $R$ is the register after each cycle's shift-or-successful-subtract, and $Q$ is the quotient register's decimal reading after the cycle. Two restores, then two clean subtracts.",
    head: ["Cycle", "R after the cycle", "Verdict", "Q after the cycle"],
    rows: [
      ["0", "1", "restore", "10"],
      ["1", "3", "restore", "4"],
      ["2", "2", "sub-ok", "9"],
      ["3", "1", "sub-ok", "3"],
    ],
  },
  {
    kind: 'figure',
    caption: "The restoring-division loop for $13 \\div 4$: load, shift left, trial subtract, branch on the sign of $R$ — restore and write 0, or keep and write 1 — looping four times before the exit. The side table carries the four pinned rows and the result: quotient $0011$ (3), remainder $0001$ (1), with the check $13 = 3 \\times 4 + 1$.",
    svg: dld43RestoreFlowSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Left here, right there",
    text: "Multiplication and division shift in opposite directions, and mixing them up is the most common table-reading error. The multiplier consumes its operand from the least significant end, so its cycles shift $[A \\,|\\, Q]$ right; the divider consumes its operand from the most significant end, so its cycles shift $[R \\,|\\, Q]$ left. The second confusion is reading the divider's $Q$ column as a running product: those entries are the quotient register filling bit by bit — the quotient only becomes whole at the last cycle.",
  },
  {
    kind: 'para',
    text: "One engine witness extends the table without any new machinery: $1010 \\div 0011$. The engine certifies quotient 3 and remainder 1, and the identity checks on pinned numbers alone — $3 \\times 3 = 9$, and $10 - 9 = 1$, so $10 = 3 \\times 3 + 1$, with the remainder safely below the divisor. The exercise set asks you to make that verification carefully and to say where each quotient bit comes from. Notice, too, what the witness shares with the flagship: the same four-cycle shape, the same one-verdict-per-cycle rhythm — only the verdicts' pattern differs, because the operands differ.",
  },

  { kind: 'heading', text: "The Array Alternative" },

  {
    kind: 'para',
    text: "Every sequence above spends cycles because it reuses one adder $n$ times. The alternative is to stop sharing: pay silicon once and let combinational logic produce the whole product in a single propagation. For four-bit operands the engine census is exact — $4 \\times 4 = 16$ AND gates form the partial products, one dot for every multiplicand bit against every multiplier bit — and above the dots sits a carry-save adder tree that compresses the partial-product rows without waiting for carries to ripple the length of the word. One propagation, no cycles: a multiply becomes, at last, a single-transfer operation of the kind the register-transfer list was missing. NPTEL's combinational lectures anchor exactly this reading of the array multiplier.",
  },
  {
    kind: 'para',
    text: "The tree's raw material is seat 4.2's full adder, used in an unfamiliar role. A full adder takes three input bits and emits a sum bit and a carry bit; wired into a wall, a layer of them compresses any three rows of partial products into two rows, and repeated layers squeeze the four rows of sixteen AND dots down to two. A final carry-propagate adder — the ripple of seat 4.2, or its faster cousins from a computer architecture course — then closes the last two rows into the product word. The census to remember is short: $4 \\times 4 = 16$ AND dots at four bits, and the dot count grows with the square of the word width. Sixteen is the engine's number; the $n^2$ growth is the architectural price the next course will ask you to defend.",
  },
  {
    kind: 'para',
    text: "That trade — $n$ clocked cycles against a wall of gates — is the speed-versus-silicon decision, and it belongs to Computer Organization and Architecture more than to logic design. The sequential machine's gate bill stays flat as words widen, while its time grows linearly, one cycle per bit. The array's time is one propagation, while its gate count grows with $n^2$, and the carry-save tree adds full adders on top of the dots. Chapter 5 will meet the same choice wearing different clothes when MSI blocks — decoders, multiplexers, read-only memories and programmable logic arrays — let a designer buy a whole function off the shelf instead of sequencing it. Seen from that shelf, the array multiplier is a truth table poured into hardware all at once.",
  },

  { kind: 'heading', text: "The Discipline's Census" },

  {
    kind: 'derivation',
    title: "The census: what each design spends",
    statement: "Count the cycles and the worst-case work of the two sequential disciplines, and the gates of the combinational alternative — the three numbers that price every multiplier and divider in this lesson.",
    steps: [
      {
        label: "Cycles of the multiplying sequences",
        explanation: "An $n$-bit multiplier offers exactly $n$ bits to test, one per cycle — plain shift-and-add and Booth alike. Booth's recoding changes which cycles carry an add, never the count: it buys fewer adds, not fewer cycles.",
      },
      {
        label: "Subtracts of the restoring sequence",
        explanation: "Restoring division spends one trial subtract per cycle, and in the worst case every one of them goes negative and is restored — at most $n$ subtractions for an $n$-bit dividend, as the flagship's two restores out of four cycles hint.",
      },
      {
        label: "Gates of the array",
        formula: "4 \\times 4 \\;=\\; 16",
        explanation: "The all-combinational alternative lays down one AND dot per operand-bit pair: sixteen at four bits, with the census growing as the square of the word width, plus the carry-save tree above the dots — one propagation, no cycles.",
      },
    ],
    result: "$n$ cycles for either multiplying sequence, at most $n$ trial subtracts for restoring division — or $n^2$ AND dots and a single propagation for the array: time against silicon.",
  },
  {
    kind: 'para',
    text: "Look back over the lesson from one page's height. Seat 4.1 gave the design procedure; seat 4.2 built the arithmetic organs; this seat showed that two more operations come free — not by new gates but by disciplining sequences of the old ones: test a bit or a pair, add or subtract, shift, repeat $n$ times. The three flagships — the unsigned ladder $1011 \\times 0101 = 0110111$, the Booth pair rule closing $(+3) \\times (+2)$ and $(-3) \\times (+2)$ with no sign correction, and the restoring trace with $13 = 3 \\times 4 + 1$ — are the three question shapes examinations ask from this material. Seat 4.4 carries the chapter into code converters and multilevel circuits, seat 4.5 closes the exclusive-OR family album whose differ-test you met in the pair rule, and seat 4.R reassembles the whole unit. The discipline's name, one last time, is literal: shift, and add.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Booth's control examines the pair $(Q_0, Q_{-1}) = (1, 0)$. What does the machine do before its shift?",
        options: [
          "Nothing at all — the pair is uniform, so the cycle is a pure shift.",
          "$A \\leftarrow A + B$, because a 1 is in sight.",
          "Shift $[A \\,|\\, Q]$ left, then add $B$.",
          "$A \\leftarrow A - B$ — the pair marks a run's bottom.",
          "Halt: the multiplier is exhausted.",
        ],
        answer: 3,
        explain: "The pinned rule sends $(1,0)$ to a subtract: the machine has just stepped onto the least significant end of a run of 1s, and the recoding charges that run one subtract at its bottom (option 3). Option 0 confuses the uniform pairs — 00 and 11 are the shift-only cases, not 10. Option 1 reverses the rule: $(0,1)$, the run's top, is the adding pair. Option 2 shifts the wrong way — Booth's cycles always end with an arithmetic shift right of $[A \\,|\\, Q \\,|\\, Q_{-1}]$; division is the discipline that shifts left. Option 4 forgets the census: exactly $n$ cycles run, one per multiplier bit, and nothing halts early.",
      },
      {
        q: "The unsigned shift-and-add flagship of this lesson computes $1011 \\times 0101$. Which line is the final accumulator content?",
        options: [
          "$1011$ — the multiplicand, never accumulated further.",
          "$0110111 = 55$, the pinned eight-bit word $00110111$.",
          "$01011010$ — the $1010 \\times 1001$ witness.",
          "$00010101$ — the $0111 \\times 0011$ witness.",
          "$101100$ — one partial product, at weight 4.",
        ],
        answer: 1,
        explain: "The four pinned partial products are $1011$, $0$, $101100$ and $0$; summing the two live rows gives $11 + 44 = 55 = 0110111$, which the double register holds as $00110111$ (option 1). Option 0 stops after the first row, as if the accumulator never advanced past cycle 0. Option 2 quotes the other engine witness, $1010 \\times 1001 = 01011010$ (90) — a different product entirely. Option 3 quotes the third witness, $0111 \\times 0011 = 00010101$ (21). Option 4 is the cycle-2 partial product $101100$ alone — one row of the ladder mistaken for the sum.",
      },
      {
        q: "In the pinned restoring division $13 \\div 4$, what happens in cycle 0?",
        options: [
          "The trial subtract succeeds and the quotient bit is 1.",
          "The trial subtract leaves $R = 3$ — the cycle's pinned remainder.",
          "The machine halts: the dividend's first bit cannot cover the divisor.",
          "The pair shifts right and the dividend's LSB is tested.",
          "The trial subtract would go negative, so $R$ is restored and the quotient bit is 0.",
        ],
        answer: 4,
        explain: "Cycle 0's pinned row is $(0, R = 1, \\text{restore}, Q = 10)$: after the left shift, the trial subtract $1 - 4$ would drive the remainder negative, so the machine puts $R$ back and writes quotient bit 0 (option 4, the last one). Option 0 is wrong twice over — cycle 0 restores, and it is cycles 2 and 3 that carry the sub-ok verdicts. Option 1 quotes a real pinned value from the wrong cycle: $R = 3$ belongs to cycle 1's row $(1, 3, \\text{restore}, 4)$. Option 2 invents an early halt — the discipline always spends all four cycles, whatever the early bits look like. Option 3 shifts the wrong way and tests the wrong end: division shifts $[R \\,|\\, Q]$ left and consumes the dividend from the top, and no pair is examined at all — the pair test belongs to Booth.",
      },
      {
        q: "The Booth machine finishes $(-3) \\times (+2)$ with $[A:Q] = 11111010$. What correction follows?",
        options: [
          "Complement the product — one operand was negative.",
          "Run a fifth cycle to add the multiplicand once more.",
          "None — $11111010$ is already $-6$ in two's complement.",
          "Set $Q_{-1} = 1$ and repeat the last shift.",
          "Add $1011$ to clear the sign extension.",
        ],
        answer: 2,
        explain: "Booth needs no sign correction — that is the point of the recoding. The adds and subtracts already work in two's complement, and the arithmetic shift repeats $A$'s sign bit, so the trace closes at $11111010 = -6$ directly (option 2). Option 0 describes the magnitude-then-fix scheme Booth replaces — a real method, but not this one. Option 1 violates the census: exactly $n = 4$ cycles run, one per multiplier bit. Option 3 misuses the latch — $Q_{-1}$ is an input to the pair test, not a correction flag. Option 4 invents a magic constant: $1011$ is this lesson's flagship multiplicand, unrelated to the trace at hand.",
      },
      {
        q: "The all-combinational $4 \\times 4$ array multiplier is built to finish in one propagation. How many AND gates form its partial products, and how many clocked cycles does it spend?",
        options: [
          "16 AND gates — $4 \\times 4$ — and zero cycles.",
          "8 AND gates and 4 cycles.",
          "16 AND gates and 4 cycles.",
          "4 AND gates and 16 cycles.",
          "32 AND gates and zero cycles.",
        ],
        answer: 0,
        explain: "The engine census pins the partial-product layer at $4 \\times 4 = 16$ AND dots, and the array's whole virtue is that signals propagate once through the gates into the destination register — no clocked cycles at all (option 0). Option 1 halves the census and slips back to the register machine's cycle count. Option 2 keeps the right gate count but welds it to the sequential discipline's $n = 4$ cycles — the very cost the array exists to remove. Option 3 swaps the two numbers into nonsense. Option 4 doubles the census: the carry-save tree above the dots adds seat 4.2's full adders, not more AND gates.",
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
            q: "Multiply $1010 \\times 1001$ with the unsigned shift-and-add ladder: read the multiplier's bits LSB to MSB, list the four partial products, track the accumulator, and state the eight-bit product.",
            solution: [
              "Take the operands as the machine loads them: multiplicand $B = 1010$ (10), multiplier $Q = 1001$ (9), accumulator empty — the engine-pinned witness pair.",
              "Read the multiplier LSB to MSB: the bits are $1, 0, 0, 1$, and each bit gates one row of the ladder at its own weight.",
              "Cycle 0 tests the first bit, 1: the row is $B$ itself, $1010$ (10), and the accumulator holds 10.",
              "Cycles 1 and 2 test bits 0 and 0: both rows are 0 and the accumulator stays at 10 — the adder idles but the shifts still happen.",
              "Cycle 3 tests the top bit, 1, at weight 8: the row is $1010000$ — the multiplicand lifted three weights (80) — and the accumulator closes at $10 + 80 = 90$.",
              "Hence the product is $90$, and the double register holds the pinned witness word $01011010$.",
            ],
            answer: "$1010 \\times 1001 = 01011010$ (90)",
          },
          {
            q: "The engine's restoring-division rows for $13 \\div 4$ are pinned as $(0, 1, \\text{restore}, 10)$, $(1, 3, \\text{restore}, 4)$, $(2, 2, \\text{sub-ok}, 9)$, $(3, 1, \\text{sub-ok}, 3)$. Read off the quotient, the remainder and the number of restores, then verify the division.",
            solution: [
              "Take the four rows in order; each is one cycle of the $[R \\,|\\, Q]$ machine with dividend $1101$ (13) and divisor $D = 0100$ (4).",
              "The verdict column shows two restores (cycles 0 and 1) and two clean subtracts (cycles 2 and 3), so two quotient bits are 0 and two are 1 — written LSB first as the cycles run.",
              "The last row closes with $Q = 3$, the quotient register's final reading — the pinned word $0011$ — and $R = 1$, the pinned remainder word $0001$.",
              "Check the identity on pinned numbers alone: $3 \\times 4 = 12$ and $13 - 12 = 1$, so $13 = 3 \\times 4 + 1$ — the dividend is reconstructed exactly, and the remainder is safely below the divisor.",
              "Hence quotient 3, remainder 1, with two restores along the way.",
            ],
            answer: "quotient $0011$ (3), remainder $0001$ (1); two restores — and $13 = 3 \\times 4 + 1$",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Recast the multipliers $0111$ and $01110$ in the $2^{k+1} - 2^{m}$ form, and say where Booth's machine places its one add and one subtract for each run.",
            solution: [
              "Take $0111$ first: a run of three 1s stretching from weight 1 up to weight 4, and the pinned recoding reads $0111 = 1000 - 0001$, that is $7 = 8 - 1$.",
              "So the run's top pays the add — the $(0,1)$ pair fires $A \\leftarrow A + B$ at weight 8 — and the run's bottom pays the subtract — the $(1,0)$ pair fires $A \\leftarrow A - B$ at weight 1.",
              "Now take $01110$: the pinned recoding reads $01110 = 10000 - 00010$, that is $14 = 16 - 2$ — the top add lands at weight 16, the bottom subtract at weight 2.",
              "Check the count: each run costs at most one add and one subtract instead of one add per 1-bit — three adds collapse to two operations for $0111$, and again two for $01110$, however long the run.",
              "Hence the engine's general reading: $x0111x0 = x1000x0 - x0001x0$ — one add per run, not $j$ adds, wherever the run sits.",
            ],
            answer: "$0111 = 1000 - 0001$ ($7 = 8 - 1$) and $01110 = 10000 - 00010$ ($14 = 16 - 2$); add at each run's top, subtract at its bottom",
            figures: [
              {
                caption: "The two pinned recoding witnesses: the run $0111$ becomes $1000 - 0001$ and $01110$ becomes $10000 - 00010$ — one green add at the run's top, one red subtract at its bottom, two operations whatever the run's length.",
                svg: dld43RecodingPanelSvg(),
              },
            ],
          },
          {
            q: "Booth's machine multiplies $(+5) \\times (+3)$. Write the multiplicand and multiplier as four-bit words, read off the four $(Q_0, Q_{-1})$ pairs in cycle order, name the operation each fires, and state the engine-certified final word.",
            solution: [
              "Take the words as the machine loads them: $B = +5 = 0101$ and $Q = +3 = 0011$, with $A = 0$ and the latch $Q_{-1} = 0$.",
              "Read the multiplier LSB to MSB: the bits are $1, 1, 0, 0$, and each cycle's pair is (current bit, previously examined bit), starting from the latch's initial 0.",
              "So the pair sequence is $(1,0)$, $(1,1)$, $(0,1)$, $(0,0)$: a subtract at the run's bottom, a pure shift inside the run, an add at the run's top, and a closing shift.",
              "Check the structure: $0011$ is one run of two 1s, so the census promises exactly one add and one subtract — which is precisely the operation list above.",
              "Hence the engine-certified final word is $[A:Q] = 00001111 = +15$, and the arithmetic agrees: $5 \\times 3 = 15$.",
            ],
            answer: "$[A:Q] = 00001111$ ($+15$); the operations in cycle order are sub, shift, add, shift",
          },
          {
            q: "The engine certifies $1010 \\div 0011$ with quotient 3 and remainder 1. Verify the division identity on the pinned numbers, explain how the quotient register fills, and justify why the remainder must come out smaller than the divisor.",
            solution: [
              "Take the pinned operands: dividend $1010$ (10), divisor $0011$ (3), with the certified result quotient 3, remainder 1.",
              "Check the identity first: $3 \\times 3 = 9$ and $10 - 9 = 1$, so $10 = 3 \\times 3 + 1$ — the dividend is reconstructed exactly from the certified pair.",
              "The quotient register fills from the bottom, one bit per cycle: each cycle's verdict writes 0 for a restore and 1 for a clean subtract, and after four cycles it holds the whole word $0011$ (3).",
              "The remainder must satisfy $0 \\le r < d$ because of what the trial subtract means: had $R$ reached 3 or more after a cycle, one more subtract would have succeeded and the quotient bit would have been 1 — the discipline simply cannot stop one subtract early.",
              "Hence quotient $0011$ (3), remainder $0001$ (1): the unique pair with $10 = 3 \\times 3 + 1$ and $r < 3$.",
            ],
            answer: "quotient $0011$ (3), remainder $0001$ (1) — $10 = 3 \\times 3 + 1$ with $r < d$",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "The pinned trace $(-3) \\times (+2)$ closes at $[A:Q] = 11111010 = -6$ with no correction. Predict the final word for $(-3) \\times (-2)$ from the no-correction property, justify the prediction, and confirm it against the engine's certification.",
            solution: [
              "Take the pinned negative trace as the anchor: multiplicand $-3$, multiplier $+2$, four cycles — shift, subtract, add, shift — closing at $[A:Q] = 11111010$, which reads as $-6$ in two's complement.",
              "Negate the multiplier only: $(-3) \\times (-2)$ keeps the multiplicand $-3$ and swaps $+2$ for $-2$, so the product's sign must flip while its magnitude stays — the product is $-(-6) = +6$.",
              "Booth needs no sign correction — the adds and subtracts already work in two's complement and the arithmetic shift repeats the sign — so no patching intervenes and the final word is simply the two's-complement encoding of $+6$.",
              "Check the encoding: $+6$ is $00000110$ in eight bits, and that is exactly the engine-certified final word for $(-3) \\times (-2)$.",
              "Notice the coincidence the pins hand us: $00000110$ is also the final word of the positive trace $(+3) \\times (+2)$ — two different sign routes arriving at one product magnitude, which is the no-correction theorem made visible.",
            ],
            answer: "$(-3) \\times (-2) = +6$, final $[A:Q] = 00000110$ — no correction anywhere",
            figures: [
              {
                caption: "The pinned $(-3) \\times (+2)$ register trace: shift, subtract, add, shift — colour-coded by operation and closing at $11111010 = -6$, the anchor this prediction starts from.",
                svg: dld43BoothNegTableSvg(),
              },
            ],
          },
          {
            q: "Contrast the register machine and the all-combinational array as multipliers of four-bit words: cite each design's census from this lesson, and name what each design pays.",
            solution: [
              "Take the sequential discipline first: one adder, one shifter and the double register $[A \\,|\\, Q]$, driven $n = 4$ cycles for four-bit words — and the census holds for plain shift-and-add and for Booth alike.",
              "Its price is time: four clocked cycles, each a decision plus a shift plus perhaps one pass through seat 4.2's adder — and Booth's recoding can only reduce the adds, never the cycle count.",
              "Now the array: $4 \\times 4 = 16$ AND dots form all the partial products at once, a carry-save tree of seat 4.2's full adders compresses the rows, and a final carry-propagate adder closes the sum — one propagation, zero cycles.",
              "Its price is silicon: the AND census alone grows with the square of the word width — sixteen dots at four bits — with the tree's full adders stacked on top, while the register machine's gate bill stays flat as words widen.",
              "Hence the trade in one line: $n$ cycles against $n^2$ gates — the speed-versus-silicon decision that Computer Organization and Architecture owns, and that chapter 5's MSI view will price again from the shelf.",
            ],
            answer: "register machine: $n = 4$ cycles and one adder; array: $16 = 4 \\times 4$ AND dots plus the carry-save tree, one propagation — time against silicon",
            figures: [
              {
                caption: "The $4 \\times 4$ array: sixteen AND dots under the $a$ and $b$ rails, a carry-save tree compressing the four rows to two, and one final propagate to the product bits $P7 \\ldots P0$ — no cycles anywhere.",
                svg: dld43ArrayGridSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
