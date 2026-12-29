import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 7 "Hash Tables" (the O(1)-honest chapter: the
 * roster found in one probe; whole-chapter 4-of-4: CS RUN 62, 2026-12-12,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds7.txt 35
 * witnesses ALL GREEN before any prose — OUR OWN hash simulators on the PNR
 * roster; four seats authored against COMMON_SPEC + seat specs on the SAME
 * railway world. Seat 7.1 walks the hash functions (the direct-address
 * promise and its 49,752-slot waste; the division census on m = 7 with the
 * chains of three; the multiplication method; the birthday census 23 at
 * 50.7%); 7.2 the collision disciplines (separate chaining on the seven-slot
 * table; THE OPEN-ADDRESSING REFUSAL — the eighth key probes forever; the
 * linear probe ledger on m = 31 averaging 2.0 with Omkar's 5-probe bill and
 * the primary cluster of 6; double hashing averaging 1.53); 7.3 the
 * load-factor arithmetic (α = 15/31 ≈ 0.48; the probe-cost bound 1/(1 − α)
 * ≈ 1.94; the chaining bill 1 + α; REHASHING 7 → 31 with the honest
 * slot-25 census; the amortized growth law); 7.R the unit review. Quiz keys
 * pairwise distinct, banked-disjoint near-permutations against the
 * 222-tuple ledger. The palette is the DLD slate scheme — the library-wide
 * standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.11 'Hash Tables', the banked
 * extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba
 * Valley Railway world (the PNR roster) replaces the books' examples
 * throughout.
 */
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


const lesson71: Lesson = {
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
/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part A: the
   four builders — ds72ChainingSvg() (the seven-slot table with the chains
   drawn as linked lists, Kiran’s worst walk highlighted),
   ds72ProbeLedgerSvg() (the m = 31 probe ledger — linear against double,
   hop by hop, the two averages named), ds72ClusterSvg() (solution — the
   6-cluster drawn with Omkar’s five-probe walk over it) and
   ds72RefusalSvg() (solution — the eighth key probing forever on the full
   seven-slot ring) — plus the FIRST third of the lesson: the collision’s
   two answers named, SEPARATE CHAINING on the seven-slot table (pin B01:
   the worst search walks the chain of 3, the average 1 + α at α = 15/7 ≈
   2.14 — the over-full census tolerated honestly) and THE OPEN-ADDRESSING
   REFUSAL (pin B02: the seventh insert fills the table, the eighth probes
   forever — open addressing demands α < 1). */

/* ------------------------------------------------------------------ */
/* THE CHAINED SEVEN-SLOT TABLE — every slot owns a linked chain       */
/* threaded from its cell (the chapter 3 pointer craft). Slot 0 owns    */
/* Bhaskar → Chinmay → Kiran, slot 2 owns Esha → Harsh → Omkar, slot 6  */
/* owns Farid → Gauri → Indrayani; slots 3 and 5 own pairs, slots 1 and */
/* 4 own lone keys. Kiran’s node is amber — the worst search’s third    */
/* read — and the right panel carries the over-full register:          */
/* α = 15/7 ≈ 2.14, the average 1 + α ≈ 3.14, five of seven slots      */
/* colliding, chaining tolerating α > 1.                               */
/* ------------------------------------------------------------------ */
function ds72ChainingSvg(): string {
  const W = 1000
  const H = 660
  const rows: { slot: number; nodes: string[] }[] = [
    { slot: 0, nodes: ['Bhaskar 41538', 'Chinmay 42189', 'Kiran 47187'] },
    { slot: 1, nodes: ['Mandar 48469'] },
    { slot: 2, nodes: ['Esha 43311', 'Harsh 45264', 'Omkar 49751'] },
    { slot: 3, nodes: ['Divya 42640', 'Jayant 46546'] },
    { slot: 4, nodes: ['Lalita 47828'] },
    { slot: 5, nodes: ['Anaya 41207', 'Niraja 49110'] },
    { slot: 6, nodes: ['Farid 43952', 'Gauri 44603', 'Indrayani 45905'] },
  ]
  const nodeW = 124
  const nodeH = 30
  const slotW = 80
  const rowH = 62

  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'

  let strip = ''
  for (const r of rows) {
    const y0 = 84 + r.slot * rowH
    const long = r.nodes.length === 3
    strip +=
      '<rect x="24" y="' + y0 + '" width="' + slotW + '" height="32" rx="5" fill="#e2e8f0" stroke="' + (long ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (long ? 1.8 : 1.1) + '"/>' +
      '<text x="' + (24 + slotW / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">slot ' + r.slot + '</text>'
    strip += arrow(24 + slotW + 4, 124 - 3, y0 + 16, long ? '#d97706' : '#64748b')
    for (let j = 0; j < r.nodes.length; j++) {
      const x = 124 + j * 138
      const isKiran = r.slot === 0 && j === 2
      strip +=
        '<rect x="' + x + '" y="' + (y0 + 1) + '" width="' + nodeW + '" height="' + nodeH + '" rx="5" fill="' + (isKiran ? '#d97706' : '#e2e8f0') + '" stroke="' + (isKiran ? '#d97706' : '#94a3b8') + '" stroke-width="' + (isKiran ? 1.8 : 1.1) + '"/>' +
        '<text x="' + (x + nodeW / 2) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" font-weight="' + (isKiran ? '700' : '400') + '" fill="' + (isKiran ? '#ffffff' : '#1e293b') + '">' + r.nodes[j] + '</text>'
      if (j < r.nodes.length - 1) strip += arrow(x + nodeW + 3, x + 138 - 3, y0 + 16, long ? '#d97706' : '#64748b')
    }
    const lastRight = 124 + (r.nodes.length - 1) * 138 + nodeW
    strip += '<text x="' + (lastRight + 12) + '" y="' + (y0 + 21) + '" font-size="13" fill="#64748b">∅</text>'
  }

  const census = [
    'slot 0 · length 3 · Bhaskar, Chinmay, Kiran',
    'slot 1 · length 1 · Mandar alone',
    'slot 2 · length 3 · Esha, Harsh, Omkar',
    'slot 3 · length 2 · Divya, Jayant',
    'slot 4 · length 1 · Lalita alone',
    'slot 5 · length 2 · Anaya, Niraja',
    'slot 6 · length 3 · Farid, Gauri, Indrayani',
  ]
  let panel =
    '<rect x="560" y="84" width="424" height="404" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="110" font-size="13" font-weight="700" fill="#1e293b">THE CHAIN CENSUS — 15 PASSENGERS, 7 SLOTS</text>'
  for (let s = 0; s < 7; s++) {
    panel += '<text x="576" y="' + (134 + s * 22) + '" font-size="12" fill="#334155">' + census[s] + '</text>'
  }
  panel +=
    '<line x1="576" y1="290" x2="968" y2="290" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="314" font-size="13" font-weight="700" fill="#d97706">THE OVER-FULL REGISTER</text>' +
    '<text x="576" y="338" font-size="12" fill="#334155">α = n/m = 15/7 ≈ 2.14 — over-full, and legal</text>' +
    '<text x="576" y="360" font-size="12.5" font-weight="700" fill="#1e293b">the average search walks 1 + α ≈ 3.14</text>' +
    '<text x="576" y="382" font-size="12" fill="#334155">the worst search: the chain of 3 — Kiran, third at slot 0</text>' +
    '<text x="576" y="404" font-size="12" font-weight="700" fill="#059669">chaining tolerates α > 1 — the chains live outside</text>' +
    '<text x="576" y="426" font-size="12" fill="#334155">5 of 7 slots collide; slots 1 and 4 hold lone keys</text>' +
    '<text x="576" y="448" font-size="12" fill="#334155">insert: one write at the head — no walk at all</text>'

  const box = (x: number, w: number, title: string, detail: string): string =>
    '<rect x="' + x + '" y="508" width="' + w + '" height="48" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + 14) + '" y="528" font-size="12.5" font-weight="700" fill="#1e293b">' + title + '</text>' +
    '<text x="' + (x + 14) + '" y="546" font-size="12" fill="#64748b">' + detail + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The seven-slot chained hash table: each slot owns a linked chain threaded from its cell — slot 0 holds Bhaskar, Chinmay and Kiran; slot 2 holds Esha, Harsh and Omkar; slot 6 holds Farid, Gauri and Indrayani; slots 3 and 5 hold pairs; slots 1 and 4 hold lone keys — with Kiran highlighted as the worst search’s third node read, and the census panel naming five of seven slots colliding at α = 15/7 ≈ 2.14 with the average bill 1 + α ≈ 3.14." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The seven-slot chained table — h(k) = k mod 7, fifteen passengers</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Every slot owns a linked chain; the three chains of three set the worst walk at 3 nodes — Kiran, third at slot 0.</text>' +
    strip +
    panel +
    box(24, 296, 'THE HASH — one arithmetic', 'h(k) = k mod 7, computed once') +
    box(336, 300, 'THE WALK — the chain, node by node', 'Kiran’s worst: 3 node reads') +
    box(652, 332, 'THE BILL — 1 + α at α = 15/7', 'the average ≈ 3.14 · the worst 4') +
    arrow(322, 334, 532, '#64748b') +
    arrow(638, 650, 532, '#64748b') +
    '<text x="24" y="590" font-size="12" fill="#334155">Insertion hangs the newcomer at the chain’s head — one write, no walk; deletion unlinks the node and the chain closes around the gap.</text>' +
    '<text x="24" y="612" font-size="12" fill="#334155">Every slot owns at least one passenger — the table is fully used at α = 2.14, which no probed table could be.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE m = 31 PROBE LEDGER — the fifteen passengers in arrival order,  */
/* the linear walk (home + i) mod 31 hop by hop against the double     */
/* walk with its own step h₂(k) = 1 + (k mod 30); probe chips in blue   */
/* (linear) and emerald (double); Omkar’s five-probe wrap in warning   */
/* red; the two censuses named below — 30 probes, average 2.0,         */
/* against 23 probes, average ≈ 1.53.                                  */
/* ------------------------------------------------------------------ */
function ds72ProbeLedgerSvg(): string {
  const W = 1000
  const H = 720
  const names = [
    'Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh',
    'Indrayani', 'Jayant', 'Kiran', 'Lalita', 'Mandar', 'Niraja', 'Omkar',
  ]
  const pnrs = [
    41207, 41538, 42189, 42640, 43311, 43952, 44603, 45264,
    45905, 46546, 47187, 47828, 48469, 49110, 49751,
  ]
  const linWalk: number[][] = [
    [8], [29], [29, 30], [15], [4], [25], [25, 26], [4, 5],
    [25, 26, 27], [15, 16], [5, 6], [26, 27, 28], [16, 17], [6, 7], [27, 28, 29, 30, 0],
  ]
  const dblWalk: number[][] = [
    [8], [29], [29, 8, 18], [15], [4], [25], [25, 18, 11], [4, 29, 23],
    [25, 0], [15, 1], [5], [26], [16], [6], [27],
  ]
  const steps = [18, 19, 10, 11, 22, 3, 24, 25, 6, 17, 28, 9, 20, 1, 12]

  const chip = (cx: number, cy: number, label: string, fill: string): string => {
    const w = Math.max(30, label.length * 6.4 + 16)
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 9) + '" width="' + w + '" height="18" rx="9" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
  }

  let body = ''
  for (let i = 0; i < 15; i++) {
    const y = 118 + i * 34
    const linText = linWalk[i].join(' → ')
    const dblText = dblWalk[i].join(' → ')
    const linColor = linWalk[i].length === 5 ? '#dc2626' : '#1e293b'
    const linBold = linWalk[i].length >= 3
    const dblBold = dblWalk[i].length >= 3
    body +=
      '<text x="20" y="' + y + '" font-size="12.5" font-weight="700" fill="#1e293b">' + names[i] + ' ' + pnrs[i] + '</text>' +
      '<text x="176" y="' + y + '" font-size="12" fill="#64748b">' + linWalk[i][0] + '</text>' +
      '<text x="216" y="' + y + '" font-size="12" font-weight="' + (linBold ? '700' : '400') + '" fill="' + linColor + '">' + linText + '</text>' +
      chip(468, y - 4, String(linWalk[i].length), '#2563eb') +
      '<text x="546" y="' + y + '" font-size="12" font-weight="' + (dblBold ? '700' : '400') + '" fill="#1e293b">' + dblText + '</text>' +
      '<text x="846" y="' + y + '" font-size="12" fill="#64748b">step ' + steps[i] + '</text>' +
      chip(936, y - 4, String(dblWalk[i].length), '#059669')
    if (i < 14) body += '<line x1="16" y1="' + (y + 11) + '" x2="984" y2="' + (y + 11) + '" stroke="#e2e8f0" stroke-width="1"/>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The m = 31 probe ledger: the fifteen passengers in arrival order, each row showing the linear probing walk hop by hop beside the double hashing walk with its own step — linear probing pays 30 probes for an average of 2.0 with Omkar’s five-probe wrap past the table edge, double hashing pays 23 probes for an average of about 1.53 with no passenger paying more than three." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The m = 31 probe ledger — linear against double, hop by hop</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The same fifteen passengers in arrival order: the linear walk steps +1 with wrap, the double walk steps by h₂(k) = 1 + (k mod 30).</text>' +
    '<text x="20" y="78" font-size="12" font-weight="700" fill="#64748b">PASSENGER</text>' +
    '<text x="176" y="78" font-size="12" font-weight="700" fill="#64748b">HOME</text>' +
    '<text x="216" y="78" font-size="12" font-weight="700" fill="#2563eb">THE LINEAR WALK · (home + i) mod 31</text>' +
    '<text x="468" y="78" font-size="12" font-weight="700" fill="#2563eb">P</text>' +
    '<text x="546" y="78" font-size="12" font-weight="700" fill="#059669">THE DOUBLE WALK · home, then + h₂(k)</text>' +
    '<text x="846" y="78" font-size="12" font-weight="700" fill="#059669">STEP h₂</text>' +
    '<text x="936" y="78" font-size="12" font-weight="700" fill="#059669">P</text>' +
    '<line x1="502" y1="66" x2="502" y2="612" stroke="#94a3b8" stroke-width="1"/>' +
    body +
    '<rect x="24" y="632" width="462" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="656" font-size="13" font-weight="700" fill="#2563eb">THE LINEAR CENSUS — 30 probes over 15 inserts</text>' +
    '<text x="40" y="678" font-size="12" fill="#334155">the average 2.0 · Omkar pays 5 of the 30 — the 6-cluster’s bill</text>' +
    '<rect x="514" y="632" width="462" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="530" y="656" font-size="13" font-weight="700" fill="#059669">THE DOUBLE CENSUS — 23 probes over 15 inserts</text>' +
    '<text x="530" y="678" font-size="12" fill="#334155">the average ≈ 1.53 · no passenger pays more than 3</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE PRIMARY CLUSTER (solution figure) — the linear table of 31      */
/* cells after the fifteen inserts: the occupied run of six at slots   */
/* 25 through 30 outlined in warning red, Omkar’s five-probe walk      */
/* drawn as amber badges over cells 27, 28, 29, 30 and 0 with the      */
/* dashed wrap arc past the table’s edge, and the run census           */
/* 1 · 5 · 3 · 6 named below.                                          */
/* ------------------------------------------------------------------ */
function ds72ClusterSvg(): string {
  const W = 1000
  const H = 440
  const cw = 30.9
  const stripY = 130
  const cellH = 46
  const who: string[] = [
    'Omkar', '', '', '', 'Esha', 'Harsh', 'Kiran', 'Niraja', 'Anaya', '',
    '', '', '', '', '', 'Divya', 'Jayant', 'Mandar', '', '',
    '', '', '', '', 'Farid', 'Gauri', 'Indrayani', 'Lalita', 'Bhaskar', 'Chinmay', '',
  ]

  let cells = ''
  for (let i = 0; i < 31; i++) {
    const x = 20 + i * cw
    const occ = who[i] !== ''
    cells +=
      '<rect x="' + x + '" y="' + stripY + '" width="' + (cw - 0.8) + '" height="' + cellH + '" fill="' + (occ ? '#2563eb' : '#e2e8f0') + '" stroke="' + (occ ? '#334155' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (x + cw / 2) + '" y="' + (stripY + 29) + '" text-anchor="middle" font-size="12" font-weight="' + (occ ? '700' : '400') + '" fill="' + (occ ? '#ffffff' : '#64748b') + '">' + i + '</text>'
  }

  const badge = (slot: number, num: number): string => {
    const cx = 20 + slot * cw + cw / 2
    return '<circle cx="' + cx + '" cy="100" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
      '<text x="' + cx + '" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'
  }
  let walk = ''
  for (let k = 0; k < 5; k++) walk += badge([27, 28, 29, 30, 0][k], k + 1)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The primary cluster: the linear-probed table of thirty-one slots after the fifteen inserts, with the six consecutive occupied cells at slots 25 through 30 outlined in red, Omkar’s five-probe walk drawn as amber badges over cells 27, 28, 29, 30 and 0 with a dashed wrap arc past the table’s edge, and the run census of 1, 5, 3 and 6 named below." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The primary cluster — the linear table after the fifteen inserts</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The longest run of consecutive occupied cells runs six — slots 25 through 30; Omkar’s five-probe walk is that cluster’s bill.</text>' +
    '<path d="M 962 88 Q 500 44 36 88" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/>' +
    '<polygon points="34,88 46,82 44,94" fill="#d97706"/>' +
    '<text x="500" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">the wrap — (27 + 4) mod 31 = 0</text>' +
    walk +
    cells +
    '<rect x="789" y="126.5" width="192.4" height="53" rx="6" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="20" y="212" font-size="13" font-weight="700" fill="#1e293b">THE RUN CENSUS — 1 · 5 · 3 · 6 · the longest run 6, engine-verified</text>' +
    '<text x="20" y="236" font-size="12" fill="#334155">slot 0 — Omkar alone: the wrapped landing, a run of 1</text>' +
    '<text x="20" y="258" font-size="12" fill="#334155">slots 4 – 8 — Esha · Harsh · Kiran · Niraja · Anaya: a run of 5</text>' +
    '<text x="20" y="280" font-size="12" fill="#334155">slots 15 – 17 — Divya · Jayant · Mandar: a run of 3</text>' +
    '<text x="20" y="302" font-size="12" font-weight="700" fill="#dc2626">slots 25 – 30 — Farid · Gauri · Indrayani · Lalita · Bhaskar · Chinmay: the 6-cluster</text>' +
    '<rect x="20" y="320" width="964" height="100" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="346" font-size="13" font-weight="700" fill="#1e293b">THE MECHANISM — why runs grow</text>' +
    '<text x="36" y="368" font-size="12" fill="#334155">An empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m.</text>' +
    '<text x="36" y="390" font-size="12" fill="#334155">Runs absorb homes and grow faster than their share — Omkar’s home 27 sits inside the 6-cluster.</text>' +
    '<text x="36" y="412" font-size="12" font-weight="700" fill="#059669">At α = 0.48 the table is half full — the disease is geometry, not fullness.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE REFUSAL (solution figure) — the full seven-slot table drawn     */
/* as a ring: Harsh 45264, the eighth arrival, walks his home slot 2   */
/* through every occupied cell clockwise — probe badges 1 to 7 — and  */
/* the dashed arc begins the second lap: no empty cell ever appears.  */
/* The side panel carries the fill ledger and the refusal census.     */
/* ------------------------------------------------------------------ */
function ds72RefusalSvg(): string {
  const W = 1000
  const H = 640
  const cx = 260
  const cy = 340
  const r = 148
  const cellNames = ['Bhaskar', 'Chinmay', 'Esha', 'Divya', 'Gauri', 'Anaya', 'Farid']
  const polar = (slot: number, rb: number): [number, number] => {
    const idx = (slot - 2 + 7) % 7
    const th = ((-90 + idx * (360 / 7)) * Math.PI) / 180
    return [cx + rb * Math.cos(th), cy + rb * Math.sin(th)]
  }
  const walkOrder = [2, 3, 4, 5, 6, 0, 1]

  let ring = ''
  for (const s of walkOrder) {
    const [px, py] = polar(s, r)
    const home = s === 2
    ring +=
      '<rect x="' + (px - 48) + '" y="' + (py - 19) + '" width="96" height="38" rx="6" fill="#e2e8f0" stroke="' + (home ? '#dc2626' : '#64748b') + '" stroke-width="' + (home ? 2 : 1.2) + '"/>' +
      '<text x="' + px + '" y="' + (py - 4) + '" text-anchor="middle" font-size="12" fill="#64748b">slot ' + s + '</text>' +
      '<text x="' + px + '" y="' + (py + 13) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (home ? '#dc2626' : '#1e293b') + '">' + cellNames[s] + '</text>'
  }

  for (let k = 0; k < 6; k++) {
    const a = walkOrder[k]
    const b = walkOrder[k + 1]
    const [ax, ay] = polar(a, r)
    const [bx, by] = polar(b, r)
    const dx = bx - ax
    const dy = by - ay
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const sx = ax + ux * 52
    const sy = ay + uy * 52
    const ex = bx - ux * 58
    const ey = by - uy * 58
    const nx = -uy
    const ny = ux
    ring +=
      '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="#2563eb" stroke-width="1.8"/>' +
      '<polygon points="' + ex + ',' + ey + ' ' + (ex - ux * 9 + nx * 4) + ',' + (ey - uy * 9 + ny * 4) + ' ' + (ex - ux * 9 - nx * 4) + ',' + (ey - uy * 9 - ny * 4) + '" fill="#2563eb"/>'
  }

  for (let k = 0; k < 7; k++) {
    const [bx, by] = polar(walkOrder[k], 192)
    ring +=
      '<circle cx="' + bx + '" cy="' + by + '" r="10.5" fill="#e2e8f0" stroke="' + (k === 0 ? '#dc2626' : '#2563eb') + '" stroke-width="2"/>' +
      '<text x="' + bx + '" y="' + (by + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (k + 1) + '</text>'
  }

  const [arcX1, arcY1] = polar(1, 215)
  const [arcX2, arcY2] = polar(2, 215)
  const dashed =
    '<path d="M ' + arcX1 + ' ' + arcY1 + ' A 215 215 0 0 1 ' + arcX2 + ' ' + arcY2 + '" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>' +
    '<text x="156" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">the lap repeats — probe 8, 9, 10 …</text>'

  const fillLedger = [
    'Anaya · home 5 · walk 5 · 1 probe',
    'Bhaskar · home 0 · walk 0 · 1 probe',
    'Chinmay · home 0 · walk 0 → 1 · 2 probes',
    'Divya · home 3 · walk 3 · 1 probe',
    'Esha · home 2 · walk 2 · 1 probe',
    'Farid · home 6 · walk 6 · 1 probe',
    'Gauri · home 6 · walk 6 → 0 → 1 → 2 → 3 → 4 · 6 probes',
  ]
  let panel =
    '<rect x="560" y="84" width="424" height="470" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="110" font-size="13" font-weight="700" fill="#1e293b">THE FILL LEDGER — HOW THE TABLE BECAME FULL</text>'
  for (let i = 0; i < 7; i++) {
    panel += '<text x="576" y="' + (134 + i * 24) + '" font-size="12" fill="#334155">' + fillLedger[i] + '</text>'
  }
  panel +=
    '<text x="576" y="298" font-size="12" font-weight="700" fill="#d97706">the seventh insert fills the last empty cell — α = 7/7 = 1</text>' +
    '<line x1="576" y1="318" x2="968" y2="318" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="342" font-size="13" font-weight="700" fill="#dc2626">THE REFUSAL — OPEN ADDRESSING DEMANDS α &lt; 1</text>' +
    '<text x="576" y="366" font-size="12" fill="#334155">the eighth insert demands an empty cell that does not exist</text>' +
    '<text x="576" y="388" font-size="12" fill="#334155">15 &gt; 7 — the discipline is impossible, not merely slow</text>' +
    '<text x="576" y="410" font-size="12" fill="#334155">the unguarded loop walks the table forever</text>' +
    '<text x="576" y="432" font-size="12" fill="#334155">the honest exit: grow the table — 7 → 31 (lesson 7.3)</text>' +
    '<text x="576" y="454" font-size="12" font-weight="700" fill="#059669">a chained table would simply have lengthened a chain</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The open-addressing refusal: the seven-slot table drawn as a ring with all seven cells occupied — Bhaskar at slot 0, Chinmay at 1, Esha at 2, Divya at 3, Gauri at 4, Anaya at 5, Farid at 6 — and Harsh’s walk drawn clockwise from his home slot 2 through every occupied cell with probe badges one to seven and a dashed arc beginning the second lap, beside the fill ledger of the seven inserts and the refusal that open addressing demands a load factor below one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The open-addressing refusal — the eighth key probes forever</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Seven passengers fill the seven-slot table at the seventh insert; Harsh 45264, the eighth, walks every cell and starts the lap again.</text>' +
    ring +
    dashed +
    '<text x="' + cx + '" y="322" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Harsh 45264</text>' +
    '<text x="' + cx + '" y="344" text-anchor="middle" font-size="12" fill="#64748b">home h(k) = 45264 mod 7 = 2</text>' +
    '<text x="' + cx + '" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">7 probes per lap · no empty cell</text>' +
    panel +
    '<text x="24" y="596" font-size="12" fill="#334155">Every cell is occupied — the walk can only repeat: the refusal is arithmetic, not a routing problem.</text>' +
    '<text x="24" y="616" font-size="12" fill="#334155">The guard i &lt; m is what an honest implementation refuses without.</text>' +
    '</svg>'
  )
}

export const blocks72a: Block[] = [
  { kind: 'heading', text: 'The collision’s two answers — share the slot, or walk the table' },

  {
    kind: 'para',
    text: 'Lesson 7.1 ended with an honest worry. The division hash h(k) = k mod 7 seated the Amba Valley Railway’s fifteen waitlisted passengers at a seven-slot table. Then the census was blunt. Five of the seven slots collided. Can you guess where the crowds fell? Slots 0, 2 and 6 each owned a crowd of three. Slot 0 held Bhaskar, Chinmay and Kiran. Slot 2 held Esha, Harsh and Omkar. Slot 6 held Farid, Gauri and Indrayani. Slots 3 and 5 owned a pair each. Only Mandar’s slot 1 and Lalita’s slot 4 held a single passenger apiece. And this is not bad luck. It is arithmetic. The birthday census explained why. Twenty-three people among three hundred sixty-five days already share a birthday at 50.7%. And hashing fifteen keys into seven slots is the same arithmetic, with worse odds. So a collision is a promise. It will happen. This lesson is the desk’s answer to that promise. Two answers are coming. Both are honest.',
  },

  {
    kind: 'para',
    text: 'How many families of answer are there? Exactly two, and every hash table ever built picks one of them. The first is **separate chaining** — let the slot keep a little list. Picture a tea-stall line at one counter. Colliding passengers do not fight for the cell. They queue inside it, as a linked chain hung from the slot itself, and a search walks that chain node by node. The second is **open addressing** — throw the lists away entirely. Every passenger lives in the table itself, at most one passenger per cell. A collision launches a walk — the **probe sequence**, the ordered cells a key visits one after another. The walk steps from cell to cell until it finds a free one. The two families price the one-probe promise differently. They tolerate different load factors. They fail in different ways too. The whole lesson is the pricing of that difference, on one fixed roster of fifteen passengers. Keep both pictures in mind — the queue and the walk. The rest of the lesson walks through both.',
  },

  {
    kind: 'para',
    text: 'The register demands witnesses, so here is the plan. First the chained seven-slot table, drawn and walked. We will meet its worst search. We will meet its honest average. We will meet the over-full census that chaining quietly tolerates. Then the refusal: the same fifteen passengers attempt open addressing on the same seven slots, and the table itself says no. Then the grown table, m = 31, where open addressing becomes possible. The two probing disciplines — linear and double — run their censuses hop by hop. And the clustering disease is named right where it appears. And one word rules every count this lesson prints: the **probe**. One probe is one cell read — one look inside one cell. It is this chapter’s unit of cost, and the complexity contract of chapter 1 rides underneath every count. Keep your probe counter in hand. We will need it.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'separate chaining', def: 'The rule where each slot owns a linked chain of all the keys that hash to it. An insert hangs the newcomer at the chain’s head. A search walks the chain node by node. And the slot itself holds only a pointer.' },
      { term: 'open addressing', def: 'The rule where all keys live inside the table itself — at most one key per cell. A collision launches a probe sequence through the table. It demands α < 1, because a full table has nowhere left to walk.' },
      { term: 'probe', def: 'One cell read: one look inside a single table cell during a search or an insert. The probe is this chapter’s unit of cost — every census in this lesson counts probes.' },
      { term: 'probe sequence', def: 'The ordered cells a key visits under open addressing: h(k, 0) first — the home — then h(k, 1), h(k, 2), …, the walk fixed by the discipline. Linear probing steps one cell right per hop; double hashing steps by h₂(k) per hop.' },
      { term: 'home slot', def: 'The first cell of a key’s probe sequence — h(k), the division hash’s verdict before any walking begins. A key never changes its home. The discipline decides the rest of the walk.' },
      { term: 'primary clustering', def: 'The disease of linear probing. Runs of consecutive occupied cells grow, because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. Long runs absorb more homes, so they grow faster than their share.' },
      { term: 'secondary clustering', def: 'The milder disease of quadratic probing. Two keys sharing a home share the whole walk, because the initial probe fixes the entire sequence. The immediate neighbourhood is scattered, but the walkers from one home travel together.' },
      { term: 'double hashing', def: 'The probing discipline that hashes twice. h₁(k) fixes the home, and the second hash h₂(k) = 1 + (k mod (m − 1)) fixes the step. So each key walks its own arithmetic progression around the table.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two disciplines, stated once',
    text: 'Separate chaining: T[h(k)] owns a chain, every key with hash j lives in slot j’s chain, and the table holds n keys in m slots for any load factor α = n/m whatsoever. Open addressing: T[j] holds at most one key, and the keys with h(k) = j walk the probe sequence h(k, 0), h(k, 1), h(k, 2), … until a free cell appears — which demands that a free cell exist, that is, α < 1. Everything else in this lesson is the honest pricing of that one structural difference: where does the colliding passenger live? In five-year-old words: chaining lets every slot hang a little train of nodes behind it, so any crowd fits, however big. Open addressing seats one passenger per cell, so a free cell must always exist — α < 1 — or the walk has nowhere to end. Underneath everything sits one question: where does the colliding passenger live?',
  },

  { kind: 'heading', text: 'Separate chaining — every slot owns a linked chain' },

  {
    kind: 'para',
    text: 'Return to the seven-slot table of lesson 7.1. Chaining changes nothing about the hashing. It changes everything about the seating. The division hash still computes h(k) = k mod 7 for every PNR. Anaya 41207 hashes to slot 5. Bhaskar 41538 hashes to slot 0. And so on down the roster. What changes is the cell itself. Under chaining, a slot does not hold a passenger. It holds a pointer — the head of a linked chain, the same pointer craft chapter 3 built for the railway’s passenger lists. The three passengers whose hash says slot 0 do not fight over one berth. Each owns a node. The nodes are threaded into a chain that hangs from slot 0. And the insert is the cheapest verb in the chapter. Compute the hash. Hang the newcomer at the chain’s head. One write, no walk, and no collision handling at all — because the collision has nowhere left to happen. That is the whole insert. Really.',
  },

  {
    kind: 'para',
    text: 'The census, then, is lesson 7.1’s census read through new eyes. Slot 0 owns the chain Bhaskar → Chinmay → Kiran. Slot 2 owns Esha → Harsh → Omkar. Slot 6 owns Farid → Gauri → Indrayani. Slot 3 owns the pair Divya → Jayant. Slot 5 owns the pair Anaya → Niraja. And slots 1 and 4 own Mandar and Lalita alone. Every slot owns at least one passenger — the table is fully used. Five of the seven slots own more than one. From slot 0 to slot 6 the chains hold 3, 1, 3, 2, 1, 2 and 3 nodes. The figure draws all seven chains exactly as the engine computed them, null tails and all. Count the nodes if you like. The figure never lies.',
  },

  {
    kind: 'figure',
    caption: 'The seven-slot chained table: each slot owns a linked chain threaded from its cell — slot 0 holds Bhaskar → Chinmay → Kiran, slot 2 holds Esha → Harsh → Omkar, slot 6 holds Farid → Gauri → Indrayani, slots 3 and 5 hold pairs, and slots 1 and 4 hold lone keys. Kiran’s node is highlighted as the worst search’s third read, and the census panel names the over-full register: α = 15/7 ≈ 2.14, the average bill 1 + α ≈ 3.14, and the tolerance of α > 1.',
    svg: ds72ChainingSvg(),
  },

  {
    kind: 'table',
    caption: 'The chain census — every slot, its chain in arrival order, and what a search for the last node of each chain pays. The worst walks are the three chains of three; the register names Kiran’s as the witnessed one.',
    head: ['Slot h(k)', 'The chain, in arrival order', 'Length', 'What the farthest search pays'],
    rows: [
      ['0', 'Bhaskar 41538 → Chinmay 42189 → Kiran 47187', '3', 'Kiran, third: the longest walk on the table'],
      ['1', 'Mandar 48469', '1', 'found at the first node'],
      ['2', 'Esha 43311 → Harsh 45264 → Omkar 49751', '3', 'Omkar, third: the second longest walk'],
      ['3', 'Divya 42640 → Jayant 46546', '2', 'Jayant, second'],
      ['4', 'Lalita 47828', '1', 'found at the first node'],
      ['5', 'Anaya 41207 → Niraja 49110', '2', 'Niraja, second'],
      ['6', 'Farid 43952 → Gauri 44603 → Indrayani 45905', '3', 'Indrayani, third: the third longest walk'],
    ],
  },

  {
    kind: 'para',
    text: 'A chained search is two verbs: hash, then walk. Kiran 47187 books late, and the desk looks her up. The hash says slot 0. The chain’s head is Bhaskar’s node — read, mismatch. Then Chinmay’s node — read, mismatch. Then Kiran’s own node — found. Three node reads. Can you see the pattern? Hash, then follow the thread. That is the longest chained walk this roster ever pays, and the figure’s amber node marks exactly that third read. Now the register prices the average chained search with one law: 1 + α probes. The leading 1 pays for the hash computation. The α pays for the expected traffic of the chain that holds the key. On this table α = n/m = 15/7 ≈ 2.14. So the law bills an average search at 1 + 2.14 ≈ 3.14 — and that number deserves its honesty read aloud. Anaya, first in her chain, pays 2 in total (one hash, one node). Kiran, last in hers, pays 4. The law’s 3.14 sits between them, priced by the load factor alone.',
  },

  {
    kind: 'algorithm',
    title: 'CHAINED-INSERT and CHAINED-SEARCH — the two verbs',
    lines: [
      { code: 'CHAINED-INSERT(T, k)', note: 'T[h(k)] is a chain head, not a passenger' },
      { code: '  insert k at the head of the list T[h(k)]', note: 'one hash, one write — the collision is not even handled; it is absorbed' },
      { code: 'CHAINED-SEARCH(T, k)', note: 'two verbs: hash, then walk' },
      { code: '  x ← T[h(k)]', note: 'the chain head — Kiran’s walk starts at slot 0’s head' },
      { code: '  while x ≠ NIL and x.key ≠ k', note: 'walk node by node: Bhaskar’s node, then Chinmay’s, then Kiran’s' },
      { code: '    x ← x.next', note: 'the chapter 3 pointer hop — one probe per node' },
      { code: '  return x', note: 'NIL at the ∅ tail — the passenger is not on the roster' },
    ],
    note: 'The insert never walks; the search walks only its own chain. The worst of this roster is Kiran’s three hops at slot 0 — and the walk degrades toward O(n) only in the degenerate state where all fifteen keys share one home.',
  },

  {
    kind: 'derivation',
    title: 'The chain that holds a present key — why the law reads 1 + α',
    statement: 'A search for a key k that is present in a chained table of m slots holding n keys expects a chain of at most 1 + α nodes — the key itself plus its expected company.',
    steps: [
      {
        label: 'The company',
        formula: '\\frac{n-1}{m}',
        explanation: 'Each of the other n − 1 keys lands on k’s slot with probability 1/m. So the expected number of fellow passengers riding k’s chain is (n − 1)/m.',
      },
      {
        label: 'The chain holding k',
        formula: '1 + \\frac{n-1}{m}',
        explanation: 'The chain that holds k carries k itself plus that company. So its expected length is 1 + (n − 1)/m.',
      },
      {
        label: 'Compare with α',
        formula: '1 + \\frac{n-1}{m} < 1 + \\alpha',
        explanation: 'Now (n − 1)/m < n/m = α. So the expected length sits below 1 + α — the law’s honest ceiling, and the register’s working bill.',
      },
      {
        label: 'The roster’s numbers',
        formula: '1 + \\frac{14}{7} = 3 \\;<\\; 1 + \\frac{15}{7} \\approx 3.14',
        explanation: 'On the seven-slot table: fourteen fellow passengers spread among seven slots, so the expected company is 14/7 = 2. The chain holding a present key therefore expects 3 nodes — under the 3.14 ceiling the register bills for the average search.',
      },
    ],
    result: 'The average chained search walks at most 1 + α. On the seven-slot census that is 1 + 15/7 ≈ 3.14, with the worst walk the chain of 3 — Kiran, third at slot 0. And the derivation never divided by anything that breaks at α > 1. That is exactly why chaining tolerates the over-full state.',
  },

  {
    kind: 'formula',
    name: 'The chained search’s price',
    latex: '1 + \\alpha \\text{ probes}, \\qquad \\alpha = \\frac{n}{m}',
    note: 'The leading 1 pays the hash computation. The α is the expected chain traffic. On the over-full seven-slot table α = 15/7 ≈ 2.14, so the bill is 1 + 2.14 ≈ 3.14. And the law still holds for α > 1 — that tolerance is chaining’s signature.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Kiran books late — the worst chained walk',
    steps: [
      'Take the roster as hashed. Slot 0’s chain already holds Bhaskar 41538 and Chinmay 42189 when Kiran 47187 books, and the desk must find her PNR at the morning audit.',
      'So, the hash: 47187 mod 7 = 0. The desk follows the chain head at slot 0, and the first node it meets is Bhaskar’s.',
      'Now, the walk: Bhaskar 41538 is read and mismatched — one probe. Chinmay 42189 is read and mismatched — two probes. Kiran 47187 is read at the third node — found.',
      'Check the count against the census: three node reads, the longest chained walk on the roster. Kiran sits third in a chain of three — exactly the position lesson 7.1’s census printed for her.',
      'Hence the bill: one hash plus three node reads — 4 probes in the register’s counting, against the average law 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14. Had all fifteen passengers hashed to one slot, that chain would hold all fifteen and the walk would degrade to O(n). The one-probe promise is an average, and α is its price tag.',
    ],
    answer: 'Kiran’s search hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the average law bills the table at 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why chaining tolerates α > 1',
    text: 'How can the seven-slot table hold fifteen passengers? Because the table proper holds only pointers. The passengers live in nodes outside the slots, and the load factor may exceed 1 without any discipline breaking. But the tolerance has a price: the walk. The chains lengthen as α grows, and the average law 1 + α says so in a straight line. So the over-full census is honest, not lucky. α = 15/7 ≈ 2.14 is a legal state for a chained table. For a probed table it is impossible — the next section witnesses that. Chaining buys its tolerance with memory: one node and one pointer per passenger beyond the slot array. It also buys a cache-hostile fact — one chain’s nodes may live anywhere the allocator pleased. The probing family pays neither cost. It pays instead in walk length.',
  },

  { kind: 'heading', text: 'The open-addressing refusal — the eighth key probes forever' },

  {
    kind: 'para',
    text: 'Now throw the chains away. Try the same fifteen passengers in the same seven slots, one passenger per cell. Open addressing looks lovely on paper. No pointers. No memory outside the table. Every passenger exactly one cell wide. The whole structure is nothing but the array of chapter 2. A key’s **home slot** — the first cell the hash names, before any walking begins — is still h(k) = k mod 7. But when the home is taken, the key does not queue. It walks, one cell at a time. Under **linear probing** the probe sequence is the simplest possible one: h(k, i) = (h(k) + i) mod m. Try the home. Then the next cell to the right. Then the next, wrapping from cell 6 back to cell 0, until a free cell appears. The insert is a walk that ends at an empty cell. The search is the same walk, ending at the key or at an empty cell. And deletion — which this chapter sets aside — is the one verb the discipline genuinely struggles with.',
  },

  {
    kind: 'para',
    text: 'Run the experiment honestly, arrival by arrival. The table fills faster than you would guess. Anaya 41207 hashes home to slot 5 — free, she lands at once. Bhaskar 41538 takes slot 0 at once. Chinmay 42189 also hashes to slot 0. He finds Bhaskar there and steps once: slot 1 is free, two probes. Divya 42640 lands on slot 3. Esha 43311 lands on slot 2. Farid 43952 lands on slot 6 — each at the first probe. Six arrivals, six occupied cells, one of them after a single-step walk. Then Gauri 44603 books. Her hash is slot 6, Farid’s cell. She steps to 0 — Bhaskar. To 1 — Chinmay. To 2 — Esha. To 3 — Divya. To 4 — at last free. Six probes. And with her landing the table is full: seven passengers in seven slots, α = 7/7 = 1, not one empty cell left anywhere. What happens when arrival number eight steps up? The table will answer.',
  },

  {
    kind: 'table',
    caption: 'The seven-slot fill ledger — the open-addressing attempt on m = 7, insert by insert. The seventh insert spends six probes to find the last free cell; the eighth row is the refusal itself.',
    head: ['Insert', 'Home h(k) = k mod 7', 'The walk, hop by hop', 'Probes', 'Landing'],
    rows: [
      ['Anaya 41207', '5', '5', '1', 'slot 5'],
      ['Bhaskar 41538', '0', '0', '1', 'slot 0'],
      ['Chinmay 42189', '0', '0 → 1', '2', 'slot 1'],
      ['Divya 42640', '3', '3', '1', 'slot 3'],
      ['Esha 43311', '2', '2', '1', 'slot 2'],
      ['Farid 43952', '6', '6', '1', 'slot 6'],
      ['Gauri 44603', '6', '6 → 0 → 1 → 2 → 3 → 4', '6', 'slot 4 — the table is now full'],
      ['Harsh 45264', '2', '2 → 3 → 4 → 5 → 6 → 0 → 1 → 2 → …', 'never', 'refused'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Harsh arrives eighth — the refusal witnessed',
    steps: [
      'Take the table as Gauri left it: every cell occupied. Slot 0 holds Bhaskar, slot 1 Chinmay, slot 2 Esha, slot 3 Divya, slot 4 Gauri, slot 5 Anaya, slot 6 Farid. And Harsh 45264 stands at the desk as the eighth arrival.',
      'So, the hash: 45264 mod 7 = 2, and slot 2 is Esha’s cell — occupied — so the walk begins where the home refused him.',
      'Now, hop by hop: 3 — Divya; 4 — Gauri; 5 — Anaya; 6 — Farid; the wrap — 0 — Bhaskar; 1 — Chinmay. Seven probes, seven occupied cells, and the walk arrives back at slot 2.',
      'Check the arithmetic of the wrap: the probe sequence (2 + i) mod 7 visits 2, 3, 4, 5, 6, 0, 1 and then repeats. After m = 7 probes the sequence has visited every cell exactly once. A full table offers the second lap nothing the first lap did not have.',
      'Hence the refusal: Harsh’s insert never terminates — the unguarded loop walks the table forever. With fifteen passengers and seven slots, open addressing is not slow. It is impossible. The discipline demands α < 1, and 15 > 7 is the refusal witnessed.',
    ],
    answer: 'The table fills at the seventh insert — Gauri’s six-probe walk takes the last free cell — and Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then the lap again, forever: open addressing demands α < 1.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The refusal is arithmetic, not slowness',
    text: 'Open addressing’s demand is not a speed guideline. It is an existence condition. The probe sequence is a permutation of the m cells — it visits each cell once and no more. So the discipline can seat at most m passengers. The (m + 1)-th insert has nowhere to land. The unguarded loop runs forever, which is why an honest implementation carries the guard and refuses. A chained table in the same state simply lengthens a chain. The desk’s honest exit is growth: grow the table to m = 31 — the move lesson 7.3 prices as the rehash — so that α falls to 15/31 ≈ 0.48. Then every probe sequence has empty cells to find. The rest of this lesson runs the probing disciplines on that grown table.',
  },

  {
    kind: 'algorithm',
    title: 'OPEN-INSERT — the walk, and the guard that keeps it honest',
    lines: [
      { code: 'OPEN-INSERT(T, k)', note: 'the table itself must hold the passenger — no chains exist' },
      { code: '  i ← 0', note: 'the probe counter — the walk’s ledger' },
      { code: '  while i < m and T[(h(k) + i) mod m] is occupied', note: 'the honest guard: i < m — without it, Harsh’s loop never ends' },
      { code: '    i ← i + 1', note: 'the linear step: home, then one cell right, wrapping at the edge' },
      { code: '  if i = m: REFUSE — the table is full', note: 'seven passengers, seven cells, α = 1: the refusal witnessed' },
      { code: '  else T[(h(k) + i) mod m] ← k', note: 'the landing — Gauri’s insert took i = 5 and landed at slot 4' },
    ],
    note: 'The guard is the whole honesty of the block: a full table must refuse, and the caller must grow the table and re-seat — the rehash of lesson 7.3.',
  },

  {
    kind: 'para',
    text: 'Read the refusal honestly. It is a boundary post, not a verdict against probing. It says only this: the probed table must stay below full. The desk’s response is the grown table of m = 31 slots — fifteen passengers, α = 15/31 ≈ 0.48, the honest half-full register. On that table every probe sequence has empty cells to find, and the two probing disciplines can finally show their characters. The next section runs linear probing on the grown table, hop by hop. It finds both the cheapness and the disease.',
  },
]

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part B: the
   MIDDLE third — LINEAR PROBING on the grown table m = 31 (pin B03: the
   engine’s probe census Anaya 1 … Omkar 5, the average 2.0), THE PRIMARY
   CLUSTER (pin B04: the longest run of consecutive occupied cells is 6 —
   Omkar’s 5-probe walk is the cluster’s bill), QUADRATIC PROBING named
   honestly (pin B05: the c·i + d·i² step scatters the neighbourhood but
   leaves the second clustering), and DOUBLE HASHING (pin B06: the census
   Anaya 1, Chinmay 3, Gauri 3, Harsh 3, Indrayani 2, Jayant 2 and ten
   first-probe landings — the average 1.53; the step 1 + k mod 30). */

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'Linear probing on the grown table — the census of 2.0 and the cluster it builds' },

  {
    kind: 'para',
    text: 'The grown table keeps the division hash’s shape. It only changes the modulus: h(k) = k mod 31. Why thirty-one? It is prime — lesson 7.1’s good-modulus honesty, with no power of two eating the PNRs’ leading digits. Fifteen passengers in thirty-one slots price the register at α = 15/31 ≈ 0.48, the honest half-full state. Linear probing runs the same walk the seven-slot refusal began: h(k, i) = (h(k) + i) mod 31. The home first. Then one cell to the right. Then the next, wrapping past slot 30 to slot 0. The arithmetic never forgets the modulus. A walk off the right edge re-enters at the left edge, because the cells of a hash table form a ring, not a line. Remember that ring — the census below will make Omkar pay for it.',
  },

  {
    kind: 'para',
    text: 'The engine seated the fifteen passengers in arrival order. Here is the census, walked hop by hop. Anaya 41207 hashes to slot 8 and lands at once. Bhaskar 41538 hashes to slot 29 and lands at once. Chinmay 42189 also hashes to 29. He finds Bhaskar there and steps once to 30: two probes. Divya 42640 lands on 15. Esha 43311 lands on 4. Farid 43952 lands on 25. Each at the first probe. Gauri 44603 hashes to Farid’s 25 and steps once to 26. Harsh 45264 hashes to Esha’s 4 and steps once to 5. Indrayani 45905 hashes to 25 and walks 25 → 26 → 27 — three probes. Jayant 46546 finds Divya at 15 and steps to 16. Kiran 47187 finds Harsh at 5 and steps to 6. Lalita 47828 finds Gauri at 26 and walks 26 → 27 → 28. Mandar 48469 finds Jayant at 16 and steps to 17. Niraja 49110 finds Kiran at 6 and steps to 7. Then Omkar 49751, home 27, pays the census’s longest bill: 27 → 28 → 29 → 30 → 0. Four occupied cells and the wrap. He lands at slot 0 on the fifth probe. Remember that walk — it matters in a moment.',
  },

  {
    kind: 'table',
    caption: 'THE LINEAR PROBE LEDGER on m = 31 — every insert’s walk named hop by hop, the home first, then the landing. Sum the last column: 30 probes over 15 inserts, the average exactly 2.0.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '29 → 30', 'slot 30', '2'],
      ['Divya', '42640', '15', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '25 → 26', 'slot 26', '2'],
      ['Harsh', '45264', '4', '4 → 5', 'slot 5', '2'],
      ['Indrayani', '45905', '25', '25 → 26 → 27', 'slot 27', '3'],
      ['Jayant', '46546', '15', '15 → 16', 'slot 16', '2'],
      ['Kiran', '47187', '5', '5 → 6', 'slot 6', '2'],
      ['Lalita', '47828', '26', '26 → 27 → 28', 'slot 28', '3'],
      ['Mandar', '48469', '16', '16 → 17', 'slot 17', '2'],
      ['Niraja', '49110', '6', '6 → 7', 'slot 7', '2'],
      ['Omkar', '49751', '27', '27 → 28 → 29 → 30 → 0', 'slot 0', '5'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The m = 31 probe ledger: the fifteen passengers in arrival order, the linear walk in the left column against the double walk in the right, hop by hop, with each walk’s probe count in its chip. The linear census pays 30 probes for the average 2.0 — Omkar’s five-probe wrap in warning red is the cluster’s bill — while the double census pays 23 for the average ≈ 1.53, no passenger above 3.',
    svg: ds72ProbeLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'Now sum the ledger. The census lands on a suspiciously round number: 30 probes across 15 inserts, an average of exactly 2.0. Next, meet the uniform-hashing ideal. That is the assumption that a key’s probe sequence is as good as a random permutation of the cells. The ideal prices an insert at no more than 1/(1 − α) ≈ 1.94 probes at α = 0.48. Lesson 7.3 derives that bound as the load-factor law. The linear census rides a hair above the ideal’s cap. And that hair is not noise. Linear probing is not uniform hashing. Its walks are consecutive runs. Its collisions become adjacencies. The geometry that follows keeps the census above the ideal. The disease has a name, and this section names it with the engine’s own witness.',
  },

  {
    kind: 'formula',
    name: 'The linear walk',
    latex: 'h(k, i) = (h(k) + i) \\bmod m',
    note: 'Home first (i = 0), then one cell right per hop. The modulus wraps the walk past slot 30 back to slot 0. Omkar’s landing is (27 + 4) mod 31 = 0 — the fifth probe.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-INSERT — one step right, forever honest about the guard',
    lines: [
      { code: 'LINEAR-INSERT(T, k)', note: 'the grown table, m = 31, α < 1' },
      { code: '  i ← 0', note: 'the probe counter — the ledger’s row' },
      { code: '  while T[(h(k) + i) mod m] is occupied', note: 'the walk: home, then right — the modulus keeps the walk on the ring' },
      { code: '    i ← i + 1', note: 'the step is always 1 — the discipline’s whole personality, and its whole disease' },
      { code: '  T[(h(k) + i) mod m] ← k', note: 'the landing — Indrayani’s took i = 2 (25 → 26 → 27); Omkar’s took i = 4' },
    ],
    note: 'The guard of OPEN-INSERT still applies underneath: α < 1 is what keeps this loop finite. On the fifteen-key census the loop ran at most 5 times — because the table was only half full, not because the walk was short.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Omkar’s walk — the census’s longest bill',
    steps: [
      'Take the table as the fourteen earlier arrivals left it. Cells 25, 26 and 27 hold Farid, Gauri and Indrayani. Cell 28 holds Lalita. Cells 29 and 30 hold Bhaskar and Chinmay. Meanwhile slot 0 still sits free on the far side of the wrap.',
      'So, the hash: 49751 mod 31 = 27, Indrayani’s cell — the walk begins inside occupied territory.',
      'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the wrap — (27 + 4) mod 31 = 0 — free at last, on the fifth probe.',
      'Check the census: five probes, the longest bill any passenger pays on the linear table. And every cell Omkar walked through — 27, 28, 29, 30 — belongs to one run of consecutive occupied cells at the table’s right edge.',
      'Hence the reading: Omkar’s home sits inside the run, his bill is the run’s bill, and his landing at slot 0 founds a new occupied cell on the far side of the wrap. The walk is lawful and cheap by array standards — and it is a symptom, which the next section names.',
    ],
    answer: 'Omkar walks 27 → 28 → 29 → 30 → 0: five probes, the linear census’s longest, wrapping past the table’s edge — his home sits inside the run of six.',
  },

  {
    kind: 'para',
    text: 'Lay the fifteen landings on the strip. Now read the runs of consecutive occupied cells — the little traffic jams. The census: slot 0 alone — Omkar’s wrapped landing, a run of 1. Slots 4 through 8 — Esha, Harsh, Kiran, Niraja, Anaya — a run of 5. Slots 15 through 17 — Divya, Jayant, Mandar — a run of 3. And slots 25 through 30 — Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay — the longest run, 6. The engine verifies it. After the fifteen inserts, the longest run of consecutive occupied cells on the linear table is 6. That run is **primary clustering** — the disease of linear probing made visible on the register.',
  },

  {
    kind: 'table',
    caption: 'The run census — the four runs of consecutive occupied cells after the fifteen linear inserts. The runs sum to 15 passengers; the longest, the primary cluster at slots 25 – 30, is Omkar’s five-probe bill drawn as one block.',
    head: ['The run', 'Slots', 'The passengers, in cell order', 'Length'],
    rows: [
      ['the wrapped landing', '0', 'Omkar', '1'],
      ['the morning run', '4 – 8', 'Esha · Harsh · Kiran · Niraja · Anaya', '5'],
      ['the pair run', '15 – 17', 'Divya · Jayant · Mandar', '3'],
      ['THE PRIMARY CLUSTER', '25 – 30', 'Farid · Gauri · Indrayani · Lalita · Bhaskar · Chinmay', '6'],
    ],
  },

  {
    kind: 'para',
    text: 'Why do runs grow? Because a run absorbs homes. An insert lands in the first empty cell at or after its home. So an empty cell preceded by i occupied cells receives the next landing whenever the newcomer’s home is any of those i cells, or the cell itself. That is a probability of (i + 1)/m. A run of length L therefore collects a share (L + 1)/m of all future landings. The longer the run, the larger its share. The rich get richer, and the average search climbs with every absorption. And this roster caught the mechanism in the act. The home-25 trio — Farid, Gauri, Indrayani — stacked into 25, 26, 27. Lalita’s home 26 then fed the run a fourth cell. Bhaskar’s and Chinmay’s homes at 29 sat beside it. By Omkar’s arrival the run of six owned the whole right edge of the table.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Primary clustering, named',
    text: 'Long runs of occupied cells build up, and they raise the average search time. Why? An empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. So runs grow faster than their share of the table, and the average climbs with every absorption. The engine’s witness: the run of six at slots 25 – 30, and Omkar’s five-probe walk through it. The discipline’s second structural fact sharpens the disease. The initial probe determines the entire sequence. A linear table owns only m = 31 distinct probe sequences — one per home. So every home-25 key walks the same cells in the same order.',
  },

  {
    kind: 'para',
    text: 'Notice what the cluster is not. It is not fullness. At α = 0.48 the table is barely half occupied — sixteen empty cells. And still Omkar walked five probes. Why? His home sat inside a run that consecutive homes had stacked. The disease is geometric. Linear probing converts every collision into adjacency, and adjacency compounds. A repair that only grows the table would thin the cluster. But it would keep the geometry that builds it. The repair must change the shape of the walk itself. The register names two such repairs — one partial, one thorough. Let us meet them both.',
  },

  {
    kind: 'para',
    text: 'The partial repair is **quadratic probing**. Replace the step of 1 with a step that grows with the probe number: h(k, i) = (h(k) + c·i + d·i²) mod m, with c and d positive constants. The idea is exactly to scatter the immediate neighbourhood. A colliding key no longer shadows the cluster’s edge. Its first hop jumps c + d cells. Its second jumps 2c + 4d. Its third jumps 3c + 9d. The offsets grow quadratically, and the walk leaves home’s vicinity almost at once. But the honest trade is the one the register refuses to hide. The initial probe still determines the entire sequence. Two keys sharing a home share the whole walk — h(k, 0) equal implies h(k, i) equal for every i. They ride the same quadratic ladder in the same order. That is **secondary clustering**, the second disease. It is milder than the primary disease, since the shared walk at least leaves the neighbourhood. But it is real, and on a crowded table it stacks walkers exactly as the linear walk stacks neighbours.',
  },

  {
    kind: 'equation',
    latex: 'h(k, i) = (h(k) + c \\cdot i + d \\cdot i^2) \\bmod m',
    note: 'Quadratic probing: c and d positive constants. The growing step scatters the immediate neighbourhood. But the initial probe still determines the entire sequence — the second clustering, keys sharing a home sharing the whole walk.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Linear probing — the step is 1: the cheapest arithmetic, the worst geometry; collisions become adjacencies, adjacencies become clusters, and the run of six is the census’s receipt.',
      'Quadratic probing — the step is c·i + d·i²: the neighbourhood is scattered, but the home determines the whole walk, so the second clustering remains: only m distinct probe sequences.',
      'Double hashing — the step is a second hash h₂(k): the home and the step both depend on the key, so walkers from one home travel apart, and the probe sequences number m(m − 1) = 930 on this table.',
      'The shared law — all three are permutations of the m cells when the arithmetic is kept honest, so all three can seat at most m passengers and demand α < 1: the refusal of the seven-slot table belongs to the family, not to one member.',
    ],
  },

  { kind: 'heading', text: 'Double hashing — the second hash spreads the walk' },

  {
    kind: 'para',
    text: 'The thorough repair gives each key its own stride — its own step size. **Double hashing** probes with h(k, i) = (h₁(k) + i · h₂(k)) mod m. Here h₁(k) = k mod 31 is the familiar division hash — the home. And h₂(k) = 1 + (k mod 30) is a second, independent verdict: the offset that every hop adds. Two keys may share a home and still walk apart, because their steps differ. A key’s walk is its own arithmetic progression around the ring — not a shared queue, and not a shared ladder. One condition keeps the walk lawful: the step must be coprime to m. Otherwise the walk cycles through a subset of cells and misses the empty ones. Here the prime modulus pays its second dividend. Every step from 1 to 30 is coprime to 31. So no key can be trapped short of a free cell. Now watch the same fifteen keys walk it.',
  },

  {
    kind: 'para',
    text: 'The engine ran the same fifteen keys, in the same arrival order, on the same table. The census is startlingly cleaner. Ten of the fifteen land at the first probe: Anaya (home 8), Bhaskar (29), Divya (15), Esha (4), Farid (25), Kiran (5), Lalita (26), Mandar (16), Niraja (6) and Omkar (27) all find their homes free. Now the five who walk. Chinmay 42189, home 29 behind Bhaskar, steps by his own stride 10: 29 → 8 — Anaya — → 18. He lands at slot 18 on the third probe, far from home. Gauri 44603, home 25 behind Farid, steps by 24: 25 → 18 — Chinmay’s landing — → 11. Three probes. Harsh 45264, home 4 behind Esha, steps by 25: 4 → 29 — Bhaskar — → 23. Three probes. Indrayani 45905, home 25, steps by 6: 25 → 0. Two probes. Jayant 46546, home 15, steps by 17: 15 → 1. Two probes. The sum: 23 probes over 15 inserts, an average of 23/15 ≈ 1.53 — against linear’s 30 and 2.0 on the identical roster. Same table. Same keys. Very different bills.',
  },

  {
    kind: 'table',
    caption: 'THE DOUBLE-HASH LEDGER on m = 31 — the same roster, the second hash’s step named per key, every walk hop by hop. Ten first-probe landings, three 3-probe walks scattered far from their homes, two 2-probe walks: 23 probes, the average ≈ 1.53.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'Step 1 + (k mod 30)', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '18', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '19', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '10', '29 → 8 → 18', 'slot 18', '3'],
      ['Divya', '42640', '15', '11', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '22', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '3', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '24', '25 → 18 → 11', 'slot 11', '3'],
      ['Harsh', '45264', '4', '25', '4 → 29 → 23', 'slot 23', '3'],
      ['Indrayani', '45905', '25', '6', '25 → 0', 'slot 0', '2'],
      ['Jayant', '46546', '15', '17', '15 → 1', 'slot 1', '2'],
      ['Kiran', '47187', '5', '28', '5', 'slot 5', '1'],
      ['Lalita', '47828', '26', '9', '26', 'slot 26', '1'],
      ['Mandar', '48469', '16', '20', '16', 'slot 16', '1'],
      ['Niraja', '49110', '6', '1', '6', 'slot 6', '1'],
      ['Omkar', '49751', '27', '12', '27', 'slot 27', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the two censuses side by side, right where the cluster lived. Linear probing seated the home-25 trio Farid, Gauri and Indrayani at 25, 26, 27 — three keys in three consecutive cells. The run grew from there into the six that Omkar paid for. Double hashing seats the same trio at 25, 11 and 0. The same three homes, scattered into three regions of the table. Why? Gauri strides 24 and Indrayani strides 6. Neither follows the other’s footprints. And Omkar himself — the linear census’s longest bill at five probes — lands at his home 27 at the first probe in the double table. The walkers who would have stacked beside him were scattered away before he arrived. The step does not shrink the table. It does not shrink the load. It changes the geometry of every collision after the first — and the cluster never forms.',
  },

  {
    kind: 'formula',
    name: 'The double-hash walk',
    latex: 'h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m, \\qquad h_2(k) = 1 + (k \\bmod (m - 1))',
    note: 'On m = 31 the steps run from 1 to 30, all coprime to the prime modulus. So every walk can reach every cell. The engine’s census: 23 probes over 15 inserts, an average of ≈ 1.53 — against linear’s 2.0 with the 6-cluster.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Chinmay walks by his own stride — the step witnessed',
    steps: [
      'Take the double table as the engine built it. Chinmay 42189 arrives third — after Anaya, seated at slot 8, and Bhaskar, seated at slot 29.',
      'So, the two hashes: h₁ = 42189 mod 31 = 29 — Bhaskar’s occupied cell — and the stride h₂ = 1 + (42189 mod 30) = 1 + 9 = 10.',
      'Now, the walk: (29 + 10) mod 31 = 8 — Anaya’s cell, occupied. Then (8 + 10) mod 31 = 18 — free. Chinmay lands at slot 18 on the third probe.',
      'Check the honesty against the other discipline. Three probes is Chinmay’s bill under double hashing. Under linear probing he paid two, walking 29 → 30 and stacking the cluster’s edge. Double hashing does not make every key cheaper; it removes the stacking — and the averages tell that story: 2.0 falls to ≈ 1.53.',
      'Hence the scatter: Chinmay’s landing sits 11 cells from his home, in a region no other walker of that neighbourhood visits. He and Bhaskar share exactly one cell of their walks — the home — and nothing after it.',
    ],
    answer: 'Chinmay hashes home to 29 and strides by 10: 29 → 8 → 18, landing at slot 18 on the third probe — his walk shares only the home with Bhaskar’s.',
  },

  {
    kind: 'para',
    text: 'One more structural fact earns the discipline its name in the register. A linear table owns exactly m = 31 distinct probe sequences — one per home, the initial probe determining everything. A quadratic table owns the same count. A double-hashed table pairs each of the 31 homes with each of the 30 strides. That is m(m − 1) = 930 distinct walks. Two keys share a whole walk only when they share both hash verdicts — a coincidence the birthday arithmetic prices as rare. That is why the register treats double hashing as the closest practical cousin of the ideal uniform hashing the 1.94 bound assumes. Not because any single walk is shorter. Because the walks refuse to coincide. The price of the stride is a second hash computation per walk — cheap arithmetic against the cluster’s compounding bill. And the same α < 1 refusal stays, which no member of the probing family escapes.',
  },

  {
    kind: 'para',
    text: 'So: the same roster, one grown table, three disciplines — and the plate is set for the comparison. Chaining seated all fifteen in seven slots and billed the average at 1 + α ≈ 3.14 in its over-full honesty. Linear probing seated them in thirty-one slots and billed 2.0, with a cluster of six. Double hashing seated them again and billed ≈ 1.53, with no walk above three. One roster, three very different stories. The last third of the lesson sets the three side by side — and hands the whole arithmetic to the load-factor laws of lesson 7.3.',
  },
]

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part C: the
   LAST third — THE COMPARISON PLATE (pin B07: chaining with its chains of 3
   on the seven-slot table, linear probing with the average 2.0 and the
   6-cluster, double hashing with the average 1.53 — one roster, three
   disciplines) and the GATE S4 lens (pin B08: probe-sequence traces — where
   a named key lands after each discipline) — plus the quiz (pinned key
   [1, 2, 0, 4, 0]) and the exercises (6 questions across L1/L2/L3) with the
   two SOLUTION builders from part A: ds72ClusterSvg() (the 6-cluster
   drawn) and ds72RefusalSvg() (the eighth key probing forever). */

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'The comparison plate — one roster, three disciplines' },

  {
    kind: 'para',
    text: 'Set the three disciplines side by side on the one roster that tested them all. How did each one fare? Separate chaining on the seven-slot table: α = 15/7 ≈ 2.14, the over-full state. It seated all fifteen passengers in chains of at most 3. It billed the average search at 1 + α ≈ 3.14. And it never refused an arrival — because the passengers live in nodes outside the slots. Linear probing on the grown table: α = 15/31 ≈ 0.48. The average insert paid 2.0 probes. The worst walk paid 5. And the table’s right edge carries the run of six. Double hashing on the same grown table: the same fifteen homes, the average ≈ 1.53, no walk above 3. The scatter meant the cluster never formed at all. And that is the whole plate, honestly.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same fifteen passengers under chaining, linear probing and double hashing. The first row prices the over-full state only chaining can occupy; the last three share the grown table and its α = 0.48.',
    head: ['Discipline', 'Table', 'Load factor α', 'The worst witness', 'The average bill'],
    rows: [
      ['Separate chaining', 'm = 7', '15/7 ≈ 2.14', 'the chain of 3 — Kiran, third at slot 0', '1 + α ≈ 3.14'],
      ['Separate chaining, grown', 'm = 31', '15/31 ≈ 0.48', 'the longest chain still runs 3 — lesson 7.3’s rehash census', '1 + α ≈ 1.48'],
      ['Linear probing', 'm = 31', '15/31 ≈ 0.48', 'Omkar — 5 probes into the 6-cluster at slots 25 – 30', '2.0'],
      ['Double hashing', 'm = 31', '15/31 ≈ 0.48', 'Chinmay, Gauri and Harsh — 3 probes each, scattered landings', '≈ 1.53'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate honestly, because the numbers do not sit on one axis. The chained 3.14 was paid on the over-full table — a state the probing family cannot enter at all, as the refusal witnessed. On the same thirty-one-slot table the chaining law bills 1 + 0.48 ≈ 1.48. That is cheaper per search than either probing discipline on this register. But the chained table pays a node and a pointer for every passenger beyond the array. The probed table pays nothing but the array itself. Memory against probes is the family trade. And every number on the plate is an average with a birthday honesty underneath. Lesson 7.3’s rehash census finds the longest direct-hash chain still running 3 even on the grown table. The guarantees are on average, not per slot.',
  },

  {
    kind: 'para',
    text: 'The examiner’s favourite form draws one named key through the whole plate. It is the probe-sequence trace: where does this passenger land after each discipline? Omkar 49751 is the register’s chosen witness. Under chaining he rides third in slot 2’s chain, Esha → Harsh → Omkar, and his search walks three nodes. Under linear probing he hashes to 27 and walks 27 → 28 → 29 → 30 → 0. He lands at slot 0 on the fifth probe — the wrap, the cluster’s bill. Under double hashing he hashes home to 27 with stride 12 and finds it free. The earlier walkers were scattered away from his neighbourhood. He lands at the first probe. One passenger, three landings, three bills: 3, 5 and 1 probes. Chinmay 42189 is the honest counterweight. He is third in no chain at all — he sits second in slot 0’s chain under chaining. He pays 2 under linear probing (29 → 30) but 3 under double hashing (29 → 8 → 18). A reminder: the disciplines are averages, and the single key can pay either way.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. One passenger, three landings — Omkar traced under every discipline',
    steps: [
      'Take Omkar 49751 and the three tables as the engine built them: the chained seven-slot census, the linear thirty-one-slot census, and the double thirty-one-slot census.',
      'So, chaining first: 49751 mod 7 = 2, and slot 2’s chain reads Esha → Harsh → Omkar — Omkar rides third, and his audit search walks three nodes.',
      'Now, linear probing: 49751 mod 31 = 27, and the walk runs 27 → 28 → 29 → 30 → 0 — five probes, wrapping past the table’s right edge, the 6-cluster’s bill.',
      'Check, double hashing: h₁ = 27 and the stride h₂ = 1 + (49751 mod 30) = 1 + 11 = 12. Slot 27 sits empty in the double table — Indrayani walked to 0, Gauri to 11 — so Omkar lands at home on the first probe.',
      'Hence the trace family the register demands: the same passenger is seated at slot 2 (third of a chain), at slot 0 (after a five-probe walk) and at slot 27 (at once) — three landings for one key, and each walk named hop by hop: the home, then the walk, then the landing.',
    ],
    answer: 'Omkar lands third in slot 2’s chain under chaining, at slot 0 after the five-probe wrap under linear probing, and at his home 27 on the first probe under double hashing — the same key, three landings.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: probe-sequence traces',
    text: 'Standing families in the Section 4 register: given the hash, the modulus and the discipline, trace a named key’s landing. Name the home, then the walk, then the landing, hop by hop. The traps are structural. Trap one: forgetting the wrap. Omkar’s linear landing is 0, not 31 — the walk is (h + i) mod m, and the cells form a ring. Trap two: assuming the linear step inside double hashing. The stride is h₂(k), key-dependent — Chinmay strides 10 while Bhaskar strides 19, and that is the whole point of the second hash. Trap three: forgetting the refusal. Asked whether the fifteenth key can be inserted into a seven-slot probed table, the answer is that it cannot — the table fills at the seventh insert, and open addressing demands α < 1.',
  },

  {
    kind: 'para',
    text: 'The lesson’s censuses all reduce, in the end, to one variable. The chaining average 1 + α. The probing bound 1/(1 − α) ≈ 1.94 at α = 0.48. The growth decision that moved the roster from the refused seven slots to the honest half-full thirty-one. These are the laws of α, and they belong to lesson 7.3. That lesson derives them, pays the rehash census, and closes the unit’s honest account: the one-probe promise, priced. What this lesson owns is the mechanism underneath every one of those laws. Where does the colliding passenger live? In a chain that tolerates any crowd, or on a walk whose shape decides whether the table clusters. The next lesson prices it all.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk tries open addressing on the seven-slot table with the full fifteen-passenger roster. What honestly happens?',
        options: [
          'All fifteen land — the probe walk makes over-filling legal, because an occupied cell simply passes the key along to the next.',
          'The seventh insert — Gauri, walking 6 → 0 → 1 → 2 → 3 → 4 to find the last free cell — fills the table, and the eighth, Harsh, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: a full table owns no empty cell, and open addressing demands α < 1.',
          'The eighth key overwrites the oldest passenger — the table stays at seven and the hash quietly recycles Anaya’s berth.',
          'The table grows to fifteen slots as part of the insert itself — the refusal never happens, because growth is built into the probe loop.',
          'The eighth key is hashed again with a second modulus until it fits — the double-hash escape from over-fullness.',
        ],
        answer: 1,
        explain:
          'Option 1 is the refusal witnessed. Gauri’s six-probe walk takes the last free cell at the seventh insert. Harsh’s walk then visits all seven occupied cells before repeating the lap. The discipline can seat at most m = 7 passengers, so 15 > 7 is impossible, not merely slow. Option 0 claims chaining’s privilege for probing. A walk can pass a key along occupied cells, but it cannot create a cell to pass to — the probe sequence is a permutation of the m cells and nothing more. Option 2 loses a passenger outright. No resolution discipline overwrites, because the table’s first duty is to find every seated key again. Option 3 names the honest fix but hides it in the wrong place: growth is the desk’s separate decision — the rehash of lesson 7.3 — not a step the probe loop takes by itself. Option 4 confuses the stride with a rescue. Re-hashing changes the walk’s shape, but with all seven cells occupied, every walk of every stride finds only occupied cells. The refusal is arithmetic, not routing.',
      },
      {
        q: 'On the seven-slot chained table — fifteen passengers, α = 15/7 ≈ 2.14 — what is the honest bill: the average law and the worst walk?',
        options: [
          'The chained table refuses too: fifteen passengers cannot share seven slots in any discipline.',
          'Every search pays exactly one probe — the chain is part of the slot, so the load factor never matters.',
          'The average search walks 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic — while the worst search walks the longest chain of 3: chaining tolerates α > 1, and the seven-slot table holds all fifteen honestly.',
          'The average search walks 15 probes — a chain is a list, and searching a list is a linear scan of every passenger.',
          'The average is exactly 2.14 — the leading 1 of the law is paid only when a slot sits empty.',
        ],
        answer: 2,
        explain:
          'Option 2 is the register’s law. The average chained search bills 1 + α — the leading 1 for the hash, α for the expected traffic of the chain holding the key. So the bill is 1 + 2.14 ≈ 3.14, and the worst walk is the chain of 3, Kiran third at slot 0. The over-full state is legal because the passengers live in nodes outside the table. Option 0 projects the probing family’s existence condition onto chaining. Chaining has none — it is exactly the discipline that tolerates α > 1. Option 1 forgets the walk entirely. The slot is found in one hash, but the passenger sits in a chain that must be walked node by node. Option 3 prices the degenerate case as the average. Only if all fifteen shared one home would a search scan the whole roster — the birthday arithmetic makes that far end improbable, while the law prices the honest middle. Option 4 mangles the law’s bookkeeping. The leading 1 is the hash computation, paid on every search regardless of empty slots; α alone is the traffic term.',
      },
      {
        q: 'Omkar 49751 books onto the linear-probed table of m = 31 after the fourteen earlier arrivals. Name his home, his walk and his landing.',
        options: [
          'Home h(k) = 49751 mod 31 = 27; the walk runs 27 → 28 → 29 → 30, then wraps — (27 + 4) mod 31 = 0 — and he lands at slot 0 on the fifth probe: the 6-cluster’s bill.',
          'Home 27, and the walk ends there — the cluster never touches the last arrival; 1 probe.',
          'Home 27 → 28: the second cell is free, so he lands at 28 on the second probe.',
          'Home 27 → 26 → 25: the walk runs downward from the home and lands at 25 on the third probe.',
          'Home 27 → 28 → 29: he lands at 29 on the third probe, at the first cell whose passenger has left.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census’s longest bill, walked lawfully. The home is 49751 mod 31 = 27. Cells 28, 29 and 30 hold Lalita, Bhaskar and Chinmay. The fifth hop wraps past the right edge by (27 + 4) mod 31 = 0, and slot 0 — free — is the landing. Option 1 denies the census: slot 27 holds Indrayani, whose home-25 walk stacked the very cluster Omkar now pays for. Option 2 stops the walk a hop early — 28 holds Lalita, so the walk must continue. Option 3 reverses the discipline. Linear probing steps right, (h + i) mod m, never left — a downward walk is not among the family’s moves. Option 4 invents a departure. Nothing in an insert-only census leaves the table, and cell 29 holds Bhaskar in any case.',
      },
      {
        q: 'The register names quadratic probing honestly. Which statement is the true one?',
        options: [
          'Quadratic probing eliminates clustering — the c·i + d·i² step scatters every walk, so no runs ever build.',
          'Quadratic probing owns more distinct probe sequences than double hashing — the quadratic step beats the second hash at its own game.',
          'Its second clustering arises when two keys with different homes nonetheless walk the same cells.',
          'Quadratic probing demands α > 1 — it is the over-full specialist of the probing family.',
          'The c·i + d·i² step scatters the immediate neighbourhood, but two keys sharing a home share the whole walk — the second clustering — so only m distinct probe sequences exist, exactly as in linear probing.',
        ],
        answer: 4,
        explain:
          'Option 4 states the honest trade. The growing step carries a colliding key out of the home’s vicinity — the first hop jumps c + d cells, the second 2c + 4d. But the initial probe still determines the entire sequence: h(k, 0) equal implies h(k, i) equal for every i. So home-sharers walk together, and the count of distinct sequences stays at m. Option 0 overclaims. The second clustering is precisely the residual disease the step cannot touch. Option 1 inverts the register: the quadratic table owns m probe sequences, one per home, while the double-hashed table pairs m homes with m − 1 strides — 930 on this table. Option 2 misstates the mechanism. Home-sharers, not different-homers, are the ones who coincide — different homes give different ladders from the very first hop. Option 3 confuses the families. Every probing discipline demands α < 1 — the refusal belongs to the family — and tolerating over-fullness is chaining’s distinction alone.',
      },
      {
        q: 'Chinmay 42189 walks by double hashing on m = 31. Name his home, his stride and his landing.',
        options: [
          'Home h₁(k) = 42189 mod 31 = 29; stride h₂(k) = 1 + (42189 mod 30) = 10; the walk 29 → 8 → 18 lands at slot 18 on the third probe.',
          'Home 29; stride 1 — the smallest stride keeps him near home; he lands at 30 on the second probe.',
          'Home 29; stride 19 — Bhaskar’s stride, since the two share a home and must share a walk; he lands at 8 on the second probe.',
          'Home 8 — the second hash replaces the first whenever the first collides; stride 10; he lands at 18 on the second probe.',
          'Home 29; stride 10; the walk 29 → 30 → 0 wraps the table’s edge and lands at 0 on the third probe.',
        ],
        answer: 0,
        explain:
          'Option 0 is the engine’s trace. The home is 42189 mod 31 = 29, Bhaskar’s occupied cell. The stride is 1 + (42189 mod 30) = 1 + 9 = 10, Chinmay’s own second verdict. The hops run (29 + 10) mod 31 = 8 — Anaya’s cell — and (8 + 10) mod 31 = 18, free, the landing on the third probe. Option 1 invents a minimum-stride rule. The stride is a hash, not a choice, and it is key-dependent. Option 2 is linear thinking. Sharing a home does not mean sharing a stride: Bhaskar’s stride 19 belongs to Bhaskar alone, and home-sharers walking apart is the whole point of the second hash. Option 3 demotes the second hash to a fallback. Both hashes are computed before any walk begins, and the home stays 29. Option 4 borrows linear probing’s step. The walk advances by h₂ = 10 per hop, not by 1, so it never touches 30 or 0.',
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
            q: 'The chained audit. Go back to the seven-slot chained table of lesson 7.1’s census. The desk searches Kiran 47187. Name her hash, her chain in order, and the node reads her search pays. Then name the two numbers the register attaches to this table: the worst chained walk and the law’s average 1 + α.',
            solution: [
              'Take the chained table as the census printed it: slot 0 owns the chain Bhaskar → Chinmay → Kiran, and Kiran books third in that chain of three.',
              'So, the hash: 47187 mod 7 = 0 — the desk follows slot 0’s chain head.',
              'Now, the walk: Bhaskar’s node is read and mismatched (1). Chinmay’s node is read and mismatched (2). Kiran’s node is read and found (3). Three node reads — the roster’s worst chained walk.',
              'Check the average law: α = n/m = 15/7 ≈ 2.14. So the register bills the average search at 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic.',
              'Hence the two numbers the register attaches. The worst walk is the chain of 3 — Kiran, third at slot 0. And the average bill is 1 + α ≈ 3.14 at α = 2.14 — a state chaining tolerates and open addressing cannot.',
            ],
            answer:
              'Kiran hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the table’s average bill is 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
          },
          {
            q: 'The refusal, witnessed end to end. The desk tries open addressing with the fifteen-passenger roster on the seven-slot table. Name which insert fills the table, the walk that insert pays, and what the eighth arrival does. Then state the law the experiment witnesses.',
            solution: [
              'Take the seven-slot table empty, with the roster arriving in order: Anaya home 5, Bhaskar home 0, Chinmay home 0, Divya home 3, Esha home 2, Farid home 6. Six arrivals and six occupied cells — after Chinmay’s single-step walk to slot 1.',
              'So, the seventh insert. Gauri 44603 hashes home to 6 — Farid’s cell — and walks 6 → 0 → 1 → 2 → 3 → 4. Six probes. She lands at slot 4, the last empty cell on the table: α = 7/7 = 1.',
              'Now, the eighth arrival. Harsh 45264 hashes to 2 — Esha’s cell — and walks 2 → 3 → 4 → 5 → 6 → 0 → 1. Seven probes. Every cell is occupied.',
              'Check the wrap: the sequence (2 + i) mod 7 has now visited every cell exactly once. The second lap repeats the first. No empty cell exists for the walk to find, so the unguarded loop never ends.',
              'Hence the law the experiment witnesses: open addressing demands α < 1, and 15 > 7 is the refusal. The table must grow to m = 31 (lesson 7.3’s rehash) before the probing family can seat this roster at all.',
            ],
            answer:
              'Gauri’s six-probe walk — 6 → 0 → 1 → 2 → 3 → 4 — fills the last cell at the seventh insert; Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: open addressing demands α < 1.',
            figures: [
              {
                caption:
                  'The refusal for this solution: the full seven-slot table drawn as a ring, every cell occupied after Gauri’s sixth-probe walk, with Harsh’s walk traced clockwise from his home slot 2 through every occupied cell — probe badges one to seven — and the dashed arc beginning the second lap; the fill ledger of the seven inserts and the refusal census fill the right panel.',
                svg: ds72RefusalSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wrap, traced. On the linear-probed m = 31 table, after the fourteen earlier inserts, Omkar 49751 books. Name his home, each hop with its occupant, the arithmetic of the wrap, and his landing. Then set his bill against the census average.',
            solution: [
              'Take the table’s right edge as the fourteen inserts left it: 25 Farid, 26 Gauri, 27 Indrayani, 28 Lalita, 29 Bhaskar, 30 Chinmay — and slot 0 free across the wrap.',
              'So, the hash: 49751 mod 31 = 27 — Indrayani’s occupied cell, and the walk begins inside occupied territory.',
              'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the next hop is (27 + 4) mod 31 = 0, which re-enters at the table’s left edge — free, and Omkar lands at slot 0.',
              'Check the bill: 5 probes, the census’s longest, against the average of 30/15 = 2.0. Omkar pays two and a half times the average insert of his own roster.',
              'Hence the reading: his home 27 sits inside the run of six at slots 25 – 30, and the walk he pays is that cluster’s bill — the disease the next discipline must cure.',
            ],
            answer:
              'Omkar hashes to 27 and walks 27 → 28 → 29 → 30 → 0 — five probes, the wrap arithmetic (27 + 4) mod 31 = 0 — against the census average of 2.0: the 6-cluster’s bill.',
          },
          {
            q: 'The stride witnessed, twice. Under double hashing on m = 31, Gauri 44603 and Indrayani 45905 both hash home to slot 25 — Farid’s cell. Name each one’s stride, walk and landing, and say what the two landings did to the cluster that linear probing built.',
            solution: [
              'Take the double table at their arrivals: Farid landed at 25 on his first probe; Chinmay, earlier, had landed at 18; Anaya at 8; Bhaskar at 29.',
              'So, Gauri: h₁ = 44603 mod 31 = 25, occupied by Farid; her stride is h₂ = 1 + (44603 mod 30) = 1 + 23 = 24.',
              'Now, her walk: (25 + 24) mod 31 = 18 — occupied by Chinmay; (18 + 24) mod 31 = 42 mod 31 = 11 — free, and Gauri lands at slot 11 on the third probe.',
              'Check Indrayani: the same home h₁ = 25, but her stride is h₂ = 1 + (45905 mod 30) = 1 + 5 = 6; the walk (25 + 6) mod 31 = 0 — free — and she lands at slot 0 on the second probe.',
              'Hence the scatter: the same three homes that linear probing stacked at 25, 26 and 27 land at 25, 11 and 0 under double hashing. The run never forms. Omkar’s later home 27 sits free for his first-probe landing. And the table’s average falls to 23/15 ≈ 1.53, with no walker above 3 probes.',
            ],
            answer:
              'Gauri strides 24: 25 → 18 → 11, three probes; Indrayani strides 6: 25 → 0, two probes — the home-25 trio scatters to 25, 11 and 0, and the cluster never forms.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The cluster audit. After the fifteen linear inserts on m = 31, give the census of runs of consecutive occupied cells. Name the longest run and its members. Price Omkar’s walk as its bill. And state the mechanism that makes runs grow.',
            solution: [
              'Take the occupied cells as the ledger left them: 0; 4 through 8; 15 through 17; 25 through 30 — fifteen passengers in four runs.',
              'So, the census of runs: a run of 1 (slot 0, Omkar’s wrapped landing), a run of 5 (slots 4 – 8: Esha, Harsh, Kiran, Niraja, Anaya), a run of 3 (slots 15 – 17: Divya, Jayant, Mandar) and the run of 6 (slots 25 – 30: Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay) — and 1 + 5 + 3 + 6 = 15 accounts for every passenger.',
              'Now, the longest run: 6, the primary cluster. Omkar’s home 27 sits inside it. His walk 27 → 28 → 29 → 30 → 0 pays 5 probes, the census’s longest bill — which is why the register calls his walk the cluster’s bill.',
              'Check the mechanism: an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. The run of 6 collects 7/31 of all future homes. So it grows faster than its share of the table.',
              'Hence the diagnosis: at α = 0.48 the table is half empty. The cluster is not fullness but geometry — collisions converted into adjacency. And the repair must change the walk’s shape, which double hashing’s stride does: average ≈ 1.53 and no run of six.',
            ],
            answer:
              'The runs are 1, 5, 3 and 6 — the longest at slots 25 – 30, Farid through Chinmay — and Omkar’s five-probe walk is its bill; runs grow because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m.',
            figures: [
              {
                caption:
                  'The primary cluster for this solution: the thirty-one-cell strip after the fifteen linear inserts with the six-cell run at slots 25 – 30 outlined in warning red, Omkar’s five-probe walk drawn as amber badges over cells 27, 28, 29, 30 and the wrapped landing at 0, and the run census 1 · 5 · 3 · 6 with the (i + 1)/m mechanism named below.',
                svg: ds72ClusterSvg(),
              },
            ],
          },
          {
            q: 'The comparison plate, written out. For the same fifteen-passenger roster, give the average search bill under chaining on the seven-slot table, under chaining on the grown table, under linear probing, and under double hashing on the grown table. Then state honestly which of the four numbers are comparable and which are not.',
            solution: [
              'Take the four states. The chained seven-slot table sits at α = 15/7 ≈ 2.14. The chained thirty-one-slot table sits at α = 15/31 ≈ 0.48. And the linear- and double-probed thirty-one-slot tables both sit at α = 0.48.',
              'So, the chained bills. The law is 1 + α. The seven-slot table bills 1 + 2.14 ≈ 3.14 — the honest over-full price. The grown chained table bills 1 + 0.48 ≈ 1.48.',
              'Now, the probed bills. Linear probing pays 30 probes over 15 inserts — an average of 2.0, with the 6-cluster’s disease. Double hashing pays 23 — an average of ≈ 1.53, no walk above three probes.',
              'Check the comparability. The two probing bills and the grown chained bill sit on the same table and the same α = 0.48 — 1.48 against 2.0 against 1.53. The 3.14 belongs to the over-full state that only chaining can occupy at all.',
              'Hence the honest reading. On the same table chaining bills the least on average, but it pays a node and a pointer per passenger outside the array. Double hashing bills ≈ 1.53, with no auxiliary memory and no cluster. Linear probing bills 2.0, with the cheapest arithmetic of the three. The plate is a trade, not a winner — and the α laws of lesson 7.3 are its derivation.',
            ],
            answer:
              'Chaining: 1 + α ≈ 3.14 on the over-full seven-slot table and ≈ 1.48 on the grown table; linear probing: 2.0 with the 6-cluster; double hashing: ≈ 1.53 — the last three share α = 0.48, while the 3.14 prices the over-full state only chaining tolerates.',
          },
        ],
      },
    ],
  },
]


const lesson72: Lesson = {
  id: 'ds-collision-resolution-chaining-probing',
  number: '7.2',
  title: 'Collision Resolution: Chaining versus Probing',
  concepts: [
          'SEPARATE CHAINING on the seven-slot table — the worst walk 3, the average 1 + α',
          'THE OPEN-ADDRESSING REFUSAL: the eighth key probes forever — the α < 1 law witnessed',
          'LINEAR PROBING on m = 31 — the probe census averaging 2.0 with Omkar’s 5-probe bill',
          'THE PRIMARY CLUSTER of 6 — the clustering disease named; quadratic probing named honestly',
          'DOUBLE HASHING on the same table — the census averaging 1.53',
  ],
  objectives: [
          'Walk the chains on the seven-slot table: Kiran’s worst-case 3-probe walk',
          'Witness the refusal: 15 keys into 7 slots — the eighth probes forever',
          'Trace the linear probe ledger on m = 31: the census, the cluster, the bill',
          'Trace the double-hash ledger: the same keys averaging 1.53',
          'Compare the disciplines on one plate: chaining, linear, double',
  ],
  prerequisites: ['ds-hash-functions-direct-address'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks72a,
    ...blocks72b,
    ...blocks72c,
  ],
}
/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part A: the
   builder ds73LoadFactorSvg() (the α plate — the thirty-one-slot grown
   table with its fifteen occupied cells, the fill meter priced at
   α = 15/31 ≈ 0.48, the two search bills previewed as pills, and the
   seven-slot over-full register in the contrast strip) + the FIRST
   third of the lesson: the opening (the censuses of 7.2 recited as
   measurement, the promise of a law underneath them, the five-stop
   plan, the standing state), the load factor defined and computed on
   both registers, the misreads fenced, and the hand-off to the
   probe-cost formula. */

/* ------------------------------------------------------------------ */
/* THE α PLATE — the load factor priced on the grown register. The    */
/* thirty-one-slot strip in two rows (slots 0–15 and 16–30), the      */
/* fifteen occupied cells of the open-addressing census marked with  */
/* structure borders, six one-probe keys named at their cells, the    */
/* fill meter pricing n = 15 over m = 31 at α ≈ 0.48, the two search  */
/* bills previewed as emerald and amber pills, and the seven-slot     */
/* over-full register (α ≈ 2.14, the refusal) in the warning strip.   */
/* ------------------------------------------------------------------ */
function ds73LoadFactorSvg(): string {
  const W = 980
  const H = 560

  /* the occupied cells of the grown table’s open-addressing census —
     fifteen keys, each in its own cell, whatever the discipline */
  const occupied = [0, 1, 4, 5, 6, 8, 11, 15, 16, 18, 23, 25, 26, 27, 29]
  const named: { s: number; n: string }[] = [
    { s: 4, n: 'Esha' },
    { s: 5, n: 'Kiran' },
    { s: 8, n: 'Anaya' },
    { s: 15, n: 'Divya' },
    { s: 25, n: 'Farid' },
    { s: 27, n: 'Omkar' },
  ]

  /* one row of the strip: cells 46 wide, 52 tall, sixteen to a row */
  const cellRow = (slots: number[], y: number): string => {
    let s = ''
    for (const sl of slots) {
      const x = 88 + (sl % 16) * 48
      const occ = occupied.includes(sl)
      s +=
        '<rect x="' + x + '" y="' + y + '" width="46" height="52" rx="5" fill="' +
        (occ ? '#e2e8f0' : '#ffffff') + '" stroke="' + (occ ? '#2563eb' : '#94a3b8') +
        '" stroke-width="' + (occ ? '1.6' : '1') + '"/>'
      s +=
        '<text x="' + (x + 23) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="12" fill="#64748b">' +
        sl + '</text>'
      const nm = named.find((p) => p.s === sl)
      if (nm) {
        s +=
          '<text x="' + (x + 23) + '" y="' + (y + 38) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' +
          nm.n + '</text>'
      } else if (occ) {
        s +=
          '<rect x="' + (x + 17) + '" y="' + (y + 28) + '" width="12" height="12" rx="3" fill="#2563eb"/>'
      }
    }
    return s
  }

  /* the price pill — width computed from its label */
  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 7.0 + 24
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const row1 = cellRow([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 92)
  const row2 = cellRow([16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], 176)

  /* the fill meter: 800 units of bar stand for the 31 slots; 15 keys fill 800 × 15/31 ≈ 387 */
  const fillW = 387
  const meter =
    '<text x="88" y="248" font-size="12" fill="#64748b">n = 15 keys</text>' +
    '<text x="888" y="248" text-anchor="end" font-size="12" fill="#64748b">m = 31 slots</text>' +
    '<rect x="88" y="256" width="800" height="34" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="88" y="256" width="' + fillW + '" height="34" rx="8" fill="#2563eb"/>' +
    '<rect x="' + (88 + fillW - 8) + '" y="256" width="16" height="34" fill="#2563eb"/>' +
    '<text x="' + (88 + fillW / 2) + '" y="' + (256 + 22) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">15 keys seated</text>' +
    '<text x="' + (88 + fillW + (800 - fillW) / 2) + '" y="' + (256 + 22) + '" text-anchor="middle" font-size="12.5" fill="#1e293b">16 empty seats</text>' +
    '<text x="488" y="312" text-anchor="middle" font-size="12" fill="#334155">α = n/m = 15/31 ≈ 0.48 — the average number of keys a slot answers for</text>'

  const pills =
    pill(88, 336, 'chaining — 1 + α ≈ 1.48 probes a search', '#059669') +
    '<text x="88" y="382" font-size="12" fill="#64748b">one hash step plus a walk of expected depth α</text>' +
    pill(500, 336, 'open addressing — at most 1/(1 − α) ≈ 1.94', '#d97706') +
    '<text x="500" y="382" font-size="12" fill="#64748b">the unsuccessful search, under uniform hashing</text>'

  const contrast =
    '<rect x="88" y="408" width="800" height="96" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="104" y="434" font-size="13" font-weight="700" fill="#dc2626">the seven-slot register for contrast — α = 15/7 ≈ 2.14, over-full</text>' +
    '<text x="104" y="458" font-size="12" fill="#334155">chaining tolerates α above 1: the chains of three are real — the average search walks 1 + 2.14 ≈ 3.14</text>' +
    '<text x="104" y="478" font-size="12" fill="#334155">open addressing refuses: fifteen keys into seven slots fills the table at the seventh insert,</text>' +
    '<text x="104" y="496" font-size="12" fill="#334155">and the eighth probes forever — α under 1 is that discipline’s survival demand</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The load factor plate: the thirty-one-slot grown table drawn in two rows with fifteen occupied cells marked in blue and six one-probe keys named at their cells — Esha at slot 4, Kiran at 5, Anaya at 8, Divya at 15, Farid at 25 and Omkar at 27; a fill meter prices fifteen keys over thirty-one slots at alpha equal to fifteen thirty-firsts, about 0.48; two pills preview the chaining bill 1 plus alpha, about 1.48 probes, and the open-addressing unsuccessful bound 1 over 1 minus alpha, about 1.94; and a red-bordered contrast strip names the seven-slot register at alpha 2.14 as over-full — chaining tolerating it, open addressing refusing it." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The load factor — the grown table priced at α = 15/31 ≈ 0.48</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">n = 15 keys over m = 31 slots — the one number every search bill in this chapter is written in terms of</text>' +
    row1 +
    row2 +
    meter +
    pills +
    contrast +
    '<text x="20" y="540" font-size="12" fill="#334155">the honest half-full register: 31 is prime — the good-modulus law — and fifteen keys in thirty-one slots weigh in just under one half</text>' +
    '</svg>'
  )
}

export const blocks73a: Block[] = [
  {
    kind: 'para',
    text: 'Think back to how lesson 7.2 ended. It priced the collision rules by measuring them. Chaining on the seven-slot table walked its chains of three. Linear probing on the thirty-one-slot table averaged 2.0 probes, with the 6-cluster named as its disease. Double hashing averaged 1.53, with the second hash spreading the walk. Every one of those numbers was counted. The engine seated the roster, hop by hop, and read the census back. But a census is not a law. Can you see the problem? A table priced only by measurement is a table whose cost arrives as a surprise later. And a railway cannot budget on surprises. This lesson is where the chapter keeps its deepest promise. The numbers of the last lesson are not accidents of this roster. They are instances of arithmetic — one small division that predicts them all, a bound that caps them, and a growth move that resets the whole register when the fill runs high. The one-probe promise of the chapter’s opening now gets its price tag. And the tag is honest: it names what it assumes.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops, like a little train down the valley. Stop one: the **load factor** α. That is the one number, n over m, that measures how full the table is. Our two registers read it honestly: 15/7 ≈ 2.14, **over-full**, on the seven-slot table, and 15/31 ≈ 0.48, just under half, on the grown table. Stop two: the probe-cost formula. Open addressing’s unsuccessful search is priced at 1/(1 − α). We derive it honestly, with its assumption named as an assumption. Then the two censuses of lesson 7.2 are read against the bound. Stop three: the chaining bill, 1 + α, priced on both registers — 3.14 before the growth, 1.48 after. Stop four: **rehashing** itself. The table grows 7 → 31, and every key is re-seated by the same division hash, walked key by key. Then the after-census is read with the birthday honesty it demands. Stop five: the growth law. That is the **amortized** argument — the reading that charges the O(n) rehash across the inserts that caused it. The doubling ladder keeps every insert O(1) on average. Keep the map in view — each stop is a small one. The examination thread is the α arithmetic throughout: given n and m, the expected probes. That is the standing GATE family this lesson drills cold.',
  },
  {
    kind: 'para',
    text: 'Before any arithmetic begins, set the standing state. The roster is the fifteen PNRs of the Amba Valley Railway, Anaya 41207 through Omkar 49751. Each passenger is named for their booking. Lesson 7.1 seated them by the division method h(k) = k mod 7. The census has stood since. Slots 0, 2 and 6 hold chains of three: Bhaskar, Chinmay and Kiran on slot 0; Esha, Harsh and Omkar on slot 2; Farid, Gauri and Indrayani on slot 6. Slots 3 and 5 hold the pairs Divya with Jayant and Anaya with Niraja. Slots 1 and 4 hold the lone keys Mandar and Lalita. So five of seven slots collide. Lesson 7.2 then grew the substrate to thirty-one slots for the probing disciplines. **The refusal** — open addressing’s flat no when every cell is taken — demanded it, since fifteen keys cannot live in seven cells. And the engine’s censuses there are the witnesses this lesson will read against the law: linear probing’s 2.0 with the 6-cluster, and double hashing’s 1.53. Nothing here invents a number. Every census was computed in the earlier seats. The arithmetic of this lesson predicts what they measured. Read the census once more; it is the ground every law of this chapter stands on.',
  },

  { kind: 'heading', text: 'The load factor — how full the table is' },

  {
    kind: 'para',
    text: 'Every cost law in this chapter is written in one variable. And the variable is a single division. Think of cookies shared out among plates. How many cookies does each plate hold? That one little number tells you how crowded the jar was. The load factor α of a hash table with m slots holding n keys is α = n/m: the average number of keys per slot. That is the whole definition, and it deserves a slow reading. Suppose the fifteen-passenger roster sits in a thirty-one-slot table. Then each slot answers for 15/31 ≈ 0.48 keys on average. That is not quite half a key a slot — the honest **half-full register**. Now suppose the same roster crowds the seven-slot table. Each slot answers for 15/7 ≈ 2.14 keys. That is more than two keys a slot — a register that is over-full in the strict sense that there are more keys than slots. So the load factor is a density. It says nothing about which key sits where. It says everything about how hard the average slot is working. Under **the uniform-hashing ideal** of lesson 7.1 — each key equally likely to land in any slot, independently of the others — the chain hanging off a given slot holds exactly α keys in expectation. That is the bridge from density to search cost. Both disciplines’ bills will come out as functions of α, and of nothing else.',
  },
  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\dfrac{n}{m}',
    note: 'n keys seated in m slots — the average number of keys one slot answers for. Every search-cost law in the chapter is written in this one little number.',
  },
  {
    kind: 'para',
    text: 'Why thirty-one slots? And why is the honest reading 0.48, not exactly one half? Here is the reason. The modulus law of lesson 7.1 still stands. The division method wants a prime. Not a power of two. Not a power-of-two’s next-door neighbour either. Why? A power-of-two modulus keeps only the low bits of the key. The PNR’s leading digits would vanish from the slot. Now, a thirty-slot table would seat the roster at exactly α = 0.5. But 30 is composite. And it sits right beside 32, a power of two. The good-modulus honesty skips it. 31 is prime, honest under division, and seats the same fifteen keys at 15/31 ≈ 0.48. The chapter’s witnesses were chosen once, in lesson 7.1. This lesson inherits them: seven slots for the over-full chain register, thirty-one for the grown one. No third modulus appears. And the half-full language is honest arithmetic, not a rounding. 0.48 is what fifteen keys in thirty-one prime slots actually weigh.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE LOAD FACTOR — how full the register is, one division',
    text: 'The load factor of a hash table is said to be α = n/m, where n is the number of keys stored and m the number of slots. In five-year-old words: it is keys per slot — how many cookies each plate carries. Three readings, three honest registers. The seven-slot table at 15/7 ≈ 2.14 is over-full — more keys than slots. That is a state only chaining can tolerate, since a chain may be as long as it pleases while a cell holds exactly one key. The grown table at 15/31 ≈ 0.48 is the chapter’s working register, just under half full. And any open-addressed table demands α under 1 on principle — lesson 7.2’s refusal witnessed it: the table filled at the seventh insert, and the eighth probed forever. Under the uniform-hashing ideal the expected chain length at any slot is α. That is the bridge from density to cost.',
  },
  {
    kind: 'figure',
    caption: 'The α plate: the grown thirty-one-slot table, with its fifteen occupied cells marked — the open-addressing census, one key a cell. Six one-probe keys are named at their seats. The fill meter prices n = 15 over m = 31 at α = 15/31 ≈ 0.48. The two search bills of the next sections are previewed as pills. And the seven-slot over-full register stands in the contrast strip, with the refusal named.',
    svg: ds73LoadFactorSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate in three passes. Each pass is one of the lesson’s claims. First, the cells. Fifteen of thirty-one are occupied. Under open addressing, that occupancy is the load factor drawn literally: every cell holds one key at most. So the fraction of filled cells is exactly n/m. The drawing and the division agree by construction. Six keys are named. Each is a one-probe passenger of the double-hashing census: Esha at 4, Kiran at 5, Anaya at 8, Divya at 15, Farid at 25, Omkar at 27. The nine unnamed occupied cells hold the rest of the roster. Which discipline seated them matters not at all to α — and that is the point. Second, the meter. Fifteen keys fill 15/31 of the bar. The number 0.48 is that fraction read as a decimal. It is the density, nothing more mystical. Third, the pills and the strip. The two bills previewed there — chaining at 1 + α ≈ 1.48, open addressing at 1/(1 − α) ≈ 1.94 — are the laws of the next two stops. And the seven-slot strip is the register those laws refuse: over-full, tolerated by chains alone. That is the whole plate, read honestly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'load factor', def: 'α = n/m — the average number of keys one slot answers for, like cookies per plate. It is the density gauge every search bill in the chapter is written in terms of, and the examination register’s favourite one-step division.' },
      { term: 'over-full register', def: 'a table with α above 1 — more keys than slots. Chaining tolerates it, since a chain may be as long as it pleases. Open addressing cannot live there at all — lesson 7.2’s refusal witnessed the eighth insert probing forever.' },
      { term: 'the half-full register', def: 'this chapter’s working register: fifteen keys in thirty-one slots, α = 15/31 ≈ 0.48 — just under one key per two slots, with walks priced under two probes by both disciplines’ laws.' },
      { term: 'the uniform-hashing ideal', def: 'the assumption — say it slowly, it is an assumption — that a key’s probe sequence is equally likely to be any ordering of the m slots. It is open addressing’s share of lesson 7.1’s simple uniform hashing. No implementable discipline keeps it. Double hashing approximates it best.' },
      { term: 'the refusal', def: 'open addressing’s survival demand: α under 1. With every cell holding at most one key, a full table has nowhere left to probe. Fifteen keys into seven slots fill the table at the seventh insert — and the eighth never lands.' },
      { term: 'rehash', def: 'the growth move: build the bigger table, keep the same division hash under the new modulus, re-seat every key once — O(n), fifteen re-seats on this roster — and retire the old table.' },
      { term: 'the amortized reading', def: 'the cost view that prices a whole sequence, not one operation — the total divided by the count, like one big bill split across many meals. Under this reading, the doubling table’s inserts stay O(1) on average despite their occasional census-sized spikes.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The load factor, computed on both registers',
    steps: [
      'Take the seven-slot register first. Here n = 15 keys — the full PNR roster, Anaya 41207 through Omkar 49751. And m = 7 slots: the division table whose census lesson 7.1 pinned.',
      'So, divide. α = n/m = 15/7 = 2.1428… ≈ 2.14. Each slot answers for just over two keys. And the census agrees in the mean: three slots hold chains of three, two hold pairs, two hold lone keys. The average of that census is exactly the 2.14 the division prints.',
      'Now, the grown register: the same n = 15 keys, m = 31 slots. Then α = 15/31 = 0.4838… ≈ 0.48 — just under one key per two slots. That is the honest half-full register the rest of the chapter prices.',
      'Check the discipline tolerance. Chaining lives on both registers — chains may be as long as they like, and the 2.14 register’s chains of three are the standing proof. Open addressing lives only on the second. Its cells hold one key each. So n no more than m is survival, and α under 1 is the demand — the refusal of lesson 7.2, witnessed at the eighth insert.',
      'Hence the one-line summary the desk keeps on the wall: the load factor is the table’s density, and density decides the bill. 2.14 buys a 3.14-deep average walk on the chains — the third stop prices it. 0.48 buys walks under two probes.',
    ],
    answer: 'α = 15/7 ≈ 2.14 on the seven-slot register — over-full, chaining’s country alone; α = 15/31 ≈ 0.48 on the grown register — the honest half-full working table both disciplines can live on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One number prices the whole chapter — the exchange rate',
    text: 'Here is the structural fact that makes α worth a lesson of its own. Every search cost in this chapter is a function of α alone, and of nothing else. That means: chaining successful, chaining unsuccessful, open addressing unsuccessful, open-addressed insert. Not the roster’s names. Not the PNRs’ digits. Not which slots happened to collide. Given n and m, the bills are decided before a single key is hashed. That is why the examination register loves this arithmetic. “Given n and m, compute the expected probes” is a standing family precisely because it has a one-step answer. And it is why the implementer’s only lever is growth policy. The bills cannot be argued with. But α can be changed. And at fixed n, the only way to change α is to grow m. The rehash of this lesson’s second half is that lever, pulled once, at a cost this lesson will price honestly.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three α misreads, named before they cost marks',
    text: 'First: α is n/m — keys per slot — never m/n. The seven-slot register’s α is 15/7 ≈ 2.14, not 7/15. An inverted reading calls the over-full register two-thirds empty. It misses the refusal entirely. Second: α is not a collision probability. At α = 0.48 the grown table still collided all over — lesson 7.2’s probe walks began at homes that were taken. The birthday arithmetic of lesson 7.1 promises collisions at far lower densities than half. α counts keys per slot, never the chance of a clash. Third: α under 1 promises nothing about any individual search. It is an average. The guarantees ride the uniform-hashing assumption and speak in expectation. And the longest chain on the grown register will prove, in this lesson’s own census, to be exactly as long as it was before the growth. The honest slogan: α decides the average, never the walk. Each of the three misreads is easy to avoid, once you can name it.',
  },
  {
    kind: 'para',
    text: 'The gauge is set, and the misreads are fenced. What remains is the law the gauge feeds. Ask the tiny question: if the average chain holds α keys, what does a search cost? The two disciplines answer with two formulas. The probe walk gets 1/(1 − α). The chain walk gets 1 + α. Both answers keep the chapter’s honesty. The derivation names its assumption before it counts. And the witnesses of lesson 7.2 are read against the bound, not swallowed by it. The probe walk comes first, and it is smaller than it looks.',
  },
]

/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part B: the
   MIDDLE third of the lesson — the probe-cost formula 1/(1 − α)
   derived honestly (the uniform-hashing assumption named as an
   assumption, the geometric sketch as a derivation block), the two
   witnesses of lesson 7.2 read against the bound (linear 2.0 just
   over, double 1.53 well under), the fill-point arithmetic at 0.48,
   0.5 and 0.9, and the chaining bill 1 + α priced on both registers
   (3.14 over-full, 1.48 grown) — closing on the hand-off to the
   rehash walk. */

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'The probe-cost formula — the unsuccessful search priced at 1/(1 − α)' },

  {
    kind: 'para',
    text: 'State the claim before deriving it. And state its terms with care. In an open-addressed table with load factor α under 1, under the uniform-hashing assumption, an unsuccessful search examines at most 1/(1 − α) slots on average. What is an unsuccessful search? It is the walk that looks for a key the table does not hold. It stops at the first empty cell. At the chapter’s working register, α = 15/31 ≈ 0.48, that is 1/(1 − 0.48) ≈ 1.94 probes. Under two probes, for a search that fails. The number deserves suspicion — and the suspicion is the lesson. The 1.94 is not a fact about our roster. It is a fact about an idealized table, one whose probe sequences behave like random orderings of the slots. The honest derivation shows exactly where the idealism enters. So name the assumption now, once, plainly. Keep that flag in view through the whole derivation. **Uniform hashing** says each key’s probe sequence is equally likely to be any of the orderings of the m slots. No implementable discipline achieves it. Linear probing has one step and builds clusters. Double hashing comes closest. And the formula’s honest use is as a bound the real censuses are read against — never as a cap they are promised to fit under.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{unsuccessful}} \\;\\le\\; \\frac{1}{1-\\alpha}',
    note: 'open addressing under uniform hashing. At the working register α = 15/31, the bound prices a failing search at 31/16 = 1.9375 ≈ 1.94 probes.',
  },
  {
    kind: 'derivation',
    title: 'Why 1/(1 − α) — the geometric sketch, with the idealism on the label',
    statement: 'An unsuccessful search probes cells until it finds an empty one. Price the walk probe by probe, under the uniform-hashing assumption. Keep every overcount honest.',
    steps: [
      {
        label: 'The first probe is certain',
        formula: '1',
        explanation: 'Every search, successful or not, makes the first probe. The hash is computed and its cell read. The bill opens at exactly 1, always.',
      },
      {
        label: 'The second probe fires with probability α',
        formula: '1 \\cdot \\alpha',
        explanation: 'The first cell is occupied with probability n/m = α. With fifteen keys in thirty-one slots, that is just under half. Only an occupied cell forces the walk onward. So the expected second probe costs α.',
      },
      {
        label: 'Each further probe costs at most another α',
        formula: '1 \\cdot \\alpha \\cdot \\alpha \\cdot \\;\\cdots',
        explanation: 'After j occupied cells, the next probe fires with probability (n − j)/(m − j). Each of these shrinking fractions is at most n/m = α. Bounding every step by α is where the estimate becomes an overcount. The bound form of the law is the honesty, not a slip.',
      },
      {
        label: 'Sum the geometric series',
        formula: '1 + \\alpha + \\alpha^{2} + \\cdots \\;=\\; \\frac{1}{1-\\alpha}',
        explanation: 'The probe count is at most the geometric sum with ratio α. And a **geometric series** — each term a fixed ratio times the one before — sums to 1/(1 − α). The walk is priced by its ratio. The ratio is the density.',
      },
      {
        label: 'Read it at the register',
        formula: '\\frac{1}{1-\\frac{15}{31}} = \\frac{31}{16} = 1.9375',
        explanation: 'At α = 15/31 the bound is 31/16 = 1.9375 ≈ 1.94. That is the working register’s failing search, priced under two probes.',
      },
    ],
    result: 'An unsuccessful open-addressed search examines at most 1/(1 − α) slots on average under uniform hashing — at the chapter’s register, $\\frac{31}{16} = 1.9375 \\approx 1.94$ probes.',
  },
  {
    kind: 'para',
    text: 'Now read the bound against the two censuses the engine already measured. This is where the honesty pays its keep. Double hashing averaged 1.53 probes on the fifteen inserts. That is comfortably under the 1.94 bound — exactly as it should be. Why? The second hash’s step is the closest practical approximation to uniform hashing the chapter has met. Linear probing averaged 2.0 — a touch over the bound. And the overage is not mathematics broken. It is an assumption broken. Linear probing’s single step builds the **primary cluster** — the 6-run of consecutive occupied cells that lesson 7.2 named. Inside a cluster, the walk’s next cell is more likely to be occupied than α says. The assumption of an unbiased walk is precisely what clustering violates. And the violation prices itself at roughly a quarter of a probe on this register. So the bound is a promise made to tables that keep the assumption. The witnesses are the display case. A discipline that approximates the assumption rides under. A discipline that breaks it pays a small premium over. That is the honest reading of every number in the comparison. Hold the two censuses and the bound together; the comparison is the lesson. And it is why the chapter carries linear probing with a caution label rather than a verdict.',
  },
  {
    kind: 'table',
    caption: 'The bound against the witnesses — every row on the grown table at α = 15/31 ≈ 0.48, the honest half-full register',
    head: ['The walk', 'The bill', 'Against the bound 1.94', 'The honest reading'],
    rows: [
      ['open addressing, unsuccessful — the bound', 'at most 1/(1 − α) = 31/16 ≈ 1.94', 'the bound itself', 'under uniform hashing — an assumption, and it is named as one, right on the label'],
      ['linear probing — the engine census', '2.0 probes on average', 'just over, by 0.06', 'clustering breaks the assumption — the 6-run is the measured premium'],
      ['double hashing — the engine census', '1.53 probes on average', 'well under, by 0.41', 'the second hash’s step approximates uniform hashing, and rides under'],
      ['chaining — the next section’s law', '1 + α ≈ 1.48', 'a different discipline, its own law', 'the chain walk, not the probe walk — priced by its own bill'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bound computed at three fill points',
    steps: [
      'Take the working register and keep it as a fraction. α = 15/31, so 1 − α = 16/31. Then the bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
      'So, at half full — the theory’s idealized register, α = 0.5 — the same division gives 1/(1 − 0.5) = 1/0.5 = 2 probes. That is the classic half-full bill, and the reason half-full tables are the textbook’s favourite exhibit.',
      'Now, push the fill and watch the shape. At α = 0.8 the bound is 1/0.2 = 5 probes. At α = 0.9 it is 1/0.1 = 10. The bill has quintupled from half full, while the table gained less than half again its fill.',
      'Check the limit honestly. The bound is a geometric sum, 1 + α + α² + ⋯ — flat and friendly while α is small, walling upward as α climbs to 1. At α = 1 it divides by zero. That is the refusal itself in arithmetic form: a completely full open-addressed table has no empty cell at which a failing search could stop.',
      'Hence the desk’s rule, stated without magic: rehash while the register is comfortable. The chapter’s rung lands at 0.48, where the bound is under two probes. And no table of this book is ever allowed near 0.9, where the bill is ten.',
    ],
    answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 5 at α = 0.8; 10 at α = 0.9 — the geometric wall: the fuller the table, the steeper the bill, and the refusal at α = 1 is a division by zero.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROBE-COST LAW — 1/(1 − α), with its assumption on the label',
    text: 'Under uniform hashing — each key’s probe sequence equally likely to be any ordering of the slots — an unsuccessful open-addressed search at load factor α under 1 examines at most 1/(1 − α) slots on average. And so does an insert. Why? An insert is a failing search followed by one write. The bound is written in α alone. At the chapter’s register it prices both walks at 31/16 = 1.9375 ≈ 1.94 probes. Two honest footnotes ride the law. First, the assumption is an idealization. No implementable discipline is truly uniform. Linear probing’s census (2.0, just over) against double hashing’s (1.53, well under) is the chapter’s measured display of what breaking or keeping the assumption costs. Second, the successful-search version of the law carries a gentler logarithmic form. Its derivation belongs to the Algorithms book’s register — cross-referenced at this lesson’s close, and never re-derived here.',
  },
  {
    kind: 'para',
    text: 'The shape of the formula deserves one more look. It is the reason this lesson exists at all. Between α = 0.48 and α = 0.9 the bound multiplies by more than five — from 1.94 to 10. And the table has not even doubled its fill. So the bill is not proportional to the crowd. It is proportional to the crowd’s squeeze on the empty cells. The last empty tenth of a table is the most expensive real estate in the structure. That asymmetry is the whole argument for rehashing early. The desk does not wait for the table to fill. It waits for the bound to climb. And the bound climbs gently at half full, violently near full. Before the rehash itself, one more law must be priced. It behaves quite differently. The chain walk’s bill grows gently, linearly. It can even live where α passes 1. That is the chaining formula, and it is the plainest arithmetic in the chapter.',
  },

  { kind: 'heading', text: 'The chaining bill — 1 + α on both registers' },

  {
    kind: 'para',
    text: 'Chaining’s walk is a chain walk. The price is just as plain. To find a key, the search computes the hash — one step, the division itself. Then it walks the chain at the hashed slot, comparing keys as it goes. Under the uniform-hashing ideal the chain at any slot holds α keys in expectation. So the unsuccessful search — which must walk the whole chain to its end before concluding the key is absent — examines α expected keys, plus the one hash step. The bill is 1 + α. The successful search carries the same classical form. The law prices it at 1 + α as well: one step for the hash, and a walk averaged over the chain’s depth. One honest footnote belongs beside the equality. With keys inserted at the chain’s head, the tight average-case walk works out to about half the expected chain. So the 1 + α the register pins is the coarse classical statement — kept deliberately, because it is the form the examination world expects, and the bound the over-full register must pay in the worst honest reading. The chapter prices both walks at 1 + α, and keeps the footnote where it can be seen.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{chaining}} \\;\\approx\\; 1 + \\alpha',
    note: 'the chaining bill — successful and unsuccessful alike in the classical statement. One hash step plus a walk of expected depth α: 3.14 on the seven-slot register, 1.48 on the grown one.',
  },
  {
    kind: 'para',
    text: 'Price it on the over-full register first. That register is where the formula earns its honesty. With α = 15/7 ≈ 2.14, the chaining bill is 1 + 2.14 ≈ 3.14. Three-plus steps for an average find, on a table that holds more than twice as many keys as slots. The census said as much before the formula did. Three chains of three are real walking distance from an average of 3.14. And the worst walk is worse still. Kiran 47187 rides slot 0 third in his chain, behind Bhaskar and Chinmay. So the unlucky search for Kiran walks the whole chain of three before the find. Nothing about the 3.14 is a failure. Chaining tolerates α above 1 precisely because its chains may be as long as they please. A 3.14 average on an over-full table is the honest bill for the crowding. But the desk reads a 3.14 and asks the implementer’s question: can the number be improved without improving the roster? The formula answers: only through α. And α moves only when m moves.',
  },
  {
    kind: 'para',
    text: 'On the grown register the same law reads 1 + 0.48 ≈ 1.48. One hash step, and on average under half a comparison past it. The arithmetic is a straight subtraction of crowding. The walk component fell from 2.14 expected keys to 0.48 expected keys. Why? The seats went from seven to thirty-one, while the roster stood still. This is the first glimpse of what the rehash buys. And it deserves a careful phrasing. The 1.48 is the expected bill on a chaining table of thirty-one slots holding the roster — the register this lesson will actually build in its second half, walked key by key, with an honest census of its own. The comparison table below sets the two registers side by side. Its last row is the deepest row: the worst walk. On the seven-slot register the longest chain is 3. On the grown register the engine’s census — computed in the next section, and worth the walk — finds the longest chain still 3. The average fell by more than half. The extreme did not fall at all. Both numbers are honest. And holding them together without flinching is what this chapter means by O(1)-honest.',
  },
  {
    kind: 'table',
    caption: 'The chaining bill on both registers — the law 1 + α, the census, and the worst walk, side by side',
    head: ['The register', 'α', 'The bill 1 + α', 'The worst walk', 'The honest reading'],
    rows: [
      ['seven slots, fifteen keys', '15/7 ≈ 2.14', '1 + 2.14 ≈ 3.14', 'the chain of 3 — Kiran, third at slot 0', 'over-full and tolerated: chains may grow as they please, and the average pays for the crowding'],
      ['thirty-one slots, fifteen keys', '15/31 ≈ 0.48', '1 + 0.48 ≈ 1.48', 'still a chain of 3 — slot 25, the next section’s census', 'the grown register: the average halves twice over, while the extreme keeps its length'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The exchange rate, read in one line — four bills, one variable',
    text: 'Set the chapter’s four walks side by side at the working register. The O(1) promise becomes four numbers on one line. The chaining search: 1 + α ≈ 1.48. The open-addressing unsuccessful search and the insert: at most 1/(1 − α) ≈ 1.94. The measured double-hashing census: 1.53, riding under its bound. The measured linear census: 2.0, riding just over. Every number is a function of α, and of the discipline’s distance from the uniform-hashing ideal. Nothing else enters. On the over-full register the same line reads: chaining 1 + 2.14 ≈ 3.14, tolerated; open addressing refused outright — the bound divides by a negative number that has no meaning, because the table has no empty cells. The implementer’s lever follows immediately. The only variable in every bill is α. The only way to move α at a fixed roster is to grow m. And the only question left is what growth costs. That question is the rehash. It is answered with a walk, a census and an amortized ledger in the second half of this lesson.',
  },
  {
    kind: 'para',
    text: 'The gauge is priced. The bound is derived, with its assumption on the label. The chain walk has its bill on both registers. Now notice what no law in this section can do: change α. The laws describe the register. They do not improve it. The improvement is a move. Allocate the bigger table. Keep the same division hash under the bigger modulus. Re-seat every key. That move is the rehash. It costs O(n), and it is walked key by key in the next section. And the register it leaves behind — 2.14 fallen to 0.48 — is the one every bill in this chapter has been quietly pricing all along. The next section pulls the lever.',
  },
]

/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part C: the
   builders ds73RehashSvg() (the 7 → 31 growth: the seven-slot
   register with its chains, the rehash arrow naming fifteen re-seats
   once, and the grown register with the census badges — ten used, six
   lone, four colliding, the chain of three intact at slot 25),
   ds73CostFormulaSvg() (solution — the 1/(1 − α) curve with the four
   bills marked at α = 0.48 and the wall at 0.9) and
   ds73DoublingLadderSvg() (solution — the rungs 1 + 2 + 4 + 8 + 16 =
   31 against the 32 inserts, the per-insert spikes and the amortized
   line) + the LAST third: the rehash walked key by key, the fated
   families arithmetic, the growth law and the amortized ledger, the
   GATE lens, the quiz (pinned key [2, 0, 3, 0, 4]) and the exercises
   (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE REHASH PLATE — the growth 7 → 31. Above: the seven-slot        */
/* register with every chain drawn (the three chains of three, the    */
/* two pairs, the two lone keys) at α = 15/7 ≈ 2.14. Middle: the      */
/* growth arrow — the same division hash under the bigger modulus,    */
/* fifteen re-seats, once, O(n). Below: the thirty-one-slot register  */
/* with the used seats colour-coded — emerald lone keys, amber        */
/* colliding pairs, the warning-red chain of three at slot 25 — the   */
/* census pills, the colliding families and the birthday honesty.     */
/* ------------------------------------------------------------------ */
function ds73RehashSvg(): string {
  const W = 980
  const H = 560

  /* the seven-slot register, chains in roster order */
  const before: string[][] = [
    ['Bhaskar', 'Chinmay', 'Kiran'],
    ['Mandar'],
    ['Esha', 'Harsh', 'Omkar'],
    ['Divya', 'Jayant'],
    ['Lalita'],
    ['Anaya', 'Niraja'],
    ['Farid', 'Gauri', 'Indrayani'],
  ]

  let beforeSvg = ''
  for (let j = 0; j < 7; j++) {
    const x = 88 + j * 114
    beforeSvg +=
      '<rect x="' + x + '" y="92" width="104" height="30" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>' +
      '<text x="' + (x + 52) + '" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">slot ' + j + '</text>'
    for (let c = 0; c < before[j].length; c++) {
      const cy = 132 + c * 24
      beforeSvg +=
        '<rect x="' + x + '" y="' + cy + '" width="104" height="22" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + (x + 52) + '" y="' + (cy + 15.5) + '" text-anchor="middle" font-size="12" fill="#334155">' + before[j][c] + '</text>'
    }
  }

  /* the grown register: seat kind by census — lone, pair, the chain of three */
  const lone = [5, 6, 8, 16, 26, 27]
  const pair = [4, 15, 29]
  const chainLen: { [slot: number]: number } = {
    4: 2, 5: 1, 6: 1, 8: 1, 15: 2, 16: 1, 25: 3, 26: 1, 27: 1, 29: 2,
  }

  let afterSvg = ''
  for (let sl = 0; sl < 31; sl++) {
    const x = 88 + sl * 27
    const used = chainLen[sl] !== undefined
    const stroke = !used ? '#94a3b8' : sl === 25 ? '#dc2626' : pair.includes(sl) ? '#d97706' : '#059669'
    afterSvg +=
      '<rect x="' + x + '" y="316" width="26" height="34" rx="3" fill="' + (used ? '#e2e8f0' : '#ffffff') +
      '" stroke="' + stroke + '" stroke-width="' + (used ? '1.6' : '1') + '"/>' +
      '<text x="' + (x + 13) + '" y="337" text-anchor="middle" font-size="12" fill="#64748b">' + sl + '</text>'
    if (used) {
      afterSvg +=
        '<text x="' + (x + 13) + '" y="364" text-anchor="middle" font-size="12" font-weight="700" fill="' + stroke + '">' +
        chainLen[sl] + '</text>'
    }
  }

  const censusPill = (x: number, label: string): string => {
    const w = label.length * 6.8 + 22
    return (
      '<rect x="' + x + '" y="384" width="' + w + '" height="26" rx="13" fill="#7c3aed"/>' +
      '<text x="' + (x + w / 2) + '" y="401.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const pills =
    censusPill(88, '10 of 31 slots used') +
    censusPill(253, '6 lone keys') +
    censusPill(364, '4 colliding slots') +
    censusPill(515, 'longest chain still 3 — slot 25')

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rehash plate: above, the seven-slot register at alpha 2.14 with slot 0 holding Bhaskar, Chinmay and Kiran, slot 1 holding Mandar, slot 2 holding Esha, Harsh and Omkar, slot 3 holding Divya and Jayant, slot 4 holding Lalita, slot 5 holding Anaya and Niraja, and slot 6 holding Farid, Gauri and Indrayani; a growth arrow names the move — allocate thirty-one slots, re-seat every key by the same division hash under the new modulus, fifteen re-seats once, order n; below, the thirty-one-slot register at alpha 0.48 with ten used seats colour-coded — emerald lone keys at 5, 6, 8, 16, 26 and 27, amber colliding pairs at 4, 15 and 29, and the warning-red chain of three at slot 25 — with census pills naming ten of thirty-one slots used, six lone keys, four colliding slots, and the longest chain still three, and the birthday honesty named: the average falls, the longest chain need not." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The rehash — the table grown 7 → 31, every key re-seated by the same division hash</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">h(k) = k mod 7 becomes h(k) = k mod 31 · fifteen re-seats, once — O(n) · the load factor falls 2.14 → 0.48</text>' +
    '<text x="20" y="78" font-size="13" font-weight="700" fill="#334155">BEFORE — the seven-slot register · α = 15/7 ≈ 2.14 · five of seven slots collide</text>' +
    beforeSvg +
    '<text x="490" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">REHASH — allocate 31 slots · re-seat every key by h(k) = k mod 31</text>' +
    '<line x1="300" y1="256" x2="676" y2="256" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="676,250 690,256 676,262" fill="#2563eb"/>' +
    '<text x="490" y="276" text-anchor="middle" font-size="12" fill="#64748b">the same division hash, a bigger modulus · fifteen re-seats, once — O(n) · no key changes, only its seat</text>' +
    '<text x="20" y="300" font-size="13" font-weight="700" fill="#334155">AFTER — the grown register · α = 15/31 ≈ 0.48 · the average falls, the longest chain need not</text>' +
    afterSvg +
    '<text x="650" y="364" text-anchor="middle" font-size="12" fill="#64748b">chain length at the seat</text>' +
    pills +
    '<text x="88" y="436" font-size="12" fill="#334155">the colliding families: slot 4 — Esha · Harsh · slot 15 — Divya · Jayant · slot 29 — Bhaskar · Chinmay</text>' +
    '<text x="88" y="456" font-size="12" fill="#334155">slot 25 — Farid · Gauri · Indrayani: the old slot-6 chain, intact through the growth</text>' +
    '<text x="88" y="476" font-size="12" fill="#334155">the six lone keys: Kiran at 5 · Niraja at 6 · Anaya at 8 · Mandar at 16 · Lalita at 26 · Omkar at 27</text>' +
    '<text x="88" y="502" font-size="12" font-weight="700" fill="#dc2626">the birthday honesty: the guarantees are on average, not per slot</text>' +
    '<text x="88" y="520" font-size="12" font-weight="700" fill="#dc2626">the average fell 2.14 → 0.48, and the longest chain kept its length</text>' +
    '<text x="20" y="540" font-size="12" fill="#334155">the bills after: chaining 1 + 0.48 ≈ 1.48 · open addressing, unsuccessful — at most 1/(1 − 0.48) ≈ 1.94, the refusal lifted</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST CURVE (solution figure) — the bound 1/(1 − α) from empty  */
/* to 90% full, the dashed chaining line 1 + α on the gentle slope,  */
/* the working register’s vertical line at α = 15/31 carrying the     */
/* four bills (the bound 1.94 and double hashing’s 1.53 on the left, */
/* linear probing’s 2.0 just over and chaining’s 1.48 on the right), */
/* the half-full and 90% reference points, and the wall panel.        */
/* ------------------------------------------------------------------ */
function ds73CostFormulaSvg(): string {
  const W = 960
  const H = 500
  const x = (a: number): number => 84 + (a / 0.92) * 552
  const y = (c: number): number => 408 - c * 30

  let grid = ''
  for (let c = 1; c <= 10; c++) {
    grid +=
      '<line x1="84" y1="' + y(c) + '" x2="636" y2="' + y(c) + '" stroke="#e2e8f0" stroke-width="1"/>' +
      '<text x="76" y="' + (y(c) + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + c + '</text>'
  }
  let ticks = ''
  for (let i = 0; i <= 9; i++) {
    const a = i / 10
    ticks +=
      '<line x1="' + x(a) + '" y1="408" x2="' + x(a) + '" y2="413" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + x(a) + '" y="428" text-anchor="middle" font-size="12" fill="#64748b">' + a.toFixed(1) + '</text>'
  }

  const curvePts: string[] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.05
    curvePts.push(x(a).toFixed(1) + ',' + y(1 / (1 - a)).toFixed(1))
  }
  const chainPts = x(0).toFixed(1) + ',' + y(1).toFixed(1) + ' ' + x(0.9).toFixed(1) + ',' + y(1.9).toFixed(1)

  /* the register line at α = 15/31, with the four bills as side ticks */
  const xr = x(15 / 31)
  const register =
    '<line x1="' + xr + '" y1="90" x2="' + xr + '" y2="408" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.9375) + '" x2="' + (xr - 4) + '" y2="' + y(1.9375) + '" stroke="#2563eb" stroke-width="2.5"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.5333) + '" x2="' + (xr - 4) + '" y2="' + y(1.5333) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(2.0) + '" x2="' + (xr + 30) + '" y2="' + y(2.0) + '" stroke="#d97706" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(1.4839) + '" x2="' + (xr + 30) + '" y2="' + y(1.4839) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.9375) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">the bound — 1.94</text>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.5333) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#059669">double hashing — 1.53</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(2.0) + 10) + '" font-size="12" font-weight="700" fill="#d97706">linear probing — 2.0, just over</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(1.4839) + 16) + '" font-size="12" font-weight="700" fill="#059669">chaining — 1.48</text>' +
    '<text x="' + xr + '" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the register — α = 0.48</text>'

  /* reference points on the curve: half full and 90% full */
  const refs =
    '<circle cx="' + x(0.5) + '" cy="' + y(2) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.5) + 8) + '" y="' + (y(2) - 8) + '" font-size="12" fill="#dc2626">half full — 2</text>' +
    '<circle cx="' + x(0.9) + '" cy="' + y(10) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.9) - 10) + '" y="' + (y(10) + 4) + '" text-anchor="end" font-size="12" fill="#dc2626">90% full — 10</text>'

  const panel =
    '<rect x="660" y="76" width="280" height="332" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="676" y="102" font-size="13" font-weight="700" fill="#dc2626">THE WALL</text>' +
    '<text x="676" y="126" font-size="12" fill="#334155">the bill is priced by the squeeze on</text>' +
    '<text x="676" y="144" font-size="12" fill="#334155">the empty cells, not by the crowd:</text>' +
    '<text x="676" y="172" font-size="12" font-weight="700" fill="#1e293b">α = 0.48 → 1.94 probes</text>' +
    '<text x="676" y="196" font-size="12" font-weight="700" fill="#1e293b">α = 0.50 → 2</text>' +
    '<text x="676" y="220" font-size="12" font-weight="700" fill="#1e293b">α = 0.80 → 5</text>' +
    '<text x="676" y="244" font-size="12" font-weight="700" fill="#1e293b">α = 0.90 → 10</text>' +
    '<text x="676" y="272" font-size="12" fill="#334155">at α = 1 the bound divides by zero:</text>' +
    '<text x="676" y="290" font-size="12" fill="#334155">no empty cell to stop a failing walk.</text>' +
    '<text x="676" y="318" font-size="12" fill="#334155">the register’s four bills — 1.48, 1.53,</text>' +
    '<text x="676" y="336" font-size="12" fill="#334155">1.94 and 2.0 — bunch under two probes:</text>' +
    '<text x="676" y="354" font-size="12" fill="#334155">the O(1) promise, read in numbers.</text>' +
    '<text x="676" y="382" font-size="12" fill="#334155">α above 1 is chaining’s country alone —</text>' +
    '<text x="676" y="400" font-size="12" fill="#334155">the 3.14 bill sits off this scale.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The probe-cost curve: the open-addressing unsuccessful bound 1 over 1 minus alpha, drawn in blue, climbing from one probe at empty to two at half full, five at 80% full and ten at 90% full, with the dashed green chaining line 1 plus alpha riding the gentle slope below it; a vertical dashed line at the working register alpha 0.48 carries four marked bills — the bound 1.94 and double hashing’s census 1.53 on the left, linear probing’s census 2.0 just over the bound and chaining’s 1.48 on the right; a wall panel lists the fill-point bills and names the division by zero at alpha 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The probe-cost curve — 1/(1 − α), the witnesses marked at the register</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">both laws of the lesson on one plate: the probe walk’s bound in blue, the chain walk’s bill dashed in green</text>' +
    grid +
    '<line x1="84" y1="408" x2="636" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    '<line x1="84" y1="76" x2="84" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    ticks +
    '<text x="360" y="452" text-anchor="middle" font-size="12" fill="#64748b">the load factor α — keys per slot</text>' +
    '<text x="40" y="242" transform="rotate(-90 40 242)" text-anchor="middle" font-size="12" fill="#64748b">expected probes</text>' +
    '<line x1="' + x(0.9) + '" y1="' + y(1.9) + '" x2="648" y2="' + y(1.9) + '" stroke="#e2e8f0" stroke-width="1"/>' +
    '<polyline points="' + chainPts + '" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="7 5"/>' +
    '<polyline points="' + curvePts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
    register +
    refs +
    '<text x="636" y="70" text-anchor="end" font-size="12" fill="#2563eb">open addressing, unsuccessful — at most 1/(1 − α)</text>' +
    '<text x="96" y="396" font-size="12" fill="#059669">chaining — 1 + α</text>' +
    panel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE DOUBLING LADDER (solution figure) — left: the rungs, the       */
/* re-seating work at each growth of a table that doubles (grow to 2  */
/* re-seats 1, grow to 4 re-seats 2, … grow to 32 re-seats 16),       */
/* summing to 1 + 2 + 4 + 8 + 16 = 31, less than the 32 inserts they  */
/* serve; right: the per-insert bill across census 1 to 32 — plain    */
/* inserts at one write, the growth inserts spiking at 2, 3, 5, 9     */
/* and 17 — with the amortized line under two writes an insert.       */
/* ------------------------------------------------------------------ */
function ds73DoublingLadderSvg(): string {
  const W = 960
  const H = 500
  const unit = 13
  const base = 396

  /* left panel: the rungs */
  let rungs = ''
  const growTo = [2, 4, 8, 16, 32]
  const reseat = [1, 2, 4, 8, 16]
  for (let i = 0; i < 5; i++) {
    const bx = 82 + i * 74
    const h = reseat[i] * unit
    rungs +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="48" height="' + h + '" fill="#2563eb" rx="3"/>' +
      '<text x="' + (bx + 24) + '" y="' + (base - h - 7) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + reseat[i] + '</text>' +
      '<text x="' + (bx + 24) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">to ' + growTo[i] + '</text>'
  }

  /* right panel: the per-insert bill, census 1 to 32 */
  const spike: { [i: number]: number } = { 2: 2, 3: 3, 5: 5, 9: 9, 17: 17 }
  let bars = ''
  let barLabels = ''
  for (let i = 1; i <= 32; i++) {
    const bx = 500 + (i - 1) * 12.5
    const c = spike[i] !== undefined ? spike[i] : 1
    const h = c * unit
    const grow = spike[i] !== undefined
    bars +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="10" height="' + h + '" rx="2" fill="' + (grow ? '#d97706' : '#2563eb') + '"/>'
    if (grow || i === 1 || i === 32) {
      barLabels +=
        '<text x="' + (bx + 5) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The doubling ladder: on the left, the rungs of a table that doubles whenever an insert finds it full — growing to 2 seats re-seats 1 key, to 4 re-seats 2, to 8 re-seats 4, to 16 re-seats 8 and to 32 re-seats 16, a geometric ladder summing to 31 re-seats, less than the 32 inserts they serve; on the right, the per-insert bill across the census from 1 to 32 — plain inserts at one write each in blue, and the growth inserts spiking in amber at 2, 3, 5, 9 and 17 — under a dashed amortized line at two writes an insert; the footer sums the ledger: 32 inserts plus 31 re-seats is 63 writes, every insert order 1 on average." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The doubling ladder — the rehash bill charged across the inserts that caused it</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">grow by a constant factor and the census must roughly double before the next rehash is owed — the ladder stays under the inserts</text>' +
    '<rect x="56" y="88" width="392" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="72" y="112" font-size="13" font-weight="700" fill="#334155">THE RUNGS — every growth’s re-seats</text>' +
    '<line x1="72" y1="' + base + '" x2="432" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    rungs +
    '<text x="72" y="426" font-size="12" font-weight="700" fill="#1e293b">1 + 2 + 4 + 8 + 16 = 31 re-seats</text>' +
    '<text x="72" y="440" font-size="12" fill="#334155">— less than the 32 inserts they serve</text>' +
    '<rect x="484" y="88" width="456" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="500" y="112" font-size="13" font-weight="700" fill="#334155">THE PER-INSERT BILL — census 1 to 32</text>' +
    '<line x1="500" y1="' + base + '" x2="920" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    bars +
    barLabels +
    '<line x1="500" y1="' + (base - 2 * unit) + '" x2="920" y2="' + (base - 2 * unit) + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>' +
    '<text x="726" y="364" font-size="12" font-weight="700" fill="#dc2626">amortized — under 2 a booking</text>' +
    '<rect x="620" y="120" width="12" height="12" rx="3" fill="#2563eb"/>' +
    '<text x="638" y="130" font-size="12" fill="#334155">a plain insert — one write</text>' +
    '<rect x="620" y="140" width="12" height="12" rx="3" fill="#d97706"/>' +
    '<text x="638" y="150" font-size="12" fill="#334155">a growth insert — re-seats the census</text>' +
    '<text x="20" y="472" font-size="12" fill="#334155">the ledger: 32 inserts + 31 re-seats = 63 writes — every insert O(1) on average · the witnessed rung: 7 → 31, fifteen re-seats, once</text>' +
    '</svg>'
  )
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'Rehashing — the grown table, every key re-seated' },

  {
    kind: 'para',
    text: 'The move is almost embarrassingly plain to state. It is like adding a bigger coach to the train: same passengers, new seat numbers. Build a new table of thirty-one slots. Keep the division method. Change the modulus from 7 to 31. Walk the old table’s chains in order, and re-seat every key into the new table by h(k) = k mod 31. Then retire the old seven-slot array. No key changes. No hash family changes. Only the modulus changes — and therefore only the seats. The cost is honest and linear: one re-seat per key, fifteen re-seats, once — O(n) in the census, with n = 15. And the payoff is the whole point. The load factor falls from α = 15/7 ≈ 2.14 to α = 15/31 ≈ 0.48. The chaining bill falls from 3.14 to 1.48. And the open-addressing refusal is lifted: at α under 1, the probing disciplines of lesson 7.2 become legal on this roster. That is exactly why that lesson grew the table before it probed. This section walks the re-seating key by key — the walk law holds for growth as it held for probes. Then it reads the after-census with the birthday honesty it demands.',
  },
  {
    kind: 'algorithm',
    title: 'REHASH — the table grown, every key re-seated once',
    lines: [
      { code: 'REHASH(T_old, m_old, m_new): T_new ← array of m_new empty slots', note: 'the fresh table — thirty-one slots, prime, honest under division' },
      { code: 'for each slot j of T_old, in order:', note: 'the census walks the old register slot by slot' },
      { code: '  for each key k in T_old[j].chain, in order:', note: 'and each chain key by key — fifteen keys in all' },
      { code: '    T_new[k mod m_new].append(k)', note: 'the same division hash, the new modulus — one re-seat' },
      { code: 'return T_new', note: 'fifteen re-seats, once — O(n), linear in the census and nothing more' },
    ],
    note: 'The move is deliberately unoriginal: the hash does not change, the discipline does not change, only m does. Every key is touched exactly once — the O(n) census is not a sort and not a rebuild, it is a re-seating.',
  },
  {
    kind: 'para',
    text: 'Walk one re-seat slowly. The walk is the whole move. Take Farid, PNR 43952. The old register hashed him to 43952 mod 7 = 6 — the head of slot 6’s chain of three, with Gauri and Indrayani behind him. The new register hashes the same key to 43952 mod 31 = 25. How? Thirty-one goes 1417 times into 43952 with 25 over, since 31 × 1417 = 43927 and 43952 − 43927 = 25. One division, one append: Farid re-seats at slot 25, first of the new chain there. Gauri follows — 44603 mod 31 = 25 again, because 31 × 1438 = 44578 and the remainder is 25. Then Indrayani — 45905 mod 31 = 25 a third time, since 31 × 1480 = 45880 with 25 over. So the entire chain that shared slot 6 under modulus 7 shares slot 25 under modulus 31. And that is not luck, as the arithmetic below will show: their PNRs differ by multiples of a number that both moduli divide. Every one of the fifteen re-seats is exactly this walk — one division, one append. The ledger below prints all of them.',
  },
  {
    kind: 'table',
    caption: 'The re-seating ledger — every one of the fifteen keys walked from its mod-7 seat to its mod-31 seat',
    head: ['Passenger', 'PNR', 'k mod 7 — old seat', 'k mod 31 — new seat', 'The new chain at the seat'],
    rows: [
      ['Anaya', '41207', '5', '8', 'rides alone at 8'],
      ['Bhaskar', '41538', '0', '29', 'first of slot 29’s pair'],
      ['Chinmay', '42189', '0', '29', 'second of slot 29’s pair'],
      ['Divya', '42640', '3', '15', 'first of slot 15’s pair'],
      ['Esha', '43311', '2', '4', 'first of slot 4’s pair'],
      ['Farid', '43952', '6', '25', 'first of slot 25’s chain of three'],
      ['Gauri', '44603', '6', '25', 'second of slot 25’s chain of three'],
      ['Harsh', '45264', '2', '4', 'second of slot 4’s pair'],
      ['Indrayani', '45905', '6', '25', 'third of slot 25’s chain of three'],
      ['Jayant', '46546', '3', '15', 'second of slot 15’s pair'],
      ['Kiran', '47187', '0', '5', 'rides alone at 5'],
      ['Lalita', '47828', '4', '26', 'rides alone at 26'],
      ['Mandar', '48469', '1', '16', 'rides alone at 16'],
      ['Niraja', '49110', '5', '6', 'rides alone at 6'],
      ['Omkar', '49751', '2', '27', 'rides alone at 27'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The rehash: the seven-slot register — three chains of three, two pairs, two lone keys, α = 15/7 ≈ 2.14 — grown into the thirty-one-slot register, α = 15/31 ≈ 0.48, by re-seating every key under k mod 31. Ten slots used, six lone keys, four colliding. And slot 25’s chain of three rides intact. The growth arrow names the move: fifteen re-seats, once, O(n).',
    svg: ds73RehashSvg(),
  },
  {
    kind: 'para',
    text: 'Count the grown table once the dust settles. This is the engine’s honest census, and the lesson’s most counter-intuitive number. Ten of the thirty-one slots are used: 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29. Six keys ride alone — Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Four slots collide — Esha with Harsh at 4, Divya with Jayant at 15, Farid, Gauri and Indrayani at 25, Bhaskar with Chinmay at 29. And the longest chain is still 3. Slot 25’s chain of three rode the growth intact. The average fell from 2.14 keys a slot to 0.48. The longest chain did not fall at all. Both facts are honest. Together they are the birthday honesty of lesson 7.1, spoken in censuses: the load factor’s promise is an expectation. Each slot answers for 0.48 keys on average. No individual slot ever signed the contract. The partnerships moved without asking permission, too. Anaya and Niraja shared slot 5 for the whole seven-slot era, and now sit apart at 8 and 6. Bhaskar and Chinmay shared slot 0 and still share 29. Kiran left them and rides alone at 5. Omkar left Esha and Harsh and rides alone at 27.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE FATED PAIRS — why some collisions ride the growth intact',
    text: 'The survivors are not luck. They are divisibility. Two keys collide under a modulus m exactly when m divides their difference. Bhaskar and Chinmay differ by 42189 − 41538 = 651. And 651 = 93 × 7 = 21 × 31 — a multiple of both the old modulus and the new. So the pair that shared slot 0 was fated to share slot 29. Divya and Jayant differ by 3906 = 6 × 651. Esha and Harsh differ by 1953 = 3 × 651. Those are also multiples of both moduli — also fated. And the slot-6 chain — Farid, Gauri and Indrayani — differs pairwise by 651 and 1302 = 2 × 651. The whole chain of three was destined to ride together into slot 25. What split, split for the same reason. Kiran differs from Bhaskar by 5649, which is 807 × 7 but not a multiple of 31 — thirty-one goes in 182 times with 7 over. So the partnership the modulus 7 forced, the modulus 31 dissolves. The rehash is not a reshuffle. It is the same arithmetic under a stricter modulus. And the census it prints was decided the day the PNRs were issued.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The after-census, verified like an examiner',
    steps: [
      'Take the ledger row by row and count the used seats. The distinct new seats are 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29 — ten of thirty-one slots used, twenty-one empty.',
      'So, count the lone keys: Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Six slots hold exactly one key each.',
      'Now, count the collisions. Slot 4 holds Esha and Harsh. Slot 15 holds Divya and Jayant. Slot 29 holds Bhaskar and Chinmay. And slot 25 holds Farid, Gauri and Indrayani — four colliding slots.',
      'Check the extreme. The longest chain is slot 25’s three — the same length as the old register’s longest, though the average fell from 2.14 to 0.48. The birthday honesty stands: the guarantee was always about the average, never about a named slot.',
      'Hence the census the engine prints: 10 of 31 used, 6 lone, 4 colliding, longest chain 3. At α = 15/31 ≈ 0.48 the bills read 1 + 0.48 ≈ 1.48 on the chains, and at most 1/(1 − 0.48) ≈ 1.94 on the probes.',
    ],
    answer: '10 of 31 slots used · 6 lone keys · 4 colliding slots · the longest chain still 3, at slot 25 — the average fell 2.14 → 0.48, and the longest chain kept its length.',
  },
  {
    kind: 'para',
    text: 'The desk’s ledger after the move reads like a promotion notice. The chaining bill fell from 1 + 2.14 ≈ 3.14 to 1 + 0.48 ≈ 1.48. The average find now costs one hash step, and under half a comparison past it. The open-addressing disciplines — refused on the seven-slot register at α = 2.14 — are now legal and priced. An unsuccessful search or an insert costs at most 1/(1 − 0.48) ≈ 1.94 probes under uniform hashing. And lesson 7.2’s measured censuses on this very table — linear probing’s 2.0, double hashing’s 1.53 — are the witnesses riding that bound. One O(n) move bought every future search a cheaper register. The only question left: does the move itself break the one-probe promise? Can a table that must sometimes spend a whole census on growing still be honestly called O(1)? That question is the growth law, and it closes the lesson.',
  },

  { kind: 'heading', text: 'The growth law — the amortized honesty' },

  {
    kind: 'para',
    text: 'Here is the fear, stated plainly so it can be answered plainly. A rehash is O(n). Fifteen re-seats on this roster — and at railway scale, a re-seating is not fifteen divisions but a whole night’s census. If the desk rehashed on every insert, the structure would be O(n) per insert, and the one-probe promise a fraud. The salvation: a sane growth policy makes the rehash rare. And the arithmetic of its rarity is the last law of the chapter. Grow the table by a constant factor — doubling is the classic rule. Then after a rehash at census n, the table must fill to roughly twice that census before the next rehash is owed. About n more inserts must arrive — each paying its own constant seat — before the O(n) bill comes due again. Now charge the rehash’s n re-seats across the n inserts that piled up since the last growth. The bill is n/n = O(1) an insert. The average cost of an insert stays constant, even though the occasional insert carries a census-sized spike. It is the same honesty the heap’s bottom-up build wore in chapter 6: the whole list was repaired once in a linear pass, rather than per arrival.',
  },
  {
    kind: 'para',
    text: 'The complexity contract of chapter 1 has a name for this reading. The name deserves its sentence. An amortized bound prices a sequence, not one operation. Instead of asking what one insert costs, it asks what n inserts cost together — and divides. Think of one big dinner bill split across many meals. The worst single insert on a doubling table costs O(n) — the one that triggers the rehash. But the amortized cost — the total divided by the count — is O(1). Both statements are true at once. Neither rescues the other. The honest answer to how much an insert costs is: O(n) worst case, O(1) amortized. The sentence that holds both is the honesty this chapter trades in. The examination register cares about the phrasing. The multiple-choice family loves to set the worst case and the amortized bound against each other, as if one of them must be false. They are both true. They answer different questions. And the question being asked is the first thing to read.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE GROWTH LAW — O(1) amortized, the doubling ladder underneath',
    text: 'If the table grows by a constant factor — doubling, classically — then the total re-seating work across a whole ladder of growths is a geometric sum. And a geometric sum stays smaller than the census it serves. Growing from one seat to thirty-two costs 1 + 2 + 4 + 8 + 16 = 31 re-seats in all — less than the 32 inserts they accompanied. Charge the ladder to the inserts, and the amortized bill is under two writes an insert. That is O(1). The single growth-triggering insert still pays the spike. The chapter’s witnessed rung is bigger than a doubling, and honest about it: 7 → 31, fifteen re-seats, once — more than double the seating, since 31 beats 2 × 7 = 14, and prime besides, per the modulus law. Any constant factor at or above two keeps the ladder geometric and the amortized bill constant. The exact factor is policy. The arithmetic is the law.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The amortized ladder, walked on a small table',
    steps: [
      'Take a table that starts at one seat. It doubles whenever an insert finds it full. Each growth’s re-seating is charged to the insert that triggered it.',
      'So, the spike census. The first insert seats at cost 1. The second pays 2 — re-seat the one key into the two-seat table, then write. The third pays 3 — re-seat two into four seats, then write. The fifth pays 5 — re-seat four into eight. The ninth pays 9 — re-seat eight into sixteen. The seventeenth pays 17 — re-seat sixteen into thirty-two.',
      'Now, sum the re-seating work alone: 1 + 2 + 4 + 8 + 16 = 31 re-seats across the whole climb from one seat to thirty-two. That is the geometric ladder — one less than the census it serves, since 32 − 1 = 31.',
      'Check the total. Thirty-two inserts, each with its own write, plus 31 re-seats, equal 63 slot-writes for the first thirty-two bookings. And 63 is under 2 × 32, so the average sits under two writes an insert.',
      'Hence the law read honestly. Most inserts cost one write. The rare growth insert costs a spike. And the average across the ladder is constant — O(1) amortized, the promise kept by charging the bill where it was caused.',
    ],
    answer: 'The ladder: spikes of 2, 3, 5, 9 and 17 at the growth inserts; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes for 32 inserts — under two a booking, O(1) on average.',
  },
  {
    kind: 'para',
    text: 'The chapter’s promise can now be read in full. And it is more honest than the slogan. A hash table finds a stored key in O(1) expected probes. Not by magic. Three reasons hold it up. The search bills are functions of α alone. The growth policy holds α in a comfortable band. And the rehash that does the holding is amortized away. The costs, named: the unsuccessful probe walk, at most 1/(1 − α) ≈ 1.94 at the working register; the chain walk 1 + α — 3.14 over-full, 1.48 grown; the rehash O(n), fifteen re-seats, once; the insert O(1) amortized under the doubling ladder. And the worst cases stand unhushed beside them. The longest chain is still 3 on the grown register. A cluster still formed under linear probing. A table run to α = 0.9 would bill ten probes a failing search. This is the O(1)-honest chapter’s ledger: every average named with its assumption, every spike named with its cause. The shelf keeps its division of labour to the end. The Database Management Systems book carries the disk-scale indexes this register hands off to. The Algorithms book owns the hash families’ deeper analysis. And the review lesson that closes the unit re-runs every witness on one plate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the α arithmetic, drilled cold',
    text: 'The standing family is one line: given n and m, compute the expected probes. Here are its three formulas and their traps. First, α = n/m — never m/n. The inverted reading is the favourite distractor. Second, the open-addressing unsuccessful bound 1/(1 − α). At 15/31, work it as a fraction: 31/16 = 1.9375 ≈ 1.94. The decimal 0.48 alone invites slips. Third, the chaining bill 1 + α — 3.14 on the over-full register, 1.48 on the grown one. Now the second-order traps. Read the discipline before the formula: chaining tolerates α above 1, and open addressing refuses it. Read the assumption before the bound: 1/(1 − α) is a uniform-hashing promise, and a census just over it — linear probing’s 2.0 — is a broken assumption, not a broken theorem. And read the search type: failing walks and finding walks are priced differently. The register also loves the census question. After a rehash, count the used slots, the lone keys and the colliding slots straight from the keys’ moduli. That is one-step arithmetic — and this lesson’s own ledger is the template.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s grown table seats the fifteen-PNR roster into thirty-one slots. What is the load factor α — and what exactly does the number count?',
        options: [
          'α = 31/15 ≈ 2.07 — the slots each key may claim, the table’s spare-capacity gauge',
          'α = 15/31 ≈ 0.48 — the fraction of slots that collide, since ten of the thirty-one slots are used and four of them hold more than one key',
          'α = 15/31 ≈ 0.48 — the average number of keys per slot: under uniform hashing the expected chain length, and the one number every search bill in the chapter is written in terms of',
          'α = 15 × 31 = 465 — the total pairwise comparisons the birthday arithmetic promises among the roster',
          'α = 31 − 15 = 16 — the empty slots, the room the table has left before the refusal',
        ],
        answer: 2,
        explain:
          'The load factor is n/m — keys per slot. 15 keys over 31 slots is 15/31 ≈ 0.48. That is the average number of keys a slot answers for. And under uniform hashing it is the expected chain length at any slot — the variable every cost law of this chapter is written in. So option 2. Option 0 inverts the division: 31/15 would be slots per key, and the chapter never prices anything in that coin. Option 1 has the right number and the wrong definition. The fraction of slots that collide is not α. Ten slots are used and only four collide. Neither 10/31 nor 4/31 is 0.48. α counts keys per slot, not colliding slots. Option 3 multiplies where the law divides: a pair count is not a density, and no bill in the chapter is a product of the roster and the modulus. Option 4 counts the empty seats — a capacity fact, not a density, and it moves the wrong way when keys arrive.',
      },
      {
        q: 'Open addressing, uniform hashing assumed, the grown register at α = 15/31 ≈ 0.48. How many probes does an unsuccessful search pay, in expectation?',
        options: [
          'at most 1/(1 − α) = 31/16 = 1.9375 ≈ 1.94 — the first probe always, then a geometric tail of retries at roughly α each',
          'exactly 1 — the hash computes the slot in one arithmetic step, so every search is one probe',
          'at most 1 + α ≈ 1.48 — the chaining bill, which caps every discipline’s walk',
          'at most α ≈ 0.48 — the search costs the load factor itself, a fraction of a probe on average',
          'at most m − n = 16 — the worst case, the number of empty slots the search might have to visit',
        ],
        answer: 0,
        explain:
          'Under uniform hashing the failing search pays 1 for the first probe, then a retry with probability about α, then about α² for the third. The geometric sum is 1/(1 − α). At α = 15/31 that is 31/16 = 1.9375 ≈ 1.94 — option 0. Option 1 forgets the collision: the hash computes a home, not a seat, and an occupied home forces the walk onward. Option 2 quotes the chaining law at the probe discipline — 1 + α is the chain walk’s bill, and it never capped a probe walk in this chapter. Option 4 caps the walk at the empty-cell count — that is a worst-case visit bound, not the expectation the theorem prices, and the bound speaks in averages under its assumption. Option 3 is not even a legal bill — a search cannot cost a fraction of a probe, since the first probe is always paid in full.',
      },
      {
        q: 'The engine’s censuses on the grown table: linear probing averages 2.0 probes, double hashing 1.53, and the bound reads 1/(1 − α) ≈ 1.94 at α = 0.48. Which reading of the three numbers is honest?',
        options: [
          'linear’s 2.0 proves the bound false — a census above the theorem means the mathematics failed',
          'the bound is a hard per-search cap: no search on this table may ever exceed 1.94 probes',
          'double hashing’s 1.53 shows the bound is loose for every discipline — all censuses ride well under it',
          'the bound holds under the uniform-hashing assumption; linear probing’s clustering breaks the assumption and its 2.0 rides just over 1.94, while double hashing approximates the assumption and rides under at 1.53 — the guarantees are averages, not per-key promises',
          'the averages 2.0 and 1.53 are worst cases — every linear search walks 2 probes and every double search 1.53',
        ],
        answer: 3,
        explain:
          'The bound is a theorem about an idealized table — probe sequences like random orderings — and it prices the expectation, not each walk: 1.94 at this register. Linear probing is not uniform. Its one-step walk builds the primary cluster, the 6-run of lesson 7.2. Clustering biases the walk toward occupied cells, so the measured 2.0 rides just over the bound — the assumption is broken, not the mathematics. Double hashing’s second hash spreads the walk and approximates uniformity, so its 1.53 rides comfortably under — option 3. Option 0 has it exactly backwards: a violated assumption prices a premium, and 2.0 against 1.94 is the premium measured, not a refutation. Option 1 turns an average into a cap — the theorem never promised any single search its bound, and the census Omkar walked at 5 probes in lesson 7.2 already sat far above 1.94. Option 2 overclaims the looseness: linear’s 2.0 is over, not under, which is the whole point of the comparison. Option 4 turns averages into worst cases — a census of 2.0 means the fifteen inserts averaged 2.0, and Omkar’s 5-probe walk was real.',
      },
      {
        q: 'The table is rehashed 7 → 31: every key re-seated by the same division hash, h(k) = k mod 31. Which census does the engine print for the grown table — used slots, lone keys, collisions and all?',
        options: [
          '10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3 — slot 25 holds Farid, Gauri and Indrayani, the old slot-6 chain intact: the average falls to 0.48, the longest chain need not fall',
          'all 15 slots hold exactly one key each — the growth evens the hash out, and collisions vanish at α = 0.48',
          '15 of 31 slots used and no two keys share a seat — uniform spreading is what a bigger modulus buys',
          'the longest chain falls from 3 to 1 — a bigger table shortens every chain, the average and the extreme together',
          '7 of 31 slots used — the same seven slots as before, merely re-indexed, the census unchanged by the modulus',
        ],
        answer: 0,
        explain:
          'The re-seating ledger sums exactly as option 0 says. Ten seats used: 4, 5, 6, 8, 15, 16, 25, 26, 27, 29. Six lone keys. Four colliding slots. And slot 25 still holds a chain of three — Farid, Gauri and Indrayani differ pairwise by multiples of 651, which both 7 and 31 divide, so the old slot-6 chain was fated to ride intact. The average fell 2.14 → 0.48. The longest chain kept its length — the birthday honesty in one census. Option 1 dreams of a perfect spread: fifteen keys into thirty-one slots still promise collisions by the birthday arithmetic, and four slots collide here. Option 2 counts the open-addressed table — a probing discipline seats each key in its own cell — but this rehash re-seats by the direct division hash, and chains form; 10, not 15, slots are used. Option 3 claims the extreme follows the average — the census’s whole point is that it does not: slot 25 kept all three keys. Option 4 imagines the modulus re-indexes the same seats — no key keeps its seat when the modulus changes, and ten seats are used, not seven.',
      },
      {
        q: 'The rehash is an O(n) move — fifteen re-seats, once. Why does the desk not fear that bill when it books passengers all day long?',
        options: [
          'the rehash is free — the same division hash is reused, and reuse costs nothing',
          'the rehash is O(1) — only the table’s size register changes; the keys never move',
          'the next search pays the bill — the faster searches that follow reimburse the rehash, and the desk evens out over reads',
          'the desk rehashes on every insert — a small rehash each time keeps every individual bill tiny',
          'the rehash is charged across the inserts that caused it — grow by a constant factor and the census must roughly double before the next rehash is owed, so the geometric ladder 1 + 2 + 4 + ⋯ stays under the inserts themselves and every insert remains O(1) on average',
        ],
        answer: 4,
        explain:
          'The amortized reading is the answer. Under constant-factor growth — doubling, classically — a rehash at census n is followed by about n more inserts before the next rehash is owed. So charging the n re-seats across those inserts prices each at O(1). The ladder 1 + 2 + 4 + 8 + 16 = 31 re-seats serves 32 inserts, and the total 63 writes stays under two an insert — option 4. Option 0 confuses hash reuse with free movement — the divisions are cheap, but fifteen keys are still re-seated, and the census is the bill. Option 1 denies the movement outright — every key moves to a new seat; the size register is the cheapest line of the whole move. Option 2 charges the wrong customer — searches reimburse nothing in the accounting; the inserts that caused the growth pay, and only they. Option 3 inverts the policy — rehashing on every insert is precisely the O(n)-per-insert fraud the growth law exists to avoid; the rarity of the rehash is what saves it.',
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
            q: 'The α arithmetic, cold — one little division per register. (a) Compute the load factor of the seven-slot register (n = 15, m = 7) and of the grown register (n = 15, m = 31). (b) Which disciplines tolerate each register, and why? (c) A thirty-slot table would seat the same roster at exactly half full — so why does the desk still pick 31? Answer with the good-modulus law.',
            solution: [
              'Take the definition first: α = n/m, keys per slot. It is the average number of keys a slot answers for — and nothing else.',
              'So, the seven-slot register: α = 15/7 = 2.1428… ≈ 2.14. Over-full — more keys than slots.',
              'Now, the grown register: α = 15/31 = 0.4838… ≈ 0.48. That is the honest half-full register, just under one key per two slots.',
              'Check the tolerances. Chaining rides both registers — its chains may be as long as they please, and the 2.14 register’s chains of three are the standing proof. Open addressing rides only the second. Its cells hold one key each, so α under 1 is a survival demand — the refusal of lesson 7.2: the table full at the seventh insert, the eighth probing forever.',
              'Hence the prime honesty of (c). A thirty-slot table would read α = 15/30 = 0.5 exactly. But 30 is composite, and it sits right beside 32, a power of two. The good-modulus law of lesson 7.1 sends the division method to primes instead. 31 seats the roster at 0.48 and keeps the division honest.',
            ],
            answer: 'α = 15/7 ≈ 2.14 (chaining only — over-full) and α = 15/31 ≈ 0.48 (both disciplines); the desk skips the exact half of 15/30 = 0.5 because 30 is a power-of-two neighbour, and 31 is the honest prime.',
          },
          {
            q: 'The bound at three fill points — watch the wall build. (a) At the working register α = 15/31, compute 1/(1 − α) exactly and approximately. (b) At half full. (c) At ninety percent full — and state the one-line lesson the three numbers teach the desk about waiting too long.',
            solution: [
              'Take the working register as a fraction, not a decimal. α = 15/31, so 1 − α = 16/31. The bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
              'So, at half full, α = 0.5: the complement is 0.5, and the bound is 1/0.5 = 2 probes. That is the classic half-full bill.',
              'Now, at ninety percent, α = 0.9: the complement is 0.1, and the bound is 1/0.1 = 10 probes. Five times the half-full bill, on a table not even twice as full.',
              'Check the shape across the three readings. The numbers 1.94, 2 and 10 sit on a curve that walls upward as α climbs to 1. The bill is priced by the squeeze on the empty cells, not by the size of the crowd.',
              'Hence the lesson: rehash while the register is comfortable. The chapter’s rung lands at 0.48, where the bound is under two probes. And no honest desk lets a table near 0.9, where the bill is ten.',
            ],
            answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 10 at α = 0.9 — the geometric wall, and the reason the desk rehashes early.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The chaining bill on both registers — one hash step plus the walk. (a) State the law and price the search on the seven-slot register. (b) Price it on the grown register. (c) Name the worst-case walk on the seven-slot table — the passenger and the chain. (d) Why is the worst case not the average? Say it with the birthday honesty.',
            solution: [
              'Take the law: the chaining search costs 1 + α. That is one step for the hash, plus a walk of expected depth α — the classical average-case bill the register pins for the chain discipline, successful and unsuccessful alike.',
              'So, the seven-slot register: 1 + 15/7 = 1 + 2.14 ≈ 3.14. The honest over-full bill — three-plus steps for an average find on a table holding more than twice as many keys as slots.',
              'Now, the grown register: 1 + 15/31 = 1 + 0.48 ≈ 1.48. One hash step, and on average under half a comparison past it.',
              'Check the worst case. The longest chain on the seven-slot table holds three — Kiran 47187 rides slot 0, third in the chain behind Bhaskar and Chinmay. So the search for Kiran walks three comparisons, and no law of this chapter forbids it.',
              'Hence the honesty of (d). The 3.14 average is an expectation under the uniform-hashing ideal. The worst walk is a fact of the census. That is the birthday honesty again: guarantees on the average, never on the named slot.',
            ],
            answer: '1 + 2.14 ≈ 3.14 on the seven-slot register; 1 + 0.48 ≈ 1.48 on the grown one; the worst case walks the chain of 3 — Kiran, third at slot 0 — and the average never promised otherwise.',
          },
          {
            q: 'The rehash, walked and counted, key by key. The table grows 7 → 31 and every key re-seats by h(k) = k mod 31. (a) Re-seat Anaya 41207, Farid 43952 and Omkar 49751 — show the arithmetic. (b) Give the engine’s after-census. (c) Which collision families survive the growth, and which split? (d) What happens to α — and what does not happen to the longest chain?',
            solution: [
              'Take Anaya: 41207 mod 31. Thirty-one goes 1329 times into 41207 (31 × 1329 = 41199), and the remainder is 8. She re-seats at slot 8, riding alone.',
              'So, Farid: 31 × 1417 = 43927, and 43952 − 43927 = 25 — slot 25, first of a chain. And Omkar: 31 × 1604 = 49724, and 49751 − 49724 = 27 — slot 27, riding alone.',
              'Now, the census: 10 of 31 slots used (4, 5, 6, 8, 15, 16, 25, 26, 27 and 29), 6 lone keys (Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26, Omkar at 27), 4 colliding slots (4, 15, 29 and 25), and the longest chain still 3 — slot 25’s Farid, Gauri and Indrayani.',
              'Check the families. The slot-6 chain rode intact into 25, because their PNRs differ by multiples of 651, which both 7 and 31 divide. Divya and Jayant stayed together at 15, Esha and Harsh at 4, Bhaskar and Chinmay at 29. Anaya and Niraja split — 8 and 6. Kiran left Bhaskar and Chinmay — alone at 5. Omkar left Esha and Harsh — alone at 27.',
              'Hence the register: α fell from 15/7 ≈ 2.14 to 15/31 ≈ 0.48. The average more than halved, while the longest chain kept its length — the birthday honesty in one census.',
            ],
            answer: 'Anaya → 8, Farid → 25 (first of three), Omkar → 27; the census: 10 used, 6 lone, 4 colliding, longest chain still 3 at slot 25; α falls 2.14 → 0.48.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The examination register — all four walks priced on one line. The grown table holds the roster at α = 15/31 ≈ 0.48. (a) Bound an unsuccessful open-addressing search. (b) Read the two engine censuses — linear 2.0, double 1.53 — against that bound. (c) Price a chaining search on the grown register. (d) State the assumption honestly, in one sentence, naming the ideal.',
            solution: [
              'Take the bound first: 1/(1 − α) with α = 15/31. So 1 − α = 16/31, and the bound is 31/16 = 1.9375 ≈ 1.94 probes at most.',
              'So, the censuses against it. Linear probing averaged 2.0 — a touch over the bound — because its one-step walk builds the primary cluster, the 6-run of lesson 7.2, and clustering is exactly what the uniform-hashing assumption forbids. Double hashing averaged 1.53, comfortably under, because the second hash’s step is the closest practical approximation to a uniform walk.',
              'Now, the chain walk on the same register: 1 + α = 1 + 0.48 ≈ 1.48 — one hash step plus a walk of expected depth under half a key.',
              'Check the four bills on one line. 1.94 the bound. 2.0 linear, just over — assumption broken. 1.53 double, under — assumption approximated. 1.48 chaining, by its own law. All four under two probes and a half at the half-full register — that is the O(1) promise in numbers.',
              'Hence the honest sentence: the bound is a promise made to tables whose probe sequences behave like random orderings. Uniform hashing is an assumption. No implementable discipline fully keeps it. And the censuses are the chapter’s measured display of what breaking or approximating it costs.',
            ],
            answer: 'At most 31/16 = 1.9375 ≈ 1.94 (unsuccessful, uniform hashing); linear 2.0 rides just over — clustering breaks the assumption; double 1.53 rides under; chaining 1.48 by its own 1 + α; and the assumption is uniform hashing, named as one.',
            figures: [
              {
                caption:
                  'The cost curve for this solution, drawn end to end: the open-addressing unsuccessful bound 1/(1 − α) climbing from one probe at empty to 2 at half full, 5 at 80% and 10 at 90%, with the working register’s vertical line at α = 0.48 carrying the four bills — the bound 1.94 and double hashing’s 1.53 on the left, linear probing’s 2.0 just over and chaining’s 1.48 on the right — and the dashed chaining line 1 + α riding the gentle slope below it.',
                svg: ds73CostFormulaSvg(),
              },
            ],
          },
          {
            q: 'The amortized ledger, built and summed, rung by rung. A table starts at one seat and doubles whenever an insert finds it full; each growth’s re-seating is charged to the insert that triggered it. (a) List the growth inserts and their bills. (b) Sum the re-seating work alone. (c) Sum everything — inserts and re-seats together. (d) State the growth law, and price the chapter’s witnessed rung on it.',
            solution: [
              'Take the ladder. The one-seat table seats the first insert at cost 1. Insert 2 grows the table to 2 seats — re-seat 1 key, then write; bill 2. Insert 3 grows to 4 — re-seat 2, write; bill 3. Insert 5 grows to 8 — re-seat 4, write; bill 5. Insert 9 grows to 16 — bill 9. Insert 17 grows to 32 — re-seat 16, write; bill 17.',
              'So, the re-seating work alone is the geometric sum 1 + 2 + 4 + 8 + 16 = 31 — one less than the census of 32 the ladder serves.',
              'Now, the total: thirty-two inserts’ own writes plus 31 re-seats = 63 slot-writes for the first thirty-two bookings. That is under 2 × 32, so under two writes an insert on average.',
              'Check the law. Charge each spike to the inserts that caused it, and the average is constant. Most inserts pay 1. The growth inserts pay a census. The geometric ladder keeps the total linear: O(1) amortized, O(n) worst case on the single growth insert — both true at once, because they answer different questions.',
              'Hence the chapter’s rung priced: 7 → 31, fifteen re-seats, once — more than a doubling, since 31 beats 2 × 7 = 14, and prime by the modulus law. And the fifteen bookings that filled the seven-slot register are exactly the inserts the bill is charged across. Every insert stays O(1) on average.',
            ],
            answer: 'Growth inserts 2, 3, 5, 9 and 17 with bills 2, 3, 5, 9 and 17; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes — under two an insert; the law: O(1) amortized under any constant-factor growth, and the witnessed rung 7 → 31 costs fifteen re-seats, once.',
            figures: [
              {
                caption:
                  'The doubling ladder for this solution, rung by rung: on the left, the rungs — the re-seating at each growth of a doubling table, 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they serve; on the right, the per-insert bill across the census 1 to 32 — plain inserts at one write each, the growth inserts spiking at 2, 3, 5, 9 and 17, and the amortized line under two writes an insert — with the chapter’s witnessed rung, 7 → 31 at fifteen re-seats, named in the footer.',
                svg: ds73DoublingLadderSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


const lesson73: Lesson = {
  id: 'ds-load-factor-arithmetic-rehashing',
  number: '7.3',
  title: 'The Load-Factor Arithmetic and Rehashing',
  concepts: [
          'THE LOAD FACTOR α = n/m — 15/31 ≈ 0.48, the honest half-full register',
          'THE PROBE-COST FORMULA 1/(1 − α) ≈ 1.94 — the witnesses ride the bound',
          'The chaining bill 1 + α — 3.14 over-full, 1.48 grown',
          'REHASHING 7 → 31 — every key re-seated once, the honest slot-25 census',
          'The growth law: the amortized honesty keeps every insert O(1) on average',
  ],
  objectives: [
          'Compute the load factor on both tables: 15/7 ≈ 2.14 and 15/31 ≈ 0.48',
          'Price the unsuccessful search at the bound 1/(1 − α) ≈ 1.94',
          'Walk the rehash: 15 re-seats, the census before and after',
          'Name the honest census: 10 of 31 slots used, the longest chain still 3',
          'Charge the rehash amortized across the inserts that caused it',
  ],
  prerequisites: ['ds-collision-resolution-chaining-probing'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks73a,
    ...blocks73b,
    ...blocks73c,
  ],
}
/* Seat 7.R — “Unit 7 Completion Review”. Part A: the FOUR builders this
   review owns — ds7RConceptMapSvg() (the five stations and the four named
   edges, drawn as the valley’s own five-station railway line: the
   direct-address promise → the hash function → the collision discipline →
   the load-factor law → the growth, with chapter 2’s array standing at the
   door as the inherited substrate, and one exit arrow to chapter 8’s
   graphs and sets), ds7RCostTableSvg() (the ten-structure cost table —
   every structure the book has priced so far, from chapter 2’s array to
   this unit’s hash, called by part C), ds7RProbeDrillSvg() and
   ds7RSlotDrillSvg() (the two drill plates, called by part C’s exercises;
   the word-check and the book assembly concatenate the three parts into
   one lesson, so the hoisted builders are in scope there) — plus the
   FIRST third of the lesson: the unit recited (3 + 1 = 4 — the O(1)-
   honest unit closing the book’s second act; the census table; the
   glossary) and THE CONCEPT MAP (the figure, the four edges read one by
   one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — chapter 2’s array stands at the door as the        */
/* inherited substrate (the entry edge: the promise rides the array’s   */
/* own addressing — the key as the index). Inside the dashed unit       */
/* boundary, FIVE stations read down the line like a valley railway:   */
/* the direct-address promise (7.1’s one-read worst case and its        */
/* 49,752-slot bill), the hash function (7.1’s division and            */
/* multiplication methods), the collision discipline (7.2’s chaining,  */
/* probing and the refusal), the load-factor law (7.3’s price dial)    */
/* and the growth (7.3’s amortized rehash) — joined by FOUR named      */
/* edges: the promise compressed, the collision answered, the cost     */
/* priced, the law kept honest. One exit arrow leaves the boundary:    */
/* the doorstep to chapter 8’s graphs and sets.                        */
/* ------------------------------------------------------------------ */
function ds7RConceptMapSvg(): string {
  const W = 1000
  const H = 858

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, wd: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + wd + '"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const station = (top: number, col: string, line1: string, line2: string, line3: string, line4: string): string =>
    '<rect x="150" y="' + top + '" width="300" height="74" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="300" y="' + (top + 18) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="300" y="' + (top + 36) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="300" y="' + (top + 53) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>' +
    '<text x="300" y="' + (top + 69) + '" text-anchor="middle" font-size="12" fill="#64748b">' + line4 + '</text>'

  const stations =
    station(150, '#2563eb', '7.1 — the direct-address promise', 'the array, the key as the index', 'one read, O(1) — worst case honest', 'the bill: 49,752 slots for 15 PNRs') +
    station(274, '#2563eb', '7.1 — the hash function', 'h(k) = k mod m — the division method', 'm = 7 · m = 31 · A ≈ 0.618 named', 'far more keys than slots') +
    station(398, '#7c3aed', '7.2 — the collision discipline', 'where the second key goes', 'chaining tolerates α &gt; 1 · probing α &lt; 1', 'linear 2.0 · double 1.53 · the refusal') +
    station(522, '#d97706', '7.3 — the load-factor law', 'α = n/m — the price dial', 'the bound 1/(1−α) ≈ 1.94 at α = 0.48', 'chaining 1 + α: 3.14 · 1.48 grown') +
    station(646, '#059669', '7.3 — the growth', 'the rehash, priced and amortized', '7 → 31 · 15 re-seats, once', 'every insert still O(1) on average')

  const edges =
    arrow(300, 226, 300, 270, '#2563eb', 1.6) +
    arrow(300, 350, 300, 394, '#7c3aed', 1.6) +
    arrow(300, 474, 300, 518, '#d97706', 1.6) +
    arrow(300, 598, 300, 642, '#059669', 1.6)

  const labels =
    '<text x="316" y="240" font-size="12" font-weight="700" fill="#2563eb">the promise compressed</text>' +
    '<text x="316" y="258" font-size="12" fill="#64748b">49,752 slots → m slots · the collision born — birthday 50.7%</text>' +
    '<text x="316" y="364" font-size="12" font-weight="700" fill="#7c3aed">the collision answered</text>' +
    '<text x="316" y="382" font-size="12" fill="#64748b">chaining · linear · double — where the second key goes</text>' +
    '<text x="316" y="488" font-size="12" font-weight="700" fill="#d97706">the cost priced</text>' +
    '<text x="316" y="506" font-size="12" fill="#64748b">α = n/m · the bound 1/(1−α) ≈ 1.94 · 1 + α: 3.14 and 1.48</text>' +
    '<text x="316" y="612" font-size="12" font-weight="700" fill="#059669">the law kept honest</text>' +
    '<text x="316" y="630" font-size="12" fill="#64748b">rehash 7 → 31 · 15 re-seats once · amortized O(1)</text>'

  const ground =
    '<rect x="290" y="56" width="420" height="66" rx="9" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="500" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">chapter 2 — the array (the substrate)</text>' +
    '<text x="500" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the key as the index: one read, worst case</text>' +
    '<text x="500" y="115" text-anchor="middle" font-size="12" fill="#334155">direct addressing IS the array — the 49,752-slot waste named</text>'

  const entry =
    arrow(400, 124, 355, 146, '#d97706', 1.6) +
    '<text x="470" y="146" font-size="12" font-weight="700" fill="#d97706">the substrate inherited</text>' +
    '<text x="470" y="164" font-size="12" fill="#64748b">the promise rides the array’s own addressing</text>'

  const boundary =
    '<rect x="90" y="132" width="670" height="608" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="100" y="736" font-size="12" font-weight="700" fill="#64748b">UNIT 7 — HASH TABLES</text>'

  const exit =
    arrow(300, 724, 300, 758, '#1e293b', 1.5) +
    '<text x="316" y="754" font-size="12" fill="#64748b">the next doorstep — the hash’s O(1) against the graph’s O(V+E)</text>' +
    '<rect x="100" y="762" width="400" height="66" rx="9" fill="#d97706" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="300" y="786" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 8 — graphs and sets</text>' +
    '<text x="300" y="806" text-anchor="middle" font-size="12" fill="#ffffff">the traversal law O(V+E) · the near-constant union-find</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 7 concept map drawn as a five-station railway line: chapter 2’s array stands at the door as the inherited substrate — the key as the index, one read in the worst case, the 49,752-slot waste named — feeding the first station through the entry edge labelled the substrate inherited. Inside the dashed unit boundary five stations read down the line: the direct-address promise, the array with the key as the index, one read worst case honest, the bill 49,752 slots for 15 PNRs; the hash function, h of k equals k mod m, the division method with m 7 and m 31 and the multiplication constant about 0.618, far more keys than slots; the collision discipline, where the second key goes, chaining tolerating α above 1 while probing demands α below 1, linear 2.0, double 1.53 and the refusal; the load-factor law, α equals n over m, the price dial with the bound 1 over 1 minus α about 1.94 at α 0.48 and the chaining prices 3.14 and 1.48; and the growth, the rehash priced and amortized, 7 to 31 with 15 re-seats once, every insert still O of 1 on average. Four named edges join the stations: the promise compressed, 49,752 slots to m slots with the collision born at the birthday 50.7%; the collision answered, chaining, linear and double; the cost priced, α equals n over m with the bound 1.94; and the law kept honest, the rehash from 7 to 31 amortized. One exit arrow leaves the line for chapter 8, graphs and sets, where the traversal law O of V plus E and the near-constant union-find wait." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — five stations, four named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">One promise in five moves: an address promised, compressed, answered, priced, grown — the railway line the unit rides.</text>' +
    ground +
    entry +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: TEN rows, every      */
/* structure the book has priced so far, from chapter 2’s array to    */
/* this unit’s hash. Columns: the structure (with its home), its       */
/* find-or-peek price, its insert-or-build price, and the one-line     */
/* law behind the prices. A coloured tab marks the family: blue for   */
/* the linear chapters, emerald for the stack-and-queue family and   */
/* the heap that pays its debt, violet for the tree seats of unit 5,  */
/* amber for the disk family. The hash row is stroked in emerald —    */
/* the unit’s own row, the roster found in one probe.                  */
/* ------------------------------------------------------------------ */
function ds7RCostTableSvg(): string {
  const W = 1000
  const H = 720

  const rows: { name: string; tag: string; col: string; find1: string; find2: string; ins: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', find1: 'search O(log n) sorted —', find2: '4 probes at 15', ins: 'O(n) — the mid-coach ripple', law1: 'the computed address: contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', find1: 'search O(n) — walk', find2: 'the couplings', ins: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end —', find2: 'not a searching structure', ins: 'push O(1)', law1: 'one open end: the discipline', law2: 'is the speed' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', find1: 'dequeue O(1) — and 4.2’s waitlist', find2: 'served by the O(n) scan — paid', ins: 'enqueue O(1)', law1: 'two doors and a ring of reused', law2: 'cells; the debt named at the door' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', find1: 'search O(h) — 4 balanced,', find2: '11 on the spine', ins: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', find1: 'search O(log n) — at most', find2: '5 hops at 15', ins: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps the', law2: 'logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', find1: 'the successor in one hop;', find2: 'inorder O(n), no stack', ins: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the waste recycled into hops' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', find1: 'search: 3 node reads', find2: 'at 1,000,000 bookings', ins: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
    { name: 'the heap', tag: 'unit 6 — the debt paid', col: '#059669', find1: 'peek O(1) — the root in one read;', find2: 'extract-max O(log n) — 2 swaps', ins: 'O(log n); build O(n) — 7 against 8', law1: 'the debt paid — the scan of 10', law2: 'against the heap’s 2 swaps' },
    { name: 'the hash — this unit', tag: 'the roster found in one probe', col: '#2563eb', find1: 'find O(1) — one probe at α = 0.48,', find2: 'the bound 1/(1−α) ≈ 1.94 above it', ins: 'O(1) amortized — 15 re-seats, once', law1: 'no order, no extremes —', law2: 'membership is the whole promise' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    const rowStroke = i === rows.length - 1 ? '#059669' : '#94a3b8'
    const rowWd = i === rows.length - 1 ? 1.6 : 1
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="' + rowStroke + '" stroke-width="' + rowWd + '"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 41) + '" font-size="12" fill="#64748b">' + r.tag + '</text>' +
      '<text x="262" y="' + (y + 22) + '" font-size="12" fill="#1e293b">' + r.find1 + '</text>' +
      '<text x="262" y="' + (y + 41) + '" font-size="12" fill="#1e293b">' + r.find2 + '</text>' +
      '<text x="520" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.ins + '</text>' +
      '<text x="744" y="' + (y + 22) + '" font-size="12" font-weight="700" fill="#334155">' + r.law1 + '</text>' +
      '<text x="744" y="' + (y + 41) + '" font-size="12" fill="#334155">' + r.law2 + '</text>'
  }

  const headers =
    '<text x="38" y="88" font-size="12.5" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="262" y="88" font-size="12.5" font-weight="700" fill="#334155">FIND · PEEK</text>' +
    '<text x="520" y="88" font-size="12.5" font-weight="700" fill="#334155">INSERT · BUILD</text>' +
    '<text x="744" y="88" font-size="12.5" font-weight="700" fill="#334155">THE HONEST LAW</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: ten structure rows priced on find or peek, insert or build, and the law behind each price. The array: search O of log n on the sorted roster, 4 probes at 15, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, 2 writes. The stack: peek O of 1 at the one open end. The queue ring: dequeue O of 1 — and 4.2’s waitlist, served by the O of n scan, its debt now paid. The BST: search O of h, 4 balanced and 11 on the spine. The AVL: search O of log n, at most 5 hops at 15. The threaded tree: the successor in one hop, inorder O of n with no stack. The B-family: 3 node reads at 1,000,000 bookings. The heap: peek O of 1, the root in one read; extract-max O of log n, 2 swaps witnessed; insert O of log n; build O of n, 7 swaps against the naive 8 — the debt paid. And the hash, this unit’s row, stroked in emerald: find O of 1, one probe at α 0.48 with the bound 1.94 above it; insert O of 1 amortized, the rehash’s 15 re-seats charged across the inserts; no order and no extremes — membership is the whole promise, priced by α." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced so far</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Ten rows, one honest ledger — and at the foot, in emerald, the unit’s own row: the roster found in one probe, the birthday honesty priced.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH PROBE DRILL PLATE (solution figure) — Omkar 49751, the    */
/* roster’s last arrival, walks the thirty-one-slot ledger twice.      */
/* Above: the linear walk — the home slot and three neighbours        */
/* occupied, the landing at the fifth probe, badges 1 to 5, the walk   */
/* crossing the primary cluster (the longest run of consecutive       */
/* occupied cells is 6). Below: the double walk — the second hash’s    */
/* step moves him off the crowded lane, found at the first probe.     */
/* The census panel prices both disciplines; the drill strip at the   */
/* foot states the register’s standing form.                           */
/* ------------------------------------------------------------------ */
function ds7RProbeDrillSvg(): string {
  const W = 1000
  const H = 560

  const badge = (cx: number, cy: number, n: number, col: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  const hop = (x1: number, x2: number, y: number): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748b" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 4) + ' ' + (x2 - 6) + ',' + (y + 4) + '" fill="#64748b"/>'

  const cell = (x: number, main: string, sub: string, land: boolean): string => {
    const stroke = land ? '#059669' : '#334155'
    const wd = land ? 1.8 : 1
    return (
      '<rect x="' + x + '" y="122" width="130" height="46" rx="6" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 65) + '" y="141" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (land ? '#059669' : '#1e293b') + '">' + main + '</text>' +
      '<text x="' + (x + 65) + '" y="159" text-anchor="middle" font-size="12" fill="' + (land ? '#059669' : '#64748b') + '">' + sub + '</text>'
    )
  }

  const linearCells =
    cell(36, 'home slot', 'occupied', false) +
    cell(186, 'home + 1', 'occupied', false) +
    cell(336, 'home + 2', 'occupied', false) +
    cell(486, 'home + 3', 'occupied', false) +
    cell(636, 'home + 4', 'free — lands', true)

  const linearBadges = badge(101, 106, 1, '#334155') + badge(251, 106, 2, '#334155') + badge(401, 106, 3, '#334155') + badge(551, 106, 4, '#334155') + badge(701, 106, 5, '#059669')

  const linearHops = hop(168, 184, 145) + hop(318, 334, 145) + hop(468, 484, 145) + hop(618, 634, 145)

  const linearNotes =
    '<text x="36" y="192" font-size="12" fill="#334155">the home slot and three neighbours are occupied — the walk crosses the primary cluster</text>' +
    '<text x="36" y="210" font-size="12" fill="#334155">the longest run of consecutive occupied cells is 6 — the fifth probe is the cluster’s bill</text>'

  const doubleCell =
    '<rect x="36" y="286" width="130" height="46" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>' +
    '<text x="101" y="305" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">home slot</text>' +
    '<text x="101" y="323" text-anchor="middle" font-size="12" fill="#059669">free — lands</text>'

  const doubleBadge = badge(101, 270, 1, '#059669')

  const doubleNotes =
    '<text x="186" y="300" font-size="12.5" font-weight="700" fill="#1e293b">the second hash’s step moved him off the crowded lane</text>' +
    '<text x="186" y="318" font-size="12" fill="#64748b">found at the first probe — the walk never joins the cluster</text>'

  const census =
    '<rect x="20" y="356" width="960" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="380" font-size="12.5" font-weight="700" fill="#1e293b">THE LINEAR CENSUS</text>' +
    '<text x="36" y="400" font-size="12" fill="#334155">average 2.0 probes · Omkar 5 — the top bill</text>' +
    '<text x="36" y="418" font-size="12" fill="#334155">the primary cluster: 6 consecutive occupied cells</text>' +
    '<text x="520" y="380" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLE CENSUS</text>' +
    '<text x="520" y="400" font-size="12" fill="#334155">average 1.53 probes · Omkar 1</text>' +
    '<text x="520" y="418" font-size="12" fill="#334155">one roster, two disciplines — the costs named</text>'

  const strip =
    '<rect x="20" y="466" width="960" height="62" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="488" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S QUESTION — cover a walk, name the discipline and its average, then check</text>' +
    '<text x="36" y="506" font-size="12" fill="#334155">the standing form: given the walk, the discipline; given the discipline, the average — 2.0 against 1.53</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh probe drill plate: Omkar 49751, the roster’s last arrival, walks the thirty-one-slot ledger twice. Above, the linear walk, the 5-probe bill: five cells read home slot, home plus 1, home plus 2, home plus 3 and home plus 4 — the first four occupied, the fifth free and marked in emerald as the landing, badges 1 to 5 above the cells — with the note that the home slot and three neighbours are occupied, the walk crossing the primary cluster whose longest run of consecutive occupied cells is 6, the fifth probe the cluster’s bill. Below, the double walk, the 1-probe landing: the home slot free at the first probe, the second hash’s step having moved him off the crowded lane. The census panel prices both: the linear census averaging 2.0 probes with Omkar’s 5 the top bill and the primary cluster of 6; the double census averaging 1.53 with Omkar 1 — one roster, two disciplines, the costs named. The drill strip at the foot: cover a walk, name the discipline and its average, then check." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh probe drill — Omkar 49751’s two walks on the thirty-one-slot ledger</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover either walk, name the discipline and its expected bill, then check against the census — the register’s standing form.</text>' +
    '<text x="36" y="88" font-size="12.5" font-weight="700" fill="#1e293b">THE LINEAR WALK — the 5-probe bill</text>' +
    linearBadges +
    linearCells +
    linearHops +
    linearNotes +
    '<text x="120" y="262" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLE WALK — the 1-probe landing</text>' +
    doubleBadge +
    doubleCell +
    doubleNotes +
    census +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH SLOT-CENSUS DRILL PLATE (solution figure) — the seven-    */
/* slot table with every chain drawn as a linked list: slot 0 holds    */
/* Bhaskar → Chinmay → Kiran 47187 (Kiran third in amber — the         */
/* worst-case walk); slot 1 Mandar alone; slot 2 Esha → Harsh →        */
/* Omkar; slot 3 Divya → Jayant; slot 4 Lalita alone; slot 5 Anaya →  */
/* Niraja; slot 6 Farid → Gauri → Indrayani. The census strip at the  */
/* foot recites the numbers the drawing must answer: 15 keys, 3       */
/* chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding,     */
/* α = 15/7 ≈ 2.14, the chaining price 1 + α ≈ 3.14.                  */
/* ------------------------------------------------------------------ */
function ds7RSlotDrillSvg(): string {
  const W = 1000
  const H = 580

  const link = (x1: number, x2: number, y: number): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748b" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 4) + ' ' + (x2 - 6) + ',' + (y + 4) + '" fill="#64748b"/>'

  const node = (x: number, y: number, name: string, mark: boolean): string => {
    const stroke = mark ? '#d97706' : '#94a3b8'
    const wd = mark ? 1.8 : 1.2
    const col = mark ? '#d97706' : '#1e293b'
    return (
      '<rect x="' + x + '" y="' + y + '" width="128" height="34" rx="7" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 64) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + col + '">' + name + '</text>'
    )
  }

  const row = (k: number, names: string[], note: string, extra: string): string => {
    const y0 = 78 + k * 54
    let s =
      '<rect x="36" y="' + y0 + '" width="84" height="38" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
      '<text x="78" y="' + (y0 + 24) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">slot ' + k + '</text>'
    for (let j = 0; j < names.length; j++) {
      const x = 140 + 148 * j
      s += node(x, y0 + 2, names[j], names[j].indexOf('Kiran') === 0)
      if (j > 0) s += link(x - 20, x - 2, y0 + 19)
    }
    s += '<text x="620" y="' + (y0 + 16) + '" font-size="12" font-weight="700" fill="#334155">' + note + '</text>'
    if (extra !== '') s += '<text x="620" y="' + (y0 + 34) + '" font-size="12" fill="#d97706">' + extra + '</text>'
    return s
  }

  const rows =
    row(0, ['Bhaskar', 'Chinmay', 'Kiran 47187'], 'chain of three', 'Kiran third — the worst-case walk') +
    row(1, ['Mandar'], 'lone key', '') +
    row(2, ['Esha', 'Harsh', 'Omkar'], 'chain of three', '') +
    row(3, ['Divya', 'Jayant'], 'pair', '') +
    row(4, ['Lalita'], 'lone key', '') +
    row(5, ['Anaya', 'Niraja'], 'pair', '') +
    row(6, ['Farid', 'Gauri', 'Indrayani'], 'chain of three', '')

  const census =
    '<rect x="20" y="460" width="960" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="484" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — cover it, recite it, check it</text>' +
    '<text x="36" y="504" font-size="12" fill="#334155">15 keys · 3 chains of three · 2 pairs · 2 lone keys · 5 of 7 slots collide</text>' +
    '<text x="36" y="522" font-size="12" fill="#334155">α = 15/7 ≈ 2.14 · the chaining price 1 + α ≈ 3.14 · the worst walk 3 (Kiran, slot 0)</text>' +
    '<text x="36" y="540" font-size="12" fill="#334155">the register’s standing form: h(k) = k mod 7 — name the slot, then the chain</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh slot-census drill plate: the seven-slot table with every chain drawn as a linked list. Slot 0 holds Bhaskar, then Chinmay, then Kiran 47187 in amber — Kiran third in the chain, the worst-case walk. Slot 1 holds Mandar alone, a lone key. Slot 2 holds Esha, Harsh and Omkar, a chain of three. Slot 3 holds Divya and Jayant, a pair. Slot 4 holds Lalita alone. Slot 5 holds Anaya and Niraja, a pair. Slot 6 holds Farid, Gauri and Indrayani, a chain of three. The census strip at the foot: 15 keys, 3 chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding; α equals 15 over 7, about 2.14; the chaining price 1 plus α about 3.14; the worst walk 3 at Kiran’s slot 0; and the register’s standing form, h of k equals k mod 7 — name the slot, then the chain." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh slot-census drill — the seven-slot table, covered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover any chain, recite its members and the census, then check — the division method’s own register.</text>' +
    rows +
    census +
    '</svg>'
  )
}

export const blocks7Ra: Block[] = [
  { kind: 'heading', text: 'The unit recited — the unit that keeps its O(1) honest' },

  {
    kind: 'para',
    text: 'Unit 6’s completion review closed at a signed door. The sign read: chapter 7 will find the roster in one probe, honestly priced. This unit is the other side of that door. And it closes the book’s second act. Count the lessons with me. Three content seats plus this review make four. Lesson 7.1 gave the hash its function. Lesson 7.2 gave the collision its discipline. Lesson 7.3 gave the cost its dial and its growth. And lesson 7.R — this review — makes you recite all three, until the witnesses answer before you think. Chapter 5 refined one structure six times. Chapter 6 paid a standing debt in three moves. Chapter 7 is different again. It builds the book’s boldest promise out of three honest confessions: the direct address wastes memory, the compressed table collides, and the collision’s price is written in one Greek letter. Is the unit thin because it is short? No. The unit is short the way a proof is short. Every seat exists because the seat before it left a question the promise could not survive unanswered. Read this review slowly, and aloud where you can. A recital sticks best in the ear. Four lessons, one promise — that is the count to keep in your pocket.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s reservation desk. One short paragraph can name its three carriers. Carrier one is the roster. Fifteen passengers, each booked under a PNR number — Anaya 41207 the lowest, Omkar 49751 the highest. And the desk’s standing question is membership: is this PNR on the list? Carrier two is the seven-slot table. The division method $h(k) = k \\bmod 7$ seats the fifteen PNRs into seven slots. And the census is not gentle — three chains of three, two pairs, two lone keys, five of seven slots colliding. Carrier three is the thirty-one-slot ledger. That is the grown table, $m = 31$, where the same roster walked under two probing disciplines and one honest rehash. Every witness this review re-runs rides one of those three carriers. And no number below is borrowed from any textbook. The valley computed them first. Three carriers, one desk. Every drill below rides one of them. Keep the three carriers in mind; they carry every number below.',
  },

  {
    kind: 'para',
    text: 'Now recite the unit’s debts out loud, and recite them exactly. A review that cannot name what it owes is only a summary. Debt one is the direct-address promise. It is chapter 2’s array with the key as the index — one read, worst case, no asterisk. And its honest bill is 49,752 slots to seat 15 passengers, the waste the first seat priced. Debt two is the compressed promise. It keeps the one-probe hope, but it pays for it twice. Once in collisions — the birthday census says 23 keys among 365 slots already share at 50.7%. And once in the discipline that answers them: chaining on the seven-slot table, probing on the thirty-one. Debt three is the load factor $\\alpha = n/m$, the dial the whole price schedule hangs on. $\\alpha = 15/7 \\approx 2.14$ over-full on seven slots. $\\alpha = 15/31 \\approx 0.48$ honest on thirty-one. And the unsuccessful-search bound $1/(1-\\alpha) \\approx 1.94$ rides above the witnesses. Debt four is the growth, the amortized close. The rehash 7 → 31 re-seats all fifteen keys once, O(n), charged across the inserts that caused it — so the insert stays O(1) on average. Four receipts, three seats, one promise: the roster found in one probe. Say each debt out loud once more before you read on.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'hash table', def: 'the array re-hired for membership. A hash function maps each key to one of m slots. And the named key’s question — present, absent, which slot — is answered in O(1) probes on average, the cost honestly written in α' },
      { term: 'direct addressing', def: 'the promise before compression. One cell is reserved for every possible key, and the key itself is the index. One read in the worst case — at the price of the whole key universe in memory' },
      { term: 'hash function', def: 'the compressor h mapping the key universe into the m slots. The division method $h(k) = k \\bmod m$ and the multiplication method with its constant A ≈ 0.618 are the chapter’s two' },
      { term: 'division method', def: '$h(k) = k \\bmod m$ — the remainder of the key on the modulus. Honest when m is a prime not close to a power of two. The chapter’s witnesses are m = 7 and m = 31' },
      { term: 'multiplication method', def: 'hash by the fractional multiply. Take the fractional part of kA with A ≈ 0.618, the golden ratio’s neighbour. Multiply by m, then take the floor. The partner practice, named honestly' },
      { term: 'collision', def: 'two keys claiming one slot — the birthday arithmetic made flesh. 23 keys among 365 slots already share at 50.7%. So the collision is a promise, not an accident' },
      { term: 'separate chaining', def: 'the first discipline. Every slot owns a linked chain, and collided keys queue on it. It tolerates α > 1 — the seven-slot census ran at α = 15/7 ≈ 2.14' },
      { term: 'open addressing', def: 'the second discipline. All keys live in the table itself, and a collided insert walks the probe sequence. It demands α < 1 — and 15 keys into 7 slots is the refusal witnessed' },
      { term: 'linear probing', def: 'the probe sequence h(k), h(k) + 1, h(k) + 2 … — simple, cache-kind, and cluster-prone. The m = 31 census averaged 2.0 probes, with a primary cluster of 6' },
      { term: 'primary cluster', def: 'the linear probe’s disease — a run of consecutive occupied cells that grows by attraction, because every walk that touches it lengthens it. The ledger’s longest run was 6. And Omkar’s 5-probe bill was its price' },
      { term: 'double hashing', def: 'the probe sequence stepped by a second hash of the key — the walk leaves the crowded lane. The same census averaged 1.53 probes, with Omkar found at 1' },
      { term: 'load factor', def: '$\\alpha = n/m$ — keys over slots, the price dial. The unsuccessful probe bound $1/(1-\\alpha)$, the chaining price $1 + \\alpha$, and the refusal line α < 1 all read off it' },
      { term: 'rehashing', def: 'the growth move. Build a larger table, m from 7 to 31, and re-seat every key by the same division hash: 15 re-seats, once, O(n)' },
      { term: 'amortized honesty', def: 'the growth law. The O(n) rehash is charged across the O(n) inserts that caused it, so every insert stays O(1) on average. The doubling ladder’s arithmetic stays light' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four seats. Each seat brings its flagship witnesses and its one-line law. Every number comes back in this review’s witness section, re-walked hop by hop.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['7.1', 'Hash Functions: the Direct-Address Growth', 'the 49,752-slot direct-address waste; the m = 7 census — chains of three at slots 0, 2 and 6, pairs at 3 and 5, lone keys at 1 and 4, 5 of 7 colliding; Kiran 47187 third at slot 0; the birthday 50.7%; A ≈ 0.618', 'the direct address is the array with the key as the index — the promise and its 49,752-slot bill; the hash function compresses the universe, and the compression is the collision'],
      ['7.2', 'Collision Resolution: Chaining versus Probing', 'the chaining census at 1 + α ≈ 3.14 with the worst chain 3; the refusal — the eighth key probes forever; the linear census 2.0 with the 6-cluster and Omkar’s 5; the double census 1.53', 'two disciplines, one law each — chaining tolerates α > 1, open addressing demands α < 1 — and the probe sequence is the price the discipline pays'],
      ['7.3', 'The Load-Factor Arithmetic and Rehashing', 'α = 15/31 ≈ 0.48; the bound 31/16 ≈ 1.94; 1 + α = 3.14 and 1.48; the rehash 7 → 31 with 15 re-seats; the honest census — 10 of 31 slots used, slot 25’s chain of three still standing', 'the cost is written in α alone — 1 + α for chaining, 1/(1−α) for probing — and the growth law keeps α where the cost is honest, amortized'],
      ['7.R', 'Unit 7 Completion Review', 'every witness above, re-run as drills — plus the ten-structure cost table and the chapter 8 doorstep', 'recite the numbers until they answer before you think; then stand on chapter 8’s doorstep'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would. Go column by column. The seat names are the unit’s table of contents, word for word. The witnesses are concrete. Not “a table of n keys” — fifteen named PNRs, a 49,752-slot bill, a census where 5 of 7 slots collide, a birthday coin already past half, a probe ledger that averages 2.0 against 1.53, a rehash that re-seats fifteen keys once. And every count was computed, not asserted, by the seat that owns it. Now read the law column as the unit’s spine, in four sentences. Each sentence stands on the one below it. The promise is priced. The compression collides. The collision is disciplined. The discipline’s price is dialed and grown. Drop any rung, and everything above it collapses. That is the concept map’s whole point, one heading below. You will meet each edge twice here: once in words, once in the drawing. Five stations, four doors — count them on the drawing below.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit closes the book’s second act',
    text: 'Count the acts first — the count is a clue. The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave that array three laws. Chapter 5 gave it order, with the search trees and their log n walks. Chapter 6 gave it priority, with the heap and the extreme in one read. And chapter 7 gives it address — the named key found in one probe. The hash closes the act for one reason: it is the promise with nothing underneath. No order law. No shape law. No heap property inside the cells. Just the computed address, and the honesty about what the address costs. The neighbours stand at their own doors. The Algorithms book owns the hash-based families’ analysis beyond this register. The Database Management Systems book owns the disk-scale indexes — the B+ hand-off from lesson 5.6, named. And the GATE CSE Section 4 register carries this unit’s three craft families as standing questions. Chapter 8 opens the third act with graphs and sets — structures with neither a key nor a cell, connected instead by edges. This review’s last section stands on that doorstep.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 7.1 first: the direct-address witness. Fifteen PNRs running 41207 to 49751 demand 49,752 slots with the key as the index, and 49,737 of them are empty. Then the division method $h(k) = k \\bmod 7$ compresses the roster into seven slots. And the census finds chains of three at slots 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), pairs at 3 and 5 (Divya-Jayant; Anaya-Niraja), lone keys at 1 and 4 (Mandar; Lalita). 5 of 7 slots collide. And Kiran 47187 rides slot 0, third in the chain: the worst-case walk.',
      'So, 7.1 closes with the collision’s arithmetic. Among 23 people on 365 birthdays, two share at 50.7% — the engine’s product $1 - \\prod(1 - i/365) = 0.5073$. And hashing is that same arithmetic on keys and slots. The good-modulus honesty is named beside it — a prime not close to a power of two, because a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish. And the multiplication constant A ≈ 0.618 is named beside it too.',
      'Now, 7.2 walks the disciplines. Chaining seats the same census, with every slot owning a chain. The worst search walks the chain of 3. The average is $1 + \\alpha$ with $\\alpha = 15/7 \\approx 2.14$. Open addressing refuses the same roster outright. The table fills at the seventh insert, and the eighth key probes forever — because 15 > 7, and the discipline demands α < 1.',
      'Check the grown ledger. On m = 31 the linear census — Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — averages exactly 2.0, with a primary cluster of 6. The double census on the same keys averages 1.53, with Omkar found at 1. And the load factor $\\alpha = 15/31 \\approx 0.48$ prices the unsuccessful search at the bound $1/(1-\\alpha) \\approx 1.94$.',
      'Hence 7.3’s close and the census in one breath. The rehash 7 → 31 re-seats all fifteen keys once — O(n), charged across the inserts. The load factor falls 2.14 → 0.48. And the honest census still finds 10 of 31 slots used, with a chain of three standing at slot 25: the birthday honesty again, on average, not per slot.',
    ],
    answer: 'The unit’s receipts: 49,752 slots for 15 passengers; the m = 7 census with 5 of 7 colliding and Kiran third at slot 0; the birthday 50.7%; the refusal at the eighth key; the linear 2.0 with the 6-cluster; the double 1.53; α = 0.48 with the bound 1.94; the rehash 7 → 31 with slot 25’s chain of three — and the roster found in one probe.',
  },

  { kind: 'heading', text: 'The concept map — five stations, four named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which idea needs which. So fix the grammar before the drawing. A station is a concept. It is in the map for one reason: the station before it left a door open. An edge is that door. It is the precise, nameable reason the next concept had to exist — the question the previous structure could receive, but could not answer. This unit owns five stations — the direct-address promise, the hash function, the collision discipline, the load-factor law, the growth — joined by four named edges. And no unit starts from nothing. So the map has an inherited door at its entry: chapter 2’s array, the substrate itself, feeds the first station through the promise the array already carries — the key as the index. One exit arrow leaves the far end, for chapter 8’s graphs and sets. Learn the four named edges, and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the four edges now, before any drawing. Each name is a sentence of chapter history. **The promise compressed** runs from the direct-address promise to the hash function. The 49,752-slot bill is the promise’s honest price, and the hash function exists to shrink it. But the moment the universe is folded into m slots, two keys must be able to claim one. And the birthday census (23 among 365 already at 50.7%) says the collision is a certainty of arithmetic, not a run of bad luck. **The collision answered** runs from the hash function to the collision discipline. Once collisions are promised, the table needs a policy for where the second key goes — chaining’s queues, probing’s walks. And the policy is the structure. **The cost priced** runs from the collision discipline to the load-factor law. The discipline’s price is not a mystery. It is a dial, α = n/m, and every witnessed average — 2.0 linear, 1.53 double, the bound 1.94, the chaining 3.14 and 1.48 — is a reading on that one dial. **The law kept honest** runs from the load-factor law to the growth. When α climbs past the comfort line, the table is rehashed larger — 7 → 31. And the amortized arithmetic keeps the insert at O(1) on average, which is the promise’s last defence. Four edges, four sentences, and the unit in one line: a promise, compressed, answered, priced, grown. Learn the names, and the chapter writes itself.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own five-station line. Chapter 2’s array stands at the door as the inherited substrate — the key as the index, one read worst case, the 49,752-slot waste named — feeding the direct-address promise station. Inside the dashed unit boundary, five stations read down the line: the direct-address promise (49,752 slots for 15 PNRs); the hash function (h(k) = k mod m, A ≈ 0.618); the collision discipline (chaining tolerates α > 1, probing α < 1; linear 2.0, double 1.53, the refusal); the load-factor law (the bound 1/(1−α) ≈ 1.94 at α = 0.48; 1 + α: 3.14 and 1.48); and the growth (the rehash 7 → 31, 15 re-seats once, amortized O(1)). They are joined by the four named edges: the promise compressed, the collision answered, the cost priced, the law kept honest. And one exit arrow leaves for chapter 8’s graphs and sets, where the traversal law O(V+E) and the near-constant union-find wait.',
    svg: ds7RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The substrate inherited is visible in the first station’s wording. Direct addressing IS chapter 2’s array, the key as the index, one read in the worst case — the promise the array always carried, and the 49,752-slot bill it always hid. The promise compressed is visible in the arithmetic. 49,752 slots become 7 on the small table, and 31 on the grown one. And the birthday’s 50.7% rides the fold — the compression is the collision, which is why the second station cannot stand alone. The collision answered is visible in the third station’s three readings. Chaining at 1 + α ≈ 3.14 on the over-full seven-slot census. Linear probing at 2.0 with the 6-cluster. Double hashing at 1.53. And the refusal standing behind them: α < 1, or the eighth key probes forever. The cost priced is visible in the fourth station’s dial. α = 15/7 ≈ 2.14, or α = 15/31 ≈ 0.48 — and the prices follow: the bound 1.94 above the witnesses, the chaining 3.14 and 1.48. The law kept honest is visible in the fifth station’s receipt: 7 → 31, fifteen re-seats once, the insert still O(1) on average. And the exit is visible in the question the hash cannot answer: what connects Anaya to Omkar? That is a graph’s question, and chapter 8’s door. One drawing, four edges, and every number on it true.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as three unrelated tricks',
    text: 'The standing misreading of a promise-shaped unit is to file its seats as three separable tricks — “the mod, the probing, the rehash” — and then to reach for the right file by memory. The map refuses the filing cabinet. This is one promise under three honest confessions, and each station is meaningless without the one before it. A load factor you cannot trace to the collision discipline is just a ratio. α is interesting only because a discipline’s probe count hangs on it. A probe census you cannot trace to the hash function is just a list of numbers. The walks exist only because two keys claimed one slot. And a rehash you cannot price in α is just a bigger table. The growth exists only because the dial’s readings went past honest. The register’s questions are built the other way round: given n and m, the expected probes — the dial first, then the discipline. Drop a rung, and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own four named edges, and the exit. Each row carries the exact hand-off, and the number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the substrate inherited — entry', 'ch.2 → the direct-address promise', 'the array with the key as the index: one read, worst case — the promise the substrate always carried', '15 PNRs, 41207 to 49751 — the 49,752-slot bill named'],
      ['the promise compressed', 'the promise → the hash function', 'the key universe folded into m slots — and the fold promises the collision', '49,752 slots → 7; the birthday census 23 → 50.7%'],
      ['the collision answered', 'the hash function → the collision discipline', 'where the second key goes: chaining’s queues, probing’s walks, double hashing’s stepped lanes', 'chaining 1 + α ≈ 3.14 · linear 2.0 · double 1.53 · the refusal'],
      ['the cost priced', 'the collision discipline → the load-factor law', 'the discipline’s price is written in α alone — the dial every average reads off', 'α = 15/7 ≈ 2.14 · α = 15/31 ≈ 0.48 · the bound 1.94'],
      ['the law kept honest', 'the load-factor law → the growth', 'α past the comfort line triggers the rehash; the amortized ledger keeps the insert O(1)', '7 → 31 · 15 re-seats, once · α falls 2.14 → 0.48'],
      ['the exit — forward', 'the growth → ch.8', 'the hash answers membership in one probe; connection questions need the graph’s traversals', 'the hash’s O(1) against the graph’s O(V+E) — named forward'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the four hand-offs in numbers',
    steps: [
      'Take the first station: the direct-address promise — chapter 2’s array with the key as the index. It seats Anaya 41207 through Omkar 49751 at their own cells. And any named PNR’s question is one read, worst case O(1). The bill is 49,752 slots for 15 passengers. The promise is honest — but unaffordable.',
      'So, cross the promise compressed. The division method $h(k) = k \\bmod 7$ folds the universe into seven slots, and the bill falls from 49,752 to 7. But the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three. That is exactly the birthday arithmetic (23 among 365 share at 50.7%) that 7.1 computed.',
      'Now, cross the collision answered. Chaining queues the collided keys — the census runs at α = 15/7 ≈ 2.14, average $1 + \\alpha \\approx 3.14$, worst chain 3. Probing walks them — the m = 31 linear census averages 2.0 with the 6-cluster and Omkar’s 5-probe bill, and the double census 1.53 with Omkar found at 1. And the refusal stands behind both: 15 keys into 7 slots, the eighth probes forever.',
      'Check the cost priced. The dial reads α = 15/31 ≈ 0.48 on the grown ledger, and the prices follow off it. The unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$ rides above the linear 2.0 and the double 1.53. The chaining price is $1 + \\alpha \\approx 1.48$. One Greek letter, four witnessed numbers.',
      'Hence the law kept honest, and the exit. The rehash 7 → 31 re-seats the fifteen keys once, and α falls 2.14 → 0.48. The amortized ledger keeps the insert O(1) on average. And the hash’s one-probe membership stands at chapter 8’s door — where the graph’s O(V+E) traversals and the near-constant union-find wait, for the connection questions the hash cannot hear.',
    ],
    answer: 'The ride in one line: the substrate (the key as the index, 49,752 slots) → the compression (k mod 7, 5 of 7 colliding, birthday 50.7%) → the answer (chaining 3.14 · linear 2.0 · double 1.53 · the refusal) → the price (α = 0.48, the bound 1.94, chaining 1.48) → the growth (7 → 31, 15 re-seats once, amortized) → the exit (membership O(1) against the graph’s O(V+E) — chapter 8).',
  },
]

/* Seat 7.R — “Unit 7 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 49,752-slot direct-address waste (Illustration 3); the m = 7
   division census with the chains of three and Kiran 47187 third at
   slot 0 (the slot-census table, Illustration 4, the two-methods and
   good-modulus callout); the birthday census 23 → 50.7% (Illustration
   5); the open-addressing refusal — the eighth key probing forever
   (the refusal algorithm, Illustration 6); the linear probe census
   averaging 2.0 with Omkar’s 5-probe bill and the primary cluster of 6
   (the probe ledger table, Illustration 7, quadratic probing named);
   the double-hash census averaging 1.53 (the comparison table); the
   load factor 15/31 ≈ 0.48 with the probe-cost bound 31/16 ≈ 1.94 (the
   formulas, the derivation, Illustration 8, the chaining prices 3.14
   and 1.48); and the rehash 7 → 31 with the honest slot-25 census (the
   growth algorithm, the dial table, Illustration 9, the amortized
   honesty). */

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them: slot by slot, probe by probe, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Recite what you believe the numbers were. Then check. The recital you get wrong is the seat to reopen tonight. The recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here except by one honest step. And nothing is asserted that the seats did not walk. Cover, recite, check — that is the drill’s whole rhythm.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the one-probe promise was not merely stated, but executed against the railway’s own data. The waste proves the direct-address bill. The census proves the compression’s price. The birthday proves the collision is arithmetic. The refusal proves the probing law. The two ledgers prove the disciplines’ prices. The dial proves why they differ. And the rehash proves the growth keeps the promise honest. Eight receipts. The review walks them in dependency order — the bill first, because every walk below exists to shrink it. One promise, eight receipts, and every receipt below has a number you can check.',
  },

  {
    kind: 'para',
    text: '**Witness one — the direct-address waste.** The founding witness is the promise itself, priced. Chapter 2’s array addressed a cell by computing its index. Direct addressing takes that law literally: the key IS the index, and one cell is reserved for every key the roster could ever hold. The Amba Valley roster runs fifteen PNRs, Anaya 41207 the lowest to Omkar 49751 the highest. And the key-as-index demand is brutal. The array must span every possible index from 0 to 49751, whether or not anyone ever books. That is 49,752 cells to seat 15 passengers — 49,737 of them empty. A stadium built for a birthday party. The promise is honest — one read, worst case, no average-case asterisk. And the waste is equally honest: the one-probe promise, bought at the direct address, is bought in memory. Two numbers to keep: 49,752 cells, 15 passengers.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The 49,752-slot bill, computed cold',
    steps: [
      'Take the roster’s span. Fifteen booked PNRs, the lowest Anaya’s 41207 and the highest Omkar’s 49751 — the desk’s whole key universe in residence.',
      'So, read the demand literally. With the key as the index, a search for PNR k reads cell k. So the array must have a cell for every index the desk might ever be handed — from 0 up to the top of the PNR range, 49751.',
      'Now, count. Cells 0 through 49751 is 49751 + 1 = 49,752 slots — the direct-address demand, computed in one step from the roster’s own top key.',
      'Check the waste against the use. 15 passengers seated. 49,752 − 15 = 49,737 cells standing empty forever — the honest cost of the one-read worst case.',
      'Hence the compression’s whole motive. The hash function exists to fold the 49,752-cell universe into m slots — 7 on the small table, 31 on the grown one. And the price of that fold is the collision, which is every witness below.',
    ],
    answer: 'Direct addressing demands 49,752 slots (cells 0 through 49751) to seat 15 passengers — 49,737 cells empty. One read, worst case — and the memory bill that drives the whole chapter toward compression.',
  },

  {
    kind: 'para',
    text: '**Witness two — the m = 7 division census.** The compression witness seats the whole roster by the division method, $h(k) = k \\bmod 7$. And the engine’s census is the chapter’s most-quoted table. Three slots hold chains of three. Slot 0 queues Bhaskar, Chinmay and Kiran. Slot 2 queues Esha, Harsh and Omkar. Slot 6 queues Farid, Gauri and Indrayani. Two slots hold pairs: Divya with Jayant at slot 3, Anaya with Niraja at slot 5. Two slots hold lone keys: Mandar at slot 1, Lalita at slot 4. Now count the collisions the way the register does — a slot collides when it holds more than one key. The census says 5 of 7 slots collide. And the worst-case walk has a name and a number: Kiran 47187, whose $47187 = 7 \\times 6741$ exactly, rides slot 0, third in a chain of three behind Bhaskar and Chinmay. Recite the census by slot — chain, lone, chain, pair, lone, pair, chain — until it answers before you think.',
  },

  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'The chapter’s primary hash: the remainder of the key on the modulus m. On the roster: m = 7 for the small table, and m = 31 for the grown one. Kiran 47187 = 7 × 6741 exactly, so h(47187) = 0 — third in slot 0’s chain of three.',
  },

  {
    kind: 'table',
    caption: 'The seven-slot census, re-run — h(k) = k mod 7 on the fifteen PNRs. Fifteen keys, 5 of 7 slots colliding, the longest chain 3.',
    head: ['Slot', 'Its chain, in seating order', 'The census reading'],
    rows: [
      ['0', 'Bhaskar → Chinmay → Kiran 47187', 'a chain of three — Kiran third: the worst-case walk'],
      ['1', 'Mandar', 'lone key'],
      ['2', 'Esha → Harsh → Omkar', 'a chain of three'],
      ['3', 'Divya → Jayant', 'a pair'],
      ['4', 'Lalita', 'lone key'],
      ['5', 'Anaya → Niraja', 'a pair'],
      ['6', 'Farid → Gauri → Indrayani', 'a chain of three'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. The census recited, hop by hop',
    steps: [
      'Take the chains of three first, in slot order. Slot 0 queues Bhaskar, then Chinmay, then Kiran — $47187 = 7 \\times 6741$, so Kiran’s home is slot 0, and he is third in the queue. Slot 2 queues Esha, Harsh, Omkar. Slot 6 queues Farid, Gauri, Indrayani.',
      'So, the pairs. Slot 3 holds Divya with Jayant. Slot 5 holds Anaya with Niraja. Those are the two slots where exactly two PNRs claim one home.',
      'Now, the lone keys. Mandar rides slot 1 alone, and Lalita rides slot 4 alone — the census’s two peaceful slots.',
      'Check the arithmetic of the census. 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated. And the colliding slots are 0, 2, 3, 5 and 6 — five of seven, the collision count the register asks for.',
      'Hence the two readings the census forces. The load factor $\\alpha = 15/7 \\approx 2.14$ — the table is over-full before any policy is chosen. And the worst-case walk is the longest chain, 3, with Kiran third in slot 0’s queue: one probe to the slot, then three chain steps.',
    ],
    answer: 'Chains of three at 0 (Bhaskar, Chinmay, Kiran 47187), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 15 keys, 5 of 7 slots colliding, longest chain 3, α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two hash functions, and the good modulus',
    text: 'The chapter taught two compressors, and the review recites both. The division method, $h(k) = k \\bmod m$, is the workhorse — and its honesty lives in the modulus: a prime not close to a power of two, because a power-of-two modulus keeps only the low bits of the key, and with the PNRs the leading digits would vanish. The chapter’s witnesses are the primes 7 and 31. The multiplication method is the partner practice: hash by the fractional multiply — take the fractional part of kA with the constant A ≈ 0.618, the golden ratio’s neighbour, multiply by m, take the floor. And the leading digits do their share of the work. Two functions, one census each: the register’s identification questions are answered by reading which function produced which slot. In five-year-old words: the division method cuts the key’s remainder off the end, like counting what is left after sharing sweets into m equal bags. The multiplication method stirs the key first — a golden-ratio sprinkle — so every digit of the key helps choose the slot. And a good modulus is a prime far from a round power-of-two size, so no part of the key gets ignored.',
  },

  {
    kind: 'para',
    text: '**Witness three — the birthday census.** Why is the collision a promise rather than bad luck? Because the arithmetic of shared birthdays says crowds collide early. Among 23 people spread over 365 possible birthdays, the probability that two share one is 50.7%. The engine’s product is exact. Each newcomer fails to collide with the i people already seated with probability $1 - i/365$. The failures multiply. And the complement crosses half at 23. Hashing is the same arithmetic, with keys for people and slots for days. And the moral is the compression’s own: the table does not need to be full for collisions to be likely — 23 is barely 6% of 365. So the collision discipline is not an afterthought bolted onto the hash function. It is the hash function’s shadow, present from the first insert. Crowds collide early — say it twice.',
  },

  {
    kind: 'formula',
    name: 'The birthday census',
    latex: 'P = 1 - \\prod_{i=1}^{22}\\left(1 - \\frac{i}{365}\\right) \\approx 0.5073',
    note: 'Twenty-three people, 365 days. Each of the 22 newcomers avoids all earlier birthdays with probability 1 − i/365. The product of avoidances is 0.4927, and the complement — at least one shared birthday — is 50.7%. The hash table runs the identical arithmetic, with keys and slots.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The birthday arithmetic, walked',
    steps: [
      'Take the crowd in order. The first person takes any of the 365 days — no collision is possible yet. The second avoids the first with probability $1 - 1/365$. The third avoids both with probability $1 - 2/365$.',
      'So, the pattern holds for the i-th newcomer: they avoid all i earlier people with probability $1 - i/365$. The avoidance gets harder exactly as the crowd grows.',
      'Now, multiply the avoidances for 23 people — the 22 factors from $1 - 1/365$ to $1 - 22/365$. The product, the chance that nobody shares anything with anybody, is about 0.4927. The crowd’s peace is already a coin flip past half.',
      'Check the complement: $1 - 0.4927 = 0.5073$. That is a 50.7% chance of at least one shared birthday — at only 23 people among 365 days, barely 6% of the calendar.',
      'Hence the hashing translation. Keys are people, and slots are days. The roster of 15 into 31 slots is the same arithmetic: collisions arrive long before the table is crowded. That is why the grown ledger’s honest census still finds a chain of three standing at slot 25.',
    ],
    answer: 'P(shared birthday among 23) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The hash table promises its collisions just as early: the discipline is load-bearing from the first insert.',
  },

  {
    kind: 'para',
    text: '**Witness four — the open-addressing refusal.** The chaining census above runs at α = 15/7 ≈ 2.14, over-full — and chaining does not care. Chains grow past their slots, and the discipline has no capacity ceiling. That tolerance is chaining’s signature. Open addressing has the opposite signature. All keys live in the table’s own cells, so a free cell must exist for every arrival. That demands α < 1, before the first insert is even attempted. Seat the roster’s first seven keys into seven slots under any probing discipline, and the table is full at the seventh insert — every cell occupied. Now the eighth key arrives. It computes its home slot, probes, and finds it occupied. It steps to the next — occupied. The next — occupied. And with all seven cells taken, the probe sequence cycles the table forever. The insert cannot land. This is the refusal witnessed, the discipline’s law in one walk: 15 keys into 7 slots is not slow. It is impossible. No free cell, no landing — that is the whole law.',
  },

  {
    kind: 'algorithm',
    title: 'THE EIGHTH KEY — the refusal walk',
    lines: [
      { code: 'INSERT-OPEN-ADDRESS(T, k, m)   — the eighth key, m = 7', note: 'the table holds 7 keys in 7 slots: α = 1 already' },
      { code: '  slot ← h(k)                    — the home slot', note: 'the one probe the promise hoped for' },
      { code: '  while T[slot] is occupied:', note: 'the walk begins — and it does not end' },
      { code: '    slot ← (slot + 1) mod m      — the linear step', note: 'slot 0, 1, 2 … 6, then 0 again — the cycle' },
      { code: '  T[slot] ← k                    — never reached', note: 'all 7 cells occupied: the loop never terminates' },
    ],
    note: 'The refusal, witnessed: open addressing demands α < 1, and 15 > 7 refuses it outright. Chaining seated the same census at α = 15/7 ≈ 2.14 with the average price 1 + α ≈ 3.14 — over-full, honest, tolerated; open addressing cannot seat the eighth key at any price.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The refusal, walked to its end',
    steps: [
      'Take the table’s state. Seven slots, seven keys already seated by the probing discipline. The census is full, α = 1, and no cell anywhere is free.',
      'So, the eighth key arrives. Compute the home slot $h(k)$ — probe 1 — occupied. Step to $h(k) + 1$ — probe 2 — occupied. The walk has begun, and every step finds what the last one found.',
      'Now, count the cycle. The walk visits $h(k), h(k)+1, \\ldots, h(k)+6$, then wraps by the modulus to $h(k)$ again. All seven probes exhausted, no free cell found, the sequence repeating.',
      'Check the law the walk names. Open addressing demands α < 1 — a free cell for every arrival. And the roster’s 15 keys into 7 slots violates it by more than double. The insert is not slow. It is impossible.',
      'Hence the two disciplines’ signatures in one line. Chaining tolerated the same census at α = 15/7 ≈ 2.14, with the price 1 + α ≈ 3.14. Open addressing refuses it at the door. And that tolerance is the first fork of every collision-policy question.',
    ],
    answer: 'The eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the table filled at the seventh insert. Open addressing demands α < 1; 15 > 7 is the refusal. Chaining’s tolerance (α = 2.14, price 3.14) is the contrasting signature.',
  },

  {
    kind: 'para',
    text: '**Witness five — the linear probe census.** On the grown ledger, m = 31, the same fifteen keys arrive in roster order and probe linearly. Home slot first, then home + 1, home + 2 — each occupied cell is one more probe. The engine’s census is the unit’s price list: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, and Omkar 5. The total is 30 probes across 15 keys — the average exactly 2.0. Two readings matter more than the list. First, the early keys ride free: seven of the fifteen pay a single probe, because an empty table gives every home slot away. Second, the last key pays the most. Omkar, arriving fifteenth into a table that has been filling for fourteen inserts, walks five probes — his home slot and three neighbours occupied, the landing at the fifth. And his bill is not personal. It is structural. Read the list aloud once; the average is the number the register wants.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-PROBE-INSERT — the walk that prices the census',
    lines: [
      { code: 'LINEAR-PROBE-INSERT(T, k, m)', note: 'the discipline behind the m = 31 census' },
      { code: '  slot ← h(k)                    — probe 1: the home slot', note: 'the promise’s one probe, when the lane is free' },
      { code: '  while T[slot] is occupied:', note: 'each occupied cell on the lane is one further probe' },
      { code: '    slot ← (slot + 1) mod m     — the linear step', note: 'the walk grafts itself onto the cluster it meets' },
      { code: '  T[slot] ← k                    — the first free cell on the lane', note: 'and the landing lengthens the cluster by one' },
    ],
    note: 'The census it produced on the roster: 30 probes over 15 keys, average exactly 2.0 — with Omkar’s 5 the top bill and the primary cluster of 6 the disease the average hides.',
  },

  {
    kind: 'table',
    caption: 'The linear probe ledger, re-run — the fifteen keys in arrival order on m = 31. Total 30 probes, average exactly 2.0.',
    head: ['The key (arrival order)', 'Linear probes', 'The reading'],
    rows: [
      ['Anaya', '1', 'home free — the empty table gives the lane away'],
      ['Bhaskar', '1', 'home free'],
      ['Chinmay', '2', 'home occupied, one step aside'],
      ['Divya', '1', 'home free'],
      ['Esha', '1', 'home free'],
      ['Farid', '1', 'home free'],
      ['Gauri', '2', 'home occupied, one step aside'],
      ['Harsh', '2', 'home occupied, one step aside'],
      ['Indrayani', '3', 'home and two neighbours occupied'],
      ['Jayant', '2', 'home occupied, one step aside'],
      ['Kiran', '2', 'home occupied, one step aside'],
      ['Lalita', '3', 'home and two neighbours occupied'],
      ['Mandar', '2', 'home occupied, one step aside'],
      ['Niraja', '2', 'home occupied, one step aside'],
      ['Omkar 49751', '5', 'home and three neighbours occupied — the cluster’s bill'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 7. Omkar’s bill and the cluster’s disease',
    steps: [
      'Take the census total. 30 probes across 15 keys — the average $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
      'So, find the outlier: Omkar’s 5 — the top bill, triple the average. Read it as a walk. Probe 1, the home slot: occupied. Probes 2, 3 and 4, the three neighbours: occupied. Probe 5, the next cell: free — the landing.',
      'Now, name the structure his walk crossed: the primary cluster. That is the longest run of consecutive occupied cells after the fifteen inserts, and the engine measured it at exactly 6.',
      'Check the disease’s mechanism. Linear probing steps every collided key to the very next cell. So keys sharing a home share the whole walk, and every landing lengthens the run. The cluster grows by attraction. And Omkar, arriving last, paid the grown cluster’s price.',
      'Hence the honest average. 2.0 looks comfortable, but the census hides a structural disease — the cluster’s 6. And the cure is witness six’s second hash, not a bigger table.',
    ],
    answer: 'Omkar 49751: probes 1–4 on the home slot and three neighbours, landing at probe 5 — the primary cluster’s bill (the longest run of consecutive occupied cells is 6). Census: 30 probes, average exactly 2.0 — the cluster hidden inside the comfortable average.',
  },

  {
    kind: 'para',
    text: 'Quadratic probing is named honestly here, because the register will offer it as the middle road. Its step is not +1 but $c \\cdot i + d \\cdot i^{2}$ — the first jump aside, the second jump further, the third further still. And the widening steps do scatter the immediate neighbourhood that linear probing clogs. But the trade is real, and its name is the second clustering: keys that share a home slot still share the whole walk, because the step sequence depends only on the probe number, never on the key. The primary cluster dissolves. Its ghost — a run of keys marching the same widening lane — remains. The chapter’s honest cure is the discipline of the next witness, which makes the step itself a function of the key. A cure with a ghost in it — named honestly, never hidden.',
  },

  {
    kind: 'para',
    text: '**Witness six — the double-hash census.** Double hashing gives the walk a second hash. The first computes the home slot. The second — a hash of the same key — computes the step. So two keys with one home leave in different directions. The engine re-ran the identical census: the same fifteen keys, in the same arrival order, on the same m = 31. Here is the bill: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1. The total is 23 probes — the average 1.53. And the shape of the improvement matters as much as its size. The top bill vanished: Omkar, linear probing’s 5-probe casualty, is found at the first probe. But the discipline buys the average, not every bill. Chinmay pays 3 under double hashing, against 2 under linear — a key-hashed step can land a walk on a busier lane than +1 would have. On one roster, three disciplines, three prices: chaining at 1 + α ≈ 3.14 on the over-full table, linear at 2.0 with the 6-cluster, double at 1.53. Omkar’s cure is the story to remember.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same roster under three disciplines. Chaining ran on the seven-slot table; linear and double ran on the same thirty-one-slot ledger, the same keys, the same order.',
    head: ['The discipline', 'Its rule', 'The census reading', 'The average'],
    rows: [
      ['separate chaining, m = 7', 'every slot owns a linked chain; collided keys queue', '3 chains of three, 2 pairs, 2 lone keys — 5 of 7 collide; the worst walk 3 (Kiran, slot 0); α = 15/7 ≈ 2.14, tolerated', '1 + α ≈ 3.14'],
      ['linear probing, m = 31', 'the walk steps +1: home, home + 1, home + 2 …', '30 probes; Omkar’s 5 the top bill; the primary cluster of 6 — keys sharing a home share the whole walk', '2.0'],
      ['double hashing, m = 31', 'a second hash of the key sets the step', '23 probes; Omkar found at 1 — but Chinmay pays 3 against linear’s 2: the average is bought, not every bill', '1.53'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness seven — the load-factor law.** Both probing censuses ran on the same ledger — same keys, same m. So why did the average fall from 2.0 to 1.53? Nothing in the table changed. Everything is written in $\\alpha = n/m$. On the grown ledger, $\\alpha = 15/31 \\approx 0.48$ — the honest half-full register. And the law of the unsuccessful search says the expected probes are at most $1/(1-\\alpha)$: the reciprocal of the empty share. The derivation is two moves, and it lands on an exact fraction. And the witnesses straddle it. The linear census, 2.0, rides the bound from above — clustering’s honest excess. The double census, 1.53, stays under it. Chaining reads the same dial through its own formula, $1 + \\alpha$: on the seven-slot table $1 + 2.14 \\approx 3.14$ (the over-full bill), and on the grown table $1 + 0.48 \\approx 1.48$. One Greek letter, four witnessed numbers — the dial the whole unit turns. Compute α first; that is the register’s own first move.',
  },

  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\frac{n}{m}',
    note: 'Keys over slots — the price dial. The seven-slot census ran at 15/7 ≈ 2.14, over-full; the grown ledger runs at 15/31 ≈ 0.48, half-full. Every expected cost in the unit is a reading on this one ratio.',
  },

  {
    kind: 'formula',
    name: 'The probe-cost bound',
    latex: '\\text{unsuccessful search} \\le \\frac{1}{1-\\alpha}',
    note: 'Open addressing’s law: the expected probes of an unsuccessful search are at most the reciprocal of the empty share. At α = 15/31 the bound is 31/16 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it.',
  },

  {
    kind: 'derivation',
    title: 'The bound on the grown ledger — 31/16 in two moves',
    statement: 'The grown ledger holds 15 keys in 31 slots under open addressing. Derive the unsuccessful-search bound at this load factor, and place the two witnessed averages against it.',
    steps: [
      { label: 'Read the dial', formula: '\\alpha = \\frac{15}{31} \\approx 0.48', explanation: 'Fifteen keys, thirty-one slots — the honest half-full register. The table is just under half used, and that is where the probing prices live.' },
      { label: 'Take the empty share', formula: '1 - \\alpha = 1 - \\frac{15}{31} = \\frac{16}{31}', explanation: 'Sixteen of the thirty-one cells stand empty. The empty share is 16/31, and the bound is its reciprocal.' },
      { label: 'Invert', formula: '\\frac{1}{1-\\alpha} = \\frac{31}{16} = 1.9375', explanation: 'The expected probes of an unsuccessful search are at most 31/16 ≈ 1.94. A successful search is typically cheaper still. And the witnesses land on both sides.' },
      { label: 'Check against the witnesses', explanation: 'The linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess over the uniform-hashing law. The double census averaged 1.53 — under the bound, the second hash’s step spending the walk more honestly. And chaining on the same ledger reads 1 + α ≈ 1.48.' },
    ],
    result: 'The unsuccessful-search bound at α = 15/31 is 31/16 = 1.9375 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it, and the chaining price on the same ledger is 1 + 0.48 ≈ 1.48.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The dial read twice, cold',
    steps: [
      'Take the first reading — the seven-slot census. $\\alpha = n/m = 15/7 \\approx 2.14$: the table is over-full before any policy is chosen.',
      'So, price it. Chaining reads $1 + \\alpha \\approx 3.14$ — the over-full bill, honestly paid, because chains grow past their slots. But the open-addressing bound $1/(1-\\alpha)$ refuses to exist at all: $1 - \\alpha$ is negative. And the refusal witness — the eighth key’s infinite walk — is exactly that reading made flesh.',
      'Now, take the second reading — the grown ledger. $\\alpha = 15/31 \\approx 0.48$: the honest half-full register, with sixteen of thirty-one cells empty.',
      'Check the prices it writes. The unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$, straddled by the linear census 2.0 and the double census 1.53. The chaining price $1 + 0.48 \\approx 1.48$. And the refusal line crossed nowhere — 15 < 31, so the discipline can seat every arrival.',
      'Hence the register’s method in one line. Compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing. And the refusal line α < 1 sorts which prices exist at all.',
    ],
    answer: 'Seven slots: α ≈ 2.14 — chaining 3.14, the probing bound refused (the eighth key’s infinite walk). Thirty-one slots: α ≈ 0.48 — the bound 31/16 ≈ 1.94 (linear 2.0 above it, double 1.53 below it), chaining 1.48. The dial first, the price second, the refusal line α < 1 always.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the rehash walk.** When the dial’s readings stop being honest, the table grows. The rehash takes the seven-slot census and re-seats every key by the same division hash on the new modulus: m = 31. The walk is exactly fifteen re-seats — each key hashed once into the new table, chains rebuilt from scratch. And the cost is O(n), once. Not per insert. Not per search. Once. The dial falls from 2.14 to 0.48, and the chaining price from 3.14 to 1.48. But the honest census keeps the birthday’s warning in view. Of the thirty-one slots, 10 are used and 21 stand empty. The used slots hold 6 lone keys and 4 colliding slots. And the longest direct-hash chain is still 3, standing at slot 25. The growth did not abolish the collision — no growth ever does. It moved the average to where the average is honest. And the guarantees remain on average, not per slot. Once means once — say it before the register asks.',
  },

  {
    kind: 'algorithm',
    title: 'REHASH — the growth walk, 7 → 31',
    lines: [
      { code: 'REHASH(T, m_old = 7, m_new = 31)', note: 'the dial’s readings demanded it: α was 15/7 ≈ 2.14' },
      { code: '  T_new ← 31 empty slots', note: 'the next honest prime — 31, the chapter’s grown witness' },
      { code: '  for each key k seated in T:', note: 'the seven-slot census, key by key — 15 keys' },
      { code: '    seat k in T_new at h_new(k) = k mod 31', note: 'the same division hash, the new modulus' },
      { code: '  T ← T_new;  discard T', note: '15 re-seats, once — O(n), the whole cost of growth' },
    ],
    note: 'The dial after the walk: α = 15/31 ≈ 0.48, the chaining price 1.48 — and the honest census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, the longest chain still 3 at slot 25.',
  },

  {
    kind: 'table',
    caption: 'The rehash dial — before and after the growth walk, the same fifteen keys. The cost: fifteen re-seats, once — O(n).',
    head: ['The reading', 'Before — m = 7', 'After — m = 31'],
    rows: [
      ['the load factor α', '15/7 ≈ 2.14 — over-full', '15/31 ≈ 0.48 — half-full'],
      ['the chaining price 1 + α', '≈ 3.14 — the over-full bill', '≈ 1.48'],
      ['slots used', '7 of 7 — every slot holds a chain', '10 of 31 — 21 stand empty'],
      ['the census', '3 chains of three, 2 pairs, 2 lone keys', '6 lone keys, 4 colliding slots'],
      ['the longest chain', '3 (slot 0’s queue among them)', 'still 3 — standing at slot 25'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The re-seating walked, and priced',
    steps: [
      'Take the trigger. The seven-slot census runs at α = 15/7 ≈ 2.14, with the average chaining price 3.14. The dial’s readings have stopped being honest. So the desk grows the table to the next honest prime, m = 31.',
      'So, walk the re-seating. Every one of the fifteen keys is hashed afresh by the division method on the new modulus — $h_{\\text{new}}(k) = k \\bmod 31$ — and seated in the new table. The chains are rebuilt from scratch, not carried over.',
      'Now, count the walk. Fifteen re-seats, each one hash computation and one seating. The rehash costs O(n), once — and nothing in the table’s later life pays it again.',
      'Check the honest census on the far side. 10 of 31 slots used — 6 lone keys and 4 colliding slots — with 21 cells standing empty. And the longest direct-hash chain is still 3, standing at slot 25 — the birthday honesty again, on average, not per slot.',
      'Hence the amortized close. The O(n) rehash is charged across the O(n) inserts that caused it, and the doubling ladder’s arithmetic stays light. The total re-seat work over n inserts sums like a geometric series, so each insert pays O(1) on average, the growth included.',
    ],
    answer: 'Fifteen re-seats by k mod 31, once — O(n). The dial falls 2.14 → 0.48; the chaining price 3.14 → 1.48; the census: 10 of 31 used, 6 lone, 4 colliding, 21 empty — and the longest chain still 3 at slot 25. Amortized: each insert stays O(1) on average.',
  },

  {
    kind: 'para',
    text: 'The amortized honesty deserves its own recital. It is the promise’s last defence, and the register’s least-understood line. The rehash is expensive — fifteen re-seats, O(n). A naive accounting would say the insert that triggered it paid fifteen prices for one booking. The amortized ledger refuses that accounting. The growth happened because many inserts filled the table, so the walk is charged across them all. Better still, the growth multiplies the room — 7 → 31 — so the next rehash is far away, and far cheaper per key. The total re-seat work over n inserts behaves like a geometric series, which sums to O(n) — a constant per insert. That is the doubling ladder’s arithmetic, kept deliberately light here: the Algorithms book owns the full analysis. The bookkeeping honesty is the point. O(1) on average per insert, with the growth included, is a promise about a ledger — not about any single walk. Spread the bill, keep the average — that is the whole trick.',
  },
]

/* Seat 7.R — “Unit 7 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s five families; the
   ten-structure cost table figure ds7RCostTableSvg(); the week plan),
   THE CH.8 DOORSTEP (graphs and sets — the adjacency matrix against
   the list, the DFS/BFS traversals as structure discipline, the
   disjoint-set/union-find with its near-constant craft; the hash’s
   O(1) against the graph’s O(V+E) named forward; Illustration 10),
   the quiz (pinned key [3, 1, 4, 0, 0]) and the exercise census (13
   questions across L1/L2/L3 spanning all three content seats — at
   least three drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds7RProbeDrillSvg()
   and ds7RSlotDrillSvg() are defined in part A and called here. */

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the ten-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the hash table’s craft arrives in five standing families. Every one of them is answered by a witness this review has just re-run. That is the point of re-running them: the register’s questions are the witnesses, with the names changed. So learn the family, recognise the question, and reach for the matching drill. The five families, with the drill that owns each, are the census below. History asks who and when. Craft asks how and why. This unit is craft. Five families, five drills — count them.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Hash-function identification — given h and a named key, the slot: answered by one division with remainder (Kiran 47187 = 7 × 6741, so slot 0, third in the chain), and by telling the two methods apart — the division $k \\bmod m$ against the multiplication constant A ≈ 0.618.',
      'The modulus-choice trap — why a power-of-two modulus betrays the PNRs (only the low bits survive; the leading digits vanish) and why the primes 7 and 31 are the chapter’s honest witnesses.',
      'Probe-sequence traces — where a named key lands under each discipline: the linear walk home, home + 1, home + 2 …; the double walk’s key-hashed step; Omkar’s bill of 5 against his landing at 1.',
      'The refusal and the α < 1 law — fifteen keys into seven slots, the eighth key’s infinite walk, and the tolerance contrast: chaining seated the same census at α = 15/7 ≈ 2.14.',
      'The α arithmetic — given n and m, the expected probes: α itself, the chaining price 1 + α, the open-addressing bound 1/(1−α), and where each witnessed average sits — the register’s most-quoted family.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the hash questions the register asks. And all four are censuses. Identification appears as “key k hashes to which slot?” — answered in one line of remainder arithmetic, with Kiran 47187 → slot 0 the standing example, and the modulus trap as the follow-up. Probe traces appear as “where does the key land under linear probing?” — answered by the walk, home and step named, never by a memorised landing. The refusal appears as “why can this insert not terminate?” — answered by α < 1 and a full table. And the α arithmetic appears as “given n = 15 and m = 31, the expected probes of an unsuccessful search” — answered by the dial: 1/(1−α) = 31/16 ≈ 1.94, with 1 + α ≈ 1.48 the chaining companion. So practise the censuses. The laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for the last time this unit. Ten structures — everything the book has shipped — each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue. Not as a ranking — as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the hash’s row is printed at the foot for exactly one reason: it is the row that answers the desk’s standing question, membership, in one probe. Ten prices, one page — the whole shelf in one look.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far. The array: O(log n) sorted search, 4 probes at 15; O(n) insert — the ripple. The linked list: O(n) search walking the couplings; the two-write insert. The stack: peek O(1) at the one open end. The queue ring: dequeue O(1) — and 4.2’s waitlist, served by the O(n) scan, its debt paid. The BST: O(h) — 4 balanced, 11 on the spine. The AVL: O(log n) guaranteed, at most 5 hops at 15. The threaded tree: the successor in one hop; inorder O(n), no stack. The B-family: 3 node reads at 1,000,000 — the fan-out flattening the tree. The heap: peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8. And the hash, this unit’s row in emerald: find O(1) — one probe at α = 0.48 with the bound 1.94 above it; insert O(1) amortized — 15 re-seats charged across the inserts; no order kept — membership the whole promise, the birthday honesty priced.',
    svg: ds7RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession. The array confesses that computed addresses and the ripple are one contract — and the hash is the array’s own promise, rescued from that contract’s memory bill. The linked list confesses the mirror, and its chain is the hash’s first collision discipline. The stack and the ring confess nothing — their disciplines are their speeds. The BST confesses that order without shape is arrival-order roulette. The AVL confesses the price of the guarantee. The threaded tree confesses the waste it recycled. The B-family confesses the medium it serves. The heap confesses that its find is not a search at all. And the hash’s row — the newest — confesses the most interesting limit of all. It keeps no order, so it cannot answer the tree’s question (rank, successor), and it cannot answer the heap’s question (the extreme). What it buys is the named key, in one probe, honestly priced in α. A specialist’s row — and membership is exactly a specialist’s question. Ten rows, and each one honest.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides. Nothing in this unit decays at the same rate, so the re-practice plan should not treat it as one subject. The census-shaped laws — the division method, the two formulas, the refusal line — are single-glance sentences with receipts. They keep themselves. What decays fastest is the procedures: the probe traces and the census recitals, which must run under pressure, with no intermediate receipt, until the last cell lands. So schedule the procedures, not the laws. Little and often beats one long cram — that is how procedures are kept.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the two censuses of Illustrations 4 and 7 from memory — cover the census tables and recite the seven chains and the fifteen probe bills before you check a single cell.',
      'In three days, cold: work the exercise census below as a self-test — write every dial reading and every landing down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh probe trace on the grown ledger, and a fresh census recital on the seven-slot table — the register takes exactly these two first, and the drills are the last section’s plates.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 8 — graphs and sets' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the act one last time. The second act gave the array three laws. Chapter 5 gave it order, and the search trees walked logarithms. Chapter 6 gave it priority, and the heap pinned the extreme to cell 1. Chapter 7 gave it address, and the desk finds any named PNR in one probe, the cost honestly written in α. That was the act’s project — to make the array answer questions it could not answer as a plain ledger of cells. And the hash closes it, because the hash is the array with nothing added. No order law inside the nodes. No heap property. No shape at all. Just the computed address, the collision policy, and the Greek letter that prices them. The promise the whole unit built is exactly the promise the direct address made in the first paragraph — one read — kept honest, at a memory bill the desk can actually pay. One read, one price — that is the act’s close.',
  },

  {
    kind: 'para',
    text: 'The third act opens with structures the array cannot host: graphs and sets. A graph is vertices joined by edges — stations joined by track, passengers joined by bookings in common. And its questions are connection questions. Is Omkar reachable from Anaya’s booking? What is the shortest route? Is the network connected? The hash cannot hear these questions. Nothing in a hashed cell knows which other cells it connects to, so the connection answer costs a full scan at best. The graph’s two representations trade cells for speed, the way the whole book has traded. The adjacency matrix reserves a cell for every possible edge — V² cells — and answers “is there an edge between these two?” in one read. That is the direct-address instinct, one last time. The adjacency list reserves a cell only for each edge that exists — V + E cells — and gives up the one-read edge test to the traversal’s economy.',
  },

  {
    kind: 'formula',
    name: 'The adjacency trade',
    latex: '\\text{matrix } \\Theta(V^{2}) \\text{ cells} \\quad \\text{against} \\quad \\text{list } \\Theta(V+E) \\text{ cells}',
    note: 'The matrix buys the one-read edge test with the whole edge universe in memory — the direct-address instinct applied to edges. The list pays only for edges that exist and owns the traversal’s law in exchange: O(V+E), the price both DFS and BFS obey on it.',
  },

  {
    kind: 'para',
    text: 'The traversals are the graph’s structure discipline — the counterpart of the heap’s sift and the hash’s probe walk. Depth-first search dives along edges, and backs out when the track ends. Breadth-first search ripples outward, in rings of increasing distance. Both touch each vertex once and each edge once on the list representation. That is the traversal law — O(V+E) — the price every graph question rides. And the third structure at the door is the disjoint set — the union-find. It answers “are these two in the same component?” and merges components with a near-constant amortized craft: the same amortized honesty the rehash taught, at the graph’s own door. Named forward, the standing comparison the shelf will build: the hash’s O(1) membership against the graph’s O(V+E) traversal — two different promises about two different question shapes, and the systems that need both keep both. Two walks, one law — each vertex once, each edge once.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The doorstep — the two costs, named forward',
    steps: [
      'Take the hash’s one probe. The desk asks “is this PNR on the roster?” — one probe at α = 0.48, the bound 1.94 riding above, the double census’s 1.53 under it. Membership: the promise this whole unit priced.',
      'So, ask the hash the graph’s question: “which bookings connect Anaya to Omkar?” The hash has no edges. Nothing in a hashed cell knows about connection. And the answer degrades to scanning everything the desk ever hashed.',
      'Now, take the graph’s ledger. The adjacency matrix owns V² cells, and answers the edge question in one read — the direct-address instinct one last time. The adjacency list owns V + E cells, and answers the connection questions in O(V+E), the law both traversals obey.',
      'Check the discipline named. DFS and BFS, the graph’s traversals — each vertex once, each edge once, the structure discipline the third act rides. And the disjoint-set’s near-constant merges stand beside them, the amortized honesty the rehash taught.',
      'Hence the forward comparison in one line. The hash’s O(1) answers membership. The graph’s O(V+E) answers connection. The union-find answers component questions in near-constant amortized time. Three promises, three structures — and chapter 8 opens by building the second and third.',
    ],
    answer: 'The hash: membership in one probe, no edges, no extremes. The graph: connection in O(V+E) — the matrix’s V² one-read edge test against the list’s V + E traversal economy. The union-find: near-constant components, amortized. Three promises named forward; chapter 8 builds the connection structures.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. A promise inherited from the array, compressed by the hash function, answered by two collision disciplines, priced on one dial, and kept honest by amortized growth. Four lessons, eight receipts, and a register of witnesses you can now recite cold. The neighbours stand at their own doors. The Algorithms book owns the hash-based families’ analysis beyond this register. The Database Management Systems book owns the disk-scale indexes the B+ hand-off named. And the Operating Systems book keeps its own hashed tables at the scheduler’s door. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s roster is found in one probe. Go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine seats the fifteen PNRs by the division method, h(k) = k mod 7. Recite the census. Which slots hold chains of three? Which hold pairs? Which hold lone keys? And how many slots collide?',
        options: [
          'Slots 0, 2 and 6 hold pairs; slots 3 and 5 hold the chains of three, Bhaskar-Chinmay-Kiran among them; slots 1 and 4 hold lone keys — 4 of 7 slots collide.',
          'Slots 1, 3 and 5 hold the chains of three; slots 0, 2, 4 and 6 hold pairs; no slot holds a lone key — 6 of 7 slots collide.',
          'Every slot holds at most two keys — three pairs and four lone keys across the seven slots, the longest chain 2, and only 3 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three — Bhaskar-Chinmay-Kiran, Esha-Harsh-Omkar, Farid-Gauri-Indrayani; slots 3 and 5 hold pairs — Divya-Jayant, Anaya-Niraja; slots 1 and 4 hold lone keys — Mandar, Lalita: 5 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three; slots 3 and 5 hold pairs; slots 1 and 4 hold lone keys — but only 2 of 7 slots collide, the chains and pairs sharing their slots peacefully.',
        ],
        answer: 3,
        explain:
          'The engine’s census, verbatim. The three-of-a-kind slots are 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani). The pairs sit at 3 (Divya-Jayant) and 5 (Anaya-Niraja). The lone keys sit at 1 (Mandar) and 4 (Lalita). And a slot collides whenever it holds more than one key. So the colliding slots are 0, 2, 3, 5 and 6: five of seven — option 3, complete. Option 0 swaps the chains and the pairs — the census’s queues of three stand at 0, 2 and 6 — and then miscounts its own collisions: the pairs’ slots collide too, making 5, not 4. Option 1 moves the chains to the odd slots and abolishes the lone keys — Mandar rides slot 1 and Lalita slot 4, two of the census’s seven facts gone. Option 2 flattens the census to at-most-two. But three slots hold queues of three, so the longest chain is 3, not 2 — and its count of 3 misses both pairs and two of the three chains. Option 4 recites the census correctly, and then refuses its own arithmetic: five slots hold more than one key, so the colliding count is 5, never 2.',
      },
      {
        q: 'The grown ledger holds all fifteen keys in thirty-one slots, under open addressing. State the load factor and the unsuccessful-search bound. Then place the witnessed averages against it.',
        options: [
          'α = 31/15 ≈ 2.07 — the ledger is over-full, and the bound 1/(1−α) is negative, so the probing prices are void.',
          'α = 15/31 ≈ 0.48 — the honest half-full register; the bound 1/(1−α) = 31/16 ≈ 1.94, with the linear census 2.0 riding it and the double census 1.53 under it.',
          'α = 15/31 ≈ 0.48 — and the unsuccessful-search bound is 1 + α ≈ 1.48.',
          'α = 15/7 ≈ 2.14 — the census is over-full even on the grown ledger, so the bound is refused.',
          'α = 15/31 ≈ 0.48 — and the bound is exactly 2.0, which is why the linear census equals it by law.',
        ],
        answer: 1,
        explain:
          'Read the dial first: α = n/m = 15/31 ≈ 0.48, with sixteen of thirty-one cells standing empty. The unsuccessful-search bound is the reciprocal of that empty share, 1/(1−α) = 31/16 = 1.9375 ≈ 1.94. And the witnesses straddle it. The linear census averaged 2.0, riding the bound from above with clustering’s honest excess. The double census 1.53 stays under it — option 1. Option 0 inverts the ratio (α is keys over slots, not slots over keys), and then reports its own absurdity: a negative bound is the refusal’s signature on an over-full table, not a reading of this half-full ledger. Option 2 quotes the chaining price 1 + α ≈ 1.48 — the successful-search line for the chaining discipline — as if it were open addressing’s bound. The two formulas live on different disciplines. Option 3 hands back the seven-slot table’s α — the reading before the growth, 15/7, not the grown ledger’s. Option 4 confuses witness with law: the linear census’s 2.0 is an engine measurement that happens to sit just above 1.94. The bound is a law under uniform hashing, not a promise that every census equals it.',
      },
      {
        q: 'The comparison census: the same fifteen keys, the same m = 31 ledger — linear probing against double hashing. Recite the averages, the cluster, and Omkar’s two bills.',
        options: [
          'Both disciplines average 2.0 probes — the second hash evens out the individual walks but cannot move the average.',
          'Linear averages 1.53 and double averages 2.0 — the second hash concentrates the walks onto busy lanes.',
          'Linear averages 2.0 and owns no cluster; double averages 1.53 and owns the primary cluster of 6.',
          'Linear averages 2.0 with a primary cluster of 6; double averages 1.53 — but Omkar still pays 5 under both disciplines.',
          'Linear averages 2.0 — Omkar’s 5-probe bill the cluster’s price, the longest run of consecutive occupied cells 6; double averages 1.53, and Omkar is found at the first probe, the second hash’s step moving his walk off the crowded lane.',
        ],
        answer: 4,
        explain:
          'The engine ran both disciplines on identical keys, order and modulus. Linear probing spent 30 probes — average exactly 2.0 — with the primary cluster of 6 consecutive occupied cells, and Omkar’s 5 the top bill. Double hashing spent 23 — average 1.53 — and found Omkar at the first probe, the key-hashed step moving his walk off the lane the cluster clogged — option 4. Option 0 denies the measured difference: 30 probes against 23, on the same roster, is the whole point of the comparison. Option 1 swaps the averages — the improvement belongs to the second hash, whose step depends on the key rather than on the probe number. Option 2 reassigns the cluster: the primary cluster is linear probing’s disease, born of the +1 step that grafts every collided walk onto the same lane. The second hash’s varying step is precisely the cure that breaks the graft. Option 3 keeps half the census, and then denies the other half: Omkar’s cure is the engine’s own reading — under double hashing he pays 1, not 5.',
      },
      {
        q: 'The refusal witness: fifteen keys, seven slots, open addressing. What happens, and what law does the walk name?',
        options: [
          'The table fills at the seventh insert; the eighth key probes its home, then every neighbour, and cycles forever — open addressing demands α < 1, and 15 > 7 refuses it; chaining had seated the same census at α = 15/7 ≈ 2.14.',
          'The eighth key wraps the table by the modulus and lands back at slot 0, where the discipline finally seats it.',
          'The refusal is that the average search price reaches 3.14 probes, the highest the register asks.',
          'Open addressing demands α ≤ 2 — two keys per cell are tolerated before the walk slows.',
          'The table refuses the roster because 7 shares a common factor with the PNRs, so the hash values repeat.',
        ],
        answer: 0,
        explain:
          'Seven slots seat seven keys — the table is full at the seventh insert. And the eighth key’s walk never ends. Home slot occupied. Every neighbour occupied. The modulus wraps the probe sequence back to the start, cycling forever. The insert cannot land — and the walk names the law: open addressing demands α < 1, a free cell for every arrival, and 15 > 7 refuses it by more than double. Chaining seated the same census at α = 15/7 ≈ 2.14, with the price 1 + α ≈ 3.14 — option 0. Option 1 invents a landing the arithmetic forbids: wrapping returns to cells already occupied, and the modulus only cycles the walk — it never frees a cell. Option 2 names a cost, not a refusal. 3.14 is the chaining price of an over-full table, honestly paid, because chains grow past their slots. Option 3 invents a tolerance law open addressing does not have: every cell holds at most one key, so the line is α < 1, not α ≤ 2. Option 4 blames the modulus — 7 is prime and shares no factor with the census. The refusal is about capacity, 15 keys against 7 cells, not about the hash values repeating.',
      },
      {
        q: 'The rehash witness: the seven-slot table grows to thirty-one. What does the walk cost, what does the dial do, and what does the honest census find?',
        options: [
          'Fifteen re-seats by the same division hash on the new modulus, once — O(n); α falls 2.14 → 0.48; the census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3, standing at slot 25.',
          'Fifteen re-seats, and every one of the thirty-one slots ends up used — the growth abolishes the collisions, so no chain is longer than 2.',
          'The rehash is free — the keys keep their seats and only the array grows, so α rises from 0.48 to 2.14 as the desk adds slots.',
          'The walk costs O(1) amortized at the moment of the rehash itself — the fifteen re-seats are charged to the single insert that triggered them.',
          'The rehash re-seats the keys by a fresh multiplication hash, A ≈ 0.618, because the division hash cannot serve a larger modulus.',
        ],
        answer: 0,
        explain:
          'The growth walk re-seats every key by the same division method on the new modulus — h(k) = k mod 31 — fifteen re-seats, once, O(n). The dial falls 2.14 → 0.48, and the chaining price 3.14 → 1.48. And the honest census on the far side: 10 of 31 slots used, 6 lone keys, 4 colliding slots, 21 cells empty, and the longest direct-hash chain still 3, standing at slot 25 — the birthday honesty again, on average, not per slot — option 0. Option 1 promises the growth cannot keep: 21 slots stand empty (only 10 used), and slot 25 still queues three keys. Growth moves the average, never the birthday. Option 2 is backwards twice. The keys cannot keep their seats, because k mod 7 and k mod 31 disagree on nearly every key. And α falls as m grows — it does not rise. Option 3 mischarges the ledger: the amortized honesty divides the O(n) walk across all the inserts that filled the table, not onto the one insert that triggered it. That spreading is exactly what keeps every insert O(1) on average. Option 4 swaps the hash: the rehash keeps the division method. The multiplication constant A ≈ 0.618 names the other function the chapter taught, not a rehash replacement.',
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
            q: 'R1 (7.1). Hash-function identification, cold. The engine hashes by h(k) = k mod 7. Recite the full slot census — which slots hold chains of three, which hold pairs, which hold lone keys. Then place Kiran 47187 exactly, and say why his position is the worst-case walk.',
            solution: [
              'Take the roster. Fifteen PNRs — Anaya 41207 the lowest and Omkar 49751 the highest — all hashed by the division method $h(k) = k \\bmod 7$ into seven slots.',
              'So, recite the chains of three: slot 0 queues Bhaskar, Chinmay, Kiran; slot 2 queues Esha, Harsh, Omkar; slot 6 queues Farid, Gauri, Indrayani.',
              'Now, the pairs and the lone keys. Slot 3 holds Divya with Jayant. Slot 5 holds Anaya with Niraja. Slot 1 holds Mandar alone. Slot 4 holds Lalita alone. And 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated.',
              'Check Kiran. $47187 = 7 \\times 6741$ exactly, so $h(47187) = 0$ — Kiran rides slot 0, third in the queue of three, behind Bhaskar and Chinmay.',
              'Hence the worst-case walk. A chaining search for Kiran probes the slot once, then walks the chain — Bhaskar, Chinmay, Kiran — three chain steps. That is the census’s longest chain, and the unit’s standing worst case.',
            ],
            answer:
              'Chains of three at 0 (Bhaskar, Chinmay, Kiran), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita) — 5 of 7 slots collide. Kiran 47187 = 7 × 6741, slot 0, third in the chain: the worst-case walk of three.',
          },
          {
            q: 'R2 (7.2). The chaining arithmetic, cold. On the seven-slot census, state the load factor, the average chaining price, and the worst-case walk. Then say why chaining tolerates an over-full table, where open addressing cannot.',
            solution: [
              'Take the counts. n = 15 keys, m = 7 slots — the table is over-full before any policy is even chosen.',
              'So, read the dial: $\\alpha = n/m = 15/7 \\approx 2.14$ — more keys than slots, α above 1.',
              'Now, price the discipline: the chaining search costs $1 + \\alpha \\approx 3.14$ — one probe to the slot, then the chain’s share of the walking.',
              'Check the worst case: the longest chain in the census is 3 — Kiran’s queue at slot 0 — so the worst walk costs one probe plus three chain steps.',
              'Hence the tolerance. A chain is a linked list, and it grows past its slot without limit — so α > 1 merely lengthens the queues. Open addressing seats every key in a table cell, so a free cell must exist for every arrival — α < 1. And 15 > 7 is the refusal witnessed.',
            ],
            answer:
              'α = 15/7 ≈ 2.14; the chaining price 1 + α ≈ 3.14; the worst walk 3 (Kiran, slot 0). Chaining tolerates α > 1 because chains grow past their slots; open addressing demands α < 1 — a free cell per arrival — and refuses 15 keys into 7.',
          },
          {
            q: 'R3 (7.3). The load-factor arithmetic, cold. The grown ledger holds 15 keys in 31 slots. Compute α and the unsuccessful-search bound. Set the two witnessed averages against the bound. Then price the chaining search on the same ledger.',
            solution: [
              'Take the counts: n = 15 keys, m = 31 slots — the honest half-full register.',
              'So, read the dial: $\\alpha = 15/31 \\approx 0.48$ — sixteen of thirty-one cells standing empty.',
              'Now, take the bound: $1/(1-\\alpha) = 1/(1-15/31) = 1/(16/31) = 31/16 = 1.9375 \\approx 1.94$ — the unsuccessful search’s at-most price.',
              'Check the witnesses against it. The linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess. The double census averaged 1.53 — under the bound, the second hash spending the walk more honestly.',
              'Hence the chaining companion on the same ledger: $1 + \\alpha = 1 + 0.48 \\approx 1.48$ — four numbers off one dial: 1.48, 1.53, 1.94, 2.0.',
            ],
            answer:
              'α = 15/31 ≈ 0.48; the bound 31/16 = 1.9375 ≈ 1.94. Linear 2.0 rides the bound; double 1.53 stays under it; chaining on the same ledger reads 1 + 0.48 ≈ 1.48.',
          },
          {
            q: 'R4 (7.2). The linear census, cold. Recite the fifteen probe bills on the m = 31 linear table. Compute the average. Name the three most expensive walks. And explain Omkar’s bill as the cluster’s price.',
            solution: [
              'Take the census in arrival order: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5.',
              'So, total and average. The bills sum to 30 probes across 15 keys — $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
              'Now, the expensive walks. Omkar’s 5, then Indrayani’s 3 and Lalita’s 3 — the three bills above the average, all paid late in the arrival order as the table filled.',
              'Check the structure behind the top bill. The primary cluster — the longest run of consecutive occupied cells after the fifteen inserts — measures exactly 6. And Omkar’s walk crossed it: home slot occupied, three neighbours occupied, the landing at the fifth probe.',
              'Hence the mechanism. The +1 step grafts every collided walk onto the same lane, so keys sharing a home share the whole walk — and each landing lengthens the run. Omkar, arriving last, paid the cluster the fourteen earlier arrivals built.',
            ],
            answer:
              'Bills: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — total 30, average 2.0. Dearest: Omkar 5, Indrayani 3, Lalita 3. The primary cluster of 6 priced Omkar’s walk: home and three neighbours taken, landing at probe 5.',
          },
          {
            q: 'R5 (7.1). The direct-address bill, cold. State what direct addressing promises for the fifteen-PNR roster. Compute the array it demands. Name the honest waste. Then say what the hash function does to the bill.',
            solution: [
              'Take the promise. Chapter 2’s array, with the key as the index — a cell reserved for every possible key, and any named key’s question answered in one read, worst case O(1), no average-case asterisk.',
              'So, compute the demand. The roster’s PNRs run 41207 (Anaya) to 49751 (Omkar). Key-as-index addressing must span cells 0 through 49751 — that is $49751 + 1 = 49{,}752$ slots.',
              'Now, name the waste. 15 passengers seated against 49,752 cells — $49{,}752 - 15 = 49{,}737$ standing empty forever.',
              'Check the compression. The division hash $h(k) = k \\bmod 7$ folds the same roster into 7 slots, and the bill falls from 49,752 cells to 7. But the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three.',
              'Hence the trade the whole unit prices. The one-read promise is bought either with memory (the direct address, 49,752 slots) or with a collision policy (the hash table, 7 slots and the birthday honesty). The hash table is the second purchase.',
            ],
            answer:
              'Direct addressing: one read, worst case — at 49,752 slots for 15 passengers, 49,737 of them empty. The hash function compresses to 7 slots at the price of the collision: 5 of 7 slots colliding, chains of three — the promise kept, the bill restructured.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (7.1). The birthday census, cold. Compute the probability that, among 23 people, two share a birthday across 365 days. Name the engine’s product. And state the hashing moral in one clause.',
            solution: [
              'Take the complement: no two of the 23 share a day. The first person takes any of 365 days. And the i-th newcomer then avoids all earlier people with probability $1 - i/365$.',
              'So, multiply the avoidances — the 22 factors from $1 - 1/365$ up to $1 - 22/365$. The product, the chance that nobody shares anything with anybody, is about 0.4927.',
              'Now, take the complement of that: $1 - 0.4927 = 0.5073$. A 50.7% chance of at least one shared birthday, at only 23 people.',
              'Check the scale. 23 people is barely 6% of the 365 days — the crowd is nowhere near filling the calendar, yet the collision coin has already flipped past half.',
              'Hence the hashing moral. Keys are people, and slots are days. The same arithmetic runs on every insert — collisions arrive long before the table fills. So the collision policy is load-bearing from the first key.',
            ],
            answer:
              'P(shared birthday among 23) = 1 − ∏(1 − i/365) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The moral: the hash table collides early by arithmetic, not by bad luck — the policy must exist from the first insert.',
          },
          {
            q: 'R7 (7.2). The refusal witnessed, cold. Fifteen keys, seven slots, open addressing. Walk the eighth key’s insert. State the law the walk names. And price the same census under chaining instead.',
            solution: [
              'Take the state: seven slots, seven keys already seated — the table is full at the seventh insert, α = 1, no free cell anywhere.',
              'So, walk the eighth key. Probe 1, the home slot — occupied. The linear step to the next — occupied. And so on through all seven cells, each probe finding what the last one found.',
              'Now, watch the wrap. After the seventh cell, the modulus returns the walk to the home slot. The probe sequence cycles, and the insert can never land: the loop does not terminate.',
              'Check the law. Open addressing demands α < 1 — a free cell must exist for every arrival. And the roster’s 15 > 7 refuses it by more than double.',
              'Hence the chaining price of the same census. Chains grow past their slots, so α = 15/7 ≈ 2.14 is tolerated at $1 + \\alpha \\approx 3.14$ average, the worst walk 3 — over-full, honest, no refusal.',
            ],
            answer:
              'Fills at the seventh insert; the eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the law is α < 1, refused by 15 > 7. Chaining prices the same census: α = 15/7 ≈ 2.14, average 1 + α ≈ 3.14, worst chain 3.',
          },
          {
            q: 'R8 (7.2). The two probe censuses side by side, cold. On the same m = 31 ledger, recite the double-hashing census and compute its average. Set it against the linear census. Then explain why one key pays more under the better discipline.',
            solution: [
              'Take the double census in arrival order: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1.',
              'So, total and average. The bills sum to 23 probes across 15 keys — $23/15 \\approx 1.53$, against the linear census’s 30 probes and 2.0.',
              'Now, the per-key honesty. Chinmay pays 3 under double hashing, against 2 under linear probing — a key-hashed step can land a walk on a busier lane than +1 would have. The discipline buys the average, not every bill.',
              'Check the cured extreme. Omkar’s bill falls from 5 to 1 — the second hash’s step moved his walk off the crowded lane. And the primary cluster’s graft (keys sharing a home sharing the whole walk) is exactly what the varying step breaks.',
              'Hence the comparison census on one plate. Chaining at $1 + \\alpha \\approx 3.14$ on the over-full seven-slot table; linear at 2.0 with the 6-cluster; double at 1.53 — one roster, three disciplines, the costs named.',
            ],
            answer:
              'Double census: 23 probes, average ≈ 1.53 (linear: 30, 2.0). Chinmay pays 3 against linear’s 2 — the average is bought, not every bill; Omkar falls 5 → 1, the key-hashed step moving his walk off the crowded lane. Chaining 3.14 · linear 2.0 · double 1.53 — the comparison census.',
            figures: [
              {
                caption:
                  'The fresh probe drill plate for this solution: Omkar 49751’s two walks on the thirty-one-slot ledger. Above, the linear walk — home slot and three neighbours occupied, badges 1 to 5, the landing at the fifth probe, the walk crossing the primary cluster whose longest run of consecutive occupied cells is 6. Below, the double walk — the home slot free at the first probe, with the second hash’s step having moved him off the crowded lane. The census panel prices both disciplines: linear average 2.0, with Omkar’s 5 the top bill; double average 1.53, with Omkar at 1.',
                svg: ds7RProbeDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (7.1). The slot census, drawn and covered. Cover the plate and recite: the chain at slot 0, the two other chains of three, the pairs, the lone keys. Then read the collision count, the load factor, and the worst-case walk off the drawing.',
            solution: [
              'Take the plate: the seven-slot table, every chain drawn as a linked list — slot 0’s queue first.',
              'So, recite slot 0: Bhaskar → Chinmay → Kiran 47187 — a chain of three, Kiran third. The other chains of three stand at slot 2 (Esha → Harsh → Omkar) and slot 6 (Farid → Gauri → Indrayani).',
              'Now, the pairs and the lone keys: slot 3 holds Divya → Jayant; slot 5 holds Anaya → Niraja; slot 1 holds Mandar alone; slot 4 holds Lalita alone.',
              'Check the census arithmetic. 15 keys seated — 3 + 3 + 3 + 2 + 2 + 1 + 1 — with slots 0, 2, 3, 5 and 6 holding more than one key: 5 of 7 collide, and $\\alpha = 15/7 \\approx 2.14$.',
              'Hence the worst-case walk off the drawing. The longest chain is 3 at slot 0, with Kiran third — one probe to the slot, three chain steps. And the average chaining price is $1 + \\alpha \\approx 3.14$.',
            ],
            answer:
              'Slot 0: Bhaskar, Chinmay, Kiran 47187 (Kiran third). Chains of three also at 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 5 of 7 collide; α = 15/7 ≈ 2.14; worst walk 3; 1 + α ≈ 3.14.',
            figures: [
              {
                caption:
                  'The fresh slot-census drill plate for this solution: the seven-slot table with every chain drawn — slot 0 (Bhaskar, Chinmay, Kiran 47187 in amber, Kiran third), slot 1 (Mandar, lone), slot 2 (Esha, Harsh, Omkar), slot 3 (Divya, Jayant), slot 4 (Lalita, lone), slot 5 (Anaya, Niraja) and slot 6 (Farid, Gauri, Indrayani) — with the census strip: 15 keys, 3 chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding, α = 15/7 ≈ 2.14, the chaining price 1 + α ≈ 3.14.',
                svg: ds7RSlotDrillSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (7.3). The rehash, cold and priced. Walk the growth 7 → 31. What is re-seated, and by what hash? What does the walk cost? What does the honest census find? And why does the O(n) bill leave the insert at O(1) on average?',
            solution: [
              'Take the trigger. The seven-slot census runs at α = 15/7 ≈ 2.14 — over-full, chains of three, the average 3.14. So the desk grows the table to the next honest modulus, m = 31.',
              'So, walk the re-seating. Every one of the fifteen keys is hashed afresh by the same division method on the new modulus, $h_{\\text{new}}(k) = k \\bmod 31$, and seated in the new table. The chains are rebuilt from scratch, not carried over.',
              'Now, count and read the far side. Fifteen re-seats, each one hash and one seating — O(n), once. And the honest census finds 10 of 31 slots used (6 lone keys, 4 colliding slots, 21 empty), with the longest direct-hash chain still 3, standing at slot 25.',
              'Check the dial. α falls 2.14 → 0.48, and the chaining price falls 3.14 → 1.48 — the growth bought exactly that reading.',
              'Hence the amortized honesty. The O(n) walk is charged across the O(n) inserts that caused it. And because the ladder grows m geometrically, the total re-seat work over n inserts sums like a geometric series to O(n) — a constant per insert, the growth included.',
            ],
            answer:
              'Fifteen re-seats by k mod 31, once — O(n). Census: 10 of 31 used, 6 lone keys, 4 colliding slots, longest chain still 3 at slot 25; α falls 2.14 → 0.48, the chaining price 3.14 → 1.48. Amortized across the inserts that filled the table, every insert stays O(1) on average.',
          },
          {
            q: 'R11 (7.3). The α arithmetic, the register’s standing form. Given (a) n = 15, m = 7 with chaining, and (b) n = 15, m = 31 with open addressing — compute α, the chaining price 1 + α, and the unsuccessful-search bound 1/(1−α) where it exists. State where the bound refuses to exist, and why.',
            solution: [
              'Take (a). $\\alpha = 15/7 \\approx 2.14$ — the chaining price $1 + \\alpha \\approx 3.14$. And the bound $1/(1-\\alpha)$ does not exist here, because $1 - \\alpha$ is negative: the open-addressing prices are void on an over-full table.',
              'So, read that refusal arithmetically. The bound is the reciprocal of the empty share. On a table with more keys than slots, the empty share is negative — and the eighth key’s infinite walk is this sign made flesh.',
              'Now, take (b): $\\alpha = 15/31 \\approx 0.48$ — the empty share is $16/31$, so the bound is $1/(1-\\alpha) = 31/16 = 1.9375 \\approx 1.94$.',
              'Check the witnesses on the dial. The linear census 2.0 rides the bound from above (the primary cluster’s excess over the uniform-hashing law). The double census 1.53 stays under it. And the chaining companion on the same ledger is $1 + 0.48 \\approx 1.48$.',
              'Hence the method in one line. Compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing. And the refusal line α < 1 sorts which prices exist at all.',
            ],
            answer:
              '(a) α ≈ 2.14: chaining 3.14; the bound refused — 1 − α is negative, the over-full table’s signature. (b) α ≈ 0.48: the bound 31/16 ≈ 1.94, chaining 1.48. The bound exists exactly while α < 1; the refusal line sorts the disciplines before any price is quoted.',
          },
          {
            q: 'R12 (7.1). Identification and the modulus trap. (a) Place Kiran 47187 under h(k) = k mod 7, showing the arithmetic. (b) Name the chapter’s two hash methods and their constants. (c) State the good-modulus law, and say what a power-of-two modulus would do to the PNRs.',
            solution: [
              'Take (a). $47187 = 7 \\times 6741$ exactly — the division is clean, so $h(47187) = 0$: Kiran rides slot 0, third in the queue behind Bhaskar and Chinmay, the census’s worst-case walk.',
              'So, take (b). The division method, $h(k) = k \\bmod m$ — the chapter’s witnesses m = 7 and m = 31. And the multiplication method, the fractional multiply with the constant A ≈ 0.618, the golden ratio’s neighbour.',
              'Now, take (c). The good modulus is a prime not close to a power of two — and the chapter’s 7 and 31 are the honest witnesses.',
              'Check the trap. A power-of-two modulus keeps only the low bits of the key. With the PNRs, the leading digits would vanish from the hash — and the census would become an accident of whatever the low bits happened to hold.',
              'Hence the register’s two standing forms answered. “Given h and k, the slot” — one division with remainder. And “which modulus, and why” — prime, not close to a power of two, so every part of the key does its share of the work.',
            ],
            answer:
              '(a) 47187 = 7 × 6741, so slot 0 — Kiran third in the chain. (b) Division, k mod m (witnesses 7 and 31); multiplication, the fractional multiply with A ≈ 0.618. (c) A prime not close to a power of two — a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish.',
          },
          {
            q: 'R13 (the doorstep). Chapter 8, named forward. State what the hash answers in one probe that the graph cannot. Set the adjacency matrix against the adjacency list, with their cell counts. Name the two traversals and their law. And state the disjoint-set’s craft.',
            solution: [
              'Take the hash’s specialty: membership — the named PNR found in one probe at α = 0.48, the promise this whole unit priced. A graph answers no named-key question in one step, because its questions are connections, priced by traversal.',
              'So, set the representations. The adjacency matrix reserves a cell for every possible edge — V² cells, the edge test one read, the direct-address instinct one last time. The adjacency list reserves a cell only for each existing edge — V + E cells — and gives up the one-read test to the traversal’s economy.',
              'Now, name the traversals. Depth-first search, diving and backing out. Breadth-first search, rippling outward in rings. Both touch each vertex once and each edge once on the list — which is the law O(V+E).',
              'Check the third structure. The disjoint-set — union-find — answers “same component?” and merges components in near-constant amortized time: the same amortized honesty the rehash taught, at the graph’s own door.',
              'Hence the forward comparison named. The hash’s O(1) membership, against the graph’s O(V+E) traversal — two promises about two different question shapes. And the systems that need both keep both.',
            ],
            answer:
              'Hash: membership in one probe; no edges, no connection answers. Matrix: V² cells, the edge test one read; list: V + E cells, the traversal O(V+E) — DFS and BFS both. Union-find: near-constant amortized components. The hash’s O(1) against the graph’s O(V+E): the shelf’s next standing comparison.',
          },
        ],
      },
    ],
  },
]


const lesson7R: Lesson = {
  id: 'ds-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: [
          'The unit recited: 3 content seats + the review — the O(1)-honest unit',
          'The concept map: the promise → the hash function → the collision discipline → the load-factor law → the growth',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: hash-function identification, probe traces, the α arithmetic',
          'The cost table updated: ten structures priced, array through hash',
  ],
  objectives: [
          'You can re-run the direct-address waste and the m = 7 census',
          'You can re-run the birthday census and the open-addressing refusal',
          'You can re-run both probe ledgers: the 2.0 cluster against the 1.53 spread',
          'You can re-run the α arithmetic and the rehash walk',
          'You can name the ch.8 doorstep: graphs — the matrix against the list, DFS/BFS, union-find',
  ],
  prerequisites: ['ds-hash-functions-direct-address', 'ds-collision-resolution-chaining-probing', 'ds-load-factor-arithmetic-rehashing'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks7Ra,
    ...blocks7Rb,
    ...blocks7Rc,
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'hash-tables',
  title: 'Hash Tables',
  summary: 'One number picks one slot. That is the hash idea. The chapter meets the division and multiplication ways to pick. Then two plans for crowded slots: chains that hang, or probes that walk — linear, quadratic, double hashing. The load factor counts how full the table is. Its formulas price every probe. And when the table fills, rehashing moves every key to a bigger home.',
  status: 'complete',
  lessons: [
  lesson71,
  lesson72,
  lesson73,
  lesson7R
  ],
  plannedLessons: [],
}
