import type { Block } from '../../../src/data/library/types'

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
    text: 'Walk the road to the trapped state, because every index on the way is a step the examination loves. The morning stands where the tea-stall walk left it: Bhaskar at the front, three riders seated, front = 1, rear = 4, count = 3. The evening rush now arrives in order — Elango, Farida, Gauri, Harish — four enqueues that walk rear from seat 4 up to seat 7 and then through the joint: Harish takes seat 7, and rear computes $(7 + 1) \\bmod 8 = 0$, the wrap, live and pinned. Isha is next and lands in seat 0, the very seat Anaya vacated at dawn; rear advances to 1, and the count reaches 8 — every seat taken, the honest full, and look at the indices: front = rear = 1, wearing the empty ring’s face on the fullest bench of the day. One more dequeue serves Bhaskar from seat 1; front advances to $(1 + 1) \\bmod 8 = 2$; the count falls to 7. The bench now sits exactly as the figure drew it: front = 2, rear = 1, seven riders, one empty seat — and the trap armed.',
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
    text: 'Now look at what the arithmetic was hiding. Seven riders sit in eight seats; seat 1 stands empty; the next enqueue would legally write a rider there. Yet the ring *looks* full, and the looking is the trap. The empty bench was front = rear; step 10 above showed that the honestly full bench is front = rear too — the two indices collapse onto each other at both extremes, and the lazy fullness test *are the indices equal?* answers the same word for both. Two numbers that cannot tell zero riders from eight are two numbers short of a structure. So every honest implementation must answer the fullness question some other way, and there are exactly two honest answers — two dialects, as this chapter calls them. Both are right; they pay different prices, and the examination asks about both.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE FALSE-FULL TRAP — front = 2, rear = 1, count = 7',
    text: 'The pinned state of this chapter: seven riders in eight seats, and the ring *looks* full — because in the one-slot-sacrifice dialect it is declared full: $(1 + 1) \\bmod 8 = 2 = \\text{front}$, the fullness condition fires with a seat physically empty. The name is honest: the fullness is false as a fact about seats, true as a fact about the dialect’s law. Two repairs exist and both are examinable: refuse the eighth rider forever — full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — or carry a count and call the ring full only at count = 8, in which dialect this state is NOT full and the next rider boards seat 1. Never answer a fullness question about a circular queue without first asking *which dialect?*',
  },

  {
    kind: 'para',
    text: 'The first dialect refuses to ever fill the bench. Declare the ring full when $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ — that is, when exactly one free seat remains, the seat the rear is pointing at — and refuse the enqueue that would take it. The cost is printed on the bench for everyone to read: an eight-seat ring serves at most 7 riders, one seat sacrificed for the life of the structure, standing empty even in the evening rush. The purchase is an unambiguous emptiness: because the eighth rider is never admitted, the rear can never lap all the way around onto the front, so front = rear means empty and only empty. Both tests the structure needs — empty and full — collapse into single comparisons of the two indices, and no census rides along on every verb. This is the dialect most shipped implementations actually run, and its verdict at the pinned state is FULL, with seat 1 empty: the sacrificed seat, doing its job.',
  },

  {
    kind: 'para',
    text: 'The second dialect pays in bookkeeping instead of seating. Carry a third number — the count, the census — maintained on every verb: enqueue adds one, dequeue subtracts one. Empty is count = 0; full is count = 8; and the indices are free to lap each other, because the count alone tells the two faces of front = rear apart. At the pinned state the two dialects give opposite verdicts on the same rider. The sacrifice dialect has already declared the ring full — $(1 + 1) \\bmod 8 = 2 = \\text{front}$, the test fires — while the count dialect looks at count = 7, sees that full means count = 8, and seats the next rider in seat 1 without a murmur. The count-carrying ring serves all eight seats — that is its whole point — and its honest full state, all eight riders seated, sits at front = rear with count = 8: a posture the sacrifice dialect cannot ever reach, readable only because the count is carried.',
  },

  {
    kind: 'formula',
    name: 'The two fullness verdicts — the dialect laws',
    latex: '\\text{sacrifice: full} \\iff (\\text{rear} + 1) \\bmod 8 = \\text{front} \\qquad \\text{count: full} \\iff \\text{count} = 8',
    note: 'At front = 2, rear = 1, count = 7 the sacrifice dialect says full — $(1 + 1) \\bmod 8 = 2 = \\text{front}$, the test fires with a seat empty — while the count dialect says count = 7 is not full, since full means 8: one empty seat, two honest verdicts. The emptiness tests agree everywhere: front = rear (sacrifice) and count = 0 (count).',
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
        explanation: 'the riders run from the front index forward, seat by seat around the circle, stopping just before the rear index — the seat the rear names is the next to fill, never a seated one.',
      },
      {
        label: 'Count the run',
        formula: '\\text{count} = (\\text{rear} - \\text{front} + 8) \\bmod 8',
        explanation: 'walking from front up to rear crosses (rear − front) seats, and the + 8 before the mod repairs the arithmetic whenever rear has wrapped around behind front.',
      },
      {
        label: 'Check the pinned state',
        formula: '(1 - 2 + 8) \\bmod 8 = 7',
        explanation: 'front = 2, rear = 1: the formula returns 7 — seats 2, 3, 4, 5, 6, 7 and 0 seated, agreeing exactly with the carried count and with the figure.',
      },
      {
        label: 'Now check the honest full',
        formula: '(2 - 2 + 8) \\bmod 8 = 0',
        explanation: 'the count dialect at count = 8 sits at front = rear = 2, and the formula returns 0, not 8 — the mod arithmetic cannot tell zero riders from eight; it answers 0 for both faces of the collapsed indices.',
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
    text: 'There is no free dialect. The sacrifice ring spends one seat of capacity to keep its whole state in two indices; the count ring spends a third number, written on every single operation, to use every seat. Neither is wrong — they are two answers to *what is cheaper here, space or bookkeeping?* — and the discipline is to name the price before shipping the code. The examination’s version of this trade: given a fullness test, say which dialect it belongs to; given a capacity, say which dialect caps it there. 7 of 8 or all 8 — the number names the dialect every single time.',
  },

  { kind: 'heading', text: 'The census — two index moves against seven shifts' },

  {
    kind: 'para',
    text: 'With the dialects named, the census can be taken honestly. The ring’s enqueue is one test, one write and one advance: bench[rear] ← rider, rear ← (rear + 1) mod 8, count ← count + 1. The ring’s dequeue is one read and one advance. Nothing in either verb depends on how many riders are seated — 3 riders, 7 riders, the full 8, the work is the same constant handful of arithmetic — so both verbs are $O(1)$, and the ring keeps the promise the naive layout broke. Set the counter-witness beside it: the shifting dequeue on the full bench re-seats 7 riders to keep the front pinned at index 0, while the ring’s dequeue re-seats nobody and moves front instead — the same slab of chapter 2, the same seats, and the entire difference is *who moves*: the riders or the numbers. The naive layout’s sin was not the array; it was making the array’s contents do the bookkeeping.',
  },

  {
    kind: 'para',
    text: 'The naive layout has a second face worth naming, because it explains why the ring is *circular* rather than merely two-indexed. Refuse the shifting and simply let front advance: the served seats at the head of the array are left empty, rear climbs toward the last seat — and the layout dies at the right end. Rear stands at seat 7 with seats 0 through 6 half-empty behind it, and in a plain array the next enqueue has no legal seat: the bench is not full, it is merely *shaped wrong*, its free seats stranded on the wrong side of the array’s end. The wrap is the cure, and it is nothing more than the arithmetic already pinned: $(7 + 1) \\bmod 8 = 0$ sends rear around to reuse seat 0 — the array’s ends are joined into a circle, the stranded head becomes the filling tail, and the bench never runs out of legal seats while the count is honest. The ring is not a fancier array; it is the same array with the topology of its indices repaired.',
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
    text: 'And the couplings of chapter 3 price the same contract differently — worth its own paragraph, because the comparison completes the census. A linked queue keeps a head pointer at the front, where dequeue is the head’s single re-direction: $O(1)$, exactly the list’s delete-at-known-node. Enqueue is the reason the **tail pointer** exists at all. On a bare linked list, finding the last node costs the whole traversal, $O(n)$ — the walk from the engine to the van, every time a rider joined. The tail pointer holds the van’s address permanently, and the enqueue becomes: claim one node, write its payload, aim the old tail’s coupling at it, re-aim tail — two pointer writes, $O(1)$, *without the walk*. The tail pointer is a purchase, one stored pointer, whose entire job is to buy the enqueue off the traversal. So priced, the two substrates split the bill the same way: the ring pays its fixed capacity and its dialect arithmetic; the linked queue pays one pointer field per rider and the free store’s limits, but never refuses a rider for capacity’s sake — the overflow honesty chapter 3 earned, standing beside the ring’s honest refusal.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) census, pinned',
    text: 'The ring’s enqueue and dequeue are both $O(1)$ — two index moves and one write or read, no rider ever re-seated, whatever the bench holds. The counter-witness stands named: the naive linear queue’s dequeue shifts the block behind the served seat — 7 re-seatings on the full eight-seat bench, $n - 1$ in general — chapter 2’s ripple reborn inside a queue. The linked queue matches the ring verb for verb at $O(1)$ by paying a pointer per node, and its tail pointer is the specific purchase that keeps the enqueue off the $O(n)$ walk. FIFO does not require slowness anywhere: the discipline and the census are independent choices.',
  },

  { kind: 'heading', text: 'The deque — the platform’s two-ended gate' },

  {
    kind: 'para',
    text: 'The platform’s boarding gate, at rush hour, runs a different discipline from the tea stall: it opens at *both* ends. A rider late for the front carriage boards through the near end; a rider whose coach sits at the rear boards through the far end; and either end will let a rider alight. The structure this demands is the **deque** — the double-ended queue, and the name is plain spelling: DEQUE, Double-Ended QUEue. Its contract is the queue’s with one clause reversed: insertion and deletion are permitted at *either* end. The four verbs are the family’s most-named quartet. **pushFront** and **pushBack** board a rider at the front or the rear; **popFront** and **popBack** alight a rider at either end. On the ring, all four are the wrap law running forward or backward, and all four stay $O(1)$.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'deque', def: 'The double-ended queue: insertion and deletion permitted at both ends — the platform gate that opens on both sides; the stack and the queue are both two-verb restrictions of it.' },
      { term: 'pushFront', def: 'Board at the front end — on the ring, the front index retreats one seat and the rider takes it: $(\\text{front} + 8 - 1) \\bmod 8$.' },
      { term: 'pushBack', def: 'Board at the rear end — the queue’s own enqueue, unchanged: write the seat rear names, advance rear.' },
      { term: 'popFront', def: 'Alight at the front end — the queue’s own dequeue, unchanged: read the seat front names, advance front.' },
      { term: 'popBack', def: 'Alight at the rear end — on the ring, the rear index retreats one seat past the last rider, who then leaves: $(\\text{rear} + 8 - 1) \\bmod 8$.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now the census the examination phrases as a trap: a deque is **not** a stack glued to a queue. The tempting picture — LIFO at one end, FIFO at the other, two disciplines sharing one bench — is exactly wrong, because it fixes each end into a single role: this end boards, that end serves. In a true deque both ends live fully: the *same* rider set can take a pushFront in one breath and a popBack in the next, and either end will do either job at any moment. What the glued picture nearly notices is the restriction family, and that family is worth naming precisely, because it is the family tree of this whole chapter. Close the deque’s front end for boarding and you have the queue: pushBack in, popFront out. Close the rear end for alighting and you have the stack: pushBack in, popBack out, last in first out — 4.1’s entire lesson lives inside this gate as a two-verb subset. The deque is the generalisation both disciplines live within: four first-class verbs, no fixed roles, both ends alive.',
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
    text: 'Read the trace once more at the level of the arithmetic, because that is where the honesty lives. pushFront computed $(\\text{front} + 8 - 1) \\bmod 8$ — the front index *retreating* — and popBack computed the same retreat for rear, while pushBack and popFront are the queue’s own advances, unchanged from the start of this lesson. Nothing new was bought to run the gate: the ring already owned both directions of both indices, and the deque simply uses them. The one real cost is bookkeeping — with two indices moving in two directions, the fullness question sharpens rather than dulls, and most implementations carry the count dialect here, because a sacrifice rule at two independently moving boundaries is a subtlety few care to defend in an examination hall. The census stays clean: four verbs, all constant arithmetic, $O(1)$ each — the family’s most flexible member prices not one unit more than its strictest sibling.',
  },

  {
    kind: 'figure',
    caption: 'The queue family plate: the FIFO line at the tea stall — one door out at the front, one door in at the rear, the line after the walk reading Bhaskar → Chinmay → Divya with front = Bhaskar and length 3; the deque as the platform’s two-ended gate — all four verbs first-class, both ends live, every one O(1); and the priority queue as the waitlist’s ladder — tier 1 boards first whenever it arrived, arrival order only the tiebreak, the O(n) scan the honest price and ch.6’s O(log n) heap the doorstep.',
    svg: ds42FamilyPlateSvg(),
  },

  {
    kind: 'para',
    text: 'Read the three panels as one family tree rather than three structures. The left panel is the discipline of this lesson’s first half: two ends, one direction each, arrival order sacred — the line that minimises the worst wait. The middle panel keeps the two ends and frees the directions: the generalisation, flexible at both ends and still $O(1)$ everywhere. The right panel breaks arrival order *on purpose*: each rider carries a priority, and the serve verb consults the ladder before it consults the clock. That third discipline has its own name, its own contract and its own honest price, and it is the last section’s whole subject — the priority queue, the waitlist that jumps the line.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the family plate — three disciplines, one platform',
    steps: [
      'Take the left panel first: the FIFO line — dequeue serves only the front, where Bhaskar waits; enqueue only boards at the rear, behind Divya; and the after-state of every operation is still the arrival order with its front removed: Bhaskar → Chinmay → Divya, length 3.',
      'So, the middle panel: the two-ended gate — the same bench, but all four verbs live; pushFront boards Chinmay at the near end in one $O(1)$ retreat of the front index, and popBack alights Gauri at the far end in one $O(1)$ retreat of rear — either end boards, either end alights.',
      'Now, the right panel: the ladder — a rider’s tier, not their arrival, decides the boarding order; tier 1’s VIP quota boards first whenever it joined the list, the elderly second, and only inside tier 3 does arrival order rule at all, as the tiebreak.',
      'Check the family census: the queue is pushBack + popFront with the front sealed for boarding; the stack is pushBack + popBack with the front sealed entirely — 4.1’s discipline is a two-verb subset of the middle panel, not a component glued beside it.',
      'Hence the plate’s one-line law: the queue fixes the doors and the directions; the deque frees the directions; the priority queue replaces the clock with a key — three contracts on one bench, every member $O(1)$ per verb except the ladder’s honest $O(n)$ scan.',
    ],
    answer: 'The queue: one door in, one door out, FIFO sacred — front = Bhaskar, length 3. The deque: both doors, both directions, four first-class verbs, all $O(1)$. The priority queue: the tier outranks the clock, and arrival order survives only as the tiebreak.',
  },

  {
    kind: 'para',
    text: 'The ladder’s price is the one number in the family left unpinned, and it deserves a section rather than a caption: how much does it cost to always serve the most important rider first? The answer is this chapter’s last honesty — and the doorstep to chapter 6.',
  },
]
