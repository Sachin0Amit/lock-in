import type { Block } from '../../../src/data/library/types'

/* Seat 6.1 — “The Heap Property and Array Encoding”. Part C: the LAST
   third — the root is the maximum (A07: the most urgent passenger at
   index 1, found in one read, O(1); the built array of B01 named), the
   improvement promise’s first instalment, the GATE S4 lens (A08), the
   doorstep to 6.2’s sift discipline, the quiz (pinned key [0, 0, 1, 2, 4])
   and the exercises (6 questions across L1/L2/L3) — plus the two SOLUTION
   builders: ds61LevelCensusSvg() (the level census 1/2/4/3 as slot rows)
   and ds61MinFormSvg() (the min form mirrored beside the max form). */

/* ------------------------------------------------------------------ */
/* THE LEVEL CENSUS PLATE (solution figure) — the four storeys of the   */
/* ten-node tree as slot rows: 1, 2, 4 and 8 berths, left-packed like  */
/* the array fills. Levels 0 through 2 are completely full (blue);     */
/* level 3 holds 3 of its 8 berths (emerald), the remaining five       */
/* dashed and unborn — cells 11 through 15. The right column names     */
/* each storey’s fill and who sits there; the bottom lines sum the     */
/* census 1 + 2 + 4 + 3 = 10 and state the height law (A04, A06).      */
/* ------------------------------------------------------------------ */
function ds61LevelCensusSvg(): string {
  const W = 1000
  const H = 380
  const caps = [1, 2, 4, 8]
  const filled = [1, 2, 4, 3]
  const who = [
    'Anaya 42 alone — the root',
    'Bhaskar 87 · Chinmay 19',
    'Divya 65 · Esha 8 · Farid 53 · Gauri 74',
    'Harsh 31 · Indrayani 96 · Jayant 26',
  ]
  const notes = [
    '1 of 1 berth — full',
    '2 of 2 berths — full',
    '4 of 4 berths — full',
    '3 of 8 berths — cells 8, 9, 10, filled left to right',
  ]

  let rows = ''
  for (let i = 0; i < 4; i++) {
    const top = 64 + i * 72
    let slots = ''
    for (let s = 0; s < caps[i]; s++) {
      if (s < filled[i]) {
        slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="' + (i < 3 ? '#2563eb' : '#059669') + '"/>'
      } else {
        slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>'
      }
    }
    rows +=
      '<text x="16" y="' + (top + 17) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      slots +
      '<text x="470" y="' + (top + 12) + '" font-size="12" font-weight="700" fill="#1e293b">' + notes[i] + '</text>' +
      '<text x="470" y="' + (top + 30) + '" font-size="12" fill="#64748b">' + who[i] + '</text>'
    if (i < 3) {
      rows += '<line x1="94" y1="' + (top + 44) + '" x2="940" y2="' + (top + 44) + '" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5 4"/>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The level census plate: the four storeys of the ten-node tree as slot rows — level 0 with 1 of 1 berth filled, level 1 with 2 of 2, level 2 with 4 of 4, all blue and completely full, and level 3 with 3 of its 8 berths filled in emerald from the left, the remaining five dashed and unborn. The right column names each storey’s fill and its passengers, and the bottom lines sum the census 1 + 2 + 4 + 3 = 10 and state the height law: two cubed is 8, ten is at least 8 and below 16 which is two to the fourth, so the floor of log base 2 of 10 is 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The level census of the ten-node tree — 1, 2, 4, then 3</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The four storeys as slot rows, left-packed the way the array fills: levels 0 through 2 full, level 3 three-of-eight — the complete shape the array demands.</text>' +
    rows +
    '<text x="94" y="348" font-size="12" fill="#334155">The census: 1 + 2 + 4 + 3 = 10 nodes — levels 0 through 2 completely full (1 + 2 + 4 = 7), level 3 holding the remaining 3 of its 8 berths, left to right.</text>' +
    '<text x="94" y="368" font-size="12" fill="#64748b">The height law: 2³ = 8 ≤ 10 < 16 = 2⁴, so ⌊log₂ 10⌋ = 3 — the bottom storey is level 3, and no root-to-leaf walk exceeds three edges.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE MIN FORM MIRRORED (solution figure) — the two dialects side by  */
/* side. Left: the max form on the built heap’s root family (B01) —    */
/* Indrayani 96 over Bhaskar 87 and Gauri 74, both checks passing.     */
/* Right: the min form on the arrival tree’s family under Chinmay      */
/* (A01) — Chinmay 19 under Farid 53 and Gauri 74, both checks         */
/* passing at that family. Same shape, same arithmetic, the            */
/* comparison flipped (A03, C06).                                     */
/* ------------------------------------------------------------------ */
function ds61MinFormSvg(): string {
  const W = 1060
  const H = 392

  const panel = (
    x0: number,
    title: string,
    root: string,
    rootFill: string,
    kid1: string,
    kid2: string,
    check1: string,
    check2: string,
    note: string
  ): string => {
    const cx = x0 + 242
    return (
      '<rect x="' + x0 + '" y="64" width="484" height="240" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x0 + 18) + '" y="88" font-size="13" font-weight="700" fill="#1e293b">' + title + '</text>' +
      '<rect x="' + (cx - 65) + '" y="116" width="130" height="34" rx="8" fill="' + rootFill + '"/>' +
      '<text x="' + cx + '" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + root + '</text>' +
      '<line x1="' + (cx - 18) + '" y1="151" x2="' + (cx - 84) + '" y2="195" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<line x1="' + (cx + 18) + '" y1="151" x2="' + (cx + 84) + '" y2="195" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<rect x="' + (cx - 84 - 55) + '" y="196" width="110" height="32" rx="8" fill="#2563eb"/>' +
      '<text x="' + (cx - 84) + '" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + kid1 + '</text>' +
      '<rect x="' + (cx + 84 - 55) + '" y="196" width="110" height="32" rx="8" fill="#2563eb"/>' +
      '<text x="' + (cx + 84) + '" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + kid2 + '</text>' +
      '<text x="' + (cx - 84) + '" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">' + check1 + '</text>' +
      '<text x="' + (cx + 84) + '" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">' + check2 + '</text>' +
      '<text x="' + cx + '" y="286" text-anchor="middle" font-size="12" fill="#334155">' + note + '</text>'
    )
  }

  const left = panel(
    16,
    'THE MAX FORM — every node ≥ its children',
    'Indrayani 96',
    '#d97706',
    'Bhaskar 87',
    'Gauri 74',
    '96 ≥ 87 ✓',
    '96 ≥ 74 ✓',
    'the root holds the maximum — the most urgent passenger, one read'
  )
  const right = panel(
    544,
    'THE MIN FORM — every node ≤ its children',
    'Chinmay 19',
    '#059669',
    'Farid 53',
    'Gauri 74',
    '19 ≤ 53 ✓',
    '19 ≤ 74 ✓',
    'the root would hold the minimum — the earliest deadline, the nearest station'
  )

  const strip =
    '<rect x="16" y="328" width="1012" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="350" font-size="12" fill="#1e293b">The same machinery, the comparison flipped: the complete shape, the array address (parent ⌊i/2⌋, children 2i and 2i + 1), the leaf band, the height — all identical.</text>' +
    '<text x="32" y="368" font-size="12" fill="#334155">Only the inequality turns over: the max form serves the most urgent (this book’s monsoon waitlist); the min form serves the smallest key (schedulers’ deadlines, Dijkstra’s distances).</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two dialects of the heap property side by side. Left, the max form on the built heap’s root family: Indrayani 96 at the parent node over children Bhaskar 87 and Gauri 74, with both checks passing — 96 at least 87, and 96 at least 74 — so the root holds the maximum. Right, the min form on the arrival tree’s family under Chinmay: Chinmay 19 at the parent node over children Farid 53 and Gauri 74, with both checks passing — 19 at most 53, and 19 at most 74 — so a root like this holds the minimum. The strip below names the shared machinery with only the inequality flipped." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The two dialects — the max form and its mirror</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Left: the built heap’s root family (Indrayani 96 over 87 and 74 — the max law). Right: the arrival tree’s family under Chinmay (19 under 53 and 74 — the min law, holding at that family).</text>' +
    left +
    right +
    strip +
    '</svg>'
  )
}

export const blocks61c: Block[] = [
  { kind: 'heading', text: 'The root is the maximum — one read, O(1)' },
  {
    kind: 'para',
    text: 'Now the pay-off, and after the build-up it is almost embarrassing: the heap property’s whole gift is that the answer to the desk’s question sits in one fixed cell. In a max-heap, the most urgent passenger holds the root — cell 1 — by the hereditary law this lesson proved: every other cell has an ancestor chain above it, every link in that chain reads ≥, and with the ten scores distinct, nobody below the root can strictly outrank her. Finding the emergency is therefore one array read — the first cell — with no scan, no comparison, no walk: $O(1)$, the notation for a cost that never grows with the list. The array that lesson 6.2’s build will land from the morning census reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the emergency’s whereabouts is not a fact to memorise but a law: cell 1, always, whichever passenger is most urgent.',
  },
  {
    kind: 'para',
    text: 'The contrast with the arrival array is the debt, paid in one line. On the arrival order, the desk’s finger walked all ten cells to find Indrayani — 42, 87, 19, 65, 8, 53, 74, 31, then 96, then 26 — because an unsorted array promises nothing about where the maximum hides, and the scan may not skip a cell. On the built heap, the same answer costs one read of cell 1. Nothing about the passengers changed — same ten, same scores, same shape of tree — only the seating order, and with it the law. And the law holds every morning, not just this one: whichever passenger is most urgent, whatever her score, she sits at cell 1. The heap’s promise is positional, not personal — that is what makes it a data structure rather than a lucky day.',
  },
  {
    kind: 'para',
    text: 'Audit the built array once, family by family, because an examination will ask you to do exactly this on a drawn array, and because the audit shows the law holding at every scale. Cell 1: Indrayani 96 against Bhaskar 87 and Gauri 74 — both covered, the root is the maximum. Cell 2: Bhaskar 87 against Divya 65 and Jayant 26 — covered. Cell 3: Gauri 74 against Farid 53 and Chinmay 19 — covered. Cell 4: Divya 65 against Harsh 31 and Anaya 42 — covered, both. Cell 5: Jayant 26 against his lone child Esha 8 — covered, the right child’s cell 11 standing unborn beyond $n = 10$. Five families, five passes: this array is a max-heap, and its root names itself in one read. Notice, too, what the audit does not force: the leaf band holds no special rank — Farid 53 waits at leaf cell 6 while Jayant 26 sits internal at cell 5 — the law pins the root alone, and leaves the rest of the seating to the build.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Serve the root by one read — and price the repair to come',
    steps: [
      'Take the built array — [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] in cell order, Indrayani at cell 1 — the seating lesson 6.2’s build lands from the arrival census in seven swaps.',
      'So, the desk’s question — who boards the 11:40 berth? — is one read: cell 1, Indrayani 96, the medical emergency — no scan, no comparison, O(1).',
      'Now, the audit that makes the read lawful: cell 1 — 96 ≥ 87 and 96 ≥ 74; cell 2 — 87 ≥ 65 and 87 ≥ 26; cell 3 — 74 ≥ 53 and 74 ≥ 19; cell 4 — 65 ≥ 31 and 65 ≥ 42; cell 5 — 26 ≥ 8. Every family passes, five of five.',
      'Check the honest limit of the gift: the read names the most urgent, but the second-most urgent sits only half-pinned — it must be one of the root’s two children, cell 2 or cell 3, and the law does not say which; the build chose cell 2 for Bhaskar 87. The law pins cell 1 alone.',
      'Hence the heap’s shape of speed: one read to know who boards — and, once she leaves, at most ⌊log₂ 10⌋ = 3 levels of repair to restore the law: the sift discipline of lesson 6.2, and the O(log n) serve the debt was named for.',
    ],
    answer: 'Cell 1 reads Indrayani 96 in one read — O(1); the audit passes at all five families (96 ≥ 87, 74; 87 ≥ 65, 26; 74 ≥ 53, 19; 65 ≥ 31, 42; 26 ≥ 8); the second-most urgent must sit at cell 2 or cell 3 — the root’s children — and the repair after she leaves walks at most 3 levels.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE IMPROVEMENT PROMISE — first instalment paid',
    text: 'Lesson 4.2 priced the waitlist’s serve at O(n) — the scan of all ten, every berth — and named this chapter as the debt’s collector. The heap property pays the first instalment today: the most urgent passenger is at cell 1, found in one read, O(1), every time, on any heap of any size. The remaining instalment — serving her and repairing the shape without breaking the law — costs at most the height, ⌊log₂ n⌋ levels of walk, and that walk (the sift) is lesson 6.2’s whole subject. The full queue — insert, serve, peek, re-score — is priced in 6.3, and the O(n) scan never comes back.',
  },
  { kind: 'heading', text: 'The doorstep — the sift discipline ahead' },
  {
    kind: 'para',
    text: 'The lesson opened with a debt and closes on a doorstep. The shape was chapter 5’s gift — the complete tree, the array address, the height law; the order law is this lesson’s — parent outranks child, the root holds the maximum, one read finds her. What is still missing is motion. The arrival census is not a heap, and the built array did not build itself: between the two sits the discipline this chapter exists to teach — the **sift**, the swap-by-swap walk that seats a new passenger by climbing toward the root, re-seats a served list by descending from it, and turns any scrambled array into a heap without ever leaving the complete shape. Lesson 6.2 walks every swap of that discipline on this very census — the emergency insert riding two swaps up, the served root repaired in two swaps down, the whole list heapified in seven swaps, and the honest O(n) build bound behind them. The heap property was the law; the sift is the police.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by arithmetic, not by accident, and two families repeat every year. First, the array-representation arithmetic: given node k in an n-cell heap, name its parent (⌊k/2⌋), its children (2k and 2k + 1), or decide a child absent (2k + 1 > n) — on the ten-cell array: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2. Second, the heap-property check on a drawn array: verify parent ≥ children family by family, or find the violating pair — the audit this lesson ran on the arrival census (fails at cells 1, 3, 4 and 5) and on the built heap (passes everywhere). The neighbouring families arrive with the next seats — 6.2’s heapify traces and build-heap counts, 6.3’s after-state census — but the arithmetic and the check are this lesson’s, and they never leave the paper.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the array encoding of the monsoon waitlist, where do node 4’s children sit, and where does node 9’s parent sit?',
        options: [
          'Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at ⌊9/2⌋ = 4.',
          'Node 4’s children sit at cells 5 and 6, and node 9’s parent at cell 18 — children at i + 1 and i + 2, the parent at 2i.',
          'Node 4’s children sit at cells 2 and 3, and node 9’s parent at cell 1 — children climb toward the root, parents descend.',
          'Node 4’s children sit at cells 8 and 10, skipping the odd cell 9, and node 9’s parent sits at cell 5.',
          'Node 4’s children sit at cells 7 and 9, and node 9’s parent sits at cell 3 — the neighbours on either side of the doubling.',
        ],
        answer: 0,
        explain:
          'Option 0 is the law itself: the children of cell i sit at 2i and 2i + 1, so node 4’s children are at 2 · 4 = 8 and 2 · 4 + 1 = 9 — siblings in adjacent cells, as the doubling always places them; and the parent of cell i sits at ⌊i/2⌋, so node 9’s parent is ⌊9/2⌋ = ⌊4.5⌋ = 4 — the halving confirming the doubling, since 9 = 2 · 4 + 1. Option 1 adds one and two instead of doubling: cells 5 and 6 are node 2’s children, not node 4’s — and it doubles for the parent instead of halving, 2 · 9 = 18 being where node 9’s children would sit, far beyond the ten cells. Option 2 reverses the directions: cells 2 and 3 are the root’s children and cell 1 is the root itself — children always sit at larger indices than their parent, never smaller. Option 3 invents a skip: the odd cell 9 exists, is node 4’s right child (2i + 1 = 9), and ⌊9/2⌋ floors to 4, not 5. Option 4 names neighbours: cells 7 and 9 are not siblings (7 is node 3’s child, 9 is node 4’s), and cell 3 is a child of the root, not a parent of node 9.',
      },
      {
        q: 'Which cells of the ten-passenger array hold the leaves, and which hold the internal nodes?',
        options: [
          'Cells ⌊10/2⌋ + 1 … 10 = 6 … 10 hold the five leaves — Farid, Gauri, Harsh, Indrayani and Jayant — and cells 1 … 5 the internal nodes.',
          'Cells 1 … 5 hold the leaves and cells 6 … 10 the internal nodes — the root is a leaf, because nothing sits above it.',
          'Cells 8 … 10 hold the leaves — the three nodes of the bottom level — and every cell above them is internal.',
          'Cells 6 … 9 hold the leaves — the band stops one cell short of n — and cell 10 is internal.',
          'Cells 5 … 10 hold the six leaves, since ⌊10/2⌋ = 5 is itself childless.',
        ],
        answer: 0,
        explain:
          'Option 0 is the leaf-band law: cell i is a leaf exactly when its doubling leaves the array (2i > n), so the leaves occupy ⌊n/2⌋ + 1 … n — on the 10-list, ⌊10/2⌋ + 1 = 6, cells 6 through 10: Farid, Gauri, Harsh, Indrayani and Jayant, with cells 1 through 5 the internal nodes. Option 1 inverts the band: the root is the most internal node there is — every other node descends from it — and the childless cells are the high indices, by the doubling. Option 2 counts only the bottom level: Harsh, Indrayani and Jayant are leaves, but so are Farid at cell 6 and Gauri at cell 7, whose children would sit at cells 12 through 15, beyond n — leaves by arithmetic, whatever their altitude. Option 3 stops the band one cell early: the band runs to n = 10, and cell 10 — Jayant, node 5’s left child — is a leaf, not an internal node. Option 4 includes cell 5: Esha at cell 5 has a left child at 2 · 5 = 10, so she is internal, and her family is one of the five the heap property is checked against — the band begins at 6.',
      },
      {
        q: 'Which statement is the max-heap property?',
        options: [
          'Every node’s priority is at least its parent’s — so the deepest leaf holds the maximum.',
          'Every node’s priority is at least its children’s — so the root holds the maximum.',
          'Every level of the tree is completely full — no empty berth anywhere in the shape.',
          'The array reads in descending order — every cell at least as large as the cell after it.',
          'Every node’s priority is at least its siblings’ — the leftmost node of each level holds that level’s maximum.',
        ],
        answer: 1,
        explain:
          'Option 1 is the max-heap property: along every parent-child edge the parent’s priority is at least the child’s — every node ≥ its children — and chained upward, the law forces the maximum to the root, where one read finds it. Option 0 points the inequality the wrong way: every node ≥ its parent would make urgency grow downward, and the root would hold the minimum — the min form’s concern, and even that needs the ≤ reading. Option 2 is the shape law, not the order law: complete filling is what the array encoding demands of the tree, and a complete tree can hold any scrambled priorities — the arrival census is complete and is no heap at all. Option 3 demands sortedness, which is strictly stronger than the property: the built heap is a perfectly good max-heap with Jayant 26 at cell 5 sitting below Farid 53 at cell 6. Option 4 orders siblings, which the property never does — the law is vertical, parent against child, and two siblings may sit in either order.',
      },
      {
        q: 'What is the height of the ten-passenger heap, and why?',
        options: [
          'Height ⌈log₂ 10⌉ = 4 — the ceiling sends the tree one level deeper than it needs.',
          'Height n − 1 = 9 — a chain of ten nodes is the tallest shape the array can seat.',
          'Height ⌊log₂ 10⌋ = 3 — levels 0 through 2 hold 1 + 2 + 4 = 7 nodes, all full, and the remaining 3 fill level 3’s berths from the left.',
          'Height ⌊10/2⌋ = 5 — the leaf band’s edge counts the storeys.',
          'Height 10 — one level per passenger, the array’s own length.',
        ],
        answer: 2,
        explain:
          'Option 2 is the height law for the complete tree: levels 0 through 2 hold 1 + 2 + 4 = 7 berths, all full, and the remaining 3 passengers fill level 3’s leftmost berths — so the deepest occupied storey is level 3 and the height is ⌊log₂ 10⌋ = 3. Option 0 reaches for the ceiling: ⌈log₂ 10⌉ = 4, but the law floors — 2³ = 8 ≤ 10 < 16 = 2⁴ means ten nodes overflow three storeys (7 berths) yet fit comfortably inside four (levels 0 through 3 hold up to 15), so the bottom level is 3 and the height is 3. Option 1 quotes the chain: height n − 1 = 9 belongs to the one-child chain, the least compact shape there is — the heap’s shape is complete by law and stands at the count’s floor. Option 3 confuses two floors: ⌊10/2⌋ = 5 is the last internal cell, the leaf band’s edge, not a height. Option 4 counts passengers as levels: the storeys hold 1, 2, 4 and 8 berths, and ten passengers fit in four levels — 0 through 3 — never ten.',
      },
      {
        q: 'After the build rearranges the ten priorities into a heap, where does the most urgent passenger sit, and what does finding her cost?',
        options: [
          'At cell 10, the last leaf — the build sorts the array ascending, so the maximum lands at the end.',
          'At cell ⌊n/2⌋ + 1 = 6, the first leaf — the heap parks its maximum at the leaf band’s edge.',
          'Wherever she arrived — the build does not move the maximum, it only repairs around her.',
          'At cell 2, the root’s left child — one comparison from the top, found in two reads.',
          'At cell 1, the root — the built array reads [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with Indrayani 96 at the root, found in one read, O(1).',
        ],
        answer: 4,
        explain:
          'Option 4 is the heap’s whole gift: the hereditary law chains every node’s ancestors above it with ≥ at every edge, so with the ten scores distinct, the strict maximum — Indrayani 96 — can sit nowhere but cell 1; the built array reads [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with her at the root, and one read finds her — O(1). Option 0 expects a sorted array: the build does not sort (Jayant 26 sits at cell 5 below Farid 53 at cell 6), and an ascending sort would park the maximum at cell 10, the farthest possible seat from the root the law demands. Option 1 sends the maximum to the leaf band’s edge — cell 6 holds Farid 53 in the built heap — and no leaf can hold the strict maximum: every leaf has a parent, and the parent is ≥. Option 2 says the build leaves values where they arrived, but Indrayani arrived at cell 9 and lands at cell 1 — the build’s swaps are exactly lesson 6.2’s subject. Option 3 names cell 2 — Bhaskar 87, the root’s left child and in fact the second-most urgent — one comparison from the top, but the maximum is one read from the top, not two.',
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
            q: 'The address drill. The ten-passenger arrival census sits in the array encoding, root at cell 1, packed level by level, left to right. Locate node 4’s children, node 9’s parent, node 5’s parent, node 5’s children, and node 10’s parent — and say exactly why one of node 5’s children is absent.',
            solution: [
              'Take the two address laws — a node’s parent at ⌊i/2⌋, its children at 2i and 2i + 1 — and the count n = 10 that decides whether a computed cell exists at all.',
              'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 at cell 8 and Indrayani 96 at cell 9, siblings in adjacent cells, as the doubling always places them.',
              'Now, the parents: node 9’s parent is ⌊9/2⌋ = 4 — Divya, whose children Harsh and Indrayani sit at cells 8 and 9; and node 5’s parent is ⌊5/2⌋ = 2 — Bhaskar, with Divya and Esha as his children at cells 4 and 5.',
              'Check node 5’s children: the left child at 2 · 5 = 10 — Jayant 26, present — and the right child at 2 · 5 + 1 = 11, beyond n = 10: unborn. Node 10’s parent is ⌊10/2⌋ = 5 — Jayant is Esha’s left child, the child that made cell 10 the last leaf.',
              'Hence the absence is the left-to-right fill made visible: the tenth node took cell 10 and the packing stopped, so cell 11 was never born — node 5 keeps one child, and the tree stays complete with no gap anywhere in cells 1 through 10.',
            ],
            answer:
              'Node 4 → children at cells 8 (Harsh) and 9 (Indrayani); node 9 → parent at cell 4 (Divya); node 5 → parent at cell 2 (Bhaskar), left child at cell 10 (Jayant), right child absent (2 · 5 + 1 = 11 > 10); node 10 → parent at cell 5 (Esha).',
          },
          {
            q: 'The leaf-band drill. On the ten-passenger array, which cells hold the leaves and which the internal nodes? Name the five leaves and the five internal nodes, and explain why Farid — cell 6, on level 2 of the drawing — is a leaf at all.',
            solution: [
              'Take the leaf-band law: the leaves occupy cells ⌊n/2⌋ + 1 … n, because cell i has a child exactly when 2i ≤ n — the doubling, not the drawing, decides parenthood.',
              'So, on the 10-list: ⌊10/2⌋ = 5, and the leaves are cells 6 through 10 — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26, the five childless cells.',
              'Now, the internal nodes are the rest — cells 1 through 5: Anaya, Bhaskar, Chinmay, Divya, Esha — exactly the five families the heap property must be checked against.',
              'Check Farid at cell 6: his children would sit at 2 · 6 = 12 and 13, both beyond n = 10 — childless by arithmetic, he is a leaf although he stands on level 2 of the drawing, one storey above the bottom.',
              'Hence the band is about children, not altitude: of the five leaves, three sit on the bottom level (Harsh, Indrayani, Jayant at cells 8, 9, 10) and two sit one level up (Farid and Gauri), their berths 12 through 15 unborn.',
            ],
            answer:
              'Leaves at cells 6-10 — Farid, Gauri, Harsh, Indrayani, Jayant; internal nodes at cells 1-5 — Anaya, Bhaskar, Chinmay, Divya, Esha; Farid is a leaf because 2 · 6 = 12 > 10: his children are unborn, whatever his level.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The level census, verified. Walk the ten-passenger tree storey by storey: how many nodes does each level hold, which levels are full, and what is the tree’s height? Verify the height with the power-of-two sandwich, and name the three passengers on the bottom storey.',
            solution: [
              'Take the census storey by storey: level 0 holds 1 node (Anaya), level 1 holds 2 (Bhaskar, Chinmay), level 2 holds 4 (Divya, Esha, Farid, Gauri) — 1 + 2 + 4 = 7, three storeys completely full.',
              'So, the remaining 10 − 7 = 3 passengers — Harsh, Indrayani, Jayant — fill level 3’s berths from the left: 3 of 8 seats taken, cells 8, 9 and 10, with cells 11 through 15 unborn.',
              'Now, the height: the deepest occupied storey is level 3, so the tree stands 3 edges tall — the height law ⌊log₂ 10⌋ = 3, the same law chapter 5 pinned for the complete tree.',
              'Check the sandwich: 2³ = 8 ≤ 10 < 16 = 2⁴ — ten nodes overflow three full storeys (7 berths) but fit inside four (levels 0 through 3 hold up to 15 berths), so the bottom storey is level 3.',
              'Hence the census: 1, 2, 4, 3 across levels 0 through 3 — levels 0-2 completely full, level 3 three-of-eight filled left to right, and the height 3 that caps every root-to-leaf walk.',
            ],
            answer:
              'Levels 0/1/2/3 hold 1, 2, 4 and 3 nodes — levels 0 through 2 full (1 + 2 + 4 = 7), level 3 holding Harsh, Indrayani and Jayant in its leftmost three berths; height ⌊log₂ 10⌋ = 3, since 2³ = 8 ≤ 10 < 16 = 2⁴.',
            figures: [
              {
                caption:
                  'The level census plate for this solution: the four storeys as slot rows — 1, 2, 4 and 8 berths — with levels 0 through 2 completely full and level 3 holding 3 of its 8 berths from the left (cells 8, 9, 10; the rest dashed and unborn); the bottom lines sum 1 + 2 + 4 + 3 = 10 and state the height law 2³ = 8 ≤ 10 < 16 = 2⁴, so ⌊log₂ 10⌋ = 3.',
                svg: ds61LevelCensusSvg(),
              },
            ],
          },
          {
            q: 'The audit, both dialects. Check the arrival array [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] against the max-heap property family by family, then against the min form. Which families pass each check? Is the array either kind of heap?',
            solution: [
              'Take the five families, one per internal cell: cell 1 Anaya 42 (children 87, 19), cell 2 Bhaskar 87 (children 65, 8), cell 3 Chinmay 19 (children 53, 74), cell 4 Divya 65 (children 31, 96), cell 5 Esha 8 (child 26).',
              'So, the max check, parent ≥ children: cell 1 fails (42 < 87), cell 2 passes (87 ≥ 65 and 87 ≥ 8), cell 3 fails (19 < 53), cell 4 fails (65 < 96), cell 5 fails (8 < 26) — one pass in five.',
              'Now, the min check, parent ≤ children: cell 1 fails (42 > 19), cell 2 fails (87 > 65), cell 3 passes (19 ≤ 53 and 19 ≤ 74), cell 4 fails (65 > 31), cell 5 passes (8 ≤ 26) — two passes in five.',
              'Check the verdict against the definition: a heap needs the law at EVERY family, and both dialects fail somewhere — the max at four cells, the min at three.',
              'Hence the arrival array is neither a max-heap nor a min-heap: the complete shape is present, the order law is not — exactly the gap lesson 6.2’s build-heap closes, seat by seat, without leaving the shape.',
            ],
            answer:
              'Max form: only Bhaskar’s family (cell 2) passes — fails at cells 1, 3, 4 and 5. Min form: Chinmay’s (cell 3) and Esha’s (cell 5) pass — fails at cells 1, 2 and 4. The array is neither heap.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The two dialects, mirrored. State both forms of the heap property. Then verify the max form on the built heap’s root family and the min form on the arrival tree’s family under Chinmay — and name each dialect’s classic riders, with the shelf’s cross-references.',
            solution: [
              'Take the two statements: the max form — every node’s priority ≥ its children’s, the root holding the maximum; the min form — every node ≤ its children, the root holding the minimum.',
              'So, the max witness: the built array’s root family — Indrayani 96 at cell 1, children Bhaskar 87 at cell 2 and Gauri 74 at cell 3 — and 96 ≥ 87, 96 ≥ 74: the root is the maximum, the most urgent passenger found in one read.',
              'Now, the min witness: the arrival tree’s family under Chinmay — Chinmay 19 at cell 3, children Farid 53 at cell 6 and Gauri 74 at cell 7 — and 19 ≤ 53, 19 ≤ 74: the parent sits below both children, the min law holding at that family.',
              'Check that the machinery is shared: same complete shape, same address laws (parent ⌊i/2⌋, children 2i and 2i + 1), same leaf band and same height ⌊log₂ 10⌋ = 3 — only the inequality turns over.',
              'Hence the riders: the max form carries this book’s monsoon waitlist — serve the most urgent first; the min form carries the Operating Systems book’s ready queue — the earliest deadline first — and the Algorithms book’s Dijkstra frontier — the nearest station first; cross-referenced across the shelf, one machinery, two signs.',
            ],
            answer:
              'Max form: 96 ≥ 87 and 96 ≥ 74 at the built heap’s root — Indrayani, the maximum, one read away; min form: 19 ≤ 53 and 19 ≤ 74 under Chinmay in the arrival tree. The machinery is identical, the comparison flipped — the max form for the waitlist, the min form for schedulers’ deadlines and Dijkstra’s distances.',
            figures: [
              {
                caption:
                  'The two dialects for this solution, side by side: on the left the max form on the built heap’s root family — Indrayani 96 over Bhaskar 87 and Gauri 74, both checks passing, the root holding the maximum; on the right the min form on the arrival tree’s family under Chinmay — Chinmay 19 under Farid 53 and Gauri 74, both checks passing at that family. The strip names the shared machinery with only the inequality flipped.',
                svg: ds61MinFormSvg(),
              },
            ],
          },
          {
            q: 'The root read, priced. Where does the most urgent passenger sit in the arrival array, and what does finding her cost there? Where does she sit after the build, and what does the read cost? Why can no other cell hold the strict maximum in a heap — and what does the follow-up serve cost, at most?',
            solution: [
              'Take the arrival array: Indrayani 96, the emergency, waits at cell 9 — a leaf on level 3 — and an unsorted array pins nothing, so the desk’s scan must visit all 10 cells to find her: the O(n) walk lesson 4.2 priced.',
              'So, after the build: the array reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — the emergency at cell 1, the root.',
              'Now, the read: one cell, cell 1, no comparison — O(1). And the law behind it: any cell below the root has an ancestor chain above it, every link reading ≥, so with the ten scores distinct the strict maximum can sit nowhere but the root.',
              'Check the follow-up: serving Indrayani empties cell 1, and the repair — the sift down of lesson 6.2 — walks at most the height ⌊log₂ 10⌋ = 3 levels to restore the law at every family.',
              'Hence the pricing the debt was named for: the scan of all 10 against the one read and the at-most-3-level repair — the heap’s serve lands at O(log n) in the limit, the promise lesson 6.2 walks swap by swap.',
            ],
            answer:
              'Arrival: cell 9, found by the scan of all 10 — O(n). Built: cell 1, one read — O(1), because the strict maximum must sit at the root of a max-heap with distinct scores. The serve’s repair walks at most ⌊log₂ 10⌋ = 3 levels — the O(log n) discipline of lesson 6.2.',
          },
        ],
      },
    ],
  },
]
