import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'Edge by edge — the questions the unit asked' },

  {
    kind: 'para',
    text: 'Edge one runs from the chapters’ door to the first station, and its name is the one-open-end restriction. The question it carries: the list contract of chapter 1 already allowed inserts and deletes anywhere — what does the structure become when only ONE end ever answers, and what is the restriction worth? Lesson 4.1 answered by taking the array’s honest edge, its open end, and refusing to touch anywhere else. The buffet coach’s plate dispenser became a real structure: push t1 t2 t3 t4, and the pops serve t4 t3 t2 t1, the last plate in serving first. The price was the unit’s first census: push and pop touch ONLY the top, one index move each, so the 67-shift ripple that an insert at berth 5 of a full 72-berth coach must pay never happens at an open end — and the linked implementation prices the same $O(1)$ at the head, where each new plate couples in with two re-directions and no walk is charged. The restriction buys speed by giving up the middle; that is the whole trade, and the stack signs it willingly.',
  },

  {
    kind: 'para',
    text: 'Edge two runs from the LIFO discipline to the FIFO family, and its name is the second end opens. The question: what changes when BOTH ends live — and how does a fixed array serve a line that moves? Lesson 4.2 answered with the family in four voices. The plain queue is FIFO — first in, first served — and the tea-stall line walked it: enqueue Anaya, Bhaskar, Chinmay and Divya; the dequeue serves Anaya, the front now reads Bhaskar, and the length is 3. On a fixed array the line rides the ring: 8 slots, a front index and a rear index, and the wrap arithmetic $\\text{rear} = (\\text{rear} + 1) \\bmod 8$ that lands the next rider at slot 0 when the rear leaves slot 7 — the bench behaving as though it were round. The fixed capacity bit back honestly in the false-full trap — front = 2, rear = 1, 7 riders in 8 slots, a ring that looks full until the count dialect says otherwise — and the family closed with the deque, whose four verbs let both ends live, and the waitlist, whose priority service costs an $O(n)$ scan today against the $O(\\log n)$ that chapter 6’s heap has promised.',
  },

  {
    kind: 'para',
    text: 'Edge three runs from the family to the third station, and its name is the discipline earns its keep. The question: what does one open end actually buy when real arithmetic must be read by a machine? Lesson 4.3 answered with the fares: the same three numbers 40, 12 and 2 written two ways — $(40 + 12) \\times 2$ and $40 + 12 \\times 2$ — produce 104 and 64, a 40-fare difference decided entirely by the parentheses, because the multiply’s tier is higher and the parentheses are a precedence override, not decoration. Postfix form removes the ambiguity by carrying the structure in the order: 40 12 + 2 × and 40 12 2 × +, the operator riding after its operands, no parentheses needed. The conversion rides an operator stack that holds the low-precedence plus open until its closing parenthesis pops it; the evaluation rides an operand stack where each operator pops two values and pushes one; and the whole craft is priced by the single-scan census — one pass, $O(n)$, each token touched once. The stack was not taxed by its restriction; it was empowered by it.',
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
    text: 'An 8-slot ring at front = 2 and rear = 1 holds 7 riders and can look full. The sacrifice dialect declares fullness structurally — full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$, which holds here, since $(1 + 1) \\bmod 8 = 2$ — at the price of one slot never seated: at most 7 riders in 8 slots. The count dialect carries a rider count and declares fullness numerically — full only when count = 8, so front = 2, rear = 1, count = 7 is NOT full, and all 8 slots may serve. Both are honest; a ring must pick one and say which.',
  },

  { kind: 'heading', text: 'The witnesses re-run' },

  {
    kind: 'para',
    text: 'A witness, in this book’s sense, is a number pinned to an event — a plate served, an index moved, a fare collapsed — always in the structure’s own units. The unit banked more than a dozen of them, and a review earns its keep by re-running each exactly: not approximately, not from a memory of the idea, but the number itself, in the order the seats pinned them. Walk them seat by seat, and let each landing be checked against the concept map’s chips: the map names the witness, this section re-walks it.',
  },

  {
    kind: 'para',
    text: 'The plate walk, first. The attendant pushes t1, then t2, then t3, then t4; four pushes, and the top index reads 4. The pops then serve t4 first, then t3, then t2, then t1 — the last-in plate serving first, which is the whole LIFO law in one line of service. Chapter 1 used this walk as an exemplar of an idea; lesson 4.1 made it a structure, and the structure’s honesty is that the order of service was decided the moment the plates landed. The trace law wants the state named at every step, and the table gives it.',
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
    text: 'The peek law, next. A peek reads the top plate without removing it: the read is thali-4, the top index reads 4, and the length stays 4 — the dispenser’s column is untouched, and the pop that follows still serves thali-4. The top-index arithmetic is the array implementation’s whole state in one number: after 4 pushes top = 4, and after 2 pops top = 2, because each push steps the index up by one and each pop steps it down by one. There is no second variable, no length ledger, no shift — one index, moving at most one step per operation, and nothing else in the structure ever touched. That economy is what the examination’s after-state questions are really testing.',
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
    text: 'The two refusals re-run with the arithmetic. The overflow witness: the 6-plate dispenser stands at top = 6, capacity 6, and a 7th push is refused — the fixed capacity inherited from the array, arriving honestly at the stack’s door. The underflow witness: a pop on the empty dispenser, top = 0, must not read below the spring base, and the structure’s honest answer is the refusal itself — the attendant’s hand meets the base, and no plate is invented. Both refusals are the ADT contract keeping its word. A structure that silently overwrote a plate, or invented one out of an empty column, would be a bug wearing a uniform, and the unit’s discipline will not have it.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two refusals',
    text: 'The overflow refusal — top = 6 on the 6-plate dispenser, and the 7th push is turned away: the fixed capacity chapter 2 priced, inherited without apology. The underflow refusal — a pop on the empty dispenser hands the attendant the spring base, and the pop must not read below it. The refusals are not failures of the structure; they are its edges drawn in ink, and every implementation must carry them.',
  },

  {
    kind: 'para',
    text: 'The siding reversal, the first application witness. The maintenance rake M1-M2-M3-M4 must leave the siding with M4 first, and the siding is a stack: the shunter pushes M1, M2, M3 and M4 onto it one at a time, then pops — and the pops deliver M4, M3, M2, M1. The census is 8 moves on 4 coaches: four pushes and four pops, no coupling ever re-directed, no coach ever moved — chapter 3’s pointer craft re-imagined, because a stack reverses any sequence in exactly n pushes plus n pops. The same law served the guard’s clipboard through the unit — each station’s checks pushed at boarding, popped on the return leg, so a cancelled mid-journey return unwinds in REVERSE order, the LIFO discipline the function call stack shares — and the ticket gate’s bracket check, where the string ( [ { } ] ) passes because every opener is pushed and every closer matches the popped opener, with the mismatch and the leftover opener both refused.',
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
    text: 'The tea-stall walk opens the queue seat. Four passengers enqueue at the stall — Anaya, Bhaskar, Chinmay and Divya — and the first dequeue serves Anaya, who arrived first: first in, first served. The front now reads Bhaskar and the length is 3, and those two numbers are the queue’s whole public state after the move. The discipline is the mirror of the dispenser’s: where the stack’s pops served the newest plate, the queue’s dequeues serve the oldest rider — and the entire family of lesson 4.2 is built on that one inversion of service.',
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
    text: 'The ring is the fixed array’s answer to a moving line. Eight slots, a front index where the next dequeue will serve, and a rear index where the line ends — with the wrap arithmetic turning the row of slots into a circle: when the rear leaves slot 7, the next rider lands at slot 0, because $(7 + 1) \\bmod 8 = 0$. Enqueue and dequeue are both $O(1)$ — two index moves, no shifting — where a naive linear array queue pays a 7-rider shift on every dequeue, sliding the whole line forward; the ring erases exactly that counter-witness. The linked queue prices the same census with a tail pointer: the enqueue couples at the tail in $O(1)$ without the walk, the coupling’s cheap insert doing the work it was bought for.',
  },

  {
    kind: 'formula',
    name: 'The ring’s wrap law',
    latex: '\\text{rear} \\gets (\\text{rear} + 1) \\bmod 8',
    note: 'The 8-slot bench’s one law: from slot 7 the next enqueue lands at slot 0, since (7 + 1) mod 8 = 0 — and the same arithmetic runs the fresh 6-slot drill below, (2 + 1) mod 6 = 3 and (4 + 1) mod 6 = 5.',
  },

  {
    kind: 'para',
    text: 'The false-full trap re-runs with the ring. With front = 2 and rear = 1 the ring holds 7 riders in 8 slots — and it looks full, because the indices have met around the circle. The unit named two honest ways out, and both are worth reciting word for word. The sacrifice dialect gives one slot to the gods: the ring is declared full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — which holds here, since $(1 + 1) \\bmod 8 = 2$ — and the price is that at most 7 riders ever sit in 8 slots. The count dialect carries a rider count and trusts it: full only when count = 8, so front = 2, rear = 1, count = 7 is NOT full, and the last slot may serve a rider. Both dialects answer the same question honestly; the examination’s index traces usually test whether you know which dialect the ring is speaking.',
  },

  {
    kind: 'para',
    text: 'The family’s last two members re-run in a breath. The deque is the platform’s two-ended gate: board at the front or at the rear, alight at either end — the four verbs pushFront, pushBack, popFront and popBack — and the census that matters is that a deque is NOT a stack glued to a queue: both ends live, and each verb is priced $O(1)$ on the same ring machinery. The priority queue is the waitlist: the VIP quota and the elderly board BEFORE the FIFO line regardless of arrival — insert with a priority, serve the highest — and the honest price on an unsorted array is the full scan, $O(n)$ per serve, with chapter 6’s heap promising $O(\\log n)$ as a doorstep, never delivered early. The application census rides along: the printer spool and the OS ready queue are queues, chapter 8’s BFS frontier will ride a queue, and the call stack is a stack — the clipboard’s LIFO against the line’s FIFO, two disciplines that never touch the middle.',
  },

  {
    kind: 'para',
    text: 'The expressions seat re-runs on its two fares. The same three numbers — 40, 12 and 2 — written two ways: $(40 + 12) \\times 2$ prices at 104, and $40 + 12 \\times 2$ prices at 64, the 40-fare difference decided by nothing but the parentheses. The precedence census explains why: plus and minus sit in the low tier, the multiply and the divide in the high tier, the exponent highest and right-associative, with an equal-tier left-to-right tiebreak — so in $40 + 12 \\times 2$ the multiply binds first because its tier is higher, and the parentheses in the first fare were a precedence override. Two forms of one arithmetic, two fares, and the entire motivation for a notation that cannot be misread.',
  },

  {
    kind: 'equation',
    latex: '(40 + 12) \\times 2 = 104 \\qquad 40 + 12 \\times 2 = 64',
    note: 'The same three numbers, two fares — the 40-fare difference; the parentheses are a precedence override, not decoration.',
  },

  {
    kind: 'para',
    text: 'The conversion discipline — the shunting yard — re-runs on the first fare. The infix $(40 + 12) \\times 2$ walks left to right, one token at a time, with an operator stack holding what cannot yet be printed: output 40; push the plus, held open because the open parenthesis sits beneath it; output 12; the closing parenthesis pops the plus to the output; output 2; and the multiply, meeting an empty stack, rides to the end. The output reads 40 12 + 2 × — the operator riding after its operands, and no parenthesis anywhere in the string, because the order now carries the structure. The second fare needs no yard walk to make its point: $40 + 12 \\times 2$ converts to 40 12 2 × + because the multiply’s higher tier promotes it out first.',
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
    text: 'The evaluation walks re-run on the operand stack, one pass each. The first: 40 12 + 2 × pushes 40, pushes 12; the plus pops 12 and 40 and pushes 52; push 2; the multiply pops 2 and 52 and pushes 104 — the fare 104. The second: 40 12 2 × + pushes 40, 12 and 2; the multiply pops 2 and 12 and pushes 24; the plus pops 24 and 40 and pushes 64 — the fare 64, with the precedence baked into the order, exactly the override the parentheses performed in the first fare. The prefix form completes the family — × + 40 12 2, the operator riding before its operands — and the single-scan census prices the whole craft: one pass, $O(n)$, each token touched once, because the stack’s discipline removes the re-scan.',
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
    caption: 'The structure family priced on one plate. The array sells the stride and charges the ripple; the linked list sells the edit and charges the walk; the stack and the queue price every end-touching verb at O(1) by never touching the middle. Each panel carries its witnesses — berth 37, the 67 shifts at berth 5 of 72, the two re-couplings, the 4-hop walk to C5, the top plate t3 with its one open end, the ring’s front and rear with the wrap that closes the row into a circle.',
    svg: ds4RFamilyPlateSvg(),
  },

  {
    kind: 'para',
    text: 'And so the four structures stand on one plate, as the chapter promised at its opening. The array sells the stride and charges the ripple; the coupling sells the edit and charges the walk; and the discipline structures — the stack with its one open end, the queue with its two — price every end-touching verb at $O(1)$ by never touching the middle. The unit’s honesty is that this is a trade, not a miracle: ask the stack for its middle and it has no answer, and ask the ring for the k-th rider and it walks. What remains is the craft census — how the examination actually tests this unit, how a week of consolidation should be spent, and the door into chapter 5.',
  },
]
