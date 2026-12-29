import type { Lesson } from '../../src/data/library/types'
/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit A
   Sections 1–2: the price tag on every table; the probe unit; the
   constant-class witness. Body figure 1: the ladder board.
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Body figure — THE LADDER BOARD: the five classes priced as scaled
   bars on the festival world (1 / 6 / 60 / 360 / 1,770), drawn on an
   honest log scale with every count labelled exactly. */
function ds13LadderBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { cls: 'O(1)', witness: 'berth i computed at base + i', count: '1 probe', v: 1, color: '#059669' },
    { cls: 'O(log n)', witness: 'binary worst, sorted manifest', count: '6 probes', v: 6, color: '#2563eb' },
    { cls: 'O(n)', witness: 'the whole manifest read aloud', count: '60 probes', v: 60, color: '#7c3aed' },
    { cls: 'O(n log n)', witness: 'sort once — the borrowed price', count: '360 probe-units', v: 360, color: '#d97706' },
    { cls: 'O(n²)', witness: 'every pair of the 60 greets', count: '1,770 greetings', v: 1770, color: '#dc2626' },
  ]
  const W = 800
  const top = 88
  const rowH = 58
  const barX = 270
  const barW = 396
  const barH = 26
  const logMax = Math.log10(1770)
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 ${W} 424" role="img" aria-label="The ladder board: the five complexity classes priced on the 60-passenger festival manifest — O(1) one computed berth read, O(log n) six probes of binary worst case, O(n) sixty probes to read the manifest whole, O(n log n) three hundred sixty probe-units to sort it once, and O(n²) one thousand seven hundred seventy greetings for every pair. Bars on a logarithmic scale with exact counts labelled.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the ladder board — five prices on the festival manifest</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">probes paid on the 60-passenger Diwali Special · bar lengths on a log scale, every count exact</text>`,
  )
  p.push(
    `<text x="24" y="74" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">the class · the festival witness</text>`,
  )
  p.push(
    `<text x="470" y="74" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">the bill at n = 60</text>`,
  )
  for (const g of [10, 100, 1000]) {
    const gx = barX + barW * (Math.log10(g) / logMax)
    p.push(`<line x1="${gx}" y1="78" x2="${gx}" y2="364" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>`)
    p.push(
      `<text x="${gx}" y="384" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${g === 1000 ? '1,000' : String(g)}</text>`,
    )
  }
  p.push(`<line x1="${barX}" y1="78" x2="${barX}" y2="364" stroke="#64748b" stroke-width="1.5"/>`)
  p.push(`<text x="${barX}" y="384" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">1</text>`)
  rows.forEach((r, i) => {
    const rt = top + i * rowH
    const cy = rt + 22
    p.push(
      `<text x="24" y="${rt + 14}" text-anchor="start" font-family="${font}" font-size="13.5" font-weight="700" fill="${r.color}">${r.cls}</text>`,
    )
    p.push(
      `<text x="24" y="${rt + 31}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${r.witness}</text>`,
    )
    if (r.v === 1) {
      p.push(`<circle cx="${barX}" cy="${cy}" r="8" fill="${r.color}"/>`)
      p.push(
        `<text x="${barX + 16}" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">1 probe</text>`,
      )
    } else {
      const w = barW * (Math.log10(r.v) / logMax)
      p.push(`<rect x="${barX}" y="${cy - 13}" width="${w}" height="${barH}" rx="4" fill="${r.color}"/>`)
      p.push(
        `<text x="${barX + w / 2}" y="${cy + 4.5}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">${r.count}</text>`,
      )
    }
  })
  p.push(
    `<text x="400" y="410" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the bars are log-scaled (one gridline per ×10) so all five fit — every count is exact</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13a: Block[] = [
  { kind: 'heading', text: 'The Price Tag on Every Table' },

  { kind: 'para', text: 'Lesson 1.2 closed on a debt. One contract — the List ADT — had been priced twice, and the two bills refused to match. The array-backed list reached position i in one computed stride. The linked list walked i couplings to arrive at the same seat. The linked list coupled a fresh head in one move, while the array shoved every later entry one slot sideways. The lesson named it the two-prices preview and left the money question standing. Why? Because a price is meaningless without a currency. This lesson mints the currency. It is the five-class growth register quoted everywhere in computing — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — and this lesson teaches it the way an engineer learns a tolerance: a promise about growth, stripped of everything accidental, exact about everything that matters.' },

  { kind: 'para', text: 'One confession before the first definition, because this book does its borrowing in the open. The deep theory of the register — what it formally means, how growth claims are proved, where the floors and the walls of the notation lie — is the property of the shelf’s *Algorithms* book, a planned sibling on this same shelf. The recurrences, the master method, the lower-bound proofs: all of it lives there, taught in full, and nothing in this book will pretend otherwise. What a structures book needs is smaller and more urgent: enough of the register to price a structure’s operations honestly, table after table, chapter after chapter. So this book borrows the five classes. It uses them under a discipline spelled out below. It cites the lender by name whenever a proof is asked for. And it returns the loan with interest at chapter 9 — by which point every structure stands priced, and the algorithms that ride them can be chosen on evidence instead of folklore. The borrowing is not a gap in this book. It is a boundary, drawn on purpose, and this lesson’s fourth section draws it in full.' },

  { kind: 'para', text: 'Start with what the notation is NOT, because most misuse begins there. Big-Oh is not an incantation to recite over code. It is not a stopwatch reading. It is a **contract about growth** — and like every good contract it names exactly what is promised and exactly what is surrendered. When this book writes that an operation costs $O(n)$, it promises: there exist a constant $c$ and a threshold $n_0$ such that for every input at or beyond $n_0$, the operation’s cost never exceeds $c \\cdot n$. Two things are surrendered on purpose. Constant factors go first — whether the roll call reads a name in one microsecond or two is a fact about a machine, not about the method. Lower-order terms go second — the fixed three probes of bookkeeping added to a 60-probe walk vanish into the curve as the manifest grows. What survives both surrenders? The growth habit: what happens to the bill when the problem doubles. That habit is the entire content of the contract. And it is the only thing the cost tables of chapters 2 through 8 will quote.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the complexity contract, borrowed', text: 'To write $f(n) = O(g(n))$ is to promise: there exist constants $c > 0$ and $n_0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for every $n \\ge n_0$. Growth is bounded by a constant multiple of $g(n)$ beyond a threshold. The constant factor and the lower-order terms are surrendered on purpose; the growth habit — the bill’s response to a doubling of $n$ — is what is bought. The symbol itself is borrowed: the *Algorithms* book owns the full notation family — $\\Theta$ for tight bounds, $\\Omega$ for lower bounds, little-$o$ for strict domination — and this book borrows only the upper-bound symbol $O$, saying *tight* in plain words on the rare occasions when it means tight. In five-year-old words: $O(g(n))$ is a promise that your bill grows no faster than $g(n)$ does — maybe a fixed little bit more, never a different shape.' },

  { kind: 'equation', latex: 'f(n) = O(g(n)) \\;\\Longleftrightarrow\\; \\exists\\, c > 0,\\; \\exists\\, n_0 \\;\\text{such that}\\; 0 \\le f(n) \\le c \\cdot g(n) \\;\\text{for all}\\; n \\ge n_0', note: 'The contract in symbols. The two existential constants are the two knobs every surrender turns: $c$ absorbs the constant factor, and $n_0$ forgives the small inputs where the discarded lower-order terms still matter. Proving that the knobs can always be set — and proving what can never be promised — is the lender’s craft, used here read-only.' },

  { kind: 'para', text: 'Why count rather than clock? A stopwatch measures one program, on one machine, on one Tuesday. The same walk pays the same reads on a faster machine — merely quicker. So a timing tells you about the machine, and only vaguely about the method. The analysis literature’s own answer is the scientific method — run, measure, hypothesise, predict, validate — and it earns its keep when a program is too tangled to count. But the railway world of this chapter is small enough to count exactly. This book’s discipline: count first, and clock only when it must. Every price in this lesson is a count of a named unit, defined within a page. Whenever a later table says an operation costs $O(\\log n)$, you are entitled to ask *counted in what?* — and the table will have an answer ready. Demanding the unit is what keeps big-Oh honest. Quoting it without one is how it becomes an incantation.' },

  { kind: 'terms', items: [
    { term: 'probe', def: 'This book’s unit of search work: one array read plus one comparison. Defined and defended in this lesson; every cost table in the book prices in probes unless it names another unit at its head. One read, one verdict — that is all a probe is.' },
    { term: 'complexity contract', def: 'The promise behind $f(n) = O(g(n))$: growth bounded by a constant multiple of $g(n)$ beyond a threshold $n_0$. Constant factors and lower-order terms are surrendered; the growth habit is kept.' },
    { term: 'worst case', def: 'The input of size $n$ that charges the largest bill. This book prices worst cases by default and says so explicitly whenever it quotes an average instead.' },
    { term: 'growth register', def: 'The five classes this book prices in — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — named constant, logarithmic, linear, linearithmic and quadratic in the wider literature.' },
    { term: 'doubling habit', def: 'What the bill does when $n$ doubles: unchanged for $O(1)$; exactly one probe more for $O(\\log n)$; doubled for $O(n)$; slightly more than doubled for $O(n \\log n)$; nearly quadrupled for $O(n^2)$. Grow the problem, watch the bill, name the rung.' },
    { term: 'borrowed boundary', def: 'The named division of labour between this book and the shelf’s *Algorithms* book: the analysis craft is the lender’s, the per-structure cost table is this book’s own.' },
  ] },

  { kind: 'table', caption: 'The five-class register priced on the festival world — the 60-passenger Diwali Special at every rung, each row a witness this lesson walks in full.', head: ['the class', 'the festival witness', 'the bill at n = 60', 'when n doubles'], rows: [
    ['$O(1)$', 'berth i read at base + i — computed, not searched', '1 probe — one read, no verdict', 'unchanged'],
    ['$O(\\log n)$', 'binary worst case on the sorted manifest', '6 probes — $\\lceil \\log_2 60 \\rceil$', 'exactly +1 probe'],
    ['$O(n)$', 'the roll call — every name read once', '60 probes', 'exactly ×2'],
    ['$O(n \\log n)$', 'sorting the manifest once — the borrowed price', '360 probe-units', '×2, and a little more'],
    ['$O(n^2)$', 'every pair of the 60 greets on the platform', '1,770 greetings', 'nearly ×4'],
  ] },

  { kind: 'figure', caption: 'The ladder board: the five classes priced on the festival manifest — one computed berth read, 6 probes of binary worst case, 60 probes of roll call, 360 probe-units to sort once, and 1,770 greetings for all pairs. Bar lengths are drawn on a logarithmic scale (one gridline per ×10) so that all five fit on one board; the counts printed along the bars are exact.', svg: ds13LadderBoardSvg() },

  { kind: 'para', text: 'Read the board twice — once for its honesty, once for its shock. The honesty first. The bars are drawn on a logarithmic scale, because no honest linear page could hold both 1 and 1,770: a board on which you could see the first bar would have to be 1,770 units wide to show the last. The scale is labelled and admitted, and the counts printed along the bars are the payload — exact, never rounded, each one certified in the pin ledger of this chapter. Now the shock, in a single line. From the computed berth to the festival handshake, the bill grew one thousand seven hundred and seventy-fold — on the same sixty passengers, in the same coaches, at the same festival. The same $n$, five different worlds. That is the case for this entire chapter in one figure: the class of an operation matters more than any constant, because $n$ is the one thing the world keeps changing on you.' },

  { kind: 'heading', text: 'The Honest Unit, and the Constant Class' },

  { kind: 'para', text: 'Every honest currency names its unit, and this book’s unit is the **probe**. One probe is one array read plus one comparison: fetch one entry from the manifest, hold it against the name you are hunting. The definition is deliberately two-part. The read is real work — a name cannot be compared before it is fetched. And the comparison is real work too — a fetch without a verdict decides nothing. Lesson 1.1 counted all its walks in this currency without yet naming it. The name search for Indrayani read nine entries aloud and paid 9 probes. The worst case on the fifteen-name roster paid 15. The binary walk that found PNR 47187 read positions 8, 12, 10 and 11 — four probes, each a read and a verdict: too small, too large, too small, found.' },

  { kind: 'para', text: 'The unit earns its honesty by what it refuses to be. It is not a millisecond: time depends on the machine, the language and the compiler, while a probe count is the same number on every machine ever built — that machine-freedom is exactly what the complexity contract buys. It is not a loop iteration: a loop body is a box that may hide one read, three reads or none, and a currency with variable contents is not a currency. It is not a comparison alone: the fetch is half the work of every search, and a unit that ignores it underprices every walk ever taken. Where a later chapter needs a different unit — a tree’s height in chapter 5, a hash table’s load factor in chapter 7, the vertex and edge counts in chapter 8 — the cost table will name the unit at its head and keep it fixed for the whole table. No table in this book prices in an unnamed unit. That is a law of the house, enforced from the next page onward.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the probe, this book’s unit', text: 'ONE probe = one array read plus one comparison. The unit every cost table in this book prices in. It is machine-free (the same walk pays the same count everywhere), two-part (read and verdict, neither hidden), and exact (a walk of six probes pays six — never “about six”). Where a table prices in another unit — heights, load factors, vertex and edge counts — it names the unit at its head.' },

  { kind: 'para', text: 'Now the first rung of the ladder — the only one that never climbs. The Diwali Special stands at the platform, sixty passengers aboard. The reservation chart is pinned by the coach door: every berth of the coach is numbered, and the numbering runs from a base — the coach’s first berth — onwards in one unbroken sequence. Berth $i$ sits at offset $\\text{base} + i$. Say that again slowly, because it is the quietest superpower in this whole book. The address of berth $i$ is COMPUTED, not searched. Nobody walks positions 1, 2, 3 looking for it. Nobody halves a range. There is no verdict to return, because there is no question to answer. One piece of arithmetic names the berth. One read fetches it. And the coach could hold sixty berths or twelve hundred — the mela’s rake — and the price would not move. That immovability is the constant class, $O(1)$. The board above prices it at one probe: the read happens, the comparison never does, and the register does not care about the difference.' },

  { kind: 'algorithm', title: 'The berth read — the O(1) witness', lines: [
    { code: 'read berth i of the coach:', note: 'the request: one berth, by number' },
    { code: '  address ← base + i', note: 'arithmetic, not search — the offset is computed' },
    { code: '  return coach[address]', note: 'one read; no comparison, because nothing is searched' },
  ], note: 'No loop, no halving, no verdict: the price is one computed read. Chapter 2 will write this same three-liner as the array’s access operation and price it exactly this way — the address-arithmetic contract, the first row of chapter 2’s cost table, banked here in advance.' },

  { kind: 'para', text: 'Two honest caveats before the class is banked, because the constant class collects more misunderstandings than the rest of the register together. First: $O(1)$ does not mean instant, free or negligible. It means BOUNDED. The berth read pays one read. A three-read operation is just as constant. The contract deliberately refuses to tell them apart, because a factor of three is a machine’s business, not a structure’s. Even the berth size hides in the arithmetic: honest addressing computes base plus $i$ times the berth size, and the multiply is by a constant — the register rounds it away without a qualm. That is the surrender of constant factors doing quiet, useful work. Second: the comparison never happens in the berth read. A probe is a read plus a verdict. The computed access pays its read and has no verdict to pay — which is why the board prices it at one probe and the prose says *one read*. One, half of one, three — all constant, all $O(1)$. The register’s deliberate blindness to the difference is not a flaw. It is the point.' },

  { kind: 'callout', tone: 'insight', title: 'The chapter 2 preview, priced early', text: 'The berth arithmetic is array access, wearing a railway uniform. When chapter 2 opens arrays and strings — the first structure on the table — its cost table’s first row is already written by this witness: access priced $O(1)$, because the address of element $i$ is base plus $i$ times the element size, computed in fixed work. Strings ride the same contract: the fourth character of a name is a berth read. Lesson 1.2 promised two prices for one List ADT. This rung is the first of them. And chapter 3’s linked list, with its walking access and its one-move head insert, will be its counterpart.' },

  { kind: 'example', title: 'Illustration 1. Price the five classes on the festival world.', steps: [
    'Take the constant class: berth $i$ is read at $\\text{base} + i$ — arithmetic, not search — so the festival witness pays one computed read: $O(1)$ at 1.',
    'So, the logarithmic rung: the manifest of 60, sorted by PNR, answers a binary search in at most $\\lceil \\log_2 60 \\rceil = 6$ probes, because $2^5 = 32 < 60 \\le 64 = 2^6$: $O(\\log n)$ at 6.',
    'Now, the linear rung: the roll call reads every one of the 60 names once — 60 probes, one per name: $O(n)$ at 60.',
    'Now, the linearithmic rung: sorting the 60-manifest once costs the borrowed scale $60 \\times 6 = 360$ probe-units: $O(n \\log n)$ at 360.',
    'Check the quadratic rung: every pair of the 60 greets — $\\frac{60 \\times 59}{2} = 1{,}770$ greetings: $O(n^2)$ at 1,770 on the platform.',
    'Hence the festival ladder, recited cold: 1 · 6 · 60 · 360 · 1,770 — five witnesses, five worlds, one 60-passenger train.',
  ], answer: 'The festival ladder: $O(1)$ at 1 read, $O(\\log n)$ at 6 probes, $O(n)$ at 60 probes, $O(n \\log n)$ at 360 probe-units, $O(n^2)$ at 1,770 greetings.' },
]

/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit B
   Section 3: the ladder walked rung by rung — O(log n), O(n),
   O(n log n), O(n²). Body figure 2: the doubling stair.
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Body figure — THE DOUBLING STAIR: n doubling 60 → 1,920 along a
   log-spaced horizontal, the binary worst case 6 → 11 rising exactly
   one step per doubling, with the mela (1,200) marked on the top rung. */
function ds13DoublingStairSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rungs = [
    { n: '60', p: 6 },
    { n: '120', p: 7 },
    { n: '240', p: 8 },
    { n: '480', p: 9 },
    { n: '960', p: 10 },
    { n: '1,920', p: 11 },
  ]
  const xAt = (i: number) => 140 + i * 100
  const yAt = (p: number) => 300 - (p - 6) * 38
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 800 392" role="img" aria-label="The doubling stair: the binary worst case grows by exactly one probe per doubling of the manifest — 60 needs 6 probes, 120 needs 7, 240 needs 8, 480 needs 9, 960 needs 10, and 1,920 needs 11. The 1,200-passenger Mela Special is marked between the last two rungs, priced at 11 probes, the same height as 1,920.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the doubling stair — each doubling of the manifest adds exactly one probe</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">binary worst case ⌈log₂ n⌉ on six manifests, 60 through 1,920 · the horizontal axis is log-spaced in n</text>`,
  )
  // the probes axis
  p.push(`<line x1="96" y1="96" x2="96" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  p.push(`<text x="96" y="84" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">probes</text>`)
  for (let q = 6; q <= 11; q++) {
    p.push(`<line x1="90" y1="${yAt(q)}" x2="96" y2="${yAt(q)}" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="82" y="${yAt(q) + 4.5}" text-anchor="end" font-family="${font}" font-size="12.5" fill="#64748b">${q}</text>`,
    )
  }
  // the staircase: tread at each rung's level, one riser per doubling
  let d = `M ${xAt(0)} ${yAt(6)}`
  for (let i = 1; i < rungs.length; i++) {
    d += ` L ${xAt(i)} ${yAt(rungs[i - 1].p)} L ${xAt(i)} ${yAt(rungs[i].p)}`
  }
  d += ` L 700 ${yAt(11)}`
  p.push(`<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>`)
  // the rung markers and their n → probes pairs, above each tread midpoint
  rungs.forEach((r, i) => {
    const xMid = i < rungs.length - 1 ? (xAt(i) + xAt(i + 1)) / 2 : 670
    p.push(`<circle cx="${xAt(i)}" cy="${yAt(r.p)}" r="6.5" fill="#2563eb"/>`)
    p.push(
      `<text x="${xMid}" y="${yAt(r.p) - 11}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">${r.n} → ${r.p}</text>`,
    )
  })
  // the mela: 1,200 sits log-spaced between 960 and 1,920, priced 11
  const melaX = xAt(4) + 100 * (Math.log2(1200 / 960))
  p.push(`<rect x="${melaX - 6}" y="${yAt(11) - 6}" width="12" height="12" transform="rotate(45 ${melaX} ${yAt(11)})" fill="#d97706"/>`)
  p.push(
    `<text x="${melaX - 16}" y="${yAt(11) - 26}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#d97706">the mela: 1,200 → 11</text>`,
  )
  // the n axis: ticks at the rungs, ×2 between them
  p.push(`<line x1="96" y1="322" x2="700" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  rungs.forEach((r, i) => {
    p.push(`<line x1="${xAt(i)}" y1="322" x2="${xAt(i)}" y2="328" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="${xAt(i)}" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">${r.n}</text>`,
    )
    if (i < rungs.length - 1) {
      p.push(
        `<text x="${(xAt(i) + xAt(i + 1)) / 2}" y="344" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">×2</text>`,
      )
    }
  })
  p.push(
    `<text x="400" y="370" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">manifest size n — one equal step per doubling (a log-spaced axis), and the worst case climbs one probe per step</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Ladder, Walked Rung by Rung' },

  { kind: 'para', text: 'The constant class sits alone at the bottom of the register, paying nothing as the world grows. The four rungs above it each answer growth with a different habit. And the festival world — sixty passengers at the small end, twelve hundred at the mela — prices them all without a single made-up number. This section walks the ladder one rung at a time: the class, its railway witness, its exact count, and the habit its bill shows when the platform crowd doubles. Keep lesson 1.1’s binary walk in your fingers as you climb. Positions 8, 12, 10 and 11 were four probes on fifteen names, every probe a read and a verdict. And every rung below is that same walk, scaled.' },

  { kind: 'para', text: 'The logarithmic rung first, because it is the rung the sorted manifest bought. Lesson 1.1 established the bargain: a sorted roster answers a binary search in at most $\\lceil \\log_2 n \\rceil$ probes, because each probe halves the live range and hands back a verdict — too small, too large, found. On the festival’s 60-passenger manifest the worst case is 6 probes, exactly: $2^5 = 32 < 60 \\le 64 = 2^6$, so $\\lceil \\log_2 60 \\rceil = 6$. On the mela’s 1,200-passenger manifest it is 11, exactly: $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$. Hold the two side by side, and the rung’s famous kindness to large $n$ appears. Twenty times the passengers — $1{,}200 / 60 = 20$ — cost five extra probes, $11 - 6$. A crowd twenty times larger pays a bill under twice as tall. No other rung of the ladder forgives growth so completely. And no rung is quoted more often in the chapters ahead.' },

  { kind: 'para', text: 'The rung’s habit, stated as a law: every doubling of the manifest adds exactly one probe. Doubling from 60 to 120 pushes the worst case from 6 to 7. Doubling again to 240 gives 8. Then 480 gives 9, 960 gives 10, and 1,920 gives 11. Six rungs of the ladder, one probe per doubling — never a half, never a skip — and the pin ledger certifies every rung. The figure below draws the law as a staircase, and the mela is marked where it actually stands: 1,200 sits between 960 and 1,920, so it shares the top rung’s price — 11 probes — with a manifest more than half again its size. That is the whole character of the logarithm in one drawing. The stair’s tread stretches on forever. The risers never grow.' },

  { kind: 'derivation', title: 'Why Six, Exactly: the Halving Chain', statement: 'The binary worst case on $n$ sorted names is $\\lceil \\log_2 n \\rceil$ probes. For the festival manifest, $n = 60$ — and the count can be watched happening.', steps: [
    { label: 'open the range', formula: '60', explanation: 'The whole sorted manifest is live: any of the 60 names could still be the quarry.' },
    { label: 'probe 1 halves', formula: '60 \\to 30', explanation: 'The middle name is read and compared; the verdict kills half the live range.' },
    { label: 'probe 2 halves', formula: '30 \\to 15', explanation: 'Another read, another verdict; fifteen names remain live.' },
    { label: 'probe 3 halves', formula: '15 \\to 8', explanation: 'The ceiling takes 7.5 up to 8 — a live range cannot hold half a name.' },
    { label: 'probes 4 to 6', formula: '8 \\to 4 \\to 2 \\to 1', explanation: 'Three more halvings take the live range down to a single name; the sixth verdict is the last any walk could possibly need.' },
  ], result: 'Six halvings take 60 names to one: $\\lceil \\log_2 60 \\rceil = 6$ — exact, never “about”. The same chain takes 1,200 to 1 in eleven halvings — 600, 300, 150, 75, 38, 19, 10, 5, 3, 2, 1 — which is why the mela pays 11.' },

  { kind: 'figure', caption: 'The doubling stair: the binary worst case rises by exactly one probe per doubling of the manifest — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11. The horizontal axis is log-spaced (one equal step per doubling); the 1,200-passenger Mela Special is marked between the last two rungs, priced at the top rung’s 11 probes.', svg: ds13DoublingStairSvg() },

  { kind: 'example', title: 'Illustration 2. Walk the doubling ladder from festival to mela.', steps: [
    'Take the festival rung: 60 passengers, binary worst case $\\lceil \\log_2 60 \\rceil = 6$ — the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$ certifies it.',
    'So, double once: 120 passengers sit between $2^6 = 64$ and $2^7 = 128$, so $\\lceil \\log_2 120 \\rceil = 7$ — one probe added, exactly.',
    'Now, keep climbing: 240 sits between 128 and 256, so 8 probes; 480 between 256 and 512, so 9; 960 between 512 and 1,024, so 10; 1,920 between 1,024 and 2,048, so 11.',
    'Check the mela against the ladder: 1,200 also sits between 1,024 and 2,048, so it pays the top rung’s price — 11 probes — side by side with 1,920, though it is barely over half that size.',
    'Hence the twenty-fold honesty, recited: $1{,}200 / 60 = 20$ times the passengers for $11 - 6 = 5$ extra probes — the logarithm’s gift, and the reason the sorted manifest was worth buying in lesson 1.1.',
  ], answer: 'The ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — every doubling adds exactly one probe, and the mela’s 1,200 pays the top rung’s 11.' },

  { kind: 'para', text: 'One rung up, the logarithm’s generosity ends and linearity begins its honest arithmetic. The roll call needs every name. The conductor walks the manifest front to back, reads each berth’s passenger aloud, and ticks the chart — sixty names, sixty probes, nothing skipped and nothing read twice. The linear class $O(n)$ is exactly this shape: a constant amount of work per element, paid on every element, because the question itself — is everyone aboard? — cannot be answered without touching everyone. The mela’s roll call pays 1,200. And when a question genuinely needs all the data, linear is not a failure of imagination. It is the floor. Lesson 1.1 measured the same shape from the other side: the average successful name search on the festival’s 60 paid 30.5 probes — $(1 + 60)/2$ — which is also linear, merely with a smaller constant in front. The register prices both at $O(n)$ and does not apologise: average and worst case are different promises, and a table that quotes one while implying the other is lying twice.' },

  { kind: 'algorithm', title: 'The roll call — the O(n) witness', lines: [
    { code: 'roll call over the manifest of n passengers:', note: 'the request: every name, once' },
    { code: '  for i from 1 to n:', note: 'one pass — no skipping, no revisiting' },
    { code: '    read manifest[i]', note: 'one probe: one read, one comparison against the chart' },
    { code: '    tick the name aloud', note: 'the work the read buys' },
  ], note: 'Every name is read exactly once: the price is n probes — 60 for the festival, 1,200 for the mela. The loop shape is the class: one pass, constant work per step, and no shortcut, because the question needs every answer.' },

  { kind: 'para', text: 'The fourth rung is the first borrowed one, and the honesty here is the point of the whole lesson. Sorting the festival’s 60-name manifest once — a good comparison sort — costs the scale $60 \\times 6 = 360$ probe-units: roughly one binary-worst-case round of comparisons per name. Why that shape, and not something cheaper? The honest answer: the proof does not live in this book. The recurrences that describe divide-and-conquer sorting — equations of the shape $T(n) = 2T(n/2) + n$ — are the *Algorithms* book’s material. So is the master method that solves them. So is the classical lower bound saying that comparison sorting itself cannot beat the $n \\log n$ scale in the worst case. This book takes the price the way an engineer takes a supplier’s quote: cited, trusted for this chapter’s arithmetic, and verified in the lender’s own chapters. The register reads $O(n \\log n)$. The festival pays 360. The mela pays $1{,}200 \\times 11 = 13{,}200$. And the pin ledger banks every figure.' },

  { kind: 'para', text: 'Price the sort against what it buys, because 360 is not a cost — it is an investment. Unsorted, every name search on the festival manifest pays the linear price, 60 probes worst case. Sorted, every search pays 6. Compare the two programs over $k$ searches. Sort-then-search pays $360 + 6k$. Search-the-unsorted-manifest pays $60k$. At $k = 6$ the unsorted program still leads, 360 to 396. At $k = 7$ the sorted program takes the lead for good, 402 to 420, and every search after that widens the gap by 54 probes. Seven searches — one week of the festival’s booking office — and the sort has paid for itself. This little piece of arithmetic is the entire business case for every sorted structure in this book. And you did not need a single theorem to check it.' },

  { kind: 'para', text: 'The top rung of this book’s register is the quadratic, and its festival witness is the most physical of the five: the greeting. The Diwali Special has arrived. Sixty passengers step onto the platform. Festival manners demand that every pair greet — every two passengers, once each. The count is a piece of arithmetic every engineer should be able to do cold, and it is worth doing slowly. Why? Because the shape of the count — the number of pairs among $n$ things — returns in every chapter of this book, most loudly in chapter 8, where graphs will count their edges exactly this way.' },

  { kind: 'derivation', title: 'The Handshake Counted Honestly', statement: 'Sixty passengers stand on the platform. Every pair greets, each pair exactly once. Count the greetings.', steps: [
    { label: 'count ordered greetings', formula: '60 \\times 59 = 3{,}540', explanation: 'Each of the 60 passengers greets the other 59 — but this counts every pair twice: once when A greets B, once when B greets A.' },
    { label: 'halve the double count', formula: '3{,}540 \\div 2 = 1{,}770', explanation: 'A greeting between two passengers is one greeting, not two; the ordered count double-counts every pair, so the honest count halves it.' },
    { label: 'state the general law', formula: '\\frac{n(n-1)}{2}', explanation: 'n passengers greet in n(n − 1)/2 pairs — the quadratic class wearing its exact festival form.' },
  ], result: 'The festival handshake: $\\frac{60 \\times 59}{2} = 1{,}770$ greetings — the quadratic witness $O(n^2)$ priced on the platform, pair by pair.' },

  { kind: 'algorithm', title: 'The festival handshake — the O(n²) witness', lines: [
    { code: 'every pair greets:', note: 'the request: all pairs, each exactly once' },
    { code: '  for i from 1 to 59:', note: 'passenger i greets everyone after them' },
    { code: '    for j from i+1 to 60:', note: 'the inner loop starts one later — no self-greetings, no double greetings' },
    { code: '      greet(passenger[i], passenger[j])', note: 'one greeting per pair: 60 × 59 / 2 = 1,770 in all' },
  ], note: 'Two nested loops, the inner one starting one step later each time, and the pair count falls out — the quadratic class in its purest code shape. The mela’s platform would pay 1,200 × 1,199 / 2 = 719,400 greetings, and chapter 8 will meet this same pair structure again when graphs count their edges.' },

  { kind: 'para', text: 'These five are not an arbitrary handful. They are the census of common growth that real structures actually charge, and the wider literature gives the rungs one-word names: constant, logarithmic, linear, linearithmic, quadratic. (The census runs on past this book’s needs — cubic, exponential — but no structure in chapters 2 through 8 charges those rates for its core operations, and this book’s tables stop where its structures stop.) What makes the census usable is that each rung answers the doubling question differently — and the doubling question is the fastest sanity check an engineer owns. Grow the problem twice as large. Watch the bill. Name the rung. Constant work does not move. Logarithmic work gains a single probe. Linear work doubles. Linearithmic work slightly more than doubles — the $n$ doubles while the $\\log n$ gains one. Quadratic work almost quadruples. The table below prices both ends of the festival world on all five rungs. Read its last column aloud until the habits feel like reflexes.' },

  { kind: 'table', caption: 'The register priced at both ends of the festival world — the 60-passenger Diwali Special and the 1,200-passenger Mela Special — with each rung’s doubling habit named.', head: ['the class', 'the festival, n = 60', 'the mela, n = 1,200', 'when n doubles'], rows: [
    ['$O(1)$', '1 read — computed', '1 read — computed', 'unchanged'],
    ['$O(\\log n)$', '6 probes', '11 probes', 'exactly +1 probe'],
    ['$O(n)$', '60 probes', '1,200 probes', 'exactly ×2'],
    ['$O(n \\log n)$', '360 probe-units', '$1{,}200 \\times 11 = 13{,}200$ probe-units', '×2, and a little more'],
    ['$O(n^2)$', '1,770 greetings', '$\\frac{1{,}200 \\times 1{,}199}{2} = 719{,}400$ greetings', 'nearly ×4'],
  ] },

  { kind: 'para', text: 'Now read the mela column downward and feel the rungs separate. The computed berth read pays the same single stride at both ends — the constant class’s indifference. The binary search pays 11 for twenty times the names — the logarithm’s near-indifference. The roll call pays a flat twenty times more — linearity’s honesty. The sort pays 13,200 against 360, about thirty-seven times — a little ahead of the twentyfold roster, because each of the mela’s rounds is itself dearer: 11 probes where the festival’s cost 6. And the handshake pays 719,400 greetings against 1,770 — just over four hundredfold. Why? 20 is the factor on $n$, and $20^2 = 400$ is the factor on $n^2$ — with the exact bill running a shade above four hundred, since the $-n$ correction inside $\\frac{n(n-1)}{2}$ matters relatively less as the crowd grows. This is the whole point of the register, drawn in a single column. The class of the operation decides how the bill responds to the world’s growth. And no amount of clever constant-factor tuning moves an operation between rungs.' },

  { kind: 'formula', name: 'the binary worst case on n sorted names', latex: '\\left\\lceil \\log_2 n \\right\\rceil', note: 'The halving law in symbols: each probe halves the live range, so the walk ends within ⌈log₂ n⌉ probes. The festival: ⌈log₂ 60⌉ = 6. The mela: ⌈log₂ 1,200⌉ = 11.' },

  { kind: 'formula', name: 'the handshake count', latex: '\\frac{n(n-1)}{2}', note: 'Every pair among n, each pair once: n(n − 1)/2. The festival platform: 60 × 59 / 2 = 1,770 greetings — the exact face of the quadratic class.' },
]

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

  { kind: 'para', text: 'Time to pay the debt of honesty in full, because a borrowed vocabulary used without acknowledgement is how textbooks teach incantations. The analysis craft — the machinery that proves growth claims — belongs to the shelf’s *Algorithms* book, and the division of property is sharp. The lender owns the recurrences: the equations, of the shape $T(n) = 2T(n/2) + n$, that describe the cost of divide-and-conquer methods. The lender owns the master method: the cookbook that solves those recurrences without re-deriving the mathematics each time. The lender owns the lower bounds: the proofs that wall the prices in — among them the classical result that comparison sorting cannot beat the $n \\log n$ scale in the worst case, which is why the sort-once price of 360 is the register’s honest scale and not merely one supplier’s quotation. And the lender owns the full notation family — $\\Theta$, $\\Omega$, little-$o$ — with all its proof obligations. None of that machinery appears in this book except as a citation. And the citation names its chapter.' },

  { kind: 'para', text: 'This book’s property is smaller, sharper, and entirely its own: the per-structure cost table. One honest table per chapter, listing each structure’s operations and the class each one charges, priced in a named unit, worst case unless stated otherwise. The probe unit is this book’s coin. The exactness discipline — $\\lceil \\log_2 60 \\rceil = 6$, never “about 6” — is this book’s law, inherited from lesson 1.1’s ledgers, where the nine-probe name search and the four-probe binary walk were counted to the digit. The structures themselves — the nine of the map, from arrays to graphs — are this book’s territory through chapters 2 to 8. When a later chapter prices one of its operations, the price is ours and the proof of it — a recurrence, solved — is the lender’s. The chapter will say so at its table’s foot, every time. A cost table that hides where its proofs live is not honest.' },

  { kind: 'para', text: 'One more piece of the exactness discipline, because the borrowing must not blur what this book counts exactly. The register’s exponents live among the real numbers, but probes are whole: a walk that mathematically wants 5.91 comparisons pays 6. The notation for that rounding-up is the ceiling, written ⌈x⌉ — the smallest integer not smaller than x. This is why the binary worst case on the festival manifest is $\\lceil \\log_2 60 \\rceil = 6$, exact, certified by the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$ — and not “about 6”. A count is a count. The same discipline ran all through lesson 1.1’s ledgers — the 9 probes that found Indrayani, the 15 that exhausted the unsorted roster, the 4 of the mids walk 8, 12, 10, 11 — and it will run through every table from chapter 2 onward. The floor, ⌊x⌋ — the largest integer not larger than x — will earn its keep in chapter 5, where tree levels round the other way. A book that rounds carelessly at the small end is teaching you to guess at the large end. This book refuses.' },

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

  { kind: 'para', text: 'What does returning the loan with interest actually mean? Walk it forward. Chapters 2 through 8 publish their tables: arrays, lists, stacks, queues, trees, heaps, hash tables, graphs — each structure priced, each price honest, each proof either given in a line or cited to the lender. By chapter 9 the book owns a complete price list, and that is the interest. The borrowed register arrives as five abstract symbols and returns as five classes with a named structure standing under each one. At that point an algorithm’s fit to a structure can be argued from prices — this search needs a sorted array, that insertion pattern needs a linked head, this priority queue needs a heap — and the engineer holding the argument needs no recurrence solved on the spot to make it. The *Algorithms* book then takes its vocabulary back into richer territory: lower-bound proofs, algorithm design families, the red-black trees this book names but never grows. Two books, one boundary. And the reader who works through both holds the whole craft.' },

  { kind: 'heading', text: 'The Spine of the Book: One Honest Table per Structure' },

  { kind: 'para', text: 'Here is the discipline this lesson exists to install, pinned once and honoured everywhere after: every later chapter prices operations against structures on one honest table. The columns never change — the operations a structure offers, the class each one charges, the unit the prices are counted in, worst case unless a stated average is quoted. The rows are the chapters, and the register below names them all. Read it as a promise, not a table of contents. By the time the book ends you will be able to reproduce every row from memory, priced — because pricing them is what the chapters are for. The GATE lens matters here too, and it is drawn below the list.' },

  { kind: 'list', marker: 'decimal', items: [
    'Chapter 2 — arrays and strings: access, insert, delete, search — the address-arithmetic contract; access already priced $O(1)$ by this lesson’s berth witness.',
    'Chapter 3 — linked lists: the same four operations — the two-prices preview becomes a full table: computed strides against walked couplings.',
    'Chapter 4 — stacks and queues: push, pop, peek, enqueue, dequeue, front — the plate and tea-stall censuses of lesson 1.2 repriced in probes.',
    'Chapter 5 — trees: search, insert, delete, traverse — priced on the height, where the floor notation returns.',
    'Chapter 6 — heaps: insert, extract, peek — the priority queue’s contract, priced on the heap’s height.',
    'Chapter 7 — hash tables: insert, lookup, delete — priced on the load factor, the table’s own crowding measure.',
    'Chapter 8 — graphs: add edge, list neighbours, traverse — priced on the vertex and edge counts together, with the Mathematics shelf’s *Discrete Mathematics* owning the graph theory as mathematics.',
  ] },

  { kind: 'callout', tone: 'exam', title: 'THE GATE LENS', text: 'GATE CSE Section 4 — “Programming and Data Structures” — names the roster this register opens: arrays, stacks, queues, linked lists, trees, BSTs, heaps. Chapters 2 through 6 of this book walk exactly that roster. And the examination’s standing question form is time-complexity identification: a fragment or an operation is described, and the class must be named. The drill this lesson arms you for is three moves. Count the honest unit (how many probes, in terms of n?). Find the doubling habit (what happens at 2n?). Name the rung. The register plus the doubling habits is the complete toolkit. And the wrong options the paper offers are usually a neighbouring rung — linearithmic quoted for quadratic, logarithmic quoted for linear.' },

  { kind: 'para', text: 'The contract closes where it opened, at a price tag. You now hold the register and can read it: five classes, five habits, five railway witnesses — the computed berth, the halved manifest, the roll call, the borrowed sort, the platform handshake. You can write it: $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — each meaning growth up to a constant, each honestly borrow-marked. And you can demand it: no cost table in the rest of this book gets to price in an unnamed unit, quote an average while implying a worst case, or round a count that could have been exact. One station remains on this chapter’s line — the unit review, which re-runs the three lessons’ witnesses and hands you the map of the road ahead. Beyond it, chapter 2 opens the first structure on the table: arrays and strings, the contiguous contract, address arithmetic. And its most important row, you now know, was priced a lesson early — by a conductor who never once searched for a berth.' },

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
      explain: 'The pinned unit: one probe = one array read plus one comparison. Every walk in lesson 1.1 was counted in exactly this currency — the 9 that found Indrayani, the 15 that exhausted the roster, the 4 of the mids walk. Option 0 prices time, which is machine-dependent: the same walk pays the same count on every machine ever built, and only the clock differs. Option 1 forgets that the verdict is real work — a search without comparisons is not a search. Option 2 counts iterations, but a loop pass is not a fixed currency: one pass may hide one read, three reads or none. Option 3 inverts the honesty — the read is half the work of every search, and a unit that ignores it underprices every walk ever taken.',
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
      explain: 'The pinned witness: berth $i$ of a coach sits at offset base + $i$ — the seat number is COMPUTED, not searched. No positions are walked and no range is halved. Arithmetic names the address in one stride, and the price does not move whether the coach holds the festival’s 60 berths or the mela’s 1,200. Option 0 confuses smallness with constancy — “small enough” expires the moment $n$ grows, while the class $O(1)$ never does. Option 2 invents a search where none exists: the berth’s place is not looked for at all, so the logarithm never enters. Option 3 leans on a human cache, and no price tag in this book may depend on somebody’s memory. Option 4 describes the probe unit rather than the witness — the berth read pays its read and skips the comparison entirely, because nothing is searched.',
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
      explain: 'The pinned price: sorting the 60-manifest once costs the scale $60 \\times 6 = 360$ probe-units — the linear pass (60) priced against the logarithmic rounds ($\\lceil \\log_2 60 \\rceil = 6$), taken on loan from the lender’s chapters. Option 0 quotes the roll call: 60 is the price of READING the manifest, not of sorting it. Option 1 adds where the register multiplies — $60 + 6 = 66$ is one pass plus one search, not the sort’s structure. Option 2 subtracts a discount nobody granted — the scale is 360 exact, and nothing about the sort comes free. Option 4 quotes the handshake — 1,770 is the all-pairs greeting count, the quadratic witness, a different job entirely.',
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
      explain: 'The pinned division: the *Algorithms* book owns the analysis craft — the recurrences, the master method, the lower bounds — and this book owns the per-structure cost table, the prices the structures charge. Options 1, 2 and 3 name the lender’s property item by item: the recurrence equations, the cookbook that solves them, and the proofs that wall the sort prices in — each lives in the sibling book, cross-referenced, never duplicated. Option 4 overreaches the farthest: the craft as a whole — the notation family, the proof techniques, the lower-bound machinery — is exactly what is NOT borrowed. Only the five-class register is, used honestly and returned with interest at chapter 9.',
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


export const lesson13: Lesson = {
  id: 'ds-complexity-contract-borrowed',
  number: '1.3',
  title: 'The Complexity Contract, Borrowed',
  concepts: [
          'The probe unit: one array read plus one comparison',
          'The constant class: berth i at base + i, computed not searched',
          'The doubling ladder: every doubling adds exactly one probe',
          'The borrowed boundary: Algorithms owns the craft, this book owns the tables',
          'The cost-table discipline: operations priced on one honest table',
  ],
  objectives: [
          'Define the probe and price the five register classes on the festival world',
          'Walk the doubling ladder 60-120-240-480-960-1920 through 6-11',
          'Price the sort-once investment: 60 probes deep against the linear 60',
          'Price the handshake: 60 passengers, 1,770 greetings on the platform',
          'Name the borrowed boundary: what this book prices and what Algorithms owns',
  ],
  prerequisites: ['ds-abstract-data-type-idea'],
  sources: ['cs-ds-clrs3e', 'cs-ds-sedgewick4e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks13a,
    ...blocks13b,
    ...blocks13c,
  ],
}
