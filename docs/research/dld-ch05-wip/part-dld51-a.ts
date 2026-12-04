// ---------------------------------------------------------------------------
// Seat 5.1 — part A (sections 1-2): the catalogue opening; the decoder defined.
// CS RUN 25 orchestrator-solo (gateway-death precedent; sandbox-recycle rebuild).
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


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
