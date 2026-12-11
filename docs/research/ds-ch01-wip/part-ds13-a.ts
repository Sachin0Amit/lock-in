import type { Block } from '../../../src/data/library/types'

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

  { kind: 'para', text: 'Lesson 1.2 closed on a debt. One contract — the List ADT — had been priced twice, and the two bills refused to match: the array-backed list reached position i in a single computed stride while the linked list walked i couplings to arrive at the same seat; the linked list coupled a fresh head in one move while the array shoved every later entry one slot sideways. The lesson named it the two-prices preview and left the money question standing, because a price is meaningless without a currency. This lesson mints the currency. It is the five-class growth register quoted everywhere in computing — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — and this lesson teaches it the way an engineer learns a tolerance: as a promise about growth, stripped of everything accidental, exact about everything that matters.' },

  { kind: 'para', text: 'One confession before the first definition, because this book does its borrowing in the open. The deep theory of the register — what it formally means, how growth claims are proved, where the floors and the walls of the notation lie — is the property of the shelf’s *Algorithms* book, a planned sibling on this same shelf. The recurrences, the master method, the lower-bound proofs: all of it lives there, taught in full, and nothing in this book will pretend otherwise. What a structures book needs is smaller and more urgent: enough of the register to price a structure’s operations honestly, table after table, chapter after chapter. So this book borrows the five classes, uses them under a discipline spelled out below, cites the lender by name whenever the proof behind a price is asked for, and returns the loan with interest at chapter 9 — by which point every structure stands priced and the algorithms that ride them can be chosen on evidence instead of folklore. The borrowing is not a gap in this book. It is a boundary, drawn on purpose, and this lesson’s fourth section draws it in full.' },

  { kind: 'para', text: 'Start with what the notation is not, because most misuse begins there. Big-Oh is not an incantation to be recited over code, and it is not a stopwatch reading. It is a contract about growth, and like every good contract it names exactly what is promised and exactly what is surrendered. When this book writes that an operation costs $O(n)$, it promises: there exist a constant $c$ and a threshold $n_0$ such that for every input at or beyond $n_0$, the operation’s cost never exceeds $c \\cdot n$. Two things are surrendered deliberately. Constant factors go first — whether the roll call reads a name in one microsecond or two is a fact about a machine, not about the method. Lower-order terms go second — the fixed three probes of bookkeeping added to a 60-probe walk vanish into the curve as the manifest grows. What survives both surrenders is the growth habit: what happens to the bill when the problem doubles. That habit is the entire content of the contract, and it is the only thing the cost tables of chapters 2 through 8 will quote.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the complexity contract, borrowed', text: 'To write $f(n) = O(g(n))$ is to promise: there exist constants $c > 0$ and $n_0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for every $n \\ge n_0$. Growth is bounded by a constant multiple of $g(n)$ beyond a threshold. The constant factor and the lower-order terms are surrendered on purpose; the growth habit — the bill’s response to a doubling of $n$ — is what is bought. The symbol itself is borrowed: the *Algorithms* book owns the full notation family — $\\Theta$ for tight bounds, $\\Omega$ for lower bounds, little-$o$ for strict domination — and this book borrows only the upper-bound symbol $O$, saying *tight* in plain words on the rare occasions when it means tight.' },

  { kind: 'equation', latex: 'f(n) = O(g(n)) \\;\\Longleftrightarrow\\; \\exists\\, c > 0,\\; \\exists\\, n_0 \\;\\text{such that}\\; 0 \\le f(n) \\le c \\cdot g(n) \\;\\text{for all}\\; n \\ge n_0', note: 'The contract in symbols. The two existential constants are the two knobs every surrender turns: $c$ absorbs the constant factor, and $n_0$ forgives the small inputs where the discarded lower-order terms still matter. Proving that the knobs can always be set — and proving what can never be promised — is the lender’s craft, used here read-only.' },

  { kind: 'para', text: 'Why count rather than clock? A stopwatch measures one program on one machine on one Tuesday. The same walk pays the same reads on a faster machine, merely quicker, so a timing tells you about the machine and only vaguely about the method. The analysis literature’s own answer is the scientific method — run, measure, hypothesise, predict, validate — and it earns its keep when a program is too tangled to count. But the railway world of this chapter is small enough to count exactly, and this book’s discipline is to count first and clock only when it must. Every price in this lesson is therefore a count of a named unit, defined within a page: whenever a later table says an operation costs $O(\\log n)$, you are entitled to ask *counted in what?* — and the table will have an answer ready. Demanding the unit is what keeps big-Oh honest. Quoting it without one is how it becomes an incantation.' },

  { kind: 'terms', items: [
    { term: 'probe', def: 'This book’s unit of search work: one array read plus one comparison. Defined and defended in this lesson; every cost table in the book prices in probes unless it names another unit at its head.' },
    { term: 'complexity contract', def: 'The promise behind $f(n) = O(g(n))$: growth bounded by a constant multiple of $g(n)$ beyond a threshold $n_0$. Constant factors and lower-order terms are surrendered; the growth habit is kept.' },
    { term: 'worst case', def: 'The input of size $n$ that charges the largest bill. This book prices worst cases by default and says so explicitly whenever it quotes an average instead.' },
    { term: 'growth register', def: 'The five classes this book prices in — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — named constant, logarithmic, linear, linearithmic and quadratic in the wider literature.' },
    { term: 'doubling habit', def: 'What the bill does when $n$ doubles: unchanged for $O(1)$; exactly one probe more for $O(\\log n)$; doubled for $O(n)$; slightly more than doubled for $O(n \\log n)$; nearly quadrupled for $O(n^2)$.' },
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

  { kind: 'para', text: 'Read the board twice — once for its honesty, once for its shock. The honesty first: the bars are drawn on a logarithmic scale, because no honest linear page could hold both 1 and 1,770 — a board on which you could see the first bar would have to be 1,770 units wide to show the last. The scale is labelled and admitted, and the counts printed along the bars are the payload: exact, never rounded, each one certified in the pin ledger of this chapter. Now the shock, in a single line: from the computed berth to the festival handshake, the bill grew one thousand seven hundred and seventy-fold — on the same sixty passengers, in the same coaches, at the same festival. The same $n$, five different worlds. That is the case for this entire chapter in one figure: the class of an operation matters more than any constant, because $n$ is the one thing the world keeps changing on you.' },

  { kind: 'heading', text: 'The Honest Unit, and the Constant Class' },

  { kind: 'para', text: 'Every honest currency names its unit, and this book’s unit is the probe. One probe is one array read plus one comparison: fetch one entry from the manifest, hold it against the name you are hunting. The definition is deliberately two-part. The read is real work — a name cannot be compared before it is fetched — and the comparison is real work too — a fetch without a verdict decides nothing. Lesson 1.1 counted all its walks in this currency without yet naming it: the name search for Indrayani read nine entries aloud and paid 9 probes; the worst case on the fifteen-name roster paid 15; the binary walk that found PNR 47187 read positions 8, 12, 10 and 11 — four probes, each a read and a verdict: too small, too large, too small, found.' },

  { kind: 'para', text: 'The unit earns its honesty by what it refuses to be. It is not a millisecond: time depends on the machine, the language and the compiler, while a probe count is the same number on every machine ever built — that machine-freedom is exactly what the complexity contract buys. It is not a loop iteration: a loop body is a box that may hide one read, three reads or none, and a currency with variable contents is not a currency. It is not a comparison alone: the fetch is half the work of every search, and a unit that ignores it underprices every walk ever taken. Where a later chapter needs a different unit — a tree’s height in chapter 5, a hash table’s load factor in chapter 7, the vertex and edge counts in chapter 8 — the cost table will name the unit at its head and keep it fixed for the whole table. No table in this book prices in an unnamed unit; that is a law of the house, and it is enforced from the next page of this lesson onward.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the probe, this book’s unit', text: 'ONE probe = one array read plus one comparison. The unit every cost table in this book prices in. It is machine-free (the same walk pays the same count everywhere), two-part (read and verdict, neither hidden), and exact (a walk of six probes pays six — never “about six”). Where a table prices in another unit — heights, load factors, vertex and edge counts — it names the unit at its head.' },

  { kind: 'para', text: 'Now the first rung of the ladder, and the only one that never climbs. The Diwali Special stands at the platform, sixty passengers aboard, and the reservation chart is pinned by the coach door: every berth of the coach is numbered, and the numbering runs from a base — the coach’s first berth — onwards in one unbroken sequence. Berth $i$ sits at offset $\\text{base} + i$. Say that again slowly, because it is the quietest superpower in this whole book: the address of berth $i$ is computed, not searched. Nobody walks positions 1, 2, 3 looking for it; nobody halves a range; there is no verdict to return because there is no question to answer. One piece of arithmetic names the berth, one read fetches it, and the coach could hold sixty berths or twelve hundred — the mela’s rake — and the price would not move. That immovability is the constant class, $O(1)$, and the board above prices it at one probe: the read happens, the comparison never does, and the register does not care about the difference.' },

  { kind: 'algorithm', title: 'The berth read — the O(1) witness', lines: [
    { code: 'read berth i of the coach:', note: 'the request: one berth, by number' },
    { code: '  address ← base + i', note: 'arithmetic, not search — the offset is computed' },
    { code: '  return coach[address]', note: 'one read; no comparison, because nothing is searched' },
  ], note: 'No loop, no halving, no verdict: the price is one computed read. Chapter 2 will write this same three-liner as the array’s access operation and price it exactly this way — the address-arithmetic contract, the first row of chapter 2’s cost table, banked here in advance.' },

  { kind: 'para', text: 'Two honest caveats before the class is banked, because the constant class collects more misunderstandings than the rest of the register together. First, $O(1)$ does not mean instant, free or negligible; it means bounded. The berth read pays one read; a three-read operation is just as constant; the contract deliberately refuses to tell them apart, because a factor of three is a machine’s business, not a structure’s. Even the berth size hides in the arithmetic: honest addressing computes base plus $i$ times the berth size, and the multiply is by a constant — the register rounds it away without a qualm, which is the surrender of constant factors doing quiet, useful work. Second, the comparison never happens in the berth read. A probe is a read plus a verdict; the computed access pays its read and has no verdict to pay, which is why the board prices it at one probe and the prose says *one read*. One, half of one, three — all of them constant, all of them $O(1)$, and the register’s deliberate blindness to the difference is not a flaw. It is the point.' },

  { kind: 'callout', tone: 'insight', title: 'The chapter 2 preview, priced early', text: 'The berth arithmetic is array access, wearing a railway uniform. When chapter 2 opens arrays and strings — the first structure on the table — its cost table’s first row is already written by this witness: access priced $O(1)$, because the address of element $i$ is base plus $i$ times the element size, computed in fixed work. Strings ride the same contract: the fourth character of a name is a berth read. Lesson 1.2 promised two prices for one List ADT; this rung is the first of them, and chapter 3’s linked list, with its walking access and its one-move head insert, will be its counterpart.' },

  { kind: 'example', title: 'Illustration 1. Price the five classes on the festival world.', steps: [
    'Take the constant class: berth $i$ is read at $\\text{base} + i$ — arithmetic, not search — so the festival witness pays one computed read: $O(1)$ at 1.',
    'So, the logarithmic rung: the manifest of 60, sorted by PNR, answers a binary search in at most $\\lceil \\log_2 60 \\rceil = 6$ probes, because $2^5 = 32 < 60 \\le 64 = 2^6$: $O(\\log n)$ at 6.',
    'Now, the linear rung: the roll call reads every one of the 60 names once — 60 probes, one per name: $O(n)$ at 60.',
    'Now, the linearithmic rung: sorting the 60-manifest once costs the borrowed scale $60 \\times 6 = 360$ probe-units: $O(n \\log n)$ at 360.',
    'Check the quadratic rung: every pair of the 60 greets — $\\frac{60 \\times 59}{2} = 1{,}770$ greetings: $O(n^2)$ at 1,770 on the platform.',
    'Hence the festival ladder, recited cold: 1 · 6 · 60 · 360 · 1,770 — five witnesses, five worlds, one 60-passenger train.',
  ], answer: 'The festival ladder: $O(1)$ at 1 read, $O(\\log n)$ at 6 probes, $O(n)$ at 60 probes, $O(n \\log n)$ at 360 probe-units, $O(n^2)$ at 1,770 greetings.' },
]
