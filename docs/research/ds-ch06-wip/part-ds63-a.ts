import type { Block } from '../../../src/data/library/types'

/* Seat 6.3 — “The Priority Queue in Practice”. Part A: the builder
   ds63AdtCensusSvg() (the five ADT verbs priced on the heap — the verb
   chips, the mechanism lines, the O(1)/O(log n) cost pills and the
   height’s 3-level ledger) + the FIRST third of the lesson: the opening
   (the debt recited from 4.2’s confession and 6.2’s close, the standing
   register of the built heap), the ADT census (the five verbs named on
   chapter 1’s operations-named, representation-hidden contract and priced
   on the heap, the two-substrate price table, the representation-hidden
   insight, the pseudocode, Illustration 1 and the census misreads). */

/* ------------------------------------------------------------------ */
/* THE ADT CENSUS — the priority queue’s five verbs priced on the      */
/* heap of the morning build. Each row: the verb chip (a blue pill     */
/* whose width is computed from its label), the verb’s action on the   */
/* monsoon waitlist, the mechanism line naming the sift it owes, and   */
/* the cost pill — emerald O(1) for the two reading verbs, amber      */
/* O(log n) for the three writing verbs that end in a sift. The       */
/* ledger line names the only bill worth counting: the height         */
/* ⌊log₂ 10⌋ = 3 levels at the morning census.                        */
/* ------------------------------------------------------------------ */
function ds63AdtCensusSvg(): string {
  const W = 980
  const H = 470

  /* the verb chip — a blue pill whose width is computed from its label */
  const chip = (x: number, y: number, label: string): string => {
    const w = label.length * 7.2 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* the cost pill — emerald when the verb is free, amber when it owes a sift */
  const pill = (x: number, y: number, label: string, fast: boolean): string => {
    const w = label.length * 7.4 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + (fast ? '#059669' : '#d97706') + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* one census row: the verb, its action, its mechanism, its price */
  const row = (y: number, verb: string, action: string, mech: string, cost: string, fast: boolean): string => {
    const w = cost.length * 7.4 + 22
    return (
      '<rect x="24" y="' + y + '" width="932" height="58" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      chip(40, y + 16, verb) +
      '<text x="212" y="' + (y + 26) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + action + '</text>' +
      '<text x="212" y="' + (y + 45) + '" font-size="12" fill="#64748b">' + mech + '</text>' +
      pill(940 - w, y + 16, cost, fast)
    )
  }

  const rows =
    row(100, 'insert', 'book a new passenger onto the waitlist', 'write at seat n + 1, then sift up — at most ⌊log₂ n⌋ levels of repair', 'O(log n)', false) +
    row(168, 'extract-max', 'serve the most urgent passenger, and remove them', 'read the root, move the last leaf to seat 1, sift down — at most ⌊log₂ n⌋ levels', 'O(log n)', false) +
    row(236, 'peek', 'look at the most urgent passenger without serving', 'one read at seat 1 — the root lives at a fixed address', 'O(1)', true) +
    row(304, 'isEmpty', 'ask whether the waitlist holds anyone at all', 'one test of the count — nothing else is needed', 'O(1)', true) +
    row(372, 'change-priority', 're-score a passenger already on the list', 'rewrite the key at its seat, then one sift — up if raised, down if lowered', 'O(log n)', false)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The ADT census plate: the priority queue’s five verbs named with their actions on the monsoon waitlist and their prices on the heap — insert, extract-max and change-priority in amber at O of log n, each ending in a sift bounded by the height, and peek and isEmpty in emerald at O of 1, one read at the root’s fixed seat and one test of the count; the ledger line names the height, the floor of log base 2 of 10, as 3 levels." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The ADT census — five verbs priced on the heap</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">chapter 1’s contract rides a heap for the first time — the verbs named, the representation hidden — and beside each verb the heap’s honest price</text>' +
    rows +
    '<text x="20" y="454" font-size="12" fill="#334155">the honest ledger: the height is the only bill worth counting — at the census n = 10 that is ⌊log₂ 10⌋ = 3 levels, and peek and isEmpty never pay it</text>' +
    '</svg>'
  )
}

export const blocks63a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 6.2 ended with the discipline in the desk’s hands: the sift up that repairs an arrival, the sift down that repairs a serve, and the bottom-up build that repaired a whole scrambled morning at once — exactly 7 swaps for the ten-name list, each walk named hop by hop. But a discipline is not a purpose. Nobody heaps a list to admire its shape; the complete tree and its ⌊i/2⌋ arithmetic were always in service of a queue — and not just any queue, but the one this book has owed since chapter 4. Lesson 4.2 shipped the priority queue as the queue family’s honest confession: serve the most urgent first, whenever they arrived — and it priced its own naive substrate without flinching. An unsorted array inserts in O(1) but serves only by scanning every remaining candidate: n reads a serve at a census of n, the O(n) walk named right there, in the confession itself, as chapter 6’s debt. Chapter 5 stood on the doorstep and pointed at the complete tree. This lesson is the receipt — the debt read back, line by line, and marked paid.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops, and each stop is a census of one kind. First the verbs: the priority queue as a contract — insert, extract-max, peek and isEmpty, plus the fifth verb change-priority that no real waitlist can live without — each priced on the heap, each hiding the machinery that carries it, exactly as chapter 1’s law demands. Second the promise kept: chapter 4’s serve priced honestly on both substrates — the scan’s 10 reads set against the heap’s 2 swaps on the witnessed serve, with the height’s 3-level bound standing over both. Third the witness: Harsh, re-scored overnight from 31 to 92, riding the promotion the sift up was built for — the change-priority verb in its full coat, walked swap by swap with both passengers named at each hop. Fourth the dialects: the max form this book’s waitlist rides and the min form the schedulers and the shortest-path walkers ride — the same machinery with the comparison flipped, cross-referenced to the books that own those subjects and never duplicated here. Fifth the register: the after-state census, what the array reads after one operation — the standing examination question — closing on the door to chapter 7’s hash table.',
  },
  {
    kind: 'para',
    text: 'Set the standing state first, because every walk in this lesson starts from the same page. The morning list — ten waitlisted passengers in arrival order: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96 and Jayant 26, higher scores meaning more urgent — was heapified once in lesson 6.2’s build witness, bottom-up, i running from ⌊10/2⌋ = 5 down to 1, at a cost of exactly 7 swaps. The register has stood at [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] ever since: the medical emergency at the root, the quiet passenger at seat 8 whose condition is about to change overnight, and a height of ⌊log₂ 10⌋ = 3 — three levels of repair available, and never more, whatever the day brings. The desk’s question is no longer how to build the heap or how to repair it. It is what the heap is for — and the answer is a queue.',
  },

  { kind: 'heading', text: 'The priority queue as a contract — the census of verbs' },

  {
    kind: 'para',
    text: 'Return to chapter 1’s discipline for a moment, because this is the first lesson where it carries real weight. An abstract data type is a contract with two clauses: the operations are named — what can be done is public — and the representation is hidden — how it is done is the implementer’s private business. The stack was named that way, and the queue, and every structure since: the caller speaks verbs, the structure answers. The priority queue’s contract is short to state. A set of elements, each carrying a key — here, a waitlist of passengers, each carrying a priority score, higher meaning more urgent. Four verbs are the core. insert adds an element with its key. extract-max removes and returns the element with the largest key. peek returns the largest key’s element without removing it. isEmpty asks whether the set holds anything at all. And a fifth verb earns its seat on any real waitlist: change-priority, which rewrites the key of an element already on the list — because conditions change overnight, and a queue that cannot re-score its passengers is a queue that serves stale urgency.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE PRIORITY QUEUE ADT — the verbs named, the representation hidden',
    text: 'insert(S, x) — add element x, with its key, to the set S. extract-max(S) — remove and return the element of S with the largest key. peek(S) — return that element without removing it. isEmpty(S) — ask whether S is empty. change-priority(S, x, k) — set the key of the element x to the new value k. Five verbs, and not one of them mentions an array, a tree or a swap: the contract is silent on machinery, and any substrate that honours it — chapter 4’s unsorted array, the heap of this chapter, structures this book will never build — is a priority queue. The min form mirrors the naming — extract-min, peek at the smallest key — and the two dialects are told apart honestly in the fourth section of this lesson.',
  },
  {
    kind: 'para',
    text: 'Now price each verb on the heap, because a contract without prices is a promise without a receipt. peek is the cheapest verb the heap will ever answer: the max form stores its most urgent passenger permanently at index 1 — that is the whole content of the heap property, lesson 6.1’s law that every node outranks its children — so peek reads seat 1 and is done: one read, O(1), no repair owed. isEmpty is cheaper still: one test of the count, whether the register holds zero passengers or more. The other three verbs all write, and every write on a heap risks the property — so every one of them ends in a sift, and the sift is bounded by the height: at most ⌊log₂ n⌋ levels of repair, which is 3 at the morning census of ten. insert writes the newcomer at seat n + 1 and sifts up. extract-max reads the root, moves the last leaf into the vacated seat 1 and sifts down. change-priority rewrites one seat’s key and then sifts exactly one way — up if the key was raised, down if it was lowered — because only one direction can have been broken.',
  },
  {
    kind: 'figure',
    caption: 'The ADT census: the priority queue’s five verbs — insert, extract-max, peek, isEmpty and change-priority — each named with its action on the monsoon waitlist and priced on the heap, the two one-read verbs O(1) in emerald and the three sift-bounded verbs O(log n) in amber; the ledger line names the only bill worth counting, the height ⌊log₂ 10⌋ = 3.',
    svg: ds63AdtCensusSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate the way an implementer reads it. Three verbs — insert, extract-max, change-priority — carry the amber pill, and the amber pill means the same thing every time: the verb writes, the write risks the heap property, the repair is a sift, and a sift walks parent-and-child seats along a single root path, which on a complete tree of n nodes is at most ⌊log₂ n⌋ levels long — 3 at the morning census. Two verbs — peek and isEmpty — carry the emerald pill, and they pay nothing because the heap’s shape already did the work in advance: the maximum lives at a fixed, known address, and the count is a number any honest register keeps. That asymmetry is the entire economic argument of the chapter. The heap is a structure that pays a small repair bill on every change so that the question “who is most urgent?” never costs a search. Chapter 4’s array answered that question with the scan; the heap answers it before it is even asked.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'priority queue', def: 'The ADT that serves by key rather than by arrival: insert, extract-max, peek and isEmpty, with change-priority as the fifth verb real waitlists need — chapter 4 named it the member of the queue family that breaks the line on purpose.' },
      { term: 'insert', def: 'Add an element with its key. On the heap: write at seat n + 1, then sift up — at most ⌊log₂ n⌋ levels; lesson 6.2’s witness booked Kiran 91 with exactly 2 swaps.' },
      { term: 'extract-max', def: 'Remove and return the element with the largest key. On the heap: read seat 1, move the last leaf to the root, sift down; lesson 6.2’s witness served Indrayani 96 with exactly 2 swaps.' },
      { term: 'peek', def: 'Return the most urgent element without removing it. On the heap: one read at index 1 — O(1), because the heap property parks the maximum at a fixed seat.' },
      { term: 'isEmpty', def: 'Ask whether the queue holds any element at all. One test of the count — O(1) on any honest representation.' },
      { term: 'change-priority', def: 'Rewrite the key of an element already on the list, then repair: sift up if the key was raised, down if it was lowered — at most ⌊log₂ n⌋ levels; this lesson’s witness promotes Harsh in exactly 2 swaps.' },
      { term: 'the max form', def: 'The dialect this book’s waitlist rides: every node’s key ≥ its children’s, the maximum at the root, extract-max as the serve verb, and a raised key as the promoting change.' },
      { term: 'the min form', def: 'The mirror dialect: every node’s key ≤ its children’s, the minimum at the root, extract-min as the serve verb — the schedulers’ earliest deadlines and Dijkstra’s nearest stations ride it.' },
    ],
  },
  {
    kind: 'para',
    text: 'The contract’s silence on machinery deserves one more look, because it is the silence that lets two substrates share one name — and the price table is where they differ. Chapter 4’s unsorted array is a legal priority queue: it can insert, extract-max, peek and isEmpty with the best of them. Its insert is even cheaper than the heap’s — one write at the end, O(1), no repair at all, because an array that keeps no order never has order repaired. change-priority is equally cheap on it, for the same reason: overwrite the key and walk away, no sift owed. But the serve verbs expose the whole difference. peek, on the unsorted array, is a scan — the maximum could sit anywhere, so finding it means visiting every seat. extract-max is the scan plus the removal: O(n), every serve, forever. The heap inverts the ledger: it pays O(log n) on every write so that the reads it lives for cost one. That is not a violation of the contract — it is the contract’s whole point.',
  },
  {
    kind: 'table',
    caption: 'One contract, two substrates, two bills — the five verbs priced on chapter 4’s unsorted array and on the heap',
    head: ['The verb', 'On 4.2’s unsorted array', 'On the heap', 'The law behind the difference'],
    rows: [
      ['insert', '$O(1)$ — one write at the end', '$O(\\log n)$ — write, then sift up', 'order kept is order repaired: the heap pays on arrival'],
      ['extract-max', '$O(n)$ — the scan of all candidates, every serve', '$O(\\log n)$ — one read, then sift down', 'the heap stores just enough order to serve without searching'],
      ['peek', '$O(n)$ — the scan again: the maximum hides anywhere', '$O(1)$ — one read at seat 1', 'the heap property parks the maximum at a fixed address'],
      ['isEmpty', '$O(1)$ — one test of the count', '$O(1)$ — one test of the count', 'a count is a count on any substrate'],
      ['change-priority', '$O(1)$ — overwrite the key, no order kept', '$O(\\log n)$ — rewrite, then sift one way', 'the heap must repair what the array never stored'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The representation-hidden clause — the heap is a private detail',
    text: 'Chapter 1’s law was never decorative. The desk’s caller — the clerk who shouts insert, extract-max, peek — never learns whether the waitlist lives in a plain array, a heap, or a chain of paper slips; the verbs are the public face, and the prices are the fine print that decides which representation to rent. Chapter 4 rented the unsorted array and paid the scan on every serve; this chapter rents the heap and pays the height on every write. The ADT is the same object in both chapters — the same verbs, the same promises — and that is exactly why the improvement is honest: the contract did not change, the machinery did. And when the Operating Systems book’s scheduler or the Algorithms book’s shortest-path walker calls extract on a priority structure, they too are speaking this lesson’s verbs; the coat differs, the contract is one.',
  },
  {
    kind: 'algorithm',
    title: 'The five verbs on the heap — the desk’s day in pseudocode',
    lines: [
      { code: 'PEEK(H): return H[1]', note: 'the maximum lives at seat 1 — the heap property is the address' },
      { code: 'ISEMPTY(H): return H.count = 0', note: 'one test of the count — no walk at all' },
      { code: 'INSERT(H, x): H.count ← H.count + 1 · H[H.count] ← x · SIFT-UP(H, H.count)', note: 'write at the next free seat, then repair upward' },
      { code: 'EXTRACT-MAX(H): best ← H[1] · H[1] ← H[H.count] · H.count ← H.count − 1 · SIFT-DOWN(H, 1) · return best', note: 'one read, the last leaf to the root, repair downward — 6.2’s witnessed serve' },
      { code: 'CHANGE-PRIORITY(H, i, k): H[i] ← k · if k raised the old key: SIFT-UP(H, i) · else: SIFT-DOWN(H, i)', note: 'rewrite one seat, then sift exactly one way — only one direction can be broken' },
    ],
    note: 'SIFT-UP and SIFT-DOWN are lesson 6.2’s discipline, invoked here as subroutines: the queue’s verbs are one line each beside the repairs they call. Every verb is one read or one write plus at most ⌊log₂ n⌋ levels of repair — the heap’s whole price list, and the height is 3 at the morning census.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One morning, four verbs, one receipt',
    steps: [
      'Take the register as the build left it: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — ten passengers, height ⌊log₂ 10⌋ = 3, the count standing at 10.',
      'So, open the day with the two emerald verbs: isEmpty answers no — one test of the count, nothing else consulted — and peek reads seat 1 and answers Indrayani 96 without touching the register: the medical emergency is the most urgent this morning, and finding her cost one read.',
      'Now, the arrival, recited from lesson 6.2’s witness as a price: Kiran 91 books the 11:40, the desk writes at seat 11, and the newcomer rides exactly 2 swaps up — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96. The bill: 2 swaps against the height’s 3 levels.',
      'Check the serve, likewise witnessed: extract-max returns Indrayani 96 — one read — and repairs by moving the last leaf, Jayant 26, to the root and sifting down exactly 2 swaps: with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), landing [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — the pre-insert shape with Kiran at the root where Indrayani stood.',
      'Hence the morning’s receipt: one test, one read, 2 swaps, 2 swaps — a whole working day priced at 4 swaps of repair, against the two scans chapter 4’s array would have run at 10 reads a serve on this census. The fifth verb, change-priority, is the next section’s witness.',
    ],
    answer: 'One morning’s honest receipt: isEmpty and peek cost one test and one read; the insert and the extract cost 2 swaps each — 4 swaps of repair for the whole day, against the scan’s 10 reads a serve.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three census misreads, named before they cost marks',
    text: 'First, the heap does not make every verb O(1) — the heap makes the reads it lives for cheap and charges the writes: insert, extract-max and change-priority all owe a sift, and the honest price of each is O(log n). A candidate who answers O(1) across the board has priced the root’s address and forgotten the repair that keeps the address true. Second, extract-max is not a sort: one serve returns one passenger, and producing all ten in urgency order means ten serves, O(n log n) in full — the sorting family that fact funds is the Algorithms book’s subject, cross-referenced at 6.2’s close and never duplicated here. Third, change-priority is not a rebuild: the desk rewrites one seat and sifts along one path — Harsh’s promotion will cost 2 swaps, not the build’s 7 — because the rest of the heap never stopped being a heap.',
  },
  {
    kind: 'para',
    text: 'The census is closed and the price list is public: two verbs free, three verbs priced at the height. What remains is the receipt the chapter was founded on — the promise chapter 4 wrote into its own confession and chapter 5 repeated on the doorstep. The scan was priced at all n candidates per serve; the heap has just promised one read and ⌊log₂ n⌋ levels. The next section runs both structures on the same morning and reads the debt paid in full.',
  },
]
