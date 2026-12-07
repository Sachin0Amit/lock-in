// ---------------------------------------------------------------------------
// Seat 5.5 — part B (arc sections 3-4): carry propagation and the ripple's
// price (the stated delay model, the look-ahead, the four carry expansions);
// then the adder as a universal primitive (BCD → excess-3 in one package) and
// the decimal adder re-read as an IC composition. CS RUN 26 staged
// sub-deliverable (v9.1 single-part authoring; task 4-5b). Builder registry:
// this file DEFINES dld55DelayModelSvg() and dld55Excess3WiringSvg(); it may
// CALL dld55AdderCascadeSvg() (defined in part-a, same module after assembly).
// No HTML entities in RichText; entities only ever inside SVG strings.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld55DelayModelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 332" role="img" aria-label="Stated delay model, not a datasheet: on the left the ripple adder's staircase with four risers, one per carry stage, so the verdict waits n = 4 stages; on the right the carry look-ahead's flat bar of three levels — generate/propagate, AND plane, OR plane — the same three levels for any width within one block; both panels share the level scale 1 to 4.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the stated delay model — ripple vs look-ahead at n = 4</text>`
  s += `<text x="320" y="46" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>both constructions agree on all 256 census rows — the model prices delay only</text>`
  // left panel: level gridlines behind the staircase
  for (const gy of [222, 192, 162, 132]) {
    s += `<line x1="64" y1="${gy}" x2="300" y2="${gy}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // the ripple staircase: one riser per carry stage, four risers at n = 4
  s += `<path d="M64 252 L64 222 L116 222 L116 192 L168 192 L168 162 L220 162 L220 132 L272 132 L272 252 Z" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<line x1="48" y1="252" x2="300" y2="252" stroke="${ink}" stroke-width="1.4"></line>`
  const stepX = [90, 142, 194, 246]
  const stepN = ['1', '2', '3', '4']
  const stageL = ['C₁', 'C₂', 'C₃', 'C₄']
  for (let i = 0; i < 4; i++) {
    s += `<text x="${stepX[i]}" y="${214 - 30 * i}" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>${stepN[i]}</text>`
    s += `<text x="${stepX[i]}" y="268" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>${stageL[i]}</text>`
  }
  s += `<text x="170" y="290" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>ripple: one riser per carry stage</text>`
  // right panel: the look-ahead's flat three-level bar
  for (const gy of [222, 192, 162, 132]) {
    s += `<line x1="356" y1="${gy}" x2="588" y2="${gy}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<line x1="352" y1="252" x2="592" y2="252" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<rect x="368" y="162" width="208" height="90" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="472" y="241" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>generate / propagate</text>`
  s += `<text x="472" y="211" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>AND plane</text>`
  s += `<text x="472" y="181" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR plane</text>`
  s += `<text x="472" y="150" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>3 levels — any n in the block</text>`
  s += `<text x="472" y="290" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>look-ahead: every carry in 3 levels</text>`
  // shared level scale on the right edge
  s += `<text x="598" y="226" font-size="11" fill="${muted}" ${halo}>1</text>`
  s += `<text x="598" y="196" font-size="11" fill="${muted}" ${halo}>2</text>`
  s += `<text x="598" y="166" font-size="11" fill="${muted}" ${halo}>3</text>`
  s += `<text x="598" y="136" font-size="11" fill="${muted}" ${halo}>4</text>`
  s += `<text x="586" y="116" font-size="11" fill="${muted}" ${halo}>levels</text>`
  // the honesty band
  s += `<rect x="48" y="302" width="544" height="20" rx="6" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.2"></rect>`
  s += `<text x="320" y="316" text-anchor="middle" font-size="11.5" fill="${warn}" ${halo}>stated model — model arithmetic, not a datasheet number</text>`
  s += `</svg>`
  return s
}

export function dld55Excess3WiringSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 320" role="img" aria-label="BCD to excess-3 as one adder package plus wiring: the B inputs are hard-wired to the constant 0011, the A inputs carry the witness digit 5 = 0101, the sum outputs read 1000 — the excess-3 code of 5 — the carry-in is tied to 0 and the carry-out is 0, as it is on all ten digits.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>BCD → excess-3: one adder package plus a wired constant</text>`
  // the adder package
  s += `<rect x="250" y="100" width="180" height="140" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="340" y="128" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4-bit adder</text>`
  s += `<text x="340" y="148" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>74283-class package</text>`
  s += `<text x="340" y="176" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0101 + 0011 = 1000</text>`
  s += `<text x="340" y="196" text-anchor="middle" font-size="11" fill="${accent}" ${halo}>the witness digit: 5</text>`
  // A inputs: the witness digit 0101 annotated
  const aY = [130, 154, 178, 202]
  const aL = ['a₃ = 0', 'a₂ = 1', 'a₁ = 0', 'a₀ = 1']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="180" y1="${aY[i]}" x2="250" y2="${aY[i]}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="176" y="${aY[i] + 4}" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>${aL[i]}</text>`
  }
  s += `<text x="150" y="104" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>A = 0101 — BCD digit 5</text>`
  s += `<line x1="180" y1="226" x2="250" y2="226" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="176" y="230" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>C₀ = 0 (tied)</text>`
  // sum outputs: 1000, the excess-3 code of 5
  const sY = [130, 154, 178, 202]
  const sL = ['s₃ = 1', 's₂ = 0', 's₁ = 0', 's₀ = 0']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="430" y1="${sY[i]}" x2="500" y2="${sY[i]}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="504" y="${sY[i] + 4}" font-size="11.5" fill="${ink}" ${halo}>${sL[i]}</text>`
  }
  s += `<line x1="430" y1="226" x2="468" y2="226" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="472" y="230" font-size="11.5" fill="${muted}" ${halo}>C₄ = 0</text>`
  s += `<text x="504" y="250" font-size="12.5" fill="${accent}" ${halo}>S = 1000</text>`
  s += `<text x="504" y="268" font-size="11" fill="${muted}" ${halo}>excess-3 code of 5</text>`
  // the B inputs hard-wired to 0011
  const bX = [277, 319, 361, 403]
  const bL = ['b₃ = 0', 'b₂ = 0', 'b₁ = 1', 'b₀ = 1']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="${bX[i]}" y1="240" x2="${bX[i]}" y2="272" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<text x="${bX[i] + 4}" y="264" font-size="11" fill="${accent2}" ${halo}>${bL[i]}</text>`
  }
  s += `<rect x="268" y="272" width="144" height="36" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="4 3"></rect>`
  s += `<text x="340" y="294" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>wired constant: 0011</text>`
  s += `</svg>`
  return s
}

export const blocks55b: Block[] = [
  { kind: 'heading', text: 'Carry propagation: the price the ripple pays' },
  { kind: 'para', text: 'The iterative method bought its miracle with a wire, and the wire charges rent. In the cascade of the previous section every stage is a small, honest circuit — but stage $i$ cannot settle until its incoming carry $C_i$ arrives, and $C_i$ is not an input of the package: it is the output of the stage before. Walk the chain as the machine does. The carry-in $C_0$ arrives from outside; FA₀ consumes it and produces $C_1$; only then can FA₁ produce $C_2$; and so on, one hop at a time, until the outgoing carry $C_4$ — the overflow verdict of the whole word — is settled at last by FA₃, with the top sum bit waiting on $C_3$ the same way. The final verdict waits for the carry to walk the chain, and the walk is exactly as long as the word.' },
  { kind: 'para', text: 'Before pricing that walk, state the pricing scheme honestly, because this is where a textbook most often cheats. Our delay accounting is a **stated model**, not a datasheet number: it counts carry stages and logic levels — the construction’s own arithmetic — and claims no nanoseconds and no part-specific gate speeds. The model says: an $n$-bit ripple needs $n$ carry stages, because the verdict at $C_n$ waits one hop per stage; at $n = 4$ the staircase owns four risers. Which flavour of carry logic a given part number hides inside its plastic is a datasheet question, and we deliberately print none. What a stated model does honestly is compare constructions — same function, different shape, different depth — and the two shapes worth comparing are now on the table.' },
  { kind: 'para', text: 'The look-ahead idea begins with bookkeeping so small it looks like nothing: give the two terms of the full adder’s carry equation names. Chapter 4.2’s cell computes $C_{i+1} = a_ib_i + (a_i \oplus b_i)C_i$ — and both terms want one. Call $G_i = A_iB_i$ the **generate** bit: column $i$ manufactures a carry all by itself whenever both operand bits are high. Call $P_i = A_i \oplus B_i$ the **propagate** bit: whenever exactly one operand bit is high, an incoming carry survives the column and walks on. The recurrence reads $C_{i+1} = G_i + P_iC_i$, and the first expansion is already telling: $C_1 = G_0 + P_0C_0$ is a direct function of the operands and the outside carry — no stage waits on any other to compute it.' },
  { kind: 'terms', items: [
    { term: 'generate bit', def: 'The signal $G_i = A_iB_i$ of column $i$: high exactly when the column manufactures a carry on its own, regardless of what arrives. One term of the full adder’s carry equation, promoted to a named signal.' },
    { term: 'propagate bit', def: 'The signal $P_i = A_i \oplus B_i$ of column $i$: high exactly when one operand bit is high, so an incoming carry survives the column and walks on. The other named term of the cell’s carry equation.' },
    { term: 'carry look-ahead', def: 'The construction that computes every carry as a flat function of the operand bits and $C_0$ — through generate/propagate signals, an AND plane and an OR plane — instead of letting each carry wait for the previous one to ripple in.' },
    { term: 'fan-in', def: 'The number of input lines one physical gate can accept. Finite fan-in caps a look-ahead block’s width, because the longest expansion term grows a literal per position.' },
  ] },
  { kind: 'derivation', title: 'Flattening the second carry: substitute, group, read off', statement: 'The ripple writes $C_2$ as a function of $C_1$ — and $C_1$ as a function of the operands and $C_0$. Substituting removes the middleman, and with it the stage wait.', steps: [
    { label: 'Start from the cell recurrence', formula: 'C_2 = G_1 + P_1C_1', explanation: 'Stage 1 emits a carry either because it generated one ($G_1$) or because it propagated the carry that arrived at its door ($P_1C_1$).' },
    { label: 'Substitute the C₁ expansion', formula: 'C_2 = G_1 + P_1(G_0 + P_0C_0)', explanation: '$C_1$ is itself only a function of stage 0’s operands and the outside carry, so the substitution is total: no earlier carry survives as a middleman.' },
    { label: 'Distribute and group', formula: 'C_2 = G_1 + P_1G_0 + P_1P_0C_0', explanation: 'Multiply $P_1$ through and read the result as two gate levels: an AND plane forming the product terms, an OR plane summing them.' },
    { label: 'Read off the three routes', explanation: 'Three terms are three distinct ways a carry can reach position 2: born at stage 1 ($G_1$); born at stage 0 and walked one stage ($P_1G_0$); or carried in from outside and walked twice ($P_1P_0C_0$). Every term is a route, and every route is a term.' },
  ], result: 'Every carry is a flat, three-level function of the operands and $C_0$ alone: $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, with no stage waiting on any earlier carry.' },
  { kind: 'equation', latex: 'C_1 = G_0 + P_0\\,C_0', note: 'The first expansion: born at stage 0, or the incoming carry propagated once — one generate term plus the carry-in term.' },
  { kind: 'equation', latex: 'C_2 = G_1 + P_1G_0 + P_1P_0\\,C_0', note: 'The witness expansion — the engine verified it faithful on all 32 two-bit rows over $(a_1a_0, b_1b_0, C_0)$, every route accounted for.' },
  { kind: 'equation', latex: 'C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0\\,C_0', note: 'The pattern continues: each new position prefixes its own generate term and adds one propagate literal to every older route.' },
  { kind: 'equation', latex: 'C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0\\,C_0', note: 'Four generate-born terms plus the $C_0$ term; the longest term wears four propagate literals plus $C_0$ — the width that prices the construction below.' },
  { kind: 'formula', name: 'The look-ahead sum bit', latex: 'S_i = P_i \\oplus C_i', note: 'With every carry flat, each sum bit sits one XOR behind its carry — the propagate signal already computed $A_i \\oplus B_i$ for free.' },
  { kind: 'para', text: 'Now read all four expansions as one shape, because the shape is the entire claim. Level one: the generate/propagate layer, one gate deep in the operands. Level two: the **AND plane**, the gates forming every product term — $P_1G_0$, $P_2P_1G_0$, $P_3P_2P_1P_0C_0$ and all their siblings. Level three: the **OR plane**, summing each carry’s terms into one signal. Three levels, flat, and — within one block — independent of $n$: $C_4$ is no deeper than $C_1$ in this model, which is precisely what the ripple could never say. The banked NPTEL combinational-logic course prices exactly this flatness in lecture L19 of cs-dld-nptel-comb: look-ahead carries settle in a fixed small number of gate levels no matter how wide the block, where the ripple’s depth grows with the word. Level-counting, not gate-counting, is the examined skill — the GATE examination’s digital-logic section asks it as a staple.' },
  { kind: 'example', title: 'Illustration 1. The three routes into position 2, each fired alone', steps: [
    'Take the first route, born at stage 1, and make it fire alone: $A = 10$, $B = 10$, $C_0 = 0$. Both operand bits high at position 1 give $G_1 = 1$, while $P_1 = 1 \oplus 1 = 0$ strangles both longer terms: $C_2 = 1 + 0 + 0 = 1$.',
    'So, take the second route, born at 0 and walked once: $A = 11$, $B = 01$, $C_0 = 0$. Now position 1 propagates ($P_1 = 1$) but does not generate ($G_1 = 0$), while position 0 generates ($G_0 = 1$) and cannot propagate ($P_0 = 0$): $C_2 = 0 + 1 \cdot 1 + 1 \cdot 0 \cdot 0 = 1$.',
    'Now the third route, carried in from outside and walked twice: $A = 10$, $B = 01$, $C_0 = 1$. Every generate is low and every propagate is high — $G_1 = G_0 = 0$, $P_1 = P_0 = 1$ — so only the long product can fire: $C_2 = 0 + 0 + 1 \cdot 1 \cdot 1 = 1$.',
    'Check the quiet row: $A = 00$, $B = 00$, $C_0 = 0$ leaves every generate and every propagate low, and $C_2 = 0$ — no route, no carry.',
    'Hence three different stories reach one verdict: $2 + 2$, $3 + 1$ and $2 + 1 + 1$ all total $4 = 100_2$, so a carry arrives at position 2 every time. The engine confirms the expansion on all 32 two-bit rows, and $C_3$ and $C_4$ continue the pattern exactly as the display equations state them — one new generate term, one new propagate literal, per position.',
  ], answer: 'Three routes, one verdict: $G_1$ fires alone on $10 + 10$; $P_1G_0$ fires alone on $11 + 01$; $P_1P_0C_0$ fires alone on $10 + 01 + 1$ — and all three sums equal 4, the carry into position 2.' },
  { kind: 'para', text: 'Is the flattened circuit still the adder? The engine answers exhaustively: the look-ahead construction is faithful on all 256 census rows over $(a, b, c_{in})$ — the same 256/256 sweep the ripple passed — so the two constructions compute the same function, identical sums and carries on every row. That equivalence is the whole point and its limit at once. The 512-row flat table this seat refused to write could never have told them apart, because a truth table prices function alone; delay is a property of the construction, visible only to a stated model of it. Same function, flatter delay — the entire trade, stated honestly.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the truth table is blind to delay', text: 'Two circuits that agree on all 256 rows are interchangeable to a truth table and violently different to a clock. The ripple and the look-ahead compute one function at two depths, and no exhaustive census — 256 rows, 512 rows, any number of rows — can tell them apart, because a census interrogates outputs while delay lives in the wiring between them. This is why the catalogue lists one function per part number but the designer still counts levels: the part number tells you what a package computes; only the construction tells you when. Function is priced in rows; time is priced in levels.' },
  { kind: 'figure', caption: 'The stated delay model at $n = 4$ — model arithmetic, not a datasheet: the ripple’s staircase (left) owns one riser per carry stage, the verdict waiting all four; the look-ahead (right) settles every carry in three flat levels — generate/propagate, AND plane, OR plane — the same three for any width inside one block. Both constructions compute the same function on all 256 census rows.', svg: dld55DelayModelSvg() },
  { kind: 'para', text: 'The flatness is bought, and the currency is width. Count the $C_4$ expansion honestly: four generate-born terms plus the $C_0$ term, the longest wearing four propagate literals beside $C_0$ — five input lines in the model’s count, where $C_1$’s longest term needed two. The AND plane grows a term per position and a literal per term; the OR plane widens in step; and physical gates have finite **fan-in** — a real gate accepts only so many inputs before the factory declines to build it. Fan-in caps the block: past some width the flat expansions demand gates wider than any that exist. So real machines do not escape arithmetic — they chain look-ahead blocks, each flat inside, the blocks themselves rippled along their carry seams: block-level propagation, the ripple’s price one level up. The look-ahead does not abolish the walk; it shortens the walk to the distance between blocks.' },
  { kind: 'table', caption: 'The stated model’s price list — what each construction pays, and where.', head: ['Construction', 'Stated model delay', 'What grows with the width'], rows: [
    ['ripple carry', '$n$ carry stages — 4 risers at $n = 4$', 'the walk: the verdict at $C_n$ waits one stage per position'],
    ['carry look-ahead, one block', '3 flat levels — G/P, AND plane, OR plane', 'the planes: $C_4$ owns 4 generate terms plus the $C_0$ term, longest 4 literals + $C_0$'],
  ] },
  { kind: 'para', text: 'Notice what the delay story did not change: the function. Every construction here — ripple, look-ahead, chained blocks — computes the adder whose 512-row table the seat’s opening refused to write; the iterative method holds throughout, one eight-row cell doing all the arithmetic. The archetype has now paid both debts — structure (one cell, cascaded) and delay (flatten the carry, pay in width, chain the blocks). What remains is the surplus-value question the opening promised: an adder fed the right constant stops behaving like an adder at all. That is the next section’s discovery, and it re-reads one of chapter 4’s hand-built circuits as a single package plus wiring.' },
  { kind: 'heading', text: 'The adder as a universal primitive' },
  { kind: 'para', text: 'Chapter 4.4 ends with a circuit this section is going to embarrass, gently and on purpose. The task there was code conversion: BCD in, excess-3 out — recall from 1.6 that excess-3 writes each decimal digit as its value plus three, the self-complementing code chapter 1 sketched. We built the converter the chapter-4 way: six-step procedure, maps, gates, and the don’t-cares of the six never-occurring input words spent as discounts. It was honest work, and it is about to become one package. The observation that dissolves the circuit is arithmetic, not logic: excess-3 is not merely related to BCD — it **is** BCD plus three, and adding three is the one thing an adder unconditionally does. Feed the constant $0011$ into the B inputs of a 4-bit adder package, put the BCD digit on the A inputs, and the sum outputs become, digit by digit, the excess-3 code.' },
  { kind: 'para', text: 'The engine pinned the whole conversion: all ten digits faithful, and the carry-out — the one signal that could betray the borrowing — low on every one of them. The reason it never fires is one honest step from the largest witness: the digit 9, $1001$, plus $0011$ gives $1100$ — twelve, still inside the four-bit word, no fifth bit to report. The witnesses print themselves: $0 \to 0011$ (the code’s namesake offset — zero is written as three), $5\ (0101) + 0011 = 1000$ (five is written as eight), and $9\ (1001) \to 1100$ (nine is written as twelve). Ten rows, one constant, zero carries: the converter is an adder with its B word hard-wired.' },
  { kind: 'example', title: 'Illustration 2. Digit 5 walked through the converter, column by column', steps: [
    'Take the witness digit $5 = 0101$ on the A inputs, the wired constant $0011$ on the B inputs, and the carry-in tied to $0$ — the package is asked exactly one question: $0101 + 0011$.',
    'So the units column adds $1 + 1 = 2 = 10_2$: sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
    'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
    'Check the fours column: $1 + 0 + 1 = 2 = 10_2$ a third time — $s_2 = 0$, $C_3 = 1$ — and the signature of adding three to five shows itself: three identical columns, each splitting into a zero sum bit and a walking carry.',
    'Hence the eights column settles it: $0 + 0 + 1 = 1$, so $s_3 = 1$ and $C_4 = 0$ — the sum word reads $1000$, the pinned witness $5 \to 1000$, with the carry-out low as on all ten digits.',
  ], answer: '$0101 + 0011 = 1000$ with $C_4 = 0$: digit 5 converts to $1000$, the excess-3 code word — five written as eight.' },
  { kind: 'figure', caption: 'BCD → excess-3 as a wiring decision: one 74283-class adder package (violet), the B inputs hard-wired to the constant $0011$ (dashed violet), the witness digit $5 = 0101$ annotated on the A inputs, the sum $1000$ — the excess-3 code of 5 — on the outputs, carry-in tied to 0 and carry-out low as on all ten digits.', svg: dld55Excess3WiringSvg() },
  { kind: 'para', text: 'Price the re-read in 5.1’s two currencies and the chapter 4 circuit retires in the most instructive way. The hand-built converter cost several small-scale gate packages and — worse in the new currency — a scatter of external board wires, one per gate-to-gate connection the maps dictated. The re-read costs one MSI package, the B pins bent to fixed levels, and nothing else: the factory’s internal wiring does the rest, invisible and free. Even the don’t-cares change hands. The hand-built version needed 3.4’s discipline, spending the six never-occurring words as map discounts; the adder never asks, because it computes total arithmetic — fed an invalid $1010$ it answers $1101$ quite happily, behaviour the maps were free to leave open, now defined for free by a part that does not know BCD exists. The don’t-cares were the gate-buyer’s discount; the package buyer does not need one, because it is not buying gates.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue re-reads your old work', text: 'Every hand-built circuit of chapter 4 that happens to compute a catalogue function re-reads as one package plus wiring — and recognising your own functions inside the part numbers is a learned skill, not luck. The BCD→excess-3 converter is the first re-read: a chapter-4 gate network collapses into a constant on an adder’s B inputs. The skill runs both directions. Meeting a part number, you ask which of your hand-built functions it secretly is; meeting your own circuit, you ask whether the industry already sells it. The next re-read is bigger — a chapter-5 composition, not a chapter-4 circuit, collapses into a single part number.' },
  { kind: 'heading', text: 'The decimal adder re-read: a composition becomes a part' },
  { kind: 'para', text: 'Section 5.3 built the decimal adder as a composition before this seat ever said the word IC. Its shape: a top 4-bit binary adder doing honest binary arithmetic on the two digit cells, producing the raw sum $Z_8Z_4Z_2Z_1$ and carry $K$; a correction detector computing $C = K + Z_8Z_4 + Z_8Z_2$, firing exactly when the raw answer has left the decimal alphabet; and a bottom adder adding $0110$ when told to. Re-read through the catalogue, the composition is two purchases and some glue: the top and bottom blocks are each a 74283-class 4-bit adder package, and the detector is a handful of external gates — the two-digit decimal monster that 5.3 refused to tabulate as 512 rows, standing on a board as two packages wired together. The engine pinned the composition faithful on 200/200 rows — one hundred digit pairs, each with the incoming carry both ways.' },
  { kind: 'para', text: 'And then the catalogue plays its best card: the composition already exists as one package. The 82S83 is a BCD adder — 5.3’s entire three-block construction, correction rule and all, cast in silicon — and it carries its carries the modern way, with internal look-ahead: this section’s flat three-level trick lives inside the very part that sells the composition. So the lesson lands with full weight: catalogue parts compose into catalogue parts. The industry ran precisely this chapter’s move — build with proven parts, verify the composition on its own inputs — once, carefully, in a factory, then sold the result as a part number with the composition hidden inside. Yesterday’s subsystem is today’s catalogue row; the catalogue is closed under composition, and it grows by eating its own compositions.' },
  { kind: 'para', text: 'The re-reads cascade from here, and the cascade is the seat’s real subject. A code converter is an adder wearing a constant; a decimal adder is two adders and a detector — which is itself one part; wider binary adders are packages chained along the carry seam, as the wider builds ahead will show; and every machine still runs on 4.2’s eight-row cell. Nothing about the arithmetic moved — only the unit of purchase, from gates to packages to compositions of packages. That is the economics 5.1 promised to cash out, and it deserves a receipt: the next section prints the census — the chapter’s whole cast priced as orderable part numbers, one row apiece, each with the seat that built its core.' },
]
