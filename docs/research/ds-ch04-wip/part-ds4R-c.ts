import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* THE FRESH RING DRILL (solution figure) — the 6-slot platform bench  */
/* ring at front = 4, rear = 2, count = 5, with slots 4, 5, 0, 1, 2   */
/* seated and slot 3 free; the wrap arrow from slot 5 to slot 0, and  */
/* the four-step trace — enqueue #1 lands at (2 + 1) mod 6 = 3 and    */
/* fills the ring, enqueue #2 is refused, the dequeue moves the       */
/* front to (4 + 1) mod 6 = 5 (PIN R06).                               */
/* ------------------------------------------------------------------ */
function ds4RRingDrillSvg(): string {
  const W = 760
  const H = 430
  const seated = [0, 1, 2, 4, 5]
  const riders = ['R3', 'R4', 'R5', 'free', 'R1', 'R2']
  let cells = ''
  for (let i = 0; i < 6; i++) {
    const x = 67 + i * 106
    const isSeated = seated.indexOf(i) >= 0
    cells +=
      '<rect x="' + x + '" y="96" width="96" height="84" fill="#e2e8f0" stroke="' + (isSeated ? '#059669' : '#94a3b8') + '" stroke-width="' + (isSeated ? '2' : '1.5') + '"' + (isSeated ? '' : ' stroke-dasharray="5 4"') + '/>' +
      '<text x="' + (x + 48) + '" y="116" text-anchor="middle" font-size="12" fill="#64748b">slot ' + i + '</text>' +
      '<text x="' + (x + 48) + '" y="148" text-anchor="middle" font-size="13" ' + (isSeated ? 'font-weight="700" fill="#1e293b"' : 'fill="#64748b" font-size="12"') + '>' + riders[i] + '</text>' +
      '<text x="' + (x + 48) + '" y="168" text-anchor="middle" font-size="12" fill="' + (isSeated ? '#64748b' : '#d97706') + '">' + (isSeated ? 'seated' : 'landing spot') + '</text>'
  }
  const step = (y: number, n: number, text: string): string =>
    '<circle cx="48" cy="' + (y - 4) + '" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
    '<text x="48" y="' + y + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="68" y="' + y + '" font-size="12" fill="#1e293b">' + text + '</text>'
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh ring drill: a six-slot ring drawn as six cells with slots four, five, zero, one and two seated and slot three free, the front at four and the rear at two, a wrap arrow from slot five to slot zero, and the four-step trace — the first enqueue lands at three and fills the ring, the second is refused, and the dequeue moves the front to five." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh ring drill — the 6-slot platform bench ring</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">front = 4, rear = 2, count = 5 — slots 4, 5, 0, 1, 2 seated, slot 3 free; two enqueues and one dequeue.</text>' +
    '<text x="327" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">rear = 2</text>' +
    '<line x1="327" y1="66" x2="327" y2="88" stroke="#7c3aed" stroke-width="2"/>' +
    '<polygon points="327,96 321,86 333,86" fill="#7c3aed"/>' +
    '<text x="539" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">front = 4</text>' +
    '<line x1="539" y1="66" x2="539" y2="88" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="539,96 533,86 545,86" fill="#2563eb"/>' +
    cells +
    '<path d="M 645 190 Q 380 236 115 190" fill="none" stroke="#1e293b" stroke-width="2"/>' +
    '<polygon points="115,190 127,184 127,196" fill="#1e293b"/>' +
    '<text x="380" y="252" text-anchor="middle" font-size="12" fill="#334155">the wrap — from slot 5 the next landing is (5 + 1) mod 6 = 0</text>' +
    step(288, 1, 'the start — front = 4, rear = 2, count = 5: slots 4, 5, 0, 1, 2 seated, slot 3 free') +
    step(316, 2, 'enqueue #1 — the rider lands at rear = (2 + 1) mod 6 = 3, and count = 6: the ring is FULL') +
    step(344, 3, 'enqueue #2 — refused: the count dialect calls count = 6 full — the honest refusal') +
    step(372, 4, 'dequeue — the rider at slot 4 is served: front = (4 + 1) mod 6 = 5, count = 5') +
    '<text x="68" y="402" font-size="12" font-weight="700" fill="#059669">the after-state — slots 5, 0, 1, 2, 3 seated, slot 4 free · front = 5, rear = 3, count = 5</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH FARE DRILL (solution figure) — (24 + 18) × 3 on one      */
/* plate: the shunting-yard conversion traced token by token (the     */
/* operator stack holding the + open until its closer pops it, the    */
/* × riding to the end), and the operand-stack evaluation —           */
/* push 24, push 18, the + collapse to 42, push 3, the × collapse     */
/* to 126 (PIN R05).                                                   */
/* ------------------------------------------------------------------ */
function ds4RFareDrillSvg(): string {
  const W = 760
  const H = 420
  const convRows: [string, string, string][] = [
    ['(', '( held', '—'],
    ['24', '(', '24'],
    ['+', '( +', '24'],
    ['18', '( +', '24 18'],
    [')', 'the + pops out', '24 18 +'],
    ['×', '×', '24 18 +'],
    ['3', '×', '24 18 + 3'],
    ['end', 'the × pops out', '24 18 + 3 ×'],
  ]
  let conv = ''
  for (let i = 0; i < convRows.length; i++) {
    const y = 138 + i * 21
    conv +=
      '<text x="52" y="' + y + '" font-size="12" font-weight="700" fill="#1e293b">' + convRows[i][0] + '</text>' +
      '<text x="118" y="' + y + '" font-size="12" fill="#334155">' + convRows[i][1] + '</text>' +
      '<text x="246" y="' + y + '" font-size="12" fill="#334155">' + convRows[i][2] + '</text>'
  }
  const chip = (x: number, y: number, label: string): string => {
    const w = Math.round(label.length * 6.6 + 12)
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 12.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>'
    )
  }
  const evSteps: [string, string[]][] = [
    ['push 24', ['24']],
    ['push 18', ['24', '18']],
    ['the + pops 18 and 24, pushes 42', ['42']],
    ['push 3', ['42', '3']],
    ['the × pops 3 and 42, pushes 126', ['126']],
  ]
  let ev = ''
  for (let i = 0; i < evSteps.length; i++) {
    const y = 128 + i * 44
    let cx = 466
    let chips = ''
    for (const label of evSteps[i][1]) {
      chips += chip(cx, y + 8, label)
      cx += Math.round(label.length * 6.6 + 12) + 8
    }
    ev +=
      '<circle cx="444" cy="' + (y - 4) + '" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="444" y="' + y + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>' +
      '<text x="466" y="' + y + '" font-size="12" fill="#1e293b">' + evSteps[i][0] + '</text>' +
      chips
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh fare drill on one plate: the shunting-yard conversion of twenty-four plus eighteen, all times three, traced token by token with the operator stack and the output on the left; and the operand-stack evaluation on the right — push twenty-four, push eighteen, the plus collapses to forty-two, push three, the multiply collapses to one hundred and twenty-six." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh fare drill — (24 + 18) × 3 on one plate</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">The shunting-yard conversion traced on the left, the operand-stack evaluation on the right — the fare 126.</text>' +
    '<rect x="30" y="64" width="360" height="340" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<text x="46" y="88" font-size="13" font-weight="700" fill="#7c3aed">the conversion — the shunting yard</text>' +
    '<text x="52" y="112" font-size="12" font-weight="700" fill="#334155">token</text>' +
    '<text x="118" y="112" font-size="12" font-weight="700" fill="#334155">the operator stack</text>' +
    '<text x="246" y="112" font-size="12" font-weight="700" fill="#334155">the output</text>' +
    conv +
    '<text x="46" y="318" font-size="12" font-weight="700" fill="#1e293b">the postfix form: 24 18 + 3 ×</text>' +
    '<text x="46" y="344" font-size="12" fill="#64748b">no parentheses — the order carries the structure</text>' +
    '<rect x="410" y="64" width="320" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
    '<text x="426" y="88" font-size="13" font-weight="700" fill="#2563eb">the evaluation — the operand stack</text>' +
    ev +
    '<text x="426" y="356" font-size="12" font-weight="700" fill="#059669">the fare 126</text>' +
    '<text x="426" y="380" font-size="12" fill="#64748b">one pass, each token touched once — O(n)</text>' +
    '</svg>'
  )
}

export const blocks4Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the exam register and the week plan' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 syllabus — Programming and Data Structures — tests this unit through standing families, and the review’s last craft job is to name them plainly. Push and pop after-states: given a sequence of pushes and pops, what does the dispenser read afterwards — which plate serves next, and what does the top index say. Circular-queue index traces: given front, rear and a sequence of enqueues and dequeues, name the indices after each move, with the wrap arithmetic doing the deciding. And the expression family, in two halves: infix-to-postfix conversions walked through the operator stack, and postfix evaluations walked through the operand stack, each operator’s two pops and one push named. Every family is answered by a witness this unit already re-ran; the register drills recognition, not new material.',
  },

  {
    kind: 'para',
    text: 'An after-state trace is answered with a table in the head, the columns the register keeps: the step, the operation, the state after. Take the composite the register loves — the fresh 6-slot ring drill. The ring stands at front = 4, rear = 2, count = 5, with slots 4, 5, 0, 1 and 2 seated and slot 3 free. Two enqueues arrive: the first lands its rider at $(2 + 1) \\bmod 6 = 3$, the rear moves to 3, and the count rises to 6 — the ring is FULL, and the second enqueue is refused, the count dialect’s honest refusal. Then a dequeue serves the rider at front = 4 and moves the front to $(4 + 1) \\bmod 6 = 5$, the count falling to 5. The after-state: slots 5, 0, 1, 2 and 3 seated, slot 4 free, front = 5, rear = 3 — one rider served, one admitted, and every index move was one arithmetic step.',
  },

  {
    kind: 'table',
    caption: 'The fresh ring drill, drawn as the register wants it read — one row per move, the indices and the count named each time.',
    head: ['The step', 'The move', 'front · rear · count', 'The ring afterwards'],
    rows: [
      ['1', 'the start', '4 · 2 · 5', 'slots 4, 5, 0, 1, 2 seated — slot 3 free'],
      ['2', 'enqueue #1', '4 · 3 · 6', 'the rider lands at (2 + 1) mod 6 = 3 — the ring is FULL'],
      ['3', 'enqueue #2', 'refused', 'the count dialect calls count = 6 full — the honest refusal'],
      ['4', 'dequeue', '5 · 3 · 5', 'the rider at slot 4 is served — front = (4 + 1) mod 6 = 5'],
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register, drilled',
    text: 'Four families, one drill set. After-state traces — re-run the plate walk and the top-index arithmetic until top = 4 falling to 2 is a reflex, and the two refusals at top = 6 and top = 0 with it. Ring index traces — the wrap (7 + 1) mod 8 = 0, both dialects’ full tests on front = 2, rear = 1 with 7 riders, and the fresh drill’s (2 + 1) mod 6 = 3 and (4 + 1) mod 6 = 5. Conversions — the yard walk to 40 12 + 2 × and the fresh 24 18 + 3 ×, the operator stack named at every step. Evaluations — 52 then 104, 24 then 64, and the fresh 42 then 126, each operator’s two pops and one push named. The examination recycles witnesses, not surprises.',
  },

  {
    kind: 'para',
    text: 'The cost table is the unit’s final recitation, because the examination prices structures exactly this way. Reach the k-th berth or coach: the array answers in one stride — berth 37 — the linked rake walks 4 hops to C5, and the discipline structures refuse the question outright, because their discipline never touches the middle. Edit at a known place: the array ripples 67 shifts at berth 5 of 72, the coupling pays two re-couplings, and the discipline structures answer with push and pop instead — one index move at the one open end, $O(1)$. Enqueue and dequeue on the ring: two index moves each, $O(1)$, with the linked queue’s tail pointer pricing the same census without the walk. And serve the highest priority: the waitlist’s honest $O(n)$ scan today, with chapter 6’s heap promising $O(\\log n)$ — the doorstep named, never delivered early.',
  },

  {
    kind: 'table',
    caption: 'The cost table recited — the two layouts of chapters 2 and 3 and the discipline structures of chapter 4, priced on the same five questions.',
    head: ['The question', 'The array column', 'The linked column', 'The discipline column'],
    rows: [
      ['reach the k-th berth or coach', 'O(1) — berth 37 in one stride', 'O(n) — 4 hops to C5', 'not asked — the middle is never touched'],
      ['edit at a known place', 'O(n) — 67 shifts at berth 5 of 72', 'O(1) — two re-couplings', 'not asked — no shift ever happens at an open end'],
      ['push · pop · peek', 'O(1) — one index move, top 4 → 2', 'O(1) — at the head, two re-directions', 'the stack’s whole census'],
      ['enqueue · dequeue', 'the ring — O(1), two index moves', 'O(1) — the tail pointer couples in', 'the queue’s whole census'],
      ['serve the highest priority', 'O(n) — the waitlist scan', 'O(n) — the scan walks', 'ch.6’s heap promises O(log n)'],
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
      'Day 1 — Lesson 4.1 re-walked: recite the plate walk (the pops serve t4 t3 t2 t1), the peek law (reads t4, the length stays 4) and the top-index arithmetic (4 → 2); then re-run the overflow and underflow refusals from memory — top = 6 of 6, and the spring base at top = 0.',
      'Day 2 — Lesson 4.1 closed: the siding reversal M4-M3-M2-M1 traced on paper as 8 moves — four pushes, four pops; the clipboard and the bracket gate ( [ { } ] ) re-walked as LIFO applications; the O(1) census re-priced against the 67-shift ripple.',
      'Day 3 — Lesson 4.2 re-walked: the tea-stall walk (Anaya served, Bhaskar at the front, length 3), the wrap (7 + 1) mod 8 = 0, and the false-full front = 2, rear = 1 with 7 riders — both dialects’ full tests written out cold.',
      'Day 4 — Lesson 4.2 closed: the deque’s four verbs drilled as a two-second recitation, the waitlist’s O(n) scan priced against ch.6’s O(log n) promise, and the application census named — the spool, the ready queue, ch.8’s BFS frontier, the clipboard’s LIFO.',
      'Day 5 — Lesson 4.3 re-walked: the two fares 104 and 64 with their 40-fare difference, the postfix forms 40 12 + 2 × and 40 12 2 × +, and the prefix × + 40 12 2 — each conversion walked through the operator stack on paper.',
      'Day 6 — Lesson 4.3 closed: the evaluation traces re-run (52 then 104; 24 then 64), the single-scan census recited as one pass O(n); then the fresh drills — the 6-slot ring’s two enqueues and one dequeue, and the fare (24 + 18) × 3 converted and evaluated to 126.',
      'Day 7 — this review re-read whole, the quiz re-taken cold, and the exercises re-worked; the doorstep to chapter 5 named and signed.',
    ],
  },

  { kind: 'heading', text: 'The doorstep — Trees' },

  {
    kind: 'para',
    text: 'Every unit of this book ends at a signed door, and unit 4’s reads: chapter 5, Trees. The valley’s station map has hinted at a hierarchy all along — one station serving many branch lines — and chapter 5 makes the hint a structure: one node, many children, the list’s single coupling opened into a family of couplings. The change is dimensional. Chapter 3’s rake gave every coach exactly one next, and every structure so far — array, list, stack, queue — has been a line with ends; a tree lets a node own several nexts, and the moment it does, the two disciplines of this unit meet their generalisation: the traversal census. A tree walked preorder visits the node before its children, inorder between them, postorder after them — and those three walks are none other than the expression chapter’s three forms, prefix, infix and postfix, grown from a line of tokens into a shape. The traversal census is the expression chapter’s close cousin, named forward here so the kinship lands when chapter 5 walks it.',
  },

  {
    kind: 'para',
    text: 'The unit’s trade does not close at this door; it becomes the choosing. Chapter 4 built its disciplines on BOTH layouts the book owns — the stack on the array’s top index and equally on the linked head, the queue on the ring’s two indices and equally on the linked tail — and chapter 5 will grow its trees on the same two columns, the array of slots and the coupled node alike. The ends-only discipline even survives the crossing: a tree’s depth-first walk will push and pop on a stack, and its breadth-first walk will enqueue and dequeue on a queue, the frontier chapter 8 has already booked. What the trees add is the hierarchy — a middle at last worth touching — and with it the searching question that this unit’s structures honestly refused. The discipline chapter taught restriction; the tree chapter teaches organisation.',
  },

  {
    kind: 'para',
    text: 'The unit closes as it opened, on a count. Four lessons: the stack that declared the one open end, the queue family that priced the second, the expressions that put the discipline to work, and this review that recited all three. The GATE S4 lens, recited whole for the unit: push and pop after-states, circular-queue index traces, and infix-to-postfix conversions with their evaluations are the standing families, and every one of them is answered by a witness this unit pinned — the top-index arithmetic, the wrap arithmetic, the two full dialects, the two fares. The railway rests: the dispenser stands at its last-served plate, the bench ring holds its seven honest riders, the waitlist keeps its rank, and the fares are filed at 104 and 64. Chapter 5 boards: the station map’s hierarchy is about to become a structure, and the valley’s trains will run on time.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the fresh fare drill',
    steps: [
      'Take the fresh fare expression $(24 + 18) \\times 3$ and the one-pass discipline: convert first, then evaluate.',
      'So, the shunting yard walks the infix: output 24; push the plus, held open by the parenthesis; output 18; the closer pops the plus to the output; output 3; the multiply rides to the end — the postfix form reads 24 18 + 3 ×.',
      'Now, the operand stack evaluates: push 24, push 18; the plus pops 18 and 24 and pushes 42; push 3; the multiply pops 3 and 42 and pushes 126.',
      'Check the arithmetic against the infix: the parentheses bind $24 + 18 = 42$ first, and $42 \\times 3 = 126$ — the same fare, arrived at without a single parenthesis in the machine’s string.',
      'Hence the fare is 126, read in one pass, each token touched once — the single-scan census on fresh numbers.',
    ],
    answer: 'The postfix form is 24 18 + 3 × and the fare is 126 — 42 × 3, one stack pass, no parentheses needed.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit mattered',
    text: 'Chapter 2 priced the stride, chapter 3 priced the coupling — and chapter 4 priced the discipline. The stack and the queue are the first structures whose power is a restriction: by touching only the ends they make every verb $O(1)$, and by refusing the middle they make the refusal honest. The expressions seat is the receipt in the unit’s own hand: a fare converts and evaluates in one stack pass because the discipline never asks the structure for anything it refused to give.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The attendant pushes t1 t2 t3 t4 onto the dispenser, then pops twice. What is served, and what does the top index read afterwards?',
        options: [
          't1 and t2 are served; top reads 2 — the first plates in leave first.',
          't4 and t3 are served; top reads 4 — pops do not move the top index.',
          't4 and t3 are served; top reads 2 — after 4 pushes top = 4, and each pop steps it down by one.',
          't4 and t3 are served; top reads 0 — two pops empty the dispenser.',
          't2 and t1 are served; top reads 2 — the pop reads the bottom of the column.',
        ],
        answer: 2,
        explain: 'The plate walk pins it: four pushes leave top = 4, and the pops serve the newest plates first — t4, then t3 — leaving t1 and t2 in the column with top = 2, exactly the top-index arithmetic the unit drilled. Option 0 recites the queue’s discipline, first in first served — that is the tea-stall line, not the dispenser; the stack is LIFO, last in first out. Option 1 has the plates right but freezes the index: the pops DO step the top down, one per pop, because the array implementation’s whole state is that one index. Option 3 oversteps: two pops from top = 4 land at top = 2, not 0 — top = 0 is the underflow state of the empty dispenser, reached only after all four plates are served. Option 4 reads the bottom of the column, which no pop can do — the bottom plate t1 is the last served, and a structure that reached past its top would be reading below the spring base.',
      },
      {
        q: 'A 6-slot ring stands at front = 4, rear = 2, count = 5, with slot 3 free. One enqueue arrives. Where does the rider land, and what is the state?',
        options: [
          'The rider lands at slot 2 — the rear index itself is the landing spot, and the count stays 5.',
          'The rider lands at slot 4 — enqueues follow the front — and the count becomes 6.',
          'The rider lands at slot 3, the count becomes 6, and a second enqueue is still accepted.',
          'The rider lands at (2 + 1) mod 6 = 3, the count becomes 6 — the ring is now FULL, and the next enqueue is refused.',
          'The rider lands at (2 + 1) mod 6 = 3, and the count stays 5 — the landing spot is not counted until it is served.',
        ],
        answer: 3,
        explain: 'The wrap arithmetic decides: the rear stands at 2, the last seated rider’s slot, and the next landing is $(2 + 1) \\bmod 6 = 3$ — the one free slot — so the rider is seated at slot 3, the rear moves to 3, and the count rises from 5 to 6, which the count dialect calls full; the next enqueue is refused, the honest refusal. Option 0 lands the rider on the rear itself, ignoring the arithmetic — the landing is always computed, never assumed. Option 1 lands the rider at the front, which is the dequeue’s territory: the front is where service happens, never where boarding happens. Option 2 has the landing right but the fullness wrong: count = 6 is the capacity of a 6-slot ring in the count dialect, so the second enqueue is refused — the same honesty the 6-plate dispenser showed at top = 6. Option 4 forgets that the count is the rider census: a seated rider counts immediately, 5 rising to 6.',
      },
      {
        q: 'Convert the fresh fare expression $(24 + 18) \\times 3$ to postfix form.',
        options: [
          '24 18 3 + ×',
          '× + 24 18 3',
          '24 18 × 3 +',
          '24 + 18 3 ×',
          '24 18 + 3 ×',
        ],
        answer: 4,
        explain: 'The shunting yard walks it: output 24; push the plus, held open by the parenthesis; output 18; the closer pops the plus to the output; output 3; the multiply rides to the end — the postfix form reads 24 18 + 3 ×, which evaluates as 42 then 126, the fare the parentheses demanded. Option 0 hands the 3 to the plus: the plus has exactly two operands, 24 and 18, and the 3 belongs to the multiply — this string would add 18 and 3 instead. Option 1 is the prefix form, the operator riding before its operands — a legitimate notation, but not the one asked for. Option 2 multiplies 24 and 18 first, the grouping the parentheses were bought to override — the order in postfix must carry the structure, and here it would destroy it. Option 3 keeps an operator between its operands, an infix habit: in postfix the operator always rides after its operands, never between them.',
      },
      {
        q: 'An 8-slot ring stands at front = 2, rear = 1 with 7 riders seated. Which dialect calls the ring full, and why?',
        options: [
          'The sacrifice dialect calls it full — (rear + 1) mod 8 = 2 = front — while the count dialect does not: count = 7, and only count = 8 is full.',
          'Both dialects call it full — 7 riders in 8 slots is fullness by any test.',
          'Neither dialect calls it full — the ring holds 7 of 8, so one more rider fits everywhere.',
          'The count dialect calls it full — count = 7 rounds up to the capacity 8 — and the sacrifice dialect agrees.',
          'The sacrifice dialect calls it full — (rear + 1) mod 8 = 3 — and the count dialect must follow, since the indices agree.',
        ],
        answer: 0,
        explain: 'This is the false-full trap with both dialects recited. The sacrifice dialect declares fullness structurally: full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$, and here $(1 + 1) \\bmod 8 = 2 = \\text{front}$, so the trap closes — at the price of one slot never seated, at most 7 riders in 8 slots. The count dialect carries the rider count: full only when count = 8, so count = 7 is NOT full and the last slot may serve. Option 1 erases the count dialect’s whole point — 7 riders in 8 slots is exactly the state where the two dialects disagree, which is why the trap is named false-full. Option 2 is half right: the count dialect does admit one more rider, but the sacrifice dialect’s test hits exactly — one slot has been given to the gods, and the test knows it. Option 3 reverses the dialects and invents a rounding rule — counts do not round, they compare against the capacity. Option 4 slips the arithmetic — $(1 + 1) \\bmod 8 = 2$, not 3 — and treats the dialects as one following the other, when they are two independent honesties.',
      },
      {
        q: 'Evaluate the postfix fare 40 12 2 × + on the operand stack, and name its difference from $(40 + 12) \\times 2$.',
        options: [
          'Push 40, 12, 2; the + collapses first to 52; the × then gives 104 — the same fare as the parenthesised form.',
          'The fare is 64 — but the difference is 24, the first collapse’s value.',
          'The fare is 52 — the × never fires because the + arrives last.',
          'The fare is 24 — the × collapses 2 and 12, and the walk stops there.',
          'Push 40, 12, 2; the × pops 2 and 12 and pushes 24; the + pops 24 and 40 and pushes 64 — the fare 64, forty below the 104 fare.',
        ],
        answer: 4,
        explain: 'The evaluation walk runs one pass: push 40, push 12, push 2; the multiply pops 2 and 12 and pushes 24; the plus pops 24 and 40 and pushes 64 — the fare 64, with the precedence baked into the order. The parenthesised fare is 104 — the plus collapses 12 and 40 to 52, then the multiply gives 104 — so the difference is the 40-fare difference the unit priced. Option 0 fires the operators in arrival order instead of tier order, the exact confusion postfix exists to prevent: in 40 12 2 × + the multiply sits before the plus because it must fire first. Option 1 has the fare right but the difference wrong: 24 is the multiply’s collapse value, an intermediate — the difference between the fares is 104 − 64 = 40. Option 2 quotes 52, the intermediate of the OTHER walk: here the plus fires last, on 24 and 40, giving 64. Option 3 stops after one operator, leaving 40 and 24 on the stack — every operator must fire, and the walk ends only when one value remains.',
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
            q: 'Recite the plate walk with the peek: the attendant pushes t1 t2 t3 t4, peeks once, then pops twice. Name the peek’s read, the plates served, and the top index after each move.',
            solution: [
              'Take the dispenser empty — top = 0 — and the four pushes arriving in order t1, t2, t3, t4.',
              'So, the pushes leave the column reading t1 at the bottom and t4 at the top, with top = 4 — the last plate in is the next plate out.',
              'Now, the peek reads thali-4 without removing it: the read is t4, the top index reads 4, and the length stays 4 — the pop that follows still serves t4.',
              'Check the two pops: the first serves t4 and steps the index to 3; the second serves t3 and steps it to 2 — the top-index arithmetic 4 → 2.',
              'Hence the peek read t4 with the length staying 4; the pops served t4 then t3; and the dispenser stands at top = 2, holding t1 and t2.',
            ],
            answer: 'The peek reads t4 with the length staying 4; the pops serve t4 and t3; the top index ends at 2.',
          },
          {
            q: 'The 6-plate dispenser is filled to its capacity, and one more push is attempted; then the column is emptied and one more pop is attempted. Recite both refusals with their indices.',
            solution: [
              'Take the dispenser’s capacity as 6 plates — the fixed capacity inherited from the array — and fill it: t1 through t6.',
              'So, after the sixth push the top index reads 6, and the column holds exactly its capacity: top = 6 of 6.',
              'Now, the 7th push is refused: the overflow witness — the structure will not write past its fixed capacity, and the honest answer is the refusal itself.',
              'Check the emptying: six pops serve t6 t5 t4 t3 t2 t1 — the LIFO order — and the top index steps down 6 → 0.',
              'Hence the second refusal is the underflow: a pop at top = 0 must not read below the spring base, and the attendant’s hand meets it — the empty stack’s honest refusal.',
            ],
            answer: 'The overflow: the 7th push refused at top = 6, capacity 6; the underflow: a pop on the empty dispenser at top = 0 hands the attendant the spring base.',
          },
          {
            q: 'Walk the tea-stall line: Anaya, Bhaskar, Chinmay and Divya enqueue, and one dequeue follows. Who is served, what does the front read, and what is the length?',
            solution: [
              'Take the tea-stall line as a queue — enqueue at the rear, dequeue at the front — and the four passengers arriving in that order.',
              'So, the four enqueues seat Anaya at the front and Divya at the rear: Anaya · Bhaskar · Chinmay · Divya, length 4.',
              'Now, the dequeue serves the front — Anaya, who arrived first: first in, first served, the FIFO discipline.',
              'Check the state after: the front reads Bhaskar, and the length is 3 — those two numbers are the queue’s whole public state.',
              'Hence Anaya is served, the front reads Bhaskar, and the length is 3 — the mirror of the dispenser, where the pops would have served Divya.',
            ],
            answer: 'Anaya is served; the front reads Bhaskar and the length is 3.',
          },
          {
            q: 'Declare the two fares: evaluate $(40 + 12) \\times 2$ and $40 + 12 \\times 2$, name the difference, and write both postfix forms plus the prefix form of the first.',
            solution: [
              'Take the same three numbers — 40, 12 and 2 — written two ways, and the precedence census: plus in the low tier, multiply in the high tier.',
              'So, the parenthesised fare binds the sum first: $40 + 12 = 52$, then $52 \\times 2 = 104$ — the fare 104.',
              'Now, the unparenthesised fare lets the higher tier fire first: $12 \\times 2 = 24$, then $40 + 24 = 64$ — the fare 64, a 40-fare difference decided by the parentheses alone.',
              'Check the forms: the first fare converts to 40 12 + 2 ×, the second to 40 12 2 × +, and the prefix of the first reads × + 40 12 2 — the operator before its operands.',
              'Hence the fares are 104 and 64 with the 40-fare difference, and the forms are 40 12 + 2 ×, 40 12 2 × +, and × + 40 12 2.',
            ],
            answer: 'The fares are 104 and 64 — the 40-fare difference; the postfix forms are 40 12 + 2 × and 40 12 2 × +, and the prefix form is × + 40 12 2.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The maintenance rake M1-M2-M3-M4 must leave the siding reversed. Walk the siding stack through all its moves, name the census, and state the law it proves.',
            solution: [
              'Take the siding as a stack — the one open end at the coupling face — and the rake standing M1-M2-M3-M4.',
              'So, the shunter pushes the coaches in order: M1, M2, M3, M4 — four pushes, and M4 sits at the top.',
              'Now, the pops deliver the top first: M4 walks out, then M3, then M2, then M1 — four pops, and the rake leaves M4-M3-M2-M1.',
              'Check the census: 8 moves on 4 coaches — four pushes plus four pops, no coupling ever re-directed, no coach ever moved in the siding.',
              'Hence the law: a stack reverses any sequence in exactly n pushes plus n pops — 8 moves on 4 coaches — chapter 3’s pointer craft re-imagined as pure discipline.',
            ],
            answer: 'Four pushes then four pops — 8 moves on 4 coaches — and the rake leaves the siding M4-M3-M2-M1; a stack reverses any sequence in n pushes plus n pops.',
          },
          {
            q: 'Recite the ring’s wrap on the 8-slot bench, then the false-full state: front = 2, rear = 1, 7 riders. Give the wrap arithmetic, and both dialects’ full tests on that state.',
            solution: [
              'Take the 8-slot platform bench ring: a front index where the next dequeue serves, a rear index where the line ends, and the wrap law $\\text{rear} = (\\text{rear} + 1) \\bmod 8$.',
              'So, the wrap: when the rear leaves slot 7, the next rider lands at slot 0, because $(7 + 1) \\bmod 8 = 0$ — the row of slots closes into a circle.',
              'Now, the false-full state: front = 2, rear = 1, and 7 riders seated in 8 slots — the indices have met around the circle, and the ring looks full.',
              'Check the sacrifice dialect: full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — and $(1 + 1) \\bmod 8 = 2 = \\text{front}$, so the test calls it full, at the price of one slot never seated.',
              'Hence the count dialect disagrees: it carries the rider count, and full only when count = 8 — so count = 7 is NOT full, and the last slot may serve; both dialects are honest, and a ring must say which it speaks.',
            ],
            answer: 'The wrap: (7 + 1) mod 8 = 0. The sacrifice dialect calls front = 2, rear = 1 full — (1 + 1) mod 8 = 2 = front — while the count dialect does not, since only count = 8 is full and count = 7.',
          },
          {
            q: 'Recite the deque’s four verbs and the census that a deque is not a stack glued to a queue; then price the waitlist’s serve on an unsorted array and name chapter 6’s promise.',
            solution: [
              'Take the platform’s two-ended gate — the deque — where boarding and alighting happen at either end.',
              'So, the four verbs: pushFront and pushBack to board at either end; popFront and popBack to alight at either end — each priced $O(1)$ on the ring machinery.',
              'Now, the census: a deque is NOT a stack + queue glued together, because both ends live at once — a rider may board at the rear and alight at the rear without the front ever moving.',
              'Check the waitlist: the priority queue inserts with a priority and serves the highest — the VIP quota and the elderly board before the FIFO line — and on an unsorted array the serve costs the full scan, $O(n)$ per serve.',
              'Hence the honest price and the doorstep: the waitlist serves at $O(n)$ today, with chapter 6’s heap promising $O(\\log n)$ — named forward, never delivered early.',
            ],
            answer: 'The four verbs are pushFront, pushBack, popFront, popBack — both ends live, so a deque is not a stack glued to a queue; the waitlist serves at O(n) on an unsorted array, against ch.6’s O(log n) heap promise.',
          },
          {
            q: 'Walk $(40 + 12) \\times 2$ through the shunting yard to its postfix form, then evaluate that form on the operand stack, naming every pop and push.',
            solution: [
              'Take the infix string token by token, with an operator stack holding what cannot yet be printed and an output collecting what can.',
              'So, the walk: output 40; push the plus — held open because the open parenthesis sits beneath it; output 12; the closing parenthesis pops the plus to the output; output 2; the multiply, meeting an empty stack, rides to the end.',
              'Now, read the output: 40 12 + 2 × — the operator riding after its operands, no parenthesis anywhere in the string, because the order carries the structure.',
              'Check the evaluation: push 40, push 12; the plus pops 12 and 40 and pushes 52; push 2; the multiply pops 2 and 52 and pushes 104.',
              'Hence the fare is 104, read in one pass with each token touched once — the single-scan census at work.',
            ],
            answer: 'The conversion gives 40 12 + 2 ×; the evaluation pushes 40 and 12, the + collapses them to 52, and after the 2 is pushed the × collapses 2 and 52 to 104 — the fare 104.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh drill: a 6-slot ring stands at front = 4, rear = 2, count = 5, with slots 4, 5, 0, 1, 2 seated and slot 3 free. Two enqueues arrive, then one dequeue. Recite every index move and the after-state.',
            solution: [
              'Take the start state whole: front = 4, rear = 2, count = 5 — slots 4, 5, 0, 1 and 2 hold riders R1 through R5, and slot 3 is the one free slot.',
              'So, enqueue #1: the landing is $(2 + 1) \\bmod 6 = 3$ — the free slot — so the rider is seated at slot 3, the rear moves to 3, and the count rises to 6.',
              'Now, the ring is FULL — the count dialect calls count = 6 full on a 6-slot ring — so enqueue #2 is refused: the honest refusal, the same honesty the 6-plate dispenser showed at top = 6.',
              'Check the dequeue: the rider at front = 4 is served — R1, the oldest — and the front moves to $(4 + 1) \\bmod 6 = 5$, the count falling to 5.',
              'Hence the after-state: slots 5, 0, 1, 2 and 3 seated, slot 4 free, front = 5, rear = 3, count = 5 — one rider served, one admitted, every index move one arithmetic step.',
            ],
            answer: 'Enqueue #1 lands at (2 + 1) mod 6 = 3 with count = 6 — FULL — so enqueue #2 is refused; the dequeue serves slot 4 and moves front to (4 + 1) mod 6 = 5 with count = 5. After-state: slots 5, 0, 1, 2, 3 seated, slot 4 free.',
            figures: [
              {
                caption: 'The fresh ring drill drawn whole: the 6-slot ring at front = 4, rear = 2, count = 5 with slots 4, 5, 0, 1, 2 seated and slot 3 free, the wrap arrow from slot 5 to slot 0, and the four-step trace — the first enqueue lands at (2 + 1) mod 6 = 3 and fills the ring, the second is refused, and the dequeue moves the front to (4 + 1) mod 6 = 5.',
                svg: ds4RRingDrillSvg(),
              },
            ],
          },
          {
            q: 'The fresh drill: convert $(24 + 18) \\times 3$ to postfix and evaluate it, naming every stack move; then confirm the fare against the infix arithmetic.',
            solution: [
              'Take the fare expression and the two stacks of the craft: the operator stack for the conversion, the operand stack for the evaluation.',
              'So, the shunting yard: output 24; push the plus, held open by the parenthesis; output 18; the closer pops the plus to the output; output 3; the multiply rides to the end — the postfix form reads 24 18 + 3 ×.',
              'Now, the evaluation: push 24, push 18; the plus pops 18 and 24 and pushes 42; push 3; the multiply pops 3 and 42 and pushes 126.',
              'Check against the infix: the parentheses bind $24 + 18 = 42$ first, and $42 \\times 3 = 126$ — the same fare, with no parenthesis anywhere in the machine’s string.',
              'Hence the fare is 126, read in one pass with each token touched once — the single-scan census on fresh numbers, the discipline’s receipt.',
            ],
            answer: 'The postfix form is 24 18 + 3 ×; the evaluation collapses 24 + 18 = 42, then 42 × 3 = 126 — the fare 126.',
            figures: [
              {
                caption: 'The fresh fare drill drawn whole: the shunting-yard conversion of (24 + 18) × 3 traced token by token — the operator stack holding the + open until its closer pops it, the × riding to the end — and the operand-stack evaluation: push 24, push 18, the + collapse to 42, push 3, the × collapse to 126.',
                svg: ds4RFareDrillSvg(),
              },
            ],
          },
          {
            q: 'Recite the unit’s cost table from memory: price the stack’s verbs on both layouts, the ring’s verbs, and the waitlist’s serve; then name the trade the whole table makes in one sentence.',
            solution: [
              'Take the two layouts the disciplines ride — the array with its top index and its ring, the linked list with its head and its tail pointer.',
              'So, the stack: push, pop and peek are each $O(1)$ on the array — one index move, no shifts, top 4 → 2 — and the same $O(1)$ at the linked head, where each new plate couples in with two re-directions.',
              'Now, the queue: the ring’s enqueue and dequeue are both $O(1)$ — two index moves, the wrap arithmetic doing the geometry — and the linked queue’s tail pointer prices the same $O(1)$ enqueue without the walk.',
              'Check the waitlist: serving the highest priority from an unsorted array costs the full scan, $O(n)$ per serve — the honest price, with chapter 6’s heap promising $O(\\log n)$ as the doorstep.',
              'Hence the trade in one sentence: the discipline structures sell $O(1)$ at their ends — one end for the stack, two for the queue — by never touching the middle, and the waitlist’s $O(n)$ is the price paid where rank, not position, decides the service.',
            ],
            answer: 'Stack: push, pop, peek each O(1) on both layouts; queue: enqueue and dequeue each O(1) on the ring and on the linked tail; waitlist serve: O(n) on the unsorted array against ch.6’s O(log n) promise — O(1) at the ends, never the middle.',
          },
        ],
      },
    ],
  },
]
