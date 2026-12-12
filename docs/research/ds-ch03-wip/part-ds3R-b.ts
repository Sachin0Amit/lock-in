import type { Block } from '../../../src/data/library/types'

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
    text: 'Edge one runs from chapter 2’s array contract to the coupling, and its name is the fixed-capacity door. The question it carries: insertion is priced at a 67-shift ripple on the full 72-berth coach — can growth be made cheap without giving up the structure? Lesson 3.1 answered by changing what a coach is: not seventy-two berths in a contiguous slab, but the pair (data · next) — its own berths and one coupling to the next coach. On that reading the 8-coach rake C1-C8 is a singly linked list; the engine owns the first coupling, the head, and the guard van’s back coupling reads null. And the answer priced itself at once: coupling a new coach X between C3 and C4 costs exactly two re-directions, C3 → X and X → C4 — no berth moves, no ripple, $O(1)$ at a known node against the array’s $O(n)$.',
  },

  {
    kind: 'para',
    text: 'Edge two runs from the coupling to the craft, and its name is the discipline the coupling demands. The question: the linked column charges a walk for every access — reaching C5 from the engine crosses 4 couplings — so how are the edits executed safely, at speed, without orphaning the rake? Lesson 3.2 answered with discipline rather than machinery: the header node, which makes head-inserts uniform because everything is inserted after the engine; the two-pointer walk with prev and curr, a hand on the coach behind and the coach at hand; the sentinel rule that a walk overwriting the head pointer orphans the whole rake; and the reversal — the unit’s showpiece — which turns the maintenance rake M1-M2-M3-M4 into M4-M3-M2-M1 with four coupling re-directions and one head re-assignment, no coach moving in the siding. The craft is not decoration on the coupling; it is the rent the coupling charges for its cheapness.',
  },

  {
    kind: 'para',
    text: 'Edge three runs from the craft to the census, and its name is sparseness in the index. The question: a structure that charges a walk per access must earn its keep somewhere — where? Lesson 3.3 answered with the classic pair and named their common property: both are sparse in the index. A fare polynomial carries a node per term and most exponents are absent — A(x) = 4 + 3x + x² keeps three nodes, and B(x) = 2 + 0x + 5x² either carries its zero honestly or drops to the two nodes [2, 5] by the design census. An off-season grid holds 576 cells and only 26 bookings; a sparse list of (coach, berth, PNR) triples pays 78 cells and saves 498. Where the index is mostly empty, the linked list sells exactly what the data has and charges only for what is there — that is the whole of the third answer.',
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
    text: 'A structure is sparse in the index when most of the positions its dense form would store are empty: most exponents absent from a polynomial, most cells empty in a booking grid. Sparse-in-the-index data is where the linked list’s trade pays — the list stores only what exists, and walks only what it stores.',
  },

  { kind: 'heading', text: 'The witnesses re-run' },

  {
    kind: 'para',
    text: 'A witness, in this book’s sense, is a number pinned to an event: the count of couplings re-directed, cells saved or hops walked, always in the structure’s own units. The unit banked a dozen of them, and a review earns its keep by re-running each exactly — not approximately, not from a memory of the idea, but the number itself, in the order the seats pinned them. Walk them seat by seat, and let each landing be checked against the concept map’s chips: the map names the witness, this section re-walks it.',
  },

  {
    kind: 'para',
    text: 'The insert witness. On the 5-coach rake, inserting X at position 3 gives C1 C2 C3 X C4 C5 — and the walk’s honesty is what the other coaches do: nothing. Two re-directions are paid, C3 → X and X → C4, and every other coach’s data cells are untouched; the array’s insert at berth 5 of the full 72-berth coach paid 67 shifts, every berth behind the gap moving one place. The delete witness is the same honesty in reverse: uncoupling X re-directs one link, C3 → C4, and X walks away — while the array’s delete at berth 5 shifted 67. Insert costs two couplings, delete costs one, and both are $O(1)$ at a known node; the array pays $O(n)$ for both edits. That asymmetry — two versus sixty-seven, one versus sixty-seven — is the number the whole unit was built to make believable.',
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
    text: 'The access honesty. Reaching coach C5 from the engine walks the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling crossed — while chapter 2’s array reached berth 37 in a single stride, the address arithmetic chapter 1 priced as the $O(1)$ witness. Access on the coupled rake is therefore $O(n)$ against the array’s $O(1)$, and the search census generalises it: searching for coach Ck from the engine walks k couplings, and the binary search cannot ride a linked list at all — there is no mid to jump to, no arithmetic on the couplings. That is the honest cost of losing the arithmetic, and the unit never pretended otherwise: the PNR search of chapter 1, re-priced on couplings, walks.',
  },

  {
    kind: 'para',
    text: 'The null census. An 8-coach singly linked rake carries 8 couplings: 7 live, between the neighbours, and the guard van’s back coupling reading null — 8 = 7 + 1. Fitted doubly, the same rake carries 16: two couplings per coach, 14 live, and two nulls at the ends, the engine’s front and the van’s back — 16 = 14 + 2. And the empty rake is the head pointing at null: the empty list is one pointer, not nothing — the law that makes every insertion uniform and every walk’s termination test meaningful. The census looks like bookkeeping until a walk halts on it; then it is the only line that matters.',
  },

  {
    kind: 'para',
    text: 'The reversal witness. The maintenance rake M1-M2-M3-M4 stands in the siding, head at M1. The walk runs with prev and curr: it visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2) and M4 (prev = M3), turning each coupling around as it goes, and when curr runs off the end the head is re-assigned to prev — M4. The rake now reads M4-M3-M2-M1. The census: four coaches, four coupling re-directions, one head re-assignment, and not one coach moved in the siding — only the couplings turned. The same walk on the fresh 5-coach drill N1-N5 turns five couplings and leaves N5-N4-N3-N2-N1; the pattern scales by one re-direction per coach, and the head re-assignment is always exactly one.',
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
    text: 'The sentinel discipline: a walk that overwrites the head pointer orphans the whole rake — every coach behind the overwrite is unreachable, still coupled, gone. The guard always returns to the engine: keep the head in a safe variable, walk with prev and curr, and let the header node absorb the head-adjacent cases so no special case ever re-couples the head itself.',
  },

  {
    kind: 'para',
    text: 'The doubly craft, recited. Two couplings per coach, front and back, give the rake its 16 links — and with them the backward walk: from C8 to C1 the guard crosses 7 hops, the mirror of the forward seven. Deleting a known coach now costs $O(1)$ outright: two links re-directed, the neighbours re-coupled to each other, no walk from the engine needed at all. The circular variant — the valley’s loop service, the van coupled back to the engine — never meets null; its termination discipline changes from stop at null to stop at the head, the one honesty a loop demands. Every variant keeps the same ledger: count the links, count the turns, name the head.',
  },

  {
    kind: 'para',
    text: 'The fare polynomials, declared once more: A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x², each a linked coefficient list with one node per term, powers ascending. The sum walk merges the two lists in one pass, term by term: 4 + 2 = 6 at the constant, 3 + 0 = 3 at the x-term — B’s zero riding honestly, no node skipped unless the stored list omits zeros — and 1 + 5 = 6 at the x²-term. The sum reads 6 + 3x + 6x², and the merge has touched each list exactly once: the two-pointer discipline of lesson 3.2, applied to algebra.',
  },

  {
    kind: 'equation',
    latex: '(4 + 3x + x^2) + (2 + 0x + 5x^2) = 6 + 3x + 6x^2',
    note: 'The sum walk: one merge pass over both lists, aligned by exponent; B’s zero x-coefficient is carried honestly by the walk.',
  },

  {
    kind: 'para',
    text: 'The product walk is the cross-walk: every term of A pairs with every term of B — 3 × 3 = 9 term-products — and the pairings collect by exponent. The constants give 4 · 2 = 8; the x-term gives 4 · 0 + 3 · 2 = 6; the x² pile collects 20 + 2, that is 4 · 5 = 20 from A’s constant against B’s x² plus 1 · 2 = 2 from A’s x² against B’s constant; the x³-term gives 3 · 5 = 15; and the x⁴-term gives 1 · 5 = 5. The product reads 8 + 6x + 22x² + 15x³ + 5x⁴ — five terms assembled from nine pairings, each pile walked once. The sum is the merge; the product is the census of pairings; both are the coupled rake’s arithmetic on riders instead of berths.',
  },

  {
    kind: 'equation',
    latex: '(4 + 3x + x^2) \\times (2 + 0x + 5x^2) = 8 + 6x + 22x^2 + 15x^3 + 5x^4',
    note: 'The product walk: 3 × 3 = 9 term-products collected by exponent; the x² pile collects 20 + 2.',
  },

  {
    kind: 'para',
    text: 'The zero-term census closes the polynomial seat. Stored as a list of nonzeros only, B(x) = 2 + 0x + 5x² drops its 0x term and keeps two nodes — the list [2, 5] — a design census, a storage choice rather than an arithmetic one. A new term then obeys the insert-in-order discipline: it walks to its exponent’s place and couples in there, keeping the list sorted by exponent; and two sorted lists merge by interleaving, which is exactly what the sum walk did. The choice table priced both storages: the array list gives $O(1)$ coefficient access with exponent as index; the linked list gives $O(1)$ term insertion inside a sorted merge — the same two columns as chapter 2, applied to algebra.',
  },

  {
    kind: 'para',
    text: 'The sparse witness. The off-season reservation grid spans 8 coaches × 72 berths = 576 cells and holds 26 bookings. Dense storage pays for the whole board, 576 cells; a sparse list of (coach, berth, PNR) triples pays 26 × 3 = 78 — the 498-cell saving priced. The density law reads the margin: sparse wins while entries stay under one third of the cells, and the off-season grid sits at 26/576 = 4.5 percent, far under the one-third line at 192 = 576 ÷ 3. The timetable witness runs the same census on a smaller board: 7 days × 6 slots = 42 cells holding 9 services — dense 42 against sparse 9 × 3 = 27, the 15-cell saving. Two boards, one law, and the law is worth reciting as a formula.',
  },

  {
    kind: 'formula',
    name: 'The sparse break-even',
    latex: '\\text{sparse wins while } e < \\frac{c}{3}',
    note: 'Entries e against cells c: the off-season grid sits at 26 against its line 192 = 576 ÷ 3; the winter timetable at 9 against 14 = 42 ÷ 3; the fresh 6 × 8 board at 5 against 16 = 48 ÷ 3.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The density law',
    text: 'Sparse storage wins while entries stay under one third of the cells — the break-even of three cells per triple against one cell per dense slot. At 26 of 576 the off-season grid is nowhere near its line of 192; at 9 of 42 the timetable is still under its line of 14; and the census must be re-run whenever the bookings thicken, because past the line the dense board wins.',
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
    caption: 'The unit’s cost table on one plate. Four questions — reach, insert, delete, search — each priced on both columns: the emerald bars are the O(1) answers, the warning bars the O(n) answers, and beneath each bar sits its unit witness — berth 37 in one stride, the 67 shifts at berth 5 of 72, the two re-couplings C3 → X and X → C4, the 4-hop walk to C5, the one re-direction C3 → C4, and the k-coupling search.',
    svg: ds3RCostColumnsSvg(),
  },

  {
    kind: 'para',
    text: 'And so the two columns stand side by side, as the chapter promised at its opening. The array column: access $O(1)$, insert $O(n)$, delete $O(n)$. The linked column: access $O(n)$, insert $O(1)$ at a known node, delete $O(1)$ at a known node. Neither column wins both questions, and the unit’s honesty is that no structure in this book ever will — the trade is named, priced, and now recited on one plate. What remains is the craft census: how the examination actually tests this unit, and how a week of consolidation should be spent before the next door opens.',
  },
]
