import type { Lesson } from '../../src/data/library/types'
/* Seat 4.1 — “The Stack: LIFO, PUSH and POP”. Part A: the dispenser builder
   ds41DispenserSvg() (the buffet coach’s spring-loaded dispenser drawn as the
   stack it is: six cells, four thalis loaded, the top index marked, the push
   landing on the top, the peek reading thali-4 without removing, the pop
   serving thali-4 first, the spring base at the foot) + the FIRST third of
   the lesson — the discipline named (one open end, LIFO, the plate walk of
   Illustration 1) and the operation census opened (the four verbs priced on
   one index; pins A01, A02, A03 carried; the two refusals bridged forward). */

/* ------------------------------------------------------------------ */
/* THE DISPENSER — the buffet coach’s steel column drawn as a stack:   */
/* six cells (capacity 6), thali-1 … thali-4 loaded, cells 5 and 6 free */
/* and dashed; the amber top index marked in the gutter and closed by  */
/* a dashed boundary line; push entering the open end, peek reading    */
/* thali-4 through the wall without removing it, pop leaving with     */
/* thali-4; the spring base at the foot as the underflow witness; the  */
/* one-index-state panel (top = 4 after four pushes, top = 2 after     */
/* two pops, capacity 6), the plate-walk trace panel and the four-verb */
/* census pills — every value pinned (A01–A05).                        */
/* ------------------------------------------------------------------ */
function ds41DispenserSvg(): string {
  const W = 1000
  const H = 452
  const cellH = 34
  const cellTop = (i: number) => 316 - i * cellH
  const cellMid = (i: number) => cellTop(i) + cellH / 2

  let plates = ''
  for (let i = 1; i <= 4; i++) {
    const y = cellTop(i) + 4
    const top = i === 4
    plates +=
      '<rect x="134" y="' + y + '" width="112" height="26" rx="6" fill="' + (top ? '#d97706' : '#2563eb') + '"/>' +
      '<text x="190" y="' + (y + 17) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">thali-' + i + '</text>'
  }

  let frees = ''
  for (let i = 5; i <= 6; i++) {
    frees +=
      '<rect x="134" y="' + (cellTop(i) + 4) + '" width="112" height="26" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
      '<text x="190" y="' + (cellTop(i) + 21) + '" text-anchor="middle" font-size="12" fill="#94a3b8">free</text>'
  }

  let gutter = ''
  for (let i = 1; i <= 6; i++) {
    if (i === 4) {
      gutter +=
        '<text x="110" y="' + (cellMid(i) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#d97706">4 · top = 4</text>'
    } else {
      gutter +=
        '<text x="110" y="' + (cellMid(i) + 4) + '" text-anchor="end" font-size="12" fill="' + (i >= 5 ? '#94a3b8' : '#64748b') + '">' + i + '</text>'
    }
  }

  const pill = (x: number, y: number, label: string): string => {
    const w = 24 + label.length * 6.8
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="10" fill="#2563eb"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" fill="#ffffff">' + label + '</text>'
    )
  }
  let pills = ''
  let px = 456
  for (const label of ['push(x)', 'pop()', 'peek()', 'isEmpty()']) {
    pills += pill(px, 300, label)
    px += 24 + label.length * 6.8 + 10
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The plate dispenser as a stack: a steel column of six cells with thali-1 through thali-4 loaded, cells five and six free, the top index marked at four, a push arrow landing on the top, a peek arrow reading thali-4 without removing it, a pop arrow serving thali-4 first, and the spring base at the foot as the underflow witness. Side panels state the one-index state: after four pushes top equals four, after two pops top equals two, capacity six; the plate-walk trace; and the four-verb census push, pop, peek and isEmpty." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The plate dispenser as a stack — the top index, the peek, the pop</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Loaded in four pushes — t1, then t2, then t3, then t4; thali-4 rides the top; cells 5 and 6 wait free.</text>' +
    '<line x1="120" y1="104" x2="120" y2="316" stroke="#334155" stroke-width="2"/>' +
    '<line x1="260" y1="104" x2="260" y2="316" stroke="#334155" stroke-width="2"/>' +
    '<line x1="120" y1="316" x2="260" y2="316" stroke="#334155" stroke-width="2"/>' +
    '<path d="M 140 334 L 150 318 L 162 332 L 174 318 L 186 332 L 198 318 L 210 332 L 222 318 L 232 334" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<line x1="134" y1="338" x2="246" y2="338" stroke="#334155" stroke-width="2"/>' +
    '<text x="190" y="356" text-anchor="middle" font-size="12" fill="#64748b">the spring base — the underflow witness:</text>' +
    '<text x="190" y="374" text-anchor="middle" font-size="12" fill="#64748b">pop on the empty dispenser (top = 0) hands the attendant this</text>' +
    gutter +
    plates +
    frees +
    '<line x1="120" y1="180" x2="260" y2="180" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 3"/>' +
    '<line x1="150" y1="100" x2="150" y2="146" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="150,158 144,144 156,144" fill="#2563eb"/>' +
    '<text x="16" y="72" font-size="12.5" font-weight="700" fill="#2563eb">push(x) — lands on the top</text>' +
    '<text x="16" y="90" font-size="12" fill="#2563eb">top ← top + 1 · cell top + 1 takes x</text>' +
    '<line x1="238" y1="182" x2="238" y2="72" stroke="#d97706" stroke-width="2"/>' +
    '<polygon points="238,58 232,72 244,72" fill="#d97706"/>' +
    '<text x="252" y="64" font-size="12.5" font-weight="700" fill="#d97706">pop() — serves thali-4 first</text>' +
    '<text x="252" y="82" font-size="12" fill="#d97706">top ← top − 1</text>' +
    '<line x1="420" y1="197" x2="252" y2="197" stroke="#7c3aed" stroke-width="2"/>' +
    '<polygon points="246,197 260,191 260,203" fill="#7c3aed"/>' +
    '<text x="426" y="162" font-size="12.5" font-weight="700" fill="#7c3aed">peek() — reads thali-4</text>' +
    '<text x="426" y="180" font-size="12" fill="#7c3aed">removes nothing · top stays 4 · length stays 4</text>' +
    '<rect x="440" y="200" width="544" height="128" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="456" y="222" font-size="13" font-weight="700" fill="#1e293b">THE ONE-INDEX STATE</text>' +
    '<text x="456" y="242" font-size="12" fill="#1e293b">after 4 pushes: top = 4 — cells 1..4 hold t1 t2 t3 t4</text>' +
    '<text x="456" y="258" font-size="12" fill="#1e293b">after 2 pops: top = 2 — cells 1..2 hold t1 t2</text>' +
    '<text x="456" y="274" font-size="12" fill="#1e293b">capacity 6: four thalis loaded, two cells free</text>' +
    '<text x="456" y="290" font-size="12" fill="#334155">peek changes nothing: top stays 4, length stays 4</text>' +
    pills +
    '<rect x="440" y="340" width="544" height="88" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="456" y="362" font-size="13" font-weight="700" fill="#1e293b">THE PLATE WALK — THE TRACE</text>' +
    '<text x="456" y="382" font-size="12" fill="#1e293b">push t1 t2 t3 t4 — top climbs 1, 2, 3, 4</text>' +
    '<text x="456" y="400" font-size="12" fill="#1e293b">pop four serves t4 t3 t2 t1 — the pushed order reversed</text>' +
    '<text x="456" y="418" font-size="12" fill="#334155">the last-in plate serves first — LIFO, the whole contract</text>' +
    '</svg>'
  )
}

export const blocks41a: Block[] = [
  { kind: 'heading', text: 'The rule gets a name — one open end' },

  {
    kind: 'para',
    text: 'Unit 3 closed with two structures and one cost table. Take one breath — a new door is opening. Chapter 2 poured the array. That was the contiguous coach — seventy-two berths, and any berth readable in one computed stride: berth 37 at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$. But rearrangement cost a ripple: sixty-seven shifts to seat a late booking at berth 5 of a full coach. Chapter 3 uncoupled the record from the address. It gave the railway the linked rake — the two-write insert, the walking read. Then Unit 3’s review stood at its signed door and named what was coming: the first structures in this book whose power is not a layout at all. Their power is a rule. This chapter walks through that door, and the stack walks first.',
  },

  {
    kind: 'para',
    text: 'The rule is an old friend. It has been standing on the platform since chapter 1 — what chapter 1 lacked was the machinery to build it. Lesson 1.2 walked three contracts in the wild. Can you name them? The buffet coach’s plate dispenser, the tea stall’s line, and the guard’s manifest. The dispenser was the most disciplined of the three. It carried four verbs — push(x), pop(), peek() and isEmpty() — and every one of them acted at a single place, the **top**. Lesson 1.2 ended on a promise: an implementer may keep the dispenser with berths, with coupled pages, or with a spring and a column of steel. Chapter 4 prices those doors. This lesson keeps the promise. The plate dispenser returns as a real structure with two priced implementations. And the last-in-first-out behaviour chapter 1 observed as a curiosity of steel? That becomes the entire engineering argument. From here on, the rule does the work.',
  },

  {
    kind: 'para',
    text: 'Now define the structure precisely. The definition is one sentence long, so hold onto it. A **stack** is a linear collection in which all insertion and all removal happen at one end — the top — so that the element removed is always the element most recently inserted: last in, first out, the **LIFO** law. In five-year-old words: the last plate you put in is the first plate you take out. Nothing else is promised. The stack does not reach its middle. It does not read its bottom. It does not search. Nothing enters or leaves except across the top. Chapter 1 named that behaviour a contract. This chapter builds the machinery that keeps it — and the machinery is almost embarrassingly small. On the array door, the whole dynamic state of a stack is one integer. One!',
  },

  {
    kind: 'terms',
    items: [
      { term: 'stack', def: 'A line of things with exactly one open end. Every push and every pop works at the top, so the plate you put in last is always the plate served first — the plate dispenser made a structure.' },
      { term: 'top', def: 'The one open end of the stack. On the array door it is also the name of the index that counts the stored elements: the stored thalis are exactly cells 1 through top.' },
      { term: 'push(x)', def: 'The insert verb: make x the new top. On the array door, top ← top + 1, and the newly opened cell takes x.' },
      { term: 'pop()', def: 'The delete verb: take off the top element and hand it back. On the array door, read cells[top], then top ← top − 1.' },
      { term: 'peek()', def: 'The read verb: report the top element without taking it off — the honest way to ask who is next.' },
      { term: 'isEmpty()', def: 'The test the other verbs lean on. It is true exactly when the stack holds nothing — on the array door, top = 0.' },
      { term: 'LIFO (last in, first out)', def: 'The stack’s behavioural law: the served order is always the pushed order reversed, because only the top can ever be reached.' },
      { term: 'capacity', def: 'The fixed number of cells the array door is built with — this lesson’s six-cell dispenser. It is the ceiling the push verb must respect.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the stack — one open end',
    text: 'Four verbs, one address. push(x) makes x the new top and touches nothing deeper; pop() removes and returns the top; peek() reads the top without removing it; isEmpty() is true exactly when nothing is stored. In five-year-old words: the stack promises how it will behave — the last one in is the first one out — and it says nothing at all about how it is built inside. The contract says not one word about cells, springs, couplings or addresses. It is a promise about behaviour, and any machinery that keeps the promise is a stack. Chapter 1 priced this contract on steel. This lesson builds it twice: once on chapter 2’s slab, once on chapter 3’s couplings. The punchline is that the two builds behave identically. Why? Because the power was never in the layout. It is in the rule. Hold onto that line — the whole chapter hangs on it.',
  },

  {
    kind: 'para',
    text: 'Notice what the stack threw away, because the throwing-away is the entire design. Lesson 1.2’s List contract carried five verbs — access, length, search, insert, delete — and left both ends open. Chapters 2 and 3 spent two whole chapters pricing that freedom. It was expensive on every door: the slab shifts to insert, the rake walks to read. The stack’s designers asked a different question. What if a structure simply refused to touch anywhere but one end? The refusal looks like a loss — until you price it. Chapter 2’s insert ripple existed because an insert at berth 5 had to make room among the records behind it. At an open end, room never needs making. The new record lands beyond the last one, and nothing behind it moves. That is the whole trick. Really. So the discipline is not a limitation on the array’s power. It is a fence around exactly the part of that power nobody wanted to pay for. A fence that small is a gift.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the plate dispenser',
    steps: [
      'Take the buffet coach’s dispenser empty before the 8:05 service. isEmpty reports true. top = 0. And no thali is reachable. Empty means empty — not even a peek has anything to report.',
      'So, the attendant loads four: push(t1), push(t2), push(t3), push(t4). Each lands on the current top, so the column reads t1 at the bottom, then t2, then t3, with t4 on top; top = 4.',
      'Now, peek first: peek() reports thali-4 — and removes nothing. Top stays 4. The length still reads 4.',
      'Then serve: pop() hands thali-4, pop() hands thali-3, pop() hands thali-2, pop() hands thali-1 — four pops. And after each one, top steps down: 3, then 2, then 1, then 0.',
      'Check the two orders against each other: pushed t1 t2 t3 t4 — served t4 t3 t2 t1. The served order is exactly the pushed order reversed. Do you see it?',
      'Hence the law chapter 1 saw on steel now stands witnessed on a real structure: last in, first out. And after the fourth pop, isEmpty reports true again — top = 0, and the column is empty.',
    ],
    answer: 'The pops serve t4, then t3, then t2, then t1 — the pushed order reversed: LIFO, witnessed operation by operation.',
  },

  {
    kind: 'figure',
    caption: 'The plate dispenser as a stack: six cells, thali-1 through thali-4 loaded, and cells 5 and 6 free. The top index is marked at 4 and closed by the dashed boundary. push lands on the top, peek reads thali-4 without removing it, and pop serves thali-4 first; the spring base sits at the foot — the underflow witness. The panels pin the one-index state (top = 4 after four pushes, top = 2 after two pops, capacity 6), the plate-walk trace, and the four-verb census.',
    svg: ds41DispenserSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure the way chapter 2 taught you: state first, machinery second. The state is the amber gutter: top = 4. Everything the system knows about the dispenser is that one integer plus the cells themselves. The four loaded thalis are cells 1 through 4. The free cells 5 and 6 are simply cells the index has not reached yet. And the dashed amber line is not a physical object at all. It is just where the index says the column ends. Watch the arrows next. Can you find all three? The peek arrow stops at the plate and takes nothing. The pop arrow is the only one that leaves with steel. And the spring at the foot is not decoration. It is the machine’s honest refusal — the part that has nothing to give when a pop arrives at an empty column.',
  },

  {
    kind: 'table',
    caption: 'The plate walk as a state trace — the dispenser’s full contents, the top index, and the length after every operation. The peek row changes nothing. The four pops step top down 4 → 3 → 2 → 1 → 0. Watch the top column climb, then fall.',
    head: ['Step', 'Operation', 'The dispenser after (bottom → top)', 'top', 'Length'],
    rows: [
      ['0', '— the start', '(empty)', '0', '0'],
      ['1', 'push(t1)', 't1', '1', '1'],
      ['2', 'push(t2)', 't1 · t2', '2', '2'],
      ['3', 'push(t3)', 't1 · t2 · t3', '3', '3'],
      ['4', 'push(t4)', 't1 · t2 · t3 · t4', '4', '4'],
      ['5', 'peek() — reads thali-4', 't1 · t2 · t3 · t4 — nothing removed', '4', '4'],
      ['6', 'pop() — serves t4', 't1 · t2 · t3', '3', '3'],
      ['7', 'pop() — serves t3', 't1 · t2', '2', '2'],
      ['8', 'pop() — serves t2', 't1', '1', '1'],
      ['9', 'pop() — serves t1', '(empty)', '0', '0'],
    ],
  },

  {
    kind: 'para',
    text: 'Which column is worth staring at? The top column — because on the array door it is the whole implementation. After the four pushes, top = 4. After two pops, top = 2. And notice: no verb ever asks anything of the world except that index and the one cell it names. The length is not even a verb in the contract. It is top itself, readable at no charge. Why? Because in this convention the stored elements are exactly cells 1 through top, and nothing else counts. Chapter 2 needed a ledger of offsets to say where a record was. The stack says it in one integer. One number, the whole stack. This is the smallest dynamic state any structure in this book will ever carry. And it is fair to ask: what can such a small state possibly buy? The next two sections answer: speed at every verb, and reversal for free.',
  },

  {
    kind: 'para',
    text: 'The peek gets its own paragraph, because examinations love to blur this verb. peek() reads the top — thali-4, when top = 4 — and removes nothing. The top index does not move. The length does not change. The dispenser after the peek is cell-for-cell the dispenser before it. How can you prove nothing was taken? Pop the same dispenser. thali-4 is still the plate served — that pop is the proof. A peek that removed would be a pop wearing a different name. A peek that read deeper would break the one-open-end law. The honest peek is exactly one read of exactly one cell. When an exercise asks what changed after a peek, the answer is always the same: nothing.',
  },

  { kind: 'heading', text: 'The verb census — four verbs and two refusals' },

  {
    kind: 'para',
    text: 'Now build the machinery. A census is just a careful count — and we are about to count what each verb costs. The array door is chapter 2’s slab cut down to the dispenser’s size: a block of six cells, cells[1..6], each able to hold one thali’s record. Plus one integer, top — the index of the topmost stored cell. The convention is pinned once and used everywhere. Ready? Say it with me: the stored elements are exactly cells[1..top]. top = 0 means empty. top = 6 means full, because the six-cell dispenser has no cell 7. On this door the four verbs are four tiny pieces of code. It is worth printing them together, because their shared smallness is the point.',
  },

  {
    kind: 'algorithm',
    title: 'The array dispenser — the four verbs on one index',
    lines: [
      { code: 'PUSH(S, x)', note: 'make x the new top' },
      { code: '  if S.top = S.capacity then refuse — overflow', note: 'the guard: top = 6 on the six-cell dispenser' },
      { code: '  S.top ← S.top + 1', note: 'the index moves first and opens the cell' },
      { code: '  S.cells[S.top] ← x', note: 'one write, in the cell just opened' },
      { code: 'POP(S)', note: 'serve the top' },
      { code: '  if S.top = 0 then refuse — underflow', note: 'the guard: the pop must not read below cell 1' },
      { code: '  y ← S.cells[S.top]', note: 'the read happens while the index still names the cell' },
      { code: '  S.top ← S.top − 1' },
      { code: '  return y' },
      { code: 'PEEK(S)', note: 'read the top, remove nothing' },
      { code: '  if S.top = 0 then refuse' },
      { code: '  return S.cells[S.top]', note: 'no decrement anywhere: top and the length stay put' },
      { code: 'ISEMPTY(S)', note: 'the test the verbs lean on' },
      { code: '  return S.top = 0' },
    ],
    note: 'Every verb is a guard, at most one read, at most one write, at most one index move — the census this section keeps proving.',
  },

  {
    kind: 'para',
    text: 'Walk the code once, verb by verb. Read the lines out loud — there are almost none. push(t5) on top = 4 is two machine steps. First, top ← top + 1 moves the index to 5. Then cells[5] ← t5 writes the new thali into the cell the index just opened. Nothing else in the block is touched. pop() is three steps: the guard, one read of cells[top], and top ← top − 1. peek() is the guard and one read, with no decrement anywhere — that is the code behind the paragraph above. Now one honesty, because it surprises everyone the first time. After a pop, the cell below the new top still physically holds the served thali’s record. The label sits there like a nameplate on an empty room. Is that a bug? No. The stack is defined by the index — the stored elements are exactly cells[1..top]. So the cell at top + 1 is dead storage until the next push overwrites it. The pop is correct to leave the nameplate behind.',
  },

  {
    kind: 'para',
    text: 'One paragraph of machine view, in the spirit of the ground texts — because the array door is a real object in memory. The six cells sit contiguously. Cell k sits one fixed record-size stride from cell k − 1. That is the same address arithmetic chapter 2 poured for the berth slab, where the 4-byte record put berth 37 at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$. So cells[top] is one computed stride from the base, and the top index rides in a register — the machine’s fastest pocket, always in hand. The discipline even collects a locality bonus. (The systems ground text would be the first to claim it.) Every verb touches the top. The top is one or two cells. Those cells are therefore the hottest bytes in the structure. The machine’s cache keeps the working end of a stack warm — without ever being asked.',
  },

  {
    kind: 'para',
    text: 'Two honest refusals remain. They are the boundary of the whole design. First question: what happens when a push arrives and top = 6 — all six cells full, no room for a seventh thali? Second question: what happens when a pop arrives and top = 0 — the column empty, the spring with nothing left to raise? These are the **overflow** and the **underflow**. They are the fixed capacity and the empty base made visible. Each one gets a witness in the paragraphs ahead. The discipline chapter insists on them, and here is why: this is exactly where beginners’ stacks die. An unguarded pop at top = 0 reads below the cells — memory that belongs to somebody else. The refusal is the only honest answer. We meet both refusals face to face now.',
  },
]

/* Seat 4.1 — “The Stack: LIFO, PUSH and POP”. Part B: the siding builder
   ds41SidingReversalSvg() (the maintenance rake M1 M2 M3 M4 pushed onto the
   dead-end siding and popped back out reversed — 8 moves, one open end) + the
   MIDDLE third of the lesson — the two refusals (the 6-plate overflow, the
   spring-base underflow; A04, A05), the O(1) census on both doors (A06) and
   the siding reversal as the first application (A07, Illustration 2). */

/* ------------------------------------------------------------------ */
/* THE SIDING REVERSAL — the arrival road (M1 M2 M3 M4, M1 at the     */
/* switch), the dead-end siding drawn as a horizontal stack track      */
/* (buffer stop the closed end, M4 the top at the open end, slot      */
/* labels naming each push and pop), the one-open-end door (push in,   */
/* pop out, the same door), the departure road (M4 M3 M2 M1) and the   */
/* move census strip: 4 pushes + 4 pops = 8 moves on 4 coaches.      */
/* ------------------------------------------------------------------ */
function ds41SidingReversalSvg(): string {
  const coach = (x: number, y: number, w: number, h: number, label: string, top: boolean): string =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (top ? '#d97706' : '#2563eb') + '"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + label + '</text>'

  let arrival = ''
  const arrX = [128, 200, 272, 344]
  for (let i = 0; i < 4; i++) {
    arrival += coach(arrX[i], 78, 64, 36, 'M' + (i + 1), false)
    if (i < 3) {
      arrival += '<line x1="' + (arrX[i] + 64) + '" y1="96" x2="' + arrX[i + 1] + '" y2="96" stroke="#64748b" stroke-width="1.5"/>'
    }
  }

  let siding = ''
  const slots: Array<{ x: number; label: string }> = [
    { x: 132, label: 'M4 · the top' },
    { x: 268, label: 'M3' },
    { x: 404, label: 'M2' },
    { x: 540, label: 'M1' },
  ]
  siding += '<line x1="124" y1="154" x2="700" y2="154" stroke="#94a3b8" stroke-width="1.5"/>'
  siding += '<line x1="124" y1="190" x2="700" y2="190" stroke="#94a3b8" stroke-width="1.5"/>'
  for (let i = 0; i < 4; i++) {
    siding += coach(slots[i].x, 158, 128, 28, slots[i].label, i === 0)
  }

  let departure = ''
  const depCoaches: Array<{ label: string; top: boolean }> = [
    { label: 'M4', top: true },
    { label: 'M3', top: false },
    { label: 'M2', top: false },
    { label: 'M1', top: false },
  ]
  for (let i = 0; i < 4; i++) {
    const x = 156 + i * 72
    departure += coach(x, 292, 64, 36, depCoaches[i].label, depCoaches[i].top)
    if (i < 3) {
      departure += '<line x1="' + (x + 64) + '" y1="310" x2="' + (x + 72) + '" y2="310" stroke="#64748b" stroke-width="1.5"/>'
    }
  }

  return (
    '<svg viewBox="0 0 1000 400" role="img" aria-label="The siding reversal: the maintenance rake arrives as M1 M2 M3 M4 with M1 first at the switch; the dead-end siding is drawn as a stack track with the buffer stop as the closed end, M1 deepest and M4 the top at the open end; each slot names its push and its pop; the one open end is the same door for pushes in and pops out; the departure road carries M4 M3 M2 M1 away, reversed; the move census strip counts 4 pushes plus 4 pops equals 8 moves on 4 coaches." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The siding reversal — a dead-end siding is a stack: one open end</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The maintenance rake M1 M2 M3 M4, pushed into the siding one coach at a time and popped back out — reversed in 8 moves.</text>' +
    '<text x="128" y="64" font-size="13" font-weight="700" fill="#1e293b">THE ARRIVAL ROAD — as delivered</text>' +
    '<text x="560" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE SIDING — the dead-end stack</text>' +
    arrival +
    '<text x="128" y="134" font-size="12" fill="#64748b">M1 reaches the switch first — the shunter feeds the coaches through one at a time</text>' +
    '<line x1="128" y1="116" x2="128" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    siding +
    '<rect x="702" y="148" width="8" height="48" fill="#334155"/>' +
    '<text x="704" y="236" text-anchor="end" font-size="12" fill="#64748b">the buffer stop — the closed end; nothing exits past M1</text>' +
    '<text x="196" y="210" text-anchor="middle" font-size="12" fill="#334155">push 4 · pop 5 — open end</text>' +
    '<text x="332" y="210" text-anchor="middle" font-size="12" fill="#334155">push 3 · pop 6</text>' +
    '<text x="468" y="210" text-anchor="middle" font-size="12" fill="#334155">push 2 · pop 7</text>' +
    '<text x="604" y="210" text-anchor="middle" font-size="12" fill="#334155">push 1 · pop 8 — the deepest</text>' +
    '<line x1="44" y1="138" x2="118" y2="172" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="118,172 104,166 108,178" fill="#2563eb"/>' +
    '<text x="16" y="128" font-size="12" font-weight="700" fill="#2563eb">push — in</text>' +
    '<line x1="118" y1="178" x2="60" y2="236" stroke="#d97706" stroke-width="2"/>' +
    '<polygon points="60,236 70,222 80,232" fill="#d97706"/>' +
    '<text x="16" y="190" font-size="12" font-weight="700" fill="#d97706">pop — out</text>' +
    '<text x="16" y="258" font-size="12" fill="#334155">the one open end —</text>' +
    '<text x="16" y="276" font-size="12" fill="#334155">in and out, one door</text>' +
    departure +
    '<text x="156" y="282" font-size="13" font-weight="700" fill="#1e293b">THE DEPARTURE ROAD — as released</text>' +
    '<text x="156" y="350" font-size="12" fill="#64748b">M4 leads away — the released order is the arrival order reversed</text>' +
    '<rect x="540" y="344" width="444" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="556" y="364" font-size="12.5" font-weight="700" fill="#1e293b">THE MOVE CENSUS — 8 moves on 4 coaches</text>' +
    '<text x="556" y="382" font-size="12" fill="#334155">4 pushes + 4 pops — a stack reverses any sequence in n + n moves</text>' +
    '</svg>'
  )
}

export const blocks41b: Block[] = [
  {
    kind: 'para',
    text: 'The array door inherits one thing from chapter 2, and it cannot shed it: a fixed **capacity**, decided at build time. The depot’s dispenser was built with six cells, the same way chapter 2’s coach was poured with seventy-two berths. The number was chosen once, at construction, and never revisited. Everything about the stack’s speed flows from that fixed block of cells. Everything about its refusals flows from it too. Think about it. A structure that promises $O(1)$ pushes on a slab of finite size must eventually be asked for a cell it does not have. The honest structure says so out loud. Saying no is a feature, not a failure. This section walks both refusals as witnesses. They are the two boundary conditions every push and pop in the field is tested against.',
  },

  {
    kind: 'para',
    text: 'The first witness is the overflow. Load the dispenser from empty: push(t1), push(t2), push(t3), push(t4), push(t5), push(t6). The index climbs 1, 2, 3, 4, 5, 6. Six pushes on six cells: top = 6, capacity = 6, full. Now the attendant reaches for a seventh thali and pushes. The guard fires! The push is refused. top stays 6. Nothing anywhere is overwritten. Nobody crashed, and nothing was lost. The refusal is the whole point. The alternative — letting the push silently spill into whatever bytes sit after cell 6 — is not a stack behaving badly. It is memory corruption wearing a stack’s uniform. The one-step law is worth pinning: the overflow fires exactly when a push arrives while top = capacity. Why? Because the only cell a push may write is cell top + 1, and there is no cell 7.',
  },

  {
    kind: 'table',
    caption: 'The overflow witness as a state trace — six accepted pushes, one refused seventh, and the pop that re-opens the door. The refusal is per attempt. The structure’s answer to a refused push is always the same: serve one, then try again.',
    head: ['Attempt', 'The state before', 'The verdict', 'top after'],
    rows: [
      ['load t1 … t6', 'top climbs 1 through 6 — six pushes', 'accepted — the six cells fill exactly', '6'],
      ['push a 7th thali', 'top = 6 = capacity — no free cell exists', 'refused — overflow', '6'],
      ['pop()', 'thali-6 on the top', 'accepted — t6 is served', '5'],
      ['push the same 7th thali', 'cell 6 is free again', 'accepted — the pop re-opened the door', '6'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table down the verdict column first. One refusal sits between two acceptances. The structure does not refuse the seventh thali forever — it refuses it now. Then read down the index column. The refused push leaves top exactly where the guard found it. The third row is the one to sit with. A single pop moves top from 6 to 5. And the very push that was refused a moment ago becomes lawful. So capacity is a fact about cells, not a verdict about the future. A full stack is one pop away from not being full. That small fact is worth remembering.',
  },

  {
    kind: 'para',
    text: 'The second witness is the underflow — the mirror image. pop() arrives while top = 0. The column is empty. The spring has raised its last thali. The next hand downward meets the spring base itself: the attendant’s fingers on steel. The physical picture is exactly the honest one. The code is the guard: if top = 0, refuse, and never read below cell 1. The danger is not decorative. Cell 0 does not exist in the block. The bytes at the address cells[0] would name belong to whatever the machine keeps beside the dispenser. An unguarded pop at top = 0 reads somebody else’s memory, and then decrements the index into the negatives. The same guard protects peek(), which must also refuse on the empty column — there is no top to read. The underflow is the one-open-end rule facing the wrong way. The structure would rather hand you the spring than lie to you. That is a good friend to have in a machine.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two refusals — the honest bounds',
    text: 'Overflow: a push refused because top = capacity, and the write would land outside the cells — top stays put. Underflow: a pop (or a peek) refused because top = 0, and the read would name a cell that does not exist — the spring base, handed to the attendant, and nothing read. These are not exceptions bolted onto the contract. They are the contract’s honesty. A fixed-capacity structure must say no sometimes. And a structure that serves anyway — by overwriting cell 6’s neighbour or reading below cell 1 — is not a lenient stack. It is a corrupt one. Every push and pop you write from now on carries these two guards. And the standing examination trap is the sequence that forgets one of them.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'overflow', def: 'The refusal a push meets when top = capacity: the only lawful target, cell top + 1, does not exist. It is the six-cell dispenser refusing a seventh thali while top = 6.' },
      { term: 'underflow', def: 'The refusal a pop (or peek) meets when top = 0: there is no top to serve, and reading below cell 1 would take memory that is not the stack’s — the spring base, handed to the attendant.' },
      { term: 'the array door', def: 'The build that keeps the stack in a fixed block of cells with one index: fastest per verb, and honest about its fixed capacity.' },
      { term: 'the linked door', def: 'The build that keeps the stack as a chain of nodes with the top at the head: it grows without a declared capacity, and pays a node per element.' },
    ],
  },

  { kind: 'heading', text: 'The O(1) census — the rule pays' },

  {
    kind: 'para',
    text: 'Now collect the bill. It is the smallest bill in the book. push touches the top and one cell: one index move, one write. pop touches the top and one cell: one read, one index move. peek reads one cell and moves nothing. isEmpty tests one integer. That is the whole census. No verb on the door ever consults a second element. So no verb’s cost can grow with the number of thalis stored. Every verb is $O(1)$ — on a column of six or a column of six thousand. Chapter 2’s insert ripple cannot happen here. That ripple was sixty-seven shifts to seat a record at berth 5 of the full seventy-two-berth coach, $72 - 5 = 67$. Why can it not happen here? One sentence: the ripple was the price of making room in the middle, and at an open end room never needs making. So here is the stack in one line: the array with its one expensive verb amputated by rule.',
  },

  {
    kind: 'para',
    text: 'The same census holds on the linked door — and chapter 3 already wrote the code. Coupling a newcomer directly behind the engine is the head insert. That is exactly a stack push. The new node’s coupling is aimed at the old first node. The head is re-aimed at the new node. Two pointer writes, no walk — because the head is by definition always in hand. Lesson 3.1 named the natural customer of that insert at the time. Can you guess? A stack of dirty plates, a feed of incoming bookings. The stack keeps its top at the head of the chain. The pop is the head delete: the head re-aimed one node along. And the whole stack on this door is one pointer deep of state — the head, aimed at the top node.',
  },

  {
    kind: 'algorithm',
    title: 'The linked door — the same census at the head',
    lines: [
      { code: 'PUSH-LINKED(S, x)', note: 'make x the new top' },
      { code: '  node ← new node · node.data ← x', note: 'claim one node from the free store' },
      { code: '  node.next ← S.head', note: 'write 1 — the newcomer inherits the road' },
      { code: '  S.head ← node', note: 'write 2 — the newcomer becomes the top' },
      { code: 'POP-LINKED(S)', note: 'serve the top' },
      { code: '  if S.head = null then refuse — underflow', note: 'the same guard: an empty chain has no top' },
      { code: '  y ← S.head.data' },
      { code: '  S.head ← S.head.next', note: 'one re-aim: the second node is now the top' },
      { code: '  return y' },
    ],
    note: 'No capacity guard appears on this door — the chain grows until the free store itself is empty, the trade chapter 3 priced and this lesson inherits unchanged.',
  },

  {
    kind: 'para',
    text: 'Read the two listings side by side, and the chapter’s thesis walks off the page. On the array door, push is an index move and a write. On the linked door, push is two pointer writes. Different machinery, identical census. On the array door, pop is a read and an index move. On the linked door, one re-aim. peek and isEmpty have their mirrors too: read the head’s data; test head = null. The four verbs stay $O(1)$ whichever door you build. Why? Because the verbs were designed around a rule — one open end — and not around a layout. That is what an **abstract data type** means, said plainly: the stack is its four verbs. The array and the chain are two builds of the same promise, and nothing in the promise can tell them apart. Two builders, one promise.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) census — every stack verb, both doors',
    text: 'push, pop, peek and isEmpty are each $O(1)$ on the array door and on the linked door alike. The witnesses: push — one index move and one cell write, against two pointer writes at the head; pop — one read and one index move, against one head re-aim; peek — one read, no move; isEmpty — one test, top = 0 against head = null. And the standing contrast: the same array charged $O(n)$ — sixty-seven shifts — for an insert at berth 5. That was the price of making room. An open end never pays it.',
  },

  {
    kind: 'table',
    caption: 'The cost table’s stack rows — every verb costs the same on both doors, each cell carrying its witness, and the contrast row that explains why: the ripple cannot happen at an open end.',
    head: ['Verb', 'The array door', 'The linked door', 'The witness'],
    rows: [
      ['push(x)', '$O(1)$', '$O(1)$', 'top ← top + 1 and one cell write — against two pointer writes at the head'],
      ['pop()', '$O(1)$', '$O(1)$', 'one read and top ← top − 1 — against one head re-aim'],
      ['peek()', '$O(1)$', '$O(1)$', 'one read of cells[top] — against one read of head.data — no move, no write'],
      ['isEmpty()', '$O(1)$', '$O(1)$', 'one test: top = 0 — against head = null'],
      ['the contrast', 'insert at berth 5 of the full coach: 67 shifts, $O(n)$', 'never — the open end never makes room', 'the ripple was the price of room in the middle'],
    ],
  },

  {
    kind: 'para',
    text: 'So which door does the depot build? The trade chapter 3 priced returns unchanged. The array door is the faster door per verb. The cells sit together. The working end stays warm in the machine’s cache. No node is ever claimed. But it was built with six cells, and it will refuse a seventh forever. The linked door grows one node at a time, until the free store itself runs dry. It pays for that freedom with a node and a pointer per thali. A dispenser with a known rush-hour peak belongs on the array door. A bookings feed that grows all day belongs on the linked one. Both choices are honest; they just pay in different coins. So the choice is a capacity question, exactly as it was in chapter 3. And notice what it is not: a behavioural question. Both doors serve the last-in thali first. The power was never in the layout.',
  },

  {
    kind: 'para',
    text: 'One question is now owed an answer. What is a rule this strict actually for? A structure that refuses to reach its own middle had better be good for something. Good news: the stack is good for three things at once. It reverses sequences, because pop hands back the mirror of push. It nests work, because the most recent task begun is the first task that can finish. And it matches pairs, because the most recent opener is the one the next closer must meet. The rest of this lesson walks all three jobs on the valley’s own railway — the siding, the clipboard and the ticket gate. Every one of them is the one-open-end rule doing the only thing it knows how to do.',
  },

  { kind: 'heading', text: 'The first job — the siding reversal' },

  {
    kind: 'para',
    text: 'The maintenance rake arrives at the depot facing the wrong way. The coaches roll in as M1 M2 M3 M4. The works need them out as M4 M3 M2 M1 — same four coaches, the other way around. Lesson 3.2 solved this with pointer craft — the in-place reversal that re-directed four couplings and one head, without touching a siding. But the depot also owns a simpler machine for the same job: a dead-end siding. And a dead-end siding is a stack, just as literally as the buffet dispenser is. Coaches enter at one end only. The buffer stop closes the other end. The coach that entered last is the coach nearest the exit — the first one that can leave. Run the rake through it, and the rake reverses. Nobody does anything clever. The geometry alone does it.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the siding reversal',
    steps: [
      'Take the siding empty and the rake on the arrival road, M1 first at the switch. Nothing is stored. The buffer stop waits down the far end — the same empty as the dispenser’s top = 0.',
      'So, push the coaches through one at a time, in arrival order. push(M1) rolls to the far end. push(M2) couples behind it. push(M3) behind that. push(M4) last of all. The siding now reads M1 M2 M3 M4 from the buffer out, M4 at the open end.',
      'Now, pop the siding out. The first coach out is M4 — the one that went in last. Then M3, then M2, and M1 last of all.',
      'Check the move count: four coaches entered, four left. 4 pushes + 4 pops = 8 moves on 4 coaches. And every move was one coach crossing one door.',
      'Check the release order against the arrival order: arrived M1 M2 M3 M4 — released M4 M3 M2 M1. Reversed, exactly.',
      'Hence the siding did with geometry what lesson 3.2 did with craft: the stack reverses any sequence, because pop always hands back the mirror of push.',
    ],
    answer: 'The siding releases M4, then M3, then M2, then M1 — the arrival order reversed, in 4 pushes + 4 pops = 8 moves.',
  },

  {
    kind: 'figure',
    caption: 'The siding reversal: the arrival road delivers M1 M2 M3 M4, M1 first at the switch. The dead-end siding is drawn as a stack track — M1 deepest at the buffer stop, M4 the top at the open end, and each slot naming its push and its pop. The one open end is the same door in and out. The departure road carries M4 M3 M2 M1 away. The census strip: 4 pushes + 4 pops = 8 moves on 4 coaches.',
    svg: ds41SidingReversalSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure with the siding held sideways. It is the dispenser rotated ninety degrees, and the mapping is exact. The buffer stop is the spring base — the closed end, the thing the structure must never read past. The open end is the top. Every push enters there. Every pop leaves there. And it is the same door, which is the whole point of a dead end. M4 went in last and stands at the door. M1 went in first and sleeps against the buffer. The slot labels carry the trace in miniature. M1’s slot says push 1, pop 8 — first in, last out. M4’s says push 4, pop 5 — last in, first out. And no coach reaches the departure road except across the top slot, exactly as no thali leaves the dispenser except across the top.',
  },

  {
    kind: 'table',
    caption: 'The siding reversal as a state trace — the siding’s contents and its top index after every one of the 8 moves. The trace is Illustration 2 pinned to one axis: the stored column and the index move together. Every move crosses the same open end.',
    head: ['Move', 'Operation', 'The siding after (buffer → open end)', 'top'],
    rows: [
      ['1', 'push(M1) — rolls to the buffer', 'M1', '1'],
      ['2', 'push(M2)', 'M1 · M2', '2'],
      ['3', 'push(M3)', 'M1 · M2 · M3', '3'],
      ['4', 'push(M4)', 'M1 · M2 · M3 · M4', '4'],
      ['5', 'pop() — M4 leaves first', 'M1 · M2 · M3', '3'],
      ['6', 'pop() — M3 leaves', 'M1 · M2', '2'],
      ['7', 'pop() — M2 leaves', 'M1', '1'],
      ['8', 'pop() — M1 leaves last', '(empty)', '0'],
    ],
  },

  {
    kind: 'para',
    text: 'Now state the general law, because four coaches are only a witness and the law is the purchase. Any sequence of n items, run through a stack, comes out reversed. Exactly n pushes and n pops — 2n moves — and each move is one item crossing the one open end. On four coaches that is 8 moves. On a hundred, 200. The rule does not care how long the train is. And the reversal is not a side effect. It is the stack’s identity: pop hands back the mirror of push, because there is no other door. Compare honestly with lesson 3.2’s in-place reversal, because the trade is instructive. The pointer reversal spent 4 re-directions and one head write, zero extra track, and real craft. The siding spends 8 moves and zero craft — and it needs the dead end to stand there at all. The stack delegates the order work to the structure’s rule. That is what buying a discipline means.',
  },

  {
    kind: 'para',
    text: 'The reversal was job one. The remaining two jobs are subtler. In them the stack is not the visible machine — it is the discipline hiding underneath one. The guard’s clipboard turns out to be the shape of every program you have ever run. The ticket gate is the shape of every expression you have ever written. And both reduce to the same four verbs on the same one index — the same little machine, wearing three uniforms.',
  },
]

/* Seat 4.1 — “The Stack: LIFO, PUSH and POP”. Part C: the LAST third — the
   application census II (the guard’s clipboard as the call stack, A08; the
   ticket gate’s bracket matching, A09), the close (the GATE S4 lens, A10;
   the door to 4.2’s FIFO family), the quiz (pinned key [2, 4, 0, 3, 2]) and
   the exercises (7 questions across L1/L2/L3) — plus the two SOLUTION
   builders: ds41TopIndexLadderSvg() (the push/pop arithmetic on one axis)
   and ds41ClipboardSvg() (the call-stack push/pop with the cancellation’s
   reverse unwind). */

/* ------------------------------------------------------------------ */
/* THE TOP-INDEX LADDER (solution figure) — top after each operation   */
/* of the after-state drill: four pushes climb 1, 2, 3, 4; the peek   */
/* holds flat at 4; two pops step down to 3 and 2; a fresh push        */
/* climbs back to 3. The capacity-6 ceiling is the refused overflow    */
/* line, the top = 0 floor the refused underflow line.                 */
/* ------------------------------------------------------------------ */
function ds41TopIndexLadderSvg(): string {
  const W = 820
  const H = 360
  const x0 = 104
  const dx = 84
  const yOf = (t: number) => 292 - t * 36
  const ops: Array<{ label: string; top: number; color: string }> = [
    { label: 'start', top: 0, color: '#64748b' },
    { label: 'push t1', top: 1, color: '#2563eb' },
    { label: 'push t2', top: 2, color: '#2563eb' },
    { label: 'push t3', top: 3, color: '#2563eb' },
    { label: 'push t4', top: 4, color: '#2563eb' },
    { label: 'peek', top: 4, color: '#7c3aed' },
    { label: 'pop', top: 3, color: '#d97706' },
    { label: 'pop', top: 2, color: '#d97706' },
    { label: 'push t5', top: 3, color: '#2563eb' },
  ]

  let grid = ''
  for (let t = 0; t <= 6; t++) {
    const y = yOf(t)
    if (t === 0 || t === 6) continue
    grid += '<line x1="88" y1="' + y + '" x2="792" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>'
    grid += '<text x="80" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + t + '</text>'
  }

  let segs = ''
  for (let i = 0; i < ops.length - 1; i++) {
    segs +=
      '<line x1="' + (x0 + i * dx) + '" y1="' + yOf(ops[i].top) + '" x2="' + (x0 + (i + 1) * dx) +
      '" y2="' + yOf(ops[i + 1].top) + '" stroke="' + ops[i + 1].color + '" stroke-width="2.5"/>'
  }

  let dots = ''
  for (let i = 0; i < ops.length; i++) {
    dots +=
      '<circle cx="' + (x0 + i * dx) + '" cy="' + yOf(ops[i].top) + '" r="4.5" fill="' + ops[i].color + '"/>'
  }

  let labels = ''
  for (let i = 0; i < ops.length; i++) {
    labels +=
      '<text x="' + (x0 + i * dx) + '" y="336" text-anchor="middle" font-size="12" fill="#334155">' + ops[i].label + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The top-index ladder: the value of top after each operation of the after-state drill. Four pushes climb the index 1, 2, 3, 4; the peek holds flat at 4; two pops step down to 3 and 2; a fresh push of t5 climbs back to 3. The capacity-6 line at the top is the refused overflow boundary, and the top = 0 line at the bottom is the refused underflow boundary." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The top-index ladder — one index, every move</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The after-state drill: four pushes, a peek, two pops, one fresh push — top after each operation.</text>' +
    '<line x1="88" y1="76" x2="792" y2="76" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="6 4"/>' +
    '<text x="96" y="68" font-size="12" fill="#dc2626">capacity 6 — a push at top = 6 is refused · the overflow line</text>' +
    '<text x="796" y="68" text-anchor="end" font-size="12" fill="#64748b">the climb: push · the flat: peek · the steps down: pop</text>' +
    grid +
    '<line x1="88" y1="292" x2="792" y2="292" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<text x="80" y="296" text-anchor="end" font-size="12" fill="#64748b">0</text>' +
    '<text x="80" y="80" text-anchor="end" font-size="12" fill="#dc2626">6</text>' +
    '<text x="96" y="312" font-size="12" fill="#dc2626">top = 0 — a pop at top = 0 is refused · the underflow line</text>' +
    segs +
    dots +
    labels +
    '<text x="432" y="140" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 4</text>' +
    '<text x="482" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">peek — no move</text>' +
    '<text x="684" y="236" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 2</text>' +
    '<text x="768" y="172" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 3</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CLIPBOARD PLATE (solution figure) — the guard’s board drawn as  */
/* the call stack: three check slips (c1 the halt, c2 the junction,    */
/* c3 the terminus) clipped one above another, only the top writable  */
/* at the clip; the outbound pushes numbered 1–3 on the left; the      */
/* cancelled return closed at the depot, numbered 4–6, top-first in   */
/* reverse on the right; the mapping strip at the foot.               */
/* ------------------------------------------------------------------ */
function ds41ClipboardSvg(): string {
  const badge = (cx: number, cy: number, n: number, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + n + '</text>'

  const leftRows: Array<{ n: number; label: string }> = [
    { n: 3, label: 'the terminus — catering' },
    { n: 2, label: 'the junction — tickets' },
    { n: 1, label: 'the halt — platform lamps' },
  ]
  const rightRows: Array<{ n: number; label: string }> = [
    { n: 4, label: '4 · closes c3 first' },
    { n: 5, label: '5 · then c2' },
    { n: 6, label: '6 · c1 last' },
  ]
  const slipYs = [112, 164, 216]

  let left = ''
  for (let i = 0; i < 3; i++) {
    const y = slipYs[i] + 20
    left += '<text x="216" y="' + y + '" text-anchor="end" font-size="12" fill="#1e293b">' + leftRows[i].label + '</text>'
    left += badge(232, y - 4, leftRows[i].n, '#2563eb')
    left += '<line x1="243" y1="' + (y - 4) + '" x2="306" y2="' + (y - 4) + '" stroke="#2563eb" stroke-width="2"/>'
    left += '<polygon points="' + (314 + i * 0) + ',' + (y - 4) + ' 302,' + (y - 8) + ' 302,' + y + '" fill="#2563eb"/>'
  }

  let right = ''
  for (let i = 0; i < 3; i++) {
    const y = slipYs[i] + 20
    right += '<line x1="524" y1="' + (y - 4) + '" x2="569" y2="' + (y - 4) + '" stroke="#d97706" stroke-width="2"/>'
    right += '<polygon points="577,' + (y - 4) + ' 565,' + (y - 8) + ' 565,' + y + '" fill="#d97706"/>'
    right += badge(588, y - 4, rightRows[i].n, '#d97706')
    right += '<text x="600" y="' + y + '" font-size="12" fill="#1e293b">' + rightRows[i].label + '</text>'
  }

  const slips: Array<{ y: number; fill: string; text: string }> = [
    { y: 112, fill: '#d97706', text: 'check c3 — the terminus' },
    { y: 164, fill: '#2563eb', text: 'check c2 — the junction' },
    { y: 216, fill: '#2563eb', text: 'check c1 — the halt' },
  ]
  let board = ''
  for (const s of slips) {
    board +=
      '<rect x="316" y="' + s.y + '" width="208" height="40" rx="6" fill="' + s.fill + '"/>' +
      '<text x="420" y="' + (s.y + 24) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + s.text + '</text>'
  }

  return (
    '<svg viewBox="0 0 840 400" role="img" aria-label="The guard’s clipboard as a call stack: a board with a clip at the top holding three check slips — c1 at the halt pushed first at the bottom, c2 at the junction, c3 at the terminus on top, only the top slip writable at the clip; the outbound pushes numbered 1 to 3 on the left; the cancelled return closed at the depot, numbered 4 to 6, top-first in reverse on the right; the mapping strip at the foot names each slip a frame, the clip the stack top, and the cancelled return the exception that unwinds the frames innermost-first." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The guard’s clipboard — a call stack on a board</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three checks pushed on the up-valley run; the cancelled return closes them at the depot — top first, in reverse.</text>' +
    '<text x="420" y="66" text-anchor="middle" font-size="12" fill="#334155">the clip — the top: only the top slip is writable</text>' +
    '<rect x="384" y="76" width="72" height="20" rx="5" fill="#334155"/>' +
    '<text x="420" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">the clip</text>' +
    '<rect x="300" y="92" width="240" height="250" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>' +
    board +
    '<text x="420" y="290" text-anchor="middle" font-size="12" fill="#94a3b8">the board below — the closed end</text>' +
    '<text x="420" y="316" text-anchor="middle" font-size="12" fill="#64748b">three slips clipped — the stack’s length</text>' +
    '<text x="16" y="90" font-size="12.5" font-weight="700" fill="#1e293b">THE OUTBOUND — three pushes</text>' +
    left +
    '<text x="596" y="90" font-size="12.5" font-weight="700" fill="#1e293b">THE DEPOT — the cancelled return</text>' +
    right +
    '<rect x="16" y="352" width="808" height="40" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="372" font-size="12.5" fill="#1e293b">each slip is one frame · the clip is the stack top · a call pushes a frame, a return pops one</text>' +
    '<text x="32" y="388" font-size="12" fill="#334155">the cancelled return is the exception: the frames unwind top-first, in reverse — the LIFO discipline the machine shares</text>' +
    '</svg>'
  )
}

export const blocks41c: Block[] = [
  { kind: 'heading', text: 'The second and third jobs — the clipboard and the gate' },

  {
    kind: 'para',
    text: 'The second job of the discipline is the subtlest — and the guard of the 8:05 has been doing it all book long without our naming it. Ride the up-valley service with the guard. Watch the clipboard. At each station the day’s work adds one set of checks. The halt adds the platform lamp count. The junction adds the ticket reconciliation. The terminus adds the catering stock. Each set is clipped on as a single slip, on top of whatever is already there. That is a push, three times over — three stations, three pushes. By the time the guard steps off at the terminus, the clipboard reads c1, then c2, then c3 from the board out, top = 3. And only the top slip — the terminus catering count — is writable. Why? Because the clip holds the rest of the column down.',
  },

  {
    kind: 'para',
    text: 'The return service pops. It passes the stations in reverse — the terminus first. At each one the guard lifts the top slip, completes it, files it, and the next slip becomes the top. The checks close c3 first, then c2, then c1 — the exact reverse of the boarding order. And no other order is even reachable, because the clip below the top cannot be written until the top is lifted. Now the cancellation witness. One evening the mid-journey return leg is cancelled — the guard rides the last stretch home by road — and the checks must be closed at the depot in one sitting. The only lawful order there is still top-first: c3, then c2, then c1. The discipline does not care why the **unwind** starts. It only knows one end. A rule with one door never asks which door to use. Interrupt the journey anywhere, and the clipboard hands its work back in exactly the reverse of the order it took it on.',
  },

  {
    kind: 'para',
    text: 'Say the mapping plainly, because it is not an analogy. It is an identity — and it is the most important paragraph in this lesson. In every program you have ever run, each function call is a push. The machine clips one **frame** onto a stack — the **call stack**. A frame is the record of where to return and what the call was working on. Each return is a pop: the frame is lifted, the work filed, and the caller’s frame becomes the top again. The clip is the stack pointer — the machine’s name for its top index. Nesting forces this shape and no other. A called function must finish before its caller resumes. So the most recent call begun is always the first call that can complete — the innermost frame is always the next one that may lawfully leave. Recursion is nothing but this discipline repeated, one frame per level of the recursion. And an exception is the cancelled return leg. When something goes wrong mid-journey, the machine unwinds the frames innermost-first, top-first, in reverse — however the plan intended to end. Count the guard’s evening: six moves. Three pushes on the outbound, three pops at the depot, the pushed order served back mirrored.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'call stack', def: 'The stack a program runs on: each function call pushes a frame, each return pops one, and the innermost call is always the first that can complete. The guard’s clipboard is this, on a board.' },
      { term: 'frame', def: 'The record one running call keeps — where to return, what it was working on. On the clipboard: one slip, writable only while it is the top.' },
      { term: 'unwind', def: 'Popping a stack of frames because the plan is over. A return unwinds one frame; an exception, like the cancelled return leg, unwinds them all top-first in reverse.' },
      { term: 'bracket matching', def: 'The ticket gate’s discipline: every opener is pushed, every closer must match the popped opener, and the ticket is accepted only if the gate ends empty.' },
    ],
  },

  {
    kind: 'para',
    text: 'The third job wears a uniform — and it is the one this chapter returns to in lesson 4.3. The fare tickets carry tokens in two families: openers, ( [ { , and closers, ) ] } . A ticket is well formed only if every opener is closed by the right closer in the right place. ( [ { } ] ) is well formed. ( [ ) ] is not. Neither is ( ( ). You can check each one with a finger. The gate’s rule is pure stack, and the job has a name: **bracket matching**. Every opener is pushed as it is read. Every closer must be matched against the popped opener — lift the top of the gate’s stack, and the opener that comes up must be the one the closer pairs with. Why a stack, and not a counter? Because the most recent unclosed opener must be the next one closed. When ) arrives, the opener it must satisfy is the most recent ( still open — the one nearest the top. Nesting is a stack shape in symbols, exactly as it was in calls.',
  },

  {
    kind: 'algorithm',
    title: 'The ticket gate — bracket matching on one stack',
    lines: [
      { code: 'THE GATE — read the ticket left to right:', note: 'one pass, one token at a time' },
      { code: '  for each symbol s in the ticket' },
      { code: '    if s is an opener ( [ { :', note: 'the opener family' },
      { code: '      PUSH(gate, s)', note: 'openers pile up, unclosed' },
      { code: '    else:  // s is a closer ) ] }' },
      { code: '      if ISEMPTY(gate) then refuse — a closer at an empty gate', note: 'the underflow, wearing brackets' },
      { code: '      o ← POP(gate)', note: 'the most recent unclosed opener' },
      { code: '      if o does not pair with s then refuse — the mismatch', note: ') pairs with ( , ] with [ , } with { ' },
      { code: '  if not ISEMPTY(gate) then refuse — the leftover opener', note: 'an opener with no closer to meet it' },
      { code: '  accept', note: 'lawful only from an empty gate' },
    ],
    note: 'Three refusals guard one acceptance: the mismatch, the leftover opener, and the closer at an empty gate — the same underflow the dispenser refuses, in brackets.',
  },

  {
    kind: 'table',
    caption: 'The well-formed ticket ( [ { } ] ) walked through the gate — the gate stack after each token, the act at each step, and the verdict. The closer never enters the stack. It interrogates it.',
    head: ['Token', 'The gate after (bottom → top)', 'The act', 'Verdict so far'],
    rows: [
      ['(', '(', 'push the opener', 'open'],
      ['[', '( · [', 'push the opener', 'open'],
      ['{', '( · [ · {', 'push the opener', 'open'],
      ['}', '( · [', 'pop { — pairs with }', 'matched'],
      [']', '(', 'pop [ — pairs with ]', 'matched'],
      [')', '(empty)', 'pop ( — pairs with )', 'matched'],
      ['end', '(empty)', 'the gate must end empty', 'ACCEPT'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the trace twice: once for the acceptance, once for the refusals. The acceptance needs two things at once. Every closer matched the opener it popped. And the gate ended empty. The ) at the end found the ( because [ and { had already been popped by their own closers. The deepest opener closes last — which is LIFO again. The refusals are three. First, the mismatch: a closer arrives and the popped opener is the wrong one. In ( [ ) ] the ) pops [ , and [ does not pair with ) — refused on the spot, with ( still buried and unreachable. Second, the leftover opener: the ticket runs out with the gate still holding an opener. In ( ( ) the second ( is popped and matched, but the first ( is left standing at the end — refused at the last step. And third, the underflow again: a closer at an empty gate pops top = 0 — the spring base, in brackets. Could a plain counter of openers against closers catch the mismatch? No. Counting sees ( [ ) ] as three openers and three closers, and calls it balanced. Position is the whole law, and position is what the stack stores.',
  },

  {
    kind: 'para',
    text: 'Hold onto this gate, because it does not stay a gate. Lesson 4.3 runs whole fare expressions through exactly this discipline — the same open-and-close structure wearing arithmetic’s clothes. Operators wait on a stack for their operands. And the parentheses that decide whether (40 + 12) × 2 charges 104 or 64? Resolved by this same popped-opener matching. The stack’s third job is the doorway to the chapter’s last lesson. Its second is the doorway to every program. Its first turned a rake around. One rule, three doors — that is the census of this lesson, and it is time to close it.',
  },

  { kind: 'heading', text: 'The close — the discipline, the lens, the door' },

  {
    kind: 'para',
    text: 'Set the whole lesson on one plate. The stack is the List with its reach amputated: one open end, four verbs, and a whole state of one integer on the array door. The amputation is the purchase. No verb ever makes room. So no verb ever shifts. So every verb is $O(1)$ on both doors the book owns. And the same refusal that cut off the verbs powers the applications. Pop hands back the mirror of push — that reverses any sequence in n pushes and n pops. The top is the only place work can be — that makes nested work a stack. The most recent opener is the only one a closer may meet — that makes matching a stack. Chapter 1 walked the dispenser as a contract, and promised this chapter would price the doors. The doors are priced. They turn out to be the same door twice. The power was never in the layout. It was in the rule.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the after-state family',
    text: 'Push/pop traces and the after-state of a push-pop sequence are a standing GATE CSE family, and the examination’s favourite shapes are all in this lesson. The after-state: given a sequence of pushes and pops, what does the stack hold when the dust settles? Answer with one table row per operation — never by staring at the whole sequence at once. The served order: read the pop column in order. It must be the mirror of the pushes. The traps: the peek that changes nothing (top and length both hold), the overflow at top = capacity (top stays put), and the underflow at top = 0 (the pop serves nothing at all). Trace one row at a time, and the family is free marks. Slow is fast here. Skip a row in your head, and the traps are waiting.',
  },

  {
    kind: 'table',
    caption: 'An after-state drill in the examination’s own shape — one row per operation, the stack after each, and the served column read in order. The served order q, r, p is the answer the sequence hands back. Trace it with a finger, row by row.',
    head: ['Step', 'Operation', 'The stack after (bottom → top)', 'top', 'Served'],
    rows: [
      ['0', '— the start', '(empty)', '0', '—'],
      ['1', 'push(p)', 'p', '1', '—'],
      ['2', 'push(q)', 'p · q', '2', '—'],
      ['3', 'pop()', 'p', '1', 'q'],
      ['4', 'push(r)', 'p · r', '2', '—'],
      ['5', 'pop()', 'p', '1', 'r'],
      ['6', 'pop()', '(empty)', '0', 'p'],
    ],
  },

  {
    kind: 'para',
    text: 'Watch how the drill answers itself when you refuse to rush. Row by row: two climbs, a step down, a climb, two steps down. The top column ends at 0 — and that is itself an answer. The next operation’s lawfulness is already decided: a pop now would underflow; a push is lawful while top is below capacity. The served column, read in order, is q, then r, then p. The last push is served first at every pop. The oldest element waits until everything above it has gone — it cannot leave a moment sooner. That patience of the bottom element is LIFO seen from the other end — and it is the sentence to write when the examination asks what the family really tests.',
  },

  {
    kind: 'para',
    text: 'And so to the door this lesson signs. Everything here obeyed one law: one open end, in and out the same door. Lesson 4.2 asks the next question in the discipline chapter’s sequence. What changes when both ends live? The answer is the tea-stall line — the queue, first in, first served. There the structure’s job is not recency but fairness, and the entry door and the exit door are different doors. Two ends bring two indices instead of one. On the array door those indices will wrap a ring of slots with arithmetic of their own — the wrap step (rear + 1) mod 8 that moves the entry from the last slot back to the first. So: the stack was the array and the chain disciplined into recency. The queue is the same material disciplined into order. And once both stand, the chapter’s last lesson sets them working together on the fare expressions. The second structure is at the tea stall, and the line is already moving.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The dispenser is loaded in four pushes — t1, then t2, then t3, then t4 — and then two pops are served. Now the attendant pushes one fresh thali, t5. What does the dispenser hold, bottom to top? And what does the next pop serve?',
        options: [
          't1, t2, t3, t4, t5 from bottom to top — the fresh push lands above thali-4, and the next pop serves t5',
          't1, t2, t5 from bottom to top, but the next pop serves t1 — the bottom plate, because the column flips as it empties',
          't1, t2, t5 from bottom to top; the next pop serves t5 — the fresh thali landed in cell 3, and top = 3',
          't3, t4, t5 from bottom to top; the next pop serves t5 — the two pops removed the oldest plates instead of the newest',
          't1, t2, t3 from bottom to top; the push of t5 was refused, because the dispenser was at capacity',
        ],
        answer: 2,
        explain:
          'Trace it one row at a time. After four pushes, top = 4. The two pops serve t4 and then t3, moving top to 2. So the column holds t1 and t2 in cells 1 and 2. A push always lands in the first free cell above the top — cell 3. So t5 joins as the new top, and top = 3: the column reads t1 t2 t5, and the next pop serves t5 — option 2. Option 0 forgets the pops: t3 and t4 have already been served, and no push can land above a plate that is gone. Option 1 invents a flip: the column never flips, and the bottom plate is never reachable until everything above it has been popped. Option 3 has the pops remove from the bottom — the exact inversion of LIFO; pop always serves the top. Option 4 misplaces the overflow: the refusal fires at top = capacity, and top = 2 on a six-cell dispenser leaves four free cells — t5 is accepted without question.',
      },
      {
        q: 'The dispenser holds four thalis — t1 t2 t3 t4, top = 4, length 4. The attendant peeks, then pops once. What happened, exactly?',
        options: [
          'peek() removed thali-4 and handed it back; the pop that followed served thali-3',
          'peek() read thali-1 — the bottom plate is the safest to read — and the pop served thali-4',
          'peek() read thali-4 and moved top to 5, because a peek must reserve room; the pop then served thali-4',
          'peek() read thali-4 and left the length at 4, but the pop that followed served thali-3, because the peek had consumed thali-4’s turn',
          'peek() read thali-4 and removed nothing — top stayed 4 and the length stayed 4 — and the pop then served thali-4, leaving length 3',
        ],
        answer: 4,
        explain:
          'The peek law: peek() reads cells[top] and moves nothing. Top stays 4. The length stays 4. And the proof that nothing was taken? The very next pop still serves thali-4, moving top to 3 and the length to 3 — option 4. Option 0 makes peek a pop wearing another name. If peek removed anything it would be a delete verb, and the contract keeps them separate precisely so “who is next?” costs nothing. Option 1 breaks the one-open-end law: the bottom plate is unreachable in both directions — no verb reads it and no verb serves it while anything rides above. Option 2 invents a reservation: peek consults exactly one cell and writes none; nothing moves, so nothing needs reserving. Option 3 half-remembers the law and then breaks it — the peek consumes no turn, and the pop after a peek serves the same thali the peek reported, every time.',
      },
      {
        q: 'Two attempts on the six-cell dispenser. A seventh thali is pushed while top = 6. And a pop is attempted while top = 0. What are the honest outcomes?',
        options: [
          'The seventh push is refused — overflow, the fixed capacity inherited from the array, and top stays 6; the empty pop is refused — underflow, the spring base — and top stays 0 with no cell read',
          'The seventh push silently overwrites cell 6 — the oldest thali leaves to make room, and top stays 6; the empty pop returns the spring base as if it were a thali',
          'The seventh push grows the dispenser to seven cells — the block stretches by one; the empty pop returns null, a written end',
          'The seventh push is refused, but the empty pop is accepted: it reads cell 0, the slot below cell 1, which happens to be where the spring base is stored',
          'The seventh push is held in a waiting line and enters when a cell frees; the empty pop waits for the next push and then serves it',
        ],
        answer: 0,
        explain:
          'The two guards are the boundary of the whole design. A push fires the overflow when top = capacity, because its only lawful target, cell 7, does not exist — top stays 6. A pop fires the underflow when top = 0, because there is no top to serve, and the guard refuses before any cell is read — option 0. Option 1 describes the silent overwrite — the corruption the guard exists to prevent — and then hands back the spring base as a value, when the base is a refusal, not a thali. Option 2 contradicts the build: the block was poured at six cells at construction, and stretching is not a stack verb — growth belongs to the linked door, which pays a node per element. Option 3 names cell 0, which does not exist: the pop must not read below cell 1, and the bytes below the block belong to somebody else. Option 5 is queue thinking on both counts — the stack refuses rather than waits, and nothing in its contract holds a line.',
      },
      {
        q: 'The maintenance rake M1 M2 M3 M4 must be reversed through the dead-end siding. Count the stack operations. And name the order the siding hands the coaches back.',
        options: [
          '4 moves — one push per coach, and the siding releases them in the arrival order M1 M2 M3 M4',
          '8 moves — 4 pushes and 4 pops — but the release order is M1 M2 M3 M4: the siding is a queue, first coach in is first coach out',
          '6 moves — 4 pushes and only 2 pops, with M2 and M1 left stored in the siding against the buffer',
          '8 moves — 4 pushes (M1 first, M4 last) and 4 pops — and the siding hands back M4, then M3, then M2, then M1',
          '16 moves — each coach is pushed and popped twice, once to enter and once to be turned',
        ],
        answer: 3,
        explain:
          'Every coach crosses the one open end exactly twice — once in, once out: 4 pushes + 4 pops = 8 moves. And because the last coach in stands at the door, the pops hand back M4, then M3, then M2, then M1 — option 3. Option 0 forgets that storage and release are separate moves, and that a coach cannot leave a dead end without a pop; four pushes alone leave the whole rake stored against the buffer. Option 1 counts correctly and then breaks the geometry: a dead end is one open end, so the first coach in is the last coach out — the release order is the arrival order mirrored, never preserved. Option 2 stops the trace early: after two pops M2 and M1 are indeed still stored, but the job is a reversal, and the trace runs until the siding is empty — 8 moves, not 6. Option 4 double-charges every coach: entering and leaving are the only two crossings a reversal needs, and no coach turns inside a stack.',
      },
      {
        q: 'The ticket gate reads the six tokens ( [ { } ] ). Which trace is honest?',
        options: [
          'Every token is pushed — openers and closers alike — and the gate accepts whenever the total count of tokens is even',
          'The openers ( [ { are pushed in that order; each closer is matched against the bottom opener of the stack — } must close ( — so the ticket is refused',
          'The openers ( [ { are pushed in that order; } pops { and matches, ] pops [ and matches, ) pops ( and matches; the gate ends empty and accepts',
          'The openers are pushed; ) arrives while ( is still buried, so the gate refuses — a closer may only match the first opener of the ticket',
          'The closers are pushed and the openers matched against them; the gate accepts because every closer had an opener somewhere in the ticket',
        ],
        answer: 2,
        explain:
          'The gate’s law: every opener is pushed; every closer must match the popped opener — the most recent unclosed opener — and the ticket is lawful only if the gate ends empty. Here } pops { and matches, ] pops [ and matches, ) pops ( and matches, and the gate ends empty: ACCEPT — option 2. Option 0 pushes the closers too, which no version of the algorithm does — a closer interrogates the stack, it never joins it — and evenness proves nothing: ( [ ) ] has six tokens and is malformed. Option 1 matches against the bottom opener, but the law is the top: } arrives with { on top and matches it; the buried ( is closed by its own closer, ) , later. Option 4 invents a first-opener rule — the exact inversion: the most recent opener is the next to close, which is why the deepest ( closes last and legally. Option 5 inverts the roles and then relaxes the law to “somewhere” — matching is strict and positional, or ( [ ) ] would pass.',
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
            q: 'The after-state drill. The dispenser is loaded with four pushes — t1, then t2, then t3, then t4 — then peeked once, then two pops are served, then one fresh thali t5 is pushed. Give the dispenser’s contents (bottom to top), the top index and the length after each stage. And say what a further pop would serve.',
            solution: [
              'Take the four pushes first: t1 lands in cell 1, t2 in cell 2, t3 in cell 3, t4 in cell 4 — the column reads t1 t2 t3 t4 bottom to top, top = 4, length 4.',
              'So, the peek: peek() reads thali-4 and removes nothing. Top stays 4, the length stays 4, and not one cell changes.',
              'Now, the two pops: the first serves thali-4 and moves top to 3; the second serves thali-3 and moves top to 2 — the column reads t1 t2, length 2.',
              'Check the fresh push: push(t5) opens cell 3, the first free cell above the top, writes t5 there, and top moves to 3 — the column reads t1 t2 t5, length 3.',
              'Hence a further pop would serve thali-5, the last-in thali — and the ladder of top across the eight operations reads 1, 2, 3, 4, 4, 3, 2, 3.',
            ],
            answer:
              'After the drill the dispenser holds t1 t2 t5 bottom to top, top = 3, length 3 — a further pop serves t5; the pops so far served t4, then t3.',
            figures: [
              {
                caption:
                  'The top-index ladder for this solution: the index climbs 1, 2, 3, 4 on the pushes, holds flat at 4 across the peek, steps down to 3 and 2 on the pops, and climbs back to 3 on the fresh push. The capacity-6 overflow ceiling and the top = 0 underflow floor are drawn as the two refused lines.',
                svg: ds41TopIndexLadderSvg(),
              },
            ],
          },
          {
            q: 'The peek law, twice. The dispenser holds t1 t2 t3 t4 with top = 4. The attendant peeks, pops once, peeks again, and pops twice more. What does each peek report? What does each pop serve? And what is the length after each operation?',
            solution: [
              'Take the first peek: it reports thali-4, the cell top names, and removes nothing — top = 4, length 4, exactly as before.',
              'So, the first pop: it serves thali-4 and moves top to 3, length 3 — the pop after a peek still serves the peeked thali, which is the proof the peek took nothing.',
              'Now, the second peek: it reports thali-3, the new top, and again removes nothing — top = 3, length 3.',
              'Check the last two pops: the first serves thali-3 (top 2, length 2); the second serves thali-2 (top 1, length 1) — the column now holds t1 alone.',
              'Hence the pattern: a peek reads whatever cell top names and changes no number; a pop serves that same cell next — the two verbs differ by one decrement and nothing else.',
            ],
            answer:
              'The peeks report thali-4, then thali-3; the pops serve t4, then t3, then t2 — the lengths run 4, 4, 3, 3, 2, 1, and the column ends holding t1 alone.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The boundary walk. The empty six-cell dispenser is loaded with six pushes, a seventh thali is attempted, one pop is served, and the same seventh thali is pushed again. Give top and the verdict after each stage. Then state the exact guard tests for the overflow and the underflow.',
            solution: [
              'Take the six pushes: top climbs 1, 2, 3, 4, 5, 6 — six cells, six thalis, and the dispenser is exactly full: top = 6 = capacity.',
              'So, the seventh push: its only lawful target is cell top + 1 = 7, which does not exist — the guard fires, the push is refused as overflow, and top stays 6.',
              'Now, the pop: it is lawful, because top = 6 is not 0 — thali-6 is served and top moves to 5, cell 6 holding t6’s record as dead storage until overwritten.',
              'Check the re-push: the target is now cell top + 1 = 6, which exists and is free — the push is accepted and top returns to 6; the refusal was per attempt, not forever.',
              'Hence the guards in exact form: overflow when top = capacity before a push — the write would land outside the cells; underflow when top = 0 before a pop or a peek — there is no top to read.',
            ],
            answer:
              'top after the four stages: 6, then 6 (the seventh refused — overflow), then 5 (the pop accepted), then 6 (the re-push accepted); the guards are top = capacity before a push and top = 0 before a pop or peek.',
          },
          {
            q: 'The census, priced against the ripple. Chapter 2 charged 67 shifts to insert at berth 5 of the full 72-berth coach ($72 - 5 = 67$). Explain in one sentence why no stack verb can ever shift a record. Price push and pop on both doors — the array door and the linked door — naming the writes each spends. And say when the depot prefers the linked door.',
            solution: [
              'Take the ripple’s cause: an insert at berth 5 had to make room among the records behind it, so 67 records re-seated. But at a stack’s one open end the new record lands beyond the last, and room never needs making — that one sentence is the whole immunity.',
              'So, the array door: push spends one index move (top ← top + 1) and one cell write; pop spends one read and one index move (top ← top − 1) — both $O(1)$, zero shifts ever.',
              'Now, the linked door: push spends two pointer writes — node.next ← head, then head ← node; pop spends one re-aim, head ← head.next, plus its read — the same $O(1)$ census at the head.',
              'Check the shared reason: every verb touches only the top, one index or one pointer, so no verb’s cost can grow with the number stored — the census follows from the rule, not from either layout.',
              'Hence the preference: the linked door when the column grows without a declared peak — it pays a node per element but refuses no push until the free store runs dry; the array door when the peak is known and every verb’s speed matters.',
            ],
            answer:
              'No stack verb shifts because an open end never makes room; push and pop are $O(1)$ on both doors — index move plus write against two pointer writes, one re-aim — and the linked door wins when growth is unbounded.',
          },
          {
            q: 'Three tickets at the gate. T1 reads ( [ { } ] ); T2 reads ( [ ) ]; T3 reads ( ( ). Trace each ticket — the gate stack after each token — and give each verdict, naming the refusal where one fires.',
            solution: [
              'Take T1, ( [ { } ] ): the openers are pushed in the order (, then [, then { — the gate reads ( · [ · { bottom to top; then } pops { and matches, ] pops [ and matches, ) pops ( and matches — the gate ends empty: ACCEPT.',
              'So, T2, ( [ ) ]: ( and [ are pushed — the gate reads ( · [ — and then ) arrives; it pops [ , but ) pairs with ( , not [ , so the mismatch refusal fires: REFUSED, with ( still buried and unreachable.',
              'Now, T3, ( ( ): both openers are pushed — the gate reads ( · ( — and ) pops the second ( and matches, leaving the first ( still stored.',
              'Check the end of T3: the ticket is exhausted but the gate is not empty — the leftover opener ( remains with no closer to meet it: REFUSED at the final step.',
              'Hence the ways a ticket dies: a closer that mismatches the popped opener (T2), an opener left over at the end (T3) — and the third face, a closer at an empty gate, is the underflow itself wearing brackets, the same top = 0 the dispenser refuses.',
            ],
            answer:
              'T1 accepted — the gate ends empty; T2 refused at ) — the popped [ does not pair with it; T3 refused at the end — one ( is left over on the gate.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The reversal, priced in moves. The rake M1 M2 M3 M4 must leave the depot as M4 M3 M2 M1. Count the siding’s moves exactly. Generalize to n coaches. Then compare with lesson 3.2’s in-place pointer reversal: what does each method spend, what does each refuse to spend, and what must each have to work at all?',
            solution: [
              'Take the pushes: each coach crosses the one open end in — M1 first, rolling to the buffer, then M2, M3, M4 last: 4 moves, the siding reading M1 M2 M3 M4 from the closed end out, M4 at the door.',
              'So, the pops: each coach crosses the same door out — M4 first, last in first out, then M3, M2, M1: 4 more moves, 8 in all on 4 coaches.',
              'Now, the general law: n coaches cost n pushes + n pops = 2n moves — 8 on four coaches, 200 on a hundred — because each item crosses the one open end exactly twice, once each way.',
              'Check against lesson 3.2: the pointer reversal spent 4 coupling re-directions plus one head write — 5 writes, zero extra track — but real craft: the two-pointer walk and the careful head handling.',
              'Hence the trade: the siding spends 8 moves and zero craft, and needs a dead end long enough for all four coaches to stand stored at once; the pointer reversal needs no siding at all but charges the craft. The stack buys simplicity by paying moves — the discipline delegates the order work to the structure’s rule.',
            ],
            answer:
              '8 moves — 4 pushes + 4 pops — and 2n in general; the pointer reversal paid 4 re-directions + 1 head write with no siding: the siding spends moves and storage, the craft spends care, and both release M4 M3 M2 M1.',
          },
          {
            q: 'The clipboard, unwound. The guard pushes three checks on the outbound — c1 at the halt, c2 at the junction, c3 at the terminus — and the mid-journey return leg is cancelled, so the checks close at the depot that evening. Give the clipboard’s state after each push, the depot’s closing order, and the count of moves. Then name the machine structure the clipboard shares, and say why nesting forces that structure and no other.',
            solution: [
              'Take the pushes in boarding order: c1 is clipped — the column reads c1, top = 1; then c2 — c1 c2, top = 2; then c3 — c1 c2 c3, top = 3 — and only the top slip is writable at the clip.',
              'So, the cancellation: with the mid-journey return leg cancelled, the station-by-station closing is broken, and the whole clipboard closes at the depot in one sitting.',
              'Now, the closing order: the only lawful order is top-first — c3 closes, then c2, then c1 — the exact reverse of the boarding order, three pops in a row.',
              'Check the count: 3 pushes + 3 pops = 6 moves, and the clipboard ends empty — the served order c3 c2 c1 is the pushed order c1 c2 c3 mirrored, LIFO witnessed on paper.',
              'Hence the machine structure: the call stack — each slip is one frame, the clip is the stack pointer, a call pushes a frame and a return pops one; and nesting forces it because a called function must finish before its caller resumes, so the most recent call is always the first that can complete — the cancelled return is the exception, unwinding innermost-first, top-first, exactly like the depot evening.',
            ],
            answer:
              'The states run c1, then c1 c2, then c1 c2 c3 (top = 3); the depot closes c3, then c2, then c1 — 6 moves in all; the structure is the machine’s call stack, forced on it by nesting itself.',
            figures: [
              {
                caption:
                  'The clipboard plate for this solution: three checks pushed on the outbound — c1 at the halt, c2 at the junction, c3 at the terminus — the clip holding the top, and the cancelled return closed at the depot top-first, moves 4, 5 and 6 unwinding c3, then c2, then c1 in reverse.',
                svg: ds41ClipboardSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson41: Lesson = {
  id: 'ds-the-stack-lifo-push-pop',
  number: '4.1',
  title: 'The Stack: LIFO, PUSH and POP',
  concepts: [
          'The one-open-end discipline: LIFO, last in first out',
          'The four verbs: push, pop, peek, isEmpty — all O(1)',
          'The top-index arithmetic: one index is the whole array state',
          'The overflow and underflow refusals priced honestly',
          'The application census: the reversal, the call stack, the bracket gate',
  ],
  objectives: [
          'After this lesson you can walk the plate dispenser: push t1 t2 t3 t4, pop four serves t4 first',
          'After this lesson you can read the peek law: t4 without removing, the length unchanged',
          'After this lesson you can price the top-index arithmetic: 4 after four pushes, 2 after two pops',
          'After this lesson you can name the refusals: the 7th plate on a 6-plate dispenser, the empty pop',
          'After this lesson you can re-run the siding reversal: the rake M1-M4 reversed in 8 moves',
  ],
  prerequisites: ['ds-the-linked-idea', 'ds-unit-3-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks41a,
    ...blocks41b,
    ...blocks41c,
  ],
}
