import type { Block } from '../../../src/data/library/types'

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
    text: 'Stand at the reservation window of Ambavane station and look honestly at what you are allowed to do there. You may reserve a berth, cancel a booking, ask whether a PNR is on the roster, change a boarding station, and claim a refund — five requests, printed on the board above the counter, and that board is the whole of your relationship with the railway’s machinery. What you may never do is walk behind the window. Whether the clerk keeps the bookings in a paper register, a card cabinet, or a terminal linked to Pune is not written on the board, and the railway has no intention of putting it there. The window is a small published list of promises; the back office is none of your business.',
  },
  {
    kind: 'para',
    text: 'Software learned this discipline early and never unlearned it. In Lesson 1.1 the guard searched the manifest of the 8:05 Ambavane service — the binary walk for the passenger Kiran, PNR 47187, read positions 8, 12, 10 and 11 and found the booking at the fourth probe — yet nothing in that walk told the guard how the fifteen passengers were stored. The guard asked; the manifest answered; the storage behind the answer stayed invisible. That invisibility was not an accident of the storytelling. It was a designed boundary, and this lesson names it, because every structure in this book — all nine on the map at the end of the lesson — is defined across exactly this boundary.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — the abstract data type',
    text: 'An abstract data type (ADT) is a named set of operations, each with a precise plain-language promise, whose representation is deliberately hidden. The operations are the what — everything a client may rely on. The representation is the how — never promised, never published, and always free to be replaced.',
  },
  {
    kind: 'para',
    text: 'Each phrase of that definition carries weight. Named means the contract has an identity you can point to — the List, the Stack, the Queue — and each name is a different promise, not a different filing system. A set of operations means the contract speaks only in verbs: what you may ask, never how the answer is physically kept. And deliberately hidden is the crucial clause — the representation is not merely unknown to the client, it is withheld on purpose, because that withholding is what buys freedom on both sides of the window.',
  },
  {
    kind: 'para',
    text: 'The word abstract sometimes misleads beginners into thinking an ADT is a vague or unfinished description, and that reading is exactly backwards. Abstract here means representation-free, not fuzzy: every promise is stated exactly, but stated in the contract’s own vocabulary — positions, passengers, tops, fronts — never in the implementer’s vocabulary of cells, offsets and pointers. A promise such as “position i is handed over, unaltered” is as precise as any arithmetic. What is missing from a contract is not exactness; it is machinery, and the machinery is missing on purpose.',
  },
  {
    kind: 'para',
    text: 'Two roles now get permanent names. The client is whoever asks the contract’s verbs — the guard with the manifest, the clerk’s terminal program, the traveller at the tea stall. The implementation is one concrete way of keeping the contract — one door behind the plate. The client depends only on the published verbs, so the implementer may change the door at any time without a single client line changing; the implementer promises only the verbs, so the client may never reach past them. Software engineering usually publishes the verb list under the name API; we will use the plainer word contract — the List contract, the Stack contract, the Queue contract, each a plate hung above a door.',
  },
  {
    kind: 'para',
    text: 'The railway has always lived this way, which is why its platform makes the idea easy to see. Ambavane’s paper register was replaced by a terminal linked to Pune, and no traveller relearned how to ask for a berth; the board above the window did not change a word. That is what a contract buys — the verbs survive the machinery. This book re-fights one battle at a time, namely which machinery at which price, but always behind a plate the client can read.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'abstract data type (ADT)', def: 'a named set of operations with a deliberately hidden representation — the what promised, the how never promised.' },
      { term: 'operation', def: 'one verb of a contract, carrying a precise plain-language promise of its effect, such as access(i) or pop().' },
      { term: 'representation', def: 'the machinery behind a contract — layout, bookkeeping, indices — which the client never sees and never depends on.' },
      { term: 'client', def: 'the code, or the person, that asks only the contract’s verbs and relies on nothing behind them.' },
      { term: 'implementation', def: 'one concrete way of keeping a contract — one door behind the plate, replaceable at any time.' },
      { term: 'contract', def: 'the published list of operations and their promises (engineering texts often say API); the only thing a client may depend on.' },
    ],
  },
  {
    kind: 'para',
    text: 'Hiding buys freedom only when the promises are exact, so exactness is a law of the form, not a courtesy. If the plate said only “things can be added” and the two doors behind it interpreted “things” differently, a swap would quietly change behaviour and every client would break. Every verb therefore gets a promise a client can check: access(i) hands position i over; insert(i, x) seats x at position i and keeps the rest in order; isEmpty reports true exactly when nothing remains. In this book every contract is written to that standard, and every cost table later in the book assumes it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The name of the wall',
    text: 'Building the wall between the what and the how hardened into a named discipline during the 1970s, when large programs first had to be split into independently written modules. The phrase that stuck is information hiding — the representation is hidden precisely so that the contract can stay published. Every modern mechanism you will meet, from classes to interfaces to modules, descends from that one idea. This book keeps the idea and stays agnostic about the mechanism: a contract is a plate above a door, whatever the language calls the door.',
  },
  {
    kind: 'para',
    text: 'Now read Lesson 1.1 again, because without announcing it, every walk there was already performing verbs of a contract. The binary walk’s probes at positions 8, 12, 10 and 11 were four calls of the verb access — position reads. The absent walk for PNR 46000, whose verdict landed in the gap between Indrayani’s 45905 and Jayant’s 46546, was a rehearsal of the verb insert — it named exactly where a new booking would take its position. The by-name walk that spent 9 probes on Indrayani was the verb search in action. And the headcount that made the worst case honest — 15 passengers across 8 stations — was the verb length.',
  },
  {
    kind: 'table',
    caption: 'Table 1. The five List verbs — the census Lesson 1.1 already trusted without naming it.',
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
    text: 'The manifest, in other words, already had a contract; Lesson 1.1 simply trusted it without naming it. Its name is the List — the positional contract — and its census is pinned for the whole book: five verbs, no more and no fewer — access(i), insert(i, x), delete(i), search(x) and length(). Five is a design decision, not a law of nature: the census carries exactly the verbs a manifest’s clients need and nothing about a layout. The same honesty will give the Stack four verbs and the Queue four verbs in the next section, and the three censuses together — 5 + 4 + 4 = 13 verbs — are the platform’s complete public surface.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two honest questions',
    text: 'A client asks exactly one question — what may I ask? An implementer answers exactly one — how shall I keep it? A third question — what does each ask cost? — belongs to neither the plate nor the door: it belongs to the cost table, and Lesson 1.3 builds its vocabulary. This book’s whole method is to keep the three questions separate: the contract promises verbs, the implementation chooses machinery, and the cost table prices the pair.',
  },
  {
    kind: 'para',
    text: 'The List contract says nothing about how the fifteen travellers are kept, but an implementer must still choose, and two canonical futures stand ready. The array future keeps them as berths side by side in one long coach, so that a position is an address you can compute. The linked future keeps them as separate pages coupled by links, so that the order lives in the couplings rather than in any addresses. Both futures keep every one of the five verbs — and, as the figure shows, they do not keep them at the same price.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate: the List’s five promised verbs on one strip, and beneath it two implementation doors — the array future of side-by-side berths and the linked future of coupled pages, each door already carrying its price tags for access(i) and head insert. The plate itself carries no price at all.',
    svg: ds12ContractPlateSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure from the top down, the way a client reads a contract. The five blue chips are the whole of the what — no verb mentions berths or pages, and none may. The arrows drop from the plate to two doors, because the how is a free choice the plate never makes. On the doors the price tags already differ, and the two-prices preview is pinned for the rest of the book: the array future reads access(i) in $O(1)$ but pays $O(n)$ for a head insert, since every berth shifts; the linked future walks $O(n)$ couplings to reach position i but re-couples only two links, $O(1)$, to insert at the head. Notice what the plate itself promises about speed: nothing, at any price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Mistaking the door for the plate',
    text: 'The classic beginner error is to say “an array is a list”, or worse, “a list is an array”. The truth has a direction: an array is one door behind the List plate, and a linked list is another. The second error follows the first — believing that the contract promises speed. It does not: the verbs promise behaviour only, and any timing claim belongs to a cost table such as Lesson 1.3’s, never to the plate. Keep the vocabulary disciplined and the rest of the book stays honest.',
  },
  {
    kind: 'para',
    text: 'The lesson now walks the platform itself. First come the three contracts in service order — the buffet coach’s plate dispenser, the Ambavane tea-stall line, and the manifest — each with its census, its promises and a fully walked illustration. Then one of them, the List, goes through its two doors, and the chapter’s map is unrolled: nine structures, each a contract waiting to be priced.',
  },
]
