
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
