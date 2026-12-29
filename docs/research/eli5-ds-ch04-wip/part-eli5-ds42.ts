import type { Lesson } from '../../src/data/library/types'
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


export const lesson42: Lesson = {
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
