import type { Lesson } from '../../src/data/library/types'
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
    text: 'Watch the linked list do the one thing the array did worst. It is the off-peak Tuesday service — light traffic — and the valley line runs a short rake of five coaches, C1 through C5: the engine’s head aimed at C1, four live couplings between the coaches, the van C5’s rear coupling at null. Mid-morning the traffic office calls: the festival forecast has grown, and coach X — fresh from the siding, berths empty, coupling unattached — must join the rake between C3 and C4. On chapter 2’s slab, the equivalent request re-seated sixty-seven records. Watch what it costs here.',
  },

  {
    kind: 'para',
    text: 'The shunter walks to C3 and performs exactly two acts. First, X’s own rear coupling — which was aimed at nothing — is aimed at C4: the newcomer learns its successor, and inherits the road ahead. Second, C3’s rear coupling — which was aimed at C4 — is re-aimed at X: the coach behind learns its new successor. That is the entire edit. The rake now reads C1 C2 C3 X C4 C5, six coaches long, and no other value anywhere in the structure has changed: the engine’s head still aims at C1, C1’s coupling still aims at C2, C2’s still aims at C3, C4’s still aims at C5, and the van — C5, on this short rake — still ends the chain at null. Two pointer writes. Count them: two.',
  },

  {
    kind: 'para',
    text: 'Now count what did not happen, because that is where the price lives. C1 did not move. C2 did not move. C4 and C5 did not move — not one berth, not one 4-byte record, not one address changed for any of them. The array had to re-seat a block of records because its geometry leaves no alternative: making room at position five means pushing every record behind it one slot along, all the way to the tail. The linked list stores its order in pointers, and a pointer can be re-aimed without touching what it points at. Room is not made by shoving the house down the street; it is made by re-directing the road around the newcomer — the newcomer is handed the old road, and the coach behind is handed the newcomer.',
  },

  {
    kind: 'table',
    caption: 'The coupling ledger of the insert — every pointer of the five-coach rake, before and after X couples between C3 and C4. Two rows are written; five are untouched, and the coach bodies are never read at all.',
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
    text: 'Write the two lines in the wrong order — P.coupling ← X before X.coupling ← P.coupling — and watch the rake break. The moment C3’s coupling is re-aimed at X, the address of C4 is overwritten: no pointer in the world aims at C4 or C5 any more. They have not moved — they are still coupled to each other, still full of records — but they are unreachable: orphaned. This is the classic pointer bug of linked-list work, and its moral is a discipline worth building into your fingers: never overwrite a pointer you have not already copied somewhere else. The newcomer inherits the road first; the road is re-aimed second.',
  },

  {
    kind: 'figure',
    caption: 'The insert witness: coach X (violet) couples between C3 and C4 of the five-coach rake — exactly two re-directed couplings, numbered 1 and 2 (amber), with the retired C3→C4 coupling ghosted out above; C1, C2, C4 and C5 never move. Beneath it, ghosted, chapter 2’s answer to the same request: the berth-5 ripple, 67 shifts (72 − 5) into berths 6..72 of the 72-berth slab. Two pointer writes against sixty-seven record re-seatings.',
    svg: ds31InsertWitnessSvg(),
  },

  {
    kind: 'para',
    text: 'Hold the two halves of the figure against each other, because this contrast is the heart of the chapter. Above: the rake’s answer — two amber arrows, two pointer writes, no payload touched, the retired coupling ghosted out above the newcomer. Below: the slab’s answer to the same request — the ripple chapter 2 walked in full, sixty-seven records shoved one berth along, sixty-seven reads and sixty-seven writes, and on a full coach a seventy-third booking refused outright. Same request, same position in the sequence, prices two worlds apart: $O(1)$ against $O(n)$. And note the honesty in the smaller print: the array can refuse for capacity — the slab cannot grow — while the linked list’s only refusal is the siding running out of coaches. The edit the array feared has become the edit the list cannot even feel.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the insert — coach X between C3 and C4',
    steps: [
      'Take the off-peak rake as it rolls: five coaches, C1 C2 C3 C4 C5, the engine’s head at C1, every coupling aimed at the next coach, and the van C5’s coupling at null.',
      'So, couple X in: X’s rear coupling is aimed at C4 — the newcomer inherits the road ahead — and C3’s coupling is re-aimed from C4 to X. Those are the only two writes.',
      'Now, read the rake front to back: the head boards C1, the couplings run C1 → C2 → C3 → X → C4 → C5, and the van still ends the chain at null — the after-state reads C1 C2 C3 X C4 C5.',
      'Check what never moved: C1, C2, C4 and C5 — not one berth, not one record, not one address changed for them; their couplings still aim exactly where they aimed before.',
      'Hence the census: two re-couplings, zero shifts, six coaches where five rolled — against the slab’s 67 shifts ($72 - 5$) for a berth-5 insert on the full coach; insert at a known node is $O(1)$.',
    ],
    answer: 'Two pointer writes — X.coupling ← C4 and C3.coupling ← X — give C1 C2 C3 X C4 C5 with no coach moved; the array’s same-position insert re-seated 67 records, $O(n)$.',
  },

  {
    kind: 'para',
    text: 'An honest qualifier must be pinned to that price before it is printed anywhere: the $O(1)$ insert is an insert at a known node. The shunter was already standing at C3 — the pointer to the coach behind the gap was in hand. If the request had read merely *put X fourth in the rake*, and nobody held C3, the walk to C3 would be extra work, and that walk is the next section’s subject. The cost table’s row, when this lesson prints it, will say insert-at-known-node, and the qualifier is not decoration; it is the difference between a constant and a walk. What the structure guarantees is that once the position is in hand, the edit itself never grows with the rake.',
  },

  {
    kind: 'para',
    text: 'One insert needs no walk at all, and it is worth naming because the next lesson depends on it. Coupling a coach directly behind the engine — making it the new first coach — is the same two writes with P replaced by the head itself: X’s coupling is aimed at the old first coach, and the engine’s head is re-aimed at X. No traversal is ever needed, because the head is by definition always in hand. This is why a list that grows at the front — a stack of dirty plates, a feed of incoming bookings — is the linked list’s most natural customer, and it is why the ground texts splice their newcomer at the head: the front is the one position that never needs finding.',
  },

  {
    kind: 'para',
    text: 'That evening the festival forecast shrinks again, and X is wanted elsewhere. Uncoupling it is the insert run backwards, minus a write: the shunter, standing at C3, re-aims C3’s coupling from X to C4 — one pointer write — and X rolls back to the siding. The rake reads C1 C2 C3 C4 C5 again, and nothing else changed. Chapter 2’s mirror is exact: deleting berth 5 of the full slab closed ranks behind it with the same sixty-seven shifts the insert had paid. One re-direction against sixty-seven — the delete witness, and the second half of the trade.',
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
    text: 'Two footnotes to the delete, both of them craft rather than cost. First, the predecessor: on a singly linked rake, deleting C4 itself is not one write, because the coupling that must turn is C3’s — the coach in front owns the pointer — so the walk must reach the coach behind the target; and a request to delete the first coach must instead turn the engine’s head, re-aiming it from C1 to C2, which is still one write, but a different pointer. Lesson 3.2’s header-node craft exists to make these cases uniform. Second, the siding: X does not vanish when it uncouples; the memory it occupies returns to the free store — in C, by an explicit release; in Java, when the collector sweeps. A coupling still aimed at a departed coach is a dangling pointer, and following it leads into whatever now stands on the siding — the classic silent corruption. The list’s craft is pointer hygiene.',
  },

  {
    kind: 'para',
    text: 'Notice, finally, what the two witnesses never touch: payload. No berth moved, no record was read or rewritten, and no coach body — seventy-two berths at four bytes, the same 288 bytes chapter 2 poured as a slab — went anywhere. The array’s edits move data because its geometry demands it; the list’s edits move addresses because its order is stored. The sale improves as payloads grow: re-aiming one pointer costs the same whether a coach carries seventy-two berths or a full pantry car, while the slab’s ripple re-seats every byte behind the gap. With small records the difference is a constant factor; with large ones it is the whole decision — the ground texts’ standing advice to move pointers rather than records, here in railway uniform.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Two writes in, one write out',
    text: 'The edit census of the singly linked list, priced on the rake: insert after a known coach — 2 pointer writes; delete a known coach with its predecessor in hand — 1 pointer write; both $O(1)$, both independent of the rake’s length. The array’s same-position edits: 67 shifts in ($72 - 5$) and 67 shifts out — $O(n)$, growing with the coach, 71 demanded at the head. The price did not vanish between the structures; it moved from the edit verbs to the read verbs — which is the next section, exactly.',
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
    text: 'Ask the rake the question chapter 2’s slab answered in its sleep. A conductor with a manifest wants one thing: the fifth coach — C5, where the festival party rides. On the slab this request is arithmetic: berth 37’s record was one computed read, $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$, one multiplication and one addition from the berth number alone. On the rake the request is a walk. The engine’s head points at C1 — following it boards the walk onto the first coach — and from C1 the only road is the couplings: C1’s coupling delivers C2, C2’s delivers C3, C3’s delivers C4, and C4’s at last delivers C5. Four couplings, four hops, one coach at a time. There is no stride anywhere on a rake.',
  },

  {
    kind: 'para',
    text: 'Why can no arithmetic shortcut the walk? Because the address no longer knows the position. On the slab, berth 37 rode at $\\mathrm{base} + 144$ precisely because it stood thirty-six record widths in — the address was the position, printed in bytes. On the rake, the coaches stand wherever the siding had room when they were coupled; C4’s address does not encode C5’s, and the only place C5’s address exists in the entire structure is inside C4’s next field. A machine could compute the middle of a slab because a slab is one object with a base and a width; a rake is eight objects joined by stored numbers, and the stored numbers must be read one at a time, in order, because each one is the only key to the next.',
  },

  {
    kind: 'list',
    items: [
      'The coaches stand wherever the siding had room — an address on the rake carries no order, so no arithmetic can compute *the fifth* from *the first*.',
      'The address of each coach exists in exactly one place — its predecessor’s next field — so there is no directory to consult, only the road itself.',
      'Reaching a node therefore means reading the pointer that names it, and each such read hands you exactly one new node: the walks run one coupling at a time, in order, from the head.',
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
    text: 'Price the walk as a class, because that is what the cost table will print. Reaching the k-th coach follows $k - 1$ couplings — four for C5 — and the worst request on the eight-coach rake is the van itself: C8, seven couplings away, the whole live road. On a rake of $n$ coaches the worst walk is $n - 1$ hops and the average is about half that, but the register does not grade on averages: access on a linked list is $O(n)$, against the slab’s $O(1)$. The quietest superpower of chapter 2 — the computed read — is precisely what the coupling cannot buy. That is the honesty this section owes: the structure that made insertion two writes made every positional read a walk.',
  },

  {
    kind: 'para',
    text: 'Searching generalises the walk, and chapter 1’s oldest census returns to be re-priced. The by-name scan of chapter 1 hunted Indrayani — ninth on the roster — through nine probes, one comparison per record until the match. On the rake the same hunt runs on couplings: the search starts at the head, boards C1, compares what it finds, and follows one coupling at a time until the target’s coach is reached or the van’s null ends the road. A search that finds its target on coach Ck has followed k couplings from the engine — the boarding read first, then the couplings of C1 through C$_{k-1}$ — with a comparison at every landing. A target on the van costs the whole road; an absent target costs the whole road plus the null. Searching is linear, $O(n)$, always: it is the access walk with its eyes open.',
  },

  {
    kind: 'para',
    text: 'And the jewel of the sorted array is structurally unavailable here. Binary search worked because the middle of a sorted slab is an address: compute it, stride there, compare, halve. On a linked list the middle coach is not an address — it is a place four hops from the engine on the eight-coach rake, reachable only by walking. A binary search that must walk to its middle pays the whole access price at every halving: reach the middle in 4 hops, compare, reach the new quarter in more hops, and the logarithm drowns in the walking. Sortedness cannot buy the stride back, because sortedness is a property of the payloads, and the stride was a property of the slab. That is the honest cost of losing the arithmetic: the search census is linear, permanently.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sorting the list does not unlock binary search',
    text: 'The classic learner’s error: sort the linked list, then expect $O(\\log n)$ search. The sort is real — the payloads can ride in order, and lesson 3.3 will keep polynomial terms in exactly such an order — but binary search needs random access, and the list has none: every jump to the middle is a walk from the engine. Searching a sorted linked list still walks one coupling at a time; the order helps a scan stop early, nothing more. On the cost table the search row reads $O(n)$ for the linked list beside the array’s $O(n)$ linear scan — or $O(\\log n)$ when the sorted slab lends its arithmetic. Random access is the slab’s property, and no ordering of the payloads can rent it.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the access — the fifth coach from the engine',
    steps: [
      'Take the request as the conductor makes it: coach C5, the fifth from the engine — no berth arithmetic exists anywhere on a rake, so the only road is the couplings.',
      'So, board: the engine’s head is read, and it hands the walk C1 — the boarding read, one pointer followed before any coach-to-coach hop happens.',
      'Now, hop: C1’s coupling delivers C2, C2’s delivers C3, C3’s delivers C4, and C4’s delivers C5 — four coupling hops, each a read of one stored address and a jump to where it aims.',
      'Check the ledger: one boarding read plus four hops — five pointer reads and one payload read to stand at C5 — while the slab read berth 37 as $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ in one stride.',
      'Hence the class: reaching Ck costs $k - 1$ coupling hops (four for C5, seven for the van C8), so access on an $n$-coach rake is $O(n)$ against the slab’s $O(1)$ — the trade’s other shoulder.',
    ],
    answer: 'The walk to C5: the boarding read plus four coupling hops — C1 → C2 → C3 → C4 → C5 — against the slab’s one stride to berth 37 (base + 144): access $O(n)$ versus $O(1)$.',
  },

  { kind: 'heading', text: 'The cost table’s second column — the trade named' },

  {
    kind: 'para',
    text: 'Now both structures have earned their prices, and the table can carry both columns. Chapter 2 printed the array’s rows with witnesses: access $O(1)$ — berth 37 in one stride; insert $O(n)$ — the 67-shift ripple at berth 5 of the full coach, with the 73rd booking refused; delete $O(n)$ — the same ripple closing ranks, the tail delete a lone $O(1)$. This lesson adds the second column with its own witnesses: access $O(n)$ — four couplings to C5, seven to the van; insert-at-known-node $O(1)$ — the two re-couplings; delete-known-node $O(1)$ — the single re-direction. Read the rows as traded prices, not as verdicts: the two columns are mirror images, and the mirror is the point.',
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
    text: 'Say the trade in one sentence, because it is the heart of the chapter: the coupling buys the cheap insert and the cheap delete, and charges for them with the walk — every read by position pays what every edit stopped paying. Neither column wins; they price different verbs. A reservation ledger that grows all day and is only ever read front to back should ride a linked list; a festival roster, fixed at seventy-two berths and read by berth number all afternoon, belongs on the slab. The data structures course is not a catalogue of good and bad structures — it is a price list, and the engineer’s job is to match the bill to the verbs the workload actually performs.',
  },

  {
    kind: 'para',
    text: 'The table is honest about time; be honest about space too. The slab spent not one byte on order — contiguity made adjacency free, seventy-two berths at 4 bytes, 288 bytes of payload and nothing else. The rake spends one pointer field per node, always: 8 couplings on the eight-coach rake, 7 live and the van’s null, whether the rake carries a full festival or rolls empty-benched. The pointer is overhead — bytes spent on structure rather than payload — and it is the standing price of storing the order. A doubly coupled rake, counted below, spends two. The space column is the time column’s quiet twin: contiguous structures pack, linked structures pay per link.',
  },

  {
    kind: 'para',
    text: 'And one machine honesty, named lightly as chapter 2 named it: locality. Walking a slab in order walks memory in order — the cache keeps a neighbourhood hot, and the walk rides it. Walking a rake follows addresses that were handed out wherever the siding had room: consecutive hops may land at opposite ends of memory, and every miss is paid in full. The computer-organisation texts own the cache’s whole hierarchy; this book only records the standing result — the slab is the best locality citizen there is, and the linked list is a citizen of nowhere in particular — and moves on. Locality is the third column nobody prints on the cost table, and the array wins it without entry.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The second column, priced and pinned',
    text: 'Linked access $O(n)$ — four couplings to C5, seven to the van, $k - 1$ to the k-th coach. Insert at a known node $O(1)$ — two re-couplings. Delete a known node $O(1)$ — one re-direction. Beside them, the array’s column: access $O(1)$ — berth 37 in one stride; insert $O(n)$ — 67 shifts at berth 5; delete $O(n)$ — 67 closing. The trade named: the coupling buys the cheap edit and charges the walk; the geometry buys the computed read and charges the ripple.',
  },

  { kind: 'heading', text: 'The null coupling and the empty rake — the census and the door ahead' },

  {
    kind: 'para',
    text: 'Close the lesson with the census that makes the structure precise, because examinations and interviews both live on these counts. The eight-coach rake carries exactly eight couplings — one per coach, since the coupling is a field of the node: seven live, C1 through C7 each aiming at a successor, and the van C8’s aimed at null. The null is not the absence of a pointer; it is a written value, the end of the chain made testable, and every walk in this lesson has been testing for it in silence — *while curr ≠ null* is the loop that ends a rake. Beside the eight stands the engine’s head, a ninth pointer but not a coach coupling: the door, not a link. Count them on your fingers before any examination: 8 = 7 + 1.',
  },

  {
    kind: 'para',
    text: 'The valley also runs doubly coupled rakes — each coach carries a front coupling beside its rear one — and the census doubles: 8 coaches × 2 = 16 couplings, of which 14 are live, and two hang null: the front coupling at the engine’s end of the first coach, and the van’s rear. The doubly linked craft is lesson 3.2’s subject — the backward walk, the $O(1)$ delete of a known coach without first hunting its predecessor — but its census belongs here, because the counting habit is the same: every pointer field is either an address or the written null, and the arithmetic of the structure is the arithmetic of those fields. Double the fields, double the census, and note what the doubling buys: a road that runs both ways.',
  },

  {
    kind: 'para',
    text: 'And the strangest census is the emptiest. An engine rolls out with no coaches coupled at all: what does the reservation system hold? Not nothing — one pointer. The head, aimed at null: the empty list is a pointer, not an absence. This deserves a moment of respect, because it is what makes the structure total. The empty rake can be tested — is the head null? It can be walked — the walk stops at once. And it can be inserted into, by the same two writes as any other insert: X’s coupling takes the head’s current target (null, so X becomes the van), and the head takes X. Uniformity is the deeper virtue: the empty case is not a special case, and code that handles the general insert handles the first coach for free.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — pointer after-states',
    text: 'GATE CSE Section 4, Programming and Data Structures, examines exactly this lesson’s furniture: the after-state of a re-coupling sequence (given three pointer writes, what does the list read?), the link counts of insert and delete (2 and 1 on a singly linked list — and which link changes: the predecessor’s), the $O(1)$ against $O(n)$ classification of access and edit, and the null-termination walks. When a question shows you pointer-assignment lines, redraw the rake and follow the arrows with a pencil — the examination loves the state after the writes, and the discipline is always the same two questions: which pointer was overwritten, and who still aims at the orphan.',
  },

  {
    kind: 'para',
    text: 'The linked idea is now priced, but it is not yet crafted. Walking a real rake demands more discipline than this lesson needed: a header node that makes the head-insert uniform; the two-pointer walk, one hand on the coach behind and one on the coach at hand; the reversal that turns the maintenance rake M1 through M4 around, coupling by coupling, without losing the head; the sentinel; the doubly and circular variants the valley runs. That craft is lesson 3.2. Lesson 3.3 then spends the idea twice on real work — the fare polynomials and the off-season sparse booking grid — where the linked list sells sparseness at the price of the walk. And chapter 4 waits at the platform with the first structures that ride either rail: the stack and the queue, the plate dispenser and the tea-stall line, implemented on the slab and on the couplings both. The cost table now has two columns; the rest of this book fills in the rows.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'What makes the eight-coach rake a linked list — where does the order of the coaches live?',
        options: [
          'In stored pointers — each coach carries its berths and one rear coupling aimed at the next coach; the coaches’ addresses carry no order at all',
          'In the coaches’ addresses — the railway always parks C2 a fixed distance after C1, so position is computable',
          'In the engine — the locomotive stores a numbered manifest of all eight coaches and where they stand',
          'In the berths — each coach’s berth 1 holds the coach number of its successor, so the payload carries the order',
          'In the couplings and the addresses together — the coupling gives the direction, the address gives the distance',
        ],
        answer: 0,
        explain:
          'The order of a linked list lives in the nodes’ next fields: C4’s coupling is the only thing in the world that says C5 follows C4, and the coaches may stand anywhere in memory — option 0. Option 1 describes the array, where adjacency is geometry: on the slab berth $i + 1$ began exactly where berth $i$ ended, which is precisely what a list does not promise. Option 2 invents an index — a manifest of positions would be an array, a second structure the linked list does not have and does not need. Option 3 invents payload-borne order: the data fields hold records, and the structure never reads them to find the road — that is the difference between a traversal and a search. Option 4 half-agrees and then fails: the coupling carries the road onward, but the address carries nothing about distance or order — no arithmetic leads from C4’s address to C5’s, which is exactly the access honesty of section 3.',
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
          'The insert after a known coach is two writes: X.coupling ← C4 — the newcomer inherits the road ahead — and C3.coupling ← X — the coach behind re-aims; the after-state reads C1 C2 C3 X C4 C5 and nothing else changes — option 3. Option 0 forgets that X’s coupling is a pointer field that must be written: a coupling aimed at nothing would end the rake at X and orphan C4 and C5. Option 1 imports the array’s ripple — no coach re-seats, because order is re-directed, not shifted; C4 and C5 never move. Option 2 misstates which pointer turns: the head still aims at C1 — only an insert directly behind the engine re-aims the head. Option 4 invents writes: C1 and C2 sit upstream of the edit, and their couplings still aim exactly where they aimed before.',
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
          'Reaching C5 walks the couplings between C1 and C5: C1 → C2, C2 → C3, C3 → C4, C4 → C5 — four hops, one at a time, with the engine’s head as the boarding read that hands the walk C1 — option 1. Option 0 is the array’s price: berth 37 was one stride because the address was the position, and on a rake no arithmetic names the fifth coach. Option 2 counts coaches rather than couplings — five coaches stand on the road, but only four couplings lie between C1 and C5; the boarding read of the head is a pointer read, but it is not a coupling hop between coaches. Option 3 quotes the walk to the van: C8 is the worst case at seven hops, not C5. Option 4 imagines a random-access head — the head aims at exactly one coach, C1; it is a door, not a directory.',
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
          'Binary search needs random access: to compare against the middle, the structure must jump there by arithmetic. On a slab the middle is computed — the base plus half the width; on a rake the middle coach is four hops from the engine, and every halving step begins with a walk — option 4. Option 0 confuses the existence of a middle coach with the ability to jump to it: knowing that C4 is the middle does not put C4’s address in hand. Option 1 is false economy: following one coupling is constant work; the problem is that halving requires many follows, not that any follow is slow. Option 2 is simply confused — payloads order perfectly well on a list, and lesson 3.3 keeps polynomial terms in order; what is missing is positional arithmetic, not sortability. Option 3 misreads null: the van’s null ends a walk at the tail, not at the middle — the walk to the middle meets no null at all.',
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
          'The empty-rake law: an empty list is one pointer, the head, written null — it exists, it is testable (is the head null?), and the first insertion is the same two writes as any insertion: X’s coupling takes the null (X becomes the van), then the head takes X — option 3. Option 0 denies the structure its identity: the pointer is the structure, and walking an empty list is the well-defined act of testing the head and stopping. Option 1 describes a header or sentinel node — a real and useful craft, but lesson 3.2’s, and not what an empty list is. Option 2 describes an array: capacity is declared at build time and exists empty — the list has no capacity at all, only nodes and pointers. Option 4 invents a self-loop: the engine is not a node, the head never aims at it, and a list whose head aimed at itself would walk forever.',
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
              'So, write 1: X.coupling ← C4 — the newcomer inherits the road ahead; write 2: C3.coupling ← X — the coach behind re-aims.',
              'Now, read the rake front to back: C1 C2 C3 X C4 C5 — six coaches, the head unchanged, the van still C5 with its null.',
              'Check the unmoved: C1, C2, C4 and C5 — not one berth, not one record, not one address changed for them; only two pointer values in the whole structure were written.',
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
              'Take the array’s bill as chapter 2 pinned it: 67 records re-seated from berths 5..71 into 6..72 — $72 - 5 = 67$ — each shift a record read and a record write, plus the newcomer’s single write at the opened gap: $O(n)$.',
              'So, the capacity clause: on the full slab the would-be 73rd booking was refused at the door outright — the slab cannot grow mid-journey, and that refusal is the array’s own honesty.',
              'Now, the linked bill: X.coupling ← C4 and C3.coupling ← X — two pointer writes, no record read, no record written, no coach moved: $O(1)$.',
              'Check the growth: the array’s ripple widens with the coach — 71 shifts demanded at the head berth ($72 - 1$) — while the linked insert costs the same two writes on a rake of any length.',
              'Hence the qualifier: the $O(1)$ is insert at a known node — the pointer to C3 must already be in hand; finding C3 is a walk, and that walk is the access census of the next exercise.',
            ],
            answer:
              'Array: 67 shifts ($72 - 5$), each a read and a write, plus the newcomer’s write — $O(n)$; linked: two pointer writes, nothing moved — $O(1)$ at a known node, the walk to the node excepted.',
          },
          {
            q: 'The access ledger. The conductor wants coach C5 of the eight-coach rake. Walk the request hop by hop, give the general law for the k-th coach, and price the worst case — then recite what the slab charged for the same family of request.',
            solution: [
              'Take the only road: the engine’s head is the boarding read — it hands the walk C1 — and from C1 each hop is one read of a stored address.',
              'So, the hops to C5: C1 → C2, C2 → C3, C3 → C4, C4 → C5 — four coupling hops, one coach at a time, no stride anywhere on a rake.',
              'Now, the general law: the k-th coach stands $k - 1$ couplings from C1 — C5 four, the van C8 seven — and on an $n$-coach rake the worst walk is $n - 1$ hops.',
              'Check the class: every hop is a read, so access is $O(n)$; the slab read berth 37 as $\\mathrm{base} + 4 \\cdot (37 - 1) = \\mathrm{base} + 144$ — one multiplication, one addition, one read, $O(1)$.',
              'Hence the honest trade: the structure that made the insert two writes made the positional read a walk — the price moved from the edit verbs to the read verbs, and the cost table’s two columns are mirror images.',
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
              'So, the delete: C3.coupling ← X.coupling — one re-direction, and C3 aims straight at C4; X rolls to the siding and the rake reads C1 C2 C3 C4 C5 again.',
              'Now, the precondition: the coupling that must turn belongs to the coach behind, so the shunter must hold C3, not merely X — on a singly linked rake no pointer leads from X back to C3.',
              'Check the mirror: the slab’s berth-5 delete closed ranks with the same 67 shifts the insert had paid; the linked delete is one write, $O(1)$ — but only with the predecessor in hand.',
              'Hence the boundary case: deleting C1 itself turns no coach coupling — the pointer that must change is the engine’s head, re-aimed from C1 to C2: still one write, but a different pointer, the special case lesson 3.2’s header-node craft exists to remove.',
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
              'Now, the trade in one sentence: the coupling buys the cheap edit and charges the walk; the geometry buys the computed read and charges the ripple — neither column wins, they price different verbs.',
              'Check (a): the festival roster is read by berth number all day — the positional read is the workload, and the slab’s $O(1)$ stride is the whole decision; its fixed 72-berth size violates nothing.',
              'Hence (b): the ledger grows with every booking — capacity is the slab’s fatal clause — and is only ever read front to back, a traversal both structures walk in $O(n)$; the rake’s two-write insert and honest walk fit the verbs exactly.',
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
              'Take the capacity clause head on: the slab was poured at 72 slots and refused the 73rd booking; the rake was never poured at all — a 9th coach couples in with the same two writes as the 8th, wherever the siding has room for it.',
              'So, the censuses: the loaded rake carries 8 couplings — 7 live (C1→C2 … C7→C8) and the van’s null — plus the engine’s head beside them; the doubly coupled rake carries 16 = 14 live + 2 nulls, the front at the engine’s end and the van’s back.',
              'Now, the empty rake: the head, aimed at null — one pointer, not nothing; the empty list exists, is testable, and is walkable, the walk stopping at once.',
              'Check the first insertion: X’s coupling takes the head’s current target — the null, so X becomes the van — and the head takes X: the same two writes as any insert, so the empty case costs no special code at all.',
              'Hence the one refusal left: the siding itself — overflow occurs only when the free store runs out of room, when there is no coach left to couple; within memory the list grows without declared limit, and pays for the freedom in pointer fields and walked reads.',
            ],
            answer:
              'No declared capacity — a 9th coach couples in with two writes wherever it stands; the census 8 = 7 + 1 (doubly 16 = 14 + 2); the empty rake is the head aimed at null, inserted into by the same two writes; the only refusal left is the free store running empty.',
          },
        ],
      },
    ],
  },
]


export const lesson31: Lesson = {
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
