import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 — part C: the last third    */
/*  (the algorithm block, the decision-tree lower bound, the quiz,     */
/*  and the exercise ladder) + the two part-C SVG builders (DLD slate  */
/*  palette, ABSOLUTE COORDINATES — the getBBox local-frame law).      */
/* ------------------------------------------------------------------ */

/* Solution figure — the absent-key walk hunting 50: three looks and
   the range emptying, the lo/hi writes shown at every step. */
function alg33AbsentKeySvg(): string {
  const step = (y: number, tag: string, lo: number, hi: number, midIdx: number | null, verdict: string, tone: string): string => {
    let art = ''
    const cellW = 66
    for (let i = 0; i < 6; i++) {
      const x = 270 + i * cellW
      const live = i >= lo && i <= hi
      const isMid = midIdx !== null && i === midIdx
      const fill = isMid ? '#ffffff' : '#e2e8f0'
      const stroke = isMid ? '#2563eb' : live ? '#334155' : '#e2e8f0'
      const op = live ? 1 : 0.5
      art += `<rect x="${x}" y="${y}" width="58" height="40" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3" opacity="${op}"/>`
      art += `<text x="${x + 29}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" opacity="${op}">${[12, 28, 33, 47, 55, 91][i]}</text>`
      art += `<text x="${x + 29}" y="${y + 33}" text-anchor="middle" font-size="10" fill="#64748b" opacity="${op}">[${i}]</text>`
    }
    art += `<text x="70" y="${y + 19}" font-size="11.5" font-weight="700" fill="${tone}">${tag}</text>`
    art += `<text x="70" y="${y + 35}" font-size="10.5" fill="#64748b">[${lo}, ${hi}]</text>`
    art += `<text x="670" y="${y + 24}" font-size="11.5" font-weight="700" fill="${tone}">${verdict}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" role="img" aria-label="The failed hunt for the absent key 50 on the register 12, 28, 33, 47, 55, 91: look one probes index 2, value 33, and 50 is larger so lo moves to 3; look two probes index 4, value 55, and 50 is smaller so hi moves to 3; look three probes index 3, value 47, and 50 is larger so lo moves to 4, which empties the range against hi 3 — three looks and absence proven." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FAILED HUNT — searching 50, a key the register does not hold</text>
  ${step(52, 'look 1', 0, 5, 2, '33 &lt; 50 → lo = mid + 1 = 3', '#2563eb')}
  ${step(128, 'look 2', 3, 5, 4, '55 &gt; 50 → hi = mid − 1 = 3', '#059669')}
  ${step(204, 'look 3', 3, 3, 3, '47 &lt; 50 → lo = 4 &gt; hi = 3 — EMPTY', '#dc2626')}
  <text x="480" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">three looks — the ceiling price — and the exit test lo &gt; hi certifies absence, not the walks' luck</text>
</svg>`
}

/* Solution figure — the lg(n+1) bound panel: the seven outcomes of the
   six-key register stacked against the three-look ceiling. */
function alg33BoundPanelSvg(): string {
  const bar = (y: number, label: string, count: number, color: string, note: string, noteX: number): string => {
    let art = `<text x="230" y="${y + 16}" text-anchor="end" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>`
    art += `<rect x="240" y="${y}" width="${count * 52}" height="28" rx="5" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.3"/>`
    art += `<text x="${240 + count * 52 + 10}" y="${y + 19}" font-size="11.5" font-weight="700" fill="${color}">${count}</text>`
    art += `<text x="${noteX}" y="${y + 19}" font-size="10.5" fill="#64748b">${note}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" role="img" aria-label="The lower-bound panel: a comparison-based search among six sorted keys must distinguish seven outcomes — six positions plus the absent verdict — so any such method's decision tree needs at least seven leaves, its height is at least lg 7, about 2.807, and at least three comparison levels; binary search's three-look ceiling sits exactly on that floor." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LOWER BOUND — seven outcomes, lg 7 ≈ 2.807, three levels forced</text>
  ${bar(56, 'positions 0–5', 6, '#2563eb', 'the key can sit in any of six cells — six outcomes', 584)}
  ${bar(96, 'absent', 1, '#dc2626', 'below 12, between cells, or above 91 — one outcome as far as the hunt is concerned', 320)}
  <text x="480" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">n + 1 = 7 outcomes → the decision tree needs ≥ 7 leaves → height ≥ lg 7 = 2.807 → ≥ 3 levels</text>
  <rect x="240" y="166" width="480" height="58" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="480" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">binary search: ⌊lg 6⌋ + 1 = 3 looks — ON the floor of the bound</text>
  <text x="480" y="200" text-anchor="middle" font-size="10.5" fill="#64748b">within one look of lg(n+1)'s floor at every register:</text>
  <text x="480" y="216" text-anchor="middle" font-size="10.5" fill="#64748b">15 keys → 4 vs bound lg 16 = 4; 16 keys → 5 vs lg 17 ≈ 4.09</text>
  <text x="480" y="240" text-anchor="middle" font-size="11.5" fill="#64748b">a method that beats it would need a decision tree with fewer than lg(n+1) levels —</text>
  <text x="480" y="258" text-anchor="middle" font-size="11.5" fill="#64748b">that is, fewer leaves than outcomes: impossible, since every leaf answers exactly one outcome</text>
  <text x="480" y="284" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">the ceiling ⌊lg n⌋ + 1 is not an implementation detail — it is the floor of what comparisons can do</text>
</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'The lower bound: why almost nothing can do better',
  },
  {
    kind: 'para',
    text: 'A ceiling proved by one method leaves a question open: is the ceiling the *method\'s* fault or the *problem\'s* price? The decision-tree argument answers, and it is the chapter\'s first meeting with an impossibility that no cleverness dodges. Every comparison-based search method — any method whose only knowledge of the register comes from asking "is the key below, equal to, or above this element?" — traces a path through a tree whose internal nodes are questions and whose leaves are answers. On a register of $n$ sorted keys the answers are the $n$ positions plus the absent verdict: $n + 1$ outcomes, each needing its own leaf (one leaf cannot answer two outcomes, or the method would lie somewhere). A tree with at least $n + 1$ leaves has height at least $\\lg(n+1)$ — the full-tree law\'s other half, the leaf count forcing the depth — so *some* input drives any such method through at least $\\lceil \\lg(n+1) \\rceil$ comparisons.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The comparison floor (banked, CLRS 12.2 spirit)',
    text: 'Any comparison-based search among $n$ sorted keys pays at least $\\lceil \\lg(n+1) \\rceil$ comparisons in the worst case. Binary search pays at most $\\lfloor \\lg n \\rfloor + 1$. The two differ by at most one look at every register ($n = 6$: bound $\\lg 7 \\approx 2.807 \\to 3$ levels forced, ceiling 3 — exact; $n = 16$: bound $\\lg 17 \\approx 4.09 \\to 5$ forced, ceiling 5 — exact). The hunt for a comparison-based method asymptotically better than binary search is over before it starts: the floor and the ceiling already touch.',
  },
  {
    kind: 'para',
    text: 'The drawing below turns the counting argument into a picture, and the picture is worth a full paragraph of stare because every claim of the bound is visible in it. The root is the shared first look — every hunt on this register, successful or failed, opens at index 2 and asks the same question — and the tree that branches from it has one node per possible probe and one leaf per possible ANSWER. The leaves are not positions of effort; they are verdicts the method must be able to hand down, and there are seven of them: the key sits at one of six cells, or it does not exist in the register at all. A tree with seven leaves needs height at least $\\lg 7 \\approx 2.807$, and height must be a whole number of comparison levels — so three levels are forced, no method escapes them, and binary search\'s three-look ceiling lands exactly on the floor.',
  },
  {
    kind: 'figure',
    caption: 'The decision tree of the six-key register: the root look 1 compares against 33 (every hunt shares it), the two look-2 nodes against 12 and 55, the three look-3 nodes against 28, 47 and 91 on the surviving paths — the k < 12 branch empties its range after look 2 and takes its absent verdict there — seven verdict leaves for the seven outcomes (six positions plus the absent verdict), height 3, with lg 7 ≈ 2.807 forcing all three comparison levels on the deepest paths.',
    svg: alg33DecisionTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree against the walk ledger and the two artifacts lock together. The root-to-leaf paths ARE the walks: (2, 33) → (4, 55) → (5, 91) is the rightmost inner path, ending in the 91 leaf; the failed hunt for 50 follows the same rightward ladder until the last comparison, then drops into the ABSENT leaf — which is why failure paid the ceiling: the absent verdict lives at the deepest level of this register\'s tree, and no shortcut reaches it early. The five inner nodes are the five distinct probes the mid formula can ever issue on this register ($\\lfloor (0+5)/2 \\rfloor = 2$ first; then the middles of $[0,1]$, $[3,5]$; then the middles of $[0,0]$, $[1,1]$, $[3,3]$, $[4,5]$) — the tree is the method\'s complete question bank, drawn once for all hunts. Count the leaves against the bound: seven leaves is the minimum the seven outcomes demand, the height is the minimum seven leaves permit, and the method sits on both minima at once — the census of optimality, drawn in one figure.',
  },
  {
    kind: 'para',
    text: 'The bound\'s honesty deserves one paragraph of care. It prices *comparison-based* methods only — methods that learn the register through $<$, $=$, $>$ questions and nothing else. A register of integers admits non-comparison tricks (interpolation search guesses the key\'s likely cell from its value and the endpoints, and on smooth data beats the logarithm; hashing abandons the order entirely for $\\Theta(1)$ expected hits) — but each pays in other coin: interpolation degrades to linear on skewed data, hashing loses the sorted order that range queries need. The theorem\'s frame is the sorted-register contract, and inside that frame the logarithm is the law. That is why the bound appears on examinations beside the method itself: the pair *ceilings and floors touching* is the whole story of optimality, told in three symbols.',
  },
  {
    kind: 'algorithm',
    title: 'Binary search — the minimal frame, the lawful discard',
    lines: [
      { code: 'BINARY-SEARCH(reg[0..n-1], k):', note: 'the register is sorted ascending — the invariant\'s rent' },
      { code: '  lo ← 0; hi ← n − 1', note: 'initialization: the full range holds k if k is present' },
      { code: '  while lo ≤ hi:', note: 'an empty range certifies absence — exit' },
      { code: '    mid ← ⌊(lo + hi)/2⌋', note: 'the shared first look: ⌊(0+5)/2⌋ = 2 on the six-key register' },
      { code: '    if reg[mid] = k: return mid', note: 'found — the lucky hunts exit here' },
      { code: '    if reg[mid] < k: lo ← mid + 1', note: 'maintenance: sortedness empties the left half of k' },
      { code: '    else: hi ← mid − 1', note: 'maintenance: the mirror discard' },
      { code: '  return ABSENT', note: 'lo > hi: the range emptied — absence proven at the ceiling price' },
    ],
    note: 'Every law of the seat is a line of this loop: the mid write is the look, the ±1 writes are the lawful discard, the exit test is termination, and the sorted precondition is the invariant\'s rent. The recurrence T(n) = T(n/2) + 1 is the loop read as arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The lower-bound panel: seven outcomes force a decision tree of at least lg 7 ≈ 2.807 height — three comparison levels — and binary search\'s three-look ceiling sits exactly on that floor; the bound is why no comparison-based successor exists.',
    svg: alg33BoundPanelSvg(),
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The method older than its proof',
    text: 'Binary search\'s walk is ancient — the inverted-scan of dictionaries and the "guess a number between 1 and 100" game are the same halving — but its *proof* is young: the first published binary search on a computer (1946, Mauchly) still lacked the loop form, and the literature\'s own honest census (Knuth\'s, in Volume 3) notes that the first correctly working version for arbitrary n appeared only in 1962 — sixteen years of off-by-one bugs between the idea and its first correct general program. The invariant section\'s cliff is exactly where those sixteen years were spent. The lesson\'s moral rides on that history: the halving idea is immediate, the *lawful* discard is engineering.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The minimal recurrence T(n) = T(n/2) + 1, T(1) = 1, read through the master method, prices at —',
        options: [
          'Θ(n) — one subproblem per level adds one look per key.',
          'Θ(n lg n) — the combine f(n) = 1 dominates the leaf bank.',
          'Θ(lg n) — case 2: f(n) = 1 = $\\Theta(n^{\\lg 1}) = \\Theta(1)$ rides exactly on the watershed $n^{\\lg a} = 1$, so the level count is the bill.',
          'Θ(1) — the constant combine makes every term constant.',
          'Θ(n²) — the discarded half still gets scanned.',
        ],
        answer: 2,
        explain: 'The frame reads a = 1, b = 2, f(n) = 1: the watershed is $n^{\\lg a} = n^0 = 1$, and f(n) = 1 = $\\Theta(1)$ = $\\Theta(n^{\\lg a})$ sits exactly on it — master case 2, whose verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(\\lg n)$: option C, the unrolled closed form ⌊lg n⌋ + 1 confirms. A is the linear family — that would need a per-key look. B misreads the constant combine as a dominant ledger; a constant f never out-prices $n^{\\lg a}$ when a = 1. D confuses the per-look cost with the total: each look costs 1, but lg n looks cost lg n. E is the a = 2 warning\'s ghost — the discarded half costs nothing because nothing is ever scanned again.',
      },
      {
        q: 'On the sorted register [12, 28, 33, 47, 55, 91], which census row is TRUE of the five engine walks?',
        options: [
          'Every hunt takes exactly 2 looks, since ⌊lg 6⌋ = 2.',
          'Hunting 91 takes only 2 looks because it is the last key.',
          'The failed hunt for absent 50 takes fewer looks than hunting 47, since absence ends early.',
          'Hunting 12 and hunting 28 take the same number of looks — 2.',
          'Hunting 91, 28 and 47 each take 3 looks; hunting 12 takes 2; the absent 50 takes 3.',
        ],
        answer: 4,
        explain: 'The engine\'s census is the ledger: (2,33)→(4,55)→(5,91) for 91, (2,33)→(0,12)→(1,28) for 28, (2,33)→(4,55)→(3,47) for 47 — three looks each; (2,33)→(0,12) for 12 — two; and the absent 50 walks (2,33)→(4,55)→(3,47) — three: option E. A drops the +1 of ⌊lg n⌋ + 1 — the base row\'s look is real. B is backwards: the last key needs the full right-branch ladder. C is the seat\'s honest punchline inverted — absence is discovered at full price, the range must empty before absence is certain. D pairs the wrong hunts: 28 takes 3 (it sits between two probes), 12 takes 2 (the lucky hit).',
      },
      {
        q: 'The discard is lawful ONLY because —',
        options: [
          'the register has an even number of keys.',
          'the register is sorted: elements below reg[mid] cannot hold a key above it, so the half discarded is provably empty of the key.',
          'the key is known to be present.',
          'the mid index is computed with the floor convention.',
          'the loop uses while lo ≤ hi rather than lo < hi.',
        ],
        answer: 1,
        explain: 'The invariant\'s maintenance leg leans entirely on sortedness: if reg[mid] < k then every element at an index below mid is also < k (the register is ascending), so discarding indices below mid+1 discards only cells that provably cannot hold k — option B, and it is why chapter 1\'s unsorted register had to be hunted linearly. A is irrelevant: the walks on six keys (even) and the quartet\'s odd registers halve the same way. C is backwards — the discard must be lawful BEFORE presence is known, and the failed hunt for 50 discards lawfully too. D and E are convention choices that change which cells are probed, not whether the discard is justified; the floor convention only fixes the mid sequence the census walked.',
      },
      {
        q: 'Every hunt on the six-key register [12, 28, 33, 47, 55, 91] — successful or failed — shares its first look. It is —',
        options: [
          'index 2, the value 33 — ⌊(0+5)/2⌋ = 2, the register\'s middle cell.',
          'index 0, the value 12 — searches start at the beginning.',
          'index 3, the value 47 — the exact center of six keys.',
          'index 5, the value 91 — searches check the largest key first.',
          'an index that depends on the hunted key.',
        ],
        answer: 0,
        explain: 'The first mid is ⌊(0 + 5)/2⌋ = ⌊2.5⌋ = 2 — every one of the five engine walks opens at (2, 33): option A. The first probe is a property of the RANGE, not of the key — the mid formula reads lo and hi only. C is the even-length trap: six keys have no exact center, and the floor convention parks the probe one cell left of the arithmetic middle (index 2 of 0..5). B and D describe scans, not searches. E is precisely what binary search refuses to do — the whole point of the method is that the probe sequence is key-independent until the comparisons themselves branch it.',
      },
      {
        q: 'The comparison lower bound says any comparison-based search among n sorted keys needs at least ⌈lg(n+1)⌉ comparisons in the worst case. The n + 1 counts —',
        options: [
          'n comparisons for a linear scan plus 1 for the mid look.',
          'the n keys plus the mid cell.',
          'the n positions where the key may sit, plus the one absent verdict — every outcome needs its own leaf.',
          'n levels of recursion plus the base case.',
          'the log\'s n plus one.',
        ],
        answer: 2,
        explain: 'The decision tree\'s leaves are answers, and the answers on n sorted keys are n + 1: the key sits at one of n positions, or it is absent — option C. A tree with fewer than n + 1 leaves would have to answer two outcomes identically, lying in one of them, which is why the height ≥ lg(n+1) floor is forced. A confuses method with outcome census — the linear scan is one method\'s price, not the problem\'s count. B, D and E attach the extra one to machinery (cells, levels, logs) when it belongs to the OUTCOME LIST: absence is a distinct answer the tree must be able to give, and giving it is what the +1 pays for.',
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
            q: 'State the minimal recurrence of binary search, name its a, b and f(n) in the frame\'s dress, and price T at n = 1, 2, 4, 8, 16 exactly.',
            solution: [
              'Split: the method performs one comparison against the middle key and recurses on ONE half — the recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$.',
              'Now, the frame\'s dress: $a = 1$ (one subproblem), $b = 2$ (the half), $f(n) = 1$ (the constant combine — the discard\'s two index writes).',
              'So, the unrolled bill: $T(1) = 1$; $T(2) = T(1) + 1 = 2$; $T(4) = 3$; $T(8) = 4$; $T(16) = 5$ — each halving adds exactly one look.',
              'Check the closed form: $\\lfloor \\lg n \\rfloor + 1$ at the same stops prices $1, 2, 3, 4, 5$ — exact agreement, the pins engine walked both.',
              'Hence the recurrence, its frame parameters, and the quartet — the minimal member of the family, priced to the unit.',
            ],
            answer: 'T(n) = T(n/2) + 1, T(1) = 1; a = 1, b = 2, f(n) = 1; the bill 1, 2, 3, 4, 5 at n = 1, 2, 4, 8, 16.',
            figures: [
              {
                caption: 'The minimal recurrence\'s exact bill: each halving adds one look — T(1) = 1 up to T(16) = 5, with ⌊lg n⌋ + 1 matching at every register the pins engine walked.',
                svg: alg33AbsentKeySvg(),
              },
            ],
          },
          {
            q: 'Walk the hunt for 91 on [12, 28, 33, 47, 55, 91] look by look, writing lo, hi and mid at every step, and say why the walk pays the ceiling.',
            solution: [
              'Split: the range opens at $[0, 5]$; the first mid is $\\lfloor (0+5)/2 \\rfloor = 2$, and $\\text{reg}[2] = 33 < 91$ — the left half dies, $\\text{lo} = 3$.',
              'Now, the range is $[3, 5]$; mid $= \\lfloor (3+5)/2 \\rfloor = 4$, and $\\text{reg}[4] = 55 < 91$ — the left half dies again, $\\text{lo} = 5$.',
              'So, the range is $[5, 5]$; mid $= 5$, and $\\text{reg}[5] = 91 = k$ — found on the third look.',
              'Check the ceiling: $\\lfloor \\lg 6 \\rfloor + 1 = 3$ — the walk touched every rung of the ladder because the key sat at the register\'s far end, past every mid on the rightward path.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (5, 91)$, three looks, the ceiling paid — the last key is the rightward ladder\'s full price.',
            ],
            answer: '(2, 33) → (4, 55) → (5, 91) with lo 0→3→5, hi 5→5→5; three looks — the ⌊lg 6⌋ + 1 = 3 ceiling.',
          },
          {
            q: 'Price the ceiling ⌊lg n⌋ + 1 at n = 15, 16 and 17, and explain why the third step moves the ceiling while the second does not.',
            solution: [
              'Split, the arithmetic: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$; $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$; $\\lfloor \\lg 17 \\rfloor + 1 = 4 + 1 = 5$.',
              'Now, the honesty: the ceiling moves when the register *crosses a power of two* — fifteen keys still fit inside the 3-halving band ($8 \\le 15 < 16$), sixteen jumps to the 4-halving band, and seventeen stays there.',
              'So, the cliff is at $n = 16 = 2^4$: one more key at fifteen costs nothing (the same four-halving ladder), the sixteenth key forces a fifth halving rung.',
              'Check the lower bound\'s agreement: the outcome census gives $n + 1 = 16, 17, 18$ leaves — $\\lg 16 = 4 \\to 4$ levels forced at fifteen; $\\lg 17 \\approx 4.09 \\to 5$ forced at sixteen and seventeen — the floor and the ceiling step together.',
              'Hence 4, 5, 5 — and the examiner\'s favorite parking spots are exactly the two sides of a power of two.',
            ],
            answer: '4 at n = 15, 5 at n = 16, 5 at n = 17 — the ceiling steps at the power of two, and the outcome floor steps with it.',
          },
          {
            q: 'A classmate claims binary search on a million sorted keys needs about twenty looks "because lg 10⁶ ≈ 20". Make the claim exact and connect it to the halving quartet.',
            solution: [
              'Split, the exact price: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ — the "about" hides a floor and a plus-one.',
              'Now, where each part comes from: the $\\lfloor \\lg n \\rfloor$ counts the halvings needed to cut a million cells down to one (the range halves 10⁶ → 5·10⁵ → … → 1), and the $+1$ pays the final look that inspects the last surviving cell.',
              'So, the quartet is the same theorem at four registers: $16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$ — the classmate\'s "about twenty" is the quartet\'s third entry.',
              'Check the growth honesty: a thousandfold bigger register (10⁶ → 10⁹) adds ten looks, not a thousand — the logarithm\'s signature, priced exactly by the +10 from twenty to thirty.',
              'Hence the exact claim: twenty looks at the million, ⌊lg n⌋ + 1 always, the halving quartet as the theorem\'s receipt.',
            ],
            answer: '⌊lg 10⁶⌋ + 1 = 19 + 1 = 20 exactly — the quartet\'s third row, with the +1 paying the final cell\'s look.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the failed hunt for 50 on [12, 28, 33, 47, 55, 91], and state exactly where absence becomes PROVEN rather than suspected.',
            solution: [
              'Split: the range opens at $[0, 5]$; mid $= 2$, $\\text{reg}[2] = 33 < 50$ — the left half dies lawfully (sortedness), $\\text{lo} = 3$.',
              'Now, the range $[3, 5]$; mid $= 4$, $\\text{reg}[4] = 55 > 50$ — the right half dies, $\\text{hi} = 3$.',
              'So, the range $[3, 3]$; mid $= 3$, $\\text{reg}[3] = 47 < 50$ — the left half dies, $\\text{lo} = 4$.',
              'Check the exit: now $\\text{lo} = 4 > \\text{hi} = 3$ — the range is EMPTY. Absence is proven exactly here: by the invariant, if 50 were present it would sit in $[\\text{lo}, \\text{hi}]$, and that range holds nothing. Before this moment absence was only suspected — the method could not know whether a fifth cell still hid the key.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (3, 47)$, three looks — the ceiling price — and the exit test, not any comparison\'s failure, is what certifies absence.',
            ],
            answer: '(2, 33) → (4, 55) → (3, 47), then lo = 4 > hi = 3 empties the range — absence proven by the empty range at the 3-look ceiling.',
            figures: [
              {
                caption: 'The failed hunt for 50 drawn as the range emptying: three lawful discards squeeze [lo, hi] from [0, 5] to nothing, and the exit test lo > hi is where absence becomes a proof.',
                svg: alg33AbsentKeySvg(),
              },
            ],
          },
          {
            q: 'The register [12, 28, 33, 47, 55, 91] is hunted with the CEILING mid convention, mid = ⌈(lo+hi)/2⌉. Walk the hunt for 33 and for 55, and count looks. What changes?',
            solution: [
              'Split, hunt 33: the range $[0, 5]$; mid $= \\lceil 2.5 \\rceil = 3$, $\\text{reg}[3] = 47 > 33$ — $\\text{hi} = 2$. Range $[0, 2]$; mid $= \\lceil 1 \\rceil = 1$, $\\text{reg}[1] = 28 < 33$ — $\\text{lo} = 2$. Range $[2, 2]$; mid $= 2$, $\\text{reg}[2] = 33$ — found on look 3.',
              'Now, hunt 55 under the same convention: mid $= 3$, $\\text{reg}[3] = 47 < 55$ — $\\text{lo} = 4$. Range $[4, 5]$; mid $= \\lceil 4.5 \\rceil = 5$, $\\text{reg}[5] = 91 > 55$ — $\\text{hi} = 4$. Range $[4, 4]$; mid $= 4$ — found on look 3.',
              'So, both hunts pay 3 looks — and under the FLOOR convention both also pay 3 ((2,33)→(0,12)→(1,28) for 28\'s neighbor… but for 33 itself the floor walk is (2, 33) — ONE look: the floor\'s first mid IS 33\'s cell).',
              'Check the honest comparison: the convention changes WHICH cells are probed (the ceiling\'s first look is 47, the floor\'s is 33) and re-distributes the luck — 33 pays 3 under ceiling-mid but 1 under floor-mid — while the CEILING of the worst case stays $\\lfloor \\lg 6 \\rfloor + 1 = 3$ under both.',
              'Hence the two lessons: the convention re-shuffles the walk ledger cell by cell (and the census\'s lucky rows move with it), but the worst-case class is convention-proof — the halving does the pricing, the rounding only picks the branches.',
            ],
            answer: 'Hunt 33: 3 looks (mid 3, 1, 2); hunt 55: 3 looks (mid 3, 5, 4) — the convention moves the probes and the luck, never the ⌊lg 6⌋ + 1 = 3 worst case.',
          },
          {
            q: 'Prove the maintenance leg honestly: on a sorted register, if reg[mid] < k then no index below mid can hold k. Then show the same discard on an UNSORTED register and name what breaks.',
            solution: [
              'Split, the sorted proof: suppose the register is ascending and $\\text{reg}[\\text{mid}] < k$. For any $i < \\text{mid}$, sortedness gives $\\text{reg}[i] \\le \\text{reg}[\\text{mid}] < k$ — so $\\text{reg}[i] \\ne k$: the whole left side is provably empty of the key, and discarding it loses nothing.',
              'Now, the unsorted counterexample: take chapter 1\'s witness order $[47, 33, 91, 28, 55, 12]$ and hunt 28 with the same loop. First look: mid $= 2$, $\\text{reg}[2] = 91 > 28$ — the loop discards the right half ($\\text{hi} = 1$).',
              'So, the discard just threw away indices 2 through 5 — and 28 sits at index 3, inside the discarded half. The method will report ABSENT for a key that is present.',
              'Check what broke: with no sortedness, $\\text{reg}[i] \\le \\text{reg}[\\text{mid}]$ is FALSE in general ($\\text{reg}[3] = 28 < \\text{reg}[2] = 91$ here), so the discarded half is not provably empty — the invariant\'s maintenance leg has no proof and the loop\'s absences become lies.',
              'Hence the dependency chain: sortedness → lawful discard → invariant maintenance → honest absence certificates — and that is why the sort\'s $\\Theta(n \\lg n)$ rent is paid before the first look.',
            ],
            answer: 'Sortedness gives reg[i] ≤ reg[mid] < k for every i < mid — the discard loses nothing; on the witness register the same discard throws away the key itself and the absence report becomes a lie.',
          },
          {
            q: 'Price the decision-tree floor for n = 15 and n = 16 keys, and state for each whether binary search\'s ceiling sits exactly on the floor, one above it, or strictly above it.',
            solution: [
              'Split, the floor: fifteen keys give $n + 1 = 16$ outcomes, and $\\lg 16 = 4$ exactly — the bound forces $\\lceil 4 \\rceil = 4$ comparison levels in the worst case.',
              'Now, the ceiling: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$ — binary search pays at most four looks, ON the floor.',
              'So, sixteen keys: $n + 1 = 17$ outcomes, $\\lg 17 \\approx 4.087$ — the bound forces $\\lceil 4.087 \\rceil = 5$ levels.',
              'Check the ceiling there: $\\lfloor \\lg 16 \\rfloor + 1 = 5$ — on the floor again.',
              'Hence the seat\'s closing claim verified at both registers: the bound $\\lceil \\lg(n+1) \\rceil$ and the ceiling $\\lfloor \\lg n \\rfloor + 1$ coincide at $n = 15$ and $n = 16$ — the pair differ by at most one look everywhere, and on the powers-of-two borders they touch exactly.',
            ],
            answer: 'n = 15: floor lg 16 = 4 forced, ceiling 4 — exact; n = 16: floor ⌈lg 17⌉ = 5 forced, ceiling 5 — exact.',
          },
          {
            q: 'A colleague proposes hunting a register of n keys by probing QUARTERS: compare against the element at n/4, then narrow to a quarter. Price the recurrence and compare classes with binary search. Is the quarter-probe better?',
            solution: [
              'Split, the recurrence: one comparison (the quarter probe) followed by ONE recursive call on a register of size $n/4$ — $T(n) = T(n/4) + c$ with $T(1) = 1$ (read honestly, the probe count per level is what the recurrence prices; the constant may differ but stays bounded).',
              'Now, the master\'s pricing: $a = 1$, $b = 4$, so the watershed is $n^{\\lg 1} = 1$ and $f = \\Theta(1)$ — case 2 again, verdict $\\Theta(\\lg n)$: the same class.',
              'So, the exact bill: $T(n) = \\lfloor \\log_4 n \\rfloor + 1$ — at $n = 10^6$, $\\log_4 10^6 = \\lg 10^6 / \\lg 4 \\approx 19.93 / 2 = 9.97$, so ten probes against binary search\'s twenty.',
              'Check the catch honestly: the quarter probe only NARROWS to a quarter if the comparison tells which quarter the key sits in — but a single three-way comparison (below / equal / above n/4) cannot separate quarters 2, 3, 4 from each other. The lawful version needs the probe PLUS a second comparison (against n/2) to pick the quarter — that is $T(n) = T(n/4) + 2$, still $\\Theta(\\lg n)$ with bill $\\approx 2 \\lg n / 2 = \\lg n$ — the same twenty looks at the million, and a WORSE constant on small registers.',
              'Hence the verdict: quarter-probing is either binary search\'s class with the same bill (when the narrowing is made lawful) or a lucky-guess method that breaks the comparison contract (when it is not) — the halving is not an implementation habit but the floor the outcome census forces.',
            ],
            answer: 'T(n) = T(n/4) + Θ(1) = Θ(lg n) — the same class; made lawful it needs two comparisons per level and bills the same lg n — the floor, not the fan, decides.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The audit question: for which keys k is the floor-convention hunt on [12, 28, 33, 47, 55, 91] a two-look hunt? Census every cell honestly and derive the pattern.',
            solution: [
              'Split, the first look: every hunt opens at $(2, 33)$. If $k = 33$ — found on look 1, the register\'s one-look hunt.',
              'Now, the left branch ($k < 33$): the range $[0, 1]$, mid $= \\lfloor 0.5 \\rfloor = 0$, $\\text{reg}[0] = 12$. So $k = 12$ hits on look 2; $k = 28$ needs look 3 at $(1, 28)$.',
              'So, the right branch ($k > 33$): the range $[3, 5]$, mid $= 4$, $\\text{reg}[4] = 55$. So $k = 55$ hits on look 2; $k = 47$ and $k = 91$ need look 3 ($(3, 47)$ and $(5, 91)$).',
              'Check the census: one-look hunts: {33}; two-look hunts: {12, 55}; three-look hunts: {28, 47, 91} plus every absent key — and the pattern is honest: the two-look keys are exactly the SECONDS of their sub-ranges (the cells the second mid lands on), one per side.',
              'Hence the audit: exactly two of the six keys are two-look hunts — 12 and 55 — the rest of the register pays the ceiling, and the two-look set is fixed by where the second mid lands, not by the keys\' values.',
            ],
            answer: 'k = 12 and k = 55 are the two-look hunts (each the second mid of its branch); 33 is the one-look hunt; 28, 47, 91 and all absent keys pay 3.',
          },
          {
            q: 'A register holds n = $2^k$ keys. Derive the exact expected position-count formula for the number of keys found at each look d (d = 1, 2, …, k+1), verify Σ of the counts = n, and read what the distribution says about the "lucky" hunts.',
            solution: [
              'Split, the structure: the decision tree of binary search on $2^k$ keys is a FULL binary tree of $2^{k+1} - 1$ nodes — the mid cells — with $2^k$ leaves holding the absent verdicts.',
              'Now, the level census: look $d$ probes the cells at depth $d - 1$ — there are $2^{d-1}$ of them — so exactly $2^{d-1}$ keys are found on look $d$, for $d = 1, \\dots, k$.',
              'So, the last level: depth $k$ (look $k+1$) holds the remaining $2^k - (2^k - 1) = 1$ key — the deepest cell of the full tree. Check: $1 + 2 + 4 + \\cdots + 2^{k-1} + 1 = (2^k - 1) + 1 = 2^k = n$ ✓.',
              'Check the register instance: at $n = 16$ ($k = 4$): one key on look 1, two on look 2, four on look 3, eight on look 4, one on look 5 — the 16-key census, and the walk ledger\'s six-key version (1 at look 1 — 33; 2 at look 2 — 12 and 55; 3 at look 3 — the rest) is this formula squeezed by $n = 6$\'s partial tree.',
              'Hence the honest reading of "luck": the lucky two-look hunts of the ledger are not accidents of the keys\' values — they are the fixed $2^{d-1}$ seats the tree hands out at depth $d-1$; half the keys sit at the bottom level and pay the full ceiling, and the luck is arithmetic, not chance.',
            ],
            answer: '2ᵈ⁻¹ keys are found on look d (d = 1..k), one on look k+1; the counts sum to 2ᵏ — the "lucky" hunts are the tree\'s fixed shallow seats, not value accidents.',
          },
          {
            q: 'The design question: a database index holds 10⁹ sorted keys and answers 10⁶ hunts per second. Compare the per-hunt bill of binary search against a linear scan in looks and in seconds at 10⁸ looks/second, then state what the index\'s sortedness is buying.',
            solution: [
              'Split, the search bill: binary search pays $\\lfloor \\lg 10^9 \\rfloor + 1 = 29 + 1 = 30$ looks per hunt — the quartet\'s last row; the linear scan pays up to $10^9$.',
              'Now, the wall-clock: at $10^8$ looks per second, thirty looks cost $3 \\times 10^{-7}$ seconds — a third of a microsecond per hunt — while a linear scan\'s full walk costs ten seconds.',
              'So, the throughput: binary search sustains $10^6$ hunts in $0.3$ seconds of look-work; the linear scan needs $10^{13}$ seconds of look-work for the same load — about 317,000 years.',
              'Check the rent honestly: the index\'s sortedness was bought once at the sort\'s $\\Theta(n \\lg n)$ — roughly $10^9 \\times 30 \\approx 3 \\times 10^{10}$ comparisons at build time — and every hunt after that rents the sorted order for thirty looks; amortized over $10^6$ hunts per second, the rent is invisible.',
              'Hence the design verdict: the sortedness is the asset — it converts the lawful-discard precondition into thirty-look hunts; the build-time sort is the one-time payment, the hunts are the dividend, and the class gap ($\\Theta(\\lg n)$ against $\\Theta(n)$) is the whole business model of the database index.',
            ],
            answer: '30 looks (0.3 µs) against up to 10⁹ looks (10 s); the sortedness — bought once at Θ(n lg n) — is what licenses the 30-look hunts that make 10⁶ hunts/second possible.',
          },
          {
            q: 'Prove the closing claim of the seat: for every n ≥ 1, ⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 — the ceiling and the floor of comparison search never drift more than one look apart.',
            solution: [
              'Split, the left inequality: the outcome tree needs $n + 1$ leaves, so any comparison method pays $\\lceil \\lg(n+1) \\rceil$; binary search is A comparison method, so its ceiling must be at least the floor: $\\lceil \\lg(n+1) \\rceil \\le \\lfloor \\lg n \\rfloor + 1$.',
              'Now, the right inequality: $n < n + 1 \\Rightarrow \\lg n < \\lg(n+1) \\Rightarrow \\lfloor \\lg n \\rfloor \\le \\lceil \\lg(n+1) \\rceil$ … wait — read the directions honestly: $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg n \\rceil + 1$, and $\\lceil \\lg n \\rceil \\le \\lceil \\lg(n+1) \\rceil$ since lg is increasing — so $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg(n+1) \\rceil + 1$.',
              'So, both sides hold: the ceiling $\\lfloor \\lg n \\rfloor + 1$ sits at the floor $\\lceil \\lg(n+1) \\rceil$ or exactly one above it — there is no room for a third position.',
              'Check the pins: $n = 6$: bound $\\lg 7 \\approx 2.807 \\to \\lceil \\rceil = 3$, ceiling 3 — gap 0; $n = 2^{k}$: bound $\\lceil \\lg(2^k + 1) \\rceil = k + 1$, ceiling $k + 1$ — gap 0; $n = 2^k - 1$: bound $\\lceil \\lg 2^k \\rceil = k$, ceiling $k$ — gap 0. The gap of one appears only where the outcome census rounds up past the key census — and even there the pair is within one look.',
              'Hence the theorem: the search\'s ceiling is optimal up to at most one comparison — the halving walk is not merely A method but the method, and the seat\'s whole ledger is the optimality proof made walkable.',
            ],
            answer: '⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 (any method is a comparison method, bound first) and ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 (monotonicity of lg) — the pair touch or differ by one at every register.',
          },
        ],
      },
    ],
  },
]
