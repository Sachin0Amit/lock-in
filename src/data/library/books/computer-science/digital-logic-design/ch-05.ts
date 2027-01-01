import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 5 "Combinational MSI and LSI Blocks"
 * (whole-chapter close 6-of-6: CS RUN 28, 2026-12-07 — 5.1 shipped RUN 26;
 * 5.3, 5.4 shipped RUN 27; this run wired 5.2 and 5.5 from their banked
 * part-a files plus the staged parts and authored 5.R whole, per the
 * staged-sub-deliverable law and the pins engine ALL GREEN
 * (scripts/pins_dld5.py -> pins-dld5.txt). Chapter 5 COMPLETE: 5.1, 5.2,
 * 5.3, 5.4, 5.5, 5.R. Chapter 6 "Sequential Logic" is next per the CS
 * pointer.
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
  { kind: 'heading', text: 'From circuits you build to parts you buy' },
  { kind: 'para', text: 'Chapter 4 put you in the builder\u2019s chair. A wish went in. The six-step design procedure ran. Gates came out — adders, converters, XOR trees, each one wired by hand from the map readings of chapter 3. That skill is real, and nobody is taking it away. Now play a different game. Imagine a toy factory that melts its own plastic for every single brick. Silly, right? A computer factory feels the same about wiring every gate by hand. So the factory goes shopping instead. It buys blocks. A package that IS a decoder. A package that IS a multiplexer. A package that compares. A package that adds. A package whose inside is a programmed truth table. This chapter walks you through that shop catalogue — the medium-scale and large-scale blocks real machines are assembled from.' },
  { kind: 'para', text: 'Here is the big money idea of the whole chapter. It flips a habit four chapters have built in you. When a circuit was a pile of separate gates, the price was the gate count. Fewer gates, less money. That is why chapter 3 hunted minimal covers. Inside an integrated circuit, that rule breaks. Several gates share one package. Many of their wires are already drawn inside the package, hidden from you. So what do you actually pay for? The NUMBER AND TYPE of packages, plus the number of external wires between them. And here is the strange part: a design with MORE gates can cost LESS, if the extra gates sit inside a package you were buying anyway. The gate count did not stop mattering. It just stopped being the first thing that matters.' },
  { kind: 'para', text: 'So this unit keeps asking one new question. Not "what is the cheapest gate network for this function?" — instead: "which catalogue part, or which mix of parts, holds this function?" Meet the cast. The **decoder** (type a number, one line lights) and the **encoder** (read the lit line, say the number) are this lesson. The **multiplexer** is 5.2. The **magnitude comparator** and the **decimal adder** are 5.3. The **ROM** and the **PLA** are logic sold as memory, in 5.4. Then 5.5 prices the whole cast as packages. Every circuit in this chapter is one you could have built by hand in chapter 4. That is the point. These are not new functions. They are old functions with price tags.' },
  { kind: 'heading', text: 'The decoder: type a number, one line lights' },
  { kind: 'para', text: 'First, a picture. Picture a hotel corridor with one small bulb above every room door. You type a room number at the desk. Exactly one bulb lights: the bulb over that room. A **decoder** (the circuit that turns a number into one lit line) does this with electricity. A binary code of $n$ bits can name up to $2^n$ distinct things. The decoder takes $n$ input lines and brings HIGH exactly one of up to $2^n$ output lines. That line is the one whose index equals the binary number on the inputs. The outputs are **mutually exclusive** (only one can be on at a time). For any input pattern, one and only one output is 1. The other seven (or three, or however many) are 0. This is called the **one-hot** property. Learn it as a law, not a habit: *a decoder generates the minterms of its inputs*. Output $D_i$ is 1 precisely when the input pattern is the binary expansion of $i$. That is exactly the definition of minterm $m_i$ from chapter 2. Same idea, new body.' },
  { kind: 'para', text: 'Now the smallest real case: the 2-to-4 decoder. You should be able to build it in your sleep. Inputs: $x$ (the high bit) and $y$ (the low bit). Parts: four AND gates, one per minterm. $D_0 = x′y′$ fires on input 00. $D_1 = x′y$ fires on 01. $D_2 = xy′$ fires on 10. $D_3 = xy$ fires on 11. Each gate reads the true or complemented wire it needs. The pattern is uniform: every output is one AND gate, and every input wire arrives at exactly two of the four gates. Look at the truth table below. Four rows, and every row has exactly one 1 in it — one guest, one lit bulb.' },
  { kind: 'table', caption: 'The 2-to-4 decoder — the one-hot law, four rows, one lit line each', head: ['x', 'y', 'D0', 'D1', 'D2', 'D3'], rows: [
    ['0', '0', '1', '0', '0', '0'],
    ['0', '1', '0', '1', '0', '0'],
    ['1', '0', '0', '0', '1', '0'],
    ['1', '1', '0', '0', '0', '1'],
  ] },
  { kind: 'figure', caption: 'The 2-to-4 decoder drawn as four AND gates reading the true and complemented input rails. Try input xy = 10: output D2 = xy′ alone goes high. Exactly one output per row — the one-hot law.', svg: dld51Decoder24Svg() },
  { kind: 'para', text: 'Add one more input, and the same trick grows: that is the 3-to-8 decoder. Three inputs $x, y, z$. Eight AND gates. Outputs $D_0$ through $D_7$, where $D_i$ is minterm $m_i$ of the three variables. The engine census for this chapter pinned the structure directly: on all 8 input rows, exactly one output is high (8/8 one-hot). And the high output is always $D_m$, where $m = 4x + 2y + z$ is the input read as a binary number. Here is a handy name for it: the decoder is a binary-to-one-of-N converter. Feed it a 3-bit binary number. It picks, out of eight lines, the one line that bears that number. That is also why a 3-to-8 decoder is sometimes sold as a "binary to octal" part: the eight outputs are the eight octal digit positions.' },
  { kind: 'figure', caption: 'The 3-to-8 line decoder. Each output Di is the minterm mi of (x, y, z) — eight AND gates over the true and complemented rails. The highlighted row is input 101: D5 = xy′z alone is high.', svg: dld51Decoder38Svg() },
  { kind: 'example', title: 'Illustration 1. Walk input 101 through the 3-to-8 decoder', steps: [
    'Take the input pattern $xyz = 101$. Read it as a binary number: $m = 4(1) + 2(0) + 1(1) = 5$.',
    'So, the output that must go high is $D_5$. Its gate is the one wired to read exactly this pattern.',
    'Now check the minterm algebra: $D_5$ is defined as $xy′z$. Substitute the inputs: $1 \\cdot 0′ \\cdot 1 = 1 \\cdot 1 \\cdot 1 = 1$. The gate fires.',
    'Check the neighbours too: $D_4 = xy′z′$ dies on $z′ = 0$. $D_7 = xyz$ dies on $y′ = 0$. Every gate carrying $x′$ dies on $x = 1$. All seven rivals output 0.',
    'Hence the output word is $00000100$ — one-hot, with $D_5$ high. The engine verified this exact structure on all 8 input rows: one-hot on 8/8, and $D_i$ equal to minterm $m_i$ everywhere.',
  ], answer: 'Input 101 → output word 00000100 (D5 high, one-hot).' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the one-hot law', text: 'A decoder with $n$ inputs and $2^n$ outputs satisfies, for every input row, exactly one output high; and output $D_i$ is high exactly when the inputs spell $i$ in binary. In the algebra of chapter 2: $D_i$ IS minterm $m_i$. In five-year-old words: type a number at the desk, and exactly one bulb lights — the bulb wearing that number. Two consequences worth carrying. The outputs are mutually exclusive (at most one high at any time). And any Boolean function of the $n$ input variables can be built by OR-ing together the outputs whose minterms belong to the function. That is the next section\u2019s subject. Real decoder packages (for instance the NAND-built 74138) sometimes invert the outputs, giving a one-COLD reading; the law is the same with the polarity flipped.' },
  { kind: 'heading', text: 'The one-cold reading: the chosen line goes dark' },
  { kind: 'para', text: 'Here is a fact the gate-level chapters never had to face. There, you chose your own gate types. Real catalogue decoders are usually built from NAND gates, not AND gates. Why? That is the factory\u2019s choice, not the theory\u2019s. In the transistor technologies integrated circuits are made from, the NAND is the native, cheapest, fastest gate. So a manufacturer who must fit eight minterm gates in one package builds eight NAND gates. Each output therefore carries the COMPLEMENT of its minterm: the shipped part announces itself by going LOW, not high. Think of the hotel again — but now the chosen bulb switches OFF while every other stays ON. The one-hot law flips into the **one-cold law** (one dark line instead of one lit line). For every input row, exactly one output is low and all the others are high. Nothing about the decoding changed — the selected line still announces itself. But every table, every wire and every downstream gate now reads through the looking glass.' },
  { kind: 'table', caption: 'The 2-to-4 decoder in the one-cold reading — the NAND-built table. Exactly one LOW in each row; the selected output is the 0.', head: ['x', 'y', 'D0', 'D1', 'D2', 'D3'], rows: [
    ['0', '0', '0', '1', '1', '1'],
    ['0', '1', '1', '0', '1', '1'],
    ['1', '0', '1', '1', '0', '1'],
    ['1', '1', '1', '1', '1', '0'],
  ] },
  { kind: 'para', text: 'Reading this table takes one careful beat. Look at row $xy = 11$: it shows $D_3 = 0$ — and that zero IS the announcement. Beginners misread one-cold tables by hunting for the 1s. Train yourself to hunt for the 0 instead, and say the sentence out loud: "the selected output is LOW, the rest are HIGH". The engine pinned the mirror word for the 3-to-8. On input $101$ the one-hot word was $00000100$ with $D_5$ high. The one-cold word is exactly its complement: $11111011$, with $D_5$ low. Every row inverts. The census survives untouched.' },
  { kind: 'example', title: 'Illustration 2. Walk input 101 through the one-cold 3-to-8', steps: [
    'Take the same input row as Illustration 1: $xyz = 101$. Recall the one-hot verdict: $D_5$ alone high, output word $00000100$.',
    'Now apply the NAND-built polarity. Every output is complemented, so each 1 becomes a 0 and each 0 becomes a 1.',
    'So, the one-cold word is the bit-by-bit mirror: $11111011$ — seven HIGH lines and one LOW line, the LOW being $D_5$.',
    'Check the count: eight outputs, exactly one LOW. The one-cold law holds row by row, and the engine verified the mirror on all 8 input rows.',
    'Hence the sentence every datasheet reader must own: a NAND-built decoder announces its selection with a zero. Any collector you hang on its outputs must be chosen with that polarity in mind.',
  ], answer: 'Input 101 → one-cold word 11111011 (D5 LOW, seven HIGH).' },
  { kind: 'para', text: 'The polarity choice has one beautiful consequence: De Morgan\u2019s rule from chapter 2.4, wearing working clothes. Suppose you build a function from a one-cold decoder, but you collect the selected outputs in a NAND gate instead of an OR gate. The NAND computes $\\overline{\\overline{m_{i_1}} \\cdot \\overline{m_{i_2}} \\cdots}$ — which by De Morgan is $m_{i_1} + m_{i_2} + \\cdots$. That is exactly the sum of minterms you wanted. The two inversions cancel each other out. So the minterm-generator law survives the polarity flip with its collector gate renamed: OR for AND-built parts, NAND for NAND-built ones. The factory\u2019s cheapest gate turns out to be exactly the collector the law wants. That is not luck. It is a large part of WHY the catalogue ships NAND-built decoders.' },
  { kind: 'para', text: 'One more group of pins shows up on real packages, and it will matter twice in this lesson: the **enable** (also called strobe) input. It is a master on/off switch for the whole chip. An enabled decoder ANDs one extra bit into every output gate. With enable $E$, the outputs read $Y_i = E \\cdot m_i$. When $E = 1$, you get a pure one-hot decode. When $E = 0$, the whole part goes silent. The engine pinned this enable law on all 4 rows of $(E, s_1, s_0)$, with the data case pinned separately. On NAND-built parts the enable is often wired so that the sleeping state is all-HIGH — the same silence, in the one-cold polarity. Name the two uses now. First: a bus of several parts where exactly one chip may speak at a time (the enable is the chip-select). Second — the next section\u2019s subject: the enable is the seam along which small decoders grow into big ones.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the inversion cancels across the collector', text: 'AND-built decoder + OR collector = NAND-built decoder + NAND collector. Both realize $\\Sigma m(\\text{taps})$. The two complementations (one at each decoder output, one at the collector) cancel by De Morgan. So when you meet a catalogued one-cold part in a schematic, do not re-invert its outputs in your head — swap the collector gate instead. The GATE exam loves this one: given a one-cold decoder wired to a NAND collector, the function is still the plain minterm sum of the wired taps.' },
  { kind: 'heading', text: 'Growing wide decoders from small ones: the enable seam' },
  { kind: 'para', text: 'Catalogue parts come in fixed widths. Sooner or later a design needs a decoder wider than any package sold. The brute answer is to build the wide decoder from scratch. That runs into a wall chapter 3 already taught you to price. A 4-to-16 decoder needs sixteen 4-input AND gates. A 6-to-64 needs sixty-four 6-input gates. And wide fan-in is expensive silicon. The catalogue answer is composition. Enabled narrow decoders grow into wide ones along the enable seam, and the composition preserves the one-hot law exactly. This is the first industrial trick of the chapter. Every later block (muxes, ROMs, memory arrays) reuses it.' },
  { kind: 'para', text: 'The smallest step already shows the whole pattern. Two enabled 2-to-4 decoders compose into a 3-to-8. The high bit $x$ drives the upper half\u2019s enable directly and the lower half\u2019s enable through an inverter (or through the package\u2019s complemented-enable pin). The low bits $y, z$ are wired in parallel to BOTH halves. When $x = 0$, the lower half decodes and the upper half sleeps. When $x = 1$, the roles swap. That gives eight outputs, $D_0$ through $D_7$. The engine verified the composition one-hot on all 8 rows with $D_i = m_i(x, y, z)$ — the made-from-parts decoder is INDISTINGUISHABLE from the monolith at its terminals. That sentence is the whole engineering point. Composition that preserves the law lets you reason about the big circuit as if it were one part.' },
  { kind: 'figure', caption: 'The expander tree\u2019s first step: two enabled 2-to-4 halves share the low bits y, z. The high bit x drives the enables in opposite polarity (the bubble marks the complemented enable). Verified one-hot on all 8 rows.', svg: dld51ExpanderTreeSvg() },
  { kind: 'para', text: 'The tree keeps growing by the same move. A 4-to-16 decoder composes as one 2-to-4 decoding the top two bits into four one-hot row-selects. Each row-select enables one of four parallel 2-to-4 halves that decode the low two bits. The engine verified all 16 rows one-hot, $D_i = m_i$ throughout. In general, $2^k$ enabled blocks of width $n$ grow a decoder to $n + k$ inputs, one select level per extra variable. The price is honest and small: one extra enable-stage delay on the critical path, one more package type, and the wiring of the shared low rails. The gain is the economics this chapter was built on. You never buy or build a 16-input AND gate. You buy five narrow parts and let the enables do the addressing. The L3 exercise walks the same arithmetic at 6-to-64 scale. And the memory chapter will show the identical pattern wearing its industrial name — chip-select.' },
  { kind: 'list', items: [
    'Composition law 1: enabled halves with complement-polarity enables keep one-hotness. At most one half is awake, and inside it at most one line is high.',
    'Composition law 2: one select level per extra variable. $2^k$ blocks grow the address by $k$ bits — top bits go down to the enables, low bits are shared.',
    'Composition law 3: the minterm identity survives. $D_i$ of the composed decoder is exactly $m_i$ of all the inputs, so everything built on the one-hot law (the next section) applies unchanged.',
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
  { kind: 'para', text: 'Here is the payoff for owning a one-hot minterm factory. Remember the two-step dance from before. Chapter 2 proved that every Boolean function is a sum of minterms. Chapter 3 then taught you to SHRINK that sum before building it. The decoder offers a different trade: skip the shrinking. Let the factory generate every minterm for you. A decoder with $n$ inputs plus one OR gate implements ANY function of $n$ variables. Wire the decoder outputs whose minterms appear in the function into one OR gate. Leave the rest unconnected. The decoder does the generating. The OR gate does the choosing.' },
  { kind: 'para', text: 'Our worked flagship is the parity function itself — the circuit you have already met twice. Chapter 1.5 used parity for error detection. Chapter 4.5 censused the odd functions of three variables. The odd-parity function of $x, y, z$ is $f = x \\oplus y \\oplus z$. Its minterm list is $\\Sigma m(1, 2, 4, 7)$: the four patterns carrying an odd number of ones. So the decoder build needs exactly four wires: $D_1, D_2, D_4, D_7$ into one OR gate. The engine verified the composition on all 8 rows — the OR over those four taps equals $x \\oplus y \\oplus z$ everywhere. That is a satisfying sentence: the XOR family from 4.5 is also a catalogue purchase.' },
  { kind: 'figure', caption: 'The decoder + OR realization of f = Σm(1,2,4,7) = x ⊕ y ⊕ z. The decoder generates all eight minterms. The OR gate collects the four the function needs. Verified on all 8 input rows.', svg: dld51ParityOrSvg() },
  { kind: 'example', title: 'Illustration 3. Verify one row of the parity build', steps: [
    'Take the input row $xyz = 101$. Evaluate the target function first: $1 \\oplus 0 \\oplus 1 = 0$, so $f$ must be 0 — two ones, even parity.',
    'Now walk the hardware. The decoder is one-hot on $D_5$ (Illustration 1 traced exactly this row). And $D_5$ is NOT among the taps wired to the OR gate.',
    'So, the OR gate reads four zeros — from $D_1, D_2, D_4, D_7$, all low on this row — and outputs 0.',
    'Check against the target: hardware says 0, algebra says 0. They agree.',
    'Hence the build is faithful on this row. The engine repeated the argument for all 8 rows, and the two columns agree everywhere.',
  ], answer: 'Row 101: D5 high but unwired → OR output 0 = even parity. Faithful.' },
  { kind: 'para', text: 'Now the honest cost accounting: this construction never shrinks anything. It needs one decoder of $n$ inputs plus one OR gate per output function, no matter how simple the function is. Parity of three variables costs eight minterm gates plus one OR. Chapter 3\'s map would have handed you four two-literal product terms — and no decoder at all. So where does the construction earn its keep? Three places. When a function is already expressed as a minterm list (a truth table you were handed, not derived). When several functions share the SAME decoder (one fabric, many OR gates). Or when the map method would take longer than wiring the taps. Chapter 3\'s craft and this section\'s craft are alternatives, not rivals. The rest of the chapter is largely about what happens when you let the factory draw the OR plane too.' },
  { kind: 'heading', text: 'A second flagship: the full adder, bought in two pieces' },
  { kind: 'para', text: 'One flagship proves the law. A second proves it was not a fluke. Open chapter 4.2\'s most-honest circuit — the full adder — and read it as a minterm list instead of as gates. The sum output is 1 on exactly the odd-weight rows $\\Sigma m(1, 2, 4, 7)$ — that is the parity function this section already bought. The carry output is 1 on exactly the majority rows $\\Sigma m(3, 5, 6, 7)$ — the patterns where two or more of $x, y, z$ are 1. That is the same census as the majority/voter function chapter 4.1 used as its design flagship. So the ENTIRE full adder is one 3-to-8 decoder plus two OR gates. One collector is wired to the odd taps. One is wired to the majority taps. The engine verified both collectors on all 8 rows — sum and carry both faithful.' },
  { kind: 'para', text: 'Price the purchase honestly, both ways. The hand-built XOR-form full adder of chapter 4.2 cost two XOR, two AND and one OR — five gates. It existed because the XOR form shares its two half-sums. The catalogue form pays one decoder package and two collectors — more raw gates. At ONE adder, the hand build wins. But turn the crank once more. A machine that needs sum, carry, AND parity, AND any other three-variable function at the same time wires them ALL to the one decoder. One fabric, many collectors. The marginal cost of each new function is a handful of wires. That is the exact economy the ROM will industrialize in 5.4: buy the minterm factory once, then programme the collectors. Chapter 4\'s circuits were built to be optimal alone. This chapter\'s circuits are built to share.' },
  { kind: 'example', title: 'Illustration 4. Verify the carry collector on row 110', steps: [
    'Take the input row $xyz = 110$. Evaluate both target outputs first: two ones, so sum $= 0$ (even) and carry $= 1$ (a majority of two).',
    'Now walk the hardware. The decoder is one-hot on $D_6$ (index $110_2 = 6$).',
    'So, the sum collector — wired to $D_1, D_2, D_4, D_7$ — reads four LOW lines and outputs 0. Faithful on this row.',
    'Check the carry collector — wired to $D_3, D_5, D_6, D_7$. It reads $D_6$ HIGH and outputs 1. Faithful again.',
    'Hence one row, two collectors, both correct. The engine repeated the walk on all 8 rows for both outputs — the full adder is a catalogue purchase twice over.',
  ], answer: 'Row 110: sum collector reads no wired taps → 0; carry collector reads D6 → 1. Both faithful.' },
  { kind: 'para', text: 'There is one more way to shrink the second flagship, and it previews the whole next lesson. The carry collector taps $D_3, D_5, D_6, D_7$. Look at those minterms in pairs. 3 and 7 differ only in $y$. 5 and 7 differ only in $x$. And 6 stands alone with 7 on the $z = 1$ rail. A first-stage OR pair ($D_3 + D_7$, $D_5 + D_7$) shows the pattern the multiplexer will industrialize. When several minterms share a constant suffix, a smaller decode selects the family, and a residual term finishes the job. Chapter 5.2 turns that observation into a machine — the mux residual method, where the decoder\'s job shrinks to one data line per residual. Nothing here is wasted. Every construction in this chapter is the next one wearing a smaller size.' },
  { kind: 'heading', text: 'The BCD-to-decimal decoder: don\'t-cares built in' },
  { kind: 'para', text: 'Here is the most-used decoder in a decimal-facing machine — and you would never build it at full width. A 4-to-16 decoder for the BCD code (chapter 1.6\'s digit-per-cell code) is wasteful, because a BCD digit only ever occupies ten of the sixteen patterns. A **BCD-to-decimal decoder** (a decoder trimmed to the ten digits) has four inputs and exactly ten outputs $D_0$ through $D_9$, one per decimal digit. The six patterns $1010$ through $1111$ (values 10 through 15) never happen. They are **don\'t-care conditions** — free cells. They are the same six invalid cells CF chapter 3 counted as permanent waste and chapter 3.4 taught you to exploit on maps.' },
  { kind: 'para', text: 'The engine derived our own minimal covers for all ten outputs, using the six invalid patterns as free material. Here is the pinned table: $D_0 = w′x′y′z′$, $D_1 = w′x′y′z$, $D_2 = x′yz′$, $D_3 = x′yz$, $D_4 = xy′z′$, $D_5 = xy′z$, $D_6 = xyz′$, $D_7 = xyz$, $D_8 = wz′$, $D_9 = wz$. Read the shape of that table before you memorize it. The middle digits 2 through 7 each drop exactly one literal. Their highest bit position is free — $x′yz′$ instead of $w′x′yz′$ — because their invalid neighbours can absorb the slack. The bottom pair gets the dramatic win. $D_8$ needs only $wz′$, and $D_9$ needs only $wz$ — two literals each, because whole GROUPS of invalid cells join their covers. And $D_0, D_1$ cannot shrink at all: no invalid cell is adjacent to them.' },
  { kind: 'table', caption: 'BCD-to-decimal decoder — the ten engine-derived minimal covers (don\'t-cares absorbed where legal)', head: ['Output', 'Cover', 'Literals'], rows: [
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
  { kind: 'figure', caption: 'The BCD space drawn as a four-variable grid: ten valid digit cells D0–D9 and the six invalid cells (X, values 10–15) used as don\'t-cares. The highlighted bottom pair shows the two-literal wins D8 = wz′ and D9 = wz.', svg: dld51BcdCoverGridSvg() },
  { kind: 'example', title: 'Illustration 5. Why D9 = wz is legal', steps: [
    'Take the claim $D_9 = wz$ — two literals. Ask what cells it covers in the 16-cell BCD space.',
    'Now expand: $wz$ covers all four patterns with $w = 1, z = 1$: values $1001$ (9), $1011$ (11), $1101$ (13), $1111$ (15).',
    'Check the legality. Value 9 is the digit cell D9 (it must be covered). Values 11, 13, 15 are invalid don\'t-cares (free to cover). No VALID cell other than 9 is covered.',
    'Hence the cover is legal — every valid cell\'s output still reads correctly. The two saved literals are real gate inputs the factory never has to wire.',
  ], answer: 'D9 = wz covers 9, 11, 13, 15; only 9 is valid — legal, two literals.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the risk you accepted with the don\'t-cares', text: 'Every minimized cover above is built on a promise: the six invalid patterns NEVER occur, because valid BCD hardware never drives them. Now suppose a malfunction drives input $1011$ onto this decoder. The minimized outputs will not read "invalid" — they will read whatever the covers happen to say ($D_9$ would fire, since $1011$ sits inside $wz$). The unminimized 4-literal covers would leave all ten outputs silent, which is a diagnosable state. The designer owns this choice: minimum literals versus fail-silent behaviour. Real catalogued parts are usually minimized — the data sheet assumes valid inputs — but an honest engineer knows which promise the circuit is living on.' },
  { kind: 'heading', text: 'A slow walk through all ten covers' },
  { kind: 'para', text: 'The covers table and the grid figure deserve one slow walk, digit by digit. The pattern of WHICH covers shrank is itself the lesson. Start at the top of the grid, where nothing can be saved. $D_0$ covers only $0000$, and $D_1$ only $0001$. Each still needs all four literals. Why? Every direction you might expand — dropping any one literal — walks the cover onto a VALID neighbour. $0000$\'s four neighbours are $D_1$, $D_2$, $D_4$ and $D_8$, all real digits. The engine proved this by brute force: no three-literal cover of $D_0$ or $D_1$ exists that stays inside the care set. The top rows of the grid are isolated digit cells, surrounded entirely by other digit cells.' },
  { kind: 'para', text: 'The middle band saves exactly one literal each — and always the SAME literal: the $w$ that the BCD code never exercises there. $D_2$ covers $0010$ and absorbs the invalid $1010$. $D_3$ covers $0011$ and absorbs $1011$. $D_4$ absorbs $1100$. $D_5$ absorbs $1101$. $D_6$ absorbs $1110$. $D_7$ absorbs $1111$. Read those absorptions against the grid figure. Each middle digit sits directly below (or beside) its $w = 1$ mirror cell, which is invalid. So the cover steps into the mirror and drops the $w$ literal. Six covers, six absorbed cells, one saved literal each.' },
  { kind: 'para', text: 'The bottom band is where the don\'t-cares pile up. $D_8 = wz′$ covers $1000$ and absorbs THREE invalid cells — $1010$, $1100$, $1110$ — the whole $w=1, z=0$ column of the invalid region. $D_9 = wz$ likewise absorbs $1011$, $1101$, $1111$. Each bottom cover steps TWO variables wide into invalid territory. That is why they pay only two literals. And here is the census the engine adds: every invalid cell is claimed EXACTLY TWICE across the ten covers. $1010$ is claimed by $D_2$ and $D_8$. $1011$ is claimed by $D_3$ and $D_9$. And so on down the table. Overlap on don\'t-cares is free: two outputs may exploit the same freedom without ever disagreeing on a valid input. The literal ledger closes at $4 + 4 + 6 \\times 3 + 2 + 2 = 30$ literals against the unminimized $40$. The six X cells bought a $25\%$ discount on the whole decoder.' },
  { kind: 'table', caption: 'The absorption ledger — what each cover claims, what it absorbs, and the literal price tag (engine-verified on all 16 cells).', head: ['Output', 'Cover', 'Valid cell claimed', 'Invalid cells absorbed', 'Literals'], rows: [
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
  { kind: 'heading', text: 'Encoders: the same machine, run backwards' },
  { kind: 'para', text: 'Run the hotel bulb picture backwards. Instead of "number in, one line high", you get "one line high, number out". That is an **encoder** (the machine that reads the lit line and says its number). It takes $2^n$ input lines (or fewer) carrying a one-hot pattern. It gives $n$ output lines spelling the index of the high input in binary. The textbook example is the octal-to-binary encoder — eight inputs $D_0..D_7$, three outputs $x, y, z$. Its gate pattern is pure OR: $x = D_4 + D_5 + D_6 + D_7$, $y = D_2 + D_3 + D_6 + D_7$, $z = D_1 + D_3 + D_5 + D_7$. Each output bit is 1 exactly when the input index has that bit set. So each OR gate collects the input lines whose index contains it. Notice $D_0$ wires to nothing: input $D_0$ means index 0, and the all-zeros output already says 0.' },
  { kind: 'para', text: 'The simple encoder carries two honest defects, and both matter more than they look. First, the all-zeros ambiguity. When NO input is high, the output is $000$ — exactly what $D_0$ alone produces. So the output cannot tell "input zero" from "no input at all". Second, the one-hot assumption. The circuit has meaning only when exactly one input is high. With two inputs high at once (say $D_2$ and $D_5$), the OR equations just OR the bits together. The output $101$ is not the encoding of anything anyone asked for. Eight inputs mean $2^8 = 256$ possible input patterns. Only eight of them are meaningful. That is 248 don\'t-cares — a far worse ratio than the BCD decoder\'s six.' },
  { kind: 'para', text: 'The **priority encoder** (an encoder that judges, not just reads) repairs both defects at once. It accepts the messy reality that several inputs may be high. It encodes the HIGHEST-PRIORITY one — the highest-indexed high input. And it adds a valid bit $V$ that is 1 exactly when any input is high, killing the all-zeros ambiguity. Our 4-to-2 version, engine-verified on all 16 input rows: $x_1 = D_2 + D_3$ (the high output bit fires for indices 2 and 3). $x_0 = D_3 + D_1 \\cdot D_2′$ (the low bit fires on index 3, or on index 1 when $D_2$ is silent — because $D_2$ would out-prioritize $D_1$). And $V = D_0 + D_1 + D_2 + D_3$. Witness row: $D_2$ and $D_0$ high together → output $10$, index 2. $D_2$ wins; $D_0$ is swallowed; and the OR equations deliver exactly that.' },
  { kind: 'figure', caption: 'The 4-to-2 priority encoder with its valid bit: x₁ = D2+D3, x₀ = D3 + D1·D2′, V = D0+D1+D2+D3. The annotated witness shows D2 beating D0. Engine-verified on all 16 input rows.', svg: dld51PriorityEncSvg() },
  { kind: 'heading', text: 'Where the priority equations come from' },
  { kind: 'para', text: 'The equations above deserve their derivation, because the derivation is where priority actually lives. Start with the rule, stated as a definition rather than a table: the priority encoder reports the INDEX of the highest high input. It must say so on every one of the 16 input patterns. Why? Unlike the simple encoder\'s 248 meaningless rows, the multi-hot rows here are not don\'t-cares. They are the entire point: $D_2$ and $D_0$ high together MEANS index 2, by definition. The valid bit is the easy output: $V = D_0 + D_1 + D_2 + D_3$ — 1 exactly when any input is high, killing the all-zeros ambiguity in one OR gate. The index bits take the priority discipline. And the low bit $x_0$ is where the machinery hides.' },
  { kind: 'derivation', title: 'From the priority law to x₀ = D₃ + D₁·D₂′', statement: 'The low output bit must be 1 exactly when the highest high input has index 1 or 3 — the odd indices of {0, 1, 2, 3}. Build that condition honestly.', steps: [
    { label: 'Case 3 — the top of the order', formula: 'D₃ → x₀ = 1', explanation: 'If D₃ is high, the highest index is 3. Three is odd, so x₀ fires. No guard is needed: 3 outranks every other input, so no other line can change the verdict.' },
    { label: 'Case 1 — the guarded case', formula: 'D₁ · D₂′ · D₃′ → x₀ = 1', explanation: 'If D₁ is high, the answer is 1 ONLY while nothing stronger is present. D₃ must be silent (else the index is 3). And D₂ must be silent (else index 2 outranks index 1). Two guard literals ride along.' },
    { label: 'Absorb the redundant guard', formula: 'D₃ + D₁·D₂′·D₃′ = D₃ + D₁·D₂′', explanation: 'When D₃ is high, the term D₁·D₂′ may also be high — and x₀ SHOULD be high, because index 3 is odd. So the D₃′ guard is absorbed by the identity A + A′B = A + B from chapter 2. Two product terms remain.' },
    { label: 'Locate the priority mechanism', formula: 'D₂ high ⇒ D₂′ = 0 ⇒ D₁ swallowed', explanation: 'The single literal D₂′ is where priority physically lives. When D₂ is high, it strangles D₁\'s contribution. So a simultaneous D₂ and D₁ read as index 2 — never as a spurious 3.' },
  ], result: 'x₀ = D₃ + D₁·D₂′ — the priority discipline in two product terms, engine-verified on all 16 input rows.' },
  { kind: 'para', text: 'The high bit now falls out of the same reading: $x_1 = D_2 + D_3$. Why? $x_1$ is 1 exactly when the highest index is 2 or 3. Those are the TOP two indices, so nothing can outrank them, and no guard is ever needed. Priority guards only exist BELOW the strongest claim; the top of the order rides free. Now note honestly what we did and did not derive. At width 4 the guards are one literal deep. At width 8 (the 74148\'s shape) each output bit needs the OR of its own indices PLUS guard terms from every stronger group. The masking compounds one level per bit pair. We leave the 8-to-3 equations to the catalogue. But you now know their shape: the same swallow, repeated upward.' },
  { kind: 'para', text: 'This derivation is also the GATE-exam reading of every priority question you will meet. To find the output: find the HIGHEST high index and read it in binary. $V$ fires unless all inputs are low. And if the question asks which literal makes priority work, the answer is the guard factor — here $D_2′$ — that strangles the weaker claim. Practise on the 16-row strip in the exercises until that reading is a reflex.' },
  { kind: 'para', text: 'The catalogued form is bigger. IC type 74148 is an 8-to-3 priority encoder — the same logic one width up, with the priority and valid-bit machinery built in. Where does a priority encoder earn its living? Anywhere devices compete for one listener. Interrupt controllers (eight devices, one CPU, the highest-priority device wins). Bus arbitration. And the "which position is the highest set bit" instruction that integer units expose. The device is the honest answer to a question the simple encoder cannot even ask.' },
  { kind: 'heading', text: 'The demultiplexer: a decoder wearing its enable' },
  { kind: 'para', text: 'One more catalogue shape completes the family. A **demultiplexer** (a data mail carrier) takes ONE data line $D$ and steers it to one of $2^n$ output lines, chosen by an $n$-bit select. The 1-to-4 demux\'s output law is $Y_i = D \\cdot m_i(s_1, s_0)$. Output $Y_i$ carries the data when the selects spell $i$, and reads 0 on every other line. The engine pinned this product form on all 8 rows of $(D, s_1, s_0)$.' },
  { kind: 'para', text: 'Now look at that law twice. A decoder outputs $m_i(s_1, s_0)$ — the pure one-hot select. The demux outputs $D \\cdot m_i(s_1, s_0)$ — the one-hot select ANDed with a data line. So a demultiplexer is EXACTLY a decoder whose enable input carries the data. Enable high means "decode for real". Enable low silences every output. The equivalence is exact and engine-verified. It is also the industrial reason decoder packages carry an enable (or strobe) input at all: the same silicon plays both roles. Enables also chain. Several decoders (or muxes, next lesson) with their enables daisy-steered grow a small catalogue part into a big one. That is precisely how a 4×16 decoder was built from two 3×8 parts in the reference census.' },
  { kind: 'figure', caption: 'The demux = decoder + enable equivalence. Left: the 1-to-4 demux routing data D. Right: the same behaviour drawn as a 2-to-4 decoder whose enable carries D. Yᵢ = D·mᵢ(s₁,s₀) pinned on all 8 rows.', svg: dld51DemuxEquivalenceSvg() },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — where this lesson scores', text: 'The Digital Logic paper asks this lesson in three recurring shapes. Shape one: count-the-ones questions (how many outputs does a decoder/encoder with n lines have — $2^n$ down, $n$ up). Shape two: priority-encoder truth rows (given two or three inputs high, which index does the output spell — always the HIGHEST; and $V$ fires). Shape three: the realization census (a decoder + one OR gate implements $\\Sigma m(...)\\;$ — which taps are wired). All three are one-step arithmetic from the one-hot law. The decoder generates minterms. The encoder inverts it. The priority encoder adds judgement. The demux adds a data rider. Practise the pinned equations until the OR shapes are reflexes: $x_1 = D_2 + D_3$, $x_0 = D_3 + D_1 D_2′$, $V = \\Sigma D$.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 3-to-8 decoder receives input $xyz = 110$. Which output line goes high? And what do the other seven do?',
      options: [
        'D3 high; the others low, because three inputs always light D3',
        'D6 high; the others low — exactly one output per input row (one-hot), here minterm xyz',
        'D6 high; D3 and D7 also partially high because inputs share gates',
        'All outputs whose minterm contains a 1 are high — three outputs total',
        'D2 high; the decoder inverts its inputs before decoding',
      ],
      answer: 1,
      explain: 'The one-hot law: exactly one output is high per input row, and it is $D_m$ for $m$ the input value. $110_2 = 6$, so $D_6 = xyz$ fires and the other seven read 0 (engine census 8/8). Why the others fail: D3 is wrong because $m$ is read as a binary number, not a count of ones. "Partially high" contradicts mutual exclusivity — each gate needs ALL its literals true. Three outputs high confuses the decoder with the OR realization. And plain catalogued decoders do not invert inputs — the 74138 inverts OUTPUTS, a different thing.',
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
      explain: 'Minterms 1 (001), 2 (010), 4 (100), 7 (111) are precisely the patterns with an odd number of ones. OR over a function\'s minterms realizes the function (engine-verified on all 8 rows). So the output is $x \\oplus y \\oplus z$. Why the others fail: plain OR of variables would need the taps of minterms 3,5,6,7 instead. Majority of three is $\\Sigma m(3,5,6,7)$ — the complement set. Even parity is minterms 0,3,5,6 — not the wired set. Equality of three bits is only minterm 0 and 7.',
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
      explain: 'The engine-derived covers give $D_8 = wz′$ (covers 8, 10, 12, 14 — only 8 is valid) and $D_9 = wz$ (covers 9, 11, 13, 15 — only 9 is valid). Two literals each, legal because every absorbed cell is invalid. Why the others fail: D0 and D1 stay at four literals — no invalid cell is adjacent to them. Five is not special. BCD says nothing about literal counts. And the don\'t-cares help only outputs whose covers can reach them.',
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
      explain: 'The pinned equations give $x_1 = D_2 + D_3 = 1$ and $x_0 = D_3 + D_1 D_2′ = 0 + 1 \\cdot 0 = 0$. The $D_2′$ term deliberately swallows $D_1$ when $D_2$ is high. So the output is 10 — index 2, the highest-priority high input. And $V = D_0+D_1+D_2+D_3 = 1$ (engine-verified on all 16 rows). Why the others fail: OR-ing both indices into 11 confuses encoder with adder. Lower-index-wins inverts the priority law. The double-input case is precisely what priority encoders are FOR — so no error, and $V$ is high.',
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
      explain: 'The demux law $Y_i = D \\cdot m_i(s_1, s_0)$ (engine-pinned on all 8 rows) routes $D$ to exactly the selected line. Selects 11 name index 3, so $Y_3 = 1 \\cdot 1 = 1$ and $Y_2 = Y_1 = Y_0 = 1 \\cdot 0 = 0$ — output word 1000. Why the others fail: broadcasting confuses demux with a buffer fan-out. The selects, not a fixed line, choose the destination. The enable IS the data here (that is the decoder equivalence), so nothing is disabled. And selects never split data — they choose one gate.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'A decoder has 6 input lines. How many output lines can it drive at most? And how many of those are high at any instant?',
        solution: [
          'Take the one-hot law: $n$ inputs drive up to $2^n$ outputs.',
          'So, $2^6 = 64$ output lines.',
          'Now apply mutual exclusivity: exactly ONE output is high on any input row.',
          'Hence 64 lines, exactly one high — the decoder generates the 64 minterms of its six inputs.',
        ],
        answer: '64 outputs, exactly 1 high at any instant.',
      },
      {
        q: 'An octal-to-binary encoder has $D_5$ high (all other inputs low). What are the outputs $x, y, z$?',
        solution: [
          'Take the pinned equations: $x = D_4+D_5+D_6+D_7$, $y = D_2+D_3+D_6+D_7$, $z = D_1+D_3+D_5+D_7$.',
          'Now substitute $D_5 = 1$, everything else 0: $x = 1$, $y = 0$, $z = 1$.',
          'Check: 5 in binary is $101$ — the outputs spell the index of the high line.',
          'Hence $xyz = 101$.',
        ],
        answer: 'x=1, y=0, z=1 (101 = five).',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Build the even-parity function of $x, y, z$ (output 1 when the number of ones is even, i.e. $\\Sigma m(0, 3, 5, 6)$) with a 3-to-8 decoder and ONE OR gate. List the wired taps. Then verify row $xyz = 011$.',
        solution: [
          'Take the minterm list of even parity: $\\Sigma m(0, 3, 5, 6)$ — the patterns 000, 011, 101, 110.',
          'So, wire decoder outputs $D_0, D_3, D_5, D_6$ into one OR gate. Leave $D_1, D_2, D_4, D_7$ unconnected (this is the complement set of Illustration 3\'s odd-parity build — a satisfying symmetry).',
          'Now verify row $xyz = 011$: the decoder is one-hot on $D_3$ (index $011_2 = 3$), and $D_3$ IS wired.',
          'Check: the OR gate reads $0+1+0+0 = 1$. The algebra agrees — two ones, even.',
          'Hence the build realizes even parity. The engine verified the odd build on 8/8 rows, and this is its exact mirror.',
        ],
        answer: 'Wired taps D0, D3, D5, D6; row 011 → D3 high → output 1. Correct.',
        figures: [
          { caption: 'The 16-row decision strip of the 4-to-2 priority encoder. Read it row by row: the output always spells the highest set bit, and V guards the all-zero row.', svg: dld51PriorityTableSvg() },
        ],
      },
      {
        q: 'Using the pinned priority-encoder equations, evaluate $x_1, x_0, V$ for input $D_3 D_2 D_1 D_0 = 0101$ (so $D_2 = 1$ and $D_0 = 1$). Then explain in one sentence why the answer is index 2 and not index 0.',
        solution: [
          'Take the equations: $x_1 = D_2 + D_3 = 1 + 0 = 1$.',
          'So, $x_0 = D_3 + D_1 \\cdot D_2′ = 0 + 0 \\cdot 0 = 0$. The factor $D_2′$ is 0 because $D_2$ is high, so $D_1$\'s contribution is strangled.',
          'Now $V = D_0 + D_1 + D_2 + D_3 = 1 + 0 + 1 + 0 = 1$.',
          'Check against the witness row of the figure: inputs with $D_2$ and $D_0$ high read $x_1x_0 = 10$, $V = 1$.',
          'Hence output 10 with $V = 1$: index 2 wins because priority means the HIGHEST high index — $D_0$ is simply not consulted when a higher-priority line is high.',
        ],
        answer: 'x₁=1, x₀=0, V=1 — index 2 (D0 swallowed by priority).',
        figures: [
          { caption: 'The 4-to-2 priority encoder drawn as gates. The D1·D2′ product term inside x₀ is the swallowing mechanism that makes priority work.', svg: dld51PriorityEncSvg() },
        ],
      },
      {
        q: 'The simple octal-to-binary encoder of this lesson receives SEVEN inputs high at once: $D_0$ through $D_6$ all 1, $D_7 = 0$. Evaluate its outputs $x, y, z$ from the pinned equations, state what the output claims, and say what a priority encoder of the same width would report instead.',
        solution: [
          'Take the pinned equations and substitute: $x = D_4+D_5+D_6+D_7 = 1$, $y = D_2+D_3+D_6+D_7 = 1$, $z = D_1+D_3+D_5+D_7 = 1$ — every OR gate has at least one high input.',
          'So, the simple encoder outputs $xyz = 111$ — it CLAIMS input $D_7$, which is the one line that is LOW. The output is not merely ambiguous; it is a confident lie.',
          'Now the priority reading: with $D_0$ through $D_6$ high, the highest high index is 6, so a priority encoder reports $110$ with $V = 1$ — the strongest claim, correctly identified.',
          'Check the mechanism: in the simple encoder nothing strangles anything — the ORs just add bits; in the priority encoder the guard factors (the $D_2′$-style literals, one level per bit) swallow every weaker line below the winner.',
          'Hence the honest engineering sentence: the one-hot assumption is not a formality. Violating it does not degrade the simple encoder gracefully — it fabricates a claim about an input that never fired. Priority encoders exist because real buses are messy.',
        ],
        answer: 'Simple encoder: 111 (claims D7, which is LOW — a lie). Priority encoder: 110 with V = 1 (index 6, the highest).',
        figures: [
          { caption: 'The 4-to-2 priority encoder\'s guard structure. The D2′-style factor that swallows weaker claims is exactly what the simple encoder\'s bare ORs lack.', svg: dld51PriorityEncSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A machine needs a 6-to-64 decoder, but only 4-to-16 decoder packages exist (each with an active-high enable). Sketch the composition, and state how many packages it needs.',
        solution: [
          'Take the enable-as-data law from the demux section: a decoder with its enable treated as one more input address bit GROWS the address space.',
          'So, use one 4-to-16 decoder for the low 4 address bits — but you need 64 = 4 × 16 outputs, which is a 2-level tree: decode the TOP 2 bits with a small decoder (or the 4 packages\' enables driven pairwise)…',
          'Now do the count honestly: level 1 decodes the top 2 bits into 4 one-hot lines; each line enables one of FOUR 4-to-16 packages that decode the low 4 bits. Total packages: 4 (level 2) + 1 small decoder (level 1, or one more 4-to-16 using only its first 4 outputs) = 5 packages.',
          'Check the output census: 4 packages × 16 outputs = 64 outputs, and at most one package is enabled at a time — so at most one output high. One-hot preserved.',
          'Hence 4-to-16 packages with enables compose into a 6-to-64: the enable line is the expansion seam, exactly as the demux equivalence promised.',
        ],
        answer: '5 packages (one 2-bit decode level + four enabled 4-to-16s); one-hot preserved.',
        figures: [
          { caption: 'Demux equals decoder-plus-enable: the same law lets enabled decoder packages compose into wider decoders.', svg: dld51DemuxEquivalenceSvg() },
        ],
      },
      {
        q: 'The unminimized BCD-to-decimal decoder uses 4-literal products for all ten outputs. The minimized one uses the pinned covers (down to $wz′$/$wz$ for $D_8$/$D_9$). A malfunction drives input $1101$ (value 13). Which outputs fire under EACH implementation, and what does that tell the person debugging?',
        solution: [
          'Take the minimized covers first and test $1101$ against each: $wz$ ($D_9$) covers $1101$ → $D_9$ fires; also $wz′$? $z′$ fails (z=1). $xyz$ ($D_7$)? $w=1$ but the cover $xyz$ needs $w′$-free… test directly: $xyz$ on $1101$ → x=1,y=0 fails. So exactly ONE minimized output fires: $D_9$.',
          'So, the minimized machine READS the invalid input as the digit 9 — silently wrong, perfectly confident.',
          'Now the unminimized machine: every cover carries all four literals, e.g. $D_9 = wxyz$-form $w x′ y z$; on $1101$, $x = 1$ kills it. No cover matches an invalid pattern.',
          'Check: all ten outputs stay silent — a diagnosable "no valid digit" state.',
          'Hence the trade, stated once more: minimum literals buys cheaper gates but silently misreads malfunctions; fail-silent covers cost four literals everywhere but turn corruption into a visible symptom. The catalogue sells the minimized version. The honest engineer knows the promise it lives on.',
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
  objectives: ['price a design in packages and wires, not in raw gate count', 'trace any input row through a decoder, one-hot or one-cold', 'grow a wide decoder from enabled narrow ones, and state the composition laws', 'realize any function of n variables as decoder taps plus one collector gate', 'derive the ten BCD-to-decimal covers, and audit their don\'t-care risk', 'derive the priority-encoder equations from the highest-index-wins law', 'route data with the demux law Yi = D·mi'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-map-method-two-three-vars', 'dld-xor-equivalence-functions'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks51a, ...blocks51b, ...blocks51c],
}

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
  { kind: 'heading', text: 'Two judges: one compares, one counts in tens' },
  { kind: 'para', text: 'Two blocks sit at the centre of this lesson. Both answer questions a machine hears every day. Question one is about order. You have two binary numbers, $A$ and $B$. Which is bigger? Is $A > B$? Is $A = B$? Is $A < B$? The circuit that answers is the **magnitude comparator**. In five-year-old words: it is the friend at the seesaw who looks at two children and says which end is down. Question two is about counting the way people count: in tens. You have two decimal digits, each encoded in binary as chapter 1.6 taught. What is their sum? What carry does it make? The circuit that answers is the **decimal adder**, built on the BCD code. Judgement and tens. The comparator decides order. The decimal adder counts in base ten. Between them, they cover a large share of what an arithmetic unit does.' },
  { kind: 'para', text: 'Both jobs are functions — the word this course has used since chapter 2. A magnitude comparator with $n$-bit operands is a Boolean function of $2n$ input variables with three outputs. The minterm notation of section 2.3 could write each output as a $\\Sigma$-list, because a minterm list exists for any function. The trouble is size. The honest truth table behind those lists has $2^{2n}$ rows. That is 256 rows already at four bits, and $2^{16}$ rows at eight. Chapter 4.1 made the truth table the first step of design. Here the table itself is the obstacle. The escape is the one this whole chapter keeps finding. Not a bigger sheet of paper — structure inside the function, an algorithm the silicon can follow. For the comparator, that algorithm is: compare from the most significant end.' },
  { kind: 'para', text: 'The decimal adder faces the same wall, with a sharper edge. Chapter 1.6 supplied the code: each decimal digit rides in its own 4-bit group. The foundations course added multi-digit numbers cell by cell, one decimal place per cell. Mechanize that habit and you must add two BCD digits with a carry-in — a function of nine input bits. The classical route writes the complete truth table before choosing any gate. That route would need $2^9 = 512$ entries. Five hundred rows of hand labour, and the minimization afterwards would be hopeless. This chapter takes the iterative escape instead. Build on the full adder of section 4.2, which already adds three bits correctly. Then patch the code where plain binary disagrees with decimal — a correction rule the middle of this lesson derives and verifies. Structure again: not one giant table, but a small circuit plus a rule.' },
  { kind: 'para', text: 'Why do these two belong in the catalogue chapter at all? Because the catalogue admits exactly one kind of part: a well-defined function with fixed terminals, whose whole behaviour fits on an input-output contract. Think of a vending machine button: press it, get the same snack, every time. Decoders, encoders and multiplexers earned their places that way in 5.1 and 5.2. The comparator and the decimal adder earn theirs the same way. Each has fixed inputs, fixed outputs, and a verdict that depends on nothing but the present inputs — no memory, no choices, no history. That is what lets a factory cast the function into silicon once and sell it forever after. The 7485: a packaged 4-bit magnitude comparator with cascade inputs for chaining. The 82S83: a complete BCD digit-adder cast into a single package. The functions are old — you could have built both by hand at the end of chapter 4. What is new is the casting.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue entry ticket', text: 'A block deserves a part number exactly when its behaviour is a function: fixed inputs, fixed outputs, a complete contract. Run the test on anything proposed. Can every input combination be assigned its output, once and for all? Decoders, multiplexers, comparators and adders all pass. A circuit whose output depends on what happened earlier — a counter, a register — fails the test. That failure is precisely the border between this chapter and chapter 6, where sequential logic begins.' },
  { kind: 'para', text: 'Beneath the two blocks runs one design lesson. It is the deepest idea this seat of chapter 5 has to offer. When the honest table explodes, do not abandon the function — find the structure inside it, and let the structure be the circuit. The comparator finds its structure in the order of judgement. Scan the operands from the most significant end. The first cell that disagrees settles the whole question. The decimal adder finds its structure in correction. Add in plain binary first. Then repair the result where the code demands it. Chapter 4 rehearsed both moves at bench scale. The ripple-carry chain of section 4.2 trusted one full adder and passed a single carry bit along. The BCD-to-excess-3 converter of section 4.4 computed first and corrected afterwards. This lesson runs the same moves at industrial scale, with the parts catalogued instead of hand-built.' },
  { kind: 'heading', text: 'The comparator, cell by cell' },
  { kind: 'para', text: 'Strip the comparator down to its smallest living cell: one bit against one bit. Call the inputs $x$ and $y$. The cell pronounces three verdicts on three outputs. $G$ goes high exactly when $x = 1$ and $y = 0$ — the first bit is greater. $L$ goes high exactly when $x = 0$ and $y = 1$ — the first bit is less. $E$ goes high when the two bits agree. Each verdict is a two-variable Boolean function, and section 2.3 already taught the way to write one: read the 1-rows off the table and sum the minterms. That gives $G = xy′$, $L = x′y$, and — spanning the two rows where the bits match — $E = x \\equiv y$, the XNOR of $x$ and $y$. Three small expressions. Everything in this lesson grows from them.' },
  { kind: 'table', caption: 'The 1-bit comparator cell — four rows, exactly one verdict high per row (engine-pinned 4/4). The E column claims the two agreement rows; G and L are single-minterm verdicts.', head: ['x', 'y', 'G ($x > y$)', 'E ($x = y$)', 'L ($x < y$)'], rows: [
    ['0', '0', '0', '1', '0'],
    ['0', '1', '0', '0', '1'],
    ['1', '0', '1', '0', '0'],
    ['1', '1', '0', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as chapter 2 would. In the standard minterm numbering of the variables $(x, y)$, the greater verdict occupies exactly one row, so $G = \\Sigma m(2)$. The less verdict is $L = \\Sigma m(1)$. Equality claims the two rows where the bits agree: $E = \\Sigma m(0, 3)$. The striking property is that no row ever shows two 1s. The three outputs partition every input row into exactly one verdict — a three-way echo of the one-hot law the decoder obeyed in 5.1. And note the family tie to section 4.5. $E$ is the XNOR, the agreement detector. The XOR of the same two bits is the disagreement detector. One complementation apart, two census favourites.' },
  { kind: 'terms', items: [
    { term: 'magnitude comparator', def: 'A combinational block that takes two binary operands of the same width and asserts, on separate output lines, which of the three relations $A > B$, $A = B$, $A < B$ holds. In five-year-old words: a tiny judge that only ever says greater, equal, or less.' },
    { term: '1-bit comparator cell', def: 'The smallest comparator: inputs $x$ and $y$, verdicts $G = xy′$, $L = x′y$, $E = x \\equiv y$, with exactly one verdict high on each of the 4 input rows.' },
    { term: 'equality bit', def: 'The XNOR signal $x_i = A_iB_i + A_i′B_i′$, high exactly when the two bits of cell $i$ agree. It is the silence signal: as long as it stays 1, the question is still open for the lower cells.' },
    { term: 'MSB-first comparison', def: 'The comparison algorithm: scan bit positions from the most significant end. The first position where the bits differ settles the verdict. Lower positions matter only while every higher position agrees.' },
  ] },
  { kind: 'heading', text: 'From cell to ladder: the MSB-first method' },
  { kind: 'para', text: 'Now climb from the cell to the ladder — and climb by algorithm, not by table. How do you actually compare two long numbers written side by side? You look at the leftmost digits first. The first place they differ ends the argument. Everything to the right could be anything without changing the verdict. Write that habit down for binary operands and you have the **MSB-first method**: scan the bit positions from the most significant end; the highest position where $A_i$ and $B_i$ differ decides, and if no position differs the numbers are equal. In five-year-old words: it is a spelling bee — the first letter where two names differ wins the game; after that, nobody listens to the rest. Why is the first disagreement trustworthy? Positional weight. Bit $i$ carries weight $2^i$, which outweighs every lower position combined. So once a higher cell has spoken, the lower cells have lost their vote.' },
  { kind: 'para', text: 'The method needs a workhorse signal, and the 1-bit cell already built it: the **equality bit**. For each position $i$, define $x_i = A_iB_i + A_i′B_i′$ — the XNOR of the two cell bits, 1 exactly when they agree. The deciding products $A_iB_i′$ and $A_i′B_i$ say: this cell settles the question. The equality bit says: this cell is silent — the question is still open, look one cell lower. In the ladder logic the equality bits act as gates on the defer path. A decision made at a lower cell is allowed to count only if every higher cell passed silence down the line. One signal, two sentences, and the whole multi-bit construction follows.' },
  { kind: 'para', text: 'Build the two-bit ladder in full, by hand. It is small enough to check and large enough to show the pattern that scales. The operands are $A = A_1A_0$ and $B = B_1B_0$; the equality bits are $x_1$ over the top pair and $x_0$ over the low pair. Equal, greater, less: each verdict becomes a short sum of products. Each product is one clause of the MSB-first algorithm, written as gates. The derivation that follows is the central design exercise of the whole lesson. Watch how every term comes from a sentence of the algorithm, not from a map.' },
  { kind: 'derivation', title: 'The 2-bit comparator ladder, derived from the MSB-first algorithm', statement: 'Two-bit operands $A = A_1A_0$ and $B = B_1B_0$, with equality bits $x_1$ (top pair) and $x_0$ (low pair). Derive the three verdicts $G$ ($A > B$), $E$ ($A = B$) and $L$ ($A < B$).', steps: [
    { label: 'Step 1 — the equality bits', formula: 'x_1 = A_1B_1 + A_1\'B_1\' \\qquad x_0 = A_0B_0 + A_0\'B_0\'', explanation: 'The XNOR identity applied cell by cell: an equality bit is 1 exactly when its two bits agree. Two cells yield two silence signals.' },
    { label: 'Step 2 — equal means every cell agrees', formula: 'E = x_1 x_0', explanation: 'The numbers are equal only if the top pair agrees AND the low pair agrees — a single disagreement anywhere destroys equality. The equal verdict is the conjunction of the two silence signals.' },
    { label: 'Step 3 — greater: decide at the top, else defer', formula: 'G = A_1B_1\' + x_1 A_0 B_0\'', explanation: 'Two disjoint ways to win. Case a: the top cell decides at once, with $A_1 = 1$ and $B_1 = 0$. Case b: the top cell stays silent ($x_1 = 1$) and the low cell decides ($A_0 = 1$, $B_0 = 0$) — the defer path, gated by the top equality bit.' },
    { label: 'Step 4 — less is the mirror image', formula: 'L = A_1\'B_1 + x_1 A_0\' B_0', explanation: 'Exchange every $A$ and $B$ in the greater expression. The structure is unchanged; only the winning bit patterns flip.' },
    { label: 'Step 5 — the exclusivity check', formula: 'G + E + L = 1 \\quad \\text{on every input row}', explanation: 'The deciding products of $G$ and $L$ demand opposite low cells and their top products opposite top cells, while $E$ demands silence everywhere — no two verdicts can fire together, and on every row one must. The engine verified exactly one verdict high on all 16 rows.' },
  ], result: 'The 2-bit ladder: $E = x_1x_0$, $G = A_1B_1′ + x_1A_0B_0′$ and $L = A_1′B_1 + x_1A_0′B_0$ — three short sums of products, one per verdict, with exactly one verdict high on all 16 input rows.' },
  { kind: 'para', text: 'Read the greater expression aloud — it is the algorithm wearing algebra. $A$ is greater if the top cell decides now ($A_1B_1′$), or if the top cell stays silent ($x_1$) and the low cell decides ($A_0B_0′$). Now walk one witness and watch the defer path earn its keep. Let $A = 10_2$ and $B = 11_2$. The top pair $1, 1$ agrees, so $x_1 = 1$ and the top deciding product $A_1B_1′$ is dead. The low pair $0, 1$ kills the low greater product $A_0B_0′$ too. But the mirrored defer product fires — $x_1A_0′B_0 = 1 \\cdot 1 \\cdot 1 = 1$ — so $L$ alone is high. The verdict less is delivered entirely by the pass-down term. The figure below draws exactly this: the two XNOR pairs, the three verdict rows, and the highlighted witness path.' },
  { kind: 'figure', caption: 'The 2-bit comparator ladder. Left: the two XNOR equality-bit pairs — x₁ over the top pair (A₁, B₁) and x₀ over the low pair (A₀, B₀). Right: the verdict lattice — E = x₁·x₀, G = A₁B₁′ + x₁A₀B₀′, L = A₁′B₁ + x₁A₀′B₀ — with the x₁ agreement rail fanning from the top pair down into the deferred terms of G and L. The L row is highlighted for the witness A = 10₂, B = 11₂, where only the deferred less-than term fires.', svg: dld53ComparatorLadderSvg() },
  { kind: 'para', text: 'Pause on the method — it is the part you should carry to the exam. The two-bit comparator has four inputs, so the Karnaugh map of chapter 3 could handle it. Four variables, sixteen cells — and it would return the same three expressions. Crossing one small pond, you can hop the stones; a real river needs a bridge-building rule. But the map did not produce them here, and for good reason: the map does not scale. At three bits the table has six inputs. At four, eight inputs and the 256 rows already mentioned. At eight, $2^{16}$. The ladder was derived instead from the structure of the problem. Specify the three verdicts. Formulate the MSB-first algorithm as cases. Synthesize each case as a product term. Verify the whole. That is the design procedure of section 4.1, with the giant table skipped in favour of the algorithm. The algorithm IS the circuit — and that is why the same derivation repeats verbatim at any width.' },
  { kind: 'para', text: 'Nothing in the derivation mentioned the number two. Add a third cell and the greater verdict gains one more clause. Decide at bit 2. Else agree at bit 2 and decide at bit 1. Else agree at bits 2 and 1 and decide at bit 0. One deferred product per additional bit, each gated by the AND of all higher equality bits. The circuit that results is multilevel, regular and extendable. The same shape repeats at every cell, so the pattern casts into silicon at whatever width a design needs. The next section writes the four-bit identity in full, checks it on three pinned witness pairs, and then meets the package that sells the ladder by part number — the 7485 with its cascade contract.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — the two comparator questions', text: 'Two forms dominate. First, derive: reproduce the 2-bit ladder from the MSB-first algorithm. Remember that the deferred product $x_1A_0B_0′$ is where the marks live — omitting the equality-bit gate is the classic error, because without it the low cell could outvote a decided top cell. Second, evaluate: given the ladder, walk a witness pair and name the one term that fires. The GATE paper asks both forms year after year. In both, the closing sentence is the same: exactly one of $G$, $E$, $L$ is high on every input row.' },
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
  { kind: 'para', text: 'Two bits were enough to exhibit the pattern. Four bits are enough to trust it. Recall the cell machinery of the previous section. At each position $i$, the equality bit $x_i = A_iB_i + A_i\'B_i\'$ certifies that the operands tie there. The pair $A_iB_i\'$ and $A_i\'B_i$ certifies a local win for $A$ or for $B$. The 2-bit ladder stitched two positions into verdicts, and nothing in the stitching cared that there were only two positions — so let there be four. The greater-than verdict becomes a four-rung lattice: a win at one position, gated by the ties of every more significant position. Before displaying that lattice formally, verify it on the three pinned witnesses — one per verdict.' },
  { kind: 'example', title: 'Illustration 1. The 4-bit identity verified on the three witnesses', steps: [
    'Take the first witness, $A = 1011$ against $B = 0111$: the top pair already differs — $A_3 = 1$, $B_3 = 0$ — so the first rung of the greater-than lattice, $A_3B_3\' = 1 \\cdot 1 = 1$, fires outright.',
    'So, $A \\gt B$ is decided at the very top: $G = 1$, every deeper rung is idle because the failed tie $x_3 = 0$ zeroes their common prefix, the mirror lattice is equally dead, and $E = x_3x_2x_1x_0 = 0$.',
    'Now take the second witness, $A = 0101$ against $B = 0110$: the top two pairs tie, $x_3 = 1$ and $x_2 = 1$, and the third pair decides for $B$, since $A_1 = 0$ while $B_1 = 1$.',
    'Check the mirror lattice rung by rung: its first two rungs have zero local wins, and its third rung is $x_3x_2A_1\'B_1 = 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$, so $L = 1$ — five loses to six — while $G$ and $E$ both sit at 0.',
    'Hence the three witnesses exercise all three verdicts, one apiece: the top rung gives $G$ on eleven versus seven, a middle rung gives $L$ on five versus six, and the third witness, $A = 1001$ against $B = 1001$, ties everywhere and fires $E = x_3x_2x_1x_0 = 1$ alone — exactly one high output per pair, as the 256-pair census demands.',
  ], answer: '11 v 7 → G = 1 from the top rung; 5 v 6 → L = 1 from the third rung; 9 v 9 → E = 1 from the all-ties product — one verdict each.' },
  { kind: 'equation', latex: '(A \\gt B) = A_3B_3\' + x_3 A_2 B_2\' + x_3 x_2 A_1 B_1\' + x_3 x_2 x_1 A_0 B_0\'', note: 'Each rung is a local win at one position, gated by the ties of every more significant position.' },
  { kind: 'equation', latex: '(A \\lt B) = A_3\'B_3 + x_3 A_2\' B_2 + x_3 x_2 A_1\' B_1 + x_3 x_2 x_1 A_0\' B_0', note: 'The mirror of the greater-than lattice: every local win flipped, every tie certificate shared.' },
  { kind: 'para', text: 'Displayed formally, the lattice needs no further proof — each rung is one cell\'s local win wearing the ties of everything above it. But its census deserves the sentence the engine pinned: across all 256 input pairs, exactly one of the three outputs is high. The scan argument shows why. Take the highest position where the operands differ. Every rung above it carries a zero local win. The winning side\'s rung at that position carries a full tie prefix and fires. Every rung below it — together with the equality product — is strangled by the failed tie bit $x_i$. If no position differs, all local wins are zero, all four ties hold, and $(A = B) = x_3x_2x_1x_0$ fires alone. Three rung groups decide, one product confirms, and the three outputs partition the whole input space without consulting each other.' },
  { kind: 'para', text: 'Extendability is the quiet payoff of this shape. To compare five bits, add one more rung at the top of each lattice and prefix the new tie bit $x_4$ to every existing rung. Nothing else moves. A new, more significant position can only ever speak first, and every older verdict must now wait for its permission. The structure is regular because the algorithm is regular. And the algorithm is regular because comparing by positional weight — chapter 1.3\'s way of reading place value — is itself a uniform scan from the top. Multilevel, regular, extendable. When a circuit and its algorithm share one skeleton, growth is repetition rather than redesign — and that observation is about to become a purchase order.' },
  { kind: 'para', text: 'The silicon reading of the lattice is just as instructive as the algebra. Each equality bit $x_i$ is computed once — one XNOR per position — and then shared by all three verdicts. It gates up to three greater-than rungs, three mirror rungs and the equality product. A flat sum-of-products reading would instead recompute each tie chain inside every product term; the fourth rung alone would cost a six-input product. Chapter 4.4\'s multilevel transformations were exactly about this move — factor what repeats, share what factors. Here the factoring is not an optimisation trick but the natural statement of the algorithm. The ladder is what the identity looks like when you let common subexpressions be wires.' },
  { kind: 'callout', tone: 'insight', title: 'The algorithm IS the circuit', text: 'A human comparing two numbers does exactly what the lattice does. Look at the most significant pair first. Let the first difference decide. Call the numbers equal only after every position has tied. The circuit is not a computation of that procedure — it IS the procedure, each rung one step of the scan. This is the chapter\'s deepest design lesson so far, and it generalises. The next section sells the same scan as a catalogue part whose extra inputs let one scan defer to another. When algorithm and circuit share a skeleton, the design is finished the moment it is understood.' },
  { kind: 'heading', text: 'The 7485 and the cascade contract' },
  { kind: 'para', text: 'Everything so far was our own derivation. The industry\'s move was to cast that derivation in silicon and sell it by part number. The 7485 is a 4-bit magnitude comparator — the ladder of this section and the last, packaged — with three extra inputs for cascading. Alongside the eight data lines and the three verdict outputs sit three more inputs: incoming less-than, equal and greater-than lines. The catalogue fact is easy to state. In five-year-old words: the part number is the factory vouching for the whole ladder, boxed. The real question is what those three lines are for — and answering that is our job, not the datasheet\'s. The answer, it turns out, is the 4-bit identity wearing one more level of exactly the same idea.' },
  { kind: 'para', text: 'Suppose two 8-bit numbers must be compared. Split each operand into a high nibble and a low nibble. In five-year-old words: the high nibble is the big brother, the low nibble the little brother — big brother decides first, and little brother only speaks when big brother shrugs. The high nibble\'s ladder issues three verdicts about the top four positions. But a verdict about the whole number needs the low half too — and the low half can never bully the high half, because more significant bits dominate. So the high stage may overrule only when its own four positions decide. When its own nibble ties completely, it must defer, and the vehicle of that deferral is the incoming equal line. The incoming verdicts therefore join the decision at the least-significant end of the high stage\'s lattice, behind the all-ties gate — the same gate position the $x_i$ occupy inside the 4-bit identity.' },
  { kind: 'derivation', title: 'The cascade contract, derived from the ladder', statement: 'Let $G_h$, $L_h$, $E_h$ be the high stage\'s own verdicts on its four positions, let $x_h = x_3x_2x_1x_0$ be its all-ties certificate, and let $G_{in}$, $E_{in}$, $L_{in}$ be the verdicts arriving from the lower stage.', steps: [
    { label: 'Tie means defer', formula: 'x_h = 1 \\Rightarrow \\text{defer to the lower stage}', explanation: 'When all four high positions tie, no local win fires inside the high stage; the whole pair must be settled by whatever the lower stage reports.' },
    { label: 'Decide means overrule', formula: 'G_h + L_h + E_h = 1', explanation: 'Exactly one high-stage verdict is high — the same 256-pair census the 4-bit ladder always satisfies — and when it is $G_h$ or $L_h$, the lower nibble cannot contradict it.' },
    { label: 'Stitch the three lines', formula: 'G = G_h + x_h G_{in}, \\qquad L = L_h + x_h L_{in}, \\qquad E = x_h E_{in}', explanation: 'Each incoming verdict may promote its output only through the all-ties gate $x_h$ — precisely the role each $x_i$ played inside the 4-bit identity.' },
  ], result: 'A wider comparator is a chain of 4-bit verdicts: each stage defers through its own equality certificate exactly as each bit defers through its $x_i$.' },
  { kind: 'para', text: 'The contract needs one more sentence at its foot. What does the lowest stage believe about the bits below it? There are no bits below it. So the honest incoming report is that they tie — its equal line is held high and its two inequality lines are held low, a termination that can never fire. With that convention fixed, expansion is pure wiring. Feed each stage\'s three verdict outputs into the next stage\'s three cascade inputs, least significant stage first. The engine checked the composition on sampled 8-bit pairs — the high stage\'s equal-in driven by the low stage\'s equal-out. The chain read faithfully everywhere it sampled: the contract does the work the wiring suggests.' },
  { kind: 'table', caption: 'The cascade contract at a glance — every incoming verdict enters only behind the all-ties gate, so a decisive high nibble always overrules.', head: ['Cascade input', 'Carries', 'How it joins the decision'], rows: [
    ['greater-than in', 'the lower stage reports that $A$ won below', 'OR-ed into $G$ behind the gate $x_h$'],
    ['equal in', 'the lower stage reports a tie below', 'becomes $E$ outright, gated by $x_h$'],
    ['less-than in', 'the lower stage reports that $B$ won below', 'OR-ed into $L$ behind the gate $x_h$'],
  ] },
  { kind: 'para', text: 'A standalone part obeys the same contract. A 7485 used alone — four bits, no neighbours — still owns its three cascade inputs, and they still join its decision at the least-significant end. The termination convention is not optional wiring etiquette but the part\'s neutral setting: the honest report that nothing exists below. Read the three verdict outputs the same way. They are the stage\'s report upward, waiting for a higher stage either to overrule them or to defer to them. Once the part is seen as one rung of a larger lattice, its pin-out stops being datasheet furniture and becomes the interface of the algorithm.' },
  { kind: 'terms', items: [
    { term: 'all-ties certificate', def: 'The AND of the equality bits over a span — $x_3x_2x_1x_0$ for a 4-bit stage. It is the only door through which lower-stage information may enter: true means the span decided nothing and must defer.' },
    { term: 'cascade contract', def: 'The chaining rule for comparator stages: each stage\'s three verdict outputs feed the next stage\'s three cascade inputs, and the receiving stage lets them act only behind its all-ties certificate.' },
    { term: 'termination convention', def: 'The lowest stage of a chain has no lower neighbour, so its equal input is held high and its two inequality inputs low — the neutral report that cannot fire.' },
    { term: '4-bit slice', def: 'The catalogued width of the comparator ladder: one 7485-class part compares four positions and exposes the cascade lines by which slices grow.' },
  ] },
  { kind: 'para', text: 'Stitch the pinned witnesses together and the contract comes alive. Compare $A = 1011\\,0101$ against $B = 0111\\,0101$. The high nibbles are eleven and seven, so the high stage fires its top greater-than rung and the low nibbles never matter — overrule. Compare instead $A = 1001\\,0101$ against $B = 1001\\,0110$. The high nibbles are both nine, the all-ties certificate $x_h$ equals 1, and the low stage\'s five-versus-six verdict climbs through the gate to settle the whole comparison — defer. The structure is self-similar at every scale. Bits defer through $x_i$. Nibbles defer through $x_h$. A wider machine would let bytes defer through the same pattern one level up. The price of the chain is delay: a low-stage verdict must climb every stage to matter — the ripple discipline chapter 4.2 met in the carry chain. What the catalogue does about that is a story for later in this chapter.' },
  { kind: 'heading', text: 'The decimal adder: tabulate or iterate' },
  { kind: 'para', text: 'Chapter 1.6 left the machine holding its numbers in BCD — one 4-bit cell per decimal digit. A decimal machine must therefore add in decimal: given two digit cells and an incoming carry, emit one digit cell and one outgoing carry. The binary adder of chapter 4 answers a different question. It adds 4-bit patterns modulo 16 and is entirely content to emit the patterns 1010 through 1111 — the six cells BCD declared invalid and chapter 3.4 exploited as don\'t-cares. Those patterns are not decimal digits. A decimal machine cannot print them. So decimal arithmetic needs its own block: the same job description as the binary adder, a different alphabet to answer in. And because numbers are strings of such cells, the block must also chain. Each stage\'s carry-out becomes the next stage\'s incoming carry — the digit-serial ripple that chapter 4.2 taught at bit level, replayed at digit level.' },
  { kind: 'para', text: 'Apply chapter 4.1\'s six-step procedure naively and the very first step — write the truth table — collapses under its own weight. Count the inputs. Two BCD digits are eight bits, and the incoming carry makes nine. Count the outputs. The corrected digit is four bits, and the outgoing carry makes five. The classical truth table therefore needs $2^9 = 512$ rows with five output columns each. No human minimises such a table, on maps that were never drawn for nine variables. The 512-row census is worth printing once — precisely to see what the industrial method is escaping from.' },
  { kind: 'table', caption: 'The decimal adder\'s interface census — the arithmetic behind the 512-row classical table.', head: ['Side', 'Signals', 'Count'], rows: [
    ['input: first digit', '$A_3A_2A_1A_0$', '4'],
    ['input: second digit', '$B_3B_2B_1B_0$', '4'],
    ['input: incoming carry', 'one bit', '1'],
    ['output: sum digit', '$S_3S_2S_1S_0$', '4'],
    ['output: carry out', 'one bit', '1'],
    ['truth-table rows', '$2^9$', '512'],
  ] },
  { kind: 'para', text: 'The escape is iterative, and it reuses everything the course has already proved. Do not tabulate — compose. Let the top block be chapter 4.2\'s 4-bit ripple adder, doing honest binary arithmetic on the two digit cells plus the incoming carry. The raw answer is five bits wide, because $9 + 9 + 1 = 19$ outruns four positions. Call the carry-out $K$ and the four sum bits $Z_8Z_4Z_2Z_1$, weighted by position. When the raw result lands from 0 to 9, the digit is already correct and no carry is due. When it reaches 10 or beyond, it has left the decimal alphabet — and the repair is additive rather than logical. Add 0110, which is six, to push the answer back onto the digit grid and raise the decimal carry. So the block shape writes itself. In five-year-old words: the top adder guesses in binary; the little detector spots the answers that fell off the ten-grid; the bottom adder nudges them back on. A top adder. Then a small detector watching $K$ and the raw sum bits. Then a bottom adder adding either 0000 or 0110 at the detector\'s command — and the bottom adder\'s own carry-out is ignored, because the carry decision was made upstream. Three cheap blocks stand where 512 rows would have stood.' },
  { kind: 'para', text: 'Why six, and why additive? The two alphabets are the clue. A 4-bit cell counts to sixteen. A decimal digit stops at nine. The gap between the codes is exactly the six forbidden cells. A raw sum that lands in or past them sits six too high for the decimal grid — adding six is the rescale that brings it home. Patching by addition also preserves the block discipline. The patch is itself an adder, the most proven primitive in chapter 4\'s catalogue — the decimal adder is assembled from adders, an artefact built out of its own atoms. Chapter 4.1\'s six-step procedure still governs; what changed is the unit of construction. The steps no longer minimise gates against a table. They compose blocks whose correctness was established once and for all, then verify the composition on the composition\'s own inputs.' },
  { kind: 'callout', tone: 'insight', title: 'Tabulate or iterate — the method lesson of the chapter', text: 'The 512-row table is the classical method\'s honest answer, and it is a dead end. Nine variables will never fit a human-drawn map, and a machine-walked table teaches nothing reusable. The industrial method asks a different question — which proven blocks already compute pieces of this function? — and wires them together with the smallest possible glue. That question scales; tables do not. It is the same move this chapter made with the decoder, the multiplexer and the comparator ladder. The next section finishes the job here: the detector is pinned, the traces are pinned, and the whole decimal adder comes down to three blocks and one algebraic sentence.' },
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
  { kind: 'para', text: 'Section 5 ended with the escape from the 512-entry table: build on full adders and patch the **code**. Now we cash that plan out in full. The inputs are two BCD digits $A_3A_2A_1A_0$ and $B_3B_2B_1B_0$ plus an incoming carry $K$ — nine input lines, exactly the count that made the classical table absurd. The binary sum $s$ of two BCD digits and a carry lies in the range $0..19$. So four sum bits $Z_8Z_4Z_2Z_1$ plus the top adder\'s carry-out $K$ after the first addition cover every case. When $s \\le 9$, the binary pattern is already a legal BCD digit and nothing needs to happen. When $s \\ge 10$, the pattern has left the decimal alphabet and must be pulled back by adding six.' },
  { kind: 'derivation', title: 'The correction detector C = K + Z₈Z₄ + Z₈Z₂ equals s ≥ 10 on all 200 rows', statement: 'Nine input lines give $2^9 = 512$ combinations, but only the 200 rows where both digits are valid BCD (ten choices each) and $K \\in \\{0,1\\}$ can ever occur: $10 \\times 10 \\times 2 = 200$. The engine enumerated all 200 and compared the detector against $s \\ge 10$ — agreement on ALL 200 rows.', steps: [
    { label: 'Rows with s ≥ 10', explanation: 'The binary sum leaves the decimal alphabet exactly at ten: $10_{10} = 1010_2$ is the smallest invalid pattern.' },
    { label: 'Spot the 1010 and 1011 rows', formula: 'C \\text{ gets } Z_8 Z_4', explanation: 'Both $1010$ and $1011$ carry $Z_8 = 1$, $Z_4 = 1$ — the $Z_8Z_4$ term catches them.' },
    { label: 'Spot the 1100 and 1111 rows', formula: 'C \\text{ gets } Z_8 Z_2', explanation: 'Every pattern from $1100$ to $1111$ carries $Z_8 = 1$, $Z_2 = 1$ — the $Z_8Z_2$ term sweeps the whole upper band.' },
    { label: 'Spot the carry-out rows', formula: 'C \\text{ gets } K', explanation: 'When the top adder itself carries ($K = 1$), $s \\ge 16 \\ge 10$ — the $K$ line catches $16..19$ without reading any sum bit.' },
    { label: 'Check the low band', explanation: 'For $s \\le 9$ no term fires: either $Z_8 = 0$ (patterns $0000..1001$ with $Z_8$ only on $8, 9$ — where $Z_4 = Z_2 = 0$), or the pattern stays inside BCD. The engine verified all 200 rows agree.' },
  ], result: 'C = K + Z₈Z₄ + Z₈Z₂ — one OR of three products, exact on all 200 rows' },
  { kind: 'figure', caption: 'The BCD adder as three blocks: the top 4-bit adder forms the binary sum; the detector C = K + Z₈Z₄ + Z₈Z₂ fires exactly on s ≥ 10; the bottom adder adds 0110 when corrected. The 7+5 trace is annotated on the carry line, and the bottom adder\'s own carry-out is marked as ignored.', svg: dld53BcdAdderBlocksSvg() },
  { kind: 'para', text: 'The **three-block structure** deserves a slow read. The top adder is chapter 4\'s ripple chain reused wholesale — its sum $Z_8Z_4Z_2Z_1$ and carry $K$ are honest binary. The detector is two AND gates and a three-input OR. The bottom adder adds either $0000$ or $0110$ depending on $C$. And here is the honest subtlety: the bottom adder produces a carry-out of its own, and the design **ignores it**. That is not sloppiness. The correction can push the digit past fifteen — for instance $1100 + 0110 = 1\\;0010$. In every such case the carry that escapes the bottom adder is exactly the decimal carry into the next digit position, which the detector already announced through $C$. The two carries are the same fact read twice. The design keeps the $C$ copy and discards the redundant one.' },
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
  { kind: 'para', text: 'One more single-digit trace seals the pattern. Add $9 + 8$. The top adder forms $10001_2$ — sum bits $0001$, carry $K = 1$. The $K$ term alone fires the detector. The bottom adder adds six to $0001$, giving $0111$. The verdict is digit 7, carry 1 — indeed $9 + 8 = 17$. Notice how the two detector terms split the work. $Z_8Z_4$ and $Z_8Z_2$ catch the ten-to-fifteen band by reading the sum bits. $K$ catches sixteen to nineteen without reading anything. The engine verified the whole rule on all 200 valid rows.' },
  { kind: 'para', text: 'Wired digit by digit, the blocks become a **digit-serial ripple**. Stage $i$\'s correction carry walks into stage $i{+}1$\'s top adder, exactly like the bit-level ripple of chapter 4 walked between full adders. Two traces pin the behaviour. $47 + 35$: stage 1 gives digit 2 carry 1; stage 2 takes $4 + 3 + 1 = 8$ carry 0 — the result is **82**. $59 + 78$: stage 1 gives digit 7 carry 1; stage 2 takes $5 + 7 + 1 = 13$, corrects to digit 3 carry 1. That final carry has no stage 3 to land in, so it becomes the hundreds digit outright — the result is **137**. The catalogue even sells this whole chain as one part. 82S83 is a one-package BCD adder with the look-ahead already inside, so a three-digit machine is three packages, not nine.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the correction rule is the whole question', text: 'The Digital Logic paper asks the BCD adder in exactly two shapes. State the correction rule ($C = K + Z_8Z_4 + Z_8Z_2$, fire exactly when $s \\ge 10$). Run a digit-serial trace ($47 + 35 = 82$, $59 + 78 = 137$). Both are one-step applications of the pinned rule — but the why matters for the distractors. The correction adds **6**, not 10, because the binary alphabet counts 16 while the decimal alphabet counts 10, and the six skipped patterns $1010..1111$ are precisely the gap. Practise the two traces until the stage table is reflex.' },
  { kind: 'heading', text: 'Closing the middle: from judging data to remembering it' },
  { kind: 'para', text: 'The seat\'s two halves rhyme. The comparator judges magnitude by an MSB-first algorithm cast into gates. The decimal adder counts in tens by an add-then-correct algorithm cast into three blocks. Neither needed a truth-table pilgrimage. The 512-entry and 512-entry-class censuses were defeated the same way chapter 4 defeated its explosions: reuse a known cell, add one honest patch, and let the engine count the rows. Both circuits now exist as catalogue parts — 7485 for the comparison, 82S83 for the decimal addition. And that is the chapter\'s deeper sentence: **every well-defined function the factory can cast, it will**.' },
  { kind: 'para', text: 'Next seat the catalogue goes one level lower in effort and one level higher in ambition. The decoder + OR pattern of 5.1, the select bank of 5.2 and the correction fabric of this seat all still *wire* gates by hand. The ROM and the PLA stop wiring altogether. The truth table itself becomes the part, and logic turns into memory. The judging is done; what remains is to purchase the answers.' },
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
  { kind: 'para', text: 'Remember seat 5.1? A decoder fed one big collector gate. The minterms were on tap, and the function was chosen by which taps you wired. Seat 5.2 tucked that collector inside one package — the mux. Now we take the idea all the way: **stop wiring gates altogether, and program the wires instead**. Think of an old telephone exchange, with its plugboard of sockets and cords. The sockets are fixed in place once — nobody ever moves them. Which cords you plug in decides what the machine does. Here, the decoder is cast in silicon once. The OR connections sit unconnected and fusable. You, the buyer, choose the function. You choose it by picking which links survive. Two devices carry this idea. The **ROM** — read-only memory — programs the full minterm fabric. Every $2^n$ word is present. Each output bit is an honest OR of the minterm lines you link. The **PLA** — programmable logic array — goes further. It programs the AND plane too. So functions that share product terms pay once for the sharing.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — logic as memory', text: 'A truth table and a memory are the same object wearing two costumes: a table of $2^n$ rows with $m$ answer bits per row, addressed by the input pattern. A ROM is that object cast into a package — "a truth table you can purchase". Read the same fabric two honest ways. Way one: a **combinational truth-table engine** — the address is the inputs, the outputs are the function value. Way two: a **storage unit** — the address is a locker number, the outputs are the stored word. In five-year-old words: it is a big shelf of little boxes. Every box has a number. Say the number, and the answer in that box pops out. Is one reading more true than the other? No. The implementation did not change the function. And the function did not care which costume you bought it in.' },
  { kind: 'para', text: 'Where does this sit in the arc of the book? Chapter 3 taught us to find the cheapest cover of a function. Chapter 4 spent those covers on hand-built gate networks. Chapter 5 has been casting well-defined functions into catalogue parts. The ROM is the catalogue\'s most radical offer. It does not ask "what is the cheapest gate net for this function". It asks: "is there one package that simply holds the answer?" For a small function, the gate net wins. For a wide multi-output function — or a function that must be **changed** without rewiring — the memory reading wins. Engineering here is less about shaving every literal. It is more about matching the fabric to the table.' },
  { kind: 'terms', items: [
    { term: 'ROM (read-only memory)', def: 'One whole combinational device in a single package: $n$ address lines come in, $2^n$ word lines are decoded inside, and $m$ output bits come out through programmed OR connections — the whole truth table, sitting in silicon.' },
    { term: 'Word', def: 'One row of the stored table — the $m$ bits that pop out on the outputs when you present one address.' },
    { term: 'Address', def: 'The $n$-bit input pattern you present to the chip. It selects exactly one word line — 5.1\'s one-hot law, working away inside the package.' },
    { term: 'Programmed link', def: 'The connection point between a word line and an output bit\'s OR gate. It is fusible, or fixed by a mask. Linked means: that minterm joins that output\'s sum.' },
  ] },
  { kind: 'heading', text: 'ROM anatomy: the decoder, the grid, the OR plane' },
  { kind: 'para', text: 'Open the package. Inside, three stages sit in a row — three stations on a little assembly line. First comes the **address decoder**: $n$ input lines decoded to $2^n$ word lines. That is exactly the one-hot law of seat 5.1 — for every address, precisely one word line is high. It is like one light switching on in a long corridor of lights. Second comes the **word grid**: the $2^n$ word lines cross the fabric, and at each crossing sits a programmed link. A link present means "this word line feeds this column". A link absent means "no connection here". Third comes the **OR plane**: each of the $m$ output bits is one wide OR gate, collecting the columns its links join. Present an address, and one word line goes high. The stored pattern for that row appears on the outputs. Nothing in the device remembers in the sequential sense — chapter 6 will add that. The "memory" here is purely the **permanence of the programming**: the table survives power-off because the links are physical.' },
  { kind: 'figure', caption: 'The ROM block diagram: n address lines enter the n → 2ⁿ decoder (5.1\'s one-hot law). The decoder raises one word line. The word grid\'s programmed links decide which columns of that row feed the m output OR gates. Address in — one stored word out.', svg: dld54RomBlockSvg() },
  { kind: 'para', text: 'Two vocabularies, one fabric — and each vocabulary asks its own sizing question. The truth-table reader asks: "how many input variables can I decode?" The memory reader asks: "how many lockers do I get, and how wide is each locker?" Both answers come from the same arithmetic. An $n$-address, $m$-bit ROM decodes $2^n$ words and stores $2^n \\times m$ bits total. Count the bits first, and the organisation follows. A part advertised as 2048 bits could be organised $512 \\times 4$ — nine address lines ($2^9 = 512$), four output bits per word. Or it could be $256 \\times 8$. Or $128 \\times 16$. The organisation is a choice the manufacturer prints on the package. The bit total is the fabric\'s size.' },
  { kind: 'table', caption: 'The sizing trio — the pinned worked counts (engine-verified in pins-dld5.txt, section M)', head: ['Package claim', 'Address lines needed', 'Words × word width', 'Total bits'], rows: [
    ['$32 \\times 8$ ROM', '$5$ ($2^5 = 32$)', '$32$ words × 8 bits', '$32 \\times 8 = 256$ bits'],
    ['2048-bit part, $512 \\times 4$', '$9$ ($2^9 = 512$)', '$512$ words × 4 bits', '$512 \\times 4 = 2048$ bits'],
    ['8 address lines, 4-bit words', '$8$', '$256$ words × 4 bits', '$256 \\times 4 = 1024$ bits'],
  ] },
  { kind: 'example', title: 'Worked sizing — reading a package label', steps: [
    'Take the label "$32 \\times 8$ ROM". The first number is words. The second is bits per word.',
    'So, the address lines must satisfy $2^n = 32$, which reads off the powers table as $n = 5$ — five input pins decode the thirty-two word lines.',
    'Now the storage: $32$ words of $8$ bits each hold $32 \\times 8 = 256$ bits of fabric.',
    'Check the inverse reading: a 2048-bit fabric organised $512 \\times 4$ needs $2^9 = 512$. So nine address lines and four outputs. The same 2048 bits could instead be sold as $256 \\times 8$ — eight address lines, eight outputs.',
    'Hence the habit: **words drive address pins, word width drives output pins, and their product drives the fabric** — three numbers, one package.',
  ] },
  { kind: 'para', text: 'One honest warning before the flagship. The decoder inside a $2^n$-word ROM is a full $n \\to 2^n$ one-hot fabric — seat 5.1\'s expander tree, cast permanently in silicon. That completeness is the ROM\'s power and its waste at the same time. The power: ANY function of $n$ variables fits, and no minimisation is required. The waste: a function with just three product terms still pays for all $2^n$ decoded rows. That is like baking a whole tray of cookies when you only want one. The PLA in the second half of this lesson exists precisely to sell back that waste. Keep the trade in mind as we walk the flagship table next. The ROM is the **full-minterm fabric**, and it is honest about it.' },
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
  { kind: 'para', text: 'Part a stripped the ROM to its skeleton: address lines into a decoder, decoder outputs picking rows of a word grid, word grid driving the data lines. Now we buy one and fill it with our own census. The flagship is an $8 \\times 4$ ROM. Three address lines carry a 3-bit binary number $b_2 b_1 b_0$. The stored word at each address is the four-bit package $(G_2, G_1, G_0, P)$. Its contents cash in three connections you already own. The links $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$ and $G_0 = b_1 \\oplus b_0$ are exactly the binary-to-Gray conversion chapter 1.6 studied. And $P = b_2 \\oplus b_1 \\oplus b_0$ is the odd-parity function of chapter 1.5 — the same function the decoder lesson of 5.1 realised with a decoder and one OR gate. So the fabric holds 8 words of 4 bits: 32 stored cells, selected by 3 address lines. And at run time nothing is computed at all. The address picks a row, and the row simply appears on the outputs.' },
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
    { term: 'Stored word', def: 'the m-bit pattern a ROM holds for one address. It walks out on the output lines whenever that address is selected — four bits per address in our flagship.' },
    { term: 'Word census', def: 'the complete address-to-word list of a ROM — every row present, no gaps. It is the honest description of everything the package knows.' },
    { term: 'Programming', def: 'the one-time hardware step that fixes the contents. Links are left intact or fused open; cells are set or cleared. After that, the fabric never changes under normal operation.' },
  ] },
  { kind: 'heading', text: 'Reading the census: where the Gray and parity structure lives' },
  { kind: 'para', text: 'Read the census column by column, and the design reappears right out of the table. The $G_2$ column is the address bit $b_2$ verbatim — zeros down the first half of the table, ones down the second. That is just a stored wire. The $G_1$ column carries a 1 exactly on the four addresses whose top two bits disagree. The $G_0$ column does the same for the four whose bottom two bits disagree. So each of those columns is a single two-input exclusive-OR of address bits. The $P$ column marks the odd-weight rows — the addresses $001$, $010$, $100$ and $111$, the patterns carrying an odd number of ones. That is chapter 1.5\'s parity census wearing a memory costume. Four cheap expressions, none needing more than two XOR gates, laid out as thirty-two remembered answers.' },
  { kind: 'para', text: 'Now read only the three Gray columns down the page, ignoring $P$ for a moment: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. Look at what happens between neighbours. Successive rows differ in exactly one bit — the defining walk of the Gray code chapter 1.6 introduced. And the ROM reproduces that walk automatically. Why? Because the chain $b_2$, then $b_2 \\oplus b_1$, then $b_1 \\oplus b_0$ is precisely how that code is generated. The parity column breaks the one-bit-at-a-time grace on purpose. Between the words for $000$ and $001$, two stored bits change at once. The error-detection bit answers a different question than the code bits do. One address, one word, two jobs finished together — code conversion and parity generation sharing a single lookup. That sharing is not an accident of this census. It is the economy the whole chapter is organised around, and the programmable logic array ahead will push it further.' },
  { kind: 'para', text: 'Here is the section\'s pinned point, stated plainly. The same eight-row table can be **computed** by a gate network — one wire for $G_2$, one exclusive-OR for $G_1$, one for $G_0$, and a cascade of two XORs for $P$ — or **stored** in memory as thirty-two programmed cells. The engine evaluated both costumes at every address. They agree on 8 of 8 rows, bit for bit. No row exists where the wire logic and the lookup logic diverge. The function did not change; its implementation did. A gate net re-derives the answer from the input bits every time it is asked. A ROM answers from a list that was worked out once, at programming time, and never re-derived again.' },
  { kind: 'derivation', title: 'One census, two implementations', statement: 'Claim: the gate network and the programmed memory return the same four-bit word at every one of the eight addresses of the flagship census.', steps: [
    { label: 'Row rule', formula: 'G_2 = b_2, \\qquad G_1 = b_2 \\oplus b_1, \\qquad G_0 = b_1 \\oplus b_0, \\qquad P = b_2 \\oplus b_1 \\oplus b_0', explanation: 'The four stored expressions: one wire, two two-input exclusive-ORs, and the two-XOR parity cascade.' },
    { label: 'Gate costume', formula: '(G_2, G_1, G_0, P) = f(b_2, b_1, b_0) \\text{ computed on every use}', explanation: 'The logic re-derives each answer from the address bits at run time. The answer exists only while the inputs do.' },
    { label: 'Memory costume', formula: '8 \\times 4 = 32 \\text{ programmed cells, selected by } 3 \\text{ address lines}', explanation: 'The same rows were written into the fabric once, at programming time. At run time the address merely selects and reads.' },
    { label: 'Agreement', formula: '\\text{gates}(b) = \\text{memory}(b) \\text{ on all } 8 \\text{ rows}', explanation: 'Illustration 1 walked all eight addresses through both costumes. It found no divergent row.' },
  ], result: 'The function did not change — its implementation did: computed by gates or remembered by memory, the census is the same eight words, agreeing 8 of 8.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two costumes', text: 'Neither implementation is the "real" circuit. The truth table is the function; the costumes are where you pay. The gate costume pays in silicon and in propagation delay on every single question. But it can be squeezed smaller when the function has structure to exploit. The memory costume pays once, at programming time. After that, every question costs one address and one read — even for a table with no structure at all. Our flagship flatters the gates, because three XOR relations and a wire compress it. The converter ROM of the next section is a table with almost no structure. There, the memory costume starts to look like the honest choice.' },
  { kind: 'para', text: 'One more reading, and it is the deepest one: the ROM does not know its address is a number. The patterns $000$ through $111$ are room numbers — labels for eight rows of stored silicon. The census alone decides what each room contains. We chose contents that make the labels behave like a binary count. That choice made the Gray and parity structure visible. A different programming would turn the same fabric into a character generator, a code translator, or pure nonsense. That indifference is the ROM\'s universality. Any function of three inputs with four outputs fits this package. Why? Because any such function IS an eight-word, four-bit census. Chapter 2 proved that every Boolean function owns a minterm list. The ROM is that proof you can purchase — programmed rather than proved.' },
  { kind: 'heading', text: 'The converter ROM: BCD to excess-3 as ten stored words' },
  { kind: 'para', text: 'Chapter 4.4 built a converter. This section buys it instead of building it: binary-coded decimal in, excess-3 out. There, the question was the gate question — what is the cheapest net of AND, OR and inverters that realises the four output functions? The answer was mined with K-maps, shared product terms and the multilevel transformations of chapter 4. The ROM asks a different question entirely: is there one package that simply holds the answer? Address the package with the BCD pattern of a decimal digit. It returns that digit\'s excess-3 pattern — the digit\'s value plus three, the second code chapter 1.6 introduced alongside BCD itself. Same ten-row behaviour at the terminals. An utterly different engineering story behind the terminals.' },
  { kind: 'para', text: 'Size the purchase honestly before filling it. A 4-bit address space offers sixteen patterns. But a BCD digit only ever occupies ten of them. The six patterns from $1010$ upward are never valid addresses. So the converter needs ten useful words, not sixteen — that is the ten-word bound. The arithmetic rule for the contents is a one-liner: stored word = digit $+ 3$. And it stays comfortably inside four bits, because the largest valid digit $9$ maps to $12$, written $1100$. Every valid address therefore holds a legal four-bit word. The six never-addressed rows impose no constraint at all on the programming.' },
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
  { kind: 'para', text: 'Read the strip from top to bottom, and a personality appears that the gate net of chapter 4 never showed. Address follows address in binary count. Word follows word in the same count shifted by three. Ten rows in strict monotonic order — no gaps, no surprises. That regularity is real, but the ROM does not use it. Nothing in the fabric knows that row $0100$ follows $0011$. If the specification changed to some scrambled code tomorrow, the same ten rows would hold the scrambled answer just as happily. The regularity belonged to the function. The fabric belongs only to the table. Keep that distinction handy the next time a specification brags about how orderly its contents look.' },
  { kind: 'para', text: 'Spot-check the strip against the engine\'s witnesses before trusting it wholesale. Digit $0$ is addressed as $0000$ and answers $0011$ — zero plus three. Digit $5$ is addressed as $0101$ and answers $1000$ — five plus three is eight. Digit $9$ is addressed as $1001$ and answers $1100$ — the largest word in the table, and still a legal four-bit pattern. And notice what the ROM did NOT do: it did not add. The increment by three happened once, when the table was worked out and programmed. At run time the package performs no arithmetic whatsoever. It selects a row and reads it out. That is the whole personality of logic as memory: computation moved from every use to one programming.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the six rows the converter never talks about', text: 'The ten-word bound is a promise, not a safeguard. If faulty upstream logic ever drives $1011$ onto the address lines, the ROM will cheerfully return whatever that row holds. The converter guarantees nothing for the six invalid patterns — exactly as chapter 4\'s don\'t-care minimisation assumed they never occur. And notice the boundary hiding inside the code itself. Past the largest digit, digit-plus-three soon stops fitting in four bits. That is one more reason those rows are left unaddressed rather than filled. Valid inputs only — the same contract chapter 3\'s maps and chapter 4\'s minimised nets lived on.' },
  { kind: 'para', text: 'So when does the memory costume win? Make the comparison a ledger, not a slogan. Gates win when the function is small and structured. A wire and four exclusive-ORs are cheaper in silicon than thirty-two programmed cells. The flagship\'s structure is exactly the kind that maps and XOR censuses were built to find. Memory wins when the table is irregular — when it arrives as a specification rather than an equation, or when many outputs must answer together. One lookup serves all four bits of the converter\'s word at once. Memory also wins on redesign. Changing the function means reprogramming the fabric, not rewiring a board. Chapter 4 optimised gate nets because the gate costume was the only costume on the rack. This chapter hangs the second one beside it, and makes the choice an explicit engineering decision.' },
  { kind: 'list', items: [
    'Small and structured: gates win. The flagship\'s wire and four XORs beat 32 programmed cells on area and delay.',
    'Irregular, or handed down as a bare table: memory wins. The converter\'s ten words were never going to fall out of one tidy equation.',
    'Many outputs per address: memory wins again. One lookup serves all four bits of the stored word at the same time.',
    'Function may change later: memory wins on design time. Reprogram the fabric rather than rewire the board.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — size it, then read it', text: 'GATE questions on ROM realisations rarely ask you to minimise. They ask you to size, and to read. Size: how wide is the address of a converter with ten useful words? Four lines — the address is the four-bit BCD pattern, and the six invalid rows simply go unused. Read: at address $0110$ the converter returns $1001$, since six plus three is nine. Practise both directions. Given the census, state the word at an address. Given the intended function, state how many words the package must hold. Both are one-step questions once the table is in front of you.' },
  { kind: 'para', text: 'One honest sentence closes this section and aims it forward. The converter ROM is truthful but potentially wasteful. The fabric decodes every address pattern into its own row — the full minterm machinery of chapter 2, purchased whether or not the stored functions share anything. Our flagship\'s outputs did share structure. All four come from the same three address bits through cheap XORs. Yet the ROM never exploits that sharing. It pays for the complete $2^n$-row decode regardless. The next section asks the follow-up that the waste demands. If two outputs can be written with the same handful of product terms, why buy a full decoder to express them? Breaking the decoder\'s monopoly on minterms is the programmable logic array\'s whole idea. And it is where the chapter goes next.' },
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
  { kind: 'para', text: 'Now the ROM is programmed, and a set of obvious questions knocks on the door. Who does the programming? When? And can it ever be undone? The industry answers with a ladder of permanence. The bottom rung is **mask-programmed ROM**. The customer submits the truth table. The vendor cuts a custom mask that produces the required paths during fabrication. The part arrives already carrying its census. The mask carries a charge, so mask programming is economical only for large quantities of the same configuration. The fee spreads out across a production run. It does not suit a one-off prototype.' },
  { kind: 'para', text: 'The next rung is the **PROM**, bought for small quantities. It ships with every bit in a uniform initial state and every link intact. You program it once, in the lab, with a PROM programmer. That machine applies current pulses through the output terminals. A blown link defines one stored state. An intact link defines the other. A wrongly programmed part is discarded, not corrected. Above it sits the **EPROM**. Ultraviolet light discharges the gates that store the bits. The fabric returns to its initial state. The part can be reprogrammed — but only whole chip at a time. The top rung is the electrically erasable **EAROM/EEPROM** class, restructured with electrical signals alone.' },
  { kind: 'terms', items: [
    { term: 'Mask programming', def: 'programming done at the factory. The vendor fabricates a custom mask from the truth table the customer submits. Economical only at large quantities of the same configuration.' },
    { term: 'Fusible link', def: 'the PROM\'s programming element. An intact link is one stored state. A link blown open by a current pulse is the other. It is irreversible — so a wrong pattern means a discarded part.' },
    { term: 'Electrically erasable ROM', def: 'the EAROM/EEPROM class. Erasable and rewritable by electrical signals rather than ultraviolet light — the ladder\'s most flexible rung.' },
  ] },
  { kind: 'table', caption: 'The permanence ladder: the same truth table ships on every rung — only the commitment changes. On every rung, programming is a hardware procedure.', head: ['Rung', 'Programmed by', 'How', 'Can it change?'], rows: [
    ['Mask-programmed ROM', 'the manufacturer, at fabrication', 'a custom mask cuts the paths', 'never — the pattern is silicon'],
    ['PROM', 'the user, once, in the lab', 'current pulses fuse links open', 'never — a broken link is final'],
    ['EPROM', 'the user, reprogrammable', 'ultraviolet light resets the fabric', 'yes — whole chip at a time'],
    ['Electrically erasable', 'the user, in the field', 'electrical signals erase and rewrite', 'yes — no lamp required'],
  ] },
  { kind: 'para', text: 'Notice what does NOT change as you climb. The truth table is identical on every rung. The flagship census and the converter strip would behave byte-for-byte the same on any of them. The rung is an economics decision, not a logic decision. Prototype on the erasable rungs. Then freeze the design, and mask-program it at volume. The function did not change; the permanence of its storage did — the two-costumes refrain, now applied to purchasing.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — programming is a hardware word', text: 'Every rung programs by a physical process. A mask is cut in fabrication. Current pulses fuse links. Ultraviolet radiation discharges storage gates. No instruction stream ever rewrites the fabric. The word "programming" is doing overtime here, and the exam likes to catch readers who assume a ROM is reprogrammed by running code on it. On the irreversible rungs there is no undo button. There is only a bin for discarded parts.' },
  { kind: 'heading', text: 'The PLA: paying only for the product terms you use' },
  { kind: 'para', text: 'The converter section closed with an honest complaint. A ROM decodes every address into its own row. It purchases the complete minterm fabric of chapter 2, whether or not the stored functions share anything. Chapter 3\'s map method taught the economy the ROM ignores — functions worth implementing together usually SHARE product terms. When your functions factor into a handful of shared products, buying the full $2^n$-row decode is paying full price for a discount fabric. The **programmable logic array** — the PLA — cashes that lesson out in silicon.' },
  { kind: 'para', text: 'A PLA is similar to a ROM in concept. But it does not provide full decoding, and it does not generate all the minterms. The fixed decoder is replaced by a **programmable AND plane**. That is a bank of $k$ AND gates. Each one is programmed to generate a single chosen product term of the inputs and their complements. The terms feed a **programmable OR plane**. There, each output\'s OR gate taps whichever terms its function needs. An optional output-inversion stage lets any output be used true or complemented. Like a ROM, a PLA may be mask-programmable or field-programmable. The permanence ladder applies to PLAs exactly as to ROMs.' },
  { kind: 'terms', items: [
    { term: 'Programmable AND plane', def: 'the PLA\'s bank of k AND gates. Each gate is programmed to produce one chosen product term of the inputs and their complements. It replaces the ROM\'s full minterm decoder.' },
    { term: 'Sum term', def: 'a PLA output. It is the OR gate, programmed to tap whichever product terms its function needs. The number of sum terms equals the number of outputs.' },
    { term: 'Program table', def: 'the PLA\'s complete design artifact. One row per product term. Inputs marked 1, 0 or − (no opinion). Outputs marked T (used true) or C (used complemented).' },
  ] },
  { kind: 'figure', caption: 'The flagship PLA fabric: inputs A, B, C and their complements cross four product-term lines in the AND plane. Each × is a programmed link — eight marks building four two-literal terms. The OR plane taps A′B and AB′ for G₁, B′C and BC′ for G₀. The four program-table rows stand beside the fabric.', svg: dld54PlaFabricSvg() },
  { kind: 'para', text: 'Our flagship pair comes straight out of the $8 \\times 4$ ROM\'s census. Take the address bits as the PLA\'s inputs — $A = b_2$, $B = b_1$, $C = b_0$ — and look at the two middle output columns. $G_1 = A′B + AB′$ is true exactly on minterms 2, 3, 4, 5 — the addresses where the top two bits disagree. And $G_0 = B′C + BC′$ is true on minterms 1, 2, 5, 6 — where the bottom two disagree. The pair uses FOUR distinct product terms: $A′B$, $AB′$, $B′C$, $BC′$. All four are shared. $G_1$ taps the first two, and $G_0$ taps the last two. A ROM decodes all eight minterms to carry these two functions. The PLA builds only the four the pair uses.' },
  { kind: 'example', title: 'Illustration 2. The (G1, G0) PLA program-table derivation', steps: [
    'Take $G_1 = A′B + AB′$ and translate each term into input marks. $A′B$ wants $A = 0$, $B = 1$, and no opinion on $C$ — the row $01-$. $AB′$ wants $A = 1$, $B = 0$, with $C$ free — the row $10-$.',
    'So, do the same for $G_0 = B′C + BC′$: $B′C$ gives row $-01$, and $BC′$ gives row $-10$. Four distinct product terms, each a two-literal cut across the 3-bit address.',
    'Now mark the outputs. Neither $G_1$ nor $G_0$ needs its complement, so both columns read T. The T/C choice is $T/T$ — plain AND-OR with no programmed inversion.',
    'Check the sharing: $G_1$ taps rows $01-$ and $10-$; $G_0$ taps $-01$ and $-10$. Two terms per output, four for the pair, none duplicated.',
    'Check the behaviour: the AND-OR simulation of these four rows reproduces $(G_1, G_0)$ at every one of the 8 addresses — the same columns the $8 \\times 4$ ROM stores, earned with four terms instead of a full minterm decode.',
    'Hence the program table is the entire design artifact: four rows — $01-$, $10-$, $-01$, $-10$ — with outputs $T/T$, handed to the vendor or a programmer, never a gate schematic.',
  ], answer: 'Four program rows — 01−, 10−, −01, −10 with outputs T/T — reproduce (G1, G0) on all 8 addresses.' },
  { kind: 'table', caption: 'The flagship program table: inputs marked 1, 0 or −; outputs marked T or C. Both outputs read T — AND-OR, no inversion. Four rows, four terms, every term serving exactly one output of the pair.', head: ['Product term', 'A', 'B', 'C', 'Taps', 'G₁', 'G₀'], rows: [
    ['A′B', '0', '1', '−', 'G₁', 'T', 'T'],
    ['AB′', '1', '0', '−', 'G₁', 'T', 'T'],
    ['B′C', '−', '0', '1', 'G₀', 'T', 'T'],
    ['BC′', '−', '1', '0', 'G₀', 'T', 'T'],
  ] },
  { kind: 'para', text: 'Now the honest case — the one where the flagship flatters and the fabric tells the truth. Take the parity bit $P$ from the same census: $P = \\Sigma m(1, 2, 4, 7)$, the odd-weight addresses. Its map is the checkerboard chapter 4.5\'s census already convicted. Every 1 sits isolated. No two share an edge, so no grouping is possible on any map. In PLA currency the verdict has a price. $P$ needs 4 product terms, and $P′$ the other 4 — a full three-literal term per isolated one, nothing shared with the pair\'s terms. And because $P$ costs exactly what $P′$ costs, choosing the complemented output buys nothing. The T/C verdict is a tie. Sharing, not some general virtue, is what saves fabric.' },
  { kind: 'figure', caption: 'The two parity checkerboards: P puts ones on m1, m2, m4, m7 and P′ on m0, m3, m5, m6. Every one sits isolated on its own map, each demanding its own full three-literal term. Four terms for P, four for P′ — the T/C choice is a tie.', svg: dld54ParityCheckerboardSvg() },
  { kind: 'callout', tone: 'insight', title: 'The discount is a sharing discount', text: 'The flagship\'s economics reduce to one census. $G_1$ and $G_0$ together need only four product terms, because each is a clean two-literal exclusive-OR of adjacent address bits. The parity bit needs four terms all by itself, because its map is a checkerboard. Same inputs, same fabric, wildly different bills. So do not ask "is a PLA better than a ROM?" Ask "how many product terms do these functions share?" The answer, not the device name, decides the purchase. In five-year-old words: it is one batch of cookies doing two jobs. If both friends like the same cookies, one batch feeds both. If one wants only raisin and the other only plain, you bake two batches.' },
  { kind: 'para', text: 'The program-table ritual deserves its own sentence. Inputs marked 1, 0 or −. Outputs marked T or C. A table, not a schematic. The PLA designer never draws the AND-OR network. The table IS the design — exactly as a ROM customer\'s truth table IS that design. And the scale is industrial. The catalogue\'s typical PLA, TTL type 82S100, carries 16 inputs, 48 product terms and 8 outputs. Our three-input pair is a demonstration model against that census. But the currency is identical: 48 terms is the budget on which the sharing discount gets paid.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — PLA questions are census questions', text: 'The paper asks the PLA in three recurring shapes. Shape one: count the product terms — pool them before answering. Shape two: read a program table — row $-01$ means B′C, row $10-$ means AB′. Shape three: decide ROM versus PLA — sharing decides. Two pinned reflexes. The flagship pair needs exactly four terms — rows $01-$, $10-$, $-01$, $-10$, outputs $T/T$, agreement on all 8 addresses. And parity gets no discount, because $P$ and $P′$ each cost four unshared terms. The 82S100 census, 16 × 48 × 8, is the standard size to quote.' },
  { kind: 'heading', text: 'Closing the chapter: the whole cast, priced as packages' },
  { kind: 'para', text: 'Step back and read chapter 5 as a catalogue. Chapter 4 built every function from hand-drawn gate nets. This chapter priced the same behaviours as packages. The 74138 decoder. The 74148 priority encoder. The 74157-class multiplexer. The 7485 comparator. The 74283 adder. The 82S83 BCD adder. And the two programmable fabrics — ROM and PLA — that hold whole truth tables, or whole product-term economies, in one part. Each package is a design procedure performed once at the factory and sold as terminal behaviour. You no longer derive the priority discipline. You buy it.' },
  { kind: 'list', items: [
    'Decode and OR — the decoder generates minterms, and the OR gate collects them: the 5.1 pattern, industrialised in the 74138.',
    'Select and route — the multiplexer steers data by the residual method: the 5.2 pattern in a 74157-class package.',
    'Compare, cascade, correct — the 7485 comparator and the 82S83 BCD adder: the 5.3 patterns as chained parts.',
    'Program the fabric — the ROM holds the whole census, the PLA holds only the shared product terms: this lesson, in 82S100-class parts.',
  ] },
  { kind: 'para', text: 'One block of the arithmetic row remains, and the next lesson takes it: the four-bit adder from the inside. That is the ripple carry chain chapter 4.2 hand-built, now priced for delay — plus the carry look-ahead machinery that computes carries in parallel. After that, the road leaves combinational logic entirely. Chapter 6 adds the clock and the state. This chapter\'s packages become the next-state and output logic inside finite-state machines. Computer organization builds on this shelf directly — an ALU is comparator, adder and look-ahead fabric on one operand bus. And the GATE exam prices this census arithmetic every year.' },
  { kind: 'para', text: 'So we close on the chapter\'s one-sentence moral. Combinational design began as a craft of drawing gates — six steps, K-maps, minimised covers. It ends as a choice among catalogue currencies: decode-and-OR, select-and-route, compare-and-cascade, add-and-correct, and program-the-fabric. The truth table you can purchase was the ROM\'s promise. The PLA is that promise sold at a sharing discount — with the honesty to charge parity full price. Master each package\'s terminal law and the census arithmetic, and the craft of chapters 1 through 4 becomes what it was training you to be: a buyer who knows what the silicon is worth.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'What does a PLA\'s programmable AND plane replace, compared with a ROM?',
      options: [
        'Nothing — the AND plane stores the words while the OR plane supplies the addresses',
        'The output inverters — the AND plane programs T versus C for each output',
        'The ROM\'s fixed decoder: instead of generating all $2^n$ minterms, a bank of k AND gates builds only the product terms the functions actually use',
        'The address lines — a PLA needs no input variables at all',
        'The OR plane, which is why a PLA contains no OR gates',
      ],
      answer: 2,
      explain: 'A PLA does NOT provide full decoding. The AND plane builds k chosen product terms, replacing the ROM\'s $2^n$-row decoder — the flagship pair runs on 4 terms, not 8 rows. Option 0 inverts the roles: the OR plane taps sums; it stores and addresses nothing. Option 1 confuses the planes with the optional T/C stage at the outputs. Option 3 is wrong because PLA inputs ARE variables (82S100 takes 16). Option 4 denies the essential second plane — each output is a sum term.',
    },
    {
      q: 'A design must be programmed once by the user, in the lab, with current pulses fusing selected links. It must never be altered afterwards. Which rung of the permanence ladder fits?',
      options: [
        'Mask-programmed ROM — the factory burns the links for you',
        'EPROM — ultraviolet light resets it for reprogramming',
        'Electrically erasable ROM (EAROM/EEPROM class) — erase and rewrite in the field',
        'Static RAM — rewritten on every clock edge',
        'PROM — shipped with all links intact, programmed once by the user, irreversible afterwards',
      ],
      answer: 4,
      explain: 'The PROM matches every clause: uniform initial state, user programming with current pulses, permanent thereafter — a wrong pattern means a discarded part. Option 0 fails on timing: mask programming happens at fabrication, before the user ever touches the part. Options 1 and 2 fail on the alterability clause — both are defined by erasability, which the question forbids. Option 3 is not on the read-only ladder at all — RAM is not a vehicle for a fixed combinational table.',
    },
    {
      q: 'Look at the flagship program table. Which product term does the input row $-01$ (A free, B = 0, C = 1) describe? And which output taps it?',
      options: [
        '$AB′$, tapped by $G_1$',
        '$B′C$, tapped by $G_0$',
        '$BC′$, tapped by $G_0$',
        '$A′B$, tapped by $G_1$',
        'No term — a − mark means the row is left unprogrammed',
      ],
      answer: 1,
      explain: 'Read the marks literally. B = 0 contributes $B′$. C = 1 contributes $C$. And the − mark means A carries no fixed value. Together they give $B′C$ — one of the two terms $G_0 = B′C + BC′$ taps. Option 0 is row $10-$. Option 2 is row $-10$. Option 3 is row $01-$. And option 4 misreads the ritual — the − mark says the variable is NOT in the product term (no opinion), not that the row is empty.',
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
      explain: 'Pinned: $P$ and $P′$ each need 4 unshared product terms, and none can be reused — the checkerboard gives every isolated 1 its own three-literal term. Option 0 contradicts the pinned verdict. Option 1 is impossible where no cover can span two ones. Option 2 is false — $G_1$ and $G_0$ ARE exclusive-OR functions, built term by term. Option 4 miscounts — $P′$ costs four exactly like $P$, hence the tie.',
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
      explain: 'The pinned census is 16 inputs × 48 product terms × 8 outputs, and the roles matter. The 16 inputs and their complements cross the AND plane. The 48 product terms are the programmable budget. The 8 outputs are the sum terms. The other options permute the trio — swapping inputs with terms changes what the fabric can decode; swapping terms with outputs changes how much sharing it can sell.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Read the flagship program table for the term $AB′$. State its input row in the $A$ $B$ $C$ ritual. Name the output that taps it. Then give the full minterm list of $G_1$.',
        solution: [
          'Take the term $AB′$. It fires when $A = 1$ and $B = 0$, with no opinion on $C$. So its program-table row is $10-$, in the inputs 1/0/− ritual.',
          'So, check the tap: $G_1 = A′B + AB′$. The OR plane wires $AB′$ into $G_1$\'s sum term.',
          'Now the coverage: $A′B$ is true on $010$, $011$ (minterms 2, 3), and $AB′$ on $100$, $101$ (minterms 4, 5). Together $G_1 = \\Sigma m(2, 3, 4, 5)$ — exactly the pinned minterm set: the addresses where the top two bits disagree.',
          'Hence: row $10-$, tapped by $G_1$, with $G_1 = \\Sigma m(2, 3, 4, 5)$ — one of four two-literal terms doing the work of a full minterm decode.',
        ],
        answer: 'Row 10−, tapped by G1; G1 = Σm(2,3,4,5).',
        figures: [
          { caption: 'The flagship fabric — each × in the AND plane is one programmed link: eight marks build four two-literal terms, and the OR plane taps two per output.', svg: dld54PlaFabricSvg() },
        ],
      },
      {
        q: 'Arrange the four ROM rungs — mask-programmed, PROM, EPROM, electrically erasable — in order of increasing field flexibility. Then say for each rung whether programming is a hardware or a software procedure.',
        solution: [
          'Take the bottom rung first: the mask-programmed ROM is fixed during fabrication. The user never programs it at all.',
          'So, the PROM comes next. The user programs it once, in the lab, with current pulses — but never alters it again.',
          'Now the EPROM erases under ultraviolet light (whole chip at a time). And the top rung, the electrically erasable class (EAROM/EEPROM), erases and rewrites with electrical signals alone — the most flexible of the four.',
          'Hence the order is mask-programmed → PROM → EPROM → electrically erasable. And on every rung the programming is a HARDWARE procedure — masks, pulses, light — never a software instruction stream.',
        ],
        answer: 'Mask-programmed < PROM < EPROM < electrically erasable; hardware procedure on every rung.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Verify the flagship PLA pair by simulation at addresses $101$ and $011$. Compute $(G_1, G_0)$ from the four program rows. Then compare each result with the word the $8 \\times 4$ ROM stores at that address.',
        solution: [
          'Take the four terms with $A = b_2$, $B = b_1$, $C = b_0$: $G_1 = A′B + AB′$ and $G_0 = B′C + BC′$.',
          'So, at address $101$ ($A=1$, $B=0$, $C=1$): $A′B = 0$, $AB′ = 1$ → $G_1 = 1$; $B′C = 1$, $BC′ = 0$ → $G_0 = 1$. The pair reads $(1, 1)$. And the census word stored at $101$ is $1110$ — middle bits $1$, $1$. Agreement.',
          'Now the second address $011$ ($A=0$, $B=1$, $C=1$): $A′B = 1$ → $G_1 = 1$; $B′C = 0$, $BC′ = 0$ → $G_0 = 0$. And the stored word at $011$ is $0100$ — middle bits $1$, $0$. Agreement again.',
          'Hence the AND-OR fabric reproduces $(G_1, G_0)$ at both witnesses, exactly as the engine pinned: agreement on 8 of 8 addresses, earned with four shared product terms.',
        ],
        answer: 'At 101: (G1, G0) = (1, 1), census word 1110 ✓. At 011: (1, 0), census word 0100 ✓.',
        figures: [
          { caption: 'The ROM census the PLA must match: the two middle columns G1 and G0 are the pair\'s targets — the engine found agreement on all 8 words.', svg: dld54WordCensusGridSvg() },
        ],
      },
      {
        q: 'The converter ROM of the previous section stores the BCD → excess-3 table. Read its stored words at addresses $0100$ and $1001$. Then explain why a PLA purchase would buy nothing for this converter.',
        solution: [
          'Take the strip rule: stored word = digit + 3, with the address carrying the digit\'s BCD pattern.',
          'So, address $0100$ is digit 4, and it stores $0111$ — four plus three is seven. Address $1001$ is digit 9, and it stores $1100$ — nine plus three is twelve, the largest word on the strip, still inside four bits.',
          'Now the PLA question: a PLA pays off when functions share product terms. But these ten words arrive as a flat specification — digit plus three, row after row — with no family of shared terms to pool.',
          'Hence the honest purchase is the ROM: ten useful words of a sixteen-row address space, no sharing to exploit. The PLA\'s discount needs shared product terms, and this table offers none.',
        ],
        answer: '0100 → 0111; 1001 → 1100; a PLA buys nothing here — the ten words share no product terms to pool.',
        figures: [
          { caption: 'The converter strip: ten flat codewords, digit + 3, from 0011 to 1100 — a specification handed down row by row, not a pair of factored equations.', svg: dld54Excess3StripSvg() },
        ],
      },
      {
        q: 'Count the fabric. A ROM realising the flagship pair $(G_1, G_0)$ decodes its full address space. A PLA builds only shared product terms. State the ROM\'s decode size for 3 inputs, the PLA\'s term count for the pair, and all four program rows.',
        solution: [
          'Take the ROM side: 3 address lines decode $2^3 = 8$ minterm rows. The full decode is purchased whether or not the functions share anything.',
          'So, the PLA side: the pair needs exactly four distinct product terms — $A′B$, $AB′$, $B′C$, $BC′$ — sharing all four between the two outputs. The rows are $01-$, $10-$, $-01$, $-10$, and both output columns are marked T.',
          'Now check the behaviour claim: the engine simulated the four-row AND-OR fabric at every address and reproduced $(G_1, G_0)$ on all 8 rows. Four terms doing the work the ROM spreads over a full decode.',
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
        q: 'Use the map alone. Show that $P$ needs exactly four product terms, and $P′$ exactly four too. Then conclude the T/C verdict for the parity output.',
        solution: [
          'Take the map of $P$ over $A$, $B$, $C$: the ones sit on minterms $1$, $2$, $4$, $7$ — the patterns $001$, $010$, $100$, $111$. So $P = \\Sigma m(1, 2, 4, 7)$.',
          'So, test every pair of ones: each pair differs in two variables ($001$ vs $010$, $001$ vs $100$, $001$ vs $111$, and the rest). No two ones share a map edge, wrapped or not.',
          'Now the grouping verdict: with no adjacency there are no pairs, quads or octets. Each one needs its own full three-literal product term — four terms in all. And $P′ = \\Sigma m(0, 3, 5, 6)$ is the mirror checkerboard, costing four terms exactly the same way, none shared with the pair\'s terms.',
          'Hence the T/C verdict is a tie. Choosing the complemented output $P′$ buys no saving, because $P$ and $P′$ each cost four unshared product terms. The checkerboard that no map can group is the PLA\'s no-discount customer.',
        ],
        answer: 'P: 4 terms (each one isolated). P′: 4 terms (the mirror checkerboard). T/C choice: a tie.',
        figures: [
          { caption: 'The two checkerboards: every 1 in P and in P′ sits alone on its map — four terms each, and the complemented output saves nothing.', svg: dld54ParityCheckerboardSvg() },
        ],
      },
      {
        q: 'Two purchases can hold the flagship census $(G_2, G_1, G_0, P)$: the $8 \\times 4$ ROM, or a PLA. Compare what each fabric pays for the pair $(G_1, G_0)$ alone. Then say where the parity bit $P$ falls in each purchase.',
        solution: [
          'Take the ROM purchase: 8 words of 4 bits — 32 stored cells selected by 3 address lines. The pair\'s columns ride inside words that also carry $G_2$ and $P$.',
          'So, the ROM\'s price for the pair is the whole fabric: full 8-row decode, two columns out of stored words, sharing or not.',
          'Now the PLA purchase: four shared product terms with program rows $01-$, $10-$, $-01$, $-10$ reproduce $(G_1, G_0)$ on all 8 addresses — the pair bought at the sharing discount. And $P$ falls differently too: one more stored column in the ROM, but four unshared product terms in the PLA, with $P′$ costing four more still.',
          'Hence the catalogue rule: the ROM wins when the word is wide and irregular — pay 32 cells and decode everything. The PLA wins when functions share product terms — pay four terms for the pair. The 82S100 census of 16 inputs, 48 terms and 8 outputs shows how far that discount scales.',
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
// Lesson 5.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson54: Lesson = {
  id: 'dld-rom-pla-logic-as-memory',
  number: '5.4',
  title: 'ROM and PLA: Logic as Memory',
  concepts: ['stop wiring gates: program the wires', 'logic as memory — the two honest readings of one fabric', 'ROM anatomy: decoder, word grid, OR plane', 'the sizing trio: words, width, bits', 'the flagship 8x4 ROM: binary to Gray + odd parity, the eight-word census', 'the converter ROM: BCD to excess-3 as ten words', 'the permanence ladder: mask, PROM, EPROM, electrically erasable', 'the PLA: shared product terms and the program-table ritual', 'the honest XOR case: no discount for the checkerboard'],
  objectives: ['read a ROM two honest ways — as a truth-table engine and as a storage unit', 'run the sizing arithmetic in both directions (words/width/bits)', 'walk the flagship 8x4 census word by word and verify gates vs memory agree 8/8', 'retell the 4.4 converter as a ten-word ROM, and compare what each approach asks of you', 'derive the (G1, G0) PLA pair, its four shared product terms and its program table', 'state the permanence ladder, and say why programming is always a hardware procedure'],
  prerequisites: ['dld-decoders-encoders', 'dld-code-converters-multilevel', 'dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks54a, ...blocks54b, ...blocks54c],
}

// ==================== seat 55 — part-dld55-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.5 — part A (arc sections 1-2): the catalogue opening; the binary
// parallel adder as the MSI archetype. CS RUN 26 staged sub-deliverable
// (v9.1 single-part authoring; task 4-5a). Builder registry: this file
// defines dld55AdderCascadeSvg(); parts b and c call it by name if needed.
// ---------------------------------------------------------------------------


export function dld55AdderCascadeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const sub = ['₀', '₁', '₂', '₃', '₄']
  let s = ''
  s += `<svg viewBox="0 0 560 300" role="img" aria-label="The 4-bit binary parallel adder drawn as one 74283 package: four full-adder stages FA0 to FA3 in cascade, the carry chain C0 to C4 walking left to right through the stages, operand bits a and b entering each stage from above, sum bits s leaving below through the package boundary">`
  // the 74283 package boundary around everything
  s += `<rect x="60" y="54" width="460" height="184" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="290" y="72" text-anchor="middle" font-size="13" fill="${accent2}" ${halo}>74283 · 4-bit full adder (one MSI package)</text>`
  const boxX = [70, 190, 310, 430]
  for (let i = 0; i < 4; i++) {
    const x = boxX[i]
    const cx = x + 40
    // full-adder stage
    s += `<rect x="${x}" y="116" width="80" height="56" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"></rect>`
    s += `<text x="${cx}" y="148" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>FA${sub[i]}</text>`
    // operand stubs from above
    s += `<line x1="${x + 24}" y1="96" x2="${x + 24}" y2="116" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<line x1="${x + 56}" y1="96" x2="${x + 56}" y2="116" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${x + 24}" y="92" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>a${sub[i]}</text>`
    s += `<text x="${x + 56}" y="92" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>b${sub[i]}</text>`
    // sum stub crossing the package edge, sum label below
    s += `<line x1="${cx}" y1="172" x2="${cx}" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${cx}" y="256" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>s${sub[i]}</text>`
  }
  // carry-in arrow
  s += `<line x1="20" y1="144" x2="61" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="70,144 61,139.5 61,148.5" fill="${accent}"></polygon>`
  s += `<text x="34" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[0]}</text>`
  // inter-stage carry arrows (left to right)
  for (let i = 0; i < 3; i++) {
    const x0 = boxX[i] + 80
    const x1 = boxX[i + 1]
    s += `<line x1="${x0}" y1="144" x2="${x1 - 9}" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
    s += `<polygon points="${x1},144 ${x1 - 9},139.5 ${x1 - 9},148.5" fill="${accent}"></polygon>`
    s += `<text x="${(x0 + x1) / 2}" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[i + 1]}</text>`
  }
  // carry-out arrow crossing the package edge
  s += `<line x1="510" y1="144" x2="531" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="540,144 531,139.5 531,148.5" fill="${accent}"></polygon>`
  s += `<text x="529" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[4]}</text>`
  s += `<text x="280" y="282" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the carry ripples left to right: C₀ → C₁ → C₂ → C₃ → C₄</text>`
  s += `</svg>`
  return s
}

export const blocks55a: Block[] = [
  { kind: 'heading', text: 'The parts catalogue: circuits you can buy' },
  { kind: 'para', text: 'Chapter 5 opened with a big flip, and every section since has lived inside it. Picture a toy shop that sells sets in sealed boxes. You buy whole boxes, not single bricks — that is the flip. In 5.1 the cost model of combinational design changed currencies. Once several gates share one integrated-circuit package — one sealed chip from the factory — and once many of their interconnections become wires the factory drew in silicon, the bill changes shape. The price of a design stops being the gate count. It becomes the number and type of packages you buy, plus the external wires running between them. Chapter 3’s craft did not become worthless. It moved inside the package, where the factory spends it to make each part cheap and fast. You, the board designer, took up a new craft: arrange a small number of packages so that the wanted function emerges through their pins. This closing seat does the accounting that flip demands. It takes the cast the chapter has assembled, function by function, and prices each one as an orderable part.' },
  { kind: 'para', text: 'So assemble the cast, because by now it is complete — and you know every member. Walk the shelf with me once. The decoder and the encoder came first (5.1): minterm generation on one-hot rails, the one-cold polarity the factory actually ships, the enable that lets narrow parts grow into wide ones, and the priority rule that tames the encoder’s many-hot lie. The multiplexer followed (5.2) with the select law and the residual method that routes any function’s table through data pins. Then 5.3 delivered the magnitude comparator with its cascade inputs and the decimal adder with its correction rule, and 5.4 sold logic as memory — the ROM as a programmed truth table, the PLA as a programmable product-term plane. Every one of these is a circuit you could have built by hand with chapter 4’s six-step procedure. That was the point of building them here first. The claim this seat cashes in is that each also exists as one package — standardized, documented, stocked — and that thinking in packages is how real machines get designed.' },
  { kind: 'para', text: 'To cash the economics out part by part, the seat asks the same three questions of every piece of the cast it prices. Every good shopper asks the same three things: what does it do, what does it really cost, and what does it connect to. First, function: what law does the package hold at its terminals — stated so that a board full of parts can be reasoned about without opening a single one up. Second, honest cost: what does the construction inside the package imply for delay and for width. A catalogue part is not free. It is a trade the factory froze into silicon, and the designer’s job is to make that trade consciously rather than inherit it blind. Third, composition: how copies of a part, or allies from other families in the catalogue, combine into machines wider than any single package. We begin with addition — and not by accident. The binary parallel adder answers all three questions at their cleanest, and it is the part every other part of the chapter ends up leaning on.' },
  { kind: 'para', text: 'There is also a quiet way to say what the whole seat is about: the unit of design moved up a level. Chapter 4’s discipline did not die when the catalogue arrived — the six-step procedure, the map readings, the don’t-cares. It moved inside the package, where the factory runs it once, carefully, for a function that millions of boards will reuse without rebuilding. What remains for the board designer is a different but equally disciplined craft: know each part’s law cold, respect its delay, and compose along its exposed seams. Chapter 6 will run the same move again for circuits that remember. The computer-organization book will assemble register-level machines from precisely the parts priced here. Even the GATE examination’s digital-logic section tests the move directly — count the packages, count the levels, know which function the part number holds.' },
  { kind: 'terms', items: [
    { term: 'MSI (medium-scale integration)', def: 'Packages that hold one whole small function, not just a handful of gates. The decoders, encoders, multiplexers, adders and comparators of this chapter are its standard citizens. The chapter title’s “MSI” names exactly this class.' },
    { term: 'LSI (large-scale integration)', def: 'One step above MSI: a single package holds an entire small subsystem. The ROM and the PLA of 5.4 live here — a whole decoded word-store, or a whole programmable AND–OR plane, inside one part.' },
    { term: 'Package boundary', def: 'The line where the factory’s internal wiring ends and the board designer’s begins. Everything inside it is the factory’s cost advantage. Everything crossing it — inputs, outputs, enables, cascade pins — is what the design pays for and what the designer controls.' },
    { term: 'Catalogue part', def: 'A function the industry has standardized into a package with a part number, a datasheet and a price. A catalogue part is designed once and bought forever. The skill this chapter builds is choosing these parts well and composing them honestly.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Insight — two currencies, two audiences', text: 'Making logic small never stopped mattering. It just changed hands. Inside the package boundary, chapter 3’s craft governs: the factory minimizes gates and logic levels to make the part cheap, fast and manufacturable. Outside the boundary, the new currency governs: the board designer minimizes package count and external wiring, and will happily accept more total logic if it arrives inside packages already bought. So when a datasheet shows a part whose internal logic looks larger than strictly necessary, that is not inefficiency. It is the two-currency system working as intended — the factory spending internal logic to save you a package.' },
  { kind: 'heading', text: 'The binary parallel adder: the MSI archetype' },
  { kind: 'para', text: 'Addition carries the whole weight of binary arithmetic. Think of a till totting up prices, one small sum at a time — machines do that trick millions of times a second, in ones and zeros. Subtraction rides on it through the complement method of 1.3. Multiplication compounds it in shift-and-add steps. And every address calculation, counter increment and index offset in every machine bottoms out in a binary adder. The specification is the one chapter 4 posed: given two $n$-bit words $A$ and $B$ and an incoming carry $C_0$, produce the $n$-bit sum word and the outgoing carry $C_n$. Section 4.2 built the 4-bit version by hand — a ripple chain of full adders, each stage passing its carry to the next. This section re-reads that construction as a catalogue move: the same structure, designed once by the factory, sold as one medium-scale package.' },
  { kind: 'para', text: 'Meet the construction the way chapter 2 taught you to meet any combinational function: try to write the flat truth table. The object is absurd on its face, and it is fun to see why. Two 4-bit words and one carry line make nine input variables. The flat table over nine variables owns $2^9 = 512$ rows — a document nobody would write, check or teach from, and one that says nothing about how the addition actually proceeds. The absurdity is not merely clerical, either. The flat view hides the very structure that makes addition easy: the fact that column $i$ of the sum talks to the rest of the word only through the single carry wire leaving column $i - 1$. A function that looks monolithic flattened is really a chain of nearly independent small problems. The design idea that exploits this has a name worth learning. Can you guess it?' },
  { kind: 'derivation', title: 'How the flat table explodes — and what replaces it', statement: 'A flat truth table doubles in length with every added input line; an $n$-bit parallel adder exposes $2n + 1$ of them.', steps: [
    { label: 'Count the input lines', formula: '2n + 1', explanation: 'Two $n$-bit operand words plus one carry-in line: for the 4-bit package, $4 + 4 + 1$ inputs.' },
    { label: 'Double per line', formula: '2^{2n+1}', explanation: 'Every extra input line doubles the row count. So the flat table explodes as the word gets wider.' },
    { label: 'Evaluate the package', formula: '2^9 = 512', explanation: 'At $n = 4$, the write-every-case table needs 512 rows. It states none of the structure.' },
    { label: 'Evaluate the cell', formula: '2^3 = 8', explanation: 'The full adder of 4.2 has three inputs and an eight-row table — the only table you ever write.' },
  ], result: 'The flat 512-row object factors into an eight-row cell iterated along one carry wire: the iterative method replaces size with structure.' },
  { kind: 'para', text: 'The repair is the **iterative method**: solve the one-bit column problem once, then cascade copies of the solution. The cell is chapter 4’s full adder reused wholesale — nothing about it changes, and that is the point. You already know it. You built it. Now you copy it. Its inputs are the column’s operand bits $a_i$ and $b_i$ plus the carry $C_i$ arriving from the column on its right. Its outputs are the sum bit $s_i$ and the carry $C_{i+1}$ leaving toward the column on its left. The sum is the odd-parity bit of the three cell inputs — the same $\\Sigma m(1, 2, 4, 7)$ odd-parity function pinned by chapter 1’s parity work and by 5.1’s decoder flagship, which built this very cell from one decoder and two collector gates — and the carry is the at-least-two-of-three vote:' },
  { kind: 'formula', name: 'The full-adder cell (chapter 4’s 4.2, reused wholesale)', latex: 's_i = a_i \\oplus b_i \\oplus C_i, \\qquad C_{i+1} = a_i\\,b_i + (a_i \\oplus b_i)\\,C_i', note: 'The sum is the three-input odd-parity bit. The carry is the at-least-two-of-three vote. Both were derived and verified in 4.2 — the cascade re-derives nothing.' },
  { kind: 'table', caption: 'The cell’s whole truth table — eight rows, the only table the iterative method ever writes. The sum bit is high on the odd-weight rows. The carry bit is high whenever two or more inputs are high.', head: ['aᵢ', 'bᵢ', 'Cᵢ', 'sᵢ (sum)', 'Cᵢ₊₁ (carry)'], rows: [
    ['0', '0', '0', '0', '0'],
    ['0', '0', '1', '1', '0'],
    ['0', '1', '0', '1', '0'],
    ['0', '1', '1', '0', '1'],
    ['1', '0', '0', '1', '0'],
    ['1', '0', '1', '0', '1'],
    ['1', '1', '0', '0', '1'],
    ['1', '1', '1', '1', '1'],
  ] },
  { kind: 'para', text: 'Read the cell’s table as the bit of arithmetic it serves. Each row computes $a_i + b_i + C_i$, a value that can only be nothing, one, two or three, and splits that value into its two ends: the low bit is the sum the column keeps, the high bit is the carry the column passes on. Row $111$ is the whole story in one line. One plus one plus one is three, written in binary as carry-then-sum $11$. So the column keeps sum $1$ and hands carry $1$ to its neighbour. Every one of the 512 rows of the flat table is just eight such column verdicts, linked along the chain. That is why nobody writes the flat table — and everybody teaches the cell.' },
  { kind: 'para', text: 'Now wire the copies in a row and let one wire do the threading. $C_0$ enters the least significant stage. Each stage hands its $C_{i+1}$ to its neighbour. Each stage drops its sum bit $s_i$ toward the package pins. The final carry $C_n$ reports whether the addition overflowed the $n$-bit word — for the 4-bit package, $C_4$. Nothing else joins stage to stage: no shared logic, no global broadcast, just the carry walking the chain from the low end to the high end. Now notice where the action lives. Each sum bit is a local verdict over exactly three wires, so it settles almost immediately. Everything interesting concentrates in the carry — the one wire per stage that connects the stages and sets the pace of the whole circuit. Hold that thought. When the next section prices the adder’s delay, the staircase it climbs is the carry chain’s, and the flat look-ahead form is an attack on exactly this wire.' },
  { kind: 'figure', caption: 'The 4-bit parallel adder inside one 74283 package (violet boundary): four full-adder stages FA₀–FA₃, each taking its operand bits aᵢ, bᵢ from above; the carry chain C₀ → C₁ → C₂ → C₃ → C₄ walks left to right along the stages; sum bits s₀–s₃ drop out of their stages and cross the package boundary; the carry-in and carry-out sit outside as pins, ready for cascading packages.', svg: dld55AdderCascadeSvg() },
  { kind: 'para', text: 'Is the construction correct — not plausibly, but provably? The engine pinned the census: the 4-bit ripple construction is correct on all $256$ of its $256$ census rows over $(a, b, c_{in})$, sums read modulo 16 with the carry-out exact on every row. That sweep is a machine’s way of running an argument you should also make by hand. The argument is induction along the chain. Stage 0 is correct on its eight local rows — it is chapter 4’s verified full adder. If a stage receives the true carry into its column, then its sum bit and its outgoing carry are true by the same eight-row table. So one true stage forces the next stage true, and by induction the whole chain is correct, with $C_n$ the true overflow. The iterative method does not just build circuits cheaply. It shapes their proofs, letting the correctness of one small cell lift to a chain of any length.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the iterative method', text: 'When an $n$-wide problem is $n$ copies of a one-bit problem threaded by a single state wire, design the cell once and cascade it: the flat $2^{2n+1}$-row table collapses to the cell’s eight-row table plus wiring. In five-year-old words: when a big job is many copies of one tiny job, joined by a single message handed along a line, build the tiny job once and let copies pass the message down the line. The thread carries the only information that crosses column boundaries — for the adder, the carry — so every cell stays a small, fully checkable function of its few inputs. The idea travels. The magnitude comparator of 5.3 cascades cell beside cell, with its equality and ordering flags as the threading wires — which is why comparator packages ship cascade inputs. Wherever you can name the thread, the flat table is dead and the cell is born.' },
  { kind: 'para', text: 'And so to the catalogue fact that pays for the section: the **74283** is the 4-bit full adder. The whole cascade of the figure — factory-wired inside one package, with the two operand words, the carry-in and the carry-out exposed at its pins. In the currency 5.1 established, this is what MSI means concretely. Chapter 4’s hand-built ripple scattered its gates across several small-scale packages, and every gate-to-gate wire between them was an external wire the board paid for in space and assembly. The 74283 collapses the entire chain into one purchase. The factory’s internal wires — the carry hops, the sum taps — cost the board nothing. The carry pins matter most of all. Carry-in and carry-out are the composition seam, so wider adders are made by chaining packages along that seam — one carry hop per package, exactly as the figure already draws.' },
  { kind: 'para', text: 'Two honest questions stay open, and the rest of the seat lives on them. First, the price of the chain. Elegant structure is not free delay: the final verdict waits for the carry to walk every stage. The next section measures that walk with a stated model and shows how the look-ahead form flattens the walk into three levels — and what that flattening costs in width. Second, the surplus value of the primitive. An adder fed the right constant stops behaving like an adder. A later section turns one 4-bit package into a BCD-to-excess-3 converter, then re-reads 5.3’s decimal adder as a composition of adder packages. The archetype earns its title twice over: once for the iterative structure that beat the 512-row table, and once for the range of catalogue functions that turn out to be an adder wearing a different specification.' },
  { kind: 'list', items: [
    'Structure: the iterative method — one eight-row full-adder cell, cascaded along a carry wire. The flat classical table would need $2^9 = 512$ rows, and it states nothing the cascade does not.',
    'Census: the 4-bit ripple construction is faithful on 256/256 census rows over $(a, b, c_{in})$ — sums masked to four bits (modulo 16), carry-out exact. That is the induction along the chain, checked exhaustively.',
    'Package: the 74283 is the 4-bit full adder. Its carry-in and carry-out pins are the seam along which wider adders compose in the sections ahead.',
  ] },
]

// ==================== seat 55 — part-dld55-b.ts ====================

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
  { kind: 'para', text: 'The iterative method bought its miracle with a wire, and the wire charges rent. In the cascade of the previous section every stage is a small, honest circuit — but stage $i$ cannot settle until its incoming carry $C_i$ arrives. And $C_i$ is not an input of the package: it is the output of the stage before. Walk the chain as the machine does. It is a relay race: the baton reaches the last runner only after every hand before it has run. The carry-in $C_0$ arrives from outside. FA₀ eats it and produces $C_1$. Only then can FA₁ produce $C_2$. And so on, one hop at a time, until the outgoing carry $C_4$ — the overflow verdict of the whole word — is settled at last by FA₃, with the top sum bit waiting on $C_3$ the same way. The final verdict waits for the carry to walk the chain. And the walk is exactly as long as the word.' },
  { kind: 'para', text: 'Before pricing that walk, state the pricing scheme honestly, because this is where a textbook most often cheats. Our delay accounting is a **stated model**, not a datasheet number. It counts carry stages and logic levels — the construction’s own arithmetic. It claims no nanoseconds and no part-specific gate speeds. The model says: an $n$-bit ripple needs $n$ carry stages, because the verdict at $C_n$ waits one hop per stage. At $n = 4$ the staircase owns four risers. Which flavour of carry logic a given part number hides inside its plastic is a datasheet question, and we deliberately print none. What a stated model does honestly is compare constructions — same function, different shape, different depth. And the two shapes worth comparing are now on the table.' },
  { kind: 'para', text: 'The look-ahead idea begins with bookkeeping so small it looks like nothing: give the two terms of the full adder’s carry equation names. Chapter 4.2’s cell computes $C_{i+1} = a_ib_i + (a_i \\oplus b_i)C_i$ — and both terms want a name. Call $G_i = A_iB_i$ the **generate** bit: column $i$ makes a carry all by itself whenever both operand bits are high — like a column that prints its own carry without asking anyone. Call $P_i = A_i \\oplus B_i$ the **propagate** bit: whenever exactly one operand bit is high, an incoming carry survives the column and walks on — like a hallway that lets a visitor pass through. The recurrence reads $C_{i+1} = G_i + P_iC_i$, and the first expansion is already telling: $C_1 = G_0 + P_0C_0$ is a direct function of the operands and the outside carry — no stage waits on any other to compute it.' },
  { kind: 'terms', items: [
    { term: 'generate bit', def: 'The signal $G_i = A_iB_i$ of column $i$: high exactly when the column makes a carry on its own, regardless of what arrives. One term of the full adder’s carry equation, promoted to a named signal.' },
    { term: 'propagate bit', def: 'The signal $P_i = A_i \\oplus B_i$ of column $i$: high exactly when one operand bit is high, so an incoming carry survives the column and walks on. The other named term of the cell’s carry equation.' },
    { term: 'carry look-ahead', def: 'The construction that computes every carry as a flat function of the operand bits and $C_0$ — through generate/propagate signals, an AND plane and an OR plane — instead of letting each carry wait for the previous one to ripple in.' },
    { term: 'fan-in', def: 'The number of input lines one physical gate can accept. Finite fan-in caps a look-ahead block’s width, because the longest expansion term grows a literal per position.' },
  ] },
  { kind: 'derivation', title: 'Flattening the second carry: substitute, group, read off', statement: 'The ripple writes $C_2$ as a function of $C_1$ — and $C_1$ as a function of the operands and $C_0$. Substituting removes the middleman, and with it the stage wait.', steps: [
    { label: 'Start from the cell recurrence', formula: 'C_2 = G_1 + P_1C_1', explanation: 'Stage 1 makes a carry for either reason: it generated one ($G_1$), or it passed on the carry that arrived at its door ($P_1C_1$).' },
    { label: 'Substitute the C₁ expansion', formula: 'C_2 = G_1 + P_1(G_0 + P_0C_0)', explanation: '$C_1$ is itself only a function of stage 0’s operands and the outside carry. So the substitution is total: no earlier carry survives as a middleman.' },
    { label: 'Distribute and group', formula: 'C_2 = G_1 + P_1G_0 + P_1P_0C_0', explanation: 'Multiply $P_1$ through. Read the result as two gate levels: an AND plane forming the product terms, an OR plane summing them.' },
    { label: 'Read off the three routes', explanation: 'Three terms are three ways a carry can reach position 2. Born at stage 1 ($G_1$). Born at stage 0 and walked one stage ($P_1G_0$). Or carried in from outside and walked twice ($P_1P_0C_0$). Every term is a route, and every route is a term.' },
  ], result: 'Every carry is a flat, three-level function of the operands and $C_0$ alone: $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, with no stage waiting on any earlier carry.' },
  { kind: 'equation', latex: 'C_1 = G_0 + P_0\\,C_0', note: 'The first expansion: born at stage 0, or the incoming carry passed through once. One generate term, plus the carry-in term.' },
  { kind: 'equation', latex: 'C_2 = G_1 + P_1G_0 + P_1P_0\\,C_0', note: 'The witness expansion — the engine verified it faithful on all 32 two-bit rows over $(a_1a_0, b_1b_0, C_0)$. Every route accounted for.' },
  { kind: 'equation', latex: 'C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0\\,C_0', note: 'The pattern continues: each new position adds its own generate term up front, and one more propagate literal to every older route.' },
  { kind: 'equation', latex: 'C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0\\,C_0', note: 'Four generate-born terms plus the $C_0$ term. The longest term wears four propagate literals plus $C_0$ — the width that prices the construction below.' },
  { kind: 'formula', name: 'The look-ahead sum bit', latex: 'S_i = P_i \\oplus C_i', note: 'With every carry flat, each sum bit sits one XOR behind its carry. The propagate signal already computed $A_i \\oplus B_i$ for free.' },
  { kind: 'para', text: 'Now read all four expansions as one shape, because the shape is the whole claim. Level one: the generate/propagate layer, one gate deep in the operands. Level two: the **AND plane** — the gates forming every product term: $P_1G_0$, $P_2P_1G_0$, $P_3P_2P_1P_0C_0$ and all their siblings. Level three: the **OR plane**, summing each carry’s terms into one signal. Three floors, built once, serving every carry in the block. Three levels, flat, and — within one block — independent of $n$. $C_4$ is no deeper than $C_1$ in this model, which is precisely what the ripple could never say. The banked NPTEL combinational-logic course prices exactly this flatness in lecture L19 of cs-dld-nptel-comb: look-ahead carries settle in a fixed small number of gate levels no matter how wide the block, while the ripple’s depth grows with the word. Level-counting, not gate-counting, is the examined skill — the GATE examination’s digital-logic section asks it as a staple.' },
  { kind: 'example', title: 'Illustration 1. The three routes into position 2, each fired alone', steps: [
    'Take the first route, born at stage 1, and make it fire alone: $A = 10$, $B = 10$, $C_0 = 0$. Both operand bits high at position 1 give $G_1 = 1$, while $P_1 = 1 \\oplus 1 = 0$ strangles both longer terms: $C_2 = 1 + 0 + 0 = 1$.',
    'So, take the second route, born at 0 and walked once: $A = 11$, $B = 01$, $C_0 = 0$. Now position 1 propagates ($P_1 = 1$) but does not generate ($G_1 = 0$), while position 0 generates ($G_0 = 1$) and cannot propagate ($P_0 = 0$): $C_2 = 0 + 1 \\cdot 1 + 1 \\cdot 0 \\cdot 0 = 1$.',
    'Now the third route, carried in from outside and walked twice: $A = 10$, $B = 01$, $C_0 = 1$. Every generate is low and every propagate is high — $G_1 = G_0 = 0$, $P_1 = P_0 = 1$ — so only the long product can fire: $C_2 = 0 + 0 + 1 \\cdot 1 \\cdot 1 = 1$.',
    'Check the quiet row: $A = 00$, $B = 00$, $C_0 = 0$ leaves every generate and every propagate low, and $C_2 = 0$ — no route, no carry.',
    'Hence three different stories reach one verdict: $2 + 2$, $3 + 1$ and $2 + 1 + 1$ all total $4 = 100_2$, so a carry arrives at position 2 every time. The engine confirms the expansion on all 32 two-bit rows, and $C_3$ and $C_4$ continue the pattern exactly as the display equations state them — one new generate term, one new propagate literal, per position.',
  ], answer: 'Three routes, one verdict: $G_1$ fires alone on $10 + 10$; $P_1G_0$ fires alone on $11 + 01$; $P_1P_0C_0$ fires alone on $10 + 01 + 1$ — and all three sums equal 4, the carry into position 2.' },
  { kind: 'para', text: 'Is the flattened circuit still the adder? The engine answers exhaustively: the look-ahead construction is faithful on all 256 census rows over $(a, b, c_{in})$ — the same 256/256 sweep the ripple passed. The two constructions compute the same function, identical sums and carries on every row. That equivalence is the whole point and its limit at once. The 512-row flat table this seat refused to write could never have told them apart. A truth table prices function alone; delay is a property of the construction, visible only to a stated model of it. Same function, flatter delay — the entire trade, stated honestly.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the truth table is blind to delay', text: 'Two circuits that agree on all 256 rows are interchangeable to a truth table — and wildly different to a clock. The ripple and the look-ahead compute one function at two depths. No exhaustive census — 256 rows, 512 rows, any number of rows — can tell them apart, because a census interrogates outputs while delay lives in the wiring between them. This is why the catalogue lists one function per part number, yet the designer still counts levels. The part number tells you what a package computes. Only the construction tells you when. Function is priced in rows; time is priced in levels.' },
  { kind: 'figure', caption: 'The stated delay model at $n = 4$ — model arithmetic, not a datasheet: the ripple’s staircase (left) owns one riser per carry stage, with the verdict waiting all four; the look-ahead (right) settles every carry in three flat levels — generate/propagate, AND plane, OR plane — the same three for any width inside one block. Both constructions compute the same function on all 256 census rows.', svg: dld55DelayModelSvg() },
  { kind: 'para', text: 'The flatness is bought, and the currency is width. Wide things cost more — true of cloth, true of gates. Count the $C_4$ expansion honestly: four generate-born terms plus the $C_0$ term, the longest wearing four propagate literals beside $C_0$ — five input lines in the model’s count, where $C_1$’s longest term needed two. The AND plane grows a term per position and a literal per term; the OR plane widens in step. And physical gates have finite **fan-in** — a real gate accepts only so many inputs before the factory refuses to build it. Fan-in caps the block: past some width, the flat expansions demand gates wider than any that exist. So real machines do not escape arithmetic. They chain look-ahead blocks, each flat inside, the blocks themselves rippled along their carry seams — block-level propagation, the ripple’s price one level up. The look-ahead does not abolish the walk. It shortens the walk to the distance between blocks.' },
  { kind: 'table', caption: 'The stated model’s price list — what each construction pays, and where.', head: ['Construction', 'Stated model delay', 'What grows with the width'], rows: [
    ['ripple carry', '$n$ carry stages — 4 risers at $n = 4$', 'the walk: the verdict at $C_n$ waits one stage per position'],
    ['carry look-ahead, one block', '3 flat levels — G/P, AND plane, OR plane', 'the planes: $C_4$ owns 4 generate terms plus the $C_0$ term, longest 4 literals + $C_0$'],
  ] },
  { kind: 'para', text: 'Notice what the delay story did not change: the function. The shape changed. The sum did not. Every construction here — ripple, look-ahead, chained blocks — computes the adder whose 512-row table the seat’s opening refused to write. The iterative method holds throughout: one eight-row cell doing all the arithmetic. The archetype has now paid both debts — structure (one cell, cascaded) and delay (flatten the carry, pay in width, chain the blocks). What remains is the surplus-value question the opening promised. An adder fed the right constant stops behaving like an adder at all. That is the next section’s discovery, and it re-reads one of chapter 4’s hand-built circuits as a single package plus wiring.' },
  { kind: 'heading', text: 'The adder as a universal primitive' },
  { kind: 'para', text: 'Chapter 4.4 ends with a circuit this section is going to embarrass — gently, and on purpose. The task there was code conversion: BCD in, excess-3 out. Recall from 1.6 that excess-3 writes each decimal digit as its value plus three — the self-complementing code chapter 1 sketched. We built the converter the chapter-4 way: six-step procedure, maps, gates, and the don’t-cares of the six never-occurring input words spent as discounts. It was honest work, and it is about to become one package. One small box will swallow all those gates. The observation that dissolves the circuit is arithmetic, not logic. Excess-3 is not merely related to BCD — it **is** BCD plus three. And adding three is the one thing an adder does without being asked. Feed the constant $0011$ into the B inputs of a 4-bit adder package, put the BCD digit on the A inputs, and the sum outputs become, digit by digit, the excess-3 code.' },
  { kind: 'para', text: 'The engine pinned the whole conversion: all ten digits faithful, and the carry-out — the one signal that could betray us — low on every one of them. The reason it never fires is one honest step from the largest witness. The digit 9, $1001$, plus $0011$ gives $1100$ — twelve, still inside the four-bit word, no fifth bit to report. The witnesses print themselves: $0 \\to 0011$ (the code’s namesake offset — zero is written as three), $5\ (0101) + 0011 = 1000$ (five is written as eight), and $9\ (1001) \\to 1100$ (nine is written as twelve). Ten rows, one constant, zero carries. The converter is an adder with its B word hard-wired.' },
  { kind: 'example', title: 'Illustration 2. Digit 5 walked through the converter, column by column', steps: [
    'Take the witness digit $5 = 0101$ on the A inputs, the wired constant $0011$ on the B inputs, and the carry-in tied to $0$ — the package is asked exactly one question: $0101 + 0011$.',
    'So the units column adds $1 + 1 = 2 = 10_2$: sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
    'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
    'Check the fours column: $1 + 0 + 1 = 2 = 10_2$ a third time — $s_2 = 0$, $C_3 = 1$ — and the signature of adding three to five shows itself: three identical columns, each splitting into a zero sum bit and a walking carry.',
    'Hence the eights column settles it: $0 + 0 + 1 = 1$, so $s_3 = 1$ and $C_4 = 0$ — the sum word reads $1000$, the pinned witness $5 \\to 1000$, with the carry-out low as on all ten digits.',
  ], answer: '$0101 + 0011 = 1000$ with $C_4 = 0$: digit 5 converts to $1000$, the excess-3 code word — five written as eight.' },
  { kind: 'figure', caption: 'BCD → excess-3 as a wiring decision: one 74283-class adder package (violet), the B inputs hard-wired to the constant $0011$ (dashed violet), the witness digit $5 = 0101$ annotated on the A inputs, the sum $1000$ — the excess-3 code of 5 — on the outputs, carry-in tied to 0 and carry-out low as on all ten digits.', svg: dld55Excess3WiringSvg() },
  { kind: 'para', text: 'Price the re-read in 5.1’s two currencies and the chapter 4 circuit retires in the most instructive way. The hand-built converter cost several small-scale gate packages and — worse in the new currency — a scatter of external board wires, one per gate-to-gate connection the maps dictated. The re-read costs one MSI package, the B pins bent to fixed levels, and nothing else. The factory’s internal wiring does the rest, invisible and free. Even the don’t-cares change hands. The hand-built version needed 3.4’s discipline, spending the six never-occurring words as map discounts. The adder never asks, because it computes total arithmetic — fed an invalid $1010$ it answers $1101$ quite happily, behaviour the maps were free to leave open, now defined for free by a part that does not know BCD exists. The don’t-cares were the gate-buyer’s discount. The package buyer does not need one, because it is not buying gates.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue re-reads your old work', text: 'Every hand-built circuit of chapter 4 that happens to compute a catalogue function re-reads as one package plus wiring — and recognising your own functions inside the part numbers is a learned skill, not luck. The BCD→excess-3 converter is the first re-read: a chapter-4 gate network collapses into a constant on an adder’s B inputs. The skill runs both directions. Meeting a part number, you ask which of your hand-built functions it secretly is. Meeting your own circuit, you ask whether the industry already sells it. The next re-read is bigger — a chapter-5 composition, not a chapter-4 circuit, collapses into a single part number.' },
  { kind: 'heading', text: 'The decimal adder re-read: a composition becomes a part' },
  { kind: 'para', text: 'Section 5.3 built the decimal adder as a composition, before this seat ever said the word IC. Its shape: a top 4-bit binary adder doing honest binary arithmetic on the two digit cells, producing the raw sum $Z_8Z_4Z_2Z_1$ and carry $K$; a correction detector computing $C = K + Z_8Z_4 + Z_8Z_2$, firing exactly when the raw answer has left the decimal alphabet; and a bottom adder adding $0110$ when told to. Re-read through the catalogue, the composition is two purchases and some glue. The top and bottom blocks are each a 74283-class 4-bit adder package, and the detector is a handful of external gates. The two-digit decimal monster that 5.3 refused to tabulate as 512 rows stands on a board as two packages wired together. The engine pinned the composition faithful on 200/200 rows — one hundred digit pairs, each with the incoming carry both ways.' },
  { kind: 'para', text: 'And then the catalogue plays its best card: the composition already exists as one package. The 82S83 is a BCD adder — 5.3’s entire three-block construction, correction rule and all, cast in silicon. It carries its carries the modern way, with internal look-ahead: this section’s flat three-level trick lives inside the very part that sells the composition. So the lesson lands with full weight: catalogue parts compose into catalogue parts. The industry ran precisely this chapter’s move — build with proven parts, verify the composition on its own inputs — once, carefully, in a factory. Then it sold the result as a part number, with the composition hidden inside. Yesterday’s subsystem is today’s catalogue row. The catalogue is closed under composition, and it grows by eating its own compositions.' },
  { kind: 'para', text: 'The re-reads cascade from here, and the cascade is the seat’s real subject. A code converter is an adder wearing a constant. A decimal adder is two adders and a detector — which is itself one part. Wider binary adders are packages chained along the carry seam, as the wider builds ahead will show. And every machine still runs on 4.2’s eight-row cell. Nothing about the arithmetic moved — only the unit of purchase, from gates to packages to compositions of packages. That is the economics 5.1 promised to cash out, and it deserves a receipt. The next section prints the census: the chapter’s whole cast priced as orderable part numbers, one row apiece, each with the seat that built its core.' },
]

// ==================== seat 55 — part-dld55-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.5 — part C (arc sections 5-7 + quiz + exercises): the package census
// (the title moment — the chapter's cast priced part by part); wider builds
// (the sixteen-bit adder from four 74283s, the block-level ripple); the unit's
// doorstep (5.R, ch.6, the COA book); quiz key V-DLD55 = [3, 2, 1, 4, 0].
// CS RUN 26 staged sub-deliverable (v9.1 single-part authoring; task 4-5c).
// Builder registry: this file DEFINES dld55BcdCompositionSvg() and
// dld55SixteenBitChainSvg(); it may CALL dld55AdderCascadeSvg(),
// dld55DelayModelSvg() and dld55Excess3WiringSvg() (defined in parts a/b,
// same module after assembly). No HTML entities in RichText; entities only
// ever inside SVG strings.
// ---------------------------------------------------------------------------

export function dld55BcdCompositionSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrowDown = (x: number, y: number): string =>
    `<polygon points="${x},${y} ${x - 4.5},${y - 9} ${x + 4.5},${y - 9}" fill="${accent}"></polygon>`
  let s = ''
  s += `<svg viewBox="0 0 640 462" role="img" aria-label="The three-block BCD adder re-read as an IC composition: a top 74283-class adder package computes 0111 plus 0101 giving raw sum 1100 with carry K = 0; the correction gates compute C = K + Z8Z4 + Z8Z2 and fire on Z8Z4 alone; a bottom 74283-class package adds 0110 giving 1 0010, so the kept digit is 0010 with decimal carry 1 — the 7 + 5 witness.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The 3-block BCD adder as an IC composition — trace 7 + 5</text>`
  // the top adder package (first 74283 boundary)
  s += `<rect x="170" y="46" width="300" height="92" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="320" y="68" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>top adder — 74283-class package</text>`
  s += `<text x="320" y="94" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0111 + 0101 = 1100₂</text>`
  s += `<text x="320" y="116" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>raw sum Z₈Z₄Z₂Z₁ = 1100 · K = 0</text>`
  // the digit inputs from the left
  s += `<text x="100" y="88" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>A = 0111 (7)</text>`
  s += `<line x1="104" y1="84" x2="170" y2="84" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="100" y="112" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>B = 0101 (5)</text>`
  s += `<line x1="104" y1="108" x2="170" y2="108" stroke="${ink}" stroke-width="1.4"></line>`
  // wire 1: the raw sum routed down to the bottom adder's A inputs
  s += `<line x1="195" y1="138" x2="195" y2="291" stroke="${ink}" stroke-width="1.4"></line>`
  s += arrowDown(195, 300)
  s += `<text x="188" y="225" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>Z = 1100 → A inputs</text>`
  // wire 2: the raw verdict down into the correction gates
  s += `<line x1="350" y1="138" x2="350" y2="171" stroke="${ink}" stroke-width="1.4"></line>`
  s += arrowDown(350, 180)
  s += `<text x="362" y="160" font-size="11.5" fill="${ink}" ${halo}>Z, K</text>`
  // the correction gates
  s += `<rect x="240" y="180" width="220" height="72" rx="8" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="350" y="202" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correction gates</text>`
  s += `<text x="350" y="222" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>C = K + Z₈Z₄ + Z₈Z₂</text>`
  s += `<text x="350" y="244" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>here Z₈Z₄ = 1·1 fires → C = 1</text>`
  // the decimal carry leaves the detector to the right (kept copy)
  s += `<line x1="460" y1="216" x2="516" y2="216" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="524,216 515,211.5 515,220.5" fill="${accent}"></polygon>`
  s += `<text x="530" y="220" font-size="11.5" fill="${accent}" ${halo}>carry C = 1</text>`
  s += `<text x="530" y="238" font-size="11" fill="${muted}" ${halo}>next digit up</text>`
  // wire 3: C commands the bottom adder's B inputs
  s += `<line x1="350" y1="252" x2="350" y2="291" stroke="${accent}" stroke-width="1.6"></line>`
  s += arrowDown(350, 300)
  s += `<text x="362" y="280" font-size="11.5" fill="${accent}" ${halo}>C = 1 → add 0110</text>`
  // the bottom adder package (second 74283 boundary)
  s += `<rect x="170" y="300" width="300" height="92" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="320" y="322" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>bottom adder — 74283-class package</text>`
  s += `<text x="320" y="348" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1100 + 0110 = 1 0010₂</text>`
  s += `<text x="320" y="370" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>digit 0010 (2) — the decimal carry is C = 1</text>`
  // the corrected digit leaves to the right
  s += `<line x1="470" y1="332" x2="495" y2="332" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="504,332 495,327.5 495,336.5" fill="${ink}"></polygon>`
  s += `<text x="510" y="336" font-size="11.5" fill="${ink}" ${halo}>digit 0010 (2)</text>`
  // the bottom adder's own carry-out: the same fact as C, deliberately ignored
  s += `<line x1="470" y1="372" x2="496" y2="372" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<text x="504" y="368" font-size="11" fill="${muted}" ${halo}>own carry-out</text>`
  s += `<text x="504" y="384" font-size="11" fill="${muted}" ${halo}>= C, ignored</text>`
  s += `<text x="320" y="424" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the 7 + 5 witness: raw 1100 → Z₈Z₄ fires → +0110</text>`
  s += `<text x="320" y="444" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>digit 0010, decimal carry 1 — pinned 200/200</text>`
  s += `</svg>`
  return s
}

export function dld55SixteenBitChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrowRight = (x: number, y: number): string =>
    `<polygon points="${x},${y} ${x - 9},${y - 4.5} ${x - 9},${y + 4.5}" fill="${accent}"></polygon>`
  const boxX = [52, 198, 344, 490]
  const groups = ['bits 0–3', 'bits 4–7', 'bits 8–11', 'bits 12–15']
  const aL = ['A₀–A₃', 'A₄–A₇', 'A₈–A₁₁', 'A₁₂–A₁₅']
  const bL = ['B₀–B₃', 'B₄–B₇', 'B₈–B₁₁', 'B₁₂–B₁₅']
  const sL = ['S₀–S₃', 'S₄–S₇', 'S₈–S₁₁', 'S₁₂–S₁₅']
  let s = ''
  s += `<svg viewBox="0 0 652 300" role="img" aria-label="A 16-bit adder built from four 74283 packages chained carry-out to carry-in: the first package handles bits 0 to 3, the second bits 4 to 7, the third bits 8 to 11, the fourth bits 12 to 15; operand nibbles A and B enter each package from above, sum nibbles S leave below; the carry enters as C0 and is handed off at package grain — C4, C8, C12 — before the verdict C16 leaves the last package: the block-level ripple.">`
  s += `<text x="326" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The 16-bit adder: four 74283 packages, one carry chain</text>`
  s += `<text x="326" y="44" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the carry crosses four packages — four hand-offs: the block-level ripple</text>`
  for (let i = 0; i < 4; i++) {
    const x = boxX[i]
    const cx = x + 55
    // the package box
    s += `<rect x="${x}" y="104" width="110" height="92" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
    s += `<text x="${cx}" y="126" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>74283</text>`
    s += `<text x="${cx}" y="146" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>${groups[i]}</text>`
    // operand nibble stubs from above
    s += `<line x1="${cx - 28}" y1="82" x2="${cx - 28}" y2="104" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<line x1="${cx + 28}" y1="82" x2="${cx + 28}" y2="104" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${cx - 28}" y="78" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>${aL[i]}</text>`
    s += `<text x="${cx + 28}" y="78" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>${bL[i]}</text>`
    // the sum nibble out of the bottom
    s += `<line x1="${cx}" y1="196" x2="${cx}" y2="220" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${cx}" y="238" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>${sL[i]}</text>`
  }
  // the carry line at package mid-height: entry, three seam hops, the verdict exit
  const seamX = [198, 344, 490]
  const seamC = ['C₄', 'C₈', 'C₁₂']
  const seamH = ['hop 1', 'hop 2', 'hop 3']
  const gapFrom = [162, 308, 454]
  for (let i = 0; i < 3; i++) {
    s += `<line x1="${gapFrom[i]}" y1="150" x2="${seamX[i] - 9}" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
    s += arrowRight(seamX[i], 150)
    s += `<text x="${(gapFrom[i] + seamX[i]) / 2}" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>${seamC[i]}</text>`
    s += `<text x="${(gapFrom[i] + seamX[i]) / 2}" y="166" text-anchor="middle" font-size="9.5" fill="${accent}" ${halo}>${seamH[i]}</text>`
  }
  s += `<line x1="18" y1="150" x2="43" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
  s += arrowRight(52, 150)
  s += `<text x="30" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>C₀</text>`
  s += `<line x1="600" y1="150" x2="621" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
  s += arrowRight(630, 150)
  s += `<text x="619" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>C₁₆</text>`
  s += `<text x="619" y="166" text-anchor="middle" font-size="9.5" fill="${accent}" ${halo}>hop 4</text>`
  s += `<text x="326" y="262" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>the verdict C₁₆ waits for four hand-offs — C₄, C₈, C₁₂, C₁₆ — one per package</text>`
  s += `<text x="326" y="284" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>each package flat inside (3 levels); the seams ripple — same price, higher scale</text>`
  s += `</svg>`
  return s
}

export const blocks55c: Block[] = [
  { kind: 'heading', text: 'The package census: the chapter’s cast, priced' },
  { kind: 'para', text: 'A chapter that opens by changing the currency of cost owes its reader a price list on the way out. Here is the receipt, in full. The table below prints the unit’s whole cast as orderable part numbers — one row per function, seven rows, nothing held back. The seat’s title was a promise: combinational functions available as ICs. This table is the promise kept. Every function the unit built by hand, argument by argument, is for sale as a standardized package with a part number and a datasheet. Read it slowly. This is the seat’s title moment, and it is what the whole chapter was for.' },
  { kind: 'para', text: 'Read the census honestly, which means three readings at once. First, book facts only. These seven rows are the only part numbers this book prints, and the discipline is absolute — an invented part number would be a fabricated datasheet, and no row here speculates about speed, price or pinout. Second, each part number is a chapter section wearing a number. The 74138 row is 5.1’s decoder law. The 7485 row is 5.3’s comparator identity. The 82S100 row is 5.4’s program table with its 4 shared product terms. You have already built every core in this table by hand — which is exactly why you may now buy the parts with a clear conscience: a designer who could not have built the cell could not be said to have chosen the package. Third, the census is closed. What is listed is what the book’s world contains, and the matching skill — part number to function to home seat — is the one the examination will ask for.' },
  { kind: 'table', caption: 'The package census — the unit’s cast as orderable part numbers, book facts only. Each core was built by hand earlier in the book; that is what makes the purchase honest.', head: ['Part', 'What the package does', 'Core built in'], rows: [
    ['74283', 'The 4-bit full adder: two 4-bit words plus a carry-in in, the sum word and the carry-out exposed at the pins for chaining.', '4.2’s full-adder cell; priced throughout this seat (5.5)'],
    ['74138', 'The 3-to-8 decoder, NAND-built with complemented outputs: the addressed minterm line reads low while all others read high.', '5.1 — decoders and encoders'],
    ['74148', 'The 8-to-3 priority encoder: the highest set input wins the code, and a validity flag reports whether any input was set.', '5.1 — decoders and encoders'],
    ['74157-class', 'The quadruple 2-to-1 multiplexer: four two-line-to-one-line data selectors sharing one select input.', '5.2 — multiplexers'],
    ['7485', 'The 4-bit magnitude comparator with cascade inputs: exactly one of greater, equal, less — and the pins to widen the verdict.', '5.3 — comparators'],
    ['82S83', 'The BCD adder: 5.3’s three-block decimal composition with internal look-ahead, cast as one package.', '5.3 — decimal adders'],
    ['82S100', 'The PLA: 16 inputs × 48 product terms × 8 outputs of programmable AND–OR plane.', '5.4 — ROM and PLA'],
  ] },
  { kind: 'para', text: 'The census is a working tool, not a trophy list — a toolbox, not a medal shelf. The designer’s first move on meeting a function is to scan the table. If the function is a row, buy the row. If it is wider than a row, compose rows along their exposed seams — carry pins, cascade inputs, enables — exactly as the sixteen-bit build ahead composes four adders. Only when the function is neither a row nor a composition of rows does gate-level design return. And even then 5.4’s rows stand ready to absorb it. The last column of the table is the map back into the book: part number → function → the seat that built it. That triple is the exam’s favourite question about this chapter. It is also the working engineer’s reflex — a catalogue is read by function first, number second.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — a census is closed, a catalogue is not', text: 'Real catalogues run to thousands of rows; this census has seven, and that is the honesty. Every claim in this book is either engine-verified or a stated model, and a real catalogue’s bulk is neither ours to verify nor ours to copy — so the book prints exactly what it earned. What transfers to the real catalogue is not the list but the reading: function to part number, part number to function, the seams between rows, and the habit of asking which hand-built circuit each stranger secretly is. Learn to read seven rows honestly, and you will read seven thousand the same way.' },
  { kind: 'heading', text: 'Wider builds: the sixteen-bit adder' },
  { kind: 'para', text: 'The last composition question of the unit is width. Small boxes make big machines, the way small bricks make big towers. The 74283 adds four bits. Machines add sixteen, thirty-two, sixty-four — and no census row is infinitely wide. The seam is already drawn: carry-out to carry-in, the pins the archetype exposed for exactly this job. Split the word into nibble groups — bits 0–3, 4–7, 8–11, 12–15 — give each group its own package, and chain the packages along the carry seam. The operand groups A and B, fifteen down to zero, enter their packages from the board. The sum nibbles leave them. And one wire joins the whole story into a single machine: the carry chain, now walking at package grain.' },
  { kind: 'para', text: 'Walk one carry across the seams the way the machine does, and take the worst case the model can pose: $A = 1111\\,1111\\,1111\\,1111$ against $B = 0000\\,0000\\,0000\\,0001$. Every propagate bit in the word is high, and bit 0 generates ($1 + 1$), so a carry is born at the very bottom with sixteen turnstiles to pass. Inside the first package the news travels flat — generate/propagate, AND plane, OR plane, three levels — and the carry-out $C_4$ is ready: hand-off one. The second package’s propagates are all high, so it relays the carry up as $C_8$ — hand-off two. The third produces $C_{12}$ — hand-off three. The fourth produces $C_{16}$, the overflow verdict — hand-off four. The sum word reads all zeros with the verdict high, because adding one to all-ones overflows the word. Every one of the sixteen sum bits had to wait for the walking carry before it could settle on 0.' },
  { kind: 'para', text: 'Now price the walk, and price it per block, because the stated model of part B applies to each package unchanged. The internal carries are flat — three levels, independent of the block’s width. Across the seams, nothing is flat. Each package’s carry-out waits on the package before it, so the verdict at $C_{16}$ waits for all four hand-offs. This is the block-level ripple: the ripple’s price at a higher scale, the same law at coarser grain, with sixteen bit-stages collapsed to four block hops — exactly the trade part B’s close promised when it said real machines chain look-ahead blocks rather than escape arithmetic. And the standing honesty still stands: whether any specific part number’s plastic actually hides look-ahead is a datasheet question this book has already declined to answer. The model prices the construction, never the silicon.' },
  { kind: 'figure', caption: 'The 16-bit adder as a composition: four 74283 packages, one per nibble group (bits 0–3, 4–7, 8–11, 12–15), chained carry-out to carry-in. Operand nibbles of A and B enter their packages from above, sum nibbles S leave below; the carry enters as C₀ and is handed off at package grain — C₄, C₈, C₁₂ — before the verdict C₁₆ leaves the last package: four hand-offs, the block-level ripple. Each package is flat inside under the stated model; the seams ripple between.', svg: dld55SixteenBitChainSvg() },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the block-level ripple law', text: 'Chain $k$ flat blocks of width $w$ and the word is $n = kw$ bits wide. Under the stated model the final verdict waits $k$ block-grain hand-offs — each block flat at three levels inside, the seams rippling between blocks. In five-year-old words: a message handed across $k$ rooms costs one wait per room, no matter how big each room is inside. The instance of the figure: $n = 16$, $w = 4$, $k = 4$ — the hand-offs $C_4$, $C_8$, $C_{12}$, $C_{16}$. The look-ahead never abolished the walk; it shortened the walk to the distance between blocks.' },
  { kind: 'para', text: 'Here, then, is the honest closing trade, in our words: gate count, package count, delay — a three-way exchange every real design makes, and no design wins all three at once. You cannot have everything; every shopper knows that. Price the same sixteen-bit addition three ways. Hand-ripple sixteen of 4.2’s cells: the cheapest logic and the longest wait — sixteen carry stages. Build one flat sixteen-bit look-ahead: still three levels, but the $C_{16}$ expansion’s longest term wears sixteen propagate literals beside $C_0$, and the AND plane owns a term per position — fan-in forbids the shape long before sixteen, so it is not even a purchasable build. Chain four packages: four block hops with flat internals, at the cost of four packages and the external carry wires between them. Cheapest gates, fewest levels, fewest packages — pick at most two. The third is the price you pay.' },
  { kind: 'para', text: 'Notice what did not happen on the way to that trade: chapter 4’s design discipline did not die — it moved up a level of abstraction. The six-step procedure, the map readings, the don’t-care spending: all of it still runs, once per part, inside the factory, where engineers ran it carefully so that millions of boards never have to run it again. What remains at board level is a smaller discipline of the same shape. Know each row’s law cold. Respect its delay model. Compose along the exposed seams. And verify the composition on its own inputs — the engine’s 256/256 and 200/200 sweeps were exactly that verification habit, applied to compositions. The craft was never abolished. It was purchased, packaged, and moved inside the boundary.' },
  { kind: 'heading', text: 'The unit’s doorstep' },
  { kind: 'para', text: 'The unit stands complete. Look back down the path for a moment. Five seats built the cast function by function — decoders, encoders and priority in 5.1; the multiplexer and its residual method in 5.2; the comparator and the decimal adder in 5.3; memory as logic in 5.4 — and this seat priced the cast part by part. The next lesson, 5.R, is the review: the whole cast assembled one last time, every law and every census row in one place, before the book changes subject entirely. If this seat was the receipt, 5.R is the inventory.' },
  { kind: 'para', text: 'Two doors open from this doorstep. The first is forward in this book: chapter 6, sequential logic — circuits that remember. Everything in chapter 5 was combinational: outputs as functions of inputs alone, history-free, with delay as the only notion of time. State changes that. A latch holds. A register stores. A counter walks. And the combinational blocks priced here become the datapaths that remembered state will steer — the adder inside the incrementer, the comparator inside the branch decision. The second door is sideways, into the Computer Organization and Architecture book: register-level design, where the ALU you will meet is exactly this chapter’s census assembled on one operand bus — the adder, the comparator and the look-ahead fabric sharing operands and reporting flags. That book’s unit of design is the register; its parts are the rows you just learned to read.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — count levels, count packages', text: 'The examination’s digital-logic paper asks this chapter two kinds of counting. Level counting: how many gate levels does a look-ahead carry need? Three flat — generate/propagate, AND plane, OR plane — independent of width within the block. How deep is the ripple’s verdict? $n$ stages, one per bit. Package counting: how many 74283s make a 16-bit adder? Four — divide the word by the part’s width. How many carry hops across the chain? Four — one per package. And the matching question: which part number is which function. State the model when you state the count — “under the stated model” is the phrase that keeps every answer honest.' },
  { kind: 'para', text: 'And so, warmly: you began this book building a full adder from gates, one eight-row truth table at a time. You end the unit able to buy that same cell as a line item. You can flatten its carries in three levels. You can convert codes by wiring a constant. You can chain packages into any width a machine asks for. And you can read a catalogue row and see, behind the part number, a chapter section you have already lived through. That double vision — build it, then buy it — is what the whole chapter wanted to hand you. The cast is priced, the seams are known, the census is yours. Next stop: circuits that remember.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The classical truth table for a 4-bit parallel adder would run to $2^9 = 512$ rows. What does the iterative method put in the table’s place?', options: [
      'A 256-row table of census rows, written out by hand',
      'A ROM holding the whole function as stored words',
      'Sixteen four-variable maps, one per output bit',
      'One eight-row full-adder cell, cascaded four deep along a single carry wire',
      'A decoder-plus-OR network, as in 5.1’s full-adder flagship',
    ], answer: 3, explain: 'Correct is option 3 — the seat’s whole first move. The flat 512-row object factors into chapter 4.2’s eight-row full-adder cell, iterated four times along the one wire that carries information between columns: the carry. Option 0 mistakes the engine’s verification census for a design artifact. 256/256 is the machine’s proof that the cascade is faithful — not a table any human writes. Option 1 is buying the table, not replacing it. 5.4’s ROM could store the function, but that purchases memory where structure was free. Option 2 reaches for chapter 3’s maps, but nine input variables drown the map method. The exponential is the disease, and maps are its victim, not its cure. Option 4 names 5.1’s flagship, which builds one cell — the very cell the cascade consumes. So it constructs a piece of the answer, not the table’s replacement.' },
    { q: 'Under the seat’s stated delay model, how do the ripple and the carry look-ahead compare on an $n$-bit word?', options: [
      'Both pay $n$ carry stages — same function, same depth, different names',
      'The ripple pays $n$ stages; the look-ahead pays $2n$ levels',
      'The ripple pays $n$ carry stages; the look-ahead settles every carry in three flat levels — generate/propagate, AND plane, OR plane — independent of $n$ within one block',
      'The ripple pays $n$ stages; the look-ahead pays $n/3$ levels',
      'The ripple pays three stages; the look-ahead pays $n$',
    ], answer: 2, explain: 'Correct is option 2. The model counts the ripple’s verdict at $C_n$ as $n$ carry stages — one hop per position, four risers at $n = 4$ — while the look-ahead computes every carry through the generate/propagate layer, the AND plane and the OR plane: three flat levels, and $C_4$ is no deeper than $C_1$ within one block. Option 0 is the truth-table error part B named. The two constructions agree on all 256 census rows as functions yet differ wildly in depth — a census is blind to delay. Option 1 invents a $2n$ count no derivation produces. Option 3 misreads the three levels as one level per few bits — the flatness is total within the block; nothing is being divided. Option 4 inverts the model outright. The honest footnote: the flatness is bought with width — $C_4$’s longest term wears four propagate literals beside $C_0$ — so fan-in caps the block, and real machines chain blocks.' },
    { q: 'One 4-bit adder package is to be wired as a BCD→excess-3 converter. Which wiring is the conversion?', options: [
      'The constant 0110 on the B inputs — the decimal-adder correction word',
      'The constant 0011 on the B inputs, the BCD digit on the A inputs, and the carry-in tied to 0',
      'The constant 1100 on the B inputs — the largest code word as the offset',
      'Nothing on the B inputs; the conversion is a re-routing of the sum outputs',
      'The constant 0011 on the B inputs, with the carry-in left free to arrive from a neighbour',
    ], answer: 1, explain: 'Correct is option 1. Excess-3 is BCD plus three — the code’s namesake offset — so the constant 0011 is hard-wired to the B inputs, the digit rides the A inputs, and the carry-in is tied to 0 so nothing adds a fourth one. The engine pinned all ten digits faithful with the carry-out low on every one. The largest witness, $9 = 1001$, gives $1100$ — twelve, still four bits, so no fifth bit exists to report. Option 0 wires 5.3’s correction word instead: add-six belongs to the decimal adder, and it would send digit 5 to $1011$, which is no digit’s excess-3 code. Option 2 confuses a code word with the offset: 1100 is nine’s excess-3 code, and wiring it would turn digit 0 into twelve. Option 3 unties the constant entirely — an adder plus nothing computes the digit unchanged. Option 4 has the right constant but floats the carry-in: a stray 1 there shifts every code word, and the conversion is exactly plus three.' },
    { q: 'In the package census, which part number is the 8-to-3 priority encoder?', options: [
      '74138',
      '74157-class',
      '7485',
      '82S83',
      '74148',
    ], answer: 4, explain: 'Correct is option 4. The 74148 is the census’s 8-to-3 priority encoder — 5.1’s core, where the highest set input wins the code and the validity flag reports whether anything was set, taming the simple encoder’s many-hot lie. Option 0, the 74138, is the mirror-direction part: the 3-to-8 decoder, NAND-built with complemented outputs. The decoder expands an address to a one-cold rail where the encoder compresses many rails into a code. Option 1, the 74157-class, is 5.2’s quadruple 2-to-1 multiplexer. Option 2, the 7485, is the 4-bit magnitude comparator with cascade inputs — 5.3’s exactly-one-of-greater/equal/less as a package. Option 3, the 82S83, is the one-package BCD adder with internal look-ahead — 5.3’s three blocks cast in silicon. The census holds one row per function; part-number-to-function matching is this chapter’s exam staple.' },
    { q: 'A 16-bit adder is built from 74283 packages. Under the stated model, what does the carry chain look like?', options: [
      'Four packages, four carry hand-offs at package grain — $C_4$, $C_8$, $C_{12}$, $C_{16}$ — the block-level ripple',
      'Four packages, with every carry settling in three flat levels end to end — no hops at all',
      'Sixteen packages — one per bit position',
      'One package — the 74283 is internally 16 bits wide',
      'Two packages — eight bits each',
    ], answer: 0, explain: 'Correct is option 0. Sixteen bits at four bits per package is four packages — bits 0–3, 4–7, 8–11, 12–15 — chained carry-out to carry-in, and the entering carry’s walk to the top verdict costs four hand-offs at package grain: $C_4$ from the first package, $C_8$ from the second, $C_{12}$ from the third, $C_{16}$ the verdict from the fourth. Option 1 overclaims the flatness — the three levels hold inside a block, never across the seams; part B’s close said it exactly: real machines chain look-ahead blocks, they do not escape arithmetic. Option 2 miscounts the grain: a 74283 is four bits wide, so sixteen packages would be a 64-bit machine. Option 3 contradicts the census — the 74283 is the 4-bit full adder, not a 16-bit one. Option 4 fails the division: $16 / 4 = 4$, not 2.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Pick a row of the $C_2$ witness census where the generate term fires alone, and read all three routes of $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ on it.', solution: [
        'Take the route-firing row of part B’s Illustration 1: $A = 10$, $B = 10$, $C_0 = 0$ — position 1 holds two high operand bits, so $G_1 = A_1B_1 = 1$, and position 0 holds two low bits, so $G_0 = 0$.',
        'So, compute the propagates: $P_1 = 1 \\oplus 1 = 0$ and $P_0 = 0 \\oplus 0 = 0$. Both walking routes are strangled at birth — a column of two equal bits never passes a carry on.',
        'Now evaluate the expansion term by term: $C_2 = 1 + 0 \\cdot 0 + 0 \\cdot 0 \\cdot 0 = 1$ — the generate term decides alone, exactly as the route reading predicts.',
        'Check the arithmetic it verdicts: $2 + 2 = 4 = 100_2$, so a carry must arrive at position 2 — and the engine pinned this expansion faithful on all 32 two-bit witness rows, this row among them.',
        'Hence the reading: each term is a route — born at 1, born at 0 and walked once, or carried in and walked twice — and when the birth happens at position 1, no walking is needed at all.',
      ], answer: '$C_2 = 1$ on $A = 10$, $B = 10$, $C_0 = 0$: $G_1$ fires alone' },
      { q: 'Walk digit 9 through the one-package BCD→excess-3 converter column by column, and confirm the carry-out stays low.', solution: [
        'Take the wiring: digit $9 = 1001$ on the A inputs, the hard-wired constant $0011$ on the B inputs, and the carry-in tied to 0 — the package is asked exactly $1001 + 0011$.',
        'So, the units column: $1 + 1 + 0 = 2 = 10_2$ — sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
        'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
        'Check the fours column: $0 + 0 + 1 = 1$ — $s_2 = 1$, $C_3 = 0$ — the carry dies here, so the eights column inherits nothing: $1 + 0 + 0 = 1$, giving $s_3 = 1$ and $C_4 = 0$.',
        'Hence the sum word reads $1100$ — the pinned witness $9 \\to 1100$ — and the carry-out is 0: twelve still fits in four bits, so no fifth bit exists to report. The engine pinned all ten digits faithful with the carry low on every one. Nine is the largest, and it just fits.',
      ], answer: '$1001 + 0011 = 1100$ with $C_4 = 0$: digit 9 converts to 1100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-read 5.3’s three-block BCD adder as an IC composition — two 74283-class packages and the correction gates — and trace it on $7 + 5$.', figures: [{ caption: 'The $7+5$ trace on the three-block composition: the top 74283-class package produces raw $1100$ with $K = 0$; the correction gates fire on $Z_8Z_4$ alone; the bottom package adds $0110$ and yields digit $0010$ with decimal carry 1.', svg: dld55BcdCompositionSvg() }], solution: [
        'Take the composition as purchases: the top block is a 74283-class 4-bit adder doing honest binary arithmetic on the digit cells — here $0111 + 0101 = 1100$, raw sum $Z_8Z_4Z_2Z_1 = 1100$ with top carry $K = 0$.',
        'So, the correction gates read the raw verdict: $C = K + Z_8Z_4 + Z_8Z_2 = 0 + 1 \\cdot 1 + 1 \\cdot 0 = 1$ — the detector fires on $Z_8Z_4$ alone, the pattern $1100$ having left the decimal alphabet.',
        'Now the bottom package adds the correction word: $1100 + 0110 = 1\\;0010$ — its escaped carry-out is the same fact as $C$ (one fact read twice, one copy ignored), and the kept digit is $0010$.',
        'Check the arithmetic: $7 + 5 = 12$, which is digit 2 with decimal carry 1 — $s \\ge 10$ and $s \\bmod 10 = 2$, exactly what the blocks produced.',
        'Hence the verdict: digit $0010$, decimal carry 1 — and the engine pinned this composition faithful on all 200/200 valid rows. The re-read’s punchline lands: the whole composition is also census row 82S83, the same rule with internal look-ahead cast in one package.',
      ], answer: 'digit 0010, decimal carry 1 — the 200/200-pinned composition' },
      { q: 'Count the carry hand-offs in the 16-bit adder built from four 74283 packages, and state the block-level ripple the stated model prices.', figures: [{ caption: 'The 16-bit chain read for the hop count: the carry enters as $C_0$ and is handed off at package grain — $C_4$, $C_8$, $C_{12}$ — before the verdict $C_{16}$ leaves the last package: four hand-offs, one per package.', svg: dld55SixteenBitChainSvg() }], solution: [
        'Take the grain first: sixteen bits at four bits per package is four packages — bits 0–3, 4–7, 8–11, 12–15 — chained carry-out to carry-in along the exposed seam.',
        'So, walk the worst case: a carry born at bit 0 with every propagate bit high must be handed up through every package — the first computes its internals flat and produces $C_4$ (hand-off 1).',
        'Now the middle packages only relay it: the second produces $C_8$ (hand-off 2), the third $C_{12}$ (hand-off 3), and the fourth produces $C_{16}$, the overflow verdict (hand-off 4).',
        'Check the count: four hand-offs at package grain — $C_4$, $C_8$, $C_{12}$, $C_{16}$ — one per package, and $16 / 4 = 4$ agrees.',
        'Hence the block-level ripple: under the stated model each package is flat inside (three levels) while the seams ripple. The ripple did not die — it changed grain from bits to blocks, the same price at a higher scale.',
      ], answer: 'four hand-offs — C₄, C₈, C₁₂, C₁₆ — the block-level ripple' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the SAME 16-bit addition three ways under the stated model — one 16-bit ripple, one flat 16-bit look-ahead, four chained look-ahead packages — and label the pricing honestly.', solution: [
        'Take build one: a hand-rippled chain of sixteen of 4.2’s cells. The stated model prices the verdict at $C_{16}$: sixteen carry stages, one per bit — the cheapest logic, the longest wait.',
        'So, build two: one flat sixteen-bit look-ahead would settle every carry in the same three levels — but its $C_{16}$ expansion’s longest term wears sixteen propagate literals beside $C_0$, and the AND plane owns a generate term per position; finite fan-in forbids gates that wide, so this build is not a purchasable shape at all.',
        'Now build three: four look-ahead packages chained along the seam — flat three levels inside each block, and four block-grain hand-offs ($C_4$, $C_8$, $C_{12}$, $C_{16}$) between them: 4 block hops plus flat internals.',
        'Check the exchange: sixteen bit-grain stages versus four block-grain hops — the walk shrank fourfold — bought with four packages and the external carry wires between them, where the ripple needed sixteen cells and the flat build needed impossible gates.',
        'Hence the honest label: all three prices are stated-model arithmetic — stage counts and level counts, no nanoseconds, no datasheet claims; which carry flavour any real part number hides in its plastic is a question this book deliberately leaves to the datasheet.',
      ], answer: '16 stages vs a not-purchasable flat build vs 4 block hops — stated model only' },
      { q: 'State the cost law the census teaches: when does buying the 82S83 beat building 5.3’s three blocks, and when does an 82S100 PLA beat every gate-wiring of a function?', solution: [
        'Take the two currencies of part a: outside the package boundary the designer pays in packages bought plus external wires drawn; inside, the factory spends gates freely to save you both.',
        'So, price the decimal adder both ways. Built: a 74283-class package for the top adder, another for the bottom, external correction gates, and the board wires stitching the three blocks — the 200/200-pinned composition assembled by hand. Bought: one 82S83 — the same rule, internal look-ahead, zero composition wires. Buying wins as soon as the composition crosses a package boundary at all — and this composition always crosses. One package beats two-plus-glue in both outside currencies at once.',
        'Now the PLA: the 82S100 offers 16 inputs × 48 product terms × 8 outputs — not one function but a programmable AND–OR plane. For a function that is not a census row, the gate-wiring alternative is a scatter of small-scale packages plus the external wires between them; one PLA package replaces the scatter outright, provided the Σ-lists fit the pinned 16 × 48 × 8 budget — as 5.4’s $(G_1, G_0)$ pair did, needing only 4 shared product terms and leaving forty-four of the forty-eight spare.',
        'Check the boundaries honestly. If the function is a census row, the dedicated part usually wins — a row is a factory’s optimized verdict, not a programmable compromise. If the function exceeds 48 product terms, 16 inputs or 8 outputs, the PLA cannot hold it either, and gate-level design returns.',
        'Hence the cost law: buy the row when the function is a row; program the PLA when it is not a row but fits the plane; build with gates only at the margins where neither purchase covers you — and know which currency you are spending: gates inside the boundary, packages and wires outside it.',
      ], answer: 'buy the row; else program the PLA within 16 × 48 × 8; else build' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson55: Lesson = {
  id: 'dld-combinational-ics',
  number: '5.5',
  title: 'Combinational Functions Available as ICs',
  concepts: ['the iterative method and the escape from the 512-row classical table', 'the 74283 as the MSI archetype', 'the stated delay model: the ripple’s n stages vs the look-ahead’s three flat levels', 'generate and propagate signals and the four carry expansions', 'the adder as a universal primitive: BCD-to-excess-3 by a wired constant', 'the three-block BCD adder as an IC composition and the 82S83', 'the package census: seven parts, book facts only', 'the 16-bit chain and the block-level ripple'],
  objectives: ['swap the 512-row table for the eight-row cell and trust the 256/256 census', 'state the delay model honestly and weigh ripple stages against look-ahead levels', 'derive the C2 expansion and walk its three routes on all 32 witness rows', 'convert BCD to excess-3 with one adder and the constant 0011 (all ten digits, carry always 0)', 're-read the 3-block BCD adder as two 74283-class packages plus correction gates (200/200)', 'print the package census and price the wider builds in packages plus wires'],
  prerequisites: ['dld-magnitude-comparators-decimal-adders', 'dld-rom-pla-logic-as-memory', 'dld-adders-subtractors'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks55a, ...blocks55b, ...blocks55c],
}

// ==================== seat 5R — part-dld5R-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.R — part A (arc sections 1-2): the unit review opening — what unit 5
// was, where it sits between chapter 4 and chapter 6, and how to use a review
// lesson — and the unit census: the five-seat table of contributions,
// engine-verified flagship witnesses and GATE relevance, plus Illustration 1,
// the census walkthrough. No new material: everything re-derives seats 5.1-5.5.
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld5RConceptMapSvg() only — the unit
// concept map. Part B (the next file in this lesson) CALLS it for the
// section-3 figure and defines dld5RCensusBarSvg(); part C defines
// dld5RBcdTracePanelSvg() and dld5RC2TreeSvg(). This part does NOT call the
// builder anywhere in its blocks: assembly concatenates the three parts, so
// the hoisted function is available where part B needs it. No quiz and no
// exercises here — part C owns them.
// ---------------------------------------------------------------------------


export function dld5RConceptMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const txt = (x: number, y: number, t: string, size: number, anchor: string, fill: string): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" ${halo}>${t}</text>`
  // arrowhead with tip at (x2, y2), pointing away from (x1, y1)
  const head = (x1: number, y1: number, x2: number, y2: number, col: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 9
    const by = y2 - uy * 9
    const w = 3.6
    const p1x = (bx - uy * w).toFixed(1)
    const p1y = (by + ux * w).toFixed(1)
    const p2x = (bx + uy * w).toFixed(1)
    const p2y = (by - ux * w).toFixed(1)
    return `<polygon points="${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}" fill="${col}"></polygon>`
  }
  const edge = (x1: number, y1: number, x2: number, y2: number, col: string, w: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"></line>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, w: number): string =>
    edge(x1, y1, x2, y2, col, w) + head(x1, y1, x2, y2, col)
  const node = (cx: number, top: number, w: number, name: string, wit: string, col: string): string =>
    `<rect x="${cx - w / 2}" y="${top}" width="${w}" height="58" rx="9" fill="${col}" fill-opacity="0.09" stroke="${col}" stroke-width="1.4"></rect>` +
    txt(cx, top + 23, name, 12, 'middle', ink) +
    txt(cx, top + 42, wit, 10.5, 'middle', muted)
  let s = ''
  s += `<svg viewBox="0 0 840 520" role="img" font-family="ui-sans-serif, system-ui, sans-serif" aria-label="The unit 5 concept map. Five seat nodes sit inside a dashed boundary labelled the whole unit: 5.1 decoders and encoders at top, 5.2 multiplexers at left, 5.5 parallel adder and package census at centre, 5.4 ROM and PLA at right, 5.3 comparators and BCD adders at bottom. Labelled bridges join them: 5.1 feeds 5.2, because the mux's AND bank IS a decoder with the OR gate pre-wired; 5.1 feeds 5.4 as the ROM's address decoder; 5.3 and 5.4 share XNOR blood, the comparator's equality bits and the ROM's Gray/parity fabric; and 5.5 reaches all four seats with the package census — 74138 and 74148 for the decoder and encoder, the 74157-class mux, 7485 and 82S83 for the comparator and BCD adder, 82S100 for the PLA — re-reading 4.2's ripple and 5.3's BCD block as package compositions. Two arrows leave the boundary: the whole unit feeds chapter 6 sequential logic, where memory arrives, and computer organization, register-level design and the ALU.">`
  s += txt(420, 24, 'Unit 5 in one map — five seats and the real bridges', 13.5, 'middle', ink)
  // the whole-unit boundary
  s += `<rect x="40" y="40" width="760" height="352" rx="12" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="7 5"></rect>`
  // the five seat nodes: 5.1 top, 5.2 left, 5.5 centre, 5.4 right, 5.3 bottom
  s += node(420, 58, 232, '5.1 — decoders, encoders', 'one-hot 8/8 · ten BCD covers', accent)
  s += node(160, 174, 224, '5.2 — multiplexers', 'data word [1,1,0,1,0,0,1,0]', accent)
  s += node(420, 174, 232, '5.5 — parallel adder, packages', 'CLA ≡ ripple 256/256', warn)
  s += node(680, 174, 224, '5.4 — ROM and PLA', '000→0000 … 111→1001', accent)
  s += node(420, 312, 232, '5.3 — comparators, BCD adders', 'identity 256/256 · 47+35 = 82', accent)
  // the forward nodes: what the whole unit feeds
  s += node(260, 448, 220, 'ch.6 — Sequential Logic', 'memory: latches, flip-flops', success)
  s += node(580, 448, 220, 'Computer Organization', 'and Architecture — the ALU', success)
  // the bridges: 5.1 feeds 5.2 and 5.4; 5.3 and 5.4 share XNOR blood (two-way)
  s += arrow(304, 92, 200, 174, accent, 1.6)
  s += arrow(536, 92, 640, 174, accent2, 1.6)
  s += edge(536, 336, 640, 232, success, 1.6)
  s += head(640, 232, 536, 336, success)
  s += head(536, 336, 640, 232, success)
  // 5.5 reaches all four seats with the package census
  s += arrow(420, 174, 420, 116, warn, 1.5)
  s += arrow(304, 203, 272, 203, warn, 1.5)
  s += arrow(536, 203, 568, 203, warn, 1.5)
  s += arrow(420, 232, 420, 312, warn, 1.5)
  // the whole unit feeds ch.6 and COA
  s += arrow(260, 392, 260, 448, ink, 1.5)
  s += arrow(580, 392, 580, 448, ink, 1.5)
  // edge labels, each naming the bridge it carries
  s += txt(150, 118, "the mux's AND bank IS", 11, 'middle', accent)
  s += txt(150, 136, 'a decoder — the OR pre-wired', 11, 'middle', accent)
  s += txt(680, 134, "the ROM's address decoder", 11, 'middle', accent2)
  s += txt(680, 296, 'XNOR blood: equality bits', 11, 'middle', success)
  s += txt(680, 314, '↔ the Gray/parity fabric', 11, 'middle', success)
  s += txt(432, 150, '74138 · 74148 — packages', 10.5, 'start', warn)
  s += txt(305, 161, '74157-class mux', 10.5, 'middle', warn)
  s += txt(550, 161, '82S100 — the PLA', 10.5, 'middle', warn)
  s += txt(432, 266, '7485 · 82S83', 10.5, 'start', warn)
  s += txt(432, 282, 'comparator · BCD adder', 10.5, 'start', warn)
  s += txt(408, 258, "5.5 re-reads 4.2's ripple", 10.5, 'end', warn)
  s += txt(408, 272, "and 5.3's BCD block as", 10.5, 'end', warn)
  s += txt(408, 286, 'package compositions', 10.5, 'end', warn)
  s += txt(420, 396, 'the whole unit', 11.5, 'middle', muted)
  s += txt(272, 414, '→ ch.6: memory arrives', 11, 'start', ink)
  s += txt(272, 430, 'latches, flip-flops', 11, 'start', ink)
  s += txt(568, 414, '→ COA — register-level', 11, 'end', ink)
  s += txt(568, 430, 'design and the ALU', 11, 'end', ink)
  s += `</svg>`
  return s
}

export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'What unit 5 was: hand-made circuits become catalogue parts' },
  { kind: 'para', text: 'Picture a toy shop with five shelves. Each shelf holds one new toy, and each box carries a number. That is unit 5 in one picture. The circuits you had been drawing by hand, gate by gate since chapter 2, became parts you can simply buy. We call them **catalogue parts** — integrated packages you pick by number, whose insides you understand well enough to use without ever re-drawing them. So what did each shelf hold? Seat 5.1 built the **decoders** that announce minterms and the **encoders**, plain and priority, that squeeze many requests back into one short address. Seat 5.2 built the **multiplexers** — the data selectors that steer one of many lines to a single output. Seat 5.3 built the **magnitude comparators** that judge two words and the **decimal adders** that sum in BCD under the correction rule $C = K + Z_8Z_4 + Z_8Z_2$. Seat 5.4 built the **logic-as-memory fabric**: the ROM stores whole truth tables as addressable words, and the PLA stores them as shared product terms. And seat 5.5 closed the ledger with the **package census** and the **parallel-adder economics**, proving the carry look-ahead adder equivalent to the ripple chain it replaces. One sentence now holds the whole unit: the hand-built circuits of chapter 4 have become catalogue parts.' },
  { kind: 'para', text: 'Be honest about where this unit sits in the book’s larger argument. Why? Because its meaning depends on its place. Think of chapter 3 as your toolbox chapter. It handed you the tools: the map readings of 3.1 and 3.2, and the don’t-care discipline of 3.4. Chapter 4 then spent those tools, gate by gate: the six-step design procedure of 4.1, the full adder and ripple chain of 4.2, and the BCD-to-excess-3 converter of 4.4. Unit 5 turned that hand labour into factory labour. No new algebra appears anywhere in the unit. The same minterms of 2.3, the same maps, the same XOR and XNOR archetypes that 4.5 counted — only mass-produced now. The decoder turns the one-hot law into a purchasable object. The ROM turns an entire truth table into a purchasable object. The census of 5.5 prices them all. So chapter 4 asked: can you design these circuits? Unit 5 asks: why would you ever build them by hand again? And the story does not end here. Chapter 6 adds the one power no part in this unit owns — memory. Every circuit you met in unit 5 is combinational. A combinational circuit forgets the instant its inputs change. Sequential logic is the repair.' },
  { kind: 'para', text: 'Now learn how to use a review lesson — because the obvious way to use one is the useless way. Re-reading is not studying. Your eyes glide across familiar sentences. Your brain reports "I know this" — but it kept almost nothing. Re-derivation is studying. So every section that follows rebuilds a witness you have already met: a one-hot census, a data word, a decimal trace. And it expects you to produce the next line before you read it — from a remembered seed, not from the page. The self-test that closes this lesson is the unit’s honest mirror. It has ten questions in three tiers. Every answer is pinned to one of the flagship witnesses in the census below. So a wrong answer never just says "study more". It names the exact seat and the exact idea to re-open. Treat the census table as the revision sheet. Treat the self-test as the mock examination. Between them they cover the unit completely. And neither of them is kind to memory alone.' },
  { kind: 'terms', items: [
    { term: 'decoder', def: 'The part that turns an $n$-bit address into $2^n$ outputs with exactly one high — the one-hot law $D_i = m_i$, engine-verified on 8/8 rows of the 3-to-8 flagship. In five-year-old words: say the address, and exactly one friend stands up.' },
    { term: 'priority encoder', def: 'The part that runs the decoder backwards, compressing a request into its binary index — and, when several requests arrive at once, awards the answer to the highest index and announces the swallow with its valid bit. In five-year-old words: many friends shout at once; the one with the biggest number answers.' },
    { term: 'multiplexer', def: 'The data selector: $n$ select lines address $2^n$ data lines and connect exactly one to the output — structurally a decoder with the OR gate already wired in. In five-year-old words: a train-track switch that lets exactly one train through.' },
    { term: 'magnitude comparator', def: 'The part that pronounces exactly one of G, E or L on two words — on 256/256 pairs of the 4-bit flagship — with each equality bit an XNOR of the two operand bits. In five-year-old words: two number cards go in; one verdict word comes out — greater, equal, or less.' },
    { term: 'ROM and PLA', def: 'Logic stored as fabric: the ROM holds whole truth-table words behind an address decoder; the PLA holds product terms and shares them between outputs. In five-year-old words: the answers are already written in a look-up book — you just name the page.' },
    { term: 'carry look-ahead adder', def: 'The parallel adder that computes carries from generate and propagate signals — $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ — instead of waiting for the ripple, with identical behaviour on 256/256 pairs. In five-year-old words: it guesses every carry up front, so nobody waits in line.' },
  ] },
  { kind: 'heading', text: 'The unit census: five seats, five flagships' },
  { kind: 'para', text: 'A census counts what actually shipped — not what was promised. Think of a stamp album. You count the stamps actually stuck on the pages, not the ones you wish you had. Each seat of this unit delivered one **flagship witness**: a fully worked construction whose every row was re-checked by the pins engine. The pins engine is the verification harness that runs each circuit across its whole input set and reports the score. Those scores are the unit’s honest grades. The table below is the complete ledger. Five seats. Five one-sentence contributions. Five flagship witnesses with their engine verdicts. And in the last column: what each one means for the GATE examination’s Digital Logic section, which draws its combinational-MSI questions from precisely these constructions. Read the seat column top to bottom and you re-walk the unit in teaching order. Read the flagship column top to bottom and you hold, in five lines, every number this review will re-derive.' },
  { kind: 'table', caption: 'The unit census: five seats, five contributions, five engine-verified flagship witnesses. Every entry is a pinned number — count them like stamps in an album.', head: ['Seat', 'Contribution in one sentence', 'Flagship witness (engine verdict)', 'GATE relevance'], rows: [
    ['5.1 — decoders, encoders', 'Generates every minterm, one-hot, and compresses requests back by priority.', 'The 3-to-8 one-hot census $D_i = m_i$ on 8/8 rows (input 101 → the word 00000100, $D_5$ high); the ten BCD-to-decimal covers, minimized to 30 literals against 40.', 'Decoder-plus-OR realizations — the full adder as one decoder + two ORs (Sum {1,2,4,7}, Carry {3,5,6,7}) — and the priority encoder’s ambiguity.'],
    ['5.2 — multiplexers', 'Steers one of $2^n$ data lines to the output; realizes any function of the select variables.', 'The 8-to-1 data word $[1,1,0,1,0,0,1,0]$ for $\\Sigma m(0,1,3,6)$; the same function squeezed onto a 4-to-1 as the residual lines $[1, z, 0, z\']$ on selects $(x, y)$.', 'The mux realization of a truth table and the residual shrink — this unit’s most-loved drill on the paper.'],
    ['5.3 — comparators, BCD adders', 'Pronounces G, E or L on two words; adds digit-wise in BCD under the correction rule $C = K + Z_8Z_4 + Z_8Z_2$.', 'Exactly one of G/E/L on 256/256 input pairs; the BCD trace $47+35 = 82$ — units $7+5$ corrects to digit 2 carry 1, tens $4+3+1 = 8$.', 'The correction traces (raw $7+5$ corrects to digit 2; raw $9+8$ corrects to digit 7) and multi-digit sums.'],
    ['5.4 — ROM, PLA', 'Stores logic as fabric: addressable truth-table words, or product terms shared between outputs.', 'The eight-word ROM census $000 \\to 0000 \\ldots 111 \\to 1001$ — the data outputs are the Gray code of the address on all 8 words; the $(G_1, G_0)$ PLA pair sharing exactly 4 product terms.', 'Code-converter ROMs and PLA program tables — which product terms can be shared, and which cannot.'],
    ['5.5 — packages, parallel adder', 'Prices the catalogue and buys speed: the look-ahead expansion replaces the ripple’s wait.', 'The look-ahead $\\equiv$ ripple identity on 256/256 pairs, with $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ on 32/32 witness rows; the 3-block BCD composition on 200/200.', 'The carry expansion and the package census: 74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100.'],
  ] },
  { kind: 'para', text: 'Now read the census as a story. The first thing to notice is a headwater: seat 5.1 feeds every other row. Picture one water pipe feeding every house on the street. The multiplexer of 5.2 is, structurally, a decoder with the OR gate already wired in. Its AND bank generates the select variables’ minterms, and the data word simply decides which of them join the sum. That is exactly the construction 5.1 assembled by hand from a decoder, taps and an external OR. The ROM of 5.4 opens with an address decoder for the same reason: a stored word is a minterm that has been given something to carry. Even 5.1’s own second flagship is a decoder feeding an OR bank — the full adder as one decoder plus two OR gates, Sum over taps {1,2,4,7} and Carry over {3,5,6,7}. And the guarantee beneath all of it is the one-hot census itself: $D_i = m_i$ on 8/8 rows. The one-cold mirror word 11111011 on input 101 is the same part read NAND-style. That is chapter 2’s universality promise, kept in silicon.' },
  { kind: 'para', text: 'The second thread is blood rather than plumbing: the XNOR. Play a match game with two cards. The cards match? A light turns on. That light is a comparator’s equality bit for one position — the XNOR of the two operand bits. Equal inputs light it; unequal inputs extinguish it. The identity flagship — exactly one of G, E, L on all 256 input pairs — is that equality fabric cascaded across four positions and finished with a magnitude verdict. The ROM table of 5.4 is woven from the same thread. On all 8 words its data outputs are the Gray code of the address, a Gray bit being the XOR of adjacent address bits, with the parity bit closing each word. That is chapter 1’s codes returning as hardware. This is why the concept map of the next section draws seats 5.3 and 5.4 as direct neighbours. The comparator and the code-converter are two costumes worn by one archetype: the XOR/XNOR family that 4.5’s census first taught you to count.' },
  { kind: 'para', text: 'The third thread is the book’s oldest archetype finally cashing out. Think of a hand-sewn shirt versus one bought from the shop. Chapter 4 built the full adder by hand in 4.2 and chained four of them into the ripple. Seat 5.5 re-read that same chain as a purchasable object — and then bought speed with it. The carry look-ahead expansion computes carries from generate and propagate signals — $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, verified on 32/32 witness rows — instead of waiting for them to ripple down. And the engine confirms the purchase changes nothing that matters: look-ahead ≡ ripple on all 256 input pairs. The economics then finish the census. The BCD adder that 5.3 built block by block is re-read by 5.5 as a 3-block composition, faithful on 200/200 samples. And the package census prices the whole unit at once — 74283 for the ripple, 7485 for the comparator, 82S83 for the decimal adder, 82S100 for the PLA, with 74138, 74148 and the 74157-class covering the decoder, the encoder and the mux. The adder you once drew gate by gate is now a line item.' },
  { kind: 'callout', tone: 'exam', title: 'Exam note — the census is the revision sheet', text: 'Carry the census table into your revision week — not five full lessons. Here is why. The GATE Digital Logic section does not examine part numbers. It examines the constructions behind them. Two of this unit’s constructions supply the questions candidates most often miss: the multiplexer residual method and the BCD correction trace. Both look mechanical. Both hide exactly one step that is not. Every number in the table is engine-verified. That makes it a safe target for self-testing: re-derive a witness from its seed, then compare. Suppose your re-derived data word differs from $[1,1,0,1,0,0,1,0]$ in a single position. You have not failed the unit. You have located, to the seat and to the row, the exact thing to re-open. That is what a census is for.' },
  { kind: 'example', title: 'Illustration 1. The census walkthrough: five seats, five flagships', steps: [
    "Take the 5.1 flagship: the 3-to-8 decoder. Feed it the address 101. It drives exactly one output — the one-hot word 00000100 with $D_5$ high. Across the whole input set the census holds: $D_i = m_i(x,y,z)$ on 8/8 rows. Its encoder flagship runs the film backwards. And the engine's witness is the warning: with $D_2$ and $D_5$ both high the plain encoder answers 111. That word spells 7 and means nothing under one-hot. This is exactly why the priority version exists — the higher index wins, and the valid bit announces the swallow.",
    "So, with minterms on tap, the 5.2 flagship writes a function as a data word. For $f = \\Sigma m(0,1,3,6)$ the 8-to-1 mux wants its data lines reading $[1,1,0,1,0,0,1,0]$ — a 1 stored exactly at indices 0, 1, 3 and 6. That is the truth table, posted one bit per line. Squeeze the same function onto a 4-to-1 with selects $(x, y)$ and the residual lines appear: $[1, z, 0, z']$. Eight rows collapse to four. The line $z$ answers for the row-pair at selects 01, and $z'$ answers for the pair at 11.",
    "Now the 5.3 flagship pair. The 4-bit comparator pronounces exactly one of G, E, L on every input pair — 256/256. So 11 against 7 reads G. 5 against 6 reads L. 9 against 9 reads E. Its decimal twin adds $47+35$ in BCD. The units stage computes $7+5$. The raw word 1100 trips the correction rule $C = K + Z_8Z_4 + Z_8Z_2$. The stage emits digit 2 carry 1. The tens stage computes $4+3+1 = 8$. The display reads 82.",
    "Check the 5.4 flagship by reading its memory out loud. The ROM — 3 address lines, 8 words of 4 bits, 32 cells — answers address 000 with the word 0000 and address 111 with 1001. On all 8 words the data outputs give the Gray code of the address with a parity bit. Its PLA twin programs $G_1 = xy' + x'y$ and $G_0 = yz' + y'z$. The program table's four rows — 10-, 01-, -01 and -10 — are 4 shared product terms. The z-free pair serves $G_1$; the x-free pair serves $G_0$. The parity outputs, by contrast, admit no reuse at all.",
    "Hence the census closes with 5.5, the seat that prices the other four. Its look-ahead adder is verified equivalent to the ripple on 256/256 input pairs, with the carry expansion checked on 32/32 witness rows. The BCD composition built from three decimal blocks is faithful on 200/200 samples. And the package census — 74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100 — is the entire unit on one shelf, priced and ready. Five seats, five flagships, one catalogue.",
  ], answer: 'Each flagship came back from a single remembered seed — an address, a minterm list, an operand pair, a program table, a carry expansion. That is the review method: five short re-derivations, each landing on its engine verdict, stand in for five full lessons.' },
  { kind: 'para', text: 'Notice what the walkthrough just did. It is the method for everything that follows. Each flagship was re-derived from a single remembered seed — never from a re-read lesson. And each re-derivation was short, because a bridge from another seat did the heavy lifting: the decoder inside the mux, the XNOR inside both the comparator and the ROM. The census also reads as one argument in five moves — generate (the decoder), steer (the mux), judge (the comparator), store (the ROM and PLA), buy (the census and the look-ahead). The concept map of the next section draws exactly those bridges. So you can see why each re-derivation was allowed to be short. Keep the table within reach. Every later section of this review leans on it.' },
  { kind: 'list', items: [
    'Unit 5 turned chapter 4’s hand-built circuits into catalogue parts: decoders and encoders (5.1), multiplexers (5.2), comparators and BCD adders (5.3), ROM and PLA (5.4), and the package census with the carry look-ahead adder (5.5).',
    'Every seat’s flagship is engine-verified: the one-hot census $D_i = m_i$ on 8/8 rows; the data word $[1,1,0,1,0,0,1,0]$ with residuals $[1, z, 0, z\']$; the comparator identity on 256/256 pairs with the BCD trace $47+35 = 82$; the ROM census $000 \\to 0000 \\ldots 111 \\to 1001$ and the 4-term PLA pair $(G_1, G_0)$; the look-ahead ≡ ripple identity on 256/256 pairs and the 3-block BCD composition on 200/200.',
    'The census is one argument in five moves — generate, steer, judge, store, buy. The decoder feeds everything. And the XNOR is shared by the comparator’s equality bits and the ROM’s Gray/parity fabric.',
    'A review lesson works by re-derivation, not re-reading. The census table is the seed sheet. The closing self-test is the unit’s honest mirror.',
  ] },
]

// ==================== seat 5R — part-dld5R-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.R — part B (arc sections 3-4): the unit census bar figure; the
// concept-map walk of the five seats; the whole-unit self-test discipline
// with Illustration 2 (the PLA pair's four shared product terms as the
// narrated L3 exemplar) and the wrong-answer protocol.
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld5RCensusBarSvg() only.
// This part CALLS dld5RConceptMapSvg() — defined in part A, hoisted into the
// same module at orchestrator concatenation, so callable from blocks5Rb.
// Review-seat law: NO new material — everything re-derives what 5.1-5.5
// shipped, with the pins as the only numbers.
// ---------------------------------------------------------------------------


export function dld5RCensusBarSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 570 388" role="img" aria-label="A labelled horizontal bar chart of the unit 5 engine census: five bars, one per seat. Bar 5.1, the decoder one-hot census 8/8; bar 5.2, the 8-to-1 multiplexer data word 1,1,0,1,0,0,1,0 verified 8/8; bar 5.3, the 4-bit comparator returning exactly one of G, E, L on 256 of 256 pairs; bar 5.4, the eight-word ROM census 8/8 words; bar 5.5, the carry look-ahead matching the ripple adder on 256 of 256 pairs. Bar length encodes log two of the engine-verified domain size, and every census returned complete." font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="285" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The unit census — five seats, five engine verdicts</text>`
  const rows = [
    { seat: '5.1', label: '3-to-8 decoder — one-hot census, one output per minterm', census: 'one-hot 8/8', bits: 3 },
    { seat: '5.2', label: '8-to-1 mux — data word [1,1,0,1,0,0,1,0] for Σm(0,1,3,6)', census: '8/8', bits: 3 },
    { seat: '5.3', label: '4-bit comparator — exactly one of G / E / L fires', census: '256/256', bits: 8 },
    { seat: '5.4', label: '8×4 ROM word census — 000→0000 … 111→1001', census: '8/8 words', bits: 3 },
    { seat: '5.5', label: 'carry look-ahead adder — C2 = G1 + P1G0 + P1P0C0', census: 'CLA ≡ ripple 256/256', bits: 8 },
  ]
  const unit = 44
  const barX = 100
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const rowTop = 58 + i * 52
    const barW = r.bits * unit
    s += `<text x="${barX}" y="${rowTop + 4}" font-size="11.5" fill="${muted}" ${halo}>${r.label}</text>`
    s += `<rect x="${barX}" y="${rowTop + 12}" width="${barW}" height="20" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.6"></rect>`
    s += `<text x="88" y="${rowTop + 26}" text-anchor="end" font-size="12.5" fill="${accent}" ${halo}>${r.seat}</text>`
    s += `<text x="${barX + barW - 8}" y="${rowTop + 26}" text-anchor="end" font-size="12" fill="${success}" ${halo}>${r.census}</text>`
  }
  s += `<line x1="96" y1="314" x2="456" y2="314" stroke="${muted}" stroke-width="1.4"></line>`
  const ticks: Array<[number, string]> = [[barX, '1'], [barX + 3 * unit, '8'], [barX + 8 * unit, '256']]
  for (const [tx, tl] of ticks) {
    s += `<line x1="${tx}" y1="314" x2="${tx}" y2="320" stroke="${muted}" stroke-width="1.2"></line>`
    s += `<text x="${tx}" y="334" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>${tl}</text>`
  }
  s += `<text x="276" y="352" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>census domain size — bar length = log₂ of the verified rows/pairs</text>`
  s += `<text x="285" y="372" text-anchor="middle" font-size="11.5" fill="${success}" ${halo}>every census complete — engine verdict: ALL GREEN, 0 fails</text>`
  s += `</svg>`
  return s
}


export const blocks5Rb: Block[] = [
  { kind: 'figure', caption: "The unit census bar — the previous section's table drawn as one glance: five seats, five engine verdicts, one chart. 5.1's decoder carries the one-hot census 8/8. 5.2's mux carries the data word $[1,1,0,1,0,0,1,0]$ for $\\Sigma m(0,1,3,6)$, verified 8/8. 5.3's comparator carries the exactly-one-of-G/E/L identity on 256/256 pairs. 5.4's ROM carries the eight-word census $000\\to0000 \\ldots 111\\to1001$, 8/8 words. 5.5's carry look-ahead carries its agreement with the ripple adder on 256/256 pairs. Bar length encodes $\\log_2$ of the engine-verified domain — the 8-row three-variable family against the 256-pair four-bit family. Every bar stands complete.", svg: dld5RCensusBarSvg() },
  { kind: 'para', text: "Read the chart the way the engine wrote it — family by family. The three shorter bars are the unit's three-variable domains. A truth table there has exactly eight rows. The decoder's one-hot law $D_i = m_i$ held on 8/8 rows. The mux's data word $[1,1,0,1,0,0,1,0]$ realized $\\Sigma m(0,1,3,6)$ on 8/8 rows. And the ROM's eight stored words were read back word by word, 8/8 — $000\\to0000$ at one end of the census and $111\\to1001$ at the other. The two longer bars are the two-operand domains, where a 4-bit word meets another 4-bit word. The comparator returned exactly one of G, E and L on 256/256 pairs. The carry look-ahead adder agreed with the ripple chain it replaces on 256/256 pairs. The table in the previous section spelled each verdict out with its derivation attached. This chart folds the derivations away and shows the shape of the whole unit at once. Not one census in the unit returned a shortfall. And that is exactly what a review seat is licensed to claim — and all it is licensed to claim: no new facts, only the old facts re-counted." },
  { kind: 'heading', text: 'The concept map: how the five seats connect' },
  { kind: 'para', text: "A census counts the seats one at a time. A map shows why they were never really separate. Picture five houses on one street, with paths running between them. The five lessons of this unit were not five topics in a row but one construction reappearing at five scales, and every edge in the map of the figure below is a place where one seat's shipped circuit became another seat's load-bearing assumption. Begin at the unit's oldest habit — the map's first edge. The decoder of 5.1 is the minterm generator for everything downstream. An address walks in. The decoder announces it as a one-hot word: exactly one output high, the one whose index the address spells. That is the law $D_i = m_i$, which the one-hot census verified on 8/8 rows. The multiplexer of 5.2 is that generator with a collector bolted on. Its AND bank is the decoder in disguise. Each gate guards its data line with one minterm of the selects. And the OR gate at the end collects the one survivor. The identity — a multiplexer is a decoder with the wired OR already inside — is the map's first edge. It explains why the two seats share one discipline: the same one-hot law that stops a decoder announcing two minterms at once is what stops a mux blending two data lines onto one channel. The residual method of 5.2 leans on the same edge. Shrinking a mux's data lines to $[1, z, 0, z']$ works only because the minterm discipline underneath guarantees that exactly one guard gate stands open per select pattern. When 5.2 wrote a whole truth-table column onto a mux's data lines, it was spending 5.1's vocabulary: the data word $[1,1,0,1,0,0,1,0]$ is a minterm list wearing a wire." },
  { kind: 'figure', caption: "The unit's concept map: the five seats as labelled nodes, joined by the bridges that carry traffic between them. The decoder feeds the mux — a minterm generator with the wired OR bolted on (5.1 → 5.2). The decoder also feeds the ROM's address decoder (5.1 → 5.4). The comparator's XNOR equality bits meet the ROM's Gray-and-parity fabric — one bloodline across two seats (5.3 ↔ 5.4). Chapter 4's ripple chain and 5.3's BCD block compose inside the parallel adder (4.2 and 5.3 → 5.5). The package census reaches all four seats with part numbers (5.5). And the whole unit streams forward into chapter 6's sequential logic and into Computer Organization and Architecture.", svg: dld5RConceptMapSvg() },
  { kind: 'para', text: "Follow the next edge and the unit's shared bloodline shows: the XOR family. The comparator of 5.3 decides equality bit by bit before it ever compares magnitudes. Each column computes $x_i = (A_i \\oplus B_i)'$ — the XNOR of one input pair. The word-wide equality verdict is the AND of those column bits. The ROM table of 5.4 is woven from the same thread. Its data outputs are the Gray code of the address — each Gray bit an XOR of neighbouring address bits. And its fourth stored column is the odd-parity bit, the XOR of the whole address. Even the PLA pair that this section's illustration re-derives is family: $xy' + x'y$ is the XOR of $x$ and $y$ written out in two-level clothing, and $yz' + y'z$ the same for $y$ and $z$. So the map's 5.3 ↔ 5.4 edge is not neighbourly courtesy. It is a family resemblance. And that is why the seats can borrow one another's results — the equality column of a comparator and the parity column of a ROM are the same cell, programmed differently. The remaining inner edge belongs to the parallel adder of 5.5, the unit's most literal composition. It re-reads chapter 4's full adder and ripple chain — the hand-built adder of 4.2, now priced as one package. And it re-reads 5.3's BCD correction block, the rule that pulls a raw sum back inside the legal decimal digits. The 3-block BCD composition that closed 5.5's account, faithful on 200/200 samples, is nothing but 4.2's ripple and 5.3's correction wired into one purchasable chain. Composition was always the method. The package is the receipt." },
  { kind: 'para', text: "One bridge of the map runs backward in time, into chapter 3 — a bridge the drawing folds into the PLA node itself. The ROM and the PLA of 5.4 are the factory version of the simplification chapter. Think of cutting paper: a pair of scissors cuts one shape by hand, while a craft machine cuts a whole sheet of shapes at once. What a Karnaugh map did for one function by hand — find the biggest groups, buy the fewest literals — the PLA's programmable AND plane does for a whole family of outputs at once, and its economy is counted in product terms instead of gate by gate. The unit's pinned witness is the pair again: $G_1$ and $G_0$ share one AND plane of exactly four product terms, two outputs drawing on one term bank. That is the sharing a K-map practitioner was rehearsing all along, one output at a time. And the simplification chapter's most honest lesson survives the industrialization untouched. The parity checkerboard — the function whose 1s never sit adjacent — returns as the verdict that $P$ and $P'$ each need four product terms that nothing else shares. What a map cannot group, a factory cannot discount. The limits are conserved along with the wins. The last edges run forward, out of the unit. Everything here is combinational: every circuit in this census, however packaged, forgets the instant its inputs change. Chapter 6 adds the memory that fixes that — the latches and flip-flops that remember. And this unit's census is exactly the parts list those sequential circuits will be assembled from: a decoder to steer, a mux to select, a comparator to decide, a stored table to configure, an adder to compute. Computer Organization and Architecture takes the same census at register level and calls it the ALU's neighbourhood. The vocabulary you now own is the vocabulary the rest of the shelf is written in." },
  { kind: 'heading', text: 'The whole-unit self-test: how to take it' },
  { kind: 'para', text: "The self-test that closes this review is built as a ladder, not a list. Its ten questions live in the exercises at the end of the lesson, and the ladder's rungs are the levels. Picture climbing a playground ladder — one rung at a time. The L1 set, recall and apply, holds three questions, R1–R3. Each names one object from one seat and asks you to reproduce its pinned witness or apply it cold: book closed, notes away. The L2 set, combine, holds four, R4–R7. Each splices two ideas from the unit into one task — a data word read through its residual lines, a stored word recalled through the structure of its address, a magnitude decision carried through a correction rule. This is the level at which most examination questions actually live. The L3 set, synthesize, holds three, R8–R10. Each asks for something the unit never stated outright but completely determines: the shared-product-term census behind a two-output PLA, a carry expansion written out stage by stage, a cost law read off the package catalogue. The order is deliberate. Recall fades first and cheapest. Combination is where partial understanding shows its seams. Synthesis is where you find out whether you own the material or merely recognize it. Budget accordingly. An L1 question should cost a minute. An L2 a few minutes. An L3 a sheet of paper. And if an L3 question feels like an L1 question — something to remember rather than something to build — that feeling is itself the diagnostic: the seat underneath it never landed." },
  { kind: 'para', text: "Every R is pinned to a seat witness, and the pairing is the review's whole theory of grading. What is a witness? As the census table established, it is a number with its derivation attached. Not 'the decoder works' but 'the one-hot census returned 8/8'. Not 'BCD addition is delicate' but 'the trace $47{+}35 = 82$ runs through the correction rule and comes out right'. The ten pairings are, in census order: R1, the 3-to-8 one-hot census 8/8, and R2, the priority rule — two inputs high, the higher index wins — from 5.1. R3, the 8-to-1 data word $[1,1,0,1,0,0,1,0]$ standing for $\\Sigma m(0,1,3,6)$, and R4, the residual data lines $[1, z, 0, z']$ on selects $(x, y)$, from 5.2. R5, the 4-bit comparator's exactly-one-of-G/E/L identity on 256/256 pairs, and R6, the BCD trace $47{+}35 = 82$, from 5.3. R7, the ROM's stored words — word 6 holds 1010 and word 3 holds 0100 — and R8, the PLA pair's four shared product terms, from 5.4. R9, the carry expansion $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, and R10, the package census with its cost law — the 74283, the 74138, the 74148, the 74157-class, the 7485, the 82S83, the 82S100 — from 5.5. Why pin every answer to a witness? Because a self-test you grade yourself has to be graded against something objective. You cannot grade yourself honestly against a vibe. You can grade yourself against 8/8, against 256/256, against four named product terms and a written-out expansion — numbers an engine checked before you were ever asked." },
  { kind: 'callout', tone: 'exam', title: 'The honest grading rule', text: "Attempt each R cold, in writing, before you look at anything else. Does your answer match the witness? Take the point and move on. It does not? Then the move is not to read the printed solution and nod — a nod is not a re-derivation. Close the key. Go back to the owning seat. Rebuild the witness by hand on a blank page. Only then re-take the question. The answer key is a verdict, not a lesson; the seat is the lesson. The GATE paper's Digital Logic section is built on exactly this distinction: it asks L3 questions of students who only ever rehearsed L1. And recognition is not synthesis." },
  { kind: 'example', title: "Illustration 2. One full L3 solution, narrated: the PLA pair's four shared product terms", steps: [
    "Take the material behind R8 exactly as the unit shipped it: the two-output pair that 5.4 carved out of its eight-word ROM table, $G_1 = xy' + x'y$ and $G_0 = yz' + y'z$, over the address variables $x, y, z$. The L3 question is the one the unit never answered as a stated fact: how many product terms must a PLA's AND plane carry to realize the pair, and which rows does its program table need? Nothing hands you the answer. The pair's own algebra determines it completely. That is what makes the question L3 rather than L1.",
    "So, read each output's sum of products as a parts list. $G_1$ burns two product terms, $xy'$ and $x'y$ — both z-free; neither mentions the third variable. $G_0$ burns two more, $yz'$ and $y'z$ — both x-free. The union has exactly four members, and that union is the AND plane's complete shopping list. One plane computes all four terms once. The two output OR gates tap different subsets of the one bank. The sharing is the PLA's entire economy — a pair of single-output circuits would each have needed their own terms, and the PLA pools them.",
    "Now write the program table in the inputs 1/0/− ritual, one row per product term. $xy'$ wants $x = 1$, $y = 0$ and no opinion on $z$ — the row $10-$. $x'y$ gives $01-$. $y'z$ gives $-01$. $yz'$ gives $-10$. Four rows, and the output columns mark the taps: $G_1$ is marked true on its two z-free rows, $G_0$ on its two x-free rows. A table, not a schematic, is how a PLA is actually specified.",
    "Check the fabric against the census ends of the ROM table. At address 000 every term is killed by a 0 literal — $xy'$ on $x = 0$, $x'y$ on $y = 0$, $yz'$ on $y = 0$, $y'z$ on $z = 0$. So the fabric computes $G_1 = G_0 = 0$, and the stored word there is 0000, whose $G_1$ and $G_0$ bits are both 0. At address 111 every term dies on its complemented literal instead — $x'$, $y'$ and $z'$ are all 0 — and the fabric again says $(0, 0)$, matching the stored word 1001, whose $G_1$ and $G_0$ bits are both 0. Both census ends agree. And 5.4's engine ran the full simulation: the AND-OR fabric reproduces the pair on all 8 addresses.",
    "Hence the L3 answer, in the form the self-test grades: the pair fits a single AND plane of exactly four shared product terms, programmed by the rows $10-$, $01-$, $-01$, $-10$ — two z-free terms feeding $G_1$'s OR, two x-free terms feeding $G_0$'s. And take the honest footnote with it, because that footnote is what separates L3 from L2: the same table's parity column $P$, and its complement $P'$, each need four further product terms that share nothing with $G_1$ or $G_0$ — the checkerboard that no map can group, refusing the discount even in silicon.",
  ], answer: "One AND plane, four shared product terms — program rows $10-$, $01-$, $-01$, $-10$ — realizes $(G_1, G_0)$ on all 8 addresses; parity $P$ and $P'$ get no discount, four unshared terms each." },
  { kind: 'para', text: "So what should you do with a wrong R? One thing — and the map tells you where. The wrong-answer protocol is fixed by the R-number. R1 and R2 send you back to 5.1: re-derive the one-hot census and re-walk the priority rule until the higher index's win feels mechanical. R3 and R4 send you back to 5.2: re-run the data word through the mux and re-derive the residual lines $[1, z, 0, z']$ until the residual method is a procedure rather than a memory. R5 and R6 send you back to 5.3: re-check the comparator's exactly-one verdicts and re-trace $47{+}35 = 82$ digit by digit through the correction rule. R7 and R8 send you back to 5.4: re-read the eight-word census and re-copy the program table until the four shared rows are yours. R9 and R10 send you back to 5.5: re-expand the carry and re-count the package census against the cost law. In every case the sequence is the same three moves: revisit the seat, rebuild its witness on a blank page, return and re-take. A wrong answer is not a verdict on you. It is a pointer into the map. The review's last act of honesty is that it never sends you to an answer key for consolation. It sends you back to the material — which is where the learning was all along." },
]

// ==================== seat 5R — part-dld5R-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.R — part C (arc sections 5-6 + quiz + exercises): the spaced-
// repetition guidance (the two forgettables vs the keepers, the quiz +
// self-test schedule, the GATE honesty), the doorstep close to ch.6
// 'Sequential Logic', the quiz (key V-DLD5R = [4, 2, 1, 3, 0]) and the
// ten-question R1-R10 whole-unit self-test (L1 x3, L2 x4, L3 x3) with four
// solution figures.
// CS RUN 26 whole-chapter swarm — staged sub-deliverable (v9.1 law).
// Builder registry: this part DEFINES dld5RBcdTracePanelSvg() and
// dld5RC2TreeSvg(); it may CALL dld52DataWordStripSvg() and
// dld52ResidualPanelSvg() (defined in seat 5.2's part files, same module
// after assembly — hoisted, callable). Parts a/b define dld5RConceptMapSvg,
// dld5RCensusBarSvg. No HTML entities in RichText.
// ---------------------------------------------------------------------------


export function dld5RBcdTracePanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 332" role="img" aria-label="The BCD trace of 47 plus 35 re-walked in two stage panels: stage one adds 7 plus 5 giving the raw sum 1100, the detector fires on Z8Z4, adding 0110 corrects to digit 0010 with carry 1; stage two adds 4 plus 3 plus 1 giving 1000, the detector stays silent and digit 8 passes through; verdict 82.">`
  s += `<text x="340" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>47 + 35 = 82 — the BCD trace re-walked, stage by stage</text>`
  // stage 1 panel: correction fires (accent2 = the correcting stage)
  s += `<rect x="20" y="46" width="310" height="200" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="175" y="72" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 1 — the ones: 7 + 5 + 0</text>`
  s += `<text x="175" y="98" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>raw sum: 1100₂ = 12</text>`
  s += `<text x="175" y="124" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>detector: C = 0 + 1·1 + 1·0 = 1 — fires</text>`
  s += `<text x="175" y="150" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correct: 1100 + 0110 = 1 0010</text>`
  s += `<text x="175" y="176" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>digit 0010 (2), carry 1</text>`
  s += `<text x="175" y="200" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the +6 patches the 10..15 gap</text>`
  // the carry walks from stage 1 into stage 2
  s += `<line x1="331" y1="176" x2="342" y2="176" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<polygon points="348,176 340,172 340,180" fill="${muted}"></polygon>`
  // stage 2 panel: detector silent (success = the pass-through stage)
  s += `<rect x="350" y="46" width="310" height="200" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="505" y="72" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 2 — the tens: 4 + 3 + 1</text>`
  s += `<text x="505" y="98" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>raw sum: 1000₂ = 8</text>`
  s += `<text x="505" y="124" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>detector: C = 0 + 1·0 + 1·0 = 0 — silent</text>`
  s += `<text x="505" y="150" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>no correction: + 0000 (passes through)</text>`
  s += `<text x="505" y="176" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>digit 1000 (8), carry 0</text>`
  s += `<text x="505" y="200" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>8 ≤ 9 — already a legal digit</text>`
  s += `<text x="340" y="288" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: tens 8, ones 2 → 82 — the correction rule did the decimal work</text>`
  s += `</svg>`
  return s
}

export function dld5RC2TreeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 344" role="img" aria-label="The carry-expansion tree for C2: three routes OR-joined into C2 = G1 + P1G0 + P1P0C0. Route one, a carry generated at position 1, the term G1. Route two, a carry generated at position 0 and propagated through position 1, the term P1G0. Route three, a carry carried in from C0 and propagated through both positions, the term P1P0C0.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>C₂ = G₁ + P₁G₀ + P₁P₀C₀ — the three routes</text>`
  s += `<text x="360" y="44" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>G — generate: a carry is born here · P — propagate: a carry walks through here</text>`
  // route 1: born at 1, no walk
  s += `<text x="24" y="104" font-size="12" fill="${muted}" ${halo}>route 1 — born at 1</text>`
  s += `<rect x="170" y="83" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="202" y="105" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>G₁</text>`
  s += `<line x1="234" y1="100" x2="572" y2="100" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,100 572,96 572,104" fill="${accent2}"></polygon>`
  s += `<text x="403" y="92" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the term is G₁ itself — no walk needed</text>`
  // route 2: born at 0, walked through 1
  s += `<text x="24" y="188" font-size="12" fill="${muted}" ${halo}>route 2 — born at 0</text>`
  s += `<rect x="150" y="167" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="182" y="189" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>G₀</text>`
  s += `<line x1="214" y1="184" x2="238" y2="184" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="244,184 236,180 236,188" fill="${accent2}"></polygon>`
  s += `<rect x="246" y="167" width="96" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="294" y="189" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₁</text>`
  s += `<line x1="342" y1="184" x2="572" y2="184" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,184 572,180 572,188" fill="${accent2}"></polygon>`
  s += `<text x="457" y="176" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>gated by P₁ — the product P₁G₀</text>`
  // route 3: carried in from C0, walked twice
  s += `<text x="24" y="272" font-size="12" fill="${muted}" ${halo}>route 3 — carried in</text>`
  s += `<rect x="160" y="251" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="192" y="273" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>C₀</text>`
  s += `<line x1="224" y1="268" x2="244" y2="268" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="250,268 242,264 242,272" fill="${accent2}"></polygon>`
  s += `<rect x="254" y="251" width="86" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="297" y="273" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₀</text>`
  s += `<line x1="340" y1="268" x2="362" y2="268" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="368,268 360,264 360,272" fill="${accent2}"></polygon>`
  s += `<rect x="370" y="251" width="86" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="413" y="273" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₁</text>`
  s += `<line x1="456" y1="268" x2="572" y2="268" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,268 572,264 572,272" fill="${accent2}"></polygon>`
  s += `<text x="514" y="300" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>walked twice — the product P₁P₀C₀</text>`
  // the OR join and the result
  s += `<rect x="580" y="83" width="70" height="202" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="615" y="186" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>OR</text>`
  s += `<text x="615" y="204" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>join</text>`
  s += `<line x1="650" y1="184" x2="670" y2="184" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="678,184 670,180 670,188" fill="${ink}"></polygon>`
  s += `<text x="688" y="189" font-size="14" fill="${ink}" ${halo}>C₂</text>`
  s += `<text x="360" y="326" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>three routes, OR-joined: born at 1, or born at 0 and walked, or carried in and walked twice</text>`
  s += `</svg>`
  return s
}

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'Spaced repetition: what to practise again this week' },
  { kind: 'para', text: "A review owes you one honest forecast: nothing in this unit decays at the same rate. Think of a class pet versus a cut flower. Some knowledge stays like the pet — fed once, it lives. Some fades like the flower — it needs water on a schedule. The **keepers** are the census-shaped laws. The one-hot census of 5.1: a decoder lights exactly one line per row, $D_i = m_i$ on 8/8 rows. And the product-term census of 5.4 and 5.5: the PLA pair runs on exactly 4 shared terms, and every carry expansion is a sum of born-and-walked routes. They stay with you because they are single-glance sentences with engine receipts. The **forgettables** are different in kind. Both are procedures, with private notations and ordered steps — and a procedure decays fastest of all. The residual-method drill of 5.2: write the truth-table column as the data word $[1,1,0,1,0,0,1,0]$, then demote $z$ and read the residual lines $[1, z, 0, z′]$. And the BCD correction traces of 5.3: $47 + 35 = 82$ and $59 + 78 = 137$, detector, +0110, carry walking stage to stage. These are the two skills this unit taught that Friday will take first. So schedule them — not the keepers." },
  { kind: 'para', text: "Why those two, and not something else? Because they are the unit's only multi-step procedures that must run under pressure with no intermediate receipt until the last line lands. A residual word is wrong if any of the four two-row columns is misread — and nothing announces which one. A BCD trace is wrong if one detector term is dropped — and the wrong answer still looks plausible. 80 is one lost carry away from 82. So let the quiz and the self-test below do the scheduling. Do the quiz **today**, while the unit is warm: five items, five options, the five seats' centres. Take the ten-question self-test R1-R10 **in three days**, cold, exactly as the discipline above prescribes — no peeking at the worked chains until your ten verdicts are written. **A week from now**, re-drill only the two forgettables: rebuild the data word and the residual word for $f = \\Sigma m(0,1,3,6)$ from a blank table, and re-run both BCD traces digit by digit. The keepers will keep themselves. The procedures need the appointments." },
  { kind: 'para', text: "And one honest note before the close — because it is the note the GATE paper writes for you. The examination loves exactly the two forgettables. The recurring shapes from this unit are two. First, the size-law question: which mux realizes a function of $n + 1$ variables, and how many data lines does that save? Second, the correction-rule question: state $C = K + Z_8Z_4 + Z_8Z_2$, then run a digit-serial trace. Both are procedure questions in different clothes. Both are answered by drills this section has already scheduled. The census questions — how many outputs a 3-to-8 decoder lights, how many product terms the PLA pair shares — are one-glance arithmetic the keepers cover on their own. Practise what decays. Keep what stays. And the unit holds for as long as you need it." },
  { kind: 'heading', text: 'The doorstep to chapter 6: circuits that remember' },
  { kind: 'para', text: "Stand on the doorstep and look back once. The whole unit is visible from here. Everything it shipped shares one constitutional limit: it is all **combinational**. That word means: output now, from inputs now, nothing saved. The decoder's one-hot rails, the priority encoder's judgement, the mux's data words, the comparator's deferral ladder, the BCD adder's correction fabric, the ROM's stored census, the PLA's shared terms, the look-ahead's three flat levels — every circuit in the census computes its output from its present inputs alone, instantly. It holds no opinion about anything that happened a moment earlier. Change the inputs, and the past is erased without trace. Even the ROM's memory is the frozen-table sense only: a permanent data word selected by an address, not a recollection. Chapter 6, 'Sequential Logic', crosses the one line this unit never could. It adds the latch and the flip-flop — devices whose output depends on what they remember as well as on what they see — and builds from them machines with state. When it does, this unit's census becomes the new world's parts list. The next-state logic and the output logic of a finite-state machine are exactly such combinational compositions — decoders, muxes, adders, ROMs — feeding and fed by flip-flops. The circuits that forget have one week left to be the whole story." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Look inside an 8-to-1 multiplexer. Strip the packaging away. Its AND bank, restricted to the select lines, IS —', options: ['a bank of half adders, one per data line, summing the inputs', 'a priority encoder running backwards, highest index first', 'a look-ahead carry generator spread across the selects', 'a read-only memory whose stored words arrive on the data lines', 'a 3-to-8 decoder — one AND per minterm of the selects — with the OR collector already wired in'], answer: 4, explain: 'The pinned identity from 5.2: inside the mux, the AND bank restricted to the selects regenerates every minterm $m_i$ — 5.1\'s 3-to-8, one-hot on 8/8 rows. The output OR is factory-installed. That is why a mux is exactly a decoder with the collector included, and why a data word realizes any function ($Y = \\Sigma I_i m_i$). Option 0: half adders compute sums and carries, not minterms — no arithmetic lives in the AND bank. Option 1: the priority encoder runs the other way — many input lines in, one binary index out. It exists to repair what plain encoders cannot do; it generates no minterms. Option 2: the look-ahead carry generator of 5.5 expands carries from generate/propagate pairs — a different algebra entirely. Option 3: the ROM comparison is real but inverted. A ROM is a mux with the data word made permanent, and that word is stored in the array, not carried on the data pins.' },
    { q: 'The residual method\'s size law: a function of $n+1$ variables needs only —', options: ['a $2^{n+1}$-to-1 mux, with the full truth-table column wired to the data lines', 'a $2^{n+1}$-to-1 mux, with residuals on the data lines', 'a $2^n$-to-1 mux — $n$ variables on the selects, the last variable riding the data lines as one of $0$, $1$, $z$, $z′$', 'a $2^n$-to-1 mux, with the full column of $2^{n+1}$ bits on the data lines', 'no mux at all — three-variable functions force a ROM or PLA purchase'], answer: 2, explain: 'The pinned size law: $n + 1$ variables fit a $2^n$-to-1 mux with the leftover variable riding the data lines, drawn from the four one-variable functions $\\{0, 1, z, z′\\}$. The pinned witnesses put three variables on a 4-to-1 with the words $[1, z, 0, z′]$ and $[z, z, z, z′]$. Option 0 is the constants method — correct behaviour, but it pays $2^{n+1}$ data lines: exactly the doubling the residual method hands back. Option 1 keeps the oversized mux AND the residuals — doubly wrong, since the residuals only save when the half-sized part replaces the full-column wiring. Option 3 is a wiring impossibility: a $2^n$-to-1 mux owns exactly $2^n$ data pins, and the full column holds $2^{n+1}$ bits — it will not fit. Option 4 is defeated by the realization law itself: any $n$-variable function fits a $2^n$-to-1 mux outright, and the residual trick stretches it one variable further without any new purchase.' },
    { q: 'The BCD adder\'s correction detector — engine-verified faithful on all 200 valid rows — is:', options: ['$C = Z_8Z_4 + Z_4Z_2 + Z_8Z_2$ — any two of the three upper sum bits', '$C = K + Z_8Z_4 + Z_8Z_2$ — fires exactly when the raw sum reaches ten', '$C = K$ alone — correct only when the top adder carries', '$C = Z_8 + Z_4 + Z_2$ — any single upper sum bit', '$C$ = the bottom adder\'s carry-out'], answer: 1, explain: 'The pinned rule: $C = K + Z_8Z_4 + Z_8Z_2$, faithful against $s \\ge 10$ on all 200 valid rows. $K$ sweeps the $16..19$ band. $Z_8Z_4$ catches $1010$ and $1011$. $Z_8Z_2$ sweeps $1100..1111$. Option 0\'s invented $Z_4Z_2$ term fires on $6 = 0110$ — a legal digit that must pass through untouched. Only $Z_8$-gated products are safe, because every invalid pattern carries $Z_8 = 1$. Option 2 misses the entire $10..15$ band — $7 + 5 = 12$ carries nothing yet must correct. Option 3 fires on 8 and 9, both legal digits. Option 4 reads the effect at the wrong port: the bottom adder\'s carry-out duplicates $C$ on valid rows (the design ignores it for exactly that reason), but it is an output of the correction, not the detector that commands it.' },
    { q: 'The honest one-sentence reading of 5.4\'s ROM is:', options: ['a hand-minimized gate network, transplanted from a Karnaugh map', 'a programmable AND plane whose product terms are shared between outputs', 'an 8-to-1 mux whose data word can be rewritten at run time', 'a permanent data word per address — the decoder-with-collector skeleton with the word stored, not wired', 'a sequential circuit that remembers the last address it was asked'], answer: 3, explain: 'The ROM stores one fixed word per minterm address. The flagship\'s census runs $000 \\to 0000$ through $111 \\to 1001$ — permanent at manufacture. It is the mux of 5.2 with the data word made permanent: the same AND-OR skeleton with 32 stored cells behind 3 address lines. Option 0 is the chapter 3-4 hand route the ROM replaces — no map is ever consulted, because the table IS the part. Option 1 describes the PLA, the very next fabric: its AND plane holds only the chosen, shared product terms (the 4-term flagship pair), where the ROM decodes every minterm with nothing shared. Option 2 is half right and half fatal: the ROM really is the mux reading — but the word is permanent, and rewrite-at-run-time memory is chapter 6\'s business, not this part\'s. Option 4: the ROM is combinational to the core. It forgets the instant the address changes; nothing persists between reads.' },
    { q: 'The two-currency cost law that closed 5.5 prices a board-level build in:', options: ['packages and external wires — the count and type of parts you buy, plus the wires joining them; internal gates are already paid for inside the package', 'raw gate equivalents — every internal gate counted as if hand-built', 'packages alone — the wires between packages ride free', 'literal count — the map-method census of chapter 3', 'propagation delay alone — the cheapest build is the fastest build'], answer: 0, explain: 'The pinned law: once several gates share one package, the price stops being the gate count and becomes two currencies — the number and type of packages you buy, plus the external wires running between them. The factory\'s internal wiring costs the board nothing. Option 1 double-bills: a 74283\'s internal gates were purchased once, with the package. Option 2 forgets the second currency — external wires bill in pins, board space and assembly. That is why the shared-select quad mux and the one-package BCD adder won their builds by deleting wires. Option 3 prices hand-built SOP networks (the 30-vs-40 literal census of 5.1\'s covers); inside a package, that census is the factory\'s business, not the buyer\'s. Option 4 confuses a constraint with a currency: delay is checked (the ripple-vs-look-ahead level count), not paid — a build can be cheap and slow, or fast and wire-hungry.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'R1 (5.1). Walk the 3-to-8 decoder on inputs 101. Which output is high? What is the one-hot word? And why does the one-hot census hold on all 8 rows?', solution: [
        'Take the inputs as a place-value number with weights 4-2-1. Inputs 101 read $4(1) + 2(0) + 1(1) = 5$ — the selects spell the index 5.',
        'So exactly one output gate is satisfied — the one whose AND reads the minterm $m_5$. Read the output word from $D_7$ down to $D_0$: it is 00000100. $D_5$ is high; all seven others are low.',
        'Now the census itself. Each output AND gate reads one minterm of the three inputs. On any input pattern, exactly one minterm is satisfied — the one that spells the pattern. So exactly one output opens per row. The engine verified $D_i = m_i$ on 8/8 rows: one hot line per row, never zero and never two.',
        'Check the polarity mirror. The NAND-built one-cold reading of the same inputs 101 gives 11111011: $D_5$ low, every other line high. The same information on inverted rails.',
        'Hence inputs 101 light $D_5$, and the one-hot word is 00000100. The census holds because minterms partition the input space: every pattern belongs to exactly one of them.',
      ], answer: 'Inputs 101 spell index 5: $D_5$ high, one-hot word 00000100 (one-cold mirror 11111011); $D_i = m_i$ on 8/8 rows.' },
      { q: 'R2 (5.1). Two inputs of the 4-to-2 priority encoder are high at once, $D_2$ and $D_0$. Walk the priority rule to the output code and the valid bit.', solution: [
        "Take the shipped equations: $x_1 = D_2 + D_3$, $x_0 = D_3 + D_1 \\cdot D_2'$, $V = D_0 + D_1 + D_2 + D_3$, engine-verified on all 16 input rows. The law they enforce: the highest high index wins.",
        "So with $D_2 = 1$, $D_0 = 1$, $D_1 = D_3 = 0$: $x_1 = 1 + 0 = 1$ and $x_0 = 0 + 1 \\cdot 0 = 0$ — the output code is $x_1x_0 = 10$, the binary of 2.",
        "Now find where $D_0$'s vote went. $D_0$ appears in no index equation at all — its only appearance is inside $V$. The higher index 2 decided both code bits. So $D_0$ is simply never consulted: swallowed.",
        "Check the sibling witness. $D_2$ and $D_1$ high together also give $x_1x_0 = 10$ with $V = 1$. $D_1$'s claim is strangled by the $D_2'$ guard in $x_0$'s second term — the same law one level up.",
        "Hence $D_2 + D_0 \\to x_1x_0 = 10$, $V = 1 + 0 + 1 + 0 = 1$. This is the pinned witness row: higher index wins, and $V$ certifies that some input is high at all.",
      ], answer: "$x_1x_0 = 10$, $V = 1$ — index 2 wins, $D_0$ swallowed." },
      { q: 'R3 (5.2). Rebuild the 8-to-1 data word for $f = \\Sigma m(0,1,3,6)$ from a cold truth table. Then state the wiring that realizes $f$.', figures: [{ caption: 'Review strip — the 8-to-1 realization re-drawn: the eight data lines $I_0..I_7$, each labelled with its minterm guard $m_i$, carry the data word $[1,1,0,1,0,0,1,0]$ with the four 1-carrying lines highlighted; the selects $x$, $y$, $z$ spell the row index at weights 4, 2, 1, so $Y = f$ on every row.', svg: dld52DataWordStripSvg() }], solution: [
        'Take the $\\Sigma$-list as a promise about a column. Eight rows, 000 through 111, with $f = 1$ exactly on rows 0, 1, 3 and 6.',
        'So write the column in index order. Rows 0 and 1 give 1, 1. Row 2 gives 0. Row 3 gives 1. Rows 4 and 5 give 0, 0. Row 6 gives 1. Row 7 gives 0. The data word is $[1,1,0,1,0,0,1,0]$.',
        'Now wire it: $I_0 = I_1 = I_3 = I_6 = 1$ and $I_2 = I_4 = I_5 = I_7 = 0$. Put $x$, $y$, $z$ on the selects at weights 4, 2, 1, so the selects always spell the row number.',
        'Check two rows against the list. Inputs 011 spell 3: the mux emits $I_3 = 1$, and $m_3$ is on the list. Inputs 100 spell 4: the mux emits $I_4 = 0$, and $m_4$ is off it.',
        'Hence $Y = f$ on all 8 rows. The data word IS the minterm list, one bit per line — no simplification performed, and none needed.',
      ], answer: 'Data word $[1,1,0,1,0,0,1,0]$ on an 8-to-1 mux, selects $(x, y, z)$ at weights 4-2-1 — $Y = f$ on all 8 rows.' },
    ] },
    { level: 'L2', questions: [
      { q: 'R4 (5.2). Demote $z$ to the data lines. Build the residual word for the same $f = \\Sigma m(0,1,3,6)$ on a 4-to-1 mux with selects $(x, y)$. Then count what the demotion saved.', figures: [{ caption: 'Review panel — the residual method re-drawn: the 4-to-1 mux carries the pinned residual word $[1, z, 0, z′]$ on selects $(x, y)$; the table beside it fixes each select pattern, reads its two-row $z$-column, and names the residual — $(1,1) \\to 1$, $(0,1) \\to z$, $(0,0) \\to 0$, $(1,0) \\to z′$.', svg: dld52ResidualPanelSvg() }], solution: [
        'Take the 4-to-1 with selects $(x, y)$. Each select pattern owns a vertical pair of truth-table rows: the $z = 0$ row and the $z = 1$ row. Each data line must carry that pair, read as a function of $z$.',
        "So fix $xy = 00$. Rows 000 and 001 are $m_0$ and $m_1$, both on the list. The column $(1, 1)$ is the constant 1, so $I_0 = 1$. Now fix $xy = 01$. Rows 010 and 011 are $m_2$ (off) and $m_3$ (on). The column $(0, 1)$ is $z$ itself, so $I_1 = z$.",
        "Now the last two patterns. $xy = 10$ owns rows 100 and 101, both off the list. The column $(0, 0)$ is the constant 0, so $I_2 = 0$. And $xy = 11$ owns rows 110 and 111, $m_6$ on and $m_7$ off. The column $(1, 0)$ runs against $z$, which is $z'$, so $I_3 = z'$.",
        'Check the payoff. The constants method needed $2^3 = 8$ data lines. The residual word needs $2^2 = 4$ — one doubling handed back. That is the size law at work.',
        "Hence the data lines read $[1, z, 0, z']$ — the pinned residual word, engine-verified on all 8 rows. The two mixed columns ($z$ and $z'$) mark exactly the select patterns a map could not group.",
      ], answer: "Residual word $[1, z, 0, z']$ on a 4-to-1 mux with selects $(x, y)$ — engine-verified on all 8 rows; 8 lines down to 4." },
      { q: 'R5 (5.3). Walk the pinned witness pair 11 against 7 through the 4-bit comparator\'s equality bits. State the verdict. Then confirm the identity\'s census.', solution: [
        'Take the equality bits $x_i = A_i \\equiv B_i$. Here $A = 1011$ (eleven) and $B = 0111$ (seven). The top position already disagrees: $x_3 = 1 \\equiv 0 = 0$.',
        "So the verdict is settled at the top. G's leading product $A_3B_3' = 1 \\cdot 1 = 1$ fires. L's leading product $A_3'B_3 = 0 \\cdot 0 = 0$ dies.",
        "Now check what the lower positions could still do. Every deferred product in the ladder is gated by an equality bit upstairs. With $x_3 = 0$, every $x_3$-gated term is strangled. No lower disagreement can revive either side. And $E = x_3x_2x_1x_0 = 0$ for the same reason.",
        'Check the census. The engine verified exactly one of G, E, L on all 256 pairs. The other pinned witnesses read the same law from the other two cells: $5$ v $6 \\to L$ (the top agreement defers, the low bit decides) and $9$ v $9 \\to E$ (all four positions tie).',
        'Hence $G = 1$, $E = 0$, $L = 0$: eleven beats seven, decided at the first disagreement. That is MSB-first — the same hand method chapter 1 taught, cast into gates.',
      ], answer: '$G = 1$ — eleven beats seven, decided at position 3; exactly one of G/E/L fires on 256/256 pairs.' },
      { q: 'R6 (5.3). Re-run the digit-serial BCD trace $47 + 35$ and show both stages landing on 82.', figures: [{ caption: 'The two-stage trace re-walked: stage 1 forms the raw sum 1100, the detector fires on $Z_8Z_4$ ($C = 1$), and adding 0110 lands on digit 0010 (2) with carry 1; stage 2 forms 1000 from $4 + 3 + 1$, the detector stays silent, and digit 8 passes through — verdict 82.', svg: dld5RBcdTracePanelSvg() }], solution: [
        'Take stage 1, the ones. Digits 7 and 5, incoming carry 0. The top adder forms $7 + 5 = 12 = 1100_2$.',
        'So the detector reads the raw sum: $K = 0$, $Z_8 = 1$, $Z_4 = 1$, $Z_2 = 0$. Then $C = K + Z_8Z_4 + Z_8Z_2 = 0 + 1 + 0 = 1$, and correction fires.',
        'Now the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$. The corrected digit is $0010$ (2), carry 1. The bottom adder\'s own carry-out is ignored, because it repeats what $C$ already said.',
        'Check stage 2, the tens. Digits 4 and 3 plus the walked-in carry 1. The top adder forms $4 + 3 + 1 = 8 = 1000_2$. The detector stays silent: $C = 0 + (1 \\cdot 0) + (1 \\cdot 0) = 0$, because $8 \\le 9$ is already a legal digit.',
        'Hence tens 8, ones 2. The two-stage machine computes $47 + 35 = 82$. The correction rule did all the decimal work in stage 1 — and had nothing to do in stage 2.',
      ], answer: 'Stage 1: digit 2, carry 1; stage 2: digit 8 — result 82.' },
      { q: 'R7 (5.4). Read the $8 \\times 4$ ROM\'s stored words at addresses 6 and 3. Then confirm both ends of the eight-word census.', solution: [
        'Take the stored rule. The word at address $b_2b_1b_0$ is $(G_2, G_1, G_0, P)$, with $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$, $G_0 = b_1 \\oplus b_0$ — the binary-to-Gray conversion — and $P = b_2 \\oplus b_1 \\oplus b_0$, the odd-parity bit.',
        'So look at address 6 = 110. $G_2 = 1$, $G_1 = 1 \\oplus 1 = 0$, $G_0 = 1 \\oplus 0 = 1$ — Gray 101. And $P = 1 \\oplus 1 \\oplus 0 = 0$. Word 6 is 1010.',
        'Now look at address 3 = 011. $G_2 = 0$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 1 = 0$ — Gray 010. And $P = 0 \\oplus 1 \\oplus 1 = 0$. Word 3 is 0100.',
        'Check the census ends. Address 000 stores Gray 000 with $P = 0$ — word 0000. Address 111 stores Gray 100 (the top bit passing through, both adjacent pairs agreeing) with $P = 1 \\oplus 1 \\oplus 1 = 1$ — word 1001. The census runs $000 \\to 0000 \\ldots 111 \\to 1001$: eight words of four bits, 32 stored cells behind 3 address lines.',
        'Hence word 6 = 1010 and word 3 = 0100 sit inside the census exactly as pinned. And nothing was computed to read them: the address selected a row, and the row appeared.',
      ], answer: 'Word 6 = 1010, word 3 = 0100; census 000→0000 … 111→1001 (8 words × 4 bits = 32 cells, 3 address lines).' },
    ] },
    { level: 'L3', questions: [
      { q: "R8 (5.4). Show that the PLA pair $G_1 = xy' + x'y$, $G_0 = yz' + y'z$ runs on exactly four shared product terms. Then write the program table.", solution: [
        "Take the two functions as products. $G_1$ owns two terms that never mention $z$ ($xy'$ and $x'y$). $G_0$ owns two that never mention $x$ ($yz'$ and $y'z$).",
        "So translate each product into the program-table ritual, with inputs marked 1, 0, −. $xy'$ wants $x = 1$, $y = 0$, no opinion on $z$: row $10-$. $x'y$ wants $x = 0$, $y = 1$: row $01-$. $y'z$ wants $y = 0$, $z = 1$, $x$ free: row $-01$. $yz'$ wants $y = 1$, $z = 0$: row $-10$.",
        "Now count the AND plane honestly. Four distinct rows — $10-$, $01-$, $-01$, $-10$ — serve both outputs from ONE shared plane. $G_1$'s OR taps the first two (the z-free rows). $G_0$'s OR taps the last two (the x-free rows). Private terms would buy four per output — eight for the pair. The shared plane holds exactly four, engine-verified in agreement with the pair on all 8 rows.",
        'Check the sharing limit on the same fabric. The parity bit $P$ from the same census is the checkerboard: $P$ and $P′$ each need 4 unshared product terms, none reusable with $G_1$ or $G_0$. Sharing is a discount the functions must earn, not a virtue the fabric gives away.',
        'Hence the program table is four rows — $10-$ ; $01-$ ; $-01$ ; $-10$ — with outputs T/T. That is the entire design artifact; no gate schematic is drawn. And it fits the catalogue\'s 82S100 census (16 inputs × 48 product terms × 8 outputs) with 44 terms to spare.',
      ], answer: 'Exactly 4 shared product terms — rows 10- ; 01- ; -01 ; -10, outputs T/T — inside one AND plane serving both $G_1$ and $G_0$.' },
      { q: 'R9 (5.5). Read the three routes of the carry expansion $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ and say what each term means.', figures: [{ caption: 'The carry-expansion tree for $C_2$: route 1 — a carry generated at position 1, the term $G_1$, no walk needed; route 2 — generated at 0 and walked through 1, $P_1G_0$; route 3 — carried in from $C_0$ and walked through both positions, $P_1P_0C_0$; the three routes OR-joined into $C_2$.', svg: dld5RC2TreeSvg() }], solution: [
        'Take the recurrence each stage obeys: $C_{i+1} = G_i + P_iC_i$. A stage emits a carry either because it generated one ($G_i$, both operand bits high) or because it propagated one that arrived ($P_i$, exactly one operand bit high).',
        'So expand position 1 once: $C_2 = G_1 + P_1C_1$. Then substitute the stage-0 expansion $C_1 = G_0 + P_0C_0$ and distribute: $C_2 = G_1 + P_1G_0 + P_1P_0C_0$. No earlier carry survives as a middleman.',
        'Now read the three terms as three routes. Born at 1: $G_1$ — the carry never walks. Born at 0 and walked one stage: $P_1G_0$ — position 0 generates, position 1 propagates. Or carried in from outside and walked twice: $P_1P_0C_0$ — both positions propagate the stranger. Every term is a route, and every route is a term.',
        'Check the census. The engine verified the expansion faithful on all 32 witness rows over $(a_1a_0, b_1b_0, C_0)$. Each route can fire alone: $10 + 10$ lights $G_1$; $11 + 01$ lights $P_1G_0$; $10 + 01$ with $C_0 = 1$ lights $P_1P_0C_0$. Three different sums, all equal to 4 — the carry into position 2.',
        'Hence the OR of the three routes computes $C_2$ flat — two gate levels behind the generate/propagate layer. The same substitution grows $C_3$ and $C_4$: each new position adds its own generate term and one propagate literal to every older route.',
      ], answer: '$C_2 = G_1 + P_1G_0 + P_1P_0C_0$: generated at 1; or generated at 0 and propagated once; or carried in and propagated twice — faithful on 32/32 rows.' },
      { q: 'R10 (5.5). Print the unit\'s package census and state the two-currency cost law that prices it.', solution: [
        'Take the census as shipped — seven parts. 74283: the 4-bit full adder. 74138: the 3-to-8 decoder. 74148: the 8-to-3 priority encoder. The 74157-class: quadruple 2-to-1 mux. 7485: the 4-bit comparator with cascade inputs. 82S83: the one-package BCD adder with the look-ahead inside. And 82S100: the PLA at 16 inputs × 48 product terms × 8 outputs.',
        'So read the census as the unit\'s arc in silicon. 5.1\'s decoder and priority encoder: 74138, 74148. 5.2\'s select bank: the 74157-class quad. 5.3\'s judgement pair: 7485, 82S83. 5.5\'s adder: 74283. 5.4\'s programmable fabric: 82S100.',
        'Now the cost law. Once several gates share one package, the price stops being the gate count. It becomes two currencies: the number and type of packages you buy, plus the external wires running between them. The factory\'s internal wiring is already paid for.',
        'Check the law against two builds. Chapter 4\'s hand-built ripple scattered its full adders across small packages, with a paid external wire per gate-to-gate hop. One 74283 collapses the whole chain into a single purchase. And the three-block BCD composition — engine-verified on 200/200 rows — sells as the single 82S83.',
        'Hence price a build in packages plus wires, never raw gates. Internal logic is the factory\'s currency: it spends gates freely to save you a package. Pins, board space and assembly bill by the wire. That is the two-currency honesty that closes the unit.',
      ], answer: 'Seven parts (74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100); cost = packages + external wires — internal gates are pre-paid inside the package.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson5R: Lesson = {
  id: 'dld-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: ['the unit census: five seats, five engine-verified flagships', 'the concept map: the decoder headwater, the XNOR bloodline, the package compositions', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: two forgettables against two keepers', 'the doorstep to sequential logic: circuits that remember'],
  objectives: ['say the unit census from memory and match each flagship to its engine verdict', 'walk the concept map edge by edge and name what each bridge carries', 'take the ten-question self-test cold, then grade yourself against the pinned witnesses', 'plan the week: drill the residual method and the BCD traces, keep the censuses'],
  prerequisites: ['dld-decoders-encoders', 'dld-multiplexers-data-selector', 'dld-magnitude-comparators-decimal-adders', 'dld-rom-pla-logic-as-memory', 'dld-combinational-ics'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks5Ra, ...blocks5Rb, ...blocks5Rc],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'msi-and-lsi-blocks',
  title: 'Combinational MSI and LSI Blocks',
  summary:
    'Meet the boxes real machines are built from. Decoders and encoders: one light comes on, and the picture runs backwards for the trip home. Multiplexers: many wires whisper, one chosen wire speaks — and the same selector can act out any function. Magnitude comparators judge which number is bigger, MSB-first. Adders do the arithmetic in binary and in tens (the decimal patch adds six). And ROM and PLA turn the truth table itself into the part: logic as memory.',
  status: 'complete',
  lessons: [
    lesson51,
  lesson52,
  lesson53,
  lesson54,
  lesson55,
  lesson5R,
  ],
  plannedLessons: [

  ],
}
