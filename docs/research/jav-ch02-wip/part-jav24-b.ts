import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE 2D TRIP GRID: 3 trail rows × 2 year columns,    */
/* row sums on the right rail, column sums on the bottom rail, the     */
/* grand 23 in the corner, plus the witness panel.                     */
/* ------------------------------------------------------------------ */

function jav24GridSvg(): string {
  const parts: string[] = []
  const trails = ['Kalsubai', 'Rajgad', 'Harishchandragad']
  const y2025 = [7, 2, 2]
  const y2026 = [5, 4, 3]
  const rowSums = [12, 6, 5]
  parts.push(`<svg viewBox="0 0 800 352" role="img" aria-label="The two-dimensional trips grid, 3 trails by 2 years. Rows: Kalsubai 7 and 5, Rajgad 2 and 4, Harishchandragad 2 and 3. Column headers 2025 and 2026, with trips[0][1] = 5 in the 2026 column. The right rail holds the row sums 12, 6 and 5; the bottom rail holds the column sums 11 for 2025 and 12 for 2026; the corner cell holds the grand total 23. A witness panel lists: trips[0][1] = 5 — Kalsubai 2026; 2026 column 5 + 4 + 3 = 12; 2025 column 7 + 2 + 2 = 11; row sums 12, 6, 5; grand total 23 = 12 + 11; six cells — three rows of two; trips.length = 3 rows; trips[0].length = 2 columns.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">int[][] trips — three trails, two years, two rails</text>`)
  parts.push(`<rect x="24" y="64" width="148" height="30" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="98" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">trips</text>`)
  parts.push(`<rect x="172" y="64" width="108" height="30" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="226" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">2025</text>`)
  parts.push(`<rect x="280" y="64" width="108" height="30" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">2026</text>`)
  parts.push(`<rect x="388" y="64" width="108" height="30" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="442" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">row sum</text>`)
  for (let r = 0; r < 3; r++) {
    const ry = 94 + r * 52
    parts.push(`<rect x="24" y="${ry}" width="148" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="98" y="${ry + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${trails[r]}</text>`)
    parts.push(`<rect x="172" y="${ry}" width="108" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="226" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${y2025[r]}</text>`)
    parts.push(`<rect x="280" y="${ry}" width="108" height="52" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="334" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#059669">${y2026[r]}</text>`)
    parts.push(`<rect x="388" y="${ry}" width="108" height="52" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="442" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#2563eb">${rowSums[r]}</text>`)
  }
  parts.push(`<rect x="24" y="250" width="148" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="98" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">column sum</text>`)
  parts.push(`<rect x="172" y="250" width="108" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="226" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">11</text>`)
  parts.push(`<rect x="280" y="250" width="108" height="52" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#059669">12</text>`)
  parts.push(`<rect x="388" y="250" width="108" height="52" fill="#1e293b" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="442" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">grand</text>`)
  parts.push(`<text x="442" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">23</text>`)
  parts.push(`<rect x="540" y="64" width="236" height="238" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="658" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">the witness list</text>`)
  const witnesses: [string, string][] = [
    ['trips[0][1] = 5 — Kalsubai 2026', '#1e293b'],
    ['2026 column: 5 + 4 + 3 = 12', '#059669'],
    ['2025 column: 7 + 2 + 2 = 11', '#334155'],
    ['row sums: 12 · 6 · 5', '#334155'],
    ['grand total: 23 = 12 + 11', '#334155'],
    ['six cells — three rows of two', '#334155'],
    ['trips.length = 3 rows', '#334155'],
    ['trips[0].length = 2 columns', '#334155'],
  ]
  for (let i = 0; i < witnesses.length; i++) {
    parts.push(`<text x="658" y="${114 + i * 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" ${i === 0 ? 'font-weight="600" ' : ''}fill="${witnesses[i][1]}">${witnesses[i][0]}</text>`)
  }
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">rows sum along the right rail · years sum along the bottom rail · the corner holds the grand 23</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24b: Block[] = [
  {
    kind: 'para',
    text: 'The enhanced for loop — the for-each of the loop census — was born for the array walk. Read for (int k : km) as for each int k in km: the loop variable holds the VALUE, never the index. The walk visits 412, 265, 388, 154, 301, always in slot order, and never once mentions a position. That absence is the whole trade. The for-each cannot overshoot the fence, because there is no i to add one to; it cannot start at the wrong index, because it starts wherever the array starts. And it cannot print positions, walk backwards, stop at the third element, or update every other slot — because the index those tasks need never exists.',
  },
  {
    kind: 'algorithm',
    title: 'the enhanced for — the value hand',
    lines: [
      { code: 'for (int k : km) {', note: 'read: for each int k in km — the variable holds the value; the index never exists' },
      { code: '    System.out.print(k + " ");', note: 'one print per visit: 412 265 388 154 301 — the slot order, always' },
      { code: '}', note: 'the walk ends when the slots do — no bounds written, none needed' },
    ],
    note: 'choose the walker by the question: values only — the for-each; positions matter — the indexed for',
  },
  {
    kind: 'para',
    text: 'Choose the walker by the question, and the club’s questions split cleanly. If the question is about values — the total, the mean, the max, the min, print them all — the for-each is the honest tool and the shorter one. If the question is about positions — print each member’s slot, walk the ledger backwards, stop after the third visit, challenge a champion by its index — the indexed for is the only tool. The census of Illustration 1 works either way, because it never asks where a value sits. The roster report that announces Asha sits at index 0 needs the index, and no for-each will ever give it one.',
  },
  {
    kind: 'para',
    text: 'Two library calls complete the one-dimensional toolkit, and both live on the utility bench: the Arrays class of java.util, imported once at the top of the file. Arrays.toString(km) returns one string holding the whole ledger — brackets, commas, all five values — which turns a debugging print from a loop into a call. Arrays.sort(km) re-seats the five values into ascending order: 154, 265, 301, 388, 412 — Divya first, Asha last. The library’s sort is a tuned quicksort, and the theory of it — the passes, the swaps, the growth-rate honesty — belongs to the Algorithms shelf; lesson 2.5 walks the club’s own sort passes on this same array. This chapter owns the call, not the proof. One warning is ours to give: sort re-seats values, it does not copy them — the roster order is gone afterwards, so sort a copy when the original order matters.',
  },
  {
    kind: 'algorithm',
    title: 'the utility bench — one-call dump, one-call order',
    lines: [
      { code: 'import java.util.Arrays;', note: 'the bench lives in java.util — the import is the rent' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [412, 265, 388, 154, 301] — brackets and commas without a loop' },
      { code: 'Arrays.sort(km);', note: 're-seats the five values ascending: 154, 265, 301, 388, 412' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [154, 265, 301, 388, 412] — the same five values, new seats' },
    ],
    note: 'the bench also holds copyOf, fill, equals and binarySearch — each a loop you do not have to write today',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bench and the theory shelf',
    text: 'Java ships a bench of array utilities — toString, sort, copyOf, fill, equals, binarySearch — and this lesson uses them the way a carpenter uses a factory saw: without renegotiating metallurgy. The Algorithms shelf owns the analysis: why binary search demands a sorted array, why selection sort makes four passes on five values, why linear search walks at most n steps in the worst case. When those proofs arrive, the int[] you hold here — real slots, real indices — is the material they are about. Learn the call in this chapter; earn the analysis on the shelf. Nothing in that division of labour is laziness: it is the platform’s oldest promise — name the safe primitive, and spend the saved effort on the actual problem.',
  },
  {
    kind: 'para',
    text: 'Now the two worlds walk in — the same two worlds lesson 2.1 drew at every primitive-versus-reference fork. An array is an object: the five slots live on the heap, and the variable km holds a reference to the whole row — that is the card at the left of the memory map in figure 1. But the element type decides what a SLOT holds. An array of int holds values: the number 412 sits in the slot itself, and reading km[0] copies the number out — plain arithmetic, no indirection. An array of String holds references: each slot holds an arrow aimed at a String object living elsewhere on the heap, and reading the slot copies the arrow, never the string.',
  },
  {
    kind: 'para',
    text: 'The default-value law makes the difference loud at creation time. A fresh int array of five slots holds five zeros — harmless, and arithmetically even useful. A fresh String array of five slots holds five nulls — five arrows pointing at nothing. The club pays the price the moment it drafts a String array of trail names, leaves a slot unassigned, and calls a method through it: asking the unassigned slot for its length throws NullPointerException, the reference world’s fence. The fix is assignment — aim the arrow at a real string first — and the exercise set walks the whole bill with a diagram of both worlds.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — two names, one array',
    text: 'Because km holds a reference, assignment copies the reference, not the row: after declaring a second int[] variable and assigning km to it, the two names share ONE array of five slots. Write 500 through the new name and km[0] reads 500 too — nothing was copied, so nothing else changed. Aliasing is a feature when two views of one ledger are wanted, and a bug the day a copy was assumed. The bench sells a real copy: Arrays.copyOf(km, km.length) builds a fresh row holding the same five values. Chapter 6’s collections will reopen this honesty at a larger scale — the growing list is still an object behind a reference.',
  },
  {
    kind: 'heading',
    text: 'The two-dimensional walk: the trips grid',
  },
  {
    kind: 'para',
    text: 'The club’s history wants two directions at once. The ledger asks who; the season asks who and when: three trails, two years, six numbers of history. The two-dimensional array holds that table — three rows for the trails in the club’s standing order (Kalsubai, Rajgad, Harishchandragad), two columns for the years (2025 and 2026), the initializer written row by row: {7, 5}, then {2, 4}, then {2, 3}. Indexing takes two bracket pairs now, row first, column second, both counting from zero — trips[0][1] is row 0, column 1: Kalsubai, 2026, the value 5. The first index names the trail, the second names the year, and the pair names exactly one cell.',
  },
  {
    kind: 'para',
    text: 'Java’s honest secret about two dimensions: there are no two-dimensional arrays. What the language offers is a one-dimensional array whose elements are themselves arrays — an array of arrays. trips is a 3-slot array whose slots are int[] rows; trips[r] is not a number but a whole row, an honest array with its own length, and trips[r][c] dives into that row’s slot c. The truth has consequences, and every one is useful. A row is assignable — an int[] variable can hold trips[0] alone. A row is printable — the bench’s toString dumps a row like any array. The lengths have two floors — trips.length counts the rows, trips[0].length counts row 0’s columns. And nothing in the language forces the rows to share a length — a legality called the jagged array, priced honestly in the next section.',
  },
  {
    kind: 'algorithm',
    title: 'the trips declaration — a grid with meaning',
    lines: [
      { code: 'int[][] trips = { {7, 5}, {2, 4}, {2, 3} };', note: 'three rows — Kalsubai, Rajgad, Harishchandragad — two columns: 2025, 2026' },
      { code: 'int k26 = trips[0][1];', note: 'k26 = 5 — row first (Kalsubai), column second (2026)' },
      { code: 'System.out.println(trips.length);', note: 'prints 3 — the number of rows' },
      { code: 'System.out.println(trips[0].length);', note: 'prints 2 — the length of row 0: its columns' },
      { code: 'System.out.println(Arrays.toString(trips[0]));', note: 'prints [7, 5] — a row is an array, and it dumps like one' },
    ],
    note: 'trips[r] is a whole int[] row — that single fact is the entire 2D model',
  },
  {
    kind: 'table',
    caption: 'the trips matrix as the ledger keeps it — with both rails',
    head: ['Trail', '2025', '2026', 'Row sum'],
    rows: [
      ['Kalsubai', '7', '5', '12'],
      ['Rajgad', '2', '4', '6'],
      ['Harishchandragad', '2', '3', '5'],
      ['Column sum', '11', '12', '23 — grand'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The trips grid with its two rails. Three trail rows cross two year columns — Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3} — with the 2026 column tinted emerald and trips[0][1] = 5 sitting in it. The right rail sums each row (12, 6, 5); the bottom rail sums each column (2025: 11, 2026: 12 — the ch.1 pin of 12 trips held); the corner holds the grand 23. The witness panel restates every census this section walks.',
    svg: jav24GridSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Reading the trips grid both ways',
    steps: [
      'Take the grid a row at a time, because the row is the stored unit: Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3}.',
      'So, the row sums come first, each inside one row: 7 + 5 = 12 for Kalsubai, 2 + 4 = 6 for Rajgad, 2 + 3 = 5 for Harishchandragad.',
      'Now, the column sums, each gathered across rows: for 2025, 7 + 2 + 2 = 11 trips; for 2026, 5 + 4 + 3 = 12 trips — the ch.1 pin of 12 trips in 2026, held to the trip.',
      'Check the double entry both ways: across the rails, 12 + 6 + 5 = 23; down the rails, 11 + 12 = 23 — the grand total agrees from either direction, which is exactly what a census owes.',
      'Hence the season census: row sums 12, 6, 5 · columns 11 (2025) and 12 (2026) · grand 23 — six numbers of history, one grid.',
    ],
    answer: 'Rows 12, 6, 5; columns 11 (2025) and 12 (2026); grand total 23 — the double entry agrees.',
  },
  {
    kind: 'equation',
    latex: '(7 + 2 + 2) + (5 + 4 + 3) = 11 + 12 = 23 = (7 + 5) + (2 + 4) + (2 + 3)',
    note: 'the double entry: summing by columns or by rows reaches the same grand 23 — a total that changes with the direction of the walk is not a census.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Two-dimensional array',
        def: 'An array whose elements are themselves arrays — a table when every row has the same length. Declared with two bracket pairs, indexed row first, column second.',
      },
      {
        term: 'Row',
        def: 'One inner array of a 2D array, selected by the first index: trips[r] is a whole int[] in its own right.',
      },
      {
        term: 'Column',
        def: 'The slot at one position across every row. A column has no object of its own — it is reached only by visiting each row.',
      },
      {
        term: 'Row-major traversal',
        def: 'The walk that finishes a whole row before stepping to the next: rows outer, columns inner.',
      },
      {
        term: 'Column-major traversal',
        def: 'The walk that finishes a whole column before stepping to the next: columns outer, rows inner.',
      },
      {
        term: 'Jagged array',
        def: 'A 2D array whose rows have different lengths — legal because every row is a separately created array with its own length.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two crafts remain before the lesson can close its books. The first is the order question: the same six cells support two honest traversal orders, and the examination boards care about both by name. The second is the input question — rosters do not arrive as literals in source files; they arrive at keyboards — and Java’s console reader has a census of its own, including one trap so famous it deserves its own diagram. The traversal walk comes first.',
  },
]
