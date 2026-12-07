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
import type { Block } from '../../../src/data/library/types'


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
  { kind: 'heading', text: 'What unit 5 was: from hand-built circuits to catalogue parts' },
  { kind: 'para', text: 'Step back from the five lessons and say, in one breath, what they built. Unit 5 took the combinational circuits you had been drawing gate by gate since chapter 2 and turned them into **catalogue parts** — integrated packages you can now buy by number, whose interiors you understand well enough to use without ever re-drawing them. Seat 5.1 built the **decoders** that announce minterms and the **encoders**, plain and priority, that compress requests back into addresses; seat 5.2 built the **multiplexers**, the data selectors that steer one of many lines to a single output; seat 5.3 built the **magnitude comparators** that judge two words and the **decimal adders** that sum in BCD under the correction rule $C = K + Z_8Z_4 + Z_8Z_2$; seat 5.4 built the **logic-as-memory fabric**, the ROM storing whole truth tables as addressable words and the PLA storing them as shared product terms; and seat 5.5 closed the ledger with the **package census** and the **parallel-adder economics**, proving the carry look-ahead adder equivalent to the ripple chain it replaces. That is the whole unit in one sentence: the hand-built circuits of chapter 4 have become catalogue parts.' },
  { kind: 'para', text: 'Be honest about where the unit sits in the book’s larger argument, because its meaning depends on that position. Chapter 3 handed you the simplification tools — the map readings of 3.1 and 3.2, the don’t-care discipline of 3.4 — and chapter 4 spent them, gate by gate, through the six-step design procedure of 4.1, the full adder and ripple chain of 4.2, and the BCD-to-excess-3 converter of 4.4. Unit 5 industrialised that labour. No new algebra appears anywhere in the unit: the same minterms of 2.3, the same maps, the same XOR and XNOR archetypes that 4.5 counted — only mass-produced. The decoder turns the one-hot law into a purchasable object; the ROM turns an entire truth table into a purchasable object; the census of 5.5 prices them all. Chapter 4 asked whether you could design these circuits; unit 5 asks why you would ever build them by hand again. And the story deliberately does not end here: chapter 6 adds the one faculty no part in this unit owns — memory. Every circuit you met in unit 5 is combinational, and a combinational circuit forgets the instant its inputs change; sequential logic is the repair.' },
  { kind: 'para', text: 'Know how to use a review lesson, because the obvious way to use one is the useless way. Re-reading is not studying: the eyes glide across familiar sentences and report fluency to a brain that has retained almost nothing. Re-derivation is studying. Every section that follows therefore rebuilds a witness you have already met — a one-hot census, a data word, a decimal trace — and expects you to produce the next line before you read it, from a remembered seed rather than from the page. The self-test that closes this lesson is the unit’s honest mirror: ten questions in three tiers, every answer pinned to one of the flagship witnesses in the census below, so that a wrong answer does not say “study more” but names the exact seat and the exact idea to re-open. Treat the census table as the revision sheet and the self-test as the mock examination; between them they cover the unit completely, and neither of them is kind to memory alone.' },
  { kind: 'terms', items: [
    { term: 'decoder', def: 'The part that turns an $n$-bit address into $2^n$ outputs with exactly one high — the one-hot law $D_i = m_i$, engine-verified on 8/8 rows of the 3-to-8 flagship.' },
    { term: 'priority encoder', def: 'The part that runs the decoder backwards, compressing a request into its binary index — and, when several requests arrive at once, awards the answer to the highest index and announces the swallow with its valid bit.' },
    { term: 'multiplexer', def: 'The data selector: $n$ select lines address $2^n$ data lines and connect exactly one to the output — structurally a decoder with the OR gate already wired in.' },
    { term: 'magnitude comparator', def: 'The part that pronounces exactly one of G, E or L on two words — on 256/256 pairs of the 4-bit flagship — with each equality bit an XNOR of the two operand bits.' },
    { term: 'ROM and PLA', def: 'Logic stored as fabric: the ROM holds whole truth-table words behind an address decoder; the PLA holds product terms and shares them between outputs.' },
    { term: 'carry look-ahead adder', def: 'The parallel adder that computes carries from generate and propagate signals — $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ — instead of waiting for the ripple, with identical behaviour on 256/256 pairs.' },
  ] },
  { kind: 'heading', text: 'The unit census: five seats, five flagships' },
  { kind: 'para', text: 'A census counts what actually shipped, not what was promised. Each seat of this unit delivered one **flagship witness** — a fully worked construction whose every row was re-checked by the pins engine, the verification harness that runs each circuit across its whole input set and reports the score. Those scores are the unit’s honest grades. The table below is the complete ledger: five seats, five one-sentence contributions, five flagship witnesses with their engine verdicts, and — in the last column — what each one means for the GATE examination’s Digital Logic section, which draws its combinational-MSI questions from precisely these constructions. Read the seat column top to bottom and you re-walk the unit in teaching order; read the flagship column top to bottom and you hold, in five lines, every number this review will re-derive.' },
  { kind: 'table', caption: 'The unit census: five seats, five contributions, five engine-verified flagship witnesses — every entry a pinned number.', head: ['Seat', 'Contribution in one sentence', 'Flagship witness (engine verdict)', 'GATE relevance'], rows: [
    ['5.1 — decoders, encoders', 'Generates every minterm, one-hot, and compresses requests back by priority.', 'The 3-to-8 one-hot census $D_i = m_i$ on 8/8 rows (input 101 → the word 00000100, $D_5$ high); the ten BCD-to-decimal covers, minimized to 30 literals against 40.', 'Decoder-plus-OR realizations — the full adder as one decoder + two ORs (Sum {1,2,4,7}, Carry {3,5,6,7}) — and the priority encoder’s ambiguity.'],
    ['5.2 — multiplexers', 'Steers one of $2^n$ data lines to the output; realizes any function of the select variables.', 'The 8-to-1 data word $[1,1,0,1,0,0,1,0]$ for $\\Sigma m(0,1,3,6)$; the same function squeezed onto a 4-to-1 as the residual lines $[1, z, 0, z\']$ on selects $(x, y)$.', 'The mux realization of a truth table and the residual shrink — this unit’s most-loved drill on the paper.'],
    ['5.3 — comparators, BCD adders', 'Pronounces G, E or L on two words; adds digit-wise in BCD under the correction rule $C = K + Z_8Z_4 + Z_8Z_2$.', 'Exactly one of G/E/L on 256/256 input pairs; the BCD trace $47+35 = 82$ — units $7+5$ corrects to digit 2 carry 1, tens $4+3+1 = 8$.', 'The correction traces (raw $7+5$ corrects to digit 2; raw $9+8$ corrects to digit 7) and multi-digit sums.'],
    ['5.4 — ROM, PLA', 'Stores logic as fabric: addressable truth-table words, or product terms shared between outputs.', 'The eight-word ROM census $000 \\to 0000 \\ldots 111 \\to 1001$ — the data outputs are the Gray code of the address on all 8 words; the $(G_1, G_0)$ PLA pair sharing exactly 4 product terms.', 'Code-converter ROMs and PLA program tables — which product terms can be shared, and which cannot.'],
    ['5.5 — packages, parallel adder', 'Prices the catalogue and buys speed: the look-ahead expansion replaces the ripple’s wait.', 'The look-ahead $\\equiv$ ripple identity on 256/256 pairs, with $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ on 32/32 witness rows; the 3-block BCD composition on 200/200.', 'The carry expansion and the package census: 74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100.'],
  ] },
  { kind: 'para', text: 'Read the census as a story and the first thing to notice is a headwater: seat 5.1 feeds every other row. The multiplexer of 5.2 is, structurally, a decoder with the OR gate already wired in — its AND bank generates the select variables’ minterms, and the data word simply decides which of them join the sum, exactly the construction 5.1 assembled by hand from a decoder, taps and an external OR. The ROM of 5.4 opens with an address decoder for the same reason: a stored word is a minterm that has been given something to carry. Even 5.1’s own second flagship — the full adder as one decoder plus two OR gates, Sum over taps {1,2,4,7} and Carry over {3,5,6,7} — is a decoder feeding an OR bank. And the guarantee beneath all of it is the one-hot census itself: $D_i = m_i$ on 8/8 rows, with the one-cold mirror word 11111011 on input 101 as the same part read NAND-style — chapter 2’s universality promise, kept in silicon.' },
  { kind: 'para', text: 'The second thread is blood rather than plumbing: the XNOR. A comparator’s equality bit for one position is the XNOR of the two operand bits — equal inputs light it, unequal inputs extinguish it — and the identity flagship, exactly one of G, E, L on all 256 input pairs, is that equality fabric cascaded across four positions and finished with a magnitude verdict. The ROM table of 5.4 is woven from the same thread: on all 8 words its data outputs are the Gray code of the address, a Gray bit being the XOR of adjacent address bits, with the parity bit closing each word — chapter 1’s codes returning as hardware. This is why the concept map of the next section draws seats 5.3 and 5.4 as direct neighbours: the comparator and the code-converter are two costumes worn by one archetype, the XOR/XNOR family that 4.5’s census first taught you to count.' },
  { kind: 'para', text: 'The third thread is the book’s oldest archetype cashing out. Chapter 4 built the full adder by hand in 4.2 and chained four of them into the ripple; seat 5.5 re-read that same chain as a purchasable object and then bought speed with it: the carry look-ahead expansion computes carries from generate and propagate signals — $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, verified on 32/32 witness rows — instead of waiting for them to ripple down, and the engine confirms the purchase changes nothing that matters: look-ahead ≡ ripple on all 256 input pairs. The economics then finish the census. The BCD adder that 5.3 built block by block is re-read by 5.5 as a 3-block composition, faithful on 200/200 samples; and the package census prices the whole unit at once — 74283 for the ripple, 7485 for the comparator, 82S83 for the decimal adder, 82S100 for the PLA, with 74138, 74148 and the 74157-class covering the decoder, the encoder and the mux. The adder you once drew gate by gate is now a line item.' },
  { kind: 'callout', tone: 'exam', title: 'Exam note — the census is the revision sheet', text: 'Carry the census table, not five full lessons, into your revision week. The GATE Digital Logic section does not examine part numbers; it examines the constructions behind them, and two of this unit’s constructions — the multiplexer residual method and the BCD correction trace — supply the questions candidates most often miss, because both look mechanical and both hide exactly one step that is not. Every number in the table is engine-verified, which makes it a safe target for self-testing: re-derive a witness from its seed, then compare. If your re-derived data word differs from $[1,1,0,1,0,0,1,0]$ in a single position, you have not failed the unit — you have located, to the seat and to the row, the exact thing to re-open. That is what a census is for.' },
  { kind: 'example', title: 'Illustration 1. The census walkthrough: five seats, five flagships', steps: [
    "Take the 5.1 flagship: the 3-to-8 decoder. Feed it the address 101 and it drives exactly one output — the one-hot word 00000100 with $D_5$ high — and across the whole input set the census holds, $D_i = m_i(x,y,z)$ on 8/8 rows. Its encoder flagship runs the film backwards, and the engine's witness is the warning: with $D_2$ and $D_5$ both high the plain encoder answers 111, a word that spells 7 and means nothing under one-hot — which is exactly why the priority version exists, awarding the answer to the higher index and announcing the swallow with its valid bit.",
    "So, with minterms on tap, the 5.2 flagship writes a function as a data word. For $f = \\Sigma m(0,1,3,6)$ the 8-to-1 mux wants its data lines reading $[1,1,0,1,0,0,1,0]$ — a 1 stored exactly at indices 0, 1, 3 and 6, the truth table posted one bit per line. Squeeze the same function onto a 4-to-1 with selects $(x, y)$ and the residual lines appear: $[1, z, 0, z']$ — eight rows collapsed to four, with $z$ answering for the row-pair at selects 01 and $z'$ for the pair at 11.",
    "Now the 5.3 flagship pair. The 4-bit comparator pronounces exactly one of G, E, L on every input pair — 256/256 — so 11 against 7 reads G, 5 against 6 reads L, 9 against 9 reads E. Its decimal twin adds $47+35$ in BCD: the units stage computes $7+5$, the raw word 1100 trips the correction rule $C = K + Z_8Z_4 + Z_8Z_2$, and the stage emits digit 2 carry 1; the tens stage computes $4+3+1 = 8$; the display reads 82.",
    "Check the 5.4 flagship by reading its memory out loud. The ROM — 3 address lines, 8 words of 4 bits, 32 cells — answers address 000 with the word 0000 and address 111 with 1001, and on all 8 words the data outputs give the Gray code of the address with a parity bit. Its PLA twin programs $G_1 = xy' + x'y$ and $G_0 = yz' + y'z$, and the program table's four rows — 10-, 01-, -01 and -10 — are 4 shared product terms, the z-free pair serving $G_1$ and the x-free pair serving $G_0$; the parity outputs, by contrast, admit no reuse at all.",
    "Hence the census closes with 5.5, the seat that prices the other four. Its look-ahead adder is verified equivalent to the ripple on 256/256 input pairs, with the carry expansion checked on 32/32 witness rows; the BCD composition built from three decimal blocks is faithful on 200/200 samples; and the package census — 74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100 — is the entire unit on one shelf, priced and ready. Five seats, five flagships, one catalogue.",
  ], answer: 'The walkthrough re-derived each flagship from a single remembered seed — an address, a minterm list, an operand pair, a program table, a carry expansion — which is precisely the review method: five short re-derivations, each landing on its engine verdict, stand in for five full lessons.' },
  { kind: 'para', text: 'Notice what the walkthrough just did, because it is the method for everything that follows. Each flagship was re-derived from a single remembered seed — never from a re-read lesson — and each re-derivation was short because a bridge from another seat did the heavy lifting: the decoder inside the mux, the XNOR inside both the comparator and the ROM. The census also reads as one argument in five moves — generate (the decoder), steer (the mux), judge (the comparator), store (the ROM and PLA), buy (the census and the look-ahead) — and the concept map of the next section draws exactly those bridges, so you can see why each re-derivation was allowed to be short. Keep the table within reach: every later section of this review leans on it.' },
  { kind: 'list', items: [
    'Unit 5 industrialised chapter 4’s hand-built circuits into catalogue parts: decoders and encoders (5.1), multiplexers (5.2), comparators and BCD adders (5.3), ROM and PLA (5.4), and the package census with the carry look-ahead adder (5.5).',
    'Every seat’s flagship is engine-verified: the one-hot census $D_i = m_i$ on 8/8 rows; the data word $[1,1,0,1,0,0,1,0]$ with residuals $[1, z, 0, z\']$; the comparator identity on 256/256 pairs with the BCD trace $47+35 = 82$; the ROM census $000 \\to 0000 \\ldots 111 \\to 1001$ and the 4-term PLA pair $(G_1, G_0)$; the look-ahead ≡ ripple identity on 256/256 pairs and the 3-block BCD composition on 200/200.',
    'The census is one argument in five moves — generate, steer, judge, store, buy — with the decoder feeding everything and the XNOR shared by the comparator’s equality bits and the ROM’s Gray/parity fabric.',
    'A review lesson works by re-derivation, not re-reading: the census table is the seed sheet, and the closing self-test is the unit’s honest mirror.',
  ] },
]
