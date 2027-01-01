import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part A: the handshake opener, coefficients vs point-value, the      */
/* roots of unity, the DFT4 witness (4 body figures).                   */
/* Every pinned number is OUR engine's: DFT4 of [1,2,3,4] with         */
/* e^{-2*pi*i*j*k/n} gives X0 = 10, X1 = -2+2i, X2 = -2, X3 = -2-2i.    */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04a = 'start' | 'middle' | 'end'
const r04 = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04a(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04a = 'start', weight = 400): string {
  return `<text x="${r04(x)}" y="${r04(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04a(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function pill04a(x: number, y: number, label: string, bg: string, ink: string, border: string, size = 11.5): string {
  const w = Math.round(label.length * 0.62 * size + 14)
  const h = 22
  return (
    `<rect x="${r04(x)}" y="${r04(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${border}" stroke-width="1.2"/>` +
    `<text x="${r04(x + w / 2)}" y="${r04(y + 15.5)}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${ink}">${label}</text>`
  )
}
function arrow04a(x1: number, y: number, x2: number, color = '#94a3b8'): string {
  return (
    `<line x1="${r04(x1)}" y1="${r04(y)}" x2="${r04(x2 - 7)}" y2="${r04(y)}" stroke="${color}" stroke-width="1.6"/>` +
    `<polygon points="${r04(x2)},${r04(y)} ${r04(x2 - 8)},${r04(y - 4)} ${r04(x2 - 8)},${r04(y + 4)}" fill="${color}"/>`
  )
}

/* ---------- Body figure 1 — handshake pairs ---------- */
function fig04aPairs(): string {
  const W = 520
  const H = 318
  const kids = [
    { x: 260, y: 82, n: 'Ami', c: 'A' },
    { x: 398, y: 168, n: 'Bo', c: 'B' },
    { x: 260, y: 254, n: 'Cy', c: 'C' },
    { x: 122, y: 168, n: 'Di', c: 'D' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 26, 'Four friends, one handshake for every pair', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 44, 'count the pairs: 4 friends, each pair exactly once — 4 × 3 ÷ 2 = 6 handshakes', '#64748b', 10.5, 'middle')
  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++)
      out += `<line x1="${kids[i].x}" y1="${kids[i].y}" x2="${kids[j].x}" y2="${kids[j].y}" stroke="#94a3b8" stroke-width="1.6"/>`
  for (const k of kids) {
    out += `<circle cx="${k.x}" cy="${k.y}" r="14" fill="#2563eb"/>`
    out += t04a(k.x, k.y + 4.2, k.c, '#ffffff', 12, 'middle', 700)
  }
  out += t04a(260, 64, 'Ami', '#334155', 11, 'middle', 600)
  out += t04a(422, 172, 'Bo', '#334155', 11, 'start', 600)
  out += t04a(260, 280, 'Cy', '#334155', 11, 'middle', 600)
  out += t04a(98, 172, 'Di', '#334155', 11, 'end', 600)
  out += pill04a(212, 154, '6 handshakes', '#fef9c3', '#1e293b', '#e2e8f0', 11.5)
  out += t04a(260, 196, 'each pair meets exactly once', '#64748b', 10.5, 'middle')
  out += t04a(W / 2, 300, 'multiplying two lists plays this same game: every entry of one meets every entry of the other', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'Four friends named Ami, Bo, Cy and Di stand in a square and every pair shakes hands exactly once. Six grey handshake lines connect the four blue dots, and a chip in the middle reads six handshakes, equal to four times three divided by two.',
    out,
  )
}

/* ---------- Body figure 2 — coefficient vs point-value two-panel ---------- */
function fig04aTwoPanel(): string {
  const W = 560
  const H = 312
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<rect x="14" y="54" width="260" height="244" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += `<rect x="286" y="54" width="260" height="244" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += t04a(144, 76, 'Recipe card: the jars', '#1e293b', 12, 'middle', 700)
  out += t04a(416, 76, 'Tasting sheet: the samples', '#1e293b', 12, 'middle', 700)
  // left panel — the four coefficient jars on a shelf
  out += t04a(144, 106, 'A(x) = 1 + 2x + 3x² + 4x³', '#334155', 11.5, 'middle', 600)
  const xs = [38, 96, 154, 212]
  const vals = ['1', '2', '3', '4']
  const pows = ['x⁰', 'x¹', 'x²', 'x³']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="${xs[i]}" y="146" width="40" height="52" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04a(xs[i] + 20, 179, vals[i], '#1e293b', 15, 'middle', 700)
    out += t04a(xs[i] + 20, 220, pows[i], '#334155', 11, 'middle')
  }
  out += `<line x1="28" y1="202" x2="262" y2="202" stroke="#94a3b8" stroke-width="1.5"/>`
  out += t04a(144, 252, 'the coefficients are [1, 2, 3, 4]', '#64748b', 10.5, 'middle')
  out += t04a(144, 272, 'jar j holds how many copies of x-to-the-j you own', '#64748b', 10.5, 'middle')
  // right panel — the four point-value samples
  out += `<line x1="322" y1="92" x2="322" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="322" y1="252" x2="538" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  const px = [340, 394, 448, 502]
  const pv = [1, 10, 49, 142]
  const pl = ['(0, 1)', '(1, 10)', '(2, 49)', '(3, 142)']
  for (let i = 0; i < 4; i++) {
    const y = 252 - pv[i] * 1.02
    out += `<line x1="${px[i]}" y1="252" x2="${px[i]}" y2="${r04(y)}" stroke="#cbd5e1" stroke-width="1.4"/>`
    out += `<circle cx="${px[i]}" cy="${r04(y)}" r="5" fill="#2563eb"/>`
    out += t04a(px[i], y - 10, pl[i], '#334155', 10.5, 'middle', 600)
    out += t04a(px[i], 268, String(i), '#64748b', 10.5, 'middle')
  }
  out += t04a(416, 282, 'the same polynomial, pinned by four tastings', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'Two panels. Left: the recipe card, four jars on a shelf holding the coefficients 1, 2, 3 and 4 of the polynomial A of x equals 1 plus 2x plus 3x squared plus 4x cubed. Right: the tasting sheet, a small plot with the four points (0,1), (1,10), (2,49) and (3,142).',
    out,
  )
}

/* ---------- Body figure 3 — the four roots of unity with the X values ---------- */
function fig04aCircle(): string {
  const W = 560
  const H = 332
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 24, 'The four 4th roots of unity — and what A says there', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 42, 'the sampling seats sit evenly on the carousel; each chip is the jar-sum A at that seat', '#64748b', 10.5, 'middle')
  out += `<circle cx="168" cy="182" r="96" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
  out += `<line x1="60" y1="182" x2="276" y2="182" stroke="#94a3b8" stroke-width="1.2"/>`
  out += `<line x1="168" y1="74" x2="168" y2="290" stroke="#94a3b8" stroke-width="1.2"/>`
  const roots = [
    { x: 264, y: 182, c: '#2563eb', lbl: 'ω⁰ = 1', lx: 276, ly: 186, a: 'start' as Anchor04a },
    { x: 168, y: 278, c: '#059669', lbl: 'ω¹ = -i', lx: 168, ly: 302, a: 'middle' as Anchor04a },
    { x: 72, y: 182, c: '#7c3aed', lbl: 'ω² = -1', lx: 60, ly: 186, a: 'end' as Anchor04a },
    { x: 168, y: 86, c: '#dc2626', lbl: 'ω³ = i', lx: 168, ly: 72, a: 'middle' as Anchor04a },
  ]
  for (const rt of roots) {
    out += `<circle cx="${rt.x}" cy="${rt.y}" r="7" fill="${rt.c}"/>`
    out += t04a(rt.lx, rt.ly, rt.lbl, '#334155', 11, rt.a, 600)
  }
  out += t04a(330, 76, 'what A says at each seat', '#1e293b', 12, 'start', 700)
  const rows = [
    { y: 108, c: '#2563eb', l1: 'at ω⁰ = 1', l2: 'X0 = 10' },
    { y: 162, c: '#059669', l1: 'at ω¹ = -i', l2: 'X1 = -2+2i' },
    { y: 216, c: '#7c3aed', l1: 'at ω² = -1', l2: 'X2 = -2' },
    { y: 270, c: '#dc2626', l1: 'at ω³ = i', l2: 'X3 = -2-2i' },
  ]
  for (const rw of rows) {
    out += `<rect x="330" y="${rw.y - 10}" width="13" height="13" rx="2" fill="${rw.c}"/>`
    out += t04a(352, rw.y - 2, rw.l1, '#64748b', 10.5)
    out += t04a(352, rw.y + 16, rw.l2, '#1e293b', 14, 'start', 700)
  }
  out += t04a(W / 2, 320, 'A(x) = 1 + 2x + 3x² + 4x³ tasted at the four seats gives the DFT4 row [10, -2+2i, -2, -2-2i]', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'The unit circle in the complex plane with the four fourth roots of unity marked as coloured dots: 1 on the right, minus i at the bottom, minus 1 on the left and i at the top. Beside the circle, four chips read X0 = 10, X1 = -2+2i, X2 = -2 and X3 = -2-2i.',
    out,
  )
}

/* ---------- Body figure 4 — the DFT4 tasting board ---------- */
function fig04aBoard(): string {
  const W = 560
  const H = 316
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 24, 'One recipe, four dials: the DFT4 witness', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 42, 'feed A(x) = 1 + 2x + 3x² + 4x³ to each seat and read the tasting', '#64748b', 10.5, 'middle')
  out += t04a(50, 70, 'the jars', '#64748b', 11, 'start', 600)
  const ys = [84, 132, 180, 228]
  const vals = ['1', '2', '3', '4']
  const pows = ['x⁰', 'x¹', 'x²', 'x³']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="30" y="${ys[i]}" width="40" height="34" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04a(50, ys[i] + 23, vals[i], '#1e293b', 14, 'middle', 700)
    out += t04a(78, ys[i] + 22, pows[i], '#334155', 11)
  }
  out += arrow04a(138, 158, 196)
  out += t04a(168, 146, 'evaluate', '#64748b', 10.5, 'middle')
  const rows = [
    { y: 92, dial: 'x = 1', res: 'A(1) = 10' },
    { y: 140, dial: 'x = -i', res: 'A(-i) = -2+2i' },
    { y: 188, dial: 'x = -1', res: 'A(-1) = -2' },
    { y: 236, dial: 'x = i', res: 'A(i) = -2-2i' },
  ]
  for (const rw of rows) {
    out += pill04a(206, rw.y - 11, rw.dial, '#dbeafe', '#1e293b', '#2563eb', 11.5)
    out += arrow04a(206 + rw.dial.length * 7.2 + 22, rw.y, 322)
    out += pill04a(330, rw.y - 11, rw.res, '#dcfce7', '#047857', '#059669', 11.5)
  }
  out += t04a(W / 2, 294, 'the DFT is exactly this tasting act: n seats, n readings, one row', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'A tasting board. On the left, four jars hold the coefficients 1, 2, 3 and 4 with tags x to the zero, x, x squared and x cubed. An arrow labelled evaluate points to four rows: dial x equals 1 gives A of 1 equals 10; dial x equals minus i gives A of minus i equals minus 2 plus 2i; dial x equals minus 1 gives A of minus 1 equals minus 2; dial x equals i gives A of i equals minus 2 minus 2i.',
    out,
  )
}

/* ================================================================== */
/* Part A blocks                                                        */
/* ================================================================== */
export const blocks04a: Block[] = [
  {
    kind: 'para',
    text: 'Two kids meet on a playground. Four friends, one playground, and a rule: every pair shakes hands exactly once. How many handshakes is that? Count them slowly. Ami shakes Bo, Cy and Di: three so far. Bo already met Ami, so he adds only Cy and Di: two more. Cy adds just Di: one last shake. Three plus two plus one makes **six handshakes**. Nobody shook twice. Nobody was left out.',
  },
  {
    kind: 'figure',
    caption:
      'Counting handshake pairs the playground way: four friends, every pair exactly once, six handshakes in all — 4 × 3 ÷ 2. Multiplying two lists of numbers plays this very same game, because every entry of one list must meet every entry of the other.',
    svg: fig04aPairs(),
  },
  {
    kind: 'para',
    text: 'Hold that playground tight. It hides the whole lesson in one line: **multiplying is counting pairs**. When two lists of numbers meet, every entry of one shakes every entry of the other. The product list is just the count of those meetings, sorted by kind. Keep the six handshakes in mind. They come back the moment polynomials start multiplying.',
  },
  { kind: 'heading', text: 'A Polynomial Is a Shelf of Numbered Jars' },
  {
    kind: 'para',
    text: 'Meet our star recipe. It lives on a shelf with four jars. Jar zero holds 1. Jar one holds 2. Jar two holds 3. Jar three holds 4. Each jar answers exactly one question: how many copies of x-to-its-own-power do you own? Jar two holds 3, so you own three copies of x². Written in one breath, the recipe reads $A(x) = 1 + 2x + 3x^2 + 4x^3$. The shelf itself is called a **polynomial**, and the jar numbers are its **coefficients** — say it once: coefficients. They are the amounts, not the powers.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Polynomial, coefficients, degree',
    text: 'A polynomial in the variable $x$ is said to be a sum of the form $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$, where the numbers $a_0, a_1, \\ldots, a_n$ are its coefficients; the largest power with a non-zero coefficient is called its degree. In five-year-old words: a polynomial is a shelf of numbered jars. Jar $j$ tells you how many copies of $x^j$ you own, and the degree is simply the number of the last jar that is not empty.',
  },
  {
    kind: 'equation',
    latex: 'A(x) = \\sum_{j=0}^{n-1} a_j x^j = a_0 + a_1 x + a_2 x^2 + \\cdots + a_{n-1} x^{n-1}',
    note: 'The shelf in symbols. Jar $j$ pours in $a_j$ copies of $x^j$. Our star shelf has $n = 4$ jars with coefficients $[1, 2, 3, 4]$ and degree 3.',
  },
  {
    kind: 'para',
    text: 'Now taste the recipe. Pick one number for $x$, and the jars turn into plain arithmetic. Try $x = 2$. Jar zero gives 1. Jar one gives $2 \\cdot 2 = 4$. Jar two gives $3 \\cdot 4 = 12$. Jar three gives $4 \\cdot 8 = 32$. Add the four tastings: $1 + 4 + 12 + 32 = 49$. So $A(2) = 49$. This act has a name — **evaluation**. You feed the recipe one value of $x$, and exactly one number comes back. Every $x$ you try gives its own answer.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'coefficient', def: 'The number a jar holds — how many copies of its power of $x$ you own. In $A(x) = 1 + 2x + 3x^2 + 4x^3$ the coefficients are $[1, 2, 3, 4]$.' },
      { term: 'degree', def: 'The number of the last jar that is not empty. Our star recipe has degree 3, because jar three is the last full one.' },
      { term: 'evaluation', def: 'Feeding the recipe one value of $x$ and collecting one number. Tasting $A$ at $x = 2$ gives 49.' },
      { term: 'point-value pair', def: 'One line of a tasting sheet: a spot $x_k$ together with the answer $y_k = A(x_k)$ the recipe gave there.' },
      { term: 'sample', def: 'A single tasting of the polynomial — one spot, one reading. Four samples of our recipe live at $(0,1), (1,10), (2,49), (3,142)$.' },
    ],
  },
  { kind: 'heading', text: 'Two Ways to Know the Same Polynomial' },
  {
    kind: 'para',
    text: 'Here is the first big idea, and it is a cozy one. You can know a polynomial in two different ways. The first way is the **recipe card**: the list of jars, $[1, 2, 3, 4]$. The second way is a **tasting sheet**: a list of spots where you tasted, each with the number you collected. Taste our recipe at the spots $0, 1, 2, 3$ and you collect the pairs $(0, 1)$, $(1, 10)$, $(2, 49)$ and $(3, 142)$. Both cards describe the very same polynomial. They simply hold the facts in different shapes.',
  },
  {
    kind: 'figure',
    caption:
      'The same polynomial in two outfits. Left: the recipe card — four jars holding the coefficients [1, 2, 3, 4] of A(x) = 1 + 2x + 3x² + 4x³. Right: the tasting sheet — the four point-value pairs (0, 1), (1, 10), (2, 49) and (3, 142). Either card lets you rebuild the other.',
    svg: fig04aTwoPanel(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Point-value representation',
    text: 'A polynomial of degree $n$ is said to be given in point-value form when it is stored as $n + 1$ pairs $(x_0, y_0), (x_1, y_1), \\ldots, (x_n, y_n)$ with distinct spots $x_k$ and $y_k = A(x_k)$ for every $k$. In five-year-old words: forget the jars for a moment. Keep a tasting sheet instead — enough spots, each carrying the number the recipe gave there. The sheet must be long enough: a degree-$d$ recipe needs $d + 1$ tastings before it is pinned down.',
  },
  {
    kind: 'para',
    text: 'Why would anybody trade jars for tastings? Try multiplying, and the answer jumps out. Multiplying two recipe cards is a mess. Every jar of one card must shake every jar of the other, and the shakes pile up in confusing piles. Multiplying two tasting sheets is a dream. Line up the spots. Multiply the answers, spot by spot. Done. One tasting meets one tasting, and the product sheet appears. That is the entire multiplication.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one-sentence plan of this lesson',
    text: 'Hard multiplication in jar-land becomes easy multiplication in tasting-land. So the whole trick is a round trip: swap to tastings, multiply there, then swap back. Only three questions remain. Where should we taste? How do we taste fast? And how do we walk home? The rest of the lesson answers them, one at a time.',
  },
  { kind: 'heading', text: 'The Magic Sampling Spots: Roots of Unity' },
  {
    kind: 'para',
    text: 'Where should we taste? Almost anywhere works. But life turns sweet when the spots sit on a carousel. Picture a round carousel with $n$ seats, evenly spaced around the rim. Start at the east seat. Each step turns the same tiny angle. After $n$ steps you are home again. These seats are the stars of our story. Their formal name is the **$n$-th roots of unity**. Say it slowly: roots of unity. Unity just means one — the trip starts and ends at the number 1.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'n-th roots of unity',
    text: 'The $n$ complex numbers $\\omega^0, \\omega^1, \\ldots, \\omega^{n-1}$, where $\\omega = e^{-2\\pi i/n}$, are said to be the $n$-th roots of unity: each sits at distance 1 from the origin, and stepping by $\\omega$ walks the unit circle in $n$ equal turns back to 1. In five-year-old words: $n$ seats on a roundabout, all one arm\u2019s length from the centre pole. Same-size steps carry you from seat to seat, and after $n$ steps you land back on your own seat.',
  },
  {
    kind: 'equation',
    latex: '\\omega_n = e^{-2\\pi i / n}, \\qquad \\omega_n^{k} = e^{-2\\pi i k / n}, \\qquad k = 0, 1, \\ldots, n-1',
    note: 'The carousel in symbols: step by the same turn $\\omega_n$ each time. For $n = 4$ the step is a quarter turn, and the seats come out as $1, -i, -1, i$.',
  },
  {
    kind: 'para',
    text: 'For our star shelf, $n = 4$. The step is a quarter turn: $\\omega_4 = e^{-2\\pi i/4} = -i$. Walk it and name the seats. Seat zero is $1$. Seat one is $-i$. Seat two is $-1$. Seat three is $i$. Four seats, one circle, all evenly spaced. And these seats hide a superpower. Squaring them folds the carousel in half: the four 4th roots squash into the two square roots of unity, each appearing twice. That fold is the engine of the fast algorithm coming later in the lesson. Hold it gently for now.',
  },
  { kind: 'heading', text: 'The DFT Is Just Sampling at the Carousel' },
  {
    kind: 'para',
    text: 'Time for the famous three letters: **DFT**, the Discrete Fourier Transform. The name sounds grand. The act is tiny. The DFT simply means: evaluate the polynomial at the carousel seats. Taste the recipe at every root of unity, then write the tastings in a row. That row is called the **DFT of the coefficient list**. So the DFT is not a new beast at all. It is a change of outfit for the same old polynomial — jars in, tastings out.',
  },
  {
    kind: 'equation',
    latex: 'X_k = \\sum_{j=0}^{n-1} a_j \\, e^{-2\\pi i j k / n} = A(\\omega_n^{k}), \\qquad k = 0, 1, \\ldots, n-1',
    note: 'The DFT said plainly: the $k$-th tasting is the recipe evaluated at seat $\\omega_n^k$. Same polynomial, new outfit — the point-value card written at the carousel seats.',
  },
  {
    kind: 'derivation',
    title: 'The DFT4 witness: [1, 2, 3, 4] walks the carousel',
    statement:
      'Feed the star shelf $a = [1, 2, 3, 4]$ to the four-seat carousel, using the standard convention $e^{-2\\pi i jk/4}$. Claim: the four tastings come out exactly $X_0 = 10$, $X_1 = -2+2i$, $X_2 = -2$, $X_3 = -2-2i$.',
    steps: [
      {
        label: 'Set the seats',
        formula: '\\omega_4 = e^{-2\\pi i/4} = -i',
        explanation: 'The four seats are $\\omega^0, \\omega^1, \\omega^2, \\omega^3$, which walk out to $1, -i, -1, i$. Each tasting will use one seat.',
      },
      {
        label: 'Now, taste at seat zero',
        formula: 'X_0 = 1 + 2 + 3 + 4 = 10',
        explanation: 'At $x = 1$ every power of $x$ is just 1, so the jars pour in plain: $1 + 2 + 3 + 4$.',
      },
      {
        label: 'So, taste at seat one',
        formula: 'X_1 = 1 - 2i - 3 + 4i = -2 + 2i',
        explanation: 'At $x = -i$ the powers cycle $1, -i, -1, i$, so the four jars give $1, -2i, -3, 4i$.',
      },
      {
        label: 'So, taste at the far seats',
        formula: 'X_2 = 1 - 2 + 3 - 4 = -2, \\qquad X_3 = 1 + 2i - 3 - 4i = -2 - 2i',
        explanation: 'At $x = -1$ the powers alternate $1, -1, 1, -1$. At $x = i$ they cycle $1, i, -1, -i$.',
      },
      {
        label: 'Hence, read the row',
        explanation: 'The four tastings line up as $[10, -2+2i, -2, -2-2i]$. This row is the DFT4 of $[1, 2, 3, 4]$ — the witness we will trust for the rest of the lesson.',
      },
    ],
    result: 'DFT4 of [1, 2, 3, 4] = [10, -2+2i, -2, -2-2i] — the pinned witness row.',
  },
  {
    kind: 'figure',
    caption:
      'The four 4th roots of unity on the unit circle — 1, −i, −1 and i — each carrying its tasting of A(x) = 1 + 2x + 3x² + 4x³. The chips read X0 = 10, X1 = −2+2i, X2 = −2 and X3 = −2−2i: the DFT4 of [1, 2, 3, 4].',
    svg: fig04aCircle(),
  },
  {
    kind: 'figure',
    caption:
      'The DFT4 witness as a tasting board: the jars [1, 2, 3, 4] of A(x) = 1 + 2x + 3x² + 4x³ are fed to the four seats x = 1, x = −i, x = −1 and x = i, and the readings come out 10, −2+2i, −2 and −2−2i. The DFT is exactly this tasting act.',
    svg: fig04aBoard(),
  },
  {
    kind: 'para',
    text: 'Check the witness with a party trick. The first tasting, $X_0 = 10$, is just the sum of the jars. It always is, because seat zero sits at $x = 1$, and at $x = 1$ every jar pours plainly. So the first number of any DFT row is the plain sum of the coefficients. If your $X_0$ disagrees with the sum, you mislabeled a seat. The other three tastings dance with $i$. That is fine. They are complex numbers doing honest work.',
  },
  {
    kind: 'para',
    text: 'A worried whisper: must I be best friends with $i$? Only gently. Think of $i$ as a quarter turn. Multiply by $i$ once: a quarter turn. Twice: a half turn, which lands on $-1$. Three times: three quarters, which is $-i$. Four times: home again. That is all the complex arithmetic this lesson needs. The seats $1, -i, -1, i$ are just the four quarter turns, standing still.',
  },
  {
    kind: 'example',
    title: 'Multiply in tasting-land: (x+1)(x+2) without opening a bracket',
    steps: [
      'Sol. Taste the first factor at the easy spots $0, 1, 2$: the recipe $x + 1$ gives the readings $[1, 2, 3]$.',
      'Now, taste the second factor at the very same spots: the recipe $x + 2$ gives the readings $[2, 3, 4]$.',
      'So, multiply reading by reading: $[1 \\cdot 2,\\ 2 \\cdot 3,\\ 3 \\cdot 4] = [2, 6, 12]$.',
      'Hence the product sends $0 \\to 2$, $1 \\to 6$ and $2 \\to 12$, and the quadratic through those three tastings is $(x+1)(x+2) = x^2 + 3x + 2$.',
    ],
    answer: '(x+1)(x+2) = x² + 3x + 2 — found by multiplying tastings, never by opening the bracket',
  },
  {
    kind: 'para',
    text: 'Count the work in that little example. Three tastings per factor. Three tiny multiplications. One rebuild at the end. The bracket never opened at all. Now imagine a shelf with a thousand jars. Jar-multiplying is a million handshakes. Tasting-multiplying is a thousand easy ones. The catch hides in the two ends of the trip: tasting a thousand spots must itself be fast, and walking home from tastings to jars must be fast too. That walk home is called **interpolation**, and it gets its own section in a moment.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three traps on the carousel',
    text: 'First trap: jar order. The coefficient list starts at jar zero, so $[1, 2, 3, 4]$ means $1 + 2x + 3x^2 + 4x^3$ — never $4 + 3x + 2x^2 + x^3$. Second trap: too few tastings. A degree-$d$ polynomial needs $d + 1$ spots to be pinned down; three tastings cannot hold a cubic. Third trap: $X_0$ is a sum, not an average. For $[1, 2, 3, 4]$ the first tasting is 10; the average 2.5 only appears after you divide by $n$.',
  },
]
