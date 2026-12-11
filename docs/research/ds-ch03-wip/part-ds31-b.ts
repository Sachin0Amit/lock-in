import type { Block } from '../../../src/data/library/types'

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
