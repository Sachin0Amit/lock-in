import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* THE FRESH REVERSAL DRILL (solution figure) — the 5-coach rake      */
/* N1-N5 before the walk, the five-hop ledger with prev named at      */
/* every visit and one coupling turned per visit, and the after-      */
/* state N5-N4-N3-N2-N1 with the head re-assigned to N5 (PIN R05).    */
/* ------------------------------------------------------------------ */
function ds3RReversalDrillSvg(): string {
  const W = 920
  const H = 470
  const strip = (y: number, labels: string[], color: string, headNote: string): string => {
    let out =
      '<rect x="28" y="' + y + '" width="58" height="30" rx="15" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="57" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">head</text>' +
      '<text x="28" y="' + (y - 6) + '" font-size="12" fill="#64748b">' + headNote + '</text>' +
      '<line x1="88" y1="' + (y + 15) + '" x2="104" y2="' + (y + 15) + '" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="113,' + (y + 15) + ' 104,' + (y + 10.5) + ' 104,' + (y + 19.5) + '" fill="' + color + '"/>'
    for (let i = 0; i < labels.length; i++) {
      const x = 116 + i * 116
      out +=
        '<rect x="' + x + '" y="' + y + '" width="54" height="30" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
        '<rect x="' + (x + 54) + '" y="' + y + '" width="30" height="30" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
        '<text x="' + (x + 27) + '" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + labels[i] + '</text>' +
        '<circle cx="' + (x + 69) + '" cy="' + (y + 15) + '" r="3" fill="' + color + '"/>'
      if (i < labels.length - 1) {
        out +=
          '<line x1="' + (x + 86) + '" y1="' + (y + 15) + '" x2="' + (x + 104) + '" y2="' + (y + 15) + '" stroke="' + color + '" stroke-width="2"/>' +
          '<polygon points="' + (x + 114) + ',' + (y + 15) + ' ' + (x + 105) + ',' + (y + 10.5) + ' ' + (x + 105) + ',' + (y + 19.5) + '" fill="' + color + '"/>'
      }
    }
    const lastX = 116 + (labels.length - 1) * 116
    out +=
      '<line x1="' + (lastX + 86) + '" y1="' + (y + 15) + '" x2="' + (lastX + 100) + '" y2="' + (y + 15) + '" stroke="#94a3b8" stroke-width="2"/>' +
      '<polygon points="' + (lastX + 108) + ',' + (y + 15) + ' ' + (lastX + 100) + ',' + (y + 11) + ' ' + (lastX + 100) + ',' + (y + 19) + '" fill="#94a3b8"/>' +
      '<rect x="' + (lastX + 112) + '" y="' + y + '" width="54" height="30" rx="6" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="' + (lastX + 139) + '" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" fill="#64748b">null</text>'
    return out
  }
  const ledgerRow = (cy: number, n: number, text: string): string =>
    '<circle cx="48" cy="' + cy + '" r="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>' +
    '<text x="48" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="72" y="' + (cy + 4) + '" font-size="12" fill="#1e293b">' + text + '</text>'
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh reversal drill: the five-coach rake N1 to N5 before the walk with the head at N1; the five-hop ledger with prev named at every visit and one coupling turned per visit; and the after-state N5 N4 N3 N2 N1 with the head re-assigned to N5." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="36" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh reversal drill — the 5-coach rake N1-N5 turned in the siding</text>' +
    '<text x="36" y="46" font-size="12" fill="#64748b">Five coaches, five coupling re-directions, one head re-assignment — no coach moves; only the couplings turn.</text>' +
    strip(84, ['N1', 'N2', 'N3', 'N4', 'N5'], '#2563eb', 'BEFORE — head at N1, every coupling forward') +
    '<text x="36" y="150" font-size="12" font-weight="700" fill="#1e293b">the walk, hop by hop — prev named at every visit, one coupling turned per visit</text>' +
    ledgerRow(168, 1, 'visit N1 · prev = null → turn N1’s coupling to null · prev ← N1') +
    ledgerRow(198, 2, 'visit N2 · prev = N1 → turn N2’s coupling to N1 · prev ← N2') +
    ledgerRow(228, 3, 'visit N3 · prev = N2 → turn N3’s coupling to N2 · prev ← N3') +
    ledgerRow(258, 4, 'visit N4 · prev = N3 → turn N4’s coupling to N3 · prev ← N4') +
    ledgerRow(288, 5, 'visit N5 · prev = N4 → turn N5’s coupling to N4 · prev ← N5 · curr = null — halt') +
    '<text x="36" y="322" font-size="12" font-weight="700" fill="#059669">the census — 5 coaches · 5 coupling re-directions · 1 head re-assignment: head ← N5</text>' +
    strip(362, ['N5', 'N4', 'N3', 'N2', 'N1'], '#059669', 'AFTER — the head re-assigned to N5, every coupling turned') +
    '<text x="36" y="428" font-size="12" fill="#64748b">the after-state reads N5-N4-N3-N2-N1 — the guard now walks N5 → N4 → N3 → N2 → N1 and meets null behind N1.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH SPARSE DRILL (solution figure) — the 6 × 8 = 48-cell    */
/* off-season board with 5 bookings lit, and the census panel: the    */
/* dense 48-cell bar against the 15-cell sparse bar of five triples,  */
/* the 33-cell saving, and this board's one-third line 48 ÷ 3 = 16    */
/* (PIN R06; the line derived in one step from the pinned 48).        */
/* ------------------------------------------------------------------ */
function ds3RSparseDrillSvg(): string {
  const W = 760
  const H = 348
  const litCells: [number, number][] = [
    [1, 2],
    [2, 6],
    [3, 0],
    [4, 4],
    [5, 7],
  ]
  let grid = ''
  let booking = 1
  for (let r = 0; r < 6; r++) {
    grid +=
      '<text x="40" y="' + (84 + r * 26 + 16) + '" text-anchor="end" font-size="12" fill="#64748b">R' + (r + 1) + '</text>'
    for (let c = 0; c < 8; c++) {
      const x = 46 + c * 26
      const y = 84 + r * 26
      const isLit = litCells.some((p) => p[0] === r && p[1] === c)
      if (isLit) {
        grid +=
          '<rect x="' + x + '" y="' + y + '" width="24" height="24" fill="#059669" stroke="#059669" stroke-width="1"/>' +
          '<text x="' + (x + 12) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + booking + '</text>'
        booking++
      } else {
        grid +=
          '<rect x="' + x + '" y="' + y + '" width="24" height="24" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
      }
    }
  }
  let colLabels = ''
  for (let c = 0; c < 8; c++) {
    colLabels +=
      '<text x="' + (46 + c * 26 + 12) + '" y="76" text-anchor="middle" font-size="12" fill="#64748b">' + (c + 1) + '</text>'
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh sparse drill: a six by eight board of forty-eight cells with five bookings lit, and the census panel beside it — the dense bar of forty-eight cells against the sparse bar of fifteen, the thirty-three cell saving, and the one-third line at sixteen." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh sparse drill — the 6 × 8 off-season board</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">48 cells, 5 bookings: the dense board pays 48, the sparse triple list pays 15 — 33 cells saved.</text>' +
    colLabels +
    grid +
    '<text x="46" y="264" font-size="12" fill="#334155">the board — 6 rows × 8 columns = 48 cells, 5 lit</text>' +
    '<rect x="300" y="64" width="430" height="212" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>' +
    '<text x="316" y="88" font-size="12" font-weight="700" fill="#1e293b">the storage census</text>' +
    '<rect x="316" y="102" width="300" height="24" rx="5" fill="#dc2626"/>' +
    '<text x="466" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">dense — 48 cells</text>' +
    '<rect x="316" y="140" width="94" height="24" rx="5" fill="#059669"/>' +
    '<text x="363" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">15</text>' +
    '<text x="420" y="157" font-size="12" fill="#1e293b">sparse — 5 triples × 3 = 15</text>' +
    '<text x="316" y="190" font-size="12" fill="#334155">one (coach, berth, PNR) triple per booking — 3 cells each</text>' +
    '<text x="316" y="212" font-size="12" fill="#334155">the saving: 48 − 15 = 33 cells</text>' +
    '<text x="316" y="234" font-size="12" fill="#334155">the one-third line here: 48 ÷ 3 = 16 — 5 bookings sit far under</text>' +
    '<text x="316" y="256" font-size="12" fill="#64748b">the lit cells: (R2,C3) · (R3,C7) · (R4,C1) · (R5,C5) · (R6,C8)</text>' +
    '<text x="46" y="316" font-size="12" fill="#64748b">the same census as the 576-cell grid, on one small board — sparse wins far under its one-third line.</text>' +
    '</svg>'
  )
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the exam register and the week plan' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 syllabus — Programming and Data Structures — tests this unit through standing families, and the review’s last craft job is to name them plainly. Reversal after-state traces: given a list and a sequence of re-couplings, the examination asks what the list reads afterwards — the after-state, not the mechanism. Pointer-rewiring multiple-choice questions: which two assignments insert a node, which single assignment deletes one, what a botched walk orphans. Sparse-cell counting: given a grid and a booking census, price dense against sparse and name the saving. And polynomial addition walks: merge two coefficient lists term by term and read the sum. Every family is answered by a witness this unit already re-ran; the register drills recognition, not new material.',
  },

  {
    kind: 'para',
    text: 'An after-state trace is answered with a table in the head, three columns wide: curr, prev, and the coupling turned. Take the composite the register loves: the rake C1 C2 C3 C4 C5 takes X between C3 and C4, and then C4 is uncoupled. The insert re-directs two links — C3 → X and X → C4 — leaving C1 C2 C3 X C4 C5; the delete then re-directs one link, X → C5, and C4 walks away. The final rake reads C1 C2 C3 X C5, and the census runs two re-directions plus one — three link writes in all, no coach moved at any point. The discipline is the unit’s whole craft in miniature: name prev and curr, count the re-directions, recite the after-state.',
  },

  {
    kind: 'table',
    caption: 'The composite trace, drawn as the register wants it read — one row per edit, the after-state named each time.',
    head: ['The edit', 'The re-directions paid', 'The rake reads afterwards'],
    rows: [
      ['insert X between C3 and C4', 'two links — C3 → X and X → C4', 'C1 C2 C3 X C4 C5'],
      ['delete C4', 'one link — X → C5', 'C1 C2 C3 X C5'],
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register, drilled',
    text: 'Four families, one drill set. Reversal traces — re-run M1-M4 and the fresh N1-N5 until the after-state is a reflex. Pointer rewiring — the two-line insert, the one-line delete, the seven-line reversal. Sparse counting — 576 vs 78, 42 vs 27, and the fresh 48 vs 15. Polynomial walks — the merge to 6 + 3x + 6x² and the cross-walk to 8 + 6x + 22x² + 15x³ + 5x⁴. The examination recycles witnesses, not surprises.',
  },

  {
    kind: 'para',
    text: 'The cost table is the unit’s final recitation, both columns at once, because the examination prices structures exactly this way. Reach the k-th berth or coach: the array answers in one stride — berth 37 — while the linked rake walks, 4 hops to C5. Insert at a known place: the array ripples 67 shifts at berth 5 of 72; the coupling pays two re-directions. Delete a known node: the array ripples again, the coupling re-directs one link, C3 → C4. Search an unsorted key: linear on both — the roll call on the ledger, k couplings to Ck on the rake — and the binary search rides neither the couplings nor an unsorted column. Two columns, four questions, no column winning both: that is the recitation.',
  },

  {
    kind: 'table',
    caption: 'The cost table recited — the unit’s whole argument in eight cells.',
    head: ['The question', 'The array column', 'The linked column'],
    rows: [
      ['reach the k-th berth or coach', 'O(1) — berth 37 in one stride', 'O(n) — 4 hops to C5'],
      ['insert at a known place', 'O(n) — 67 shifts at berth 5 of 72', 'O(1) — two re-couplings, C3 → X and X → C4'],
      ['delete a known node', 'O(n) — the delete ripple, 67 shifts', 'O(1) — one re-direction, C3 → C4'],
      ['search an unsorted key', 'O(n) — the roll call', 'O(n) — searching Ck walks k couplings'],
    ],
  },

  {
    kind: 'para',
    text: 'A unit closes better on a schedule than on a mood, so the review sets one: a consolidation week, one sitting per day, every day re-running witnesses rather than re-reading prose. The plan assumes the hour a day this book has asked for throughout; halve everything before you skip a day, because spacing beats cramming on every census of learning this author trusts. Each day names its seat, its witnesses, and its drill — and the last day is this review itself.',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Day 1 — Lesson 3.1 re-walked: recite the node as (data · next), the insert walk C1 C2 C3 X C4 C5, the 4-hop access to C5, and the null census 8 = 7 + 1; then re-price the 67-shift contrast from memory.',
      'Day 2 — Lesson 3.1 closed: the delete witness (one re-direction, C3 → C4), the empty-rake law, and the cost table’s second column written out blank and filled from recall.',
      'Day 3 — Lesson 3.2 re-walked: the header node, the prev · curr discipline, and the reversal M1-M2-M3-M4 traced on paper with prev named at every visit — the after-state M4-M3-M2-M1 until it is a reflex.',
      'Day 4 — Lesson 3.2 closed: the doubly census 16 = 14 + 2, the 7-hop backward walk, the known-coach delete at O(1), and the circular loop service’s stop-at-head discipline.',
      'Day 5 — Lesson 3.3 re-walked: the sum 6 + 3x + 6x² and the product 8 + 6x + 22x² + 15x³ + 5x⁴, each walked term by term on paper; the zero-term census [2, 5].',
      'Day 6 — Lesson 3.3 closed: the sparse census 576 vs 78 (498 saved), the one-third line 192, and the timetable 42 vs 27; then the fresh drills — N1-N5 reversed and the 6 × 8 board priced 48 vs 15.',
      'Day 7 — this review re-read whole, the quiz re-taken cold, and the exercises re-worked; the doorstep to chapter 4 named.',
    ],
  },

  { kind: 'heading', text: 'The doorstep — Stacks and Queues' },

  {
    kind: 'para',
    text: 'Every unit of this book ends at a signed door, and unit 3’s reads: chapter 4, Stacks and Queues. The two shapes return from chapter 1’s ADT contract as old friends — the plate dispenser at the wayside canteen, where the last plate stacked is the first plate served, and the tea-stall line, where the first passenger in line is the first passenger served. What changes at this doorstep is implementation: chapter 1 named the contracts, and chapter 4 builds each on BOTH structures this book now owns. The stack rides an array ring — a fixed plate column with the top pointer marching — and equally a linked chain of coaches, each new plate coupled at the head in $O(1)$, the coupling’s cheap insert doing exactly the work it was bought for.',
  },

  {
    kind: 'para',
    text: 'The unit’s trade, in other words, does not close at this door; it becomes the choosing. An array-backed queue on a ring gives $O(1)$ service at both ends but pays the fixed capacity chapter 2 priced — the honesty the coupling answered. A linked queue grows coach by coach with no 67-shift fear, and pays the walk wherever a mid-list edit is asked for. Stacks and queues only ever touch the ends — which is precisely why both structures serve them so well — and chapter 4’s first job is to price that service on both columns, the same two columns this unit just recited. The coupling answers the fixed-capacity honesty: that sentence, walked for a whole unit, is the doorstep’s inscription.',
  },

  {
    kind: 'para',
    text: 'The unit closes as it opened, on a count. Four lessons: the linked idea that declared the coupling, the pointer craft that disciplined it, the application census that found the work it pays for, and this review that recited all three. The GATE S4 lens, recited whole: reversal traces, pointer rewiring, sparse-cell counting and polynomial walks are the standing families, and every one of them is answered by a number this unit pinned. The railway rests — the rake couples at C8’s null, the maintenance rake stands reversed in its siding, the polynomials are filed, the off-season grid is priced. Chapter 4 boards: the plate dispenser and the tea-stall line wait at the platform, and both structures this book owns are about to serve them.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the fresh reversal drill',
    steps: [
      'Take the fresh 5-coach rake N1-N2-N3-N4-N5 in the siding, the head at N1, and the guard starting with prev = null and curr = N1.',
      'So, the walk visits N1 (prev = null), N2 (prev = N1), N3 (prev = N2), N4 (prev = N3) and N5 (prev = N4), turning each coupling to face the coach behind it.',
      'Now, count the turns: N1’s coupling to null, N2’s to N1, N3’s to N2, N4’s to N3, N5’s to N4 — five coupling re-directions, exactly one per visit.',
      'Check the halt: curr runs past N5 to null, and the head is re-assigned to prev — the drill’s one head re-assignment, head ← N5.',
      'Hence the after-state reads N5-N4-N3-N2-N1: five coaches, five re-directions, one head re-assignment, and no coach moved in the siding.',
    ],
    answer: 'The after-state is N5-N4-N3-N2-N1, with the head at N5 — five coupling re-directions and one head re-assignment.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit mattered',
    text: 'Chapter 1 priced the probe, chapter 2 priced the stride — and chapter 3 priced the coupling. Together the three prices are the whole subject in miniature: every structure to come — stacks, queues, trees, tables, graphs — is a standing answer to the question this unit learned to ask: what does one edit cost, and what does one access cost?',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A new coach X must ride between C3 and C4 on the coupled rake. What does the insert cost, and what does chapter 2’s array pay for the comparable edit?',
        options: [
          'One re-direction — C3 → C4 — because a link is a link, insert or delete alike.',
          'Two re-directions and 67 shifts — the coupling and the array pay the same for their edits.',
          'Four re-directions — C3 → X, X → C4, C4 → C3 and X → C5, turning every neighbouring coupling.',
          'Two re-directions — C3 → X and X → C4 — while chapter 2’s array paid 67 shifts for its berth-5 insert on the full 72-berth coach.',
          'Seventy-two re-directions — every berth of the full coach moves one place.',
        ],
        answer: 3,
        explain: 'The insert witness pins it: coupling X between C3 and C4 re-directs exactly two links, C3 → X and X → C4, and the other coaches never move — their data cells are untouched, which is why the walk on the 5-coach rake reads C1 C2 C3 X C4 C5. Option 0 quotes the delete witness: uncoupling X re-directs one link, C3 → C4, but that is the price of removal, not of insertion. Option 1 splices the array’s price onto the linked edit — the 67 shifts belong to the contiguous column alone, and the contrast between two links and 67 shifts is the whole point the unit pinned. Option 2 double-counts and invents re-directions: the neighbours’ own couplings are never touched, and C4 → C3 would turn a coupling backwards. Option 4 counts berths, not links — the full 72-berth coach moves its berths only in the array’s ripple, never on the coupled rake.',
      },
      {
        q: 'The maintenance rake M1-M2-M3-M4 is reversed in the siding. What does the walk cost, and what does the rake read afterwards?',
        options: [
          'Four coaches each move one place; the rake still reads M1-M2-M3-M4 with the head at M1.',
          'The rake reads M4-M3-M2-M1 after the four coaches are physically re-arranged — the only way to reverse a list.',
          'Four coupling re-directions and one head re-assignment; the rake reads M4-M3-M2-M1, and no coach moved.',
          'One re-direction — the head is simply re-assigned to M4, and the couplings need no change.',
          'Eight re-directions — every coupling of the rake turns twice, once on the way out and once on the way back.',
        ],
        answer: 2,
        explain: 'The reversal walk visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes — four re-directions — and when curr runs off the end, the head is re-assigned to prev, M4: the rake reads M4-M3-M2-M1. Option 0 keeps the forward order and moves coaches, when the census’s whole point is that no coach moves — only the couplings turn. Option 1 reaches the right after-state by the wrong mechanism: physical re-arrangement is exactly what the reversal never needs, and the siding never touches a wheel. Option 3 forgets that each coupling must actually be turned — a head re-assignment alone leaves M4’s coupling pointing at null, so the walk from M4 would orphan the other three coaches. Option 4 doubles the count: each coupling turns exactly once, one re-direction per visited coach, and the head re-assignment is the single extra write.',
      },
      {
        q: 'Recite the coupling census: an 8-coach singly linked rake, and the same rake fitted doubly.',
        options: [
          'Singly 8 couplings, all live; doubly 16, all live — the nulls are bookkeeping, not links.',
          'Singly 8 = 7 live + the van’s null; doubly 16 = 14 live + 2 nulls — the engine’s front and the van’s back.',
          'Singly 7 = 7 live + 0 nulls; the van’s null is not a coupling and is not counted.',
          'Doubly 16 = 15 live + 1 null; only the van’s back coupling ends in null.',
          'Doubly 64 = every coach coupled to every other coach, plus the two nulls at the ends.',
        ],
        answer: 1,
        explain: 'Each of the 8 coaches carries exactly one coupling in the singly case: the 7 between neighbours run live, and the guard van’s back coupling reads null — the census 8 = 7 + 1. Fitted doubly, each coach carries two couplings, front and back: 14 live links and 2 nulls — the engine’s front and the van’s back — for 16 = 14 + 2. Option 0 denies the very nulls the walk terminates on; the van’s null coupling is a real link field, the thing the while-loop tests. Option 2 drops it from the count for the same bad reason — the null is the eighth coupling, present and decisive. Option 3 forgets the engine’s front null on the doubly rake: both ends must terminate. Option 4 describes a complete graph, not a list — a doubly linked coach couples to its two neighbours, never to every coach on the rake, so 64 pairings do not exist.',
      },
      {
        q: 'The fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² walk their sum as linked coefficient lists. What does the merge produce, and how does B’s zero x-coefficient ride?',
        options: [
          '6 + 3x + 6x² — the merge walks both lists once, term by term, and the zero rides honestly.',
          '8 + 6x + 22x² + 15x³ + 5x⁴ — every term of A pairs with every term of B in a cross-walk.',
          '6 + 3x + 6x² — but only after the merge skips B’s zero node and revisits it on a second pass.',
          '6 + 3x + 6x⁴ — the exponents add across the walk, term against term.',
          '2 + 3x + 6x² — the merge keeps B’s constant as its own and appends A’s coefficients.',
        ],
        answer: 0,
        explain: 'Aligned by exponent, the merge adds 4 + 2 = 6 at the constant, 3 + 0 = 3 at the x-term and 1 + 5 = 6 at the x²-term — the sum reads 6 + 3x + 6x² in one pass over both lists, with B’s zero x-coefficient riding honestly. Option 1 quotes the product walk: 3 × 3 = 9 term-products is the cross-walk’s arithmetic, not the merge’s — a sum never pairs term against term across exponents. Option 2 invents a skip-and-revisit: when the stored list carries the zero, the merge simply adds it where it stands; dropping zeros is the storage census (the list [2, 5], two nodes), a design choice and never a merge step. Option 3 adds exponents — coefficient walks add coefficients while the exponents stay aligned, or the alignment is lost. Option 4 keeps B’s constant 2 instead of summing 4 + 2, a merge that read only one of its two lists.',
      },
      {
        q: 'The off-season reservation grid spans 8 coaches × 72 berths = 576 cells and holds 26 bookings. Price dense against sparse, and name the break-even line.',
        options: [
          'Dense 576 against sparse 26 — each booking costs one cell in the triple list.',
          'Dense 576 against sparse 26 × 3 = 78 — 498 cells saved — and sparse wins while entries stay under the one-third line 192 = 576 ÷ 3.',
          'Dense 576 against sparse 78, but the break-even sits at 26 entries — the current census is the line itself.',
          'Dense 42 against sparse 27 — 15 cells saved — the winter timetable’s census, carried across.',
          'Dense 576 against sparse 78, with a saving of 488 cells.',
        ],
        answer: 1,
        explain: 'A sparse list pays one (coach, berth, PNR) triple per booking — 26 × 3 = 78 cells against the board’s 576 — so the saving is 576 − 78 = 498 cells; the density law keeps sparse the winner while entries stay under one third of the cells, and 576 ÷ 3 = 192 names that line, with the grid sitting at 26/576 = 4.5 percent, far under. Option 0 forgets the triple — each booking costs three cells, not one, which is the whole arithmetic of the census. Option 2 mistakes the current count for the break-even: 192 is the line, 26 the census, and conflating them loses the margin the law needs. Option 3 quotes the timetable witness — 7 × 6 = 42 cells, 9 services, 27 sparse, 15 saved — a different board carried across by mistake. Option 4 slips the subtraction: 576 − 78 = 498, not 488.',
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
            q: 'Recite the insert witness on the coupled rake: a new coach X must ride between C3 and C4. Count the re-directions, name them, walk the 5-coach rake afterwards, and contrast chapter 2’s array price.',
            solution: [
              'Take the rake as coupled — each coach carrying its berths and one coupling — and the task: X rides between C3 and C4.',
              'So, the guard re-couples C3’s link from C4 to X, and couples X’s fresh link to C4: exactly two re-directions, C3 → X and X → C4.',
              'Now, on the 5-coach rake the whole walk reads C1 C2 C3 X C4 C5 — the other coaches never moved, and their data cells were never touched.',
              'Check the contrast: chapter 2’s insert at berth 5 of the full 72-berth array paid 67 shifts, every berth behind the gap moving one place.',
              'Hence the linked insert costs two re-directions at a known node, $O(1)$, against the array’s 67-shift ripple, $O(n)$.',
            ],
            answer: 'Two re-couplings — C3 → X and X → C4 — giving the walk C1 C2 C3 X C4 C5; the array paid 67 shifts.',
          },
          {
            q: 'An 8-coach rake runs singly linked; its twin runs doubly linked. Recite the coupling census for both, and state the empty-rake law.',
            solution: [
              'Take the singly linked rake: 8 coaches, each carrying exactly one coupling.',
              'So, 7 couplings run live between neighbours — C1 to C2 through C7 to C8 — and the guard van’s back coupling reads null: the census is 8 = 7 + 1.',
              'Now, the doubly linked twin carries two couplings per coach, front and back: 14 run live and two ends sit null — the engine’s front and the van’s back — so 16 = 14 + 2.',
              'Check the empty rake: the engine with no coaches is the head pointing at null — the empty list is one pointer, not nothing.',
              'Hence the census reads singly 8 = 7 + 1 and doubly 16 = 14 + 2, and the empty list is one pointer.',
            ],
            answer: 'Singly 8 = 7 live + 1 null; doubly 16 = 14 live + 2 nulls; the empty list is the head pointing at null.',
          },
          {
            q: 'Walk the reversal of the maintenance rake M1-M2-M3-M4: name prev at every visit, state the after-state, and give the census.',
            solution: [
              'Take the siding and the rake M1-M2-M3-M4, the head at M1, and the walk starting with prev = null, curr = M1.',
              'So, the walk visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes.',
              'Now, when curr runs past M4 to null the walk halts, and the head is re-assigned to prev — M4 — so the rake reads M4-M3-M2-M1.',
              'Check the census: four coaches, four coupling re-directions, one head re-assignment — and no coach moved in the siding, only the couplings turned.',
              'Hence the after-state is M4-M3-M2-M1 with the head at M4, at the price of four re-directions and one head re-assignment.',
            ],
            answer: 'The rake reads M4-M3-M2-M1 with the head at M4 — four coupling re-directions and one head re-assignment, no coach moved.',
          },
          {
            q: 'B(x) = 2 + 0x + 5x² is stored as a linked list of nonzero terms, one node per term, powers ascending. Recite the stored list and its node count, and name the discipline a new term obeys.',
            solution: [
              'Take B’s declared coefficient list [2, 0, 5] — one node per term, powers ascending.',
              'So, the stored list keeps only the nonzeros: the constant node 2 and the x²-node 5, reading [2, 5] — 2 nodes.',
              'Now, a new term obeys the insert-in-order discipline: it walks to its exponent’s place and couples in there — a 7x³ node walks past the x² node and couples in after it.',
              'Check the sum ride: when the declared list carries the zero instead, the merge still walks both lists once and the zero rides honestly — the design census names the storage choice.',
              'Hence B stores [2, 5] — 2 nodes — and every new term inserts in exponent order.',
            ],
            answer: 'The stored list is [2, 5] — 2 nodes — and new terms insert in exponent order by the insert-in-order discipline.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the access: the guard must reach coach C5 from the engine. Walk the couplings, contrast the array, and state the search census for coach Ck.',
            solution: [
              'Take the engine at the head — the engine owns the first coupling — and the target C5.',
              'So, the walk crosses the couplings C1 → C2 → C3 → C4 → C5: 4 hops, one per coupling.',
              'Now, the array column reached berth 37 in a single stride — the address arithmetic chapter 1 priced — so access is $O(n)$ against $O(1)$, the honest trade.',
              'Check the search census: searching for coach Ck from the engine walks k couplings, and the binary search cannot ride a linked list — there is no mid to jump to.',
              'Hence the access to C5 pays 4 hops, and search on the coupled rake is linear — the price of losing the arithmetic.',
            ],
            answer: 'Reaching C5 pays 4 hops (C1 → C2 → C3 → C4 → C5) against the array’s one stride to berth 37; searching Ck walks k couplings, and no binary search rides the couplings.',
          },
          {
            q: 'The fresh drill: a 5-coach rake N1-N5 must be reversed in the siding. Walk the reversal hop by hop with prev named at every visit, give the census, and state the after-state.',
            solution: [
              'Take N1-N2-N3-N4-N5 with the head at N1, and the walk starting at prev = null, curr = N1.',
              'So, the walk visits N1 (prev = null), N2 (prev = N1), N3 (prev = N2), N4 (prev = N3) and N5 (prev = N4), turning each coupling to face its predecessor.',
              'Now, each visit re-directs exactly one coupling — N1’s to null, then N2’s to N1, N3’s to N2, N4’s to N3 and N5’s to N4 — five re-directions in all, and when curr runs past N5 the head is re-assigned to N5.',
              'Check the census: 5 coaches, 5 coupling re-directions, 1 head re-assignment — and no coach moved in the siding.',
              'Hence the after-state reads N5-N4-N3-N2-N1, with the head at N5.',
            ],
            answer: 'Five coupling re-directions and one head re-assignment; the after-state reads N5-N4-N3-N2-N1 with the head at N5.',
            figures: [
              {
                caption: 'The fresh reversal drill drawn whole: the rake N1-N5 before the walk with the head at N1, the five-hop ledger with prev named at every visit and one coupling turned per visit, and the after-state N5-N4-N3-N2-N1 with the head re-assigned to N5 and the new null behind N1.',
                svg: ds3RReversalDrillSvg(),
              },
            ],
          },
          {
            q: 'The 8-coach rake is re-fitted doubly linked. Recite the link census, price the backward walk from C8 to C1, and price the delete of a known coach.',
            solution: [
              'Take the doubly linked rake: two couplings per coach, front and back.',
              'So, the census reads 16 = 14 + 2 — fourteen live couplings and two nulls, the engine’s front and the van’s back.',
              'Now, the backward walk from C8 to C1 crosses the back-couplings one at a time — 7 hops, the mirror of the forward seven.',
              'Check the delete: deleting a KNOWN coach costs $O(1)$ — two links re-directed, the neighbours re-coupled to each other, and no walk from the engine needed.',
              'Hence the doubly rake carries 16 links, walks backwards in 7 hops, and deletes a known coach at $O(1)$.',
            ],
            answer: '16 = 14 live + 2 nulls; the backward walk C8 → C1 costs 7 hops; a known coach deletes at O(1) with two links re-directed.',
          },
          {
            q: 'The fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² ride their linked lists. Walk the sum, then walk the product, and account for the x² pile.',
            solution: [
              'Take the two lists, one node per term, powers ascending: A as 4, 3, 1 and B as 2, 0, 5.',
              'So, the sum merge walks both lists once, term by term: 4 + 2 = 6, 3 + 0 = 3, 1 + 5 = 6 — the sum reads 6 + 3x + 6x², with B’s zero x-coefficient riding honestly.',
              'Now, the product cross-walk pairs every term of A with every term of B — 3 × 3 = 9 term-products — and collects by exponent: the constants give 4 · 2 = 8; the x-term gives 4 · 0 + 3 · 2 = 6; the x² pile collects 4 · 5 = 20 plus 1 · 2 = 2, that is 20 + 2; the x³-term gives 3 · 5 = 15; the x⁴-term gives 1 · 5 = 5.',
              'Check the product string: 8 + 6x + 22x² + 15x³ + 5x⁴ — five terms assembled from the nine pairings.',
              'Hence the sum is 6 + 3x + 6x² and the product is 8 + 6x + 22x² + 15x³ + 5x⁴, with the x² pile at 20 + 2.',
            ],
            answer: 'A + B = 6 + 3x + 6x² (one merge pass, the zero riding honestly); A × B = 8 + 6x + 22x² + 15x³ + 5x⁴ from 9 term-products, the x² pile collecting 20 + 2.',
          },
          {
            q: 'The winter timetable is a 7-day × 6-slot matrix holding 9 services. Price dense against sparse, and name the saving.',
            solution: [
              'Take the board: 7 days × 6 slots = 42 cells, 9 of them services.',
              'So, dense storage pays the whole board — 42 cells — whether or not the slots run empty.',
              'Now, the sparse list pays one (day, slot, service) triple per service: 9 × 3 = 27 cells.',
              'Check the saving: 42 − 27 = 15 cells — the timetable witness.',
              'Hence dense 42 against sparse 27, the 15-cell saving — and 9 services sit under this board’s one-third line at 14 = 42 ÷ 3.',
            ],
            answer: 'Dense 42 against sparse 9 × 3 = 27 — the 15-cell saving, with 9 services under the line 14 = 42 ÷ 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh drill: a 6 × 8 off-season board holds 5 bookings. Price dense against sparse, name the saving, and set this board’s one-third line.',
            solution: [
              'Take the board: 6 rows × 8 columns = 48 cells, with 5 bookings lit on it.',
              'So, dense storage pays the board itself — 48 cells.',
              'Now, the sparse list pays one (coach, berth, PNR) triple per booking: 5 × 3 = 15 cells.',
              'Check the saving and the line: 48 − 15 = 33 cells saved, and the one-third line for this board sits at 48 ÷ 3 = 16 — the 5 bookings sit far under it.',
              'Hence dense 48 against sparse 15 — the 33-cell saving, with the break-even at 16 bookings.',
            ],
            answer: 'Dense 48 against sparse 5 × 3 = 15 — the 33-cell saving — with the board’s one-third line at 48 ÷ 3 = 16 bookings.',
            figures: [
              {
                caption: 'The fresh sparse drill: the 6 × 8 = 48-cell off-season board with five bookings lit, and the census panel beside it — the dense 48-cell bar against the 15-cell sparse bar of five triples, the 33-cell saving, and this board’s one-third line at 48 ÷ 3 = 16.',
                svg: ds3RSparseDrillSvg(),
              },
            ],
          },
          {
            q: 'Exam-register trace: on the 5-coach rake C1-C5, coach X is first coupled between C3 and C4, and then C4 is uncoupled. Recite every re-direction and the final rake.',
            solution: [
              'Take the rake C1 C2 C3 C4 C5 and the two edits in their order.',
              'So, the insert re-directs two links — C3 → X and X → C4 — and the rake reads C1 C2 C3 X C4 C5, no coach moved.',
              'Now, the delete of C4 re-directs one link, X → C5: the guard uncouples C4 and lets its neighbours re-couple to each other, and C4 walks away.',
              'Check the mechanism against the pinned delete: uncoupling a coach re-directs one link, exactly as C3 → C4 did when X left — here the link behind C4 is X’s, so the re-direction reads X → C5.',
              'Hence the final rake reads C1 C2 C3 X C5 — two re-directions then one, three link writes in all, and no coach moved at any point.',
            ],
            answer: 'Insert: C3 → X and X → C4 (the rake reads C1 C2 C3 X C4 C5); delete: X → C5 — the final rake reads C1 C2 C3 X C5.',
          },
          {
            q: 'Recite the unit’s cost table from memory: price access, insert and delete on both columns, add the search row, and name the trade in one sentence.',
            solution: [
              'Take the two columns as chapter 2 left the first and this unit filled the second: the array column and the linked column.',
              'So, the array column prices access $O(1)$ — one stride to berth 37 — insert $O(n)$ — 67 shifts at berth 5 of 72 — and delete $O(n)$ — the same ripple.',
              'Now, the linked column prices access $O(n)$ — 4 hops to C5 — insert $O(1)$ at a known node — two re-couplings, C3 → X and X → C4 — and delete $O(1)$ at a known node — one re-direction, C3 → C4.',
              'Check the search row: linear on both — the roll call on the ledger, k couplings to Ck on the rake — and the binary search rides neither the couplings nor an unsorted column.',
              'Hence the trade: the coupling buys the cheap edit and charges the walk — no column wins both questions.',
            ],
            answer: 'Array: access O(1), insert O(n), delete O(n); linked: access O(n), insert O(1), delete O(1) at a known node; search O(n) on both — the coupling buys the cheap edit and charges the walk.',
          },
        ],
      },
    ],
  },
]
