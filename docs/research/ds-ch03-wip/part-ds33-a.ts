import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'Why this pair: sparse in the index' },

  {
    kind: 'para',
    text: 'Chapter 3 has built its machine in two movements. Lesson 3.1 gave the idea: a coach carries its berths — the data — and one coupling to the next coach, and the eight-coach rake is a singly linked list, the engine owning the head while the guard van’s back coupling ends in null. Lesson 3.2 gave the craft: the header node that makes head insertions uniform, the two-pointer discipline of prev and curr, the reversal that turned four couplings and moved no coach. The cost table’s second column stands priced — insert $O(1)$ at a known node, access $O(n)$ along the couplings. What the machine still lacks is work: jobs that justify the couplings. This lesson runs the census that supplies them — the two applications that made the linked list a classic in the first place.',
  },

  {
    kind: 'para',
    text: 'The two applications are polynomial arithmetic and sparse matrices, and at first glance they have nothing to do with each other. One does algebra: it adds and multiplies rules about fares. The other stores bookings: it keeps a reservation grid in memory. The classic register that carried them — the one this census continues — always presented them as a pair anyway, and the pairing is honest, because the two share the one property that decides their storage. A polynomial touches only the exponents where it actually has terms; most exponents are absent. A reservation grid in the off-season holds bookings in only a few of its cells; most cells sit empty. In both, the index — the exponent, the cell — is mostly vacancy.',
  },

  {
    kind: 'para',
    text: 'That property needs a name, because the whole lesson turns on it. A structure’s data is *sparse in the index* when the set of positions that carry data is small beside the set of positions the structure could address. For a polynomial, the addressable positions are the exponents from zero up to the degree, and the carrying positions are the nonzero terms. For a grid, the addressable positions are the cells, and the carrying positions are the bookings. Sparseness is a fact about the data, not about the structure — but it is the fact that makes one structure the economical choice and the other a bill for vacancy. The linked list sells sparseness: one node per term that exists, one node per booking that was made, and nothing at all paid for the absent.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'application census', def: 'The closing survey of chapter 3 — the two classic jobs (polynomial arithmetic and sparse matrices) on which the linked list’s trade is priced.' },
      { term: 'sparse in the index', def: 'Carrying data in only a small fraction of the addressable positions — most exponents absent, most cells empty.' },
      { term: 'polynomial', def: 'A sum of terms $c \\cdot x^e$ — a coefficient times a power of the variable $x$; the fare rules of this lesson are polynomials in the zone count.' },
      { term: 'coefficient', def: 'The multiplier of a term — the 4 in $4x^0$, the 5 in $5x^2$.' },
      { term: 'exponent', def: 'The power of $x$ a term carries — the term’s address, and the sort key of the coefficient list.' },
      { term: 'degree', def: 'The highest exponent with a nonzero coefficient — both fare rules are degree 2.' },
      { term: 'term node', def: 'A list node whose data fields are the coefficient and the exponent, plus the coupling to the next term.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The classic pair — why these two travel together',
    text: 'Polynomial arithmetic and sparse matrices ride together in every register of this subject because both are sparse in the index. The array must pay for every position up to its highest address — zeros and empty berths cost exactly what terms and bookings cost. The linked list pays only for nodes that exist. That is the sale. The price is the one lesson 3.1 priced honestly: on couplings there is no arithmetic — no computed address, no binary search — so every question becomes a walk. Sparseness is what the linked list sells; the walk is what it charges. The rest of this lesson is that invoice, itemised on the valley’s own algebra and the valley’s own grid.',
  },

  {
    kind: 'para',
    text: 'The census runs three witnesses, all on the Amba Valley Railway the chapter has ridden from the start. First, the fare polynomials: two degree-2 rules stored as linked coefficient lists, added by a merge walk and multiplied by a cross-census. Second, the off-season reservation grid — the 8 × 72 grid chapter 2 poured as a dense two-dimensional array, now nearly empty: 576 cells, 26 bookings. Third, the winter timetable, a 7 days × 6 slots matrix of 42 cells holding 9 services. Behind all three stands the same question chapter 2 asked of the berth slab: which structure does this job deserve, and at what price? By the end of the lesson both columns of the cost table will have worked a full shift in algebraic dress.',
  },

  { kind: 'heading', text: 'The fare polynomials as coefficient lists' },

  {
    kind: 'para',
    text: 'The valley’s fare desk prices its season rules as polynomials. The variable $x$ counts zones — the distance bands a journey crosses — and a rule’s coefficients say what each band contributes to the fare. The standard rule reads $A(x) = 4 + 3x + x^2$: four units of base fare, three per zone, and a quadratic premium that grows with the square of the zone count. The monsoon express carries a surcharge rule, $B(x) = 2 + 0x + 5x^2$: a two-unit base, no per-zone component at all — the desk writes the term honestly as $0x$ rather than hiding it — and five units per zone squared. Both rules are degree 2, and both are small enough that every arithmetic step of this lesson stays visible by hand.',
  },

  {
    kind: 'para',
    text: 'Stored as a linked list, a polynomial becomes a *coefficient list*: one node per term, in ascending powers. The node carries two data fields — the coefficient and the exponent — and one coupling to the next term. A’s list walks $(4, x^0) \\to (3, x^1) \\to (1, x^2) \\to \\text{null}$; B’s walks $(2, x^0) \\to (0, x^1) \\to (5, x^2) \\to \\text{null}$. The ascending order is not decoration; it is the discipline that makes the arithmetic possible. A coefficient list in ascending powers is a sorted list — its exponents are its sort keys — and two sorted lists can be walked in parallel, smaller key against smaller key, until both are exhausted. The merge walk below is exactly that walk, and it is the same interleaving craft the register has always reached for.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The term node',
    text: 'A polynomial’s list node carries two data fields and one coupling: the coefficient (the multiplier — 4, 3, 1 down A’s list), the exponent (the power of $x$ — 0, 1, 2 in ascending order), and next, the coupling to the term with the next-higher exponent. The exponent is the node’s sort key, and the ascending order makes the whole list a sorted list. This is the coach of lessons 3.1 and 3.2 with different cargo — the coupling discipline does not change because the cargo did.',
  },

  {
    kind: 'para',
    text: 'The alternative representation is the array list of chapter 2, and for polynomials it has an elegant name: *exponent as index*. Declare an array of coefficients and cell $k$ holds the coefficient of $x^k$ — the exponent names the address, exactly as the berth number named the berth. A’s coefficients ride $[4, 3, 1]$; B’s ride $[2, 0, 5]$. The read is the computed stride of chapter 2 — one multiplication, one addition, one read, $O(1)$ — and B’s zero term pays for its cell like any other term. The array’s honesty is the same as it was on the berth slab: every position up to the degree is paid for, carrying or not, so the price of a degree-$d$ rule is $d + 1$ cells whether it has many terms or few.',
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
    text: 'For degree-2 rules the array is three cells — nothing to rescue. The linked representation earns its keep in the classic case the register always reaches for: a rule whose exponents are far apart, a handful of nonzero terms scattered up a high degree. An array list pays for every exponent from zero to the degree — the gaps are billed like the terms. A coefficient list pays one node per term the rule actually has; the gaps ride free. That asymmetry is the census’s first verdict, and it is worth fixing now because it is not a verdict against arrays. The applications are about matching the structure to the shape of the data: sparse in the index buys the list, dense in the index keeps the array, and a degree-2 rule with no gaps has bought nothing by going linked except the walk.',
  },

  { kind: 'heading', text: 'The walks: sum by merge, product by cross-census' },

  {
    kind: 'para',
    text: 'Addition is the gentler of the two walks, so it goes first. To add two polynomials is to match equal exponents and add their coefficients — every other term crosses unchanged. With both lists stored in ascending powers, that matching is a merge: two sorted lists walked in parallel, each exactly once. Two cursors — currA and currB, the two-pointer discipline of lesson 3.2 in algebraic dress — stand at the two heads and compare exponents. Equal exponents emit a summed node and advance both cursors; the smaller exponent emits its term alone and advances only its own cursor. When one list runs out, the survivor’s remaining terms cross whole, already sorted, already ascending.',
  },

  {
    kind: 'derivation',
    title: 'The sum walk, exponent by exponent',
    statement: 'Add A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² by walking both coefficient lists once, in ascending powers.',
    steps: [
      {
        label: 'The constants meet',
        formula: '4 + 2 = 6 \\;\\text{at}\\; x^0',
        explanation: 'Both cursors open at the exponent 0; equal exponents add their coefficients, and the merged list’s first node carries 6 at x⁰.',
      },
      {
        label: 'The x terms meet',
        formula: '3 + 0 = 3 \\;\\text{at}\\; x^1',
        explanation: 'The cursors advance to the exponent 1: A carries 3, B carries its honest zero. The zero rides — the merged node carries 3 at x¹, and the walk skips no node.',
      },
      {
        label: 'The x² terms meet',
        formula: '1 + 5 = 6 \\;\\text{at}\\; x^2',
        explanation: 'At the exponent 2 the two tail nodes meet: 1 + 5 = 6, the merged list’s own tail node, born at x².',
      },
      {
        label: 'Both lists exhausted',
        formula: 'S = 6 + 3x + 6x^2',
        explanation: 'Both cursors reach null together — there is no survivor list to splice, because the two rules share the same degree — and the merged list is complete: three nodes, one pass.',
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
      'Take both lists at their heads, with currA on A’s node $(4, x^0)$ and currB on B’s node $(2, x^0)$ — the exponents are equal, so the merge opens by adding: $4 + 2 = 6$, the first node of the sum.',
      'So, both cursors advance: currA reaches $(3, x^1)$ and currB reaches $(0, x^1)$ — equal exponents again, and the addition is $3 + 0 = 3$: B’s zero contributes nothing, but its node is still met, and the sum’s x-node carries 3.',
      'Now, the last hop: currA stands on $(1, x^2)$, currB on $(5, x^2)$, and $1 + 5 = 6$ — the tail node of the sum, born at the same step.',
      'Check the termination: both cursors stand at null after the third emission — there is no survivor to splice, because both rules are degree 2.',
      'Hence the merged list reads $(6, x^0) \\to (3, x^1) \\to (6, x^2) \\to \\text{null}$ — the sum $6 + 3x + 6x^2$, built in one pass, three node births, and never a shift.',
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
    text: 'One line of the walk deserves a second look, because it is the line examinations love. When the cursors met at the exponent 1, B’s node carried 0 — a term that contributes nothing to any sum, any pile, any value the rule ever takes. The walk did not skip it. The merged node carries $3 + 0 = 3$: the zero rode honestly through the merge, one more coefficient to add, and the sum’s x-node was born exactly as its neighbours were. This is a design decision wearing arithmetic’s clothes. The walk could drop zero-coefficient nodes as it emits them, or the stored list could refuse to hold them at all — both designs are honest, and they land the same answers. The lesson returns to that census when the timetable witness opens; for now the law is simply: the merge adds whatever it meets.',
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
    text: 'Read the walk as the craft of lesson 3.2 doing algebra, because that is all it is. The header node keeps the appends uniform — a new node is always coupled after the tail, never into the head pointer, so no special first case exists anywhere in the loop. The append itself is the insert witness of lesson 3.1: one re-coupling at a known node, $O(1)$, against the 67 shifts a berth-slab insert would have paid for the same structural change. The comparison of exponents is the two-pointer discipline — the guard’s hand on the coach behind and the coach at hand, reborn as currA and currB comparing sort keys. Nothing new is being invented in this section; the census’s first witness is simply the chapter’s existing machine, handed cargo that fits it.',
  },

  {
    kind: 'para',
    text: 'The cost is the traversal honesty of lesson 3.2 in a new uniform. The merge walks each list exactly once — A’s three nodes, then B’s three — so the sum of two rules with $n$ and $m$ terms costs $O(n + m)$: linear in the terms that exist, never in the exponents that do not. That last clause is the sparse sale again, now on the write side. An array-list addition, by contrast, must touch every cell up to the higher degree — the zeros are added like anyone else, at the array’s own price, and a rule with far-flung exponents pays for its gaps on every single addition. The walk is the linked list’s bill; the vacancy is its discount.',
  },
]
