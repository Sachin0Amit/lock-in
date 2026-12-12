import type { Block } from '../../../src/data/library/types'

export function alg12InductionLadderSvg(): string {
  let stair = ''
  for (let r = 1; r <= 8; r++) {
    for (let c = 0; c < r; c++) {
      stair += `<rect x="${26 + c * 20}" y="${52 + (r - 1) * 21}" width="17" height="17" rx="2" fill="#2563eb"/>`
    }
  }
  const rungY = (k: number) => 50 + (8 - k) * 27
  let rungs = ''
  for (let k = 1; k <= 8; k++) {
    const strong = k === 1 || k === 8
    const fill = strong ? '#059669' : '#e2e8f0'
    const stroke = strong ? '#059669' : '#94a3b8'
    rungs += `<rect x="380" y="${rungY(k) - 3.5}" width="130" height="7" rx="3.5" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
  }
  let arrows = ''
  for (let k = 2; k <= 8; k++) {
    const y = rungY(k)
    arrows += `<line x1="445" y1="${y - 6}" x2="445" y2="${y - 12}" stroke="#7c3aed" stroke-width="1.5"/>`
    arrows += `<polygon points="445,${y - 17} 441,${y - 10} 449,${y - 10}" fill="#7c3aed"/>`
  }
  let midLabels = ''
  for (let k = 2; k <= 7; k++) {
    midLabels += `<text x="368" y="${rungY(k) + 4}" font-size="12" text-anchor="end" fill="#64748b">k = ${k}</text>`
  }
  return `<svg viewBox="0 0 640 310" role="img" aria-label="The sum 1 + 2 up to 8 drawn as a staircase of 36 blue cells, beside an induction ladder: the basis rung k = 1 and the destination rung k = 8 are green, and one purple arrow between each pair of rungs marks the single proved inductive step">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The sum formula as a staircase — and the induction ladder that climbs it</text>
  ${stair}
  <text x="105" y="240" font-size="12" text-anchor="middle" fill="#64748b">the staircase — 36 cells in all</text>
  <line x1="380" y1="40" x2="380" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="510" y1="40" x2="510" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  ${rungs}
  ${arrows}
  <text x="368" y="243" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 1 — the basis: 1 = 1 × 2 / 2</text>
  <text x="368" y="54" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 8 — 1 + 2 + … + 8 = 36 = 8 × 9 / 2</text>
  ${midLabels}
  <text x="445" y="268" font-size="12" text-anchor="middle" fill="#334155">every arrow is the same step — proved once for all k</text>
  <text x="320" y="294" font-size="12.5" font-weight="600" text-anchor="middle" fill="#1e293b">basis holds rung 1 · the step lifts every rung · so the formula holds on every rung up to k = 8</text>
</svg>`
}

export function alg12EuclidPanelSvg(): string {
  const primes = ['2', '3', '5', '7', '11', '13']
  let chips = ''
  primes.forEach((p, i) => {
    const x = 22 + i * 103
    chips += `<rect x="${x}" y="58" width="58" height="26" rx="13" fill="#2563eb"/>`
    chips += `<text x="${x + 29}" y="76" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">${p}</text>`
    chips += `<text x="${x + 29}" y="100" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">remainder 1</text>`
  })
  return `<svg viewBox="0 0 640 306" role="img" aria-label="The 30,031 audit: six prime chips 2, 3, 5, 7, 11 and 13, each leaving remainder 1 against 30,031; the composite factorisation 30,031 = 59 × 509 in a green bar; and the honest conclusion in an amber bar — a prime factor lies outside the list, never the claim that N + 1 is itself prime">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The 30,031 audit — six primes, six remainders, one honest wording</text>
  <text x="320" y="44" font-size="12.5" text-anchor="middle" fill="#64748b">N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030, so N + 1 = 30,031</text>
  ${chips}
  <text x="320" y="126" font-size="12.5" text-anchor="middle" fill="#334155">every remainder is 1 — none of the six listed primes divides 30,031</text>
  <rect x="60" y="146" width="520" height="42" rx="8" fill="#059669"/>
  <text x="320" y="172" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">30,031 = 59 × 509 — composite, and both 59 and 509 lie outside the list</text>
  <rect x="60" y="202" width="520" height="58" rx="8" fill="#d97706"/>
  <text x="320" y="226" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">the honest conclusion: N + 1 has a prime factor outside the list</text>
  <text x="320" y="248" font-size="12.5" text-anchor="middle" fill="#ffffff">never the careless claim that N + 1 is itself prime</text>
  <text x="320" y="286" font-size="12" text-anchor="middle" fill="#64748b">assume the six primes are all of them → 30,031 breaks the assumption → QED</text>
  <rect x="560" y="276" width="11" height="11" fill="#1e293b"/>
</svg>`
}

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'Induction — the Walk Turned into Mathematics',
  },
  {
    kind: 'para',
    text: 'Strip the labels off the three-step discipline and a very old shape appears. Initialization proved the invariant for the smallest case — the very first iteration. Maintenance proved that any one case implies the next. Termination observed that the loop stops, so the accumulated cases cover the whole computation. That is precisely mathematical induction on the iteration count: the basis case is initialization, the inductive step is maintenance, and the loop bound is what stops the climbing. Once you see the identity, you can read every invariant proof as an induction proof wearing work clothes — and every induction proof as an invariant argument at rest.',
  },
  {
    kind: 'para',
    text: 'Stated for a property P of the positive integers, induction asks exactly two things. First, the basis case: P holds at 1, or wherever the counting honestly starts. Second, the inductive step: for every $k$, if P holds at $k$, then P holds at $k + 1$. The ‘if’ clause is called the inductive hypothesis — you are granted it, you did not earn it, and your only job is to convert one rung into the next. Nobody proves the infinite directly; you prove the first rung and the shape of every hop, and the infinite follows as a consequence.',
  },
  {
    kind: 'derivation',
    title: 'The staircase sum by induction',
    statement: 'For every positive integer k, the sum $1 + 2 + \\cdots + k$ equals $k(k+1)/2$ — in particular $1 + 2 + \\cdots + 8 = 36$.',
    steps: [
      {
        label: 'Basis — k = 1',
        formula: '1 = \\frac{1 \\times 2}{2}',
        explanation: 'The sum over one integer is that integer, and the closed form at $k = 1$ also gives 1 — the first rung holds.',
      },
      {
        label: 'Inductive hypothesis',
        formula: '1 + 2 + \\cdots + k = \\frac{k(k+1)}{2}',
        explanation: 'For some $k \\geq 1$, assume the formula — this is the rung we stand on, granted rather than earned.',
      },
      {
        label: 'Inductive step',
        formula: '\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}',
        explanation: 'Add the next integer to both sides; the algebra closes on the same shape at $k + 1$ — the hop to the next rung.',
      },
      {
        label: 'Check at k = 8',
        formula: '1 + 2 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
        explanation: 'Climb rung by rung from the basis and the pinned total appears — the staircase of this lesson holds exactly 36 cells.',
      },
    ],
    result: 'The formula holds for every positive integer $k$, by basis plus step; at $k = 8$ the sum is $36 = 8 \\times 9 / 2$.',
  },
  {
    kind: 'figure',
    caption: 'The sum formula as a staircase — row r carries r cells, 36 cells in all — and the induction ladder beside it: the basis holds rung k = 1, and the step, proved once, lifts every rung to the next, so the formula holds on every rung up to k = 8.',
    svg: alg12InductionLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The staircase sum',
    latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}',
    note: 'Proved by induction — the basis checks 1 = 1 × 2 / 2, and the step closes (k + 1)(k + 2) / 2; at n = 8 the sum is 36 = 8 × 9 / 2.',
  },
  {
    kind: 'para',
    text: 'The same closed form prices the worst-case scan of n items. An insertion key may have to compare its way down the entire sorted run before it, and the run grows by one on every pass — so a worst-case insertion walk climbs exactly this staircase, one rung per key. Chapter 2 grows such counted steps into full asymptotic pricing, chapter 3 meets the counting pattern again from the halving side of divide-and-conquer, and chapter 4 audits the complete sorting census with the walk of this lesson as its warm-up. Keep the staircase in mind as a reflex: whenever a cost grows by 1, then 2, then 3, the closed form $n(n+1)/2$ is the receipt to reach for.',
  },
  {
    kind: 'para',
    text: 'Recursion is induction turned inward — the same skeleton with the direction reversed. A recursive algorithm solves a large instance by calling itself on smaller instances of the same problem, and it needs exactly two ingredients: decomposition rules that break a big case into strictly smaller cases, and basis cases that are answered outright because they are too small to decompose. The general condition shrinks the problem; the boundary condition stops the world from spinning for ever. An induction proof climbs up from the small to the large; a recursive program climbs down from the large to the small — but both stand on the same two legs, which is why understanding either one unlocks the other.',
  },
  {
    kind: 'para',
    text: 'Every recursive description you will meet in this book — and in the Data Structures book that rides alongside it — carries its own smallest cases, and the census is worth memorizing once:',
  },
  {
    kind: 'list',
    items: [
      'permutations and subsets of zero things: the empty set — there is exactly one way to arrange nothing, and one way to choose nothing;',
      'the smallest interesting tree or graph: a single vertex;',
      'the smallest genuine simple polygon: a triangle;',
      'the empty string: zero characters.',
    ],
  },
  {
    kind: 'para',
    text: 'Miss a basis case and the decomposition rules chase their own tail for ever, which violates the finiteness property of 1.1’s five-property census — a procedure that never halts is not an algorithm at all, only an ambition. This is why experienced designers write the basis cases first, before the elegant recursion that consumes them: the stopping conditions are the load-bearing walls of the whole structure.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two ways inductive proofs go wrong',
    text: 'Boundary errors: an insertion-sort argument that boldly says ‘the key has a unique spot between two neighbours’ has quietly forgotten the single-element basis, where inserting a new minimum or maximum has no left or right neighbour at all — the edges need their own care. Cavalier extension claims: adding one more item to an instance can change the entire optimal solution, not merely extend it, so ‘the optimum for k items easily becomes the optimum for k + 1 items’ is a claim that must be proved, never assumed. Chapter 8 lives on exactly this cliff.',
  },
  {
    kind: 'heading',
    text: 'Contradiction — Euclid’s Engine and the 30,031 Honesty',
  },
  {
    kind: 'para',
    text: 'Induction proves that something is true everywhere. Contradiction proves that something is false somewhere, by assuming the opposite and wrecking it. The scheme has three moves: assume the hypothesis — the statement you actually want — is false; derive consequences of that assumption; exhibit one consequence that is demonstrably false. The assumption cannot stand, so the hypothesis holds. Two conditions make a contradiction argument convincing: the final consequence must be clearly, ridiculously false — muddy outcomes persuade nobody — and it must genuinely follow from the assumption, not from some side remark smuggled in along the way.',
  },
  {
    kind: 'para',
    text: 'The classic engine is Euclid’s proof that the primes are unbounded. A prime is an integer greater than 1 whose only factors are 1 and itself — 2, 3, 5, 7, 11, 13, and so on. Suppose, for contradiction, that the primes are bounded: there are exactly $m$ of them, completely listed as $p_1, p_2, \\ldots, p_m$. Build the integer N as the product of the entire list. N is divisible by every listed prime — that is how it was built. Now consider $N + 1$: dividing $N + 1$ by any listed prime leaves remainder 1, because its predecessor N already took that prime out exactly. So no prime on the list divides $N + 1$.',
  },
  {
    kind: 'para',
    text: 'Here is where generations of students overreach. The careless sentence says: ‘so $N + 1$ is itself prime’ — nothing on the list divides it, so it must have no factors at all. The engine was built to audit exactly that sentence, and the audit says: false in general. The integer $N + 1$ certainly has some prime factor — every integer greater than 1 does — and that factor cannot be on the list. Whether $N + 1$ itself is prime or composite depends on the example, and the honest conclusion promises only a prime factor outside the list. Our own six-prime list makes the lesson concrete enough to check by hand.',
  },
  {
    kind: 'table',
    caption: 'The engine’s audit of N + 1 = 30,031 against the six listed primes',
    head: ['Listed prime', 'Division identity', 'Remainder'],
    rows: [
      ['2', '30,031 = 2 × 15,015 + 1', '1'],
      ['3', '30,031 = 3 × 10,010 + 1', '1'],
      ['5', '30,031 = 5 × 6,006 + 1', '1'],
      ['7', '30,031 = 7 × 4,290 + 1', '1'],
      ['11', '30,031 = 11 × 2,730 + 1', '1'],
      ['13', '30,031 = 13 × 2,310 + 1', '1'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The 30,031 audit, run by hand',
    steps: [
      'Take the six primes 2, 3, 5, 7, 11 and 13 as the assumed-complete list.',
      'So, build N as their product: 2 × 3 = 6, then × 5 = 30, then × 7 = 210, then × 11 = 2,310, then × 13 = 30,030.',
      'Now, $N + 1 = 30{,}031$; subtracting 1 gives N again — divisible by every prime on the list — so dividing 30,031 by any of the six leaves remainder 1, exactly as the table and the panel record.',
      'Check the careless sentence directly: 30,031 = 59 × 509, a composite — so $N + 1$ is not prime here, and both 59 and 509 sit well outside the list.',
      'Hence the honest conclusion: $N + 1$ has a prime factor outside the list — 59 and 509 both qualify — so the assumed-complete list was never complete, and the primes are unbounded.',
    ],
    answer: 'N = 30,030 and N + 1 = 30,031 = 59 × 509; every remainder is 1; the honest wording is a prime factor outside the list.',
    figures: [
      {
        caption: 'The 30,031 panel — the six listed primes, the remainder-1 audit against each, the 59 × 509 factorisation, and the honest wording the engine demands.',
        svg: alg12EuclidPanelSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Both branches of the fork break the assumption. If $N + 1$ were prime, it would itself be a prime missing from the supposedly complete list. As things actually stand here, 30,031 = 59 × 509, and both factors are primes missing from the list. Either way the list was incomplete, the assumption that produced it is demolished, and the negation — the primes are unbounded — follows: contradiction, QED. Notice what the proof never needed: no bound on where the next prime hides, no search for it, no factorization of a general $N + 1$ — only the one-step observation that a remainder of 1 forbids division.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'Two repeat marks, each with a direct answer. The three properties of a loop invariant: initialization — the invariant holds before the first iteration, the one-element subarray being trivially sorted; maintenance — if it holds before an iteration, it holds before the next, each key being sorted into the run; termination — the loop ends with j = n + 1, so the sorted subarray is the entire array. Euclid’s argument: assume a finite complete list, form the product N, observe that N + 1 leaves remainder 1 against every listed prime, and conclude that a prime factor lies outside the list — stated carefully, because N + 1 need not itself be prime. UGC NET and the Cambridge 9618 line ask the same census in prose.',
  },
]
