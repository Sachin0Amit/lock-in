import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'A unit recited, a ledger closed' },

  {
    kind: 'para',
    text: 'A unit of a data-structures book closes the way a guard closes a folder at the end of a line: every sheet back in its slot, every count re-checked, and one last walk down the platform to be sure nothing was left behind. Unit 3 held three content lessons — 3.1 The Linked Idea, 3.2 The Pointer Craft and 3.3 The Application Census — and this completion review is the fourth: 3 content seats + 1 review = 4 lessons, the unit census pinned at this lesson’s head. The first seat declared the coupling: a coach as the list sees it is the pair (data · next), its berths and one coupling, and the 8-coach rake C1-C8 is a singly linked list with the engine owning the first coupling — the head — and the guard van’s back coupling reading null. The second seat drilled the craft the coupling demands: the header node, the two-pointer walk with prev and curr, and the reversal that turned the maintenance rake M1-M2-M3-M4 into M4-M3-M2-M1 without moving one coach. The third seat ran the application census: the fare polynomials that ride linked coefficient lists, and the off-season booking grid where sparseness makes the linked list pay rent.',
  },

  {
    kind: 'para',
    text: 'The world that carried the unit deserves its own recitation, because every witness in this review lives inside it. The Amba Valley Railway gave the unit its 8-coach coupled rake C1-C8 — the running picture for every singly linked walk — and the 4-coach maintenance rake M1-M4 for the reversal’s siding. It gave the fare polynomials A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x², whose coefficient lists merge into a sum and cross-walk into a product. And it gave the off-season reservation grid — 8 coaches by 72 berths, 576 cells holding only 26 bookings — the sparse witness that closed the seat. Chapter 2 left this book standing at a fixed-capacity door; the coupling opened it, and the unit is the account of everything that walked through.',
  },

  {
    kind: 'para',
    text: 'The seats chained, and the chain is worth reciting because examinations often test the links rather than the links’ endpoints. Lesson 3.1 took the array contract as its prerequisite and returned the coupling as its answer; lesson 3.2 took the coupling and returned the craft; lesson 3.3 took the craft and returned the census of applications that justify both. Each seat’s pinned witnesses are therefore not independent facts but a pipeline: the node and the next make the walk possible, the walk makes the reversal possible, and the walk-and-rewire discipline makes the polynomial merge and the sparse triple list possible. When a register question names any one witness, the safest first move is to place it on this line — everything downstream of it explains it.',
  },

  {
    kind: 'para',
    text: 'A completion review is not new material, and it does not pretend to be. Its first job is recitation: to re-run every pinned witness exactly — the two re-couplings against the 67 shifts, the 4-hop walk to C5, the reversal with its single head re-assignment, the sum and the product, the 576-versus-78 census — so that the numbers land a second time and stay landed. Its second job is synthesis: to lay the unit out as one map, three stations joined by three named edges, so the shape of the argument is visible at a glance rather than assembled from three separate lessons. Its third job is orientation: to drill the exam register the GATE S4 syllabus actually tests, to set a week plan for consolidation, and to name the doorstep into chapter 4 so the road onward is signed. Read this lesson with a pencil; every number in it was walked at least once before, and the review is where the second walking happens.',
  },

  {
    kind: 'para',
    text: 'Two standing references ride underneath everything this review recites, and naming them once more is part of the recitation. Chapter 1 priced the probe and wrote the ADT contract — the verbs the List promises — and its berth arithmetic WAS the $O(1)$ witness that chapter 2 cashed; chapter 2 priced the contiguous coach and left the unit standing at the fixed-capacity door, with the insert at berth 5 of the full 72-berth coach costing 67 shifts. Beyond this shelf, the Mathematics book’s Discrete Mathematics volume owns the matrix theory the sparse census borrows — cross-referenced here, never duplicated — while the C Programming and Java volumes own the language-level list libraries, and the Algorithms book owns the sorting families that ride arrays. Forward, the doorstep is already signed: chapter 4’s stacks and queues, which this review names properly at its close. A unit review that does not know its neighbours is only a summary; this one is a map with its borders drawn.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'The coupling trades the walk for the cheap edit — access $O(n)$, insert $O(1)$ at a known node, the exact mirror of chapter 2’s array column — and the applications that pay rent on that trade are the ones sparse in the index: polynomials with most exponents absent, grids with most cells empty. Hold that sentence, and every witness in this review is a clause of it.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the coupling', def: 'The one pointer every node of a singly linked list carries beside its data: the coach’s berths and its coupling to next. The whole structure is this pair repeated, coach after coach.' },
      { term: 'head', def: 'The engine’s first coupling — the one pointer from which the whole rake hangs. Lose it and the rake is orphaned; that is the sentinel discipline’s whole charge.' },
      { term: 'header node', def: 'The engine fitted as a node that holds no berths but owns the first coupling, so insertions at the front become uniform: insert after the engine, never re-couple the head pointer itself.' },
      { term: 'prev · curr', def: 'The two-pointer discipline of every safe walk: a hand on the coach behind and the coach at hand, so a deletion costs one re-direction, prev.next = curr.next.' },
      { term: 'reversal', def: 'Turning every coupling around, one node at a time, with prev marching: the maintenance rake reads M4-M3-M2-M1 afterwards — four re-directions, one head re-assignment, no coach moved.' },
      { term: 'sparseness in the index', def: 'The property both classic applications share: most exponents absent from a polynomial, most cells empty in a grid. The linked list sells sparseness at the price of the walk.' },
      { term: 'the one-third line', def: 'The break-even of the sparse census: sparse storage wins while entries stay under one third of the cells — 192 = 576 ÷ 3 for the off-season grid.' },
      { term: 'witness', def: 'A number this book pins and re-runs: an event counted in the structure’s own units — couplings re-directed, cells saved, hops walked — used until it is part of the reader’s furniture.' },
    ],
  },

  { kind: 'heading', text: 'The concept map — three stations, three named edges' },

  {
    kind: 'para',
    text: 'A unit of three seats plus a review is small enough to memorise and large enough to misremember, which is exactly the condition a concept map is for. This unit’s map has three stations — the coupling, the craft and the census — one per content seat, laid left to right in the order the unit walked them, and a fourth smaller plate standing before the first: chapter 2’s array contract, the door the unit walked through, priced honestly on both faces — access $O(1)$, one stride to berth 37, and insertion at 67 shifts on the full 72-berth coach. The three edges that join the plates are named, and each carries the question its seat asked, because a map that carries no questions is decoration. Drawn so, the unit is not a pile of three lessons but one argument with a beginning, a middle and a census.',
  },

  {
    kind: 'para',
    text: 'Station by station, the map carries this. THE COUPLING, lesson 3.1, holds the node as (data · next), the 8-coach rake as a singly linked list, the insert witness of two re-couplings against the array’s 67 shifts, the 4-hop access to C5, and the null census 8 = 7 + 1. THE CRAFT, lesson 3.2, holds the header node, the prev · curr discipline, the reversal M4-M3-M2-M1 with its single head re-assignment, the doubly linked census of 16 links and the 7-hop backward walk. THE CENSUS, lesson 3.3, holds the fare polynomials with their sum 6 + 3x + 6x² and product 8 + 6x + 22x² + 15x³ + 5x⁴, the sparse ledger of 576 against 78 with its 498-cell saving, and the timetable’s 42 against 27. The figure below draws the whole line on one plate — questions on the edges, witnesses in the chips, the world in the strip at the bottom.',
  },

  {
    kind: 'figure',
    caption: 'The concept map of unit 3. Chapter 2’s array contract stands at the left as the door — access O(1) at berth 37, insertion priced at 67 shifts on the full 72-berth coach — and the three stations that follow are the unit’s seats: the coupling (3.1), the craft (3.2) and the census (3.3), joined by three named edges, each carrying its question. The strip at the bottom recites the unit census — 3 content seats + this review = 4 lessons — and the world that carried them.',
    svg: ds3RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the map left to right, the way the unit was written, and each edge is a question with a priced answer. The first edge, the fixed-capacity door, asks whether growth can be made cheap without giving up the structure: chapter 2’s coach could not grow mid-journey, and its insert paid a 67-shift ripple for one new berth. The second edge, the discipline the coupling demands, asks how a walk, an insert, a delete and a reversal are executed without orphaning the rake — because the coupling’s cheapness holds only in disciplined hands. The third edge, sparseness in the index, asks where the cheap edit and the honest walk actually earn their keep in real ledger work. Three questions, three answers, and the whole unit standing between them.',
  },

  {
    kind: 'para',
    text: 'A map earns its keep in revision by being self-testable. Cover the plate and recite the stations: the coupling, the craft, the census — then uncover and check. Cover the edges and recite the questions: the fixed-capacity door, the discipline the coupling demands, sparseness in the index. Cover the chips and recite the witnesses: two re-couplings against 67 shifts, 4 hops to C5, M4-M3-M2-M1 with one head re-assignment, the sum and the product, 576 against 78. The unit fits on a page this way, and the page fits in a pocket — which is the point of drawing it at all.',
  },

  {
    kind: 'para',
    text: 'This review then proceeds in three movements that mirror the map. First it walks the map edge by edge, reciting each question and the answer the unit banked, with the witnesses pinned to them. Second it re-runs the witnesses themselves — every number the unit counted, re-walked exactly as it first appeared — and closes the movement with the unit’s cost table on one plate, the two columns finally standing side by side. Third comes the craft census: the exam register drilled on the unit’s own witnesses, the week plan for consolidation set out day by day, and the doorstep into chapter 4 named and signed.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Re-walk the unit whole',
    steps: [
      'Take the unit as four lessons — 3.1 The Linked Idea, 3.2 The Pointer Craft, 3.3 The Application Census, and this review — the census 3 + 1 = 4.',
      'So, re-walk 3.1: the coach as (data · next), the rake C1-C8 singly linked, the engine owning the head and the van’s back coupling null; inserting X between C3 and C4 costs two re-couplings, C3 → X and X → C4, against the array’s 67 shifts.',
      'Now, re-walk 3.2: the header that makes head-inserts uniform, the prev · curr discipline, and the reversal that visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2), M4 (prev = M3) and leaves the rake reading M4-M3-M2-M1 with one head re-assignment.',
      'Check 3.3: the polynomials sum to 6 + 3x + 6x² and multiply to 8 + 6x + 22x² + 15x³ + 5x⁴, and the grid census runs 576 dense against 78 sparse — 498 cells saved.',
      'Hence the unit in one line: the coupling buys the cheap edit and charges the walk, and sparseness in the index is where the purchase pays.',
    ],
    answer: 'The unit re-walked: the coupling declared, the craft drilled, the census run — 3 content seats + this review = 4 lessons.',
  },

  {
    kind: 'para',
    text: 'The next section takes the first movement and walks the map’s edges one at a time, each with its question recited in full. The witnesses named here in passing are re-run properly in the section after, exactly as the unit first counted them. Nothing new is introduced anywhere in the process; the review trusts the unit’s own material, and its only added value is order.',
  },
]
