import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 4 "Stacks and Queues"
 * (whole-chapter 4-of-4: CS RUN 59, 2026-12-11 — the discipline chapter,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds4.txt 46
 * witnesses ALL GREEN before any prose; four seats authored against
 * COMMON_SPEC + seat specs on the SAME railway world (the plate dispenser,
 * the platform bench ring, the waitlist, the fare expressions). Seat 4.1
 * walks the stack (the plate walk t4-first, the peek law, the top-index
 * arithmetic, the overflow/underflow refusals, the siding reversal M4-M3-
 * M2-M1 in 8 moves, the call-stack clipboard, the bracket gate); 4.2
 * walks the queue family (the tea-stall line, THE RING with the wrap
 * arithmetic (7+1) mod 8 = 0 and the false-full trap front=2 rear=1 with
 * both dialects, the deque's four verbs, the priority waitlist with the
 * O(n) scan against ch.6's O(log n) promise); 4.3 works the expressions
 * (the fares 104 and 64, the postfix forms 40 12 + 2 x and 40 12 2 x +,
 * the shunting-yard conversion, the evaluation traces 52→104 and 24→64,
 * the single-scan census); 4.R recites the unit (the concept map, every
 * witness re-run, the fresh drills (24+18)×3 = 126 and the 6-slot ring,
 * the ch.5 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 207-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.1 stacks and queues, the banked
 * extract) + cs-ds-skiena3e (ch.3 the containers, the banked extract) +
 * cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba Valley Railway
 * world replaces the books' examples throughout.
 */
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


const lesson41: Lesson = {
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
/* Seat 4.2 — “The Queue Family: FIFO, the Deque, the Priority Queue”.
   Part A: the ring builder ds42RingSvg() (the eight-seat platform bench drawn
   as the circle it secretly is — the pinned examination state front = 2,
   rear = 1, count = 7, seven riders, one empty seat, the wrap arrow from
   seat 7 to seat 0, the two dialect verdicts at the foot) + the FIRST third
   of the lesson: the other discipline (the tea-stall walk of pins B01, the
   contract, the fairness census) and the ring itself (the wrap law of B02,
   the two verbs, the index trace, Illustration 1, the trap teased). The
   naive shifting-dequeue counter-witness is named; the O(1) census of B09
   is walked in part B. */

/* ------------------------------------------------------------------ */
/* THE RING — the eight-seat platform bench as a circular queue:       */
/* seats 0 through 7 joined into a circle, seven riders seated         */
/* (Isha at 0, Chinmay at 2, Divya at 3, Elango at 4, Farida at 5,     */
/* Gauri at 6, Harish at 7), seat 1 the one empty seat; front = 2      */
/* marked as the next served, rear = 1 as the next boarding seat; the  */
/* wrap arrow from seat 7 to seat 0 — (7 + 1) mod 8 = 0; and the two   */
/* dialect verdicts named at the foot: the sacrificed seat against    */
/* the countable seat.                                                */
/* ------------------------------------------------------------------ */
function ds42RingSvg(): string {
  const W = 960
  const H = 640
  const cx = 480
  const cy = 300
  const R = 170
  const seatW = 84
  const seatH = 46
  const seated: Record<number, string> = {
    0: 'Isha',
    2: 'Chinmay',
    3: 'Divya',
    4: 'Elango',
    5: 'Farida',
    6: 'Gauri',
    7: 'Harish',
  }
  const seatPos = (i: number): { x: number; y: number } => {
    const a = ((-90 + i * 45) * Math.PI) / 180
    return { x: Math.round(cx + R * Math.cos(a)), y: Math.round(cy + R * Math.sin(a)) }
  }
  const head = (x1: number, y1: number, x2: number, y2: number, color: string, size = 11): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const half = size * 0.45
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' +
      (x2 - ux * size + px * half).toFixed(1) + ',' + (y2 - uy * size + py * half).toFixed(1) + ' ' +
      (x2 - ux * size - px * half).toFixed(1) + ',' + (y2 - uy * size - py * half).toFixed(1) +
      '" fill="' + color + '"/>'
    )
  }
  let seats = ''
  for (let i = 0; i < 8; i++) {
    const p = seatPos(i)
    const x = p.x - seatW / 2
    const y = p.y - seatH / 2
    const rider = seated[i]
    if (rider === undefined) {
      seats +=
        '<rect x="' + x + '" y="' + y + '" width="' + seatW + '" height="' + seatH +
        '" rx="8" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>' +
        '<text x="' + p.x + '" y="' + (p.y - 1) +
        '" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">empty</text>' +
        '<text x="' + p.x + '" y="' + (p.y + 17) +
        '" text-anchor="middle" font-size="12" fill="#94a3b8">seat ' + i + '</text>'
    } else {
      seats +=
        '<rect x="' + x + '" y="' + y + '" width="' + seatW + '" height="' + seatH +
        '" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
        '<text x="' + p.x + '" y="' + (p.y - 1) +
        '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + rider + '</text>' +
        '<text x="' + p.x + '" y="' + (p.y + 17) +
        '" text-anchor="middle" font-size="12" fill="#64748b">seat ' + i + '</text>'
    }
  }
  const chip = (label: string, fill: string, yMid: number): string => {
    const w = Math.round(label.length * 7 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (yMid - 13) + '" width="' + w +
      '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (yMid + 4.5) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }
  const p2 = seatPos(2)
  const p1 = seatPos(1)
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The ring: the eight-seat platform bench drawn as a circle, seven riders seated — Isha at seat 0, Chinmay at seat 2, Divya at seat 3, Elango at seat 4, Farida at seat 5, Gauri at seat 6, Harish at seat 7 — with seat 1 the one empty seat, front = 2 marked as the next served, rear = 1 marked as where the next rider boards, the wrap arrow from seat 7 to seat 0 carrying the arithmetic (7 plus 1) mod 8 = 0, and the two fullness verdicts at the foot: the one-slot sacrifice declares the ring full because (1 plus 1) mod 8 = 2 = front, while the count dialect calls the ring full only at count = 8 and would seat a rider at seat 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE RING — the eight-seat platform bench, drawn as the circle it secretly is</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Seven riders seated, one seat empty: front = 2 · rear = 1 · count = 7 — the state the master trace reaches below.</text>' +
    '<path d="M 320 150 Q 365 62 440 96" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
    head(365, 62, 440, 96, '#7c3aed', 11) +
    '<text x="372" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">the wrap — (7 + 1) mod 8 = 0</text>' +
    seats +
    '<line x1="' + p2.x + '" y1="268" x2="' + p2.x + '" y2="274" stroke="#059669" stroke-width="1.4"/>' +
    '<text x="' + p2.x + '" y="264" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">front = 2 · serves next</text>' +
    '<line x1="' + p1.x + '" y1="206" x2="' + p1.x + '" y2="211" stroke="#d97706" stroke-width="1.4"/>' +
    '<text x="' + p1.x + '" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">rear = 1 · the one empty seat</text>' +
    chip('front = 2', '#059669', 268) +
    chip('rear = 1', '#d97706', 304) +
    chip('count = 7', '#2563eb', 340) +
    '<text x="' + cx + '" y="378" text-anchor="middle" font-size="12" fill="#64748b">three numbers are the whole state</text>' +
    '<rect x="16" y="520" width="452" height="104" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="544" font-size="13" font-weight="700" fill="#dc2626">THE ONE-SLOT SACRIFICE — full when (rear + 1) mod 8 = front</text>' +
    '<text x="32" y="568" font-size="12" fill="#334155">Here (1 + 1) mod 8 = 2 = front — the verdict is FULL, seat 1 empty:</text>' +
    '<text x="32" y="588" font-size="12" fill="#334155">the price: the bench serves 7 of 8 seats; the gain: front = rear</text>' +
    '<text x="32" y="608" font-size="12" fill="#334155">means empty, unambiguously — no count carried.</text>' +
    '<rect x="492" y="520" width="452" height="104" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="508" y="544" font-size="13" font-weight="700" fill="#059669">THE COUNT DIALECT — full when count = 8</text>' +
    '<text x="508" y="568" font-size="12" fill="#334155">count = 7 is NOT full — a rider may still take seat 1, and the ring</text>' +
    '<text x="508" y="588" font-size="12" fill="#334155">serves all 8 seats; the price: one count maintained on every verb —</text>' +
    '<text x="508" y="608" font-size="12" fill="#334155">at count = 8 the indices alone go blind: front = rear could be empty.</text>' +
    '</svg>'
  )
}

export const blocks42a: Block[] = [
  { kind: 'heading', text: 'The other discipline — the line at the tea stall' },

  {
    kind: 'para',
    text: 'Lesson 4.1 met a structure whose whole character lived in a refusal. The buffet plate dispenser opened at exactly one end. Because it did, the last plate in was always the first plate out. That is the LIFO discipline — last in, first out. The stack’s entire behaviour followed from that single decision about doors. This lesson makes the other decision. You already make it every time you stand in a line. The queue keeps two ends and gives each end exactly one direction. Riders board at the rear. Riders are served at the front. No operation is ever allowed to cross. This discipline is called FIFO — first in, first out. It is the second great behavioural law of this book. The stack asked *which end is open?* The queue asks *which way does each end point?* Ready? It is the friendliest rule in this book.',
  },

  {
    kind: 'para',
    text: 'The valley has kept the example on the platform since chapter 1. The morning rake pulls in. The tea stall does its brisk trade. In front of the counter stands the line. Anaya reaches the stall first and takes her place at the head of it. Bhaskar arrives a minute later and stands behind her. Chinmay stands behind him. Divya stands behind Chinmay. The attendant has one rule and keeps it perfectly. Serve the line from the front, in arrival order. Let every new arrival join at the back. Nobody queues in the middle. Nobody is served from the middle. And nobody who arrived later is ever served earlier. The line at the tea stall is the queue — almost embarrassingly literally. The structure is named after the thing itself. You have queued like this your whole life. Now you will build it.',
  },

  {
    kind: 'para',
    text: 'Walk the morning as the structure sees it. This lesson’s pinned census rides on these four names. Each arrival is one **enqueue** — the insertion verb, *join at the rear*. The calls run in order: enqueue(Anaya), then enqueue(Bhaskar), then enqueue(Chinmay), then enqueue(Divya). The first service is one **dequeue** — the deletion verb, *serve at the front*. It serves Anaya, because she arrived first. The queue hands back exactly the rider who has waited longest. After that dequeue, the **front** query reads Bhaskar without removing him. He now stands at the head of the line. And the **length** query returns 3: Bhaskar, Chinmay and Divya remain. Four names, four verbs — and the FIFO law is already visible in the after-states. The dequeue order will be Anaya, then Bhaskar, then Chinmay, then Divya. The arrival order, played back in full. Say the four names out loud once — they are the whole toolbox.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'queue', def: 'The container with two one-way ends. Insertion happens only at the rear; deletion happens only at the front. It is the tea-stall line itself, discipline and all.' },
      { term: 'FIFO — first in, first out', def: 'The queue’s retrieval law. The element deleted is always the one that has been in the queue the longest. Arrival order is service order.' },
      { term: 'enqueue', def: 'The queue’s insertion verb: a rider joins at the rear. In the stall’s line, a new arrival takes a place at the back — never anywhere else.' },
      { term: 'dequeue', def: 'The queue’s deletion verb: the rider at the front is served and leaves. It takes no element argument. The structure alone decides who goes: the longest waiter.' },
      { term: 'front (the head)', def: 'The read-only query: who stands at the head of the line. The answer comes back without removal — the queue’s peek. After the walk above it reads Bhaskar.' },
      { term: 'rear (the tail)', def: 'The boarding end of the queue, where every enqueue lands. It is the back of the line — where Divya joined last.' },
      { term: 'length', def: 'The census query: how many riders the queue holds. It reads 3 after the walk above, once Anaya has been served.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the queue — four clauses',
    text: 'A queue is an abstract data type with exactly two editing verbs and two queries. In five-year-old words: it is a line with a front door and a back door, and each door opens only one way. ONE DOOR IN: enqueue(x) inserts at the rear and nowhere else. ONE DOOR OUT: dequeue() deletes at the front and nowhere else, taking no argument — the structure, not the caller, chooses who leaves: the rider who has waited longest. THE QUERIES: front() reads the head without removing it, and length() counts the riders. THE FIFO LAW: the sequence of dequeues is always a prefix of the sequence of enqueues — arrival order is service order, exactly. Chapter 1 drew the List contract with five free verbs. The queue is that contract with the doors welded shut. Access to the middle is not merely expensive here. It is meaningless.',
  },

  {
    kind: 'table',
    caption: 'The tea-stall walk — this lesson’s pinned census. Four enqueues in arrival order, then one dequeue serving the first arrival: Anaya is served, the front reads Bhaskar, the length is 3. The FIFO law is already visible in the column of after-states: every line is the arrival order with its front removed.',
    head: ['Step', 'Operation', 'The line after (front → rear)', 'front reads', 'length'],
    rows: [
      ['1', 'enqueue(Anaya)', 'Anaya', 'Anaya', '1'],
      ['2', 'enqueue(Bhaskar)', 'Anaya → Bhaskar', 'Anaya', '2'],
      ['3', 'enqueue(Chinmay)', 'Anaya → Bhaskar → Chinmay', 'Anaya', '3'],
      ['4', 'enqueue(Divya)', 'Anaya → Bhaskar → Chinmay → Divya', 'Anaya', '4'],
      ['5', 'dequeue() — serves Anaya', 'Bhaskar → Chinmay → Divya', 'Bhaskar', '3'],
      ['6', 'dequeue() — serves Bhaskar', 'Chinmay → Divya', 'Chinmay', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'The contract is honest about what it does not say. Not one clause mentions memory. The queue is defined by its verbs — chapter 1’s ADT discipline, holding exactly as it held for the stack. Any substrate that honours the four clauses is a queue. Chapter 2’s slab can do it. Chapter 3’s couplings can do it. This lesson prices both, because the prices now differ in a way the stack’s never did. The plan runs in four stops. First the ring: the eight-seat platform bench, the array queue’s one honest layout, and the wrap arithmetic that makes it work. Then the census: why the ring’s verbs are $O(1)$ while a naive layout’s dequeue is not, and what the linked queue’s tail pointer charges for the same service. Then the two generalisations that share the family name. One is the deque, the platform’s two-ended gate. The other is the priority queue, the waitlist that breaks the line on purpose. Keep the four stops in view as you walk them.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why FIFO? The fairness census',
    text: 'The line looks like kindness. It is better than that: it is a guarantee. Among all service orders, FIFO minimises the maximum wait. No rider can be passed by a later arrival. So the worst-served rider waits no longer than everyone who arrived before them. The average wait, notice, comes out the same under any service order whatsoever. What FIFO buys is the worst case. And the worst case is what the stranded commuter and the operating system both actually fear. When an examination asks why schedulers and print spoolers run queues rather than stacks, this is the answer: the discipline bounds the damage. Fairness here is not politeness. It is arithmetic.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The structure that came in from the street',
    text: 'The ground texts record, almost apologetically, that nobody knows who invented the stack or the queue. The notions were already lying around. They waited in mathematics and in the paper-based queues of ordinary life when computing arrived. That is worth a pause. The queue is one of the rare structures whose everyday name is not a metaphor but a description. The data structure inherited the ticketed line’s law wholesale: first come first served. The invigilator, the print spool and the scheduler all enforce the same clause the tea stall does. When a structure is named after a social arrangement, learn the arrangement. Then you have learned the structure. The queue was not invented so much as noticed.',
  },

  { kind: 'heading', text: 'The ring — the eight-seat platform bench' },

  {
    kind: 'para',
    text: 'The implementation question comes first, because the queue is where the plain array fights back. Lay the line along a plain array with the front pinned at index 0, the way chapter 2 laid its rosters. Anaya takes seat 0. Bhaskar takes seat 1. And so on down the bench. The enqueue is easy — one write at the next free seat. But the dequeue is a small disaster. Anaya leaves seat 0, and every rider behind her must shift one seat forward to keep the front pinned at index 0. On a bench holding eight riders, one dequeue re-seats the remaining seven. That is a lot of shuffling for one served rider. Meet the **shifting dequeue** — the naive linear queue. Name it now, because it is this lesson’s standing counter-witness: an $O(n)$ deletion smuggled into a structure that promised to be cheap. The stack never had this problem. Its one open end happened to be the array’s cheap end. The queue’s front is wherever the riders are. The naive layout pays for that on every single serve. One cup of tea should not cost seven seat moves.',
  },

  {
    kind: 'para',
    text: 'The cure is one of the great small ideas of the craft: **move the index, not the riders**. The riders stay seated exactly where they boarded. What moves is the *name* of the front. The platform’s waiting bench does this physically — eight seats numbered 0 through 7 — and the booking clerk keeps two counters running along them. The **front index** is the seat number of the next rider to be served. The **rear index** is the seat number where the next arrival will sit. Note the precision, because it matters all lesson: rear names the next *free* seat, one seat beyond the last rider — not the last rider’s own seat. When Anaya is served, nobody shuffles. The clerk simply adds one to front. Underneath, the bench is still chapter 2’s slab, byte for byte. The queue lives in two indices riding on top of the array. And the riders never move again. That is the whole trick. Really.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the ring (the circular queue)', def: 'An array queue whose front and rear indices advance around the seats with wrap-around arithmetic. It is the eight-seat platform bench — also called a circular buffer or circular array.' },
      { term: 'the front index', def: 'The seat number of the next rider to be served. The dequeue verb reads it, then advances it.' },
      { term: 'the rear index', def: 'The seat number of the next free seat — where the next enqueue will land. It is not the last rider. It is one seat beyond, and it is empty by definition.' },
      { term: 'wrap-around', def: 'The arithmetic that treats seat 7’s successor as seat 0. The bench’s two ends are joined into a circle, so no index ever runs off the array.' },
      { term: 'modular arithmetic (mod)', def: 'The remainder operation: (7 + 1) mod 8 = 0, because 8 divided by 8 leaves remainder 0. The mod makes any index cycle through the seats instead of climbing off the bench.' },
    ],
  },

  {
    kind: 'formula',
    name: 'The wrap law — the ring’s two advances',
    latex: '\\text{rear} \\leftarrow (\\text{rear} + 1) \\bmod 8 \\qquad \\text{front} \\leftarrow (\\text{front} + 1) \\bmod 8',
    note: 'Both indices advance the same way. One step forward first, then the mod folds the result back into 0 through 7. From seat 7 the next step lands on seat 0 — $(7 + 1) \\bmod 8 = 0$ — which is why the structure is drawn as a circle. The riders never move. Only the indices travel, and they travel around a bench whose ends are joined.',
  },

  {
    kind: 'para',
    text: 'Watch the arithmetic do its work at the joint. The joint is where the naive layout died. The evening rake is due. The bench is crowded. The rear index has climbed to seat 7. The next arrival will sit in seat 7 — and the arrival after that must go somewhere. The wrap law answers. Once that rider boards seat 7, the rear advances to $(7 + 1) \\bmod 8 = 0$. The next enqueue lands at seat 0 — the very seat Anaya vacated at dawn, empty again for hours. The mod is doing precisely what a remainder does. After the last seat, the counting starts over. A clock does the same thing: after the last hour, the counting starts over again from the top. And this is the whole difference between the naive bench and the ring. Not a different memory. Only indices that are allowed to lap the circle instead of running off its right-hand end. One caution before the first trace: the rear index names the next *free* seat. So every seated rider sits strictly between front and rear, travelling forward around the circle.',
  },

  {
    kind: 'algorithm',
    title: 'THE RING’S TWO VERBS — the count dialect, eight seats numbered 0 through 7',
    lines: [
      { code: 'RING-INIT():', note: 'the empty bench: both indices at seat 0, the census at 0' },
      { code: '  front ← 0 · rear ← 0 · count ← 0', note: 'three numbers are the whole state — this dialect carries all three' },
      { code: 'ENQUEUE(rider):', note: 'the boarding verb — one door, at the rear' },
      { code: '  if count = 8: refuse — the bench is full', note: 'the count dialect’s full test: 8 seated riders and not one more' },
      { code: '  bench[rear] ← rider', note: 'the rider takes the seat the rear names — no other rider moves' },
      { code: '  rear ← (rear + 1) mod 8', note: 'the wrap law — the index advances, never the riders' },
      { code: '  count ← count + 1', note: 'the census is maintained on every verb, never recomputed' },
      { code: 'DEQUEUE():', note: 'the serving verb — one door, at the front' },
      { code: '  if count = 0: refuse — the bench is empty', note: 'the underflow honesty: 4.1’s spring base, queue edition' },
      { code: '  rider ← bench[front]', note: 'the front names the next served — the longest-waiting rider' },
      { code: '  front ← (front + 1) mod 8', note: 'the same wrap law, running on the other index' },
      { code: '  count ← count - 1 · return rider', note: 'the census falls; the rider leaves on the return' },
    ],
    note: 'Every line is constant work — a test, a write or a read, one index advance, one census move — so both verbs are $O(1)$ whatever the bench holds: 3 riders or 8, the bill is the same handful of arithmetic. The census section walks the witnesses and prices the alternatives this design beat.',
  },

  {
    kind: 'table',
    caption: 'The same tea-stall walk on the ring — the index trace. Each enqueue writes the seat the rear names and advances rear by the wrap law; the dequeue reads seat 0 and advances front. After step 5: front = 1 (Bhaskar’s seat), rear = 4, count = 3 — the pinned tea-stall census, now held as three numbers.',
    head: ['Step', 'Operation', 'The arithmetic', 'front', 'rear', 'count'],
    rows: [
      ['start', 'the empty ring', 'front = rear = 0, nothing seated', '0', '0', '0'],
      ['1', 'enqueue(Anaya)', 'bench[0] ← Anaya · rear ← (0 + 1) mod 8 = 1', '0', '1', '1'],
      ['2', 'enqueue(Bhaskar)', 'bench[1] ← Bhaskar · rear ← (1 + 1) mod 8 = 2', '0', '2', '2'],
      ['3', 'enqueue(Chinmay)', 'bench[2] ← Chinmay · rear ← (2 + 1) mod 8 = 3', '0', '3', '3'],
      ['4', 'enqueue(Divya)', 'bench[3] ← Divya · rear ← (3 + 1) mod 8 = 4', '0', '4', '4'],
      ['5', 'dequeue() — serves Anaya', 'rider ← bench[0] · front ← (0 + 1) mod 8 = 1', '1', '4', '3'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The ring at its pinned examination state: the eight-seat platform bench drawn as a circle, seven riders seated — Isha in seat 0, Chinmay in 2, Divya in 3, Elango in 4, Farida in 5, Gauri in 6, Harish in 7 — with front = 2 marking the next served and rear = 1 marking the one empty seat. The wrap arrow joins seat 7 to seat 0, (7 + 1) mod 8 = 0, and the two verdicts at the foot name the empty seat’s double life: sacrificed in one dialect, countable in the other.',
    svg: ds42RingSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure the way the examination will make you read it: as three numbers and a law. The state drawn is front = 2, rear = 1, count = 7. Those three numbers are the entire state of the structure — exactly as the stack’s whole state was one number, its top index. Chinmay sits at seat 2, so he is next to be served. Seat 1 is empty, so it is where the next enqueue lands. And the wrap arrow is not decoration but law. Whenever any index stands at seat 7, its next advance computes $(7 + 1) \\bmod 8 = 0$ and re-enters the bench at the top. The road that produced this posture is walked step by step in the next section. Hold the state itself in view. What it hides is the most examined trap in this chapter. No secret drawer, no hidden rider list — the three numbers carry the whole state.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the ring — read the drawn state',
    steps: [
      'Take the drawn bench strictly on its own terms: front = 2, rear = 1, count = 7. Three numbers, nothing else. Every question anyone can ask about this ring is answered from them.',
      'So, the next service: the front index names seat 2, and Chinmay sits there. dequeue() would serve Chinmay next, and front would then advance to $(2 + 1) \\bmod 8 = 3$, naming Divya.',
      'Now, the next boarding: the rear index names seat 1 — the one empty seat. So enqueue(Jatin) would write Jatin into seat 1 and advance rear to $(1 + 1) \\bmod 8 = 2$.',
      'Check the census: the seated riders run from front forward around the circle, stopping just before rear — seats 2, 3, 4, 5, 6, 7, 0. That is exactly 7 riders, agreeing with the count: Chinmay, Divya, Elango, Farida, Gauri, Harish, Isha.',
      'Hence the strange posture hiding in the arithmetic: after that enqueue, rear would stand at 2 — and front is already 2 — so rear = front. An innocent-looking equality. The next section shows why it is the whole trouble with rings.',
    ],
    answer: 'front = 2 means Chinmay is served next; rear = 1 means the next rider boards seat 1; the census run — seats 2 through 0, forward — holds exactly the 7 seated riders; and the invited enqueue would set rear = front = 2.',
  },

  {
    kind: 'para',
    text: 'That equality deserves its own paragraph. It is the trap the ring sets for every implementer. On the empty bench, front = rear = 0 — both indices at seat 0, nobody seated anywhere. Now suppose the bench fills completely: eight riders in eight seats. The rear index, advancing one seat past the last rider, wraps all the way around the circle and lands on… front. The full ring and the empty ring wear the same face. Two indices alone cannot tell *nobody is seated* from *every seat is taken*. And a structure that cannot tell its own emptiness from its own fullness is not yet honest. The next section walks the exact road to that posture, and the two honest dialects that resolve it. One pays a seat. One pays a count. Both repairs are honest. Neither is free.',
  },
]

/* Seat 4.2 — “The Queue Family: FIFO, the Deque, the Priority Queue”.
   Part B: the family-plate builder ds42FamilyPlateSvg() (three panels — the
   FIFO line, the deque’s two-ended gate, the priority ladder) + the MIDDLE
   third: the road to the pinned false-full state of pins B03/B04, the two
   honest dialects (the one-slot sacrifice against the count), the seated
   census derivation and where it goes blind, the O(1) census of B09 with
   the shifting-dequeue counter-witness and the linked tail pointer, and
   the deque of B05 with its four verbs and Illustration 2. */

/* ------------------------------------------------------------------ */
/* THE QUEUE FAMILY PLATE — three panels on one platform: (1) the      */
/* FIFO line at the tea stall after the walk — Bhaskar → Chinmay →     */
/* Divya, front = Bhaskar, length 3, one door out and one door in;     */
/* (2) the deque as the platform’s two-ended gate — pushFront and     */
/* popFront at the near end, pushBack and popBack at the far end,     */
/* both ends live; (3) the priority queue as the waitlist’s ladder —   */
/* tier 1 the VIP quota, tier 2 the elderly, tier 3 the FIFO line,    */
/* arrival order only the tiebreak, the O(n) scan priced and ch.6’s   */
/* O(log n) heap named as the doorstep.                                */
/* ------------------------------------------------------------------ */
function ds42FamilyPlateSvg(): string {
  const W = 960
  const H = 688
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, size = 10): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const half = size * 0.45
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + color + '" stroke-width="1.8"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' +
      (x2 - ux * size + px * half).toFixed(1) + ',' + (y2 - uy * size + py * half).toFixed(1) + ' ' +
      (x2 - ux * size - px * half).toFixed(1) + ',' + (y2 - uy * size - py * half).toFixed(1) +
      '" fill="' + color + '"/>'
    )
  }
  const riderBox = (x: number, y: number, name: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="108" height="46" rx="8" fill="none" stroke="#334155" stroke-width="1.4"/>' +
    '<text x="' + (x + 54) + '" y="' + (y + 29) +
    '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + name + '</text>'

  const bY = 118
  const b1 = 350
  const b2 = 486
  const b3 = 622

  /* panel 3 — the priority ladder */
  const tier = (yTop: number, fill: string, stroke: string, textFill: string, label: string): string =>
    '<rect x="200" y="' + yTop + '" width="730" height="30" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
    '<text x="565" y="' + (yTop + 20) +
    '" text-anchor="middle" font-size="13" font-weight="700" fill="' + textFill + '">' + label + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The queue family plate in three panels. First, the queue: the FIFO line at the tea stall — dequeue serves the front where Bhaskar waits, enqueue boards at the rear behind Divya, the line reading Bhaskar, Chinmay, Divya with front Bhaskar and length 3. Second, the deque: the platform’s two-ended gate — pushFront and popFront at the front end, pushBack and popBack at the rear end, both ends live, all four verbs first-class. Third, the priority queue: the waitlist’s ladder — tier 1 the VIP quota served first whenever it arrived, tier 2 the elderly next, tier 3 the FIFO line last, arrival order only the tiebreak, the honest price an O(n) scan per serve and chapter 6’s heap promising O(log n)." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE QUEUE FAMILY PLATE — three disciplines on one platform</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">the FIFO line · the two-ended gate · the priority ladder — the same bench, three contracts</text>' +

    '<rect x="16" y="64" width="928" height="176" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="90" font-size="13" font-weight="700" fill="#1e293b">1 · THE QUEUE — the FIFO line at the tea stall</text>' +
    '<text x="' + (b1 + 54) + '" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">front — served next</text>' +
    '<text x="' + (b3 + 54) + '" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">rear — boards here</text>' +
    riderBox(b1, bY, 'Bhaskar') +
    riderBox(b2, bY, 'Chinmay') +
    riderBox(b3, bY, 'Divya') +
    '<text x="32" y="134" font-size="13" font-weight="700" fill="#7c3aed">DEQUEUE</text>' +
    '<text x="32" y="152" font-size="12" fill="#334155">serves the front —</text>' +
    '<text x="32" y="170" font-size="12" fill="#334155">Bhaskar alights next</text>' +
    arrow(342, 141, 252, 141, '#7c3aed') +
    '<text x="770" y="134" font-size="13" font-weight="700" fill="#059669">ENQUEUE</text>' +
    '<text x="770" y="152" font-size="12" fill="#334155">boards at the rear —</text>' +
    '<text x="770" y="170" font-size="12" fill="#334155">a rider joins behind Divya</text>' +
    arrow(766, 141, 738, 141, '#059669') +
    '<text x="480" y="192" text-anchor="middle" font-size="12" fill="#1e293b">after the walk: Bhaskar → Chinmay → Divya · front = Bhaskar · length 3</text>' +
    '<text x="480" y="214" text-anchor="middle" font-size="12" fill="#64748b">one door out at the front, one door in at the rear — arrival order is service order</text>' +

    '<rect x="16" y="256" width="928" height="176" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="282" font-size="13" font-weight="700" fill="#1e293b">2 · THE DEQUE — the platform’s two-ended gate</text>' +
    '<text x="' + (b1 + 54) + '" y="298" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the front end</text>' +
    '<text x="' + (b3 + 54) + '" y="298" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the rear end</text>' +
    riderBox(b1, 306, 'Divya') +
    riderBox(b2, 306, 'Elango') +
    riderBox(b3, 306, 'Farida') +
    '<text x="32" y="322" font-size="12" font-weight="700" fill="#059669">PUSH-FRONT</text>' +
    '<text x="32" y="340" font-size="12" fill="#334155">boards at the front</text>' +
    arrow(190, 318, 340, 318, '#059669') +
    '<text x="32" y="366" font-size="12" font-weight="700" fill="#7c3aed">POP-FRONT</text>' +
    '<text x="32" y="384" font-size="12" fill="#334155">alights at the front</text>' +
    arrow(344, 348, 194, 348, '#7c3aed') +
    '<text x="770" y="322" font-size="12" font-weight="700" fill="#059669">PUSH-BACK</text>' +
    '<text x="770" y="340" font-size="12" fill="#334155">boards at the rear</text>' +
    arrow(762, 318, 736, 318, '#059669') +
    '<text x="770" y="366" font-size="12" font-weight="700" fill="#7c3aed">POP-BACK</text>' +
    '<text x="770" y="384" font-size="12" fill="#334155">alights at the rear</text>' +
    arrow(736, 348, 762, 348, '#7c3aed') +
    '<text x="480" y="404" text-anchor="middle" font-size="12" fill="#1e293b">both ends live — pushFront · pushBack · popFront · popBack: four first-class verbs, every one O(1)</text>' +
    '<text x="480" y="424" text-anchor="middle" font-size="12" fill="#64748b">not a stack glued to a queue — either end boards, either end alights, in any order</text>' +

    '<rect x="16" y="448" width="928" height="224" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="476" font-size="13" font-weight="700" fill="#1e293b">3 · THE PRIORITY QUEUE — the waitlist’s ladder</text>' +
    tier(496, '#d97706', '#334155', '#ffffff', 'tier 1 — the VIP quota · boards first, whenever it arrived') +
    tier(536, '#2563eb', '#334155', '#ffffff', 'tier 2 — the elderly · boards before the FIFO line') +
    tier(576, 'none', '#334155', '#1e293b', 'tier 3 — the FIFO line · everyone else, in arrival order') +
    '<text x="32" y="507" font-size="12" font-weight="700" fill="#1e293b">served 1st</text>' +
    '<text x="32" y="523" font-size="12" fill="#64748b">whenever it arrived</text>' +
    '<text x="32" y="547" font-size="12" font-weight="700" fill="#1e293b">served 2nd</text>' +
    '<text x="32" y="563" font-size="12" fill="#64748b">still ahead of the line</text>' +
    '<text x="32" y="587" font-size="12" font-weight="700" fill="#1e293b">served last</text>' +
    '<text x="32" y="603" font-size="12" fill="#64748b">arrival order only here</text>' +
    '<text x="32" y="634" font-size="12" fill="#334155">arrival order survives only as the tiebreak inside a tier — the ladder outranks the clock</text>' +
    '<text x="32" y="654" font-size="12" fill="#334155">the honest price: serve-the-highest scans the unsorted waitlist — O(n) per serve; ch.6’s heap will serve in O(log n)</text>' +
    '</svg>'
  )
}

export const blocks42b: Block[] = [
  { kind: 'heading', text: 'The false-full trap — one empty seat, two honest verdicts' },

  {
    kind: 'para',
    text: 'Walk the road to the trapped state. Every index on the way is a step the examination loves. The morning stands where the tea-stall walk left it: Bhaskar at the front, three riders seated, front = 1, rear = 4, count = 3. The evening rush now arrives in order — Elango, Farida, Gauri, Harish. Four enqueues walk rear from seat 4 up to seat 7 and then through the joint. Harish takes seat 7, and rear computes $(7 + 1) \\bmod 8 = 0$ — the wrap, live and pinned. Isha is next and lands in seat 0, the very seat Anaya vacated at dawn. Rear advances to 1, and the count reaches 8. Every seat taken — the honest full — and look at the indices: front = rear = 1, wearing the empty ring’s face on the fullest bench of the day. One more dequeue serves Bhaskar from seat 1. Front advances to $(1 + 1) \\bmod 8 = 2$. The count falls to 7. The bench now sits exactly as the figure drew it: front = 2, rear = 1, seven riders, one empty seat — and the trap armed. Walk the road once more yourself, slowly. Every number on it is a step the examination loves.',
  },

  {
    kind: 'table',
    caption: 'The road to the trap — the index trace continued from front = 1, rear = 4, count = 3. Four evening enqueues walk rear up to seat 7 and through the joint — (7 + 1) mod 8 = 0 — Isha’s enqueue fills the eighth seat (count = 8, front = rear, the ambiguity arriving), and Bhaskar’s dequeue lands the bench on the pinned state: front = 2, rear = 1, count = 7.',
    head: ['Step', 'Operation', 'The arithmetic', 'front', 'rear', 'count'],
    rows: [
      ['6', 'enqueue(Elango)', 'bench[4] ← Elango · rear ← (4 + 1) mod 8 = 5', '1', '5', '4'],
      ['7', 'enqueue(Farida)', 'bench[5] ← Farida · rear ← (5 + 1) mod 8 = 6', '1', '6', '5'],
      ['8', 'enqueue(Gauri)', 'bench[6] ← Gauri · rear ← (6 + 1) mod 8 = 7', '1', '7', '6'],
      ['9', 'enqueue(Harish) — the wrap', 'bench[7] ← Harish · rear ← (7 + 1) mod 8 = 0', '1', '0', '7'],
      ['10', 'enqueue(Isha) — the honest full', 'bench[0] ← Isha · rear ← (0 + 1) mod 8 = 1', '1', '1', '8'],
      ['11', 'dequeue() — serves Bhaskar', 'rider ← bench[1] · front ← (1 + 1) mod 8 = 2', '2', '1', '7'],
    ],
  },

  {
    kind: 'para',
    text: 'Now look at what the arithmetic was hiding. Seven riders sit in eight seats. Seat 1 stands empty. The next enqueue would legally write a rider there. Yet the ring *looks* full — and the looking is the trap. The empty bench was front = rear. Step 10 above showed that the honestly full bench is front = rear too. The two indices collapse onto each other at both extremes, and the lazy fullness test *are the indices equal?* answers the same word for both. Two numbers that cannot tell zero riders from eight are two numbers short of a structure. So every honest implementation must answer the fullness question some other way. There are exactly two honest answers — two dialects, as this chapter calls them. Both are right. They pay different prices, and the examination asks about both. Say it plainly: the same ring can honestly say full and not full, depending on its law.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE FALSE-FULL TRAP — front = 2, rear = 1, count = 7',
    text: 'The pinned state of this chapter: seven riders in eight seats, and the ring *looks* full — because in the one-slot-sacrifice dialect it is declared full. $(1 + 1) \\bmod 8 = 2 = \\text{front}$: the fullness condition fires with a seat physically empty. The name is honest. The fullness is false as a fact about seats, true as a fact about the dialect’s law. Two repairs exist, and both are examinable. One: refuse the eighth rider forever — full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$. Two: carry a count and call the ring full only at count = 8 — in that dialect this state is NOT full, and the next rider boards seat 1. Never answer a fullness question about a circular queue without first asking *which dialect?*',
  },

  {
    kind: 'para',
    text: 'The first dialect refuses to ever fill the bench. Declare the ring full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — that is, when exactly one free seat remains, the seat the rear is pointing at — and refuse the enqueue that would take it. The cost is printed on the bench for everyone to read. An eight-seat ring serves at most 7 riders. One seat is sacrificed for the life of the structure, standing empty even in the evening rush. The purchase is an unambiguous emptiness. Because the eighth rider is never admitted, the rear can never lap all the way around onto the front. So front = rear means empty, and only empty. Both tests the structure needs — empty and full — collapse into single comparisons of the two indices, and no census rides along on every verb. This is the dialect most shipped implementations actually run. Its verdict at the pinned state is FULL, with seat 1 empty: the sacrificed seat, doing its job. One seat always rests, so the two numbers never lie.',
  },

  {
    kind: 'para',
    text: 'The second dialect pays in bookkeeping instead of seating. Carry a third number — the count, the census — and maintain it on every verb. Enqueue adds one. Dequeue subtracts one. Empty is count = 0. Full is count = 8. And the indices are free to lap each other, because the count alone tells the two faces of front = rear apart. At the pinned state the two dialects give opposite verdicts on the same rider. The sacrifice dialect has already declared the ring full — $(1 + 1) \\bmod 8 = 2 = \\text{front}$, the test fires. The count dialect looks at count = 7, sees that full means count = 8, and seats the next rider in seat 1 without a murmur. The count-carrying ring serves all eight seats — that is its whole point. And its honest full state, all eight riders seated, sits at front = rear with count = 8: a posture the sacrifice dialect cannot ever reach, readable only because the count is carried. Three numbers, all eight seats, no ambiguity — that is the deal this dialect signs.',
  },

  {
    kind: 'formula',
    name: 'The two fullness verdicts — the dialect laws',
    latex: '\\text{sacrifice: full} \\iff (\\text{rear} + 1) \\bmod 8 = \\text{front} \\qquad \\text{count: full} \\iff \\text{count} = 8',
    note: 'At front = 2, rear = 1, count = 7 the sacrifice dialect says full — $(1 + 1) \\bmod 8 = 2 = \\text{front}$, the test firing with a seat empty — while the count dialect says count = 7 is not full, since full means 8. One empty seat, two honest verdicts. The emptiness tests agree everywhere: front = rear (sacrifice) and count = 0 (count).',
  },

  {
    kind: 'algorithm',
    title: 'THE SACRIFICE DIALECT’S ENQUEUE — the law that keeps one seat forever empty',
    lines: [
      { code: 'ENQUEUE(rider) — the one-slot sacrifice:', note: 'capacity 7 of the 8 seats' },
      { code: '  if (rear + 1) mod 8 = front: refuse — full', note: 'the full test: at front = 2, rear = 1 it reads (1 + 1) mod 8 = 2 = front — it fires with seat 1 empty' },
      { code: '  bench[rear] ← rider', note: 'the write, when the test passes' },
      { code: '  rear ← (rear + 1) mod 8', note: 'the advance — no count is carried anywhere in this dialect' },
      { code: 'IS-EMPTY():', note: 'the purchased clarity' },
      { code: '  return front = rear', note: 'with the eighth rider never admitted, this can only mean empty — never full' },
    ],
    note: 'The dialect pays one seat of capacity to make emptiness a single comparison. Its verdict at the pinned state — front = 2, rear = 1, seven riders, seat 1 empty — is FULL: the false-full verdict, honest under its own law, and the price the figure names at its foot.',
  },

  {
    kind: 'derivation',
    title: 'The seated census — and where the arithmetic goes blind',
    statement: 'How many riders sit between front and rear on an eight-seat ring — and can the two indices alone always answer the question?',
    steps: [
      {
        label: 'The seated run',
        formula: '\\text{seated} = \\text{front}, \\, \\text{front}+1, \\, \\ldots, \\, \\text{rear}-1 \\pmod 8',
        explanation: 'The riders run from the front index forward, seat by seat around the circle, stopping just before the rear index. The seat the rear names is the next to fill — never a seated one.',
      },
      {
        label: 'Count the run',
        formula: '\\text{count} = (\\text{rear} - \\text{front} + 8) \\bmod 8',
        explanation: 'Walking from front up to rear crosses (rear − front) seats. The + 8 before the mod repairs the arithmetic whenever rear has wrapped around behind front.',
      },
      {
        label: 'Check the pinned state',
        formula: '(1 - 2 + 8) \\bmod 8 = 7',
        explanation: 'Front = 2, rear = 1: the formula returns 7. Seats 2, 3, 4, 5, 6, 7 and 0 are seated — agreeing exactly with the carried count and with the figure.',
      },
      {
        label: 'Now check the honest full',
        formula: '(2 - 2 + 8) \\bmod 8 = 0',
        explanation: 'The count dialect at count = 8 sits at front = rear = 2, and the formula returns 0, not 8. The mod arithmetic cannot tell zero riders from eight. It answers 0 for both faces of the collapsed indices.',
      },
    ],
    result: 'The census formula is honest for every count from 0 through 7, and exactly at the full ring it goes blind: **the indices alone can never distinguish empty from full** — which is the false-full trap’s entire cause, and the reason one dialect buys a count and the other declines the eighth seat.',
  },

  {
    kind: 'table',
    caption: 'One state, two verdicts — the dialect ledger at front = 2, rear = 1, count = 7, with the rider Jatin waiting to board.',
    head: ['Dialect', 'The full test', 'Verdict at the pinned state', 'Capacity', 'The standing price'],
    rows: [
      ['the one-slot sacrifice', '(rear + 1) mod 8 = front — here (1 + 1) mod 8 = 2 = front', 'FULL — Jatin is refused; seat 1 stays empty', '7 of 8 seats', 'one seat, forever — bought: front = rear means empty, unambiguously'],
      ['the count', 'count = 8 — here count = 7', 'NOT FULL — Jatin boards seat 1: rear advances to 2, count to 8', 'all 8 seats', 'one count, maintained on every verb — bought: the census tells 0 riders from 8'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The trade named — a seat against a count',
    text: 'There is no free dialect. The sacrifice ring spends one seat of capacity to keep its whole state in two indices. The count ring spends a third number — written on every single operation — to use every seat. Neither is wrong. They are two answers to *what is cheaper here, space or bookkeeping?* The discipline is to name the price before shipping the code. The examination’s version of this trade: given a fullness test, say which dialect it belongs to. Given a capacity, say which dialect caps it there. 7 of 8 or all 8 — the number names the dialect every single time. Read the capacity, name the law. That is the whole trade.',
  },

  { kind: 'heading', text: 'The census — two index moves against seven shifts' },

  {
    kind: 'para',
    text: 'With the dialects named, the census can be taken honestly. The ring’s enqueue is one test, one write and one advance: bench[rear] ← rider, rear ← (rear + 1) mod 8, count ← count + 1. The ring’s dequeue is one read and one advance. Nothing in either verb depends on how many riders are seated. 3 riders, 7 riders, the full 8 — the work is the same constant handful of arithmetic. So both verbs are $O(1)$, and the ring keeps the promise the naive layout broke. Set the counter-witness beside it. The shifting dequeue on the full bench re-seats 7 riders to keep the front pinned at index 0. The ring’s dequeue re-seats nobody and moves front instead. The same slab of chapter 2, the same seats — and the entire difference is *who moves*: the riders or the numbers. The naive layout’s sin was not the array. It was making the array’s contents do the bookkeeping. Let the numbers move. Let the riders sit. That is the whole design.',
  },

  {
    kind: 'para',
    text: 'The naive layout has a second face worth naming. It explains why the ring is *circular* rather than merely two-indexed. Refuse the shifting and simply let front advance. The served seats at the head of the array are left empty. Rear climbs toward the last seat — and the layout dies at the right end. Rear stands at seat 7 with seats 0 through 6 half-empty behind it. In a plain array the next enqueue has no legal seat. The bench is not full; it is merely *shaped wrong* — its free seats stranded on the wrong side of the array’s end. The wrap is the cure, and it is nothing more than the arithmetic already pinned: $(7 + 1) \\bmod 8 = 0$ sends rear around to reuse seat 0. The array’s ends are joined into a circle. The stranded head becomes the filling tail. And the bench never runs out of legal seats while the count is honest. The ring is not a fancier array. It is the same array with the topology of its indices repaired. Same seats, new shape — and the shape is what makes it a circle.',
  },

  {
    kind: 'table',
    caption: 'The queue census — one contract, three layouts. The witnesses: the shifting dequeue’s 7 re-seatings on the full bench; the ring’s two index moves; the tail pointer’s two writes.',
    head: ['Verb', 'The naive linear array', 'The ring — 8 seats', 'The linked queue'],
    rows: [
      ['enqueue', '$O(1)$ — one write at the next free seat, until the array ends', '$O(1)$ — one write plus the wrap advance, $(\\text{rear} + 1) \\bmod 8$', '$O(1)$ — two pointer writes at the tail, no walk'],
      ['dequeue', '$O(n)$ — the shifting counter-witness: 7 riders re-seated on the full bench, $n - 1$ in general', '$O(1)$ — one read plus the wrap advance', '$O(1)$ — one re-direction at the head'],
      ['fullness', 'rear runs off the last seat — the drift death', 'the two dialects: the sacrifice test or the count', 'no declared capacity — only the free store running empty'],
      ['the standing price', 'a shift on every dequeue', 'fixed capacity: 7 or 8 of 8 seats, per dialect', 'one pointer field per rider, always'],
    ],
  },

  {
    kind: 'para',
    text: 'And the couplings of chapter 3 price the same contract differently. That is worth its own paragraph, because the comparison completes the census. A linked queue keeps a head pointer at the front, where dequeue is the head’s single re-direction: $O(1)$, exactly the list’s delete-at-known-node. Enqueue is the reason the **tail pointer** exists at all. On a bare linked list, finding the last node costs the whole traversal, $O(n)$ — the walk from the engine to the van, every time a rider joined. The tail pointer holds the van’s address permanently. The enqueue becomes: claim one node, write its payload, aim the old tail’s coupling at it, re-aim tail. Two pointer writes, $O(1)$, *without the walk*. The tail pointer is a purchase — one stored pointer whose entire job is to buy the enqueue off the traversal. So priced, the two substrates split the bill the same way. The ring pays its fixed capacity and its dialect arithmetic. The linked queue pays one pointer field per rider and the free store’s limits — but it never refuses a rider for capacity’s sake: the overflow honesty chapter 3 earned, standing beside the ring’s honest refusal. Two substrates, one contract, two bills — and both bills are cheap at the verbs that matter.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) census, pinned',
    text: 'The ring’s enqueue and dequeue are both $O(1)$ — two index moves and one write or read, no rider ever re-seated, whatever the bench holds. The counter-witness stands named: the naive linear queue’s dequeue shifts the block behind the served seat — 7 re-seatings on the full eight-seat bench, $n - 1$ in general. That is chapter 2’s ripple reborn inside a queue. The linked queue matches the ring verb for verb at $O(1)$, paying a pointer per node. Its tail pointer is the specific purchase that keeps the enqueue off the $O(n)$ walk. FIFO does not require slowness anywhere. The discipline and the census are independent choices.',
  },

  { kind: 'heading', text: 'The deque — the platform’s two-ended gate' },

  {
    kind: 'para',
    text: 'The platform’s boarding gate, at rush hour, runs a different discipline from the tea stall: it opens at *both* ends. A rider late for the front carriage boards through the near end. A rider whose coach sits at the rear boards through the far end. And either end will let a rider alight. The structure this demands is the **deque** — the double-ended queue. The name is plain spelling: DEQUE, Double-Ended QUEue. Its contract is the queue’s with one clause reversed: insertion and deletion are permitted at *either* end. The four verbs are the family’s most-named quartet. **pushFront** and **pushBack** board a rider at the front or the rear. **popFront** and **popBack** alight a rider at either end. On the ring, all four are the wrap law running forward or backward, and all four stay $O(1)$. Two doors, four verbs — and not one of them costs more than the queue’s two.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'deque', def: 'The double-ended queue: insertion and deletion permitted at both ends — the platform gate that opens on both sides. The stack and the queue are both two-verb restrictions of it.' },
      { term: 'pushFront', def: 'Board at the front end. On the ring, the front index retreats one seat and the rider takes it: $(\\text{front} + 8 - 1) \\bmod 8$.' },
      { term: 'pushBack', def: 'Board at the rear end. This is the queue’s own enqueue, unchanged: write the seat rear names, advance rear.' },
      { term: 'popFront', def: 'Alight at the front end. This is the queue’s own dequeue, unchanged: read the seat front names, advance front.' },
      { term: 'popBack', def: 'Alight at the rear end. On the ring, the rear index retreats one seat past the last rider, who then leaves: $(\\text{rear} + 8 - 1) \\bmod 8$.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now the census the examination phrases as a trap: a deque is **not** a stack glued to a queue. The tempting picture is LIFO at one end, FIFO at the other, two disciplines sharing one bench. That picture is exactly wrong, because it fixes each end into a single role: this end boards, that end serves. In a true deque both ends live fully. The *same* rider set can take a pushFront in one breath and a popBack in the next. Either end will do either job at any moment. What the glued picture nearly notices is the restriction family, and that family is worth naming precisely — it is the family tree of this whole chapter. Close the deque’s front end for boarding and you have the queue: pushBack in, popFront out. Close the rear end for alighting and you have the stack: pushBack in, popBack out, last in first out. 4.1’s entire lesson lives inside this gate as a two-verb subset. The deque is the generalisation both disciplines live within: four first-class verbs, no fixed roles, both ends alive. Learn the one gate, and you own the queue and the stack inside it.',
  },

  {
    kind: 'algorithm',
    title: 'THE FOUR VERBS — the deque on the ring (count dialect)',
    lines: [
      { code: 'PUSH-FRONT(rider):', note: 'board at the near end' },
      { code: '  front ← (front + 8 - 1) mod 8 · bench[front] ← rider', note: 'the front index retreats one seat — the wrap law run backward — then the rider takes it' },
      { code: 'PUSH-BACK(rider):', note: 'board at the far end — the queue’s own enqueue, unchanged' },
      { code: '  bench[rear] ← rider · rear ← (rear + 1) mod 8', note: 'the write, then the advance' },
      { code: 'POP-FRONT():', note: 'alight at the near end — the queue’s own dequeue, unchanged' },
      { code: '  rider ← bench[front] · front ← (front + 1) mod 8', note: 'the read, then the advance' },
      { code: 'POP-BACK():', note: 'alight at the far end' },
      { code: '  rear ← (rear + 8 - 1) mod 8 · rider ← bench[rear]', note: 'the rear index retreats past the last rider, who then alights' },
    ],
    note: 'All four verbs are the wrap law running forward or backward — constant arithmetic either way, $O(1)$ each. Restricted to PUSH-BACK + POP-FRONT the deque IS a queue; restricted to PUSH-BACK + POP-BACK it IS a stack: 4.1’s discipline lives inside this gate as a two-verb subset, which is precisely why the deque is not a stack glued to a queue but the generalisation both live within.',
  },

  {
    kind: 'table',
    caption: 'The deque walk — all four verbs exercised on the platform gate. Boarding and alighting happen at either end; every after-state is a line whose two ends both moved. Each verb is the wrap law forward or backward: $O(1)$ each.',
    head: ['Step', 'Operation', 'The gate after (front → rear)', 'What moved'],
    rows: [
      ['start', '—', 'Divya → Elango → Farida', 'front = Divya · rear = Farida'],
      ['1', 'pushFront(Chinmay)', 'Chinmay → Divya → Elango → Farida', 'Chinmay boards at the front end'],
      ['2', 'pushBack(Gauri)', 'Chinmay → Divya → Elango → Farida → Gauri', 'Gauri boards at the rear end'],
      ['3', 'popBack() — serves Gauri', 'Chinmay → Divya → Elango', 'Gauri alights at the rear end'],
      ['4', 'popFront() — serves Chinmay', 'Divya → Elango', 'Chinmay alights at the front end'],
      ['5', 'popFront() — serves Divya', 'Elango', 'the front serves on, queue-style'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the trace once more at the level of the arithmetic. That is where the honesty lives. pushFront computed $(\\text{front} + 8 - 1) \\bmod 8$ — the front index *retreating*. popBack computed the same retreat for rear. And pushBack and popFront are the queue’s own advances, unchanged from the start of this lesson. Nothing new was bought to run the gate. The ring already owned both directions of both indices, and the deque simply uses them. The one real cost is bookkeeping. With two indices moving in two directions, the fullness question sharpens rather than dulls. Most implementations carry the count dialect here, because a sacrifice rule at two independently moving boundaries is a subtlety few care to defend in an examination hall. The census stays clean: four verbs, all constant arithmetic, $O(1)$ each. The family’s most flexible member prices not one unit more than its strictest sibling. Flexibility, it turns out, can be free.',
  },

  {
    kind: 'figure',
    caption: 'The queue family plate: the FIFO line at the tea stall — one door out at the front, one door in at the rear, the line after the walk reading Bhaskar → Chinmay → Divya with front = Bhaskar and length 3; the deque as the platform’s two-ended gate — all four verbs first-class, both ends live, every one O(1); and the priority queue as the waitlist’s ladder — tier 1 boards first whenever it arrived, arrival order only the tiebreak, the O(n) scan the honest price and ch.6’s O(log n) heap the doorstep.',
    svg: ds42FamilyPlateSvg(),
  },

  {
    kind: 'para',
    text: 'Read the three panels as one family tree rather than three structures. The left panel is the discipline of this lesson’s first half: two ends, one direction each, arrival order sacred — the line that minimises the worst wait. The middle panel keeps the two ends and frees the directions: the generalisation, flexible at both ends and still $O(1)$ everywhere. The right panel breaks arrival order *on purpose*. Each rider carries a priority, and the serve verb consults the ladder before it consults the clock. That third discipline has its own name, its own contract and its own honest price. It is the last section’s whole subject — the priority queue, the waitlist that jumps the line. The plate is the family portrait. Read it left to right and you have read the lesson.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the family plate — three disciplines, one platform',
    steps: [
      'Take the left panel first: the FIFO line. dequeue serves only the front, where Bhaskar waits. enqueue only boards at the rear, behind Divya. And the after-state of every operation is still the arrival order with its front removed: Bhaskar → Chinmay → Divya, length 3.',
      'So, the middle panel: the two-ended gate. The same bench, but all four verbs live. pushFront boards Chinmay at the near end in one $O(1)$ retreat of the front index. popBack alights Gauri at the far end in one $O(1)$ retreat of rear. Either end boards; either end alights.',
      'Now, the right panel: the ladder. A rider’s tier, not their arrival, decides the boarding order. Tier 1’s VIP quota boards first whenever it joined the list. The elderly board second. And only inside tier 3 does arrival order rule at all, as the tiebreak.',
      'Check the family census: the queue is pushBack + popFront with the front sealed for boarding. The stack is pushBack + popBack with the front sealed entirely. 4.1’s discipline is a two-verb subset of the middle panel — not a component glued beside it.',
      'Hence the plate’s one-line law: the queue fixes the doors and the directions. The deque frees the directions. The priority queue replaces the clock with a key. Three contracts on one bench, every member $O(1)$ per verb — except the ladder’s honest $O(n)$ scan.',
    ],
    answer: 'The queue: one door in, one door out, FIFO sacred — front = Bhaskar, length 3. The deque: both doors, both directions, four first-class verbs, all $O(1)$. The priority queue: the tier outranks the clock, and arrival order survives only as the tiebreak.',
  },

  {
    kind: 'para',
    text: 'The ladder’s price is the one number in the family left unpinned. It deserves a section rather than a caption. How much does it cost to always serve the most important rider first? The answer is this chapter’s last honesty — and the doorstep to chapter 6. Let us price it.',
  },
]

/* Seat 4.2 — “The Queue Family: FIFO, the Deque, the Priority Queue”.
   Part C: the LAST third — the priority waitlist of pins B06/B07 (the VIP
   quota and the elderly board before the FIFO line regardless of arrival;
   the unsorted array’s O(n) scan against ch.6’s O(log n) heap doorstep),
   the application census of B08 (the printer spool, the OS ready queue,
   the BFS frontier of ch.8, the call stack’s LIFO), the GATE lens of B10,
   the close forward to 4.3 — then the quiz (key [3, 0, 2, 1, 3]) and the
   exercises, with the two SOLUTION builders: ds42IndexTraceSvg() (the
   dialect duel — one arrival, two verdicts, the enqueue arithmetic drawn
   step by step) and ds42ReadyQueueSvg() (the ready-queue panel). */

/* ------------------------------------------------------------------ */
/* THE DIALECT DUEL (solution figure) — the same arrival run through   */
/* both fullness tests at the pinned state front = 2, rear = 1,        */
/* count = 7: the sacrifice dialect’s test (rear + 1) mod 8 = (1 + 1)  */
/* mod 8 = 2 = front fires FULL and the rider is refused; the count    */
/* dialect passes at count = 7, boards Jatin at seat 1, advances rear  */
/* to (1 + 1) mod 8 = 2 and the count to 8 — landing on front = rear  */
/* = 2, the honest full that only the carried count can read.         */
/* ------------------------------------------------------------------ */
function ds42IndexTraceSvg(): string {
  const W = 960
  const H = 520
  const row = (
    x: number,
    top: number,
    h: number,
    n: number,
    line1: string,
    line2: string,
  ): string =>
    '<rect x="' + x + '" y="' + top + '" width="420" height="' + h + '" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<circle cx="' + (x + 20) + '" cy="' + (top + h / 2) + '" r="11" fill="#e2e8f0"/>' +
    '<text x="' + (x + 20) + '" y="' + (top + h / 2 + 4) +
    '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + (x + 40) + '" y="' + (top + 22) +
    '" font-size="12.5" font-weight="700" fill="#1e293b">' + line1 + '</text>' +
    '<text x="' + (x + 40) + '" y="' + (top + h - 14) +
    '" font-size="12" fill="#334155">' + line2 + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The dialect duel: one arrival, two verdicts, at the ring state front = 2, rear = 1, count = 7. Left panel, the one-slot sacrifice — the full test reads (rear plus 1) mod 8 = (1 plus 1) mod 8 = 2, which equals front, so the verdict is full and the rider Jatin is refused with seat 1 left empty: the sacrificed seat. Right panel, the count dialect — count = 7 is not full, so Jatin boards seat 1, rear advances to (1 plus 1) mod 8 = 2 and the count to 8, landing on front = rear = 2 with count = 8: the honest full, readable only because the count is carried." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE DIALECT DUEL — one arrival, two verdicts</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">the ring at front = 2, rear = 1, count = 7 — the rider Jatin steps up to board seat 1</text>' +
    '<rect x="16" y="72" width="452" height="380" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="32" y="98" font-size="13" font-weight="700" fill="#dc2626">THE ONE-SLOT SACRIFICE — capacity 7</text>' +
    row(32, 112, 60, 1, 'the arrival', 'Jatin steps up — enqueue(Jatin) is called') +
    row(32, 180, 60, 2, 'the full test', '(rear + 1) mod 8 = (1 + 1) mod 8 = 2 = front — it fires') +
    row(32, 248, 60, 3, 'the verdict', 'FULL — Jatin is refused; seat 1 stays empty') +
    row(32, 316, 60, 4, 'the state', 'front = 2 · rear = 1 · count = 7 — a seat spent on certainty') +
    '<text x="32" y="404" font-size="12" font-weight="700" fill="#dc2626">front = rear means empty, unambiguously — bought with a seat</text>' +
    '<rect x="492" y="72" width="452" height="380" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="508" y="98" font-size="13" font-weight="700" fill="#059669">THE COUNT DIALECT — capacity 8</text>' +
    row(508, 112, 52, 1, 'the arrival', 'Jatin steps up — enqueue(Jatin) is called') +
    row(508, 172, 52, 2, 'the full test', 'count = 7, and full means count = 8 — room remains') +
    row(508, 232, 52, 3, 'the write', 'bench[1] ← Jatin — the empty seat is taken') +
    row(508, 292, 52, 4, 'the advance', 'rear ← (1 + 1) mod 8 = 2 · count ← 8') +
    row(508, 352, 52, 5, 'the state', 'front = 2 · rear = 2 · count = 8 — the honest full') +
    '<text x="508" y="426" font-size="12" font-weight="700" fill="#059669">front = rear = 2 — only the count says full, not empty</text>' +
    '<rect x="16" y="468" width="928" height="36" rx="8" fill="#e2e8f0"/>' +
    '<text x="480" y="491" text-anchor="middle" font-size="12.5" fill="#1e293b">the same ring, the same arrival — one dialect spends a seat to stay unambiguous, the other spends a count to serve all 8</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE READY QUEUE (solution figure) — the OS application: jobs J1    */
/* through J4 wait in the ready queue, arrivals J5 · J6 · J7 enqueue   */
/* at the rear, the CPU dispatches the front; the service ledger       */
/* replays the arrival order end to end; the foot panels name the     */
/* printer spool, ch.8’s BFS frontier riding a queue, and the call    */
/* stack’s LIFO against the line’s FIFO.                               */
/* ------------------------------------------------------------------ */
function ds42ReadyQueueSvg(): string {
  const W = 960
  const H = 560
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, size = 10): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const half = size * 0.45
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' +
      (x2 - ux * size + px * half).toFixed(1) + ',' + (y2 - uy * size + py * half).toFixed(1) + ' ' +
      (x2 - ux * size - px * half).toFixed(1) + ',' + (y2 - uy * size - py * half).toFixed(1) +
      '" fill="' + color + '"/>'
    )
  }
  const jobBox = (x: number, name: string): string =>
    '<rect x="' + x + '" y="137" width="92" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="' + (x + 46) + '" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + name + '</text>'

  const census = (x: number, heading: string, lines: string[]): string => {
    let s =
      '<rect x="' + x + '" y="300" width="300" height="236" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
      '<text x="' + (x + 16) + '" y="324" font-size="12.5" font-weight="700" fill="#1e293b">' + heading + '</text>'
    for (let i = 0; i < lines.length; i++) {
      s +=
        '<text x="' + (x + 16) + '" y="' + (346 + i * 20) +
        '" font-size="12" fill="#334155">' + lines[i] + '</text>'
    }
    return s
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The ready queue: the operating system’s FIFO line. Jobs J5, J6 and J7 arrive and enqueue at the rear of a four-job ready queue — J1, J2, J3, J4 — while the CPU dispatches the front job; the front tag marks J1 as dispatched next and the rear tag marks J4 as the last arrived. The service ledger replays the arrival order J1 through J4 end to end, and the foot panels name the printer spool, chapter 8’s BFS frontier riding a queue, and the call stack’s LIFO against the line’s FIFO." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE READY QUEUE — the FIFO line inside the machine</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">jobs arrive in order, wait their turn, and the processor dispatches the front — arrival order preserved end to end</text>' +
    '<circle cx="110" cy="160" r="52" fill="#2563eb"/>' +
    '<text x="110" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">the CPU</text>' +
    '<text x="110" y="173" text-anchor="middle" font-size="12" fill="#ffffff">dispatches</text>' +
    arrow(246, 160, 178, 160, '#2563eb') +
    '<text x="222" y="204" text-anchor="middle" font-size="12" fill="#334155">dispatch — the front job</text>' +
    '<text x="296" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">front — dispatched next</text>' +
    '<text x="620" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">rear — joins here</text>' +
    jobBox(250, 'J1') +
    jobBox(358, 'J2') +
    jobBox(466, 'J3') +
    jobBox(574, 'J4') +
    arrow(706, 160, 672, 160, '#059669') +
    '<text x="710" y="146" font-size="12.5" font-weight="700" fill="#059669">THE ARRIVALS</text>' +
    '<text x="710" y="166" font-size="12" fill="#334155">J5 · J6 · J7 — the new jobs</text>' +
    '<text x="710" y="184" font-size="12" fill="#334155">enqueue at the rear, in order</text>' +
    '<rect x="16" y="224" width="928" height="60" rx="8" fill="#e2e8f0"/>' +
    '<text x="32" y="248" font-size="12.5" font-weight="700" fill="#1e293b">the service ledger: J1 → J2 → J3 → J4 — the machine serves the line in arrival order, end to end</text>' +
    '<text x="32" y="270" font-size="12" fill="#334155">no job jumps the line — the wait depends on position, never importance: the FIFO guarantee</text>' +
    census(16, 'THE PRINTER SPOOL', [
      'the print jobs queue in arrival',
      'order; the printer drains the',
      'front — first submitted is',
      'first printed, every time; no',
      'job ever has a reason to jump.',
    ]) +
    census(326, 'THE BFS FRONTIER — CH.8', [
      'the graph walk of chapter 8',
      'rides a queue: every newly',
      'discovered vertex joins at the',
      'rear; the walk serves the',
      'frontier front-first — the level',
      'order is the queue’s own order.',
    ]) +
    census(636, 'THE CALL STACK’S LIFO', [
      'lesson 4.1’s clipboard pops',
      'in reverse order while this',
      'line serves in arrival order —',
      'the two disciplines split the',
      'machine’s work between them:',
      'nesting against fairness.',
    ]) +
    '</svg>'
  )
}

export const blocks42c: Block[] = [
  { kind: 'heading', text: 'The priority queue — the waitlist that jumps the line' },

  {
    kind: 'para',
    text: 'The last member of the family breaks the line on purpose. The 17:40 to the junction is full. The booking clerk opens the waitlist. And the railway’s rules are not FIFO. The riders on the **VIP quota** board first — whenever they joined the list. The elderly board next, again regardless of arrival hour. Only inside the plain FIFO line does arrival order decide anything. And even there it is a tiebreak: it ranks riders of equal standing, nothing more. The structure is the **priority queue**, and its discipline inverts the queue’s one law. It is not the longest-waiting rider who is served. It is the **highest-priority** one. Arrival order, sacred since the tea stall, is demoted from law to footnote — and the demotion is the entire point of the structure. Is that unfair? The railway thinks it is fair — by its own rules.',
  },

  {
    kind: 'para',
    text: 'Name the contract, because it is the family’s third and the examination’s favourite confusion. A priority queue inserts each rider together with a **priority** — a key carried with the item. In the valley, that key is the tier, with 1 outranking 2 and 2 outranking 3. Its verbs are **insert-with-priority** and **serve-the-highest**. insert(rider, tier) adds a rider. serve() removes and returns the rider currently at the top of the ladder, taking no argument — the structure, not the caller, chooses who leaves, exactly as dequeue did. A peek verb reads the highest without removing: the family’s front-query in a new dress. Note carefully what the contract does *not* promise. No positional access. No search by content. The priority queue commits to exactly one rider at a time — the best one — and deliberately says nothing about the order of the rest. One promise, kept exactly. That is the whole contract.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'priority queue', def: 'The container whose serve verb always retires the highest-priority rider. It is the waitlist where the VIP quota and the elderly board before the FIFO line, whenever they arrived.' },
      { term: 'priority (the tier)', def: 'The key each rider carries into the waitlist: tier 1 the VIP quota, tier 2 the elderly, tier 3 the plain line. The smaller the number, the earlier the boarding.' },
      { term: 'serve-the-highest', def: 'The priority queue’s deletion law: the verb takes no argument. The structure alone chooses who leaves, and it chooses the top of the ladder.' },
      { term: 'the heap (ch.6’s promise)', def: 'The tree-backed implementation that will serve the highest in $O(\\log n)$ — named here as a doorstep, delivered in chapter 6, never early.' },
    ],
  },

  {
    kind: 'para',
    text: 'Price the naive implementation honestly, because the naive one is exactly what a plain array hands you. Keep the waitlist unsorted, in arrival order: Anaya (tier 3), then Bhaskar (tier 3), then Chinmay (tier 2, elderly), then Divya (tier 1, the VIP quota). Every insert is one write at the end — $O(1)$, no order kept. That is precisely the problem. Serve-the-highest must *find* the highest, and an unsorted array stores no order at all. Any unvisited rider might be the one wanted. So the scan must visit every remaining rider. The first serve visits 4 riders to find Divya. The second visits 3 to find Chinmay. The third visits 2 for Anaya. And Bhaskar, alone at the last, is served after a scan of 1. The pattern is the whole bill. One serve costs the full scan, $O(n)$, every time. And draining all $n$ riders costs $1 + 2 + \\cdots + n$ visits — quadratic across the drain. Note the service *order* the scans produced: Divya, Chinmay, Anaya, Bhaskar. The ladder, not the clock — exactly as the railway promised. Ten visits for four riders — count them yourself.',
  },

  {
    kind: 'table',
    caption: 'Draining the waitlist — the honest price of the unsorted array. Each serve must visit every remaining rider because no order is stored; arrival order survives only as the tiebreak inside tier 3. Total: 4 + 3 + 2 + 1 = 10 visits for 4 riders.',
    head: ['Serve', 'The scan', 'Rider served', 'Why'],
    rows: [
      ['1', '4 riders visited', 'Divya — tier 1, the VIP quota', 'the top of the ladder, found by the full scan'],
      ['2', '3 riders visited', 'Chinmay — tier 2, the elderly', 'the scan again, over the remainder'],
      ['3', '2 riders visited', 'Anaya — tier 3, the FIFO line', 'the tiebreak: Anaya arrived before Bhaskar'],
      ['4', '1 rider visited', 'Bhaskar — tier 3', 'the last rider, alone on the list'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'SERVE-THE-HIGHEST — the unsorted waitlist’s honest scan',
    lines: [
      { code: 'INSERT(rider, tier):', note: 'the arrival verb — cheap by design' },
      { code: '  waitlist[count] ← rider · count ← count + 1', note: 'one write at the end: O(1), and no order kept — that is the whole problem' },
      { code: 'SERVE():', note: 'the service verb — serve-the-highest' },
      { code: '  best ← waitlist[0]', note: 'assume the first rider tops the ladder' },
      { code: '  for i ← 1 to count - 1:', note: 'the scan: every remaining rider must be visited' },
      { code: '    if waitlist[i].tier < best.tier: best ← waitlist[i]', note: 'tier 1 outranks tier 2 — the scan hunts the smallest tier number' },
      { code: '  swap best with the last rider · count ← count - 1', note: 'the unsorted array’s trick: the removal itself stays O(1) — the scan was the whole bill' },
      { code: '  return best', note: 'the highest-priority rider leaves, whenever they arrived' },
    ],
    note: 'The scan visits every rider because no order is stored: one serve is $O(n)$, and $n$ serves drain the waitlist at $1 + 2 + \\cdots + n$ visits — quadratic. Chapter 6’s heap will store just enough order to serve in $O(\\log n)$ — a doorstep named here, never delivered early.',
  },

  {
    kind: 'para',
    text: 'The mirror trick is one paragraph old and worth naming now. Keep the waitlist *sorted* by tier, and the two prices trade places. Serve becomes $O(1)$ — the front of the sorted list is by construction the highest. But every insert must find its place in the order, and chapter 2’s shifting ripple returns to collect its fee: an $O(n)$ insert. Unsorted: cheap arrival, dear service. Sorted: dear arrival, cheap service. The trade looks forced — and this is precisely the door chapter 6 walks through. The **heap** is a tree-backed layout that stores *just enough* order to retire the highest in $O(\\log n)$ while inserting in $O(\\log n)$ too. Both verbs logarithmic; the trade escaped. This lesson stops honestly at the doorstep. The heap is named, promised, and not delivered early. Chapter 5’s trees build the geometry. Chapter 6’s heaps cash the promise. The doorstep is honest: nothing here is delivered early.',
  },

  {
    kind: 'formula',
    name: 'The honest price — the scan against the heap’s promise',
    latex: 'T_{\\text{serve}} = O(n) \\text{ (unsorted scan)} \\qquad T_{\\text{heap serve}} = O(\\log n) \\ \\text{(ch.6)}',
    note: 'Serving the highest from an unsorted array costs the full scan, $O(n)$, every serve — the price of storing no order. The heap’s promise is $O(\\log n)$ per serve with $O(\\log n)$ inserts. It is named here as the doorstep to chapter 6, delivered there and not one page early.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'A priority queue is not a queue',
    text: 'The family name misleads, and the examination profits from the confusion. A queue’s law is arrival: the longest waiter leaves first. A priority queue’s law is the key: the strongest rider leaves first, and the longest waiter may wait forever. The two structures agree in exactly one case. When every rider carries the same priority, the tiebreak becomes the whole law, and the priority queue degenerates into the FIFO line. That is the sentence to carry into the hall: a priority queue with equal keys behaves as a queue, and only then. Every other time, ask first *whose key wins*. Only then ask *who arrived first*.',
  },

  {
    kind: 'para',
    text: 'With the ladder priced, the census can widen from the valley to the machine itself, because the family’s disciplines run it. The **printer spool** is the purest FIFO in the building. Print jobs queue in submission order. The printer drains the front. First submitted is first printed — no job jumps, because no job has a reason to. The operating system’s **ready queue** is the FIFO line with a scoreboard. The runnable processes wait for a processor core. The scheduler dispatches the front. Arrival order governs within each class — but the classes are priorities. That is why real schedulers are priority queues wearing a queue’s clothes: the interactive tier is served before the batch tier, whenever its processes arrived. The two structures of this lesson are not alternatives inside a scheduler. They are layers of it. One line for turns, one ladder for importance — stacked, not swapped.',
  },

  {
    kind: 'list',
    items: [
      'The printer spool — the plain queue: first submitted, first printed; the wait bounded by position alone.',
      'The ready queue — the queue inside the scheduler: FIFO within each class, with the classes themselves a priority ladder above it.',
      'The BFS frontier — chapter 8’s graph walk rides a queue: the discovered-but-not-yet-visited vertices form a line, served front-first.',
      'The call stack — 4.1’s LIFO clipboard running against all of these: the machine’s other discipline, for nesting rather than fairness.',
    ],
  },

  {
    kind: 'para',
    text: 'And the third census point crosses a chapter boundary worth naming now. Chapter 8’s graph walk — **breadth-first search** — *rides a queue*. The walk keeps a frontier of discovered-but-not-yet-visited vertices. Every newly discovered vertex enqueues at the rear. The vertex served at the front is the next visited. The frontier’s FIFO is not an implementation detail; it is the algorithm’s character. Serving the frontier in arrival order is what makes BFS explore in levels — everything one edge away, then everything two edges away, tier by tier like the waitlist’s ladder drawn over a graph. Chapter 8 will lean on exactly the mechanics this lesson built: the wrap, the two indices, the $O(1)$ verbs. When you meet the frontier again, it will be wearing this lesson’s bench. The frontier is just the tea-stall line, drawn over a graph.',
  },

  {
    kind: 'para',
    text: 'Set the two disciplines side by side one last time. The machine runs both and chooses between them every millisecond. The call stack of lesson 4.1 — the guard’s clipboard — pops in reverse order. The most recent check closes first, and that is *correct*, because a return leg belongs to the journey it most recently extended. The print spool and the ready queue serve in arrival order, and that is *correct*, because a job’s wait should not depend on when it happened to be born relative to its neighbours. LIFO for nesting, FIFO for fairness. Recursion and queueing are not competing answers; they are answers to different questions — *what is most recent?* against *what has waited longest?* The craft is matching the discipline to the question. And the machine asks both, constantly. Match the question, choose the structure. That is the craft, and you now own it.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — circular-queue index traces',
    text: 'GATE CSE Section 4 examines this lesson’s furniture as a standing family: the circular-queue index trace. The question shows a ring with front and rear — and sometimes a count — runs a sequence of enqueues and dequeues past it, and asks for the after-state: the indices, the count, the seat of a named rider, or the verdict on a fullness test. The attack is always the same three moves. Apply the wrap law on every operation — rear ← (rear + 1) mod 8 on each enqueue, front ← (front + 1) mod 8 on each dequeue. Keep the count honest: down on dequeue, up on enqueue. And test fullness *in the named dialect* — the one-slot sacrifice’s (rear + 1) mod 8 = front against the count dialect’s count = 8. Trace every operation. Never answer a wrap question by eyeballing the circle. And when two options disagree only on whether the ring is full, the question is really asking: which dialect?',
  },

  {
    kind: 'para',
    text: 'The queue family is now priced end to end. The line: FIFO, the two one-way ends, $O(1)$ verbs on the ring or on the linked tail. The gate: the deque, both ends live, still $O(1)$. The ladder: the priority queue, the clock demoted to tiebreak — an honest $O(n)$ scan today, and chapter 6’s $O(\\log n)$ promise standing at the door. One thread of chapter 4 remains, and it belongs to the other half of the family: the stack, at work. Lesson 4.3 takes the valley’s fares — the same three numbers arranged two ways, 104 against 64 — and shows the LIFO discipline doing arithmetic no queue can: converting and evaluating expressions in a single pass of one stack. The line boards in order. The stack computes in reverse. The chapter needs both — and now you own the line. Next stop: the stack, at work.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The ring’s rear index stands at seat 7 — the rider for seat 7 has just boarded. Where does the next enqueue land, and by what arithmetic?',
        options: [
          'In seat 8 — the array simply grows a ninth seat when the bench runs out.',
          'In seat 7 again — the rear holds still until a dequeue frees a seat ahead of it.',
          'In seat 1 — the rear skips directly past the front’s territory to the next genuinely free seat it can see.',
          'In seat 0 — the wrap law: rear = (7 + 1) mod 8 = 0; the seat after the last seat is the first seat.',
          'It is refused outright — a rear at seat 7 means the ring is full and can accept no rider.',
        ],
        answer: 3,
        explain:
          'The wrap law folds the seat numbers into a circle. After the rider boards seat 7, rear advances by $(7 + 1) \\bmod 8 = 0$. So the next enqueue lands in seat 0, the bench’s first seat — the very join the figure’s wrap arrow draws — option 3. Option 0 forgets the fixed capacity. The array was poured at eight seats and grows nothing; the ring’s whole trick is reusing the seats it already owns. Option 1 freezes the index. The rear advances on every enqueue regardless of fullness — it is the fullness test, not the arithmetic, that would refuse a rider. Option 2 invents a jump. The rear advances exactly one seat, and seat 0 — not seat 1 — is seat 7’s successor; whether that seat is free is the count’s business, never the wrap’s. Option 4 conflates a position with a verdict. Rear at 7 says where the next rider would sit; only a dialect’s full test — the sacrifice’s $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ or the count’s count = 8 — says whether the rider may board at all.',
      },
      {
        q: 'The ring sits at the pinned state: front = 2, rear = 1, count = 7 — seven riders, seat 1 empty. Which statement is true?',
        options: [
          'The sacrifice dialect declares the ring full — (1 + 1) mod 8 = 2 = front — while the count dialect declares it not full, count = 7 ≠ 8: one empty seat, two honest verdicts.',
          'Both dialects declare it full — seven riders is the most an eight-seat bench can ever seat.',
          'Both dialects declare it not full — a physically empty seat means room in every implementation.',
          'The count dialect declares it full because the rear has fallen behind the front — any wrapped-around ring counts as full.',
          'The sacrifice dialect declares it empty — front and rear disagreeing is that dialect’s very signature of emptiness.',
        ],
        answer: 0,
        explain:
          'The two fullness tests disagree at exactly this state, and both are internally honest. The sacrifice test fires — $(1 + 1) \\bmod 8 = 2 = \\text{front}$ — so that dialect refuses the next rider with seat 1 standing empty: its sacrificed seat. The count dialect reads count = 7 against full = 8 and seats the rider in seat 1 — option 0. Option 1 promotes one dialect’s price into a law of benches. Only the sacrifice dialect caps the ring at 7; the count dialect serves all 8. Option 2 ignores the dialects entirely. Fullness is a test an implementation runs, not a fact about seats — and the sacrifice test deliberately fires while a seat is empty. Option 3 invents a lapping rule. Rear behind front is the ring’s ordinary wrapped posture — the seated run travels forward from front around to rear — not a fullness condition; the count dialect’s only full test is count = 8. Option 4 inverts the signature. The sacrifice dialect’s emptiness signature is front = rear, indices agreeing; disagreement is precisely what a seated ring looks like.',
      },
      {
        q: 'Why is a deque not “a stack glued to a queue”?',
        options: [
          'It is exactly that — the left half of the bench runs LIFO, the right half FIFO, and the middle seat is the glue.',
          'Because a deque seals one end at a time — the operator picks which end is live, and the other end is closed for the day.',
          'Because both ends are fully live at once — pushFront, pushBack, popFront and popBack are all first-class verbs, usable in any order on the same rider set.',
          'Because a deque serves by priority rather than by end — the highest-priority rider alights first, whichever end they boarded at.',
          'Because on a ring the two ends are secretly one seat — the wrap arithmetic makes front and rear the same index, so there are no ends to glue.',
        ],
        answer: 2,
        explain:
          'A deque’s contract gives every verb to every end. The same bench accepts a pushFront in one breath and a popBack in the next. No end is ever anyone’s exclusive property — option 2. Option 0 is the glued picture this lesson dismantled. It fixes each end into one role, one end only boarding and the other only serving, while the true deque lets either end do either job in any order, all four verbs $O(1)$. Option 1 describes a workload, not a structure. Using only one end is a choice a caller may make; the contract never seals anything. Option 3 imports the priority queue, the family’s third cousin: its serve consults a key, while the deque’s verbs consult only position. Option 4 mistakes the wrap for a fusion. The indices may hold equal values at empty and at the honest full, but front and rear remain two independent indices guarding two distinct ends throughout.',
      },
      {
        q: 'The valley waitlist is kept as an unsorted array of riders, each carrying a tier. What does one serve-the-highest cost, and what does chapter 6 promise instead?',
        options: [
          '$O(1)$ — the highest tier always sits at the front by convention; the heap of chapter 6 only saves memory.',
          '$O(n)$ — no order is stored, so every serve must scan the whole waitlist for the top tier; chapter 6’s heap promises $O(\\log n)$ serves.',
          '$O(\\log n)$ — the unsorted array halves like a binary search, since tiers are numbers; the heap is the same price with tidier code.',
          '$O(n^2)$ — each serve must re-sort the entire waitlist before choosing; the heap cuts this to $O(n \\log n)$ per serve.',
          '$O(1)$ — the waitlist keeps a spare pointer to the top rider, updated at each insert; the heap exists only to speed up deletion.',
        ],
        answer: 1,
        explain:
          'An unsorted array stores no order, and serve-the-highest needs the top of the ladder. Any unvisited rider might be the one wanted. So the scan must visit every remaining rider — the full scan, $O(n)$, every serve. Chapter 6’s heap stores just enough order to retire the top in $O(\\log n)$ — option 1. Option 0 invents a convention. An *unsorted* array by definition guarantees nothing about where the top rider sits; and the heap’s contribution is speed, not memory. Option 2 borrows binary search’s price, but halving requires knowing the middle’s rank — sortedness — and the waitlist has none. No comparison can guide a jump into an unsorted layout. Option 3 prices a different strategy — re-sorting per serve — which is not what the naive serve does at all. The scan is one $O(n)$ pass, and the heap’s promise is $O(\\log n)$ per serve, not $O(n \\log n)$. Option 4 describes a cache of the maximum — real, but it survives exactly one serve. After the cached rider leaves, the next serve must rescan, and maintaining such a pointer on every insert is precisely the order-keeping the unsorted array refused.',
      },
      {
        q: 'The ring sits at the pinned state — front = 2, rear = 1, count = 7 — in the count dialect. One dequeue runs, then one enqueue(Jatin). What is the after-state?',
        options: [
          'front = 3, rear = 1, count = 6 — the dequeue lands but the enqueue is refused: seven riders already fill the dialect’s capacity.',
          'front = 2, rear = 2, count = 7 — the enqueue takes the seat just freed at seat 2, so rear joins front there.',
          'front = 1, rear = 2, count = 7 — the dequeue rewinds front to the previously served rider, and Jatin lands at seat 2.',
          'front = 3, rear = 2, count = 7 — the dequeue serves seat 2 and advances front to (2 + 1) mod 8 = 3; Jatin boards seat 1 and rear advances to (1 + 1) mod 8 = 2.',
          'front = 3, rear = 2, count = 6 — both verbs land, but the count stays put on an enqueue: only a dequeue changes it.',
        ],
        answer: 3,
        explain:
          'Trace the three moves. The dequeue serves the rider at front — seat 2, Chinmay — and advances front to $(2 + 1) \\bmod 8 = 3$. The enqueue then finds count = 6, well under 8. So Jatin boards at seat rear = 1, and rear advances to $(1 + 1) \\bmod 8 = 2$. The count goes 7 → 6 → 7: front = 3, rear = 2, count = 7 — option 3. Option 0 borrows the sacrifice dialect’s capacity. In the count dialect full means count = 8, and seven riders leave one legal seat — the enqueue is not refused. Option 1 sends the enqueue to the wrong seat. Enqueues land at rear, seat 1, the empty one — never at the freshly freed seat 2, which rejoins the pool only when rear wraps around to it. Option 2 reverses the dequeue. Front advances forward around the circle, $(2 + 1) \\bmod 8 = 3$, never backward — indices rewind only in a deque’s pushFront and popBack. Option 4 gets both indices right and then breaks the census law. The count is maintained on every verb — down on dequeue, up on enqueue — so it ends at 7, not 6.',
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
            q: 'The walk, censused. At the tea stall: enqueue(Anaya), enqueue(Bhaskar), enqueue(Chinmay), enqueue(Divya), then one dequeue. Name the rider served. Name the rider the front query now reads, and the length. Then say who the next dequeue serves — and why the FIFO law guarantees it.',
            solution: [
              'Take the walk in arrival order. Anaya boards first, then Bhaskar behind her, then Chinmay, then Divya — four enqueues. The line is the arrival order itself: Anaya → Bhaskar → Chinmay → Divya.',
              'So, the dequeue serves the front: Anaya arrived first, has waited longest, and leaves first — the FIFO law in a single move.',
              'Now, read the state: the front query returns Bhaskar without removing him. The length query returns 3 — Bhaskar, Chinmay and Divya remain, in arrival order.',
              'Check the next service: the second dequeue serves Bhaskar. The front always names the longest-waiting rider, and nobody behind him can be served first.',
              'Hence the census: Anaya served; front reads Bhaskar; length 3; next served Bhaskar. And the line’s whole future is already fixed: Chinmay, then Divya, the arrival order played back to the end.',
            ],
            answer:
              'Anaya is served; the front reads Bhaskar; the length is 3 — and the next dequeue serves Bhaskar, then Chinmay, then Divya: arrival order is service order.',
          },
          {
            q: 'The wrap drill. The ring’s rear index stands at seat 7 — the rider for seat 7 has just boarded. Where does the next enqueue land, and what arithmetic sent it there? Then the same question for the front. front = 2, and a dequeue runs — where does front stand after?',
            solution: [
              'Take the ring’s one law: every index advance is one step forward, then the mod folds it back. rear ← (rear + 1) mod 8 and front ← (front + 1) mod 8, always.',
              'So, the next enqueue: rear = 7 gives (7 + 1) mod 8 = 0. The rider lands in seat 0, the bench’s first seat — the seat after the last seat is the first seat.',
              'Now, the front’s mirror: front = 2 gives (2 + 1) mod 8 = 3. After the dequeue, front stands at seat 3 — and the rider there is the next served.',
              'Check the joint: nothing in the wrap depends on who sits where. The arithmetic moves indices, never riders — it would send rear to seat 0 even if seat 0 were still occupied. The fullness dialects, not the wrap, decide whether a rider may board.',
              'Hence the two answers: the next enqueue lands at seat 0 by (7 + 1) mod 8 = 0; after a dequeue from front = 2, the front index stands at seat 3 by (2 + 1) mod 8 = 3.',
            ],
            answer:
              'The next enqueue lands at seat 0 — (7 + 1) mod 8 = 0; after the dequeue, front = (2 + 1) mod 8 = 3.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A fresh ring trace (exam-style). The ring sits at the pinned state — front = 2, rear = 1, count = 7, in the count dialect — with Chinmay at seat 2, Divya at 3, Elango at 4, Farida at 5, Gauri at 6, Harish at 7 and Isha at seat 0. Run: dequeue, dequeue, enqueue(Jatin), enqueue(Kiran). Give front, rear and count after each operation. Give the seat each named rider takes. And give the sacrifice dialect’s verdict on the final state.',
            solution: [
              'Take the starting posture: front = 2, rear = 1, count = 7. The seated run covers seats 2, 3, 4, 5, 6, 7 and 0, and seat 1 is the one free seat.',
              'So, the first dequeue serves Chinmay at seat 2: front ← (2 + 1) mod 8 = 3 and count falls to 6. Divya is now the front, at seat 3.',
              'Now, the second dequeue serves Divya: front ← (3 + 1) mod 8 = 4, count 5. The seated run is seats 4, 5, 6, 7, 0: Elango, Farida, Gauri, Harish, Isha.',
              'Check the enqueues: Jatin boards at rear = 1 — rear ← (1 + 1) mod 8 = 2, count 6. And Kiran boards at seat 2 — rear ← (2 + 1) mod 8 = 3, count 7.',
              'Hence the final state: front = 4, rear = 3, count = 7, seat 3 free — Elango (4), Farida (5), Gauri (6), Harish (7), Isha (0), Jatin (1), Kiran (2). And the sacrifice dialect declares it full once more: (3 + 1) mod 8 = 4 = front — the same posture with a different empty seat.',
            ],
            answer:
              'After the four operations: front = 4, rear = 3, count = 7, seat 3 free — Jatin at seat 1, Kiran at seat 2 — and the sacrifice test (3 + 1) mod 8 = 4 = front fires FULL again.',
          },
          {
            q: 'The dialect duel. The ring sits at the pinned state — front = 2, rear = 1, count = 7 — and the rider Jatin steps up to board. Give the one-slot-sacrifice dialect’s verdict, with its full arithmetic. Give the count dialect’s after-state, with its own. Then explain why the count dialect’s final posture would be unreadable without the count.',
            solution: [
              'Take the arrival once: Jatin waits to board, and the ring’s state is front = 2, rear = 1, count = 7 — seven riders seated, seat 1 empty.',
              'So, the sacrifice dialect runs its test: full when (rear + 1) mod 8 = front. Here (1 + 1) mod 8 = 2, and front = 2. The test fires, the verdict is FULL, and Jatin is refused with seat 1 standing empty. The sacrificed seat is the price of unambiguous emptiness.',
              'Now, the count dialect runs its own test: full only when count = 8, and count = 7 — room remains. So Jatin boards: bench[1] ← Jatin, rear ← (1 + 1) mod 8 = 2, count ← 8.',
              'Check the posture: front = 2, rear = 2, count = 8 — all eight seats served, the ring’s honest full. And front = rear, the very signature of the empty ring.',
              'Hence the unreadability: with the indices alone, front = rear = 2 could mean zero riders or eight. Only the carried count says 8. The count dialect reaches the sacrifice dialect’s forbidden state precisely because it paid a number to tell the two faces apart.',
            ],
            answer:
              'Sacrifice: FULL by (1 + 1) mod 8 = 2 = front — Jatin refused, seat 1 empty. Count: Jatin boards seat 1 — front = 2, rear = 2, count = 8, the honest full — a posture the indices alone cannot tell from empty.',
            figures: [
              {
                caption:
                  'The dialect duel for this solution: the same arrival run through both fullness tests step by step — the sacrifice test fires at (1 + 1) mod 8 = 2 = front and refuses the rider; the count test passes at count = 7, boards Jatin at seat 1, and lands on front = rear = 2 with count = 8, the posture only the count can read.',
                svg: ds42IndexTraceSvg(),
              },
            ],
          },
          {
            q: 'The waitlist priced. The waitlist holds, in arrival order: Anaya (tier 3), Bhaskar (tier 3), Chinmay (tier 2 — the elderly), Divya (tier 1 — the VIP quota). Serve the waitlist dry from the unsorted array. Give each serve’s scan length and the rider served. Give the visit total. And give the general cost of one serve and of draining n riders.',
            solution: [
              'Take the unsorted array’s one guarantee: arrival order and nothing else. No tier order is stored anywhere, so every serve must hunt the top of the ladder by scanning.',
              'So, serve 1: the scan visits all 4 riders to find tier 1. Divya is served first, whenever she arrived — the VIP quota boards before the FIFO line.',
              'Now, serve 2: 3 riders remain. The scan visits 3 and finds tier 2, Chinmay — the elderly board next, still ahead of the line.',
              'Check serves 3 and 4: 2 visits find Anaya — arrival order breaks the tier-3 tie, since she joined before Bhaskar. And the last rider, Bhaskar, sits alone: 1 visit.',
              'Hence the total: 4 + 3 + 2 + 1 = 10 visits to drain 4 riders. One serve costs the full scan, $O(n)$. Draining all $n$ riders costs $1 + 2 + \\cdots + n$ visits — quadratic across the drain. Chapter 6’s heap will serve each rider in $O(\\log n)$ instead.',
            ],
            answer:
              'Scans 4, 3, 2, 1 — Divya, Chinmay, Anaya, Bhaskar — 10 visits in all; one serve costs $O(n)$, the whole drain is quadratic, and the heap’s promise is $O(\\log n)$ per serve.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The counter-witness and the census. Price the dequeue three ways at the full bench of eight riders: the naive linear array with front pinned at index 0, the ring, and the linked queue with its tail pointer. Name the counter-witness’s general law. And say what the wrap cured in the drifting layout.',
            solution: [
              'Take the naive linear dequeue: the rider at index 0 is served, and the block behind must close ranks. On the full bench of 8 riders, 7 riders are re-seated one seat forward — and in general $n - 1$ shift on every single dequeue: $O(n)$, the shifting-dequeue counter-witness, chapter 2’s ripple reborn inside a queue.',
              'So, the ring’s dequeue: the rider at front is served and only the index moves — front ← (front + 1) mod 8. No rider re-seats, whether 3 riders or 8 sit on the bench: $O(1)$, the wrap’s whole gift.',
              'Now, the drifting layout’s death: refuse the shifting and let front advance, and the array’s head empties while rear climbs. At rear = 7, with seats behind it half-empty, the next enqueue has no legal seat in a plain array. The wrap (7 + 1) mod 8 = 0 cures exactly this — sending rear around to reuse the vacated seats.',
              'Check the linked queue: the tail pointer holds the rear without a walk. Enqueue is two pointer writes, $O(1)$. Dequeue is one re-direction at the head, $O(1)$. The same census as the ring — paid for in a pointer field per rider instead of a fixed capacity.',
              'Hence the census: naive shifting — $O(n)$ per dequeue, 7 re-seatings at the full bench. Ring — $O(1)$ per verb, one read or write plus one index advance. Linked — $O(1)$ per verb, a tail pointer buying the enqueue’s freedom from the $O(n)$ walk.',
            ],
            answer:
              'Naive: 7 shifts, $O(n)$ — the counter-witness, $n - 1$ in general. Ring: one read plus one wrap advance, $O(1)$. Linked: one re-direction at the head and two writes at the tail, $O(1)$ — and the wrap is what cures the drift by reusing the vacated head.',
          },
          {
            q: 'The machine’s lines. Name the census points where this lesson’s structures run the machine — the printer spool, the operating system’s ready queue, and chapter 8’s graph walk. For each, say which discipline it is and why that discipline is the right one. Close by naming the structure lesson 4.1 built that the machine runs against all of them, and the chapter that owns the improvement promised for the waitlist.',
            solution: [
              'Take the printer spool: pure FIFO. Jobs queue in submission order and the printer drains the front. First submitted is first printed — no job jumps, because no job has a reason to.',
              'So, the ready queue: the runnable processes wait for a core and the scheduler dispatches the front. FIFO holds within each class, but the classes are priorities — so the real scheduler is a priority queue wearing a queue’s clothes: the interactive tier before the batch tier, whenever its processes arrived.',
              'Now, chapter 8’s walk: breadth-first search rides a queue. Every newly discovered vertex enqueues at the rear, and the front vertex is the next visited. Serving the frontier in arrival order is what explores the graph in levels — the level order is the queue’s own order made visible.',
              'Check the disciplines: the spool wants bounded worst-case waits — FIFO’s guarantee. The scheduler wants importance to outrank arrival — the priority ladder. The graph walk wants discovery order preserved — the plain queue again. One structure per question; none of them interchangeable.',
              'Hence the standing opposite: the call stack of lesson 4.1 — the guard’s clipboard — pops in reverse order: LIFO for nesting, against these lines’ FIFO for fairness. And the waitlist’s promised improvement, the $O(\\log n)$ heap, is chapter 6’s to deliver — with chapter 5’s trees building the geometry beneath it.',
            ],
            answer:
              'The spool — FIFO for fairness; the ready queue — a priority ladder layered over FIFO classes; chapter 8’s BFS frontier — a plain queue whose order is the level order; against all three stands 4.1’s LIFO call stack, and the heap belongs to chapter 6.',
            figures: [
              {
                caption:
                  'The ready-queue panel for this solution: jobs arrive in order and enqueue at the rear, the CPU dispatches the front, the service ledger replays the arrival order end to end — with the printer spool, chapter 8’s BFS frontier and the call stack’s LIFO census named at the foot.',
                svg: ds42ReadyQueueSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


const lesson42: Lesson = {
  id: 'ds-the-queue-family',
  number: '4.2',
  title: 'The Queue Family: FIFO, the Deque, the Priority Queue',
  concepts: [
          'The two-ended discipline: enqueue at the rear, dequeue at the front',
          'The ring: the circular array queue and the wrap arithmetic',
          'The false-full trap: both dialects named (the sacrificed slot vs the count)',
          'The deque: four verbs, both ends live',
          'The priority queue: the ADT named, the heap deferred to ch.6',
  ],
  objectives: [
          'Walk the tea-stall line: Anaya served first, Bhaskar at front, length 3',
          'Run the wrap arithmetic: (7 + 1) mod 8 = 0 — the ring never leaves its slots',
          'Read the false-full state: front = 2, rear = 1, seven riders of eight',
          'Census the deque verbs: pushFront, pushBack, popFront, popBack',
          'Price the waitlist: the O(n) scan against ch.6’s O(log n) promise',
  ],
  prerequisites: ['ds-the-stack-lifo-push-pop'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks42a,
    ...blocks42b,
    ...blocks42c,
  ],
}
/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part A: the three-forms builder ds43ThreeFormsSvg() + the FIRST third
   of the lesson — the two fares declared ((40 + 12) × 2 = 104 against
   40 + 12 × 2 = 64, the 40-fare difference), the three forms defined
   and drawn side by side, and the precedence census with the
   no-parentheses honesty (pins C01–C03, C07, C08). */

/* ------------------------------------------------------------------ */
/* THE THREE FORMS — the 104 fare written infix, postfix and prefix    */
/* side by side: the infix panel with its amber parentheses (the      */
/* override), the postfix panel with its grouping bars (the operator   */
/* after its operands), the prefix panel mirrored (the operator        */
/* before). Pure computed string, DLD slate palette only.              */
/* ------------------------------------------------------------------ */
function ds43ThreeFormsSvg(): string {
  const W = 940
  const H = 450
  const panelW = 280
  const panelY = 64
  const panelH = 320
  const panels = [
    { x: 40, color: '#2563eb', label: 'INFIX · the human form' },
    { x: 330, color: '#059669', label: 'POSTFIX · the machine form' },
    { x: 620, color: '#7c3aed', label: 'PREFIX · the recursive form' },
  ]

  const chip = (
    x: number,
    y: number,
    w: number,
    label: string,
    fill: string,
    stroke: string,
    ink: string
  ): string =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  // kinds: paren (amber override marks), operand, operator with a per-panel ink
  const layout = (panelX: number, tokens: { t: string; kind: string; ink: string }[]) => {
    const widths = tokens.map((tk) => Math.max(24, tk.t.length * 9 + 12))
    const gap = 8
    const total = widths.reduce((a, b) => a + b, 0) + gap * (tokens.length - 1)
    let x = panelX + (panelW - total) / 2
    const xs: number[] = []
    let s = ''
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i]
      xs.push(x)
      const fill = '#e2e8f0'
      const stroke = tk.kind === 'paren' ? '#d97706' : '#94a3b8'
      const ink = tk.kind === 'paren' ? '#d97706' : tk.ink
      s += chip(x, 112, widths[i], tk.t, fill, stroke, ink)
      x += widths[i] + gap
    }
    return { svg: s, xs, widths }
  }

  const bracket = (x1: number, x2: number, y: number, color: string, label: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<line x1="' + x1 + '" y1="' + (y - 5) + '" x2="' + x1 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<line x1="' + x2 + '" y1="' + (y - 5) + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<text x="' + ((x1 + x2) / 2) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="' + color + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string, fill: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const panelFrame = (p: { x: number; color: string; label: string }): string =>
    '<rect x="' + p.x + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="' + p.x + '" y="' + panelY + '" width="' + panelW + '" height="28" rx="6" fill="' + p.color + '"/>' +
    '<rect x="' + p.x + '" y="' + (panelY + 16) + '" width="' + panelW + '" height="12" fill="' + p.color + '"/>' +
    '<text x="' + (p.x + panelW / 2) + '" y="' + (panelY + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + p.label + '</text>'

  const annotations = (panelX: number, lines: string[]): string => {
    let s = ''
    for (let i = 0; i < lines.length; i++) {
      s +=
        '<text x="' + (panelX + panelW / 2) + '" y="' + (232 + i * 18) + '" text-anchor="middle" font-size="12" fill="#64748b">' + lines[i] + '</text>'
    }
    return s
  }

  // Panel 1 — INFIX: ( 40 + 12 ) × 2, the parentheses amber, one bracket over the forced pair.
  const infixTokens = [
    { t: '(', kind: 'paren', ink: '#1e293b' },
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '+', kind: 'operator', ink: '#2563eb' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: ')', kind: 'paren', ink: '#1e293b' },
    { t: '×', kind: 'operator', ink: '#2563eb' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
  ]
  const infixRow = layout(panels[0].x, infixTokens)
  const infixPairX1 = infixRow.xs[1]
  const infixPairX2 = infixRow.xs[3] + infixRow.widths[3]
  const infixBrackets = bracket(infixPairX1, infixPairX2, 158, '#2563eb', 'the parentheses force: 40 + 12 = 52')

  // Panel 2 — POSTFIX: 40 12 + 2 ×, nested grouping bars.
  const postfixTokens = [
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: '+', kind: 'operator', ink: '#059669' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
    { t: '×', kind: 'operator', ink: '#059669' },
  ]
  const postfixRow = layout(panels[1].x, postfixTokens)
  const postBar1 = bracket(postfixRow.xs[0], postfixRow.xs[2] + postfixRow.widths[2], 158, '#059669', '+ claims the two before it: 52')
  const postBar2 = bracket(postfixRow.xs[0], postfixRow.xs[4] + postfixRow.widths[4], 193, '#059669', '× claims the whole pair before it: 104')

  // Panel 3 — PREFIX: × + 40 12 2, the bars mirrored onto the trailing operands.
  const prefixTokens = [
    { t: '×', kind: 'operator', ink: '#7c3aed' },
    { t: '+', kind: 'operator', ink: '#7c3aed' },
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
  ]
  const prefixRow = layout(panels[2].x, prefixTokens)
  const preBar1 = bracket(prefixRow.xs[2], prefixRow.xs[3] + prefixRow.widths[3], 158, '#7c3aed', '+ claims 40 and 12 → 52')
  const preBar2 = bracket(prefixRow.xs[1], prefixRow.xs[4] + prefixRow.widths[4], 193, '#7c3aed', '× claims the + pair and the 2 → 104')

  let frames = ''
  for (const p of panels) frames += panelFrame(p)

  const note1 =
    'Only the infix form must ask a precedence table where its pairs are — its parentheses are that table’s override, priced at 40.'
  const note2 =
    'The postfix form is the machine’s choice: one left-to-right scan, one stack, no parentheses — the discipline the next two sections trace.'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The three forms of the fare expression. Infix: open parenthesis, 40, plus, 12, close parenthesis, times 2 — the operator between its operands, the parentheses drawn amber as the override, and a bracket marking the forced pair 40 plus 12 equals 52. Postfix: 40, 12, plus, 2, times — the operator after its operands, a bracket showing the plus claiming the two before it, then the times claiming the whole pair. Prefix: times, plus, 40, 12, 2 — the operator before its operands, brackets showing the plus claiming 40 and 12, the times claiming the plus pair and the 2. Each panel ends in the same fare, 104." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The three forms — one fare, three writings</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">The same three numbers — 40, 12 and 2 — land the same fare 104 in each form; only the infix form needs its parentheses.</text>' +
    frames +
    infixRow.svg +
    infixBrackets +
    postfixRow.svg +
    postBar1 +
    postBar2 +
    prefixRow.svg +
    preBar1 +
    preBar2 +
    annotations(panels[0].x, [
      'the operator sits between its operands —',
      'the parentheses override the tier table;',
      'without them the fare falls to 64',
    ]) +
    annotations(panels[1].x, [
      'the operator rides after its operands —',
      'no parentheses anywhere: the token order',
      'alone carries the pairing',
    ]) +
    annotations(panels[2].x, [
      'the operator rides before its operands —',
      'read right to left, or recurse from each',
      'operator — chapter 5’s trees, met at the door',
    ]) +
    pill(panels[0].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    pill(panels[1].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    pill(panels[2].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    '<text x="40" y="414" font-size="12" fill="#334155">' + note1 + '</text>' +
    '<text x="40" y="434" font-size="12" fill="#64748b">' + note2 + '</text>' +
    '</svg>'
  )
}

export const blocks43a: Block[] = [
  { kind: 'heading', text: 'Two fares, three numbers — why notation matters' },

  {
    kind: 'para',
    text: 'Let me take you to the excursion desk at Amba Valley Junction. The desk prices the same hill run twice a week. And twice a week, the same three numbers walk across the ticket. What are the three? The base fare of 40. The ghat-section surcharge of 12. And the two travellers the quote covers. The desk’s board writes the fare two ways. The two ways are not a style choice. The first reads $(40 + 12) \\times 2$ — the surcharge folded into the base fare per traveller, and the whole pair then doubled. The second reads $40 + 12 \\times 2$ — the base fare quoted once for the booking, with the surcharge doubled inside it. Same three numbers. Yet two different fares come out of the window: 104 against 64. Can you spot the only difference on the paper? Keep that question in your pocket for one more paragraph.',
  },

  {
    kind: 'para',
    text: 'Now walk the arithmetic with me, and watch the difference become exact. In the first fare, the parentheses force the pair: $40 + 12 = 52$, and then $52 \\times 2 = 104$. In the second fare, the multiplication takes its pair first. Why? The convention we are about to census makes $\\times$ bind before $+$. So $12 \\times 2 = 24$, and then $40 + 24 = 64$. Now measure the gap between the two quotes: $104 - 64 = 40$. That gap is the base fare itself! One pair of curved marks on the paper, worth exactly 40 at this desk. That is the whole lesson in miniature. An expression is not just the numbers it holds. It is the numbers plus a discipline — a rule for which pair forms first. Get that rule wrong, and the ticket is wrong by the base fare.',
  },

  {
    kind: 'equation',
    latex: '(40 + 12) \\times 2 = 104 \\qquad \\text{against} \\qquad 40 + 12 \\times 2 = 64',
    note: 'The same three numbers — 40, 12, 2 — and two fares exactly 40 apart. Look closely at the two writings: the parentheses are the only difference on the paper.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The parentheses decide',
    text: 'Two quotes, one family, three numbers. The expression $(40 + 12) \\times 2$ prices the journey at 104. The expression $40 + 12 \\times 2$ prices it at 64. The difference is 40 — the base fare again. And here is the strange part: nothing about the numbers changed between the quotes. What changed? The pairing discipline. The parentheses are that discipline made visible. A **notation** — a way of writing a sum that fixes the pairing — is a machine for saying which operation claims which values. This lesson is about the three machines the craft has built for that job.',
  },

  {
    kind: 'para',
    text: 'The form the desk writes on the ticket has a name, and two little words come with it. Meet the **operator** — the symbol standing for the operation, such as $+$ or $\\times$. And meet its two **operands** — the values it combines. When the operator is written between its two operands, that form is called **infix notation**. That is the desk’s form: infix. Infix is the human form. It reads the way arithmetic is spoken — “forty plus twelve, all times two” — and it fits a line of handwriting. But the two fares have already shown the form’s weak spot. Read strictly left to right with no convention, $40 + 12 \\times 2$ could pair either way — 104 or 64 — and the paper by itself does not say which. Is the form broken then? No. It is simply unfinished. Every infix reader — a person, a desk clerk, a machine — carries a rulebook that finishes it. The rulebook has two parts: a **precedence** table, which ranks the operators, and the parentheses, which override the table.',
  },

  {
    kind: 'para',
    text: 'Could a machine simply carry the rulebook everywhere, consulting it for every **token** — every indivisible piece of the expression: a number, an operator, or a parenthesis? It could. But the engineers who build arithmetic engines chose a sharper strategy. Convert the expression once, into a form where the order of the tokens alone carries the pairing. No parentheses to match. No table to consult. Then evaluate that form in one straight scan. The order-first form is **postfix notation** — the operator rides after its operands. Its mirror is **prefix notation** — the operator rides before them. And who does the work? The conversion is done by a stack. The evaluation is done by a stack too. This chapter’s law is the **trace law**: both walks will be drawn as state traces, with the stack’s contents named at every step — exactly as lesson 4.1 drew the plate dispenser’s top index, and lesson 4.2 drew the ring’s front and rear.',
  },

  {
    kind: 'para',
    text: 'Where does this lesson sit inside the chapter? The answer is exact. Lesson 4.1 built the stack as a structure: the buffet **plate dispenser** — remember it? One open end. Push and pop both $O(1)$. The last-in-first-out discipline, already exercised by the siding reversal and the bracket gate. Lesson 4.2 built the queue family: the ring, the deque and the waitlist, where the discipline is two ends rather than one. And this lesson is the payoff — the stack at work. Nothing new is built here. The whole lesson is the existing discipline exercised on real cargo: the same dispenser from 4.1 now earns a day’s wage converting the desk’s fares and evaluating them. That is why the chapter opened by calling the stack and the queue the first structures whose power is a discipline. Here the discipline alone — one open end, last plate served first — turns a human notation into a machine one, and a machine one into a fare.',
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'token',
        def: 'The expression cut into its smallest indivisible pieces: an operand (a number such as 40), an operator (a symbol such as $+$), or a parenthesis. Every walk in this lesson — conversion and evaluation alike — moves token by token, left to right, one piece at a time.',
      },
      {
        term: 'infix notation',
        def: 'The operator written between its two operands: $40 + 12$. The human form — easy to read, but unfinished until a precedence table or a pair of parentheses says which pair forms first.',
      },
      {
        term: 'postfix notation',
        def: 'The operator written after its operands: $40~12~+$. The machine form — no parentheses needed, ever, because the token order alone fixes the pairing.',
      },
      {
        term: 'prefix notation',
        def: 'The operator written before its operands: $+~40~12$. The recursive form — read from the right, or by letting each operator reach outward over the two expressions that follow it.',
      },
      {
        term: 'precedence',
        def: 'The ranking of operators in tiers: $+$ and $-$ the low tier, $\\times$ and $\\div$ the high tier, the exponent tier above both. A higher tier binds its pair first; parentheses override every tier.',
      },
      {
        term: 'associativity',
        def: 'The tiebreak when two operators share a tier: left to right — $40 - 12 + 2$ pairs as $(40 - 12) + 2$, never as $40 - (12 + 2)$. The exponent tier is the one exception that runs the other way: it associates from the right.',
      },
    ],
  },

  { kind: 'heading', text: 'The three forms, and the precedence census' },

  {
    kind: 'para',
    text: 'Write the 104 fare all three ways, and read each writing on its own terms. Infix: $(40 + 12) \\times 2$. The parentheses force the pair $40 + 12 = 52$, and the $\\times$ then claims the 52 and the 2 to land 104. Postfix: $40~12~+~2~\\times$. Read it left to right. The 40 and the 12 wait. The $+$ claims the two values immediately before it, and leaves 52 in their place. The 2 waits. And the $\\times$ claims the whole pair before it — the 52 and the 2 — to land 104. Prefix: $\\times~+~40~12~2$. Here the operator rides first, so the reading starts at the right, or expands by recursion. The inner $+$ claims the 40 and the 12 to make 52. The outer $\\times$ claims that result and the 2 to land 104. Three writings. One fare. And — this is the whole point — only the first writing needed a parenthesis.',
  },

  {
    kind: 'para',
    text: 'Notice what the machine form leaves out — and why it may. In postfix, no parentheses are ever needed. Not for this fare. Not for any expression, ever. The order of the tokens alone fixes every pairing. Why does that work? Because an operator always claims the two values immediately before it, and nested claims nest naturally: the $+$’s result is one of the $\\times$’s operands. The two fares that differ by 40 in infix are simply two different token orders in postfix. Set them side by side: $40~12~+~2~\\times$ against $40~12~2~\\times~+$. The pairing difference has been flattened into a word-order difference. The prefix form carries the same freedom on its side of the mirror. The 104 fare is $\\times~+~40~12~2$. The second fare’s mirror writes the $+$ outermost and the $\\times$ before its own pair: $+~40~\\times~12~2$. Two fares that needed a rulebook in infix are just two different arrangements of the same five tokens in the machine forms.',
  },

  {
    kind: 'figure',
    caption:
      'The three forms of the 104 fare, side by side. Infix $(40 + 12) \\times 2$: the operator between its operands, the amber parentheses marking the override, the bracket over the forced pair. Postfix $40~12~+~2~\\times$: the operator after its operands, nested grouping bars. Prefix $\\times~+~40~12~2$: the operator before, the bars mirrored. Each panel lands the same fare, 104.',
    svg: ds43ThreeFormsSvg(),
  },

  {
    kind: 'para',
    text: 'Why do the machine forms exist at all, when infix reads so naturally? Because reading naturally is not the machine’s task. Executing a fixed sequence of cheap moves — that is its task. Postfix asks the machine for exactly two behaviours. Push an operand. Or pop two operands, apply the operator, and push the result. And it asks for them in the order the tokens arrive — left to right, the way every input stream is read. Prefix asks for the mirror: a right-to-left scan, or an outside-in recursion — each operator expands over the two expressions that follow it. That is why the form is called the recursive form, and why it will return in chapter 5, where expressions become trees. The habit of the craft is simple. Let humans write infix. Let machines work postfix. Put one conversion in between. That conversion — the **shunting yard** — is the next section’s whole business.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'One definition under the three forms',
    text: 'An expression is either a single operand, or an operator applied to two expressions. That is the whole grammar. In five-year-old words: an expression is either one number standing alone, or a joining symbol gluing two smaller expressions together — a fork with two branches. And that fork is already a tiny tree: every operator a fork, every operand a leaf. The three notations are only three ways of walking that same fork. Infix walks it between the branches. Postfix walks it after both branches. Prefix walks it before both branches. Chapter 5 will meet these three walks again under their formal names — the in-order, post-order and pre-order traversals — and this lesson is that census’s close cousin, met early.',
  },

  {
    kind: 'para',
    text: 'Before any walk can happen, the rulebook itself must be on the table. The precedence census — the full count of who outranks whom — ranks the arithmetic operators in tiers. Tier one, the low tier: $+$ and $-$, addition and subtraction. They bind last. Tier two, the high tier: $\\times$ and $\\div$, multiplication and division. Each of them binds before the low tier. Tier three, above both: the exponent tier, written $a^b$. It binds first of all — and when exponents stack, it associates from the right, the one place the tiebreak runs backwards. This lesson keeps the exponent tier light: named for the census, priced in the algebra book. Why so light here? Because the fare desk’s walks never leave the bottom two tiers, and the discipline to be learned is already whole within them.',
  },

  {
    kind: 'table',
    caption: 'The precedence census — the tier table every infix reader carries; the equal-tier tiebreak is left to right.',
    head: ['Tier', 'Operators', 'Binds', 'The fare desk reading'],
    rows: [
      ['Tier 3 — the exponent tier', '$a^b$', 'before both lower tiers; right-associative when stacked', 'named lightly — no fare in this lesson climbs to it'],
      ['Tier 2 — the high tier', '× and ÷', 'before the low tier', 'the × in 40 + 12 × 2 claims the 12 first: 12 × 2 = 24'],
      ['Tier 1 — the low tier', '+ and −', 'last of all', 'the + waits its turn: 40 + 24 = 64 — the fare 64'],
      ['The tiebreak', 'any two operators of one tier', 'left to right', '40 − 12 + 2 pairs as (40 − 12) + 2 — never 40 − (12 + 2)'],
    ],
  },

  {
    kind: 'para',
    text: 'The tiebreak deserves one honest sentence of its own. Why a whole paragraph for it? Because the tier table is silent there, and readers guess. When two operators share a tier, the left one claims its pair first: $40 - 12 + 2$ is $(40 - 12) + 2$. That tiebreak rule has a name — **associativity** — and for these operators it points left to right. The guess — that the right pairs first, $40 - (12 + 2)$ — is not a rounding error. It is a different answer, because subtraction and division are asymmetric: swap the order and the result moves. The two orders agree for $+$ and $\\times$, which is precisely why the fare desk’s all-friendly numbers hide the rule until the tiers collide. Division shows the same asymmetry: $40 \\div 2 \\times 12$ pairs left first, $(40 \\div 2) \\times 12$ — never $40 \\div (2 \\times 12)$. And the machine forms carry the tiebreak into their token order too, so nothing is lost in conversion. Whichever way infix pairs, postfix records it.',
  },

  {
    kind: 'para',
    text: 'Now the second fare’s honesty can be stated precisely. In $40 + 12 \\times 2$, the multiplication binds first — $12 \\times 2 = 24$, then $40 + 24 = 64$. Why? Not because the $\\times$ sits nearer the right. Because its tier is higher. Move the operators anywhere you like; the tier verdict is unchanged. That is what a tier means. So the parentheses in the first fare were never decoration. They were an override — raising the low-tier $+$ above the high-tier $\\times$ for one pairing. And the override has a price on the board: 104 against 64, the base fare 40.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The parentheses were an override, not a decoration',
    text: 'It is tempting to read $(40 + 12) \\times 2$ as “the natural grouping, made neat with marks”. It is the opposite. The natural grouping — the tier table’s own verdict — is the $\\times$ first: $40 + 12 \\times 2 = 64$. The parentheses exist to overrule the table for one pair. And the overrule costs 40 at this desk. Remove the marks. Is the fare “unclear” then? No. It is 64, decisively, by the table. What is unclear is only the reader who has not learned the table yet.',
  },

  {
    kind: 'para',
    text: 'So the ticket carries three kinds of things: numbers, operators, and marks that override a table. A machine reading infix must manage all three at once. Which pair? Which tier? Which parenthesis matches which opener? That last question is the very bracket-matching discipline of lesson 4.1’s ticket gate — every opener pushed, every closer forced to match the popped opener. The craft’s answer is to stop managing at run time. Convert once, into the machine form where the order itself answers every pairing question. Then evaluate with no table, no matching, one stack. The converter is called the shunting yard — a railway name, and the valley owns a real one. It is the next section’s whole business. The evaluator is a single stack walk after that. Together they are this chapter’s argument, made wage-earning: the stack’s discipline, bought in 4.1 for two $O(1)$ verbs, now converts and evaluates the desk’s fares in one pass each.',
  },
]

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part B: the evaluation-stack builder ds43EvaluationStackSvg() + the
   MIDDLE third of the lesson — the shunting-yard conversion of both
   fares ((40 + 12) × 2 → 40 12 + 2 ×; 40 + 12 × 2 → 40 12 2 × +) and
   the two evaluation walks (52 then 104; 24 then 64), every move drawn
   as a state trace (pins C04–C06, C08, C09). */

/* ------------------------------------------------------------------ */
/* THE EVALUATION STACK — the operand stack of 40 12 + 2 × drawn at    */
/* every step: push 40, push 12, the + collapse to 52, push 2, the ×   */
/* collapse to 104 — the fare standing alone in the last panel.        */
/* Pure computed string, DLD slate palette only.                       */
/* ------------------------------------------------------------------ */
function ds43EvaluationStackSvg(): string {
  const W = 940
  const H = 400
  const panelY = 76
  const panelH = 240
  const panelW = 160

  const steps: {
    n: number
    token: string
    op: boolean
    stack: string[] // bottom … top
    action: string[]
    fare: boolean
  }[] = [
    { n: 1, token: '40', op: false, stack: ['40'], action: ['push 40'], fare: false },
    { n: 2, token: '12', op: false, stack: ['40', '12'], action: ['push 12'], fare: false },
    { n: 3, token: '+', op: true, stack: ['52'], action: ['+ pops 12 and 40', 'pushes 52'], fare: false },
    { n: 4, token: '2', op: false, stack: ['52', '2'], action: ['push 2'], fare: false },
    { n: 5, token: '×', op: true, stack: ['104'], action: ['× pops 2 and 52', 'pushes 104'], fare: true },
  ]

  const plate = (x: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="62" height="22" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 31) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#059669"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let panels = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const px = 40 + i * 172
    const cx = px + 80

    // panel frame
    panels +=
      '<rect x="' + px + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>'

    // step badge (>= 10.5 units, dark ink on a light disc)
    panels +=
      '<circle cx="' + (px + 24) + '" cy="100" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 24) + '" y="104.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.n + '</text>'

    // token chip — operands panel-filled with ink; operators filled structure with white
    const tw = Math.max(26, s.token.length * 10 + 16)
    if (s.op) {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + s.token + '</text>'
    } else {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.token + '</text>'
    }

    // the open-top container (three slots)
    const boxX = px + 45
    const boxTop = 128
    const boxBottom = 214
    panels +=
      '<line x1="' + boxX + '" y1="' + boxTop + '" x2="' + boxX + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + boxX + '" y1="' + boxBottom + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (px + 115) + '" y1="' + boxTop + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>'

    // plates, bottom … top
    for (let k = 0; k < s.stack.length; k++) {
      const v = s.stack[k]
      const py = boxBottom - 6 - 22 - k * 24
      if (v === '104') {
        panels += plate(px + 49, py, v, '#059669', '#059669', '#ffffff')
      } else if (v === '52') {
        panels += plate(px + 49, py, v, '#e2e8f0', '#059669', '#059669')
      } else {
        panels += plate(px + 49, py, v, '#e2e8f0', '#94a3b8', '#1e293b')
      }
    }

    // top marker at the top plate
    const topPlateMid = boxBottom - 6 - 22 - (s.stack.length - 1) * 24 + 11
    panels +=
      '<line x1="' + (px + 112) + '" y1="' + topPlateMid + '" x2="' + (px + 118) + '" y2="' + topPlateMid + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + (px + 121) + '" y="' + (topPlateMid + 4) + '" font-size="12" fill="#64748b">top</text>'

    // the move, named
    for (let j = 0; j < s.action.length; j++) {
      panels +=
        '<text x="' + cx + '" y="' + (236 + j * 18) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.action[j] + '</text>'
    }

    if (s.fare) {
      panels += pill(cx, 274, 'the fare · 104')
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The evaluation walk of the postfix form forty twelve plus two multiply. Step one pushes forty. Step two pushes twelve, the stack holding forty below twelve. Step three: the plus pops twelve and forty and pushes fifty-two. Step four pushes two, the stack holding fifty-two below two. Step five: the multiply pops two and fifty-two and pushes one hundred four — the fare standing alone in the final panel." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The evaluation walk — 40 12 + 2 × on the operand stack</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">Read left to right: an operand is pushed; an operator pops two plates and pushes one — the fare 104 lands alone at the end.</text>' +
    panels +
    '<text x="40" y="344" font-size="12" fill="#334155">An operator always finds both its plates waiting — the pops never reach the spring base: the postfix order puts the pair before every operator.</text>' +
    '<text x="40" y="364" font-size="12" fill="#64748b">The walk ends with exactly one plate standing — the fare. The depth peaks at two plates here; the sibling fare 40 12 2 × + peaks at three.</text>' +
    '</svg>'
  )
}

export const blocks43b: Block[] = [
  { kind: 'heading', text: 'The conversion discipline — the shunting yard' },

  {
    kind: 'para',
    text: 'A railway that owns hills owns sidings, and the valley’s junction has a small shunting yard. What is a shunting yard? A stretch of track where an incoming train is re-formed into the order the hill climb demands. The metaphor is exact, so we keep the yard’s name for the algorithm. The incoming train is the infix token stream, read left to right exactly once. The departing train is the output — the postfix form, token by token. And the siding is the **operator stack**: one open end, and the last operator in is the first operator out — the plate dispenser of lesson 4.1, hired out to the yard for the day. An operator that cannot leave yet waits on the siding. So the whole art of the yard is deciding, at each token, who leaves and who waits.',
  },

  {
    kind: 'para',
    text: 'The rules are four, and each is one sentence. Rule one: an operand never waits. Numbers go straight from the incoming train to the departing one. Rule two: an operator waits on the siding — but before it parks, it clears the siding’s top. Every waiting operator whose tier is greater than or equal to the incoming tier is popped to the output first. That is exactly how the equal-tier left-to-right tiebreak becomes mechanics. Rule three: an opener is a wall. It is pushed, and no tier question ever pops it. Rule four: a closer is the wall’s clock. It pops operators to the output until its own opener surfaces, then discards the pair of marks. And at the end of the input, the siding flushes — top first — onto the departing train. That is the entire algorithm. Everything else in this section is just watching it work.',
  },

  {
    kind: 'algorithm',
    title: 'SHUNTING-YARD — the infix token stream re-formed into the postfix train',
    lines: [
      { code: 'siding ← empty stack; output ← empty train', note: 'The siding is the operator stack of lesson 4.1 — one open end; the output is the departing train of tokens.' },
      { code: 'for each token t, left to right:', note: 'One pass — the yard never re-reads a token; the single-scan discipline is already at work before any evaluation begins.' },
      { code: '    if t is an operand: append t to the output', note: 'Numbers never wait — a fare’s digits leave immediately.' },
      { code: '    if t is an operator:', note: 'Only operators may be asked to wait.' },
      { code: '        while siding.top is an operator of tier ≥ tier(t): pop it to the output', note: 'The tier check: an incoming operator clears its seniors — and its equals — before parking; this one line is the equal-tier tiebreak.' },
      { code: '        push t on the siding', note: 'Now the newcomer waits its turn.' },
      { code: '    if t is an opener: push t', note: 'The opener is a wall — it holds the yard open until its own closer arrives.' },
      { code: '    if t is a closer: pop operators to the output until the opener surfaces; discard the opener', note: 'The closer ignores tiers entirely — it is the override’s clock, the only move that pops past precedence questions.' },
      { code: 'at the end: flush the siding to the output, top first', note: 'Whatever still waits leaves now — this flush is what makes the × ride to the end of the 104 fare.' },
    ],
    note: 'Both conversions of this section are this one algorithm run twice; the two traces differ only in what their tokens ask the siding to hold.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Through the yard — (40 + 12) × 2, move by move',
    steps: [
      'Take the token stream left to right: $(~40~+~12~)~\\times~2$. Seven tokens in all — an opener, the base fare, a plus, the surcharge, a closer, the multiplier, the travellers.',
      'So, the opener is pushed to the siding — a wall that will hold the yard open. And the 40, an operand, never waits: the siding holds $(~$, the output train departs with 40.',
      'Now, the $+$ arrives. Beneath it on the siding sits only the opener, and an opener never pops for a tier question — so the $+$ parks: siding $(~+$. Meanwhile the 12 leaves straight away: output 40 12.',
      'Check the closer. The $)$ pops the waiting $+$ to the output and discards the opener — siding empty, output 40 12 +. The override has done its work: the pair is already on the departing train.',
      'Now, the $\\times$ arrives to an empty siding and parks. Nothing outranks it, and nothing is waiting to be cleared. The 2 leaves: output 40 12 + 2, siding $\\times$.',
      'Hence, at the end of the input, the siding flushes top first. The $\\times$ rides to the very end of the train: the departing postfix form is $40~12~+~2~\\times$, the machine form of the 104 fare.',
    ],
    answer: 'The 104 fare converts as $(40 + 12) \\times 2 \\rightarrow 40~12~+~2~\\times$ — the closer popping the held $+$ is the walk’s pivot.',
  },

  {
    kind: 'table',
    caption: 'The conversion state trace — ( 40 + 12 ) × 2 through the yard, the siding (operator stack, top last) and the output after each of the eight moves.',
    head: ['Move', 'Token', 'The move', 'The siding after', 'The output after'],
    rows: [
      ['1', '(', 'the opener is pushed — a wall', '(', '(empty)'],
      ['2', '40', 'an operand never waits', '(', '40'],
      ['3', '+', 'only the opener sits below — the tier check pops nothing', '( +', '40'],
      ['4', '12', 'an operand never waits', '( +', '40 12'],
      ['5', ')', 'the closer pops the + to the output, discards the opener', '(empty)', '40 12 +'],
      ['6', '×', 'the siding is empty — the × parks, nothing to clear', '×', '40 12 +'],
      ['7', '2', 'an operand never waits', '×', '40 12 + 2'],
      ['8', 'end', 'the flush pops the siding to the output', '(empty)', '40 12 + 2 ×'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the trace the way the trace law wants: stack by stack, move by move. Watch the $+$ first. It rides the siding for three consecutive moves — pushed at move 3 over the opener, held there through the 12’s departure, released only when the closer arrives at move 5. That is what it means for the operator stack to hold the low-precedence $+$ open: the opener was a wall, the $+$ waited behind it, and no tier question could touch either. Now watch the $\\times$. It parks at move 6 and never moves again until the flush. It rides to the end of the train because nothing after it ever asks the siding to clear — and the flush is top-first. Put the two facts together and you have the whole conversion. An operator leaves the siding for one of two reasons: a tier question evicts it, or a closer or the end-flush releases it. There is no third way.',
  },

  {
    kind: 'para',
    text: 'Now run the same yard on the second fare, the one without parentheses: $40 + 12 \\times 2$. The 40 leaves. The $+$ parks on the empty siding. The 12 leaves. Siding $+$, output 40 12 — identical so far to its sibling. Then the $\\times$ arrives, and the tier check finally has real work. The siding’s top is the $+$, whose tier is the low tier. The incoming $\\times$ is the high tier. And the rule pops waiting operators of tier greater than or equal to the incoming tier. The waiting $+$ is strictly lower — so nothing is evicted, and the $\\times$ parks above it: siding $+~\\times$. The 2 leaves. The input ends. The flush pops the siding top first, and the $\\times$ departs before the $+$. The output train is $40~12~2~\\times~+$ — the machine form of the 64 fare. There it is: the multiply-now-add-late pairing the tier table promised, now baked into token order.',
  },

  {
    kind: 'table',
    caption: 'The no-parentheses conversion trace — 40 + 12 × 2: the × parks above the waiting + (the tier check evicts nothing), and the end-flush pops the × first.',
    head: ['Move', 'Token', 'The move', 'The siding after', 'The output after'],
    rows: [
      ['1', '40', 'an operand never waits', '(empty)', '40'],
      ['2', '+', 'the siding is empty — the + parks', '+', '40'],
      ['3', '12', 'an operand never waits', '+', '40 12'],
      ['4', '×', 'the tier check: the waiting + is the LOW tier — it does not clear — the × parks above it', '+ ×', '40 12'],
      ['5', '2', 'an operand never waits', '+ ×', '40 12 2'],
      ['6', 'end', 'the flush pops top first: × before +', '(empty)', '40 12 2 × +'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'One pop’s timing, forty rupees',
    text: 'Put the two traces side by side, and the parentheses’ entire work becomes visible as a single move. In the 104 fare, the closer pops the $+$ early — move 5 — so the $+$ departs before the $\\times$ even arrives. In the 64 fare, no closer exists. So the $+$ waits behind the $\\times$ and departs last. Same three numbers. Same yard. Same rules. Why do the fares differ by 40? Because one pop happened early instead of late. That is all the override ever does — it never argues with the table; it just re-clocks one pop.',
  },

  { kind: 'heading', text: 'The evaluation walk — one stack, one scan' },

  {
    kind: 'para',
    text: 'The departing train is now the machine’s input. What is the evaluation rule? It is two sentences long. An operand is pushed onto the **operand stack**. An operator pops two plates — the first pop is the right operand, the second pop is the left — applies itself, and pushes the one result. That is all. Now look at what is missing from this rule. No precedence table. No parentheses to match. No look-ahead. The yard already answered every pairing question, and the postfix order hands the answers over in exactly the sequence the stack wants them. The order-first form and the last-in-first-out stack were made for each other. An operator always arrives immediately after the two values it claims — and those two values are always the two freshest plates.',
  },

  {
    kind: 'algorithm',
    title: 'EVALUATE-POSTFIX — the machine form priced in one scan',
    lines: [
      { code: 'plates ← empty stack', note: 'The operand stack — the dispenser again, this time loaded with fares, not thalis.' },
      { code: 'for each token t, left to right:', note: 'One pass, one touch per token — the census the next section prices.' },
      { code: '    if t is an operand: push t', note: 'One O(1) verb — chapter 1’s ADT promise, kept.' },
      { code: '    if t is an operator: right ← pop(); left ← pop(); push(left t right)', note: 'Two pops and one push — the first pop is the RIGHT operand, the second the LEFT; the distinction is cosmetic for + and × and decisive for − and ÷.' },
      { code: 'fare ← pop() — exactly one plate stands', note: 'A well-formed train leaves exactly one plate: two plates or zero plates means the train was malformed, and the walk refuses.' },
    ],
    note: 'The underflow guard is inherited from 4.1: a pop on the empty dispenser hands back the spring base and refuses — the malformed train 40 12 + + would ask its second + for two plates and find one.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. On the plate stack — 40 12 + 2 ×, token by token',
    steps: [
      'Take the departing train left to right: $40~12~+~2~\\times$. Three operands and two operators — five tokens, no parentheses anywhere.',
      'So, the 40 is pushed; the 12 is pushed. The dispenser holds two plates now — 40 below, 12 on top, the top index at the second plate.',
      'Now, the $+$ fires. It pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands where two stood.',
      'Check the $\\times$. The 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
      'Hence the walk ends with exactly one plate standing: 104. The same fare the desk’s parentheses priced — reached with no table, no marks to match, one token at a time.',
    ],
    answer: '$40~12~+~2~\\times$ evaluates to 104 — the $+$ collapse to 52 first, the $\\times$ collapse to 104 second, five tokens, one scan.',
  },

  {
    kind: 'figure',
    caption:
      'The evaluation stack at every step of $40~12~+~2~\\times$: push 40; push 12; the $+$ pops 12 and 40 and pushes 52; push 2; the $\\times$ pops 2 and 52 and pushes 104 — the fare standing alone in the last panel.',
    svg: ds43EvaluationStackSvg(),
  },

  {
    kind: 'table',
    caption: 'The evaluation state trace — 40 12 + 2 ×, the operand stack drawn bottom … top after each token; each operator’s two pops and one push named.',
    head: ['Step', 'Token', 'The move', 'The stack after (bottom … top)'],
    rows: [
      ['1', '40', 'push 40', '40'],
      ['2', '12', 'push 12', '40 · 12'],
      ['3', '+', 'pops 12 (right) and 40 (left); pushes 40 + 12 = 52', '52'],
      ['4', '2', 'push 2', '52 · 2'],
      ['5', '×', 'pops 2 (right) and 52 (left); pushes 52 × 2 = 104', '104 — the fare'],
    ],
  },

  {
    kind: 'para',
    text: 'Now the sibling train — the 64 fare’s machine form: $40~12~2~\\times~+$. The reading is the same two sentences, and the first half is a straight push. 40, then 12, then 2. Three plates standing: 40 at the bottom, 2 at the top. That is the deepest the dispenser is asked to go in either fare. Then the $\\times$ fires first in this train. It pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$ — the stack falls to two plates, 40 below, 24 above. Then the $+$ closes the walk: it pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$. The fare is 64. And notice what just happened: the multiply-first pairing that the tier table promised in infix, and that the yard baked into token order, has been executed by a machine that never once consulted a tier.',
  },

  {
    kind: 'table',
    caption: 'The second evaluation trace — 40 12 2 × +: all three numbers wait first, then the × fires (24), then the + fires (64) — the precedence baked into the order.',
    head: ['Step', 'Token', 'The move', 'The stack after (bottom … top)'],
    rows: [
      ['1', '40', 'push 40', '40'],
      ['2', '12', 'push 12', '40 · 12'],
      ['3', '2', 'push 2 — the deepest moment: three plates', '40 · 12 · 2'],
      ['4', '×', 'pops 2 (right) and 12 (left); pushes 12 × 2 = 24', '40 · 24'],
      ['5', '+', 'pops 24 (right) and 40 (left); pushes 40 + 24 = 64', '64 — the fare'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Postfix needs no parentheses — the two fares are the proof',
    text: 'The pairing information that infix carries in curved marks, postfix carries in token order — and the two traces just walked are the demonstration. The same three numbers — 40, 12, 2 — pair as “add first, then double” in $40~12~+~2~\\times$, and as “double the surcharge, then add” in $40~12~2~\\times~+$. Two token orders. Two fares. 104 against 64. No parentheses appear in either train, and none are needed. For any infix expression whatever, the yard produces exactly one postfix train, and that train pairs exactly as the infix — parentheses included — was meant to. The notation has absorbed the rulebook. That is the whole proof — and you just walked it twice.',
  },

  {
    kind: 'para',
    text: 'The guards close the section honestly. First guard: underflow — the 4.1 refusal. A malformed train that asks an operator for plates that are not there gets the spring base handed back and the walk stopped. Take $40~12~+~+$: its second $+$ would find only the 52 standing. But the yard’s output is guaranteed well-formed, so this guard is a fence against bad input, not a daily cost. Second guard: overflow — the 4.1 capacity. The buffet dispenser holds six plates, and the deepest any fare of this lesson goes is three. The fixed-capacity honesty of chapter 2’s array is priced here in plates, and the desk’s arithmetic does not come close to the ceiling. What the two walks cost in scans is the next section’s census, and it is the chapter’s cleanest number.',
  },
]

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part C: the LAST third — the single-scan census, the GATE lens, the
   ch.5 doorstep, then the quiz (key [0, 2, 4, 4, 1]) and the exercises
   (L1/L2/L3), with the two SOLUTION builders ds43ShuntingTraceSvg()
   (the siding + output at every move of the 104 conversion) and
   ds43SecondFareSvg() (the 64 evaluation, the × firing first)
   (pins C04–C10, R05). */

/* ------------------------------------------------------------------ */
/* THE SHUNTING TRACE (solution figure) — the siding (operator stack)  */
/* and the departing output after each of the eight moves that walk   */
/* ( 40 + 12 ) × 2 through the yard to 40 12 + 2 ×.                    */
/* ------------------------------------------------------------------ */
function ds43ShuntingTraceSvg(): string {
  const W = 940
  const H = 340
  const colX = 120
  const colW = 101

  const moves: {
    token: string
    kind: 'paren' | 'operand' | 'operator' | 'end'
    siding: string[] // bottom … top
    output: string
    move: string
  }[] = [
    { token: '(', kind: 'paren', siding: ['('], output: '(empty)', move: 'push (' },
    { token: '40', kind: 'operand', siding: ['('], output: '40', move: 'out: 40' },
    { token: '+', kind: 'operator', siding: ['(', '+'], output: '40', move: 'push +' },
    { token: '12', kind: 'operand', siding: ['(', '+'], output: '40 12', move: 'out: 12' },
    { token: ')', kind: 'paren', siding: [], output: '40 12 +', move: 'pops the +' },
    { token: '×', kind: 'operator', siding: ['×'], output: '40 12 +', move: 'push ×' },
    { token: '2', kind: 'operand', siding: ['×'], output: '40 12 + 2', move: 'out: 2' },
    { token: 'end', kind: 'end', siding: [], output: '40 12 + 2 ×', move: 'flush ×' },
  ]

  const plate = (cx: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + (cx - 20) + '" y="' + y + '" width="40" height="16" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (y + 12) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'

  let cols = ''
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i]
    const cx = colX + i * colW + colW / 2

    // the token chip
    const tw = Math.max(26, m.token.length * 10 + 14)
    if (m.kind === 'operator') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + m.token + '</text>'
    } else if (m.kind === 'paren') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">' + m.token + '</text>'
    } else if (m.kind === 'end') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + m.token + '</text>'
    } else {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + m.token + '</text>'
    }

    // the siding — an open-top box holding up to two plates
    cols +=
      '<line x1="' + (cx - 24) + '" y1="112" x2="' + (cx - 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 24) + '" y1="168" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx + 24) + '" y1="112" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>'
    for (let k = 0; k < m.siding.length; k++) {
      const v = m.siding[k]
      const py = 168 - 4 - 16 - k * 18
      if (v === '(') {
        cols += plate(cx, py, v, '#e2e8f0', '#d97706', '#d97706')
      } else {
        cols += plate(cx, py, v, '#2563eb', '#2563eb', '#ffffff')
      }
    }

    // the departing output after the move
    const outInk = m.output === '(empty)' ? '#94a3b8' : '#059669'
    cols += '<text x="' + cx + '" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="' + outInk + '">' + m.output + '</text>'

    // the move, named
    cols += '<text x="' + cx + '" y="266" text-anchor="middle" font-size="12" fill="#334155">' + m.move + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The shunting-yard trace of the 104 fare, move by move. Move one pushes the opener. Move two sends 40 out. Move three pushes the plus over the opener. Move four sends 12 out. Move five, the closer pops the plus to the output, leaving 40 12 plus, and discards the opener. Move six pushes the multiply on the empty siding. Move seven sends 2 out. Move eight, the end flush, pops the multiply last: the output 40 12 plus 2 multiply." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The shunting-yard trace — ( 40 + 12 ) × 2, move by move</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">The siding (operator stack) and the output after each of the eight moves; the closer pops the held + — the walk’s pivot at move five.</text>' +
    '<text x="14" y="88" font-size="12" font-weight="700" fill="#64748b">the token</text>' +
    '<text x="14" y="146" font-size="12" font-weight="700" fill="#64748b">the siding</text>' +
    '<text x="14" y="226" font-size="12" font-weight="700" fill="#64748b">the output</text>' +
    '<text x="14" y="266" font-size="12" font-weight="700" fill="#64748b">the move</text>' +
    '<line x1="120" y1="102" x2="930" y2="102" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="182" x2="930" y2="182" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="240" x2="930" y2="240" stroke="#e2e8f0" stroke-width="1"/>' +
    cols +
    '<text x="40" y="302" font-size="12" fill="#334155">The + rides the siding from move three to five — held behind the amber opener, released only by the closer: the override as stack discipline.</text>' +
    '<text x="40" y="322" font-size="12" fill="#64748b">The × arrives to an empty siding and parks; the end-flush pops it last, so the departing train ends 40 12 + 2 ×.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SECOND FARE (solution figure) — the operand stack of            */
/* 40 12 2 × + drawn at every step: three plates waiting, the ×        */
/* collapse to 24, the + collapse to 64 — the amber badge marking      */
/* the deepest moment.                                                 */
/* ------------------------------------------------------------------ */
function ds43SecondFareSvg(): string {
  const W = 940
  const H = 400
  const panelY = 76
  const panelH = 240
  const panelW = 160

  const steps: {
    n: number
    token: string
    op: boolean
    stack: string[] // bottom … top
    action: string[]
    badge: 'none' | 'deepest' | 'fare'
  }[] = [
    { n: 1, token: '40', op: false, stack: ['40'], action: ['push 40'], badge: 'none' },
    { n: 2, token: '12', op: false, stack: ['40', '12'], action: ['push 12'], badge: 'none' },
    { n: 3, token: '2', op: false, stack: ['40', '12', '2'], action: ['push 2'], badge: 'deepest' },
    { n: 4, token: '×', op: true, stack: ['40', '24'], action: ['× pops 2 and 12', 'pushes 24'], badge: 'none' },
    { n: 5, token: '+', op: true, stack: ['64'], action: ['+ pops 24 and 40', 'pushes 64'], badge: 'fare' },
  ]

  const plate = (x: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="62" height="22" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 31) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string, fill: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let panels = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const px = 40 + i * 172
    const cx = px + 80

    panels +=
      '<rect x="' + px + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>'

    panels +=
      '<circle cx="' + (px + 24) + '" cy="100" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 24) + '" y="104.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.n + '</text>'

    const tw = Math.max(26, s.token.length * 10 + 16)
    if (s.op) {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + s.token + '</text>'
    } else {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.token + '</text>'
    }

    const boxX = px + 45
    const boxTop = 128
    const boxBottom = 214
    panels +=
      '<line x1="' + boxX + '" y1="' + boxTop + '" x2="' + boxX + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + boxX + '" y1="' + boxBottom + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (px + 115) + '" y1="' + boxTop + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>'

    for (let k = 0; k < s.stack.length; k++) {
      const v = s.stack[k]
      const py = boxBottom - 6 - 22 - k * 24
      if (v === '64') {
        panels += plate(px + 49, py, v, '#059669', '#059669', '#ffffff')
      } else if (v === '24') {
        panels += plate(px + 49, py, v, '#e2e8f0', '#059669', '#059669')
      } else {
        panels += plate(px + 49, py, v, '#e2e8f0', '#94a3b8', '#1e293b')
      }
    }

    const topPlateMid = boxBottom - 6 - 22 - (s.stack.length - 1) * 24 + 11
    panels +=
      '<line x1="' + (px + 112) + '" y1="' + topPlateMid + '" x2="' + (px + 118) + '" y2="' + topPlateMid + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + (px + 121) + '" y="' + (topPlateMid + 4) + '" font-size="12" fill="#64748b">top</text>'

    for (let j = 0; j < s.action.length; j++) {
      panels +=
        '<text x="' + cx + '" y="' + (236 + j * 18) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.action[j] + '</text>'
    }

    if (s.badge === 'deepest') {
      panels += pill(cx, 274, 'deepest · 3 plates', '#d97706')
    } else if (s.badge === 'fare') {
      panels += pill(cx, 274, 'the fare · 64', '#059669')
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The evaluation walk of the second postfix form, forty twelve two multiply plus. Step one pushes forty. Step two pushes twelve. Step three pushes two — three plates standing, the deepest moment, marked in amber. Step four: the multiply pops two and twelve and pushes twenty-four. Step five: the plus pops twenty-four and forty and pushes sixty-four — the fare standing alone." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The second fare — 40 12 2 × + on the operand stack</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">All three numbers wait first: the × pops 2 and 12 and pushes 24; the + pops 24 and 40 and pushes 64 — the fare 64.</text>' +
    panels +
    '<text x="40" y="344" font-size="12" fill="#334155">The deepest moment is move three — three plates standing: the × finds both its operands waiting, one of them two plates below the top.</text>' +
    '<text x="40" y="364" font-size="12" fill="#64748b">The precedence is baked into the order: the × fires first here, the + fired first in the sibling — the machine consulted no tier table.</text>' +
    '</svg>'
  )
}

export const blocks43c: Block[] = [
  { kind: 'heading', text: 'The single-scan census, and the road forward' },

  {
    kind: 'para',
    text: 'What did the two walks cost? The census is the chapter’s cleanest number. Take the 104 fare’s train, $40~12~+~2~\\times$, and count with me. Five tokens — and every one of them is touched exactly once. The 40 is read and pushed. The 12 is read and pushed. The $+$ is read, pops twice and pushes once. The 2 is read and pushed. The $\\times$ is read, pops twice and pushes once. The walk ends. No token is ever re-read. No token is skipped. No look-ahead peers past the current token. Nothing scans backwards to find a mark it passed. One pass, $n$ tokens, $O(n)$. And this is not a property of the fare — it is a property of the form. Any well-formed postfix train, of any length, evaluates in exactly one single scan.',
  },

  {
    kind: 'para',
    text: 'The discipline is what removes the re-scan, and it is worth saying precisely how. Picture a machine handed raw infix. At every operator it faces two questions. Which pair do I claim? And where is my matching parenthesis, if I have one? Answering either question by scanning costs look-ahead or a second pass. Find the highest-tier operator, evaluate its pair, then hunt the next. Or dive to the innermost bracket and climb back out. Postfix has already answered both questions before the machine starts. How? The yard wrote the answers into the order of the tokens. The pair is always the two freshest plates. And there are no brackets to match, because none exist. So who carries the memory of unfinished work? The stack. The pending left operand waits on a plate while the right operand is still being read — and last-in-first-out serving is exactly the order the pending work must be resumed in. The notation pays the bookkeeping cost up front, at conversion time, and the evaluation collects it as a single pass.',
  },

  {
    kind: 'derivation',
    title: 'The single-scan census for 40 12 + 2 ×',
    statement: 'Count the work the evaluation walk does on the 104 fare’s postfix train, token by token, and total the stack’s moves.',
    steps: [
      {
        label: 'The token census',
        formula: 'n = 3 + 2 = 5',
        explanation: 'Three operands (40, 12, 2) and two operators ($+$, $\\times$). Five tokens in all, and each is touched exactly once — the pass is single by construction.',
      },
      {
        label: 'The push census',
        formula: '3 + 2 = 5 \\text{ pushes}',
        explanation: 'Three operand pushes — the 40, the 12 and the 2 — plus one result push per operator: the 52 and the 104. Every push is one $O(1)$ verb, one small move of the open end.',
      },
      {
        label: 'The pop census',
        formula: '2 \\times 2 = 4 \\text{ pops}',
        explanation: 'Each operator pops exactly two plates. The $+$ pops 12 and 40; the $\\times$ pops 2 and 52. Four pops in all, each $O(1)$ — and never once reaching the spring base.',
      },
      {
        label: 'The census total',
        formula: '5 + 4 = 9 \\text{ stack moves}',
        explanation: 'Nine moves of the open end for five tokens. And the general law is visible right in the counting: $k$ operands mean $k - 1$ operators, so the plates fall from $k$ to exactly one — the fare.',
      },
    ],
    result: 'One pass, five tokens, nine $O(1)$ stack moves — the evaluation is $O(n)$, and no token is ever re-read: the single-scan census.',
  },

  {
    kind: 'formula',
    name: 'The single-scan law',
    latex: '\\text{one pass} \\; = \\; n \\text{ tokens} \\times 1 \\text{ touch each} \\; = \\; O(n)',
    note: 'The evaluation reads the train once, left to right. One push per operand. Two pops and one push per operator. The census counts touches — and the touches never outnumber the tokens.',
  },

  {
    kind: 'para',
    text: 'The same census prices the conversion. The shunting yard reads the infix stream once, left to right. One siding push or one output append per token — plus, for each operator, the tier-clearing pops. And the total of those pops still never exceeds the number of operators pushed, since every operator is popped exactly once wherever it goes. One pass in, one pass out. The whole discipline — parentheses, tiers, tiebreaks — is settled between two linear scans, and the fare is priced after $O(n)$ work end to end. This is the quiet argument of the chapter at its loudest. The stack’s two verbs, bought for $O(1)$ apiece in lesson 4.1, here assemble into a full notation pipeline — one that never once needs the array’s shift or the list’s walk. The open end alone carries an entire grammar.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Examination style — the convert-and-evaluate families',
    text: 'Under the CSE Section 4 line — Programming and Data Structures — the expression families are standing, and they come in three shapes. Shape one, the conversion trace: given an infix expression, the exam asks for the siding (operator stack) after a named token. The exam’s favourite moment is just after a closer, when a held operator has just been popped to the output. Shape two, the evaluation trace: given a postfix train, the exam asks for the plate stack after each token, and the freshest collapses — 52, then 104 — are the expected working. Shape three, the state question: which form results, or what the output reads at the end. The two fare trains 40 12 + 2 × and 40 12 2 × + are the two answers between which every distractor is built. The habit this lesson drills is the one the chapter has drilled throughout: draw the trace, move by move. The eye that trusts adjacency instead of the stack’s after-state is the exam’s prey.',
  },

  {
    kind: 'para',
    text: 'The expressions seat also closes a set of cousins that chapter 4 has been quietly assembling. First cousin: the bracket gate of lesson 4.1 — every opener pushed, every closer forced to match the popped opener. That is the yard’s closer in miniature: the same push-opener, pop-at-closer discipline, minus the tiers. Second cousin: the call stack — the guard’s clipboard, each boarding check pushed and popped in reverse order on the return leg. That is the recursion the prefix form invites, and chapter 5 will formalise it. Third cousin: the siding reversal — four coaches pushed M1 M2 M3 M4 and popped M4 M3 M2 M1, eight moves. That is the LIFO law in its barest form, the law that both this lesson’s stacks have now put on wages. And why do the language libraries that the C and Java books catalog ship a stack near the front of every collection hierarchy? For exactly this reason: expression work is the oldest wage the stack earns.',
  },

  {
    kind: 'para',
    text: 'The deepest cousin is still ahead, and it deserves naming forward. Return to the recursive definition the lesson opened with: an expression is an operand, or an operator applied to two expressions. Now draw that definition — every operator a fork, every operand a leaf. The 104 fare becomes a small tree: $+$ over 40 and 12, $\\times$ over that fork and the 2. Walk the tree with the operator between its branches, and you write infix. With the operator after both branches — postfix. Before both branches — prefix. Chapter 5 will give these three walks their formal names — the in-order, post-order and pre-order traversals. And it will find the same census waiting there: one walk, each node touched once. The traversal census is this lesson’s close cousin, and the expression tree is the door. What this chapter converted with a stack, the next chapter will simply see as a shape.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep to chapter 5',
    text: 'This is the last content lesson of the unit, and it ends one step from a bigger structure. The three notations of this lesson are the three traversals of one expression tree. The shunting yard is a stack walking that tree’s infix shadow. The evaluation is a stack walking its postfix shadow. Chapter 5 builds the tree itself — the hierarchy the valley’s station map has hinted at all along — and its traversal census will price the walks this chapter has already run. Here is the quiet surprise: the reader who can trace the siding and the plate stack has, without noticing, learned to trace a tree.',
  },

  {
    kind: 'para',
    text: 'So the unit closes. Three stations, three named edges. Lesson 4.1 gave the stack — the plate dispenser, the LIFO discipline, one open end at $O(1)$. Lesson 4.2 gave the queue family — the ring, the deque and the waitlist, the discipline of two ends. And this lesson gave the stack at work — the fare expressions converted and evaluated in one pass each, the precedence of a table turned into the order of a train. The next lesson is the unit review, which re-runs every witness on one plate: the plate walk and the ring wrap, the overflow and underflow refusals, the fares 104 and 64, and the traces this lesson has pinned. Beyond the review waits chapter 5 and the trees — the structure that both stacks of this chapter have been walking all along, without saying so.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fare desk feeds ( 40 + 12 ) × 2 through the shunting yard. What train leaves the yard — and what does the siding hold at the moment the closer ) arrives?',
        options: [
          'The output is 40 12 + 2 × — at the closer the siding holds ( +, and the closer pops the + to the output before discarding the opener',
          'The output is 40 12 2 × + — the yard re-orders by tier alone, so the high-tier × always departs first, parentheses or not',
          'The output is × + 40 12 2 — the yard emits each operator before the operands it will claim, the recursive form',
          'The output is 40 12 + 2 × — but the siding held ( + × when the closer arrived, and the closer pops both operators together',
          'The output is 40 + 12 2 × — the closer appends the + to the output between its own operands, where infix would keep it',
        ],
        answer: 0,
        explain:
          'The trace is pinned move by move, so read it like a story. The opener is pushed. The 40 leaves. The $+$ parks over the opener. The 12 leaves. And at the closer, the siding reads $(~+$ — the closer pops the $+$ to the output and discards the opener. The $\\times$ then parks on the empty siding and rides to the end at the flush. So the departing train is $40~12~+~2~\\times$. Option 1 quotes the no-parentheses fare’s output — but in $40 + 12 \\times 2$ there is no closer at all, and the $+$ waits behind the $\\times$ to the very flush. The closer’s early pop is precisely what the parentheses buy. Option 2 quotes the prefix form — a different walk altogether. The yard emits an operator only after the operands it claims have already left, never before. Option 3 has the right output but the wrong siding: the token order is $(~40~+~12~)~\\times~2$, so at the closer the $\\times$ has not even arrived — the siding holds only the $(~+$ pair. Option 4 leaves the $+$ where infix keeps it. But the whole point of the yard is this: waiting is done on the siding, and departure is done in order. An operator never re-enters the middle of the output.',
      },
      {
        q: 'The machine runs 40 12 2 × + on the operand stack. Which trace tells the truth?',
        options: [
          'Push 40, push 12, push 2; the leftmost operator + fires first, popping 12 and 40 and pushing 52; then × pops 2 and 52 and pushes 104 — the fare 104',
          'Read right to left: the + is met first, on an empty stack, and its pops hit the spring base — the 4.1 underflow refusal; the fare never lands',
          'Push 40, push 12, push 2; the × pops 2 (right) and 12 (left) and pushes 24; the + pops 24 (right) and 40 (left) and pushes 64 — the fare 64',
          'The machine cannot know the × binds first — postfix carries no parentheses, so the desk must supply them or the walk refuses the fare',
          'Push 40, push 12, push 2; the × pops 2 and 12 and pushes 24; the + then re-pops 40 and 12, still standing from the start, and pushes 52 — the fare 52',
        ],
        answer: 2,
        explain:
          'Postfix is scanned left to right, and an operator fires the moment it is read. In this train the $\\times$ is read before the $+$, so it fires first. It pops its two freshest plates — 2 and 12 — and pushes $12 \\times 2 = 24$. The $+$ then pops 24 and 40 and pushes $40 + 24 = 64$. Option 0 is the infix reflex — evaluating operators in their written left-to-right order. But here the $+$ is written after the $\\times$, and that trace lands 104 — the other fare’s value, on the wrong train. Option 1 names the right refusal for the wrong form. The right-to-left scan belongs to prefix. Run backwards on a postfix train, it meets the $+$ first on an empty stack — the underflow the 4.1 dispenser refuses. That is why direction is part of the form. Option 3 denies the form’s whole sale. The pairing is already in the order — exactly why postfix needs no parentheses; refusing would be the infix machine’s predicament, not the postfix machine’s. Option 4 double-spends plates. The 12 was consumed by the $\\times$’s pop — popped plates leave the stack — so at the $+$ the siding holds 40 and 24, not 40 and 12. The honest close is $40 + 24 = 64$.',
      },
      {
        q: 'The desk prices 40 + 12 × 2 — no parentheses this time. What does the expression mean? And what were the parentheses doing in the sibling fare (40 + 12) × 2?',
        options: [
          'It means (40 + 12) × 2 = 104 — the leftmost pair binds first, and the parentheses merely confirmed what left-to-right reading already does',
          'It means 104 as well — the same three numbers must price the same journey; the parentheses were a style choice on the board',
          'It means 40 + (12 × 2) = 64 because the × is the rightmost operator — whichever operator sits furthest right claims its pair first',
          'It means 64, and the parentheses in the sibling fare were decoration — the tier table gives the same pairing either way',
          'It means 40 + (12 × 2) = 64 — the × claims the 12 first because its tier is higher; the parentheses in the sibling fare were a precedence override, and the override is priced: 104 against 64',
        ],
        answer: 4,
        explain:
          'The tier table is decisive. $\\times$ is the high tier, $+$ the low tier, so $12 \\times 2 = 24$ pairs first and $40 + 24 = 64$. The parentheses in $(40 + 12) \\times 2$ were an override — raising the $+$ above the $\\times$ for one pairing — and the override is worth exactly $104 - 64 = 40$ at this desk. Option 0 invokes a left-to-right law that does not exist across tiers. The tiebreak only applies within one tier, and precedence outranks position between tiers. That is why $40 - 12 + 2$ pairs left but $40 + 12 \\times 2$ does not. Option 1 denies the board’s own arithmetic. The same three numbers price two different pairings, 104 and 64. The gap is the lesson’s opening witness, not a bookkeeping error. Option 2 lands the right value by the wrong law — position is irrelevant. Written $12 \\times 2 + 40$, the $\\times$ still binds first, because the tier, not the seat, decides. Option 3 is self-defeating: if the tier table paired both writings the same way, the parentheses would have nothing to override, and both fares would read 64. The 104 on the board proves the override worked.',
      },
      {
        q: 'During the evaluation of 40 12 + 2 ×, how deep does the plate stack get — and exactly when?',
        options: [
          'Three plates — all three numbers are pushed before any operator fires, the same shape as the sibling train',
          'One plate — the stack only ever holds the running result, each operator consuming both plates the moment it arrives',
          'Two plates — reached once, when 40 and 12 stand together; after the + collapses them to 52 the stack never holds two again',
          'Five plates — the stack mirrors the token stream, one plate per token scanned, operators included',
          'Two plates — reached twice: 40 under 12 before the + collapses them into 52, then 52 under 2 before the × collapses them into 104',
        ],
        answer: 4,
        explain:
          'The trace prices the ceiling exactly. Push 40, push 12 — depth 2. The $+$ collapses them into one plate, 52. Push 2 — depth 2 again. The $\\times$ collapses into 104. So the ceiling is two plates, touched at two distinct moments — because an operator must find both its plates already standing when it arrives. Option 0 describes the sibling train $40~12~2~\\times~+$, where all three operands genuinely wait before the $\\times$ fires. In this train the $+$ fires after only two pushes. Option 1 denies the holding. Between an operator’s arrival and its left operand’s use, the pending value must sit somewhere — and that somewhere is the plate under the top. Depth 2 is structural, not incidental. Option 2 has the census half right and forgets the second visit: after the collapse to 52, the 52 waits on the stack while the 2 is pushed on top of it. Option 3 confuses the stack with the stream — five tokens are read one at a time, and operators are verbs, not plates. They take no berth at all.',
      },
      {
        q: 'The single-scan census: why does postfix evaluation take one pass, O(n), and never re-read a token?',
        options: [
          'Because push and pop are O(1) — the top index moves one step per operation, so even a method that re-read tokens would stay fast',
          'Because the pairing is pre-computed into the token order — each of the five tokens is touched exactly once, an operand one push, an operator two pops and one push; the stack holds the pending work so the scan never looks back',
          'Because the fare is short — with only three numbers and two operators any method is effectively instant; the census holds only for desk-sized expressions',
          'Because the evaluation scans right to left, halving the work — the direction alone removes half the tokens from every pass',
          'Because the shunting yard already paid the full cost — once the conversion is done, the evaluation itself is free: O(1) for any train',
        ],
        answer: 1,
        explain:
          'The order-first form is the whole trick. An operator always arrives immediately after the two values it claims. So the machine needs no look-ahead to find a pair, and no re-scan to match a parenthesis. Infix’s two expensive questions are both already answered — and the stack remembers the pending left values between answers. Count the cost: the five tokens cost five touches. Three operand pushes. Two operators at two pops and one push each. One pass, $O(n)$. Option 0 states a true half: the $O(1)$ verbs make each move cheap. But cheap moves do not make a census. A method that re-read its tokens would take many cheap steps per token — and the pass count is precisely what the census measures. Option 2 misreads a general law as a small-number accident. The single scan holds for a train of any length — a hundred tokens or a million; the fare is only the illustration. Option 3 invents a direction the walk never uses: postfix reads left to right, and the right-to-left discipline belongs to the prefix form. Option 4 turns two walks into one free one. But the yard is itself one $O(n)$ pass, and the evaluation another — each walk is cheap because each is single-scan, not because either is free.',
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
            q: 'Walk (40 + 12) × 2 through the shunting yard. Name the siding and the output after every move, and write down the machine form that leaves the yard.',
            solution: [
              'Take the token stream left to right: $(~40~+~12~)~\\times~2$. Seven tokens in all — the opener, three operands, two operators and a closer, in that arrival order.',
              'So, the opener is pushed — a wall holding the yard open. And the 40, an operand, never waits: siding $(~$, output 40.',
              'Now, the $+$ arrives with only the opener beneath it. An opener never pops for a tier question, so the $+$ parks; and the 12 leaves straight away: siding $(~+$, output 40 12.',
              'Check the closer. The $)$ pops the held $+$ to the output and discards the opener — siding empty, output 40 12 +. The override’s work is done.',
              'Now the tail. The $\\times$ parks on the empty siding; the 2 leaves — output 40 12 + 2 — and the end-flush pops the $\\times$ to the end of the train.',
              'Hence the departing form is $40~12~+~2~\\times$ — the $+$ held open for three moves, and the $\\times$ riding to the very end.',
            ],
            answer: 'The siding and output after each move: ( /(, 40 /((, + /(( +, 12 /( +, ) /empty — 40 12 +, × /×, 2 /× — 40 12 + 2, end /empty — 40 12 + 2 ×.',
            figures: [
              {
                caption:
                  'The shunting trace for this solution: the siding and the departing output after each of the eight moves — the opener amber, the held + released by the closer at move five, the × flushed last.',
                svg: ds43ShuntingTraceSvg(),
              },
            ],
          },
          {
            q: 'Run the machine form 40 12 + 2 × on the operand stack. Name every push and every pop — and land the fare.',
            solution: [
              'Take the departing train left to right: $40~12~+~2~\\times$. Three operands and two operators — five tokens, no parentheses anywhere.',
              'So, the 40 is pushed; the 12 is pushed — two plates standing, 40 below, 12 on top.',
              'Now, the $+$ fires. It pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands.',
              'Check the $\\times$. The 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
              'Hence the walk ends with exactly one plate standing: 104 — the fare the desk’s parentheses priced, landed with no table and no mark to match.',
            ],
            answer: 'push 40; push 12; + pops 12 and 40, pushes 52; push 2; × pops 2 and 52, pushes 104 — the fare 104.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Convert 40 + 12 × 2 at the yard, then evaluate the result. Show why the × leaves the siding before the + — and land the fare.',
            solution: [
              'Take the stream: $40 + 12 \\times 2$. No parentheses this time — so the tier table alone decides every pairing.',
              'So, the 40 leaves; the $+$ parks on the empty siding; the 12 leaves. Siding $+$, output 40 12 — identical so far to its sibling’s walk.',
              'Now, the $\\times$ arrives, and the tier check has real work. The siding’s top is the $+$ — the LOW tier — and the rule clears only waiting operators of greater-or-equal tier. Nothing is evicted; the $\\times$ parks above: siding $+~\\times$, output 40 12 2 once the 2 leaves.',
              'Check the end-flush. The siding pops top first, $\\times$ before $+$, so the departing train is $40~12~2~\\times~+$ — not the sibling’s $40~12~+~2~\\times$. The bind order left with the tokens.',
              'Now evaluate. Push 40, push 12, push 2 — three plates, the deepest moment. The $\\times$ pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$. The $+$ pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$.',
              'Hence the fare is 64. The $\\times$ bound first because the yard had already moved it first — the precedence baked into the order, and priced 40 below the sibling fare.',
            ],
            answer: '40 + 12 × 2 → 40 12 2 × +; the × pops 2 and 12 and pushes 24, the + pops 24 and 40 and pushes 64 — the fare 64.',
            figures: [
              {
                caption:
                  'The second fare’s plate walk for this solution: 40 12 2 × + drawn step by step — three plates waiting at the deepest moment, the × collapse to 24, the + collapse to the fare 64.',
                svg: ds43SecondFareSvg(),
              },
            ],
          },
          {
            q: 'A fresh fare at the same desk: (24 + 18) × 3. Convert it at the yard, write the machine form — and evaluate it to the fare.',
            solution: [
              'Take the fresh stream: $(~24~+~18~)~\\times~3$ — the same shape as the 104 walk, with three new numbers riding the same discipline.',
              'So, the opener is pushed; the 24 leaves; the $+$ parks over the opener; and the 18 leaves. Siding $(~+$, output 24 18.',
              'Now, the closer pops the held $+$ to the output and discards the opener — output 24 18 +. The $\\times$ parks on the empty siding while the 3 leaves: output 24 18 + 3, siding $\\times$.',
              'Check the end-flush. The $\\times$ pops to the end of the train — the machine form is $24~18~+~3~\\times$, the 104 walk’s shape with new numbers.',
              'Now evaluate. Push 24, push 18; the $+$ pops 18 and 24 and pushes $24 + 18 = 42$. Push 3; the $\\times$ pops 3 and 42 and pushes $42 \\times 3 = 126$.',
              'Hence the fare is 126 — fresh numbers, very same moves. The discipline is unchanged by the cargo.',
            ],
            answer: '(24 + 18) × 3 → 24 18 + 3 ×; the + collapse 42, the × collapse 126 — the fare 126.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The prefix form × + 40 12 2: read it right to left on the operand stack and land the fare. Then say what the walk shares with the postfix evaluation — and what it mirrors.',
            solution: [
              'Take the prefix train right to left: $2, 12, 40, +, \\times$. The operands arrive before their operators — the exact mirror of the postfix reading.',
              'So, push 2, push 12, push 40 — three plates standing, the same deepest moment the sibling postfix fare shows.',
              'Now, the $+$ fires. The first pop is now the LEFT operand — 40 — and the second is the right, 12; it pushes $40 + 12 = 52$.',
              'Check the $\\times$. It pops 52 (left) and 2 (right) and pushes $52 \\times 2 = 104$ — the fare the postfix form also lands.',
              'Hence $\\times~+~40~12~2 \\rightarrow 104$: the same fare and the same plate census, with the pop roles mirrored. Prefix reads right to left because its operators ride before their operands; postfix reads left to right because its operators ride after.',
            ],
            answer: '× + 40 12 2, read right to left: push 2, 12, 40; the + pops 40 and 12, pushes 52; the × pops 52 and 2, pushes 104 — the same fare as the postfix walk, mirrored.',
          },
          {
            q: 'The desk must size the dispenser before the day’s walks. For the two machine forms 40 12 + 2 × and 40 12 2 × +: census the tokens, the stack moves and the deepest reach of the stack — then say which walk needs the wider dispenser.',
            solution: [
              'Take the token census first. Both trains carry five tokens — three operands and two operators — so both walks are single scans, each token touched once, $O(n)$ apiece.',
              'So, the move census is shared too. Five pushes apiece (the three operands 40, 12 and 2, plus the two results) and four pops apiece (two operators × two pops) — nine stack moves each, every one $O(1)$.',
              'Now, the depth census for $40~12~+~2~\\times$: the stack peaks at two plates — 40 under 12 before the $+$, then 52 under 2 before the $\\times$.',
              'Check the sibling $40~12~2~\\times~+$: all three operands wait before the $\\times$ fires, so the stack peaks at three plates — the walk’s deepest moment.',
              'Hence the sibling needs the wider dispenser — three plates against two — while the moves stay nine apiece. Dropping the parentheses changed nothing in the move census, and paid one plate of depth: the honest price of the order-first form.',
            ],
            answer: 'Both walks: 5 tokens, 9 stack moves, one pass each; the depth peaks at 2 plates for 40 12 + 2 × and 3 plates for 40 12 2 × + — the parenthesis-free train needs the wider dispenser.',
          },
        ],
      },
    ],
  },
]


const lesson43: Lesson = {
  id: 'ds-expressions-infix-prefix-postfix',
  number: '4.3',
  title: 'Expressions: Infix, Prefix, Postfix — Stacks at Work',
  concepts: [
          'The notation question: same numbers, different fares (104 against 64)',
          'The three forms: infix, postfix, prefix',
          'The precedence census: the tiers and the left-to-right tiebreak',
          'The shunting yard: the operator stack and the conversion walk',
          'The evaluation walk: two pops and a push per operator, one scan',
  ],
  objectives: [
          'Price the two fares: (40 + 12) x 2 = 104 against 40 + 12 x 2 = 64',
          'Write the postfix forms: 40 12 + 2 x and 40 12 2 x +',
          'Walk the conversion: the closer pops the plus, the times rides to the end',
          'Evaluate the first fare: the + collapse to 52, the x collapse to 104',
          'Evaluate the second fare: the x collapse to 24, the + collapse to 64',
  ],
  prerequisites: ['ds-the-queue-family'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks43a,
    ...blocks43b,
    ...blocks43c,
  ],
}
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


const lesson4R: Lesson = {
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

export const chapter4: Chapter = {
  number: 4,
  slug: 'stacks-and-queues',
  title: 'Stacks and Queues',
  summary: 'One door in, the same door out. That is the stack: last in, first out. Push, pop, peek. Then the other family: first in, first out. The plain queue, the ring, the two-ended deque, the priority line. Each gets an honest price table. Then the chapter puts stacks to work. Infix, prefix and postfix expressions get converted and solved on a stack. Function calls, parsing and BFS ride the same law.',
  status: 'complete',
  lessons: [
  lesson41,
  lesson42,
  lesson43,
  lesson4R
  ],
  plannedLessons: [],
}
