import type { Block } from '../../../src/data/library/types'

function dld92LadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<line x1="130" y1="64" x2="130" y2="436" stroke="${muted}" stroke-width="2"/>`
  s += `<line x1="560" y1="64" x2="560" y2="436" stroke="${muted}" stroke-width="2"/>`
  const rungs: { y: number; tag: string; name: string; sub: string; kind: string }[] = [
    { y: 84, tag: 'rung 4', name: 'FPGA', sub: 'LUT + flip-flop sea + routing + IO + RAM/DSP', kind: 'fpga' },
    { y: 178, tag: 'rung 3', name: 'CPLD', sub: 'macrocell blocks + programmable interconnect', kind: 'cpld' },
    { y: 272, tag: 'rung 2', name: 'PAL', sub: 'programmable AND, fixed OR — cheaper, faster', kind: 'pal' },
    { y: 366, tag: 'rung 1', name: 'PLA', sub: 'both planes programmable — one plane, many ORs', kind: 'pla' },
  ]
  for (const r of rungs) {
    s += `<rect x="130" y="${r.y}" width="430" height="64" rx="8" fill="${ink}" fill-opacity="0.03" stroke="${ink}" stroke-width="1.4"/>`
    s += `<text x="150" y="${r.y + 16}" font-size="11" fill="${muted}">${r.tag}</text>`
    s += `<text x="150" y="${r.y + 37}" font-size="15" font-weight="600" fill="${ink}">${r.name}</text>`
    s += `<text x="150" y="${r.y + 53}" font-size="11" fill="${muted}">${r.sub}</text>`
    if (r.kind === 'pla') {
      for (const c of [
        { x: 424, t: 'AND' },
        { x: 490, t: 'OR' },
      ]) {
        s += `<rect x="${c.x}" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
        s += `<text x="${c.x + 29}" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">${c.t}</text>`
      }
    } else if (r.kind === 'pal') {
      s += `<rect x="424" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
      s += `<text x="453" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">AND</text>`
      s += `<rect x="490" y="${r.y + 20}" width="58" height="26" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"/>`
      s += `<text x="519" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${muted}">fixed OR</text>`
    } else if (r.kind === 'cpld') {
      for (let i = 0; i < 3; i++) {
        s += `<rect x="${428 + 22 * i}" y="${r.y + 16}" width="16" height="16" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"/>`
      }
      s += `<rect x="424" y="${r.y + 42}" width="118" height="8" rx="2" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="1"/>`
    } else {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 2; k++) {
          const tx = 430 + 20 * j
          const ty = r.y + 12 + 20 * k
          s += `<rect x="${tx}" y="${ty}" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
          s += `<rect x="${tx}" y="${ty}" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
          s += `<rect x="${tx + 3}" y="${ty + 9}" width="10" height="5" fill="none" stroke="${ink}" stroke-width="1"/>`
        }
      }
    }
  }
  s += `<line x1="76" y1="400" x2="76" y2="92" stroke="${accent2}" stroke-width="1.6"/>`
  s += `<polygon points="70,96 82,96 76,84" fill="${accent2}"/>`
  s += `<text transform="rotate(-90 60 245)" x="60" y="245" text-anchor="middle" font-size="12" fill="${accent2}">the programmable element generalises</text>`
  s += `<line x1="650" y1="400" x2="650" y2="92" stroke="${accent}" stroke-width="1.6"/>`
  s += `<polygon points="644,96 656,96 650,84" fill="${accent}"/>`
  s += `<text transform="rotate(-90 636 245)" x="636" y="245" text-anchor="middle" font-size="12" fill="${accent}">logic per chip grows</text>`
  s += `<text x="360" y="456" text-anchor="middle" font-size="11.5" fill="${muted}">all four rungs still ship — the ladder is a trade, not a timeline</text>`
  return `<svg viewBox="0 0 720 470" role="img" aria-label="The programmable ladder from PLA to FPGA with each rung's programmable element highlighted"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92FracturableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The fracturable pair — two 4-LUTs and a steering mux cover any 5-input function</text>`
  const ins = ['a', 'b', 'c', 'd']
  for (let i = 0; i < 4; i++) {
    const y = 100 + 20 * i
    s += `<text x="68" y="${y + 4}" font-size="12" fill="${ink}">${ins[i]}</text>`
    s += `<circle cx="92" cy="${y}" r="3" fill="${ink}"/>`
    s += `<line x1="95" y1="${y}" x2="150" y2="${y}" stroke="${muted}" stroke-width="1.2"/>`
  }
  s += `<line x1="150" y1="100" x2="150" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="124" x2="210" y2="124" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="244" x2="210" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<text x="180" y="114" text-anchor="middle" font-size="11.5" fill="${ink}">a b c d</text>`
  const luts = [
    { y: 96, sub: 'F0 = F(a,b,c,d,0)' },
    { y: 216, sub: 'F1 = F(a,b,c,d,1)' },
  ]
  for (const l of luts) {
    s += `<rect x="210" y="${l.y}" width="140" height="56" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"/>`
    s += `<text x="280" y="${l.y + 22}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">4-LUT — 16 bits</text>`
    s += `<text x="280" y="${l.y + 42}" text-anchor="middle" font-size="11" fill="${muted}">${l.sub}</text>`
  }
  s += `<polyline points="350,124 412,124 412,170 440,170" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polyline points="350,244 412,244 412,198 440,198" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<rect x="440" y="156" width="80" height="56" rx="6" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.5"/>`
  s += `<text x="480" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">2:1 MUX</text>`
  s += `<text x="480" y="200" text-anchor="middle" font-size="11" fill="${muted}">steered by e</text>`
  s += `<text x="68" y="304" font-size="12" fill="${ink}">e</text>`
  s += `<circle cx="92" cy="300" r="3" fill="${ink}"/>`
  s += `<line x1="95" y1="300" x2="480" y2="300" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="480" y1="300" x2="480" y2="222" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="474,222 486,222 480,212" fill="${muted}"/>`
  s += `<text x="250" y="290" font-size="11.5" fill="${muted}">e — the steering input</text>`
  s += `<line x1="520" y1="184" x2="588" y2="184" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="588,180 588,188 598,184" fill="${muted}"/>`
  s += `<text x="612" y="189" font-size="13.5" font-weight="600" fill="${ink}">F</text>`
  s += `<text x="68" y="348" font-size="12" fill="${ink}">Shannon expansion on the fifth input: F = e′·F0 + e·F1</text>`
  s += `<text x="68" y="372" font-size="11.5" fill="${muted}">the pair spends 32 configuration bits — the count a true 5-LUT needs; a 6-LUT re-slices its 64 bits the same way</text>`
  return `<svg viewBox="0 0 720 400" role="img" aria-label="Two four-input LUTs feeding a two-to-one mux steered by the fifth input"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92b: Block[] = [
  {
    kind: 'heading',
    text: 'The PAL rung: programmable AND, fixed OR',
  },
  {
    kind: 'para',
    text: 'The PAL keeps the PLA’s first grid and deletes the second one’s freedom. The AND plane remains a sea of programmable crossings, but each output’s OR gate is now wired at manufacture to a fixed allotment of product lines — the metal, not a fuse map, decides which terms each output may ever see. One plane to program instead of two; shorter wires; a smaller die. The PAL is cheaper and faster than the PLA it economises, and for a very large class of functions nobody misses what was deleted. The name says it precisely: a programmable array logic part is an array whose logic is half bought, half poured.',
  },
  {
    kind: 'para',
    text: 'The census of our flagship pair shows exactly what was lost. On a PAL, F1 gets its own slots and F2 gets its own — two and two, four slots in all, and the pair fits with every slot used. But the fit is brittle. Suppose F2 grew a third product term while F1 still needed only one: the fixed allotment is helpless, because F2’s extra term has nowhere to go while F1’s unused capacity sits stranded on the wrong output. The PLA shrugs at the same change — the shared plane holds the union of terms, so the growth lands in the fifth column, which is precisely why the honest census bought it. Product terms are not shared across outputs on a PAL; that single sentence is the whole trade.',
  },
  {
    kind: 'table',
    caption: 'The PLA–PAL trade, stated once.',
    head: ['The question', 'PLA', 'PAL'],
    rows: [
      ['What is programmable?', 'the AND plane and the OR plane', 'the AND plane only — the OR wiring is fixed at manufacture'],
      ['Product-term sharing?', 'yes — one shared plane serves every output', 'no — each output sees only its allotted slots'],
      ['Path speed', 'two programmed planes in series — the slower rung', 'one programmed plane, shorter wires — faster'],
      ['Cost per function', 'two fuse arrays — dearer silicon', 'one fuse array — cheaper'],
      ['Where it wins', 'wide two-level logic whose outputs share terms', 'fixed-shape sums of products, cheap and fast at volume'],
    ],
  },
  {
    kind: 'para',
    text: 'One refinement kept the PAL idea alive through generations of parts: make the macrocell programmable. The output cell — the OR tap, an optional flip-flop, a polarity choice, and a feedback path back into the AND plane — became itself a small configuration word, and the blown fuse became an electrically erasable stored charge, so the part could be reprogrammed instead of thrown away. Generic array logic, the GAL, is remembered for exactly this move: not a new logic architecture, but a PAL whose output cell forgives you. The macrocell, born here, is the atom the next rung will copy by the dozen.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The macrocell borrows a register',
    text: 'The moment an optional flip-flop sits inside the output cell, 6.1’s device list becomes a catalogue of configuration choices: registered or combinational, true or complemented polarity, feedback from the pin or from the flop. Sequential design stops being a separate chip family. A counter’s next-state equations from 6.4 — one flip-flop per state bit, feedback wired through the plane — collapse onto one macrocell per bit, and the state machine of 6.3 becomes a routing decision rather than a board full of parts.',
  },
  {
    kind: 'heading',
    text: 'The CPLD rung: many PALs on one chip',
  },
  {
    kind: 'para',
    text: 'Scale the PAL idea past one output bank and you reach the third rung. A CPLD is several PAL-family macrocell blocks fabricated on one die, plus the new programmable thing: an interconnect that can wire any block’s output to any block’s inputs. Each block keeps its AND-OR speed and structure — the rung below is not discarded, it is replicated — and the interconnect adds the PLA’s old trick at a different level. Where the PLA shared product terms between OR gates, the CPLD shares whole functions between blocks, routing decoder outputs and state registers wherever the design wants them.',
  },
  {
    kind: 'para',
    text: "This is where the register earns its keep. A CPLD macrocell is a PAL slice with 6.1's flip-flop inside: the combinational cloud of 7.4's register-transfer view becomes the block's AND-OR plane, and the register becomes the macrocell's flop. A 3-bit up counter maps onto three macrocells exactly — 6.4's next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ are three sums of products, one per bit, and the interconnect closes the loop from each Q back into the planes. What 7.1 called a register, the CPLD calls a column of macrocells; the state machine that once needed a chip boundary now needs a routing choice.",
  },
  {
    kind: 'para',
    text: 'The honest verdict on the rung: CPLDs win at glue logic and wide fan-in decoding. A macrocell’s wide AND plane eats a wide address decoder in one pass, and the paths are short and predictable — 7.5’s budget arithmetic stays honest because the interconnect’s delays are few and known, which is also why 8.2’s hazard discipline remains tractable here. When a board needs a handful of interfaces glued, a bus decoded, a reset sequenced — logic that is wide, shallow and timing-critical — the CPLD is still the right rung, and it still ships in enormous volume.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The interconnect is the rung’s real invention',
    text: 'A CPLD is not “a bigger PAL” any more than a city is “a bigger house”. The blocks are deliberately small and fast; what is new is that every block output is also a routing resource — any output can feed any input across the die. The third rung is the first where the wires, not the gates, are the scarce resource the tools fight over. The FPGA rung will raise that fact to a whole discipline.',
  },
  {
    kind: 'heading',
    text: 'The FPGA rung: the LUT law',
  },
  {
    kind: 'para',
    text: 'The fourth rung changes the logic itself. A macrocell computes sums of products because its AND-OR structure cannot compute anything else; a look-up table computes whatever its memory says. The idea is 5.4’s ROM, shrunk to a single cell: a ROM holding an n-input function’s table has $2^n$ words, and a 4-input function needs 16 words — exactly the 16 configuration bits of a 4-LUT. The same sixteen words that were once a memory part are now one logic cell. State the law for every k and you have the arithmetic of the whole rung: the bits are the function, the silicon is bought, and the pouring is data.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: '\\text{configuration bits} = 2^{k}',
    note: 'a k-input LUT is a $2^k$-bit SRAM holding the truth table — a 2-LUT: 4 bits, a 4-LUT: 16 bits, a 6-LUT: 64 bits — read out by a mux tree of $2^k - 1$ two-input muxes steered by the inputs.',
  },
  {
    kind: 'derivation',
    title: 'Why the LUT law holds',
    statement:
      'A k-input LUT must hold any Boolean function of k inputs and present one selected bit of it at the output. Count what that takes, one resource at a time.',
    steps: [
      {
        label: 'Count the rows',
        formula: '2^{k}',
        explanation: 'A truth table of a k-input function has $2^k$ rows — one per input combination, as every K-map since chapter 3 has shown.',
      },
      {
        label: 'Store one bit per row',
        formula: '\\text{bits} = 2^{k}',
        explanation: 'Each row’s output value is a single bit, so the whole function is a $2^k$-bit column: 4 bits at k = 2, 16 at k = 4, 64 at k = 6.',
      },
      {
        label: 'Select the addressed row',
        formula: '2^{k} \\text{ to } 1',
        explanation: 'The inputs, read as a binary word, must pick one cell of that column — a $2^k$-to-1 selection, no more and no less.',
      },
      {
        label: 'Build the selector from pairs',
        formula: '2^{k} - 1 \\text{ muxes}',
        explanation: 'A binary tree of two-input muxes halves the candidates at each level: for k = 4 the stages hold 8, 4, 2 and 1 muxes, totalling 15 — the readout census.',
      },
    ],
    result:
      'A k-input LUT is $2^k$ configuration bits plus $2^k - 1$ two-input muxes: 4 bits and 3 muxes at k = 2, 16 and 15 at k = 4, 64 and 63 at k = 6. The cell count and the mux count differ by exactly one.',
  },
  {
    kind: 'figure',
    caption:
      'The anatomy of a 4-LUT. Sixteen SRAM cells hold the odd-parity column — one bit per truth-table row — and a tree of 8 + 4 + 2 + 1 = 15 two-input muxes, steered by A0, A1, A2 and A3, reads out the addressed cell. The success-coloured path traces the readout for the address 1011: cell c[11] is selected and the output settles at 1.',
    svg: dld92LutAnatomySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bit-count arithmetic on a 6-LUT',
    steps: [
      'Take a 6-LUT and apply the law: $2^6 = 64$ configuration bits, one per truth-table row, and $2^6 - 1 = 63$ two-input muxes to steer the readout — stages of 32, 16, 8, 4, 2 and 1.',
      'So the ladder of sizes reads: a 2-LUT holds 4 bits behind 3 muxes; a 4-LUT holds 16 behind 15; the 6-LUT holds 64 behind 63. The bit count doubles with each input; the mux count is always exactly one less than the cell count.',
      'Now price the other side — how many functions there are to hold. The census of Boolean functions counts $2^{2^k}$ of them: k = 2 gives 16, k = 3 gives 256, k = 4 gives 65,536, and each extra input squares the catalogue — $256 = 16^2$ and $65{,}536 = 256^2$.',
      'Check the imbalance, because it is the rung’s whole economy: adding an input doubles the bits a LUT must hold but squares the functions it might be asked to hold. At k = 4, the 16-bit column is one of 65,536 possible columns.',
      'Hence the LUT pays for generality in memory, not in gate structure: one cell design, reprogrammed, covers the entire catalogue one function at a time.',
    ],
    answer: 'A 6-LUT: 64 bits and 63 muxes; the 4-LUT’s 16 bits are one column out of 65,536.',
  },
  {
    kind: 'formula',
    name: 'The function census',
    latex: '2^{2^{k}}',
    note: 'Boolean functions of k inputs number $2^{2^k}$ — 16 at k = 2, 256 at k = 3, 65,536 at k = 4; a single 4-LUT can hold any one of them at a time.',
  },
  {
    kind: 'para',
    text: 'Watch the readout do 5.2’s mux law four times over. A 4-to-1 mux, its selects driven by two inputs and its data pins wired to constants, implements any function of two variables — sixteen functions from one wiring. The 4-LUT is the same construction with the ladder climbed: a 16-to-1 selection, built as a tree of fifteen 2-to-1 muxes, steered by all four inputs at once, with the constants promoted to a writable column of SRAM. Illustration 3 traces one address all the way through the anatomy figure, so the tree stops being a diagram and becomes a mechanism.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace one readout of the 4-LUT',
    steps: [
      'Take the anatomy figure’s column: the cells are loaded with the 4-input odd-parity function, $F = A_3 \\oplus A_2 \\oplus A_1 \\oplus A_0$, so cell c[i] holds 1 exactly when the binary spelling of i contains an odd number of 1s — the column reads 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0 from c[0] to c[15].',
      'So apply the word $A_3 A_2 A_1 A_0 = 1011$: read as a binary address it selects cell c[11], whose bit is 1 — three of the four inputs are high, an odd count.',
      'Now walk the tree of the figure: $A_0 = 1$ makes every leaf mux take its odd-numbered input, so the sixth leaf — the one serving c[10] and c[11] — passes c[11]’s 1; $A_1 = 1$ picks the second input of the third stage-2 mux, which that leaf feeds; $A_2 = 0$ takes the first input of the second stage-3 mux, the one our stage-2 mux feeds; and $A_3 = 1$ settles the final mux on its second input.',
      'Check: four steered choices — 1, 1, 0, 1 — walk the path c[11] → leaf 6 → stage-2 mux 3 → stage-3 mux 2 → the final mux → F, and the output is 1, the odd parity of three high inputs.',
      'Hence the census made visible: the tree is a 16-to-1 mux built from fifteen 2-to-1 muxes, and the inputs are its select lines — the mux law of 5.2, cascaded.',
    ],
    answer: 'F = 1 — the odd parity of 1011, delivered by four mux choices in sequence.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a k-LUT',
    lines: [
      { code: 'word ← the k inputs, most significant first', note: 'A3 A2 A1 A0 = 1011 spells the word eleven' },
      { code: 'cell ← SRAM[word]', note: 'the addressed configuration bit — c[11] above' },
      { code: 'level ← the leaf muxes', note: 'the widest stage, half the cell count' },
      { code: 'while the level holds more than one mux:', note: 'each pass halves the candidates' },
      { code: '  steer every mux by its input bit', note: 'A0 first at the leaves, the MSB at the final mux' },
      { code: '  level ← the muxes it feeds', note: '8 → 4 → 2 → 1 for the 4-LUT' },
      { code: 'return the last mux’s output', note: 'the selected cell’s bit, at F' },
    ],
    note: 'The 4-LUT walks 8 + 4 + 2 + 1 = 15 muxes; the 6-LUT walks 63. The loop runs k times, once per input.',
  },
  {
    kind: 'para',
    text: 'Sit with that census for a moment, because it is the philosophical hinge of the chapter. A 4-input function IS a 16-bit number — the column — and loading a LUT is nothing but writing that number into SRAM. There are 65,536 possible columns, and the fabric does not care which one arrives. The same cell is a NAND gate in the morning and a BCD decoder in the afternoon; reconfiguration is just rewriting a number. Lower rungs poured fuse choices; this rung pours the function itself, and the function has become small enough to fit in a register.',
  },
  {
    kind: 'para',
    text: "One more census closes the rung's arithmetic: the fracturable pair. Two 4-LUTs feeding one 2:1 mux, steered by a fifth input e, implement any 5-input function. The argument is Shannon's expansion — the mux law one last time — with the fifth input split out: $F = e'\\cdot F_0 + e\\cdot F_1$, where $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ are the two cofactors, each an ordinary 4-input function and so each at home in one 4-LUT. The pair spends $16 + 16 = 32$ bits — exactly what a true 5-LUT would hold — and a 6-LUT's 64 bits re-slice the same way into two 5-LUTs sharing one configuration memory: the standard 6-LUT-as-two-5-LUTs split that makes the part fracturable. One die, chosen by configuration: a single 6-input function, or two 5-input functions and a mux.",
  },
  {
    kind: 'para',
    text: "Wrap the LUT with its register and you have the fabric's atom, the basic logic element: a BLE is one LUT plus 6.1's D flip-flop, so every site can be combinational or registered, and the 7.1 register of old is now one configuration choice among thousands of neighbours. Around that atom grows the fabric itself — a sea of BLEs in a programmable routing grid, ringed by IO blocks, with block RAM and DSP slices waiting at the edges for the tables and multipliers that would smother a LUT sea. The census of what is programmable has quietly become everything: each LUT's bits, each flip-flop's use, every routing switch, every IO's direction.",
  },
  {
    kind: 'list',
    items: [
      'the BLE sea — one LUT plus one flip-flop per site, combinational or registered by choice;',
      'the programmable routing — wires and switch points between every neighbour, configured by the bitstream;',
      'the IO blocks — pads whose direction and standard are configuration, not solder;',
      'block RAM — memory columns for the tables and buffers that would drown a LUT sea;',
      'DSP slices — hard arithmetic beside the sea for the multipliers LUTs do badly.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'The FPGA fabric census. A sea of BLE tiles — each a LUT strip over a flip-flop — fills a grid of routing channels with switch points at the crossings, while IO blocks ring the die and block RAM and DSP slices wait at the edge of the sea. One routed net is drawn from tile to tile to show the channels at work.',
    svg: dld92FabricSvg(),
  },
  {
    kind: 'para',
    text: 'Notice what the fabric does to the design act itself. On the lower rungs you bought structure — a plane, a macrocell, an interconnect — and poured a fuse map into its gaps. On the fourth rung the structure is uniform and the function is a bitstream: a file of configuration bits, poured through the flow 9.3 will walk station by station, from HDL to placed-and-routed netlist. 9.1’s two readers return here in force: the simulator asks whether the HDL behaves, the synthesiser asks what it costs in LUTs, and both answers are priced in this section’s census — bits, muxes, cells. Even 8.2’s hazards have not left; they moved into the routing sea, where static timing analysis catches them at a scale no oscilloscope could.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Generality is not free',
    text: 'A 6-LUT spends 64 configuration bits and a six-level mux tree on a function a PAL might have finished with two product terms and one plane. The fabric’s answer is honest arithmetic: a BLE site is cheap because millions of them ship, and the mapping tools pack functions to fit — but the rung’s speed story is exactly this trade. It is why the wide decoder stayed a CPLD job, and why the ladder keeps all four rungs alive.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Look-up table (LUT)',
        def: 'a small SRAM of $2^k$ bits holding a k-input function’s truth table, read out by a mux tree steered by the inputs.',
      },
      {
        term: 'Readout tree',
        def: 'the $2^k - 1$ two-input muxes that select one configuration bit: 15 muxes for a 4-LUT, 63 for a 6-LUT.',
      },
      {
        term: 'Fracturable pair',
        def: 'two 4-LUTs and a steering 2:1 mux that together implement any 5-input function; a 6-LUT splits into two 5-LUTs the same way, sharing its 64 bits.',
      },
      {
        term: 'Basic logic element (BLE)',
        def: 'the fabric’s atom: one LUT plus a flip-flop, so each site is combinational or registered.',
      },
      {
        term: 'Fabric',
        def: 'the FPGA’s whole census: the BLE sea, the programmable routing, the IO blocks, block RAM and DSP slices.',
      },
      {
        term: 'Block RAM',
        def: 'dedicated memory on the fabric, used for tables and buffers too wide for LUTs.',
      },
    ],
  },
]
