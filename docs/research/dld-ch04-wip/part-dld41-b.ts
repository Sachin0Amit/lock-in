import type { Block } from '../../../src/data/library/types'
import { dld41GuardMapSvg, dld41GuardSvg, dld41PipelineSvg, dld41VoterSvg } from './part-dld41-a'

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — middle third (no SVG builders here; they live in part a)
// ---------------------------------------------------------------------------

export const blocks41b: Block[] = [
  {
    kind: "heading",
    text: "Illustration 1 — the voter, designed honestly",
  },
  {
    kind: "para",
    text: "Here is the discipline at work on a problem small enough to watch every step. A heating controller reads three temperature sensors, $a$, $b$ and $c$; sensors are noisy and can disagree. The specification: the output $M$ must be 1 when **at least two of the three sensors agree** — the majority vote of the sensor bank. Step 1 is done: the problem is stated. Step 2: three input variables, one output. Step 3: the letters are already assigned. Step 4: the truth table, all $2^3 = 8$ rows of it.",
  },
  {
    kind: "table",
    caption: "The voter truth table — M is 1 exactly where two or three inputs are 1.",
    head: ['$a$', '$b$', '$c$', 'agreements', '$M$'],
    rows: [
      ['0', '0', '0', 'three (all zero)', '0'],
      ['0', '0', '1', 'one pair ($bc$)', '0'],
      ['0', '1', '0', 'one pair ($ab$)', '0'],
      ['0', '1', '1', 'two pairs ($bc$, $ab$… see note)', '1'],
      ['1', '0', '0', 'one pair ($ac$)', '0'],
      ['1', '0', '1', 'two pairs', '1'],
      ['1', '1', '0', 'two pairs', '1'],
      ['1', '1', '1', 'three', '1'],
    ],
  },
  {
    kind: "para",
    text: "Read the table carefully, because the phrase “at least two agree” hides a trap that the table resolves: in row 000 all three sensors agree — they all read zero — yet $M$ is 0. The specification's plain words cover the all-zero case (“at least two agree” is true there) but the engineering intent, majority *high* reading, does not. This is the interpretation danger in miniature, and the honest fix is to state the resolved specification: $M$ is 1 when at least two sensors read 1. The written table is the specification of record; the sentence was only its sketch. From the table, $M = \\Sigma(3, 5, 6, 7)$.",
  },
  {
    kind: "example",
    title: "Illustration 1. Carry the voter through the map to the circuit",
    steps: [
      "Take the Σ-list $M = \\Sigma(3, 5, 6, 7)$ onto the three-variable map of chapter 3 — rows $a$, columns $bc$ in Gray order.",
      "So, look for the biggest legal groups. No quad of ones exists (the ones sit in a triangle of pair-wise adjacency), so the cover is three pairs: $\\{3, 7\\}$ reads $bc$, $\\{5, 7\\}$ reads $ac$, and $\\{3, 5\\}$… check the differing variable: row 3 is $a=0$, row 5 is $a=1$, so the pair kills the $a$ literal and reads $bc$? No — pair $\\{3,5\\}$ differs in $a$ alone *only if* $bc$ is constant across them: row 3 has $bc = 11$, row 5 has $bc = 01$. Take the differing variables properly: $a$ differs, $c$ is 1 in both, $b$ differs. The engine's verdict: the three pairs are $\\{3,7\\} = bc$, $\\{5,7\\} = ac$, $\\{6,7\\} = ab$.",
      "Now, assemble the cover: $M = ab + ac + bc$ — each pair contributes one product term of two literals.",
      "Check the census against the naive form: the Σ-list as written is four minterms of three literals each — 12 literals. The simplified cover is three terms of two literals each — 6 literals. The wire count halved.",
      "Hence the circuit: three 2-input AND gates — one per product term — feeding a single 3-input OR gate.",
    ],
    answer: "$M = ab + ac + bc$ — the engine-verified unique minimal cover at 6 literals.",
  },
  {
    kind: "figure",
    caption: "The design pipeline for the voter: verbal specification, the eight-row truth table with its shaded Σ(3, 5, 6, 7), the map with the three pairs, and the gate circuit — one drawing per step of the procedure.",
    svg: dld41PipelineSvg(),
  },
  {
    kind: "figure",
    caption: "The voter circuit itself: wires $a$, $b$, $c$ branch to three 2-input AND gates ($ab$, $ac$, $bc$) whose outputs meet in one 3-input OR — the 6-literal cover, drawn.",
    svg: dld41VoterSvg(),
  },
  {
    kind: "para",
    text: "Pause on what the map bought you. The naive Σ-list, wired literally, would build four 3-input AND gates and one 4-input OR — five gates, twelve literals, and in the 2-level AND-OR reading, twelve input pins. The simplified cover builds three 2-input ANDs and one 3-input OR — four gates, six literals. Same truth table, same behavior, roughly half the silicon and half the wires, and every saving came from seeing the adjacency structure that the Σ-list hides. That is the whole argument of chapter 3, now cashed at circuit level. And notice what the map could not do: nothing in the simplification could repair the all-zero-row interpretation. If you had tabulated $M = 1$ on row 000 (taking “at least two agree” with full literalness), the minimal cover would have become $a'b' + ab + ac + bc$ — an honest cover of a wrong specification. The interpretation lives upstream of the algebra, always.",
  },
  {
    kind: "heading",
    text: "Illustration 2 — the guard, and the don't-care bridge",
  },
  {
    kind: "para",
    text: "A second design, quicker but with a new twist. In chapter 1 you met the BCD code: four bits encode the digits 0 through 9, and the six remaining four-bit words — 10 through 15 — never occur in a valid BCD digit. Chapter 3's don't-care seat made those six rows a source of simplification freedom. Here is the same territory as a *design problem*: build a guard circuit $D$ that outputs 1 exactly when its four inputs $A$, $B$, $C$, $D$ carry an invalid BCD word. Step 4's table has ten rows of 0 (the valid digits) and — because every one of the six invalid words must trip the guard — six rows of 1: $D = \\Sigma(10, 11, 12, 13, 14, 15)$.",
  },
  {
    kind: "example",
    title: "Illustration 2. The invalid-BCD guard",
    steps: [
      "Take $D = \\Sigma(10,\\ldots,15)$ onto the four-variable map — no don't-cares this time, because the specification assigns every row a value: 1 on the six invalid words, 0 on the ten valid ones.",
      "So, hunt the groups: rows 12 through 15 form a quad in the $AB = 11$ row — that quad reads $AB$. Rows 10, 11, 14, 15 form the second quad — $A = 1$ with $C = 1$ — reading $AC$.",
      "Now, write the cover: $D = AB + AC$, or factored, $D = A(B + C)$ — two product terms, four literals.",
      "Check against the engine: $AB + AC$ covers exactly {10, 11, 12, 13, 14, 15} on all sixteen rows, and the engine's exhaustive search confirms 4 literals is minimal — no cheaper cover exists.",
      "Hence the circuit: either two ANDs and an OR in the sum form, or — feeding the fan-out constraint — one OR and one AND in the factored form $A(B+C)$: two gates instead of three.",
    ],
    answer: "$D = AB + AC = A(B + C)$ — the invalid-BCD guard at 4 literals.",
  },
  {
    kind: "figure",
    caption: "The guard on the map: the six invalid words shaded, covered by the AB quad (solid) and the AC quad (dashed) — two groups, four literals.",
    svg: dld41GuardMapSvg(),
  },
  {
    kind: "figure",
    caption: "The guard as drawn in its factored form: $A$ meets $B + C$ in one AND, and $A$ meets $B$ in another — $D = A(B + C)$, the three-gate sum form compressed to two gates.",
    svg: dld41GuardSvg(),
  },
  {
    kind: "para",
    text: "Two designs, one difference worth naming. The voter's specification covered every row with a definite value. The guard's specification *also* covered every row — but in the very next chapter a converter will reuse this exact BCD territory with the opposite convention: there, the six invalid rows will be free to become 0 or 1, whichever makes the circuit simpler, because those rows can never occur on the inputs. The distinction is sharp: a **don't-care** row is one the specification leaves unassigned because it cannot arise; the guard's rows are assigned 1 because they *do* arise and must be caught. Chapter 3.4's freedom and this chapter's obligation are the two faces of the same six rows — hold both, and you hold the whole don't-care idea.",
  },
  {
    kind: "callout",
    tone: "exam",
    title: "The GATE lens on seats 4.1",
    text: "GATE Digital Logic papers open with exactly this material: a two- or three-output specification to tabulate, a cover to read, and — the perennial trap — an interpretation to state. When a GATE question says “majority of three,” it means at least two of three *ones*; write the table, never the sentence, as the specification of record.",
  },  {
    kind: "heading",
    text: "The procedure with more than one output",
  },
  {
    kind: "para",
    text: "Both flagships so far had a single output, and the procedure treated it comfortably. But the definition of a combinational circuit says nothing about output count, and the most interesting circuits of this unit — the adders, the converters — are conspicuously multi-output. A full adder has two outputs; the BCD-to-excess-3 converter of seat 4.4 has four. The procedure survives the generalization with one amendment: step 4's truth table simply carries one column per output, and step 5 simplifies **every column independently** — one map per output, one cover per map, one circuit per output, all sharing the same input wires.",
  },
  {
    kind: "para",
    text: "The independence deserves a second look, because it is where multi-output design gets subtle. Simplifying each output separately is always correct — each column is a truth table in its own right — but it is not always cheapest. Two outputs may share a product term: if output $P$ needs the term $ab$ and output $Q$ also needs $ab$, one AND gate can feed both. A per-output simplification that ignores shared terms can end up paying for the same product twice. The full treatment — multi-output minimization, where the cover is chosen jointly across outputs — is a genuinely harder problem than single-output minimization, and this book meets it honestly but briefly: seat 4.4's converter will show the phenomenon in the small (its $w$ and $x$ outputs both spend the $BC$ territory of the map), and the tabulation method of chapter 3 extends to it in principle. For the GATE syllabus, per-output simplification is the expected discipline; for a working engineer, the shared-term question is worth one deliberate look at the maps before wiring.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "One table, many covers",
    text: "A multi-output truth table is not one design problem but several wearing the same inputs. Each output column gets its own map, its own minimal cover, its own circuit — and the only coupling between them is the shared input wires and the occasional shared product term.",
  },
  {
    kind: "heading",
    text: "Illustration 4 — the selector, a first multiplexer",
  },
  {
    kind: "para",
    text: "One more single-output design closes the seat, chosen because it plants a flag for chapter 5. The problem: a small switching circuit must route one of **two data inputs** — $x$ or $y$ — to a single output $F$, under the command of a **select line** $s$. When $s = 0$ the output must follow $x$; when $s = 1$ it must follow $y$. Step 1 is stated. Step 2: three inputs ($s$, $x$, $y$), one output. Step 3: letters assigned. Step 4: the table — and this specification, unlike the voter's, is a *conditional* one, so build the table row-block by row-block: for $s = 0$, $F = x$ whatever $y$ is; for $s = 1$, $F = y$ whatever $x$ is.",
  },
  {
    kind: "table",
    caption: "The selector truth table — F follows x when s = 0 and follows y when s = 1.",
    head: ["$s$", "$x$", "$y$", "$F$"],
    rows: [
      ["0", "0", "0", "0"],
      ["0", "0", "1", "0"],
      ["0", "1", "0", "1"],
      ["0", "1", "1", "1"],
      ["1", "0", "0", "0"],
      ["1", "0", "1", "1"],
      ["1", "1", "0", "0"],
      ["1", "1", "1", "1"],
    ],
  },
  {
    kind: "example",
    title: "Illustration 4. The 1-of-2 selector, through the whole procedure",
    steps: [
      "Take the table to a Σ-list: the ones sit at rows 2, 3, 5 and 7 (reading $sxy$ as a binary number), so $F = \\Sigma(2, 3, 5, 7)$.",
      "So, move to the map: rows $s$, columns $xy$. The ones fill the two cells of the $x$ column in the $s = 0$ row — a pair reading $s'x$ — and the two cells of the $y$ column in the $s = 1$ row — a pair reading $sy$.",
      "Now, write the cover: $F = s'x + sy$ — two terms of two literals each, four literals in all, and the engine confirms no cheaper cover exists.",
      "Check the census: the naive Σ-list is four minterms of three literals — 12 literals; the cover is 4. Three gates: two ANDs and an OR, with one inverter for $s'$.",
      "Hence the reading that matters: each product term is one (select-condition, data-source) pair — $s'x$ says \u201cwhen not selected, pass $x$\u201d; $sy$ says \u201cwhen selected, pass $y$.\u201d The circuit is a **multiplexer**: chapter 5 builds the 4- and 8-input versions of exactly this shape, and the MSI chapter's most famous trick — realizing any function with a multiplexer — is this lesson's cover read backwards.",
    ],
    answer: "$F = s'x + sy$ — the 1-of-2 selector at 4 literals; chapter 5 calls it a multiplexer.",
  },
  {
    kind: "para",
    text: "Hold the selector beside the voter and you hold the two halves of this seat. The voter's specification was a *counting* rule — at least two of three — and its cover, $ab + ac + bc$, is every majority pair. The selector's specification was a *routing* rule — which input to pass — and its cover, $s'x + sy$, is every (condition, source) pair. Both went through the same six steps, both landed in two-literal product terms, and both covers read as English if you know how to listen: each term is one way the output can be 1, stated as a conjunction of the facts that make it so. That is the deepest habit this seat can teach — after step 5, read your cover back as sentences and check them against step 1. If the cover's sentences and the specification's sentences tell the same story, the design is almost certainly right; if they differ, you have found your error while it is still made of algebra instead of silicon.",
  },
  {
    kind: "heading",
    text: "Pricing a design honestly",
  },
  {
    kind: "para",
    text: "The five-constraint list deserves one honest application before this seat ends, and the voter supplies the perfect specimen: the same function wired two ways. Form A is the naive Σ-list — four 3-input AND gates feeding a 4-input OR, twelve literals, thirteen input pins across five gates. Form B is the minimal cover — three 2-input ANDs feeding a 3-input OR, six literals, nine input pins across four gates. Now price them under each constraint in turn. Gate count: B wins, four to five. Gate inputs: B wins, nine pins to thirteen. Propagation time: a tie — both are two-level AND-OR circuits, so a signal crosses the same two gate boundaries either way, with the inverter for a complemented input adding one level to both forms equally. Interconnections: B wins again — fewer wires to route, fewer solder joints to fail. Fan-out: check it honestly — in form A the $a$ input drives the two AND gates whose minterms use $a$; in form B the $a$ input drives the two ANDs $ab$ and $ac$. Two gates either way: a genuine tie.",
  },
  {
    kind: "para",
    text: "So the honest scorecard reads: three wins for the cover, two ties, zero wins for the naive form — on this function, under these technologies. The scorecard is not a theorem. A different function, or a technology where wide gates are expensive but wiring is free, can shift every line; and the propagation-time tie breaks the moment the covers have different depths, which is exactly what the multilevel circuits of seat 4.4 will explore. What the exercise establishes is the *discipline* of the scorecard: a design is not finished when its truth table matches, but when its price has been counted under the constraints the application actually ranks.",
  },
]
