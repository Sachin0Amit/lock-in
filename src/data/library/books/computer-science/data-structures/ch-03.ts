import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 3 "Linked Lists"
 * (whole-chapter 4-of-4: CS RUN 58, 2026-12-11 — the coupling answers the
 * fixed-capacity honesty, under the owner directive 'pause dbms and start
 * authoring data structure book and finish it completely'). The bank-first
 * swarm: pins-ds3.txt 44 witnesses ALL GREEN before any prose; four seats
 * authored against COMMON_SPEC + seat specs on the SAME railway world
 * (the coupled 8-coach rake, the maintenance rake, the fare polynomials,
 * the off-season grid). Seat 3.1 prices the linked idea (two re-couplings
 * against the 67-shift array, the 4-hop access honesty, the null census
 * 8=7+1 and doubly 16=14+2); 3.2 walks the pointer craft (the engine
 * header, the two-pointer discipline, THE REVERSAL M4-M3-M2-M1 with one
 * head re-assignment, the doubly backward walk, the circular loop
 * service); 3.3 censuses the applications (the sum walk 6+3x+6x², the
 * product walk 8+6x+22x²+15x³+5x⁴ with nine term-products, the sparse
 * witness 576 vs 78 — 498 saved — with the one-third line 192, the
 * timetable 42 vs 27); 3.R recites the unit (the concept map, every
 * witness re-run, the fresh drills N1-N5 reversed and the 48-cell board
 * at 15, the ch.4 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 203-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.2 linked lists, the banked
 * extract) + cs-ds-skiena3e (ch.3 the contiguous-vs-linked comparison,
 * the banked extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR
 * OWN Amba Valley Railway world replaces the books' examples throughout.
 */
/* Seat 3.1 — “The Linked Idea”. Part A: the coupled-rake builder
   ds31CoupledRakeSvg() (the 8-coach rake drawn as the singly linked list it
   is: each coach a node of two cells, berths | next) + the opening third —
   the fixed-capacity door of ch.2 opened, the coupling census, the contract
   of the linked list named, where the order lives, the machine view of a
   coupling, and the plan (pins A01, A02, A07, A08; the ch.2 contrast
   carried: berth 37 at base + 144, the 67-shift ripple, the 73rd refused). */

/* ------------------------------------------------------------------ */
/* THE COUPLED RAKE — the 8-coach rake as a singly linked list: each    */
/* coach a node of two cells (berths | next), the engine owning the     */
/* head, 7 live couplings C1→C2 … C7→C8, the van C8’s rear coupling      */
/* written null; the census strip 8 = 7 + 1 (doubly 16 = 14 + 2), and   */
/* the empty-rake law (the head aimed at null) teased at the foot.       */
/* ------------------------------------------------------------------ */
function ds31CoupledRakeSvg(): string {
  const W = 960
  const H = 348
  const nodeY = 96
  const cellH = 52
  const dataW = 44
  const nextW = 30
  const nodeW = dataW + nextW
  const engX = 16
  const engW = 96
  const firstX = 136
  const nodeX = (i: number) => firstX + (i - 1) * (nodeW + 22)
  const midY = nodeY + cellH / 2

  let coaches = ''
  for (let i = 1; i <= 8; i++) {
    const x = nodeX(i)
    coaches +=
      '<rect x="' + x + '" y="' + nodeY + '" width="' + dataW + '" height="' + cellH +
      '" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
      '<rect x="' + (x + dataW) + '" y="' + nodeY + '" width="' + nextW + '" height="' + cellH +
      '" fill="#2563eb" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="' + (x + dataW / 2) + '" y="' + (nodeY + 22) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">C' + i + '</text>' +
      '<text x="' + (x + dataW / 2) + '" y="' + (nodeY + 42) +
      '" text-anchor="middle" font-size="12" fill="#64748b">berths</text>' +
      '<text x="' + (x + dataW + nextW / 2) + '" y="' + (nodeY + 30) +
      '" text-anchor="middle" font-size="12" fill="#ffffff">next</text>'
  }

  let couplings = ''
  for (let i = 1; i <= 7; i++) {
    const x1 = nodeX(i) + nodeW
    const x2 = nodeX(i + 1)
    couplings +=
      '<line x1="' + x1 + '" y1="' + midY + '" x2="' + (x2 - 1) + '" y2="' + midY +
      '" stroke="#2563eb" stroke-width="1.8"/>' +
      '<polygon points="' + x2 + ',' + midY + ' ' + (x2 - 10) + ',' + (midY - 4.5) + ' ' +
      (x2 - 10) + ',' + (midY + 4.5) + '" fill="#2563eb"/>'
  }

  const vanRight = nodeX(8) + nodeW
  const nullChipX = vanRight + 18

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The coupled rake: eight coaches C1 through C8 drawn as a singly linked list. Each coach is a node of two cells, its seventy-two berths beside one rear coupling; the engine owns the head pointer aimed at C1; seven live couplings run C1 to C2 through C7 to C8; the van C8 rear coupling is written null. The census: eight couplings equal seven live plus one null, with a doubly coupled rake carrying sixteen, fourteen live plus two nulls." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The coupled rake — eight coaches, each a node of two cells</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Each coach carries its berths (the data) and one rear coupling (the next). The engine owns the head; the van C8’s coupling is null.</text>' +
    '<rect x="556" y="56" width="128" height="18" rx="9" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>' +
    '<text x="620" y="69" text-anchor="middle" font-size="12" fill="#1e293b">berths — the data</text>' +
    '<rect x="696" y="56" width="134" height="18" rx="9" fill="#2563eb"/>' +
    '<text x="763" y="69" text-anchor="middle" font-size="12" fill="#ffffff">next — the coupling</text>' +
    '<rect x="' + engX + '" y="' + nodeY + '" width="' + engW + '" height="' + cellH +
    '" rx="6" fill="#059669"/>' +
    '<text x="' + (engX + engW / 2) + '" y="' + (nodeY + 22) +
    '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">the engine</text>' +
    '<text x="' + (engX + engW / 2) + '" y="' + (nodeY + 40) +
    '" text-anchor="middle" font-size="12" fill="#ffffff">the head</text>' +
    '<line x1="' + (engX + engW) + '" y1="' + midY + '" x2="' + (firstX - 1) + '" y2="' + midY +
    '" stroke="#059669" stroke-width="2"/>' +
    '<polygon points="' + firstX + ',' + midY + ' ' + (firstX - 10) + ',' + (midY - 4.5) + ' ' +
    (firstX - 10) + ',' + (midY + 4.5) + '" fill="#059669"/>' +
    coaches +
    couplings +
    '<line x1="' + vanRight + '" y1="' + midY + '" x2="' + (nullChipX - 10) + '" y2="' + midY +
    '" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<polygon points="' + nullChipX + ',' + midY + ' ' + (nullChipX - 10) + ',' + (midY - 4.5) + ' ' +
    (nullChipX - 10) + ',' + (midY + 4.5) + '" fill="#64748b"/>' +
    '<rect x="' + nullChipX + '" y="' + (nodeY + 8) + '" width="48" height="36" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + (nullChipX + 24) + '" y="' + (nodeY + 30) +
    '" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">null</text>' +
    '<text x="' + (nullChipX + 24) + '" y="' + (nodeY + 60) +
    '" text-anchor="middle" font-size="12" fill="#64748b">the end</text>' +
    '<text x="16" y="176" font-size="12" fill="#1e293b">Each coach is one node: its 72 berths (the data) beside one rear coupling (the next) — the order is stored in the node, never geometric.</text>' +
    '<text x="16" y="196" font-size="12" fill="#64748b">The engine carries no berths; it owns the head — the only door into the rake. The van C8’s coupling is written null: the deliberate end.</text>' +
    '<rect x="16" y="214" width="928" height="118" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="238" font-size="13" font-weight="700" fill="#1e293b">THE COUPLING CENSUS</text>' +
    '<text x="32" y="260" font-size="12" fill="#1e293b">8 coaches carry 8 couplings: 7 live (C1→C2 … C7→C8) + the van’s null (C8 → null).</text>' +
    '<text x="32" y="280" font-size="12" fill="#334155">The engine’s head is a separate pointer — the door into the rake, not one of the eight.</text>' +
    '<text x="32" y="300" font-size="12" fill="#64748b">A doubly coupled rake doubles the census: 16 couplings = 14 live + 2 nulls — the engine’s front and the van’s back.</text>' +
    '<text x="32" y="322" font-size="12" fill="#7c3aed">And the empty rake: the head aimed at null — one pointer, not nothing (section 5).</text>' +
    '</svg>'
  )
}

export const blocks31a: Block[] = [
  { kind: 'heading', text: 'The coupling answers — the eight-coach rake is a list' },

  {
    kind: 'para',
    text: 'Chapter 2 ended at a door. The door had a number on it: seventy-two. The array’s coach — C2, seventy-two berths poured as one unbroken slab — could read any berth in a single computed stride. That stride was the quietest superpower of the book so far. Berth 37 rode at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — one multiplication and one addition from the berth number alone. But the same slab charged brutally for rearrangement. A late booking wanted berth 5 of the sold-out coach. That one wish re-seated sixty-seven records — the ripple, $72 - 5 = 67$. And a would-be seventy-third passenger was refused at the door outright. Why? A slab poured at seventy-two slots cannot grow mid-journey. The refusal was honest, but it hurt. Lesson 2.1 stood at that refusal and pointed forward through it. Chapter 3, it promised, would answer the capacity charge. This lesson walks through that door. Come along.',
  },

  {
    kind: 'para',
    text: 'Here is the lovely surprise: the answer has been rolling past that door the whole time. Chapter 2 drew coach C2 as a slab of berths. But it also let slip, almost in passing, that C2 is one of eight. The train is a rake of coaches, C1 through C8, coupled in a line behind an engine. Now look at the rake as a whole — the way the shunter looks at it, not the way a passenger does. Do you see it yet? A second structure appears. Each coach carries its own berths — its payload, its data. And at its rear it carries one coupling, aimed at the next coach down the line. The engine carries no berths at all. What it carries is the first coupling, the one that reaches C1. And at the far end, the guard van C8’s rear coupling hangs unattached, aimed at nothing. Now a happy thought. The reservation system could not grow a seventy-third berth inside C2. Yet the railway has never once had trouble growing a train. It simply fetches another coach, and couples it in. Growing a train is easy — the train was built to grow.',
  },

  {
    kind: 'para',
    text: 'Name the structure precisely, because it is the second fundamental structure of this book. A **singly linked list** — the official name — is a chain of nodes in which the linear order is determined by a pointer stored in each node. Where the nodes sit in memory decides nothing. Each **node** — one coach, as the list sees it — carries two things. A **data field**: for a coach, its berths — seventy-two of them, the same 4-byte PNR records chapter 2 poured into its slab. And a **next field**: the rear coupling — a stored pointer aimed at the next node. One more pointer lives outside the chain, aimed at the first node: the **head**. On our railway, that is the coupling the engine owns. And the last node’s next field is the written value **null** — the van’s dangling coupling. Eight coaches, eight nodes, one head. The rake of the Amba Valley Railway is a singly linked list, almost embarrassingly literally.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'singly linked list', def: 'A chain of nodes whose order lives in one stored pointer per node — each node knows its successor and nothing else; the rake C1 through C8 with one rear coupling per coach.' },
      { term: 'node', def: 'One coach of the rake as the list sees it: a data field and a next field sharing one record — the unit a linked list claims and releases.' },
      { term: 'data field', def: 'The payload a node carries — for a coach, its seventy-two berths of 4-byte PNR records; the list neither knows nor cares what rides there.' },
      { term: 'next field (the coupling)', def: 'The stored pointer each node aims at its successor. It holds the successor’s address, not the successor itself.' },
      { term: 'head', def: 'The one external pointer into the list, aimed at the first node — on the rake, the coupling the engine owns. Every walk begins here.' },
      { term: 'tail (the van)', def: 'The last node of the chain — the guard van C8, whose next field is the written null rather than an address.' },
      { term: 'null', def: 'The written value that means no address: the deliberate end-marker every walk tests for. The van’s rear coupling is aimed at null.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the linked list — three clauses',
    text: 'A linked list is a chain of nodes joined by stored pointers, and the contract has exactly three clauses. In five-year-old words: make a paper chain of little coaches. Each coach holds its passengers, and a note saying which coach comes next — the notes carry the order, never the parking spots. NODE-BORNE ORDER: each node carries its data and one pointer to the next node — the sequence is stored in the nodes, never in their addresses. ONE DOOR: a single external pointer, the head, gives access to the chain; there is no other way in. A WRITTEN END: the last node’s pointer is the value null, and every walk tests for it. Chapter 2’s slab promised contiguity, fixed capacity and computed access. This contract promises none of those three. And every price in this lesson is exactly what each refusal is worth.'
  },

  {
    kind: 'para',
    text: 'Pause on the first clause. The whole chapter hangs on it. On chapter 2’s slab, adjacency was geometry. Berth $i + 1$ began exactly where berth $i$ ended, four bytes along. Nothing anywhere was stored to say so — the address itself was the position. That is why berth 37 could be computed. It is also why the slab never spent a byte on links between its records. On the rake, adjacency is data. The order is a note kept in each coach, not a fact of the ground the coaches stand on. And the coaches stand wherever the siding had room for them. C4’s address tells you nothing whatsoever about C5. The only thing in the world that says *C5 follows C4* is the pointer stored inside C4’s own rear coupling. Now the big difference. Order that is stored can be re-directed. Order that is geometry must be shifted. That single difference — stored order against geometric order — is the root of every price this lesson prints.',
  },

  {
    kind: 'para',
    text: 'One paragraph of machine honesty, in the spirit of the ground texts: what is a coupling, physically? A stored address — nothing more. A pointer variable does not hold the next coach. It holds where the next coach stands. A berth number is like that. It is not a passenger; it names the berth that holds one. So following a coupling is two machine steps. First, read the address out of the current node’s next field. Then go to that address. Memory, as the computer-systems ground text sees it, is a flat street of numbered bytes. A linked list spends one field of every node buying an address on that street. There is nothing magical about a coupling. It is just a number that names a place. Every walk in this lesson is the discipline of following such numbers, one at a time. Little numbers that name places — that is all a walk ever is.',
  },

  {
    kind: 'para',
    text: 'Now look at the clause the array paid for. It is simply absent here. The slab was poured at seventy-two slots at build time. Its door policy — refuse the seventy-third — followed from that one decision. The rake was never poured at all. The railway couples coaches as traffic demands. Each new coach stands wherever the siding has room, because a coupling does not care where its target stands. Growing a linked list means claiming one node from the **free store** — the siding, memory’s spare room — and directing two pointers at it. There is no declared capacity to exceed. Overflow, in the linked world, occurs only when the free store itself runs out of room — when the siding has no coach left to give. And for a reservation ledger that grows all day, that difference is the entire sale.',
  },

  {
    kind: 'figure',
    caption: 'The coupled rake: eight coaches drawn as the list they are. Each node is a pair of cells — its berths (the data, panel) beside one rear coupling (the next, blue). The engine owns the head, the only door into the chain. The live couplings C1→C2 through C7→C8 are the stored order. The van C8’s rear coupling is written null. And the census: 8 couplings = 7 live + 1 null, with the head a separate pointer beside them — while a doubly coupled rake would carry 16 = 14 + 2.',
    svg: ds31CoupledRakeSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure the way chapter 2 taught you to read a structure drawing: with suspicion. Every node is two cells. And the second cell is the toll. The coupling field rides inside the node, paid in every coach, whether the rake is full or empty — while the slab spent not one byte on adjacency. The arrows are not decoration. Each one is the value of a next field. And there is exactly one road into C2: the pointer stored in C1. The van’s coupling is drawn dashed, to a null chip. Why dashed? Because it is not the absence of a value. It is a written value — the end of the chain, made testable. Now notice what is not drawn. There is no relationship at all between where a coach stands and where its successor stands. The diagram could scatter its nodes anywhere on the page and still be true. That is the point. Say it once more: the order lives in the arrows, never in the addresses.',
  },

  {
    kind: 'para',
    text: 'Where does this structure sit in the frame chapter 1 built? Lesson 1.2 published the List contract — five verbs: access, length, search, insert, delete — and pinned two futures on its plate. Chapter 2 priced the array future to the last shift. This lesson prices the second future. And the plan follows the verbs on which the two structures disagree. First, the insert witness: what it costs to couple a coach in — two pointer writes, set against the sixty-seven shifts of chapter 2’s ripple — and its mirror, the one-write delete. Then the access honesty: what it costs to reach the fifth coach — a walk of four couplings against the slab’s single stride — and why the binary search cannot ride a list at all. Then the cost table’s second column stands beside its first, and the trade is named in one sentence. The lesson closes with the null census, the empty-rake law and the examination lens. Then it stands at the door of lesson 3.2’s pointer craft. Five verbs, two futures, and now a second column of prices — that is the whole map.',
  },

  {
    kind: 'para',
    text: 'One more property deserves a name now, because the next lesson works it hard. Unhook the engine’s coupling from C1 and re-aim it at C2. What remains? A seven-coach linked list, exactly as lawful as the eight-coach one. A head aimed at C2. A chain running on to the same van. A null at the same end. So a linked list is its own tail. Remove the first node and you hold a smaller linked list — never a broken one. This recursive character is the shape of every walk in this lesson. Compare at the coach in hand. Then repeat on the remainder. That is why list-processing code so often reads as one small step plus a smaller copy of the same problem. Keep that little phrase — a smaller copy of the same problem — in your pocket; it returns in every walk below.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1’s second future, arriving on time',
    text: 'Lesson 1.2 pinned two futures for one List contract. It printed the array’s prices as a deliberately unearned preview — access $O(1)$, head insert $O(n)$ — until chapter 2 walked its witnesses. This lesson earns the second column. Insert at a known node $O(1)$, witnessed by two re-couplings. Access $O(n)$, witnessed by the four-coupling walk to C5. By the end, both columns of the cost table stand side by side. Every cell carries a witness you have walked yourself. And the trade between them is not a winner’s podium. It is a price list.',
  },
]

/* Seat 3.1 — “The Linked Idea”. Part B: the insert-witness builder
   ds31InsertWitnessSvg() (coach X coupled between C3 and C4 with exactly two
   re-directed links drawn, against the array’s 67-shift ripple ghosted
   beneath) + the middle third — THE INSERT WITNESS on the 5-coach rake
   (C1 C2 C3 X C4 C5, the other coaches never moved), the order-of-writes
   discipline, the head insert, the honest known-node qualifier, and the
   DELETE WITNESS (one re-direction) with the predecessor and the siding
   (pins A02, A03, A04; the ch.2 contrast recited: two re-couplings
   against 67 shifts). */

/* ------------------------------------------------------------------ */
/* THE INSERT WITNESS — coach X (violet) couples between C3 and C4 of   */
/* the five-coach rake: exactly two re-directed couplings, numbered 1   */
/* and 2 (amber, badge discs), the retired C3→C4 coupling ghosted above */
/* the row, and C1 · C2 · C4 · C5 never moving; beneath it, ghosted,    */
/* ch.2’s answer to the same request — the berth-5 ripple, 67 shifts    */
/* (72 − 5) into berths 6..72 of the 72-berth slab.                      */
/* ------------------------------------------------------------------ */
function ds31InsertWitnessSvg(): string {
  const W = 940
  const H = 380
  const nodeY = 100
  const nodeH = 56
  const nodeW = 62
  const pitch = 114
  const x0 = 154
  const nodeX = (i: number) => x0 + (i - 1) * pitch
  const midY = nodeY + nodeH / 2
  const labels = ['C1', 'C2', 'C3', 'X', 'C4', 'C5']

  let nodes = ''
  for (let i = 1; i <= 6; i++) {
    const x = nodeX(i)
    const isX = i === 4
    const fill = isX ? '#7c3aed' : '#e2e8f0'
    const stroke = isX ? '#7c3aed' : '#334155'
    const textColor = isX ? '#ffffff' : '#1e293b'
    nodes +=
      '<rect x="' + x + '" y="' + nodeY + '" width="' + nodeW + '" height="' + nodeH +
      '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<text x="' + (x + nodeW / 2) + '" y="' + (midY + 5) +
      '" text-anchor="middle" font-size="14" font-weight="700" fill="' + textColor + '">' +
      labels[i - 1] + '</text>'
  }

  const plain = (a: number, b: number) => {
    const x1 = nodeX(a) + nodeW
    const x2 = nodeX(b)
    return (
      '<line x1="' + x1 + '" y1="' + midY + '" x2="' + (x2 - 1) + '" y2="' + midY +
      '" stroke="#2563eb" stroke-width="1.8"/>' +
      '<polygon points="' + x2 + ',' + midY + ' ' + (x2 - 10) + ',' + (midY - 4.5) + ' ' +
      (x2 - 10) + ',' + (midY + 4.5) + '" fill="#2563eb"/>'
    )
  }

  const recouple = (a: number, b: number, n: number) => {
    const x1 = nodeX(a) + nodeW
    const x2 = nodeX(b)
    const bx = x1 + 15
    return (
      '<line x1="' + x1 + '" y1="' + midY + '" x2="' + (x2 - 1) + '" y2="' + midY +
      '" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + midY + ' ' + (x2 - 10) + ',' + (midY - 4.5) + ' ' +
      (x2 - 10) + ',' + (midY + 4.5) + '" fill="#d97706"/>' +
      '<circle cx="' + bx + '" cy="' + midY + '" r="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="' + bx + '" y="' + (midY + 4.5) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + n + '</text>'
    )
  }

  const c3top = nodeX(3) + nodeW / 2
  const c4top = nodeX(5) + nodeW / 2
  const apexX = (c3top + c4top) / 2

  let ghost = ''
  for (let i = 1; i <= 72; i++) {
    const x = 70 + (i - 1) * 10
    let fill = '#e2e8f0'
    let stroke = '#94a3b8'
    if (i === 5) {
      fill = '#d97706'
      stroke = '#d97706'
    } else if (i >= 6) {
      stroke = '#dc2626'
    }
    ghost +=
      '<rect x="' + x + '" y="284" width="10" height="26" fill="' + fill + '" stroke="' + stroke +
      '" stroke-width="1"/>'
  }

  const stripX = 70
  const cellW = 10
  const tick = (i: number) => {
    const cx = stripX + (i - 1) * cellW + cellW / 2
    return (
      '<line x1="' + cx + '" y1="310" x2="' + cx + '" y2="318" stroke="#64748b" stroke-width="1"/>' +
      '<text x="' + cx + '" y="332" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
    )
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The insert witness: on a five-coach rake, a new coach X couples between C3 and C4 with exactly two re-directed couplings, numbered one and two, while C1, C2, C4 and C5 never move; the retired C3 to C4 coupling is ghosted above the row. Beneath it, ghosted, chapter two’s answer to the same request: the berth-five ripple re-seating sixty-seven records, seventy-two minus five, into berths six through seventy-two of the seventy-two-berth slab." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The insert witness — coach X couples between C3 and C4</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">A five-coach rake runs the off-peak service; X arrives from the siding. The after-state reads C1 C2 C3 X C4 C5.</text>' +
    '<path d="M ' + c3top + ' ' + nodeY + ' Q ' + apexX + ' 40 ' + c4top + ' ' + nodeY +
    '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<line x1="' + (apexX - 5) + '" y1="65" x2="' + (apexX + 5) + '" y2="75" stroke="#dc2626" stroke-width="1.5"/>' +
    '<line x1="' + (apexX + 5) + '" y1="65" x2="' + (apexX - 5) + '" y2="75" stroke="#dc2626" stroke-width="1.5"/>' +
    '<text x="120" y="70" font-size="12" fill="#64748b">the retired coupling — C3 once aimed at C4</text>' +
    nodes +
    plain(1, 2) +
    plain(2, 3) +
    recouple(3, 4, 1) +
    recouple(4, 5, 2) +
    plain(5, 6) +
    '<text x="470" y="182" text-anchor="middle" font-size="12" fill="#059669">C1 · C2 · C4 · C5 never moved — not one berth, not one record, not one address changed.</text>' +
    '<rect x="210" y="196" width="520" height="24" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>' +
    '<text x="470" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">the entire bill — two pointer writes: C3.coupling ← X · X.coupling ← C4</text>' +
    '<line x1="16" y1="240" x2="924" y2="240" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="16" y="264" font-size="13" font-weight="700" fill="#1e293b">Chapter 2’s answer to the same request — the 67-shift ripple, ghosted</text>' +
    '<text x="430" y="278" text-anchor="middle" font-size="12" fill="#dc2626">the ripple — 67 shifts (72 − 5) into berths 6..72</text>' +
    ghost +
    tick(1) +
    tick(5) +
    tick(72) +
    '<rect x="812" y="286" width="90" height="24" rx="12" fill="#dc2626"/>' +
    '<text x="857" y="302" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">67 shifts</text>' +
    '<text x="16" y="352" font-size="12" fill="#64748b">67 records re-seated, each a read and a write — and on the full coach the 73rd booking was refused at the door.</text>' +
    '<text x="16" y="372" font-size="13" font-weight="700" fill="#1e293b">Two re-couplings against sixty-seven shifts — the chapter-2 contrast, recited.</text>' +
    '</svg>'
  )
}

export const blocks31b: Block[] = [
  { kind: 'heading', text: 'The insert witness — two re-couplings against sixty-seven shifts' },

  {
    kind: 'para',
    text: 'Watch the linked list do the one thing the array did worst. It is the off-peak Tuesday service — light traffic — and the valley line runs a short rake of five coaches, C1 through C5. The engine’s head is aimed at C1. Four live couplings run between the coaches. The van C5’s rear coupling sits at null. Keep that little rake in your head — the whole section walks on it. Mid-morning the traffic office calls. The festival forecast has grown, and coach X — fresh from the siding, berths empty, coupling unattached — must join the rake between C3 and C4. Can you guess the bill? On chapter 2’s slab, the same request re-seated sixty-seven records. Watch what it costs here.',
  },

  {
    kind: 'para',
    text: 'The shunter walks to C3 and performs exactly two acts. Act one: X’s own rear coupling — which was aimed at nothing — is aimed at C4. The newcomer learns its successor, and inherits the road ahead. Act two: C3’s rear coupling — which was aimed at C4 — is re-aimed at X. The coach behind learns its new successor. And that is the entire edit. Really. The rake now reads C1 C2 C3 X C4 C5, six coaches long. No other value anywhere in the structure has changed. The engine’s head still aims at C1. C1’s coupling still aims at C2. C2’s still aims at C3. C4’s still aims at C5. And the van — C5, on this short rake — still ends the chain at null. Two pointer writes. Count them: two. That little number is the star of the whole section.',
  },

  {
    kind: 'para',
    text: 'Now count what did not happen, because that is where the price lives. C1 did not move. C2 did not move. C4 and C5 did not move. Not one berth, not one 4-byte record, not one address changed for any of them. The array had to re-seat a block of records, because its geometry leaves no alternative. Making room at position five means pushing every record behind it one slot along, all the way to the tail. The linked list stores its order in pointers. And a pointer can be re-aimed without touching what it points at. So room is not made by shoving the house down the street. It is made by re-directing the road around the newcomer. The newcomer is handed the old road. The coach behind is handed the newcomer. That is the whole trick.',
  },

  {
    kind: 'table',
    caption: 'The coupling ledger of the insert — every pointer of the five-coach rake, before and after X couples between C3 and C4. Two rows are written. Five are untouched. And the coach bodies are never read at all.',
    head: ['Pointer', 'Before', 'After', 'What happened'],
    rows: [
      ['engine’s head', 'C1', 'C1', 'unchanged'],
      ['C1.coupling', 'C2', 'C2', 'unchanged'],
      ['C2.coupling', 'C3', 'C3', 'unchanged'],
      ['C3.coupling', 'C4', 'X', 'RE-AIMED — write 1'],
      ['X.coupling', 'unattached', 'C4', 'SET — write 2'],
      ['C4.coupling', 'C5', 'C5', 'unchanged'],
      ['C5.coupling (the van)', 'null', 'null', 'unchanged'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'COUPLE-IN — insert X after a known coach P',
    lines: [
      { code: 'coupleIn(P, X):', note: 'P is the coach we stand at, already in hand; X is fresh from the siding' },
      { code: '  X.coupling ← P.coupling', note: 'FIRST the newcomer inherits the road ahead — X aims where P aimed, at C4' },
      { code: '  P.coupling ← X', note: 'THEN the coach behind re-aims at X — the rake is whole: C1 C2 C3 X C4 C5' },
    ],
    note: 'Two pointer writes, zero records read or moved — the insert is $O(1)$, whatever the rake’s length. The order of the two lines is the discipline: reverse them and the road beyond P is lost (the warning below).',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The shunter who re-couples first',
    text: 'Write the two lines in the wrong order — P.coupling ← X before X.coupling ← P.coupling — and watch the rake break. The moment C3’s coupling is re-aimed at X, the address of C4 is overwritten. No pointer in the world aims at C4 or C5 any more. They have not moved. They are still coupled to each other, still full of records. But they are unreachable: **orphaned** — still there, with no road left to them. This is the classic pointer bug of linked-list work. Its moral is a discipline worth building into your fingers: never overwrite a pointer you have not already copied somewhere else. The newcomer inherits the road first. The road is re-aimed second.',
  },

  {
    kind: 'figure',
    caption: 'The insert witness: coach X (violet) couples between C3 and C4 of the five-coach rake — exactly two re-directed couplings, numbered 1 and 2 (amber), with the retired C3→C4 coupling ghosted out above. C1, C2, C4 and C5 never move. Beneath it, ghosted, sits chapter 2’s answer to the same request: the berth-5 ripple, 67 shifts (72 − 5) into berths 6..72 of the 72-berth slab. Two pointer writes, against sixty-seven record re-seatings.',
    svg: ds31InsertWitnessSvg(),
  },

  {
    kind: 'para',
    text: 'Hold the two halves of the figure against each other. This contrast is the heart of the chapter. Above: the rake’s answer. Two amber arrows, two pointer writes, no payload touched, the retired coupling ghosted out above the newcomer. Below: the slab’s answer to the same request. The ripple chapter 2 walked in full. Sixty-seven records shoved one berth along — sixty-seven reads and sixty-seven writes. And on a full coach, a seventy-third booking refused outright. Same request. Same position in the sequence. Prices two worlds apart: $O(1)$ against $O(n)$. And note the honesty in the smaller print. The array can refuse for capacity — the slab cannot grow. The linked list’s only refusal is the siding running out of coaches. The edit the array feared has become the edit the list cannot even feel. Keep that pair of prices in your mind — the table at the end of the lesson will ask for it.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the insert — coach X between C3 and C4',
    steps: [
      'Take the off-peak rake as it rolls: five coaches, C1 C2 C3 C4 C5. The engine’s head sits at C1. Every coupling is aimed at the next coach. The van C5’s coupling sits at null.',
      'So, couple X in: X’s rear coupling is aimed at C4 — the newcomer inherits the road ahead. And C3’s coupling is re-aimed from C4 to X. Those are the only two writes.',
      'Now, read the rake front to back: the head boards C1, the couplings run C1 → C2 → C3 → X → C4 → C5, and the van still ends the chain at null — the after-state reads C1 C2 C3 X C4 C5.',
      'Check what never moved: C1, C2, C4 and C5 — not one berth, not one record, not one address changed for them; their couplings still aim exactly where they aimed before.',
      'Hence the census: two re-couplings, zero shifts, six coaches where five rolled — against the slab’s 67 shifts ($72 - 5$) for a berth-5 insert on the full coach; insert at a known node is $O(1)$.',
    ],
    answer: 'Two pointer writes — X.coupling ← C4 and C3.coupling ← X — give C1 C2 C3 X C4 C5 with no coach moved; the array’s same-position insert re-seated 67 records, $O(n)$.',
  },

  {
    kind: 'para',
    text: 'An honest qualifier must be pinned to that price before it is printed anywhere. The $O(1)$ insert is an **insert at a known node**. The shunter was already standing at C3. The pointer to the coach behind the gap was in hand. Suppose the request had read merely *put X fourth in the rake* — and nobody held C3. Then the walk to C3 would be extra work. That walk is the next section’s subject. The cost table’s row, when this lesson prints it, will say insert-at-known-node. The qualifier is not decoration. It is the difference between a constant and a walk. What the structure guarantees is this: once the position is in hand, the edit itself never grows with the rake. Keep the qualifier in your pocket — the examination will ask for it.',
  },

  {
    kind: 'para',
    text: 'One insert needs no walk at all. It is worth naming, because the next lesson depends on it. Couple a coach directly behind the engine — make it the new first coach. That is the same two writes, with P replaced by the head itself. X’s coupling is aimed at the old first coach. The engine’s head is re-aimed at X. No traversal is ever needed, because the head is, by definition, always in hand. That is why a list that grows at the front — a stack of dirty plates, a feed of incoming bookings — is the linked list’s most natural customer. A plate goes on the top; a booking joins the front — the same easy move. And it is why the ground texts splice their newcomer at the head: the front is the one position that never needs finding.',
  },

  {
    kind: 'para',
    text: 'That evening the festival forecast shrinks again, and X is wanted elsewhere. Uncoupling it is the insert run backwards, minus a write. The shunter, standing at C3, re-aims C3’s coupling from X to C4 — one pointer write — and X rolls back to the siding. The rake reads C1 C2 C3 C4 C5 again. Nothing else changed. Chapter 2’s mirror is exact. Deleting berth 5 of the full slab closed ranks behind it with the same sixty-seven shifts the insert had paid. One re-direction against sixty-seven. That is the delete witness — and the second half of the trade. Two writes in, one write out: the insert and the delete are twins.',
  },

  {
    kind: 'algorithm',
    title: 'UNCOUPLE — remove a known coach with its predecessor in hand',
    lines: [
      { code: 'uncouple(P, X):', note: 'X is the coach to remove; P is the coach behind it — the coupling that must turn is P’s' },
      { code: '  P.coupling ← X.coupling', note: 'one re-direction: P now couples past X, straight to C4' },
      { code: '  release(X)', note: 'X rolls to the siding — its berths and its coupling go with it; nothing else moved' },
    ],
    note: 'One pointer write, $O(1)$. In a singly linked list the predecessor is not optional — the coupling that must change belongs to the coach behind, so the walk must arrive there; lesson 3.2’s two-pointer discipline exists for exactly this.',
  },

  {
    kind: 'para',
    text: 'Two footnotes to the delete. Both are craft, not cost. First, the **predecessor** — the coach behind. On a singly linked rake, deleting C4 itself is not one write. The coupling that must turn is C3’s; the coach in front owns the pointer. So the walk must reach the coach behind the target. And a request to delete the first coach must instead turn the engine’s head, re-aiming it from C1 to C2. That is still one write, but a different pointer. Lesson 3.2’s header-node craft exists to make these cases uniform. Second, the siding. X does not vanish when it uncouples. The memory it occupies returns to the free store — in C, by an explicit release; in Java, when the collector sweeps. A coupling still aimed at a departed coach is a **dangling pointer**. Follow it, and you land in whatever now stands on the siding — the classic silent corruption. The list’s craft is pointer hygiene.',
  },

  {
    kind: 'para',
    text: 'Notice, finally, what the two witnesses never touch: payload. No berth moved. No record was read or rewritten. No coach body — seventy-two berths at four bytes, the same 288 bytes chapter 2 poured as a slab — went anywhere. The array’s edits move data, because its geometry demands it. The list’s edits move addresses, because its order is stored. And the sale improves as payloads grow. Re-aiming one pointer costs the same whether a coach carries seventy-two berths or a full pantry car. The slab’s ripple re-seats every byte behind the gap. With small records, the difference is a constant factor. With large ones, it is the whole decision. Big payload, big saving — that is when the coupling really pays its rent. It is the ground texts’ standing advice — move pointers, not records — here in railway uniform.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Two writes in, one write out',
    text: 'The edit census of the singly linked list, priced on the rake. Insert after a known coach: 2 pointer writes. Delete a known coach, with its predecessor in hand: 1 pointer write. Both $O(1)$. Both independent of the rake’s length. The array’s same-position edits: 67 shifts in ($72 - 5$) and 67 shifts out — $O(n)$, growing with the coach, 71 demanded at the head. The price did not vanish between the structures. It moved from the edit verbs to the read verbs. Which is the next section, exactly.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'insert-at-known-node', def: 'An insertion performed with a pointer to the position already in hand — two writes on a singly linked list, $O(1)$; finding the position is a separate, linear cost.' },
      { term: 'predecessor', def: 'The node whose next field must change for a given edit — for an insert, the coach behind the gap; for a delete, the coach behind the departing coach.' },
      { term: 'orphaned', def: 'Unreachable but intact: nodes still coupled to each other that no pointer aims at — what the reversed-order insert leaves behind it.' },
      { term: 'dangling pointer', def: 'A pointer aimed at a node that has been released to the free store — following it reads whatever now stands on the siding.' },
      { term: 'free store', def: 'The siding: memory available for new nodes. A linked list overflows only when this runs empty — never at a declared capacity.' },
    ],
  },
]

/* Seat 3.1 — “The Linked Idea”. Part C: the last third — THE ACCESS
   HONESTY (the 4-coupling walk to C5 against the slab’s one stride to
   berth 37; the search census; the binary search that cannot ride), THE
   COST TABLE’S SECOND COLUMN (the trade named; the space and locality
   honesty), the NULL-COUPLING CENSUS (8 = 7 + 1; doubly 16 = 14 + 2),
   the EMPTY-RAKE LAW, the GATE S4 lens, and the close forward to 3.2 —
   ending with the quiz (key [0, 3, 1, 4, 3]) and the exercises, plus
   the two SOLUTION builders ds31CostColumnsSvg() and ds31AccessWalkSvg()
   (pins A02–A08, B08, B09, B10). */

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — the cost-table plate: both columns side by side,  */
/* every cell carrying a witness (berth 37 one stride; 67 shifts;      */
/* 4 couplings to C5; two re-couplings; one re-direction; the search   */
/* rows with binary’s honest verdict).                                   */
/* ------------------------------------------------------------------ */
function ds31CostColumnsSvg(): string {
  const W = 940
  const H = 392
  const rowH = 62
  const rows: {
    op: string
    la: string
    lb: string
    lp: string
    lt: string
    rp: string
    rt: string
    ra: string
    rb: string
  }[] = [
    {
      op: 'access — item i',
      la: 'one stride: berth 37 = base + 144',
      lb: 'computed, never searched',
      lp: 'O(1)',
      lt: '#059669',
      rp: 'O(n)',
      rt: '#dc2626',
      ra: 'the walk: 4 couplings to C5,',
      rb: '7 to the van C8',
    },
    {
      op: 'insert — known place',
      la: 'the ripple: 67 shifts at berth 5',
      lb: '(72 − 5); the 73rd refused on a full slab',
      lp: 'O(n)',
      lt: '#dc2626',
      rp: 'O(1)',
      rt: '#059669',
      ra: 'two re-couplings: C3 → X · X → C4,',
      rb: 'no coach moved, no berth touched',
    },
    {
      op: 'delete — known item',
      la: 'berth 5 closed ranks: 67 shifts',
      lb: 'the ripple run in reverse',
      lp: 'O(n)',
      lt: '#dc2626',
      rp: 'O(1)',
      rt: '#059669',
      ra: 'one re-direction: C3 → C4,',
      rb: 'and X rolls to the siding',
    },
    {
      op: 'search — by key',
      la: 'the linear scan — or O(log n) binary',
      lb: 'riding the sorted slab’s arithmetic',
      lp: 'O(n)',
      lt: '#dc2626',
      rp: 'O(n)',
      rt: '#dc2626',
      ra: 'the walk, always — no mid to jump to;',
      rb: 'sortedness cannot buy the stride back',
    },
  ]

  let body = ''
  rows.forEach((r, k) => {
    const y = 88 + k * rowH
    if (k % 2 === 0) {
      body +=
        '<rect x="28" y="' + y + '" width="884" height="' + rowH +
        '" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
    }
    body +=
      '<text x="36" y="' + (y + 26) + '" font-size="12" fill="#334155">' + r.la + '</text>' +
      '<text x="36" y="' + (y + 44) + '" font-size="12" fill="#64748b">' + r.lb + '</text>' +
      '<rect x="280" y="' + (y + 19) + '" width="66" height="24" rx="12" fill="' + r.lt + '"/>' +
      '<text x="313" y="' + (y + 36) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + r.lp + '</text>' +
      '<text x="470" y="' + (y + 37) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + r.op + '</text>' +
      '<rect x="594" y="' + (y + 19) + '" width="66" height="24" rx="12" fill="' + r.rt + '"/>' +
      '<text x="627" y="' + (y + 36) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + r.rp + '</text>' +
      '<text x="680" y="' + (y + 26) + '" font-size="12" fill="#334155">' + r.ra + '</text>' +
      '<text x="680" y="' + (y + 44) + '" font-size="12" fill="#64748b">' + r.rb + '</text>'
  })

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table, both columns side by side: the array’s column prices access O of one — berth 37 at base plus 144 in one stride — against insert and delete at O of n, the 67-shift ripple; the linked rake’s column prices access at O of n — four couplings to C5, seven to the van — against insert at a known node and delete at a known node, both O of one — two re-couplings in, one re-direction out. Search is linear on both, with binary search riding only the sorted slab." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="470" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The cost table — both columns, side by side</text>' +
    '<text x="470" y="44" text-anchor="middle" font-size="12" fill="#64748b">Every cell carries a witness already walked in this book.</text>' +
    '<text x="310" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">the array — ch.2’s slab</text>' +
    '<text x="470" y="76" text-anchor="middle" font-size="12" fill="#64748b">operation</text>' +
    '<text x="796" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">the linked rake — ch.3’s coupling</text>' +
    body +
    '<text x="470" y="362" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">The trade named: the coupling buys the cheap edit and charges the walk;</text>' +
    '<text x="470" y="380" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">the slab buys the computed read and charges the ripple.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — the access walk: the engine’s head boards C1,     */
/* then four amber coupling hops with numbered badge discs —           */
/* C1 → C2 → C3 → C4 → C5 — against the slab’s one green stride:      */
/* berth 37 = base + 4·(37 − 1) = base + 144.                            */
/* ------------------------------------------------------------------ */
function ds31AccessWalkSvg(): string {
  const W = 920
  const H = 320
  const nodeY = 88
  const nodeH = 52
  const engW = 96
  const engX = 24
  const nodeW = 64
  const pitch = 108
  const firstX = 146
  const nodeX = (i: number) => firstX + (i - 1) * pitch
  const midY = nodeY + nodeH / 2

  let chain =
    '<rect x="' + engX + '" y="' + nodeY + '" width="' + engW + '" height="' + nodeH +
    '" rx="6" fill="#059669"/>' +
    '<text x="' + (engX + engW / 2) + '" y="' + (midY - 2) +
    '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">the engine</text>' +
    '<text x="' + (engX + engW / 2) + '" y="' + (midY + 16) +
    '" text-anchor="middle" font-size="12" fill="#ffffff">the head</text>' +
    '<line x1="' + (engX + engW) + '" y1="' + midY + '" x2="' + (firstX - 1) + '" y2="' + midY +
    '" stroke="#059669" stroke-width="2"/>' +
    '<polygon points="' + firstX + ',' + midY + ' ' + (firstX - 10) + ',' + (midY - 4.5) + ' ' +
    (firstX - 10) + ',' + (midY + 4.5) + '" fill="#059669"/>'

  for (let i = 1; i <= 5; i++) {
    const x = nodeX(i)
    const isTarget = i === 5
    const fill = isTarget ? '#7c3aed' : '#e2e8f0'
    const stroke = isTarget ? '#7c3aed' : '#334155'
    const textColor = isTarget ? '#ffffff' : '#1e293b'
    chain +=
      '<rect x="' + x + '" y="' + nodeY + '" width="' + nodeW + '" height="' + nodeH +
      '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<text x="' + (x + nodeW / 2) + '" y="' + (midY + 5) +
      '" text-anchor="middle" font-size="14" font-weight="700" fill="' + textColor + '">C' + i + '</text>'
  }

  let hops = ''
  for (let i = 1; i <= 4; i++) {
    const x1 = nodeX(i) + nodeW
    const x2 = nodeX(i + 1)
    const bx = x1 + 15
    hops +=
      '<line x1="' + x1 + '" y1="' + midY + '" x2="' + (x2 - 1) + '" y2="' + midY +
      '" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + midY + ' ' + (x2 - 10) + ',' + (midY - 4.5) + ' ' +
      (x2 - 10) + ',' + (midY + 4.5) + '" fill="#d97706"/>' +
      '<circle cx="' + bx + '" cy="' + midY + '" r="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="' + bx + '" y="' + (midY + 4.5) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The access walk: the engine’s head pointer boards the walk onto C1, then four numbered coupling hops — C1 to C2, C2 to C3, C3 to C4, C4 to C5 — deliver the fifth coach, one stored address read at a time. Beneath, the array’s answer to the same request: berth 37 equals base plus 4 times 36, base plus 144, one multiplication, one addition, one read." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The access walk — four couplings to the fifth coach</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The head boards C1; from there the stored couplings are the only road — one coach at a time.</text>' +
    chain +
    hops +
    '<text x="' + (engX + engW / 2 + 14) + '" y="' + (nodeY + 70) +
    '" text-anchor="middle" font-size="12" fill="#059669">the boarding read</text>' +
    '<text x="610" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">the target — C5</text>' +
    '<text x="333" y="170" text-anchor="middle" font-size="12" fill="#1e293b">four coupling hops, one coach at a time — each hop is a read of one stored address</text>' +
    '<line x1="24" y1="212" x2="548" y2="212" stroke="#059669" stroke-width="2"/>' +
    '<polygon points="560,212 546,206.5 546,217.5" fill="#059669"/>' +
    '<text x="24" y="202" font-size="12" fill="#059669">the array’s answer to the same request — berth 37 = base + 4·(37 − 1) = base + 144</text>' +
    '<text x="24" y="234" font-size="12" fill="#64748b">one multiplication, one addition, one read — the slab never walks.</text>' +
    '<text x="16" y="262" font-size="12" fill="#1e293b">No arithmetic names the fifth coach: the coaches stand wherever the siding had room, so the k-th coach costs k − 1 hops —</text>' +
    '<text x="16" y="282" font-size="12" fill="#1e293b">C5 four · the van C8 seven · worst case n − 1 on an n-coach rake — access O(n) against the slab’s O(1).</text>' +
    '<text x="16" y="306" font-size="12" fill="#64748b">The coupling buys the cheap edit and charges the walk: the price moved from the edit verbs to the read verbs.</text>' +
    '</svg>'
  )
}

export const blocks31c: Block[] = [
  { kind: 'heading', text: 'The access honesty — four couplings to the fifth coach' },

  {
    kind: 'para',
    text: 'Ask the rake the question chapter 2’s slab answered in its sleep. A conductor with a manifest wants one thing: the fifth coach, C5, where the festival party rides. On the slab, this request is arithmetic. Berth 37’s record was one computed read, $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — one multiplication and one addition from the berth number alone. On the rake, the request is a walk. The engine’s head points at C1; following it boards the walk onto the first coach. And from C1, the only road is the couplings. C1’s coupling delivers C2. C2’s delivers C3. C3’s delivers C4. And C4’s, at last, delivers C5. Four couplings, four hops, one coach at a time. There is no stride anywhere on a rake. Remember that number — four hops for the fifth coach; it returns in the cost table.',
  },

  {
    kind: 'para',
    text: 'Why can no arithmetic shortcut the walk? Because the address no longer knows the position. On the slab, berth 37 rode at $\\mathrm{base} + 144$ for a plain reason: it stood thirty-six record widths in. The address was the position, printed in bytes. On the rake, the coaches stand wherever the siding had room when they were coupled. C4’s address does not encode C5’s. The only place C5’s address exists in the entire structure is inside C4’s next field. A machine could compute the middle of a slab, because a slab is one object with a base and a width. A rake is eight objects joined by stored numbers. Those numbers must be read one at a time, in order — each one is the only key to the next. No address knows the position, so no address can skip ahead.',
  },

  {
    kind: 'list',
    items: [
      'The coaches stand wherever the siding had room. An address on the rake carries no order, so no arithmetic can compute *the fifth* from *the first*.',
      'The address of each coach exists in exactly one place: its predecessor’s next field. So there is no directory to consult — only the road itself.',
      'So reaching a node means reading the pointer that names it. Each such read hands you exactly one new node. The walks run one coupling at a time, in order, from the head.',
    ],
  },

  {
    kind: 'table',
    caption: 'The access ledger — the walk to the fifth coach: the boarding read plus four coupling hops, each one a read of a single stored address. The slab’s answer to the same family of request: berth 37 = base + 4·(37 − 1) = base + 144 — one multiplication, one addition, one read.',
    head: ['Step', 'Pointer read', 'Lands on'],
    rows: [
      ['boarding', 'the engine’s head', 'C1'],
      ['hop 1', 'C1.coupling', 'C2'],
      ['hop 2', 'C2.coupling', 'C3'],
      ['hop 3', 'C3.coupling', 'C4'],
      ['hop 4', 'C4.coupling', 'C5'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'WALK-TO-COACH — reach the k-th coach from the engine',
    lines: [
      { code: 'reachCoach(k):', note: 'the k-th coach is wanted; no arithmetic can jump to it' },
      { code: '  curr ← head', note: 'the boarding read: the engine’s coupling hands over C1' },
      { code: '  hops ← 0', note: 'count the coupling follows' },
      { code: '  while hops < k − 1:', note: 'k − 1 couplings stand between C1 and the k-th coach' },
      { code: '    curr ← curr.coupling', note: 'one hop: read the stored address, go where it aims' },
      { code: '    hops ← hops + 1', note: '' },
      { code: '  return curr', note: 'C5 after four hops; the van C8 after seven' },
    ],
    note: 'The loop runs $k - 1$ times — reaching C5 walks 4 couplings, the van C8 walks 7 — and on an $n$-coach rake the worst walk is $n - 1$: access is $O(n)$, where the slab’s was $O(1)$.',
  },

  {
    kind: 'para',
    text: 'Price the walk as a class, because that is what the cost table will print. Reaching the k-th coach follows $k - 1$ couplings — four for C5. The worst request on the eight-coach rake is the van itself: C8, seven couplings away, the whole live road. On a rake of $n$ coaches the worst walk is $n - 1$ hops. The average is about half that — but the register does not grade on averages. Access on a linked list is $O(n)$, against the slab’s $O(1)$. The quietest superpower of chapter 2 — the computed read — is precisely what the coupling cannot buy. That is the honesty this section owes. The structure that made insertion two writes made every positional read a walk.',
  },

  {
    kind: 'para',
    text: 'Searching generalises the walk. Chapter 1’s oldest census returns to be re-priced. The by-name scan of chapter 1 hunted Indrayani — ninth on the roster — through nine probes, one comparison per record until the match. On the rake, the same hunt runs on couplings. The search starts at the head. It boards C1, compares what it finds, and follows one coupling at a time — until the target’s coach is reached, or the van’s null ends the road. A search that finds its target on coach Ck has followed k couplings from the engine. The boarding read comes first, then the couplings of C1 through C$_{k-1}$, with a comparison at every landing. A target on the van costs the whole road. An absent target costs the whole road plus the null. Searching is linear, $O(n)$, always. It is the access walk with its eyes open — eyes open, feet on the couplings, one coach at a time.',
  },

  {
    kind: 'para',
    text: 'And the jewel of the sorted array is structurally unavailable here. **Binary search** — halve the range, compare, repeat — worked because the middle of a sorted slab is an address. Compute it. Stride there. Compare. Halve. On a linked list the middle coach is not an address. It is a place four hops from the engine on the eight-coach rake, reachable only by walking. A binary search that must walk to its middle pays the whole access price at every halving. Reach the middle in 4 hops. Compare. Reach the new quarter in more hops. The logarithm drowns in the walking. Sortedness cannot buy the stride back. Sortedness is a property of the payloads; the stride was a property of the slab. Halving a walk is still a walk. That is the honest cost of losing the arithmetic: the search census is linear, permanently.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sorting the list does not unlock binary search',
    text: 'The classic learner’s error: sort the linked list, then expect $O(\\log n)$ search. The sort is real. The payloads can ride in order, and lesson 3.3 will keep polynomial terms in exactly such an order. But binary search needs random access, and the list has none. Every jump to the middle is a walk from the engine. Searching a sorted linked list still walks one coupling at a time. The order helps a scan stop early — nothing more. On the cost table, the search row reads $O(n)$ for the linked list, beside the array’s $O(n)$ linear scan — or $O(\\log n)$ when the sorted slab lends its arithmetic. Random access is the slab’s property. No ordering of the payloads can rent it.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the access — the fifth coach from the engine',
    steps: [
      'Take the request as the conductor makes it: coach C5, the fifth from the engine. No berth arithmetic exists anywhere on a rake. So the only road is the couplings.',
      'So, board: the engine’s head is read, and it hands the walk C1. That is the boarding read — one pointer followed before any coach-to-coach hop happens.',
      'Now, hop: C1’s coupling delivers C2. C2’s delivers C3. C3’s delivers C4. And C4’s delivers C5 — four coupling hops, each a read of one stored address and a jump to where it aims.',
      'Check the ledger: one boarding read plus four hops. That is five pointer reads and one payload read to stand at C5 — while the slab read berth 37 as $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ in one stride.',
      'Hence the class: reaching Ck costs $k - 1$ coupling hops (four for C5, seven for the van C8), so access on an $n$-coach rake is $O(n)$ against the slab’s $O(1)$ — the trade’s other shoulder.',
    ],
    answer: 'The walk to C5: the boarding read plus four coupling hops — C1 → C2 → C3 → C4 → C5 — against the slab’s one stride to berth 37 (base + 144): access $O(n)$ versus $O(1)$.',
  },

  { kind: 'heading', text: 'The cost table’s second column — the trade named' },

  {
    kind: 'para',
    text: 'Now both structures have earned their prices, and the table can carry both columns. Chapter 2 printed the array’s rows with witnesses. Access $O(1)$ — berth 37 in one stride. Insert $O(n)$ — the 67-shift ripple at berth 5 of the full coach, with the 73rd booking refused. Delete $O(n)$ — the same ripple closing ranks, the tail delete a lone $O(1)$. This lesson adds the second column with its own witnesses. Access $O(n)$ — four couplings to C5, seven to the van. Insert-at-known-node $O(1)$ — the two re-couplings. Delete-known-node $O(1)$ — the single re-direction. Read the rows as traded prices, not as verdicts. The two columns are mirror images, and the mirror is the point.',
  },

  {
    kind: 'table',
    caption: 'The cost table, both columns — every cell carrying a witness walked in this book. The trade: the coupling buys the cheap edit and charges the walk; the slab buys the computed read and charges the ripple.',
    head: ['Operation', 'The array — ch.2’s slab', 'The linked rake — ch.3’s coupling'],
    rows: [
      ['access — item i', '$O(1)$ — one stride: berth 37 = base + 144', '$O(n)$ — the walk: 4 couplings to C5, 7 to the van'],
      ['insert — at a known place', '$O(n)$ — the ripple: 67 shifts (72 − 5), the 73rd refused on a full slab', '$O(1)$ — two re-couplings: C3 → X, X → C4; no coach moved'],
      ['delete — a known item', '$O(n)$ — 67 shifts closing ranks at berth 5', '$O(1)$ — one re-direction: C3 → C4'],
      ['search — by key', '$O(n)$ — the linear scan; $O(\\log n)$ binary on the sorted slab', '$O(n)$ — always the walk; binary cannot ride'],
    ],
  },

  {
    kind: 'para',
    text: 'Say the trade in one sentence, because it is the heart of the chapter. The coupling buys the cheap insert and the cheap delete, and charges for them with the walk — every read by position pays what every edit stopped paying. Neither column wins. They price different verbs. A reservation ledger that grows all day, and is only ever read front to back, should ride a linked list. A festival roster, fixed at seventy-two berths and read by berth number all afternoon, belongs on the slab. The data structures course is not a catalogue of good and bad structures. It is a price list. The engineer’s job is to match the bill to the verbs the workload actually performs.',
  },

  {
    kind: 'para',
    text: 'The table is honest about time. Be honest about space too. The slab spent not one byte on order. Contiguity made adjacency free: seventy-two berths at 4 bytes, 288 bytes of payload, and nothing else. The rake spends one pointer field per node — always. 8 couplings on the eight-coach rake, 7 live and the van’s null, whether the rake carries a full festival or rolls empty-benched. The pointer is overhead: bytes spent on structure rather than payload. It is the standing price of storing the order. One pointer per coach — that is the rent. A doubly coupled rake, counted below, spends two. The space column is the time column’s quiet twin. Contiguous structures pack. Linked structures pay per link.',
  },

  {
    kind: 'para',
    text: 'And one machine honesty, named lightly as chapter 2 named it: **locality** — whether neighbours in the list are neighbours in memory. Walking a slab in order walks memory in order. The cache keeps a neighbourhood hot, and the walk rides it. Walking a rake follows addresses handed out wherever the siding had room. Consecutive hops may land at opposite ends of memory, and every miss is paid in full. The computer-organisation texts own the cache’s whole hierarchy. This book only records the standing result — the slab is the best locality citizen there is, and the linked list is a citizen of nowhere in particular — and moves on. Locality is the third column nobody prints on the cost table. The array wins it without entry.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The second column, priced and pinned',
    text: 'Linked access $O(n)$ — four couplings to C5, seven to the van, $k - 1$ to the k-th coach. Insert at a known node $O(1)$ — two re-couplings. Delete a known node $O(1)$ — one re-direction. Beside them, the array’s column: access $O(1)$ — berth 37 in one stride; insert $O(n)$ — 67 shifts at berth 5; delete $O(n)$ — 67 closing. And the trade, named: the coupling buys the cheap edit and charges the walk. The geometry buys the computed read and charges the ripple.',
  },

  { kind: 'heading', text: 'The null coupling and the empty rake — the census and the door ahead' },

  {
    kind: 'para',
    text: 'Close the lesson with the census that makes the structure precise. Examinations and interviews both live on these counts. The eight-coach rake carries exactly eight couplings — one per coach, since the coupling is a field of the node. Seven are live: C1 through C7, each aiming at a successor. And the van C8’s is aimed at null. The null is not the absence of a pointer. It is a written value — the end of the chain, made testable. Every walk in this lesson has been testing for it in silence. *while curr ≠ null* is the loop that ends a rake. Beside the eight stands the engine’s head — a ninth pointer, but not a coach coupling. It is the door, not a link. The census is small enough to hold in one hand. Count them on your fingers before any examination: 8 = 7 + 1.',
  },

  {
    kind: 'para',
    text: 'The valley also runs doubly coupled rakes. Each coach carries a front coupling beside its rear one — and the census doubles. 8 coaches × 2 = 16 couplings. Fourteen are live, and two hang null: the front coupling at the engine’s end of the first coach, and the van’s rear. The doubly linked craft is lesson 3.2’s subject — the backward walk, the $O(1)$ delete of a known coach without first hunting its predecessor. But its census belongs here, because the counting habit is the same. Every pointer field is either an address or the written null. The arithmetic of the structure is the arithmetic of those fields. Double the fields, double the census. And note what the doubling buys: a road that runs both ways. Both directions, one extra pointer per coach — a fair price, says lesson 3.2.',
  },

  {
    kind: 'para',
    text: 'And the strangest census is the emptiest. An engine rolls out with no coaches coupled at all. What does the reservation system hold? Not nothing — one pointer. The head, aimed at null. The empty list is a pointer, not an absence. This deserves a moment of respect, because it is what makes the structure total. The empty rake can be tested — is the head null? It can be walked — the walk stops at once. And it can be inserted into, by the same two writes as any other insert. X’s coupling takes the head’s current target — null, so X becomes the van. And the head takes X. Uniformity is the deeper virtue. The empty case is not a special case. Code that handles the general insert handles the first coach for free. An empty list that still works — that is a well-made door.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — pointer after-states',
    text: 'GATE CSE Section 4, Programming and Data Structures, examines exactly this lesson’s furniture. The after-state of a re-coupling sequence: given three pointer writes, what does the list read? The link counts of insert and delete: 2 and 1 on a singly linked list — and which link changes? The predecessor’s. The $O(1)$ against $O(n)$ classification of access and edit. And the null-termination walks. When a question shows you pointer-assignment lines, redraw the rake and follow the arrows with a pencil. The examination loves the state after the writes. The discipline is always the same two questions: which pointer was overwritten, and who still aims at the orphan.',
  },

  {
    kind: 'para',
    text: 'The linked idea is now priced, but it is not yet crafted. Walking a real rake demands more discipline than this lesson needed. A header node that makes the head-insert uniform. The two-pointer walk — one hand on the coach behind, one on the coach at hand. The reversal that turns the maintenance rake M1 through M4 around, coupling by coupling, without losing the head. The sentinel. The doubly and circular variants the valley runs. That craft is lesson 3.2. Lesson 3.3 then spends the idea twice on real work — the fare polynomials and the off-season sparse booking grid — where the linked list sells sparseness at the price of the walk. And chapter 4 waits at the platform with the first structures that ride either rail: the stack and the queue, the plate dispenser and the tea-stall line, implemented on the slab and on the couplings both. The cost table now has two columns. The rest of this book fills in the rows.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'What makes the eight-coach rake a linked list? Where does the order of the coaches live?',
        options: [
          'In stored pointers — each coach carries its berths and one rear coupling aimed at the next coach; the coaches’ addresses carry no order at all',
          'In the coaches’ addresses — the railway always parks C2 a fixed distance after C1, so position is computable',
          'In the engine — the locomotive stores a numbered manifest of all eight coaches and where they stand',
          'In the berths — each coach’s berth 1 holds the coach number of its successor, so the payload carries the order',
          'In the couplings and the addresses together — the coupling gives the direction, the address gives the distance',
        ],
        answer: 0,
        explain:
          'The order of a linked list lives in the nodes’ next fields. C4’s coupling is the only thing in the world that says C5 follows C4. The coaches may stand anywhere in memory — option 0. Option 1 describes the array, where adjacency is geometry: on the slab, berth $i + 1$ began exactly where berth $i$ ended. That is precisely what a list does not promise. Option 2 invents an index. A manifest of positions would be an array — a second structure the linked list does not have and does not need. Option 3 invents payload-borne order. The data fields hold records, and the structure never reads them to find the road. That is the difference between a traversal and a search. Option 4 half-agrees, then fails. The coupling carries the road onward, but the address carries nothing about distance or order. No arithmetic leads from C4’s address to C5’s — exactly the access honesty of section 3.',
      },
      {
        q: 'The maintainer couples coach X between C3 and C4 of the five-coach rake. Exactly which pointer values change?',
        options: [
          'Only C3’s coupling — re-aimed from C4 to X; X’s coupling is set at the factory and need not be written',
          'Every coupling from C3 to the van — the block behind the gap re-seats one coach along, exactly the array’s ripple',
          'The engine’s head and C3’s coupling — the head must be re-aimed at X because the rake has grown',
          'Exactly two: X’s coupling is aimed at C4, and C3’s coupling is re-aimed from C4 to X — no other pointer changes',
          'Four: the couplings of C1, C2, C3 and X all change as the rake grows by one coach',
        ],
        answer: 3,
        explain:
          'The insert after a known coach is two writes. X.coupling ← C4 — the newcomer inherits the road ahead. And C3.coupling ← X — the coach behind re-aims. The after-state reads C1 C2 C3 X C4 C5, and nothing else changes — option 3. Option 0 forgets that X’s coupling is a pointer field that must be written. A coupling aimed at nothing would end the rake at X, and orphan C4 and C5. Option 1 imports the array’s ripple. No coach re-seats, because order is re-directed, not shifted; C4 and C5 never move. Option 2 misstates which pointer turns. The head still aims at C1 — only an insert directly behind the engine re-aims the head. Option 4 invents writes. C1 and C2 sit upstream of the edit, and their couplings still aim exactly where they aimed before.',
      },
      {
        q: 'A conductor wants the fifth coach, C5. What does reaching it cost on the eight-coach rake?',
        options: [
          'One stride — the rake is one structure, so C5 is one computed read from the engine',
          'Four coupling hops — C1 → C2 → C3 → C4 → C5, each hop a read of one stored address, after the head boards C1',
          'Five coupling hops — one per coach on the road, C1 through C5, counting the coach you start on',
          'Seven coupling hops — every coach short of the van must be visited on any walk',
          'One hop — the engine’s head is aimed at whichever coach the conductor names',
        ],
        answer: 1,
        explain:
          'Reaching C5 walks the couplings between C1 and C5. C1 → C2, C2 → C3, C3 → C4, C4 → C5 — four hops, one at a time, with the engine’s head as the boarding read that hands the walk C1 — option 1. Option 0 is the array’s price. Berth 37 was one stride, because the address was the position; on a rake, no arithmetic names the fifth coach. Option 2 counts coaches rather than couplings. Five coaches stand on the road, but only four couplings lie between C1 and C5. The boarding read of the head is a pointer read, but it is not a coupling hop between coaches. Option 3 quotes the walk to the van: C8 is the worst case at seven hops, not C5. Option 4 imagines a random-access head. The head aims at exactly one coach, C1. It is a door, not a directory.',
      },
      {
        q: 'The payloads on a linked rake are sorted. Why does binary search still not ride the list?',
        options: [
          'It does ride — the middle coach is simply the fourth of eight, and the head can aim there',
          'The couplings are too slow to follow, so halving loses to scanning',
          'A sorted linked list is not really sorted — pointers cannot carry order',
          'The van’s null coupling would end the search before the middle is reached',
          'The middle coach is not an address — it is a place reached only by walking, so every jump pays the whole access price',
        ],
        answer: 4,
        explain:
          'Binary search needs random access: to compare against the middle, the structure must jump there by arithmetic. On a slab the middle is computed — the base plus half the width. On a rake the middle coach is four hops from the engine, and every halving step begins with a walk — option 4. Option 0 confuses the existence of a middle coach with the ability to jump to it. Knowing that C4 is the middle does not put C4’s address in hand. Option 1 is false economy. Following one coupling is constant work; the problem is that halving requires many follows, not that any follow is slow. Option 2 is simply confused. Payloads order perfectly well on a list, and lesson 3.3 keeps polynomial terms in order; what is missing is positional arithmetic, not sortability. Option 3 misreads null. The van’s null ends a walk at the tail, not at the middle — the walk to the middle meets no null at all.',
      },
      {
        q: 'An engine rolls out with no coaches coupled at all. What does the reservation system’s list hold?',
        options: [
          'Nothing — a list with no nodes does not exist until the first coach is coupled',
          'A head aimed at a special empty-coach node, so that walks always have a coach to visit',
          'Seventy-two empty berths — the capacity is declared at build time even when nothing rides',
          'One pointer — the head, aimed at null: the empty list is a pointer, not nothing',
          'The head aimed at the engine itself, so that the first insert can re-couple inward',
        ],
        answer: 3,
        explain:
          'The empty-rake law: an empty list is one pointer, the head, written null. It exists. It is testable — is the head null? And the first insertion is the same two writes as any insertion: X’s coupling takes the null (X becomes the van), then the head takes X — option 3. Option 0 denies the structure its identity. The pointer is the structure, and walking an empty list is the well-defined act of testing the head and stopping. Option 1 describes a header or sentinel node — a real and useful craft, but lesson 3.2’s, and not what an empty list is. Option 2 describes an array: capacity is declared at build time and exists empty. The list has no capacity at all — only nodes and pointers. Option 4 invents a self-loop. The engine is not a node; the head never aims at it; and a list whose head aimed at itself would walk forever.',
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
            q: 'The coupling census. Count the pointers of the eight-coach rake: name every coupling and say what each is aimed at; state which pointer of the whole structure is not one of the eight; then double the census for a doubly coupled rake.',
            solution: [
              'Take the rake as it rolls: eight coaches, C1 through C8, each a node carrying its berths and exactly one rear coupling.',
              'So, the live couplings: C1’s aims at C2, C2’s at C3, and so on through C7’s, which aims at C8 — that is 7 live couplings.',
              'Now, the van: C8’s rear coupling is the written null — the deliberate end — so the coach couplings total 8 = 7 live + 1 null.',
              'Check the one beside them: the engine’s head, aimed at C1 — a real pointer, but the engine is not a coach, so the head is the door, not a ninth coupling.',
              'Hence the double census: a doubly coupled rake gives each coach a front and a rear coupling — 16 in all = 14 live + 2 nulls, the front at the engine’s end and the van’s back.',
            ],
            answer:
              'Eight coach couplings — 7 live (C1→C2 … C7→C8) + the van’s null — plus the engine’s head aimed at C1; doubled: 16 = 14 live + 2 nulls.',
          },
          {
            q: 'The insert walk. On the five-coach off-peak rake, X couples between C3 and C4. Write the after-state of the whole rake, name the two writes, and list every coach that did not move — then state the cost against the slab’s berth-5 insert.',
            solution: [
              'Take the rake before the edit: C1 C2 C3 C4 C5, the engine’s head at C1 and the van C5’s coupling at null.',
              'So, write 1: X.coupling ← C4 — the newcomer inherits the road ahead. Write 2: C3.coupling ← X — the coach behind re-aims.',
              'Now, read the rake front to back: C1 C2 C3 X C4 C5 — six coaches, the head unchanged, the van still C5 with its null.',
              'Check the unmoved: C1, C2, C4 and C5. Not one berth, not one record, not one address changed for them. Only two pointer values in the whole structure were written.',
              'Hence the contrast: two re-couplings, $O(1)$, against the slab’s berth-5 insert on the full 72-berth coach — 67 shifts ($72 - 5$), $O(n)$, with the 73rd booking refused outright.',
            ],
            answer:
              'C1 C2 C3 X C4 C5 after two writes (X.coupling ← C4, C3.coupling ← X); C1, C2, C4 and C5 never move — two re-couplings against the slab’s 67 shifts.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The contrast, priced in writes. Chapter 2’s berth-5 insert on the full 72-berth coach re-seated 67 records. Price both structures’ inserts precisely — the count of writes, what each write moves, and the class — and name the one qualifier the linked price carries.',
            solution: [
              'Take the array’s bill as chapter 2 pinned it: 67 records re-seated from berths 5..71 into 6..72 — $72 - 5 = 67$. Each shift is a record read and a record write. Plus the newcomer’s single write at the opened gap: $O(n)$.',
              'So, the capacity clause: on the full slab the would-be 73rd booking was refused at the door outright. The slab cannot grow mid-journey — and that refusal is the array’s own honesty.',
              'Now, the linked bill: X.coupling ← C4 and C3.coupling ← X — two pointer writes, no record read, no record written, no coach moved: $O(1)$.',
              'Check the growth: the array’s ripple widens with the coach — 71 shifts demanded at the head berth ($72 - 1$). The linked insert costs the same two writes on a rake of any length.',
              'Hence the qualifier: the $O(1)$ is insert at a known node. The pointer to C3 must already be in hand. Finding C3 is a walk, and that walk is the access census of the next exercise.',
            ],
            answer:
              'Array: 67 shifts ($72 - 5$), each a read and a write, plus the newcomer’s write — $O(n)$; linked: two pointer writes, nothing moved — $O(1)$ at a known node, the walk to the node excepted.',
          },
          {
            q: 'The access ledger. The conductor wants coach C5 of the eight-coach rake. Walk the request hop by hop, give the general law for the k-th coach, and price the worst case — then recite what the slab charged for the same family of request.',
            solution: [
              'Take the only road: the engine’s head is the boarding read — it hands the walk C1. From C1, each hop is one read of a stored address.',
              'So, the hops to C5: C1 → C2, C2 → C3, C3 → C4, C4 → C5 — four coupling hops, one coach at a time, no stride anywhere on a rake.',
              'Now, the general law: the k-th coach stands $k - 1$ couplings from C1 — C5 four, the van C8 seven. On an $n$-coach rake the worst walk is $n - 1$ hops.',
              'Check the class: every hop is a read, so access is $O(n)$; the slab read berth 37 as $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — one multiplication, one addition, one read, $O(1)$.',
              'Hence the honest trade: the structure that made the insert two writes made the positional read a walk. The price moved from the edit verbs to the read verbs, and the cost table’s two columns are mirror images.',
            ],
            answer:
              'C5 costs the boarding read plus four coupling hops ($k - 1$ for the k-th coach; the van C8, seven); access is $O(n)$ against the slab’s one-stride $O(1)$ — base + 144 for berth 37.',
            figures: [
              {
                caption:
                  'The access walk for this solution: the head’s boarding read, four numbered coupling hops to C5, and beneath them the slab’s one green stride — berth 37 at base + 144.',
                svg: ds31AccessWalkSvg(),
              },
            ],
          },
          {
            q: 'The delete witness and its precondition. X must leave the rake again. Say exactly which pointer changes and how many writes the delete costs; then explain why the singly linked walk needs the coach behind X in hand, and what changes when the departing coach is C1 itself.',
            solution: [
              'Take the after-state of the insert: C1 C2 C3 X C4 C5, with C3’s coupling aimed at X and X’s aimed at C4.',
              'So, the delete: C3.coupling ← X.coupling — one re-direction, and C3 aims straight at C4. X rolls to the siding, and the rake reads C1 C2 C3 C4 C5 again.',
              'Now, the precondition: the coupling that must turn belongs to the coach behind. So the shunter must hold C3, not merely X — on a singly linked rake, no pointer leads from X back to C3.',
              'Check the mirror: the slab’s berth-5 delete closed ranks with the same 67 shifts the insert had paid; the linked delete is one write, $O(1)$ — but only with the predecessor in hand.',
              'Hence the boundary case: deleting C1 itself turns no coach coupling. The pointer that must change is the engine’s head, re-aimed from C1 to C2. Still one write, but a different pointer — the special case lesson 3.2’s header-node craft exists to remove.',
            ],
            answer:
              'One re-direction — C3.coupling ← C4 — at $O(1)$ with the predecessor in hand; deleting C1 re-aims the head itself, still one write; the slab’s mirror delete shifted 67.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The census question — assemble both columns. Price access, insert and delete on the slab and on the rake, naming the witness for every cell; then state the trade in one sentence, and recommend a structure for (a) a festival roster, fixed at 72 berths and read by berth number all day, and (b) a reservation ledger that grows with every booking and is only ever read front to back.',
            solution: [
              'Take the slab’s column with its witnesses: access $O(1)$ — berth 37 at base + 144, one stride; insert $O(n)$ — 67 shifts at berth 5 ($72 - 5$), the 73rd refused on a full slab; delete $O(n)$ — the same 67 closing ranks.',
              'So, the rake’s column: access $O(n)$ — four couplings to C5, seven to the van; insert at a known node $O(1)$ — two re-couplings; delete a known node $O(1)$ — one re-direction.',
              'Now, the trade in one sentence: the coupling buys the cheap edit and charges the walk. The geometry buys the computed read and charges the ripple. Neither column wins — they price different verbs.',
              'Check (a): the festival roster is read by berth number all day. The positional read is the workload, and the slab’s $O(1)$ stride is the whole decision. Its fixed 72-berth size violates nothing.',
              'Hence (b): the ledger grows with every booking — capacity is the slab’s fatal clause. And it is only ever read front to back, a traversal both structures walk in $O(n)$. The rake’s two-write insert and honest walk fit the verbs exactly.',
            ],
            answer:
              'Array: access $O(1)$ (base + 144), insert $O(n)$ (67 shifts), delete $O(n)$ (67 closing); linked: access $O(n)$ (4 couplings to C5), insert $O(1)$ (two re-couplings), delete $O(1)$ (one re-direction) — the festival roster rides the slab, the growing ledger rides the rake.',
            figures: [
              {
                caption:
                  'The cost-table plate for this solution: both columns side by side, every cell carrying its witness — the stride against the walk, the ripple against the two re-couplings.',
                svg: ds31CostColumnsSvg(),
              },
            ],
          },
          {
            q: 'The door question — capacity, null and the empty rake. Explain why the rake never refuses a ninth coach; count the pointer census of the loaded rake and of the doubly coupled rake; state what the empty rake holds and why the first insertion is not a special case; and name the one refusal the linked world still owns.',
            solution: [
              'Take the capacity clause head on: the slab was poured at 72 slots and refused the 73rd booking. The rake was never poured at all. A 9th coach couples in with the same two writes as the 8th, wherever the siding has room for it.',
              'So, the censuses: the loaded rake carries 8 couplings — 7 live (C1→C2 … C7→C8) and the van’s null — plus the engine’s head beside them; the doubly coupled rake carries 16 = 14 live + 2 nulls, the front at the engine’s end and the van’s back.',
              'Now, the empty rake: the head, aimed at null — one pointer, not nothing. The empty list exists, is testable, and is walkable, the walk stopping at once.',
              'Check the first insertion: X’s coupling takes the head’s current target — the null, so X becomes the van. And the head takes X. The same two writes as any insert — the empty case costs no special code at all.',
              'Hence the one refusal left: the siding itself. Overflow occurs only when the free store runs out of room, when there is no coach left to couple. Within memory the list grows without declared limit — and pays for the freedom in pointer fields and walked reads.',
            ],
            answer:
              'No declared capacity — a 9th coach couples in with two writes wherever it stands; the census 8 = 7 + 1 (doubly 16 = 14 + 2); the empty rake is the head aimed at null, inserted into by the same two writes; the only refusal left is the free store running empty.',
          },
        ],
      },
    ],
  },
]


const lesson31: Lesson = {
  id: 'ds-the-linked-idea',
  number: '3.1',
  title: 'The Linked Idea',
  concepts: [
          'The coupling: each coach carries its berths and one next link',
          'The insert witness: two re-couplings against the array’s 67 shifts',
          'The delete witness: one re-direction and the coach walks away',
          'The access honesty: four hops to coach 5 against the one-stride array',
          'The cost table’s second column: the coupling’s price and its purchase',
  ],
  objectives: [
          'Walk the coupled rake C1 to C8 as a singly linked list with the engine as head',
          'Couple coach X between C3 and C4 in two re-directions and read the after-state',
          'Price the access: four coupling hops to coach 5, the walk the list charges',
          'Census the couplings: 8 links singly, 16 doubly, the null couplings named',
          'Price the second column: insert and delete O(1) at a known node, access O(n)',
  ],
  prerequisites: ['ds-arrays-contiguous-contract', 'ds-strings-as-structures'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks31a,
    ...blocks31b,
    ...blocks31c,
  ],
}
/* =================================================================== */
/* THE REVERSAL WALK — the maintenance rake M1-M2-M3-M4 drawn at its   */
/* four visit moments (pins B02, B03): prev and curr named at every    */
/* hop (at M1 prev is null), each visit turning one coupling around    */
/* (emerald arcs below the coaches), until one head re-assignment     */
/* leaves the rake reading M4-M3-M2-M1. Four coaches, four coupling   */
/* re-directions, ONE head re-assignment, no coach moved.            */
/* =================================================================== */
function ds32ReversalWalkSvg(): string {
  const W = 940
  const H = 476
  const xs = [232, 396, 560, 724]
  const bw = 92
  const bh = 32
  const rowY = (k: number) => 58 + (k - 1) * 90
  const cx = (j: number) => xs[j] + bw / 2
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const accent = '#7c3aed'
  const amber = '#d97706'

  let rows = ''
  for (let k = 1; k <= 4; k++) {
    const y = rowY(k)
    const boxTop = y + 24
    const boxMid = y + 40
    const boxBot = boxTop + bh

    // label column
    rows +=
      '<text x="16" y="' + (y + 14) + '" font-size="12" font-weight="700" fill="' + ink + '">Hop ' + k + ' — standing at M' + k + '</text>' +
      '<text x="16" y="' + (y + 30) + '" font-size="12" fill="' + midInk + '">prev = ' + (k === 1 ? 'null' : 'M' + (k - 1)) + ' · curr = M' + k + '</text>' +
      '<text x="16" y="' + (y + 46) + '" font-size="12" fill="' + emerald + '">turn: M' + k + '.next ← ' + (k === 1 ? 'null' : 'M' + (k - 1)) + '</text>' +
      '<text x="16" y="' + (y + 62) + '" font-size="12" fill="' + secondary + '">anchor first: save next ← ' + (k === 4 ? 'null' : 'M' + (k + 1)) + '</text>'

    // row separator
    rows += '<line x1="16" y1="' + (y + 80) + '" x2="924" y2="' + (y + 80) + '" stroke="' + panel + '" stroke-width="1"/>'

    // coach boxes
    for (let j = 0; j < 4; j++) {
      rows +=
        '<rect x="' + xs[j] + '" y="' + boxTop + '" width="' + bw + '" height="' + bh + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
        '<text x="' + cx(j) + '" y="' + (boxTop + 21) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">M' + (j + 1) + '</text>'
    }

    // forward couplings still alive: gaps m = k..3 (M_m → M_{m+1})
    for (let m = k; m <= 3; m++) {
      const x1 = xs[m - 1] + bw
      const x2 = xs[m]
      rows +=
        '<line x1="' + x1 + '" y1="' + boxMid + '" x2="' + (x2 - 8) + '" y2="' + boxMid + '" stroke="' + structure + '" stroke-width="1.6"/>' +
        '<polygon points="' + x2 + ',' + boxMid + ' ' + (x2 - 9) + ',' + (boxMid - 4.5) + ' ' + (x2 - 9) + ',' + (boxMid + 4.5) + '" fill="' + structure + '"/>'
    }

    // M1’s turned coupling → null (present from hop 2 onward)
    if (k >= 2) {
      rows +=
        '<line x1="' + xs[0] + '" y1="' + boxMid + '" x2="215" y2="' + boxMid + '" stroke="' + emerald + '" stroke-width="1.6"/>' +
        '<polygon points="206,' + boxMid + ' 215,' + (boxMid - 4.5) + ' 215,' + (boxMid + 4.5) + '" fill="' + emerald + '"/>' +
        '<text x="212" y="' + (boxMid - 10) + '" text-anchor="middle" font-size="12" fill="' + emerald + '">null</text>'
    }

    // turned couplings M_j.next ← M_{j-1}, drawn as emerald arcs below
    for (let j = 2; j <= k - 1; j++) {
      const xFrom = cx(j - 1)
      const xTo = cx(j - 2)
      const yArc = boxBot + 14
      rows +=
        '<path d="M ' + xFrom + ',' + boxBot + ' V ' + yArc + ' H ' + xTo + ' V ' + boxBot + '" fill="none" stroke="' + emerald + '" stroke-width="1.6"/>' +
        '<polygon points="' + xTo + ',' + boxBot + ' ' + (xTo - 5) + ',' + (boxBot + 9) + ' ' + (xTo + 5) + ',' + (boxBot + 9) + '" fill="' + emerald + '"/>'
    }

    // the two hands
    const chip = (label: string, cxx: number, color: string): string => {
      const w = Math.round(label.length * 7) + 14
      return (
        '<rect x="' + (cxx - w / 2) + '" y="' + (y + 2) + '" width="' + w + '" height="16" rx="8" fill="' + panel + '" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + cxx + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" fill="' + ink + '">' + label + '</text>'
      )
    }
    rows += chip('curr', cx(k - 1), amber)
    if (k >= 2) rows += chip('prev', cx(k - 2), accent)
  }

  // the finished strip
  let strip = ''
  strip += '<text x="16" y="418" font-size="13" font-weight="700" fill="' + ink + '">After the loop — one head re-assignment: the rake reads M4-M3-M2-M1</text>'
  const hw = 4 * 7 + 14
  strip +=
    '<rect x="16" y="434" width="' + hw + '" height="16" rx="8" fill="' + panel + '" stroke="' + structure + '" stroke-width="1.4"/>' +
    '<text x="' + (16 + hw / 2) + '" y="446" text-anchor="middle" font-size="12" fill="' + ink + '">head</text>' +
    '<line x1="' + (16 + hw + 4) + '" y1="442" x2="93" y2="442" stroke="' + structure + '" stroke-width="1.6"/>' +
    '<polygon points="100,442 91,437.5 91,446.5" fill="' + structure + '"/>'
  const order = [3, 2, 1, 0] // drawn reading order: M4 M3 M2 M1
  for (let i = 0; i < 4; i++) {
    const j = order[i]
    const bx = 100 + i * 132
    strip +=
      '<rect x="' + bx + '" y="428" width="' + bw + '" height="28" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
      '<text x="' + (bx + bw / 2) + '" y="447" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">M' + (j + 1) + '</text>'
    if (i < 3) {
      const x2 = bx + bw + 40
      strip +=
        '<line x1="' + (bx + bw + 4) + '" y1="442" x2="' + (x2 - 8) + '" y2="442" stroke="' + structure + '" stroke-width="1.6"/>' +
        '<polygon points="' + x2 + ',442 ' + (x2 - 9) + ',437.5 ' + (x2 - 9) + ',446.5" fill="' + structure + '"/>'
    }
  }
  strip +=
    '<line x1="592" y1="442" x2="620" y2="442" stroke="' + secondary + '" stroke-width="1.6"/>' +
    '<polygon points="627,442 618,437.5 618,446.5" fill="' + secondary + '"/>' +
    '<text x="633" y="446" font-size="12" fill="' + secondary + '">null</text>' +
    '<text x="672" y="440" font-size="12" font-weight="700" fill="' + ink + '">4 coupling re-directions</text>' +
    '<text x="672" y="458" font-size="12" fill="' + midInk + '">1 head re-assignment · 0 coaches moved</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The reversal walk: the maintenance rake M1 to M4 drawn at its four visit moments. At M1 prev is null; at M2 prev is M1; at M3 prev is M2; at M4 prev is M3. Each visit turns one coupling around, drawn as emerald arcs below the coaches, and M1’s coupling turns to null. After the loop, one head re-assignment leaves the rake reading M4 M3 M2 M1 — four coupling re-directions, one head re-assignment, no coach moved in the siding." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The reversal walk — the maintenance rake M1-M2-M3-M4</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">Each visit turns one coupling around; the head is re-assigned once, at the end. No coach moves in the siding — only the couplings turn.</text>' +
    rows +
    strip +
    '</svg>'
  )
}

export const blocks32a: Block[] = [
  { kind: 'heading', text: 'The craft the coupling asks of you' },

  {
    kind: 'para',
    text: 'Lesson 3.1 left the Amba Valley Railway with a new structure and a signed trade agreement. The deal was this. The coupled rake — eight coaches, C1 through C8, each carrying its berths and one coupling to the next — buys its insertions at two re-directions. In exchange, it pays with the walk. Reaching coach C5 means reading four couplings from the engine. And the contiguous slab of chapter 2 reached berth 37 in a single stride. That agreement is signed, and this lesson will not re-negotiate it. A deal is a deal, on the railway as anywhere. What the agreement did not cover is the craft of operating on the rake — the discipline of hands and couplings that lets a yard guard edit a moving structure without wrecking it. This lesson is that craft. It begins with an uncomfortable admission: the coupling is a jealous mechanism.',
  },

  {
    kind: 'para',
    text: 'The array forgave a certain carelessness. Suppose a clerk put a record in the wrong berth. No disaster — the berth arithmetic found it again. Any berth was one computed address away, and the slab’s geometry survived a clerk’s bad day. A linked rake forgives nothing. Each coach is reachable by exactly one road: the chain of couplings leading forward from the engine. No arithmetic replaces that road. Drop the chain, and the coach is gone from the system’s point of view. Its steel still stands in the siding. Every berth is still intact. Yet nobody can reach it. The whole craft of pointer work follows from this one fact, and it is worth saying as a law: the coupling is the only road back.',
  },

  {
    kind: 'para',
    text: 'Fix the vocabulary before the first edit. Think of a hand resting on one coach. A **pointer** is a variable whose content is not data but the location of a node — a hand laid on one specific coach, able to pull the whole coach along. On our railway every coupling is a pointer. The engine’s head coupling points at C1. C3’s coupling points at C4. And the guard van’s back coupling points at null — the special location that means “nothing further, the rake ends here”. Now meet the verb that uses them. A **traversal** is a walk along the couplings, one node at a time, from a starting pointer toward a target or the end. And the tool that keeps a traversal honest is the **cursor**: a pointer variable whose only job is to hold the walk’s current position. It is deliberately distinct from the **head pointer**, which names the rake’s first node, so that the walk may move without the rake moving. Hold onto these four words — the whole lesson leans on them.',
  },

  {
    kind: 'list',
    items: [
      'Never lose the head. The head pointer is the only road into the rake; a walk that overwrites it orphans every coach at a stroke.',
      'Never turn a coupling your other hand has not anchored. Before any coupling is re-directed, some live pointer must already reach the coaches behind it — otherwise they are lost the moment the link turns.',
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The only road back',
    text: 'The slab keeps a map — every berth’s address is computed from its number, so a lost note costs one multiplication. The rake keeps a rope — the only way to a coach is to hold some coupling that leads to it, directly or through neighbours. Can you see the difference? Every rule in this lesson, from the header node to the two-pointer walk, is a protection for that rope. And every classic bug of pointer work — the **orphaned rake**, the lost tail, the self-pointing coach — is a violation of the two laws above, wearing a different costume.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'pointer', def: 'A variable whose content is the location of a node rather than data — on the railway, a hand resting on a coach; every coupling on the rake is a pointer.' },
      { term: 'head pointer', def: 'The pointer that names the rake’s first node — the engine’s record of where the chain begins. Lose it, and every coach behind it becomes unreachable.' },
      { term: 'traversal', def: 'A walk along the couplings from a starting pointer, one node per step — the linked list’s fundamental verb, and the very discipline this lesson teaches.' },
      { term: 'cursor', def: 'A pointer variable that carries a walk’s current position, deliberately separate from the head pointer — the walk may move, while the head stays put.' },
      { term: 'orphaned rake', def: 'A chain of nodes still coupled and still in memory, with no live pointer leading to it — the sad fate that every rule in this lesson exists to prevent.' },
    ],
  },

  { kind: 'heading', text: 'The engine as header — making the front ordinary' },

  {
    kind: 'para',
    text: 'Begin with the boundary that causes the most trouble: the front of the rake. The clerk must couple a fresh coach X directly behind the engine, ahead of C1. Now suppose — for one unhappy moment — that the rake has no header. The head pointer stands alone before C1, pointing at it. The front insert must then re-couple the head itself: head ← X, and X’s coupling ← C1. Compare that with an interior insert, which never writes the head. Lesson 3.1’s witness coupled X between C3 and C4 with two re-directions — C3 → X and X → C4 — and left the head untouched. Two spellings for one verb — and the yard has no patience for that. Worse, every routine that edits the front must branch first: “is the coach behind me nothing, or a node?” And a branch that some code path forgets is a bug, quietly waiting for the morning it matters.',
  },

  {
    kind: 'para',
    text: 'The railway’s own furniture dissolves the special case. The engine already stands before C1. This chapter simply gives it a promotion: let the engine be a node — the **header node** — that holds no berths and carries one real coupling, engine.next, which points at C1. A header node (a sentinel in the classical literature, a dummy node in the trade) is a node whose data means nothing. Its whole job is to stand permanently at the boundary: never deleted, never re-coupled from outside, always the coach behind the first coach. Now the front of the rake is a coupling like any other. Couple X at the front, and the code is simply insert-after-the-engine: X’s coupling ← engine.next, which held C1, and then engine.next ← X. Two re-directions — the same two re-directions, in the same order, as inserting after C3. One verb, one spelling — and the branch has nowhere left to live. The special case is simply gone.',
  },

  {
    kind: 'para',
    text: 'The sameness reaches all the way down to the empty rake — the very place boundary bugs love to hide. Lesson 3.1’s empty-rake law: the engine with no coaches is the head pointing at null. The empty list is one pointer, not nothing. With the header in place, even that case runs the ordinary spelling. engine.next holds null, so X’s coupling ← null and engine.next ← X are the same two writes. And the rake reads X: one coach, coupled to the engine ahead and to null behind. Front, middle, empty — three situations, one spelling. Test it yourself on all three rows of the ledger below. That is the header’s whole gift. It converts the question “am I at the boundary?” into a question that can always be answered: “who is behind me?” And behind every coach, worst case, stands the engine.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the header — two front insertions, one single spelling',
    steps: [
      'Take the express as the yard opens: the engine stands in place as the header, engine.next holds C1, and the fresh coach X waits in the siding, coupled to nothing.',
      'So, run the uniform insert: X.next ← engine.next — the newcomer anchors the old first coach before anything turns — and then engine.next ← X. Two re-directions. And the head pointer, which names the engine, is never written.',
      'Now, read the rake: X C1 C2 … C8 — X sits at the front, every original coach exactly where it stood, nothing re-spotted, nothing searched.',
      'Now, take a second fresh coach Y and run the very same spelling: Y.next ← engine.next, which now holds X, and then engine.next ← Y. The rake reads Y X C1 … C8.',
      'Hence the census: two insertions, four re-directions, zero branches consulted. And had the rake been empty? The identical two writes would have coupled X alone, because engine.next holding null is just another value to anchor.',
    ],
    answer: 'Every front insertion is insert-after-the-engine — two re-directions, one spelling — and the head pointer itself never changes.',
  },

  {
    kind: 'algorithm',
    title: 'INSERT-AFTER-NODE — the uniform coupling',
    lines: [
      { code: 'insertAfter(node, newCoach):', note: 'one verb for every position: behind the engine, behind C3, into an empty rake' },
      { code: '  newCoach.next ← node.next', note: 'ANCHOR FIRST — the newcomer adopts the old coupling’s target before anything turns' },
      { code: '  node.next ← newCoach', note: 'only now does the old coupling turn — at no instant was any coach unreachable' },
    ],
    note: 'Two writes, no branch, $O(1)$ — and the order of the two lines is not style. Reverse them and the anchor is destroyed before it is used.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The clerk who re-couples too soon',
    text: 'Swap the two lines — write node.next ← newCoach first — and the damage is instant and silent. The old value of node.next is overwritten before anyone saved it. The whole tail of the rake is still coupled to itself. But no pointer from the engine reaches it any more. And the second line, newCoach.next ← node.next, now copies the newcomer’s own position into itself. No error is raised. The ledger simply lies. This is the **anchor law** in miniature, and it is why every correct re-coupling in this lesson is written in the same order: the new coupling holds the old target before the old coupling turns.',
  },

  {
    kind: 'table',
    caption: 'The header ledger — three different situations at the front, and one single spelling for all three',
    head: ['Situation', 'engine.next before', 'The two writes', 'The rake reads after'],
    rows: [
      ['Fresh X behind the engine', 'C1', 'X.next ← C1 · engine.next ← X', 'X C1 C2 … C8'],
      ['Fresh Y behind the engine', 'X', 'Y.next ← X · engine.next ← Y', 'Y X C1 … C8'],
      ['First coach into an empty rake', 'null', 'X.next ← null · engine.next ← X', 'X'],
    ],
  },

  { kind: 'heading', text: 'The traversal craft — two hands on the rake' },

  {
    kind: 'para',
    text: 'Now the walk itself — and a job that needs it. A coach must come out of the middle of a rake. A brake test failed. A berth board must be swapped. But the yard guard cannot “just pull it”. Why not? A singly linked coach knows exactly one neighbour: the coach its own coupling points at. It does not know who points at it. To unhook C4 you must write the coupling of C3, the coach behind. And to write C3’s coupling you must first reach C3 — which means walking from the engine. Lesson 3.1’s access honesty now carries a working purpose. The walk is not a cost to grumble at. It is how the predecessor is found at all.',
  },

  {
    kind: 'para',
    text: 'The discipline that does this safely uses two pointers, never one — the pins name it the **two-pointer discipline**. prev is the hand on the coach behind. curr is the hand on the coach at hand. The pair advances one coach at a time: curr steps onto the next coach, and prev follows onto the coach curr just left. Because the engine stands permanently at the front, prev starts at the engine — never at null. So even the first coach of the rake has a “coach behind it”. That is the header’s gift to the walk, just as much as to the insert. The pair starts at (engine, C1), and the boundary case is gone before the first step is taken.',
  },

  {
    kind: 'para',
    text: 'Why two hands rather than one? Because the edit is written in prev’s coupling while curr is being examined. Picture a one-handed walk. It arrives at the doomed coach holding only curr. The predecessor is already behind it, one coupling back — with no hand on it. The walker must either start over and walk again, or guess. Neither is good. Two hands make the walk single-pass: prev is already standing where the write will happen, curr is already what the write will bypass, and the re-direction is one line. Two hands, one pass — that is the whole trick. This is the shape of every careful list edit in this book — walk to the pair, then write one coupling. And the deletion re-direction walked below is spelled with exactly these two hands.',
  },

  {
    kind: 'para',
    text: 'The discipline’s other half protects the walk’s start, and the pins name it the **sentinel discipline**: never lose the head. The guard always returns to the engine. The engine is the fixed home the rake is reached through, and no walk may write it. Now for the classic bug. A count-walk uses the head pointer itself as its cursor, and each step overwrites the only record of where the rake begins. The walk ends with the head pointer holding null. The engine still stands in the yard. The coaches are still coupled. But no pointer reaches either — and the rake is orphaned. The fix is the vocabulary of this section: the head is read into a cursor, and the cursor — prev and curr — does the moving.',
  },

  {
    kind: 'algorithm',
    title: 'THE ORPHAN WALK — a bug on the plate',
    lines: [
      { code: 'countWalk(rake):   // WRONG — the bug, kept for the lesson', note: 'the intent is innocent: count the coaches by walking to the end' },
      { code: '  while head ≠ null:', note: 'the head itself is the walking variable — every iteration overwrites it' },
      { code: '    head ← head.next', note: 'after the van’s null coupling is read, the head pointer holds null and the rake is orphaned' },
    ],
    note: 'Trace it on the express: the head walks C1, C2, … C8, then null — and the eight coaches, still coupled, are unreachable. The fix is one declaration different: copy the head into a cursor, walk with curr, and never write head.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The orphaned rake',
    text: 'The orphan does not crash anything — and that is exactly what makes it the classic bug. The coaches stand in the siding, coupled exactly as before. A program that happened to keep another pointer into the middle of the rake would still find its coach. What is lost is the entrance. The head was the only pointer into the chain, and it now holds null. In languages with manual memory management, the orphaned nodes are also unfreed: memory booked forever for a rake nobody can reach. The sentinel discipline is the standing rule. The head is read, never written. Every walk moves a cursor, and the guard always returns to the engine.',
  },

  {
    kind: 'para',
    text: 'With both hands and the head law in place, the deletion re-direction is one line of craft. Watch a real job. The short six-coach turn of the express — C1 through C6, with C7 and C8 laid up in the siding — rolls into the yard, and C4 has failed its brake test. The hands start at (engine, C1) and advance by couplings — (C1, C2), then (C2, C3) — until curr rests on the doomed coach: prev = C3, curr = C4. Can you see the two hands doing all the work? The unhooking is a single write, the deletion re-direction: prev.next ← curr.next. C3’s coupling, which pointed at C4, now points at C5. C4 walks away to the siding, coupled to nothing that reaches it. And the turn reads C1 C2 C3 C5 C6. One link written, no coach moved — against the chapter 2 delete at berth 5, which pulled 67 records one berth toward the head.',
  },

  {
    kind: 'algorithm',
    title: 'UNHOOK — the deletion re-direction, guarded by the header',
    lines: [
      { code: 'unhook(prev, curr):', note: 'the two-pointer pair already stands: prev behind, curr doomed' },
      { code: '  prev.next ← curr.next', note: 'the one re-direction — the coach behind is re-coupled past the doomed coach' },
      { code: '  curr.next ← null', note: 'hygiene: the departing coach carries no live coupling into the siding' },
      { code: '  return curr', note: 'the coach itself is handed back — to the siding, to the records, to memory' },
    ],
    note: 'Because prev starts at the engine, the first coach is unhooked by the same line — prev.next is then the engine’s own coupling. The bare head would have needed a branch here; the header has already absorbed it.',
  },

  {
    kind: 'table',
    caption: 'The unhooking on the short turn — before and after, with one link written',
    head: ['State', 'The turn reads', 'The coupling that changed'],
    rows: [
      ['Before the brake test fails', 'engine · C1 C2 C3 C4 C5 C6', 'C3.next → C4, and C4.next → C5'],
      ['Hands in position', 'prev = C3 · curr = C4', 'the walk read engine.next, C1.next, C2.next, C3.next'],
      ['After prev.next ← curr.next', 'engine · C1 C2 C3 C5 C6', 'C3.next → C5 — one write, and C4 is uncoupled'],
    ],
  },

  {
    kind: 'para',
    text: 'The two hands have now done the yard’s quiet daily work: find a predecessor, write one coupling. Their masterpiece is louder. It is dusk in the maintenance siding, and the four-coach rake M1-M2-M3-M4 stands there. The far depot’s inspection line will only take it from the far end first — the rake must present M4 where it now presents M1. The yard could drag four coaches around the siding, of course. But the craft does something quieter, and stranger. It leaves every coach exactly where it stands. And it turns every coupling around.',
  },

  { kind: 'heading', text: 'THE REVERSAL — turning every coupling around' },

  {
    kind: 'para',
    text: 'A **reversal** re-orients a linked list in place: same coaches, same sidings, every coupling turned to point where it was pointed from — so that the rake reads backwards without a single coach moving. The maintenance siding keeps no spare engine. Its head pointer names M1 directly. So this is the one walk of the lesson where prev genuinely starts at null. Watch how the craft absorbs that boundary. Not with a branch before the loop — but as the loop’s own first turn. And the walk needs a third hand beyond prev and curr: the anchor next, saved before any coupling turns. Why? Because the moment M1’s coupling is re-directed, the forward road to M2 is gone. The walk must already be holding M2 somewhere. Three hands, then: prev behind, curr at hand, next ahead — the anchor law of this lesson’s opening, now drawn with three fingers. The figure below walks all four hops. The next section names every hand at every hop.',
  },

  {
    kind: 'figure',
    caption: 'The reversal walk: the maintenance rake M1-M2-M3-M4 drawn at its four visit moments — prev and curr named at every hop (at M1, prev is null), each visit turning one coupling around (emerald arcs), until one head re-assignment leaves the rake reading M4-M3-M2-M1. Four coaches, four coupling re-directions, one head re-assignment — and no coach moved in the siding.',
    svg: ds32ReversalWalkSvg(),
  },
]

/* =================================================================== */
/* THE TWO-POINTER DISCIPLINE (pins B01, B04, B05): the guard’s prev  */
/* and curr hands on the six-coach short turn — the pair marched      */
/* from (engine, C1) to (C3, C4), and the deletion re-direction        */
/* prev.next = curr.next drawn: C3’s coupling re-directed past the    */
/* doomed C4 to C5, C4’s own coupling dying (dashed) as the coach     */
/* walks away. One link written; the head never walks.                */
/* =================================================================== */
function ds32TwoPointerSvg(): string {
  const W = 940
  const H = 392
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const light = '#94a3b8'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const amber = '#d97706'
  const warning = '#dc2626'

  const engX = 16
  const engW = 100
  const xs = [157, 284, 411, 538, 665, 792]
  const cw = 86
  const dataW = 52
  const boxY = 110
  const boxH = 36
  const boxMid = 128

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The two-pointer discipline — prev and curr on the six-coach short turn</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The hands walk from the engine; the deletion is one re-direction: prev.next ← curr.next</text>' +
    '<text x="594" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="' + emerald + '">prev.next ← curr.next — one re-direction: C3 → C5</text>'

  // the bypass arc (the re-direction), from C3’s next-cell top to C5’s top
  svg +=
    '<path d="M 480,' + boxY + ' V 66 H 708 V ' + boxY + '" fill="none" stroke="' + emerald + '" stroke-width="1.8"/>' +
    '<polygon points="708,' + boxY + ' 703,' + (boxY - 9) + ' 713,' + (boxY - 9) + '" fill="' + emerald + '"/>'

  // engine box (the header): data cell + next cell
  svg +=
    '<rect x="' + engX + '" y="' + boxY + '" width="' + engW + '" height="' + boxH + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
    '<line x1="' + (engX + 62) + '" y1="' + boxY + '" x2="' + (engX + 62) + '" y2="' + (boxY + boxH) + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="' + (engX + 31) + '" y="' + (boxY + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">engine</text>' +
    '<text x="' + (engX + 31) + '" y="' + (boxY + 30) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">header</text>' +
    '<text x="' + (engX + 81) + '" y="' + (boxMid + 4) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">next</text>'

  // coach boxes with data | next cells
  for (let i = 0; i < 6; i++) {
    const doomed = i === 3
    svg +=
      '<rect x="' + xs[i] + '" y="' + boxY + '" width="' + cw + '" height="' + boxH + '" fill="' + panel + '" stroke="' + (doomed ? warning : midInk) + '" stroke-width="' + (doomed ? '2' : '1.4') + '"/>' +
      '<line x1="' + (xs[i] + dataW) + '" y1="' + boxY + '" x2="' + (xs[i] + dataW) + '" y2="' + (boxY + boxH) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (xs[i] + dataW / 2) + '" y="' + (boxMid + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">C' + (i + 1) + '</text>' +
      '<text x="' + (xs[i] + dataW + 17) + '" y="' + (boxMid + 4) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">next</text>'
  }

  // live couplings (blue): engine→C1, C1→C2, C2→C3, C5→C6
  const arrow = (x1: number, x2: number, color: string, dashed: boolean): string =>
    '<line x1="' + x1 + '" y1="' + boxMid + '" x2="' + (x2 - 8) + '" y2="' + boxMid + '" stroke="' + color + '" stroke-width="1.6"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<polygon points="' + x2 + ',' + boxMid + ' ' + (x2 - 9) + ',' + (boxMid - 4.5) + ' ' + (x2 - 9) + ',' + (boxMid + 4.5) + '" fill="' + color + '"/>'
  svg += arrow(engX + engW, xs[0], structure, false)
  svg += arrow(xs[0] + cw, xs[1], structure, false)
  svg += arrow(xs[1] + cw, xs[2], structure, false)
  svg += arrow(xs[4] + cw, xs[5], structure, false)
  // the dying coupling C4 → C5 (dashed)
  svg += arrow(xs[3] + cw, xs[4], light, true)
  // the van-end null
  svg +=
    '<line x1="' + (xs[5] + cw) + '" y1="' + boxMid + '" x2="' + (xs[5] + cw + 22) + '" y2="' + boxMid + '" stroke="' + secondary + '" stroke-width="1.6"/>' +
    '<polygon points="' + (xs[5] + cw + 30) + ',' + boxMid + ' ' + (xs[5] + cw + 21) + ',' + (boxMid - 4.5) + ' ' + (xs[5] + cw + 21) + ',' + (boxMid + 4.5) + '" fill="' + secondary + '"/>' +
    '<text x="' + (xs[5] + cw + 36) + '" y="' + (boxMid + 4) + '" font-size="12" fill="' + secondary + '">null</text>'

  // C4 walks away
  svg +=
    '<path d="M 581,' + (boxY + boxH) + ' V 178 H 640" fill="none" stroke="' + light + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<polygon points="648,178 639,173.5 639,182.5" fill="' + light + '"/>' +
    '<text x="656" y="182" font-size="12" fill="' + secondary + '">C4 walks away, coupled to nothing</text>'

  // the two hands, as chips above C3 and C4
  const chip = (label: string, cxx: number, color: string): string => {
    const w = Math.round(label.length * 7) + 14
    return (
      '<rect x="' + (cxx - w / 2) + '" y="84" width="' + w + '" height="16" rx="8" fill="' + panel + '" stroke="' + color + '" stroke-width="1.4"/>' +
      '<text x="' + cxx + '" y="96" text-anchor="middle" font-size="12" fill="' + ink + '">' + label + '</text>'
    )
  }
  svg += chip('prev', xs[2] + cw / 2, '#7c3aed')
  svg += chip('curr', xs[3] + cw / 2, amber)
  svg += '<text x="16" y="166" font-size="12" fill="' + secondary + '">the header — owns the first coupling, holds no berths</text>'

  // the march of the hands
  svg += '<text x="16" y="216" font-size="12" font-weight="700" fill="' + ink + '">How the hands marched:</text>'
  const stops = ['(E, C1)', '(C1, C2)', '(C2, C3)', '(C3, C4)']
  let px = 16
  for (let i = 0; i < stops.length; i++) {
    const w = Math.round(stops[i].length * 6.4) + 16
    svg +=
      '<rect x="' + px + '" y="224" width="' + w + '" height="18" rx="9" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (px + w / 2) + '" y="237" text-anchor="middle" font-size="12" fill="' + midInk + '">' + stops[i] + '</text>'
    px += w
    if (i < stops.length - 1) {
      svg +=
        '<line x1="' + px + '" y1="233" x2="' + (px + 16) + '" y2="233" stroke="' + secondary + '" stroke-width="1.4"/>' +
        '<polygon points="' + (px + 23) + ',233 ' + (px + 15) + ',229.5 ' + (px + 15) + ',236.5" fill="' + secondary + '"/>'
      px += 28
    }
  }
  svg += '<text x="' + (px + 10) + '" y="237" font-size="12" fill="' + midInk + '">— stop when curr is the doomed C4</text>'

  // the cost ledger
  svg +=
    '<rect x="16" y="260" width="430" height="62" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="30" y="280" font-size="12" font-weight="700" fill="' + ink + '">the coupled rake — unhook C4</text>' +
    '<text x="30" y="299" font-size="12" fill="' + midInk + '">one link re-directed: C3 → C5</text>' +
    '<text x="30" y="315" font-size="12" fill="' + midInk + '">the hands never leave the rake · an O(1) splice after the walk</text>' +
    '<rect x="466" y="260" width="458" height="62" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="480" y="280" font-size="12" font-weight="700" fill="' + ink + '">the contiguous slab — delete at berth 5 (ch. 2)</text>' +
    '<text x="480" y="299" font-size="12" fill="' + warning + '">67 records shift one berth toward the head</text>' +
    '<text x="480" y="315" font-size="12" fill="' + midInk + '">the ripple that the coupling trades away</text>'

  svg +=
    '<text x="16" y="350" font-size="12" fill="' + ink + '">The head never walks: the engine holds it, and prev starts there — the guard always returns to the engine.</text>' +
    '<text x="16" y="370" font-size="12" fill="' + secondary + '">The walk to find the pair is the hidden invoice — the price the next structure, with two couplings per coach, will cancel.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two-pointer discipline on the six-coach short turn: the engine as header, then coaches C1 to C6. The hands prev and curr marched from the pair engine C1 through C1 C2, C2 C3, to C3 C4, where curr rests on the doomed C4. The deletion re-direction prev.next equals curr.next re-points C3’s coupling past C4 to C5 in one write; C4’s own coupling dies and the coach walks away. One link is written, against the 67-record ripple of the contiguous slab." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

export const blocks32b: Block[] = [
  {
    kind: 'para',
    text: 'Walk it slowly now, the way the yard master teaches it — naming every hand at every hop. Slow is smooth, the yard master says. Hop 1, standing at M1: prev = null, curr = M1. The anchor goes first — next ← curr.next, so M2 is held before anything turns. Then the turn: curr.next ← prev, which writes M1.next ← null. In one line the old head has become the new tail. M1 is still the first coach in the siding. But nothing points to it from behind any more. And the reversed portion of the rake — read from M1 forward — is already finished: a prefix of length one. The hands advance: prev ← curr, which is M1, and curr ← next, which is M2. The walk steps on.',
  },

  {
    kind: 'para',
    text: 'Hop 2, standing at M2 with prev = M1: the anchor next ← M3, the turn M2.next ← M1 — and the reversed prefix reads M2-M1, two coaches long. Hop 3, standing at M3 with prev = M2: anchor M4, turn M3.next ← M2, prefix M3-M2-M1. Now notice what has not happened. No coach has moved. No coupling has been written twice. And the untouched part of the rake — M3 to M4 at hop 3, then only M4 — still points forward: an ordinary rake attached to a backwards one. The walk is a moving boundary. Everything behind the boundary is reversed. Everything ahead of it is untouched. And the boundary itself is the pair of hands. Keep that picture, and the walk reads itself.',
  },

  {
    kind: 'para',
    text: 'Hop 4, standing at M4 with prev = M3: the anchor next ← curr.next reads null — M4 is the van of this little rake. And the turn M4.next ← M3 completes the reversed prefix: M4-M3-M2-M1. The hands advance: prev ← M4, curr ← null — and the loop condition fails. The walk is over. One act remains, and the census insists on counting it separately: the head re-assignment, head ← prev. The head pointer, which has named M1 since the siding was made up, now names M4. One write — the only write the whole walk makes outside the loop. The rake reads M4-M3-M2-M1. And M1’s coupling, turned at hop 1, holds the null that ends it.',
  },

  {
    kind: 'algorithm',
    title: 'REVERSE — the canonical in-place walk',
    lines: [
      { code: 'reverse(rake):', note: 'the maintenance rake, bare: the head names M1 directly' },
      { code: '  prev ← null', note: 'the one walk where prev genuinely starts empty — the loop absorbs the boundary' },
      { code: '  curr ← head', note: 'the hand at hand takes the first coach' },
      { code: '  while curr ≠ null:', note: 'one iteration per coach — four on the maintenance rake' },
      { code: '    next ← curr.next', note: 'ANCHOR FIRST — hold the coach ahead before its only road turns' },
      { code: '    curr.next ← prev', note: 'the turn: this coupling now points where it was pointed from' },
      { code: '    prev ← curr', note: 'the hand behind advances' },
      { code: '    curr ← next', note: 'the hand at hand advances along the saved anchor' },
      { code: '  head ← prev', note: 'the ONE head re-assignment — prev rests on the old van, M4' },
    ],
    note: 'The loop body runs once per coach and turns exactly one coupling per run; the head is written once, after the loop. On the maintenance rake: four iterations, four turns, one head write — and the anchor next is what keeps hop 1 from being the last useful thing the walk ever does.',
  },

  {
    kind: 'table',
    caption: 'The reversal ledger — every hand named at every hop',
    head: ['Hop', 'curr (standing at)', 'prev (hand behind)', 'The turn', 'Reversed prefix after'],
    rows: [
      ['1', 'M1', 'null', 'M1.next ← null', 'M1'],
      ['2', 'M2', 'M1', 'M2.next ← M1', 'M2-M1'],
      ['3', 'M3', 'M2', 'M3.next ← M2', 'M3-M2-M1'],
      ['4', 'M4', 'M3', 'M4.next ← M3', 'M4-M3-M2-M1'],
      ['after', 'null — loop ends', 'M4', 'head ← prev', 'the rake reads M4-M3-M2-M1'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the reversal — the maintenance rake at dusk',
    steps: [
      'Take the siding as it stands: the head names M1, the couplings run M1 → M2 → M3 → M4 → null, and the inspection line waits for M4 first.',
      'So, run the four hops with every hand named: at M1 (prev = null) turn M1.next ← null; at M2 (prev = M1) turn M2.next ← M1; at M3 (prev = M2) turn M3.next ← M2; at M4 (prev = M3) turn M4.next ← M3 — the anchor save comes before every turn, and every turn writes exactly one coupling.',
      'Now, end the walk: curr ← null fails the loop, prev rests on M4, and the single head re-assignment, head ← prev, names M4.',
      'Check the reading from the new head: M4-M3-M2-M1 — every coupling now points where it was pointed from, and M1’s null ends the rake exactly where M4’s null used to.',
      'Hence the census, exactly as the pins record it: four coaches, four coupling re-directions, one head re-assignment — and no coach re-spotted in the siding. The steel never moved. Only the couplings turned.',
    ],
    answer: 'The rake reads M4-M3-M2-M1 after four re-directions (M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3) and one head re-assignment (head ← M4); no coach moved.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The reversal census',
    text: 'Four coaches, four coupling re-directions, ONE head re-assignment — and nothing else. The count generalizes honestly. A rake of $n$ coaches reverses with $n$ coupling writes and one head write, which is $O(n)$ — the same class as the traversal it rides on. And it is the cheapest possible full reversal, since every coupling must be written at least once, and the head must move at least once. What the census forbids is just as instructive. No coach moves. No coupling is written twice. No new memory is spent. The reversal is **in place** — only the links learn a new direction.',
  },

  {
    kind: 'para',
    text: 'The reversal shows the two hands at full stretch — three hands, counting the anchor. Before the craft moves on to rakes with more couplings than directions, it is worth one long look at the quieter job these same hands do every morning. Why does it matter? Because the deletion re-direction walked earlier in this lesson is the operation the next structure will be judged against. The plate below gathers the whole discipline on the six-coach short turn: the walk from the engine, the stop at the doomed coach, and the single re-direction that unhooks it. And in the second panel, for the contrast, stands the chapter 2 ghost.',
  },

  {
    kind: 'figure',
    caption: 'The two-pointer discipline on the short turn: prev and curr marched from (engine, C1) through (C1, C2) and (C2, C3) all the way to (C3, C4), and the deletion re-direction prev.next ← curr.next — C3’s coupling re-directed past the doomed C4 straight to C5 (emerald), C4’s own coupling dying with it (dashed) as the coach walks away. One link written, against the slab’s 67-record ripple — and the engine never moved.',
    svg: ds32TwoPointerSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate in the order the yard works it. The hands start at the engine — the header again, turning the boundary into just another starting position — and advance by couplings until curr rests on the failed coach. The re-direction is the one emerald write: prev.next ← curr.next, C3’s coupling now reaching past C4 to C5. The array chapter’s ghost stands in the second panel. The same “remove the fourth item” on the contiguous slab of berths is a 67-record ripple, one berth at a time. The coupled rake pays one re-direction. But notice what it paid earlier, in a time the plate does not show: the walk that found the pair, reading couplings from the engine — that is the hidden invoice. And that invoice is exactly what the next structure cancels.',
  },

  { kind: 'heading', text: 'The doubly linked craft — one coupling for each direction' },

  {
    kind: 'para',
    text: 'What was the honest price of the unhooking? Never the re-direction — that was one write. The price was the walk. To unhook C4, the guard had to reach C3 first, because a singly linked coach does not know its own predecessor. The fix is easy to say: give every coach a second coupling. A **doubly linked list** is a list in which each node carries two pointers — a **front coupling** to its predecessor and a **back coupling** to its successor — so every coach knows both its neighbours at once. Two hands per coach, if you like: one for each neighbour. The express, re-coupled this way, carries two couplings per coach. And the chapter’s census counts the difference: 16 links on the eight-coach doubly rake — 14 live, each adjacent pair coupled in both directions, plus two nulls. The nulls sit at the bookends. C1’s front coupling hangs where the engine’s side begins. And the van C8’s back coupling hangs where the rake ends.',
  },

  {
    kind: 'para',
    text: 'The first dividend is the **backward walk**. On the singly rake the guard van was a dead end. Its coupling was null, and the rake could only be read forward. On the doubly rake the van turns around and walks home: C8 → C7 → C6 → …, riding the front couplings — seven hops from the van to C1. Try it in your head: C8, then C7, then C6, and so on all the way home. The traversal verb now takes a direction, and the census walk can start from either end. Lesson 3.1’s access honesty is unchanged: reaching C5 still costs the forward walk. But the rake has grown a second face. The yard master who needs to check the tail no longer pays the full walk to reach it.',
  },

  {
    kind: 'para',
    text: 'The second dividend is the one the plate was building to: **known-node deletion** — deleting a node already in hand. A direct hand on the node, say C4 itself, costs no walk at all. Why? Because C4’s own two couplings hand over both neighbours at once: the front coupling gives C3, the back coupling gives C5. The splice is two re-directions, and the pins’ phrasing is exact: the neighbours are re-coupled to each other. C3’s back coupling now points at C5. C5’s front coupling now points at C3. The rake closes over the gap from both sides. Two writes, and the coach is gone. That is $O(1)$: constant work, independent of the rake’s length. One honest caveat travels with it. The $O(1)$ buys the re-wiring of a node already in hand. Finding C4 by number from the engine is still the forward walk. The doubly craft cheapens the edit — not the search.',
  },

  {
    kind: 'algorithm',
    title: 'UNHOOK-KNOWN — the doubly splice, two re-directions',
    lines: [
      { code: 'unhookKnown(X):', note: 'X is the coach itself — a direct hand on the node, no walk needed' },
      { code: '  X.prev.next ← X.next', note: 'the front neighbour’s back coupling now bypasses X' },
      { code: '  X.next.prev ← X.prev', note: 'the back neighbour’s front coupling now bypasses X' },
      { code: '  X.prev ← null · X.next ← null', note: 'hygiene — the departing coach carries no live couplings' },
    ],
    note: 'Two writes, no walk, $O(1)$ — the neighbours re-coupled to each other from both sides. On the singly rake the same deletion needed the two-pointer walk first, because a one-coupling coach cannot hand over its predecessor.',
  },

  {
    kind: 'para',
    text: 'The second coupling is not free, and the honest ledger records both columns. Every coach now spends a field on its front coupling. The rake’s link census doubles, from 8 coupling fields to 16. And every insertion inherits double duty: a coach coupled between C3 and C4 must be stitched with its own two couplings, while each neighbour’s matching coupling is re-directed — where the singly insert re-directed two links in total. The trade is the chapter’s whole story at a new octave. The doubly rake buys $O(1)$ deletion at a known node, and a walkable tail. It pays in link fields and in re-direction discipline. Every edit now maintains two invariants instead of one. And the classic doubly bug — one side re-directed, the other forgotten — tears the rake on the next backward walk.',
  },

  {
    kind: 'para',
    text: 'The railway has one more variant in service, and it changes the craft’s last rule. The valley’s loop service closes the ring: the van’s coupling, null on the ordinary rake, is hooked back to the engine. So the rake has no end at all — walk forward from any coach, and you come home. This is the **circular list**, and the craft change is exactly the termination discipline. One rule changes; everything else you know still holds. The ordinary walk stops at null. On a ring there is no null to meet — so the walk needs a landmark. A census walk must remember where it started. The discipline is **stop-at-the-head**: begin at the engine’s first coupling, touch each coach once, and stop the moment the cursor is back at the engine. The pins pair the two traps deliberately. The line’s classic bug loses the head and orphans the rake. The ring’s classic bug never checks the start and walks forever. The cure is the same both times: the engine is the fixed point — never overwritten on the line, never passed unmarked on the ring.',
  },

  {
    kind: 'algorithm',
    title: 'WALK-THE-RING — the circular census, stop-at-the-head',
    lines: [
      { code: 'walkRing(rake):', note: 'the loop service: the van’s coupling returns to the engine' },
      { code: '  curr ← engine.next', note: 'start one step off the fixed point, at the first coach' },
      { code: '  while curr ≠ engine:', note: 'the termination discipline — stop at the head, never at null (there is none)' },
      { code: '    visit(curr)', note: 'one coach, once — eight on the express' },
      { code: '    curr ← curr.next', note: 'the walk never meets null; only the engine ends it' },
    ],
    note: 'Touch every coach exactly once and come home: $O(n)$, the same traversal census as the line — with the boundary check riding on position, not on null.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'doubly linked list', def: 'A list in which every node carries two pointers — a front coupling to its predecessor and a back coupling to its successor. The 8-coach express carries 16 links this way: 14 live plus two nulls.' },
      { term: 'front coupling', def: 'The pointer to the node behind — on the express, C1’s front coupling is the engine-side null of the doubly rake.' },
      { term: 'back coupling', def: 'The pointer to the node ahead — the ordinary coupling of the singly rake, now one of a pair.' },
      { term: 'backward walk', def: 'A traversal ridden on the front couplings — from the van C8 all the way home to C1 in 7 hops.' },
      { term: 'circular list', def: 'A list whose last node is coupled back to the first — the loop service: the van’s coupling returns to the engine, there is no null anywhere, and walks stop at the head, not at null.' },
      { term: 'known-node deletion', def: 'Deleting a node already in hand — the doubly splice of two re-directions, $O(1)$, against the singly walk that must first find the predecessor.' },
    ],
  },
]

/* =================================================================== */
/* THE DOUBLY PLATE (solution figure, pins A07, B06): the first five  */
/* coaches of the express, each carrying a front and a back          */
/* coupling — forward couplings drawn above each gap, backward       */
/* below — the two nulls at C1’s front and C5’s back, and the        */
/* backward walk drawn beneath (C5 → C1 in 4 hops; on the full      */
/* 8-coach rake the same walk runs C8 → C1 in 7 hops).              */
/* =================================================================== */
function ds32DoublyPlateSvg(): string {
  const W = 940
  const H = 336
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const light = '#94a3b8'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const accent = '#7c3aed'
  const warning = '#dc2626'

  const xs = [16, 213, 410, 607, 804]
  const cw = 118
  const bh = 40
  const y = 120
  const midF = 136
  const midB = 152

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The doubly linked plate — a coupling for each direction</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The first five coaches of the express: every coach carries a back coupling (drawn above each gap) and a front coupling (below).</text>'

  // coach boxes with front | data | back cells
  for (let i = 0; i < 5; i++) {
    svg +=
      '<rect x="' + xs[i] + '" y="' + y + '" width="' + cw + '" height="' + bh + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
      '<line x1="' + (xs[i] + 40) + '" y1="' + y + '" x2="' + (xs[i] + 40) + '" y2="' + (y + bh) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<line x1="' + (xs[i] + 80) + '" y1="' + y + '" x2="' + (xs[i] + 80) + '" y2="' + (y + bh) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (xs[i] + 20) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">front</text>' +
      '<text x="' + (xs[i] + 60) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">C' + (i + 1) + '</text>' +
      '<text x="' + (xs[i] + 99) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">back</text>'
  }

  // forward couplings (back cells) above the gaps
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + cw
    const x2 = xs[i + 1]
    svg +=
      '<line x1="' + x1 + '" y1="' + midF + '" x2="' + (x2 - 8) + '" y2="' + midF + '" stroke="' + structure + '" stroke-width="1.6"/>' +
      '<polygon points="' + x2 + ',' + midF + ' ' + (x2 - 9) + ',' + (midF - 4.5) + ' ' + (x2 - 9) + ',' + (midF + 4.5) + '" fill="' + structure + '"/>'
  }

  // backward couplings (front cells) below the gaps
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i + 1]
    const x2 = xs[i] + cw
    svg +=
      '<line x1="' + x1 + '" y1="' + midB + '" x2="' + (x2 + 8) + '" y2="' + midB + '" stroke="' + emerald + '" stroke-width="1.6"/>' +
      '<polygon points="' + x2 + ',' + midB + ' ' + (x2 + 9) + ',' + (midB - 4.5) + ' ' + (x2 + 9) + ',' + (midB + 4.5) + '" fill="' + emerald + '"/>'
  }

  // the two nulls, as slashes through the bookend cells
  svg +=
    '<line x1="18" y1="158" x2="54" y2="122" stroke="' + warning + '" stroke-width="1.6"/>' +
    '<text x="36" y="176" text-anchor="middle" font-size="12" fill="' + warning + '">null</text>' +
    '<line x1="886" y1="158" x2="920" y2="122" stroke="' + warning + '" stroke-width="1.6"/>' +
    '<text x="903" y="176" text-anchor="middle" font-size="12" fill="' + warning + '">null</text>'

  // the backward walk: C5 → C1, drawn beneath
  svg +=
    '<path d="M 863,160 V 208 H 75 V 160" fill="none" stroke="' + accent + '" stroke-width="2"/>' +
    '<polygon points="75,160 70,169 80,169" fill="' + accent + '"/>'
  const hopX = [764, 567, 370, 173]
  for (let i = 0; i < 4; i++) {
    svg += '<text x="' + hopX[i] + '" y="230" text-anchor="middle" font-size="12" fill="' + accent + '">hop ' + (i + 1) + '</text>'
  }
  svg +=
    '<text x="863" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="' + accent + '">start: C5</text>' +
    '<text x="75" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="' + accent + '">home: C1 — 4 hops</text>'

  // the census
  svg +=
    '<text x="16" y="292" font-size="12" fill="' + ink + '">The full 8-coach doubly rake: 2 couplings per coach → 16 links = 14 live + 2 null (C1’s front · the van C8’s back).</text>' +
    '<text x="16" y="312" font-size="12" fill="' + midInk + '">On the full rake the same backward walk runs C8 → C1: 7 hops · delete a known coach: two re-directions, O(1).</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The doubly linked plate: five coaches, each carrying a front coupling drawn below each gap and a back coupling drawn above, with a null at C1’s front cell and another null at C5’s back cell. The backward walk is drawn beneath, starting at C5 and running home to C1 in four hops; on the full eight-coach rake the same backward walk costs seven hops, and the full doubly census is sixteen links: fourteen live plus two nulls." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

/* =================================================================== */
/* THE CIRCULAR PLATE (solution figure, pins B07, B08): the valley’s  */
/* loop service — the eight coaches and the engine closed into a     */
/* ring, the van’s coupling (emerald) returning to the engine; the  */
/* census walk starts at the engine’s first coupling and stops at    */
/* the engine — stop-at-the-head, never at null.                     */
/* =================================================================== */
function ds32CircularPlateSvg(): string {
  const W = 940
  const H = 448
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const amber = '#d97706'

  const cx = 470
  const cy = 250
  const rx = 330
  const ry = 140
  const pt = (deg: number): [number, number] => [
    cx + rx * Math.cos((deg * Math.PI) / 180),
    cy + ry * Math.sin((deg * Math.PI) / 180),
  ]

  // node centres: the engine at the bottom, C1..C8 clockwise around the ring
  const nodes: { x: number; y: number; w: number; h: number; label: string[] }[] = []
  const [ex, ey] = pt(90)
  nodes.push({ x: ex, y: ey, w: 96, h: 30, label: ['engine', 'header'] })
  for (let i = 1; i <= 8; i++) {
    const [nx, ny] = pt(50 - 40 * (i - 1))
    nodes.push({ x: nx, y: ny, w: 52, h: 26, label: ['C' + i] })
  }

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The loop service — the van coupled back to the engine</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The valley’s loop service: the van’s coupling returns to the engine, closing the rake into a ring — the walk never meets null.</text>'

  // couplings around the ring; the closing one (C8 → engine) in emerald
  for (let i = 0; i < 9; i++) {
    const src = nodes[i]
    const dst = nodes[(i + 1) % 9]
    const dx = dst.x - src.x
    const dy = dst.y - src.y
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const rS = i === 0 || i === 8 ? 56 : 36
    const rD = (i + 1) % 9 === 0 ? 56 : 36
    const x1 = src.x + ux * rS
    const y1 = src.y + uy * rS
    const x2 = dst.x - ux * rD
    const y2 = dst.y - uy * rD
    const color = i === 8 ? emerald : structure
    const sw = i === 8 ? '2' : '1.6'
    svg +=
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - ux * 9) + '" y2="' + (y2 - uy * 9) + '" stroke="' + color + '" stroke-width="' + sw + '"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - ux * 9 - uy * 4.5) + ',' + (y2 - uy * 9 + ux * 4.5) + ' ' + (x2 - ux * 9 + uy * 4.5) + ',' + (y2 - uy * 9 - ux * 4.5) + '" fill="' + color + '"/>'
    if (i === 8) {
      svg += '<text x="354" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="' + emerald + '">the closing link</text>'
    }
  }

  // node boxes
  for (let i = 0; i < 9; i++) {
    const n = nodes[i]
    const bx = n.x - n.w / 2
    const by = n.y - n.h / 2
    if (i === 0) {
      svg +=
        '<rect x="' + bx + '" y="' + by + '" width="' + n.w + '" height="' + n.h + '" fill="' + panel + '" stroke="' + ink + '" stroke-width="1.6"/>' +
        '<text x="' + n.x + '" y="' + (n.y - 1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">engine</text>' +
        '<text x="' + n.x + '" y="' + (n.y + 12) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">header</text>'
    } else {
      svg +=
        '<rect x="' + bx + '" y="' + by + '" width="' + n.w + '" height="' + n.h + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + n.label[0] + '</text>'
    }
  }

  // the start · stop chip above the engine, inside the ring
  const chipW = Math.round('start · stop'.length * 7) + 14
  svg +=
    '<rect x="' + (cx - chipW / 2) + '" y="351" width="' + chipW + '" height="16" rx="8" fill="' + panel + '" stroke="' + amber + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="363" text-anchor="middle" font-size="12" fill="' + ink + '">start · stop</text>'

  // the discipline, written in the ring’s hollow centre
  svg +=
    '<text x="' + cx + '" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">the census walk: curr ← engine.next</text>' +
    '<text x="' + cx + '" y="250" text-anchor="middle" font-size="12" fill="' + midInk + '">touch every coach once around the ring — eight on the express</text>' +
    '<text x="' + cx + '" y="270" text-anchor="middle" font-size="12" fill="' + midInk + '">stop when curr = engine — never at null</text>'

  // the census line
  svg +=
    '<text x="' + cx + '" y="426" text-anchor="middle" font-size="12" fill="' + ink + '">no null anywhere on the ring — the van’s coupling is the live closing link home (emerald)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The loop service: the engine as header at the bottom of a ring of eight coaches, with the forward couplings running from the engine to C1 and onward through C8, and the van’s coupling returning to the engine as the live closing link. The census walk starts at the engine’s first coupling, touches every coach once, and stops when the cursor is back at the engine — stop-at-the-head, never at null, for there is no null on the ring." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'The census, the exam lens, and the door ahead' },

  {
    kind: 'para',
    text: 'Close the lesson with the count that owns it all — the **traversal census**. Walking the whole 8-coach rake touches every coupling once: the seven live couplings, read one after another, and the van’s null that ends the walk. That is $O(n)$ work, and the class is no accident. It is the access honesty of lesson 3.1, grown to full size. Reaching C5 was four coupling hops — a traversal stopped early. Searching for a coach is a traversal with a verdict at every stop. The reversal is a traversal that writes as it walks. One verb, one price: on a linked structure, any job that must see an arbitrary portion of the rake pays linearly. And the craft of this lesson — two hands, anchored turns, a header — is what lets that linear walk be done safely, rather than not at all.',
  },

  {
    kind: 'para',
    text: 'The search census of the pins deserves its last hearing, because it decides what a linked structure can never do. Searching for a coach means walking to it. And the binary search of chapter 1 cannot ride here. Why? Jumping to the middle of a linked rake is impossible, because there is no middle to jump to. The couplings name no arithmetic, so no probe can skip a coach. The linked search is honest linear work, every time. The structure’s answer to “search faster” is to change structures, not to strain this one. That honesty is the border of this chapter. The slab and the rake split the workload between them. And chapter 4 will build its stacks and queues on both sides of that border.',
  },

  {
    kind: 'para',
    text: 'Stand the two columns side by side one last time, now with the craft complete. The array: access $O(1)$ — one computed read for any berth — and insert $O(n)$, the 67-shift ripple on a full coach. The coupled rake: access $O(n)$ — the walk — and insert at a known node $O(1)$, two re-directions. Deletion at a known node is $O(1)$ on the doubly rake: two re-directions and no walk at all. Neither column wins. They price different work. When the day’s job is reach-into-the-middle-and-read, the slab is the honest tool. When it is couple and uncouple at points already in hand, the rake is. Chapter 1’s promised cost table has been telling the truth all along. And the lesson of this chapter is simply this: know which job the day is doing, before choosing the structure.',
  },

  {
    kind: 'para',
    text: 'One cost the table does not show, because it lives below the structure: locality. The slab’s records sit side by side. Walking it, the machine strides contiguous memory, and modern hardware rewards the stride. The coupled rake’s coaches sit wherever the yard work put them. Each coupling is a jump to a fresh address, and nothing about a link promises that the next coach stands near the last. This is the honest price under the price. It is named lightly here, and owned fully by the machine-level view on the systems shelf. And it is why a linked structure that merely imitates an array’s job list pays for nothing. The coupling earns its keep where the day’s verbs are inserts, deletions and walks. The language-level list libraries of the C Programming and Java books are built on exactly that earning.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the after-state is the question',
    text: 'The GATE CSE Section 4 families for this material are the reversal trace and the pointer-rewiring MCQ: given a sequence of coupling assignments, what does the rake read afterwards? The discipline is the one this lesson drilled. Track prev and curr on paper, hop by hop. Distrust any answer reached by staring at the code. The standing traps are all in this lesson: the swapped-order insert that orphans the tail (the anchor law), the head-as-cursor walk that ends at null, the reversal option that forgets the head re-assignment or M1’s turn to null, and the doubly deletion that re-directs one side only. In every family the options are **after-states** — the couplings as they stand when the dust settles. Draw the couplings, not the code, and the wrong options eliminate themselves.',
  },

  {
    kind: 'para',
    text: 'The craft is complete. The header made the front uniform. The two hands made the walk safe. The reversal turned the whole rake in place — four coaches, four re-directions, one head write. The second coupling made deletion constant. And the ring made null optional. That is the whole craft, start to finish. What the railway now owns is a structure that edits cheaply anywhere a hand already rests. So the obvious next question is: what does the world do with such a structure? The applications seat (3.3) answers with the classic pair. Fare polynomials, stored as coupled coefficient lists. And the off-season booking grid, stored sparse — both sparse in the index, both selling the trade this chapter priced. The off-season grid holds only 26 bookings in its 576 cells. And the doorstep beyond is chapter 4, where the plate dispenser and the tea-stall line return as the stack and the queue — implemented now on both structures, slab and couplings, so that the two columns of the cost table can be compared on real work.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'traversal census', def: 'Walking the whole rake, every coupling touched once — the list’s $O(n)$ honesty, the very class that access, search and reversal all share.' },
      { term: 'reversal', def: 'Re-orienting a linked list in place — every coupling turned ($n$ writes) and the head re-assigned once. No node moves.' },
      { term: 'in place', def: 'Without new memory and without moving the records — only the couplings are re-directed. The census of an in-place operation is couplings written, plus one head write if the structure has a head.' },
      { term: 'after-state', def: 'The configuration of couplings after a re-wiring sequence — the very thing examination questions and production bug reports both ask about.' },
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The yard clerk must couple a fresh coach X at the very front of the rake — directly behind the engine, ahead of C1. With the engine as a header node, how is the insertion priced? And what does the code branch on?',
        options: [
          'Two re-directions — engine → X and X → C1 — and the head pointer itself must be re-coupled to X',
          'One re-direction — X → C1 — because the engine’s coupling is already correct',
          'Two re-directions — engine → X and X → C1 — but a check for the empty rake adds a special case',
          'Four re-directions — the coupling turns at both the engine and at C1, twice each',
          'Two re-directions — engine → X and X → C1 — with no branch at all: the front insert is spelled exactly like any interior insert',
        ],
        answer: 4,
        explain:
          'The header’s whole gift is uniformity. The engine is a real node, standing permanently before C1, so the front insert is insert-after-the-engine — X.next ← engine.next, then engine.next ← X — the same two writes, in the same order, as inserting X after C3. Option 0 re-couples the head pointer, and that is precisely what the header makes unnecessary: the head names the engine and never changes. Option 1 undercounts — a front insert always writes two couplings, the newcomer’s and the anchor node’s. Option 2 invents a branch that does not exist. The empty rake runs the identical two writes with engine.next holding null, and that is why the empty-rake law — the head pointing at null, one pointer, not nothing — costs no special case. Option 3 doubles the count with no mechanism behind it: no insert anywhere re-directs a coupling twice.',
      },
      {
        q: 'A careless count-walk runs on the 8-coach express: while head ≠ null: head ← head.next. What does the head pointer hold when the walk ends? And what has become of the rake?',
        options: [
          'C8, the last coach visited — the count simply stands there',
          'null — the eight coaches are still coupled to one another, but no pointer reaches them: the rake is orphaned',
          'C1 again — the couplings wrap around and the walk comes home',
          'the number 8 — the loop leaves a count behind',
          'Nothing changes — reading a pointer’s target never alters the pointer',
        ],
        answer: 1,
        explain:
          'The walk uses the head pointer itself as the cursor, and each step overwrites it. After arriving at C8 the loop runs once more. That final step reads the van’s null coupling. The loop condition fails, and the head pointer ends holding null. The coaches are still coupled to one another in the siding — but the head was the only road in. The rake is orphaned, the classic bug this lesson names. Option 0 stops the trace one step early: the step that departs from C8 writes the van’s null into the head, so the walk never ends holding C8. Option 2 describes the circular loop service, where a coupling does return home — but this rake is the ordinary singly one, and the van’s coupling is null. Option 3 confuses a pointer with a counter: nothing in the loop counts anything. Option 4 names the fix, not the bug: a correct walk copies the head into a separate cursor and never writes head.',
      },
      {
        q: 'The maintenance rake M1-M2-M3-M4 is reversed in place, coupling by coupling. Give the census: re-directions, head re-assignments, and coaches re-spotted in the siding.',
        options: [
          'Four coupling re-directions, one head re-assignment (head ← M4), zero coaches moved',
          'Three coupling re-directions — only the interior couplings turn — and one head re-assignment',
          'Four coupling re-directions, one head re-assignment, and the four coaches re-spotted in reverse order',
          'Eight coupling re-directions — each coupling is turned and then turned back',
          'Three coupling re-directions and no head re-assignment — M1 keeps the head',
        ],
        answer: 0,
        explain:
          'The loop body runs once per coach, and it turns exactly one coupling per run: M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3 — four re-directions. Then one head write lands the head on M4, and the rake reads M4-M3-M2-M1. Option 1 forgets the first turn: M1’s coupling to null is a genuine re-direction — it terminates the new tail, and without it a walk off the reversed rake would never find its end. Option 2 imports the array’s habit — reversal by moving records. On a coupled rake the coaches never move; only the couplings turn. Option 3 doubles the count: the walk turns each coupling exactly once, never back. Option 4 keeps the head at M1, which leaves the entrance coupled to what is now the tail — the walk’s final act is precisely the one head re-assignment to M4.',
      },
      {
        q: 'On the 8-coach doubly linked rake, the guard already holds coach C4 itself — a direct hand on the node — and must delete it. So what does the deletion cost?',
        options: [
          '$O(n)$ — the guard must still walk from C1 until a hand rests on C3',
          '$O(n)$ — the deletion re-directs a coupling for every coach behind C4',
          '$O(1)$ — one link re-directed, C3 → C5, and C5’s front coupling needs no change',
          '$O(1)$ — two links re-directed: C3’s back coupling to C5 and C5’s front coupling to C3, the neighbours re-coupled to each other',
          '$O(1)$ — zero links: a doubly linked coach can simply uncouple itself',
        ],
        answer: 3,
        explain:
          'C4’s own two couplings hand over both neighbours at once — the front coupling gives C3, the back coupling gives C5. So the splice is two writes: C3’s back coupling re-directed to C5, and C5’s front coupling re-directed to C3. The neighbours are re-coupled to each other, C4 walks away, and all of it is constant work. Option 0 is the singly price — the two-pointer walk to find the predecessor is exactly what the second coupling buys away. Option 1 invents a ripple: nothing behind C4 moves. That habit belongs to the contiguous slab, where a delete at berth 5 shifted 67 records. Option 2 re-directs one side only, and leaves C5’s front coupling pointing at the departed coach — the rake tears on the next backward walk. Option 4 forgets the neighbours: a coach that simply leaves would leave two dangling couplings behind, and the two re-directions are the deletion.',
      },
      {
        q: 'The valley’s loop service couples the van’s coupling back to the engine, closing the rake into a ring. How does a walk of the whole ring know when to stop?',
        options: [
          'At null, as before — the van still ends the rake somewhere',
          'By counting: eight coaches, so the walk stops after exactly eight recorded steps',
          'It cannot — a circular list admits no terminating walk, which is why rings are never used',
          'By position: the walk never meets null, so it must remember its start — it stops when the current coach is the engine again',
          'At the van — the ring’s last coach, which ends the service',
        ],
        answer: 3,
        explain:
          'On a ring there is no null to meet. So the walk marks where it began — the engine — and stops when the cursor returns to it: start at engine.next, end when curr = engine, having touched every coach once. Option 0 searches for a null that no longer exists — the van’s coupling is now the live closing link home. Option 1 substitutes a count for a discipline. Hop-counting is brittle, because a walk that starts mid-ring, or a service that adds a coach, silently overruns — while stop-at-the-head is structural. Option 2 overstates the trap: the endless walk is real (a walk that checks nothing runs forever), but it is the mirror of the orphan bug, not a verdict on rings. Option 4 re-names a null in coach form — the van no longer ends anything; its coupling is the road home.',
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
            q: 'The header ledger on the express. The rake stands engine-coupled to C1 through C8. Couple a fresh coach X at the very front. Then couple a fresh coach Y at the very front again. State the re-directions for each insertion in order, what the rake reads after each, and what the empty rake would have run instead.',
            solution: [
              'Take the uniform spelling: an insert after any node runs newCoach.next ← node.next first, then node.next ← newCoach — always anchor before turn.',
              'So, for X: X.next ← engine.next, which holds C1, and then engine.next ← X — two re-directions. The rake reads X C1 C2 … C8, every original coach unmoved.',
              'Now, for Y: Y.next ← engine.next, which now holds X, and then engine.next ← Y — the very same two writes, and the rake reads Y X C1 … C8.',
              'Check the head: no step ever wrote the head pointer. It named the engine before X arrived, and it names the engine still — only engine.next turned, twice.',
              'Hence the empty rake runs the identical code — engine.next holds null, so X.next ← null and engine.next ← X. Three situations, one spelling — and the branch the bare head needed never existed.',
            ],
            answer: 'X: X.next ← C1, engine.next ← X (reads X C1 … C8); Y: Y.next ← X, engine.next ← Y (reads Y X C1 … C8); the empty rake runs the same two writes — no branch anywhere.',
          },
          {
            q: 'The reversal ledger on the maintenance rake. Walk the reversal of M1-M2-M3-M4 hop by hop. At each hop, name prev and curr, the coupling turned, and the reversed prefix. Finish with the census.',
            solution: [
              'Take the walk as pinned: prev starts at null, curr starts at M1, and a third hand — the anchor next — saves the coach ahead before anything turns.',
              'So, hop 1 at M1: save next ← M2, turn M1.next ← null — M1 becomes the new tail — then advance: prev ← M1, curr ← M2. The reversed prefix is M1.',
              'Now, hop 2 at M2 with prev = M1: save M3, turn M2.next ← M1, advance to prev = M2, curr = M3 — and the prefix reads M2-M1. Hop 3 at M3 with prev = M2: turn M3.next ← M2 — prefix M3-M2-M1 — leaving prev = M3, curr = M4.',
              'Check hop 4 at M4 with prev = M3: the save reads null, the turn M4.next ← M3 completes the prefix M4-M3-M2-M1, and curr becomes null — so the loop ends.',
              'Hence the census: four coaches, four coupling re-directions, one head re-assignment (head ← prev = M4), and no coach re-spotted in the siding. The rake reads M4-M3-M2-M1.',
            ],
            answer: 'Hops at M1 (prev null), M2 (prev M1), M3 (prev M2), M4 (prev M3); turns M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3; head ← M4; census: 4 coaches, 4 re-directions, 1 head write, 0 coaches moved.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The unhooking on the six-coach short turn. The short turn rolls C1 through C6, and C4 fails its brake test. Walk the two-pointer discipline: where the hands start, each advance, where they stop, the single re-direction, and the after-state. Then say what changes if C1 itself is the coach that fails.',
            solution: [
              'Take the discipline: prev and curr start as the pair (engine, C1). The header guarantees a node — the engine — behind every position, so prev is never null at the start.',
              'So, the pair advances by couplings: (engine, C1) → (C1, C2) → (C2, C3) → (C3, C4) — and the hands stop the moment curr is the doomed coach.',
              'Now, the re-direction: prev.next ← curr.next writes C3’s coupling to C5 — one link. C4, coupled to nothing that reaches it, walks away; and the turn reads C1 C2 C3 C5 C6.',
              'Check the contrast: the same removal on the contiguous slab — a delete at berth 5 — pulled 67 records one berth toward the head. Here, one coupling turns, and no coach moves.',
              'Hence the C1 case: if the first coach fails, prev simply stands at the engine, and prev.next ← curr.next re-directs the engine’s own coupling to C2 — the header absorbs the boundary. The bare head would have needed a branch here; the short turn has none.',
            ],
            answer: 'The hands start at (engine, C1) and stop at (C3, C4); one re-direction, C3.next ← C5; the turn reads C1 C2 C3 C5 C6; with C1 failing, prev = the engine — the same spelling, no special case.',
          },
          {
            q: 'The orphan trace. A clerk counts the 8-coach express with the walk while head ≠ null: head ← head.next. Trace the head value through the coaches. State what it holds at the end. Say why the rake is unreachable although its steel stands. And state the one-line fix.',
            solution: [
              'Take the rake as it stands: the head names the engine, the engine’s coupling leads to C1, and the chain runs C1, C2, …, C8, with the van’s back coupling at null.',
              'So, the walk’s steps: head ← C1, head ← C2, head ← C3, and so on. Each iteration overwrites the only record of where the rake begins.',
              'Now, the last steps: head ← C8 leaves the van in hand, and one more read of C8’s null coupling writes head ← null — the loop condition fails, and the walk ends.',
              'Check the aftermath: the eight coaches are still coupled — C1 to C2, …, C7 to C8 — but the only pointer into the chain was the head, and it holds null. The rake is orphaned.',
              'Hence the fix: walk with a separate cursor — curr ← head, then curr ← curr.next. The head is read, never written, and the guard always returns to the engine.',
            ],
            answer: 'head walks C1, C2, …, C8, then null; the head pointer ends at null; the coupled chain is unreachable — orphaned; the fix: a separate curr cursor, with the head never written.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh reversal drill. A five-coach rake N1-N2-N3-N4-N5 must read N5-N4-N3-N2-N1 by dusk. Walk the full reversal, and give the census.',
            solution: [
              'Take the same three hands: prev ← null, curr ← N1, and the anchor next saved before every single turn.',
              'So, the hops: at N1 (prev = null) turn N1.next ← null; at N2 (prev = N1) turn N2.next ← N1; at N3 (prev = N2) turn N3.next ← N2.',
              'Now, the last two: at N4 (prev = N3) turn N4.next ← N3; at N5 (prev = N4) the save reads null, and the turn N5.next ← N4 ends the loop with curr = null.',
              'Check the head: one re-assignment — head ← prev = N5 — and the rake reads N5-N4-N3-N2-N1, with every coupling now pointing the other way.',
              'Hence the census: five coaches, five coupling re-directions, one head re-assignment, no coach re-spotted. It is the same law the four-coach maintenance rake walked: $n$ coaches, $n$ re-directions, one head write.',
            ],
            answer: 'Turns N1.next ← null, N2.next ← N1, N3.next ← N2, N4.next ← N3, N5.next ← N4; head ← N5; the rake reads N5-N4-N3-N2-N1 — five re-directions, one head write, zero coaches moved.',
          },
          {
            q: 'The doubly census on the express. (a) Count the couplings of the 8-coach doubly linked rake, and name the two nulls. (b) Price the backward walk from the van to C1. (c) The guard holds C4 itself: give the two re-directions that delete it, and the class.',
            solution: [
              'Take the doubly plan: two couplings per coach — a front coupling to the predecessor, and a back coupling to the successor.',
              'So, (a): eight coaches with two couplings each carry 16 links — 14 live, with each adjacent pair coupled in both directions, plus two nulls: C1’s front coupling on the engine’s side, and the van C8’s back coupling.',
              'Now, (b): the backward walk rides the front couplings: C8 → C7 → C6 → … → C1, one hop per coupling — seven hops from the van to the first coach.',
              'Check (c): holding C4 itself, its front coupling hands you C3, and its back coupling hands you C5 — so two re-directions splice it out: C3’s back coupling ← C5, and C5’s front coupling ← C3. The neighbours are re-coupled to each other, and C4 walks away.',
              'Hence the class: no walk comes before the splice — the deletion of a known coach is $O(1)$, against the singly unhooking’s walk to find prev, and the slab’s 67-record ripple.',
            ],
            answer: '(a) 16 links = 14 live + 2 nulls (C1’s front, the van’s back); (b) 7 hops; (c) C3 → C5 and C5 → C3 — two re-directions, the neighbours re-coupled, $O(1)$.',
            figures: [
              {
                caption: 'The doubly linked plate: five coaches of the express, each carrying a front and a back coupling — the forward couplings drawn above each gap, the backward below, the two nulls at the bookends — and the backward walk drawn beneath; on the full 8-coach rake it runs C8 → C1 in 7 hops.',
                svg: ds32DoublyPlateSvg(),
              },
            ],
          },
          {
            q: 'The loop service. The valley’s circular rake couples the van’s back to the engine, closing the ring. (a) State what became of the van’s null, and what a full census walk must do to terminate. (b) Walk the census: where it starts, what it touches, where it ends. (c) A known coach is deleted on the ring — how many re-directions, and what discipline keeps the walk honest?',
            solution: [
              'Take the ring as coupled: the van’s back coupling — null on the ordinary rake — is now a live link home to the engine. No null remains anywhere on the service.',
              'So, (a): a walk can no longer stop at null. The termination discipline changes to stop-at-the-head: remember the engine, and end when the cursor returns to it.',
              'Now, (b): the census starts at the engine’s first coupling — curr ← engine.next, C1 — touches every coach once around the ring, and stops the moment curr = engine again: eight coaches, every live coupling read, and never a null met.',
              'Check (c): deleting a known coach on the ring still costs its two re-directions — the neighbours re-coupled to each other — and the ring simply closes over the gap.',
              'Hence the discipline: mark the engine before stepping aboard. A walk that checks nothing runs forever, exactly as the orphan walk lost everything. The ring’s trap is the endless walk; the line’s trap is the orphaned head.',
            ],
            answer: '(a) The van’s null became the live closing link; walks stop at the engine, never at null. (b) Starts at engine.next, touches all 8 coaches once, ends at the engine. (c) Two re-directions, neighbours re-coupled — and stop-at-the-head keeps the census finite.',
            figures: [
              {
                caption: 'The loop service: the eight coaches and the engine closed into a ring — the van’s coupling (emerald) returning to the engine. The census walk starts at the engine’s first coupling, and stops when it is back at the engine — never at null.',
                svg: ds32CircularPlateSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


const lesson32: Lesson = {
  id: 'ds-pointer-craft',
  number: '3.2',
  title: 'The Pointer Craft: Headers, Traversals, Reversal',
  concepts: [
          'The header node: the engine owns the first coupling, head inserts uniform',
          'The two-pointer discipline: prev and curr, never lose the head',
          'THE REVERSAL: four couplings turned around, one head re-assignment',
          'The doubly linked craft: two couplings per coach, the backward walk',
          'The circular variant: the loop service couples the van back to the engine',
  ],
  objectives: [
          'Insert after the engine with one uniform spelling, and never re-couple the head pointer',
          'Walk the maintenance rake reversal from M1-M2-M3-M4 to M4-M3-M2-M1, hop by hop',
          'Delete a coach with the prev.next = curr.next re-direction on the two-pointer walk',
          'Walk the doubly linked rake backward: seven hops from C8 home to C1',
          'Name the circular variant, with its stop-at-head termination discipline',
  ],
  prerequisites: ['ds-the-linked-idea'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks32a,
    ...blocks32b,
    ...blocks32c,
  ],
}
/* Seat 3.3 — “The Application Census: Polynomials and Sparse Matrices”.
   Part A: the sum-walk builder ds33SumWalkSvg() + the FIRST third of the
   lesson — why the classic pair travels together (sparse in the index),
   the fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² as
   linked coefficient lists, and the sum walk A + B = 6 + 3x + 6x² with
   B’s zero coefficient riding honestly (pins C01–C03, C09). */

/* ------------------------------------------------------------------ */
/* THE SUM WALK — A’s and B’s coefficient nodes walked in parallel,   */
/* the merged list building below (6 + 3x + 6x²), the zero term’s    */
/* ride marked in amber. Pure computed string, DLD slate palette.    */
/* ------------------------------------------------------------------ */
function ds33SumWalkSvg(): string {
  const W = 940
  const H = 404
  const nodeW = 120
  const nodeH = 44
  const coefW = 62
  const xs = [170, 380, 590]
  const rowA = 100
  const rowB = 202
  const rowS = 304
  const midA = rowA + nodeH / 2
  const midB = rowB + nodeH / 2
  const midS = rowS + nodeH / 2

  const node = (
    x: number,
    top: number,
    mid: number,
    coef: string,
    exp: string,
    fill: string,
    stroke: string,
    coefInk: string,
    expInk: string
  ): string =>
    '<rect x="' + x + '" y="' + top + '" width="' + nodeW + '" height="' + nodeH + '" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<line x1="' + (x + coefW) + '" y1="' + top + '" x2="' + (x + coefW) + '" y2="' + (top + nodeH) + '" stroke="' + stroke + '" stroke-width="1"/>' +
    '<text x="' + (x + coefW / 2) + '" y="' + (mid + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + coefInk + '">' + coef + '</text>' +
    '<text x="' + (x + coefW + (nodeW - coefW) / 2) + '" y="' + (mid + 5) + '" text-anchor="middle" font-size="13" fill="' + expInk + '">' + exp + '</text>'

  const hArrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 9) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.6"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 10) + ',' + (y - 4.5) + ' ' + (x2 - 10) + ',' + (y + 4.5) + '" fill="' + color + '"/>'

  const vArrow = (x: number, y1: number, y2: number, color: string): string =>
    '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 10) + '" stroke="' + color + '" stroke-width="1.8"/>' +
    '<polygon points="' + x + ',' + y2 + ' ' + (x - 5.5) + ',' + (y2 - 10) + ' ' + (x + 5.5) + ',' + (y2 - 10) + '" fill="' + color + '"/>'

  const nullMark = (xEnd: number, y: number): string =>
    '<line x1="' + (xEnd + 4) + '" y1="' + y + '" x2="' + (xEnd + 24) + '" y2="' + y + '" stroke="#334155" stroke-width="1.4"/>' +
    '<line x1="' + (xEnd + 32) + '" y1="' + (y - 8) + '" x2="' + (xEnd + 40) + '" y2="' + (y + 8) + '" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="' + (xEnd + 50) + '" y="' + (y + 4) + '" font-size="12" fill="#64748b">null</text>'

  const headPill = (mid: number, color: string): string =>
    '<rect x="40" y="' + (mid - 8) + '" width="56" height="16" rx="8" fill="#e2e8f0" stroke="' + color + '" stroke-width="1"/>' +
    '<text x="68" y="' + (mid + 4) + '" text-anchor="middle" font-size="12" fill="#1e293b">head</text>' +
    hArrow(98, 164, mid, color)

  const coefsA = ['4', '3', '1']
  const coefsB = ['2', '0', '5']
  const coefsS = ['6', '3', '6']
  const exps = ['x⁰', 'x¹', 'x²']

  let rowAparts = headPill(midA, '#2563eb')
  let rowBparts = headPill(midB, '#7c3aed')
  let rowSparts = headPill(midS, '#059669')
  for (let i = 0; i < 3; i++) {
    rowAparts += node(xs[i], rowA, midA, coefsA[i], exps[i], '#e2e8f0', '#2563eb', '#1e293b', '#2563eb')
    if (i === 1) {
      rowBparts += node(xs[i], rowB, midB, coefsB[i], exps[i], '#d97706', '#d97706', '#ffffff', '#ffffff')
    } else {
      rowBparts += node(xs[i], rowB, midB, coefsB[i], exps[i], '#e2e8f0', '#7c3aed', '#1e293b', '#7c3aed')
    }
    rowSparts += node(xs[i], rowS, midS, coefsS[i], exps[i], '#059669', '#059669', '#ffffff', '#ffffff')
    if (i < 2) {
      rowAparts += hArrow(xs[i] + nodeW + 4, xs[i + 1] - 6, midA, '#334155')
      rowBparts += hArrow(xs[i] + nodeW + 4, xs[i + 1] - 6, midB, '#334155')
      rowSparts += hArrow(xs[i] + nodeW + 4, xs[i + 1] - 6, midS, '#334155')
    }
  }

  let emits = ''
  const sums = ['4 + 2 = 6', '3 + 0 = 3', '1 + 5 = 6']
  const emitInk = ['#1e293b', '#d97706', '#1e293b']
  for (let i = 0; i < 3; i++) {
    const cx = xs[i] + nodeW / 2
    const discY = rowB + nodeH + 23
    emits += vArrow(cx, rowB + nodeH, rowS - 1, '#059669')
    emits +=
      '<circle cx="' + cx + '" cy="' + discY + '" r="9" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (discY + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>' +
      '<text x="' + (cx + 14) + '" y="' + (discY + 4) + '" font-size="12" font-weight="700" fill="' + emitInk[i] + '">' + sums[i] + '</text>'
  }

  const badge = 'the zero rides: 3 + 0 = 3'
  const bw = Math.round(badge.length * 6.6) + 26
  const bx = Math.round(xs[1] + nodeW / 2 - bw / 2)
  const zeroBadge =
    '<rect x="' + bx + '" y="158" width="' + bw + '" height="16" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1"/>' +
    '<text x="' + (xs[1] + nodeW / 2) + '" y="170" text-anchor="middle" font-size="12" fill="#d97706">' + badge + '</text>'

  const rowLabels =
    '<text x="40" y="84" font-size="13" font-weight="700" fill="#1e293b">A(x) = 4 + 3x + x²</text>' +
    '<text x="40" y="186" font-size="13" font-weight="700" fill="#1e293b">B(x) = 2 + 0x + 5x²</text>' +
    '<text x="40" y="288" font-size="13" font-weight="700" fill="#1e293b">A + B = 6 + 3x + 6x²</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The sum walk: A equals four plus three x plus x squared, stored as three term nodes with coefficients four, three, one at exponents zero, one, two; B equals two plus zero x plus five x squared, stored as three term nodes with its middle zero node marked amber. Step one adds four plus two to get six; step two adds three plus zero to get three, the zero riding honestly; step three adds one plus five to get six. The merged list below reads six plus three x plus six x squared." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The sum walk — two coefficient lists walked once in parallel</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">Each column pairs equal exponents: the coefficients add, and the merged list builds underneath as 6 + 3x + 6x².</text>' +
    rowLabels +
    rowAparts +
    nullMark(xs[2] + nodeW, midA) +
    rowBparts +
    zeroBadge +
    nullMark(xs[2] + nodeW, midB) +
    emits +
    rowSparts +
    nullMark(xs[2] + nodeW, midS) +
    '<text x="40" y="370" font-size="12" fill="#334155">The merge is the two-pointer discipline of lesson 3.2: currA and currB compare exponents; equal exponents add coefficients and advance both cursors.</text>' +
    '<text x="40" y="390" font-size="12" fill="#64748b">Both lists are walked once — the sum walk is O(n + m), the traversal honesty of the chapter; each appended node re-couples the tail in O(1), never a shift.</text>' +
    '</svg>'
  )
}

export const blocks33a: Block[] = [
  { kind: 'heading', text: 'Why this pair: the index is mostly empty' },

  {
    kind: 'para',
    text: 'Chapter 3 has built its machine in two steps. Lesson 3.1 gave the idea. A coach carries its berths — the data — and one coupling to the next coach. The eight-coach rake is a singly linked list. The engine owns the head. The guard van’s back coupling ends in null. Lesson 3.2 gave the craft: the header node that makes head insertions uniform, the two-pointer discipline of prev and curr, and the reversal that turned four couplings and moved no coach. So the cost table’s second column now stands priced. Insert costs $O(1)$ at a known node. Access costs $O(n)$ along the couplings. But a machine needs work. It needs jobs that justify the couplings. This lesson runs the **application census** — the closing survey that supplies those jobs. It prices the two applications that made the linked list a classic in the first place. By the end, you will have walked both jobs yourself.',
  },

  {
    kind: 'para',
    text: 'The two applications are **polynomial arithmetic** and **sparse matrices**. At first glance they look unrelated. One does algebra: it adds and multiplies rules about fares. The other stores bookings: it keeps a reservation grid in memory. Can you guess what they share? The classic register that carried them — the one this census continues — always presented them as a pair anyway. That pairing is honest, because the two share the one property that decides their storage. A polynomial touches only the exponents where it actually has terms. Most exponents are absent. A reservation grid in the off-season holds bookings in only a few of its cells. Most cells sit empty. That is a lot of paying for nothing. Look at the two together. In both, the index — the exponent, the cell — is mostly vacancy.',
  },

  {
    kind: 'para',
    text: 'That property needs a name, because the whole lesson turns on it. A structure’s data is **sparse in the index** when the set of positions that carry data is small beside the set of positions the structure could address. Picture a thali plate with many little bowls. Food sits in only a few of them. The rest stay empty. That is sparseness. For a polynomial, the addressable positions are the exponents from zero up to the degree, and the carrying positions are the nonzero terms. For a grid, the addressable positions are the cells, and the carrying positions are the bookings. Sparseness is a fact about the data, not about the structure. But it is the fact that makes one structure the economical choice and the other a bill for vacancy. The linked list sells sparseness. One node per term that exists. One node per booking that was made. Nothing at all is paid for the absent.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'application census', def: 'The closing survey of chapter 3 — the two classic jobs (polynomial arithmetic and sparse matrices) on which the linked list’s trade is priced. Think of it as the last station stop, where the machine is finally handed real work.' },
      { term: 'sparse in the index', def: 'Carrying data in only a small fraction of the addressable positions — most exponents absent, most cells empty. The thali plate with food in only a few of its bowls.' },
      { term: 'polynomial', def: 'A sum of terms $c \\cdot x^e$ — a coefficient times a power of the variable $x$; the fare rules of this lesson are polynomials in the zone count. In plain words: a rule built by adding pieces, each piece sized by a power of $x$.' },
      { term: 'coefficient', def: 'The multiplier of a term — the 4 in $4x^0$, the 5 in $5x^2$.' },
      { term: 'exponent', def: 'The power of $x$ a term carries — the term’s address, and the sort key of the coefficient list.' },
      { term: 'degree', def: 'The highest exponent with a nonzero coefficient — both fare rules are degree 2.' },
      { term: 'term node', def: 'A list node whose data fields are the coefficient and the exponent, plus the coupling to the next term. Two name tags — how much, which power — and one coupling.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The classic pair — why these two travel together',
    text: 'Polynomial arithmetic and sparse matrices ride together in every register of this subject. Why? Both are sparse in the index. The array must pay for every position up to its highest address. Zeros and empty berths cost exactly what terms and bookings cost. The linked list pays only for nodes that exist. That is the sale. The price is the one lesson 3.1 priced honestly: on couplings there is no arithmetic — no computed address, no binary search — so every question becomes a walk. Sparseness is what the linked list sells. The walk is what it charges. The rest of this lesson is that invoice. It is itemised on the valley’s own algebra and the valley’s own grid, and every line of it you can check by hand.',
  },

  {
    kind: 'para',
    text: 'The census runs three witnesses, all on the Amba Valley Railway the chapter has ridden from the start. First, the fare polynomials: two degree-2 rules stored as linked coefficient lists, added by a merge walk and multiplied by a cross-census. Second, the off-season reservation grid — the 8 × 72 grid chapter 2 poured as a dense two-dimensional array, now nearly empty. Count it: 576 cells, 26 bookings. Third, the winter timetable, a 7 days × 6 slots matrix of 42 cells holding 9 services. Behind all three stands the same question chapter 2 asked of the berth slab. Which structure does this job deserve, and at what price? By the end of the lesson both columns of the cost table will have worked a full shift in algebraic dress.',
  },

  { kind: 'heading', text: 'The fare rules as coefficient lists' },

  {
    kind: 'para',
    text: 'The valley’s fare desk prices its season rules as polynomials. The variable $x$ counts zones — the distance bands a journey crosses. A rule’s coefficients say what each band contributes to the fare. The standard rule reads $A(x) = 4 + 3x + x^2$. In words: four units of base fare, three per zone, and a quadratic premium that grows with the square of the zone count. The monsoon express carries a surcharge rule, $B(x) = 2 + 0x + 5x^2$. That is a two-unit base, and no per-zone component at all — the desk writes the term honestly as $0x$ rather than hiding it — plus five units per zone squared. Both rules are degree 2. Both are small enough that every arithmetic step of this lesson stays visible by hand.',
  },

  {
    kind: 'para',
    text: 'Stored as a linked list, a polynomial becomes a **coefficient list**: one node per term, in ascending powers. Each node carries two data fields — the coefficient and the exponent — and one coupling to the next term. A’s list walks $(4, x^0) \\to (3, x^1) \\to (1, x^2) \\to \\text{null}$. B’s walks $(2, x^0) \\to (0, x^1) \\to (5, x^2) \\to \\text{null}$. The ascending order is not decoration. It is the discipline that makes the arithmetic possible. A coefficient list in ascending powers is a sorted list — its exponents are its sort keys. Two sorted lists can be walked in parallel, smaller key against smaller key, until both are exhausted. The merge walk below is exactly that walk. It is the same interleaving craft the register has always reached for.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The term node',
    text: 'A polynomial’s list node carries two data fields and one coupling: the coefficient (the multiplier — 4, 3, 1 down A’s list), the exponent (the power of $x$ — 0, 1, 2 in ascending order), and next, the coupling to the term with the next-higher exponent. The exponent is the node’s sort key, and the ascending order makes the whole list a sorted list. In five-year-old words: it is the same little coach from lessons 3.1 and 3.2, pulling new cargo. The two data fields are two name tags — how much, and which power. The coupling still just points at the next coach. The coupling discipline does not change because the cargo did.',
  },

  {
    kind: 'para',
    text: 'There is an alternative representation: the array list of chapter 2. For polynomials it has an elegant name — **exponent as index**. Declare an array of coefficients. Cell $k$ holds the coefficient of $x^k$. The exponent names the address, exactly as the berth number named the berth. A’s coefficients ride $[4, 3, 1]$. B’s ride $[2, 0, 5]$. The read is the computed stride of chapter 2 — one multiplication, one addition, one read, $O(1)$. And B’s zero term pays for its cell like any other term. The array’s honesty is the same as it was on the berth slab. Every position up to the degree is paid for, carrying or not. So the price of a degree-$d$ rule is $d + 1$ cells, whether it has many terms or few.',
  },

  {
    kind: 'table',
    caption: 'The fare polynomials as coefficient lists — one node per term, ascending powers; B’s zero term rides in the middle.',
    head: ['Exponent', 'A(x) = 4 + 3x + x²', 'B(x) = 2 + 0x + 5x²', 'The stored nodes'],
    rows: [
      ['x⁰ — the constant', '4', '2', 'A: (4, x⁰) · B: (2, x⁰)'],
      ['x¹', '3', '0 — the honest zero', 'A: (3, x¹) · B: (0, x¹)'],
      ['x² — the degree', '1', '5', 'A: (1, x²) · B: (5, x²)'],
    ],
  },

  {
    kind: 'para',
    text: 'For degree-2 rules the array is three cells — nothing to rescue there. The linked representation earns its keep in the classic case the register always reaches for: a rule whose exponents are far apart. A handful of nonzero terms, scattered up a high degree. Picture the gaps between them. An array list pays for every exponent from zero to the degree. The gaps are billed like the terms. A coefficient list pays one node per term the rule actually has. The gaps ride free. That asymmetry is the census’s first verdict. It is worth fixing now, because it is not a verdict against arrays. The applications are about matching the structure to the shape of the data. Sparse in the index buys the list. Dense in the index keeps the array. And a degree-2 rule with no gaps has bought nothing by going linked — except the walk.',
  },

  { kind: 'heading', text: 'The two walks: add by merge, multiply by cross-census' },

  {
    kind: 'para',
    text: 'Addition is the gentler of the two walks, so it goes first. To add two polynomials is to match equal exponents and add their coefficients. Every other term crosses unchanged. With both lists stored in ascending powers, that matching is a merge: two sorted lists walked in parallel, each exactly once. Think of two tea-stall queues side by side. Each steps forward in turn. Two cursors stand at the two heads — currA and currB, the two-pointer discipline of lesson 3.2 in algebraic dress. They compare exponents. Equal exponents emit a summed node and advance both cursors. The smaller exponent emits its term alone and advances only its own cursor. When one list runs out, the survivor’s remaining terms cross whole — already sorted, already ascending. That is the whole trick. Really.',
  },

  {
    kind: 'derivation',
    title: 'The sum walk, exponent by exponent',
    statement: 'Add A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² by walking both coefficient lists once, in ascending powers.',
    steps: [
      {
        label: 'The constants meet',
        formula: '4 + 2 = 6 \\;\\text{at}\\; x^0',
        explanation: 'Both cursors open at the exponent 0. Equal exponents add their coefficients. The merged list’s first node carries 6 at x⁰.',
      },
      {
        label: 'The x terms meet',
        formula: '3 + 0 = 3 \\;\\text{at}\\; x^1',
        explanation: 'The cursors advance to the exponent 1. A carries 3. B carries its honest zero. The zero rides: the merged node carries 3 at x¹, and the walk skips no node.',
      },
      {
        label: 'The x² terms meet',
        formula: '1 + 5 = 6 \\;\\text{at}\\; x^2',
        explanation: 'At the exponent 2 the two tail nodes meet. 1 + 5 = 6. That is the merged list’s own tail node, born at x².',
      },
      {
        label: 'Both lists exhausted',
        formula: 'S = 6 + 3x + 6x^2',
        explanation: 'Both cursors reach null together. There is no survivor list to splice, because the two rules share the same degree. The merged list is complete: three nodes, one pass.',
      },
    ],
    result: 'A(x) + B(x) = 6 + 3x + 6x² — the sum walk emits one node per exponent, the zero coefficient riding honestly in the middle.',
  },

  {
    kind: 'equation',
    latex: 'A(x) + B(x) = (4 + 3x + x^2) + (2 + 0x + 5x^2) = 6 + 3x + 6x^2',
    note: 'Term by term: 4 + 2 = 6 at the constant, 3 + 0 = 3 at $x$, 1 + 5 = 6 at $x^2$ — the merged coefficient list [6, 3, 6] in ascending powers.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the sum on the fare rules',
    steps: [
      'Take both lists at their heads. currA stands on A’s node $(4, x^0)$; currB stands on B’s node $(2, x^0)$. The exponents are equal, so the merge opens by adding: $4 + 2 = 6$, the first node of the sum.',
      'So, both cursors advance. currA reaches $(3, x^1)$; currB reaches $(0, x^1)$. Equal exponents again, and the addition is $3 + 0 = 3$: B’s zero contributes nothing, but its node is still met, and the sum’s x-node carries 3.',
      'Now, the last hop. currA stands on $(1, x^2)$; currB stands on $(5, x^2)$. And $1 + 5 = 6$ — the tail node of the sum, born at the same step.',
      'Check the termination. Both cursors stand at null after the third emission. There is no survivor to splice, because both rules are degree 2.',
      'Hence the merged list reads $(6, x^0) \\to (3, x^1) \\to (6, x^2) \\to \\text{null}$ — the sum $6 + 3x + 6x^2$, built in one pass: three node births, and never a shift.',
    ],
    answer: 'A(x) + B(x) = 6 + 3x + 6x² — the merged coefficient list [6, 3, 6].',
  },

  {
    kind: 'figure',
    caption: 'The sum walk: A’s and B’s term nodes walked once in parallel, column by column — 4 + 2 = 6, then 3 + 0 = 3 with B’s zero riding (the amber node), then 1 + 5 = 6 — and the merged list building underneath as 6 + 3x + 6x².',
    svg: ds33SumWalkSvg(),
  },

  {
    kind: 'para',
    text: 'One line of the walk deserves a second look, because it is the line examinations love. When the cursors met at the exponent 1, B’s node carried 0. That is a term that contributes nothing — to any sum, any pile, any value the rule ever takes. The walk did not skip it. The merged node carries $3 + 0 = 3$. The zero rode honestly through the merge, one more coefficient to add, and the sum’s x-node was born exactly as its neighbours were. This is a design decision wearing arithmetic’s clothes. The walk could drop zero-coefficient nodes as it emits them. Or the stored list could refuse to hold them at all. Both designs are honest, and both land the same answers. The lesson returns to that census when the timetable witness opens. For now the law is simply: the merge adds whatever it meets.',
  },

  {
    kind: 'algorithm',
    title: 'The merge sum — two sorted lists, one pass',
    lines: [
      { code: 'MERGE-SUM(A, B)', note: 'Both lists are stored in ascending powers; S starts empty behind a header node.' },
      { code: '1  guard ← S.header;  currA ← A.head;  currB ← B.head', note: 'The header node of lesson 3.2 keeps appends uniform — the head pointer itself is never re-coupled.' },
      { code: '2  while currA ≠ null and currB ≠ null', note: 'The walk runs while both cursors still hold a term node.' },
      { code: '3      if currA.exp = currB.exp', note: 'Equal exponents: the coefficients meet.' },
      { code: '4          append(S, currA.coef + currB.coef, currA.exp)', note: 'The sum node is born — a zero coefficient rides honestly — and both cursors advance.' },
      { code: '5      else if currA.exp < currB.exp', note: 'A’s exponent is smaller: A’s term has no partner here.' },
      { code: '6          append(S, currA.coef, currA.exp);  currA ← currA.next', note: 'Copy A’s term across and advance A alone.' },
      { code: '7      else append(S, currB.coef, currB.exp);  currB ← currB.next', note: 'The mirror branch: B’s smaller term crosses alone.' },
      { code: '8  splice the survivor list onto S’s tail', note: 'When one cursor hits null, the other list’s remaining terms ride across whole — already sorted, already ascending.' },
      { code: '9  return S', note: 'The merged list: one pass over each input, every append a re-coupling at the tail.' },
    ],
    note: 'Both lists are walked once — the merge is O(n + m), the traversal honesty of lesson 3.2 in algebraic dress; the append at the tail is the O(1) insert witness of lesson 3.1.',
  },

  {
    kind: 'list',
    items: [
      'Equal exponents — add the coefficients, emit one node, advance both cursors (the 4 + 2 = 6 and 1 + 5 = 6 columns of the figure).',
      'A’s exponent smaller — A’s term has no partner yet: emit it alone, advance A only (the branch the stored list of section 5 will exercise).',
      'B’s exponent smaller — the mirror: emit B’s term alone, advance B only; the walk never re-visits a node it has passed.',
    ],
  },

  {
    kind: 'para',
    text: 'Read the walk as the craft of lesson 3.2 doing algebra — because that is all it is. The header node keeps the appends uniform. A new node is always coupled after the tail, never into the head pointer. So no special first case exists anywhere in the loop. The append itself is the insert witness of lesson 3.1. It is one re-coupling at a known node, $O(1)$ — against the 67 shifts a berth-slab insert would have paid for the same structural change. The comparison of exponents is the two-pointer discipline: the guard’s hand on the coach behind and the coach at hand, reborn as currA and currB comparing sort keys. Nothing new is being invented in this section. The census’s first witness is simply the chapter’s existing machine, handed cargo that fits it. Do you see the old craft inside it? Every piece is a lesson you already own.',
  },

  {
    kind: 'para',
    text: 'The cost is the traversal honesty of lesson 3.2 in a new uniform. The merge walks each list exactly once — A’s three nodes, then B’s three. So the sum of two rules with $n$ and $m$ terms costs $O(n + m)$: linear in the terms that exist, never in the exponents that do not. That last clause is the sparse sale again, now on the write side. An array-list addition, by contrast, must touch every cell up to the higher degree. The zeros are added like anyone else, at the array’s own price. A rule with far-flung exponents pays for its gaps on every single addition. The walk is the linked list’s bill. The vacancy is its discount.',
  },
]

/* Seat 3.3 — “The Application Census: Polynomials and Sparse Matrices”.
   Part B: the sparse-grid builder ds33SparseGridSvg() + the MIDDLE third
   of the lesson — the product walk A × B = 8 + 6x + 22x² + 15x³ + 5x⁴
   (3 × 3 = 9 term-products, the x² pile 20 + 2 = 22) and the off-season
   sparse witness 576 vs 26 × 3 = 78 (498 saved), the density law with
   its one-third break-even at 192 (pins C03–C06, C09). */

/* ------------------------------------------------------------------ */
/* THE SPARSE GRID — the 8 × 72 = 576-cell reservation grid drawn as   */
/* one slab, the 26 bookings lit, and beneath it the storage census    */
/* panel: dense 576 cells against the sparse triples’ 26 × 3 = 78,   */
/* the 498-cell saving, the one-third line at 192.                     */
/* ------------------------------------------------------------------ */
function ds33SparseGridSvg(): string {
  const W = 940
  const H = 430
  const gx = 88
  const gy = 64
  const cw = 9
  const ch = 17
  const coaches = 8
  const berths = 72
  const gridW = berths * cw
  const gridH = coaches * ch

  // The 26 bookings of the off-season, (coach, berth) pairs.
  const booked: [number, number][] = [
    [1, 5], [1, 14], [1, 23], [1, 41], [1, 58], [1, 66],
    [2, 9], [2, 27], [2, 44], [2, 63],
    [3, 3], [3, 31], [3, 52],
    [4, 18], [4, 37], [4, 60],
    [5, 11], [5, 48], [5, 70],
    [6, 6], [6, 25], [6, 55],
    [7, 21], [7, 49],
    [8, 15], [8, 68],
  ]

  let slab =
    '<rect x="' + gx + '" y="' + gy + '" width="' + gridW + '" height="' + gridH + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  for (let c = 1; c < coaches; c++) {
    const y = gy + c * ch
    slab += '<line x1="' + gx + '" y1="' + y + '" x2="' + (gx + gridW) + '" y2="' + y + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  for (let k = 1; k <= 5; k++) {
    const x = gx + 12 * k * cw
    slab += '<line x1="' + x + '" y1="' + gy + '" x2="' + x + '" y2="' + (gy + gridH) + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  for (const [c, b] of booked) {
    const x = gx + (b - 1) * cw
    const y = gy + (c - 1) * ch
    slab += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#059669" stroke="#059669" stroke-width="1"/>'
  }

  let rowLabels = ''
  for (let c = 1; c <= coaches; c++) {
    rowLabels +=
      '<text x="80" y="' + (gy + (c - 1) * ch + ch / 2 + 4) + '" text-anchor="end" font-size="12" fill="#64748b">C' + c + '</text>'
  }

  let ticks = ''
  for (const b of [1, 18, 36, 54, 72]) {
    const cx = gx + (b - 1) * cw + cw / 2
    ticks +=
      '<line x1="' + cx + '" y1="' + (gy + gridH) + '" x2="' + cx + '" y2="' + (gy + gridH + 8) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (gy + gridH + 22) + '" text-anchor="middle" font-size="12" fill="#64748b">' + b + '</text>'
  }

  // Census bars: 576 cells → 520 px, so 78 cells → 70 px.
  const barFull = 520
  const barSparse = Math.round((78 / 576) * barFull)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The off-season reservation grid: eight coaches by seventy-two berths, five hundred seventy-six cells drawn as one slab, with twenty-six booking cells lit in emerald. Beneath it the storage census: the dense two-dimensional array pays five hundred seventy-six cells; the sparse triple list pays twenty-six bookings times three cells, seventy-eight cells; the saving is four hundred ninety-eight cells. The density is twenty-six over five hundred seventy-six, about four point five percent, and the break-even line sits at one hundred ninety-two entries." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The off-season reservation grid — 576 cells, 26 bookings</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">8 coaches × 72 berths; the lit cells are the season’s 26 bookings — the rest of the index is vacancy.</text>' +
    slab + rowLabels + ticks +
    '<text x="40" y="262" font-size="13" font-weight="700" fill="#1e293b">The storage census</text>' +
    '<text x="40" y="290" font-size="12" fill="#1e293b">dense 2-D array — every berth a cell, booked or not</text>' +
    '<rect x="40" y="298" width="' + barFull + '" height="20" fill="#334155"/>' +
    '<text x="52" y="312" font-size="12" font-weight="700" fill="#ffffff">576 cells</text>' +
    '<text x="40" y="342" font-size="12" fill="#1e293b">sparse triple list — 26 bookings × 3 cells = 78</text>' +
    '<rect x="40" y="350" width="' + barSparse + '" height="20" fill="#059669"/>' +
    '<text x="46" y="364" font-size="12" font-weight="700" fill="#ffffff">78 cells</text>' +
    '<text x="122" y="364" font-size="12" fill="#1e293b">one triple per booking — (coach, berth, PNR)</text>' +
    '<text x="40" y="396" font-size="12" font-weight="700" fill="#1e293b">the saving: 576 − 78 = 498 cells — the vacancy never billed</text>' +
    '<text x="40" y="416" font-size="12" fill="#64748b">the density law: 26/576 ≈ 4.5 percent; the break-even line sits at 192 entries (576/3).</text>' +
    '</svg>'
  )
}

export const blocks33b: Block[] = [
  {
    kind: 'para',
    text: 'Multiplication refuses the merge’s discipline, and the refusal is instructive. When two rules multiply, every term of A meets every term of B. There is no matching of equal exponents. Why not? Because the product’s exponents are not known until the arithmetic makes them. Hence the **cross-census**: for each term node of A, walk the whole of B’s list. At each meeting, multiply the coefficients and add the exponents. A’s 3 nodes against B’s 3 nodes give $3 \\times 3 = 9$ term-products. Each product lands on the exponent $a + b$, where $a$ and $b$ were the meeting exponents. And different meetings can land on the same exponent. So the walk’s second half is collection: the pile. Keep that word — the pile. The rest of this section is its story.',
  },

  {
    kind: 'para',
    text: 'Walk it on the fare rules, term by term. A’s constant 4 pairs with each of B’s terms: $4 \\times 2 = 8$ at $x^0$, $4 \\times 0 = 0$ at $x^1$, and $4 \\times 5 = 20$ at $x^2$. A’s 3 pairs next: $3 \\times 2 = 6$ at $x^1$, $3 \\times 0 = 0$ at $x^2$, and $3 \\times 5 = 15$ at $x^3$. A’s 1 completes the cross: $1 \\times 2 = 2$ at $x^2$, $1 \\times 0 = 0$ at $x^3$, and $1 \\times 5 = 5$ at $x^4$. Count them: nine term-products. And the pile is already visible — the exponent 2 was reached three separate times, by 20, by 0 and by 2. Only the honest addition $20 + 2 = 22$ makes the product a product.',
  },

  {
    kind: 'derivation',
    title: 'The product walk, collected by exponent',
    statement: 'Multiply A(x) = 4 + 3x + x² by B(x) = 2 + 0x + 5x² by the cross-walk — 9 term-products — and collect the piles by exponent.',
    steps: [
      {
        label: 'Pair the constants',
        formula: '4 \\times 2 = 8 \\;\\text{at}\\; x^0',
        explanation: 'The outer term (4, x⁰) meets B’s (2, x⁰). Coefficients multiply; exponents add. This is the product’s only landing on x⁰, so it stands alone.',
      },
      {
        label: 'The x pile',
        formula: '6 + 0 = 6 \\;\\text{at}\\; x^1',
        explanation: 'The exponent 1 is reached twice: 4 × 0 from the constants-x meeting, and 3 × 2 from the x-constants meeting. The zero contributes nothing. The pile keeps 6.',
      },
      {
        label: 'The x² pile',
        formula: '20 + 2 = 22 \\;\\text{at}\\; x^2',
        explanation: 'Three landings: 4 × 5 = 20, 3 × 0 = 0 and 1 × 2 = 2. The pile collects the nonzeros — 20 + 2 = 22. That is the whole walk’s lesson in one line.',
      },
      {
        label: 'The x³ pile',
        formula: '15 + 0 = 15 \\;\\text{at}\\; x^3',
        explanation: '3 × 5 = 15 and 1 × 0 = 0. Another zero to absorb, another single nonzero standing after the collection.',
      },
      {
        label: 'The x⁴ term',
        formula: '1 \\times 5 = 5 \\;\\text{at}\\; x^4',
        explanation: 'The two tail terms meet, and the highest exponents add to 4. The product’s degree is the sum of the rules’ degrees — a degree-4 rule.',
      },
    ],
    result: 'A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — nine term-products, three of the five exponents fed by piles, the x² pile the walk’s named witness.',
  },

  {
    kind: 'table',
    caption: 'The cross-census table — every term of A against every term of B: 3 × 3 = 9 term-products, coefficients multiplied, exponents added.',
    head: ['A’s term', '× 2 (at x⁰)', '× 0 (at x¹)', '× 5 (at x²)'],
    rows: [
      ['4 (at x⁰)', '8 · x⁰', '0 · x¹', '20 · x²'],
      ['3 (at x¹)', '6 · x¹', '0 · x²', '15 · x³'],
      ['1 (at x²)', '2 · x²', '0 · x³', '5 · x⁴'],
    ],
  },

  {
    kind: 'equation',
    latex: 'A(x) \\times B(x) = 8 + 6x + 22x^2 + 15x^3 + 5x^4',
    note: 'The collected product in ascending powers — the two degree-2 rules compose into a degree-4 rule; the x² pile is 20 + 2 = 22, the zeros absorbed.',
  },

  {
    kind: 'algorithm',
    title: 'The cross-walk product — every term against every term',
    lines: [
      { code: 'CROSS-PRODUCT(A, B)', note: 'P starts empty; its exponents will arrive out of order.' },
      { code: '1  P ← empty list behind a header node', note: 'The product list is born unordered — the pile must be collected before the walk ends.' },
      { code: '2  for each node a of A, head to tail', note: 'The outer walk: 3 nodes of A for the fare rules.' },
      { code: '3      for each node b of B, head to tail', note: 'The inner walk: 3 nodes of B, restarted for every outer node — 3 × 3 = 9 pairings.' },
      { code: '4          ACCUMULATE(P, a.coef × b.coef, a.exp + b.exp)', note: 'Coefficients multiply, exponents add; ACCUMULATE inserts at the exponent’s place or adds into the node already there — the insert-in-order walk of section 5.' },
      { code: '5  return P', note: 'The collected product, ascending after the accumulation.' },
    ],
    note: 'The inner list is walked once per outer node — 9 pairings for the 3 × 3 fare rules; the product census is O(n · m), the one quadratic bill this chapter prices, and it is named honestly rather than hidden.',
  },

  {
    kind: 'para',
    text: 'The pile is the point of the product walk, and it deserves a paragraph of its own. Picture nine paper slips, each landing in a bowl marked with its exponent. A walk that merely concatenated its nine term-products would not have multiplied the rules. It would have mislaid the algebra, because two of the landings on the exponent 2 carry real weight and must meet. The collecting step is the **insert-in-order** walk: insert the product at its exponent’s place, or add into the node already standing there. The new term walks the list until its exponent’s place is found. Then it splices with two re-couplings. This is where the linked list’s $O(1)$ insert earns algebraic rent. A landing on an existing pile re-couples one node and shifts nothing. The array’s version of the same collection ripples — every cell behind the index steps aside, chapter 2’s 67-shift lesson in a new uniform. Accumulation, not concatenation, is what makes the cross-walk a multiplication.',
  },

  {
    kind: 'para',
    text: 'The cost census of the cross-walk: the inner list is walked once per outer node. For the fare rules that is $3 \\times 3 = 9$ pairings. For rules with $n$ and $m$ terms it is $n \\times m$ — the product census is $O(n \\cdot m)$, the one quadratic bill this chapter has priced, and it is named honestly rather than hidden. But notice what the bill is quadratic *in*: terms, not exponents. Two sparse rules of high degree but few terms multiply in a handful of pairings. The gaps between exponents are never visited, because no node lives there. The sparse sale has now appeared on both sides of the ledger. The sum walk billed the terms that exist. The product walk multiplies them.',
  },

  {
    kind: 'para',
    text: 'One more census before the algebra closes: the degree. The highest exponents add. Degree 2 times degree 2 is degree $2 + 2 = 4$. So the product’s list carries 5 nodes for the fare rules, and its array twin would pay 5 cells — one per exponent from 0 through 4. The pattern holds generally: degree $d_1$ times degree $d_2$ is degree $d_1 + d_2$. The array bill grows with the degrees even when the term counts stay small. Two rules of a handful of terms each can force an array to pay for every vacated exponent between the real ones. The coefficient list pays for the real terms alone. That is the census’s arithmetic in miniature. And it is exactly the shape of the next witness, where the vacancy stops being a metaphor.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The pile is the point',
    text: 'A product walk that merely concatenated its term-products would mislay the algebra. Two of the landings on the exponent 2 carry real weight — 20 from 4 × 5 and 2 from 1 × 2. The rules are only multiplied when they meet and add, 20 + 2 = 22. The census names this the accumulation step. It is where the linked list’s O(1) insert pays algebraic rent: a landing on an existing pile is one splice and two re-couplings, and nothing shifts. Three of the nine pairings land on B’s 0x column and contribute nothing. The zeros are absorbed for free, and a stored list may refuse them nodes entirely.',
  },

  { kind: 'heading', text: 'The sparse witness: the off-season grid' },

  {
    kind: 'para',
    text: 'The monsoon has emptied the valley’s trains, and the reservation system shows it. Picture the platform after the rain: coaches, berths, and almost nobody aboard. The system still holds the whole rake in its grid: 8 coaches, 72 berths each, $8 \\times 72 = 576$ cells. It is the same grid chapter 2 poured as a dense two-dimensional array and walked with its address arithmetic. Now the off-season census: the entire rake holds 26 bookings. Five hundred seventy-six cells; twenty-six of them carrying a passenger. The index is better than 95 percent vacancy — 26 bookings in 576 cells is about 4.5 percent density. And that is the classic pair’s second half arriving on the same platform: sparse in the index, this time with a reservation ledger to prove it.',
  },

  {
    kind: 'para',
    text: 'Price the two storages. **Dense storage** is the 2-D array. All 576 cells are paid for. Every berth is a cell, whether booked or empty. Chapter 2’s row-major arithmetic reaches any cell in one stride — $O(1)$ access, the array’s standing sale. **Sparse storage** refuses to pay for vacancy. It keeps a list of booking records, one node per booking actually made. Each node is a **triple** — (coach, berth, PNR). The coach and the berth name where the booking lives. The PNR — the Passenger Name Record reference, the booking’s identity since chapter 1 — names who. Three little labels, one booking. Twenty-six bookings at 3 cells each: $26 \\times 3 = 78$ cells. Against the dense grid’s 576, the sparse list saves $576 - 78 = 498$ cells. That is the census’s headline number. It is the reason the sparse matrix is an application of the linked list at all.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'dense storage', def: 'A two-dimensional array holding every cell — booked or empty; 576 cells for the valley grid, any cell reached by one computed stride. Every berth is paid for, filled or not.' },
      { term: 'sparse matrix', def: 'A matrix whose entries are mostly zero — stored as a list of records holding only the nonzero entries; the off-season grid is the valley’s witness. Mostly zeros, so only the real entries need storing.' },
      { term: 'triple', def: 'The sparse record — (coach, berth, PNR): where the booking lives and who holds it; 3 cells each in the census. Three little labels: which coach, which berth, whose ticket.' },
      { term: 'PNR', def: 'The Passenger Name Record reference — the booking’s identity, the third field of the valley’s triple.' },
      { term: 'density', def: 'The fraction of cells carrying data — 26 bookings in 576 cells is about 4.5 percent for the off-season grid. How full the index is.' },
      { term: 'break-even line', def: 'The entry count at which sparse storage’s bill ties the dense grid’s — 192 bookings for the 576-cell grid, one third of the cells. Cross it, and the full grid becomes the cheaper store.' },
      { term: 'cross-walk', def: 'The product walk’s pairing of every term of A with every term of B — 3 × 3 = 9 term-products for the fare rules.' },
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the sparse census',
    steps: [
      'Take the grid exactly as poured: $8 \\times 72 = 576$ cells, one cell per berth. And take the season’s ledger: 26 bookings, scattered across the rake.',
      'So, the dense bill is fixed before the season even opens. The 2-D array pays 576 cells. The 550 empty berths cost exactly what the 26 booked ones cost — vacancy is billed like cargo.',
      'Now, the sparse bill. Each booking becomes one triple (coach, berth, PNR) — 3 cells of record. So the whole season costs $26 \\times 3 = 78$ cells, and no cell is paid for a berth nobody booked.',
      'Check the saving and the density together. $576 - 78 = 498$ cells saved, at a density of $26/576 \\approx 4.5$ percent of the cells carrying data.',
      'Hence the census verdict: at 4.5 percent density the sparse list pays 78 against the grid’s 576. The second witness of the classic pair is priced, and the discount is enormous precisely because the vacancy is.',
    ],
    answer: 'Dense 576 cells; sparse 26 × 3 = 78 cells; the saving 576 − 78 = 498, at 4.5 percent density.',
  },

  {
    kind: 'figure',
    caption: 'The off-season grid: the 8 × 72 = 576 cells drawn as one slab with the 26 bookings lit, and the storage census beneath — dense 576 cells against the sparse triples’ 26 × 3 = 78, the 498-cell saving, and the break-even line at 192 entries.',
    svg: ds33SparseGridSvg(),
  },

  {
    kind: 'table',
    caption: 'The off-season storage census — the dense grid’s fixed bill against the sparse triple list’s per-booking bill.',
    head: ['Storage', 'Cells paid', 'What is paid for'],
    rows: [
      ['Dense 2-D array', '576', 'Every berth — the 26 booked and the 550 empty alike'],
      ['Sparse triple list', '78 (26 × 3)', 'One (coach, berth, PNR) triple per booking made'],
      ['The saving', '498', '576 − 78 — the vacancy never billed'],
    ],
  },

  {
    kind: 'para',
    text: 'What does the triple buy, and what does it charge? The dense grid answers “who holds berth 37 of coach C4?” in one stride. That is the address arithmetic of chapter 2, $O(1)$ — the array’s sale, and no list can match it. The triple list answers the reverse question better. “Which berths does this PNR hold?” is one walk down the booking list, meeting every matching record on the way. The grid would sweep all 576 cells hunting the name. And the seasonal question — “how many bookings this week?” — is the stored list’s length. One number, ready at once. The grid cannot quote it without a full census of its own cells. Each structure answers its own questions cheaply. The census’s job is to know which questions the season will actually ask.',
  },

  {
    kind: 'derivation',
    title: 'The break-even derivation — where the triple list ties the grid',
    statement: 'For the 576-cell reservation grid, find the booking count at which the sparse triple list stops being the cheaper storage.',
    steps: [
      {
        label: 'The sparse bill',
        formula: '3t \\;\\text{cells for } t \\;\\text{bookings}',
        explanation: 'Each booking pays one triple — 3 cells. So $t$ bookings pay $3t$ cells. The bill grows with the season, one cell of it per field.',
      },
      {
        label: 'The dense bill',
        formula: '576 \\;\\text{cells, always}',
        explanation: 'The grid’s price is fixed at $8 \\times 72 = 576$, whether the season is empty or sold out. That is the array’s standing honesty: capacity paid in advance.',
      },
      {
        label: 'The tie',
        formula: '3t = 576',
        explanation: 'The sparse list is cheaper while $3t < 576$. The two bills tie exactly when $3t = 576$. Every booking beyond the tie makes the grid the cheaper store.',
      },
      {
        label: 'The line',
        formula: 't = 576/3 = 192',
        explanation: 'One third of the cells. At 192 bookings the triples pay 576 cells and the discount is gone — the census’s one-third line, named honestly.',
      },
    ],
    result: 'The break-even sits at 192 bookings — one third of the 576 cells; the off-season’s 26 sits at about 4.5 percent, far under the line.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The density law',
    text: 'Sparse storage wins while the entries stay under one third of the cells. The law is not folklore — it is the triple’s own price. Each entry costs 3 cells, so $t$ entries cost $3t$, and the dense array’s $r \\times c$ cells are tied when $t = rc/3$. For the valley grid, $576/3 = 192$. At 26 bookings the season runs at about 4.5 percent density — deep in the sparse list’s country. Now the fine print, named honestly. The census prices the three data fields. The coupling of a linked sparse list rides besides, one cell more per record, which pulls the real tie slightly earlier than the printed line. An array-of-triples storage pays no coupling at all. The census’s numbers price the records either way.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The one-third trap',
    text: 'Two misreadings of the break-even line are standing examination fodder. The first reads the line at one half. That is the instinct that two structures should tie halfway. But the tie comes from the record’s price: 3 cells per entry, not 2. So the line is $576/3 = 192$, not 288. The second reads the line at the full grid — 576 — as though sparse storage only lost when every cell filled. By then the triples would pay $3 \\times 576 = 1{,}728$ cells, three times the grid’s own price. Read the law from the record’s width, always. An entry costs as many cells as its record has fields, and the tie is the cell count divided by that width.',
  },

  {
    kind: 'para',
    text: 'The sparse list is not a new machine — that is the census’s quiet point. The booking node is the term node with different cargo. Its data fields are (coach, berth, PNR) instead of (coefficient, exponent). The single coupling is the same. Sorted by coach and then berth, the booking list is again a sorted list. So the chapter’s whole craft carries over untouched. The insert-in-order walk for a new booking. The merge for two seasons’ ledgers. The two-pointer deletion for a cancellation. The header node keeping the head uniform. The fare rules and the reservation grid share the census’s one law: store what exists, walk to find it, and never pay for what is absent. The applications were never appendices to the linked list. They are its reason.',
  },
]

/* Seat 3.3 — “The Application Census: Polynomials and Sparse Matrices”.
   Part C: the LAST third — the winter timetable witness (7 × 6 = 42 cells,
   9 services, 42 vs 27, the 15-cell saving) and the zero-term census
   (B’s 0x dropped, [2, 5], 2 nodes), the choice table priced on both
   columns, the GATE lens, the close, the quiz (key V-DS33 [2, 0, 4, 1, 0])
   and the exercises — with the two SOLUTION builders ds33ProductCrossSvg()
   (the 3 × 3 term-pairing grid summing to 8/6/22/15/5) and
   ds33TimetablePlateSvg() (the 7 × 6 board, 9 services, 42 vs 27).
   (pins C03, C06–C10.) */

/* ------------------------------------------------------------------ */
/* THE PRODUCT CROSS-WALK (solution figure) — the 3 × 3 term-pairing   */
/* grid: rows A’s terms, columns B’s terms; each cell a term-product, */
/* coloured by the exponent it lands on; the collected result strip    */
/* 8 / 6 / 22 / 15 / 5 beneath, the x² pile 20 + 2 = 22 marked.       */
/* ------------------------------------------------------------------ */
function ds33ProductCrossSvg(): string {
  const W = 800
  const H = 430
  const xs = [160, 360, 560]
  const ys = [100, 162, 224]
  const cw = 190
  const chh = 54
  const colHead = ['× 2 · x⁰', '× 0 · x¹', '× 5 · x²']
  const rowHead = ['4 · x⁰', '3 · x¹', '1 · x²']
  // each cell: [text, fill, text ink] — zeros ride on the panel.
  const cells: [string, string, string][][] = [
    [
      ['8 · x⁰', '#2563eb', '#ffffff'],
      ['0 · x¹', '#e2e8f0', '#64748b'],
      ['20 · x²', '#d97706', '#ffffff'],
    ],
    [
      ['6 · x¹', '#7c3aed', '#ffffff'],
      ['0 · x²', '#e2e8f0', '#64748b'],
      ['15 · x³', '#059669', '#ffffff'],
    ],
    [
      ['2 · x²', '#d97706', '#ffffff'],
      ['0 · x³', '#e2e8f0', '#64748b'],
      ['5 · x⁴', '#334155', '#ffffff'],
    ],
  ]

  let grid = ''
  for (let j = 0; j < 3; j++) {
    grid +=
      '<text x="' + (xs[j] + cw / 2) + '" y="82" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + colHead[j] + '</text>'
  }
  for (let i = 0; i < 3; i++) {
    grid +=
      '<text x="148" y="' + (ys[i] + 32) + '" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">' + rowHead[i] + '</text>'
    for (let j = 0; j < 3; j++) {
      const c = cells[i][j]
      grid +=
        '<rect x="' + xs[j] + '" y="' + ys[i] + '" width="' + cw + '" height="' + chh + '" rx="3" fill="' + c[1] + '" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + (xs[j] + cw / 2) + '" y="' + (ys[i] + 32) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + c[2] + '">' + c[0] + '</text>'
    }
  }

  // The collected product strip: exponents 0..4, the x² pile marked.
  const stripX = [40, 160, 280, 400, 520]
  const stripFill = ['#2563eb', '#7c3aed', '#d97706', '#059669', '#334155']
  const stripText = ['8 · x⁰', '6 · x¹', '22 · x²', '15 · x³', '5 · x⁴']
  let strip = ''
  for (let k = 0; k < 5; k++) {
    strip +=
      '<rect x="' + stripX[k] + '" y="300" width="110" height="44" rx="3" fill="' + stripFill[k] + '"/>' +
      '<text x="' + (stripX[k] + 55) + '" y="327" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + stripText[k] + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The product cross-walk: a three by three grid pairing every term of A with every term of B — nine term-products. Row four pairs with two, zero and five giving eight at x to the zero, zero at x to the one, twenty at x to the two; row three gives six, zero and fifteen; row one gives two, zero and five. Three pairings land on B’s zero-x column and produce zero. Collected by exponent, the product strip reads eight, six, twenty-two, fifteen, five — the x-squared pile collects twenty plus two equals twenty-two." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The product cross-walk — every term of A paired with every term of B</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">3 × 3 = 9 term-products; coefficients multiply, exponents add, and the x² pile collects 20 + 2 = 22.</text>' +
    grid +
    '<text x="40" y="292" font-size="12" fill="#64748b">collected by exponent — the merged product:</text>' +
    strip +
    '<text x="335" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the x² pile: 20 + 2 = 22</text>' +
    '<text x="40" y="390" font-size="12" fill="#334155">Three of the nine pairings land on B’s 0x column and produce zero — nothing to collect, no node to keep.</text>' +
    '<text x="40" y="412" font-size="12" fill="#64748b">A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — the degree-2 rules compose into a degree-4 rule.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TIMETABLE PLATE (solution figure) — the 7 × 6 = 42-cell winter  */
/* board with the 9 services lit, and the storage census panel:        */
/* dense 42 cells against the sparse triples’ 9 × 3 = 27, the         */
/* 15-cell saving, the one-third line at 14.                           */
/* ------------------------------------------------------------------ */
function ds33TimetablePlateSvg(): string {
  const W = 940
  const H = 356
  const bx = 88
  const by = 70
  const cw = 76
  const chh = 28
  const pitchX = 82
  const pitchY = 34
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  // The 9 winter services: [day index, slot index], labelled S1..S9.
  const services: [number, number][] = [
    [0, 0], [0, 3],
    [1, 1],
    [2, 0], [2, 4],
    [3, 2],
    [4, 1],
    [5, 4],
    [6, 5],
  ]

  let board = ''
  for (let j = 0; j < 6; j++) {
    board +=
      '<text x="' + (bx + j * pitchX + cw / 2) + '" y="62" text-anchor="middle" font-size="12" fill="#64748b">slot ' + (j + 1) + '</text>'
  }
  for (let i = 0; i < 7; i++) {
    const ry = by + i * pitchY
    board +=
      '<text x="80" y="' + (ry + 19) + '" text-anchor="end" font-size="12" fill="#64748b">' + days[i] + '</text>'
    for (let j = 0; j < 6; j++) {
      board +=
        '<rect x="' + (bx + j * pitchX) + '" y="' + ry + '" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
    }
  }
  for (let s = 0; s < services.length; s++) {
    const [d, sl] = services[s]
    const x = bx + sl * pitchX
    const y = by + d * pitchY
    board +=
      '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + chh + '" fill="#059669" stroke="#059669" stroke-width="1"/>' +
      '<text x="' + (x + cw / 2) + '" y="' + (y + 19) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">S' + (s + 1) + '</text>'
  }

  // Census bars: 42 cells → 280 px, so 27 cells → 180 px.
  const denseW = 280
  const sparseW = Math.round((27 / 42) * denseW)

  const census =
    '<text x="620" y="90" font-size="13" font-weight="700" fill="#1e293b">The storage census</text>' +
    '<text x="620" y="118" font-size="12" fill="#1e293b">dense matrix</text>' +
    '<rect x="620" y="126" width="' + denseW + '" height="18" fill="#334155"/>' +
    '<text x="630" y="139" font-size="12" font-weight="700" fill="#ffffff">42 cells</text>' +
    '<text x="620" y="166" font-size="12" fill="#1e293b">sparse triple list — 9 services × 3</text>' +
    '<rect x="620" y="174" width="' + sparseW + '" height="18" fill="#059669"/>' +
    '<text x="630" y="187" font-size="12" font-weight="700" fill="#ffffff">27 cells</text>' +
    '<text x="620" y="214" font-size="12" font-weight="700" fill="#1e293b">the saving: 42 − 27 = 15 cells</text>' +
    '<text x="620" y="238" font-size="12" fill="#1e293b">the one-third line: 42/3 = 14 services</text>' +
    '<text x="620" y="262" font-size="12" fill="#64748b">the winter’s 9 services sit under it</text>' +
    '<text x="620" y="286" font-size="12" fill="#64748b">one triple per service:</text>' +
    '<text x="620" y="304" font-size="12" fill="#64748b">(day, slot, service number)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The winter timetable plate: seven days by six slots, forty-two cells, with nine service cells lit and labelled S one through S nine. The storage census panel prices the dense matrix at forty-two cells against the sparse triple list’s twenty-seven cells — nine services times three cells — saving fifteen cells; the one-third line sits at fourteen services, and the winter’s nine sit under it." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The winter timetable plate — 7 days × 6 slots</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">42 cells in the dense matrix; the 9 lit cells are the winter services. Dense 42 against sparse 27 — 15 cells saved.</text>' +
    board +
    census +
    '<text x="88" y="330" font-size="12" fill="#334155">Each lit cell is one winter service; the sparse list stores a (day, slot, service) triple for each of the 9 — 27 cells against the matrix’s 42.</text>' +
    '</svg>'
  )
}

export const blocks33c: Block[] = [
  { kind: 'heading', text: 'The timetable witness and the zero-term census' },

  {
    kind: 'para',
    text: 'Winter cuts the valley’s schedule to the bone, and the timetable board shows it. The winter matrix is 7 days by 6 departure slots — $7 \\times 6 = 42$ cells. The season’s plate holds 9 services: nine lit cells scattered across the week, thirty-three of the cells empty. Price the two storages exactly as the grid was priced. The dense matrix pays all 42 cells. The sparse list pays one (day, slot, service number) triple per service — $9 \\times 3 = 27$ cells. So the saving is $42 - 27 = 15$ cells. The sparse list still wins. But the margin has thinned dramatically: 15 cells saved, against the reservation grid’s 498, because the winter density is that much higher.',
  },

  {
    kind: 'para',
    text: 'Check the winter board against the density law before trusting that win. The one-third line for this matrix sits at $42/3 = 14$ services, and the winter’s 9 sits under it. Roughly 21 percent of the cells are filled, against the line’s third. The law holds: under the line the triples win; over it the matrix wins. But notice how much of the win the law has eaten. The off-season grid’s discount ran 498 cells deep. The winter board’s runs 15. Between the two witnesses lies the whole career of the sparse-storage decision — the same two structures, priced again and again as the data’s density moves. The census’s lesson is not “sparse lists win.” It is: sparse lists win while the index stays vacant, and the win drains cell by cell as the index fills.',
  },

  {
    kind: 'para',
    text: 'The timetable also opens the census’s last arithmetic question. What does the sparse principle do to the fare rules themselves? The winter plate stores a triple only where a service exists. No cell is paid for the empty slots. The same discipline, applied to a coefficient list, drops the zero terms. A term with coefficient 0 contributes nothing — to any sum, any pile, or any value the polynomial ever takes. So the stored list may simply refuse it a node. The **zero-term census** for the fare rules: $B(x) = 2 + 0x + 5x^2$, stored sparsely, is two nodes. The coefficient census is $[2, 5]$, at the exponents 0 and 2. And the polynomial means exactly what it meant before. A’s list is untouched: $[4, 3, 1]$ has no zero to drop.',
  },

  {
    kind: 'algorithm',
    title: 'The insert-in-order walk — a new term finds its exponent’s place',
    lines: [
      { code: 'INSERT-TERM(L, c, e)', note: 'L is a stored coefficient list in ascending powers, zeros dropped.' },
      { code: '1  guard ← L.header;  curr ← guard.next', note: 'The two-pointer discipline: a hand on the node behind, a hand on the node at hand.' },
      { code: '2  while curr ≠ null and curr.exp < e', note: 'Walk while the stored exponent runs below the newcomer’s.' },
      { code: '3      guard ← curr;  curr ← curr.next', note: 'Both hands step one coupling — the access walk of lesson 3.1, now hunting a sort key.' },
      { code: '4  splice the node (c, e) between guard and curr', note: 'Two re-couplings: guard to the new node, the new node to curr — the insert witness of lesson 3.1, no coach moved.' },
      { code: '5  return L', note: 'The term rides at its exponent’s place; the list stays ascending.' },
    ],
    note: 'The walk to the place is O(n) and the splice itself O(1) — the array’s mirror of the same insert ripples every cell behind the index, chapter 2’s 67 shifts in algebraic dress.',
  },

  {
    kind: 'para',
    text: 'Follow the stored B through the sum walk and check that nothing breaks. The cursors open at the exponents 0 and 0: $4 + 2 = 6$, as before. At the exponent 1, currA stands on $(3, x^1)$ — and currB stands on $(5, x^2)$, because B’s stored list has no $x^1$ node at all. The unequal-exponent branch fires. A’s smaller term emits alone and advances A only. The sum’s x-node carries 3, born of A’s coefficient by itself. Then the tails meet: $1 + 5 = 6$. The merged list still reads $6 + 3x + 6x^2$ — the same sum, from one node fewer of storage. The zero never rode because there was nothing to ride. This is the design census in a single walk: both storages honest, the answers identical.',
  },

  {
    kind: 'para',
    text: 'The stored product walks the same way, and its census is worth writing out. With B stored as $[2, 5]$, the cross-walk pairs A’s 3 nodes with B’s 2. That is $3 \\times 2 = 6$ term-products, not 9 — B’s zero column never meets anyone, so its three zero-landings never happen. The piles are unchanged. The exponent 2 still collects $20 + 2 = 22$, because the pairings that exist are the pairings that count. And the product still lands $8 + 6x + 22x^2 + 15x^3 + 5x^4$. Dropping zeros is free arithmetic and cheaper storage at once. The only price is that inserts must walk — a term’s exponent no longer implies its position, the way an array index did. And that price is the chapter’s oldest trade. Nothing broke, and the pairing bill got smaller.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'zero-term census', def: 'The stored-list discipline of dropping zero-coefficient terms — B’s full list [2, 0, 5] stores as the 2-node list [2, 5], and the polynomial means the same thing. A zero adds nothing, so it may ride no node at all.' },
      { term: 'insert-in-order', def: 'The stored list’s insert: a new term walks from the head until its exponent’s place is found, then splices — the sorted insert, the merge’s quieter sibling.' },
      { term: 'exponent as index', def: 'The array list’s law — cell $k$ holds the coefficient of $x^k$, so every read is a computed stride, $O(1)$.' },
    ],
  },

  { kind: 'heading', text: 'The choice table: algebra on both columns' },

  {
    kind: 'para',
    text: 'The census closes where chapter 2 opened: the cost table, now with both columns standing and algebra seated at the counter. The array list sells the computed stride — exponent as index, the coefficient of $x^k$ read at cell $k$ in $O(1)$. It charges the ripple for every structural change. The linked coefficient list sells the splice — a term inserted at its exponent’s place by two re-couplings, $O(1)$ at a known node. It charges the walk for every read. Between the fare desk’s own requests the verdict splits cleanly. A desk that reads coefficients by exponent wants the array. A desk that composes rules — summing, multiplying, receiving new terms in sorted order — wants the list. Neither column wins. The job chooses. Really.',
  },

  {
    kind: 'table',
    caption: 'The choice table priced — the same two columns chapter 2 built, applied to algebra and to the valley’s grids.',
    head: ['The request', 'Array list (exponent = index)', 'Linked coefficient list'],
    rows: [
      ['Read the coefficient of $x^k$', '$O(1)$ — cell $k$, one computed stride', '$O(n)$ — the walk from the head'],
      ['Insert a term at its exponent’s place', '$O(n)$ — the ripple of cells behind the index', '$O(1)$ — two re-couplings at a known node'],
      ['Add two rules (the merge)', 'walks every cell up to the higher degree', '$O(n + m)$ — each list walked once'],
      ['Multiply two rules (the cross-walk)', 'walks the index ranges cell by cell', '$O(n \\cdot m)$ pairings — terms, not exponents'],
      ['Store a rule of degree $d$ with $t$ terms', '$d + 1$ cells, the zeros billed', '$t$ nodes, one per nonzero term'],
      ['Store the off-season grid (576 cells, 26 bookings)', '576 cells always', '26 × 3 = 78 cells — 498 saved'],
    ],
  },

  {
    kind: 'formula',
    name: 'The exponent-as-index law',
    latex: '\\mathrm{coef}(x^k) = a[k]',
    note: 'The array list’s read: the coefficient of $x^k$ rides in cell $k$ — chapter 2’s berth arithmetic applied to algebra, one stride, $O(1)$. No walking, no hunting: the exponent itself is the address.',
  },

  {
    kind: 'para',
    text: 'The GATE lens. Under the CSE Section 4 line — Programming and Data Structures — two families of multiple-choice question stand on exactly this census’s ground. The polynomial-addition walk asks for the after-state of a merge. Which nodes does the merged list hold? What does a zero coefficient do at a meeting? Which term crosses alone when one stored list has no partner exponent? The sparse-cell count asks for the census itself. Given an $r \\times c$ grid holding $t$ nonzero entries: the dense bill is $rc$, the sparse bill is $3t$, and the break-even sits at $rc/3$. The numbers change from paper to paper. The law never does. Both families reward the one habit this chapter has drilled into the reader: walk it, count it, and price it — never recite a structure’s reputation.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Examination style — the two standing families',
    text: 'Family one, the merge trace. Given the coefficient lists [4, 3, 1] and [2, 0, 5] in ascending powers, the merged x-node is asked for. It carries 3 + 0 = 3, the zero riding. A stored-B variant drops the zero first, and A’s 3 crosses alone — the answer is 3 either way, and knowing which design you are walking is the point. Family two, the census count. Given the 576-cell grid and its 26 bookings, the bills are 576 against 26 × 3 = 78, and the tie sits at 576/3 = 192. Change the grid and the numbers, never the law: entries times three against cells, the line at a third.',
  },

  {
    kind: 'para',
    text: 'And so the census closes, and with it the chapter’s third station. Lesson 3.1 gave the coupling. Lesson 3.2 gave the craft. This lesson gave the work: algebra on the coefficient lists, bookings on the triple list — the same machine earning its keep in two uniforms. The concept map reads: the coupling (the node and its next) → the craft (the header, the two-pointer walk, the reversal) → the census (the polynomials, the sparse grid). Three stations, three named edges. The next lesson is the unit review, which re-runs every witness on one plate. Beyond it waits chapter 4’s doorstep: the stacks and queues — the plate dispenser and the tea-stall line. They return to be implemented on both structures, the array ring and the linked couplings. The two columns of the cost table finally work the same shift.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Sparseness is the sale; the walk is the price',
    text: 'That sentence is the whole census, and it is the same sentence chapter 2 wrote about the array with its terms reversed. There the stride was the sale and the ripple the price. No structure wins; every structure signs. The applications made the trade visible because their data is mostly vacancy. Exponents that do not exist. Berths that no one booked. Timetable slots that no service fills. When your data looks like that — when the index is sparse — reach for the list, pay the walk, and bank the discount. When your data is dense, or your questions are computed reads, keep the array and its arithmetic. The census is a habit, not a verdict.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fare desk runs the sum walk on A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x². Both rules are stored as linked coefficient lists in ascending powers. What does the merged list emit at the x² exponent?',
        options: [
          '5 — B’s x² coefficient passes through unchanged, because A’s list has already ended by then',
          '1 — A’s x² coefficient stands alone, because the merge never reaches B’s x² node',
          '6 — the merge reaches both x² nodes, and the coefficients add: 1 + 5 = 6',
          '22 — the cross-walk piles every term-product with exponent 2: 20 + 2 = 22',
          '0 — equal exponents cancel, so the x² term of the sum drops out',
        ],
        answer: 2,
        explain:
          'The merge walks both lists once, in lockstep. At the exponent 2 the two cursors meet A’s 1 and B’s 5. Equal exponents add: $1 + 5 = 6$. The merged list’s tail node carries 6, so the sum reads $6 + 3x + 6x^2$. Option 0 describes a splice, not a sum: B’s x² node is met and added, never passed through alone. Option 1 reverses the failure — A’s list has not ended, and the merge reaches both x² nodes; no term is left unmet. Option 3 quotes the product walk’s x² pile, 20 + 2 = 22 — that is the cross-census’s arithmetic, not the merge’s. Option 4 invents a cancellation law: equal exponents add their coefficients. Only equal-and-opposite coefficients would cancel, and $1 + 5 = 6$.',
      },
      {
        q: 'At the x¹ exponent, the sum walk meets A’s coefficient 3 and B’s coefficient 0. What does the merged list emit, and what happens to B’s zero node?',
        options: [
          'It emits the x term as 3x — the zero rides honestly, 3 + 0 = 3, and the walk skips no node',
          'It emits nothing at x¹ — the merge skips B’s zero node, and the sum’s list jumps straight from the constant term to the x² term',
          'It emits the x term as 0x — the merged node stores B’s zero coefficient and drops A’s 3',
          'It halts the merge — a zero coefficient terminates the walk, and the x² terms are never compared',
          'It emits two nodes — A’s 3x first and then B’s 0x, because the merge concatenates unmatched terms',
        ],
        answer: 0,
        explain:
          'The merge adds whatever it meets: $3 + 0 = 3$. So the sum’s x-node carries 3. The zero contributes nothing, while its node is still visited. No node is skipped unless the stored list itself omits zeros — a design choice the census names the zero-term census. Option 1 confuses the two designs: even a zero-dropping stored list still yields a 3x node here (A’s 3 emits alone through the unequal-exponent branch), so the sum never jumps from the constant to the x² term. Option 2 reverses the addition — the merged coefficient is $3 + 0 = 3$, not 0. Option 3 invents a termination rule: zeros never halt a merge; the walk ends only when both cursors reach null. Option 4 misreads the walk — equal exponents add into one node; concatenation is what the product walk refuses, not what the merge does.',
      },
      {
        q: 'The off-season reservation grid covers 8 coaches × 72 berths = 576 cells and holds 26 bookings. What does the sparse (coach, berth, PNR) triple list pay, and how many cells does it save against the dense grid?',
        options: [
          '52 cells, saving 524 — the record stores only coach and berth, 26 × 2 = 52, and 576 − 52 = 524',
          '26 cells, saving 550 — each booking is one cell, and 576 − 26 = 550',
          '156 cells, saving 420 — each PNR pays six cells, 26 × 6 = 156, and 576 − 156 = 420',
          '576 cells, saving nothing — the grid is paid in full either way; the sparse list only changes the addressing',
          '78 cells, saving 498 — each booking pays a triple of 3 cells, 26 × 3 = 78, and 576 − 78 = 498',
        ],
        answer: 4,
        explain:
          'Each booking is a record of three fields — coach, berth, PNR. So 26 bookings pay $26 \\times 3 = 78$ cells, against the dense array’s fixed 576. The saving is $576 - 78 = 498$ — the census’s headline. Option 0 drops the PNR, but a booking without its identity cannot be looked up. The third field is the record’s whole point, and the census prices all three. Option 1 imagines one cell per booking — a single cell cannot hold a three-field record, and the census counts fields, not bookings. Option 2 invents a six-cell PNR no pinned ledger prices; the record is a triple, three cells, not six. Option 3 recites the dense array’s own bill — the grid is indeed paid whether or not it is filled, which is precisely the charge the sparse list exists to refuse.',
      },
      {
        q: 'The density law for the 576-cell grid: at how many bookings does the sparse triple list stop being the cheaper storage?',
        options: [
          'At 26 bookings — the observed census point, where the sparse list’s price crosses the grid’s',
          'At 192 bookings — each triple pays 3 cells, so the lists tie the grid when 3 × 192 = 576, one third of the cells',
          'At 288 bookings — half the cells, the natural halfway tie between two storages',
          'At 576 bookings — the sparse list only loses when every cell of the grid is filled',
          'At 78 bookings — the sparse census count itself, where the triples’ price equals the bookings',
        ],
        answer: 1,
        explain:
          'Each entry pays 3 cells — its triple. So $t$ bookings pay $3t$, against the dense grid’s fixed 576. The tie is $3t = 576$: that is $t = 576/3 = 192$, one third of the cells. The off-season’s 26 bookings sit at about 4.5 percent, far under the line. Option 0 mistakes the observed census for the break-even — 26 is where the valley happens to run, not where the bills tie. Option 2 follows the halfway instinct, which silently prices an entry at 2 cells; a triple is 3. Option 3 waits for a full grid — by then the triples would pay $3 \\times 576 = 1{,}728$ cells, three times the grid’s price, so the loss arrives long before the last cell fills. Option 4 mixes units: 78 is the sparse price in cells at 26 bookings, not a count of bookings — the census’s standing trap.',
      },
      {
        q: 'The fare desk wants a store where the request “give me the coefficient of x²” is answered without walking. Which representation wins, and at what price elsewhere?',
        options: [
          'The array list — the exponent is the index, so the coefficient of x² is one computed read at cell 2, priced O(1)',
          'The linked list — the merge walk reaches any exponent in one coupling hop',
          'The linked list — the coefficient of x² always rides at the head, one hop from the engine',
          'The array list — but the O(1) read holds only while the degree stays at 2',
          'Neither — the coefficient must be searched in both, so the request is O(n) either way',
        ],
        answer: 0,
        explain:
          'On the array list the exponent is the index: cell $k$ holds the coefficient of $x^k$. So the read is one computed stride — chapter 2’s berth arithmetic applied to algebra, $O(1)$. The price elsewhere is structural: inserting a term at its exponent’s place ripples every cell behind the index, $O(n)$. Option 1 names the linked list’s sale falsely — no coupling hop is computed; the walk steps node by node from the head, $O(n)$ in the worst case. Even binary search cannot ride a linked list (lesson 3.1’s honesty: there is no mid to jump to). Option 2 misplaces the cargo — ascending powers put the low exponents first, so x² rides at the tail, not the head. Option 3 invents an expiry: the computed read is $O(1)$ for any declared capacity; the degree only sets how many cells the slab pays for. Option 4 denies the array’s one gift — the array never searches, and that is exactly what the stride replaces.',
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
            q: 'Walk the sum. Add A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² term by term. Show the merged coefficient at each exponent, and write the sum in ascending powers.',
            solution: [
              'Take both lists at their heads, in ascending powers. A’s nodes carry 4, 3 and 1 at the exponents 0, 1 and 2; B’s carry 2, 0 and 5 at the same three exponents.',
              'So, at the exponent 0 the cursors meet 4 and 2 — equal exponents add — and the merged node carries $4 + 2 = 6$.',
              'Now, at the exponent 1 they meet 3 and 0 — the zero rides honestly — and the merged node carries $3 + 0 = 3$.',
              'Check the exponent 2: the tail nodes meet, $1 + 5 = 6$, and the merged list’s own tail is born.',
              'Hence the sum reads $6 + 3x + 6x^2$ — three nodes, both lists walked once, the zero coefficient never skipping a node.',
            ],
            answer: 'A(x) + B(x) = 6 + 3x + 6x² — the merged coefficient list [6, 3, 6].',
          },
          {
            q: 'The zero-term census. B(x) = 2 + 0x + 5x² is stored the sparse way — only the nonzero terms keep nodes. State the stored list’s coefficient census and node count. Explain why dropping the 0x term changes nothing the polynomial means. Then say what the sum walk of A and the stored B now does at the x¹ exponent.',
            solution: [
              'Take the zero-term census first: the stored list keeps the nonzeros only — the coefficient census $[2, 5]$ — two nodes, at the exponents 0 and 2.',
              'So, the dropped $0x$ term contributes nothing: it adds nothing in any sum, multiplies into zero in any pile, and leaves every value the rule takes exactly where it was — $B(x)$ still means $2 + 5x^2$.',
              'Now, the sum walk meets A’s 3 at the exponent 1 and no node of B there at all — the unequal-exponent branch fires: emit the smaller exponent’s term alone, and advance A only.',
              'Check the other exponents: at 0 the pair still adds $4 + 2 = 6$; at 2 the tails still add $1 + 5 = 6$.',
              'Hence the sum still reads $6 + 3x + 6x^2$ — the same answer from one node fewer of storage, the x-node now emitted by A alone.',
            ],
            answer: 'The stored list is [2, 5] — 2 nodes; the sum walk still lands 6 + 3x + 6x², the x-node emitted from A alone.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The product walk. Multiply A(x) = 4 + 3x + x² by B(x) = 2 + 0x + 5x² by the cross-walk: list the 9 term-products, show the x² pile, and write the product in ascending powers.',
            solution: [
              'Take the cross-census: every term of A pairs with every term of B — $3 \\times 3 = 9$ term-products; coefficients multiply, exponents add.',
              'So, A’s constant 4 pairs with 2, 0 and 5: $8x^0$, $0x^1$, $20x^2$; A’s 3 pairs likewise: $6x^1$, $0x^2$, $15x^3$; A’s 1 completes the cross: $2x^2$, $0x^3$, $5x^4$.',
              'Now, collect by exponent: the exponent 0 collects 8, the exponent 1 collects $6 + 0 = 6$, the exponent 3 collects 15, and the exponent 4 collects 5.',
              'Check the pile: the exponent 2 collects the two nonzero products — $20 + 2 = 22$, from $4 \\times 5$ and $1 \\times 2$ — with B’s middle term contributing a third, zero landing.',
              'Hence $A(x) \\times B(x) = 8 + 6x + 22x^2 + 15x^3 + 5x^4$ — five exponents, the x² pile the whole point of the collection.',
            ],
            answer: 'A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — 9 term-products, the x² pile 20 + 2 = 22.',
            figures: [
              {
                caption: 'The cross-walk for this solution: the 3 × 3 term-pairing grid, each cell coloured by the exponent it lands on, and the collected strip beneath — the x² pile meeting as 20 + 2 = 22.',
                svg: ds33ProductCrossSvg(),
              },
            ],
          },
          {
            q: 'The sparse census and the break-even. The off-season grid holds 26 bookings in 576 cells. Price dense storage against the sparse triple list, state the saving, and derive the one-third break-even line.',
            solution: [
              'Take the dense bill first: the 2-D array pays all $8 \\times 72 = 576$ cells, bookings or not — the 550 empty berths are billed exactly like the 26 booked ones.',
              'So, the sparse bill: 26 bookings, each one (coach, berth, PNR) triple of 3 cells — $26 \\times 3 = 78$ cells, and nothing paid for vacancy.',
              'Now, the saving: $576 - 78 = 498$ cells, at a density of $26/576 \\approx 4.5$ percent of the cells carrying data.',
              'Check the law: $t$ bookings pay $3t$ cells, the sparse list wins while $3t < 576$, and the tie sits at $t = 576/3 = 192$ — one third of the cells.',
              'Hence the census: 576 against 78, a saving of 498, and the break-even named honestly at 192 — the off-season’s 26 sits far under the line.',
            ],
            answer: 'Dense 576 cells; sparse 26 × 3 = 78; the saving 498; the break-even at 192 = 576/3 (density 26/576 ≈ 4.5 percent).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The timetable witness. The winter timetable is a 7 days × 6 slots = 42-cell matrix holding 9 services. Price dense storage against the sparse (day, slot, service number) list, state the saving, and check the winter density against this matrix’s own one-third line.',
            solution: [
              'Take the dense bill: the matrix pays all $7 \\times 6 = 42$ cells, services or not — thirty-three empty slots billed like the nine filled ones.',
              'So, the sparse bill: 9 services, one (day, slot, service number) triple each — $9 \\times 3 = 27$ cells.',
              'Now, the saving: $42 - 27 = 15$ cells — a real win, but a thin one: the reservation grid’s saving ran 498 cells deep, and the timetable’s runs 15.',
              'Check the one-third line for this matrix: $42/3 = 14$ services is the tie, and the winter’s 9 sits under it — roughly 21 percent of the cells filled against the line’s third.',
              'Hence the winter census: 42 against 27, 15 saved — the sparse list still wins, and the drained margin is the density law made visible: as the board fills, the win drains cell by cell toward the line.',
            ],
            answer: 'Dense 42 cells; sparse 9 × 3 = 27; the saving 15 cells; the 9 services sit under the one-third line at 14 (42/3) — about 21 percent density.',
            figures: [
              {
                caption: 'The winter plate for this solution: the 7 × 6 board with its 9 services lit, and the census panel — dense 42 cells against the sparse triples’ 27, the 15-cell saving, the one-third line at 14.',
                svg: ds33TimetablePlateSvg(),
              },
            ],
          },
          {
            q: 'The choice table for the fare desk. Price the two representations — the array list (exponent as index) and the linked coefficient list (one node per term, ascending) — for: (a) reading the coefficient of x²; (b) inserting a new term at its exponent’s place; (c) adding two rules by the merge; (d) storing the product rule and the stored B. Name the witness for each row.',
            solution: [
              'Take (a): the array computes — cell 2 holds the coefficient of $x^2$, one stride, $O(1)$; the linked list walks from the head through ascending exponents, up to all of its nodes, $O(n)$ — lesson 3.1’s access honesty.',
              'So, (b): the linked list re-couples — the new term walks to its exponent’s place and splices with two re-couplings at a known node, $O(1)$; the array ripples — every cell behind the index shifts, $O(n)$, chapter 2’s 67-shift witness in algebraic dress.',
              'Now, (c): the merge walks both linked lists once in lockstep — $O(n + m)$, the two-pointer discipline of lesson 3.2 doing algebra; on the array the same addition walks every cell up to the higher degree, zeros included.',
              'Check (d): the degree-4 product $8 + 6x + 22x^2 + 15x^3 + 5x^4$ pays 5 array cells — its exponents are contiguous, no zero hides in it — while B’s full list $[2, 0, 5]$ pays an array cell for its $0x$ term and the stored list pays only 2 nodes, the census $[2, 5]$.',
              'Hence the verdict: reads want the array, composition wants the list, and sparseness is the tie-breaker that started the census — the list sells the absent, the array sells the stride.',
            ],
            answer: '(a) Array O(1) at cell 2 vs linked O(n); (b) linked O(1) by two re-couplings vs array O(n) ripple; (c) the merge O(n + m), both lists once; (d) the degree-4 product pays 5 cells with no zero inside, while B’s stored list pays 2 nodes ([2, 5]) against the full array’s 3.',
          },
        ],
      },
    ],
  },
]


const lesson33: Lesson = {
  id: 'ds-application-census',
  number: '3.3',
  title: 'The Application Census: Polynomials and Sparse Matrices',
  concepts: [
          'Sparse in the index: most exponents absent, most cells empty',
          'The sum walk: 6 + 3x + 6x², both lists walked once',
          'The product walk: 8 + 6x + 22x² + 15x³ + 5x⁴, nine term-products',
          'The sparse witness: 576 cells dense against 26 x 3 = 78, the 498 saved',
          'The density law: sparse wins under the one-third line (192 of 576)',
  ],
  objectives: [
          'Walk the fare polynomials A and B as linked coefficient lists with the sum merge',
          'Cross-walk the product: every term of A against every term of B, the x² pile 20 + 2',
          'Price the off-season grid: 576 dense cells against 26 triples at 78',
          'Price the winter timetable: 42 cells against 9 services at 27',
          'State the choice table: the array list’s O(1) access against the linked insert',
  ],
  prerequisites: ['ds-pointer-craft'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks33a,
    ...blocks33b,
    ...blocks33c,
  ],
}
/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — the unit recited as one line: ch.2's array        */
/* contract drawn as the door at the left, then the three stations    */
/* (the coupling, the craft, the census) joined by three named        */
/* edges, each carrying its question; the bottom strip recites the   */
/* unit census 3 + 1 = 4 (PIN R01, R03).                              */
/* ------------------------------------------------------------------ */
function ds3RConceptMapSvg(): string {
  const W = 760
  const H = 772
  const chip = (x: number, y: number, label: string, stroke: string): string => {
    const w = Math.round(label.length * 6.1 + 18)
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>'
    )
  }
  const station = (y: number, color: string, title: string, rows: string[][]): string => {
    let out =
      '<rect x="30" y="' + y + '" width="700" height="136" rx="10" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
      '<text x="48" y="' + (y + 27) + '" font-size="13" font-weight="700" fill="' + color + '">' + title + '</text>'
    let cy = y + 42
    for (const row of rows) {
      let cx = 48
      for (const label of row) {
        out += chip(cx, cy, label, color)
        cx += Math.round(label.length * 6.1 + 18) + 12
      }
      cy += 30
    }
    return out
  }
  const edge = (yTop: number, name: string, question: string): string => {
    const w = Math.round(name.length * 6.1 + 18)
    return (
      '<line x1="110" y1="' + (yTop + 4) + '" x2="110" y2="' + (yTop + 41) + '" stroke="#1e293b" stroke-width="2"/>' +
      '<polygon points="110,' + (yTop + 50) + ' 104,' + (yTop + 40) + ' 116,' + (yTop + 40) + '" fill="#1e293b"/>' +
      '<rect x="138" y="' + (yTop + 2) + '" width="' + w + '" height="22" rx="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="' + (138 + w / 2) + '" y="' + (yTop + 17) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + name + '</text>' +
      '<text x="138" y="' + (yTop + 44) + '" font-size="12" fill="#64748b">' + question + '</text>'
    )
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concept map of unit three: chapter two array contract drawn as the door at the left, then three stations — the coupling, the craft and the census — joined by three named edges, each carrying its question; a strip below recites the unit census of four lessons." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The unit as one line — three stations, three named edges</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">Every edge carries the question its seat asked; every chip carries a witness the seat pinned.</text>' +
    '<rect x="30" y="64" width="700" height="56" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>' +
    '<text x="48" y="87" font-size="12" font-weight="700" fill="#334155">THE DOOR · ch.2 — the array contract</text>' +
    '<text x="48" y="107" font-size="12" fill="#64748b">access O(1) — berth 37 in one stride · insertion priced at 67 shifts on the full 72-berth coach</text>' +
    edge(120, 'EDGE 1 · the fixed-capacity door', 'can growth be made cheap — insertion without the 67-shift ripple?') +
    station(176, '#2563eb', 'STATION 1 · THE COUPLING — 3.1 the linked idea', [
      ['the node = (data · next) — the 8-coach rake C1-C8', 'two re-couplings vs 67 shifts'],
      ['the insert walk C1 C2 C3 X C4 C5', '4 hops to C5 — access O(n) against O(1)'],
      ['the null census 8 = 7 live + 1 null'],
    ]) +
    edge(312, 'EDGE 2 · the discipline the coupling demands', 'how do we walk, insert and reverse without orphaning the rake?') +
    station(368, '#059669', 'STATION 2 · THE CRAFT — 3.2 the pointer craft', [
      ['the header node — insert after the engine', 'prev · curr — prev.next = curr.next'],
      ['the reversal M4-M3-M2-M1 — one head re-assignment', '16 links doubly — the 7-hop backward walk'],
      ['the sentinel — never lose the head'],
    ]) +
    edge(504, 'EDGE 3 · sparseness in the index', 'where does the linked list earn its keep in real ledger work?') +
    station(560, '#7c3aed', 'STATION 3 · THE CENSUS — 3.3 the application census', [
      ['A(x) = 4 + 3x + x² · B(x) = 2 + 0x + 5x²', 'the sum 6 + 3x + 6x²'],
      ['the product 8 + 6x + 22x² + 15x³ + 5x⁴', 'the sparse census 576 vs 78 — 498 saved'],
      ['the timetable 42 vs 27 — 15 saved', 'the one-third line 192 = 576 ÷ 3'],
    ]) +
    '<rect x="30" y="712" width="700" height="44" rx="8" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<text x="48" y="730" font-size="12" fill="#334155">the unit census — 3 content seats + this review = 4 lessons</text>' +
    '<text x="48" y="748" font-size="12" fill="#64748b">the world rides: the 8-coach rake · the maintenance rake · the fare polynomials · the off-season grid</text>' +
    '</svg>'
  )
}

export const blocks3Ra: Block[] = [
  { kind: 'heading', text: 'A unit said out loud, a ledger closed' },

  {
    kind: 'para',
    text: 'Picture a guard at the end of a long day. She closes her folder. Every sheet goes back in its slot. Every count is checked once more. Then she takes one last walk down the platform, so nothing is left behind. A unit of a data-structures book closes the same careful way. Unit 3 held three content lessons — 3.1 The Linked Idea, 3.2 The Pointer Craft and 3.3 The Application Census — and this completion review is the fourth. So the unit census reads 3 content seats + 1 review = 4 lessons, pinned at this lesson’s head. The first seat declared **the coupling** — the one link a coach holds. A coach, as the list sees it, is the pair (data · next): its own berths and one coupling to the next coach. On that reading the 8-coach rake C1-C8 is a **singly linked list** — a chain joined in one direction only. The engine owns the first coupling, the **head** — the one pointer the whole rake hangs from. The guard van’s back coupling reads **null** — it points at nothing. The second seat drilled the craft the coupling demands: the **header node** — an engine fitted out as a node that owns the first coupling — the two-pointer walk with **prev · curr**, one hand on the coach behind and one hand on the coach at hand, and the **reversal** that turned the maintenance rake M1-M2-M3-M4 into M4-M3-M2-M1 without moving one coach. The third seat ran the application census: the fare polynomials that ride linked coefficient lists, and the off-season booking grid where sparseness makes the linked list pay rent. That is the whole unit, said back in one breath.',
  },

  {
    kind: 'para',
    text: 'The world that carried the unit gets its own turn now, because every **witness** in this review lives inside it — and a witness, in this book, is a number pinned to an event. The Amba Valley Railway gave the unit its 8-coach coupled rake C1-C8 — the running picture for every singly linked walk. It gave the 4-coach maintenance rake M1-M4 for the reversal’s siding. It gave the fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x², whose coefficient lists merge into a sum and cross-walk into a product. And it gave the off-season reservation grid — 8 coaches by 72 berths, 576 cells holding only 26 bookings — the sparse witness that closed the seat. Chapter 2 left this book standing at a fixed-capacity door. The coupling opened it. The unit is the account of everything that walked through.',
  },

  {
    kind: 'para',
    text: 'The seats chained together, and the chain is worth saying back. Why? Because examinations often test the links rather than the links’ endpoints. Lesson 3.1 took the array contract as its prerequisite and returned the coupling as its answer. Lesson 3.2 took the coupling and returned the craft. Lesson 3.3 took the craft and returned the census of applications that justify both. So the pinned witnesses are not lonely facts. They are a pipeline. The node and the next make the walk possible. The walk makes the reversal possible. And the walk-and-rewire discipline makes the polynomial merge and the sparse triple list possible. When a register question names any one witness, make this your first move: place it on this line. Everything downstream of it explains it.',
  },

  {
    kind: 'para',
    text: 'A completion review is not new material, and it does not pretend to be. Its first job is recitation: re-run every pinned witness exactly — the two re-couplings against the 67 shifts, the 4-hop walk to C5, the reversal with its single head re-assignment, the sum and the product, the 576-versus-78 census — so the numbers land a second time and stay landed. Can you say each one before you read it? Try, then check yourself as you go. Its second job is synthesis: lay the unit out as one map, three stations joined by three named edges, so the shape of the argument is visible at a glance instead of assembled from three separate lessons. Its third job is orientation: drill the exam register the GATE S4 syllabus actually tests, set a week plan for consolidation, and name the doorstep into chapter 4 so the road onward is signed. Read this lesson with a pencil. Every number in it was walked at least once before. The review is where the second walking happens.',
  },

  {
    kind: 'para',
    text: 'Two standing references ride underneath everything this review recites, and naming them once more is part of the recitation. Chapter 1 priced the probe and wrote the ADT contract — the verbs the List promises. Its berth arithmetic WAS the $O(1)$ witness that chapter 2 cashed. Chapter 2 priced the contiguous coach and left the unit standing at the fixed-capacity door, with the insert at berth 5 of the full 72-berth coach costing 67 shifts. Now look past this shelf, at the neighbours. The Mathematics book’s Discrete Mathematics volume owns the matrix theory the sparse census borrows — cross-referenced here, never duplicated. The C Programming and Java volumes own the language-level list libraries. The Algorithms book owns the sorting families that ride arrays. Forward, the doorstep is already signed: chapter 4’s stacks and queues, which this review names properly at its close. A unit review that does not know its neighbours is only a summary. This one is a map with its borders drawn.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Here is the unit in one line. The coupling trades the walk for the cheap edit — access $O(n)$, insert $O(1)$ at a known node, the exact mirror of chapter 2’s array column. And the applications that pay rent on that trade are the ones **sparse in the index** — mostly empty inside: polynomials with most exponents absent, grids with most cells empty. Hold that sentence tight. Every witness in this review is a clause of it.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the coupling', def: 'The one pointer every node of a singly linked list carries beside its data — the coach’s berths plus its coupling to the next coach. The whole structure is just this pair, repeated coach after coach.' },
      { term: 'head', def: 'The engine’s first coupling — the one pointer the whole rake hangs from. Lose it, and the rake is orphaned. Guarding it is the sentinel discipline’s whole charge.' },
      { term: 'header node', def: 'The engine fitted out as a node: it holds no berths, but it owns the first coupling. So a front insert is always the same easy move — insert after the engine — and the head pointer itself never needs re-coupling.' },
      { term: 'prev · curr', def: 'The two-pointer discipline of every safe walk: one hand on the coach behind, one hand on the coach at hand. A deletion then costs one re-direction — prev.next = curr.next.' },
      { term: 'reversal', def: 'Turning every coupling around, one node at a time, while prev marches on. Afterwards the maintenance rake reads M4-M3-M2-M1 — four re-directions, one head re-assignment, and no coach moved.' },
      { term: 'sparseness in the index', def: 'The property both classic applications share: most exponents absent from a polynomial, most cells empty in a grid. The linked list sells sparseness, and the price it asks is the walk.' },
      { term: 'the one-third line', def: 'The break-even of the sparse census: sparse storage wins while entries stay under one third of the cells. For the off-season grid, that line sits at 192 = 576 ÷ 3.' },
      { term: 'witness', def: 'A number this book pins and re-runs: an event counted in the structure’s own units — couplings re-directed, cells saved, hops walked. You meet it again and again, until it is part of your furniture.' },
    ],
  },

  { kind: 'heading', text: 'The concept map — three stations, three named edges' },

  {
    kind: 'para',
    text: 'Three seats plus a review. It is small enough to memorise, and big enough to misremember — and that is exactly the trouble a **concept map** fixes. A concept map is a one-page picture of how the ideas join up. This unit’s map has three stations — the coupling, the craft and the census — one per content seat, laid left to right in the order the unit walked them. A fourth, smaller plate stands before the first: chapter 2’s array contract, the door the unit walked through, priced honestly on both faces — access $O(1)$, one stride to berth 37, and insertion at 67 shifts on the full 72-berth coach. The three edges that join the plates are named, and each edge carries the question its seat asked. Why must the questions ride along? Because a map that carries no questions is only decoration. Drawn this way, the unit is not a pile of three lessons. It is one argument, with a beginning, a middle and a census.',
  },

  {
    kind: 'para',
    text: 'Walk the map station by station, and here is what each one holds. THE COUPLING, lesson 3.1, holds the node as (data · next), the 8-coach rake as a singly linked list, the insert witness of two re-couplings against the array’s 67 shifts, the 4-hop access to C5, and the null census 8 = 7 + 1. THE CRAFT, lesson 3.2, holds the header node, the prev · curr discipline, the reversal M4-M3-M2-M1 with its single head re-assignment, the doubly linked census of 16 links, and the 7-hop backward walk. THE CENSUS, lesson 3.3, holds the fare polynomials with their sum 6 + 3x + 6x² and product 8 + 6x + 22x² + 15x³ + 5x⁴, the sparse ledger of 576 against 78 with its 498-cell saving, and the timetable’s 42 against 27. The figure below draws the whole line on one plate. The questions ride the edges. The witnesses sit in the chips. And the world waits in the strip at the bottom.',
  },

  {
    kind: 'figure',
    caption: 'The concept map of unit 3. At the left stands chapter 2’s array contract, drawn as the door — access O(1) at berth 37, insertion priced at 67 shifts on the full 72-berth coach. Then come the three stations, one per seat: the coupling (3.1), the craft (3.2) and the census (3.3). Three named edges join them, and each edge carries its question. The strip at the bottom recites the unit census — 3 content seats + this review = 4 lessons — and the world that carried them.',
    svg: ds3RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the map left to right, the way the unit was written. Each edge is a question with a priced answer. The first edge, the fixed-capacity door, asks: can growth be made cheap without giving up the structure? Chapter 2’s coach could not grow mid-journey, and its insert paid a 67-shift ripple for one new berth. The second edge, the discipline the coupling demands, asks how a walk, an insert, a delete and a reversal are executed without orphaning the rake — because the coupling’s cheapness holds only in disciplined hands. The third edge, sparseness in the index, asks where the cheap edit and the honest walk truly earn their keep in real ledger work. Three questions. Three answers. And the whole unit standing between them.',
  },

  {
    kind: 'para',
    text: 'A map earns its keep in revision by being self-testable. Try it now. Cover the plate and recite the stations: the coupling, the craft, the census — then uncover and check. Cover the edges and recite the questions: the fixed-capacity door, the discipline the coupling demands, sparseness in the index. Cover the chips and recite the witnesses: two re-couplings against 67 shifts, 4 hops to C5, M4-M3-M2-M1 with one head re-assignment, the sum and the product, 576 against 78. The unit fits on a page this way. And the page fits in a pocket — which is the whole point of drawing it.',
  },

  {
    kind: 'para',
    text: 'This review then moves in three steps, and the steps mirror the map. First, it walks the map edge by edge. Each question is recited, and the answer the unit banked comes with it, witnesses pinned to it. Second, it re-runs the witnesses themselves — every number the unit counted, re-walked exactly as it first appeared — and closes the step with the unit’s cost table on one plate, the two columns finally standing side by side. Third comes the craft census: the exam register drilled on the unit’s own witnesses, the week plan for consolidation set out day by day, and the doorstep into chapter 4 named and signed.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Say the unit back, whole',
    steps: [
      'Take the unit as four lessons — 3.1 The Linked Idea, 3.2 The Pointer Craft, 3.3 The Application Census, and this review. The census reads 3 + 1 = 4.',
      'So, re-walk 3.1: the coach as (data · next), the rake C1-C8 singly linked, the engine owning the head and the van’s back coupling null. Inserting X between C3 and C4 costs two re-couplings, C3 → X and X → C4, against the array’s 67 shifts.',
      'Now, re-walk 3.2: the header that makes head-inserts uniform, the prev · curr discipline, and the reversal. The reversal visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2), M4 (prev = M3) and leaves the rake reading M4-M3-M2-M1 with one head re-assignment.',
      'Check 3.3: the polynomials sum to 6 + 3x + 6x² and multiply to 8 + 6x + 22x² + 15x³ + 5x⁴. The grid census runs 576 dense against 78 sparse — 498 cells saved.',
      'Hence the unit in one line: the coupling buys the cheap edit and charges the walk, and sparseness in the index is where the purchase pays.',
    ],
    answer: 'The unit re-walked: the coupling declared, the craft drilled, the census run — 3 content seats + this review = 4 lessons.',
  },

  {
    kind: 'para',
    text: 'The next section takes the first step and walks the map’s edges one at a time. Each edge comes with its question, recited in full. The witnesses named here in passing are re-run properly in the section after — exactly as the unit first counted them. Nothing new is introduced anywhere in the process. The review trusts the unit’s own material, and its only added value is order.',
  },
]

/* ------------------------------------------------------------------ */
/* THE TWO-COLUMN COST PLATE — the whole unit priced on one board:     */
/* four questions (reach, insert, delete, search), each answered by   */
/* the array column and the linked column; the O(1) answers emerald,  */
/* the O(n) answers warning, every cell carrying its pinned witness  */
/* (PIN A02, A04, A05, A06, B09).                                      */
/* ------------------------------------------------------------------ */
function ds3RCostColumnsSvg(): string {
  const W = 760
  const H = 462
  const bar = (x: number, y: number, color: string, label: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="150" height="24" rx="5" fill="' + color + '"/>' +
    '<text x="' + (x + 75) + '" y="' + (y + 16.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
  const row = (
    y: number,
    q1: string,
    arrBar: string,
    arrWit: string,
    lnkBar: string,
    lnkWit: string
  ): string => {
    const arrColor = arrBar === 'O(1)' ? '#059669' : '#dc2626'
    const lnkColor = lnkBar === 'O(1)' ? '#059669' : '#dc2626'
    return (
      '<line x1="30" y1="' + y + '" x2="730" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>' +
      '<rect x="30" y="' + (y + 8) + '" width="190" height="56" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="125" y="' + (y + 40) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + q1 + '</text>' +
      bar(282, y + 16, arrColor, arrBar) +
      '<text x="357" y="' + (y + 58) + '" text-anchor="middle" font-size="12" fill="#334155">' + arrWit + '</text>' +
      bar(537, y + 16, lnkColor, lnkBar) +
      '<text x="612" y="' + (y + 58) + '" text-anchor="middle" font-size="12" fill="#334155">' + lnkWit + '</text>'
    )
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit cost table on one plate: four questions — reach, insert, delete, search — each priced on the array column and the linked column; the constant answers are drawn in emerald and the linear answers in warning red, each with its witness printed beneath." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The two columns, side by side — the unit’s cost table on one plate</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">Chapter 2’s array column and this unit’s linked column, priced on the same four questions.</text>' +
    '<rect x="30" y="64" width="190" height="30" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>' +
    '<text x="125" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the question asked</text>' +
    '<rect x="228" y="64" width="258" height="30" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>' +
    '<text x="357" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the array column (contiguous)</text>' +
    '<rect x="494" y="64" width="236" height="30" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>' +
    '<text x="612" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the linked column (coupled)</text>' +
    row(100, 'reach berth or coach k', 'O(1)', 'berth 37 — one stride', 'O(n)', 'C1 → C2 → C3 → C4 → C5 — 4 hops') +
    row(172, 'insert at a known place', 'O(n)', '67 shifts at berth 5 of 72', 'O(1)', 'two re-couplings — C3 → X, X → C4') +
    row(244, 'delete a known node', 'O(n)', 'the delete ripple — 67 shifts', 'O(1)', 'one re-direction — C3 → C4') +
    row(316, 'search an unsorted key', 'O(n)', 'the roll call walks the ledger', 'O(n)', 'searching Ck walks k couplings') +
    '<line x1="30" y1="388" x2="730" y2="388" stroke="#e2e8f0" stroke-width="1"/>' +
    '<text x="30" y="412" font-size="12" fill="#1e293b">the trade named: the coupling buys the cheap edit and charges the walk — no column wins both questions.</text>' +
    '<text x="30" y="436" font-size="12" fill="#64748b">emerald bars are the O(1) answers, warning bars the O(n) answers — each with its unit witness printed beneath.</text>' +
    '</svg>'
  )
}

export const blocks3Rb: Block[] = [
  { kind: 'heading', text: 'Edge by edge — the questions the unit asked' },

  {
    kind: 'para',
    text: 'Edge one runs from chapter 2’s array contract to the coupling, and its name is the fixed-capacity door. Here is the question it carries. Insertion is priced at a 67-shift ripple on the full 72-berth coach — so can growth be made cheap without giving up the structure? Lesson 3.1 answered by changing what a coach is. Not seventy-two berths in a contiguous slab. Instead: the pair (data · next) — its own berths and one coupling to the next coach. On that reading the 8-coach rake C1-C8 is a singly linked list. The engine owns the first coupling, the head. The guard van’s back coupling reads null. And the answer priced itself at once. Coupling a new coach X between C3 and C4 costs exactly two re-directions, C3 → X and X → C4. No berth moves. No ripple. That is $O(1)$ at a known node against the array’s $O(n)$.',
  },

  {
    kind: 'para',
    text: 'Edge two runs from the coupling to the craft, and its name is the discipline the coupling demands. The question: the linked column charges a walk for every access — reaching C5 from the engine crosses 4 couplings — so how are the edits executed safely, at speed, without orphaning the rake? Lesson 3.2 answered with discipline, not machinery. The header node makes head-inserts uniform, because everything is inserted after the engine. The two-pointer walk with prev and curr keeps a hand on the coach behind and the coach at hand. The **sentinel rule** says: a walk that overwrites the head pointer orphans the whole rake. And the reversal — the unit’s showpiece — turns the maintenance rake M1-M2-M3-M4 into M4-M3-M2-M1 with four coupling re-directions and one head re-assignment, and no coach moving in the siding. The craft is not decoration on the coupling. It is the rent the coupling charges for its cheapness.',
  },

  {
    kind: 'para',
    text: 'Edge three runs from the craft to the census, and its name is sparseness in the index. The question: a structure that charges a walk per access must earn its keep somewhere — where? Lesson 3.3 answered with the classic pair, and named the property they share: both are sparse in the index. A fare polynomial carries a node per term, and most exponents are absent — A(x) = 4 + 3x + x² keeps three nodes, and B(x) = 2 + 0x + 5x² either carries its zero honestly or drops to the two nodes [2, 5] by the design census. An off-season grid holds 576 cells and only 26 bookings. A sparse list of (coach, berth, PNR) triples pays 78 cells and saves 498. Where the index is mostly empty, the linked list sells exactly what the data has, and charges only for what is there. That is the whole of the third answer.',
  },

  {
    kind: 'list',
    items: [
      'Edge 1 — the fixed-capacity door: can growth be made cheap without giving up the structure? The coupling answers — (data · next), two re-couplings against 67 shifts.',
      'Edge 2 — the discipline the coupling demands: how do we walk, insert, delete and reverse without orphaning the rake? The craft answers — the header, prev · curr, the sentinel, the reversal.',
      'Edge 3 — sparseness in the index: where does the linked list earn its keep? The census answers — the fare polynomials and the sparse grid, both sparse in the index.',
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'Sparseness in the index',
    text: 'A structure is said to be **sparse in the index** if most of the positions its dense form would store are empty: most exponents absent from a polynomial, most cells empty in a booking grid. In five-year-old words: picture a huge egg tray with only a few eggs in it — the linked list writes down only the eggs, and skips the empty holes. Sparse-in-the-index data is where the linked list’s trade pays — the list stores only what exists, and walks only what it stores.',
  },

  { kind: 'heading', text: 'The witnesses re-run — every number walked again' },

  {
    kind: 'para',
    text: 'What is a witness, in this book’s sense? A number pinned to an event: the count of couplings re-directed, cells saved or hops walked, always in the structure’s own units. The unit banked a dozen of them. A review earns its keep by re-running each one exactly. Not approximately. Not from a memory of the idea. The number itself, in the order the seats pinned them. Do not worry if one has slipped your mind — that is exactly what this section is for. Walk them seat by seat, and check each landing against the concept map’s chips. The map names the witness. This section re-walks it.',
  },

  {
    kind: 'para',
    text: 'The insert witness. On the 5-coach rake, inserting X at position 3 gives C1 C2 C3 X C4 C5 — and the walk’s honesty is what the other coaches do: nothing. Two re-directions are paid, C3 → X and X → C4, and every other coach’s data cells are untouched. The array’s insert at berth 5 of the full 72-berth coach paid 67 shifts, with every berth behind the gap moving one place. The delete witness is the same honesty in reverse. Uncoupling X re-directs one link, C3 → C4, and X walks away — while the array’s delete at berth 5 shifted 67. So insert costs two couplings, delete costs one, and both are $O(1)$ at a known node. The array pays $O(n)$ for both edits. That asymmetry — two versus sixty-seven, one versus sixty-seven — is the number the whole unit was built to make believable.',
  },

  {
    kind: 'algorithm',
    title: 'The insert re-run — two re-directions at a known node',
    lines: [
      { code: 'X.next ← C3.next', note: 'X couples forward to C4 before anything is uncoupled — the rake is never broken, even mid-walk.' },
      { code: 'C3.next ← X', note: 'C3 re-couples to X; these two lines are the whole insert, $O(1)$ at a known node, against the array’s 67 shifts.' },
    ],
    note: 'The order matters: coupling X forward first keeps the tail reachable at every intermediate moment.',
  },

  {
    kind: 'algorithm',
    title: 'The delete re-run — one re-direction',
    lines: [
      { code: 'prev.next ← curr.next', note: 'The coach behind re-couples to the coach ahead; curr walks away. One link, $O(1)$ — against the array’s delete ripple of 67 shifts.' },
    ],
    note: 'The two-pointer discipline supplies prev and curr; the header node guarantees both exist even at the head.',
  },

  {
    kind: 'para',
    text: 'The access honesty. Reaching coach C5 from the engine walks the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling crossed. Chapter 2’s array reached berth 37 in a single stride, the address arithmetic chapter 1 priced as the $O(1)$ witness. So access on the coupled rake is $O(n)$ against the array’s $O(1)$. The search census generalises it: searching for coach Ck from the engine walks k couplings. And the binary search cannot ride a linked list at all — there is no mid to jump to, no arithmetic on the couplings. That is the honest cost of losing the arithmetic, and the unit never pretended otherwise. The PNR search of chapter 1, re-priced on couplings, walks.',
  },

  {
    kind: 'para',
    text: 'The null census. An 8-coach singly linked rake carries 8 couplings: 7 live, between the neighbours, and the guard van’s back coupling reading null — 8 = 7 + 1. Fitted doubly, the same rake carries 16: two couplings per coach, 14 live, and two nulls at the ends — the engine’s front and the van’s back — 16 = 14 + 2. And the empty rake is the head pointing at null. The empty list is one pointer, not nothing. That is the law that makes every insertion uniform and every walk’s termination test meaningful. The census looks like bookkeeping until a walk halts on it. Then it is the only line that matters.',
  },

  {
    kind: 'para',
    text: 'The reversal witness. The maintenance rake M1-M2-M3-M4 stands in the siding, head at M1. The walk runs with prev and curr. It visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes. When curr runs off the end, the head is re-assigned to prev — M4. The rake now reads M4-M3-M2-M1. The census: four coaches, four coupling re-directions, one head re-assignment, and not one coach moved in the siding — only the couplings turned. Now run the same walk on the fresh 5-coach drill N1-N5. It turns five couplings and leaves N5-N4-N3-N2-N1. The pattern scales by one re-direction per coach, and the head re-assignment is always exactly one.',
  },

  {
    kind: 'algorithm',
    title: 'The reversal walk — every coupling turned, one head re-assignment',
    lines: [
      { code: 'prev ← null', note: 'The walk starts empty-handed: no coach stands behind the head.' },
      { code: 'curr ← head', note: 'The engine’s first coupling hands over the first coach.' },
      { code: 'while curr ≠ null:', note: 'The walk runs to the van’s null coupling — every coach is visited exactly once.' },
      { code: '    next ← curr.next', note: 'Save the forward coupling before turning it — lose it and the rest of the rake is orphaned.' },
      { code: '    curr.next ← prev', note: 'The one re-direction of the visit: the coupling turns to face the coach behind.' },
      { code: '    prev ← curr · curr ← next', note: 'Both hands march one coach forward.' },
      { code: 'head ← prev', note: 'The one head re-assignment: the head now owns the old tail — M4 on the maintenance rake, N5 on the fresh drill.' },
    ],
    note: 'Census on M1-M4: four coaches, four coupling re-directions, one head re-assignment; the traverse is the traversal census itself, $O(n)$.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never lose the head',
    text: 'The sentinel discipline: a walk that overwrites the head pointer orphans the whole rake. Every coach behind the overwrite is unreachable — still coupled, but gone. So the guard always returns to the engine. Keep the head in a safe variable. Walk with prev and curr. And let the header node absorb the head-adjacent cases, so no special case ever re-couples the head itself.',
  },

  {
    kind: 'para',
    text: 'The doubly craft, recited. Two couplings per coach, front and back, give the rake its 16 links — and with them the backward walk. From C8 to C1 the guard crosses 7 hops, the mirror of the forward seven. Two couplings per coach means two ways to walk — forward and back. Deleting a known coach now costs $O(1)$ outright: two links re-directed, the neighbours re-coupled to each other, and no walk from the engine needed at all. The circular variant — the valley’s loop service, the van coupled back to the engine — never meets null. Its termination discipline changes from stop at null to stop at the head, the one honesty a loop demands. Every variant keeps the same ledger: count the links, count the turns, name the head.',
  },

  {
    kind: 'para',
    text: 'The fare polynomials, declared once more: A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x². Each is a linked coefficient list, one node per term, powers ascending. The sum walk merges the two lists in one pass, term by term. At the constant: 4 + 2 = 6. At the x-term: 3 + 0 = 3 — B’s zero riding honestly, no node skipped unless the stored list omits zeros. At the x²-term: 1 + 5 = 6. The sum reads 6 + 3x + 6x², and the merge has touched each list exactly once. That is the two-pointer discipline of lesson 3.2, applied to algebra.',
  },

  {
    kind: 'equation',
    latex: '(4 + 3x + x^2) + (2 + 0x + 5x^2) = 6 + 3x + 6x^2',
    note: 'The sum walk: one merge pass over both lists, aligned by exponent; B’s zero x-coefficient is carried honestly by the walk.',
  },

  {
    kind: 'para',
    text: 'The product walk is the cross-walk. Every term of A pairs with every term of B — 3 × 3 = 9 term-products — and the pairings collect by exponent. The constants give 4 · 2 = 8. The x-term gives 4 · 0 + 3 · 2 = 6. The x² pile collects 20 + 2: that is 4 · 5 = 20 from A’s constant against B’s x², plus 1 · 2 = 2 from A’s x² against B’s constant. The x³-term gives 3 · 5 = 15. And the x⁴-term gives 1 · 5 = 5. The product reads 8 + 6x + 22x² + 15x³ + 5x⁴ — five terms assembled from nine pairings, each pile walked once. So the sum is the merge, and the product is the census of pairings. Both are the coupled rake’s arithmetic on riders instead of berths.',
  },

  {
    kind: 'equation',
    latex: '(4 + 3x + x^2) \\times (2 + 0x + 5x^2) = 8 + 6x + 22x^2 + 15x^3 + 5x^4',
    note: 'The product walk: 3 × 3 = 9 term-products collected by exponent; the x² pile collects 20 + 2.',
  },

  {
    kind: 'para',
    text: 'The zero-term census closes the polynomial seat. Stored as a list of nonzeros only, B(x) = 2 + 0x + 5x² drops its 0x term and keeps two nodes — the list [2, 5]. That is a design census: a storage choice, not an arithmetic one. A new term then obeys the **insert-in-order discipline** — walk to your exponent’s place, then couple in there — keeping the list sorted by exponent. And two sorted lists merge by interleaving, which is exactly what the sum walk did. The choice table priced both storages. The array list gives $O(1)$ coefficient access, with exponent as index. The linked list gives $O(1)$ term insertion inside a sorted merge. The same two columns as chapter 2, applied to algebra.',
  },

  {
    kind: 'para',
    text: 'The sparse witness. The off-season reservation grid spans 8 coaches × 72 berths = 576 cells and holds 26 bookings. Dense storage pays for the whole board: 576 cells. A sparse list of (coach, berth, PNR) triples pays 26 × 3 = 78 — the 498-cell saving priced. The density law reads the margin: sparse wins while entries stay under one third of the cells. The off-season grid sits at 26/576 = 4.5 percent, far under the one-third line at 192 = 576 ÷ 3. The timetable witness runs the same census on a smaller board: 7 days × 6 slots = 42 cells holding 9 services — dense 42 against sparse 9 × 3 = 27, the 15-cell saving. Two boards, one law. Can you say why each booking costs three cells? One cell for the coach, one for the berth, one for the PNR. And the law is worth reciting as a formula.',
  },

  {
    kind: 'formula',
    name: 'The sparse break-even',
    latex: '\\text{sparse wins while } e < \\frac{c}{3}',
    note: 'Entries e against cells c — keep e under one cell in three. The off-season grid sits at 26 against its line 192 = 576 ÷ 3; the winter timetable at 9 against 14 = 42 ÷ 3; the fresh 6 × 8 board at 5 against 16 = 48 ÷ 3.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The density law',
    text: 'Sparse storage wins while entries stay under one third of the cells — the break-even of three cells per triple against one cell per dense slot. At 26 of 576, the off-season grid is nowhere near its line of 192. At 9 of 42, the timetable is still under its line of 14. And the census must be re-run whenever the bookings thicken, because past the line the dense board wins.',
  },

  {
    kind: 'table',
    caption: 'The unit’s witness ledger — every pinned number on one row, seat by seat.',
    head: ['Witness', 'The number, re-run exactly', 'The seat that pinned it'],
    rows: [
      ['the insert witness', 'two re-couplings — C3 → X and X → C4 — against the array’s 67 shifts', '3.1 the linked idea'],
      ['the insert walk', 'C1 C2 C3 X C4 C5 — the other coaches never moved', '3.1 the linked idea'],
      ['the delete witness', 'one re-direction, C3 → C4 — the array’s delete shifted 67', '3.1 the linked idea'],
      ['the access honesty', '4 hops to C5 — against one stride to berth 37', '3.1 the linked idea'],
      ['the null census', 'singly 8 = 7 + 1; doubly 16 = 14 + 2; the empty list is one pointer', '3.1 the linked idea'],
      ['the reversal census', 'M4-M3-M2-M1 — four re-directions, one head re-assignment', '3.2 the pointer craft'],
      ['the backward walk', 'C8 → C1 in 7 hops on the doubly linked rake', '3.2 the pointer craft'],
      ['the sum walk', 'A + B = 6 + 3x + 6x² — one merge pass, the zero riding honestly', '3.3 the application census'],
      ['the product walk', '8 + 6x + 22x² + 15x³ + 5x⁴ — 9 term-products, the x² pile 20 + 2', '3.3 the application census'],
      ['the sparse census', '576 vs 78 — 498 cells saved; 26/576 = 4.5% under the line 192', '3.3 the application census'],
      ['the timetable census', '42 vs 27 — 9 services on a 7 × 6 board, 15 cells saved', '3.3 the application census'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The unit’s cost table on one plate. Four questions — reach, insert, delete, search — each priced on both columns. The emerald bars are the O(1) answers; the warning bars are the O(n) answers. Beneath each bar sits its unit witness: berth 37 in one stride, the 67 shifts at berth 5 of 72, the two re-couplings C3 → X and X → C4, the 4-hop walk to C5, the one re-direction C3 → C4, and the k-coupling search.',
    svg: ds3RCostColumnsSvg(),
  },

  {
    kind: 'para',
    text: 'And so the two columns stand side by side, as the chapter promised at its opening. The array column: access $O(1)$, insert $O(n)$, delete $O(n)$. The linked column: access $O(n)$, insert $O(1)$ at a known node, delete $O(1)$ at a known node. Neither column wins both questions. And the unit’s honesty is that no structure in this book ever will — the trade is named, priced, and now recited on one plate. What remains is the craft census: how the examination actually tests this unit, and how a week of consolidation should be spent before the next door opens.',
  },
]

/* ------------------------------------------------------------------ */
/* THE FRESH REVERSAL DRILL (solution figure) — the 5-coach rake      */
/* N1-N5 before the walk, the five-hop ledger with prev named at      */
/* every visit and one coupling turned per visit, and the after-      */
/* state N5-N4-N3-N2-N1 with the head re-assigned to N5 (PIN R05).    */
/* ------------------------------------------------------------------ */
function ds3RReversalDrillSvg(): string {
  const W = 920
  const H = 470
  const strip = (y: number, labels: string[], color: string, headNote: string): string => {
    let out =
      '<rect x="28" y="' + y + '" width="58" height="30" rx="15" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="57" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">head</text>' +
      '<text x="28" y="' + (y - 6) + '" font-size="12" fill="#64748b">' + headNote + '</text>' +
      '<line x1="88" y1="' + (y + 15) + '" x2="104" y2="' + (y + 15) + '" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="113,' + (y + 15) + ' 104,' + (y + 10.5) + ' 104,' + (y + 19.5) + '" fill="' + color + '"/>'
    for (let i = 0; i < labels.length; i++) {
      const x = 116 + i * 116
      out +=
        '<rect x="' + x + '" y="' + y + '" width="54" height="30" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
        '<rect x="' + (x + 54) + '" y="' + y + '" width="30" height="30" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.5"/>' +
        '<text x="' + (x + 27) + '" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + labels[i] + '</text>' +
        '<circle cx="' + (x + 69) + '" cy="' + (y + 15) + '" r="3" fill="' + color + '"/>'
      if (i < labels.length - 1) {
        out +=
          '<line x1="' + (x + 86) + '" y1="' + (y + 15) + '" x2="' + (x + 104) + '" y2="' + (y + 15) + '" stroke="' + color + '" stroke-width="2"/>' +
          '<polygon points="' + (x + 114) + ',' + (y + 15) + ' ' + (x + 105) + ',' + (y + 10.5) + ' ' + (x + 105) + ',' + (y + 19.5) + '" fill="' + color + '"/>'
      }
    }
    const lastX = 116 + (labels.length - 1) * 116
    out +=
      '<line x1="' + (lastX + 86) + '" y1="' + (y + 15) + '" x2="' + (lastX + 100) + '" y2="' + (y + 15) + '" stroke="#94a3b8" stroke-width="2"/>' +
      '<polygon points="' + (lastX + 108) + ',' + (y + 15) + ' ' + (lastX + 100) + ',' + (y + 11) + ' ' + (lastX + 100) + ',' + (y + 19) + '" fill="#94a3b8"/>' +
      '<rect x="' + (lastX + 112) + '" y="' + y + '" width="54" height="30" rx="6" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="' + (lastX + 139) + '" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" fill="#64748b">null</text>'
    return out
  }
  const ledgerRow = (cy: number, n: number, text: string): string =>
    '<circle cx="48" cy="' + cy + '" r="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>' +
    '<text x="48" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="72" y="' + (cy + 4) + '" font-size="12" fill="#1e293b">' + text + '</text>'
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh reversal drill: the five-coach rake N1 to N5 before the walk with the head at N1; the five-hop ledger with prev named at every visit and one coupling turned per visit; and the after-state N5 N4 N3 N2 N1 with the head re-assigned to N5." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="36" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh reversal drill — the 5-coach rake N1-N5 turned in the siding</text>' +
    '<text x="36" y="46" font-size="12" fill="#64748b">Five coaches, five coupling re-directions, one head re-assignment — no coach moves; only the couplings turn.</text>' +
    strip(84, ['N1', 'N2', 'N3', 'N4', 'N5'], '#2563eb', 'BEFORE — head at N1, every coupling forward') +
    '<text x="36" y="150" font-size="12" font-weight="700" fill="#1e293b">the walk, hop by hop — prev named at every visit, one coupling turned per visit</text>' +
    ledgerRow(168, 1, 'visit N1 · prev = null → turn N1’s coupling to null · prev ← N1') +
    ledgerRow(198, 2, 'visit N2 · prev = N1 → turn N2’s coupling to N1 · prev ← N2') +
    ledgerRow(228, 3, 'visit N3 · prev = N2 → turn N3’s coupling to N2 · prev ← N3') +
    ledgerRow(258, 4, 'visit N4 · prev = N3 → turn N4’s coupling to N3 · prev ← N4') +
    ledgerRow(288, 5, 'visit N5 · prev = N4 → turn N5’s coupling to N4 · prev ← N5 · curr = null — halt') +
    '<text x="36" y="322" font-size="12" font-weight="700" fill="#059669">the census — 5 coaches · 5 coupling re-directions · 1 head re-assignment: head ← N5</text>' +
    strip(362, ['N5', 'N4', 'N3', 'N2', 'N1'], '#059669', 'AFTER — the head re-assigned to N5, every coupling turned') +
    '<text x="36" y="428" font-size="12" fill="#64748b">the after-state reads N5-N4-N3-N2-N1 — the guard now walks N5 → N4 → N3 → N2 → N1 and meets null behind N1.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH SPARSE DRILL (solution figure) — the 6 × 8 = 48-cell    */
/* off-season board with 5 bookings lit, and the census panel: the    */
/* dense 48-cell bar against the 15-cell sparse bar of five triples,  */
/* the 33-cell saving, and this board's one-third line 48 ÷ 3 = 16    */
/* (PIN R06; the line derived in one step from the pinned 48).        */
/* ------------------------------------------------------------------ */
function ds3RSparseDrillSvg(): string {
  const W = 760
  const H = 348
  const litCells: [number, number][] = [
    [1, 2],
    [2, 6],
    [3, 0],
    [4, 4],
    [5, 7],
  ]
  let grid = ''
  let booking = 1
  for (let r = 0; r < 6; r++) {
    grid +=
      '<text x="40" y="' + (84 + r * 26 + 16) + '" text-anchor="end" font-size="12" fill="#64748b">R' + (r + 1) + '</text>'
    for (let c = 0; c < 8; c++) {
      const x = 46 + c * 26
      const y = 84 + r * 26
      const isLit = litCells.some((p) => p[0] === r && p[1] === c)
      if (isLit) {
        grid +=
          '<rect x="' + x + '" y="' + y + '" width="24" height="24" fill="#059669" stroke="#059669" stroke-width="1"/>' +
          '<text x="' + (x + 12) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + booking + '</text>'
        booking++
      } else {
        grid +=
          '<rect x="' + x + '" y="' + y + '" width="24" height="24" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
      }
    }
  }
  let colLabels = ''
  for (let c = 0; c < 8; c++) {
    colLabels +=
      '<text x="' + (46 + c * 26 + 12) + '" y="76" text-anchor="middle" font-size="12" fill="#64748b">' + (c + 1) + '</text>'
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh sparse drill: a six by eight board of forty-eight cells with five bookings lit, and the census panel beside it — the dense bar of forty-eight cells against the sparse bar of fifteen, the thirty-three cell saving, and the one-third line at sixteen." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh sparse drill — the 6 × 8 off-season board</text>' +
    '<text x="30" y="46" font-size="12" fill="#64748b">48 cells, 5 bookings: the dense board pays 48, the sparse triple list pays 15 — 33 cells saved.</text>' +
    colLabels +
    grid +
    '<text x="46" y="264" font-size="12" fill="#334155">the board — 6 rows × 8 columns = 48 cells, 5 lit</text>' +
    '<rect x="300" y="64" width="430" height="212" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>' +
    '<text x="316" y="88" font-size="12" font-weight="700" fill="#1e293b">the storage census</text>' +
    '<rect x="316" y="102" width="300" height="24" rx="5" fill="#dc2626"/>' +
    '<text x="466" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">dense — 48 cells</text>' +
    '<rect x="316" y="140" width="94" height="24" rx="5" fill="#059669"/>' +
    '<text x="363" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">15</text>' +
    '<text x="420" y="157" font-size="12" fill="#1e293b">sparse — 5 triples × 3 = 15</text>' +
    '<text x="316" y="190" font-size="12" fill="#334155">one (coach, berth, PNR) triple per booking — 3 cells each</text>' +
    '<text x="316" y="212" font-size="12" fill="#334155">the saving: 48 − 15 = 33 cells</text>' +
    '<text x="316" y="234" font-size="12" fill="#334155">the one-third line here: 48 ÷ 3 = 16 — 5 bookings sit far under</text>' +
    '<text x="316" y="256" font-size="12" fill="#64748b">the lit cells: (R2,C3) · (R3,C7) · (R4,C1) · (R5,C5) · (R6,C8)</text>' +
    '<text x="46" y="316" font-size="12" fill="#64748b">the same census as the 576-cell grid, on one small board — sparse wins far under its one-third line.</text>' +
    '</svg>'
  )
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the exam register and the week plan' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 syllabus — Programming and Data Structures — tests this unit through standing families. The review’s last craft job is to name them plainly. Reversal after-state traces: given a list and a sequence of re-couplings, the examination asks what the list reads afterwards — the **after-state**, what the list reads when the dust settles, not the mechanism. Pointer-rewiring multiple-choice questions: which two assignments insert a node, which single assignment deletes one, and what a botched walk orphans. Sparse-cell counting: given a grid and a booking census, price dense against sparse and name the saving. And polynomial addition walks: merge two coefficient lists term by term and read the sum. Every family is answered by a witness this unit already re-ran. The register drills recognition, not new material.',
  },

  {
    kind: 'para',
    text: 'An after-state trace is answered with a table in the head, three columns wide: curr, prev, and the coupling turned. Take the composite the register loves. The rake C1 C2 C3 C4 C5 takes X between C3 and C4 — and then C4 is uncoupled. The insert re-directs two links, C3 → X and X → C4, leaving C1 C2 C3 X C4 C5. The delete then re-directs one link, X → C5, and C4 walks away. The final rake reads C1 C2 C3 X C5, and the census runs two re-directions plus one — three link writes in all, with no coach moved at any point. That discipline is the unit’s whole craft in miniature: name prev and curr, count the re-directions, recite the after-state.',
  },

  {
    kind: 'table',
    caption: 'The composite trace, drawn as the register wants it read — one row per edit, the after-state named each time.',
    head: ['The edit', 'The re-directions paid', 'The rake reads afterwards'],
    rows: [
      ['insert X between C3 and C4', 'two links — C3 → X and X → C4', 'C1 C2 C3 X C4 C5'],
      ['delete C4', 'one link — X → C5', 'C1 C2 C3 X C5'],
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register, drilled',
    text: 'Four families, one drill set. Reversal traces — re-run M1-M4 and the fresh N1-N5 until the after-state is a reflex. Pointer rewiring — the two-line insert, the one-line delete, the seven-line reversal. Sparse counting — 576 vs 78, 42 vs 27, and the fresh 48 vs 15. Polynomial walks — the merge to 6 + 3x + 6x² and the cross-walk to 8 + 6x + 22x² + 15x³ + 5x⁴. And remember: the examination recycles witnesses, not surprises.',
  },

  {
    kind: 'para',
    text: 'The cost table is the unit’s final recitation — both columns at once — because the examination prices structures exactly this way. Reach the k-th berth or coach: the array answers in one stride, berth 37, while the linked rake walks — 4 hops to C5. Insert at a known place: the array ripples 67 shifts at berth 5 of 72; the coupling pays two re-directions. Delete a known node: the array ripples again; the coupling re-directs one link, C3 → C4. Search an unsorted key: linear on both — the roll call on the ledger, k couplings to Ck on the rake — and the binary search rides neither the couplings nor an unsorted column. Two columns, four questions, no column winning both. That is the recitation.',
  },

  {
    kind: 'table',
    caption: 'The cost table recited — the unit’s whole argument in eight cells.',
    head: ['The question', 'The array column', 'The linked column'],
    rows: [
      ['reach the k-th berth or coach', 'O(1) — berth 37 in one stride', 'O(n) — 4 hops to C5'],
      ['insert at a known place', 'O(n) — 67 shifts at berth 5 of 72', 'O(1) — two re-couplings, C3 → X and X → C4'],
      ['delete a known node', 'O(n) — the delete ripple, 67 shifts', 'O(1) — one re-direction, C3 → C4'],
      ['search an unsorted key', 'O(n) — the roll call', 'O(n) — searching Ck walks k couplings'],
    ],
  },

  {
    kind: 'para',
    text: 'A unit closes better on a schedule than on a mood, so the review sets one: a consolidation week, one sitting per day. Every day re-runs witnesses rather than re-reading prose. The plan assumes the hour a day this book has asked for throughout. If you must skip a day, halve everything first — because spacing beats cramming on every census of learning this author trusts. Each day names its seat, its witnesses, and its drill. And the last day is this review itself.',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Day 1 — Lesson 3.1 re-walked: recite the node as (data · next), the insert walk C1 C2 C3 X C4 C5, the 4-hop access to C5, and the null census 8 = 7 + 1; then re-price the 67-shift contrast from memory.',
      'Day 2 — Lesson 3.1 closed: the delete witness (one re-direction, C3 → C4), the empty-rake law, and the cost table’s second column written out blank and filled from recall.',
      'Day 3 — Lesson 3.2 re-walked: the header node, the prev · curr discipline, and the reversal M1-M2-M3-M4 traced on paper with prev named at every visit — the after-state M4-M3-M2-M1 until it is a reflex.',
      'Day 4 — Lesson 3.2 closed: the doubly census 16 = 14 + 2, the 7-hop backward walk, the known-coach delete at O(1), and the circular loop service’s stop-at-head discipline.',
      'Day 5 — Lesson 3.3 re-walked: the sum 6 + 3x + 6x² and the product 8 + 6x + 22x² + 15x³ + 5x⁴, each walked term by term on paper; the zero-term census [2, 5].',
      'Day 6 — Lesson 3.3 closed: the sparse census 576 vs 78 (498 saved), the one-third line 192, and the timetable 42 vs 27; then the fresh drills — N1-N5 reversed and the 6 × 8 board priced 48 vs 15.',
      'Day 7 — this review re-read whole, the quiz re-taken cold, and the exercises re-worked; the doorstep to chapter 4 named.',
    ],
  },

  { kind: 'heading', text: 'The doorstep — Stacks and Queues' },

  {
    kind: 'para',
    text: 'Every unit of this book ends at a signed door, and unit 3’s reads: chapter 4, Stacks and Queues. The two shapes return from chapter 1’s ADT contract as old friends. The plate dispenser at the wayside canteen: the last plate stacked is the first plate served. The tea-stall line: the first passenger in line is the first passenger served. You have stood in a line like that yourself. What changes at this doorstep is implementation. Chapter 1 named the contracts. Chapter 4 builds each on BOTH structures this book now owns. The stack rides an array ring — a fixed plate column with the top pointer marching. And equally, it rides a linked chain of coaches: each new plate couples at the head in $O(1)$, the coupling’s cheap insert doing exactly the work it was bought for.',
  },

  {
    kind: 'para',
    text: 'The unit’s trade, in other words, does not close at this door. It becomes the choosing. An array-backed queue on a ring gives $O(1)$ service at both ends — but it pays the fixed capacity chapter 2 priced, the honesty the coupling answered. A linked queue grows coach by coach with no 67-shift fear, and pays the walk wherever a mid-list edit is asked for. Stacks and queues only ever touch the ends — which is exactly why both structures serve them so well. Chapter 4’s first job is to price that service on both columns, the same two columns this unit just recited. The coupling answers the fixed-capacity honesty. That sentence, walked for a whole unit, is the doorstep’s inscription.',
  },

  {
    kind: 'para',
    text: 'The unit closes as it opened, on a count. Four lessons: the linked idea that declared the coupling, the pointer craft that disciplined it, the application census that found the work it pays for, and this review that recited all three. The GATE S4 lens, recited whole: reversal traces, pointer rewiring, sparse-cell counting and polynomial walks are the standing families — and every one of them is answered by a number this unit pinned. Now the railway rests. The rake couples at C8’s null. The maintenance rake stands reversed in its siding. The polynomials are filed. The off-season grid is priced. Chapter 4 boards: the plate dispenser and the tea-stall line wait at the platform, and both structures this book owns are about to serve them.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the fresh reversal drill',
    steps: [
      'Take the fresh 5-coach rake N1-N2-N3-N4-N5 in the siding, the head at N1. The guard starts with prev = null and curr = N1.',
      'So, the walk visits N1 (prev = null), N2 (prev = N1), N3 (prev = N2), N4 (prev = N3) and N5 (prev = N4), turning each coupling to face the coach behind it.',
      'Now, count the turns: N1’s coupling to null, N2’s to N1, N3’s to N2, N4’s to N3, N5’s to N4 — five coupling re-directions, exactly one per visit.',
      'Check the halt: curr runs past N5 to null, and the head is re-assigned to prev — the drill’s one head re-assignment, head ← N5.',
      'Hence the after-state reads N5-N4-N3-N2-N1: five coaches, five re-directions, one head re-assignment, and no coach moved in the siding.',
    ],
    answer: 'The after-state is N5-N4-N3-N2-N1, with the head at N5 — five coupling re-directions and one head re-assignment.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit mattered',
    text: 'Chapter 1 priced the probe. Chapter 2 priced the stride. And chapter 3 priced the coupling. Together, the three prices are the whole subject in miniature: every structure to come — stacks, queues, trees, tables, graphs — is a standing answer to the question this unit learned to ask. What does one edit cost? And what does one access cost?',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A new coach X must ride between C3 and C4 on the coupled rake. What does the insert cost? And what did chapter 2’s array pay for the comparable edit?',
        options: [
          'One re-direction — C3 → C4 — because a link is a link, insert or delete alike.',
          'Two re-directions and 67 shifts — the coupling and the array pay the same for their edits.',
          'Four re-directions — C3 → X, X → C4, C4 → C3 and X → C5, turning every neighbouring coupling.',
          'Two re-directions — C3 → X and X → C4 — while chapter 2’s array paid 67 shifts for its berth-5 insert on the full 72-berth coach.',
          'Seventy-two re-directions — every berth of the full coach moves one place.',
        ],
        answer: 3,
        explain: 'The insert witness pins it. Coupling X between C3 and C4 re-directs exactly two links, C3 → X and X → C4, and the other coaches never move — their data cells are untouched. That is why the walk on the 5-coach rake reads C1 C2 C3 X C4 C5. Option 0 quotes the delete witness: uncoupling X re-directs one link, C3 → C4, but that is the price of removal, not of insertion. Option 1 splices the array’s price onto the linked edit — the 67 shifts belong to the contiguous column alone, and the contrast between two links and 67 shifts is the whole point the unit pinned. Option 2 double-counts and invents re-directions: the neighbours’ own couplings are never touched, and C4 → C3 would turn a coupling backwards. Option 4 counts berths, not links — the full 72-berth coach moves its berths only in the array’s ripple, never on the coupled rake.',
      },
      {
        q: 'The maintenance rake M1-M2-M3-M4 is reversed in the siding. What does the walk cost? And what does the rake read afterwards?',
        options: [
          'Four coaches each move one place; the rake still reads M1-M2-M3-M4 with the head at M1.',
          'The rake reads M4-M3-M2-M1 after the four coaches are physically re-arranged — the only way to reverse a list.',
          'Four coupling re-directions and one head re-assignment; the rake reads M4-M3-M2-M1, and no coach moved.',
          'One re-direction — the head is simply re-assigned to M4, and the couplings need no change.',
          'Eight re-directions — every coupling of the rake turns twice, once on the way out and once on the way back.',
        ],
        answer: 2,
        explain: 'The reversal walk visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes — four re-directions. When curr runs off the end, the head is re-assigned to prev, M4: the rake reads M4-M3-M2-M1. Option 0 keeps the forward order and moves coaches, when the census’s whole point is that no coach moves — only the couplings turn. Option 1 reaches the right after-state by the wrong mechanism: physical re-arrangement is exactly what the reversal never needs, and the siding never touches a wheel. Option 3 forgets that each coupling must actually be turned — a head re-assignment alone leaves M4’s coupling pointing at null, so the walk from M4 would orphan the other three coaches. Option 4 doubles the count: each coupling turns exactly once, one re-direction per visited coach, and the head re-assignment is the single extra write.',
      },
      {
        q: 'Recite the coupling census for the 8-coach rake — first singly linked, then the same rake fitted doubly.',
        options: [
          'Singly 8 couplings, all live; doubly 16, all live — the nulls are bookkeeping, not links.',
          'Singly 8 = 7 live + the van’s null; doubly 16 = 14 live + 2 nulls — the engine’s front and the van’s back.',
          'Singly 7 = 7 live + 0 nulls; the van’s null is not a coupling and is not counted.',
          'Doubly 16 = 15 live + 1 null; only the van’s back coupling ends in null.',
          'Doubly 64 = every coach coupled to every other coach, plus the two nulls at the ends.',
        ],
        answer: 1,
        explain: 'Each of the 8 coaches carries exactly one coupling in the singly case: the 7 between neighbours run live, and the guard van’s back coupling reads null — the census 8 = 7 + 1. Fitted doubly, each coach carries two couplings, front and back: 14 live links and 2 nulls — the engine’s front and the van’s back — for 16 = 14 + 2. Option 0 denies the very nulls the walk terminates on; the van’s null coupling is a real link field, the thing the while-loop tests. Option 2 drops it from the count for the same bad reason — the null is the eighth coupling, present and decisive. Option 3 forgets the engine’s front null on the doubly rake: both ends must terminate. Option 4 describes a complete graph, not a list — a doubly linked coach couples to its two neighbours, never to every coach on the rake, so 64 pairings do not exist.',
      },
      {
        q: 'The fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² walk their sum as linked coefficient lists. What does the merge produce? And how does B’s zero x-coefficient ride?',
        options: [
          '6 + 3x + 6x² — the merge walks both lists once, term by term, and the zero rides honestly.',
          '8 + 6x + 22x² + 15x³ + 5x⁴ — every term of A pairs with every term of B in a cross-walk.',
          '6 + 3x + 6x² — but only after the merge skips B’s zero node and revisits it on a second pass.',
          '6 + 3x + 6x⁴ — the exponents add across the walk, term against term.',
          '2 + 3x + 6x² — the merge keeps B’s constant as its own and appends A’s coefficients.',
        ],
        answer: 0,
        explain: 'Aligned by exponent, the merge adds 4 + 2 = 6 at the constant, 3 + 0 = 3 at the x-term and 1 + 5 = 6 at the x²-term. So the sum reads 6 + 3x + 6x² in one pass over both lists, with B’s zero x-coefficient riding honestly. Option 1 quotes the product walk: 3 × 3 = 9 term-products is the cross-walk’s arithmetic, not the merge’s — a sum never pairs term against term across exponents. Option 2 invents a skip-and-revisit: when the stored list carries the zero, the merge simply adds it where it stands; dropping zeros is the storage census (the list [2, 5], two nodes), a design choice and never a merge step. Option 3 adds exponents — coefficient walks add coefficients while the exponents stay aligned, or the alignment is lost. Option 4 keeps B’s constant 2 instead of summing 4 + 2, a merge that read only one of its two lists.',
      },
      {
        q: 'The off-season reservation grid spans 8 coaches × 72 berths = 576 cells and holds 26 bookings. Price dense against sparse, and name the break-even line.',
        options: [
          'Dense 576 against sparse 26 — each booking costs one cell in the triple list.',
          'Dense 576 against sparse 26 × 3 = 78 — 498 cells saved — and sparse wins while entries stay under the one-third line 192 = 576 ÷ 3.',
          'Dense 576 against sparse 78, but the break-even sits at 26 entries — the current census is the line itself.',
          'Dense 42 against sparse 27 — 15 cells saved — the winter timetable’s census, carried across.',
          'Dense 576 against sparse 78, with a saving of 488 cells.',
        ],
        answer: 1,
        explain: 'A sparse list pays one (coach, berth, PNR) triple per booking — 26 × 3 = 78 cells against the board’s 576. So the saving is 576 − 78 = 498 cells. The density law keeps sparse the winner while entries stay under one third of the cells, and 576 ÷ 3 = 192 names that line, with the grid sitting at 26/576 = 4.5 percent, far under. Option 0 forgets the triple — each booking costs three cells, not one, which is the whole arithmetic of the census. Option 2 mistakes the current count for the break-even: 192 is the line, 26 the census, and conflating them loses the margin the law needs. Option 3 quotes the timetable witness — 7 × 6 = 42 cells, 9 services, 27 sparse, 15 saved — a different board carried across by mistake. Option 4 slips the subtraction: 576 − 78 = 498, not 488.',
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
            q: 'Recite the insert witness on the coupled rake. A new coach X must ride between C3 and C4. Count the re-directions and name them. Then walk the 5-coach rake afterwards, and contrast chapter 2’s array price.',
            solution: [
              'Take the rake as coupled — each coach carrying its berths and one coupling — and the task: X rides between C3 and C4.',
              'So, the guard re-couples C3’s link from C4 to X, and couples X’s fresh link to C4: exactly two re-directions, C3 → X and X → C4.',
              'Now, on the 5-coach rake the whole walk reads C1 C2 C3 X C4 C5 — the other coaches never moved, and their data cells were never touched.',
              'Check the contrast: chapter 2’s insert at berth 5 of the full 72-berth array paid 67 shifts, every berth behind the gap moving one place.',
              'Hence the linked insert costs two re-directions at a known node, $O(1)$, against the array’s 67-shift ripple, $O(n)$.',
            ],
            answer: 'Two re-couplings — C3 → X and X → C4 — giving the walk C1 C2 C3 X C4 C5; the array paid 67 shifts.',
          },
          {
            q: 'An 8-coach rake runs singly linked; its twin runs doubly linked. Recite the coupling census for both, and state the empty-rake law.',
            solution: [
              'Take the singly linked rake: 8 coaches, each carrying exactly one coupling.',
              'So, 7 couplings run live between neighbours — C1 to C2 through C7 to C8 — and the guard van’s back coupling reads null: the census is 8 = 7 + 1.',
              'Now, the doubly linked twin carries two couplings per coach, front and back: 14 run live and two ends sit null — the engine’s front and the van’s back — so 16 = 14 + 2.',
              'Check the empty rake: the engine with no coaches is the head pointing at null — the empty list is one pointer, not nothing.',
              'Hence the census reads singly 8 = 7 + 1 and doubly 16 = 14 + 2, and the empty list is one pointer.',
            ],
            answer: 'Singly 8 = 7 live + 1 null; doubly 16 = 14 live + 2 nulls; the empty list is the head pointing at null.',
          },
          {
            q: 'Walk the reversal of the maintenance rake M1-M2-M3-M4: name prev at every visit, state the after-state, and give the census.',
            solution: [
              'Take the siding and the rake M1-M2-M3-M4, the head at M1, and the walk starting with prev = null, curr = M1.',
              'So, the walk visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes.',
              'Now, when curr runs past M4 to null the walk halts, and the head is re-assigned to prev — M4 — so the rake reads M4-M3-M2-M1.',
              'Check the census: four coaches, four coupling re-directions, one head re-assignment — and no coach moved in the siding, only the couplings turned.',
              'Hence the after-state is M4-M3-M2-M1 with the head at M4, at the price of four re-directions and one head re-assignment.',
            ],
            answer: 'The rake reads M4-M3-M2-M1 with the head at M4 — four coupling re-directions and one head re-assignment, no coach moved.',
          },
          {
            q: 'B(x) = 2 + 0x + 5x² is stored as a linked list of nonzero terms, one node per term, powers ascending. Recite the stored list and its node count, and name the discipline a new term obeys.',
            solution: [
              'Take B’s declared coefficient list [2, 0, 5] — one node per term, powers ascending.',
              'So, the stored list keeps only the nonzeros: the constant node 2 and the x²-node 5, reading [2, 5] — 2 nodes.',
              'Now, a new term obeys the insert-in-order discipline: it walks to its exponent’s place and couples in there — a 7x³ node walks past the x² node and couples in after it.',
              'Check the sum ride: when the declared list carries the zero instead, the merge still walks both lists once and the zero rides honestly — the design census names the storage choice.',
              'Hence B stores [2, 5] — 2 nodes — and every new term inserts in exponent order.',
            ],
            answer: 'The stored list is [2, 5] — 2 nodes — and new terms insert in exponent order by the insert-in-order discipline.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the access: the guard must reach coach C5 from the engine. Walk the couplings, contrast the array, and state the search census for coach Ck.',
            solution: [
              'Take the engine at the head — the engine owns the first coupling — and the target C5.',
              'So, the walk crosses the couplings C1 → C2 → C3 → C4 → C5: 4 hops, one per coupling.',
              'Now, the array column reached berth 37 in a single stride — the address arithmetic chapter 1 priced — so access is $O(n)$ against $O(1)$, the honest trade.',
              'Check the search census: searching for coach Ck from the engine walks k couplings, and the binary search cannot ride a linked list — there is no mid to jump to.',
              'Hence the access to C5 pays 4 hops, and search on the coupled rake is linear — the price of losing the arithmetic.',
            ],
            answer: 'Reaching C5 pays 4 hops (C1 → C2 → C3 → C4 → C5) against the array’s one stride to berth 37; searching Ck walks k couplings, and no binary search rides the couplings.',
          },
          {
            q: 'The fresh drill: a 5-coach rake N1-N5 must be reversed in the siding. Walk the reversal hop by hop with prev named at every visit, give the census, and state the after-state.',
            solution: [
              'Take N1-N2-N3-N4-N5 with the head at N1, and the walk starting at prev = null, curr = N1.',
              'So, the walk visits N1 (prev = null), N2 (prev = N1), N3 (prev = N2), N4 (prev = N3) and N5 (prev = N4), turning each coupling to face its predecessor.',
              'Now, each visit re-directs exactly one coupling — N1’s to null, then N2’s to N1, N3’s to N2, N4’s to N3 and N5’s to N4 — five re-directions in all, and when curr runs past N5 the head is re-assigned to N5.',
              'Check the census: 5 coaches, 5 coupling re-directions, 1 head re-assignment — and no coach moved in the siding.',
              'Hence the after-state reads N5-N4-N3-N2-N1, with the head at N5.',
            ],
            answer: 'Five coupling re-directions and one head re-assignment; the after-state reads N5-N4-N3-N2-N1 with the head at N5.',
            figures: [
              {
                caption: 'The fresh reversal drill drawn whole. Before the walk: the rake N1-N5 with the head at N1. Then the five-hop ledger, with prev named at every visit and one coupling turned per visit. After the walk: the after-state N5-N4-N3-N2-N1, with the head re-assigned to N5 and the new null behind N1.',
                svg: ds3RReversalDrillSvg(),
              },
            ],
          },
          {
            q: 'The 8-coach rake is re-fitted doubly linked. Recite the link census, price the backward walk from C8 to C1, and price the delete of a known coach.',
            solution: [
              'Take the doubly linked rake: two couplings per coach, front and back.',
              'So, the census reads 16 = 14 + 2 — fourteen live couplings and two nulls, the engine’s front and the van’s back.',
              'Now, the backward walk from C8 to C1 crosses the back-couplings one at a time — 7 hops, the mirror of the forward seven.',
              'Check the delete: deleting a KNOWN coach costs $O(1)$ — two links re-directed, the neighbours re-coupled to each other, and no walk from the engine needed.',
              'Hence the doubly rake carries 16 links, walks backwards in 7 hops, and deletes a known coach at $O(1)$.',
            ],
            answer: '16 = 14 live + 2 nulls; the backward walk C8 → C1 costs 7 hops; a known coach deletes at O(1) with two links re-directed.',
          },
          {
            q: 'The fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² ride their linked lists. Walk the sum, then walk the product, and account for the x² pile.',
            solution: [
              'Take the two lists, one node per term, powers ascending: A as 4, 3, 1 and B as 2, 0, 5.',
              'So, the sum merge walks both lists once, term by term: 4 + 2 = 6, 3 + 0 = 3, 1 + 5 = 6 — the sum reads 6 + 3x + 6x², with B’s zero x-coefficient riding honestly.',
              'Now, the product cross-walk pairs every term of A with every term of B — 3 × 3 = 9 term-products — and collects by exponent: the constants give 4 · 2 = 8; the x-term gives 4 · 0 + 3 · 2 = 6; the x² pile collects 4 · 5 = 20 plus 1 · 2 = 2, that is 20 + 2; the x³-term gives 3 · 5 = 15; the x⁴-term gives 1 · 5 = 5.',
              'Check the product string: 8 + 6x + 22x² + 15x³ + 5x⁴ — five terms assembled from the nine pairings.',
              'Hence the sum is 6 + 3x + 6x² and the product is 8 + 6x + 22x² + 15x³ + 5x⁴, with the x² pile at 20 + 2.',
            ],
            answer: 'A + B = 6 + 3x + 6x² (one merge pass, the zero riding honestly); A × B = 8 + 6x + 22x² + 15x³ + 5x⁴ from 9 term-products, the x² pile collecting 20 + 2.',
          },
          {
            q: 'The winter timetable is a 7-day × 6-slot matrix holding 9 services. Price dense against sparse, and name the saving.',
            solution: [
              'Take the board: 7 days × 6 slots = 42 cells, 9 of them services.',
              'So, dense storage pays the whole board — 42 cells — whether or not the slots run empty.',
              'Now, the sparse list pays one (day, slot, service) triple per service: 9 × 3 = 27 cells.',
              'Check the saving: 42 − 27 = 15 cells — the timetable witness.',
              'Hence dense 42 against sparse 27, the 15-cell saving — and 9 services sit under this board’s one-third line at 14 = 42 ÷ 3.',
            ],
            answer: 'Dense 42 against sparse 9 × 3 = 27 — the 15-cell saving, with 9 services under the line 14 = 42 ÷ 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh drill: a 6 × 8 off-season board holds 5 bookings. Price dense against sparse, name the saving, and set this board’s one-third line.',
            solution: [
              'Take the board: 6 rows × 8 columns = 48 cells, with 5 bookings lit on it.',
              'So, dense storage pays the board itself — 48 cells.',
              'Now, the sparse list pays one (coach, berth, PNR) triple per booking: 5 × 3 = 15 cells.',
              'Check the saving and the line: 48 − 15 = 33 cells saved, and the one-third line for this board sits at 48 ÷ 3 = 16 — the 5 bookings sit far under it.',
              'Hence dense 48 against sparse 15 — the 33-cell saving, with the break-even at 16 bookings.',
            ],
            answer: 'Dense 48 against sparse 5 × 3 = 15 — the 33-cell saving — with the board’s one-third line at 48 ÷ 3 = 16 bookings.',
            figures: [
              {
                caption: 'The fresh sparse drill. The 6 × 8 = 48-cell off-season board with five bookings lit, and the census panel beside it: the dense 48-cell bar against the 15-cell sparse bar of five triples, the 33-cell saving, and this board’s one-third line at 48 ÷ 3 = 16.',
                svg: ds3RSparseDrillSvg(),
              },
            ],
          },
          {
            q: 'Exam-register trace: on the 5-coach rake C1-C5, coach X is first coupled between C3 and C4, and then C4 is uncoupled. Recite every re-direction and the final rake.',
            solution: [
              'Take the rake C1 C2 C3 C4 C5 and the two edits in their order.',
              'So, the insert re-directs two links — C3 → X and X → C4 — and the rake reads C1 C2 C3 X C4 C5, no coach moved.',
              'Now, the delete of C4 re-directs one link, X → C5: the guard uncouples C4 and lets its neighbours re-couple to each other, and C4 walks away.',
              'Check the mechanism against the pinned delete: uncoupling a coach re-directs one link, exactly as C3 → C4 did when X left — here the link behind C4 is X’s, so the re-direction reads X → C5.',
              'Hence the final rake reads C1 C2 C3 X C5 — two re-directions then one, three link writes in all, and no coach moved at any point.',
            ],
            answer: 'Insert: C3 → X and X → C4 (the rake reads C1 C2 C3 X C4 C5); delete: X → C5 — the final rake reads C1 C2 C3 X C5.',
          },
          {
            q: 'Recite the unit’s cost table from memory: price access, insert and delete on both columns, add the search row, and name the trade in one sentence.',
            solution: [
              'Take the two columns as chapter 2 left the first and this unit filled the second: the array column and the linked column.',
              'So, the array column prices access $O(1)$ — one stride to berth 37 — insert $O(n)$ — 67 shifts at berth 5 of 72 — and delete $O(n)$ — the same ripple.',
              'Now, the linked column prices access $O(n)$ — 4 hops to C5 — insert $O(1)$ at a known node — two re-couplings, C3 → X and X → C4 — and delete $O(1)$ at a known node — one re-direction, C3 → C4.',
              'Check the search row: linear on both — the roll call on the ledger, k couplings to Ck on the rake — and the binary search rides neither the couplings nor an unsorted column.',
              'Hence the trade: the coupling buys the cheap edit and charges the walk — no column wins both questions.',
            ],
            answer: 'Array: access O(1), insert O(n), delete O(n); linked: access O(n), insert O(1), delete O(1) at a known node; search O(n) on both — the coupling buys the cheap edit and charges the walk.',
          },
        ],
      },
    ],
  },
]


const lesson3R: Lesson = {
  id: 'ds-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: [
          'The unit recited: the coupling, the craft, the census',
          'The concept map: three stations, three named edges',
          'The witnesses re-run: every pinned number walked again',
          'The craft census: the reversal and pointer-rewiring GATE register',
          'The ch.4 doorstep: the plate dispenser and the tea-stall line return',
  ],
  objectives: [
          'Recite the two-column cost table with every witness',
          'Re-walk the reversal M4-M3-M2-M1 and the fresh N1-N5 drill',
          'Re-run the polynomial walks: the sum 6 + 3x + 6x², the product 8 + 6x + 22x² + 15x³ + 5x⁴',
          'Re-run the sparse census: 576 vs 78, the line 192, the timetable 42 vs 27',
          'Name the doorstep: stacks and queues on the array ring and the linked couplings',
  ],
  prerequisites: ['ds-the-linked-idea', 'ds-pointer-craft', 'ds-application-census'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks3Ra,
    ...blocks3Rb,
    ...blocks3Rc,
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'linked-lists',
  title: 'Linked Lists',
  summary: 'Coaches join by couplings. That is the linked idea. It buys cheap inserts. It pays with slow hops. The chapter walks singly and doubly linked lists. It trains the pointer craft: the header node, the two hands, the big reversal. Then it counts two classic jobs: adding polynomials and taming sparse matrices.',
  status: 'complete',
  lessons: [
  lesson31,
  lesson32,
  lesson33,
  lesson3R
  ],
  plannedLessons: [],
}
