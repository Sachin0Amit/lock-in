import type { Lesson } from '../../src/data/library/types'
/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — the unit recited as one line: the chapters 1-3   */
/* layouts drawn as the door at the left, then the three stations     */
/* (the LIFO discipline, the FIFO family, the stack at work) joined   */
/* by three named edges, each carrying its question; the bottom       */
/* strip recites the unit census 3 + 1 = 4 (PIN R01, R03).            */
/* ------------------------------------------------------------------ */
function ds4RConceptMapSvg(): string {
  const W = 760
  const H = 772
  const chip = (x: number, y: number, label: string, stroke: string): string => {
    const w = Math.round(label.length * 6.1 + 18)
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>'
    )
  }
  const station = (y: number, color: string, title: string, rows: string[][]): string => {
    let out =
      '<rect x="30" y="' + y + '" width="700" height="136" rx="10" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
      '<text x="48" y="' + (y + 27) + '" font-size="13" font-weight="700" fill="' + color + '">' + title + '</text>'
    let cy = y + 42
    for (const row of rows) {
      let cx = 48
      for (const label of row) {
        out += chip(cx, cy, label, color)
        cx += Math.round(label.length * 6.1 + 18) + 12
      }
      cy += 30
    }
    return out
  }
  const edge = (yTop: number, name: string, question: string): string => {
    const w = Math.round(name.length * 6.1 + 18)
    return (
      '<line x1="110" y1="' + (yTop + 4) + '" x2="110" y2="' + (yTop + 41) + '" stroke="#1e293b" stroke-width="2"/>' +
      '<polygon points="110,' + (yTop + 50) + ' 104,' + (yTop + 40) + ' 116,' + (yTop + 40) + '" fill="#1e293b"/>' +
      '<rect x="138" y="' + (yTop + 2) + '" width="' + w + '" height="22" rx="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="' + (138 + w / 2) + '" y="' + (yTop + 17) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + name + '</text>' +
      '<text x="138" y="' + (yTop + 44) + '" font-size="12" fill="#64748b">' + question + '</text>'
    )
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concept map of unit four: the chapters one to three layouts drawn as the door at the left, then three stations — the LIFO discipline, the FIFO family and the stack at work — joined by three named edges, each carrying its question; a strip below recites the unit census of four lessons." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The unit as one line — three stations, three named edges</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">Every edge carries the question its seat asked; every chip carries a witness the seat pinned.</text>' +
    '<rect x="30" y="64" width="700" height="56" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>' +
    '<text x="48" y="87" font-size="12" font-weight="700" fill="#334155">THE DOOR · ch.1-3 — the contract and both layouts</text>' +
    '<text x="48" y="107" font-size="12" fill="#64748b">the array: berth 37 in one stride, the 67-shift ripple · the coupling: two re-couplings, the 4-hop walk</text>' +
    edge(120, 'EDGE 1 · the one-open-end restriction', 'what does a list become when only ONE end ever answers — and what does the restriction buy?') +
    station(176, '#2563eb', 'STATION 1 · THE LIFO DISCIPLINE — 4.1 the stack', [
      ['the plate walk — the pops serve t4 t3 t2 t1', 'LIFO — the last plate in serves first'],
      ['the peek law — reads t4, the length stays 4', 'the top-index arithmetic 4 → 2'],
      ['the overflow top = 6 · the underflow top = 0', 'the siding reversal M4-M3-M2-M1 — 8 moves'],
    ]) +
    edge(312, 'EDGE 2 · the second end opens', 'what changes when BOTH ends live — and how does a fixed array serve a moving line?') +
    station(368, '#059669', 'STATION 2 · THE FIFO FAMILY — 4.2 the queue family', [
      ['the tea-stall walk — Anaya served first, Bhaskar at front, length 3', 'FIFO — first in, first served'],
      ['the ring — rear = (rear + 1) mod 8 · the wrap (7 + 1) mod 8 = 0', 'the O(1) census — two index moves'],
      ['the false-full — front = 2, rear = 1, 7 riders', 'the deque’s four verbs · the waitlist O(n)'],
    ]) +
    edge(504, 'EDGE 3 · the discipline earns its keep', 'what does one open end buy when real fare arithmetic must be machine-read?') +
    station(560, '#7c3aed', 'STATION 3 · THE STACK AT WORK — 4.3 the expressions', [
      ['the fares — (40 + 12) × 2 = 104 · 40 + 12 × 2 = 64', 'the 40-fare difference'],
      ['the postfix 40 12 + 2 × · the prefix × + 40 12 2', 'the evaluations 52 → 104 · 24 → 64'],
      ['the conversion — the + held open for its closer', 'the single-scan census — one pass, O(n)'],
    ]) +
    '<rect x="30" y="712" width="700" height="44" rx="8" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<text x="48" y="730" font-size="12" fill="#334155">the unit census — 3 content seats + this review = 4 lessons</text>' +
    '<text x="48" y="748" font-size="12" fill="#64748b">the world rides: the plate dispenser · the platform bench ring · the waitlist · the fare expressions</text>' +
    '</svg>'
  )
}

export const blocks4Ra: Block[] = [
  { kind: 'heading', text: 'Saying the unit out loud, and closing its door' },

  {
    kind: 'para',
    text: 'Picture a guard closing a shift at the valley’s terminus. Every sheet goes back in its slot. Every count is re-checked. Then comes one last walk along the platform, to be sure nothing — and no one — was left behind. A unit of a data-structures book closes the same careful way. Unit 4 held three content lessons — 4.1 The Stack, 4.2 The Queue Family and 4.3 The Expressions — and this completion review is the fourth: 3 content seats + 1 review = 4 lessons, the unit census pinned at this lesson’s head. The chapter carried a thesis unlike any before it in this book. Chapters 2 and 3 were about layouts — the contiguous coach and the coupled rake, two ways of laying data down. Chapter 4 is the discipline chapter instead. The stack and the queue are the first structures whose power is a **discipline** — a rule about which end you may touch — rather than a layout. One open end, or two ends each living one direction. The third seat then showed the discipline at work. It converted and evaluated the valley’s fare arithmetic in a single pass of one stack. Ready to say it all back? Let us walk.',
  },

  {
    kind: 'para',
    text: 'The world that carried the unit deserves its own recitation, because every witness in this review lives inside it. The Amba Valley Railway gave the unit four props. First, the buffet coach’s plate dispenser — a spring-loaded column of thali plates. The last plate stacked is the first plate served. Second, the platform bench ring — the 8-slot circular bench. Its front and rear indices chase each other around the slots. The rear wraps from slot 7 to slot 0, as though the bench were round. Third, the waitlist — the priority queue. The VIP quota and the elderly board before the FIFO line, regardless of when they arrived. Fourth, the fare expressions — $(40 + 12) \\times 2$ and $40 + 12 \\times 2$, the same three numbers producing two different fares, 104 against 64. Four props, three seats — and every one of the unit’s numbers lived on one of them. Can you name the four? You will, by the end.',
  },

  {
    kind: 'para',
    text: 'The seats chained together, and the chain is worth reciting, because examinations test the links as often as the endpoints. Lesson 4.1 took the list contract of chapter 1 — push and pop were always hiding inside insert-at-the-front and delete-at-the-front — and closed every end but one. That is the stack: LIFO, the plate dispenser made a structure. Lesson 4.2 opened the second end and priced the whole family that follows. The plain FIFO line. The ring that serves it on a fixed array. The deque whose both ends live. The priority queue that serves by rank rather than by arrival. Lesson 4.3 then put the one-ended discipline to work: the shunting-yard conversion and the stack evaluation that read a fare expression once, token by token, with no parentheses and no re-scan. And the seats feed each other, like a pipeline. The one open end makes the family’s contrast sharp. The family’s discipline makes the expression machine-readable. Each link holds — and you will re-walk every one of them here.',
  },

  {
    kind: 'para',
    text: 'A completion review is not new material, and it does not pretend to be. It has three jobs. Job one is recitation: re-run every pinned **witness** — a number pinned to an event — exactly as it first landed. The plate walk t4-first. The peek that leaves the length at 4. The top-index arithmetic 4 → 2. The wrap $(7 + 1) \\bmod 8 = 0$. The false-full state with its 7 riders. The fares 104 and 64 with their two postfix forms. Each number lands a second time — and stays landed. Job two is synthesis: lay the unit out as one map, three stations joined by three named edges, so the shape of the argument is visible at a glance instead of assembled from three separate lessons. Job three is orientation: drill the examination register — push and pop after-states, ring index traces, infix-to-postfix conversions and their evaluations — set a week plan for consolidation, and sign the doorstep into chapter 5. So read this lesson with a pencil. Every number in it was walked at least once before. The review is where the second walking happens — and the second walking is the one that makes it yours.',
  },

  {
    kind: 'para',
    text: 'The standing references ride underneath everything this review recites, and naming them once more is part of the recitation. Chapter 1 priced the probe walks and wrote the ADT contract — the berth arithmetic WAS the $O(1)$ witness — and the stack and the queue are that contract’s two most disciplined clients. Chapter 2 priced the contiguous coach. Access costs one stride to berth 37. Insertion pays a 67-shift ripple on the full 72-berth coach. And its fixed capacity is the one the plate dispenser inherited, honestly. Chapter 3 priced the coupling. Two re-couplings to insert at a known node. 4 hops to reach C5. And the head discipline that the linked stack and the linked queue both re-use. Beyond this shelf, the C Programming and Java volumes own the language-level collection libraries, and the Algorithms book owns the sorting families. Chapter 6 holds the heap that will one day serve the waitlist in $O(\\log n)$. Chapter 8’s graph walk will ride a queue as its frontier. And forward, the doorstep is signed: chapter 5’s Trees, named properly at this lesson’s close.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Here is the unit in one sentence. Restrict a list to its ends — one end for the stack, two ends each living one direction for the queue — and every end-touching operation prices at $O(1)$. Why so cheap? Because no shift ever happens at an open end, and no walk is ever charged at a visited end. The expressions seat is the receipt. A fare expression converts and evaluates in one stack pass precisely because the discipline never asks the structure to touch its middle. That is the whole trick. Really.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the LIFO discipline', def: 'Last in, first out — the stack’s one law. The only open end is the top. The plate walk pushes t1 t2 t3 t4, and the pops serve t4 t3 t2 t1 — the last plate in serves first.' },
      { term: 'the top index', def: 'One number holds the array implementation’s whole state. After 4 pushes, top = 4. After 2 pops, top = 2. And a peek reads plates[top] without moving it, leaving the length at 4.' },
      { term: 'the ring', def: 'The queue drawn on a circular array. A front index says where the next dequeue serves. A rear index says where the line ends. And the wrap arithmetic rear = (rear + 1) mod 8 lands the next rider at slot 0 when the rear leaves slot 7 — the row behaves like a circle.' },
      { term: 'the false-full trap', def: 'The 8-slot ring at front = 2, rear = 1 holds 7 riders and looks full — but looks can lie. The sacrifice dialect declares full when (rear + 1) mod 8 = front. The count dialect carries a rider count and calls only count = 8 full — so 7 riders is not full. A ring must say which dialect it speaks.' },
      { term: 'the deque', def: 'The platform’s two-ended gate. Its four verbs: pushFront, pushBack, popFront and popBack — both ends live. And mind the census: a deque is not a stack glued to a queue; either end may serve at any moment.' },
      { term: 'the priority queue', def: 'The waitlist. You insert with a priority, and you serve the highest — the VIP quota and the elderly board before the FIFO line, whenever they arrived. On an unsorted array the serve costs the full O(n) scan; chapter 6’s heap promises O(log n).' },
      { term: 'postfix form', def: 'The operator rides after its operands. So $(40 + 12) \\times 2$ becomes 40 12 + 2 ×, and $40 + 12 \\times 2$ becomes 40 12 2 × +. No parentheses are needed — the order itself carries the structure.' },
      { term: 'the single-scan census', def: 'Postfix evaluation is one pass, $O(n)$, each token touched once. The stack’s discipline is what removes the re-scan that parentheses and precedence would otherwise force.' },
    ],
  },

  { kind: 'heading', text: 'One map of the unit — three stations, three named edges' },

  {
    kind: 'para',
    text: 'Three seats plus one review — small enough to memorise, big enough to misremember. That is exactly when you need a **concept map** — one picture that shows how the ideas connect. This unit’s map has three stations — the LIFO discipline, the FIFO family and the stack at work — one per content seat, laid in the order the unit walked them. A smaller plate stands before the first: the door of chapters 1 through 3, the two layouts the disciplines ride. The door is priced honestly on both faces. The array’s one-stride reach at berth 37, against its 67-shift ripple. The coupling’s two-re-coupling insert, against its 4-hop walk. The three edges that join the plates are named, and each carries the question its seat asked. Why must a map carry questions? Because a map that carries no questions is decoration. Drawn this way, the unit is not a pile of three lessons. It is one argument: a restriction, a family, and a proof of work.',
  },

  {
    kind: 'para',
    text: 'Let us walk the map station by station. THE LIFO DISCIPLINE, lesson 4.1, holds the plate walk — four pushes, and the pops serve t4 t3 t2 t1. It holds the peek law that reads thali-4 while the length stays 4, the top-index arithmetic 4 → 2, the two refusals at top = 6 and top = 0, and the siding reversal M4-M3-M2-M1 in 8 moves. THE FIFO FAMILY, lesson 4.2, holds the tea-stall walk that serves Anaya first with Bhaskar at the front and length 3. It holds the ring’s wrap $(7 + 1) \\bmod 8 = 0$, the false-full state front = 2, rear = 1 with 7 riders, the deque’s four verbs, and the waitlist’s honest $O(n)$ scan. THE STACK AT WORK, lesson 4.3, holds the fares 104 and 64 with their 40-fare difference, the postfix forms 40 12 + 2 × and 40 12 2 × +, the prefix form × + 40 12 2, and the single-scan census that prices the whole craft at one pass. The figure below draws the whole line on one plate. Questions sit on the edges. Witnesses sit in the chips. The world sits in the strip at the bottom. Now cover a chip — can you recite what hides under it?',
  },

  {
    kind: 'figure',
    caption: 'The concept map of unit 4, drawn as one line. At the left stands the chapters 1-3 door — the array’s one-stride reach at berth 37 against its 67-shift ripple, the coupling’s two re-couplings against its 4-hop walk. Then come the three stations, which are the unit’s seats: the LIFO discipline (4.1), the FIFO family (4.2) and the stack at work (4.3), joined by three named edges, each carrying its question. The strip at the bottom recites the unit census — 3 content seats + this review = 4 lessons — and the world that carried them.',
    svg: ds4RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the map left to right — the way the unit was written — and each edge is a question with a priced answer. The first edge, the one-open-end restriction, asks: what does a list become when only one end ever answers, and what does the restriction buy? The stack’s answer: push and pop touch only the top. So the 67-shift ripple never happens, and both verbs price at $O(1)$. The second edge, the second end opens, asks: what changes when both ends live, and how does a fixed array serve a moving line? The family’s answer is the ring — its two indices chase each other around 8 slots — plus the deque and the waitlist at the platform’s two-ended gate. The third edge, the discipline earns its keep, asks: what does one open end buy when real arithmetic must be machine-read? The expressions seat answers with the single-scan census. Three questions, three answers — and the whole unit standing between them. Do you see the shape now? Good.',
  },

  {
    kind: 'para',
    text: 'A map earns its keep in revision by being self-testable — you can quiz yourself with it. Cover the plate and recite the stations: the LIFO discipline, the FIFO family, the stack at work. Now uncover and check. Cover the edges and recite the questions: the one-open-end restriction, the second end opens, the discipline earns its keep. Uncover and check again. Cover the chips and recite the witnesses: t4 t3 t2 t1 served in reverse order of landing. The length staying 4 under a peek. The wrap to slot 0. Seven riders in a looking-full ring. The postfix strings, and their collapsed values 52 and 24 on the way to 104 and 64. All covered and recited? Then the unit fits on a page, and the page fits in a pocket. That is the point of drawing it at all.',
  },

  {
    kind: 'para',
    text: 'This review then moves in three steps, and the steps mirror the map. Step one: walk the map edge by edge. Recite each question, and the answer the unit banked, with the witnesses pinned to them. Step two: re-run the witnesses themselves — every number the unit counted, re-walked exactly as it first appeared — then close with the structure family priced on one plate: the array, the linked list, the stack and the queue, all four standing side by side. Step three is the craft census. The examination register, drilled on the unit’s own witnesses. The week plan for consolidation, set out day by day. And the doorstep into chapter 5, named and signed. Three steps — and you can take each one.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Re-walk the unit whole',
    steps: [
      'Take the unit as four lessons — 4.1 The Stack, 4.2 The Queue Family, 4.3 The Expressions, and this review — the census 3 + 1 = 4.',
      'So, re-walk 4.1: the plate dispenser pushes t1 t2 t3 t4 and serves t4 t3 t2 t1 — LIFO — with the top index the whole state: after 4 pushes top = 4, after 2 pops top = 2, and the peek reading t4 while the length stays 4.',
      'Now, re-walk 4.2: the tea-stall line enqueues Anaya, Bhaskar, Chinmay and Divya, serves Anaya first, and leaves Bhaskar at the front with length 3; the 8-slot ring wraps at $(7 + 1) \\bmod 8 = 0$, and the state front = 2, rear = 1 with 7 riders looks full only until the count dialect speaks.',
      'Check 4.3: the fares $(40 + 12) \\times 2 = 104$ and $40 + 12 \\times 2 = 64$ ride the postfix forms 40 12 + 2 × and 40 12 2 × + — one stack pass each, 52 then 104, and 24 then 64.',
      'Hence the unit in one line: the ends are where the $O(1)$ lives — one open end serves the fares, two ends serve the line, and the middle is never touched.',
    ],
    answer: 'The unit re-walked: one open end declared, the family priced, the discipline put to work — 3 content seats + this review = 4 lessons.',
  },

  {
    kind: 'para',
    text: 'The next section takes the first step. It walks the map’s edges one at a time, each with its question recited in full. And the witnesses named here only in passing? They are re-run properly in the section after, exactly as the unit first counted them. Nothing new is introduced anywhere in this process. The review trusts the unit’s own material. Its only added value is order — and the second walking.',
  },
]

/* ------------------------------------------------------------------ */
/* THE STRUCTURE FAMILY PLATE — the four structures priced on one    */
/* board: the array's contiguous columns, the linked list's           */
/* couplings, the stack's one open end and the queue's two ends;     */
/* every price line carrying its unit witness, the O(1) answers       */
/* emerald, the O(n) answers warning (PIN A03, A06, B07, B09).        */
/* ------------------------------------------------------------------ */
function ds4RFamilyPlateSvg(): string {
  const W = 760
  const H = 468
  const price = (x: number, y: number, ok: boolean, text: string): string =>
    '<rect x="' + x + '" y="' + (y - 9) + '" width="8" height="8" fill="' + (ok ? '#059669' : '#dc2626') + '"/>' +
    '<text x="' + (x + 14) + '" y="' + y + '" font-size="12" fill="#334155">' + text + '</text>'
  const panel = (px: number, py: number, color: string, title: string, drawing: string, prices: string): string =>
    '<rect x="' + px + '" y="' + py + '" width="340" height="164" rx="10" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
    '<text x="' + (px + 16) + '" y="' + (py + 24) + '" font-size="13" font-weight="700" fill="' + color + '">' + title + '</text>' +
    drawing +
    prices
  const P1X = 30
  const P1Y = 64
  const P2X = 390
  const P2Y = 64
  const P3X = 30
  const P3Y = 236
  const P4X = 390
  const P4Y = 236
  let arrDraw = ''
  for (let i = 0; i < 6; i++) {
    const hot = i === 3
    arrDraw +=
      '<rect x="' + (P1X + 16 + i * 22) + '" y="' + (P1Y + 50) + '" width="20" height="20" fill="none" stroke="' + (hot ? '#059669' : '#94a3b8') + '" stroke-width="' + (hot ? '2' : '1') + '"/>' +
      '<text x="' + (P1X + 26 + i * 22) + '" y="' + (P1Y + 64) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + (34 + i) + '</text>'
  }
  arrDraw +=
    '<line x1="' + (P1X + 92) + '" y1="' + (P1Y + 36) + '" x2="' + (P1X + 92) + '" y2="' + (P1Y + 46) + '" stroke="#1e293b" stroke-width="2"/>' +
    '<polygon points="' + (P1X + 92) + ',' + (P1Y + 50) + ' ' + (P1X + 87) + ',' + (P1Y + 42) + ' ' + (P1X + 97) + ',' + (P1Y + 42) + '" fill="#1e293b"/>' +
    '<text x="' + (P1X + 158) + '" y="' + (P1Y + 56) + '" font-size="12" fill="#334155">one stride — berth 37</text>' +
    '<text x="' + (P1X + 16) + '" y="' + (P1Y + 90) + '" font-size="12" fill="#64748b">the 72-berth coach, drawn small</text>'
  const lnk = (x: number, label: string): string =>
    '<rect x="' + x + '" y="' + (P2Y + 50) + '" width="30" height="20" fill="none" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<rect x="' + (x + 30) + '" y="' + (P2Y + 50) + '" width="14" height="20" fill="none" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<text x="' + (x + 15) + '" y="' + (P2Y + 64) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + label + '</text>'
  let lnkDraw = ''
  const nodeXs = [P2X + 16, P2X + 74, P2X + 132]
  for (let i = 0; i < 3; i++) {
    lnkDraw += lnk(nodeXs[i], 'C' + (i + 1))
    if (i < 2) {
      lnkDraw +=
        '<line x1="' + (nodeXs[i] + 44) + '" y1="' + (P2Y + 60) + '" x2="' + (nodeXs[i] + 56) + '" y2="' + (P2Y + 60) + '" stroke="#7c3aed" stroke-width="2"/>' +
        '<polygon points="' + (nodeXs[i] + 60) + ',' + (P2Y + 60) + ' ' + (nodeXs[i] + 52) + ',' + (P2Y + 56) + ' ' + (nodeXs[i] + 52) + ',' + (P2Y + 64) + '" fill="#7c3aed"/>'
    }
  }
  lnkDraw +=
    '<line x1="' + (nodeXs[2] + 44) + '" y1="' + (P2Y + 60) + '" x2="' + (nodeXs[2] + 56) + '" y2="' + (P2Y + 60) + '" stroke="#7c3aed" stroke-width="2"/>' +
    '<text x="' + (nodeXs[2] + 60) + '" y="' + (P2Y + 64) + '" font-size="12" fill="#64748b">null</text>' +
    '<text x="' + (P2X + 16) + '" y="' + (P2Y + 90) + '" font-size="12" fill="#64748b">the rake C1 → C2 → C3 — every coach (data · next)</text>'
  const plate = (y: number, label: string): string =>
    '<rect x="' + (P3X + 24) + '" y="' + y + '" width="60" height="14" fill="none" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="' + (P3X + 54) + '" y="' + (y + 11.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>'
  const stkDraw =
    plate(P3Y + 44, 't3') +
    plate(P3Y + 62, 't2') +
    plate(P3Y + 80, 't1') +
    '<line x1="' + (P3X + 128) + '" y1="' + (P3Y + 51) + '" x2="' + (P3X + 94) + '" y2="' + (P3Y + 51) + '" stroke="#059669" stroke-width="2"/>' +
    '<polygon points="' + (P3X + 90) + ',' + (P3Y + 51) + ' ' + (P3X + 98) + ',' + (P3Y + 47) + ' ' + (P3X + 98) + ',' + (P3Y + 55) + '" fill="#059669"/>' +
    '<text x="' + (P3X + 134) + '" y="' + (P3Y + 55) + '" font-size="12" font-weight="700" fill="#059669">top — the one open end</text>'
  const ringCX = P4X + 70
  const ringCY = P4Y + 64
  let ringTicks = ''
  for (let k = 0; k < 8; k++) {
    const a = (-90 + k * 45) * Math.PI / 180
    const tx = ringCX + 24 * Math.cos(a)
    const ty = ringCY + 24 * Math.sin(a)
    ringTicks += '<circle cx="' + (Math.round(tx * 10) / 10) + '" cy="' + (Math.round(ty * 10) / 10) + '" r="3.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  }
  const queDraw =
    '<circle cx="' + ringCX + '" cy="' + ringCY + '" r="24" fill="none" stroke="#d97706" stroke-width="2"/>' +
    ringTicks +
    '<line x1="' + (ringCX - 52) + '" y1="' + ringCY + '" x2="' + (ringCX - 28) + '" y2="' + ringCY + '" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="' + (ringCX - 24) + ',' + ringCY + ' ' + (ringCX - 32) + ',' + (ringCY - 4) + ' ' + (ringCX - 32) + ',' + (ringCY + 4) + '" fill="#2563eb"/>' +
    '<text x="' + (ringCX - 54) + '" y="' + (ringCY - 10) + '" font-size="12" font-weight="700" fill="#2563eb">front</text>' +
    '<line x1="' + (ringCX + 54) + '" y1="' + ringCY + '" x2="' + (ringCX + 30) + '" y2="' + ringCY + '" stroke="#7c3aed" stroke-width="2"/>' +
    '<polygon points="' + (ringCX + 26) + ',' + ringCY + ' ' + (ringCX + 34) + ',' + (ringCY - 4) + ' ' + (ringCX + 34) + ',' + (ringCY + 4) + '" fill="#7c3aed"/>' +
    '<text x="' + (ringCX + 40) + '" y="' + (ringCY - 10) + '" font-size="12" font-weight="700" fill="#7c3aed">rear</text>' +
    '<rect x="' + (P4X + 180) + '" y="' + (P4Y + 57) + '" width="80" height="14" fill="none" stroke="#d97706" stroke-width="1.5"/>' +
    '<line x1="' + (P4X + 158) + '" y1="' + (P4Y + 64) + '" x2="' + (P4X + 176) + '" y2="' + (P4Y + 64) + '" stroke="#d97706" stroke-width="2"/>' +
    '<polygon points="' + (P4X + 180) + ',' + (P4Y + 64) + ' ' + (P4X + 172) + ',' + (P4Y + 60) + ' ' + (P4X + 172) + ',' + (P4Y + 68) + '" fill="#d97706"/>' +
    '<line x1="' + (P4X + 282) + '" y1="' + (P4Y + 64) + '" x2="' + (P4X + 264) + '" y2="' + (P4Y + 64) + '" stroke="#d97706" stroke-width="2"/>' +
    '<polygon points="' + (P4X + 260) + ',' + (P4Y + 64) + ' ' + (P4X + 268) + ',' + (P4Y + 60) + ' ' + (P4X + 268) + ',' + (P4Y + 68) + '" fill="#d97706"/>' +
    '<text x="' + (P4X + 150) + '" y="' + (P4Y + 88) + '" font-size="12" fill="#64748b">the deque — both ends live</text>'
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The structure family priced on one plate: the array, the linked list, the stack and the queue, each drawn with its shape — contiguous columns, coupled nodes, one open end, a ring with a front and a rear — and priced on its signature operations, the constant answers marked in emerald and the linear ones in warning red." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The structure family — four structures priced on one plate</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">The array’s columns, the list’s couplings, the stack’s one end, the queue’s two ends — each with its unit witnesses.</text>' +
    panel(P1X, P1Y, '#2563eb', 'THE ARRAY — the contiguous columns', arrDraw,
      price(P1X + 16, P1Y + 114, true, 'reach — O(1), one stride to berth 37') +
      price(P1X + 16, P1Y + 134, false, 'mid-insert — O(n), 67 shifts at berth 5 of 72') +
      price(P1X + 16, P1Y + 154, false, 'search unsorted — O(n), the roll call')) +
    panel(P2X, P2Y, '#7c3aed', 'THE LINKED LIST — the couplings', lnkDraw,
      price(P2X + 16, P2Y + 114, true, 'insert at a known node — O(1), two re-couplings') +
      price(P2X + 16, P2Y + 134, true, 'delete a known node — O(1), one re-direction') +
      price(P2X + 16, P2Y + 154, false, 'reach C5 — O(n), 4 hops from the engine')) +
    panel(P3X, P3Y, '#059669', 'THE STACK — one open end', stkDraw,
      price(P3X + 16, P3Y + 114, true, 'push — O(1), one index move, no shifts') +
      price(P3X + 16, P3Y + 134, true, 'pop — O(1), the top plate serves first') +
      price(P3X + 16, P3Y + 154, true, 'peek — reads t4, the length stays 4')) +
    panel(P4X, P4Y, '#d97706', 'THE QUEUE — two ends, the ring', queDraw,
      price(P4X + 16, P4Y + 114, true, 'ring enqueue — O(1), rear = (rear + 1) mod 8') +
      price(P4X + 16, P4Y + 134, true, 'ring dequeue — O(1), the front moves on') +
      price(P4X + 16, P4Y + 154, false, 'waitlist serve — O(n) · ch.6 promises O(log n)')) +
    '<rect x="30" y="412" width="700" height="44" rx="8" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<text x="48" y="430" font-size="12" fill="#334155">The array sells the stride and charges the ripple · the coupling sells the edit and charges the walk</text>' +
    '<text x="48" y="448" font-size="12" fill="#64748b">The discipline structures price every end-touching verb at O(1) — by never touching the middle.</text>' +
    '</svg>'
  )
}

export const blocks4Rb: Block[] = [
  { kind: 'heading', text: 'One edge at a time — the questions the unit asked' },

  {
    kind: 'para',
    text: 'Edge one runs from the chapters’ door to the first station, and its name is the one-open-end restriction. Here is the question it carries. The list contract of chapter 1 already allowed inserts and deletes anywhere. So what does the structure become when only ONE end ever answers? And what is the restriction worth? Lesson 4.1 answered by taking the array’s honest edge — its open end — and refusing to touch anywhere else. The buffet coach’s plate dispenser became a real structure. Push t1 t2 t3 t4, and the pops serve t4 t3 t2 t1 — the last plate in serving first. The price was the unit’s first census: push and pop touch ONLY the top, one index move each. So the 67-shift ripple that an insert at berth 5 of a full 72-berth coach must pay never happens at an open end. And the linked implementation prices the same $O(1)$ at the head, where each new plate couples in with two re-directions and no walk is charged. So what did the restriction buy? Speed. And what did it cost? The middle. That is the whole trade — and the stack signs it willingly.',
  },

  {
    kind: 'para',
    text: 'Edge two runs from the LIFO discipline to the FIFO family, and its name is the second end opens. The question: what changes when BOTH ends live? And how does a fixed array serve a line that moves? Lesson 4.2 answered with the family in four voices. The plain queue is FIFO — first in, first served — and the tea-stall line walked it. Enqueue Anaya, Bhaskar, Chinmay and Divya. The dequeue serves Anaya. The front now reads Bhaskar, and the length is 3. On a fixed array the line rides the ring: 8 slots, a front index and a rear index, and the wrap arithmetic $\\text{rear} = (\\text{rear} + 1) \\bmod 8$ that lands the next rider at slot 0 when the rear leaves slot 7 — the bench behaving as though it were round. The fixed capacity bit back honestly, in the false-full trap — front = 2, rear = 1, 7 riders in 8 slots — a ring that looks full until the count dialect — the one that simply counts its riders — says otherwise. And the family closed with two more voices. The deque, whose four verbs let both ends live. The waitlist, whose priority service costs an $O(n)$ scan today, against the $O(\\log n)$ that chapter 6’s heap has promised.',
  },

  {
    kind: 'para',
    text: 'Edge three runs from the family to the third station, and its name is the discipline earns its keep. The question: what does one open end actually buy when real arithmetic must be read by a machine? Lesson 4.3 answered with the fares. The same three numbers — 40, 12 and 2 — written two ways: $(40 + 12) \\times 2$ and $40 + 12 \\times 2$. They produce 104 and 64 — a 40-fare difference decided entirely by the parentheses, because the multiply’s tier is higher and the parentheses are a precedence override, not decoration. Postfix form removes the ambiguity by carrying the structure in the order: 40 12 + 2 × and 40 12 2 × +, the operator riding after its operands, no parentheses needed. The conversion rides an operator stack that holds the low-precedence plus open until its closing parenthesis pops it. The evaluation rides an operand stack where each operator pops two values and pushes one. And the whole craft is priced by the single-scan census — one pass, $O(n)$, each token touched once. So here is the sweet ending. The stack was not taxed by its restriction; it was empowered by it.',
  },

  {
    kind: 'list',
    items: [
      'Edge 1 — the one-open-end restriction: what does a list become when only ONE end ever answers? The stack answers — LIFO, the plate walk t4-first, and both verbs at $O(1)$ because no shift ever happens at an open end.',
      'Edge 2 — the second end opens: what changes when BOTH ends live, and how does a fixed array serve a moving line? The family answers — the ring and its wrap, the deque’s four verbs, and the waitlist’s honest $O(n)$ scan.',
      'Edge 3 — the discipline earns its keep: what does one open end buy when real arithmetic must be machine-read? The expressions answer — the fares 104 and 64, the postfix forms, and the single-scan census.',
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two dialects of full',
    text: 'A ring is said to be full under the **sacrifice dialect** if $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — fullness declared structurally, at the price of one slot never seated: at most 7 riders in 8 slots. A ring is said to be full under the **count dialect** if its rider count reaches the slot count — full only when count = 8 — so all 8 slots may serve. In five-year-old words: the 8-slot ring at front = 2 and rear = 1 holds 7 riders and looks full. The sacrifice dialect says yes — full — because $(1 + 1) \\bmod 8 = 2$, which is the front. The count dialect says not yet, because front = 2, rear = 1, count = 7 is NOT full until count = 8. Both are honest; a ring must pick one and say which.',
  },

  { kind: 'heading', text: 'The witnesses re-run — every number walked again' },

  {
    kind: 'para',
    text: 'What is a witness, in this book’s sense? A number pinned to an event. A plate served. An index moved. A fare collapsed. Always in the structure’s own units. The unit banked more than a dozen of them. And a review earns its keep by re-running each one exactly. Not approximately. Not from a memory of the idea. The number itself, in the order the seats pinned them. So walk them seat by seat, and check each landing against the concept map’s chips. The map names the witness; this section re-walks it. Ready? Start with the plates.',
  },

  {
    kind: 'para',
    text: 'The plate walk comes first. The attendant pushes t1, then t2, then t3, then t4. Four pushes — and the top index reads 4. Then the pops serve t4 first, then t3, then t2, then t1. The last plate in serves first. That is the whole LIFO law in one line of service. Chapter 1 used this walk as an exemplar of an idea. Lesson 4.1 made it a structure. And the structure’s honesty is this: the order of service was decided the moment the plates landed. The trace law wants the state named at every step, and the table below gives it, step by step.',
  },

  {
    kind: 'table',
    caption: 'The plate walk re-run — every push and every pop with the dispenser’s state after it.',
    head: ['Step', 'Operation', 'The dispenser afterwards'],
    rows: [
      ['1', 'push t1', 't1 at the top — top = 1'],
      ['2', 'push t2', 't2 at the top — top = 2'],
      ['3', 'push t3', 't3 at the top — top = 3'],
      ['4', 'push t4', 't4 at the top — top = 4'],
      ['5', 'pop', 't4 served — top = 3'],
      ['6', 'pop', 't3 served — top = 2'],
      ['7', 'pop', 't2 served — top = 1'],
      ['8', 'pop', 't1 served — top = 0, the spring base shows'],
    ],
  },

  {
    kind: 'para',
    text: 'The peek law comes next. A peek reads the top plate without removing it. The read is thali-4. The top index reads 4. And the length stays 4 — the dispenser’s column is untouched, so the pop that follows still serves thali-4. Now the top-index arithmetic: it is the array implementation’s whole state in one number. After 4 pushes top = 4. After 2 pops top = 2. Why? Each push steps the index up by one, and each pop steps it down by one. There is no second variable. No length ledger. No shift. One index, moving at most one step per operation — and nothing else in the structure is ever touched. That economy is what the examination’s after-state questions are really testing.',
  },

  {
    kind: 'algorithm',
    title: 'Push and pop on the array dispenser — the whole state is one index',
    lines: [
      { code: 'push: top ← top + 1 · plates[top] ← t', note: 'The index steps up, then the plate lands — one move, $O(1)$; refused outright at top = 6 on the 6-plate dispenser, the overflow witness.' },
      { code: 'pop: t ← plates[top] · top ← top − 1', note: 'The top plate serves first, then the index steps down — $O(1)$; refused at top = 0, the underflow witness, because the pop must not read below the spring base.' },
      { code: 'peek: read plates[top] · move nothing', note: 'The read is t4 with top = 4 and the length staying 4 — the law the whole stack family shares with the honest read.' },
    ],
    note: 'After 4 pushes top = 4; after 2 pops top = 2 — the arithmetic the after-state questions drill, and the array’s 67-shift ripple never once appears.',
  },

  {
    kind: 'para',
    text: 'The two refusals re-run with their arithmetic. The overflow witness: the 6-plate dispenser stands at top = 6 — capacity 6 — and a 7th push is refused. That fixed capacity was inherited from the array, and it arrives honestly at the stack’s door. The underflow witness: a pop on the empty dispenser, top = 0, must not read below the spring base. The structure’s honest answer is the refusal itself. The attendant’s hand meets the base, and no plate is invented. Both refusals are the ADT contract keeping its word. A structure that silently overwrote a plate — or invented one out of an empty column — would be a bug wearing a uniform. The unit’s discipline will not have it.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two refusals',
    text: 'The overflow refusal — top = 6 on the 6-plate dispenser, and the 7th push is turned away. That is the fixed capacity chapter 2 priced, inherited without apology. The underflow refusal — a pop on the empty dispenser hands the attendant the spring base, and the pop must not read below it. And hear this kindly: the refusals are not failures of the structure. They are its edges drawn in ink — and every implementation must carry them.',
  },

  {
    kind: 'para',
    text: 'The siding reversal is the first application witness. The maintenance rake M1-M2-M3-M4 must leave the siding with M4 first. The siding is a stack. So the shunter pushes M1, M2, M3 and M4 onto it one at a time, then pops. The pops deliver M4, M3, M2, M1 — reversed, exactly as asked. The census is 8 moves on 4 coaches: four pushes and four pops. No coupling ever re-directed. No coach ever moved. Chapter 3’s pointer craft, re-imagined — because a stack reverses any sequence in exactly n pushes plus n pops. The same law served the guard’s clipboard through the unit. Each station’s checks were pushed at boarding and popped on the return leg. So a cancelled mid-journey return unwinds in REVERSE order — the LIFO discipline the function call stack shares. And the same law runs the ticket gate’s bracket check. The string ( [ { } ] ) passes, because every opener is pushed and every closer matches the popped opener. The mismatch and the leftover opener are both refused. One law, three jobs — that is what an application looks like.',
  },

  {
    kind: 'table',
    caption: 'The siding reversal — 8 moves on 4 coaches: four pushes, then four pops, and the rake leaves M4-M3-M2-M1.',
    head: ['Move', 'The move', 'The siding afterwards'],
    rows: [
      ['1', 'push M1', 'M1 at the top'],
      ['2', 'push M2', 'M1 M2 — M2 at the top'],
      ['3', 'push M3', 'M1 M2 M3 — M3 at the top'],
      ['4', 'push M4', 'M1 M2 M3 M4 — M4 at the top'],
      ['5', 'pop', 'M4 walks out first — M3 at the top'],
      ['6', 'pop', 'M3 walks out — M2 at the top'],
      ['7', 'pop', 'M2 walks out — M1 at the top'],
      ['8', 'pop', 'M1 walks out — the siding stands empty'],
    ],
  },

  {
    kind: 'para',
    text: 'The tea-stall walk opens the queue seat. Four passengers enqueue at the stall — Anaya, Bhaskar, Chinmay and Divya. The first dequeue serves Anaya, who arrived first: first in, first served. The front now reads Bhaskar, and the length is 3. Those two numbers are the queue’s whole public state after the move. Now notice the mirror. The stack’s pops served the newest plate. The queue’s dequeues serve the oldest rider. The entire family of lesson 4.2 is built on that one inversion of service — and it is the whole difference between the two structures.',
  },

  {
    kind: 'table',
    caption: 'The tea-stall walk re-run — the line after every enqueue and the one dequeue.',
    head: ['Step', 'Operation', 'The line afterwards'],
    rows: [
      ['1', 'enqueue Anaya', 'Anaya at the front — length 1'],
      ['2', 'enqueue Bhaskar', 'Anaya · Bhaskar — length 2'],
      ['3', 'enqueue Chinmay', 'Anaya · Bhaskar · Chinmay — length 3'],
      ['4', 'enqueue Divya', 'Anaya · Bhaskar · Chinmay · Divya — length 4'],
      ['5', 'dequeue', 'Anaya served — the front reads Bhaskar, length 3'],
    ],
  },

  {
    kind: 'para',
    text: 'The ring is the fixed array’s answer to a moving line. Eight slots. A front index, where the next dequeue will serve. A rear index, where the line ends. And the wrap arithmetic turns the row of slots into a circle: when the rear leaves slot 7, the next rider lands at slot 0, because $(7 + 1) \\bmod 8 = 0$. Now the price. Enqueue and dequeue are both $O(1)$ — two index moves, no shifting. A naive linear array queue would pay a 7-rider shift on every dequeue, sliding the whole line forward. The ring erases exactly that counter-witness. And the linked queue prices the same census with a tail pointer: the enqueue couples at the tail in $O(1)$, without the walk — the coupling’s cheap insert doing the work it was bought for.',
  },

  {
    kind: 'formula',
    name: 'The ring’s wrap law',
    latex: '\\text{rear} \\gets (\\text{rear} + 1) \\bmod 8',
    note: 'The 8-slot bench’s one law. From slot 7, the next enqueue lands at slot 0, since (7 + 1) mod 8 = 0. And the same arithmetic runs the fresh 6-slot drill below: (2 + 1) mod 6 = 3, and (4 + 1) mod 6 = 5. One small sum, one small cut — that is the whole wrap.',
  },

  {
    kind: 'para',
    text: 'The false-full trap re-runs with the ring. With front = 2 and rear = 1, the ring holds 7 riders in 8 slots — and it looks full. Why? The indices have met around the circle. The unit named two honest ways out, and both are worth reciting word for word. The sacrifice dialect gives one slot to the gods: the ring is declared full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — which holds here, since $(1 + 1) \\bmod 8 = 2$. The price: at most 7 riders ever sit in 8 slots. The count dialect carries a rider count and trusts it. Full only when count = 8. So front = 2, rear = 1, count = 7 is NOT full — and the last slot may serve a rider. Both dialects answer the same question honestly. And the examination’s index traces usually test one thing: do you know which dialect the ring is speaking?',
  },

  {
    kind: 'para',
    text: 'The family’s last two members re-run in one breath each. The deque is the platform’s two-ended gate. Board at the front or at the rear; alight at either end. Its four verbs: pushFront, pushBack, popFront and popBack. And the census that matters: a deque is NOT a stack glued to a queue. Both ends live, and each verb is priced $O(1)$ on the same ring machinery. The priority queue is the waitlist. The VIP quota and the elderly board BEFORE the FIFO line, regardless of arrival — insert with a priority, serve the highest. The honest price on an unsorted array is the full scan, $O(n)$ per serve, with chapter 6’s heap promising $O(\\log n)$ as a doorstep, never delivered early. And the application census rides along. The printer spool and the OS ready queue are queues. Chapter 8’s BFS frontier will ride a queue. The call stack is a stack. The clipboard’s LIFO against the line’s FIFO — two disciplines that never touch the middle.',
  },

  {
    kind: 'para',
    text: 'The expressions seat re-runs on its two fares. The same three numbers — 40, 12 and 2 — written two ways. $(40 + 12) \\times 2$ prices at 104. $40 + 12 \\times 2$ prices at 64. The 40-fare difference is decided by nothing but the parentheses. The precedence census explains why. Plus and minus sit in the low tier. The multiply and the divide sit in the high tier. The exponent sits highest, and it is right-associative. An equal tier breaks left to right. So in $40 + 12 \\times 2$ the multiply binds first, because its tier is higher — and the parentheses in the first fare were a precedence override. Two forms of one arithmetic. Two fares. And the entire motivation for a notation that cannot be misread.',
  },

  {
    kind: 'equation',
    latex: '(40 + 12) \\times 2 = 104 \\qquad 40 + 12 \\times 2 = 64',
    note: 'The same three numbers, two fares — the 40-fare difference. The parentheses are a precedence override, not decoration.',
  },

  {
    kind: 'para',
    text: 'The conversion discipline — the shunting yard — re-runs on the first fare. The infix $(40 + 12) \\times 2$ walks left to right, one token at a time, with an operator stack holding what cannot yet be printed. Output 40. Push the plus — held open, because the open parenthesis sits beneath it. Output 12. The closing parenthesis pops the plus to the output. Output 2. And the multiply, meeting an empty stack, rides to the end. The output reads 40 12 + 2 × — the operator riding after its operands, and no parenthesis anywhere in the string, because the order now carries the structure. The second fare needs no yard walk to make its point. $40 + 12 \\times 2$ converts to 40 12 2 × +, because the multiply’s higher tier promotes it out first.',
  },

  {
    kind: 'table',
    caption: 'The shunting-yard walk — the operator stack and the output at every token of (40 + 12) × 2.',
    head: ['Token', 'The operator stack', 'The output'],
    rows: [
      ['(', '( held', '—'],
      ['40', '(', '40'],
      ['+', '( +', '40'],
      ['12', '( +', '40 12'],
      [')', 'the + pops out', '40 12 +'],
      ['×', '×', '40 12 +'],
      ['2', '×', '40 12 + 2'],
      ['end', 'the × pops out', '40 12 + 2 ×'],
    ],
  },

  {
    kind: 'para',
    text: 'The evaluation walks re-run on the operand stack, one pass each. The first: 40 12 + 2 ×. Push 40, push 12. The plus pops 12 and 40 and pushes 52. Push 2. The multiply pops 2 and 52 and pushes 104 — the fare 104. The second: 40 12 2 × +. Push 40, 12 and 2. The multiply pops 2 and 12 and pushes 24. The plus pops 24 and 40 and pushes 64 — the fare 64. The precedence is baked into the order — exactly the override the parentheses performed in the first fare. The prefix form completes the family: × + 40 12 2, the operator riding before its operands. And the single-scan census prices the whole craft: one pass, $O(n)$, each token touched once — because the stack’s discipline removes the re-scan.',
  },

  {
    kind: 'table',
    caption: 'The two evaluation traces — each operator’s two pops and one push named, fare by fare.',
    head: ['Step', 'The walk 40 12 + 2 ×', 'The walk 40 12 2 × +'],
    rows: [
      ['1', 'push 40 — the stack reads 40', 'push 40 — the stack reads 40'],
      ['2', 'push 12 — 40 · 12', 'push 12 — 40 · 12'],
      ['3', '+ pops 12 and 40, pushes 52', 'push 2 — 40 · 12 · 2'],
      ['4', 'push 2 — 52 · 2', '× pops 2 and 12, pushes 24 — 40 · 24'],
      ['5', '× pops 2 and 52, pushes 104', '+ pops 24 and 40, pushes 64'],
      ['the fare', '104', '64'],
    ],
  },

  {
    kind: 'table',
    caption: 'The unit’s witness ledger — every pinned number on one row, seat by seat.',
    head: ['Witness', 'The number, re-run exactly', 'The seat that pinned it'],
    rows: [
      ['the plate walk', 'four pushes, and the pops serve t4 t3 t2 t1 — the last plate in serves first', '4.1 the stack'],
      ['the peek law', 'reads t4 with the top index 4 and the length staying 4', '4.1 the stack'],
      ['the top-index arithmetic', 'after 4 pushes top = 4; after 2 pops top = 2 — the whole state is one index', '4.1 the stack'],
      ['the two refusals', 'the 7th push refused at top = 6 of 6; the pop on empty hands the spring base at top = 0', '4.1 the stack'],
      ['the siding reversal', 'M4-M3-M2-M1 — 8 moves on 4 coaches, four pushes and four pops', '4.1 the stack'],
      ['the tea-stall walk', 'Anaya served first; the front reads Bhaskar, length 3', '4.2 the queue family'],
      ['the wrap', '(7 + 1) mod 8 = 0 — from slot 7 the next enqueue lands at slot 0', '4.2 the queue family'],
      ['the false-full trap', 'front = 2, rear = 1, 7 riders — the sacrifice test (rear + 1) mod 8 = front; the count dialect: only count = 8 is full', '4.2 the queue family'],
      ['the deque and the waitlist', 'four verbs, both ends live; the serve costs O(n) today against ch.6’s O(log n)', '4.2 the queue family'],
      ['the two fares', '104 and 64 — the same three numbers, the 40-fare difference', '4.3 the expressions'],
      ['the three forms', '40 12 + 2 × and 40 12 2 × +, plus the prefix × + 40 12 2', '4.3 the expressions'],
      ['the evaluation traces', '52 then 104; 24 then 64 — each operator’s two pops and one push named', '4.3 the expressions'],
      ['the single-scan census', 'one pass, O(n), each token touched once', '4.3 the expressions'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The structure family priced on one plate. The array sells the stride and charges the ripple. The linked list sells the edit and charges the walk. The stack and the queue price every end-touching verb at O(1), by never touching the middle. Each panel carries its witnesses: berth 37; the 67 shifts at berth 5 of 72; the two re-couplings; the 4-hop walk to C5; the top plate t3 with its one open end; and the ring’s front and rear, with the wrap that closes the row into a circle.',
    svg: ds4RFamilyPlateSvg(),
  },

  {
    kind: 'para',
    text: 'And so the four structures stand on one plate, just as the chapter promised at its opening. The array sells the stride and charges the ripple. The coupling sells the edit and charges the walk. And the discipline structures — the stack with its one open end, the queue with its two — price every end-touching verb at $O(1)$, by never touching the middle. The unit’s honesty is that this is a trade, not a miracle. Ask the stack for its middle, and it has no answer. Ask the ring for the k-th rider, and it walks. What remains is the craft census: how the examination actually tests this unit, how a week of consolidation should be spent, and the door into chapter 5. On to the craft, then — you have earned it.',
  },
]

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
    text: 'The GATE CSE Section 4 syllabus — Programming and Data Structures — tests this unit through standing families, and the review’s last craft job is to name them plainly. Family one: push and pop after-states. Given a sequence of pushes and pops, what does the dispenser read afterwards? Which plate serves next? What does the top index say? Family two: circular-queue index traces. Given front, rear and a sequence of enqueues and dequeues, name the indices after each move — the wrap arithmetic does the deciding. Family three: the expression family, in two halves. Infix-to-postfix conversions, walked through the operator stack. Postfix evaluations, walked through the operand stack, each operator’s two pops and one push named. And here is the kind part. Every family is answered by a witness this unit already re-ran. The register drills recognition, not new material.',
  },

  {
    kind: 'para',
    text: 'An after-state trace is answered with a table in the head — the columns the register keeps: the step, the operation, the state after. Now take the composite the register loves: the fresh 6-slot ring drill. The ring stands at front = 4, rear = 2, count = 5, with slots 4, 5, 0, 1 and 2 seated and slot 3 free. Two enqueues arrive. The first lands its rider at $(2 + 1) \\bmod 6 = 3$; the rear moves to 3; the count rises to 6. The ring is FULL — so the second enqueue is refused, the count dialect’s honest refusal. Then a dequeue serves the rider at front = 4 and moves the front to $(4 + 1) \\bmod 6 = 5$, the count falling to 5. And the after-state: slots 5, 0, 1, 2 and 3 seated, slot 4 free, front = 5, rear = 3. One rider served, one admitted — and every index move was one arithmetic step.',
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
    text: 'Four families, one drill set — here it is, plainly. After-state traces: re-run the plate walk and the top-index arithmetic until top = 4 falling to 2 is a reflex, and the two refusals at top = 6 and top = 0 with it. Ring index traces: the wrap (7 + 1) mod 8 = 0; both dialects’ full tests on front = 2, rear = 1 with 7 riders; and the fresh drill’s (2 + 1) mod 6 = 3 and (4 + 1) mod 6 = 5. Conversions: the yard walk to 40 12 + 2 ×, and the fresh 24 18 + 3 ×, the operator stack named at every step. Evaluations: 52 then 104, 24 then 64, and the fresh 42 then 126 — each operator’s two pops and one push named. And take heart: the examination recycles witnesses, not surprises.',
  },

  {
    kind: 'para',
    text: 'The cost table is the unit’s final recitation, because the examination prices structures exactly this way. Question one: reach the k-th berth or coach. The array answers in one stride — berth 37. The linked rake walks 4 hops to C5. And the discipline structures refuse the question outright, because their discipline never touches the middle. Question two: edit at a known place. The array ripples 67 shifts at berth 5 of 72. The coupling pays two re-couplings. The discipline structures answer with push and pop instead — one index move at the one open end, $O(1)$. Question three: enqueue and dequeue on the ring. Two index moves each, $O(1)$ — with the linked queue’s tail pointer pricing the same census without the walk. Question four: serve the highest priority. The waitlist’s honest $O(n)$ scan today, with chapter 6’s heap promising $O(\\log n)$ — the doorstep named, never delivered early. Read the table row by row, and hear each price as it lands.',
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
    text: 'A unit closes better on a schedule than on a mood. So the review sets one: a consolidation week, one sitting per day, and every day re-runs witnesses rather than re-reading prose. The plan assumes the hour a day this book has asked for throughout. If you must skip a day, halve everything first — because spacing beats cramming on every census of learning this author trusts. Each day names its seat, its witnesses, and its drill. And the last day is this review itself. Ready? Here is your week.',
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
    text: 'Every unit of this book ends at a signed door, and unit 4’s reads: chapter 5, Trees. The valley’s station map has hinted at a hierarchy all along — one station serving many branch lines. Chapter 5 makes the hint a structure: one node, many children, the list’s single coupling opened into a family of couplings. The change is dimensional. Chapter 3’s rake gave every coach exactly one next. And every structure so far — array, list, stack, queue — has been a line with ends. A tree lets a node own several nexts. The moment it does, the two disciplines of this unit meet their generalisation: the traversal census. A tree walked preorder visits the node before its children. Inorder visits between them. Postorder visits after them. And those three walks are none other than the expression chapter’s three forms — prefix, infix and postfix — grown from a line of tokens into a shape. The traversal census is the expression chapter’s close cousin, named forward here so the kinship lands when chapter 5 walks it. You are already friends with it. Truly.',
  },

  {
    kind: 'para',
    text: 'The unit’s trade does not close at this door; it becomes the choosing. Chapter 4 built its disciplines on BOTH layouts the book owns. The stack on the array’s top index — and equally on the linked head. The queue on the ring’s two indices — and equally on the linked tail. Chapter 5 will grow its trees on the same two columns: the array of slots and the coupled node alike. And the ends-only discipline even survives the crossing. A tree’s depth-first walk will push and pop on a stack. Its breadth-first walk will enqueue and dequeue on a queue — the frontier chapter 8 has already booked. What the trees add is the hierarchy: a middle at last worth touching. And with it comes the searching question that this unit’s structures honestly refused. So hold the two chapters side by side. The discipline chapter taught restriction; the tree chapter teaches organisation.',
  },

  {
    kind: 'para',
    text: 'The unit closes as it opened, on a count. Four lessons. The stack, which declared the one open end. The queue family, which priced the second. The expressions, which put the discipline to work. And this review, which recited all three. The GATE S4 lens, recited whole for the unit: push and pop after-states, circular-queue index traces, and infix-to-postfix conversions with their evaluations are the standing families — and every one of them is answered by a witness this unit pinned. The top-index arithmetic. The wrap arithmetic. The two full dialects. The two fares. Now let the railway rest. The dispenser stands at its last-served plate. The bench ring holds its seven honest riders. The waitlist keeps its rank. The fares are filed at 104 and 64. And chapter 5 boards: the station map’s hierarchy is about to become a structure, and the valley’s trains will run on time. Well walked, reader. Well walked.',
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
    text: 'Chapter 2 priced the stride. Chapter 3 priced the coupling. Chapter 4 priced the discipline. The stack and the queue are the first structures whose power is a restriction: by touching only the ends, they make every verb $O(1)$; by refusing the middle, they make the refusal honest. And the expressions seat is the receipt, in the unit’s own hand. A fare converts and evaluates in one stack pass, because the discipline never asks the structure for anything it refused to give. Keep that receipt. It is good for chapter 5 too.',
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
        explain: 'The plate walk pins it. Four pushes leave top = 4. The pops serve the newest plates first — t4, then t3 — leaving t1 and t2 in the column with top = 2. That is exactly the top-index arithmetic the unit drilled. Option 0 recites the queue’s discipline, first in first served. That is the tea-stall line, not the dispenser — the stack is LIFO, last in first out. Option 1 has the plates right but freezes the index. The pops DO step the top down, one per pop, because the array implementation’s whole state is that one index. Option 3 oversteps. Two pops from top = 4 land at top = 2, not 0 — top = 0 is the underflow state of the empty dispenser, reached only after all four plates are served. Option 4 reads the bottom of the column, which no pop can do. The bottom plate t1 is the last served, and a structure that reached past its top would be reading below the spring base.',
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
        explain: 'The wrap arithmetic decides. The rear stands at 2, the last seated rider’s slot, and the next landing is $(2 + 1) \\bmod 6 = 3$ — the one free slot. So the rider is seated at slot 3, the rear moves to 3, and the count rises from 5 to 6, which the count dialect calls full. The next enqueue is refused — the honest refusal. Option 0 lands the rider on the rear itself, ignoring the arithmetic. The landing is always computed, never assumed. Option 1 lands the rider at the front, which is the dequeue’s territory: the front is where service happens, never where boarding happens. Option 2 has the landing right but the fullness wrong. Count = 6 is the capacity of a 6-slot ring in the count dialect, so the second enqueue is refused — the same honesty the 6-plate dispenser showed at top = 6. Option 4 forgets that the count is the rider census: a seated rider counts immediately, 5 rising to 6.',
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
        explain: 'The shunting yard walks it. Output 24; push the plus, held open by the parenthesis; output 18; the closer pops the plus to the output; output 3; the multiply rides to the end — the postfix form reads 24 18 + 3 ×, which evaluates as 42 then 126, the fare the parentheses demanded. Option 0 hands the 3 to the plus. The plus has exactly two operands, 24 and 18, and the 3 belongs to the multiply — this string would add 18 and 3 instead. Option 1 is the prefix form, the operator riding before its operands — a legitimate notation, but not the one asked for. Option 2 multiplies 24 and 18 first, the grouping the parentheses were bought to override — the order in postfix must carry the structure, and here it would destroy it. Option 3 keeps an operator between its operands, an infix habit: in postfix the operator always rides after its operands, never between them.',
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
        explain: 'This is the false-full trap with both dialects recited. The sacrifice dialect declares fullness structurally: full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$. And here $(1 + 1) \\bmod 8 = 2 = \\text{front}$, so the trap closes — at the price of one slot never seated, at most 7 riders in 8 slots. The count dialect carries the rider count: full only when count = 8. So count = 7 is NOT full, and the last slot may serve. Option 1 erases the count dialect’s whole point. Seven riders in 8 slots is exactly the state where the two dialects disagree, which is why the trap is named false-full. Option 2 is half right: the count dialect does admit one more rider, but the sacrifice dialect’s test hits exactly — one slot has been given to the gods, and the test knows it. Option 3 reverses the dialects and invents a rounding rule — counts do not round, they compare against the capacity. Option 4 slips the arithmetic — $(1 + 1) \\bmod 8 = 2$, not 3 — and treats the dialects as one following the other, when they are two independent honesties.',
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
        explain: 'The evaluation walk runs one pass. Push 40, push 12, push 2. The multiply pops 2 and 12 and pushes 24. The plus pops 24 and 40 and pushes 64 — the fare 64, with the precedence baked into the order. The parenthesised fare is 104 — the plus collapses 12 and 40 to 52, then the multiply gives 104 — so the difference is the 40-fare difference the unit priced. Option 0 fires the operators in arrival order instead of tier order, the exact confusion postfix exists to prevent: in 40 12 2 × + the multiply sits before the plus because it must fire first. Option 1 has the fare right but the difference wrong. 24 is the multiply’s collapse value, an intermediate — the difference between the fares is 104 − 64 = 40. Option 2 quotes 52, the intermediate of the OTHER walk: here the plus fires last, on 24 and 40, giving 64. Option 3 stops after one operator, leaving 40 and 24 on the stack — every operator must fire, and the walk ends only when one value remains.',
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
            q: 'Fill the 6-plate dispenser to its capacity, then try one more push. Then empty the column, and try one more pop. Recite both refusals with their indices.',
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


export const lesson4R: Lesson = {
  id: 'ds-unit-4-completion-review',
  number: '4.R',
  title: 'Unit 4 Completion Review',
  concepts: [
          'The unit recited: the stack, the family, the expressions',
          'The concept map: three stations, three named edges',
          'The witnesses re-run: every pinned number walked again',
          'The craft census: the after-state and conversion GATE register',
          'The ch.5 doorstep: the hierarchy and the traversal census named forward',
  ],
  objectives: [
          'Recite the four structures priced: array, list, stack, queue',
          'Re-walk the ring arithmetic and both full-detection dialects',
          'Re-run the fare walks: 104 and 64 with both evaluation traces',
          'Answer the exam-lens plates: after-states, ring indices, conversions',
          'Name the doorstep: trees — pre/in/post is the expression census’s cousin',
  ],
  prerequisites: ['ds-the-stack-lifo-push-pop', 'ds-the-queue-family', 'ds-expressions-infix-prefix-postfix'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks4Ra,
    ...blocks4Rb,
    ...blocks4Rc,
  ],
}
