import type { Block } from '../../../src/data/library/types'

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part B: the MIDDLE third —
   the extract-max witness (pin B04/B04a: Indrayani 96 served, Jayant 26
   promoted 11 → 1, sifted down with Kiran 91 (1 → 2) then Bhaskar 87
   (2 → 5), landing the pre-insert shape with Kiran at the root) and the
   build-heap witness (pin B01/B02: the scrambled arrival order heapified
   i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, per-pass costs 1, 1, 1, 1
   and 3, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]) — the extract
   ledger and build ledger as tables, the SIFT-DOWN and BUILD-HEAP
   pseudocode, and the build-ledger body figure. */

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The extract-max witness — the root served, the last leaf promoted' },

  {
    kind: 'para',
    text: 'The serve is the point of the whole structure. Chapter 4’s reservation desk kept a priority waitlist and served it by scanning all ten candidates for the highest score — an O(n) walk per serve that this chapter explicitly promised to retire, a debt the next lesson collects in full. The heap replaces the scan with a single read: the most urgent passenger is always at index 1, because the heap property forces the maximum to the root. But a serve is not only a read. It empties the root seat, and an empty cell in the middle of the array is a wound, because every kinship computation — parent ⌊i/2⌋, children 2i and 2i + 1 — presumes the tree occupies cells 1 through n with no gaps, the doorstep law lesson 5.2 laid down and lesson 6.1 kept. The extract-max therefore repairs in two moves: read the root, Indrayani 96, and hand her the 11:40; then close the wound with one write.',
  },

  {
    kind: 'para',
    text: 'The passenger moved by that write is Jayant 26 — the last leaf, at index 11 — and the choice is forced by the shape, not by his score. Promote anyone else and the array gaps somewhere in its middle, breaking the address arithmetic; promote the last leaf and the array simply shrinks by one, cells 1 through 10 occupied, complete and gap-free, with n = 10 and the height still ⌊log₂ 10⌋ = 3. But the write is a demotion in disguise. Jayant held the newest leaf of the eleven-passenger heap — the quietest seat in the structure, a child of index 5 with nothing below him — and he wakes up in the root seat, the most demanding chair the railway owns, with the whole list beneath him and a score of 26 to defend it. The heap property is now broken in exactly one place, and everyone can see where: at the root. What follows is the walk that repairs it.',
  },

  {
    kind: 'para',
    text: 'The sift down chooses its swaps by a stricter rule than the sift up, and the rule has a name: the **chosen child**. At each seat the walker meets his children at 2i and 2i + 1, and the comparison is not merely “does a child outrank me” but “which child outranks me most” — only the larger of the two children may be swapped in. The reason is the sibling edge: promoting the larger child settles the parent edge and the sibling edge in one move, because the promoted child outranks its sibling as well as the walker. Promoting the smaller child can leave the sibling above the new parent — a violation planted by the repair itself.',
  },

  {
    kind: 'para',
    text: 'So Jayant walks. At index 1 the children are Kiran 91 at 2 and Gauri 74 at 3: the chosen child is Kiran 91, he outranks 26, and the pair swaps — Kiran takes the root, Jayant falls to index 2. At index 2 the children are Divya 65 at 4 and Bhaskar 87 at 5: the chosen child is Bhaskar 87, he outranks 26, and the pair swaps — Bhaskar rises to index 2, Jayant falls to index 5. At index 5 the only child is Esha 8 at index 10 — the right-hand berth 11 no longer exists, because n = 10 — and 26 > 8: no child outranks the walker, and the walk stops. Two swaps, and Jayant rests at index 5, a parent at last.',
  },

  {
    kind: 'table',
    caption: 'The extract ledger — Jayant 26’s walk, hop by hop. Each row names the children the walker met, the chosen child that outranked him, and the swap that followed; the walk ends at the first seat no child disputes.',
    head: ['Hop', 'Jayant at', 'The children present', 'The chosen child', 'The swap', 'Jayant after'],
    rows: [
      ['the serve', 'the root — index 1', '—', '—', 'Indrayani 96 leaves, one read', 'the seat empties'],
      ['the promotion', 'index 11 — the last leaf', '—', '—', 'Jayant 26 moves 11 → 1, one write', 'the root, pending his sift'],
      ['1', 'index 1', 'Kiran 91 at 2 · Gauri 74 at 3', 'Kiran 91 — the larger child', 'Jayant 26 ↔ Kiran 91', 'index 2 · Kiran takes the root'],
      ['2', 'index 2', 'Divya 65 at 4 · Bhaskar 87 at 5', 'Bhaskar 87 — the larger child', 'Jayant 26 ↔ Bhaskar 87', 'index 5 · Bhaskar rises to 2'],
      ['the stop', 'index 5', 'Esha 8 at 10 — the only child', 'none needed — 26 > 8', 'no swap — the walk ends', 'index 5, beside Farid 53 at 6'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Jayant’s promotion and two falls',
    steps: [
      'Take the heap of eleven as the insert left it — [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — and serve the root: Indrayani 96 leaves in one read, and the seat at index 1 stands empty.',
      'So, the promotion: the last leaf, Jayant 26 at index 11, moves into the root seat — one write — and the array reads [26, 91, 74, 65, 87, 53, 19, 31, 42, 8] with n = 10: complete, gap-free, and unlawful at exactly one seat, the root.',
      'Now, hop 1: the children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74; the chosen child is Kiran 91, since 91 outranks both 26 and 74, and the swap seats Kiran at the root — Jayant falls to index 2.',
      'Check hop 2: the children at 2 · 2 = 4 and 2 · 2 + 1 = 5 are Divya 65 and Bhaskar 87; the chosen child is Bhaskar 87, and the swap seats Bhaskar at index 2 — Jayant falls to index 5.',
      'Hence the stop and the landing: at index 5 the only child is Esha 8 at 2 · 5 = 10 — the seat 11 is gone with n = 10 — and 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'One read, one promotion, two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: the pre-insert shape with Kiran at the root where Indrayani stood.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-DOWN — the promoted passenger against the larger child',
    lines: [
      { code: 'SIFT-DOWN(A, i, n)', note: 'the walker sits at index i of an n-passenger heap' },
      { code: '  loop', note: 'each round repairs one seat' },
      { code: '    L ← 2i · R ← 2i + 1 · largest ← i', note: 'the children’s cells — parent ⌊i/2⌋, children 2i and 2i + 1' },
      { code: '    if L ≤ n and A[L].score > A[largest].score then largest ← L', note: 'the left child, if present, outbids the seat' },
      { code: '    if R ≤ n and A[R].score > A[largest].score then largest ← R', note: 'the right child outbids the winner so far — the chosen child is the larger' },
      { code: '    if largest = i then return', note: 'both children sit under the walker — the heap is repaired' },
      { code: '    swap A[i] ↔ A[largest]', note: 'the chosen child rises one level' },
      { code: '    i ← largest', note: 'the walker follows the falling passenger down' },
    ],
    note: 'Jayant 26’s walk: at index 1 the children Kiran 91 and Gauri 74 choose Kiran — swap; at index 2 the children Divya 65 and Bhaskar 87 choose Bhaskar — swap; at index 5 the only child Esha 8 sits under 26, and the loop returns after 2 swaps of a possible ⌊log₂ 10⌋ = 3.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Why the larger child — the trap the rule exists to close',
    text: 'Suppose hop 1 had promoted the smaller child instead: Gauri 74 rises to the root, and Kiran 91 stays at index 2. The parent edge the swap meant to repair — root against index 2 — now reads 74 against 91, a parent smaller than its child: the repair itself planted the violation it was called out to fix. Promoting the larger child is not a preference but a necessity: the chosen child must dominate both the walker and its sibling, or the sibling edge breaks the moment the swap lands. The register’s standing trap is exactly this — an option that swaps with “either child”, or with the left child by habit; only the larger child’s promotion keeps every touched edge lawful.',
  },

  {
    kind: 'para',
    text: 'Now read the landing array slowly, because it is quietly perfect: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Set it beside the heap as the morning build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the two agree, seat for seat, except at the root: Kiran 91 stands exactly where Indrayani 96 stood. The extract has returned the pre-insert shape. The round trip makes sense as bookkeeping: the serve removed Indrayani, and the two sift-down swaps re-seated precisely the passengers the two sift-up swaps had moved — Kiran from index 2 to the root, Bhaskar from 5 back to 2, Jayant from 11 back to 5. An insert followed by a serve is a net change of one passenger, paid for in four swaps — two up, two down — and the structure ends where it began, minus the passenger served, plus the passenger booked.',
  },

  {
    kind: 'formula',
    name: 'The extract’s price',
    latex: '\\text{sift-down swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'Two comparisons per level — child against child, winner against the walker — and at most one swap per level: Jayant’s walk paid 2 swaps of a possible ⌊log₂ 10⌋ = 3, stopping one level early above Esha 8.',
  },

  { kind: 'heading', text: 'The build-heap witness — the scrambled morning repaired bottom-up' },

  {
    kind: 'para',
    text: 'The morning did not start with a heap. The waitlist printed the ten passengers in arrival order — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] — a sequence with no heap discipline in it at all: seat the list in the array and the implied tree already breaks the property at its very first comparison, Anaya’s 42 at the root with Bhaskar’s 87 below her. Two builds suggest themselves. The naive one inserts the passengers one by one, sifting each up as it lands — the discipline of this lesson’s first section, applied ten times — and on this list it costs 8 sift-up swaps. The bottom-up one, the one this section walks, starts from a different observation: the array already is a complete tree, and most of it is already lawful.',
  },

  {
    kind: 'para',
    text: 'The observation is lesson 6.1’s leaf band. The leaves sit at indices ⌊n/2⌋ + 1 through n — on the ten-list, 6…10 — and a leaf cannot violate the heap property, because it has no children to wrong: every leaf is already a perfect one-passenger heap. So the repair only needs to visit the internal nodes, indices 1 through ⌊n/2⌋ = 5, and the order that makes the repair work is bottom-up: i runs from 5 down to 1.',
  },

  {
    kind: 'para',
    text: 'The reason for that order is the loop’s invariant. When the walk reaches node i, both of its subtrees have already been heapified — the nodes below were repaired on earlier passes — so the sift-down at i meets exactly the situation it was built for: two lawful heaps under one possibly-unlawful root. Run the loop the other way, from the top down, and the invariant dies — a sift at the root descends into still-scrambled subtrees and repairs nothing the later passes will not break again. The build walks i = 5, 4, 3, 2, 1, and the whole repair costs seven swaps.',
  },

  {
    kind: 'table',
    caption: 'The build ledger — the five passes of BUILD-HEAP on the scrambled morning list, each with the children met, the larger child chosen and the array after the pass. Four passes cost one swap; the root’s pass cost three; the census is 7.',
    head: ['The pass', 'The node sifted', 'The walk down', 'Swaps', 'The array after'],
    rows: [
      ['i = 5', 'Esha 8', 'only child Jayant 26 at 10 outranks the seat → swap · at 10, a leaf', '1', '42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8'],
      ['i = 4', 'Divya 65', 'children Harsh 31 at 8, Indrayani 96 at 9 — the larger wins → swap · at 9, a leaf', '1', '42 · 87 · 19 · 96 · 26 · 53 · 74 · 31 · 65 · 8'],
      ['i = 3', 'Chinmay 19', 'children Farid 53 at 6, Gauri 74 at 7 — the larger wins → swap · at 7, a leaf', '1', '42 · 87 · 74 · 96 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 2', 'Bhaskar 87', 'children Indrayani 96 at 4, Jayant 26 at 5 — the larger wins → swap · at 4, the children 31 and 65 sit under 87 → stop', '1', '42 · 96 · 74 · 87 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 1', 'Anaya 42', '96 at 2 → swap · 87 at 4 over 26 at 5 → swap · 65 at 9 over 31 at 8 → swap · at 9, a leaf', '3', '96 · 87 · 74 · 65 · 26 · 53 · 19 · 31 · 42 · 8'],
      ['the census', '—', '—', '7', 'the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 3. The scrambled morning, repaired in five passes',
    steps: [
      'Take the arrival array as printed — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] — and start the loop at the last internal node, i = ⌊10/2⌋ = 5: Esha 8’s seat, whose only child is Jayant 26 at index 10.',
      'So, i = 5 — Esha 8: the child Jayant 26 outranks the seat, one swap, and Esha falls 5 → 10 to rest as a leaf. The array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
      'Now, i = 4 — Divya 65: the children are Harsh 31 at 8 and Indrayani 96 at 9; the chosen child is Indrayani 96, one swap, and Divya falls 4 → 9. Then i = 3 — Chinmay 19: the children are Farid 53 at 6 and Gauri 74 at 7; the chosen child is Gauri 74, one swap, and Chinmay falls 3 → 7.',
      'Check i = 2 — Bhaskar 87: the children are Indrayani 96 at 4 and Jayant 26 at 5; the chosen child is 96, one swap, and Bhaskar falls 2 → 4 — where the children Harsh 31 and Divya 65 both sit under him, so his walk stops one level short.',
      'Hence the last pass, i = 1 — Anaya 42: the chosen child 96 at index 2 swaps her down to 2; the chosen child 87 at index 4 swaps her down to 4; the chosen child 65 at index 9 swaps her down to 9, a leaf — three swaps — and the build closes at exactly 7, landing [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'Five passes — 1, 1, 1, 1 and 3 swaps, seven in all: Esha, Divya, Chinmay and Bhaskar fall one level each, Anaya falls three, and the scrambled morning lands the heap with Indrayani 96 at the root.',
  },

  {
    kind: 'figure',
    caption: 'The build-heap ledger: the scrambled arrival list at the top, then the five bottom-up passes i = 5 through i = 1 — each naming the children met, the larger child chosen, the falling passenger’s path and the array after the pass. The amber chips count 1, 1, 1, 1 and 3 swaps, and the census panel sums them to exactly 7, landing the heap with Indrayani 96 at the root.',
    svg: ds62BuildLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'The ledger rewards a second reading, because its shape is the whole point of the section after this one. Four of the five passes cost one swap and stopped — Bhaskar’s pass at i = 2 even stopped a level early, both of his new children sitting under him once Indrayani rose. Only the root’s pass paid in full: Anaya fell all three levels of the height law, 1 → 2 → 4 → 9, the longest walk the tree can offer. The cheap passes outnumber the expensive one four to one, and that is not luck on this list — it is the shape of every heap: most nodes stand low, where walks are short, and the build visits each node exactly once. Hold that fact against the naive insert path, which paid 8 swaps for the same morning, and the next section’s question is already on the table: why does the bottom-up build stay linear while the insert path cannot?',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-HEAP — the scrambled array repaired bottom-up',
    lines: [
      { code: 'BUILD-HEAP(A, n)', note: 'A holds the scrambled arrival list in cells 1…n' },
      { code: '  for i ← ⌊n/2⌋ down to 1', note: 'the internal nodes, last to first — the leaf band ⌊n/2⌋ + 1 … n is skipped' },
      { code: '    SIFT-DOWN(A, i, n)', note: 'both subtrees below i are already heaps — the loop’s invariant' },
    ],
    note: 'On the ten-list the loop runs i = 5, 4, 3, 2, 1 — Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven swaps in all, and the array lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified as a max-heap.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The invariant — lawful subtrees below, one doubtful seat above',
    text: 'The build loop’s correctness is an induction in plain clothes. Base: the leaf band is a row of one-passenger heaps, so the loop starts with its work already half done. Step: when the loop reaches seat i, every seat below it has been repaired — the passes ran from ⌊n/2⌋ downward — so the sift-down at i merges two lawful heaps under one possibly-unlawful root, which is precisely the situation SIFT-DOWN was built for. When the loop ends at i = 1, the root’s own pass has run, and the whole array is a heap — engine-verified on the ten-list, every parent at least as urgent as both children. Break the order — sift the root before its subtrees are heaps — and the induction’s premise fails: the walk still terminates, but it does not build.',
  },
]
