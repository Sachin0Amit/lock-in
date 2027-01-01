
// ==================== seat 52 — part-dld52-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.2 — part A (sections 1-2): many sources, one channel; the 4-to-1
// multiplexer anatomy, its select law, and the decoder-with-OR insight.
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52Mux41Svg() only; parts b/c define
// dld52ResidualPanelSvg, dld52DataWordStripSvg, dld52QuadEsSvg, dld52PatternGPanelSvg.
// ---------------------------------------------------------------------------


export function dld52Mux41Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 570 340" role="img" aria-label="A 4-to-1 multiplexer drawn as four AND gates and one OR gate, each AND gate reading its data line and a decoded select product, with selects s1 s0 equal to 10 and the highlighted path carrying I2 to output Y">`
  s += `<text x="285" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4-to-1 multiplexer — the AND-OR skeleton</text>`
  // select rails (bottom) and the two trunks rising beside the gate column
  s += `<line x1="60" y1="290" x2="238" y2="290" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="40" y="294" font-size="12" fill="${ink}" ${halo}>s1</text>`
  s += `<line x1="60" y1="304" x2="246" y2="304" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="40" y="308" font-size="12" fill="${ink}" ${halo}>s0</text>`
  s += `<line x1="238" y1="85" x2="238" y2="290" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="246" y1="93" x2="246" y2="304" stroke="${muted}" stroke-width="1.4"></line>`
  // gates: bottom edge B = c + 15; s1 tap jogs at B + 10, s0 tap jogs at B + 18
  const gates = [
    { c: 60, label: 'I0 · s1′s0′', comp1: true, comp0: true, hot: false },
    { c: 110, label: 'I1 · s1′s0', comp1: true, comp0: false, hot: false },
    { c: 160, label: 'I2 · s1s0′', comp1: false, comp0: true, hot: true },
    { c: 210, label: 'I3 · s1s0', comp1: false, comp0: false, hot: false },
  ]
  for (const g of gates) {
    const col = g.hot ? accent2 : muted
    const w = g.hot ? 1.7 : 1.4
    const B = g.c + 15
    const y1 = B + 10
    const y0 = B + 18
    s += `<line x1="238" y1="${y1}" x2="280" y2="${y1}" stroke="${col}" stroke-width="${w}"></line>`
    s += `<circle cx="238" cy="${y1}" r="2.5" fill="${col}"></circle>`
    s += `<line x1="280" y1="${y1}" x2="280" y2="${g.comp1 ? B + 4 : B}" stroke="${col}" stroke-width="${w}"></line>`
    s += `<line x1="246" y1="${y0}" x2="300" y2="${y0}" stroke="${col}" stroke-width="${w}"></line>`
    s += `<circle cx="246" cy="${y0}" r="2.5" fill="${col}"></circle>`
    s += `<line x1="300" y1="${y0}" x2="300" y2="${g.comp0 ? B + 4 : B}" stroke="${col}" stroke-width="${w}"></line>`
  }
  // data lines and their labels
  for (let i = 0; i < 4; i++) {
    const g = gates[i]
    const y = g.c - 5
    const col = g.hot ? accent2 : ink
    s += `<line x1="18" y1="${y}" x2="250" y2="${y}" stroke="${col}" stroke-width="${g.hot ? 2 : 1.6}"></line>`
    s += `<text x="20" y="${y - 6}" font-size="12" fill="${col}" ${halo}>I${i}</text>`
  }
  s += `<text x="20" y="238" font-size="11" fill="${muted}" ${halo}>data word 1010 (I0 top, I3 bottom)</text>`
  // gate bodies
  for (const g of gates) {
    const top = g.c - 15
    s += `<rect x="250" y="${top}" width="150" height="30" rx="6" fill="${g.hot ? accent2 : accent}" fill-opacity="${g.hot ? 0.14 : 0.08}" stroke="${g.hot ? accent2 : accent}" stroke-width="${g.hot ? 1.6 : 1.3}"></rect>`
    s += `<text x="262" y="${g.c + 4}" font-size="12" fill="${g.hot ? accent2 : ink}" ${halo}>${g.label}</text>`
  }
  // inversion bubbles on the complemented select entries
  for (const g of gates) {
    const B = g.c + 15
    if (g.comp1) s += `<circle cx="280" cy="${B}" r="4" fill="none" stroke="${g.hot ? accent2 : ink}" stroke-width="1.3"></circle>`
    if (g.comp0) s += `<circle cx="300" cy="${B}" r="4" fill="none" stroke="${g.hot ? accent2 : ink}" stroke-width="1.3"></circle>`
  }
  // fan-in to the OR collector, then the output
  const oin = [118, 136, 154, 172]
  for (let i = 0; i < 4; i++) {
    const g = gates[i]
    s += `<line x1="400" y1="${g.c}" x2="440" y2="${oin[i]}" stroke="${g.hot ? accent2 : muted}" stroke-width="${g.hot ? 1.7 : 1.3}"></line>`
  }
  s += `<rect x="440" y="105" width="72" height="80" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="476" y="149" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="512" y1="145" x2="545" y2="145" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="549" y="149" font-size="13" fill="${accent2}" ${halo}>Y</text>`
  s += `<text x="490" y="220" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>s1s0 = 10 → Y = I2 = 1</text>`
  s += `</svg>`
  return s
}

export const blocks52a: Block[] = [
  { kind: 'heading', text: 'Many sources, one channel' },
  { kind: 'para', text: 'Picture a television with one screen but many channels. You cannot watch them all at once. So you pick one, and the screen shows only that show. Machines have the same problem. A machine holds many values — in registers, in memories, on the outputs of other circuits — but it must move those values along wires that are far too scarce to give every source a private line to every destination. The honest engineering move is to share the wire. One channel. And beside it a switch that decides, moment by moment, which source is connected to it. The electromechanical world solves this with a selector dial — turn the knob and one input position is physically wired through to the output while the rest hang idle. Digital machines need the same object, but a dial turned by a human will not do. The selection must happen on the timescale of the machine itself, relentlessly, under the control of the machine’s own logic. The circuit that plays this role is the **multiplexer** — **mux** for short — the data selector this lesson is about.' },
  { kind: 'para', text: 'So what is a multiplexer, exactly? It is a combinational circuit with many **data lines** entering it, a smaller number of **select lines**, and a single output. The data lines carry the payload — the values being moved. The select lines carry the decision. Together the select lines hold a binary number — an address — and the data line whose index matches that address is the one whose value appears at the output. At any instant exactly one route through the device is **enabled**. We call it the **selected path**. Every other data line is disabled, contributing nothing at all. Can you see how different this is from the combinational circuits of chapter 4? There, the output was always a fixed function of all the inputs. Here, the inputs still decide the value of the output — but a second, smaller group of inputs decides WHICH inputs get to matter. The mux is our first circuit with two kinds of terminals: data terminals that carry the payload, and control terminals that carry the decision. Hold onto that split. Everything in this lesson grows out of it.' },
  { kind: 'terms', items: [
    { term: 'multiplexer (mux)', def: 'A combinational circuit that connects exactly one of its $2^n$ data lines to its single output, the choice made by the binary number on its $n$ select lines. Informally: an addressable switch for data. In five-year-old words: many toys line up for one slide, and the number you shout picks which toy slides this time.' },
    { term: 'data line', def: 'A multiplexer input that carries the payload — the value to be steered. Data lines are acted upon; they are never consulted for the decision. In five-year-old words: the parcel on the shelf, never the hand that picks it.' },
    { term: 'select line', def: 'A multiplexer input that carries one bit of the address naming which data line is connected through. Select lines decide; they do not carry payload. In five-year-old words: the pointing finger, never the parcel.' },
    { term: 'enabled (selected) path', def: 'The single route from a data line to the output while the select address names that line; all other routes are disabled, their gates driven to 0 regardless of the data they carry. In five-year-old words: one door stands open, and every other door is locked shut.' },
  ] },
  { kind: 'para', text: 'Where does this device live in real machines? Everywhere a shared resource meets many claimants. A processor bus is one channel shared by many sources — memories, input-output ports, registers. Multiplexer banks are the traffic officers that let exactly one source drive the bus in a given cycle. Inside the datapath, a register file holds a bank of registers, and an instruction names two of them as operands. Banks of muxes steer the contents of exactly those named registers to the ALU inputs, with the instruction’s register fields acting as the select lines — the address comes straight from the instruction itself. In communication, several slower signals share one faster link by time-sharing. Each is granted the channel in turn, and the grant schedule is nothing but a select address that advances. The multiplexer is the gatekeeper of the time slots. The same pattern repeats at every scale of a machine. That is why the multiplexer is among the most numerous structures inside any integrated circuit of consequence.' },
  { kind: 'para', text: 'Connect this to the previous lesson before we open the device. The decoder of 5.1 answered a question — which line matches this address? — and announced the answer by driving exactly one output high. A multiplexer asks the same question and then acts on it. It does not merely announce the selected line. It CONNECTS that line through to the output. So you should expect the mux’s interior to contain a decoder — and it does. That structural fact is the destination of this lesson’s final section. Can you guess what it will look like? First, though, take the smallest interesting member of the family apart: the 4-to-1 multiplexer, with four data lines, two select lines and one output.' },
  { kind: 'heading', text: 'The 4-to-1 multiplexer, gate by gate' },
  { kind: 'para', text: 'Four data lines need four addresses, and two select bits supply exactly that many. $s_1$ is the high-order bit and $s_0$ the low-order bit of a 2-bit number running from 00 to 11. Generalizing is easy — $n$ select lines address $2^n$ data lines, the same power-of-two counting that sized the decoder’s output bank in 5.1. The output $Y$ must equal the value carried by the data line whose index the selects spell. Now the question: how do we build that behaviour from nothing but AND, OR and NOT — the gates you have composed since chapter 2? The answer is a beautifully regular two-layer skeleton. One AND gate per data line, and one OR gate to collect them all. Nothing in the device is clever. The cleverness hides in what the AND gates are made to read.' },
  { kind: 'para', text: 'Here is the skeleton. Each data line $I_i$ feeds its own AND gate, and the same gate also reads a select product — a product of the select lines and their complements, chosen so that the product equals 1 for exactly one select pattern. Gate 0 reads $I_0 \\cdot s_1\' s_0\'$, which lives only on selects 00. Gate 1 reads $I_1 \\cdot s_1\' s_0$ on selects 01. Gate 2 reads $I_2 \\cdot s_1 s_0\'$ on selects 10. Gate 3 reads $I_3 \\cdot s_1 s_0$ on selects 11. The four AND outputs feed one OR gate, and the OR output is $Y$. Now watch what the skeleton does to an unselected line. Its select product contains a complemented select that is currently 0. So the whole product is 0, and the AND gate outputs 0 no matter what its data line carries. A disabled path is not merely left alone — it is actively silenced to zero. Think of a locked door: nothing gets through, however hard it pushes. Exactly one gate survives, and it passes its data line’s value through unchanged.' },
  { kind: 'equation', latex: "Y = I_0\\,s_1's_0' + I_1\\,s_1's_0 + I_2\\,s_1 s_0' + I_3\\,s_1 s_0", note: 'The AND-OR skeleton in one line. Each data line is guarded by the select product that is 1 only at its own address, and the OR collects the one surviving gate.' },
  { kind: 'figure', caption: "The 4-to-1 multiplexer as four AND gates and one OR collector. Each gate reads its data line plus the decoded select product at its foot; bubbles mark complemented select inputs. With $s_1 s_0 = 10$ only the $s_1 s_0'$ gate is open, so the highlighted path carries $I_2$ to $Y$ — the select-law sample on data word 1010.", svg: dld52Mux41Svg() },
  { kind: 'para', text: 'Read the skeleton as a law, not a wiring accident. For every select pattern, exactly one of the four products equals 1 — the one-hot discipline of 5.1 reappearing. That fact guarantees the mux can never output a blend of two data lines. Why? Digital logic has no half-open switches: a gate either passes a value or is driven to 0. So the mux’s promise, one path enabled at a time, is not enforced by supervision or by timing. It is enforced by algebra, on every row, inside combinational logic that cannot remember and cannot delay. A decoder announces one of its outputs. A multiplexer conducts one of its inputs. The AND-OR skeleton is precisely where announcing becomes conducting.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — why one AND per line, and no fewer', text: 'Why must every data line pass through an AND gate? Suppose line $I_1$ were wired straight to the OR, trusting the selects to keep it out of the way. When the selects name another line, $I_1$ still feeds the OR directly. The shared output would mix two sources — the channel would carry garbage precisely when it was supposed to carry one clean value. The AND gate is what makes disabling possible: multiplied by a select product that is 0, the strongest signal in the machine becomes 0. One guard per data line, one collector for them all — that minimal pair is the entire anatomy of the multiplexer. In five-year-old words: every friend gets a door of their own, and one hallway gathers them all. Take a door off its hinges, and two friends come through at once, bumping into each other.' },
  { kind: 'heading', text: 'The select law: output equals data line number 2s₁ + s₀' },
  { kind: 'para', text: 'Squeeze the skeleton into one sentence. A select pattern names a number. The bit on $s_1$ carries weight 2 and the bit on $s_0$ carries weight 1 — the ordinary positional weights of binary. It is the same reading rule chapter 1 used for place value and the decoder of 5.1 used to decide which minterm fires. The gate whose product matches that number is the one that survives. The surviving gate passes data line $I_i$, where $i$ is the number the selects spell. The whole device therefore compresses to a single law: $Y = I_{2s_1+s_0}$ — the output is data line number $2s_1 + s_0$. Say the address; fetch that line. Two selects reach four lines; $n$ selects reach $2^n$ lines. The law scales untouched, because at heart it is just binary numbering wearing a data path.' },
  { kind: 'table', caption: 'The 4-to-1 function table: the selects spell the index $i = 2s_1 + s_0$, and $Y$ is the data line of that index.', head: ['$s_1$', '$s_0$', '$i = 2s_1+s_0$', '$Y$'], rows: [
    ['0', '0', '0', '$I_0$'],
    ['0', '1', '1', '$I_1$'],
    ['1', '0', '2', '$I_2$'],
    ['1', '1', '3', '$I_3$'],
  ] },
  { kind: 'para', text: 'The table is small enough to keep in your head. And every row of it is the same move: read the selects as a binary number, then fetch the data line of that number. Notice something quiet but important. Nothing in the table depends on what the data lines carry. The selects only choose the route, and the route delivers whatever value happens to ride on it. That is the cleanest way to say what a multiplexer is: a four-way function table over the selects, whose entries are not constants but live data lines.' },
  { kind: 'derivation', title: 'Sampling the select law on data word 1010', statement: 'Fix the data lines to the pinned sample word $I_0 I_1 I_2 I_3 = 1010$ and set the selects to $s_1 s_0 = 10$; the select law must predict the output.', steps: [
    { label: 'Read the selects as a number', formula: 'i = 2s_1 + s_0 = 2(1) + 0 = 2', explanation: 'Pattern 10 spells the number 2. The high bit carries weight 2 and the low bit weight 1. The low bit contributes nothing here.' },
    { label: 'Fetch the named data line', formula: 'Y = I_2', explanation: 'Index 2 names data line $I_2$. On data word 1010 that line carries 1.' },
    { label: 'Silence the three rivals', formula: "I_0 s_1's_0' = 0, \\quad I_1 s_1's_0 = 0, \\quad I_3 s_1 s_0 = 0", explanation: "Gates 0 and 1 contain $s_1'$, which is 0 on this row. Gate 3 contains $s_0$, also 0 on this row. Only gate 2, holding $s_1 s_0'$, can be alive." },
    { label: 'Evaluate the survivor', formula: "Y = I_2 \\cdot s_1 s_0' = 1 \\cdot 1 \\cdot 1 = 1", explanation: 'Gate 2 passes its data line untouched. The OR simply re-emits it. The law’s prediction is confirmed on the sample.' },
  ], result: 'With data word 1010 and selects $s_1 s_0 = 10$, the output is $Y = I_2 = 1$ — exactly one path enabled, the pinned select-law sample.' },
  { kind: 'para', text: 'Two readings of the same law are worth separating now, because the rest of the lesson runs on their contrast. First, hold the data lines to fixed constants. The selects then address a stored pattern, and the mux reads out one stored bit per address — a tiny memory. Its address-in, word-out shape is exactly what 5.4 will grow into the ROM. Second, let the data lines be driven by other circuits as live variables. Then $Y$ is a genuine Boolean function, and the selects choose which variable the output follows from moment to moment. The first reading is selection as lookup. The second is selection as control. Both are the same gates. And the final section shows that those gates were never really new at all.' },
  { kind: 'heading', text: 'The AND bank is a decoder' },
  { kind: 'para', text: 'Now stare at the four select products — $s_1\' s_0\'$, $s_1\' s_0$, $s_1 s_0\'$, $s_1 s_0$ — and set them beside the decoder bank of 5.1. They are precisely the four minterms $m_0$ through $m_3$ of the two select variables. Gate $i$ guards its data line with the product that is 1 exactly when the selects spell $i$. That is the definition of minterm $m_i$ from chapter 2 and the one-hot output law $D_i = m_i$ from 5.1. So the mux’s AND bank is not merely decoder-like. Restricted to the select lines, it IS a 2-to-4 decoder, generating one minterm per row, one-hot on every row. The only difference from the 5.1 part is what happens next: each decoder output is immediately ANDed with a data line instead of leaving the package.' },
  { kind: 'para', text: 'That observation earns the section’s headline: a multiplexer is a decoder with the OR gate already wired in. In 5.1, realizing a function meant three pieces. A decoder generating all the minterms. Your choice of taps. And an external OR gate collecting them. That is exactly how 5.1 assembled functions from minterm lists, and how a full adder was built from one decoder and two OR gates. The multiplexer internalizes the collector. The data lines take over the role your tap wiring played. Tying $I_i$ to 1 admits minterm $m_i$ into the sum; tying $I_i$ to 0 excludes it. The data lines are the program — they decide which minterms join the sum. The selects supply the variables the function is currently being evaluated on.' },
  { kind: 'derivation', title: 'The mux as decoder plus collector', statement: 'Name the select products as minterms and collapse the skeleton into a minterm sum.', steps: [
    { label: 'Name the products', formula: "s_1's_0' = m_0, \\quad s_1's_0 = m_1, \\quad s_1 s_0' = m_2, \\quad s_1 s_0 = m_3", explanation: 'Each gate guards its data line with the minterm of its own index. It is the decoder law $D_i = m_i$ of 5.1, generated inside the mux rather than at its package pins.' },
    { label: 'Substitute into the skeleton', formula: 'Y = I_0 m_0 + I_1 m_1 + I_2 m_2 + I_3 m_3 = \\Sigma\\, I_i\\, m_i(s_1, s_0)', explanation: 'The OR collects exactly those minterms whose data line is 1. The data word decides the membership of the sum.' },
    { label: 'Hold the data lines constant', formula: 'I_i \\in \\{0, 1\\} \\;\\Rightarrow\\; Y = \\Sigma m(\\text{the taps where } I_i = 1)', explanation: 'With constants on the data lines, the mux realizes the minterm sum whose taps are the 1-positions of the data word. It is the decoder-plus-OR construction of 5.1, delivered pre-assembled.' },
  ], result: 'Constant-wire the pinned sample word 1010 and the taps sit at its 1-positions — indices 0 and 2 — so the mux spells $\\Sigma m(0, 2)$ of the select variables: the data word IS the minterm list.' },
  { kind: 'para', text: 'The identity pays three ways. Growth: a $2^n$-to-1 multiplexer repeats the pattern unchanged — $2^n$ minterm products of $n$ selects, $2^n$ guarded data lines, one collector. It is the same uniformity that let the decoder trees of 5.1 scale without surprises. Discipline: inside the large mux the one-hot law still holds on every row, so analysis never has to contemplate two open paths at once. Universality: any Boolean function of the select variables can be written as a minterm sum. So a mux holding constants on its data lines can realize ANY function of those variables. The coming sections exploit exactly that, wiring whole truth-table columns onto the data lines of an 8-to-1 mux and then squeezing further with the residual method. When 5.4 arrives at the ROM, which realizes functions by storing their truth tables, you will recognize the same decoder-with-collector skeleton underneath, with the data word made permanent.' },
  { kind: 'list', items: [
    'The multiplexer is an addressable data switch. Data lines carry the payload. Select lines carry the binary address. Exactly one path is enabled at a time.',
    "The select law compresses the device to one sentence, $Y = I_{2s_1+s_0}$ — output equals data line number $2s_1 + s_0$. Sampled here on data word 1010 with selects $s_1 s_0 = 10$, it gives $Y = I_2 = 1$.",
    'Structurally, a multiplexer is a decoder with the OR gate already wired in. The data lines choose which minterms join the sum. The selects decide which minterm is live on each row.',
  ] },
]

// ==================== seat 52 — part-dld52-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.2 — part B (arc sections 3-4): the 8-to-1 mux realizes any function
// (truth-table column as data word, Illustration 1, the realization law, cost
// honesty, the ROM foreshadow); the residual method (Shannon's demotion of
// one variable to the data lines, the residual table of f, the second
// witness g, the size law).
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52DataWordStripSvg() and
// dld52ResidualPanelSvg(); it may CALL dld52Mux41Svg() (defined in part-a,
// same module after assembly). Parts a/c define dld52Mux41Svg,
// dld52QuadEsSvg, dld52PatternGPanelSvg. No HTML entities in RichText.
// ---------------------------------------------------------------------------


export function dld52DataWordStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const word = [1, 1, 0, 1, 0, 0, 1, 0]
  let s = ''
  s += `<svg viewBox="0 0 660 392" role="img" aria-label="An 8-to-1 multiplexer realizing f: eight data lines labelled I0 through I7 by minterm index carry the column 1, 1, 0, 1, 0, 0, 1, 0; the selects x, y and z carry weights 4, 2 and 1; and the output Y equals f on every row">`
  s += `<text x="330" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>realizing f = Σm(0,1,3,6) on an 8-to-1 mux</text>`
  // eight data lines, one per minterm index; the 1-bits carry the hot colour
  for (let i = 0; i < 8; i++) {
    const y = 60 + 28 * i
    const hot = word[i] === 1
    const col = hot ? accent2 : ink
    s += `<text x="98" y="${y + 4}" text-anchor="end" font-size="12" fill="${col}" ${halo}>I${i} · m${i}</text>`
    s += `<rect x="104" y="${y - 10}" width="24" height="20" rx="4" fill="${hot ? accent2 : muted}" fill-opacity="${hot ? 0.14 : 0.08}" stroke="${hot ? accent2 : muted}" stroke-width="${hot ? 1.4 : 1.1}"></rect>`
    s += `<text x="116" y="${y + 4}" text-anchor="middle" font-size="12" fill="${hot ? accent2 : muted}" ${halo}>${word[i]}</text>`
    s += `<line x1="132" y1="${y}" x2="310" y2="${y}" stroke="${col}" stroke-width="${hot ? 1.8 : 1.4}"></line>`
  }
  // the mux body
  s += `<rect x="310" y="44" width="170" height="228" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="395" y="152" text-anchor="middle" font-size="13.5" fill="${ink}" ${halo}>8-to-1 mux</text>`
  s += `<text x="395" y="174" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>AND bank = 3-to-8 decoder</text>`
  s += `<text x="395" y="192" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>OR collects the survivors</text>`
  // selects rise from below: x weight 4, y weight 2, z weight 1
  const sels = [
    { x: 360, name: 'x' },
    { x: 395, name: 'y' },
    { x: 430, name: 'z' },
  ]
  for (const t of sels) {
    s += `<line x1="${t.x}" y1="272" x2="${t.x}" y2="312" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<text x="${t.x}" y="330" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${t.name}</text>`
  }
  s += `<text x="395" y="352" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>selects spell the row index — weights 4 2 1</text>`
  // output and the right-hand reading aids
  s += `<line x1="480" y1="158" x2="548" y2="158" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="556,158 548,154.5 548,161.5" fill="${accent2}"></polygon>`
  s += `<text x="560" y="162" font-size="13.5" fill="${accent2}" ${halo}>Y = f</text>`
  s += `<text x="508" y="68" font-size="12" fill="${accent2}" ${halo}>the column of f:</text>`
  s += `<text x="508" y="88" font-size="12" fill="${accent2}" ${halo}>1s at rows 0, 1, 3, 6</text>`
  s += `<text x="24" y="302" font-size="12.5" fill="${ink}" ${halo}>data word I = [1,1,0,1,0,0,1,0]</text>`
  s += `<text x="24" y="324" font-size="11.5" fill="${muted}" ${halo}>one bit per line — line i carries f on row i</text>`
  s += `</svg>`
  return s
}

export function dld52ResidualPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 620 352" role="img" aria-label="The residual method on f: a 4-to-1 multiplexer with data lines labelled 1, z, 0 and z-prime, selects x and y, and a residual table beside it showing the two-row z-column of each select pattern and its residual">`
  s += `<text x="310" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the residual method: f on a 4-to-1 mux</text>`
  // four data lines: constants in place, z and its inversion riding the wires
  const dline = [
    { y: 92, label: 'I0 = 1', col: accent2, w: 1.8 },
    { y: 128, label: 'I1 = z', col: accent, w: 1.7 },
    { y: 164, label: 'I2 = 0', col: muted, w: 1.4 },
    { y: 200, label: 'I3 = z′', col: accent, w: 1.7 },
  ]
  for (const d of dline) {
    s += `<text x="82" y="${d.y + 4}" text-anchor="end" font-size="12.5" fill="${d.col}" ${halo}>${d.label}</text>`
    s += `<line x1="88" y1="${d.y}" x2="150" y2="${d.y}" stroke="${d.col}" stroke-width="${d.w}"></line>`
  }
  s += `<rect x="150" y="60" width="160" height="168" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="230" y="136" text-anchor="middle" font-size="13.5" fill="${ink}" ${halo}>4-to-1 mux</text>`
  s += `<text x="230" y="156" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>Y = I(2x+y)</text>`
  s += `<text x="230" y="174" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>AND bank = 2-to-4 decoder</text>`
  // selects rise from below: x weight 2, y weight 1
  s += `<line x1="200" y1="228" x2="200" y2="262" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<line x1="240" y1="228" x2="240" y2="262" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="200" y="280" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>x</text>`
  s += `<text x="240" y="280" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>y</text>`
  s += `<text x="220" y="302" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>selects — weights 2 and 1</text>`
  s += `<line x1="310" y1="144" x2="384" y2="144" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="392,144 384,140.5 384,147.5" fill="${accent2}"></polygon>`
  s += `<text x="398" y="148" font-size="13.5" fill="${accent2}" ${halo}>Y = f</text>`
  // the residual table: select pattern | two-row z-column | residual
  s += `<rect x="450" y="66" width="156" height="150" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<line x1="450" y1="96" x2="606" y2="96" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="500" y1="66" x2="500" y2="216" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="558" y1="66" x2="558" y2="216" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="126" x2="606" y2="126" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="156" x2="606" y2="156" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="186" x2="606" y2="186" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<text x="475" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x y</text>`
  s += `<text x="529" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>z-column</text>`
  s += `<text x="582" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>residual</text>`
  const rows = [
    { pat: 'x′y′', zcol: '(1, 1)', res: '1', rcol: accent2 },
    { pat: 'x′y', zcol: '(0, 1)', res: 'z', rcol: accent },
    { pat: 'xy′', zcol: '(0, 0)', res: '0', rcol: muted },
    { pat: 'xy', zcol: '(1, 0)', res: 'z′', rcol: accent },
  ]
  let ry = 114
  for (const r of rows) {
    s += `<text x="475" y="${ry}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.pat}</text>`
    s += `<text x="529" y="${ry}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.zcol}</text>`
    s += `<text x="582" y="${ry}" text-anchor="middle" font-size="12" fill="${r.rcol}" ${halo}>${r.res}</text>`
    ry += 30
  }
  s += `<text x="528" y="236" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>fix the selects x y</text>`
  s += `<text x="528" y="254" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>read the two z rows</text>`
  s += `<text x="24" y="326" font-size="11" fill="${muted}" ${halo}>constants 1 and 0 sit still — z and z′ ride the lines</text>`
  s += `</svg>`
  return s
}

export const blocks52b: Block[] = [
  { kind: 'heading', text: 'The 8-to-1 mux realizes any function' },
  { kind: 'para', text: "The structural identity at the end of the previous section — a multiplexer is a decoder with the OR gate already wired in — was stated as a remark about insides. But it carries a consequence so useful that this section and the next are built on nothing else. To **realize** a function, in the hardware sense, is to build a circuit whose output equals that function on every row of its truth table. That was the goal chapter 4 served with its six-step procedure, its maps and its hand-minimized gates. The decoder-plus-OR construction of 5.1 could already realize any function. Generate every minterm. Tap the listed ones. Collect them through an OR gate you supplied yourself. The multiplexer ships with the collector installed and the taps brought out to pins. So the question of realizing arbitrary functions collapses into a much smaller one — what do I put on the data lines? And the answer is a single column of bits." },
  { kind: 'para', text: "Take the pinned flagship, $f = \\Sigma m(0,1,3,6)$, a function of three variables $x$, $y$ and $z$. Chapter 2 trained you to read that $\\Sigma$-list as a promise about a truth table. Eight rows, one per minterm $m_0$ through $m_7$, with $f = 1$ exactly on rows 0, 1, 3 and 6. So the function already is a column of eight bits — $1, 1, 0, 1, 0, 0, 1, 0$, read from row 000 down to row 111 — before any hardware is chosen. The recipe is almost embarrassing to state. Wire that column onto the data lines of an 8-to-1 mux, one bit per line, and attach $x$, $y$, $z$ to the selects. No maps. No minimization. No gate design. The truth table itself is the wiring list. The table below writes the column next to the line each bit lands on." },
  { kind: 'table', caption: 'The truth-table column of $f = \\Sigma m(0,1,3,6)$ as a wiring document: row $i$ wires its $f$-bit onto data line $I_i$ of the 8-to-1 mux.', head: ['Row $i$', '$x$', '$y$', '$z$', 'Data line', '$f$'], rows: [
    ['0', '0', '0', '0', '$I_0$', '1'],
    ['1', '0', '0', '1', '$I_1$', '1'],
    ['2', '0', '1', '0', '$I_2$', '0'],
    ['3', '0', '1', '1', '$I_3$', '1'],
    ['4', '1', '0', '0', '$I_4$', '0'],
    ['5', '1', '0', '1', '$I_5$', '0'],
    ['6', '1', '1', '0', '$I_6$', '1'],
    ['7', '1', '1', '1', '$I_7$', '0'],
  ] },
  { kind: 'para', text: "Read that table as a wiring document, and notice how much of it is naming rather than computing. Row $i$, data line $I_i$ and minterm $m_i$ are three names for one index — the row on which the select variables spell $i$ in binary. The select attachment is pure place value, the reading rule of chapter 1. $x$ takes weight 4, $y$ takes weight 2, $z$ takes weight 1. So the selects spell the row number of whatever input combination stands on the pins: inputs 011 spell $4(0) + 2(1) + 1(1) = 3$, and inputs 110 spell 6. The ordered list of bits on the data lines is the **data word** — here $[1,1,0,1,0,0,1,0]$. And the whole table reduces to one sentence: the data word equals the truth-table column. Wire the word, and the mux has no remaining freedom about its behaviour." },
  { kind: 'example', title: 'Illustration 1. The 8-to-1 realization of f, walked minterm by minterm', steps: [
    "Take $f = \\Sigma m(0,1,3,6)$ and write its column before touching any hardware. $m_0$ owns row 000, $m_1$ owns 001, $m_3$ owns 011 and $m_6$ owns 110. So from row 000 down to row 111 the column reads $1, 1, 0, 1, 0, 0, 1, 0$ — one bit per minterm, in index order.",
    "So the data word assigns one bit per line: $I_0 = 1$, $I_1 = 1$, $I_3 = 1$ and $I_6 = 1$ because minterms 0, 1, 3 and 6 are on the list. And $I_2 = I_4 = I_5 = I_7 = 0$, because theirs are off it — the word IS the list, position by position.",
    "Now attach the variables to the selects by weight — $x$ on the weight-4 select, $y$ on weight 2, $z$ on weight 1 — so the selects always spell the truth-table row number. The select law $Y = I_{2s_1 + s_0}$ of the 4-to-1 grows to three selects as $Y = I_{4x + 2y + z}$.",
    "Check one 1-row and one 0-row. Inputs 011 spell $4(0) + 2(1) + 1(1) = 3$, so the mux outputs $I_3 = 1$ — and indeed 011 is $m_3$, on the list. Inputs 010 spell 2, so the mux outputs $I_2 = 0$ — and indeed $m_2$ is off it.",
    "Hence on all eight rows the output equals the column. The engine verified the wired mux against $f$ row by row and found no disagreement — and none was possible. The mux does not compute $f$. It wears the truth table of $f$ as a wiring list.",
  ], answer: "Data word $[1,1,0,1,0,0,1,0]$ on an 8-to-1 mux with selects $(x, y, z)$: $Y = f$ on all 8 rows — engine-verified." },
  { kind: 'figure', caption: "The 8-to-1 realization of $f = \\Sigma m(0,1,3,6)$: each data line $I_i$ is labelled with its minterm guard $m_i$ and carries that row's bit — the pinned data word $[1,1,0,1,0,0,1,0]$, with the 1-carrying lines highlighted. The selects $x$, $y$, $z$ spell the row index with weights 4, 2, 1, and the output $Y$ equals $f$ on every row.", svg: dld52DataWordStripSvg() },
  { kind: 'para', text: "Why does the wiring work? Not because anyone simplified anything, but because the structure already agrees with the algebra. Inside the 8-to-1 mux, the AND bank restricted to the selects is a 3-to-8 decoder — the very part 5.1 verified, one-hot on every row, with $D_i = m_i$ on all 8 rows. On row $i$ the decoder lights $m_i$ and nothing else. The guarded AND passes $I_i \\cdot m_i$, and the OR emits $I_i$. Collected over all rows, the mux computes $Y = \\Sigma\\, I_i\\, m_i(x, y, z)$, the decoder-with-collector sum, with the data word choosing the membership. With the column wired, the only products that can survive are $m_0$, $m_1$, $m_3$ and $m_6$. So $Y = \\Sigma m(0,1,3,6) = f$, literally, on every row. The data word IS the minterm list, and the design direction has now reversed. Chapter 2 turned a function into a $\\Sigma$-list. This section turns the $\\Sigma$-list into a data word. And the hardware turns the data word back into the function." },
  { kind: 'callout', tone: 'theorem', title: 'The realization law', text: "Any Boolean function of $n$ variables is realized by a single $2^n$-to-1 multiplexer: attach the variables to the selects by weight, and wire the truth-table column onto the data lines, one bit per line — $I_i = f$ on row $i$. The mux reproduces the function exactly, on every row, with no simplification and no gates to design, because its internal decoder regenerates every minterm and the data word admits exactly the listed ones into the OR. In five-year-old words: the mux is a vending machine with $2^n$ buttons, and each button holds one answer bit. Press the button for your input row, and the stored answer pops out — wired once, right on every row." },
  { kind: 'para', text: "Before the celebration, the bill. The realization law is universal, and universality is priced by the variable. Three variables need eight data lines. Four need sixteen. Five need thirty-two. Every added variable doubles the device — the same $2^n$ growth that made full truth tables hopeless as hand-design tools in chapter 3. This is the catalogue price of skipping simplification. The map method attacked a function like $f = \\Sigma m(0,1,3,6)$ by hunting adjacent minterms and merging them into wider groups. A pair of rows that differ only in $z$ can drop that variable from their shared term. A hand-minimized network of a few gates would realize $f$ with a fraction of the literal count. The mux method declines that search and pays in silicon instead. Design time falls to nearly zero; hardware cost grows exponentially in $n$. Which trade is wiser depends on how many functions, how many variables and how many revisions are coming — a question 5.4 will answer by making the data word permanent." },
  { kind: 'para', text: "There is one more way to read the wired mux, and 5.4 will grow it into a component of its own. Hold the data word still and watch the device from outside. It receives an address on the selects and returns one stored bit — the bit the column holds at that address. That is a lookup: address in, word out, contents fixed at wiring time. A read-only memory is this idea with the stored column widened to many output bits and made permanent. When 5.4 arrives, refuse to be surprised: the ROM is the 8-to-1 trick industrialised — the decoder-with-collector skeleton with the data word stored rather than wired. For now the word is soft: constants on pins, changeable by rewiring. The next section shows that the word can also be shrunk. The residual method keeps the universality and hands one variable back." },
  { kind: 'heading', text: 'The residual method: one variable fewer on the pins' },
  { kind: 'para', text: "The 8-to-1 realization is honest, general and extravagant: eight data lines to say what a map might say in a few grouped terms. The compression comes from an old observation of Claude Shannon: a function of several variables can be taken apart by fixing some of them. Fix the select variables, and what remains is a smaller function of the variables left over. Call that remainder the **residual**. The **residual method** demotes one variable, $z$, from the selects to the data lines. The $n$ selects carry the other $n$ variables, and each data line carries not a constant but the residual of $z$, read off the two rows that the select pattern owns. A function of one variable has a truth table two rows tall, and exactly four such functions exist — the constants $0$ and $1$, the identity $z$, and the inversion $z'$. Those four symbols are the entire alphabet of the data lines. Nothing else is ever needed. In five-year-old words: the selects settle most rows all by themselves. When they cannot, the leftover variable gets a tiny job on its data line — say no, say yes, repeat me, or repeat me backwards." },
  { kind: 'para', text: "Run the method on the flagship — the same $f = \\Sigma m(0,1,3,6)$, now on a 4-to-1 mux with selects $(x, y)$. Each select pattern names a vertical pair of truth-table rows. Pattern $xy$ owns the row with $z = 0$ at its head and the row with $z = 1$ under it. Fix a pattern. Read its two-row $z$-column. Name what you read with one of the four residual symbols — that symbol is the entry on the matching data line. The derivation walks all four patterns in order. The engine then verified the wired mux on all 8 rows, and it agrees with $f$ everywhere. Can you guess the four entries before you read them?" },
  { kind: 'derivation', title: 'The residual table of f, read row by row', statement: "Realize $f = \\Sigma m(0,1,3,6)$ on a 4-to-1 mux with selects $(x, y)$, letting $z$ ride the data lines. Each select pattern owns two truth-table rows — the $z = 0$ row and the $z = 1$ row. Each data line must carry that two-row column, read as a function of $z$.", steps: [
    { label: 'Pattern 00 — both rows on the list', formula: "f(0,0,0) = 1, \\; f(0,0,1) = 1 \\;\\Rightarrow\\; (1,1) \\to I_0 = 1", explanation: "Rows 000 and 001 are the minterms $m_0$ and $m_1$, both on the list. So $f$ is 1 whichever value $z$ takes: the column $(1, 1)$ is the constant 1, and $I_0$ receives 1." },
    { label: 'Pattern 01 — z decides', formula: "f(0,1,0) = 0, \\; f(0,1,1) = 1 \\;\\Rightarrow\\; (0,1) \\to I_1 = z", explanation: "Rows 010 and 011 are $m_2$ (off the list) and $m_3$ (on it). So $f$ follows $z$ exactly: the column $(0, 1)$ is $z$ itself, and $I_1$ receives $z$." },
    { label: 'Pattern 10 — both rows off the list', formula: "f(1,0,0) = 0, \\; f(1,0,1) = 0 \\;\\Rightarrow\\; (0,0) \\to I_2 = 0", explanation: "Rows 100 and 101 are $m_4$ and $m_5$, both off the list. The column $(0, 0)$ is the constant 0, and $I_2$ receives 0." },
    { label: 'Pattern 11 — z decides, inverted', formula: "f(1,1,0) = 1, \\; f(1,1,1) = 0 \\;\\Rightarrow\\; (1,0) \\to I_3 = z'", explanation: "Rows 110 and 111 are $m_6$ (on the list) and $m_7$ (off it). So $f$ runs opposite to $z$: the column $(1, 0)$ is $z'$, and $I_3$ receives $z'$." },
  ], result: "The data lines read $[1,\\; z,\\; 0,\\; z']$ — the pinned residual word, engine-verified on all 8 rows: with selects $(x, y)$, the 4-to-1 mux outputs $f$ on every row of the table." },
  { kind: 'equation', latex: "f(x,y,z) = x'y' \\cdot 1 \\;+\\; x'y \\cdot z \\;+\\; xy' \\cdot 0 \\;+\\; xy \\cdot z'", note: "The Shannon expansion of $f$ over the select variables: each minterm of $(x, y)$ times its residual. The $xy'$ term is dead — its residual is $0$ — and is printed only to show the whole wiring. The four residuals are exactly the pinned word $[1, z, 0, z']$." },
  { kind: 'para', text: "Read the residual word $[1, z, 0, z']$ the way you would read a verdict. Where it says $1$ — pattern 00 — the function is already decided. Both rows are on the list, so $f$ is 1 no matter what $z$ does. Where it says $0$ — pattern 10 — both rows are off it, equally decided. Where it says $z$ or $z'$ — patterns 01 and 11 — the selects cannot settle the matter. The last variable speaks through its data line: $f$ waits for $z$, or runs against it. Notice, too, what the word quietly did to chapter 3. The column $(1, 1)$ is a two-cell group that eliminates $z$. The column $(0, 0)$ eliminates it just as thoroughly. Only the mixed columns refuse to group. The residual method is the adjacency trick of the maps, mechanised — one variable eliminated by wiring instead of by inspection." },
  { kind: 'figure', caption: "The residual method on the same $f$: a 4-to-1 mux carrying $1$, $z$, $0$, $z'$ on its data lines with selects $(x, y)$ — the pinned residual word. Beside it, the residual table reads each select pattern's two-row $z$-column and shrinks it to one residual, colour-matched to the data line that carries it.", svg: dld52ResidualPanelSvg() },
  { kind: 'terms', items: [
    { term: 'residual', def: "What remains of a function after its select variables are fixed: with one leftover variable $z$, the residual is one of the four one-variable functions $0$, $1$, $z$ or $z'$. In five-year-old words: fix the big choices, and a tiny job is left over for the last variable." },
    { term: 'residual method', def: "Realizing an $(n+1)$-variable function on a $2^n$-to-1 mux: the $n$ selects carry $n$ variables, and the data lines carry residuals of the one variable left over. In five-year-old words: let the address do most of the deciding, and give the last say to the wires." },
    { term: 'Shannon expansion', def: "The decomposition of a function by fixing variables: $f$ is the sum, over the select patterns, of each pattern's minterm times its residual — the algebra behind the residual method." },
  ] },
  { kind: 'para', text: "The method deserves a second witness — partly for confidence, mostly because the answer it gives is a pleasure to read. Take $g = \\Sigma m(1,3,5,6)$. It has the same three variables $x$, $y$, $z$, a different list of four minterms, and the same arrangement that worked for $f$ — selects $(x, y)$, with $z$ riding the data lines. Four select patterns own four two-row columns. Read each one as a residual, and the data word writes itself. The illustration does the whole pass. Can you predict the word before you read it?" },
  { kind: 'example', title: 'Illustration 2. The second witness g, read in one pass', steps: [
    "Take the second witness, $g = \\Sigma m(1,3,5,6)$ — the same three variables with a different list — and keep the selects at $(x, y)$ so that $z$ rides the data lines again.",
    "So fix $xy = 00$: rows 000 and 001 remain. $g$ is 0 on the first ($m_0$ off the list) and 1 on the second ($m_1$ on it). The two-row $z$-column reads $(0, 1)$ — that is $z$ — and $I_0$ receives $z$.",
    "Now lift the selects through 01 and 10. Rows 010/011 give $(0, 1)$ again — $m_2$ off the list, $m_3$ on it — so $I_1 = z$. Rows 100/101 give $(0, 1)$ once more — $m_4$ off, $m_5$ on — so $I_2 = z$.",
    "Check the last pattern: rows 110/111 give $(1, 0)$ — $m_6$ on the list, $m_7$ off it. The column runs opposite to $z$, which is $z'$, so $I_3 = z'$.",
    "Hence the data lines read $[z, z, z, z']$ — three entries of $z$ and one of $z'$ — engine-verified on all 8 rows. The word is legible at a glance: $g$ tracks $z$ on three select quarters and flips it on the fourth, which is exactly $g = z \\oplus xy$.",
  ], answer: "Second witness: $g = \\Sigma m(1,3,5,6)$ needs only a 4-to-1 mux with data lines $[z, z, z, z']$ — the pinned residual word, engine-verified on all 8 rows." },
  { kind: 'para', text: "The word $[z, z, z, z']$ deserves a slow look, because it tells more than the minterm list it came from. Three of the four data lines carry the same residual: $g$ tracks $z$ on three of the four select quarters. The fourth carries $z'$: on the pattern $xy = 11$, the function flips. Multiply the four guarded products back together and the entire function compresses to $g = z \\oplus xy$ — an exclusive-OR the $\\Sigma$-list never advertised. That is the quiet bonus of the residual method. It skips minimization, yet the word often exposes structure anyway, because repeated residuals are adjacency made visible. A map would find the same story in grouped cells. The residual word finds it in repeated symbols, which is faster to read and far faster to wire." },
  { kind: 'heading', text: 'The size law: n + 1 variables on n selects' },
  { kind: 'para', text: "Now count what the trick saved. Three variables cost $2^3 = 8$ data lines the constants way and only $2^2 = 4$ the residual way: one variable demoted, one doubling refunded. Why exactly one doubling? Because the data entries are functions of a single leftover variable, and only four such functions exist. Could two variables ride the lines? They could — the residuals would become functions of two variables, sixteen kinds, and the data lines would need small muxes of their own to generate them. But every further level trades width for depth, and one level is where the exam lives." },
  { kind: 'callout', tone: 'theorem', title: 'The size law', text: "An $(n+1)$-variable function needs only a $2^n$-to-1 mux: put $n$ variables on the selects, and let the last variable ride the data lines as residuals drawn from $\\{0, 1, z, z'\\}$. The constants method would demand $2^{n+1}$ data lines. The residual method answers with $2^n$ — one doubling handed back, and the exam's favourite compression. In five-year-old words: one leftover variable can hold only four kinds of small answer — no, yes, same, or opposite. So it can always move off the address panel and onto the wires, and half the machine goes home." },
  { kind: 'table', caption: 'Three variables, two realizations: the residual method buys back exactly one doubling.', head: ['Method', 'Mux', 'Data lines', 'What rides the lines'], rows: [
    ['constants — the column itself', '8-to-1', '$2^3 = 8$', 'the bits of the column, each $0$ or $1$'],
    ["residuals — $z$ demoted to the data lines", '4-to-1', '$2^2 = 4$', "one of $0$, $1$, $z$, $z'$"],
  ] },
  { kind: 'para', text: "Set the methods side by side and the honesty cuts both ways. The constants method is thoughtless and perfect: no minimization, full column, universal — and exponential. The residual method is one observation deep — fix the selects, read the column — and it halves the part. What neither does is the deeper work of chapter 3. The map method hunted groups across all variables at once, don't-cares included, and could sometimes shrink a function below anything a single-level mux wiring shows. The mux methods answer a different question — how do I realize this function from catalogue parts, fast, with no simplification? The answer is a wiring list, not a proof of smallness. When the function is fixed forever, 5.4 stores the wiring list as a ROM. When the machine must judge data instead of steering it, 5.3's comparators take over. And when digits must add in tens, its decimal adders do." },
  { kind: 'para', text: "Pause on how far the little data selector has travelled in two sections. It entered as a switch — many sources, one channel, selects spelling an address. The decoder-with-collector identity promoted it to a minterm machine. The data word made it a universal function realizer. The residual method made it a compressor, answering $n + 1$ variables from $n$ select pins. Four readings, one AND-OR skeleton. One move remains inside this lesson — packaging. The catalogue is about to ask how a bank of small muxes can share one select and one enable inside a single part. After that, the chapter turns from steering data to judging it, and from the data word to the memory that stores it." },
]

// ==================== seat 52 — part-dld52-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.2 — part C (arc sections 5-7 + quiz + exercises): the quad 2-to-1
// word selector under its common E/S law, the GATE-lens residual drill with
// its worked exam item, the close that forwards to 5.3 — then the quiz
// (key V-DLD52 = [4, 1, 0, 2, 3]) and the six exercises. CS RUN 26
// whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52QuadEsSvg() and
// dld52PatternGPanelSvg(); it CALLS dld52ResidualPanelSvg() and
// dld52DataWordStripSvg() (part-b builders; dld52Mux41Svg() is part a's) —
// all resolve in the same module after the orchestrator assembles the seat.
// ---------------------------------------------------------------------------


export function dld52QuadEsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 360" role="img" aria-label="The 74157-class quad 2-to-1 multiplexer: four 2-to-1 cells each reading an A input and a B input, all sharing one common select S and one common enable E; the truth strip shows E equal 1 silencing all four outputs on both S rows, E equal 0 with S equal 0 passing word A, and E equal 0 with S equal 1 passing word B.">`
  s += `<text x="320" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The quad 2-to-1 — one package, four selectors</text>`
  // four 2-to-1 cells, one package: data in from the left, Y out right, control from below
  for (let i = 0; i < 4; i++) {
    const x = 96 + i * 132
    s += `<rect x="${x}" y="56" width="84" height="56" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.3"></rect>`
    s += `<text x="${x + 42}" y="88" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>2-to-1</text>`
    s += `<line x1="${x - 24}" y1="70" x2="${x}" y2="70" stroke="${accent}" stroke-width="1.6"></line>`
    s += `<text x="${x - 28}" y="74" text-anchor="end" font-size="12" fill="${accent}" ${halo}>A${i + 1}</text>`
    s += `<line x1="${x - 24}" y1="98" x2="${x}" y2="98" stroke="${accent2}" stroke-width="1.6"></line>`
    s += `<text x="${x - 28}" y="102" text-anchor="end" font-size="12" fill="${accent2}" ${halo}>B${i + 1}</text>`
    s += `<line x1="${x + 84}" y1="84" x2="${x + 106}" y2="84" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<text x="${x + 110}" y="88" font-size="12" fill="${ink}" ${halo}>Y${i + 1}</text>`
    s += `<line x1="${x + 28}" y1="112" x2="${x + 28}" y2="170" stroke="${ink}" stroke-width="1.3"></line>`
    s += `<circle cx="${x + 28}" cy="170" r="2.5" fill="${ink}"></circle>`
    s += `<line x1="${x + 56}" y1="112" x2="${x + 56}" y2="194" stroke="${warn}" stroke-width="1.3"></line>`
    s += `<circle cx="${x + 56}" cy="194" r="2.5" fill="${warn}"></circle>`
  }
  // the two common rails: one select, one enable
  s += `<line x1="60" y1="170" x2="576" y2="170" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="46" y="174" font-size="12" fill="${ink}" ${halo}>S</text>`
  s += `<line x1="60" y1="194" x2="576" y2="194" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<text x="46" y="198" font-size="12" fill="${warn}" ${halo}>E</text>`
  // the E/S truth strip: four operating rows, three behaviours
  const rows = [
    { e: '1', s: '0', y: '0 0 0 0', r: 'silenced — S ignored', col: muted },
    { e: '1', s: '1', y: '0 0 0 0', r: 'silenced — S ignored', col: muted },
    { e: '0', s: '0', y: 'A1 A2 A3 A4', r: 'all four follow word A', col: accent },
    { e: '0', s: '1', y: 'B1 B2 B3 B4', r: 'all four follow word B', col: accent2 },
  ]
  for (let i = 0; i < 4; i++) {
    s += `<rect x="100" y="${244 + i * 26}" width="440" height="26" fill="${rows[i].col}" fill-opacity="0.08"></rect>`
  }
  s += `<rect x="100" y="228" width="440" height="120" fill="none" stroke="${muted}" stroke-width="1.3"></rect>`
  s += `<line x1="100" y1="244" x2="540" y2="244" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="140" y1="228" x2="140" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="180" y1="228" x2="180" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="380" y1="228" x2="380" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<text x="120" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>E</text>`
  s += `<text x="160" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>S</text>`
  s += `<text x="280" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>Y1 Y2 Y3 Y4</text>`
  s += `<text x="460" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>behaviour</text>`
  for (let i = 0; i < 4; i++) {
    const rw = rows[i]
    const yTxt = 260 + i * 26
    const eCol = rw.e === '1' ? warn : ink
    s += `<text x="120" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${eCol}" ${halo}>${rw.e}</text>`
    s += `<text x="160" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${rw.s}</text>`
    s += `<text x="280" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${rw.col}" ${halo}>${rw.y}</text>`
    s += `<text x="460" y="${yTxt}" text-anchor="middle" font-size="12" fill="${rw.col}" ${halo}>${rw.r}</text>`
  }
  s += `</svg>`
  return s
}


export function dld52PatternGPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 620 336" role="img" aria-label="The pattern panel for g equals Sigma m of 1, 3, 5, 6: the eight-row truth table grouped into four select pairs. Three pairs read zero then one, so their data lines are z; the xy equal 11 pair reads one then zero, so its data line is z prime. The data word is z, z, z, z prime.">`
  s += `<text x="310" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The pattern panel for g = Σm(1, 3, 5, 6)</text>`
  s += `<text x="310" y="40" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>selects (x, y), residual z — the column grouped into four pairs</text>`
  // left: the eight-row column of g
  const rows = [
    { x: '0', y: '0', z: '0', g: '0' },
    { x: '0', y: '0', z: '1', g: '1' },
    { x: '0', y: '1', z: '0', g: '0' },
    { x: '0', y: '1', z: '1', g: '1' },
    { x: '1', y: '0', z: '0', g: '0' },
    { x: '1', y: '0', z: '1', g: '1' },
    { x: '1', y: '1', z: '0', g: '1' },
    { x: '1', y: '1', z: '1', g: '0' },
  ]
  s += `<text x="56" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>x</text>`
  s += `<text x="86" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>y</text>`
  s += `<text x="116" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>z</text>`
  s += `<text x="156" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>g</text>`
  for (let i = 0; i < 8; i++) {
    const r = rows[i]
    const hot = r.g === '1'
    s += `<rect x="36" y="${64 + i * 22}" width="140" height="22" fill="${hot ? accent2 : muted}" fill-opacity="${hot ? 0.12 : 0.06}"></rect>`
    const yTxt = 79 + i * 22
    s += `<text x="56" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.x}</text>`
    s += `<text x="86" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.y}</text>`
    s += `<text x="116" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.z}</text>`
    s += `<text x="156" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${hot ? accent2 : muted}" ${halo}>${r.g}</text>`
  }
  s += `<rect x="36" y="64" width="140" height="176" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<line x1="136" y1="64" x2="136" y2="240" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="36" y1="108" x2="176" y2="108" stroke="${muted}" stroke-width="1.1"></line>`
  s += `<line x1="36" y1="152" x2="176" y2="152" stroke="${muted}" stroke-width="1.1"></line>`
  s += `<line x1="36" y1="196" x2="176" y2="196" stroke="${muted}" stroke-width="1.1"></line>`
  // right: one cell per select pair, bracketed off its two table rows
  const cells = [
    { sel: 'selects 00 — g runs (0, 1) as z runs (0, 1)', d: 'data line I0 = z', col: accent },
    { sel: 'selects 01 — g runs (0, 1) as z runs (0, 1)', d: 'data line I1 = z', col: accent },
    { sel: 'selects 10 — g runs (0, 1) as z runs (0, 1)', d: 'data line I2 = z', col: accent },
    { sel: 'selects 11 — g runs (1, 0) as z runs (0, 1)', d: 'data line I3 = z′', col: accent2 },
  ]
  for (let p = 0; p < 4; p++) {
    const c = cells[p]
    const yc = 86 + p * 44
    s += `<line x1="182" y1="${67 + p * 44}" x2="182" y2="${105 + p * 44}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<line x1="186" y1="${yc}" x2="232" y2="${yc}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<polygon points="238,${yc} 230,${yc - 4} 230,${yc + 4}" fill="${muted}"></polygon>`
    s += `<rect x="240" y="${65 + p * 44}" width="300" height="42" rx="6" fill="${c.col}" fill-opacity="${p === 3 ? 0.1 : 0.08}" stroke="${c.col}" stroke-width="${p === 3 ? 1.4 : 1.3}"></rect>`
    s += `<text x="390" y="${82 + p * 44}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${c.sel}</text>`
    s += `<text x="390" y="${100 + p * 44}" text-anchor="middle" font-size="12.5" fill="${c.col}" ${halo}>${c.d}</text>`
  }
  // bottom: the data word the four pair-readings produce
  const vals = ['z', 'z', 'z', 'z′']
  for (let p = 0; p < 4; p++) {
    const bx = 260 + p * 62
    const col = p === 3 ? accent2 : accent
    s += `<rect x="${bx}" y="254" width="44" height="34" rx="6" fill="${col}" fill-opacity="${p === 3 ? 0.1 : 0.08}" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="${bx + 22}" y="276" text-anchor="middle" font-size="13" fill="${col}" ${halo}>${vals[p]}</text>`
    s += `<text x="${bx + 22}" y="304" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>I${p}</text>`
  }
  s += `<text x="246" y="276" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>data word</text>`
  s += `<text x="375" y="324" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>the regularity: g follows z, inverting only on the xy = 11 block</text>`
  s += `</svg>`
  return s
}


export const blocks52c: Block[] = [
  { kind: 'heading', text: 'The quad 2-to-1: one package, four selectors' },
  { kind: 'para', text: 'Every multiplexer met so far steers one bit at a time: a single output $Y$, a single selected line, one value delivered per decision. Real machines almost never want that. Real machines steer WORDS. A bus is a bundle of lines. A register holds a whole word. A datapath moves operands in aligned slices, every bit of a value travelling together. The catalogue answers with the most numerous shape in the family: the **quadruple 2-to-1 multiplexer** — the 74157-class part — which packs four independent 2-to-1 multiplexers into one package. Mux number $i$ has two data inputs $A_i$ and $B_i$ and one output $Y_i$. The four data paths never touch one another. What the four DO share is the decision. One common select line $S$ runs to all four muxes, and one common enable line $E$ runs to all four. Think of four lamps wired to one master switch: flip the master, and all four obey together.' },
  { kind: 'para', text: 'The part’s whole behaviour compresses into one law over the two control lines, pinned and engine-verified on all four $(E, S)$ rows. Set $E = 1$ and every output in the package is driven low. All four $Y_i$ read 0, whatever $S$ says and whatever rides on the eight data lines. Drop to $E = 0$ and the package speaks, with the common select taking over. $S = 0$ connects each mux to its $A$ line, so all four outputs follow word A together. $S = 1$ connects each to its $B$ line, so all four follow word B together. Written as algebra, one output reads $Y_i = E\'\\,(S\' A_i + S B_i)$ — and the shape should look familiar. In 5.1 the enable multiplied every decoder minterm, $Y_i = E \\cdot m_i$. Here the same AND discipline has moved inside the data path, gating the little $S\' A_i + S B_i$ collector itself. Note the polarity honestly, because it bites. In 5.1’s wiring the enable spoke when high. Here, as this part is wired, $E = 1$ is the silence — an active-high disable — and the package passes data at $E = 0$.' },
  { kind: 'figure', caption: 'The 74157-class quad 2-to-1: four 2-to-1 cells in one package, every cell reading its $A_i$ and $B_i$ lines, all four steered by the common select $S$ (blue-black rail) and silenced by the common enable $E$ (amber rail). The truth strip is the pinned E/S law, engine-verified on all four $(E, S)$ rows: $E = 1$ drives all four outputs low on both $S$ rows; $E = 0$ with $S = 0$ passes word A; $E = 0$ with $S = 1$ passes word B.', svg: dld52QuadEsSvg() },
  { kind: 'para', text: 'Now read the part the honest way, because the pinout is trying to tell you something. Yes: it is four 2-to-1 multiplexers. But four muxes steered by one common binary decision select one PAIR of 4-bit words. Stack $A_1 A_2 A_3 A_4$ as word A and $B_1 B_2 B_3 B_4$ as word B. The package delivers word A whole or word B whole — one bit of the pair per mux, all four bits switched by the same $S$ in the same instant, with no way to tear a word down the middle. That is **word-wide selection**, and it is the natural width of steering in real machines. Most routing decisions inside a datapath are binary — this source or that one, the old value or the new one — and they arrive a whole word at a time. It is also why the humble quad 2-to-1 outnumbers every grander member of the family in a catalogue. Binary decisions come in word-sized handfuls, and this part makes exactly one binary decision, word-wide, in one package.' },
  { kind: 'para', text: 'The enable line, meanwhile, is doing quiet structural work: it is the expansion seam. It plays exactly the role the enable played in 5.1’s decoder trees, where two enabled 2-to-4 decoders composed into one 3-to-8, each sub-decoder speaking only on its half of the address. Compose multiplexers the same way. Take two quad 2-to-1 packages. Feed words $W_0$ and $W_1$ to the first package’s A and B banks, and words $W_2$ and $W_3$ to the second’s. Let the common $S$ of both packages read the low select bit $s_0$. Now drive the enables from the high bit. The first package’s $E = s_1$ — it is silenced exactly when $s_1 = 1$ — and the second’s $E = s_1\'$. Bit-wise OR the two packages’ outputs, four 2-input OR gates, and the composite is a 4-bit 4-to-1 word selector with selects $(s_1, s_0)$. When $s_1 = 0$ the second package drives zeros and the collector passes the first package’s word — $W_0$ or $W_1$ by $s_0$. When $s_1 = 1$ the roles swap and $W_2$ or $W_3$ passes. Two packages plus four gates — and the enables did all the joining.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — why silence must be an active low', text: 'The composition above works only because a silenced quad DRIVES zeros. An OR gate treats 0 as its identity — $0 + x = x$ — so the speaking package’s word passes the collector untouched while the silenced one contributes nothing: the wired-OR seam of 5.1 all over again. Had the disabled outputs driven 1s, every composition would need inverted collectors. Had they merely disconnected, the AND-OR skeleton could not reassemble the word at all, because combinational logic has no state called disconnected — a disabled path is DRIVEN to 0, exactly as the 4-to-1 anatomy showed for unselected data lines. The enable’s low-when-silenced behaviour is not a convention; it is what lets small multiplexers compose into large ones. In five-year-old words: a hushed friend must still answer “zero” when asked. Hush that says nothing breaks the game; hush that says zero keeps it fair.' },
  { kind: 'terms', items: [
    { term: 'quad (quadruple) 2-to-1 multiplexer', def: 'One package holding four independent 2-to-1 multiplexers under one common select and one common enable — the 74157-class part; mux $i$ reads $A_i$ and $B_i$ and drives $Y_i$, and the four data paths never touch. In five-year-old words: four little switches in one box, all obeying the same big switch and the same on-off button.' },
    { term: 'word-wide selection', def: 'Steering a whole multi-bit word between two source words by making the same select decision at every bit position at once — one bit of the word pair per mux, all bits switched together, no tearing. In five-year-old words: the whole team moves together, and nobody is left behind.' },
    { term: 'active-high disable (as wired here)', def: 'This part’s silence convention: $E = 1$ drives all four outputs low regardless of $S$ and the data; the package passes data when $E = 0$. The AND discipline matches 5.1’s enable — the polarity is this part’s wiring. In five-year-old words: here the stop button works backwards — press it (1) and everyone hushes.' },
    { term: 'expansion seam', def: 'The enable’s second job: silencing all but one contributor so several small muxes OR-compose into a bigger one — the role the enable played in 5.1’s decoder trees. In five-year-old words: one friend talks at a time; the button hushes the rest, so the words add up cleanly.' },
  ] },
  { kind: 'heading', text: 'The GATE lens: the residual method as a speed drill' },
  { kind: 'para', text: 'The exam’s Digital Logic paper has a closed-form favourite here. Hand over a $\\Sigma m$-list of $n{+}1$ variables and ask for the multiplexer realization, against the clock. The slow road always works — write the full truth table, copy the column onto an 8-to-1’s data lines — but it burns minutes you do not have. The residual method from the previous section is the fast road, and it deserves drill status. $n$ selects, one residual variable, four possible pair-readings, and the data word falls out in one sweep of the list. Both pinned witnesses show the shape. On selects $(x, y)$, $f = \\Sigma m(0, 1, 3, 6)$ collapses to $[1, z, 0, z\']$, and $g = \\Sigma m(1, 3, 5, 6)$ collapses to $[z, z, z, z\']$ — the second so regular it looks like a trick. The exercise set builds its pattern panel to show why it is no trick at all. Here, work one fresh item at exam pace.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — four pair-readings, one sweep, no maps', text: 'The drill, whole: sweep $z$ across $(0, 1)$ inside each select block and read the pair of column values. $(0, 0)$ is a dead block — write 0. $(1, 1)$ is alive — write 1. $(0, 1)$ follows the residual — write $z$. $(1, 0)$ inverts it — write $z\'$. The traps are as standard as the drill. Reading the pair in the wrong $z$-order (every $z\'$ turns into a $z$), promoting the wrong variables to selects (the list’s HIGH bits spell the select patterns; its low bit is the residual). And forgetting the size law costs double — an $(n{+}1)$-variable function needs only a $2^n$-to-1 mux, so three variables mean four data lines, not eight. Practise until the sweep is reflex: list in, word out.' },
  { kind: 'example', title: 'Illustration 3. The exam-speed residual: $h = \\Sigma m(2, 4, 5, 7)$ of $(x, y, z)$ on selects $(x, y)$', steps: [
    'Take the list $\\{2, 4, 5, 7\\}$ and mark the column: $h = 1$ on inputs $010, 100, 101$ and $111$, and $h = 0$ on $000, 001, 011$ and $110$.',
    'So, sweep block 00 (indices 0, 1): the column reads $(0, 0)$ — a dead block, so $I_0 = 0$.',
    'Now block 01 (indices 2, 3): the column reads $(1, 0)$ — the exact reverse of $z$, so $I_1 = z\'$; and block 10 (indices 4, 5): the column reads $(1, 1)$ — alive at both, so $I_2 = 1$.',
    'Now block 11 (indices 6, 7): the column reads $(0, 1)$ — following $z$, so $I_3 = z$.',
    'Check the word $[0, z\', 1, z]$ against the list on all eight rows: $I_0 = 0$ kills 000 and 001; $z\'$ fires 010 and silences 011; the constant 1 fires 100 and 101; $z$ fires 111 and silences 110 — ones exactly at $2, 4, 5, 7$.',
    'Hence $h$ rides a 4-to-1 with data word $[0, z\', 1, z]$ — four pair-readings and one verification sweep, the whole exam item done in about a minute of honest work.',
  ] },
  { kind: 'para', text: 'Notice what the drill rewards: not algebra — disciplined reading. The minterm indices already carry the block structure. The high two bits of each index ARE the select pattern, and the low bit is the residual. So the sweep never opens a truth table; it reads the list. The word it produces is self-auditing too. Run the word back against the list, as the Check step just did, and any reversed pair or misassigned block surfaces at once. That is the same minterm machinery chapter 2 built and chapter 3’s maps exploited; the residual method simply refuses to draw the map. And when 5.4 stores whole truth tables in silicon, the data word computed here becomes the stored word — selection turned lookup, made permanent. One habit is worth forming now: read the SHAPE of the word you produced. Constants only, and the selects alone decide the function. A word full of $z$’s, and the function follows the residual nearly everywhere. The synthesis exercise below drills exactly that reading.' },
  { kind: 'heading', text: 'Closing: from selecting data to judging it' },
  { kind: 'para', text: 'This lesson followed one device from dial to law. The multiplexer began as a switch — many sources, one channel — and ended as algebra: $Y = I_{2s_1 + s_0}$, a decoder with the OR gate already wired in. Its AND bank announces an address while its collector conducts the chosen payload. We wired a whole truth-table column onto data lines. We squeezed eight rows into four with the residual trick. And we steered entire words with the quad 2-to-1 and its common select and enable. Every one of those moves was selection: the machine moves data but never evaluates it — asks WHERE, never HOW MUCH. The next lesson turns the question around: from selecting data to JUDGING it. The magnitude comparator asks which of two words is worth more and answers with a verdict. The decimal adder counts in tens, patching binary sums back into the decimal alphabet that chapter 1’s codes promised. Selection asked where; judgement asks how much — and you already own every gate it needs.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A 4-to-1 multiplexer holds the pinned sample word $I_0 I_1 I_2 I_3 = 1010$, and the selects read $s_1 s_0 = 10$. What is the output $Y$?', options: [
      '$Y = I_0 = 1$ — the low bit $s_0 = 0$ names line 0',
      '$Y = I_1 = 0$ — read the pattern right-to-left, index 1',
      '$Y = 0$ — the row fetches one of the stored 0s, and a stored 0 wins',
      '$Y = 10$ — the output echoes the select pattern',
      '$Y = I_2 = 1$ — the selects spell $i = 2s_1 + s_0 = 2$',
    ], answer: 4, explain: 'Pattern 10 spells $i = 2s_1 + s_0 = 2 \\cdot 1 + 0 = 2$. So the mux fetches line $I_2$, which holds 1 on the word 1010 — option 4, the pinned select-law sample. Option 0 lets $s_0$ alone name the line, forgetting that $s_1$ carries the weight 2 — patterns 01 and 10 would then name the same line, which the one-hot select bank forbids. Option 1 reverses the weights, reading $2s_0 + s_1$ — the pattern read back-to-front. Option 2 misidentifies the fetched line. Pattern 10 names line 2, which holds 1; the stored 0s sit on lines 1 and 3, unselected — and a stored 0 is payload, never a disable. Option 3 confuses the address with the payload. $Y$ delivers the data riding the named line, never the select pattern itself.' },
    { q: 'The function $f = \\Sigma m(0, 1, 3, 6)$ of three variables is wired onto an 8-to-1 multiplexer, the truth-table column copied onto the data lines. What is the data word $I_0 I_1 \\cdots I_7$?', options: [
      '$[0, 0, 1, 0, 1, 1, 0, 1]$ — ones exactly where $f = 0$',
      '$[1, 1, 0, 1, 0, 0, 1, 0]$ — ones exactly at the listed indices',
      '$[0, 1, 1, 0, 1, 0, 0, 1]$ — counting minterms from 1, ones at 1, 2, 4, 7',
      '$[0, 1, 0, 0, 1, 0, 1, 1]$ — the same column wired $I_7$-first',
      '$[1, z, 0, z\']$ — the four-entry word for the same function',
    ], answer: 1, explain: 'The wiring rule is a copy: a 1 in slot $i$ exactly when $i$ is in the list. So the word is $[1, 1, 0, 1, 0, 0, 1, 0]$ — the engine-verified word for $f$ (option 1). Option 0 writes the complement, ones at 2, 4, 5, 7 — the zero-set of $f$. Option 2 counts minterms from 1, so every 1 lands one slot late. Option 3 wires the column upside down — the exact reversal of the correct word. Option 4 quotes $[1, z, 0, z\']$ — the right function on the wrong question. That is the four-entry residual realization on selects $(x, y)$, not the eight constants the 8-to-1 needs.' },
    { q: 'Realize the same $f = \\Sigma m(0, 1, 3, 6)$ on a 4-to-1 multiplexer with selects $(x, y)$ and the residual variable $z$ on the data lines. The data lines are:', options: [
      '$[1, z, 0, z\']$ — the four blocks read $(1, 1), (0, 1), (0, 0), (1, 0)$',
      '$[z, 0, z, z\']$ — the same readings, reshuffled',
      '$[1, z, 0, z]$ — both live entries read as $z$',
      '$[1, z, z\', 0]$ — the last two entries trade places',
      '$[1, 1, 0, 1]$ — the first half of the 8-to-1 word',
    ], answer: 0, explain: 'Grouping the column by selects: block 00 reads $(1, 1)$ → constant 1. Block 01 reads $(0, 1)$ → $z$. Block 10 reads $(0, 0)$ → 0. Block 11 reads $(1, 0)$ → $z\'$ — the pinned word $[1, z, 0, z\']$, engine-verified on all 8 rows (option 0). Option 1 wires the selects as $(y, x)$, so the block boundaries move and the readings land in the wrong slots. Option 2 reads the $(1, 0)$ pair in the wrong $z$-order — every $z\'$ collapses into a $z$. Option 3 assigns the 0 and the $z\'$ to the wrong blocks — an off-by-one in the select patterns. Option 4 quotes the first half of the 8-to-1 data word — constants only. But two of the four lines must carry the live residual, or the 4-to-1 could not reproduce all eight rows.' },
    { q: 'On the 74157-class quad 2-to-1 (common select $S$, common enable $E$), the control lines read $E = 1$, $S = 0$. The four outputs are:', options: [
      'all four follow the A lines — $S = 0$ chooses word A',
      'all four follow the B lines — $E$ flips the meaning of $S$',
      'all four are driven low — $E = 1$ silences the package, $S$ ignored',
      'undefined — the package disconnects its outputs',
      'all four hold their last values — the package freezes',
    ], answer: 2, explain: 'The pinned E/S law is 4/4. $E = 1$ drives all four outputs low, on both $S$ rows — $Y_i = E\'(S\'A_i + S B_i)$ collapses to 0 (option 2). Option 0 forgets the enable. With $S = 0$ alone the package would indeed steer word A, but the common $E$ gates every output before $S$ is ever consulted. Option 1 invents an interaction — $E$ does not invert $S$. The law has no such term. Option 3 imagines a disconnect, but the AND-OR skeleton has no floating state. Silence is an active drive to 0 — the same discipline that silences unselected data paths. Option 4 invents memory. The part is combinational, and holding a value needs the latches of chapter 6.' },
    { q: 'The lesson’s structural insight: a multiplexer IS —', options: [
      'a demultiplexer wired backwards — the same steering, run the other way',
      'an encoder plus an OR gate — it compresses like 5.1’s encoder',
      'a ROM in disguise — the selects are address pins, the data lines a stored word',
      'a decoder with the OR gate already wired in — the data lines choose which minterms join the sum',
      'a plain AND-OR network — the select products are ordinary gates, nothing more',
    ], answer: 3, explain: 'Restrict the AND bank to the select lines: its four products are exactly the minterms $m_0..m_3$ — 5.1’s one-hot law $D_i = m_i$ — and the OR collects the one surviving gate. The data lines take over 5.1’s tap wiring, with $I_i = 1$ admitting $m_i$ into the sum (option 3). Option 0 names the demultiplexer, 5.1’s data-spreading cousin — a decoder plus a data input, not a collector. *backwards* describes the inverse data flow, not the gates. Option 1 bolts an OR onto the encoder, but the encoder compresses a one-hot word to binary — the mux reads no one-hot input and compresses nothing. Option 2 is the tempting half-truth. With constants on the data lines the mux is a baby ROM (the lookup reading, 5.4’s foreshadow) — but the data lines may carry live variables, which a stored word cannot. Option 4 is true but empty. Every network here is AND-OR at bottom; the insight is that these products are exactly the minterms of the selects.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Walk the select law on a fresh row of the pinned sample: data word $I_0 I_1 I_2 I_3 = 1010$ with selects $s_1 s_0 = 11$. Predict $Y$ by the law, then confirm it through the AND-OR skeleton.', solution: [
        'Take the pinned sample word: $I_0 I_1 I_2 I_3 = 1010$, so $I_0 = 1$, $I_1 = 0$, $I_2 = 1$ and $I_3 = 0$.',
        'So, read the selects as a number: $i = 2s_1 + s_0 = 2 \\cdot 1 + 1 = 3$ — pattern 11 spells three.',
        'Now fetch the named line: $Y = I_3 = 0$ on this word. The address delivers a stored 0; the law fetches, it never invents.',
        'Check through the skeleton: gate 3 reads $I_3 \\cdot s_1 s_0 = 0 \\cdot 1 \\cdot 1 = 0$. Gates 0 and 1 each hold a 0 on $s_1\'$, gate 2 holds a 0 on $s_0\'$. So all three rivals are silenced, and the OR re-emits the survivor’s 0.',
        'Hence $Y = 0$: the same word that answered 1 at selects 10 (line 2) answers 0 at selects 11 (line 3) — the word is the memory, the selects are the question.',
      ], answer: '$Y = I_3 = 0$' },
      { q: 'Produce the 8-to-1 data word for $f = \\Sigma m(0, 1, 3, 6)$ — the truth-table column copied straight onto the data lines — and check your census.', figures: [{ caption: 'The 8-to-1 wiring strip for $f = \\Sigma m(0, 1, 3, 6)$: the truth-table column $[1, 1, 0, 1, 0, 0, 1, 0]$ written onto the data lines $I_0..I_7$, one entry per minterm index — the engine-verified realization of section 3.', svg: dld52DataWordStripSvg() }], solution: [
        'Take the list $\\{0, 1, 3, 6\\}$: four minterms of three variables, so the 8-to-1 data word has eight entries, one per minterm index 0 through 7.',
        'So, lay out eight slots $I_0..I_7$, every one starting at 0 — the column copied onto the lines is all zeros until the list says otherwise.',
        'Now set a 1 into each slot whose index is listed: $I_0 = 1$, $I_1 = 1$, $I_3 = 1$ and $I_6 = 1$. The other four slots stay 0.',
        'Check the census: four 1s, at indices 0, 1, 3 and 6 — exactly the list — and four 0s, at 2, 4, 5 and 7.',
        'Hence the data word $[1, 1, 0, 1, 0, 0, 1, 0]$ — the pinned, engine-verified word: with the column wired to the lines, the mux realizes $f$ on all 8 rows.',
      ], answer: '$[1, 1, 0, 1, 0, 0, 1, 0]$' },
    ] },
    { level: 'L2', questions: [
      { q: 'Derive the residual data lines for $f = \\Sigma m(0, 1, 3, 6)$ on selects $(x, y)$ — the four pair-readings, one per select block — and confirm the word reproduces all eight rows.', figures: [{ caption: 'The residual panel for $f$ on selects $(x, y)$: the four select blocks read $(1, 1)$, $(0, 1)$, $(0, 0)$ and $(1, 0)$, so the data lines carry $1$, $z$, $0$, $z\'$ — the pinned residual word of section 4.', svg: dld52ResidualPanelSvg() }], solution: [
        'Take the eight-row column of $f$ and group it by select pattern. Block 00 collects rows 0 and 1; block 01 collects rows 2 and 3; block 10 collects rows 4 and 5; block 11 collects rows 6 and 7.',
        'So, read each block as $z$ sweeps $(0, 1)$: block 00 reads $(1, 1)$ — constant 1; block 01 reads $(0, 1)$ — that is $z$ itself.',
        'Now the bottom half: block 10 reads $(0, 0)$ — constant 0; block 11 reads $(1, 0)$ — the exact reverse of $z$, that is $z\'$.',
        'Check each entry on its own block: the 1 fires both rows of block 00; the $z$ copies $z$ onto rows 2 and 3; the 0 kills rows 4 and 5; the $z\'$ delivers 1 then 0 on rows 6 and 7 — which is what $f$’s column says on every one of the 8 rows.',
        'Hence the data lines read $[1, z, 0, z\']$ — the pinned residual word, and the size law’s payoff: three variables realized on a 4-to-1, half the mux of the 8-to-1 wiring.',
      ], answer: '$[1, z, 0, z\']$' },
      { q: 'Build the pattern panel for $g = \\Sigma m(1, 3, 5, 6)$ on selects $(x, y)$: read the four blocks, write the data word, and explain why the word is so regular.', figures: [{ caption: 'The $g = \\Sigma m(1, 3, 5, 6)$ pattern panel: blocks 00, 01 and 10 each read $(0, 1)$ — data lines $z$ — while block 11 reads $(1, 0)$ — data line $z\'$. The word $[z, z, z, z\']$ is so regular because $g$ follows $z$ everywhere except the $xy = 11$ block.', svg: dld52PatternGPanelSvg() }], solution: [
        'Take the pinned second witness: $g = \\Sigma m(1, 3, 5, 6)$, so the column reads 1 on inputs 001, 011, 101 and 110, and 0 on 000, 010, 100 and 111.',
        'So, group by selects $(x, y)$: block 00 collects rows 0 and 1 and reads $(0, 1)$; block 01 collects rows 2 and 3 and reads $(0, 1)$; block 10 collects rows 4 and 5 and reads $(0, 1)$; block 11 collects rows 6 and 7 and reads $(1, 0)$.',
        'Now translate each pair: $(0, 1)$ means $g$ follows the residual, so $I_0 = I_1 = I_2 = z$; $(1, 0)$ means $g$ inverts it, so $I_3 = z\'$ — the data word $[z, z, z, z\']$, the engine’s pinned witness for $g$.',
        'Check the regularity: three blocks reading $(0, 1)$ say that $g$ follows $z$ everywhere except the $xy = 11$ block, where it flips — in one line, $g = z \\oplus xy$, since the listed indices 1, 3 and 5 all have $xy = 0$ with $z = 1$, index 6 has $xy = 1$ with $z = 0$, and every unlisted row gives $z \\oplus xy = 0$.',
        'Check on live rows for honesty: on 110 the mux selects block 11 and delivers $z\' = 1$, and $g(110) = 1$; on 111 it delivers $z\' = 0$, and $g(111) = 0$.',
        'Hence the pattern is no trick: a function that equals $z$ except on one select block always yields a word of $z$’s with a single $z\'$ — the word’s shape IS the block structure, read off the truth-table columns at a glance.',
      ], answer: '$[z, z, z, z\']$' },
    ] },
    { level: 'L3', questions: [
      { q: 'Read the 74157-class quad 2-to-1 as a word-pair selector: walk all four $(E, S)$ rows of the pinned law and state, row by row, what the four-bit output word is doing.', solution: [
        'Take the two source words — $A_1A_2A_3A_4$ on the A bank, $B_1B_2B_3B_4$ on the B bank — and the two common control lines: one select $S$ and one enable $E$, shared by all four muxes in the package.',
        'So, walk the silenced rows first: with $E = 1, S = 0$ the law drives all four outputs low — $Y_1Y_2Y_3Y_4 = 0000$ — and with $E = 1, S = 1$ the same 0000 returns. $S$ is ignored while the package is silenced, on both rows.',
        'Now the speaking rows: $E = 0, S = 0$ connects every mux to its A line, so the output word is $A_1A_2A_3A_4$ — word A passes whole, one bit per mux. And $E = 0, S = 1$ gives $B_1B_2B_3B_4$ — word B passes whole.',
        'Check the word-pair reading: the package never mixes the two words. $S$ is common to all four cells, so no bit of the output can take the A route while another takes the B route. The decision is one bit, taken four times, on a whole word.',
        'Hence the pinned law in one line: silence on $E = 1$ (both $S$ rows); word A on $E = 0, S = 0$; word B on $E = 0, S = 1$ — word-wide selection, verified 4/4, with the enable ready to serve as the expansion seam.',
      ], answer: 'silence on $E = 1$ (both $S$ rows); word A on $E = 0, S = 0$; word B on $E = 0, S = 1$' },
      { q: 'Exam synthesis, worked fast: produce the residual data word for $k = \\Sigma m(0, 1, 4, 5)$ of $(x, y, z)$ on selects $(x, y)$ — then read the word’s shape and say what it tells you about $k$.', solution: [
        'Take the list $\\{0, 1, 4, 5\\}$ and sweep the four $(x, y)$ blocks at exam pace — no truth table, just four pair-readings.',
        'So, block 00 (indices 0, 1) reads $(1, 1)$ — alive at both, write $I_0 = 1$; block 01 (indices 2, 3) reads $(0, 0)$ — dead at both, write $I_1 = 0$.',
        'Now block 10 (indices 4, 5) reads $(1, 1)$ again — $I_2 = 1$; block 11 (indices 6, 7) reads $(0, 0)$ — $I_3 = 0$.',
        'Check the word against the list: $[1, 0, 1, 0]$ fires on 000 and 001 (block 00, constant 1) and on 100 and 101 (block 10, constant 1), and nowhere else — ones exactly at $0, 1, 4, 5$.',
        'Hence the shape reading, which is the exam point: no $z$ and no $z\'$ appears, so $k$ never consults the residual; and the entries alternate with $y$ alone (1 when $y = 0$, 0 when $y = 1$), so the word says $k = y\'$ outright — equivalently $\\Sigma m(0, 2)$ of $(x, y)$. The 4-to-1 was overkill: the same job fits a 2-to-1 with data word $[1, 0]$ on select $y$.',
      ], answer: '$[1, 0, 1, 0]$, and the shape says $k = y\'$ outright' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'dld-multiplexers-data-selector',
  number: '5.2',
  title: 'Multiplexers: the Data Selector',
  concepts: ['the addressable data switch: data lines carry the payload, selects carry the decision', 'the AND-OR skeleton and the select law Y = I(2s1+s0)', 'the mux as a decoder with the OR gate pre-wired', 'the 8-to-1 realization: the truth-table column as the data word', 'the residual method and the {0, 1, z, z′} alphabet', 'the size law: an (n+1)-variable function on a 2^n-to-1 mux', 'the quad 2-to-1: word-wide selection under one common select and enable'],
  objectives: ['read the 4-to-1 skeleton gate by gate, and sample the select law on the pinned data word 1010', 'wire any 3-variable function onto an 8-to-1 mux as its data word (Σm(0,1,3,6) = [1,1,0,1,0,0,1,0])', 'derive the residual data lines from the four pair-readings, and verify the word on all 8 rows', 'apply the size law to shrink an (n+1)-variable realization to a 2^n-to-1 part', 'read the 74157-class quad as a word-pair selector and walk its E/S law on all four operating rows'],
  prerequisites: ['dld-decoders-encoders', 'dld-canonical-standard-forms', 'dld-map-method-two-three-vars'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}
