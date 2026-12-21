import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 — part B: the three-cases    */
/*  SVG builder (DLD slate palette, absolute coordinates) + the        */
/*  middle third of the lesson blocks (the master method: the census,  */
/*  the watershed read, case 2 derived, the four verdicts, case 3      */
/*  audited, the regularity honesty, and the instruments' blind        */
/*  spots).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the three cases panel: the watershed n^lg a with the
   combine f(n) below it (case 1), on it (case 2), and above it with
   regularity (case 3). */
function alg32ThreeCasesSvg(): string {
  const panel = (cx: number, title: string, verdict: string, color: string, pos: 'below' | 'on' | 'above'): string => {
    const gx = cx - 140, gy = 96, gw = 280, gh = 170
    let art = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`
    art += `<line x1="${gx + 10}" y1="${gy + gh - 20}" x2="${gx + gw - 10}" y2="${gy + gh - 20}" stroke="#64748b" stroke-width="1.4"/>`
    art += `<text x="${gx + gw - 12}" y="${gy + gh - 4}" text-anchor="end" font-size="10.5" fill="#64748b">n →</text>`
    let d = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - (k / 12) * (gh - 46)
      d += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
    const fl = pos === 'below' ? 0.4 : pos === 'on' ? 1.0 : 1.7
    let d2 = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - fl * (k / 12) * (gh - 46)
      d2 += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d2}" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4"/>`
    return `<g>
      <text x="${pos === 'above' ? gx + 10 : cx}" y="${gy - 38}" ${pos === 'above' ? 'text-anchor="start"' : 'text-anchor="middle"'} font-size="13" font-weight="700" fill="${color}">${title}</text>
      ${art}
      <text x="${cx}" y="${gy + gh + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${verdict}</text>
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The three cases of the master method as three panels, each showing the watershed curve n to the lg a in violet against the combine cost f of n in dashes. Case 1: the combine sits below the watershed — the leaf census wins, Theta of n to the lg a. Case 2: the combine rides the watershed — the tree's levels all matter, Theta of n to the lg a times lg n. Case 3: the combine sits above the watershed and shrinks geometrically at the children — the root wins, Theta of f of n." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE CASES — the watershed nˡᵍ ᵃ and where the combine sits</text>
  ${panel(165, 'CASE 1 — f below', 'Θ(nˡᵍ ᵃ) — the leaf census wins', '#2563eb', 'below')}
  ${panel(470, 'CASE 2 — f on the ridge', 'Θ(nˡᵍ ᵃ · lg n) — the levels all pay', '#059669', 'on')}
  ${panel(775, 'CASE 3 — f above, regular', 'Θ(f(n)) — the root wins', '#dc2626', 'above')}
  <text x="470" y="322" text-anchor="middle" font-size="12" fill="#64748b">the violet watershed is the leaf census nˡᵍ ᵃ — the one number that decides which level of the tree pays the bill</text>
</svg>`
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The master method: the three-case judge',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The master census (banked, CLRS theorem 4.1)',
    text: 'For $T(n) = aT(n/b) + f(n)$ with $a \\ge 1$ and $b > 1$, compare the combine $f(n)$ against the **watershed** $n^{\\lg a}$ — the leaf census, the total price of the tree\'s base row. **Case 1**: if $f(n) = O(n^{\\lg a - \\varepsilon})$ for some $\\varepsilon > 0$ — the combine sits *polynomially below* the watershed — then $T(n) = \\Theta(n^{\\lg a})$: the leaves pay. **Case 2**: if $f(n) = \\Theta(n^{\\lg a})$ — the combine rides the watershed — then $T(n) = \\Theta(n^{\\lg a} \\lg n)$: every level pays alike. **Case 3**: if $f(n) = \\Omega(n^{\\lg a + \\varepsilon})$ for some $\\varepsilon > 0$, AND the regularity condition $a \\cdot f(n/b) \\le c \\cdot f(n)$ holds for some $c < 1$ — the combine sits polynomially above and *shrinks geometrically at the children* — then $T(n) = \\Theta(f(n))$: the root pays.',
  },
  {
    kind: 'figure',
    caption: 'The three cases of the master method: the watershed curve nˡᵍ ᵃ against the combine f(n) — below it the leaf census wins (case 1), on the ridge every level pays (case 2), above it with geometric shrinkage the root wins (case 3).',
    svg: alg32ThreeCasesSvg(),
  },
  {
    kind: 'para',
    text: 'The watershed is the figure\'s one load-bearing idea, and it deserves its plain-language reading: $n^{\\lg a}$ is *the price of the tree\'s base row* — the number of leaves times the unit base cost — because an $a$-ary halving tree of depth $\\lg n$ holds $a^{\\lg n} = n^{\\lg a}$ leaves. The master method asks one question of the combine: does it sit below, on, or above the base row\'s price? Below — the base dominates, case 1. On — the levels are all of a piece, case 2. Above — the root\'s combine dominates everything beneath it, case 3, *provided* the combine shrinks fast enough going down (the regularity condition — a geometric series needs its ratio below one). The three cases are not a table to memorise; they are the tree ledger\'s three possible shapes, pre-solved once and for all.',
  },
  {
    kind: 'para',
    text: 'It is worth watching the watershed take its value at the banked registers, because the number $n^{\\lg a}$ is not decoration — it is a count. At $n = 16$: a binary tree\'s watershed is $16^{\\lg 2} = 16$ — sixteen leaves, the base row of the archetype\'s audit; the four-ary tree\'s is $16^{\\lg 4} = 256$ — the leaf bank that dominated its ledger; the seven-ary tree\'s is $16^{\\lg 7} = 2{,}401$ — the leaves of Strassen\'s shape at a register of sixteen. The watershed grows with $a$ because the fan-out grows: each extra subproblem per level multiplies the base row\'s census, and the exponent $\\lg a$ is that growth priced on the register\'s scale.',
  },
  {
    kind: 'derivation',
    title: 'Case 2 derived from the flat-rows audit',
    statement: 'For $T(n) = aT(n/b) + f(n)$ with the combine riding the watershed, show every internal row pays the watershed shape and count the levels.',
    steps: [
      {
        label: 'The row census',
        formula: 'a^k \\\\cdot f(n/b^k)',
        explanation: 'Row $k$ holds $a^k$ nodes of size $n/b^k$. By the case-2 hypothesis each node\'s combine has the watershed shape at its own size, so the row costs the count times the per-node price.',
      },
      {
        label: 'The cancellation',
        formula: '= n^{\\\\lg a}',
        explanation: 'Unfold: $a^k (n/b^k)^{\\lg a} = n^{\\lg a} \\cdot (a / b^{\\lg a})^k$. Now use the leaf-census law $b^{\\lg a} = a^{\\lg b}$ — for the halving family $b = 2$ this gives $b^{\\lg a} = a$, so the ratio is $(a/a)^k = 1$ and every row pays exactly the watershed $n^{\\lg a}$.',
      },
      {
        label: 'The level count',
        formula: '\\\\log_b n \\\\text{ rows}',
        explanation: 'The register shrinks by the factor $b$ per level, so the internal depth is $\\log_b n$ rows — and by the base-change law of chapter 2, $\\log_b n = \\lg n / \\lg b$ is a constant multiple of $\\lg n$.',
      },
    ],
    result: 'Flat rows of the watershed across $\\log_b n$ levels: $T(n) = \\Theta(n^{\\lg a} \\cdot \\lg n)$ — case 2, derived from the same audit that priced the archetype\'s $\\Theta(n \\lg n)$.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four verdicts priced',
    steps: [
      'Take the archetype first: $T(n) = 2T(n/2) + n$. The watershed is $n^{\\lg 2} = n$, and the combine $f(n) = n$ rides it exactly — case 2 — so $T(n) = \\Theta(n \\lg n)$: the verdict the tree audit and the substitution proof both reached.',
      'So, the constant combine: $T(n) = 2T(n/2) + 1$. The watershed is still $n$, and $f(n) = 1 = O(n^{1 - \\varepsilon})$ for any $\\varepsilon < 1$ — polynomially below — case 1 — so $T(n) = \\Theta(n)$: the leaf census pays.',
      'Now, the four-ary tree: $T(n) = 4T(n/2) + n$. The watershed is $n^{\\lg 4} = n^2$, and $n = O(n^{2 - \\varepsilon})$ for $\\varepsilon < 1$ — below — case 1 — so $T(n) = \\Theta(n^2)$: the verdict the ledger priced at 496 with its 256-leaf bank.',
      'Check Strassen\'s shape: $T(n) = 7T(n/2) + n^2$. The watershed is $n^{\\lg 7} = n^{2.807\\ldots}$, and $n^2 = O(n^{2.807 - \\varepsilon})$ — below — case 1 — so $T(n) = \\Theta(n^{\\lg 7})$: the exponent the census will price against the classical $n^3$ in seat 3.4.',
      'Hence the judge at work: four recurrences, four verdicts, one comparison each — the combine against the watershed, and the class falls out.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. Case 3 audited on the tree',
    steps: [
      'Take $T(n) = 2T(n/2) + n^2$ at the register $n = 16$ and price its ledger: row 0 costs $16^2 = 256$; row 1 costs $2 \\times 8^2 = 128$; row 2 costs $4 \\times 4^2 = 64$; row 3 costs $8 \\times 2^2 = 32$.',
      'So, the rows read $256, 128, 64, 32$ — each half the last: the *shrinking* shape, the third ledger form, with the root\'s combine the largest row of all.',
      'Now, sum the internal ledger: $256 + 128 + 64 + 32 = 480$ — already less than twice the root\'s own 256, and the leaf bank (sixteen units) adds a mere 16.',
      'Check the verdict\'s shape: the total is $480 + 16 = 496$, and the root\'s row alone is more than half of it — the geometric series $256(1 + 1/2 + 1/4 + \\ldots)$ converges to at most $2 \\times 256$.',
      'Hence case 3 audited: the combine sits above the watershed $n^{\\lg 2} = n$, the rows shrink by the regularity ratio $1/2$, and the verdict $\\Theta(n^2) = \\Theta(f(n))$ is the root\'s price — the third ledger shape, priced by hand.',
    ],
  },
  {
    kind: 'para',
    text: 'The regularity condition deserves its honest sentence, because case 3 without it is a trap. The condition — $a \\cdot f(n/b) \\le c \\cdot f(n)$ for some $c < 1$ — says the combine *shrinks geometrically* as the tree descends: all $a$ children together cost less than the parent\'s combine, by a constant factor. That is what makes the internal ledger a geometric series with ratio below one — dominated by its first term, the root. Price it on the concrete example above: the children\'s combines together cost $2 \\cdot (n/2)^2 = n^2/2$ — half the parent\'s $n^2$, so the ratio is $1/2 < 1$ and the condition holds. When a recurrence\'s combine grows but fails the regularity test, the master method honestly refuses the verdict, and the discipline falls back on the tree or the substitution — the judge has jurisdiction, not omnipotence.',
  },
  {
    kind: 'table',
    caption: 'The instruments\' blind spots — which recurrence shapes each method cannot price alone.',
    head: ['instrument', 'strength', 'blind spot'],
    rows: [
      ['substitution', 'converts any verified shape into a proof', 'needs a guess — and cannot say where the guess came from'],
      ['recursion tree', 'explains the verdict structurally, any split shape', 'a page of audit per recurrence; easy to mis-sum'],
      ['master method', 'one look, the whole equal-split family', 'boundary combines (n lg n riders), unequal splits, non-polynomial f'],
    ],
  },
  {
    kind: 'para',
    text: 'One more honesty note on the method\'s reach: the master census covers $T(n) = aT(n/b) + f(n)$ — subproblems *equal in size*, count $a$, shrink factor $b$. It does not cover unequal splits (the quicksort family of chapter 4, where one branch can be nearly the whole register), and it does not cover combines that ride the boundary between the cases — a combine like $n^{\\lg a} / \\lg n$ falls between case 1\'s door (larger than any polynomial-below function) and case 2\'s door (not exactly the watershed). For those, the tree method still works — slower, but honest — and the substitution method with a carefully strengthened guess often closes. The instruments are three because each covers the others\' blind spots, and the exercises walk every failure mode.',
  },
  {
    kind: 'para',
    text: 'For the bench, the division of labour is worth stating plainly, because exams price all three instruments differently. "Solve the recurrence" with a multiple-choice answer prices the master method — name $a$, name $b$, name $f$, compute the watershed, read the case, quote the verdict: five cold moves, none longer than a line. "Show by induction" prices the substitution proof — the guess, the step, the base, the constant, each carried honestly. And a numerical at a named register prices the tree audit: the ledger\'s rows and their sums, priced to the unit. The exercises of this seat train all three postures, and the quiz prices the census\'s language itself.',
  },
  {
    kind: 'para',
    text: 'The seat\'s close hands its instruments to the next two seats in different costumes. Seat 3.3 applies them to the minimal recurrence in the book — $T(n) = T(n/2) + 1$, binary search\'s price — and finds the halving census of chapter 2 standing behind the verdict $\\Theta(\\lg n)$. Seat 3.4 runs the full frame on three flagship problems — a sum, a product, a distance — and prices each with the judge. The instruments are minted once, here, and every later chapter is an application.',
  },
  {
    kind: 'para',
    text: 'A last working recipe, for the bench and for practice: the master method in five cold moves. First, name $a$ and $b$ from the recurrence\'s shape. Second, compute the watershed $n^{\\lg a}$ — one log-law application. Third, place the combine: is $f(n)$ polynomially below the watershed, exactly on it, or polynomially above with the regularity check? Fourth, quote the case. Fifth, write the verdict with the $\\lg n$ rider if and only if the case is 2. The whole recipe is ten seconds when fluent, and the exercises drill it to that speed — but the recipe is only the compression of the tree audit, and the analyst who can rebuild the audit can always re-derive a forgotten case.',
  },
  {
    kind: 'para',
    text: 'And one line on notation, because the bench reads it cold: the watershed is written $n^{\\lg a}$ with the base-two log by house convention, and the case verdicts quote it exactly — $\\Theta(n^{\\lg a})$, $\\Theta(n^{\\lg a} \\lg n)$, $\\Theta(f(n))$. A candidate answer that writes $n^{\\log a}$ unpinned is answering a different question — the base matters to the exponent exactly as chapter 2\'s conversion law priced, and the judge\'s doors are labelled in base two — and the exponent, being a log of the fan-out, is a register-scale price: lg 4 = 2, lg 7 = 2.807, each fan-out its own door — and the reader who can price lg 4 = 2 and lg 7 = 2.807 from the census can check any watershed the bench quotes.',
  },
]
