import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'A unit recited, a discipline closed' },

  {
    kind: 'para',
    text: 'A unit of a data-structures book closes the way a guard closes a shift at the valley’s terminus: every sheet back in its slot, every count re-checked, and one last walk along the platform to be sure nothing — and no one — was left behind. Unit 4 held three content lessons — 4.1 The Stack, 4.2 The Queue Family and 4.3 The Expressions — and this completion review is the fourth: 3 content seats + 1 review = 4 lessons, the unit census pinned at this lesson’s head. The chapter carried a thesis unlike any before it in this book. Chapters 2 and 3 were about layouts — the contiguous coach and the coupled rake, two ways of laying data down — whereas chapter 4 is the discipline chapter: the stack and the queue are the first structures whose power is a discipline rather than a layout, one open end or two ends each living one direction. The third seat then showed the discipline at work, converting and evaluating the valley’s fare arithmetic in a single pass of one stack.',
  },

  {
    kind: 'para',
    text: 'The world that carried the unit deserves its own recitation, because every witness in this review lives inside it. The Amba Valley Railway gave the unit the buffet coach’s plate dispenser — a spring-loaded column of thali plates where the last plate stacked is the first plate served. It gave the platform bench ring — the 8-slot circular bench whose front and rear indices chase each other around the slots, wrapping from slot 7 to slot 0 as though the bench were round. It gave the waitlist — the priority queue where the VIP quota and the elderly board before the FIFO line regardless of when they arrived. And it gave the fare expressions — $(40 + 12) \\times 2$ and $40 + 12 \\times 2$, the same three numbers producing two different fares, 104 against 64. Four props, three seats, and every one of the unit’s numbers lived on one of them.',
  },

  {
    kind: 'para',
    text: 'The seats chained, and the chain is worth reciting because examinations test the links as often as the endpoints. Lesson 4.1 took the list contract of chapter 1 — push and pop were always hiding inside insert-at-the-front and delete-at-the-front — and closed every end but one: the stack, LIFO, the plate dispenser made a structure. Lesson 4.2 opened the second end and priced the whole family that follows: the plain FIFO line, the ring that serves it on a fixed array, the deque whose both ends live, and the priority queue that serves by rank rather than by arrival. Lesson 4.3 then put the one-ended discipline to work: the shunting-yard conversion and the stack evaluation that read a fare expression once, token by token, with no parentheses and no re-scan. Each seat’s witnesses are a pipeline — the one open end makes the family’s contrast sharp, and the family’s discipline makes the expression machine-readable.',
  },

  {
    kind: 'para',
    text: 'A completion review is not new material, and it does not pretend to be. Its first job is recitation: to re-run every pinned witness exactly — the plate walk t4-first, the peek that leaves the length at 4, the top-index arithmetic 4 → 2, the wrap $(7 + 1) \\bmod 8 = 0$, the false-full state with its 7 riders, the fares 104 and 64 with their two postfix forms — so that the numbers land a second time and stay landed. Its second job is synthesis: to lay the unit out as one map, three stations joined by three named edges, so the shape of the argument is visible at a glance instead of assembled from three separate lessons. Its third job is orientation: to drill the examination register — push and pop after-states, ring index traces, infix-to-postfix conversions and their evaluations — to set a week plan for consolidation, and to sign the doorstep into chapter 5. Read this lesson with a pencil; every number in it was walked at least once before, and the review is where the second walking happens.',
  },

  {
    kind: 'para',
    text: 'The standing references ride underneath everything this review recites, and naming them once more is part of the recitation. Chapter 1 priced the probe walks and wrote the ADT contract — the berth arithmetic WAS the $O(1)$ witness — and the stack and the queue are that contract’s two most disciplined clients. Chapter 2 priced the contiguous coach: access in one stride to berth 37, insertion at a 67-shift ripple on the full 72-berth coach, and the fixed capacity that the plate dispenser inherited honestly. Chapter 3 priced the coupling: two re-couplings to insert at a known node, 4 hops to reach C5, and the head discipline that the linked stack and the linked queue both re-use. Beyond this shelf, the C Programming and Java volumes own the language-level collection libraries, and the Algorithms book owns the sorting families; chapter 6 holds the heap that will one day serve the waitlist in $O(\\log n)$, and chapter 8’s graph walk will ride a queue as its frontier. Forward, the doorstep is signed: chapter 5’s Trees, named properly at this lesson’s close.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Restrict a list to its ends — one end for the stack, two ends each living one direction for the queue — and every end-touching operation prices at $O(1)$, because no shift ever happens at an open end and no walk is ever charged at a visited end. The expressions seat is the receipt: a fare expression converts and evaluates in one stack pass precisely because the discipline never asks the structure to touch its middle.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the LIFO discipline', def: 'Last in, first out — the stack’s one law. The only open end is the top: the plate walk pushes t1 t2 t3 t4 and the pops serve t4 t3 t2 t1, the last plate in serving first.' },
      { term: 'the top index', def: 'The array implementation’s whole state, one number: after 4 pushes top = 4, after 2 pops top = 2, and the peek reads plates[top] without moving it, leaving the length at 4.' },
      { term: 'the ring', def: 'The circular array queue: a front index where the next dequeue serves, a rear index where the line ends, and the wrap arithmetic rear = (rear + 1) mod 8 that lands the next rider at slot 0 when the rear leaves slot 7.' },
      { term: 'the false-full trap', def: 'The 8-slot ring at front = 2, rear = 1 holds 7 riders and looks full. The sacrifice dialect declares full when (rear + 1) mod 8 = front; the count dialect carries a rider count and calls only count = 8 full — so 7 riders is not full.' },
      { term: 'the deque', def: 'The platform’s two-ended gate: pushFront, pushBack, popFront and popBack — four verbs, both ends live. A deque is not a stack glued to a queue; either end may serve at any moment.' },
      { term: 'the priority queue', def: 'The waitlist: insert with a priority, serve the highest — the VIP quota and the elderly board before the FIFO line regardless of arrival. On an unsorted array the serve costs the full O(n) scan; chapter 6’s heap promises O(log n).' },
      { term: 'postfix form', def: 'The operator rides after its operands: $(40 + 12) \\times 2$ becomes 40 12 + 2 ×, and $40 + 12 \\times 2$ becomes 40 12 2 × +. No parentheses are needed — the order carries the structure.' },
      { term: 'the single-scan census', def: 'Postfix evaluation is one pass, $O(n)$, each token touched once — the stack’s discipline is what removes the re-scan that parentheses and precedence would otherwise force.' },
    ],
  },

  { kind: 'heading', text: 'The concept map — three stations, three named edges' },

  {
    kind: 'para',
    text: 'A unit of three seats plus a review is small enough to memorise and large enough to misremember, which is exactly the condition a concept map is for. This unit’s map has three stations — the LIFO discipline, the FIFO family and the stack at work — one per content seat, laid in the order the unit walked them, and a smaller plate standing before the first: the door of chapters 1 through 3, the two layouts the disciplines ride. The door is priced honestly on both faces: the array’s one-stride reach at berth 37 against its 67-shift ripple, and the coupling’s two-re-coupling insert against its 4-hop walk. The three edges that join the plates are named, and each carries the question its seat asked, because a map that carries no questions is decoration. Drawn so, the unit is not a pile of three lessons but one argument: a restriction, a family, and a proof of work.',
  },

  {
    kind: 'para',
    text: 'Station by station, the map carries this. THE LIFO DISCIPLINE, lesson 4.1, holds the plate walk — four pushes, and the pops serve t4 t3 t2 t1 — the peek law that reads thali-4 while the length stays 4, the top-index arithmetic 4 → 2, the two refusals at top = 6 and top = 0, and the siding reversal M4-M3-M2-M1 in 8 moves. THE FIFO FAMILY, lesson 4.2, holds the tea-stall walk that serves Anaya first with Bhaskar at the front and length 3, the ring’s wrap $(7 + 1) \\bmod 8 = 0$, the false-full state front = 2, rear = 1 with 7 riders, the deque’s four verbs, and the waitlist’s honest $O(n)$ scan. THE STACK AT WORK, lesson 4.3, holds the fares 104 and 64 with their 40-fare difference, the postfix forms 40 12 + 2 × and 40 12 2 × +, the prefix form × + 40 12 2, and the single-scan census that prices the whole craft at one pass. The figure below draws the line on one plate — questions on the edges, witnesses in the chips, the world in the strip at the bottom.',
  },

  {
    kind: 'figure',
    caption: 'The concept map of unit 4. The chapters 1-3 door stands at the left — the array’s one-stride reach at berth 37 against its 67-shift ripple, the coupling’s two re-couplings against its 4-hop walk — and the three stations that follow are the unit’s seats: the LIFO discipline (4.1), the FIFO family (4.2) and the stack at work (4.3), joined by three named edges, each carrying its question. The strip at the bottom recites the unit census — 3 content seats + this review = 4 lessons — and the world that carried them.',
    svg: ds4RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the map left to right, the way the unit was written, and each edge is a question with a priced answer. The first edge, the one-open-end restriction, asks what a list becomes when only one end ever answers — and what the restriction buys; the stack’s answer is that push and pop touch only the top, so the 67-shift ripple never happens and both verbs price at $O(1)$. The second edge, the second end opens, asks what changes when both ends live and how a fixed array serves a moving line; the family’s answer is the ring, whose two indices chase each other around 8 slots, plus the deque and the waitlist at the platform’s two-ended gate. The third edge, the discipline earns its keep, asks what one open end buys when real arithmetic must be machine-read; the expressions seat answers with the single-scan census. Three questions, three answers, and the whole unit standing between them.',
  },

  {
    kind: 'para',
    text: 'A map earns its keep in revision by being self-testable. Cover the plate and recite the stations: the LIFO discipline, the FIFO family, the stack at work — then uncover and check. Cover the edges and recite the questions: the one-open-end restriction, the second end opens, the discipline earns its keep. Cover the chips and recite the witnesses: t4 t3 t2 t1 served in reverse order of landing, the length staying 4 under a peek, the wrap to slot 0, seven riders in a looking-full ring, the postfix strings and their collapsed values 52 and 24 on the way to 104 and 64. The unit fits on a page this way, and the page fits in a pocket — which is the point of drawing it at all.',
  },

  {
    kind: 'para',
    text: 'This review then proceeds in three movements that mirror the map. First it walks the map edge by edge, reciting each question and the answer the unit banked, with the witnesses pinned to them. Second it re-runs the witnesses themselves — every number the unit counted, re-walked exactly as it first appeared — and closes the movement with the structure family priced on one plate: the array, the linked list, the stack and the queue, all four standing side by side. Third comes the craft census: the examination register drilled on the unit’s own witnesses, the week plan for consolidation set out day by day, and the doorstep into chapter 5 named and signed.',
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
    text: 'The next section takes the first movement and walks the map’s edges one at a time, each with its question recited in full. The witnesses named here in passing are re-run properly in the section after, exactly as the unit first counted them. Nothing new is introduced anywhere in the process; the review trusts the unit’s own material, and its only added value is order.',
  },
]
