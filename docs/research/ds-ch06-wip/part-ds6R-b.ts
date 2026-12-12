import type { Block } from '../../../src/data/library/types'

/* Seat 6.R — “Unit 6 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the census and the address arithmetic (Illustration 3 + the address
   register + the locality theorem); the build-heap 7-swap ledger
   (Illustration 4, the BUILD-MAX-HEAP and SIFT-DOWN algorithms, the
   linear-build derivation, the naive 8-swap ledger against the 7);
   Kiran 91’s 2-swap insert (Illustration 5 + the SIFT-UP algorithm);
   Indrayani 96’s 2-swap serve with the improvement receipt (Illustration
   6); Harsh’s 2-swap promotion to 92 (Illustration 7); and the closing
   walks’ ledger table. */

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat, so this section re-runs the unit’s witnesses the way the seats first ran them: swap by swap, census by census, cell by cell. Treat each witness as a drill. Cover the paragraph beneath its name with your hand, recite what you believe the numbers were, then check — the recital you get wrong is the seat to reopen tonight, and the recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter; nothing new is derived here except by one honest step, and nothing is asserted that the seats did not walk.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the laws were not merely stated but executed against the railway’s own data. The census proves the encoding on ten named passengers. The build proves that a scrambled list becomes a lawful heap in 7 counted swaps. The insert and the serve prove the two sifts at exactly 2 swaps apiece. The promotion proves the change-priority verb on the same machinery. And the naive-versus-bottom-up census — 8 against 7 — proves the build’s honesty. Six receipts, and the review walks them in dependency order: the address first, because every walk below is a walk along its edges.',
  },

  {
    kind: 'para',
    text: '**Witness one — the census and the address.** The founding witness is the morning list itself, seated in the tree. Arrival order, with priorities: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — cells 1 through 10, higher scores more urgent. The shape is chapter 5’s complete tree: levels 0 through 2 hold the first seven passengers — 1 + 2 + 4 = 7 — and level 3 holds the last three left to right, so the height is ⌊log₂ 10⌋ = 3, because 2³ = 8 ≤ 10 < 16 = 2⁴. The address arithmetic then does all the navigation the unit will ever need. And note, before the build, that the arrival array is not yet a heap: Anaya 42 sits at the root with Bhaskar 87 beneath her — the law is broken at cell 1 already.',
  },

  {
    kind: 'formula',
    name: 'The heap’s address — the array laws',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent at ⌊i/2⌋, children at 2i and 2i + 1. On the ten-list: node 4’s children at 8 and 9 — Harsh 31 and Indrayani 96 in the arrival seating; node 9’s parent at 4; node 5’s parent at 2. No pointers, no links — kinship as multiplication and halving.',
  },

  {
    kind: 'formula',
    name: 'The leaf band',
    latex: '\\lfloor n/2 \\rfloor + 1 \\le i \\le n',
    note: 'At n = 10: cells 6…10 hold the five leaves — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 in the arrival seating — and cells 1…5 the internal nodes. A leaf is a one-node heap already, which is why the build starts one cell below the band.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The census and the address, cold',
    steps: [
      'Take the census first: ten passengers, cells 1…10 in arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — seated in the complete tree: levels 0–2 full with 7 nodes, level 3 holding 3 left to right, height ⌊log₂ 10⌋ = 3.',
      'So, read the arithmetic at the pinned nodes: node 4’s children sit at 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96 in the arrival seating; node 9’s parent sits at ⌊9/2⌋ = 4, and the check is built in — 9 = 2 · 4 + 1 names node 9 the right child of node 4; node 5’s parent sits at ⌊5/2⌋ = 2, Bhaskar’s cell.',
      'Now, mark the leaf band by arithmetic alone: ⌊10/2⌋ + 1 = 6, so cells 6…10 are the leaves — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — and cells 1…5 are the internal nodes the build will visit, in reverse.',
      'Check the property against this seating: Anaya 42 at cell 1 is outweighed by Bhaskar 87 at cell 2 — the max-heap law fails at the root itself, so the arrival array is a tree but not yet a heap; heapifying it is witness two’s work.',
      'Hence the census closes with the root’s promise in preview: once the build lands Indrayani 96 at cell 1, reading the most urgent passenger costs one access — O(1) — and every walk below rides the same three laws: parent ⌊i/2⌋, children 2i and 2i + 1, leaves at ⌊n/2⌋ + 1 … n.',
    ],
    answer: 'Cells 1…10: 42, 87, 19, 65, 8, 53, 74, 31, 96, 26. Node 4 → children 8 and 9; node 9 → parent 4; node 5 → parent 2. Leaf band 6…10 (Farid, Gauri, Harsh, Indrayani, Jayant), internal cells 1…5. Height ⌊log₂ 10⌋ = 3; the arrival seating is not yet a heap — 42 < 87 at the root.',
  },

  {
    kind: 'table',
    caption: 'The address register — the pinned nodes read cold, with the passengers seated on the arrival tree. Every entry is arithmetic, never memory.',
    head: ['The node', 'Its parent', 'Its children', 'Who sits there (arrival seating)', 'Leaf or internal'],
    rows: [
      ['node 4', 'cell 2', 'cells 8 and 9', 'Divya 65, with Harsh 31 and Indrayani 96 below', 'internal'],
      ['node 5', 'cell 2', 'cell 10 only — 11 lies beyond n = 10', 'Esha 8, with Jayant 26 below', 'internal'],
      ['node 9', 'cell 4', 'none — cells 18 and 19 lie beyond n', 'Indrayani 96, the medical emergency', 'a leaf of level 3'],
      ['nodes 6…10', '— the band ⌊n/2⌋ + 1 … n', 'none — children lie beyond n', 'Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26', 'the five leaves'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The law is local, and that is the whole trick',
    text: 'The heap property is local — it speaks only of a node and its children — and partial — it says nothing about siblings or cousins. From that weak-looking law the root’s maximality follows by the path argument: for any node x, walk parent-links from x up to the root; the property makes every ancestor at least x’s priority, so the root’s priority is at least x’s — for every x, in one argument. That is why Indrayani 96 sits at cell 1 of the built heap, why peek is O(1), and why nothing needed sorting: the extreme is pinned by a chain of local laws, not a global comparison. The same locality is why repairs are cheap — a verb breaks the law at one place, and the sift walks one path, never the whole tree.',
  },

  {
    kind: 'para',
    text: '**Witness two — the build.** The build witness takes the scrambled arrival order — a lawful complete tree with the law broken — and repairs it bottom-up: for i = ⌊10/2⌋ = 5 down to 1, sift node i down. The order is the leaf band’s gift: every leaf is already a one-node heap, so the work begins at the last internal node, cell 5, and walks toward the root. The engine’s count is exactly 7 swaps, and the ledger below walks every one of them.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-MAX-HEAP with SIFT-DOWN — the bottom-up heapify',
    lines: [
      { code: 'BUILD-MAX-HEAP(A, n)', note: 'the bottom-up heapify — from the last internal node up to the root' },
      { code: '  for i ← ⌊n/2⌋ down to 1', note: 'n = 10: i runs 5, 4, 3, 2, 1 — the leaf band is skipped entire' },
      { code: '    SIFT-DOWN(A, i, n)', note: 'each internal node is pushed down until it outweighs its children' },
      { code: 'SIFT-DOWN(A, i, n)', note: 'the repair of one node’s law, against the stronger child' },
      { code: '  while i has a child: 2i ≤ n', note: 'the leaf band ends the walk by arithmetic alone' },
      { code: '    c ← the child of i holding the larger priority', note: 'the stronger child is the one the law must respect first' },
      { code: '    if A[i] ≥ A[c] then stop', note: 'the law holds here — and below, by the build’s order' },
      { code: '    swap A[i] ↔ A[c];  i ← c', note: 'one swap, one level down — the walk’s unit of cost' },
    ],
    note: 'On the ten-list the engine counts exactly 7 swaps: four cells spend one apiece, and the root spends three. The landing is [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — engine-verified a max-heap.',
  },

  {
    kind: 'table',
    caption: 'The build ledger — i = 5 down to 1 on the arrival order, every swap named. Total: exactly 7 swaps.',
    head: ['The step i', 'The node seated', 'The walk', 'Swaps this step', 'The array after the step'],
    rows: [
      ['5', 'Esha 8', '8 under her child Jayant 26 — one swap, then the leaf band ends the walk', '1', '[42, 87, 19, 65, 26, 53, 74, 31, 96, 8]'],
      ['4', 'Divya 65', '65 under the stronger child Indrayani 96 — one swap, then a leaf', '1', '[42, 87, 19, 96, 26, 53, 74, 31, 65, 8]'],
      ['3', 'Chinmay 19', '19 under the stronger child Gauri 74 — one swap, then a leaf', '1', '[42, 87, 74, 96, 26, 53, 19, 31, 65, 8]'],
      ['2', 'Bhaskar 87', '87 under the stronger child Indrayani 96 — one swap; then 87 ≥ 65 and 26, stop', '1', '[42, 96, 74, 87, 26, 53, 19, 31, 65, 8]'],
      ['1', 'Anaya 42', '42 under 96 (1 → 2), then under 87 (2 → 4), then under 65 (4 → 9) — a leaf at last', '3', '[96, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the last row twice, because it carries the build’s whole character. Anaya 42 — the root of the arrival seating, the first name on the list — is the passenger the heap demotes: three swaps in one straight descent, 1 → 2 → 4 → 9, landing as a leaf beside Esha 8. The root’s step is the expensive one because it sifts through the tallest subtree; the four steps below it spend one apiece because their subtrees are short. That distribution is not an accident of this list — it is the linear bound’s whole engine, as the derivation below makes exact.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The build ledger, walked',
    steps: [
      'Take the opening: i = 5 — Esha 8, the last internal node, sits over her only child Jayant 26 in cell 10; 8 < 26, so the pair swaps, Esha lands in the leaf band and the step costs 1.',
      'So, the middle steps: i = 4 — Divya 65 sits over Harsh 31 and Indrayani 96, the stronger child is Indrayani, swap, Divya lands at cell 9, cost 1; i = 3 — Chinmay 19 sits over Farid 53 and Gauri 74, the stronger child is Gauri, swap, Chinmay lands at cell 7, cost 1.',
      'Now, i = 2 — Bhaskar 87 sits over Indrayani 96 and Jayant 26, the stronger child is Indrayani again, swap, Bhaskar lands at cell 4; and there he stops: his children Harsh 31 and Divya 65 are both beneath him, cost 1.',
      'Check i = 1 — Anaya 42 sits over Indrayani 96 and Gauri 74, 96 is stronger, swap, 42 to cell 2; now over Bhaskar 87 and Jayant 26, 87 is stronger, swap, 42 to cell 4; now over Harsh 31 and Divya 65, 65 is stronger, swap, 42 to cell 9, a leaf: the walk ends, cost 3.',
      'Hence the count and the landing: 1 + 1 + 1 + 1 + 3 = 7 swaps, and the heap reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — engine-verified a max-heap: every parent ≥ its children.',
    ],
    answer: 'The build: i = 5, 4, 3, 2 cost 1 swap each; i = 1 cost 3 (Anaya 1 → 2 → 4 → 9). Total exactly 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — a verified max-heap with Indrayani 96 at cell 1.',
  },

  {
    kind: 'derivation',
    title: 'The honest linear build — why 7 swaps is not luck',
    statement: 'The bottom-up build of the ten-passenger list cost exactly 7 swaps, and the naive insert-each path 8. Derive the general law the pair witnesses: the bottom-up build is O(n).',
    steps: [
      { label: 'Count the cheap majority', formula: '\\lceil n/2 \\rceil \\text{ sift at most 1 level}', explanation: 'Half the nodes — on the ten-list, the five leaves at cells 6…10 — are never visited at all, and their parents, ⌈n/2⌉ of them, can sift at most one level: the bottom storey is where the nodes are and the work is not.' },
      { label: 'Halve as you climb', formula: '\\lceil n/4 \\rceil \\le 2 \\text{ levels}, \\; \\lceil n/8 \\rceil \\le 3', explanation: 'A quarter of the nodes sit one storey up and sift at most two levels; an eighth at most three; the crowd thins exactly as the subtrees deepen.' },
      { label: 'Sum the series', formula: '\\sum_{k \\ge 0} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O(n)', explanation: 'The weighted sum collapses: the heights are paid where the nodes are many, and the halving series of node counts beats the slowly growing series of heights.' },
      { label: 'Check against the witnesses', explanation: 'On the ten-list the engine counted 7 bottom-up swaps — four cells at one apiece, the root at three — and 8 on the naive path, whose every arrival can be asked to climb the full height: O(n log n) in general. At ten passengers the gap is one swap, and it widens as the waitlist grows.' },
    ],
    result: 'The bottom-up build is linear — O(n) — because it pays its sifts where sifting is cheap: on the ten-list, 7 swaps against the naive 8, the pinned pair the general law witnesses.',
  },

  {
    kind: 'para',
    text: 'The naive path deserves its own ledger, because the register loves the comparison and the ledger is the comparison’s proof. Build the same ten arrivals the insert-each way — every newcomer appended and sifted up — and count: the engine’s total is exactly 8 swaps, one more than the bottom-up build spent on the identical list. The shape of the ledger is the story: most arrivals spend nothing or one swap, and one arrival — the medical emergency — spends three.',
  },

  {
    kind: 'table',
    caption: 'The naive ledger — the same ten arrivals, built one insert at a time. Total: exactly 8 swaps against the bottom-up 7.',
    head: ['The arrival', 'Joins at cell', 'The sift-up', 'Swaps', 'Running total'],
    rows: [
      ['Anaya 42', '1', 'the root — no parent to ask', '0', '0'],
      ['Bhaskar 87', '2', 'over Anaya 42 (2 → 1) — the root is his', '1', '1'],
      ['Chinmay 19', '3', 'under Bhaskar 87 at once', '0', '1'],
      ['Divya 65', '4', 'over Anaya 42 (4 → 2), stops under Bhaskar 87', '1', '2'],
      ['Esha 8', '5', 'under Divya 65 at once', '0', '2'],
      ['Farid 53', '6', 'over Chinmay 19 (6 → 3), stops under Bhaskar 87', '1', '3'],
      ['Gauri 74', '7', 'over Farid 53 (7 → 3), stops under Bhaskar 87', '1', '4'],
      ['Harsh 31', '8', 'under Anaya 42 at once', '0', '4'],
      ['Indrayani 96', '9', 'over Anaya 42 (9 → 4), over Divya 65 (4 → 2), over Bhaskar 87 (2 → 1)', '3', '7'],
      ['Jayant 26', '10', 'over Esha 8 (10 → 5), stops under Bhaskar 87', '1', '8'],
    ],
  },

  {
    kind: 'para',
    text: 'Set the two landings side by side and the census closes honestly: the bottom-up build lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] and the naive path lands [96, 87, 74, 65, 26, 19, 53, 31, 42, 8] — two different lawful heaps, agreeing at eight of ten cells and trading Farid 53 with Chinmay 19 at cells 6 and 7. Both are max-heaps; the engine verified both, parent by parent. The counts, 7 against 8, are the pinned receipt — and the honest bound is the bottom-up side’s promise: O(n) against the naive O(n log n), a gap that widens as the waitlist grows, because the naive path must ask every arrival to climb while the bottom-up path asks the cheap majority almost nothing.',
  },

  {
    kind: 'para',
    text: '**Witness three — the insert.** The insert witness is the emergency: Kiran, scored 91 by the medical desk, books the 11:40 and joins the built heap at cell 11 — the array grows by one, the shape stays complete, and the law is broken at exactly one place: the newcomer outweighs his parent. The sift-up rule is one sentence: while the newcomer outranks the parent at ⌊i/2⌋, swap. Kiran’s ride is exactly 2 swaps.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-UP — the insert’s repair',
    lines: [
      { code: 'SIFT-UP(A, j)', note: 'the newcomer climbs from cell j' },
      { code: '  while j > 1 and A[⌊j/2⌋] < A[j]', note: 'the law is broken exactly while the parent is outweighed' },
      { code: '    swap A[j] ↔ A[⌊j/2⌋]', note: 'one swap, one level up' },
      { code: '    j ← ⌊j/2⌋', note: 'the parent’s cell — arithmetic, never a pointer' },
    ],
    note: 'Kiran 91’s witnessed ride: 2 swaps, from cell 11 to cell 2, stopping under Indrayani 96 — at most ⌊log₂ 11⌋ = 3 levels were available, and he spent 2.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. Kiran’s two hops',
    steps: [
      'Take the join: Kiran 91 lands at cell 11 of [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; his parent sits at ⌊11/2⌋ = 5 — Jayant 26 — and the law is broken there: 91 > 26.',
      'So, swap 1: Kiran and Jayant trade cells 11 and 5 — Kiran at 5, Jayant parked at 11 in the leaf band — and the walk looks up: the parent at ⌊5/2⌋ = 2 is Bhaskar 87.',
      'Now, swap 2: 91 > 87, so Kiran and Bhaskar trade cells 5 and 2 — Kiran at 2, Bhaskar demoted to 5 — and the walk looks up once more: the parent at ⌊2/2⌋ = 1 is Indrayani 96.',
      'Check the stop: 91 < 96, so the law already holds — the newcomer sits beside Gauri 74 at cell 3, under the root, and the walk ends at exactly 2 swaps, one level inside the height’s 3.',
      'Hence the after-state, the register’s favourite line: the heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — Kiran at cell 2, Bhaskar demoted to 5, Jayant parked at 11, Indrayani still the root.',
    ],
    answer: 'Kiran 91: swap over Jayant 26 (11 → 5), swap over Bhaskar 87 (5 → 2), stop under Indrayani 96 — exactly 2 swaps; the heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
  },

  {
    kind: 'para',
    text: '**Witness four — the serve.** The serve witness is the debt’s collection: Indrayani 96 takes the 11:40 window. Serving the root is one read — O(1), the promise — and then the repair: the last passenger, Jayant 26 at cell 11, moves to the root cell and sifts down against the stronger child until the law holds. The engine’s count is exactly 2 swaps, and the landing is the unit’s most-quoted after-state.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The serve — Jayant’s two swaps',
    steps: [
      'Take the read: cell 1 holds Indrayani 96 — one access, the serve itself — and she leaves the array; the heap shrinks to ten, and the shape is repaired by moving Jayant 26, the last leaf, into cell 1.',
      'So, comparison 1: Jayant’s children sit at cells 2 and 3 — Kiran 91 and Gauri 74 — the stronger child is Kiran, 26 < 91, and swap 1 trades cells 1 and 2: Kiran rises to the root, Jayant falls to cell 2.',
      'Now, comparison 2: Jayant’s children sit at cells 4 and 5 — Divya 65 and Bhaskar 87 — the stronger child is Bhaskar, 26 < 87, and swap 2 trades cells 2 and 5: Bhaskar rises to cell 2, Jayant falls to cell 5.',
      'Check the stop: Jayant’s only child within n = 10 is Esha 8 at cell 10 — 26 > 8, the law holds, and the walk ends at exactly 2 swaps, two comparisons-and-swaps against the height’s 3 levels.',
      'Hence the after-state: the heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the pre-insert shape with Kiran at the root where Indrayani stood, and the debt receipted: 4.2’s scan read all 10 candidates to serve; the heap read one cell and spent 2 swaps.',
    ],
    answer: 'Indrayani 96 served in one read; Jayant 26 to the root, then 2 swaps — with Kiran 91 (Jayant 1 → 2), with Bhaskar 87 (Jayant 2 → 5); landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the scan 10 against the heap’s 2 swaps.',
  },

  {
    kind: 'para',
    text: 'Stop on that last clause, because it is the unit’s whole reason. Lesson 4.2’s waitlist served the most urgent passenger by scanning all n = 10 candidates — ten reads, every serve. The heap serves the root in one read and repairs in at most ⌊log₂ 10⌋ = 3 levels — and the witnessed repair spent 2 swaps. One serve, the two bills side by side: the scan’s 10 reads against the heap’s 1 read plus 2 swaps. That is the improvement promise kept, receipted on the railway’s own passenger, and the cost table in this review’s craft census prints it as the unit’s closing line.',
  },

  {
    kind: 'para',
    text: '**Witness five — the promotion.** The promotion witness is the change-priority verb: Harsh, seated at cell 8 with 31, is re-scored 92 when his condition worsens. The score rises, so the law can break only against his ancestors — the repair is a sift up, the insert’s own machinery, from an interior cell. The ride is exactly 2 swaps.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. Harsh’s promotion to 92',
    steps: [
      'Take the re-score: Harsh’s 31 becomes 92 in cell 8 of the built heap [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — and the law is immediately broken above him: his parent at ⌊8/2⌋ = 4 is Divya 65, and 92 > 65.',
      'So, swap 1: Harsh and Divya trade cells 8 and 4 — Harsh at 4, Divya parked at 8 — and the walk looks up: the parent at ⌊4/2⌋ = 2 is Bhaskar 87.',
      'Now, swap 2: 92 > 87, so Harsh and Bhaskar trade cells 4 and 2 — Harsh at 2, Bhaskar demoted to 4 — and the walk looks up once more: the parent at cell 1 is Indrayani 96.',
      'Check the stop: 92 < 96, so the law holds — Harsh lands under the root, beside Gauri 74 at cell 3, and the walk ends at exactly 2 swaps, the third two-swap witness in a row.',
      'Hence the after-state: the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh at cell 2, Bhaskar at 4, Divya parked at 8, and the root unchanged: a promotion that never threatened the maximum.',
    ],
    answer: 'Harsh 92: swap over Divya 65 (8 → 4), swap over Bhaskar 87 (4 → 2), stop under Indrayani 96 — exactly 2 swaps; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
  },

  {
    kind: 'para',
    text: '**Witness six — the naive against the bottom-up**, already walked above as a ledger, closes the receipts with a census rather than a walk: the same ten arrivals, two builds, 8 swaps one way and 7 the other, two lawful heaps differing only at cells 6 and 7. Six receipts now stand — the census, the build, the insert, the serve, the promotion, the comparison — and the table below files them as the register will ask for them: one line a verb, with the landing array beside the count.',
  },

  {
    kind: 'table',
    caption: 'The walks’ ledger — every witnessed verb, its swap count and its landing. Five walks, twenty-one counted swaps, every one walked above.',
    head: ['The verb', 'Its witness', 'Swaps', 'The landing'],
    rows: [
      ['build — bottom-up', 'i = 5 down to 1 on the arrival order', '7', '[96, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['insert — sift up', 'Kiran 91 joins at cell 11', '2', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['extract-max — sift down', 'Indrayani 96 served; Jayant 26 to the root', '2', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['change-priority — sift up', 'Harsh re-scored 31 → 92 at cell 8', '2', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
      ['build — naive, insert-each', 'the same ten arrivals, one at a time', '8', '[96, 87, 74, 65, 26, 19, 53, 31, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Five receipts, twenty-one counted swaps — 7 + 2 + 2 + 2 + 8 — every one walked above, every one landing a lawful heap, and every one an exercise below. The witnesses are now yours twice over: once from the seats, once from this recital. What the register does with them — the standing families of questions, the after-state register, and the cost table the whole book has been building toward — is the craft census, next.',
  },
]
