import type { Block } from '../../../src/data/library/types'

// part-dld3R-a.ts — CS RUN 21 swarm, seat 3.R 'Unit 3 Completion Review', chunk a.
// FIRST THIRD: the opening frame; the unit arc in one walk (with the concept-map
// figure); the skills ladder's rung one — the cyclic flagship F = Σ(0,1,2,5,6,7)
// recomputed cold as list → map → pairs → census → tied covers (Illustration 1) —
// and the recap terms. Every number below is pinned in pins-dld3.txt or derived
// from it in one step; no quiz, no exercises (they live in part c).

function dld3RConceptSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string): string => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
    const bx = x2 - 8 * ux, by = y2 - 8 * uy, px = -uy, py = ux
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="1.5"/>` +
      `<polygon points="${x2},${y2} ${bx + 3 * px},${by + 3 * py} ${bx - 3 * px},${by - 3 * py}" fill="${c}"/>`
  }
  const p: string[] = []
  // header
  p.push(T(14, 24, 'Unit 3 in one walk — four seats, one pipeline', ink, '700', 13.5, 'start'))
  p.push(T(676, 24, 'every link engine-pinned', success, '600', 12, 'end'))
  // supply pills (chapter 1 + 2 gifts), positioned above their customers
  const pills = [
    { x: 8, w: 130, label: 'CH 2.3 · Σ-lists' },
    { x: 300, w: 116, label: 'CH 2.2 · De Morgan' },
    { x: 424, w: 116, label: 'CH 2.4 · NAND univ.' },
    { x: 548, w: 120, label: 'CH 1.6 · BCD codes' },
  ]
  for (const s of pills) {
    p.push(`<rect x="${s.x}" y="46" width="${s.w}" height="30" rx="15" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"/>`)
    p.push(T(s.x + s.w / 2, 65, s.label, ink, '600', 11.5))
  }
  // down arrows with the law each carries
  p.push(arrow(73, 76, 73, 114, ink))
  p.push(T(81, 100, 'every map placement', muted, '600', 11, 'start'))
  p.push(arrow(358, 76, 392, 114, ink))
  p.push(T(350, 100, 'every re-wire', muted, '600', 11, 'end'))
  p.push(arrow(482, 76, 448, 114, ink))
  p.push(T(488, 100, 'two-level law', muted, '600', 11, 'start'))
  p.push(arrow(608, 76, 602, 114, ink))
  p.push(T(614, 100, 'never-occur', muted, '600', 11, 'start'))
  // the four seat boxes
  const seats = [
    { x: 14, tag: 'SEAT 3.1', title: 'The Map Method', kw: ['Gray wrap columns', 'pair·quad·octet law', 'cyclic flagship'] },
    { x: 190, tag: 'SEAT 3.2', title: 'Four Variables+', kw: ['corners form a quad', 'POS from the 0s', 'five-variable layers'] },
    { x: 366, tag: 'SEAT 3.3', title: 'NAND/NOR Wiring', kw: ['AND-OR → NAND-NAND', 'OR-AND → NOR-NOR', 'bubble push · AOI'] },
    { x: 542, tag: 'SEAT 3.4', title: "Don't-Cares + QM", kw: ['spend as 1 or as 0', 'the PI chart', 'forced minimum cover'] },
  ]
  for (const s of seats) {
    const cx = s.x + 59
    p.push(`<rect x="${s.x}" y="118" width="118" height="104" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.3"/>`)
    p.push(T(cx, 137, s.tag, accent, '700', 11))
    p.push(T(cx, 155, s.title, ink, '700', 12.5))
    for (let i = 0; i < 3; i++) p.push(T(cx, 174 + i * 16, s.kw[i], ink, '400', 11))
  }
  // between-seat arrows, one-line law labels in the gaps
  p.push(arrow(134, 170, 186, 170, ink))
  p.push(T(161, 162, 'scales up', muted, '600', 10.5))
  p.push(arrow(310, 170, 362, 170, ink))
  p.push(T(337, 162, 'POS → NOR', muted, '600', 10.5))
  p.push(arrow(486, 170, 538, 170, ink))
  p.push(T(513, 162, 'then QM', muted, '600', 10.5))
  // dashed return arc: 3.1's PIs come back as 3.4's chart rows
  p.push(`<path d="M 73 226 C 73 278, 470 278, 534 200" fill="none" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="7 4"/>`)
  p.push(`<circle cx="73" cy="226" r="3" fill="${accent2}"/>`)
  p.push(`<polygon points="538,198 535.2,206.1 530.6,202.3" fill="${accent2}"/>`)
  p.push(T(300, 284, "3.1's prime implicants return as 3.4's chart rows", accent2, '600', 12))
  // handoff arrow to the chapter-4 band
  p.push(arrow(601, 230, 601, 292, accent2))
  p.push(T(609, 256, 'minimal forms', muted, '600', 11, 'start'))
  p.push(T(609, 272, '→ ch.4 inputs', muted, '600', 11, 'start'))
  // the chapter-4 band
  p.push(`<rect x="14" y="296" width="662" height="40" rx="8" fill="${muted}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"/>`)
  p.push(T(345, 314, 'CHAPTER 4 · Combinational Logic Design — specification → truth table → simplification → circuit', ink, '600', 12.5))
  p.push(T(345, 330, "adders · code converters · multiplexers — built on this unit's minimal forms", ink, '400', 11.5))
  // footer
  p.push(T(14, 352, "Solid arrows carry each seat's gift; the dashed arc returns 3.1's PIs as chart rows; the band hands off to ch.4.", muted, '400', 11, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 362" role="img" aria-label="The Unit 3 concept map: supply pills rain down from earlier chapters — chapter 2.3 Sigma-lists onto every map placement, chapter 2.2 De Morgan and chapter 2.4 NAND universality converging on the wiring seat, chapter 1.6 BCD codes carrying the never-occur cells to seat 3.4; the four seat boxes chain left to right — seat 3.1 The Map Method with Gray wrap columns, the pair-quad-octet law and the cyclic flagship; seat 3.2 Four Variables Plus with the corners quad, POS from the zeros and five-variable layers; seat 3.3 NAND/NOR Wiring with AND-OR to NAND-NAND, OR-AND to NOR-NOR and bubble push with AOI; seat 3.4 Don't-Cares plus QM with spend-as-1-or-0, the PI chart and the forced minimum cover — the between-seat arrows read scales up, POS to NOR, then QM; a dashed arc returns 3.1's prime implicants as 3.4's chart rows; and a bottom band hands the minimal forms to chapter 4's design procedure: specification, truth table, simplification, circuit." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Ra: Block[] = [
  { kind: 'heading', text: '3.R Unit 3 Completion Review' },

  {
    kind: 'para',
    text: "Chapter 2 shipped a complete algebra — postulates, a theorem ladder, canonical forms, and the gate families that sell it as silicon — but its simplification craft still ran on pattern-spotting: absorption, the redundancy family, and consensus each fire only when a shape happens to be caught by the eye. Unit 3 turned that craft into an engineering discipline across four seats, and the whole unit compresses into one sentence: chapter 2 gave us the algebra, and chapter 3 taught us to see it (3.1 and 3.2), wire it (3.3), and spend its freedoms (3.4). The seeing came first — Karnaugh maps fold a truth table into Gray-coded geometry where merging minterms is a glance instead of a hunt. The wiring followed — De Morgan re-drew every minimal form as a one-gate-type network, NAND-NAND or NOR-NOR, gate for gate. The freedom came last — don't-care cells bought literals at a discount, and the tabulation method mechanized the whole search when the eye gave out.",
  },

  { kind: 'heading', text: 'The Unit Arc in One Walk' },

  {
    kind: 'para',
    text: "Seat 3.1 opened with the map's confession of purpose: algebraic minimization is, in Mano's own diagnosis, awkward because it lacks specific rules, and the map is the specific rule — a pictorial truth table whose columns run in Gray order 00, 01, 11, 10 so that adjacent cells differ in exactly one literal. On three variables the wraparound became law: column yz = 00 is adjacent to column yz = 10 because both carry y = 0, and the pinned readings proved it — the quad $\\Sigma(0,2,4,6)$ reads $z'$ precisely because those two outer columns join. The group-size law set the exchange rate: a pair drops a minterm's three literals to two, a quad to one, an octet to zero — the constant 1. Then came the seat's honest centerpiece, the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: six legal pairs, no quad anywhere, every 1 sitting in exactly two pairs, and therefore no essential prime implicant at all. Two tied covers — $x'y' + yz' + xz$ and $x'z' + y'z + xy$, six literals apiece — taught the lesson examinations love: the minimum need not be unique, and either cover ships.",
  },

  {
    kind: 'para',
    text: "Seat 3.2 scaled the seeing to sixteen cells and taught three geometrical facts that examinations never stop testing. First, the corners: rows and columns both wrap, so all four corner cells $\\{m_0, m_2, m_8, m_{10}\\}$ form one legal quad reading $y'w'$ — the single most-missed group on any paper. Second, the zeros: when the 0s are the sparser population, group them instead, read the complement, and cross one De Morgan bar — the POS witness $H$ fell to two 0-groups, $H' = x'y' + z'w$, and rose as $H = (x + y)(z + w')$ at four literals against the engine's eight-literal SOP of the ones. Third, the layers: a fifth variable splits the map into twin 16-cell layers, mirror-symmetric cells merge and drop the layer variable, and the witness $K_2 = z'w' + A'x'zw$ showed both halves of that law in one function. Each of these flagships deserves its own recomputation below, which is exactly what the skills ladder is for.",
  },

  {
    kind: 'para',
    text: "Seat 3.3 was the handshake between algebra and economics: since 2.4's census proved NAND and NOR universal, and since a board stocked with one gate type is cheaper to build, test, and lay out, the minimal forms of 3.1 and 3.2 deserved re-wiring rather than re-deriving. The two-level laws did the work — AND-OR becomes NAND-NAND and OR-AND becomes NOR-NOR, gate for gate, with De Morgan riding every bubble. The alternate graphic symbol made the nets readable — an AND shape with an output bubble draws the same gate as an OR shape with input bubbles, because $(ab)' = a' + b'$ holds on all four rows. The special blocks got their own ledger: AND-OR-INVERT realizes $(xy + zw)'$ as the factored $(x' + y')(z' + w')$ — four literals where its own SOP face demands eight — and multilevel bubble pushing took $x(y + z') + y'z$ down to four NANDs with every bubble paired. Even the 4-NAND XOR from 2.4's census returned, re-verified by this run's engine, as the closing callback.",
  },

  {
    kind: 'para',
    text: "Seat 3.4 delivered freedom and then, when freedom was not enough, the algorithm. Real specifications are incompletely specified — a BCD digit never takes the six combinations 1010 through 1111, so the designer may answer 0 or 1 there — and the seat priced that freedom on the greater-than-4 detector: nine literals without the don't-cares, five with them. The code census generalized the trick: BCD, excess-3, and 2421 each forbid six combinations, but each forbids different ones, so the freedom map is a property of the code, not of the function. Then the tabulation method — Quine's combine loop and McCluskey's chart — mechanized what the map does by eye: Run 1 reproduced the cyclic flagship's six-pair tie in pure bookkeeping, and Run 2 forced a unique answer, $x'w' + zw' + y'$, from three all-essential prime implicants. The unit's arc thus ends where it began: the same Σ-lists, now processed by an algorithm that scales past the eye's six-variable ceiling.",
  },

  {
    kind: 'figure',
    caption: "The Unit 3 concept map: chapter 1's and chapter 2's supplies rain down — 2.3's Σ-lists onto every map placement, 2.2's De Morgan and 2.4's NAND universality converging on the wiring seat with the two-level law, 1.6's BCD codes carrying the never-occur cells to 3.4; the four seats chain left to right (the craft scales up, the POS winner re-wires as NOR-NOR, then freedom and the chart), the dashed arc returns 3.1's prime implicants as 3.4's chart rows, and the bottom band hands the minimal forms to chapter 4's design procedure.",
    svg: dld3RConceptSvg(),
  },

  {
    kind: 'para',
    text: "The map's order is not decoration. Each seat borrows from its predecessors and lends to its successors — the Σ-list names the cells, the minimal SOP feeds the NAND net, the POS winner feeds the NOR net, the prime implicant becomes the chart row — and the self-test at the unit's end will spend exactly those seams, not the seats in isolation. Read the figure the way an examiner writes a question: start anywhere on it, and follow one arrow to its landing site. Every arrow in the picture is engine-pinned, and the sections below re-walk each one.",
  },

  { kind: 'heading', text: 'The Skills Ladder, Rung One: The Cyclic Flagship, Cold' },

  {
    kind: 'para',
    text: "The review's method is a skills ladder with four rungs — seeing, seeing bigger, wiring, and freedom — and each rung is certified by recomputing its flagship cold, from the pinned facts alone, with no peeking back. A chain you can recompute cold is a chain you own; a chain you can only recognize is a chain the examination hall will take from you. Rung one owns the map method's deepest case: the minterm list, the placement, the pairs, the essentiality census, and the tie. The cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$ carries all five moves in eight rows.",
  },

  {
    kind: 'para',
    text: "Placement first, because every later skill sits on it. The three-variable map's columns carry $yz$ in Gray order — 00, 01, 11, 10 — so the column sequence reads $m_0, m_1, m_3, m_2$ within each row band, and the wraparound adjacency (column 00 to column 10, both with $y = 0$) is what makes the outer columns neighbors. Once the Σ-list fills the cells, the reading is pure exchange: a pair merges two minterms that differ in exactly one literal and drops that literal; a quad drops two; an octet drops all three and returns the constant 1. The biggest legal group is always the best trade, and legality is geometry — rectangles of $2^k$ cells in Gray space.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: "The group-size law is the unit's exchange rate",
    text: "Every minterm of three variables costs three literals; every legal group of $2^k$ cells costs $3 - k$. A pair $(k = 1)$ reads two literals, a quad $(k = 2)$ one, an octet $(k = 3)$ zero — the full map $\\Sigma(0,\\ldots,7)$ is the constant 1, engine-verified. On four variables the same law runs $4 - k$, which is why the corner quad $y'w'$ $(k = 2)$ costs two literals while any single minterm of it costs four, and why an octet like $y$ or $z$ costs one. When two readings tie, count literals — the map's arithmetic is the algebra's price tag.",
  },

  {
    kind: 'derivation',
    title: 'The cyclic flagship as a chain — list, pairs, census, cover',
    statement: "Recompute $F = \\Sigma(0,1,2,5,6,7)$ from the bare list to a minimum cover, stating the essentiality verdict at every stage.",
    steps: [
      {
        label: 'Place the list',
        formula: "\\text{fill cells } 0,1,2,5,6,7 \\text{ on Gray columns } 00\\;01\\;11\\;10",
        explanation: "The Σ-list is the placement order: column $yz = 00$ holds $m_0$ and $m_4$, column 01 holds $m_1$ and $m_5$, column 11 holds $m_3$ and $m_7$, column 10 holds $m_2$ and $m_6$ — six cells fill, and the two empty cells ($m_3$, $m_4$) are what every would-be quad will trip over.",
      },
      {
        label: 'Hunt groups, biggest first',
        formula: "\\text{quads: NONE} \\qquad \\text{pairs: } \\{0,1\\},\\{0,2\\},\\{1,5\\},\\{2,6\\},\\{5,7\\},\\{6,7\\}",
        explanation: "Six 1s cannot make an octet, and the engine's exhaustive census returns NO quad — every four-cell rectangle catches an empty cell. Six legal pairs remain, each merging minterms that differ in exactly one literal: $\\{0,1\\} \\to x'y'$, $\\{0,2\\} \\to x'z'$, $\\{1,5\\} \\to y'z$, $\\{2,6\\} \\to yz'$, $\\{5,7\\} \\to xz$, $\\{6,7\\} \\to xy$.",
      },
      {
        label: 'Take the essentiality census',
        formula: "\\text{pairs per minterm} = \\{0{:}2,\\;1{:}2,\\;2{:}2,\\;5{:}2,\\;6{:}2,\\;7{:}2\\}",
        explanation: "A prime implicant is essential when it covers some 1 that no other prime implicant reaches — a minterm whose count here would be one. Every count is two, so the census returns no essential prime implicant, and the map is officially cyclic.",
      },
      {
        label: 'Price the tied covers',
        formula: "x'y' + yz' + xz \\;(6 \\text{ literals}) \\qquad x'z' + y'z + xy \\;(6 \\text{ literals})",
        explanation: "Any cover needs at least three pairs — six minterms at two per pair — and both three-pair selections verify on all 8 rows, so both are minimal and neither is unique. Cover A pairs the corners one way; cover B pairs them the other; the engine prices both at six literals.",
      },
    ],
    result: "$F = x'y' + yz' + xz$, or equally $F = x'z' + y'z + xy$ — two minimum covers at 6 literals, no essential prime implicant anywhere on the map.",
  },

  {
    kind: 'example',
    title: "Illustration 1. Recompute the cyclic flagship cold: F = Σ(0,1,2,5,6,7) from list to map to pairs to a shipped cover",
    steps: [
      "Take the specification as a Σ-list and nothing else: $F = \\Sigma(0,1,2,5,6,7)$ over $xyz$ — no truth table drawn, no expression given, exactly how a catalog hands a function to an engineer.",
      "So, place the ones through Gray order: columns $yz = 00, 01, 11, 10$ hold $\\{m_0, m_4\\}, \\{m_1, m_5\\}, \\{m_3, m_7\\}, \\{m_2, m_6\\}$, and the list fills the top row at $m_0, m_1$ and $m_2$ — column 00, column 01, column 10 — and the bottom row at $m_5$ (column 01), $m_7$ (column 11) and $m_6$ (column 10).",
      "Now, hunt groups biggest first: six 1s rule out an octet, and no quad exists — the engine's census says NONE outright, so do not squint for one — which leaves the pairs.",
      "So, read every legal pair, each killing exactly one literal: $\\{0,1\\} \\to x'y'$, $\\{0,2\\} \\to x'z'$ (wraparound), $\\{1,5\\} \\to y'z$, $\\{2,6\\} \\to yz'$ (wraparound), $\\{5,7\\} \\to xz$, $\\{6,7\\} \\to xy$ — six pairs, six two-literal readings.",
      "Now, the essentiality census: count pairs per minterm — $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$ — every 1 sits in exactly two pairs, so no pair is forced: the map is cyclic.",
      "Check a cover by walking the ones: A $= x'y' + yz' + xz$ covers $\\{0,1\\}$, $\\{2,6\\}$ and $\\{5,7\\}$ — all six minterms, each pair pulling its exact weight.",
      "Check the twin the same way: B $= x'z' + y'z + xy$ covers $\\{0,2\\}$, $\\{1,5\\}$ and $\\{6,7\\}$ — the same six ones through a different pairing, same six literals.",
      "Hence both covers are minimal — engine-verified equal to $F$ on all 8 rows — and the honest verdict is that the minimum is NOT unique: pick either, ship either, and say so.",
    ],
    answer: "$F = x'y' + yz' + xz$ and $F = x'z' + y'z + xy$ — two tied minimum covers, 6 literals each, zero essential prime implicants.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cyclic trap — when the map refuses to choose',
    text: "Two failures visit the cyclic map. The first is forcing a quad that is not there: the engine's exhaustive census returns NONE — every four-cell rectangle on $F = \\Sigma(0,1,2,5,6,7)$ catches a 0 — so a 'bigger group' drawn on this map is a fiction that will not verify. The second is hunting for the answer: with every 1 in exactly two pairs, no essential prime implicant exists and no rule can break the tie — both $x'y' + yz' + xz$ and $x'z' + y'z + xy$ are minimal at six literals, engine-verified on all 8 rows. Write either one down and state the census; an answer without the census is a guess wearing a diagram.",
  },

  {
    kind: 'equation',
    latex: "F \\;=\\; x'y' + yz' + xz \\;=\\; x'z' + y'z + xy",
    note: "Two distinct minimum covers of the cyclic flagship $\\Sigma(0,1,2,5,6,7)$ — both 6 literals, both engine-verified on all 8 rows. The minimum is not unique, and either cover ships; the essentiality census (all counts two) is the certificate that no third, cheaper cover is hiding.",
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'prime implicant',
        def: "A legal group not contained in any bigger legal group — maximal, so it cannot be grown, and dropping any of its literals would break it. On the cyclic flagship the six pairs are all prime because no quad exists; in the tabulation method a term that nobody combines is prime by construction.",
      },
      {
        term: 'essential prime implicant',
        def: "A prime implicant that covers at least one 1 no other prime implicant reaches — a minterm whose chart column carries exactly one X. Essentials are forced: every minimum cover contains all of them. The cyclic flagship has none; the tabulation run of 3.4 has three, and they are the whole cover.",
      },
      {
        term: 'cyclic map',
        def: "A map on which every 1 sits in two or more prime implicants, so no essential exists and the minimum cover is a choice among ties. The flagship $\\Sigma(0,1,2,5,6,7)$ is the canonical example: six pairs, pairs-per-minterm all two, two tied covers at six literals.",
      },
      {
        term: "don't-care condition",
        def: "An input combination the specification never uses — the six forbidden cells of a BCD digit, for instance — where the output may be 0 or 1, whichever is cheaper. An X may join any group or none, but a group may never require the function to answer on a cell the code forbids: spend an X, never force one.",
      },
      {
        term: 'two-level implementation',
        def: "A circuit whose signal path passes through at most two gates — the AND-OR shape of an SOP, the OR-AND shape of a POS. The wiring laws convert exactly these: AND-OR to NAND-NAND and OR-AND to NOR-NOR, gate for gate, one gate type per net, bubbles paired at every hop.",
      },
    ],
  },

  {
    kind: 'para',
    text: "Rung one, certified: the list becomes a picture, the picture becomes pairs, the census decides what is forced, and the tie — when it comes — is reported honestly rather than resolved by wishful grouping. Two of the review's skills live here, placement and group reading, and the self-test will demand both cold. Rung two stretches the same craft onto sixteen cells, where the geometry starts hiding its best groups in the corners.",
  },
]
