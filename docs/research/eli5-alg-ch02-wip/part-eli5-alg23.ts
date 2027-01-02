
// ---------------------------------------------------------------------------
// seat 23 part part-alg23-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 ‘Growth Rates: the Census    */
/*  Table’ — part A: the two part-A SVG builders (DLD slate palette)   */
/*  + the first third of the lesson blocks (the opening, the census    */
/*  table priced digit for digit, and the doubling census as the      */
/*  practitioner's field test).                                        */
/* ------------------------------------------------------------------ */

/* Body figure — the census table drawn: the six families as rows
   against the six input sizes, the lg and n lg n rows carrying the
   pinned rounded digits, the exponential row leaving the table. */
function alg23CensusTableSvg(): string {
  const cols = ['n = 10', '100', '1,000', '10⁴', '10⁵', '10⁶']
  const rows = [
    { name: 'lg n', vals: ['3', '7', '10', '13', '17', '20'], color: '#7c3aed' },
    { name: '√n', vals: ['3', '10', '32', '100', '316', '1,000'], color: '#059669' },
    { name: 'n', vals: ['10', '100', '1,000', '10,000', '100,000', '1,000,000'], color: '#2563eb' },
    { name: 'n lg n', vals: ['33', '664', '9,966', '132,877', '1,660,964', '19,931,569'], color: '#d97706' },
    { name: 'n²', vals: ['100', '10⁴', '10⁶', '10⁸', '10¹⁰', '10¹²'], color: '#dc2626' },
    { name: 'n³', vals: ['1,000', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸'], color: '#dc2626' },
    { name: '2ⁿ', vals: ['1,024', 'past the table', '—', '—', '—', '—'], color: '#64748b' },
  ]
  const x0 = 118, cw = 132, rh = 30, y0 = 96
  let grid = ''
  for (let c = 0; c < 6; c++) {
    grid += `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${cols[c]}</text>`
  }
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    grid += `<rect x="14" y="${y}" width="112" height="${rh}" fill="#e2e8f0"/>`
    grid += `<text x="70" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${rows[r].color}">${rows[r].name}</text>`
    for (let c = 0; c < 6; c++) {
      grid += `<rect x="${x0 + c * cw}" y="${y}" width="${cw}" height="${rh}" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>`
      grid += `<text x="${x0 + c * cw + cw / 2}" y="${y + 20}" text-anchor="middle" font-size="11.5" fill="#334155">${rows[r].vals[c]}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 360" role="img" aria-label="The census table: the six growth families priced at n equal 10, 100, 1,000, 10,000, 100,000 and 1,000,000. The lg row reads 3, 7, 10, 13, 17, 20 rounded; the square root row floors to 3, 10, 32, 100, 316, 1,000; the n row is the column itself; the n lg n row reads 33, 664, 9,966, 132,877, 1,660,964, 19,931,569 rounded; the n squared row runs from 100 to a trillion; the n cubed row from 1,000 to a quintillion; and the exponential row reads 1,024 at ten and leaves the table after — every family but the exponential and the factorial stays on the printed page." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CENSUS TABLE — six families, six input sizes, every cell computed</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the lg and n lg n rows rounded; the √n row floored; the exponential already gone at n = 100</text>
  ${grid}
  <text x="470" y="338" text-anchor="middle" font-size="12" fill="#64748b">the factorial column never even reaches the page — it leaves the table after n = 20</text>
</svg>`
}

/* Body figure — the doubling panel: one input axis, the work multiplied
   per family when n doubles — the practitioner's field test. */
function alg23DoublingPanelSvg(): string {
  const fams = [
    { name: 'lg n', mult: '+ 1', bar: 34, note: 'one extra look', color: '#7c3aed' },
    { name: 'n', mult: '× 2', bar: 74, note: 'doubles with the input', color: '#2563eb' },
    { name: 'n lg n', mult: '× 2.2', bar: 84, note: '22,528 / 10,240 at n = 2¹⁰', color: '#d97706' },
    { name: 'n²', mult: '× 4', bar: 158, note: 'quadruples', color: '#dc2626' },
    { name: 'n³', mult: '× 8', bar: 300, note: 'octuples', color: '#dc2626' },
  ]
  let rows = ''
  for (let i = 0; i < fams.length; i++) {
    const y = 92 + i * 42
    rows += `<text x="86" y="${y + 18}" font-size="12.5" font-weight="700" fill="${fams[i].color}">${fams[i].name}</text>`
    rows += `<rect x="160" y="${y}" width="${fams[i].bar}" height="26" rx="4" fill="${fams[i].color}" opacity="0.16"/>`
    rows += `<rect x="160" y="${y}" width="${fams[i].bar}" height="26" rx="4" fill="none" stroke="${fams[i].color}" stroke-width="1.3"/>`
    rows += `<text x="${168 + fams[i].bar}" y="${y + 18}" font-size="12.5" font-weight="700" fill="${fams[i].color}">${fams[i].mult}</text>`
    rows += `<text x="640" y="${y + 18}" font-size="11.5" fill="#64748b">${fams[i].note}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 350" role="img" aria-label="The doubling panel: when the input doubles, the logarithm gains one; the linear work doubles; the n lg n work multiplies by 2.2 — exactly 22,528 over 10,240 at n equal 1,024; the quadratic work quadruples; the cubic octuples; and the exponential squares itself. Two timings and this panel identify a growth family from field data." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DOUBLING PANEL — double the input, read the multiplier</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the practitioner's field test: two timings at n and 2n name the family</text>
  ${rows}
  <rect x="160" y="312" width="300" height="26" rx="4" fill="#64748b" opacity="0.14"/>
  <rect x="160" y="312" width="300" height="26" rx="4" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="168" y="330" font-size="12.5" font-weight="700" fill="#64748b">2ⁿ — squared, every doubling</text>
  <text x="500" y="330" font-size="11.5" fill="#64748b">the bar cannot be drawn to scale — it leaves the page</text>
</svg>`
}

export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'The growth families need a census',
  },
  {
    kind: 'para',
    text: 'Think of a school fair with eight stalls. You know the stalls exist. But you cannot plan your day until someone prices every stall. The previous lesson minted the language — $O$ above, $\\Omega$ below, $\\Theta$ tight — but a language with no words in it names nothing. So here is the word list. Growth has a short list of families: the constant (a bill that never moves), the logarithmic (a halving hunt), the linear (one step per item), the **linearithmic** (one step per item, times a halving hunt), the quadratic (every item meets every item), the cubic (every triple of items), the exponential (doubling all the way), and the factorial (every order tried at once). Between them they cover nearly every honest sentence this book will ever make about cost. The exam bench expects more than their names — it expects their *arithmetic*, cold. Which family does a method belong to? What does each family cost at real input sizes? How do the costs behave when the input doubles? This lesson builds that **census** — a full head-count of every member of a group, like counting every child in the school yard. It builds it the only way it deserves: every cell computed, every row quoted digit for digit.',
  },
  {
    kind: 'para',
    text: 'Two rules keep the census honest, and both are pinned by the engine. Rule one: the input sizes. They are the six powers of ten from $n = 10$ to $n = 10^6$ — the range a real register, a real roster, a real city grid actually lives in. A **register** is just the size of your data: how many items the machine must chew through. Rule two: the rounding is named on every cell. The $\\lg$ row — the halving count — is rounded to the nearest integer. The $\\sqrt{n}$ row is floored, chopped down to the whole number below. The $n \\lg n$ row is rounded. Why name the rounding so loudly? So that when this book quotes *nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine*, you know it is a rounded verdict the engine stands behind — not a decoration.',
  },
  {
    kind: 'table',
    caption: 'The census table — every cell computed at the six input sizes. The lg row rounded, the √n row floored, the n lg n row rounded. The exponential and factorial families leave the table early.',
    head: ['family', 'n = 10', '100', '1,000', '10⁴', '10⁵', '10⁶'],
    rows: [
      ['lg n', '3', '7', '10', '13', '17', '20'],
      ['√n', '3', '10', '32', '100', '316', '1,000'],
      ['n', '10', '100', '1,000', '10,000', '100,000', '1,000,000'],
      ['n lg n', '33', '664', '9,966', '132,877', '1,660,964', '19,931,569'],
      ['n²', '100', '10⁴', '10⁶', '10⁸', '10¹⁰', '10¹²'],
      ['n³', '1,000', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸'],
      ['2ⁿ', '1,024', '≈10³⁰ — gone', '—', '—', '—', '—'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The census table drawn: the six families against the six input sizes. The lg row runs 3 through 20. The n lg n row runs 33 through 19,931,569. The quadratic row reaches a trillion. The exponential is already past the page at n = 100.',
    svg: alg23CensusTableSvg(),
  },
  {
    kind: 'para',
    text: 'Read the table by rows first, and let three verdicts land. Verdict one: the $\\lg$ row is almost stationary. Ten items take three looks. A *million* items take twenty looks. A sixfold input explosion bought only seventeen extra looks — that is the halving hunt, saving steps like a careful shopper. Verdict two: the $n \\lg n$ row is the workhorse of this book. At the million-key register it bills 19,931,569 steps. That is the number chapter 1\'s better method rounded to nineteen million and raced to victory. Verdict three: the polynomial rows scale by their own degree. The quadratic column hits a *trillion* at the million register — the exact bill of chapter 1\'s losing method. The cubic row would need a quintillion. No laptop of any speed pays that. And the exponential row needs one honest sentence, and then it leaves. At $n = 10$ it is still readable ($2^{10} = 1{,}024$). By $n = 100$ the handy conversion $2^{10} \\approx 10^3$ prices it near $10^{30}$ — past any table, past any machine, past the census itself.',
  },
  {
    kind: 'para',
    text: 'Then read the table *by columns*, because the vertical read is the one decisions use. Pick the column your problem actually lives in — say the thousand register, a school\'s roster or a small warehouse. That one column prices every candidate at once. Logarithmic work there is a handful of looks. Linear work is a thousand steps. Linearithmic work is 9,966. Quadratic work is a million. Cubic work is a *billion*. The whole ladder of method choice stands on one column\'s worth of arithmetic. Between any two neighbours in that column sits a factor of roughly a hundred: the linearithmic run could execute a hundred times inside the quadratic one, and the quadratic a thousand times inside the cubic. So the column read is why the census is a decision instrument, not merely a reference. The row read tells you what a family *is*. The column read tells you what it *costs you*, where you live.',
  },
  {
    kind: 'para',
    text: 'Two quiet entries deserve a word before the exercises. First, the square-root row. It sits *between* the logarithmic and linear rows — at the million register it bills only a thousand. Why so cheap? A root halves an exponent\'s weight. The census keeps this row for the later chapters whose bills carry such roots inside them. Second, the census\'s first member: the constant family $\\Theta(1)$. It appears in no column at all — and that is its defining property. Its bill does not depend on $n$. Every column would print the same number, so the census prints none. Every other family\'s bill slides with its input; only Θ pins a bill that stays put. So when this book says a hash lookup or an array read is constant time, its census row is a flat line: one step at ten items, one step at a million. That flat line anchors the bottom of every comparison the table ever makes.',
  },
  {
    kind: 'para',
    text: 'The exponential row\'s exit deserves its own arithmetic, because it is the census\'s starkest cliff. At $n = 10$ the row is still a citizen: $2^{10} = 1{,}024$, smaller than the cubic cell at the same column. The newcomer is still polite. At $n = 100$ it is gone, and the census can say exactly how far gone. The handy conversion $2^{10} \\approx 10^3$ prices it: $2^{100} = (2^{10})^{10} \\approx (10^3)^{10} = 10^{30}$. That is a number with thirty digits. Its column\'s other families print at most seven. No machine pays a thirty-digit bill: at $10^8$ operations per second, $10^{30}$ steps is $10^{22}$ seconds. No calendar in this book can honestly express that run time. So the exponential family does not leave the table because the table ran out of columns. It leaves because no waiting finishes it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why every cell is computed, never copied',
    text: 'A census you copied is a census you cannot defend. Every digit in the table was computed and cross-checked by the engine before this book printed it — the twenty at the top right, the 19,931,569 beneath it, the 316 under the square root. And the exercises re-derive the load-bearing cells by hand. The habit matters more than the table. When an exam numerical asks "the largest input a $10^8$-step-per-second machine finishes in a second", the answer is a census row you *own*. You can rebuild it. You did not half-remember it.',
  },
  {
    kind: 'heading',
    text: 'The doubling census: the field test you can run',
  },
  {
    kind: 'para',
    text: 'The table\'s twin is a test you can run on live code with a stopwatch and no algebra: *double the input, read what the work multiplies by*. Each family answers in its own voice. The voices sit far enough apart that two timings name the family with near certainty. Doubling the input adds **one** to the $\\lg$ work — a single extra look. It doubles the linear work. It multiplies the $n \\lg n$ work by slightly more than two. At $n = 2^{10} = 1{,}024$ the verdict is exact: doubling to $2^{11}$ takes the work from $1{,}024 \\times 10 = 10{,}240$ to $2{,}048 \\times 11 = 22{,}528$, and $22{,}528 / 10{,}240 = 2.2$. It quadruples the quadratic work. It octuples the cubic work. And the exponential does the one thing no multiplier panel can draw: it **squares**. These six verdicts are the field test. The exercises train them on data.',
  },
  {
    kind: 'figure',
    caption: 'The doubling panel: double the input, read each family\'s multiplier — +1, ×2, the pinned ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off the page.',
    svg: alg23DoublingPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The field test, on two timings',
    steps: [
      'Take a method whose bill is hidden inside a library you cannot read, and two counted timings: at $n = 2^{10} = 1{,}024$ it runs a counted $1{,}024 \\times 10 = 10{,}240$ charged operations; at $n = 2^{11} = 2{,}048$ the count is $2{,}048 \\times 11 = 22{,}528$.',
      'So, form the multiplier: $22{,}528 / 10{,}240 = 2.2$. Close to two. Slightly over.',
      'Now, consult the panel. Exactly two is linear. Slightly over two is the linearithmic signature — $n \\lg n$ multiplies by just over two on doubling. That is the pinned 2.2 voice.',
      'Check against the census row. At $n = 1{,}000$ the $n \\lg n$ family bills 9,966 rounded. At $n = 1{,}024$ the first timing sits right beside it at 10,240. Same family, one step up the input ladder.',
      'Hence the field test\'s verdict: the hidden method is $\\Theta(n \\lg n)$. Two timings, one multiplier, the family named.',
    ],
  },
  {
    kind: 'para',
    text: 'The doubling test earns its toolkit spot for one more reason: it is *robust to the cost model*. Stopwatch noise? A compiler\'s constant-factor tricks? Even a machine ten times slower? All of it multiplies both timings by the same constant, and the constant cancels in the ratio. The census table needs the model\'s step counts. The doubling test needs only that the work be honest and the input truly doubled. When chapter 4 meets a new sorting method, the first question asked of it will be exactly this one — asked with a stopwatch.',
  },
  {
    kind: 'para',
    text: 'The field test has two honest limits, and naming them keeps the tool sharp. Limit one: doubling says nothing about *constants*. A method whose bill is $100n$ and one whose bill is $2n$ both answer “×2”. So the test separates families, never implementations within a family. Limit two: run the test at a register large enough to be past the small-$n$ noise. Take a tiny register — a quiz roster of six scores, [47, 33, 91, 28, 55, 12]. There every family\'s bill is small, and the multipliers are dominated by the riders — the previous seat\'s naive witnesses, repeating at the level of measurements. So run the test where your data lives. Not where testing is easiest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One register, priced row by row',
    steps: [
      'Take Sara\'s library at the exam-season peak — a million titles on the sorted shelf — and read the census column at $n = 10^6$ one family at a time. Treat each row as a bill the shelf must pay.',
      'So, the logarithmic bill: twenty looks. That is the halving hunt\'s worst case at this shelf size. A clerk could pay it before the next patron clears the desk.',
      'Now, the linearithmic bill: 19,931,569 steps of work — the census row this book\'s better methods stand on. That is a second or two on the field laptop at $10^8$ operations per second.',
      'Check the two polynomial bills at the same shelf. The quadratic trillion: a thousand seconds — seventeen minutes — on the *fast* laptop. The cubic quintillion: no census row of this machine pays it at all.',
      'Hence the row-by-row read on one register: twenty looks, nineteen million steps, a thousand seconds, never. The census column is the entire method-choice conversation, held in four numbers.',
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-alg23-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part B: the one-second    */
/*  census SVG builder (DLD slate palette) + the middle third of the  */
/*  lesson blocks (the one-second census as the estimation craft,    */
/*  the technology revisit priced exactly, and the monotonicity      */
/*  census).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the one-second census: four labelled capacity bars
   on a log scale — the largest input each family finishes in one
   second on a 10⁸-ops/s machine. */
function alg23OneSecondSvg(): string {
  const rows = [
    { name: 'linear (n)', cap: '100,000,000', logLen: 8.0, note: 'one hundred million', color: '#2563eb' },
    { name: 'n lg n', cap: '≈ 4.5 million', logLen: 6.65, note: 'between 4.4 and 4.6 million', color: '#d97706' },
    { name: 'quadratic (n²)', cap: '10,000', logLen: 4.0, note: 'ten thousand', color: '#dc2626' },
    { name: 'cubic (n³)', cap: '464', logLen: 2.67, note: '464³ = 99,897,344 ≤ 10⁸', color: '#dc2626' },
  ]
  const x0 = 170, unit = 78, y0 = 92
  let bars = ''
  for (let i = 0; i < rows.length; i++) {
    const y = y0 + i * 52
    const w = rows[i].logLen * unit
    bars += `<text x="160" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="${rows[i].color}">${rows[i].name}</text>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="${rows[i].color}" opacity="0.14"/>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="none" stroke="${rows[i].color}" stroke-width="1.4"/>`
    bars += `<text x="${x0 + w + 12}" y="${y + 16}" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].cap}</text>`
    bars += `<text x="${x0 + w + 12}" y="${y + 32}" font-size="11" fill="#64748b">${rows[i].note}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 350" role="img" aria-label="The one-second census on a hundred-million-operations-per-second machine: linear work finishes a hundred million items in a second; n lg n work about four and a half million; quadratic work ten thousand; cubic work 464, because 464 cubed is 99,897,344, just under the hundred million, while 465 cubed already exceeds it. The bars are drawn on a log scale — each grid unit is one power of ten." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ONE-SECOND CENSUS — what fits in a second at 10⁸ operations per second</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the largest n each family finishes: bars on a log scale, one grid unit = one power of ten</text>
  ${bars}
  <line x1="${x0}" y1="316" x2="${x0 + 8 * unit}" y2="316" stroke="#64748b" stroke-width="1.4"/>
  ${[0, 2, 4, 6, 8].map((k) => `<line x1="${x0 + k * unit}" y1="312" x2="${x0 + k * unit}" y2="320" stroke="#64748b" stroke-width="1.4"/><text x="${x0 + k * unit}" y="334" text-anchor="middle" font-size="11" fill="#64748b">10${['⁰', '', '²', '', '⁴', '', '⁶', '', '⁸'][k]}</text>`).join('')}
  <text x="920" y="290" text-anchor="end" font-size="11.5" fill="#64748b">items per second, log scale</text>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'heading',
    text: 'The one-second census: estimation as an exam skill you can carry',
  },
  {
    kind: 'para',
    text: 'Attach the census to a machine, and it becomes a working skill. Take the honest field laptop of chapter 1, running $10^8$ charged operations per second. Now ask the question every examiner and every engineer asks: *what is the largest input the method finishes in one second?* The answer, family by family, is the one-second census. It is the single most transferable table in this chapter. Four numbers turn a growth class into a job size.',
  },
  {
    kind: 'table',
    caption: 'The one-second census at 10⁸ operations per second — the largest input each family finishes in one second. Each cell carries its one-line derivation.',
    head: ['family', 'the one-second input', 'the derivation'],
    rows: [
      ['linear', '100,000,000', '10⁸ items at one operation each'],
      ['n lg n', 'about 4.5 million', 'n lg n = 10⁸ first breaks the budget between n = 4.4 and 4.6 million'],
      ['quadratic', '10,000', '10⁴ squared is exactly 10⁸'],
      ['cubic', '464', '464³ = 99,897,344 ≤ 10⁸ < 465³'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The one-second census drawn: four capacity bars on a log scale. The linear method finishes a hundred million items. The n lg n method about four and a half million. The quadratic method ten thousand. The cubic method 464 — with 465³ already past the line.',
    svg: alg23OneSecondSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The census as a hiring decision',
    steps: [
      'Take a million-record job landing on the field laptop — the $10^8$-operations-per-second machine. Three candidates apply, and the census knows each family: a linear scan, a linearithmic index build, and a quadratic all-pairs pass.',
      'So, price the scan: a million steps at $10^8$ per second is a hundredth of a second. The job is done before the progress bar could draw itself.',
      'Now, price the index build: 19,931,569 steps — the census row itself. That is about two-tenths of a second on the same machine. Still instant, and worth building if the scan will be run many times over.',
      'Check the quadratic pass: $10^{12}$ steps at $10^8$ per second is ten thousand seconds — nearly three hours. A census verdict the all-pairs design cannot appeal.',
      'Hence the census is a hiring decision in four divisions. The linear and linearithmic candidates are hired on the spot. The quadratic candidate is fired by arithmetic. No benchmark on a small test file ever needed to run.',
    ],
  },
  {
    kind: 'para',
    text: 'Each cell deserves its one-line derivation, because the derivations are the skill. The linear cell is the rate itself: a hundred million operations buys a hundred million items. The quadratic cell is one square root: $\\sqrt{10^8} = 10^4$. The cubic cell is honest to the digit: $464^3 = 99{,}897{,}344$, which fits — while $465^3 = 100{,}544{,}625$, which does not. The census does not round up, because the machine will not either. And the linearithmic cell teaches a different lesson: $n \\lg n = 10^8$ has no closed-form answer, so the census *squeezes* it. The solution sits between $n = 4.4$ and $4.6$ million. The quoted "about four and a half million" carries that squeeze in three words. Two of the four cells are exact. One is a square root. One is a bracket. That is the estimation craft in miniature.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The census as the numerical answer',
    text: 'GATE numerical-answer questions price exactly this skill: *“on a machine running 10⁸ operations per second, what is the largest input a quadratic method finishes in one second?”* The move is one census step. One second buys $10^8$ operations. The quadratic family bills $n^2$ of them. And $\\sqrt{10^8} = 10^4$, so the answer is 10,000 — the census row itself. The cubic version prices the same skill at the digit: $464^3 = 99{,}897{,}344$ fits inside the second, and $465^3 = 100{,}544{,}625$ does not. The machine does not round up, and neither does the census. Every such question is the same three moves: name the family, pull the row, take one root or one division. The habit is to name the family first, and let the census do the arithmetic.',
  },
  {
    kind: 'para',
    text: 'Cross-check the two tables once, because they are the same arithmetic wearing different units. The quadratic one-second cell, 10,000, is exactly the census table\'s $n^2$ row at the $10^4$ column. Why? One second at $10^8$ operations per second is $10^8$ steps, and the register whose square is $10^8$ is $10^4$ — the two tables agree by construction. The cubic cell\'s home is between census columns: $464^3$ just fits the second, while $1{,}000^3$ is a thousand seconds. So the cubic cell lives between the $10^2$ and $10^3$ columns of the big table. When the two tables disagree, suspect your arithmetic, not the census. They are one instrument, read endwise.',
  },
  {
    kind: 'para',
    text: 'The one-second census has one honest limit, inherited straight from the RAM honesty band of the first lesson. Its cells are *step* budgets, and real seconds drift around them. A cache that holds the working set makes a real run faster than its step count suggests. A register that spills out of cache makes it slower. But the census is calibrated for the decision that matters: *between families*. There the factors run to the thousands, and every cache on earth is a rounding error. Inside one family — two implementations differing by a constant — the census says nothing. That comparison belongs to the stopwatch, and the next section\'s field test is the right instrument for it. Instruments again: the census for families. The stopwatch for constants.',
  },
  {
    kind: 'heading',
    text: 'The technology revisit: fifty thousand times, priced to the digit',
  },
  {
    kind: 'para',
    text: 'Chapter 1 priced the two methods at the million-key register and gasped. The quadratic bill is a trillion steps. The $n \\lg n$ bill is 19,931,569 — "a factor of about fifty thousand". The census now pays that debt to the digit. The division is $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — fifty *thousand* times, with the decimal now on the table. Better still, the census explains why the factor takes the shape it does. The quadratic bill at the million register is $n^2$. The linearithmic bill is $n \\lg n$. Their ratio is exactly $n / \\lg n$ — the input size divided by its own logarithm, $10^6 / 19.93 = 50{,}171.7$. So the gap between the methods is not a mystery number. It is the input size itself, paid back at the discount of its own halving count.',
  },
  {
    kind: 'para',
    text: 'The same identity prices the gap at every register size, and watching it shrink teaches the second lesson of the census. At $n = 1{,}000$ the quadratic method bills $10^6$ steps against the linearithmic 9,966 — a ratio of $1{,}000 / 9.966 \\approx 100$. At $n = 10^6$ the ratio is 50,171.7. So the *better* method is worth a hundred times at the thousand register and fifty thousand times at the million. Its advantage *grows with the input*. Why? The ratio is $n / \\lg n$, and $n$ outgrows its own log without limit. Method choice is not a constant-factor preference. It is a bet that gets better the larger your data grows — the technology argument, now with its arithmetic on the table.',
  },
  {
    kind: 'heading',
    text: 'The monotonicity census: why “for all n ≥ n₀” holds at all',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The monotonicity census (banked, CLRS 3.2)',
    text: 'A function $f$ is **monotonically increasing** if $m \\le n$ implies $f(m) \\le f(n)$; **strictly increasing** if $m < n$ implies $f(m) < f(n)$. In five-year-old words: walk along the number line and watch the function\'s height. Monotonically increasing means it may stay level or climb, but it never steps down. Strictly increasing means it always climbs — no level steps. Every family in the growth census is eventually monotonically increasing — past a small start, each one only ever grows. And this is *why* the sandwich definitions can talk about “for all $n \\ge n_0$” at all: a promise made past a threshold is only keepable by a function that never turns around and breaks it.',
  },
  {
    kind: 'para',
    text: 'There is a quiet assumption beneath every threshold sentence this chapter has written, and honesty demands it be named. The definitions of $O$, $\\Omega$ and $\\Theta$ all promise an inequality *for all $n \\ge n_0$* — past the threshold, forever. That promise is only meaningful because the census families are eventually monotone. Imagine a function that oscillated forever: large at a million, small at two million, large again at three. It would make a mockery of every threshold claim. No single $n_0$ could stand behind an inequality the function keeps breaking. The census families hold none of these pathologies. Each one, past its small-$n$ wiggles, only ever grows — and *strictly*: $m < n$ implies $f(m) < f(n)$. That is why the sandwich of the previous lesson could be verified once past $n_0 = 22$ and trusted for all larger $n$. Monotonicity is the licence the "forever" cashes.',
  },
  {
    kind: 'para',
    text: 'The monotonicity census closes the chapter\'s engine room. The unit: one tick. The sentence: a bound with witnesses. And now the guarantee: a sentence true past its threshold stays true. What remains is the census\'s own slowest-growing star — the $\\lg$ row that went from three to twenty while its input went from ten to a million. That star deserves a lesson of its own: the logarithm, its laws, its base-change identity, and the halving census that makes it the honest price of every divide-and-discard method in this book.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-alg23-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the close, the terms census, the pinned quiz, and the      */
/*  thirteen exercises with solution figures).                         */
/* ------------------------------------------------------------------ */

/* Solution figure — the census cross-over strip: n lg n never passes
   n², and 2ⁿ passes n³ near n = 10, the decisive panel at n = 16
   where 65,536 dwarfs 4,096. */
function alg23CrossoverStripSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string): string =>
    `<text x="86" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="${color}" opacity="0.14"/>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="none" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${106 + w}" y="${y + 18}" font-size="12" font-weight="700" fill="${color}">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 380" role="img" aria-label="The cross-over strip. At n equal 1,000: the n lg n bar 9,966 sits far below the n squared bar 1,000,000 — n lg n never passes n squared at any size. At n equal 10 the exponential 2 to the tenth is 1,024 against the cubic 1,000 — the crossover sits right there. At n equal 16 the decisive panel: 65,536 against 4,096, the exponential sixteen times past the cubic and pulling away forever." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CROSS-OVER STRIP — who passes whom, and who never will</text>
  <text x="470" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 1,000 — n lg n against n²: never, at any size</text>
  ${bar(78, 'n lg n', 44, '#d97706', '9,966')}
  ${bar(112, 'n²', 300, '#dc2626', '1,000,000')}
  <text x="470" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 10 — 2ⁿ meets n³: the crossover sits right here</text>
  ${bar(196, 'n³', 132, '#dc2626', '1,000')}
  ${bar(230, '2ⁿ', 136, '#64748b', '1,024 — already past')}
  <text x="470" y="298" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 16 — the decisive panel: 2ⁿ sixteen times past n³</text>
  ${bar(314, 'n³', 66, '#dc2626', '4,096')}
  ${bar(348, '2ⁿ', 300, '#64748b', '65,536 — and pulling away forever')}
</svg>`
}

/* Solution figure — the gap narrowing: the methods' ratio n/lg n at
   the thousand register (~100) against the million register
   (50,171.7) — the better method's advantage growing with the input. */
function alg23GapNarrowingSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string, sub: string): string =>
    `<text x="96" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="${color}" opacity="0.14"/>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${118 + w}" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${val}</text>` +
    `<text x="700" y="${y + 20}" font-size="11.5" fill="#64748b">${sub}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The gap between the two methods of chapter 1, growing with the input. At the thousand register the quadratic bill 1,000,000 against the n lg n bill 9,966 — a ratio of about one hundred. At the million register the trillion against 19,931,569 — the ratio 50,171.7. The ratio is the input size divided by its own log, so the better method's advantage grows without limit as the input grows." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE GAP GROWS — the methods priced at two register sizes</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the ratio is n / lg n — the input size divided by its own halving count</text>
  ${bar(74, 'n = 1,000', 62, '#d97706', '≈ 100×', '1,000,000 / 9,966')}
  ${bar(140, 'n = 10⁶', 300, '#dc2626', '50,171.7×', '1,000,000,000,000 / 19,931,569')}
  <line x1="110" y1="228" x2="880" y2="228" stroke="#64748b" stroke-width="1.3"/>
  <text x="470" y="256" text-anchor="middle" font-size="12" fill="#64748b">method choice is not a constant-factor preference — the advantage of the better family</text>
  <text x="470" y="274" text-anchor="middle" font-size="12" fill="#64748b">grows with the input, because n outgrows its own logarithm without limit</text>
</svg>`
}

/* Solution figure — the field-test panel: the five doubling verdicts
   as one identification card, each family's multiplier voice. */
function alg23FieldTestSvg(): string {
  const verdicts = [
    { heard: 'the work gains +1', family: 'logarithmic — lg n', color: '#7c3aed' },
    { heard: 'the work doubles', family: 'linear — n', color: '#2563eb' },
    { heard: 'the work ×2.2', family: 'linearithmic — n lg n', color: '#d97706' },
    { heard: 'the work quadruples', family: 'quadratic — n²', color: '#dc2626' },
    { heard: 'the work octuples', family: 'cubic — n³', color: '#dc2626' },
  ]
  let rows = ''
  for (let i = 0; i < verdicts.length; i++) {
    const y = 84 + i * 44
    rows += `<rect x="70" y="${y}" width="320" height="34" rx="6" fill="#e2e8f0"/>`
    rows += `<text x="230" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${verdicts[i].heard}</text>`
    rows += `<path d="M 398 ${y + 17} L 452 ${y + 17}" stroke="#64748b" stroke-width="1.5"/>`
    rows += `<path d="M 452 ${y + 12} L 462 ${y + 17} L 452 ${y + 22} Z" fill="#64748b"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="${verdicts[i].color}" opacity="0.14"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="none" stroke="${verdicts[i].color}" stroke-width="1.4"/>`
    rows += `<text x="671" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${verdicts[i].color}">${verdicts[i].family}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The field-test identification card: hearing that the work gains one under doubling names the logarithmic family; hearing doubles names linear; hearing the multiplier 2.2 names linearithmic; hearing quadruples names quadratic; hearing octuples names cubic. Two timings and the card name the family." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FIELD-TEST CARD — what you hear, what it names</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">double the input, read the multiplier, name the family</text>
  ${rows}
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The census in your hand',
  },
  {
    kind: 'para',
    text: 'Take stock of the four instruments this lesson built. The **census table**: six families priced at six real input sizes, every cell computed — with the $\\lg$ and $n \\lg n$ rows quoted digit for digit, because those rows carry this book\'s methods. The **doubling census**: the field test that names a family from two timings, robust to machines, compilers and noise. The **one-second census**: four capacity numbers that turn a family into a job size at $10^8$ operations per second. And the **monotonicity census**: the quiet guarantee that makes every "for all $n \\ge n_0$" promise cashable. The price language still holds too: $O$ fences a bill above, $\\Omega$ fences it below, and only $\\Theta$ pins the true price. Together the instruments convert the previous lesson\'s symbols into arithmetic you can carry.',
  },
  {
    kind: 'para',
    text: 'The census also sharpens the chapter\'s honest warning. The exponential row left the table at $n = 100$, and the factorial column never reached the page. Those families are not "slow" in the way the quadratic family is slow. They are *a different kind of object* — methods whose bills cannot be paid at any meaningful size at all. When later chapters meet a proposed method whose bill is exponential, the census is the verdict: at the thousand register the bill already needs three hundred digits. The lesson\'s close hands its slowest-growing star to the next seat. That star is the $\\lg$ row — three to twenty while the input grew a hundred-thousandfold. The next seat prices the logarithm\'s laws, its base-change identity, and the halving census that makes it the honest cost of every divide-and-discard method in the book.',
  },
  {
    kind: 'para',
    text: 'And the doorstep to the next seat is already drawn inside the table. Every halving hunt this book has priced — sixteen titles in five looks, a million titles in twenty — walked the same ladder. The ladder\'s rung count is the $\\lg$ row itself: floor(lg n) + 1, the exact worst-case census of any method that halves and discards. The next lesson owns that row outright. It prices the three laws of logarithms on worked numbers. It gives the base-change identity that makes the base invisible inside $\\Theta$. It doubles the halving census, and doubles it again. And it keeps the exponential asymmetry that keeps the factorial honest. The star of this census — the slowest-growing useful function in computing — gets the seat of honour.',
  },
  {
    kind: 'para',
    text: 'For the bench, the census is the single most-quoted object in the whole subject. Growth-order identification questions are direct marks on GATE CSE and UGC NET every year. Nearly all of them resolve to *a row, a cell, or a doubling verdict* from this table. The five-line working kit below compresses the lesson to what an objective paper actually prices.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The two load-bearing rows, digit for digit. lg n = 3, 7, 10, 13, 17, 20 and n lg n = 33, 664, 9,966, 132,877, 1,660,964, 19,931,569, across the six sizes.',
      'The one-second quartet at 10⁸ operations per second: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line.',
      'The doubling voices: +1, ×2, ×2.2, ×4, ×8 — and the exponential answering “squared”. That is the one bar no panel can draw.',
      'The technology ratio: n / lg n. About 100 at the thousand register. 50,171.7 at the million. Growing without limit.',
      'The monotonicity licence: the families only ever grow past a start. That is what lets every “for all n ≥ n₀” promise stand.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'the growth census', def: 'The big price list. Six families priced at n = 10 through 10⁶: lg n rounds to 3, 7, 10, 13, 17, 20; √n floors to 3, 10, 32, 100, 316, 1,000; n lg n rounds to 33, 664, 9,966, 132,877, 1,660,964, 19,931,569; the polynomial rows grow with their degree; the exponential and factorial families leave the table early.' },
      { term: 'the doubling census', def: 'The field test: doubling the input adds one to lg work, doubles linear work, multiplies n lg n work by just over two (exactly 2.2 at n = 2¹⁰: 22,528/10,240), quadruples quadratic work, octuples cubic work — and squares the exponential.' },
      { term: 'the one-second census', def: 'On a 10⁸-operations-per-second machine, one second buys: linear work on 100,000,000 items, n lg n work on about 4.5 million, quadratic work on 10,000, cubic work on 464 — 464³ = 99,897,344 fits and 465³ does not.' },
      { term: 'the technology ratio', def: 'The methods’ gap at the million register: 10¹² / 19,931,569 = 50,171.7 — exactly n / lg n, the input size divided by its own halving count, growing without limit as n grows.' },
      { term: 'monotonically increasing', def: 'A function f with m ≤ n implying f(m) ≤ f(n); strictly increasing when m < n implies f(m) < f(n) — a line that never steps down, and never steps back. Every census family gains this past a start, which is what lets threshold claims promise “for all n ≥ n₀”.' },
      { term: 'eventually monotone', def: 'The honest phrase for functions that may wiggle at small n but only grow past a start — the licence behind every n₀-based bound.' },
      { term: 'the estimation craft', def: 'Three moves: name the family, pull the census row, take one root or one division. That is the skill GATE numerical questions price.' },
      { term: 'linearithmic', def: 'The n lg n family — the workhorse of this book\'s better methods. Double the input, and its work a little more than doubles.' },
      { term: 'the cross-over strip', def: 'The census\'s passing verdicts: n lg n never passes n² at any size; 2ⁿ passes n³ near n = 10 and dwarfs it by n = 16 (65,536 against 4,096).' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Look up the census at n = 1,000,000. What does the rounded n lg n cell say?',
        options: [
          '19,931,569 charged operations.',
          '1,660,964 charged operations.',
          '132,877 charged operations.',
          '1,000,000 charged operations.',
          '20 charged operations.',
        ],
        answer: 0,
        explain: 'The census row, digit for digit. At the million-key register the $n \\lg n$ bill rounds to 19,931,569 — option A, the number chapter 1 rounded to nineteen million and raced to victory. B is the census cell one column left: the $10^5$ register\'s bill of 1,660,964. C is two columns left: 132,877 at $10^4$, next door to the thousand register\'s 9,966. D is the linear bill — the input itself, the family that copies the column heading. E is the $\\lg$ row\'s cell — the halving count at the million register, not the $n \\lg n$ bill.',
      },
      {
        q: 'Run the field test: double the input from n = 2¹⁰ to 2¹¹ and re-time a method. The work multiplies by exactly 2.2. Which family is it?',
        options: [
          'The linear family — n.',
          'The linearithmic family — n lg n.',
          'The quadratic family — n².',
          'The logarithmic family — lg n.',
          'The cubic family — n³.',
        ],
        answer: 1,
        explain: 'The pinned verdict: at $n = 2^{10} = 1{,}024$ the $n \\lg n$ bill is $1{,}024 \\times 10 = 10{,}240$; at $2^{11} = 2{,}048$ it is $2{,}048 \\times 11 = 22{,}528$; and $22{,}528 / 10{,}240 = 2.2$ — the linearithmic signature, option B. A would answer exactly 2, the linear voice. C answers 4 and E answers 8, the polynomial voices of their degrees. D answers "+1", not a multiplier at all — the logarithm gains a single look under doubling, the quietest voice on the panel.',
      },
      {
        q: 'The machine runs 10⁸ operations per second. What is the largest input a cubic method finishes in one second?',
        options: [
          '100,000,000.',
          '10,000.',
          '1,000.',
          '464.',
          '465.',
        ],
        answer: 3,
        explain: 'One second buys $10^8$ operations; the cubic family bills $n^3$ of them; the largest $n$ with $n^3 \\le 10^8$ is 464, because $464^3 = 99{,}897{,}344$ fits and $465^3 = 100{,}544{,}625$ does not — option D. A is the *linear* one-second census — a hundred million items at one operation each. B is the quadratic cell: $\\sqrt{10^8} = 10^4$. C is a cube root taken to the nearest thousand — too crude by half; the census does not round up, and 1,000³ is a thousand times past the second. E is the trap one unit up: the machine does not accept 465\'s bill, and neither does the census.',
      },
      {
        q: 'Chapter 1\'s two methods ran at the million-key register. The quadratic bill: a trillion steps. The n lg n bill: 19,931,569 steps. The gap, priced exactly, is —',
        options: [
          'about 50 times.',
          'about 500 times.',
          'about 5,000 times.',
          'about 500,000 times.',
          '50,171.7 times.',
        ],
        answer: 4,
        explain: 'The division, to the digit: $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — option E, and the identity $n / \\lg n = 10^6 / 19.93$ explains the shape. A is "about fifty" — the right order of magnitude for the *thousands* word, but a thousandfold short of the actual gap. B and C each miss by the next power of ten. D overshoots by a factor of ten. The census moral: the gap is the input size discounted by its own halving count — and it grows without limit as the register grows.',
      },
      {
        q: 'A hidden method answers the doubling test: every time the input doubles, the work quadruples. The census names its family —',
        options: [
          'quadratic — n².',
          'linear — n.',
          'logarithmic — lg n.',
          'linearithmic — n lg n.',
          'cubic — n³.',
        ],
        answer: 0,
        explain: 'Doubling the input multiplies $n^2$ by four — $(2n)^2 = 4n^2$ — the quadratic voice, option A. B doubles under doubling, the linear voice. C gains a single unit — the quietest voice on the panel. D answers 2.2, slightly over two, the pinned linearithmic signature. E octuples — $(2n)^3 = 8n^3$ — the cubic voice, twice the multiplier this question heard.',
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
            q: 'Say the census table\'s two load-bearing rows from memory, digit for digit: the lg row and the n lg n row, at all six input sizes.',
            solution: [
              'Take the lg row first, rounded to the nearest integer: $3, 7, 10, 13, 17, 20$ at $n = 10, 100, 1{,}000, 10^4, 10^5, 10^6$.',
              'So, the halving count at the million register is twenty. The input grew a hundred-thousandfold. The look count grew by seventeen.',
              'Now, the n lg n row, rounded: $33, 664, 9{,}966, 132{,}877, 1{,}660{,}964, 19{,}931{,}569$ at the same six sizes.',
              'Check the two anchors the chapter quotes most. 9,966 at the thousand register — the doubling illustration\'s neighbour. 19,931,569 at the million — the better method\'s exact bill.',
              'Now, name the rounding honestly. The floored twins of the two rows read [3, 6, 9, 13, 16, 19] and [33, 664, 9,965, 132,877, 1,660,964, 19,931,568]. The census keeps both conventions on record: the exercises sometimes ask for the last register a bill *fits under*, and fitting is a floor question, not a rounding one.',
              'Hence the two rows the exams price: twenty looks at a million keys. And nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine steps of work at the same register.',
            ],
            answer: 'lg: 3, 7, 10, 13, 17, 20. n lg n: 33, 664, 9,966, 132,877, 1,660,964, 19,931,569.',
          },
          {
            q: 'Verify the linearithmic doubling verdict from its raw counts. At n = 2¹⁰ = 1,024 the bill is 10,240. At n = 2¹¹ = 2,048 it is 22,528. Compute the multiplier, and say what the census generalises it to.',
            solution: [
              'Take the two bills as given: $1{,}024 \\times 10 = 10{,}240$ and $2{,}048 \\times 11 = 22{,}528$. The halving count moved from 10 to 11 while the register doubled.',
              'So, form the ratio: $22{,}528 / 10{,}240 = 2.2$ exactly. That is the multiplier this family answers the field test with.',
              'Now, generalise. The halving count climbs by exactly one per doubling, so the multiplier is $2(k+1)/k$ at $n = 2^k$ — here $2 \\times 11/10 = 2.2$.',
              'Check the limit. As $k$ grows the multiplier slides toward 2. The family is "a little over linear" under doubling, and the overshoot shrinks as the register grows.',
              'Check the census tie. The multiplier $2(k+1)/k$ is the linearithmic family\'s fingerprint, precisely because the halving count rises by one per doubling. The same law keeps the census row within a factor of the linear row while the register explodes.',
              'Hence the census verdict: the $n \\lg n$ work slightly more than doubles on doubling — 2.2 at the thousand-scale register. That signature names the family in the field.',
            ],
            answer: '22,528 / 10,240 = 2.2 exactly; the multiplier 2(k+1)/k slides toward 2 as k grows.',
          },
          {
            q: 'Verify the cubic one-second census at the digit. Show that 464 fits and 465 does not. Then state the quadratic and linear cells of the same census.',
            solution: [
              'Take the cubic family at the machine\'s one-second budget of $10^8$ operations. The question: what is the largest $n$ with $n^3 \\le 10^8$?',
              'So, price 464: $464^3 = 99{,}897{,}344 \\le 100{,}000{,}000$. It fits, with 102,656 operations to spare.',
              'Now, price 465: $465^3 = 100{,}544{,}625 > 10^8$. That is over the budget by more than half a million operations. The census does not round up.',
              'Check the other cells. The quadratic one-second input is $\\sqrt{10^8} = 10{,}000$, and the linear cell is the rate itself: $100{,}000{,}000$ items.',
              'Hence the census quartet — 100,000,000 / about 4.5 million / 10,000 / 464. The cubic cell is honest to the digit. The linearithmic cell is an honest bracket.',
            ],
            answer: '464³ = 99,897,344 ≤ 10⁸; 465³ = 100,544,625 > 10⁸. Quadratic: 10,000. Linear: 100,000,000.',
          },
          {
            q: 'The √n row is floored, not rounded. Verify the first three cells by bounding each between consecutive squares. Then say why the census floors this row.',
            solution: [
              'Take the first cell: $3^2 = 9 \\le 10 < 16 = 4^2$. So the true $\\sqrt{10}$ sits between 3 and 4, and the floored value is 3.',
              'So, the second cell: $10^2 = 100 \\le 100 < 121 = 11^2$. An exact hit — the floor and the value agree at 10.',
              'Now, the third: $31^2 = 961 \\le 1{,}000 < 1{,}024 = 32^2$. So the floored cell is 32 — the last register size whose square fits.',
              'Check the census\'s next cells the same way: 100 at $10^4$ exactly, 316 at $10^5$ ($316^2 = 99{,}856 \\le 10^5 < 317^2$), and 1,000 at $10^6$ exactly.',
              'Hence the row reads $3, 10, 32, 100, 316, 1{,}000$. It is floored because the square root of a power of ten is exact only on every second column. An honest census prints what the family actually attains — never a rounded-up promise.',
            ],
            answer: '3² = 9 ≤ 10 < 16; 10² = 100 ≤ 100 < 121; 31² = 961 ≤ 1,000 < 32² = 1,024 — the row: 3, 10, 32, 100, 316, 1,000.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Chapter 1\'s losing method cost 100,000,000 steps at n = 10,000, and 1,000,000,000,000 steps at n = 1,000,000. Price the family from these two bills, and show the census read that names it.',
            solution: [
              'Take the two bills and the two sizes. The input grew a hundredfold, from $10^4$ to $10^6$.',
              'So, form the bill ratio: $10^{12} / 10^8 = 10{,}000$. The work grew ten-thousandfold on a hundredfold input.',
              'Now, read the census. A hundredfold input multiplying the work ten-thousandfold is exactly $100^2$ — the quadratic voice: $(100n)^2 = 10{,}000 \\cdot n^2$.',
              'Check against the census row. The quadratic family bills $10^8$ at $n = 10^4$ and $10^{12}$ at $n = 10^6$. Both bills sit on the row to the digit.',
              'Hence the family is quadratic — named from two bills and one ratio, the census read of the field test.',
            ],
            answer: 'The ratio 10¹² / 10⁸ = 10,000 = 100² on a 100× input — the quadratic family, confirmed on the census row at both sizes.',
          },
          {
            q: 'Show that the n lg n family never passes n² — not at any census size, and beyond the table, not at any size at all. Use one inequality the whole book banks.',
            solution: [
              'Take the two bills at any column: $n \\lg n$ against $n^2$. Factor the comparison: $n \\lg n < n^2$ if and only if $\\lg n < n$.',
              'So, the census rows already vouch for the table\'s sizes: 3 < 10, 7 < 100, 10 < 1,000, through 20 < 1,000,000. Every column agrees.',
              'Now, beyond the table: $\\lg n < n$ holds for every positive $n$. The halving count of any register is smaller than the register itself — the fact the halving ladder keeps proving.',
              'Check the moral for families. Multiplying by $n$ preserves the order, so $n \\lg n$ stays under $n^2$ wherever $\\lg n$ stays under $n$ — which is everywhere.',
              'Now, price the method-choice consequence. The strip says the linearithmic family is not merely cheaper than the quadratic. It is cheaper by a factor that grows without bound. So no constant-factor tuning of a quadratic method ever catches an honest $n \\lg n$ one.',
              'Hence the strip\'s first verdict: $n \\lg n$ passes $n^2$ never — at no census size, and at no size at all.',
            ],
            answer: 'n lg n < n² exactly when lg n < n — true at every census column and at every size; the linearithmic family never passes the quadratic.',
          },
          {
            q: 'The one-second census quotes the n lg n cell as “about 4.5 million”. Why does this cell have no exact value? And how does the census bracket it honestly?',
            solution: [
              'Take the equation the cell must satisfy: the largest $n$ with $n \\lg n \\le 10^8$. Unlike $n^2 = 10^8$ or $n^3 = 10^8$, this one has no closed form to solve.',
              'So, the honest method is the squeeze. Try $n = 4.4$ million: its bill is $4{,}400{,}000 \\times \\lg(4{,}400{,}000)$, and with $\\lg \\approx 22.07$ the product is about 97.1 million — still under the budget.',
              'Now, try $n = 4.6$ million: $\\lg \\approx 22.13$, and the product is about 101.8 million — over the budget. So the solution sits between 4.4 and 4.6 million, and the census quotes "about four and a half million" as the honest bracket.',
              'Check the census\'s wording discipline. The linear cell is exact. The quadratic is one square root. The cubic is pinned to the digit at 464. The linearithmic cell is the one honest bracket, because the arithmetic cannot be closed.',
              'Hence the estimation craft\'s honesty rule: when you cannot solve exactly, squeeze between two adjacent values and *say so*. The bracket is the answer.',
            ],
            answer: 'n lg n = 10⁸ has no closed-form solution; the census squeezes it between 4.4 and 4.6 million and quotes the bracket honestly.',
          },
          {
            q: 'The technology ratio at the million register is n / lg n = 50,171.7. Price the same ratio at the thousand register. Then explain what the two numbers together teach about method choice.',
            solution: [
              'Take the identity first. The quadratic bill over the linearithmic bill is $n^2 / (n \\lg n) = n / \\lg n$ — the input size discounted by its own halving count.',
              'So, at the thousand register: $1{,}000 / 9.966 \\approx 100$ — or by the raw bills, $1{,}000{,}000 / 9{,}966 \\approx 100$.',
              'Now, place the two ratios side by side: about one hundred at the thousand register, 50,171.7 at the million.',
              'Check the lesson. The better method\'s advantage *grows with the input* — fifty times more valuable at the million register than at the thousand — because $n$ outgrows $\\lg n$ without limit.',
              'Hence method choice is a growing bet, not a preference. The two-register gap panel below draws the pair of bars.',
            ],
            answer: 'About 100× at the thousand register against 50,171.7× at the million — the advantage grows with the input, without limit.',
            figures: [
              {
                caption: 'The gap grows: the methods\' ratio is about 100 at the thousand register against 50,171.7 at the million. The ratio is n / lg n, so the better family\'s advantage grows without limit.',
                svg: alg23GapNarrowingSvg(),
              },
            ],
          },
          {
            q: 'A hidden method answers the doubling test with these five voices, in order: +1, ×2, ×2.2, ×4, ×8. Name each family. Then say which voice no multiplier panel can draw at all.',
            solution: [
              'Take the card one voice at a time, as the field test hears it when the input doubles.',
              'So, the quiet voice: the work gains exactly one. That is the logarithmic family — one extra look per doubling.',
              'Now, the middle voices. Exactly two: linear. Slightly over two — the pinned 2.2: linearithmic. Four: quadratic. Eight: cubic.',
              'Check the voice the panel cannot draw. The exponential answers "squared": its bill under doubling is the old bill times itself. That multiplier itself grows without bound — which is why the doubling panel\'s last bar runs off the page.',
              'Check the one voice that hides its family. ×2.2 answers both "a little over linear" and "an implementation of linear with poor constants". The census separates them by running the doubling at a larger register: there the true $n \\lg n$ multiplier slides toward 2, while a constant-heavy linear method stays pinned at exactly 2.',
              'Hence the identification card — +1, ×2, ×2.2, ×4, ×8, and "squared" — is the census\'s field voice, drawn below.',
            ],
            answer: '+1 logarithmic; ×2 linear; ×2.2 linearithmic; ×4 quadratic; ×8 cubic — and the exponential answers “squared”, which no multiplier bar can draw.',
            figures: [
              {
                caption: 'The field-test card: what you hear under input doubling, and the family each voice names. The exponential\'s “squared” runs off every panel.',
                svg: alg23FieldTestSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the census inequality lg n < n for every positive n, using the doubling argument. Then use it to conclude that the n lg n family never passes n².',
            solution: [
              'Take the base case: at $n = 1$, $\\lg 1 = 0 < 1$. The claim holds at the smallest register.',
              'So, take the inductive step through doubling: if $\\lg n < n$ at some $n \\ge 1$, then $\\lg (2n) = \\lg n + 1 < n + 1 \\le 2n$. The log gains one while the register doubles, so the gap only widens.',
              'Now, run the ladder. Every positive register is reached from 1 by a chain of doublings, and the inequality survives each rung: $\\lg n < n$ everywhere.',
              'Check the conclusion: $n \\lg n < n \\cdot n = n^2$. Multiplying the honest inequality by $n$ preserves it, so the linearithmic bill stays under the quadratic bill at every size.',
              'Check the base case against a banked witness. The sixteen-title shelf of chapter 1 needed at most five looks: $\\lg 16 = 4$, plus the one look that examines the survivor. And $4 < 16$ is the inequality doing its work at the smallest register the book ever priced.',
              'Hence the cross-over strip\'s first verdict is a theorem, not an observation: $n \\lg n$ passes $n^2$ never, at any register on earth.',
            ],
            answer: 'lg 1 = 0 < 1; doubling adds 1 to the log and doubles n, so lg n < n survives every rung; multiplying by n gives n lg n < n² everywhere.',
          },
          {
            q: 'A census machine runs at 5 × 10⁷ operations per second — half the chapter\'s laptop. Re-derive the one-second census quartet for this slower machine. Show one honest step per cell.',
            solution: [
              'Take the new budget: one second now buys $5 \\times 10^7 = 50{,}000{,}000$ operations — half the original.',
              'So, the linear cell halves with the rate: $50{,}000{,}000$ items.',
              'Now, the quadratic cell: $n^2 = 5 \\times 10^7$ gives $n = \\sqrt{5 \\times 10^7} \\approx 7{,}071$. The input shrinks only by the factor $\\sqrt{2} \\approx 1.41$, not by two.',
              'Check the cubic cell. The largest $n$ with $n^3 \\le 5 \\times 10^7$ is 368: $368^3 = 49{,}836{,}032 \\le 5 \\times 10^7$, while $369^3$ crosses past it. The input shrinks only by about $\\sqrt[3]{2} \\approx 1.26$.',
              'Now, name the law the two cells obey. Halving the budget scales the quadratic input by $1/\\sqrt{2} \\approx 0.707$ and the cubic input by $1/\\sqrt[3]{2} \\approx 0.794$. Those are the roots of the halving factor — which is why 7,071 is about 71% of 10,000, and 368 about 79% of 464.',
              'Hence the craft\'s punchline: halving the machine does not halve any polynomial job. The slower laptop loses about 29% of the quadratic input and 21% of the cubic — never half. The roots, not the rates, decide.',
            ],
            answer: 'Linear 50,000,000; quadratic ≈ 7,071 (√(5×10⁷)); cubic 368 (368³ = 49,836,032 ≤ 5×10⁷); the n lg n cell re-squeezes near 2.2 million — halving the machine never halves a polynomial job.',
          },
          {
            q: 'The exponential 2ⁿ meets the cubic n³ near n = 10, and the panel at n = 16 is decisive. Price both meetings from the engine\'s numbers. Then explain why the strip draws n = 16 as the decisive panel.',
            solution: [
              'Take the meeting at $n = 10$: $2^{10} = 1{,}024$ against $10^3 = 1{,}000$. The exponential is already past the cubic, by 24 steps — the crossing sits right at the register\'s edge.',
              'So, the meeting is honest but narrow: 1,024 against 1,000 is a 2.4% lead. Visible on the strip, but hardly decisive.',
              'Now, price the decisive panel at $n = 16$: $2^{16} = 65{,}536$ against $16^3 = 4{,}096$. The exponential is sixteen times past the cubic — and the multiple itself doubles at every further doubling of $n$.',
              'Check why the strip draws this panel. Near the crossing the two families are indistinguishable to the eye. But by $n = 16$ the ratio 65,536 / 4,096 = 16 is a verdict no chart can argue with — and it compounds.',
              'Hence the strip\'s lesson in two panels. The exponential family is *catchable* only at the smallest registers. Within one doubling it is gone for good. That is the census\'s whole warning about that row, priced.',
            ],
            answer: 'At n = 10: 1,024 vs 1,000 — past by 2.4%. At n = 16: 65,536 vs 4,096 — sixteen times past, compounding at every further doubling.',
            figures: [
              {
                caption: 'The cross-over strip: n lg n never passing n²; 2ⁿ meeting n³ at n = 10 (1,024 against 1,000); the decisive panel at n = 16 (65,536 against 4,096), pulling away forever.',
                svg: alg23CrossoverStripSvg(),
              },
            ],
          },
          {
            q: 'The two-laptops census priced the quadratic method at 1,000 s (the 10⁹-steps/s machine) against the n lg n method at 0.0199 s, both at the million register. Show the census identity that makes the *ratio* of the two methods machine-independent. Then price it.',
            solution: [
              'Take the two bills as step counts first: $10^{12}$ against $19{,}931{,}569$. Use the census rows, not the stopwatch.',
              'So, divide the bills before any machine enters: $10^{12} / 19{,}931{,}569 = 50{,}171.7$. And the same division is exactly $n / \\lg n = 10^6 / 19.93$.',
              'Now, bring the machines in. Each machine multiplies *both* run times by the same reciprocal rate. So the ratio of run times equals the ratio of bills — machine-independent by construction.',
              'Check against the priced seconds: $1{,}000 / 0.0199 \\approx 50{,}251$. That is the census division again, to within rounding of the three-significant-figure seconds.',
              'Hence the census identity: the methods\' gap is $n / \\lg n$, a property of the *families*, not of any machine. That is the technology argument\'s final form, immune to hardware races.',
            ],
            answer: 'The ratio is n / lg n = 50,171.7 — both machines multiply the two run times by the same constant, so the gap is machine-independent: the families decide.',
          },
        ],
      },
    ],
  },
]
