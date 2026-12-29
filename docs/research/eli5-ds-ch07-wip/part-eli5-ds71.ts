import type { Lesson } from '../../src/data/library/types'
/* Seat 7.1 — “Hash Functions: the Direct-Address Growth”. Part A: the two body
   builders ds71DirectAddressSvg() (the 49,752-slot register drawn compressed —
   the 41,207-slot leading waste, the roster band 41207 … 49751, the register’s
   head zoomed cell by cell with Anaya seated at 41207 and the one-read promise
   search(47187) finding Kiran in a single probe) and ds71DivisionCensusSvg()
   (the seven-slot division table with its chains drawn — three chains of
   three, two pairs, two lone keys, Kiran flagged third in slot 0’s chain)
   plus the FIRST third of the lesson: the chapter door (ch.5’s log n walk and
   ch.6’s O(log n) debt recited), the Amba Valley PNR roster census, the
   direct-address promise (A01) and the honest waste priced. */

/* ------------------------------------------------------------------ */
/* THE DIRECT-ADDRESS REGISTER — the whole key space drawn as one      */
/* bar: slots 0 … 41206 empty (41,207 slots, the leading waste),       */
/* the roster band 41207 … 49751 (8,545 slots) carrying all fifteen    */
/* passengers. Below, two zoom plates: the register’s head cell by     */
/* cell (Anaya at 41207, her neighbours empty) and the one-read       */
/* promise (search(47187) → Kiran, one probe). The ledger strip       */
/* prices the waste: 49,752 slots, 15 seated, 49,737 empty,           */
/* 15/49,752 ≈ 0.0003. Every value pinned (A01).                      */
/* ------------------------------------------------------------------ */
function ds71DirectAddressSvg(): string {
  const W = 1200
  const H = 510
  const x0 = 40
  const x1 = 1160
  const maxKey = 49751
  const xOf = (k: number) => x0 + (k / maxKey) * (x1 - x0)
  const bandL = xOf(41207)
  const bandR = xOf(49751)
  const kiranX = xOf(47187)

  const bar =
    '<rect x="' + x0 + '" y="78" width="' + (bandL - x0).toFixed(1) + '" height="40" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="' + bandL.toFixed(1) + '" y="78" width="' + (bandR - bandL).toFixed(1) + '" height="40" fill="#94a3b8" stroke="#334155" stroke-width="1"/>' +
    '<text x="' + ((x0 + bandL) / 2).toFixed(1) + '" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">41,207 slots — all empty: the leading waste below the roster’s floor</text>' +
    '<text x="1156" y="70" text-anchor="end" font-size="12" font-weight="700" fill="#334155">the roster band: 8,545 slots, all 15 passengers</text>' +
    '<text x="' + x0 + '" y="138" font-size="12" fill="#64748b">slot 0</text>' +
    '<text x="' + bandL.toFixed(1) + '" y="138" text-anchor="middle" font-size="12" fill="#64748b">41207</text>' +
    '<text x="' + x1 + '" y="138" text-anchor="end" font-size="12" fill="#64748b">slot 49751</text>'

  const headX = (k: number) => 40 + (k - 41204) * 60
  let head = ''
  for (let k = 41204; k <= 41212; k++) {
    const seated = k === 41207
    head +=
      '<text x="' + (headX(k) + 30) + '" y="190" text-anchor="middle" font-size="12" fill="#64748b">' + k + '</text>' +
      '<rect x="' + headX(k) + '" y="196" width="60" height="44" rx="6" fill="' + (seated ? '#2563eb' : '#e2e8f0') + '" stroke="' + (seated ? '#2563eb' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (headX(k) + 30) + '" y="223" text-anchor="middle" font-size="12.5" font-weight="600" fill="' + (seated ? '#ffffff' : '#64748b') + '">' + (seated ? 'Anaya' : 'empty') + '</text>'
  }

  const kirX = (k: number) => 644 + (k - 47184) * 68
  let promise = ''
  for (let k = 47184; k <= 47190; k++) {
    const seated = k === 47187
    promise +=
      '<text x="' + (kirX(k) + 34) + '" y="190" text-anchor="middle" font-size="12" fill="#64748b">' + k + '</text>' +
      '<rect x="' + kirX(k) + '" y="196" width="68" height="44" rx="6" fill="' + (seated ? '#2563eb' : '#e2e8f0') + '" stroke="' + (seated ? '#2563eb' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (kirX(k) + 34) + '" y="223" text-anchor="middle" font-size="12.5" font-weight="600" fill="' + (seated ? '#ffffff' : '#64748b') + '">' + (seated ? 'Kiran' : 'empty') + '</text>'
  }
  const pillX = 644
  const pillW = 152
  promise +=
    '<rect x="' + pillX + '" y="288" width="' + pillW + '" height="30" rx="15" fill="#2563eb"/>' +
    '<text x="' + (pillX + pillW / 2) + '" y="308" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">search(47187)</text>' +
    '<line x1="740" y1="287" x2="874" y2="246" stroke="#2563eb" stroke-width="1.5"/>' +
    '<polygon points="882,242 868,248 876,256" fill="#2563eb"/>'

  const connect =
    '<circle cx="' + bandL.toFixed(1) + '" cy="118" r="3.5" fill="#dc2626"/>' +
    '<line x1="' + bandL.toFixed(1) + '" y1="118" x2="310" y2="186" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<circle cx="' + kiranX.toFixed(1) + '" cy="118" r="3.5" fill="#2563eb"/>' +
    '<line x1="' + kiranX.toFixed(1) + '" y1="118" x2="882" y2="186" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>'

  const strip =
    '<rect x="16" y="402" width="1168" height="86" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="428" font-size="13" font-weight="700" fill="#1e293b">THE DIRECT-ADDRESS LEDGER — 49,752 slots · 15 seated · 49,737 empty · 15/49,752 ≈ 0.0003 — three passengers in every ten thousand slots</text>' +
    '<text x="32" y="450" font-size="12" fill="#334155">the promise: any named PNR found, inserted or deleted in one read — O(1) worst-case, the complexity contract’s floor</text>' +
    '<text x="32" y="470" font-size="12" fill="#334155">the price: a slot for every possible key, 0 … 49751 — a table sized by the key space, not by the roster</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The direct-address register: a long bar from slot 0 to slot 49751, whose first 41,207 slots stand entirely empty as the leading waste while the narrow band from 41207 to 49751 holds all fifteen passengers. Below, two plates: the register’s head drawn cell by cell with Anaya seated at slot 41207 and the neighbouring slots 41204 through 41212 empty, and the one-read promise with search of 47187 finding Kiran at slot 47187 in a single probe. The ledger strip names 49,752 slots, 15 seated and 49,737 empty." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The direct-address register — one read, forty-nine thousand slots</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Direct addressing: slot k holds the key-k record — the fifteen riders sit at indices 41207 … 49751, and every other slot stands empty.</text>' +
    bar +
    connect +
    '<text x="40" y="172" font-size="12.5" font-weight="700" fill="#1e293b">the register’s head, cell by cell</text>' +
    head +
    '<text x="40" y="262" font-size="12" fill="#334155">Anaya 41207 sits at slot 41207 — her neighbours 41204 … 41206 and 41208 … 41212 stand empty.</text>' +
    '<text x="644" y="172" font-size="12.5" font-weight="700" fill="#1e293b">the one-read promise</text>' +
    promise +
    '<text x="644" y="340" font-size="12" fill="#334155">read slot 47187 — Kiran, in one probe: no comparison, no walk, O(1).</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE DIVISION CENSUS — the seven-slot table with its chains drawn.  */
/* Slot headers carry the census colour: red for the chains of       */
/* three (slots 0, 2, 6), amber for the pairs (slots 3, 5), emerald   */
/* for the lone keys (slots 1, 4). Each column names its head key’s   */
/* division identity (k = 7·q + r). Kiran’s node is amber-ringed —    */
/* third in slot 0’s chain, the worst-case walk. The strip recites    */
/* the census: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15, 5 of 7 slots          */
/* collide, the pigeonhole floor ⌈15/7⌉ = 3 met. Every value          */
/* pinned (A02, A03).                                                 */
/* ------------------------------------------------------------------ */
function ds71DivisionCensusSvg(): string {
  const W = 1200
  const H = 480
  const census: { slot: number; id: string; keys: string[] }[] = [
    { slot: 0, id: '41538 = 7·5934 + 0', keys: ['Bhaskar 41538', 'Chinmay 42189', 'Kiran 47187'] },
    { slot: 1, id: '48469 = 7·6924 + 1', keys: ['Mandar 48469'] },
    { slot: 2, id: '43311 = 7·6187 + 2', keys: ['Esha 43311', 'Harsh 45264', 'Omkar 49751'] },
    { slot: 3, id: '42640 = 7·6091 + 3', keys: ['Divya 42640', 'Jayant 46546'] },
    { slot: 4, id: '47828 = 7·6832 + 4', keys: ['Lalita 47828'] },
    { slot: 5, id: '41207 = 7·5886 + 5', keys: ['Anaya 41207', 'Niraja 49110'] },
    { slot: 6, id: '43952 = 7·6278 + 6', keys: ['Farid 43952', 'Gauri 44603', 'Indrayani 45905'] },
  ]
  const colX = (i: number) => 104 + i * 166
  const headFill = (n: number) => (n === 3 ? '#dc2626' : n === 2 ? '#d97706' : '#059669')

  let cols = ''
  census.forEach((c, i) => {
    const cx = colX(i)
    cols +=
      '<rect x="' + (cx - 44) + '" y="72" width="88" height="36" rx="8" fill="' + headFill(c.keys.length) + '"/>' +
      '<text x="' + cx + '" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">slot ' + c.slot + '</text>' +
      '<text x="' + cx + '" y="134" text-anchor="middle" font-size="12" fill="#334155">' + c.id + '</text>'
    c.keys.forEach((k, j) => {
      const top = 150 + j * 58
      if (j > 0) {
        cols +=
          '<line x1="' + cx + '" y1="' + (top - 22) + '" x2="' + cx + '" y2="' + (top - 12) + '" stroke="#94a3b8" stroke-width="1.5"/>' +
          '<polygon points="' + cx + ',' + (top - 12) + ' ' + (cx - 4) + ',' + (top - 18) + ' ' + (cx + 4) + ',' + (top - 18) + '" fill="#94a3b8"/>'
      }
      const kiran = k.indexOf('Kiran') === 0
      cols +=
        '<rect x="' + (cx - 75) + '" y="' + top + '" width="150" height="40" rx="7" fill="#e2e8f0" stroke="' + (kiran ? '#d97706' : '#94a3b8') + '" stroke-width="' + (kiran ? 2 : 1) + '"/>' +
        '<text x="' + cx + '" y="' + (top + 25) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">' + k + '</text>'
    })
  })

  const kiranX = colX(0)
  const kiranBadge =
    '<text x="' + kiranX + '" y="328" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">Kiran third in the chain —</text>' +
    '<text x="' + kiranX + '" y="344" text-anchor="middle" font-size="12" fill="#d97706">the worst-case walk: 3 probes</text>'

  const strip =
    '<rect x="16" y="370" width="1168" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="394" font-size="13" font-weight="700" fill="#1e293b">THE DIVISION CENSUS — h(k) = k mod 7 seats the fifteen PNRs: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15</text>' +
    '<text x="32" y="414" font-size="12" fill="#334155">slots 0, 2 and 6 hold chains of three · slots 3 and 5 hold pairs · slots 1 and 4 hold lone keys — 5 of 7 slots collide</text>' +
    '<text x="32" y="434" font-size="12" fill="#334155">the longest chain holds 3 of 15 keys — Kiran 47187 rides slot 0, third in the chain: the worst-case walk</text>' +
    '<text x="32" y="454" font-size="12" fill="#64748b">the pigeonhole floor ⌈15/7⌉ = 3 is met exactly — three slots carry the census’s maximum chain</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The division census: seven slot columns labelled slot 0 through slot 6, each hanging its chain of hashed PNRs. Slot 0 holds Bhaskar 41538, Chinmay 42189 and Kiran 47187; slot 2 holds Esha 43311, Harsh 45264 and Omkar 49751; slot 6 holds Farid 43952, Gauri 44603 and Indrayani 45905 — three chains of three. Slot 3 holds Divya 42640 and Jayant 46546; slot 5 holds Anaya 41207 and Niraja 49110 — two pairs. Slot 1 holds Mandar 48469 alone and slot 4 holds Lalita 47828 alone. The strip names five of seven slots colliding, Kiran third in slot 0’s chain as the worst-case walk, and the pigeonhole floor of 15 over 7, which is 3, met exactly." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The division census — h(k) = k mod 7 seats the fifteen PNRs</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Seven slots, fifteen keys: three chains of three (red), two pairs (amber), two lone keys (emerald) — the collision is not an accident; it is the arithmetic.</text>' +
    cols +
    kiranBadge +
    strip +
    '</svg>'
  )
}

export const blocks71a: Block[] = [
  {
    kind: 'para',
    text: 'Every structure so far has made you walk. Chapter 2’s array found a named element only by scanning. Chapter 3’s linked list walked node by node. Chapter 5’s binary search tree climbed $O(\\log n)$ probes to find a named key. Chapter 6’s heap paid chapter 4’s serve debt honestly, at $O(\\log n)$ per boarding. The number of steps always grew with the data. The steps grew smaller as the structures grew cleverer. But they grew all the same. Now this chapter — the last of the book’s second act — makes a promise no earlier chapter dared: the roster found in **one probe**, $O(1)$, no matter how many passengers the railway carries. One read, every time. Can you picture that? And the chapter prices that promise more honestly than any before it. The one-probe read is bought, not found. The coin it is bought with has two faces. One face is a compressed index that must collide. The other face is arithmetic that says exactly how often the collisions come. Keep both faces in view. The chapter never hides either one.',
  },
  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s booking desk — the same line the whole book has ridden. Each morning the desk holds the reservation register. Every booked passenger carries a **PNR**, a Passenger Name Record number, and the PNR is the key the desk files the booking under. The morning census this lesson carries through the whole chapter holds fifteen passengers. Read them in roster order, the order the desk logs them: Anaya 41207, Bhaskar 41538, Chinmay 42189, Divya 42640, Esha 43311, Farid 43952, Gauri 44603, Harsh 45264, Indrayani 45905, Jayant 46546, Kiran 47187, Lalita 47828, Mandar 48469, Niraja 49110, Omkar 49751. Fifteen keys, 41207 through 49751. Fifteen names, fifteen numbers — the whole cast of the chapter. Small enough to walk on paper. Wide enough to make every point the chapter needs. And honest enough that every number in this lesson is one of these fifteen, or a direct arithmetic consequence of them.',
  },
  {
    kind: 'para',
    text: 'The lesson’s road runs in five stations, and it is worth naming them before travelling. Knowing the stops makes the journey easy to follow. First, the **direct-address promise**: chapter 2’s array used as the register itself. The key is the index. The roster is found in one read, $O(1)$ at its cleanest. Second, the promise’s price: an array of 49,752 slots to seat 15 passengers — the honest waste, priced to the slot. Third, the **division method**, $h(k) = k \\bmod 7$ — the register compressed into a seven-slot table. We will walk the engine’s census of what lands where, chains of three and all. Fourth, the **multiplication method** — the division method’s partner, named honestly with its golden-ratio constant and its fractional walk. Fifth, the **birthday census**: 23 people, 365 days, a shared birthday at 50.7%. That is the collision promise, computed. It is also the reason lesson 7.2’s resolution disciplines are not optional equipment. They are the table’s necessary furniture.',
  },
  { kind: 'heading', text: 'The direct-address promise — the roster in one read' },
  {
    kind: 'para',
    text: 'Begin with the structure that needs no new machinery at all. You already own it. It is chapter 2’s array. Think of a long row of numbered letter boxes. Every box already knows its number. **Direct addressing** is the array with the key as the index — a table $T$ with one slot for every possible key. In that table, the record with key $k$ lives in slot $k$. Nothing is ever searched for, because everything is addressed. The desk’s register under direct addressing is a table whose indices run over the whole **universe of keys** $U$ — the set of keys that might ever be filed. Here that set is every number from 0 up to the roster’s largest PNR: $U = \\{0, 1, \\ldots, 49751\\}$. Anaya’s booking lives in slot 41207, because her PNR is 41207. Omkar’s lives in slot 49751. And a key that has never been booked? It still owns its slot. The slot stands empty, waiting for the day it arrives.',
  },
  {
    kind: 'para',
    text: 'Now watch the promise perform. It is worth seeing before pricing it. The desk asks: is PNR 47187 booked, and to whom? Under direct addressing the answer is one probe — chapter 1’s complexity contract priced at its floor: read slot 47187. What comes back? Kiran’s record. That is the whole trick. Really. And the read cost one memory access. No comparison against Anaya. No climb through a tree. No walk down a chain. Insertion is the same read run backwards — write the record into slot $k$ — and deletion clears the slot. Search, insert and delete are each $O(1)$ **worst-case**. That is a phrase no earlier chapter could attach to its search verb. The tree’s $O(\\log n)$ was a worst-case only when balanced. Chapter 4’s array-queue paid $O(n)$ for every serve. Direct addressing is the only structure in this book that hits the complexity contract’s floor on the worst case. And the next paragraph is where the bill arrives.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'PNR', def: 'The Passenger Name Record number — the Amba Valley Railway’s booking key. The morning census runs Anaya 41207 through Omkar 49751, fifteen passengers in roster order.' },
      { term: 'direct addressing', def: 'Chapter 2’s array with the key as the index: a table T with one slot for every possible key, the record with key k living in slot k — search, insert and delete each one read, O(1) worst-case.' },
      { term: 'universe of keys', def: 'The set U of all keys that might ever be filed — here every number from 0 through 49751, the largest PNR the desk must be able to seat. The direct-address table is sized by U, never by the roster.' },
      { term: 'probe', def: 'Chapter 1’s unit of work: one memory access. Every structure this book has built is priced in probes — and the hash table’s promise is that the probe count stops growing.' },
      { term: 'the roster band', def: 'The stretch of the key space the census actually occupies: 41207 through 49751, an 8,545-slot band holding all fifteen passengers — narrow against the 49,752-slot table that must be built around it.' },
    ],
  },
  {
    kind: 'para',
    text: 'The first figure draws the register at its honest scale. Give it a slow look, because the whole chapter lives inside the gap between its two halves. The long bar is the table: slot 0 on the left, slot 49751 on the right, drawn to scale. Most of that bar carries nobody at all. The red stretch is the leading waste — 41,207 slots, every one of them below the roster’s floor, every one of them empty, waiting for keys that will never be booked. The darker band at the right end is the roster band: 8,545 slots holding all fifteen passengers. Inside the band, 15 are seated and 8,530 stand empty. Beneath the bar, the two zoom plates show what the compressed drawing cannot. One shows the register’s head cell by cell — Anaya seated at 41207, her neighbours empty. The other shows the one-read promise kept in the flesh: search of 47187 returning Kiran in a single probe.',
  },
  {
    kind: 'figure',
    caption: 'The direct-address register at scale. It is a 49,752-slot table, indexed 0 … 49751. The first 41,207 slots stand entirely empty — the leading waste below the roster’s floor. The roster band 41207 … 49751 — 8,545 slots — carries all fifteen passengers. The zoom plates show the register’s head cell by cell (Anaya at 41207, neighbours empty) and the one-read promise: search(47187) reads slot 47187 and returns Kiran in one probe. The ledger strip prices it: 49,752 slots, 15 seated, 49,737 empty — 15/49,752 ≈ 0.0003.',
    svg: ds71DirectAddressSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Seat the roster directly, then read it once',
    steps: [
      'Take the roster’s fifteen PNRs — Anaya 41207 through Omkar 49751 — and the direct-address law: slot k holds the key-k record. So the table must offer a slot to every possible key.',
      'So, size the table: the universe runs from 0 to the largest PNR, giving indices 0 … 49751 — that is 49751 + 1 = 49,752 slots, one for every key that could ever be searched, booked or asked after.',
      'Now, seat the fifteen: Anaya at 41207, Bhaskar at 41538, and so on through Omkar at 49751 — and run the desk’s question on Kiran: read slot 47187, one probe, $O(1)$, the promise kept exactly as advertised.',
      'Check the empties, because they are the price: slots 0 … 41206 — 41,207 of them — hold nothing at all (the leading waste). Inside the roster band’s 8,545 slots the fifteen passengers sit with 8,530 gaps between them. In all, 49,752 − 15 = 49,737 slots stand empty.',
      'Hence the honest ledger: fifteen passengers in a forty-nine-thousand-slot table — 15 of every 49,752 slots used, the ratio 15/49,752 ≈ 0.0003, one used slot in every ≈ 3,317 — the one-read promise bought with a table three thousand times the roster’s size.',
    ],
    answer: 'The direct-address table spans indices 0 … 49751 — 49,752 slots, of which 41,207 lead empty, 8,530 sit empty inside the roster band, and 49,737 in all stand unused; every lookup — Kiran at 47187, Omkar at 49751 — is one read, O(1) worst-case.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE PROMISE, HONESTLY PRICED',
    text: 'Direct addressing is the only structure in this book whose search, insert and delete are all O(1) worst-case. Not average. Not amortised. Worst-case. Why? Because the key itself performs the addressing, and no probe ever depends on the data’s shape. The price is storage sized by the universe, not by the roster: 49,752 slots for 15 passengers. The fill ratio is 15/49,752 ≈ 0.0003 — three passengers in every ten thousand slots. Lesson 7.3 will name this ratio properly as the load factor α = n/m, and price every promise in the chapter against it. Here it is enough to read it as the waste, written as a number. The one-read promise is real. It is also, on this key space, unaffordable.',
  },
  { kind: 'heading', text: 'The honest waste — 49,752 slots for 15 passengers' },
  {
    kind: 'para',
    text: 'Price the waste precisely, because vague discomfort is where bad engineering begins. The table must span indices 0 … 49751, so it holds 49,752 slots. Of these, the fifteen seated passengers occupy fifteen — one in every 3,317 or so — and 49,737 stand empty. Feel how big that empty stretch is. The emptiness is not uniform, and its shape teaches something. The leading waste, slots 0 … 41206, is 41,207 slots of pure vacuum. All of it sits below the roster’s smallest key, waiting for PNRs that will never be booked. The interior waste, 8,530 slots, is scattered between the passengers inside the band — the gaps between consecutive roster entries. Nothing about this is sloppiness. The waste is the direct-address law working exactly as designed. The table is sized by the key space. The key space is what it is. And the roster is fifteen records inside it.',
  },
  {
    kind: 'table',
    caption: 'The direct-address ledger, region by region. The whole key space 0 … 49751 splits into the leading waste below the roster’s floor and the roster band itself. The table is sized by the universe (49,752 slots) while the roster seats 15 — the honest waste in three lines.',
    head: ['Region of the table', 'Slots', 'Seated', 'Empty'],
    rows: [
      ['0 … 41206 — below the roster’s floor (the leading waste)', '41,207', '0', '41,207'],
      ['41207 … 49751 — the roster band', '8,545', '15', '8,530'],
      ['0 … 49751 — the whole direct-address table', '49,752', '15', '49,737'],
    ],
  },
  {
    kind: 'para',
    text: 'Fairness demands the other side of the ledger, because direct addressing is not a mistake. It is a narrow tool, magnificently suited to its niche. When the key space is small and dense, direct addressing is the correct answer, and nothing else comes close. Think of a coach’s numbered seats. Think of the days of a fixed month. Think of the cells of chapter 2’s own arrays. Those are universes where the keys and the records are nearly one-to-one, and where the “waste” is a rounding error. The waste appears only when the key space is sparse — when the keys are drawn from a vast range but only a few of them are ever filed. PNRs are exactly that: wide-range keys, fifteen filed. And so the desk faces the chapter’s real question. It is not “is direct addressing bad?” It is: **can the one-read shape be kept while the table shrinks to something the roster’s size can pay for?**',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'DIRECT ADDRESSING IS NOT WRONG — IT IS NARROW',
    text: 'Dense universes — a coach’s seats, a month’s days, an array’s own indices — direct addressing serves perfectly, and the waste is a rounding error. Sparse universes — PNRs, names, any wide-range key — it prices out of memory: 49,752 slots for 15 passengers. The exam-family trap is the twin extremes. One extreme: believing O(1) search is impossible without direct addressing’s waste. False — the hash table keeps the one-probe promise at a table size the roster pays for. The other extreme: believing the hash table improves on direct addressing in every way. Also false — the hash table’s O(1) is an average-case promise that collisions can degrade, while direct addressing’s is worst-case. The chapter’s honesty lives between the two.',
  },
  {
    kind: 'para',
    text: 'The answer to the desk’s question is the structure this chapter exists to build. Keep the array. Give up the identity between key and index. Instead of slot $k$ holding key $k$, install a small function that computes the slot from the key. Can you guess what that little machine costs? The next sentences name the price. That function is the **hash function** $h$ — the machine that maps the universe $U$ of keys into the slot set $\\{0, 1, \\ldots, m-1\\}$. The $m$ is the **table size**, chosen by the engineer, not dictated by the key space. The record with key $k$ lives at slot $h(k)$, the **hash value** of $k$. With $m = 7$ the table is seven slots, however many keys exist. The fifteen PNRs are filed by computing each one’s slot. The gain is storage — seven slots instead of 49,752. And the cost is immediate and unavoidable: two different keys can compute the same slot. That event is the **collision**, and it is not a malfunction. With fifteen keys and seven slots it is an arithmetic certainty. And the birthday census at this lesson’s end will show just how certain it is — even when the table has room to spare.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'hash function', def: 'The function h : U → {0, 1, …, m − 1} that computes a table slot from a key — the machine that lets a seven-slot table serve a 49,752-key universe. This lesson builds two: the division method and the multiplication method.' },
      { term: 'hash value', def: 'The slot h(k) a key computes to — “Kiran hashes to slot 0” means h(47187) = 0 under the division method with m = 7.' },
      { term: 'table size m', def: 'The number of slots the hash table owns — the engineer’s choice, not the key space’s dictate. The chapter’s standing tables: m = 7 for the census walks, m = 31 for the grown table of lessons 7.2 and 7.3.' },
      { term: 'hash table', def: 'The array of m slots plus the hash function that fills it — direct addressing’s shape with the identity between key and index replaced by computation. Its search promise is one probe on average, honestly priced by the load factor α = n/m.' },
      { term: 'collision', def: 'The event that two distinct keys hash to the same slot: h(k) = h(l) with k ≠ l. Certain whenever the universe exceeds the table (|U| > m), and likely far sooner than intuition expects — the birthday census prices it at 50.7% for 23 keys among 365 slots.' },
    ],
  },
  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'The chapter’s first hash function. Divide the key by the table size and keep the remainder — one machine division, and the slot is named. On the standing table m = 7: h(47187) = 47187 mod 7 = 0 — Kiran rides slot 0. The next section walks all fifteen keys through it.',
  },
]

/* Seat 7.1 — “Hash Functions: the Direct-Address Growth”. Part B: the MIDDLE
   third — the division method h(k) = k mod 7 walked key by key over the
   fifteen PNRs (A02): the engine’s census table, the chains drawn, the
   pigeonhole law stated (15 keys > 7 slots forces collisions), the chain
   census with Kiran third in slot 0’s chain as the worst-case walk (A03),
   then the good-modulus honesty (A06): the power-of-two trap witnessed —
   Anaya 41207 and Omkar 49751 both ≡ 7 under m = 16, their 8,544 gap a
   multiple of the modulus — and the prime-modulus law with 7 and 31 as the
   chapter’s honest witnesses. */

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'The division method — the seven-slot census' },
  {
    kind: 'para',
    text: 'The division method maps a key $k$ into one of $m$ slots by taking the remainder of $k$ divided by $m$: $h(k) = k \\bmod m$. The cost is a single division — one operation, whatever the key’s width. And the whole slot set is reachable. Every key from $0$ to $m-1$ hashes to itself. The key $m$ itself hashes to $0$. The keys march through the slots in order, wrapping like a clock face. You have met this wrap before. Twelve hours, and the count begins again. That marching order is the method’s honesty and its fragility at once. Honest, because the function is transparent. Given the key and the modulus, anyone can name the slot — by hand, in one line. That is exactly what the examination register means when it asks “which slot does the named key take?” Fragile, because transparent arithmetic responds to patterns in the keys. And real key spaces are nothing but patterns. The modulus-choice section at the end of this third exists entirely because of that fragility.',
  },
  {
    kind: 'para',
    text: 'Take the standing table, $m = 7$, and hash the morning census. The engine’s result deserves a slow read, because every claim the rest of the chapter makes about collisions is already fully present in it. Three slots come under triple occupation. Slot 0 holds Bhaskar 41538, Chinmay 42189 and Kiran 47187. Slot 2 holds Esha 43311, Harsh 45264 and Omkar 49751. Slot 6 holds Farid 43952, Gauri 44603 and Indrayani 45905 — three chains of three. Two slots hold pairs: slot 3 holds Divya 42640 and Jayant 46546, and slot 5 holds Anaya 41207 and Niraja 49110. And two slots hold lone keys: Mandar 48469 rides slot 1 alone, and Lalita 47828 rides slot 4 alone. Now count the colliding slots — those holding two or more keys. The census reads five of seven. Read that line twice. It is the heart of the lesson. The fifteen-passenger roster, compressed from a 49,752-slot table into seven slots, has paid for the compression with exactly this: five slots where a lookup must now decide between candidates.',
  },
  {
    kind: 'table',
    caption: 'The engine’s division census on the standing table m = 7: each slot, the keys that hash to it in chain order, and the chain length. Three chains of three, two pairs, two lone keys — the sum 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 seats the whole roster, and 5 of 7 slots collide.',
    head: ['Slot (k mod 7)', 'Keys in chain order', 'Chain length'],
    rows: [
      ['0', 'Bhaskar 41538 · Chinmay 42189 · Kiran 47187', '3'],
      ['1', 'Mandar 48469', '1'],
      ['2', 'Esha 43311 · Harsh 45264 · Omkar 49751', '3'],
      ['3', 'Divya 42640 · Jayant 46546', '2'],
      ['4', 'Lalita 47828', '1'],
      ['5', 'Anaya 41207 · Niraja 49110', '2'],
      ['6', 'Farid 43952 · Gauri 44603 · Indrayani 45905', '3'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk all fifteen keys through h(k) = k mod 7',
    steps: [
      'Take the fifteen PNRs in roster order, the modulus m = 7, and the division identity $k = 7 \\cdot q + r$ — the remainder $r$ is the slot, never the quotient $q$, never the modulus.',
      'So, the first five: Anaya $41207 = 7 \\cdot 5886 + 5$ → slot 5; Bhaskar $41538 = 7 \\cdot 5934 + 0$ → slot 0; Chinmay $42189 = 7 \\cdot 6027 + 0$ → slot 0; Divya $42640 = 7 \\cdot 6091 + 3$ → slot 3; Esha $43311 = 7 \\cdot 6187 + 2$ → slot 2.',
      'Now, the middle five: Farid $43952 = 7 \\cdot 6278 + 6$ → slot 6; Gauri $44603 = 7 \\cdot 6371 + 6$ → slot 6; Harsh $45264 = 7 \\cdot 6466 + 2$ → slot 2; Indrayani $45905 = 7 \\cdot 6557 + 6$ → slot 6; Jayant $46546 = 7 \\cdot 6649 + 3$ → slot 3.',
      'Check the last five: Kiran $47187 = 7 \\cdot 6741 + 0$ → slot 0; Lalita $47828 = 7 \\cdot 6832 + 4$ → slot 4; Mandar $48469 = 7 \\cdot 6924 + 1$ → slot 1; Niraja $49110 = 7 \\cdot 7015 + 5$ → slot 5; Omkar $49751 = 7 \\cdot 7107 + 2$ → slot 2.',
      'Hence the census, key by key: slot 0 — Bhaskar, Chinmay, Kiran; slot 2 — Esha, Harsh, Omkar; slot 6 — Farid, Gauri, Indrayani (three chains of three); slot 3 — Divya, Jayant; slot 5 — Anaya, Niraja (two pairs); slots 1 and 4 — Mandar and Lalita (lone keys); 5 of 7 slots collide, and the longest chain holds three.',
    ],
    answer: 'Fifteen keys, seven slots: slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita) — 5 of 7 slots collide.',
  },
  {
    kind: 'para',
    text: 'The census deserves its picture, because a table of remainders hides what a drawing makes obvious: the census is lopsided, by the design of no one. Slot 1 and slot 4 stand nearly idle — one passenger each. Slot 0, slot 2 and slot 6 each carry three. The pairs sit between. Nothing chose this distribution. Fifteen remainders mod 7 landed where the arithmetic put them. No dealer stacked this deck. The remainders dealt themselves. The figure also names the walk the census forces. A search for Mandar reads slot 1 and stops — one probe, the hash table’s promise kept. A search for Kiran reads slot 0, walks past Bhaskar, walks past Chinmay, and only then finds her passenger: third in the chain, three probes — the worst-case walk this census owns.',
  },
  {
    kind: 'figure',
    caption: 'The division census drawn: seven slot columns under h(k) = k mod 7, each hanging its chain — slot 0 (Bhaskar 41538, Chinmay 42189, Kiran 47187), slot 2 (Esha 43311, Harsh 45264, Omkar 49751) and slot 6 (Farid 43952, Gauri 44603, Indrayani 45905) in red as the chains of three; slots 3 and 5 in amber as the pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 in emerald as the lone keys (Mandar; Lalita). Each column names its head key’s division identity. Kiran’s node is ringed as third in slot 0’s chain — the worst-case walk, 3 probes — and the strip recites the census: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15, 5 of 7 slots colliding, the pigeonhole floor ⌈15/7⌉ = 3 met exactly.',
    svg: ds71DivisionCensusSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The division hash and the two searches it stands between',
    lines: [
      { code: 'DIVISION-HASH(k, m)', note: 'the whole function — nothing but a remainder' },
      { code: '  return k mod m', note: 'on the roster: 47187 mod 7 = 0 — Kiran’s slot, named in one division' },
      { code: 'DIRECT-SEARCH(T, k)', note: 'the direct-address register, for contrast' },
      { code: '  return T[k]', note: 'one read, O(1) worst-case — priced by the 49,752-slot waste' },
      { code: 'HASHED-SEARCH(T, k)', note: 'the hashed register, honestly' },
      { code: '  j = DIVISION-HASH(k, m)', note: 'the slot the function computes' },
      { code: '  return CHAIN-WALK(T[j], k)', note: 'walk slot j’s chain until the key or the chain’s end — the collision’s bill, lesson 7.2’s whole subject' },
    ],
    note: 'One division against one read: the hash trades the direct-address table’s size for the chain walk the census drew. The direct search never walks but always pays 49,752 slots; the hashed search pays 7 slots and walks exactly as far as its chain runs — one probe for Mandar, three for Kiran.',
  },
  {
    kind: 'para',
    text: 'Say the structural fact out loud, because the census is about to look like bad luck and it is nothing of the kind. Fifteen keys were hashed into seven slots. Even a perfect spread — the fairest possible dealing — would put at least $\\lceil 15/7 \\rceil = 3$ keys in some slot. Why? With fifteen keys and seven slots, some slot must receive a third key, because seven slots holding at most two keys each could hold at most fourteen. This is the pigeonhole principle, and it applies to the census with cold indifference. Fifteen pigeons, seven holes: one hole must take three. The arithmetic did not merely allow the chains of three. It demanded at least one of them — and the division method’s remainders obliged three times over. So five of seven slots collide, not because mod 7 is a poor function, but because compression without collision is arithmetically impossible whenever the universe exceeds the table.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PIGEONHOLE LAW — collisions are structural, not accidental',
    text: 'A hash function h maps the universe U into the slot set {0, 1, …, m − 1}. Whenever the universe is larger than the table — |U| > m, which is the entire point of hashing — at least two keys of U must share a hash value. Remember this: no function from a larger set into a smaller set can be one-to-one. Collisions therefore cannot be designed away. They can only be made rare (a good function), made cheap (a good resolution discipline, lesson 7.2), or made impossible by refusing to compress (direct addressing, and its 49,752 slots). On the roster: |U| = 49,752 against m = 7, and the pigeonhole floor ⌈15/7⌉ = 3 is not merely met but tripled — three separate slots hold chains of three.',
  },
  {
    kind: 'para',
    text: 'The census’s worst case deserves its own honest paragraph, because the hash table’s average-case promise is only credible when its worst case is written down. The longest chain the census owns holds three keys, and Kiran 47187 rides slot 0 third in that chain. A search for Kiran examines Bhaskar’s node, then Chinmay’s, then hers — three probes, and the hash table’s one-probe promise broken honestly open. Worse is possible in principle. Nothing in the arithmetic forbids all fifteen keys from landing in a single slot — a chain of fifteen, a search cost of $O(n)$, the whole table degenerated into chapter 2’s unsorted array with extra steps. The division method on this roster did not do that, and a well-chosen function makes it unlikely. But unlikely is not never. The table must live with that fact. And the discipline that handles the inevitable collision — separate chaining and open addressing — is lesson 7.2’s subject. This lesson’s remaining work is the function itself. What makes a hash function good? And how do you choose the modulus that a division method lives or dies by?',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE WORST CASE, NAMED — a chain of all fifteen',
    text: 'The engine’s census puts three keys at most in a slot. But the pigeonhole law permits all fifteen in one. A search would then walk the whole roster, O(n), and the hash table would be an unsorted array wearing a function as a badge. The average-case promise — the one-probe lookup — is a statement about good functions on typical keys. It is never a guarantee about every key set. The examination register’s honest framing: direct addressing guarantees O(1) worst-case and pays in storage; the hash table averages O(1) and pays in the discipline that resolves the collisions the pigeonhole law guarantees. Both prices are real. Neither is hidden.',
  },
  { kind: 'heading', text: 'Choosing the modulus — the good-modulus honesty' },
  {
    kind: 'para',
    text: 'The division method has exactly one knob — the modulus $m$ — and the knob turns out to matter more than a first look suggests. The trap is the convenient-looking power of two. Round numbers look so friendly. Looks can fool the desk. Suppose the desk, seduced by round binary numbers, chose $m = 16 = 2^4$. The remainder after dividing by a power of two is just the key’s lowest bits: $k \\bmod 16$ reads off the last four bits of $k$ and discards everything else. And every bit the PNR carries above those last few vanishes from the hash entirely. The leading digits go — the 41 of Anaya’s key and the 49 of Omkar’s. Everything that distinguishes one block of bookings from another goes too. The desk would have built a machine that files fifteen keys by a handful of low bits while ignoring thousands of high ones. And patterned key sets — the kind real systems issue, where whole ranges of keys share their endings — would pile into the same few slots by construction.',
  },
  {
    kind: 'para',
    text: 'Witness the trap on the roster’s own two ends. Under $m = 16$: Anaya’s $41207 = 16 \\cdot 2575 + 7$ — slot 7. Omkar’s $49751 = 16 \\cdot 3109 + 7$ — slot 7 again. The roster’s smallest and largest PNRs, 8,544 apart at the two ends of the register, land in the same slot. Two extremes, one slot. And the arithmetic says exactly why: $49751 - 41207 = 8544 = 534 \\cdot 16$ — their gap is a whole number of moduli, invisible to the remainder. Under the honest modulus $m = 7$ the same two keys land apart — Anaya in slot 5, Omkar in slot 2 — because 7 does not divide the roster’s natural spacings evenly. Here is the entire art of the modulus in one example. A modulus that shares factors with the key patterns collapses keys together. A modulus that shares none spreads them as far as remainders can.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price the power-of-two trap on the roster’s two ends',
    steps: [
      'Take the trap modulus $m = 16 = 2^4$ and the roster’s extremes: Anaya 41207, the smallest PNR, and Omkar 49751, the largest.',
      'So, hash both: $41207 = 16 \\cdot 2575 + 7$ → slot 7; and $49751 = 16 \\cdot 3109 + 7$ → slot 7 — the two ends of the register collide.',
      'Now, explain the collision structurally: $49751 - 41207 = 8544 = 534 \\cdot 16$ — the gap between the keys is an exact multiple of the modulus, so the two keys are arithmetic twins under mod 16, and any two keys differing by a multiple of 16 must collide by construction.',
      'Check what was lost: the hash of $k \\bmod 16$ sees only the key’s last four bits — the leading digits 41… and 49… that name the booking blocks contributed nothing; under the honest $m = 7$, by contrast, Anaya hashes to slot 5 and Omkar to slot 2, apart, because 7 shares no factor with the roster’s spacing.',
      'Hence the register’s law: choose a prime not close to a power of two, so that no pattern of key spacing — the blocks, runs and round numbers real key spaces are full of — aligns with the modulus and collapses into one slot.',
    ],
    answer: 'Under m = 16: Anaya 41207 and Omkar 49751 both hash to slot 7, because their difference 8,544 = 534 × 16 is an exact multiple of the modulus and only the keys’ last four bits survive the hash. The good modulus is a prime not close to a power of two — 7 keeps the two ends apart, in slots 5 and 2.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE GOOD-MODULUS LAW',
    text: 'For the division method h(k) = k mod m, prefer a prime m not close to an exact power of two. A power-of-two modulus keeps only the key’s lowest bits — $h(k) = k \\bmod 2^p$ is just the last p bits of k — so the leading digits of a wide key vanish and keys differing by multiples of the modulus collide by construction. A prime away from the powers of two shares factors with no round-number pattern, letting every part of the key’s arithmetic contribute to the slot. The register’s witnesses: 7 and 31 — small primes the chapter can walk on paper. In five-year-old words: the modulus is the number you count by. If you count by a power of two, you only ever look at the key’s last few bits — the big digits stay invisible, and keys that live far apart land together. If you count by a prime far from the powers of two, every part of the key helps pick the slot, and far-apart keys stay apart.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes belong to the law, because an examination will probe both. Read them slowly. They are small, but they carry weight. First, the chapter’s own witnesses sit one below powers of two — $7 = 2^3 - 1$ and $31 = 2^5 - 1$ — which is precisely the neighbourhood the register’s law warns about at practice scale. Why are they chosen here? Because fifteen keys need a table small enough to draw every chain of. And the low-bit collapse needs key patterns aligned to the modulus to bite — which this roster’s scattered PNRs do not supply. At practice scale — thousands of keys, patterns everywhere — the register’s advice is the prime well away from every power of two. Second, the modulus is also the table size, so it cannot be chosen for bit-hygiene alone. It must suit the load the table carries — a trade lesson 7.3 prices properly as the load factor $\\alpha = n/m$. The division method’s honest summary: a beautiful, cheap, transparent function — whose one knob must be turned with the key patterns in one hand and the load arithmetic in the other.',
  },
  {
    kind: 'equation',
    latex: '3 + 3 + 3 + 2 + 2 + 1 + 1 = 15, \\qquad 5/7 \\text{ slots collide}, \\qquad \\lceil 15/7 \\rceil = 3',
    note: 'The division census in one line: three chains of three, two pairs, two lone keys — all fifteen seated on the seven-slot table; five of seven slots collide, and the pigeonhole floor — at least one slot holding ⌈15/7⌉ = 3 keys — is met exactly, three times over.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'modulus m', def: 'The division method’s single knob and the table’s size: h(k) = k mod m. The good choice is a prime not close to a power of two; the chapter walks m = 7 and m = 31.' },
      { term: 'the low-bits law', def: 'The power-of-two trap: $k \\bmod 2^p$ is exactly the lowest p bits of k — the key’s leading digits vanish from the hash. Witness: Anaya 41207 and Omkar 49751 both ≡ 7 under m = 16, their 8,544 gap a multiple of the modulus.' },
      { term: 'prime modulus', def: 'A modulus sharing no factor with round-number key patterns, so every part of the key’s arithmetic can reach the slot — the register’s standing advice for the division method.' },
      { term: 'chain', def: 'The keys sharing a slot, kept in a linked list — the census’s three chains of three (slots 0, 2 and 6), two pairs (slots 3 and 5) and two lone keys (slots 1 and 4). Building and walking chains is lesson 7.2’s subject.' },
      { term: 'the worst-case walk', def: 'The longest chain a census owns: here 3 probes deep — Kiran 47187, third in slot 0’s chain behind Bhaskar and Chinmay. The average-case promise is priced against this honestly, never hidden by it.' },
    ],
  },
]

/* Seat 7.1 — “Hash Functions: the Direct-Address Growth”. Part C: the LAST
   third — the multiplication method named honestly with its golden-ratio
   constant A ≈ 0.618 and the light advance-walk (A04), the birthday census
   computed (A05: 23 people, 365 days, 50.7% — the engine 1 − ∏(1 − i/365) =
   0.5073), the GATE S4 lens (A07: hash-function identification and the
   modulus-choice trap), the doorstep to 7.2’s resolution disciplines, the
   quiz (pinned key [0, 1, 0, 3, 4]) and the exercises (6 questions across
   L1/L2/L3) — plus the two SOLUTION builders: ds71BirthdaySvg() (the
   birthday curve with the 23-person 50.7% point marked) and
   ds71MultiplicationSvg() (the multiplication method plate: the two-step
   pipeline and the five-key fractional parade). */

/* ------------------------------------------------------------------ */
/* THE BIRTHDAY CURVE (solution figure) — the shared-birthday          */
/* probability 1 − ∏(1 − i/365) drawn against the head count,        */
/* n = 0 … 60. The 50% gridline runs amber-dashed; the curve crosses   */
/* it at 23 people — the marked point 0.5073, the 50.7% census (A05).  */
/* The strip names the pair census: 253 pairs, each a 1-in-365 shot,   */
/* the expected matching pairs 253/365 ≈ 0.69.                          */
/* ------------------------------------------------------------------ */
function ds71BirthdaySvg(): string {
  const W = 1000
  const H = 470
  const px0 = 100
  const px1 = 940
  const py0 = 380
  const py1 = 90
  const xOf = (n: number) => px0 + (n / 60) * (px1 - px0)
  const yOf = (p: number) => py0 - p * (py0 - py1)

  let grid = ''
  const levels = [0.25, 0.5, 0.75, 1]
  levels.forEach((lv) => {
    grid +=
      '<line x1="' + px0 + '" y1="' + yOf(lv).toFixed(1) + '" x2="' + px1 + '" y2="' + yOf(lv).toFixed(1) + '" stroke="' + (lv === 0.5 ? '#d97706' : '#e2e8f0') + '" stroke-width="1"' + (lv === 0.5 ? ' stroke-dasharray="6 4"' : '') + '/>' +
      '<text x="' + (px0 - 10) + '" y="' + (yOf(lv) + 4).toFixed(1) + '" text-anchor="end" font-size="12" fill="#64748b">' + Math.round(lv * 100) + '%</text>'
  })
  grid += '<text x="' + (px0 - 10) + '" y="' + (py0 + 4) + '" text-anchor="end" font-size="12" fill="#64748b">0%</text>'

  let ticks = ''
  for (let n = 0; n <= 60; n += 10) {
    ticks +=
      '<line x1="' + xOf(n).toFixed(1) + '" y1="' + py0 + '" x2="' + xOf(n).toFixed(1) + '" y2="' + (py0 + 6) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + xOf(n).toFixed(1) + '" y="' + (py0 + 24) + '" text-anchor="middle" font-size="12" fill="#64748b">' + n + '</text>'
  }

  let pts = ''
  let q = 1
  for (let n = 0; n <= 60; n++) {
    if (n > 0) q *= 1 - (n - 1) / 365
    pts += (n === 0 ? 'M' : 'L') + xOf(n).toFixed(1) + ' ' + yOf(1 - q).toFixed(1)
  }

  const markX = xOf(23)
  const markY = yOf(0.5073)
  const mark =
    '<line x1="' + markX.toFixed(1) + '" y1="' + markY.toFixed(1) + '" x2="' + markX.toFixed(1) + '" y2="' + py0 + '" stroke="#7c3aed" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<line x1="' + markX.toFixed(1) + '" y1="' + markY.toFixed(1) + '" x2="' + px0 + '" y2="' + markY.toFixed(1) + '" stroke="#7c3aed" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<circle cx="' + markX.toFixed(1) + '" cy="' + markY.toFixed(1) + '" r="5.5" fill="#7c3aed"/>' +
    '<text x="' + (markX + 14).toFixed(1) + '" y="' + (markY - 8).toFixed(1) + '" font-size="13" font-weight="700" fill="#7c3aed">23 people — 50.7%</text>' +
    '<text x="' + markX.toFixed(1) + '" y="' + (py0 + 42) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n = 23</text>'

  const strip =
    '<rect x="16" y="418" width="968" height="44" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="438" font-size="12" fill="#1e293b">The census: 23 people make 253 pairs — each pair a 1-in-365 chance — so the expected matching pairs are 253/365 ≈ 0.69,</text>' +
    '<text x="32" y="456" font-size="12" fill="#334155">and yet the probability of at least one match already stands at 0.5073 — the pairs, not the people, do the counting.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The birthday curve: the probability that some two people in a room share a birthday, plotted against the head count from 0 to 60 people. The curve rises steeply and crosses the dashed amber 50 percent gridline at 23 people, where the marked point reads 50.7 percent — the engine value 1 minus the product of 1 minus i over 365 equals 0.5073. The strip notes that 23 people make 253 pairs, each pair a 1-in-365 chance, with expected matching pairs 253 over 365, about 0.69." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The birthday curve — the collision promise, computed</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The probability of a shared birthday against the head count: the crossing arrives at 23 people — long before the room is a tenth full.</text>' +
    '<line x1="' + px0 + '" y1="' + py1 + '" x2="' + px0 + '" y2="' + py0 + '" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<line x1="' + px0 + '" y1="' + py0 + '" x2="' + px1 + '" y2="' + py0 + '" stroke="#94a3b8" stroke-width="1.5"/>' +
    grid +
    '<path d="' + pts + '" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    ticks +
    mark +
    '<text transform="rotate(-90 40 235)" x="40" y="235" text-anchor="middle" font-size="12" fill="#64748b">probability of a shared birthday</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE MULTIPLICATION METHOD PLATE (solution figure) — the two-step     */
/* pipeline (key k → ×A ≈ 0.618 → product kA → keep the fractional     */
/* part → ×m, floor → slot 0 … m − 1) above the light walk: the unit    */
/* interval with the five consecutive keys’ fractional parts           */
/* 0.618, 0.236, 0.854, 0.472, 0.090 marked, each with its m = 7       */
/* slot chip (4, 1, 5, 3, 0). The strip states the advance law (A04).  */
/* ------------------------------------------------------------------ */
function ds71MultiplicationSvg(): string {
  const W = 1060
  const H = 430

  const box = (x: number, w: number, label: string): string =>
    '<rect x="' + x + '" y="92" width="' + w + '" height="44" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + w / 2) + '" y="118" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">' + label + '</text>'
  const arrow = (x1: number, x2: number): string =>
    '<line x1="' + x1 + '" y1="114" x2="' + (x2 - 7) + '" y2="114" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<polygon points="' + x2 + ',114 ' + (x2 - 8) + ',110 ' + (x2 - 8) + ',118" fill="#94a3b8"/>'

  const pipeline =
    '<text x="40" y="76" font-size="12.5" font-weight="700" fill="#1e293b">the two steps — multiply, then keep the fraction</text>' +
    box(40, 110, 'key k') +
    arrow(150, 196) +
    box(196, 140, 'product kA') +
    arrow(336, 382) +
    box(382, 210, 'fractional part of kA, in 0 … 1') +
    arrow(592, 660) +
    box(660, 170, 'slot 0 … m − 1') +
    '<text x="173" y="156" text-anchor="middle" font-size="12" fill="#334155">× A ≈ 0.618</text>' +
    '<text x="359" y="156" text-anchor="middle" font-size="12" fill="#334155">keep what stands right of the decimal point</text>' +
    '<text x="626" y="156" text-anchor="middle" font-size="12" fill="#334155">× m, then floor</text>' +
    '<text x="40" y="176" font-size="12" fill="#64748b">the constant is the golden-ratio neighbour — irrational, so the fractional parts never repeat their parade.</text>'

  const A = 0.618
  const fracs: number[] = []
  let f = 0
  for (let j = 1; j <= 5; j++) {
    f += A
    if (f >= 1) f -= 1
    fracs.push(f)
  }
  const ix0 = 90
  const iw = 900
  const xFrac = (v: number) => ix0 + v * iw

  let interval =
    '<rect x="' + ix0 + '" y="240" width="' + iw + '" height="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  const marks = [0, 0.25, 0.5, 0.75, 1]
  marks.forEach((mv) => {
    interval +=
      '<line x1="' + xFrac(mv).toFixed(1) + '" y1="240" x2="' + xFrac(mv).toFixed(1) + '" y2="252" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + xFrac(mv).toFixed(1) + '" y="268" text-anchor="middle" font-size="12" fill="#64748b">' + mv + '</text>'
  })

  let parade =
    '<text x="40" y="212" font-size="12.5" font-weight="700" fill="#1e293b">the light walk — five consecutive keys under A ≈ 0.618</text>'
  fracs.forEach((fv, j) => {
    const x = xFrac(fv)
    const slot = Math.floor(7 * fv)
    const chip = 'slot ' + slot
    const chipW = 14 + chip.length * 7
    parade +=
      '<text x="' + x.toFixed(1) + '" y="232" text-anchor="middle" font-size="12" fill="#64748b">key k + ' + (j + 1) + '</text>' +
      '<circle cx="' + x.toFixed(1) + '" cy="244" r="5.5" fill="#2563eb"/>' +
      '<text x="' + x.toFixed(1) + '" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + fv.toFixed(3) + '</text>' +
      '<rect x="' + (x - chipW / 2).toFixed(1) + '" y="302" width="' + chipW + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + x.toFixed(1) + '" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + chip + '</text>'
  })

  const strip =
    '<rect x="16" y="344" width="1028" height="68" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="368" font-size="13" font-weight="700" fill="#1e293b">THE ADVANCE LAW — each +1 in the key adds A ≈ 0.618 to the product, so the fractional part advances and wraps: 0.618, 0.236, 0.854, 0.472, 0.090</text>' +
    '<text x="32" y="388" font-size="12" fill="#334155">five consecutive keys visit five distant neighbourhoods of the unit interval — scaled by m = 7 and floored: slots 4, 1, 5, 3, 0 — neighbours never share</text>' +
    '<text x="32" y="406" font-size="12" fill="#64748b">A ≈ 0.618 — the golden-ratio neighbour — is irrational: the parade never repeats, and no power of two can trap it</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The multiplication method plate: a pipeline of four boxes — the key k, multiplied by the constant A of about 0.618, giving the product kA; keeping the fractional part, a value between 0 and 1; then scaling by m and flooring to a slot from 0 to m minus 1. Below, the light walk: the unit interval from 0 to 1 with the five consecutive keys’ fractional parts marked — 0.618, 0.236, 0.854, 0.472 and 0.090 — each carrying its slot chip 4, 1, 5, 3 and 0 under m equal to 7. The strip states the advance law: each plus one in the key advances the fractional part by 0.618, wrapping past one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The multiplication method — hash by the fractional multiply</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">h(k) = ⌊m · (kA mod 1)⌋ with A ≈ 0.618: multiply, keep what stands right of the decimal point, scale by m, floor.</text>' +
    pipeline +
    parade +
    interval +
    strip +
    '</svg>'
  )
}

export const blocks71c: Block[] = [
  { kind: 'heading', text: 'The multiplication method — hash by the fractional multiply' },
  {
    kind: 'para',
    text: 'The division method has a partner, and the register asks for it by name. The **multiplication method** operates in two steps. First, multiply the key $k$ by a constant $A$ with $0 < A < 1$, and keep only the **fractional part** of the product — the part that stands right of the decimal point, $kA - \\lfloor kA \\rfloor$. Second, scale that fraction by the table size and floor: the slot is $h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor$. The constant the register pins is $A \\approx 0.618$ — the **golden-ratio neighbour**, the irrational $(\\sqrt{5} - 1)/2$ that Knuth suggested as likely to work reasonably well, carried here at exactly the two digits the honest register prints. And the register’s discipline holds for this method as for every other. Named honestly. Walked lightly. No digit invented beyond the pin.',
  },
  {
    kind: 'formula',
    name: 'The multiplication method',
    latex: 'h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor, \\qquad 0 < A < 1, \\;\\; A \\approx 0.618',
    note: 'Multiply the key by A ≈ 0.618 — the golden-ratio neighbour — keep what stands right of the decimal point, scale by m, floor. The constant is irrational, so consecutive keys’ fractional parts never repeat their parade; the whole key’s arithmetic, not its low bits alone, reaches the slot.',
  },
  {
    kind: 'para',
    text: 'The method’s whole genius lives in the fractional part, and one law explains it. Take any key $k$ and watch what happens to key $k+1$: the product grows by exactly $A \\approx 0.618$. So the fractional part advances by 0.618, and it wraps past 1 whenever the sum crosses it. Five consecutive keys therefore ride the fractions $0.618$, then $0.236$ (which is $1.236 - 1$), then $0.854$, then $0.472$, then $0.090$ — five keys visiting five distant neighbourhoods of the unit interval in five strides. Neighbours, yet never companions. That is the scatter at work. And because $A$ is irrational, the march never repeats. No whole number of strides ever returns the fraction to where it started. So the keys’ slots cannot fall into the aligned ruts that patterned key sets dig into a power-of-two modulus. The multiply has mixed every bit of the key before any modulus is taken — precisely the property the division method has to buy with a prime.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The light walk — five consecutive keys through the fractional multiply',
    steps: [
      'Take the method’s law and the register’s constant: $h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor$ with $A \\approx 0.618$ and $m = 7$, the chapter’s standing table.',
      'So, watch the advance: each $+1$ in the key adds exactly 0.618 to the product, so the fractional parts of five consecutive keys run $0.618$, then $0.236$ (after $1.236$ wraps past 1), then $0.854$, then $0.472$, then $0.090$ — each step one addition and, when needed, one wrap.',
      'Now, scale by $m = 7$ and floor: $7 \\times 0.618 = 4.326$ → slot 4; $7 \\times 0.236 = 1.652$ → slot 1; $7 \\times 0.854 = 5.978$ → slot 5; $7 \\times 0.472 = 3.304$ → slot 3; $7 \\times 0.090 = 0.630$ → slot 0.',
      'Check the scatter: five consecutive keys, five distinct slots — 4, 1, 5, 3, 0 — no two neighbours sharing, and the parade cannot cycle because $A$ is irrational: an irrational stride around a unit circle never returns to its starting point.',
      'Hence the walk stays light, and honestly so. This lesson prints the method’s law — the advance, the wrap, the scatter — but no named PNR’s fractional part, because that extraction needs more digits of $A$ than the register’s honest 0.618 carries. The discipline of the walk, not the digits, is the lesson.',
    ],
    answer: 'Under A ≈ 0.618 and m = 7, five consecutive keys ride the fractional parts 0.618, 0.236, 0.854, 0.472, 0.090 and land in slots 4, 1, 5, 3, 0 — five keys, five distinct slots, the parade never repeating because the stride is irrational.',
  },
  {
    kind: 'para',
    text: 'Set the two methods side by side, and their division of labour appears. The division method is one machine operation, transparent to the point of drawing on paper — and utterly dependent on the modulus, which must be a prime away from the powers of two so the key’s patterns cannot align with it. The multiplication method is one multiply and one shift, opaque in the best sense — the fractional part is not something the eye can predict — and indifferent to the modulus. That is why practice runs it with $m$ a power of two, and lets the multiply do the mixing first. Neither method escapes the pigeonhole law. Both compress a 49,752-key universe into seven slots, and both therefore guarantee collisions. What a good function buys is not the absence of collisions but their scatter — keys spread so that no slot’s chain grows long by design. So how likely is a collision, even when the table has room to spare? That is the question the register answers with a birthday party.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'TWO METHODS, ONE JOB',
    text: 'The two methods share one job. Both the division method and the multiplication method compress the universe into m slots — the pigeonhole law binds them equally, and both leave resolution to lesson 7.2’s disciplines. The division method: one division, transparent, prime modulus required. The multiplication method: one multiply and one shift, opaque, any modulus served. The examination register asks identification both ways — given h and a named key, name the slot. And the identification never needs more than the walk this lesson ran: the key, the modulus (or the constant), the slot.',
  },
  { kind: 'heading', text: 'The birthday census — the collision promise computed' },
  {
    kind: 'para',
    text: 'The pigeonhole law says a collision is certain when the keys outnumber the slots — the fifteen-into-seven census witnessed that. But the register’s deeper question is about the room where the table is not full. How likely is a collision when there is space to spare? The classical form of the question is the birthday room. How many people must stand in a room before two of them share a birthday — of 365 possible days, all equally likely? Intuition says about half the days, so about 183 people. Most people guess there. The arithmetic says otherwise, and it says it with a product. The engine’s answer is pinned: **23 people, at 50.7%** — a shared birthday more likely than not, before the room is a tenth full. And hashing is the same arithmetic wearing a railway coat. People are keys. Birthdays are slots. And the census prices the collision promise on any table with room to spare.',
  },
  {
    kind: 'derivation',
    title: 'Why 23 people cross one-half',
    statement: 'Twenty-three people in a room of 365 possible birthdays: the probability that some two share a birthday is the engine’s 0.5073 — more likely than not. The walk is a product, not a sum.',
    steps: [
      {
        label: 'Seat the room one person at a time',
        formula: 'P(\\text{no match}) = \\prod_{i=1}^{n-1}\\left(1 - \\frac{i}{365}\\right)',
        explanation: 'The first person takes any day freely. Person i must avoid the i days already taken. She contributes the factor (365 − i)/365, that is 1 − i/365. No one collides only if every factor holds at once.',
      },
      {
        label: 'Count the factors for 23 people',
        formula: 'n - 1 = 22 \\text{ factors}',
        explanation: 'Twenty-three people contribute twenty-two avoid-factors — the first person contributes none, because no day is taken when she arrives. The last factor is 343/365 ≈ 0.9397, the twenty-second person avoiding twenty-two days.',
      },
      {
        label: 'Watch the product fall',
        formula: '\\prod_{i=1}^{22}\\left(1 - \\frac{i}{365}\\right) \\approx 0.4927',
        explanation: 'Each factor is close to one — the very first is 364/365 ≈ 0.9973 — but there are twenty-two of them, and they multiply. By the twenty-third person the no-match probability has fallen below one-half, to 0.4927.',
      },
      {
        label: 'Take the complement',
        formula: '1 - 0.4927 = 0.5073',
        explanation: 'The match probability is everything the no-match product is not. One-half has been crossed, at exactly twenty-three people — the 50.7% census, the engine’s pinned value.',
      },
    ],
    result: 'At 23 people the shared-birthday probability stands at 0.5073 — 50.7% — and hashing inherits the arithmetic whole: keys into slots collide by the same product, with 365 replaced by the table’s m.',
  },
  {
    kind: 'para',
    text: 'Why does the crossing arrive so absurdly early? Because the room does not count people. It counts pairs. That one switch changes everything. Twenty-three people make $23 \\times 22 / 2 = 253$ pairs, and every pair is, independently, a 1-in-365 shot at matching. The expected number of matching pairs is therefore $253/365 \\approx 0.69$ — under one. And yet the probability of at least one match is already past one-half. Why? Because the count is lumpy. Just under half of all such rooms — the product says 0.4927 of them — hold no matching pair at all. The rest hold one or two or three. And the split lands exactly at the coin flip. The pair census is the quadratic in disguise: double the people and the pairs nearly quadruple. And the collision promise climbs the curve the figure draws — past one-half at 23, and steeply onward from there.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Read the birthday census as the hash forecast',
    steps: [
      'Take the engine’s census at face value: 23 people, 365 possible birthdays, a shared birthday at 0.5073 — more likely than not.',
      'So, translate to hashing: people are keys, birthdays are slots — 23 keys hashed into a 365-slot table collide with probability 0.5073, by the same product with 365 standing in for m.',
      'Now, read the lesson’s own registers against it: the seven-slot census had no need of probability — fifteen keys into seven slots are forced to collide by the pigeonhole law, chains of three and all; and the grown thirty-one-slot table lesson 7.3 prices rides this same curve, fifteen keys still colliding far more often than a sparse intuition expects.',
      'Check the size of the surprise: the naive reading — half the days, half the chance — asks for 183 people; the product crosses at 23, sixteen times fewer, because what multiplies is the pair census 253, which grows as the square of the head count.',
      'Hence the chapter’s posture: the collision is not a design failure to apologise for but a promise the arithmetic makes — 50.7% at twenty-three among three hundred sixty-five — and living with that promise is precisely lesson 7.2’s subject.',
    ],
    answer: '23 keys into 365 slots collide at 50.7% — the engine’s 1 − ∏(1 − i/365) = 0.5073 over the 22 factors; the naive 183-people reading misses the quadratic pair census (253 pairs), which crosses one-half at 23, sixteen times fewer.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE PAIRS, NOT THE PEOPLE',
    text: 'The birthday census is quadratic arithmetic wearing a party hat. n people make n(n − 1)/2 pairs — 23 people make 253 — and each pair is a 1-in-365 shot. The room is only 23/365 ≈ 6.3% full when the match becomes coin-flip likely. This is the single most counter-intuitive number in the chapter’s register. It is also the most practical. It says that a hash table with room to spare still collides early and often. And it says that the resolution disciplines of lesson 7.2 are not insurance for unlucky days — they are the table’s daily furniture.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by arithmetic, not by accident, and four families repeat. First, hash-function identification: given h and a named key, name the slot. Kiran 47187 rides slot 0 under h(k) = k mod 7. The two standing traps are the quotient (6741 is not a slot) and the modulus itself (7 is not a slot; the slots run 0 … 6). Second, the modulus-choice trap: why a prime not close to a power of two — because $k \\bmod 2^p$ keeps only the lowest p bits, witnessed by Anaya 41207 and Omkar 49751 both hashing to 7 under m = 16, their 8,544 gap an exact multiple of the modulus. Third, direct-address sizing: 49,752 slots for the 41207 … 49751 register. The off-by-one options (49,751) and the span options (8,545) are the planted errors. Fourth, the birthday census as a probability item: 23 people, 50.7%, the product over 22 factors. The neighbouring families arrive with the next seats — 7.2’s probe-sequence traces, 7.3’s load-factor arithmetic — but these four are this lesson’s, and they never leave the paper.',
  },
  {
    kind: 'para',
    text: 'The lesson opened with a promise and a price, and it closes having named both. You can now name both too. The promise: the roster found in one read. Direct addressing delivers it literally — and pays 49,752 slots. The hash function delivers it on average — and pays in collisions the birthday census has now priced. The lesson’s own ledger of what was built: the direct-address witness (one read, forty-nine thousand slots of waste); the division census (three chains of three, two pairs, two lone keys, 5 of 7 slots colliding, Kiran third in slot 0’s chain); the good-modulus law (a prime away from the powers of two, the low-bits trap witnessed on the roster’s two ends); the multiplication method (the golden-ratio constant, the advance walk); and the birthday arithmetic (23 among 365 at 50.7%). What is still missing is the furniture for living with the census. The chains this lesson drew must be built, walked, priced — and, when the table grows too full, re-seated at a larger modulus. That is lesson 7.2’s whole subject. And the census it will inherit is exactly the one this lesson leaves on the desk.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s register holds fifteen PNRs, Anaya 41207 through Omkar 49751. Suppose the desk files the register by direct addressing — slot k holds the key-k record. How large must the table be, and why?',
        options: [
          '49,752 slots — one for every possible key from 0 through 49751, the largest PNR: the table is sized by the key space, not by the roster.',
          '15 slots — one per passenger: the keys can be packed beside each other with no gaps, since only the seated records matter.',
          '8,545 slots — the span from 41207 to 49751 inclusive: the keys below the roster’s floor will never need cells.',
          '49,751 slots — indexing 1 through 49751, with the zero slot saved by starting the key space at one.',
          '7 slots — the compressed register: direct addressing is just the division method h(k) = k mod 7 in disguise, and the two cost the same.',
        ],
        answer: 0,
        explain:
          'Option 0 is the direct-address law. The key IS the index, so every possible key needs its own slot. The universe here runs from 0 through 49751, and 49751 + 1 = 49,752 slots. Of these, the census seats 15 and leaves 49,737 empty — 41,207 of them leading waste below the roster’s floor. Option 1 describes packing, which direct addressing cannot do. With slot k holding key k, there is nothing to pack. Remove the gaps, and the key is no longer the index — a search would need to find the record first. Option 2 prices the span, 49751 − 41207 + 1 = 8,545. But a span-bounded table only works when the whole universe is known to lie inside the band. A direct-address table must serve any key that might ever be searched or booked, including every key from 0 upward. The span table is really a different scheme — an offset index — not direct addressing. Option 3 is the classic off-by-one. Keys 0 … 49751 number 49,752, so dropping slot 0 saves exactly one slot of the 49,752 — a rounding error against the waste. And it leaves the key 0 homeless. Option 4 confuses the two structures of the lesson. Direct addressing runs no function at all, while the seven-slot table is the hash table — the chapter’s fix for this very waste. And it does not cost the same: it trades 49,752 slots for the collisions the census counted, 5 of 7 slots colliding.',
      },
      {
        q: 'The desk hashes the register by the division method with m = 7. Which slot does Kiran’s PNR 47187 take?',
        options: [
          'slot 7 — the modulus names the slot directly: dividing by 7 must land the key on slot 7.',
          'slot 0 — 47187 = 7 × 6741 exactly, so the remainder is 0: h(47187) = 47187 mod 7 = 0.',
          'slot 6741 — the quotient: the division method keeps how many whole sevens fit inside the key.',
          'slot 3 — Kiran is the third member of slot 0’s chain, so the chain position names her slot.',
          'slot 6 — the digit sum 4 + 7 + 1 + 8 + 7 = 27, and 27 mod 7 = 6: hash the digits, not the number.',
        ],
        answer: 1,
        explain:
          'Option 1 is the walk the lesson ran: 47187 = 7 × 6741 + 0, so the remainder — the slot — is 0. Kiran rides slot 0, third in its chain behind Bhaskar 41538 and Chinmay 42189. Option 0 is the modulus trap. The slots run 0 … 6 under m = 7 — slot 7 does not exist. A key congruent to 0 lands on slot 0, never on slot 7. Option 2 is the quotient trap, the examination register’s oldest. The quotient 6741 says how many whole sevens fit the key, and it is discarded — the remainder alone is the slot. Option 3 mistakes the chain position for the slot. Kiran’s being third in the chain is a fact about the collision discipline, not about the hash. Her slot is h(47187) = 0, and she happens to be the third key seated there. Option 4’s digit folding is a different hash family altogether — summing or folding a key’s digits is not the division method. And its arithmetic lands elsewhere: the digit sum 27 hashes to 27 mod 7 = 6, which is slot 6’s territory — Farid, Gauri and Indrayani’s chain — not Kiran’s.',
      },
      {
        q: 'The engine hashes all fifteen PNRs by h(k) = k mod 7. Which census does the seven-slot table hold?',
        options: [
          'Slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita).',
          'Fifteen distinct slots — the division method spreads the roster one key per slot, since every PNR is distinct.',
          'Every slot holds exactly two or three keys — fifteen keys over seven slots must come out nearly uniform, and the census confirms it.',
          'Slot 0 alone holds the longest chain — five keys — while every other slot holds at most two.',
          'Slots 3 and 5 hold the chains of three, and slots 0, 2 and 6 hold the pairs — the census, with the heavy chains parked on the odd slots.',
        ],
        answer: 0,
        explain:
          'Option 0 is the engine’s census, verified key by key. 41538, 42189 and 47187 all leave remainder 0. 43311, 45264 and 49751 all leave remainder 2. 43952, 44603 and 45905 all leave remainder 6 — three chains of three. 42640 and 46546 share slot 3, and 41207 and 49110 share slot 5 — two pairs. 48469 rides slot 1 and 47828 rides slot 4 alone — two lone keys. And 5 of 7 slots collide. Option 1 is impossible by the pigeonhole law: fifteen keys into seven slots cannot be all-distinct — seven slots holding at most one key each could hold seven keys, not fifteen. Option 2 is the uniform intuition, and the census refutes it. Mandar and Lalita ride their slots alone, because hashing spreads keys on average, never per slot. ⌈15/7⌉ = 3 is a floor some slot must reach, not a ceiling every slot reaches. Option 3 invents a chain of five. The longest chain the arithmetic produced is 3 — the pigeonhole floor met exactly — and it appears three times over (slots 0, 2 and 6), not once. Option 4 is the census scrambled — a symmetry preference with no arithmetic behind it. The remainders put the threes on slots 0, 2 and 6 and the pairs on 3 and 5. The census is what the arithmetic says, never what balance would prefer.',
      },
      {
        q: 'Why does the register prefer a prime modulus not close to a power of two for the division method?',
        options: [
          'A prime modulus makes the remainder cheaper to compute — primes divide evenly in binary, saving the machine work.',
          'A power-of-two modulus collides every key with its neighbours — consecutive keys always hash together under $m = 2^p$.',
          'A prime modulus guarantees no collisions — the remainder map is one-to-one whenever m is prime.',
          'A power-of-two modulus keeps only the key’s low bits — $k \\bmod 2^p$ is just the lowest p bits, so the PNR’s leading digits vanish and keys differing by a multiple of the modulus collide by construction; a prime away from the powers of two lets all the key’s arithmetic reach the slot.',
          'The prime must exceed the number of keys — with fifteen keys the modulus 7 is wrong, and 31 is the smallest honest choice.',
        ],
        answer: 3,
        explain:
          'Option 3 is the low-bits law. Dividing by $2^p$ reads off exactly the lowest p bits of the key. So every higher bit — the leading digits that name the booking blocks — vanishes from the hash. The witness is the roster’s two ends, Anaya 41207 and Omkar 49751, both ≡ 7 under m = 16, because their 8,544 gap is 534 × 16 — an exact multiple of the modulus. A prime away from the powers of two shares no factor with the round-number patterns real key sets carry, so every part of the key’s arithmetic can reach the slot. Option 0 is false economy. The division cost does not depend on the modulus’s primality — and no machine divides by primes “evenly”. The choice is about collision structure, not division speed. Option 1 states the wrong failure. Under $m = 2^p$, consecutive keys land in consecutive slots — k and k+1 hash to adjacent slots. The failure is alignment, not adjacency: keys differing by multiples of the modulus, and patterns whose endings repeat, collapse together. Option 2 demands the impossible. A one-to-one map from a 49,752-key universe into seven slots cannot exist, whatever m is — the pigeonhole law binds primes as firmly as powers of two. The prime makes collisions unpatterned, not absent. Option 4 mixes up two laws. The modulus’s primality is about the key patterns (this lesson), while the m-versus-n relation is the load-factor arithmetic of lesson 7.3. And 7 is not “wrong” for fifteen keys: the seven-slot census is walked honestly throughout, chains and all.',
      },
      {
        q: 'The birthday census: how many people make a shared birthday more likely than not, and at what probability?',
        options: [
          '183 people — half of the 365 days: with half the days taken, the match crosses one-half.',
          '365 people — one for every day of the year, so a shared birthday becomes certain: 100%.',
          '23 people — but the chance is only 23/365 ≈ 6.3%: twenty-three keys among 365 slots barely collide at all.',
          '12 people — their 66 pairs each match with probability one-half, since any two people share a birthday half the time.',
          '23 people — the engine’s product 1 − ∏(1 − i/365) over the 22 factors crosses one-half at 0.5073: 50.7%.',
        ],
        answer: 4,
        explain:
          'Option 4 is the pinned census. The no-match product over the 22 factors ∏(1 − i/365) for i = 1 … 22 falls to 0.4927 by the twenty-third person. Its complement is 1 − 0.4927 = 0.5073 — a shared birthday more likely than not at 23 people, 50.7%. Option 0 is the linear intuition — half the days, half the chance — and it is the one the census exists to refute. 183 people are far past the crossing. The naive reading misses that the room counts pairs (23 people already make 253), not people. Option 1 overshoots by a certainty that arrives absurdly late. With one person per day the match is indeed certain. But the curve crossed one-half at 23 — sixteen times fewer people than 365 — and long before the room was full. Option 2 misprices the event. 23/365 ≈ 6.3% is the chance that a single other person lands on one fixed day. The census prices “some pair among the 253 pairs matches” — a very different event, and it stands at 50.7%. Option 3 treats each pair as a coin flip. But any two people share a birthday with probability 1/365, not one-half. And twelve people make 66 pairs whose expected matches run at 66/365 ≈ 0.18 — nowhere near a likelihood, let alone a coin flip’s.',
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
            q: 'The direct-address drill. The desk files the fifteen-PNR register — Anaya 41207 through Omkar 49751 — by direct addressing. Size the table. Walk the one-read search for Kiran and for Omkar. Then price the empty ledger, region by region.',
            solution: [
              'Take the roster’s fifteen PNRs and the direct-address law: slot k holds the key-k record. So the table must offer a slot to every possible key, from 0 up to the largest PNR.',
              'So, size the table: indices run 0 … 49751 — that is 49751 + 1 = 49,752 slots, sized by the key space and not by the roster.',
              'Now, run the searches: Kiran — read slot 47187, one probe, O(1). Omkar — read slot 49751, one probe, O(1). The promise holds on every key, worst-case included.',
              'Check the empty ledger: slots 0 … 41206 — 41,207 of them, the leading waste — hold nothing. Inside the roster band 41207 … 49751 (8,545 slots) the fifteen passengers sit with 8,530 gaps around them. In all, 49,752 − 15 = 49,737 slots stand empty.',
              'Hence the ledger’s one-line honesty: 15 of 49,752 slots used — the ratio 15/49,752 ≈ 0.0003, one used slot in every ≈ 3,317 — the one-read promise bought with a table three thousand times the roster’s size.',
            ],
            answer:
              'The direct-address table spans 0 … 49751 — 49,752 slots: 15 seated, 49,737 empty (41,207 leading, 8,530 interior); Kiran at slot 47187 and Omkar at slot 49751 are each found in one read, O(1) worst-case.',
          },
          {
            q: 'The division drill. Under h(k) = k mod 7, name the slot for Kiran 47187, Mandar 48469, Lalita 47828, and the head of each chain of three — Bhaskar 41538, Esha 43311 and Farid 43952 — giving each key’s division identity.',
            solution: [
              'Take the six named keys, the modulus m = 7, and the division identity k = 7 · q + r — the remainder r is the slot. The quotient q and the modulus are never slots.',
              'So, the lone riders and Kiran: Kiran 47187 = 7 × 6741 + 0 → slot 0; Mandar 48469 = 7 × 6924 + 1 → slot 1; Lalita 47828 = 7 × 6832 + 4 → slot 4.',
              'Now, the chain heads: Bhaskar 41538 = 7 × 5934 + 0 → slot 0 (Kiran’s chain); Esha 43311 = 7 × 6187 + 2 → slot 2; Farid 43952 = 7 × 6278 + 6 → slot 6.',
              'Check each identity by multiplying back: 7 × 6741 = 47187, 7 × 6924 = 48468, 7 × 6832 = 47824, 7 × 5934 = 41538, 7 × 6187 = 43309, 7 × 6278 = 43946 — and the remainders 0, 1, 4, 0, 2, 6 fall out exactly as the slots claim.',
              'Hence the six landings — Kiran slot 0, Mandar slot 1, Lalita slot 4, Bhaskar slot 0, Esha slot 2, Farid slot 6 — each named by the key, the modulus and the remainder: exactly the GATE S4 identification family.',
            ],
            answer:
              'Kiran 47187 → slot 0 (7 × 6741 + 0); Mandar 48469 → slot 1 (7 × 6924 + 1); Lalita 47828 → slot 4 (7 × 6832 + 4); Bhaskar 41538 → slot 0 (7 × 5934 + 0); Esha 43311 → slot 2 (7 × 6187 + 2); Farid 43952 → slot 6 (7 × 6278 + 6).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The full census walk. Hash all fifteen PNRs by h(k) = k mod 7, name the census slot by slot, and verify: how many slots collide, what is the longest chain, who rides it third, and why does the pigeonhole law guarantee a chain of three before any key is hashed at all?',
            solution: [
              'Take the fifteen keys in roster order and hash each by the remainder after division by 7 — Anaya 41207 → 5, Bhaskar 41538 → 0, Chinmay 42189 → 0, Divya 42640 → 3, Esha 43311 → 2, Farid 43952 → 6, Gauri 44603 → 6, Harsh 45264 → 2, Indrayani 45905 → 6, Jayant 46546 → 3, Kiran 47187 → 0, Lalita 47828 → 4, Mandar 48469 → 1, Niraja 49110 → 5, Omkar 49751 → 2.',
              'So, the census by slot: slot 0 — Bhaskar 41538, Chinmay 42189, Kiran 47187; slot 2 — Esha 43311, Harsh 45264, Omkar 49751; slot 6 — Farid 43952, Gauri 44603, Indrayani 45905 — three chains of three; slot 3 — Divya 42640, Jayant 46546; slot 5 — Anaya 41207, Niraja 49110 — two pairs; slot 1 — Mandar 48469; slot 4 — Lalita 47828 — two lone keys.',
              'Now, verify the count: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 — every key seated. And the colliding slots are 0, 2, 3, 5 and 6 — five of seven.',
              'Check the worst-case walk: the longest chain holds 3 of the 15 keys, and Kiran 47187 rides slot 0 third in that chain — a search for Kiran examines Bhaskar, then Chinmay, then her: three probes.',
              'Hence the pigeonhole reading: fifteen keys into seven slots force some slot to hold at least ⌈15/7⌉ = 3 keys — seven slots holding at most two keys each could hold at most fourteen — so the census’s chains of three are the floor met, three times over, before any function is even chosen.',
            ],
            answer:
              'Slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita); 5 of 7 slots collide, the longest chain is 3 — Kiran third in slot 0’s, a 3-probe walk — and the pigeonhole floor ⌈15/7⌉ = 3 was guaranteed in advance.',
          },
          {
            q: 'The modulus trap, priced. The desk considers the convenient power-of-two table m = 16 instead of the prime m = 7. Hash Anaya 41207 and Omkar 49751 under both moduli, explain the collision the power of two forces, and state the register’s law with its honest footnote about this chapter’s own witnesses.',
            solution: [
              'Take the two ends of the register — Anaya 41207, the smallest PNR, and Omkar 49751, the largest — and hash both under m = 16: 41207 = 16 × 2575 + 7 → slot 7; 49751 = 16 × 3109 + 7 → slot 7 — the two ends collide.',
              'So, explain the collision: 49751 − 41207 = 8544 = 534 × 16 — the gap between the keys is an exact multiple of the modulus, and any two keys differing by a multiple of the modulus land together by construction; under m = 16 the hash sees only each key’s last four bits, and the leading digits — the 41… and the 49… that name the booking blocks — vanish entirely.',
              'Now, hash the same two under the prime m = 7: Anaya 41207 = 7 × 5886 + 5 → slot 5; Omkar 49751 = 7 × 7107 + 2 → slot 2 — the ends land apart, because 7 shares no factor with the roster’s spacing and every part of the keys’ arithmetic reaches the remainder.',
              'Check the register’s law: prefer a prime not close to an exact power of two — the power-of-two modulus keeps only the low bits, the prime keeps all the arithmetic — and the footnote: the chapter’s own witnesses, 7 = 2³ − 1 and 31 = 2⁵ − 1, sit one below powers of two, chosen small enough to walk on paper, with the law stated for practice scale.',
              'Hence the trap is priced: the power of two saves nothing that a good prime costs, and it silently files wide-apart keys together whenever their difference is a multiple of the modulus — the low-bits law witnessed on the roster’s own two ends.',
            ],
            answer:
              'Under m = 16 both Anaya 41207 and Omkar 49751 hash to slot 7 (16 × 2575 + 7 and 16 × 3109 + 7), because their difference 8,544 = 534 × 16 is a multiple of the modulus and only the last four bits survive; under m = 7 they land apart — slots 5 and 2. The register prefers a prime not close to a power of two (the chapter’s 7 and 31 are the small walking witnesses).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The birthday census, computed. Walk the room to 23 people: build the no-match product, count its factors, land on the engine’s 0.5073, and then explain — with the pair census — why the crossing arrives so early. Close by translating the census into the hash table’s forecast.',
            solution: [
              'Take the room one person at a time: the first person takes any day (365/365); person i must avoid the i days already taken, contributing the factor (365 − i)/365 — that is 1 − i/365.',
              'So, for 23 people the no-match probability is the product of the 22 factors ∏(1 − i/365) for i = 1 … 22 — each factor close to one (the first is 364/365 ≈ 0.9973, the last 343/365 ≈ 0.9397), but twenty-two of them multiply down to the engine’s 0.4927.',
              'Now, take the complement: 1 − 0.4927 = 0.5073 — the shared-birthday probability crosses one-half at 23 people: 50.7%, more likely than not.',
              'Check why so early: the 23 people make 23 × 22/2 = 253 pairs, each an independent 1-in-365 shot, so the expected matching pairs are 253/365 ≈ 0.69. And yet the probability of at least one match is already past one-half, because the count is lumpy: 0.4927 of such rooms hold no matching pair, and the rest hold one or more.',
              'Hence the forecast for hashing: people are keys, birthdays are slots — 23 keys into a 365-slot table collide at 50.7%, and the same product prices any table with room to spare: the collision is the arithmetic’s promise, and the disciplines that live with it are lesson 7.2’s subject.',
            ],
            answer:
              'The no-match product over the 22 factors ∏(1 − i/365) ≈ 0.4927, its complement 0.5073 — 23 people, 50.7%; 253 pairs with expected matches 253/365 ≈ 0.69 explain the early crossing, and the hash table inherits the same arithmetic with m in place of 365.',
            figures: [
              {
                caption:
                  'The birthday curve for this solution: the shared-birthday probability against the head count, rising steeply to cross the dashed 50% gridline at 23 people — the marked point 0.5073, the engine’s 50.7% census. The strip names the pair census: 253 pairs, each a 1-in-365 shot, expected matches 253/365 ≈ 0.69.',
                svg: ds71BirthdaySvg(),
              },
            ],
          },
          {
            q: 'The multiplication method, walked. State the method’s law with its constant, walk five consecutive keys through the fractional advance, land their slots under m = 7, and explain why the walk stays light — no named PNR’s fractional part — and why the method is indifferent to the modulus’s shape.',
            solution: [
              'Take the law: h(k) = ⌊m · (kA mod 1)⌋ with 0 < A < 1, the register pinning A ≈ 0.618 — the golden-ratio neighbour, the irrational (√5 − 1)/2 Knuth suggested, carried at exactly the two digits the register prints.',
              'So, walk the advance: each +1 in the key adds exactly 0.618 to the product, so the fractional parts of five consecutive keys run 0.618, then 0.236 (1.236 − 1), then 0.854, then 0.472, then 0.090 — one addition per step, wrapping past 1 whenever the sum crosses it.',
              'Now, scale by m = 7 and floor: 7 × 0.618 = 4.326 → slot 4; 7 × 0.236 = 1.652 → slot 1; 7 × 0.854 = 5.978 → slot 5; 7 × 0.472 = 3.304 → slot 3; 7 × 0.090 = 0.630 → slot 0 — five consecutive keys, five distinct slots.',
              'Check why the walk stays light: printing a named PNR’s fractional part — Kiran’s 47187 under A ≈ 0.618 — would need more digits of A than the register carries, since the fraction is sensitive to every digit of the constant. So the lesson walks the law (the advance, the wrap, the scatter) and invents no digits.',
              'Hence the indifference: the multiply has already mixed every bit of the key into the fractional part before any modulus is taken, so no modulus’s shape can trap the patterns the way $k \\bmod 2^p$ traps the low bits — which is why practice may run the method with m a power of two while the division method must buy a prime.',
            ],
            answer:
              'h(k) = ⌊m · (kA mod 1)⌋ with A ≈ 0.618: five consecutive keys ride the fractions 0.618, 0.236, 0.854, 0.472, 0.090 into slots 4, 1, 5, 3, 0 under m = 7 — the irrational stride never repeats, the multiply mixes all the bits, and the modulus’s shape is free.',
            figures: [
              {
                caption:
                  'The multiplication method plate for this solution: the two-step pipeline — key k, multiplied by A ≈ 0.618, fractional part kept, scaled by m and floored — above the light walk, the unit interval carrying the five consecutive keys’ fractional parts 0.618, 0.236, 0.854, 0.472 and 0.090, each with its m = 7 slot chip (4, 1, 5, 3, 0). The strip states the advance law.',
                svg: ds71MultiplicationSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson71: Lesson = {
  id: 'ds-hash-functions-direct-address',
  number: '7.1',
  title: 'Hash Functions: the Direct-Address Growth',
  concepts: [
          'The direct-address promise: the key as the index — one read, O(1)',
          'THE DIRECT-ADDRESS WITNESS: 49,752 slots for 15 passengers — the honest waste priced',
          'THE DIVISION METHOD h(k) = k mod 7 — the engine census: chains of three at slots 0/2/6, pairs at 3/5, lone keys at 1/4 — 5 of 7 collide',
          'The multiplication method named honestly (A ≈ 0.618)',
          'The good-modulus honesty: a prime not close to a power of two',
          'THE BIRTHDAY CENSUS: 23 people, 365 days — 50.7%',
  ],
  objectives: [
          'Price the direct-address promise and its waste on the 15-PNR roster',
          'Walk the division method key by key and name the slot census',
          'Name the chain census: the longest chain 3, Kiran third in slot 0',
          'Choose the honest modulus: a prime away from the powers of two',
          'Compute the birthday census at 23 people: 50.7%',
  ],
  prerequisites: ['ds-unit-6-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks71a,
    ...blocks71b,
    ...blocks71c,
  ],
}
