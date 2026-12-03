import type { Block } from '../../../src/data/library/types'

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
  s += `<text x="60" y="400" font-size="12" font-weight="700" fill="#1e293b">F = y + y′w′ — 3 literals as drawn (naive Σ-list: 12 terms × 4 = 48)</text>`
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

/** BODY FIGURE 3 — the five-variable witness K2: two layers, mirror merge. */
export function dld32LayersSvg(): string {
  const layer0 = [0, 3, 4, 7, 8, 12]
  const layer1 = [16, 20, 24, 28]
  let s = `<svg viewBox="0 0 500 348" role="img" aria-label="The five-variable map for K2 drawn as two sixteen-cell layers: the z-prime w-prime column quad is shaded on both layers and joined by a mirror arrow, the pair 3-7 is outlined only on layer A equals 0, and its mirror cells 19 and 23 are zeros marked in red." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<defs><marker id="dld32lb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/></marker></defs>`
  s += `<text x="16" y="26" font-size="13" font-weight="700" fill="#1e293b">Five variables, two layers — K2 = Σ(0,3,4,7,8,12,16,20,24,28)</text>`
  s += `<text x="144" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">layer A = 0</text>`
  s += `<text x="380" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">layer A = 1</text>`
  s += dld32SmallMapSvgInner(64, 0, layer0, 1, true, true, true)
  s += dld32SmallMapSvgInner(300, 16, layer1, 1, false, true, false, [19, 23])
  s += `<rect x="67" y="99" width="34" height="154" rx="5" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2"/>`
  s += `<rect x="303" y="99" width="34" height="154" rx="5" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2"/>`
  s += `<rect x="147" y="99" width="34" height="74" rx="5" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="2" stroke-dasharray="7 5"/>`
  s += `<rect x="383" y="99" width="34" height="74" rx="5" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 4"/>`
  s += `<line x1="228" y1="168" x2="296" y2="168" stroke="#2563eb" stroke-width="1.6" marker-start="url(#dld32lb)" marker-end="url(#dld32lb)"/>`
  s += `<text x="262" y="158" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">mirror</text>`
  s += `<text x="140" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">pair {3, 7} → A′x′zw</text>`
  s += `<text x="140" y="298" text-anchor="middle" font-size="12" fill="#64748b">its mirror {19, 23} are 0s — A′ stays</text>`
  s += `<text x="384" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">mirror quad merges → z′w′</text>`
  s += `<text x="384" y="298" text-anchor="middle" font-size="12" fill="#64748b">octet of 8 — A drops, 2 literals</text>`
  s += `<text x="250" y="330" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">K2 = z′w′ + A′x′zw — engine-checked on all 32 rows</text>`
  s += `</g></svg>`
  return s
}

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

/** SOLUTION FIGURE — the maxterm-reading grid: H's zeros → sum terms. */
export function dld32MaxtermGridSvg(): string {
  const zeros = [0, 1, 2, 3, 5, 9, 13]
  let s = `<svg viewBox="0 0 500 440" role="img" aria-label="The seven zeros of H on a four-variable map: the top-row quad 0,1,2,3 reads the sum term (x plus y) and the middle-column quad 1,5,9,13 reads (z plus w-prime); the reading rule is 0 in the group gives a plain variable, 1 gives a complemented one." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="16" y="28" font-size="13" font-weight="700" fill="#1e293b">H′ — the 0s of H: each 0-group becomes one sum term of H</text>`
  s += dld32BigMapSvgInner(zeros, 'zeros')
  s += `<rect x="91" y="107" width="218" height="50" rx="6" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<rect x="147" y="107" width="50" height="218" rx="6" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<text x="336" y="120" font-size="13" font-weight="700" fill="#d97706">quad {0,1,2,3}</text>`
  s += `<text x="336" y="138" font-size="12" fill="#64748b">x = 0, y = 0 throughout</text>`
  s += `<text x="336" y="156" font-size="12" font-weight="700" fill="#1e293b">x′y′ → (x + y)</text>`
  s += `<text x="336" y="220" font-size="13" font-weight="700" fill="#d97706">quad {1,5,9,13}</text>`
  s += `<text x="336" y="238" font-size="12" fill="#64748b">z = 0, w = 1 throughout</text>`
  s += `<text x="336" y="256" font-size="12" font-weight="700" fill="#1e293b">z′w → (z + w′)</text>`
  s += `<text x="60" y="352" font-size="12" fill="#1e293b">reading rule: 0 in the group → plain variable; 1 → complemented</text>`
  s += `<text x="60" y="372" font-size="12" fill="#1e293b">check quad {1,5,9,13}: z is 0 → plain z; w is 1 → w′; sum (z + w′)</text>`
  s += `<text x="60" y="400" font-size="13" font-weight="700" fill="#1e293b">H′ = x′y′ + z′w → De Morgan → H = (x + y)(z + w′)</text>`
  s += `<text x="60" y="420" font-size="12" fill="#64748b">POS: 2 × 2 = 4 literals — the engine's best SOP of the 1s costs 8</text>`
  s += `</g></svg>`
  return s
}

/* =====================================================================
 * FIRST THIRD — opening, the map's geometry, the flagship reading.
 * ===================================================================== */

export const blocks32a: Block[] = [
  {
    kind: 'para',
    text: "Lesson 3.1 trained the reading eye on the eight-cell map: one Gray-coded axis, wraparound columns, prime implicants, and the sobering cyclic case where no group is essential at all. That craft was rehearsal. Most combinational problems an engineer actually meets — a BCD digit checker, the carry logic of a 4-bit adder, the enable tree of a small memory — juggle four input bits, and four bits put sixteen cells on the table. The map you are about to draw is still small enough to grasp in a single glance, yet it hides two structures the eight-cell map could never show: a second wraparound axis, and a legal group sitting at the four corners.",
  },
  {
    kind: 'para',
    text: "Two things change when the grid grows from eight to sixteen cells. First, both axes — rows and columns — now carry Gray code, so the map wraps left-to-right and top-to-bottom; its true topology is a torus, and the four corner cells become mutual neighbours. Second, the choice of which population to group becomes a real engineering decision: reading the 1s produces a sum-of-products, reading the 0s produces a product-of-sums, and for some functions one population is dramatically cheaper than the other. This lesson drives both moves on engine-verified witnesses, then pushes past sixteen cells to the layered maps that carry five and six variables — and states honestly where the map should be retired.",
  },
  {
    kind: 'para',
    text: "The running witnesses are pinned by the chapter's engine, so every group, every literal count and every equality below can be trusted to the last row of the truth table: the flagship $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$, the essential-corners function $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, the product-of-sums witness $H$ with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, and the five-variable $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$. Minimization at four variables is also the single most-asked skill in the GATE exam's Digital Logic section, so each craft rule in this lesson is worth drilling to reflex speed. Read the witnesses actively: cover the reading, draw the map yourself, and check your groups against the engine's verdicts.",
  },

  {
    kind: 'heading',
    text: 'The Four-Variable Map: Sixteen Cells, Two Gray Axes',
  },
  {
    kind: 'para',
    text: "Draw a 4 × 4 grid. Label the rows with the values of $xy$ in Gray order — 00, 01, 11, 10, top to bottom — and the columns with the values of $zw$ in the same Gray order, left to right. The cell at row $xy$ and column $zw$ carries the minterm number $8x + 4y + 2z + w$, exactly the canonical numbering of lesson 2.3: $x$ contributes its weight 8, $y$ its weight 4, $z$ its weight 2 and $w$ its weight 1. The top row, read left to right, therefore holds the minterms 0, 1, 3, 2; the second row repeats that sequence lifted by the row base 4; the third row is lifted by 12; the bottom row by 8. Every row is the same $[0, 1, 3, 2]$ column sequence, translated by its base.",
  },
  {
    kind: 'para',
    text: "The Gray order is not decoration — it is the entire engine of simplification. Two adjacent columns differ in exactly one bit, either $z$ or $w$, and two adjacent rows differ in exactly one bit, either $x$ or $y$. Neighbouring cells therefore differ in exactly one variable, which is precisely the hypothesis of the combining identity $ab + ab' = a$ from lesson 2.2. A group of $2^k$ cells forming a rectangle — with wraparound allowed — collapses to a product term with $4 - k$ literals: a lone cell keeps all four literals, a pair keeps three, a quad keeps two, an octet keeps one, and all sixteen cells would leave zero literals, the constant 1. The map is the truth table of 2.3 folded so that every one-step combination becomes a spatial neighbour.",
  },
  {
    kind: 'table',
    caption: 'The blank four-variable map: minterm numbers with rows carrying xy and columns carrying zw, both in Gray order.',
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
    text: "Every cell of this map has exactly four neighbours — one per variable. Flip $w$ and you move one column left or right; flip $z$ and you jump two columns, wrapping between the outermost columns 00 and 10; flip $y$ and you move one row; flip $x$ and you jump two rows, wrapping between the top and bottom rows. Walk the census for m0 at the top-left corner: flipping $w$ gives m1, flipping $z$ gives m2, flipping $y$ gives m4, and flipping $x$ gives m8. Those four cells — and not, say, the diagonal neighbours m3 or m5 — are the only cells that can legally pair with m0, because a pair must differ in exactly one bit.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The four corners are one quad',
    text: "The corner cells m0 (0000), m2 (0010), m8 (1000) and m10 (1010) share $y = 0$ and $w = 0$ while $x$ and $z$ run through all four combinations. The pairs m0–m2 and m8–m10 meet across the left–right seam; the pairs m0–m8 and m2–m10 meet across the top–bottom seam — so all four cells together form one legal quad, reading the single term $y'w'$. Examiners know this is the most-missed group on any four-variable question: the double wraparound is easy to accept in theory and easy to forget in a hurry.",
  },
  {
    kind: 'para',
    text: "Which shapes are legal groups? Exactly the rectangles of $2^k$ cells — 1, 2, 4, 8 or 16 — read on the torus, where a rectangle may straddle any seam. Lesson 3.1 met all of these on the eight-cell map except the largest: the whole-map group of sixteen cells, which reads as the constant 1. Non-rectangles are never legal — an L-shaped trio of cells, or a diagonal pair — because their cells do not share a constant assignment of the variables that would have to drop. When in doubt, translate the shape back into bits: a legal group is a set of cells on which some subset of the four variables is constant while each remaining variable takes both of its values.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Where the map came from',
    text: "The map is a truth table rearranged. Edward Veitch and Maurice Karnaugh, working on switching theory in the early 1950s — the era when relay contacts were the programmable hardware — independently hit on the idea of reordering rows and columns so that adjacent entries differ in one bit, turning the algebra of combining minterms into a spatial game. The rearrangement costs nothing in information: the same sixteen rows of the truth table are all present. What it buys is pattern visibility, which is exactly what a human minimizer needs and exactly what a computer does not. That asymmetry is why the map rules through five variables, negotiates six, and then hands the baton to the tabulation method of lesson 3.4.",
  },
  {
    kind: 'para',
    text: "Placing a $\\Sigma$-list on the grid becomes mechanical once the row bases are second nature. A minterm's row is fixed by its high bits: rows 00, 01, 11 and 10 carry the bases 0, 4, 12 and 8. Subtract the base and whatever remains — 0, 1, 3 or 2 — names the column. m13 sheds the base 12 to leave 1, so it lives at row $xy = 11$, column $zw = 01$; m10 sheds the base 8 to leave 2, so it lives at row $xy = 10$, column $zw = 10$ — the bottom-right corner. The algorithm box near the end of this lesson compresses the drill; with an hour of practice you will place a sixteen-cell list in well under a minute.",
  },

  {
    kind: 'heading',
    text: 'The Flagship Reading: Twelve Minterms, Three Literals',
  },
  {
    kind: 'para',
    text: "Here is the lesson's flagship, chosen because it exercises every move the four-variable map owns: $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$. Twelve of the sixteen cells are 1 — only m1, m3, m9 and m11 are 0 — so F is a dense function, the kind a decoded control signal or an enable term produces. Written as the canonical sum of minterms from lesson 2.3, F costs 12 product terms of 4 literals each: 48 literals of wiring. The map will hand us the same function in two groups and three literals — and then, with one theorem from lesson 2.2, in two literals flat.",
  },
  {
    kind: 'figure',
    caption: "The flagship on the sixteen-cell map: the two middle rows form the octet $y$ (blue), and the four corner cells {0, 2, 8, 10} form the quad $y'w'$ (violet, dashed). The wraparound arcs show the top row and the right column closing onto themselves — the corners are mutually adjacent through both seams. Cell numbers sit top-left in each cell; bold 1s mark F's ones.",
    svg: dld32FlagshipMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Place F on the sixteen-cell map and read it in two groups.',
    steps: [
      "Take the two middle rows first: rows $xy = 01$ and $xy = 11$ hold 1s in every column — cells {4, 5, 6, 7, 12, 13, 14, 15}. That block is an octet, an octet on four variables leaves a single literal, and the constant bit here is $y = 1$ — so the term is $y$.",
      "So the only 1s still uncovered are {0, 2, 8, 10} — one in each corner of the map, the four cells that look most scattered and are least so.",
      "Now read the geometry honestly: the top row wraps onto the bottom row and the left column wraps onto the right column, so those four corners are mutually adjacent — a legal quad drawn on the torus.",
      "Check the constant bits across the quad: $y = 0$ and $w = 0$ at all four cells while $x$ and $z$ take all four combinations, so the quad reads $y'w'$ — two literals.",
      "Hence $F = y + y'w'$, engine-verified on all sixteen rows: the octet costs 1 literal, the corner quad costs 2, and the total of 3 stands against the canonical form's 48.",
    ],
    answer: "$F = y + y'w'$ — 3 literals; the corner quad {0, 2, 8, 10} is one group, never two pairs.",
  },
  {
    kind: 'para',
    text: "Count the winnings and the mechanism behind them. The canonical form pays 48 literals; the map's two groups pay 3. The octet does the heavy lifting — an eight-cell group on four variables leaves a single literal — and the corner quad contributes this lesson's signature move: four cells scattered around the map's edges are in fact one rectangle on a torus. The two groups are disjoint here, each 1 of F covered exactly once, though nothing forbids overlap; groups may share cells freely, and the very next reading will profit from it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "Let algebra finish what the picture starts",
    text: "Before inking any answer, run one pass of lesson 2.2's covering theorem, $X + X'Y = X + Y$. With $X = y$ and $Y = w'$ it rewrites $y + y'w'$ as $y + w'$ — two literals, no corner quad at all. The map explains the algebra: the outermost columns, $zw = 00$ and $zw = 10$, wrap onto each other, and every even-numbered cell — 0, 2, 4, 6, 8, 10, 12, 14, each one present in F's pinned list — is a 1. Those eight cells form a second octet, the term $w'$, which overlaps the row octet in the four cells {4, 6, 12, 14} and contains the corner quad entirely. The engine's probe note is right that the plain absorption $y \\cdot (y'w')$ does not apply here — the covering theorem is the tool that sees through the drawing. Moral: read the biggest groups first, then let one algebraic check hunt for a cheaper overlap.",
  },
  {
    kind: 'para',
    text: "The two readings — $y + y'w'$ as drawn, $y + w'$ as earned — also calibrate the word 'minimal'. A cover is minimal when no other cover of the same function scores fewer literals, and a hand reading is only a hypothesis about minimality until the algebraic checks have run. Lesson 3.1's cyclic flagship showed that minimal covers need not be unique; the flagship here shows that a plausible-looking reading can even hide a cheaper twin, because the two-octet cover uses groups that overlap — a freedom the beginning map-reader rarely exploits. In an examination, the safe procedure is exactly the one above: draw every big rectangle the map offers, then audit with the theorems of 2.2 before committing.",
  },
  {
    kind: 'para',
    text: "So the flagship teaches two habits at once. The geometric habit: the corners are a quad, and drawing them as one group is worth two literals over pairing them separately. The algebraic habit: a reading is a draft, not a verdict — the covering theorem gets the last word on minimality. The next witness sharpens the first habit into something stronger than thrift, a case where the corner quad is not merely cheaper than the alternatives but logically forced into every possible cover.",
  },
]
