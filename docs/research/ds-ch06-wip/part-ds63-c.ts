import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The two dialects — the same machinery, the comparison flipped' },

  {
    kind: 'para',
    text: 'Name the two forms honestly, because the naming decides everything downstream. This book’s waitlist rides the max form, and by now its law is familiar: every node’s key is at least its children’s — the most urgent passenger at the root, extract-max as the serve verb, a raised key as the promoting change. The min form is the mirror: every node’s key is at most its children’s, the smallest key at the root, extract-min as the serve verb, a lowered key as the promoting change. That is the entire difference — one comparison sign, flipped. The shape is the same complete tree; the address arithmetic is the same ⌊i/2⌋ parent and 2i, 2i + 1 children; the sift discipline is the same lesson-6.2 walk, run with the comparison turned around. A max-heap and a min-heap of the same ten passengers are two different registers — Indrayani 96 at seat 1 in the one, Esha 8 at seat 1 in the other — produced by the same machinery with its sign flipped.',
  },
  {
    kind: 'table',
    caption: 'The two dialects — one machinery, the sign flipped',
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
    text: 'Now the cross-references, made once and made honestly, per the shelf’s no-duplication contract. The Operating Systems book owns the ready queue — the structure a scheduler keeps of the processes that are ready to run, each carrying a priority. When the processor frees up, the scheduler serves the highest-priority process first: that serve is this lesson’s extract-max wearing another coat, and the operating systems examination asks about it in its own register, with its own concerns — starvation, aging, the policies that decide what priority means. Some of those policies ride the min form instead: a deadline-driven scheduler wants the earliest deadline first, which is extract-min, the smallest key at the root. The structure is the same heap either way; the Operating Systems book teaches what the policies mean, and this book teaches the machinery under them. Cross-referenced, never duplicated: the door is marked on both sides.',
  },
  {
    kind: 'para',
    text: 'The Algorithms book’s cross-reference is the most famous passenger the min form ever carried. Dijkstra’s shortest-path walk — the monsoon-era question of which route through the valley’s stations is shortest — maintains a frontier of stations whose best-known distances are still improving, and at every step it serves the nearest station first: extract-min, the smallest key at the root of a min-heap. And when a shorter route to some station is discovered, that station’s key is lowered — which is change-priority, the mirror direction — and the station sifts up toward the root, exactly as Harsh sifted up when his score rose. The frontier’s serve verb, its re-score verb, its repair discipline: all of them are this chapter’s machinery with the comparison flipped. The Algorithms book owns the walk itself — why it is correct, what it costs, where it fails; this book owns the queue under it. One heap, two books, no duplication: each chapter keeps its own subject, and the structure is shared vocabulary.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Cross-referenced, never duplicated — the shelf’s working contract',
    text: 'This is the second time the chapter has marked a door to another book, and the discipline is the same: heapsort’s families live in the Algorithms book — chapter 6.2 closed on that hand-off — and now the scheduler’s ready queue and the shortest-path frontier are marked the same way. The rule is not etiquette; it is economics. A structure taught twice is a structure half-learned, and an application taught without its structure is trivia. The heap lives here, once, with its whole working day: the build, the sifts, the verbs, the prices. The applications live where their questions live — the Operating Systems book asks what a scheduling policy should value, the Algorithms book asks why the shortest-path walk is correct — and both books assume this chapter the way a timetable assumes the rails. When you meet extract-max again in another coat, you have already served it here.',
  },
  {
    kind: 'list',
    items: [
      'This book, chapter 6 — the monsoon waitlist: the max form, extract-max as the serve, a raised key promoting — Harsh’s 92 riding 2 swaps to the seat under the root.',
      'The Operating Systems book — the ready queue: the highest-priority process served first, extract-max in another coat; the deadline policies ride the min form, the earliest deadline served first.',
      'The Algorithms book — Dijkstra’s frontier: the min form, extract-min as the serve, the lowered key promoting — decrease-key is change-priority with its sign flipped.',
    ],
    marker: 'disc',
  },
  {
    kind: 'para',
    text: 'One more honest naming before the register closes: the dialects are not a hierarchy. The max form is not the “real” one and the min form a variant; they are two coats on one machine, and which coat a system wears is decided entirely by which extreme it serves. A waitlist serves the most urgent — the max. A deadline scheduler serves the soonest — the min. A shortest-path walk serves the nearest — the min. A scheduler running plain priority levels serves the highest — the max. The machinery never changes: the same complete tree, the same ⌊i/2⌋ arithmetic, the same sift up and sift down, the same O(log n) bills, the same build. Lesson 6.2’s discipline serves every one of these systems without modification beyond the comparison sign — which is the strongest sentence this chapter can say about its own structure: it was built once, and it generalizes by flipping one sign.',
  },

  { kind: 'heading', text: 'The after-state census — the standing exam register' },

  {
    kind: 'para',
    text: 'Turn to the examination lens, because this chapter’s questions have a shape and the shape is worth naming. The GATE CSE Section 4 register asks the heap family in three standing forms: the array-representation arithmetic of lesson 6.1, the heapify traces of lesson 6.2, and this lesson’s form — the after-state census. What does the array read after one operation? The question sounds like memory work and is nothing of the kind: an after-state can only be produced by walking the operation, so the examiner is really asking whether you can run the sift discipline on a small register without losing count. The three witnessed operations of this chapter are the drill set — an insert, an extract and a promotion, each costing exactly 2 swaps on the ten-name morning list — and each leaves a distinct, checkable register. Learn the three checks, and no after-state question can bluff you.',
  },
  {
    kind: 'table',
    caption: 'The after-state register — the three witnessed operations and the arrays they leave',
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
    text: 'The examiner’s after-state comes with a method. First, the passenger census: the register must hold the same names the operation started with — none lost, none duplicated, none re-sorted wholesale. Second, the changed-seats count: one operation writes one seat, plus at most one seat per swap level — the promotion wrote seats 8, 4 and 2, three seats, and no others; a proposed answer that shuffles untouched seats has done a rebuild, not an operation. Third, the heap-property spot check: verify the parent law on the changed seats only — seat 2 against seats 4 and 5, seat 4 against seats 8 and 9 — because untouched seats were legal before and are legal still. A wrong option in this family almost always fails one of the three: too many changed seats, a parent smaller than its child, or a register that quietly re-sorted. The after-state is not a memory; it is a walk you can re-run.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Verify the promoted register like an examiner',
    steps: [
      'Take the promoted register — [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — and run the three checks in order. First the passenger census: the same ten names the build seated, none served and none booked, so the count is right before any arithmetic begins.',
      'So, the changed-seats check: the promotion wrote seat 8 with the re-score, then swapped seats 8 and 4, then seats 4 and 2 — so the seats that may read differently from the built register are exactly 2, 4 and 8: seat 2 holds Harsh 92, seat 4 holds Bhaskar 87, seat 8 holds Divya 65. Every other seat is untouched: 96 at 1, 74 at 3, 26 at 5, 53 at 6, 19 at 7, 42 at 9 and 8 at 10.',
      'Now, the property spot check on the changed seats: seat 2 holds Harsh 92 against its children at seats 4 and 5 — 92 over 87 and 92 over 26, the parent law holds; seat 4 holds Bhaskar 87 against its children at seats 8 and 9 — 87 over 65 and 87 over 42, holds; and seat 2’s own parent, the root, 96 over 92, holds.',
      'Check the distractor the census catches: had Harsh taken the root, seat 1 would read 92 with Indrayani’s 96 pushed down beneath him — a parent of 92 sitting under a child of 96, the property broken at the very first comparison. The after-state family’s wrong options almost always break exactly there.',
      'Hence the verification closes: three checks, all passed — ten passengers unchanged in count, exactly three seats changed, the parent law holding at every changed seat — and the answer the examiner wants printed is [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
    ],
    answer: 'The promoted register passes all three checks — the passenger census unchanged, exactly three seats changed (2, 4 and 8), and the parent law holding at every changed seat — so [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] is the honest after-state.',
  },
  {
    kind: 'para',
    text: 'One door remains, and it opens on chapter 7. The heap’s whole answer to the railway desk has been the serve: who is most urgent, found in one read, repaired in a bounded walk. But the desk asks another question all day long, and the heap is the wrong structure for it: is this name on the list? Where is Harsh seated? The heap answers only by walking — a scan of all n seats in the worst case, the very bill this chapter spent two lessons retiring. The hash table is the structure that answers the lookup in one probe: a key’s own arithmetic computes its seat, and the roster is found without any walk at all — O(1), honestly, in the average case, with the birthday collision problem as its own confession and its own repair. The heap’s log n against the hash’s one is not a competition; it is a division of labour. The heap serves the extreme; the hash finds the name; the next chapter builds the second door, and this one closes with both keys on the same ring.',
  },
  {
    kind: 'para',
    text: 'The unit’s review sits one door down and will run every witness again — the build’s 7 swaps, the naive path’s 8, the insert’s 2, the extract’s 2, the promotion’s 2 — across the three content lessons, from the heap property to the sift discipline to this lesson’s queue. Before that, the chapter asks its five questions and sets its exercises; the after-state register above is the page they are drawn from, and every number in it is a number the engine has already pinned.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The priority queue rides the heap of the morning build, ten passengers strong. Which pairing of the ADT’s verbs with their heap prices is honest?',
        options: [
          'insert O(1), extract-max O(log n), peek O(log n), isEmpty O(1) — the new leaf needs no repair, and the peek must descend to find the maximum',
          'insert O(log n), extract-max O(n), peek O(1), isEmpty O(1) — once the root leaves, the next most urgent passenger must be scanned for',
          'insert O(log n), extract-max O(log n), peek O(1), isEmpty O(1) — every writing verb ends in a sift along at most ⌊log₂ n⌋ = 3 levels at the morning census, and the two reading verbs pay nothing',
          'all four verbs O(log n) — the height is the heap’s one price, and every verb pays it',
          'insert O(n), extract-max O(n), peek O(n), isEmpty O(n) — every verb must verify the heap property across the whole register before answering',
        ],
        answer: 2,
        explain:
          'The heap prices its verbs by whether they write. peek is one read at seat 1 — the heap property parks the maximum at a fixed address — and isEmpty is one test of the count, so both are O(1); while insert, extract-max and change-priority each write and each end in a sift, a single root path bounded by the height, at most ⌊log₂ n⌋ = 3 levels at the morning census — option 2. Option 0 gives insert a price it does not have: the new leaf is written in one move but may have to sift up three levels, and peek is one read, not a descent. Option 1 prices extract-max with chapter 4’s scan — but the heap’s whole point is that the next most urgent is produced by the sift down, never hunted across the array. Option 3 overcharges the reading verbs: the height is the price of repair, not of looking — the root’s address is free. Option 4 prices every verb as if the property had to be re-established globally — but a write breaks the property along one path only, and that is the path the sift walks.',
      },
      {
        q: 'Lesson 4.2’s waitlist, run on the unsorted array, pays what per serve — and what does the heap pay instead, at the same desk?',
        options: [
          'the scan walks all n = 10 candidates — 10 reads, every serve — while the heap reads the root at seat 1 in one read and repairs inside ⌊log₂ 10⌋ = 3 levels; the witnessed serve spent 2 swaps',
          'the scan walks 3 candidates — the height — while the heap walks all 10: the two structures simply trade walks',
          'both walk 10 — the heap reorders the work, but the bill is the same in the end',
          'the scan walks 10 and the heap repairs in 10 swaps — the same work in a different coat',
          'the scan walks 10 once — after the build, every serve is free, because the order is already stored',
        ],
        answer: 0,
        explain:
          'The debt was priced at the morning census: an unsorted array stores no order, so serve-the-highest must visit every remaining candidate — 10 reads at n = 10, every serve. The heap answers with one read at seat 1 — the maximum’s fixed address — and a repair bounded by the height, ⌊log₂ 10⌋ = 3 levels, and the witnessed serve of lesson 6.2 spent exactly 2 swaps inside that bound — option 0. Option 1 inverts the two bills: the scan is tied to the census, the repair to the height, and the two grow at different laws. Option 2 claims the heap merely reorders the same work — but the scan searches for what the heap stores: the maximum’s address is a fact of the shape, not a finding. Option 3 prices the repair at the census — the sift walks a single root path of at most 3 levels, never all ten seats. Option 4 imagines the debt is paid once — the build pays for the shape once, but every serve still owes its own small repair, and every serve still saves its own whole scan.',
      },
      {
        q: 'Harsh 31 sits at index 8 of the built register. Overnight his condition worsens and the desk re-scores him at 92. What does the promotion cost, and where does he land?',
        options: [
          'exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — landing at seat 2, under the root Indrayani 96',
          'exactly 3 swaps — over Divya 65, then Bhaskar 87, then Indrayani 96 — Harsh takes the root',
          'exactly 1 swap — over Divya 65 only; Bhaskar 87 outranks him, so he stops at seat 4',
          'no swaps — the desk writes 92 at seat 8 and the register is already a legal heap',
          'a full rebuild — the bottom-up build runs again from i = 5 down to 1, at the build’s cost of 7 swaps',
        ],
        answer: 0,
        explain:
          'The promotion is a sift up along the parent path: seat 8’s parent is ⌊8/2⌋ = 4, Divya 65, and 92 outranks her — swap 1, Harsh to seat 4, Divya to 8; seat 4’s parent is seat 2, Bhaskar 87, and 92 outranks him too — swap 2, Harsh to seat 2, Bhaskar to 4; seat 2’s parent is the root 96, and 92 falls short — the walk stops under the root: exactly 2 swaps — option 0. Option 1 promotes past the stop: 92 falls short of 96, so the root wins the last comparison and the third swap cannot fire. Option 2 stops the walk a hop early: 92 outranks 87, so Bhaskar does not hold seat 2. Option 3 forgets the repair: writing 92 at seat 8 leaves a child of 92 under a parent of 65 at seat 4 — the property is broken until the first swap. Option 4 rebuilds what never broke: the rest of the heap never stopped being a heap, so only one path needed walking — 2 swaps, not the build’s 7.',
      },
      {
        q: 'The Operating Systems book’s ready queue and the Algorithms book’s Dijkstra frontier both ride priority structures. Which pairing names the dialect each rides?',
        options: [
          'the ready queue rides the min form — it serves the earliest deadline first; Dijkstra rides the max form — he serves the farthest station first',
          'the ready queue’s highest-priority-first serve is extract-max in another coat, while Dijkstra’s frontier serves the nearest station first — extract-min on the min form: the same machinery, the comparison flipped',
          'both ride the max form — every scheduler and every shortest-path walker wants the maximum served first',
          'both ride the min form — the smallest key is always the one wanted, whatever the system',
          'neither rides a heap — the ready queue is a FIFO ring and the frontier a stack, and the priority queue stays a railway structure',
        ],
        answer: 1,
        explain:
          'The scheduler’s serve is the highest-priority process first — extract-max in another coat, the max dialect — while the deadline-driven policies ride the min form, the earliest deadline first; Dijkstra’s frontier serves the nearest station first — extract-min, the min dialect, with decrease-key as the lowered promoting change. The two dialects are one machinery with the comparison flipped — option 1. Option 0 swaps the coats and invents a farthest-station-first walk that solves nothing. Options 2 and 3 flatten the register: these systems ride both dialects, each coat chosen by which extreme is served — highest priority is a maximum, earliest deadline and nearest station are minima. Option 4 removes the structure from both systems: a FIFO ring serves arrival order, and no stack can serve an extreme on demand — the whole point of both systems is that the served element is chosen by key, which is precisely what a priority queue provides.',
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
          'The promotion writes three seats: seat 2 takes Harsh 92 after the second swap, seat 4 takes Bhaskar 87, and seat 8 takes Divya 65 after the first — with the root and every other seat untouched: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — option 3, and the changed-seats count is exactly three, the property holding at each. Option 0 stops the walk one hop early — 92 outranks 87, so the second swap is forced and Harsh cannot hold seat 4. Option 1 promotes past the stop — 92 falls short of 96, and a register with 96 seated under 92 would fail the property check at the very first comparison. Option 2 writes the score and abandons the repair — a child of 92 under a parent of 65 at seat 4, the property broken. Option 4 quietly removes a passenger: change-priority re-scores in place — nobody boards and nobody is served, and the register must still hold all ten names.',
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
            q: 'The census of verbs, priced twice. The monsoon waitlist rides the heap of the morning build. (a) Name the priority queue’s five verbs. (b) Price each on the heap and on chapter 4’s unsorted array. (c) Which substrate wins which verb — and why does the railway still rent the heap?',
            solution: [
              'Take the five verbs from the contract: insert, extract-max, peek, isEmpty and change-priority — the operations named, the representation hidden, chapter 1’s law riding a heap for the first time.',
              'So, price the heap’s side: peek is one read at seat 1 — O(1) — because the heap property parks the maximum at a fixed address; isEmpty is one test of the count — O(1); insert, extract-max and change-priority each write and each end in a sift along one root path — O(log n), at most ⌊log₂ 10⌋ = 3 levels at the morning census.',
              'Now, the array’s side: insert is one write at the end — O(1), no order kept, nothing to repair; change-priority likewise O(1), the key overwritten in place; but extract-max and peek must both scan all candidates — O(n), 10 reads at the morning census, every serve.',
              'Check the ledger column by column: the array wins insert and change-priority at O(1) against O(log n); the heap wins extract-max at O(log n) against O(n) and peek at O(1) against O(n); isEmpty ties at O(1) on any honest substrate.',
              'Hence the railway’s choice: the verb that repeats is the serve — a passenger books once, but the desk serves the register all day — and the heap prices the repeated verb low. The array is cheaper to join and ruinous to live on; the heap spends a bounded walk per write so that no serve ever scans.',
            ],
            answer: 'insert: array O(1), heap O(log n); extract-max: array O(n), heap O(log n); peek: array O(n), heap O(1); isEmpty: both O(1); change-priority: array O(1), heap O(log n) — the heap wins the serve verbs, the array the arrival verbs, and the desk serves far more often than it books.',
          },
          {
            q: 'One serve, two bills. The morning list stands at the built register [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. (a) Walk the 4.2 scan on the same ten names in arrival order. (b) Name the heap’s witnessed serve and its cost. (c) State the promise in one line.',
            solution: [
              'Take the arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it, no order stored anywhere.',
              'So, walk the scan: it opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because the unread seats promise nothing: Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, then Indrayani 96 at the ninth seat, and still the tenth visit is owed — Jayant 26. The scan closes at 10 reads, every serve, at this census.',
              'Now, the heap’s witnessed serve, from lesson 6.2: one read at seat 1 returns Indrayani 96; the last leaf moves to the root and the sift down spends exactly 2 swaps — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound with one level to spare.',
              'Check the one-line receipt: the scan 10 against the heap’s 2 swaps — the serve grows with the census on the array, with the height on the heap, O(n) against O(log n), the debt chapter 4 named at this desk and chapter 6 collects.',
              'Hence the promise, stated once: chapter 4 paid n reads to know who is most urgent; the heap pays one read to know it and at most ⌊log₂ n⌋ levels to forget it cleanly.',
            ],
            answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap’s witnessed serve reads the root once and repairs in 2 swaps, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The promotion, walked and priced. Harsh 31 is seated at index 8 of the built register. Overnight he is re-scored 92. (a) Walk the repair hop by hop, naming both passengers at each swap. (b) Give the after-state. (c) Why does the walk stop exactly where it stops?',
            solution: [
              'Take the built register [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] and the write: seat 8 changes from 31 to 92 — one assignment, and the property immediately has a question for the seat’s parent.',
              'So, the first comparison: PARENT(8) = ⌊8/2⌋ = 4 — Divya 65 — and 92 outranks 65, so the swap is forced: Harsh rides seat 8 → 4 and Divya settles at seat 8.',
              'Now, the second: PARENT(4) = ⌊4/2⌋ = 2 — Bhaskar 87 — and 92 outranks 87 as well: the second swap fires, Harsh riding seat 4 → 2 and Bhaskar settling at seat 4.',
              'Check the stop: PARENT(2) = 1 — the root Indrayani 96 — and 92 falls short; the comparison fails, the sift halts, and Harsh lands at seat 2, one level under the root, the property restored everywhere: exactly 2 swaps.',
              'Hence the after-state: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — three seats changed (2, 4, 8), the root untouched — and the walk stops because the max form stops at the first parent it cannot beat: 96 is the one score in the register that outranks Harsh’s 92.',
            ],
            answer: 'Two swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — stopping under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
          },
          {
            q: 'The examiner’s register — three after-states. Name the array after each of the chapter’s three witnessed operations on the morning list: (a) Kiran 91’s insert; (b) Indrayani 96’s extract; (c) Harsh’s re-score to 92 — and say in one clause what each walk cost.',
            solution: [
              'Take (a) first: Kiran’s emergency booking writes at seat 11 and sifts up exactly 2 swaps — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96: the register reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
              'So, (b): the serve reads the root once, moves the last leaf — Jayant 26 — into seat 1, and sifts down exactly 2 swaps — with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5): the register reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], the pre-insert shape with Kiran at the root where Indrayani stood.',
              'Now, (c): the re-score writes 92 at seat 8 and sifts up exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2): the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
              'Check the pattern the examiner is really testing: all three walks cost exactly 2 swaps on the ten-name morning list, each inside the height’s 3-level bound, and each leaves a register you can verify with the two checks — the changed seats only, and the parent law on those seats.',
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
              'So, the array’s bill: each serve scans every remaining candidate — 10 reads on the first serve, 9 on the second, and so on down to 1 — a total of 10 + 9 + ⋯ + 1 = 55 reads, the sum chapter 4 pinned as 1 + 2 + ⋯ + n in general, quadratic across the drain.',
              'Now, the heap’s bill: each serve reads the root once and repairs inside the height — at most ⌊log₂ 10⌋ = 3 levels on the morning census, and the bound only shrinks as the list empties: at most 3 levels on each of the ten serves, at most 30 level-walks in all, O(n log n) across the drain.',
              'Check the shape of the two growth laws: the array’s per-serve bill is tied to the census — every booking adds a seat the next serve must visit — while the heap’s is tied to the height, which moves only when a whole level fills: double the census and the scan’s bill doubles, while the repair gains a single level.',
              'Hence the widening gap: serve by serve the difference is roughly a factor of three on this list — 10 reads against at most 3 levels — and drain by drain it is a change of order, 55 against at most 30, O(n²) against O(n log n), the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
            ],
            answer: 'The array’s drain: 10 + 9 + ⋯ + 1 = 55 reads, quadratic in general. The heap’s drain: one read a serve plus at most 3 levels of repair — at most 30 level-walks, O(n log n) in general. The scan grows with the census, the sift with the height: the gap widens by construction.',
            figures: [
              {
                caption:
                  'The cost curve for this solution: the 4.2 scan’s reads climbing linearly with the census — 1 read at one passenger, 11 at eleven — against the heap repair’s bound ⌊log₂ n⌋ stepping from zero levels to 3, with the witnessed 2-swap serve ringed in amber at n = 11; the right panel totals the drain, the array’s 55 reads against the heap’s at most 30 level-walks, and states the two growth laws.',
                svg: ds63CostCurveSvg(),
              },
            ],
          },
          {
            q: 'The cross-reference map. Three systems ride priority structures: this book’s waitlist, the Operating Systems book’s ready queue, and the Algorithms book’s Dijkstra frontier. For each, name the dialect, the serve verb, and the change-priority direction that promotes — and state the shelf’s contract in one sentence.',
            solution: [
              'Take this book’s waitlist first: the monsoon register rides the max form — every node’s key at least its children’s, Indrayani 96 at the root — its serve verb is extract-max, and a raised key promotes: Harsh’s 92 rides 2 swaps up, over Divya and over Bhaskar, to the seat under the root.',
              'So, the ready queue: the scheduler serves the highest-priority process first — extract-max in another coat, the max dialect — while the deadline-driven policies ride the min form, the earliest deadline served first, extract-min; a raised priority promotes on the max coat, and an earlier deadline — a lowered key — promotes on the min coat.',
              'Now, Dijkstra’s frontier: the shortest-path walk serves the nearest station first — extract-min, the min form, the smallest distance at the root — and its famous decrease-key is change-priority lowered: the shorter route re-scores a station downward, and the station sifts up toward the root of the min-heap, exactly the mirror of Harsh’s promotion.',
              'Check the machinery census: one complete tree, one ⌊i/2⌋ arithmetic, one sift discipline — the max form and the min form differ by a single comparison sign, and every system above runs one of the two without further modification.',
              'Hence the shelf’s contract in one sentence: the heap and its verbs live here, once, and the applications live in their own books — the Operating Systems book owns what a scheduling policy should value, the Algorithms book owns why the shortest-path walk is correct — cross-referenced at the door, never duplicated inside.',
            ],
            answer: 'The waitlist: max form, extract-max, raised keys promote. The ready queue: extract-max on the priority coat, extract-min on the deadline coat — lowered deadlines promote. Dijkstra: min form, extract-min, decrease-key promotes. One machinery, the comparison flipped — and the applications stay in their own books.',
            figures: [
              {
                caption:
                  'The cross-reference map for this solution: three panels — this book’s monsoon waitlist (the max form, Indrayani 96 at the root over Bhaskar 87 and Gauri 74, extract-max, a raised key promoting); the Operating Systems book’s ready queue (the highest-priority process served first — extract-max in another coat, with the deadline policies riding the min form); and the Algorithms book’s Dijkstra frontier (the nearest station first — extract-min, decrease-key promoting) — over the strip naming one machinery with the comparison flipped.',
                svg: ds63CrossRefSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
