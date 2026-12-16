import type { Block } from '../../../src/data/library/types'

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
    text: 'The classes need a census',
  },
  {
    kind: 'para',
    text: 'The previous lesson minted the language — $O$ above, $\\Omega$ below, $\\Theta$ tight — but a language without vocabulary names nothing. The vocabulary of growth is a short list of families: the constant, the logarithmic, the linear, the linearithmic, the quadratic, the cubic, the exponential, the factorial. Between them they cover nearly every honest sentence this book will ever make about cost, and the exam bench expects more than their names — it expects their *arithmetic*, cold: which family a method belongs to, what each family costs at real input sizes, and how the costs behave when the input doubles. This lesson builds that census the only way it deserves to be built: every cell computed, every row quoted digit for digit.',
  },
  {
    kind: 'para',
    text: 'Two conventions keep the census honest, and both are pinned by the engine. The input sizes are the six powers of ten from $n = 10$ to $n = 10^6$ — the range a real register, a real roster, a real city grid actually lives in. And the rounding is named on every cell: the $\\lg$ row is rounded to the nearest integer, the $\\sqrt{n}$ row floored, the $n \\lg n$ row rounded — so that when this book quotes *nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine*, you know it is a rounded verdict the engine stands behind, not a decoration.',
  },
  {
    kind: 'table',
    caption: 'The census table — every cell computed at the six input sizes; lg rounded, √n floored, n lg n rounded; the exponential and factorial families leave the table early.',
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
    caption: 'The census table drawn: the six families against the six input sizes — the lg row 3 through 20, the n lg n row 33 through 19,931,569, the quadratic row reaching a trillion, the exponential already past the page at n = 100.',
    svg: alg23CensusTableSvg(),
  },
  {
    kind: 'para',
    text: 'Read the table by rows first, and let three verdicts land. The $\\lg$ row is almost stationary — from three looks at ten items to twenty looks at a *million* items, a sixfold input explosion buying seventeen extra looks. The $n \\lg n$ row is the workhorse of this book — 19,931,569 steps at the million-key register is the number chapter 1\'s better method rounded to nineteen million and raced to victory. And the polynomial rows scale by their own degree: the quadratic column hits a *trillion* at the million register — the exact bill of chapter 1\'s losing method — while the cubic row would need a quintillion, a number no laptop of any speed pays for. The exponential row needs one honest sentence and then leaves: at $n = 10$ it is still readable ($2^{10} = 1{,}024$), and by $n = 100$ the handy conversion $2^{10} \\approx 10^3$ prices it near $10^{30}$ — past any table, past any machine, past the census itself.',
  },
  {
    kind: 'para',
    text: 'Then read the table *by columns*, because the vertical read is the one decisions use. Pick the column your problem actually lives in — say the thousand register, a school\'s roster or a small warehouse — and the column prices every candidate at once: logarithmic work there is a handful of looks, linear work is a thousand steps, linearithmic work is 9,966, quadratic work is a million, and cubic work is a *billion* — the whole ladder of method choice standing on one column\'s worth of arithmetic. Between any two adjacent families in that column sits a factor of roughly a hundred: the linearithmic run could execute a hundred times inside the quadratic one, and the quadratic a thousand times inside the cubic. The column read is why the census is a decision instrument and not merely a reference — the row read tells you what a family *is*; the column read tells you what it *costs you*, where you live.',
  },
  {
    kind: 'para',
    text: 'Two quiet entries deserve a word before the exercises. The square-root row sits *between* the logarithmic and linear rows — at the million register it bills only a thousand — because a root halves an exponent\'s weight, and the census keeps it for the algorithms of later chapters whose bills carry such roots inside them. And the census\'s first member, the constant family $\\Theta(1)$, appears in no column at all — that is its defining property: the constant family\'s bill does not depend on $n$, so every column would print the same number. When this book says a hash lookup or an array read is constant time, the census row is a flat line — one step at ten items, one step at a million — and the flat line is why the constant family anchors the bottom of every comparison the table ever makes.',
  },
  {
    kind: 'para',
    text: 'The exponential row\'s exit deserves its own arithmetic, because it is the census\'s starkest cliff. At $n = 10$ the row is still a citizen: $2^{10} = 1{,}024$, smaller than the cubic cell at the same column. At $n = 100$ it is gone, and the census can say exactly how far gone: the handy conversion $2^{10} \\approx 10^3$ prices $2^{100} = (2^{10})^{10} \\approx (10^3)^{10} = 10^{30}$ — a number with thirty digits, in a column whose other families print at most seven. No machine pays a thirty-digit bill: at $10^8$ operations per second, $10^{30}$ steps is $10^{22}$ seconds — a run time no calendar in this book can honestly express. The exponential family does not leave the table because the table ran out of columns; it leaves because no waiting finishes it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why every cell is computed, never transcribed',
    text: 'A census you copied is a census you cannot defend. Every digit in the table — the twenty at the top right, the 19,931,569 beneath it, the 316 under the square root — was computed and cross-checked by the engine before this book printed it, and the exercises re-derive the load-bearing cells by hand. The habit matters more than the table: when an exam numerical asks "the largest input a $10^8$-step-per-second machine finishes in a second", the answer is a census row you *own*, because you can rebuild it — not a number you half-remember.',
  },
  {
    kind: 'heading',
    text: 'The doubling census: the practitioner\'s field test',
  },
  {
    kind: 'para',
    text: 'The table\'s twin is a test you can run on live code with a stopwatch and no algebra: *double the input, read what the work multiplies by*. Each family answers in its own voice, and the voices are far enough apart that two timings identify the family with near certainty. Doubling the input adds **one** to the $\\lg$ work — a single extra look. It doubles the linear work. It multiplies the $n \\lg n$ work by slightly more than two — at $n = 2^{10} = 1{,}024$ the verdict is exact: doubling to $2^{11}$ takes the work from $1{,}024 \\times 10 = 10{,}240$ to $2{,}048 \\times 11 = 22{,}528$, and $22{,}528 / 10{,}240 = 2.2$. It quadruples the quadratic work, octuples the cubic work — and the exponential does the one thing no multiplier panel can draw: it **squares**. These six verdicts are the field test; the exercises train them on data.',
  },
  {
    kind: 'figure',
    caption: 'The doubling panel: one input axis, the work multiplier per family under doubling — +1, ×2, the pinned ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off the page.',
    svg: alg23DoublingPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The field test on two timings',
    steps: [
      'Take a method whose bill is hidden inside a library you cannot read, and two counted timings: at $n = 2^{10} = 1{,}024$ it runs a counted $1{,}024 \\times 10 = 10{,}240$ charged operations; at $n = 2^{11} = 2{,}048$ the count is $2{,}048 \\times 11 = 22{,}528$.',
      'So, form the multiplier: $22{,}528 / 10{,}240 = 2.2$ — close to two, slightly over.',
      'Now, consult the panel: exactly two is linear; slightly over two is the linearithmic signature — $n \\lg n$ multiplies by just over two on doubling, the pinned 2.2 voice.',
      'Check against the census row: at $n = 1{,}000$ the $n \\lg n$ family bills 9,966 rounded, and at $n = 1{,}024$ the first timing sits right beside it at 10,240 — the same family, one step up the input ladder.',
      'Hence the field test\'s verdict: the hidden method is $\\Theta(n \\lg n)$ — two timings, one multiplier, the family named.',
    ],
  },
  {
    kind: 'para',
    text: 'The doubling test deserves its place in the working toolkit for one more reason: it is *robust to the cost model*. Stopwatch noise, a compiler\'s constant-factor tricks, even a machine ten times slower — all of it multiplies both timings by the same constant and cancels in the ratio. The census table needs the model\'s step counts; the doubling test needs only that the work be honest and the input truly doubled. When chapter 4 meets a new sorting method, the first question asked of it will be exactly this one, asked with a stopwatch.',
  },
  {
    kind: 'para',
    text: 'The field test has two honest limits, and naming them keeps the tool sharp. First, doubling says nothing about *constants* — a method whose bill is $100n$ and one whose bill is $2n$ both answer “×2” — so the test separates families, never implementations within a family. Second, the test must be run at a register large enough to be past the small-$n$ noise: on a register of six keys, every family\'s bill is small and the multipliers are dominated by the riders — the census lesson of the previous seat\'s naive witnesses, repeating at the level of measurements. Run the test where your data lives, not where it is easiest to test.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The census read row by row, on one register',
    steps: [
      'Take Sara\'s library at the exam-season peak — a million titles on the sorted shelf — and read the census column at $n = 10^6$ one family at a time, as a bill the shelf must pay.',
      'So, the logarithmic bill: twenty looks, the halving hunt\'s worst case at this shelf size — a clerk could pay it before the next patron clears the desk.',
      'Now, the linearithmic bill: 19,931,569 steps of work — the census row this book\'s better methods stand on; a second or two on the field laptop at $10^8$ operations per second.',
      'Check the two polynomial bills at the same shelf: the quadratic trillion — a thousand seconds, seventeen minutes, on the *fast* laptop — and the cubic quintillion, which no census row of this machine pays at all.',
      'Hence the row-by-row read on one register: twenty looks, nineteen million steps, a thousand seconds, never — the census column is the entire method-choice conversation, held in four numbers.',
    ],
  },
]
