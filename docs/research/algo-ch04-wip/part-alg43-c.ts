import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 — part C: the four part-C   */
/*  SVG builders (DLD slate palette, ABSOLUTE COORDINATES) + the last  */
/*  third of the lesson blocks (bucket sort, the honesty census, the   */
/*  model-shift panel, the pinned quiz, and the twelve exercises with  */
/*  their two solution figures).                                       */
/* ------------------------------------------------------------------ */

/* Body figure — the bucket panel: 8 keys under uniformity (spread)
   beside the degenerate lane (all one bucket), censuses beside each. */
function alg43BucketUniformitySvg(): string {
  const leftLoads = [1, 1, 2, 1, 0, 1, 2, 0]
  const rightLoads = [0, 0, 8, 0, 0, 0, 0, 0]
  const disc = (cx: number, cy: number, color: string): string =>
    `<circle cx="${cx}" cy="${cy}" r="8" fill="${color}" opacity="0.85"/>`
  let art = ''
  // left panel — the spread
  for (let b = 0; b < 8; b++) {
    const x = 70 + b * 50
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    for (let j = 0; j < leftLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#2563eb')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="267" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">UNDER UNIFORMITY — the spread</text>`
  art += `<rect x="70" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>`
  art += `<text x="86" y="312" font-size="12" font-weight="700" fill="#1e293b">expected extra insertion work: 7/8 = 0.875</text>`
  art += `<text x="86" y="332" font-size="11.5" fill="#64748b">expected collisions (n − 1)/2 = 3.5 — the census stays Θ(n)</text>`
  // right panel — the degenerate lane
  for (let b = 0; b < 8; b++) {
    const x = 590 + b * 50
    const stroke = b === 2 ? '#dc2626' : '#334155'
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.3"/>`
    for (let j = 0; j < rightLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#dc2626')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="787" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE DEGENERATE LANE — all one bucket</text>`
  art += `<rect x="590" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>`
  art += `<text x="606" y="312" font-size="12" font-weight="700" fill="#1e293b">all eight in bucket b2: n(n − 1)/2 = 28 comparisons</text>`
  art += `<text x="606" y="332" font-size="11.5" fill="#64748b">insertion sort's quadratic — the assumption's failure priced</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 400" role="img" aria-label="The bucket panel: eight uniform keys scattered into eight buckets on the left, loads 1, 1, 2, 1, 0, 1, 2, 0, with expected extra insertion work 7/8 equals 0.875 and expected collisions 3.5 — the census stays linear. On the right, the degenerate lane: all eight keys in bucket b2, and insertion sort pays its quadratic n times n minus 1 over 2 equals 28 comparisons. Same code, same n — the difference between 0.875 and 28 is where the keys fell." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUCKET PANEL — 8 keys into 8 buckets: the spread and the degenerate lane</text>
  ${art}
  <text x="520" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Θ(n) expected against Θ(n²) worst — the assumption named is the price tag</text>
</svg>`
}

/* Body figure — the model-shift panel: the decision tree world vs the
   direct-address row, the honesty census as the bottom band. */
function alg43ModelShiftSvg(): string {
  const node = (cx: number, y: number, w: number, h: number, label: string, stroke: string, fill: string, ink: string, fs: number): string =>
    `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>` +
    `<text x="${cx}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${ink}">${label}</text>`
  let art = ''
  // left panel — the comparison world
  art += `<text x="270" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">THE COMPARISON WORLD</text>`
  art += `<text x="270" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">every verdict a comparison — the tree of n! leaves</text>`
  art += `<line x1="270" y1="124" x2="170" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="270" y1="124" x2="370" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(270, 90, 140, 34, 'compare a, b', '#2563eb', '#ffffff', '#1e293b', 12)
  art += node(170, 160, 120, 32, 'left half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += node(370, 160, 120, 32, 'right half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += `<line x1="170" y1="192" x2="120" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="170" y1="192" x2="220" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="320" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="420" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(120, 220, 80, 30, 'perm 1', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(220, 220, 80, 30, 'perm 2', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(320, 220, 80, 30, 'perm 3', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(420, 220, 80, 30, 'perm 4', '#334155', '#e2e8f0', '#334155', 10.5)
  art += `<text x="270" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the floor: lg(n!) ≈ n lg n − n lg e comparisons</text>`
  // right panel — the direct-address row
  art += `<text x="787" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE DIRECT-ADDRESS ROW</text>`
  art += `<text x="787" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">the value is the address — no question asked</text>`
  for (let v = 0; v < 5; v++) {
    const x = 612 + v * 72
    art += `<rect x="${x}" y="170" width="64" height="44" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="${x + 32}" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 32}" y="206" text-anchor="middle" font-size="10.5" fill="#64748b">cell ${v}</text>`
  }
  art += `<circle cx="860" cy="124" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<text x="860" y="129" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">3</text>`
  art += `<line x1="860" y1="142" x2="860" y2="164" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<path d="M 855 160 L 860 170 L 865 160 Z" fill="#2563eb"/>`
  art += `<text x="787" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the bill: n keys + the value range — Θ(n + k)</text>`
  art += `<text x="787" y="258" text-anchor="middle" font-size="10.5" fill="#64748b">counting, radix, bucket — three pricings of this row</text>`
  // the honesty census band
  art += `<rect x="40" y="300" width="960" height="88" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="520" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE HONESTY CENSUS — the model shift priced at scale</text>`
  art += `<text x="520" y="350" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">lg(10⁶!) ≈ 18,488,885 comparisons in the tree vs 1,000,000 cell touches in the row</text>`
  art += `<text x="520" y="372" text-anchor="middle" font-size="11" fill="#64748b">at n = 10⁴ the same gap: lg(10⁴!) = 118,458 comparisons vs 10,000 touches — the bound binds the left world only</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The model-shift panel. Left, the comparison world: a decision tree of compare nodes and permutation leaves, floored at lg of n factorial, about n lg n minus n lg e comparisons. Right, the direct-address row: the key 3 drops straight into cell 3, the value is the address, the bill n keys plus the value range. The bottom band is the honesty census: lg of 10 to the sixth factorial is about 18,488,885 comparisons in the tree versus 1,000,000 cell touches in the row, and at 10 to the fourth the same gap reads 118,458 comparisons versus 10,000 touches — the bound binds the left world only." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MODEL SHIFT — the decision tree vs the direct-address row</text>
  ${art}
</svg>`
}

/* Solution figure — the placement walk strip: the witness read
   right-to-left, each key's arrow landing on its earned slot. */
function alg43PlacementStripSvg(): string {
  const input = [4, 1, 3, 4, 2, 1, 0, 4]
  const dest = [5, 1, 4, 6, 3, 2, 0, 7]
  const colors: Record<number, string> = { 0: '#059669', 1: '#7c3aed', 2: '#d97706', 3: '#dc2626', 4: '#2563eb' }
  let art = ''
  for (let i = 0; i < 8; i++) {
    const x = 220 + i * 80
    art += `<rect x="${x}" y="58" width="68" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 34}" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${input[i]}</text>`
    art += `<text x="${x + 34}" y="92" text-anchor="middle" font-size="10.5" fill="#64748b">in[${i}]</text>`
    const dx = 220 + dest[i] * 80 + 34
    art += `<line x1="${x + 34}" y1="98" x2="${dx}" y2="186" stroke="${colors[input[i]]}" stroke-width="1.5" opacity="0.8"/>`
    art += `<circle cx="${dx}" cy="189" r="3.5" fill="${colors[input[i]]}"/>`
    art += `<rect x="${220 + dest[i] * 80}" y="190" width="68" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.3"/>`
    art += `<text x="${dx}" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">${input[i]}</text>`
    art += `<text x="${dx}" y="224" text-anchor="middle" font-size="10.5" fill="#64748b">out[${dest[i]}]</text>`
  }
  art += `<line x1="848" y1="44" x2="236" y2="44" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<path d="M 242 39 L 230 44 L 242 49 Z" fill="#94a3b8"/>`
  art += `<text x="520" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the walk reads the witness backwards</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 300" role="img" aria-label="The placement walk strip on the witness 4, 1, 3, 4, 2, 1, 0, 4. The walk reads the input right-to-left; each key's arrow lands on the slot its decremented prefix cell names: the last 4 takes out 7, the 0 takes out 0, the first 1 takes out 2, the 2 takes out 3, the middle 4 takes out 6, the 3 takes out 4, the second 1 takes out 1, and the first 4 takes out 5. The three 4s land at slots 5, 6, 7 in input order — that is stability." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE PLACEMENT WALK — right-to-left, slot by slot</text>
  ${art}
  <text x="520" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the three 4s land at slots 5, 6, 7 in input order — that is stability, and it is why radix leans on this sort</text>
  <text x="520" y="280" text-anchor="middle" font-size="10.5" fill="#64748b">8 writes, one per key — each the second half of a round trip the census charged once</text>
</svg>`
}

/* Solution figure — the digit table: the 7 keys × 3 digit columns with
   the three pass registers as lanes beneath. */
function alg43DigitTableSvg(): string {
  const rows = [
    [329, 9, 2, 3], [457, 7, 5, 4], [657, 7, 5, 6], [839, 9, 3, 8],
    [436, 6, 3, 4], [720, 0, 2, 7], [355, 5, 5, 3],
  ]
  const lanes = [
    { y: 296, vals: [720, 355, 436, 457, 657, 329, 839], name: 'pass 1 (ones)', stroke: '#334155', ink: '#2563eb' },
    { y: 336, vals: [720, 329, 436, 839, 355, 457, 657], name: 'pass 2 (tens)', stroke: '#334155', ink: '#7c3aed' },
    { y: 376, vals: [329, 355, 436, 457, 657, 720, 839], name: 'pass 3 (hundreds)', stroke: '#059669', ink: '#059669' },
  ]
  let art = ''
  // the digit grid
  const head = [['the key', 105, '#334155'], ['ones', 245, '#2563eb'], ['tens', 345, '#7c3aed'], ['hundreds', 445, '#059669']]
  for (const [label, cx, color] of head) {
    art += `<text x="${cx}" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${label}</text>`
  }
  for (let i = 0; i < 7; i++) {
    const y = 56 + i * 30
    art += `<rect x="60" y="${y}" width="90" height="26" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`
    art += `<text x="105" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${rows[i][0]}</text>`
    for (let c = 1; c <= 3; c++) {
      const x = 100 + c * 100
      art += `<rect x="${x}" y="${y}" width="90" height="26" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>`
      art += `<text x="${x + 45}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="${head[c][2]}">${rows[i][c]}</text>`
    }
  }
  // the pass lanes
  for (const lane of lanes) {
    art += `<text x="24" y="${lane.y + 21}" font-size="11.5" font-weight="700" fill="${lane.ink}">${lane.name}</text>`
    for (let i = 0; i < 7; i++) {
      const x = 340 + i * 62
      art += `<rect x="${x}" y="${lane.y}" width="56" height="32" rx="5" fill="#e2e8f0" stroke="${lane.stroke}" stroke-width="1.3"/>`
      art += `<text x="${x + 28}" y="${lane.y + 21}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${lane.vals[i]}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The digit table for the radix exercise: the seven keys 329, 457, 657, 839, 436, 720, 355 against their ones, tens and hundreds columns, with the three pass registers below — pass 1 gives 720, 355, 436, 457, 657, 329, 839; pass 2 gives 720, 329, 436, 839, 355, 457, 657; pass 3 gives 329, 355, 436, 457, 657, 720, 839, the sorted register. Each lane is a stable counting sort on one digit column." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE DIGIT TABLE — seven keys, three digit columns, three pass registers</text>
  ${art}
  <text x="520" y="428" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">each lane a stable counting sort on one digit column — the last lane is the sorted register</text>
</svg>`
}

export const blocks43c: Block[] = [
  {
    kind: 'heading',
    text: 'Bucket sort: the linear bill that rides an assumption',
  },
  {
    kind: 'para',
    text: 'The third family sorts keys that are not addressable integers at all — measurements, fractions, anything spread over a known range. Bucket sort scatters $n$ keys into $n$ buckets by each key\'s position in the range, sorts the buckets individually with insertion sort, and concatenates. The scatter is direct address again — the key\'s value, rescaled, names a bucket — and the concatenation is one linear sweep. The only question the census must answer is how much sorting work happens INSIDE the buckets. Under uniformity, each bucket expects about one key and the answer is almost none; the whole family\'s honesty hinges on that "under uniformity", and the seat names it before it prices anything.',
  },
  {
    kind: 'para',
    text: 'Price the assumption\'s generosity first, at the collision census. Two uniform keys land in the same bucket with probability $1/n$, and there are $n(n-1)/2$ unordered pairs, so the expected collision count is $n(n-1)/(2n) = (n-1)/2$ — at $n = 8$: 3.5. Read it structurally: a uniform scatter of eight keys into eight buckets expects three-and-a-half colliding pairs in total, which means most buckets hold a single key and a couple hold two. The scatter is not a perfect deal. It is a good enough deal — and the next census prices exactly how good.',
  },
  {
    kind: 'equation',
    latex: 'E[\\text{collisions}] \\;=\\; \\binom{n}{2} \\cdot \\frac{1}{n} \\;=\\; \\frac{n(n-1)}{2n} \\;=\\; \\frac{n-1}{2}',
    note: 'At n = 8 the expectation is 3.5 colliding pairs across all buckets — the scatter\'s generosity, priced before any bucket is sorted.',
  },
  {
    kind: 'para',
    text: 'The insertion census prices the method itself. A bucket holding $n_i$ keys costs insertion sort at most $n_i(n_i-1)/2$ comparisons, and the expected square-sum does the accounting: per bucket, $E[n_i^2] = E[n_i] + E[n_i(n_i - 1)] = 1 + (n-1)/n$, so $E[\\Sigma n_i^2] = n + (n-1) = 2n - 1$, and the expected extra work beyond the linear scatter-and-collect is $E[\\Sigma n_i^2]/n - 1 = 1 - 1/n$ — at $n = 8$: $7/8 = 0.875$ comparisons-worth. That is the family\'s headline: expected constant extra work per key, the whole bill $\\Theta(n)$ expected. Uniformity, if it holds, nearly sorts the keys by itself, and insertion sort only mops up the 0.875.',
  },
  {
    kind: 'equation',
    latex: 'E\\left[\\textstyle\\sum n_i^2\\right]\\big/n \\;-\\; 1 \\;=\\; 1 - \\frac{1}{n}',
    note: 'The expected insertion census: at n = 8, $E[\\Sigma n_i^2] = 15$ and $15/8 - 1 = 7/8 = 0.875$ — expected constant extra work per key, the Θ(n) expected headline.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The assumption named, the worst case named',
    text: 'Uniformity is an ASSUMPTION, not a fact — the entire expected census leans on it. Name the failure: if all $n$ keys land in one bucket, insertion sort pays its full quadratic $n(n-1)/2$ — at $n = 8$: 28 comparisons against the 0.875 the expectation promised, a thirty-two-fold overshoot. Real data is rarely uniform: exam scores pile near the mean, file sizes grow heavy tails, zip codes cluster by region. The honest engineering statement: bucket sort is $\\Theta(n)$ expected ONLY under a distribution the input must actually satisfy, and the practitioner must either know that distribution, sample it into equal-frequency buckets, or keep a comparison sort as the fallback inside heavy buckets. The escape from comparisons keeps presenting its bill — now in assumptions instead of cells.',
  },
  {
    kind: 'figure',
    caption: 'The bucket panel: under uniformity, 8 keys spread across 8 buckets (loads 1, 1, 2, 1, 0, 1, 2, 0) and the expected extra insertion work is 7/8 = 0.875, with (n − 1)/2 = 3.5 expected collisions — the census stays Θ(n). In the degenerate lane, all eight keys land in bucket b2 and the bill is insertion\'s n(n − 1)/2 = 28 — the quadratic the assumption was supposed to keep at bay.',
    svg: alg43BucketUniformitySvg(),
  },
  {
    kind: 'para',
    text: 'The panel draws the deal and its breakdown side by side, same code and same $n$ on both sides. Under uniformity the eight keys spread — one here, two there, a couple of empties — and the expected extra insertion work is 0.875 comparisons-worth: the census is essentially the scatter itself, $\\Theta(n)$. In the degenerate lane all eight keys land in bucket b2 and the bill is insertion\'s 28 — the quadratic the assumption was supposed to keep at bay, arriving anyway. The difference between 0.875 and 28 is not in the code; it is entirely in where the keys fell. That is why the assumption is named rather than shrugged, and why the callout above keeps a fallback on retainer.',
  },
  {
    kind: 'heading',
    text: 'The honesty census: the model shift priced at scale',
  },
  {
    kind: 'para',
    text: 'The seat can now re-price its own thesis at the registers where it matters. At a million keys, a comparison sort cannot do better than $\\lg(10^6!) \\approx 18{,}488{,}885$ comparisons — the decision-tree floor of seat 4.1, evaluated honestly — while a counting sort over a compact range touches about $10^6$ keys plus the range\'s cells: roughly eighteen times fewer touches, banked by refusing to compare. At ten thousand keys the same gap reads $\\lg(10^4!) = 118{,}458$ against $10^4$ touches — a factor of about twelve. The gap widens as registers grow, because $\\lg(n!) \\approx n \\lg n - n \\lg e$ climbs superlinearly while the linear families do not. This is the honesty census: the bound binds the tree world only, and the price of leaving it — $k$ cells, $d$ passes, or uniformity — is real but flat.',
  },
  {
    kind: 'figure',
    caption: 'The model-shift panel: the decision-tree world (every verdict a comparison, floored at lg(n!) ≈ n lg n − n lg e) beside the direct-address row (the value is the address, billed at n keys + the range). The bottom band is the honesty census: lg(10⁶!) ≈ 18,488,885 comparisons against 1,000,000 cell touches, and lg(10⁴!) = 118,458 against 10,000 — the bound binds the left world only.',
    svg: alg43ModelShiftSvg(),
  },
  {
    kind: 'para',
    text: 'Take the seat\'s census home. The model shift: $\\lg(n!)$ binds comparisons, and direct address leaves the tree to pay $k$, then $d \\cdot (n+k)$, then uniformity. The walks: counting sort on $[4, 1, 3, 4, 2, 1, 0, 4]$ at 13 touches; radix\'s three stable passes ending at $[329, 355, 436, 457, 657, 720, 839]$; bucket\'s 0.875 expected against 28 degenerate. The hinge: stability, bought in the right-to-left walk, spent three times in radix and audited by the d-pass induction. The table below sets the three bills beside the floor they dodge — the one-page answer to "how does sorting beat $n \\lg n$?"',
  },
  {
    kind: 'table',
    caption: 'The seat\'s three bills beside the comparison floor they dodge: each family\'s census, what it pays with, and the fine print that keeps the escape honest.',
    head: ['family', 'the bill', 'pays with', 'the fine print'],
    rows: [
      ['comparison sorts (seats 4.1–4.2)', 'Θ(n lg n)', 'comparisons — lg(n!) is the floor', 'optimal in its model; the model is the cage'],
      ['counting sort', 'Θ(n + k)', 'direct address — k + 1 count cells', 'k must stay comparable to n'],
      ['radix sort', 'Θ(d(n + k))', 'd stable digit passes', 'one unstable pass corrupts it'],
      ['bucket sort', 'Θ(n) expected', 'the uniformity assumption', 'all in one bucket: Θ(n²) — 28 at n = 8'],
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Seat 4.1\'s decision-tree bound lg(n!) prices every comparison sort. What exactly does the bound bind — and why do the linear-time families not pay it?',
        options: [
          'It binds any sort that reads its input more than once; the linear families read each key once, so the bound never applies to them.',
          'It binds the comparison model — every tree node is an ordering question — so a method that never compares keys, reading values or digits directly, lives outside the tree and owes the bound nothing.',
          'It binds worst cases only, and counting, radix and bucket are average-case methods, so the bound is simply irrelevant to them.',
          'It binds in-place sorts; the linear families all use auxiliary arrays, and the bound\'s proof exempts methods with extra memory.',
          'It binds binary comparisons; the linear families still compare, just with ternary three-way comparisons that halve the tree\'s depth.',
        ],
        answer: 1,
        explain: 'The tree\'s nodes ARE the comparisons: separating n! possible orderings needs lg(n!) ≈ n lg n − n·lg e levels of ordering questions. Counting, radix and bucket never ask "is a before b?" — the key\'s value or a digit of it is read and used as an array address, so no node of any comparison tree is visited and the floor never engages. The escape is real but priced: k cells for counting, d·(n + k) for radix, uniformity for bucket. A is about scan counts, which the bound never mentions; C confuses worst and average cases; D invents a memory exemption the proof does not carry; E is false — the families do not compare at all.',
      },
      {
        q: 'The seat\'s counting census prices the register work on the witness [4, 1, 3, 4, 2, 1, 0, 4] with k = 4. The pinned figure is —',
        options: [
          '8 touches — one per key; the count row\'s cells ride free.',
          '5 touches — one per count cell; the keys ride free.',
          '21 touches — every read and every write charged separately, the all-in ledger.',
          '13 touches — the (k + 1) = 5 prefix cells + the n = 8 placement writes, grouped as n + (k + 1) = 8 + 5 either way.',
          '40 touches — n × (k + 1), every key checked against every cell.',
        ],
        answer: 3,
        explain: 'The census charges each key once across its bump-and-write round trip (8) and adds the prefix sweep\'s cells (5): 8 + 5 = 13 cell touches on the 8-key/5-cell register, the Θ(n + k) reading standing beside it. A and B each count one register only; C is the stricter all-in ledger — real, still linear, but not the pinned census; D invents a product the method never computes. The census\'s lesson is that linearity survives any reasonable accounting convention — even the strictest one stays linear here.',
      },
      {
        q: 'In the radix walk, 457 sits ahead of 657 in the pass-1 register and again in the pass-2 register. What guarantees the pair\'s order survives pass 1 → pass 2?',
        options: [
          'The hundreds digits — 4 < 6 — settle the pair at pass 2, the same pass that carries them forward.',
          'Stability: both keys read tens 5, so the tens-5 cell releases them in arrival order, carrying the pass-1 order forward untouched.',
          'Nothing needs to guarantee it — pass 2 re-sorts the register from scratch by full key value.',
          'An insertion sort inside each digit cell re-orders ties by full key value.',
          'Witness luck — with different keys the pair could flip at any pass, so nothing guarantees it.',
        ],
        answer: 1,
        explain: 'The pair shares its tens digit, so pass 2 cannot distinguish 457 from 657 — a stable counting sort hands equal-digit keys through in arrival order, and that arrival order is pass 1\'s ones-order (both read ones 7). The carried order is exactly what the d-pass induction consumes at pass 3, where hundreds 4 < 6 finally separates them. A names the wrong pass\'s digit; C denies the suffix order pass 2 certifies; D describes a machine this seat never built; E mistakes the guarantee for luck — the guarantee is the stability every pass is contractually required to have.',
      },
      {
        q: 'Bucket sort scatters n = 8 uniform keys into 8 buckets. What does the expected-census arithmetic price the EXTRA insertion work at, beyond the linear scatter-and-collect?',
        options: [
          '7/8 = 0.875 comparisons-worth — E[Σ n_i²]/n − 1 = 1 − 1/n.',
          '3.5 — the expected collision count is itself the extra work.',
          '28 — the quadratic is both the worst case and the expectation.',
          '0 — uniform keys never collide, so every bucket holds exactly one key.',
          '8 — one extra comparison per bucket, on average.',
        ],
        answer: 0,
        explain: 'The insertion census: E[Σ n_i²] = n + (n − 1) = 2n − 1 = 15 at n = 8, so the expected extra beyond the linear sweep is 15/8 − 1 = 7/8 = 0.875. The 3.5 is the collision census — (n − 1)/2 expected colliding pairs — a cousin of the bill, not the bill. The 28 is the worst case, all eight keys in one bucket: the assumption\'s failure, not its expectation. Uniform keys DO collide — 3.5 expected pairs — so C and D are both wrong, and E invents a per-bucket charge the arithmetic does not carry.',
      },
      {
        q: 'The honesty census re-prices the model shift at scale. Which line is the seat\'s honest bottom line at a million keys?',
        options: [
          'lg(10⁶!) ≈ 20 — the logarithm is tiny, so comparison sorting wins at scale.',
          'lg(10⁴!) = 118,458 at every register — comparison sorting is always cheaper, so the escape never pays.',
          '≈ 18,488,885 comparisons and ≈ 18,488,885 touches — the two models bill the same at a million keys.',
          '1,000,000 comparisons vs 1,000,000 touches — a tie, so choose between the models by implementation constants alone.',
          'lg(10⁶!) ≈ 18,488,885 comparisons in the tree against 10⁶ counting touches — a factor of about eighteen, banked by refusing to compare and paying k.',
        ],
        answer: 4,
        explain: 'The floor evaluated honestly: lg(n!) ≈ n lg n − n·lg e gives ≈ 18,488,885 comparisons at n = 10⁶, while a counting sort touches about 10⁶ keys plus the range\'s cells — roughly eighteen-fold fewer touches when the range is compact. A confuses the tree\'s depth ⌊lg 10⁶⌋ + 1 = 20 with the comparison count; B quotes the ten-thousand register\'s floor and denies the widening gap the arithmetic shows; C and D pretend the models bill the same, which the eighteen-fold gap refutes. The escape pays — in cells, passes, or assumptions — and at scale the payment is the bargain.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the model shift in two sentences: what does the decision-tree bound lg(n!) actually bind, and what do counting, radix and bucket each pay to escape it?',
            solution: [
              'Take the bound first: $\\lg(n!) \\approx n \\lg n - n \\lg e$ is the decision tree\'s floor — n! permutation verdicts separated by ordering questions — so it prices the comparison model and nothing else.',
              'So, the shift: the linear families never ask "is a before b?" — they read each key\'s value or digits and let array indexing decide, leaving the tree unbuilt and the floor unpaid.',
              'Now, the three price tags: counting pays the value range $k$ (its census $n + (k + 1)$), radix pays $d \\cdot (n + k)$ — d stable digit passes — and bucket pays the uniformity assumption that keeps every bucket light.',
              'Check the escape is not free: each family swaps comparisons for a resource the comparison world never spends — addressable values, digit columns, or a spread guarantee.',
              'Hence the seat\'s law: the bound binds a model, not the world; step outside and the floor no longer applies — but the new bill must be named, priced, and defended.',
            ],
            answer: 'lg(n!) binds comparison sorting; counting pays k, radix pays d·(n + k), bucket pays uniformity — direct address replaces comparison.',
          },
          {
            q: 'Compute the count row, the prefix row and the result for the witness [3, 1, 3, 0] with k = 3, walking the placement right-to-left.',
            solution: [
              'Take the scan: four bumps land as $C[0] = 1$, $C[1] = 1$, $C[2] = 0$, $C[3] = 2$ — the 2-cell stays empty, and emptiness is information the sweep must carry.',
              'So, the sweep: $C[0] = 1$, $C[1] = 2$, $C[2] = 2$, $C[3] = 4$ — each cell now counts keys $\\le v$, and $C[3] = 4 = n$ checks the total.',
              'Now, the placement walk right-to-left through [3, 0, 1, 3]: the 3 decrements $C[3]$ to 3 and writes out[3] ← 3; the 0 decrements $C[0]$ to 0 and writes out[0] ← 0.',
              'Check the last two: the 1 decrements $C[1]$ to 1 and writes out[1] ← 1; the final 3 decrements $C[3]$ to 2 and writes out[2] ← 3 — every slot filled exactly once.',
              'Hence the result [0, 1, 3, 3] — sorted — and the census $(k + 1)$ prefix cells + n writes = 4 + 4 = 8 cell touches keeps the $\\Theta(n + k)$ reading.',
            ],
            answer: 'counts 1, 1, 0, 2; prefix 1, 2, 2, 4; result [0, 1, 3, 3] — 8 cell touches, Θ(n + k).',
          },
          {
            q: 'Price one radix pass and the whole d-pass bill on the seat\'s seven-key witness [329, 457, 657, 839, 436, 720, 355]: n = 7, base-10 digits.',
            solution: [
              'Take one pass\'s census on the witness: $n = 7$ keys bumped and the digit\'s $k = 10$ cells swept — $n + k = 17$ touches per pass.',
              'So, $d = 3$ digits in the largest key 839: the census reads $3 \\times 17 = 51$ touch-worths, the class bill $d \\cdot (n + k)$ with $k$ the digit range.',
              'Now, the comparison side at the same register: mergesort\'s exact engine bill at $n = 7$ is 14 comparisons, and the decision-tree floor is $\\lg(7!) \\approx 12.3$ — at this register the radix census honestly loses.',
              'Check the scaling: hold d and k fixed and the radix bill grows linearly in $n$, while the comparison floor climbs as $n \\lg n$ — the crossover arrives as registers grow, which is where the family earns its name.',
              'Hence the pricing: 17 touches per pass, 51 for the witness, class $\\Theta(d(n + k))$ — linear, comparison-free, honest about its overhead at small n.',
            ],
            answer: 'per pass 7 + 10 = 17 touches; d·(n + k) = 3 × 17 = 51 for the witness — the Θ(d(n + k)) class.',
          },
          {
            q: 'Compute the bucket census at n = 8: the expected collision count, the expected extra insertion work, and the worst case beside them.',
            solution: [
              'Take the collision census: $\\binom{8}{2} = 28$ unordered pairs, each colliding with probability $1/8$, so $E[\\text{collisions}] = 28/8 = 3.5 = (n - 1)/2$.',
              'So, the insertion census: $E[\\Sigma n_i^2] = n + (n - 1) = 15$ at $n = 8$, and the expected extra beyond the linear scatter is $E[\\Sigma n_i^2]/n - 1 = 15/8 - 1 = 7/8 = 0.875$.',
              'Now, the worst case: all eight keys in one bucket, and insertion sort pays its quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons — the assumption\'s failure priced.',
              'Check the spread: 0.875 expected against 28 worst-case — a thirty-two-fold overshoot, which is why the assumption must be named and defended, never shrugged.',
              'Hence the bucket bill at n = 8: 3.5 expected collisions, 7/8 = 0.875 expected extra comparisons-worth, 28 if uniformity breaks.',
            ],
            answer: 'E[collisions] = 3.5; expected extra = 7/8 = 0.875; worst case n(n − 1)/2 = 28.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the placement phase on the seat\'s witness [4, 1, 3, 4, 2, 1, 0, 4] right-to-left, giving every decrement of the prefix row and every write into the result row, and confirm the census.',
            solution: [
              'Take the prefix row as the walk finds it: $1, 3, 4, 5, 8$ for values 0 through 4 — $C[v]$ is the slot ceiling for value $v$.',
              'Now, right-to-left through [4, 0, 1, 2, 4, 3, 1, 4]: the 4 decrements $C[4]$ 8 → 7 and writes out[7] ← 4; the 0 decrements $C[0]$ 1 → 0 and writes out[0] ← 0.',
              'So, the next four: the 1 decrements $C[1]$ 3 → 2 and writes out[2] ← 1; the 2 decrements $C[2]$ 4 → 3 and writes out[3] ← 2; the 4 decrements $C[4]$ 7 → 6 and writes out[6] ← 4; the 3 decrements $C[3]$ 5 → 4 and writes out[4] ← 3.',
              'Check the final three: the 1 decrements $C[1]$ 2 → 1 and writes out[1] ← 1; the 4 decrements $C[4]$ 6 → 5 and writes out[5] ← 4 — every slot 0 through 7 filled exactly once.',
              'Hence the result $[0, 1, 1, 2, 3, 4, 4, 4]$ and the census $(k + 1)$ prefix cells + n writes = 5 + 8 = 13 cell touches — the strip below draws the eight arrows, key by key.',
            ],
            answer: 'out = [0, 1, 1, 2, 3, 4, 4, 4]; 5 prefix cells + 8 writes = 13 cell touches, walked right-to-left.',
            figures: [
              {
                caption: 'The placement walk strip: the witness read right-to-left, each key\'s arrow landing on the slot its decremented prefix cell names — the three 4s take slots 5, 6 and 7 in input order, which is the stability radix leans on.',
                svg: alg43PlacementStripSvg(),
              },
            ],
          },
          {
            q: 'Build the digit table for the radix witness [329, 457, 657, 839, 436, 720, 355] — ones, tens, hundreds for each key — and derive all three pass registers from it, confirming each against the seat\'s walk.',
            solution: [
              'Take the table first, reading each key\'s digits: 329 gives ones 9, tens 2, hundreds 3; 457 gives 7, 5, 4; 657 gives 7, 5, 6; 839 gives 9, 3, 8; 436 gives 6, 3, 4; 720 gives 0, 2, 7; 355 gives 5, 5, 3.',
              'So, pass 1 sorts by ones: the 0-cell releases 720, the 5-cell 355, the 6-cell 436, the 7-cell 457 then 657 (arrival order), the 9-cell 329 then 839 — the register $[720, 355, 436, 457, 657, 329, 839]$.',
              'Now, pass 2 sorts that register by tens: 2 → 720 then 329, 3 → 436 then 839, 5 → 355 then 457 then 657 — $[720, 329, 436, 839, 355, 457, 657]$, with 457 still ahead of 657 because no pass ever compared them.',
              'Check pass 3 by hundreds: 3 → 329 then 355, 4 → 436 then 457, then 657, 720, 839 — $[329, 355, 436, 457, 657, 720, 839]$, sorted, matching every register the seat walked.',
              'Hence the digit table is the whole method: three digit columns, three stable counting sorts, and the sorted register falls out of the columns alone.',
            ],
            answer: '[720, 355, 436, 457, 657, 329, 839] → [720, 329, 436, 839, 355, 457, 657] → [329, 355, 436, 457, 657, 720, 839].',
            figures: [
              {
                caption: 'The digit table: the seven keys against their three digit columns, with the pass registers as lanes below — each lane a stable counting sort on one column, the last lane the sorted register.',
                svg: alg43DigitTableSvg(),
              },
            ],
          },
          {
            q: 'Track the pair 436 and 839 through all three radix passes and name exactly which pass\'s stability guarantees their final order — then say what an unstable pass 2 would (and would not) break.',
            solution: [
              'Take the digits: 436 reads ones 6, tens 3, hundreds 4; 839 reads ones 9, tens 3, hundreds 8 — the pair shares its tens digit, so pass 2 cannot separate them.',
              'So, pass 1 decides their provisional order by ones: $6 < 9$ puts 436 ahead of 839, and the ones-cells release them in that relative position inside the pass-1 register.',
              'Now, pass 2: both land in the tens-3 cell, and stability releases them in arrival order — 436 ahead of 839, the pass-1 work carried through untouched.',
              'Check pass 3: hundreds $4 < 8$ separates them anyway, so on THIS pair the final order would survive an unstable pass 2 — which is exactly why the seat\'s guarantee is the stable hand-off itself and not witness luck.',
              'Hence the reading: stability carries lower-digit order forward; this witness happens to self-heal, and the L3 set builds the twin-key witness where no repair is possible.',
            ],
            answer: 'pass 1 orders them (ones 6 < 9); pass 2\'s stability carries the order through the shared tens-3 cell; pass 3\'s hundreds (4 < 8) agree.',
          },
          {
            q: 'Sort [2, 5, 2, 5, 2] by counting sort with k = 5 and count the register\'s cell touches under the seat\'s census convention.',
            solution: [
              'Take the scan: five bumps land as $C[2] = 3$ and $C[5] = 2$, every other cell empty — a sparse multiset whose empty cells still cost their touches.',
              'So, the sweep: $C[0] = 0$, $C[1] = 0$, $C[2] = 3$, $C[3] = 3$, $C[4] = 3$, $C[5] = 5$ — the zeros are real slot bounds; value 5 owns slots 3 and 4 alone.',
              'Now, the walk right-to-left through [2, 5, 2, 5, 2]: the 2 decrements $C[2]$ 3 → 2 and writes out[2] ← 2; the 5 decrements $C[5]$ 5 → 4 and writes out[4] ← 5; the 2 decrements $C[2]$ to 1 and writes out[1] ← 2.',
              'Check the last two: the 5 decrements $C[5]$ to 3 and writes out[3] ← 5; the 2 decrements $C[2]$ to 0 and writes out[0] ← 2 — the result $[2, 2, 2, 5, 5]$.',
              'Hence the census: $(k + 1)$ prefix cells + n writes = 6 + 5 = 11 cell touches on the 5-key/6-cell register — $\\Theta(n + k)$ with the empty cells priced honestly.',
            ],
            answer: 'result [2, 2, 2, 5, 5]; census 6 + 5 = 11 cell touches — empties are touches too.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the model-shift argument for a specific key family: a million exam scores, each an integer in 0..100. Argue why lg(n!) does not bind, what the counting bill is, and what property of the keys direct address spends.',
            solution: [
              'Split the design into its three moves — escape, bill, and the spent property — each argued, not asserted.',
              'Take the escape: the scores are integers in $0..100$, so $k = 100$ and a method can read score $s$ and address cell $C[s]$ directly — no ordering question is ever asked, so at $n = 10^6$ the decision tree and its $\\lg(10^6!) \\approx 18{,}488{,}885$ floor never get built.',
              'So, the bill: $n + (k + 1) \\approx 1{,}000{,}101$ touches against roughly eighteen million comparisons-worth of floor — a factor of about eighteen banked by refusing to compare.',
              'Now, the spent property: the keys must be discrete and enumerable — a value that names an array index. Continuous keys (reals between 0 and 1) have no cell to address; bucket sort\'s uniformity assumption is the patch for exactly that gap.',
              'Check the honesty: the escape is priced, not free — $k = 100$ is trivial here, but a family with $k$ in the billions would pay more in cells than the floor would in comparisons.',
              'Hence the design: direct address is lawful exactly when the values form a small enumerable set, and the argument must name $k$, name the bill, and name the assumption it does not need.',
            ],
            answer: 'lg(10⁶!) ≈ 18,488,885 never binds (no comparisons are made); the bill is n + (k + 1) ≈ 1,000,101 touches; the spent property is addressability — bounded, discrete values.',
          },
          {
            q: 'Construct the smallest witness on which one unstable counting pass ruins LSD radix sort, and prove the corruption cannot be repaired.',
            solution: [
              'Split the search: corruption needs two keys whose low digit differs (so an early pass orders them) and whose remaining digits agree (so no later pass can repair) — the minimal case is two 2-digit keys with equal tens.',
              'So, take the witness [51, 52]: pass 1 reads ones, $1 < 2$, and a stable counting sort releases [51, 52] — the correct order banked after one pass.',
              'Now, pass 2 reads tens: both keys read 5, so the tens-cell holds both, and an unstable sort may release 52 before 51 — the ones-order silently destroyed by the very pass that could not tell the keys apart.',
              'Check the repair: there is no pass 3, and every digit the keys have left is the shared 5 — no future reading distinguishes 51 from 52, so the corruption is final and the output [52, 51] is wrong.',
              'Hence the design law: radix\'s correctness is exactly as strong as its weakest pass\'s stability — one unstable pass among d suffices to break it, and two keys with $d = 2$ are the cleanest witness of the break.',
            ],
            answer: '[51, 52] with an unstable tens pass — the ones-order dies at pass 2 and no later digit can repair it; stability is load-bearing.',
          },
          {
            q: 'A colleague\'s bucket sort receives keys concentrated in one decile of the range and bills like insertion sort. Design the diagnosis, price the failure at n = 8, and sketch the repair.',
            solution: [
              'Split the diagnosis into a measurement and a threshold: after the scatter, record the maximum bucket load m, and compare it against the uniform expectation of one key per bucket.',
              'Take the priced failure: one bucket holding all $m = n = 8$ keys pays insertion\'s quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons against the $7/8 = 0.875$ the expectation promised — a thirty-two-fold overshoot.',
              'So, the reading: max load $m \\approx n$ means the uniformity assumption failed — the keys\' distribution is not flat over the range, and the bucket boundaries mis-describe it.',
              'Now, the repair, in increasing ambition: enlarge the bucket count for narrower cells; map keys through their empirical distribution (equal-frequency buckets built from a sample); or recurse into heavy buckets with a comparison sort as the escape hatch.',
              'Check the honesty: every repair re-introduces structure (the empirical distribution) or comparisons (the recursion) — the linear bill always buys itself with an assumption or a floor.',
              'Hence the design: measure m, name the broken assumption, and choose the repair that re-prices honestly rather than hoping the next batch is uniform.',
            ],
            answer: 'diagnose with max bucket load m (uniform: 1); the failure bills n(n − 1)/2 = 28 at n = 8; repair by narrower buckets, equal-frequency mapping, or comparison-sorted recursion into heavy buckets.',
          },
          {
            q: 'Craft the crossover bound: for which value ranges k does counting sort\'s census beat mergesort\'s exact bill at n = 8, where mergesort pays 17 comparisons?',
            solution: [
              'Take the two bills at $n = 8$: counting\'s census reads $n + (k + 1) = k + 9$ touches, and mergesort\'s exact engine bill is $8 \\lg 8 - 8 + 1 = 24 - 8 + 1 = 17$ comparisons.',
              'So, the crossover: $k + 9 < 17$ means $k < 8$ — the value range must stay under the register size for the escape to pay at this register.',
              'Now, check the seat\'s own witness: $k = 4$ gives $8 + 5 = 13$ touches against 17 comparisons — counting wins by four, the census the engine pinned.',
              'Check the failure side: $k = 16$ gives $8 + 17 = 25$ touches — the cells now cost more than the comparisons would, and the comparison sort at $\\Theta(n \\lg n)$ is the better buy.',
              'Hence the bound-craft: counting is the right tool exactly when $k = O(n)$ — the honest crossover at $n = 8$ is $k \\le 7$, and the general law $k < n(\\lg n - 2)$ is the same sentence solved for k.',
            ],
            answer: 'counting wins when k + 9 < 17, i.e. k ≤ 7 at n = 8; the witness\'s k = 4 gives 13 vs 17 — the law is k < n(lg n − 2), k = O(n).',
          },
        ],
      },
    ],
  },
]
