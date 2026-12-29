import type { Block, Lesson } from '../../src/data/library/types'
export const blocks24a: Block[] = [
  {
    kind: 'heading',
    text: 'One name, five numbers',
  },
  {
    kind: 'para',
    text: 'For three whole lessons, the Sahyadri Trek Club has held its numbers one at a time. Asha walked 412 kilometres this season. Bala walked 265. Chetan 388, Divya 154, Esha 301. Five honest values — and five separate variables, each living alone in its own little box. That was bearable while the questions were single-value questions. Is this member past 300 kilometres? Does that trail name contain the string gad? One value, one answer, easy. But the season report asks five-value questions instead. What is the club’s total? Who walked furthest? Who walked least? What is the mean? Answering those with loose variables means writing the same sentence five times — and rewriting all five sentences when the roster grows. Can you feel the ledger wishing for one home? The ledger wants to be one variable. That wish is this lesson.',
  },
  {
    kind: 'para',
    text: 'Java’s answer is the **array** — a row of boxes with one name for the whole row. The row is built once, with one declared type for every box, and a fixed size that never changes afterwards. One name — km — now addresses the whole ledger. The five counts live inside it as its **elements** — the values in the boxes. Each element is reached by an **index** — a number that says which box you mean. This lesson is the chapter’s payoff seat. The one-dimensional array becomes the club’s ledger. The two-dimensional array becomes the season’s trail-by-year matrix. And the input–output census reads a roster from the keyboard and formats the report line. The loops of lesson 2.2 and the strings of lesson 2.3 were training for exactly this — data worth walking.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Array',
    text: 'An array is a data structure that stores a fixed number of values of one element type, chosen when the array is created. In five-year-old words: an array is a row of boxes. You pick the number of boxes once, when you build the row. After that, the number of boxes stays put — but what sits inside each box may change any time you like. The length never changes; the values may be reassigned freely. Each element is reached by an integer index running from 0 to length − 1. An array of a primitive type holds the values themselves; an array of a reference type — of String, for instance — holds references to objects.',
  },
  {
    kind: 'para',
    text: 'Think of an egg carton before you think of code: you pick the size first, then you fill it. Declaring the ledger works the same way, type first: int[] km. The element type int is followed by an empty bracket pair that says sequence of. The brackets belong to the type. That is why most Java programmers write int[] km rather than the C-flavoured int km[]. Both are legal. The first just keeps the type and the variable name from sharing clothes. Creation then comes in two forms. The literal form counts for you: the braces hold the five counts in roster order, and the length — 5 — is stamped at that instant. The new form chooses a length and fills every slot with the element type’s **default value**. That default is what a fresh slot holds before you touch it: 0 for the numeric primitives, false for boolean, and null for the reference types. That default has a price, and this lesson will show it honestly.',
  },
  {
    kind: 'algorithm',
    title: 'the ledger becomes one variable — two creation forms',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the literal form: five values in roster order — Asha 412 through Esha 301 — and the length 5 is counted and fixed at this instant' },
      { code: 'int[] spare = new int[5];', note: 'the new form: five slots, each holding the int default 0 — you choose the length, not the values' },
      { code: 'System.out.println(km.length);', note: 'prints 5 — length is a field, not a method: never write parentheses' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [412, 265, 388, 154, 301] — the utility bench’s one-call dumper, met properly below' },
    ],
    note: 'both forms stamp the length forever: five slots, last index 4 — the values may change, the length never does',
  },
  {
    kind: 'para',
    text: 'Both forms obey the honest size law. Once the five slots exist, they are five for the lifetime of the array. No assignment stretches the row. No method appends a sixth member. And the length is not a suggestion the runtime re-checks politely — it is a **fence**, and the runtime enforces it with an exception. So what happens when the roster grows next season? The club has two honest moves. Build a new array and copy the values across. Or graduate to the collections of chapter 6 — the list that manages its own length. And hear this kindly: the fixed size is not a defect to apologise for. It is a promise. The length is known at creation, checkable at every index, and therefore safe under every loop this chapter writes.',
  },
  {
    kind: 'para',
    text: 'One respectful sentence for the same-type law before the walk begins: every element of an array shares the one declared type. So a single array cannot hold Asha’s name beside her 412. Names and numbers need two rows. The club’s workmanlike pattern is the **parallel array** — two rows walking side by side, one for names, one for numbers. A String array of the five names runs beside the int array km. Same length. Same roster order. The index is the join: the name at position i and the count at position i describe the same member. But every walk of the pair must keep the two positions in step. Drift by one, and Bala’s kilometres land on Asha’s name. Chapter 3 will fold name and number into one object — the better home. Until then, respect the parallel pattern: it runs half the world’s working code, and you should read it fluently.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The fence — five slots, last index four',
    text: 'Here is the most famous crash in beginner Java. It happens one step past the end. A five-element array’s valid indices run from 0 to 4: the length is 5, but the last index is length − 1, because counting starts at zero. Ask for km[5] and watch the runtime refuse. It does not guess. It does not wrap around. It does not hand back garbage. It throws ArrayIndexOutOfBoundsException — the fence — with a message naming the illegal index and the honest length. Chapter 5 owns the exception machinery; today you meet its most faithful employee.',
  },
  {
    kind: 'figure',
    caption: 'The array memory map for the ledger int[] km. Five cells hold the five counts — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301. The index ruler 0 … 4 runs beneath them. The variable km is the card pointing at the whole row. The dashed sixth cell is km[5]: no such slot exists, and the card below prices it — ArrayIndexOutOfBoundsException, index 5 out of bounds for length 5. The bottom strip is the aggregate census this section computes: sum 1,520, mean 304.0, max 412, min 154.',
    svg: jav24ArraySvg(),
  },
  {
    kind: 'para',
    text: 'Read the map left to right, the way the club keeps its books. Slot 0 is Asha’s 412. Slot 1 is Bala’s 265. Slot 2 is Chetan’s 388, slot 3 Divya’s 154, slot 4 Esha’s 301. The index is not decoration. It is the only address a slot has. km[2] means the element of km at index 2 — which is 388, Chetan’s count fetched without mentioning his name. And indexing is assignment’s other half. Write 400 into km[2], and Chetan’s slot is re-seated: the ledger quietly owns a different number now. So the array is mutable in its values and immutable in its length — the two facts that together make it safe to loop over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Array',
        def: 'A row of boxes holding values of one element type. The length is chosen once, at creation, and never changes; the values themselves may be reassigned freely.',
      },
      {
        term: 'Element',
        def: 'One value slot of an array. In the km ledger, the five elements are the counts 412, 265, 388, 154 and 301.',
      },
      {
        term: 'Index',
        def: 'The integer address of an element, counted from 0. For an array of length 5 the valid indices are 0, 1, 2, 3 and 4 — never 5.',
      },
      {
        term: 'Length (the field)',
        def: 'km.length — the number of slots, fixed at creation. A field, not a method: no parentheses. String answers length(); arrays answer length.',
      },
      {
        term: 'Default value',
        def: 'What a brand-new array holds in every slot before you touch it: 0 for the numeric primitives, false for boolean, and null for every reference type.',
      },
      {
        term: 'ArrayIndexOutOfBoundsException',
        def: 'The runtime’s verdict on any index outside 0 … length − 1. It is thrown the instant the bad index is used — the runtime never guesses around it.',
      },
      {
        term: 'Parallel arrays',
        def: 'Two arrays of the same length and order — one holds names, one holds numbers — with the index serving as the join between them.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The one-dimensional walk',
  },
  {
    kind: 'para',
    text: 'Data wants walking, and the loop census of lesson 2.2 was drilling for exactly this shape. The indexed for is the standard walker. Initialize i to 0. Continue while i is less than km.length. Increment after each visit. The loop’s middle clause is the fence law wearing a condition: stop before the length, never at it, because index 5 does not exist. Err in either direction and the error announces itself. A less-than-or-equal walks one visit too far and throws at the sixth step. A less-than length-minus-one undercounts and silently drops Esha from the census. Between those two cliffs the walk is exact: five visits, indices 0 through 4, every member exactly once.',
  },
  {
    kind: 'algorithm',
    title: 'the indexed walk — position and value together',
    lines: [
      { code: 'for (int i = 0; i < km.length; i++) {', note: 'i visits 0, 1, 2, 3, 4 — start at 0, stop before the length: the fence law as a loop condition' },
      { code: '    System.out.println(i + " -> " + km[i]);', note: 'the index names the slot; km[i] fetches its value — position and value in one line' },
      { code: '}', note: 'five visits, one per member, and the loop ends when i reaches the length' },
    ],
    note: 'prints 0 -> 412, 1 -> 265, 2 -> 388, 3 -> 154, 4 -> 301 — the whole ledger, five lines',
  },
  {
    kind: 'table',
    caption: 'the index census — every legal fetch, and the one that is not',
    head: ['Expression', 'Value', 'Owner'],
    rows: [
      ['km[0]', '412', 'Asha — Pune, tier G'],
      ['km[1]', '265', 'Bala — Nashik, tier T'],
      ['km[2]', '388', 'Chetan — Pune, tier M'],
      ['km[3]', '154', 'Divya — Delhi, tier T'],
      ['km[4]', '301', 'Esha — Delhi, tier G'],
      ['km[5]', 'throws', 'no slot — the fence at index 5'],
    ],
  },
  {
    kind: 'para',
    text: 'With the walk in hand, the season report’s four numbers are four loop shapes, not twenty variable names. The sum starts a running total at 0 and adds every visited value. The mean divides the sum by the length — the division lesson 2.1 already priced. 1,520 over 5 gives 304.0. And the mean is computed in the double world, because integer division would truncate 304.0 into 304 and quietly understate the club. The maximum and minimum run a champion walk. Assume the first element. Then let every later element challenge the title. All four shapes share one skeleton — initialize, walk, combine — which is why arrays and loops are taught as one subject wearing two hats.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The aggregate census over the km array',
    steps: [
      'Take the ledger in slot order: 412, 265, 388, 154, 301 — Asha, Bala, Chetan, Divya, Esha, one value per visit of the walk.',
      'So, the sum accumulates visit by visit: 412, then 412 + 265 = 677, then 677 + 388 = 1,065, then 1,065 + 154 = 1,219, and finally 1,219 + 301 = 1,520 kilometres for the season.',
      'Now, the mean: 1,520 over 5 gives 304.0 — computed in the double world, and here the division lands exactly on .0, which is luck rather than a law.',
      'Check the champions: the maximum walk holds 412 from the first visit and never yields — 265, 388, 154 and 301 all lose their challenges; the minimum walk starts at 412, drops to 265 at Bala, survives 388, drops to 154 at Divya, and survives 301 — the minimum is 154.',
      'Hence the census: sum 1,520 · mean 304.0 · max 412 (Asha) · min 154 (Divya) — four numbers, one array, zero loose variables.',
    ],
    answer: 'sum 1,520 km · mean 304.0 · max 412 (Asha) · min 154 (Divya).',
  },
  {
    kind: 'formula',
    name: 'The mean of an array',
    latex: '\\bar{x} = \\frac{1}{n}\\sum_{i=0}^{n-1} a_i',
    note: 'sum the slots, divide by the length: 1,520 over 5 gives the mean 304.0 — always in the double world, never truncated.',
  },
  {
    kind: 'para',
    text: 'One honest footnote before the walk continues. An array of length zero is legal — created with the length 0 — and it is not the same as having no array at all. A method that computes a set of results may honestly have zero results, and the empty array says so without saying null. And speaking of null: everything so far has lived in the value world, because int is a primitive. The two worlds of lesson 2.1 walk into the array later in this lesson, and the meeting has a price tag attached. First comes the walker that does not need an index at all.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The enhanced for loop — the **for-each** of the loop census, the walker that carries values only — was born for the array walk. Read for (int k : km) as: for each int k in km. The loop variable holds the VALUE, never the index. The walk visits 412, 265, 388, 154, 301, always in slot order, and never once mentions a position. That absence is the whole trade. The good news first: the for-each cannot overshoot the fence, because there is no i to add one to. It cannot start at the wrong index, because it starts wherever the array starts. Now the price: it cannot print positions, walk backwards, stop at the third element, or update every other slot — because the index those tasks need never exists.',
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
    text: 'How do you choose the walker? Ask what the question is about — the club’s questions split cleanly. Is it a values question — the total, the mean, the max, the min, print them all? Then the for-each is the honest tool, and the shorter one. Is it a positions question — print each member’s slot, walk the ledger backwards, stop after the third visit, challenge a champion by its index? Then the indexed for is the only tool. The census of Illustration 1 works either way, because it never asks where a value sits. But the roster report that announces Asha sits at index 0 needs the index — and no for-each will ever give it one.',
  },
  {
    kind: 'para',
    text: 'Two library calls complete the one-dimensional toolkit, and both live on the utility bench: the Arrays class of java.util, imported once at the top of the file. Arrays.toString(km) returns one string holding the whole ledger — brackets, commas, all five values. It turns a debugging print from a loop into a call. Arrays.sort(km) re-seats the five values into ascending order: 154, 265, 301, 388, 412. Divya first, Asha last. The library’s sort is a tuned quicksort. The theory of it — the passes, the swaps, the growth-rate honesty — belongs to the Algorithms shelf. Lesson 2.5 walks the club’s own sort passes on this same array. This chapter owns the call, not the proof. One warning is ours to give: sort re-seats values, it does not copy them. The roster order is gone afterwards. So sort a copy when the original order matters.',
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
    text: 'Java ships a bench of array utilities — toString, sort, copyOf, fill, equals, binarySearch. And this lesson uses them the way a carpenter uses a factory saw: without renegotiating metallurgy. You do not forge the saw before sawing the plank. Why must binary search have a sorted array? Why does selection sort make four passes on five values? Why does linear search walk at most n steps in the worst case? The Algorithms shelf owns all three answers. When those proofs arrive, the int[] you hold here — real slots, real indices — is the material they are about. Learn the call in this chapter. Earn the analysis on the shelf. And nothing in that division of labour is laziness. It is the platform’s oldest promise — name the safe primitive, and spend the saved effort on the actual problem.',
  },
  {
    kind: 'para',
    text: 'Now the two worlds walk in — the same two worlds lesson 2.1 drew at every primitive-versus-reference fork. An array is an object. The five slots live on the heap. The variable km holds a reference to the whole row — that is the card at the left of the memory map in figure 1. But the element type decides what a SLOT holds. An array of int holds values. The number 412 sits in the slot itself, and reading km[0] copies the number out — plain arithmetic, no indirection. An array of String holds references. Each slot holds an arrow aimed at a String object living elsewhere on the heap, and reading the slot copies the arrow, never the string.',
  },
  {
    kind: 'para',
    text: 'The default-value law makes the difference loud at creation time. A fresh int array of five slots holds five zeros. Harmless — and arithmetically even useful. A fresh String array of five slots holds five nulls — five arrows pointing at nothing. The club pays the price the moment it drafts a String array of trail names, leaves a slot unassigned, and calls a method through it. Ask the unassigned slot for its length, and you get NullPointerException — the reference world’s fence. The fix is assignment: aim the arrow at a real string first. And the exercise set walks the whole bill, with a diagram of both worlds.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — two names, one array',
    text: 'Here is the trap, quietly drawn. Because km holds a reference, assignment copies the reference, not the row. Declare a second int[] variable and assign km to it. What do you have now? Two names sharing ONE array of five slots. Write 500 through the new name, and km[0] reads 500 too — nothing was copied, so nothing else changed. **Aliasing** — two names sharing one object — is a feature when two views of one ledger are wanted, and a bug the day a copy was assumed. The bench sells a real copy: Arrays.copyOf(km, km.length) builds a fresh row holding the same five values. Chapter 6’s collections will reopen this honesty at a larger scale — the growing list is still an object behind a reference.',
  },
  {
    kind: 'heading',
    text: 'The two-dimensional walk: the trips grid',
  },
  {
    kind: 'para',
    text: 'The club’s history wants two directions at once. The ledger asks who. The season asks who and when: three trails, two years, six numbers of history. The **two-dimensional array** — a table with rows and columns — holds that. Three rows for the trails, in the club’s standing order: Kalsubai, Rajgad, Harishchandragad. Two columns for the years: 2025 and 2026. The initializer is written row by row: {7, 5}, then {2, 4}, then {2, 3}. Indexing takes two bracket pairs now, row first, column second, both counting from zero — trips[0][1] is row 0, column 1: Kalsubai, 2026, the value 5. The first index names the trail. The second names the year. And the pair names exactly one cell.',
  },
  {
    kind: 'para',
    text: 'Now Java’s honest secret about two dimensions: there are no two-dimensional arrays. What the language offers is a one-dimensional array whose elements are themselves arrays — an **array of arrays**, a lunchbox that holds three smaller trays. trips is a 3-slot array whose slots are int[] rows. trips[r] is not a number. It is a whole row — an honest array with its own length — and trips[r][c] dives into that row’s slot c. The truth has consequences, and every one is useful. A row is assignable: an int[] variable can hold trips[0] alone. A row is printable: the bench’s toString dumps a row like any array. The lengths have two floors: trips.length counts the rows, trips[0].length counts row 0’s columns. And nothing in the language forces the rows to share a length. That legality is called the **jagged array** — rows with different lengths — and the next section prices it honestly.',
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
    caption: 'The trips grid with its two rails. Three trail rows cross two year columns — Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3}. The 2026 column is tinted emerald, and trips[0][1] = 5 sits in it. The right rail sums each row (12, 6, 5). The bottom rail sums each column (2025: 11, 2026: 12 — the ch.1 pin of 12 trips held). The corner holds the grand 23. The witness panel restates every census this section walks.',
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
    note: 'the double entry: sum by columns or sum by rows — either way the grand is 23. A total that changes with the direction of the walk is not a census.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Two-dimensional array',
        def: 'An array whose elements are themselves arrays — a table, when every row has the same length. Declared with two bracket pairs, and indexed row first, column second.',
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
    text: 'Two crafts remain before the lesson can close its books. The first is the order question. The same six cells support two honest traversal orders, and the examination boards care about both by name. The second is the input question. Rosters do not arrive as literals in source files. They arrive at keyboards. And Java’s console reader has a census of its own — including one trap so famous it deserves its own diagram. The traversal walk comes first.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TRAVERSAL PAIR: the same trips grid walked      */
/* row-major (left, blue) and column-major (right, violet); visit      */
/* badges 1…6, step arrows between neighbours, elbow arcs for wraps.   */
/* ------------------------------------------------------------------ */

function jav24TraverseSvg(): string {
  const parts: string[] = []
  const gridVals = [
    [7, 5],
    [2, 4],
    [2, 3],
  ]
  parts.push(`<svg viewBox="0 0 800 352" role="img" aria-label="The traversal pair over the same trips grid. Left, row-major: badges number the visits 1 to 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major: the same six cells visited column by column, printing 7 2 2 5 4 3. Elbow arcs mark the wrap from the end of one row down to the next row, and the jump from the bottom of one column up to the top of the next. Either order sums to the same grand 23 — the visits change, the grid does not.">`)
  parts.push(`<defs><marker id="j24tBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="j24tViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="168" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">row-major — rows outer</text>`)
  parts.push(`<text x="564" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">column-major — columns outer</text>`)
  const leftBadges = [
    [1, 2],
    [3, 4],
    [5, 6],
  ]
  const rightBadges = [
    [1, 4],
    [2, 5],
    [3, 6],
  ]
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const lx = 64 + c * 104
      const ly = 76 + r * 56
      parts.push(`<rect x="${lx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${lx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${lx + 16}" cy="${ly + 16}" r="11" fill="#2563eb"/>`)
      parts.push(`<text x="${lx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${leftBadges[r][c]}</text>`)
      const rx = 460 + c * 104
      parts.push(`<rect x="${rx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${rx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${rx + 16}" cy="${ly + 16}" r="11" fill="#7c3aed"/>`)
      parts.push(`<text x="${rx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rightBadges[r][c]}</text>`)
    }
  }
  parts.push(`<line x1="93" y1="92" x2="169" y2="92" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="148" x2="169" y2="148" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="204" x2="169" y2="204" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,92 L 288,92 L 288,58 L 148,58 L 148,130" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,150 L 288,150 L 288,254 L 100,254 L 100,245" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="476" y1="105" x2="476" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="476" y1="161" x2="476" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="105" x2="580" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="161" x2="580" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<path d="M 476,219 L 476,254 L 688,254 L 688,58 L 584,58 L 584,78" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<text x="168" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 5 2 4 2 3</text>`)
  parts.push(`<text x="168" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">rows outer — finish a row, then step down</text>`)
  parts.push(`<text x="564" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 2 2 5 4 3</text>`)
  parts.push(`<text x="564" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">columns outer — finish a column, then step right</text>`)
  parts.push(`<circle cx="400" cy="160" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="165" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">vs</text>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">the same six cells · the same six values · the same grand 23 — only the order of the visits changes</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FOR-EACH vs INDEXED LOOP PLATE: the index hand */
/* (position held, value fetched) above the value hand (value held,    */
/* no index row at all).                                              */
/* ------------------------------------------------------------------ */

function jav24ForeachSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 378" role="img" aria-label="The for-each versus indexed loop plate. Top plate, the indexed for loop — the index hand: five cells with values 412, 265, 388, 154, 301 and an index row 0 to 4 beneath them; an arrow points up at index 2, labelled the index hand i = 2, with km of i fetching 388. Bottom plate, the for-each loop — the value hand: the same five cells with no index row at all; a chip labelled k = 388 sits on the third cell, holding the value itself. The indexed loop owns positions; the for-each never creates one.">`)
  parts.push(`<defs><marker id="j24fBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the indexed for — the index hand</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    parts.push(`<rect x="${cx}" y="52" width="88" height="48" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${i}</text>`)
  }
  parts.push(`<line x1="400" y1="152" x2="400" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#j24fBlue)"/>`)
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the index hand: i = 2 — the position is yours</text>`)
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">km[i] fetches the value: 388</text>`)
  parts.push(`<line x1="40" y1="214" x2="760" y2="214" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<text x="400" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the for-each — the value hand</text>`)
  parts.push(`<rect x="366" y="250" width="68" height="22" rx="11" fill="#7c3aed"/>`)
  parts.push(`<text x="400" y="265" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">k = 388</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    const hot = i === 2
    parts.push(`<rect x="${cx}" y="280" width="88" height="48" fill="#7c3aed" fill-opacity="${hot ? 0.12 : 0}" stroke="${hot ? '#7c3aed' : '#64748b'}" stroke-width="${hot ? 2 : 1.5}"/>`)
    parts.push(`<text x="${cx + 44}" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${hot ? '#7c3aed' : '#1e293b'}">${values[i]}</text>`)
  }
  parts.push(`<text x="400" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the value hand: k = 388 — the index never exists</text>`)
  parts.push(`<text x="400" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no position to print · no backwards walk · no early stop</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TWO WORLDS INSIDE THE BRACKETS: an int[]      */
/* whose slots hold the numbers, against a String[] whose slots hold   */
/* arrows to objects — one slot still null and priced.                 */
/* ------------------------------------------------------------------ */

function jav24RefSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 296" role="img" aria-label="The two worlds inside the brackets. Left, int[] km — the value world: five slots holding 412, 265, 388, 154 and 301, each slot holding the number itself; reading km of 0 copies the 412 out. Right, String[] trails — the reference world: three slots each holding an arrow aimed at a String object — Kalsubai and Rajgad exist, the third slot was never assigned and holds null, its object slot empty. The strip below prices the null slot: a method call through it throws NullPointerException; the fix is assignment first.">`)
  parts.push(`<defs><marker id="j24rViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two worlds inside the brackets — values in the slots, or arrows</text>`)
  parts.push(`<text x="194" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">int[] km — the value world</text>`)
  parts.push(`<rect x="24" y="68" width="340" height="116" rx="8" fill="#2563eb" fill-opacity="0.06" stroke="#2563eb" stroke-width="1.5"/>`)
  for (let i = 0; i < 5; i++) {
    const cx = 29 + i * 66
    parts.push(`<rect x="${cx}" y="84" width="62" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 31}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
  }
  parts.push(`<text x="194" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds the number itself</text>`)
  parts.push(`<text x="194" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reading the first slot copies the 412 out</text>`)
  parts.push(`<text x="606" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">String[] trails — the reference world</text>`)
  parts.push(`<rect x="436" y="68" width="340" height="116" rx="8" fill="#7c3aed" fill-opacity="0.06" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<rect x="452" y="76" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="93" x2="570" y2="93" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="76" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Kalsubai</text>`)
  parts.push(`<rect x="452" y="114" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="131" x2="570" y2="131" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="114" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="135" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Rajgad</text>`)
  parts.push(`<rect x="452" y="152" width="100" height="34" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="502" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#dc2626">null</text>`)
  parts.push(`<rect x="576" y="152" width="120" height="34" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="636" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no object</text>`)
  parts.push(`<text x="606" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds an arrow — a reference</text>`)
  parts.push(`<text x="606" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the third slot was never assigned: null</text>`)
  parts.push(`<line x1="400" y1="60" x2="400" y2="226" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<rect x="40" y="232" width="720" height="52" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the null slot is priced: a method call through it throws NullPointerException</text>`)
  parts.push(`<text x="400" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fix is assignment first — aim the arrow at a real string — then call through it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SCANNER NEWLINE TRAP: the buffer drawn as     */
/* character cells; three calls consume exactly their shares.          */
/* ------------------------------------------------------------------ */

function jav24ScanSvg(): string {
  const parts: string[] = []
  const chars: [string, boolean][] = [
    ['3', false],
    ['4', false],
    ['nl', true],
    ['P', false],
    ['u', false],
    ['n', false],
    ['e', false],
    ['nl', true],
  ]
  parts.push(`<svg viewBox="0 0 800 272" role="img" aria-label="The Scanner newline trap, drawn on the input buffer. The buffer holds the characters 3, 4, newline, P, u, n, e, newline — the member typed 34, pressed Enter, typed Pune, pressed Enter. Three bars under the cells show what each call consumes: in.nextInt consumes the 3 and the 4 and stops before the newline, returning 34; the very next in.nextLine consumes only the leftover newline and returns the empty string; a further in.nextLine finally returns Pune. The strip below gives the idiom: after a number, spend one nextLine to clear the newline, then read the real line.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the newline trap — what each call consumes from the buffer</text>`)
  parts.push(`<text x="184" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the input buffer, as typed</text>`)
  for (let i = 0; i < 8; i++) {
    const cx = 40 + i * 36
    const nl = chars[i][1]
    parts.push(`<rect x="${cx}" y="76" width="36" height="44" fill="${nl ? '#d97706' : '#e2e8f0'}" fill-opacity="${nl ? 0.15 : 1}" stroke="${nl ? '#d97706' : '#64748b'}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 18}" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${nl ? 12 : 13}" font-weight="600" fill="${nl ? '#d97706' : '#1e293b'}">${chars[i][0]}</text>`)
  }
  parts.push(`<rect x="40" y="128" width="72" height="8" fill="#2563eb"/>`)
  parts.push(`<rect x="112" y="128" width="36" height="8" fill="#d97706"/>`)
  parts.push(`<rect x="148" y="128" width="180" height="8" fill="#059669"/>`)
  parts.push(`<text x="184" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nl = the newline character</text>`)
  parts.push(`<text x="184" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">typed when the member presses Enter</text>`)
  const rows: [string, string, string][] = [
    ['in.nextInt()', 'returns 34 — digits, then it stops', '#2563eb'],
    ['in.nextLine()', 'the empty string — just the newline', '#d97706'],
    ['in.nextLine()', 'Pune — the real line, at last', '#059669'],
  ]
  for (let i = 0; i < 3; i++) {
    const cy = 70 + i * 40
    parts.push(`<rect x="368" y="${cy}" width="150" height="32" rx="6" fill="${rows[i][2]}"/>`)
    parts.push(`<text x="443" y="${cy + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${rows[i][0]}</text>`)
    parts.push(`<text x="530" y="${cy + 21}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i][1]}</text>`)
  }
  parts.push(`<rect x="40" y="196" width="720" height="64" rx="8" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the idiom: after a number, spend one nextLine to clear the newline — then read the real line</text>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">without it, the first line read returns the empty string and the roster silently loses its line</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24c: Block[] = [
  {
    kind: 'heading',
    text: 'Two orders, one grid: the craft of traversal',
  },
  {
    kind: 'para',
    text: 'A **traversal** — a chosen order for visiting every element of a structure — earns its name because a grid supports more than one honest order. Ask the small question first: in what order shall I walk? The **row-major traversal** makes rows the outer loop. It finishes row 0’s two values, steps down to row 1, then row 2 — visiting 7, 5, 2, 4, 2, 3 in that order. The **column-major traversal** makes columns the outer loop. It finishes the whole 2025 column top to bottom, then the 2026 column — visiting 7, 2, 2, 5, 4, 3. The same six cells. The same six values. The same grand 23 — only the order of the visits changes. And the order is not decoration. A row-sum census reads naturally in row-major, because one sweep of the inner loop is one row. A column census reads naturally in column-major, for the mirrored reason.',
  },
  {
    kind: 'algorithm',
    title: 'the row-major walk — rows outer',
    lines: [
      { code: 'for (int r = 0; r < trips.length; r++) {', note: 'r visits the rows: 0, 1, 2 — the outer loop owns the trail' },
      { code: '    for (int c = 0; c < trips[r].length; c++) {', note: 'for EACH row, c sweeps that row’s columns — the inner loop finishes a whole row before r steps down' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 5 2 4 2 3 — six values, three rows of two' },
      { code: '    }', note: 'the inner loop closes — one row is done' },
      { code: '    System.out.println();', note: 'one line per row — the grid prints the way it is stored' },
      { code: '}', note: 'the outer loop closes — all six cells visited exactly once' },
    ],
    note: 'output: 7 5 / 2 4 / 2 3 — and the row census reads off each line: 7 + 5 = 12, 2 + 4 = 6, 2 + 3 = 5',
  },
  {
    kind: 'algorithm',
    title: 'the column-major walk — columns outer',
    lines: [
      { code: 'for (int c = 0; c < trips[0].length; c++) {', note: 'c visits the columns: 0 (2025), 1 (2026) — the outer loop owns the year' },
      { code: '    for (int r = 0; r < trips.length; r++) {', note: 'for EACH column, r sweeps its rows top to bottom' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 2 2 5 4 3 — the same six cells, a different order' },
      { code: '    }', note: 'the inner loop closes — one column is done' },
      { code: '    System.out.println();', note: 'one line per column — 2025’s census line, then 2026’s' },
      { code: '}', note: 'the outer loop closes — every cell again, exactly once' },
    ],
    note: 'output: 7 2 2 / 5 4 3 — and the column census reads off each line: 7 + 2 + 2 = 11, then 5 + 4 + 3 = 12',
  },
  {
    kind: 'figure',
    caption: 'The traversal pair over the same trips grid. Left, row-major — blue badges number the visits 1 → 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major — violet badges number the same six cells visited column by column, printing 7 2 2 5 4 3. The dashed elbows mark the wraps: from a row’s end down to the next row’s start, and from a column’s bottom up to the next column’s top. Either order visits six cells once and sums to the same grand 23.',
    svg: jav24TraverseSvg(),
  },
  {
    kind: 'para',
    text: 'Two craft rules keep the walk honest on any grid, rectangular or not. First, the bounds have two floors. The outer loop tests r against trips.length — the number of rows. The inner loop tests c against trips[r].length — the length of THIS row. Second, the inner test must be re-asked for every row. Hard-coding row 0’s length inside the inner condition is the rectangular habit. It is correct only while every row matches row 0 — and silently wrong on the first jagged grid it meets. The row-length form trips[r].length never lies, because it asks each row for its own length on every single sweep. The extra comparison is cheap. The honesty is not.',
  },
  {
    kind: 'para',
    text: 'The jagged legality follows straight from the arrays-of-arrays truth. Each row is a separately created array. So nothing in the language forces equal lengths. Suppose the club had logged a third year for Kalsubai only. That one row could hold three values while its siblings held two — and the array would be perfectly legal. Every walk of such a grid must ask each row its own length. Every sum must accumulate row by row, never by an assumed rectangle. The examination craft loves the jagged grid for exactly this reason. The rectangular assumption compiles happily and lies quietly. The row-length honesty costs one clause and never lies.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP craft — units 6 and 7 own this seat',
    text: 'The AP Computer Science A units 6 and 7 examine exactly this lesson. Their list: array creation and traversal, the enhanced for, the 2D grid, the row sum, the column sum, and the out-of-bounds trap. Here are the standing question shapes. A nested pair whose bounds must be verified floor by floor. A row-sum accumulator that must be reset OUTSIDE the inner loop. A column-sum walk with the two loops swapped. And the index-swap trap — writing the column index where the row index belongs — which on a square grid compiles and quietly reads the transpose. Predict-the-output is the signature form: walk the loops by hand, one visit at a time, exactly as the badges in the figure number them. The OCA and OCP registers add their own staple: arrays expose length as a field, and String answers length(). The exams love setting the three spellings against one another.',
  },
  {
    kind: 'heading',
    text: 'The IO census: the roster at the keyboard',
  },
  {
    kind: 'para',
    text: 'Every array so far was born as a literal inside the source. Honest — but not how clubs actually run. The roster arrives at a keyboard, one line at a time. Java’s console reader is the **Scanner** class — a helper that reads what a person types. It is constructed attached to the standard input stream — the keyboard — and it consumes typed text token by token. The class lives in java.util, so the file’s first lines pay the import toll. The method census is short, and worth memorising as a census. next() reads one whitespace-delimited word. nextInt() reads a number’s digits and converts them to an int. nextDouble() does the same for the double world. nextLine() reads everything up to the end of the line, spaces included. There are also the lookahead questions — hasNext and hasNextInt — that ask without consuming. They join the story when the club starts reading input it cannot fully trust.',
  },
  {
    kind: 'algorithm',
    title: 'the keyboard census — one member, honestly read',
    lines: [
      { code: 'import java.util.*;', note: 'Scanner lives in java.util — the import toll, paid once at the top' },
      { code: 'Scanner in = new Scanner(System.in);', note: 'attach the reader to the standard input stream — the keyboard' },
      { code: 'System.out.print("Name: "); String name = in.next();', note: 'one word, whitespace-delimited: Asha' },
      { code: 'System.out.print("Age: "); int age = in.nextInt();', note: 'digits read and converted: 34 — and the newline after them is left unconsumed' },
      { code: 'in.nextLine();', note: 'the clearing call: spend the leftover newline before it betrays the next read' },
      { code: 'System.out.print("City: "); String city = in.nextLine();', note: 'the whole line, spaces included: Pune' },
      { code: 'System.out.printf("Roster: %s · %d · mean %.2f", name, age, 304.0);', note: 'the three codes: %s the string, %d the integer, %.2f the two-decimal mean' },
    ],
    note: 'one report line: Roster: Asha · 34 · mean 304.00',
  },
  {
    kind: 'table',
    caption: 'the console session — prompts, typed answers, and the call that consumes each',
    head: ['The console shows', 'The member types', 'The call that consumes it'],
    rows: [
      ['Name: ', 'Asha', 'in.next() — one whitespace-delimited word'],
      ['Age: ', '34', 'in.nextInt() — digits, converted, newline left behind'],
      ['City: ', 'Pune', 'in.nextLine() — after the clearing call, the line is real'],
      ['Roster: Asha · 34 · mean 304.00', '—', 'printf with %s · %d · %.2f'],
    ],
  },
  {
    kind: 'para',
    text: 'The clearing call in the algorithm is this lesson’s famous trap, paid in advance. Watch the buffer closely. nextInt() stops at the first character that cannot belong to a number. So the newline the member typed after 34 is left sitting in the buffer, unconsumed. Now let the very next call be nextLine(). That call does exactly what it promises — reads to the end of the current line. But the current line is already over. All that remains of it is the leftover newline. So the call consumes that newline and returns the empty string, and the member’s city has vanished into a character nobody wanted. Nothing throws. The roster just loses a line — which is worse, because it fails quietly. Two cures are idiomatic. Cure one: spend one extra nextLine() after the number, deliberately, commented as the clearing call — the algorithm’s fifth line. Cure two: read whole lines only, and convert on the string side — the lesson 2.3 walk. Hand the line to Integer.parseInt, whose NumberFormatException risk that lesson already named for text that is not a number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The newline trap — numbers stop before the line ends',
    text: 'Here is the rule in one line: number-reading methods stop before the newline; nextLine() consumes it. Mix them in the wrong order — a number read followed by a line read — and the line you wanted comes back as the empty string. The bug is silent. Nothing throws. The roster simply loses a line, and the loss surfaces far from its cause. The fix is one deliberate nextLine() after any number that is followed by a line read. And the exercise set draws the buffer itself, cell by cell, so you can watch each call consume exactly its share.',
  },
  {
    kind: 'para',
    text: 'The output side has two speeds, and the club has used the slow one since chapter 1. println prints its text and ends the line. The fast one is **printf** — a printer that formats as it goes and does NOT end the line. The first argument is the format string: literal text plus conversion codes, each beginning with a percent sign. Every further argument replaces one code, in order. Three codes carry this club’s reports. %d carries a decimal integer — a single fetch of 412. %s carries a string — a name, a city. %.2f carries a floating-point value forced to two decimal places. The mean that printed as 304.0 in the plain world prints as 304.00 under the code — the census line the ledger always wanted. Widths and flags sit on the same bench. A width pads the field. The comma flag groups thousands, turning the season sum into 1,520.00. And String.format is the same engine returning the string instead of printing it — the format walk lesson 2.3 already met.',
  },
  {
    kind: 'table',
    caption: 'the printf census — three codes carry the report',
    head: ['Code', 'Carries', 'The call', 'Prints'],
    rows: [
      ['%d', 'a decimal integer', 'printf("%d", 412)', '412'],
      ['%s', 'a string', 'printf("%s", "Asha")', 'Asha'],
      ['%.2f', 'a float, two decimals', 'printf("%.2f", 304.0)', '304.00'],
      ['%,.2f', 'grouped, two decimals', 'printf("%,.2f", 1520.0)', '1,520.00'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'An heirloom from C',
    text: 'The f in printf is older than Java. The method follows the formatting conventions of the C standard library — a lineage the ground itself calls venerable. Java inherited the little language deliberately: the codes, the flags, the field widths — all inherited, in exchange for never writing a formatting loop by hand. Scanner is the younger partner, arriving with Java 5 to give the console a token reader. When you meet percent codes in C, or in another language’s standard library, you are not learning a second dialect. You are meeting a family heirloom that Java decided was too good to reinvent.',
  },
  {
    kind: 'heading',
    text: 'The fixed-size home',
  },
  {
    kind: 'para',
    text: 'Look back at what the club now owns. One variable names five kilometres. One grid names six numbers of history. One reader accepts the roster at the keyboard. One formatter prints the mean as 304.00. This is the chapter’s promise kept — the fundamental structures are fundamental because everything later stands on them. And the home has a law stamped in its foundation: the length is fixed at creation. That honesty is about to be tested, not abandoned. Chapter 5’s exceptions will formalize what you already met at the fence — ArrayIndexOutOfBoundsException is an exception, and the machinery behind it is a chapter of its own. Chapter 6’s collections will offer the growing list — an array wearing a growth mechanism. The choice between fixed and growing becomes an engineering decision, and the club will make it with open eyes.',
  },
  {
    kind: 'para',
    text: 'The next lesson gives this data its algorithmic spine. The linear search walks the km array probe by probe until it finds Chetan’s 388. The binary search halves the sorted ledger. The sorts re-seat it pass by pass. The recursion sums it in five calls. Every one of those algorithms is a loop you already own, aimed at an array you already know. That is why this seat came first and the spine comes second. The data home is built. The spine moves in next.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s ledger lives as int[] km = {412, 265, 388, 154, 301};. Which statement is true?',
        options: [
          'km[1] holds 412, because the first element sits at index 1.',
          'The array can grow to six slots for next season by assigning a new length to km.length.',
          'km[5] throws ArrayIndexOutOfBoundsException, because the valid indices are 0 through 4.',
          'km[4] holds 412 — Asha’s count — at the array’s last slot.',
          'The length is read by calling km.length(), just as a String answers length().',
        ],
        answer: 2,
        explain: 'Option 2 is the fence law. The array has length 5, so the valid indices run 0 … 4. Asking for slot 5 throws ArrayIndexOutOfBoundsException at run time — the fence, not a guess. Option 0 miscounts: the first element sits at index 0, and km[1] holds Bala’s 265. Option 1 breaks the honest size law: the length is fixed at creation, no assignment can change it, and growth means a new array or chapter 6’s collections. Option 3 swaps the ends: km[4] holds Esha’s 301; Asha’s 412 lives at km[0]. Option 4 confuses the spellings: arrays expose length as a field — km.length, no parentheses — while length() is the method String answers.',
      },
      {
        q: 'The season matrix is declared as three trail rows — Kalsubai, Rajgad, Harishchandragad — crossing two year columns, 2025 and 2026, holding {7, 5}, {2, 4}, {2, 3}. What is trips[0][1]?',
        options: [
          '5 — Kalsubai’s trip count for 2026.',
          '7 — Kalsubai’s trip count for 2025.',
          '4 — Rajgad’s trip count for 2026.',
          '12 — the whole 2026 column, returned as one value.',
          'The expression fails to compile, because a 2D array is indexed with one bracket pair, not two.',
        ],
        answer: 0,
        explain: 'Option 0 is right. The first index names the row — 0 is Kalsubai. The second names the column — 1 is 2026. That cell holds 5. Option 1 is off by a column: index 1 is the second column, 2026; the 7 for 2025 sits at trips[0][0]. Option 2 is off by a row: Rajgad is row 1, and its 2026 count is trips[1][1] = 4. Option 3 expects an aggregate, but two indexes select exactly one cell — the column total 12 is a loop’s work (5 + 4 + 3), never a single fetch. Option 4 invents a syntax error: two bracket pairs is precisely the 2D indexing form, and both indexes are required.',
      },
      {
        q: 'The same matrix holds the club’s honest history. What is the 2025 column census — the sum of the first column?',
        options: [
          '12 — the two years share the same total.',
          '23 — the grand total across both years.',
          '6 — Rajgad’s row sum can stand in for the column.',
          '11 — the honest year before: 7 + 2 + 2.',
          '10 — the number of trips the ledger lost.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned census. The 2025 column holds Kalsubai’s 7, Rajgad’s 2 and Harishchandragad’s 2, and 7 + 2 + 2 = 11 trips. Option 0 names the wrong year: 12 is the 2026 column (5 + 4 + 3) — the ch.1 pin of 12 trips held for 2026, not 2025. Option 1 jumps to the whole story: 23 is the grand total, 11 + 12 across both columns. Option 2 reads sideways: 6 is Rajgad’s row sum (2 + 4), a row, not a column. Option 4 counts nothing in the ledger — no trips were lost, and the honest arithmetic gives 11.',
      },
      {
        q: 'A roster program runs a Scanner on System.in, reads a member’s age with nextInt(), and then immediately reads a city with nextLine(). The member types 34, presses Enter, then types Pune and presses Enter again. What does the nextLine() call return?',
        options: [
          'Pune — the scanner skips empty leftovers and finds the next real line.',
          '34 — the line reader re-reads the number still sitting in the buffer.',
          'An exception — leftover input cannot be consumed twice.',
          'The empty string — nextInt() consumed 34 and stopped before the newline, so nextLine() meets only that newline and returns what remains of the line: nothing.',
          'null — no text object was typed after the number.',
        ],
        answer: 3,
        explain: 'Option 3 traces the buffer honestly. nextInt() stops at the first character that cannot belong to a number, leaving the newline unconsumed. The next nextLine() then reads to the end of the current line — and the current line is already over — so it returns the empty string. Option 0 invents a skip the class never promised: the scanner does not look ahead past the newline on its own. Option 1 double-counts: the digits are gone once nextInt() consumed them. Option 2 overstates the damage: nothing throws — the failure is silent, which is what makes the trap famous. Option 4 mistakes an empty string for no object: nextLine() returns a real, empty String, not null. The cure is the clearing call — one deliberate nextLine() after the number — or reading whole lines and converting with the string side’s parse walk.',
      },
      {
        q: 'The season report wants the mean in fixed decimal form. What does System.out.printf with the format text "Mean km: %.2f" and the value 304.0 print?',
        options: [
          'Mean km: 304.0 — one decimal, the plain print form.',
          'Mean km: 304 — the fraction is dropped, as with the integer code.',
          'Mean km: 304.00 — two decimals, exactly as the code asks.',
          'Mean km: 3.04e+02 — the float code switches to scientific form.',
          'Mean km: 304,00 — the group separator replaces the decimal point.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned verdict. %.2f forces two decimal places, so 304.0 prints as 304.00 — the census line the ledger wanted. Option 0 describes plain printing, which keeps the shortest form — 304.0. Option 1 describes truncation, but the integer code %d would not even accept the double; the two-decimal code rounds the display, it never drops the fraction. Option 3 invents a switch the code does not make: scientific form needs a different conversion character, and %.2f is fixed-point by definition. Option 4 confuses the comma flag with the decimal separator: the flag groups thousands — 1,520.00 — and the decimal point stays a point.',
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
            q: 'The ledger array is int[] km = {412, 265, 388, 154, 301};. Without running anything, state (a) the array’s length, (b) km[0] and its owner, (c) km[4] and its owner, (d) what km[5] does, and (e) the sum, mean, maximum and minimum of the five values.',
            solution: [
              'Take the declaration as the club keeps it: five literals in roster order — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301 — so the length is counted and fixed at 5.',
              'So, the ends of the fence: km[0] holds 412, Asha’s count, and km[4] holds 301, Esha’s count — the first index is 0 and the last is length − 1 = 4.',
              'Now, the fence itself: km[5] names no slot — the valid indices are 0 through 4 — so the runtime throws ArrayIndexOutOfBoundsException rather than guessing.',
              'Check the aggregate census: the running sum builds 412, 677, 1,065, 1,219 and lands at 1,520; divided by 5 that is the mean 304.0, computed in the double world.',
              'Hence the full read: length 5 · km[0] = 412 (Asha) · km[4] = 301 (Esha) · km[5] throws · sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).',
            ],
            answer: 'Length 5; km[0] = 412 (Asha); km[4] = 301 (Esha); km[5] throws ArrayIndexOutOfBoundsException; sum 1,520 · mean 304.0 · max 412 · min 154.',
          },
          {
            q: 'A club report can print the ledger two ways: the indexed for, which owns a position, and the enhanced for — for each int k in km — which owns only a value. (a) List, in order, the five values the enhanced for visits. (b) Name two tasks the indexed loop can do that the for-each cannot.',
            solution: [
              'Take the walker’s one promise: the for-each visits the slots in slot order, holding each VALUE in turn and never creating an index.',
              'So, the visit order is the ledger’s own order: 412, then 265, then 388, then 154, then 301 — five visits, and the walk ends when the slots do.',
              'Now, the indexed loop’s extra powers: it holds i, so it can print the position beside the value — 0 with 412, 1 with 265, and so on — a task the value hand cannot do at all.',
              'Check a second power: the index can be steered — walk backwards from 4 to 0, stop after the third visit, or touch every other slot — none of which a walker without an index can manage.',
              'Hence: the for-each prints 412 265 388 154 301 in that fixed order; the indexed loop alone can report positions and steer the walk — backwards, early-stopped, or by steps.',
            ],
            answer: 'The for-each visits 412, 265, 388, 154, 301 in slot order; the indexed loop alone can print each position and steer the walk — backwards, partial, or by steps.',
            figures: [
              {
                caption: 'The for-each versus indexed loop plate. Above, the index hand: the index row 0 … 4 beneath the cells, with i = 2 pointing up and km[i] fetching 388. Below, the value hand: a chip holding k = 388 rests on the third cell, and there is no index row at all.',
                svg: jav24ForeachSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The bench is called: the sort from the utility class runs on the ledger {412, 265, 388, 154, 301}. (a) What does the one-call dump print afterwards? (b) Whose counts sit at index 0 and index 4 after the sort? (c) Does the sort change the season total?',
            solution: [
              'Take the pinned re-seating: the sort orders the five values ascending — 154, 265, 301, 388, 412 — the same five values, new seats.',
              'So, the one-call dump wraps them in brackets and commas: [154, 265, 301, 388, 412] — a string, produced without writing a loop.',
              'Now, the ends: index 0 holds 154, Divya’s count, and index 4 holds 412, Asha’s — the minimum and maximum have swapped ends with nobody in between moved out of order.',
              'Check the total: sorting re-seats values, it never changes them, so the sum stays 1,520 and the mean stays 304.0 — order is free, values are not.',
              'Hence: [154, 265, 301, 388, 412]; Divya at index 0, Asha at index 4; and the season total is untouched at 1,520.',
            ],
            answer: '[154, 265, 301, 388, 412] — Divya’s 154 at index 0, Asha’s 412 at index 4; the sum stays 1,520, because sorting re-seats values without changing them.',
          },
          {
            q: 'Write the season matrix — three trail rows (Kalsubai, Rajgad, Harishchandragad) crossing two year columns (2025, 2026) with the values {7, 5}, {2, 4}, {2, 3} — and compute (a) trips[0][1] and what it names, (b) the 2026 column census, (c) the 2025 column census, (d) the three row sums, and (e) the grand total, verified both ways.',
            solution: [
              'Take the grid as stored: row 0 is Kalsubai {7, 5}, row 1 is Rajgad {2, 4}, row 2 is Harishchandragad {2, 3} — row index first, column index second, both from zero.',
              'So, the single fetch: trips[0][1] is row 0 (Kalsubai), column 1 (2026): the value 5.',
              'Now, the columns: 2026 gathers 5 + 4 + 3 = 12 trips — the ch.1 pin of 12 trips held — while 2025 gathers 7 + 2 + 2 = 11, the quieter year before.',
              'Check the rows: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5 — three row sums along the right rail.',
              'Hence the grand total both ways: 12 + 6 + 5 = 23 across the rows, and 11 + 12 = 23 down the columns — the double entry agrees, as a census must.',
            ],
            answer: 'trips[0][1] = 5 (Kalsubai, 2026) · 2026 column 12 (the ch.1 pin held) · 2025 column 11 · row sums 12, 6, 5 · grand 23 — and 12 + 6 + 5 = 23 = 11 + 12.',
          },
          {
            q: 'The club drafts two arrays: the ledger int[] km with the five counts, and a trail-name array of three slots with the first two assigned — Kalsubai at slot 0, Rajgad at slot 1 — and the third left as created. (a) What do the slots of each array hold? (b) What exactly happens on a method call through the third name slot? (c) Why can the ledger’s world never fail that way?',
            solution: [
              'Take the element types as the law: an int array holds values, so the ledger’s five slots hold the numbers 412, 265, 388, 154, 301 themselves; a String array holds references, so the name array’s slots hold arrows.',
              'So, the name array’s census: slot 0 aims at the Kalsubai string, slot 1 aims at the Rajgad string — and slot 3? no: slot 2 was never assigned, so it holds the default null: an arrow aimed at nothing.',
              'Now, the price: a method call through the unassigned slot — asking it for its length — follows an arrow that does not exist, and the runtime answers NullPointerException.',
              'Check the fix: assignment first — aim slot 2 at a real string — after which every call through the slot has an object to land on.',
              'Hence the divide: the ledger’s slots hold plain values, and reading one is plain arithmetic — there is no arrow to follow, so there is no arrow to be missing; the null price belongs to the reference world alone.',
            ],
            answer: 'The ledger’s slots hold the values themselves; the name array’s slots hold references — two aimed at String objects, the third still null, so a call through it throws NullPointerException; an int array has no references to dereference, so it cannot fail that way.',
            figures: [
              {
                caption: 'The two worlds inside the brackets. Left, the value world: five slots holding 412 through 301, the number in the slot itself. Right, the reference world: three slots holding arrows — two aimed at the Kalsubai and Rajgad strings, the third dashed and null with an empty object slot beside it.',
                svg: jav24RefSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The season grid is walked twice with nested loops: rows outer, then columns outer. (a) Write the exact sequence of the six values each walk prints. (b) Show that both walks reach the same total. (c) Why does the row-sum census read naturally in the first order but awkwardly in the second?',
            solution: [
              'Take the row-major walk: finish row 0 before stepping down — 7, 5, then 2, 4, then 2, 3 — six visits, one row at a time.',
              'So, the print sequence is 7 5 2 4 2 3; the column-major walk instead finishes each column top to bottom — 7, 2, 2, then 5, 4, 3 — printing 7 2 2 5 4 3.',
              'Now, the totals: the first order adds 7 + 5 + 2 + 4 + 2 + 3 = 23; the second adds 7 + 2 + 2 + 5 + 4 + 3 = 23 — addition does not care about the itinerary, only about the passengers.',
              'Check the census shapes: in row-major, one sweep of the inner loop IS one row, so the row sums 12, 6, 5 fall out of three inner sweeps; in column-major, a row’s pieces are scattered across passes — Kalsubai’s 7 arrives on the first column sweep and its 5 only on the second — so a row sum must be gathered across two different passes.',
              'Hence: row-major prints 7 5 2 4 2 3, column-major prints 7 2 2 5 4 3, both total 23 — and the row census is natural in the first because the inner loop’s sweep is exactly a row, while in the second a row’s pieces are scattered across passes.',
            ],
            answer: 'Row-major prints 7 5 2 4 2 3; column-major prints 7 2 2 5 4 3; both sum to 23. The row sums (12, 6, 5) fall out of row-major inner sweeps; in column-major a row’s values are scattered across different passes.',
          },
          {
            q: 'A keyboard census reads one member: a Scanner on System.in, an age read with the number-reading call, then an immediate city read with the line-reading call. The member types 34, presses Enter, types Pune, presses Enter. (a) What does the city read return, and why — trace the buffer. (b) Give the one-line fix. (c) After the fix, the report prints with %s for the name Asha, %d for the 34, and the two-decimal code for the mean 304.0 — write the exact report line.',
            solution: [
              'Take the buffer as it stands after the typing: the characters 3, 4, newline, P, u, n, e, newline — two lines of input, one number and one city.',
              'So, the number call consumes the digits 3 and 4 and stops at the first character that cannot belong to a number: the newline is left behind, unconsumed.',
              'Now, the line call: it reads to the end of the current line — and the current line is already over, its only remainder being that leftover newline — so it returns the empty string, and Pune waits one call away.',
              'Check the fix: spend one deliberate line call right after the number — the clearing call — so the next line call meets the real line and returns Pune; the string-side alternative reads whole lines and converts with the parse walk, at the price of the format-exception risk.',
              'Hence the report line: the codes fill in order — the string Asha, the integer 34, and the mean forced to two decimals — printing Roster: Asha · 34 · mean 304.00.',
            ],
            answer: 'The empty string — the number call stopped before the newline, and the first line call consumed only that leftover; the fix is one clearing line call after the number; the report prints Roster: Asha · 34 · mean 304.00.',
            figures: [
              {
                caption: 'The newline trap drawn on the buffer: cells for 3, 4, newline, P, u, n, e, newline; the number call consumes 34 and stops, the next line call consumes only the newline and returns the empty string, and only a further line call returns Pune.',
                svg: jav24ScanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-a.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part A — the search-probes figure + the opening and the searching sections
// ---------------------------------------------------------------------------

function jav25ProbesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 320" role="img" aria-label="Two search shapes on the five-cell ledger. Left panel, linear search for 388: three probe arrows step across the cells 412, 265 and 388, the first two gray misses, the third an emerald hit at index 2, while the cells 154 and 301 are never visited. Right panel, binary search for 154 on the sorted ledger 154, 265, 301, 388, 412: probe one lights the middle cell 301 amber, the window halves from five cells to two, probe two lights the middle cell 154 in emerald, and the window collapses to one cell — two probes in all.">`)
  // shared text style constant
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  // ---- divider ----
  parts.push(`<line x1="372" y1="16" x2="372" y2="300" stroke="#e2e8f0" stroke-width="1"/>`)
  // ---- panel A: linear search ----
  parts.push(`<text x="24" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Linear search — find 388 (Chetan)</text>`)
  // probe numbers above cells 0..2
  parts.push(`<text x="52" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">1</text>`)
  parts.push(`<text x="114" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">2</text>`)
  parts.push(`<text x="176" y="56" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="#059669">3</text>`)
  // probe arrows down to cells 0..2
  parts.push(`<line x1="52" y1="60" x2="52" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="47,68 57,68 52,74" fill="#64748b"/>`)
  parts.push(`<line x1="114" y1="60" x2="114" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="109,68 119,68 114,74" fill="#64748b"/>`)
  parts.push(`<line x1="176" y1="60" x2="176" y2="70" stroke="#059669" stroke-width="1.5"/><polygon points="171,68 181,68 176,74" fill="#059669"/>`)
  // cells: 0,1 probed-miss · 2 hit · 3,4 untouched
  const cellA = (x: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="76" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="98" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  cellA(24, '#94a3b8', '', '412', '#ffffff')
  cellA(86, '#94a3b8', '', '265', '#ffffff')
  cellA(148, '#059669', '', '388', '#ffffff')
  cellA(210, '#e2e8f0', '#94a3b8', '154', '#1e293b')
  cellA(272, '#e2e8f0', '#94a3b8', '301', '#1e293b')
  // index labels
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${52 + 62 * i}" y="126" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  // annotations
  parts.push(`<text x="24" y="154" ${ff} font-size="12" fill="#334155">probes 1 and 2 miss: 412, then 265</text>`)
  parts.push(`<text x="24" y="174" ${ff} font-size="12" font-weight="600" fill="#059669">probe 3 hits 388 at index 2 — 3 comparisons</text>`)
  parts.push(`<text x="24" y="194" ${ff} font-size="12" fill="#334155">best case 412 at index 0: 1 comparison</text>`)
  parts.push(`<text x="24" y="214" ${ff} font-size="12" fill="#334155">worst case 154 at index 3: 4 comparisons</text>`)
  parts.push(`<text x="24" y="234" ${ff} font-size="12" fill="#334155">worst of all — target last or absent: 5</text>`)
  parts.push(`<text x="24" y="254" ${ff} font-size="12" fill="#64748b">the walk needs no sorted input</text>`)
  // ---- panel B: binary search ----
  parts.push(`<text x="392" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Binary search — find 154 (Divya), sorted</text>`)
  const cellB = (x: number, y: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="${y}" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="${y + 22}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  // row 1: the full sorted array, mid 2 probed (amber), discarded tail dimmed
  cellB(392, 60, '#e2e8f0', '#64748b', '154', '#1e293b')
  cellB(454, 60, '#e2e8f0', '#64748b', '265', '#1e293b')
  cellB(516, 60, '#d97706', '', '301', '#ffffff')
  cellB(578, 60, '#e2e8f0', '', '388', '#64748b')
  cellB(640, 60, '#e2e8f0', '', '412', '#64748b')
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${420 + 62 * i}" y="110" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="392" y="130" ${ff} font-size="12" fill="#334155">probe 1: mid 2 = 301 — 301 > 154, keep the left half</text>`)
  // row 2: the surviving two-cell window, mid 0 probed (hit)
  cellB(392, 148, '#059669', '', '154', '#ffffff')
  cellB(454, 148, '#e2e8f0', '#94a3b8', '265', '#1e293b')
  parts.push(`<text x="524" y="169" ${ff} font-size="12" fill="#64748b">window: cells 0 and 1</text>`)
  parts.push(`<text x="392" y="200" ${ff} font-size="12" font-weight="600" fill="#059669">probe 2: mid 0 = 154 — found at index 0</text>`)
  // row 3: the collapsed single cell
  cellB(392, 218, '#059669', '', '154', '#ffffff')
  parts.push(`<text x="462" y="239" ${ff} font-size="12" fill="#334155">window 5 cells → 2 → 1 — two probes in all</text>`)
  parts.push(`<text x="392" y="270" ${ff} font-size="12" fill="#64748b">the sorted precondition makes the halving honest</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'jav-arrays-io-census',
  number: '2.4',
  title: 'Arrays, 2D Arrays and the IO Census',
  concepts: [
    'the 1D walk: int[] km = {412, 265, 388, 154, 301} — fixed size at creation (the honest size law), 0-based indexing, km[5] → ArrayIndexOutOfBoundsException (the fence)',
    'the aggregate walk: sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya); the enhanced for-each; Arrays.toString and Arrays.sort (the utility bench)',
    'the two-worlds echo: an int[] holds VALUES, a String[] holds REFERENCES — the null slot priced',
    'the 2D walk (the AP craft): trips[3][2] = {{7, 5}, {2, 4}, {2, 3}} — trips[0][1] = 5 (Kalsubai 2026); the 2026 column 12 (ch.1’s pin held), the 2025 column 11, rows 12/6/5, grand 23',
    'row-major vs column-major traversal (the same 6 values, two orders); the row-length honesty trips[r].length; jagged rows legal',
    'the IO census: Scanner on System.in (nextInt, nextLine, the newline trap), println, printf with %d %s %.2f',
  ],
  objectives: [
    'declare, fill, and read the km array without ever touching the fence',
    'trace the aggregate census by hand: the sum, mean, max and min',
    'read the trips grid both ways: row sums first, then column sums, then the grand total',
    'predict the Scanner newline trap and name its one-line fix',
    'walk a 2D grid with nested loops and count every visit',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

