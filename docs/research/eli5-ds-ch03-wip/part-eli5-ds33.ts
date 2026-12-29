import type { Lesson } from '../../src/data/library/types'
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


export const lesson33: Lesson = {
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
