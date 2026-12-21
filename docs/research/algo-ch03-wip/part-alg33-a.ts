import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 'Binary Search: the Minimal */
/*  Case' — part A: the two part-A SVG builders (DLD slate palette,    */
/*  ABSOLUTE COORDINATES — the getBBox local-frame law) + the first    */
/*  third of the lesson blocks (the opening, the minimal recurrence,   */
/*  the master-method verdict).                                        */
/* ------------------------------------------------------------------ */

/* Body figure — the live-range ladder: hunting 47 on the banked
   register, the range halving 6 -> 3 -> 1 with each look marked. */
function alg33LiveRangeSvg(): string {
  const row = (y: number, lo: number, hi: number, label: string, midIdx: number | null, midVal: number | null, tone: string): string => {
    let art = ''
    const cellW = 74
    for (let i = 0; i < 6; i++) {
      const x = 300 + i * cellW
      const live = i >= lo && i <= hi
      const isMid = midIdx !== null && i === midIdx
      const fill = isMid ? '#ffffff' : '#e2e8f0'
      const stroke = isMid ? '#2563eb' : live ? '#334155' : '#e2e8f0'
      const op = live ? 1 : 0.55
      art += `<rect x="${x}" y="${y}" width="66" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3" opacity="${op}"/>`
      art += `<text x="${x + 33}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" opacity="${op}">${reg[i]}</text>`
      art += `<text x="${x + 33}" y="${y + 35}" text-anchor="middle" font-size="10.5" fill="#64748b" opacity="${op}">[${i}]</text>`
    }
    art += `<text x="120" y="${y + 20}" font-size="12" font-weight="700" fill="${tone}">${label}</text>`
    art += `<text x="120" y="${y + 37}" font-size="11" fill="#64748b">range [${lo}, ${hi}]</text>`
    return art
  }
  const reg = [12, 28, 33, 47, 55, 91]
  let art = ''
  art += row(64, 0, 5, 'look 1: mid ⌊(0+5)/2⌋ = 2', 2, 33, '#2563eb')
  art += `<text x="880" y="90" font-size="12" font-weight="700" fill="#2563eb">33 &lt; 47</text>`
  art += `<text x="880" y="106" font-size="11" fill="#64748b">the left half dies</text>`
  art += row(150, 3, 5, 'look 2: mid ⌊(3+5)/2⌋ = 4', 4, 55, '#059669')
  art += `<text x="880" y="176" font-size="12" font-weight="700" fill="#059669">55 &gt; 47</text>`
  art += `<text x="880" y="192" font-size="11" fill="#64748b">the right half dies</text>`
  art += row(236, 3, 3, 'look 3: mid ⌊(3+3)/2⌋ = 3', 3, 47, '#7c3aed')
  art += `<text x="880" y="262" font-size="12" font-weight="700" fill="#7c3aed">47 = 47 ✓</text>`
  art += `<text x="880" y="278" font-size="11" fill="#64748b">found on look 3</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 330" role="img" aria-label="The binary-search live-range ladder hunting 47 in the sorted register 12, 28, 33, 47, 55, 91: look one examines the middle at index 2, value 33, and the left half dies; look two examines index 4, value 55, and the right half dies; look three examines index 3 and finds 47. The live range halves 6 to 3 to 1." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LIVE-RANGE LADDER — hunting 47 in [12, 28, 33, 47, 55, 91]</text>
  ${art}
  <text x="520" y="316" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the range halves 6 → 3 → 1 — one look per halving, three looks total, the ceiling ⌊lg 6⌋ + 1 = 3 kept</text>
</svg>`
}

/* Body figure — the decision tree of the six-key register: seven
   outcomes (six positions + absent) on a height-3 tree. */
function alg33DecisionTreeSvg(): string {
  const node = (x: number, y: number, w: number, label: string, color: string, fill: string, sub: string | null): string => {
    let art = `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" rx="7" fill="${fill}" stroke="${color}" stroke-width="1.4"/>`
    art += `<text x="${x}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
    if (sub) art += `<text x="${x}" y="${y + 33}" text-anchor="middle" font-size="10.5" fill="#64748b">${sub}</text>`
    return art
  }
  const leaf = (x: number, y: number, label: string, sub: string, w: number = 104): string => {
    let art = `<rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="${x}" y="${y + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>`
    art += `<text x="${x}" y="${y + 28}" text-anchor="middle" font-size="10" fill="#64748b">${sub}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The decision tree of binary search on the six-key register: the root look compares against 33, the two second looks compare against 12 on the left and 55 on the right, and the third looks compare against 28, 47, and 91 on the three surviving paths, while the k below 12 branch empties its range and takes its absent verdict after only two looks. Seven verdict leaves hold the seven outcomes — positions of 12, 28, 33, 47, 55, 91 plus the absent verdict — so the tree has height 3, and lg of n plus 1 equals lg 7, about 2.807, forcing at least three comparison levels on the deepest paths." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DECISION TREE — six sorted keys, seven outcomes</text>
  ${node(470, 48, 176, 'look 1: is k = 33?', '#2563eb', '#ffffff', 'the shared first look — index 2')}
  ${node(240, 128, 140, 'look 2: is k = 12?', '#2563eb', '#e2e8f0', 'the left range [0, 1]')}
  ${node(700, 128, 140, 'look 2: is k = 55?', '#2563eb', '#e2e8f0', 'the right range [3, 5]')}
  ${node(120, 208, 152, 'ABSENT', '#059669', '#e2e8f0', 'k &lt; 12 — range emptied')}
  ${node(360, 208, 120, 'look 3: is k = 28?', '#334155', '#e2e8f0', null)}
  ${node(600, 208, 120, 'look 3: is k = 47?', '#334155', '#e2e8f0', null)}
  ${node(840, 208, 120, 'look 3: is k = 91?', '#334155', '#e2e8f0', null)}
  <line x1="470" y1="88" x2="240" y2="128" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="470" y1="88" x2="700" y2="128" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="240" y1="168" x2="120" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="240" y1="168" x2="360" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="700" y1="168" x2="600" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="700" y1="168" x2="840" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="352" y="104" font-size="11" font-weight="700" fill="#64748b">k &lt; 33</text>
  <text x="594" y="104" font-size="11" font-weight="700" fill="#64748b">k &gt; 33</text>
  <text x="176" y="192" font-size="11" font-weight="700" fill="#64748b">k &lt; 12</text>
  <text x="306" y="192" font-size="11" font-weight="700" fill="#64748b">k &gt; 12</text>
  <text x="646" y="192" font-size="11" font-weight="700" fill="#64748b">k &lt; 55</text>
  <text x="776" y="192" font-size="11" font-weight="700" fill="#64748b">k &gt; 55</text>
  ${leaf(110, 290, '12 at [0]', 'exact at look 2')}
  ${leaf(222, 290, '28 at [1]', 'between 12 and 33')}
  ${leaf(334, 290, '33 at [2]', 'the root key')}
  ${leaf(446, 290, '47 at [3]', 'between 33 and 55')}
  ${leaf(558, 290, '55 at [4]', 'the second look')}
  ${leaf(670, 290, '91 at [5]', 'between 55 and 91')}
  ${leaf(806, 290, 'ABSENT', 'above 91 — range emptied', 152)}
  <text x="470" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">n = 6 keys → n + 1 = 7 outcomes → height ≥ lg 7 ≈ 2.807 → at least 3 comparison levels</text>
  <text x="470" y="372" text-anchor="middle" font-size="11.5" fill="#64748b">binary search's ⌊lg 6⌋ + 1 = 3-look ceiling sits exactly on that floor</text>
</svg>`
}

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'The minimal divide-and-conquer: one subproblem, a constant combine',
  },
  {
    kind: 'para',
    text: 'Seats 3.1 and 3.2 priced the full frame — $a$ subproblems of size $n/b$ plus a combine $f(n)$ — and taught three instruments for reading its bill. The cheapest possible member of that family deserves its own seat, because it is the one every learner has already met without naming it: **binary search**, the method that finds a key in a sorted register by discarding half of what remains at every look. Its recurrence is the frame with everything stripped away — one subproblem ($a = 1$), a constant combine ($f(n) = 1$, the bookkeeping of the discard), nothing left but the halving. Chapter 1 hunted a key across the unsorted witness register [47, 33, 91, 28, 55, 12] and paid linearly; chapter 2 banked the halving census that prices a *sorted* hunt. This seat joins them: the hunt becomes a recurrence, the recurrence becomes a verdict, and the verdict becomes a proof that almost nothing can do better.',
  },
  {
    kind: 'para',
    text: 'The register is the same six keys, now sorted: $[12, 28, 33, 47, 55, 91]$. Sorting is the price of admission — every law in this seat leans on it, and the invariant section will name exactly where. The question the seat answers is the one chapter 2 left hanging: the halving quartet promised $\\lfloor \\lg n \\rfloor + 1$ probes for a sorted hunt ($16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$); this seat turns that promise into a theorem with three legs — a recurrence solved by the master method, a walk ledger checked look by look, and a lower bound no comparison-based method can dodge.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The minimal recurrence (banked, the pins engine)',
    text: 'Binary search on a register of $n$ keys performs **one** comparison against the middle key, then recurses on **one** half of size $\\lfloor n/2 \\rfloor$ (the discarded half costs nothing — the discard is two index writes). The recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$ — the unit register is answered by its single comparison. In the frame\'s dress: $a = 1$, $b = 2$, $f(n) = 1$.',
  },
  {
    kind: 'equation',
    latex: 'T(n) = T(n/2) + 1, \\qquad T(1) = 1 \\;\\; \\Longrightarrow \\;\\; T(n) = \\lfloor \\lg n \\rfloor + 1',
    note: 'The exact closed form on the floor-halving convention — unroll the recurrence: T(n) = T(n/2) + 1 = T(n/4) + 2 = … = T(1) + ⌊lg n⌋. Every halving adds one look, and the halvings needed to reach a unit register are exactly ⌊lg n⌋.',
  },
  {
    kind: 'para',
    text: 'The master method of seat 3.2 prices the same recurrence with no unrolling at all, and the pricing is worth watching because both boundary parameters sit at their extremes. Here $a = 1$ and $b = 2$, so the watershed is $n^{\\lg a} = n^{\\lg 1} = n^0 = 1$ — the leaf bank holds one leaf costing $T(1) = 1$, and the combine $f(n) = 1 = \\Theta(n^{\\lg a})$ rides *exactly on the watershed*. That is the master method\'s **case 2** — the ridge where the per-level work is constant and the level count logarithmic — and its verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(1 \\cdot \\lg n) = \\Theta(\\lg n)$. Two instruments agree: the unrolled closed form and the case-2 ridge both name the logarithmic class. The quartet is their joint receipt — and at the billion-key register the bill is thirty looks, a number a linear scan could not reach in thirty *times* a billion.',
  },
  {
    kind: 'table',
    caption: 'The minimal recurrence\'s exact bill at the powers of two — each halving adds exactly one look, and the closed form ⌊lg n⌋ + 1 matches the unrolled recurrence at every register.',
    head: ['register size n', 'halvings to reach 1', 'T(n) = T(n/2) + 1', '⌊lg n⌋ + 1'],
    rows: [
      ['1', '0', '1', '1'],
      ['2', '1', '2', '2'],
      ['4', '2', '3', '3'],
      ['8', '3', '4', '4'],
      ['16', '4', '5', '5'],
      ['1,024', '10', '11', '11'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the hunt at the four quartet registers, exactly',
    steps: [
      'Take the recurrence unrolled: $T(n) = \\lfloor \\lg n \\rfloor + 1$ on the floor-halving convention — the pins engine walks it at every register.',
      'Now, the quartet: at $n = 16$ the bill is $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$; at $n = 1{,}000$ it is $\\lfloor 9.97 \\rfloor + 1 = 10$; at $n = 10^6$ it is $20$; at $n = 10^9$ it is $30$.',
      'So, the engine\'s exact recurrence prices agree at every stop: $T(16) = 5$, $T(1{,}000) = 10$ — the quartet of chapter 2 was this theorem in costume all along.',
      'Check the growth honesty: a millionfold larger register (from $1{,}000$ to $10^9$) buys exactly twenty more looks — the logarithm\'s signature move, the same one the census table of chapter 2 priced.',
      'Hence the verdict: the sorted hunt is $\\Theta(\\lg n)$, priced exactly by $\\lfloor \\lg n \\rfloor + 1$ and confirmed by the master method\'s case-2 ridge — one subproblem, a constant combine, nothing left to price.',
    ],
    answer: 'T(16) = 5, T(1,000) = 10, T(10⁶) = 20, T(10⁹) = 30 — the quartet, exact on the closed form.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What "minimal" buys and what it costs',
    text: 'The recurrence is minimal because the frame\'s two expensive parts are gone: the fan-out $a = 1$ leaves no leaf bank to dominate (seat 3.2\'s 496 audit was the $a = 4$ warning), and the combine $f(n) = 1$ leaves no per-level ledger (mergesort\'s flat rows of 16). What remains — the depth itself — is the whole bill, and the depth is $\\lg n$ because halving is the *fastest lawful shrink* a comparison can buy. The cost of minimality is the precondition: the register must be sorted, and sorting at $\\Theta(n \\lg n)$ (chapter 4\'s census) is never worth paying for a single hunt. Binary search pays off when the sorted order is already there — a dictionary, a database index, a phone book — or when the same register will be hunted many times and the sort\'s bill amortizes across them.',
  },
]
