import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.4 'Selection: the Median in    */
/*  Linear Time' — part C: the median-of-medians guarantee (groups of   */
/*  five, the 7-comparison group sort, the 3n/10 discard census, the    */
/*  0.9 decay and the 10-level cap), the chapter-3 witness statistics   */
/*  walk, the quiz, twelve exercises with two solution figures, and     */
/*  the chapter close. Body figure: alg44MoMDecaySvg.                   */
/* ------------------------------------------------------------------ */

/* Body figure — the median-of-medians decay: n split into the medians
   (n/5), the guaranteed discard (3n/10), and the recursion (7n/10);
   below, the level mass shrinking by 0.9 with the 10-level cap boxed. */
function alg44MoMDecaySvg(): string {
  let art = ''
  const seg = [
    { x: 80, w: 160, stroke: '#2563eb', label: 'the medians: n/5 = 20' },
    { x: 240, w: 240, stroke: '#dc2626', label: 'the discard: ≥ 3·⌊g/2⌋ = 30' },
    { x: 480, w: 400, stroke: '#059669', label: 'the recurse: ≤ 7n/10 = 50' },
  ]
  for (const s of seg) {
    art += `<rect x="${s.x}" y="56" width="${s.w}" height="34" fill="${s.stroke}" fill-opacity="0.15" stroke="${s.stroke}" stroke-width="1.6"/>`
    art += `<text x="${s.x + s.w / 2}" y="77" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${s.label}</text>`
  }
  art += `<rect x="80" y="56" width="800" height="34" fill="none" stroke="#334155" stroke-width="1.4"/>`
  const ticks: Array<[number, string]> = [[80, '0'], [240, '0.2n'], [480, '0.5n'], [880, 'n']]
  for (const t of ticks) {
    art += `<text x="${t[0]}" y="106" text-anchor="middle" font-size="10.5" fill="#64748b">${t[1]}</text>`
  }
  const widths = [800, 720, 648, 583, 525, 472]
  const names = ['level 0: n = 100', 'level 1: 0.9n = 90', 'level 2: 0.81n = 81', 'level 3: 0.729n = 72.9', 'level 4: 0.6561n ≈ 65.6', 'level 5: 0.59n ≈ 59']
  for (let k = 0; k < 6; k++) {
    const y = 150 + k * 24
    art += `<rect x="90" y="${y}" width="${widths[k]}" height="16" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.2"/>`
    art += `<text x="${92 + widths[k]}" y="${y + 12.5}" font-size="10.5" fill="#334155">${names[k]}</text>`
  }
  art += `<rect x="700" y="300" width="240" height="78" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`
  art += `<text x="820" y="322" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">THE GEOMETRIC CAP</text>`
  art += `<text x="820" y="344" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1/5 + 7/10 = 0.9, short of 1</text>`
  art += `<text x="820" y="366" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">1/(1 − 0.9) = 10 levels</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The median-of-medians decay at n equals 100: the top bar splits the register into the medians segment n over 5 equaling 20 keys, the shaded discard segment of at least 3 floor g over 2 equaling 30 keys, and the recursion segment of at most 7n over 10 equaling 50 keys. Below, the level mass shrinks from 100 to 90, 81, 72.9, about 65.6 and about 59 — a factor of 0.9 per level — and the geometric cap box reads 1/5 plus 7/10 equals 0.9, short of 1, so the sum 1 over 1 minus 0.9 caps the recursion at ten levels, which is the linear-time engine." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MEDIAN-OF-MEDIANS DECAY — n SPLITS AS 1/5, 3/10, 7/10</text>
  ${art}
  <text x="480" y="400" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">T(n) = T(n/5) + T(7n/10) + Θ(n) — the work shrinks geometrically, so the levels sum to a constant</text>
</svg>`
}

/* Solution figure — the winner's-path strip: champion 91, its three
   victims, the two-comparison runoff, and the census 7 + 2 = 9. */
function alg44WinnerPathSvg(): string {
  const vict = [
    { y: 80, v: '55', lab: 'round 1: 55 fell' },
    { y: 140, v: '7', lab: 'round 2: 7 fell' },
    { y: 200, v: '47', lab: 'the final: 47 fell' },
  ]
  let art = ''
  art += `<circle cx="150" cy="110" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/>`
  art += `<text x="150" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">91</text>`
  for (const w of vict) {
    art += `<line x1="176" y1="102" x2="359" y2="${w.y - 4}" stroke="#d97706" stroke-width="1.4"/>`
    art += `<line x1="176" y1="118" x2="359" y2="${w.y + 4}" stroke="#d97706" stroke-width="1.4"/>`
    art += `<circle cx="380" cy="${w.y}" r="19" fill="#ffffff" stroke="#d97706" stroke-width="2"/>`
    art += `<text x="380" y="${w.y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${w.v}</text>`
    art += `<text x="410" y="${w.y + 4}" font-size="10.5" fill="#64748b">${w.lab}</text>`
  }
  art += `<text x="150" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the champion played ⌈lg 8⌉ = 3 matches</text>`
  art += `<rect x="560" y="56" width="380" height="118" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>`
  art += `<text x="750" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE BEATEN LIST: 55, 7, 47</text>`
  art += `<text x="750" y="106" text-anchor="middle" font-size="11" fill="#334155">the second smallest lost to nobody but 91</text>`
  art += `<text x="750" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">runoff: 55 vs 7 → 7, then 7 vs 47 → 7</text>`
  art += `<text x="750" y="150" text-anchor="middle" font-size="10.5" fill="#64748b">⌈lg n⌉ − 1 = 2 comparisons settle a three-key minimum</text>`
  art += `<rect x="560" y="192" width="380" height="92" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="750" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE CENSUS: 7 + 2 = 9</text>`
  art += `<text x="750" y="240" text-anchor="middle" font-size="11.5" fill="#1e293b">n − 1 + ⌈lg n⌉ − 1 = 7 + 2 = 9 = n + ⌈lg n⌉ − 2</text>`
  art += `<text x="750" y="262" text-anchor="middle" font-size="11" fill="#334155">pinned family: n = 4 → 4 · n = 6 → 7 · n = 8 → 9</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The winner's path strip for the register 12, 28, 33, 47, 55, 91, 7, 3: the champion 91 sits at the left with three amber lines to its victims, 55 from round one, 7 from round two and 47 from the final; the beaten list box runs the runoff 55 versus 7 giving 7, then 7 versus 47 giving 7, and the census box totals 7 plus 2 equals 9 comparisons, matching n plus ceiling lg n minus 2 at n equals 8." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WINNER\'S PATH — the champion\'s victims hold the second smallest</text>
  ${art}
  <text x="480" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">any key that never met the champion already lost to someone smaller — the path is the only certificate</text>
  <text x="480" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">second smallest of the register = 7 — the sorted census [3, 7, 12, 28, 33, 47, 55, 91] agrees</text>
  <text x="480" y="368" text-anchor="middle" font-size="11" fill="#64748b">the tournament paid 7, the runoff paid 2, and every one of the nine comparisons certified a rank</text>
</svg>`
}

/* Solution figure — the discard census strip for n = 25: five groups
   of five, medians row, pivot 30, and the census ≥ 6 discarded. */
function alg44DiscardCensusSvg(): string {
  const groups = [
    [4, 8, 17, 26, 91],
    [2, 11, 40, 55, 63],
    [6, 21, 30, 47, 78],
    [9, 15, 36, 70, 84],
    [3, 12, 27, 44, 58],
  ]
  let art = ''
  for (let i = 0; i < 5; i++) {
    const gx = 70 + i * 170
    art += `<text x="${gx + 80}" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">G${i + 1}</text>`
    art += `<rect x="${gx}" y="54" width="160" height="136" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>`
    for (let j = 0; j < 5; j++) {
      const cy = 62 + j * 26
      const med = j === 2
      art += `<rect x="${gx + 12}" y="${cy}" width="136" height="22" rx="4" fill="${med ? '#ffffff' : '#e2e8f0'}" stroke="${med ? '#7c3aed' : '#64748b'}" stroke-width="${med ? 2.2 : 1}"/>`
      art += `<text x="${gx + 80}" y="${cy + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${groups[i][j]}</text>`
    }
    art += `<circle cx="${gx + 80}" cy="216" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`
    art += `<text x="${gx + 80}" y="220.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${groups[i][2]}</text>`
  }
  art += `<text x="480" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">the medians row: g = ⌊25/5⌋ = 5 groups, each sorted at ⌈lg 5!⌉ = 7 comparisons</text>`
  art += `<rect x="330" y="274" width="300" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  art += `<text x="480" y="300" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the pivot: the median of the medians = 30</text>`
  art += `<rect x="120" y="330" width="720" height="58" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`
  art += `<text x="480" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">eliminated ≥ 3·⌊g/2⌋ = 3·⌊5/2⌋ = 6 keys of 25 — guaranteed, not lucky</text>`
  art += `<text x="480" y="374" text-anchor="middle" font-size="11" fill="#334155">recurse ≤ 25 − 6 = 19 keys; the 7n/10 rate is this census as a fraction of n</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The discard census strip for twenty-five keys: five boxes G1 through G5 hold sorted groups of five with the middle cell of each boxed purple as the median, giving the medians row 17, 40, 30, 36, 27; the pivot box names 30 as the median of the medians, and the census box guarantees at least 3 floor g over 2 equals 6 keys eliminated of 25, leaving at most 19 for the recursion." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DISCARD CENSUS — FIVE GROUPS OF FIVE, SIX KEYS GUARANTEED GONE</text>
  ${art}
  <text x="480" y="408" text-anchor="middle" font-size="10.5" fill="#64748b">groups whose median sits above the pivot donate the median and its upper two — half the groups already suffice for the bound</text>
</svg>`
}

export const blocks44c: Block[] = [
  {
    kind: 'heading',
    text: 'Median-of-medians: a pivot with references',
  },
  {
    kind: 'para',
    text: 'Part B ended with the fine print: randomized select is linear in EXPECTATION, and its worst case is quadratic because a pivot can be catastrophically bad. The deterministic fix is not a better random seed — it is refusing to trust any pivot without references. The median-of-medians engine spends linear time CHECKING its pivot before using it: it inspects the whole register in batches of five, orders each batch, lifts out each batch\'s median, and then finds the median OF those medians by recursion. That pivot is not the true median, but it comes with a certified crowd around it — and the certified crowd is exactly what the recurrence needs. The beautiful part is the price of the certification: batching, ordering the batches, and partitioning all cost a constant number of passes over the data, so the check itself is Θ(n). Selection buys its guarantee with linear money, which is the only currency it can afford.',
  },
  {
    kind: 'para',
    text: 'The mechanics, beat by beat. Split the n keys into $g = \\lfloor n/5 \\rfloor$ groups of five — the leftover fewer-than-five keys are held aside and never enlarge the recursion. Sort each group and lift its median: a group of five needs $\\lceil \\lg 5! \\rceil$ comparisons, and here seat 4.1\'s decision-tree bound returns in the most satisfying way possible, because $\\lceil \\lg 120 \\rceil = 7$ and a bound-tight small sort spends exactly that. Recurse on the $\\lfloor n/5 \\rfloor$ medians to find their median — call it the pivot. Partition the register around the pivot, exactly as select did, and recurse into the ONE side containing the target. Every beat is linear except the recursions, and the recursions are the next two derivations\' business.',
  },
  {
    kind: 'list',
    items: [
      'Split the n keys into ⌊n/5⌋ groups of five; the leftover remainder keys are set aside and never enlarge a recursion.',
      'Sort each group at ⌈lg 5!⌉ = 7 comparisons and lift out its median — a bill of 7⌊n/5⌋, plainly linear, paid once.',
      'Recurse on the ⌊n/5⌋ medians to find their median: that element is the pivot, certified respectable rather than hoped respectable.',
      'Partition around the pivot: a guaranteed 3·⌊g/2⌋ keys sit certifiably on the pivot\'s far side and are eliminated without a single further comparison.',
      'Recurse into the one side containing the target — at most 7n/10 keys plus rounding, the same one-sided discipline as randomized select, now with references.',
    ],
  },
  {
    kind: 'derivation',
    title: 'The group census: ⌈lg 5!⌉ = 7, seat 4.1 returning',
    statement: 'Price sorting one group of five, and watch the chapter\'s opening bound reappear as selection\'s price list.',
    steps: [
      { label: 'the lower bound', formula: '\\lceil \\lg 5! \\rceil = \\lceil \\lg 120 \\rceil = 7', explanation: 'Five keys admit 5! = 120 orderings, lg 120 lies strictly between 6 and 7, so any comparison tree ordering five keys needs a leaf at depth at least 7 — seat 4.1\'s bound, evaluated at n = 5.' },
      { label: 'the match', formula: '7 comparisons suffice', explanation: 'A bound-tight five-key sort meets the floor exactly, so the census per group is 7, neither optimistic nor wasteful.' },
      { label: 'the aggregate', formula: '7 \\lfloor n/5 \\rfloor = \\Theta(n)', explanation: 'Linear in n at a constant of 7/5 comparisons per key, paid once before any recursion — the cheapest possible receipt for the information the medians row carries.' },
    ],
    result: 'Each group of five sorts at exactly ⌈lg 5!⌉ = 7 comparisons — the bound that opened the chapter closing the loop as selection\'s own price list.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why groups of FIVE — the arithmetic of the trick',
    text: 'The group size is not folklore; it is the smallest whole number that works. In a group of 5, the median dominates two keys and yields to two, so each median certifies three keys around itself; with half the medians certified on the pivot\'s side, the discard is 3·⌊g/2⌋ ≈ 3n/10 and the recursion keeps ≈ 7n/10. Try groups of 3: the discard is only ≈ n/3 and the recursion keeps ≈ 2n/3, so the level sum is 1/3 + 2/3 = 1 — decay fails, the recurrence stays quadratic. The five is exactly where the fractions first add to LESS than 1, and the seven-comparison group sort is exactly cheap enough to keep the overhead linear. The whole guarantee lives in the gap between 9/10 and 1.',
  },
  {
    kind: 'figure',
    caption: 'The decay picture at n = 100: the register splits into the medians (n/5 = 20), the guaranteed discard (≥ 3·⌊g/2⌋ = 30), and the recursion (≤ 7n/10 = 50); the level mass then shrinks by 0.9 per level, capped by the geometric sum 1/(1 − 0.9) = 10 levels.',
    svg: alg44MoMDecaySvg(),
  },
  {
    kind: 'derivation',
    title: 'The discard census: ≥ 3·⌊g/2⌋ keys eliminated',
    statement: 'Count the keys the pivot certifies off, and pin the census at n = 10, 25, 50, 100.',
    steps: [
      { label: 'the medians row', formula: 'g = \\lfloor n/5 \\rfloor \\text{ medians}', explanation: 'Each group median exceeds two keys of its own group — its lower two — so every median arrives at the pivot election carrying two certified subordinates.' },
      { label: 'the pivot election', formula: '\text{the median of the } g \text{ medians}', explanation: 'At least half the group medians are greater than or equal to the pivot; those ⌊g/2⌋ groups are the discard donors.' },
      { label: 'the donation', formula: '3 keys per donor group', explanation: 'A donor group\'s median is ≥ the pivot, and so are its two upper keys — three certifiably-large keys per donor, none of them the pivot itself.' },
      { label: 'the census', formula: 'eliminated \\geq 3 \\lfloor g/2 \\rfloor', explanation: 'Pinned and engine-verified: n = 10 discards ≥ 3, n = 25 ≥ 6, n = 50 ≥ 15, n = 100 ≥ 30 — exactly 0.30n at the hundred mark.' },
      { label: 'the recursion bound', formula: 'n - 3\\lfloor g/2 \\rfloor \\leq 7n/10 \\text{ (plus rounding)}', explanation: 'At n = 100 the survivor side holds at most 70 keys; the fraction 7n/10 in the recurrence is this census wearing asymptotic clothes.' },
    ],
    result: 'The pivot eliminates ≥ 3·⌊g/2⌋ = 3, 6, 15, 30 keys at n = 10, 25, 50, 100 — 0.30n at the pin — so the survivor recursion holds ≤ 7n/10 of the register.',
  },
  {
    kind: 'equation',
    latex: 'T(n) = T(n/5) + T(7n/10) + \\Theta(n), \\qquad \\frac{1}{5} + \\frac{7}{10} = \\frac{9}{10} < 1',
    note: 'Two recursions, one linear partition-and-census pass; the children hold n/5 + 7n/10 = 0.9n of the keys, so the level mass decays and the total stays linear.',
  },
  {
    kind: 'para',
    text: 'Now the payoff, and it is a one-line argument that took a decade to find. Each level of the recursion tree holds total subproblem mass $1/5 + 7/10 = 0.9$ of the level above: the medians\' recursion carries a fifth, the survivors\' recursion carries seven tenths, and the two together fail to reach the whole. A level mass that decays by $0.9$ per level sums to the geometric series $1 + 0.9 + 0.81 + 0.729 + \\dots$, whose infinite total is $1/(1 - 0.9) = 10$ — so even if the recursion ran forever, the linear per-level work would be multiplied by at most the constant 10. The recursion does not run forever, of course; it bottoms out quickly. The cap is the point: $T(n) = T(n/5) + T(7n/10) + \\Theta(n)$ is $\\Theta(n)$ for every input, adversarial or friendly, and the words expected and worst case finally price the same.',
  },
  {
    kind: 'para',
    text: 'Stand back and watch the two halves of the seat rhyme. Randomized select shrank by a random fraction and needed a probabilistic ceiling; median-of-medians shrank by a CERTIFIED fraction — the 3·⌊g/2⌋ census — and needs only arithmetic. Both are the same shape: partition once, certify ranks in bulk, recurse into one side. The difference is who vouches for the pivot — luck, or the groups of five. That difference is the difference between a quadratic worst case and the decade-closing guarantee, and it was bought with nothing more than seven comparisons per group and the discipline to count the discard honestly.',
  },
  {
    kind: 'example',
    title: 'The chapter-3 witness returns: every statistic named and priced',
    steps: [
      'Take the witness register from chapter 3, [12, 28, 33, 47, 55, 91, 7, 3], and its sorted census [3, 7, 12, 28, 33, 47, 55, 91] — the array this chapter has met at every seat, and the ground truth against which every machine here is checked.',
      'Now, name the statistics in rank order: the minimum is 3 and the maximum is 91, certified together by the pairwise tournament for ⌈3·8/2⌉ − 2 = 10 comparisons; the second smallest is 7, certified along the champion\'s path for n + ⌈lg n⌉ − 2 = 9; and the 3rd order statistic is the element at sorted position 3, which is 12.',
      'Now, the medians, where even n earns its keep: the lower median sits at position 4 and the upper median at position 5, so the register\'s upper median is 33, and the TRUE median is their average (28 + 33)/2 = 30.5 — a number that appears nowhere in the register, exactly as the lower/upper distinction promised in part A.',
      'Hence the witness closes the seat\'s ledger: one array, many statistics, each with its own honest price — and median-of-medians is the machine that certifies any middle rank in guaranteed linear time, without ever paying for the full sorted census.',
    ],
    answer: '3rd order statistic 12; upper median 33; true median 30.5 — all confirmed against the sorted census [3, 7, 12, 28, 33, 47, 55, 91].',
  },
  {
    kind: 'para',
    text: 'The check yourself below probes the seat\'s pinned numbers; the exercises then walk every census on our own registers, from the min/max tournament through the E(3) enumeration to the discard census of the groups of five. Two of the exercises carry solution figures — the winner\'s-path strip and the discard census strip — because these two arguments are the ones the chapter most wants you to be able to draw, not merely quote. Answer from the machines, not from memory: every number here is reachable by a walk you have already done once.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why does sort-then-index overpay when the client wants ONE order statistic?',
        options: [
          'Because sorting is not comparison-optimal in practice',
          'Because the median of an even register is not an element of the register',
          'Because partition costs n − 1 comparisons at every level',
          'Because the client cannot specify the rank k precisely',
          'Because the full sort pays the whole census ⌈lg n!⌉, near n lg n, to obtain every rank at once, while selection certifies one rank for a linear bill',
        ],
        answer: 4,
        explain: 'The sort buys all n statistics together; selection buys the single rank named. That is the seat\'s thesis, and the censuses of this seat price both sides of it exactly.',
      },
      {
        q: 'The pairwise min/max census ⌈3n/2⌉ − 2 at n = 5 equals:',
        options: ['4', '6', '7', '8', 'the naive 2n − 3'],
        answer: 1,
        explain: 'Odd n: (n − 1)/2 = 2 pairings, and the lone survivor enters BOTH races, giving 2 + 2 + 2 = 6 — the census row for n = 5, walked pairing by pairing in part A.',
      },
      {
        q: 'The second smallest costs n + ⌈lg n⌉ − 2; at n = 8 that bill is:',
        options: ['9', '10', '7', '8', '11'],
        answer: 0,
        explain: 'At n = 8 the champion plays ⌈lg 8⌉ = 3 matches, so the runoff among the three victims costs 2 more after the n − 1 = 7 tournament: 7 + 2 = 9, our register\'s pinned bill for rank 2.',
      },
      {
        q: 'In the select DP the model allows t = r. What does that case contribute?',
        options: [
          'A second partition tax of n − 1',
          'A recursion into the left side of size r − 1',
          'A recursion into the right side of size n − r',
          'Nothing — the model excludes it from the average',
          'Zero further comparisons: the pivot lands exactly on the target and the hunt stops',
        ],
        answer: 4,
        explain: 'The stopping case is named honestly in this seat: when r = t the pivot is the answer, contributing 0 — as in the E(3, 2) enumeration where the case r = 2 stops the walk.',
      },
      {
        q: 'The median-of-medians level sum 1/5 + 7/10 = 0.9 caps the recursion at:',
        options: ['$\\lg n$ levels', 'n/5 levels', '5 levels', '$1/(1 - 0.9) = 10$ levels', 'infinitely many levels'],
        answer: 3,
        explain: 'A decay factor of 0.9 per level sums to the geometric series 1/(1 − 0.9) = 10 — the constant cap that multiplies linear per-level work into a still-linear total.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises: walk the censuses, price the statistics',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Compute the min/max census ⌈3n/2⌉ − 2 at n = 6 from the pairing argument, and confirm it against the table in part A.',
            solution: [
              'Take the pairing first: ⌊6/2⌋ = 3 pairings certify three winners and three losers, and because n is even no lone survivor remains alive in both races — every key already carries the record its races allow.',
              'Now, race the winners: a single-elimination race among 3 keys costs 3 − 1 = 2 comparisons to crown the maximum, and the mirror race among the 3 losers costs 2 to crown the minimum, so the bill is 3 + 2 + 2 = 7.',
              'Hence the census row n = 6 → 7 is reproduced exactly — 7 = ⌈3·6/2⌉ − 2 — and the adversary ledger of the L3 set below shows no comparison tree can beat it, since at most n/2 comparisons can ever be double-duty.',
            ],
            answer: '7 comparisons — 3 pairings plus 2 and 2 for the two races.',
          },
          {
            q: 'Verify the odd case at n = 7: where does the lone survivor play, and why does the census land on 9?',
            solution: [
              'Take the odd case seriously: ⌊7/2⌋ = 3 pairings leave one lone survivor that has neither won nor lost, so unlike an even register it must play in BOTH races or one of the two certificates fails.',
              'So, the bill is 3 pairings + (4 − 1) for the winners\' race + (4 − 1) for the losers\' race = 3 + 3 + 3 = 9 — the survivor costing two comparisons where a paired key costs one, which is exactly the odd-row pattern.',
              'Check the whole odd family against the pinned table: n = 3 → 3, n = 5 → 6, n = 7 → 9 — each row is 3(n − 1)/2, each equals ⌈3n/2⌉ − 2, and each was walked in part A\'s derivation.',
            ],
            answer: '9 comparisons — the survivor plays both races, 3 + 3 + 3.',
          },
          {
            q: 'Price the second smallest at n = 6 using the champion\'s-path argument.',
            solution: [
              'Take a balanced bracket over 6 keys: the champion wins n − 1 = 5 comparisons in total and, on a balanced tree, plays ⌈lg 6⌉ = 3 matches — one per round — so its direct victim list holds exactly 3 names.',
              'Now, the second smallest must be the least of those victims: it lost to nobody except the champion, because a loss to anyone else would put a smaller key between it and the top, a contradiction.',
              'Hence the runoff costs ⌈lg 6⌉ − 1 = 2 comparisons and the total is 5 + 2 = 7 = n + ⌈lg n⌉ − 2 at n = 6 — the middle pinned value of the family 4, 7, 9.',
            ],
            answer: '7 comparisons — 5 for the tournament plus 2 for the runoff.',
          },
          {
            q: 'Run the full min/max tournament on the witness register [12, 28, 33, 47, 55, 91, 7, 3] and state both trophies with the comparison bill.',
            solution: [
              'Take the pairing in order: (12, 28), (33, 47), (55, 91), (7, 3) — four comparisons producing winners 28, 47, 91, 7 and losers 12, 33, 55, 3, with no key left unpaired since 8 is even.',
              'Now, race the winners in a bracket: 47 beats 28 and 91 beats 7 in round two, then 91 beats 47 in the final — three more comparisons; race the losers: 12 beats 33 and 3 beats 55 as the smaller, then 3 beats 12 — three more.',
              'So, the maximum is 91 and the minimum is 3 at 4 + 3 + 3 = 10 comparisons — the census ⌈3·8/2⌉ − 2 — and the sorted register [3, 7, 12, 28, 33, 47, 55, 91] confirms both trophies.',
            ],
            answer: 'maximum 91 and minimum 3, in exactly 10 comparisons.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Recompute E(2) and E(3) directly from the (r, t) dynamic program, with t = r allowed, and average over the targets.',
            solution: [
              'Take the DP as stated in part B: E(n, t) = (n − 1) + (1/n)(left recursions + right recursions) with the t = r case contributing zero, and first settle the base: E(2, 1) = 1 + (1/2)(0 + E(1, 1)) = 1, and E(2, 2) = 1 by symmetry, so E(2) = 1.',
              'Now, the three targets at n = 3: E(3, 1) = 2 + (1/3)(0 + 0 + E(2, 1)) = 7/3, since r = 1 stops and r = 2, 3 recurse left; E(3, 2) = 2 + (1/3)(E(2, 1) + 0 + E(2, 2)) = 8/3, the three cases of the figure; and E(3, 3) = 7/3 by the mirror.',
              'Hence the uniform-target average is (7/3 + 8/3 + 7/3)/3 = 22/9 ≈ 2.4444 — the pinned E(3), with the stopping case r = t contributing its honest zero in the middle row of the enumeration.',
            ],
            answer: 'E(2) = 1 and E(3) = 22/9 ≈ 2.4444.',
          },
          {
            q: 'On the witness register, show that the second smallest is found along the champion\'s path, with the bill n + ⌈lg n⌉ − 2. The solution figure is the winner\'s-path strip.',
            solution: [
              'Take part A\'s tournament result on [12, 28, 33, 47, 55, 91, 7, 3]: the champion 91 played ⌈lg 8⌉ = 3 matches and beat exactly 55 in round one, 7 in round two, and 47 in the final — the strip\'s three amber victims.',
              'Now, the second smallest must live on that beaten list, because it lost to nobody except 91; the runoff therefore compares 55 with 7 (7 survives) and then 7 with 47 (7 survives), spending ⌈lg 8⌉ − 1 = 2 comparisons.',
              'So, the second smallest is 7 at a total bill of 7 + 2 = 9 = n + ⌈lg n⌉ − 2 for n = 8, and the sorted census [3, 7, 12, 28, 33, 47, 55, 91] agrees that rank 2 holds 7 — the strip\'s green box, reproduced.',
            ],
            answer: 'second smallest 7, certified in 9 comparisons.',
            figures: [
              {
                caption: 'The winner\'s-path strip: champion 91, victims 55, 7, 47, the two-comparison runoff, and the census 7 + 2 = 9.',
                svg: alg44WinnerPathSvg(),
              },
            ],
          },
          {
            q: 'Read the pinned expectations at n = 100 and n = 200 against their ceilings, and state precisely what is and is not guaranteed.',
            solution: [
              'Take the pinned ladder as the data: E(100) = 271.086, under the 4n ceiling of 400 for that size, and E(200) = 565.741, inside the band (2n, 4n) = (400, 800) for the doubled register.',
              'Now, read the two ceilings honestly: at n = 200 the bill 565.741 sits above the 2n floor of 400 and below the 4n ceiling of 800, so doubling the register kept the expectation inside the certified-linear band, which is exactly what the pinned reading asserts.',
              'Hence the guarantee is expectation-shaped: these numbers average over the pivot randomness and say nothing about the adversarial worst case, which stays quadratic until the certified pivot of the median-of-medians engine above removes the risk entirely.',
            ],
            answer: 'E(100) = 271.086 < 4n = 400; E(200) = 565.741 inside (2n, 4n) = (400, 800).',
          },
          {
            q: 'Show that sorting one group of five needs exactly ⌈lg 5!⌉ = 7 comparisons, and total the group-sorting bill for median-of-medians.',
            solution: [
              'Take seat 4.1\'s decision-tree bound ⌈lg n!⌉ and evaluate it at n = 5: 5! = 120 orderings, lg 120 lies strictly between 6 and 7, so seven comparisons are necessary to fully order five keys — and a bound-tight small sort spends exactly that.',
              'Now, multiply by the group count: median-of-medians forms g = ⌊n/5⌋ groups and sorts each at 7 comparisons, a bill of 7⌊n/5⌋ — plainly Θ(n) at a constant of 7/5 comparisons per key, paid once before any recursion.',
              'So, the certification that powers the deterministic pivot costs linear money, and the same ⌈lg n!⌉ machinery that bounded whole sorts in seat 4.1 now prices the smallest sorting task inside selection — the bound returning.',
            ],
            answer: '7 comparisons per group; 7⌊n/5⌋ = Θ(n) in total.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the lower bound ⌈3n/2⌉ − 2 with the adversary ledger, and conclude that the pairwise tournament is optimal at every n.',
            solution: [
              'Take the adversary\'s ledger: every key except the two trophies must finish with at least one loss (else it might still be the maximum) and at least one win (else it might still be the minimum) — that is 2(n − 2) certified facts, with the eventual max needing no loss and the eventual min needing no win.',
              'Now, count the yield per comparison: a match between two virgin keys certifies two facts at once (one win and one loss), but any comparison involving a key that already has a record certifies at most one NEW fact, and the adversary answers every match to force exactly that.',
              'Hence at most ⌊n/2⌋ comparisons can be double-duty and the remaining bill is single-duty, giving the floor ⌈3n/2⌉ − 2; part A\'s tournament achieves it comparison for comparison, so the census is exact at every n, even and odd.',
            ],
            answer: '⌈3n/2⌉ − 2 is tight — the tournament meets the adversary\'s floor.',
          },
          {
            q: 'For n = 25, walk the discard census of the median-of-medians engine: the groups, the medians row, the pivot, and the guaranteed elimination. The solution figure is the discard census strip.',
            solution: [
              'Take n = 25 and form g = ⌊25/5⌋ = 5 groups of five, each sorted at ⌈lg 5!⌉ = 7 comparisons; the strip lines up the medians as 17, 40, 30, 36, 27, and the pivot is their median, 30.',
              'Now, count the guaranteed discard: the groups whose medians exceed the pivot — the 40-group and the 36-group — each donate their median and its two upper keys, three certifiably-large keys per donor, so at least 3·⌊g/2⌋ = 3·⌊5/2⌋ = 3·2 = 6 keys of 25 are eliminated.',
              'Hence the recursion never sees more than 25 − 6 = 19 keys, the discard census at n = 25 is ≥ 6 exactly as pinned, and the 7n/10 in the recurrence is this same guarantee expressed as a fraction of n as n grows.',
            ],
            answer: 'at least 6 of 25 keys eliminated; at most 19 recurse.',
            figures: [
              {
                caption: 'The discard census strip at n = 25: five sorted groups of five, the medians row 17, 40, 30, 36, 27, pivot 30, and the census ≥ 6 discarded.',
                svg: alg44DiscardCensusSvg(),
              },
            ],
          },
          {
            q: 'From the level-sum decay 1/5 + 7/10 = 0.9, derive the 10-level cap and conclude T(n) = Θ(n) for the median-of-medians recurrence.',
            solution: [
              'Take the recurrence\'s level-sum view: each level\'s total subproblem mass is (1/5 + 7/10) = 0.9 of the level above, because the medians\' recursion and the survivors\' recursion are the only two children and together hold nine tenths of the keys.',
              'Now, sum the geometric series: 1 + 0.9 + 0.81 + 0.729 + … converges to 1/(1 − 0.9) = 10, so even infinitely many levels would multiply the linear per-level work by at most the constant 10 — the cap the decay figure boxes in purple.',
              'So, T(n) = T(n/5) + T(7n/10) + Θ(n) is Θ(n) for every input, with 10 as the visible constant of the cap — the entire proof living in the failure of 9/10 to reach 1, exactly as the callout on the group size promised.',
            ],
            answer: 'the decay 0.9 < 1 caps the levels at 1/(1 − 0.9) = 10, so the total is Θ(n).',
          },
          {
            q: 'On the witness register, name the 3rd order statistic, the upper median, and the true median, and price each against the machines of this chapter.',
            solution: [
              'Take the sorted census of the witness register, [3, 7, 12, 28, 33, 47, 55, 91], the ground truth every seat of this chapter has converged on: rank k of the sorted order IS the k-th order statistic, by definition.',
              'Now, read the ranks: the 3rd order statistic is the element at position 3, which is 12; the upper median at even n = 8 sits at position n/2 + 1 = 5, which is 33; and the true median averages positions 4 and 5, giving (28 + 33)/2 = 30.5 — a number that appears nowhere in the register.',
              'Hence one full sort certifies every statistic at once for the census ⌈lg n!⌉, while this seat\'s machines certify single statistics for linear bills — min and max together for ⌈3n/2⌉ − 2 = 10, rank 2 for 9, and the middle ranks by select in expectation under 4n or by median-of-medians in guaranteed linear time — and the client pays only for the rank named.',
            ],
            answer: '3rd order statistic 12; upper median 33; true median 30.5.',
          },
        ],
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Chapter 4 closes: the bound, the price, the escape, the selection',
    text: 'The four seats told one story, and now it is whole. Seat 4.1 built THE BOUND: ⌈lg n!⌉, the decision-tree floor no comparison sort can duck. Seat 4.2 priced THE SORTS HONESTLY: merge, quick and heap, each with its true worst-case and expected bills, no folklore discounts. Seat 4.3 walked THE ESCAPE: the counting and radix machines that leave the comparison model and pay by digits, dissolving the bound by refusing its currency. And seat 4.4 made THE SELECTION: the order statistics priced on their own — min and max in ⌈3n/2⌉ − 2, the second smallest in n + ⌈lg n⌉ − 2, the median in expected linear and then, with the groups of five and the 0.9 decay, in GUARANTEED linear time. The chapter\'s arc runs from a lower bound to a certificate; the next chapter asks what structures can DO with priced elements — chapter 5, Searching: Structures as Machinery, opens there.',
  },
]
