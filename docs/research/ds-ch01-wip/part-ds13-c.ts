import type { Block } from '../../../src/data/library/types'

/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit C
   Sections 4–5: the borrowed boundary; the cost-table spine; the close.
   Ends with the quiz (pinned key [4, 1, 3, 0, 4]) and the exercises.
   Solution builders: ds13CostTableSvg() (the promise board) and
   ds13BoundaryMapSvg() (the contract-line map).
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Solution figure — THE COST-TABLE PROMISE BOARD: the register of
   chapters 2 to 8, each row naming its structure, the operations its
   chapter will price, and the unit that prices them. */
function ds13CostTableSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { ch: 'ch.2 — arrays and strings', ops: 'access · insert · delete · search', unit: 'probes — access priced O(1) here' },
    { ch: 'ch.3 — linked lists', ops: 'access · insert · delete · search', unit: 'probes — the two-prices preview' },
    { ch: 'ch.4 — stacks and queues', ops: 'push · pop · peek · enqueue · dequeue', unit: 'probes — plate and tea-stall rows' },
    { ch: 'ch.5 — trees', ops: 'search · insert · delete · traverse', unit: 'the tree height h — level by level' },
    { ch: 'ch.6 — heaps', ops: 'insert · extract · peek', unit: 'the heap height — level by level' },
    { ch: 'ch.7 — hash tables', ops: 'insert · lookup · delete', unit: 'the load factor — the crowding' },
    { ch: 'ch.8 — graphs', ops: 'add edge · list neighbours · traverse', unit: 'the pair V · E — vertices and edges' },
  ]
  const W = 800
  const top = 88
  const rowH = 44
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 ${W} 448" role="img" aria-label="The cost-table promise board: the register of chapters 2 to 8 — arrays and strings, linked lists, stacks and queues, trees, heaps, hash tables and graphs — each row naming the operations its chapter will price and the unit that prices them. Chapter 2 access is already priced O(1) by this lesson; the remaining prices are the chapters’ own to publish.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the cost-table promise board — the register of chapters 2 to 8</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the book’s spine: every chapter prices operations × structures on one honest table</text>`,
  )
  p.push(`<rect x="24" y="60" width="752" height="28" rx="6" fill="#2563eb"/>`)
  p.push(`<text x="36" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">chapter · structure</text>`)
  p.push(`<text x="258" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">the operations it will price</text>`)
  p.push(`<text x="548" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">the unit that prices them</text>`)
  rows.forEach((r, i) => {
    const rt = top + i * rowH
    const cy = rt + rowH / 2
    if (i % 2 === 1) {
      p.push(`<rect x="24" y="${rt}" width="752" height="${rowH}" fill="#e2e8f0"/>`)
    }
    p.push(`<text x="36" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">${r.ch}</text>`)
    p.push(`<text x="258" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${r.ops}</text>`)
    p.push(`<text x="548" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12" fill="#64748b">${r.unit}</text>`)
  })
  p.push(`<line x1="24" y1="${top + rows.length * rowH}" x2="776" y2="${top + rows.length * rowH}" stroke="#94a3b8" stroke-width="1.2"/>`)
  p.push(
    `<text x="400" y="424" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">every chapter signs the same contract — one honest table, worst case, unit named</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

/* Solution figure — THE BORROWED BOUNDARY MAP: the Algorithms book’s
   property above the contract line, this book’s property below it, the
   O register borrowed down across the line and returned with interest. */
function ds13BoundaryMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const topItems = [
    ['the recurrences — T(n) = 2T(n/2) + n', 'the tight-bound family — Θ, Ω and little-o'],
    ['the master method — the cookbook that solves them', 'the algorithm families — red-black trees live there'],
    ['the lower bounds — no comparison sort beats n log n', 'the growth craft itself — limits, bounds, proofs'],
  ]
  const botItems = [
    ['the probe unit — one array read plus one comparison', 'the exactness discipline — ⌈log₂ 60⌉ = 6'],
    ['the per-structure cost table — one table per chapter', 'the five-class register — borrowed, used honestly'],
    ['the nine structures — arrays through graphs, ch.2 to 8', 'the spine — one honest table, every chapter'],
  ]
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 800 476" role="img" aria-label="The borrowed boundary map: above the contract line, the Algorithms book owns the recurrences, the master method, the lower bounds, the tight-bound family, the algorithm families and the growth craft; below the line, this book owns the probe unit, the exactness discipline, the per-structure cost table, the five-class register, the nine structures and the spine. The O register is borrowed down across the line and returned with interest at chapter 9.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the borrowed boundary — two books, one contract line</text>`,
  )
  // the lender's territory
  p.push(`<rect x="24" y="54" width="752" height="170" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`)
  p.push(`<text x="400" y="78" text-anchor="middle" font-family="${font}" font-size="13" font-weight="700" fill="#7c3aed">the Algorithms book owns — the analysis craft</text>`)
  topItems.forEach(([left, right], i) => {
    const y = 104 + i * 24
    p.push(`<circle cx="52" cy="${y - 4}" r="3" fill="#7c3aed"/>`)
    p.push(`<text x="62" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${left}</text>`)
    p.push(`<circle cx="416" cy="${y - 4}" r="3" fill="#7c3aed"/>`)
    p.push(`<text x="426" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${right}</text>`)
  })
  // the contract line and its two crossings
  p.push(`<line x1="24" y1="258" x2="776" y2="258" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>`)
  p.push(`<text x="400" y="282" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#64748b">the contract line</text>`)
  p.push(`<line x1="230" y1="224" x2="230" y2="292" stroke="#7c3aed" stroke-width="2"/>`)
  p.push(`<polygon points="230,298 224,288 236,288" fill="#7c3aed"/>`)
  p.push(`<text x="140" y="246" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#7c3aed">the O register — borrowed</text>`)
  p.push(`<line x1="570" y1="298" x2="570" y2="230" stroke="#059669" stroke-width="2"/>`)
  p.push(`<polygon points="570,224 564,234 576,234" fill="#059669"/>`)
  p.push(`<text x="666" y="246" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#059669">returned with interest — ch.9</text>`)
  // this book's territory
  p.push(`<rect x="24" y="298" width="752" height="150" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`)
  p.push(`<text x="400" y="322" text-anchor="middle" font-family="${font}" font-size="13" font-weight="700" fill="#059669">this book owns — the structures and their prices</text>`)
  botItems.forEach(([left, right], i) => {
    const y = 344 + i * 22
    p.push(`<circle cx="52" cy="${y - 4}" r="3" fill="#059669"/>`)
    p.push(`<text x="62" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${left}</text>`)
    p.push(`<circle cx="416" cy="${y - 4}" r="3" fill="#059669"/>`)
    p.push(`<text x="426" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${right}</text>`)
  })
  p.push(
    `<text x="400" y="464" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#d97706">borrow briefly · price honestly · return with interest — the whole contract in one line</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'The Borrowed Boundary, Drawn Honestly' },

  { kind: 'para', text: 'Time to pay the debt of honesty in full, because a borrowed vocabulary used without acknowledgement is how textbooks teach incantations. The analysis craft — the machinery that proves growth claims — belongs to the shelf’s *Algorithms* book, and the division of property is sharp. The lender owns the recurrences: the equations, of the shape $T(n) = 2T(n/2) + n$, that describe the cost of divide-and-conquer methods. The lender owns the master method: the cookbook that solves those recurrences without re-deriving the mathematics each time. The lender owns the lower bounds: the proofs that wall the prices in — among them the classical result that comparison sorting cannot beat the $n \\log n$ scale in the worst case, which is why the sort-once price of 360 is the register’s honest scale and not merely one supplier’s quotation. And the lender owns the full notation family — $\\Theta$, $\\Omega$, little-$o$ — with all its proof obligations. None of that machinery appears in this book except as a citation, and the citation names its chapter.' },

  { kind: 'para', text: 'This book’s property is smaller, sharper, and entirely its own: the per-structure cost table. One honest table per chapter, listing each structure’s operations and the class each one charges, priced in a named unit, worst case unless stated otherwise. The probe unit is this book’s coin. The exactness discipline — $\\lceil \\log_2 60 \\rceil = 6$, never “about 6” — is this book’s law, inherited from lesson 1.1’s ledgers, where the nine-probe name search and the four-probe binary walk were counted to the digit. The structures themselves — the nine of the map, from arrays to graphs — are this book’s territory through chapters 2 to 8. When a later chapter prices one of its operations, the price will be ours and the proof of it — a recurrence, solved — will be the lender’s; the chapter will say so at its table’s foot, every time, because a cost table that hides where its proofs live is not honest.' },

  { kind: 'para', text: 'One more piece of the exactness discipline, because the borrowing must not blur what this book counts exactly. The register’s exponents live among the real numbers, but probes are whole: a walk that mathematically wants 5.91 comparisons pays 6, and the notation for that rounding-up is the ceiling, written ⌈x⌉ — the smallest integer not smaller than x. This is why the binary worst case on the festival manifest is $\\lceil \\log_2 60 \\rceil = 6$, exact, certified by the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$, and not “about 6”: a count is a count. The same discipline ran all through lesson 1.1’s ledgers — the 9 probes that found Indrayani, the 15 that exhausted the unsorted roster, the 4 of the mids walk 8, 12, 10, 11 — and it will run through every table from chapter 2 onward. The floor, ⌊x⌋ — the largest integer not larger than x — will earn its keep in chapter 5, where tree levels round the other way. A book that rounds carelessly at the small end is teaching you to guess at the large end, and this book refuses.' },

  { kind: 'callout', tone: 'theorem', title: 'The floors-and-ceilings law', text: '$\\lceil \\log_2 60 \\rceil = 6$ EXACT — never “about 6”. The certification is the power-of-two sandwich: $2^5 = 32 < 60 \\le 64 = 2^6$. The same law prices the mela — $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$, so $\\lceil \\log_2 1{,}200 \\rceil = 11$ — and the ladder’s rungs 120, 240, 480, 960 and 1,920 at 7, 8, 9, 10 and 11 the same way. Where this book prints a count, the count is exact; where the register prints a class, the class is honest about being a class.' },

  { kind: 'table', caption: 'The borrowed boundary as a census — who owns what, and where it lives. The exercises draw the same division as a map.', head: ['the item', 'who owns it', 'where it lives'], rows: [
    ['the five-class register, as used', 'borrowed', 'this chapter, then every cost table'],
    ['the recurrences', 'Algorithms', 'the sibling book’s divide-and-conquer chapters'],
    ['the master method', 'Algorithms', 'the sibling book’s cookbook'],
    ['the lower bounds (sorting cannot beat the $n \\log n$ scale)', 'Algorithms', 'the sibling book’s proofs'],
    ['the probe unit', 'this book', 'this lesson; every table, every chapter'],
    ['the per-structure cost table', 'this book', 'the spine: chapters 2 through 8'],
    ['the floors-and-ceilings exactness', 'this book', 'every count, from 1.1’s walks onward'],
    ['the red-black tree', 'Algorithms', 'named here, grown there'],
    ['the B+ tree', 'Database Management Systems', 'cross-referenced at chapter 5, grown there'],
  ] },

  { kind: 'para', text: 'What does returning the loan with interest actually mean? Walk it forward. Chapters 2 through 8 publish their tables: arrays, lists, stacks, queues, trees, heaps, hash tables, graphs — each structure priced, each price honest, each proof either given in a line or cited to the lender. By chapter 9 the book owns a complete price list, and that is the interest: the borrowed register arrives as five abstract symbols and returns as five classes with a named structure standing under each one. At that point an algorithm’s fit to a structure can be argued from prices — this search needs a sorted array, that insertion pattern needs a linked head, this priority queue needs a heap — and the engineer holding the argument needs no recurrence solved on the spot to make it. The *Algorithms* book then takes its vocabulary back into richer territory: lower-bound proofs, algorithm design families, the red-black trees this book names but never grows. Two books, one boundary, and the reader who works through both holds the whole craft.' },

  { kind: 'heading', text: 'The Spine of the Book: One Honest Table per Structure' },

  { kind: 'para', text: 'Here is the discipline this lesson exists to install, pinned once and honoured everywhere after: every later chapter prices operations against structures on one honest table. The columns never change — the operations a structure offers, the class each one charges, the unit the prices are counted in, worst case unless a stated average is quoted. The rows are the chapters, and the register below names them all. Read it as a promise, not a table of contents: by the time the book ends you will be able to reproduce every row from memory, priced, because pricing them is what the chapters are for. The GATE lens matters here too, and it is drawn below the list.' },

  { kind: 'list', marker: 'decimal', items: [
    'Chapter 2 — arrays and strings: access, insert, delete, search — the address-arithmetic contract; access already priced $O(1)$ by this lesson’s berth witness.',
    'Chapter 3 — linked lists: the same four operations — the two-prices preview becomes a full table: computed strides against walked couplings.',
    'Chapter 4 — stacks and queues: push, pop, peek, enqueue, dequeue, front — the plate and tea-stall censuses of lesson 1.2 repriced in probes.',
    'Chapter 5 — trees: search, insert, delete, traverse — priced on the height, where the floor notation returns.',
    'Chapter 6 — heaps: insert, extract, peek — the priority queue’s contract, priced on the heap’s height.',
    'Chapter 7 — hash tables: insert, lookup, delete — priced on the load factor, the table’s own crowding measure.',
    'Chapter 8 — graphs: add edge, list neighbours, traverse — priced on the vertex and edge counts together, with the Mathematics shelf’s *Discrete Mathematics* owning the graph theory as mathematics.',
  ] },

  { kind: 'callout', tone: 'exam', title: 'THE GATE LENS', text: 'GATE CSE Section 4 — “Programming and Data Structures” — names the roster this register opens: arrays, stacks, queues, linked lists, trees, BSTs, heaps. Chapters 2 through 6 of this book walk exactly that roster, and the examination’s standing question form is time-complexity identification: a fragment or an operation is described, and the class must be named. The drill this lesson arms you for is three moves: count the honest unit (how many probes, in terms of n?), find the doubling habit (what happens at 2n?), name the rung. The register plus the doubling habits is the complete toolkit, and the wrong options the paper offers are usually a neighbouring rung — linearithmic quoted for quadratic, logarithmic quoted for linear.' },

  { kind: 'para', text: 'The contract closes where it opened, at a price tag. You now hold the register and can read it: five classes, five habits, five railway witnesses — the computed berth, the halved manifest, the roll call, the borrowed sort, the platform handshake. You can write it: $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$, each meaning growth up to a constant, each honestly borrow-marked. And you can demand it: no cost table in the rest of this book gets to price in an unnamed unit, quote an average while implying a worst case, or round a count that could have been exact. One station remains on this chapter’s line — the unit review, which re-runs the three lessons’ witnesses and hands you the map of the road ahead. Beyond it, chapter 2 opens the first structure on the table: arrays and strings, the contiguous contract, address arithmetic — a chapter whose most important row, you now know, was priced a lesson early, by a conductor who never once searched for a berth.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'This book prices every cost table in one honest unit. What, exactly, is one probe?',
      options: [
        'One millisecond of search time on the reference machine — the unit a stopwatch reads.',
        'One array read, with comparisons thrown in free — the verdict costs nothing.',
        'One pass of the enclosing loop, whatever that pass does — the unit a profiler counts.',
        'One comparison between two names — the read that fetched the names is overhead, not price.',
        'One array read plus one comparison — two named parts, and no hiding place for extra work.',
      ],
      answer: 4,
      explain: 'The pinned unit: one probe = one array read plus one comparison, and every walk in lesson 1.1 was counted in exactly this currency — the 9 that found Indrayani, the 15 that exhausted the roster, the 4 of the mids walk. Option 0 prices time, which is machine-dependent: the same walk pays the same count on every machine ever built, and only the clock differs. Option 1 forgets that the verdict is real work — a search without comparisons is not a search. Option 2 counts iterations, but a loop pass is not a fixed currency: one pass may hide one read, three reads or none. Option 3 inverts the honesty — the read is half the work of every search, and a unit that ignores it underprices every walk ever taken.',
    },
    {
      q: 'The reservation chart is pinned to the coach door. Why is berth $i$ priced $O(1)$?',
      options: [
        'Because the coach is small — 60 berths scan quickly enough to count as constant work.',
        'Because berth $i$ sits at offset base + $i$ — the address is computed by arithmetic, never searched for.',
        'Because berths are numbered in ascending order, so a binary walk finds berth $i$ in $\\lceil \\log_2 60 \\rceil$ probes.',
        'Because the conductor memorised the chart this morning — the lookup is cached in a human head.',
        'Because every berth read is followed by exactly one comparison, and one comparison is constant work.',
      ],
      answer: 1,
      explain: 'The pinned witness: berth $i$ of a coach sits at offset base + $i$ — the seat number is computed, not searched. No positions are walked and no range is halved; arithmetic names the address in one stride, and the price does not move whether the coach holds the festival’s 60 berths or the mela’s 1,200. Option 0 confuses smallness with constancy — “small enough” expires the moment $n$ grows, while the class $O(1)$ never does. Option 2 invents a search where none exists: the berth’s place is not looked for at all, so the logarithm never enters. Option 3 leans on a human cache, and no price tag in this book may depend on somebody’s memory. Option 4 describes the probe unit rather than the witness — the berth read pays its read and skips the comparison entirely, because nothing is searched.',
    },
    {
      q: 'Sorting the 60-passenger festival manifest once — what does the borrowed $O(n \\log n)$ register price it at, in probe-units?',
      options: [
        '60 probe-units — the manifest is only read once.',
        '66 probe-units — the 60 reads plus the 6-probe binary search that follows.',
        '354 probe-units — the 360 scale minus the 6-probe search that comes free with the sort.',
        '360 probe-units — the scale $60 \\times 6$, one binary-worst round per name.',
        '1,770 probe-units — the same as the festival handshake, since both touch all the passengers.',
      ],
      answer: 3,
      explain: 'The pinned price: sorting the 60-manifest once costs the scale $60 \\times 6 = 360$ probe-units — the linear pass (60) priced against the logarithmic rounds ($\\lceil \\log_2 60 \\rceil = 6$), taken on loan from the lender’s chapters. Option 0 quotes the roll call: 60 is the price of reading the manifest, not of sorting it. Option 1 adds where the register multiplies — $60 + 6 = 66$ is one pass plus one search, not the sort’s structure. Option 2 subtracts a discount nobody granted — the scale is 360 exact, and nothing about the sort comes free. Option 4 quotes the handshake — 1,770 is the all-pairs greeting count, the quadratic witness, a different job entirely.',
    },
    {
      q: 'The boundary is drawn honestly. In the division this lesson pins, what does THIS book own?',
      options: [
        'The per-structure cost table — the prices the structures charge, one honest table per chapter.',
        'The recurrences — the $T(n) = 2T(n/2) + n$ equations that describe divide-and-conquer costs.',
        'The master method — the cookbook that solves those recurrences without re-deriving them.',
        'The lower bounds — the proofs that no comparison sort beats the $n \\log n$ scale.',
        'The asymptotic craft itself — growth up to a constant, in all its forms and notations.',
      ],
      answer: 0,
      explain: 'The pinned division: the *Algorithms* book owns the analysis craft — the recurrences, the master method, the lower bounds — and this book owns the per-structure cost table, the prices the structures charge. Options 1, 2 and 3 name the lender’s property item by item: the recurrence equations, the cookbook that solves them, and the proofs that wall the sort prices in — each lives in the sibling book, cross-referenced, never duplicated. Option 4 overreaches the farthest: the craft as a whole — the notation family, the proof techniques, the lower-bound machinery — is exactly what is NOT borrowed; only the five-class register is, used honestly and returned with interest at chapter 9.',
    },
    {
      q: 'The manifest doubles from 960 to 1,920 passengers. What happens to the binary worst case, exactly?',
      options: [
        'It doubles too — 10 probes becomes 20.',
        'It holds at 10 — the ladder has run out of room at 960.',
        'It falls to 5 — the larger manifest spreads its probes over more names.',
        'It rises to 12 — one rung more than the mela’s 11, since 1,920 is larger than 1,200.',
        'It rises by exactly one probe, to 11 — $\\lceil \\log_2 1{,}920 \\rceil = 11$, since $2^{10} = 1{,}024 < 1{,}920 \\le 2{,}048 = 2^{11}$.',
      ],
      answer: 4,
      explain: 'The pinned ladder: every doubling adds exactly one probe — 960 pays 10, so 1,920 pays 11, certified by the sandwich $2^{10} = 1{,}024 < 1{,}920 \\le 2{,}048 = 2^{11}$. Option 0 applies the linear reflex to the logarithmic class — doubling the bill is what $O(n)$ does, not what $O(\\log n)$ does. Option 1 freezes a moving class: the ladder never runs out of room, and 1,920 buys its eleventh probe. Option 2 inverts the law — a larger problem never gets cheaper. Option 3 prices by size-competition instead of by the sandwich: 1,920 and 1,200 both sit between 1,024 and 2,048, so both pay 11 — being larger does not buy a rung of its own.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The festival ladder, recited cold. Price all five classes on the 60-passenger Diwali Special — naming each witness and its exact count — and give each class’s doubling habit in one phrase.',
          solution: [
            'Take the constant class first: berth $i$ is read at base + $i$ — computed, not searched — so the witness pays one read, priced $O(1)$; when $n$ doubles, the bill does not move.',
            'So, the logarithmic rung: the PNR-sorted 60-manifest answers a binary search in at most $\\lceil \\log_2 60 \\rceil = 6$ probes, certified by $2^5 = 32 < 60 \\le 64 = 2^6$; each doubling of $n$ adds exactly one probe.',
            'Now, the linear rung: the roll call reads every name once — 60 probes, one per passenger, priced $O(n)$; a doubling reads twice as many.',
            'Now, the linearithmic rung: sorting the manifest once costs the borrowed scale $60 \\times 6 = 360$ probe-units, priced $O(n \\log n)$; a doubling costs slightly more than twice.',
            'Check the quadratic rung: every pair of the 60 greets — $\\frac{60 \\times 59}{2} = 1{,}770$ greetings, priced $O(n^2)$; a doubling nearly quadruples the bill.',
            'Hence the ladder, recited: 1 read · 6 probes · 60 probes · 360 probe-units · 1,770 greetings — five witnesses, five habits, one festival.',
          ],
          answer: '$O(1)$ at 1 read (unchanged on doubling); $O(\\log n)$ at 6 probes (+1 per doubling); $O(n)$ at 60 probes (×2); $O(n \\log n)$ at 360 probe-units (a little more than ×2); $O(n^2)$ at 1,770 greetings (nearly ×4).',
        },
        {
          q: 'The probe unit, defended. Define the probe in one sentence. Then explain why a millisecond, a loop iteration and a bare comparison each fail as the unit. Finally price: reading berth $i$ for any $i$; the binary worst case on the sorted 60-manifest; and the whole-manifest roll call — and say why lesson 1.1’s nine-probe walk was the same currency at a different job.',
          solution: [
            'Take the definition as pinned: one probe = one array read plus one comparison — the honest, two-part unit every table prices.',
            'So, the millisecond fails on machine-dependence: the same walk pays the same probe count on any machine ever built; only the clock changes.',
            'Now, the loop iteration fails on hidden work: one pass of a loop may read once, three times or never, so iteration counts are not a fixed currency.',
            'Now, the bare comparison fails by underpricing: the read that fetches the entry is half the work of every search, and a unit that ignores it is dishonest by a factor.',
            'Check the three prices: berth $i$ costs one computed read at base + $i$, $O(1)$; the binary worst case on the sorted 60 costs $\\lceil \\log_2 60 \\rceil = 6$ probes; the roll call costs 60 probes, $O(n)$.',
            'Hence the nine-probe walk of lesson 1.1 — the name search that found Indrayani at position 9 — is the same currency at a different job: nine reads, nine comparisons, one linear scan by name on a roster sorted only by PNR.',
          ],
          answer: 'One probe = one array read plus one comparison; berth $i$: one computed read, $O(1)$; binary worst on 60: 6 probes; roll call: 60 probes; the nine-probe name walk is the same unit doing linear work.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The mela on the stair. The Mela Special carries 1,200 passengers against the festival’s 60. Place 1,200 on the doubling ladder, prove its binary worst case with the power-of-two sandwich, confirm it with the halving chain, and recite the twenty-fold honesty.',
          solution: [
            'Take the ladder’s neighbouring rungs first: the pins price 960 at 10 probes and 1,920 at 11, and 1,200 sits between the two sizes.',
            'So, the sandwich: $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$, so $\\lceil \\log_2 1{,}200 \\rceil = 11$ — the mela pays the top rung’s price, the same as 1,920.',
            'Now, the halving chain confirms it: 1,200 → 600 → 300 → 150 → 75 → 38 → 19 → 10 → 5 → 3 → 2 → 1 — one probe per arrow, taking the live range to a single name.',
            'Check the arrow count: ten arrows halve 1,200 down to 2, and the eleventh takes 2 to 1 — eleven probes, exactly, with the ceiling rounding every half-name up.',
            'Hence the twenty-fold honesty: $1{,}200 / 60 = 20$ times the passengers for $11 - 6 = 5$ extra probes — the logarithm’s gift, recited exactly.',
          ],
          answer: '1,200 sits between 960 and 1,920 and pays their rung’s price: $\\lceil \\log_2 1{,}200 \\rceil = 11$ probes — twenty times the roster, five extra probes.',
        },
        {
          q: 'The spine, produced. Name the register of tables to come — chapters 2 through 8, the structure each prices, and the operations each chapter will price — and state the discipline every one of those tables signs. Where a price is already pinned, say it.',
          solution: [
            'Take the discipline first, as pinned: every chapter prices operations against structures on one honest table — worst case by default, unit named at the head, counts exact wherever counting is possible.',
            'So, chapter 2, arrays and strings: access, insert, delete, search — and access is already priced $O(1)$ by this lesson’s berth witness, base + $i$ computed, never searched.',
            'Now, chapter 3, linked lists: the same four operations — and the two-prices preview already pins the pair: array access $O(1)$ against linked walking $O(n)$; array head-insert $O(n)$ shifting against linked re-coupling $O(1)$.',
            'Now, chapters 4 through 8: stacks and queues (push, pop, peek, enqueue, dequeue, front — the plate and tea-stall censuses repriced); trees (search, insert, delete, traverse — priced on the height); heaps (insert, extract, peek — priced on the heap’s height); hash tables (insert, lookup, delete — priced on the load factor); graphs (add edge, list neighbours, traverse — priced on the vertex and edge counts).',
            'Check the roster against the GATE line: chapters 2 through 6 open exactly the Section 4 names — arrays, stacks, queues, linked lists, trees, BSTs and heaps — with chapter 7’s hash tables and chapter 8’s graphs completing the nine structures of the map.',
            'Hence the spine: seven tables, one contract each, prices to come — the register the solution figure draws.',
          ],
          answer: 'ch.2 arrays and strings (access already $O(1)$); ch.3 linked lists (the two-prices preview pinned); ch.4 stacks and queues; ch.5 trees; ch.6 heaps; ch.7 hash tables; ch.8 graphs — one honest table per chapter, worst case, unit named.',
          figures: [
            {
              caption: 'The cost-table promise board: the register of chapters 2 to 8 — each row naming the structure its chapter prices, the operations it will price, and the unit that prices them. Chapter 2’s access row is already written by this lesson’s berth witness; the remaining prices are the chapters’ own to publish.',
              svg: ds13CostTableSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The mela priced two ways. Price the mela’s sort-once on the borrowed register and the mela’s handshake exactly; compare each with the festival’s 360 and 1,770; and say what the twenty-fold roster did to each bill.',
          solution: [
            'Take the sort first: the borrowed $O(n \\log n)$ scale prices the 1,200-manifest at $1{,}200 \\times 11 = 13{,}200$ probe-units — the mela’s binary worst case is 11.',
            'So, the handshake: each of the 1,200 greets the other 1,199 — $1{,}200 \\times 1{,}199 = 1{,}438{,}800$ ordered greetings — and halving the double count gives 719,400 greetings.',
            'Now, compare the sorts: 360 against 13,200 — about thirty-seven times the bill for twenty times the roster, because each round also costs 11 probes where the festival’s cost 6 ($13{,}200 / 360 \\approx 36.7$).',
            'Check the handshakes: 1,770 against 719,400 — just over four hundredfold ($719{,}400 / 1{,}770 \\approx 406$), against the pure quadratic law’s $20^2 = 400$, the excess coming from the $-n$ correction inside $\\frac{n(n-1)}{2}$ shrinking in relative terms.',
            'Hence the moral, priced: the logarithmic search barely moved (6 → 11), the linear work moved exactly twentyfold (60 → 1,200), the sort moved about thirty-sevenfold (360 → 13,200) — and the handshake moved four hundredfold (1,770 → 719,400). Class is destiny.',
          ],
          answer: 'Mela sort: 13,200 probe-units, about 36.7 times the festival’s 360; mela handshake: 719,400 greetings, about 406 times the festival’s 1,770 against the quadratic law’s 400 — while the binary search moved only 6 → 11.',
        },
        {
          q: 'The boundary, drawn. Divide the census: for each item, say whether the Algorithms book owns it or this book does — the recurrences; the master method; the lower bounds; the five-class register as used; the probe unit; the per-structure cost table; the floors-and-ceilings exactness; the red-black tree; the B+ tree. Then state what returning the loan with interest at chapter 9 means.',
          solution: [
            'Take the lender’s column first: the recurrences (the $T(n) = 2T(n/2) + n$ equations that describe divide-and-conquer costs), the master method that solves them, the lower bounds that wall the prices in — and the red-black tree, named in this book but grown in the Algorithms book.',
            'So, the borrowed item: the five-class register itself — $O(1)$ through $O(n^2)$ — borrowed for this chapter, used honestly in every later table, with the notation’s own theory left with the lender.',
            'Now, this book’s column: the probe unit (one array read plus one comparison), the per-structure cost table — one honest table per chapter, the spine — and the floors-and-ceilings exactness ($\\lceil \\log_2 60 \\rceil = 6$, never “about 6”).',
            'Now, the third book: the B+ tree belongs to Database Management Systems — the disk-scale structures are that book’s territory, cross-referenced at chapter 5, grown there.',
            'Check what the return means: at chapter 9 every structure stands priced, so an algorithm’s fit to a structure can be argued from prices — the register comes back worth more than it left, because every class now has a named structure standing under it.',
            'Hence the contract line, drawn: borrow briefly, price honestly, return with interest — the solution figure draws the same map.',
          ],
          answer: 'Algorithms owns the recurrences, the master method, the lower bounds and the red-black tree; the five-class register is the borrowed item; this book owns the probe unit, the cost table and the exactness; the B+ tree is the DBMS book’s, cross-referenced at ch.5; the return means every class backed by a priced structure by chapter 9.',
          figures: [
            {
              caption: 'The borrowed boundary map: the Algorithms book’s property above the contract line — the recurrences, the master method, the lower bounds, the tight-bound family, the algorithm families and the growth craft; this book’s property below it — the probe unit, the exactness discipline, the cost table, the five-class register, the nine structures and the spine. The O register crosses the line down as a loan and returns with interest at chapter 9.',
              svg: ds13BoundaryMapSvg(),
            },
          ],
        },
      ],
    },
  ] },
]
