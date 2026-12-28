import type { Block } from '../../../src/data/library/types'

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
  s += '<text x="210" y="200" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = c[i−1][j−1] + 1 — the match joins the answer</text>'
  s += '<rect x="420" y="66" width="340" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>'
  s += '<text x="590" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">letters DIFFER</text>'
  s += '<circle cx="500" cy="150" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="500" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">max</text>'
  s += '<line x1="524" y1="140" x2="560" y2="120" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,117 556,119 560,128" fill="#2563eb"/>'
  s += '<rect x="566" y="105" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">above</text>'
  s += '<line x1="524" y1="160" x2="560" y2="175" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,178 556,171 560,166" fill="#2563eb"/>'
  s += '<rect x="566" y="160" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">left</text>'
  s += '<text x="590" y="200" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = max(c[i−1][j], c[i][j−1]) — drop one letter, keep the best</text>'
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
  { kind: 'derivation', title: 'The LCS fill, walked on the pinned table', steps: [
    { label: 'The edges', explanation: 'row 0 and column 0 hold $0$ — an empty word shares nothing with anything.' },
    { label: 'Now,', explanation: 'row 1 (r): the $r$ of riverbed meets the $r$ of driver at column 2 — diagonal $0 + 1 = 1$; the rest of the row inherits $1$.' },
    { label: 'So,', explanation: 'row 2 (i) matches at column 3: $c[2][3] = 2$; row 3 (v) matches at column 4: $3$; row 4 (e) matches at column 5: $4$.' },
    { label: 'Hence', explanation: 'row 5 (r) matches at column 6: $c[5][6] = 5$ — and rows 6–8 (b, e, d) only inherit $5$. The bottom-right cell answers the whole question: the LCS of riverbed and driver has length $5$.' },
  ] },
  { kind: 'para', text: 'Count the cost while you fill. The table is (8+1) × (6+1) = **63 cells**. Each interior cell costs one comparison, and there are 8 × 6 = **48** of those. That is the whole price of certainty: 48 looks at pairs of letters.' },
  { kind: 'table', head: ['quantity', 'pinned value', 'what it prices'], rows: [
    ['LCS length', '5', 'river — the longest shared spine'],
    ['c-table cells', '(m+1)(n+1) = 63', 'the storage the map needs'],
    ['comparisons', 'm × n = 48', 'the work the fill costs'],
    ['match walk', 'r-i-v-e-r', 'the diagonal path, read backwards'],
  ] },
  { kind: 'para', text: 'Reading the answer out is its own little walk. Start at the bottom-right cell. If the row letter and column letter match, that letter belongs to the spine — record it and step **diagonally**. If they differ, step toward the bigger neighbour. Five diagonal steps spell *river*.' },
  { kind: 'callout', tone: 'definition', title: 'The LCS subproblem contract', text: 'Let c[i][j] be the length of the longest common subsequence of the prefixes X[1..i] and Y[1..j]. Then c[i][j] = c[i−1][j−1] + 1 when X[i] = Y[j], and max(c[i−1][j], c[i][j−1]) otherwise, with c[0][j] = c[i][0] = 0. In five-year-old words: each table cell keeps one promise — the best shared spine of these two beginnings — and every promise is built from promises already kept above and to the left.' },
  { kind: 'callout', tone: 'key', title: 'Why LCS is DP-shaped', text: 'Optimal substructure: the best spine of the whole pair must contain the best spine of any prefix pair it ends inside — cut and paste works. Overlap: cell (i−1, j−1), (i−1, j) and (i, j−1) are reached again and again from their neighbours. Both conditions hold, so the table is trustworthy and the census lands in Θ(mn).' },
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
