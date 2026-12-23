import type { Block } from '../../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part B: the multiplicative witness ([2,2,1,1,0,0,7],    */
/*  four distinct slots — no cure from the golden constant), universal  */
/*  hashing (the 272-function family census, 12/17 = 0.705882, 112      */
/*  collision-free), chaining's exact census at n = 6, m = 4 (2.5,      */
/*  1.625, 2.818359375 over all 4⁶ = 4096), and the balls-and-bins      */
/*  occupancy frame (2.408179012 at n = m = 6; 3.004472 / 4.610671 /    */
/*  6.105410 at 1000 / 10⁶ / 10⁹ vs floors 10 / 20 / 30).               */
/*  Body figures: alg54MultiplicativeSvg, alg54UniversalFamilySvg,      */
/*  alg54ChainingCensusSvg, alg54MaxLoadChartSvg.                       */
/* ------------------------------------------------------------------ */

/* Body figure — the multiplicative table on the progression register:
   slots [2,2,1,1,0,0,7], pairs at slots 2, 1, 0, the A-constant note,
   and the honest census box. */
function alg54MultiplicativeSvg(): string {
  let art = ''
  const slots: string[][] = [['39', '47'], ['23', '31'], ['7', '15'], [], [], [], [], ['55']]
  const x0 = 150
  const cw = 80
  const gap = 10
  for (let i = 0; i < 8; i++) {
    const x = x0 + i * (cw + gap)
    art += `<text x="${x + cw / 2}" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    art += `<rect x="${x}" y="80" width="${cw}" height="130" rx="6" fill="#ffffff" stroke="${slots[i].length > 1 ? '#7c3aed' : '#64748b'}" stroke-width="${slots[i].length > 1 ? 1.8 : 1.2}"/>`
    for (let j = 0; j < slots[i].length; j++) {
      const cy = 88 + j * 32
      art += `<rect x="${x + 10}" y="${cy}" width="${cw - 20}" height="26" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + cw / 2}" y="${cy + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${slots[i][j]}</text>`
    }
    if (slots[i].length === 2) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">pair</text>`
    }
    if (i === 7) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">alone</text>`
    }
  }
  art += `<text x="80" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">h(k) =</text>`
  art += `<text x="80" y="166" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">⌊8 · frac(A·k)⌋</text>`
  art += `<rect x="150" y="246" width="710" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
  art += `<text x="505" y="269" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">A = (√5 − 1)/2 = 0.6180339887498949 — the golden-ratio conjugate, one multiply and one truncate</text>`
  art += `<text x="505" y="290" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">no division, no primality requirement — and no magic: each key advances frac by frac(8A) = 0.944272, a slow glide</text>`
  art += `<rect x="150" y="318" width="710" height="66" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  art += `<text x="505" y="343" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST CENSUS — slots [2, 2, 1, 1, 0, 0, 7]: FOUR distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7</text>`
  art += `<text x="505" y="368" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">the golden-ratio constant did not cure this register — the cure was the prime modulus m = 7 of part A</text>`
  art += `<text x="490" y="412" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">seven keys sample seven points of a gentle glide — adjacent progression keys stay adjacent until the wrap, and the pairs are the receipt</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 430" role="img" aria-label="The multiplicative method applied to the register 7, 15, 23, 31, 39, 47, 55 with m equals 8 and the golden-ratio constant A equals 0.6180339887498949, using h of k equals floor of 8 times the fractional part of A times k. The table shows slot 0 holding the pair 39 and 47, slot 1 holding the pair 23 and 31, slot 2 holding the pair 7 and 15, slots 3 through 6 empty, and slot 7 holding 55 alone — the pinned census 2, 2, 1, 1, 0, 0, 7 with four distinct slots. The note box gives the constant and the honest conclusion: the golden-ratio constant did not cure this register; the cure was the prime modulus m equals 7." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="430" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MULTIPLICATIVE METHOD ON THE REGISTER — A = (√5 − 1)/2, m = 8</text>
  ${art}
</svg>`
}

/* Body figure — the universal-family census: all 272 functions as a
   histogram over collision pairs (112 / 128 / 32), the expected-pairs
   marker at 0.705882 and the C(4,2)/m = 1 bound. LINEAR axes. */
function alg54UniversalFamilySvg(): string {
  let art = ''
  const base = 360
  const top = 80
  const scale = (base - top) / 140
  for (const t of [0, 35, 70, 105, 140]) {
    const y = base - t * scale
    art += `<line x1="120" y1="${y}" x2="930" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="112" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="120" y1="${base}" x2="930" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const bar = (cx: number, count: number, fill: string, stroke: string): string => {
    const h = count * scale
    return `<rect x="${cx - 80}" y="${base - h}" width="160" height="${h}" fill="${fill}" fill-opacity="0.75" stroke="${stroke}" stroke-width="1.8"/>` +
      `<text x="${cx}" y="${base - h + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${count}</text>`
  }
  art += bar(180, 112, '#059669', '#059669')
  art += bar(460, 128, '#2563eb', '#2563eb')
  art += bar(740, 32, '#64748b', '#334155')
  const ex = 180 + 0.705882 * 280
  art += `<line x1="${ex}" y1="${top}" x2="${ex}" y2="${base}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="7 4"/>`
  art += `<text x="${ex - 8}" y="100" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">E[pairs] = 12/17 = 0.705882</text>`
  const bx = 180 + 280
  art += `<line x1="${bx}" y1="${top}" x2="${bx}" y2="${base}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 4"/>`
  art += `<text x="${bx + 8}" y="118" text-anchor="start" font-size="11" font-weight="700" fill="#7c3aed">the universal bound: C(4,2)/m = 1</text>`
  art += `<text x="180" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">0 pairs</text>`
  art += `<text x="460" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1 pair</text>`
  art += `<text x="740" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2 pairs</text>`
  art += `<text x="60" y="66" font-size="11" font-weight="700" fill="#334155">functions (count)</text>`
  art += `<text x="525" y="404" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">collision pairs per function — linear scale</text>`
  art += `<rect x="120" y="420" width="810" height="36" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="525" y="443" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">112 collision-free · 128 one-pair · 32 two-pair · 0 collapses — 192 total pairs = 272 × 12/17, every pair colliding in exactly 32 functions</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 470" role="img" aria-label="The universal-family census as a histogram over all 272 functions of the family h a b equals ((a k plus b) mod 17) mod 6 on the witness keys 2, 5, 10 and 14. On a linear count axis, 112 functions produce zero collision pairs, 128 produce exactly one pair, and 32 produce two pairs; a dashed blue marker sits at the expected pairs per function, 12 over 17 equals 0.705882, and a dashed purple marker marks the universal bound C of 4 choose 2 over m equals 1, which the expectation stays under. The strip below totals 192 colliding pairs and records that every one of the six witness pairs collides in exactly 32 functions and that zero functions collapse all four keys." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="470" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE UNIVERSAL-FAMILY CENSUS — ALL 272 FUNCTIONS, p = 17, m = 6, KEYS [2, 5, 10, 14]</text>
  ${art}
</svg>`
}

/* Body figure — the exact chaining census at n = 6, m = 4: a
   representative chain configuration plus the three tagged engine
   numbers (2.5, 1.625, 2.818359375). */
function alg54ChainingCensusSvg(): string {
  let art = ''
  const rows: Array<{ slot: string; keys: string[]; empty: boolean }> = [
    { slot: 'slot 0', keys: ['39', '47'], empty: false },
    { slot: 'slot 1', keys: ['23', '31'], empty: false },
    { slot: 'slot 2', keys: ['7', '15'], empty: false },
    { slot: 'slot 3', keys: [], empty: true },
  ]
  rows.forEach((r, i) => {
    const y = 84 + i * 62
    art += `<rect x="70" y="${y}" width="70" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="105" y="${y + 25}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${r.slot}</text>`
    r.keys.forEach((k, j) => {
      const x = 180 + j * 120
      art += `<rect x="${x}" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
      art += `<text x="${x + 45}" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${k}</text>`
      art += `<line x1="${x + 90}" y1="${y + 20}" x2="${x + 108}" y2="${y + 20}" stroke="#334155" stroke-width="1.6"/>`
      art += `<polygon points="${x + 108},${y + 15} ${x + 118},${y + 20} ${x + 108},${y + 25}" fill="#334155"/>`
    })
    if (r.empty) {
      art += `<rect x="180" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>`
      art += `<text x="225" y="${y + 25}" text-anchor="middle" font-size="11" font-weight="600" fill="#94a3b8">empty</text>`
      art += `<text x="300" y="${y + 25}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">an unsuccessful hit here costs 1 probe — the null check</text>`
    }
  })
  art += `<text x="300" y="352" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one representative configuration — the multiplicative witness's own placement of six keys (chains 2, 2, 2, 0) — NOT the census average</text>`
  art += `<text x="300" y="372" text-anchor="middle" font-size="10.5" fill="#64748b">its slot-averaged unsuccessful cost (3 + 3 + 3 + 1)/4 = 2.5 is an identity, (n + m)/m, for every configuration</text>`
  const chip = (y: number, stroke: string, big: string, l1: string, l2: string): string =>
    `<rect x="640" y="${y}" width="290" height="74" rx="10" fill="#ffffff" stroke="${stroke}" stroke-width="2"/>` +
    `<text x="785" y="${y + 30}" text-anchor="middle" font-size="17" font-weight="700" fill="${stroke}">${big}</text>` +
    `<text x="785" y="${y + 50}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${l1}</text>` +
    `<text x="785" y="${y + 66}" text-anchor="middle" font-size="10.5" fill="#64748b">${l2}</text>`
  art += chip(84, '#2563eb', '2.5', 'E[unsuccessful probes] = 1 + n/m', 'exact over all 4⁶ = 4096 assignments')
  art += chip(172, '#059669', '1.625', 'E[successful probes] = 1 + (n−1)/(2m)', 'half the chain lies behind the key, on average')
  art += chip(260, '#7c3aed', '2.818359375', 'E[max chain length] — the fragile statistic', 'averaged over all 4096; no single table owns it')
  art += `<text x="490" y="406" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">α = n/m = 6/4 = 1.5 — six keys, four slots, simple uniform hashing, all 4096 assignments enumerated</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430" role="img" aria-label="The exact chaining census at n equals 6 keys in m equals 4 slots under simple uniform hashing. On the left, one representative configuration with slot 0 holding the chain 39 then 47, slot 1 holding 23 then 31, slot 2 holding 7 then 15, and slot 3 empty — the multiplicative witness's own placement, chains 2, 2, 2, 0, which is not the census average; its slot-averaged unsuccessful cost of 3 plus 3 plus 3 plus 1 over 4 equals 2.5 is an identity for every configuration. On the right, three tagged engine numbers: expected unsuccessful probes 2.5 equals 1 plus n over m, expected successful probes 1.625 equals 1 plus n minus 1 over 2m, and expected maximum chain length 2.818359375, each exact over all 4096 assignments." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="430" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">CHAINING AT n = 6, m = 4 — THE EXACT CENSUS OVER ALL 4⁶ = 4096 ASSIGNMENTS</text>
  ${art}
</svg>`
}

/* Body figure — the balls-and-bins census: the exact E[max load] point
   at n = m = 6 (2.408179012) and the asymptotic frame sampled at
   n = 1000, 10⁶, 10⁹ (3.004472, 4.610671, 6.105410) against the
   comparison floor (10, 20, 30). LINEAR axes. */
function alg54MaxLoadChartSvg(): string {
  let art = ''
  const base = 400
  const topY = 60
  const yOf = (v: number): number => base - (v / 32) * (base - topY)
  for (let t = 0; t <= 30; t += 5) {
    const y = yOf(t)
    art += `<line x1="130" y1="${y}" x2="940" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="122" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="130" y1="${base}" x2="940" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const xs = [260, 480, 700, 920]
  const frame = [2.408179012, 3.004472, 4.610671, 6.105410]
  for (let i = 0; i < 3; i++) {
    art += `<line x1="${xs[i]}" y1="${yOf(frame[i])}" x2="${xs[i + 1]}" y2="${yOf(frame[i + 1])}" stroke="#059669" stroke-width="2.4"/>`
  }
  const dot = (x: number, v: number, stroke: string, fill: string): string =>
    `<circle cx="${x}" cy="${yOf(v)}" r="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
  for (let i = 0; i < 4; i++) art += dot(xs[i], frame[i], '#059669', '#ffffff')
  art += `<circle cx="${xs[0]}" cy="${yOf(frame[0])}" r="9" fill="none" stroke="#7c3aed" stroke-width="2"/>`
  const floors: Array<[number, number, string]> = [[xs[1], 10, '10'], [xs[2], 20, '20'], [xs[3], 30, '30']]
  for (let i = 0; i < 2; i++) {
    art += `<line x1="${floors[i][0]}" y1="${yOf(floors[i][1])}" x2="${floors[i + 1][0]}" y2="${yOf(floors[i + 1][1])}" stroke="#2563eb" stroke-width="2.4"/>`
  }
  for (const f of floors) art += dot(f[0], f[1], '#2563eb', '#ffffff')
  const lab = (x: number, v: number, text: string, fill: string, dy: number, anchor: string): string =>
    `<text x="${x}" y="${yOf(v) + dy}" text-anchor="${anchor}" font-size="11.5" font-weight="700" fill="${fill}">${text}</text>`
  art += lab(xs[0], frame[0], 'exact census 2.408179012', '#7c3aed', 22, 'middle')
  art += lab(xs[1], frame[1], '3.004472', '#059669', 24, 'middle')
  art += lab(xs[2], frame[2], '4.610671', '#059669', 24, 'middle')
  art += lab(xs[3], frame[3], '6.105410', '#059669', 24, 'end')
  art += lab(xs[1], 10, '10 — lg(1001) = 9.967226', '#2563eb', -12, 'middle')
  art += lab(xs[2], 20, '20', '#2563eb', -12, 'middle')
  art += lab(xs[3], 30, '30', '#2563eb', -12, 'end')
  const xt: Array<[number, string]> = [[xs[0], 'n = 6 (exact)'], [xs[1], 'n = 1000'], [xs[2], 'n = 10⁶'], [xs[3], 'n = 10⁹']]
  for (const t of xt) art += `<text x="${t[0]}" y="424" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${t[1]}</text>`
  art += `<text x="60" y="46" font-size="11" font-weight="700" fill="#334155">probes / comparisons</text>`
  art += `<text x="535" y="448" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">four sampled sizes, linear scale — the frame is plotted at its sampled points, not a continuous curve</text>`
  art += `<rect x="520" y="66" width="330" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<line x1="536" y1="88" x2="576" y2="88" stroke="#059669" stroke-width="2.4"/>`
  art += `<text x="584" y="92" font-size="11" font-weight="700" fill="#1e293b">E[max load] — frame lg n / lg lg n (expected)</text>`
  art += `<line x1="536" y1="116" x2="576" y2="116" stroke="#2563eb" stroke-width="2.4"/>`
  art += `<text x="584" y="120" font-size="11" font-weight="700" fill="#1e293b">comparison floor lg(n+1) (guaranteed)</text>`
  art += `<text x="535" y="474" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the frame adds about 1.5 probes per 1000× of n; the floor adds 10 comparisons — and the frame is an EXPECTATION, not a guarantee</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 490" role="img" aria-label="The max-load census and the asymptotic frame on linear axes. The green line is the expected maximum load, the frame lg n over lg lg n, sampled at four sizes: the exact balls-and-bins census point 2.408179012 at n equals m equals 6, circled in purple, then 3.004472 at n equals 1000, 4.610671 at n equals 10 to the sixth, and 6.105410 at n equals 10 to the ninth. The blue line is the guaranteed comparison floor lg of n plus 1, at about 10, 20 and 30 for the same three large sizes, with lg 1001 equals 9.967226 labeled at n equals 1000. The gap widens with size: the frame adds roughly 1.5 probes per thousandfold increase in n while the floor adds 10 comparisons, and the frame prices an expectation, not a guarantee." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="490" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MAX-LOAD CENSUS AND THE GLACIAL FRAME — E[max load] vs THE COMPARISON FLOOR</text>
  ${art}
</svg>`
}

export const blocks54b: Block[] = [
  {
    kind: 'heading',
    text: 'The multiplicative method: the golden-ratio constant, honestly priced',
  },
  {
    kind: 'para',
    text: 'Part A left the division method with a warning: a fixed modulus can share structure with the data, and our progression register shared all of it. The multiplicative method changes the arithmetic in a bid for independence from the keys\' shape. It works in two steps: multiply the key by a fixed constant A between 0 and 1, keep only the FRACTIONAL part of the product, then scale by the table size and floor: $h(k) = \\lfloor m \\cdot \\text{frac}(A \\cdot k) \\rfloor$. No division is performed, so the method is cheap on hardware; no primality is demanded of m, so it pairs naturally with power-of-two tables, where the scale-and-floor becomes a shift; and nothing about the key\'s low-order bits decides alone. The constant does all the work, and forty years of practice have converged on one classic choice.',
  },
  {
    kind: 'para',
    text: 'The classic choice is A = (√5 − 1)/2 = 0.6180339887498949, the conjugate of the golden ratio — Knuth\'s suggestion, drawn from the theory of irrational rotations. The intuition is worth one sentence: for an irrational A, the sequence of fractional parts frac(A·k) can never land exactly on an integer, and the golden-ratio conjugate is the irrational that stays FARTHEST from integers longest — the constant that spreads successive fractional parts around the interval [0, 1) as evenly as the mathematics of rotation allows. That is a real, provable spreading property, and it is why this constant survives in textbooks. But notice what the property is: a statement about the average behavior of many multiples, not a promise about seven particular keys. Our register will price the difference.',
  },
  {
    kind: 'table',
    caption: 'The multiplicative walk, key by key: A = 0.6180339887498949, m = 8, h(k) = ⌊8 · frac(A·k)⌋.',
    head: ['key k', 'A·k', 'frac(A·k)', '8 · frac(A·k)', 'slot h(k)'],
    rows: [
      ['7', '4.326238', '0.326238', '2.609903', '2'],
      ['15', '9.270510', '0.270510', '2.164079', '2'],
      ['23', '14.214782', '0.214782', '1.718254', '1'],
      ['31', '19.159054', '0.159054', '1.272429', '1'],
      ['39', '24.103326', '0.103326', '0.826604', '0'],
      ['47', '29.047597', '0.047597', '0.380780', '0'],
      ['55', '33.991869', '0.991869', '7.934955', '7'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The multiplicative table on the register: slots [2, 2, 1, 1, 0, 0, 7] — four distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7. The golden-ratio constant does not cure this register; the cure was the prime modulus.',
    svg: alg54MultiplicativeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the census off the table and the figure: the seven slots are [2, 2, 1, 1, 0, 0, 7] — FOUR distinct slots, with the pairs (7, 15) at slot 2, (23, 31) at slot 1, (39, 47) at slot 0, and 55 alone at slot 7. Against part A\'s division census this is progress — four usable slots instead of one — and against the golden constant\'s reputation it is a rebuke. The mechanism is visible in the fractional-part column: since A·(7 + 8j) = 7A + 8Aj, each step of the progression advances the fractional part by frac(8·A) = 0.944272 — equivalently, backwards by 0.055728 — so the seven fracs glide 0.326238, 0.270510, 0.214782, 0.159054, 0.103326, 0.047597, and then wrap to 0.991869. Adjacent keys of the progression sample adjacent points of a gentle glide, and the golden constant\'s even spreading, which needs MANY sample points to manifest, has only seven to work with. The result is three tidy clumps and a loner.',
  },
  {
    kind: 'para',
    text: 'The lesson is the one this seat keeps buying tickets to. The golden-ratio constant is a good DEFAULT — its spreading property is real and it pays off on large, unstructured registers — but it is still ONE FIXED FUNCTION, and part A\'s warning applies to it verbatim: any fixed function can be defeated by input constructed to its arithmetic. Our register was not even adversarial; it was an ordinary progression, the most common shape in real data, and it still produced three collisions where the prime modulus of part A produced none. Honest bookkeeping says: multiplicative hashing costs one multiply instead of one divide, tolerates any m, and delivers no cure for structure. The cure has to come from somewhere else — from randomizing the function itself.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'No magic constant',
    text: 'It is tempting to read the multiplicative method as folklore does — "the golden constant fixes hashing" — and the honest census is the antidote. Slots [2, 2, 1, 1, 0, 0, 7] is a fine bill for a one-multiply method, but it is not a cure: four distinct slots, three collision pairs, on seven keys that the division method handled perfectly at m = 7. Constants spread; they do not guarantee. The only machinery in this seat that bounds collisions for ANY register is the universal family below, and its bound holds because the function is drawn at random — not because a constant is golden.',
  },
  {
    kind: 'heading',
    text: 'Universal hashing: making the randomness lawful',
  },
  {
    kind: 'para',
    text: 'Here is the disease, named precisely. A fixed hash function partitions the universe once and forever, and an input that knows the partition can pile any slot it likes — our progression register did it by accident, and an adversary does it on purpose. The cure is to move the randomness from the DATA to the FUNCTION: fix a family H of hash functions, and at setup time draw one h from H uniformly at random, committing to it only for the life of the table. The keys may be chosen by an adversary who knows H perfectly — the adversary cannot know which member was drawn. The analysis question becomes: what does a random member of H do to any FIXED set of keys? A family is called UNIVERSAL when it answers well: for every pair of distinct keys x and y, at most |H|/m members of H send them to the same slot. Equivalently, drawing h at random makes the collision probability of any fixed pair at most 1/m — no assumption about the keys\' distribution is needed, because the randomness is ours.',
  },
  {
    kind: 'equation',
    latex: 'h_{a,b}(k) = ((a \\cdot k + b) \\bmod p) \\bmod m, \\quad a \\in \\{1, \\dots, p-1\\}, \\; b \\in \\{0, \\dots, p-1\\}',
    note: 'The mod-mod family: p a prime at least as large as the universe, m the table size. It has (p−1)·p members, and it is universal — the engine verifies the bound exactly on our witness below.',
  },
  {
    kind: 'para',
    text: 'Our witness family is the smallest clean instance of that construction. Take p = 17 (prime), m = 6, and the four-key register X = [2, 5, 10, 14]. The family holds (p − 1)·p = 16 × 17 = 272 functions — one for every choice of a from 1 through 16 and b from 0 through 16 — and the engine enumerated ALL 272, every function evaluated on all four keys. No sampling, no Monte Carlo: the census below is exact, the way this chapter\'s censuses always are. The witness keys are deliberately small so the arithmetic can be checked by hand — the L2 exercises walk two members of the family digit by digit, one from each side of the census.',
  },
  {
    kind: 'example',
    title: 'Evaluating one member of the family: a = 3, b = 4 on the witness',
    steps: [
      'Take the member h with a = 3, b = 4 from the p = 17, m = 6 family, so h(k) = ((3k + 4) mod 17) mod 6, and evaluate the witness key k = 2: 3·2 + 4 = 10, then 10 mod 17 = 10, then 10 mod 6 = 4 — slot 4.',
      'Now, k = 5: 3·5 + 4 = 19, and 19 mod 17 = 2, and 2 mod 6 = 2 — slot 2; k = 10: 3·10 + 4 = 34, and 34 mod 17 = 0, and 0 mod 6 = 0 — slot 0.',
      'Now, k = 14: 3·14 + 4 = 46, and 46 mod 17 = 46 − 34 = 12, and 12 mod 6 = 0 — slot 0, the same slot as k = 10: this member collides exactly the pair (10, 14).',
      'So, the member\'s census is [4, 2, 0, 0] — one colliding pair out of the six possible pairs, which places it among the 128 one-pair functions of the family\'s histogram, safely away from the 32 two-pair functions and far from any collapse.',
    ],
    answer: 'h with a = 3, b = 4 sends the witness to slots [4, 2, 0, 0] — one colliding pair, (10, 14); a typical member of a lawful family, not a defective one.',
  },
  {
    kind: 'para',
    text: 'Now the family\'s whole bill, exactly. Across all 272 functions on the four-key witness there are 192 colliding pairs in total, so the expected number of collision pairs per function is 192/272 = 12/17 = 0.705882. The universal property demands that this expectation be at most C(4, 2)/m = 6/6 = 1, and it is — with room to spare, because the mod-mod construction undershoots its allowance: each individual pair collides in exactly 32 of the 272 functions, a probability of 32/272 = 2/17 ≈ 0.117647, comfortably under the 1/m = 1/6 ≈ 0.166667 that universality promises. The distribution has three tiers: 112 of the 272 functions produce ZERO collisions on the witness, 128 produce exactly one pair, and 32 produce two pairs. And no member of the family collapses all four keys into one slot — zero functions out of 272 manage the failure mode that m = 8 inflicted on part A\'s register without any adversary\'s help.',
  },
  {
    kind: 'figure',
    caption: 'The census of all 272 functions by collision-pair count: 112 collision-free, 128 one-pair, 32 two-pair; the expected pairs per function is 12/17 = 0.705882, under the universal bound C(4,2)/m = 1; every pair collides in exactly 32 functions.',
    svg: alg54UniversalFamilySvg(),
  },
  {
    kind: 'derivation',
    title: 'The universal property: expected pairs bounded by C(|X|, 2)/m',
    statement: 'Price the expected number of colliding pairs for a fixed key set X under a function drawn uniformly from a universal family, and verify the bound on the 272-function census.',
    steps: [
      { label: 'the pairwise probability', formula: '\\Pr[h(x) = h(y)] \\le \\frac{1}{m} \\quad \\text{for all fixed } x \\ne y', explanation: 'The definition of a universal family says at most |H|/m of its members collide a given distinct pair, so a uniform draw collides it with probability at most 1/m. On our witness the bound is tight in structure and loose in value: each of the six pairs collides in exactly 32 of 272 functions, and 32/272 = 2/17 ≈ 0.117647 sits under 1/6 ≈ 0.166667.' },
      { label: 'linearity over the pairs', formula: '\\mathbb{E}[\\text{pairs}] = \\sum_{\\{x, y\\} \\subseteq X} \\Pr[h(x) = h(y)] \\le \\binom{|X|}{2} \\Big/ m', explanation: 'The expected number of colliding pairs is the sum, over all pairs, of their collision probabilities — linearity of expectation needs no independence, which is exactly why the argument survives an adversarial choice of X. The witness has C(4, 2) = 6 pairs, each capped at 1/6.' },
      { label: 'the census verification', formula: '\\frac{12}{17} = 0.705882 \\le \\binom{4}{2}/6 = 1', explanation: 'The engine\'s exact census totals 192 colliding pairs over 272 functions, giving 192/272 = 12/17 ≈ 0.705882 — the bound holds with margin, and the margin is the construction undershooting its allowance pair by pair (2/17 against 1/6).' },
      { label: 'what it does not promise', formula: '\\text{pairs are capped; chains are not}', explanation: 'The property prices PAIRS in expectation over the family draw — it says nothing directly about the longest chain, and a specific drawn member can still collide the witness: 128 members carry one pair and 32 carry two. Occupation of the worst slot is a different census, taken in the balls-and-bins section below.' },
      { label: 'the zero-collapse fact', formula: '\\text{functions collapsing all four keys} = 0', explanation: 'Among all 272 members, none sends all four witness keys to one slot — a census fact of this family on this witness, reported exactly as enumerated. It is the family\'s most visible break with the m = 8 failure, where one fixed function achieved a seven-way pile-up without any randomization at all.' },
    ],
    result: 'For any fixed keys X, a universal family delivers E[collision pairs] ≤ C(|X|, 2)/m — verified exactly at 12/17 = 0.705882 ≤ 1 over all 272 functions, with 112 collision-free members and zero collapses.',
  },
  {
    kind: 'heading',
    text: 'Chaining: the exact census at n = 6, m = 4',
  },
  {
    kind: 'para',
    text: 'Universal hashing lawfully randomizes WHERE keys go; chaining is the discipline that lives with wherever they went. Each slot keeps a linked list — every key that hashes to slot j joins slot j\'s chain — so search cost is a walk: unsuccessful searches walk the whole chain plus the null check, successful searches stop partway. The single number governing the walks is the load factor α = n/m, which at n = 6 keys and m = 4 slots reads α = 1.5. The model is simple uniform hashing: each key lands in each slot with probability 1/4, independently of the others. And because the model is fully specified, the engine can do what this chapter always does — enumerate the ENTIRE probability space. Each of the 6 keys independently chooses one of 4 slots, so there are 4⁶ = 4096 assignments, and the census averages every statistic over all of them, exactly.',
  },
  {
    kind: 'figure',
    caption: 'The chaining census at n = 6, m = 4: a representative configuration (chains 2, 2, 2, 0 — the multiplicative witness\'s placement, not the average) beside the three exact engine numbers — 2.5 unsuccessful, 1.625 successful, 2.818359375 expected max chain.',
    svg: alg54ChainingCensusSvg(),
  },
  {
    kind: 'derivation',
    title: 'Chaining, unsuccessful: E[probes] = 1 + alpha',
    statement: 'Derive the expected probe count of an unsuccessful search under simple uniform hashing, and verify the exact census value 2.5 at n = 6, m = 4.',
    steps: [
      { label: 'what a failed walk pays', formula: '\\text{probes} = 1 + \\text{(keys in the queried chain)}', explanation: 'An unsuccessful search walks every stored key in its chain, comparing against each, and then performs the null check that ends the list — one probe per chain occupant plus one. The bill depends only on the length of the chain the query lands in.' },
      { label: 'average over the slots — an identity', formula: '\\frac{1}{m}\\sum_{j} (c_j + 1) = \\frac{n + m}{m} = 1 + \\frac{n}{m}', explanation: 'The chain lengths c_j of ANY fixed table sum to n, so the average unsuccessful cost over the m slots is (n + m)/m = 1 + α — an identity that holds for every configuration, fair or terrible. The model\'s randomness is needed only for one thing: that the QUERY lands uniformly, as it does when the query key is unknown to the table.' },
      { label: 'the uniform model supplies the mean', formula: '\\mathbb{E}[c_j] = \\frac{n}{m} = \\alpha = 1.5', explanation: 'Under simple uniform hashing each of the n keys contributes 1/m to slot j, so the expected chain length is α; at n = 6, m = 4 the load is 1.5, and the formula prices an unsuccessful search at 1 + 1.5 = 2.5 probes.' },
      { label: 'the exact census', formula: '\\text{all } 4096 \\text{ assignments} \\;\\Rightarrow\\; 2.5 \\text{ exactly}', explanation: 'The engine enumerated all 4096 assignments and averaged the probe count of an unsuccessful lookup into slot 0 over every one of them — the result is 2.5 exactly, the formula\'s value to the digit, because the identity in the second step makes the model average and the slot average coincide.' },
      { label: 'expectation, not configuration', formula: '\\mathbb{E} = 2.5 \\;\\ne\\; \\text{every table}', explanation: 'Individual assignments stray far from 2.5 — the all-in-one-slot assignment makes an unsuccessful probe cost 7 — but the census averages over the model, and the model\'s average is exactly 1 + α. That is the shape of every honest hashing claim this seat makes.' },
    ],
    result: 'E[unsuccessful probes] = 1 + α = 2.5 exactly at n = 6, m = 4 — an identity in the chain lengths, confirmed by enumerating all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'derivation',
    title: 'Chaining, successful: E[probes] = 1 + (n−1)/(2m)',
    statement: 'Derive the expected probe count of a successful search under simple uniform hashing, and verify the exact census value 1.625 at n = 6, m = 4.',
    steps: [
      { label: 'what a found key pays', formula: '\\text{probes} = 1 + \\text{(chain mates stored after it)}', explanation: 'A successful search for key x walks x\'s chain from the head, comparing against the keys stored AHEAD of x — under head insertion, those are exactly the mates that were inserted after x. The bill is one plus the number of chain mates that arrived later.' },
      { label: 'the pairwise count', formula: '\\text{each of } n - 1 \\text{ others contributes } \\frac{1}{2} \\cdot \\frac{1}{m}', explanation: 'Take any other key y: it lands in x\'s slot with probability 1/m, and IF it does, the order of arrival makes it land after x half the time — so y adds 1/(2m) to x\'s expected tail. Summing over the n − 1 other keys gives (n − 1)/(2m); no independence between the keys is required, only the uniform model per key.' },
      { label: 'the exact value', formula: '1 + \\frac{5}{8} = 1.625 \\text{ exactly}', explanation: 'At n = 6, m = 4 the tail is (6 − 1)/(2·4) = 5/8 = 0.625, so the formula prices a successful search at 1.625 probes. The engine\'s census scores every key of every one of the 4096 assignments and averages — 1.625 exactly, the formula to the digit.' },
      { label: 'successful versus unsuccessful', formula: '2.5 - 1.625 = 0.875', explanation: 'The successful walk is cheaper because it stops mid-chain — on average HALF of the key\'s own chain lies behind it, so its expectation is roughly 1 + α/2 rather than 1 + α. The gap 0.875 at α = 1.5 is the honest geometry of chains, not an artifact of the witness.' },
      { label: 'what the model integrates over', formula: '\\text{assignments and arrival orders}', explanation: 'The census holds the register\'s insertion order fixed and lets the model randomize slots; the 1/(2m) half-factor does the work of averaging over arrival orders analytically. The exact number 1.625 is therefore the model\'s full bill, not one table\'s — the representative configuration in the figure, whose per-key cost is 1.5, sits below it honestly.' },
    ],
    result: 'E[successful probes] = 1 + (n − 1)/(2m) = 1.625 exactly at n = 6, m = 4 — half the chain behind the key on average, verified over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'para',
    text: 'The third number in the census is the one to respect. E[max chain length] = 2.818359375 averages the LONGEST chain over all 4096 assignments — and it is the fragile statistic, the one whose behavior is governed by the tail rather than the mean. The representative configuration drawn in the figure has max chain 2, below the expectation, while other assignments reach 4, 5, even 7; the average lands at 2.818359375. Notice also what the figure\'s note says about the identity: for THAT configuration the slot-averaged unsuccessful cost is (3 + 3 + 3 + 1)/4 = 2.5 — the identity (n + m)/m at work — which equals the model\'s expectation even though the configuration itself is not average. The unsuccessful number is robust because it is an identity in the loads; the max-chain number is delicate because it is a tail. That fragility is the subject of the last section.',
  },
  {
    kind: 'heading',
    text: 'Balls into bins: the max load and the glacial frame',
  },
  {
    kind: 'para',
    text: 'Strip chaining down to its skeleton and the classical occupancy problem appears: throw n balls into m bins uniformly at random and ask how crowded the WORST bin gets. The balls are keys, the bins are slots, and the max load is the longest chain — the number that determines the worst probe count a real table will suffer. The balanced look of α = 1 is deceiving, because the max load is not the average load. Our exact witness: n = m = 6, all 6⁶ = 46,656 assignments enumerated by the engine, E[max load] = 2.408179012. Six balls, six bins, perfectly balanced load — and the fullest bin still averages more than 2 occupants. Occupancy is the price the worst slot pays for everyone else\'s comfort, and it is charged even at the fairest load.',
  },
  {
    kind: 'derivation',
    title: 'The occupancy frame: E[max load] = Θ(lg n / lg lg n)',
    statement: 'Sketch why the expected maximum load grows like lg n over lg lg n, verify the exact witness 2.408179012 at n = m = 6, and sample the frame at the three pinned sizes against the comparison floor.',
    steps: [
      { label: 'the tail of one bin', formula: '\\Pr[\\text{one bin holds at least } t] \\le \\binom{n}{t} \\Big/ \\underbrace{m \\cdot m \\cdots m}_{t \\text{ factors}}', explanation: 'A fixed set of t balls lands together in one bin with probability (1/m) raised to t, and there are C(n, t) such sets — the union bound prices one bin\'s tail. At balanced load the tail thins rapidly in t, because each extra occupant divides the probability by another factor of m over roughly t.' },
      { label: 'the union bound and the saddle', formula: 't_{\\text{saddle}} \\approx \\frac{\\lg n}{\\lg \\lg n}', explanation: 'Requiring the union bound to die across all m bins solves to the saddle point t with m·(en/m) raised to t below 1 — the classical balls-and-bins analysis, which locates the fullest bin near lg n divided by lg lg n. The double logarithm in the denominator is the tail\'s signature: the max load grows far slower than lg n itself.' },
      { label: 'the exact witness', formula: 'n = m = 6, \\; \\text{all } 46656 \\text{ assignments} \\;\\Rightarrow\\; \\mathbb{E}[\\max] = 2.408179012', explanation: 'The engine enumerated all 46,656 assignments of six balls to six bins and averaged the maximum load — 2.408179012, the frame\'s small-scale anchor. Even at α = 1 the expected longest chain exceeds 2, which is why the census matters: intuition anchored on the mean load would have guessed 1.' },
      { label: 'the sampled frame', formula: '\\text{sampled: } 3.004472, \\; 4.610671, \\; 6.105410', explanation: 'The frame lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — each thousandfold increase in n buys only about 1.5 more probes in the worst slot, against a comparison floor that climbs 10, 20, 30. Glacial is the honest adjective: the expected max load would still be single-digit when the table holds a billion keys.' },
      { label: 'what the frame is not', formula: '\\text{an expectation over the model}', explanation: 'The frame prices the AVERAGE longest chain under uniform hashing — not a guarantee for any fixed table, and not a defense against a fixed function defeated by structure: part A\'s register at m = 8 had a max load of 7 on seven keys. Guarantee-shaped thinking belongs to the balanced trees of seats 5.1 through 5.3; hashing pays in expectation and says so.' },
    ],
    result: 'E[max load] = Θ(lg n / lg lg n) — exact witness 2.408179012 at n = m = 6; sampled frame 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹, against guaranteed floors of 10, 20, 30.',
  },
  {
    kind: 'figure',
    caption: 'The max-load census: the exact point 2.408179012 at n = m = 6, then the frame lg n / lg lg n sampled at 3.004472 (n = 1000), 4.610671 (10⁶), 6.105410 (10⁹) — against the guaranteed comparison floors 10, 20, 30 (lg(1001) = 9.967226 at n = 1000).',
    svg: alg54MaxLoadChartSvg(),
  },
  {
    kind: 'para',
    text: 'Read the chart as two laws diverging. The blue line is the comparison floor — the decision-tree price that seats 5.1 through 5.3 paid and that NO comparison machine can duck: about 10 comparisons at a thousand keys (lg(1001) = 9.967226), about 20 at a million, about 30 at a billion, tripling as n grows a billionfold. The green line is the occupancy frame: 3.004472 at a thousand keys, 4.610671 at a million, 6.105410 at a billion — each thousandfold increase in n buys roughly 1.5 probes, because lg lg n barely moves. The gap between the lines is the randomized advantage, and it widens without bound; at a billion keys the worst slot expects about 6 probes while a perfect comparison machine needs 30. But the chart\'s caption says what the green line is: an EXPECTATION over the model, earned by a hash family and a random draw, not a promise any fixed table can bank.',
  },
  {
    kind: 'para',
    text: 'One last census ties the seat to a birthday party. Throw 23 keys at 365 slots — the birthday setting — and the expected number of COLLIDING PAIRS is 23 × 22/(2 × 365) = 0.693151, already past half a pair before the keys are a twentieth of the slots. That expected-pairs number is what the engine pins, and it is the right currency for the same reason the universal family\'s census was: pairs, not per-key failure rates, are what collisions cost a table. (The classic probability that at least two of the 23 share a birthday is a different statistic, about a coin flip; our discipline quotes only engine-verified numbers, and that probability is not in this seat\'s engine.) The lesson stands on its own: at m = 365 and n = 23 the load is 0.063, nearly empty by the α = n/m arithmetic — and still the expected pair count clears one half. Collisions arrive early; the machinery of this seat is what makes their arrival predictable.',
  },
  {
    kind: 'formula',
    name: 'Chaining, unsuccessful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\alpha',
    note: 'One probe per chain occupant plus the null check. An identity in the loads — (n + m)/m averaged over slots — verified exactly at 2.5 for n = 6, m = 4 over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'formula',
    name: 'Chaining, successful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\frac{n - 1}{2m}',
    note: 'Each other key adds 1/(2m) to the expected tail; exactly 1.625 at n = 6, m = 4. Half of the key\'s own chain lies behind it, on average.',
  },
  {
    kind: 'formula',
    name: 'The occupancy frame',
    latex: '\\mathbb{E}[\\max \\text{ load}] = \\Theta\\!\\left( \\frac{\\lg n}{\\lg \\lg n} \\right)',
    note: 'The worst slot\'s expected burden. Exact witness 2.408179012 at n = m = 6; sampled 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — glacial growth, expectation not guarantee.',
  },
  {
    kind: 'para',
    text: 'Part B is done, and the probabilistic spine is complete: a fixed function priced and found defeatable, a universal family enumerated and found lawful, chaining\'s two walk expectations derived and confirmed to the digit, and the occupancy frame anchored at an exact witness. What remains is to assemble the ledger. Part C puts the EXPECTED numbers and the GUARANTEED numbers side by side at the same table sizes, draws the honest conclusion about what hashing buys and what it cannot, and then walks the full exercise ladder — twelve of them, from mod reads to the universal-bound essay — before the chapter closes.',
  },
]
