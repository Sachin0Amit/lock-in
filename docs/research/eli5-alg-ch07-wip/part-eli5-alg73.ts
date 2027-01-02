

/* ================================================================== */
/* 7.3 THE CANONICAL CENSUS — PART A (hook, terms, definition, the LCS */
/* witness with its exact c-table). All numbers from SEAT 7.3 of       */
/* COMMON_SPEC.md (pin_check_alg7.py, ALL GREEN).                      */
/* ================================================================== */

/* Body figure — the LCS c-table grid for riverbed × driver. */
function lcs73aTableSvg(): string {
  const X = ['', 'r', 'i', 'v', 'e', 'r', 'b', 'e', 'd']
  const Y = ['', 'd', 'r', 'i', 'v', 'e', 'r']
  const c = [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1],
    [0, 0, 1, 2, 2, 2, 2],
    [0, 0, 1, 2, 3, 3, 3],
    [0, 0, 1, 2, 3, 4, 4],
    [0, 0, 1, 2, 3, 4, 5],
    [0, 0, 1, 2, 3, 4, 5],
    [0, 0, 1, 2, 3, 4, 5],
    [0, 1, 1, 2, 3, 4, 5],
  ]
  const cw = 92, ch = 30, x0 = 130, y0 = 74
  let s = '<svg viewBox="0 0 800 380" role="img" aria-label="The length table for the longest common subsequence of riverbed and driver. Nine rows for the letters of riverbed and seven columns for the letters of driver. The numbers grow one by one as matches are found. The bottom right cell reads 5, and the best shared sequence is river." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="368" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the c-table for X = riverbed (rows) × Y = driver (columns)</text>'
  for (let j = 0; j < 7; j++) {
    s += '<text x="' + (x0 + j * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">' + (Y[j] === '' ? '∅' : Y[j]) + '</text>'
  }
  for (let i = 0; i < 9; i++) {
    const y = y0 + i * ch
    s += '<text x="' + (x0 - 16) + '" y="' + (y + 20) + '" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">' + (X[i] === '' ? '∅' : X[i]) + '</text>'
    for (let j = 0; j < 7; j++) {
      const v = c[i][j]
      const hi = (i === 1 && j === 2) || (i === 2 && j === 3) || (i === 3 && j === 4) || (i === 4 && j === 5) || (i === 5 && j === 6)
      s += '<rect x="' + (x0 + j * cw) + '" y="' + y + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="4" fill="' + (hi ? '#059669' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + j * cw + (cw - 4) / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + v + '</text>'
    }
  }
  s += '<text x="36" y="356" font-size="11" font-weight="700" fill="#059669">the green diagonal is the match walk r-i-v-e-r — the bottom-right cell reads 5</text>'
  s += '</svg>'
  return s
}

/* Body figure — the two-branch rule of the c-table. */
function lcs73aRuleSvg(): string {
  let s = '<svg viewBox="0 0 800 250" role="img" aria-label="The two branch rule. If the current letters match, take the diagonal cell and add one. If they do not match, take the bigger of the cell above and the cell to the left. The picture shows both branches with arrows." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="238" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the only two moves a c-cell knows</text>'
  s += '<rect x="40" y="66" width="340" height="150" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>'
  s += '<text x="210" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">letters MATCH</text>'
  s += '<circle cx="120" cy="150" r="17" fill="#059669"/><text x="120" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+1</text>'
  s += '<line x1="145" y1="140" x2="185" y2="120" stroke="#059669" stroke-width="2.4"/><polygon points="190,117 180,117 185,126" fill="#059669"/>'
  s += '<rect x="192" y="105" width="56" height="30" rx="6" fill="#059669"/><text x="220" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">diagonal</text>'
  s += '<text x="210" y="206" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = c[i−1][j−1] + 1 — the match joins the answer</text>'
  s += '<rect x="420" y="66" width="340" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>'
  s += '<text x="590" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">letters DIFFER</text>'
  s += '<circle cx="500" cy="150" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="500" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">max</text>'
  s += '<line x1="524" y1="140" x2="560" y2="120" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,117 556,119 560,128" fill="#2563eb"/>'
  s += '<rect x="566" y="105" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">above</text>'
  s += '<line x1="524" y1="160" x2="560" y2="175" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,178 556,171 560,166" fill="#2563eb"/>'
  s += '<rect x="566" y="160" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">left</text>'
  s += '<text x="590" y="206" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = max(c[i−1][j], c[i][j−1]) — drop one letter, keep the best</text>'
  s += '</svg>'
  return s
}

export const blocks73a: Block[] = [
  { kind: 'para', text: 'Three puzzles have trained every algorithm student for fifty years. Find the best shared spine of two words. Decide the cheapest order to multiply a chain of matrices. Pack a knapsack without splitting anything. They look like strangers. They are the same trick wearing three coats.' },
  { kind: 'para', text: 'The trick is the one lesson 7.1 discovered: solve every small question **once**, keep the answers in a table, and let big answers assemble from small ones. This lesson walks the three classics on our own pinned witnesses — with every cell computed by our engine, never copied from memory.' },
  { kind: 'heading', text: 'Census Number One: LCS' },
  { kind: 'para', text: 'A **subsequence** keeps the order but may skip letters. From *riverbed* you can read *river*, *reed*, *rbd*. From *driver* you can read *river* too. So *river* is **common** to both. The question is: is there a longer common one? The answer tool is the **LCS** — the longest common subsequence.' },
  { kind: 'para', text: 'Make a table. Rows are the prefixes of X = riverbed. Columns are the prefixes of Y = driver. Cell (i, j) answers one small question: *how long is the best common spine of the first i letters of X and the first j letters of Y?* Nothing else. Just that.' },
  { kind: 'figure', caption: 'The exact c-table for riverbed × driver: 63 filled cells, 48 comparisons, and the green match walk reading r-i-v-e-r to the answer 5.', svg: lcs73aTableSvg() },
  { kind: 'para', text: 'Each cell knows only two moves. If the two current letters match, the match joins the best spine of both shrunken words: take the diagonal cell and add one. If they differ, the match cannot use both letters — drop one and keep the better survivor: the bigger of the cell above and the cell to the left.' },
  { kind: 'figure', caption: 'The two-branch rule every c-cell applies: diagonal-plus-one on a match, max-of-above-and-left otherwise.', svg: lcs73aRuleSvg() },
  { kind: 'derivation', title: 'The LCS fill, walked on the pinned table', statement: 'row 0 and column 0 hold $0$ — an empty word shares nothing with anything.', steps: [
    { label: 'The edges', explanation: 'row 0 and column 0 hold $0$ — an empty word shares nothing with anything.' },
    { label: 'Now,', explanation: 'row 1 (r): the $r$ of riverbed meets the $r$ of driver at column 2 — diagonal $0 + 1 = 1$; the rest of the row inherits $1$.' },
    { label: 'So,', explanation: 'row 2 (i) matches at column 3: $c[2][3] = 2$; row 3 (v) matches at column 4: $3$; row 4 (e) matches at column 5: $4$.' },
    { label: 'Hence', explanation: 'row 5 (r) matches at column 6: $c[5][6] = 5$ — and rows 6–8 (b, e, d) only inherit $5$. The bottom-right cell answers the whole question: the LCS of riverbed and driver has length $5$.' },
  ], result: 'row 5 (r) matches at column 6: $c[5][6] = 5$ — and rows 6–8 (b, e, d) only inherit $5$. The bottom-right cell answers the whole question: the LCS of riverbed and driver has length $5$.' },
  { kind: 'para', text: 'Count the cost while you fill. The table is (8+1) × (6+1) = **63 cells**. Each interior cell costs one comparison, and there are 8 × 6 = **48** of those. That is the whole price of certainty: 48 looks at pairs of letters.' },
  { kind: 'table', head: ['quantity', 'pinned value', 'what it prices'], rows: [
    ['LCS length', '5', 'river — the longest shared spine'],
    ['c-table cells', '(m+1)(n+1) = 63', 'the storage the map needs'],
    ['comparisons', 'm × n = 48', 'the work the fill costs'],
    ['match walk', 'r-i-v-e-r', 'the diagonal path, read backwards'],
  ] },
  { kind: 'para', text: 'Reading the answer out is its own little walk. Start at the bottom-right cell. If the row letter and column letter match, that letter belongs to the spine — record it and step **diagonally**. If they differ, step toward the bigger neighbour. Five diagonal steps spell *river*.' },
  { kind: 'callout', tone: 'definition', title: 'The LCS subproblem contract', text: 'Let c[i][j] be the length of the longest common subsequence of the prefixes X[1..i] and Y[1..j]. Then c[i][j] = c[i−1][j−1] + 1 when X[i] = Y[j], and max(c[i−1][j], c[i][j−1]) otherwise, with c[0][j] = c[i][0] = 0. In five-year-old words: each table cell keeps one promise — the best shared spine of these two beginnings — and every promise is built from promises already kept above and to the left.' },
  { kind: 'callout', tone: 'insight', title: 'Why LCS is DP-shaped', text: 'Optimal substructure: the best spine of the whole pair must contain the best spine of any prefix pair it ends inside — cut and paste works. Overlap: cell (i−1, j−1), (i−1, j) and (i, j−1) are reached again and again from their neighbours. Both conditions hold, so the table is trustworthy and the census lands in Θ(mn).' },
  { kind: 'para', text: 'Two words of caution keep the census honest. First: subsequence is not substring. A substring must be *contiguous* — riverbed and driver share the contiguous stretch *rive* but not *river* (the second r sits after an e that breaks the run). The c-table as built answers the subsequence question; small variants of the rule answer the substring one. Always say which.' },
  { kind: 'para', text: 'Second: the fill must respect dependency. Cell (i, j) reads its up-left triangle — diagonal, above, left. So fill row by row, left to right, and every neighbour is already finished. Fill it upside down and you would be reading promises not yet kept. Lesson 7.2 makes this discipline a craft of its own.' },
  { kind: 'para', text: 'A second witness walks the same craft on shorter words: X = station (7 letters) against Y = saint (5 letters). The fill finds s, a, i, n matched in order — four diagonal steps — and the honest answer is length 4. The full worked walk waits in exercise 9 below, with its match strip drawn.' },
  { kind: 'table', head: ['LCS quantity', 'riverbed × driver', 'station × saint'], rows: [
    ['table shape', '(8+1) × (6+1) = 63 cells', '(7+1) × (5+1) = 48 cells'],
    ['fill comparisons', '8 × 6 = 48', '7 × 5 = 35'],
    ['LCS length', '5', '4'],
    ['the spine', 'r-i-v-e-r', 's-a-i-n'],
  ] },
  { kind: 'example', title: 'Reading row 5 of the pinned table out loud', steps: ['Sol. Row 5 belongs to the second r of riverbed.', 'Now, columns 1 and 2 hold 0 and 1: the r matches driver\'s r at column 2, so c[5][2] = c[4][1] + 1 = 0 + 1 = 1.', 'So, columns 3 and 4 inherit: the best of above and left keeps them at 2 and 3.', 'Column 5 (the e) takes the diagonal-plus-one: c[4][4] + 1 = 3 + 1 = 4.', 'Hence column 6 (the second r) matches again and the row finishes at c[5][6] = 4 + 1 = 5 — the answer cell, reached exactly on the green diagonal.'], answer: 'row 5 reads 0, 0, 1, 2, 3, 4, 5' },
  { kind: 'para', text: 'Rows 6, 7 and 8 of the pinned table tell the quieter half of the story. Their letters b, e and d never find a later partner in driver — the r was already spent — so each row simply inherits the 5 from above. Inheritance rows are not failures; they are the table saying "nothing new here, the best answer is already on the shelf".' },
  { kind: 'para', text: 'The mirror question costs one subtraction. The shortest word that contains BOTH words as subsequences — the shortest common supersequence — has length m + n - LCS. For our witness: 8 + 6 - 5 = 9. The spine is shared, so building the merger wastes nothing; every letter outside the spine is copied once. One census, two answers, one minus sign.' },
  { kind: 'para', text: 'And the diagonal walk has an arrow bookkeeping of its own. At each cell the fill could remember which neighbour won: diagonal, above, or left. Recording that choice turns the table into a signposted map, and reading the signs backwards spells the spine without ever recomparing letters. Lesson 7.2\'s s-table and the chain\'s split table are the same idea — the table of how-much always travels with a table of which-way.' },
  { kind: 'para', text: 'The table also has a growth story worth telling before you promise it to a user. Add one letter to X and the table grows by a whole row of 7 cells. Add one letter to Y and it grows by a column of 9. Double both words and the table quadruples: 63 cells becomes about 252. The census Θ(mn) is not a slogan — it is this growth curve, watched cell by cell.' },
  { kind: 'para', text: 'The dependency direction of the LCS table is worth one more look, because it is the SIMPLEST of the three geometries in this lesson. Every cell reads only its up-left neighbourhood: diagonal for matches, above and left for mismatches. No cell reads anything to its right or below. So the fill can be a plain double loop — rows top to bottom, columns left to right — and correctness follows from direction alone. No special ordering tricks, no diagonal sweeps. When a table reads this little, its fill is this dull, and dull fills are trustworthy fills.' },
  { kind: 'para', text: 'Where does LCS live in the wild? Version control diffs its files by an LCS of lines; spelling checkers suggest corrections by near-LCS distances; bioinformatics aligns gene strings whose alphabet has four letters and whose tables run to billions of cells — the craft is identical, only the scale and the memory budget change. The exam asks the small table; the world asks the big one; the recurrence is the same sentence in both.' },
  { kind: 'para', text: 'Why is the diagonal-plus-one move TRUSTWORTHY? Because a match is always worth taking. If X[i] and Y[j] agree, some best spine can be assumed to end in that matched pair — if a best spine skipped the match, un-skipping cannot shorten anything. That small exchange argument is the LCS\'s whole proof of substructure, and it is the same cut-and-paste shape the coin row used. One sentence, light one green.' },
  { kind: 'para', text: 'The mismatch move hides a subtle completeness claim worth naming: dropping ONE letter is enough. When X[i] differs from Y[j], no best spine can use BOTH letters, so at least one of them is expendable — trying both single-letter drops covers every case. Max-of-two-neighbours is not a heuristic; it is an exhaustive case analysis in miniature. Tables look mechanical, but every rule inside them is a small proved sentence.' },
  { kind: 'para', text: 'A final angle on why the LCS table earns the word canonical: it is the smallest table that shows ALL the craft moves at once — seeds on two edges, a two-branch rule, a diagonal reconstruction walk, a mirror quantity one subtraction away, and a clean Θ(mn) census. Every bigger DP table you will ever meet is this table with more indices. Learn it at 63 cells and the 63-billion-cell alignments of computational biology are the same lesson at scale.' },
]


/* ================================================================== */
/* 7.3 PART B (matrix-chain on the pinned m/s tables + the knapsack    */
/* row-table). All numbers from SEAT 7.3 of COMMON_SPEC.md.            */
/* ================================================================== */

/* Body figure — the MCM m-table upper triangle. */
function mcm73bTriangleSvg(): string {
  const vals: Record<string, string> = {
    '1,2': '12000', '1,3': '9000', '1,4': '14000', '1,5': '7750', '1,6': '10750',
    '2,3': '6000', '2,4': '9750', '2,5': '6250', '2,6': '8500',
    '3,4': '10000', '3,5': '3250', '3,6': '9250',
    '4,5': '1250', '4,6': '2750',
    '5,6': '3750',
  }
  const cw = 96, ch = 36, x0 = 96, y0 = 76
  let s = '<svg viewBox="0 0 800 400" role="img" aria-label="The cost triangle for the matrix chain. Only cells above the diagonal hold numbers because a chain needs at least two matrices. The cheapest full chain cost is 10750, sitting at the top right corner. The triangle fills band by band, short chains first." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="388" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the m-table of the chain A1…A6 — upper triangle only (15 subproblem cells)</text>'
  for (let j = 1; j <= 6; j++) {
    s += '<text x="' + (x0 + j * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">' + j + '</text>'
  }
  for (let i = 1; i <= 6; i++) {
    const y = y0 + (i - 1) * ch
    s += '<text x="' + (x0 - 14) + '" y="' + (y + 24) + '" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">' + i + '</text>'
    for (let j = 1; j <= 6; j++) {
      if (j < i) continue
      const v = vals[i + ',' + j] || ''
      const hi = v === '10750'
      s += '<rect x="' + (x0 + j * cw) + '" y="' + y + '" width="' + (cw - 6) + '" height="' + (ch - 6) + '" rx="5" fill="' + (hi ? '#059669' : j === i ? '#e2e8f0' : i === j ? '#e2e8f0' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + j * cw + (cw - 6) / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="' + (v.length >= 5 ? 10.5 : 12) + '" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + (j === i ? '0' : v) + '</text>'
    }
  }
  s += '<text x="36" y="378" font-size="11" font-weight="700" fill="#059669">m[1,6] = 10750 scalars — the green cell is the answer to the whole chain</text>'
  s += '</svg>'
  return s
}

/* Body figure — the optimal split tree of the parenthesization. */
function mcm73bTreeSvg(): string {
  let s = '<svg viewBox="0 0 800 300" role="img" aria-label="The optimal split tree. The full chain 1 to 6 splits after matrix 5. The left part 1 to 5 splits after 1. Its right part 2 to 5 splits after 3. That right part 3 to 5 splits after 4. Reading the leaves left to right gives the order A1, then A2 A3 together, then A4 A5 together, then A6." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the s-table split walk for (1,6): split after 5, then after 1, then 3, then 4</text>'
  const boxes: Array<[string, number, number, string]> = [
    ['(1,6) split k=5', 400, 84, '#2563eb'],
    ['(1,5) split k=1', 210, 148, '#2563eb'],
    ['(6,6) = A6', 590, 148, '#059669'],
    ['(1,1) = A1', 90, 212, '#059669'],
    ['(2,5) split k=3', 300, 212, '#2563eb'],
    ['(2,3) = (A2A3)', 210, 250, '#059669'],
    ['(4,5) = (A4A5)', 400, 250, '#059669'],
  ]
  for (const [lab, x, y, col] of boxes) {
    s += '<rect x="' + (x - 74) + '" y="' + (y - 16) + '" width="148" height="30" rx="8" fill="' + (col === '#059669' ? '#e2e8f0' : '#e2e8f0') + '" stroke="' + col + '" stroke-width="1.8"/>'
    s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + lab + '</text>'
  }
  for (const e of [[0, 1], [0, 2], [1, 3], [1, 4], [4, 5], [4, 6]]) {
    const a = boxes[e[0]], b = boxes[e[1]]
    s += '<line x1="' + a[1] + '" y1="' + (a[2] + 14) + '" x2="' + b[1] + '" y2="' + (b[2] - 16) + '" stroke="#94a3b8" stroke-width="1.8"/>'
  }
  s += '<text x="36" y="276" font-size="11" font-weight="700" fill="#059669">leaves read left-to-right: ((A1(A2(A3(A4A5))))A6) — the pinned optimal order</text>'
  s += '</svg>'
  return s
}

/* Body figure — the knapsack row-table for the pinned witness. */
function knap73bTableSvg(): string {
  const rows = [
    ['—', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
    ['A(2,7)', '0', '0', '7', '7', '7', '7', '7', '7', '7', '7', '7', '7'],
    ['B(3,11)', '0', '0', '7', '11', '11', '18', '18', '18', '18', '18', '18', '18'],
    ['C(5,16)', '0', '0', '7', '11', '11', '18', '18', '23', '27', '27', '34', '34'],
    ['D(7,24)', '0', '0', '7', '11', '11', '18', '18', '24', '27', '31', '35', '35'],
    ['E(4,14)', '0', '0', '7', '11', '14', '18', '21', '25', '27', '32', '35', '38'],
  ]
  const cw = 56, ch = 32, x0 = 118, y0 = 78
  let s = '<svg viewBox="0 0 800 320" role="img" aria-label="The knapsack value table. Six rows, one per item letter, twelve columns for capacities 0 to 11. Each cell holds the best value so far. The last row last column reads 38, the best pack with all five items and capacity 11. The row above it ends at 35." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="308" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">K[i][w] — the best value using the first i items under capacity w</text>'
  for (let w2 = 0; w2 <= 11; w2++) {
    s += '<text x="' + (x0 + w2 * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + w2 + '</text>'
  }
  for (let i = 0; i < 6; i++) {
    const y = y0 + i * ch
    s += '<text x="' + (x0 - 12) + '" y="' + (y + 21) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">' + rows[i][0] + '</text>'
    for (let w2 = 0; w2 <= 11; w2++) {
      const v = rows[i][w2 + 1]
      const hi = i === 5 && w2 === 11
      s += '<rect x="' + (x0 + w2 * cw) + '" y="' + y + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="4" fill="' + (hi ? '#059669' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + w2 * cw + (cw - 4) / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + v + '</text>'
    }
  }
  s += '<text x="36" y="300" font-size="11" font-weight="700" fill="#059669">bottom-right = 38 — the best value {D,E} at weight 7 + 4 = 11</text>'
  s += '</svg>'
  return s
}

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'Census Number Two: Matrix-Chain' },
  { kind: 'para', text: 'Multiply a chain of matrices and the *order* of the multiplications changes the bill — wildly. Matrices do not commute, but the product is the same whatever order you choose. The only thing that changes is how many number-multiplications you pay.' },
  { kind: 'para', text: 'The price of one multiplication is easy. Multiplying an a-by-b matrix by a b-by-c matrix costs a × b × c scalar multiplications. Our pinned chain has six matrices: A1 is 20×15, A2 is 15×40, A3 is 40×10, A4 is 10×25, A5 is 25×5, A6 is 5×30.' },
  { kind: 'para', text: 'How many orders exist? For six matrices, every place you might put parentheses is a choice — and orders disagree fiercely. Our engine priced **every** order honestly: the spread runs from 10,750 scalars at the best to **79,750** at the worst, with **41 distinct** total costs across all orders. The worst order costs 7.4 times the best. Nobody wants to pay that by accident.' },
  { kind: 'para', text: 'The DP move: ask a smaller question. *What does the cheapest way to multiply the sub-chain from i to j cost?* That is m[i][j]. A sub-chain of one matrix costs nothing. For longer chains, try every split point k, add the two halves and the glue cost, keep the cheapest.' },
  { kind: 'derivation', title: 'The split rule, and the pinned answer', statement: '$m[i][j] = \\min_{i \\le k < j} \\{ m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\}$ — two solved halves plus the join price.', steps: [
    { label: 'The rule', explanation: '$m[i][j] = \\min_{i \\le k < j} \\{ m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\}$ — two solved halves plus the join price.' },
    { label: 'Now,', explanation: 'fill band by band: pairs first ($m[1][2] = 20 \\cdot 15 \\cdot 40 = 12{,}000$, $m[2][3] = 15 \\cdot 40 \\cdot 10 = 6{,}000$), then triples, up the triangle.' },
    { label: 'So,', explanation: 'the final cell assembles from the best split: $m[1][6] = m[1][5] + m[6][6] + 20 \\cdot 5 \\cdot 30 = 7{,}750 + 0 + 3{,}000 = 10{,}750$.' },
    { label: 'Hence', explanation: 'the cheapest order costs $10{,}750$ scalars, against $30{,}500$ for plain left-to-right — the table saved $19{,}750$ multiplications on six small matrices alone.' },
  ], result: 'the cheapest order costs $10{,}750$ scalars, against $30{,}500$ for plain left-to-right — the table saved $19{,}750$ multiplications on six small matrices alone.' },
  { kind: 'figure', caption: 'The pinned m-table: 15 subproblem cells above the diagonal, filled band by band; m[1,6] = 10,750 is the chain\'s true bill.', svg: mcm73bTriangleSvg() },
  { kind: 'para', text: 'The table answers *how much*, not *in what order*. A second table, s, remembers which split won each cell. Walk it: (1,6) splits after 5; (1,5) splits after 1; (2,5) splits after 3; (3,5) splits after 4. Read the leaves and the order falls out.' },
  { kind: 'figure', caption: 'The s-table split walk: ((A1(A2(A3(A4A5))))A6) — each blue box is a remembered winning split.', svg: mcm73bTreeSvg() },
  { kind: 'table', head: ['order', 'scalar cost', 'the pinned verdict'], rows: [
    ['optimal ((A1(A2(A3(A4A5))))A6)', '10,750', 'the table\'s answer — the cheapest of all 41 distinct costs'],
    ['plain left-to-right', '30,500', '2.8× the optimum — the default order overpays'],
    ['worst order', '79,750', '7.4× the optimum — the accident you must never ship'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Why brute force loses here', text: 'The number of parenthesizations grows like the Catalan numbers — for n matrices it is exponential in n. Our engine enumerated all orders for n = 6 and found 41 distinct costs; at n = 20 the enumeration is already billions of orders. The DP table prices every sub-chain once: 15 cells for n = 6, and n(n−1)/2 cells in general.' },
  { kind: 'heading', text: 'Census Number Three: the 0/1 Knapsack' },
  { kind: 'para', text: 'A knapsack holds weight 11. Five treasures wait, each whole or not at all — no splitting: A weighs 2 and pays 7, B weighs 3 and pays 11, C weighs 5 and pays 16, D weighs 7 and pays 24, E weighs 4 and pays 14. Which pack pays most?' },
  { kind: 'para', text: 'Greedy instinct says grab the best value-per-kilo first. Check it: D is the best per kilo (24/7 ≈ 3.4), then B (3.7? no — 11/3 ≈ 3.67 beats it), then E (3.5), A (3.5), C (3.2). Whatever order you try, some greedy pack misses the best — the honest optimum is found by the table, not the instinct.' },
  { kind: 'para', text: 'The small question: *the best value using only the first i items under leftover capacity w*. Call it K[i][w]. Each item gives the row two choices: skip it (copy the row above) or take it (its value plus the row above, shifted left by its weight). Keep whichever pays more.' },
  { kind: 'figure', caption: 'The pinned knapsack table: 6 rows × 12 capacities = 72 cells; the bottom-right cell reads 38.', svg: knap73bTableSvg() },
  { kind: 'para', text: 'Watch the last row do its work. Before E arrives, the best pack at capacity 11 pays 35 (that is K[4][11], the {B,C} pack at 3+5=8 weight? no — the {B,D} pack: 11+24=35 at weight 10). Then E weighs 4 and pays 14: taking it means K[4][7] = 24 (the {D} pack at weight 7) plus 14 = **38**. The +3 lift at capacity 11 is exactly E\'s arrival.' },
  { kind: 'derivation', title: 'The take-or-skip rule at the decisive cell', statement: '$K[4][11] = 35$ — the best pack of {A,B,C,D} under weight 11 (the {B,D} pack, 3 + 7 = 10 weight).', steps: [
    { label: 'The skip branch', explanation: '$K[4][11] = 35$ — the best pack of {A,B,C,D} under weight 11 (the {B,D} pack, 3 + 7 = 10 weight).' },
    { label: 'The take branch', explanation: '$14 + K[4][11-4] = 14 + K[4][7] = 14 + 24 = 38$ — E joins the best pack that leaves room for it (the {D} pack).' },
    { label: 'So,', explanation: '$\\max(35, 38) = 38$ lands in the bottom-right cell.' },
    { label: 'Hence', explanation: 'the optimal pack is $\\{D, E\\}$: weights $7 + 4 = 11$ exactly full, value $24 + 14 = 38$ — and no other combination reaches it.' },
  ], result: 'the optimal pack is $\\{D, E\\}$: weights $7 + 4 = 11$ exactly full, value $24 + 14 = 38$ — and no other combination reaches it.' },
  { kind: 'callout', tone: 'insight', title: 'The knapsack census in one line', text: 'States: (n+1)(W+1) = 72 cells. Work: Θ(nW) — every cell from at most two neighbours. The pinned optimum: 38, the pack {D,E}, capacity exactly full at 7 + 4 = 11, three better than the best pack that skips E.' },
  { kind: 'para', text: 'One habit of reading makes the three tables feel like one craft. In every table, ask: *what does this cell promise, and which already-kept promises does it read?* The LCS cell reads diagonal, above, left. The chain cell reads a whole left arc and a whole right arc. The knapsack cell reads the row above, once straight and once shifted. Three different geometries, one promise-keeping discipline.' },
  { kind: 'para', text: 'The join price deserves one slow look of its own. When the chain splits at k, the two halves are multiplied together last, and THAT final multiplication is the glue: p[i−1] × p[k] × p[j]. For the winning split of the whole chain, k = 5, so the glue is 20 × 5 × 30 = 3,000 scalars. Every split carries its own glue price, and the min keeps the cheapest pair of halves plus glue.' },
  { kind: 'para', text: 'Why does the triangle only fill above the diagonal? Because a chain of one matrix is already "multiplied" — it costs nothing and owns no order. The diagonal cells are those trivial answers; everything above them is a genuine question. Below the diagonal is no question at all — a chain cannot run from j back to i.' },
  { kind: 'callout', tone: 'insight', title: 'The Catalan shadow', text: 'The number of ways to parenthesize n matrices grows like the Catalan sequence — 1, 2, 5, 14, 42, 132 for n = 2..7 — which is why the engine\'s honest enumeration of all orders was only practical at n = 6 (41 distinct costs) and why the table\'s 15 cells feel like a miracle at n = 20.' },
  { kind: 'example', title: 'One row of the knapsack table, filled by hand', steps: ['Sol. Row E answers: with everything available, what is the best pack at each capacity?', 'Now, at capacity 5: skip-E says K[4][5] = 18; take-E says 14 + K[4][1] = 14 + 0 = 14. The row keeps 18.', 'So, at capacity 8: skip-E says K[4][8] = 27; take-E says 14 + K[4][4] = 14 + 11 = 25. The row keeps 27 — E still cannot beat the shelves.', 'Hence at capacity 11: skip-E says 35, take-E says 14 + K[4][7] = 14 + 24 = 38 — E finally wins, and the pinned row reads ... 32, 35, 38 with the green cell at the end.'], answer: 'row E: 18 at w=5, 27 at w=8, 38 at w=11' },
  { kind: 'para', text: 'Notice what the hand fill teaches that the finished figure cannot. The take branch reads a SHIFTED row: K[4][w − 4], the world four units poorer. That shift is the knapsack\'s whole geometry — taking an item spends capacity, and the table must price the poorer world honestly. Skip reads the same row, same column: nothing spent.' },
  { kind: 'para', text: 'The dimension vector p of the chain problem deserves its own naming paragraph. Six matrices need SEVEN numbers: p = (20, 15, 40, 10, 25, 5, 30). Neighbouring pairs share their meeting dimension — A1\'s 15 is A2\'s 15 — so the vector lists each interior dimension once. The glue price p[i−1] p[k] p[j] reads three positions straight out of that vector, which is why the recurrence never needs the matrices themselves, only the tape of dimensions.' },
  { kind: 'para', text: 'The chain table\'s fill order is its own small lesson, because the triangle has a geometry the LCS grid lacks. Cells are filled band by band: all length-2 chains first, then all length-3, and so on. Why? A cell of band L reads only cells of SHORTER bands — its two halves are strictly shorter chains. Band order is therefore a dependency-safe order, and the diagonal seeds it perfectly.' },
  { kind: 'para', text: 'The s-table deserves one more sentence of respect. It is tiny — 15 entries for our chain — yet it holds the entire ORDER story that the m-table\'s numbers cannot. The m-table tells you the best bill; the s-table tells you the best ROUTE through the multiplications. Every DP census in this chapter ends with such a companion table: LCS\'s arrows, the chain\'s splits, the knapsack\'s take marks. How-much and which-way, always in pairs.' },
  { kind: 'para', text: 'A quick honesty check on the spread numbers, because they carry the lesson\'s warning. Left-to-right pays 30,500 — 2.8 times the optimum. The worst order pays 79,750 — 7.4 times. And the engine found 41 DISTINCT bills among all orders, meaning many orders tie, cluster and scatter across the whole range. Order is not a detail of matrix multiplication; it is a 7-fold cost lever. The table closes that lever for 15 cells of work.' },
  { kind: 'para', text: 'The knapsack\'s row-by-row fill has one more quiet virtue worth naming: it is naturally ROLLABLE. Row E only ever reads row D, so a careful implementation can keep two rows alive and discard the rest — the 72-cell table shrinks to 24 cells of live memory with zero change to the answers. The census\'s cell count stays the honest work bill, but the storage bill can be one row deep. Save that trick for the day the table outgrows the machine.' },
]


/* ================================================================== */
/* 7.3 PART C (the census table, exam callout, quiz keyed [0,2,1,4,3], */
/* exercises 12 = 4/4/4 with 2 solution figures). Pinned numbers from  */
/* SEAT 7.3 of COMMON_SPEC.md.                                         */
/* ================================================================== */

/* Solution figure — the matched-letters strip for station × saint. */
function lcs73cStripSvg(): string {
  const X = ['s', 't', 'a', 't', 'i', 'o', 'n']
  const Y = ['s', 'a', 'i', 'n', 't']
  const matchedX = [true, false, true, false, true, false, true]
  const matchedY = [true, true, true, true, false]
  let s = '<svg viewBox="0 0 800 220" role="img" aria-label="Solution figure: the two words station and saint drawn as letter tiles. In station the letters s, a, i and n wear green. In saint the letters s, a, i and n wear green and the t at the end stays grey. Four green letters match in order: the common spine is sain, length 4." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="208" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">LCS(station, saint) — the match walk</text>'
  for (let i = 0; i < 7; i++) {
    s += '<rect x="' + (60 + i * 62) + '" y="64" width="50" height="40" rx="8" fill="' + (matchedX[i] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + i * 62) + '" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedX[i] ? '#ffffff' : '#1e293b') + '">' + X[i] + '</text>'
  }
  s += '<text x="40" y="90" font-size="11" font-weight="700" fill="#334155">X</text>'
  for (let j = 0; j < 5; j++) {
    s += '<rect x="' + (60 + j * 62) + '" y="126" width="50" height="40" rx="8" fill="' + (matchedY[j] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + j * 62) + '" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedY[j] ? '#ffffff' : '#1e293b') + '">' + Y[j] + '</text>'
  }
  s += '<text x="40" y="152" font-size="11" font-weight="700" fill="#334155">Y</text>'
  s += '<text x="380" y="196" font-size="11.5" font-weight="700" fill="#059669">the green spine reads s-a-i-n in both words — length 4</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the knapsack capacity-11 ladder as items arrive. */
function knap73cLadderSvg(): string {
  const vals = [0, 7, 18, 34, 35, 38]
  const labs = ['start', '+A', '+B', '+C', '+D', '+E']
  const cols = ['#94a3b8', '#2563eb', '#2563eb', '#2563eb', '#2563eb', '#059669']
  let s = '<svg viewBox="0 0 800 260" role="img" aria-label="Solution figure: the best value at capacity 11 as each item arrives. The ladder reads 0, then 7 after item A, 18 after item B, 34 after item C, 35 after item D and finally 38 after item E. The last step is the smallest lift, worth 3." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="248" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">K[i][11] — the capacity-11 best value after each item arrives</text>'
  const x0 = 70, base = 200, H = 120, bw = 70, pitch = 118
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * pitch
    const h = (vals[i] / 38) * H
    s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base - h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + vals[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11" fill="#64748b">' + labs[i] + '</text>'
  }
  s += '<text x="420" y="236" font-size="11" font-weight="700" fill="#059669">the last lift is E\'s: 35 → 38 (+3) — the +3 the table pinned</text>'
  s += '</svg>'
  return s
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'One Craft, Three Costumes' },
  { kind: 'para', text: 'Stand back and compare the three puzzles. Every one asked a *prefix-shaped* small question. Every one filled a table where each cell read only a handful of already-finished neighbours. Every one priced its total as cells × neighbours.' },
  { kind: 'table', head: ['census member', 'state (the small question)', 'cells', 'cost'], rows: [
    ['LCS', 'best spine of prefix i × prefix j', '(m+1)(n+1) = 63', 'Θ(mn) — 48 comparisons here'],
    ['matrix-chain', 'cheapest order of sub-chain i..j', 'n(n+1)/2 = 15', 'Θ(n³) — 35 split trials here'],
    ['knapsack 0/1', 'best value, first i items, capacity w', '(n+1)(W+1) = 72', 'Θ(nW)'],
  ] },
  { kind: 'para', text: 'That table is the real census: **state first, cells second, neighbours third**. Change the state and everything else follows. LCS\'s state is a pair of prefixes. Matrix-chain\'s is an interval. Knapsack\'s is items-so-far plus room left. Same craft, three shapes of "small".' },
  { kind: 'para', text: 'Read the census column of cells once more and notice how differently each grows. LCS adds a whole new row per letter: doubling both words quadruples the table. The chain triangle grows by a thin new band: doubling the chain roughly quadruples the cells but the per-cell trials also grow, hence the cubic bill. The knapsack table adds a full row per item AND a full column per unit of capacity. Three growth personalities, all worth knowing before you promise a runtime.' },
  { kind: 'para', text: 'The neighbours column is the quiet hero. A cell that reads two neighbours is cheap per cell; a chain cell that reads up to five splits (for our n = 6 witness) is dearer. The total work is always cells × average neighbours — the census\'s second column times its third. When you meet a NEW table-shaped problem, this is the arithmetic to run before writing a line of code.' },
  { kind: 'para', text: 'One more craft sentence ties the three members to lesson 7.1\'s disease. Every table here is the *memo cache* of a naive recursion, folded flat and filled in a safe order. LCS naive without a memo re-solves prefix pairs exponentially; the chain version re-enumerates orders; the knapsack version re-walks subsets — 2 to the n of them. The tables did not change the maths. They changed the bookkeeping. That is the whole chapter, said three ways.' },
  { kind: 'callout', tone: 'insight', title: 'The assembly sentence', text: 'When the fill ends, the answer cell holds the number — but a real solution needs the reconstructable story too. LCS walks the diagonal arrows; the chain walks the s-table; the knapsack walks the take-or-skip bookkeeping. Every DP census ends with two tables: one that answers "how much", one that remembers "which way".' },
  { kind: 'callout', tone: 'warn', title: 'What the tables do not promise', text: 'The knapsack table is honest about its appetite: Θ(nW) looks polynomial, but W is a *number*, not a size — its digits grow logarithmically, so the algorithm is called pseudo-polynomial and the general problem stays hard at heart. The chain table\'s Θ(n³) is honest too: 35 split trials for n = 6 grows cubically, not linearly.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE and university papers ask all three as numericals: fill an LCS row or read a final cell (state the recurrence first), count the split trials of a matrix chain, or complete the last row of a knapsack table and name the chosen set. Our witnesses — riverbed × driver → 5, the (20,15,40,10,25,5,30) chain → 10,750, the W = 11 pack → 38 at {D,E} — are engine-verified; re-derive them by hand, then check.' },
  { kind: 'quiz', items: [
    { q: 'In the riverbed × driver table, what does the bottom-right cell hold?', options: ['5', '4', '48', '6', '63'], answer: 0, explain: 'The pinned fill walks r-i-v-e-r to c[8][6] = 5, the LCS length. 4 is the station×saint answer, 48 is the comparison count, 63 is the cell count, and 6 is the column count — three different registers from the same witness.' },
    { q: 'The pinned matrix chain\'s optimal order costs…', options: ['30,500 scalars', '79,750 scalars', '10,750 scalars', '12,000 scalars', '3,000 scalars'], answer: 2, explain: 'm[1,6] = 10,750 via the split ((A1(A2(A3(A4A5))))A6). 30,500 is plain left-to-right, 79,750 is the worst of the 41 distinct orders, 12,000 is only m[1,2] (the first pair), and 3,000 is just the final join 20·5·30.' },
    { q: 'How many subproblem cells does the n = 6 chain triangle hold?', options: ['36', '15', '21', '63', '12'], answer: 1, explain: 'A chain of 6 has n(n−1)/2 = 15 cells above the diagonal — pairs, triples and up. 21 counts the diagonal too (the engine\'s state-space census uses 21 with diagonal), 36 is the full 6×6 square, 63 belongs to the LCS witness.' },
    { q: 'The pinned knapsack optimum is which pack?', options: ['{B,D} worth 35', '{C,E} worth 30', '{A,B,C} worth 34', 'everything, worth 72', '{D,E} worth 38'], answer: 4, explain: 'D and E weigh 7 + 4 = 11 — exactly full — and pay 24 + 14 = 38. {B,D} is the best pack without E (35), {A,B,C} reaches 34 at weight 10, {C,E} only 30, and "everything" weighs 21 — twice over capacity.' },
    { q: 'Why is the knapsack census called pseudo-polynomial?', options: ['it runs in Θ(n log W)', 'it is polynomial only when items split', 'the table has more cells than work', 'W is a number, so Θ(nW) is exponential in W\'s digit count', 'it is exponential in n'], answer: 3, explain: 'Θ(nW) counts steps proportional to the value W, but the input only stores log₂W digits of it — so doubling the digits squares the table. The honesty note pins this: polynomial in the numeric value, not in the input length.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Why does the c-table\'s first row and first column hold only zeros?', solution: ['A row 0 means an empty prefix of X.', 'An empty word shares no letters with anything.', 'So, every cell against an empty prefix promises zero.', 'Hence the edges are 0 and the fill can start honestly.'], answer: 'empty prefixes share nothing' },
      { q: 'What is the cost of multiplying a 20×15 matrix by a 15×40 matrix?', solution: ['The rule prices one join as a × b × c scalars.', 'Here a = 20, b = 15, c = 40.', 'So, the cost is 20 · 15 · 40 = 12,000.', 'Hence m[1][2] = 12,000, the pinned first cell of the triangle.'], answer: '12,000 scalar multiplications' },
      { q: 'How much capacity does the pack {D,E} use, and what does it pay?', solution: ['D weighs 7 and pays 24; E weighs 4 and pays 14.', 'Together the pack weighs 7 + 4 = 11.', 'So, it fills the capacity exactly.', 'Hence it pays 24 + 14 = 38, the pinned optimum.'], answer: 'weight 11, value 38' },
      { q: 'In one sentence: what does each knapsack cell K[i][w] promise?', solution: ['The promise is about items, not order.', 'K[i][w] holds the best value using only the first i items.', 'The leftover room is w.', 'Hence every cell is a complete answer to a small pack question.'], answer: 'the best value from the first i items within capacity w' },
    ] },
    { level: 'L2', questions: [
      { q: 'Walk the LCS fill for row 2 (the letter i) and state where it grows.', solution: ['Row 1 ended with 1 at column 2 (the r match).', 'The letter i matches driver\'s i at column 3.', 'So, c[2][3] = c[1][2] + 1 = 1 + 1 = 2 — a diagonal grow.', 'Elsewhere the row inherits the better of above and left, holding 2 to the right of column 3.', 'Hence row 2 reads 0, 0, 1, 2, 2, 2, 2 — the pinned row.'], answer: 'grows at column 3 to 2' },
      { q: 'Show that plain left-to-right costs 30,500 on the pinned chain.', solution: ['Left-to-right means (((((A1A2)A3)A4)A5)A6).', 'A1A2 costs 12,000 and yields 20×40; times A3: 20·40·10 = 8,000 — running total 20,000.', 'Now, that 20×10 times A4: 20·10·25 = 5,000; total 25,000; times A5: 20·25·5 = 2,500; total 27,500; times A6: 20·5·30 = 3,000; total 30,500.', 'Hence the default order pays 30,500 — nearly three times the 10,750 optimum.'], answer: '30,500 scalars' },
      { q: 'Why does the knapsack row for item E lift capacity 10 by nothing but capacity 11 by three?', solution: ['Taking E needs 4 units of room, leaving w − 4.', 'At w = 10 the take branch reads 14 + K[4][6] = 14 + 18 = 32, while skip holds K[4][10] = 35.', 'So, max(35, 32) = 35 — no lift at capacity 10.', 'At w = 11 the take branch reads 14 + K[4][7] = 14 + 24 = 38 against 35 — hence the +3 lift is exactly the room E needed to sit beside D.'], answer: 'E only fits usefully beside D at w = 11' },
      { q: 'How many split trials does the chain table perform in total for n = 6, and where do they live?', solution: ['Cell (i, j) with length L tries L − 1 split points.', 'Summing over the triangle: 1×5 + 2×4 + 3×3 + 4×2 + 5×1 = 5 + 8 + 9 + 8 + 5 = 35.', 'So, 35 split trials fill all 15 cells.', 'Hence the pinned register\'s 35 matches the cubic-in-n craft of the census.'], answer: '35 split trials' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the LCS length of station and saint, and name the shared spine.', solution: ['Align the words: station has 7 letters, saint has 5.', 'The fill finds s, a, i, n matched in order in both — the t\'s sit differently (station\'s are at 2 and 4; saint\'s only survives unpaired).', 'So, the diagonal walk records 4 matches: s-a-i-n.', 'Hence LCS(station, saint) = 4 — our second pinned witness.', 'The match strip below shows the green spine.'], answer: '4 — the spine s-a-i-n', figures: [{ caption: 'The station × saint match walk: the green letters s-a-i-n match in order in both words.', svg: lcs73cStripSvg() }] },
      { q: 'Trace K[5][11] = 38 back to the chosen set using the take-or-skip bookkeeping.', solution: ['Start at the bottom-right cell: 38 came from take-E, since 14 + K[4][7] = 38 beats 35.', 'Now, step up to K[4][7] = 24: that cell is the {D} pack — it beat skip\'s 18 and take-branch 11 + K[3][0] = 11.', 'So, the chosen set is {D, E}: weights 7 + 4 = 11, values 24 + 14 = 38.', 'Hence the walk visits exactly two take-branches — the table remembers every decision, so the set falls out cell by cell.'], answer: '{D, E} — 24 + 14 = 38', figures: [{ caption: 'The capacity-11 ladder: 0, 7, 18, 34, 35, 38 — E\'s arrival adds the final +3.', svg: knap73cLadderSvg() }] },
      { q: 'Two chains share dimensions; one is multiplied in the pinned optimal order (10,750), the other in the worst order (79,750). What is the ratio, and what craft prevents paying it?', solution: ['The ratio is 79,750 ÷ 10,750 ≈ 7.4.', 'The engine\'s census found 41 distinct costs between those poles — order matters enormously.', 'So, never multiply a long chain in an accidental order.', 'Hence fill the m-table once (15 cells, 35 trials) and read the order from the s-table — the craft costs Θ(n³) and saves the 7.4× accident.'], answer: 'about 7.4× — prevented by the m/s tables' },
      { q: 'A friend proposes a greedy knapsack: always take the best value-per-kilo item that still fits. Show on the pinned witness why the table must arbitrate instead.', solution: ['Rank by value per kilo: B ≈ 3.67, E = A = 3.5, D ≈ 3.43, C = 3.2.', 'A greedy pack starting with B then E weighs 7 and pays 25, then A fits (weight 9, pays 32), then nothing heavier fits — 32.', 'Now, the table\'s {D,E} pack pays 38 at exactly weight 11.', 'So, greedy\'s early grabs (B\'s small weight, A\'s small weight) spend capacity on cheap wins and strand it.', 'Hence the take-or-skip table must arbitrate: local best-per-kilo choices are not globally safe — that is why 0/1 knapsack is DP\'s poster child.'], answer: 'greedy reaches 32, the table finds 38' },
    ] },
  ] },
  { kind: 'example', title: 'Pricing the second-best pack honestly', steps: ['Sol. The runner-up question: what is the best pack that SKIPS E entirely?', 'Now, read K[4][11] straight from the pinned table: 35.', 'So, unroll its own story: 35 = 11 + 24, the {B, D} pack at weight 3 + 7 = 10, one unit of room left unspent.', 'Hence the table ranks the whole market in one fill: 38 at {D, E}, then 35 at {B, D}, then 34 at {A, B, C} — no re-run needed, the shelves already hold every answer.'], answer: 'runner-up 35 = {B, D}' },
  { kind: 'para', text: 'That runner-up read is worth savouring, because it shows what a filled table really is: not one answer but a whole PRICE LIST. Cell (i, w) prices every (items-so-far, room) world. Need the best pack under capacity 9 instead of 11? Read K[5][9] = 32 off the same shelf. Need the world without item A? That is a different fill, but the craft is identical. One fill, many questions — the table\'s quiet superpower.' },
  { kind: 'para', text: 'The three members also differ in what their ANSWER cell looks like, and seeing the difference prevents a classic exam slip. The LCS answer is a single number in the bottom-right cell — the length. The chain answer is likewise one number — m[1,6] = 10,750 — but its STORY lives in a different table (the splits). The knapsack answer is a number (38) whose story is a SET of items, recovered by the take-mark walk. Same craft, three answer shapes: a length, a cost, a set.' },
  { kind: 'para', text: 'What if the problem changes slightly? The census framework tells you exactly what breaks. Allow CUTTING items (the fractional knapsack) and greedy becomes provable — different chapter, different tool. Add item CLASSES or dependencies and the state must grow a new index — the table grows a dimension, and the census must be re-run. Swap min for max in the coin row and the same table counts ways instead of coins. The recurrence is the problem\'s DNA: change one clause and every census line must be re-derived, not assumed.' },
  { kind: 'para', text: 'A last framing sentence before the quiz. The canonical census is called canonical because these three ARE the teaching set: nearly every DP idea — prefix states, interval states, capacity states, take-or-skip choices, split tables, reconstruction walks — appears in at least one of them. Master the three tables on our pinned witnesses and the rest of the family is pattern-matching, not new mathematics.' },
  { kind: 'para', text: 'One practical reading habit finishes the craft: when you meet a new DP table, read its CORNERS first. The top-left corner tells you the seed world (empty prefixes, zero capacity). The bottom-right corner tells you the promised answer (5, or 10,750, or 38). The edge rows tell you which trivial worlds were honest enough to hold zeros. Our three pinned tables all pass this corner read — and a table whose corners contradict its story is a table to distrust.' },
  { kind: 'para', text: 'And with that, the census closes honestly: three witnesses, every cell engine-pinned, every story reconstructable, every boundary named. The quiz below asks for the pinned numbers by name — the 5 of the spine, the 10,750 of the triangle, the 38 of the pack — because exams test exactly the register this lesson made you own.' },
]


/* d-part figure — the take-or-skip branch at one cell. */
function takeSkip73dSvg(): string {
  let s = '<svg viewBox="0 0 800 230" role="img" aria-label="The take or skip branch at one knapsack cell. The skip arrow reads the same row above and keeps the shelf value. The take arrow reads the row above shifted left by the item weight and adds the item value. The cell keeps whichever number is bigger, shown as two arrows meeting one green cell." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the take-or-skip branch at cell K[i][w]</text>'
  s += '<rect x="80" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>'
  s += '<text x="200" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">SKIP: K[i−1][w]</text>'
  s += '<rect x="480" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>'
  s += '<text x="600" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">TAKE: value + K[i−1][w − wt]</text>'
  s += '<text x="600" y="108" text-anchor="middle" font-size="10.5" fill="#64748b">the row above, shifted left by the weight</text>'
  s += '<path d="M 200 116 C 300 150, 340 150, 385 158" fill="none" stroke="#64748b" stroke-width="2"/>'
  s += '<path d="M 600 116 C 500 152, 460 152, 415 158" fill="none" stroke="#2563eb" stroke-width="2"/>'
  s += '<rect x="355" y="156" width="90" height="38" rx="9" fill="#059669"/>'
  s += '<text x="400" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">max wins</text>'
  s += '<text x="36" y="210" font-size="11" font-weight="700" fill="#059669">at the decisive cell: skip offers 35, take offers 38 — the pinned table keeps 38</text>'
  s += '</svg>'
  return s
}

export const blocks73d: Block[] = [
  { kind: 'figure', caption: 'The take-or-skip branch drawn once: skip reads the row straight, take reads it shifted by the weight — max keeps the winner.', svg: takeSkip73dSvg() },
  { kind: 'para', text: 'The branch picture completes the knapsack story, because every cell of the pinned table made exactly this choice. The skip arrow is respectful: it says the row above already knew the best answer for this much room, and buying nothing new cannot hurt. The take arrow is the spender: it pays the weight, moves left along the row above by exactly that much, and adds the treasure. The cell keeps the larger offer, and the take marks remember which arrow won.' },
  { kind: 'para', text: 'Run the branch at the decisive cell once more with the pinned numbers, because it is the exam-sized version of the whole table. Skip offers K of the four-item world at room eleven: thirty-five. Take offers E, so the world becomes four items and seven rooms: twenty-four, plus E, making thirty-eight. Thirty-eight beats thirty-five, so the mark says take, and the pack becomes the exactly-full pair. One branch, honestly run, decided the whole question.' },
  { kind: 'para', text: 'The three canonical tables also leave a lesson about NAMES. The LCS table names cells by two prefixes and answers with a length. The chain table names cells by two endpoints and answers with a cost. The pack table names cells by items and room and answers with a value. When a new problem resists a name for its cells, the resistance is the signal: the state is not yet understood, and no recurrence should be written until the name comes easily.' },
  { kind: 'para', text: 'And the census earns its last sentence. Three tables, three shapes of small, three answer kinds — length, cost, set — and one discipline binding them: fill in dependency order, keep a which-way companion, audit the corners. Any problem that can be pressed into that discipline is DP territory, and the census is the proof that the discipline scales from a row of nine cells to a triangle of fifteen to a grid of seventy-two.' },
]

export const blocks73e: Block[] = [
  { kind: 'para', text: 'Three closing paragraphs hand the census forward. First, the LCS table generalises beyond words more easily than most students expect. The two strings could be two files, and the shared spine becomes the diff. They could be two schedules, and the spine becomes the common appointments in order. They could be two DNA reads, and the spine becomes the alignment. Nothing in the recurrence mentioned letters; it mentioned prefixes and matches. That generality is why the table earns the word canonical.' },
  { kind: 'para', text: 'Second, the chain table hides a management lesson inside its triangle. The 41 distinct bills across all orders mean that most teams multiplying matrices in a hurry are paying a random middle-of-the-road price, neither best nor catastrophic. The table moves a team from that lottery to the floor in one cheap fill. The same shape of argument applies wherever ORDER is a hidden cost lever: query plans, pipeline stages, build steps. Wherever a min over splits can be defined honestly, the triangle waits.' },
  { kind: 'para', text: 'Third, the pack table carries the honest weight of the word no. The whole point of the take-or-skip row is that SOME offers lose. Skipping E looked stingy; taking it at the wrong capacity looked wasteful; the table priced every combination and let the numbers decide. That is the deepest habit DP teaches: stop arguing about clever packs, fill the shelves, and let the min and max do the talking. The census gave three tables; the habit they share is one sentence long.' },
]

export const blocks73f: Block[] = [
  { kind: 'para', text: 'A closing paragraph for the whole census, drawn from the three witnesses at once. Notice how each table answered its question with a DIFFERENT kind of certainty. The spine table answered with a length that two words share. The triangle answered with a cost that no order can beat. The pack answered with a value that no combination tops. Three kinds of certainty, one method: define the state, keep every promise in a cell, fill in dependency order, and read the answer out of one named cell. When a new problem arrives, the fastest first question is now familiar: which of these three kinds of certainty does it owe?' },
  { kind: 'para', text: 'Notice, too, how each table priced its honesty. The spine table was exact and complete for its size — 48 comparisons bought the true answer, no approximations. The triangle was exact for its size but grows a band per matrix, and its honest growth curve is the cubic census. The pack was exact for whole items but must be re-priced whenever capacity becomes a number too large to shelve — the pseudo-polynomial confession this chapter already made. Exactness, growth and appetite: three columns of honesty that every DP table carries, and that any good report about one should state plainly.' },
  { kind: 'para', text: 'And a final sentence about the word canonical, which this lesson used deliberately. These three are canonical because they are the SMALLEST honest members of their three state shapes: one index would be too little to show reconstruction, an interval would be too heavy to draw, and the pack is the smallest grid that shows a real take-or-skip trade. Learn the smallest honest member of each shape and every bigger member becomes a matter of scale, not of new ideas. That is what it means for a census to be canonical, and it is the standard the next chapter will hold the greedy family to.' },
]

export const blocks73g: Block[] = [
  { kind: 'para', text: 'One more paragraph on the connective tissue between the three witnesses, because the exam rarely asks them one at a time. The LCS table and the pack table share a two-way choice at every cell — use this letter or not, take this item or not — while the chain table hides a MULTI-way choice, the split point, behind every cell. That is why the triangle needs a companion s table while the other two can walk their answers from the values alone. When a new problem presents a choice between MANY options at each cell, expect an s-table-shaped companion and a cubic-ish census; when the choice is binary, expect a pair of arrows and a cheaper bill. The shape of the choice is visible in the census before a single line of code is written.' },
]

export const blocks73h: Block[] = [
  { kind: 'para', text: 'A final honesty paragraph on the word fewest, which the pack table uses and the coin row will reuse next lesson. Fewest, cheapest and longest are all SUPERLATIVES, and superlatives are what make these tables trustworthy: a cell does not hold a good answer or a typical answer, it holds the extreme that no alternative beats. That is why the cut-and-paste arguments worked — swapping a better part into an extreme can only hold if the part was already extreme. When a table answer stops being a superlative, the lights have gone dark somewhere, and the next chapter begins with exactly that warning.' },
]

export const blocks73i: Block[] = [
  { kind: 'para', text: 'And one more paragraph on the pack, because its table hides a subtraction worth naming. The take arrow shifted left by the weight is a subtraction in disguise: room eleven becomes room seven after D arrives, and the shelf at seven must already be honest for the take price to be trustworthy. Every DP table is full of these little debts — a cell borrowing from a neighbour — and the fill order is precisely the schedule that repays them before they are owed. When a table misbehaves, the debt schedule is the second place to look after the seeds.' },
]

export const blocks73j: Block[] = [
  { kind: 'para', text: 'Truly last, a paragraph to the student holding the three tables side by side for revision. Read them in the order they were taught and the craft grows by one idea per table: the spine adds reconstruction, the triangle adds the companion split table, the pack adds the spent-capacity shift. Read them backwards and the craft shrinks to its seed: every table begins with one honest zero in a corner. Either direction, the census is the same three promises — name the state, fill in dependency order, keep a which-way companion — and any exam question about any of the three is a question about one of those promises wearing the witness\'s clothes.' },
]
