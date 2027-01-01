import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part C: the exercises block — L1/L2/L3 = 4/4/4 questions, each      */
/* solved in a Sol./Now,/So,/Hence chain, with 3 solution figures:    */
/* the convolution fold, the Lagrange walk, the even/odd split tree.   */
/* Pinned numbers only: [10, -2+2i, -2, -2-2i]; [4,13,28,27,18];       */
/* 9 naive mults; 24 butterflies; 10,240 vs 1,048,576 (102.4x);        */
/* p(x) = x^2+x+1 with p(3) = 13 and p(-1) = 1.                        */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04c = 'start' | 'middle' | 'end'
const r04c = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04c(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04c = 'start', weight = 400): string {
  return `<text x="${r04c(x)}" y="${r04c(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04c(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function head04c(x: number, y: number, dir: 'left' | 'right' | 'down', color: string): string {
  if (dir === 'down') return `<polygon points="${r04c(x)},${r04c(y)} ${r04c(x - 4)},${r04c(y - 8)} ${r04c(x + 4)},${r04c(y - 8)}" fill="${color}"/>`
  const s = dir === 'right' ? 1 : -1
  return `<polygon points="${r04c(x)},${r04c(y)} ${r04c(x - 8 * s)},${r04c(y - 4)} ${r04c(x - 8 * s)},${r04c(y + 4)}" fill="${color}"/>`
}
function box04c(cx: number, cy: number, w: number, label: string, bg: string, border: string, ink = '#1e293b'): string {
  return (
    `<rect x="${r04c(cx - w / 2)}" y="${r04c(cy - 12)}" width="${w}" height="24" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.3"/>` +
    `<text x="${r04c(cx)}" y="${r04c(cy + 4)}" font-size="11.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
  )
}

/* ---------- Solution figure 1 — the convolution fold ---------- */
function pc04Conv(): string {
  const W = 520
  const H = 286
  const tints = ['#dbeafe', '#dcfce7', '#fef9c3', '#fee2e2', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The handshake fold for [1, 2, 3] × [4, 5, 6]', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'nine products drop into five piles — read the piles left to right', '#64748b', 10.5, 'middle')
  const cx = [150, 210, 270]
  const ry = [78, 118, 158]
  const b = ['4', '5', '6']
  const a = ['1', '2', '3']
  for (let c = 0; c < 3; c++) out += t04c(cx[c], 68, b[c], '#1e293b', 12, 'middle', 700)
  for (let rw = 0; rw < 3; rw++) out += t04c(114, ry[rw] + 25, a[rw], '#1e293b', 12, 'end', 700)
  const cells = [
    [4, 5, 8],
    [6, 10, 12],
    [12, 15, 18],
  ]
  for (let rw = 0; rw < 3; rw++)
    for (let c = 0; c < 3; c++) {
      out += `<rect x="${cx[c] - 24}" y="${ry[rw]}" width="48" height="40" rx="4" fill="${tints[rw + c]}" stroke="#94a3b8" stroke-width="1"/>`
      out += t04c(cx[c], ry[rw] + 25, String(cells[rw][c]), '#1e293b', 12.5, 'middle', 700)
    }
  const chipX = [68, 164, 260, 356, 452]
  const chipL = ['c0 = 4', 'c1 = 13', 'c2 = 28', 'c3 = 27', 'c4 = 18']
  for (let k = 0; k < 5; k++) {
    out += `<line x1="${210}" y1="200" x2="${chipX[k]}" y2="212" stroke="#cbd5e1" stroke-width="1.2"/>`
    out += `<rect x="${chipX[k] - 38}" y="212" width="76" height="24" rx="12" fill="${tints[k]}" stroke="#94a3b8" stroke-width="1.1"/>`
    out += `<text x="${chipX[k]}" y="228" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${chipL[k]}</text>`
  }
  out += t04c(W / 2, 262, 'read the piles left to right: [4, 13, 28, 27, 18]', '#1e293b', 12, 'middle', 700)
  out += t04c(W / 2, 278, 'pile k collects every handshake whose jar numbers add to k', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A three by three grid of the nine handshake products between the jars 1, 2, 3 and the jars 4, 5, 6, tinted in five colours, with guide lines fanning down to five pile chips reading c0 = 4, c1 = 13, c2 = 28, c3 = 27 and c4 = 18. The bottom line reads the piles left to right as [4, 13, 28, 27, 18].',
    out,
  )
}

/* ---------- Solution figure 2 — the Lagrange walk ---------- */
function pc04Lagrange(): string {
  const W = 520
  const H = 320
  const base = 210
  const u = 6
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The Lagrange walk at x = 3', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'each hat is 1 at its own flag and 0 at the others; weigh the hats, add, land', '#64748b', 10.5, 'middle')
  out += `<line x1="36" y1="${base - 13 * u}" x2="496" y2="${base - 13 * u}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 4"/>`
  out += `<line x1="36" y1="${base}" x2="496" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += t04c(30, base + 4, '0', '#64748b', 10.5, 'end')
  // contribution bars
  out += `<rect x="70" y="${base - 1 * u}" width="64" height="${1 * u}" fill="#059669"/>`
  out += t04c(102, base - 1 * u - 7, '+1', '#047857', 11.5, 'middle', 700)
  out += t04c(102, base + 20, '1 · ℓ₀(3) = 1 · 1', '#64748b', 10, 'middle')
  out += `<rect x="190" y="${base}" width="64" height="${9 * u}" fill="#dc2626"/>`
  out += t04c(222, base + 30, '-9', '#ffffff', 12, 'middle', 700)
  out += t04c(222, base + 44, '3 · (−3)', '#ffffff', 10, 'middle')
  out += `<rect x="310" y="${base - 21 * u}" width="64" height="${21 * u}" fill="#059669"/>`
  out += t04c(342, base - 21 * u - 7, '+21', '#047857', 11.5, 'middle', 700)
  out += t04c(342, base + 20, '7 · ℓ₂(3) = 7 · 3', '#64748b', 10, 'middle')
  out += `<rect x="430" y="${base - 13 * u}" width="64" height="${13 * u}" fill="#2563eb"/>`
  out += t04c(462, base - 13 * u - 7, 'p(3) = 13', '#1e293b', 12, 'middle', 700)
  out += t04c(462, base + 20, 'the landing', '#64748b', 10, 'middle')
  out += t04c(44, base - 13 * u - 5, 'level 13', '#94a3b8', 10, 'start')
  out += t04c(W / 2, 296, 'p(3) = 1·1 + 3·(−3) + 7·3 = 1 − 9 + 21 = 13', '#1e293b', 12, 'middle', 700)
  out += t04c(W / 2, 312, 'the hats: ℓ₀(3) = 1, ℓ₁(3) = −3, ℓ₂(3) = 3 — each is 1 at its own flag, 0 at the others', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A waterfall chart of the Lagrange walk at x equals 3. A small green bar adds 1 from the first hat, a red bar subtracts 9 from the second hat, a tall green bar adds 21 from the third hat, and a blue bar lands at p of 3 equals 13, marked on a dashed level line.',
    out,
  )
}

/* ---------- Solution figure 3 — the even/odd split tree ---------- */
function pc04Split(): string {
  const W = 540
  const H = 306
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The even/odd split rebuilds the witness', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'half-shelves taste on the 2-seat carousel, then quarter turns combine them', '#64748b', 10.5, 'middle')
  out += box04c(270, 70, 110, '[1, 2, 3, 4]', '#dbeafe', '#2563eb')
  out += `<line x1="238" y1="84" x2="168" y2="106" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(164, 108, 'down', '#94a3b8')
  out += `<line x1="302" y1="84" x2="372" y2="106" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(376, 108, 'down', '#94a3b8')
  out += box04c(150, 120, 110, 'even [1, 3]', '#dbeafe', '#2563eb')
  out += box04c(390, 120, 110, 'odd [2, 4]', '#dcfce7', '#059669')
  out += `<line x1="150" y1="134" x2="150" y2="152" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(150, 156, 'down', '#94a3b8')
  out += `<line x1="390" y1="134" x2="390" y2="152" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(390, 156, 'down', '#94a3b8')
  out += box04c(150, 168, 110, 'E = [4, -2]', '#ffffff', '#2563eb')
  out += box04c(390, 168, 110, 'O = [6, -2]', '#ffffff', '#059669')
  out += `<line x1="150" y1="182" x2="252" y2="216" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(256, 218, 'down', '#94a3b8')
  out += `<line x1="390" y1="182" x2="288" y2="216" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(284, 218, 'down', '#94a3b8')
  out += t04c(270, 200, 'X_k = E_k + ω₄ᵏ · O_k', '#64748b', 10.5, 'middle', 600)
  out += box04c(270, 230, 210, 'X = [10, -2+2i, -2, -2-2i]', '#fef9c3', '#94a3b8')
  out += t04c(W / 2, 268, 'even tastings: 1 + 3 = 4 and 1 - 3 = -2 · odd tastings: 2 + 4 = 6 and 2 - 4 = -2', '#64748b', 10.5, 'middle')
  out += t04c(W / 2, 284, 'combine with quarter turns: X₀ = 4 + 6 = 10 · X₁ = -2 + (-i)(-2) = -2 + 2i', '#64748b', 10.5, 'middle')
  out += t04c(W / 2, 298, 'X₂ = 4 - 6 = -2 · X₃ = -2 + i(-2) = -2 - 2i — the pinned witness row', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A split tree. The shelf [1, 2, 3, 4] branches into an even box [1, 3] and an odd box [2, 4], which taste to E = [4, -2] and O = [6, -2] on the two seat carousel. Quarter turn arrows combine them into the chip X = [10, -2+2i, -2, -2-2i], matching the pinned witness row.',
    out,
  )
}

/* ================================================================== */
/* Part C blocks                                                        */
/* ================================================================== */
export const blocks04c: Block[] = [
  {
    kind: 'para',
    text: 'Your turn to hold the pencil. Twelve questions wait below, from single pours to the full split-and-combine. Each solution is a short chain of moves — cover the answer, try the chain yourself, and only then read on. Every number you need has already appeared in the lesson, so a sharp eye will meet old friends: the witness row [10, -2+2i, -2, -2-2i], the piles [4, 13, 28, 27, 18], the census 24 and 10,240, and the parabola x² + x + 1.',
  },
  {
    kind: 'exercises',
    title: 'Exercises: from one pour to the whole split',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Evaluate the star recipe A(x) = 1 + 2x + 3x² + 4x³ at x = 2.',
            solution: [
              'Sol. Pour each jar into the pot with $x = 2$: the jars give $1$, $2 \\cdot 2 = 4$, $3 \\cdot 4 = 12$ and $4 \\cdot 8 = 32$.',
              'Now, add the four pours: $1 + 4 + 12 + 32 = 49$.',
              'Hence $A(2) = 49$ — one evaluation, four pours, one sum.',
            ],
            answer: 'A(2) = 49',
          },
          {
            q: 'Multiply the tiny shelves [1, 2] and [3, 4] with the pile rule.',
            solution: [
              'Sol. Shake the four jar pairs: $1 \\cdot 3 = 3$, $1 \\cdot 4 = 4$, $2 \\cdot 3 = 6$ and $2 \\cdot 4 = 8$.',
              'Now, drop each product into pile $i + j$: pile 0 holds 3, pile 1 holds $4 + 6 = 10$, and pile 2 holds 8.',
              'Hence conv([1, 2], [3, 4]) = [3, 10, 8] — four shakes sorted into three piles.',
            ],
            answer: 'conv([1, 2], [3, 4]) = [3, 10, 8] — 4 naive multiplications',
          },
          {
            q: 'How many naive multiplications does conv([1, 2, 3], [4, 5, 6]) cost, and how many piles does it fill?',
            solution: [
              'Sol. Count the handshakes: three jars from the left meet three jars from the right, so the grid is $3 \\times 3$.',
              'Now, multiply the counts: $3 \\times 3 = 9$ naive multiplications.',
              'So, count the piles: the pile numbers run from 0 to $3 + 3 - 2 = 4$, so there are 5 piles.',
              'Hence the cost is 9 naive multiplications sorted into 5 piles, which read [4, 13, 28, 27, 18].',
            ],
            answer: '9 naive multiplications, folded into 5 piles',
          },
          {
            q: 'Multiply (x + 1)(x + 2) the tasting-land way: taste at 0, 1, 2, multiply the readings, and name the product.',
            solution: [
              'Sol. Taste the first factor: $x + 1$ gives the readings $[1, 2, 3]$ at the spots $0, 1, 2$.',
              'Now, taste the second factor at the same spots: $x + 2$ gives $[2, 3, 4]$.',
              'So, multiply reading by reading: $[1 \\cdot 2,\\ 2 \\cdot 3,\\ 3 \\cdot 4] = [2, 6, 12]$.',
              'Hence the product is the quadratic through $(0, 2)$, $(1, 6)$ and $(2, 12)$, namely $(x+1)(x+2) = x^2 + 3x + 2$.',
            ],
            answer: '(x+1)(x+2) = x² + 3x + 2 — pinned by the tastings 2, 6 and 12',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute conv([1, 2, 3], [4, 5, 6]) pile by pile.',
            solution: [
              'Sol. Shake all nine jar pairs and drop each product into pile $i + j$: the products are $4, 5, 6, 8, 10, 12, 12, 15, 18$.',
              'Now, read the edge piles: pile 0 holds $1 \\cdot 4 = 4$, and pile 4 holds $3 \\cdot 6 = 18$.',
              'So, read the inner piles: pile 1 holds $5 + 8 = 13$, pile 2 holds $6 + 10 + 12 = 28$, and pile 3 holds $12 + 15 = 27$.',
              'Hence conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — the engine\u2019s pinned row, nine shakes in five piles.',
            ],
            answer: 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18]',
            figures: [
              {
                caption:
                  'The nine handshakes of [1, 2, 3] × [4, 5, 6] folding into the five piles [4, 13, 28, 27, 18]: each tinted cell drops into the pile chip numbered by the sum of its jar numbers.',
                svg: pc04Conv(),
              },
            ],
          },
          {
            q: 'Count the butterflies of the 8-point FFT, using the engine\u2019s rule of one butterfly per rewritten wire.',
            solution: [
              'Sol. Recall the counting rule: our engine counts one butterfly for every output wire it rewrites.',
              'Now, count one stage: all 8 wires are rewritten by the stitches, so one stage costs 8 butterflies.',
              'So, count the stages: the shelf halves at every dive — 8, 4, 2, 1 — so there are $\\log_2 8 = 3$ stages.',
              'Hence the 8-point FFT costs $8 \\times 3 = 24$ butterflies.',
            ],
            answer: '24 butterflies — 8 wires through 3 stages',
          },
          {
            q: 'At n = 1024, compare the naive route with the FFT route and state the speedup.',
            solution: [
              'Sol. Price the naive route: $1024^2 = 1{,}048{,}576$ multiplications.',
              'Now, price the FFT route: $1024 \\times \\log_2 1024 = 1024 \\times 10 = 10{,}240$ butterflies.',
              'So, divide the two prices: $1{,}048{,}576 \\div 10{,}240 = 102.4$.',
              'Hence the FFT route is 102.4× faster at n = 1024 — 10,240 butterflies against 1,048,576 naive multiplications.',
            ],
            answer: '102.4× faster: 10,240 butterflies vs 1,048,576 naive multiplications',
          },
          {
            q: 'A quadratic gives the readings 2, 5, 10 at the spots 0, 1, 2. Rebuild it, then predict its value at x = 3.',
            solution: [
              'Sol. Name the path $p(x) = ax^2 + bx + c$ and read the first flag: $p(0) = 2$ gives $c = 2$.',
              'Now, read the second flag: $p(1) = 5$ gives $a + b + 2 = 5$, so $a + b = 3$.',
              'So, read the third flag: $p(2) = 10$ gives $4a + 2b + 2 = 10$, so $2a + b = 4$.',
              'So, subtract the flag equations: $(2a + b) - (a + b) = 4 - 3$ gives $a = 1$, and then $b = 2$.',
              'Hence $p(x) = x^2 + 2x + 2$, and the bonus prediction is $p(3) = 9 + 6 + 2 = 17$.',
            ],
            answer: 'p(x) = x² + 2x + 2, with p(3) = 17',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the full DFT4 witness: feed [1, 2, 3, 4] to the four seats and read all four tastings.',
            solution: [
              'Sol. Set the seats: $\\omega_4 = e^{-2\\pi i/4} = -i$, so the spots are $1, -i, -1, i$.',
              'Now, taste at seat zero: $X_0 = 1 + 2 + 3 + 4 = 10$.',
              'So, taste at seat one, where the powers cycle $1, -i, -1, i$: $X_1 = 1 - 2i - 3 + 4i = -2 + 2i$.',
              'So, taste at the far seats: $X_2 = 1 - 2 + 3 - 4 = -2$ and $X_3 = 1 + 2i - 3 - 4i = -2 - 2i$.',
              'Hence the DFT4 row is $[10, -2+2i, -2, -2-2i]$ — the pinned witness, computed by hand.',
            ],
            answer: 'DFT4 of [1, 2, 3, 4] = [10, -2+2i, -2, -2-2i]',
          },
          {
            q: 'Rebuild the polynomial through the flags (0, 1), (1, 3), (2, 7) the Lagrange way, and confirm the reading p(3) = 13.',
            solution: [
              'Sol. Give each flag its hat: $\\ell_0(x) = \\frac{(x-1)(x-2)}{2}$, $\\ell_1(x) = \\frac{x(x-2)}{-1}$ and $\\ell_2(x) = \\frac{x(x-1)}{2}$.',
              'Now, weigh the hats at $x = 3$: $\\ell_0(3) = 1$, $\\ell_1(3) = -3$ and $\\ell_2(3) = 3$.',
              'So, walk the sum: $p(3) = 1 \\cdot 1 + 3 \\cdot (-3) + 7 \\cdot 3 = 1 - 9 + 21 = 13$.',
              'Hence the three flags rebuild $p(x) = x^2 + x + 1$, and the bonus reading $p(3) = 13$ lands exactly on the curve.',
            ],
            answer: 'p(x) = x² + x + 1 and p(3) = 13 — three hats, one walk',
            figures: [
              {
                caption:
                  'The Lagrange walk at x = 3: the three hats weigh the flags by 1, −3 and 3, so the contributions +1, −9 and +21 land exactly on p(3) = 13.',
                svg: pc04Lagrange(),
              },
            ],
          },
          {
            q: 'Split [1, 2, 3, 4] the FFT way: taste the even and odd half-shelves on the 2-seat carousel, combine with quarter turns, and check the result against the DFT4 witness.',
            solution: [
              'Sol. Split the shelf: the even jars are $[1, 3]$ and the odd jars are $[2, 4]$.',
              'Now, taste each half on the 2-seat carousel: the even half gives $E = [4, -2]$ because $1 + 3 = 4$ and $1 - 3 = -2$, and the odd half gives $O = [6, -2]$ because $2 + 4 = 6$ and $2 - 4 = -2$.',
              'So, combine with the quarter turns, using $X_k = E_k + \\omega_4^k \\, O_k$: $X_0 = 4 + 6 = 10$, $X_1 = -2 + (-i)(-2) = -2 + 2i$, $X_2 = 4 - 6 = -2$ and $X_3 = -2 + i(-2) = -2 - 2i$.',
              'Hence the split route reproduces the witness row $[10, -2+2i, -2, -2-2i]$ — the FFT\u2019s combine step, done by hand.',
            ],
            answer: 'X = [10, -2+2i, -2, -2-2i] — the even/odd split rebuilds the DFT4 witness',
            figures: [
              {
                caption:
                  'The FFT split in action on [1, 2, 3, 4]: even jars [1, 3] taste to E = [4, -2], odd jars [2, 4] taste to O = [6, -2], and the quarter-turn combine X_k = E_k + ω₄ᵏ · O_k rebuilds the pinned witness row.',
                svg: pc04Split(),
              },
            ],
          },
          {
            q: 'Solve the FFT census: each level rewrites all n wires and the shelf halves at every dive. Give the butterfly count at n = 1024 and the speedup over the naive route.',
            solution: [
              'Sol. Count one level: stitching the halves rewrites every wire exactly once, so one level costs $n$ butterflies.',
              'Now, count the dives: $1024 \\to 512 \\to 256 \\to \\cdots \\to 1$ takes $\\log_2 1024 = 10$ levels.',
              'So, multiply the level cost by the level count: $T(n) = n \\log_2 n$ butterflies in total.',
              'Hence at n = 1024 the census is $1024 \\times 10 = 10{,}240$ butterflies, against $1{,}048{,}576$ naive multiplications — the 102.4× win.',
            ],
            answer: 'T(n) = n log₂ n; at n = 1024 that is 10,240 butterflies — 102.4× fewer than naive',
          },
        ],
      },
    ],
  },
]
