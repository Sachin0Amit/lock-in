import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The discipline named — one open end' },

  {
    kind: 'para',
    text: 'Unit 3 closed with two structures and a cost table. Chapter 2 poured the array — the contiguous coach whose seventy-two berths could be read in one computed stride, berth 37 at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — and charged the ripple for rearrangement: sixty-seven shifts to seat a late booking at berth 5 of a full coach. Chapter 3 uncoupled the record from the address and gave the railway the linked rake — the two-write insert, the walking read. Unit 3’s review then stood at its signed door and named what was coming: the first structures in this book whose power is not a layout at all but a rule. This chapter walks through that door, and the stack walks first.',
  },

  {
    kind: 'para',
    text: 'The rule has been standing on the platform since chapter 1; what chapter 1 lacked was the machinery to build it. Lesson 1.2 walked three contracts in the wild — the buffet coach’s plate dispenser, the tea stall’s line, the guard’s manifest — and the dispenser was the most disciplined of the three: four verbs, push(x), pop(), peek() and isEmpty(), every one of them acting at a single place, the top. Lesson 1.2 ended on a promise: an implementer may keep the dispenser with berths, with coupled pages, or with a spring and a column of steel — chapter 4 prices those doors. This lesson keeps the promise. The plate dispenser returns as a real structure with two priced implementations, and the last-in-first-out behaviour chapter 1 observed as a curiosity of steel becomes the entire engineering argument.',
  },

  {
    kind: 'para',
    text: 'Define the structure precisely, because the definition is one sentence long. A **stack** is a linear collection in which all insertion and all removal happen at one end — the top — so that the element removed is always the element most recently inserted: last in, first out, the LIFO law. Nothing else is promised. The stack does not reach its middle, does not read its bottom, does not search, and does not let anything enter or leave except across the top. Chapter 1 named that behaviour a contract; this chapter builds the machinery that keeps it, and the machinery is almost embarrassingly small — on the array door, the whole dynamic state of a stack is one integer.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'stack', def: 'A linear collection with exactly one open end: every push and every pop acts at the top, so the most recently inserted element is always the one served — the plate dispenser made a structure.' },
      { term: 'top', def: 'The one open end of the stack, and in the array implementation also the name of the index that counts the stored elements: the stored thalis are exactly cells 1 through top.' },
      { term: 'push(x)', def: 'The insert verb: make x the new top. On the array door, top ← top + 1 and the newly opened cell takes x.' },
      { term: 'pop()', def: 'The delete verb: remove the top element and hand it back. On the array door, read cells[top], then top ← top − 1.' },
      { term: 'peek()', def: 'The read verb: report the top element without removing it — the honest way to ask who is next.' },
      { term: 'isEmpty()', def: 'The test the other verbs lean on: true exactly when the stack holds nothing — on the array door, top = 0.' },
      { term: 'LIFO (last in, first out)', def: 'The stack’s behavioural law: the served order is always the pushed order reversed, because only the top is ever reachable.' },
      { term: 'capacity', def: 'The fixed number of cells the array door is built with — the six-cell dispenser of this lesson; the ceiling the push verb must respect.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the stack — one open end',
    text: 'Four verbs, one address. push(x) makes x the new top and touches nothing deeper; pop() removes and returns the top; peek() reads the top without removing it; isEmpty() is true exactly when nothing is stored. The contract says not one word about cells, springs, couplings or addresses — it is a promise about behaviour, and any machinery that keeps the promise is a stack. Chapter 1 priced this contract on steel; this lesson builds it twice, once on chapter 2’s slab and once on chapter 3’s couplings, and the punchline is that the two builds behave identically — because the power was never in the layout. It is in the rule.',
  },

  {
    kind: 'para',
    text: 'Notice what the stack removed, because the removal is the entire design. Lesson 1.2’s List contract carried five verbs — access, length, search, insert, delete — and left both ends open; chapters 2 and 3 spent two chapters pricing that freedom and found it expensive on every door: the slab shifts to insert, the rake walks to read. The stack’s designers asked a different question: what if a structure simply refused to touch anywhere but one end? The refusal reads like a loss until you price it. Chapter 2’s insert ripple existed because an insert at berth 5 had to make room among the records behind it; at an open end, room never needs making — the new record lands beyond the last one, and nothing behind it moves. The discipline is not a limitation on the array’s power. It is a fence around exactly the part of that power nobody wanted to pay for.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the plate dispenser',
    steps: [
      'Take the buffet coach’s dispenser empty before the 8:05 service — isEmpty reports true, top = 0, and no thali is reachable.',
      'So, the attendant loads four: push(t1), push(t2), push(t3), push(t4) — each lands on the current top, so the column reads t1 at the bottom, then t2, then t3, with t4 on top; top = 4.',
      'Now, peek first: peek() reports thali-4 — and removes nothing. Top stays 4 and the length still reads 4.',
      'Then serve: pop() hands thali-4, pop() hands thali-3, pop() hands thali-2, pop() hands thali-1 — four pops, and after each one top steps down: 3, then 2, then 1, then 0.',
      'Check the two orders against each other: pushed t1 t2 t3 t4 — served t4 t3 t2 t1. The served order is exactly the pushed order reversed.',
      'Hence the law chapter 1 observed on steel now stands witnessed on a real structure: last in, first out — and after the fourth pop isEmpty reports true again, for top = 0 and the column is empty.',
    ],
    answer: 'The pops serve t4, then t3, then t2, then t1 — the pushed order reversed: LIFO, witnessed operation by operation.',
  },

  {
    kind: 'figure',
    caption: 'The plate dispenser as a stack: six cells with thali-1 through thali-4 loaded and cells 5 and 6 free; the top index marked at 4 and closed by the dashed boundary; push landing on the top, peek reading thali-4 without removing it, pop serving thali-4 first; the spring base at the foot — the underflow witness. The panels pin the one-index state (top = 4 after four pushes, top = 2 after two pops, capacity 6), the plate-walk trace and the four-verb census.',
    svg: ds41DispenserSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure the way chapter 2 taught you to read a structure drawing — state first, machinery second. The state is the amber gutter: top = 4. Everything the system knows about the dispenser is that one integer plus the cells themselves: the four loaded thalis are cells 1 through 4, the free cells 5 and 6 are simply cells the index has not reached, and the dashed amber line is not a physical object at all — it is where the index says the column ends. The peek arrow stops at the plate and takes nothing; the pop arrow is the only one that leaves with steel. And the spring at the foot is not decoration: it is the machine’s honest refusal, the part that has nothing to give when a pop arrives at an empty column.',
  },

  {
    kind: 'table',
    caption: 'The plate walk as a state trace — the dispenser’s full contents, the top index and the length after every operation. The peek row changes nothing; the four pops step top down 4 → 3 → 2 → 1 → 0.',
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
    text: 'The column worth staring at is the top column, because on the array door it is the whole implementation. After the four pushes top = 4; after two pops top = 2 — and notice that no verb ever consults anything but that index and the one cell it names. The length is not even a verb in the contract: it is top itself, readable at no charge, because in this convention the stored elements are exactly cells 1 through top and nothing else counts. Chapter 2 needed a ledger of offsets to say where a record was; the stack says it in one integer. This is the smallest dynamic state any structure in this book will ever carry, and it is fair to ask what such a small state can possibly buy. The next two sections answer: speed at every verb, and reversal for free.',
  },

  {
    kind: 'para',
    text: 'The peek deserves its own paragraph, because it is the verb examinations love to blur. peek() reads the top — thali-4, when top = 4 — and removes nothing: the top index does not move, the length does not change, and the dispenser after the peek is cell-for-cell the dispenser before it. The proof that nothing was taken is the pop that follows: pop the same dispenser and thali-4 is still the plate served. A peek that removed would be a pop wearing a different name; a peek that read deeper would break the one-open-end law; the honest peek is exactly one read of exactly one cell. When an exercise asks what changed after a peek, the answer is always the same: nothing.',
  },

  { kind: 'heading', text: 'The operation census — four verbs and two refusals' },

  {
    kind: 'para',
    text: 'Now build the machinery. The array door — chapter 2’s slab cut down to the dispenser’s proportions — is a block of six cells, cells[1..6], each able to hold one thali’s record, plus one integer, top, the index of the topmost stored cell. The convention is pinned once and used everywhere: the stored elements are exactly cells[1..top]; top = 0 means empty; top = 6 means full, because the six-cell dispenser has no cell 7. On this door the four verbs are four tiny pieces of code, and it is worth printing them together, because their shared smallness is the point.',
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
    text: 'Walk the code once, verb by verb. push(t5) on top = 4 is two machine steps: top ← top + 1 moves the index to 5, and cells[5] ← t5 writes the new thali into the cell the index just opened — nothing else in the block is touched. pop() is three: the guard, one read of cells[top], and top ← top − 1. peek() is the guard and one read, with no decrement anywhere; that is the code behind the paragraph above. And one honesty is worth naming now, because it surprises everyone the first time: after a pop, the cell below the new top still physically holds the served thali’s record — the label sits there like a nameplate on an empty room. That is not a bug. The stack is defined by the index — the stored elements are exactly cells[1..top] — so the cell at top + 1 is dead storage until the next push overwrites it, and the pop is correct to leave the nameplate behind.',
  },

  {
    kind: 'para',
    text: 'One paragraph of machine view, in the spirit of the ground texts, because the array door is a real object in memory. The six cells sit contiguously, cell k one fixed record-size stride from cell k − 1 — the same address arithmetic chapter 2 poured for the berth slab, where the 4-byte record put berth 37 at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — so cells[top] is one computed stride from the base, and the top index rides in a register. The discipline even collects a locality bonus the systems ground text would be the first to claim: every verb touches the top, the top is one or two cells, and those cells are therefore the hottest bytes in the structure — the machine’s cache keeps the working end of a stack warm without ever being asked.',
  },

  {
    kind: 'para',
    text: 'Two honest refusals remain, and they are the boundary of the whole design. What happens when a push arrives and top = 6 — when all six cells are full and the column can take no seventh thali? And what happens when a pop arrives and top = 0 — when the column is empty and the spring has nothing left to raise? These are the overflow and the underflow — the fixed capacity and the empty base made visible — and each gets a witness in the paragraphs ahead. The discipline chapter insists on them because this is precisely where beginners’ stacks die: an unguarded pop at top = 0 reads below the cells — memory that belongs to somebody else — and the refusal is the only honest answer.',
  },
]
