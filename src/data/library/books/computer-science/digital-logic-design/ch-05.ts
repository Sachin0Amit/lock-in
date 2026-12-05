import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 5 "Combinational MSI and LSI Blocks"
 * (partial close 3-of-6: CS RUN 27, 2026-12-05, scheduled Sat 05:05 IST
 * fire — the whole-chapter swarm ran as 15 single-part agents per the
 * staged-sub-deliverable law; 6 agent parts landed, two gateway-death
 * waves killed the rest, and the orchestrator-solo precedent (RUN 25/26)
 * closed the gap: 5.3-c and 5.4-a authored solo. Shipped: 5.1, 5.3, 5.4.
 * Banked but unwired: 5.2 (part a), 5.5 (part a) under
 * docs/research/dld-ch05-wip/ — 5.2-b/c, 5.5-b/c and all of 5.R ride the
 * next fire with the pins engine ALL GREEN (scripts/pins_dld5.py ->
 * pins-dld5.txt).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, ch.5 'Combinational Logic with MSI and LSI' — Drive cs-14, real
 * book; extract docs/research/dld-ch05-wip/mano-ch5-ref.txt, PDF pp.
 * 150-189 = book pp. 138-177) and cs-dld-nptel-comb (banked NPTEL lecture
 * censuses) — both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-
 * REPRODUCE absolute: every roster, figure, quiz item and exercise below
 * is OUR OWN, engine-pinned in scripts/pins_dld5.py (the mux select law +
 * residual method, the comparator ladder + 4-bit identity, the BCD
 * correction rule + traces, the ROM 8x4 census + PLA pair + sizing trio,
 * ripple/CLA equivalence, the banked quiz-key census) and closed per-lesson
 * by the Z census (verify-cs-dld-ch05.ts).
 */
// ==================== seat 51 — part-dld51-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.1 — part A (sections 1-2): the catalogue opening; the decoder defined.
// CS RUN 25 orchestrator-solo (gateway-death precedent; sandbox-recycle rebuild).
// ---------------------------------------------------------------------------


export function dld51Decoder24Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 440 240" role="img" aria-label="A 2-to-4 line decoder: inputs x and y feed four AND gates producing outputs D0 to D3, exactly one high for any input">`
  s += `<rect x="26" y="46" width="120" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="86" y="38" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>2-to-4 decoder</text>`
  // inputs
  s += `<line x1="8" y1="86" x2="26" y2="86" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="10" y="78" font-size="12" fill="${ink}" ${halo}>x</text>`
  s += `<line x1="8" y1="156" x2="26" y2="156" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="10" y="148" font-size="12" fill="${ink}" ${halo}>y</text>`
  // four AND gates
  const gates = [
    { y: 60, label: 'D0', expr: 'x′y′', hot: false },
    { y: 100, label: 'D1', expr: 'x′y', hot: false },
    { y: 140, label: 'D2', expr: 'xy′', hot: true },
    { y: 180, label: 'D3', expr: 'xy', hot: false },
  ]
  for (const g of gates) {
    s += `<rect x="200" y="${g.y - 14}" width="120" height="28" rx="6" fill="${g.hot ? accent2 : accent}" fill-opacity="${g.hot ? 0.14 : 0.06}" stroke="${g.hot ? accent2 : accent}" stroke-width="1.3"></rect>`
    s += `<text x="212" y="${g.y + 4}" font-size="12" fill="${g.hot ? accent2 : ink}" ${halo}>${g.label} = ${g.expr}</text>`
    s += `<line x1="146" y1="${g.y}" x2="200" y2="${g.y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<line x1="320" y1="${g.y}" x2="352" y2="${g.y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<circle cx="352" cy="${g.y}" r="3" fill="${g.hot ? accent2 : muted}"></circle>`
  }
  s += `<text x="366" y="126" font-size="12" fill="${muted}" ${halo}>one-hot:</text>`
  s += `<text x="366" y="144" font-size="12" fill="${muted}" ${halo}>D2 high</text>`
  s += `<text x="366" y="162" font-size="12" fill="${muted}" ${halo}>on input 10</text>`
  s += `</svg>`
  return s
}

export function dld51Decoder38Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 460 560" role="img" aria-label="A 3-to-8 line decoder: inputs x, y, z feed eight AND gates, each output Di equal to minterm i; output D5 is highlighted for input 101">`
  s += `<rect x="30" y="60" width="130" height="440" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="95" y="48" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>3-to-8 decoder</text>`
  s += `<text x="95" y="284" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>Dᵢ = mᵢ(x, y, z)</text>`
  // inputs
  const ins: Array<[string, number]> = [['x', 110], ['y', 280], ['z', 450]]
  for (const [name, y] of ins) {
    s += `<line x1="10" y1="${y}" x2="30" y2="${y}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<text x="12" y="${y - 8}" font-size="13" fill="${ink}" ${halo}>${name}</text>`
    s += `<circle cx="30" cy="${y}" r="3" fill="${ink}"></circle>`
  }
  // eight outputs
  const minterm = ['x′y′z′', 'x′y′z', 'x′yz′', 'x′yz', 'xy′z′', 'xy′z', 'xyz′', 'xyz']
  for (let i = 0; i < 8; i++) {
    const y = 86 + i * 52
    const hot = i === 5
    if (hot) {
      s += `<rect x="160" y="${y - 16}" width="120" height="32" rx="6" fill="${accent2}" fill-opacity="0.14"></rect>`
    }
    s += `<circle cx="160" cy="${y}" r="3.2" fill="${hot ? accent2 : muted}"></circle>`
    s += `<text x="172" y="${y + 5}" font-size="12" fill="${hot ? accent2 : ink}" ${halo}>D${i} = ${minterm[i]}</text>`
    s += `<line x1="292" y1="${y}" x2="330" y2="${y}" stroke="${hot ? accent2 : muted}" stroke-width="1.3"></line>`
    s += `<circle cx="330" cy="${y}" r="3" fill="${hot ? accent2 : muted}"></circle>`
  }
  s += `<text x="344" y="300" font-size="12" fill="${accent2}" ${halo}>input 101 →</text>`
  s += `<text x="344" y="318" font-size="12" fill="${accent2}" ${halo}>D5 alone high</text>`
  s += `<text x="344" y="336" font-size="11" fill="${muted}" ${halo}>(one-hot, 8/8 rows)</text>`
  s += `</svg>`
  return s
}

export function dld51ExpanderTreeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 262" role="img" aria-label="A 3-to-8 decoder composed from two enabled 2-to-4 halves: the top bits x and its complement drive the two enable inputs in opposite polarity, the low bits y and z are shared, and the eight outputs D0 to D7 are one-hot on all eight rows">`
  // upper half box
  s += `<rect x="150" y="40" width="170" height="84" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="235" y="66" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>2-to-4 · enable = x</text>`
  s += `<text x="235" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>decodes the upper half</text>`
  // lower half box
  s += `<rect x="150" y="150" width="170" height="84" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="235" y="176" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>2-to-4 · enable = x′</text>`
  s += `<text x="235" y="194" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>decodes the lower half</text>`
  // x rail + drop to the lower enable (bubble = active-low)
  s += `<line x1="20" y1="56" x2="150" y2="56" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="70" cy="56" r="3" fill="${ink}"></circle>`
  s += `<line x1="70" y1="56" x2="70" y2="166" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<line x1="70" y1="166" x2="141" y2="166" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="146" cy="166" r="4.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
  s += `<text x="28" y="48" font-size="12.5" fill="${ink}" ${halo}>x</text>`
  // y rail: vertical bus with stubs into both halves
  s += `<line x1="95" y1="84" x2="95" y2="194" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="95" y1="84" x2="150" y2="84" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="95" y1="194" x2="150" y2="194" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<circle cx="95" cy="84" r="2.5" fill="${muted}"></circle>`
  s += `<circle cx="95" cy="194" r="2.5" fill="${muted}"></circle>`
  s += `<text x="86" y="98" font-size="12" fill="${ink}" text-anchor="end" ${halo}>y</text>`
  // z rail
  s += `<line x1="120" y1="110" x2="120" y2="220" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="120" y1="110" x2="150" y2="110" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="120" y1="220" x2="150" y2="220" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<circle cx="120" cy="110" r="2.5" fill="${muted}"></circle>`
  s += `<circle cx="120" cy="220" r="2.5" fill="${muted}"></circle>`
  s += `<text x="111" y="124" font-size="12" fill="${ink}" text-anchor="end" ${halo}>z</text>`
  // outputs
  for (let i = 0; i < 4; i++) {
    const y = 58 + i * 14
    s += `<line x1="320" y1="${y}" x2="336" y2="${y}" stroke="${accent}" stroke-width="1.3"></line>`
    s += `<text x="340" y="${y + 4}" font-size="11.5" fill="${ink}" ${halo}>D${4 + i}</text>`
    const y2 = 168 + i * 14
    s += `<line x1="320" y1="${y2}" x2="336" y2="${y2}" stroke="${accent2}" stroke-width="1.3"></line>`
    s += `<text x="340" y="${y2 + 4}" font-size="11.5" fill="${ink}" ${halo}>D${i}</text>`
  }
  s += `<text x="235" y="250" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>composition preserves the one-hot law — 8/8 rows, Dᵢ = mᵢ(x, y, z)</text>`
  s += `</svg>`
  return s
}

export const blocks51a: Block[] = [
  { kind: 'heading', text: 'From hand-built circuits to catalogue parts' },
  { kind: 'para', text: 'Chapter 4 ended with you as the circuit builder: a specification went in, the six-step design procedure ran, and gates came out — adders, converters, XOR trees, each one assembled by hand from the map readings of chapter 3. That craft is real and it is not going away. But no factory that ships computers builds every combinational circuit that way, one gate at a time. The factory buys blocks: a package that IS a decoder, a package that IS a multiplexer, a package that compares, a package that adds, a package whose inside is a programmed truth table. This chapter is a tour of that catalogue — the medium-scale and large-scale blocks real machines are assembled from.' },
  { kind: 'para', text: 'The founding idea of the whole chapter is an economic inversion, and it is worth stating slowly because it reverses a habit four chapters have built in you. When circuits were collections of discrete gates, the cost of a design was roughly the number of gates: fewer gates, less money, so chapter 3 hunted minimal covers. Inside an integrated circuit, that logic breaks. Several gates share one package, many of their interconnections are internal wires the factory already drew, and what you actually pay for is the NUMBER AND TYPE of packages plus the number of external wires between them. A design with MORE gates can be cheaper if the extra gates sit inside a package you were buying anyway. The gate count did not stop mattering; it stopped being the thing that mattered first.' },
  { kind: 'para', text: 'So the unit asks a new question at every turn: not "what is the cheapest gate network for this function" but "which catalogue part, or which composition of parts, holds this function". The cast you are about to meet: the **decoder** and the **encoder** (this lesson), the **multiplexer** (5.2), the **magnitude comparator** and the **decimal adder** (5.3), the **ROM** and the **PLA** — logic sold as memory (5.4) — and finally the whole cast priced as packages (5.5). Every circuit in the chapter is one you could have built by hand in chapter 4. That is the point: these are not new functions, they are old functions with price tags.' },
  { kind: 'heading', text: 'The decoder: one minterm per output line' },
  { kind: 'para', text: 'A binary code of $n$ bits can name up to $2^n$ distinct things, and a **decoder** is the circuit that makes those names physical: it takes $n$ input lines and brings HIGH exactly one of up to $2^n$ output lines — the one whose index equals the binary number on the inputs. The outputs are **mutually exclusive**: for any input pattern, one and only one output is 1 and the other seven (or three, or however many) are 0. This is called the **one-hot** property, and it is worth internalizing as a law rather than a observation: *a decoder generates the minterms of its inputs*. Output $D_i$ is 1 precisely when the input pattern is the binary expansion of $i$ — which is exactly the definition of minterm $m_i$ from chapter 2.' },
  { kind: 'para', text: 'The smallest interesting case is the 2-to-4 decoder, and you should be able to build it in your sleep: inputs $x$ (high bit) and $y$ (low bit), four AND gates, one per minterm. $D_0 = x′y′$ fires on input 00, $D_1 = x′y$ on 01, $D_2 = xy′$ on 10, $D_3 = xy$ on 11. Each gate reads the true or complemented wire it needs, and the pattern is uniform — every output is one AND gate, every input wire arrives at exactly two of the four gates. The truth table is four rows, and every row has exactly one 1 in it.' },
  { kind: 'table', caption: 'The 2-to-4 decoder — the one-hot law in four rows', head: ['x', 'y', 'D0', 'D1', 'D2', 'D3'], rows: [
    ['0', '0', '1', '0', '0', '0'],
    ['0', '1', '0', '1', '0', '0'],
    ['1', '0', '0', '0', '1', '0'],
    ['1', '1', '0', '0', '0', '1'],
  ] },
  { kind: 'figure', caption: 'The 2-to-4 decoder as four AND gates reading the true and complemented input rails. On input xy = 10, output D2 = xy′ alone goes high — exactly one output per row, the one-hot law.', svg: dld51Decoder24Svg() },
  { kind: 'para', text: 'The 3-to-8 decoder repeats the same trick one variable up: three inputs $x, y, z$, eight AND gates, outputs $D_0$ through $D_7$ where $D_i$ is minterm $m_i$ of the three variables. The engine census for this chapter pinned the structure directly: on all 8 input rows, exactly one output is high (8/8 one-hot), and the high output is always $D_m$ where $m = 4x + 2y + z$ is the input read as a binary number. A useful way to say it: the decoder is a binary-to-one-of-N converter. Feed it a 3-bit binary number and it selects, out of eight lines, the one line that bears that number — which is also why a 3-to-8 decoder is sometimes sold as a "binary to octal" part: the eight outputs are the eight octal digit positions.' },
  { kind: 'figure', caption: 'The 3-to-8 line decoder. Each output Di is the minterm mi of (x, y, z) — eight AND gates over the true and complemented rails. The highlighted row shows input 101: D5 = xy′z alone is high.', svg: dld51Decoder38Svg() },
  { kind: 'example', title: 'Illustration 1. Walk input 101 through the 3-to-8 decoder', steps: [
    'Take the input pattern $xyz = 101$ and read it as a binary number: $m = 4(1) + 2(0) + 1(1) = 5$.',
    'So, the output that must go high is $D_5$, and its gate must be the one wired to read exactly this pattern.',
    'Now check the minterm algebra: $D_5$ is defined as $xy′z$, and substituting the inputs gives $1 \\cdot 0′ \\cdot 1 = 1 \\cdot 1 \\cdot 1 = 1$. Its gate fires.',
    'Check the neighbours: $D_4 = xy′z′$ dies on $z′ = 0$, $D_7 = xyz$ dies on $y′ = 0$, and every gate containing $x′$ dies on $x = 1$. All seven rivals output 0.',
    'Hence the output word is $00000100$ — one-hot, with $D_5$ high. The engine verified this exact structure on all 8 input rows: one-hot on 8/8, $D_i$ equal to minterm $m_i$ everywhere.',
  ], answer: 'Input 101 → output word 00000100 (D5 high, one-hot).' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the one-hot law', text: 'A decoder with $n$ inputs and $2^n$ outputs satisfies, for every input row, exactly one output high; and output $D_i$ is high exactly when the inputs spell $i$ in binary. In the algebra of chapter 2: $D_i$ IS minterm $m_i$. Two consequences worth carrying: the outputs are mutually exclusive (at most one high at any time), and any Boolean function of the $n$ input variables can be built by OR-ing together the outputs whose minterms belong to the function — the subject of the next section. Real decoder packages (for instance the NAND-built 74138) sometimes invert the outputs, giving a one-COLD reading; the law is the same with the polarity flipped.' },
  { kind: 'heading', text: 'The one-cold reading: what NAND-built catalogues ship' },
  { kind: 'para', text: 'Here is a fact the gate-level chapters never had to face, because you chose your own gate types: real catalogue decoders are usually built from NAND gates, not AND gates. The reason is the factory\u2019s, not the theory\u2019s — in the transistor technologies integrated circuits are made from, the NAND is the native, cheapest, fastest gate, so a manufacturer who must put eight minterm gates in one package builds eight NAND gates. Each output therefore carries the COMPLEMENT of its minterm: the shipped part asserts by going LOW. The one-hot law flips into the **one-cold law**: for every input row, exactly one output is low and all the others are high. Nothing about the decoding changed — the selected line still announces itself — but every table, every wire and every downstream gate now reads through the looking glass.' },
  { kind: 'table', caption: 'The 2-to-4 decoder in the one-cold reading — the NAND-built table. Exactly one LOW per row; the selected output is the 0.', head: ['x', 'y', 'D0', 'D1', 'D2', 'D3'], rows: [
    ['0', '0', '0', '1', '1', '1'],
    ['0', '1', '1', '0', '1', '1'],
    ['1', '0', '1', '1', '0', '1'],
    ['1', '1', '1', '1', '1', '0'],
  ] },
  { kind: 'para', text: 'Reading the table takes one deliberate beat: the row $xy = 11$ shows $D_3 = 0$ — and that zero IS the assertion. Beginners misread one-cold tables by hunting for the 1s; train yourself to hunt for the 0 and to say the sentence out loud: "the selected output is LOW, the rest are HIGH". The engine pinned the mirror word for the 3-to-8: on input $101$ the one-hot word was $00000100$ with $D_5$ high, and the one-cold word is exactly its complement $11111011$ with $D_5$ low. Every row inverts; the census survives untouched.' },
  { kind: 'example', title: 'Illustration 2. Walk input 101 through the one-cold 3-to-8', steps: [
    'Take the same input row as Illustration 1, $xyz = 101$, and recall the one-hot verdict: $D_5$ alone high, output word $00000100$.',
    'Now apply the NAND-built polarity: every output is complemented, so each 1 becomes a 0 and each 0 becomes a 1.',
    'So, the one-cold word is the bit-by-bit mirror: $11111011$ — seven HIGH lines and one LOW line, the LOW being $D_5$.',
    'Check the count: eight outputs, exactly one LOW — the one-cold law holds row by row, and the engine verified the mirror on all 8 input rows.',
    'Hence the sentence every datasheet reader must own: a NAND-built decoder announces its selection with a zero, and every collector you hang on its outputs must be chosen with that polarity in mind.',
  ], answer: 'Input 101 → one-cold word 11111011 (D5 LOW, seven HIGH).' },
  { kind: 'para', text: 'The polarity choice has one beautiful consequence, and it is De Morgan\u2019s from chapter 2.4 wearing working clothes. Suppose you realize a function from a one-cold decoder by collecting the selected outputs in a NAND gate instead of an OR gate. The NAND computes $\\overline{\\overline{m_{i_1}} \\cdot \\overline{m_{i_2}} \\cdots}$ — which by De Morgan is $m_{i_1} + m_{i_2} + \\cdots$, exactly the sum of minterms you wanted. The double inversion cancels: the minterm-generator law survives the polarity flip with its collector gate renamed (OR for AND-built parts, NAND for NAND-built ones). The factory\u2019s cheapest gate turns out to be exactly the collector the law wants. That is not luck; it is a large part of WHY the catalogue ships NAND-built decoders.' },
  { kind: 'para', text: 'One more terminal group appears on real packages, and it will matter twice in this lesson: the **enable** (or strobe) input. An enabled decoder ANDs one extra bit into every output gate: with enable $E$, the outputs read $Y_i = E \\cdot m_i$ — a pure one-hot decode when $E = 1$, and an all-silent part when $E = 0$. The engine pinned this enable law on all 4 rows of $(E, s_1, s_0)$ with the data case pinned separately. On NAND-built parts the enable is often wired so that the sleeping state is all-HIGH — the same silence, in the one-cold polarity. Name the two uses now: first, a bus of several parts where exactly one chip may speak at a time (the enable is the chip-select); second — the next section\u2019s subject — the enable is the seam along which small decoders grow into big ones.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the inversion cancels across the collector', text: 'AND-built decoder + OR collector = NAND-built decoder + NAND collector. Both realize $\\Sigma m(\\text{taps})$; the two complementations (one at each decoder output, one at the collector) cancel by De Morgan. When you meet a catalogued one-cold part in a schematic, do not re-invert its outputs in your head — swap the collector gate instead. The GATE exam loves this one: given a one-cold decoder wired to a NAND collector, the function is still the plain minterm sum of the wired taps.' },
  { kind: 'heading', text: 'Expanding decoders: the enable as the growth seam' },
  { kind: 'para', text: 'Catalogue parts come in fixed widths, and sooner or later a design needs a decoder wider than any package sold. The brute answer — build the wide decoder from scratch — collides with a wall chapter 3 already taught you to price: a 4-to-16 decoder needs sixteen 4-input AND gates, a 6-to-64 needs sixty-four 6-input gates, and wide fan-in is expensive silicon. The catalogue answer is composition: enabled narrow decoders grow into wide ones along the enable seam, and the composition preserves the one-hot law exactly. This is the first industrial trick of the chapter, and every later block (muxes, ROMs, memory arrays) reuses it.' },
  { kind: 'para', text: 'The smallest step already shows the whole pattern. Two enabled 2-to-4 decoders compose into a 3-to-8: the high bit $x$ drives the upper half\u2019s enable directly and the lower half\u2019s enable through an inverter (or through the package\u2019s complemented-enable pin), while the low bits $y, z$ are wired in parallel to BOTH halves. When $x = 0$ the lower half decodes and the upper half sleeps; when $x = 1$ the roles swap. Eight outputs, $D_0$ through $D_7$, and the engine verified the composition one-hot on all 8 rows with $D_i = m_i(x, y, z)$ — the made-from-parts decoder is INDISTINGUISHABLE from the monolith at its terminals. That sentence is the whole engineering point: composition that preserves the law lets you reason about the big circuit as if it were one part.' },
  { kind: 'figure', caption: 'The expander tree\u2019s first step: two enabled 2-to-4 halves share the low bits y, z; the high bit x drives the enables in opposite polarity (the bubble marks the complemented enable). Verified one-hot on all 8 rows.', svg: dld51ExpanderTreeSvg() },
  { kind: 'para', text: 'The tree keeps growing by the same move. A 4-to-16 decoder composes as one 2-to-4 decoding the top two bits into four one-hot row-selects, each row-select enabling one of four parallel 2-to-4 halves that decode the low two bits — the engine verified all 16 rows one-hot, $D_i = m_i$ throughout. In general, $2^k$ enabled blocks of width $n$ grow a decoder to $n + k$ inputs, one select level per extra variable. The price is honest and small: one extra enable-stage delay on the critical path, one more package type, and the wiring of the shared low rails. The gain is the economics this chapter was built on: you never buy or build a 16-input AND gate; you buy five narrow parts and let the enables do the addressing. The L3 exercise walks the same arithmetic at 6-to-64 scale, and the memory chapter will show the identical pattern wearing its industrial name — chip-select.' },
  { kind: 'list', items: [
    'Composition law 1: enabled halves in complement-polarity enables preserve one-hotness — at most one half is awake, and inside it at most one line is high.',
    'Composition law 2: one select level per extra variable — $2^k$ blocks grow the address by $k$ bits, top bits down to the enables, low bits shared.',
    'Composition law 3: the minterm identity survives — $D_i$ of the composed decoder is exactly $m_i$ of all the inputs, so everything built on the one-hot law (the next section) applies unchanged.',
  ] },
]

// ==================== seat 51 — part-dld51-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.1 — part B (sections 3-4): decoders realize logic; the BCD-to-decimal
// decoder. CS RUN 25 orchestrator-solo.
// ---------------------------------------------------------------------------

export function dld51ParityOrSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 491 330" role="img" aria-label="A 3-to-8 decoder whose outputs D1, D2, D4 and D7 feed one OR gate, realizing the odd-parity function f equals x XOR y XOR z">`
  // decoder body
  s += `<rect x="30" y="40" width="130" height="250" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="95" y="30" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>3-to-8 decoder</text>`
  s += `<text x="95" y="172" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>one minterm</text>`
  s += `<text x="95" y="188" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>per output</text>`
  // inputs
  const ins: Array<[string, number]> = [['x', 78], ['y', 165], ['z', 252]]
  for (const [name, y] of ins) {
    s += `<line x1="8" y1="${y}" x2="30" y2="${y}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<circle cx="30" cy="${y}" r="3" fill="${ink}"></circle>`
    s += `<text x="12" y="${y - 8}" font-size="13" fill="${ink}" ${halo}>${name}</text>`
  }
  // eight taps; hot set 1,2,4,7
  const minterm = ['x′y′z′', 'x′y′z', 'x′yz′', 'x′yz', 'xy′z′', 'xy′z', 'xyz′', 'xyz']
  const hot = new Set([1, 2, 4, 7])
  for (let i = 0; i < 8; i++) {
    const y = 58 + i * 33
    const isHot = hot.has(i)
    if (isHot) {
      s += `<rect x="160" y="${y - 12}" width="88" height="24" rx="5" fill="${accent2}" fill-opacity="0.13"></rect>`
    }
    s += `<circle cx="160" cy="${y}" r="3.2" fill="${isHot ? accent2 : muted}"></circle>`
    s += `<text x="170" y="${y + 4}" font-size="11" fill="${isHot ? accent2 : ink}" ${halo}>D${i} = ${minterm[i]}</text>`
    if (isHot) {
      s += `<line x1="248" y1="${y}" x2="300" y2="165" stroke="${accent2}" stroke-width="1.7"></line>`
    } else {
      s += `<line x1="248" y1="${y}" x2="262" y2="${y}" stroke="${muted}" stroke-width="1.0" stroke-dasharray="2 3"></line>`
    }
  }
  // OR gate
  s += `<path d="M300 132 Q 322 165 300 198 Q 334 198 360 165 Q 334 132 300 132 Z" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.7"></path>`
  s += `<text x="318" y="169" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="360" y1="165" x2="408" y2="165" stroke="${success}" stroke-width="1.7"></line>`
  s += `<text x="412" y="158" font-size="12.5" fill="${success}" ${halo}>f</text>`
  s += `<text x="380" y="240" font-size="12" fill="${ink}" ${halo}>f = x ⊕ y ⊕ z</text>`
  s += `<text x="380" y="258" font-size="11" fill="${muted}" ${halo}>(odd parity, Σm 1,2,4,7)</text>`
  s += `</svg>`
  return s
}

export function dld51BcdCoverGridSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 460 415" role="img" aria-label="A four-variable K-map style grid for w x y z showing the ten valid BCD cells labelled D0 to D9 and six don't-care cells marked X, with the two-literal covers wz-prime and wz highlighted">`
  const cell = 72
  const x0 = 108
  const y0 = 66
  // column headers yz and row headers wx (Gray order 00 01 11 10)
  const cols = ['00', '01', '11', '10']
  const rows = ['00', '01', '11', '10']
  s += `<text x="${x0 + 2 * cell + cell / 2}" y="34" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>yz</text>`
  s += `<text x="52" y="${y0 + 2 * cell + cell / 2}" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>wx</text>`
  for (let c = 0; c < 4; c++) {
    s += `<text x="${x0 + c * cell + cell / 2}" y="58" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${cols[c]}</text>`
  }
  for (let r = 0; r < 4; r++) {
    s += `<text x="${x0 - 26}" y="${y0 + r * cell + cell / 2 + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${rows[r]}</text>`
  }
  // cell values: row-major over wx = 00,01,11,10 ; col yz = 00,01,11,10
  const labels = [
    ['D0', 'D1', 'D3', 'D2'],
    ['D4', 'D5', 'D7', 'D6'],
    ['X', 'X', 'X', 'X'],
    ['D8', 'D9', 'X', 'X'],
  ]
  const highlight = new Set(['D8', 'D9'])
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = labels[r][c]
      const cx = x0 + c * cell
      const cy = y0 + r * cell
      const isDC = v === 'X'
      const isHot = highlight.has(v)
      if (isHot) {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${accent2}" fill-opacity="0.14"></rect>`
      } else if (isDC) {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${warn}" fill-opacity="0.07"></rect>`
      } else {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${accent}" fill-opacity="0.05"></rect>`
      }
      s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="none" stroke="${muted}" stroke-width="1.0"></rect>`
      const color = isDC ? warn : (isHot ? accent2 : ink)
      const size = isDC ? 14 : 12.5
      s += `<text x="${cx + cell / 2}" y="${cy + cell / 2 + 5}" text-anchor="middle" font-size="${size}" fill="${color}" ${halo}>${v}</text>`
    }
  }
  s += `<text x="${x0 + 2 * cell}" y="${y0 + 4 * cell + 34}" font-size="12" fill="${accent2}" ${halo}>D8 = wz′ · D9 = wz — two-literal wins</text>`
  s += `<text x="${x0 + 2 * cell}" y="${y0 + 4 * cell + 52}" font-size="11" fill="${warn}" ${halo}>six X cells: the invalid BCD patterns 10-15</text>`
  s += `</svg>`
  return s
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'Decoders realize logic: the minterm-generator law' },
  { kind: 'para', text: 'Here is the payoff for building a one-hot minterm factory. Chapter 2 proved that every Boolean function is a sum of minterms — chapter 3 then taught you to SHRINK that sum before building it. The decoder offers a different trade: skip the shrinking and let the factory generate every minterm for you. A decoder with $n$ inputs plus one OR gate implements ANY function of $n$ variables: wire the decoder outputs whose minterms appear in the function into one OR gate, and leave the rest unconnected. The decoder does the generating; the OR gate does the choosing.' },
  { kind: 'para', text: 'Our worked flagship is the parity function itself — the circuit you already met twice: chapter 1.5 used parity for error detection and chapter 4.5 censused the odd functions of three variables. The odd-parity function of $x, y, z$ is $f = x \\oplus y \\oplus z$, and its minterm list is $\\Sigma m(1, 2, 4, 7)$: the four patterns carrying an odd number of ones. So the decoder build needs exactly four wires: $D_1, D_2, D_4, D_7$ into one OR gate. The engine verified the composition on all 8 rows — the OR over those four taps equals $x \\oplus y \\oplus z$ everywhere — which is a satisfying sentence: the XOR family from 4.5 is also a catalogue purchase.' },
  { kind: 'figure', caption: 'The decoder + OR realization of f = Σm(1,2,4,7) = x ⊕ y ⊕ z. The decoder generates all eight minterms; the OR gate collects the four the function needs. Verified on all 8 input rows.', svg: dld51ParityOrSvg() },
  { kind: 'example', title: 'Illustration 3. Verify one row of the parity build', steps: [
    'Take the input row $xyz = 101$ and evaluate the target function first: $1 \\oplus 0 \\oplus 1 = 0$, so $f$ must be 0 — two ones, even parity.',
    'Now walk the hardware: the decoder is one-hot on $D_5$ (Illustration 1 traced exactly this row), and $D_5$ is NOT among the taps wired to the OR gate.',
    'So, the OR gate reads four zeros — from $D_1, D_2, D_4, D_7$, all low on this row — and outputs 0.',
    'Check against the target: hardware 0, algebra 0. Agree.',
    'Hence the build is faithful on this row; the engine repeated the argument for all 8 rows and the two columns agree everywhere.',
  ], answer: 'Row 101: D5 high but unwired → OR output 0 = even parity. Faithful.' },
  { kind: 'para', text: 'The honest cost accounting: this construction never shrinks anything. It needs one decoder of $n$ inputs plus one OR gate per output function, no matter how simple the function is — parity of three variables costs eight minterm gates plus one OR, where chapter 3\'s map would have handed you four two-literal product terms and no decoder at all. The construction earns its keep elsewhere: when a function is already expressed as a minterm list (a truth table you were handed, not derived), when several functions share the SAME decoder (one fabric, many OR gates), or when the map method would take longer than wiring the taps. Chapter 3\'s craft and this section\'s craft are alternatives, not rivals — and the rest of the chapter is largely about what happens when you let the factory draw the OR plane too.' },
  { kind: 'heading', text: 'A second flagship: the full adder as two catalogue purchases' },
  { kind: 'para', text: 'One flagship proves the law; a second proves it was not a fluke. Open chapter 4.2\'s most-honest circuit — the full adder — and read it as a minterm list instead of as gates. The sum output is 1 on exactly the odd-weight rows $\Sigma m(1, 2, 4, 7)$ — the parity function this section already bought. The carry output is 1 on exactly the majority rows $\Sigma m(3, 5, 6, 7)$ — the patterns where two or more of $x, y, z$ are 1, the same census as the majority/voter function chapter 4.1 used as its design flagship. So the ENTIRE full adder is one 3-to-8 decoder plus two OR gates: one collector wired to the odd taps, one to the majority taps. The engine verified both collectors on all 8 rows — sum and carry both faithful.' },
  { kind: 'para', text: 'Price the purchase honestly, both ways. The hand-built XOR-form full adder of chapter 4.2 cost two XOR, two AND and one OR — five gates, and it existed because the XOR form shares its two half-sums. The catalogue form pays one decoder package and two collectors — more raw gates, and at ONE adder the hand build wins. But turn the crank once more: a machine that needs sum, carry, AND parity, AND any other three-variable function at the same time wires them ALL to the one decoder — one fabric, many collectors, and the marginal cost of each new function is a handful of wires. That is the exact economy the ROM will industrialize in 5.4: buy the minterm factory once, programme the collectors. Chapter 4\'s circuits were built to be optimal alone; this chapter\'s circuits are built to share.' },
  { kind: 'example', title: 'Illustration 4. Verify the carry collector on row 110', steps: [
    'Take the input row $xyz = 110$ and evaluate both target outputs first: two ones, so sum $= 0$ (even) and carry $= 1$ (a majority of two).',
    'Now walk the hardware: the decoder is one-hot on $D_6$ (index $110_2 = 6$).',
    'So, the sum collector — wired to $D_1, D_2, D_4, D_7$ — reads four LOW lines and outputs 0. Faithful on this row.',
    'Check the carry collector — wired to $D_3, D_5, D_6, D_7$: it reads $D_6$ HIGH and outputs 1. Faithful again.',
    'Hence one row, two collectors, both correct; the engine repeated the walk on all 8 rows for both outputs — the full adder is a catalogue purchase twice over.',
  ], answer: 'Row 110: sum collector reads no wired taps → 0; carry collector reads D6 → 1. Both faithful.' },
  { kind: 'para', text: 'There is one more way to shrink the second flagship, and it previews the whole next lesson. The carry collector taps $D_3, D_5, D_6, D_7$ — but look at those minterms in pairs: 3 and 7 differ only in $y$, 5 and 7 differ only in $x$, and 6 stands alone with 7 on the $z = 1$ rail. A first-stage OR pair ($D_3 + D_7$, $D_5 + D_7$) shows the pattern the multiplexer will industrialize: when several minterms share a constant suffix, a smaller decode selects the family and a residual term finishes the job. Chapter 5.2 turns that observation into a machine — the mux residual method, where the decoder\'s job shrinks to one data line per residual. Nothing here is wasted; every construction in this chapter is the next one wearing a smaller size.' },
  { kind: 'heading', text: 'The BCD-to-decimal decoder: don\'t-cares at the factory' },
  { kind: 'para', text: 'The most-used decoder in a decimal-facing machine is one you would never build at full width: a 4-to-16 decoder for the BCD code (chapter 1.6\'s digit-per-cell code) is wasteful, because a BCD digit only ever occupies ten of the sixteen patterns. A **BCD-to-decimal decoder** has four inputs and exactly ten outputs $D_0$ through $D_9$, one per decimal digit — and the six patterns $1010$ through $1111$ (values 10 through 15) are **don\'t-care conditions**, the same six invalid cells CF chapter 3 counted as permanent waste and chapter 3.4 taught you to exploit on maps.' },
  { kind: 'para', text: 'The engine derived our own minimal covers for all ten outputs, using the six invalid patterns as free material. The pinned table: $D_0 = w′x′y′z′$, $D_1 = w′x′y′z$, $D_2 = x′yz′$, $D_3 = x′yz$, $D_4 = xy′z′$, $D_5 = xy′z$, $D_6 = xyz′$, $D_7 = xyz$, $D_8 = wz′$, $D_9 = wz$. Read the shape of that table before you memorize it. The middle digits 2 through 7 each drop exactly one literal (their highest bit position is free — $x′yz′$ instead of $w′x′yz′$), because their invalid neighbours can absorb the slack. The bottom pair gets the dramatic win: $D_8$ needs only $wz′$ and $D_9$ only $wz$ — two literals each, because whole GROUPS of invalid cells join their covers. And $D_0, D_1$ cannot shrink at all: no invalid cell is adjacent to them.' },
  { kind: 'table', caption: 'BCD-to-decimal decoder — the ten engine-derived minimal covers (don\'t-cares used where legal)', head: ['Output', 'Cover', 'Literals'], rows: [
    ['D0', 'w′x′y′z′', '4'],
    ['D1', 'w′x′y′z', '4'],
    ['D2', 'x′yz′', '3'],
    ['D3', 'x′yz', '3'],
    ['D4', 'xy′z′', '3'],
    ['D5', 'xy′z', '3'],
    ['D6', 'xyz′', '3'],
    ['D7', 'xyz', '3'],
    ['D8', 'wz′', '2'],
    ['D9', 'wz', '2'],
  ] },
  { kind: 'figure', caption: 'The BCD space as a four-variable grid: ten valid digit cells D0–D9 and the six invalid cells (X, values 10–15) used as don\'t-cares. The highlighted bottom pair shows the two-literal wins D8 = wz′ and D9 = wz.', svg: dld51BcdCoverGridSvg() },
  { kind: 'example', title: 'Illustration 5. Why D9 = wz is legal', steps: [
    'Take the claim $D_9 = wz$ — two literals — and ask what cells it covers in the 16-cell BCD space.',
    'Now expand: $wz$ covers all four patterns with $w = 1, z = 1$: values $1001$ (9), $1011$ (11), $1101$ (13), $1111$ (15).',
    'Check the legality: value 9 is the digit cell D9 (must be covered), and 11, 13, 15 are invalid don\'t-cares (free to cover). No VALID cell other than 9 is covered.',
    'Hence the cover is legal — every valid cell\'s output still reads correctly, and the two saved literals are real gate inputs the factory never has to wire.',
  ], answer: 'D9 = wz covers 9, 11, 13, 15; only 9 is valid — legal, two literals.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the risk you accepted with the don\'t-cares', text: 'Every minimized cover above is built on a promise: the six invalid patterns NEVER occur, because valid BCD hardware never drives them. If a malfunction ever drives input $1011$ onto this decoder, the minimized outputs will not read "invalid" — they will read whatever the covers happen to say ($D_9$ would fire, since $1011$ sits inside $wz$). The unminimized 4-literal covers would leave all ten outputs silent, which is a diagnosable state. The designer owns this choice: minimum literals versus fail-silent behaviour. Real catalogued parts are usually minimized — the data sheet assumes valid inputs — but an honest engineer knows which promise the circuit is living on.' },
  { kind: 'heading', text: 'Walking all ten covers on the grid' },
  { kind: 'para', text: 'The covers table and the grid figure deserve one slow walk, digit by digit, because the pattern of WHICH covers shrank is itself the lesson. Start at the top of the grid, where nothing can be saved. $D_0$ covers only $0000$ and $D_1$ only $0001$: each still needs all four literals, because every direction you might expand — dropping any one literal — walks the cover onto a VALID neighbour ($0000$\'s four neighbours are $D_1$, $D_2$, $D_4$ and $D_8$, all real digits). The engine proved this by brute force: no three-literal cover of $D_0$ or $D_1$ exists that stays inside the care set. The top rows of the grid are isolated digit cells surrounded entirely by other digit cells.' },
  { kind: 'para', text: 'The middle band saves exactly one literal each, and always the SAME literal — the $w$ that the BCD code never exercises there. $D_2$ covers $0010$ and absorbs the invalid $1010$; $D_3$ covers $0011$ and absorbs $1011$; $D_4$ absorbs $1100$; $D_5$ absorbs $1101$; $D_6$ absorbs $1110$; $D_7$ absorbs $1111$. Read those absorptions against the grid figure: each middle digit sits directly below (or beside) its $w = 1$ mirror cell, which is invalid, so the cover steps into the mirror and drops the $w$ literal. Six covers, six absorbed cells, one saved literal each.' },
  { kind: 'para', text: 'The bottom band is where the don\'t-cares compound. $D_8 = wz′$ covers $1000$ and absorbs THREE invalid cells — $1010$, $1100$, $1110$ — the whole $w=1, z=0$ column of the invalid region; $D_9 = wz$ likewise absorbs $1011$, $1101$, $1111$. Each bottom cover steps TWO variables wide into invalid territory, which is why they pay only two literals. And here is the census the engine adds: every invalid cell is claimed EXACTLY TWICE across the ten covers — $1010$ by $D_2$ and $D_8$, $1011$ by $D_3$ and $D_9$, and so on down the table. Overlap on don\'t-cares is free — two outputs may exploit the same freedom without ever disagreeing on a valid input — and the literal ledger closes at $4 + 4 + 6 \times 3 + 2 + 2 = 30$ literals against the unminimized $40$: the six X cells bought a $25\%$ discount on the whole decoder.' },
  { kind: 'table', caption: 'The absorption ledger — what each cover claims, what it absorbs, and the literal price (engine-verified on all 16 cells).', head: ['Output', 'Cover', 'Valid cell claimed', 'Invalid cells absorbed', 'Literals'], rows: [
    ['D0', 'w′x′y′z′', '0000', 'none', '4'],
    ['D1', 'w′x′y′z', '0001', 'none', '4'],
    ['D2', 'x′yz′', '0010', '1010', '3'],
    ['D3', 'x′yz', '0011', '1011', '3'],
    ['D4', 'xy′z′', '0100', '1100', '3'],
    ['D5', 'xy′z', '0101', '1101', '3'],
    ['D6', 'xyz′', '0110', '1110', '3'],
    ['D7', 'xyz', '0111', '1111', '3'],
    ['D8', 'wz′', '1000', '1010, 1100, 1110', '2'],
    ['D9', 'wz', '1001', '1011, 1101, 1111', '2'],
  ] },
]

// ==================== seat 51 — part-dld51-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.1 — part C (sections 5-7 + quiz + exercises). CS RUN 25 orchestrator-solo.
// ---------------------------------------------------------------------------

export function dld51PriorityEncSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 260" role="img" aria-label="A 4-to-2 priority encoder with valid bit V: inputs D0 to D3 feed OR gates producing x1 equals D2 plus D3, x0 equals D3 plus D1 and not D2, and V equals the OR of all inputs">`
  // four input lines
  const names = ['D0', 'D1', 'D2', 'D3']
  for (let i = 0; i < 4; i++) {
    const y = 50 + i * 52
    const hot = i === 2
    s += `<line x1="10" y1="${y}" x2="60" y2="${y}" stroke="${hot ? accent2 : muted}" stroke-width="1.7"></line>`
    s += `<text x="12" y="${y - 8}" font-size="12.5" fill="${hot ? accent2 : ink}" ${halo}>${names[i]}</text>`
    s += `<circle cx="60" cy="${y}" r="3.2" fill="${hot ? accent2 : muted}"></circle>`
  }
  s += `<text x="66" y="240" font-size="11" fill="${muted}" ${halo}>witness: D2 and D0 high → output 10 (D2 wins)</text>`
  // x1 = D2 + D3 (OR gate at y=128)
  s += `<rect x="150" y="112" width="110" height="34" rx="6" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="205" y="133" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>x₁ = D2 + D3</text>`
  s += `<line x1="60" y1="154" x2="150" y2="134" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="150" y2="124" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="260" y1="129" x2="320" y2="129" stroke="${success}" stroke-width="1.5"></line>`
  s += `<text x="326" y="133" font-size="12.5" fill="${success}" ${halo}>x₁</text>`
  // x0 = D3 + D1·D2' (AND then OR, y=190)
  s += `<rect x="110" y="176" width="70" height="28" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="145" y="194" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>D1·D2′</text>`
  s += `<line x1="60" y1="102" x2="110" y2="186" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="110" y2="196" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<rect x="210" y="172" width="106" height="34" rx="6" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="263" y="193" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>x₀ = D3 + (D1·D2′)</text>`
  s += `<line x1="180" y1="190" x2="210" y2="190" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="210" y2="182" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="316" y1="189" x2="368" y2="189" stroke="${success}" stroke-width="1.5"></line>`
  s += `<text x="374" y="193" font-size="12.5" fill="${success}" ${halo}>x₀</text>`
  // V gate
  s += `<rect x="150" y="28" width="110" height="30" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="205" y="47" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>V = D0+D1+D2+D3</text>`
  for (let i = 0; i < 4; i++) {
    const y = 50 + i * 52
    s += `<line x1="60" y1="${y}" x2="150" y2="${i === 0 ? 43 : 50}" stroke="${muted}" stroke-width="1.0" stroke-dasharray="3 3"></line>`
  }
  s += `<line x1="260" y1="43" x2="320" y2="43" stroke="${accent}" stroke-width="1.5"></line>`
  s += `<text x="326" y="47" font-size="12.5" fill="${accent}" ${halo}>V</text>`
  s += `</svg>`
  return s
}

export function dld51DemuxEquivalenceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 240" role="img" aria-label="Left: a 1-to-4 demultiplexer routing data D to one of four outputs selected by s1 s0. Right: the same behaviour drawn as a decoder whose enable input carries D. An equals sign sits between the panels.">`
  // left panel: demux
  s += `<rect x="30" y="60" width="120" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="90" y="50" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1-to-4 demux</text>`
  s += `<line x1="8" y1="120" x2="30" y2="120" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="10" y="112" font-size="12.5" fill="${accent2}" ${halo}>D</text>`
  s += `<text x="76" y="118" font-size="11" fill="${muted}" ${halo}>data</text>`
  for (let i = 0; i < 4; i++) {
    const y = 76 + i * 30
    s += `<line x1="150" y1="${y}" x2="190" y2="${y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<text x="196" y="${y + 4}" font-size="12" fill="${ink}" ${halo}>Y${i} = D·m${i}</text>`
    s += `<circle cx="150" cy="${y}" r="3" fill="${i === 2 ? accent2 : muted}"></circle>`
  }
  s += `<line x1="8" y1="200" x2="30" y2="200" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="10" y="192" font-size="11" fill="${ink}" ${halo}>s₁ s₀</text>`
  // equals
  s += `<text x="264" y="128" text-anchor="middle" font-size="26" fill="${ink}" ${halo}>=</text>`
  // right panel: decoder with enable
  s += `<rect x="300" y="60" width="120" height="120" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="360" y="50" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>2-to-4 decoder</text>`
  s += `<line x1="278" y1="120" x2="300" y2="120" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="282" y="112" font-size="12.5" fill="${accent2}" ${halo}>E ≡ D</text>`
  s += `<text x="346" y="118" font-size="11" fill="${muted}" ${halo}>enable</text>`
  for (let i = 0; i < 4; i++) {
    const y = 76 + i * 30
    s += `<line x1="420" y1="${y}" x2="452" y2="${y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<text x="424" y="${y - 6}" font-size="11.5" fill="${ink}" ${halo}>D${i}</text>`
  }
  s += `<line x1="278" y1="200" x2="300" y2="200" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="280" y="192" font-size="11" fill="${ink}" ${halo}>s₁ s₀</text>`
  s += `<text x="240" y="228" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>Yᵢ = D·mᵢ(s₁,s₀) on all 8 rows — engine-pinned</text>`
  s += `</svg>`
  return s
}

export function dld51PriorityTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 420" role="img" aria-label="The 16-row priority encoder decision strip: for each input pattern the outputs x1 x0 V show the highest set bit index and the valid bit">`
  s += `<text x="235" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4-to-2 priority encoder — all 16 rows</text>`
  // header
  const heads = ['D3', 'D2', 'D1', 'D0', '|', 'x₁', 'x₀', 'V']
  const hx = [70, 110, 150, 190, 222, 268, 308, 348]
  for (let c = 0; c < 8; c++) {
    s += `<text x="${hx[c]}" y="52" text-anchor="middle" font-size="12" fill="${c === 4 ? muted : ink}" ${halo}>${heads[c]}</text>`
  }
  s += `<line x1="30" y1="60" x2="380" y2="60" stroke="${muted}" stroke-width="1.2"></line>`
  // 16 rows: D3 D2 D1 D0 from 0000 to 1111
  for (let n = 0; n < 16; n++) {
    const y = 78 + n * 20
    const D3 = (n >> 3) & 1, D2 = (n >> 2) & 1, D1 = (n >> 1) & 1, D0 = n & 1
    let x1, x0, v
    if (n === 0) { x1 = 0; x0 = 0; v = 0 }
    else {
      const hi = D3 ? 3 : D2 ? 2 : D1 ? 1 : 0
      x1 = (D2 | D3) ? 1 : 0
      x0 = (D3 | (D1 & (1 - D2))) ? 1 : 0
      v = 1
      if (hi === n - n) { /* noop for lint */ }
    }
    const bits = [D3, D2, D1, D0]
    const anyHigh = n > 0
    const outs = [x1, x0, v]
    for (let c = 0; c < 4; c++) {
      const col = bits[c] === 1 && anyHigh ? accent2 : muted
      s += `<text x="${hx[c]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${col}" ${halo}>${bits[c]}</text>`
    }
    s += `<text x="${hx[4]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>|</text>`
    for (let c = 0; c < 3; c++) {
      const col = anyHigh && outs[c] === 1 ? accent : muted
      s += `<text x="${hx[5 + c]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${col}" ${halo}>${outs[c]}</text>`
    }
  }
  s += `<line x1="30" y1="392" x2="380" y2="392" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<text x="30" y="410" font-size="11" fill="${muted}" ${halo}>x₁ = D2+D3 · x₀ = D3+D1·D2′ · V = D0+D1+D2+D3 — engine-verified 16/16</text>`
  s += `</svg>`
  return s
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'Encoders: the inverse device' },
  { kind: 'para', text: 'Run the decoder backwards and you get an **encoder**: $2^n$ input lines (or fewer) carrying a one-hot pattern, and $n$ output lines spelling the index of the high input in binary. The textbook example is the octal-to-binary encoder — eight inputs $D_0..D_7$, three outputs $x, y, z$ — and its gate pattern is pure OR: $x = D_4 + D_5 + D_6 + D_7$, $y = D_2 + D_3 + D_6 + D_7$, $z = D_1 + D_3 + D_5 + D_7$. Each output bit is 1 exactly when the input index has that bit set, so each OR gate collects the input lines whose index contains it. Notice $D_0$ wires to nothing: input $D_0$ means index 0, and the all-zeros output already says 0.' },
  { kind: 'para', text: 'The simple encoder carries two honest defects, and both matter more than they look. First, the all-zeros ambiguity: when NO input is high the output is $000$, exactly what $D_0$ alone produces — so the output cannot distinguish "input zero" from "no input at all". Second, the one-hot assumption: the circuit has meaning only when exactly one input is high; with two inputs high at once (say $D_2$ and $D_5$), the OR equations just OR the bits together and the output $101$ is not the encoding of anything anyone asked for. Eight inputs mean $2^8 = 256$ possible input patterns, and only eight of them are meaningful — 248 don\'t-cares, a far worse ratio than the BCD decoder\'s six.' },
  { kind: 'para', text: 'The **priority encoder** repairs both defects at once. It accepts the messy reality that several inputs may be high and encodes the HIGHEST-PRIORITY one — the highest-indexed high input — and it adds a valid bit $V$ that is 1 exactly when any input is high, killing the all-zeros ambiguity. Our 4-to-2 version, engine-verified on all 16 input rows: $x_1 = D_2 + D_3$ (the high output bit fires for indices 2 and 3), $x_0 = D_3 + D_1 \\cdot D_2′$ (the low bit fires on index 3, or on index 1 when $D_2$ is silent — because $D_2$ would out-prioritize $D_1$), and $V = D_0 + D_1 + D_2 + D_3$. Witness row: $D_2$ and $D_0$ high together → output $10$, index 2 — $D_2$ wins, $D_0$ is swallowed, and the OR equations deliver exactly that.' },
  { kind: 'figure', caption: 'The 4-to-2 priority encoder with valid bit: x₁ = D2+D3, x₀ = D3 + D1·D2′, V = D0+D1+D2+D3. The annotated witness shows D2 beating D0. Engine-verified on all 16 input rows.', svg: dld51PriorityEncSvg() },
  { kind: 'heading', text: 'Deriving the priority equations, not just stating them' },
  { kind: 'para', text: 'The equations above deserve their derivation, because the derivation is where priority actually lives. Start with the semantics, stated as a definition rather than a table: the priority encoder reports the INDEX of the highest high input — and it must say so on every one of the 16 input patterns, because unlike the simple encoder\'s 248 meaningless rows, the multi-hot rows here are not don\'t-cares. They are the entire point: $D_2$ and $D_0$ high together MEANS index 2, by definition. The valid bit is the easy output: $V = D_0 + D_1 + D_2 + D_3$, 1 exactly when any input is high, killing the all-zeros ambiguity in one OR gate. The index bits take the priority discipline, and the low bit $x_0$ is where the machinery hides.' },
  { kind: 'derivation', title: 'From the priority law to x₀ = D₃ + D₁·D₂′', statement: 'The low output bit must be 1 exactly when the highest high input has index 1 or 3 — the odd indices of {0, 1, 2, 3}. Build that condition honestly.', steps: [
    { label: 'Case 3 — the top of the order', formula: 'D₃ → x₀ = 1', explanation: 'If D₃ is high, the highest index is 3, which is odd, so x₀ fires. No guard is needed: 3 outranks every other input, so no other line can change the verdict.' },
    { label: 'Case 1 — the guarded case', formula: 'D₁ · D₂′ · D₃′ → x₀ = 1', explanation: 'If D₁ is high, the answer is 1 ONLY while nothing stronger is present: D₃ must be silent (else the index is 3) and D₂ must be silent (else index 2 outranks index 1). Two guard literals ride along.' },
    { label: 'Absorb the redundant guard', formula: 'D₃ + D₁·D₂′·D₃′ = D₃ + D₁·D₂′', explanation: 'When D₃ is high, the term D₁·D₂′ may also be high — and x₀ SHOULD be high, because index 3 is odd. The D₃′ guard is absorbed by the identity A + A′B = A + B from chapter 2, leaving two product terms.' },
    { label: 'Locate the priority mechanism', formula: 'D₂ high ⇒ D₂′ = 0 ⇒ D₁ swallowed', explanation: 'The single literal D₂′ is where priority physically lives: when D₂ is high it strangles D₁\'s contribution, so a simultaneous D₂ and D₁ read as index 2, never as a spurious 3.' },
  ], result: 'x₀ = D₃ + D₁·D₂′ — the priority discipline in two product terms, engine-verified on all 16 input rows.' },
  { kind: 'para', text: 'The high bit now falls out of the same reading: $x_1 = D_2 + D_3$, because $x_1$ is 1 exactly when the highest index is 2 or 3 — and since those are the TOP two indices, nothing can outrank them and no guard is ever needed. Priority guards only exist BELOW the strongest claim; the top of the order rides free. Note honestly what we did and did not derive: at width 4 the guards are one literal deep. At width 8 (the 74148\'s shape) each output bit needs the OR of its own indices PLUS guard terms from every stronger group — the masking compounds one level per bit pair. We leave the 8-to-3 equations to the catalogue, but you now know their shape: the same swallow, repeated upward.' },
  { kind: 'para', text: 'This derivation is also the GATE-exam reading of every priority question you will meet: to find the output, find the HIGHEST high index and read it in binary; V fires unless all inputs are low; and if the question asks which literal makes priority work, the answer is the guard factor — here $D_2′$ — that strangles the weaker claim. Practise on the 16-row strip in the exercises until that reading is a reflex.' },
  { kind: 'para', text: 'The catalogued form is bigger: IC type 74148 is an 8-to-3 priority encoder, the same logic one width up, with the priority and valid-bit machinery built in. Where does a priority encoder earn its living? Anywhere devices compete for one listener: interrupt controllers (eight devices, one CPU, the highest-priority device wins), bus arbitration, and the "which position is the highest set bit" instruction that integer units expose. The device is the honest answer to a question the simple encoder cannot even ask.' },
  { kind: 'heading', text: 'The demultiplexer: a decoder wearing its enable' },
  { kind: 'para', text: 'One more catalogue shape completes the family. A **demultiplexer** is a data router: it takes ONE data line $D$ and steers it to one of $2^n$ output lines, chosen by an $n$-bit select. The 1-to-4 demux\'s output law is $Y_i = D \\cdot m_i(s_1, s_0)$ — output $Y_i$ carries the data when the selects spell $i$, and reads 0 on every other line. The engine pinned this product form on all 8 rows of $(D, s_1, s_0)$.' },
  { kind: 'para', text: 'Now look at that law twice. A decoder outputs $m_i(s_1, s_0)$ — the pure one-hot select. The demux outputs $D \\cdot m_i(s_1, s_0)$ — the one-hot select ANDed with a data line. So a demultiplexer is EXACTLY a decoder whose enable input carries the data: enable high means "decode for real", enable low silences every output. The equivalence is exact, engine-verified, and it is the industrial reason decoder packages carry an enable (or strobe) input at all: the same silicon plays both roles. Enables also chain — several decoders (or muxes, next lesson) with their enables daisy-steered grow a small catalogue part into a big one, which is precisely how a 4×16 decoder was built from two 3×8 parts in the reference census.' },
  { kind: 'figure', caption: 'The demux = decoder + enable equivalence. Left: the 1-to-4 demux routing data D. Right: the same behaviour as a 2-to-4 decoder whose enable carries D. Yᵢ = D·mᵢ(s₁,s₀) pinned on all 8 rows.', svg: dld51DemuxEquivalenceSvg() },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — where this lesson scores', text: 'The Digital Logic paper asks this lesson in three recurring shapes: count-the-ones questions (how many outputs does a decoder/encoder with n lines have — $2^n$ down, $n$ up), priority-encoder truth rows (given two or three inputs high, which index does the output spell — always the HIGHEST; and $V$ fires), and the realization census (a decoder + one OR gate implements $\\Sigma m(...)\\;$ — which taps are wired). All three are one-step arithmetic from the one-hot law: the decoder generates minterms, the encoder inverts it, the priority encoder adds judgement, the demux adds a data rider. Practise the pinned equations until the OR shapes are reflexes: $x_1 = D_2 + D_3$, $x_0 = D_3 + D_1 D_2′$, $V = \\Sigma D$.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 3-to-8 decoder receives input $xyz = 110$. Which output line is high, and what is the state of the other seven?',
      options: [
        'D3 high; the others low, because three inputs always light D3',
        'D6 high; the others low — exactly one output per input row (one-hot), here minterm xyz',
        'D6 high; D3 and D7 also partially high because inputs share gates',
        'All outputs whose minterm contains a 1 are high — three outputs total',
        'D2 high; the decoder inverts its inputs before decoding',
      ],
      answer: 1,
      explain: 'The one-hot law: exactly one output is high per input row, and it is $D_m$ for $m$ the input value — $110_2 = 6$, so $D_6 = xyz$ fires and the other seven read 0 (engine census 8/8). D3 is wrong because $m$ is read as a binary number, not a count of ones; "partially high" contradicts mutual exclusivity (each gate needs ALL its literals true); three outputs high confuses the decoder with the OR realization; and plain catalogued decoders do not invert inputs — the 74138 inverts OUTPUTS, a different thing.',
    },
    {
      q: 'Wire a 3-to-8 decoder\'s outputs $D_1, D_2, D_4, D_7$ into one OR gate. What function of $x, y, z$ comes out?',
      options: [
        'Odd parity $x \\oplus y \\oplus z$ — those four minterms are exactly the odd-weight patterns',
        'The OR function $x + y + z$, since OR gates add',
        'The majority function, because four of eight taps are wired',
        'Even parity, since the unwired taps carry the zeros',
        'The equality function $x \\equiv y \\equiv z$',
      ],
      answer: 0,
      explain: 'Minterms 1 (001), 2 (010), 4 (100), 7 (111) are precisely the patterns with an odd number of ones, and OR over a function\'s minterms realizes the function (engine-verified on all 8 rows) — so the output is $x \\oplus y \\oplus z$. Plain OR of variables would need the taps of minterms 3,5,6,7 instead; majority of three is $\\Sigma m(3,5,6,7)$ — the complement set; even parity is minterms 0,3,5,6 — not the wired set; equality of three bits is only minterm 0 and 7.',
    },
    {
      q: 'In the BCD-to-decimal decoder, which output reduces to just TWO literals, and why is that legal?',
      options: [
        'D0, because zero needs no logic',
        'D5, because five is the middle digit',
        'None: BCD forbids any output below four literals',
        'D8 and D9 — wz′ and wz — because the invalid patterns next to them are don\'t-cares the covers may absorb',
        'All ten, because don\'t-cares apply to every output equally',
      ],
      answer: 3,
      explain: 'The engine-derived covers give $D_8 = wz′$ (covers 8, 10, 12, 14 — only 8 is valid) and $D_9 = wz$ (covers 9, 11, 13, 15 — only 9 is valid): two literals each, legal because every absorbed cell is invalid. D0 and D1 stay at four literals — no invalid cell is adjacent to them; five is not special; BCD says nothing about literal counts; and the don\'t-cares help only outputs whose covers can reach them.',
    },
    {
      q: 'A 4-to-2 priority encoder sees $D_1$ and $D_2$ high simultaneously (nothing else). What are $x_1 x_0$ and $V$?',
      options: [
        '$x_1x_0 = 11$, $V = 1$ — the inputs are OR-ed into a sum',
        '$x_1x_0 = 01$, $V = 1$ — the lower index wins',
        '$x_1x_0 = 10$, $V = 1$ — the highest-priority (highest-index) input wins, so index 2',
        '$x_1x_0 = 00$, $V = 0$ — two inputs at once is an error the encoder reports',
        '$x_1x_0 = 10$, $V = 0$ — priority output but the valid bit only fires for single inputs',
      ],
      answer: 2,
      explain: 'The pinned equations give $x_1 = D_2 + D_3 = 1$ and $x_0 = D_3 + D_1 D_2′ = 0 + 1 \\cdot 0 = 0$ — the $D_2′$ term deliberately swallows $D_1$ when $D_2$ is high — so the output is 10, index 2, the highest-priority high input; $V = D_0+D_1+D_2+D_3 = 1$ (engine-verified on all 16 rows). OR-ing both indices into 11 confuses encoder with adder; lower-index-wins inverts the priority law; the double-input case is precisely what priority encoders are FOR, so no error and $V$ is high.',
    },
    {
      q: 'A 1-to-4 demultiplexer has data $D = 1$ and selects $s_1s_0 = 11$. What are its four outputs $Y_3Y_2Y_1Y_0$?',
      options: [
        '1111 — the data is broadcast to every output',
        '0001 — the data always lands on Y0',
        '0000 — the demux is disabled without an explicit enable line',
        '1100 — the selects split the data across the top half',
        '1000 — Y3 carries the data, the rest read 0: $Y_i = D \\cdot m_i(s_1,s_0)$',
      ],
      answer: 4,
      explain: 'The demux law $Y_i = D \\cdot m_i(s_1, s_0)$ (engine-pinned on all 8 rows) routes $D$ to exactly the selected line: selects 11 name index 3, so $Y_3 = 1 \\cdot 1 = 1$ and $Y_2 = Y_1 = Y_0 = 1 \\cdot 0 = 0$ — output word 1000. Broadcasting confuses demux with a buffer fan-out; the selects, not a fixed line, choose the destination; the enable IS the data here (that is the decoder equivalence), so nothing is disabled; and selects never split data — they choose one gate.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'A decoder has 6 input lines. How many output lines can it drive at most, and how many of those are high at any instant?',
        solution: [
          'Take the one-hot law: $n$ inputs drive up to $2^n$ outputs.',
          'So, $2^6 = 64$ output lines.',
          'Now apply mutual exclusivity: exactly ONE output is high for any input row.',
          'Hence 64 lines, exactly one high — the decoder generates the 64 minterms of its six inputs.',
        ],
        answer: '64 outputs, exactly 1 high at any instant.',
      },
      {
        q: 'An octal-to-binary encoder has $D_5$ high (all other inputs low). What are the outputs $x, y, z$?',
        solution: [
          'Take the pinned equations: $x = D_4+D_5+D_6+D_7$, $y = D_2+D_3+D_6+D_7$, $z = D_1+D_3+D_5+D_7$.',
          'Now substitute $D_5 = 1$, everything else 0: $x = 1$, $y = 0$, $z = 1$.',
          'Check: 5 in binary is $101$ — the outputs spell the index.',
          'Hence $xyz = 101$.',
        ],
        answer: 'x=1, y=0, z=1 (101 = five).',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Build the even-parity function of $x, y, z$ (output 1 when the number of ones is even, i.e. $\\Sigma m(0, 3, 5, 6)$) with a 3-to-8 decoder and ONE OR gate. List the wired taps and verify row $xyz = 011$.',
        solution: [
          'Take the minterm list of even parity: $\\Sigma m(0, 3, 5, 6)$ — the patterns 000, 011, 101, 110.',
          'So, wire decoder outputs $D_0, D_3, D_5, D_6$ into one OR gate; leave $D_1, D_2, D_4, D_7$ unconnected (this is the complement set of Illustration 3\'s odd-parity build — a satisfying symmetry).',
          'Now verify row $xyz = 011$: the decoder is one-hot on $D_3$ (index $011_2 = 3$), and $D_3$ IS wired.',
          'Check: the OR gate reads $0+1+0+0 = 1$; the algebra agrees — two ones, even.',
          'Hence the build realizes even parity; the engine verified the odd build on 8/8 rows and this is its exact mirror.',
        ],
        answer: 'Wired taps D0, D3, D5, D6; row 011 → D3 high → output 1. Correct.',
        figures: [
          { caption: 'The 16-row decision strip of the 4-to-2 priority encoder — read row by row, the output always spells the highest set bit, and V guards the all-zero row.', svg: dld51PriorityTableSvg() },
        ],
      },
      {
        q: 'Using the pinned priority-encoder equations, evaluate $x_1, x_0, V$ for input $D_3 D_2 D_1 D_0 = 0101$ (so $D_2 = 1$ and $D_0 = 1$), and explain in one sentence why the answer is index 2 and not index 0.',
        solution: [
          'Take the equations: $x_1 = D_2 + D_3 = 1 + 0 = 1$.',
          'So, $x_0 = D_3 + D_1 \\cdot D_2′ = 0 + 0 \\cdot 0 = 0$ — the factor $D_2′$ is 0 because $D_2$ is high, so $D_1$\'s contribution is strangled.',
          'Now $V = D_0 + D_1 + D_2 + D_3 = 1 + 0 + 1 + 0 = 1$.',
          'Check against the witness row of the figure: inputs with $D_2$ and $D_0$ high read $x_1x_0 = 10$, $V = 1$.',
          'Hence output 10 with $V = 1$: index 2 wins because priority means the HIGHEST high index — $D_0$ is simply not consulted when a higher-priority line is high.',
        ],
        answer: 'x₁=1, x₀=0, V=1 — index 2 (D0 swallowed by priority).',
        figures: [
          { caption: 'The 4-to-2 priority encoder drawn as gates: the D1·D2′ product term inside x₀ is the swallowing mechanism that makes priority work.', svg: dld51PriorityEncSvg() },
        ],
      },
      {
        q: 'The simple octal-to-binary encoder of this lesson receives SEVEN inputs high at once: $D_0$ through $D_6$ all 1, $D_7 = 0$. Evaluate its outputs $x, y, z$ from the pinned equations, state what the output claims, and say what a priority encoder of the same width would report instead.',
        solution: [
          'Take the pinned equations and substitute: $x = D_4+D_5+D_6+D_7 = 1$, $y = D_2+D_3+D_6+D_7 = 1$, $z = D_1+D_3+D_5+D_7 = 1$ — every OR gate has at least one high input.',
          'So, the simple encoder outputs $xyz = 111$ — it CLAIMS input $D_7$, which is the one line that is LOW. The output is not merely ambiguous; it is a confident lie.',
          'Now the priority reading: with $D_0$ through $D_6$ high, the highest high index is 6, so a priority encoder reports $110$ with $V = 1$ — the strongest claim, correctly identified.',
          'Check the mechanism: in the simple encoder nothing strangles anything — the ORs just add bits; in the priority encoder the guard factors (the $D_2′$-style literals, one level per bit) swallow every weaker line below the winner.',
          'Hence the honest engineering sentence: the one-hot assumption is not a formality — violating it does not degrade the simple encoder gracefully, it fabricates a claim about an input that never fired. Priority encoders exist because real buses are messy.',
        ],
        answer: 'Simple encoder: 111 (claims D7, which is LOW — a lie). Priority encoder: 110 with V = 1 (index 6, the highest).',
        figures: [
          { caption: 'The 4-to-2 priority encoder\'s guard structure — the D2′-style factor that swallows weaker claims is exactly what the simple encoder\'s bare ORs lack.', svg: dld51PriorityEncSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A machine needs a 6-to-64 decoder but only 4-to-16 decoder packages exist (each with an active-high enable). Sketch the composition and state how many packages it needs.',
        solution: [
          'Take the enable-as-data law from the demux section: a decoder with its enable treated as one more input address bit GROWS the address space.',
          'So, use one 4-to-16 decoder for the low 4 address bits — but you need 64 = 4 × 16 outputs, which is a 2-level tree: decode the TOP 2 bits with a small decoder (or the 4 packages\' enables driven pairwise)…',
          'Now do the count honestly: level 1 decodes the top 2 bits into 4 one-hot lines; each line enables one of FOUR 4-to-16 packages that decode the low 4 bits. Total packages: 4 (level 2) + 1 small decoder (level 1, or one more 4-to-16 using only its first 4 outputs) = 5 packages.',
          'Check the output census: 4 packages × 16 outputs = 64 outputs, and at most one package is enabled at a time — so at most one output high. One-hot preserved.',
          'Hence 4-to-16 packages with enables compose into a 6-to-64: the enable line is the expansion seam, exactly as the demux equivalence promised.',
        ],
        answer: '5 packages (one 2-bit decode level + four enabled 4-to-16s); one-hot preserved.',
        figures: [
          { caption: 'Demux equals decoder-plus-enable: the same law that lets enabled decoder packages compose into wider decoders.', svg: dld51DemuxEquivalenceSvg() },
        ],
      },
      {
        q: 'The unminimized BCD-to-decimal decoder uses 4-literal products for all ten outputs; the minimized one uses the pinned covers (down to $wz′$/$wz$ for $D_8$/$D_9$). A malfunction drives input $1101$ (value 13). Which outputs fire under EACH implementation, and what does that tell the person debugging?',
        solution: [
          'Take the minimized covers first and test $1101$ against each: $wz$ ($D_9$) covers $1101$ → $D_9$ fires; also $wz′$? $z′$ fails (z=1). $xyz$ ($D_7$)? $w=1$ but the cover $xyz$ needs $w′$-free… test directly: $xyz$ on $1101$ → x=1,y=0 fails. So exactly ONE minimized output fires: $D_9$.',
          'So, the minimized machine READS the invalid input as the digit 9 — silently wrong, perfectly confident.',
          'Now the unminimized machine: every cover carries all four literals, e.g. $D_9 = wxyz$-form $w x′ y z$; on $1101$, $x = 1$ kills it. No cover matches an invalid pattern.',
          'Check: all ten outputs silent — a diagnosable "no valid digit" state.',
          'Hence the trade, stated once more: minimum literals buys cheaper gates and silently misreads malfunctions; fail-silent covers cost four literals everywhere but turn corruption into a visible symptom. The catalogue sells the minimized version; the honest engineer knows the promise it lives on.',
        ],
        answer: 'Minimized: D9 fires (silent wrong digit). Unminimized: all silent (diagnosable).',
      },
    ] },
  ] },
]

// ==================== seat 53 — part-dld53-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part A (sections 1-2): the two judgement jobs; the comparator
// cell by cell — the 1-bit cell, the equality bits, the 2-bit ladder in full.
// CS RUN 26 whole-chapter swarm — single-part authoring (retry, v9.1 law).
// Builder registry: this part DEFINES dld53ComparatorLadderSvg() only; parts
// b/c define dld53BcdAdderBlocksSvg, dld53Trace75Svg, dld53TwoBitPanelSvg,
// dld53Trace4735Svg and dld53Trace5978Svg (declarations hoist; any part may
// call any builder).
// ---------------------------------------------------------------------------


export function dld53ComparatorLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 222" role="img" aria-label="The 2-bit comparator ladder: on the left two XNOR equality-bit pairs produce x1 over the top pair and x0 over the low pair; on the right the verdict lattice shows E, G and L with their deciding and deferred products, and the L row is highlighted for the witness A=10 versus B=11">`
  // the two XNOR equality-bit pairs
  s += `<rect x="18" y="40" width="178" height="44" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="26" y="57" font-size="12" fill="${ink}" ${halo}>bit 1 (top) · XNOR</text>`
  s += `<text x="26" y="74" font-size="13" fill="${ink}" ${halo}>x₁ = A₁B₁ + A₁′B₁′</text>`
  s += `<rect x="18" y="104" width="178" height="44" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="26" y="121" font-size="12" fill="${ink}" ${halo}>bit 0 (low) · XNOR</text>`
  s += `<text x="26" y="138" font-size="13" fill="${ink}" ${halo}>x₀ = A₀B₀ + A₀′B₀′</text>`
  // the verdict lattice: E, G, and the highlighted L witness row
  s += `<rect x="222" y="40" width="240" height="36" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<rect x="222" y="96" width="240" height="36" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<rect x="222" y="152" width="240" height="36" rx="8" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1.6"></rect>`
  // x1 agreement rail: from the top pair into E, and down into the deferred terms of G and L
  s += `<line x1="196" y1="62" x2="222" y2="62" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="62" x2="212" y2="170" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="114" x2="222" y2="114" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="170" x2="222" y2="170" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<circle cx="212" cy="62" r="2.5" fill="${ink}"></circle>`
  s += `<circle cx="212" cy="114" r="2.5" fill="${ink}"></circle>`
  s += `<circle cx="212" cy="170" r="2.5" fill="${ink}"></circle>`
  // x0 route into the equal row (crosses the rail once; no dot there — not a junction)
  s += `<line x1="196" y1="126" x2="204" y2="126" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="204" y1="126" x2="204" y2="72" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="204" y1="72" x2="222" y2="72" stroke="${muted}" stroke-width="1.3"></line>`
  // labels and row texts
  s += `<text x="199" y="55" font-size="12" fill="${ink}" ${halo}>x₁</text>`
  s += `<text x="197" y="140" font-size="12" fill="${ink}" ${halo}>x₀</text>`
  s += `<text x="232" y="57" font-size="13" fill="${ink}" ${halo}>E = x₁ · x₀</text>`
  s += `<text x="232" y="71" font-size="12" fill="${muted}" ${halo}>equal — both cells agree</text>`
  s += `<text x="232" y="113" font-size="13" fill="${ink}" ${halo}>G = A₁B₁′ + x₁ A₀B₀′</text>`
  s += `<text x="232" y="127" font-size="12" fill="${muted}" ${halo}>greater — decide here, else defer</text>`
  s += `<text x="232" y="169" font-size="13" fill="${accent2}" ${halo}>L = A₁′B₁ + x₁ A₀′B₀</text>`
  s += `<text x="232" y="183" font-size="12" fill="${accent2}" ${halo}>witness: A = 10, B = 11 → L</text>`
  s += `<text x="240" y="206" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>exactly one verdict high per row — verified on all 16 rows</text>`
  s += `</svg>`
  return s
}

export const blocks53a: Block[] = [
  { kind: 'heading', text: 'Two jobs of judgement: comparing and counting in tens' },
  { kind: 'para', text: 'Two blocks sit at the centre of this lesson, and both answer questions a machine is asked constantly. The first is a question of order: given two binary numbers $A$ and $B$, which is bigger — is $A > B$, is $A = B$, is $A < B$? The circuit that answers is the **magnitude comparator**. The second is a question of arithmetic in the base people actually count in: given two decimal digits, each encoded in binary as chapter 1.6 taught, what is their sum and what carry does it produce? The circuit that answers is the **decimal adder**, built on the BCD code. Judgement and tens: the comparator decides order, the decimal adder counts in base ten, and between them they cover a large share of what an arithmetic unit does.' },
  { kind: 'para', text: 'Both jobs are, in the language this course has used since chapter 2, functions. A magnitude comparator with $n$-bit operands is a Boolean function of $2n$ input variables with three outputs — the minterm notation of section 2.3 could write each output as a $\\Sigma$-list, because a minterm list exists for any function. The trouble is size: the honest truth table behind those lists has $2^{2n}$ rows, which is 256 rows already at four bits and $2^{16}$ rows at eight. Chapter 4.1 made the truth table the first step of design; here the table itself is the obstacle. The escape is the one this whole chapter keeps finding: not a bigger sheet of paper, but structure inside the function — an algorithm the silicon can follow. For the comparator, that algorithm is compare from the most significant end.' },
  { kind: 'para', text: 'The decimal adder faces the same wall with a sharper edge. Chapter 1.6 supplied the code — each decimal digit carried as its own 4-bit group — and the foundations course added multi-digit numbers cell by cell, one decimal place per cell. Mechanizing that habit means adding two BCD digits with a carry-in: a function of nine input bits, so the classical route of writing the complete truth table before choosing any gate would need $2^9 = 512$ entries. Five hundred rows of hand labour, and the minimization afterwards would be hopeless. This chapter takes the iterative escape instead: build on the full adder of section 4.2, which already adds three bits correctly, then patch the code where plain binary disagrees with decimal — a correction rule the middle of this lesson derives and verifies. Structure again: not one giant table, but a small circuit plus a rule.' },
  { kind: 'para', text: 'Why do these two belong in the catalogue chapter at all? Because the catalogue admits exactly one kind of part: a well-defined function with fixed terminals, whose whole behaviour can be written as an input-output contract. Decoders, encoders and multiplexers earned their places that way in 5.1 and 5.2; the comparator and the decimal adder earn theirs the same way. Each has fixed inputs, fixed outputs, and a verdict that depends on nothing but the present inputs — no memory, no choices, no history. That is what lets a factory cast the function into silicon once and sell it forever after: the 7485, a packaged 4-bit magnitude comparator with cascade inputs for chaining, and the 82S83, a complete BCD digit-adder cast into a single package. The functions are old — you could have built both by hand at the end of chapter 4. What is new is the casting.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue entry ticket', text: 'A block deserves a part number exactly when its behaviour is a function: fixed inputs, fixed outputs, a complete contract. Run the test on anything proposed: can every input combination be assigned its output, once and for all? Decoders, multiplexers, comparators and adders all pass. A circuit whose output depends on what happened earlier — a counter, a register — fails the test, and that failure is precisely the border between this chapter and chapter 6, where sequential logic begins.' },
  { kind: 'para', text: 'Beneath the two blocks runs one design lesson, and it is the deepest idea this seat of chapter 5 has to offer: when the honest table explodes, do not abandon the function — find the structure inside it and let the structure be the circuit. The comparator finds its structure in the order of judgement: scan the operands from the most significant end, and the first cell that disagrees settles the whole question. The decimal adder finds its structure in correction: add in plain binary, then repair the result where the code demands it. Chapter 4 rehearsed both moves at bench scale — the ripple-carry chain of section 4.2 trusted one full adder and passed a single carry bit along, and the BCD-to-excess-3 converter of section 4.4 computed first and corrected afterwards. This lesson runs the same moves at industrial scale, with the parts catalogued instead of hand-built.' },
  { kind: 'heading', text: 'The comparator, cell by cell' },
  { kind: 'para', text: 'Strip the comparator down to its smallest living cell: one bit against one bit. Call the inputs $x$ and $y$, and let the cell pronounce three verdicts on three outputs: $G$, high exactly when $x = 1$ and $y = 0$ (the first bit is greater); $L$, high exactly when $x = 0$ and $y = 1$ (the first bit is less); and $E$, high when the two bits agree. Each verdict is a two-variable Boolean function, and section 2.3 already taught the way to write one: read the 1-rows off the table and sum the minterms. That gives $G = xy′$, $L = x′y$, and — spanning the two rows where the bits match — $E = x \\equiv y$, the XNOR of $x$ and $y$. Three small expressions, and everything in this lesson grows from them.' },
  { kind: 'table', caption: 'The 1-bit comparator cell — four rows, exactly one verdict high per row (engine-pinned 4/4). The E column claims the two agreement rows; G and L are single-minterm verdicts.', head: ['x', 'y', 'G ($x > y$)', 'E ($x = y$)', 'L ($x < y$)'], rows: [
    ['0', '0', '0', '1', '0'],
    ['0', '1', '0', '0', '1'],
    ['1', '0', '1', '0', '0'],
    ['1', '1', '0', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as chapter 2 would. In the standard minterm numbering of the variables $(x, y)$, the greater verdict occupies exactly one row, so $G = \\Sigma m(2)$; the less verdict is $L = \\Sigma m(1)$; equality claims the two rows where the bits agree, $E = \\Sigma m(0, 3)$. The striking property is that no row ever shows two 1s: the three outputs partition every input row into exactly one verdict — a three-way echo of the one-hot law the decoder obeyed in 5.1. And note the family tie to section 4.5: $E$ is the XNOR, the agreement detector, while the XOR of the same two bits is the disagreement detector — one complementation apart, two census favourites.' },
  { kind: 'terms', items: [
    { term: 'magnitude comparator', def: 'A combinational block that takes two binary operands of the same width and asserts, on separate output lines, which of the three relations $A > B$, $A = B$, $A < B$ holds.' },
    { term: '1-bit comparator cell', def: 'The smallest comparator: inputs $x$ and $y$, verdicts $G = xy′$, $L = x′y$, $E = x \\equiv y$, with exactly one verdict high on each of the 4 input rows.' },
    { term: 'equality bit', def: 'The XNOR signal $x_i = A_iB_i + A_i′B_i′$, high exactly when the two bits of cell $i$ agree; it is the gating signal that passes a comparison decision down to lower cells.' },
    { term: 'MSB-first comparison', def: 'The comparison algorithm: scan bit positions from the most significant end; the first position where the bits differ settles the verdict, and lower positions matter only while every higher position agrees.' },
  ] },
  { kind: 'heading', text: 'From cell to ladder: the MSB-first method' },
  { kind: 'para', text: 'Now climb from the cell to the ladder, and climb by algorithm rather than by table. Ask how you actually compare two long numbers written side by side: you look at the leftmost digits first, and the first place they differ ends the argument — everything to the right could be anything without changing the verdict. Formalized for binary operands, that habit is the **MSB-first method**: scan the bit positions from the most significant end; the highest position where $A_i$ and $B_i$ differ decides, and if no position differs the numbers are equal. Why is the first disagreement trustworthy? Positional weight. Bit $i$ carries weight $2^i$, which outweighs every lower position combined; so once a higher cell has spoken, the lower cells have lost their vote.' },
  { kind: 'para', text: 'The method needs a workhorse signal, and the 1-bit cell already built it: the **equality bit**. For each position $i$, define $x_i = A_iB_i + A_i′B_i′$ — the XNOR of the two cell bits, 1 exactly when they agree. Where the deciding products $A_iB_i′$ and $A_i′B_i$ say "this cell settles the question", the equality bit says "this cell is silent — the question is still open, look one cell lower". In the ladder logic the equality bits act as gates on the defer path: a decision made at a lower cell is allowed to count only if every higher cell passed silence down the line. One signal, two sentences, and the whole multi-bit construction follows.' },
  { kind: 'para', text: 'Build the two-bit ladder in full, by hand, because it is small enough to check and large enough to show the pattern that scales. The operands are $A = A_1A_0$ and $B = B_1B_0$; the equality bits are $x_1$ over the top pair and $x_0$ over the low pair. Equal, greater, less: each verdict becomes a short sum of products, and each product is one clause of the MSB-first algorithm written as gates. The derivation that follows is the central design exercise of the whole lesson — watch how every term comes from a sentence of the algorithm, not from a map.' },
  { kind: 'derivation', title: 'The 2-bit comparator ladder, derived from the MSB-first algorithm', statement: 'Two-bit operands $A = A_1A_0$ and $B = B_1B_0$, with equality bits $x_1$ (top pair) and $x_0$ (low pair). Derive the three verdicts $G$ ($A > B$), $E$ ($A = B$) and $L$ ($A < B$).', steps: [
    { label: 'Step 1 — the equality bits', formula: 'x_1 = A_1B_1 + A_1\'B_1\' \\qquad x_0 = A_0B_0 + A_0\'B_0\'', explanation: 'The XNOR identity applied cell by cell: an equality bit is 1 exactly when its two bits agree. Two cells yield two silence signals.' },
    { label: 'Step 2 — equal means every cell agrees', formula: 'E = x_1 x_0', explanation: 'The numbers are equal only if the top pair agrees AND the low pair agrees — a single disagreement anywhere destroys equality. The equal verdict is the conjunction of the two silence signals.' },
    { label: 'Step 3 — greater: decide at the top, else defer', formula: 'G = A_1B_1\' + x_1 A_0 B_0\'', explanation: 'Two disjoint ways to win. Case a: the top cell decides at once, with $A_1 = 1$ and $B_1 = 0$. Case b: the top cell stays silent ($x_1 = 1$) and the low cell decides ($A_0 = 1$, $B_0 = 0$) — the defer path, gated by the top equality bit.' },
    { label: 'Step 4 — less is the mirror image', formula: 'L = A_1\'B_1 + x_1 A_0\' B_0', explanation: 'Exchange every $A$ and $B$ in the greater expression. The structure is unchanged; only the winning bit patterns flip.' },
    { label: 'Step 5 — the exclusivity check', formula: 'G + E + L = 1 \\quad \\text{on every input row}', explanation: 'The deciding products of $G$ and $L$ demand opposite low cells and their top products opposite top cells, while $E$ demands silence everywhere — no two verdicts can fire together, and on every row one must. The engine verified exactly one verdict high on all 16 rows.' },
  ], result: 'The 2-bit ladder: $E = x_1x_0$, $G = A_1B_1′ + x_1A_0B_0′$ and $L = A_1′B_1 + x_1A_0′B_0$ — three short sums of products, one per verdict, with exactly one verdict high on all 16 input rows.' },
  { kind: 'para', text: 'Read the greater expression aloud, because it is the algorithm wearing algebra: $A$ is greater if the top cell decides now ($A_1B_1′$), or if the top cell stays silent ($x_1$) and the low cell decides ($A_0B_0′$). Then walk one witness to see the defer path earn its keep: let $A = 10_2$ and $B = 11_2$. The top pair $1, 1$ agrees, so $x_1 = 1$ and the top deciding product $A_1B_1′$ is dead. The low pair $0, 1$ kills the low greater product $A_0B_0′$ too, but the mirrored defer product fires — $x_1A_0′B_0 = 1 \\cdot 1 \\cdot 1 = 1$ — so $L$ alone is high, and the verdict less is delivered entirely by the pass-down term. The figure below draws exactly this: the two XNOR pairs, the three verdict rows, and the highlighted witness path.' },
  { kind: 'figure', caption: 'The 2-bit comparator ladder. Left: the two XNOR equality-bit pairs — x₁ over the top pair (A₁, B₁) and x₀ over the low pair (A₀, B₀). Right: the verdict lattice — E = x₁·x₀, G = A₁B₁′ + x₁A₀B₀′, L = A₁′B₁ + x₁A₀′B₀ — with the x₁ agreement rail fanning from the top pair down into the deferred terms of G and L. The L row is highlighted for the witness A = 10₂, B = 11₂, where only the deferred less-than term fires.', svg: dld53ComparatorLadderSvg() },
  { kind: 'para', text: 'Pause on the method, because it is the part you should carry to the exam. The two-bit comparator has four inputs, so the Karnaugh map of chapter 3 could handle it — four variables, sixteen cells — and would return the same three expressions. But the map did not produce them here, and for good reason: the map does not scale. At three bits the table has six inputs; at four, eight inputs and the 256 rows already mentioned; at eight, $2^{16}$. The ladder was derived instead from the structure of the problem — specify the three verdicts, formulate the MSB-first algorithm as cases, synthesize each case as a product term, verify the whole — which is the design procedure of section 4.1 applied with the giant table skipped in favour of the algorithm. The algorithm IS the circuit, and that is why the same derivation repeats verbatim at any width.' },
  { kind: 'para', text: 'Nothing in the derivation mentioned the number two. Add a third cell and the greater verdict gains one more clause — decide at bit 2, else agree at bit 2 and decide at bit 1, else agree at bits 2 and 1 and decide at bit 0 — one deferred product per additional bit, each gated by the AND of all higher equality bits. The circuit that results is multilevel, regular and extendable: the same shape repeats at every cell, so the pattern casts into silicon at whatever width a design needs. The next section writes the four-bit identity in full, checks it on three pinned witness pairs, and then meets the package that sells the ladder by part number — the 7485 with its cascade contract.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — the two comparator questions', text: 'Two forms dominate. First, derive: reproduce the 2-bit ladder from the MSB-first algorithm, and remember that the deferred product $x_1A_0B_0′$ is where the marks live — omitting the equality-bit gate is the classic error, because without it the low cell could outvote a decided top cell. Second, evaluate: given the ladder, walk a witness pair and name the one term that fires. The GATE paper asks both forms year after year, and in both the closing sentence is the same: exactly one of $G$, $E$, $L$ is high on every input row.' },
  { kind: 'list', items: [
    'The 1-bit cell is the alphabet: $G = xy′$, $L = x′y$, $E = x \\equiv y$ — three two-variable functions with exactly one verdict high on each of the 4 rows.',
    'The equality bit is the hinge: $x_i = A_iB_i + A_i′B_i′$ converts "this cell agrees" into a gate signal that hands the decision to the next cell down.',
    'The ladder pattern — decide here, else defer along the equality rail — adds one product term per extra bit, which is exactly why the algorithm can be cast as a circuit of any width.',
  ] },
  { kind: 'para', text: 'The lesson now splits down the two jobs it opened with. The comparator job continues: four bits of ladder, three witnesses, and the cascade contract that lets packaged comparators chain into wider ones. The tens job follows: the decimal adder, its 512-row temptation, and the correction rule that turns two 4-bit binary adders and a detector into a base-ten digit machine. Both parts reappear later in the computer-organization course, where the ALU and its decimal aids are priced in packages — and both, by the end of this lesson, will have earned their catalogue entries the same way the decoder did in 5.1: by being functions whose structure the factory could afford.' },
]

// ==================== seat 53 — part-dld53-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part B (sections 3-5): the 4-bit comparator identity, the 7485
// and the cascade contract, and the decimal adder's tabulate-or-iterate turn.
// Also defines the two seat-wide builders that part C's prose calls:
//   dld53BcdAdderBlocksSvg() — BCD adder block diagram (top adder → detector
//     C = K + Z₈Z₄ + Z₈Z₂ → bottom adder adding 0110, 7+5 trace annotated)
//   dld53Trace75Svg() — the 7+5 correction trace strip
// CS RUN 25/26 orchestrator-solo pattern. No HTML entities in RichText.
// ---------------------------------------------------------------------------

export function dld53BcdAdderBlocksSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 580 460" role="img" aria-label="BCD adder block diagram: a top 4-bit binary adder feeds its raw sum Z and carry K into a correction detector computing C = K + Z8Z4 + Z8Z2; a bottom adder adds 0110 when C is 1; the annotated 7 plus 5 trace yields digit 0010 with carry 1">`
  s += `<text x="290" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the BCD adder as three blocks</text>`
  // top adder
  s += `<rect x="48" y="64" width="176" height="88" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="136" y="86" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>top 4-bit adder</text>`
  s += `<text x="136" y="104" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>binary addition</text>`
  // inputs A, B, carry-in
  s += `<line x1="16" y1="92" x2="48" y2="92" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="92" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="86" font-size="11" fill="${ink}" ${halo}>A₃A₂A₁A₀</text>`
  s += `<line x1="16" y1="120" x2="48" y2="120" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="120" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="114" font-size="11" fill="${ink}" ${halo}>B₃B₂B₁B₀</text>`
  s += `<line x1="16" y1="140" x2="48" y2="140" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="140" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="134" font-size="11" fill="${muted}" ${halo}>carry in</text>`
  // Z bus to detector; K to detector
  s += `<line x1="224" y1="92" x2="300" y2="92" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="300,92 293,88.5 293,95.5" fill="${accent}"></polygon>`
  s += `<text x="230" y="86" font-size="11.5" fill="${ink}" ${halo}>Z₈Z₄Z₂Z₁</text>`
  s += `<path d="M224 132 L262 132 L262 118 L300 118" fill="none" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<polygon points="300,118 293,114.5 293,121.5" fill="${accent}"></polygon>`
  s += `<text x="248" y="126" font-size="12" fill="${ink}" ${halo}>K</text>`
  // detector
  s += `<rect x="300" y="64" width="216" height="72" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="408" y="88" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>correction detector</text>`
  s += `<text x="408" y="112" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = K + Z₈Z₄ + Z₈Z₂</text>`
  // C out: branch to next digit stage + branch down to bottom adder
  s += `<line x1="408" y1="136" x2="408" y2="168" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<circle cx="408" cy="168" r="3.2" fill="${accent2}"></circle>`
  s += `<line x1="408" y1="168" x2="548" y2="168" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="548,168 541,164.5 541,171.5" fill="${accent2}"></polygon>`
  s += `<text x="478" y="160" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>C → next digit stage</text>`
  s += `<path d="M408 168 L408 280 L224 280" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<polygon points="224,280 231,276.5 231,283.5" fill="${accent2}"></polygon>`
  s += `<text x="416" y="190" font-size="12" fill="${accent2}" ${halo}>C</text>`
  s += `<text x="316" y="272" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>0 C C 0</text>`
  // Z down to bottom adder
  s += `<line x1="136" y1="152" x2="136" y2="240" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="136,240 132.5,233 139.5,233" fill="${accent}"></polygon>`
  s += `<text x="144" y="196" font-size="11.5" fill="${ink}" ${halo}>Z₈Z₄Z₂Z₁</text>`
  s += `<text x="144" y="212" font-size="11" fill="${muted}" ${halo}>raw sum</text>`
  // bottom adder
  s += `<rect x="48" y="240" width="176" height="96" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="136" y="262" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>bottom adder</text>`
  s += `<text x="136" y="282" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>adds 0110 when C = 1</text>`
  s += `<text x="136" y="300" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>own carry-out ignored</text>`
  // S output
  s += `<line x1="136" y1="336" x2="136" y2="368" stroke="${success}" stroke-width="1.6"></line>`
  s += `<polygon points="136,368 132.5,361 139.5,361" fill="${success}"></polygon>`
  s += `<text x="146" y="362" font-size="12" fill="${success}" ${halo}>S = BCD digit</text>`
  // trace strip
  s += `<rect x="48" y="392" width="484" height="56" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="64" y="412" font-size="12" fill="${ink}" ${halo}>trace 7 + 5: A = 0111, B = 0101 → Z = 1100 (raw), K = 1</text>`
  s += `<text x="64" y="432" font-size="11.5" fill="${accent2}" ${halo}>C = 1 → 1100 + 0110 = 1 0010 → digit 0010, carry 1</text>`
  s += `</svg>`
  return s
}

export function dld53Trace75Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 184" role="img" aria-label="Stage by stage correction trace for 7 plus 5: inputs 0111 and 0101 give raw sum 1100 with carry 1, the detector fires C = 1, 1100 plus 0110 gives 1 0010, so the digit is 0010 with carry 1">`
  s += `<text x="340" y="28" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the 7 + 5 correction trace, stage by stage</text>`
  // five cards, left to right
  const cards = [16, 148, 280, 412, 544]
  const strokes = [accent, accent, accent2, warn, success]
  const fills = [0.10, 0.10, 0.12, 0.10, 0.12]
  for (let i = 0; i < 5; i++) {
    s += `<rect x="${cards[i]}" y="52" width="120" height="104" rx="8" fill="${strokes[i]}" fill-opacity="${fills[i]}" stroke="${strokes[i]}" stroke-width="1.4"></rect>`
  }
  // arrows in the gaps
  const gaps = [142, 274, 406, 538]
  for (const gx of gaps) {
    s += `<polygon points="${gx + 5},104 ${gx - 5},99.5 ${gx - 5},108.5" fill="${muted}"></polygon>`
  }
  // card 1: inputs
  s += `<text x="76" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>inputs</text>`
  s += `<text x="76" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>A = 0111</text>`
  s += `<text x="76" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>B = 0101</text>`
  s += `<text x="76" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>carry in = 0</text>`
  // card 2: top adder
  s += `<text x="208" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>top adder</text>`
  s += `<text x="208" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>Z = 1100</text>`
  s += `<text x="208" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>carry K = 1</text>`
  s += `<text x="208" y="136" text-anchor="middle" font-size="11.5" fill="${warn}" ${halo}>12: invalid digit</text>`
  // card 3: detector
  s += `<text x="340" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>detector</text>`
  s += `<text x="340" y="96" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = 1</text>`
  s += `<text x="340" y="116" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>K + Z₈Z₄ + Z₈Z₂</text>`
  s += `<text x="340" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>fires the patch</text>`
  // card 4: correction
  s += `<text x="472" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correction</text>`
  s += `<text x="472" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1100 + 0110</text>`
  s += `<text x="472" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>= 1 0010</text>`
  s += `<text x="472" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>own carry ignored</text>`
  // card 5: verdict
  s += `<text x="604" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>verdict</text>`
  s += `<text x="604" y="96" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>S = 0010</text>`
  s += `<text x="604" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>digit 2, carry 1</text>`
  s += `<text x="604" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>valid BCD digit</text>`
  s += `</svg>`
  return s
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The 4-bit comparator identity: the algorithm is the circuit' },
  { kind: 'para', text: 'Two bits were enough to exhibit the pattern; four bits are enough to trust it. Recall the cell machinery of the previous section: at each position $i$, the equality bit $x_i = A_iB_i + A_i\'B_i\'$ certifies that the operands tie there, while the pair $A_iB_i\'$ and $A_i\'B_i$ certifies a local win for $A$ or for $B$. The 2-bit ladder stitched two positions into verdicts, and nothing in the stitching cared that there were only two positions — so let there be four. The greater-than verdict becomes a four-rung lattice: a win at one position, gated by the ties of every more significant position. Before displaying that lattice formally, verify it on the three pinned witnesses — one per verdict.' },
  { kind: 'example', title: 'Illustration 1. The 4-bit identity verified on the three witnesses', steps: [
    'Take the first witness, $A = 1011$ against $B = 0111$: the top pair already differs — $A_3 = 1$, $B_3 = 0$ — so the first rung of the greater-than lattice, $A_3B_3\' = 1 \\cdot 1 = 1$, fires outright.',
    'So, $A \\gt B$ is decided at the very top: $G = 1$, every deeper rung is idle because the failed tie $x_3 = 0$ zeroes their common prefix, the mirror lattice is equally dead, and $E = x_3x_2x_1x_0 = 0$.',
    'Now take the second witness, $A = 0101$ against $B = 0110$: the top two pairs tie, $x_3 = 1$ and $x_2 = 1$, and the third pair decides for $B$, since $A_1 = 0$ while $B_1 = 1$.',
    'Check the mirror lattice rung by rung: its first two rungs have zero local wins, and its third rung is $x_3x_2A_1\'B_1 = 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$, so $L = 1$ — five loses to six — while $G$ and $E$ both sit at 0.',
    'Hence the three witnesses exercise all three verdicts, one apiece: the top rung gives $G$ on eleven versus seven, a middle rung gives $L$ on five versus six, and the third witness, $A = 1001$ against $B = 1001$, ties everywhere and fires $E = x_3x_2x_1x_0 = 1$ alone — exactly one high output per pair, as the 256-pair census demands.',
  ], answer: '11 v 7 → G = 1 from the top rung; 5 v 6 → L = 1 from the third rung; 9 v 9 → E = 1 from the all-ties product — one verdict each.' },
  { kind: 'equation', latex: '(A \\gt B) = A_3B_3\' + x_3 A_2 B_2\' + x_3 x_2 A_1 B_1\' + x_3 x_2 x_1 A_0 B_0\'', note: 'Each rung is a local win at one position, gated by the ties of every more significant position.' },
  { kind: 'equation', latex: '(A \\lt B) = A_3\'B_3 + x_3 A_2\' B_2 + x_3 x_2 A_1\' B_1 + x_3 x_2 x_1 A_0\' B_0', note: 'The mirror of the greater-than lattice: every local win flipped, every tie certificate shared.' },
  { kind: 'para', text: 'Displayed formally, the lattice needs no further proof — each rung is one cell\'s local win wearing the ties of everything above it — but its census deserves the sentence the engine pinned: across all 256 input pairs, exactly one of the three outputs is high. The scan argument shows why. Take the highest position where the operands differ: every rung above it carries a zero local win, the winning side\'s rung at that position carries a full tie prefix and fires, and every rung below it — together with the equality product — is strangled by the failed tie bit $x_i$. If no position differs, all local wins are zero, all four ties hold, and $(A = B) = x_3x_2x_1x_0$ fires alone. Three rung groups decide, one product confirms, and the three outputs partition the whole input space without consulting each other.' },
  { kind: 'para', text: 'Extendability is the quiet payoff of this shape. To compare five bits, add one more rung at the top of each lattice and prefix the new tie bit $x_4$ to every existing rung — nothing else moves, because a new, more significant position can only ever speak first, and every older verdict must now wait for its permission. The structure is regular because the algorithm is regular, and the algorithm is regular because comparing by positional weight — chapter 1.3\'s way of reading place value — is itself a uniform scan from the top. Multilevel, regular, extendable: when a circuit and its algorithm share one skeleton, growth is repetition rather than redesign, and that observation is about to become a purchase order.' },
  { kind: 'para', text: 'The silicon reading of the lattice is just as instructive as the algebra. Each equality bit $x_i$ is computed once — one XNOR per position — and then shared by all three verdicts: it gates up to three greater-than rungs, three mirror rungs and the equality product. A flat sum-of-products reading would instead recompute each tie chain inside every product term, so the fourth rung alone would cost a six-input product. Chapter 4.4\'s multilevel transformations were exactly about this move — factor what repeats, share what factors — and here the factoring is not an optimisation trick but the natural statement of the algorithm. The ladder is what the identity looks like when you let common subexpressions be wires.' },
  { kind: 'callout', tone: 'insight', title: 'The algorithm IS the circuit', text: 'A human comparing two numbers does exactly what the lattice does: look at the most significant pair first, let the first difference decide, and call the numbers equal only after every position has tied. The circuit is not a computation of that procedure — it IS the procedure, each rung one step of the scan. This is the chapter\'s deepest design lesson so far, and it generalises: the next section sells the same scan as a catalogue part whose extra inputs let one scan defer to another. When algorithm and circuit share a skeleton, the design is finished the moment it is understood.' },
  { kind: 'heading', text: 'The 7485 and the cascade contract' },
  { kind: 'para', text: 'Everything so far was our own derivation; the industry\'s move was to cast that derivation in silicon and sell it by part number. The 7485 is a 4-bit magnitude comparator — the ladder of this section and the last, packaged — with three extra inputs for cascading. Alongside the eight data lines and the three verdict outputs sit three more inputs: incoming less-than, equal and greater-than lines. The catalogue fact is easy to state; the real question is what those three lines are for, and answering that is our job, not the datasheet\'s. The answer, it turns out, is the 4-bit identity wearing one more level of exactly the same idea.' },
  { kind: 'para', text: 'Suppose two 8-bit numbers must be compared, and split each operand into a high nibble and a low nibble. The high nibble\'s ladder issues three verdicts about the top four positions, but a verdict about the whole number needs the low half too — and the low half can never bully the high half, because more significant bits dominate. So the high stage may overrule only when its own four positions decide; when its own nibble ties completely, it must defer, and the vehicle of that deferral is the incoming equal line. The incoming verdicts therefore join the decision at the least-significant end of the high stage\'s lattice, behind the all-ties gate — the same gate position the $x_i$ occupy inside the 4-bit identity.' },
  { kind: 'derivation', title: 'The cascade contract, derived from the ladder', statement: 'Let $G_h$, $L_h$, $E_h$ be the high stage\'s own verdicts on its four positions, let $x_h = x_3x_2x_1x_0$ be its all-ties certificate, and let $G_{in}$, $E_{in}$, $L_{in}$ be the verdicts arriving from the lower stage.', steps: [
    { label: 'Tie means defer', formula: 'x_h = 1 \\Rightarrow \\text{defer to the lower stage}', explanation: 'When all four high positions tie, no local win fires inside the high stage; the whole pair must be settled by whatever the lower stage reports.' },
    { label: 'Decide means overrule', formula: 'G_h + L_h + E_h = 1', explanation: 'Exactly one high-stage verdict is high — the same 256-pair census the 4-bit ladder always satisfies — and when it is $G_h$ or $L_h$, the lower nibble cannot contradict it.' },
    { label: 'Stitch the three lines', formula: 'G = G_h + x_h G_{in}, \\qquad L = L_h + x_h L_{in}, \\qquad E = x_h E_{in}', explanation: 'Each incoming verdict may promote its output only through the all-ties gate $x_h$ — precisely the role each $x_i$ played inside the 4-bit identity.' },
  ], result: 'A wider comparator is a chain of 4-bit verdicts: each stage defers through its own equality certificate exactly as each bit defers through its $x_i$.' },
  { kind: 'para', text: 'The contract needs one more sentence at its foot: what does the lowest stage believe about the bits below it? There are no bits below it, so the honest incoming report is that they tie — its equal line is held high and its two inequality lines are held low, a termination that can never fire. With that convention fixed, expansion is pure wiring: feed each stage\'s three verdict outputs into the next stage\'s three cascade inputs, least significant stage first. The engine checked the composition on sampled 8-bit pairs — the high stage\'s equal-in driven by the low stage\'s equal-out — and the chain read faithfully everywhere it sampled: the contract does the work the wiring suggests.' },
  { kind: 'table', caption: 'The cascade contract at a glance — every incoming verdict enters only behind the all-ties gate, so a decisive high nibble always overrules.', head: ['Cascade input', 'Carries', 'How it joins the decision'], rows: [
    ['greater-than in', 'the lower stage reports that $A$ won below', 'OR-ed into $G$ behind the gate $x_h$'],
    ['equal in', 'the lower stage reports a tie below', 'becomes $E$ outright, gated by $x_h$'],
    ['less-than in', 'the lower stage reports that $B$ won below', 'OR-ed into $L$ behind the gate $x_h$'],
  ] },
  { kind: 'para', text: 'A standalone part obeys the same contract. A 7485 used alone — four bits, no neighbours — still owns its three cascade inputs, and they still join its decision at the least-significant end; the termination convention is not optional wiring etiquette but the part\'s neutral setting, the honest report that nothing exists below. Read the three verdict outputs the same way: they are the stage\'s report upward, waiting for a higher stage either to overrule them or to defer to them. Once the part is seen as one rung of a larger lattice, its pin-out stops being datasheet furniture and becomes the interface of the algorithm.' },
  { kind: 'terms', items: [
    { term: 'all-ties certificate', def: 'The AND of the equality bits over a span — $x_3x_2x_1x_0$ for a 4-bit stage. It is the only door through which lower-stage information may enter: true means the span decided nothing and must defer.' },
    { term: 'cascade contract', def: 'The chaining rule for comparator stages: each stage\'s three verdict outputs feed the next stage\'s three cascade inputs, and the receiving stage lets them act only behind its all-ties certificate.' },
    { term: 'termination convention', def: 'The lowest stage of a chain has no lower neighbour, so its equal input is held high and its two inequality inputs low — the neutral report that cannot fire.' },
    { term: '4-bit slice', def: 'The catalogued width of the comparator ladder: one 7485-class part compares four positions and exposes the cascade lines by which slices grow.' },
  ] },
  { kind: 'para', text: 'Stitch the pinned witnesses together and the contract comes alive. Compare $A = 1011\\,0101$ against $B = 0111\\,0101$: the high nibbles are eleven and seven, so the high stage fires its top greater-than rung and the low nibbles never matter — overrule. Compare instead $A = 1001\\,0101$ against $B = 1001\\,0110$: the high nibbles are both nine, the all-ties certificate $x_h$ equals 1, and the low stage\'s five-versus-six verdict climbs through the gate to settle the whole comparison — defer. The structure is self-similar at every scale: bits defer through $x_i$, nibbles defer through $x_h$, and a wider machine would let bytes defer through the same pattern one level up. The price of the chain is delay — a low-stage verdict must climb every stage to matter, the ripple discipline chapter 4.2 met in the carry chain — and what the catalogue does about that is a story for later in this chapter.' },
  { kind: 'heading', text: 'The decimal adder: tabulate or iterate' },
  { kind: 'para', text: 'Chapter 1.6 left the machine holding its numbers in BCD — one 4-bit cell per decimal digit — and a decimal machine must therefore add in decimal: given two digit cells and an incoming carry, emit one digit cell and one outgoing carry. The binary adder of chapter 4 answers a different question. It adds 4-bit patterns modulo 16 and is entirely content to emit the patterns 1010 through 1111 — the six cells BCD declared invalid and chapter 3.4 exploited as don\'t-cares. Those patterns are not decimal digits; a decimal machine cannot print them. So decimal arithmetic needs its own block: the same job description as the binary adder, a different alphabet to answer in. And because numbers are strings of such cells, the block must also chain — each stage\'s carry-out becomes the next stage\'s incoming carry, the digit-serial ripple that chapter 4.2 taught at bit level, replayed at digit level.' },
  { kind: 'para', text: 'Apply chapter 4.1\'s six-step procedure naively and the very first step — write the truth table — collapses under its own weight. Count the inputs: two BCD digits are eight bits, and the incoming carry makes nine. Count the outputs: the corrected digit is four bits, and the outgoing carry makes five. The classical truth table therefore needs $2^9 = 512$ rows with five output columns each — a table no human minimises, on maps that were never drawn for nine variables. The 512-row census is worth printing once, precisely to see what the industrial method is escaping from.' },
  { kind: 'table', caption: 'The decimal adder\'s interface census — the arithmetic behind the 512-row classical table.', head: ['Side', 'Signals', 'Count'], rows: [
    ['input: first digit', '$A_3A_2A_1A_0$', '4'],
    ['input: second digit', '$B_3B_2B_1B_0$', '4'],
    ['input: incoming carry', 'one bit', '1'],
    ['output: sum digit', '$S_3S_2S_1S_0$', '4'],
    ['output: carry out', 'one bit', '1'],
    ['truth-table rows', '$2^9$', '512'],
  ] },
  { kind: 'para', text: 'The escape is iterative, and it reuses everything the course has already proved. Do not tabulate — compose. Let the top block be chapter 4.2\'s 4-bit ripple adder, doing honest binary arithmetic on the two digit cells plus the incoming carry; the raw answer is five bits wide, because $9 + 9 + 1 = 19$ outruns four positions: call the carry-out $K$ and the four sum bits $Z_8Z_4Z_2Z_1$, weighted by position. When the raw result lands from 0 to 9 the digit is already correct and no carry is due; when it reaches 10 or beyond it has left the decimal alphabet, and the repair is additive rather than logical — add 0110, which is six, to push the answer back onto the digit grid and raise the decimal carry. So the block shape writes itself: a top adder, then a small detector watching $K$ and the raw sum bits, then a bottom adder adding either 0000 or 0110 at the detector\'s command — and the bottom adder\'s own carry-out is ignored, because the carry decision was made upstream. Three cheap blocks stand where 512 rows would have stood.' },
  { kind: 'para', text: 'Why six, and why additive? The two alphabets are the clue. A 4-bit cell counts to sixteen; a decimal digit stops at nine; the gap between the codes is exactly the six forbidden cells, and a raw sum that lands in or past them sits six too high for the decimal grid — adding six is the rescale that brings it home. Patching by addition also preserves the block discipline: the patch is itself an adder, the most proven primitive in chapter 4\'s catalogue, so the decimal adder is assembled from adders — an artefact built out of its own atoms. Chapter 4.1\'s six-step procedure still governs; what changed is the unit of construction. The steps no longer minimise gates against a table — they compose blocks whose correctness was established once and for all, and then verify the composition on the composition\'s own inputs.' },
  { kind: 'callout', tone: 'insight', title: 'Tabulate or iterate — the method lesson of the chapter', text: 'The 512-row table is the classical method\'s honest answer, and it is a dead end: nine variables will never fit a human-drawn map, and a machine-walked table teaches nothing reusable. The industrial method asks a different question — which proven blocks already compute pieces of this function? — and wires them together with the smallest possible glue. That question scales; tables do not. It is the same move this chapter made with the decoder, the multiplexer and the comparator ladder, and the next section finishes the job here: the detector is pinned, the traces are pinned, and the whole decimal adder comes down to three blocks and one algebraic sentence.' },
]

// ==================== seat 53 — part-dld53-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part C (sections 6-7 + quiz + exercises): the BCD adder closes
// the judgement half of the seat; quiz key V-DLD53 = [2, 0, 4, 1, 3].
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------

export function dld53TwoBitPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 260" role="img" aria-label="A four by four verdict panel for the 2-bit comparator: rows are A from 00 to 11, columns are B from 00 to 11, each cell spells G, E or L for greater, equal or less, and exactly one verdict per row pair">`
  s += `<text x="235" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>2-bit comparator verdicts — 16/16 rows</text>`
  const labels = ['00', '01', '10', '11']
  // column headers (B values)
  for (let c = 0; c < 4; c++) {
    const x = 150 + c * 78
    s += `<text x="${x + 28}" y="52" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>B=${labels[c]}</text>`
  }
  s += `<text x="60" y="52" font-size="12" fill="${muted}" ${halo}>A ↓ · B →</text>`
  const verdict = (a: number, b: number): { t: string; col: string } => {
    if (a > b) return { t: 'G', col: success }
    if (a < b) return { t: 'L', col: accent2 }
    return { t: 'E', col: accent }
  }
  for (let r = 0; r < 4; r++) {
    const y = 62 + r * 46
    s += `<text x="112" y="${y + 26}" text-anchor="end" font-size="12" fill="${muted}" ${halo}>A=${labels[r]}</text>`
    for (let c = 0; c < 4; c++) {
      const x = 150 + c * 78
      const v = verdict(r, c)
      s += `<rect x="${x}" y="${y}" width="56" height="38" rx="6" fill="${v.col}" fill-opacity="0.12" stroke="${v.col}" stroke-width="1.3"></rect>`
      s += `<text x="${x + 28}" y="${y + 24}" text-anchor="middle" font-size="13" fill="${v.col}" ${halo}>${v.t}</text>`
    }
  }
  s += `<text x="235" y="248" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>G green · E blue · L violet — one verdict per cell, no ties outside E</text>`
  s += `</svg>`
  return s
}

export function dld53Trace4735Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 220" role="img" aria-label="Two stage strip for 47 plus 35: stage one adds 7 plus 5 producing binary 1100, the detector fires, adding 0110 gives digit 2 carry 1; stage two adds 4 plus 3 plus 1 giving digit 8; the result reads 82">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>47 + 35 — the digit-serial ripple, two stages</text>`
  // stage 1
  s += `<rect x="24" y="44" width="240" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="144" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 1: ones digits</text>`
  s += `<text x="144" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>7 + 5 → 1100₂ = 12</text>`
  s += `<text x="144" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = 1 (s ≥ 10) → +0110</text>`
  s += `<text x="144" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 0010 (2), carry 1</text>`
  // arrow
  s += `<line x1="270" y1="104" x2="296" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<polygon points="296,104 288,100 288,108" fill="${muted}"></polygon>`
  // stage 2
  s += `<rect x="302" y="44" width="234" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="419" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 2: tens digits</text>`
  s += `<text x="419" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4 + 3 + 1 → 1000₂ = 8</text>`
  s += `<text x="419" y="114" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>C = 0 — no correction</text>`
  s += `<text x="419" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 1000 (8), carry 0</text>`
  s += `<text x="280" y="196" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: tens 8, ones 2 → 82</text>`
  s += `</svg>`
  return s
}

export function dld53Trace5978Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 236" role="img" aria-label="Three stage strip for 59 plus 78: stage one 9 plus 8 gives carry 1 digit 7, stage two 5 plus 7 plus 1 gives carry 1 digit 3, and the final carry is a new hundreds digit, result 137">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>59 + 78 — the double carry</text>`
  const stages = [
    { x: 20, t: 'stage 1: ones', l1: '9 + 8 → 10001₂ = 17', l2: 'C = 1 → +0110', l3: 'digit 0111 (7), carry 1' },
    { x: 196, t: 'stage 2: tens', l1: '5 + 7 + 1 → 1101₂ = 13', l2: 'C = 1 → +0110', l3: 'digit 0011 (3), carry 1' },
    { x: 372, t: 'the final carry', l1: 'carry 1 leaves stage 2', l2: 'no stage 3 exists,', l3: 'so it IS the hundreds digit' },
  ]
  for (const st of stages) {
    s += `<rect x="${st.x}" y="44" width="168" height="120" rx="8" fill="${st.x > 300 ? accent2 : accent}" fill-opacity="0.08" stroke="${st.x > 300 ? accent2 : accent}" stroke-width="1.5"></rect>`
    s += `<text x="${st.x + 84}" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.t}</text>`
    s += `<text x="${st.x + 84}" y="90" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l1}</text>`
    s += `<text x="${st.x + 84}" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>${st.l2}</text>`
    s += `<text x="${st.x + 84}" y="140" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l3}</text>`
  }
  s += `<line x1="188" y1="104" x2="196" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<line x1="364" y1="104" x2="372" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<text x="280" y="212" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: hundreds 1, tens 3, ones 7 → 137</text>`
  s += `</svg>`
  return s
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'The BCD adder: correct the code, not the table' },
  { kind: 'para', text: 'Section 5 ended with the escape from the 512-entry table: build on full adders and patch the **code**. Now we cash that plan out in full. The inputs are two BCD digits $A_3A_2A_1A_0$ and $B_3B_2B_1B_0$ plus an incoming carry $K$ — nine input lines, exactly the count that made the classical table absurd. The binary sum $s$ of two BCD digits and a carry lies in the range $0..19$, so four sum bits $Z_8Z_4Z_2Z_1$ plus the top adder\'s carry-out $K$ after the first addition cover every case. When $s \le 9$ the binary pattern is already a legal BCD digit and nothing needs to happen; when $s \ge 10$ the pattern has left the decimal alphabet and must be pulled back by adding six.' },
  { kind: 'derivation', title: 'The correction detector C = K + Z₈Z₄ + Z₈Z₂ equals s ≥ 10 on all 200 rows', statement: 'Nine input lines give $2^9 = 512$ combinations, but only the 200 rows where both digits are valid BCD (ten choices each) and $K \\in \\{0,1\\}$ can ever occur: $10 \\times 10 \\times 2 = 200$. The engine enumerated all 200 and compared the detector against $s \\ge 10$ — agreement on ALL 200 rows.', steps: [
    { label: 'Rows with s ≥ 10', explanation: 'The binary sum leaves the decimal alphabet exactly at ten: $10_{10} = 1010_2$ is the smallest invalid pattern.' },
    { label: 'Spot the 1010 and 1011 rows', formula: 'C gets $Z_8 Z_4$', explanation: 'Both $1010$ and $1011$ carry $Z_8 = 1$, $Z_4 = 1$ — the $Z_8Z_4$ term catches them.' },
    { label: 'Spot the 1100 and 1111 rows', formula: 'C gets $Z_8 Z_2$', explanation: 'Every pattern from $1100$ to $1111$ carries $Z_8 = 1$, $Z_2 = 1$ — the $Z_8Z_2$ term sweeps the whole upper band.' },
    { label: 'Spot the carry-out rows', formula: 'C gets $K$', explanation: 'When the top adder itself carries ($K = 1$), $s \\ge 16 \\ge 10$ — the $K$ line catches $16..19$ without reading any sum bit.' },
    { label: 'Check the low band', explanation: 'For $s \\le 9$ no term fires: either $Z_8 = 0$ (patterns $0000..1001$ with $Z_8$ only on $8, 9$ — where $Z_4 = Z_2 = 0$), or the pattern stays inside BCD. The engine verified all 200 rows agree.' },
  ], result: 'C = K + Z₈Z₄ + Z₈Z₂ — one OR of three products, exact on all 200 rows' },
  { kind: 'figure', caption: 'The BCD adder as three blocks: the top 4-bit adder forms the binary sum; the detector C = K + Z₈Z₄ + Z₈Z₂ fires exactly on s ≥ 10; the bottom adder adds 0110 when corrected. The 7+5 trace is annotated on the carry line, and the bottom adder\'s own carry-out is marked as ignored.', svg: dld53BcdAdderBlocksSvg() },
  { kind: 'para', text: 'The **three-block structure** deserves a slow read. The top adder is chapter 4\'s ripple chain reused wholesale — its sum $Z_8Z_4Z_2Z_1$ and carry $K$ are honest binary. The detector is two AND gates and a three-input OR. The bottom adder adds either $0000$ or $0110$ depending on $C$, and here is the honest subtlety: the bottom adder produces a carry-out of its own, and the design **ignores it**. That is not sloppiness. The correction can push the digit past fifteen — for instance $1100 + 0110 = 1\\;0010$ — and in every such case the carry that escapes the bottom adder is exactly the decimal carry into the next digit position, which the detector already announced through $C$. The two carries are the same fact read twice; the design keeps the $C$ copy and discards the redundant one.' },
  { kind: 'example', title: 'Illustration 2. The 47 + 35 digit-serial walkthrough', steps: [
    'Take the ones stage first: the digits are 7 and 5, incoming carry 0, so the top adder forms $7 + 5 = 1100_2 = 12$.',
    'So, the detector reads $Z_8 = 1$ and $Z_4 = 1$ — correction fires, $C = 1$.',
    'Now the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — the ignored carry-out is 1, the corrected digit is $0010$, that is decimal 2.',
    'Check the arithmetic by hand: $7 + 5 = 12 = $ digit 2 with carry 1 — matches $s \\operatorname{div} 10 = 1$, $s \\bmod 10 = 2$.',
    'Take the tens stage: digits 4 and 3, incoming carry 1 — the top adder forms $4 + 3 + 1 = 1000_2 = 8$.',
    'So, the detector stays silent ($C = 0$), the bottom adder passes the digit through, and the outgoing carry is 0.',
    'Hence the digit-serial verdict: tens 8, ones 2 — the two-stage machine has computed $47 + 35 = 82$, stage by stage, with the correction rule doing all the decimal work.',
  ] },
  { kind: 'figure', caption: 'The 7+5 correction trace as a strip: 0111 + 0101 → 1100, the detector fires on Z₈Z₄, the bottom adder adds 0110 → 1 0010, giving digit 0010 (2) and carry 1.', svg: dld53Trace75Svg() },
  { kind: 'para', text: 'One more single-digit trace seals the pattern. Add $9 + 8$: the top adder forms $10001_2$ — sum bits $0001$, carry $K = 1$. The $K$ term alone fires the detector, the bottom adder adds six to $0001$ giving $0111$, and the verdict is digit 7, carry 1: indeed $9 + 8 = 17$. Notice how the two detector terms split the work — $Z_8Z_4$ and $Z_8Z_2$ catch the ten-to-fifteen band by reading the sum bits, while $K$ catches sixteen to nineteen without reading anything. The engine verified the whole rule on all 200 valid rows.' },
  { kind: 'para', text: 'Wired digit by digit, the blocks become a **digit-serial ripple**: stage $i$\'s correction carry walks into stage $i{+}1$\'s top adder, exactly like the bit-level ripple of chapter 4 walked between full adders. Two traces pin the behaviour. $47 + 35$: stage 1 gives digit 2 carry 1, stage 2 takes $4 + 3 + 1 = 8$ carry 0 — the result is **82**. $59 + 78$: stage 1 gives digit 7 carry 1, stage 2 takes $5 + 7 + 1 = 13$, corrects to digit 3 carry 1 — and that final carry has no stage 3 to land in, so it becomes the hundreds digit outright: the result is **137**. The catalogue even sells this whole chain as one part: 82S83 is a one-package BCD adder with the look-ahead already inside, so a three-digit machine is three packages, not nine.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the correction rule is the whole question', text: 'The Digital Logic paper asks the BCD adder in exactly two shapes: state the correction rule ($C = K + Z_8Z_4 + Z_8Z_2$, fire exactly when $s \\ge 10$), and run a digit-serial trace ($47 + 35 = 82$, $59 + 78 = 137$). Both are one-step applications of the pinned rule — but the why matters for the distractors: the correction adds **6**, not 10, because the binary alphabet counts 16 while the decimal alphabet counts 10, and the six skipped patterns $1010..1111$ are precisely the gap. Practise the two traces until the stage table is reflex.' },
  { kind: 'heading', text: 'Closing the middle: from judging data to remembering it' },
  { kind: 'para', text: 'The seat\'s two halves rhyme. The comparator judges magnitude by an MSB-first algorithm cast into gates; the decimal adder counts in tens by an add-then-correct algorithm cast into three blocks. Neither needed a truth-table pilgrimage — the 512-entry and 512-entry-class censuses were defeated the same way chapter 4 defeated its explosions: reuse a known cell, add one honest patch, and let the engine count the rows. Both circuits now exist as catalogue parts — 7485 for the comparison, 82S83 for the decimal addition — and that is the chapter\'s deeper sentence: **every well-defined function the factory can cast, it will**.' },
  { kind: 'para', text: 'Next seat the catalogue goes one level lower in effort and one level higher in ambition. The decoder + OR pattern of 5.1, the select bank of 5.2 and the correction fabric of this seat all still *wire* gates by hand. The ROM and the PLA stop wiring altogether: the truth table itself becomes the part, and logic turns into memory. The judging is done; what remains is to purchase the answers.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the 1-bit comparator cell with inputs $x = 0$, $y = 1$, which output fires?', options: ['$G = x \\cdot y′$ — greater', '$E = x \\equiv y$ — equal', '$L = x′ \\cdot y$ — less', 'all three outputs fire', 'none of the outputs fire'], answer: 2, explain: 'With $x = 0$ and $y = 1$: $L = x′y = 1 \\cdot 1 = 1$ — the cell says A-side is less, which is option index 2. $G = xy′ = 0 \\cdot 0 = 0$ (distractor 1 fails), $E = x \\equiv y = 0$ since the bits differ (distractor 2 fails), and the cell\'s defining property is that EXACTLY ONE output is high per row — so "all three" and "none" both contradict the pinned 4/4 census (distractors 4 and 5 fail).' },
    { q: 'Which expression is the 2-bit comparator ladder\'s L (A < B) output?', options: ['$L = A_1′B_1 + x_1A_0′B_0$', '$L = x_1 x_0$', '$L = A_1B_1′ + x_1A_0B_0′$', '$L = x_1 + x_0$', '$L = A_0′B_0$ alone'], answer: 0, explain: 'The pinned ladder reads $L = A_1′B_1 + x_1A_0′B_0$ — the high-bit loss decided now, or a tie upstairs ($x_1$) with a low-bit loss — which is option index 0. Option 2 is the E output ($E = x_1x_0$), option 3 is the G output with its roles swapped, option 4 is an OR of tie-bits that no derivation produces, and option 5 drops the defer structure — losing at bit 0 only matters when bit 1 tied, which the bare term ignores.' },
    { q: 'In the 4-bit comparator identity (engine-verified on all 256 pairs), the equality output (A = B) is:', options: ['$A_3B_3′ + x_3A_2B_2′$', '$x_3x_2x_1 + x_0$', '$G + L$', '$x_3 + x_2 + x_1 + x_0$', '$x_3x_2x_1x_0$'], answer: 4, explain: 'Equality needs ALL four bit positions to tie — the AND of the four equality bits, $x_3x_2x_1x_0$, which is option index 4. Option 1 is the first product of the G identity, option 2 mixes a three-bit tie with a raw bit (an OR, not the required AND), option 3 is tautologically false — G and L are mutually exclusive and both zero exactly when E is one, so G + L = 0 precisely on equality, not 1 — and option 4 fires on any single tie, far too loose.' },
    { q: 'The BCD adder\'s correction detector $C = K + Z_8Z_4 + Z_8Z_2$ fires exactly when:', options: ['the top adder overflows 4 bits, always', 'the binary sum $s \\ge 10$ — the pattern left the decimal alphabet', 'either input digit equals 9', 'the bottom adder produces a carry-out', 'the incoming carry K is 1'], answer: 1, explain: 'The engine verified the detector against $s \\ge 10$ on all 200 valid rows — that is option index 1. Option 2 fails because $K$ fires only from $s \\ge 16$; the $Z_8Z_4$/$Z_8Z_2$ terms catch $10..15$ without any carry. Option 3 fails — digits of 9 with a small partner (say $9 + 0$) need no correction. Option 4 is the carry the design deliberately IGNORES, and option 5 fails because $K = 1$ is just one of the three firing ways (and never fires alone when $s \\le 15$... when K = 1, s ≥ 16, so it does fire — but the point is the detector is not K alone; rows with s = 10..15 fire without K).' },
    { q: 'Adding $47 + 35$ digit-serially with the pinned BCD adder, the stages produce:', options: ['stage 1: digit 2 carry 0; stage 2: digit 8 — result 80', 'stage 1: digit 1 carry 1; stage 2: digit 7 — result 71', 'stage 1: digit 3 carry 0; stage 2: digit 7 — result 73', 'stage 1: digit 2 carry 1; stage 2: digit 8 — result 82', 'stage 1: digit 2 carry 1; stage 2: digit 9 — result 92'], answer: 3, explain: 'The pinned trace: stage 1 takes $7 + 5 = 12$ → correction fires → digit 2, carry 1; stage 2 takes $4 + 3 + 1 = 8$, no correction → digit 8; result 82 — option index 3. Option 1 drops the stage-1 carry (then 4 + 3 = 7, not 8 — its own stage 2 contradicts its carry claim). Option 2 mis-corrects the ones digit (7 + 5 = 12 gives digit 2, not 1). Option 3 loses the carry AND misreads the tens. Option 5 invents a correction that never fires in stage 2 ($4 + 3 + 1 = 8 \\le 9$).' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Walk $A = 1011$ against $B = 0111$ through the 4-bit comparator identity and state the verdict.', solution: [
        'Take the equality bits: $x_3 = 1 \\equiv 0 = 0$, so the top bits already differ.',
        'So, every deferred term dies ($x_3 = 0$ kills $x_3A_2B_2′$ and its cousins), and the verdict is decided by the top product alone.',
        'Now evaluate $G$: its first term is $A_3B_3′ = 1 \\cdot 1 = 1$ — G fires.',
        'Check the mirror: $L$ needs $A_3′B_3 = 0 \\cdot 0 = 0$ at its top product, and no deferred term can revive it.',
        'Hence $G = 1$, $E = 0$, $L = 0$ — exactly the pinned witness: $1011$ (eleven) beats $0111$ (seven).',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Evaluate the correction detector for the single-digit addition $9 + 8$ and give the BCD verdict.', solution: [
        'Take the binary sum: $9 + 8 = 17 = 10001_2$ — sum bits $Z_8Z_4Z_2Z_1 = 0001$, top-adder carry $K = 1$.',
        'So, test the detector: $K = 1$ fires the $K$ term directly; $Z_8Z_4 = 0 \\cdot 0 = 0$ and $Z_8Z_2 = 0$ contribute nothing.',
        'Now $C = 1$, so the bottom adder adds $0110$ to the sum bits: $0001 + 0110 = 0111$.',
        'Check: $17 = $ digit 7 with carry 1 — and $0111$ is indeed 7.',
        'Hence the verdict is digit 7, carry 1 — the pinned trace, and $C$ fired from $K$ alone because $17 \\ge 16$.',
      ], answer: 'C = 1; digit 7, carry 1' },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the 2-bit ladder to decide $A = 10$ against $B = 01$, and confirm the verdict on the 16-row panel.', figures: [{ caption: 'The 2-bit comparator verdict panel: rows A = 00..11, columns B = 00..11, each cell spelling G, E or L — the A = 10, B = 01 cell reads G.', svg: dld53TwoBitPanelSvg() }], solution: [
        'Take the equality bits: $x_1 = 1 \\equiv 0 = 0$, $x_0 = 0 \\equiv 1 = 0$ — no position ties.',
        'So, both deferred products in the ladder ($x_1$-gated) die, and the top products decide alone.',
        'Now $G = A_1B_1′ + x_1A_0B_0′ = 1 \\cdot 1 + 0 = 1$ — greater fires at the top bit.',
        'Check $L = A_1′B_1 + x_1A_0′B_0 = 0 \\cdot 0 + 0 = 0$ and $E = x_1x_0 = 0$ — exactly one verdict, as the 4/4 cell law demands.',
        'Hence G = 1: ten beats one, and the panel\'s row A = 10, column B = 01 reads the same.',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Run the digit-serial ripple for $47 + 35$ and show both stages agree with the pinned result 82.', figures: [{ caption: 'The 47 + 35 two-stage trace strip: stage 1 corrects 1100 to digit 2 carry 1; stage 2 passes 1000 through as digit 8.', svg: dld53Trace4735Svg() }], solution: [
        'Take stage 1: $7 + 5 + 0 = 12 = 1100_2$; the detector sees $Z_8 = Z_4 = 1$ and fires.',
        'So, the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — corrected digit $0010$ (2), carry 1 (the ignored carry-out equals C).',
        'Now stage 2: $4 + 3 + 1 = 8 = 1000_2$; the detector stays silent ($Z_8 = 1$ but $Z_4 = Z_2 = 0$, $K = 0$).',
        'Check the detector honestly: $C = 0 + 1 \\cdot 0 + 1 \\cdot 0 = 0$ — no correction, digit 8 passes through.',
        'Hence tens 8, ones 2 — result 82, matching the pinned two-stage trace digit for digit.',
      ], answer: '82' },
      { q: 'Explain why the bottom adder\'s carry-out may be safely ignored in the three-block BCD adder.', solution: [
        'Take the case where the bottom adder carries: its input sum is at least $1010$, so $1010 + 0110 = 1\\;0000$ or beyond — the carry-out is 1 exactly when $C = 1$ caused a correction that overflows the nibble.',
        'So, ask what that escaped carry MEANS: the corrected digit kept its low four bits, and the overflow bit is the carry into the NEXT decimal position.',
        'Now compare with the detector: $C = 1$ also means $s \\ge 10$, i.e. the decimal carry into the next digit is 1 — the same fact.',
        'Check the agreement: both signals are 1 precisely on the corrected rows ($s \\ge 10$) and 0 elsewhere, on all 200 valid input rows — the two carries are one fact read twice.',
        'Hence the design keeps the C copy (it is already routed to the next stage) and discards the redundant bottom carry — no information is lost.',
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the digit-serial ripple for $59 + 78$ and explain what becomes of the final carry.', figures: [{ caption: 'The 59 + 78 double-carry strip: stage 1 gives digit 7 carry 1; stage 2 corrects to digit 3 carry 1; the final carry has no stage 3 and becomes the hundreds digit.', svg: dld53Trace5978Svg() }], solution: [
        'Take stage 1: $9 + 8 + 0 = 17 = 10001_2$ — the K term fires, correction adds $0110$ to $0001$ → digit $0111$ (7), carry 1.',
        'So, stage 2 inherits the carry: $5 + 7 + 1 = 13 = 1101_2$ — the detector fires on $Z_8Z_4$.',
        'Now the bottom adder adds $0110$: $1101 + 0110 = 1\\;0011$ — corrected digit $0011$ (3), carry 1.',
        'Check stage 3: there IS no stage 3 — a two-digit BCD adder ends here, so the escaping carry cannot be handed onward.',
        'Hence the final carry IS the hundreds digit of the answer: hundreds 1, tens 3, ones 7 — result 137, the pinned double-carry trace.',
      ], answer: '137' },
      { q: 'The classical BCD addition table needs $2^9 = 512$ rows. Show how the iterative method replaces that table with structure, and count what the machine really costs.', solution: [
        'Take the naive route first: nine inputs (two 4-bit digits + carry-in) and five outputs (four sum bits + carry) — the honest classical census is $2^9 = 512$ rows, each needing a five-bit verdict.',
        'So, replace the table with chapter 4\'s cell: the top 4-bit ripple adder computes the honest binary sum for every row at once — no table, just four full adders.',
        'Now add the ONE patch the decimal alphabet demands: the detector $C = K + Z_8Z_4 + Z_8Z_2$ (exact on all 200 valid rows) and the bottom adder adding $0000$ or $0110$.',
        'Check the bookkeeping: the structure is three blocks — top adder, detector, bottom adder — versus a 512-row read-only verdict list; the engine re-verified the composition on all 200 rows and the digit-serial chain on $47+35 = 82$ and $59+78 = 137$.',
        'Hence the catalogue price: the whole three-block machine is one package (82S83, with internal look-ahead) — the iterative escape traded a 512-row table for three reusable blocks and then cast them into silicon.',
      ] },
    ] },
  ] },
]

// ==================== seat 54 — part-dld54-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part A (sections 1-2): the factory conclusion; ROM anatomy.
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------

export function dld54RomBlockSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 300" role="img" aria-label="The ROM block diagram: n address lines enter a decoder that raises one of 2-to-the-n word lines; the selected row drives an OR plane of m output bits; the grid of programmed links stores the words">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>ROM — the truth table as a package</text>`
  // address lines
  s += `<rect x="24" y="60" width="120" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="84" y="84" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n address lines</text>`
  s += `<text x="84" y="106" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>A₀ … A₍n-1₎</text>`
  s += `<text x="84" y="136" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>selects one</text>`
  s += `<text x="84" y="154" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>of 2ⁿ words</text>`
  // decoder
  s += `<rect x="176" y="60" width="110" height="150" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="231" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n → 2ⁿ</text>`
  s += `<text x="231" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>decoder</text>`
  s += `<text x="231" y="176" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>(5.1\'s one-hot law)</text>`
  // word grid
  s += `<rect x="318" y="46" width="120" height="188" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="378" y="70" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>word grid</text>`
  const rows = [46, 78, 110, 142]
  for (const y of rows) {
    for (let c = 0; c < 4; c++) {
      const x = 334 + c * 24
      s += `<rect x="${x}" y="${y}" width="18" height="22" rx="3" fill="${c % 2 === 0 ? accent2 : accent}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1.0"></rect>`
    }
  }
  s += `<text x="378" y="226" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>links programmed 0/1</text>`
  // outputs
  s += `<line x1="296" y1="90" x2="318" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="296" y1="180" x2="318" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="90" x2="470" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="180" x2="470" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<rect x="470" y="60" width="70" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="505" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>m output</text>`
  s += `<text x="505" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>bits (OR</text>`
  s += `<text x="505" y="166" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>plane)</text>`
  s += `<text x="280" y="266" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>address in → one word line high → the stored pattern appears on the m outputs</text>`
  s += `</svg>`
  return s
}

export const blocks54a: Block[] = [
  { kind: 'heading', text: 'Stop wiring gates: program the wires' },
  { kind: 'para', text: 'Seat 5.1 ended with a decoder feeding one collector gate — minterms on tap, and the function chosen by which taps you wire. Seat 5.2 put the collector inside the package (the mux). This seat takes the pattern to its factory conclusion: **stop wiring gates altogether, and program the wires instead**. The decoder is cast in silicon once; the OR connections are left unconnected and fusable; the buyer decides the function by choosing which links survive. Two devices carry the idea. The **ROM** — read-only memory — programs the full minterm fabric: every $2^n$ word present, each output bit an honest OR of the minterm lines you link. The **PLA** — programmable logic array — goes further and programs the AND plane too, so functions that share product terms pay once for the sharing.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — logic as memory', text: 'A truth table and a memory are the same object wearing two costumes: a table of $2^n$ rows with $m$ answer bits per row, addressed by the input pattern. A ROM is that object cast into a package — "a truth table you can purchase". Read the same fabric two honest ways: as a **combinational truth-table engine** (address = inputs, outputs = the function value) or as a **storage unit** (address = location, outputs = stored word). The chapter\'s sentence is that neither reading is more true; the implementation did not change the function, and the function did not care which costume you bought it in.' },
  { kind: 'para', text: 'Where does this sit in the arc of the book? Chapter 3 taught us to find the cheapest cover of a function; chapter 4 spent those covers on hand-built gate networks; chapter 5 has been casting well-defined functions into catalogue parts. The ROM is the catalogue\'s most radical offer: it does not ask "what is the cheapest gate net for this function" — it asks "is there one package that simply holds the answer". For a small function the gate net wins; for a wide multi-output function, or a function that must be **changed** without rewiring, the memory reading wins. Engineering here is less about minimising literals and more about matching the fabric to the table.' },
  { kind: 'terms', items: [
    { term: 'ROM (read-only memory)', def: 'A one-package combinational device: $n$ address lines, $2^n$ internally decoded word lines, $m$ output bits formed by programmed OR connections — the whole truth table in silicon.' },
    { term: 'Word', def: 'One row of the stored table — the $m$ bits that appear on the outputs when one address is presented.' },
    { term: 'Address', def: 'The $n$-bit input pattern that selects exactly one word line (5.1\'s one-hot law at work inside the package).' },
    { term: 'Programmed link', def: 'The fusible (or mask-fixed) connection point between a word line and an output-bit OR gate: linked = that minterm joins that output\'s sum.' },
  ] },
  { kind: 'heading', text: 'ROM anatomy: the decoder, the grid, the OR plane' },
  { kind: 'para', text: 'Open the package. Inside, three stages sit in series. First, the **address decoder**: $n$ input lines decoded to $2^n$ word lines, exactly the one-hot law of seat 5.1 — for every address, precisely one word line is high. Second, the **word grid**: the $2^n$ word lines cross the fabric, and at each crossing sits a programmed link; a link present means "this word line feeds this column", absent means "no connection". Third, the **OR plane**: each of the $m$ output bits is one wide OR gate collecting the columns its links join. Present an address, one word line goes high, and the stored pattern for that row appears on the outputs. Nothing in the device remembers in the sequential sense — chapter 6 will add that — the "memory" here is purely the **permanence of the programming**: the table survives power-off because the links are physical.' },
  { kind: 'figure', caption: 'The ROM block diagram: n address lines enter the n → 2ⁿ decoder (5.1\'s one-hot law); the decoder raises one word line; the word grid\'s programmed links decide which columns of that row feed the m output OR gates. Address in — one stored word out.', svg: dld54RomBlockSvg() },
  { kind: 'para', text: 'Two vocabularies, one fabric — and each vocabulary asks its own sizing question. The truth-table reader asks: "how many input variables can I decode?" The memory reader asks: "how many locations of how many bits can I store?" Both answers come from the same arithmetic. An $n$-address, $m$-bit ROM decodes $2^n$ words and stores $2^n \\times m$ bits total. Count the bits first and the organisation follows: a part advertised as 2048 bits could be organised $512 \\times 4$ — nine address lines ($2^9 = 512$), four output bits per word — or $256 \\times 8$, or $128 \\times 16$. The organisation is a choice the manufacturer prints on the package; the bit total is the fabric\'s size.' },
  { kind: 'table', caption: 'The sizing trio — the pinned worked counts (engine-verified in pins-dld5.txt, section M)', head: ['Package claim', 'Address lines needed', 'Words × word width', 'Total bits'], rows: [
    ['$32 \\times 8$ ROM', '$5$ ($2^5 = 32$)', '$32$ words × 8 bits', '$32 \\times 8 = 256$ bits'],
    ['2048-bit part, $512 \\times 4$', '$9$ ($2^9 = 512$)', '$512$ words × 4 bits', '$512 \\times 4 = 2048$ bits'],
    ['8 address lines, 4-bit words', '$8$', '$256$ words × 4 bits', '$256 \\times 4 = 1024$ bits'],
  ] },
  { kind: 'example', title: 'Worked sizing — reading a package label', steps: [
    'Take the label "$32 \\times 8$ ROM": the first number is words, the second is bits per word.',
    'So, address lines satisfy $2^n = 32$, which reads off the powers table as $n = 5$ — five input pins decode the thirty-two word lines.',
    'Now the storage: $32$ words of $8$ bits each hold $32 \\times 8 = 256$ bits of fabric.',
    'Check the inverse reading: a 2048-bit fabric organised $512 \\times 4$ needs $2^9 = 512$, so nine address lines and four outputs — the same 2048 bits could instead be sold as $256 \\times 8$ (eight address lines, eight outputs).',
    'Hence the habit: **words drive address pins, word width drives output pins, and their product drives the fabric** — three numbers, one package.',
  ] },
  { kind: 'para', text: 'One honest warning before the flagship. The decoder inside a $2^n$-word ROM is a full $n \\to 2^n$ one-hot fabric — seat 5.1\'s expander tree, cast permanently in silicon. That completeness is the ROM\'s power (ANY function of $n$ variables fits, no minimisation required) and its waste (a function with three product terms still pays for all $2^n$ decoded rows). The PLA in the second half of this lesson exists precisely to sell back that waste. Keep the trade in mind as we walk the flagship table next: the ROM is the **full-minterm fabric**, and it is honest about it.' },
]

// ==================== seat 54 — part-dld54-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part B (sections 3-4): the flagship 8x4 ROM (binary → Gray +
// parity word census) and the BCD → excess-3 converter ROM. CS RUN 26.
// Builders defined here (called by part-c exercises): dld54WordCensusGridSvg,
// dld54Excess3StripSvg.
// ---------------------------------------------------------------------------

export function dld54WordCensusGridSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 520 362" role="img" aria-label="The eight-word census of the flagship 8 by 4 ROM: addresses 000 to 111 down the side, the four stored bits G2, G1, G0 and P per row, Gray columns in blue and the parity column in violet" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="74" y="34" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>address</text>`
  const heads: Array<[string, number, string]> = [['G2', 149, accent], ['G1', 213, accent], ['G0', 277, accent], ['P', 341, accent2]]
  for (const [t, x, c] of heads) {
    s += `<text x="${x}" y="34" text-anchor="middle" font-size="13" fill="${c}" ${halo}>${t}</text>`
  }
  const census: Array<[string, string]> = [
    ['000', '0000'], ['001', '0011'], ['010', '0111'], ['011', '0100'],
    ['100', '1101'], ['101', '1110'], ['110', '1010'], ['111', '1001'],
  ]
  const colX = [118, 182, 246, 310]
  for (let r = 0; r < 8; r++) {
    const y = 48 + r * 30
    const addr = census[r][0]
    const word = census[r][1]
    s += `<text x="74" y="${y + 19}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${addr}</text>`
    for (let c = 0; c < 4; c++) {
      const bit = word[c]
      const base = c === 3 ? accent2 : accent
      s += `<rect x="${colX[c]}" y="${y}" width="62" height="26" rx="5" fill="${base}" fill-opacity="${bit === '1' ? 0.18 : 0.10}" stroke="${base}" stroke-width="1.2"></rect>`
      s += `<text x="${colX[c] + 31}" y="${y + 18.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${bit === '1' ? base : muted}" ${halo}>${bit}</text>`
    }
  }
  s += `<text x="118" y="312" font-size="12" fill="${accent}" ${halo}>G2 = b2 · G1 = b2 ⊕ b1 · G0 = b1 ⊕ b0 — binary → Gray</text>`
  s += `<text x="118" y="330" font-size="12" fill="${accent2}" ${halo}>P = b2 ⊕ b1 ⊕ b0 — 1 exactly on the odd-weight addresses</text>`
  s += `<text x="118" y="348" font-size="12" fill="${muted}" ${halo}>8 words × 4 bits = 32 stored cells · 3 address lines</text>`
  s += `</svg>`
  return s
}

export function dld54Excess3StripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 410" role="img" aria-label="The excess-3 converter ROM strip: ten rows, each showing a BCD address pattern from 0000 to 1001, an arrow, and the stored excess-3 word from 0011 to 1100, with the three engine witness rows highlighted" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="91" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>BCD address</text>`
  s += `<text x="206" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>stored word</text>`
  s += `<text x="290" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>digit + 3</text>`
  const witnesses = new Set([0, 5, 9])
  for (let i = 0; i < 10; i++) {
    const y = 42 + i * 30
    const addr = i.toString(2).padStart(4, '0')
    const word = (i + 3).toString(2).padStart(4, '0')
    const hot = witnesses.has(i)
    s += `<text x="34" y="${y + 17}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${i}</text>`
    s += `<rect x="56" y="${y}" width="70" height="24" rx="5" fill="${accent}" fill-opacity="${hot ? 0.18 : 0.10}" stroke="${accent}" stroke-width="1.3"></rect>`
    s += `<text x="91" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="${hot ? 600 : 400}" fill="${ink}" ${halo}>${addr}</text>`
    s += `<line x1="132" y1="${y + 12}" x2="152" y2="${y + 12}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<polygon points="152,${y + 7} 152,${y + 17} 159,${y + 12}" fill="${muted}"></polygon>`
    s += `<rect x="164" y="${y}" width="84" height="24" rx="5" fill="${accent2}" fill-opacity="${hot ? 0.18 : 0.10}" stroke="${accent2}" stroke-width="1.3"></rect>`
    s += `<text x="206" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="${hot ? 600 : 400}" fill="${ink}" ${halo}>${word}</text>`
    s += `<text x="258" y="${y + 17}" font-size="12" fill="${muted}" ${halo}>${i} + 3 = ${i + 3}</text>`
  }
  s += `<text x="56" y="364" font-size="12" fill="${ink}" ${halo}>ten valid rows — 1010…1111 never occur as BCD addresses</text>`
  s += `<text x="56" y="382" font-size="12" fill="${accent2}" ${halo}>highlighted: the engine witnesses 0→0011, 5→1000, 9→1100</text>`
  s += `<text x="56" y="400" font-size="12" fill="${muted}" ${halo}>largest stored word 1100 = 12 — still inside four bits</text>`
  s += `</svg>`
  return s
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The flagship ROM: binary to Gray and parity in one lookup' },
  { kind: 'para', text: 'Part a stripped the ROM to its skeleton: address lines into a decoder, decoder outputs selecting rows of a word grid, word grid driving the data lines. Now we buy one and fill it with our own census. The flagship is an $8 \\times 4$ ROM — three address lines carry a 3-bit binary number $b_2 b_1 b_0$, and the stored word at each address is the four-bit package $(G_2, G_1, G_0, P)$. Its contents cash in three connections you already own: $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$ and $G_0 = b_1 \\oplus b_0$ are exactly the binary-to-Gray conversion chapter 1.6 studied, while $P = b_2 \\oplus b_1 \\oplus b_0$ is the odd-parity function of chapter 1.5 — the same function the decoder lesson of 5.1 realised with a decoder and one OR gate. The fabric therefore holds 8 words of 4 bits: 32 stored cells, selected by 3 address lines. And at run time nothing is computed at all — the address selects a row, and the row simply appears on the outputs.' },
  { kind: 'example', title: 'Illustration 1. The flagship ROM walked address by address', steps: [
    'Take the first address $b_2 b_1 b_0 = 000$ and dress it in the formulas: $G_2 = 0$, $G_1 = 0 \\oplus 0 = 0$, $G_0 = 0 \\oplus 0 = 0$, $P = 0 \\oplus 0 \\oplus 0 = 0$ — the stored word is $0000$.',
    'So, at $001$ the top two address bits still agree ($G_1 = 0 \\oplus 0 = 0$) but the bottom pair differs ($G_0 = 0 \\oplus 1 = 1$) and the weight is odd ($P = 0 \\oplus 0 \\oplus 1 = 1$): the word is $0011$.',
    'Now, at $010$ the top pair differs for the first time ($G_1 = 0 \\oplus 1 = 1$), the bottom pair agrees ($G_0 = 1 \\oplus 0 = 1$), and $P = 0 \\oplus 1 \\oplus 0 = 1$ — the word is $0111$.',
    'So, at $011$ both low pairs differ: $G_0 = 1 \\oplus 1 = 0$ and the weight is even ($P = 0 \\oplus 1 \\oplus 1 = 0$), giving the word $0100$.',
    'Now, cross into the second half at $100$: $G_2$ rises to $1$, $G_1 = 1 \\oplus 0 = 1$, $G_0 = 0 \\oplus 0 = 0$, and $P = 1 \\oplus 0 \\oplus 0 = 1$ — the word is $1101$.',
    'So, at $101$: $G_1 = 1 \\oplus 0 = 1$, $G_0 = 0 \\oplus 1 = 1$, and $P = 1 \\oplus 0 \\oplus 1 = 0$ (two ones, even weight) — the word is $1110$.',
    'Now, at $110$ the top pair agrees again ($G_1 = 1 \\oplus 1 = 0$), $G_0 = 1 \\oplus 0 = 1$, and $P = 1 \\oplus 1 \\oplus 0 = 0$ — the word is $1010$.',
    'Check the last row $111$: $G_1 = 1 \\oplus 1 = 0$, $G_0 = 1 \\oplus 1 = 0$, and $P = 1 \\oplus 1 \\oplus 1 = 1$ (three ones, odd) — the word is $1001$, agreeing with the census table below.',
    'Hence all eight words are exactly the pinned census — $0000$, $0011$, $0111$, $0100$, $1101$, $1110$, $1010$, $1001$ — and the same rows emerge from the gate network and from the memory: agreement on all $8$ of $8$ rows.',
  ], answer: 'Eight addresses, eight words — 0000, 0011, 0111, 0100, 1101, 1110, 1010, 1001 — the gate costume and the memory costume agree on 8 of 8 rows.' },
  { kind: 'table', caption: 'The full word census of the flagship $8 \\times 4$ ROM — all eight words printed, engine-verified row by row. Read down: 8 words × 4 bits = 32 stored cells.', head: ['Address', 'G2', 'G1', 'G0', 'P', 'Stored word'], rows: [
    ['000', '0', '0', '0', '0', '0000'],
    ['001', '0', '0', '1', '1', '0011'],
    ['010', '0', '1', '1', '1', '0111'],
    ['011', '0', '1', '0', '0', '0100'],
    ['100', '1', '1', '0', '1', '1101'],
    ['101', '1', '1', '1', '0', '1110'],
    ['110', '1', '0', '1', '0', '1010'],
    ['111', '1', '0', '0', '1', '1001'],
  ] },
  { kind: 'terms', items: [
    { term: 'Stored word', def: 'the m-bit pattern a ROM holds for one address and delivers on its output lines whenever that address is selected — four bits per address in our flagship.' },
    { term: 'Word census', def: 'the complete address-to-word list of a ROM, every row with no gaps — the honest description of everything the package knows.' },
    { term: 'Programming', def: 'the one-time hardware step that fixes the contents — links are left intact or fused open, cells set or cleared — after which the fabric never changes under normal operation.' },
  ] },
  { kind: 'heading', text: 'Reading the census: where the Gray and parity structure lives' },
  { kind: 'para', text: 'Read the census column by column and the design reappears out of the table. The $G_2$ column is the address bit $b_2$ verbatim — zeros down the first half of the table, ones down the second — which is to say, a stored wire. The $G_1$ column carries a 1 exactly on the four addresses whose top two bits disagree, and the $G_0$ column on the four whose bottom two bits disagree; each of those columns is a single two-input exclusive-OR of address bits. The $P$ column marks the odd-weight rows — the addresses $001$, $010$, $100$ and $111$, the patterns carrying an odd number of ones — which is chapter 1.5\'s parity census wearing a memory costume. Four cheap expressions, none needing more than two XOR gates, laid out as thirty-two remembered answers.' },
  { kind: 'para', text: 'Now read only the three Gray columns down the page, ignoring $P$ for a moment: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. Successive rows differ in exactly one bit — the defining walk of the Gray code chapter 1.6 introduced — and the ROM reproduces that walk automatically, because the chain $b_2$, then $b_2 \\oplus b_1$, then $b_1 \\oplus b_0$ is precisely how that code is generated. The parity column breaks the one-bit-at-a-time grace on purpose: between the words for $000$ and $001$, two stored bits change at once, because the error-detection bit answers a different question than the code bits do. One address, one word, two jobs finished together — code conversion and parity generation sharing a single lookup. That sharing is not an accident of this census; it is the economy the whole chapter is organised around, and the programmable logic array ahead will push it further.' },
  { kind: 'para', text: 'Here is the section\'s pinned point, stated plainly. The same eight-row table can be **computed** by a gate network — one wire for $G_2$, one exclusive-OR for $G_1$, one for $G_0$, and a cascade of two XORs for $P$ — or **stored** in memory as thirty-two programmed cells. The engine evaluated both costumes at every address: they agree on 8 of 8 rows, bit for bit, with no row where the wire logic and the lookup logic diverge. The function did not change; its implementation did. A gate net re-derives the answer from the input bits every time it is asked; a ROM answers from a list that was worked out once, at programming time, and never re-derived again.' },
  { kind: 'derivation', title: 'One census, two implementations', statement: 'Claim: the gate network and the programmed memory return the same four-bit word at every one of the eight addresses of the flagship census.', steps: [
    { label: 'Row rule', formula: 'G_2 = b_2, \\qquad G_1 = b_2 \\oplus b_1, \\qquad G_0 = b_1 \\oplus b_0, \\qquad P = b_2 \\oplus b_1 \\oplus b_0', explanation: 'The four stored expressions: one wire, two two-input exclusive-ORs, and the two-XOR parity cascade.' },
    { label: 'Gate costume', formula: '(G_2, G_1, G_0, P) = f(b_2, b_1, b_0) \\text{ computed on every use}', explanation: 'Logic re-derives each answer from the address bits at run time; the answer exists only while the inputs do.' },
    { label: 'Memory costume', formula: '8 \\times 4 = 32 \\text{ programmed cells, selected by } 3 \\text{ address lines}', explanation: 'The same rows written into the fabric once at programming time; at run time the address merely selects and reads.' },
    { label: 'Agreement', formula: '\\text{gates}(b) = \\text{memory}(b) \\text{ on all } 8 \\text{ rows}', explanation: 'Illustration 1 walked all eight addresses through both costumes and found no divergent row.' },
  ], result: 'The function did not change — its implementation did: computed by gates or remembered by memory, the census is the same eight words, agreeing 8 of 8.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two costumes', text: 'Neither implementation is the "real" circuit — the truth table is the function, and the costumes are where you pay. The gate costume pays in silicon and in propagation delay on every question, but it can be minimised when the function has structure to exploit. The memory costume pays once, at programming time, and thereafter every question costs one address and one read — even for a table with no structure at all. Our flagship flatters the gates, because three XOR relations and a wire compress it; the converter ROM of the next section is a table with almost no structure, and there the memory costume starts to look like the honest choice.' },
  { kind: 'para', text: 'One more reading, and it is the deepest one: the ROM does not know its address is a number. The patterns $000$ through $111$ are room numbers — labels for eight rows of stored silicon — and the census alone decides what each room contains. We chose contents that make the labels behave like a binary count, because that choice made the Gray and parity structure visible; a different programming would turn the same fabric into a character generator, a code translator, or pure nonsense. That indifference is the ROM\'s universality: any function of three inputs with four outputs fits this package, because any such function IS an eight-word, four-bit census. Chapter 2 proved that every Boolean function owns a minterm list — the ROM is that proof you can purchase, programmed rather than proved.' },
  { kind: 'heading', text: 'The converter ROM: BCD to excess-3 as ten stored words' },
  { kind: 'para', text: 'Chapter 4.4 built a converter this section will buy instead of build: binary-coded decimal in, excess-3 out. There the question was the gate question — what is the cheapest net of AND, OR and inverters that realises the four output functions? — and the answer was mined with K-maps, shared product terms and the multilevel transformations of chapter 4. The ROM asks a different question entirely: is there one package that simply holds the answer? Address the package with the BCD pattern of a decimal digit and it returns that digit\'s excess-3 pattern — the digit\'s value plus three, the second code chapter 1.6 introduced alongside BCD itself. Same ten-row behaviour at the terminals; an utterly different engineering story behind the terminals.' },
  { kind: 'para', text: 'Size the purchase honestly before filling it. A 4-bit address space offers sixteen patterns, but a BCD digit only ever occupies ten of them — the six patterns from $1010$ upward are never valid addresses, so the converter needs ten useful words, not sixteen: the ten-word bound. The arithmetic rule for the contents is a one-liner — stored word = digit $+ 3$ — and it stays comfortably inside four bits, because the largest valid digit $9$ maps to $12$, written $1100$. Every valid address therefore holds a legal four-bit word, and the six never-addressed rows impose no constraint at all on the programming.' },
  { kind: 'table', caption: 'The converter ROM\'s ten useful words: address = the BCD pattern, stored word = digit + 3 — the ten-word bound, with the largest word $1100$ (twelve) still inside four bits.', head: ['Digit', 'Address (BCD)', 'Stored word (excess-3)'], rows: [
    ['0', '0000', '0011'],
    ['1', '0001', '0100'],
    ['2', '0010', '0101'],
    ['3', '0011', '0110'],
    ['4', '0100', '0111'],
    ['5', '0101', '1000'],
    ['6', '0110', '1001'],
    ['7', '0111', '1010'],
    ['8', '1000', '1011'],
    ['9', '1001', '1100'],
  ] },
  { kind: 'para', text: 'Read the strip top to bottom and a personality appears that the gate net of chapter 4 never showed. Address follows address in binary count and word follows word in the same count shifted by three — ten rows in strict monotonic order, no gaps, no surprises. That regularity is real, but the ROM does not use it: nothing in the fabric knows that row $0100$ follows $0011$, and if the specification changed to some scrambled code tomorrow, the same ten rows would hold the scrambled answer just as happily. The regularity belonged to the function; the fabric belongs only to the table. Keep that distinction handy the next time a specification brags about how orderly its contents look.' },
  { kind: 'para', text: 'Spot-check the strip against the engine\'s witnesses before trusting it wholesale. Digit $0$ is addressed as $0000$ and answers $0011$ — zero plus three. Digit $5$ is addressed as $0101$ and answers $1000$ — five plus three is eight. Digit $9$ is addressed as $1001$ and answers $1100$ — the largest word in the table, and still a legal four-bit pattern. And notice what the ROM did NOT do: it did not add. The increment by three happened once, when the table was worked out and programmed; at run time the package performs no arithmetic whatsoever — it selects a row and reads it out. That is the whole personality of logic as memory: computation moved from every use to one programming.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the six rows the converter never talks about', text: 'The ten-word bound is a promise, not a safeguard. If faulty upstream logic ever drives $1011$ onto the address lines, the ROM will cheerfully return whatever that row holds — the converter guarantees nothing for the six invalid patterns, exactly as chapter 4\'s don\'t-care minimisation assumed they never occur. And notice the boundary hiding inside the code itself: past the largest digit, digit-plus-three soon stops fitting in four bits, which is one more reason those rows are left unaddressed rather than filled. Valid inputs only — the same contract chapter 3\'s maps and chapter 4\'s minimised nets lived on.' },
  { kind: 'para', text: 'So when does the memory costume win? Make the comparison a ledger rather than a slogan. Gates win when the function is small and structured — a wire and four exclusive-ORs are cheaper in silicon than thirty-two programmed cells, and the flagship\'s structure is exactly the kind that maps and XOR censuses were built to find. Memory wins when the table is irregular, when it arrives as a specification rather than an equation, or when many outputs must answer together: one lookup serves all four bits of the converter\'s word at once. Memory also wins on redesign — changing the function means reprogramming the fabric, not rewiring a board. Chapter 4 optimised gate nets because the gate costume was the only costume on the rack; this chapter hangs the second one beside it and makes the choice an explicit engineering decision.' },
  { kind: 'list', items: [
    'Small and structured: gates win — the flagship\'s wire and four XORs beat 32 programmed cells on area and delay.',
    'Irregular or handed down as a table: memory wins — the converter\'s ten words were never going to fall out of one tidy equation.',
    'Many outputs per address: memory wins again — one lookup serves all four bits of the stored word simultaneously.',
    'Function may change later: memory wins on design time — reprogram the fabric rather than rewire the board.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — size it, then read it', text: 'GATE questions on ROM realisations rarely ask you to minimise — they ask you to size and to read. Size: how wide is the address of a converter with ten useful words? Four lines, because the address is the four-bit BCD pattern and the six invalid rows simply go unused. Read: at address $0110$ the converter returns $1001$, since six plus three is nine. Practise both directions — given the census, state the word at an address; given the intended function, state how many words the package must hold. Both are one-step questions once the table is in front of you.' },
  { kind: 'para', text: 'One honest sentence closes this section and aims it forward. The converter ROM is truthful but potentially wasteful: the fabric decodes every address pattern into its own row — the full minterm machinery of chapter 2, purchased whether or not the stored functions share anything. Our flagship\'s outputs did share structure — all four come from the same three address bits through cheap XORs — yet the ROM never exploits that sharing; it pays for the complete $2^n$-row decode regardless. The next section asks the follow-up that the waste demands: if two outputs can be written with the same handful of product terms, why buy a full decoder to express them? Breaking the decoder\'s monopoly on minterms is the programmable logic array\'s whole idea, and it is where the chapter goes next.' },
]

// ==================== seat 54 — part-dld54-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part C (sections 5-7 + quiz + exercises). CS RUN 26.
// Builders defined here (called by the exercises below and available seat-wide):
// dld54PlaFabricSvg, dld54ParityCheckerboardSvg.
// Builders called from part-b (hoisted at orchestrator concatenation):
// dld54WordCensusGridSvg, dld54Excess3StripSvg.
// ---------------------------------------------------------------------------

export function dld54PlaFabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 344" role="img" aria-label="A PLA fabric: inputs A, B, C and their complements cross four product-term lines in the programmable AND plane with programmed links marked by times symbols; the OR plane taps A-prime B and A B-prime for G1 and B-prime C and B C-prime for G0; the four program-table rows stand to the right" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="280" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The PLA fabric — four shared product terms, two outputs</text>`
  const ins: Array<[string, number, string]> = [['A', 64, ink], ['A′', 82, muted], ['B', 100, ink], ['B′', 118, muted], ['C', 136, ink], ['C′', 154, muted]]
  for (const [t, x, c] of ins) {
    s += `<text x="${x}" y="44" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<line x1="${x}" y1="50" x2="${x}" y2="270" stroke="${muted}" stroke-width="1.2"></line>`
  }
  s += `<rect x="44" y="86" width="204" height="216" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="146" y="296" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable AND plane</text>`
  const ys = [120, 156, 192, 228]
  const ptCol = [accent, accent, accent2, accent2]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="44" y1="${ys[i]}" x2="246" y2="${ys[i]}" stroke="${ptCol[i]}" stroke-width="1.5"></line>`
    s += `<rect x="246" y="${ys[i] - 10}" width="28" height="20" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.3"></rect>`
  }
  const marks: Array<[number, number]> = [[82, 120], [100, 120], [64, 156], [118, 156], [118, 192], [136, 192], [100, 228], [154, 228]]
  for (const [x, y] of marks) {
    s += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>×</text>`
  }
  s += `<line x1="274" y1="120" x2="352" y2="122" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="156" x2="352" y2="146" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="192" x2="352" y2="212" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="228" x2="352" y2="236" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<text x="313" y="113" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>A′B</text>`
  s += `<text x="313" y="143" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>AB′</text>`
  s += `<text x="313" y="194" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>B′C</text>`
  s += `<text x="313" y="224" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>BC′</text>`
  s += `<rect x="344" y="98" width="76" height="162" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<rect x="352" y="106" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="137" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="133" x2="436" y2="133" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<text x="440" y="137" font-size="13" fill="${accent}" ${halo}>G₁</text>`
  s += `<rect x="352" y="196" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="227" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="223" x2="436" y2="223" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="440" y="227" font-size="13" fill="${accent2}" ${halo}>G₀</text>`
  s += `<text x="382" y="276" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable OR plane</text>`
  s += `<text x="480" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>A B C</text>`
  s += `<text x="530" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>out</text>`
  const rows: Array<[string, number, string]> = [['01−', 124, ink], ['10−', 160, ink], ['−01', 196, ink], ['−10', 232, ink]]
  for (const [t, y, c] of rows) {
    s += `<text x="480" y="${y}" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<text x="530" y="${y}" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>T/T</text>`
  }
  s += `<text x="44" y="312" font-size="11.5" fill="${muted}" ${halo}>sim: G₁ = A′B + AB′ · G₀ = B′C + BC′ — pinned on all 8 addresses</text>`
  s += `<text x="44" y="328" font-size="11.5" fill="${muted}" ${halo}>82S100 census: 16 inputs × 48 product terms × 8 outputs</text>`
  s += `</svg>`
  return s
}

export function dld54ParityCheckerboardSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 400" role="img" aria-label="Two three-variable maps of the parity bit: P has ones on the isolated checkerboard cells m1 m2 m4 m7 and P-prime on m0 m3 m5 m6; no two ones share an edge in either map, so neither output can be grouped" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="240" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The parity checkerboard — four isolated ones, no grouping</text>`
  const colX = [107, 181, 255, 329]
  const colNames = ['00', '01', '11', '10']
  s += `<text x="52" y="50" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>b₂↓</text>`
  for (let i = 0; i < 4; i++) {
    s += `<text x="${colX[i]}" y="50" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${colNames[i]}</text>`
  }
  const drawPanel = (y0: number, vals: string[], mids: string[], hot: boolean[]) => {
    for (let r = 0; r < 2; r++) {
      const ry = y0 + r * 56
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c
        const cx = 70 + c * 74
        const base = hot[idx] ? accent : muted
        s += `<rect x="${cx}" y="${ry}" width="74" height="52" rx="6" fill="${base}" fill-opacity="${hot[idx] ? 0.18 : 0.10}" stroke="${base}" stroke-width="${hot[idx] ? 1.5 : 1.1}"></rect>`
        s += `<text x="${cx + 8}" y="${ry + 15}" font-size="11" fill="${muted}" ${halo}>${mids[idx]}</text>`
        s += `<text x="${cx + 37}" y="${ry + 33}" text-anchor="middle" font-size="14" font-weight="${hot[idx] ? 600 : 400}" fill="${hot[idx] ? accent : muted}" ${halo}>${vals[idx]}</text>`
      }
    }
  }
  // P panel: ones on m1, m2, m4, m7
  s += `<text x="52" y="92" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="144" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(62, ['0', '1', '0', '1', '1', '0', '1', '0'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [false, true, false, true, true, false, true, false])
  s += `<text x="240" y="192" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>P = Σm(1, 2, 4, 7) — each one stands alone: 4 terms</text>`
  // P-prime panel: ones on m0, m3, m5, m6
  s += `<text x="52" y="244" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="296" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(214, ['1', '0', '1', '0', '0', '1', '0', '1'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [true, false, true, false, false, true, false, true])
  s += `<text x="240" y="344" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>P′ = Σm(0, 3, 5, 6) — the mirror: 4 terms again</text>`
  s += `<text x="240" y="370" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>any two ones differ in two variables — no shared edge</text>`
  s += `<text x="240" y="388" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the T/C choice is a tie: P and P′ each cost four terms</text>`
  s += `</svg>`
  return s
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'ROM types: the permanence ladder' },
  { kind: 'para', text: 'A programmed ROM begs an obvious set of questions: who does the programming, when, and can it ever be undone? The industry answers on a ladder of permanence, and the bottom rung is **mask-programmed ROM**: the customer submits the truth table, the vendor cuts a custom mask that produces the required paths during fabrication, and the part arrives already carrying its census. The mask carries a charge, so mask programming is economical only for large quantities of the same configuration — the fee amortises across a production run, not a one-off prototype.' },
  { kind: 'para', text: 'The next rung is the **PROM**, bought for small quantities. It ships with every bit in a uniform initial state and every link intact; the user programs it once, in the lab, with a PROM programmer that applies current pulses through the output terminals — a blown link defines one stored state, an intact link the other, and a wrongly programmed part is discarded, not corrected. Above it sits the **EPROM**: ultraviolet light discharges the gates that store the bits, the fabric returns to its initial state, and the part can be reprogrammed — whole chip at a time. The top rung is the electrically erasable **EAROM/EEPROM** class, restructured with electrical signals alone.' },
  { kind: 'terms', items: [
    { term: 'Mask programming', def: 'factory-time programming — the vendor fabricates a custom mask from the truth table the customer submits; economical only at large quantities of the same configuration.' },
    { term: 'Fusible link', def: 'the PROM\'s programming element — an intact link is one stored state, a link blown open by a current pulse is the other; irreversible, so a wrong pattern means a discarded part.' },
    { term: 'Electrically erasable ROM', def: 'the EAROM/EEPROM class — erasable and rewritable by electrical signals rather than ultraviolet light; the ladder\'s most flexible rung.' },
  ] },
  { kind: 'table', caption: 'The permanence ladder: the same truth table ships on every rung — only the commitment changes. On every rung, programming is a hardware procedure.', head: ['Rung', 'Programmed by', 'How', 'Can it change?'], rows: [
    ['Mask-programmed ROM', 'the manufacturer, at fabrication', 'a custom mask cuts the paths', 'never — the pattern is silicon'],
    ['PROM', 'the user, once, in the lab', 'current pulses fuse links open', 'never — a broken link is final'],
    ['EPROM', 'the user, reprogrammable', 'ultraviolet light resets the fabric', 'yes — whole chip at a time'],
    ['Electrically erasable', 'the user, in the field', 'electrical signals erase and rewrite', 'yes — no lamp required'],
  ] },
  { kind: 'para', text: 'Notice what does NOT change as you climb: the truth table is identical on every rung — the flagship census and the converter strip would behave byte-for-byte the same on any of them. The rung is an economics decision, not a logic decision: prototype on the erasable rungs, then freeze the design and mask-program it at volume. The function did not change; the permanence of its storage did — the two-costumes refrain, now applied to purchasing.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — programming is a hardware word', text: 'Every rung programs by physical process: a mask cut in fabrication, current pulses fusing links, ultraviolet radiation discharging storage gates. No instruction stream ever rewrites the fabric — the word "programming" is doing overtime, and the exam likes to catch readers who assume a ROM is reprogrammed by running code on it. On the irreversible rungs there is no undo button, only a bin for discarded parts.' },
  { kind: 'heading', text: 'The PLA: paying only for the product terms you use' },
  { kind: 'para', text: 'The converter section closed with an honest complaint: a ROM decodes every address into its own row, purchasing the complete minterm fabric of chapter 2 whether or not the stored functions share anything. Chapter 3\'s map method taught the economy the ROM ignores — functions worth implementing together usually SHARE product terms. When your functions factor into a handful of shared products, buying the full $2^n$-row decode is paying full price for a discount fabric. The **programmable logic array**, PLA, cashes that lesson out in silicon.' },
  { kind: 'para', text: 'A PLA is similar to a ROM in concept, but it does not provide full decoding and does not generate all the minterms. The fixed decoder is replaced by a **programmable AND plane** — a bank of $k$ AND gates, each programmed to generate one chosen product term of the inputs and their complements. The terms feed a **programmable OR plane**, where each output\'s OR gate taps whichever terms its function needs, and an optional output-inversion stage lets any output be used true or complemented. Like a ROM, a PLA may be mask-programmable or field-programmable: the permanence ladder applies to PLAs exactly as to ROMs.' },
  { kind: 'terms', items: [
    { term: 'Programmable AND plane', def: 'the PLA\'s bank of k AND gates, each programmed to produce one chosen product term of the inputs and their complements — it replaces the ROM\'s full minterm decoder.' },
    { term: 'Sum term', def: 'a PLA output — the OR gate programmed to tap whichever product terms its function needs; the number of sum terms equals the number of outputs.' },
    { term: 'Program table', def: 'the PLA\'s complete design artifact — one row per product term, inputs marked 1, 0 or − (no opinion), outputs marked T (used true) or C (used complemented).' },
  ] },
  { kind: 'figure', caption: 'The flagship PLA fabric: inputs A, B, C and their complements cross four product-term lines in the AND plane — each × is a programmed link, eight marks building four two-literal terms — and the OR plane taps A′B and AB′ for G₁, B′C and BC′ for G₀. The four program-table rows stand beside the fabric.', svg: dld54PlaFabricSvg() },
  { kind: 'para', text: 'Our flagship pair comes straight out of the $8 \\times 4$ ROM\'s census. Take the address bits as the PLA\'s inputs — $A = b_2$, $B = b_1$, $C = b_0$ — and look at the two middle output columns. $G_1 = A′B + AB′$, true exactly on minterms 2, 3, 4, 5 — the addresses where the top two bits disagree — and $G_0 = B′C + BC′$, true on minterms 1, 2, 5, 6 — where the bottom two disagree. The pair uses FOUR distinct product terms, $A′B$, $AB′$, $B′C$, $BC′$, all four shared: $G_1$ taps the first two, $G_0$ the last two. A ROM decodes all eight minterms to carry these two functions; the PLA builds only the four the pair uses.' },
  { kind: 'example', title: 'Illustration 2. The (G1, G0) PLA program-table derivation', steps: [
    'Take $G_1 = A′B + AB′$ and translate each term into input marks: $A′B$ wants $A = 0$, $B = 1$, no opinion on $C$ — the row $01-$; $AB′$ wants $A = 1$, $B = 0$, $C$ free — the row $10-$.',
    'So, do the same for $G_0 = B′C + BC′$: $B′C$ gives row $-01$ and $BC′$ gives row $-10$. Four distinct product terms, each a two-literal cut across the 3-bit address.',
    'Now mark the outputs: neither $G_1$ nor $G_0$ needs its complement, so both columns read T — the T/C choice is $T/T$, plain AND-OR with no programmed inversion.',
    'Check the sharing: $G_1$ taps rows $01-$ and $10-$; $G_0$ taps $-01$ and $-10$ — two terms per output, four for the pair, none duplicated.',
    'Check the behaviour: the AND-OR simulation of these four rows reproduces $(G_1, G_0)$ at every one of the 8 addresses — the same columns the $8 \\times 4$ ROM stores, earned with four terms instead of a full minterm decode.',
    'Hence the program table is the entire design artifact: four rows — $01-$, $10-$, $-01$, $-10$ — with outputs $T/T$, handed to the vendor or a programmer, never a gate schematic.',
  ], answer: 'Four program rows — 01−, 10−, −01, −10 with outputs T/T — reproduce (G1, G0) on all 8 addresses.' },
  { kind: 'table', caption: 'The flagship program table: inputs marked 1, 0 or −; outputs marked T or C. Both outputs read T — AND-OR, no inversion. Four rows, four terms, every term serving exactly one output of the pair.', head: ['Product term', 'A', 'B', 'C', 'Taps', 'G₁', 'G₀'], rows: [
    ['A′B', '0', '1', '−', 'G₁', 'T', 'T'],
    ['AB′', '1', '0', '−', 'G₁', 'T', 'T'],
    ['B′C', '−', '0', '1', 'G₀', 'T', 'T'],
    ['BC′', '−', '1', '0', 'G₀', 'T', 'T'],
  ] },
  { kind: 'para', text: 'Now the honest case, where the flagship flatters and the fabric tells the truth. Take the parity bit $P$ from the same census: $P = \\Sigma m(1, 2, 4, 7)$, the odd-weight addresses. Its map is the checkerboard chapter 4.5\'s census already convicted — every 1 isolated, no two sharing an edge, no grouping any map can perform. In PLA currency the verdict has a price: $P$ needs 4 product terms and $P′$ the other 4 — a full three-literal term per isolated one, nothing shared with the pair\'s terms. And because $P$ costs exactly what $P′$ costs, choosing the complemented output buys nothing: the T/C verdict is a tie. Sharing, not some general virtue, is what saves fabric.' },
  { kind: 'figure', caption: 'The two parity checkerboards: P puts ones on m1, m2, m4, m7 and P′ on m0, m3, m5, m6 — every one isolated on its own map, each demanding its own full three-literal term. Four terms for P, four for P′: the T/C choice is a tie.', svg: dld54ParityCheckerboardSvg() },
  { kind: 'callout', tone: 'insight', title: 'The discount is a sharing discount', text: 'The flagship\'s economics reduce to one census: $G_1$ and $G_0$ together need only four product terms because each is a clean two-literal exclusive-OR of adjacent address bits, while the parity bit needs four terms alone because its map is a checkerboard. Same inputs, same fabric, wildly different bills. Do not ask "is a PLA better than a ROM?" — ask "how many product terms do these functions share?" The answer, not the device name, decides the purchase.' },
  { kind: 'para', text: 'The program-table ritual deserves its own sentence: inputs marked 1, 0 or −, outputs marked T or C — a table, not a schematic. The PLA designer never draws the AND-OR network; the table IS the design, exactly as a ROM customer\'s truth table IS that design. And the scale is industrial: the catalogue\'s typical PLA, TTL type 82S100, carries 16 inputs, 48 product terms and 8 outputs. Our three-input pair is a demonstration model against that census, but the currency is identical: 48 terms is the budget on which the sharing discount gets paid.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — PLA questions are census questions', text: 'The paper asks the PLA in three recurring shapes: count the product terms (pool them before answering), read a program table (row $-01$ means B′C, row $10-$ means AB′), and decide ROM versus PLA (sharing decides). Two pinned reflexes: the flagship pair needs exactly four terms — rows $01-$, $10-$, $-01$, $-10$, outputs $T/T$, agreement on all 8 addresses — and parity gets no discount, because $P$ and $P′$ each cost four unshared terms. The 82S100 census, 16 × 48 × 8, is the standard size to quote.' },
  { kind: 'heading', text: 'Closing the chapter: the whole cast, priced as packages' },
  { kind: 'para', text: 'Step back and read chapter 5 as a catalogue. Chapter 4 built every function from hand-drawn gate nets; this chapter priced the same behaviours as packages: the 74138 decoder, the 74148 priority encoder, the 74157-class multiplexer, the 7485 comparator, the 74283 adder, the 82S83 BCD adder — and the two programmable fabrics, ROM and PLA, that hold whole truth tables or whole product-term economies in one part. Each package is a design procedure performed once at the factory and sold as terminal behaviour: you no longer derive the priority discipline, you buy it.' },
  { kind: 'list', items: [
    'Decode and OR — the decoder generates minterms, the OR gate collects them: the 5.1 pattern the 74138 industrialises.',
    'Select and route — the multiplexer steers data by the residual method: the 5.2 pattern in a 74157-class package.',
    'Compare, cascade, correct — the 7485 comparator and the 82S83 BCD adder: the 5.3 patterns as chained parts.',
    'Program the fabric — ROM holds the whole census, PLA holds only the shared product terms: this lesson, in 82S100-class parts.',
  ] },
  { kind: 'para', text: 'One block of the arithmetic row remains, and the next lesson takes it: the four-bit adder from the inside — the ripple carry chain chapter 4.2 hand-built, now priced for delay, and the carry look-ahead machinery that computes carries in parallel. After that the road leaves combinational logic entirely: chapter 6 adds the clock and the state, and this chapter\'s packages become the next-state and output logic inside finite-state machines. Computer organization builds on this shelf directly — an ALU is comparator, adder and look-ahead fabric on one operand bus — and the GATE exam prices this census arithmetic every year.' },
  { kind: 'para', text: 'So close on the chapter\'s one-sentence moral. Combinational design began as a craft of drawing gates — six steps, K-maps, minimised covers — and it ends as a choice among catalogue currencies: decode-and-OR, select-and-route, compare-and-cascade, add-and-correct, and program-the-fabric. The truth table you can purchase was the ROM\'s promise; the PLA is that promise sold at a sharing discount, with the honesty to charge parity full price. Master each package\'s terminal law and the census arithmetic, and the craft of chapters 1 through 4 becomes what it was training you to be: a buyer who knows what the silicon is worth.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'What exactly does a PLA\'s programmable AND plane replace, relative to a ROM?',
      options: [
        'Nothing — the AND plane stores the words while the OR plane supplies the addresses',
        'The output inverters — the AND plane programs T versus C for each output',
        'The ROM\'s fixed decoder: instead of generating all $2^n$ minterms, a bank of k AND gates builds only the product terms the functions actually use',
        'The address lines — a PLA needs no input variables at all',
        'The OR plane, which is why a PLA contains no OR gates',
      ],
      answer: 2,
      explain: 'A PLA does NOT provide full decoding: the AND plane builds k chosen product terms, replacing the ROM\'s $2^n$-row decoder (the flagship pair runs on 4 terms, not 8 rows). Option 0 inverts the roles — the OR plane taps sums, it stores and addresses nothing; option 1 confuses planes with the optional T/C stage at the outputs; option 3 is wrong because PLA inputs ARE variables (82S100 takes 16); option 4 denies the essential second plane — each output is a sum term.',
    },
    {
      q: 'A design must be programmed once by the user in the lab, with current pulses fusing selected links, and must never be altered afterwards. Which rung of the permanence ladder fits?',
      options: [
        'Mask-programmed ROM — the factory burns the links for you',
        'EPROM — ultraviolet light resets it for reprogramming',
        'Electrically erasable ROM (EAROM/EEPROM class) — erase and rewrite in the field',
        'Static RAM — rewritten on every clock edge',
        'PROM — shipped with all links intact, programmed once by the user, irreversible afterwards',
      ],
      answer: 4,
      explain: 'The PROM matches every clause: uniform initial state, user programming with current pulses, permanent thereafter — a wrong pattern means a discarded part. Option 0 fails on timing: mask programming happens at fabrication, before the user touches the part; options 1 and 2 fail on the alterability clause — both are defined by erasability, which the question forbids; option 3 is not on the read-only ladder at all — RAM is not a vehicle for a fixed combinational table.',
    },
    {
      q: 'In the flagship program table, which product term does the input row $-01$ (A free, B = 0, C = 1) describe, and which output taps it?',
      options: [
        '$AB′$, tapped by $G_1$',
        '$B′C$, tapped by $G_0$',
        '$BC′$, tapped by $G_0$',
        '$A′B$, tapped by $G_1$',
        'No term — a − mark means the row is left unprogrammed',
      ],
      answer: 1,
      explain: 'Read the marks literally: B = 0 contributes $B′$, C = 1 contributes $C$, and the − mark means A carries no fixed value — giving $B′C$, one of the two terms $G_0 = B′C + BC′$ taps. Option 0 is row $10-$; option 2 is row $-10$; option 3 is row $01-$; and option 4 misreads the ritual — the − mark says the variable is NOT in the product term (no opinion), not that the row is empty.',
    },
    {
      q: 'Why does the parity bit $P$ of the flagship census receive no PLA discount?',
      options: [
        'Because $P$ shares all four of its terms with $G_1$ and $G_0$',
        'Because $P$ needs only one wide product term',
        'Because a PLA cannot implement exclusive-OR functions at all',
        'Because the map of $P$ is a checkerboard: each 1 is isolated, so $P$ costs four unshared terms and $P′$ the other four — nothing to reuse',
        'Because $P′$ costs only two terms, so choosing the C output would halve the bill',
      ],
      answer: 3,
      explain: 'Pinned: $P$ and $P′$ each need 4 unshared product terms, none reusable — the checkerboard gives every isolated 1 its own three-literal term. Option 0 contradicts the pinned verdict; option 1 is impossible where no cover can span two ones; option 2 is false — $G_1$ and $G_0$ ARE exclusive-OR functions built term by term; option 4 miscounts — $P′$ costs four exactly like $P$, hence the tie.',
    },
    {
      q: 'The catalogue PLA, TTL type 82S100, is sized…',
      options: [
        '16 inputs, 48 product terms, 8 outputs',
        '8 inputs, 16 product terms, 4 outputs',
        '48 inputs, 16 product terms, 8 outputs',
        '16 inputs, 8 product terms, 48 outputs',
        '32 inputs, 48 product terms, 16 outputs',
      ],
      answer: 0,
      explain: 'The pinned census is 16 inputs × 48 product terms × 8 outputs, and the roles matter: the 16 inputs and their complements cross the AND plane, the 48 product terms are the programmable budget, the 8 outputs are the sum terms. The other options permute the trio — swapping inputs with terms changes what the fabric can decode, swapping terms with outputs changes how much sharing it can sell.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Read the flagship program table for the term $AB′$: state its input row in the $A$ $B$ $C$ ritual, name the output that taps it, and give the full minterm list of $G_1$.',
        solution: [
          'Take the term $AB′$: it fires when $A = 1$ and $B = 0$, with no opinion on $C$ — its program-table row is $10-$, in the inputs 1/0/− ritual.',
          'So, check the tap: $G_1 = A′B + AB′$, so the OR plane wires $AB′$ into $G_1$\'s sum term.',
          'Now the coverage: $A′B$ is true on $010$, $011$ (minterms 2, 3) and $AB′$ on $100$, $101$ (minterms 4, 5) — together $G_1 = \\Sigma m(2, 3, 4, 5)$, exactly the pinned minterm set: the addresses where the top two bits disagree.',
          'Hence: row $10-$, tapped by $G_1$, with $G_1 = \\Sigma m(2, 3, 4, 5)$ — one of four two-literal terms doing the work of a full minterm decode.',
        ],
        answer: 'Row 10−, tapped by G1; G1 = Σm(2,3,4,5).',
        figures: [
          { caption: 'The flagship fabric — each × in the AND plane is one programmed link: eight marks build four two-literal terms, and the OR plane taps two per output.', svg: dld54PlaFabricSvg() },
        ],
      },
      {
        q: 'Arrange the four ROM rungs — mask-programmed, PROM, EPROM, electrically erasable — in order of increasing field flexibility, and state for each whether programming is a hardware or a software procedure.',
        solution: [
          'Take the bottom rung first: the mask-programmed ROM is fixed during fabrication — the user never programs it at all.',
          'So, the PROM comes next: the user programs it once, in the lab, with current pulses — but never alters it again.',
          'Now the EPROM erases under ultraviolet light (whole chip at a time), and the top rung, the electrically erasable class (EAROM/EEPROM), erases and rewrites with electrical signals alone — the most flexible of the four.',
          'Hence the order is mask-programmed → PROM → EPROM → electrically erasable, and on every rung the programming is a HARDWARE procedure — masks, pulses, light — never a software instruction stream.',
        ],
        answer: 'Mask-programmed < PROM < EPROM < electrically erasable; hardware procedure on every rung.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Verify the flagship PLA pair by simulation at addresses $101$ and $011$: compute $(G_1, G_0)$ from the four program rows and compare each result with the word the $8 \\times 4$ ROM stores at that address.',
        solution: [
          'Take the four terms with $A = b_2$, $B = b_1$, $C = b_0$: $G_1 = A′B + AB′$ and $G_0 = B′C + BC′$.',
          'So, at address $101$ ($A=1$, $B=0$, $C=1$): $A′B = 0$, $AB′ = 1$ → $G_1 = 1$; $B′C = 1$, $BC′ = 0$ → $G_0 = 1$. The pair reads $(1, 1)$ — and the census word stored at $101$ is $1110$, middle bits $1$, $1$. Agreement.',
          'Now the second address $011$ ($A=0$, $B=1$, $C=1$): $A′B = 1$ → $G_1 = 1$; $B′C = 0$, $BC′ = 0$ → $G_0 = 0$ — and the stored word at $011$ is $0100$, middle bits $1$, $0$. Agreement again.',
          'Hence the AND-OR fabric reproduces $(G_1, G_0)$ at both witnesses, exactly as the engine pinned: agreement on 8 of 8 addresses, earned with four shared product terms.',
        ],
        answer: 'At 101: (G1, G0) = (1, 1), census word 1110 ✓. At 011: (1, 0), census word 0100 ✓.',
        figures: [
          { caption: 'The ROM census the PLA must match: the two middle columns G1 and G0 are the pair\'s targets — the engine found agreement on all 8 words.', svg: dld54WordCensusGridSvg() },
        ],
      },
      {
        q: 'The converter ROM of the previous section stores the BCD → excess-3 table. Read its stored words at addresses $0100$ and $1001$, and explain why a PLA purchase would buy nothing for this converter.',
        solution: [
          'Take the strip rule: stored word = digit + 3, with the address carrying the digit\'s BCD pattern.',
          'So, address $0100$ is digit 4 and stores $0111$ — four plus three is seven; and address $1001$ is digit 9 and stores $1100$ — nine plus three is twelve, the largest word on the strip, still inside four bits.',
          'Now the PLA question: a PLA pays off when functions share product terms, but these ten words arrive as a flat specification — digit plus three, row after row — with no family of shared terms to pool.',
          'Hence the honest purchase is the ROM: ten useful words of a sixteen-row address space, no sharing to exploit — the PLA\'s discount needs shared product terms, and this table offers none.',
        ],
        answer: '0100 → 0111; 1001 → 1100; a PLA buys nothing here — the ten words share no product terms to pool.',
        figures: [
          { caption: 'The converter strip: ten flat codewords, digit + 3, from 0011 to 1100 — a specification handed down row by row, not a pair of factored equations.', svg: dld54Excess3StripSvg() },
        ],
      },
      {
        q: 'Count the fabric: a ROM realising the flagship pair $(G_1, G_0)$ decodes its full address space, while a PLA builds only shared product terms. State the ROM\'s decode size for 3 inputs, the PLA\'s term count for the pair, and all four program rows.',
        solution: [
          'Take the ROM side: 3 address lines decode $2^3 = 8$ minterm rows — the full decode is purchased whether or not the functions share anything.',
          'So, the PLA side: the pair needs exactly four distinct product terms — $A′B$, $AB′$, $B′C$, $BC′$ — sharing all four between the two outputs; the rows are $01-$, $10-$, $-01$, $-10$, both output columns marked T.',
          'Now check the behaviour claim: the engine simulated the four-row AND-OR fabric at every address and reproduced $(G_1, G_0)$ on all 8 rows — four terms doing the work the ROM spreads over a full decode.',
          'Hence the ledger: 8 decoded minterm rows versus 4 shared product terms — the sharing discount the PLA exists to sell, paid in the product-term currency chapter 3\'s maps taught you to count.',
        ],
        answer: 'ROM: 2³ = 8 decoded rows. PLA: 4 shared terms, rows 01− / 10− / −01 / −10, outputs T/T; agreement on 8/8 addresses.',
        figures: [
          { caption: 'The four-row fabric beside its four program rows: the AND plane\'s eight programmed links against the ROM\'s eight decoded minterm rows.', svg: dld54PlaFabricSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'From the map alone, show that $P$ needs exactly four product terms and $P′$ exactly four, and conclude the T/C verdict for the parity output.',
        solution: [
          'Take the map of $P$ over $A$, $B$, $C$: the ones sit on minterms $1$, $2$, $4$, $7$ — the patterns $001$, $010$, $100$, $111$, so $P = \\Sigma m(1, 2, 4, 7)$.',
          'So, test every pair of ones: each pair differs in two variables ($001$ vs $010$, $001$ vs $100$, $001$ vs $111$, and the rest) — no two ones share a map edge, wrapped or not.',
          'Now the grouping verdict: with no adjacency there are no pairs, quads or octets — each one needs its own full three-literal product term, four terms in all; and $P′ = \\Sigma m(0, 3, 5, 6)$ is the mirror checkerboard, costing four terms exactly the same way, none shared with the pair\'s terms.',
          'Hence the T/C verdict is a tie: choosing the complemented output $P′$ buys no saving, because $P$ and $P′$ each cost four unshared product terms — the checkerboard that no map can group is the PLA\'s no-discount customer.',
        ],
        answer: 'P: 4 terms (each one isolated). P′: 4 terms (the mirror checkerboard). T/C choice: a tie.',
        figures: [
          { caption: 'The two checkerboards: every 1 in P and in P′ sits alone on its map — four terms each, and the complemented output saves nothing.', svg: dld54ParityCheckerboardSvg() },
        ],
      },
      {
        q: 'Two purchases can hold the flagship census $(G_2, G_1, G_0, P)$: the $8 \\times 4$ ROM or a PLA. Compare what each fabric pays for the pair $(G_1, G_0)$ alone, then say where the parity bit $P$ falls in each purchase.',
        solution: [
          'Take the ROM purchase: 8 words of 4 bits — 32 stored cells selected by 3 address lines — and the pair\'s columns ride inside words that also carry $G_2$ and $P$.',
          'So, the ROM\'s price for the pair is the whole fabric: full 8-row decode, two columns out of stored words, sharing or not.',
          'Now the PLA purchase: four shared product terms with program rows $01-$, $10-$, $-01$, $-10$ reproduce $(G_1, G_0)$ on all 8 addresses — the pair bought at the sharing discount; and $P$ falls differently too — one more stored column in the ROM, but four unshared product terms in the PLA, with $P′$ costing four more still.',
          'Hence the catalogue rule: the ROM wins when the word is wide and irregular — pay 32 cells and decode everything; the PLA wins when functions share product terms — pay four terms for the pair. The 82S100 census of 16 inputs, 48 terms and 8 outputs shows how far that discount scales.',
        ],
        answer: 'ROM: 32 cells, full decode, P is one more column. PLA: 4 shared terms for the pair; P adds 4 unshared terms — no discount.',
        figures: [
          { caption: 'The 32-cell fabric: eight words of four bits, selected by three address lines — the ROM price for holding the whole census, pair and parity included.', svg: dld54WordCensusGridSvg() },
        ],
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson51: Lesson = {
  id: 'dld-decoders-encoders',
  number: '5.1',
  title: 'Decoders and Encoders',
  concepts: ['the catalogue inversion: packages and wires replace gate counts', 'the decoder as a minterm factory', 'the one-hot and one-cold readings', 'the enable as the growth seam and the chip-select', 'decoders realize logic: the minterm-generator law', 'the full adder as two catalogue purchases', 'the BCD-to-decimal decoder and its don\'t-care covers', 'encoders and their two honest defects', 'the priority encoder and the valid bit', 'the demux = decoder + enable equivalence'],
  objectives: ['price a design in packages and wires instead of raw gate count', 'trace any input row through a decoder one-hot or one-cold', 'grow a wide decoder from enabled narrow ones and state the composition laws', 'realize any function of n variables as decoder taps plus one collector gate', 'derive the ten BCD-to-decimal covers and audit their don\'t-care risk', 'derive the priority-encoder equations from the highest-index-wins law', 'route data with the demux law Yi = D·mi'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-map-method-two-three-vars', 'dld-xor-equivalence-functions'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks51a, ...blocks51b, ...blocks51c],
}

// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'dld-magnitude-comparators-decimal-adders',
  number: '5.3',
  title: 'Magnitude Comparators and Decimal Adders',
  concepts: ['two jobs of judgement: compare and count in tens', 'the 1-bit comparator cell and the exactly-one law', 'the MSB-first algorithm and the equality bits', 'the 2-bit ladder and the 4-bit identity (256/256)', 'the 7485 and the cascade contract', 'the decimal adder: the 512-row table and the iterative escape', 'the BCD correction rule C = K + Z8Z4 + Z8Z2 on all 200 rows', 'the digit-serial ripple and the double carry'],
  objectives: ['derive the 1-bit cell and verify the exactly-one law on all four rows', 'derive the 2-bit ladder and the 4-bit identity from the MSB-first algorithm', 'state the 7485 cascade contract and expand a wider comparator from 4-bit verdicts', 'explain the iterative escape from the 512-entry classical table', 'apply the correction rule on single-digit and digit-serial traces (47+35 = 82, 59+78 = 137)', 'read the 3-block structure and justify the ignored bottom carry'],
  prerequisites: ['dld-decoders-encoders', 'dld-adders-subtractors', 'dld-design-procedure-discipline'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

// ---------------------------------------------------------------------------
// Lesson 5.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson54: Lesson = {
  id: 'dld-rom-pla-logic-as-memory',
  number: '5.4',
  title: 'ROM and PLA: Logic as Memory',
  concepts: ['stop wiring gates: program the wires', 'logic as memory — the two honest readings of one fabric', 'ROM anatomy: decoder, word grid, OR plane', 'the sizing trio: words, width, bits', 'the flagship 8x4 ROM: binary to Gray + odd parity, the eight-word census', 'the converter ROM: BCD to excess-3 as ten words', 'the permanence ladder: mask, PROM, EPROM, electrically erasable', 'the PLA: shared product terms and the program-table ritual', 'the honest XOR case: no discount for the checkerboard'],
  objectives: ['read a ROM two honest ways — truth-table engine and storage unit', 'run the sizing arithmetic in both directions (words/width/bits)', 'walk the flagship 8x4 census word by word and verify gates vs memory agree 8/8', 'retell the 4.4 converter as a ten-word ROM and compare the asks', 'derive the (G1, G0) PLA pair, its four shared product terms and its program table', 'state the permanence ladder and why programming is always a hardware procedure'],
  prerequisites: ['dld-decoders-encoders', 'dld-code-converters-multilevel', 'dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks54a, ...blocks54b, ...blocks54c],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'msi-and-lsi-blocks',
  title: 'Combinational MSI and LSI Blocks',
  summary:
    'The medium-scale blocks real machines are built from: decoders and encoders (and the demux reading), multiplexers as data selectors (plus the Mux-realizes-any-function trick), magnitude comparators, binary parallel and decimal adders, and the programmable read-only memories — ROM and PLA as logic.',
  status: 'in-progress',
  lessons: [
    lesson51,
  lesson53,
  lesson54,
  ],
  plannedLessons: [
      'Multiplexers: the Data Selector',
      'Combinational functions available as ICs',
      'Unit 5 Completion Review',
  ],
}
