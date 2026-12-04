import type { Block } from '../../../src/data/library/types'
import { dld32EMapSvg } from './part-dld32-a'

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

  { kind: 'para', text: "A fifth variable does not stretch the 4 × 4 grid into something five-dimensional on paper; it stacks. The five-variable map is two 16-cell maps — layer $A = 0$ and layer $A = 1$, with $A$ the weight-16 variable — each drawn exactly as this lesson has taught, rows $xy$ and columns $zw$ in Gray order. Within a layer, adjacency is the familiar four-neighbour kind. Across layers, the new rule is the mirror: the cell at a given $(x, y, z, w)$ position on layer $A = 0$ is adjacent to the same position on layer $A = 1$, because the two cells differ only in $A$. Each cell therefore has five neighbours — four in its own layer and one mirror — one per variable, exactly as the flip-one-variable principle demands." },

  { kind: 'para', text: "The merging rule follows immediately, and it is the whole skill of layered maps. If a group and its mirror copy — the same shape at the same position on both layers — are all 1s, the two copies merge into one group of double size with $A$ dropped from the term, exactly as two adjacent cells drop the one variable they disagree on. If a group lives on one layer only, its term must carry the layer literal: $A'$ for layer $A = 0$, $A$ for layer $A = 1$. And a cross-layer group that is not mirror-symmetric — a pair joining a cell on one layer to a different cell on the other — is legal only if the two cells differ in exactly one variable, which for cross-layer pairs means they must be mirror cells. Everything else is the craft you already own, applied twice." },

  { kind: 'para', text: "The engine's five-variable witness is $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows — and its layer census is pinned: layer $A = 0$ carries the ones $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$. The drama is in what the two layers share and what they do not. The column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ within a layer — is all 1s on layer $A = 0$, and the very same column is all 1s on layer $A = 1$, numbered there $\\{16, 20, 24, 28\\}$: a mirror-symmetric quad, ripe for the merge. The pair $\\{3, 7\\}$, by contrast, lives on layer $A = 0$ alone — and its treatment is where this section's lesson lives." },

  { kind: 'example', title: "Illustration 3. K2's layers: merge the mirror quad, keep A′ on the layer-0 pair", steps: [
    "Take $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows — and split by the layer variable $A$ (weight 16): layer $A = 0$ carries $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$.",
    "So, draw the two 16-cell maps and hunt mirror pairs: on layer $A = 0$ the column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ — is all 1s, and the same column on layer $A = 1$ — cells $\\{16, 20, 24, 28\\}$ — is all 1s too.",
    "Now, merge: same geometry on both layers means the eight cells form one group with $A$ dropped — the merged octet reads $z'w'$, two literals for eight cells.",
    "Now, the leftovers on layer $A = 0$: cells 3 and 7 — binary 0011 and 0111, a vertical pair differing only in $y$ — reading $x'zw$ within the layer.",
    "Check the layer literal: the pair exists only on layer $A = 0$, so its term must carry $A'$; the tempting cross-layer alternative — pairing $m_3$ with its mirror $m_{19}$ to drop $A$ — is forbidden, because $m_{19} = 10011$ is a 0 of $K_2$.",
    "Hence $K_2 = z'w' + A'x'zw$ — engine-verified on all 32 rows — the merged mirror octet with $A$ dropped plus the layer-0 pair with $A'$ kept.",
  ], answer: "$K_2 = z'w' + A'x'zw$: the mirror quad on both layers merges into the octet $z'w'$ (A drops); the layer-0 pair $\\{3, 7\\}$ keeps $A'$ because its mirror partner $m_{19}$ is a 0." },

  { kind: 'figure', caption: "The five-variable witness $K_2$ as two layers. The $z'w'$ column — cells $\\{0, 4, 8, 12\\}$ on layer $A = 0$ and $\\{16, 20, 24, 28\\}$ on layer $A = 1$ — is outlined on both and joined by the dashed mirror-merge connector: one octet, $A$ dropped. The violet pair $\\{3, 7\\}$ lives on layer $A = 0$ only and carries $A'$; the red-ringed $m_{19}$ — $m_3$'s mirror — is a 0, forbidding the cross-layer pair $\\{3, 19\\}$.", svg: dld32LayersSvg() },

  { kind: 'equation', latex: "K_2 \\;=\\; \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28) \\;=\\; z'w' + A'x'zw", note: "Engine-verified on all 32 rows: the merged mirror octet drops the layer variable, the single-layer pair keeps it as $A'$." },

  { kind: 'table', caption: "The layer census of $K_2$: the $z'w'$ column lives on both layers and merges into an octet with $A$ dropped; the pair $\\{3, 7\\}$ lives on layer $A = 0$ alone and carries $A'$ — the mirror of $m_3$ is $m_{19}$, a 0, so no cross-layer pair exists.", head: ['layer', 'ones (global index)', 'within-layer cells', 'groups found'], rows: [
    ['$A = 0$', '$\\{0, 3, 4, 7, 8, 12\\}$', '0, 3, 4, 7, 8, 12', "the $z'w'$ column quad + the pair $\\{3, 7\\}$"],
    ['$A = 1$', '$\\{16, 20, 24, 28\\}$', '0, 4, 8, 12', "the $z'w'$ column quad (the mirror copy)"],
  ] },

  { kind: 'terms', items: [
    { term: 'Layer', def: 'One of the stacked 16-cell maps that build a five- or six-variable map: layer $A = 0$ and layer $A = 1$ for five variables, each drawn with rows $xy$ and columns $zw$ in Gray order.' },
    { term: 'Mirror cells', def: 'The pair of cells occupying the same $(x, y, z, w)$ position, one on each layer; they differ only in $A$ and are adjacent.' },
    { term: 'Cross-layer merge', def: 'Combining a group with its mirror copy into one group spanning both layers; the merge drops the layer variable $A$ from the term.' },
  ] },

  { kind: 'para', text: "A sixth variable stacks again: four layers, indexed by the two new variables in Gray order — 00, 01, 11, 10 — for $2^6 = 64$ cells in all. Every cell now has six neighbours, one per variable: the four in-layer ones, plus one mirror for each new variable — flipping $A$ reaches the layer one step away in the Gray sequence, flipping $B$ the other. And the layer adjacency itself is Gray, not linear: layers 00 and 11 differ in both new variables and are not adjacent, which is precisely the trap a tired eye falls into. The map remains legal at six variables — nothing in this lesson's rules breaks — but legality and usability have parted company." },

  { kind: 'para', text: "Say it honestly, because the honesty is part of the method. On the sixteen-cell map a trained eye takes in groups at a glance; the torus geometry does the combinatorics silently. At sixty-four cells across four layers, the same eye must check six adjacencies per cell, remember which of four layers each candidate group spans, and respect the Gray pairing of the layers — bookkeeping, not vision. Five variables, two layers, one mirror per cell, is the practical ceiling for most designers; beyond that the map's pictorial advantage is gone. The heir is already scheduled: the tabulation method of seat 3.4 — Quine–McCluskey — performs the same combine-and-drop logic on indexed binary strings, mechanically, at any variable count, with the don't-care conditions that ride on the BCD and excess-3 codes of seat 1.6 handled in the same pass." },

  { kind: 'callout', tone: 'insight', title: 'Two layers good, four layers a warning', text: "The mirror rule is the last gift the map's geometry gives for free. At five variables each cell has exactly one mirror, and the merge test is a single glance between two pictures drawn side by side. At six, each cell has two cross-layer neighbours and the four layers pair up in Gray fashion — 00 with 01 and 10, 11 with 01 and 10, never 00 with 11 — so the glance becomes a small search. Trust the layered construction for proofs and small witnesses; trust the tabulation method for working sizes." },

  { kind: 'heading', text: 'The Craft Summary — and the Road to Seat 3.3' },

  { kind: 'para', text: "The whole lesson compresses into a pocket procedure — the reading craft of seat 3.1 grown to sixteen cells and two populations. It is worth writing as a checklist, because on an examination the checklist is exactly what the clock lets you run. Five rules, in the order a working designer applies them:" },

  { kind: 'list', items: [
    "**Biggest groups first** — octets before quads before pairs, and never stop at a group that a bigger legal rectangle contains: a pair inside a quad is wasted work (both of $E$'s corner pairs, $\\{0, 2\\}$ and $\\{8, 10\\}$, sat inside the corner quad), and the engine's absorption probe is the algebraic echo of the same warning.",
    "**Corners and edge-middles are quads** — $\\{m_0, m_2, m_8, m_{10}\\}$ reads $y'w'$ and $\\{1, 3, 9, 11\\}$ reads $y'w$; check both before writing down any term.",
    "**Run the census** — a cell lying in exactly one prime implicant forces that group; in $E$ the corners were essential, in $F$ they were a matter of price, and only the census tells the two apart.",
    "**Price both populations** — group the 1s for the SOP, the 0s for the POS via $H'$ and De Morgan, and ship the cheaper dress ($H$: the zeros won 8 to 4).",
    "**Layers merge on the mirror line** — the same cells on both layers merge and drop the layer variable; a single-layer group keeps it ($K_2$: $z'w'$ merged, $A'x'zw$ kept).",
  ] },

  { kind: 'para', text: "One mechanical skill feeds every rule above: placing the $\\Sigma$-list on the grid without hesitation. The drill compresses to five lines of pseudocode, and the row bases deserve one last look on the way — 0, 4, 12 and 8 for the four rows in Gray order, with every row repeating the same translated column sequence 0, 1, 3, 2. Run the box on a dozen lists and the placement becomes automatic, well under a minute for sixteen cells." },

  { kind: 'algorithm', title: 'Placing a Σ-list on the four-variable map', lines: [
    { code: 'for each minterm m in the Σ-list:', note: 'the list names the function’s 1s; every entry is placed independently.' },
    { code: '  x ← m div 8;  y ← (m div 4) mod 2;  z ← (m div 2) mod 2;  w ← m mod 2', note: 'the pinned weights: x carries 8, y carries 4, z carries 2, w carries 1.' },
    { code: '  row ← position of the pair xy in the Gray order 00, 01, 11, 10', note: 'equivalently: find the row base — 0, 4, 12, 8 — that fits under m, subtract it, and match the remainder against 0, 1, 3, 2 for the column.' },
    { code: '  col ← position of the pair zw in the same Gray order', note: 'both axes share one Gray order; only the variable names differ.' },
    { code: '  write 1 at (row, col)', note: 'cells left unmarked take 0 — the placed map is the truth table of 2.3, folded.' },
  ], note: 'Integer division throughout. The wraparound neighbours come free: they are exactly the cells one flip away in the second line.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE workbench', text: "Minimization is the most-asked skill in the GATE Digital Logic section, and the four-variable map is its workbench. The recurring traps are exactly this lesson's content: the corner quad (usually disguised so that two corners sit in the octet and two do not), the product-of-sums sign law (the classic slip is complementing the constant-0 variables), and the pricing question — 'which form is cheaper?' — that rewards grouping both populations before answering. When a question asks for the minimum literal count, audit your reading before committing: look for a bigger rectangle that contains one of your groups, price the other population, and let the theorems of 2.2 have the last word — the option set usually contains the almost-minimal reading as bait." },

  { kind: 'para', text: "Where does the output of this craft go? Straight into hardware. The minimal SOP that leaves a map is a two-level AND-OR network waiting to happen, and seat 3.3 will re-wire it gate by gate — AND-OR becomes NAND-NAND with bubbles pushed through, OR-AND becomes NOR-NOR, by the universality proved in seat 2.4 — with no change to the logic and every literal saved here translating into pins not bought. The minimal POS takes the mirrored road. Beyond seat 3.3, chapter 4's combinational blocks — decoders, multiplexers, adders — are designed by exactly this loop: specify, minimize, implement. Minimization is the loop's middle step, and this chapter is the step's toolkit; the map is the toolkit's fastest instrument, right up to the honest edge where the tabulation method takes over." },

  { kind: 'formula', name: 'Group-reading law (four variables)', latex: "2^{k}\\ \\text{cells} \\;\\Rightarrow\\; 4 - k\\ \\text{literals}", note: 'Pair → 3, quad → 2, octet → 1, the whole map → 0; every legal group is a wraparound rectangle whose sides are powers of two.' },

  { kind: 'formula', name: 'Minimal POS from the zeros', latex: "H' = \\sum(\\text{0-groups}) \\;\\Rightarrow\\; H = \\prod(\\text{De Morgan of each group})", note: "On a 0-group, a constant-0 variable enters the sum uncomplemented and a constant-1 variable enters complemented; varying variables drop — the dual of the 1-group rule." },

  { kind: 'formula', name: 'The mirror merge (five variables)', latex: "\\text{same cells on both layers} \\;\\Rightarrow\\; \\text{merge and drop } A", note: "A group living on one layer only carries the layer literal — $A'$ on layer $A = 0$; the cross-layer pair $\\{3, 19\\}$ fails for $K_2$ because $m_{19}$ is a 0." },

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
      explain: "The corners sit in rows $xy = 00$ and $xy = 10$ — both carry $y = 0$ — and in columns $zw = 00$ and $zw = 10$ — both carry $w = 0$ — while $x$ and $z$ run through every combination, so the group fixes $y'$ and $w'$ and reads $y'w'$. Option 0 is false: the corners occupy two rows, not one. Option 1 fails because $x = 0$ only in $m_0$ and $m_2$; $m_8$ and $m_{10}$ have $x = 1$. Option 2 is the classic misconception — $m_0$ touches $m_2$ only across the column wraparound and $m_0$ touches $m_8$ only across the row wraparound; remove wraparound and the corners are isolated. Option 3 fails because $z = 0$ only in $m_0$ and $m_8$; $m_2$ and $m_{10}$ have $z = 1$.",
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
      explain: "The corner cells $m_0$, $m_2$, $m_8$, $m_{10}$ all have $y = 0$ and $w = 0$, and a 1-group complements its constant-0 variables: $y'w'$, two literals for four cells. Option 0 flips the wrong bit — $y'w$ is the term of the edge-middle quad $\\{1, 3, 9, 11\\}$, which in $F$ is a set of zeros, not ones. Option 1 keeps $y$ uncomplemented, which would place the group inside the middle rows, not at the corners. Option 3 is backwards: $x$ and $z$ are exactly the variables that vary across the corners and therefore drop. Option 4 names the eight-cell outer double column — the wrong size entirely: once the octet takes the middle rows, exactly four 1s remain, and a four-cell group keeps two literals, not one.",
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
      explain: "Grouping the 0s treats them as the ones of the complement; reading that map as a minimal SOP gives $H'$, and De Morgan converts each product into one sum — the minimal POS. That is exactly how $H = (x + y)(z + w')$ was read from the quads $\\{0,1,2,3\\}$ and $\\{1,5,9,13\\}$. Option 0 is broken twice: complementing each product of the 1s-SOP describes the complement function, not $H$, and term-by-term complementing is not how functions complement. Option 2 invents a restriction — quads and octets of 1s are preferred whenever the SOP side wins. Option 3 inverts the sign law: on a 0-group, a constant-0 variable enters the sum uncomplemented and a constant-1 variable complemented — the classic slip. Option 4 walks the wrong way: canonical expansion grows the expression, and minimization is precisely the walk back down.",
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
      explain: "Mirror-symmetric cells — the same $(x, y, z, w)$ cell on both layers — differ only in $A$ and are adjacent, so a group spanning both copies is one legal group with $A$ eliminated: $K_2$'s $z = 0, w = 0$ column exists on both layers and merges into the single octet term $z'w'$. Option 1 denies the mirror adjacency that defines the layered map. Option 2 double-counts: the merged group is one group, and reading it twice would duplicate a term. Option 3 drops the wrong variables — $z$ and $w$ are constant on that quad precisely so they can remain in the term; $A$ is the one that varies across the merge. Option 4 is nonsense twice over: a term carrying both $A$ and $A'$ is never minimal, and the merge is exactly the situation in which $A$ disappears.",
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
      explain: "The seven 0s form two quads — the top row $\\{0, 1, 2, 3\\}$ reading $(x + y)$ and the second column $\\{1, 5, 9, 13\\}$ reading $(z + w')$ — so $H = (x + y)(z + w')$ at $2 \\times 2 = 4$ literals, engine-verified on all 16 rows. Option 0 is impossible: a single sum term would have to cover all seven 0s as one group, and no legal group of seven cells exists. Option 1 misprices a pair — in four variables a pair keeps three literals, and in any case the zeros contain no pair that is not inside a quad. Option 2 invents a discount; literal counts do not subtract shared cells — the shared cell $m_1$ is simply covered twice, legally. Option 4 denies the entire point of two-population pricing: the dresses price independently, and here the zeros win 8 to 4.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'On the four-variable map — rows $xy$ in Gray order 00, 01, 11, 10; columns $zw$ in Gray order 00, 01, 11, 10; cell value $8x + 4y + 2z + w$ — locate $m_5$, $m_{10}$ and $m_{13}$ by row and column, then list the four neighbours of each.',
        solution: [
          'Take $m_5 = 0101$: $y = 1$ puts it in row $xy = 01$, and $z = 0$, $w = 1$ put it in column $zw = 01$ — second row, second column.',
          'So, its neighbours are the four cells one flip away: $m_1$ above (row 00, same column), $m_{13}$ below (row 11, same column), $m_4$ left (column 00), $m_7$ right (column 11) — no wraparound needed.',
          'Now, $m_{10} = 1010$: row $xy = 10$ (bottom), column $zw = 10$ (rightmost) — a corner cell.',
          'So, its neighbours wrap twice: $m_{14}$ above (row 11), $m_2$ below (row 00, wrapping past the bottom edge), $m_{11}$ left (column 11), $m_8$ right (column 00, wrapping past the right edge) — a corner collects two wraparound adjacencies.',
          'Check $m_{13} = 1101$: row $xy = 11$, column $zw = 01$ — neighbours $m_5$ above (row 01), $m_9$ below (row 10), $m_{12}$ left (column 00), $m_{15}$ right (column 11).',
          'Hence every cell, corner or not, has exactly four neighbours — one per variable flipped — and the corners simply gather theirs across the map\'s glued edges.',
        ],
        answer: '$m_5$: row 01, column 01, neighbours $\\{m_1, m_{13}, m_4, m_7\\}$; $m_{10}$: row 10, column 10, neighbours $\\{m_{14}, m_2, m_{11}, m_8\\}$; $m_{13}$: row 11, column 01, neighbours $\\{m_5, m_9, m_{12}, m_{15}\\}$.',
      },
      {
        q: 'State which four minterms make up the corner quad of the four-variable map, derive the quad\'s term from the constant variables, verify that $m_{10}$ lies in it, and price the alternative of reading the corners as two separate pairs.',
        solution: [
          'Take the four corner cells: $m_0$ (row 00, column 00), $m_2$ (row 00, column 10), $m_8$ (row 10, column 00), $m_{10}$ (row 10, column 10).',
          "So, read the constants: every corner has $y = 0$ (rows 00 and 10 both carry $y = 0$) and $w = 0$ (columns 00 and 10 both carry $w = 0$), while $x$ and $z$ take all four combinations — exactly the two variables a quad eliminates.",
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
        q: 'Place $H = \\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ on the four-variable map, find every quad of 1s, run the essentiality census, and read the minimal SOP of the ones; then say which population a designer should ship.',
        solution: [
          'Take the nine 1s and place them: rows $xy = 01$ and $xy = 11$ carry the pattern 1, 0, 1, 1 (cells $m_4$, $m_5$, $m_7$, $m_6$ and $m_{12}$, $m_{13}$, $m_{15}$, $m_{14}$), row $xy = 10$ carries 1, 0, 1, 1 ($m_8$, $m_9$, $m_{11}$, $m_{10}$), and the top row is all 0s.',
          "So, scan for quads: $yw' = \\{4, 6, 12, 14\\}$ (middle rows × outer columns, wrapping), $yz = \\{6, 7, 14, 15\\}$ (middle rows × right columns), $xw' = \\{8, 10, 12, 14\\}$ (bottom two rows × outer columns, also wrapping), $xz = \\{10, 11, 14, 15\\}$ (the bottom-right block) — and no octet exists, since no two adjacent rows or wraparound-adjacent columns are full of 1s.",
          'Now, the census: $m_4$ sits in exactly one quad, $yw\'$; $m_7$ sits only in $yz$; $m_8$ only in $xw\'$; $m_{11}$ only in $xz$ — four census 1s, so all four quads are essential and the cover is forced.',
          'Check the union: $\\{4, 6, 12, 14\\} \\cup \\{6, 7, 14, 15\\} \\cup \\{8, 10, 12, 14\\} \\cup \\{10, 11, 14, 15\\} = \\{4, 6, 7, 8, 10, 11, 12, 14, 15\\}$ — exactly the nine 1s, with $m_{14}$ shared by all four quads.',
          "Hence the minimal SOP of the ones is $yw' + yz + xw' + xz$ — four terms, eight literals, the engine's brute-force minimum.",
          'Now, price the other population: the seven 0s group as just two quads and ship $H = (x + y)(z + w\')$ at four literals — the zeros win 8 to 4, and the designer ships the POS.',
        ],
        answer: "$yw' + yz + xw' + xz$ — 8 literals, all four quads essential (census 1s $m_4$, $m_7$, $m_8$, $m_{11}$); the 0-population's POS $(x + y)(z + w')$ at 4 literals is the form to ship.",
        figures: [
          { caption: "H's ones on the four-variable map with the census 1s $m_4$, $m_7$, $m_8$, $m_{11}$ ringed, and the four essential quads $yw'$, $yz$, $xw'$, $xz$ drawn one mini-map each — together tiling all nine 1s at 8 literals.", svg: dld32HOnesSvg() },
        ],
      },
      {
        q: "For the same $H$, take the 0-quad $\\{1, 5, 9, 13\\}$: expand $m_1$, $m_5$, $m_9$ and $m_{13}$ into maxterms, combine them step by step into a single sum term, and confirm the result obeys the maxterm sign law.",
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
          { caption: "The 0-quad $\\{1, 5, 9, 13\\}$ on H's zero-map with the four maxterms $M_1$, $M_5$, $M_9$, $M_{13}$ collapsing in two pair-steps to the single sum $(z + w')$, with the sign law boxed beside the chain.", svg: dld32MaxtermSvg() },
        ],
      },
      {
        q: "A classmate reads $E = \\Sigma(0, 2, 3, 6, 7, 8, 10, 11, 14, 15)$ as the $z$-octet plus the two pairs $\\{m_0, m_2\\}$ and $\\{m_8, m_{10}\\}$. Diagnose the error, prove the correct group is essential, and give E's minimal SOP.",
        solution: [
          "Take the classmate's leftovers: after the $z$-octet $\\{2, 3, 6, 7, 10, 11, 14, 15\\}$, the ones $m_0$ and $m_8$ remain, and they were paired as $\\{m_0, m_2\\} = x'y'w'$ and $\\{m_8, m_{10}\\} = xy'w'$ — six literals for four cells.",
          'So, diagnose: the four cells $\\{0, 2, 8, 10\\}$ are the map\'s four corners, and the corners form one legal quad — the two pairs tile it exactly.',
          "Now, prove the quad cannot grow: the outer-column octet (all the $w = 0$ cells) is blocked by the 0s at $m_4$ and $m_{12}$, and the outer-row octet is blocked by the 0s at $m_1$ and $m_9$ — so $y'w'$ is a prime implicant.",
          'Now, the census: $m_0$\'s pairs $\\{0, 2\\}$ and $\\{0, 8\\}$ are both swallowed by the quad, so $m_0$ lies in exactly one prime implicant; the identical walk at $m_8$ gives the same verdict — the corner quad is essential, not merely available.',
          'Check the price: the pairwise reading costs $3 + 3 = 6$ literals where the quad costs 2 — a saving of 4 literals for one stroke of the pen.',
          "Hence $E = z + y'w'$ at $1 + 2 = 3$ literals, engine-verified on all 16 rows — the octet plus the essential corners.",
        ],
        answer: "Error: two pairs instead of the corner quad. The quad $y'w'$ is prime (growth blocked by the 0s at $m_1$, $m_4$, $m_9$, $m_{12}$) and essential ($m_0$ and $m_8$ each lie in exactly one prime implicant); $E = z + y'w'$, 3 literals.",
        figures: [
          { caption: "E on the four-variable map: the $z$ octet spans the two right columns, the essential corner quad $y'w'$ sits at the four corners, and the dashed flags mark $m_0$ and $m_8$ — the two 1s whose only prime implicant is the corner quad, which is what forces it into every cover.", svg: dld32EMapSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'The five-variable witness $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ is drawn as two 16-cell layers. Split the ones by layer, show which group merges across the mirror and which must carry the layer literal, and assemble the engine-verified reading.',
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
        q: 'A six-variable function must be minimized. Explain the four-layer map arrangement, count the neighbours of a single cell, and argue honestly why most engineers abandon the map at this scale — naming the method that takes over.',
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
