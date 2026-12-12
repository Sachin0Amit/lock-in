import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 4.1 met a structure whose whole character lived in a refusal: the buffet plate dispenser opened at exactly one end, and because it did, the last plate in was always the first plate out. That is the LIFO discipline — last in, first out — and the stack’s entire behaviour followed from a single decision about doors. This lesson makes the other decision. The queue keeps two ends and gives each end exactly one direction: riders board at the rear and are served at the front, and no operation is ever allowed to cross. The discipline is called FIFO — first in, first out — and it is the second great behavioural law of this book. The stack asked *which end is open?*; the queue asks *which way does each end point?*',
  },

  {
    kind: 'para',
    text: 'The valley has kept the example on the platform since chapter 1. The morning rake pulls in, the tea stall does its brisk trade, and in front of the counter stands the line. Anaya reaches the stall first and takes her place at the head of it; Bhaskar arrives a minute later and stands behind her; Chinmay behind him; Divya behind Chinmay. The attendant has one rule and keeps it perfectly: serve the line from the front, in arrival order, and let every new arrival join at the back. Nobody queues in the middle, nobody is served from the middle, and nobody who arrived later is ever served earlier. The line at the tea stall is the queue, almost embarrassingly literally — the structure is named after the thing itself.',
  },

  {
    kind: 'para',
    text: 'Walk the morning as the structure sees it, because this lesson’s pinned census rides on these four names. Each arrival is one **enqueue** — the insertion verb, *join at the rear*: enqueue(Anaya), then enqueue(Bhaskar), then enqueue(Chinmay), then enqueue(Divya). The first service is one **dequeue** — the deletion verb, *serve at the front* — and it serves Anaya, because she arrived first: the queue hands back exactly the rider who has waited longest. After that dequeue, the **front** query reads Bhaskar without removing him — he now stands at the head of the line — and the **length** query returns 3: Bhaskar, Chinmay and Divya remain. Four names, four verbs, and the FIFO law already visible in the after-states: the dequeue order will be Anaya, then Bhaskar, then Chinmay, then Divya — the arrival order, played back in full.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'queue', def: 'The container with two one-way ends: insertion only at the rear, deletion only at the front — the tea-stall line itself, discipline and all.' },
      { term: 'FIFO — first in, first out', def: 'The retrieval law of the queue: the element deleted is always the one that has been in the queue the longest; arrival order is service order.' },
      { term: 'enqueue', def: 'The queue’s insertion verb: a rider joins at the rear. In the stall’s line, an arrival takes their place at the back — never anywhere else.' },
      { term: 'dequeue', def: 'The queue’s deletion verb: the rider at the front is served and leaves. It takes no element argument — the structure alone decides who goes: the longest waiter.' },
      { term: 'front (the head)', def: 'The read-only query: who stands at the head of the line — returned without removal, the queue’s peek. After the walk above it reads Bhaskar.' },
      { term: 'rear (the tail)', def: 'The boarding end of the queue, where every enqueue lands — the back of the line, where Divya joined last.' },
      { term: 'length', def: 'The census query: how many riders the queue holds — 3 after the walk above, once Anaya has been served.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the queue — four clauses',
    text: 'A queue is an abstract data type with exactly two editing verbs and two queries. ONE DOOR IN: enqueue(x) inserts at the rear and nowhere else. ONE DOOR OUT: dequeue() deletes at the front and nowhere else, taking no argument — the structure, not the caller, chooses who leaves: the rider who has waited longest. THE QUERIES: front() reads the head without removing it, and length() counts the riders. THE FIFO LAW: the sequence of dequeues is always a prefix of the sequence of enqueues — arrival order is service order, exactly. Chapter 1 drew the List contract with five free verbs; the queue is that contract with the doors welded shut: access to the middle is not merely expensive here, it is meaningless.',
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
    text: 'The contract is honest about what it does not say: not one clause mentions memory. The queue is defined by its verbs — chapter 1’s ADT discipline, holding exactly as it held for the stack — and any substrate that honours the four clauses is a queue. Chapter 2’s slab can do it, chapter 3’s couplings can do it, and this lesson prices both, because the prices now differ in a way the stack’s never did. The plan runs in four stops. First the ring: the eight-seat platform bench, the array queue’s one honest layout, and the wrap arithmetic that makes it work. Then the census: why the ring’s verbs are $O(1)$ while a naive layout’s dequeue is not, and what the linked queue’s tail pointer charges for the same service. Then the two generalisations that share the family name: the deque, the platform’s two-ended gate, and the priority queue, the waitlist that breaks the line on purpose.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why FIFO? The fairness census',
    text: 'The line looks like kindness, but it is better: it is a guarantee. Among all service orders, FIFO minimises the maximum wait — no rider can be passed by a later arrival, so the worst-served rider waits no longer than everyone who arrived before them. The average wait, notice, comes out the same under any service order whatsoever; what FIFO buys is the worst case, and the worst case is what the stranded commuter and the operating system both actually fear. When an examination asks why schedulers and print spoolers run queues rather than stacks, this is the answer: the discipline bounds the damage.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The structure that came in from the street',
    text: 'The ground texts record, almost apologetically, that nobody knows who invented the stack or the queue — the notions were already lying around in mathematics and in the paper-based queues of ordinary life when computing arrived. That is worth a pause. The queue is one of the rare structures whose everyday name is not a metaphor but a description: the data structure inherited the ticketed line’s law wholesale, first come first served, and the invigilator, the print spool and the scheduler all enforce the same clause the tea stall does. When a structure is named after a social arrangement, learn the arrangement and you have learned the structure.',
  },

  { kind: 'heading', text: 'The ring — the eight-seat platform bench' },

  {
    kind: 'para',
    text: 'The implementation question comes first, because the queue is where the plain array fights back. Lay the line along a plain array with the front pinned at index 0, the way chapter 2 laid its rosters: Anaya takes seat 0, Bhaskar seat 1, and so on down the bench. The enqueue is easy — one write at the next free seat. But the dequeue is a small disaster: Anaya leaves seat 0, and every rider behind her must shift one seat forward to keep the front pinned at index 0. On a bench holding eight riders, one dequeue re-seats the remaining seven. Meet the **shifting dequeue** — the naive linear queue — and name it now, because it is this lesson’s standing counter-witness: an $O(n)$ deletion smuggled into a structure that promised to be cheap. The stack never had this problem; its one open end happened to be the array’s cheap end. The queue’s front is wherever the riders are, and the naive layout pays for it on every single serve.',
  },

  {
    kind: 'para',
    text: 'The cure is one of the great small ideas of the craft: **move the index, not the riders**. The riders stay seated exactly where they boarded; what moves is the *name* of the front. The platform’s waiting bench does this physically — eight seats numbered 0 through 7 — and the booking clerk keeps two counters running along them. The **front index** is the seat number of the next rider to be served. The **rear index** is the seat number where the next arrival will sit — note the precision, because it matters all lesson: rear names the next *free* seat, one seat beyond the last rider, not the last rider’s own seat. When Anaya is served, nobody shuffles: the clerk simply adds one to front. Underneath, the bench is still chapter 2’s slab, byte for byte — the queue lives in two indices riding on top of the array, and the riders never move again.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the ring (the circular queue)', def: 'An array queue whose front and rear indices advance around the seats with wrap-around arithmetic — the eight-seat platform bench; also called a circular buffer or circular array.' },
      { term: 'the front index', def: 'The seat number of the next rider to be served; dequeue reads it, then advances it.' },
      { term: 'the rear index', def: 'The seat number of the next free seat — where the next enqueue will land. It is not the last rider; it is one seat beyond, and it is empty by definition.' },
      { term: 'wrap-around', def: 'The arithmetic that treats seat 7’s successor as seat 0 — the bench’s two ends joined into a circle, so no index ever runs off the array.' },
      { term: 'modular arithmetic (mod)', def: 'The remainder operation: (7 + 1) mod 8 = 0, because 8 divided by 8 leaves remainder 0 — the mod makes any index cycle through the seats instead of climbing off the bench.' },
    ],
  },

  {
    kind: 'formula',
    name: 'The wrap law — the ring’s two advances',
    latex: '\\text{rear} \\leftarrow (\\text{rear} + 1) \\bmod 8 \\qquad \\text{front} \\leftarrow (\\text{front} + 1) \\bmod 8',
    note: 'Both indices advance the same way: one step forward, then the mod folds the result back into 0 through 7. From seat 7 the next step lands on seat 0 — $(7 + 1) \\bmod 8 = 0$ — which is why the structure is drawn as a circle. The riders never move; only the indices travel, and they travel around a bench whose ends are joined.',
  },

  {
    kind: 'para',
    text: 'Watch the arithmetic do its work at the joint, because the joint is where the naive layout died. The evening rake is due, the bench is crowded, and the rear index has climbed to seat 7: the next arrival will sit in seat 7, and the arrival after that must go somewhere. The wrap law answers. Once that rider boards seat 7, the rear advances to $(7 + 1) \\bmod 8 = 0$ — the next enqueue lands at seat 0, the very seat Anaya vacated at dawn, empty again for hours. The mod is doing precisely what a remainder does: after the last seat, the counting starts over. And this is the whole difference between the naive bench and the ring — not a different memory, only indices that are allowed to lap the circle instead of running off its right-hand end. One caution before the first trace: the rear index names the next *free* seat, so every seated rider sits strictly between front and rear, travelling forward around the circle.',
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
    text: 'Read the figure the way the examination will make you read it: as three numbers and a law. The state drawn is front = 2, rear = 1, count = 7 — and those three numbers are the entire state of the structure, exactly as the stack’s whole state was one number, its top index. Chinmay sits at seat 2, so he is next to be served; seat 1 is empty, so it is where the next enqueue lands; and the wrap arrow is not decoration but law — whenever any index stands at seat 7, its next advance computes $(7 + 1) \\bmod 8 = 0$ and re-enters the bench at the top. The road that produced this particular posture is walked step by step in the next section; hold the state itself in view, because what it hides is the most examined trap in this chapter.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the ring — read the drawn state',
    steps: [
      'Take the drawn bench strictly on its own terms: front = 2, rear = 1, count = 7 — three numbers, nothing else, and every question anyone can ask about this ring is answered from them.',
      'So, the next service: the front index names seat 2, and Chinmay sits there — dequeue() would serve Chinmay next, and front would then advance to $(2 + 1) \\bmod 8 = 3$, naming Divya.',
      'Now, the next boarding: the rear index names seat 1 — the one empty seat — so enqueue(Jatin) would write Jatin into seat 1 and advance rear to $(1 + 1) \\bmod 8 = 2$.',
      'Check the census: the seated riders run from front forward around the circle, stopping just before rear — seats 2, 3, 4, 5, 6, 7, 0 — which is exactly 7 riders, agreeing with the count: Chinmay, Divya, Elango, Farida, Gauri, Harish, Isha.',
      'Hence the strange posture hiding in the arithmetic: after that enqueue, rear would stand at 2 — and front is already 2 — so rear = front. An innocent-looking equality; the next section shows why it is the whole trouble with rings.',
    ],
    answer: 'front = 2 means Chinmay is served next; rear = 1 means the next rider boards seat 1; the census run — seats 2 through 0, forward — holds exactly the 7 seated riders; and the invited enqueue would set rear = front = 2.',
  },

  {
    kind: 'para',
    text: 'That equality deserves its own paragraph, because it is the trap the ring sets for every implementer. On the empty bench, front = rear = 0 — both indices at seat 0, nobody seated anywhere. Now suppose the bench fills completely, eight riders in eight seats: the rear index, advancing one seat past the last rider, wraps all the way around the circle and lands on… front. The full ring and the empty ring wear the same face. Two indices alone cannot tell *nobody is seated* from *every seat is taken*, and a structure that cannot tell its own emptiness from its own fullness is not yet honest. The next section walks the exact road to that posture and the two honest dialects that resolve it — one pays a seat, one pays a count.',
  },
]
