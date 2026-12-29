import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 6.2 ended with the tools safely in the desk’s hands. The **sift up** repairs an arrival. The **sift down** repairs a serve. And the **bottom-up build** repaired a whole scrambled morning in one go — exactly 7 swaps for the ten-name list, every walk named hop by hop. But tools are not a purpose. Nobody heaps a list just to admire its shape. The complete tree and its ⌊i/2⌋ arithmetic always worked for one boss: a queue. And not just any queue — the queue this book has owed since chapter 4. Lesson 4.2 shipped the **priority queue** as the queue family’s honest confession: serve the most urgent first, whenever they arrived. It priced its own naive **substrate** — the structure a contract lives on — without flinching. An unsorted array inserts in O(1). But it can only serve by scanning every remaining candidate: n reads a serve at a census of n. That O(n) walk was named right there, in the confession itself, as chapter 6’s debt. Chapter 5 stood at the doorstep and pointed at the complete tree. This lesson is the receipt — the debt read back, line by line, and marked paid.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops, and each stop is a census of one kind. A **census** is just a careful count — everyone named, everything priced. First, the verbs. The priority queue arrives as a **contract** — a short public list of promises: insert, extract-max, peek and isEmpty, plus the fifth verb change-priority, which no real waitlist can live without. Each verb is priced on the heap, and each verb hides the machinery that carries it, exactly as chapter 1’s law demands. Second, the promise kept. Chapter 4’s serve is priced honestly on both substrates — the scan’s 10 reads set against the heap’s 2 swaps on the witnessed serve, with the height’s 3-level bound standing over both. Third, the witness — a live run you can watch, swap by swap, not just a promise on paper. Harsh, re-scored overnight from 31 to 92, rides the promotion the sift up was built for — the change-priority verb in its full coat, walked swap by swap, with both passengers named at each hop. Fourth, the dialects — two ways of speaking one machine. The max form is the one this book’s waitlist rides; the min form is the one the schedulers and the shortest-path walkers ride. Same machinery, the comparison flipped — cross-referenced to the books that own those subjects, never duplicated here. Fifth, the register: the **after-state census** — what the array reads after one operation — the standing examination question, closing on the door to chapter 7’s hash table.',
  },
  {
    kind: 'para',
    text: 'Set the standing state first, because every walk in this lesson starts from the same page. The morning list — ten waitlisted passengers in arrival order: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96 and Jayant 26, higher scores meaning more urgent — was heapified once in lesson 6.2’s build witness. Bottom-up, i running from ⌊10/2⌋ = 5 down to 1, at a cost of exactly 7 swaps. The register has stood at [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] ever since. Ten names, ten scores, one standing shape — that is the page every walk below starts from. The medical emergency sits at the root. The quiet passenger sits at seat 8 — and his condition is about to change overnight. The height is ⌊log₂ 10⌋ = 3: three levels of repair available, and never more, whatever the day brings. So the desk’s question is no longer how to build the heap, or how to repair it. It is what the heap is for. Can you guess? The answer is a queue.',
  },

  { kind: 'heading', text: 'The priority queue as a contract — counting every verb' },

  {
    kind: 'para',
    text: 'Come back to chapter 1’s rule for a moment, because this is the first lesson where it carries real weight. An **abstract data type** is a contract with two clauses. Clause one: the operations are named — what can be done is public. Clause two: the representation is hidden — how it is done is the implementer’s private business. The stack was named that way. So was the queue, and every structure since. The caller speaks verbs; the structure answers. It is like the tea stall at the station: you call out your order, the stall answers with a cup, and you never need to see the kitchen. The priority queue’s contract is short to state. A set of elements, each carrying a **key** — here, a waitlist of passengers, each carrying a priority score, higher meaning more urgent. Four verbs are the core. **insert** adds an element with its key. **extract-max** removes and returns the element with the largest key. **peek** returns the largest key’s element without removing it. **isEmpty** asks whether the set holds anything at all. And a fifth verb earns its seat on any real waitlist: **change-priority** rewrites the key of an element already on the list. Why does it matter? Conditions change overnight. A queue that cannot re-score its passengers is a queue that serves stale urgency.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE PRIORITY QUEUE ADT — the verbs named, the representation hidden',
    text: 'insert(S, x) — add element x, with its key, to the set S. extract-max(S) — remove and return the element of S with the largest key. peek(S) — return that element without removing it. isEmpty(S) — ask whether S is empty. change-priority(S, x, k) — set the key of the element x to the new value k. In five-year-old words: the contract is a menu of five things the queue can do — join, serve the top, look at the top, ask if it is empty, change someone’s number — and the menu never says how the kitchen does it. Five verbs, and not one of them mentions an array, a tree or a swap. The contract is silent on machinery. Any substrate that honours it — chapter 4’s unsorted array, the heap of this chapter, structures this book will never build — is a priority queue. The min form mirrors the naming — extract-min, peek at the smallest key — and the two dialects are told apart honestly in the fourth section of this lesson.',
  },
  {
    kind: 'para',
    text: 'Now price each verb on the heap, because a contract without prices is a promise without a receipt. First, a small picture. A heap is a tidy register: the most urgent passenger is always parked at seat 1, and every level below knows its place. Looking costs nothing. Moving someone can break the tidiness — so every move owes a small repair walk. Now the prices, one verb at a time. peek is the cheapest verb the heap will ever answer. The max form stores its most urgent passenger permanently at index 1. That is the whole content of the **heap property** — lesson 6.1’s law that every node outranks its children. So peek reads seat 1 and is done: one read, O(1), no repair owed. isEmpty is cheaper still. One test of the count — does the register hold zero passengers, or more? The other three verbs all write. And every write on a heap risks the property. So every one of them ends in a sift. And the sift is bounded by the height: at most ⌊log₂ n⌋ levels of repair — which is 3 at the morning census of ten. insert writes the newcomer at seat n + 1 and sifts up. extract-max reads the root, moves the last leaf into the vacated seat 1, and sifts down. change-priority rewrites one seat’s key and then sifts exactly one way — up if the key was raised, down if it was lowered. Only one direction can have been broken.',
  },
  {
    kind: 'figure',
    caption: 'The ADT census plate: the priority queue’s five verbs — insert, extract-max, peek, isEmpty and change-priority — each named with what it does on the monsoon waitlist and what it costs on the heap. The two one-read verbs wear O(1) in emerald; the three sift-bounded verbs wear O(log n) in amber. The ledger line names the only bill worth counting, the height ⌊log₂ 10⌋ = 3.',
    svg: ds63AdtCensusSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate the way a builder reads it. Three verbs — insert, extract-max, change-priority — carry the amber pill. And the amber pill means the same thing every time. The verb writes. The write risks the heap property. The repair is a sift. And a sift walks parent-and-child seats along a single root path. On a complete tree of n nodes, that path is at most ⌊log₂ n⌋ levels long — which is 3 at the morning census. Two verbs — peek and isEmpty — carry the emerald pill. They pay nothing, because the heap’s shape already did the work in advance. The maximum lives at a fixed, known address. And the count is a number any honest register keeps. Can you see the pattern? Amber means a write. Emerald means a look. That asymmetry is the entire economic argument of the chapter. The heap pays a small repair bill on every change, so that the question “who is most urgent?” never costs a search. That is the whole trick. Really. Chapter 4’s array answered that question with the scan. The heap answers it before it is even asked.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'priority queue', def: 'The ADT that serves by key, not by arrival: insert, extract-max, peek and isEmpty, with change-priority as the fifth verb real waitlists need. Chapter 4 named it the member of the queue family that breaks the line on purpose.' },
      { term: 'insert', def: 'Add an element with its key. On the heap: write at seat n + 1, then sift up — at most ⌊log₂ n⌋ levels. Lesson 6.2’s witness booked Kiran 91 with exactly 2 swaps.' },
      { term: 'extract-max', def: 'Remove and return the element with the largest key. On the heap: read seat 1, move the last leaf to the root, then sift down. Lesson 6.2’s witness served Indrayani 96 with exactly 2 swaps.' },
      { term: 'peek', def: 'Return the most urgent element without removing it. On the heap: one read at index 1 — O(1) — because the heap property parks the maximum at a fixed seat. One look, and nothing is owed.' },
      { term: 'isEmpty', def: 'Ask whether the queue holds any element at all. One test of the count — O(1) on any honest representation. Nobody has to walk the list to answer it.' },
      { term: 'change-priority', def: 'Rewrite the key of an element already on the list, then repair: sift up if the key was raised, down if it was lowered — at most ⌊log₂ n⌋ levels. This lesson’s witness promotes Harsh in exactly 2 swaps.' },
      { term: 'the max form', def: 'The dialect this book’s waitlist rides: every node’s key ≥ its children’s, the maximum at the root, extract-max as the serve verb, and a raised key as the promoting change. The biggest sits on top.' },
      { term: 'the min form', def: 'The mirror dialect: every node’s key ≤ its children’s, the minimum at the root, extract-min as the serve verb. The schedulers’ earliest deadlines and Dijkstra’s nearest stations ride it.' },
    ],
  },
  {
    kind: 'para',
    text: 'The contract’s silence on machinery deserves one more look. That silence is what lets two substrates share one name — and the price table is where they differ. Chapter 4’s unsorted array is a legal priority queue: it can insert, extract-max, peek and isEmpty with the best of them. Its insert is even cheaper than the heap’s — one write at the end, O(1), no repair at all. Why? An array that keeps no order never has order repaired. change-priority is equally cheap on it, for the same reason: overwrite the key and walk away, no sift owed. But the serve verbs expose the whole difference. peek, on the unsorted array, is a scan — the maximum could sit anywhere, so finding it means visiting every seat. extract-max is the scan plus the removal: O(n), every serve, forever. The heap turns the ledger upside down. It pays O(log n) on every write, so that the reads it lives for cost one. That is not a violation of the contract. It is the contract’s whole point.',
  },
  {
    kind: 'table',
    caption: 'One contract, two substrates, two bills — the five verbs priced twice: on chapter 4’s unsorted array and on the heap',
    head: ['The verb', 'On 4.2’s unsorted array', 'On the heap', 'The law behind the difference'],
    rows: [
      ['insert', '$O(1)$ — one write at the end', '$O(\\log n)$ — write, then sift up', 'order kept is order repaired — the heap pays on arrival'],
      ['extract-max', '$O(n)$ — the scan of all candidates, every serve', '$O(\\log n)$ — one read, then sift down', 'the heap stores just enough order to serve with no searching at all'],
      ['peek', '$O(n)$ — the scan again: the maximum hides anywhere', '$O(1)$ — one read at seat 1', 'the heap property parks the maximum at a fixed address'],
      ['isEmpty', '$O(1)$ — one test of the count', '$O(1)$ — one test of the count', 'a count is a count, on any substrate at all'],
      ['change-priority', '$O(1)$ — overwrite the key, no order kept', '$O(\\log n)$ — rewrite, then sift one way', 'the heap must repair what the array never stored'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The representation-hidden clause — the heap is a private detail',
    text: 'Chapter 1’s law was never decoration. The desk’s caller — the clerk who shouts insert, extract-max, peek — never learns whether the waitlist lives in a plain array, a heap, or a chain of paper slips. The verbs are the public face. The prices are the fine print that decides which representation to rent. Chapter 4 rented the unsorted array and paid the scan on every serve. This chapter rents the heap and pays the height on every write. The ADT is the same object in both chapters — the same verbs, the same promises. And that is exactly why the improvement is honest: the contract did not change; the machinery did. When the Operating Systems book’s scheduler or the Algorithms book’s shortest-path walker calls extract on a priority structure, they too are speaking this lesson’s verbs. The coat differs. The contract is one.',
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
    title: 'Illustration 1. One morning at the desk — four verbs, one receipt',
    steps: [
      'Take the register exactly as the build left it: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — ten passengers, a height of ⌊log₂ 10⌋ = 3, the count standing at 10.',
      'So, open the day with the two emerald verbs. isEmpty answers no — one test of the count, nothing else consulted. Then peek reads seat 1 and answers Indrayani 96 without touching the register. The medical emergency is the most urgent this morning. Finding her cost one read.',
      'Now, the arrival, recited from lesson 6.2’s witness as a price. Kiran 91 books the 11:40. The desk writes at seat 11, and the newcomer rides exactly 2 swaps up — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96. The bill: 2 swaps against the height’s 3 levels.',
      'Check the serve, likewise witnessed. extract-max returns Indrayani 96 — one read — then repairs by moving the last leaf, Jayant 26, to the root and sifting down exactly 2 swaps: with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), landing [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — the pre-insert shape, with Kiran at the root where Indrayani stood.',
      'Hence the morning’s receipt: one test, one read, 2 swaps, 2 swaps — a whole working day priced at 4 swaps of repair. Chapter 4’s array would have run two scans, at 10 reads a serve on this census. The fifth verb, change-priority, waits for the next section’s witness.',
    ],
    answer: 'One morning’s honest receipt: isEmpty and peek cost one test and one read; the insert and the extract cost 2 swaps each — 4 swaps of repair for the whole day, against the scan’s 10 reads a serve.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three census misreads, named before they cost marks',
    text: 'A misread is a wrong price remembered with confidence. Here are the three, named before they cost marks. First, the heap does not make every verb O(1). The heap makes the reads it lives for cheap, and it charges the writes. insert, extract-max and change-priority all owe a sift — and the honest price of each is O(log n). A candidate who answers O(1) across the board has priced the root’s address — and forgotten the repair that keeps the address true. Second, extract-max is not a sort. One serve returns one passenger. Producing all ten in urgency order means ten serves, O(n log n) in full. The sorting family that fact funds is the Algorithms book’s subject — cross-referenced at 6.2’s close, never duplicated here. Third, change-priority is not a rebuild. The desk rewrites one seat and sifts along one path. Harsh’s promotion will cost 2 swaps, not the build’s 7 — because the rest of the heap never stopped being a heap.',
  },
  {
    kind: 'para',
    text: 'The census is closed, and the price list is public: two verbs free, three verbs priced at the height. What remains is the receipt the chapter was founded on — the promise chapter 4 wrote into its own confession, and chapter 5 repeated on the doorstep. The scan was priced at all n candidates per serve. The heap has just promised one read and ⌊log₂ n⌋ levels. The next section runs both structures on the same morning — and reads the debt paid in full.',
  },
]

/* Seat 6.3 — “The Priority Queue in Practice”. Part B: the builder
   ds63PromotionSvg() (the change-priority witness drawn: the built heap
   with Harsh 31 at seat 8 and his amber ancestor path; the two hops as
   zoomed subtrees — swap 1 with Divya 65 (seat 8 → 4), swap 2 with
   Bhaskar 87 (seat 4 → 2), the stop test under the root 96; and the
   after-state strip [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] with the
   three changed seats marked) + the MIDDLE third of the lesson: the
   improvement promise kept (4.2’s O(n) scan against the heap’s 2-swap
   witnessed serve, the serve derivation, the drain census) and the
   change-priority witness (the promotion walked swap by swap, the swap
   ledger, the pseudocode, the handle insight, Illustrations 2 and 3). */

/* ------------------------------------------------------------------ */
/* THE PROMOTION WITNESS — three panels and an after-state strip.      */
/* Panel 1: the built heap, ten passengers, with Harsh 31 at seat 8    */
/* highlighted amber and his ancestor path 8 → 4 → 2 → 1 dashed.      */
/* Panel 2: HOP 1 — the re-scored Harsh 92 under Divya 65 at seat 4,   */
/* the swap arrow with badge 1, the ghost of the next parent.         */
/* Panel 3: HOP 2 and the stop — Harsh 92 under Bhaskar 87 at seat 2, */
/* the swap arrow with badge 2, the root Indrayani 96 above. The       */
/* strip: the after-state with seats 2, 4 and 8 marked as changed.     */
/* ------------------------------------------------------------------ */
function ds63PromotionSvg(): string {
  const W = 1000
  const H = 522

  /* a passenger box: width computed from its label */
  const box = (cx: number, cy: number, label: string, fill: string, stroke: string, ink: string, dashed: boolean): string => {
    const w = label.length * 6.6 + 14
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 13) + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"' + (dashed ? ' stroke-dasharray="5 3"' : '') + '/>' +
      '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + ink + '">' + label + '</text>'
    )
  }

  const seatTag = (cx: number, cy: number, n: string): string =>
    '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="10.5" fill="#64748b">seat ' + n + '</text>'

  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, dash: boolean): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (dash ? '2' : '1.3') + '"' + (dash ? ' stroke-dasharray="5 3"' : '') + '/>'

  /* a step badge: dark ink on a light disc, r = 11 */
  const badge = (cx: number, cy: number, n: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'

  /* panel 1 — the built heap with the ancestor path */
  const p1 =
    '<rect x="24" y="70" width="332" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="94" font-size="12.5" font-weight="700" fill="#1e293b">BEFORE — the built heap</text>' +
    edge(190, 148, 124, 188, '#d97706', true) + edge(124, 212, 88, 252, '#d97706', true) + edge(88, 276, 56, 316, '#d97706', true) +
    edge(190, 148, 258, 188, '#64748b', false) + edge(124, 212, 156, 252, '#64748b', false) +
    edge(258, 212, 224, 252, '#64748b', false) + edge(258, 212, 292, 252, '#64748b', false) +
    edge(88, 276, 124, 316, '#64748b', false) + edge(156, 276, 190, 316, '#64748b', false) +
    seatTag(190, 112, '1') + seatTag(124, 176, '2') + seatTag(258, 176, '3') +
    seatTag(88, 240, '4') + seatTag(156, 240, '5') + seatTag(224, 240, '6') + seatTag(292, 240, '7') +
    seatTag(56, 304, '8') + seatTag(124, 304, '9') + seatTag(190, 304, '10') +
    box(190, 134, 'Indrayani 96', '#e2e8f0', '#2563eb', '#1e293b', false) +
    box(124, 198, 'Bhaskar 87', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(258, 198, 'Gauri 74', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(88, 262, 'Divya 65', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(156, 262, 'Jayant 26', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(224, 262, 'Farid 53', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(292, 262, 'Chinmay 19', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(56, 326, 'Harsh 31', '#d97706', '#d97706', '#ffffff', false) +
    box(124, 326, 'Anaya 42', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(190, 326, 'Esha 8', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="36" y="370" font-size="12" fill="#334155">Harsh’s ancestor path — seat 8 up to the root —</text>' +
    '<text x="36" y="388" font-size="12" fill="#334155">drawn amber; the re-score lands on him overnight.</text>'

  /* panel 2 — hop 1: the test at seat 4 */
  const p2 =
    '<rect x="372" y="70" width="292" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="384" y="94" font-size="12.5" font-weight="700" fill="#1e293b">HOP 1 — the test at seat 4</text>' +
    seatTag(518, 112, '2 · next') +
    edge(518, 145, 518, 158, '#94a3b8', true) +
    box(518, 132, 'Bhaskar 87', '#e2e8f0', '#94a3b8', '#64748b', true) +
    edge(503, 210, 452, 262, '#64748b', false) + edge(533, 210, 584, 262, '#64748b', false) +
    seatTag(518, 176, 'seat 4') + seatTag(444, 266, 'seat 8') + seatTag(592, 266, 'seat 9') +
    '<line x1="428" y1="258" x2="490" y2="214" stroke="#d97706" stroke-width="1.8" marker-start="url(#ds63h)" marker-end="url(#ds63h)"/>' +
    badge(414, 248, '1') +
    box(518, 196, 'Divya 65', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(444, 286, 'Harsh 92', '#d97706', '#d97706', '#ffffff', false) +
    box(592, 286, 'Anaya 42', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="384" y="326" font-size="12" fill="#1e293b">the write: seat 8 re-scored 31 → 92</text>' +
    '<text x="384" y="346" font-size="12" fill="#1e293b">the test: Harsh 92 vs Divya 65 — 92 wins</text>' +
    '<text x="384" y="366" font-size="12" fill="#334155">swap 1: Harsh rides 8 → 4 · Divya to 8</text>'

  /* panel 3 — hop 2 and the stop */
  const p3 =
    '<rect x="680" y="70" width="296" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="692" y="94" font-size="12.5" font-weight="700" fill="#1e293b">HOP 2 and the stop — seat 2</text>' +
    seatTag(828, 112, 'seat 1 · the root') +
    edge(828, 148, 828, 172, '#64748b', false) +
    edge(813, 210, 762, 262, '#64748b', false) + edge(843, 210, 896, 262, '#64748b', false) +
    seatTag(828, 176, 'seat 2') + seatTag(754, 266, 'seat 4') + seatTag(898, 266, 'seat 5') +
    '<line x1="738" y1="258" x2="800" y2="214" stroke="#d97706" stroke-width="1.8" marker-start="url(#ds63h)" marker-end="url(#ds63h)"/>' +
    badge(724, 248, '2') +
    box(828, 134, 'Indrayani 96', '#e2e8f0', '#2563eb', '#1e293b', false) +
    box(828, 198, 'Bhaskar 87', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(754, 286, 'Harsh 92', '#d97706', '#d97706', '#ffffff', false) +
    box(898, 286, 'Jayant 26', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="692" y="326" font-size="12" fill="#1e293b">the test: Harsh 92 vs Bhaskar 87 — 92 wins</text>' +
    '<text x="692" y="346" font-size="12" fill="#1e293b">swap 2: Harsh rides 4 → 2 · Bhaskar to 4</text>' +
    '<text x="692" y="366" font-size="12" fill="#334155">the stop: 92 under the root 96 — 2 swaps</text>'

  /* the after-state strip — ten cells, three changed */
  const after: string[] = ['Indrayani 96', 'Harsh 92', 'Gauri 74', 'Bhaskar 87', 'Jayant 26', 'Farid 53', 'Chinmay 19', 'Divya 65', 'Anaya 42', 'Esha 8']
  const changed = [false, true, false, true, false, false, false, true, false, false]
  let strip =
    '<text x="20" y="430" font-size="12" font-weight="700" fill="#1e293b">the after-state — [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] · three seats changed (2, 4, 8) · the root untouched</text>'
  for (let i = 0; i < 10; i++) {
    const cx = 63 + i * 94 + 44
    const score = after[i].split(' ')[1]
    const name = after[i].split(' ')[0]
    strip +=
      '<text x="' + cx + '" y="' + 444 + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + (i + 1) + '</text>' +
      '<rect x="' + (63 + i * 94) + '" y="' + 450 + '" width="88" height="56" rx="6" fill="' + (changed[i] ? '#e2e8f0' : 'none') + '" stroke="' + (changed[i] ? '#d97706' : '#94a3b8') + '" stroke-width="' + (changed[i] ? '2' : '1.2') + '"/>' +
      '<text x="' + cx + '" y="' + 474 + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + score + '</text>' +
      '<text x="' + cx + '" y="' + 494 + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + name + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The change-priority witness in three panels and an after-state strip: first, the built heap with Harsh 31 highlighted at seat 8 and his amber ancestor path over Divya 65 at seat 4, Bhaskar 87 at seat 2 and the root Indrayani 96 at seat 1; second, hop one — the re-scored Harsh 92 tested against his parent Divya 65 at seat 4, the comparison won, the swap sending Harsh to seat 4 and Divya to seat 8; third, hop two and the stop — Harsh 92 tested against Bhaskar 87 at seat 2, the swap sending Harsh to seat 2, and the root 96 winning the final test, the walk ending at exactly 2 swaps; the strip reads the after-state 96, 92, 74, 87, 26, 53, 19, 65, 42, 8 with seats 2, 4 and 8 marked as the three changed seats." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<defs><marker id="ds63h" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs>' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The change-priority witness — Harsh’s overnight promotion</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">re-scored 92 at seat 8, Harsh rides two sift-up swaps — over Divya 65, then over Bhaskar 87 — and stops under the root Indrayani 96</text>' +
    p1 + p2 + p3 +
    strip +
    '</svg>'
  )
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'The promise kept — what one serve honestly costs' },

  {
    kind: 'para',
    text: 'Say the debt in full before paying it, because the promise was written in a specific place. Lesson 4.2 shipped the priority queue on its naive substrate — the unsorted array — and priced the serve without blinking. Serve-the-highest must find the highest. An unsorted array stores no order at all. So any unvisited passenger might be the one wanted, and the scan must visit every remaining seat. At the morning census of n = 10 that is 10 reads a serve. At eleven strong, it is 11. And the drain compounds it. The **drain** — serving the whole list dry, one serve after another — costs 10 + 9 + ⋯ + 1 visits, the quadratic bill chapter 4 pinned as 1 + 2 + ⋯ + n in general. Chapter 4 named the escape as a doorstep: chapter 6’s heap, serving in O(log n). Chapter 5 stood on that doorstep and pointed at the complete tree’s height. The debt has sat on the books for two chapters. It comes due now.',
  },
  {
    kind: 'derivation',
    title: 'The serve, priced twice — the scan against the sift',
    statement: 'One verb — extract-max, the serve — priced on the two substrates of the same morning list. The comparison is the chapter’s founding receipt, and every step of it is a law this book has already pinned.',
    steps: [
      { label: 'The scan’s price', formula: 'n \\text{ reads}', explanation: 'On the unsorted array no order is stored, so the maximum could sit at any of the n seats. The scan visits every candidate — 10 reads at the morning census, every serve — and the bill grows by one with every booking.' },
      { label: 'The heap’s read', formula: '1 \\text{ read}', explanation: 'On the heap the maximum is not found — it is parked. The heap property keeps the most urgent passenger at index 1, so the serve begins with one read at a fixed address.' },
      { label: 'The heap’s repair', formula: '\\lfloor \\log_2 n \\rfloor \\text{ levels}', explanation: 'The read empties seat 1. The last leaf moves up to fill it. The sift down walks one level at a time toward the leaves — at most the height, ⌊log₂ 10⌋ = 3 at the morning census.' },
      { label: 'The receipt', formula: 'n \\text{ reads} \\;\\text{against}\\; 1 + \\lfloor \\log_2 n \\rfloor', explanation: 'The scan’s bill is tied to the census; the heap’s bill is tied to the height. Ten reads against one read plus at most three levels — O(n) against O(log n) — the promise chapter 4 wrote, and this chapter keeps.' },
    ],
    result: 'extract-max costs n reads on the unsorted array and 1 read plus at most ⌊log₂ n⌋ levels of repair on the heap: at the morning census, 10 against at most 3 — and the witnessed serve spent 2 swaps, under the bound with one level to spare.',
  },
  {
    kind: 'para',
    text: 'The bound is not the news. The witness is. Lesson 6.2 ran the serve with the whole class watching: Kiran’s emergency booking aboard, the register eleven strong, Indrayani 96 at the root. The desk served her — one read at seat 1 — then moved the last leaf, Jayant 26, into the vacated root to sift down. Swapping with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), stopping at seat 5 with the property restored. The register read [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Two swaps — on a serve the scan would have priced at a walk of every candidate. The heap never hunts for the top. It knows the address, then it tidies up. Set the two bills side by side, and the promise is paid in one line: the scan 10 against the heap’s 2 swaps. The debt was priced at the morning census of ten. The repair was witnessed on the live serve. And even the bound’s 3 levels went unspent.',
  },
  {
    kind: 'table',
    caption: 'One serve, three bills — the same verb priced as debt, bound and witness',
    head: ['The bill', 'What it counts', 'At the morning census', 'The law behind it'],
    rows: [
      ['the 4.2 scan', 'reads to find the maximum on the unsorted array', '10 — every candidate, every serve', 'no order stored, so no seat can be skipped'],
      ['the heap’s bound', 'the read plus the repair’s worst walk', '1 read + at most ⌊log₂ 10⌋ = 3 levels', 'the sift walks one root path of the complete tree'],
      ['the witnessed serve', 'lesson 6.2’s extract-max, counted swap by swap', '1 read + exactly 2 swaps', 'Jayant’s 26 met Kiran 91, then Bhaskar 87, and stopped'],
    ],
  },
  {
    kind: 'formula',
    name: 'The serve price on the heap',
    latex: 'T_{\\text{serve}} \\;=\\; \\underbrace{1}_{\\text{the read}} \\;+\\; \\underbrace{\\lfloor \\log_2 n \\rfloor}_{\\text{the repair}} \\;=\\; O(\\log n)',
    note: 'One read at the root’s fixed address, plus a sift down a single root path of at most the height: 1 + ⌊log₂ 10⌋ = at most 4 counted moves at the morning census, against the scan’s 10 reads. And the drain compounds the difference: 10 serves cost the scan 10 + 9 + ⋯ + 1 = 55 reads, and cost the heap at most 3 levels a serve.',
  },
  {
    kind: 'para',
    text: 'The gap is not a constant. It is a growth law — and the growth law is what makes the promise structural rather than lucky. The scan’s bill is tied to the census: every booking adds a seat the next serve must visit. The heap’s bill is tied to the height: a booking adds a seat and usually nothing else. The height moves only when a whole level fills completely. So the census can double and double again, while the repair gains a single level each time it doubles. That is the shape of the two curves — linear against logarithmic. And it is why the drain differs even more than the serve. Chapter 4’s array pays 10 + 9 + ⋯ + 1 = 55 reads to serve the morning list dry. The heap pays one read a serve, plus at most 3 levels of repair on each of the ten serves — at most 30 level-walks in all, and the bound only shrinks as the list empties. One serve at a time, the difference is a factor. A whole drain at a time, it is a change of order: O(n²) against O(n log n), the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROMISE KEPT — the serve grows with the height, not the census',
    text: 'Chapter 4’s confession was O(n) per serve on the unsorted array. The promise standing at its door was O(log n). The heap keeps it by construction: extract-max is one read at a fixed address, plus a sift down a single root path of a complete tree — and a complete tree of n nodes has height ⌊log₂ n⌋. That is 3 at the morning census of ten, and one more each time the census doubles. The witnessed serve spent 2 swaps. Nothing about the heap is lucky. The height law is chapter 5’s. The address arithmetic is chapter 5’s. The sift discipline is lesson 6.2’s. The improvement is the complete tree’s shape doing what it was always going to do. The debt named in chapter 4 is paid here, in full, with the receipt printed above.',
  },
  {
    kind: 'para',
    text: 'Honesty demands the other column of the ledger be printed too, because the heap did not win every price in the census. The unsorted array still inserts in O(1) — one write, no repair — where the heap pays a sift up on every booking. Lesson 6.2 pinned the same asymmetry inside a single structure: the bottom-up build’s 7 swaps against the naive insert-each path’s 8, on the same ten names. And the gap only grows with the census. So the heap is not cheaper than chapter 4’s array at everything. It is cheaper at the verbs the railway actually lives on. Picture a waitlist that books a passenger once and serves them once. On the array it pays insert O(1) plus extract O(n). On the heap it pays insert O(log n) plus extract O(log n). On paper that is a wash. The win arrives the moment the register is served again and again while new bookings keep arriving. The verb that repeats is the verb the heap makes cheap. And the railway’s day is built on repeats: book rarely, serve constantly. The economic argument was never “the heap is faster”. It is “the heap prices the verb you repeat”.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One serve, two bills — walking the scan against the sift',
    steps: [
      'Take the morning list in its arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it. Then ask both substrates the same question: serve the most urgent.',
      'So, walk the 4.2 bill. The scan opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because an unsorted array promises nothing about the seats not yet read. Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31 — then Indrayani 96 at the ninth seat, the leader so far. And still the tenth visit is owed: Jayant 26. The scan closes at 10 reads — every serve, at this census, forever.',
      'Now, the heap’s bill, as lesson 6.2 witnessed it live. One read at seat 1 returns Indrayani 96 — the medical emergency, served. The repair that follows is a sift down a single root path: the last leaf to the vacated seat, then exactly 2 swaps on the witnessed register — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound, with one level to spare.',
      'Check the ledger: 10 reads against 1 read plus 2 swaps. And the shape of the growth differs even more than the numbers do. The scan’s next booking adds a seat to visit on every future serve. The heap’s next booking adds nothing to any repair — until a whole level fills.',
      'Hence the promise kept, stated as a receipt. Chapter 4 paid n reads to know who is most urgent. The heap pays one read to know it, and ⌊log₂ n⌋ levels to forget it cleanly. The debt was named at the doorstep — and collected in two swaps.',
    ],
    answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap reads the root once and repairs in 2 swaps on the witnessed serve, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
  },

  { kind: 'heading', text: 'The change-priority witness — a promotion overnight' },

  {
    kind: 'para',
    text: 'The census listed a fifth verb, and it is the verb no real waitlist can live without. Conditions change. The passenger who booked yesterday with a mild score is tonight in distress. The desk must re-score the booking — same passenger, same seat on the list, new key. change-priority is that verb: rewrite the key of an element already on the list, then repair. The repair has a direction, and the direction is decided by one comparison. A raised key can only have broken the property upward — the seat’s new key may now outrank its parent — so the repair sifts up. A lowered key can only have broken it downward — the seat may now be outranked by its children — so the repair sifts down. One verb, two directions. Either way, the walk is the same single root path, bounded by the height: at most ⌊log₂ n⌋ levels, which is 3 at the morning census. No other seat is touched. No rebuild is owed. And the rest of the heap never stopped being a heap. One comparison decides the direction. That is the whole rule.',
  },
  {
    kind: 'para',
    text: 'The witness is the chapter’s quietest passenger. Harsh booked with a score of 31. The built register seats him at index 8, in the bottom storey — under Divya 65 at index 4, under Bhaskar 87 at index 2, under the root Indrayani 96. Overnight his condition worsens, and the desk re-scores him at 92. The write itself is one assignment: seat 8 now reads 92. Then the property asks its one question of the seat’s parent: 92 against Divya’s 65. The parent loses. The promotion begins. Watch him climb, one parent at a time.',
  },
  {
    kind: 'figure',
    caption: 'The change-priority witness plate: the built heap with Harsh 31 at seat 8 and his amber ancestor path — over Divya 65 at seat 4, Bhaskar 87 at seat 2, the root Indrayani 96 at seat 1. Then the two hops drawn one at a time: swap 1 with Divya (Harsh rides seat 8 → 4), swap 2 with Bhaskar (seat 4 → 2), the stop test under the root — and the after-state strip [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] with the three changed seats marked.',
    svg: ds63PromotionSvg(),
  },
  {
    kind: 'table',
    caption: 'The promotion’s swap ledger — two hops, two passengers apiece, one stop test',
    head: ['The step', 'The comparison', 'The swap', 'The register after'],
    rows: [
      ['the write', 'seat 8 re-scored: Harsh 31 → 92', 'none yet — one assignment at seat 8', 'the parent Divya 65 at seat 4 is now outranked'],
      ['swap 1', 'Harsh 92 against parent Divya 65 at seat 4', 'Harsh ↔ Divya — Harsh seat 8 → 4, Divya down to 8', 'the next parent: Bhaskar 87 at seat 2'],
      ['swap 2', 'Harsh 92 against parent Bhaskar 87 at seat 2', 'Harsh ↔ Bhaskar — Harsh seat 4 → 2, Bhaskar down to 4', 'the next parent: the root Indrayani 96 at seat 1'],
      ['the stop', 'Harsh 92 against the root Indrayani 96', 'none — 92 falls short, the property holds', 'Harsh lands at seat 2, under the root — exactly 2 swaps'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'CHANGE-PRIORITY, the raised form — the promotion in five lines',
    lines: [
      { code: 'CHANGE-PRIORITY-UP(H, i, k):', note: 'the raised form — i is the seat of the passenger, k the new, larger key' },
      { code: '  H[i] ← k', note: 'the write: one assignment at the known seat' },
      { code: '  while i > 1 and H[i] > H[⌊i/2⌋]:', note: 'the parent test — PARENT(i) = ⌊i/2⌋, chapter 5’s arithmetic' },
      { code: '    swap H[i] with H[⌊i/2⌋] · i ← ⌊i/2⌋', note: 'the hop: both passengers named, the seat climbs one level' },
      { code: '  return — the walk ends at the root or under a larger parent', note: 'Harsh’s walk: 92 over 65, over 87, stops under 96 — 2 swaps' },
    ],
    note: 'The lowered form is the mirror image — rewrite the key, then SIFT-DOWN, comparing the seat against its larger child, exactly lesson 6.2’s discipline. Either direction, the walk is one root path: at most ⌊log₂ n⌋ levels, 3 at the morning census, and Harsh’s promotion spent 2.',
  },
  {
    kind: 'para',
    text: 'Read the after-state the way the last section will teach you to read it — like an examiner. The register after the promotion is [Indrayani 96, Harsh 92, Gauri 74, Bhaskar 87, Jayant 26, Farid 53, Chinmay 19, Divya 65, Anaya 42, Esha 8]. Exactly three seats changed: seat 2 now holds Harsh 92, seat 4 now holds Bhaskar 87, seat 8 now holds Divya 65. Every other passenger stands where the build left them. The root did not move. The promotion never touched the root, because the stop test is honest: 92 falls short of 96. So the sift halts one level under the top, and Indrayani’s medical emergency keeps its place at the head of the list. Two swaps, three seats written, one root untouched — that is the full cost of re-scoring a passenger whose condition changed overnight.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The handle — the hidden clause in change-priority’s price',
    text: 'The pseudocode says “i is the seat” — and quietly hides a real-world problem the contract cannot ignore. How does the desk know Harsh sits at seat 8? The heap certainly will not say. It stores passengers by the heap’s order, not by name. Finding Harsh by name is a scan of all n seats — the very walk the heap exists to avoid. Real implementations keep a **handle**: a small map from passenger to seat, kept fresh on every swap. When Harsh and Divya exchange seats, the handle for each is rewritten alongside the payload. The handle is extra bookkeeping — a second small structure riding beside the heap. It is the honest fine print on the fifth verb: change-priority is O(log n) once the seat is known, and knowing the seat is the handle’s job, not the heap’s. Chapter 7’s hash table is the structure that will make the lookup itself cheap — a doorstep this lesson names without crossing.',
  },
  {
    kind: 'para',
    text: 'Before the section closes, give the mirror direction its own sentence, because examiners love the symmetry. Suppose Harsh’s condition had improved overnight — the score lowered rather than raised. Then the repair would sift down instead. The seat’s key is compared against its larger child, and swapped if the child wins — and again, along the same kind of single root path toward the leaves, at most ⌊log₂ n⌋ levels. The verb is one. The directions are two. And the direction is decided by the single comparison between the old key and the new. That is why the census could price change-priority once, at O(log n), and be honest about both directions. The Dijkstra cross-reference in the next section rides exactly this mirror: on the min form, it is the lowered key that promotes.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The promotion, hop by hop — both passengers named',
    steps: [
      'Take the built register — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the overnight re-score: seat 8, Harsh, 31 → 92. One write. And at once the property has a question for seat 4.',
      'So, the first comparison: the re-scored seat 8 against its parent — PARENT(8) = ⌊8/2⌋ = 4, Divya 65. Harsh’s 92 outranks her. And the max form cannot tolerate a child outranking a parent, so the first swap is forced: Harsh and Divya exchange seats, Harsh riding 8 → 4, Divya settling at 8.',
      'Now, the second comparison: the new seat 4 against its parent — PARENT(4) = ⌊4/2⌋ = 2, Bhaskar 87. Harsh’s 92 outranks 87 as well, so the second swap fires: Harsh rides 4 → 2, Bhaskar settling at 4.',
      'Check the stop: the new seat 2 against its parent — PARENT(2) = ⌊2/2⌋ = 1, the root Indrayani 96. Harsh’s 92 falls short. The while-condition fails, and the sift halts: Harsh lands at seat 2, one level under the root, the property restored everywhere.',
      'Hence the full walk: two comparisons won, two swaps spent, both passengers named at each hop — over Divya 65, then over Bhaskar 87. The after-state reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]: three seats changed, the root untouched, and the whole re-score priced at 2 swaps against the height’s 3 levels.',
    ],
    answer: 'Harsh’s promotion costs exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — and stops under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
  },
  {
    kind: 'para',
    text: 'So the fifth verb is witnessed, and the census closes with every price paid and every walk named. The heap has now shown you its whole working day — booking, serving, re-scoring. And every bill came back the same shape: one read or one write, plus at most the height in repair. What remains is to look up from the railway desk and admit what the structure already is: the same machine half the computing world runs on, wearing other coats. The schedulers ride it. The shortest-path walkers ride it. The next section names the dialects honestly — and points at the books that own them.',
  },
]

/* Seat 6.3 — “The Priority Queue in Practice”. Part C: the two
   SOLUTION builders — ds63CostCurveSvg() (the per-serve chart: the 4.2
   scan’s reads growing linearly with the census against the heap
   repair’s ⌊log₂ n⌋ step line, the witnessed 2-swap serve ringed at
   n = 11, and the drain ledger 55 reads against at most 30 level-walks)
   and ds63CrossRefSvg() (the cross-reference map: the monsoon waitlist
   heap in this book, the Operating Systems book’s ready queue, the
   Algorithms book’s Dijkstra frontier — max form, min form, the
   comparison flipped) + the LAST third: the two dialects and the
   cross-references, the after-state census (the standing exam register,
   Illustration 4, the chapter 7 hash-table doorstep), the quiz (pinned
   key [2, 0, 0, 1, 3]) and the exercises (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE COST CURVE (solution figure) — left panel: one serve priced     */
/* as the census grows, the scan’s reads climbing linearly (red)      */
/* against the heap repair’s ⌊log₂ n⌋ levels stepping up (emerald),   */
/* with the witnessed 2-swap serve ringed in amber at n = 11. Right    */
/* panel: the drain ledger — the array’s 10 + 9 + ⋯ + 1 = 55 reads    */
/* against the heap’s at most 30 level-walks.                         */
/* ------------------------------------------------------------------ */
function ds63CostCurveSvg(): string {
  const W = 960
  const H = 480

  const x = (n: number): number => 76 + (n - 1) * 48
  const y = (c: number): number => 400 - c * 23

  const scanPts: string[] = []
  const heapPts: string[] = []
  for (let n = 1; n <= 11; n++) {
    scanPts.push(x(n) + ',' + y(n))
    const lvl = n === 1 ? 0 : n <= 3 ? 1 : n <= 7 ? 2 : 3
    heapPts.push(x(n) + ',' + y(lvl))
  }

  const scanDots: string[] = []
  const heapDots: string[] = []
  for (let n = 1; n <= 11; n++) {
    scanDots.push('<circle cx="' + x(n) + '" cy="' + y(n) + '" r="3.4" fill="#dc2626"/>')
    const lvl = n === 1 ? 0 : n <= 3 ? 1 : n <= 7 ? 2 : 3
    heapDots.push('<circle cx="' + x(n) + '" cy="' + y(lvl) + '" r="3.4" fill="#059669"/>')
  }

  let ticks = ''
  for (let n = 1; n <= 11; n++) {
    ticks += '<text x="' + x(n) + '" y="418" text-anchor="middle" font-size="10.5" fill="#64748b">' + n + '</text>'
  }
  let yticks = ''
  for (const c of [0, 2, 4, 6, 8, 10]) {
    yticks +=
      '<line x1="66" y1="' + y(c) + '" x2="70" y2="' + y(c) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="60" y="' + (y(c) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + c + '</text>'
  }

  const p1 =
    '<rect x="24" y="66" width="588" height="376" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="90" font-size="13" font-weight="700" fill="#1e293b">ONE SERVE, PRICED AS THE CENSUS GROWS</text>' +
    '<line x1="36" y1="108" x2="62" y2="108" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="68" y="112" font-size="12" fill="#334155">the 4.2 scan — n reads a serve</text>' +
    '<line x1="36" y1="126" x2="62" y2="126" stroke="#059669" stroke-width="2"/>' +
    '<text x="68" y="130" font-size="12" fill="#334155">the heap repair — at most ⌊log₂ n⌋ levels</text>' +
    '<circle cx="49" cy="144" r="5.5" fill="none" stroke="#d97706" stroke-width="2"/>' +
    '<text x="68" y="148" font-size="12" fill="#334155">the witnessed serve — 2 swaps, at n = 11</text>' +
    '<line x1="70" y1="168" x2="70" y2="404" stroke="#64748b" stroke-width="1.4"/>' +
    '<line x1="66" y1="400" x2="574" y2="400" stroke="#64748b" stroke-width="1.4"/>' +
    yticks + ticks +
    '<text x="44" y="290" transform="rotate(-90 44 290)" text-anchor="middle" font-size="11" fill="#64748b">per-serve cost — reads or swap-levels</text>' +
    '<text x="316" y="436" text-anchor="middle" font-size="11" fill="#64748b">the waitlist census n — passengers on the list</text>' +
    '<polyline points="' + scanPts.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<polyline points="' + heapPts.join(' ') + '" fill="none" stroke="#059669" stroke-width="2"/>' +
    scanDots.join('') + heapDots.join('') +
    '<circle cx="' + x(11) + '" cy="' + y(2) + '" r="6.5" fill="none" stroke="#d97706" stroke-width="2"/>' +
    '<text x="548" y="376" text-anchor="end" font-size="12" font-weight="700" fill="#d97706">the witnessed serve — 2 swaps</text>' +
    '<text x="418" y="242" font-size="12" font-weight="700" fill="#dc2626">the scan — n reads a serve</text>' +
    '<text x="392" y="320" font-size="12" font-weight="700" fill="#059669">the repair — ⌊log₂ n⌋ levels</text>'

  const p2 =
    '<rect x="628" y="66" width="308" height="376" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="640" y="90" font-size="13" font-weight="700" fill="#1e293b">DRAINING THE LIST — 10 serves</text>' +
    '<text x="640" y="124" font-size="12.5" font-weight="700" fill="#1e293b">the 4.2 array</text>' +
    '<text x="640" y="144" font-size="12" fill="#334155">10 + 9 + ⋯ + 1 = 55 reads to serve all ten</text>' +
    '<text x="640" y="162" font-size="12" fill="#64748b">quadratic across the drain — ch.4’s pinned sum</text>' +
    '<text x="640" y="198" font-size="12.5" font-weight="700" fill="#1e293b">the heap</text>' +
    '<text x="640" y="218" font-size="12" fill="#334155">one read a serve, at most 3 levels a repair</text>' +
    '<text x="640" y="236" font-size="12" fill="#64748b">at most 30 level-walks in all — O(n log n)</text>' +
    '<rect x="648" y="258" width="128" height="64" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="712" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">55 reads</text>' +
    '<text x="712" y="308" text-anchor="middle" font-size="10.5" fill="#64748b">the array’s whole drain</text>' +
    '<rect x="788" y="258" width="128" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>' +
    '<text x="852" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">at most 30</text>' +
    '<text x="852" y="308" text-anchor="middle" font-size="10.5" fill="#64748b">the heap’s whole drain</text>' +
    '<text x="640" y="354" font-size="12" fill="#334155">double the census: the scan’s bill doubles,</text>' +
    '<text x="640" y="372" font-size="12" fill="#334155">and the repair gains a single level.</text>' +
    '<text x="640" y="404" font-size="12.5" font-weight="700" fill="#1e293b">the gap widens by construction.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost curve for one serve and for the whole drain: on the left, the 4.2 scan’s reads climbing linearly with the census from 1 read at one passenger to 11 reads at eleven, against the heap repair’s floor of log base 2 of n levels stepping from zero to 3, with the witnessed serve of 2 swaps ringed in amber at eleven passengers; on the right, the drain ledger — the array’s ten plus nine down to one, 55 reads in all, against the heap’s one read a serve and at most 3 levels of repair, at most 30 level-walks — and the law that doubling the census doubles the scan while the repair gains a single level." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The promise, drawn — the linear scan against the logarithmic repair</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">one serve priced as the waitlist grows, and the morning list of ten served dry on both substrates</text>' +
    p1 + p2 +
    '<text x="24" y="466" font-size="12" fill="#334155">the promise kept: the serve grows with the height, not the census — O(log n) against O(n), and the drain O(n log n) against O(n²)</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CROSS-REFERENCE MAP (solution figure) — three panels: this      */
/* book’s monsoon waitlist (the max form, Indrayani 96 at the root,   */
/* extract-max, a raised key promotes); the Operating Systems book’s   */
/* ready queue (the highest-priority process served first —           */
/* extract-max in another coat, deadline policies riding the min      */
/* form); the Algorithms book’s Dijkstra frontier (the nearest        */
/* station first — extract-min, decrease-key promotes). The strip:    */
/* one machinery, the comparison flipped.                             */
/* ------------------------------------------------------------------ */
function ds63CrossRefSvg(): string {
  const W = 980
  const H = 500

  const box = (cx: number, cy: number, label: string, fill: string, stroke: string, ink: string): string => {
    const w = label.length * 6.4 + 14
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 13) + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'
    )
  }

  const chip = (cx: number, cy: number, label: string): string => {
    const w = label.length * 7.2 + 22
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + cy + '" width="' + w + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + cx + '" y="' + (cy + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.2"/>'

  const panel = (px: number, book: string, bookInk: string, system: string, root: string, childL: string, childR: string, verb: string, d1: string, d2: string, c1: string, c2: string, tag: string, tagInk: string): string =>
    '<rect x="' + (px - 150) + '" y="70" width="300" height="360" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<rect x="' + (px - 150) + '" y="70" width="300" height="34" rx="8" fill="#e2e8f0"/>' +
    '<text x="' + px + '" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + bookInk + '">' + book + '</text>' +
    '<text x="' + px + '" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">' + system + '</text>' +
    edge(px, 194, px - 72, 244) + edge(px, 194, px + 72, 244) +
    box(px, 180, root, '#e2e8f0', '#2563eb', '#1e293b') +
    box(px - 72, 258, childL, '#e2e8f0', '#64748b', '#334155') +
    box(px + 72, 258, childR, '#e2e8f0', '#64748b', '#334155') +
    chip(px, 296, verb) +
    '<text x="' + px + '" y="348" text-anchor="middle" font-size="12" fill="#1e293b">' + d1 + '</text>' +
    '<text x="' + px + '" y="366" text-anchor="middle" font-size="12" fill="#1e293b">' + d2 + '</text>' +
    '<text x="' + px + '" y="390" text-anchor="middle" font-size="11" fill="#64748b">' + c1 + '</text>' +
    '<text x="' + px + '" y="406" text-anchor="middle" font-size="11" fill="#64748b">' + c2 + '</text>' +
    '<text x="' + px + '" y="424" text-anchor="middle" font-size="11" font-weight="700" fill="' + tagInk + '">' + tag + '</text>'

  const p1 = panel(174, 'THIS BOOK · data structures', '#1e293b', 'the monsoon waitlist', 'Indrayani 96', 'Bhaskar 87', 'Gauri 74', 'extract-max', 'the max form — every node ≥ its children', 'a raised key promotes — Harsh’s 92', 'the most urgent passenger rides the root,', 'served in one read, repaired in a sift', 'the structure lives here, once', '#059669')

  const p2 = panel(490, 'THE OPERATING SYSTEMS BOOK', '#334155', 'the ready queue', 'top-priority process', 'ready', 'ready', 'extract-max · another coat', 'the priority coat rides the max form', 'the deadline coat rides the min form', 'the scheduler serves the highest-priority', 'process first — the OS book owns the policies', 'cross-referenced, never duplicated', '#7c3aed')

  const p3 = panel(806, 'THE ALGORITHMS BOOK', '#334155', 'Dijkstra’s frontier', 'the nearest station', 'farther', 'farther', 'extract-min', 'the min form — every node ≤ its children', 'a lowered key promotes — decrease-key', 'the frontier serves the nearest station first —', 'the Algorithms book owns the walk itself', 'cross-referenced, never duplicated', '#7c3aed')

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cross-reference map in three panels: this book’s monsoon waitlist riding the max form — Indrayani 96 at the root over Bhaskar 87 and Gauri 74, the serve verb extract-max, a raised key promoting; the Operating Systems book’s ready queue — the highest-priority process served first, extract-max in another coat, with deadline policies riding the min form; and the Algorithms book’s Dijkstra frontier — the nearest station served first, extract-min, with decrease-key as the lowered promoting change — all three cross-referenced, never duplicated, over a strip naming one machinery with the comparison flipped." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The cross-reference map — one machinery, three coats</text>' +
    '<text x="20" y="48" font-size="12" fill="#64748b">the monsoon waitlist in this book, the ready queue in the Operating Systems book,</text>' +
    '<text x="20" y="64" font-size="12" fill="#64748b">Dijkstra’s frontier in the Algorithms book — marked at the door, never duplicated inside</text>' +
    p1 + p2 + p3 +
    '<rect x="24" y="446" width="932" height="44" rx="8" fill="#e2e8f0"/>' +
    '<text x="490" y="464" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the same machinery, the comparison flipped — one complete tree, one ⌊i/2⌋ arithmetic, one sift discipline</text>' +
    '<text x="490" y="482" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the sign decides the dialect, and the applications stay in their own books</text>' +
    '</svg>'
  )
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'The two dialects — one machine, the comparison flipped' },

  {
    kind: 'para',
    text: 'Name the two forms honestly, because the naming decides everything downstream. First, a tiny picture: the root seat is the head of the table. In this book’s register, the most urgent passenger sits there. Flip one comparison sign, and the quietest passenger sits there instead — same tree, same seats, same walks. This book’s waitlist rides **the max form**, and by now its law is familiar. Every node’s key is at least its children’s. The most urgent passenger sits at the root. extract-max is the serve verb. A raised key is the promoting change. **The min form** is the mirror: every node’s key is at most its children’s, the smallest key at the root, extract-min as the serve verb, a lowered key as the promoting change. That is the entire difference — one comparison sign, flipped. The shape is the same complete tree. The address arithmetic is the same ⌊i/2⌋ parent and 2i, 2i + 1 children. The sift discipline is the same lesson-6.2 walk, just run with the comparison turned around. A max-heap and a min-heap of the same ten passengers are two different registers — Indrayani 96 at seat 1 in the one, Esha 8 at seat 1 in the other — produced by the same machinery with its sign flipped.',
  },
  {
    kind: 'table',
    caption: 'The two dialects — one machine, one flipped sign',
    head: ['The property', 'The max form — this book’s waitlist', 'The min form — the mirror'],
    rows: [
      ['every node', 'key ≥ its children’s keys', 'key ≤ its children’s keys'],
      ['the root holds', 'the maximum — Indrayani 96 at seat 1', 'the minimum — Esha 8 at seat 1'],
      ['the serve verb', 'extract-max — the most urgent first', 'extract-min — the smallest key first'],
      ['change-priority promotes when', 'the key is raised — Harsh’s 92', 'the key is lowered — the shorter route'],
      ['who rides it', 'the Amba Valley waitlist, this chapter', 'the schedulers’ deadlines, Dijkstra’s distances — cross-referenced'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the cross-references — made once, and made honestly, per the shelf’s no-duplication contract. The Operating Systems book owns the **ready queue**: the structure a scheduler keeps of the processes that are ready to run, each carrying a priority. When the processor frees up, the scheduler serves the highest-priority process first. That serve is this lesson’s extract-max wearing another coat. Sound familiar? It should — you have already served this verb at the railway desk. And the operating systems examination asks about it in its own register, with its own concerns — starvation, aging, the policies that decide what priority means. Some of those policies ride the min form instead. A deadline-driven scheduler wants the earliest deadline first — which is extract-min, the smallest key at the root. The structure is the same heap either way. The Operating Systems book teaches what the policies mean. This book teaches the machinery under them. Cross-referenced, never duplicated: the door is marked on both sides.',
  },
  {
    kind: 'para',
    text: 'The Algorithms book’s cross-reference is the most famous passenger the min form ever carried. Dijkstra’s shortest-path walk — the monsoon-era question of which route through the valley’s stations is shortest — keeps a **frontier** of stations whose best-known distances are still improving. At every step it serves the nearest station first: extract-min, the smallest key at the root of a min-heap. The frontier is a waitlist of stations — the mirror of the desk’s waitlist of passengers. And when a shorter route to some station is found, that station’s key is lowered — which is change-priority, the mirror direction — and the station sifts up toward the root, exactly as Harsh sifted up when his score rose. The frontier’s serve verb, its re-score verb, its repair discipline: all of them are this chapter’s machinery with the comparison flipped. The Algorithms book owns the walk itself — why it is correct, what it costs, where it fails. This book owns the queue under it. One heap, two books, no duplication. Each chapter keeps its own subject, and the structure is shared vocabulary.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Cross-referenced, never duplicated — the shelf’s working contract',
    text: 'This is the second time the chapter has marked a door to another book, and the discipline is the same. Heapsort’s families live in the Algorithms book — chapter 6.2 closed on that hand-off — and now the scheduler’s ready queue and the shortest-path frontier are marked the same way. The rule is not politeness; it is economics. A structure taught twice is a structure half-learned. An application taught without its structure is trivia. The heap lives here, once, with its whole working day: the build, the sifts, the verbs, the prices. The applications live where their questions live — the Operating Systems book asks what a scheduling policy should value, the Algorithms book asks why the shortest-path walk is correct — and both books assume this chapter the way a timetable assumes the rails. When you meet extract-max again in another coat, you have already served it here.',
  },
  {
    kind: 'list',
    items: [
      'This book, chapter 6 — the monsoon waitlist: the max form, extract-max as the serve, a raised key promoting. Harsh’s 92 rides 2 swaps to the seat under the root.',
      'The Operating Systems book — the ready queue: the highest-priority process served first, extract-max in another coat. The deadline policies ride the min form, the earliest deadline served first.',
      'The Algorithms book — Dijkstra’s frontier: the min form, extract-min as the serve, the lowered key promoting. decrease-key is change-priority with its sign flipped.',
    ],
    marker: 'disc',
  },
  {
    kind: 'para',
    text: 'One more honest naming before the register closes: the dialects are not a hierarchy. The max form is not the “real” one, with the min form a mere variant. They are two coats on one machine. Which coat a system wears is decided entirely by which extreme it serves. A waitlist serves the most urgent — the max. A deadline scheduler serves the soonest — the min. A shortest-path walk serves the nearest — the min. A scheduler running plain priority levels serves the highest — the max. And the machinery never changes: the same complete tree, the same ⌊i/2⌋ arithmetic, the same sift up and sift down, the same O(log n) bills, the same build. Lesson 6.2’s discipline serves every one of these systems without any change beyond the comparison sign. That is the strongest sentence this chapter can say about its own structure: it was built once, and it generalizes by flipping one sign. One sign. That is all it takes.',
  },

  { kind: 'heading', text: 'The after-state census — the examiner’s standing question' },

  {
    kind: 'para',
    text: 'Turn now to the examination lens, because this chapter’s questions have a shape, and the shape is worth naming. The GATE CSE Section 4 register asks the heap family in three standing forms: the array-representation arithmetic of lesson 6.1, the heapify traces of lesson 6.2, and this lesson’s form — the after-state census. What does the array read after one operation? The question sounds like memory work. It is nothing of the kind. An after-state can only be produced by walking the operation. So the examiner is really asking: can you run the sift discipline on a small register without losing count? The three witnessed operations of this chapter are the drill set — an insert, an extract and a promotion, each costing exactly 2 swaps on the ten-name morning list — and each leaves a distinct, checkable register. Learn the three checks, and no after-state question can bluff you.',
  },
  {
    kind: 'table',
    caption: 'The after-state register — three witnessed operations, and the arrays they leave behind',
    head: ['The operation', 'The walk', 'The array after'],
    rows: [
      ['insert — Kiran 91 books the 11:40', 'writes at seat 11, then 2 swaps up: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2)', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['extract-max — Indrayani 96 served', 'the last leaf Jayant 26 to the root, then 2 swaps down: with Kiran 91 (1 → 2), with Bhaskar 87 (2 → 5)', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['change-priority — Harsh re-scored 92', 'one write at seat 8, then 2 swaps up: over Divya 65 (8 → 4), over Bhaskar 87 (4 → 2)', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE AFTER-STATE CENSUS — how to check one in forty seconds',
    text: 'The examiner’s after-state comes with a method. First, the passenger census: the register must hold the same names the operation started with — none lost, none duplicated, none re-sorted wholesale. Second, the changed-seats count: one operation writes one seat, plus at most one seat per swap level. The promotion wrote seats 8, 4 and 2 — three seats, and no others. A proposed answer that shuffles untouched seats has done a rebuild, not an operation. Third, the heap-property spot check: verify the parent law on the changed seats only — seat 2 against seats 4 and 5, seat 4 against seats 8 and 9 — because untouched seats were legal before, and are legal still. A wrong option in this family almost always fails one of the three: too many changed seats, a parent smaller than its child, or a register that quietly re-sorted. The after-state is not a memory. It is a walk you can re-run. Practise the three checks once or twice, and forty seconds is generous.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Check the promoted register like an examiner',
    steps: [
      'Take the promoted register — [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — and run the three checks in order. First, the passenger census: the same ten names the build seated, none served and none booked. The count is right before any arithmetic even begins.',
      'So, the changed-seats check. The promotion wrote seat 8 with the re-score, then swapped seats 8 and 4, then seats 4 and 2. So the seats that may read differently from the built register are exactly 2, 4 and 8: seat 2 holds Harsh 92, seat 4 holds Bhaskar 87, seat 8 holds Divya 65. Every other seat is untouched — 96 at 1, 74 at 3, 26 at 5, 53 at 6, 19 at 7, 42 at 9 and 8 at 10.',
      'Now, the property spot check on the changed seats. Seat 2 holds Harsh 92 against its children at seats 4 and 5 — 92 over 87 and 92 over 26 — the parent law holds. Seat 4 holds Bhaskar 87 against its children at seats 8 and 9 — 87 over 65 and 87 over 42 — holds. And seat 2’s own parent, the root: 96 over 92 — holds.',
      'Check the distractor the census catches. Had Harsh taken the root, seat 1 would read 92, with Indrayani’s 96 pushed down beneath him — a parent of 92 sitting under a child of 96. The property would break at the very first comparison. The after-state family’s wrong options almost always break exactly there.',
      'Hence the verification closes: three checks, all passed — ten passengers unchanged in count, exactly three seats changed, the parent law holding at every changed seat. The answer the examiner wants printed is [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
    ],
    answer: 'The promoted register passes all three checks — the passenger census unchanged, exactly three seats changed (2, 4 and 8), and the parent law holding at every changed seat — so [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] is the honest after-state.',
  },
  {
    kind: 'para',
    text: 'One door remains, and it opens on chapter 7. The heap’s whole answer to the railway desk has been the serve: who is most urgent, found in one read, repaired in a bounded walk. But the desk asks another question all day long — and the heap is the wrong structure for it. Is this name on the list? Where is Harsh seated? The heap answers only by walking: a scan of all n seats in the worst case, the very bill this chapter spent two lessons retiring. The **hash table** is the structure that answers the lookup in one probe. A key’s own arithmetic computes its seat, and the roster is found without any walk at all — O(1), honestly, in the average case, with the birthday collision problem as its own confession and its own repair. The heap’s log n against the hash’s one is not a competition. It is a division of labour. The heap serves the extreme. The hash finds the name. The next chapter builds the second door — and this one closes with both keys on the same ring.',
  },
  {
    kind: 'para',
    text: 'The unit’s review sits one door down, and it will run every witness again — the build’s 7 swaps, the naive path’s 8, the insert’s 2, the extract’s 2, the promotion’s 2 — across the three content lessons, from the heap property to the sift discipline to this lesson’s queue. Before that, the chapter asks its five questions and sets its exercises. The after-state register above is the page they are drawn from — and every number in it is a number the engine has already pinned.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The priority queue rides the heap of the morning build, ten passengers strong. Which pairing of the ADT’s verbs with their heap prices is the honest one?',
        options: [
          'insert O(1), extract-max O(log n), peek O(log n), isEmpty O(1) — the new leaf needs no repair, and the peek must descend to find the maximum',
          'insert O(log n), extract-max O(n), peek O(1), isEmpty O(1) — once the root leaves, the next most urgent passenger must be scanned for',
          'insert O(log n), extract-max O(log n), peek O(1), isEmpty O(1) — every writing verb ends in a sift along at most ⌊log₂ n⌋ = 3 levels at the morning census, and the two reading verbs pay nothing',
          'all four verbs O(log n) — the height is the heap’s one price, and every verb pays it',
          'insert O(n), extract-max O(n), peek O(n), isEmpty O(n) — every verb must verify the heap property across the whole register before answering',
        ],
        answer: 2,
        explain:
          'The heap prices its verbs by one question: do they write? peek is one read at seat 1 — the heap property parks the maximum at a fixed address — and isEmpty is one test of the count, so both are O(1). But insert, extract-max and change-priority each write, and each ends in a sift: a single root path bounded by the height, at most ⌊log₂ n⌋ = 3 levels at the morning census — option 2. Option 0 gives insert a price it does not have: the new leaf is written in one move but may have to sift up three levels, and peek is one read, not a descent. Option 1 prices extract-max with chapter 4’s scan — but the heap’s whole point is that the next most urgent is produced by the sift down, never hunted across the array. Option 3 overcharges the reading verbs: the height is the price of repair, not of looking — the root’s address is free. Option 4 prices every verb as if the property had to be re-established globally — but a write breaks the property along one path only, and that is the path the sift walks.',
      },
      {
        q: 'Lesson 4.2’s waitlist runs on the unsorted array. What does that array pay per serve — and what does the heap pay instead, at the same desk?',
        options: [
          'the scan walks all n = 10 candidates — 10 reads, every serve — while the heap reads the root at seat 1 in one read and repairs inside ⌊log₂ 10⌋ = 3 levels; the witnessed serve spent 2 swaps',
          'the scan walks 3 candidates — the height — while the heap walks all 10: the two structures simply trade walks',
          'both walk 10 — the heap reorders the work, but the bill is the same in the end',
          'the scan walks 10 and the heap repairs in 10 swaps — the same work in a different coat',
          'the scan walks 10 once — after the build, every serve is free, because the order is already stored',
        ],
        answer: 0,
        explain:
          'The debt was priced at the morning census. An unsorted array stores no order, so serve-the-highest must visit every remaining candidate — 10 reads at n = 10, every serve. The heap answers with one read at seat 1 — the maximum’s fixed address — and a repair bounded by the height, ⌊log₂ 10⌋ = 3 levels. And the witnessed serve of lesson 6.2 spent exactly 2 swaps inside that bound — option 0. Option 1 inverts the two bills: the scan is tied to the census, the repair to the height, and the two grow at different laws. Option 2 claims the heap merely reorders the same work — but the scan searches for what the heap stores: the maximum’s address is a fact of the shape, not a finding. Option 3 prices the repair at the census — the sift walks a single root path of at most 3 levels, never all ten seats. Option 4 imagines the debt is paid once — the build pays for the shape once, but every serve still owes its own small repair, and every serve still saves its own whole scan.',
      },
      {
        q: 'Harsh 31 sits at index 8 of the built register. Overnight his condition worsens, and the desk re-scores him at 92. What does the promotion cost — and where does he land?',
        options: [
          'exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — landing at seat 2, under the root Indrayani 96',
          'exactly 3 swaps — over Divya 65, then Bhaskar 87, then Indrayani 96 — Harsh takes the root',
          'exactly 1 swap — over Divya 65 only; Bhaskar 87 outranks him, so he stops at seat 4',
          'no swaps — the desk writes 92 at seat 8 and the register is already a legal heap',
          'a full rebuild — the bottom-up build runs again from i = 5 down to 1, at the build’s cost of 7 swaps',
        ],
        answer: 0,
        explain:
          'The promotion is a sift up along the parent path. Seat 8’s parent is ⌊8/2⌋ = 4, Divya 65, and 92 outranks her — swap 1: Harsh to seat 4, Divya to 8. Seat 4’s parent is seat 2, Bhaskar 87, and 92 outranks him too — swap 2: Harsh to seat 2, Bhaskar to 4. Seat 2’s parent is the root 96, and 92 falls short. The walk stops under the root: exactly 2 swaps — option 0. Option 1 promotes past the stop: 92 falls short of 96, so the root wins the last comparison and the third swap cannot fire. Option 2 stops the walk a hop early: 92 outranks 87, so Bhaskar does not hold seat 2. Option 3 forgets the repair: writing 92 at seat 8 leaves a child of 92 under a parent of 65 at seat 4 — the property is broken until the first swap. Option 4 rebuilds what never broke: the rest of the heap never stopped being a heap, so only one path needed walking — 2 swaps, not the build’s 7.',
      },
      {
        q: 'The Operating Systems book’s ready queue and the Algorithms book’s Dijkstra frontier both ride priority structures. Which pairing names the dialect that each one rides?',
        options: [
          'the ready queue rides the min form — it serves the earliest deadline first; Dijkstra rides the max form — he serves the farthest station first',
          'the ready queue’s highest-priority-first serve is extract-max in another coat, while Dijkstra’s frontier serves the nearest station first — extract-min on the min form: the same machinery, the comparison flipped',
          'both ride the max form — every scheduler and every shortest-path walker wants the maximum served first',
          'both ride the min form — the smallest key is always the one wanted, whatever the system',
          'neither rides a heap — the ready queue is a FIFO ring and the frontier a stack, and the priority queue stays a railway structure',
        ],
        answer: 1,
        explain:
          'The scheduler’s serve is the highest-priority process first — extract-max in another coat, the max dialect. The deadline-driven policies ride the min form, the earliest deadline first. Dijkstra’s frontier serves the nearest station first — extract-min, the min dialect, with decrease-key as the lowered promoting change. The two dialects are one machinery with the comparison flipped — option 1. Option 0 swaps the coats and invents a farthest-station-first walk that solves nothing. Options 2 and 3 flatten the register: these systems ride both dialects, each coat chosen by which extreme is served — highest priority is a maximum, earliest deadline and nearest station are minima. Option 4 removes the structure from both systems: a FIFO ring serves arrival order, and no stack can serve an extreme on demand. The whole point of both systems is that the served element is chosen by key — which is precisely what a priority queue provides.',
      },
      {
        q: 'The built register reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Overnight Harsh is re-scored 92. What does the array read after the promotion — the after-state the examiner asks for?',
        options: [
          '[96, 87, 74, 92, 26, 53, 19, 65, 42, 8] — Harsh takes Divya’s seat 4 and holds it: one swap, over Divya only',
          '[92, 96, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh takes the root: the third swap fires over Indrayani',
          '[96, 87, 74, 65, 26, 53, 19, 92, 42, 8] — the write alone: seat 8 now reads 92, and no repair is owed',
          '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh at seat 2, Bhaskar down at 4, Divya down at 8: three seats changed, the root untouched',
          '[96, 92, 74, 87, 26, 53, 19, 31, 42, 65] — Divya leaves the list and Harsh keeps his old seat',
        ],
        answer: 3,
        explain:
          'The promotion writes three seats. Seat 2 takes Harsh 92 after the second swap. Seat 4 takes Bhaskar 87. Seat 8 takes Divya 65 after the first. The root and every other seat stay untouched: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — option 3, with the changed-seats count exactly three and the property holding at each. Option 0 stops the walk one hop early — 92 outranks 87, so the second swap is forced, and Harsh cannot hold seat 4. Option 1 promotes past the stop — 92 falls short of 96, and a register with 96 seated under 92 would fail the property check at the very first comparison. Option 2 writes the score and abandons the repair — a child of 92 under a parent of 65 at seat 4, the property broken. Option 4 quietly removes a passenger: change-priority re-scores in place — nobody boards and nobody is served, and the register must still hold all ten names.',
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
            q: 'The census of verbs, priced twice. The monsoon waitlist rides the heap of the morning build. (a) Name the priority queue’s five verbs. (b) Price each one on the heap and on chapter 4’s unsorted array. (c) Which home wins which verb — and why does the railway still rent the heap?',
            solution: [
              'Take the five verbs from the contract: insert, extract-max, peek, isEmpty and change-priority — the operations named, the representation hidden, chapter 1’s law riding a heap for the first time.',
              'So, price the heap’s side first. peek is one read at seat 1 — O(1) — because the heap property parks the maximum at a fixed address. isEmpty is one test of the count — O(1). insert, extract-max and change-priority each write, and each ends in a sift along one root path — O(log n), at most ⌊log₂ 10⌋ = 3 levels at the morning census.',
              'Now, the array’s side. insert is one write at the end — O(1), no order kept, nothing to repair. change-priority is likewise O(1), the key overwritten in place. But extract-max and peek must both scan all candidates — O(n), 10 reads at the morning census, every serve.',
              'Check the ledger column by column. The array wins insert and change-priority, at O(1) against O(log n). The heap wins extract-max, at O(log n) against O(n), and peek, at O(1) against O(n). isEmpty ties at O(1) on any honest substrate.',
              'Hence the railway’s choice. The verb that repeats is the serve — a passenger books once, but the desk serves the register all day — and the heap prices the repeated verb low. The array is cheaper to join and ruinous to live on. The heap spends a bounded walk per write, so that no serve ever scans.',
            ],
            answer: 'insert: array O(1), heap O(log n); extract-max: array O(n), heap O(log n); peek: array O(n), heap O(1); isEmpty: both O(1); change-priority: array O(1), heap O(log n) — the heap wins the serve verbs, the array the arrival verbs, and the desk serves far more often than it books.',
          },
          {
            q: 'One serve, two bills. The morning list stands at the built register [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. (a) Walk the 4.2 scan on the same ten names, in arrival order. (b) Name the heap’s witnessed serve and its cost. (c) State the promise in one line.',
            solution: [
              'Take the arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it, no order stored anywhere.',
              'So, walk the scan. It opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because the unread seats promise nothing: Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, then Indrayani 96 at the ninth seat — and still the tenth visit is owed: Jayant 26. The scan closes at 10 reads, every serve, at this census.',
              'Now, the heap’s witnessed serve, from lesson 6.2. One read at seat 1 returns Indrayani 96. The last leaf moves to the root, and the sift down spends exactly 2 swaps — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound, with one level to spare.',
              'Check the one-line receipt: the scan 10 against the heap’s 2 swaps. The serve grows with the census on the array, with the height on the heap — O(n) against O(log n) — the debt chapter 4 named at this desk, and chapter 6 collects.',
              'Hence the promise, stated once. Chapter 4 paid n reads to know who is most urgent. The heap pays one read to know it, and at most ⌊log₂ n⌋ levels to forget it cleanly.',
            ],
            answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap’s witnessed serve reads the root once and repairs in 2 swaps, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The promotion, walked and priced. Harsh 31 is seated at index 8 of the built register. Overnight he is re-scored to 92. (a) Walk the repair hop by hop, naming both passengers at each swap. (b) Give the after-state. (c) Why does the walk stop exactly where it stops?',
            solution: [
              'Take the built register [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] and the write: seat 8 changes from 31 to 92. One assignment — and at once the property has a question for the seat’s parent.',
              'So, the first comparison: PARENT(8) = ⌊8/2⌋ = 4 — Divya 65 — and 92 outranks 65, so the swap is forced: Harsh rides seat 8 → 4 and Divya settles at seat 8.',
              'Now, the second: PARENT(4) = ⌊4/2⌋ = 2 — Bhaskar 87 — and 92 outranks 87 as well: the second swap fires, Harsh riding seat 4 → 2 and Bhaskar settling at seat 4.',
              'Check the stop: PARENT(2) = 1 — the root Indrayani 96 — and 92 falls short. The comparison fails, the sift halts, and Harsh lands at seat 2, one level under the root, the property restored everywhere: exactly 2 swaps.',
              'Hence the after-state: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — three seats changed (2, 4, 8), the root untouched. And the walk stops because the max form stops at the first parent it cannot beat: 96 is the one score in the register that outranks Harsh’s 92.',
            ],
            answer: 'Two swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — stopping under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
          },
          {
            q: 'The examiner’s register — three after-states. Name the array after each of the chapter’s three witnessed operations on the morning list: (a) Kiran 91’s insert; (b) Indrayani 96’s extract; (c) Harsh’s re-score to 92 — and say in one clause what each walk cost.',
            solution: [
              'Take (a) first. Kiran’s emergency booking writes at seat 11 and sifts up exactly 2 swaps — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96: the register reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
              'So, (b). The serve reads the root once, moves the last leaf — Jayant 26 — into seat 1, and sifts down exactly 2 swaps — with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5). The register reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the pre-insert shape, with Kiran at the root where Indrayani stood.',
              'Now, (c). The re-score writes 92 at seat 8 and sifts up exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2). The register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
              'Check the pattern the examiner is really testing. All three walks cost exactly 2 swaps on the ten-name morning list, each inside the height’s 3-level bound — and each leaves a register you can verify with the two checks: the changed seats only, and the parent law on those seats.',
              'Hence the census closes: insert 2 swaps, extract 2 swaps, promotion 2 swaps — the heap’s whole working day priced, walked and printed as three after-states.',
            ],
            answer: '(a) [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]; (b) [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]; (c) [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — each operation exactly 2 swaps.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The drain, priced both ways. Serve the morning list dry — all ten passengers, most urgent first. (a) Price the drain on chapter 4’s unsorted array. (b) Price it on the heap. (c) Name the two growth laws and say why the gap widens.',
            solution: [
              'Take the drain as ten serves in a row, each asking the same question: who is most urgent now?',
              'So, the array’s bill. Each serve scans every remaining candidate — 10 reads on the first serve, 9 on the second, and so on down to 1. That is a total of 10 + 9 + ⋯ + 1 = 55 reads — the sum chapter 4 pinned as 1 + 2 + ⋯ + n in general, quadratic across the drain.',
              'Now, the heap’s bill. Each serve reads the root once and repairs inside the height — at most ⌊log₂ 10⌋ = 3 levels on the morning census, and the bound only shrinks as the list empties. At most 3 levels on each of the ten serves: at most 30 level-walks in all, O(n log n) across the drain.',
              'Check the shape of the two growth laws. The array’s per-serve bill is tied to the census — every booking adds a seat the next serve must visit. The heap’s is tied to the height, which moves only when a whole level fills: double the census, and the scan’s bill doubles, while the repair gains a single level.',
              'Hence the widening gap. Serve by serve, the difference is roughly a factor of three on this list — 10 reads against at most 3 levels. Drain by drain, it is a change of order: 55 against at most 30, O(n²) against O(n log n) — the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
            ],
            answer: 'The array’s drain: 10 + 9 + ⋯ + 1 = 55 reads, quadratic in general. The heap’s drain: one read a serve plus at most 3 levels of repair — at most 30 level-walks, O(n log n) in general. The scan grows with the census, the sift with the height: the gap widens by construction.',
            figures: [
              {
                caption:
                  'The cost curve for this solution: the 4.2 scan’s reads climbing in a straight line with the census — 1 read at one passenger, 11 at eleven — against the heap repair’s bound ⌊log₂ n⌋ stepping from zero levels to 3, with the witnessed 2-swap serve ringed in amber at n = 11. The right panel totals the drain — the array’s 55 reads against the heap’s at most 30 level-walks — and states the two growth laws.',
                svg: ds63CostCurveSvg(),
              },
            ],
          },
          {
            q: 'The cross-reference map. Three systems ride priority structures: this book’s waitlist, the Operating Systems book’s ready queue, and the Algorithms book’s Dijkstra frontier. For each one, name the dialect, the serve verb, and the change-priority direction that promotes — then state the shelf’s contract in one sentence.',
            solution: [
              'Take this book’s waitlist first. The monsoon register rides the max form — every node’s key at least its children’s, Indrayani 96 at the root. Its serve verb is extract-max, and a raised key promotes: Harsh’s 92 rides 2 swaps up, over Divya and over Bhaskar, to the seat under the root.',
              'So, the ready queue. The scheduler serves the highest-priority process first — extract-max in another coat, the max dialect — while the deadline-driven policies ride the min form, the earliest deadline served first, extract-min. A raised priority promotes on the max coat; an earlier deadline — a lowered key — promotes on the min coat.',
              'Now, Dijkstra’s frontier. The shortest-path walk serves the nearest station first — extract-min, the min form, the smallest distance at the root. Its famous decrease-key is change-priority lowered: the shorter route re-scores a station downward, and the station sifts up toward the root of the min-heap — exactly the mirror of Harsh’s promotion.',
              'Check the machinery census: one complete tree, one ⌊i/2⌋ arithmetic, one sift discipline. The max form and the min form differ by a single comparison sign — and every system above runs one of the two without further modification.',
              'Hence the shelf’s contract in one sentence: the heap and its verbs live here, once, and the applications live in their own books — the Operating Systems book owns what a scheduling policy should value, the Algorithms book owns why the shortest-path walk is correct — cross-referenced at the door, never duplicated inside.',
            ],
            answer: 'The waitlist: max form, extract-max, raised keys promote. The ready queue: extract-max on the priority coat, extract-min on the deadline coat — lowered deadlines promote. Dijkstra: min form, extract-min, decrease-key promotes. One machinery, the comparison flipped — and the applications stay in their own books.',
            figures: [
              {
                caption:
                  'The cross-reference map for this solution: three panels. This book’s monsoon waitlist (the max form, Indrayani 96 at the root over Bhaskar 87 and Gauri 74, extract-max, a raised key promoting). The Operating Systems book’s ready queue (the highest-priority process served first — extract-max in another coat, with the deadline policies riding the min form). And the Algorithms book’s Dijkstra frontier (the nearest station first — extract-min, decrease-key promoting). Over the strip naming one machinery with the comparison flipped.',
                svg: ds63CrossRefSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson63: Lesson = {
  id: 'ds-priority-queue-practice',
  number: '6.3',
  title: 'The Priority Queue in Practice',
  concepts: [
          'The ADT census: insert, extract-max, peek, isEmpty — and the change-priority verb',
          'THE IMPROVEMENT PROMISE KEPT: the scan 10 against the heap’s 2 swaps on Indrayani’s serve',
          'THE CHANGE-PRIORITY WITNESS: Harsh 31 re-scored 92 rides 2 swaps to index 2',
          'The scheduler and Dijkstra cross-references (cross-referenced, never duplicated)',
          'The two dialects named honestly: max form and min form — the comparison flipped',
  ],
  objectives: [
          'Price the verbs: you can charge peek O(1) and insert/extract O(log n) at the height ⌊log₂ 10⌋ = 3',
          'Walk Harsh’s promotion: you can ride over Divya 65 (8 → 4), then over Bhaskar 87 (4 → 2)',
          'Read the after-state register: you can say what the array reads after one operation',
          'Name the riders: you can point at the OS ready queue and Dijkstra’s frontier',
          'Answer the O(n) vs O(log n) census: you can set the scan 10 against the serve’s 2 swaps',
  ],
  prerequisites: ['ds-sift-up-down-build-heap'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks63a,
    ...blocks63b,
    ...blocks63c,
  ],
}
