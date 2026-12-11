import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 2 ended at a door, and the door had a number on it: seventy-two. The array’s coach — C2, seventy-two berths poured as one unbroken slab — could read any berth in a single computed stride, and that stride was the quietest superpower of the book so far: berth 37 rode at $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$, one multiplication and one addition from the berth number alone. But the same slab charged brutally for rearrangement. A late booking that wanted berth 5 of the sold-out coach re-seated sixty-seven records — the ripple, $72 - 5 = 67$ — and a would-be seventy-third passenger was refused at the door outright, because a slab poured at seventy-two slots cannot grow mid-journey. Lesson 2.1 stood at that refusal and pointed forward through it: chapter 3 would answer the capacity charge. This lesson walks through the door.',
  },

  {
    kind: 'para',
    text: 'The answer, it turns out, has been rolling past that door for the entire book. Chapter 2 drew coach C2 as a slab of berths, but it also let slip, almost in passing, that C2 is one of eight — that the train is a rake of coaches, C1 through C8, coupled in a line behind an engine. Look at the rake as a whole, the way the shunter looks at it rather than the way a passenger does, and a second structure appears. Each coach carries its own berths — its payload, its data — and, at its rear, one coupling aimed at the next coach down the line. The engine carries no berths at all; what it carries is the first coupling, the one that reaches C1. And at the far end, the guard van C8’s rear coupling hangs unattached, aimed at nothing. The reservation system that could not grow a seventy-third berth inside C2 has never once had trouble growing a train: the railway fetches another coach and couples it in.',
  },

  {
    kind: 'para',
    text: 'Name the structure precisely, because it is the second fundamental structure of this book. A singly linked list is a chain of nodes in which the linear order is determined by a pointer stored in each node — never by where the nodes sit in memory. Each node carries two things: a data field (for a coach, its berths — seventy-two of them, the same 4-byte PNR records chapter 2 poured into its slab) and a next field (the rear coupling — a stored pointer aimed at the next node). One external pointer, held outside the chain, is aimed at the first node: the head — on our railway, the coupling the engine owns. The last node’s next field is the written value null — the van’s dangling coupling. Eight coaches, eight nodes, one head: the rake of the Amba Valley Railway is a singly linked list, almost embarrassingly literally.',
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
    text: 'A linked list is a chain of nodes joined by stored pointers, and the contract has exactly three clauses. NODE-BORNE ORDER: each node carries its data and one pointer to the next node — the sequence is stored in the nodes, never in their addresses. ONE DOOR: a single external pointer, the head, gives access to the chain; there is no other way in. A WRITTEN END: the last node’s pointer is the value null, and every walk tests for it. Chapter 2’s slab promised contiguity, fixed capacity and computed access; this contract promises none of those three — and every price in this lesson is exactly what each refusal is worth.',
  },

  {
    kind: 'para',
    text: 'Pause on the first clause, because the whole chapter hangs on it. On chapter 2’s slab, adjacency was geometry: berth $i + 1$ began exactly where berth $i$ ended, four bytes along, and nothing anywhere was stored to say so — the address itself was the position, which is why berth 37 could be computed, and why the slab never spent a byte on links between its records. On the rake, adjacency is data. The coaches stand wherever the siding had room for them; C4’s address tells you nothing whatsoever about C5, and the only thing in the world that says *C5 follows C4* is the pointer stored inside C4’s own rear coupling. Order that is stored can be re-directed; order that is geometry must be shifted. That single difference — stored order against geometric order — is the root of every price this lesson prints.',
  },

  {
    kind: 'para',
    text: 'It is worth one paragraph of machine honesty, in the spirit of the ground texts, to say what a coupling physically is: a stored address. A pointer variable does not hold the next coach — it holds where the next coach stands, exactly as a berth number is not a passenger but names the berth that holds one. Following a coupling is therefore two machine steps: read the address out of the current node’s next field, then go to that address. Memory, as the computer-systems ground text sees it, is a flat street of numbered bytes, and a linked list spends one field of every node buying an address on that street. There is nothing more magical about a coupling than a number that names a place — and every walk in this lesson is the discipline of following such numbers one at a time.',
  },

  {
    kind: 'para',
    text: 'The clause the array paid for is simply absent here. The slab was poured at seventy-two slots at build time, and its door policy — refuse the seventy-third — followed from that one decision. The rake was never poured at all: the railway couples coaches as traffic demands, and each new coach stands wherever the siding has room, because a coupling does not care where its target stands. Growing a linked list means claiming one node from the free store and directing two pointers at it; there is no declared capacity to exceed. Overflow, in the linked world, occurs only when the free store itself runs out of room — when the siding has no coach left to give — and for a reservation ledger that grows all day, that difference is the entire sale.',
  },

  {
    kind: 'figure',
    caption: 'The coupled rake: eight coaches drawn as the list they are — each node a pair of cells, its berths (the data, panel) beside one rear coupling (the next, blue). The engine owns the head, the only door into the chain; the live couplings C1→C2 through C7→C8 are the stored order; the van C8’s rear coupling is written null. The census: 8 couplings = 7 live + 1 null, with the head a separate pointer beside them — and a doubly coupled rake would carry 16 = 14 + 2.',
    svg: ds31CoupledRakeSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure the way chapter 2 taught you to read a structure drawing — with suspicion. Every node is two cells, and the second cell is the toll: the coupling field rides inside the node, paid in every coach whether the rake is full or empty, while the slab spent not one byte on adjacency. The arrows are not decoration; each is the value of one next field, and there is exactly one road into C2 — the pointer stored in C1. The van’s coupling is drawn dashed to a null chip because it is not the absence of a value; it is a written value, the end of the chain made testable. And notice what is not drawn: any relationship at all between where a coach stands and where its successor stands. The diagram could scatter its nodes anywhere on the page and remain true — that is the point.',
  },

  {
    kind: 'para',
    text: 'Where does this structure sit in the frame chapter 1 built? Lesson 1.2 published the List contract — five verbs: access, length, search, insert, delete — and pinned two futures on its plate; chapter 2 priced the array future to the last shift. This lesson prices the second future, and the plan follows the verbs on which the two structures disagree. First the insert witness: what it costs to couple a coach in — two pointer writes, set against the sixty-seven shifts of chapter 2’s ripple — and its mirror, the one-write delete. Then the access honesty: what it costs to reach the fifth coach — a walk of four couplings against the slab’s single stride — and why the binary search cannot ride a list at all. Then the cost table’s second column stands beside its first, and the trade is named in one sentence. The lesson closes with the null census, the empty-rake law and the examination lens, and stands at the door of lesson 3.2’s pointer craft.',
  },

  {
    kind: 'para',
    text: 'One more property deserves a name now, because the next lesson works it hard. Unhook the engine’s coupling from C1 and re-aim it at C2: what remains is a seven-coach linked list, exactly as lawful as the eight-coach one — a head aimed at C2, a chain running on to the same van, a null at the same end. A linked list is its own tail: remove the first node and you hold a smaller linked list, never a broken one. This recursive character is the shape of every walk in this lesson — compare at the coach in hand, then repeat on the remainder — and it is why list-processing code so often reads as one small step plus a smaller copy of the same problem.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1’s second future, arriving on time',
    text: 'Lesson 1.2 pinned two futures for one List contract and printed the array’s prices as a deliberately unearned preview — access $O(1)$, head insert $O(n)$ — until chapter 2 walked its witnesses. This lesson earns the second column: insert at a known node $O(1)$, witnessed by two re-couplings; access $O(n)$, witnessed by the four-coupling walk to C5. By the end, both columns of the cost table stand side by side, every cell carrying a witness you have walked yourself — and the trade between them is not a winner’s podium but a price list.',
  },
]
