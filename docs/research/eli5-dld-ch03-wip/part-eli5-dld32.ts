
// ==================== seat 3.2 — part-dld32-a.ts ====================

/* =====================================================================
 * SEAT 3.2 — Four-Variable Maps and Beyond
 * SVG builders (house palette: ink #1e293b, muted #64748b, accent #2563eb,
 * accent2 #7c3aed, success #059669, warn #d97706, danger #dc2626; fills at
 * 10–20% opacity; stroke-width 1.0–2.0; ≥ 8px viewBox margins; aria-labels).
 * ===================================================================== */

/** Base renderer for a 56px-cell four-variable map at (88,104)–(312,328). */
function dld32BigMapSvgInner(ones: number[], boldPopulation: 'ones' | 'zeros'): string {
  const rowVals = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ]
  const gray = ['00', '01', '11', '10']
  const oneSet = new Set(ones)
  let s = ''
  for (let c = 0; c < 4; c++) {
    s += `<text x="${88 + 28 + 56 * c}" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gray[c]}</text>`
  }
  for (let r = 0; r < 4; r++) {
    s += `<text x="80" y="${136 + 56 * r}" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">${gray[r]}</text>`
  }
  s += `<text x="48" y="74" font-size="12" fill="#64748b">zw →</text>`
  s += `<text x="44" y="102" font-size="12" fill="#64748b">xy ↓</text>`
  s += `<rect x="88" y="104" width="224" height="224" fill="none" stroke="#1e293b" stroke-width="1.8"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${88 + 56 * i}" y1="104" x2="${88 + 56 * i}" y2="328" stroke="#64748b" stroke-width="1.2"/>`
    s += `<line x1="88" y1="${104 + 56 * i}" x2="312" y2="${104 + 56 * i}" stroke="#64748b" stroke-width="1.2"/>`
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = 88 + 56 * c
      const cy = 104 + 56 * r
      s += `<text x="${cx + 8}" y="${cy + 18}" font-size="12" fill="#64748b">${m}</text>`
      const isOne = oneSet.has(m)
      const bold = boldPopulation === 'ones' ? isOne : !isOne
      s += `<text x="${cx + 28}" y="${cy + 41}" text-anchor="middle" font-size="14" font-weight="${bold ? 700 : 400}" fill="${bold ? '#1e293b' : '#64748b'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${isOne ? 1 : 0}</text>`
    }
  }
  return s
}

/** Base renderer for a 40px-cell four-variable map at (x0,96)–(x0+160,256). */
function dld32SmallMapSvgInner(
  x0: number,
  base: number,
  grouped: number[],
  groupedValue: 0 | 1,
  rowLabels: boolean,
  zwLabel: boolean,
  xyLabel: boolean,
  dangerCells: number[] = [],
): string {
  const rowVals = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ]
  const gray = ['00', '01', '11', '10']
  const groupSet = new Set(grouped.map((v) => v - base))
  const dangerSet = new Set(dangerCells.map((v) => v - base))
  let s = ''
  for (let c = 0; c < 4; c++) {
    s += `<text x="${x0 + 20 + 40 * c}" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${gray[c]}</text>`
  }
  if (zwLabel) s += `<text x="${x0 - 36}" y="86" font-size="12" fill="#64748b">zw</text>`
  if (rowLabels) {
    for (let r = 0; r < 4; r++) {
      s += `<text x="${x0 - 6}" y="${120 + 40 * r}" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${gray[r]}</text>`
    }
  }
  if (xyLabel) s += `<text x="${x0 - 50}" y="128" font-size="12" fill="#64748b">xy</text>`
  s += `<rect x="${x0}" y="96" width="160" height="160" fill="none" stroke="#1e293b" stroke-width="1.8"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${x0 + 40 * i}" y1="96" x2="${x0 + 40 * i}" y2="256" stroke="#64748b" stroke-width="1.2"/>`
    s += `<line x1="${x0}" y1="${96 + 40 * i}" x2="${x0 + 160}" y2="${96 + 40 * i}" stroke="#64748b" stroke-width="1.2"/>`
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const abs = base + m
      const cx = x0 + 40 * c
      const cy = 96 + 40 * r
      s += `<text x="${cx + 5}" y="${cy + 14}" font-size="12" fill="#64748b">${abs}</text>`
      const inGroup = groupSet.has(m)
      const val = inGroup ? groupedValue : groupedValue === 1 ? 0 : 1
      const danger = dangerSet.has(m)
      const weight = inGroup || danger ? 700 : 400
      const fill = danger ? '#dc2626' : inGroup ? '#1e293b' : '#64748b'
      s += `<text x="${cx + 20}" y="${cy + 31}" text-anchor="middle" font-size="13" font-weight="${weight}" fill="${fill}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${val}</text>`
    }
  }
  return s
}

/** BODY FIGURE 1 — the flagship F: octet y + corner quad y'w' with wrap arcs. */
export function dld32FlagshipMapSvg(): string {
  const F = [0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15]
  let s = `<svg viewBox="0 0 500 424" role="img" aria-label="Four-variable Karnaugh map of F: the two middle rows form the octet y outlined in blue, and the four corner cells 0, 2, 8, 10 form the quad y-prime w-prime outlined in violet, with wraparound arrows on the top row and the right column." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<defs><marker id="dld32fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker></defs>`
  s += `<text x="16" y="30" font-size="13" font-weight="700" fill="#1e293b">The flagship F = Σ(0,2,4,5,6,7,8,10,12,13,14,15)</text>`
  s += dld32BigMapSvgInner(F, 'ones')
  s += `<rect x="91" y="163" width="218" height="106" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="2"/>`
  const corners = [
    [91, 107],
    [259, 107],
    [91, 275],
    [259, 275],
  ]
  for (const pair of corners) {
    s += `<rect x="${pair[0]}" y="${pair[1]}" width="50" height="50" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="2" stroke-dasharray="7 5"/>`
  }
  s += `<path d="M 116 98 Q 200 82 284 98" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-start="url(#dld32fa)" marker-end="url(#dld32fa)"/>`
  s += `<path d="M 316 132 Q 334 216 316 300" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-start="url(#dld32fa)" marker-end="url(#dld32fa)"/>`
  s += `<text x="344" y="108" font-size="13" font-weight="700" fill="#7c3aed">y′w′</text>`
  s += `<text x="344" y="126" font-size="12" fill="#64748b">corner quad {0,2,8,10}</text>`
  s += `<text x="344" y="210" font-size="13" font-weight="700" fill="#2563eb">y</text>`
  s += `<text x="344" y="228" font-size="12" fill="#64748b">octet (rows 01, 11)</text>`
  s += `<rect x="60" y="341" width="14" height="14" rx="3" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="82" y="352" font-size="12" fill="#1e293b">octet {4,5,6,7,12,13,14,15} reads y — 1 literal</text>`
  s += `<rect x="60" y="365" width="14" height="14" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="82" y="376" font-size="12" fill="#1e293b">corner quad {0,2,8,10} reads y′w′ — 2 literals; the corners wrap</text>`
  s += `<text x="60" y="400" font-size="12" font-weight="700" fill="#1e293b">F = y + y′w′ — 3 literals (naive Σ-list: 12 × 4 = 48)</text>`
  s += `</g></svg>`
  return s
}

/** BODY FIGURE 2 — the POS witness H: twin maps (1s left, grouped 0s right). */
export function dld32PosTwinSvg(): string {
  const ones = [4, 6, 7, 8, 10, 11, 12, 14, 15]
  const zeros = [0, 1, 2, 3, 5, 9, 13]
  let s = `<svg viewBox="0 0 530 348" role="img" aria-label="Twin four-variable maps of H: the left map shows the nine 1s, the right map shows the seven 0s grouped into the top-row quad and the middle-column quad, whose sum terms are (x plus y) and (z plus w-prime)." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="16" y="28" font-size="13" font-weight="700" fill="#1e293b">H — ones Σ(4,6,7,8,10,11,12,14,15) · zeros Σ(0,1,2,3,5,9,13)</text>`
  s += `<text x="144" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">H — the 1s (9 cells)</text>`
  s += `<text x="380" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">H′ — group the 0s (7 cells)</text>`
  s += dld32SmallMapSvgInner(64, 0, ones, 1, true, true, true)
  s += dld32SmallMapSvgInner(300, 0, zeros, 0, true, true, false)
  s += `<rect x="303" y="99" width="154" height="34" rx="5" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<rect x="343" y="99" width="34" height="154" rx="5" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<line x1="274" y1="102" x2="299" y2="102" stroke="#d97706" stroke-width="1.2"/>`
  s += `<text x="252" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">(x+y)</text>`
  s += `<line x1="360" y1="266" x2="360" y2="258" stroke="#d97706" stroke-width="1.2"/>`
  s += `<text x="360" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">(z+w′)</text>`
  s += `<text x="16" y="310" font-size="12" fill="#64748b">each 0-group reads one sum term for H: 0 → plain, 1 → complemented</text>`
  s += `<text x="16" y="334" font-size="13" font-weight="700" fill="#1e293b">H′ = x′y′ + z′w → H = (x + y)(z + w′) — POS: 4 literals vs best SOP: 8</text>`
  s += `</g></svg>`
  return s
}

// (the five-variable layer pair is drawn by dld32LayersSvg in part-dld32-c;
//  the maxterm-reading grid is drawn by dld32MaxtermSvg in part-dld32-c)

/** SOLUTION FIGURE — E on the map: the z octet + the essential corner quad. */
export function dld32EMapSvg(): string {
  const E = [0, 2, 3, 6, 7, 8, 10, 11, 14, 15]
  let s = `<svg viewBox="0 0 500 432" role="img" aria-label="Four-variable map of E: the z octet covers the two right columns in blue, the essential corner quad y-prime w-prime sits at the four corners in violet, and dashed red marks flag the deciding cells m0 and m8." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="16" y="28" font-size="13" font-weight="700" fill="#1e293b">E = Σ(0,2,3,6,7,8,10,11,14,15) — the corner quad is essential</text>`
  s += dld32BigMapSvgInner(E, 'ones')
  s += `<rect x="203" y="107" width="106" height="218" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="2"/>`
  const corners = [
    [91, 107],
    [259, 107],
    [91, 275],
    [259, 275],
  ]
  for (const pair of corners) {
    s += `<rect x="${pair[0]}" y="${pair[1]}" width="50" height="50" rx="6" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="2"/>`
  }
  s += `<rect x="90" y="108" width="20" height="18" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>`
  s += `<rect x="90" y="276" width="20" height="18" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>`
  s += `<text x="336" y="130" font-size="13" font-weight="700" fill="#2563eb">z</text>`
  s += `<text x="336" y="148" font-size="12" fill="#64748b">octet (columns 11, 10)</text>`
  s += `<text x="336" y="210" font-size="13" font-weight="700" fill="#7c3aed">y′w′</text>`
  s += `<text x="336" y="228" font-size="12" fill="#64748b">corner quad {0,2,8,10}</text>`
  s += `<rect x="60" y="341" width="14" height="14" rx="3" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="82" y="352" font-size="12" fill="#1e293b">octet {2,3,6,7,10,11,14,15} reads z — 1 literal</text>`
  s += `<rect x="60" y="365" width="14" height="14" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="82" y="376" font-size="12" fill="#1e293b">corner quad {0,2,8,10} reads y′w′ — essential</text>`
  s += `<rect x="60" y="389" width="14" height="14" rx="3" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`
  s += `<text x="82" y="400" font-size="12" fill="#1e293b">cells m0, m8 decide: pairs {0,2} = x′y′w′, {0,8} = y′z′w′ — subsumed</text>`
  s += `<text x="60" y="424" font-size="12" font-weight="700" fill="#1e293b">E = z + y′w′ — 3 literals (naive corner pairs: 6)</text>`
  s += `</g></svg>`
  return s
}

/* =====================================================================
 * FIRST THIRD — opening, the map's geometry, the flagship reading.
 * ===================================================================== */

export const blocks32a: Block[] = [
  {
    kind: 'para',
    text: "Think of lesson 3.1 as practice on a tiny board. Its map had only eight cells, one Gray-coded axis, and columns that wrapped around like a paper ring. **Gray order** means the steps go 00, 01, 11, 10 — each step flips just one bit. You also met **prime implicants** — the biggest legal groups — and the sobering cyclic case where no group is essential at all. That craft was rehearsal. Real circuits juggle more. A BCD digit checker, the carry logic of a 4-bit adder, the enable tree of a small memory — each of them handles four input bits. Four bits put sixteen cells on the table. The map you are about to draw is still small enough to grasp in a single glance. Yet it hides two structures the eight-cell map could never show. A second wraparound axis. And a legal group sitting at the four corners.",
  },
  {
    kind: 'para',
    text: "Two things change when the grid grows from eight to sixteen cells. First, both axes — rows and columns — now carry Gray code, so the map wraps left-to-right AND top-to-bottom. Its true topology is a **torus** — think of a doughnut, where the glued edges make every side touch its far side. On a torus, the four corner cells become mutual neighbours. Second, the choice of which population to group becomes a real engineering decision. Reading the 1s produces a **sum-of-products** — little AND chunks OR-ed together. Reading the 0s produces a **product-of-sums** — little OR chunks AND-ed together. For some functions one population is dramatically cheaper than the other. This lesson drives both moves on engine-verified witnesses. Then it pushes past sixteen cells, to the **layered maps** — stacked copies of the map, one copy per new variable — that carry five and six variables. And it states honestly where the map should be retired.",
  },
  {
    kind: 'para',
    text: "Our running witnesses are pinned by the chapter's engine. Pinned means tested against every row of the truth table — so every group, every literal count and every equality below can be trusted to the last row. Meet them: the **flagship** $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$, the essential-corners function $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, the product-of-sums witness $H$ with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, and the five-variable $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$. Why work this hard? Minimization at four variables is the single most-asked skill in the GATE exam's Digital Logic section. So each craft rule in this lesson is worth drilling until it is as automatic as tying your shoe. Read the witnesses actively: cover the reading, draw the map yourself, and check your groups against the engine's verdicts.",
  },

  {
    kind: 'heading',
    text: 'The Four-Variable Map: Sixteen Cells, Two Gray Axes',
  },
  {
    kind: 'para',
    text: "Get a piece of paper. Draw a grid with 4 rows and 4 columns — 16 little boxes. Label the rows with the values of $xy$ in Gray order — 00, 01, 11, 10, top to bottom — and the columns with the values of $zw$ in the same Gray order, left to right. Gray order is the zigzag you just met: each step flips one bit. The cell at row $xy$ and column $zw$ carries the **minterm** number $8x + 4y + 2z + w$, exactly the canonical numbering of lesson 2.3. The weights work like coins: $x$ contributes its weight 8, $y$ its weight 4, $z$ its weight 2 and $w$ its weight 1. So the top row, read left to right, holds the minterms 0, 1, 3, 2. The second row repeats that sequence, lifted by the row base 4. The third row is lifted by 12. The bottom row by 8. Every row is the same $[0, 1, 3, 2]$ column sequence, translated by its base.",
  },
  {
    kind: 'para',
    text: "Why this zigzag order? It is not decoration. It is the entire engine of simplification. Two adjacent columns differ in exactly one bit, either $z$ or $w$. Two adjacent rows differ in exactly one bit, either $x$ or $y$. So neighbouring cells differ in exactly one variable — precisely the hypothesis of the combining identity $ab + ab' = a$ from lesson 2.2. Remember what that identity does: it eats the one variable the two pieces disagree on. Now count the prize. A group of $2^k$ cells forming a rectangle — with wraparound allowed — collapses to a product term with $4 - k$ **literals** (a literal is one written variable, plain or complemented). A lone cell keeps all four literals. A pair keeps three. A quad keeps two. An octet keeps one. All sixteen cells would leave zero literals — the constant 1. The map is the truth table of 2.3 folded so that every one-step combination becomes a spatial neighbour.",
  },
  {
    kind: 'table',
    caption: 'The blank four-variable map: each box shows its minterm number; rows carry xy, columns carry zw, both in Gray order.',
    head: ['xy \\ zw', '00', '01', '11', '10'],
    rows: [
      ['00', 'm0', 'm1', 'm3', 'm2'],
      ['01', 'm4', 'm5', 'm7', 'm6'],
      ['11', 'm12', 'm13', 'm15', 'm14'],
      ['10', 'm8', 'm9', 'm11', 'm10'],
    ],
  },
  {
    kind: 'para',
    text: "Every cell of this map has exactly four neighbours — one per variable. Hop like on a checkerboard. Flip $w$ and you move one column left or right. Flip $z$ and you move between the two columns that share its $w$ bit — one step for the inner pair 01 ↔ 11, a wraparound leap over two columns for the outer pair 00 ↔ 10. Flip $y$ and you move one row up or down. Flip $x$ and you make the same choice among rows: one step between 01 and 11, a wraparound leap between 00 and 10. Walk the census for m0 at the top-left corner. Flipping $w$ gives m1. Flipping $z$ gives m2. Flipping $y$ gives m4. Flipping $x$ gives m8. Those four cells — and not, say, the diagonal neighbours m3 or m5 — are the only cells that can legally pair with m0. Why? A pair must differ in exactly one bit.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The four corners are one quad',
    text: "The corner cells m0 (0000), m2 (0010), m8 (1000) and m10 (1010) share $y = 0$ and $w = 0$ while $x$ and $z$ run through all four combinations. The pairs m0–m2 and m8–m10 meet across the left–right seam; the pairs m0–m8 and m2–m10 meet across the top–bottom seam — so all four cells together form one legal quad, reading the single term $y'w'$. In five-year-old words: the map's edges are glued like a paper ring, across and down. The corners lean over the glued edges and touch. Four cells that look scattered are really one square block — the **four-corner quad**. Examiners know this is the most-missed group on any four-variable question. The double wraparound is easy to accept in theory and easy to forget in a hurry.",
  },
  {
    kind: 'para',
    text: "Which shapes are legal groups? Exactly the rectangles of $2^k$ cells — 1, 2, 4, 8 or 16 — read on the torus, where a rectangle may straddle any seam. Lesson 3.1 met every size up to the octet — its whole-map group of eight cells already read as the constant 1. The sixteen-cell map adds exactly one new rung: the whole map of sixteen cells, which again reads as the constant 1. Non-rectangles are never legal. An L-shaped trio of cells, or a diagonal pair — no. Their cells do not share a constant assignment of the variables that would have to drop. Here is a test that never lies. When in doubt, translate the shape back into bits. A legal group is a set of cells on which some subset of the four variables is constant, while each remaining variable takes both of its values.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Where the map came from',
    text: "The map is a truth table rearranged — nothing added, nothing lost. Two thinkers, **Edward Veitch** and **Maurice Karnaugh**, were working on switching theory in the early 1950s — the era when relay contacts were the programmable hardware. Each independently hit on the same idea: reorder the rows and columns so that adjacent entries differ in one bit. That turns the algebra of combining minterms into a spatial game — find the pattern with your eyes. The rearrangement costs nothing in information: the same sixteen rows of the truth table are all present. What it buys is pattern visibility. That is exactly what a human minimizer needs, and exactly what a computer does not. That asymmetry is why the map rules through five variables, negotiates six, and then hands the baton to the tabulation method of lesson 3.4.",
  },
  {
    kind: 'para',
    text: "Placing a $\\Sigma$-list on the grid becomes as easy as sorting letters into pigeonholes once the row bases are second nature. A minterm's row is fixed by its high bits: rows 00, 01, 11 and 10 carry the bases 0, 4, 12 and 8. Subtract the base. Whatever remains — 0, 1, 3 or 2 — names the column. Try two letters. m13 sheds the base 12 to leave 1, so it lives at row $xy = 11$, column $zw = 01$. m10 sheds the base 8 to leave 2, so it lives at row $xy = 10$, column $zw = 10$ — the bottom-right corner. Can you guess where m9 lands? (Base 8, remainder 1 — row $xy = 10$, column $zw = 01$.) The algorithm box near the end of this lesson compresses the drill. With an hour of practice you will place a sixteen-cell list in well under a minute.",
  },

  {
    kind: 'heading',
    text: 'The Flagship Reading: Twelve Minterms, Three Literals',
  },
  {
    kind: 'para',
    text: "Here is the lesson's flagship, chosen because it exercises every move the four-variable map owns: $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$. Twelve of the sixteen cells are 1 — only m1, m3, m9 and m11 are 0. So F is a dense function, the kind a decoded control signal or an enable term produces. Feel the weight of writing it the long way, as the canonical sum of minterms from lesson 2.3: 12 product terms of 4 literals each. That is 48 literals of wiring. The map will hand us the same function in two groups and three literals. The engine has certified that answer on all sixteen rows — then audited it with an algebraic probe, exactly as a careful solver would.",
  },
  {
    kind: 'figure',
    caption: "The flagship on the sixteen-cell map. The two middle rows form the octet $y$ (blue). The four corner cells {0, 2, 8, 10} form the quad $y'w'$ (violet, dashed). The wraparound arcs show the top row and the right column closing onto themselves — the corners are mutually adjacent through both seams. Cell numbers sit top-left in each cell; bold 1s mark F's ones.",
    svg: dld32FlagshipMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Put F on the sixteen-cell map and read it in two groups.',
    steps: [
      "Take the two middle rows first: rows $xy = 01$ and $xy = 11$ hold 1s in every column — cells {4, 5, 6, 7, 12, 13, 14, 15}. That block is an octet. An octet on four variables leaves a single literal. The constant bit here is $y = 1$ — so the term is $y$.",
      "So the only 1s still uncovered are {0, 2, 8, 10} — one in each corner of the map. They look the most scattered. They are the least.",
      "Now read the geometry honestly: the top row wraps onto the bottom row, and the left column wraps onto the right column. So those four corners are mutually adjacent — one legal quad drawn on the torus.",
      "Check the constant bits across the quad: $y = 0$ and $w = 0$ at all four cells, while $x$ and $z$ take all four combinations. So the quad reads $y'w'$ — two literals.",
      "Hence $F = y + y'w'$, engine-verified on all sixteen rows: the octet costs 1 literal, the corner quad costs 2, and the total of 3 stands against the canonical form's 48.",
    ],
    answer: "$F = y + y'w'$ — 3 literals. The corner quad {0, 2, 8, 10} is one group — never two pairs.",
  },
  {
    kind: 'para',
    text: "Count the winnings, and the mechanism behind them. The canonical form pays 48 literals; the map's two groups pay 3. The octet does the heavy lifting — an eight-cell group on four variables leaves a single literal. The corner quad contributes this lesson's signature move: four cells scattered around the map's edges are in fact one rectangle on a torus. The two groups are disjoint here — each 1 of F is covered exactly once. But nothing forbids overlap. Groups may share cells freely, and the very next reading will profit from it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The engine audits its own answer',
    text: "A disciplined map-reader runs one algebraic pass over every reading before inking it. The chapter's engine models the discipline. After certifying $F = y + y'w'$ on all sixteen rows, it probed whether **absorption** could compress the answer further. Its verdict is pinned — no. Absorption has the shape $X + XY = X$: it fires when one term contains the other wholesale. Here the octet term $y$ and the corner term $y'w'$ share no literal — one holds $y$ plain, the other holds it complemented. So neither term contains the other, and the law cannot fire. The reading is minimal as drawn, three literals against the canonical form's 48. Keep the habit even though the probe is quick. The theorems of lesson 2.2 are the auditor of last resort, and the thirty seconds they cost is the cheapest insurance in digital logic.",
  },
  {
    kind: 'para',
    text: "This flagship also calibrates the word **minimal**. A cover is minimal when no other cover of the same function scores fewer literals. But a hand reading is only a hypothesis about minimality until the checks have run. The engine's row-by-row certification and its absorption probe are exactly those checks, executed mechanically. Lesson 3.1's cyclic flagship showed that minimal covers need not be unique. This one teaches the complementary discipline: the cover you draw must survive an audit before you trust it. In an examination, the safe procedure is the one this section has modelled. Draw the biggest rectangles the map offers. Then let the algebra of 2.2 audit the answer before you commit.",
  },
  {
    kind: 'para',
    text: "So the flagship teaches two habits at once. The geometric habit: the corners are a quad, and drawing them as one group is worth two literals over pairing them separately. The audit habit: a reading is a draft, not a verdict — the algebraic probe gets the last word on whether it stands. The next witness sharpens the first habit into something stronger than thrift. There, the corner quad is not merely cheaper than the alternatives. It is logically forced into every possible cover.",
  },
]

// ==================== seat 3.2 — part-dld32-b.ts ====================

/* =====================================================================
 * MIDDLE THIRD — the essential-corners census on E, and product-of-sums
 * simplification by grouping the zeros (witness H).
 * ===================================================================== */

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The Corners Are Essential: A Census on E',
  },
  {
    kind: 'para',
    text: "The second witness looks friendlier and bites harder: $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, ten ones against six zeros. Start with the biggest rectangle on the board. The two rightmost columns, $zw = 11$ and $zw = 10$ — the $z = 1$ columns, side by side on the right — hold 1s in every row. That block, cells {2, 3, 6, 7, 10, 11, 14, 15}, is an octet whose only constant bit is $z = 1$. The engine verifies it as exactly the term $z$: one literal for eight cells. Eight of the ten ones vanish in a single stroke. The survivors are m0 and m8 — the outer cells of the leftmost column, $zw = 00$.",
  },
  {
    kind: 'para',
    text: "A hurried reader now pairs m0 with m2 and m8 with m10 — two horizontal wraparound pairs, $x'y'w'$ and $xy'w'$, six literals for four cells. The corners know better. m0, m2, m8 and m10 share $y = 0$ and $w = 0$, so all four belong to one quad, $y'w'$ — two literals for the same coverage. The engine pins both facts: the pair reading and its cost of 6, the quad reading and its cost of 2. The quad wins by four literals. But price is not this witness's real lesson. Lesson 3.1 defined an **essential prime implicant** as one that covers some 1 no other prime implicant reaches. On E, that census has teeth. And it concerns exactly the corners.",
  },
  {
    kind: 'para',
    text: "List m0's options carefully. Its legal pairs are {0, 2} = $x'y'w'$ across the left–right seam and {0, 8} = $y'z'w'$ across the top–bottom seam. Both pairs sit wholly inside the corner quad {0, 2, 8, 10}. So neither pair is prime — a pair contained in a quad is a wasted group, exactly as 3.1's overlapping quads swallowed their own pairs. No octet can reach m0 either. Each of the four one-literal candidates that contain m0 trips on a zero of E: $x'$ and $y'$ and $z'$ all include m1, which is 0, and $w'$ includes m4, which is 0. So m0 lies in exactly one prime implicant — the corner quad $y'w'$. Now run the same audit at m8. It finds the pairs {0, 8} = $y'z'w'$ and {8, 10} = $xy'w'$, both again swallowed by the same quad, and no octet. The corner quad is essential: forced into every cover of E. Not because it is cheap — because m0 and m8 have nowhere else to live.",
  },
  {
    kind: 'table',
    caption: 'The essential-corners census for E. m0 and m8 each lie in exactly one prime implicant, so the corner quad is forced. m2 and m10 are already inside the octet z.',
    head: ['Cell', 'Its wrap pairs', 'Prime implicants containing it', 'Verdict'],
    rows: [
      ['m0 (0000)', "{0, 2} = $x'y'w'$; {0, 8} = $y'z'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m8 (1000)', "{0, 8} = $y'z'w'$; {8, 10} = $xy'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m2 (0010)', "{0, 2} = $x'y'w'$; {2, 10} = $y'zw'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
      ['m10 (1010)', "{2, 10} = $y'zw'$; {8, 10} = $xy'w'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
    ],
  },
  {
    kind: 'para',
    text: "Notice how differently the two groups of the final cover earn their places. The octet $z$ is chosen by price: several of its cells also lie in other quads, but no combination of those quads comes close to one literal for eight cells. The corner quad $y'w'$ is chosen by census: m0 and m8 force it, and no cheaper reading of those four cells exists. A minimal cover takes both. The engine certifies the result on all sixteen rows: $E = z + y'w'$ — three literals in two terms, against the canonical form's 10 terms × 4 = 40 literals. The naive corner pairing would have paid 6 literals where the quad pays 2. Worse, it would have left the impression that pairing is sound policy at the corners.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The corner reflex',
    text: "Train the reflex now. The moment a four-variable map shows a 1 at any corner, sweep your eyes across all four corners before pairing anything. The corners {m0, m2, m8, m10} are one quad — $y'w'$, two literals. On E-style questions the census makes that quad essential, so skipping it does not merely cost literals. It breaks minimality outright. GATE papers lean on this trap: a corner-placed 1 rewards candidates who learned the map as a torus, and punishes those who learned it as a flat grid. The census table above is the proof you can reproduce under exam pressure: list the corner cell's pairs, watch them fall inside the quad, and conclude.",
  },
  {
    kind: 'para',
    text: "Both witnesses so far were sum-of-products readings of a function's 1s — the natural output of 2.3's minterm lists. But every map carries a second population: the 0s. The 0s are precisely the 1s of the **complement** — the function's upside-down twin. Sometimes that population groups more cleanly than the 1s do. The prize for reading it is a product-of-sums — the form that 2.3's $\\Pi$-lists promised, and that OR–AND and NOR–NOR hardware, the subject of lesson 3.3, consumes directly. The next witness is engineered to make the 0s the cheaper population, and to walk the full chain from grouped zeros to a factored product of sums.",
  },

  {
    kind: 'heading',
    text: 'Grouping the Zeros: Product-of-Sums from the Same Map',
  },
  {
    kind: 'para',
    text: "Meet $H$, with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ and therefore zeros at $\\Sigma(0,1,2,3,5,9,13)$. In the language of lesson 2.3 the two lists name the same function twice: $H = \\Sigma(4,6,7,8,10,11,12,14,15) = \\Pi(0,1,2,3,5,9,13)$ — a minterm list and a **maxterm** list. Nine ones and seven zeros. Neither population wins by count, and that is exactly the point. The move: treat the zeros as the 1s of $H'$. Draw them on the same sixteen-cell map. Group them by every rule you already own. Read off the sum-of-products of $H'$. Then complement the result with **De Morgan**. It is the same instinct as lesson 1.3's complement arithmetic: when the direct population is awkward, compute with its complement and convert at the end.",
  },
  {
    kind: 'para',
    text: "Lay the zeros out, and hunt shapes. The entire top row — cells {0, 1, 2, 3}, the row $xy = 00$ — is zero. $x = 0$ and $y = 0$ hold across it while $z$ and $w$ vary. So as a group of $H'$ it reads the product $x'y'$. And the second column, $zw = 01$ — cells {1, 5, 9, 13} — is zero from top to bottom. $z = 0$ and $w = 1$ hold across it, so it reads $z'w$. The two quads share only m1. Together they account for all seven zeros: $H' = x'y' + z'w$, engine-verified on all sixteen rows. No pairs, no leftovers. The zero population partitions into two clean rectangles — precisely the structure the ones lack.",
  },
  {
    kind: 'figure',
    caption: "H as twin maps. Left: the nine 1s — dense, but they hide no octet and force four overlapping quads. Right: the seven 0s grouped as the top-row quad {0, 1, 2, 3}, which contributes the sum term $(x + y)$, and the $zw = 01$ column quad {1, 5, 9, 13}, which contributes $(z + w')$. Grouping the 0s is simply reading the map of $H'$.",
    svg: dld32PosTwinSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. From the zeros of H to a product of sums.',
    steps: [
      "Take the zero list {0, 1, 2, 3, 5, 9, 13} and lay it on the sixteen-cell map exactly as you would lay a list of 1s. This is the map of the complement function $H'$.",
      "So the top row {0, 1, 2, 3} is a quad with $x = 0$ and $y = 0$ constant. Inside $H'$ it reads the product $x'y'$.",
      "Now the column $zw = 01$ — cells {1, 5, 9, 13} — is a second quad with $z = 0$ and $w = 1$ constant. It reads $z'w$.",
      "Check the cover: four cells plus four cells, with exactly one shared cell m1, makes seven — the whole zero list. So $H' = x'y' + z'w$, and the engine confirms this equality on all sixteen rows.",
      "Hence complement with De Morgan: $H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')$. The engine confirms the result equals the ones list $\\Sigma(4,6,7,8,10,11,12,14,15)$ on all sixteen rows.",
    ],
    answer: "$H = (x + y)(z + w')$ — two sum terms, four literals.",
  },
  {
    kind: 'derivation',
    title: 'The maxterm reading, once slowly',
    statement: "Why does the zero-group {1, 5, 9, 13} become the sum term $(z + w')$ and not $(z' + w)$? Walk one group slowly, with full care — this is the step every hurried solver gets backwards.",
    steps: [
      {
        label: 'Read the group as a product for H′',
        formula: "z′w",
        explanation: "Inside the complement function H′, the group is an ordinary SOP quad. The bit held at 0 (z) contributes a complemented literal. The bit held at 1 (w) contributes a plain literal — the minterm-style rule from lesson 2.3.",
      },
      {
        label: 'Complement the product',
        formula: "(z′w)′ = z + w′",
        explanation: "De Morgan turns the AND into an OR and complements every literal. z′ becomes z, and w becomes w′. What was a product term of H′ is now a sum term of H.",
      },
      {
        label: 'Read the law off the result',
        explanation: "In the final sum term, a variable held at 0 across the zero-group appears uncomplemented. A variable held at 1 appears complemented. It is the exact mirror image of the minterm reading. That is the maxterm reading law.",
      },
    ],
    result: "zero-group {1, 5, 9, 13} with $z = 0$, $w = 1$ → sum term $(z + w')$ — 0s read plain, 1s read complemented.",
  },
  {
    kind: 'equation',
    latex: "H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')",
    note: 'De Morgan applied to the grouped zeros. Each product of H′ becomes one sum of H. The engine verifies the final equality against the ones list on all sixteen rows.',
  },
  {
    kind: 'para',
    text: "Now the bill — this is where the product of sums earns its keep. The POS costs 2 sums × 2 literals = 4 literals. What would the 1s have cost? The engine brute-forced the minimum SOP of the ones: four overlapping quads, $yw' + yz + xw' + xz$, for 8 literals — twice the POS price. The canonical SOP of the nine ones would run to 9 × 4 = 36. So here is the craft rule: price both populations before committing, and group whichever is cheaper. Note carefully what **cheaper** means. Not the smaller population — nine ones versus seven zeros is nearly a tie. The winner is the one that assembles into fewer, bigger, cleaner rectangles.",
  },
  {
    kind: 'table',
    caption: 'Pricing H three ways: on this function the zero population wins by two to one.',
    head: ['Form of H', 'Groups used', 'Terms', 'Literal cost'],
    rows: [
      ['Canonical SOP (the 1s as minterms)', 'nine single cells', '9 products', '36'],
      ['Best SOP of the 1s (engine minimum)', "four overlapping quads: $yw'$, $yz$, $xw'$, $xz$", '4 products', '8'],
      ['Minimal POS (group the 0s)', "{0, 1, 2, 3} → $(x + y)$; {1, 5, 9, 13} → $(z + w')$", '2 sums', '4'],
    ],
  },
  {
    kind: 'para',
    text: "Why did the ones lose so badly? Look at the shapes rather than the counts. H's nine 1s admit no octet at all — every one-literal term trips on at least one zero. So the best they can do is four overlapping quads at eight literals, each quad borrowing cells from the others. The zeros, by contrast, partition into two disjoint quads that blanket all seven cells with room to spare. Same map. Same rules. Radically different economies. The population with the bigger, cleaner rectangles wins. Here that population is the zeros — a fact you cannot see from the Σ-list alone, and can see at a glance from the figure.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is bilingual',
    text: "Nothing about the map's geometry changes when you group zeros. Octets are still octets. The corners are still a quad. Wraparound still works. What changes is the reading rule at the very end: each zero-group becomes a sum term, with 0s read plain and 1s read complemented. The choice is real hardware. Lesson 3.3 wires SOP covers as NAND–NAND networks and POS covers as NOR–NOR networks, exploiting the gate universality proved in lesson 2.4. Chapter 4's decoders, multiplexers and comparators will hand you functions that arrive naturally in either dress. Decide by price, not by habit.",
  },
  {
    kind: 'para',
    text: "Three of our four witnesses are now read: overlapping octets on the flagship, an essential corner quad on E, a zero-grouped POS on H. What remains is the question every engineer asks next. What happens at five variables, when sixteen cells are no longer enough? The answer keeps the map alive for one more dimension, at the price of a new discipline called layers. Then — honestly, and with a clear conscience — it retires the map.",
  },
]

// ==================== seat 3.2 — part-dld32-c.ts ====================

// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVG (CS RUN 21, seat 3.2, c)
// ---------------------------------------------------------------------------

export function dld32LayersSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent2 = '#7c3aed', success = '#059669', danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const layer0 = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const layer1 = [[16, 17, 19, 18], [20, 21, 23, 22], [28, 29, 31, 30], [24, 25, 27, 26]]
  const ones0 = new Set([0, 3, 4, 7, 8, 12])
  const ones1 = new Set([16, 20, 24, 28])
  const map = (x0: number, rows: number[][], ones: Set<number>) => {
    const q: string[] = []
    for (let k = 1; k < 4; k++) {
      q.push(`<line x1="${x0 + k * 40}" y1="96" x2="${x0 + k * 40}" y2="256" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
      q.push(`<line x1="${x0}" y1="${96 + k * 40}" x2="${x0 + 160}" y2="${96 + k * 40}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    }
    q.push(`<rect x="${x0}" y="96" width="160" height="160" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
    rows.forEach((row, i) => row.forEach((m, j) => {
      const cx = x0 + j * 40 + 20, cy = 96 + i * 40 + 20
      q.push(t(x0 + j * 40 + 3, 96 + i * 40 + 9, String(m), muted, 9, 400, 'start'))
      if (ones.has(m)) q.push(t(cx, cy + 4, '1', ink, 11.5, 700))
      else q.push(t(cx, cy + 4, '0', muted, 10.5, 400))
    }))
    return q.join('')
  }
  p.push(t(280, 22, 'Five variables = two layers: the mirror merge', ink, 13, 700))
  p.push(t(280, 42, "K2 = Σ(0,3,4,7,8,12,16,20,24,28) = z'w' + A'x'zw — engine-verified on all 32 rows", muted, 11))
  p.push(t(140, 64, 'layer A = 0 — ones {0, 3, 4, 7, 8, 12}', ink, 11.5, 600))
  p.push(t(380, 64, 'layer A = 1 — ones {16, 20, 24, 28}', ink, 11.5, 600))
  gray.forEach((g, j) => { p.push(t(80 + j * 40, 88, g, ink, 11, 600)); p.push(t(340 + j * 40, 88, g, ink, 11, 600)) })
  gray.forEach((g, i) => { p.push(t(52, 120 + i * 40, g, ink, 11, 600, 'end')); p.push(t(312, 120 + i * 40, g, ink, 11, 600, 'end')) })
  p.push(map(60, layer0, ones0))
  p.push(map(320, layer1, ones1))
  // the z'w' column on both layers — the mirror quad that merges
  p.push(`<rect x="62" y="98" width="36" height="156" rx="4" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.8"/>`)
  p.push(`<rect x="322" y="98" width="36" height="156" rx="4" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.8"/>`)
  // the layer-0-only pair {3, 7}
  p.push(`<rect x="142" y="98" width="36" height="76" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"/>`)
  // m19 — the mirror of m3 — is a 0: the cross-layer pair is forbidden
  p.push(`<circle cx="420" cy="116" r="11" fill="none" stroke="${danger}" stroke-width="1.6"/>`)
  // the mirror-merge connector between the two z'w' columns
  p.push(`<path d="M 80 260 L 80 288 L 340 288 L 340 260" fill="none" stroke="${success}" stroke-width="1.4" stroke-dasharray="5 4" marker-start="url(#dld32l-arr)" marker-end="url(#dld32l-arr)"/>`)
  p.push(t(210, 306, "the mirror merge — same cell on both layers — A drops", success, 11, 600))
  p.push(t(140, 322, "pair {3, 7} — layer 0 only → carries A'", accent2, 11, 600))
  p.push(t(140, 338, "within its layer the pair reads x'zw", muted, 10.5))
  p.push(t(380, 322, "m19 — m3's mirror — is a 0", danger, 11, 600))
  p.push(t(380, 338, 'the cross-layer pair {3, 19} is forbidden', muted, 10.5))
  p.push(t(280, 368, `<tspan fill="${ink}" font-weight="700">K2 = </tspan><tspan fill="${success}" font-weight="700">z'w'</tspan><tspan fill="${ink}" font-weight="700"> + </tspan><tspan fill="${accent2}" font-weight="700">A'x'zw</tspan>`, ink, 13))
  p.push(t(280, 390, 'merged mirror octet (A drops) + layer-0 pair (A-prime kept) — 10 minterms', muted, 11))
  return `<svg viewBox="0 0 560 412" role="img" aria-label="Five-variable witness K2 drawn as two stacked 16-cell layers, A = 0 on the left with ones 0, 3, 4, 7, 8, 12 and A = 1 on the right with ones 16, 20, 24, 28: the z-prime w-prime column, cells 0, 4, 8, 12 and 16, 20, 24, 28, is outlined in green on both layers and joined by a dashed mirror-merge connector that drops the variable A; the violet pair 3, 7 lives on layer A = 0 only and carries A-prime, while m19 — the mirror of m3 — is ringed in red as a 0 that forbids the cross-layer pair; the reading is K2 = z-prime w-prime plus A-prime x-prime z w, engine-verified on all 32 rows." font-family="ui-sans-serif, system-ui, sans-serif"><defs><marker id="dld32l-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${success}"/></marker></defs>${p.join('')}</svg>`
}

export function dld32HOnesSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const rowMinterms = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const ones = new Set([4, 6, 7, 8, 10, 11, 12, 14, 15])
  p.push(t(330, 22, "H's ones: four essential quads tile the nine 1s", ink, 13, 700))
  p.push(t(330, 42, 'census 1s m4, m7, m8, m11 — each lies in exactly one quad, forcing all four groups', muted, 11))
  gray.forEach((g, j) => p.push(t(80 + j * 48 + 24, 82, g, ink, 11, 600)))
  gray.forEach((g, i) => p.push(t(72, 118 + i * 48, g, ink, 11, 600, 'end')))
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${80 + k * 48}" y1="90" x2="${80 + k * 48}" y2="282" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    p.push(`<line x1="80" y1="${90 + k * 48}" x2="272" y2="${90 + k * 48}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
  }
  p.push(`<rect x="80" y="90" width="192" height="192" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  rowMinterms.forEach((row, i) => row.forEach((m, j) => {
    const cx = 80 + j * 48 + 24, cy = 90 + i * 48 + 24
    p.push(t(80 + j * 48 + 4, 90 + i * 48 + 10, String(m), muted, 9, 400, 'start'))
    if (ones.has(m)) p.push(t(cx, cy + 4.5, '1', ink, 13, 700))
    else p.push(t(cx, cy + 4.5, '0', muted, 12, 400))
  }))
  // census rings on m4, m7, m8, m11
  const ring = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="9.5" fill="none" stroke="${danger}" stroke-width="1.6"/>`
  p.push(ring(104, 162), ring(200, 162), ring(104, 258), ring(200, 258))
  p.push(t(176, 304, 'ringed: the census 1s — each lies in exactly ONE quad', muted, 11))
  p.push(t(176, 320, 'so all four quads are essential', muted, 11))
  // the four quads, one mini-map each
  p.push(t(508, 62, 'the four quads, one mini-map each', muted, 11))
  const mini = (mx: number, my: number) => {
    const q: string[] = [`<rect x="${mx}" y="${my}" width="96" height="96" fill="none" stroke="${ink}" stroke-width="1.2"/>`]
    for (let k = 1; k < 4; k++) {
      q.push(`<line x1="${mx + k * 24}" y1="${my}" x2="${mx + k * 24}" y2="${my + 96}" stroke="${muted}" stroke-width="0.8" opacity="0.4"/>`)
      q.push(`<line x1="${mx}" y1="${my + k * 24}" x2="${mx + 96}" y2="${my + k * 24}" stroke="${muted}" stroke-width="0.8" opacity="0.4"/>`)
    }
    return q.join('')
  }
  const cellRect = (x: number, y: number, color: string) =>
    `<rect x="${x}" y="${y}" width="24" height="24" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="1.2"/>`
  p.push(mini(356, 78), mini(508, 78), mini(356, 232), mini(508, 232))
  p.push(cellRect(356, 102, accent), cellRect(428, 102, accent), cellRect(356, 126, accent), cellRect(428, 126, accent))
  p.push(cellRect(556, 102, accent2), cellRect(580, 102, accent2), cellRect(556, 126, accent2), cellRect(580, 126, accent2))
  p.push(cellRect(356, 280, warn), cellRect(428, 280, warn), cellRect(356, 304, warn), cellRect(428, 304, warn))
  p.push(cellRect(556, 280, success), cellRect(580, 280, success), cellRect(556, 304, success), cellRect(580, 304, success))
  p.push(t(404, 192, "yw' = {4, 6, 12, 14}", accent, 11, 600))
  p.push(t(404, 206, 'census 1: m4 (columns wrap)', muted, 10))
  p.push(t(556, 192, 'yz = {6, 7, 14, 15}', accent2, 11, 600))
  p.push(t(556, 206, 'census 1: m7', muted, 10))
  p.push(t(404, 348, "xw' = {8, 10, 12, 14}", warn, 11, 600))
  p.push(t(404, 362, 'census 1: m8 (wraps too)', muted, 10))
  p.push(t(556, 348, 'xz = {10, 11, 14, 15}', success, 11, 600))
  p.push(t(556, 362, 'census 1: m11', muted, 10))
  p.push(t(330, 388, "yw' + yz + xw' + xz — 4 terms · 8 literals (engine brute-force) — the 0-population reads 4", ink, 11))
  return `<svg viewBox="0 0 660 402" role="img" aria-label="Exercise walk for the ones of H, Sigma of 4, 6, 7, 8, 10, 11, 12, 14, 15: the main four-variable map with the census 1s m4, m7, m8, m11 ringed in red, and beside it four mini-maps each shading one essential quad — y-w-prime over cells 4, 6, 12, 14 in blue (outer columns, wraparound), y-z over 6, 7, 14, 15 in violet, x-w-prime over 8, 10, 12, 14 in amber (also wraparound), and x-z over 10, 11, 14, 15 in green — together tiling all nine 1s at a cost of 8 literals." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export function dld32MaxtermSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const sub = (idx: string, rest: string) => `M<tspan dy="3" font-size="9">${idx}</tspan><tspan dy="-3">${rest}</tspan>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const rowMinterms = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const zeros = new Set([0, 1, 2, 3, 5, 9, 13])
  p.push(t(330, 22, 'Maxterm reading of the 0-quad {1, 5, 9, 13}', ink, 13, 700))
  p.push(t(330, 42, "H's second zero-column — four maxterms collapse into one two-literal sum", muted, 11))
  gray.forEach((g, j) => p.push(t(70 + j * 46 + 23, 84, g, ink, 11, 600)))
  gray.forEach((g, i) => p.push(t(62, 119 + i * 46, g, ink, 11, 600, 'end')))
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${70 + k * 46}" y1="92" x2="${70 + k * 46}" y2="276" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    p.push(`<line x1="70" y1="${92 + k * 46}" x2="254" y2="${92 + k * 46}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
  }
  p.push(`<rect x="70" y="92" width="184" height="184" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  rowMinterms.forEach((row, i) => row.forEach((m, j) => {
    const cx = 70 + j * 46 + 23, cy = 92 + i * 46 + 23
    p.push(t(70 + j * 46 + 4, 92 + i * 46 + 10, String(m), muted, 9, 400, 'start'))
    if (zeros.has(m)) p.push(t(cx, cy + 4.5, '0', ink, 13, 700))
    else p.push(t(cx, cy + 4.5, '1', muted, 12, 400))
  }))
  p.push(`<rect x="118" y="94" width="42" height="178" rx="5" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(t(139, 296, "(z + w')", accent2, 13, 700))
  p.push(t(139, 314, 'column zw = 01 — four 0s, with z = 0 and w = 1', muted, 10.5))
  // the combine chain
  p.push(t(475, 74, 'combine the four maxterms', ink, 12, 600))
  p.push(t(318, 100, sub('1', " = x + y + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 118, sub('5', " = x + y' + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 136, sub('9', " = x' + y + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 154, sub('13', " = x' + y' + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 184, `(${sub('1', ')')})(${sub('5', ')')}) = x + z + w'`, ink, 12, 400, 'start'))
  p.push(t(318, 202, `(${sub('9', ')')})(${sub('13', ')')}) = x' + z + w'`, ink, 12, 400, 'start'))
  p.push(t(318, 224, "each pair applies (p + q)(p + q') = p — y drops, then x", muted, 10.5, 400, 'start'))
  p.push(t(318, 252, "(x + z + w')(x' + z + w') = z + w'", accent2, 13, 700, 'start'))
  p.push(`<rect x="310" y="272" width="332" height="64" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>`)
  p.push(t(476, 292, 'the sign law: constant 0 → enters uncomplemented', ink, 11))
  p.push(t(476, 308, 'constant 1 → complemented · varying → dropped', ink, 11))
  p.push(t(476, 324, "here z = 0 and w = 1 throughout → (z + w')", ink, 11, 600))
  return `<svg viewBox="0 0 660 356" role="img" aria-label="Maxterm reading grid for the zero-quad 1, 5, 9, 13 of H: the four-variable zero-map with the column zw = 01 outlined in violet reading the sum (z + w-prime), and beside it the combine chain — maxterms M1 = x + y + z + w-prime, M5 = x + y-prime + z + w-prime, M9 = x-prime + y + z + w-prime, M13 = x-prime + y-prime + z + w-prime — paired by the law (p + q)(p + q-prime) = p into x + z + w-prime and x-prime + z + w-prime, then collapsed to z + w-prime, with the sign law boxed: constant 0 enters uncomplemented, constant 1 complemented." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 3.2 · Four-Variable Maps and Beyond — part c (last third)
// ---------------------------------------------------------------------------

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'Five and Six Variables: the Map Becomes Layers' },

  { kind: 'para', text: "A fifth variable does not stretch the 4 × 4 grid into something five-dimensional on paper; it stacks. The five-variable map is two 16-cell maps — layer $A = 0$ and layer $A = 1$, with $A$ the weight-16 variable — each drawn exactly as this lesson has taught, rows $xy$ and columns $zw$ in Gray order. Think of two see-through sheets lying on top of each other. Within a layer, adjacency is the familiar four-neighbour kind. Across layers, the new rule is the mirror: the cell at a given $(x, y, z, w)$ position on layer $A = 0$ is adjacent to the same position on layer $A = 1$, because the two cells differ only in $A$. Each cell therefore has five neighbours — four in its own layer and one mirror — one per variable, exactly as the flip-one-variable principle demands." },

  { kind: 'para', text: "The merging rule follows immediately, and it is the whole skill of layered maps. If a group and its mirror copy — the same shape at the same position on both layers — are all 1s, the two copies merge into one group of double size. $A$ drops from the term, exactly as two adjacent cells drop the one variable they disagree on. This is the **cross-layer merge**. If a group lives on one layer only, its term must carry the layer literal: $A'$ for layer $A = 0$, $A$ for layer $A = 1$. And a cross-layer group that is not mirror-symmetric — a pair joining a cell on one layer to a different cell on the other — is legal only if the two cells differ in exactly one variable. For cross-layer pairs, that means they must be **mirror cells**. Everything else is the craft you already own, applied twice." },

  { kind: 'para', text: "The engine's five-variable witness is $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows — and its layer census is pinned: layer $A = 0$ carries the ones $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$. The drama is in what the two layers share, and what they do not. The column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ within a layer — is all 1s on layer $A = 0$. The very same column is all 1s on layer $A = 1$, numbered there $\\{16, 20, 24, 28\\}$. A mirror-symmetric quad, ripe for the merge. The pair $\\{3, 7\\}$, by contrast, lives on layer $A = 0$ alone — and its treatment is where this section's lesson lives." },

  { kind: 'example', title: "Illustration 3. K2's layers: merge the mirror quad, keep A′ on the layer-0 pair", steps: [
    "Take $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows. Split it by the layer variable $A$ (weight 16): layer $A = 0$ carries $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$.",
    "So, draw the two 16-cell maps and hunt mirror pairs. On layer $A = 0$ the column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ — is all 1s. The same column on layer $A = 1$ — cells $\\{16, 20, 24, 28\\}$ — is all 1s too.",
    "Now, merge: same geometry on both layers means the eight cells form one group with $A$ dropped. The merged octet reads $z'w'$ — two literals for eight cells.",
    "Now, the leftovers on layer $A = 0$: cells 3 and 7 — binary 0011 and 0111, a vertical pair differing only in $y$. Within the layer they read $x'zw$.",
    "Check the layer literal: the pair exists only on layer $A = 0$, so its term must carry $A'$. The tempting cross-layer alternative — pairing $m_3$ with its mirror $m_{19}$ to drop $A$ — is forbidden, because $m_{19} = 10011$ is a 0 of $K_2$.",
    "Hence $K_2 = z'w' + A'x'zw$ — engine-verified on all 32 rows — the merged mirror octet with $A$ dropped plus the layer-0 pair with $A'$ kept.",
  ], answer: "$K_2 = z'w' + A'x'zw$: the mirror quad on both layers merges into the octet $z'w'$ (A drops); the layer-0 pair $\\{3, 7\\}$ keeps $A'$ because its mirror partner $m_{19}$ is a 0." },

  { kind: 'figure', caption: "The five-variable witness $K_2$ as two layers. The $z'w'$ column — cells $\\{0, 4, 8, 12\\}$ on layer $A = 0$ and $\\{16, 20, 24, 28\\}$ on layer $A = 1$ — is outlined on both and joined by the dashed mirror-merge connector: one octet, $A$ dropped. The violet pair $\\{3, 7\\}$ lives on layer $A = 0$ only and carries $A'$. The red-ringed $m_{19}$ — $m_3$'s mirror — is a 0, so the cross-layer pair $\\{3, 19\\}$ is forbidden.", svg: dld32LayersSvg() },

  { kind: 'equation', latex: "K_2 \\;=\\; \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28) \\;=\\; z'w' + A'x'zw", note: "Engine-verified on all 32 rows. The merged mirror octet drops the layer variable. The single-layer pair keeps it as $A'$." },

  { kind: 'table', caption: "The layer census of $K_2$. The $z'w'$ column lives on both layers and merges into an octet with $A$ dropped. The pair $\\{3, 7\\}$ lives on layer $A = 0$ alone and carries $A'$ — the mirror of $m_3$ is $m_{19}$, a 0, so no cross-layer pair exists.", head: ['layer', 'ones (global index)', 'within-layer cells', 'groups found'], rows: [
    ['$A = 0$', '$\\{0, 3, 4, 7, 8, 12\\}$', '0, 3, 4, 7, 8, 12', "the $z'w'$ column quad + the pair $\\{3, 7\\}$"],
    ['$A = 1$', '$\\{16, 20, 24, 28\\}$', '0, 4, 8, 12', "the $z'w'$ column quad (the mirror copy)"],
  ] },

  { kind: 'terms', items: [
    { term: 'Layer', def: 'One of the stacked 16-cell maps that build a five- or six-variable map — like two see-through sheets. Layer $A = 0$ and layer $A = 1$ for five variables, each drawn with rows $xy$ and columns $zw$ in Gray order.' },
    { term: 'Mirror cells', def: 'The pair of cells occupying the same $(x, y, z, w)$ position, one on each layer. They differ only in $A$, so they are neighbours.' },
    { term: 'Cross-layer merge', def: 'Combining a group with its mirror copy into one group spanning both layers. The merge drops the layer variable $A$ from the term.' },
  ] },

  { kind: 'para', text: "A sixth variable stacks again: four layers, indexed by the two new variables in Gray order — 00, 01, 11, 10 — for $2^6 = 64$ cells in all. Every cell now has six neighbours, one per variable. Four are the in-layer ones. One mirror flips $A$: it reaches the layer one step away in the Gray sequence. One mirror flips $B$: it reaches the other. And the layer adjacency itself is Gray, not linear. Layers 00 and 11 differ in both new variables and are not adjacent — precisely the trap a tired eye falls into. The map remains legal at six variables — nothing in this lesson's rules breaks. But legality and usability have parted company." },

  { kind: 'para', text: "Say it honestly, because the honesty is part of the method. On the sixteen-cell map a trained eye takes in groups at a glance. The torus geometry does the combinatorics silently. At sixty-four cells across four layers, the same eye must check six adjacencies per cell. It must remember which of four layers each candidate group spans. It must respect the Gray pairing of the layers. That is bookkeeping, not vision. Five variables — two layers, one mirror per cell — is the practical ceiling for most designers. Beyond that, the map's pictorial advantage is gone. The heir is already scheduled. The **tabulation method** of seat 3.4 — **Quine–McCluskey** — performs the same combine-and-drop logic on indexed binary strings, mechanically, at any variable count. Even the don't-care conditions that ride on the BCD and excess-3 codes of seat 1.6 are handled in the same pass." },

  { kind: 'callout', tone: 'insight', title: 'Two layers good, four layers a warning', text: "The mirror rule is the last gift the map's geometry gives for free. At five variables each cell has exactly one mirror, and the merge test is a single glance between two pictures drawn side by side. At six, each cell has two cross-layer neighbours, and the four layers pair up in Gray fashion — 00 with 01 and 10, 11 with 01 and 10, never 00 with 11. The glance becomes a small search. Trust the layered construction for proofs and small witnesses. Trust the tabulation method for working sizes." },

  { kind: 'heading', text: 'The Craft Summary — and the Road to Seat 3.3' },

  { kind: 'para', text: "The whole lesson compresses into a pocket procedure — the reading craft of seat 3.1 grown to sixteen cells and two populations. It is worth writing as a checklist. On an examination, the checklist is exactly what the clock lets you run. Five rules, in the order a working designer applies them:" },

  { kind: 'list', items: [
    "**Biggest groups first** — octets before quads before pairs. Never stop at a group that a bigger legal rectangle contains: a pair inside a quad is wasted work. Both of $E$'s corner pairs, $\\{0, 2\\}$ and $\\{8, 10\\}$, sat inside the corner quad. The engine's absorption probe is the algebraic echo of the same warning.",
    "**Corners and edge-middles are quads** — $\\{m_0, m_2, m_8, m_{10}\\}$ reads $y'w'$, and $\\{1, 3, 9, 11\\}$ reads $y'w$. Check both before writing down any term.",
    "**Run the census** — a cell lying in exactly one prime implicant forces that group. In $E$ the corners were essential; in $F$ they were a matter of price. Only the census tells the two apart.",
    "**Price both populations** — group the 1s for the SOP, the 0s for the POS via $H'$ and De Morgan. Then ship the cheaper dress ($H$: the zeros won 8 to 4).",
    "**Layers merge on the mirror line** — the same cells on both layers merge and drop the layer variable. A single-layer group keeps it ($K_2$: $z'w'$ merged, $A'x'zw$ kept).",
  ] },

  { kind: 'para', text: "One mechanical skill feeds every rule above: placing the $\\Sigma$-list on the grid without hesitation. The drill compresses to five lines of pseudocode. The row bases deserve one last look on the way — 0, 4, 12 and 8 for the four rows in Gray order, with every row repeating the same translated column sequence 0, 1, 3, 2. Run the box on a dozen lists. The placement becomes automatic — well under a minute for sixteen cells." },

  { kind: 'algorithm', title: 'Placing a Σ-list on the four-variable map', lines: [
    { code: 'for each minterm m in the Σ-list:', note: 'the list names the function’s 1s. Place each entry on its own, independently.' },
    { code: '  x ← m div 8;  y ← (m div 4) mod 2;  z ← (m div 2) mod 2;  w ← m mod 2', note: 'the pinned weights: x carries 8, y carries 4, z carries 2, w carries 1.' },
    { code: '  row ← position of the pair xy in the Gray order 00, 01, 11, 10', note: 'equivalently: find the row base — 0, 4, 12, 8 — that fits under m, subtract it, and match the remainder against 0, 1, 3, 2 for the column.' },
    { code: '  col ← position of the pair zw in the same Gray order', note: 'both axes share one Gray order; only the variable names differ.' },
    { code: '  write 1 at (row, col)', note: 'cells left unmarked take 0 — the placed map is the truth table of 2.3, folded.' },
  ], note: 'Integer division throughout. The wraparound neighbours come free: they are exactly the cells one flip away in the second line.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE workbench', text: "Minimization is the most-asked skill in the GATE Digital Logic section, and the four-variable map is its workbench. The recurring traps are exactly this lesson's content. The corner quad — usually disguised, so that two corners sit in the octet and two do not. The product-of-sums sign law — the classic slip is complementing the constant-0 variables. And the pricing question — 'which form is cheaper?' — that rewards grouping both populations before answering. When a question asks for the minimum literal count, audit your reading before committing. Look for a bigger rectangle that contains one of your groups. Price the other population. Let the theorems of 2.2 have the last word. The option set usually contains the almost-minimal reading as bait." },

  { kind: 'para', text: "Where does the output of this craft go? Straight into hardware. The minimal SOP that leaves a map is a two-level AND-OR network waiting to happen. Seat 3.3 will re-wire it gate by gate — AND-OR becomes NAND-NAND with bubbles pushed through, OR-AND becomes NOR-NOR, by the universality proved in seat 2.4. The logic does not change, and every literal saved here becomes a pin not bought. The minimal POS takes the mirrored road. Beyond seat 3.3, chapter 4's combinational blocks — decoders, multiplexers, adders — are designed by exactly this loop: specify, minimize, implement. Minimization is the loop's middle step, and this chapter is the step's toolkit. The map is the toolkit's fastest instrument — right up to the honest edge where the tabulation method takes over." },

  { kind: 'formula', name: 'Group-reading law (four variables)', latex: "2^{k}\\ \\text{cells} \\;\\Rightarrow\\; 4 - k\\ \\text{literals}", note: 'Pair → 3, quad → 2, octet → 1, the whole map → 0; every legal group is a wraparound rectangle whose sides are powers of two.' },

  { kind: 'formula', name: 'Minimal POS from the zeros', latex: "H' = \\sum(\\text{0-groups}) \\;\\Rightarrow\\; H = \\prod(\\text{De Morgan of each group})", note: "On a 0-group, a constant-0 variable enters the sum uncomplemented. A constant-1 variable enters complemented. Varying variables drop — the dual of the 1-group rule." },

  { kind: 'formula', name: 'The mirror merge (five variables)', latex: "\\text{same cells on both layers} \\;\\Rightarrow\\; \\text{merge and drop } A", note: "A group living on one layer only carries the layer literal — $A'$ on layer $A = 0$. The cross-layer pair $\\{3, 19\\}$ fails for $K_2$ because $m_{19}$ is a 0." },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On the four-variable map — rows $xy$ and columns $zw$ both in Gray order — the four corner cells $m_0$, $m_2$, $m_8$, $m_{10}$ form a legal quad because:',
      options: [
        'all four corners lie in a single row of the map',
        '$x = 0$ in all four corner cells',
        'each corner is adjacent to the next without any wraparound',
        '$z = 0$ in all four corner cells',
        '$y = 0$ and $w = 0$ in all four cells while $x$ and $z$ take all four combinations — the two wraparound edges close the ring',
      ],
      answer: 4,
      explain: "The corners sit in rows $xy = 00$ and $xy = 10$ — both carry $y = 0$. They sit in columns $zw = 00$ and $zw = 10$ — both carry $w = 0$. Meanwhile $x$ and $z$ run through every combination. So the group fixes $y'$ and $w'$, and reads $y'w'$. Option 0 is false: the corners occupy two rows, not one. Option 1 fails because $x = 0$ only in $m_0$ and $m_2$; $m_8$ and $m_{10}$ have $x = 1$. Option 2 is the classic misconception. $m_0$ touches $m_2$ only across the column wraparound, and $m_0$ touches $m_8$ only across the row wraparound. Remove wraparound and the corners are isolated. Option 3 fails because $z = 0$ only in $m_0$ and $m_8$; $m_2$ and $m_{10}$ have $z = 1$.",
    },
    {
      q: "In the flagship reading of $F = \\Sigma(0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15)$, the octet of the middle rows contributes the term $y$. The four leftover corners contribute:",
      options: [
        "$y'w$ — the edge-middle quad's term",
        "$yw'$ — a middle-rows term",
        "$y'w'$ — the corners have $y = 0$ and $w = 0$",
        "$x'z'$ — the corners fix $x$ and $z$",
        "$w'$ — the whole outer double column",
      ],
      answer: 2,
      explain: "The corner cells $m_0$, $m_2$, $m_8$, $m_{10}$ all have $y = 0$ and $w = 0$. A 1-group complements its constant-0 variables: $y'w'$, two literals for four cells. Option 0 flips the wrong bit — $y'w$ is the term of the edge-middle quad $\\{1, 3, 9, 11\\}$, which in $F$ is a set of zeros, not ones. Option 1 keeps $y$ uncomplemented; that would place the group inside the middle rows, not at the corners. Option 3 is backwards: $x$ and $z$ are exactly the variables that vary across the corners, so they drop. Option 4 names the eight-cell outer double column — the wrong size entirely. Once the octet takes the middle rows, exactly four 1s remain. A four-cell group keeps two literals, not one.",
    },
    {
      q: 'To read a minimal product-of-sums from a Karnaugh map, the correct procedure is:',
      options: [
        'group the 1s, read the minimal SOP, then complement each product term individually',
        "group the 0s, read the result as the minimal SOP of $H'$, then apply De Morgan to each term",
        'group the 1s into pairs only, since pairs are always the safest groups',
        'group the 0s and read each group as a sum term, complementing the variables that are constant 0',
        'expand the function to canonical $\\Sigma m$ form first, then convert every minterm to a maxterm',
      ],
      answer: 1,
      explain: "Grouping the 0s treats them as the ones of the complement. Reading that map as a minimal SOP gives $H'$. De Morgan converts each product into one sum — the minimal POS. That is exactly how $H = (x + y)(z + w')$ was read from the quads $\\{0,1,2,3\\}$ and $\\{1,5,9,13\\}$. Option 0 is broken twice: complementing each product of the 1s-SOP describes the complement function, not $H$, and term-by-term complementing is not how functions complement. Option 2 invents a restriction — quads and octets of 1s are preferred whenever the SOP side wins. Option 3 inverts the sign law: on a 0-group, a constant-0 variable enters the sum uncomplemented and a constant-1 variable complemented — the classic slip. Option 4 walks the wrong way: canonical expansion grows the expression, and minimization is precisely the walk back down.",
    },
    {
      q: 'On a five-variable map drawn as two 16-cell layers ($A = 0$ and $A = 1$), a candidate group occupies the same cells on both layers. The correct reading is:',
      options: [
        'the two copies merge into one group and the variable $A$ drops from the term',
        'the group is illegal — the two layers share no adjacencies',
        'the group must be read twice, once per layer, giving two terms',
        'the merged group drops the within-layer variables $z$ and $w$ instead',
        "the term must carry both $A$ and $A'$ as insurance",
      ],
      answer: 0,
      explain: "Mirror-symmetric cells — the same $(x, y, z, w)$ cell on both layers — differ only in $A$ and are adjacent. So a group spanning both copies is one legal group, with $A$ eliminated. $K_2$'s $z = 0, w = 0$ column exists on both layers and merges into the single octet term $z'w'$. Option 1 denies the mirror adjacency that defines the layered map. Option 2 double-counts: the merged group is one group, and reading it twice would duplicate a term. Option 3 drops the wrong variables — $z$ and $w$ are constant on that quad precisely so they can remain in the term; $A$ is the one that varies across the merge. Option 4 is nonsense twice over. A term carrying both $A$ and $A'$ is never minimal, and the merge is exactly the situation in which $A$ disappears.",
    },
    {
      q: 'For $H$ with ones $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ and zeros $\\Sigma(0, 1, 2, 3, 5, 9, 13)$, the engine\'s brute-force minimal SOP of the ones costs 8 literals. The product-of-sums read from the 0s costs:',
      options: [
        '2 literals — one sum term suffices',
        '3 literals — one quad and one pair',
        '6 literals — the SOP price minus the shared cells',
        '4 literals — two sum terms of two literals each',
        '8 literals — the two dresses always tie',
      ],
      answer: 3,
      explain: "The seven 0s form two quads. The top row $\\{0, 1, 2, 3\\}$ reads $(x + y)$. The second column $\\{1, 5, 9, 13\\}$ reads $(z + w')$. So $H = (x + y)(z + w')$ at $2 \\times 2 = 4$ literals, engine-verified on all 16 rows. Option 0 is impossible: a single sum term would have to cover all seven 0s as one group, and no legal group of seven cells exists. Option 1 misprices a pair — in four variables a pair keeps three literals, and in any case the zeros contain no pair that is not inside a quad. Option 2 invents a discount; literal counts do not subtract shared cells — the shared cell $m_1$ is simply covered twice, legally. Option 4 denies the whole point of two-population pricing: the dresses price independently, and here the zeros win 8 to 4.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'On the four-variable map — rows $xy$ in Gray order 00, 01, 11, 10; columns $zw$ in Gray order 00, 01, 11, 10; cell value $8x + 4y + 2z + w$ — find where $m_5$, $m_{10}$ and $m_{13}$ live (row and column), then list the four neighbours of each.',
        solution: [
          'Take $m_5 = 0101$: $y = 1$ puts it in row $xy = 01$, and $z = 0$, $w = 1$ put it in column $zw = 01$ — second row, second column.',
          'So, its neighbours are the four cells one flip away: $m_1$ above (row 00, same column), $m_{13}$ below (row 11, same column), $m_4$ left (column 00), $m_7$ right (column 11). No wraparound needed.',
          'Now, $m_{10} = 1010$: row $xy = 10$ (bottom), column $zw = 10$ (rightmost) — a corner cell.',
          'So, its neighbours wrap twice: $m_{14}$ above (row 11), $m_2$ below (row 00, wrapping past the bottom edge), $m_{11}$ left (column 11), $m_8$ right (column 00, wrapping past the right edge). A corner collects two wraparound adjacencies.',
          'Check $m_{13} = 1101$: row $xy = 11$, column $zw = 01$ — neighbours $m_5$ above (row 01), $m_9$ below (row 10), $m_{12}$ left (column 00), $m_{15}$ right (column 11).',
          'Hence every cell, corner or not, has exactly four neighbours — one per variable flipped. The corners simply gather theirs across the map\'s glued edges.',
        ],
        answer: '$m_5$: row 01, column 01, neighbours $\\{m_1, m_{13}, m_4, m_7\\}$; $m_{10}$: row 10, column 10, neighbours $\\{m_{14}, m_2, m_{11}, m_8\\}$; $m_{13}$: row 11, column 01, neighbours $\\{m_5, m_9, m_{12}, m_{15}\\}$.',
      },
      {
        q: 'Name the four minterms that make up the corner quad of the four-variable map. Derive the quad\'s term from the constant variables. Verify that $m_{10}$ lies in it. Then price the alternative — reading the corners as two separate pairs.',
        solution: [
          'Take the four corner cells: $m_0$ (row 00, column 00), $m_2$ (row 00, column 10), $m_8$ (row 10, column 00), $m_{10}$ (row 10, column 10).',
          "So, read the constants: every corner has $y = 0$ (rows 00 and 10 both carry $y = 0$) and $w = 0$ (columns 00 and 10 both carry $w = 0$). Meanwhile $x$ and $z$ take all four combinations — exactly the two variables a quad eliminates.",
          'Now, write the term: a 1-group complements its constant-0 variables, so the quad reads $y\'w\'$ — two literals for four cells.',
          'Check $m_{10} = 1010$: $y = 0$ and $w = 0$, so $y\'w\' = 1 \\cdot 1 = 1$ — the bottom-right corner is covered.',
          'Now, price the naive route: pairing $m_0$ with $m_2$ (differing in $z$) reads $x\'y\'w\'$, and pairing $m_8$ with $m_{10}$ reads $xy\'w\'$ — three literals each, six in total for the same four cells.',
          'Hence the corner quad saves $6 - 2 = 4$ literals over the pairwise reading — the single most common mark lost on map questions.',
        ],
        answer: "Corners $\\{m_0, m_2, m_8, m_{10}\\} = y'w'$, with $m_{10}$ covered since $y = 0$ and $w = 0$; the pairwise reading $x'y'w' + xy'w'$ costs 6 literals against the quad's 2.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Place $H = \\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ on the four-variable map. Find every quad of 1s. Run the essentiality census. Read the minimal SOP of the ones. Then say which population a designer should ship.',
        solution: [
          'Take the nine 1s and place them: rows $xy = 01$ and $xy = 11$ carry the pattern 1, 0, 1, 1 (cells $m_4$, $m_5$, $m_7$, $m_6$ and $m_{12}$, $m_{13}$, $m_{15}$, $m_{14}$). Row $xy = 10$ carries 1, 0, 1, 1 ($m_8$, $m_9$, $m_{11}$, $m_{10}$). The top row is all 0s.',
          "So, scan for quads: $yw' = \\{4, 6, 12, 14\\}$ (middle rows × outer columns, wrapping), $yz = \\{6, 7, 14, 15\\}$ (middle rows × right columns), $xw' = \\{8, 10, 12, 14\\}$ (bottom two rows × outer columns, also wrapping), $xz = \\{10, 11, 14, 15\\}$ (the bottom-right block). No octet exists: no two adjacent rows or wraparound-adjacent columns are full of 1s.",
          'Now, the census: $m_4$ sits in exactly one quad, $yw\'$; $m_7$ sits only in $yz$; $m_8$ only in $xw\'$; $m_{11}$ only in $xz$ — four census 1s, so all four quads are essential and the cover is forced.',
          'Check the union: $\\{4, 6, 12, 14\\} \\cup \\{6, 7, 14, 15\\} \\cup \\{8, 10, 12, 14\\} \\cup \\{10, 11, 14, 15\\} = \\{4, 6, 7, 8, 10, 11, 12, 14, 15\\}$ — exactly the nine 1s, with $m_{14}$ shared by all four quads.',
          "Hence the minimal SOP of the ones is $yw' + yz + xw' + xz$ — four terms, eight literals, the engine's brute-force minimum.",
          'Now, price the other population: the seven 0s group as just two quads and ship $H = (x + y)(z + w\')$ at four literals — the zeros win 8 to 4, and the designer ships the POS.',
        ],
        answer: "$yw' + yz + xw' + xz$ — 8 literals, all four quads essential (census 1s $m_4$, $m_7$, $m_8$, $m_{11}$); the 0-population's POS $(x + y)(z + w')$ at 4 literals is the form to ship.",
        figures: [
          { caption: "H's ones on the four-variable map. The census 1s $m_4$, $m_7$, $m_8$, $m_{11}$ are ringed. The four essential quads $yw'$, $yz$, $xw'$, $xz$ are drawn one mini-map each — together tiling all nine 1s at 8 literals.", svg: dld32HOnesSvg() },
        ],
      },
      {
        q: "For the same $H$, take the 0-quad $\\{1, 5, 9, 13\\}$. Expand $m_1$, $m_5$, $m_9$ and $m_{13}$ into maxterms. Combine them step by step into a single sum term. Confirm the result obeys the maxterm sign law.",
        solution: [
          'Take the four cells: $m_1 = 0001$, $m_5 = 0101$, $m_9 = 1001$, $m_{13} = 1101$ — the whole column $zw = 01$, so $z = 0$ and $w = 1$ throughout while $x$ and $y$ vary.',
          "So, write the maxterms (a variable is uncomplemented where its bit is 0): $M_1 = x + y + z + w'$, $M_5 = x + y' + z + w'$, $M_9 = x' + y + z + w'$, $M_{13} = x' + y' + z + w'$.",
          "Now, combine the $y$-pairs: $(M_1)(M_5) = x + z + w'$ by the law $(p + q)(p + q') = p$, dropping $y$; and $(M_9)(M_{13}) = x' + z + w'$ the same way.",
          "Now, combine the $x$-pair: $(x + z + w')(x' + z + w') = z + w'$ — two variables dropped in two steps, four maxterms collapsed into one two-literal sum.",
          'Check the sign law: $z$ is constant 0 on the quad and enters uncomplemented; $w$ is constant 1 and enters complemented; $x$ and $y$ vary and drop — the exact dual of the 1-group rule.',
          "Hence the quad's contribution to $H$'s product of sums is the single term $(z + w')$; with the top-row quad contributing $(x + y)$, $H = (x + y)(z + w')$ — engine-verified on all 16 rows. Note the two sum terms share the maxterm $M_1$ exactly as the two 0-quads share the cell $m_1$: overlap is legal in either dress.",
        ],
        answer: "$(M_1)(M_5)(M_9)(M_{13}) = (z + w')$; the sign law holds — $z = 0$ enters as $z$, $w = 1$ enters as $w'$ — and with $(x + y)$ from $\\{0, 1, 2, 3\\}$, $H = (x + y)(z + w')$.",
        figures: [
          { caption: "The 0-quad $\\{1, 5, 9, 13\\}$ on H's zero-map. The four maxterms $M_1$, $M_5$, $M_9$, $M_{13}$ collapse in two pair-steps to the single sum $(z + w')$. The sign law is boxed beside the chain.", svg: dld32MaxtermSvg() },
        ],
      },
      {
        q: "A classmate reads $E = \\Sigma(0, 2, 3, 6, 7, 8, 10, 11, 14, 15)$ as the $z$-octet plus the two pairs $\\{m_0, m_2\\}$ and $\\{m_8, m_{10}\\}$. Find the mistake. Prove the correct group is essential. Then give E's minimal SOP.",
        solution: [
          "Take the classmate's leftovers: after the $z$-octet $\\{2, 3, 6, 7, 10, 11, 14, 15\\}$, the ones $m_0$ and $m_8$ remain, and they were paired as $\\{m_0, m_2\\} = x'y'w'$ and $\\{m_8, m_{10}\\} = xy'w'$ — six literals for four cells.",
          'So, diagnose: the four cells $\\{0, 2, 8, 10\\}$ are the map\'s four corners. The corners form one legal quad — the two pairs tile it exactly.',
          "Now, prove the quad cannot grow: the outer-column octet (all the $w = 0$ cells) is blocked by the 0s at $m_4$ and $m_{12}$. The outer-row octet is blocked by the 0s at $m_1$ and $m_9$. So $y'w'$ is a prime implicant.",
          'Now, the census: $m_0$\'s pairs $\\{0, 2\\}$ and $\\{0, 8\\}$ are both swallowed by the quad, so $m_0$ lies in exactly one prime implicant. The identical walk at $m_8$ gives the same verdict — the corner quad is essential, not merely available.',
          'Check the price: the pairwise reading costs $3 + 3 = 6$ literals where the quad costs 2 — a saving of 4 literals for one stroke of the pen.',
          "Hence $E = z + y'w'$ at $1 + 2 = 3$ literals, engine-verified on all 16 rows — the octet plus the essential corners.",
        ],
        answer: "Error: two pairs instead of the corner quad. The quad $y'w'$ is prime (growth blocked by the 0s at $m_1$, $m_4$, $m_9$, $m_{12}$) and essential ($m_0$ and $m_8$ each lie in exactly one prime implicant); $E = z + y'w'$, 3 literals.",
        figures: [
          { caption: "E on the four-variable map. The $z$ octet spans the two right columns. The essential corner quad $y'w'$ sits at the four corners. The dashed flags mark $m_0$ and $m_8$ — the two 1s whose only prime implicant is the corner quad, which is what forces it into every cover.", svg: dld32EMapSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'The five-variable witness $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ is drawn as two 16-cell layers. Split the ones by layer. Show which group merges across the mirror, and which must carry the layer literal. Then assemble the engine-verified reading.',
        solution: [
          'Take the split by the weight-16 variable $A$: layer $A = 0$ carries the ones $\\{0, 3, 4, 7, 8, 12\\}$, and layer $A = 1$ carries $\\{16, 20, 24, 28\\}$ — within layer $A = 1$ those are the cells 0, 4, 8, 12 of that layer\'s own map.',
          'So, hunt the mirror group: the column $z = 0$, $w = 0$ — cells $\\{0, 4, 8, 12\\}$ — is all 1s on layer $A = 0$, and the same column is all 1s on layer $A = 1$.',
          'Now, merge: the same geometry on both layers means the eight cells form one group with $A$ dropped — the octet $z\'w\'$, one term of two literals for eight cells.',
          'Now, the leftovers: layer $A = 0$ still holds $\\{3, 7\\}$ — cells 0011 and 0111, a vertical pair differing only in $y$, reading $x\'zw$ within the layer.',
          'Check the layer literal: the pair lives only on layer $A = 0$, so it must carry $A\'$; the tempting cross-layer pair $\\{3, 19\\}$ would drop $A$, but $m_{19} = 10011$ is a 0 of $K_2$ — the merge is forbidden.',
          "Hence $K_2 = z'w' + A'x'zw$ — engine-verified on all 32 rows — with the merge rule written plain: same cell on both layers, merge and drop $A$; single layer, keep the layer literal.",
        ],
        answer: "Layer $A = 0$: $\\{0, 3, 4, 7, 8, 12\\}$; layer $A = 1$: $\\{16, 20, 24, 28\\}$; the mirror octet merges to $z'w'$ ($A$ drops) and the layer-0 pair stays $A'x'zw$ ($m_{19} = 0$ blocks the cross-layer merge); $K_2 = z'w' + A'x'zw$ on all 32 rows.",
      },
      {
        q: 'A six-variable function must be minimized. Explain the four-layer map arrangement. Count the neighbours of a single cell. Then argue honestly why most engineers abandon the map at this scale — and name the method that takes over.',
        solution: [
          'Take the census of cells: six variables means $2^6 = 64$ cells, drawn as four 16-cell layers indexed by the two new variables in Gray order — 00, 01, 11, 10.',
          'So, count a cell\'s neighbours: the four in-layer ones (left, right, up, down with wraparound) plus one mirror neighbour for each new variable — flipping $A$ reaches the Gray-adjacent layer one way, flipping $B$ the other — six neighbours in all, one per variable.',
          'Now, note the trap: the layer adjacency is Gray, not linear — layers 00 and 11 differ in both new variables and are not adjacent, so a group may never span them directly.',
          'Check the workload: sixty-four cells, each demanding six adjacency checks, spread over four layers whose pairing the eye must constantly re-verify — the visual system that made the 16-cell map instant is now doing bookkeeping.',
          'So, the honest verdict: the map remains legal at six variables and appears in textbooks, but five variables — two layers, one mirror per cell — is the practical ceiling for most eyes.',
          'Hence the heir: the tabulation method of seat 3.4, Quine–McCluskey, which performs the same combine-and-drop logic on indexed binary strings, mechanically, at any variable count, with don\'t-cares handled in the same pass.',
        ],
        answer: 'Four Gray-ordered layers ($BA = 00, 01, 11, 10$) over 64 cells; six neighbours per cell (four in-layer plus two cross-layer, one per variable flipped); the map tops out for the eye — Quine–McCluskey (seat 3.4) is the algorithmic heir.',
      },
    ] },
  ] },
]

export const lesson32: Lesson = {
  id: 'dld-four-variable-maps-beyond',
  number: '3.2',
  title: 'Four-Variable Maps and Beyond',
  concepts: ['the four-variable map', 'Gray rows and columns', 'the four-corner quad', 'octet readings', 'product-of-sums simplification by grouping zeros', 'maxterm reading', 'five-variable maps as layers', 'six-variable maps', 'when the map stops being the right tool'],
  objectives: ['lay out any four-variable function on the map and read its minimal SOP', 'read the 0-groups as a minimal POS via complementation', 'explain why all four corners form a legal quad', 'extend the layer idea to five and six variables honestly'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}
