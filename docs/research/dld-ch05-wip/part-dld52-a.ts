// ---------------------------------------------------------------------------
// Seat 5.2 — part A (sections 1-2): many sources, one channel; the 4-to-1
// multiplexer anatomy, its select law, and the decoder-with-OR insight.
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52Mux41Svg() only; parts b/c define
// dld52ResidualPanelSvg, dld52DataWordStripSvg, dld52QuadEsSvg, dld52PatternGPanelSvg.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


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
  { kind: 'para', text: 'Picture the practical problem before any gates appear: a machine holds many values — in registers, in memories, on the outputs of other circuits — and it must move those values along wires that are far too scarce to give every source a private line to every destination. The honest engineering move is to share the wire: one channel, and beside it a switch that decides, moment by moment, which source is connected to it. The electromechanical world solves this with a selector dial — turn the knob and one input position is physically wired through to the output while the rest hang idle. Digital machines need the same object, but a dial turned by a human will not do: the selection must happen on the timescale of the machine itself, relentlessly, under the control of the machine’s own logic. The circuit that plays this role is the **multiplexer** — **mux** for short — the data selector this lesson is about.' },
  { kind: 'para', text: 'A multiplexer is a combinational circuit with many **data lines** entering it, a smaller number of **select lines**, and a single output. The select lines carry a binary number — an address — and the data line whose index matches that address is the one whose value appears at the output. At any instant exactly one route through the device is **enabled**; we call it the **selected path**, and every other data line is disabled, contributing nothing at all. Notice how different this is from the combinational circuits of chapter 4, whose outputs were always a fixed function of all their inputs: here the inputs still decide the value of the output, but a second, smaller group of inputs decides WHICH inputs get to matter. The mux is our first circuit with two kinds of terminals — data terminals that carry the payload, and control terminals that carry the decision. That split is worth naming now, because everything in this lesson grows out of it.' },
  { kind: 'terms', items: [
    { term: 'multiplexer (mux)', def: 'A combinational circuit that connects exactly one of its $2^n$ data lines to its single output, the choice made by the binary number on its $n$ select lines. Informally: an addressable switch for data.' },
    { term: 'data line', def: 'A multiplexer input that carries the payload — the value to be steered. Data lines are acted upon; they are never consulted for the decision.' },
    { term: 'select line', def: 'A multiplexer input that carries one bit of the address naming which data line is connected through. Select lines decide; they do not carry payload.' },
    { term: 'enabled (selected) path', def: 'The single route from a data line to the output while the select address names that line; all other routes are disabled, their gates driven to 0 regardless of the data they carry.' },
  ] },
  { kind: 'para', text: 'Where does this device live in real machines? Everywhere a shared resource meets many claimants. A processor bus is one channel shared by many sources — memories, input-output ports, registers — and multiplexer banks are the traffic officers that let exactly one source drive the bus in a given cycle. Inside the datapath, a register file holds a bank of registers, and an instruction names two of them as operands; banks of muxes steer the contents of exactly those named registers to the ALU inputs, with the instruction’s register fields acting as the select lines. In communication, several slower signals share one faster link by time-sharing: each is granted the channel in turn, and the grant schedule is nothing but a select address that advances — the multiplexer is the gatekeeper of the time slots. The same pattern repeats at every scale of a machine, which is why the multiplexer is among the most numerous structures inside any integrated circuit of consequence.' },
  { kind: 'para', text: 'Connect this to the previous lesson before we open the device. The decoder of 5.1 answered a question — which line matches this address? — and announced the answer by driving exactly one output high. A multiplexer asks the same question and then acts on it: it does not merely announce the selected line, it CONNECTS that line through to the output. You should therefore expect the mux’s interior to contain a decoder, and it does — that structural fact is the destination of this lesson’s final section. First, though, take the smallest interesting member of the family apart: the 4-to-1 multiplexer, with four data lines, two select lines and one output.' },
  { kind: 'heading', text: 'The 4-to-1 multiplexer, gate by gate' },
  { kind: 'para', text: 'Four data lines need four addresses, and two select bits supply exactly that many: $s_1$ is the high-order bit and $s_0$ the low-order bit of a 2-bit number running from 00 to 11. Generalizing is immediate — $n$ select lines address $2^n$ data lines, the same power-of-two counting that sized the decoder’s output bank in 5.1. The output $Y$ must equal the value carried by the data line whose index the selects spell. The question is how to build that behaviour from nothing but AND, OR and NOT — the gates you have composed since chapter 2 — and the answer is a beautifully regular two-layer skeleton: one AND gate per data line, and one OR gate to collect them all. Nothing in the device is clever; the intelligence lies in what the AND gates are made to read.' },
  { kind: 'para', text: 'Here is the skeleton. Each data line $I_i$ feeds its own AND gate, and the same gate also reads a select product — a product of the select lines and their complements, chosen so that the product equals 1 for exactly one select pattern. Gate 0 reads $I_0 \\cdot s_1\' s_0\'$, which lives only on selects 00; gate 1 reads $I_1 \\cdot s_1\' s_0$ on selects 01; gate 2 reads $I_2 \\cdot s_1 s_0\'$ on selects 10; gate 3 reads $I_3 \\cdot s_1 s_0$ on selects 11. The four AND outputs feed one OR gate, and the OR output is $Y$. Now watch what the skeleton does to an unselected line: its select product contains a complemented select that is currently 0, so the whole product is 0 and the AND gate outputs 0 no matter what its data line carries. A disabled path is not merely left alone — it is actively silenced to zero. Exactly one gate survives, and it passes its data line’s value through unchanged.' },
  { kind: 'equation', latex: "Y = I_0\\,s_1's_0' + I_1\\,s_1's_0 + I_2\\,s_1 s_0' + I_3\\,s_1 s_0", note: 'The AND-OR skeleton in one line: each data line is guarded by the select product that is 1 only at its own address, and the OR collects the one surviving gate.' },
  { kind: 'figure', caption: "The 4-to-1 multiplexer as four AND gates and one OR collector. Each gate reads its data line plus the decoded select product at its foot; bubbles mark complemented select inputs. With $s_1 s_0 = 10$ only the $s_1 s_0'$ gate is open, so the highlighted path carries $I_2$ to $Y$ — the select-law sample on data word 1010.", svg: dld52Mux41Svg() },
  { kind: 'para', text: 'Read the skeleton as a law rather than a wiring accident. For every select pattern, exactly one of the four products equals 1 — the one-hot discipline of 5.1 reappearing — and that fact guarantees the mux can never output a blend of two data lines. Digital logic has no half-open switches: a gate either passes a value or is driven to 0. So the mux’s promise, one path enabled at a time, is not enforced by supervision or by timing; it is enforced by algebra, on every row, inside combinational logic that cannot remember and cannot delay. A decoder announces one of its outputs; a multiplexer conducts one of its inputs. The AND-OR skeleton is precisely where announcing becomes conducting.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — why one AND per line, and no fewer', text: 'Why must every data line pass through an AND gate? Suppose line $I_1$ were wired straight to the OR, trusting the selects to keep it out of the way. When the selects name another line, $I_1$ still feeds the OR directly, and the shared output would mix two sources — the channel would carry garbage precisely when it was supposed to carry one clean value. The AND gate is what makes disabling possible: multiplied by a select product that is 0, the strongest signal in the machine becomes 0. One guard per data line, one collector for them all — that minimal pair is the entire anatomy of the multiplexer.' },
  { kind: 'heading', text: 'The select law: output equals data line number $2s_1 + s_0$' },
  { kind: 'para', text: 'Squeeze the skeleton into one sentence. A select pattern names a number: the bit on $s_1$ carries weight 2 and the bit on $s_0$ carries weight 1 — the ordinary positional weights of binary, the same reading rule chapter 1 used for place value and the decoder of 5.1 used to decide which minterm fires. The gate whose product matches that number is the one that survives, and the surviving gate passes data line $I_i$, where $i$ is the number the selects spell. The whole device therefore compresses to a single law: $Y = I_{2s_1+s_0}$ — the output is data line number $2s_1 + s_0$. Two selects reach four lines; $n$ selects reach $2^n$ lines; the law scales untouched, because at heart it is just binary numbering wearing a data path.' },
  { kind: 'table', caption: 'The 4-to-1 function table: the selects spell the index $i = 2s_1 + s_0$, and $Y$ is the data line of that index.', head: ['$s_1$', '$s_0$', '$i = 2s_1+s_0$', '$Y$'], rows: [
    ['0', '0', '0', '$I_0$'],
    ['0', '1', '1', '$I_1$'],
    ['1', '0', '2', '$I_2$'],
    ['1', '1', '3', '$I_3$'],
  ] },
  { kind: 'para', text: 'The table is small enough to keep in your head, and every row of it is the same move: read the selects as a binary number, then fetch the data line of that number. Nothing in the table depends on what the data lines carry — the selects only choose the route, and the route delivers whatever value happens to ride on it. That is the cleanest way to say what a multiplexer is: a four-way function table over the selects, whose entries are not constants but live data lines.' },
  { kind: 'derivation', title: 'Sampling the select law on data word 1010', statement: 'Fix the data lines to the pinned sample word $I_0 I_1 I_2 I_3 = 1010$ and set the selects to $s_1 s_0 = 10$; the select law must predict the output.', steps: [
    { label: 'Read the selects as a number', formula: 'i = 2s_1 + s_0 = 2(1) + 0 = 2', explanation: 'Pattern 10 spells the number 2: weight 2 on the high bit, weight 1 on the low bit, and the low bit contributes nothing.' },
    { label: 'Fetch the named data line', formula: 'Y = I_2', explanation: 'Index 2 names data line $I_2$, and on data word 1010 that line carries 1.' },
    { label: 'Silence the three rivals', formula: "I_0 s_1's_0' = 0, \\quad I_1 s_1's_0 = 0, \\quad I_3 s_1 s_0 = 0", explanation: "Gates 0 and 1 contain $s_1'$, which is 0 on this row; gate 3 contains $s_0$, which is also 0 on this row. Only gate 2, holding $s_1 s_0'$, can be alive." },
    { label: 'Evaluate the survivor', formula: "Y = I_2 \\cdot s_1 s_0' = 1 \\cdot 1 \\cdot 1 = 1", explanation: 'Gate 2 passes its data line untouched, the OR simply re-emits it, and the law’s prediction is confirmed on the sample.' },
  ], result: 'With data word 1010 and selects $s_1 s_0 = 10$, the output is $Y = I_2 = 1$ — exactly one path enabled, the pinned select-law sample.' },
  { kind: 'para', text: 'Two readings of the same law are worth separating now, because the rest of the lesson runs on their contrast. First, hold the data lines to fixed constants: the selects then address a stored pattern, and the mux reads out one stored bit per address — a tiny memory whose address-in, word-out shape is exactly what 5.4 will grow into the ROM. Second, let the data lines be driven by other circuits as live variables: then $Y$ is a genuine Boolean function, and the selects choose which variable the output follows from moment to moment. The first reading is selection as lookup; the second is selection as control. Both are the same gates, and the final section shows that those gates were never really new at all.' },
  { kind: 'heading', text: 'The AND bank is a decoder' },
  { kind: 'para', text: 'Now stare at the four select products — $s_1\' s_0\'$, $s_1\' s_0$, $s_1 s_0\'$, $s_1 s_0$ — and set them beside the decoder bank of 5.1. They are precisely the four minterms $m_0$ through $m_3$ of the two select variables: gate $i$ guards its data line with the product that is 1 exactly when the selects spell $i$, which is the definition of minterm $m_i$ from chapter 2 and the one-hot output law $D_i = m_i$ from 5.1. In other words, the mux’s AND bank is not merely decoder-like; restricted to the select lines, it IS a 2-to-4 decoder, generating one minterm per row, one-hot on every row. The only difference from the 5.1 part is what happens next: each decoder output is immediately ANDed with a data line instead of leaving the package.' },
  { kind: 'para', text: 'That observation earns the section’s headline: a multiplexer is a decoder with the OR gate already wired in. In 5.1, realizing a function meant three pieces — a decoder generating all the minterms, your choice of taps, and an external OR gate collecting them; that is exactly how 5.1 assembled functions from minterm lists, and how a full adder was built from one decoder and two OR gates. The multiplexer internalizes the collector. The data lines take over the role your tap wiring played: tying $I_i$ to 1 admits minterm $m_i$ into the sum, and tying $I_i$ to 0 excludes it. The data lines are the program — they decide which minterms join the sum — while the selects supply the variables the function is currently being evaluated on.' },
  { kind: 'derivation', title: 'The mux as decoder plus collector', statement: 'Name the select products as minterms and collapse the skeleton into a minterm sum.', steps: [
    { label: 'Name the products', formula: "s_1's_0' = m_0, \\quad s_1's_0 = m_1, \\quad s_1 s_0' = m_2, \\quad s_1 s_0 = m_3", explanation: 'Each gate guards its data line with the minterm of its own index — the decoder law $D_i = m_i$ of 5.1, generated inside the mux rather than at its package pins.' },
    { label: 'Substitute into the skeleton', formula: 'Y = I_0 m_0 + I_1 m_1 + I_2 m_2 + I_3 m_3 = \\Sigma\\, I_i\\, m_i(s_1, s_0)', explanation: 'The OR collects exactly those minterms whose data line is 1: the data word decides the membership of the sum.' },
    { label: 'Hold the data lines constant', formula: 'I_i \\in \\{0, 1\\} \\;\\Rightarrow\\; Y = \\Sigma m(\\text{the taps where } I_i = 1)', explanation: 'With constants on the data lines, the mux realizes the minterm sum whose taps are the 1-positions of the data word — the decoder-plus-OR construction of 5.1, delivered pre-assembled.' },
  ], result: 'Constant-wire the pinned sample word 1010 and the taps sit at its 1-positions — indices 0 and 2 — so the mux spells $\\Sigma m(0, 2)$ of the select variables: the data word IS the minterm list.' },
  { kind: 'para', text: 'The identity pays three ways. Growth: a $2^n$-to-1 multiplexer repeats the pattern unchanged — $2^n$ minterm products of $n$ selects, $2^n$ guarded data lines, one collector — the same uniformity that let the decoder trees of 5.1 scale without surprises. Discipline: inside the large mux the one-hot law still holds on every row, so analysis never has to contemplate two open paths at once. Universality: any Boolean function of the select variables can be written as a minterm sum, so a mux holding constants on its data lines can realize ANY function of those variables — and the coming sections exploit exactly that, wiring whole truth-table columns onto the data lines of an 8-to-1 mux and then squeezing further with the residual method. When 5.4 arrives at the ROM, which realizes functions by storing their truth tables, you will recognize the same decoder-with-collector skeleton underneath, with the data word made permanent.' },
  { kind: 'list', items: [
    'The multiplexer is an addressable data switch: data lines carry the payload, select lines carry the binary address, and exactly one path is enabled at a time.',
    "The select law compresses the device to one sentence, $Y = I_{2s_1+s_0}$ — output equals data line number $2s_1 + s_0$ — sampled here on data word 1010 with selects $s_1 s_0 = 10$, giving $Y = I_2 = 1$.",
    'Structurally, a multiplexer is a decoder with the OR gate already wired in: the data lines choose which minterms join the sum, and the selects decide which minterm is live on each row.',
  ] },
]
