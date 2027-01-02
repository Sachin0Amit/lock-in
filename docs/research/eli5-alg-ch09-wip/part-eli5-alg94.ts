
/* Solution figure — the Euclid walk on the two cookie jars.            */
function alg03cEuclidWalkSvg(): string {
  const W = 560, H = 196
  const stations = [
    { v: '1071', x: 70, c: '#2563eb' },
    { v: '462', x: 205, c: '#2563eb' },
    { v: '147', x: 340, c: '#7c3aed' },
    { v: '21', x: 475, c: '#059669' },
  ]
  const eqs = ['1071 = 2 × 462 + 147', '462 = 3 × 147 + 21', '147 = 7 × 21 + 0']
  const rems = ['leftover 147', 'leftover 21', 'leftover 0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Euclid walk on 1071 and 462: three stops, one fair pile</text>`
  stations.forEach((s, i) => {
    out += `<rect x="${s.x - 32}" y="60" width="64" height="28" rx="6" fill="${s.c}"/>`
    out += `<text x="${s.x}" y="79" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">${s.v}</text>`
    if (i < 3) {
      const nx = stations[i + 1].x
      out += `<line x1="${s.x + 32}" y1="74" x2="${nx - 38}" y2="74" stroke="#334155" stroke-width="1.5"/>`
      out += `<path d="M ${nx - 42} 70 L ${nx - 42} 78 L ${nx - 34} 74 z" fill="#334155"/>`
      const mid = (s.x + nx) / 2
      out += `<text x="${mid}" y="106" font-size="10.5" text-anchor="middle" fill="#334155">${eqs[i]}</text>`
      const bwd = rems[i].length * 6.2 + 14
      out += `<rect x="${mid - bwd / 2}" y="114" width="${bwd}" height="17" rx="8" fill="${i === 2 ? '#fee2e2' : '#dbeafe'}"/>`
      out += `<text x="${mid}" y="126" font-size="10" font-weight="700" text-anchor="middle" fill="${i === 2 ? '#dc2626' : '#1e293b'}">${rems[i]}</text>`
    }
  })
  out += `<text x="475" y="152" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">gcd = 21</text>`
  out += `<text x="${W / 2}" y="180" font-size="10.5" text-anchor="middle" fill="#64748b">the walk stops when a leftover hits zero — the leftover before it, 21, is the gcd</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Euclid solution walk. Four stations read 1071, 462, 147 and 21, joined by arrows labelled with the three divisions: 1071 equals 2 times 462 plus 147, 462 equals 3 times 147 plus 21, and 147 equals 7 times 21 plus zero. The leftover pills read 147, 21 and 0, and the final station 21 is the greatest common divisor.">${out}</svg>`
}

/* Solution figure — the sieve crossing tally by worker prime.          */
function alg03cCrossTallySvg(): string {
  const W = 480, H = 244
  const bars = [
    { p: 'p = 2', v: 59, c: '#2563eb' },
    { p: 'p = 3', v: 19, c: '#7c3aed' },
    { p: 'p = 5', v: 7, c: '#059669' },
    { p: 'p = 7', v: 4, c: '#334155' },
  ]
  const base = 190, maxH = 130
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The crossing tally to 120: four workers, 89 strokes</text>`
  bars.forEach((b, i) => {
    const x = 78 + i * 100
    const bh = 6 + (b.v / 59) * maxH
    out += `<rect x="${x}" y="${base - bh}" width="60" height="${bh}" rx="4" fill="${b.c}"/>`
    out += `<text x="${x + 30}" y="${base - bh - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.v}</text>`
    out += `<text x="${x + 30}" y="${base + 18}" font-size="10.5" text-anchor="middle" fill="#64748b">${b.p}</text>`
  })
  out += `<line x1="50" y1="${base}" x2="440" y2="${base}" stroke="#94a3b8" stroke-width="1"/>`
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">59 + 19 + 7 + 4 = 89 fresh crossings — no number is crossed twice</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sieve crossing tally to 120 as four bars. Worker 2 crosses 59 numbers, worker 3 crosses 19, worker 5 crosses 7 and worker 7 crosses 4, and the four counts sum to the honest census of 89 fresh crossings.">${out}</svg>`
}
}

let blocks04a: Block[]
{ // seat 04 part a (CS RUN 79 swarm)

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
blocks04a = [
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
}

let blocks04b: Block[]
{ // seat 04 part b (CS RUN 79 swarm)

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
blocks04b = [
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
        q: 'The DFT4 of [1, 2, 3, 4] uses the convention $e^{-2πijk/4}$. What is the first reading, X0?',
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
          'Tasting both factors at the spots 0, 1, 2 gives the sheets [1, 2, 3] and [2, 3, 4], whose pointwise product is [2, 6, 12] — and x² + 3x + 2 returns exactly 2, 6 and 12 at those spots, so the identity (x+1)(x+2) = $x^{2}$+3x+2 holds. Every other option fails at least one tasting; x² + 2x + 3, for instance, gives 3 at x = 0 instead of 2.',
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
    note: 'Multiply the samples, then come home. On (x+1)(x+2) = $x^{2}$+3x+2 it turns nine jar-shakes into three tiny tasting multiplications.',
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
    note: 'Each flag gets its own hat — 1 at its own spot, 0 at all the others — then the hats are weighted and summed. Three flags rebuild p(x) = $x^{2}$+x+1, the engine\u2019s witness quadratic with p(3) = 13 and p(-1) = 1.',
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
}

let blocks04c: Block[]
{ // seat 04 part c (CS RUN 79 swarm)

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
blocks04c = [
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
