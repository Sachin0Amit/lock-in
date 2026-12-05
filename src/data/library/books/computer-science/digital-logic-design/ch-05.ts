import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 5 "Combinational MSI and LSI Blocks"
 * (OPEN 1-of-6: CS RUN 26, 2026-12-05, scheduled Sat 03:05 IST fire —
 * the RUN 25 resume contract executed. Seat 5.1 'Decoders and Encoders'
 * (V-DLD51, key [1,0,3,2,4], 7,613 counted words, orchestrator-solo per
 * the RUN 25 precedent) shipped from the banked part files; seats 5.2,
 * 5.3, 5.4, 5.5 and 5.R remain staged under specs-dld52/53/54/55/5R.md
 * with the pins engine ALL GREEN (scripts/pins_dld5.py -> pins-dld5.txt).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, ch.5 'Combinational Logic with MSI and LSI' — Drive cs-14, real
 * book; extract docs/research/dld-ch05-wip/mano-ch5-ref.txt, PDF pp.
 * 150-189 = book pp. 138-177) and cs-dld-nptel-comb (banked NPTEL lecture
 * censuses) — both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-
 * REPRODUCE absolute: every roster, figure, quiz item and exercise below
 * is OUR OWN, engine-pinned in scripts/pins_dld5.py (one-hot/one-cold
 * censuses, the expander tree, the minterm-generator flagships, the ten
 * BCD covers + absorption ledger, the priority encoder on 16/16, the demux
 * product law, the banked quiz-key census) and closed per-lesson by the Z
 * census (verify-cs-dld-ch05.ts).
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
  // equals — centered in the clear corridor between the Y-label column (ends x≈251) and the right panel's input arrow (starts x=278)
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

export const chapter5: Chapter = {
  number: 5,
  slug: 'msi-and-lsi-blocks',
  title: 'Combinational MSI and LSI Blocks',
  summary:
    'The medium-scale blocks real machines are built from: decoders and encoders (and the demux reading), multiplexers as data selectors (plus the Mux-realizes-any-function trick), magnitude comparators, binary parallel and decimal adders, and the programmable read-only memories — ROM and PLA as logic.',
  status: 'in-progress',
  lessons: [
    lesson51,
  ],
  plannedLessons: [
      'Multiplexers: the Data Selector',
      'Magnitude Comparators and Decimal Adders',
      'ROM and PLA: Logic as Memory',
      'Combinational functions available as ICs',
      'Unit 5 Completion Review',
  ],
}
