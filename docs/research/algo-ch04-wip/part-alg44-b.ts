import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.4 'Selection: the Median in    */
/*  Linear Time' — part B: randomized select as quicksort's partition   */
/*  run selfishly, the (pivot rank r, target t) dynamic program with    */
/*  t = r allowed, the E(3) = 22/9 enumeration, and the pinned ladder   */
/*  of expected bills. Body figure: alg44SelectDPPanelSvg.              */
/* ------------------------------------------------------------------ */

/* Body figure — the select DP panel: the pivot-rank strip for n = 3
   with side-containment arrows, the three pivot cases beside it, and
   the boxed E(3) = 22/9 enumeration. */
function alg44SelectDPPanelSvg(): string {
  let art = ''
  const cx = [130, 220, 310]
  const labels = ['rank 1', 'rank 2', 'rank 3']
  for (let i = 0; i < 3; i++) {
    const sw = i === 1 ? 2.5 : 1.4
    const stroke = i === 1 ? '#7c3aed' : '#334155'
    art += `<rect x="${cx[i] - 40}" y="64" width="80" height="46" rx="6" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}"/>`
    art += `<text x="${cx[i]}" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${labels[i]}</text>`
  }
  art += `<text x="220" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">the target t = 2 lives at rank 2</text>`
  art += `<line x1="130" y1="110" x2="126" y2="150" stroke="#2563eb" stroke-width="1.4"/>`
  art += `<line x1="220" y1="110" x2="276" y2="150" stroke="#059669" stroke-width="1.4"/>`
  art += `<line x1="310" y1="110" x2="426" y2="150" stroke="#2563eb" stroke-width="1.4"/>`
  art += `<rect x="56" y="150" width="140" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="126" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">r above t → keep LEFT</text>`
  art += `<rect x="210" y="150" width="132" height="38" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="276" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">r = t: STOP</text>`
  art += `<text x="276" y="182" text-anchor="middle" font-size="10.5" fill="#334155">0 further comparisons</text>`
  art += `<rect x="356" y="150" width="140" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="426" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">r below t → keep RIGHT</text>`
  art += `<text x="240" y="132" text-anchor="middle" font-size="10.5" fill="#64748b">the pivot lands at rank r: one side dies, one side recurses, and equality stops the hunt</text>`
  const rows = [
    { y: 64, t1: 'CASE r = 1 · probability 1/3 · the pivot is the smallest', t2: 'the target hides right: recurse on 2 keys, E(2, 1) = 1' },
    { y: 126, t1: 'CASE r = 2 · probability 1/3 · here r = t', t2: 'the model stops, honestly named — 0 further comparisons' },
    { y: 188, t1: 'CASE r = 3 · probability 1/3 · the pivot is the largest', t2: 'the target hides left: recurse on 2 keys, E(2, 2) = 1' },
  ]
  for (const row of rows) {
    art += `<rect x="500" y="${row.y}" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`
    art += `<text x="514" y="${row.y + 20}" font-size="11.5" font-weight="700" fill="#1e293b">${row.t1}</text>`
    art += `<text x="514" y="${row.y + 38}" font-size="11.5" fill="#2563eb">${row.t2}</text>`
  }
  art += `<line x1="352" y1="86" x2="498" y2="86" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="352" y1="92" x2="498" y2="148" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="352" y1="98" x2="498" y2="210" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<rect x="500" y="250" width="440" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  art += `<text x="720" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">E(3, 2) = 2 + (1/3)(1 + 0 + 1) = 8/3 ≈ 2.6667</text>`
  art += `<text x="720" y="296" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">average over t: (7/3 + 8/3 + 7/3)/3 = 22/9 ≈ 2.4444</text>`
  art += `<text x="70" y="224" font-size="11.5" fill="#334155">every partition of 3 keys costs 2 comparisons — the (n − 1) term</text>`
  art += `<text x="70" y="244" font-size="11.5" fill="#334155">then ONE side recurses — never both, the both-sides sum deleted</text>`
  art += `<text x="70" y="264" font-size="11.5" fill="#334155">E(2, 1) = E(2, 2) = 1 — the base census at n = 2</text>`
  art += `<text x="70" y="284" font-size="11.5" fill="#334155">the model allows t = r: the target may equal the pivot rank</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The select dynamic program panel for n equals 3 with target t equals 2: the pivot-rank strip shows ranks 1, 2 and 3 with containment arrows to keep left when r is greater than t, stop when r equals t, and keep right when r is less than t. Beside it the three pivot cases each carry probability one third, recursing on two keys with cost 1 or stopping at zero, and the boxed enumeration computes E of 3 comma 2 as 8 thirds, then averages over the three targets to 22 ninths, about 2.4444 comparisons." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SELECT DP PANEL — PIVOT RANK r MEETS TARGET t</text>
  <text x="240" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 3, a median hunt</text>
  ${art}
  <text x="480" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">E(2) = 1 · E(3) = 22/9 ≈ 2.4444 · E(5) = 6.0800 · E(8) = 12.5393</text>
  <text x="480" y="374" text-anchor="middle" font-size="11.5" fill="#334155">E(100) = 271.086, under 4n = 400 · E(200) = 565.741, inside (2n, 4n) = (400, 800)</text>
  <text x="480" y="398" text-anchor="middle" font-size="11" fill="#64748b">the expected bill crosses n early, then flattens under the 4n ceiling — selection is linear in expectation</text>
</svg>`
}

export const blocks44b: Block[] = [
  {
    kind: 'heading',
    text: 'Randomized select: quicksort, run selfishly',
  },
  {
    kind: 'para',
    text: 'Part A priced the extremes exactly; now the median, where no bracket helps. The chapter\'s most successful engine is the right starting point: partition, the machine seat 4.2 already priced inside quicksort. Choose a pivot, sweep the register once — $n - 1$ comparisons — and the sweep leaves the smaller keys on the left, the larger on the right, and the pivot at its FINAL rank r, the rank it would hold in the sorted order. Quicksort then recurses on both sides, and that both-sides sum is precisely what compounds into its $n \\lg n$-shaped expected bill. Selection notices something greedy and true: to find the k-th smallest, exactly one side contains the answer. If the pivot lands at $r > k$, the target hides among the $r - 1$ keys to the left; if $r < k$, among the $n - r$ keys to the right; if $r = k$, the pivot itself is the answer and the hunt is over.',
  },
  {
    kind: 'para',
    text: 'So randomized select is quicksort with the both-sides sum deleted. Run partition, look at the pivot\'s rank r against the target k, and recurse into ONE side — the other side is certified dead and never touched again. The expected cost needs a model, and the model deserves to be named honestly before it is priced. The pivot\'s rank r is uniform over $\\{1, \\dots, n\\}$ — that is what randomizing the pivot choice buys. The target t is one fixed rank of the hunt, and when the DP is averaged into a single number E(n), the target is taken uniform over the same range. Crucially, the model ALLOWS $t = r$: the case where the pivot lands exactly on the target is a legitimate, terminating case of the recurrence, not a glitch to be excluded — and this seat says so out loud, because a DP that quietly forbids the stopping case would flatter the bill.',
  },
  {
    kind: 'equation',
    latex: 'E(n, t) = (n - 1) + \\frac{1}{n} \\left( \\sum_{r < t} E(n - r,\\; t - r) + \\sum_{r > t} E(r - 1,\\; t) \\right), \\quad E(1, t) = 0',
    note: 'The (pivot rank r, target t) dynamic program: the partition tax n − 1 up front, then exactly one side recursed. The case r = t contributes the zero that stops the hunt, and the model allows it.',
  },
  {
    kind: 'para',
    text: 'Read the recurrence slowly, because its shape IS the argument. Every call pays $n - 1$ for the partition — that term is unavoidable, the sweep must classify every key against the pivot. Then the pivot\'s rank r splits three ways. When $r = t$ the recursion contributes zero: the pivot is the answer. When $r < t$ the answer is to the right, in a subproblem of size $n - r$ whose target shifts down to $t - r$ (the left side, including the pivot, is gone). When $r > t$ the answer is to the left, in a subproblem of size $r - 1$ with the target unchanged. Each branch is taken with probability $1/n$, and — this is the deletion that separates select from quicksort — no branch ever contains a sum over BOTH sides. The expected bill of a one-sided quicksort is the object this recurrence prices.',
  },
  {
    kind: 'figure',
    caption: 'The select DP panel at n = 3, target t = 2: the pivot-rank strip with the side-containment arrows, the three pivot cases each at probability 1/3, and the boxed enumeration E(3, 2) = 8/3 averaging to E(3) = 22/9 ≈ 2.4444.',
    svg: alg44SelectDPPanelSvg(),
  },
  {
    kind: 'derivation',
    title: 'The E(3) enumeration: three pivot cases, three targets',
    statement: 'Compute E(3) directly from the (r, t) dynamic program, walking every pivot case at every target, with t = r allowed as a stopping case.',
    steps: [
      { label: 'the model, named honestly', formula: '$E(n, t) = (n - 1) + \\frac{1}{n} \\big( \\sum_{r < t} E(n - r,\\, t - r) + \\sum_{r > t} E(r - 1,\\, t) \\big)$', explanation: 'Each call pays n − 1 for the partition, then recurses on exactly one side; the sum r = t term is absent because it contributes zero, the case the model explicitly allows.' },
      { label: 'the base', formula: '$E(1, t) = 0, \\;\\; E(2, 1) = E(2, 2) = 1$', explanation: 'A one-key hunt is free; a two-key hunt pays one partition comparison and then either stops or recurses on a single key — so E(2) = 1, the first pinned value.' },
      { label: 'target t = 1', formula: '$E(3, 1) = 2 + \\frac{1}{3}(0 + E(1, 1) + E(2, 1)) = 2 + \\frac{1}{3} = \\frac{7}{3}$', explanation: 'At r = 1 the pivot IS the minimum and the hunt stops; at r = 2 and r = 3 the target hides left, in subproblems of size 1 and 2 respectively.' },
      { label: 'target t = 2', formula: '$E(3, 2) = 2 + \\frac{1}{3}(E(2, 1) + 0 + E(2, 2)) = 2 + \\frac{2}{3} = \\frac{8}{3}$', explanation: 'The median hunt: r = 1 keeps the right side, r = 2 stops with t = r, r = 3 keeps the left side — the three cases the figure boxes beside the strip.' },
      { label: 'target t = 3', formula: '$E(3, 3) = \\frac{7}{3}$', explanation: 'The mirror of t = 1: stopping early at r = 3, otherwise recursing right into sizes 2 and 1. Symmetry makes the two extreme targets identical, as they must be.' },
      { label: 'the average over t', formula: '$E(3) = \\frac{1}{3} \\left( \\frac{7}{3} + \\frac{8}{3} + \\frac{7}{3} \\right) = \\frac{22}{9} \\approx 2.4444$', explanation: 'With the target uniform, the three rows average into the pinned E(3): the middle target is the dearest because no pivot rank stops it for free except exactly r = 2.' },
    ],
    result: 'E(3) = 22/9 ≈ 2.4444 comparisons — the full three-case walk, boxed beside the pivot-rank strip in the figure, with E(2) = 1 confirmed on the way.',
  },
  {
    kind: 'table',
    head: ['n', 'pinned E(n)', 'how to read it'],
    rows: [
      ['2', '1', 'the base census: one comparison settles any two-key hunt'],
      ['3', '22/9 ≈ 2.4444', 'the three-case enumeration walked above and boxed in the figure'],
      ['5', '6.0800', 'already above n — the partition tax compounds faster than the shrink'],
      ['8', '12.5393', 'well past n but nowhere near any sort\'s bill for one statistic'],
      ['100', '271.086', 'under 4n = 400 — the linear rate asserted for the engine'],
      ['200', '565.741', 'inside (2n, 4n) = (400, 800), the ceiling holding as n doubles'],
    ],
  },
  {
    kind: 'para',
    text: 'The ladder earns its slope honestly. At the small sizes the expected bill sits above n — $E(5) = 6.0800$ and $E(8) = 12.5393$ — because every level pays the full partition tax before it shrinks, and unlucky pivots shave only a key or two off the subproblem. But the shrink is multiplicative in expectation, not additive: a random pivot removes a random FRACTION of the remaining keys, so the expected sizes decay geometrically, and the pinned big values show it — $E(100) = 271.086$, under the $4n$ ceiling of 400, and $E(200) = 565.741$, comfortably inside $(2n, 4n) = (400, 800)$ as n doubles. Both big readings hold their ceilings at once; that is the linear rate, priced in exact decimals rather than asserted in asymptotic notation.',
  },
  {
    kind: 'para',
    text: 'Where does the fraction come from? A cleaner way to see the $4n$ ceiling: at each level of the one-sided recursion, the expected fraction of keys surviving is strictly below 1 — averaging the two worst cases (pivot smallest, pivot largest) against the favorable middle ranks gives a survival factor near $3/4$ per round, so the expected subproblem sizes form a decaying geometric series and the expected total work is a constant multiple of n. The DP computes that constant to four decimals; the median-of-medians engine in part C will prove a similar bound DETERMINISTICALLY by forcing the pivot to be good. The two parts are the same decay argument twice — once entrusted to luck, once to a guarantee.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Expected is not guaranteed',
    text: 'Keep the books honest: randomized select\'s WORST case is quadratic, and no shuffle changes that. If the pivot lands at an extreme rank over and over — adversary-chosen, not random — each partition peels off one key, the subproblem shrinks from n to n − 1 to n − 2, and the bill sums to Θ(n²). The pinned E(n) values are expectations over the pivot randomness, not promises to a worst-case client. This is exactly the gap part C closes: the median-of-medians pivot is not random at all, it is CERTIFIED to be good enough, and the guarantee that emerges — T(n) = T(n/5) + T(7n/10) + Θ(n) — holds for every input, adversarial or friendly. Expected linear first, guaranteed linear second: that ordering is the history of the problem, and this seat keeps it.',
  },
  {
    kind: 'example',
    title: 'One-sided partition, walked on our register for the 3rd order statistic',
    steps: [
      'Take the register [12, 28, 33, 47, 55, 91, 7, 3] and hunt the 3rd order statistic, t = 3. Choose pivot 47 and sweep: the keys smaller than 47 are {12, 33, 7, 3}, and 47 lands at rank r = 5. Since r = 5 exceeds t = 3, the answer hides among the r − 1 = 4 keys to the left — the entire right side, 55 and 91 included, is certified dead and never touched again.',
      'Recurse left on [12, 33, 7, 3] with target t = 3 unchanged. Choose pivot 33 and sweep its 3 keys: 33 is the largest, landing at rank r = 4 of 4. Again r exceeds t, so recurse into its left side {12, 7, 3} and abandon 33 itself.',
      'Recurse on [12, 7, 3], target t = 3. Choose pivot 12 and sweep its 2 keys: 12 is the largest of the three, at rank r = 3 — and here r = t, the case the model allows and names: the pivot is the answer, the hunt stops with zero further work.',
      'Check the answer against the sorted census of the register, [3, 7, 12, 28, 33, 47, 55, 91]: position 3 holds 12, exactly what the walk returned. The bill on this particular pivot run was 7 + 3 + 2 = 12 comparisons — three partitions, each charged n − 1 on its own subproblem, and never once a both-sides sum.',
    ],
    answer: 'The 3rd order statistic is 12, returned by three one-sided partitions; the sorted register [3, 7, 12, 28, 33, 47, 55, 91] confirms rank 3 holds 12.',
  },
  {
    kind: 'para',
    text: 'One habit of mind before the deterministic turn. Notice that the walk above never SORTED anything: after each partition, most of the register was written off without a single comparison inside it. That is the economic core of selection — partitioning certifies ranks in bulk, and certification is what the client is buying. Randomized select buys it at an expected price under $4n$, and the price is honest because the model behind E(n) was stated with its stopping case included. What remains is to remove the word expected. The next part builds a pivot good enough to guarantee the shrink, using — of all things — the very census seat 4.1 built for sorting small groups.',
  },
]
