import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — THE FORMULA PLATE: the examination’s two formula   */
/* families walked on one berth — 0-based (2,24) and 1-based (3,25),    */
/* both computing 72·2 + 24 = 168 elements → 672 bytes (PIN B06).      */
/* ------------------------------------------------------------------ */
function ds22FormulaPlateSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const p: string[] = []
  const W = 800
  const H = 446
  const chip = (x: number, y: number, label: string, fill: string): number => {
    const w = label.length * 7.2 + 24
    p.push(`<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${fill}"/>`)
    p.push(`<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${label}</text>`)
    return x + w
  }
  const arrow = (x: number, y: number) => {
    p.push(`<text x="${x + 11}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  }
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The formula plate. The 0-based family, LOC equals base plus 4 times 72 i plus j, walked on the pair (2, 24): 72 times 2 equals 144, plus 24 equals 168 elements, times 4 equals 672 bytes. The 1-based family, LOC equals base plus 4 times 72 times i minus 1 plus j minus 1, walked on the pair (3, 25): the same 144 plus 24 equals 168, times 4 equals 672 bytes. Verdict: two countings, one berth, one address — base plus 672." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(
    `<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the formula plate — two countings, one berth, one address</text>`,
  )
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">0-based (2, 24) and 1-based (3, 25) name the same cell of R[1..8][1..72] — both walk to element 168 · byte 672</text>`,
  )
  // panel A — the 0-based family
  p.push(`<rect x="40" y="60" width="714" height="140" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`)
  p.push(`<text x="56" y="84" font-size="13" font-weight="700" fill="#7c3aed">the 0-based family — C and Java count positions from 0</text>`)
  p.push(`<text x="56" y="108" font-size="13" fill="#1e293b">LOC(R[i][j]) = base + 4 × (72·i + j)    with i = 0…7, j = 0…71</text>`)
  p.push(`<text x="56" y="132" font-size="12" fill="#334155">walk the 0-based pair (i, j) = (2, 24) — coach 3, berth 25 by the railway’s counting:</text>`)
  let cx = 56
  cx = chip(cx, 150, '72 × 2 = 144', '#7c3aed')
  arrow(cx, 150)
  cx = chip(cx + 22, 150, '144 + 24 = 168', '#7c3aed')
  arrow(cx, 150)
  cx = chip(cx + 22, 150, '168 × 4 = 672 bytes', '#7c3aed')
  // panel B — the 1-based family
  p.push(`<rect x="40" y="218" width="714" height="140" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`)
  p.push(`<text x="56" y="242" font-size="13" font-weight="700" fill="#059669">the 1-based family — the railway counts berths from 1</text>`)
  p.push(`<text x="56" y="266" font-size="13" fill="#1e293b">LOC(R[i][j]) = base + 4 × (72·(i − 1) + (j − 1))    with i = 1…8, j = 1…72</text>`)
  p.push(`<text x="56" y="290" font-size="12" fill="#334155">walk the 1-based pair (i, j) = (3, 25) — the same berth by the valley’s own counting:</text>`)
  cx = 56
  cx = chip(cx, 308, '72 × 2 = 144', '#059669')
  arrow(cx, 308)
  cx = chip(cx + 22, 308, '144 + 24 = 168', '#059669')
  arrow(cx, 308)
  cx = chip(cx + 22, 308, '168 × 4 = 672 bytes', '#059669')
  // the verdict bar
  p.push(`<rect x="40" y="374" width="714" height="34" rx="6" fill="#1e293b"/>`)
  p.push(
    `<text x="397" y="395" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">the translation: 0-based (i, j) = 1-based (i + 1, j + 1) — one berth, one address: base + 672</text>`,
  )
  p.push(
    `<text x="400" y="428" text-anchor="middle" font-size="12" fill="#64748b">the standing trap: never plug a 0-based pair into a 1-based formula — the counting is part of the declaration</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — THE LEVEL WALK: the rake’s bay stack drawn as      */
/* three 576-cell level plates, level 2 highlighted, the 3D walk        */
/* traced — one full level (576) + the in-level row-major walk (168)    */
/* = element offset 744 → byte 2,976 (PIN B08).                         */
/* ------------------------------------------------------------------ */
function ds22LevelWalkSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const p: string[] = []
  const W = 800
  const H = 448
  const px = 100
  const pw = 600
  const phh = 56
  const levels = [
    { y: 72, label: 'level 1', line: 'element offsets 0…575 · bytes 0…2,303', hot: false },
    { y: 156, label: 'level 2', line: 'element offsets 576…1,151 · bytes 2,304…4,607', hot: true },
    { y: 240, label: 'level 3', line: 'element offsets 1,152…1,727 · bytes 4,608…6,911', hot: false },
  ]
  const chip = (x: number, y: number, label: string, fill: string): number => {
    const w = label.length * 7.2 + 24
    p.push(`<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${fill}"/>`)
    p.push(`<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${label}</text>`)
    return x + w
  }
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The bay stack. Three level plates of 576 cells each: level 1 at element offsets 0 through 575, level 2 at 576 through 1,151, level 3 at 1,152 through 1,727. Level 2 is highlighted; the walk traces one full level of 576 cells below, plus the in-level row-major walk of 168, giving element offset 744, byte 2,976. The whole stack: 1,728 cells, 6,912 bytes." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(`<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the bay stack — three levels, one walk</text>`)
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">R[1..8][1..72][1..3] · 8 × 72 × 3 = 1,728 cells · the level stride is one full grid: 576 cells · 2,304 bytes</text>`,
  )
  for (const L of levels) {
    p.push(
      `<rect x="${px}" y="${L.y}" width="${pw}" height="${phh}" rx="8" fill="#e2e8f0" stroke="${L.hot ? '#059669' : '#94a3b8'}" stroke-width="${L.hot ? 2 : 1.2}"/>`,
    )
    p.push(`<text x="92" y="${L.y + 33}" text-anchor="end" font-size="12.5" font-weight="700" fill="${L.hot ? '#059669' : '#64748b'}">${L.label}</text>`)
    p.push(`<text x="120" y="${L.y + 33}" font-size="12.5" fill="#1e293b">${L.line}</text>`)
    chip(498, L.y + 18, '576 cells · 2,304 bytes', L.hot ? '#059669' : '#64748b')
  }
  // the walk: one full level below, then the in-level marker at cell 168
  const mx = px + (168 / 576) * pw // the (3,25) cell inside a level
  p.push(`<rect x="${mx - 2}" y="${levels[1].y}" width="4" height="${phh}" fill="#059669"/>`)
  p.push(`<line x1="${mx}" y1="${levels[0].y + phh}" x2="${mx}" y2="${levels[1].y - 5}" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  p.push(`<polygon points="${mx},${levels[1].y} ${mx - 5},${levels[1].y - 8} ${mx + 5},${levels[1].y - 8}" fill="#059669"/>`)
  p.push(`<text x="${mx - 10}" y="146" text-anchor="end" font-size="12" font-weight="700" fill="#059669">one full level below = 576 cells</text>`)
  p.push(
    `<text x="${mx}" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">berth (3, 25) — 168 cells into the level</text>`,
  )
  // the walked arithmetic
  p.push(
    `<text x="40" y="318" font-size="12.5" font-weight="700" fill="#1e293b">the level walk on berth (3, 25), level 2 — full levels first, then the in-level walk:</text>`,
  )
  let cx = 40
  cx = chip(cx, 330, '1 × 576 = 576', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, 'in-level row-major walk: + 168', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, '= element offset 744', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, '× 4 = byte 2,976', '#059669')
  // the census bar
  p.push(`<rect x="40" y="372" width="714" height="32" rx="6" fill="#2563eb"/>`)
  p.push(
    `<text x="397" y="392" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">the whole stack: 1,728 cells × 4 = 6,912 bytes — three 2,304-byte grids, one address arithmetic</text>`,
  )
  p.push(
    `<text x="400" y="428" text-anchor="middle" font-size="12" fill="#64748b">each new dimension contributes one more full-layers-below term — the 3D walk is the 2D walk plus one multiplication</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

export const blocks22c: Block[] = [
  { kind: 'heading', text: 'The examination’s two families: counting from zero, counting from one' },

  {
    kind: 'para',
    text: 'The railway counts berths from 1 because passengers do: nobody books berth 0. The languages count from 0 because the index then *is* the offset — in a 0-based array, element $i$ sits exactly $w \\cdot i$ bytes from base, with no $-1$ anywhere, and the arithmetic wears one fewer moving part. Both habits are honest, both are everywhere, and the examination prints its address questions in both — so a candidate must read grids the way a bilingual clerk reads tickets: in whichever counting the declaration actually used. The reservation grid, declared $R[1..8][1..72]$, is 1-based in this book. The same grid in C or Java would be declared with eight rows 0…7 and seventy-two columns 0…71, and the railway’s berth (3, 25) would be named $R[2][24]$ — the same cell, one counting lower.',
  },

  {
    kind: 'para',
    text: 'Write the 0-based family beside the 1-based one and read the difference in a single breath. 1-based row-major: $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$. 0-based row-major: $\\mathrm{base} + 4 \\cdot (72i + j)$. The two formulas differ by nothing but the $-1$s, and the index pairs they expect differ by exactly 1 each. The translation law is the whole bridge: 0-based $(i, j)$ and 1-based $(i+1, j+1)$ name the same cell, and each family computes the same element offset for its own pair. That claim deserves a formal walk on the standing berth, because it is the pin the examination leans on hardest.',
  },

  {
    kind: 'formula',
    name: 'the 0-based row-major family (C and Java counting)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (72\\,i + j)',
    note: 'Row-major for indices i = 0…7, j = 0…71: the index is the count of predecessors, so no −1 appears. The translation law: 0-based (i, j) = 1-based (i + 1, j + 1).',
  },

  {
    kind: 'derivation',
    title: 'One berth, two countings',
    statement: 'Show that 0-based (2, 24) and 1-based (3, 25) walk to the same address of the reservation grid — row-major, w = 4.',
    steps: [
      { label: 'Take the 0-based pair', formula: '72 \\cdot 2 + 24 = 144 + 24 = 168', explanation: 'Coach 3, berth 25 by the railway’s counting is $(2, 24)$ by the machine’s: two coaches and twenty-four berths of predecessors.' },
      { label: 'Now the 1-based pair', formula: '72 \\cdot (3-1) + (25-1) = 144 + 24 = 168', explanation: 'The same predecessors, named by the railway’s indices with the law’s $-1$s.' },
      { label: 'Price both in bytes', formula: '168 \\times 4 = 672', explanation: 'One element offset, one width: both countings walk to $\\mathrm{base} + 672$ (PIN B06).' },
      { label: 'Name the translation', explanation: '0-based $i$ = 1-based $i - 1$, and 0-based $j$ = 1-based $j - 1$; substituting one law into the other converts the families exactly, with nothing left over.' },
    ],
    result: '0-based (2, 24) and 1-based (3, 25) name the same cell at element offset 168 — byte offset 672. The families agree whenever the pair is translated honestly.',
  },

  {
    kind: 'para',
    text: 'The trap is the honest translation skipped. A candidate who takes the 0-based pair $(2, 24)$ — perhaps lifted straight from a C loop — and plugs it into the 1-based formula pays the $-1$s twice: $72 \\cdot (2-1) + (24-1) = 72 + 23 = 95$ elements, $95 \\times 4 = 380$ bytes. That is a legal address, deep inside coach 2, holding berth 24’s record — one coach and one berth early, $672 - 380 = 292$ bytes short of the true 672. No error is raised, because the machine cannot know the clerk’s intent; it simply serves whichever record lives at 380. Every paper in this question family is a permutation of that one slip: the wrong base in the right formula, or the right base in the wrong formula. The discipline is one sentence long — *read the counting off the declaration before touching the formula* — and it dissolves the whole family.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The counting trap (the examination’s standing form)',
    text: 'Never mix a 0-based index into a 1-based formula, nor the reverse. The mixed walk on berth (3, 25): the 0-based pair (2, 24) pushed through the 1-based law gives element 95 → byte 380 — a legal address, 292 bytes early, silently wrong. The counting is part of the declaration, not a detail of style: 1-based $R[1..8][1..72]$ pairs with base + 4·(72(i − 1) + (j − 1)); 0-based pairs with base + 4·(72i + j). Translate the pair, never the formula.',
  },

  {
    kind: 'table',
    caption: 'The formula census on one berth — the four faces the examination prints (all faces walked on berth (3, 25) by the railway’s counting, w = 4).',
    head: ['The family', 'The pair', 'Element offset', 'Byte offset'],
    rows: [
      ['1-based row-major', '(3, 25)', '144 + 24 = 168', '672'],
      ['0-based row-major', '(2, 24)', '144 + 24 = 168', '672'],
      ['1-based column-major', '(3, 25)', '192 + 2 = 194', '776'],
      ['0-based column-major', '(2, 24)', '8 × 24 + 2 = 194', '776'],
    ],
  },

  {
    kind: 'para',
    text: 'The register’s formula census — the GeeksforGeeks address-calculation pages banked for this chapter — prints exactly these families for one-, two- and three-dimensional arrays, and carries the lower bound as a symbol precisely because papers mix it. This book’s counsel is narrower and cheaper: the census above is four lines, every number in it is one subtraction from a pinned witness, and a candidate who can rebuild those four lines from the two mason’s rules — whole coaches or whole columns; predecessors, not positions — never needs to memorise a formula at all. The trace question itself is the standing GATE form: given a declaration, a width, a base and a cell, compute the address. Its distractors are always the neighbouring faces of the census — the other dialect, the other counting, or the width applied to the wrong quantity — and the callout below returns to that lens at the close.',
  },

  { kind: 'heading', text: 'The silent partner: w, and the third dimension' },

  {
    kind: 'para',
    text: 'Every formula this lesson has printed carries a silent partner. The 168 never moves when the record grows; the 672 does. The element width $w$ prices what the layout places: element offsets are a property of the grid’s shape alone, and byte offsets are that property multiplied by the record’s weight. The examination hides $w$ in the element type — a character board weighs 1 byte a cell, the valley’s PNR record weighs 4, and a re-platformed record could weigh 8 — and the trap is always the same shape: quoting an element offset where a byte offset was asked, or doubling the wrong one. So walk the re-platforming honestly. Suppose the office doubles its record width to 8 bytes. The census of cells does not move — still $8 \\times 72 = 576$ — but every byte price doubles: the grid becomes $576 \\times 8 = 4{,}608$ bytes, berth $(3, 25)$’s row-major address becomes $168 \\times 8 = 1{,}344$ bytes, its column-major portrait $194 \\times 8 = 1{,}552$. The element offsets — 168 and 194 — have not moved by a single cell, and the disagreement, still 26 cells, now costs $26 \\times 8 = 208$ bytes.',
  },

  {
    kind: 'table',
    caption: 'The w census — the same grid under two record widths: element offsets never move; byte prices scale (PIN B07).',
    head: ['The quantity', 'w = 4 (the PNR record)', 'w = 8 (re-platformed)'],
    rows: [
      ['Cells in the grid', '576', '576 — unchanged'],
      ['The whole grid', '576 × 4 = 2,304 bytes', '576 × 8 = 4,608 bytes'],
      ['Berth (3, 25) row-major', '168 × 4 = 672 bytes', '168 × 8 = 1,344 bytes'],
      ['Berth (3, 25) column-major', '194 × 4 = 776 bytes', '194 × 8 = 1,552 bytes'],
      ['The disagreement', '26 × 4 = 104 bytes', '26 × 8 = 208 bytes'],
    ],
  },

  {
    kind: 'para',
    text: 'Read that table as the trap’s anatomy. The candidate who doubles the element offset — quoting 336 where 168 stood — has doubled the wrong quantity: the layout did not move, only the price per cell did. The candidate who keeps 2,304 for the grid has held the byte total while doubling the byte weight, which no arithmetic permits. And the candidate who reports the cells doubling to 1,152 has doubled a count of records, as though wider records were more records. Exactly one quantity type moved — byte prices — and every other number in the table is a different type that stayed put. Address arithmetic is type discipline in number form: indices, offsets, cells and bytes are four currencies, and $w$ is the only legal exchange rate between the last two.',
  },

  {
    kind: 'para',
    text: 'One extension completes the arithmetic, because the rake’s coaches do not hold flat berths — they hold bays. A coach’s seventy-two berths are made up as bays of three levels: lower, middle and upper. The reservation grid grows a third index — level $k$, running 1 to 3 — and becomes $R[1..8][1..72][1..3]$: eight coaches by seventy-two berths by three levels, $8 \\times 72 \\times 3 = 1{,}728$ cells, the **bay stack**. The census multiplies exactly as before — 1,728 records at four bytes is 6,912 bytes, three of the 2,304-byte grids — and the address law grows one term by the same mason’s logic that built the first two: full levels first, then the familiar walk inside the level. That is the entire craft of higher dimensions: one more "full layers below" term, one more multiplication.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The bay stack R[1..8][1..72][1..3]',
    text: 'The 3D extension of the reservation grid: 8 coaches × 72 berths × 3 bay levels = 1,728 cells of 4-byte PNR record (PIN B08). The level stride is one full grid — 576 cells, 2,304 bytes — so each new dimension contributes one more full-layers-below term to the address, and the counting of every lower dimension rides underneath unchanged.',
  },

  {
    kind: 'formula',
    name: 'the 3D law, row-major within levels (1-based)',
    latex: '\\mathrm{LOC}(R[i][j][k]) = \\mathrm{base} + 4 \\cdot (576(k-1) + 72(i-1) + (j-1))',
    note: 'Full levels first (576 cells each), then the row-major walk inside the level. On the bay stack: level 2 of coach 3, berth 25 sits at 576 + 168 = element offset 744 — byte 2,976.',
  },

  {
    kind: 'derivation',
    title: 'The level walk',
    statement: 'Walk level 2 of coach 3, berth 25 in the bay stack — the cell $R[3][25][2]$ — to its element offset and byte offset.',
    steps: [
      { label: 'Price the full levels', formula: '576 \\cdot (2-1) = 576', explanation: 'One whole level sits below level 2, and a level is the whole 2D grid: 576 cells.' },
      { label: 'Walk inside the level', formula: '72 \\cdot (3-1) + (25-1) = 144 + 24 = 168', explanation: 'Inside level 2, the familiar row-major walk to coach 3, berth 25 — the standing 168.' },
      { label: 'Sum the element offset', formula: '576 + 168 = 744', explanation: 'The 3D offset composes: full levels below, then the in-level walk (PIN B08).' },
      { label: 'Price it in bytes', formula: '744 \\times 4 = 2{,}976', explanation: 'The silent partner converts the element offset into the street’s counting.' },
    ],
    result: 'Level 2 of coach 3, berth 25 sits at element offset 744 — byte offset 2,976 from the stack’s base.',
  },

  {
    kind: 'para',
    text: 'Close the arithmetic with the census that reprices chapter 1’s whole register in one line. Berth $(3, 25)$, row-major, sits 168 elements — 672 bytes — from base. A guard who walked there record by record would pay 168 steps; the arithmetic arrives in one multiplication and one addition. That is lesson 2.1’s $O(1)$ access seen from underneath: not a promise the array makes, but a computation the formula performs — indices in, address out, no walking, no searching, no dependence on where in the grid the berth lies. The position-blind honesty of the berth strip rides up every dimension unchanged: berth $(1, 1)$ and berth $(8, 72)$, level 1 and level 3, all cost the same handful of arithmetic. Chapter 1 counted the walker’s work; this chapter computed the machine’s place; every structure this book prices from here on stands on that computation — and is priced against the walking it replaces.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) witness, recited on the grid',
    text: '$\\mathrm{LOC}(R[i][j])$ is computed, never searched: a fixed handful of multiplies and adds — two terms for the 2D grid, three for the bay stack — whatever the address. The 672-byte walk to berth (3, 25) costs the arithmetic one stride: $72 \\times 2 + 24$, then × 4. Access is $O(1)$ because the address is a function of the indices, never of the journey (PIN B09).',
  },

  { kind: 'heading', text: 'The honest close: locality, the lens, the doorstep' },

  {
    kind: 'para',
    text: 'One honesty the chapter owes before it closes. Row-major keeps a coach’s berths adjacent — and a run of consecutive bytes is a run the machine fetches cheaply, because the hardware pulls memory into its caches in runs, not in singles. A program that walks a coach berth by berth walks a row-major street forward, and the machine rewards the pattern; the same program stepping berth by berth down a column-major grid jumps 8 cells at a time — every step a new run — and the machine pays for every jump. That is the whole of the locality story this book tells. The deep version — cache lines, hierarchies, the arithmetic of the miss — is the Computer Organisation and Architecture book’s territory, cross-referenced there and left there; for the data-structures shelf the lesson is already banked: the layout chooses the neighbours, the neighbours choose the cost of the walk, and that cost has a name in another book.',
  },

  {
    kind: 'para',
    text: 'The chapter’s other boundaries, named once and honoured. The grid is literally a matrix, and the theory of matrices — their algebra, their products, the row-and-column craft — belongs to the Mathematics shelf’s *Discrete Mathematics*, cross-referenced there; this book borrows the shape and walks only its addresses. The machine-level ground that anchored the lesson — memory as bytes, addresses as numbers, the scaled arithmetic the circuit performs — is surveyed by the CS:APP extract banked for this chapter, and the internet register’s census of the two storage dialects is the pole cited as source: Wikipedia’s row- and column-major entry, the GeeksforGeeks address-calculation pages. The sorting families that will ride these arrays belong to the *Algorithms* book. The language-level string libraries — C’s sentinel boards, Java’s length-carrying objects — belong to the C Programming and Java books, and lesson 2.3 meets them exactly at that boundary. And the fixed capacity this chapter’s arithmetic presupposes — 576 cells, 2,304 bytes, declared at build time and never grown — is chapter 3’s doorstep: the linked list’s coupling answers that honesty with re-coupling instead of shifting.',
  },

  {
    kind: 'para',
    text: 'Recite the chapter’s laws once more, cold, because they are the whole kit — and every one of them rebuilds from the two mason’s rules rather than from memory:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The 1D law: $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$ — offsets count predecessors; the roster’s position 9 sits at base + 32.',
      'Row-major: $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$ — whole coaches first; berth (3, 25) at element 168, byte 672.',
      'Column-major: $\\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))$ — whole berth-columns first; the same berth at element 194, byte 776.',
      'The disagreement: 194 − 168 = 26 elements · 104 bytes — one berth, two addresses; the ends agree, the middle is conventional.',
      'The counting families: 0-based $\\mathrm{base} + 4 \\cdot (72i + j)$ against 1-based $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$ — (2, 24) and (3, 25) name one cell at 672.',
      'The silent partner: byte offset = element offset × w — at w = 8 the grid doubles to 4,608 bytes and not one cell moves.',
      'The bay stack: $\\mathrm{base} + 4 \\cdot (576(k-1) + 72(i-1) + (j-1))$ — level 2 of (3, 25) at element 744, byte 2,976.',
    ],
  },

  {
    kind: 'para',
    text: 'The berths are priced; the boards they hold come next. Every cell of the grid carries a PNR record — a number — but the reservation day also runs on names: stations on the destination board, passengers on the roster, the boards printed at every halt. A name is not a number; it is a sequence of characters, and a character array with a length question is a string — the last structure of this unit, and the one that inherits everything this chapter built: a base, an element width of one byte, an address arithmetic, a capacity declared at build time. Lesson 2.3 walks those boards, and where the string ends turns out to be a design decision with a price. Beyond it, the fixed capacity this chapter presupposed becomes the honest limit of the array — and chapter 3’s coupling answers that limit.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE LENS',
    text: 'GATE CSE Section 4 — "Programming and Data Structures" — sets the address-arithmetic trace as a standing form: given a declaration (dimensions and lower bound), a width, a base and a cell, compute the address. The distractors are always the neighbouring faces of the census: the other dialect (672 against 776), the other counting (translate the pair, never the formula), or the width applied to the wrong quantity (element offset doubled, byte offset left alone). Rebuild the four faces from the two mason’s rules — whole rows or whole columns; predecessors, not positions — and the distractors dismantle themselves. The fresh-drill form, a berth you have never walked priced in both dialects with the disagreement named, is exactly this lesson’s exercise set below.',
  },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The reservation roster is a 1D array of fifteen 4-byte PNR records, and Indrayani rides at position 9. At what offset from the roster’s base does her record sit?',
      options: [
        'base + 4 — one record’s width: position 9 needs only one stride past the first record.',
        'base + 9 — the position itself is the offset: the ninth record sits nine bytes in.',
        'base + 32 — eight records precede position 9, and 8 × 4 = 32.',
        'base + 36 — nine records at four bytes each: 9 × 4 = 36.',
        'base + 288 — a full coach-strip worth: 72 × 4 = 288.',
      ],
      answer: 2,
      explain: 'The 1D law prices position $i$ at $\\mathrm{base} + w \\cdot (i-1)$ with $w = 4$: Indrayani at position 9 has eight records ahead of her, and $4 \\times 8 = 32$ — the pinned roster witness. Option 0 counts one record instead of the eight that precede position 9. Option 1 quotes the bare index: the law multiplies by $w$ and subtracts 1, and nine is a position, not a distance. Option 3 forgets the $-1$ — 36 bytes is position 10’s offset, the off-by-one honesty in its exam costume. Option 4 quotes a coach strip: 288 bytes is the 2D grid’s per-coach span, a different array entirely.',
    },
    {
      q: 'Row-major, the reservation grid $R[1..8][1..72]$ (4-byte records) places berth (3, 25) at what element and byte offset?',
      options: [
        'element offset 144 · byte 576 — two full coaches, and the walk stops there.',
        'element offset 167 · byte 668 — one cell shy of the truth, the classic slip.',
        'element offset 194 · byte 776 — the berth’s other portrait in the other dialect.',
        'element offset 240 · byte 960 — 72 × 3 + 24: the indices used raw.',
        'element offset 168 · byte 672 — 144 cells of full coaches plus 24 into C3, priced at 4 bytes each.',
      ],
      answer: 4,
      explain: 'Row-major walks whole coaches first: $72 \\times (3-1) = 144$ cells for coaches 1 and 2, then $25 - 1 = 24$ cells into coach 3: $144 + 24 = 168$ elements, $\\times 4 = 672$ bytes. Option 0 stops after the two full coaches and forgets the 24 cells inside coach 3. Option 1 subtracts one berth too many — 167 is berth (3, 24)’s cell, the $-1$ applied twice. Option 2 quotes the column-major portrait: the same berth in the other dialect, 26 cells away — the layout confusion, not an arithmetic slip. Option 3 uses the indices raw, with no $-1$s at all: $72 \\times 3 + 24 = 240$ is what the 1-based pair (3, 25) would compute in the 0-based formula — the counting trap wearing the layout’s coat.',
    },
    {
      q: 'How far apart do the two dialects place berth (3, 25), and what is that distance in bytes?',
      options: [
        '13 elements · 52 bytes — half the true gap: a halving slip.',
        '25 elements · 100 bytes — the berth number, dressed up as a distance.',
        '26 elements · 104 bytes — 194 − 168 cells, priced at 4 bytes each.',
        '52 elements · 208 bytes — the gap doubled, as though w were 8.',
        '168 elements · 672 bytes — the row-major offset itself, quoted as a distance.',
      ],
      answer: 2,
      explain: 'The disagreement witness is $194 - 168 = 26$ elements, and at $w = 4$ that is $26 \\times 4 = 104$ bytes — the pinned distance between the two portraits of one berth. Option 0 halves the subtraction and then prices the half. Option 1 quotes the berth number 25 — nothing in either formula yields 25 as a distance; it is an index, not a gap. Option 3 doubles both quantities: 52 elements is the gap under no width, though 208 bytes is what the honest 26-cell gap would cost at $w = 8$ — the w-trap previewed inside the disagreement. Option 4 confuses an offset with a distance: 168 is where row-major places the berth, not how far apart the two placements sit.',
    },
    {
      q: '0-based (2, 24) and 1-based (3, 25) name the same berth of $R[1..8][1..72]$. What byte offset does each pair walk to, and why?',
      options: [
        'Both walk to 672 — each family computes 72 × 2 + 24 = 168 elements, and 168 × 4 = 672 bytes.',
        'Both walk to 676 — one element further: 169 × 4, the 1-based family paying an extra berth.',
        '672 and 776 respectively — the counting question is secretly the dialect question.',
        'Both walk to 668 — the 1-based family pays its −1s twice: 167 × 4.',
        '672 for the 0-based pair and 676 for the 1-based — the two countings land one record’s width apart.',
      ],
      answer: 0,
      explain: 'The translation is honest: 0-based $(i, j)$ is 1-based $(i+1, j+1)$, so $(2, 24)$ and $(3, 25)$ are one cell under two countings, and both families compute $144 + 24 = 168$ elements → 672 bytes — the pinned same-berth witness. Option 1 adds a phantom element: neither family rounds up; both are exact. Option 2 confuses the counting axis with the layout axis — 776 is the column-major portrait, a different *dialect* question; either counting can be used in either dialect. Option 3 is the double-subtraction slip: 167 is what the pair (2, 24) computes in the 1-based formula — the counting trap itself, one berth early. Option 4 imagines the families disagreeing by a record’s width: translated honestly they cannot disagree at all, and addresses are never averages or approximations.',
    },
    {
      q: 'The office re-platforms its PNR records at 8 bytes each, the cell count unchanged. What happens to the grid and to berth (3, 25)’s row-major address?',
      options: [
        'The grid grows to 1,152 cells — the doubled width doubles the census.',
        'The grid stays 2,304 bytes — capacity is measured in cells, not bytes.',
        'The grid doubles to 4,608 bytes, and the element offset doubles too, to 336.',
        'The grid doubles to 4,608 bytes while the element offset stays 168 — the byte price alone doubles, to 1,344.',
        'Nothing changes — w is a detail of the record type that the address arithmetic never sees.',
      ],
      answer: 3,
      explain: '$w$ is the silent partner: byte prices are element offsets × $w$. The cells stay 576, the grid doubles to $576 \\times 8 = 4{,}608$ bytes, and the row-major element offset stays 168 while its byte price doubles to $168 \\times 8 = 1{,}344$. Option 0 doubles a count of records — cells count records, and wider records are not more records. Option 1 keeps the byte total while doubling the byte weight — no arithmetic permits that. Option 2 doubles the wrong quantity: the layout never moved, only the price per cell — the classic w-trap inversion. Option 4 claims $w$ is invisible, yet every byte offset in every formula is multiplied by it — it is the least invisible number in the chapter.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The roster priced. State the 1D address law for an array of $w$-byte records numbered from 1, then walk it on the fifteen-record roster ($w = 4$) at positions 1, 9 and 15 — element offsets and byte offsets — and say in one line why the law carries a $-1$.',
          solution: [
            'Take the law as pinned: $\\mathrm{LOC}(\\mathrm{PNR}[i]) = \\mathrm{base} + w \\cdot (i-1)$, with the roster’s $w = 4$ bytes per record.',
            'So, position 1 — Vaishali: $4 \\cdot (1-1) = 0$ — the first record IS the base; nothing precedes it.',
            'Now, position 9 — Indrayani: $4 \\cdot (9-1) = 4 \\times 8 = 32$ → base + 32, the pinned roster witness.',
            'Check position 15 — Omkar: $4 \\cdot (15-1) = 4 \\times 14 = 56$ → base + 56.',
            'Hence the $-1$: an offset counts the cells BEFORE the one addressed — position $i$ has exactly $i - 1$ predecessors, and a record never pays for its own width.',
          ],
          answer: 'base + 0 · base + 32 · base + 56 — and the $-1$ because offsets count predecessors, not positions.',
        },
        {
          q: 'The grid census, recited cold. From the declaration $R[1..8][1..72]$ with 4-byte records, give the cell census, the byte census, the per-coach strip, and the two corner witnesses $(1, 1)$ and $(8, 72)$ in both dialects.',
          solution: [
            'Take the declaration: 8 coaches × 72 berths = 576 cells, each a 4-byte PNR record.',
            'So, the byte census: $576 \\times 4 = 2{,}304$ bytes the whole rake’s grid — the pinned grid total.',
            'Now, one coach’s strip: $72 \\times 4 = 288$ bytes — the span a row-major street gives each coach.',
            'Check the first corner: $(1, 1)$ → row-major $72 \\cdot 0 + 0 = 0$; column-major $8 \\cdot 0 + 0 = 0$ — base in both maps.',
            'Now, the far corner: $(8, 72)$ → row-major $72 \\cdot 7 + 71 = 575$; column-major $8 \\cdot 71 + 7 = 575$ — the last cell in both maps ($576 - 1 = 575$), opening at byte $575 \\times 4 = 2{,}300$.',
            'Hence the census: 576 cells · 2,304 bytes · 288-byte strips · corners pinned at 0 and 575 — the ends agree in both dialects; only the middle is conventional.',
          ],
          answer: '576 cells; 2,304 bytes; 288 bytes per coach; $(1,1)$ at base and $(8,72)$ at element offset 575 (byte 2,300) in both dialects.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A fresh berth, both dialects (the standing drill form). Price berth $(5, 40)$ — coach 5, berth 40 — in row-major and in column-major: element offsets and byte offsets, and the disagreement in elements and bytes. Verify the disagreement with the closed form $71(i-1) - 7(j-1)$.',
          solution: [
            'Take the berth: coach 5, berth 40, in the $8 \\times 72$ grid of 4-byte records.',
            'So, row-major: whole coaches first — $72 \\times (5-1) = 288$ cells — then $40 - 1 = 39$ cells into coach 5: $288 + 39 = 327$ elements → $327 \\times 4 = 1{,}308$ bytes.',
            'Now, column-major: whole berth-columns first — $8 \\times (40-1) = 312$ cells — then $5 - 1 = 4$ cells into column 40: $312 + 4 = 316$ elements → $316 \\times 4 = 1{,}264$ bytes.',
            'Check the closed form: row minus column $= 71(i-1) - 7(j-1) = 71 \\times 4 - 7 \\times 39 = 284 - 273 = 11$ — row-major places this berth 11 elements deeper, and indeed $327 - 316 = 11$.',
            'Now, the disagreement in bytes: $11 \\times 4 = 44$ bytes — the two maps place $(5, 40)$ nearer than they place $(3, 25)$ (26 elements), because the berth sits close to the line where the dialects agree.',
            'Hence the drill: row-major 327 elements · 1,308 bytes; column-major 316 elements · 1,264 bytes; 11 elements · 44 bytes apart — the pinned fresh-address census.',
          ],
          answer: 'row-major 327 → 1,308 bytes; column-major 316 → 1,264 bytes; the disagreement 11 elements · 44 bytes.',
        },
        {
          q: 'One berth, two countings (the formula plate). Show that 0-based $(2, 24)$ and 1-based $(3, 25)$ walk to the same address of $R$ — element and byte — and then walk the trap: the 0-based pair mis-plugged into the 1-based formula. Where does the trap land, and how far short of the true address is it?',
          solution: [
            'Take the two families as pinned: 0-based element $= 72i + j$; 1-based element $= 72(i-1) + (j-1)$.',
            'So, the honest 0-based walk on $(2, 24)$: $72 \\times 2 + 24 = 144 + 24 = 168$ elements → $168 \\times 4 = 672$ bytes.',
            'Now, the 1-based walk on $(3, 25)$: $72 \\times (3-1) + (25-1) = 144 + 24 = 168$ → 672 bytes — the same berth, the same address; the translation $i_0 = i_1 - 1$, $j_0 = j_1 - 1$ is the whole difference.',
            'Now, the trap: the 0-based pair pushed through the 1-based formula: $72 \\times (2-1) + (24-1) = 72 + 23 = 95$ elements → $95 \\times 4 = 380$ bytes — a perfectly legal address.',
            'Check the damage: the true address is 672; the trap lands at 380 — $672 - 380 = 292$ bytes early, inside coach 2 — and no error is raised, because 380 holds some other berth’s perfectly real record.',
            'Hence the discipline: read the counting off the declaration before touching the formula — the base is part of the layout, not a detail of style.',
          ],
          answer: 'both families land at element 168 · byte 672; the mixed-base trap lands at element 95 · byte 380 — 292 bytes early, silently.',
          figures: [
            {
              caption: 'The formula plate — the two counting families walked side by side on one berth: 0-based (2, 24) and 1-based (3, 25) both compute 144 + 24 = 168 elements and price them at 168 × 4 = 672 bytes; the translation law beneath the verdict bar is the whole bridge between the families.',
              svg: ds22FormulaPlateSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The silent partner re-priced. The office re-platforms the grid’s records at 8 bytes. Recompute the grid total, the row-major and column-major byte addresses of berth $(3, 25)$, and the disagreement in bytes — then state exactly which quantities moved and which did not.',
          solution: [
            'Take the unchanged census first: the grid still holds $8 \\times 72 = 576$ cells — $w$ never moves cells, only their price.',
            'So, the grid total: $576 \\times 8 = 4{,}608$ bytes — the pinned double of 2,304.',
            'Now, row-major on $(3, 25)$: the element offset is untouched — still 168 — but its price is now $168 \\times 8 = 1{,}344$ bytes.',
            'Now, column-major: the element offset still 194 → $194 \\times 8 = 1{,}552$ bytes.',
            'Check the disagreement: still 26 elements — now $26 \\times 8 = 208$ bytes.',
            'Hence the moved and the unmoved: cells (576) and element offsets (168, 194) unchanged; the grid total, both byte addresses and the byte disagreement all exactly doubled — $w$ prices what the layout places.',
          ],
          answer: 'grid 4,608 bytes; berth (3, 25) at 1,344 bytes row-major and 1,552 column-major; disagreement 208 bytes; cells and element offsets unchanged — only byte prices scaled.',
        },
        {
          q: 'The bay stack (the level walk). The rake’s coaches hold three bay levels, so the grid grows to $R[1..8][1..72][1..3]$. Give the cell census, walk level 2 of coach 3, berth 25 to its element offset and byte offset, and close with the stack’s total in bytes.',
          solution: [
            'Take the census: $8 \\times 72 \\times 3 = 1{,}728$ cells — three 576-cell grids stacked, one per bay level.',
            'So, the 3D law, 1-based: element $= 576 \\cdot (k-1) + 72 \\cdot (i-1) + (j-1)$ — full levels first, then the row-major walk inside the level.',
            'Now, the walk on level 2 of coach 3, berth 25 — $k = 2, i = 3, j = 25$: one full level below $= 1 \\times 576 = 576$ cells; inside the level, the familiar $72 \\times 2 + 24 = 168$.',
            'Check the sum: $576 + 168 = 744$ — the pinned element offset; its byte price $744 \\times 4 = 2{,}976$ bytes.',
            'Now, the stack total: $1{,}728 \\times 4 = 6{,}912$ bytes — three 2,304-byte grids, one address arithmetic.',
            'Hence the composition: the 3D walk is the 2D walk plus one multiplication by the level stride — each new dimension contributes one more full-layers-below term, and nothing else changes.',
          ],
          answer: '1,728 cells; level 2 of (3, 25) at element offset 744 · byte 2,976; the whole stack 6,912 bytes.',
          figures: [
            {
              caption: 'The bay stack — three 576-cell level plates, level 2 highlighted, the walk traced: one full level below (576 cells) plus the in-level row-major walk (168) gives element offset 744, priced at 744 × 4 = 2,976 bytes; the stack census 1,728 cells · 6,912 bytes along the base.',
              svg: ds22LevelWalkSvg(),
            },
          ],
        },
      ],
    },
  ] },
]
