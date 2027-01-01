import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part B: the convolution pair grid, the FFT race (n log n vs n²),    */
/* the butterfly diagram, the even/odd split, interpolation, the       */
/* 5×5 quiz (key [0,2,4,3,0]) and the formula cards (4 body figures).  */
/* Pinned: conv([1,2,3],[4,5,6]) = [4,13,28,27,18]; 9 naive mults;     */
/* 8-point FFT = 24 butterflies; n=1024: 10,240 vs 1,048,576 (102.4x); */
/* p(x) = x^2+x+1 through (0,1),(1,3),(2,7), p(3) = 13, p(-1) = 1.     */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04b = 'start' | 'middle' | 'end'
const r04b = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04b(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04b = 'start', weight = 400): string {
  return `<text x="${r04b(x)}" y="${r04b(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04b(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function head04b(x: number, y: number, dir: 'left' | 'right', color: string): string {
  const s = dir === 'right' ? 1 : -1
  return `<polygon points="${r04b(x)},${r04b(y)} ${r04b(x - 8 * s)},${r04b(y - 4)} ${r04b(x - 8 * s)},${r04b(y + 4)}" fill="${color}"/>`
}

/* ---------- Body figure 5 — the convolution pair grid ---------- */
function fig04bGrid(): string {
  const W = 560
  const H = 346
  const tints = ['#dbeafe', '#dcfce7', '#fef9c3', '#fee2e2', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The pair grid: 9 shakes fold into 5 piles', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'rows are the jars of [1, 2, 3], columns the jars of [4, 5, 6]; each cell is one handshake', '#64748b', 10.5, 'middle')
  const colX = [190, 250, 310]
  const rowY = [96, 148, 200]
  const bVals = ['4', '5', '6']
  const aVals = ['1', '2', '3']
  for (let c = 0; c < 3; c++) out += t04b(colX[c] + 28, 88, bVals[c], '#1e293b', 12, 'middle', 700)
  for (let rw = 0; rw < 3; rw++) out += t04b(172, rowY[rw] + 29, aVals[rw], '#1e293b', 12, 'end', 700)
  out += t04b(150, 88, '·', '#64748b', 12, 'end', 700)
  const cells = [
    [4, 5, 8],
    [6, 10, 12],
    [12, 15, 18],
  ]
  for (let rw = 0; rw < 3; rw++)
    for (let c = 0; c < 3; c++) {
      out += `<rect x="${colX[c] - 28}" y="${rowY[rw]}" width="56" height="44" rx="4" fill="${tints[rw + c]}" stroke="#94a3b8" stroke-width="1"/>`
      out += t04b(colX[c], rowY[rw] + 28, String(cells[rw][c]), '#1e293b', 13, 'middle', 700)
    }
  const piles = [
    { k: 0, v: 'c0 = 4', pairs: 'pairs: 1·4' },
    { k: 1, v: 'c1 = 13', pairs: 'pairs: 1·5 + 2·4' },
    { k: 2, v: 'c2 = 28', pairs: 'pairs: 1·6 + 2·5 + 3·4' },
    { k: 3, v: 'c3 = 27', pairs: 'pairs: 2·6 + 3·5' },
    { k: 4, v: 'c4 = 18', pairs: 'pairs: 3·6' },
  ]
  for (const p of piles) {
    const y = 96 + p.k * 44
    out += `<rect x="386" y="${y - 12}" width="14" height="14" rx="2" fill="${tints[p.k]}" stroke="#94a3b8" stroke-width="1"/>`
    out += t04b(408, y, p.v, '#1e293b', 12, 'start', 700)
    out += t04b(408, y + 15, p.pairs, '#64748b', 9.8)
  }
  out += t04b(W / 2, 322, 'cells on the same anti-diagonal share a pile: the jar numbers add to k', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 338, 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18]', '#1e293b', 12, 'middle', 700)
  return wrap04b(
    W,
    H,
    'A three by three grid of handshake products between the jars 1, 2, 3 and the jars 4, 5, 6. The nine cells hold 4, 5, 8, 6, 10, 12, 12, 15 and 18, tinted in five colours. Five chips on the right read c0 = 4, c1 = 13, c2 = 28, c3 = 27 and c4 = 18, and the bottom line reads conv of [1,2,3] and [4,5,6] equals [4,13,28,27,18].',
    out,
  )
}

/* ---------- Body figure 6 — the even/odd split and the halving carousel ---------- */
function fig04bSplit(): string {
  const W = 560
  const H = 368
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The FFT split: even jars and odd jars', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'pull every second jar off the shelf; each half is tasted on a carousel half the size', '#64748b', 10.5, 'middle')
  const jx = [60, 120, 180, 240]
  const jv = ['1', '2', '3', '4']
  const tags = ['a₀', 'a₁', 'a₂', 'a₃']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="${jx[i]}" y="60" width="40" height="40" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04b(jx[i] + 20, 85, jv[i], '#1e293b', 14, 'middle', 700)
    out += t04b(jx[i] + 20, 116, tags[i], '#334155', 11, 'middle')
  }
  out += `<line x1="80" y1="120" x2="96" y2="156" stroke="#2563eb" stroke-width="1.6"/>` + head04b(96, 156, 'right', '#2563eb')
  out += `<line x1="200" y1="120" x2="196" y2="156" stroke="#2563eb" stroke-width="1.6"/>` + head04b(196, 156, 'right', '#2563eb')
  out += `<line x1="140" y1="120" x2="360" y2="156" stroke="#059669" stroke-width="1.6"/>` + head04b(360, 156, 'right', '#059669')
  out += `<line x1="260" y1="120" x2="460" y2="156" stroke="#059669" stroke-width="1.6"/>` + head04b(460, 156, 'right', '#059669')
  out += `<rect x="46" y="158" width="200" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
  out += t04b(146, 180, 'even jars: [1, 3]', '#1e293b', 12, 'middle', 700)
  out += t04b(146, 198, 'jars 0 and 2 · A_even(x) = 1 + 3x', '#64748b', 10.5, 'middle')
  out += `<rect x="314" y="158" width="200" height="52" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
  out += t04b(414, 180, 'odd jars: [2, 4]', '#1e293b', 12, 'middle', 700)
  out += t04b(414, 198, 'jars 1 and 3 · A_odd(x) = 2 + 4x', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 240, 'A(x) = A_even(x²) + x · A_odd(x²)', '#1e293b', 12.5, 'middle', 700)
  // the halving carousel
  out += `<circle cx="120" cy="306" r="40" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>`
  const seat4 = [
    [160, 306],
    [120, 346],
    [80, 306],
    [120, 266],
  ]
  for (const s of seat4) out += `<circle cx="${s[0]}" cy="${s[1]}" r="4" fill="#2563eb"/>`
  out += `<line x1="166" y1="306" x2="262" y2="306" stroke="#94a3b8" stroke-width="1.6"/>` + head04b(268, 306, 'right', '#94a3b8')
  out += `<circle cx="300" cy="306" r="28" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>`
  out += `<circle cx="328" cy="306" r="4" fill="#059669"/><circle cx="272" cy="306" r="4" fill="#059669"/>`
  out += t04b(120, 362, 'n = 4 seats', '#64748b', 10.5, 'middle')
  out += t04b(300, 362, 'n = 2 seats', '#64748b', 10.5, 'middle')
  out += t04b(368, 294, 'squaring the 4 seats', '#334155', 11, 'start', 600)
  out += t04b(368, 310, 'gives the 2 seats,', '#334155', 11, 'start', 600)
  out += t04b(368, 326, 'each visited twice', '#334155', 11, 'start', 600)
  return wrap04b(
    W,
    H,
    'The divide and conquer split. Four jars labelled 1, 2, 3, 4 split by blue and green arrows into a blue box holding the even jars [1, 3] and a green box holding the odd jars [2, 4], with the identity A of x equals A even of x squared plus x times A odd of x squared. Below, a four-seat carousel squashes into a two-seat carousel.',
    out,
  )
}

/* ---------- Body figure 7 — the n log n vs n² race ---------- */
function fig04bRace(): string {
  const W = 560
  const H = 336
  const x0 = 70
  const y0 = 270
  const xEnd = 520
  const unit = 190 / 1048576
  const px = (n: number): number => x0 + n * ((xEnd - x0) / 1024)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The race: n² handshakes vs n log n butterflies', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'total work as the shelf grows; the fast curve hugs the floor', '#64748b', 10.5, 'middle')
  out += `<line x1="${x0}" y1="${y0}" x2="${xEnd}" y2="${y0}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="66" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const n of [0, 256, 512, 768, 1024]) out += t04b(px(n), 286, String(n), '#64748b', 10.5, 'middle')
  out += t04b(62, 274, '0', '#64748b', 10.5, 'end')
  out += t04b(62, 84, '1,048,576', '#64748b', 10.5, 'end')
  let naive = ''
  let fast = ''
  for (let n = 0; n <= 1024; n += 16) {
    naive += `${n === 0 ? 'M' : 'L'}${r04b(px(n))},${r04b(y0 - n * n * unit)}`
    const f = n === 0 ? 0 : n * Math.log2(n) * unit
    fast += `${n === 0 ? 'M' : 'L'}${r04b(px(n))},${r04b(y0 - f)}`
  }
  out += `<path d="${naive}" fill="none" stroke="#dc2626" stroke-width="2.2"/>`
  out += `<path d="${fast}" fill="none" stroke="#059669" stroke-width="2.2"/>`
  out += `<circle cx="${px(1024)}" cy="${r04b(y0 - 1048576 * unit)}" r="5" fill="#dc2626"/>`
  out += `<circle cx="${px(1024)}" cy="${r04b(y0 - 10240 * unit)}" r="5" fill="#059669"/>`
  out += `<circle cx="${px(256)}" cy="${r04b(y0 - 65536 * unit)}" r="3.5" fill="#dc2626"/>`
  out += `<circle cx="${px(256)}" cy="${r04b(y0 - 2048 * unit)}" r="3.5" fill="#059669"/>`
  out += t04b(512, 76, 'n² = 1,048,576', '#dc2626', 11, 'end', 700)
  out += t04b(512, 256, 'n log n = 10,240', '#059669', 11, 'end', 700)
  out += `<line x1="534" y1="${r04b(y0 - 1048576 * unit)}" x2="534" y2="${r04b(y0 - 10240 * unit)}" stroke="#7c3aed" stroke-width="1.6"/>`
  out += head04b(534, y0 - 1048576 * unit, 'left', '#7c3aed') + head04b(534, y0 - 10240 * unit, 'right', '#7c3aed')
  out += t04b(466, 176, '102.4× apart', '#7c3aed', 11.5, 'end', 700)
  out += `<rect x="86" y="92" width="12" height="12" fill="#dc2626"/>` + t04b(104, 103, 'naive route: n² multiplications', '#334155', 11)
  out += `<rect x="86" y="112" width="12" height="12" fill="#059669"/>` + t04b(104, 123, 'FFT route: n log n butterflies', '#334155', 11)
  out += t04b(W / 2, 312, 'at n = 1024: 10,240 butterflies vs 1,048,576 multiplications = 102.4x faster', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 328, 'at n = 256 the gap is already 32× — and it keeps widening', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'A race chart of total work against n from zero to 1024. A red curve for naive n squared multiplication climbs steeply to 1,048,576, while a green curve for the FFT stays almost flat on the floor at 10,240. A purple bracket at n equals 1024 marks the gap as 102.4 times.',
    out,
  )
}

/* ---------- Body figure 8 — the 8-point FFT butterfly diagram ---------- */
function fig04bButterfly(): string {
  const W = 600
  const H = 396
  const sX = [110, 240, 370, 500]
  const y = (i: number): number => 64 + i * 38
  const inLbl = ['a₀', 'a₄', 'a₂', 'a₆', 'a₁', 'a₅', 'a₃', 'a₇']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The butterfly diagram of the 8-point FFT', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'three stages of stitches; every stage rewrites all 8 wires', '#64748b', 10.5, 'middle')
  for (let i = 0; i < 8; i++) {
    out += t04b(96, y(i) + 4, inLbl[i], '#334155', 11.5, 'end', 600)
    out += t04b(508, y(i) + 4, `X${'₀₁₂₃₄₅₆₇'[i]}`, '#334155', 11.5, 'start', 600)
  }
  const stages = [
    { s: 0, pairs: [[0, 1], [2, 3], [4, 5], [6, 7]] },
    { s: 1, pairs: [[0, 2], [1, 3], [4, 6], [5, 7]] },
    { s: 2, pairs: [[0, 4], [1, 5], [2, 6], [3, 7]] },
  ]
  for (const st of stages) {
    for (const p of st.pairs) {
      const xa = sX[st.s]
      const xb = sX[st.s + 1]
      out += `<line x1="${xa}" y1="${y(p[0])}" x2="${xb}" y2="${y(p[1])}" stroke="#94a3b8" stroke-width="1.4"/>`
      out += `<line x1="${xa}" y1="${y(p[1])}" x2="${xb}" y2="${y(p[0])}" stroke="#94a3b8" stroke-width="1.4"/>`
      out += `<circle cx="${xb}" cy="${y(p[0])}" r="3" fill="#2563eb"/>`
      out += `<circle cx="${xb}" cy="${y(p[1])}" r="3" fill="#2563eb"/>`
    }
  }
  out += t04b(175, 34, 'stage 1', '#1e293b', 11, 'middle', 700)
  out += t04b(175, 48, '8 butterflies', '#64748b', 10)
  out += t04b(305, 34, 'stage 2', '#1e293b', 11, 'middle', 700)
  out += t04b(305, 48, '8 butterflies', '#64748b', 10)
  out += t04b(435, 34, 'stage 3', '#1e293b', 11, 'middle', 700)
  out += t04b(435, 48, '8 butterflies', '#64748b', 10)
  out += t04b(W / 2, 366, 'each butterfly rewrites two wires; our engine counts one butterfly per rewritten wire', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 382, 'so the 8-point FFT costs 8 × 3 = 24 butterflies — against 64 naive multiplications', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'The butterfly diagram of an eight point FFT. Eight wires enter on the left labelled a zero, a four, a two, a six, a one, a five, a three and a seven, cross through three stages of butterfly stitches, and leave on the right labelled X zero to X seven. Each stage is annotated with eight butterflies, for a total of twenty four.',
    out,
  )
}

/* ---------- Body figure 9 — the interpolation parabola ---------- */
function fig04bParabola(): string {
  const W = 560
  const H = 332
  const px = (x: number): number => 70 + (x + 1.6) * 92
  const py = (v: number): number => 280 - v * 14
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'Coming home: the parabola through three tastings', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'the quadratic through (0, 1), (1, 3) and (2, 7) is p(x) = x² + x + 1', '#64748b', 10.5, 'middle')
  out += `<line x1="70" y1="280" x2="530" y2="280" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="70" y1="64" x2="70" y2="280" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const xv of [-1, 0, 1, 2, 3]) out += t04b(px(xv), 296, String(xv), '#64748b', 10.5, 'middle')
  let d = ''
  for (let xv = -1.5; xv <= 3.001; xv += 0.125) {
    const v = xv * xv + xv + 1
    d += `${xv <= -1.5 ? 'M' : 'L'}${r04b(px(xv))},${r04b(py(v))}`
  }
  out += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<line x1="${px(3)}" y1="280" x2="${px(3)}" y2="${r04b(py(13))}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>`
  const pts = [
    { x: 0, v: 1, lbl: '(0, 1)', c: '#2563eb', dx: -8, dy: -10, a: 'end' as Anchor04b },
    { x: 1, v: 3, lbl: '(1, 3)', c: '#2563eb', dx: 8, dy: -8, a: 'start' as Anchor04b },
    { x: 2, v: 7, lbl: '(2, 7)', c: '#2563eb', dx: 8, dy: -8, a: 'start' as Anchor04b },
  ]
  for (const p of pts) {
    out += `<circle cx="${r04b(px(p.x))}" cy="${r04b(py(p.v))}" r="5" fill="${p.c}"/>`
    out += t04b(px(p.x) + p.dx, py(p.v) + p.dy, p.lbl, '#334155', 11, p.a, 600)
  }
  out += `<circle cx="${r04b(px(3))}" cy="${r04b(py(13))}" r="5.5" fill="#059669"/>`
  out += t04b(px(3) - 10, py(13) - 4, 'p(3) = 13', '#047857', 11.5, 'end', 700)
  out += `<circle cx="${r04b(px(-1))}" cy="${r04b(py(1))}" r="5.5" fill="#7c3aed"/>`
  out += t04b(px(-1) - 8, py(1) - 8, 'p(-1) = 1', '#7c3aed', 11.5, 'end', 700)
  out += t04b(W / 2, 316, 'p(3) = 13 lands exactly on the curve — a bonus check the engine loves', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'A parabola for p of x equals x squared plus x plus one drawn on axes from minus one to three. Blue dots mark the points (0,1), (1,3) and (2,7), a green dot marks p of 3 equals 13 on a dashed guide line, and a purple dot marks p of minus 1 equals 1.',
    out,
  )
}

/* ================================================================== */
/* Part B blocks                                                        */
/* ================================================================== */
export const blocks04b: Block[] = [
  { kind: 'heading', text: 'Multiplying Jars the Slow Way' },
  {
    kind: 'para',
    text: 'Back to the playground. To multiply two shelves of jars, every jar of one shelf must shake every jar of the other. Take the small shelves $[1, 2, 3]$ and $[4, 5, 6]$. Three jars meet three jars. That is $3 \\times 3 = 9$ handshakes — 9 naive multiplications — and each handshake makes one product. The products then sort themselves into piles by one gentle rule: jar $i$ from the left and jar $j$ from the right drop their product into pile $i + j$.',
  },
  {
    kind: 'figure',
    caption:
      'The 3×3 pair grid folds into 5 piles: conv([1,2,3],[4,5,6]) = [4,13,28,27,18]. Each of the 9 cells is one handshake — 9 naive mults — and cells on the same anti-diagonal share a pile, because their jar numbers add to the same k.',
    svg: fig04bGrid(),
  },
  {
    kind: 'equation',
    latex: 'c_k = \\sum_{i+j=k} a_i b_j',
    note: 'The pile rule in symbols: pile $k$ collects every product whose jar numbers add to $k$. The pile list $[c_0, c_1, \\ldots]$ is the product\u2019s coefficient list.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convolution',
    text: 'The **convolution** of two lists $a$ and $b$ is said to be the list $c$ whose entry $c_k$ is the sum of all products $a_i b_j$ with $i + j = k$. In five-year-old words: shake every pair of jars exactly once. Each shake drops its product into the pile numbered by the two jar numbers added together. The piles, read in order, are the convolution — and multiplying polynomials is exactly this pile game.',
  },
  {
    kind: 'example',
    title: 'Fold the grid by hand: conv([1, 2, 3], [4, 5, 6])',
    steps: [
      'Sol. Shake all jar pairs and drop each product into pile $i + j$: the nine products are $4, 5, 6, 8, 10, 12, 12, 15, 18$.',
      'Now, read the first two piles: pile 0 holds only $1 \\cdot 4 = 4$, and pile 1 holds $1 \\cdot 5 + 2 \\cdot 4 = 5 + 8 = 13$.',
      'So, read the middle: pile 2 holds $1 \\cdot 6 + 2 \\cdot 5 + 3 \\cdot 4 = 6 + 10 + 12 = 28$.',
      'So, read the last piles: pile 3 holds $2 \\cdot 6 + 3 \\cdot 5 = 12 + 15 = 27$, and pile 4 holds $3 \\cdot 6 = 18$.',
      'Hence conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — nine shakes sorted into five piles.',
    ],
    answer: 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — 9 naive multiplications folded into 5 piles',
  },
  {
    kind: 'table',
    caption: 'The five piles of the witness product: every handshake lands in the pile numbered by the sum of its jar numbers.',
    head: ['pile k', 'jar pairs that land there', 'pile sum c_k'],
    rows: [
      ['0', '$1 \\cdot 4$', '4'],
      ['1', '$1 \\cdot 5 + 2 \\cdot 4$', '13'],
      ['2', '$1 \\cdot 6 + 2 \\cdot 5 + 3 \\cdot 4$', '28'],
      ['3', '$2 \\cdot 6 + 3 \\cdot 5$', '27'],
      ['4', '$3 \\cdot 6$', '18'],
    ],
  },
  {
    kind: 'para',
    text: 'Now count the price. Two shelves of length $n$ shake $n \\times n$ times. That is $n^2$ naive multiplications — for our tiny shelves, just 9. For a shelf of a thousand and twenty-four jars, it is 1,048,576 multiplications. Every one is honest work, but most of it is re-meeting the same friends over and over. The fast route will finish the same job with about ten thousand operations. How? By multiplying in tasting-land, where one tasting meets exactly one tasting.',
  },
  { kind: 'heading', text: 'The Fast Route: Sample, Multiply, Come Home' },
  {
    kind: 'para',
    text: 'Here is the whole fast route in three sentences. Sample both recipes at the carousel seats — that gives two tasting sheets. Multiply the sheets, tasting by tasting — that gives the tasting sheet of the product. Walk home — rebuild the jars of the product from its tastings. Multiplying sheets is already easy. But the two ends of the trip must also be fast, and naive sampling is not: tasting at $n$ seats costs $n$ readings, and each reading reads all $n$ jars. That is $n^2$ again. The rescue comes from the carousel\u2019s symmetry — and from a split that halves everything.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The convolution theorem',
    text: 'Let $a$ and $b$ be coefficient lists, and let $*$ mark their convolution. The convolution theorem says $\\mathrm{DFT}(a * b) = \\mathrm{DFT}(a) \\cdot \\mathrm{DFT}(b)$, with the product on the right taken entry by entry. In five-year-old words: to multiply two recipes, do not shake every jar pair. Taste both recipes at the same seats, multiply the tastings one by one, and walk home. The tasting sheet of the product is the point-by-point product of the tasting sheets — multiply the samples, then come home.',
  },
  {
    kind: 'para',
    text: 'The split is almost silly. Stand before the shelf $[1, 2, 3, 4]$. Pull off every second jar, starting at jar zero: the even jars $[1, 3]$. The jars left behind are the odd jars $[2, 4]$. Two half-shelves. Now write the recipe in terms of them: $A(x) = A_{even}(x^2) + x \\cdot A_{odd}(x^2)$. Jars zero and two live inside $A_{even}$; jars one and three live inside $A_{odd}$, carrying one extra copy of $x$. Why bother? Because of the fold from the first half of the lesson: squaring the $n$ carousel seats gives the $n/2$ seats. So each half-shelf is tasted on a carousel half the size — a DFT half as big.',
  },
  {
    kind: 'figure',
    caption:
      'The divide-and-conquer split that makes the FFT a recurrence: the shelf [1, 2, 3, 4] breaks into even jars [1, 3] and odd jars [2, 4], glued back by A(x) = A_even(x²) + x · A_odd(x²). Squaring the 4 carousel seats collapses them onto the 2 half-size seats, so every half is a smaller DFT.',
    svg: fig04bSplit(),
  },
  {
    kind: 'algorithm',
    title: 'Recursive FFT — our engine\u2019s shape',
    lines: [
      { code: 'FFT(a):', note: 'a holds n coefficients, with n a power of two — a full shelf' },
      { code: '    if n = 1: return a', note: 'a single jar is already its own tasting' },
      { code: '    e ← FFT(even-position jars of a)', note: 'the even half-shelf, tasted on the half carousel' },
      { code: '    o ← FFT(odd-position jars of a)', note: 'the odd half-shelf, same trick one level down' },
      { code: '    for k = 0 .. n/2 − 1:', note: 'stitch the two halves back together' },
      { code: '        w ← ωₙᵏ', note: 'the seat for this stitch — the carousel step, applied k times' },
      { code: '        X[k] ← e[k] + w · o[k]', note: 'the add half of the butterfly' },
      { code: '        X[k + n/2] ← e[k] − w · o[k]', note: 'the subtract half of the butterfly' },
      { code: '    return X', note: 'the tasting sheet of the whole shelf' },
    ],
    note: 'Every level rewrites all n wires, and the shelf halves at every dive, so the run costs n butterflies per level across log₂ n levels.',
  },
  {
    kind: 'derivation',
    title: 'Why the FFT costs n log n',
    statement:
      'Let $T(n)$ count the butterflies of the FFT on a shelf of $n$ jars, counting one butterfly for every output wire the engine rewrites. Each stitch level rewrites all $n$ wires, and the shelf halves at every dive.',
    steps: [
      {
        label: 'Count one level',
        explanation: 'Stitching the halves rewrites every wire exactly once: the add half and the subtract half together touch all $n$ wires, so one level costs $n$ butterflies.',
      },
      {
        label: 'Now, count the levels',
        explanation: 'The shelf halves at every dive — $n$, then $n/2$, then $n/4$, down to a single jar — so for $n$ a power of two there are exactly $\\log_2 n$ levels.',
      },
      {
        label: 'So, multiply',
        formula: 'T(n) = n \\cdot \\log_2 n',
        explanation: 'One level costs $n$ butterflies and there are $\\log_2 n$ levels, so the whole run is $n \\log n$ butterflies — the race the slow route cannot win.',
      },
      {
        label: 'Hence, plug in the witness sizes',
        explanation: 'At $n = 8$ the count is $8 \\times 3 = 24$ butterflies. At $n = 1024$ it is $1024 \\times 10 = 10{,}240$ butterflies, against $1024^2 = 1{,}048{,}576$ naive multiplications.',
      },
    ],
    result: 'T(n) = n log₂ n butterflies: 24 for the 8-point FFT, 10,240 at n = 1024.',
  },
  {
    kind: 'figure',
    caption:
      'The race between the two routes. The red n² curve climbs to 1,048,576 naive multiplications at n = 1024; the green n log n curve hugs the floor at 10,240 butterflies. The purple bracket marks the gap: 102.4×.',
    svg: fig04bRace(),
  },
  {
    kind: 'figure',
    caption:
      'The butterfly diagram of the 8-point FFT: three stages of stitches, each rewriting all 8 wires, for 24 butterflies in total — our engine counts one butterfly per rewritten wire. The naive route for the same shelf would need 64 multiplications.',
    svg: fig04bButterfly(),
  },
  {
    kind: 'para',
    text: 'Say the census out loud. The 8-point FFT = 24 butterflies, because 8 wires pass through 3 stages. The naive route for the same job costs 64 multiplications. Already the fast route wins. Now scale up. At $n = 1024$ the census reads 10,240 vs 1,048,576. Divide the two: $1{,}048{,}576 \\div 10{,}240 = 102.4$. The fast route is **102.4× faster** — and the gap keeps widening, because $n^2$ runs away while $n \\log n$ strolls. That is the entire hype of the FFT, and it is honest.',
  },
  {
    kind: 'table',
    caption: 'The butterfly census at three shelf sizes: naive handshakes against FFT butterflies, and the widening gap.',
    head: ['shelf size n', 'naive n² multiplications', 'FFT n log n butterflies', 'speedup'],
    rows: [
      ['8', '64', '24', '2.7×'],
      ['256', '65,536', '2,048', '32×'],
      ['1024', '1,048,576', '10,240', '102.4x'],
    ],
  },
  { kind: 'heading', text: 'Coming Home: Interpolation' },
  {
    kind: 'para',
    text: 'One move is still missing. After multiplying in tasting-land, we hold a tasting sheet — not a shelf. Walking home from tastings to jars is called **interpolation**. Say it once: interpolation. It answers a question you already know from treasure maps. Stick three flags in the ground. How many smooth paths pass through all three? With paths made from quadratics, exactly one. Enough flags pin one polynomial — and that is the walk home.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Interpolation',
    text: 'Given $n + 1$ points $(x_0, y_0), (x_1, y_1), \\ldots, (x_n, y_n)$ with distinct spots $x_k$, a polynomial $p$ is said to interpolate them if $p(x_k) = y_k$ for every $k$; among polynomials of degree at most $n$, that interpolant is unique. In five-year-old words: each tasting is a flag on a treasure map. Exactly one gentle path — one polynomial — passes through every flag, provided you brought one more flag than the degree.',
  },
  {
    kind: 'para',
    text: 'Watch it happen with the engine\u2019s own flags. Take the three points $(0, 1)$, $(1, 3)$ and $(2, 7)$. Three flags means a quadratic — degree at most 2. The quadratic through them is $p(x) = x^2 + x + 1$. Check the flags: $p(0) = 1$, $p(1) = 3$, $p(2) = 7$. And the engine loves a bonus check: $p(3) = 9 + 3 + 1 = 13$, and $p(-1) = 1 - 1 + 1 = 1$. The path not only passes through the flags — it predicts fresh tastings too.',
  },
  {
    kind: 'example',
    title: 'Walk home: the parabola through (0, 1), (1, 3), (2, 7)',
    steps: [
      'Sol. Name the unknown path $p(x) = ax^2 + bx + c$ and read the first flag: $p(0) = 1$ gives $c = 1$.',
      'Now, read the second flag: $p(1) = 3$ gives $a + b + 1 = 3$, so $a + b = 2$.',
      'So, read the third flag: $p(2) = 7$ gives $4a + 2b + 1 = 7$, so $2a + b = 3$.',
      'So, subtract the flag equations: $(2a + b) - (a + b) = 3 - 2$ gives $a = 1$, and then $b = 1$.',
      'Hence $p(x) = x^2 + x + 1$, and both bonus checks agree: $p(3) = 13$ and $p(-1) = 1$.',
    ],
    answer: 'p(x) = x² + x + 1 through (0, 1), (1, 3) and (2, 7) — with p(3) = 13 and p(-1) = 1',
  },
  {
    kind: 'figure',
    caption:
      'The interpolation parabola: the quadratic p(x) = x² + x + 1 passes through the flags (0, 1), (1, 3) and (2, 7), then predicts p(3) = 13 on its green dot and p(-1) = 1 on its purple dot. Three tastings were enough to pin the whole curve.',
    svg: fig04bParabola(),
  },
  {
    kind: 'para',
    text: 'There is a second way home, and it never solves a system of equations. **Lagrange interpolation** gives each flag its own little hat — a polynomial that equals 1 at its own flag and 0 at every other flag. Weigh each hat by its flag\u2019s y-value and add them up. The hats are built from products like $(x - x_0)(x - x_1)$ over plain constants, and they rebuild $p$ in one line. The exercises walk the full Lagrange road on our three flags. One fact to carry: $n + 1$ flags pin exactly one polynomial of degree at most $n$. No wiggle room — and that uniqueness is what makes the walk home safe.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A shortcut with two birthdays',
    text: 'The FFT has a double history. Carl Friedrich Gauss described the essential trick in 1805 — in Latin, in a note published only in 1866, after his death — and the world forgot. In 1965 James Cooley and John Tukey published the algorithm that made it famous, and computers have raced on it ever since. So when someone says Cooley–Tukey algorithm, nod politely — and remember Gauss had the carousel first. Every number in this lesson is our engine\u2019s; the history is theirs.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'The DFT4 of [1, 2, 3, 4] uses the convention e^{-2πijk/4}. What is the first reading, X0?',
        options: [
          'X0 = 10, the plain sum of the coefficients',
          'X0 = 2.5, the average of the coefficients',
          'X0 = 4, the number of jars on the shelf',
          'X0 = 0, because the carousel seats cancel',
          'X0 = 30, the sum of the squares of the coefficients',
        ],
        answer: 0,
        explain:
          'Seat zero sits at x = 1, where every power of x equals 1, so X0 = 1 + 2 + 3 + 4 = 10 — the first reading is always the plain sum. The average 2.5 needs a division by n that the DFT never performs, 4 mistakes the jar count for their sum, 0 would need the readings to cancel, and 30 sums squares instead of jars.',
      },
      {
        q: 'What is the middle pile of conv([1, 2, 3], [4, 5, 6])?',
        options: [
          '13, because pile 1 holds 1·5 + 2·4',
          '18, because the last jar meets the last jar',
          '28, because pile 2 holds 1·6 + 2·5 + 3·4',
          '27, because pile 3 holds 2·6 + 3·5',
          '4, because the first jar meets the first jar',
        ],
        answer: 2,
        explain:
          'The middle pile is pile 2, which collects every handshake whose jar numbers add to 2: 1·6 + 2·5 + 3·4 = 6 + 10 + 12 = 28. The values 13, 27, 18 and 4 are the other piles of the very same convolution — each is a real pile with the right rule, just not the middle one.',
      },
      {
        q: 'At n = 1024, how does the FFT route compare with naive multiplication?',
        options: [
          'About the same — both are honest work',
          '8× faster, matching the 8-point witness',
          '10× faster, matching the 10 levels',
          '1,048,576× faster, matching the naive count',
          '102.4× faster: 1,048,576 naive multiplications against 10,240 butterflies',
        ],
        answer: 4,
        explain:
          'The naive route costs n² = 1,048,576 multiplications, while the FFT costs n log n = 1024 × 10 = 10,240 butterflies, and 1,048,576 ÷ 10,240 = 102.4. The option saying 10× confuses the level count with the ratio, and 1,048,576 is the naive cost itself, not a speedup at all.',
      },
      {
        q: 'The quadratic through (0, 1), (1, 3) and (2, 7) is p(x) = x² + x + 1. What is p(3)?',
        options: [
          '7, because p(2) = 7',
          '9, from the square term alone',
          '12, from 3 · 4',
          '13, because p(3) = 9 + 3 + 1',
          '1, because p(-1) = 1',
        ],
        answer: 3,
        explain:
          'Substitute x = 3 into the interpolant: p(3) = 3² + 3 + 1 = 9 + 3 + 1 = 13 — the engine\u2019s own bonus check on the walk home. The value 7 belongs to p(2), 1 belongs to p(-1) and also to p(0), 9 counts only the square term, and 12 has no honest route at all.',
      },
      {
        q: 'Multiply in tasting-land: (x + 1)(x + 2) equals which polynomial?',
        options: [
          'x² + 3x + 2, because the tastings 2, 6, 12 fit it',
          'x² + 2x + 3, because the jars were read backwards',
          '2x² + 3x + 2, because the leading jars doubled',
          'x² + 3x + 6, because 2 · 3 replaces the constant',
          'x² + 6x + 2, because the middle jars doubled',
        ],
        answer: 0,
        explain:
          'Tasting both factors at the spots 0, 1, 2 gives the sheets [1, 2, 3] and [2, 3, 4], whose pointwise product is [2, 6, 12] — and x² + 3x + 2 returns exactly 2, 6 and 12 at those spots, so the identity (x+1)(x+2) = x^2+3x+2 holds. Every other option fails at least one tasting; x² + 2x + 3, for instance, gives 3 at x = 0 instead of 2.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The DFT — sampling at the seats',
    latex: 'X_k = \\sum_{j=0}^{n-1} a_j e^{-2\\pi i jk/n} = A(\\omega_n^{k})',
    note: 'Taste the recipe at every seat of the carousel; the readings in a row are the DFT. For [1, 2, 3, 4] the row is [10, -2+2i, -2, -2-2i].',
  },
  {
    kind: 'formula',
    name: 'The inverse DFT — walking home',
    latex: 'a_j = \\frac{1}{n} \\sum_{k=0}^{n-1} X_k e^{2\\pi i jk/n}',
    note: 'The same carousel walked backwards, with a 1/n at the door: tastings in, jars out. This is the interpolation the fast route relies on.',
  },
  {
    kind: 'formula',
    name: 'Convolution',
    latex: 'c_k = \\sum_{i+j=k} a_i b_j',
    note: 'Every jar pair shakes once and the product lands in pile i + j. For [1, 2, 3] and [4, 5, 6] the piles read [4, 13, 28, 27, 18] — 9 naive mults.',
  },
  {
    kind: 'formula',
    name: 'The convolution theorem',
    latex: '\\mathrm{DFT}(a * b) = \\mathrm{DFT}(a) \\cdot \\mathrm{DFT}(b)',
    note: 'Multiply the samples, then come home. On (x+1)(x+2) = x^2+3x+2 it turns nine jar-shakes into three tiny tasting multiplications.',
  },
  {
    kind: 'formula',
    name: 'FFT recurrence and cost',
    latex: 'T(n) = 2T(n/2) + \\Theta(n) \\;\\Longrightarrow\\; T(n) = \\Theta(n \\log n)',
    note: 'Split even and odd, halve the carousel, combine with one add and one subtract. Counting one butterfly per rewritten wire: 24 at n = 8, 10,240 at n = 1024.',
  },
  {
    kind: 'formula',
    name: 'Lagrange interpolation',
    latex: 'p(x) = \\sum_{k=0}^{n} y_k \\prod_{m \\neq k} \\frac{x - x_m}{x_k - x_m}',
    note: 'Each flag gets its own hat — 1 at its own spot, 0 at all the others — then the hats are weighted and summed. Three flags rebuild p(x) = x^2+x+1, the engine\u2019s witness quadratic with p(3) = 13 and p(-1) = 1.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this shows up in examinations',
    text: 'In GATE-style computer-science papers the FFT appears as numericals and MCQs: the Θ(n log n) cost of polynomial multiplication, the butterfly count of an n-point FFT, the point-value trick, and small DFTs or convolutions done by hand. Expect to compute a tiny transform exactly, the way we computed DFT4 of [1, 2, 3, 4] and conv([1, 2, 3], [4, 5, 6]), and to compare n² with n log n at a stated n, as at n = 1024 where 10,240 beats 1,048,576. This is an honest map of exam-style use, not a claim about any real past paper.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest engine: split, halve, combine',
    text: 'Here is the whole lesson in three verbs. **Split** the shelf into even and odd jars. **Halve** the carousel, because the squared seats are exactly the half-size seats. **Combine** with one add and one subtract per wire. Then repeat, all the way down to single jars. That recursion is the FFT — nothing more magical than a playground split that happens to halve perfectly at every single level.',
  },
]
