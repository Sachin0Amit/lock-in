import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ARRAY MEMORY MAP: five indexed cells with the    */
/* values 412/265/388/154/301, the index ruler 0…4 below, km[5] past    */
/* the fence with the exception card, and the aggregate census strip.  */
/* ------------------------------------------------------------------ */

function jav24ArraySvg(): string {
  const values = [412, 265, 388, 154, 301]
  const owners = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 372" role="img" aria-label="The array memory map for int[] km holding 412, 265, 388, 154, 301. Five cells in a row, one per member: Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301. The variable km is a dark card at the left pointing at the whole row. The index ruler beneath the cells reads 0 to 4. A dashed sixth cell past the fence marks km[5], which throws ArrayIndexOutOfBoundsException — index 5 out of bounds for length 5. The bottom strip states the aggregate census: sum 1,520, mean 304.0, max 412, min 154.">`)
  parts.push(`<defs><marker id="j24aBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">int[] km = {412, 265, 388, 154, 301}; — five slots, one fence</text>`)
  parts.push(`<rect x="20" y="84" width="104" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="72" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">km</text>`)
  parts.push(`<text x="72" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">int[] · length 5</text>`)
  parts.push(`<line x1="128" y1="116" x2="150" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#j24aBlue)"/>`)
  const x0 = 160
  const cw = 88
  for (let i = 0; i < 5; i++) {
    const cx = x0 + i * cw
    parts.push(`<rect x="${cx}" y="84" width="${cw}" height="64" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${owners[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${i}</text>`)
  }
  parts.push(`<text x="148" y="170" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">index</text>`)
  parts.push(`<rect x="600" y="84" width="88" height="64" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="644" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#94a3b8">?</text>`)
  parts.push(`<text x="644" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">5</text>`)
  parts.push(`<text x="380" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">valid indices 0 … 4 — the last index is length − 1</text>`)
  parts.push(`<text x="644" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">km[5] → throws</text>`)
  parts.push(`<rect x="20" y="212" width="760" height="60" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">ArrayIndexOutOfBoundsException — the fence at index 5</text>`)
  parts.push(`<text x="400" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Index 5 out of bounds for length 5 — the runtime checks every index against the length, every time</text>`)
  const chips: [string, string][] = [
    ['sum', '1,520'],
    ['mean', '304.0'],
    ['max', '412 · Asha'],
    ['min', '154 · Divya'],
  ]
  for (let i = 0; i < 4; i++) {
    const cx = 20 + i * 194
    parts.push(`<rect x="${cx}" y="296" width="178" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 89}" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${chips[i][0]}</text>`)
    parts.push(`<text x="${cx + 89}" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${chips[i][1]}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24a: Block[] = [
  {
    kind: 'heading',
    text: 'One variable, five numbers',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club has spent three lessons holding its numbers one at a time. Asha walked 412 kilometres this season, Bala 265, Chetan 388, Divya 154, Esha 301 — five honest values, five separate variables, each living alone. That was bearable while the questions were single-value questions: is this member past 300 kilometres, does that trail name contain the string gad. The season report asks five-value questions instead: what is the club’s total, who walked furthest, who least, and what is the mean? Answering those with loose variables means writing the same sentence five times — and rewriting all five sentences when the roster grows. The ledger wants to be one variable.',
  },
  {
    kind: 'para',
    text: 'Java’s answer is the array: a fixed-size sequence of values of a single declared type, created once, with a length that never afterwards changes. One name — km — now addresses the whole ledger, and the five counts live inside it as its elements, each reached by an integer index. This lesson is the chapter’s payoff seat. The one-dimensional array becomes the club’s ledger, the two-dimensional array becomes the season’s trail-by-year matrix, and the input–output census reads a roster from the keyboard and formats the report line. The loops of lesson 2.2 and the strings of lesson 2.3 were training for exactly this — data worth walking.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Array',
    text: 'An array is a data structure that stores a fixed number of values of one element type, chosen when the array is created. The length never changes; the values may be reassigned freely. Each element is reached by an integer index running from 0 to length − 1. An array of a primitive type holds the values themselves; an array of a reference type — of String, for instance — holds references to objects.',
  },
  {
    kind: 'para',
    text: 'Declare the ledger with the type first: int[] km. The element type int is followed by an empty bracket pair that says sequence of — the brackets belong to the type, which is why most Java programmers write int[] km rather than the C-flavoured int km[]; both are legal, but the first keeps the type and the variable name from sharing clothes. Creation then comes in two forms. The literal form counts for you: the braces hold the five counts in roster order, and the length — 5 — is fixed at that instant. The new form chooses a length and fills every slot with the element type’s default value: 0 for the numeric primitives, false for boolean, and null for the reference types — a default whose price this lesson will show honestly.',
  },
  {
    kind: 'algorithm',
    title: 'the ledger becomes one variable — two creation forms',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the literal form: five values in roster order — Asha 412 through Esha 301 — and the length 5 is counted and fixed at this instant' },
      { code: 'int[] spare = new int[5];', note: 'the new form: five slots, every one holding the int default 0 — the length is chosen, the values are not' },
      { code: 'System.out.println(km.length);', note: 'prints 5 — length is a field, not a method: no parentheses, ever' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [412, 265, 388, 154, 301] — the utility bench’s one-call dumper, met properly below' },
    ],
    note: 'both forms stamp the length forever: five slots, last index 4 — the array may be re-valued, never re-lengthened',
  },
  {
    kind: 'para',
    text: 'Both forms obey the honest size law. Once the five slots exist they are five for the lifetime of the array: no assignment stretches it, no method appends a sixth member, and the length is not a suggestion the runtime re-checks politely — it is a fence it enforces with an exception. When the roster grows next season, the club has two honest moves: build a new array and copy the values across, or graduate to the collections of chapter 6 — the list that manages its own length. The fixed size is not a defect to apologise for; it is a promise. The length is knowable at creation, checkable at every index, and therefore safe under every loop this chapter writes.',
  },
  {
    kind: 'para',
    text: 'The same-type law deserves one respectful sentence before the walk begins: every element of an array shares the one declared type, so a single array cannot hold Asha’s name beside her 412. The club’s workmanlike pattern is the parallel array: a String array of the five names running beside the int array km, same length, same roster order, with the index as the join — the name at position i and the count at position i describe the same member. Every walk of the pair must keep the two positions in step; drift by one and Bala’s kilometres land on Asha’s name. Chapter 3 will fold name and number into one object — the better home — but the parallel pattern runs half the world’s working code, and you should read it fluently.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The fence — five slots, last index four',
    text: 'The most famous crash in beginner Java is one step past the end. A five-element array’s valid indices run from 0 to 4: the length is 5, but the last index is length − 1, because counting starts at zero. Ask for km[5] and the runtime does not guess, does not wrap, and does not hand back garbage: it throws ArrayIndexOutOfBoundsException — the fence — with a message naming the illegal index and the honest length. Chapter 5 owns the exception machinery; today you meet its most faithful employee.',
  },
  {
    kind: 'figure',
    caption: 'The array memory map for the ledger int[] km. Five cells hold the five counts — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301 — with the index ruler 0 … 4 beneath them and the variable km as a card pointing at the whole row. The dashed sixth cell is km[5]: no such slot exists, and the card below prices it — ArrayIndexOutOfBoundsException, index 5 out of bounds for length 5. The bottom strip is the aggregate census this section computes: sum 1,520, mean 304.0, max 412, min 154.',
    svg: jav24ArraySvg(),
  },
  {
    kind: 'para',
    text: 'Read the map left to right, the way the club keeps its books: slot 0 is Asha’s 412, slot 1 Bala’s 265, slot 2 Chetan’s 388, slot 3 Divya’s 154, slot 4 Esha’s 301. The index is not decoration; it is the only address a slot has. km[2] means the element of km at index 2, which is 388 — Chetan’s count fetched without mentioning his name. Indexing is also assignment’s other half: writing 400 into km[2] re-seats Chetan’s slot, and the ledger quietly owns a different number. The array is mutable in its values and immutable in its length — the two facts that together make it safe to loop over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Array',
        def: 'A fixed-length sequence of values of one element type. Created once with a length that never changes; the values themselves may be reassigned freely.',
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
        def: 'What a fresh new array holds in every slot: 0 for the numeric primitives, false for boolean, and null for every reference type.',
      },
      {
        term: 'ArrayIndexOutOfBoundsException',
        def: 'The runtime’s verdict on any index outside 0 … length − 1. Thrown the instant the bad index is used — never guessed around.',
      },
      {
        term: 'Parallel arrays',
        def: 'Two arrays of the same length and order, one holding names and one holding numbers, with the index serving as the join between them.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The one-dimensional walk',
  },
  {
    kind: 'para',
    text: 'Data wants walking, and the loop census of lesson 2.2 was drilling for exactly this shape. The indexed for is the standard walker: initialize i to 0, continue while i is less than km.length, increment after each visit. The loop’s middle clause is the fence law wearing a condition — stop before the length, never at it, because index 5 does not exist. Err in either direction and the error announces itself: a less-than-or-equal walks one visit too far and throws at the sixth step; a less-than length-minus-one undercounts and silently drops Esha from the census. Between those two cliffs the walk is exact: five visits, indices 0 through 4, every member exactly once.',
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
    text: 'With the walk in hand, the season report’s four numbers are four loop shapes, not twenty variable names. The sum starts a running total at 0 and adds every visited value. The mean divides the sum by the length — the division lesson 2.1 already priced: 1,520 over 5 gives 304.0, and the mean is computed in the double world because integer division would truncate 304.0 into 304 and quietly understate the club. The maximum and minimum run a champion walk: assume the first element, then let every later element challenge the title. All four shapes share one skeleton — initialize, walk, combine — which is why arrays and loops are taught as one subject wearing two hats.',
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
    text: 'One honest footnote before the walk continues. An array of length zero is legal — created with the length 0 — and it is not the same as having no array at all: a method that computes a set of results may honestly have zero results, and the empty array says so without saying null. And speaking of null: everything so far has lived in the value world, because int is a primitive. The two worlds of lesson 2.1 walk into the array later in this lesson, and the meeting has a price tag attached. First comes the walker that does not need an index at all.',
  },
]
