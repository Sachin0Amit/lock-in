import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part B: the one-second    */
/*  census SVG builder (DLD slate palette) + the middle third of the  */
/*  lesson blocks (the one-second census as the estimation craft,    */
/*  the technology revisit priced exactly, and the monotonicity      */
/*  census).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the one-second census: four labelled capacity bars
   on a log scale — the largest input each family finishes in one
   second on a 10⁸-ops/s machine. */
function alg23OneSecondSvg(): string {
  const rows = [
    { name: 'linear (n)', cap: '100,000,000', logLen: 8.0, note: 'one hundred million', color: '#2563eb' },
    { name: 'n lg n', cap: '≈ 4.5 million', logLen: 6.65, note: 'between 4.4 and 4.6 million', color: '#d97706' },
    { name: 'quadratic (n²)', cap: '10,000', logLen: 4.0, note: 'ten thousand', color: '#dc2626' },
    { name: 'cubic (n³)', cap: '464', logLen: 2.67, note: '464³ = 99,897,344 ≤ 10⁸', color: '#dc2626' },
  ]
  const x0 = 170, unit = 78, y0 = 92
  let bars = ''
  for (let i = 0; i < rows.length; i++) {
    const y = y0 + i * 52
    const w = rows[i].logLen * unit
    bars += `<text x="160" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="${rows[i].color}">${rows[i].name}</text>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="${rows[i].color}" opacity="0.14"/>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="none" stroke="${rows[i].color}" stroke-width="1.4"/>`
    bars += `<text x="${x0 + w + 12}" y="${y + 16}" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].cap}</text>`
    bars += `<text x="${x0 + w + 12}" y="${y + 32}" font-size="11" fill="#64748b">${rows[i].note}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 350" role="img" aria-label="The one-second census on a hundred-million-operations-per-second machine: linear work finishes a hundred million items in a second; n lg n work about four and a half million; quadratic work ten thousand; cubic work 464, because 464 cubed is 99,897,344, just under the hundred million, while 465 cubed already exceeds it. The bars are drawn on a log scale — each grid unit is one power of ten." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ONE-SECOND CENSUS — what fits in a second at 10⁸ operations per second</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the largest n each family finishes: bars on a log scale, one grid unit = one power of ten</text>
  ${bars}
  <line x1="${x0}" y1="316" x2="${x0 + 8 * unit}" y2="316" stroke="#64748b" stroke-width="1.4"/>
  ${[0, 2, 4, 6, 8].map((k) => `<line x1="${x0 + k * unit}" y1="312" x2="${x0 + k * unit}" y2="320" stroke="#64748b" stroke-width="1.4"/><text x="${x0 + k * unit}" y="334" text-anchor="middle" font-size="11" fill="#64748b">10${['⁰', '', '²', '', '⁴', '', '⁶', '', '⁸'][k]}</text>`).join('')}
  <text x="920" y="308" text-anchor="end" font-size="11.5" fill="#64748b">items per second, log scale</text>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'heading',
    text: 'The one-second census: estimation as an exam skill',
  },
  {
    kind: 'para',
    text: 'The census table becomes a working skill the moment you attach it to a machine. Take the honest field laptop of chapter 1, running $10^8$ charged operations per second — and ask the question every examiner and every engineer asks: *what is the largest input the method finishes in one second?* The answer, family by family, is the one-second census, and it is the single most transferable table in this chapter: four numbers that turn a growth class into a job size.',
  },
  {
    kind: 'table',
    caption: 'The one-second census at 10⁸ operations per second — the largest input each family finishes in one second, each cell with its one-line derivation.',
    head: ['family', 'the one-second input', 'the derivation'],
    rows: [
      ['linear', '100,000,000', '10⁸ items at one operation each'],
      ['n lg n', 'about 4.5 million', 'n lg n = 10⁸ first breaks the budget between n = 4.4 and 4.6 million'],
      ['quadratic', '10,000', '10⁴ squared is exactly 10⁸'],
      ['cubic', '464', '464³ = 99,897,344 ≤ 10⁸ < 465³'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The one-second census drawn: four capacity bars on a log scale — the linear method finishing a hundred million items, the n lg n method about four and a half million, the quadratic method ten thousand, the cubic method 464 (with 465³ already past the line).',
    svg: alg23OneSecondSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The census as a hiring decision',
    steps: [
      'Take a million-record job landing on the field laptop — the $10^8$-operations-per-second machine — and three candidate methods whose families the census knows: a linear scan, a linearithmic index build, and a quadratic all-pairs pass.',
      'So, price the scan: a million steps at $10^8$ per second is a hundredth of a second — the job is done before the progress bar could draw itself.',
      'Now, price the index build: 19,931,569 steps — the census row itself — is about two-tenths of a second on the same machine: still instant, and worth building if the scan will be run many times over.',
      'Check the quadratic pass: $10^{12}$ steps at $10^8$ per second is ten thousand seconds — nearly three hours — a census verdict the all-pairs design cannot appeal.',
      'Hence the census is a hiring decision in four divisions: the linear and linearithmic candidates are hired on the spot, the quadratic candidate is fired by arithmetic — and no benchmark on a small test file ever needed to run.',
    ],
  },
  {
    kind: 'para',
    text: 'Each cell deserves its one-line derivation, because the derivations are the skill. The linear cell is the rate itself: a hundred million operations buys a hundred million items. The quadratic cell is one square root: $\\sqrt{10^8} = 10^4$. The cubic cell is honest to the digit: $464^3 = 99{,}897{,}344$, which fits — while $465^3 = 100{,}544{,}625$, which does not; the census does not round up, because the machine will not either. And the linearithmic cell teaches a different lesson: $n \\lg n = 10^8$ has no closed-form answer, so the census *squeezes* it — the solution sits between $n = 4.4$ and $4.6$ million, and the quoted "about four and a half million" carries that squeeze in three words. Two of the four cells are exact, one is a square root, one is a bracket — the estimation craft in miniature.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The census as the numerical answer',
    text: 'GATE numerical-answer questions price exactly this skill: *“on a machine running 10⁸ operations per second, what is the largest input a quadratic method finishes in one second?”* The move is one census step — one second buys $10^8$ operations, the quadratic family bills $n^2$ of them, and $\\sqrt{10^8} = 10^4$, so the answer is 10,000, the census row itself. The cubic version prices the same skill at the digit: $464^3 = 99{,}897{,}344$ fits inside the second and $465^3 = 100{,}544{,}625$ does not — the machine does not round up, and neither does the census. Every such question is the family named, the row pulled, one root or one division taken; the habit is to name the family first and let the census do the arithmetic.',
  },
  {
    kind: 'para',
    text: 'Cross-check the two tables once, because they are the same arithmetic wearing different units. The quadratic one-second cell, 10,000, is exactly the census table\'s $n^2$ row at the $10^4$ column: one second at $10^8$ operations per second is $10^8$ steps, and the register whose square is $10^8$ is $10^4$ — the two tables agree by construction. The cubic cell\'s home is between census columns: $464^3$ just fits the second while $1{,}000^3$ is a thousand seconds — the cubic cell lives between the $10^2$ and $10^3$ columns of the big table. When the two tables disagree, suspect your arithmetic, not the census: they are one instrument, read endwise.',
  },
  {
    kind: 'para',
    text: 'The one-second census has one honest limit, inherited straight from the RAM honesty band of the first lesson: its cells are *step* budgets, and real seconds drift around them — a cache that holds the working set makes a real run faster than its step count suggests, and a register that spills out of cache makes it slower. The census is calibrated for the decision that matters: *between families*, where the factors run to the thousands, every cache on earth is a rounding error. Inside one family, between two implementations differing by a constant, the census says nothing — that comparison belongs to the stopwatch, and the next section\'s field test is the right instrument for it. Instruments again: the census for families, the stopwatch for constants.',
  },
  {
    kind: 'heading',
    text: 'The technology revisit: fifty thousand times, priced',
  },
  {
    kind: 'para',
    text: 'Chapter 1 priced the two methods at the million-key register and gasped: the quadratic bill is a trillion steps, the $n \\lg n$ bill is 19,931,569, "a factor of about fifty thousand". The census now pays that debt to the digit. The division is $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — fifty *thousand* times, with the decimal now on the table. Better still, the census explains why the factor takes the shape it does: the quadratic bill at the million register is $n^2$, the linearithmic bill is $n \\lg n$, and their ratio is exactly $n / \\lg n$ — the input size divided by its own logarithm, $10^6 / 19.93 = 50{,}171.7$. The gap between the methods is not a mystery number; it is the input size itself, paid back at the discount of its own halving count.',
  },
  {
    kind: 'para',
    text: 'The same identity prices the gap at every register size, and watching it shrink teaches the second lesson of the census. At $n = 1{,}000$ the quadratic method bills $10^6$ steps against the linearithmic 9,966 — a ratio of $1{,}000 / 9.966 \\approx 100$. At $n = 10^6$ the ratio is 50,171.7. The *better* method is worth a hundred times at the thousand register and fifty thousand times at the million — the advantage of the better family *grows with the input*, exactly because the ratio is $n / \\lg n$ and $n$ outgrows its own log without limit. Method choice is not a constant-factor preference; it is a bet that gets better the larger your data grows — the technology argument, now with its arithmetic on the table.',
  },
  {
    kind: 'heading',
    text: 'The monotonicity census: why “for all n ≥ n₀” works at all',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The monotonicity census (banked, CLRS 3.2)',
    text: 'A function $f$ is **monotonically increasing** if $m \\le n$ implies $f(m) \\le f(n)$; **strictly increasing** if $m < n$ implies $f(m) < f(n)$. Every family in the growth census is eventually monotonically increasing — past a small start, each one only ever grows — and this is *why* the sandwich definitions can talk about “for all $n \\ge n_0$” at all: a promise made past a threshold is only keepable by a function that never turns around and breaks it.',
  },
  {
    kind: 'para',
    text: 'There is a quiet assumption beneath every threshold sentence this chapter has written, and honesty demands it be named. The definitions of $O$, $\\Omega$ and $\\Theta$ all promise an inequality *for all $n \\ge n_0$* — past the threshold, forever. That promise is only meaningful because the census families are eventually monotone. A function that oscillated forever — large at a million, small at two million, large again at three — would make a mockery of every threshold claim: no single $n_0$ could stand behind an inequality the function keeps breaking. The census families hold none of these pathologies; each one, past its small-$n$ wiggles, only ever grows, and *strictly*: $m < n$ implies $f(m) < f(n)$. That is why the sandwich of the previous lesson could be verified once past $n_0 = 22$ and trusted for all larger $n$ — monotonicity is the licence the "forever" cashes.',
  },
  {
    kind: 'para',
    text: 'The monotonicity census closes the chapter\'s engine room: the unit (one tick), the sentence (a bound with witnesses), and now the guarantee that the sentence, once true past its threshold, stays true. What remains is the census\'s own slowest-growing star — the $\\lg$ row that went from three to twenty while its input went from ten to a million — and that star deserves a lesson of its own: the logarithm, its laws, its base-change identity, and the halving census that makes it the honest price of every divide-and-discard method in this book.',
  },
]
