
// ---------------------------------------------------------------------------
// seat 33 part part-alg33-a.ts
// ---------------------------------------------------------------------------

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
    text: 'The smallest divide-and-conquer: one subproblem, a constant combine',
  },
  {
    kind: 'para',
    text: 'Play a guessing game. A friend picks a number from 1 to 100. You guess the middle: 50. "Too high," says your friend. Half the numbers just died. Guess the middle of what is left. Half dies again. You will land on the number in a handful of guesses. Computers play this exact game when they hunt for things. The game\'s official name is **binary search** — a method that finds a key in a sorted register by discarding half of what remains at every look. A register is just a numbered list, like boxes in a row. Seats 3.1 and 3.2 priced the full frame — $a$ subproblems of size $n/b$ plus a combine $f(n)$ — and taught three instruments for reading its bill. Binary search is the cheapest member of that family. Its recurrence is the frame with everything stripped away — one subproblem ($a = 1$), a constant combine ($f(n) = 1$, the bookkeeping of the discard), nothing left but the halving. Chapter 1 hunted a key across the unsorted witness register [47, 33, 91, 28, 55, 12] and paid linearly. Chapter 2 banked the halving census that prices a *sorted* hunt. This seat joins them: the hunt becomes a recurrence, the recurrence becomes a verdict, and the verdict becomes a proof that almost nothing can do better.',
  },
  {
    kind: 'para',
    text: 'Our register for this seat is the same six keys, now sorted: $[12, 28, 33, 47, 55, 91]$. Picture six boxes in a row, smallest number first, each with its index painted on the door. Sorting is the price of admission. Every law in this seat leans on it, and the invariant section will name exactly where. The question the seat answers is the one chapter 2 left hanging. The halving quartet promised $\\lfloor \\lg n \\rfloor + 1$ probes for a sorted hunt ($16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$). A promise is not a proof. This seat turns the promise into a theorem with three legs — a recurrence solved by the master method, a walk ledger checked look by look, and a lower bound no comparison-based method can dodge.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The minimal recurrence (banked, the pins engine)',
    text: 'Binary search on a register of $n$ keys performs **one** comparison against the middle key, then recurses on **one** half of size $\\lfloor n/2 \\rfloor$ (the discarded half costs nothing — the discard is two index writes). The recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$ — the unit register is answered by its single comparison. In the frame\'s dress: $a = 1$, $b = 2$, $f(n) = 1$. In five-year-old words: look in the middle box once. That one look is the $+1$. Then jump into the half that could still hide the key, and play the same game there. Keep jumping until one box is left. A one-box register answers in a single look.',
  },
  {
    kind: 'equation',
    latex: 'T(n) = T(n/2) + 1, \\qquad T(1) = 1 \\;\\; \\Longrightarrow \\;\\; T(n) = \\lfloor \\lg n \\rfloor + 1',
    note: 'This is the exact closed form on the floor-halving convention. Unroll the recurrence and watch: T(n) = T(n/2) + 1 = T(n/4) + 2 = … = T(1) + ⌊lg n⌋. Every halving adds one look. The halvings needed to reach a one-box register are exactly ⌊lg n⌋.',
  },
  {
    kind: 'para',
    text: 'The master method of seat 3.2 can price this recurrence with no unrolling at all. The pricing is worth watching, because both boundary parameters sit at their extremes. Here $a = 1$ and $b = 2$. So the watershed is $n^{\\lg a} = n^{\\lg 1} = n^0 = 1$ — a flat line, one leaf in the whole bank. The leaf bank holds one leaf costing $T(1) = 1$. The combine $f(n) = 1 = \\Theta(n^{\\lg a})$ rides *exactly on the watershed* — like a coin balanced on a knife edge. That knife edge is the master method\'s **case 2** — the ridge where the per-level work is constant and the level count logarithmic. Its verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(1 \\cdot \\lg n) = \\Theta(\\lg n)$. Two instruments agree. The unrolled closed form names the logarithmic class, and so does the case-2 ridge. The quartet is their joint receipt. At the billion-key register the bill is thirty looks. A linear scan of the same register pays a billion looks. Thirty against a billion — that is the whole bargain.',
  },
  {
    kind: 'table',
    caption: 'The minimal recurrence\'s exact bill at the powers of two. Each halving adds exactly one look, and the closed form ⌊lg n⌋ + 1 matches the unrolled recurrence at every register.',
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
    title: 'Illustration 1. Price the hunt at the four quartet registers',
    steps: [
      'Take the closed form, already unrolled: $T(n) = \\lfloor \\lg n \\rfloor + 1$ on the floor-halving convention. The pins engine walks it at every register.',
      'Now, the quartet, register by register. At $n = 16$ the bill is $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$. At $n = 1{,}000$ it is $\\lfloor 9.97 \\rfloor + 1 = 10$. At $n = 10^6$ it is $20$. At $n = 10^9$ it is $30$.',
      'So, the engine\'s exact recurrence prices agree at every stop: $T(16) = 5$, $T(1{,}000) = 10$. The quartet of chapter 2 was this theorem in costume all along.',
      'Check the growth honesty: a millionfold larger register (from $1{,}000$ to $10^9$) buys exactly twenty more looks. That is the logarithm\'s signature move. The census table of chapter 2 priced the same one.',
      'Hence the verdict: the sorted hunt is $\\Theta(\\lg n)$, priced exactly by $\\lfloor \\lg n \\rfloor + 1$ and confirmed by the master method\'s case-2 ridge. One subproblem, a constant combine, nothing left to price.',
    ],
    answer: 'T(16) = 5, T(1,000) = 10, T(10⁶) = 20, T(10⁹) = 30 — the quartet, exact on the closed form.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What "minimal" buys and what it costs',
    text: 'The recurrence is minimal because the frame\'s two expensive parts are gone. The fan-out $a = 1$ leaves no leaf bank to dominate — seat 3.2\'s 496 audit was the $a = 4$ warning. The combine $f(n) = 1$ leaves no per-level ledger — mergesort\'s rows stayed flat at 16. What remains is the depth itself, and the depth is the whole bill. Why is the depth $\\lg n$? Because halving is the *fastest lawful shrink* a comparison can buy. Every look cuts the range in two, and nothing lawful cuts it faster. The cost of minimality is the precondition: the register must be sorted. That **presort** — the sorting done before the first look — costs $\\Theta(n \\lg n)$ (chapter 4\'s census), and it is never worth paying for a single hunt. Binary search pays off when the sorted order is already there — a dictionary, a database index, a phone book. It also pays off when the same register will be hunted many times, so the sort\'s bill amortizes across the hunts. Think of it this way: the halving is the engine, and the sort is the fuel you buy once.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-alg33-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 — part B: the middle third  */
/*  (the walk ledger on the six-key register, the decision tree read,  */
/*  and the loop invariant with its three legs).                       */
/* ------------------------------------------------------------------ */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The walk ledger: every hunt priced, look by look',
  },
  {
    kind: 'para',
    text: 'A class verdict is a ceiling, not a census. It says no hunt ever needs more than three looks. It does not say what each hunt actually pays. So let us watch the hunts themselves, one look at a time. The engine below runs the loop exactly as the pseudocode will. The **live range** $[\\text{lo}, \\text{hi}]$ — the cells that could still hide the key — starts at $[0, 5]$. Each look reads the middle $\\text{mid} = \\lfloor (\\text{lo} + \\text{hi})/2 \\rfloor$, compares, and throws away the half that cannot hold the key. Five hunts cover the register\'s whole character: three pay the full ceiling, one lucky hunt pays two, and one failed hunt pays the ceiling anyway.',
  },
  {
    kind: 'table',
    caption: 'The five-hunt census on [12, 28, 33, 47, 55, 91] — the engine\'s own walks. Every hunt begins at index 2 (33), the register\'s middle. Hunting 91, 28 and 47 pays the full three-look ceiling. Hunting 12 lands in two. The absent key 50 pays three before the range empties.',
    head: ['hunt', 'the engine\'s walk (index, value)', 'looks', 'the story'],
    rows: [
      ['91', '(2, 33) → (4, 55) → (5, 91)', '3', 'always rightward — the ceiling, paid to reach the last key'],
      ['28', '(2, 33) → (0, 12) → (1, 28)', '3', 'left, then right — the ceiling, paid to sit between two probes'],
      ['47', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, then left — the ceiling, paid from the other side'],
      ['12', '(2, 33) → (0, 12)', '2', 'left, immediate hit — one lucky look under the ceiling'],
      ['50 (absent)', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, left, squeezed out — failure pays the ceiling too'],
    ],
  },
  {
    kind: 'para',
    text: 'Three facts in the ledger deserve a slow read. First, **the shared first look**. Every walk on this register — all five — opens at index 2, the value 33. Why? $\\lfloor (0+5)/2 \\rfloor = 2$, and the middle of a six-key register is its third key. The first probe is not a guess. It is the register\'s center of comparison, and every possible outcome branches from it. Second, **the ceiling is ordinary**. Four of the five hunts pay the full three looks. The one that does not — hunting 12 — got lucky. The key sat exactly where the second probe landed. Luck lowers the bill below the ceiling. Nothing raises it above. Third, **failure is not cheaper than success**. Hunting the absent 50 walks (2, 33) → (4, 55) → (3, 47) — the same three looks as hunting 47. Then the range squeezes empty ($\\text{lo} = 4 > \\text{hi} = 3$). The method cannot know the key is absent until it has cornered the range to a single cell and looked there. Absence is discovered at full price.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read the census against the ceiling',
    steps: [
      'Take the ceiling formula: $\\lfloor \\lg 6 \\rfloor + 1 = 2 + 1 = 3$. No hunt on six keys can be forced past three looks.',
      'Now, the census column: hunting 91, 28 and 47 each pay exactly 3. The ceiling is not a bound they approach. It is a bill they pay.',
      'So, hunting 12 pays 2 — one under the ceiling, the only lucky hit in the census. The register has no two-look hunt on its right side. Why? 33\'s branch always needs a third look to separate 55 from 91.',
      'Check the failed hunt: the absent 50 also pays 3. Its walk is *identical* to hunt-47\'s until the last comparison. There 47 hits, and 50 squeezes the range empty.',
      'Hence the honest reading: on six keys the method prices 2 or 3 looks and nothing else. The ceiling $\\lfloor \\lg n \\rfloor + 1$ is exact for the worst case. And the census shows the worst case is most of the cases.',
    ],
    answer: 'Five hunts: three at the 3-look ceiling, one lucky 2, one failed 3 — the ceiling exact, the worst case ordinary.',
  },
  {
    kind: 'para',
    text: 'The census table prices the walks in numbers. The ladder below shows them in space. Shapes are easier to trust when you can see the range die. Hunting 47 walks the register three times. Each row of the ladder is the loop\'s state between looks: the live cells bright, the dead cells faded, the probe cell white with the blue ring of the mid write. Read it once slowly. All three legs of the invariant are on the page at once. Row one is initialization — the full range. Each discard is maintenance — sortedness emptying the half. Row three is termination — a one-cell range, the key found or the hunt one look from proven absence.',
  },
  {
    kind: 'figure',
    caption: 'The live-range ladder hunting 47. Look 1 probes index 2 (33) — 33 < 47, so the left half dies. Look 2 probes index 4 (55) — 55 > 47, so the right half dies. Look 3 probes index 3 and finds 47. The live range halves 6 → 3 → 1, one look per halving, the ceiling ⌊lg 6⌋ + 1 = 3 kept exactly.',
    svg: alg33LiveRangeSvg(),
  },
  {
    kind: 'para',
    text: 'Two readings of the ladder are worth carrying into any exam trace you write by hand. First, **the faded cells stay dead forever**. Once the left half dies on look 1, no later look ever re-enters it. The discard is permanent. That is exactly what the invariant\'s maintenance leg certifies: the key, if present, was never there. A trace that re-widens the range is a trace with a bug. The ladder\'s one-way narrowing is the picture of the honest run. Second, **the mid cell is spent**. Index 2 is probed on look 1 and never again. The $\\pm 1$ writes cut mid out of both survivors. That is what makes the range strictly smaller, and it is what lets the loop stop. Now count the bright cells per row: six, three, one. That is the halving census riding the register — one look per halving. The third look lands on a one-cell range, where the method either hits or certifies absence. That is the whole method: three rows, three looks, nothing wasted.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where examinations land on this table',
    text: 'The GATE and UGC NET repeats are direct: given a sorted register and a key, trace the probes. The answer is always the mid sequence $\\lfloor (\\text{lo}+\\text{hi})/2 \\rfloor$. The classic slip is rounding the middle *up*. The $\\lceil \\, \\rceil$ convention probes a different tree, and on some registers a different count — so state your convention. The second repeat is the ceiling arithmetic: $\\lfloor \\lg n \\rfloor + 1$ prices 4 at n = 15, 5 at n = 16, and 5 at n = 17. The ceiling does not move smoothly. It jumps *when n crosses a power of two*. Examiners park keys on both sides of that cliff.',
  },
  {
    kind: 'heading',
    text: 'The invariant: what makes the discard lawful',
  },
  {
    kind: 'para',
    text: 'The walks are the method\'s behavior. The invariant is its *proof of honesty*. One sentence carries it: **if the key is in the register at all, it lies in the live range $[\\text{lo}, \\text{hi}]$.** Everything else — the halving, the discard, the termination — is bookkeeping done in the shadow of that sentence. This kind of sentence has a name: a **loop invariant**, a claim that stays true at the top of every turn of the loop. Read it once more. It is a promise the loop keeps to itself. Chapter 1\'s correctness reasoning already taught the three legs every invariant must stand on. Here they are, named for this loop.',
  },
  {
    kind: 'derivation',
    title: 'The three legs of the live-range invariant',
    statement:
      'Claim: at the top of every loop iteration, if the hunted key $k$ is present in the register, then $\\text{reg}[\\text{lo}] \\le k \\le \\text{reg}[\\text{hi}]$ — the live range holds the key. The loop terminates with either $\\text{reg}[\\text{mid}] = k$ (found) or an empty range (proven absent).',
    steps: [
      {
        label: 'Initialization holds',
        formula: '\\text{lo} = 0, \\; \\text{hi} = n - 1 \\; \\Rightarrow \\; [\\text{lo}, \\text{hi}] = [0, n-1] = \\text{the whole register}',
        explanation:
          'The full range holds the key trivially, if the key is present at all. There is nowhere else for it to be. So the invariant starts true before any look. Starting true is what initialization demands.',
      },
      {
        label: 'Maintenance preserves it',
        formula: '\\text{reg[mid]} < k \\; \\Rightarrow \\; k \\in [\\text{mid}+1, \\text{hi}]; \\quad \\text{reg[mid]} > k \\; \\Rightarrow \\; k \\in [\\text{lo}, \\text{mid}-1]',
        explanation:
          'This is where sorting pays its rent. If the middle value is below the key, every element LEFT of mid is below it too. The register is sorted, so indices below mid cannot hold k. Throwing them away throws away nothing that could hold the key. The discard is lawful *only because* the register is sorted. On the unsorted witness register of chapter 1, the same discard would be a gamble — which is why that chapter hunted linearly. Set lo = mid + 1 (or hi = mid − 1), and the invariant stands again on the smaller range.',
      },
      {
        label: 'Termination lands the claim',
        formula: '\\text{hi} - \\text{lo} \\text{ halves each look} \\; \\Rightarrow \\; \\text{the range empties in } \\lfloor \\lg n \\rfloor + 1 \\text{ looks at most}',
        explanation:
          'Each look halves the range. A range of m cells becomes ⌊m/2⌋ cells — mid is cut out along with the dead half. A halving range reaches zero in ⌊lg n⌋ + 1 steps. That is the halving census again. So termination arrives with reg[mid] = k (found, at some look) or lo > hi (the range is empty). By the invariant, no position could have held the key — absence is PROVEN, not guessed.',
      },
    ],
    result:
      'The invariant makes binary search\'s speed lawful. Each look discards half the register *because sorting guarantees the discarded half is empty of the key*. Without sortedness, the discard is a coin flip. With it, the method is a proof machine. It erases half the search space per comparison and certifies absence at the ceiling price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The off-by-one cliff the invariant polices',
    text: 'The discard writes are where binary search implementations die. Write $\\text{lo} = \\text{mid}$ instead of $\\text{mid} + 1$, and a two-cell range $[\\text{lo}, \\text{lo}+1]$ whose middle IS lo discards nothing. The loop spins forever. It is like a music player stuck on the same note — nothing moves. The invariant stays true, but progress stops. The mid+1 / mid−1 writes are what make the range STRICTLY smaller — mid itself is excluded from both survivors. And the empty-range test lo > hi is what lets the loop certify absence. The walk ledger\'s failed hunt shows the writes at work. After (3, 47) with 47 < 50, the write lo = mid + 1 = 4 empties the range against hi = 3, and the loop exits. It lands one step past the last real cell — exactly where an off-by-one bug would walk off the register.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-alg33-c.ts
// ---------------------------------------------------------------------------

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
    text: 'A ceiling proved for one method leaves a question open. Is the ceiling the *method\'s* fault, or the *problem\'s* price? The decision-tree argument answers. It is the chapter\'s first meeting with an impossibility that no cleverness dodges. Every comparison-based search method learns the register in only one way: by asking "is the key below, equal to, or above this element?". Such a method traces a path through a **decision tree** — a tree whose inner nodes are questions and whose leaves are answers. On a register of $n$ sorted keys, the answers are the $n$ positions plus the absent verdict: $n + 1$ outcomes. Each outcome needs its own leaf. One leaf cannot answer two outcomes, or the method would lie somewhere. Can you spot the lie? A leaf that says yes to two different keys cannot be right for both. A tree with at least $n + 1$ leaves has height at least $\\lg(n+1)$ — the full-tree law\'s other half, the leaf count forcing the depth. So *some* input drives any such method through at least $\\lceil \\lg(n+1) \\rceil$ comparisons.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The comparison floor (banked, CLRS 12.2 spirit)',
    text: 'Any comparison-based search among $n$ sorted keys pays at least $\\lceil \\lg(n+1) \\rceil$ comparisons in the worst case. Binary search pays at most $\\lfloor \\lg n \\rfloor + 1$. The two differ by at most one look at every register. Check it: at $n = 6$ the bound is $\\lg 7 \\approx 2.807 \\to 3$ levels forced, ceiling 3 — exact. At $n = 16$ the bound is $\\lg 17 \\approx 4.09 \\to 5$ forced, ceiling 5 — exact. In five-year-old words: seven possible answers need a tree with seven answer-leaves, and seven leaves need three rows of questions. The hunt for a comparison-based method asymptotically better than binary search is over before it starts. The floor and the ceiling already touch.',
  },
  {
    kind: 'para',
    text: 'The drawing below turns the counting argument into a picture. It is worth a full paragraph of stare, because every claim of the bound is visible in it. The root is the shared first look. Every hunt on this register, successful or failed, opens at index 2 and asks the same question. The tree that branches from it has one node per possible probe and one leaf per possible ANSWER. The leaves are not stops on the way. They are verdicts the method must be able to hand down. There are seven of them: the key sits at one of six cells, or it does not exist in the register at all. A tree with seven leaves needs height at least $\\lg 7 \\approx 2.807$. Height must be a whole number of comparison levels. So three levels are forced, no method escapes them, and binary search\'s three-look ceiling lands exactly on the floor.',
  },
  {
    kind: 'figure',
    caption: 'The decision tree of the six-key register. The root look 1 compares against 33 (every hunt shares it). The two look-2 nodes compare against 12 and 55. The three look-3 nodes compare against 28, 47 and 91 on the surviving paths. The k < 12 branch empties its range after look 2 and takes its absent verdict there. Seven verdict leaves serve the seven outcomes — six positions plus the absent verdict. The height is 3, and lg 7 ≈ 2.807 forces all three comparison levels on the deepest paths.',
    svg: alg33DecisionTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree against the walk ledger, and the two artifacts lock together. The root-to-leaf paths ARE the walks. The walk (2, 33) → (4, 55) → (5, 91) is the rightmost inner path, ending in the 91 leaf. The failed hunt for 50 follows the same rightward ladder until the last comparison, then drops into the ABSENT leaf. That is why failure paid the ceiling: the absent verdict lives at the deepest level of this register\'s tree, and no shortcut reaches it early. The five inner nodes are the five distinct probes the mid formula can ever issue on this register ($\\lfloor (0+5)/2 \\rfloor = 2$ first; then the middles of $[0,1]$, $[3,5]$; then the middles of $[0,0]$, $[1,1]$, $[3,3]$, $[4,5]$). The tree is the method\'s complete question bank, drawn once for all hunts. Now count the leaves against the bound. Seven leaves is the minimum the seven outcomes demand. The height is the minimum seven leaves permit. The method sits on both minima at once — the census of optimality, drawn in one figure.',
  },
  {
    kind: 'para',
    text: 'The bound\'s honesty deserves one careful paragraph. It prices *comparison-based* methods only — methods that learn the register through $<$, $=$, $>$ questions and nothing else. A register of integers admits other tricks. Interpolation search guesses the key\'s likely cell from its value and the endpoints, and on smooth data it beats the logarithm. Hashing abandons the order entirely for $\\Theta(1)$ expected hits. But each trick pays in other coin. Interpolation degrades to linear on skewed data. Hashing loses the sorted order that range queries need. The theorem\'s frame is the sorted-register contract, and inside that frame the logarithm is the law. That is why the bound appears on examinations beside the method itself. The pair *ceilings and floors touching* is the whole story of optimality, told in three symbols.',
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
    note: 'Every law of the seat is a line of this loop. The mid write is the look. The ±1 writes are the lawful discard. The exit test is termination. The sorted precondition is the invariant\'s rent. The recurrence T(n) = T(n/2) + 1 is the loop read as arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The lower-bound panel. Seven outcomes force a decision tree of at least lg 7 ≈ 2.807 height — three comparison levels. Binary search\'s three-look ceiling sits exactly on that floor. The bound is why no comparison-based successor exists.',
    svg: alg33BoundPanelSvg(),
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The method older than its proof',
    text: 'Binary search\'s walk is ancient. The inverted-scan of dictionaries and the "guess a number between 1 and 100" game are the same halving. But its *proof* is young. The first published binary search on a computer (1946, Mauchly) still lacked the loop form. And the literature\'s own honest census (Knuth\'s, in Volume 3) notes that the first correctly working version for arbitrary n appeared only in 1962. That is sixteen years of off-by-one bugs between the idea and its first correct general program. So the next time an off-by-one bug bites you, remember: you are in very good company. The invariant section\'s cliff is exactly where those sixteen years were spent. The lesson\'s moral rides on that history: the halving idea is immediate, but the *lawful* discard is engineering.',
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
        explain: 'Read the frame: a = 1, b = 2, f(n) = 1. The watershed is $n^{\\lg a} = n^0 = 1$, and f(n) = 1 = $\\Theta(1)$ = $\\Theta(n^{\\lg a})$ sits exactly on it. That is master case 2, and its verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(\\lg n)$ — option C. The unrolled closed form ⌊lg n⌋ + 1 confirms it. A is the linear family — that would need a per-key look. B misreads the constant combine as a dominant ledger. A constant f never out-prices $n^{\\lg a}$ when a = 1. D confuses the per-look cost with the total: each look costs 1, but lg n looks cost lg n. E is the a = 2 warning\'s ghost — the discarded half costs nothing, because nothing is ever scanned again.',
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
        explain: 'The engine\'s census is the ledger. For 91: (2,33)→(4,55)→(5,91). For 28: (2,33)→(0,12)→(1,28). For 47: (2,33)→(4,55)→(3,47) — three looks each. For 12: (2,33)→(0,12) — two. The absent 50 walks (2,33)→(4,55)→(3,47) — three. That is option E. A drops the +1 of ⌊lg n⌋ + 1 — the base row\'s look is real. B is backwards: the last key needs the full right-branch ladder. C is the seat\'s honest punchline inverted. Absence is discovered at full price, because the range must empty before absence is certain. D pairs the wrong hunts: 28 takes 3 (it sits between two probes), 12 takes 2 (the lucky hit).',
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
        explain: 'The invariant\'s maintenance leg leans entirely on sortedness. If reg[mid] < k, then every element at an index below mid is also < k (the register is ascending). So discarding indices below mid+1 discards only cells that provably cannot hold k. That is option B — and it is why chapter 1\'s unsorted register had to be hunted linearly. A is irrelevant: the walks on six keys (even) and the quartet\'s odd registers halve the same way. C is backwards. The discard must be lawful BEFORE presence is known, and the failed hunt for 50 discards lawfully too. D and E are convention choices. They change which cells are probed, not whether the discard is justified. The floor convention only fixes the mid sequence the census walked.',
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
        explain: 'The first mid is ⌊(0 + 5)/2⌋ = ⌊2.5⌋ = 2. Every one of the five engine walks opens at (2, 33) — option A. The first probe is a property of the RANGE, not of the key. The mid formula reads lo and hi only. C is the even-length trap: six keys have no exact center, and the floor convention parks the probe one cell left of the arithmetic middle (index 2 of 0..5). B and D describe scans, not searches. E is precisely what binary search refuses to do. The whole point of the method is that the probe sequence is key-independent until the comparisons themselves branch it.',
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
        explain: 'The decision tree\'s leaves are answers. On n sorted keys the answers are n + 1: the key sits at one of n positions, or it is absent — option C. A tree with fewer than n + 1 leaves would have to answer two outcomes identically, lying in one of them. That is why the height ≥ lg(n+1) floor is forced. A confuses method with outcome census — the linear scan is one method\'s price, not the problem\'s count. B, D and E attach the extra one to machinery (cells, levels, logs) when it belongs to the OUTCOME LIST. Absence is a distinct answer the tree must be able to give, and giving it is what the +1 pays for.',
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
            q: 'State the minimal recurrence of binary search. Name its a, b and f(n) in the frame\'s dress. Then price T at n = 1, 2, 4, 8, 16 exactly.',
            solution: [
              'Split: the method performs one comparison against the middle key, then recurses on ONE half. The recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$.',
              'Now, the frame\'s dress: $a = 1$ (one subproblem), $b = 2$ (the half), $f(n) = 1$ (the constant combine — the discard\'s two index writes).',
              'So, the unrolled bill: $T(1) = 1$; $T(2) = T(1) + 1 = 2$; $T(4) = 3$; $T(8) = 4$; $T(16) = 5$ — each halving adds exactly one look.',
              'Check the closed form: $\\lfloor \\lg n \\rfloor + 1$ at the same stops prices $1, 2, 3, 4, 5$. Exact agreement — the pins engine walked both.',
              'Hence the recurrence, its frame parameters, and the quartet — the minimal member of the family, priced to the unit.',
            ],
            answer: 'T(n) = T(n/2) + 1, T(1) = 1; a = 1, b = 2, f(n) = 1; the bill 1, 2, 3, 4, 5 at n = 1, 2, 4, 8, 16.',
            figures: [
              {
                caption: 'The minimal recurrence\'s exact bill: each halving adds one look. T(1) = 1 up to T(16) = 5, with ⌊lg n⌋ + 1 matching at every register the pins engine walked.',
                svg: alg33AbsentKeySvg(),
              },
            ],
          },
          {
            q: 'Walk the hunt for 91 on [12, 28, 33, 47, 55, 91] look by look. Write lo, hi and mid at every step. Then say why the walk pays the ceiling.',
            solution: [
              'Split: the range opens at $[0, 5]$. The first mid is $\\lfloor (0+5)/2 \\rfloor = 2$, and $\\text{reg}[2] = 33 < 91$ — the left half dies, $\\text{lo} = 3$.',
              'Now, the range is $[3, 5]$. Mid $= \\lfloor (3+5)/2 \\rfloor = 4$, and $\\text{reg}[4] = 55 < 91$ — the left half dies again, $\\text{lo} = 5$.',
              'So, the range is $[5, 5]$; mid $= 5$, and $\\text{reg}[5] = 91 = k$ — found on the third look.',
              'Check the ceiling: $\\lfloor \\lg 6 \\rfloor + 1 = 3$. The walk touched every rung of the ladder, because the key sat at the register\'s far end — past every mid on the rightward path.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (5, 91)$, three looks, the ceiling paid — the last key is the rightward ladder\'s full price.',
            ],
            answer: '(2, 33) → (4, 55) → (5, 91) with lo 0→3→5, hi 5→5→5; three looks — the ⌊lg 6⌋ + 1 = 3 ceiling.',
          },
          {
            q: 'Price the ceiling ⌊lg n⌋ + 1 at n = 15, 16 and 17. Explain why the third step moves the ceiling while the second does not.',
            solution: [
              'Split, the arithmetic: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$; $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$; $\\lfloor \\lg 17 \\rfloor + 1 = 4 + 1 = 5$.',
              'Now, the honesty: the ceiling moves when the register *crosses a power of two*. Fifteen keys still fit inside the 3-halving band ($8 \\le 15 < 16$). Sixteen jumps to the 4-halving band. Seventeen stays there.',
              'So, the cliff is at $n = 16 = 2^4$. One more key at fifteen costs nothing — the same four-halving ladder. The sixteenth key forces a fifth halving rung.',
              'Check the lower bound\'s agreement: the outcome census gives $n + 1 = 16, 17, 18$ leaves — $\\lg 16 = 4 \\to 4$ levels forced at fifteen; $\\lg 17 \\approx 4.09 \\to 5$ forced at sixteen and seventeen — the floor and the ceiling step together.',
              'Hence 4, 5, 5 — and the examiner\'s favorite parking spots are exactly the two sides of a power of two.',
            ],
            answer: '4 at n = 15, 5 at n = 16, 5 at n = 17 — the ceiling steps at the power of two, and the outcome floor steps with it.',
          },
          {
            q: 'A classmate says binary search on a million sorted keys needs about twenty looks, "because lg 10⁶ ≈ 20". Make the claim exact. Then connect it to the halving quartet.',
            solution: [
              'Split, the exact price: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$. The "about" hides a floor and a plus-one.',
              'Now, where each part comes from. The $\\lfloor \\lg n \\rfloor$ counts the halvings needed to cut a million cells down to one (the range halves 10⁶ → 5·10⁵ → … → 1). The $+1$ pays the final look that inspects the last surviving cell.',
              'So, the quartet is the same theorem at four registers: $16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$. The classmate\'s "about twenty" is the quartet\'s third entry.',
              'Check the growth honesty: a thousandfold bigger register (10⁶ → 10⁹) adds ten looks, not a thousand. That is the logarithm\'s signature, priced exactly by the +10 from twenty to thirty.',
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
            q: 'Walk the failed hunt for 50 on [12, 28, 33, 47, 55, 91]. State exactly where absence becomes PROVEN rather than suspected.',
            solution: [
              'Split: the range opens at $[0, 5]$; mid $= 2$, $\\text{reg}[2] = 33 < 50$ — the left half dies lawfully (sortedness), $\\text{lo} = 3$.',
              'Now, the range $[3, 5]$; mid $= 4$, $\\text{reg}[4] = 55 > 50$ — the right half dies, $\\text{hi} = 3$.',
              'So, the range $[3, 3]$; mid $= 3$, $\\text{reg}[3] = 47 < 50$ — the left half dies, $\\text{lo} = 4$.',
              'Check the exit: now $\\text{lo} = 4 > \\text{hi} = 3$ — the range is EMPTY. Absence is proven exactly here. By the invariant, if 50 were present it would sit in $[\\text{lo}, \\text{hi}]$, and that range holds nothing. Before this moment absence was only suspected. The method could not know whether a fifth cell still hid the key.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (3, 47)$, three looks — the ceiling price — and the exit test, not any comparison\'s failure, is what certifies absence.',
            ],
            answer: '(2, 33) → (4, 55) → (3, 47), then lo = 4 > hi = 3 empties the range — absence proven by the empty range at the 3-look ceiling.',
            figures: [
              {
                caption: 'The failed hunt for 50, drawn as the range emptying. Three lawful discards squeeze [lo, hi] from [0, 5] to nothing. The exit test lo > hi is where absence becomes a proof.',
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
              'Check the honest comparison: the convention changes WHICH cells are probed (the ceiling\'s first look is 47, the floor\'s is 33) and re-distributes the luck. 33 pays 3 under ceiling-mid but 1 under floor-mid. Yet the worst-case ceiling stays $\\lfloor \\lg 6 \\rfloor + 1 = 3$ under both.',
              'Hence the two lessons: the convention re-shuffles the walk ledger cell by cell, and the census\'s lucky rows move with it. But the worst-case class is convention-proof. The halving does the pricing; the rounding only picks the branches.',
            ],
            answer: 'Hunt 33: 3 looks (mid 3, 1, 2); hunt 55: 3 looks (mid 3, 5, 4) — the convention moves the probes and the luck, never the ⌊lg 6⌋ + 1 = 3 worst case.',
          },
          {
            q: 'Prove the maintenance leg honestly: on a sorted register, if reg[mid] < k then no index below mid can hold k. Then show the same discard on an UNSORTED register and name what breaks.',
            solution: [
              'Split, the sorted proof: suppose the register is ascending and $\\text{reg}[\\text{mid}] < k$. For any $i < \\text{mid}$, sortedness gives $\\text{reg}[i] \\le \\text{reg}[\\text{mid}] < k$ — so $\\text{reg}[i] \\ne k$. The whole left side is provably empty of the key, and discarding it loses nothing.',
              'Now, the unsorted counterexample: take chapter 1\'s witness order $[47, 33, 91, 28, 55, 12]$ and hunt 28 with the same loop. First look: mid $= 2$, $\\text{reg}[2] = 91 > 28$ — the loop discards the right half ($\\text{hi} = 1$).',
              'So, the discard just threw away indices 2 through 5 — and 28 sits at index 3, inside the discarded half. The method will report ABSENT for a key that is present.',
              'Check what broke: with no sortedness, $\\text{reg}[i] \\le \\text{reg}[\\text{mid}]$ is FALSE in general ($\\text{reg}[3] = 28 < \\text{reg}[2] = 91$ here). The discarded half is not provably empty. The invariant\'s maintenance leg has no proof, and the loop\'s absences become lies.',
              'Hence the dependency chain: sortedness → lawful discard → invariant maintenance → honest absence certificates. That is why the sort\'s $\\Theta(n \\lg n)$ rent is paid before the first look.',
            ],
            answer: 'Sortedness gives reg[i] ≤ reg[mid] < k for every i < mid — the discard loses nothing; on the witness register the same discard throws away the key itself and the absence report becomes a lie.',
          },
          {
            q: 'Price the decision-tree floor for n = 15 and n = 16 keys. For each, state whether binary search\'s ceiling sits exactly on the floor, one above it, or strictly above it.',
            solution: [
              'Split, the floor: fifteen keys give $n + 1 = 16$ outcomes, and $\\lg 16 = 4$ exactly. The bound forces $\\lceil 4 \\rceil = 4$ comparison levels in the worst case.',
              'Now, the ceiling: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$ — binary search pays at most four looks, ON the floor.',
              'So, sixteen keys: $n + 1 = 17$ outcomes, $\\lg 17 \\approx 4.087$ — the bound forces $\\lceil 4.087 \\rceil = 5$ levels.',
              'Check the ceiling there: $\\lfloor \\lg 16 \\rfloor + 1 = 5$ — on the floor again.',
              'Hence the seat\'s closing claim verified at both registers: the bound $\\lceil \\lg(n+1) \\rceil$ and the ceiling $\\lfloor \\lg n \\rfloor + 1$ coincide at $n = 15$ and $n = 16$. The pair differ by at most one look everywhere, and on the powers-of-two borders they touch exactly.',
            ],
            answer: 'n = 15: floor lg 16 = 4 forced, ceiling 4 — exact; n = 16: floor ⌈lg 17⌉ = 5 forced, ceiling 5 — exact.',
          },
          {
            q: 'A colleague proposes hunting a register of n keys by probing QUARTERS: compare against the element at n/4, then narrow to a quarter. Price the recurrence and compare classes with binary search. Is the quarter-probe better?',
            solution: [
              'Split, the recurrence: one comparison (the quarter probe), then ONE recursive call on a register of size $n/4$ — $T(n) = T(n/4) + c$ with $T(1) = 1$. Read honestly: the probe count per level is what the recurrence prices. The constant may differ but stays bounded.',
              'Now, the master\'s pricing: $a = 1$, $b = 4$, so the watershed is $n^{\\lg 1} = 1$ and $f = \\Theta(1)$ — case 2 again, verdict $\\Theta(\\lg n)$: the same class.',
              'So, the exact bill: $T(n) = \\lfloor \\log_4 n \\rfloor + 1$ — at $n = 10^6$, $\\log_4 10^6 = \\lg 10^6 / \\lg 4 \\approx 19.93 / 2 = 9.97$, so ten probes against binary search\'s twenty.',
              'Check the catch honestly: the quarter probe only NARROWS to a quarter if the comparison tells which quarter the key sits in. But a single three-way comparison (below / equal / above n/4) cannot separate quarters 2, 3, 4 from each other. The lawful version needs the probe PLUS a second comparison (against n/2) to pick the quarter. That is $T(n) = T(n/4) + 2$, still $\\Theta(\\lg n)$ with bill $\\approx 2 \\lg n / 2 = \\lg n$ — the same twenty looks at the million, and a WORSE constant on small registers.',
              'Hence the verdict: quarter-probing is either binary search\'s class with the same bill (when the narrowing is made lawful) or a lucky-guess method that breaks the comparison contract (when it is not). The halving is not an implementation habit. It is the floor the outcome census forces.',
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
              'Check the census: one-look hunts: {33}; two-look hunts: {12, 55}; three-look hunts: {28, 47, 91} plus every absent key. The pattern is honest: the two-look keys are exactly the SECONDS of their sub-ranges (the cells the second mid lands on), one per side.',
              'Hence the audit: exactly two of the six keys are two-look hunts — 12 and 55. The rest of the register pays the ceiling. The two-look set is fixed by where the second mid lands, not by the keys\' values.',
            ],
            answer: 'k = 12 and k = 55 are the two-look hunts (each the second mid of its branch); 33 is the one-look hunt; 28, 47, 91 and all absent keys pay 3.',
          },
          {
            q: 'A register holds n = $2^k$ keys. Derive the exact expected position-count formula for the number of keys found at each look d (d = 1, 2, …, k+1), verify Σ of the counts = n, and read what the distribution says about the "lucky" hunts.',
            solution: [
              'Split, the structure: the decision tree of binary search on $2^k$ keys is a FULL binary tree of $2^{k+1} - 1$ nodes — the mid cells — with $2^k$ leaves holding the absent verdicts.',
              'Now, the level census: look $d$ probes the cells at depth $d - 1$, and there are $2^{d-1}$ of them. So exactly $2^{d-1}$ keys are found on look $d$, for $d = 1, \\dots, k$.',
              'So, the last level: depth $k$ (look $k+1$) holds the remaining $2^k - (2^k - 1) = 1$ key — the deepest cell of the full tree. Check: $1 + 2 + 4 + \\cdots + 2^{k-1} + 1 = (2^k - 1) + 1 = 2^k = n$ ✓.',
              'Check the register instance: at $n = 16$ ($k = 4$): one key on look 1, two on look 2, four on look 3, eight on look 4, one on look 5 — the 16-key census. The walk ledger\'s six-key version (1 at look 1 — 33; 2 at look 2 — 12 and 55; 3 at look 3 — the rest) is this formula squeezed by $n = 6$\'s partial tree.',
              'Hence the honest reading of "luck": the lucky two-look hunts of the ledger are not accidents of the keys\' values. They are the fixed $2^{d-1}$ seats the tree hands out at depth $d-1$. Half the keys sit at the bottom level and pay the full ceiling. The luck is arithmetic, not chance.',
            ],
            answer: '2ᵈ⁻¹ keys are found on look d (d = 1..k), one on look k+1; the counts sum to 2ᵏ — the "lucky" hunts are the tree\'s fixed shallow seats, not value accidents.',
          },
          {
            q: 'The design question: a database index holds 10⁹ sorted keys and answers 10⁶ hunts per second. Compare the per-hunt bill of binary search against a linear scan, in looks and in seconds at 10⁸ looks/second. Then state what the index\'s sortedness is buying.',
            solution: [
              'Split, the search bill: binary search pays $\\lfloor \\lg 10^9 \\rfloor + 1 = 29 + 1 = 30$ looks per hunt — the quartet\'s last row. The linear scan pays up to $10^9$.',
              'Now, the wall-clock: at $10^8$ looks per second, thirty looks cost $3 \\times 10^{-7}$ seconds — a third of a microsecond per hunt. A linear scan\'s full walk costs ten seconds.',
              'So, the throughput: binary search sustains $10^6$ hunts in $0.3$ seconds of look-work. The linear scan needs $10^{13}$ seconds of look-work for the same load — about 317,000 years.',
              'Check the rent honestly: the index\'s sortedness was bought once at the sort\'s $\\Theta(n \\lg n)$ — roughly $10^9 \\times 30 \\approx 3 \\times 10^{10}$ comparisons at build time. Every hunt after that rents the sorted order for thirty looks. Amortized over $10^6$ hunts per second, the rent is invisible.',
              'Hence the design verdict: the sortedness is the asset. It converts the lawful-discard precondition into thirty-look hunts. The build-time sort is the one-time payment, and the hunts are the dividend. The class gap ($\\Theta(\\lg n)$ against $\\Theta(n)$) is the whole business model of the database index.',
            ],
            answer: '30 looks (0.3 µs) against up to 10⁹ looks (10 s); the sortedness — bought once at Θ(n lg n) — is what licenses the 30-look hunts that make 10⁶ hunts/second possible.',
          },
          {
            q: 'Prove the closing claim of the seat: for every n ≥ 1, ⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 — the ceiling and the floor of comparison search never drift more than one look apart.',
            solution: [
              'Split, the left inequality: the outcome tree needs $n + 1$ leaves, so any comparison method pays $\\lceil \\lg(n+1) \\rceil$. Binary search is A comparison method, so its ceiling must be at least the floor: $\\lceil \\lg(n+1) \\rceil \\le \\lfloor \\lg n \\rfloor + 1$.',
              'Now, the right inequality: $n < n + 1 \\Rightarrow \\lg n < \\lg(n+1) \\Rightarrow \\lfloor \\lg n \\rfloor \\le \\lceil \\lg(n+1) \\rceil$ … wait — read the directions honestly: $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg n \\rceil + 1$, and $\\lceil \\lg n \\rceil \\le \\lceil \\lg(n+1) \\rceil$ since lg is increasing. So $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg(n+1) \\rceil + 1$.',
              'So, both sides hold: the ceiling $\\lfloor \\lg n \\rfloor + 1$ sits at the floor $\\lceil \\lg(n+1) \\rceil$, or exactly one above it. There is no room for a third position.',
              'Check the pins: $n = 6$: bound $\\lg 7 \\approx 2.807 \\to \\lceil \\rceil = 3$, ceiling 3 — gap 0. $n = 2^{k}$: bound $\\lceil \\lg(2^k + 1) \\rceil = k + 1$, ceiling $k + 1$ — gap 0. $n = 2^k - 1$: bound $\\lceil \\lg 2^k \\rceil = k$, ceiling $k$ — gap 0. The gap of one appears only where the outcome census rounds up past the key census — and even there the pair is within one look.',
              'Hence the theorem: the search\'s ceiling is optimal up to at most one comparison. The halving walk is not merely A method but the method. The seat\'s whole ledger is the optimality proof made walkable.',
            ],
            answer: '⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 (any method is a comparison method, bound first) and ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 (monotonicity of lg) — the pair touch or differ by one at every register.',
          },
        ],
      },
    ],
  },
]
