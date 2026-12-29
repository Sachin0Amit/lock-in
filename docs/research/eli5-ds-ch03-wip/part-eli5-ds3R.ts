import type { Lesson } from '../../src/data/library/types'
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


export const lesson3R: Lesson = {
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
