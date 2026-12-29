import type { Lesson } from '../../src/data/library/types'
function ds12ContractPlateSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const chipW = (s: string): number => s.length * 6.7 + 24
  const verbs = ['access(i)', 'insert(i, x)', 'delete(i)', 'search(x)', 'length()']
  const gap = 12
  const total = verbs.reduce((a, v) => a + chipW(v), 0) + gap * (verbs.length - 1)
  let x = 380 - total / 2
  const verbChips = verbs
    .map((v) => {
      const w = chipW(v)
      const chip =
        `<rect x="${x.toFixed(1)}" y="76" width="${w.toFixed(1)}" height="30" rx="15" fill="#2563eb"/>` +
        `<text x="${(x + w / 2).toFixed(1)}" y="96" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${v}</text>`
      x += w + gap
      return chip
    })
    .join('')
  const door = (dx: number, header: string): string =>
    `<rect x="${dx}" y="196" width="308" height="178" rx="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>` +
    `<rect x="${dx + 8}" y="204" width="292" height="26" rx="6" fill="#1e293b"/>` +
    `<text x="${dx + 154}" y="221" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${header}</text>`
  const cell = (cx: number, n: number): string =>
    `<rect x="${cx}" y="248" width="26" height="26" rx="3" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="${cx + 13}" y="266" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${n}</text>`
  const priceBar = (bx: number, by: number, fill: string, label: string): string =>
    `<rect x="${bx}" y="${by}" width="200" height="24" rx="12" fill="${fill}"/>` +
    `<text x="${bx + 100}" y="${by + 16}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const node = (nx: number, label: string): string =>
    `<rect x="${nx}" y="248" width="44" height="26" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${nx + 22}" y="265" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${label}</text>`
  const link = (x1: number, x2: number): string =>
    `<line x1="${x1}" y1="261" x2="${x2}" y2="261" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12cp-acc)"/>`
  const cells = [0, 1, 2, 3, 4, 5]
    .map((i) => cell(117 + i * 32, i + 1))
    .join('')
  const nodes = [0, 1, 2, 3]
    .map((i) => node(438 + i * 60, `page ${i + 1}`))
    .join('')
  const links = [0, 1, 2].map((i) => link(483 + i * 60, 495 + i * 60)).join('')
  return `<svg viewBox="0 0 760 402" role="img" aria-label="The List contract plate: five promised verbs above two implementation doors — the array future priced access O(1) and head insert O(n), the linked future priced access O(n) and head insert O(1).">
  <defs>
    <marker id="ds12cp-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
    <marker id="ds12cp-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker>
  </defs>
  <text x="380" y="22" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">The List contract — one plate, two doors</text>
  <rect x="80" y="38" width="600" height="100" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="60" ${font} font-size="12" fill="#64748b" text-anchor="middle">THE CONTRACT · the five promised verbs — the WHAT</text>
  ${verbChips}
  <text x="380" y="162" ${font} font-size="12" font-style="italic" fill="#334155" text-anchor="middle">the HOW is never promised — two futures may keep it</text>
  <line x1="170" y1="142" x2="170" y2="190" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  <line x1="590" y1="142" x2="590" y2="190" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  ${door(56, 'ARRAY FUTURE · berths side by side')}
  ${cells}
  <text x="210" y="296" ${font} font-size="12" fill="#64748b" text-anchor="middle">berth i at base + i — computed, not searched</text>
  ${priceBar(110, 310, '#059669', 'access(i) → O(1)')}
  ${priceBar(110, 340, '#d97706', 'head insert → O(n)')}
  ${door(396, 'LINKED FUTURE · pages coupled by links')}
  <text x="448" y="240" ${font} font-size="12" fill="#64748b" text-anchor="end">head</text>
  <line x1="458" y1="230" x2="458" y2="245" stroke="#64748b" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  ${nodes}
  ${links}
  <text x="550" y="296" ${font} font-size="12" fill="#64748b" text-anchor="middle">walk the couplings from the head</text>
  ${priceBar(450, 310, '#d97706', 'access(i) → O(n)')}
  ${priceBar(450, 340, '#059669', 'head insert → O(1)')}
  <text x="380" y="392" ${font} font-size="13" fill="#334155" text-anchor="middle">the same five verbs · two price tags — the cost table, not the slogan, decides</text>
</svg>`
}

export const blocks12a: Block[] = [
  { kind: 'heading', text: 'The Window and the Coach' },
  {
    kind: 'para',
    text: 'This lesson starts at a small window. Stand at the booking window of Ambavane station. Look at the board above the counter. It lists the five things you may ask for. Reserve a berth. Cancel a booking. Ask whether a PNR is on the **roster** — the official list of passengers. Change a boarding station. Claim a refund. That board is your whole relationship with the railway’s machinery. And what may you never do? You may never walk behind the window. Does the clerk keep the bookings in a paper register? A card cabinet? A terminal linked to Pune? The board does not say. The railway will not say. The window is a small published list of promises. The back office is none of your business. Hold that picture — it is the whole lesson in one scene.',
  },
  {
    kind: 'para',
    text: 'Software learned this trick long ago, and never unlearned it. In Lesson 1.1 the guard searched the manifest of the 8:05 Ambavane service. The passenger was Kiran, PNR 47187. The binary walk read positions 8, 12, 10 and 11, and found the booking on the fourth probe. Now ask a tiny question. Did that walk tell the guard HOW the fifteen passengers were stored? No. It did not. The guard asked. The manifest answered. The storage behind the answer stayed invisible. That invisibility was not an accident of the storytelling. It was a designed boundary. This lesson names it — because every structure in this book, all nine on the map at the end, is defined across exactly this boundary.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — the abstract data type',
    text: 'An abstract data type (ADT) is a named set of operations, each with a precise plain-language promise, whose representation is deliberately hidden. The operations are the what — everything a client may rely on. The representation is the how — never promised, never published, and always free to be replaced. In five-year-old words: think of the booking window. The board above the counter lists what you may ask. The back office does the work behind the asking. You never see the back office. The board is the what. The hidden office is the how. A **contract** is that board, written down and kept.',
  },
  {
    kind: 'para',
    text: 'Each phrase of that definition carries weight. Named means the contract has a name you can point at — the List, the Stack, the Queue. Each name is a different promise. It is not a different filing system. A set of operations means the contract speaks only in verbs. What may you ask? That is all it says. How is the answer physically kept? Not said. And deliberately hidden is the crucial clause. The representation is not merely unknown to the client. It is withheld ON PURPOSE. Why? Because that withholding buys freedom on both sides of the window.',
  },
  {
    kind: 'para',
    text: 'The word abstract can trick you. Does it mean vague? Unfinished? Many beginners think so. That reading is exactly backwards. Here abstract means representation-free, not fuzzy. Every promise is stated exactly. But each promise speaks the contract’s own vocabulary — positions, passengers, tops, fronts. Never the implementer’s vocabulary of cells, offsets and pointers. Look at one promise: “position i is handed over, unaltered.” That is as precise as any sum in arithmetic. So what is missing from a contract? Not exactness. Machinery. And the machinery is missing on purpose.',
  },
  {
    kind: 'para',
    text: 'Two roles now get permanent names. The **client** is whoever asks the contract’s verbs — the guard with the manifest, the clerk’s terminal program, the traveller at the tea stall. The **implementation** is one concrete way of keeping the contract — one door behind the plate. The client depends only on the published verbs. So the door can change at any time, and not one line of client code changes with it. The implementer promises only the verbs. So the client may never reach past them. Software engineering usually publishes the verb list under the name API. We will use the plainer word contract — the List contract, the Stack contract, the Queue contract. Each one is a plate hung above a door.',
  },
  {
    kind: 'para',
    text: 'The railway has always lived this way. That is why its platform shows the idea so plainly. Ambavane’s paper register was replaced by a terminal linked to Pune. Did any traveller relearn how to ask for a berth? No. The board above the window did not change a word. That is what a contract buys — the verbs survive the machinery. This book re-fights one battle at a time: which machinery, at which price. But the battle always stays behind a plate the client can read.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'abstract data type (ADT)', def: 'a named set of operations with a deliberately hidden representation — the board above the counter, never the back office. The what is promised; the how is not.' },
      { term: 'operation', def: 'one verb of a contract, carrying a precise plain-language promise of its effect, such as access(i) or pop(). One ask, one promise.' },
      { term: 'representation', def: 'the machinery behind a contract — layout, bookkeeping, indices. The client never sees it and never depends on it.' },
      { term: 'client', def: 'the code, or the person, that asks only the contract’s verbs and relies on nothing behind them. The traveller at the window.' },
      { term: 'implementation', def: 'one concrete way of keeping a contract — one door behind the plate, replaceable at any time.' },
      { term: 'contract', def: 'the published list of operations and their promises (engineering texts often say API). It is the only thing a client may depend on.' },
    ],
  },
  {
    kind: 'para',
    text: 'Hiding buys freedom only when the promises are exact. So exactness is a law of the form, not a courtesy. Suppose the plate said only “things can be added”. The two doors behind it might read “things” differently. Then a swap would quietly change behaviour, and every client would break. So every verb gets a promise a client can check. access(i) hands position i over. insert(i, x) seats x at position i and keeps the rest in order. isEmpty reports true exactly when nothing remains. Every contract in this book is written to that standard. Every cost table later in the book assumes it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The name of the wall',
    text: 'Building the wall between the what and the how hardened into a named discipline during the 1970s. Large programs first had to be split into independently written modules. The phrase that stuck is **information hiding** — the representation is hidden precisely so that the contract can stay published. Every modern mechanism you will meet, from classes to interfaces to modules, descends from that one idea. This book keeps the idea and stays agnostic about the mechanism. A contract is a plate above a door, whatever the language calls the door.',
  },
  {
    kind: 'para',
    text: 'Now read Lesson 1.1 again. Without announcing it, every walk there was already performing verbs of a contract. The binary walk’s probes at positions 8, 12, 10 and 11 were four calls of the verb access — position reads. The absent walk for PNR 46000, whose verdict landed in the gap between Indrayani’s 45905 and Jayant’s 46546, was a rehearsal of the verb insert — it named exactly where a new booking would take its position. The by-name walk that spent 9 probes on Indrayani was the verb search in action. And the headcount that made the worst case honest — 15 passengers across 8 stations — was the verb length.',
  },
  {
    kind: 'table',
    caption: 'Table 1. The five List verbs — the census Lesson 1.1 already trusted, without naming it. Each row: the verb, its plain promise, and the walk in Lesson 1.1 that used it.',
    head: ['List verb', 'The promise in plain language', 'Where Lesson 1.1 performed it'],
    rows: [
      ['access(i)', 'position i is handed over, unaltered', 'the binary walk read positions 8, 12, 10, 11 on the way to Kiran'],
      ['insert(i, x)', 'x takes position i; the rest stay in order', 'the absent walk PNR 46000 named the gap between Indrayani 45905 and Jayant 46546 as the insertion point'],
      ['delete(i)', 'position i leaves; the rest close up in order', 'not walked in 1.1 — the clerk’s cancellation, promised here'],
      ['search(x)', 'x is found and its position reported, or the verdict is absent', 'the by-name walk spent 9 probes on Indrayani; an absent name would exhaust 15'],
      ['length()', 'the count of passengers held right now', 'the roster census: 15 passengers, 8 stations'],
    ],
  },
  {
    kind: 'para',
    text: 'The manifest, in other words, already had a contract. Lesson 1.1 trusted it without naming it. Its name is the **List** — the positional contract — and its census is pinned for the whole book: five verbs, no more and no fewer. access(i), insert(i, x), delete(i), search(x) and length(). Why five? It is a design decision, not a law of nature. The census carries exactly the verbs a manifest’s clients need — and nothing at all about a layout. The same honesty will give the Stack four verbs and the Queue four verbs in the next section. Count them all together: 5 + 4 + 4 = 13 verbs. That is the platform’s complete public surface.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two honest questions',
    text: 'A client asks exactly one question: what may I ask? An implementer answers exactly one: how shall I keep it? A third question — what does each ask cost? — belongs to neither the plate nor the door. It belongs to the cost table, and Lesson 1.3 builds its vocabulary. This book’s whole method is to keep the three questions apart. The contract promises verbs. The implementation chooses machinery. The cost table prices the pair.',
  },
  {
    kind: 'para',
    text: 'The List contract says nothing about how the fifteen travellers are kept. But an implementer must still choose, and two canonical futures stand ready. The array future keeps them as berths side by side in one long coach. A position is an address you can compute. The linked future keeps them as separate pages coupled by links. The order lives in the couplings, not in any addresses. Both futures keep every one of the five verbs. And — as the figure shows — they do not keep them at the same price.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate: the List’s five promised verbs on one strip, and beneath it two implementation doors — the array future of side-by-side berths and the linked future of coupled pages, each door already carrying its price tags for access(i) and head insert. The plate itself carries no price at all. Look for the shape: one plate, two doors, and prices that differ.',
    svg: ds12ContractPlateSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure from the top down, the way a client reads a contract. The five blue chips are the whole of the what. No verb mentions berths or pages — and none may. The arrows drop from the plate to two doors, because the how is a free choice the plate never makes. On the doors the price tags already differ, and the two-prices preview is pinned for the rest of the book. The array future reads access(i) in $O(1)$ but pays $O(n)$ for a head insert, since every berth shifts. The linked future walks $O(n)$ couplings to reach position i but re-couples only two links, $O(1)$, to insert at the head. Now notice what the plate itself promises about speed: nothing, at any price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Mistaking the door for the plate',
    text: 'The classic beginner error is to say “an array is a list”, or worse, “a list is an array”. The truth has a direction. An array is ONE door behind the List plate. A linked list is ANOTHER door. The second error follows the first — believing that the contract promises speed. It does not. The verbs promise behaviour only. Any timing claim belongs to a cost table such as Lesson 1.3’s, never to the plate. Keep the vocabulary disciplined, and the rest of the book stays honest.',
  },
  {
    kind: 'para',
    text: 'The lesson now walks the platform itself. First come the three contracts in service order — the buffet coach’s plate dispenser, the Ambavane tea-stall line, and the manifest. Each gets its census, its promises, and a fully walked illustration. Then one of them, the List, goes through its two doors. And the chapter’s map is unrolled: nine structures, each a contract waiting to be priced. Walk it slowly — every later chapter stands on this platform.',
  },
]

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
    text: 'Contracts are easiest to read on hardware you can touch, and the Amba Valley Railway conveniently runs three of them on every service. The buffet coach keeps its thalis in a spring-loaded dispenser. The platform tea stall keeps its travellers in a line. The guard keeps the day’s passengers in a manifest. Each is a contract in the wild — a fixed list of verbs, and a representation nobody at the counter ever sees. This section walks all three, in the order a traveller meets them. The walk total is pinned: 5 verbs for the List, 4 for the Stack, 4 for the Queue — 13 verbs on the whole platform.',
  },
  { kind: 'heading', text: 'The stack — the buffet coach’s plate dispenser' },
  {
    kind: 'para',
    text: 'The buffet coach of the 8:05 service carries a steel dispenser, loaded before departure with steel thalis. Watch it work. The attendant presses a fresh thali onto the top. The spring below takes the weight. The counter flips the whole column up, so exactly one plate — the top one — is ever within reach. Passengers never see the bottom of the column, and never need to. When a passenger is served, the attendant takes the top thali, and the spring raises the next one into reach. That is the entire machine. And it is already a contract.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs — push(x), pop(), peek() and isEmpty() — and each promise is worth stating in full. push(x) makes x the new top. Nothing deeper is disturbed. pop() removes the top and hands it back — the only verb that serves. peek() reads the top without removing it. It is the honest way to ask “who is next?”. And isEmpty() reports true exactly when no thali remains. Now notice what the census does NOT contain. No verb reaches the middle. No verb reads the bottom. No verb mentions a spring, a column or a shelf.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the plate dispenser',
    steps: [
      'Take the dispenser empty before the 8:05 service. isEmpty reports true, and no thali is reachable.',
      'So, the attendant pushes thali-1, then thali-2, then thali-3, then thali-4. Each push lands on the top. The column reads thali-1 at the bottom and thali-4 on the top.',
      'Now, pop four times in a row. The first pop hands thali-4. The second thali-3. The third thali-2. The last thali-1.',
      'Check the order pushed against the order served: pushed 1, 2, 3, 4 — served 4, 3, 2, 1. The served order is exactly the pushed order reversed.',
      'Hence the dispenser is last-in, first-out: the last thali in is the first thali out. After the fourth pop, isEmpty reports true again.',
    ],
    answer: 'The pop order is thali-4, thali-3, thali-2, thali-1 — the last-in plate serves first.',
  },
  {
    kind: 'para',
    text: 'The walked illustration earns the contract its name: last-in, first-out — **LIFO**. Say the two orders aloud. The order pushed was thali-1, thali-2, thali-3, thali-4. The order served was thali-4, thali-3, thali-2, thali-1. The served order is exactly the pushed order reversed. Is that a quirk of our four thalis? No — it is the contract. A stack hands back any sequence in reverse, because only the top is ever reachable. The name LIFO is a promise about behaviour, not a description of machinery. An implementer may keep the dispenser with berths, with coupled pages, or with a spring and a column of steel — chapter 4 prices those doors. But every door must serve the last-in thali first.',
  },
  {
    kind: 'para',
    text: 'Pause on how little the four verbs reveal. Nothing in push, pop, peek or isEmpty says how many thalis fit. Nothing says where they sit while stacked. Nothing says what happens inside the spring. Can a client ask for the third thali from the top? No. The contract has no such verb. Refusing to promise it is a design decision, not an omission. The hiding is doing real work here. Because the client sees only the top, the implementer is free to re-organise everything below it at any time.',
  },
  { kind: 'heading', text: 'The queue — the Ambavane tea-stall line' },
  {
    kind: 'para',
    text: 'At 8:05 the train reaches Ambavane, and four travellers walk straight to the tea-stall window at the head of the platform. A line forms by itself, the way lines do. The window serves it from the front. New arrivals join at the back. The served traveller leaves from the front. Nobody questions the arrangement, because the arrangement IS the fairness. The line, like the dispenser, is a contract everyone on the platform can state — without ever seeing a ledger.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs again — enqueue(x), dequeue(), front() and isEmpty() — with promises stated in the line’s own vocabulary. enqueue(x) puts x at the back of the line. dequeue() serves the traveller at the front and removes them from the line. front() reads who stands at the front without serving anyone — the window’s “next, please”. And isEmpty() reports true exactly when nobody waits. Four verbs, four promises, and not one word about how the line is kept.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the tea-stall line',
    steps: [
      'Take the window empty when the 8:05 pulls in. isEmpty reports true, and nobody is in line.',
      'So, the travellers enqueue in arrival order: Anaya first, then Bhaskar, then Chinmay, then Divya. The line reads Anaya · Bhaskar · Chinmay · Divya, with Anaya at the front.',
      'Now, the window opens and dequeue serves the front: Anaya is served. The first traveller in is the first traveller out.',
      'Check the line that remains: Bhaskar · Chinmay · Divya. So front now reads Bhaskar, the length is 3, and isEmpty reports false.',
      'Hence the line is first-in, first-out: arrival order and service order are the same order. The pinned witness after one dequeue: front reads Bhaskar, length 3.',
    ],
    answer: 'Anaya is served first; the line then reads Bhaskar · Chinmay · Divya — front reads Bhaskar, length 3.',
  },
  {
    kind: 'table',
    caption: 'Table 2. The tea-stall ledger — every operation named, the line after each step, and what the window reports. Read it top to bottom: it is the whole walk, written down.',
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
    text: 'The walked illustration names this contract too: first-in, first-out — **FIFO**. The four travellers enqueued in arrival order — Anaya, then Bhaskar, then Chinmay, then Divya. The first service went to Anaya, the first arrival. The line that remains reads Bhaskar · Chinmay · Divya, so front reports Bhaskar and the length stands at 3. Under FIFO, service order equals arrival order — always, for every future door that keeps the contract. That is why the line is the fair container. No later arrival can be served before an earlier one. And the longest anyone waits is bounded by the whole line ahead of them. Fairness is a behavioural promise. Nothing about it names a machine.',
  },
  {
    kind: 'para',
    text: 'As with the stack, the four verbs keep the machinery invisible. Nothing in the census says whether the line is recorded in a circle of berths that wraps around, or in a chain of coupled pages, or on paper tickets clipped together. Chapter 4 will price both doors for this contract and find the prices equal. But that is a cost-table fact, not a contract fact. The contract itself promises only the line, the front, the back and the emptiness test.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'stack', def: 'the LIFO service contract — push(x), pop(), peek(), isEmpty(). Only the top is reachable, like the thali dispenser.' },
      { term: 'LIFO', def: 'last-in, first-out — the served order is the arrival order reversed. The stack’s behavioural promise.' },
      { term: 'queue', def: 'the FIFO service contract — enqueue(x), dequeue(), front(), isEmpty(). The back joins; the front is served, like the tea-stall line.' },
      { term: 'FIFO', def: 'first-in, first-out — service order equals arrival order. The queue’s behavioural promise.' },
      { term: 'peek', def: 'the stack verb that reads the top without removing it — the honest way to ask who is next.' },
      { term: 'front', def: 'the queue verb that reads the head of the line without serving; after Anaya is served it reads Bhaskar.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two service contracts side by side. Left: the buffet dispenser — one opening, the top, where push lands and pop serves, with the served order t4 · t3 · t2 · t1 beneath. Right: the Ambavane tea-stall line — a through-line where enqueue joins the back and dequeue serves the front; after Anaya is served, front reads Bhaskar and the length is 3. One gate reverses. Two gates preserve.',
    svg: ds12StackQueueSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two panels as one lesson in shape. The dispenser has a single opening — the top. Both moving verbs, push and pop, use that same opening. That is why the order reverses. The tea-stall line is a through-route with two openings — enqueue enters at the back, dequeue leaves from the front. The two openings are why the order is preserved. The served-order chips under the dispenser (t4, t3, t2, t1) and the remaining line under the window (Bhaskar · Chinmay · Divya, length 3) are the two pinned walks, drawn where they belong. One gate reverses. Two gates preserve. That single geometric difference is the whole behavioural distance between LIFO and FIFO.',
  },
  { kind: 'heading', text: 'The list — the manifest’s five verbs' },
  {
    kind: 'para',
    text: 'The third contract on the platform is the largest, and the guard carries it: the manifest. Its census is the five verbs of Table 1 — access(i), insert(i, x), delete(i), search(x) and length(). It is the positional contract: it promises operations over ANY position, not just an end. The stack exposes one place — the top. The queue exposes two — the front and the back. The List exposes all fifteen positions of the roster equally. That generosity is exactly why it is the hardest contract to keep cheaply. And it is why the List alone gets the two-doors treatment in the next section.',
  },
  {
    kind: 'para',
    text: 'In the guard’s working day the five verbs are unglamorous and constant. access(9) is the berth read that settles a boarding dispute. length() is the headcount — 15 on the 8:05 roster — that decides whether anyone is left to find. search(x) is the Lesson 1.1 walk, linear or binary depending on the ledger’s organisation. insert(i, x) is the re-marshalling that the absent walk rehearsed, seating a new booking into the gap it found between Indrayani’s 45905 and Jayant’s 46546. delete(i) is the cancellation — the one verb Lesson 1.1 never performed in public. All five were present all along. The contract was merely unnamed.',
  },
  {
    kind: 'para',
    text: 'There is a deep pattern in the three censuses, and it deserves a moment of wonder. The Stack and the Queue are what a List becomes when the contract deliberately shrinks. Instead of five verbs over any position, four verbs over the ends only — the top for the stack, the front and the back for the queue. Does shrinking the promise make a contract poorer? No. It makes it easier to keep, and cheaper in more ways. The next callout states the law. The rest of the book keeps confirming it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The smaller the contract, the more ways to keep it',
    text: 'A contract that promises only its top can be kept by berths, by pages, or by a spring-loaded column. Everything below the top is the implementer’s free country — chapter 4 will price those doors side by side. The List’s five verbs, promising every position, constrain the machinery far more: the two futures split the bill, and the split is the whole subject of the next section. Small promise, many doors. Big promise, few doors. That trade is the first law of structure design.',
  },
  {
    kind: 'para',
    text: 'One contract, then, remains to be opened: the List. Its plate hangs above two canonical doors. And the price tags on those doors are not the same — which is not a scandal but the entire engineering discipline of this book. The next section prices the two futures honestly. The section after that unrolls the map of nine structures that the whole book will price, one chapter at a time.',
  },
]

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
    text: 'Sooner or later the door has to open. A contract that never mentioned storage would be useless if no one ever had to choose storage. But someone always does. The implementer wakes up on the morning the manifest is first built and must pick a way to keep the five verbs. The List contract itself is silent on the choice. That silence is deliberate — the choice must stay free to be reversed later. What breaks the silence is not the contract but the price tag. This section reads both price tags honestly.',
  },
  {
    kind: 'para',
    text: 'The array future keeps the roster as one long coach with the berths side by side. Its gift is arithmetic. Berth i of a coach sits at offset base + i. So access(i) is one address sum — the position is computed, not searched. That is the $O(1)$ read of the two-prices preview. Its bill is moving day. A head insert must make berth 1 free, so every existing berth slides one slot to the right. On the 15-passenger roster that is 15 shifts for the single verb insert(1, x) — $O(n)$ work, since in the worst case every one of the n berths moves. Cheap reads, expensive front-door edits. That is the array future’s honest character.',
  },
  {
    kind: 'para',
    text: 'The linked future keeps the roster as separate pages coupled by links, with a single head pointer marking position 1. Its bill is the walk. The only way to reach position i is to follow couplings from the head, one hop per page. So access(9) — the berth that holds Indrayani — is a walk of 9 couplings, $O(n)$ in general. Its gift is surgery. A head insert builds one new head page and re-couples two links, and the 15 existing pages never move at all — $O(1)$, pinned in the preview. Expensive reads, cheap front-door edits. The exact mirror of the array future. And notice: both futures are honest keepers of all five verbs. Neither breaks the contract. They only bill it differently.',
  },
  {
    kind: 'table',
    caption: 'Table 3. The two-prices preview — the same List verbs under two futures. Neither door wins both rows. The operation mix, not the slogan, picks the door.',
    head: ['List verb', 'Array future — berths side by side', 'Linked future — pages coupled by links'],
    rows: [
      ['access(i)', '$O(1)$ — berth i computed at base + i', '$O(n)$ — walk i couplings from the head'],
      ['insert(1, x) at the head', '$O(n)$ — every berth shifts one slot', '$O(1)$ — re-couple two links, nothing moves'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table the way an engineer reads it: row by row, with the client’s workload in hand. The same verb sits in both columns with two different price tags. Nothing in the contract arbitrates between them — the contract cannot, because it never mentions machinery. This is the pinned witness that one contract can have two implementations, and therefore two price tags. The honest cost table is the difference an engineer buys. When someone says “the List is fast”, the sentence is not even wrong. A List verb is fast or slow only once a door has been chosen.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price one head insert on the 15-passenger roster',
    steps: [
      'Take the 15-passenger roster of the 8:05 service. The manifest holds 15 travellers in positions 1 through 15.',
      'So, under the array future a head insert must free berth 1 first. All 15 berths slide one slot. That is 15 shifts for the single verb insert(1, x).',
      'Now, under the linked future the same verb builds one new head page and re-couples two links. The 15 existing pages never move.',
      'Check the read side too. Reaching position 9, where Indrayani sits, is one address sum at base + 9 in the array future. In the linked future it is a walk of 9 couplings.',
      'Hence neither door wins both rows. The array door buys the read and pays the insert. The linked door buys the insert and pays the read. The choice belongs to the operation mix, never to the slogan.',
    ],
    answer: 'Array future: 15 shifts for the head insert, base + 9 for the read. Linked future: 2 links re-coupled for the insert, 9 couplings walked for the read.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s spine — every chapter prices one honest table',
    text: 'This book’s standing promise can now be stated in full. Every later chapter takes one contract, opens its doors, and prints the cost of each verb on each door in one table. Chapter 2 for arrays. Chapter 3 for linked lists. Chapter 4 for stacks and queues. And onward through the nine structures. The pricing vocabulary itself — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — is borrowed briefly from the Algorithms book, which owns the analysis craft: recurrences, the master method, lower bounds. The boundary is named and kept. Complexity is borrowed. The structures and their tables are ours.',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its own sentence, because the whole book stands on it. Chapter 2 crosses into the array future and derives the berth arithmetic from first principles. Chapter 3 crosses into the linked future and learns to re-couple links without breaking the chain. Chapter 4 returns to the platform and prices the dispenser and the tea stall on both futures. Every chapter after that opens one more row of the structure census, priced on the same honest grid.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The empty question — “which structure is better?”',
    text: 'Asked without an operation mix, the question has no answer — and examiners know it. The array future is not “better”. It wins the read and loses the head insert. The linked future does the reverse. The honest form of the question is always: which verbs, how often, and where? Then the cost table decides, not taste. Every structure choice in this book is argued exactly that way.',
  },
  { kind: 'heading', text: 'The Structure Census — the Book’s Map' },
  {
    kind: 'para',
    text: 'With the contract idea in hand, the whole book can be announced in one breath. Nine structures lie ahead. Each is best introduced the way this lesson introduced the List: by its contract, in one line, before any machinery is discussed. The array is indexing. The linked list is coupling. The stack is LIFO. The queue is FIFO. Four of the nine are already on the platform you know. The table below is the map, and each row is a chapter that prices it.',
  },
  {
    kind: 'table',
    caption: 'Table 4. The structure census — nine structures, each named by its contract in one line, each priced in its chapter. This table is the map of the whole book.',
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
    text: 'Three honest boundaries keep the census truthful. The balanced search trees with guaranteed logarithmic prices — the red-black trees — are algorithmic machinery. They live in the Algorithms book. Chapter 5 grows the plain search trees and cross-references there, rather than duplicating them. The disk-scale cousins, the B+ trees, grow in Database Management Systems, cross-referenced where chapter 5 asks which search trees must survive a crash. Graph theory and set theory as mathematics belong to the Mathematics shelf’s Discrete Mathematics, cross-referenced at chapter 8 rather than re-taught. Each boundary is a courtesy to the neighbouring shelf, not a hole in this book. The contracts are priced here. The theory that rides them is visited by name.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the roster this chapter opens',
    text: 'The GATE CSE Section 4 syllabus line “Programming and Data Structures” names its roster explicitly: arrays, stacks, queues, linked lists, trees, BSTs and heaps — seven families. Chapters 2 through 6 of this book open exactly that roster, family for family. Arrays in chapter 2. Linked lists in chapter 3. Stacks and queues in chapter 4. Trees and BSTs in chapter 5. Heaps in chapter 6. The BST is the tree’s searching door — the ordered search contract grown on hierarchy — and chapter 5 prices it with its cousins. This chapter’s census is the map of the exam’s territory. The later chapters are the territory itself.',
  },
  {
    kind: 'para',
    text: 'What does the census buy you? Orientation — and orientation is worth real marks. When a question names a structure — “a priority queue is implemented as…” — you already know the contract (priority: the most urgent key serves first) before any implementation is named. And you know which chapter priced the doors. Read the table once more before moving on. The rest of the book is those nine rows, opened one at a time.',
  },
  { kind: 'heading', text: 'Why Contracts Travel' },
  {
    kind: 'para',
    text: 'Close the lesson where the railway does: overnight. The array future is retired. The linked future is installed behind the List plate. By morning, the guard’s code — manifest.access(9) — has not changed by one character, because it names only a verb and a position. The answer has not changed either: position 9 still holds Indrayani. The roster did not change, only its storage. What moved is the price. A read that cost one address sum at base + 9 now costs a walk of 9 couplings. So $O(1)$ became $O(n)$ for that verb on that day. The contract travelled intact across the swap. Only the bill moved.',
  },
  {
    kind: 'para',
    text: 'The same discipline runs the whole platform. The tea-stall counter is never rebuilt when the coach behind it is re-coupled. The board above the window is the contract, and the travellers in line never learn the ledger’s format. Client code written against verbs survives implementation swaps. That is the entire engineering payoff of abstraction — and it is why this book can discuss implementations so aggressively without ever confusing them with contracts. The guard does not care which door holds the manifest. The railway cares, and the cost table is where the railway argues.',
  },
  {
    kind: 'para',
    text: 'The ADT is also what makes Lesson 1.1’s question askable per structure. “What does organisation cost, and what does it buy?” began as a question about one manifest. Stated in contract language it becomes the book’s method. For each of the nine contracts, for each of its verbs, on each of its doors: what is the honest price? The concept map is now four stations long. Brute force gave way to organisation. Organisation was pinned by the contract. The contract is priced by the cost table. And the nine structures are what get priced. This lesson was the third station. The fourth is Lesson 1.3.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.3 builds the price vocabulary itself, and it will reuse every witness this chapter has banked. The 60-passenger Diwali Special that costs 60 probes to read linearly and 6 to search in binary. The 1,200-passenger Mela Special that costs 1,200 and 11. The full register from $O(1)$ through $O(n^2)$. The contracts you can already state — five verbs, four verbs, four verbs — are about to be priced on one borrowed but honest vocabulary. Bring the census table with you. Every later chapter assumes it.',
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
          'Option 1 is the census definition. An ADT names its operations — the what — and withholds its representation on purpose. The how is never promised. Option 0 fails on its second half: publishing the representation for clients to inspect is exactly what an ADT refuses. A client who depends on the representation loses the freedom to swap it. Option 2 fails the same way from the other side. A memory layout IS a representation, and letting clients read it directly couples them to one door. Option 3 fails because timing is the cost table’s business, not the plate’s. A contract promises behaviour, and Lesson 1.3 owns the pricing vocabulary. Option 4 inverts the definition: values with no verbs is not a contract at all. The operations are precisely what makes a data type usable.',
      },
      {
        q: 'The buffet dispenser holds thali-1, thali-2, thali-3 and thali-4, pushed in that order. The attendant pops twice, then peeks. What does peek read?',
        options: ['thali-4', 'thali-1', 'thali-3', 'thali-2', 'nothing — the dispenser is empty, so peek reports an error'],
        answer: 3,
        explain:
          'Option 3 is right. The two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3. That leaves thali-2 as the new top. And peek reads the top without removing it: thali-2. Option 0 mistakes the first pop: thali-4 has already been served by the time peek runs. Option 1 names the bottom thali, which is reachable only after a third pop empties everything above it. Option 2 names the second pop, thali-3, which has also already left. Option 4 miscounts the state: two pops from four thalis leave two thalis in the column. So isEmpty reports false, and peek has a perfectly good answer to give.',
      },
      {
        q: 'At the Ambavane tea-stall window, Anaya, Bhaskar, Chinmay and Divya enqueue in that order. The window then dequeues once. Who stands at the front, and how long is the line?',
        options: [
          'Bhaskar, and the line holds 3 travellers',
          'Anaya, and the line holds 4 travellers',
          'Chinmay, and the line holds 2 travellers',
          'Divya, and the line holds 3 travellers',
          'Bhaskar, and the line holds 4 travellers',
        ],
        answer: 0,
        explain:
          'Option 0 is the pinned witness. Under FIFO the first arrival is served first, so the single dequeue serves Anaya. The line then reads Bhaskar · Chinmay · Divya. Front reports Bhaskar, and the length is 3. Option 1 keeps Anaya at the front, but Anaya has just been served and left. Front never reports a traveller who is gone, and the length dropped from 4. Option 2 describes the line one dequeue later: after a SECOND dequeue Chinmay would stand at the front with length 2. But only one dequeue has run. Option 3 sends Divya to the front, but Divya is last in line and reaches the front only after three dequeues. Option 4 gets the front right but the length wrong — the served traveller is no longer counted in the line.',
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
          'Option 4 is right, because the operation mix decides — not the slogan. The day’s work is 1,200 accesses and one head insert. The array door pays $O(1)$ per access plus $O(n)$ once. The linked door pays $O(n)$ per access — a walk from the head at every boarding check — plus $O(1)$ once. The 1,200 cheap reads dwarf the single expensive insert, so the array door wins the day. Option 0 inverts the mix: one insert cannot dominate 1,200 accesses. Option 1 overreaches: the array door is not cheaper on every operation — its head insert costs $O(n)$, every berth shifting. Option 2 reverses the mechanics: berth arithmetic is the constant-time side, and coupling walks are the linear side. Option 3 confuses correctness with cost: both doors keep the contract and return identical answers, but the two-prices table bills the day very differently.',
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
          'Option 3 is the wrong pairing — and therefore the right answer. The heap’s contract is priority: the most urgent key serves first. First-in, first-out is the QUEUE’s contract. Option 0 is correct as written: the array is indexing, position i computed at base + i. Option 1 is correct: the stack is LIFO, the last push served first. Option 2 is correct: the queue is FIFO, the first arrival served first. Option 4 is correct: the hash table is keying — a key finds its record directly. Four honest census lines and one impostor is exactly the form the exam register takes.',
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
              'Take the three contracts in the order the platform presents them: the manifest (the List), the plate dispenser (the Stack), the tea-stall line (the Queue).',
              'So, the List promises five verbs — access(i), insert(i, x), delete(i), search(x), length(). It is the positional contract: position i is yours, and the rest stay in order.',
              'Now, the Stack promises four — push(x), pop(), peek(), isEmpty(). Its service promise is LIFO: the last thali pushed is the first thali served.',
              'Check the Queue: four verbs again — enqueue(x), dequeue(), front(), isEmpty(). Its promise is FIFO: the first traveller in line is the first traveller served.',
              'Hence the census is 5 + 4 + 4 = 13 verbs across three contracts. And not one of the thirteen names a representation.',
            ],
            answer:
              'List 5 — access(i), insert(i, x), delete(i), search(x), length(); Stack 4 — push(x), pop(), peek(), isEmpty(); Queue 4 — enqueue(x), dequeue(), front(), isEmpty().',
            figures: [
              {
                caption: 'The operations census as one plate: each contract’s verb chips with its count and its one-line promise — 13 verbs in all, none naming a representation. Count the chips: five, four, four.',
                svg: ds12OpCensusSvg(),
              },
            ],
          },
          {
            q: 'The buffet dispenser is empty when service begins. The attendant pushes thali-1, thali-2, thali-3 and thali-4 in that order, then pops twice. Which thali does the third pop hand out? What does peek read right after that third pop, and what does isEmpty report after the fourth pop?',
            solution: [
              'Take the pushes in order: thali-1 lands first and sinks to the bottom. Thali-4 lands last and sits on the top.',
              'So, the first two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3.',
              'Now, the third pop hands out the new top, which is thali-2. Only thali-1 remains in the dispenser.',
              'Check with peek instead of pop: peek reads the top without removing it. Right after the third pop it reports thali-1, and the dispenser still holds it.',
              'Hence after the fourth pop the dispenser is empty and isEmpty reports true. The full served order was thali-4, thali-3, thali-2, thali-1 — the reverse of the pushed order.',
            ],
            answer: 'The third pop hands out thali-2; peek then reads thali-1; after the fourth pop isEmpty reports true.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tea-stall window opens empty. Anaya, Bhaskar, Chinmay and Divya enqueue in that order. The window then dequeues twice. Who has been served, who now stands at the front, what does front report, and how many travellers remain in line?',
            solution: [
              'Take the line after all four enqueues: Anaya · Bhaskar · Chinmay · Divya, with Anaya at the front and length 4.',
              'So, the first dequeue serves Anaya — the first in. The line reads Bhaskar · Chinmay · Divya with length 3, front reporting Bhaskar.',
              'Now, the second dequeue serves Bhaskar — the new first. The line reads Chinmay · Divya.',
              'Check the reports: front now reads Chinmay, and the remaining length is 2.',
              'Hence FIFO makes service order equal arrival order. Anaya and Bhaskar served, Chinmay at the front, and 2 travellers remaining in line.',
            ],
            answer: 'Served: Anaya then Bhaskar. At the front: Chinmay, so front reports Chinmay. Remaining in line: 2 travellers, Chinmay and Divya.',
          },
          {
            q: 'The manifest holds the 15-passenger roster of the 8:05 Ambavane service. Price two verbs under both futures: (a) insert(1, x), where a new passenger must take position 1, and (b) access(9), the berth that holds Indrayani.',
            solution: [
              'Take the two futures from the contract plate: the array future of berths side by side, and the linked future of pages coupled by links.',
              'So, under the array future the verb insert(1, x) must free berth 1 first. Every one of the 15 berths slides one slot. The verb costs 15 shifts — $O(n)$ work on this roster.',
              'Now, under the linked future the same verb builds one new head page and re-couples two links. The 15 existing pages never move. The cost is $O(1)$.',
              'Check the verb access(9): the array future computes the berth directly at base + 9 — one address sum, $O(1)$. The linked future walks 9 couplings from the head, $O(n)$.',
              'Hence the two-prices table on this roster reads: array buys the read and pays the insert; linked buys the insert and pays the read. The operation mix chooses the door.',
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
            q: 'Overnight the railway re-implements the manifest: the array future is retired, and the linked future is installed behind the same List contract. The guard’s client code still calls manifest.access(9). What changes by morning, and what does not?',
            solution: [
              'Take the call exactly as written: manifest.access(9) names one verb of the List contract and one position. Nothing about berths or pages appears in it.',
              'So, the swap replaces the door behind the plate. The machinery changes from berth arithmetic to coupled pages. The client line stays untouched.',
              'Now, run the call: position 9 still holds Indrayani. The pinned roster did not change, only its storage. So the answer returned is identical.',
              'Check what did move: the price. Under the array future the read was one address sum at base + 9. Under the linked future it is a walk of 9 couplings. $O(1)$ becomes $O(n)$ for this verb.',
              'Hence the contract travels: the call, the answer and the client all survive the swap untouched. Only the price tag moves — and that is the cost table’s business, never the plate’s.',
            ],
            answer:
              'Nothing changes for the client: the call is untouched and the answer is still Indrayani. Only the price moves — access(9) shifts from $O(1)$ under the array future to $O(n)$ under the linked future.',
            figures: [
              {
                caption:
                  'The swap-survival panel: one unchanged client call above two doors — the array future pricing access(9) at O(1) by berth arithmetic, the linked future pricing it at O(n) by walking 9 couplings. The call is the same; the bill is not.',
                svg: ds12SwapSurvivalSvg(),
              },
            ],
          },
          {
            q: 'The GATE CSE Section 4 roster names seven structure families: arrays, stacks, queues, linked lists, trees, BSTs and heaps. Map each family to the chapter of this book that prices it, and give each family’s one-line contract from the structure census.',
            solution: [
              'Take the seven families in the exam’s order and set them against the structure census table.',
              'So, arrays are priced in chapter 2 with the contract indexing — position i computed, not searched. Linked lists in chapter 3 with coupling — order lives in the links.',
              'Now, stacks and queues both live in chapter 4: the stack with LIFO, the last in served first, and the queue with FIFO, the first in served first.',
              'Check the tree family: trees are priced in chapter 5 with hierarchy — one parent above, order beneath. The BST is that chapter’s searching door, the ordered search contract grown on a tree.',
              'Hence the last family, the heap, is priced in chapter 6 with the contract priority — the most urgent key serves first. The exam roster and the book’s chapters align family for family.',
            ],
            answer:
              'arrays — indexing — chapter 2; linked lists — coupling — chapter 3; stacks — LIFO — chapter 4; queues — FIFO — chapter 4; trees — hierarchy — chapter 5; BSTs — the tree’s ordered-search door — chapter 5; heaps — priority — chapter 6.',
          },
        ],
      },
    ],
  },
]


export const lesson12: Lesson = {
  id: 'ds-abstract-data-type-idea',
  number: '1.2',
  title: 'The Abstract Data Type Idea',
  concepts: [
          'The ADT contract: operations named, representation hidden',
          'The stack: push, pop, peek, isEmpty — LIFO priced on the plate dispenser',
          'The queue: enqueue, dequeue, front, isEmpty — FIFO priced on the tea stall',
          'The List: access, insert, delete, search, length — the manifest’s five verbs',
          'One contract, two prices: the array door and the linked door',
  ],
  objectives: [
          'Define the abstract data type as the honest what-not-how contract',
          'Walk the buffet plate stack: four pushed, the fourth served first',
          'Walk the tea-stall queue: Anaya out first, Bhaskar at front, length 3',
          'Census the List, Stack and Queue operations: five, four, four',
          'Price the two-prices preview: O(1) versus O(n) on access and head-insert',
  ],
  prerequisites: ['ds-why-organisation-beats-brute-force'],
  sources: ['cs-ds-sedgewick4e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks12a,
    ...blocks12b,
    ...blocks12c,
  ],
}
