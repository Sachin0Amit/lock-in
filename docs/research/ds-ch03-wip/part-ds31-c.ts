import type { Block } from '../../../src/data/library/types'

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
