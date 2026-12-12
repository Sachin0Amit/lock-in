import type { Block } from '../../../src/data/library/types'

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
    text: 'Every structure so far has made the reader walk. Chapter 2’s array found a named element only by scanning; chapter 3’s linked list walked node by node; chapter 5’s binary search tree climbed $O(\\log n)$ probes to find a named key; chapter 6’s heap paid chapter 4’s serve debt honestly at $O(\\log n)$ per boarding. The number of steps always grew with the data — smaller and smaller as the structures grew cleverer, but growing all the same. This chapter, the last of the book’s second act, makes a promise no earlier chapter dared: the roster found in **one probe**, $O(1)$, no matter how many passengers the railway carries. And it prices that promise more honestly than any before it — because the one-probe read is bought, and the coin it is bought with has two faces: a compressed index that must collide, and arithmetic that says exactly how often the collisions come.',
  },
  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s booking desk — the same line the whole book has ridden. Each morning the desk holds the reservation register: every booked passenger carries a **PNR**, a Passenger Name Record number, and the PNR is the key the desk files the booking under. The morning census this lesson carries through the whole chapter holds fifteen passengers. Read them in roster order, the order the desk logs them: Anaya 41207, Bhaskar 41538, Chinmay 42189, Divya 42640, Esha 43311, Farid 43952, Gauri 44603, Harsh 45264, Indrayani 45905, Jayant 46546, Kiran 47187, Lalita 47828, Mandar 48469, Niraja 49110, Omkar 49751. Fifteen keys, 41207 through 49751 — small enough to walk on paper, wide enough to make every point the chapter needs, and honest enough that every number in this lesson is one of these fifteen or a direct arithmetic consequence of them.',
  },
  {
    kind: 'para',
    text: 'The lesson’s road runs in five stations, and it is worth naming them before travelling. First, the **direct-address promise**: chapter 2’s array used as the register itself — the key as the index, the roster found in one read, $O(1)$ at its cleanest. Second, the promise’s price: an array of 49,752 slots to seat 15 passengers — the honest waste, priced to the slot. Third, the **division method**, $h(k) = k \\bmod 7$, the register compressed into a seven-slot table — and the engine’s census of what lands where, chains of three and all. Fourth, the **multiplication method**, the division method’s partner, named honestly with its golden-ratio constant and its fractional walk. Fifth, the **birthday census**: 23 people, 365 days, a shared birthday at 50.7% — the collision promise computed, and the reason lesson 7.2’s resolution disciplines are not optional equipment but the table’s necessary furniture.',
  },
  { kind: 'heading', text: 'The direct-address promise — the roster in one read' },
  {
    kind: 'para',
    text: 'Begin with the structure that needs no new machinery at all, because the reader already owns it: chapter 2’s array. **Direct addressing** is the array with the key as the index — a table $T$ with one slot for every possible key, in which the record with key $k$ lives in slot $k$, and nothing is ever searched for because everything is addressed. The desk’s register under direct addressing is a table whose indices run over the whole **universe of keys** $U$, the set of keys that might ever be filed: here every number from 0 up to the roster’s largest PNR, $U = \\{0, 1, \\ldots, 49751\\}$. Anaya’s booking lives in slot 41207 because her PNR is 41207; Omkar’s lives in slot 49751; a key that has never been booked still owns its slot, standing empty until the day it arrives.',
  },
  {
    kind: 'para',
    text: 'Now watch the promise perform, because it is worth seeing before pricing it. The desk asks: is PNR 47187 booked, and to whom? Under direct addressing the answer is one probe — chapter 1’s complexity contract priced at its floor: read slot 47187. What comes back is Kiran’s record, and the read cost one memory access: no comparison against Anaya, no climb through a tree, no walk down a chain. Insertion is the same read run backwards — write the record into slot $k$ — and deletion clears the slot. Search, insert and delete are each $O(1)$ **worst-case**, a phrase no earlier chapter could attach to its search verb: the tree’s $O(\\log n)$ was a worst-case only when balanced, and chapter 4’s array-queue paid $O(n)$ for every serve. Direct addressing is the only structure in this book that hits the complexity contract’s floor on the worst case — and the next paragraph is where the bill arrives.',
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
    text: 'The first figure draws the register at its honest scale, and it is worth a slow look, because the whole chapter lives inside the gap between its two halves. The long bar is the table: slot 0 on the left, slot 49751 on the right, drawn to scale. The red stretch is the leading waste — 41,207 slots, every one of them below the roster’s floor, every one of them empty, waiting for keys that will never be booked. The darker band at the right end is the roster band: 8,545 slots holding all fifteen passengers, 15 seated and 8,530 standing empty even inside the band. Beneath the bar, the two zoom plates show what the compressed drawing cannot: the register’s head cell by cell — Anaya seated at 41207, her neighbours empty — and the one-read promise kept in the flesh, search of 47187 returning Kiran in a single probe.',
  },
  {
    kind: 'figure',
    caption: 'The direct-address register at scale: a 49,752-slot table indexed 0 … 49751, of which the first 41,207 slots stand entirely empty (the leading waste below the roster’s floor) and the roster band 41207 … 49751 — 8,545 slots — carries all fifteen passengers. The zoom plates show the register’s head cell by cell (Anaya at 41207, neighbours empty) and the one-read promise: search(47187) reads slot 47187 and returns Kiran in one probe. The ledger strip prices it: 49,752 slots, 15 seated, 49,737 empty — 15/49,752 ≈ 0.0003.',
    svg: ds71DirectAddressSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Seat the roster directly, then read it once',
    steps: [
      'Take the roster’s fifteen PNRs — Anaya 41207 through Omkar 49751 — and the direct-address law: slot k holds the key-k record, so the table must offer a slot to every possible key.',
      'So, size the table: the universe runs from 0 to the largest PNR, giving indices 0 … 49751 — that is 49751 + 1 = 49,752 slots, one for every key that could ever be searched, booked or asked after.',
      'Now, seat the fifteen: Anaya at 41207, Bhaskar at 41538, and so on through Omkar at 49751 — and run the desk’s question on Kiran: read slot 47187, one probe, $O(1)$, the promise kept exactly as advertised.',
      'Check the empties, because they are the price: slots 0 … 41206 — 41,207 of them — hold nothing at all (the leading waste); inside the roster band’s 8,545 slots the fifteen passengers sit with 8,530 gaps between them; in all, 49,752 − 15 = 49,737 slots stand empty.',
      'Hence the honest ledger: fifteen passengers in a forty-nine-thousand-slot table — 15 of every 49,752 slots used, the ratio 15/49,752 ≈ 0.0003, one used slot in every ≈ 3,317 — the one-read promise bought with a table three thousand times the roster’s size.',
    ],
    answer: 'The direct-address table spans indices 0 … 49751 — 49,752 slots, of which 41,207 lead empty, 8,530 sit empty inside the roster band, and 49,737 in all stand unused; every lookup — Kiran at 47187, Omkar at 49751 — is one read, O(1) worst-case.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE PROMISE, HONESTLY PRICED',
    text: 'Direct addressing is the only structure in this book whose search, insert and delete are all O(1) worst-case — not average, not amortised, worst-case — because the key itself performs the addressing and no probe ever depends on the data’s shape. The price is storage sized by the universe, not by the roster: 49,752 slots for 15 passengers, a fill ratio of 15/49,752 ≈ 0.0003 — three passengers in every ten thousand slots. Lesson 7.3 will name this ratio properly as the load factor α = n/m and price every promise in the chapter against it; here it is enough to read it as the waste, written as a number. The one-read promise is real. It is also, on this key space, unaffordable.',
  },
  { kind: 'heading', text: 'The honest waste — 49,752 slots for 15 passengers' },
  {
    kind: 'para',
    text: 'Price the waste precisely, because vague discomfort is where bad engineering begins. The table must span indices 0 … 49751, so it holds 49,752 slots. Of these, the fifteen seated passengers occupy fifteen — one in every 3,317 or so — and 49,737 stand empty. The emptiness is not uniform, and its shape teaches something: the leading waste, slots 0 … 41206, is 41,207 slots of pure vacuum, all of it below the roster’s smallest key, waiting for PNRs that will never be booked; the interior waste, 8,530 slots, is scattered between the passengers inside the band, the gaps between consecutive roster entries. Nothing about this is sloppiness. The waste is the direct-address law working exactly as designed — the table is sized by the key space, the key space is what it is, and the roster is fifteen records inside it.',
  },
  {
    kind: 'table',
    caption: 'The direct-address ledger, region by region: the whole key space 0 … 49751 split into the leading waste below the roster’s floor and the roster band itself. The table is sized by the universe (49,752 slots) while the roster seats 15 — the honest waste in three lines.',
    head: ['Region of the table', 'Slots', 'Seated', 'Empty'],
    rows: [
      ['0 … 41206 — below the roster’s floor (the leading waste)', '41,207', '0', '41,207'],
      ['41207 … 49751 — the roster band', '8,545', '15', '8,530'],
      ['0 … 49751 — the whole direct-address table', '49,752', '15', '49,737'],
    ],
  },
  {
    kind: 'para',
    text: 'Fairness demands the other side of the ledger, because direct addressing is not a mistake — it is a narrow tool magnificently suited to its niche. When the key space is small and dense, direct addressing is the correct answer and nothing else comes close: a coach’s numbered seats, the days of a fixed month, the cells of chapter 2’s own arrays — universes where the keys and the records are nearly one-to-one, where the “waste” is a rounding error. The waste appears only when the key space is sparse: when the keys are drawn from a vast range but only a few of them are ever filed. PNRs are exactly that — wide-range keys, fifteen filed. And so the desk faces the chapter’s real question, and it is not “is direct addressing bad?” It is: **can the one-read shape be kept while the table shrinks to something the roster’s size can pay for?**',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'DIRECT ADDRESSING IS NOT WRONG — IT IS NARROW',
    text: 'Dense universes (a coach’s seats, a month’s days, an array’s own indices) direct addressing serves perfectly, and the waste is a rounding error. Sparse universes (PNRs, names, any wide-range key) it prices out of memory: 49,752 slots for 15 passengers. The exam-family trap is the twin extremes — believing O(1) search is impossible without direct addressing’s waste (false: the hash table keeps the one-probe promise at a table size the roster pays for), or believing the hash table improves on direct addressing in every way (false: the hash table’s O(1) is an average-case promise that collisions can degrade, while direct addressing’s is worst-case). The chapter’s honesty lives between the two.',
  },
  {
    kind: 'para',
    text: 'The answer to the desk’s question is the structure this chapter exists to build. Keep the array; give up the identity between key and index. Instead of slot $k$ holding key $k$, install a small function that computes the slot from the key: the **hash function** $h$, which maps the universe $U$ of keys into the slot set $\\{0, 1, \\ldots, m-1\\}$, where $m$ — the **table size** — is chosen by the engineer, not dictated by the key space. The record with key $k$ lives at slot $h(k)$, the **hash value** of $k$. With $m = 7$ the table is seven slots however many keys exist; the fifteen PNRs are filed by computing each one’s slot. The gain is storage — seven slots instead of 49,752 — and the cost is immediate and unavoidable: two different keys can compute the same slot. That event is the **collision**, and it is not a malfunction. With fifteen keys and seven slots it is an arithmetic certainty, and the birthday census at this lesson’s end will show just how certain it is even when the table has room to spare.',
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
    note: 'The chapter’s first hash function: the remainder of the key divided by the table size — one machine division, and the slot is named. On the standing table m = 7: h(47187) = 47187 mod 7 = 0 — Kiran rides slot 0. The next section walks all fifteen keys through it.',
  },
]
