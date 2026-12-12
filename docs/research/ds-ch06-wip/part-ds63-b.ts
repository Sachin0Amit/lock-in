import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The improvement promise kept — the serve priced honestly' },

  {
    kind: 'para',
    text: 'Say the debt in full before paying it, because the promise was written in a specific place. Lesson 4.2 shipped the priority queue on its naive substrate — the unsorted array — and priced the serve without blinking: serve-the-highest must find the highest, an unsorted array stores no order at all, so any unvisited passenger might be the one wanted, and the scan must visit every remaining seat. At the morning census of n = 10 that is 10 reads a serve; at eleven strong, 11; and the drain compounds it — 10 + 9 + ⋯ + 1 visits to serve the whole list dry, the quadratic bill chapter 4 pinned as 1 + 2 + ⋯ + n in general. Chapter 4 named the escape as a doorstep — chapter 6’s heap, serving in O(log n) — and chapter 5 stood on that doorstep and pointed at the complete tree’s height. The debt has been on the books for two chapters. It comes due now.',
  },
  {
    kind: 'derivation',
    title: 'The serve, priced twice — the scan against the sift',
    statement: 'One verb — extract-max, the serve — priced on the two substrates of the same morning list. The comparison is the chapter’s founding receipt, and every step of it is a law this book has already pinned.',
    steps: [
      { label: 'The scan’s price', formula: 'n \\text{ reads}', explanation: 'On the unsorted array no order is stored, so the maximum could sit at any of the n seats: the scan visits every candidate — 10 reads at the morning census, every serve, and the bill grows by one with every booking.' },
      { label: 'The heap’s read', formula: '1 \\text{ read}', explanation: 'On the heap the maximum is not found but parked: the heap property keeps the most urgent passenger at index 1, so the serve begins with one read at a fixed address.' },
      { label: 'The heap’s repair', formula: '\\lfloor \\log_2 n \\rfloor \\text{ levels}', explanation: 'The read empties seat 1, the last leaf moves up to fill it, and the sift down walks one level at a time toward the leaves — at most the height, ⌊log₂ 10⌋ = 3 at the morning census.' },
      { label: 'The receipt', formula: 'n \\text{ reads} \\;\\text{against}\\; 1 + \\lfloor \\log_2 n \\rfloor', explanation: 'The scan’s bill is tied to the census; the heap’s bill is tied to the height. Ten reads against one read plus at most three levels — O(n) against O(log n), the promise chapter 4 wrote and this chapter keeps.' },
    ],
    result: 'extract-max costs n reads on the unsorted array and 1 read plus at most ⌊log₂ n⌋ levels of repair on the heap: at the morning census, 10 against at most 3 — and the witnessed serve spent 2 swaps, under the bound with one level to spare.',
  },
  {
    kind: 'para',
    text: 'The bound is not the news; the witness is. Lesson 6.2 ran the serve with the whole class watching: Kiran’s emergency booking aboard, the register eleven strong, Indrayani 96 at the root. The desk served her — one read at seat 1 — and moved the last leaf, Jayant 26, into the vacated root to sift down: swapping with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), stopping at seat 5 with the property restored and the register reading [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Two swaps, on a serve the scan would have priced at a walk of every candidate. Set the two bills side by side and the promise is paid in one line — the scan 10 against the heap’s 2 swaps: the debt priced at the morning census of ten, the repair witnessed on the live serve, and even the bound’s 3 levels went unspent.',
  },
  {
    kind: 'table',
    caption: 'One serve, three bills — the same verb priced on the debt, the bound and the witness',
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
    note: 'One read at the root’s fixed address, plus a sift down a single root path of at most the height: 1 + ⌊log₂ 10⌋ = at most 4 counted moves at the morning census, against the scan’s 10 reads — and the drain compounds the difference, 10 serves costing the scan 10 + 9 + ⋯ + 1 = 55 reads and the heap at most 3 levels a serve.',
  },
  {
    kind: 'para',
    text: 'The gap is not a constant; it is a growth law, and the growth law is what makes the promise structural rather than lucky. The scan’s bill is tied to the census: every booking adds a seat the next serve must visit. The heap’s bill is tied to the height: a booking adds a seat and usually nothing else — the height moves only when a whole level fills completely, so the census can double and double again while the repair gains a single level each time it doubles. That is the shape of the two curves, linear against logarithmic, and it is why the drain differs even more than the serve: chapter 4’s array pays 10 + 9 + ⋯ + 1 = 55 reads to serve the morning list dry, while the heap pays one read a serve plus at most 3 levels of repair on each of the ten serves — at most 30 level-walks in all, and the bound only shrinks as the list empties. One serve at a time the difference is a factor; a whole drain at a time it is a change of order, O(n²) against O(n log n), the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROMISE KEPT — the serve grows with the height, not the census',
    text: 'Chapter 4’s confession was O(n) per serve on the unsorted array; the promise standing at its door was O(log n). The heap keeps it by construction: extract-max is one read at a fixed address plus a sift down a single root path of a complete tree, and a complete tree of n nodes has height ⌊log₂ n⌋ — 3 at the morning census of ten, and one more each time the census doubles. The witnessed serve spent 2 swaps. Nothing about the heap is lucky: the height law is chapter 5’s, the address arithmetic is chapter 5’s, and the sift discipline is lesson 6.2’s — the improvement is the complete tree’s shape doing what it was always going to do. The debt named in chapter 4 is paid here, in full, with the receipt printed above.',
  },
  {
    kind: 'para',
    text: 'Honesty demands the other column of the ledger be printed too, because the heap did not win every price in the census. The unsorted array still inserts in O(1) — one write, no repair — where the heap pays a sift up on every booking; lesson 6.2 pinned the same asymmetry inside a single structure, the bottom-up build’s 7 swaps against the naive insert-each path’s 8 on the same ten names, and the gap only grows with the census. The heap is not cheaper than chapter 4’s array at everything; it is cheaper at the verbs the railway actually lives on. A waitlist that books a passenger once and serves them once pays insert O(1) plus extract O(n) on the array, against insert O(log n) plus extract O(log n) on the heap — a wash on paper. The win arrives the moment the register is served again and again while new bookings keep arriving: the verb that repeats is the verb the heap makes cheap. The economic argument was never “the heap is faster”. It is “the heap prices the verb you repeat”.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One serve, two bills — the scan walked against the sift',
    steps: [
      'Take the morning list in its arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it — and ask both substrates the same question: serve the most urgent.',
      'So, the 4.2 bill, walked: the scan opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because an unsorted array promises nothing about the seats not yet read. Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31 — then Indrayani 96 at the ninth seat, the leader so far — and still the tenth visit is owed: Jayant 26, and the scan closes at 10 reads, every serve, at this census, forever.',
      'Now, the heap’s bill, as lesson 6.2 witnessed it live: one read at seat 1 returns Indrayani 96 — the medical emergency served — and the repair that follows is a sift down a single root path: the last leaf to the vacated seat, then exactly 2 swaps on the witnessed register — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound with one level to spare.',
      'Check the ledger: 10 reads against 1 read plus 2 swaps. And the shape of the growth differs even more than the numbers: the scan’s next booking adds a seat to visit on every future serve; the heap’s next booking adds nothing to any repair until a whole level fills.',
      'Hence the promise kept, stated as a receipt: chapter 4 paid n reads to know who is most urgent; the heap pays one read to know it and ⌊log₂ n⌋ levels to forget it cleanly — the debt named at the doorstep, collected in two swaps.',
    ],
    answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap reads the root once and repairs in 2 swaps on the witnessed serve, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
  },

  { kind: 'heading', text: 'The change-priority witness — the overnight promotion' },

  {
    kind: 'para',
    text: 'The census listed a fifth verb, and it is the verb no real waitlist can live without. Conditions change: the passenger who booked yesterday with a mild score is tonight in distress, and the desk must re-score the booking — same passenger, same seat on the list, new key. change-priority is that verb: rewrite the key of an element already on the list, then repair. The repair has a direction, and the direction is decided by one comparison. A raised key can only have broken the property upward — the seat’s new key may now outrank its parent — so the repair sifts up. A lowered key can only have broken it downward — the seat may now be outranked by its children — so the repair sifts down. One verb, two directions, and in either direction the walk is the same single root path, bounded by the height: at most ⌊log₂ n⌋ levels, which is 3 at the morning census. No other seat is touched, no rebuild is owed, and the rest of the heap never stopped being a heap.',
  },
  {
    kind: 'para',
    text: 'The witness is the chapter’s quietest passenger. Harsh booked with a score of 31 — the built register seats him at index 8, in the bottom storey, under Divya 65 at index 4, under Bhaskar 87 at index 2, under the root Indrayani 96. Overnight his condition worsens; the desk re-scores him at 92. The write itself is one assignment — seat 8 now reads 92 — and then the property asks its one question of the seat’s parent: 92 against Divya’s 65. The parent loses, and the promotion begins.',
  },
  {
    kind: 'figure',
    caption: 'The change-priority witness: the built heap with Harsh 31 at seat 8 and his amber ancestor path — over Divya 65 at seat 4, Bhaskar 87 at seat 2, the root Indrayani 96 at seat 1 — then the two hops drawn separately: swap 1 with Divya (Harsh rides seat 8 → 4), swap 2 with Bhaskar (seat 4 → 2), the stop test under the root, and the after-state strip [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] with the three changed seats marked.',
    svg: ds63PromotionSvg(),
  },
  {
    kind: 'table',
    caption: 'The promotion’s swap ledger — two hops, two passengers each, one stop test',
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
    text: 'Read the after-state the way the last section will teach you to read it — like an examiner. The register after the promotion is [Indrayani 96, Harsh 92, Gauri 74, Bhaskar 87, Jayant 26, Farid 53, Chinmay 19, Divya 65, Anaya 42, Esha 8]: exactly three seats changed — seat 2 now holds Harsh 92, seat 4 now holds Bhaskar 87, seat 8 now holds Divya 65 — and every other passenger stands where the build left them. The root did not move. The promotion never touched the root because the stop test is honest: 92 falls short of 96, so the sift halts one level under the top, and Indrayani’s medical emergency keeps its place at the head of the list. Two swaps, three seats written, one root untouched — that is the full cost of re-scoring a passenger whose condition changed overnight.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The handle — the hidden clause in change-priority’s price',
    text: 'The pseudocode says “i is the seat” and quietly hides a real-world problem the contract cannot ignore: how does the desk know Harsh sits at seat 8? The heap certainly will not say — it stores passengers by the heap’s order, not by name, and finding Harsh by name is a scan of all n seats, the very walk the heap exists to avoid. Real implementations keep a handle: a small map from passenger to seat, maintained on every swap — when Harsh and Divya exchange seats, the handle for each is rewritten alongside the payload. The handle is extra bookkeeping, a second small structure riding beside the heap, and it is the honest fine print on the fifth verb: change-priority is O(log n) once the seat is known, and knowing the seat is the handle’s job, not the heap’s. Chapter 7’s hash table is the structure that will make the lookup itself cheap — a doorstep this lesson names without crossing.',
  },
  {
    kind: 'para',
    text: 'Before the section closes, give the mirror direction its sentence, because examiners love the symmetry. Had Harsh’s condition improved overnight — the score lowered rather than raised — the repair would sift down instead: the seat’s key compared against its larger child, swapped if the child wins, and again, along the same kind of single root path toward the leaves, at most ⌊log₂ n⌋ levels. The verb is one, the directions are two, and the direction is decided by the single comparison between the old key and the new — which is why the census could price change-priority once, at O(log n), and be honest about both directions. The Dijkstra cross-reference in the next section rides exactly this mirror: on the min form, it is the lowered key that promotes.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The promotion walked hop by hop — both passengers named',
    steps: [
      'Take the built register — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the overnight re-score: seat 8, Harsh, 31 → 92. One write, and the property immediately has a question for seat 4.',
      'So, the first comparison: the re-scored seat 8 against its parent — PARENT(8) = ⌊8/2⌋ = 4, Divya 65. Harsh’s 92 outranks her, and the max form cannot tolerate a child outranking a parent: the first swap is forced — Harsh and Divya exchange seats, Harsh riding 8 → 4, Divya settling at 8.',
      'Now, the second comparison: the new seat 4 against its parent — PARENT(4) = ⌊4/2⌋ = 2, Bhaskar 87. Harsh’s 92 outranks 87 as well: the second swap fires — Harsh rides 4 → 2, Bhaskar settling at 4.',
      'Check the stop: the new seat 2 against its parent — PARENT(2) = ⌊2/2⌋ = 1, the root Indrayani 96. Harsh’s 92 falls short, the while-condition fails, and the sift halts: Harsh lands at seat 2, one level under the root, the property restored everywhere.',
      'Hence the full walk: two comparisons won, two swaps spent, both passengers named at each hop — over Divya 65, then over Bhaskar 87 — and the after-state reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]: three seats changed, the root untouched, and the whole re-score priced at 2 swaps against the height’s 3 levels.',
    ],
    answer: 'Harsh’s promotion costs exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — and stops under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
  },
  {
    kind: 'para',
    text: 'So the fifth verb is witnessed, and the census closes with every price paid and every walk named. The heap has now shown its whole working day — booking, serving, re-scoring — and every bill came back the same shape: one read or one write, plus at most the height in repair. What remains is to look up from the railway desk and admit what the structure already is: the same machine half the computing world runs on, wearing other coats. The schedulers ride it. The shortest-path walkers ride it. The next section names the dialects honestly and points at the books that own them.',
  },
]
