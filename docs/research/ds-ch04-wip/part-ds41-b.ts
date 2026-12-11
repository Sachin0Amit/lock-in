import type { Block } from '../../../src/data/library/types'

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
    text: 'The array door inherits one thing from chapter 2 it cannot shed: a fixed capacity, decided at build time. The depot’s dispenser was built with six cells the way chapter 2’s coach was poured with seventy-two berths — a number chosen once, at construction, and never revisited. Everything about the stack’s speed flows from that fixed block of cells; everything about its refusals flows from it too. A structure that promises $O(1)$ pushes on a slab of finite size must eventually be asked for a cell it does not have, and the honest structure says so out loud. This section walks both refusals as witnesses, because they are the two boundary conditions every push and pop in the field is tested against.',
  },

  {
    kind: 'para',
    text: 'The first witness is the overflow. Load the dispenser from empty: push(t1), push(t2), push(t3), push(t4), push(t5), push(t6) — and the index climbs 1, 2, 3, 4, 5, 6. Six pushes on six cells: top = 6, capacity = 6, full. Now the attendant reaches for a seventh thali and pushes — and the guard fires: the push is refused, top stays 6, and nothing anywhere is overwritten. The refusal is the whole point. The alternative — let the push silently spill into whatever bytes sit after cell 6 — is not a stack behaving badly; it is memory corruption wearing a stack’s uniform. The one-step law is worth pinning: the overflow fires exactly when a push arrives while top = capacity, because the only cell a push may write is cell top + 1, and there is no cell 7.',
  },

  {
    kind: 'table',
    caption: 'The overflow witness as a state trace — six accepted pushes, one refused seventh, and the pop that re-opens the door. The refusal is per attempt: the structure’s answer to a refused push is always the same — serve one, then try again.',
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
    text: 'Read the table down the verdict column first: one refusal between two acceptances — the structure does not refuse the seventh thali forever, it refuses it now. Then down the index column: the refused push leaves top exactly where the guard found it. The third row is the one to sit with: a single pop moves top from 6 to 5, and the very push that was refused a moment ago becomes lawful — capacity is a fact about cells, not a verdict about the future, and a full stack is one pop away from not being full.',
  },

  {
    kind: 'para',
    text: 'The second witness is the underflow, the mirror image: pop() arrives while top = 0. The column is empty, the spring has raised its last thali, and the next hand downward meets the spring base itself — the attendant’s fingers on steel, the physical picture being exactly the honest one. The code is the guard: if top = 0, refuse, and never read below cell 1. The danger is not decorative — cell 0 does not exist in the block, and the bytes at the address cells[0] would name belong to whatever the machine keeps beside the dispenser; an unguarded pop at top = 0 reads somebody else’s memory and then decrements the index into the negatives. The same guard protects peek(), which must also refuse on the empty column, for there is no top to read. The underflow is the one-open-end rule facing the wrong way — the structure would rather hand you the spring than lie to you.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two refusals — the honest bounds',
    text: 'Overflow: a push refused because top = capacity and the write would land outside the cells — top stays put. Underflow: a pop (or a peek) refused because top = 0 and the read would name a cell that does not exist — the spring base, handed to the attendant, and nothing read. These are not exceptions bolted onto the contract; they are the contract’s honesty. A fixed-capacity structure must say no sometimes, and a structure that serves anyway — by overwriting cell 6’s neighbour or reading below cell 1 — is not a lenient stack but a corrupt one. Every push and pop you write from now on carries these two guards, and the standing examination trap is the sequence that forgets one of them.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'overflow', def: 'The refusal a push meets when top = capacity: the only lawful target, cell top + 1, does not exist — the six-cell dispenser refusing a seventh thali while top = 6.' },
      { term: 'underflow', def: 'The refusal a pop (or peek) meets when top = 0: there is no top to serve, and reading below cell 1 would take memory that is not the stack’s — the spring base handed to the attendant.' },
      { term: 'the array door', def: 'The implementation that keeps the stack in a fixed block of cells with one index: fastest per verb, honest about its fixed capacity.' },
      { term: 'the linked door', def: 'The implementation that keeps the stack as a chain of nodes with the top at the head: grows without a declared capacity, pays a node per element.' },
    ],
  },

  { kind: 'heading', text: 'The O(1) census — the discipline pays' },

  {
    kind: 'para',
    text: 'Now collect the bill, because it is the smallest bill in the book. push touches the top and one cell: one index move, one write. pop touches the top and one cell: one read, one index move. peek reads one cell and moves nothing. isEmpty tests one integer. There is no verb on the door that consults a second element, and therefore no verb whose cost can grow with the number of thalis stored: every verb is $O(1)$, on a column of six or a column of six thousand. Chapter 2’s insert ripple — sixty-seven shifts to seat a record at berth 5 of the full seventy-two-berth coach, $72 - 5 = 67$ — cannot happen here, and it is worth saying why in one sentence: the ripple was the price of making room in the middle, and at an open end room never needs making. The stack is the array with its one expensive verb amputated by rule.',
  },

  {
    kind: 'para',
    text: 'The same census holds on the linked door, and chapter 3 already wrote the code. Coupling a newcomer directly behind the engine — the head insert — is exactly a stack push: the new node’s coupling is aimed at the old first node, and the head is re-aimed at the new node; two pointer writes, no walk, because the head is by definition always in hand. Lesson 3.1 named the natural customer of that insert at the time: a stack of dirty plates, a feed of incoming bookings. The stack keeps its top at the head of the chain, and the pop is the head delete — the head re-aimed one node along. The whole stack on this door is one pointer deep of state: the head, aimed at the top node.',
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
    text: 'Read the two listings side by side and the chapter’s thesis comes off the page. On the array door, push is an index move and a write; on the linked door, two pointer writes — different machinery, identical census. On the array door, pop is a read and an index move; on the linked door, one re-aim. peek and isEmpty have their mirrors too: read the head’s data; test head = null. The four verbs stay $O(1)$ whichever door you build, because the verbs were designed around a rule — one open end — and not around a layout. That is what an abstract data type means, said plainly: the stack is its four verbs; the array and the chain are two implementations of the same promise, and nothing in the promise can tell them apart.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) census — every stack verb, both doors',
    text: 'push, pop, peek and isEmpty are each $O(1)$ on the array door and on the linked door alike. The witnesses: push — one index move and one cell write, against two pointer writes at the head; pop — one read and one index move, against one head re-aim; peek — one read, no move; isEmpty — one test, top = 0 against head = null. And the standing contrast: the same array charged $O(n)$, sixty-seven shifts, for an insert at berth 5 — the price of making room, which an open end never pays.',
  },

  {
    kind: 'table',
    caption: 'The cost table’s stack rows — every verb constant on both doors, each cell carrying its witness, and the contrast row that explains why: the ripple cannot happen at an open end.',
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
    text: 'So which door does the depot build? The trade chapter 3 priced returns unchanged. The array door is the faster door per verb — the cells sit together, the working end stays warm in the machine’s cache, no node is ever claimed — but it was built with six cells and will refuse a seventh forever. The linked door grows one node at a time until the free store itself runs dry, and pays for the freedom with a node and a pointer per thali. A dispenser with a known rush-hour peak belongs on the array door; a bookings feed that grows all day belongs on the linked one. The choice is a capacity question, exactly as it was in chapter 3 — and notice what it is not: a behavioural question. Both doors serve the last-in thali first, because the power was never in the layout.',
  },

  {
    kind: 'para',
    text: 'One question is now owed an answer: what is a rule this strict actually for? A structure that refuses to reach its own middle had better be good for something, and the stack is good for three things at once. It reverses sequences, because pop hands back the mirror of push. It nests work, because the most recent task begun is the first task that can finish. And it matches pairs, because the most recent opener is the one the next closer must meet. The rest of this lesson walks all three jobs on the valley’s own railway — the siding, the clipboard and the ticket gate — and every one of them is the one-open-end rule doing the only thing it knows how to do.',
  },

  { kind: 'heading', text: 'The application census I — the siding reversal' },

  {
    kind: 'para',
    text: 'The maintenance rake arrives at the depot facing the wrong way: the coaches roll in as M1 M2 M3 M4, and the works need them out as M4 M3 M2 M1. Lesson 3.2 solved this with pointer craft — the in-place reversal that re-directed four couplings and one head without touching a siding. The depot also owns a simpler machine for the same job: a dead-end siding. And a dead-end siding is a stack as literally as the buffet dispenser is — coaches enter at one end only, the buffer stop closes the other, and the coach that entered last is the coach nearest the exit, the first one that can leave. Run the rake through it, and the rake reverses as a consequence of the geometry alone.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the siding reversal',
    steps: [
      'Take the siding empty and the rake on the arrival road, M1 first at the switch — nothing stored, the buffer stop down the far end.',
      'So, push the coaches through one at a time, in arrival order: push(M1) rolls to the far end, push(M2) couples behind it, push(M3) behind that, push(M4) last of all — the siding now reads M1 M2 M3 M4 from the buffer out, M4 at the open end.',
      'Now, pop the siding out: the first coach out is M4, the one that went in last; then M3, then M2, and M1 last of all.',
      'Check the move count: four coaches entered, four left — 4 pushes + 4 pops = 8 moves on 4 coaches, and every move was one coach crossing one door.',
      'Check the release order against the arrival order: arrived M1 M2 M3 M4 — released M4 M3 M2 M1. Reversed, exactly.',
      'Hence the siding did with geometry what lesson 3.2 did with craft: the stack reverses any sequence, because pop always hands back the mirror of push.',
    ],
    answer: 'The siding releases M4, then M3, then M2, then M1 — the arrival order reversed, in 4 pushes + 4 pops = 8 moves.',
  },

  {
    kind: 'figure',
    caption: 'The siding reversal: the arrival road delivers M1 M2 M3 M4 with M1 first at the switch; the dead-end siding is drawn as a stack track — M1 deepest at the buffer stop, M4 the top at the open end, each slot naming its push and its pop; the one open end is the same door in and out; the departure road carries M4 M3 M2 M1 away. The census strip: 4 pushes + 4 pops = 8 moves on 4 coaches.',
    svg: ds41SidingReversalSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure with the siding held sideways — it is the dispenser rotated ninety degrees, and the mapping is exact. The buffer stop is the spring base: the closed end, the thing the structure must never read past. The open end is the top: every push enters there, every pop leaves there, and it is the same door, which is the whole point of a dead end. M4 went in last and stands at the door; M1 went in first and sleeps against the buffer. The slot labels carry the trace in miniature: M1’s slot says push 1, pop 8 — first in, last out; M4’s says push 4, pop 5 — last in, first out; and no coach reaches the departure road except across the top slot, exactly as no thali leaves the dispenser except across the top.',
  },

  {
    kind: 'table',
    caption: 'The siding reversal as a state trace — the siding’s contents and its top index after every one of the 8 moves. The trace is Illustration 2 pinned to one axis: the stored column and the index move together.',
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
    text: 'Now state the general law, because four coaches are only a witness and the law is the purchase. Any sequence of n items, run through a stack, comes out reversed — in exactly n pushes and n pops, 2n moves, each move one item crossing the one open end; on four coaches that is 8 moves, on a hundred, 200. And the reversal is not a side effect — it is the stack’s identity: pop hands back the mirror of push because there is no other door. Compare honestly with lesson 3.2’s in-place reversal, because the trade is instructive: the pointer reversal spent 4 re-directions and one head write, zero extra track, and real craft; the siding spends 8 moves and zero craft, and needs the dead end to stand there at all. The stack delegates the order work to the structure’s rule — that is what buying a discipline means.',
  },

  {
    kind: 'para',
    text: 'The reversal was the first job. The remaining two are subtler, for in them the stack is not the visible machine but the discipline underneath one: the guard’s clipboard turns out to be the shape of every program you have ever run, and the ticket gate the shape of every expression you have ever written. Both reduce to the same four verbs on the same one index.',
  },
]
