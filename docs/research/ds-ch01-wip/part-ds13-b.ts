import type { Block } from '../../../src/data/library/types'

/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit B
   Section 3: the ladder walked rung by rung — O(log n), O(n),
   O(n log n), O(n²). Body figure 2: the doubling stair.
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Body figure — THE DOUBLING STAIR: n doubling 60 → 1,920 along a
   log-spaced horizontal, the binary worst case 6 → 11 rising exactly
   one step per doubling, with the mela (1,200) marked on the top rung. */
function ds13DoublingStairSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rungs = [
    { n: '60', p: 6 },
    { n: '120', p: 7 },
    { n: '240', p: 8 },
    { n: '480', p: 9 },
    { n: '960', p: 10 },
    { n: '1,920', p: 11 },
  ]
  const xAt = (i: number) => 140 + i * 100
  const yAt = (p: number) => 300 - (p - 6) * 38
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 800 392" role="img" aria-label="The doubling stair: the binary worst case grows by exactly one probe per doubling of the manifest — 60 needs 6 probes, 120 needs 7, 240 needs 8, 480 needs 9, 960 needs 10, and 1,920 needs 11. The 1,200-passenger Mela Special is marked between the last two rungs, priced at 11 probes, the same height as 1,920.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the doubling stair — each doubling of the manifest adds exactly one probe</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">binary worst case ⌈log₂ n⌉ on six manifests, 60 through 1,920 · the horizontal axis is log-spaced in n</text>`,
  )
  // the probes axis
  p.push(`<line x1="96" y1="96" x2="96" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  p.push(`<text x="96" y="84" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">probes</text>`)
  for (let q = 6; q <= 11; q++) {
    p.push(`<line x1="90" y1="${yAt(q)}" x2="96" y2="${yAt(q)}" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="82" y="${yAt(q) + 4.5}" text-anchor="end" font-family="${font}" font-size="12.5" fill="#64748b">${q}</text>`,
    )
  }
  // the staircase: tread at each rung's level, one riser per doubling
  let d = `M ${xAt(0)} ${yAt(6)}`
  for (let i = 1; i < rungs.length; i++) {
    d += ` L ${xAt(i)} ${yAt(rungs[i - 1].p)} L ${xAt(i)} ${yAt(rungs[i].p)}`
  }
  d += ` L 700 ${yAt(11)}`
  p.push(`<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>`)
  // the rung markers and their n → probes pairs, above each tread midpoint
  rungs.forEach((r, i) => {
    const xMid = i < rungs.length - 1 ? (xAt(i) + xAt(i + 1)) / 2 : 670
    p.push(`<circle cx="${xAt(i)}" cy="${yAt(r.p)}" r="6.5" fill="#2563eb"/>`)
    p.push(
      `<text x="${xMid}" y="${yAt(r.p) - 11}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">${r.n} → ${r.p}</text>`,
    )
  })
  // the mela: 1,200 sits log-spaced between 960 and 1,920, priced 11
  const melaX = xAt(4) + 100 * (Math.log2(1200 / 960))
  p.push(`<rect x="${melaX - 6}" y="${yAt(11) - 6}" width="12" height="12" transform="rotate(45 ${melaX} ${yAt(11)})" fill="#d97706"/>`)
  p.push(
    `<text x="${melaX - 16}" y="${yAt(11) - 26}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#d97706">the mela: 1,200 → 11</text>`,
  )
  // the n axis: ticks at the rungs, ×2 between them
  p.push(`<line x1="96" y1="322" x2="700" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  rungs.forEach((r, i) => {
    p.push(`<line x1="${xAt(i)}" y1="322" x2="${xAt(i)}" y2="328" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="${xAt(i)}" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">${r.n}</text>`,
    )
    if (i < rungs.length - 1) {
      p.push(
        `<text x="${(xAt(i) + xAt(i + 1)) / 2}" y="344" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">×2</text>`,
      )
    }
  })
  p.push(
    `<text x="400" y="370" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">manifest size n — one equal step per doubling (a log-spaced axis), and the worst case climbs one probe per step</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Ladder, Walked Rung by Rung' },

  { kind: 'para', text: 'The constant class sits alone at the bottom of the register, paying nothing as the world grows. The four rungs above it each answer growth with a different habit, and the festival world — sixty passengers at the small end, twelve hundred at the mela — prices them all without a single made-up number. This section walks the ladder one rung at a time: the class, its railway witness, its exact count, and the habit its bill shows when the platform crowd doubles. Keep lesson 1.1’s binary walk in your fingers as you climb: positions 8, 12, 10 and 11 were four probes on fifteen names, every probe a read and a verdict, and every rung below is that same walk, scaled.' },

  { kind: 'para', text: 'The logarithmic rung first, because it is the rung the sorted manifest bought. Lesson 1.1 established the bargain: a sorted roster answers a binary search in at most $\\lceil \\log_2 n \\rceil$ probes, because each probe halves the live range and hands back a verdict — too small, too large, found. On the festival’s 60-passenger manifest the worst case is 6 probes, exactly: $2^5 = 32 < 60 \\le 64 = 2^6$, so $\\lceil \\log_2 60 \\rceil = 6$. On the mela’s 1,200-passenger manifest it is 11, exactly: $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$. Hold the two side by side and the rung’s famous cruelty to large $n$ appears: twenty times the passengers — $1{,}200 / 60 = 20$ — cost five extra probes, $11 - 6$. A crowd twenty times larger pays a bill under twice as tall. No other rung of the ladder forgives growth so completely, and no rung is quoted more often in the chapters ahead.' },

  { kind: 'para', text: 'The rung’s habit, stated as a law: every doubling of the manifest adds exactly one probe. Doubling from 60 to 120 pushes the worst case from 6 to 7; doubling again to 240 gives 8; then 480 gives 9, 960 gives 10, and 1,920 gives 11. Six rungs of the ladder, one probe per doubling, never a half and never a skip — the pin ledger certifies every rung. The figure below draws the law as a staircase, and the mela is marked where it actually stands: 1,200 sits between 960 and 1,920, so it shares the top rung’s price — 11 probes — with a manifest more than half again its size. That is the whole character of the logarithm in one drawing: the stair’s tread stretches on forever, and the risers never grow.' },

  { kind: 'derivation', title: 'Why Six, Exactly: the Halving Chain', statement: 'The binary worst case on $n$ sorted names is $\\lceil \\log_2 n \\rceil$ probes. For the festival manifest, $n = 60$ — and the count can be watched happening.', steps: [
    { label: 'open the range', formula: '60', explanation: 'The whole sorted manifest is live: any of the 60 names could still be the quarry.' },
    { label: 'probe 1 halves', formula: '60 \\to 30', explanation: 'The middle name is read and compared; the verdict kills half the live range.' },
    { label: 'probe 2 halves', formula: '30 \\to 15', explanation: 'Another read, another verdict; fifteen names remain live.' },
    { label: 'probe 3 halves', formula: '15 \\to 8', explanation: 'The ceiling takes 7.5 up to 8 — a live range cannot hold half a name.' },
    { label: 'probes 4 to 6', formula: '8 \\to 4 \\to 2 \\to 1', explanation: 'Three more halvings take the live range down to a single name; the sixth verdict is the last any walk could possibly need.' },
  ], result: 'Six halvings take 60 names to one: $\\lceil \\log_2 60 \\rceil = 6$ — exact, never “about”. The same chain takes 1,200 to 1 in eleven halvings — 600, 300, 150, 75, 38, 19, 10, 5, 3, 2, 1 — which is why the mela pays 11.' },

  { kind: 'figure', caption: 'The doubling stair: the binary worst case rises by exactly one probe per doubling of the manifest — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11. The horizontal axis is log-spaced (one equal step per doubling); the 1,200-passenger Mela Special is marked between the last two rungs, priced at the top rung’s 11 probes.', svg: ds13DoublingStairSvg() },

  { kind: 'example', title: 'Illustration 2. Walk the doubling ladder from festival to mela.', steps: [
    'Take the festival rung: 60 passengers, binary worst case $\\lceil \\log_2 60 \\rceil = 6$ — the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$ certifies it.',
    'So, double once: 120 passengers sit between $2^6 = 64$ and $2^7 = 128$, so $\\lceil \\log_2 120 \\rceil = 7$ — one probe added, exactly.',
    'Now, keep climbing: 240 sits between 128 and 256, so 8 probes; 480 between 256 and 512, so 9; 960 between 512 and 1,024, so 10; 1,920 between 1,024 and 2,048, so 11.',
    'Check the mela against the ladder: 1,200 also sits between 1,024 and 2,048, so it pays the top rung’s price — 11 probes — side by side with 1,920, though it is barely over half that size.',
    'Hence the twenty-fold honesty, recited: $1{,}200 / 60 = 20$ times the passengers for $11 - 6 = 5$ extra probes — the logarithm’s gift, and the reason the sorted manifest was worth buying in lesson 1.1.',
  ], answer: 'The ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — every doubling adds exactly one probe, and the mela’s 1,200 pays the top rung’s 11.' },

  { kind: 'para', text: 'One rung up, the logarithm’s generosity ends and linearity begins its honest arithmetic. The roll call needs every name: the conductor walks the manifest front to back, reads each berth’s passenger aloud, and ticks the chart — sixty names, sixty probes, nothing skipped and nothing read twice. The linear class $O(n)$ is exactly this shape: a constant amount of work per element, paid on every element, because the question itself — is everyone aboard? — cannot be answered without touching everyone. The mela’s roll call pays 1,200. And when a question genuinely needs all the data, linear is not a failure of imagination; it is the floor. Lesson 1.1 measured the same shape from the other side: the average successful name search on the festival’s 60 paid 30.5 probes — $(1 + 60)/2$ — which is also linear, merely with a smaller constant in front. The register prices both at $O(n)$ and does not apologise: average and worst case are different promises, and a table that quotes one while implying the other is lying twice.' },

  { kind: 'algorithm', title: 'The roll call — the O(n) witness', lines: [
    { code: 'roll call over the manifest of n passengers:', note: 'the request: every name, once' },
    { code: '  for i from 1 to n:', note: 'one pass — no skipping, no revisiting' },
    { code: '    read manifest[i]', note: 'one probe: one read, one comparison against the chart' },
    { code: '    tick the name aloud', note: 'the work the read buys' },
  ], note: 'Every name is read exactly once: the price is n probes — 60 for the festival, 1,200 for the mela. The loop shape is the class: one pass, constant work per step, and no shortcut, because the question needs every answer.' },

  { kind: 'para', text: 'The fourth rung is the first borrowed one, and the honesty here is the point of the whole lesson. Sorting the festival’s 60-name manifest once — a good comparison sort — costs the scale $60 \\times 6 = 360$ probe-units: roughly one binary-worst-case round of comparisons per name. Why that shape, and not something cheaper? The honest answer is that the proof does not live in this book. The recurrences that describe divide-and-conquer sorting — equations of the shape $T(n) = 2T(n/2) + n$ — are the *Algorithms* book’s material; so is the master method that solves them; so is the classical lower bound saying that comparison sorting itself cannot beat the $n \\log n$ scale in the worst case. This book takes the price the way an engineer takes a supplier’s quote: cited, trusted for this chapter’s arithmetic, and verified in the lender’s own chapters. The register reads $O(n \\log n)$, the festival pays 360, the mela pays $1{,}200 \\times 11 = 13{,}200$, and the pin ledger banks every figure.' },

  { kind: 'para', text: 'Price the sort against what it buys, because 360 is not a cost — it is an investment. Unsorted, every name search on the festival manifest pays the linear price, 60 probes worst case; sorted, every search pays 6. Compare the two programs over $k$ searches: sort-then-search pays $360 + 6k$; search-the-unsorted-manifest pays $60k$. At $k = 6$ the unsorted program still leads, 360 to 396; at $k = 7$ the sorted program takes the lead for good, 402 to 420, and every search after that widens the gap by 54 probes. Seven searches — one week of the festival’s booking office — and the sort has paid for itself. This little piece of arithmetic is the entire business case for every sorted structure in this book, and you did not need a single theorem to check it.' },

  { kind: 'para', text: 'The top rung of this book’s register is the quadratic, and its festival witness is the most physical of the five: the greeting. The Diwali Special has arrived; sixty passengers step onto the platform; festival manners demand that every pair greet — every two passengers, once each. The count is a piece of arithmetic every engineer should be able to do cold, and it is worth doing slowly, because the shape of the count — the number of pairs among $n$ things — returns in every chapter of this book, most loudly in chapter 8, where graphs will count their edges exactly this way.' },

  { kind: 'derivation', title: 'The Handshake Counted Honestly', statement: 'Sixty passengers stand on the platform. Every pair greets, each pair exactly once. Count the greetings.', steps: [
    { label: 'count ordered greetings', formula: '60 \\times 59 = 3{,}540', explanation: 'Each of the 60 passengers greets the other 59 — but this counts every pair twice: once when A greets B, once when B greets A.' },
    { label: 'halve the double count', formula: '3{,}540 \\div 2 = 1{,}770', explanation: 'A greeting between two passengers is one greeting, not two; the ordered count double-counts every pair, so the honest count halves it.' },
    { label: 'state the general law', formula: '\\frac{n(n-1)}{2}', explanation: 'n passengers greet in n(n − 1)/2 pairs — the quadratic class wearing its exact festival form.' },
  ], result: 'The festival handshake: $\\frac{60 \\times 59}{2} = 1{,}770$ greetings — the quadratic witness $O(n^2)$ priced on the platform, pair by pair.' },

  { kind: 'algorithm', title: 'The festival handshake — the O(n²) witness', lines: [
    { code: 'every pair greets:', note: 'the request: all pairs, each exactly once' },
    { code: '  for i from 1 to 59:', note: 'passenger i greets everyone after them' },
    { code: '    for j from i+1 to 60:', note: 'the inner loop starts one later — no self-greetings, no double greetings' },
    { code: '      greet(passenger[i], passenger[j])', note: 'one greeting per pair: 60 × 59 / 2 = 1,770 in all' },
  ], note: 'Two nested loops, the inner one starting one step later each time, and the pair count falls out — the quadratic class in its purest code shape. The mela’s platform would pay 1,200 × 1,199 / 2 = 719,400 greetings, and chapter 8 will meet this same pair structure again when graphs count their edges.' },

  { kind: 'para', text: 'These five are not an arbitrary handful; they are the census of common growth that real structures actually charge, and the wider literature gives the rungs one-word names: constant, logarithmic, linear, linearithmic, quadratic. (The census runs on past this book’s needs — cubic, exponential — but no structure in chapters 2 through 8 charges those rates for its core operations, and this book’s tables stop where its structures stop.) What makes the census usable is that each rung answers the doubling question differently, and the doubling question is the fastest sanity check an engineer owns: grow the problem twice as large, watch the bill, name the rung. Constant work does not move. Logarithmic work gains a single probe. Linear work doubles. Linearithmic work slightly more than doubles — the $n$ doubles while the $\\log n$ gains one. Quadratic work almost quadruples. The table below prices both ends of the festival world on all five rungs; read its last column aloud until the habits feel like reflexes.' },

  { kind: 'table', caption: 'The register priced at both ends of the festival world — the 60-passenger Diwali Special and the 1,200-passenger Mela Special — with each rung’s doubling habit named.', head: ['the class', 'the festival, n = 60', 'the mela, n = 1,200', 'when n doubles'], rows: [
    ['$O(1)$', '1 read — computed', '1 read — computed', 'unchanged'],
    ['$O(\\log n)$', '6 probes', '11 probes', 'exactly +1 probe'],
    ['$O(n)$', '60 probes', '1,200 probes', 'exactly ×2'],
    ['$O(n \\log n)$', '360 probe-units', '$1{,}200 \\times 11 = 13{,}200$ probe-units', '×2, and a little more'],
    ['$O(n^2)$', '1,770 greetings', '$\\frac{1{,}200 \\times 1{,}199}{2} = 719{,}400$ greetings', 'nearly ×4'],
  ] },

  { kind: 'para', text: 'Now read the mela column downward and feel the rungs separate. The computed berth read pays the same single stride at both ends — the constant class’s indifference. The binary search pays 11 for twenty times the names — the logarithm’s near-indifference. The roll call pays a flat twenty times more — linearity’s honesty. The sort pays 13,200 against 360, about thirty-seven times — a little ahead of the twentyfold roster, because each of the mela’s rounds is itself dearer: 11 probes where the festival’s cost 6. And the handshake pays 719,400 greetings against 1,770 — just over four hundredfold — because 20 is the factor on $n$ and $20^2 = 400$ is the factor on $n^2$, with the exact bill running a shade above four hundred since the $-n$ correction inside $\\frac{n(n-1)}{2}$ matters relatively less as the crowd grows. This is the whole point of the register, drawn in a single column: the class of the operation decides how the bill responds to the world’s growth, and no amount of clever constant-factor tuning moves an operation between rungs.' },

  { kind: 'formula', name: 'the binary worst case on n sorted names', latex: '\\left\\lceil \\log_2 n \\right\\rceil', note: 'The halving law in symbols: each probe halves the live range, so the walk ends within ⌈log₂ n⌉ probes. The festival: ⌈log₂ 60⌉ = 6. The mela: ⌈log₂ 1,200⌉ = 11.' },

  { kind: 'formula', name: 'the handshake count', latex: '\\frac{n(n-1)}{2}', note: 'Every pair among n, each pair once: n(n − 1)/2. The festival platform: 60 × 59 / 2 = 1,770 greetings — the exact face of the quadratic class.' },
]
