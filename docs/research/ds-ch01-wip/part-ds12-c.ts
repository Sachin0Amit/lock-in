import type { Block } from '../../../src/data/library/types'

function ds12OpCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const chip = (x: number, y: number, label: string): string => {
    const w = label.length * 6.0 + 14
    return (
      `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="28" rx="14" fill="#2563eb"/>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${y + 18}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
    )
  }
  const chipRow = (labels: string[], y: number): string => {
    let x = 168
    return labels
      .map((l) => {
        const c = chip(x, y, l)
        x += l.length * 6.0 + 14 + 8
        return c
      })
      .join('')
  }
  const namePlate = (y: number, name: string, count: string): string =>
    `<rect x="36" y="${y}" width="120" height="40" rx="8" fill="#1e293b"/>` +
    `<text x="96" y="${y + 17}" ${font} font-size="13" font-weight="600" fill="#ffffff" text-anchor="middle">${name}</text>` +
    `<text x="96" y="${y + 33}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${count}</text>`
  return `<svg viewBox="0 0 720 322" role="img" aria-label="The operations census plate: the List with five verbs, the Stack with four verbs and the Queue with four verbs, each row with its chips and its one-line promise — 13 verbs in all.">
  <text x="360" y="24" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">The operations census — three contracts, 13 verbs</text>
  ${namePlate(52, 'LIST', '5 verbs')}
  ${chipRow(['access(i)', 'insert(i, x)', 'delete(i)', 'search(x)', 'length()'], 58)}
  <text x="168" y="104" ${font} font-size="12" fill="#64748b">the promise: position i is yours — seat, remove, find, count</text>
  <line x1="36" y1="124" x2="684" y2="124" stroke="#e2e8f0" stroke-width="2"/>
  ${namePlate(140, 'STACK', '4 verbs')}
  ${chipRow(['push(x)', 'pop()', 'peek()', 'isEmpty()'], 146)}
  <text x="168" y="192" ${font} font-size="12" fill="#64748b">the promise: the last thali pushed is the first thali served</text>
  <line x1="36" y1="212" x2="684" y2="212" stroke="#e2e8f0" stroke-width="2"/>
  ${namePlate(228, 'QUEUE', '4 verbs')}
  ${chipRow(['enqueue(x)', 'dequeue()', 'front()', 'isEmpty()'], 234)}
  <text x="168" y="280" ${font} font-size="12" fill="#64748b">the promise: the first traveller in is the first traveller served</text>
  <text x="360" y="306" ${font} font-size="12" fill="#334155" text-anchor="middle">5 + 4 + 4 = 13 verbs across the three contracts — none of them names a representation</text>
</svg>`
}

function ds12SwapSurvivalSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const cell = (cx: number, n: number): string =>
    `<rect x="${cx}" y="190" width="22" height="22" rx="3" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="${cx + 11}" y="205" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${n}</text>`
  const node = (nx: number, label: string): string =>
    `<rect x="${nx}" y="190" width="40" height="24" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${nx + 20}" y="206" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${label}</text>`
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The swap-survival panel: one unchanged client call, manifest access of position 9 returning Indrayani, above two doors — the array future pricing the read O(1) by berth arithmetic, and the linked future pricing it O(n) by walking 9 couplings.">
  <defs>
    <marker id="ds12ss-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
    <marker id="ds12ss-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker>
  </defs>
  <rect x="140" y="36" width="440" height="48" rx="10" fill="#1e293b"/>
  <text x="360" y="55" ${font} font-size="13" font-weight="600" fill="#ffffff" text-anchor="middle">CLIENT CODE — the guard’s call</text>
  <text x="360" y="72" ${font} font-size="12" fill="#ffffff" text-anchor="middle">manifest.access(9) → Indrayani</text>
  <line x1="300" y1="84" x2="300" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <line x1="420" y1="84" x2="420" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <rect x="60" y="130" width="280" height="150" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <rect x="76" y="144" width="248" height="26" rx="6" fill="#2563eb"/>
  <text x="200" y="161" ${font} font-size="12" fill="#ffffff" text-anchor="middle">DOOR A · the array future</text>
  ${cell(137, 1)}${cell(163, 2)}${cell(189, 3)}${cell(215, 4)}${cell(241, 5)}
  <text x="200" y="234" ${font} font-size="12" fill="#64748b" text-anchor="middle">berth arithmetic — base + 9</text>
  <rect x="110" y="248" width="180" height="24" rx="12" fill="#059669"/>
  <text x="200" y="264" ${font} font-size="12" fill="#ffffff" text-anchor="middle">access(9) → O(1)</text>
  <rect x="380" y="130" width="280" height="150" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <rect x="396" y="144" width="248" height="26" rx="6" fill="#7c3aed"/>
  <text x="520" y="161" ${font} font-size="12" fill="#ffffff" text-anchor="middle">DOOR B · the linked future</text>
  <text x="450" y="184" ${font} font-size="12" fill="#64748b" text-anchor="middle">head</text>
  ${node(430, 'p1')}${node(500, 'p2')}${node(570, 'p3')}
  <line x1="471" y1="202" x2="497" y2="202" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12ss-acc)"/>
  <line x1="541" y1="202" x2="567" y2="202" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12ss-acc)"/>
  <text x="520" y="234" ${font} font-size="12" fill="#64748b" text-anchor="middle">walk 9 couplings from the head</text>
  <rect x="430" y="248" width="180" height="24" rx="12" fill="#d97706"/>
  <text x="520" y="264" ${font} font-size="12" fill="#ffffff" text-anchor="middle">access(9) → O(n)</text>
  <path d="M 344 190 C 356 174, 364 174, 376 190" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <path d="M 376 226 C 364 242, 356 242, 344 226" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <text x="360" y="300" ${font} font-size="12" fill="#334155" text-anchor="middle">overnight the railway swaps the door — the call above does not change</text>
  <text x="360" y="318" ${font} font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle">same call · same answer · only the price tag moves — O(1) → O(n)</text>
</svg>`
}

export const blocks12c: Block[] = [
  { kind: 'heading', text: 'The Contract Is Not the Implementation' },
  {
    kind: 'para',
    text: 'Sooner or later the door has to open. A contract that never mentioned storage would be useless if no one ever had to choose storage — but someone always does: the implementer wakes up on the morning the manifest is first built and must pick a way to keep the five verbs. The List contract itself is silent on the choice, and that silence is deliberate, because the choice is free to be reversed later. What breaks the silence is not the contract but the price tag, and this section reads both price tags honestly.',
  },
  {
    kind: 'para',
    text: 'The array future keeps the roster as one long coach with the berths side by side. Its gift is arithmetic: berth i of a coach sits at offset base + i, so access(i) is one address sum — the position is computed, not searched, and that is the $O(1)$ read of the two-prices preview. Its bill is moving day: a head insert must make berth 1 free, so every existing berth slides one slot to the right. On the 15-passenger roster that is 15 shifts for the single verb insert(1, x) — $O(n)$ work, since in the worst case every one of the n berths moves. Cheap reads, expensive front-door edits: that is the array future’s honest character.',
  },
  {
    kind: 'para',
    text: 'The linked future keeps the roster as separate pages coupled by links, with a single head pointer marking position 1. Its bill is the walk: the only way to reach position i is to follow couplings from the head, one hop per page, so access(9) — the berth that holds Indrayani — is a walk of 9 couplings, $O(n)$ in general. Its gift is surgery: a head insert builds one new head page and re-couples two links, and the 15 existing pages never move at all — $O(1)$, pinned in the preview. Expensive reads, cheap front-door edits: the exact mirror of the array future. Notice that both futures are honest keepers of all five verbs; neither breaks the contract, they only bill it differently.',
  },
  {
    kind: 'table',
    caption: 'Table 3. The two-prices preview — the same List verbs under two futures. Neither door wins both rows; the operation mix, not the slogan, picks the door.',
    head: ['List verb', 'Array future — berths side by side', 'Linked future — pages coupled by links'],
    rows: [
      ['access(i)', '$O(1)$ — berth i computed at base + i', '$O(n)$ — walk i couplings from the head'],
      ['insert(1, x) at the head', '$O(n)$ — every berth shifts one slot', '$O(1)$ — re-couple two links, nothing moves'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table the way an engineer reads it, row by row, with the client’s workload in hand. The same verb sits in both columns with two different price tags, and nothing in the contract arbitrates between them — the contract cannot, because it never mentions machinery. This is the pinned witness that one contract has two implementations and therefore two price tags: the honest cost table is the difference an engineer buys. When someone says “the List is fast”, the sentence is not even wrong — a List verb is fast or slow only once a door has been chosen.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price one head insert on the 15-passenger roster',
    steps: [
      'Take the 15-passenger roster of the 8:05 service — the manifest holds 15 travellers in positions 1 through 15.',
      'So, under the array future a head insert must free berth 1 first: all 15 berths slide one slot, which is 15 shifts for the single verb insert(1, x).',
      'Now, under the linked future the same verb builds one new head page and re-couples two links — the 15 existing pages never move.',
      'Check the read side too: reaching position 9, where Indrayani sits, is one address sum at base + 9 in the array future, but a walk of 9 couplings in the linked future.',
      'Hence neither door wins both rows — the array door buys the read and pays the insert, the linked door buys the insert and pays the read, and the choice belongs to the operation mix, never to the slogan.',
    ],
    answer: 'Array future: 15 shifts for the head insert, base + 9 for the read. Linked future: 2 links re-coupled for the insert, 9 couplings walked for the read.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s spine — every chapter prices one honest table',
    text: 'This book’s standing promise can now be stated in full: every later chapter takes one contract, opens its doors, and prints the cost of each verb on each door in one table — chapter 2 for arrays, chapter 3 for linked lists, chapter 4 for stacks and queues, and onward through the nine structures. The pricing vocabulary itself — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — is borrowed briefly from the Algorithms book, which owns the analysis craft: recurrences, the master method, lower bounds. The boundary is named and kept — complexity is borrowed, the structures and their tables are ours.',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its own sentence, because the whole book stands on it. Chapter 2 crosses into the array future and derives the berth arithmetic from first principles; chapter 3 crosses into the linked future and learns to re-couple links without breaking the chain; chapter 4 returns to the platform and prices the dispenser and the tea stall on both futures. Every chapter after that opens one more row of the structure census, priced on the same honest grid.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The empty question — “which structure is better?”',
    text: 'Asked without an operation mix, the question has no answer, and examiners know it. The array future is not “better” — it wins the read and loses the head insert, while the linked future does the reverse. The honest form of the question is always: which verbs, how often, and where — then the cost table, not taste, decides. Every structure choice in this book is argued exactly that way.',
  },
  { kind: 'heading', text: 'The Structure Census — the Book’s Map' },
  {
    kind: 'para',
    text: 'With the contract idea in hand, the whole book can now be announced in one breath. Nine structures lie ahead, and each is best introduced the way this lesson introduced the List: by its contract, in one line, before any machinery is discussed. The array is indexing, the linked list is coupling, the stack is LIFO, the queue is FIFO — four of the nine are already on the platform you know. The table below is the map, and each row is a chapter that prices it.',
  },
  {
    kind: 'table',
    caption: 'Table 4. The structure census — nine structures, each named by its contract in one line, each priced in its chapter.',
    head: ['Structure', 'Its contract in one line', 'Priced in'],
    rows: [
      ['array', 'indexing — position i is computed, not searched', 'chapter 2'],
      ['linked list', 'coupling — order lives in the links between pages', 'chapter 3'],
      ['stack', 'LIFO — the last in is the first out', 'chapter 4'],
      ['queue', 'FIFO — the first in is the first out', 'chapter 4'],
      ['tree', 'hierarchy — one parent above, order beneath', 'chapter 5'],
      ['heap', 'priority — the most urgent key serves first', 'chapter 6'],
      ['hash table', 'keying — a key finds its record directly', 'chapter 7'],
      ['graph', 'adjacency — neighbours kept by relation', 'chapter 8'],
      ['disjoint set', 'membership — same set or different sets', 'chapter 8'],
    ],
  },
  {
    kind: 'para',
    text: 'Three honest boundaries keep the census truthful. The balanced search trees with guaranteed logarithmic prices — the red-black trees — are algorithmic machinery, and they live in the Algorithms book; chapter 5 grows the plain search trees and cross-references there rather than duplicating them. The disk-scale cousins, the B+ trees, grow in Database Management Systems, cross-referenced where chapter 5 asks which search trees must survive a crash. Graph theory and set theory as mathematics belong to the Mathematics shelf’s Discrete Mathematics, cross-referenced at chapter 8 rather than re-taught. Each boundary is a courtesy to the neighbouring shelf, not a hole in this book — the contracts are priced here, the theory that rides them is visited by name.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the roster this chapter opens',
    text: 'The GATE CSE Section 4 syllabus line “Programming and Data Structures” names its roster explicitly: arrays, stacks, queues, linked lists, trees, BSTs and heaps — seven families. Chapters 2 through 6 of this book open exactly that roster, family for family: arrays in chapter 2, linked lists in chapter 3, stacks and queues in chapter 4, trees and BSTs in chapter 5, heaps in chapter 6. The BST is the tree’s searching door — the ordered search contract grown on hierarchy — and chapter 5 prices it with its cousins. This chapter’s census is the map of the exam’s territory; the later chapters are the territory itself.',
  },
  {
    kind: 'para',
    text: 'What the census buys is orientation, and orientation is worth real marks. When a question names a structure — “a priority queue is implemented as…” — you already know the contract (priority: the most urgent key serves first) before any implementation is named, and you know which chapter priced the doors. Read the table once more before moving on; the rest of the book is those nine rows, opened one at a time.',
  },
  { kind: 'heading', text: 'Why Contracts Travel' },
  {
    kind: 'para',
    text: 'Close the lesson where the railway does: overnight. The array future is retired and the linked future is installed behind the List plate, and by morning the guard’s code — manifest.access(9) — has not changed by one character, because it names only a verb and a position. The answer has not changed either: position 9 still holds Indrayani, since the roster did not change, only its storage. What moved is the price — a read that cost one address sum at base + 9 now costs a walk of 9 couplings, so $O(1)$ became $O(n)$ for that verb on that day. The contract travelled intact across the swap; only the bill moved.',
  },
  {
    kind: 'para',
    text: 'The same discipline runs the whole platform. The tea-stall counter is never rebuilt when the coach behind it is re-coupled; the board above the window is the contract, and the travellers in line never learn the ledger’s format. Client code written against verbs survives implementation swaps — that is the entire engineering payoff of abstraction, and it is why this book can discuss implementations so aggressively without ever confusing them with contracts. The guard does not care which door holds the manifest; the railway cares, and the cost table is where the railway argues.',
  },
  {
    kind: 'para',
    text: 'The ADT is also what makes Lesson 1.1’s question askable per structure. “What does organisation cost, and what does it buy?” began as a question about one manifest; stated in contract language it becomes the book’s method — for each of the nine contracts, for each of its verbs, on each of its doors, what is the honest price? The concept map is now four stations long: brute force gave way to organisation, organisation was pinned by the contract, the contract is priced by the cost table, and the nine structures are what get priced. This lesson was the third station; the fourth is Lesson 1.3.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.3 builds the price vocabulary itself, and it will reuse every witness this chapter has banked: the 60-passenger Diwali Special that costs 60 probes to read linearly and 6 to search in binary; the 1,200-passenger Mela Special that costs 1,200 and 11; the full register from $O(1)$ through $O(n^2)$. The contracts you can already state — five verbs, four verbs, four verbs — are about to be priced on one borrowed but honest vocabulary. Bring the census table with you; every later chapter assumes it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An abstract data type is best defined as —',
        options: [
          'a named set of operations together with the representation that backs them, published for clients to inspect',
          'a named set of operations whose representation is deliberately hidden — the what promised, the how never promised',
          'a memory layout that clients may read directly, so that they can cache results safely',
          'a promise of the exact running time of every operation on the railway’s current hardware',
          'a set of values with no operations, since operations belong to the implementation',
        ],
        answer: 1,
        explain:
          'Option 1 is the census definition: an ADT names its operations — the what — and withholds its representation on purpose; the how is never promised. Option 0 fails on its second half, because publishing the representation for clients to inspect is exactly what an ADT refuses — a client who depends on the representation loses the freedom to swap it. Option 2 fails the same way from the other side: a memory layout is a representation, and letting clients read it directly couples them to one door. Option 3 fails because timing is the cost table’s business, not the plate’s — a contract promises behaviour, and Lesson 1.3 owns the pricing vocabulary. Option 4 inverts the definition: values with no verbs is not a contract at all — the operations are precisely what makes a data type usable.',
      },
      {
        q: 'The buffet dispenser holds thali-1, thali-2, thali-3 and thali-4, pushed in that order. The attendant pops twice and then peeks. What does peek read?',
        options: ['thali-4', 'thali-1', 'thali-3', 'thali-2', 'nothing — the dispenser is empty, so peek reports an error'],
        answer: 3,
        explain:
          'Option 3 is right. The two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3 — which leaves thali-2 as the new top, and peek reads the top without removing it: thali-2. Option 0 mistakes the first pop: thali-4 has already been served by the time peek runs. Option 1 names the bottom thali, which is reachable only after a third pop empties everything above it. Option 2 names the second pop, thali-3, which has also already left the dispenser. Option 4 miscounts the state: two pops from four thalis leave two thalis in the column, so isEmpty reports false and peek has a perfectly good answer to give.',
      },
      {
        q: 'At the Ambavane tea-stall window, Anaya, Bhaskar, Chinmay and Divya enqueue in that order, and the window then dequeues once. Who stands at the front, and how long is the line?',
        options: [
          'Bhaskar, and the line holds 3 travellers',
          'Anaya, and the line holds 4 travellers',
          'Chinmay, and the line holds 2 travellers',
          'Divya, and the line holds 3 travellers',
          'Bhaskar, and the line holds 4 travellers',
        ],
        answer: 0,
        explain:
          'Option 0 is the pinned witness. Under FIFO the first arrival is served first, so the single dequeue serves Anaya; the line then reads Bhaskar · Chinmay · Divya, front reports Bhaskar, and the length is 3. Option 1 keeps Anaya at the front, but Anaya has just been served and left — front never reports a traveller who is gone, and the length dropped from 4. Option 2 describes the line one dequeue later: after a second dequeue Chinmay would stand at the front with length 2, but only one dequeue has run. Option 3 sends Divya to the front, but Divya is last in line and reaches the front only after three dequeues. Option 4 gets the front right but the length wrong — the served traveller is no longer counted in the line.',
      },
      {
        q: 'On the 1,200-passenger Mela Special the guard reads one manifest position for every boarding check — 1,200 accesses in all — and inserts exactly one new head passenger at Hadshi. Which future should the railway buy for that day, and why?',
        options: [
          'the linked future, because the single head insert dominates the day’s work',
          'the array future, because it is cheaper on every operation without exception',
          'the linked future, because walking couplings is faster than berth arithmetic',
          'either future, because both keep the List contract, so the day costs the same',
          'the array future, because 1,200 accesses at $O(1)$ dwarf one head insert at $O(n)$',
        ],
        answer: 4,
        explain:
          'Option 4 is right because the operation mix decides, not the slogan. The day’s work is 1,200 accesses and one head insert: the array door pays $O(1)$ per access plus $O(n)$ once, while the linked door pays $O(n)$ per access — a walk from the head at every boarding check — plus $O(1)$ once. The 1,200 cheap reads dwarf the single expensive insert, so the array door wins the day. Option 0 inverts the mix: one insert cannot dominate 1,200 accesses. Option 1 overreaches: the array door is not cheaper on every operation — its head insert costs $O(n)$, every berth shifting. Option 2 reverses the mechanics: berth arithmetic is the constant-time side, and coupling walks are the linear side. Option 3 confuses correctness with cost: both doors keep the contract and return identical answers, but the two-prices table bills the day very differently.',
      },
      {
        q: 'Which pairing of structure to its one-line contract is WRONG?',
        options: [
          'array — indexing',
          'stack — LIFO',
          'queue — FIFO',
          'heap — first in, first out',
          'hash table — keying',
        ],
        answer: 3,
        explain:
          'Option 3 is the wrong pairing, and therefore the right answer: the heap’s contract is priority — the most urgent key serves first — whereas first-in, first-out is the queue’s contract. Option 0 is correct as written: the array is indexing, position i computed at base + i. Option 1 is correct: the stack is LIFO, the last push served first. Option 2 is correct: the queue is FIFO, the first arrival served first. Option 4 is correct: the hash table is keying — a key finds its record directly. Four honest census lines and one impostor is exactly the form the exam register takes.',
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
            q: 'Write out the operations census of the three platform contracts. For each of the List, the Stack and the Queue: how many verbs does the contract promise, what are their names, and what is the contract’s one-line service promise?',
            solution: [
              'Take the three contracts in the order the platform presents them: the manifest (List), the plate dispenser (Stack), the tea-stall line (Queue).',
              'So, the List promises five verbs — access(i), insert(i, x), delete(i), search(x), length() — the positional contract: position i is yours, and the rest stay in order.',
              'Now, the Stack promises four — push(x), pop(), peek(), isEmpty() — and its service promise is LIFO: the last thali pushed is the first thali served.',
              'Check the Queue: four verbs again — enqueue(x), dequeue(), front(), isEmpty() — with the promise FIFO: the first traveller in line is the first traveller served.',
              'Hence the census is 5 + 4 + 4 = 13 verbs across three contracts, and not one of the thirteen names a representation.',
            ],
            answer:
              'List 5 — access(i), insert(i, x), delete(i), search(x), length(); Stack 4 — push(x), pop(), peek(), isEmpty(); Queue 4 — enqueue(x), dequeue(), front(), isEmpty().',
            figures: [
              {
                caption: 'The operations census as one plate: each contract’s verb chips with its count and its one-line promise — 13 verbs in all, none naming a representation.',
                svg: ds12OpCensusSvg(),
              },
            ],
          },
          {
            q: 'The buffet dispenser is empty when service begins. The attendant pushes thali-1, thali-2, thali-3 and thali-4 in that order, then pops twice. Which thali does the third pop hand out? What does peek read immediately after that third pop, and what does isEmpty report after the fourth pop?',
            solution: [
              'Take the pushes in order: thali-1 lands first and sinks to the bottom, and thali-4 lands last and sits on the top.',
              'So, the first two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3.',
              'Now, the third pop hands out the new top, which is thali-2, leaving only thali-1 in the dispenser.',
              'Check with peek instead of pop: peek reads the top without removing it, so immediately after the third pop it reports thali-1, and the dispenser still holds it.',
              'Hence after the fourth pop the dispenser is empty and isEmpty reports true — the full served order was thali-4, thali-3, thali-2, thali-1, the reverse of the pushed order.',
            ],
            answer: 'The third pop hands out thali-2; peek then reads thali-1; after the fourth pop isEmpty reports true.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tea-stall window opens empty. Anaya, Bhaskar, Chinmay and Divya enqueue in that order, and the window then dequeues twice. Who has been served, who now stands at the front, what does front report, and how many travellers remain in line?',
            solution: [
              'Take the line after all four enqueues: Anaya · Bhaskar · Chinmay · Divya, with Anaya at the front and length 4.',
              'So, the first dequeue serves Anaya — the first in — and the line reads Bhaskar · Chinmay · Divya with length 3, front reporting Bhaskar.',
              'Now, the second dequeue serves Bhaskar — the new first — and the line reads Chinmay · Divya.',
              'Check the reports: front now reads Chinmay, and the remaining length is 2.',
              'Hence FIFO makes service order equal arrival order: Anaya and Bhaskar served, Chinmay at the front, and 2 travellers remaining in line.',
            ],
            answer: 'Served: Anaya then Bhaskar. At the front: Chinmay, so front reports Chinmay. Remaining in line: 2 travellers, Chinmay and Divya.',
          },
          {
            q: 'The manifest holds the 15-passenger roster of the 8:05 Ambavane service. Price two verbs under both futures: (a) insert(1, x), where a new passenger must take position 1, and (b) access(9), the berth that holds Indrayani.',
            solution: [
              'Take the two futures from the contract plate: the array future of berths side by side, and the linked future of pages coupled by links.',
              'So, under the array future the verb insert(1, x) must free berth 1 first — every one of the 15 berths slides one slot, so the verb costs 15 shifts, which is $O(n)$ work on this roster.',
              'Now, under the linked future the same verb builds one new head page and re-couples two links — the 15 existing pages never move — so it costs $O(1)$.',
              'Check the verb access(9): the array future computes the berth directly at base + 9, one address sum, $O(1)$, while the linked future walks 9 couplings from the head, $O(n)$.',
              'Hence the two-prices table on this roster reads: array buys the read and pays the insert; linked buys the insert and pays the read — and the operation mix chooses the door.',
            ],
            answer:
              'insert(1, x): 15 shifts, $O(n)$, under the array future; 2 links re-coupled, $O(1)$, under the linked future. access(9): base + 9, $O(1)$, array; 9 couplings walked, $O(n)$, linked.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Overnight the railway re-implements the manifest: the array future is retired and the linked future is installed behind the same List contract. The guard’s client code still calls manifest.access(9). What changes by morning, and what does not?',
            solution: [
              'Take the call exactly as written: manifest.access(9) names one verb of the List contract and one position — nothing about berths or pages appears in it.',
              'So, the swap replaces the door behind the plate: the machinery changes from berth arithmetic to coupled pages, while the client line stays untouched.',
              'Now, run the call: position 9 still holds Indrayani — the pinned roster did not change, only its storage — so the answer returned is identical.',
              'Check what did move: the price. Under the array future the read was one address sum at base + 9; under the linked future it is a walk of 9 couplings — $O(1)$ becomes $O(n)$ for this verb.',
              'Hence the contract travels: the call, the answer and the client all survive the swap untouched, and only the price tag moves — which is the cost table’s business, never the plate’s.',
            ],
            answer:
              'Nothing changes for the client: the call is untouched and the answer is still Indrayani. Only the price moves — access(9) shifts from $O(1)$ under the array future to $O(n)$ under the linked future.',
            figures: [
              {
                caption:
                  'The swap-survival panel: one unchanged client call above two doors — the array future pricing access(9) at O(1) by berth arithmetic, the linked future pricing it at O(n) by walking 9 couplings.',
                svg: ds12SwapSurvivalSvg(),
              },
            ],
          },
          {
            q: 'The GATE CSE Section 4 roster names seven structure families: arrays, stacks, queues, linked lists, trees, BSTs and heaps. Map each family to the chapter of this book that prices it, and give each family’s one-line contract from the structure census.',
            solution: [
              'Take the seven families in the exam’s order and set them against the structure census table.',
              'So, arrays are priced in chapter 2 with the contract indexing — position i computed, not searched; linked lists in chapter 3 with coupling — order lives in the links.',
              'Now, stacks and queues both live in chapter 4: the stack with LIFO, the last in served first, and the queue with FIFO, the first in served first.',
              'Check the tree family: trees are priced in chapter 5 with hierarchy — one parent above, order beneath — and the BST is that chapter’s searching door, the ordered search contract grown on a tree.',
              'Hence the last family, the heap, is priced in chapter 6 with the contract priority — the most urgent key serves first — and the exam roster and the book’s chapters align family for family.',
            ],
            answer:
              'arrays — indexing — chapter 2; linked lists — coupling — chapter 3; stacks — LIFO — chapter 4; queues — FIFO — chapter 4; trees — hierarchy — chapter 5; BSTs — the tree’s ordered-search door — chapter 5; heaps — priority — chapter 6.',
          },
        ],
      },
    ],
  },
]
