
// ==================== seat 3.R — part-dld3R-a.ts ====================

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
    { x: 288, w: 112, label: 'CH 2.2 · De Morgan' },
    { x: 436, w: 100, label: 'CH 2.4 · NAND' },
    { x: 556, w: 120, label: 'CH 1.6 · BCD codes' },
  ]
  for (const s of pills) {
    p.push(`<rect x="${s.x}" y="46" width="${s.w}" height="30" rx="15" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"/>`)
    p.push(T(s.x + s.w / 2, 65, s.label, ink, '600', 11.5))
  }
  // down arrows with the law each carries
  p.push(arrow(73, 76, 73, 114, ink))
  p.push(T(81, 100, 'every map placement', muted, '600', 11, 'start'))
  p.push(arrow(344, 76, 392, 114, ink))
  p.push(T(350, 100, 'every re-wire', muted, '600', 11, 'end'))
  p.push(arrow(486, 76, 448, 114, ink))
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
  p.push(T(161, 163, 'scales up', muted, '600', 10))
  p.push(arrow(310, 170, 362, 170, ink))
  p.push(T(333, 163, 'POS→NOR', muted, '600', 9))
  p.push(arrow(486, 170, 538, 170, ink))
  p.push(T(513, 163, 'then QM', muted, '600', 10))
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 5.7 702 354.6" role="img" aria-label="The Unit 3 concept map: supply pills rain down from earlier chapters — chapter 2.3 Sigma-lists onto every map placement, chapter 2.2 De Morgan and chapter 2.4 NAND universality converging on the wiring seat, chapter 1.6 BCD codes carrying the never-occur cells to seat 3.4; the four seat boxes chain left to right — seat 3.1 The Map Method with Gray wrap columns, the pair-quad-octet law and the cyclic flagship; seat 3.2 Four Variables Plus with the corners quad, POS from the zeros and five-variable layers; seat 3.3 NAND/NOR Wiring with AND-OR to NAND-NAND, OR-AND to NOR-NOR and bubble push with AOI; seat 3.4 Don't-Cares plus QM with spend-as-1-or-0, the PI chart and the forced minimum cover — the between-seat arrows read scales up, POS to NOR, then QM; a dashed arc returns 3.1's prime implicants as 3.4's chart rows; and a bottom band hands the minimal forms to chapter 4's design procedure: specification, truth table, simplification, circuit." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Ra: Block[] = [
  { kind: 'heading', text: '3.R Unit 3 Completion Review' },

  {
    kind: 'para',
    text: "Chapter 2 shipped a complete algebra — postulates, a theorem ladder, canonical forms, and the gate families that sell it as silicon. But its simplification craft still ran on pattern-spotting. Absorption, the redundancy family, and consensus each fire only when a shape happens to be caught by the eye. Unit 3 turned that craft into an engineering discipline across four seats. The whole unit compresses into one sentence: chapter 2 gave us the algebra, and chapter 3 taught us to see it (3.1 and 3.2), wire it (3.3), and spend its freedoms (3.4). The seeing came first. Karnaugh maps fold a truth table into Gray-coded geometry, where merging minterms is a glance instead of a hunt. The wiring followed. De Morgan re-drew every minimal form as a one-gate-type network — NAND-NAND or NOR-NOR, gate for gate. The freedom came last. Don't-care cells bought literals at a discount, and the tabulation method mechanized the whole search when the eye gave out.",
  },

  { kind: 'heading', text: 'The Unit Arc in One Walk' },

  {
    kind: 'para',
    text: "Seat 3.1 opened with the map's confession of purpose. In Mano's own diagnosis, algebraic minimization is awkward because it lacks specific rules. The map is the specific rule: a pictorial truth table whose columns run in Gray order 00, 01, 11, 10, so that adjacent cells differ in exactly one literal. On three variables the wraparound became law. Column yz = 00 is adjacent to column yz = 10, because both carry y = 0 — and the pinned readings proved it: the quad $\\Sigma(0,2,4,6)$ reads $z'$ precisely because those two outer columns join. The group-size law set the exchange rate. A pair drops a minterm's three literals to two. A quad drops them to one. An octet drops them to zero — the constant 1. Then came the seat's honest centerpiece, the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: six legal pairs, no quad anywhere, every 1 sitting in exactly two pairs, and therefore no essential prime implicant at all. Two tied covers — $x'y' + yz' + xz$ and $x'z' + y'z + xy$, six literals apiece — taught the lesson examinations love: the minimum need not be unique, and either cover ships.",
  },

  {
    kind: 'para',
    text: "Seat 3.2 scaled the seeing to sixteen cells and taught three geometrical facts that examinations never stop testing. First, the corners. Rows and columns both wrap. So all four corner cells $\\{m_0, m_2, m_8, m_{10}\\}$ form one legal quad reading $y'w'$ — the single most-missed group on any paper. Second, the zeros. When the 0s are the sparser population, group them instead, read the complement, and cross one De Morgan bar. The POS witness $H$ fell to two 0-groups, $H' = x'y' + z'w$, and rose as $H = (x + y)(z + w')$ at four literals against the engine's eight-literal SOP of the ones. Third, the layers. A fifth variable splits the map into twin 16-cell layers. Mirror-symmetric cells merge and drop the layer variable, and the witness $K_2 = z'w' + A'x'zw$ showed both halves of that law in one function. Each of these flagships deserves its own recomputation below. That is exactly what the skills ladder is for.",
  },

  {
    kind: 'para',
    text: "Seat 3.3 was the handshake between algebra and economics. Since 2.4's census proved NAND and NOR universal, and since a board stocked with one gate type is cheaper to build, test, and lay out, the minimal forms of 3.1 and 3.2 deserved re-wiring rather than re-deriving. The two-level laws did the work. AND-OR becomes NAND-NAND and OR-AND becomes NOR-NOR, gate for gate, with De Morgan riding every bubble. The alternate graphic symbol made the nets readable — an AND shape with an output bubble draws the same gate as an OR shape with input bubbles, because $(ab)' = a' + b'$ holds on all four rows. The special blocks got their own ledger. AND-OR-INVERT realizes $(xy + zw)'$ as the factored $(x' + y')(z' + w')$ — four literals where its own SOP face demands eight. And multilevel bubble pushing took $x(y + z') + y'z$ down to four NANDs with every bubble paired. Even the 4-NAND XOR from 2.4's census returned, re-verified by this run's engine, as the closing callback.",
  },

  {
    kind: 'para',
    text: "Seat 3.4 delivered freedom and then, when freedom was not enough, the algorithm. Real specifications are incompletely specified. A BCD digit never takes the six combinations 1010 through 1111, so the designer may answer 0 or 1 there. The seat priced that freedom on the greater-than-4 detector: nine literals without the don't-cares, five with them. The code census generalized the trick. BCD, excess-3, and 2421 each forbid six combinations — but each forbids different ones, so the freedom map is a property of the code, not of the function. Then came the tabulation method — Quine's combine loop and McCluskey's chart — mechanizing what the map does by eye. Run 1 reproduced the cyclic flagship's six-pair tie in pure bookkeeping. Run 2 forced a unique answer, $x'w' + zw' + y'$, from three all-essential prime implicants. The unit's arc thus ends where it began: the same Σ-lists, now processed by an algorithm that scales past the eye's six-variable ceiling.",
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
    text: "The review's method is a skills ladder with four rungs — seeing, seeing bigger, wiring, and freedom. Each rung is certified by recomputing its flagship cold, from the pinned facts alone, with no peeking back. A chain you can recompute cold is a chain you own. A chain you can only recognize is a chain the examination hall will take from you. Rung one owns the map method's deepest case: the minterm list, the placement, the pairs, the essentiality census, and the tie. The cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$ carries all five moves in eight rows.",
  },

  {
    kind: 'para',
    text: "Placement first, because every later skill sits on it. The three-variable map's columns carry $yz$ in Gray order — 00, 01, 11, 10 — so the column sequence reads $m_0, m_1, m_3, m_2$ within each row band. The wraparound adjacency (column 00 to column 10, both with $y = 0$) is what makes the outer columns neighbors. Once the Σ-list fills the cells, the reading is pure exchange. A pair merges two minterms that differ in exactly one literal and drops that literal. A quad drops two. An octet drops all three and returns the constant 1. The biggest legal group is always the best trade. And legality is geometry — rectangles of $2^k$ cells in Gray space.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: "The group-size law is the unit's exchange rate",
    text: "Every minterm of three variables costs three literals; every legal group of $2^k$ cells costs $3 - k$. In five-year-old words: bigger rectangles make cheaper answers — a pair saves one literal, a quad saves two, an octet saves all three. A pair $(k = 1)$ reads two literals, a quad $(k = 2)$ one, an octet $(k = 3)$ zero — the full map $\\Sigma(0,\\ldots,7)$ is the constant 1, engine-verified. On four variables the same law runs $4 - k$, which is why the corner quad $y'w'$ $(k = 2)$ costs two literals while any single minterm of it costs four, and why an octet like $y$ or $z$ costs one. When two readings tie, count literals — the map's arithmetic is the algebra's price tag.",
  },

  {
    kind: 'derivation',
    title: 'The cyclic flagship as a chain — list, pairs, census, cover',
    statement: "Recompute $F = \\Sigma(0,1,2,5,6,7)$ from the bare list to a minimum cover, stating the essentiality verdict at every stage.",
    steps: [
      {
        label: 'Place the list',
        formula: "\\text{fill cells } 0,1,2,5,6,7 \\text{ on Gray columns } 00\\;01\\;11\\;10",
        explanation: "The Σ-list is the placement order: column $yz = 00$ holds $m_0$ and $m_4$, column 01 holds $m_1$ and $m_5$, column 11 holds $m_3$ and $m_7$, column 10 holds $m_2$ and $m_6$. Six cells fill, and the two empty cells ($m_3$, $m_4$) are what every would-be quad will trip over.",
      },
      {
        label: 'Hunt groups, biggest first',
        formula: "\\text{quads: NONE} \\qquad \\text{pairs: } \\{0,1\\},\\{0,2\\},\\{1,5\\},\\{2,6\\},\\{5,7\\},\\{6,7\\}",
        explanation: "Six 1s cannot make an octet, and the engine's exhaustive census returns NO quad — every four-cell rectangle catches an empty cell. Six legal pairs remain, each merging minterms that differ in exactly one literal: $\\{0,1\\} \\to x'y'$, $\\{0,2\\} \\to x'z'$, $\\{1,5\\} \\to y'z$, $\\{2,6\\} \\to yz'$, $\\{5,7\\} \\to xz$, $\\{6,7\\} \\to xy$.",
      },
      {
        label: 'Take the essentiality census',
        formula: "\\text{pairs per minterm} = \\{0{:}2,\\;1{:}2,\\;2{:}2,\\;5{:}2,\\;6{:}2,\\;7{:}2\\}",
        explanation: "A prime implicant is essential when it covers some 1 that no other prime implicant reaches — a minterm whose count here would be one. Here every count is two. So the census returns no essential prime implicant, and the map is officially cyclic.",
      },
      {
        label: 'Price the tied covers',
        formula: "x'y' + yz' + xz \\;(6 \\text{ literals}) \\qquad x'z' + y'z + xy \\;(6 \\text{ literals})",
        explanation: "Any cover needs at least three pairs — six minterms at two per pair — and both three-pair selections verify on all 8 rows. So both are minimal and neither is unique. Cover A pairs the corners one way; cover B pairs them the other; the engine prices both at six literals.",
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
        def: "A legal group not contained in any bigger legal group — maximal, so it cannot be grown, and dropping any of its literals would break it. In five-year-old words: a prime implicant is a rectangle that has grown as big as it can — one more row or column in any direction and it stops being legal. On the cyclic flagship the six pairs are all prime because no quad exists; in the tabulation method a term that nobody combines is prime by construction.",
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
        def: "An input combination the specification never uses — the six forbidden cells of a BCD digit, for instance — where the output may be 0 or 1, whichever is cheaper. In five-year-old words: an X cell is a free sticker — you may place it in any group that helps you, but nobody can make you place it. An X may join any group or none, but a group may never require the function to answer on a cell the code forbids: spend an X, never force one.",
      },
      {
        term: 'two-level implementation',
        def: "A circuit whose signal path passes through at most two gates — the AND-OR shape of an SOP, the OR-AND shape of a POS. The wiring laws convert exactly these: AND-OR to NAND-NAND and OR-AND to NOR-NOR, gate for gate, one gate type per net, bubbles paired at every hop.",
      },
    ],
  },

  {
    kind: 'para',
    text: "Rung one, certified: the list becomes a picture, the picture becomes pairs, the census decides what is forced, and the tie — when it comes — is reported honestly rather than resolved by wishful grouping. Two of the review's skills live here: placement and group reading. The self-test will demand both cold. Rung two stretches the same craft onto sixteen cells, where the geometry starts hiding its best groups in the corners.",
  },
]

// ==================== seat 3.R — part-dld3R-b.ts ====================

// part-dld3R-b.ts — seat 3.R 'Unit 3 Completion Review', chunk b (RUN 22 audit-repair).
// MIDDLE THIRD: rung two of the skills ladder — the four-variable craft (corners,
// POS-by-zeros, five-variable layers) with the ladder-panel figure — and rung
// three, the wiring laws (NAND-NAND, NOR-NOR with Illustration 2 taking H from
// zeros to NOR-NOR, the AOI ledger, multilevel bubble pushing). RUN 22 repairs:
// rung four (freedom + QM, Illustration 3) now lives in part c per this seat's
// mandated layout; the row-6 spot-check in Illustration 2 re-evaluated — (z + w')
// at 0110 is (1 + 1), not (1 + 0); the pair {0,8} reads y'z'w' (m0 = 0000 and
// m8 = 1000 share y = 0, z = 0, w = 0). Every number is pinned in pins-dld3.txt
// or derived from it in one step.

function dld3RLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // header
  p.push(T(14, 24, 'The skills ladder — four rungs, one flagship each', ink, '700', 13.5, 'start'))
  p.push(T(676, 24, 'recompute each one cold', success, '600', 12, 'end'))
  // band geometry: four bands of height 80
  const bandY = [36, 124, 212, 300]
  const tags = [
    { tag: 'RUNG 1 — SEEING', color: accent, seat: 'seat 3.1 · lists → maps', f1: 'cyclic F = Σ(0,1,2,5,6,7)', f2: 'six pairs · no essential PI' },
    { tag: 'RUNG 2 — BIGGER MAPS', color: accent, seat: 'seat 3.2 · corners · 0s · layers', f1: "y + y'w' · E = z + y'w'", f2: "H = (x+y)(z+w') via the 0s" },
    { tag: 'RUNG 3 — WIRING', color: accent2, seat: 'seat 3.3 · one gate type', f1: 'AND-OR → NAND-NAND net', f2: 'AOI: 8 literals → 4 factored' },
    { tag: 'RUNG 4 — FREEDOM + QM', color: success, seat: 'seat 3.4 · X cells · the chart', f1: 'BCD: 5 literals vs 9 pure', f2: "forced: x'w' + zw' + y'" },
  ]
  for (let b = 0; b < 4; b++) {
    const y = bandY[b]
    p.push(`<rect x="14" y="${y}" width="662" height="80" rx="8" fill="${accent}" fill-opacity="0.07" stroke="${accent}" stroke-width="1.2"/>`)
    p.push(T(24, y + 21, tags[b].tag, tags[b].color, '700', 12.5, 'start'))
    p.push(T(24, y + 38, tags[b].seat, muted, '600', 11.5, 'start'))
    p.push(T(24, y + 55, tags[b].f1, ink, '400', 11.5, 'start'))
    p.push(T(24, y + 71, tags[b].f2, ink, '400', 11.5, 'start'))
  }
  // ---- rung 1 mini: the cyclic 2x4 map with cover A notes
  {
    const gx = 272, gy = 56, cw = 24, ch = 20
    const cols = ['00', '01', '11', '10']
    for (let j = 0; j < 4; j++) p.push(T(gx + cw * j + cw / 2, gy - 5, cols[j], muted, '600', 10))
    p.push(T(gx - 5, gy + ch / 2 + 3, '0', muted, '600', 10, 'end'))
    p.push(T(gx - 5, gy + ch + ch / 2 + 3, '1', muted, '600', 10, 'end'))
    // ones: row0 -> m0(c0), m1(c1), m2(c3); row1 -> m5(c1), m7(c2), m6(c3)
    const ones: Array<[number, number]> = [[0, 0], [0, 1], [0, 3], [1, 1], [1, 2], [1, 3]]
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 4; j++) {
        const on = ones.some(([a, c]) => a === i && c === j)
        if (on) p.push(`<rect x="${gx + cw * j}" y="${gy + ch * i}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.18"/>`)
        p.push(T(gx + cw * j + cw / 2, gy + ch * i + ch / 2 + 3.5, on ? '1' : '0', on ? accent : muted, on ? '700' : '400', 10))
      }
    }
    p.push(`<rect x="${gx}" y="${gy}" width="${cw * 4}" height="${ch * 2}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
    p.push(`<line x1="${gx + cw}" y1="${gy}" x2="${gx + cw}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx + cw * 2}" y1="${gy}" x2="${gx + cw * 2}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx + cw * 3}" y1="${gy}" x2="${gx + cw * 3}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx}" y1="${gy + ch}" x2="${gx + cw * 4}" y2="${gy + ch}" stroke="${muted}" stroke-width="1"/>`)
    p.push(T(390, 66, 'every 1 sits in exactly two pairs —', ink, '400', 11.5, 'start'))
    p.push(T(390, 82, 'the census kills every essential', ink, '400', 11.5, 'start'))
    p.push(T(390, 100, "A: x'y' + yz' + xz · B: x'z' + y'z + xy", ink, '600', 11.5, 'start'))
    p.push(T(390, 112, 'both 6 literals — either ships', muted, '400', 11, 'start'))
  }
  // ---- rung 2 mini: twin 4x4 maps for H (1s and 0s), 0-quads outlined
  {
    const draw4 = (ox: number, markOnes: boolean): void => {
      const gy = 140, cw = 12, chh = 12
      const cols = ['00', '01', '11', '10']
      for (let j = 0; j < 4; j++) p.push(T(ox + cw * j + cw / 2, gy - 4, cols[j], muted, '400', 9))
      for (let i = 0; i < 4; i++) p.push(T(ox - 3, gy + chh * i + chh / 2 + 3, cols[i], muted, '400', 9, 'end'))
      // H ones = {4,6,7,8,10,11,12,14,15}; zeros = {0,1,2,3,5,9,13}
      const isOne = (m: number) => [4, 6, 7, 8, 10, 11, 12, 14, 15].includes(m)
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          const xyv = ['00', '01', '11', '10'][i]
          const zwv = ['00', '01', '11', '10'][j]
          const x = xyv[0] === '1' ? 1 : 0, y = xyv[1] === '1' ? 1 : 0
          const z = zwv[0] === '1' ? 1 : 0, w = zwv[1] === '1' ? 1 : 0
          const m = 8 * x + 4 * y + 2 * z + w
          const on = isOne(m)
          if (markOnes && on) p.push(`<rect x="${ox + cw * j}" y="${gy + chh * i}" width="${cw}" height="${chh}" fill="${accent}" fill-opacity="0.18"/>`)
          if (!markOnes && !on) p.push(`<rect x="${ox + cw * j}" y="${gy + chh * i}" width="${cw}" height="${chh}" fill="${accent2}" fill-opacity="0.15"/>`)
          p.push(T(ox + cw * j + cw / 2, gy + chh * i + chh / 2 + 3, on ? '1' : '0', on ? (markOnes ? accent : muted) : (markOnes ? muted : accent2), markOnes === on ? '700' : '400', 9))
        }
      }
      p.push(`<rect x="${ox}" y="${gy}" width="${cw * 4}" height="${chh * 4}" fill="none" stroke="${ink}" stroke-width="1.2"/>`)
      for (let k = 1; k < 4; k++) {
        p.push(`<line x1="${ox + cw * k}" y1="${gy}" x2="${ox + cw * k}" y2="${gy + chh * 4}" stroke="${muted}" stroke-width="0.8"/>`)
        p.push(`<line x1="${ox}" y1="${gy + chh * k}" x2="${ox + cw * 4}" y2="${gy + chh * k}" stroke="${muted}" stroke-width="0.8"/>`)
      }
    }
    draw4(272, true)
    draw4(352, false)
    // the two 0-quads outlined on the 0s map: row 0 (x'y') and column zw=01 (z'w)
    p.push(`<rect x="352" y="140" width="48" height="12" fill="none" stroke="${accent2}" stroke-width="1.6"/>`)
    p.push(`<rect x="364" y="140" width="12" height="48" fill="none" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="4 2.5"/>`)
    p.push(T(296, 200, 'the 1s', muted, '600', 10))
    p.push(T(376, 200, 'the 0s', accent2, '600', 10))
    p.push(T(430, 154, "H's zeros group cleanly:", ink, '600', 11.5, 'start'))
    p.push(T(430, 170, "H' = x'y' + z'w", ink, '400', 11.5, 'start'))
    p.push(T(430, 186, "→ H = (x+y)(z+w')", ink, '600', 11.5, 'start'))
    p.push(T(430, 200, 'POS 4 literals · SOP of the 1s: 8', muted, '400', 11, 'start'))
  }
  // ---- rung 3 mini: the all-NAND net for the cyclic cover
  {
    const gate = (x: number, y: number, w: number, h: number, label: string, fs: number): void => {
      p.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#ffffff" fill-opacity="0.0" stroke="${ink}" stroke-width="1.4"/>`)
      p.push(T(x + w / 2, y + h / 2 + 3.5, label, ink, '600', fs))
    }
    const bubble = (cx: number, cy: number, r: number): void => {
      p.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
    }
    p.push(T(282, 237, "x'·y'", ink, '400', 10.5, 'end'))
    p.push(T(282, 255, "y·z'", ink, '400', 10.5, 'end'))
    p.push(T(282, 273, 'x·z', ink, '400', 10.5, 'end'))
    gate(290, 227, 34, 14, 'NAND', 9)
    gate(290, 245, 34, 14, 'NAND', 9)
    gate(290, 263, 34, 14, 'NAND', 9)
    bubble(327.5, 234, 2.5)
    bubble(327.5, 252, 2.5)
    bubble(327.5, 270, 2.5)
    gate(560, 238, 40, 30, 'NAND', 10)
    bubble(602.5, 253, 3)
    p.push(`<line x1="330" y1="234" x2="556" y2="245" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="330" y1="252" x2="556" y2="253" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="330" y1="270" x2="556" y2="261" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="605.5" y1="253" x2="640" y2="253" stroke="${ink}" stroke-width="1.4"/>`)
    p.push(T(648, 257, 'F', ink, '700', 11.5, 'start'))
    p.push(T(430, 288, '2 NOT + 3 NAND2 + 1 NAND3 — one gate type', muted, '400', 10.5, 'start'))
  }
  // ---- rung 4 mini: the prime-implicant chart with essential columns shaded
  {
    const cols = ['0', '1', '2', '3', '4', '6', '8', '9', '10', '14']
    const gx = 330, gy = 326, cw = 13, chh = 12
    for (let j = 0; j < 10; j++) p.push(T(gx + cw * j + cw / 2, gy - 4, cols[j], muted, '600', 8.5))
    const essential = [1, 3, 4, 6, 7, 9]
    for (const j of essential) p.push(`<rect x="${gx + cw * j}" y="${gy}" width="${cw}" height="${chh * 3}" fill="${success}" fill-opacity="0.14"/>`)
    p.push(`<rect x="${gx}" y="${gy}" width="${cw * 10}" height="${chh * 3}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
    for (let k = 1; k < 10; k++) p.push(`<line x1="${gx + cw * k}" y1="${gy}" x2="${gx + cw * k}" y2="${gy + chh * 3}" stroke="${muted}" stroke-width="0.8"/>`)
    for (let k = 1; k < 3; k++) p.push(`<line x1="${gx}" y1="${gy + chh * k}" x2="${gx + cw * 10}" y2="${gy + chh * k}" stroke="${muted}" stroke-width="0.8"/>`)
    const X = (j: number, row: number): string => T(gx + cw * j + cw / 2, gy + chh * row + chh / 2 + 4, 'X', ink, '700', 10)
    p.push(T(gx - 6, gy + chh * 0 + chh / 2 + 4, "x'w'", ink, '600', 10, 'end'))
    p.push(T(gx - 6, gy + chh * 1 + chh / 2 + 4, "zw'", ink, '600', 10, 'end'))
    p.push(T(gx - 6, gy + chh * 2 + chh / 2 + 4, "y'", ink, '600', 10, 'end'))
    for (const j of [0, 2, 4, 5]) p.push(X(j, 0))
    for (const j of [2, 5, 8, 9]) p.push(X(j, 1))
    for (const j of [0, 1, 2, 3, 6, 7, 8]) p.push(X(j, 2))
    p.push(T(490, 336, 'every shaded column carries', ink, '600', 11, 'start'))
    p.push(T(490, 352, 'exactly one X — so all three', ink, '400', 11, 'start'))
    p.push(T(490, 368, 'PIs are essential', success, '600', 11, 'start'))
  }
  // footer
  p.push(T(14, 394, 'Each rung ends in a flagship this review recomputes cold — climb them in order; each rung assumes the one below.', muted, '400', 11, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 404" role="img" aria-label="The skills ladder as four stacked bands. Rung 1, seeing, seat 3.1, lists to maps: a two-row four-column cyclic map with ones at m0, m1, m2, m5, m6, m7, the census that every 1 sits in exactly two pairs, and the two tied covers A equals x-prime y-prime plus y z-prime plus x z and B equals x-prime z-prime plus y-prime z plus x y, both six literals. Rung 2, bigger maps, seat 3.2, corners, zeros and layers: twin four-by-four maps for H, the ones map on the left and the zeros map on the right with the top-row quad x-prime y-prime and the column quad z-prime w outlined, reading H prime equals x-prime y-prime plus z-prime w, H equals (x plus y)(z plus w-prime), POS four literals against SOP eight. Rung 3, wiring, seat 3.3, one gate type: three two-input NAND gates labeled x-prime y-prime, y z-prime and x z feeding one three-input NAND, census two NOT plus three NAND2 plus one NAND3. Rung 4, freedom plus QM, seat 3.4, X cells and the chart: the three-row prime-implicant chart for x-prime w-prime, z w-prime and y-prime with the essential columns shaded, every shaded column carrying exactly one X." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Rb: Block[] = [
  { kind: 'heading', text: 'Rung Two: Corners, Zeros and Layers' },

  {
    kind: 'para',
    text: "The four-variable map is the workhorse of real design, and its geometry doubles the trickery. Rows carry $xy$ in Gray order 00, 01, 11, 10. Columns carry $zw$ the same way. Each cell is the minterm $8x + 4y + 2z + w$, and every cell has exactly four neighbors — left, right, up, down, all with wraparound. Both axes wrap at once, which is the rung's first fact: the four corners $\\{m_0, m_2, m_8, m_{10}\\}$ share $y = 0$ and $w = 0$ and form one legal quad reading $y'w'$. The engine pins that reading on this rung's witnesses. And the naive alternative — pairing the corners off as two edge pairs — is the most expensive habit on the examination floor. When a map looks corner-heavy, the answer is one quad, not two pairs.",
  },

  {
    kind: 'para',
    text: "The corner drill itself is the pinned flagship $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$ — twelve minterms on a sixteen-cell map. The two middle rows fill completely: the octet $\\{4,5,6,7,12,13,14,15\\}$ reads $y$ in a single literal and swallows eight of the twelve. The corners $\\{0,2,8,10\\}$ supply the rest as the wraparound quad $y'w'$. The reading $y + y'w'$ — engine-verified equal to the Σ-list on all 16 rows — costs three literals where the canonical spelling would spend twelve minterms of four literals each, 48 in all. The teaching point is the corners. Without the wraparound law, those four 1s look like two scattered pairs. With it, they are one quad.",
  },

  {
    kind: 'para',
    text: "The second witness turns the corners from a convenience into a necessity. $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ again reads an octet $z$ — the two middle columns — plus the same corner quad, so $E = z + y'w'$. But here the census turns dramatic. M0's only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = y'z'w'$, and both are subsumed by the corner quad. So $m_0$ and $m_8$ each lie in exactly one prime implicant — $y'w'$ is essential, and no cover may omit it. The naive reading — pairing m0 with m2 and m8 with m10 separately — spends $x'y'w' + xy'w' = 6$ literals to do what the corner quad does in 2. The engine's essential census is the certificate, and the rung's rule follows: when a minterm has exactly one witness, its group is forced.",
  },

  {
    kind: 'para',
    text: "The zeros came next, with the POS witness $H$: ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, zeros at $\\{0,1,2,3,5,9,13\\}$. Nine 1s against seven 0s — the sparser population wins. The zeros group as the top row $x'y'$ and the column $z'w$, sharing m1 perfectly legally. Reading the complement gives $H' = x'y' + z'w$, and one De Morgan crossing turns it into $H = (x + y)(z + w')$, engine-verified against the ones-list on all 16 rows. The price comparison is the point. The POS costs two factors of two literals — four in all. The engine's brute-force minimum SOP of the ones, $yw' + yz + xw' + xz$, spends four terms and eight literals. On this function the product of sums wins outright, and Illustration 2 below wires the winner.",
  },

  {
    kind: 'para',
    text: "A fifth variable splits the craft into layers, and the layer law is two sentences. Same cell on both layers: merge the two quads into an octet and drop the layer variable. Single layer only: keep the layer literal on the term. The witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$ runs both rules at once. Layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$. The $z = 0, w = 0$ quad exists on both layers, so it merges into the octet $z'w'$ with $A$ gone. But the pair $\\{3,7\\}$ lives only on layer $A = 0$, so it must carry $A'$ — a cross-layer pair $\\{3,19\\}$ would drop $A$, except that m19 is a 0, so the layer literal stays. The result, $K_2 = z'w' + A'x'zw$, is engine-verified on all 32 rows. And six variables simply stack four layers — past which, honestly, the eye is lost.",
  },

  {
    kind: 'figure',
    caption: "The skills ladder: four rungs, each with its flagship in miniature — rung one's cyclic map with six 1s, the every-1-in-two-pairs census and the tied covers A and B; rung two's twin maps for H, the 1s on the left and the two 0-quads (row x'y' and column z'w) outlined on the right; rung three's all-NAND net, three two-input NANDs feeding one three-input NAND at census 2 NOT + 3 NAND2 + 1 NAND3; rung four's prime-implicant chart with the essential columns shaded, every shaded column carrying exactly one X.",
    svg: dld3RLadderSvg(),
  },

  {
    kind: 'para',
    text: "The panel is the unit's spine, and it reads bottom-up as a dependency chain: the wiring rung assumes a finished minimal form, the minimal form assumes a grouped map, and the chart assumes the prime-implicant concept. Each rung's flagship is recomputed somewhere in this review — the cyclic map and its tie in Illustration 1, H's twin reading in Illustration 2, the chart's forced cover in Illustration 3. Climb them in order. The self-test at the end assumes all four without re-teaching any.",
  },

  { kind: 'heading', text: 'Rung Three: The Wiring Laws' },

  {
    kind: 'para',
    text: "Why re-wire at all? Because 2.4's census proved NAND and NOR universal. And because a board built from one gate type is cheaper to stock, simpler to test, and denser to lay out — the quad two-input NAND in a single TTL package was, by most accounts, the best-selling logic chip of its era, and the families still lead with it. The seat's question was therefore not whether to use NAND, but how to convert a minimal SOP into an all-NAND net without re-deriving anything. The answer is a pair of two-level laws, and both of them are De Morgan wearing copper.",
  },

  {
    kind: 'para',
    text: "The first law converts AND-OR to NAND-NAND in one move. Complement the whole sum-of-products, push one bar inward with De Morgan, and the OR of products becomes a NAND of NANDs — $F = AB + CD = \\big((AB)' \\cdot (CD)'\\big)'$, gate for gate. The pinned net realizes the cyclic cover A $= x'y' + yz' + xz$: three two-input NANDs, one per product, feed a three-input NAND at the output, and the two complemented literals cost two input inverters. The census reads 2 NOT + 3 two-input NAND + 1 three-input NAND, engine-simulated equal to $F$ on all 8 rows. The alternate graphic symbol keeps such nets readable: an AND shape with an output bubble and an OR shape with input bubbles draw the same physical gate, because $(ab)' = a' + b'$ holds on all four rows. The discipline is bubble-to-bubble — every bubble drawn on a wire must meet another. So the logic reads AND-OR while the silicon counts NANDs.",
  },

  {
    kind: 'formula',
    name: 'The two-level NAND law',
    latex: "F = AB + CD \\;\\Longleftrightarrow\\; F = \\overline{\\overline{AB}\\cdot\\overline{CD}}",
    note: "One De Morgan bar over the whole sum-of-products turns the OR into a NAND of NANDs — the AND-OR diagram re-wires gate for gate, bubbles pairing at every hop, and the net census reads one first-level NAND per product plus one output NAND of matching width.",
  },

  {
    kind: 'para',
    text: "The dual law converts OR-AND to NOR-NOR the same way, and the engine's witness $(x + y')(x' + z)$ — two input NORs into one output NOR — verifies on all 8 rows. Which functions want it? Products of sums — and rung two just built one. $H = (x + y)(z + w')$ is the natural NOR-NOR customer: four literals of POS that re-wire into three NOR gates and a single inverter. That chain — zeros to groups to sums to NORs — is Illustration 2's job, and it is the review's longest single walk.",
  },

  {
    kind: 'formula',
    name: 'The POS-by-zeros law',
    latex: "H = \\overline{H'} = \\overline{x'y' + z'w} = (x + y)(z + w')",
    note: "Group the zeros, read the complement as a SOP, then let one De Morgan crossing turn every product into a sum and flip every literal — the maxterm reading in one line. Price both populations before committing: on H the zeros' four literals beat the ones' eight.",
  },

  {
    kind: 'example',
    title: "Illustration 2. Take H from its zeros to NOR-NOR in one chain",
    steps: [
      "Take H as the engine pins it: ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ and zeros at $\\{0,1,2,3,5,9,13\\}$ — nine 1s against seven 0s, and the zeros are the sparser, tidier population.",
      "So, group the zeros on the four-variable map: the top row $xy = 00$ holds minterms 0, 1, 2, 3 — a quad reading $x'y'$ — and the column $zw = 01$ holds 1, 5, 9, 13 — a quad reading $z'w$ — the two quads sharing m1, perfectly legally.",
      "Now, read the complement as a SOP: $H' = x'y' + z'w$, engine-verified against the zeros list on all 16 rows.",
      "So, cross the bar once with De Morgan: $H = (x'y' + z'w)' = (x'y')'(z'w)' = (x + y)(z + w')$ — every product a sum, every literal flipped, no half-crossings.",
      "Check the price both ways before wiring: the POS costs 2 sums × 2 literals = 4, while the engine's brute-force minimum SOP of the ones is $yw' + yz + xw' + xz$ — four terms, 8 literals. The POS wins this function.",
      "Now, re-wire the winner: an OR-AND diagram — two OR gates feeding one AND — converts gate for gate to NOR-NOR by complementing every gate output while pushing bubbles inward; every bubble pairs, and the logic still reads OR-AND on the diagram.",
      "So, the net: $\\mathrm{NOR}(x, y)$ and $\\mathrm{NOR}(z, w')$ at the inputs, their outputs feeding an output NOR — $\\big((x+y)' + (z+w')'\\big)' = (x+y)(z+w')$ exactly — with one inverter (itself a NOR wired as NOT) manufacturing $w'$: three 2-input NORs plus the inverter in total.",
      "Check at row 6, $xyzw = 0110$: the formula gives $(0+1)(1+1) = 1$ — minterm 6 is a 1 as promised; and at row 1, $xyzw = 0001$: $(0+0)(0+0) = 0$ — the zero list holds.",
      "Hence H closes the chain: zeros $\\to x'y' + z'w \\to (x+y)(z+w') \\to$ three NORs and an inverter — 3.2's POS winner is 3.3's NOR-NOR customer, exactly as the connections table promises.",
    ],
    answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as three 2-input NORs plus one inverter for $w'$, engine-verified on all 16 rows.",
  },

  {
    kind: 'para',
    text: "The special blocks earned their own ledger. AND-OR-INVERT computes $(xy + zw)'$ in one package, and its two faces price wildly differently. Minimized as a SOP, the output's ones — $\\Sigma(0,1,2,4,5,6,8,9,10)$, engine-pinned — demand four quads: $x'z' + x'w' + y'z' + y'w'$, every one essential (m5 sits only in $x'z'$, m6 only in $x'w'$, m9 only in $y'z'$, m10 only in $y'w'$), for 8 literals. Factored once by De Morgan, the same function is $(x' + y')(z' + w')$ — 4 literals, half the price. The AOI block is that factorization in silicon: one chip realizing what the SOP face spells out in eight literals. Its dual, OR-AND-INVERT, mirrors the trick for POS-shaped functions.",
  },

  {
    kind: 'para',
    text: "Multilevel circuits yield to the same craft, pushed one gate at a time. The seat's witness $F = x(y + z') + y'z$ went all-NAND in four gates: $g_1 = \\mathrm{NAND}(y, y) = y'$ (a tied-input NAND is the inverter), $g_2 = \\mathrm{NAND}(g_1, z) = (y'z)' = y + z'$, $g_3 = \\mathrm{NAND}(x, g_2) = (x(y + z'))'$, and the output $\\mathrm{NAND}(g_3, g_2) = g_3' + g_2' = x(y + z') + y'z$ exactly — four NANDs, zero other gate types, engine-verified on all 8 rows. The procedure is the algorithm. Complement a gate's output while moving the bubble inward. Pair every bubble you create. Insert double bubbles freely because they cancel. Never leave an unpaired bubble at an input or the output. And the rung closes where chapter 2's census left off: XOR itself — the parity gate — falls to four NANDs, the construction re-verified by this run's engine.",
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The wiring laws, one box',
    text: "Two-level law 1: AND-OR ≡ NAND-NAND — $F = AB + CD = \\big((AB)'(CD)'\\big)'$, one De Morgan bar, gate for gate. Two-level law 2: OR-AND ≡ NOR-NOR, the exact dual — sums feed NORs and the product becomes a NOR of NORs. The macro blocks: AOI realizes $(xy + zw)'$ as $(x' + y')(z' + w')$ in one package; OAI is its mirror. The discipline: bubbles always pair — an output bubble feeds an input bubble — and a tied-input NAND or NOR is the inverter. Every census in this box is engine-pinned: the cyclic cover's 2 NOT + 3 NAND2 + 1 NAND3, the NOR-NOR witness on all 8 rows, the AOI's 8-versus-4 literals, the 4-NAND XOR on all 4 rows.",
  },

  {
    kind: 'para',
    text: "Rung three, certified: given a minimal form, the wiring is mechanical — one bar of De Morgan per level, bubbles paired at every hop, one gate type on the board. What the rung never did was question the form itself. It assumed 3.1 and 3.2 had already minimized. Rung four breaks that assumption — freedom changes what minimal means, and the algorithm guarantees the search finds it.",
  },

]

// ==================== seat 3.R — part-dld3R-c.ts ====================

// part-dld3R-c.ts — seat 3.R 'Unit 3 Completion Review', chunk c (RUN 22).
// LAST THIRD: rung four of the skills ladder — freedom and the algorithm (the
// BCD > 4 detector at 5 vs 9 literals, QM Run 1's cyclic chart, QM Run 2's
// forced cover, Illustration 3 spending d(11) so the octet y' appears); the
// cross-seat connections table; the bridge to chapter 4's design procedure; the
// unit close; then the quiz (key [4,0,3,1,2] per the pin census) and the
// exercises, which ARE the whole-unit self-test — ten drills, L1/L2/L3, three
// solution figures (the H zeros-to-NOR-NOR combo, the BCD detector map, the
// full worked QM chart). Every number is pinned in pins-dld3.txt or derived
// from it in one step.

/* ------------------------------------------------------------------ */
/* Solution-figure builders (house palette, thin lines, halo text)     */
/* ------------------------------------------------------------------ */

/** L2 solution figure: H's map of zeros with both 0-quads + the NOR-NOR net. */
function dld3RZerosNorSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const L = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`
  const p: string[] = []
  p.push(T(14, 24, 'H — group the zeros, read the POS, re-wire to NOR-NOR', ink, '700', 13.5, 'start'))
  // ---- left: the four-variable map, the seven 0s shaded and bold
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 88, y0 = 58, cw = 44, ch = 44
  const ones = [4, 6, 7, 8, 10, 11, 12, 14, 15]
  p.push(T(x0, 40, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 50, gray[c], muted, '600', 11))
  p.push(T(60, 84, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      const on = ones.includes(m)
      if (!on) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent2}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 11, `${m}`, muted, '400', 9, 'start'))
      p.push(T(cx + 26, cy + 31, on ? '1' : '0', on ? ink : accent2, on ? '400' : '700', 13))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(L(x0 + cw * k, y0, x0 + cw * k, y0 + ch * 4, muted, 0.8))
    p.push(L(x0, y0 + ch * k, x0 + cw * 4, y0 + ch * k, muted, 0.8))
  }
  // the two 0-quads: the top row (solid) and the zw = 01 column (dashed)
  p.push(`<rect x="${x0 + 3}" y="${y0 + 3}" width="${cw * 4 - 6}" height="${ch - 6}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 7}" y="${y0 + 7}" width="${cw - 14}" height="${ch * 4 - 14}" fill="none" stroke="${accent2}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  p.push(T(x0, 256, "0-quads: top row x'y' (solid) + column z'w (dashed), sharing m1", accent2, '600', 11, 'start'))
  p.push(T(x0, 276, "H' = x'y' + z'w   →   H = (x + y)(z + w')", ink, '700', 12.5, 'start'))
  p.push(T(x0, 296, "POS 4 literals · the 1s' best SOP costs 8 (yw' + yz + xw' + xz)", muted, '400', 10.5, 'start'))
  // ---- right: the NOR-NOR net, gate for gate
  p.push(T(505, 44, 'OR-AND → NOR-NOR, gate for gate', muted, '600', 11.5))
  p.push(T(336, 116, 'x', ink, '600', 11.5, 'end'))
  p.push(T(336, 136, 'y', ink, '600', 11.5, 'end'))
  p.push(L(340, 112, 372, 112, ink))
  p.push(L(340, 132, 372, 132, ink))
  p.push(`<rect x="372" y="100" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 126, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="122" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 122, 480, 158, ink))
  p.push(T(336, 212, 'z', ink, '600', 11.5, 'end'))
  p.push(T(328, 232, 'w', ink, '600', 11.5, 'end'))
  p.push(L(340, 208, 372, 208, ink))
  p.push(L(332, 228, 336, 228, ink))
  p.push(`<polygon points="336,221 336,235 348,228" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(`<circle cx="351.5" cy="228" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(355, 228, 372, 228, ink))
  p.push(T(363, 222, "w'", muted, '600', 10, 'end'))
  p.push(`<rect x="372" y="196" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 222, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="218" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 218, 480, 182, ink))
  p.push(`<rect x="480" y="146" width="50" height="48" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(505, 174, 'NOR', ink, '600', 11))
  p.push(`<circle cx="533.5" cy="170" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(537, 170, 566, 170, ink, 1.4))
  p.push(T(574, 175, 'H', ink, '700', 13, 'start'))
  p.push(T(440, 228, "((x+y)' + (z+w')')'  =  (x+y)(z+w')", ink, '400', 11, 'start'))
  p.push(T(440, 250, 'census: 3 NOR2 + 1 inverter (NOR as NOT)', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="H from zeros to NOR-NOR: on the left the four-variable map with ones at 4, 6, 7, 8, 10, 11, 12, 14, 15 and the seven zeros shaded, the top-row quad x-prime y-prime outlined solid and the zw equals 01 column quad z-prime w outlined dashed, the two quads sharing m1, so H prime equals x-prime y-prime plus z-prime w and H equals (x plus y)(z plus w-prime) at four literals against the ones' best SOP of eight; on the right the OR-AND winner re-wired gate for gate as NOR of x and y and NOR of z and w-prime feeding an output NOR, with one inverter manufacturing w-prime, census three two-input NORs plus one inverter." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the BCD greater-than-4 detector map with its three groups. */
function dld3RBcdSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The BCD greater-than-4 detector — six X cells buy four literals', ink, '700', 13.5, 'start'))
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 90, y0 = 64, cw = 52, ch = 52
  p.push(T(x0, 44, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 56, gray[c], muted, '600', 11))
  p.push(T(62, 94, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      if (m >= 10) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${warn}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 12, `${m}`, muted, '400', 9, 'start'))
      if (m >= 10) p.push(T(cx + 26, cy + 35, 'X', warn, '700', 14))
      else if (m > 4) p.push(T(cx + 26, cy + 35, '1', ink, '700', 14))
      else p.push(T(cx + 26, cy + 35, '0', muted, '400', 14))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${x0 + cw * k}" y1="${y0}" x2="${x0 + cw * k}" y2="${y0 + ch * 4}" stroke="${muted}" stroke-width="0.8"/>`)
    p.push(`<line x1="${x0}" y1="${y0 + ch * k}" x2="${x0 + cw * 4}" y2="${y0 + ch * k}" stroke="${muted}" stroke-width="0.8"/>`)
  }
  // the three groups: B3 octet (both bottom rows), B2B1 quad, B2B0 quad
  p.push(`<rect x="${x0 + 4}" y="${y0 + 2 * ch + 4}" width="${cw * 4 - 8}" height="${2 * ch - 8}" fill="none" stroke="${accent}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + 2 * cw + 8}" y="${y0 + ch + 8}" width="${2 * cw - 16}" height="${2 * ch - 16}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 12}" y="${y0 + ch + 12}" width="${2 * cw - 24}" height="${2 * ch - 24}" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  // legend
  p.push(`<line x1="330" y1="74" x2="354" y2="74" stroke="${accent}" stroke-width="2"/>`)
  p.push(T(360, 78, 'B3 — the octet {8–15} on the B3 = 1 rows, sweeping dc 10–15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="100" x2="354" y2="100" stroke="${accent2}" stroke-width="2"/>`)
  p.push(T(360, 104, 'B2B1 — the quad {6, 7, 14, 15}, leaning on dc 14 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="126" x2="354" y2="126" stroke="${success}" stroke-width="2"/>`)
  p.push(T(360, 130, 'B2B0 — the quad {5, 7, 13, 15}, leaning on dc 13 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="148" x2="660" y2="148" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(T(330, 172, 'with the freedom: B3 + B2B1 + B2B0 — 5 literals (1 + 2 + 2)', ink, '700', 12, 'start'))
  p.push(T(330, 196, "without: x'yw + x'yz + xy'z' — 9 literals over Σ(5,6,7,8,9)", ink, '400', 11.5, 'start'))
  p.push(T(330, 220, 'the freedom is worth 9 − 5 = 4 literals; digits 0–9 all verify', success, '600', 11.5, 'start'))
  p.push(T(330, 244, 'the X cells are choices, not obligations — spend, never force', warn, '600', 11, 'start'))
  p.push(T(14, 296, 'valid digits 0–9 · the six cells 10–15 never occur in BCD, so each may answer 0 or 1', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 306" role="img" aria-label="The BCD greater-than-4 detector on the sixteen-cell map: digits 5 through 9 carry 1, digits 0 through 4 carry 0, and the six never-occur cells 10 through 15 carry X; the B3 octet in blue sweeps both B3 equals 1 rows including all six dc cells, the B2B1 quad in violet covers 6, 7, 14 and 15 leaning on dc 14 and 15, and the B2B0 quad in green dashed covers 5, 7, 13 and 15 leaning on dc 13 and 15; the cover B3 plus B2B1 plus B2B0 costs 5 literals against the pure SOP's 9, a saving of four literals, with all ten digits 0 through 9 still verifying." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the full Quine-McCluskey chart of Run 2, dc column apart. */
function dld3RQmChartSvg(): string {
  const ink = '#1e293b', muted = '#64748b', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'QM Run 2 — the chart that forces its own answer', ink, '700', 13.5, 'start'))
  p.push(T(290, 42, 'rows = prime implicants · columns = the ten real 1s', muted, '400', 10.5))
  const cols = ['0', '1', '2', '3', '4', '6', '8', '9', '10', '14']
  const gx = 110, gy = 64, cw = 36, rh = 34
  for (let j = 0; j < 10; j++) p.push(T(gx + cw * j + cw / 2, 54, cols[j], ink, '600', 10.5))
  p.push(T(510, 54, '11', warn, '700', 10.5))
  const essential = [1, 3, 4, 6, 7, 9]
  for (const j of essential) p.push(`<rect x="${gx + cw * j}" y="${gy}" width="${cw}" height="${rh * 3}" fill="${success}" fill-opacity="0.14"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="${warn}" fill-opacity="0.08"/>`)
  p.push(`<rect x="${gx}" y="${gy}" width="${cw * 10}" height="${rh * 3}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 10; k++) p.push(`<line x1="${gx + cw * k}" y1="${gy}" x2="${gx + cw * k}" y2="${gy + rh * 3}" stroke="${muted}" stroke-width="0.8"/>`)
  for (let k = 1; k < 3; k++) p.push(`<line x1="${gx}" y1="${gy + rh * k}" x2="${gx + cw * 10}" y2="${gy + rh * k}" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="none" stroke="${warn}" stroke-width="1.2"/>`)
  const rowY = [0, 1, 2].map((r) => gy + rh * r + rh / 2 + 4)
  const rows = ["x'w'", "zw'", "y'"]
  for (let r = 0; r < 3; r++) p.push(T(gx - 8, rowY[r], rows[r], ink, '600', 11, 'end'))
  const X = (j: number, r: number): string => T(gx + cw * j + cw / 2, rowY[r], 'X', ink, '700', 12)
  for (const j of [0, 2, 4, 5]) p.push(X(j, 0))
  for (const j of [2, 5, 8, 9]) p.push(X(j, 1))
  for (const j of [0, 1, 2, 3, 6, 7, 8]) p.push(X(j, 2))
  p.push(T(510, rowY[2], 'X', warn, '700', 12))
  const cov = ['covers {0, 2, 4, 6}', 'covers {2, 6, 10, 14}', 'covers {0,1,2,3,8,9,10,11}']
  for (let r = 0; r < 3; r++) p.push(T(544, rowY[r], cov[r], muted, '400', 10.5, 'start'))
  p.push(T(510, 186, 'dc — never an obligation', warn, '600', 10.5))
  p.push(T(14, 186, "single-X columns: m1, m3, m8, m9 (only y') · m4 (only x'w') · m14 (only zw')", ink, '400', 11, 'start'))
  p.push(T(14, 210, 'all three prime implicants are essential — and the essentials alone cover every real 1', ink, '600', 11.5, 'start'))
  p.push(T(14, 234, "forced minimum cover: x'w' + zw' + y' — 5 literals, engine-verified", success, '700', 12, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 248" role="img" aria-label="The full Quine-McCluskey chart of Run 2: rows x-prime w-prime, z w-prime and y-prime against the ten real one-columns 0, 1, 2, 3, 4, 6, 8, 9, 10 and 14, with the six single-X columns for minterms 1, 3, 4, 8, 9 and 14 shaded green — minterm 4 is reached only by x-prime w-prime, minterm 14 only by z w-prime, and minterms 1, 3, 8 and 9 only by y-prime; the dc column 11 stands apart in amber, never an obligation, so all three prime implicants are essential and the forced cover x-prime w-prime plus z w-prime plus y-prime costs five literals." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'Rung Four: Freedom and the Algorithm' },

  {
    kind: 'para',
    text: "Rung four breaks the assumption that every input combination promises an output. A decimal digit encoded as $B_3B_2B_1B_0$ uses only the ten cells 0–9. The six combinations 10–15 can never occur, so the specification is silent there. And silence is freedom: the designer may answer 0 or 1 in each forbidden cell, whichever buys the cheaper circuit. Seat 1.6's code census — BCD, excess-3, 2421 — becomes, in this unit, a catalog of freedom maps. Each code forbids exactly six combinations, and each forbids different ones, so the don't-cares are a property of the code, not of the function. The designer therefore reads the code before reading the function.",
  },

  {
    kind: 'para',
    text: "The greater-than-4 detector prices the freedom exactly. Without the don't-cares, the five real 1s — the digits 5, 6, 7, 8, 9 — minimize to the pure SOP $x'yw + x'yz + xy'z'$, engine-verified equal to $\\Sigma(5,6,7,8,9)$ at three terms of three literals, nine in all. Spend the six X cells where the groups grow and the answer collapses to $B_3 + B_2B_1 + B_2B_0$ — five literals, priced 1 + 2 + 2 — engine-verified on all ten digits 0 through 9. The chosen form answers 1 on all six forbidden rows: the $B_3$ octet sweeps the whole band 10–15, while the $B_2B_1$ and $B_2B_0$ quads lean on the cells 13, 14 and 15. Four literals saved — 9 down to 5 — for the price of reading the code.",
  },

  {
    kind: 'equation',
    latex: "F_{>4} \\;=\\; B_3 + B_2B_1 + B_2B_0 \\quad (1 + 2 + 2 = 5 \\text{ literals}) \\qquad \\text{vs} \\qquad x'yw + x'yz + xy'z' \\quad (3 \\times 3 = 9)",
    note: "The same detector with and without the don't-cares: the five-literal form is engine-verified on the digits 0–9, the nine-literal pure SOP as $\\Sigma(5,6,7,8,9)$ on all 16 rows, and the freedom is worth exactly four literals here — bought by reading the code, not by cleverness with the function.",
  },

  {
    kind: 'table',
    caption: "The never-occur census of the three decimal codes, engine-counted — each code plants a different freedom map, so the don't-cares are a property of the code, not of the function.",
    head: ['code', 'valid digit cells', 'never-occur (the dc set)', 'size'],
    rows: [
      ['BCD (8421)', '0–9', '{10, 11, 12, 13, 14, 15}', '6 combos'],
      ['excess-3', '3–12', '{0, 1, 2, 13, 14, 15}', '6 combos'],
      ['2421', '0–4 and 11–15', '{5, 6, 7, 8, 9, 10}', '6 combos'],
    ],
  },

  {
    kind: 'para',
    text: "The discipline that keeps freedom honest is one sentence: an X may join any group or none, but a group may never require a cell the specification forbids — spend a don't-care, never force one. A cover that includes a dc cell is choosing that cell's answer. And a design that needed a dc cell to reach a real 1 would be an error, because the forbidden input never arrives to deliver it. In the detector, the $B_3$ group spends cells 10–15 as 1s by choice — the function is merely allowed to answer 1 there — while the ten real digits remain the only obligations. The chart method below makes the same distinction structural: dc columns are drawn apart, because they are never cover obligations.",
  },

  {
    kind: 'para',
    text: "The tabulation method — Quine's combine loop of 1952 and McCluskey's chart of 1956 — is the map's algorithmic twin: stage one generates every prime implicant by systematic combination, stage two selects a minimum cover by chart bookkeeping. Run 1 proved the kinship on the unit's own flagship. $F = \\Sigma(0,1,2,5,6,7)$ sorts into 1-count groups — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111 — and the combine loop produces exactly the map's six pairs, $x'y'$, $x'z'$, $y'z$, $yz'$, $xz$, $xy$, with no second-level combines, so all six are prime. The chart then reproduces the tie: every minterm column carries exactly two X's, no essential exists, and the engine's minimum covers are the same two three-pair selections the map found — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way. The cyclic map and the cyclic chart are one object in two notations.",
  },

  {
    kind: 'algorithm',
    title: 'The tabulation method — two stages, one algorithm',
    lines: [
      { code: 'STAGE I — sort the 1s (plus any spent X cells) into groups by 1-count', note: 'only groups in adjacent counts can differ by one bit, so the sort prunes the search' },
      { code: 'combine each cross-group pair differing in one bit; tick both parents', note: 'the combined term inherits a dash where the bit differed — one literal has dropped' },
      { code: 'recurse on the combined lists until nothing combines', note: 'second-level combines build quads, then octets — the map does this by eye' },
      { code: 'collect every un-ticked term: these are the prime implicants', note: 'a term nobody absorbed is maximal — prime by construction' },
      { code: 'STAGE II — chart: rows = PIs, columns = the real 1s only', note: "dc columns are drawn apart; a don't-care is never a cover obligation" },
      { code: 'mark X wherever a PI covers a column', note: 'the chart is a set-cover matrix in disguise' },
      { code: 'every single-X column makes its PI essential — take all essentials', note: 'Run 2 found six single-X columns; Run 1 found none' },
      { code: 'cover any remaining columns with the fewest PIs; ties may remain', note: "Run 1's tie: two 6-literal covers — the cyclic chart" },
    ],
    note: "The map does stage I by eye and stage II by instinct; the algorithm does both by bookkeeping, which is why it scales past the eye's ceiling. Run 1 reproduces the cyclic flagship exactly; Run 2 forces a unique cover.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Spend d(11) and watch the octet $y'$ appear (QM Run 2)",
    steps: [
      "Take Run 2's specification: $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$ — ten real 1s and one free cell, the exercise-scale witness of seat 3.4.",
      "So, run stage I: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — among them $x'y' = \\{0,1,2,3\\}$, $xy' = \\{8,9,10,11\\}$, $x'w' = \\{0,2,4,6\\}$ and $zw' = \\{2,6,10,14\\}$ — and the ladder ends in one octet.",
      "Now, the dc question: cell 11 (1011) is a don't-care, and spending it as a 1 makes the quads $x'y'$ and $xy'$ differ only in $x$ — so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$, dropping $x$ and $x'$ together.",
      "Check the counterfactual: without d(11) — or spending it as a 0 — cell 11 is dead, $xy'$ collapses back to $\\{8,9,10\\}$, the octet $y'$ cannot exist, and the chart loses its strongest row.",
      "So, three terms survive uncombined: $x'w'$ covering $\\{0,2,4,6\\}$, $zw'$ covering $\\{2,6,10,14\\}$, and $y'$ covering $\\{0,1,2,3,8,9,10,11\\}$ — stage I done, all three engine-pinned.",
      "Now, stage II: chart the ten real 1s with the dc column drawn apart, and hunt single-X columns — m1, m3, m8 and m9 are reached only by $y'$; m4 only by $x'w'$; m14 only by $zw'$.",
      "Hence all three prime implicants are essential, and the essentials alone cover every real 1: the minimum cover $x'w' + zw' + y'$ is forced at 5 literals, engine-verified on all 16 rows — one spent X bought an octet and a forced answer.",
    ],
    answer: "Spending d(11) as a 1 lets $x'y'$ and $xy'$ merge into the octet $y'$; the three PIs $x'w'$, $zw'$, $y'$ are all essential, and the forced cover $x'w' + zw' + y'$ costs 5 literals.",
  },

  {
    kind: 'para',
    text: "Why bother, when the map already works? Because the combine loop is mechanical — sort, pair, tick — and the chart is a set-cover computation, so a computer runs the method past ten variables, where maps die at five or six. The honest costs: the prime-implicant set itself can grow exponentially in the worst case, which is why industrial synthesis tools extend the method with heuristic simplifiers rather than enumerating blindly. And the examination floor stays human. GATE's Digital Logic section asks the three- and four-variable cases by hand, which is exactly the scale this unit's witnesses live at.",
  },

  {
    kind: 'para',
    text: "Rung four, certified: freedom is priced by the code, spent by the map or the chart, and never allowed to force an answer the specification forbids. The ladder now stands complete — placement, four-variable geometry, wiring, freedom — and each rung was recomputed cold from its pinned witness in this review. What remains is the review's second movement: connecting the seats to each other and to the neighbours outside this unit. The cross-seat table and the self-test below are for exactly that.",
  },

  { kind: 'heading', text: 'The Cross-Seat Connections' },

  {
    kind: 'para',
    text: "A unit is a pipeline, not a playlist, and the connections are where examinations live. Every seat of this unit consumes something an earlier seat produced and produces something a later seat consumes. The table below names each link and the law that carries it. Read a row as a directed edge: the *from* column is the supply, the *to* column is the customer, and the middle column is the wire between them. The self-test at the end spends exactly these seams, so a missed connection here is a dropped mark there.",
  },

  {
    kind: 'table',
    caption: 'The cross-seat connections — every arrow engine-pinned somewhere in this unit, and each one re-walked by a drill of the self-test.',
    head: ['from', 'to', 'what travels (the law or object)', 'where this review spends it'],
    rows: [
      ['ch. 2 seat 2.3 — Σ-lists', 'every map placement (3.1, 3.2)', 'the minterm number names the cell — $\\Sigma(0,1,2,5,6,7)$ fills six cells before any geometry starts', 'Illustration 1; self-test L1'],
      ['ch. 2 seat 2.2 — De Morgan', 'every NAND/NOR re-wire (3.3)', "$(ab)' = a' + b'$ — one bar turns AND-OR into NAND-NAND and OR-AND into NOR-NOR", 'Illustration 2; self-test L2'],
      ['ch. 2 seat 2.4 — NAND universality', "3.3's two-level law", 'a board of one gate type can realize anything — the two-level laws say how, gate for gate', "the cyclic cover's net census"],
      ['ch. 1 seat 1.6 — BCD and excess-3 codes', "3.4's don't-care sets", "each code's six never-occur cells are its freedom map — BCD, excess-3 and 2421 forbid different cells", 'the > 4 detector: 9 vs 5 literals'],
      ["3.1's prime implicants", "3.4's chart rows", "the map's maximal groups are the tabulation method's un-combined terms — one object, two notations", 'QM Run 1 reproduces the cyclic tie'],
      ["3.2's POS winner", "3.3's NOR-NOR customer", "$H = (x + y)(z + w')$ at 4 literals re-wires into three NORs and an inverter", 'Illustration 2'],
      ["3.4's minimal forms", "ch. 4's design inputs", 'the minimal SOP or POS is what chapter 4 wires into adders, code converters and multiplexers', 'the bridge section below'],
    ],
  },

  {
    kind: 'para',
    text: "Three of these edges point backward into chapter 2 and chapter 1, one points forward into chapter 4, and the rest are the unit's internal seams. The backward edges are the supplies — Σ-lists, De Morgan, universality, the codes — and they explain why this unit could move so fast: the gifts were already banked. The internal seams are the ladder itself: the prime implicant crossing from map to chart, and the POS winner crossing from reading to wiring, are the two moves a mixed examination question loves to join. The single forward edge hands every minimal form to chapter 4, and it deserves its own section. In five-year-old words: think of the four seats as four rooms in a corridor — each room hands its finished toy to the next, and chapter 4 is simply the door at the end.",
  },

  { kind: 'heading', text: 'The Bridge to Chapter 4: Where Simplification Sits' },

  {
    kind: 'para',
    text: "Combinational design runs a four-step procedure: specification, truth table, simplification, circuit. The specification states the problem in words; the truth table enumerates every input combination and its required output; simplification turns that table into the cheapest expression this unit knows how to find; the circuit realizes the expression in the gate family of choice. Chapter 3 owns exactly one arrow of that pipeline — truth table to simplification — but it is the arrow every later step stands on, because an unreduced table makes an unwireable circuit. Chapter 4 will own the whole pipeline end to end, and this unit is the middle it is built on.",
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Specification — state the job in words: add two bits, convert BCD to excess-3, route one of four inputs to a single output.',
      'Truth table — enumerate every input combination and write the required output: the Σ-lists of seat 2.3 are born on this step.',
      "Simplification — this unit's whole craft: place the map, group biggest-first, ship the essentials, spend the don't-cares, and price SOP against POS before committing.",
      'Circuit — draw the two-level net for the winner and re-wire it to the family of choice: NAND-NAND for SOP shapes, NOR-NOR for POS shapes.',
    ],
  },

  {
    kind: 'para',
    text: "Chapter 4 walks that procedure for the classic blocks: the half and full adders, the code converters, the multiplexers and decoders. Each of those designs begins exactly where this unit ends — a truth table waiting to be simplified — and two of this review's witnesses are previews of its customers. The greater-than-4 detector is a code converter's flag bit in miniature, don't-cares and all; H's POS-to-NOR chain is the wiring stage of any POS-shaped specification. When chapter 4 asks how an adder's carry is built or how a converter's outputs minimize, the answer will be a map, a chart, or a re-wire from this unit.",
  },

  {
    kind: 'para',
    text: "So the unit closes where it opened: chapter 2 gave the algebra, and chapter 3 taught us to see it, wire it, and spend its freedoms. The seeing is the map — Gray geometry, wraparound, the biggest legal group. The wiring is De Morgan — two-level laws, bubbles paired, one gate type. The freedom is the code — don't-cares spent, never forced, and the tabulation method when the eye gives out. The review's method has been to recompute each flagship cold and then connect it, because a chain you can recompute is a chain you own. The self-test below is the certificate: work it without scrolling back, and Unit 3 is yours.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The unit in one sentence — and why examinations keep asking it',
    text: "Place the list, group biggest-first, ship the essentials, price both populations, spend the freedom, and re-wire the winner — that is the whole unit in one breath. Minimization is the most-asked skill in GATE's Digital Logic section, and the pinned witnesses of this unit are exactly its drill set: the cyclic tie, the corner quad, the POS-by-zeros, the NAND-NAND census, the don't-care discount, and the forced chart. Every one of them has been recomputed cold in this review, and the self-test below re-runs them without a net.",
  },

  {
    kind: 'para',
    text: "The self-test is deliberately bigger than a usual seat's: ten drills across three levels, every one set on an engine-pinned witness. Work the L1 placements cold first, then the L2 chains that cross seats — POS to re-wiring — and finally the L3 freedoms, ending with a full tabulation run. If a drill sends you scrolling back, the ladder panel names the rung to re-climb; if none does, Unit 3 is yours and chapter 4 is open.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'On the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$, the essentiality census — pairs per minterm — reads:',
        options: [
          'every count is 1, so all six pairs are essential',
          'm0 and m7 have count 1; the rest have count 2',
          'every count is 3, so no pair is prime',
          'the counts alternate 1 and 2 around the map',
          'every count is 2 — no essential exists, and two 6-literal covers tie',
        ],
        answer: 4,
        explain: "The engine census is $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$ — every 1 sits in exactly two pairs, so no prime implicant owns a private minterm and none is essential; the two engine-verified minimum covers, $x'y' + yz' + xz$ and $x'z' + y'z + xy$, tie at six literals. The all-counts-1 option would make every pair essential — a different map's behaviour, not this one's. The m0-and-m7 option invents private owners where the census says 2. The all-counts-3 option confuses this map with $G = \\Sigma(1,3,4,5,7)$, where m5 alone sits in three pairs. The alternating option is fiction — the census is uniform.",
      },
      {
        q: 'The four corner cells of a four-variable map form one legal quad because —',
        options: [
          "both axes wrap, so the corners share $y = 0$ and $w = 0$ and read $y'w'$",
          'the corners are adjacent to the cells at the map\u2019s centre',
          'diagonal cells are always adjacent on a Gray-coded map',
          'the corners share $x = 0$ and $z = 0$',
          'any four 1s on the map may be grouped into one term',
        ],
        answer: 0,
        explain: "Rows and columns both wrap, so $\\{m_0, m_2, m_8, m_{10}\\}$ are mutual neighbours; inside that quad $x$ and $z$ each take both values while $y = 0$ and $w = 0$ hold throughout, so it reads $y'w'$ — engine-pinned on this unit's witnesses $F$ and $E$. The centre-cells option is geometry fiction: corners touch no centre cell. The diagonal option is the classic error — adjacency means differing in exactly one bit, which diagonal cells never do. The $x = 0$, $z = 0$ option fails because the four corners realize all four $xz$ combinations. The any-four-1s option forgets the $2^k$-rectangle law: only legal Gray-space rectangles group.",
      },
      {
        q: "Grouping the zeros of the POS witness $H$ gives $H' = x'y' + z'w$. One De Morgan crossing then yields —",
        options: [
          "$x'y' + z'w$ — the zero reading is already the answer",
          "$(x' + y')(z' + w)$",
          "$x'y'z'w$",
          "$(x + y)(z + w')$",
          "$(x + y')(z + w)$",
        ],
        answer: 3,
        explain: "Complementing the zero reading gives $H = (H')' = (x'y' + z'w)' = (x'y')'(z'w)' = (x + y)(z + w')$ — the complement of a sum is the product of the complements, and each product flips literal by literal — engine-verified against H's ones-list on all 16 rows at 4 literals. The first option forgets the complement entirely and returns $H'$, not $H$. The second pushes the bar in but never flips the literals. The third multiplies the groups together, which is neither De Morgan nor any law of this unit. The fifth flips the wrong variable in each factor — the complement of $x'y'$ is $(x + y)$, not $(x + y')$.",
      },
      {
        q: "The BCD greater-than-4 detector costs 9 literals as a pure SOP. Spending the six don't-cares brings the price to —",
        options: [
          '8 — one literal saved per forbidden cell',
          '5: $B_3 + B_2B_1 + B_2B_0$, priced 1 + 2 + 2',
          '6 — the six dc cells each save one literal',
          '3 — one per term',
          '9 — the dc cells cannot change the minimum',
        ],
        answer: 1,
        explain: "With the freedom spent, the engine-pinned answer is $B_3 + B_2B_1 + B_2B_0$ — five literals at 1 + 2 + 2, verified on all ten digits 0 through 9 — against the pure SOP $x'yw + x'yz + xy'z'$ at three terms of three literals, 9 in all. The 8 option counts cells instead of literals and misses the saving. The 6 option quotes the number of dc cells; the actual saving is 9 − 5 = 4. The 3 option counts terms, not literals. The 9 option denies the pinned four-literal discount that don't-cares exist to deliver.",
      },
      {
        q: "In the tabulation run on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$, spending d(11) as a 1 lets the quads $x'y'$ and $xy'$ merge into —",
        options: [
          "the quad $y'z$, covering $\\{2,3,10,11\\}$",
          "the octet $z'w'$, covering the $z = 0, w = 0$ cells",
          "the octet $y'$, covering $\\{0,1,2,3,8,9,10,11\\}$",
          "the octet $x'$, covering the $x = 0$ layer",
          "nothing — a don't-care never changes the prime implicants",
        ],
        answer: 2,
        explain: "The two quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$ — the engine's pinned combine, and the strongest row of the chart that follows. The $y'z$ option is a different pinned quad, built from $x'y'z + xy'z$, not the merger of the two named groups. The $z'w'$ option is not even an implicant here: it would need cell 12, which is a 0. The $x'$ option would need cells 5 and 7, both 0s on this function. The nothing option is backwards — d(11) exists precisely to complete $xy'$, which is why the cell is spent, never ignored.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Whole-Unit Self-Test',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Place $F = \\Sigma(0,2,4,6)$ on the three-variable map and read the simplest form. Name the law that legalizes your group.',
            solution: [
              'Take the Σ-list onto the Gray columns: the 1s land in the $yz = 00$ column ($m_0$, $m_4$) and the $yz = 10$ column ($m_2$, $m_6$) — the two end columns of the map.',
              'So, invoke the wraparound law: the end columns both carry $y = 0$ and are therefore adjacent, so the four 1s form ONE legal quad spanning both.',
              'Now, read the constants: $z = 0$ inside the whole group, while $x$ takes both values across the rows and $y$ takes both values across the end columns.',
              'Check the price: the quad keeps a single literal, where the same cells read as two separate column pairs would keep four — two pairs × two literals.',
              "Hence $F = z'$ — engine-verified on all 8 rows; the wraparound law turned two columns into one group.",
            ],
            answer: "$F = z'$ (the wraparound quad — one literal; two separate pairs would cost 4)",
          },
          {
            q: 'A three-variable map shows 1s exactly on the quad $\\{1,3,5,7\\}$ and the pair $\\{6,7\\}$. Write $F$ in simplest form and price it.',
            solution: [
              'Take the quad first: cells 1, 3, 5 and 7 all carry $z = 1$, with $x$ and $y$ each taking both values inside — the engine-pinned quad reading $z$.',
              'So, take the pair: $m_6$ and $m_7$ share $x = 1$ and $y = 1$, differing only in $z$ — the engine-pinned pair reading $xy$.',
              'Now, assemble: $F = z + xy$, and the two groups share $m_7$ — a legal overlap, since groups may intersect.',
              'Check the census from the pinned adjacency table: the neighbours of $m_6$ are $\\{2, 4, 7\\}$ and only $m_7$ is a 1, so the pair is forced; and the only quad through $m_1$ is $\\{1,3,5,7\\}$ itself.',
              'Hence $F = z + xy$ at $1 + 2 = 3$ literals — a pinned quad plus a pinned pair.',
            ],
            answer: '$F = z + xy$ — 3 literals (the quad $z$ plus the pair $xy$, sharing $m_7$)',
          },
          {
            q: "Expand $F = x'z + y'z$ to its Σ-list, place the 1s, and certify whether the given form is already minimal.",
            solution: [
              "Take each product to its minterms: $x'z$ fixes $x = 0$, $z = 1$ with $y$ free, so $x'z = \\Sigma(1,3)$; $y'z$ fixes $y = 0$, $z = 1$ with $x$ free, so $y'z = \\Sigma(1,5)$.",
              'So the union list is $F = \\Sigma(1,3,5)$ — 2.3\u2019s expansion law turned into a placement.',
              "Now, hunt pairs inside the 1s: $\{1,3\} = x'z$ and $\{1,5\} = y'z$; $m_3$ and $m_5$ have no other 1-neighbour, so no quad can form.",
              'Check the owner census: $m_3$ sits in exactly one pair and $m_5$ in exactly one — both pairs essential, with $m_1$ legally shared.',
              "Hence $F = x'z + y'z$ at 4 literals — the given expression was already minimal, and the census is the certificate.",
            ],
            answer: "$F = \\Sigma(1,3,5) = x'z + y'z$ — already minimal (both pairs essential), 4 literals",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ off the four-variable map: name the two groups, and prove that the corner quad is essential.',
            solution: [
              'Take the placement: the $z = 1$ columns fill as the octet $\\{2,3,6,7,10,11,14,15\\}$, engine-pinned to read $z$ in a single literal.',
              "So, the corners $\\{0,2,8,10\\}$ carry the remaining 1s at $m_0$ and $m_8$ — with $m_2$ and $m_{10}$ already covered, since overlap is legal — and form the wraparound quad $y'w'$.",
              "Now, the essentiality proof: $m_0$'s only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = y'z'w'$, and both are subsumed by the corner quad — so the quad is $m_0$'s only prime implicant, and the same holds at $m_8$.",
              "Check the price of ignoring it: pairing m0–m2 and m8–m10 separately costs $x'y'w' + xy'w' = 6$ literals against the quad’s 2.",
              "Hence $E = z + y'w'$ — one octet plus one essential corner quad, engine-verified on all 16 rows.",
            ],
            answer: "$E = z + y'w'$ — the octet $z$ plus the essential corner quad $y'w'$",
          },
          {
            q: 'Take $H$ — ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ — from its zeros to a NOR-NOR net: group the zeros, cross to the POS, price both populations, and give the net census.',
            solution: [
              'Take the two populations: nine 1s against seven 0s — the zeros are sparser, so they take the grouping.',
              "So, group the zeros: the top row $xy = 00$ is the quad $\{0,1,2,3\} = x'y'$, and the column $zw = 01$ is the quad $\{1,5,9,13\} = z'w$ — sharing $m_1$ legally.",
              "Now, read the complement and cross one bar: $H' = x'y' + z'w$, so $H = (x'y' + z'w)' = (x + y)(z + w')$ — engine-verified on all 16 rows.",
              "Check the price both ways: the POS costs 2 × 2 = 4 literals, while the engine's minimum SOP of the ones is $yw' + yz + xw' + xz$ at 8 — the POS wins this function.",
              "So, re-wire the winner by the two-level law: OR-AND becomes NOR-NOR gate for gate — $\\mathrm{NOR}(x, y)$ and $\\mathrm{NOR}(z, w')$ into an output NOR, with one inverter manufacturing $w'$.",
              'Hence the census: three 2-input NORs plus one inverter — four gates of a single type, every bubble paired.',
            ],
            answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as 3 NOR2 + 1 inverter",
            figures: [
              {
                caption:
                  "H from zeros to NOR-NOR in one picture: the seven 0s shaded with both 0-quads outlined — the top row x'y' (solid) and the zw = 01 column z'w (dashed), sharing m1 — giving H' = x'y' + z'w and H = (x + y)(z + w') at 4 literals; on the right the OR-AND winner re-wired gate for gate into NOR(x, y) and NOR(z, w') feeding an output NOR, one inverter for w', census 3 two-input NORs + 1 inverter.",
                svg: dld3RZerosNorSvg(),
              },
            ],
          },
          {
            q: "Re-wire the cyclic cover $A = x'y' + yz' + xz$ as a NAND-NAND net, give the complete gate census, and name the law that certifies the conversion.",
            solution: [
              'Take cover A — one of the two engine-verified 6-literal minima of the cyclic flagship $\\Sigma(0,1,2,5,6,7)$.',
              'So, apply the two-level NAND law: complement the whole SOP once and push the bar inward — the OR of products becomes a NAND of NANDs, gate for gate.',
              "Now, build it: three two-input NANDs compute $(x'y')'$, $(yz')'$ and $(xz)'$, and one three-input NAND combines them: $\\big((x'y')' \\cdot (yz')' \\cdot (xz)'\\big)' = x'y' + yz' + xz$.",
              "Check the census: the complemented literals $x'$ and $z'$ cost two input inverters (tied-input NANDs), so the net is 2 NOT + 3 two-input NAND + 1 three-input NAND — engine-simulated equal to $F$ on all 8 rows.",
              "Hence six gates, one gate type, certified by De Morgan — $(ab)' = a' + b'$ on all four rows — with every bubble paired at every hop.",
            ],
            answer: 'census: 2 NOT + 3 two-input NAND + 1 three-input NAND — one gate type, certified by De Morgan',
          },
          {
            q: 'On the five-variable witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$: which group merges across the two layers, which term keeps its layer literal, and why?',
            solution: [
              'Take the layer split: layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$ — engine-pinned.',
              "So, hunt mirror images: the $z = 0$, $w = 0$ quad exists on both layers, so the two quads merge into the octet $z'w'$ and the layer variable $A$ drops out.",
              "Now, the lone-layer case: the pair $\\{3,7\\}$ lives only on layer $A = 0$; a cross-layer pair $\\{3,19\\}$ would drop $A$, but $m_{19}$ is a 0 — so the pair must carry $A'$.",
              "Check the result: $K_2 = z'w' + A'x'zw$, engine-verified on all 32 rows.",
              "Hence the layer law: same cell on both layers — merge and drop $A$; single layer only — keep the layer literal.",
            ],
            answer: "$K_2 = z'w' + A'x'zw$ — the $z'w'$ octet merges across layers; the pair $\\{3,7\\}$ keeps $A'$ because $m_{19}$ is a 0",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Design the BCD greater-than-4 detector twice — once ignoring the don't-cares, once spending them — and account for the cover's answers on the six forbidden cells.",
            solution: [
              "Take the specification: $F = 1$ for the digits 5–9 of a BCD digit $B_3B_2B_1B_0$; the six combinations 10–15 never occur, so they are don't-cares.",
              "So, first pass without the freedom: the pure SOP over the real 1s is $x'yw + x'yz + xy'z' = \\Sigma(5,6,7,8,9)$ — three terms of three literals, 9 in all, engine-pinned.",
              'Now, spend the freedom where groups grow: the $B_3$ octet sweeps the whole forbidden band, $B_2B_1$ leans on cells 14 and 15, $B_2B_0$ leans on 13 and 15 — and the cover collapses to $B_3 + B_2B_1 + B_2B_0$.',
              'Check the ledger: the chosen form answers 1 on all six forbidden rows — a free choice, since those inputs never arrive — and verifies on all ten real digits 0–9.',
              'Hence the price: 5 literals (1 + 2 + 2) against 9 — the freedom is worth exactly four literals on this function.',
            ],
            answer: "with dc: $B_3 + B_2B_1 + B_2B_0$ (5 literals); without: $x'yw + x'yz + xy'z'$ (9) — dc saves 4",
            figures: [
              {
                caption:
                  'The BCD greater-than-4 detector on the sixteen-cell map: digits 5–9 carry 1, digits 0–4 carry 0, and the six never-occur cells 10–15 carry X; the B3 octet (blue) sweeps the whole forbidden band, the B2B1 quad {6, 7, 14, 15} (violet) leans on dc 14 and 15, and the B2B0 quad {5, 7, 13, 15} (green, dashed) leans on dc 13 and 15 — B3 + B2B1 + B2B0 at 5 literals against the pure SOP\u2019s 9.',
                svg: dld3RBcdSvg(),
              },
            ],
          },
          {
            q: 'Run the tabulation method on the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: give the 1-count groups, the prime implicants, and the chart verdict.',
            solution: [
              'Take stage I: sort by 1-count — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111.',
              "So, combine across adjacent groups: every combine is a pair — $x'y'$ over $\\{0,1\\}$, $x'z'$ over $\\{0,2\\}$, $y'z$ over $\\{1,5\\}$, $yz'$ over $\\{2,6\\}$, $xz$ over $\\{5,7\\}$, $xy$ over $\\{6,7\\}$.",
              'Now, recurse: nothing combines at the second level, so all six pairs are prime implicants — the map\u2019s verdict, reproduced by bookkeeping.',
              'Check stage II: chart the six PIs against the six 1s — every column carries exactly two X\u2019s, the census $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$, so no single-X column exists and no PI is essential.',
              "Hence the engine's two minimum covers — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way: the cyclic chart, exactly the cyclic map.",
            ],
            answer: "six PIs, no essential (every column two X's); minimum covers $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ at 6 literals",
          },
          {
            q: 'Run the tabulation method on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$: find the prime implicants, read the essential columns, and state the forced cover.',
            solution: [
              "Take stage I with $d(11)$ spent as a 1: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — and the quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$.",
              "So, three terms survive uncombined: $x'w'$ over $\\{0,2,4,6\\}$, $zw'$ over $\\{2,6,10,14\\}$, and $y'$ — the three prime implicants, engine-pinned.",
              "Now, stage II: chart the rows against the ten real 1s with the dc column drawn apart, and hunt single-X columns — $m_1$, $m_3$, $m_8$ and $m_9$ are reached only by $y'$; $m_4$ only by $x'w'$; $m_{14}$ only by $zw'$.",
              'Check the cover: all three PIs are essential, and the essentials alone already cover every real 1 — nothing remains to choose.',
              "Hence the forced minimum cover $x'w' + zw' + y'$ at 5 literals, engine-verified on all 16 rows — one spent don't-care bought an octet and a unique answer.",
            ],
            answer: "PIs $x'w'$, $zw'$, $y'$ — all essential; forced cover $x'w' + zw' + y'$, 5 literals",
            figures: [
              {
                caption:
                  "The full Quine-McCluskey chart of Run 2: rows x'w', zw' and y' against the ten real 1-columns, with the six single-X columns (m1, m3, m4, m8, m9, m14) shaded — m4 is reached only by x'w', m14 only by zw', and m1, m3, m8, m9 only by y'; the dc column 11 stands apart (never an obligation), all three prime implicants are essential, and the forced cover x'w' + zw' + y' costs 5 literals.",
                svg: dld3RQmChartSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

export const lesson3R: Lesson = {
  id: 'dld-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: ['the unit arc from Sigma-lists to silicon', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to combinational design'],
  objectives: ['recompute the flagship maps and re-wirings cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test', 'place simplification inside the design procedure that ch.4 opens'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-four-variable-maps-beyond', 'dld-nand-nor-implementation', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks3Ra, ...blocks3Rb, ...blocks3Rc],
}
