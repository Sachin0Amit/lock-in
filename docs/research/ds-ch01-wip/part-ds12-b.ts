import type { Block } from '../../../src/data/library/types'

function ds12StackQueueSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const plate = (y: number, label: string, fill: string): string =>
    `<rect x="140" y="${y}" width="128" height="22" rx="11" fill="${fill}"/>` +
    `<text x="204" y="${y + 15}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const verbChip = (x: number, y: number, label: string): string => {
    const w = label.length * 6.4 + 18
    return (
      `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="28" rx="14" fill="#2563eb"/>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${y + 18}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
    )
  }
  const chipsRow = (labels: string[], x0: number, y: number): string => {
    let x = x0
    return labels
      .map((l) => {
        const chip = verbChip(x, y, l)
        x += l.length * 6.4 + 18 + 10
        return chip
      })
      .join('')
  }
  const servedChip = (x: number, label: string, fill: string): string =>
    `<rect x="${x}" y="302" width="52" height="28" rx="14" fill="${fill}"/>` +
    `<text x="${x + 26}" y="320" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const personChip = (x: number, name: string, dashed: boolean): string => {
    const rect = dashed
      ? `<rect x="${x}" y="108" width="52" height="30" rx="6" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>`
      : `<rect x="${x}" y="108" width="52" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const ink = dashed ? '#64748b' : '#1e293b'
    return (
      rect +
      `<text x="${x + 26}" y="127" ${font} font-size="12" fill="${ink}" text-anchor="middle">${name}</text>` +
      (dashed ? `<line x1="${x + 3}" y1="111" x2="${x + 49}" y2="135" stroke="#dc2626" stroke-width="1.5"/>` : '')
    )
  }
  return `<svg viewBox="0 0 760 404" role="img" aria-label="The stack and the queue side by side: the buffet plate dispenser with thali-1 through thali-4 where push lands on the top and pop serves thali-4 first, and the tea-stall line where Anaya, Bhaskar, Chinmay, Divya enqueue, Anaya is served first, and front reads Bhaskar with length 3.">
  <defs>
    <marker id="ds12sq-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
  </defs>
  <line x1="380" y1="36" x2="380" y2="394" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="204" y="26" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">THE STACK — the buffet plate dispenser</text>
  <text x="204" y="44" ${font} font-size="12" fill="#64748b" text-anchor="middle">LIFO · last-in plate serves first</text>
  <path d="M 124 88 L 124 258 L 284 258 L 284 88" fill="none" stroke="#334155" stroke-width="1.5"/>
  ${plate(228, 'thali-1', '#2563eb')}
  ${plate(202, 'thali-2', '#2563eb')}
  ${plate(176, 'thali-3', '#2563eb')}
  ${plate(150, 'thali-4', '#d97706')}
  <text x="150" y="78" ${font} font-size="12" fill="#1e293b" text-anchor="end">push(x)</text>
  <line x1="158" y1="58" x2="158" y2="144" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="258" y="78" ${font} font-size="12" fill="#1e293b">pop()</text>
  <line x1="250" y1="144" x2="250" y2="58" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="290" y="165" ${font} font-size="12" fill="#dc2626">← the top</text>
  <text x="124" y="292" ${font} font-size="12" fill="#64748b">pop four — the served order:</text>
  ${servedChip(124, 't4', '#d97706')}
  ${servedChip(184, 't3', '#334155')}
  ${servedChip(244, 't2', '#334155')}
  ${servedChip(304, 't1', '#334155')}
  <text x="44" y="352" ${font} font-size="12" fill="#64748b">the contract — 4 verbs</text>
  ${chipsRow(['push(x)', 'pop()', 'peek()', 'isEmpty()'], 44, 362)}
  <text x="556" y="26" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">THE QUEUE — the Ambavane tea stall</text>
  <text x="556" y="44" ${font} font-size="12" fill="#64748b" text-anchor="middle">FIFO · first in, first served</text>
  <rect x="396" y="96" width="64" height="60" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
  <text x="428" y="120" ${font} font-size="12" fill="#1e293b" text-anchor="middle">tea</text>
  <text x="428" y="136" ${font} font-size="12" fill="#1e293b" text-anchor="middle">window</text>
  ${personChip(486, 'Anaya', true)}
  ${personChip(546, 'Bhaskar', false)}
  ${personChip(606, 'Chinmay', false)}
  ${personChip(666, 'Divya', false)}
  <line x1="484" y1="123" x2="466" y2="123" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <line x1="748" y1="123" x2="724" y2="123" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="724" y="102" ${font} font-size="12" fill="#64748b" text-anchor="end">enqueue(x) joins the back</text>
  <text x="572" y="154" ${font} font-size="12" fill="#059669" text-anchor="middle">front reads Bhaskar</text>
  <text x="396" y="180" ${font} font-size="12" fill="#1e293b">dequeue() serves Anaya — first in, first served</text>
  <text x="396" y="204" ${font} font-size="12" fill="#334155">the line after: Bhaskar · Chinmay · Divya — length 3</text>
  <text x="400" y="352" ${font} font-size="12" fill="#64748b">the contract — 4 verbs</text>
  ${chipsRow(['enqueue(x)', 'dequeue()', 'front()', 'isEmpty()'], 400, 362)}
</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Three Contracts on the Platform' },
  {
    kind: 'para',
    text: 'Contracts are easiest to read on hardware you can touch, and the Amba Valley Railway conveniently runs three of them on every service. The buffet coach keeps its thalis in a spring-loaded dispenser; the platform tea stall keeps its travellers in a line; the guard keeps the day’s passengers in a manifest. Each is a contract in the wild — a fixed list of verbs, and a representation nobody at the counter ever sees. This section walks all three, in the order a traveller meets them, and the walk total is pinned: 5 verbs for the List, 4 for the Stack, 4 for the Queue — 13 verbs on the whole platform.',
  },
  { kind: 'heading', text: 'The stack — the buffet coach’s plate dispenser' },
  {
    kind: 'para',
    text: 'The buffet coach of the 8:05 service carries a steel dispenser, loaded before departure with steel thalis. The attendant presses a fresh thali onto the top and the spring below takes the weight; the counter flips the whole column up so that exactly one plate — the top one — is ever within reach. Passengers never see the bottom of the column, and never need to. When a passenger is served, the attendant takes the top thali, and the spring raises the next one into reach. That is the entire machine, and it is already a contract.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs — push(x), pop(), peek() and isEmpty() — and each promise is worth stating in full. push(x) makes x the new top; nothing deeper is disturbed. pop() removes the top and hands it back — the only verb that serves. peek() reads the top without removing it, the honest way to ask “who is next?”, and isEmpty() reports true exactly when no thali remains. Notice what the census does not contain: no verb reaches the middle, no verb reads the bottom, and no verb mentions a spring, a column or a shelf.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the plate dispenser',
    steps: [
      'Take the dispenser empty before the 8:05 service — isEmpty reports true, and no thali is reachable.',
      'So, the attendant pushes thali-1, then thali-2, then thali-3, then thali-4: each push lands on the top, so the column reads thali-1 at the bottom and thali-4 on the top.',
      'Now, pop four times in a row: the first pop hands thali-4, the second thali-3, the third thali-2, and the last thali-1.',
      'Check the order pushed against the order served: pushed 1, 2, 3, 4 — served 4, 3, 2, 1. The served order is exactly the pushed order reversed.',
      'Hence the dispenser is last-in, first-out: the last thali in is the first thali out, and after the fourth pop isEmpty reports true again.',
    ],
    answer: 'The pop order is thali-4, thali-3, thali-2, thali-1 — the last-in plate serves first.',
  },
  {
    kind: 'para',
    text: 'The walked illustration earns the contract its name: last-in, first-out — LIFO. The order pushed was thali-1, thali-2, thali-3, thali-4; the order served was thali-4, thali-3, thali-2, thali-1; the served order is exactly the pushed order reversed. This reversal is not a quirk of our four thalis — it is the contract: a stack hands back any sequence in reverse, because only the top is ever reachable. The name LIFO is therefore a promise about behaviour, not a description of machinery. An implementer may keep the dispenser with berths, with coupled pages, or with a spring and a column of steel — chapter 4 prices those doors — but every door must serve the last-in thali first.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how little the four verbs reveal. Nothing in push, pop, peek or isEmpty says how many thalis fit, where they sit while stacked, or what happens inside the spring. A client cannot even ask for the third thali from the top — the contract has no such verb, and refusing to promise it is a design decision, not an omission. The hiding is doing real work here: because the client sees only the top, the implementer is free to re-organise everything below it at any time.',
  },
  { kind: 'heading', text: 'The queue — the Ambavane tea-stall line' },
  {
    kind: 'para',
    text: 'At 8:05 the train reaches Ambavane, and four travellers walk straight to the tea-stall window at the head of the platform. A line forms by itself, the way lines do, and the window serves it from the front. New arrivals join at the back; the served traveller leaves from the front; nobody questions the arrangement, because the arrangement is the fairness itself. The line, like the dispenser, is a contract that everyone on the platform can state without ever seeing a ledger.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs again — enqueue(x), dequeue(), front() and isEmpty() — with promises stated in the line’s own vocabulary. enqueue(x) puts x at the back of the line. dequeue() serves the traveller at the front and removes them from the line. front() reads who stands at the front without serving anyone — the window’s “next, please” — and isEmpty() reports true exactly when nobody waits.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the tea-stall line',
    steps: [
      'Take the window empty when the 8:05 pulls in — isEmpty reports true, and nobody is in line.',
      'So, the travellers enqueue in arrival order: Anaya first, then Bhaskar, then Chinmay, then Divya — the line reads Anaya · Bhaskar · Chinmay · Divya, with Anaya standing at the front.',
      'Now, the window opens and dequeue serves the front: Anaya is served, because the first traveller in is the first traveller out.',
      'Check the line that remains: Bhaskar · Chinmay · Divya — so front now reads Bhaskar, the length is 3, and isEmpty reports false.',
      'Hence the line is first-in, first-out: arrival order and service order are the same order, and the pinned witness after one dequeue is front reads Bhaskar with length 3.',
    ],
    answer: 'Anaya is served first; the line then reads Bhaskar · Chinmay · Divya — front reads Bhaskar, length 3.',
  },
  {
    kind: 'table',
    caption: 'Table 2. The tea-stall ledger — every operation named, the line after each step, and what the window reports.',
    head: ['Step', 'Operation', 'The line after', 'What the window reports'],
    rows: [
      ['1', 'enqueue(Anaya)', 'Anaya', 'length 1'],
      ['2', 'enqueue(Bhaskar)', 'Anaya · Bhaskar', 'length 2'],
      ['3', 'enqueue(Chinmay)', 'Anaya · Bhaskar · Chinmay', 'length 3'],
      ['4', 'enqueue(Divya)', 'Anaya · Bhaskar · Chinmay · Divya', 'length 4 · front reads Anaya'],
      ['5', 'dequeue()', 'Bhaskar · Chinmay · Divya', 'served Anaya · front reads Bhaskar · length 3'],
      ['6', 'front()', 'Bhaskar · Chinmay · Divya', 'reads Bhaskar · serves nobody · length 3'],
    ],
  },
  {
    kind: 'para',
    text: 'The walked illustration names this contract too: first-in, first-out — FIFO. The four travellers enqueued in arrival order — Anaya, then Bhaskar, then Chinmay, then Divya — and the first service went to Anaya, the first arrival; the line that remains reads Bhaskar · Chinmay · Divya, so front reports Bhaskar and the length stands at 3. Under FIFO, service order equals arrival order, always, for every future door that keeps the contract. That is why the line is the fair container: no later arrival can be served before an earlier one, and the longest anyone waits is bounded by the whole line ahead of them. Fairness is a behavioural promise — nothing about it names a machine.',
  },
  {
    kind: 'para',
    text: 'As with the stack, the four verbs keep the machinery invisible. Nothing in the census says whether the line is recorded in a circle of berths that wraps around, or in a chain of coupled pages, or on paper tickets clipped together. Chapter 4 will price both doors for this contract and find the prices equal — but that is a cost-table fact, not a contract fact. The contract itself promises only the line, the front, the back and the emptiness test.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'stack', def: 'the LIFO service contract — push(x), pop(), peek(), isEmpty() — in which only the top is reachable.' },
      { term: 'LIFO', def: 'last-in, first-out — the served order is the arrival order reversed; the stack’s behavioural promise.' },
      { term: 'queue', def: 'the FIFO service contract — enqueue(x), dequeue(), front(), isEmpty() — in which the back joins and the front is served.' },
      { term: 'FIFO', def: 'first-in, first-out — service order equals arrival order; the queue’s behavioural promise.' },
      { term: 'peek', def: 'the stack verb that reads the top without removing it — the honest way to ask who is next.' },
      { term: 'front', def: 'the queue verb that reads the head of the line without serving; after Anaya is served it reads Bhaskar.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two service contracts side by side. Left: the buffet dispenser — one opening, the top, where push lands and pop serves, with the served order t4 · t3 · t2 · t1 beneath. Right: the Ambavane tea-stall line — a through-line where enqueue joins the back and dequeue serves the front; after Anaya is served, front reads Bhaskar and the length is 3.',
    svg: ds12StackQueueSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two panels as one lesson in shape. The dispenser has a single opening — the top — and both moving verbs, push and pop, use that same opening, which is why the order reverses. The tea-stall line is a through-route with two openings — enqueue enters at the back, dequeue leaves from the front — and the two openings are why the order is preserved. The served-order chips under the dispenser (t4, t3, t2, t1) and the remaining line under the window (Bhaskar · Chinmay · Divya, length 3) are the two pinned walks, drawn where they belong. One gate reverses; two gates preserve — that single geometric difference is the whole behavioural distance between LIFO and FIFO.',
  },
  { kind: 'heading', text: 'The list — the manifest’s five verbs' },
  {
    kind: 'para',
    text: 'The third contract on the platform is the largest, and the guard carries it: the manifest. Its census is the five verbs of Table 1 — access(i), insert(i, x), delete(i), search(x) and length() — the positional contract, promising operations over any position, not just an end. Where the stack exposes one place (the top) and the queue two (the front and the back), the List exposes all fifteen positions of the roster equally. That generosity is exactly why it is the hardest contract to keep cheaply, and why it alone gets the two-doors treatment in the next section.',
  },
  {
    kind: 'para',
    text: 'In the guard’s working day the five verbs are unglamorous and constant. access(9) is the berth read that settles a boarding dispute; length() is the headcount — 15 on the 8:05 roster — that decides whether anyone is left to find; search(x) is the Lesson 1.1 walk, linear or binary depending on the ledger’s organisation. insert(i, x) is the re-marshalling that the absent walk rehearsed, seating a new booking into the gap it found between Indrayani’s 45905 and Jayant’s 46546. delete(i) is the cancellation — the one verb Lesson 1.1 never performed in public. All five were present all along; the contract was merely unnamed.',
  },
  {
    kind: 'para',
    text: 'There is a deep pattern in the three censuses, and it deserves a sentence of awe. The Stack and the Queue are what a List becomes when the contract deliberately shrinks: instead of five verbs over any position, four verbs over the ends only — the top for the stack, the front and the back for the queue. Shrinking the promise does not make a contract poorer; it makes it easier to keep, and cheaper in more ways. The next callout states the law, and the rest of the book keeps confirming it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The smaller the contract, the more ways to keep it',
    text: 'A contract that promises only its top can be kept by berths, by pages, or by a spring-loaded column — everything below the top is the implementer’s free country, and chapter 4 will price those doors side by side. The List’s five verbs, promising every position, constrain the machinery far more: the two futures split the bill, and the split is the whole subject of the next section. Small promise, many doors; big promise, few doors — that trade is the first law of structure design.',
  },
  {
    kind: 'para',
    text: 'One contract, then, remains to be opened: the List. Its plate hangs above two canonical doors, and the price tags on those doors are not the same — which is not a scandal but the entire engineering discipline of this book. The next section prices the two futures honestly, and the section after that unrolls the map of nine structures that the whole book will price, one chapter at a time.',
  },
]
