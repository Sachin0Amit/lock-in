import type { Block, Lesson } from '../../../types'

/* ================================================================== */
/* 8.3 RANDOMIZED ALGORITHMS: THE HIRING ANALYSIS — CS RUN 78.          */
/* Pinned (pin_check_alg8.py 90/90): P(hire day i) = 1/i; i=1..8 ->     */
/* [1, .5, .333333, .25, .2, .166667, .142857, .125]; H_8 = 761/280 =   */
/* 2.717857; H_10 = 7381/2520 = 2.928968; H_100 = 5.187378; costs       */
/* ci=1, ch=4: expected total 18.871429 (n=8), 21.715873 (n=10); best   */
/* 12, worst 40; P(worst) = 1/40320 = 0.000025; simulation seed 778899  */
/* 100k trials histogram {1:12628, 2:32432, 3:32545, 4:16699, 5:4891,   */
/* 6:733, 7:71, 8:1}, mean 2.712810. Quiz key [0, 1, 4, 0, 2].          */
/* ================================================================== */

/* Body figure 1 — the hiring timeline: 8 candidates, best-so-far flags.*/
function alg83aHiringSvg(): string {
  const W = 520, H = 210
  const ranks = [3, 1, 4, 2, 5, 6, 7, 8]
  const cands = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']
  let best = 0
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">One hiring week: 8 candidates, ranks shuffled by chance</text>`
  out += `<text x="70" y="42" font-size="10.5" font-weight="700" fill="#334155">day</text>`
  out += `<text x="130" y="42" font-size="10.5" font-weight="700" fill="#334155">rank</text>`
  out += `<text x="200" y="42" font-size="10.5" font-weight="700" fill="#334155">best so far?</text>`
  out += `<text x="330" y="42" font-size="10.5" font-weight="700" fill="#334155">decision</text>`
  cands.forEach((c, i) => {
    const y = 58 + i * 18
    const r = ranks[i]
    const isBest = r > best
    if (isBest) best = r
    out += `<text x="70" y="${y + 12}" font-size="10.5" fill="#334155">day ${i + 1}</text>`
    out += `<text x="130" y="${y + 12}" font-size="10.5" fill="#334155">${r}</text>`
    out += `<rect x="${isBest ? 196 : 240}" y="${y}" width="${isBest ? 36 : 10}" height="13" rx="3" fill="${isBest ? '#059669' : '#e2e8f0'}"/>`
    out += `<text x="${isBest ? 200 : 0}" y="${y + 11}" font-size="9.8" font-weight="700" fill="#ffffff">${isBest ? 'YES' : ''}</text>`
    out += `<text x="330" y="${y + 12}" font-size="10.5" fill="${isBest ? '#059669' : '#94a3b8'}" font-weight="${isBest ? '700' : '400'}">${isBest ? `hire #${r > 0 ? '' : ''}${''} — pay ch` : 'interview only'}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 8}" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">this random order hires 6 times — a costly week (8 + 6 × ch)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A table of eight interview days. Each day shows the candidate's rank and whether it beats everyone so far. Ranks 3, 1, 4, 2, 5, 6, 7, 8 hire on days 1, 3, 5, 6, 7 and 8: six hires, an expensive week.">${out}</svg>`
}

/* Body figure 2 — the 1/i hire-probability bars.                       */
function alg83aProbSvg(): string {
  const W = 500, H = 200
  const probs = [1.0, 0.5, 0.333333, 0.25, 0.2, 0.166667, 0.142857, 0.125]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">P(hire on day i) = 1/i — the whole analysis in one picture</text>`
  probs.forEach((p, i) => {
    const y = 40 + i * 17
    const bw = p * 240
    out += `<text x="52" y="${y + 11}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">day ${i + 1}</text>`
    out += `<rect x="60" y="${y}" width="${bw}" height="12" rx="3" fill="${i === 0 ? '#059669' : '#2563eb'}"/>`
    out += `<text x="${60 + bw + 6}" y="${y + 10}" font-size="9.8" fill="#334155">${p === 1.0 ? '1' : p.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}</text>`
  })
  out += `<text x="60" y="${H - 10}" font-size="10.5" fill="#64748b">day 1 always hires (nobody to compare against); after that, luck decides</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of the hire probability one over i for days one through eight: 1, one half, one third, one quarter, one fifth, one sixth, one seventh, one eighth. The first bar is full green; the rest shrink.">${out}</svg>`
}

/* Body figure 3 — the H_n curve with the ln n companion.               */
function alg83bHnSvg(): string {
  const W = 500, H = 210
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 100; n += 1) {
    let h = 0
    for (let i = 1; i <= n; i++) h += 1 / i
    pts.push([n, h])
  }
  const sx = (n: number) => 50 + (n / 100) * 420
  const sy = (h: number) => 170 - (h / 5.5) * 140
  let path = ''
  pts.forEach(([n, h], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(h).toFixed(1)}`
  })
  let lnPath = ''
  for (let n = 1; n <= 100; n += 5) {
    lnPath += (n === 1 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(Math.log(n)).toFixed(1)}`
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Expected hires H_n climbs like the natural log</text>`
  out += `<path d="${path}" fill="none" stroke="#059669" stroke-width="2.2"/>`
  out += `<path d="${lnPath}" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  ;[10, 30, 50, 70, 100].forEach((n) => {
    out += `<text x="${sx(n)}" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
  })
  out += `<text x="478" y="${sy(5.187378) + 4}" font-size="10.5" font-weight="700" fill="#059669">H₁₀₀ = 5.187378</text>`
  out += `<text x="240" y="${sy(2.717857) - 8}" font-size="10.5" font-weight="700" fill="#059669">H₈ = 2.717857</text>`
  out += `<text x="400" y="52" font-size="10.5" fill="#7c3aed">ln n (dashed companion)</text>`
  out += `<text x="478" y="170" font-size="10.5" text-anchor="end" fill="#64748b">n</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The harmonic growth curve H n from 1 to about 5.187 at n equals 100, with the dashed natural log curve running just beneath it. Marked points at n 8 value 2.717857 and n 100 value 5.187378.">${out}</svg>`
}

/* Body figure 4 — the cost ladder: best 12, expected 18.87, worst 40.  */
function alg83bCostSvg(): string {
  const W = 500, H = 190
  const rungs = [
    { n: 'best (1 hire)', v: 12, c: '#059669', note: '8 interviews + 1 × 4' },
    { n: 'expected', v: 18.871429, c: '#2563eb', note: '8 + 4 × H₈ = 8 + 10.871429' },
    { n: 'worst (8 hires)', v: 40, c: '#dc2626', note: '8 interviews + 8 × 4' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The hiring bill for 8 candidates (ci = 1, ch = 4)</text>`
  rungs.forEach((r, i) => {
    const y = 46 + i * 42
    out += `<rect x="170" y="${y}" width="${r.v * 7.6}" height="20" rx="4" fill="${r.c}"/>`
    out += `<text x="164" y="${y + 14}" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">${r.n}</text>`
    out += `<text x="${170 + r.v * 7.6 + 8}" y="${y + 14}" font-size="11.5" font-weight="700" fill="${r.c}">${r.v === 12 || r.v === 40 ? r.v : r.v.toFixed(6)}</text>`
    out += `<text x="176" y="${y + 34}" font-size="10" fill="#64748b">${r.note}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three cost bars. The best case costs 12, the expected case 18.871429, the worst 40. Interview cost is one per candidate, hire cost four.">${out}</svg>`
}

/* Body figure 5 — the seeded simulation histogram.                     */
function alg83cHistSvg(): string {
  const W = 520, H = 220
  const hist: Array<[number, number]> = [[1, 12628], [2, 32432], [3, 32545], [4, 16699], [5, 4891], [6, 733], [7, 71], [8, 1]]
  const maxV = 33000
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">100,000 shuffled weeks (seed 778899): hires per week</text>`
  hist.forEach(([hires, count], i) => {
    const x = 60 + i * 56
    const bh = (count / maxV) * 150
    out += `<rect x="${x}" y="${180 - bh}" width="40" height="${bh}" rx="3" fill="${i < 3 ? '#2563eb' : i < 5 ? '#059669' : '#7c3aed'}"/>`
    out += `<text x="${x + 20}" y="${172 - bh}" font-size="9.8" text-anchor="middle" fill="#334155">${count.toLocaleString('en-US')}</text>`
    out += `<text x="${x + 20}" y="196" font-size="10.5" text-anchor="middle" fill="#64748b">${hires}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">mean 2.712810 — theory says H₈ = 2.717857; the gap is 0.005 (0.2%)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram of hires per week over one hundred thousand simulated shufflings: 12628 weeks with one hire, 32432 with two, 32545 with three, 16699 with four, 4891 with five, 733 with six, 71 with seven, 1 with eight. The mean is 2.712810 against the theoretical 2.717857.">${out}</svg>`
}

/* Body figure 6 — the indicator-variable diagram.                      */
function alg83bIndicatorSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The indicator trick: one flag per day, each worth its 1/i</text>`
  for (let i = 1; i <= 8; i++) {
    const x = 60 + (i - 1) * 52
    out += `<rect x="${x}" y="50" width="38" height="34" rx="6" fill="${i === 1 ? '#059669' : '#e2e8f0'}" stroke="#94a3b8"/>`
    out += `<text x="${x + 19}" y="72" font-size="11" font-weight="700" text-anchor="middle" fill="${i === 1 ? '#ffffff' : '#334155'}">X${i}</text>`
    out += `<text x="${x + 19}" y="102" font-size="10" text-anchor="middle" fill="#64748b">1/${i}</text>`
  }
  out += `<path d="M 60 130 L 440 130" stroke="#334155" stroke-width="1.5" marker-end="url(#a83i)"/>`
  out += `<defs><marker id="a83i" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="152" font-size="11.5" font-weight="700" text-anchor="middle" fill="#059669">total hires = X₁ + X₂ + … + X₈, so expected hires = 1 + 1/2 + … + 1/8 = H₈</text>`
  out += `<text x="${W / 2}" y="172" font-size="10.5" text-anchor="middle" fill="#64748b">linearity of expectation needs NO independence — the flags may be tangled and the sum still holds</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight small boxes labelled X one through X eight, each with its value one over i underneath, and an arrow summing them: expected hires equal the harmonic sum.">${out}</svg>`
}

export const blocks83a: Block[] = [
  { kind: 'para', text: 'A company needs one office assistant. An agency sends candidates one at a time — you never know who walks in next. After each interview you must decide **on the spot**: hire this person and fire whoever you had, or keep looking. Firing and re-hiring costs money. Interviewing is cheap. How much will this policy cost you, on average, if luck shuffles the candidates?' },
  { kind: 'para', text: 'This is not really about assistants. It is the cleanest window into **randomized algorithms** — algorithms that flip coins as they run, whose cost we price *in expectation*. The same mathematics prices randomized quicksort\'s pivot luck and, in the next lesson, birthday collisions. The whole toolkit is two ideas: a probability of one over i, and a sum that behaves like the natural log.' },
  { kind: 'heading', text: 'The Hiring Rule' },
  { kind: 'para', text: 'The policy is brutally simple: always keep the **best candidate seen so far**. Interview candidate 1 — hire them (somebody must sweep the floor). From then on, hire only when the newcomer beats *everyone* interviewed before. Each interview costs $c_i$; each firing-plus-hiring costs $c_h$. If $m$ hires happen across $n$ candidates, the total bill is $n \\cdot c_i + m \\cdot c_h$. The interview term is fixed; **the hiring term is where the luck lives**.' },
  { kind: 'figure', caption: 'One shuffled week: ranks 3, 1, 4, 2, 5, 6, 7, 8 walk in; the best-so-far flag fires on days 1, 3, 5, 6, 7, 8 — six hires.', svg: alg83aHiringSvg() },
  { kind: 'para', text: 'In the week above, the dice were cruel: the ranks climb toward the end, so nearly every new arrival beats the champion. Six hires. Worst case: candidates arrive in **increasing rank order** — every single one is a new best, $m = n = 8$ hires, bill = 8 + 8 × 4 = **40** (at $c_i = 1$, $c_h = 4$). Best case: the true champion arrives first and $m = 1$: bill = 8 + 4 = **12**. Twelve to forty, all from one shuffle. The question is the average.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'randomized algorithm', def: 'An algorithm whose behaviour depends on coin flips (random choices) as well as input. Its running time or cost is a random variable, priced in expectation.' },
    { term: 'expected value', def: 'The long-run average of a random quantity over many runs of the dice. Written E[X] for a quantity X.' },
    { term: 'indicator variable', def: 'A 0-or-1 flag for a single event: 1 if it happens, 0 if not. Its expectation equals the event\'s probability — the bridge that makes sums easy.' },
    { term: 'harmonic number', def: 'The sum of reciprocals 1 + 1/2 + 1/3 + … + 1/n, written H_n. It grows like the natural log of n.' },
    { term: 'linearity of expectation', def: 'The law that E[X + Y] = E[X] + E[Y] — always, even when X and Y depend on each other. The engine behind the hiring analysis.' },
    { term: 'uniform random order', def: 'Every arrangement of the candidates equally likely — the fair-shuffle assumption the whole analysis stands on.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'The hiring analysis', text: 'Under the assumption that the n candidates arrive in a uniformly random order, the best-so-far hiring policy hires candidate i exactly when candidate i is the best among the first i arrivals; this happens with probability 1/i, so the expected number of hires is the harmonic number H_n = sum of 1/i, and the expected total cost is n·ci + ch·H_n. In five-year-old words: each newcomer wins the crown exactly when they are the best of the first i visitors — a one-in-i chance — so the expected number of coronations is one + one-half + one-third and so on up to one-nth.' },
]

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'The One-in-i Law' },
  { kind: 'para', text: 'Why does candidate i hire with probability exactly $1/i$? Because the shuffle is fair: among the first $i$ arrivals, **every one of them is equally likely to be the best**. The newcomer is the best of the first $i$ in exactly 1 of those $i$ equally likely worlds. So the hire flag on day $i$ fires with probability $1/i$. Day 1: probability 1 — the first candidate always sweeps the floor. Day 2: one half. Day 8: one eighth.' },
  { kind: 'figure', caption: 'The hire probabilities day by day: 1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/7, 1/8.', svg: alg83aProbSvg() },
  { kind: 'heading', text: 'The Indicator Trick' },
  { kind: 'para', text: 'Expected hires feels hard because the days are tangled: whether day 5 hires depends on who arrived on days 1 through 4. The **indicator trick** cuts the knot. Put a flag $X_i$ on each day: 1 if day $i$ hires, 0 otherwise. Total hires = $X_1 + X_2 + \\cdots + X_8$. Now the magic: **linearity of expectation** says the expectation of a sum is the sum of expectations — *even when the pieces depend on each other*. No independence needed.' },
  { kind: 'figure', caption: 'Eight flags, each worth its 1/i in expectation; the sum of the flags is the total hires.', svg: alg83bIndicatorSvg() },
  { kind: 'derivation', title: 'Expected hires = the harmonic number H_n', statement: 'E[hires] $= \\sum_{i=1}^{n} E[X_i] = \\sum_{i=1}^{n} \\frac{1}{i}$', steps: [
    { label: 'Flag the days', explanation: 'Let $X_i = 1$ if day $i$ hires, else 0. Then total hires $m = X_1 + \\cdots + X_n$.' },
    { label: 'Price one flag', explanation: '$E[X_i] = 1 \\cdot P(\\text{hire on day } i) + 0 \\cdot (\\text{else}) = 1/i$ — the one-in-i law.' },
    { label: 'Sum the flags', explanation: 'By linearity of expectation, $E[m] = \\sum_{i=1}^{n} 1/i = H_n$, with no independence assumptions anywhere.' },
    { label: 'Hence', explanation: 'For $n = 8$: $H_8 = 761/280 = 2.717857$ expected hires. For $n = 10$: $7381/2520 = 2.928968$. For $n = 100$: 5.187378.' },
  ] },
  { kind: 'para', text: 'That last step deserves a stare. $H_8$ = 1 + 0.5 + 0.333333 + 0.25 + 0.2 + 0.166667 + 0.142857 + 0.125 = **2.717857** (exactly $761/280$). Out of EIGHT candidates, the fair-shuffle policy expects fewer than **three** coronations. Doubling to $n = 10$ lifts it only to 2.928968. The sum grows at a crawl — like the natural log, $\u0000\ln n$ — because each new term is a smaller and smaller slice.' },
  { kind: 'figure', caption: 'H_n climbs like ln n: 2.717857 at n = 8, 2.928968 at n = 10, 5.187378 at n = 100.', svg: alg83bHnSvg() },
  { kind: 'callout', tone: 'theorem', title: 'The hiring bill in expectation', text: 'With interview cost ci and hire cost ch, the expected total cost for n candidates is n·ci + ch·H_n. At ci = 1, ch = 4, n = 8: 8 + 4 × 2.717857 = 18.871429. At n = 10: 21.715873. The worst case (candidates arrive in increasing order) costs n·ci + n·ch — 40 at n = 8 — and the best case n·ci + ch — 12. Randomization bought the middle shelf. In five-year-old words: you pay the interview fee for everybody no matter what; the coronation fee you pay only for the record-breakers, and there are only about three of those in a fair-shuffled crowd of eight.' },
  { kind: 'figure', caption: 'The bill ladder at n = 8: best 12, expected 18.871429, worst 40.', svg: alg83bCostSvg() },
  { kind: 'para', text: 'How likely is the nasty 40-bill week? The worst order is one specific arrangement of 8 candidates — 1 of $8! = 40320$ equally likely orders. Probability $1/40320 = 0.000025$: once in forty thousand shuffles. The dice almost never deal the full disaster — that is the honest comfort of randomization.' },
]

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The Dice, Actually Rolled' },
  { kind: 'para', text: 'Theory says 2.717857 expected hires for $n = 8$. The engine rolled the dice — 100,000 shuffled weeks under a fixed seed (778899, so the run is exactly reproducible) — and counted. The histogram: 12,628 weeks with 1 hire, 32,432 with 2, 32,545 with 3, 16,699 with 4, 4,891 with 5, 733 with 6, 71 with 7, and exactly **1** unlucky week with all 8 hires. The mean: **2.712810** — within 0.005 (about 0.2%) of theory. The one-in-i law is not a bookkeeping trick; it is what the dice actually do at scale.' },
  { kind: 'figure', caption: 'The 100,000-week census: the hump sits at 2-3 hires; the all-8 week happened exactly once.', svg: alg83cHistSvg() },
  { kind: 'para', text: 'Read the shape too, not just the mean. The hump covers 2 and 3 hires (32,432 + 32,545 = 64,977 weeks — about 65%). The catastrophic tail is thin: 7-hire weeks happened 71 times in 100,000 (0.07%), and the 8-hire disaster exactly once (0.001%, against a theory of 0.0025% — one roll of 100,000 dice). The thin tail is the whole sales pitch of randomized algorithms: bad weeks are not impossible, they are **rare and priced**.' },
  { kind: 'callout', tone: 'insight', title: 'Where else this exact trick runs', text: 'Randomized quicksort prices its comparisons with the same flag-and-sum move: each pair of elements contributes when one becomes the pivot boundary — the sum behaves like 2n ln n. Skip lists, hash-table probes, and the next lesson\'s birthday collisions all price themselves by indicator sums. Learn the move once and you own a family of analyses.' },
  { kind: 'heading', text: 'The Craft: Honest Randomization' },
  { kind: 'list', items: [
    '(i) The analysis assumes a UNIFORM random order — a biased shuffle (adversary-sorted input, lazy random) breaks every number in this lesson. Randomize first, analyze second.',
    '(ii) Expectation is not a guarantee: 40-bill weeks exist (1 in 40,320). Systems that must not spike need bounds or fallbacks, not just good averages.',
    '(iii) Linearity of expectation never demands independence — that is its superpower. Correlated flags still sum honestly.',
    '(iv) H_n grows like ln n + 0.5772 (the Euler-Mascheroni constant as the correction) — the crawl, not the cliff: doubling candidates adds a fraction of a hire, not a doubling of hires.',
    '(v) Reproducible dice: pin the seed (ours is 778899). A simulation you cannot re-run is an anecdote, not a census.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Expectation vs guarantee, again', text: 'A randomized algorithm with expected cost X can still run over X on some coin sequences. The hiring analysis prices the AVERAGE; it does not cap any single week. Engineering with randomized algorithms means asking BOTH questions: what is the expectation, and how fat is the tail? Here the tail is 1/40320-thin — acceptable for hiring, fatal for a medical device.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE and app-exams drill four shapes here: (1) state P(hire on day i) = 1/i and justify it by symmetry among the first i arrivals; (2) compute E[hires] = H_n for small n (know H_8 = 761/280 ≈ 2.72); (3) apply linearity of expectation to indicator sums, including dependent flags; (4) contrast expected cost n·ci + ch·H_n with best/worst cases. The indicator trick is also the standard tool for randomized quicksort\'s expected Θ(n log n) comparisons — the exam\'s favourite follow-up.' },
  { kind: 'formula', name: 'The one-in-i law', latex: 'P(X_i = 1) = \\frac{1}{i}', note: 'Candidate i is the best of the first i arrivals in 1 of i equally likely worlds — day 1 always hires.' },
  { kind: 'formula', name: 'Expected hires', latex: 'E[m] = H_n = \\sum_{i=1}^{n} \\frac{1}{i}', note: 'H_8 = 761/280 = 2.717857; H_10 = 7381/2520 = 2.928968; H_100 = 5.187378 — the ln n crawl.' },
  { kind: 'formula', name: 'Expected total cost', latex: 'E[\\text{cost}] = n \\cdot c_i + c_h \\cdot H_n', note: 'At ci = 1, ch = 4, n = 8: 18.871429, bracketed by best 12 and worst 40.' },
  { kind: 'formula', name: 'Worst-case order probability', latex: 'P(\\text{all increasing}) = \\frac{1}{n!} = \\frac{1}{40320}', note: 'One of 40320 equally likely orders is the full disaster — probability 0.000025.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'Why does candidate i get hired with probability exactly 1/i?', options: ['Because i candidates remain after day i', 'Because among the first i arrivals, each is equally likely to be the best', 'Because hiring costs divide by i', 'Because the agency sends i candidates per day', 'Because the best-so-far rule resets every i days'], answer: 1, explain: 'The fair shuffle makes all i! orders of the first i arrivals equally likely, and the newcomer is the best of those i people in exactly 1/i of the worlds — pure symmetry. Nothing divides by i mechanically; the remaining-candidates and per-day-count options misread the setup, and the rule never resets.' },
    { q: 'The expected number of hires for 8 candidates is…', options: ['8', '4', 'H₈ = 761/280 ≈ 2.717857', 'ln 8 ≈ 2.079', '1'], answer: 2, explain: 'E[hires] = 1 + 1/2 + … + 1/8 = 761/280 = 2.717857 — the harmonic sum, slightly ABOVE ln 8 = 2.079 because the +1 seed and the Euler correction lift it. 8 is the worst case (all increasing), 1 the best case, and 4 is just the midpoint guess.' },
    { q: 'Which law lets us sum the day-flags even though the days depend on each other?', options: ['The birthday-paradox bound', 'Linearity of expectation', 'Bayes\' rule', 'The law of large numbers', 'The Central Limit Theorem'], answer: 1, explain: 'Linearity of expectation says E of a sum equals the sum of the E\'s with NO independence required — the tangled days still add honestly. Bayes and CLT answer different questions, and the birthday bound is the next lesson\'s tool.' },
    { q: 'At ci = 1 and ch = 4, the expected total bill for 8 candidates is…', options: ['12', '40', '18.871429', '21.715873', '10.871429'], answer: 2, explain: '8 interviews + 4 × H₈ = 8 + 10.871429 = 18.871429. The 12 is the best case, 40 the worst, 21.715873 belongs to n = 10, and 10.871429 is only the hire-fee half of the bill.' },
    { q: 'In the seeded 100,000-week census, how often did the full 8-hire disaster occur, and what does theory predict?', options: ['Never — and theory agrees it cannot happen', 'Exactly once, against a predicted 1/40320 rate', 'About 4,000 times — disasters are common', 'Exactly 100 times', 'The census did not count disasters'], answer: 1, explain: 'The engine\'s histogram shows exactly one week with 8 hires out of 100,000, while theory prices the all-increasing order at 1/40320 ≈ 0.000025 — one in about 40,000 weeks. The observed single occurrence sits comfortably near that rate; 4,000 or 100 would contradict both the histogram and the analysis.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute H_4 and H_8 as exact fractions.', solution: ['Add the reciprocals: H_4 = 1 + 1/2 + 1/3 + 1/4.', 'Now, common denominator 12: 12/12 + 6/12 + 4/12 + 3/12 = 25/12.', 'So, H_4 = 25/12 ≈ 2.083333.', 'For H_8 the pinned exact value is 761/280 ≈ 2.717857 (denominator 840 reduced).', 'Hence each extra day adds a smaller and smaller slice — the crawl in action.'], answer: 'H_4 = 25/12; H_8 = 761/280' },
      { q: 'Why does day 1 ALWAYS hire?', solution: ['On day 1 there is no previous assistant to compare against.', 'Now, the best-so-far rule must staff the position — candidate 1 is trivially the best so far.', 'So, X_1 = 1 with probability 1.', 'Hence the first term of the harmonic sum is 1/1 = 1 — the seed every hiring week pays.'], answer: 'no predecessor exists — the seed hire is certain' },
      { q: 'List the hire days for the pinned week (ranks 3, 1, 4, 2, 5, 6, 7, 8).', solution: ['Walk the ranks keeping the running best: 3 (best 3), 1 (no), 4 (best 4), 2 (no), 5 (best 5), 6 (best 6), 7 (best 7), 8 (best 8).', 'Now, the flag fires where the rank beats the running best.', 'So, hires happen on days 1, 3, 5, 6, 7, 8 — six hires.', 'Hence this unlucky order costs 8 + 6 × 4 = 32 at ci = 1, ch = 4.'], answer: 'days 1, 3, 5, 6, 7, 8 — six hires, bill 32' },
      { q: 'What is 8! and what is the probability of the worst-case order?', solution: ['8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40320 equally likely orders.', 'Now, the worst case is ONE specific order (strictly increasing rank).', 'So, its probability is 1/40320 ≈ 0.000025.', 'Hence the full-disaster week arrives about once per forty thousand shuffles.'], answer: '8! = 40320; P = 1/40320 = 0.000025' },
    ] },
    { level: 'L2', questions: [
      { q: 'Show that E[hires] for 8 candidates is 2.717857, step by step.', solution: ['Write the flag sum: E[m] = E[X_1] + … + E[X_8].', 'Now, price each flag by the one-in-i law: 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 + 1/7 + 1/8.', 'So, with denominator 840: (840 + 420 + 280 + 210 + 168 + 140 + 120 + 105)/840 = 2283/840.', 'Reduce: 2283/840 = 761/280 = 2.717857142857…', 'Hence fewer than three coronations on average — the pinned H_8.'], answer: '761/280 = 2.717857', figures: [{ caption: 'The eight flag contributions stacking to 761/280.', svg: alg83cStackSvg() }] },
      { q: 'A rival policy hires every candidate who scores ABOVE the average of those seen so far. Does the 1/i law still apply to it? Argue honestly.', solution: ['The 1/i law leaned on ONE fact: candidate i is best-of-first-i with probability 1/i, by symmetry.', 'Now, an average-based rule fires on a DIFFERENT event — above-average-so-far — whose probability depends on the actual score distribution, not just ranks.', 'So, the event is not a pure rank-symmetry event; P(flag i = 1) is no longer forced to 1/i and varies with the score model.', 'Hence the honest answer: the harmonic pricing does NOT transfer; the rival needs its own analysis, and without a score model it cannot be priced at all.'], answer: 'no — the law prices rank-events only; other rules need their own analysis' },
      { q: 'The expected bill at n = 8 is 18.871429 and the worst is 40. How much of the worst-case gap is interview cost versus hire cost?', solution: ['Split the bill: interview part = n·ci = 8 in every scenario.', 'Now, the hire part varies: best 4 (1 hire), expected 10.871429 (2.717857 hires), worst 32 (8 hires).', 'So, the best-to-worst gap is 40 − 12 = 28, ALL of it in the hire column (32 − 4).', 'Hence randomization does not touch the fixed interview floor; it prices and thins the coronation tail.'], answer: 'the entire 28 of gap lives in the hire column' },
      { q: 'Explain why H_n grows like ln n rather than like n.', solution: ['Each term 1/i shrinks as i grows: the k-th new candidate adds only 1/k of a hire in expectation.', 'Now, compare the partial sums with the integral of 1/x: H_n sits between ln(n+1) and 1 + ln n.', 'So, doubling n adds roughly ln 2 ≈ 0.693 of a hire — not another n worth.', 'Hence the crawl: H_8 = 2.72, H_10 = 2.93, H_100 = 5.19 — the pinned ladder.'], answer: 'the terms shrink; the sum trails the natural log' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove the one-in-i law from the uniform-shuffle assumption, and say exactly where symmetry is used.', solution: ['The uniform shuffle makes all i! relative orders of the first i candidates equally likely.', 'Now, relabeling candidates maps orders to orders bijectively — no arrangement is privileged.', 'So, the event "candidate i is the maximum of the first i" covers exactly 1/i of the worlds: fix the other i − 1 in any order and slide candidate i through the i positions — exactly one position makes it the maximum.', 'Hence P(X_i = 1) = 1/i; the bijection (symmetry) is the entire proof, and it uses NOTHING about days j > i.', 'The independence question never arises because linearity of expectation never asked for it.'], answer: 'a bijection slides candidate i through i positions; exactly one wins', figures: [{ caption: 'The symmetry argument: i positions for the newcomer, one is the crown.', svg: alg83cSymSvg() }] },
      { q: 'Design the cost parameters (ci, ch) that make the hiring policy WORSE than interviewing everyone and then re-interviewing the best candidate afterwards. What does the boundary tell you?', solution: ['The alternative policy: interview all n once (cost n·ci total, no hires), then re-interview the recorded best (cost ci + ch once).', 'Now, alternative total = (n + 1)·ci + ch; best-so-far expected total = n·ci + ch·H_n.', 'So, the alternative wins when ch·H_n > (n + 1)·ci, i.e. when ch > (n + 1)·ci / H_n.', 'At n = 8, ci = 1: boundary ch > 9/2.717857 = 3.31 — our ch = 4 sits PAST it, meaning the record-then-reinterview alternative is cheaper in expectation at these parameters.', 'Hence the boundary says the honest engineering question is never "is the policy elegant" but "what do the parameters say" — the analysis hands you the switching price.'], answer: 'the switch price is ch > (n+1)·ci/H_n ≈ 3.31 at n = 8, ci = 1' },
      { q: 'The census counted one 8-hire week in 100,000 while theory says 1/40320 ≈ 2.48 per 100,000. Reconcile the observation with the prediction.', solution: ['Theory: each week independently hits the all-increasing order with probability 1/40320.', 'Now, the expected count over 100,000 weeks is 100000/40320 ≈ 2.48.', 'So, the DISCRETE Poisson spread around that mean is wide: P(zero hits) ≈ e^(−2.48) ≈ 0.084 — seeing exactly 0, 1, or 2 hits is entirely unremarkable.', 'The engine\'s single observed disaster sits inside the natural noise band.', 'Hence one observation neither confirms nor refutes the law — the census\'s power lives in its MEAN (2.712810 vs 2.717857), not in its rarest tail.'], answer: 'a mean of 2.48 carries Poisson noise; one hit is ordinary' },
      { q: 'Carry the indicator trick to a new setting: candidates arrive in fair-shuffled order, but you may "freeze" once — refuse all later candidates after a hire you like. Does E[hires] still equal H_n? Argue with flags.', solution: ['The flags X_i were defined as "day i hires under the best-so-far rule".', 'Now, the freeze variant CHANGES the rule: once frozen, later days hire with probability 0, so the flags themselves change definition — the sum is no longer over the same events.', 'So, the honest accounting: define Y_i = 1 if day i fires under the freeze rule; Y_i = X_i for days before the freeze and 0 after; E[sum Y] < E[sum X] = H_n always, with equality only when freezing never triggers.', 'Hence H_n is the ceiling of the frozen family — the trick transfers, but the flags must be redefined per rule; indicators are a grammar, not a constant.'], answer: 'redefine the flags per rule; H_n is the unfrozen ceiling' },
    ] },
  ] },
]

/* Solution figure — the flag contributions stacking to H_8.            */
function alg83cStackSvg(): string {
  const W = 500, H = 180
  const parts = [1, 0.5, 0.333333, 0.25, 0.2, 0.166667, 0.142857, 0.125]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Eight flags stack to H₈ = 761/280 ≈ 2.717857</text>`
  let x = 50
  const colors = ['#059669', '#2563eb', '#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#7c3aed', '#7c3aed']
  parts.forEach((p, i) => {
    const w = p * 120
    out += `<rect x="${x}" y="46" width="${Math.max(w, 12)}" height="36" fill="${colors[i]}" opacity="0.92"/>`
    out += `<text x="${x + Math.max(w, 12) / 2}" y="68" font-size="9.8" font-weight="700" text-anchor="middle" fill="${i === 0 ? '#ffffff' : '#1e293b'}">${p === 1 ? '1' : p.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}</text>`
    x += Math.max(w, 12) + 3
  })
  out += `<text x="50" y="110" font-size="10.5" fill="#64748b">bar widths proportional to 1/i — the seed flag alone is half the total</text>`
  out += `<text x="${W / 2}" y="140" font-size="12" font-weight="700" text-anchor="middle" fill="#059669">2283/840 = 761/280 = 2.717857</text>`
  out += `<text x="${W / 2}" y="162" font-size="10.5" text-anchor="middle" fill="#64748b">day-1 flag 1.0 · day-2 0.5 · day-3 0.333 · … · day-8 0.125</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight bars of width proportional to one over i, stacking from 1 down to 0.125, totalling 2.717857. The caption notes the seed flag alone is half the total.">${out}</svg>`
}

/* Solution figure — the symmetry argument.                             */
function alg83cSymSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The symmetry slide: i spots, one crown</text>`
  for (let i = 1; i <= 8; i++) {
    const x = 60 + (i - 1) * 52
    out += `<rect x="${x}" y="48" width="38" height="30" rx="5" fill="${i === 8 ? '#dcfce7' : '#e2e8f0'}" stroke="#94a3b8"/>`
    out += `<text x="${x + 19}" y="68" font-size="10" text-anchor="middle" fill="#334155">p${i}</text>`
  }
  out += `<circle cx="${60 + 7 * 52 + 19}" cy="40" r="12" fill="#059669"/>`
  out += `<text x="${60 + 7 * 52 + 19}" y="44" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">★</text>`
  out += `<text x="${W / 2}" y="112" font-size="11" fill="#334155" text-anchor="middle">fix the other i − 1 people in any order</text>`
  out += `<text x="${W / 2}" y="132" font-size="11" fill="#334155" text-anchor="middle">slide the newcomer through the i positions — exactly one is the crown</text>`
  out += `<text x="${W / 2}" y="158" font-size="11.5" font-weight="700" text-anchor="middle" fill="#059669">P(crown) = 1/i — pure symmetry, no dice needed per day</text>`
  out += `<text x="${W / 2}" y="178" font-size="10.5" text-anchor="middle" fill="#64748b">the star marks the winning slot for the newest candidate among the first i</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight slots in a row with a star over the last one. The text explains that fixing the other people and sliding the newcomer through the eight positions gives exactly one winning slot, so the crown probability is one over eight.">${out}</svg>`
}

export const lesson83: Lesson = {
  id: 'alg-randomized-algorithms-the-hiring-analysis',
  number: '8.3',
  title: 'Randomized Algorithms: the Hiring Analysis',
  concepts: [
    'The best-so-far hiring policy hires candidate i exactly when i is the best of the first i arrivals — probability 1/i by pure symmetry',
    'The indicator trick: flags X_i per day, summed by linearity of expectation with NO independence needed',
    'E[hires] = H_n: H_8 = 761/280 = 2.717857, H_10 = 7381/2520 = 2.928968, H_100 = 5.187378 — the ln n crawl',
    'The bill ladder at ci=1, ch=4, n=8: best 12, expected 18.871429, worst 40 — all 28 of the gap lives in the hire column',
    'The worst order is 1 of 40320 equally likely shuffles — probability 0.000025, a 1-in-40,320 tail',
    'The seeded census (778899, 100k weeks): mean 2.712810 vs theory 2.717857; the hump sits at 2-3 hires',
  ],
  objectives: [
    'justify P(hire on day i) = 1/i from the uniform-shuffle symmetry and identify exactly where symmetry is used',
    'deploy indicator variables and linearity of expectation on dependent events without flinching',
    'compute H_n for small n exactly and price expected costs n·ci + ch·H_n against best and worst brackets',
    'read a seeded simulation census against its theoretical mean and reason about which discrepancies matter',
    'locate the parameter boundary where a rival policy beats the analyzed one and explain the switch price',
    'carry the flag-and-sum grammar to a new rule honestly — redefining flags rather than transplanting constants',
  ],
  prerequisites: [
    'alg-the-greedy-idea-and-its-proof-duty',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch05',
    'cs-alg-ch08-gate-cse-greedy',
  ],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}
