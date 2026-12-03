import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part b)
// ---------------------------------------------------------------------------

function dld24UnivSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706'
  const success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  // NAND gate: AND-shaped body (36 tall) + output bubble. gx = flat back, gy = top.
  const nandAt = (gx: number, gy: number) => {
    const h = 36
    const r = h / 2
    const flat = 16
    const tip = gx + flat + r
    const bubble = tip + 4
    const pin1 = gy + 9
    const pin2 = gy + h - 9
    const mid = gy + h / 2
    const svg =
      `<path d="M ${gx} ${gy} h ${flat} a ${r} ${r} 0 0 1 0 ${h} h -${flat} Z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>` +
      `<circle cx="${bubble}" cy="${mid}" r="4" fill="none" stroke="${ink}" stroke-width="1.5"/>`
    return { svg, tip, bubble, pin1, pin2, mid, outX: bubble + 4 }
  }
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.2"/>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"/>`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 26, 'The NAND parts bin: NOT, AND and OR from NANDs alone', ink, '600', 'middle', 14))
  p.push(`<line x1="12" y1="140" x2="628" y2="140" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)
  p.push(`<line x1="12" y1="244" x2="628" y2="244" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)

  // ---- panel 1: NOT from 1 NAND -------------------------------------------
  const g1 = nandAt(200, 70)
  p.push(txt(14, 46, 'NOT — 1 NAND', ink, '600', 'start', 13))
  p.push(txt(154, 92, 'x', ink, '600', 'end'))
  p.push(wire(160, 88, 180, 88))
  p.push(wire(180, 79, 200, 79))
  p.push(wire(180, 79, 180, 97))
  p.push(wire(180, 97, 200, 97))
  p.push(dot(180, 88))
  p.push(g1.svg)
  p.push(wire(g1.outX, 88, 270, 88))
  p.push(txt(277, 92, "x'", success, '600', 'start'))
  p.push(txt(330, 114, "(x · x)' = x'", muted))
  p.push(txt(185, 60, 'tie both inputs', warn))

  // ---- panel 2: AND from 2 NANDs ------------------------------------------
  const g2 = nandAt(110, 166)
  const g3 = nandAt(238, 166)
  p.push(txt(14, 154, 'AND — 2 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 179, 'a', ink, '600', 'end'))
  p.push(txt(73, 197, 'b', ink, '600', 'end'))
  p.push(wire(78, 175, 110, 175))
  p.push(wire(78, 193, 110, 193))
  p.push(g2.svg)
  p.push(wire(g2.outX, 184, 208, 184))
  p.push(dot(208, 184))
  p.push(wire(208, 175, 238, 175))
  p.push(wire(208, 175, 208, 193))
  p.push(wire(208, 193, 238, 193))
  p.push(g3.svg)
  p.push(txt(188, 199, "(ab)'", accent2, '600'))
  p.push(wire(g3.outX, 184, 306, 184))
  p.push(txt(313, 188, 'ab', success, '600', 'start'))
  p.push(txt(340, 210, "((ab)')' = ab", muted))
  p.push(txt(223, 158, 'self-invert', warn))

  // ---- panel 3: OR from 3 NANDs -------------------------------------------
  const i1 = nandAt(120, 266)
  const i2 = nandAt(120, 309)
  const g4 = nandAt(246, 288)
  p.push(txt(14, 258, 'OR — 3 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 288, 'a', ink, '600', 'end'))
  p.push(txt(73, 331, 'b', ink, '600', 'end'))
  p.push(wire(78, 284, 96, 284))
  p.push(wire(96, 275, 120, 275))
  p.push(wire(96, 275, 96, 293))
  p.push(wire(96, 293, 120, 293))
  p.push(dot(96, 284))
  p.push(wire(78, 327, 96, 327))
  p.push(wire(96, 318, 120, 318))
  p.push(wire(96, 318, 96, 336))
  p.push(wire(96, 336, 120, 336))
  p.push(dot(96, 327))
  p.push(i1.svg)
  p.push(i2.svg)
  p.push(wire(i1.outX, 284, 184, 284))
  p.push(txt(194, 288, "a'", accent2, '600'))
  p.push(wire(204, 284, 216, 284))
  p.push(wire(216, 284, 216, 297))
  p.push(wire(216, 297, 246, 297))
  p.push(wire(i2.outX, 327, 184, 327))
  p.push(txt(194, 331, "b'", accent2, '600'))
  p.push(wire(204, 327, 226, 327))
  p.push(wire(226, 327, 226, 315))
  p.push(wire(226, 315, 246, 315))
  p.push(g4.svg)
  p.push(wire(g4.outX, 306, 312, 306))
  p.push(txt(319, 310, 'a + b', success, '600', 'start'))
  p.push(txt(400, 334, "(a' · b')' = a + b — De Morgan", muted))
  p.push(txt(240, 270, 'invert each input', warn))

  return `<svg viewBox="0 0 640 360" role="img" aria-label="NAND universality by construction in three stacked panels, every gate box a NAND symbol: NOT built from one NAND with both input pins tied to x, output x prime; AND built from two NANDs where the second gate self-inverts the first output (ab) prime back to ab; OR built from three NANDs where a and b are each self-inverted to a prime and b prime, then NANDed together to give a plus b by De Morgan. Wires carry the labels x, a, b and every intermediate signal, and amber tags name each trick." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part b (middle third)
// ---------------------------------------------------------------------------

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'Universality: NAND and NOR Earn Their Title' },

  { kind: 'para', text: "The last section ended on a promise: the title **universal**, pinned to NAND and NOR, would be earned by construction, not accepted on faith. This section pays the debt. We build NOT, AND and OR from NANDs alone, labelling every wire; then the mirror construction from NORs alone; then we count what each build costs — a claim this strong deserves a receipt. The tools are seat 2.2's workhorses — idempotence $x \\cdot x = x$, involution $(x')' = x$, De Morgan's pair — the same algebra, soldered into wire." },

  { kind: 'callout', tone: 'definition', title: 'Definition — universal gate', text: "A gate type is **universal** when copies of that one gate can realize every one of the sixteen census functions — that is, when any network from the eight-gate shelf can be rebuilt from that gate alone. NAND and NOR are the two universal members: each carries a bubble, so each can complement, and De Morgan lets a complemented AND act as an OR of complements, and vice versa. AND and OR alone are not universal — both are monotone, so no assembly of them can invert a signal. The bubble is the ticket." },

  { kind: 'para', text: "Start with the cheapest trick in the family. Tie one signal to both input pins of a NAND — the junction dot in the figure — and the gate computes $(x \\cdot x)'$. Idempotence collapses the product, so the output is $x'$: one NAND is an inverter, engine-verified on both rows of $x$. A two-input gate with both pins on one wire is still one gate, one package slot, one delay." },

  { kind: 'equation', latex: "\\mathrm{NAND}(x, x) = (x \\cdot x)' = x'", note: "NOT from one NAND, engine-verified: tie both pins to the same signal, and idempotence (T1) turns the gate into an inverter." },

  { kind: 'para', text: "AND costs one more gate, and the trick is self-inversion. First NAND the inputs: that wire carries $(ab)'$. Feed it to both pins of a second NAND, and the second gate computes $\\big((ab)'\\big)'$, which involution reduces to $ab$. Two NANDs, one honest AND — the first gate deliberately overshoots, the second cancels the overshoot." },

  { kind: 'equation', latex: "\\mathrm{NAND}\\big(\\mathrm{NAND}(a, b),\\ \\mathrm{NAND}(a, b)\\big) = \\big((ab)'\\big)' = ab", note: "AND from two NANDs, engine-verified on all four rows: the first NAND overshoots to $(ab)'$, and the tied-input second NAND complements back by involution (T3)." },

  { kind: 'para', text: "OR is where De Morgan stands up in hardware, and it takes three gates. Self-invert each input separately — $a' = \\mathrm{NAND}(a, a)$, then $b' = \\mathrm{NAND}(b, b)$ — and NAND the two complements together. The derivation below proves the final wire carries $a + b$; the engine has already verified all three constructions, NOT, AND and OR, row by row." },

  { kind: 'derivation', title: "De Morgan on the wire: three NANDs make an OR", statement: "Self-invert each input — $a' = \\mathrm{NAND}(a, a)$, $b' = \\mathrm{NAND}(b, b)$ — then NAND the two complements. Claim: the output is exactly $a + b$ on all four rows.", steps: [
    { label: 'Write the final gate out', formula: "\\mathrm{NAND}(a', b') = (a' \\cdot b')'", explanation: "A NAND is an AND plus a complement: the output is the complement of the product on its pins." },
    { label: 'De Morgan, AND side (T5)', formula: "(a' \\cdot b')' = a'' + b''", explanation: "Seat 2.2's $(xy)' = x' + y'$ breaks a complemented product into a sum of complements." },
    { label: 'Involution (T3)', formula: "a'' + b'' = a + b", explanation: "$(x')' = x$ cancels each double prime, collapsing $a''$ to $a$ and $b''$ to $b$." },
  ], result: "$\\mathrm{NAND}(a', b') = a + b$ — three NANDs realize OR, engine-confirmed on all four rows: the OR column [0, 1, 1, 1] row for row." },

  { kind: 'figure', caption: "NAND universality by construction: NOT from one NAND (both pins tied to x), AND from two (NAND, then self-invert), OR from three (invert each input, then NAND the complements — De Morgan on the wire). Every box is a NAND gate; amber tags name the tricks.", svg: dld24UnivSvg() },

  { kind: 'para', text: "NOR runs the same movie in a mirror. Tie both pins: $\\mathrm{NOR}(x, x) = (x + x)' = x'$ — one inverter, by dual idempotence $x + x = x$. Chain two: $\\mathrm{NOR}(a, b)$ hands back $(a + b)'$, and self-inverting that wire returns $a + b$ — OR from two NORs. Three gates reprise the AND trick from the far side: $\\mathrm{NOR}(a', b') = (a' + b')' = ab$. Every NAND construction has a NOR twin with AND and OR exchanged — duality wearing a solder mask." },

  { kind: 'table', caption: 'The two universal families priced gate by gate — every construction engine-verified; the recipes mirror each other.', head: ['operator', 'NAND recipe', 'cost', 'NOR recipe', 'cost'], rows: [
    ["NOT — x'", 'tie inputs: NAND(x, x)', '1', 'tie inputs: NOR(x, x)', '1'],
    ['AND — ab', 'NAND(a, b), then self-invert', '2', "invert both inputs, then NOR(a', b')", '3'],
    ['OR — a + b', "invert both inputs, then NAND(a', b')", '3', 'NOR(a, b), then self-invert', '2'],
  ] },

  { kind: 'example', title: 'Illustration 2. Build OR from three NANDs and verify row (1, 0) by hand', steps: [
    "Take the recipe: self-invert each input — $\\mathrm{NAND}(a, a) = a'$, $\\mathrm{NAND}(b, b) = b'$ — then NAND the complements.",
    "So, at row $(a, b) = (1, 0)$: $\\mathrm{NAND}(1, 1) = 0$, so $a' = 0$; and $\\mathrm{NAND}(0, 0) = 1$, so $b' = 1$.",
    "Now, the final gate computes $\\mathrm{NAND}(0, 1) = (0 \\cdot 1)' = 1$ — and $a + b$ at row (1, 0) is $1 + 0 = 1$. Match.",
    "Check row $(0, 0)$: both inverters output 1, so the final gate computes $\\mathrm{NAND}(1, 1) = 0$ — the OR column's lone 0.",
    "Hence three NANDs reproduce the OR column [0, 1, 1, 1] row for row — De Morgan's $(a' \\cdot b')' = a + b$ on the wire, engine-confirmed on all four rows.",
  ], answer: "OR from three NANDs: NAND(a, a), NAND(b, b), then NAND(a', b') — hand-checked at rows (1, 0) and (0, 0), engine-verified on all four." },

  { kind: 'para', text: "XOR keeps its own counsel — its complement is XNOR, a fellow shelf member, not an AND/OR construction — and its gate form yields only to cleverness: the classic four-NAND network. Let $n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, and $\\mathrm{out} = \\mathrm{NAND}(n_2, n_3)$. The table chases the signals: out lands on [0, 1, 1, 0], the XOR column, every time — engine-verified, a first taste of gate-level design." },

  { kind: 'table', caption: "The classic 4-NAND XOR: n1 = NAND(a, b), n2 = NAND(a, n1), n3 = NAND(n1, b), out = NAND(n2, n3) — out equals a ⊕ b on all four rows, engine-verified.", head: ['a', 'b', 'n1', 'n2', 'n3', 'out', 'a ⊕ b'], rows: [
    ['0', '0', '1', '1', '1', '0', '0'],
    ['0', '1', '1', '1', '0', '1', '1'],
    ['1', '0', '1', '0', '1', '1', '1'],
    ['1', '1', '0', '1', '1', '0', '0'],
  ] },

  { kind: 'para', text: "Now the receipt. Take $F = xy + x'z$ — seat 2.3's standard-form witness, column $[0, 1, 0, 1, 0, 0, 1, 1]$ — and rebuild it with nothing but NANDs, gate by gate. The engine's pinned ledger: $x'$ costs 1 NAND, $xy$ costs 2, $x'z$ costs 2, the final OR costs 3 — eight in all, against four for the mixed-symbol SOP network (2 AND + 1 OR + 1 NOT). That 8 is honest for **one counting scheme**, the literal translation that never shares circuitry; Illustration 3 walks it term by term. Counts matter because packages sell gates four at a time — a 7400 quad holds four two-input NANDs, so eight gates buy two packages with nothing to spare." },

  { kind: 'example', title: "Illustration 3. Price F = xy + x'z as a pure-NAND network, gate by gate", steps: [
    "Take $F = xy + x'z$ and allow nothing but NANDs; translate one operator at a time, keeping a running total.",
    "So, the inverter: $x' = \\mathrm{NAND}(x, x)$ — one gate. Total: 1.",
    "Now, $xy$: NAND it, then self-invert — two gates. Total: 3.",
    "Now, $x'z$ the same way — two more gates. Total: 5.",
    "Now, the top-level OR by the three-gate recipe: self-invert each term, then one NAND on top — three gates. Total: 8.",
    "Check the honesty: the scheme never shares wires — the $(xy)'$ from step 3 is recomputed inside step 5. Wiring the top NAND straight onto the $(xy)'$ and $(x'z)'$ outputs already on the board needs only 4 NANDs; that redesign is chapter 3's opening move.",
    "Hence 8 NANDs — $1 + 2 + 2 + 3$, the engine's pinned count — two full 7400 quads with nothing to spare; a six-gate design would bank two spares. Counts are felt modulo four.",
  ], answer: "8 NAND gates: 1 for x', 2 for xy, 2 for x'z, 3 for the final OR — one honest counting scheme, two full quad packages." },

  { kind: 'callout', tone: 'exam', title: 'Exam — the gate-count question', text: "Gate-count questions are staples of the GATE paper's digital section: 'how many two-input NAND gates are needed to realize …?' Memorize the pinned answers — NOT 1, AND 2, OR 3, XOR 4, and the NOR mirror NOT 1, OR 2, AND 3. Two cautions: state your scheme (the literal translation of $xy + x'z$ costs 8, a shared-signal redesign 4), and read the gate width — the one-gate NOT is legal because tied-input inversion exists." },

  { kind: 'terms', items: [
    { term: 'Universal gate', def: "A gate whose copies alone can realize every one of the sixteen census functions; NAND and NOR are the shelf's two universal members." },
    { term: 'Tied-input inversion', def: "One signal on both input pins: NAND(x, x) = x' and NOR(x, x) = x' — the one-gate inverter of each universal family." },
    { term: 'Gate-count census', def: "How many copies of a chosen gate a network needs under a stated counting scheme; for F = xy + x'z the gate-by-gate NAND translation pins at 8." },
  ] },

  { kind: 'heading', text: 'The XOR Identities and the Parity Thread' },

  { kind: 'para', text: "XOR owns four private identities, every one engine-verified: $x ⊕ 0 = x$, $x ⊕ 1 = x'$, $x ⊕ x = 0$, $x ⊕ x' = 1$. Read them as wiring instructions: a 0 on one pin makes the gate a wire, a 1 makes it an inverter, a signal XORed with itself grounds to 0, a signal XORed with its complement pulls to 1. Two of the four are constant generators — XOR manufactures both logic values with no power symbol in sight." },

  { kind: 'table', caption: "XOR's private identities — engine-verified; together they make the gate a switch between pass and complement.", head: ['identity', 'reading', 'hardware meaning'], rows: [
    ['x ⊕ 0 = x', 'zero passes x through', 'the gate acts as a wire'],
    ["x ⊕ 1 = x'", 'one complements x', 'the gate acts as an inverter'],
    ['x ⊕ x = 0', 'a signal cancels itself', 'a constant-0 source'],
    ["x ⊕ x' = 1", 'a signal and its complement disagree on every row', 'a constant-1 source'],
  ] },

  { kind: 'para', text: "Hold one input at a control value $c$, the other carrying data $x$: when $c = 0$ the gate passes $x$ untouched, when $c = 1$ it delivers $x'$. One operand decides, the other obeys — a one-bit switch between copy and complement, the **controlled inverter**. A half adder's sum bit is exactly $a ⊕ b$, and complement-on-command lets an adder-subtractor add or subtract without duplicating hardware." },

  { kind: 'para', text: "Chain the operator and a bigger pattern appears. On all eight rows the engine verifies that $a ⊕ b ⊕ c = 1$ exactly when the number of ones is odd — rows 001, 010, 100, 111 — and 0 on the four even rows. That is **parity**, and you have met it: chapter 1's parity bit is this same $⊕$, chained across a data word so a receiver can catch any single flipped bit. Chapter 4 computes wide parity with these chains; chapter 3's maps will meet $⊕$ again as a checkerboard pattern." },

  
  { kind: 'terms', items: [
    { term: 'Controlled inverter', def: "An XOR with one input held as control c: output x when c = 0, x' when c = 1 — the second operand chooses pass or complement." },
    { term: 'Parity function', def: "A chain a ⊕ b ⊕ c ⊕ … that outputs 1 exactly when an odd number of inputs are 1; the operator behind chapter 1's parity bit." },
    { term: 'Difference detector', def: 'XOR by its column [0, 1, 1, 0]: 1 exactly where its inputs differ; XNOR, [1, 0, 0, 1], is the agree twin.' },
  ] },

  { kind: 'heading', text: 'The Same Gate, Twice: Positive and Negative Logic' },

  { kind: 'para', text: "Everything so far assumed the obvious naming: logic 1 is the higher voltage, 0 the lower. That is a convention, not a law. A physical gate maps voltage levels — its datasheet speaks of H and L, never of 0 and 1 — and the designer chooses which level to call 1. **Positive logic** names H as 1; **negative logic** names L as 1. The choice changes which operator the same silicon implements: a device that is AND under positive logic is OR under negative — De Morgan dressed in wire conventions." },

  { kind: 'callout', tone: 'definition', title: 'Definition — positive and negative logic', text: "**Positive logic** maps H to 1 and L to 0; **negative logic** maps L to 1 and H to 0. To re-read a gate under the other convention, reverse its truth column (row labels swap names) and complement it (output names swap too): [0, 0, 0, 1] becomes [0, 1, 1, 1]. Hence AND ↔ OR, NAND ↔ NOR, XOR ↔ XNOR — while NOT and the buffer, defined by levels rather than names, keep their identities. This shelf's symbols are positive-logic unless stated otherwise." },

  { kind: 'table', caption: 'One physical device — output High only when both inputs are High — read under both conventions: AND in positive logic, OR (after the row re-sort) in negative.', head: ['input A', 'input B', 'output', 'positive (H = 1)', 'negative (L = 1)'], rows: [
    ['L', 'L', 'L', 'x y = 00 → F = 0', 'x y = 11 → F = 1'],
    ['L', 'H', 'L', 'x y = 01 → F = 0', 'x y = 10 → F = 1'],
    ['H', 'L', 'L', 'x y = 10 → F = 0', 'x y = 01 → F = 1'],
    ['H', 'H', 'H', 'x y = 11 → F = 1', 'x y = 00 → F = 0'],
  ] },

  { kind: 'derivation', title: 'Worked example — one device, two operators', statement: 'A datasheet specifies a device by levels: output H exactly when both inputs are H, L otherwise. What operator does this silicon implement under each naming convention?', steps: [
    { label: 'Write the physical table', formula: "\\text{LL}, \\text{LH}, \\text{HL} \\to \\text{L}; \\quad \\text{HH} \\to \\text{H}", explanation: 'The device is specified entirely in levels, not 0s and 1s — the rest is naming.' },
    { label: 'Positive reading (H = 1)', formula: "00, 01, 10 \\to 0; \\quad 11 \\to 1", explanation: 'Name H as 1: the rows become logic rows in the same order, output column [0, 0, 0, 1] — 1 exactly at row 11. An AND gate.' },
    { label: 'Negative reading (L = 1)', formula: "11, 10, 01 \\to 1; \\quad 00 \\to 0", explanation: 'Name L as 1 instead: every signal swaps its name, so the rows carry the labels 11, 10, 01, 00 top to bottom, each output flipping.' },
    { label: 'Re-sort into standard row order', formula: "00 \\to 0; \\quad 01, 10, 11 \\to 1", explanation: 'Truth tables list rows ascending 00, 01, 10, 11 — flip the order: the column reads [0, 1, 1, 1], 0 exactly at row 00. An OR gate.' },
  ], result: "Positive logic reads the device as AND [0, 0, 0, 1]; negative logic reads OR [0, 1, 1, 1] — one piece of silicon, two operators, De Morgan guaranteeing the pairing." },

  { kind: 'para', text: "The pairing generalizes because De Morgan forces it. Complement AND's column [0, 0, 0, 1] and NAND's [1, 1, 1, 0] appears; do the same to OR's and NOR's [1, 0, 0, 0] appears; reverse-and-complement — the naming swap's full effect — turns AND into OR and XOR's [0, 1, 1, 0] into XNOR's [1, 0, 0, 1]. Under negative logic the shelf trades partners: the physical AND is sold as an OR, the NAND as a NOR. The moral: never mix naming conventions on one board." },

  { kind: 'callout', tone: 'warn', title: 'Warn — the convention trap', text: "Datasheets and exam statements do not always announce their convention, and the operator a 'gate' implements flips silently with it. Three defenses: fix one convention per system — mixed names make the De Morgan bookkeeping unreadable; translate mechanically — reverse-and-complement the column, [0, 0, 0, 1] becomes [0, 1, 1, 1]; and memorize the classic pairings — a positive-logic NAND is a negative-logic NOR, a favorite one-marker. The silicon never changed; only its name did." },

  { kind: 'para', text: "Universality is proved, XOR's identities are banked, and the naming conventions are on the table — the logic of the gate census is complete. What remains is the hardware story promised at the start: the integrated-circuit families — TTL, ECL and CMOS — that packaged these gates by the billion, the catalogs famously betting on NAND first, with typical voltage levels including one family that runs both High and Low below zero volts. Chapter 3 then takes up minimization — fewer and cheaper gates, from a shelf this lesson has stocked and priced." },
]
