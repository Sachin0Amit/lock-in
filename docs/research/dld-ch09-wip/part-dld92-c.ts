import type { Block } from '../../../src/data/library/types'

function dld92FabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  let s = ''
  s += `<rect x="70" y="60" width="600" height="340" rx="10" fill="none" stroke="${ink}" stroke-width="1.6"/>`
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The FPGA fabric — a sea of BLEs in a programmable routing grid</text>`
  s += `<text x="86" y="82" font-size="11.5" fill="${muted}">the FPGA die</text>`
  const pitch = 36
  for (let j = 0; j < 10; j++) {
    for (let k = 0; k < 7; k++) {
      const x = 100 + pitch * j
      const y = 100 + pitch * k
      s += `<rect x="${x}" y="${y}" width="24" height="24" rx="3" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1"/>`
      s += `<rect x="${x}" y="${y}" width="24" height="9" fill="${accent}" fill-opacity="0.28"/>`
      s += `<rect x="${x + 5}" y="${y + 13}" width="14" height="7" fill="none" stroke="${ink}" stroke-width="1"/>`
    }
  }
  for (let m = 0; m < 6; m++) {
    s += `<line x1="96" y1="${130 + pitch * m}" x2="452" y2="${130 + pitch * m}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    s += `<line x1="${130 + pitch * n}" y1="96" x2="${130 + pitch * n}" y2="344" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    for (let m = 0; m < 6; m++) {
      s += `<rect x="${127 + pitch * n}" y="${127 + pitch * m}" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
    }
  }
  s += `<polyline points="184,160 184,166 346,166 346,202 292,202 292,208" fill="none" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="184" cy="160" r="3" fill="${success}"/>`
  s += `<circle cx="292" cy="208" r="3" fill="${success}"/>`
  for (let k = 0; k < 6; k++) {
    const y = 110 + 38 * k
    for (const x of [74, 648]) {
      s += `<rect x="${x}" y="${y}" width="18" height="26" rx="3" fill="${ink}" fill-opacity="0.08" stroke="${ink}" stroke-width="1"/>`
      s += `<text x="${x + 9}" y="${y + 17}" text-anchor="middle" font-size="11" fill="${ink}">IO</text>`
    }
  }
  s += `<rect x="470" y="100" width="170" height="72" rx="6" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.5"/>`
  s += `<text x="555" y="134" text-anchor="middle" font-size="13" fill="${ink}">block RAM</text>`
  s += `<text x="555" y="156" text-anchor="middle" font-size="11" fill="${muted}">wide tables, buffers</text>`
  s += `<rect x="470" y="190" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="214" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="232" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<rect x="470" y="258" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="282" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="300" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<text x="274" y="374" text-anchor="middle" font-size="11.5" fill="${muted}">the BLE sea — each tile pairs a LUT strip with a flip-flop</text>`
  s += `<rect x="70" y="424" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
  s += `<rect x="70" y="424" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
  s += `<text x="94" y="436" font-size="11.5" fill="${muted}">BLE = LUT + flip-flop</text>`
  s += `<rect x="250" y="428" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
  s += `<text x="262" y="436" font-size="11.5" fill="${muted}">routing switch</text>`
  s += `<line x1="400" y1="432" x2="422" y2="432" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="400" cy="432" r="2.5" fill="${success}"/>`
  s += `<text x="428" y="436" font-size="11.5" fill="${muted}">one routed net</text>`
  return `<svg viewBox="0 0 700 480" role="img" aria-label="The FPGA fabric with a BLE sea, routing grid, IO blocks, block RAM and DSP slices"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92RungCompareSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">Two PLAs of the same rung — the banked flagship and the teaching array</text>`
  s += `<text x="68" y="58" font-size="12.5" fill="${ink}">the 82S100-class flagship — 16 × 48 × 8</text>`
  s += `<text x="420" y="58" font-size="12.5" fill="${ink}">our teaching array — 3 × 5 × 2</text>`
  s += `<rect x="110" y="88" width="93" height="212" fill="${accent}" fill-opacity="0.06"/>`
  s += `<rect x="250" y="88" width="63" height="212" fill="${accent2}" fill-opacity="0.06"/>`
  for (let i = 0; i < 32; i++) {
    s += `<line x1="${110 + 3 * i}" y1="88" x2="${110 + 3 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let j = 0; j < 48; j++) {
    s += `<line x1="96" y1="${88 + 4.5 * j}" x2="330" y2="${88 + 4.5 * j}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let i = 0; i < 8; i++) {
    s += `<line x1="${250 + 9 * i}" y1="88" x2="${250 + 9 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (const j of [0, 4, 9, 15, 22, 30, 41, 47]) {
    s += `<circle cx="${110 + 3 * (j % 16)}" cy="${88 + 4.5 * j}" r="2.4" fill="${accent}"/>`
  }
  s += `<line x1="226" y1="82" x2="226" y2="308" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`
  s += `<line x1="110" y1="78" x2="203" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="110" y1="74" x2="110" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="203" y1="74" x2="203" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="156" y="72" text-anchor="middle" font-size="11" fill="${muted}">32 rails</text>`
  s += `<line x1="250" y1="78" x2="313" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="250" y1="74" x2="250" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="313" y1="74" x2="313" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="281" y="72" text-anchor="middle" font-size="11" fill="${muted}">8 outputs</text>`
  s += `<text x="213" y="326" text-anchor="middle" font-size="11.5" fill="${ink}">AND plane: 32 rails × 48 lines = 1,536</text>`
  s += `<text x="275" y="346" text-anchor="middle" font-size="11.5" fill="${ink}">OR plane: 48 lines × 8 outputs = 384</text>`
  const rails: { x: number; t: string }[] = [
    { x: 430, t: 'A' },
    { x: 446, t: 'A′' },
    { x: 462, t: 'B' },
    { x: 478, t: 'B′' },
    { x: 494, t: 'C' },
    { x: 510, t: 'C′' },
  ]
  const pts: { y: number; label: string; dots: string[] }[] = [
    { y: 110, label: 'P1', dots: ['A', 'B'] },
    { y: 150, label: 'P2', dots: ['A′', 'C'] },
    { y: 190, label: 'P3', dots: ['A′'] },
    { y: 230, label: 'P4', dots: ['B′', 'C'] },
    { y: 270, label: 'P5', dots: [] },
  ]
  const outs: { x: number; t: string; sum: string[] }[] = [
    { x: 560, t: 'F1', sum: ['P1', 'P2'] },
    { x: 590, t: 'F2', sum: ['P3', 'P4'] },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="88" x2="${r.x}" y2="282" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${r.x}" y="80" text-anchor="middle" font-size="11" fill="${muted}">${r.t}</text>`
  }
  for (const p of pts) {
    const spare = p.dots.length === 0
    s += `<line x1="420" y1="${p.y}" x2="640" y2="${p.y}" stroke="${spare ? muted : ink}" stroke-width="1.4"${spare ? ' stroke-dasharray="4 3"' : ''}/>`
    s += `<text x="414" y="${p.y + 4}" text-anchor="end" font-size="11" fill="${spare ? muted : ink}">${p.label}</text>`
  }
  for (const r of rails) {
    for (const p of pts) {
      s += p.dots.includes(r.t)
        ? `<circle cx="${r.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${r.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  for (const o of outs) {
    s += `<line x1="${o.x}" y1="96" x2="${o.x}" y2="286" stroke="${muted}" stroke-width="1"/>`
    s += `<polygon points="${o.x - 4},286 ${o.x + 4},286 ${o.x},298" fill="${muted}"/>`
    s += `<text x="${o.x}" y="316" text-anchor="middle" font-size="11.5" fill="${ink}">${o.t}</text>`
  }
  for (const o of outs) {
    for (const p of pts) {
      s += o.sum.includes(p.label)
        ? `<circle cx="${o.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${o.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  s += `<text x="530" y="344" text-anchor="middle" font-size="11.5" fill="${ink}">6 rails × 5 lines = 30 sites</text>`
  s += `<text x="530" y="362" text-anchor="middle" font-size="11.5" fill="${ink}">5 lines × 2 ORs = 10 sites</text>`
  s += `<text x="530" y="380" text-anchor="middle" font-size="11.5" fill="${ink}">40 programmable sites in all</text>`
  s += `<text x="380" y="414" text-anchor="middle" font-size="11.5" fill="${muted}">same rung, two scales: 1,920 sites against 40 — the flagship carries 48 times the teaching array’s sites</text>`
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The 82S100 class sixteen by forty-eight by eight PLA beside the three by five by two teaching array"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The ladder census, and the honest close',
  },
  {
    kind: 'para',
    text: 'Four rungs, one question, and now one table. Set the architectures side by side and the ladder reads as a sequence of answers to “what is programmable?” — the PLA says both planes, the PAL says one, the CPLD says the wiring between blocks, the FPGA says the truth tables themselves. Keep the census rather than the folklore: it is the honest version of a hundred marketing slides, and every entry in it is a number or a claim this lesson has already earned.',
  },
  {
    kind: 'table',
    caption: 'The programmable ladder census — one row per rung.',
    head: ['Rung', 'Programmable element', 'Speed character', 'Density', 'Where it still wins'],
    rows: [
      [
        'PLA',
        'both planes — fuses in the AND and the OR grid',
        'two programmed planes in series; the general two-level rung',
        'low — tens of shared product lines',
        'wide two-level logic whose outputs share terms',
      ],
      [
        'PAL',
        'the AND plane only; the OR allotment is fixed metal',
        'one plane, short wires — cheaper and faster',
        'low',
        'fixed-shape sums of products at volume',
      ],
      [
        'CPLD',
        'macrocell blocks plus the interconnect between them',
        'fast, predictable paths — glue speed',
        'mid — many blocks on one die',
        'glue logic and wide fan-in decoding',
      ],
      [
        'FPGA',
        'LUT configuration bits, routing switches, IO and RAM/DSP choices',
        'a mux-tree readout on every path; density over raw speed',
        'high — a sea of BLEs',
        'big irregular designs; anything needing block RAM or DSP slices',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The honest footnotes matter more than the table. First, the ladder is not a timeline: all four rungs ship today, and a single board can carry three of them at once — an FPGA for the heavy logic, a CPLD beside it gluing and decoding, and a compact array part holding a fixed function where volume and price argue for it. Second, the rungs nest: the CPLD’s blocks are PAL-family macrocells; the FPGA’s BLEs are look-up tables wrapped with registers; even the 82S100’s census language — inputs, product terms, outputs — still sizes every datasheet in the family. Third, the trade is real in both directions: climb for scope, descend for speed and predictability. Nobody on this ladder is anybody else’s boss.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ladder is a trade, not a timeline',
    text: 'Do not read the four rungs as generations with winners. The PLA’s shared plane still wins when many outputs must share an expensive pool of product terms; the PAL still wins cheap, fast, fixed sums; the CPLD still wins wide decoding with predictable timing; the FPGA wins whenever the design outgrows all of the above. Choosing a rung is an engineering decision about what should be programmable — not an upgrade ritual.',
  },
  {
    kind: 'para',
    text: 'The ladder also closes the chapter’s opening promise. 9.1 gave you the HDL in which a function is described; this lesson gave you the fabric it will be poured into; 9.3 walks the pouring itself — the seven stations from HDL elaboration to bitstream — and prices the mapping arithmetic: how a full adder’s two equations become two 4-LUTs, how a carry chain’s depth is what the timing analyser walks, how 7.5’s budget becomes static analysis. Chapter 10 climbs one more level over exactly this fabric — the register-level machine — and computer organisation builds its whole data path from the LUTs and carry chains introduced here. Even 8.2’s hazards reappear, tamed: the fabric’s routed wires have delay, and the flow’s timing analysis is hazard discipline at industrial scale.',
  },
  {
    kind: 'para',
    text: 'So end where the lesson began: the chip is bought first, and the function arrives later, as data. On the bottom rung the data is a fuse map — dots on a program table, one per crossing, eleven of them for our flagship pair. On the top rung the data is the column — sixteen bits, one of 65,536, written into a cell that does not care which. Between those two rungs lies the whole idea of programmable logic: structure becomes a commodity, and the engineer’s product becomes the number that is poured in. That is why the census arithmetic — $2^k$ bits, $2^k - 1$ muxes, $2^{2^k}$ functions, 4, 16, 64 — is worth carrying in your head: it is the price list of the modern craft.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on the ladder',
    text: 'Two pieces of this lesson are repeat marks in the exam’s Digital Logic section. First, the LUT arithmetic: given k, produce $2^k$ bits and $2^k - 1$ readout muxes — and inverted, given 64 bits name k = 6; given 15 muxes name the four inputs. Second, the plane distinction: a PLA programs both planes and shares product terms, while a PAL programs only the AND plane and strands unused slots — the question usually hides in a sizing story like our flagship pair. Practise both until the census is reflex.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A 6-input LUT is configured by loading its SRAM cells. How many configuration bits does it hold, and how many two-input muxes steer its readout?',
        options: [
          '32 bits and 31 muxes',
          '48 bits and 47 muxes',
          '12 bits and 6 muxes',
          '64 bits and 63 muxes',
          '64 bits and 64 muxes',
        ],
        answer: 3,
        explain:
          'The LUT law gives $2^6 = 64$ bits — one per truth-table row — and the readout census gives $2^6 - 1 = 63$ two-input muxes, in stages of 32, 16, 8, 4, 2 and 1. “32 bits and 31 muxes” is the 5-LUT’s census, $2^5$ all the way down; “48 and 47” matches no LUT at all — 48 is the 82S100’s product-term count, not a power of two; “12 and 6” confuses bits with inputs; and “64 and 64” forgets that the tree needs one fewer mux than it has cells — the final mux consumes the last pair, leaving 63.',
      },
      {
        q: 'The teaching pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$ is poured into one PLA. How many distinct product terms must the shared AND plane actually provide?',
        options: [
          '2 — one per output',
          '3 — the term $A\'$ can stand in for $A\'\\cdot C$',
          '5 — the honest census size of the array',
          '4 — the terms $A\\cdot B$, $A\'\\cdot C$, $A\'$ and $B\'\\cdot C$',
          '6 — three terms per output',
        ],
        answer: 3,
        explain:
          'Each output needs two product terms, and all four are distinct: a shared plane reuses whole product lines, not fragments, so $A\'\\cdot C$ cannot double for $A\'$ — it is a narrower term with its own line. The union is therefore four, which exactly fills a four-line plane; the honest census then buys the fifth slot that makes the array a 3-input × 5-product-term × 2-output part. “2” invents one term per output; “3” is the trap of merging $A\'$ into $A\'\\cdot C$; “5” quotes the array’s size rather than the pair’s need; “6” double-counts both outputs.',
      },
      {
        q: 'How many two-input multiplexers read out a 4-LUT, and what steers them?',
        options: [
          '15 — the four inputs steer a tree of 8 + 4 + 2 + 1 muxes',
          '16 — one mux per SRAM cell',
          '4 — one mux per input, taken in sequence',
          '63 — the 6-LUT’s readout census',
          '31 — a 5-LUT’s readout census',
        ],
        answer: 0,
        explain:
          'The readout is a 16-to-1 selection, and a binary tree of two-input muxes that selects 1 of 16 needs $2^4 - 1 = 15$ muxes — stages of 8, 4, 2 and 1, steered by the four inputs one level at a time. “16” confuses cells with muxes: each cell is data, not a selector. “4” counts the steering inputs, not the muxes they steer. “63” and “31” are the readout censuses of the 6-LUT and a 5-LUT respectively — one and two sizes up the ladder from the part asked about.',
      },
      {
        q: 'Which sentence states the PAL’s trade exactly?',
        options: [
          'Both planes are programmable, and product terms are shared across outputs',
          'The AND plane is programmable and the OR plane is fixed, so each output sees only its allotted product terms',
          'The OR plane is programmable and the AND plane is fixed, so sums are poured but terms are wired',
          'Neither plane is programmable — only the wires between fixed macrocells are',
          'Both planes are programmable, but only one of them may be used at a time',
        ],
        answer: 1,
        explain:
          'The PAL is the PLA with the OR plane’s freedom deleted: you program the AND crossings while each output’s OR gate is wired at manufacture to a fixed allotment of product lines — cheaper and faster, but terms are not shared and unused slots on one output are stranded. Option 0 is the PLA, stated twice over. Option 2 inverts the rung: no shipped family fixes the AND plane and programs the OR. Option 3 describes no PLD — even the CPLD’s macrocell blocks keep programmable AND planes, and its new programmable piece is the interconnect. Option 4 is a fiction: “both planes programmable” is precisely what the PAL economises away.',
      },
      {
        q: 'Two 4-LUTs whose outputs feed a 2:1 mux steered by a fifth input e implement —',
        options: [
          'any 6-input function, because the two LUTs see six inputs between them',
          'only 5-input functions already written in sum-of-products form',
          'any 5-input function — load the two cofactors on e and let the mux choose',
          'exactly two independent 4-input functions and nothing else',
          'any 5-input function, but only when e is the last input to arrive',
        ],
        answer: 2,
        explain:
          'This is Shannon’s expansion wired up: $F = e\'\\cdot F_0 + e\\cdot F_1$ with $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ — two ordinary 4-input functions, each at home in one 4-LUT, chosen by the mux. The pair therefore covers any 5-input function using $16 + 16 = 32$ configuration bits, the same count a true 5-LUT needs. Option 0 is wrong because each LUT still sees only four inputs — the mux steers, it does not widen. Option 1 underrates the LUT, which holds any 4-input function, sum-of-products or not. Option 3 underrates the pair: two independent 4-input functions is what it does with the mux unused, not all it can do. Option 4 confuses an implementability fact with a timing preference — the split works whatever order the inputs arrive in.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The size ladder. For a 2-LUT, a 4-LUT and a 6-LUT, state (a) how many configuration bits each holds, and (b) how many two-input muxes steer each readout.',
            solution: [
              'Take the LUT law: a k-input LUT holds $2^k$ bits, so the three parts hold $2^2 = 4$, $2^4 = 16$ and $2^6 = 64$ bits.',
              'So the readout census gives $2^k - 1$ two-input muxes apiece: $4 - 1 = 3$, $16 - 1 = 15$ and $64 - 1 = 63$.',
              'Check the 4-LUT’s stages: 8 + 4 + 2 + 1 = 15 — exactly one fewer than its cells, as the tree law demands.',
              'Hence the ladder reads 4 bits / 3 muxes, 16 / 15, 64 / 63: the bit count doubles with each input, and the mux count trails it by exactly one.',
            ],
            answer: '4 bits and 3 muxes; 16 and 15; 64 and 63.',
          },
          {
            q: 'Name the rung. For each architecture — PLA, PAL, CPLD, FPGA — name the programmable element, the job it still wins, and where the register lives in each.',
            solution: [
              'Take the ladder from the bottom. The PLA programs both planes and shares its product terms across every output; it wins wide two-level logic with shared terms, and it has no register at all — the part is combinational, so state must live elsewhere.',
              'So the PAL programs only the AND plane, the OR allotment being fixed metal; it wins cheap, fast, fixed-shape sums of products, and the register enters as the macrocell’s optional flip-flop.',
              'Now the CPLD: whole PAL-family macrocell blocks plus a programmable interconnect wiring any output to any input; it wins glue logic and wide fan-in decoding, and every macrocell carries its own flip-flop — 6.1’s device as standard equipment.',
              'Check the FPGA: the programmable elements are the LUT configuration bits, the routing switches and the IO choices; it wins big, irregular, dense designs, and the flip-flop sits beside every LUT as the BLE’s second half.',
              'Hence the ladder in one breath: planes, one plane, blocks plus wiring, truth tables plus routing — and the register climbs from absent, to optional, to per-bit, to beside every cell.',
            ],
            answer: 'PLA — both planes; PAL — the AND plane; CPLD — macrocells plus interconnect; FPGA — LUT bits plus routing.',
            figures: [
              {
                caption:
                  'The programmable ladder, bottom rung to top. Each rung highlights what is bought blank and poured later: the PLA’s two fuse planes, the PAL’s one programmable plane beside its fixed OR, the CPLD’s macrocell blocks tied by a programmable interconnect bar, and the FPGA’s sea of LUT-plus-flip-flop tiles. The side arrows record the climb: the programmable element generalises and the logic per chip grows, rung by rung.',
                svg: dld92LadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Program the teaching PLA. For the pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$: (a) list the distinct product terms the shared AND plane must generate; (b) explain why the honest census is a 3-input × 5-product-term × 2-output array; (c) count the fuses actually programmed.',
            solution: [
              'Take each output as a sum of products: $F_1$ needs $A\\cdot B$ and $A\'\\cdot C$; $F_2$ needs $A\'$ and $B\'\\cdot C$ — two terms each.',
              'So collect the union: $A\\cdot B$, $A\'\\cdot C$, $A\'$, $B\'\\cdot C$ — four distinct terms, because the plane shares whole product lines, and $A\'\\cdot C$ can neither replace $A\'$ nor be replaced by it.',
              'Now size the plane: four lines exactly fill a four-line array with zero slack, so the honest census buys one spare column — the 3-input × 5-product-term × 2-output part, the fifth line left for growth.',
              'Check the fuse count against the fuse map: the AND plane dots are 2 + 2 + 1 + 2 = 7, and the OR plane takes 2 dots for $F_1$ plus 2 for $F_2$ — 4.',
              'Hence 7 + 4 = 11 programmed fuses: the pair pours in with the spare column still blank.',
            ],
            answer: 'Four distinct terms; a 3 × 5 × 2 array; 11 programmed fuses.',
          },
          {
            q: 'Price the banked flagship. The 82S100-class PLA offers 16 inputs × 48 product terms × 8 outputs. (a) How many true-and-complement rails cross its AND plane? (b) How many programmable fuse sites does each plane offer? (c) How does the total compare with the teaching array’s?',
            solution: [
              'Take the input structure: every one of the 16 inputs arrives in both polarities, so the AND plane is crossed by 16 × 2 = 32 rails.',
              'So the AND plane offers 32 rails × 48 product lines = 1,536 fuse sites — every crossing is a programmable choice.',
              'Now the OR plane: 48 product lines × 8 output gates = 384 sites.',
              'Check the total: 1,536 + 384 = 1,920 programmable sites on one die.',
              'Hence the comparison of the figure: the teaching array offers 6 rails × 5 lines = 30 AND sites and 5 lines × 2 ORs = 10 OR sites, 40 in all — so the flagship carries 1,920 / 40 = 48 times the teaching array’s programmable sites. Same rung, two scales.',
            ],
            answer: '32 rails; 1,536 AND-plane sites and 384 OR-plane sites; 1,920 in total — 48 times the teaching array.',
            figures: [
              {
                caption:
                  'Two members of the PLA rung. The 82S100-class flagship crosses 32 true-and-complement rails with 48 product lines and 8 output ORs — 1,536 AND-plane fuse sites and 384 OR-plane sites; the 3 × 5 × 2 teaching array offers 30 and 10, forty sites in all. Same rung, two scales: the flagship carries 48 times the teaching array’s programmable sites.',
                svg: dld92RungCompareSvg(),
              },
            ],
          },
          {
            q: 'The function census. (a) How many Boolean functions of four variables exist? (b) How many of them can one 4-LUT hold at once? (c) Give the census for two and three variables, and state the pattern each extra input carves.',
            solution: [
              'Take the shape of a function: a 4-variable function is a column of $2^4 = 16$ output bits, one per row of its truth table.',
              'So count the columns: each of the 16 bits is free, giving $2^{16} = 65{,}536$ functions of four variables — the census $2^{2^k}$ evaluated at k = 4.',
              'Now the LUT: it holds exactly one 16-bit column at a time, so one of the 65,536 — but any one of them, since reconfiguring the SRAM rewrites the column.',
              'Check the smaller rungs: k = 2 gives $2^{4} = 16$ functions, and k = 3 gives $2^{8} = 256$.',
              'Hence the pattern: each extra input doubles the column and squares the catalogue — 16, then 256, then 65,536 — while the LUT’s cost merely doubles its bits.',
            ],
            answer: '65,536 functions of four variables; the 4-LUT holds any one of them at a time; 16 at k = 2 and 256 at k = 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fracturable pair. (a) Show that two 4-LUTs plus a 2:1 mux steered by the fifth input implement any 5-input function. (b) Apply the construction to $F = v\\cdot w + x\\cdot y\\cdot z$, naming what each LUT holds. (c) Compare the pair’s configuration-bit count with a true 5-LUT’s, and with the 6-LUT’s fracturing.',
            solution: [
              'Take Shannon’s expansion on the fifth input: $F = z\'\\cdot F_0 + z\\cdot F_1$, where $F_0 = F(v,w,x,y,0)$ and $F_1 = F(v,w,x,y,1)$ are the two cofactors — each an ordinary 4-input function, so each fits one 4-LUT, and the mux steered by z chooses between them.',
              'So apply it to $F = v\\cdot w + x\\cdot y\\cdot z$: with z = 0 the z-term vanishes, giving $F_0 = v\\cdot w$; with z = 1 it is present, giving $F_1 = v\\cdot w + x\\cdot y$. Load LUT0 with the first and LUT1 with the second.',
              'Now check the bits: 16 per LUT, so the pair spends $16 + 16 = 32$ configuration bits — exactly the $2^5 = 32$ a true 5-LUT would need; no economy, but no waste either.',
              'Check the 6-LUT tie: the standard 6-LUT holds $2^6 = 64$ bits and fractures as two 5-LUTs sharing one configuration memory — the same split one size up, 64 bits re-sliced as two 32-bit tables.',
              'Hence any 5-input function is two loaded LUTs and one steering mux away — the census behind the fracturable part.',
            ],
            answer: 'F0 = v·w and F1 = v·w + x·y; 32 bits — the same count a true 5-LUT needs.',
            figures: [
              {
                caption:
                  'The fracturable pair. Inputs a, b, c, d fan out to two 4-LUTs loaded with the cofactors F0 = F(a,b,c,d,0) and F1 = F(a,b,c,d,1), and the fifth input e steers the 2:1 mux that selects between them. The pair spends 32 configuration bits — the same count a true 5-LUT needs — and the 6-LUT re-slices its 64 bits the same way.',
                svg: dld92FracturableSvg(),
              },
            ],
          },
          {
            q: 'Price the pair three ways. The flagship pair (both outputs are 3-input functions) is to be built (a) on the teaching PLA, (b) on a PAL whose two outputs get a fixed two product terms each, and (c) on an FPGA of 4-LUTs. Count the programmable resource each rung spends, and state the census lesson.',
            solution: [
              'Take the PLA: the pair needs four distinct product terms plus the honest spare — the 3-input × 5-product-term × 2-output array, with the union of terms held in one shared plane and growth landing anywhere it is needed.',
              'So the PAL: two slots per output fits exactly — 2 + 2 = 4 slots, every one used, zero slack. If $F_2$ grew a third term, the fixed allotment would strand $F_1$’s capacity, while the PLA’s fifth column absorbed the change without ceremony.',
              'Now the FPGA: $F_1$ and $F_2$ are functions of three inputs, and a 4-LUT holds any function of up to four — one LUT per output, so two LUTs and $16 + 16 = 32$ configuration bits, with no sum-of-products expansion required at all.',
              'Check the contrast: the planes count product terms — 4, plus the spare — while the fabric counts cells and bits — 2 LUTs, 32 bits. Different currencies for the same function.',
              'Hence the census lesson: rung choice is a pricing decision — the PLA sells shared terms, the PAL sells fixed speed, and the fabric sells generality by the bit.',
            ],
            answer: 'PLA: a 3 × 5 × 2 array; PAL: 4 slots with zero slack; FPGA: 2 LUTs and 32 bits.',
          },
        ],
      },
    ],
  },
]
