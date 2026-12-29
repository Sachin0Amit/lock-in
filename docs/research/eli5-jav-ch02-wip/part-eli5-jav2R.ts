import type { Block, Lesson } from '../../src/data/library/types'
export const blocks2Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Six Lessons, One Vocabulary'
  },
  {
    kind: 'para',
    text: 'Unit 2 is complete: five content lessons plus this review make six, and together they teach one vocabulary — the fundamental structures every Java program is built from. The spine of the unit reads types → control flow → strings → arrays → algorithms, and every station answered the same question in a different costume: what does a variable hold, how does a program decide and repeat, how does text behave, where do many values live, and how do loops set those values to work. The trek club carried the whole unit: the roster of five members — Asha, Bala, Chetan, Divya and Esha — and the trails of chapter 1, Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m, stayed the standing world from lesson 2.1 to lesson 2.5, so every law was witnessed on the same numbers. This review recites the census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 3.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one trail and then walked edge by edge, because the connections are the curriculum; types feed control flow, control flow carries references, references fill arrays, and arrays carry algorithms. Third the exam craft: the three question shapes this unit is tested by, each drilled with a worked chain. Fourth the plan and the doorstep: a six-day schedule for making the unit permanent, and the census of chapter 3 waiting on the other side. Read with a pencil — every number below is one you have already met.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.1 established the two worlds — the honesty this book echoes from the DLD shelf. A **primitive variable holds its value directly**; a **reference variable holds the address of an object** living on the heap. The primitive census counts exactly 8 types — byte, short, int, long, float, double, char and boolean — with widths of 8, 16, 32, 64, 32, 64 and 16 bits respectively. The int range runs from $-2^{31}$, which is −2,147,483,648, up to $2^{31} - 1$, which is 2,147,483,647; the wrap is the odometer law — add 1 to the maximum and you land on the minimum. Integer division truncates: 7 / 2 is 3 with remainder 7 % 2 = 1, while 7.0 / 2 gives 3.5 in the double world. The binary floating-point honesty pinned 0.1 + 0.2 printing 0.30000000000000004 — the standing reason never to test doubles with ==. The char type is a UTF-16 code unit you can see: the tier letters are G at code 71, T at 84 and M at 77. The cast law both wraps and truncates: (byte) 200 lands at −56, and (int) 3.99 cuts to 3 — casting never rounds.'
  },
  {
    kind: 'para',
    text: 'The roster arrived as data, one type decision per column. The ages 34, 28, 41, 25 and 31 are int values summing to 159 with mean 31.8; the annual fees 2,400, 1,800, 2,000, 1,800 and 2,400 sum to 10,400; the km ledger 412, 265, 388, 154, 301 sums to 1,520 with mean 304.0 — a mean that only exists if the division 1,520 / 5 runs in the double world. The tier letters are char values; the names are String references into the object world, measuring 4, 4, 6, 5 and 4 characters from Asha to Esha. And since Java 10 the var keyword lets the compiler write a local variable’s type itself — the type is still there, statically checked, only inferred.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Every surprise this unit taught — == on strings, the discarded return, the null slot in a reference array, two names for one object — is one of the two worlds wearing a costume. Ask first what the variable holds, and half of the exam is won before any output is predicted.'
  },
  {
    kind: 'para',
    text: "Lesson 2.2 counted the control census: 5 selection forms and 4 loop forms. The selections are if, if/else, else-if chains, the switch in both its classic statement form and its modern arrow form, and the ternary operator, which compressed (km >= 300) ? \"fit\" : \"training\" onto one line and split the roster into Asha fit at 412 and Bala training at 265. The loops are while, do-while, the classic for and the for-each; the do-while is the body-first honesty — it runs at least once, the trek that starts before the weather check. The boolean craft taught && and || as short-circuit gates: the condition tier == 'G' && km > 350 selects Asha alone, because Esha the guide fails the second test at 301 while the three non-guides are rejected at the first, their km never consulted. The worked spine traced the fee-sum loop to 10,400, the city census to Pune 2, Delhi 2 and Nashik 1, and the nested 5 × 3 name-trail walk to 15 printed lines. break exits a loop; continue skips to the next iteration — both priced on the same ledger."
  },
  {
    kind: 'para',
    text: 'Lesson 2.3 taught the strings. The three trail names measure 8, 6 and 16 characters — Kalsubai, Rajgad, Harishchandragad — and the immutability contract ruled every method: toUpperCase on Rajgad returns a brand-new RAJGAD and leaves the original untouched, which is why the ignored return became this unit’s most-planted trap. The pool interns literals, so one Kalsubai literal used twice is one object, while new String builds off the pool; == compares references and equals compares content — the classic split. The method census walked substring(0, 10) producing Harishchan under the 0-inclusive, 10-exclusive law, indexOf finding chandra at 6, charAt reading K at index 0 and i at index 7, equalsIgnoreCase accepting kalsubai, and Integer.parseInt turning "412" into the int 412 with the NumberFormatException risk priced. The format walk pinned %s with %d — printing km 412 — and %.2f printing 304.00; the builder discipline joined the three trails into 34 characters on one StringBuilder instead of a rail of discarded temporaries.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.4 gave the numbers a home. An array is a fixed-length, same-type sequence: the km array has length 5, created once, with legal indices 0 through 4 — km[0] is Asha’s 412 and km[4] is Esha’s 301, while km[5] throws ArrayIndexOutOfBoundsException, the fence-post honesty. The aggregate walk computed the census — sum 1,520, mean 304.0, maximum 412, minimum 154 — and the for-each walked all five values with no index at all. The 2D law built the trips matrix, 3 trails by 2 years, with rows {7, 5}, {2, 4} and {2, 3}: row sums 12, 6 and 5, column sums 11 for 2025 and 12 for 2026, grand total 23 — the chapter 1 pin held. The IO census covered Scanner on System.in with the nextInt-then-nextLine newline trap, println, and printf with its format codes. And the two-worlds echo returned in force: an int[] holds values, a String[] holds references, and an unfilled reference slot is not empty but null.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.5 set the loops to work — with the theory owned by the Algorithms shelf and the Java owned here. Linear search found Chetan’s 388 at index 2 after 3 comparisons, found Divya’s 154 at index 3 after 4, and found Asha’s 412 on the very first comparison — the best case. Binary search demanded the sorted precondition and paid for it: 301 fell to the first midpoint in 1 comparison, 154 needed 2 probes, and on 1,000,000 sorted entries the honest bound is 20 probes, because halving a million about twenty times leaves less than one cell. Selection sort ordered the ledger in 4 passes with 3 swaps — pass 2 found its minimum already in place; insertion sort reached the same result by the swap-adjacent walk; merge sort split 5 into 2 + 3 on its way to singles across 3 levels, the logarithm $\\log_2 5 \\approx 2.32$ rounded up. Recursion totalled the ledger at 1,520 with 5 calls, factorial counted 5! = 120 down the ladder 5 × 4 × 3 × 2 × 1, and the base-case law priced the missing floor at StackOverflowError.'
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — six lessons, one vocabulary, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['2.1 The two worlds', '8 primitives and widths, the wrap, the casts, references, the pool', 'int max 2,147,483,647 · (byte) 200 = −56 · 0.1 + 0.2 = 0.30000000000000004 · ages 159 / 31.8 · fees 10,400'],
      ['2.2 Control flow', '5 selection forms, 4 loop forms, short-circuit, break and continue', 'fee sum 10,400 · Pune 2 / Delhi 2 / Nashik 1 · 15-line nested walk · Asha fit at 412'],
      ['2.3 Strings', 'immutability, == versus equals, the pool, the method census, the builder', 'lengths 8 · 6 · 16 · substring(0, 10) = Harishchan · indexOf 6 · the 34-character join'],
      ['2.4 Arrays and IO', 'the index law, the aggregate walk, the 2D grid, Scanner and printf', 'km[5] throws · 1,520 / 304.0 / 412 / 154 · rows 12 / 6 / 5 · grand total 23'],
      ['2.5 Algorithms', 'linear and binary search, selection and insertion sort, merge named, recursion', '3 comparisons · 1 probe · 4 passes 3 swaps · 5 calls · 5! = 120'],
      ['2.R This review', 'the census recited, the map redrawn, the exam craft, the doorstep', '5 + 1 lessons · the spine types → control flow → strings → arrays → algorithms']
    ]
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — the census recomputed',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'The array home: fixed length 5, legal indices 0 through 4 (2.4).' },
      { code: 'int total = 0;', note: 'An int accumulator — the value world (2.1).' },
      { code: 'for (int k : km) { total += k; }', note: 'The for-each walker: five additions — 412, 265, 388, 154, 301 (2.2, 2.4).' },
      { code: 'double mean = total / 5.0;', note: 'Division in the double world keeps the .0: 1,520 / 5 = 304.0.' },
      { code: 'int max = km[0];', note: 'The maximum hunt starts at the first cell.' },
      { code: 'for (int i = 1; i < km.length; i++) {', note: 'The strict bound i < km.length walks exactly the legal cells.' },
      { code: '  if (km[i] > max) { max = km[i]; }', note: 'Selection form one — if — guarding the running maximum.' },
      { code: '}', note: 'The loop closes; max now holds 412.' },
      { code: 'String state = (max >= 300) ? "fit" : "training";', note: 'The ternary — the fifth selection form (2.2).' },
      { code: 'System.out.printf("sum %d mean %.2f best %d %s%n", total, mean, max, state);', note: 'The IO census: %d, %.2f and %s format the report.' }
    ],
    note: 'One program, four seats: the array home and the strict bound from 2.4, the loops and the if and the ternary from 2.2, the int and double worlds from 2.1, the printf format codes from the IO census. The printed line is sum 1520 mean 304.00 best 412 fit — every number pinned.'
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at the wrap without doing the arithmetic — (byte) 200 is −56 because 200 exceeds the byte range, not because it is negative; reading == on strings as “equals with a typo” — it compares references, and the pool decides when it accidentally works; and calling the base case “the last call” when it is the call that never recurses. Every one of these collapses an active law into a slogan, and the exam tests the law, not the slogan.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 5 content seats plus the review, on the spine types → control flow → strings → arrays → algorithms.' },
      { term: 'the two worlds', def: 'The value world, where a primitive variable holds its number or letter directly, and the object world, where a reference variable holds the address of an object on the heap.' },
      { term: 'short-circuit', def: 'The promise that && stops at the first false operand and || stops at the first true one, so the right-hand test may never run.' },
      { term: 'the index law', def: 'An array of length n has legal indices 0 through n − 1; every other index throws ArrayIndexOutOfBoundsException.' },
      { term: 'the base-case law', def: 'Every recursion needs a floor — a case that returns without recursing; without it the frames pile up until StackOverflowError.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — here chapter 3’s census of constructors, equals and hashCode, records, and packages.' }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the unit as one trail with its five stations',
    steps: [
      'Take the unit as a trek with five stations and one trail — a shape the club already knows — and retell it without looking back at the lessons.',
      'So, station one is types (2.1): the two worlds, where a variable holds a value or the address of an object; the witnesses are the 8 primitives, the int maximum 2,147,483,647, and the wrap that turns (byte) 200 into −56.',
      'Now, station two is control flow (2.2): the branch census of 5 selection forms and the loop census of 4 loop forms, witnessed by the fee sum 10,400 and the 15-line nested walk — and station three is strings (2.3): the immutable objects with their pool, witnessed by the lengths 8, 6 and 16 and the one interned Kalsubai.',
      'Now, station four is arrays (2.4): the fixed-length home with its 0-based index law, witnessed by the census 1,520 / 304.0 / 412 / 154 and the trips grid totalling 23 — and station five is algorithms (2.5): the loops set to work, witnessed by the 1-probe hit, the 3 swaps and the 5-call sum.',
      'Hence the retell: the roster became data, the data earned decisions, the decisions moved text and arrays, and the arrays carried the algorithms — one vocabulary, five stations, one trail that now continues into chapter 3.'
    ],
    answer: 'One trail, five stations: types → control flow → strings → arrays → algorithms, the two worlds echoing at every station.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 2 concept map: the five content seats drawn as stations on one trail — types, control flow, strings, arrays, algorithms — each station carrying its one-line law and its pinned witness, with the trail continuing onward to chapter 3.',
    svg: jav2RMapSvg()
  },
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge'
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs types → variables → control flow. Nothing decides anything until something is held: the age needs an int, the tier needs a char, the name needs a String reference — and only then can a condition test them. That is why lesson 2.2 could open with guides and thresholds: the boolean expression tier == G is legal precisely because tier holds a char value and G is a char literal. The condition world sits on the type world, and the exam knows it — half the wrong answers in a predict-the-output question are type mistakes wearing control-flow costumes, like the integer division that quietly turns 3.5 into 3 inside a loop bound. The variables, in turn, are nothing but named slots of a chosen type, and their starting values feed the guards: the accumulator — the running total held in a variable — that starts at 0 is a type decision and a loop decision at once.'
  },
  {
    kind: 'para',
    text: 'The second edge, control flow → strings, is where the two worlds start to bite. A condition can compare ints with == safely, because int variables hold values; the same == on strings compares references, and the pool decides whether it accidentally works. The ternary returns a value — and when that value is a string it is always a NEW object, the fact behind the mutation-ignored trap. The short-circuit gates may skip a right-hand side entirely — and if that side calls a string method, the call’s return must still be caught or it falls on the floor. Every control structure that touches a string is really a structure carrying references around, and every string it carries is immutable furniture on the heap — the loop can re-point a variable a thousand times, and not one character of any object ever moves.'
  }
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-b.ts
// ---------------------------------------------------------------------------

function jav2RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '2.1 Two worlds', d1: 'widths 8–64 bits', d2: 'the wrap · the pool' },
    { chip: 'Day 2', color: '#2563eb', title: '2.2 Control flow', d1: '5 + 4 forms', d2: 'fee sum 10,400' },
    { chip: 'Day 3', color: '#2563eb', title: '2.3 Strings', d1: 'lengths 8 · 6 · 16', d2: '== vs equals' },
    { chip: 'Day 4', color: '#2563eb', title: '2.4 Arrays', d1: 'index law · the grid', d2: 'census 1,520 · 23' },
    { chip: 'Day 5', color: '#2563eb', title: '2.5 Algorithms', d1: '1 probe · 3 swaps', d2: '5 calls · 120' },
    { chip: 'Day 6', color: '#7c3aed', title: 'Redraw the map', d1: 'five stations', d2: 'from memory' }
  ]
  const xs = [36, 210, 384, 558, 732, 906]
  let s = '<svg viewBox="0 0 1092 268" role="img" aria-label="The week plan board: Day 1 the two worlds — widths, the wrap, the pool; Day 2 control flow — 5 selections, 4 loops, fee sum 10,400; Day 3 strings — lengths 8, 6 and 16, == versus equals; Day 4 arrays — index law, census 1,520, grid 23; Day 5 algorithms — 1 probe, 3 swaps, 5 calls, 120; Day 6 redraw the map from memory; the trail ends at the doorstep — chapter 3 Objects and Classes: constructors, equals and hashCode, records, packages.">'
  s += '<defs><marker id="j2rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="150" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="50" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 35}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 5; i++) {
    const x1 = xs[i] + 150 + 2
    const x2 = xs[i + 1] - 3
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWeekArr)"/>`
  }
  s += '<line x1="981" y1="170" x2="981" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWeekArr)"/>'
  s += '<rect x="36" y="204" width="1020" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.3 “Objects and Classes”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">constructors · equals and hashCode · records · packages</text>'
  s += '</g></svg>'
  return s
}

export const blocks2Rb: Block[] = [
  {
    kind: 'para',
    text: 'The third edge, strings → arrays, is the two-worlds echo at full volume. An int[] holds values: the five km cells are five independent numbers, and assignment copies the number. A String[] holds references: an array of five names is five arrows, and an unfilled slot is not an empty string but null — the null slot this unit priced. Immutability explains why such an array is safe to share: nobody can edit a name in place, because no string method can. The pool rides along inside the cells: two cells holding the same literal point at one interned object, so the == trap follows the array home. The array did not change the two worlds; it gave each world a row of slots and one honest length.'
  },
  {
    kind: 'para',
    text: 'The fourth edge, arrays → algorithms, is where the vocabulary becomes labour. Searching is a loop with an early exit; sorting is a loop that manages an invariant — a property that stays true across every pass, like the sorted prefix growing by one cell per pass; recursion is a method that calls itself on a smaller piece of the array until the base case floors it. The counts are array facts before they are algorithm facts: linear search for 388 costs 3 comparisons because 388 sits at index 2 of the unsorted ledger; binary search for 301 costs 1 probe because 301 happens to sit at the middle index 2 of the sorted ledger; the recursive sum makes 5 calls because the ledger holds 5 values. Change the array and you change the count — an algorithm is its array in motion, which is exactly why the exam names the array before it asks for the count.'
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['2.1', 'A variable holds a value or an address — the two worlds', '8 primitives · (byte) 200 = −56 · ages 159 / 31.8'],
      ['2.2', 'Decide and repeat: the branch census and the loop census', '5 + 4 forms · fee sum 10,400 · the 15-line walk'],
      ['2.3', 'Strings never change; methods return new objects; the pool interns', '8 / 6 / 16 · one interned object · the 34-character join'],
      ['2.4', 'The index law and the honest size law, in one and two dimensions', 'km[5] throws · trips[0][1] = 5 · grand total 23'],
      ['2.5', 'Loops on arrays do the work — search, sort, recurse — each with its law', '1 probe · 3 swaps · 5 calls · 5! = 120'],
      ['2.R', 'The spine holds, and the trail continues into the object world', 'the census recited · the map redrawn · the doorstep named']
    ]
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every construct of unit 2 reduces to two facts and one verb: a variable holds either a value or a reference, the loop repeats a guarded block, and everything else is vocabulary standing on those two. Prove it on any witness — the wrap is value arithmetic, the pool is reference sharing, the index law is the address of a value, the recursion is a loop that calls itself. When an exam question looks unfamiliar, translate it into the two worlds and the loop before answering.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output; the standing traps are the int wrap, integer division, the ignored string return, the loop off-by-one and the recursion trace. The **find-the-bug** question plants one broken law — == on strings, km[5], the missing base case are this unit’s three classics — and asks you to name it and fix it. The **count-the-work** question asks how many comparisons, probes, passes or calls an algorithm makes on a named array. The AP CS A curriculum maps this unit across its Units 2, 3, 4, 6, 7 and 10 — using objects and string methods, boolean expressions and if statements, iteration, arrays including the 2D census, the ArrayList preview, and recursion — and the OCA and OCP registers ask exactly these shapes with exactly these traps. Three worked examples follow, one per shape.'
 
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — read it cold before the walk',
    lines: [
      { code: 'int q = 7 / 2;', note: 'Integer division truncates: q becomes 3.' },
      { code: 'int r = 7 % 2;', note: 'The remainder: r becomes 1.' },
      { code: 'String t = "Rajgad";', note: 'A reference into the pool — the object holds Rajgad.' },
      { code: 't.toUpperCase();', note: 'The planted trap: the call runs, returns RAJGAD, and the return is ignored.' },
      { code: 'int i = 0;', note: 'The loop counter starts below the bound.' },
      { code: 'while (i < 3) {', note: 'The strict bound admits 0, 1 and 2 — three passes, not four.' },
      { code: '  System.out.println(q + " " + r + " " + t + " " + i);', note: 'The + joins values into one line — the one sanctioned overload.' },
      { code: '  i++;', note: 'The update moves the counter toward the bound.' },
      { code: '}', note: 'The loop closes after the third pass.' }
    ],
    note: 'Nothing exotic: four seats’ worth of law in nine lines. The output is three lines and only three — the off-by-one discipline holding at the strict bound.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a predict-the-output question cold',
    steps: [
      'Take the question cold, the way an exam room demands: no running, no guessing — read every line and hunt the traps planted in it.',
      'So, the first two lines are integer arithmetic: 7 / 2 truncates to 3, and 7 % 2 leaves the remainder 1 — the int world cuts, it never rounds.',
      'Now, the third trap is the string mutation: the toUpperCase call does run and does return a brand-new RAJGAD object — but nobody assigns the return, so t still points at the untouched original Rajgad.',
      'Now, the loop: i starts at 0, the test i < 3 admits 0, 1 and 2, and each pass prints one line — exactly 3 lines, the off-by-one discipline holding because the bound is strict.',
      'Check the concatenation: the println joins 3, 1, Rajgad and the current i with spaces — the + operator strings the values together, the one overload Java sanctioned.',
      'Hence the program prints 3 1 Rajgad 0, then 3 1 Rajgad 1, then 3 1 Rajgad 2 — three lines, and never RAJGAD.'
    ],
    answer: '3 1 Rajgad 0 · 3 1 Rajgad 1 · 3 1 Rajgad 2 — three lines; the ignored return keeps Rajgad lowercase forever.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the ignored return',
    text: 'The OCA register’s most-planted string trap is a mutation call whose result is discarded: toUpperCase, trim, replace and substring all RETURN new strings, and the original variable is untouched. The predict-the-output answer is the original value — and the one-line fix is always the same: assign the return back to the variable.'
  },
  {
    kind: 'list',
    items: [
      'The wrap: int arithmetic is modular — the maximum plus one lands on the minimum, and (byte) 200 prints −56.',
      'The truncation: 7 / 2 is 3 and (int) 3.99 is 3 — division and casts cut, they never round.',
      'The ignored return: a string method’s result must be assigned or it is discarded — the original prints unchanged.',
      'The inclusive bound: a loop test with <= on an array length walks one cell too far and throws at km[5].',
      'The untested equality: == on strings compares references — equals compares content, and only content is honest.'
    ]
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons: the guide check that compared two trail names with == and failed when one name was built with new String; the ledger walk whose loop test read i <= km.length and demanded a sixth cell; and the recursive total that never checked for the empty ledger, so the calls never floored and the stack overflowed. Each of these is a broken law with a one-line fix, and the exam asks for both — the name of the law and the repair. Illustration 3 audits all three in one chain.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing bugs one at a time: the guide check that compares two trail names with ==, the loop that walks the km ledger up to and including its length, and the recursive total that never checks for an empty ledger.',
      'So, the first audit names the law: == compares references, and one of the two names was built with new String — the references differ even though the characters match, so the fix is equals, the content test.',
      'Now, the second audit names the size law: the ledger has length 5 with legal indices 0 through 4, so the inclusive bound demands a sixth cell and km[5] throws ArrayIndexOutOfBoundsException — the fix is the strict test i < km.length.',
      'Now, the third audit names the floor: a recursion without a base case never returns — the frames pile until the stack overflows with StackOverflowError, and the fix is the empty-ledger check that returns 0 without recursing.',
      'Check the pattern across all three: each bug is a broken LAW, not a broken line — find-the-bug questions are won by naming which law each line relies on and then checking it.',
      'Hence the fixes: equals for content, the strict bound for the walk, the base case for the recursion — three laws, three one-line repairs.'
    ],
    answer: 'equals · the strict test i < km.length · the empty-ledger base case.'
  },
  {
    kind: 'para',
    text: 'The count-the-work shape rewards the census you already own. The numbers never change: the unsorted ledger is {412, 265, 388, 154, 301}, the sorted ledger is {154, 265, 301, 388, 412}, and the counts were pinned walk by walk in lesson 2.5. What changes is the asking: a question may demand the exact count for a named target, the worst case, or the count on a differently-ordered array. Illustration 4 runs the full audit once, the way a minute of exam time should spend it.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Count the work — the algorithmic census in one minute',
    steps: [
      'Take the counting question the way it is asked: how many comparisons, how many probes, how many passes, how many calls — with the array named and the target named.',
      'So, the search count: hunting 388 through the unsorted ledger reads 412, then 265, then 388 — 3 comparisons to find index 2; hunting 301 on the sorted ledger probes the middle index 2 first and hits in 1.',
      'Now, the sort count: selection sort needs 4 passes over the five values, and only 3 of them swap — pass 2 finds 265 already in place — for the sorted result {154, 265, 301, 388, 412}.',
      'Now, the recursion count: the recursive sum makes 5 calls — four that split the ledger and one base case at the single remaining value — and the unwinds rebuild the total 1,520.',
      'Check the honesty clause: every count must state its case — the linear 3 is a position fact, the binary 1 is a midpoint fact, and on 1,000,000 sorted entries binary search needs at most 20 probes.',
      'Hence the minute audit: 3 comparisons, 1 probe, 4 passes with 3 swaps, 5 calls — every number pinned in this unit, every number honest.'
    ],
    answer: '3 comparisons · 1 probe · 4 passes with 3 swaps · 5 calls.'
  },
  {
    kind: 'para',
    text: 'Count-to-work questions are won on discipline, not speed. State the array before counting it — the sorted ledger and the unsorted ledger give different answers for the same target. State the case before the number — the best case for linear search is 1 comparison, the hunt for 154 costs 4, and the honest worst case walks all five cells. And state the unit’s one bound when asked about scale: binary search on 1,000,000 sorted entries needs at most 20 probes, because halving a million twenty times leaves less than one cell — the count of halvings is the logarithm, and the logarithm is the whole story binary search has to tell.'
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day. Day 1 recites the two worlds — the 8 primitives, their widths, the wrap, the cast law and the pool. Day 2 drills the control census — 5 selection forms, 4 loop forms, the short-circuit gates and the fee-sum 10,400 traced variable by variable. Day 3 walks the strings — the lengths 8, 6 and 16, == versus equals on the pool, and the builder’s 34-character join. Day 4 rebuilds the arrays — the index law, the aggregate census 1,520 / 304.0 / 412 / 154, and the trips grid totalling 23. Day 5 runs the algorithms — the 3-comparison linear find, the 1-probe binary hit, the 3 swaps, and the 5-call sum. Day 6 is the honest test: redraw the concept map from memory, stations and witnesses, and check it against the figure — the witness that will not come back is the lesson to reopen.'
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for five days — the two worlds, control flow, strings, arrays, algorithms — then day 6 redraws the concept map from memory; the trail ends at the doorstep, chapter 3 “Objects and Classes” with its census of four: constructors, equals and hashCode, records, packages.',
    svg: jav2RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — the act of pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole, the unit is done, and the trail keeps going: the doorstep is chapter 3, “Objects and Classes”, and its census is four items deep — constructors, equals and hashCode, records, and packages.'
  }
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-c.ts
// ---------------------------------------------------------------------------

function jav2RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk every line — never',
      s2: 'guess from the last one',
      t1: 'the int wrap · 7 / 2 = 3',
      t2: 'the ignored return value'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: '== on strings · km[5]',
      t2: 'the missing base case'
    },
    {
      title: 'Count the work',
      s1: 'count probes, passes and',
      s2: 'calls — state the worst case',
      t1: 'binary: 1 probe for 301',
      t2: '3 swaps · 5 calls · 120'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk every line; traps are the int wrap and the ignored return. Find the bug — name the law each line relies on; traps are == on strings, km[5] and the missing base case. Count the work — count probes, passes and calls; witnesses are the 1-probe binary hit and the 3 swaps, 5 calls, 120 factorial.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

function jav2RTraceSvg(): string {
  let s = '<svg viewBox="0 0 1000 252" role="img" aria-label="The mutation-ignored trap and its fix. Left: calling toUpperCase and ignoring the return creates a discarded RAJGAD object that no variable holds, so t still points at Rajgad and the program prints Rajgad. Right: assigning the return re-points t to the new RAJGAD object while the original Rajgad is untouched, and the program prints RAJGAD.">'
  s += '<defs>'
  s += '<marker id="j2rTrN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rTrR" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#dc2626"/></marker>'
  s += '<marker id="j2rTrG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '<marker id="j2rTrF" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#94a3b8"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="506" y1="44" x2="506" y2="240" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="56" y="60" font-size="13" fill="#dc2626" font-weight="700">the trap — the return ignored</text>'
  s += '<rect x="56" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="80" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<line x1="104" y1="106" x2="160" y2="106" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rTrN)"/>'
  s += '<rect x="164" y="88" width="104" height="36" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="216" y="110" font-size="13" fill="#1e293b" text-anchor="middle">Rajgad</text>'
  s += '<text x="258" y="76" font-size="12" fill="#dc2626">returns NEW</text>'
  s += '<line x1="268" y1="106" x2="310" y2="106" stroke="#dc2626" stroke-width="1.5" marker-end="url(#j2rTrR)"/>'
  s += '<rect x="314" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="369" y="110" font-size="13" fill="#dc2626" text-anchor="middle">RAJGAD</text>'
  s += '<text x="314" y="148" font-size="12" fill="#dc2626">no variable holds it —</text>'
  s += '<text x="314" y="166" font-size="12" fill="#dc2626">discarded, then collected</text>'
  s += '<rect x="56" y="206" width="190" height="30" rx="6" fill="#dc2626"/>'
  s += '<text x="70" y="225" font-size="12" fill="#ffffff">prints: Rajgad</text>'
  s += '<text x="532" y="60" font-size="13" fill="#059669" font-weight="700">the fix — re-point the variable</text>'
  s += '<rect x="532" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="556" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<text x="586" y="76" font-size="12" fill="#059669">assign the return</text>'
  s += '<line x1="580" y1="106" x2="636" y2="106" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rTrG)"/>'
  s += '<rect x="640" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>'
  s += '<text x="695" y="110" font-size="13" fill="#1e293b" text-anchor="middle">RAJGAD</text>'
  s += '<path d="M 556 122 C 588 150 606 162 636 162" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#j2rTrF)"/>'
  s += '<rect x="640" y="144" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="695" y="166" font-size="13" fill="#94a3b8" text-anchor="middle">Rajgad</text>'
  s += '<text x="640" y="196" font-size="12" fill="#94a3b8">the original — never changed</text>'
  s += '<rect x="532" y="206" width="190" height="30" rx="6" fill="#059669"/>'
  s += '<text x="546" y="225" font-size="12" fill="#ffffff">prints: RAJGAD</text>'
  s += '</g></svg>'
  return s
}

function jav2RWorkSvg(): string {
  let s = '<svg viewBox="0 0 1012 220" role="img" aria-label="Count the work: the sorted km array with 301 found at midpoint index 2 in 1 binary comparison while linear search reads 412, 265 and 388 for 3 comparisons; selection sort turns the start array into the sorted array in 4 passes with 3 swaps; the recursive sum makes 5 calls — four sums and one base case — and the unwinds rebuild 1,520.">'
  s += '<defs>'
  s += '<marker id="j2rWoB" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#2563eb"/></marker>'
  s += '<marker id="j2rWoN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rWoG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="354" y1="48" x2="354" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<line x1="690" y1="48" x2="690" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="48" y="56" font-size="13" fill="#1e293b" font-weight="700">the search probes</text>'
  s += '<text x="48" y="80" font-size="12" fill="#334155">sorted km:</text>'
  const axs = [130, 169, 208, 247, 286]
  const avals = ['154', '265', '301', '388', '412']
  axs.forEach((x, i) => {
    const hot = i === 2
    s += `<rect x="${x}" y="88" width="37" height="32" fill="${hot ? '#059669' : '#e2e8f0'}" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="108" font-size="12" fill="${hot ? '#ffffff' : '#1e293b'}" text-anchor="middle">${avals[i]}</text>`
    s += `<text x="${x + 18}" y="136" font-size="12" fill="#64748b" text-anchor="middle">${i}</text>`
  })
  s += '<line x1="226" y1="60" x2="226" y2="84" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j2rWoB)"/>'
  s += '<text x="238" y="72" font-size="12" fill="#2563eb">target 301</text>'
  s += '<text x="48" y="162" font-size="12" fill="#059669">binary 301: 1 comparison</text>'
  s += '<text x="48" y="182" font-size="12" fill="#334155">linear 388: 3 comparisons</text>'
  s += '<text x="384" y="56" font-size="13" fill="#1e293b" font-weight="700">the sort passes</text>'
  s += '<text x="384" y="97" font-size="12" fill="#334155">start:</text>'
  const bxs = [432, 471, 510, 549, 588]
  const bstart = ['412', '265', '388', '154', '301']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="78" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="97" font-size="12" fill="#1e293b" text-anchor="middle">${bstart[i]}</text>`
  })
  s += '<line x1="508" y1="110" x2="508" y2="126" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWoN)"/>'
  s += '<text x="522" y="122" font-size="12" fill="#334155">4 passes</text>'
  s += '<text x="384" y="151" font-size="12" fill="#334155">after:</text>'
  const bafter = ['154', '265', '301', '388', '412']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="132" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="151" font-size="12" fill="#1e293b" text-anchor="middle">${bafter[i]}</text>`
  })
  s += '<text x="384" y="184" font-size="12" fill="#059669">4 passes · 3 swaps</text>'
  s += '<text x="720" y="56" font-size="13" fill="#1e293b" font-weight="700">the recursion stack</text>'
  const frames = [
    'call 1 — sum of 5 values',
    'call 2 — sum of 4 values',
    'call 3 — sum of 3 values',
    'call 4 — sum of 2 values',
    'call 5 — the base case'
  ]
  const fys = [74, 98, 122, 146, 170]
  fys.forEach((y, i) => {
    const base = i === 4
    s += `<rect x="720" y="${y}" width="230" height="20" fill="${base ? '#7c3aed' : '#e2e8f0'}" stroke="${base ? '#7c3aed' : '#94a3b8'}" stroke-width="1"/>`
    s += `<text x="730" y="${y + 14}" font-size="12" fill="${base ? '#ffffff' : '#1e293b'}">${frames[i]}</text>`
  })
  s += '<line x1="962" y1="180" x2="962" y2="80" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rWoG)"/>'
  s += '<text x="720" y="206" font-size="12" fill="#059669">the unwinds rebuild 1,520 — 5 calls</text>'
  s += '</g></svg>'
  return s
}

export const blocks2Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 3 is “Objects and Classes”, and its first item is the constructor census: a class names a type of object, and a constructor is the specially-named block that initialises one — new Member("Asha", 2400) builds a Member on the heap and returns its address, which is why the variable on the left is a reference and not a container. The census counts more than one way to be born: Effective Java made the static factory famous, a named class method that hands out instances instead of the constructor, and chapter 3 weighs the two against each other. The roster’s columns — name, age, city, tier, fee, km — are about to become fields, the named slots inside each object.'
  },
  {
    kind: 'para',
    text: 'The second item is the pair this unit already armed you for: equals and hashCode, proved inseparable. The == versus equals split of lesson 2.3 was the preview — chapter 3 shows that overriding equals without hashCode breaks every hash-based collection, because two objects that claim to be equal must also agree on their hash code. The third item is records: the data carrier’s honest answer, a class whose fields, constructor, equals and hashCode the compiler writes — the roster as a record is a handful of honest lines instead of a page of boilerplate. The fourth item is packages and JARs: the namespace discipline that keeps classes organised on disk and ships them as one archive. Four items — constructors, equals and hashCode, records, packages — the doorstep census.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two worlds finally meet',
    text: 'Chapter 2 gave every non-primitive value a costume — strings, arrays. Chapter 3 removes the costume: the roster becomes Member objects, the trails become Trail objects, and the arrays of references become arrays of objects with behaviour. The primitives stay exactly as they were — int, boolean, char, the value world keeps its eight citizens — while everything else becomes a class instance. That is the meeting this unit spent five lessons walking toward.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in five lines — a taste of chapter 3',
    lines: [
      { code: 'class Member {', note: 'A class names a type of object — chapter 3’s opening move.' },
      { code: '  String name; int fee;', note: 'Two fields: a reference and a value — both worlds inside one type.' },
      { code: '  Member(String name, int fee) { this.name = name; this.fee = fee; }', note: 'The constructor: the initialiser that runs at birth.' },
      { code: '}', note: 'The class closes; the type Member now exists.' },
      { code: 'Member asha = new Member("Asha", 2400);', note: 'new builds the object on the heap; asha holds its address — the reference world kept.' }
    ],
    note: 'Nothing here is new machinery. It is the reference world of lesson 2.1 given a name: asha does not hold a member, it holds the address of one — and the fee inside the object is still a plain int, the value world unchanged inside the object world.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here five stations on one trail, each with its law and witness, redrawn from memory on day 6.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output, walking every line — this chapter’s signature question.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law and asks which law it is — won by naming the law each line relies on.' },
      { term: 'count-the-work', def: 'The exam shape that asks how many comparisons, probes, passes or calls — won by stating array, case and count in that order.' },
      { term: 'the doorstep', def: 'The first threshold of the next chapter: chapter 3’s census of constructors, equals and hashCode, records, and packages.' }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one vocabulary, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club stores each member’s annual fee in an int variable and each member’s name in a String variable. According to the two-worlds law of lesson 2.1, what do the two variables actually hold?',
        options: [
          'Both variables hold their contents directly — the fee variable holds a number, the name variable holds the letters of the name.',
          'The fee variable holds the number itself; the name variable holds the address of a String object on the heap.',
          'The fee variable holds the address of a number object; the name variable holds the letters directly.',
          'Both variables hold addresses, because in Java every value is an object of some class.',
          'The fee variable holds a number; the name variable holds a char array that the program may edit in place.'
        ],
        answer: 1,
        explain: 'The two-worlds law splits storage exactly this way: an int is a primitive, so the fee variable holds the value 2,400 itself, while a String is a reference type, so the name variable holds the address of an object living on the heap. Option 0 is the classic beginner picture and fails on the second half — no String variable ever holds letters. Option 2 inverts the two worlds. Option 3 is false for Java specifically: the 8 primitive types are not objects, which is precisely why the language has two worlds rather than one. Option 4 fails twice — the variable holds a reference rather than the characters, and strings are immutable, so nothing can edit a name in place.'
      },
      {
        q: "The condition tier == 'G' && km > 350 is tested against every roster member. Which report of the outcome and the evaluation order is honest?",
        options: [
          'Asha and Esha pass, because both are guides and the club only tests guides.',
          'Asha and Chetan pass, because Chetan’s 388 exceeds the 350 threshold.',
          'Nobody passes, because && demands that both sides be false.',
          'Asha alone passes; Esha is rejected at the tier test, which never even looks at her 301.',
          'Asha alone passes; Esha reaches the km test and fails it at 301, while the three non-guides fail at the tier test with the km test never evaluated.'
        ],
        answer: 4,
        explain: 'The pinned walk found Asha alone: her tier is G and her 412 exceeds 350, so both sides of the && hold. Esha is also a guide, so her first test is true and the && must evaluate the second — 301 > 350 is false, and she is rejected at the km test, exactly as option 4 reports. Option 0 forgets that being a guide is not enough — the km test must also hold. Option 1 forgets the first test: Chetan is tier M, so the short-circuit rejects him before his 388 is ever consulted. Option 2 states the wrong meaning of &&, which demands both sides true, not false. Option 3 misreports Esha’s failure point — the short-circuit skips the right-hand side only when the left-hand side is false, and hers is true, so her 301 is very much looked at.'
      },
      {
        q: 'In the trips matrix — 3 trails by 2 years, with rows {7, 5}, {2, 4} and {2, 3} — what is trips[0][1], and what is the grand total of all six cells?',
        options: [
          'trips[0][1] is 7 and the grand total is 23.',
          'trips[0][1] is 5 and the grand total is 12.',
          'trips[0][1] is 5 and the grand total is 23.',
          'trips[0][1] is 2 and the grand total is 11.',
          'trips[0][1] is 4 and the grand total is 23.'
        ],
        answer: 2,
        explain: 'Row 0 is Kalsubai’s pair {7, 5}, and column index 1 is the 2026 year, so trips[0][1] is 5 — the Kalsubai 2026 count. The grand total sums all six cells: the row sums are 12, 6 and 5, or equivalently the column sums are 11 for 2025 and 12 for 2026, and both roads reach 23. Option 0 reads the wrong column — 7 is trips[0][0], the 2025 cell. Option 1 stops at the 2026 column census: 12 is one column, not the whole grid. Option 3 quotes trips[1][0] — Rajgad’s 2025 count, 2 — and the 2025 column sum, 11, mixing one cell and one column. Option 4 quotes trips[1][1], Rajgad’s 2026 count of 4, and gets the total right — but a half-right option is still a wrong answer, which is exactly how multiple-choice traps are built.'
      },
      {
        q: 'Binary search hunts 301 on the sorted ledger {154, 265, 301, 388, 412}, and linear search hunts 388 on the unsorted ledger {412, 265, 388, 154, 301}. What are the two comparison counts?',
        options: [
          'Binary needs 1 comparison — the first midpoint is the target; linear needs 3 comparisons.',
          'Binary needs 2 comparisons, because 154 must be ruled out first; linear needs 3.',
          'Binary needs 3 comparisons — the array must be fully walked; linear needs 1.',
          'Binary needs 5 comparisons and linear needs 5 — both must touch every cell once.',
          'Binary needs 1 and linear needs 1, because both targets sit at lucky positions.'
        ],
        answer: 0,
        explain: 'The sorted ledger’s middle index is 2, and the cell there holds exactly 301, so binary search hits on its first probe — 1 comparison. Linear search reads 412, then 265, then 388 at index 2 — 3 comparisons. Option 1 borrows the 154 story: hunting 154 does cost binary search 2 probes (mid 2 reads 301, go left, mid 0 reads 154), but 301 is the lucky midpoint hit. Option 2 confuses binary search with a full walk — halving never touches every cell, which is the entire point of the precondition. Option 3 describes a linear worst case that neither hunt reaches — linear stops at the find, and 388 sits at index 2. Option 4 is half lucky: the binary hit is genuine, but only 412 at index 0 is the 1-comparison best case for linear search on this ledger.'
      },
      {
        q: 'This unit ends at a doorstep. Which census belongs to chapter 3, “Objects and Classes”, as this review hands the trail over?',
        options: [
          'The 8 primitive types and their widths, from byte at 8 bits to long at 64 bits.',
          'The 5 selection forms and the 4 loop forms, with the short-circuit gates.',
          'Constructors, equals and hashCode, records, and packages.',
          'Searching, sorting and recursion — the algorithmic spine.',
          'The IO census: Scanner on System.in, println, and printf with its format codes.'
        ],
        answer: 2,
        explain: 'The doorstep census is four items: constructors — with the static factory alternative — equals and hashCode proved inseparable, records as the honest data carrier, and packages with JARs; that is option 2, exactly as the week plan’s final banner states it. Option 0 recites lesson 2.1’s primitive census, which stays behind as the value world. Option 1 recites 2.2’s control census, and option 3 recites 2.5’s algorithm census — both are this unit’s property and already closed. Option 4 recites 2.4’s IO census, which chapter 3 does not reopen. The doorstep is specifically the object world’s furniture: how objects are born, how they are compared, how they are carried and how they are shipped.'
      }
    ]
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'An exam paper prints four lines: the integer quotient and the remainder of 7 divided by 2, the double sum 0.1 + 0.2, and the cast (byte) 200. Predict the four printed lines, and name the law each line demonstrates.',
            solution: [
              'Take the two integer operands first: 7 and 2 are both int literals, so 7 / 2 uses integer division, which truncates toward zero and never rounds.',
              'So, the first line prints 3 and the second prints 1, because 7 % 2 is the remainder after the quotient is taken — 3 × 2 = 6, and 7 − 6 = 1.',
              'Now, the double world: neither 0.1 nor 0.2 has an exact binary form, so their sum prints 0.30000000000000004 — the standing reason never to test doubles with ==.',
              'Check the cast last: (byte) 200 keeps only the low 8 bits of 200, which wraps to −56 — the same odometer law that rolls the int maximum 2,147,483,647 over to the minimum.',
              'Hence the four lines are 3, 1, 0.30000000000000004 and −56 — truncation, remainder, binary honesty, the 8-bit wrap.'
            ],
            answer: '3 · 1 · 0.30000000000000004 · −56 — each line one pinned law of lesson 2.1.'
          },
          {
            q: 'The club walks the fee ledger {2,400, 1,800, 2,000, 1,800, 2,400} through an accumulator loop that starts at 0 and adds one fee per iteration. Trace the accumulator through all five iterations and state the printed sum.',
            solution: [
              'Take the accumulator total at 0 before the loop body has ever run — the running total held in a variable.',
              'So, the five iterations add 2,400, then 1,800, then 2,000, then 1,800, then 2,400 — the ledger walks 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.',
              'Now, check the pattern behind the numbers: the two guides Asha and Esha both pay 2,400, the two trekkers Bala and Divya both pay 1,800, and Chetan pays the 2,000 between them — the census is 2,400 + 1,800 + 2,000 + 1,800 + 2,400.',
              'Check the shape as well: five iterations, five fees, one accumulator — the classic for with init, test and update in three slots.',
              'Hence the printed sum is 10,400, traced honestly cell by cell.'
            ],
            answer: '10,400 — traced 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.'
          },
          {
            q: 'A program holds the trail name Rajgad in a String variable t, calls toUpperCase on it, ignores the returned value, and prints t. What does it print, what happened to the returned object, and what one-line change prints RAJGAD instead?',
            solution: [
              'Take the variable t pointing at the string object holding Rajgad — the original, which the immutability contract says can never change.',
              'So, the toUpperCase call evaluates and returns a NEW string object holding RAJGAD — but the ignored return is assigned to nothing, so no variable holds it and it becomes garbage.',
              'Now, the print asks t what it holds — and t still points at the untouched original Rajgad.',
              'Check the fix: assign the return back, so the variable t re-points to the new RAJGAD object — exactly the side-by-side picture in the figure below.',
              'Hence the original program prints Rajgad; the fixed one prints RAJGAD.'
            ],
            answer: 'The trap prints Rajgad; only re-pointing t to the returned new string prints RAJGAD.',
            figures: [
              {
                caption: 'The mutation-ignored trap walked: left — the ignored return creates a discarded RAJGAD object that no variable holds, so t keeps Rajgad and prints Rajgad; right — assigning the return re-points t to RAJGAD and prints RAJGAD.',
                svg: jav2RTraceSvg()
              }
            ]
          },
          {
            q: 'Walk the km ledger {412, 265, 388, 154, 301} once with a single loop and report the aggregate census — the sum, the mean, the maximum and the minimum — naming which member owns each extreme.',
            solution: [
              'Take the five values in index order: 412 is Asha at index 0, 265 is Bala, 388 is Chetan, 154 is Divya at index 3, and 301 is Esha at index 4.',
              'So, the running sum climbs 412 → 677 → 1,065 → 1,219 → 1,520 — five additions on one accumulator.',
              'Now, the mean divides by the count in the double world: 1,520 / 5 = 304.0 — the .0 only survives if the division leaves the int world.',
              'Check the extremes: 412 is the maximum and belongs to Asha, while 154 is the minimum and belongs to Divya.',
              'Hence the census is sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).'
            ],
            answer: 'Sum 1,520 · mean 304.0 · max 412 (Asha) · min 154 (Divya).'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the trips matrix — 3 trails by 2 years, rows Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3} — and report the three row sums, the two column sums, and the grand total, showing both roads to the grand total.',
            solution: [
              'Take the matrix as drawn: rows are trails, columns are years, and every cell is reached as trips[row][column].',
              'So, the row sums add each trail’s two years: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5.',
              'Now, the column sums add down the years instead: the 2025 column is 7 + 2 + 2 = 11 and the 2026 column is 5 + 4 + 3 = 12 — the chapter 1 pin held.',
              'Check the grand total both ways: 12 + 6 + 5 = 23 across the rows, or 11 + 12 = 23 across the columns — row-major and column-major walk the same six cells in two orders.',
              'Hence rows 12, 6 and 5; columns 11 and 12; grand total 23.'
            ],
            answer: 'Row sums 12, 6, 5; column sums 11 (2025) and 12 (2026); grand total 23 either road.'
          },
          {
            q: 'Three String variables are built: a and b both hold the literal Kalsubai, and c is built with new String from the same characters. State the verdicts of a == b, a == c and a.equals(c), and explain each verdict from the pool law.',
            solution: [
              'Take a and b first: two equal string literals intern to ONE object in the pool, so a and b hold the same address.',
              'So, a == b is true — the reference comparison finds one address behind two names.',
              'Now, c is different: new String always builds a fresh object off the pool, so a == c is false even though every character matches.',
              'Check the content question: a.equals(c) compares the characters and is true — equals is the content test, == the identity test, and that split is the standing trap of the string world.',
              'Hence a == b true, a == c false, a.equals(c) true — identity versus content, decided by the pool.'
            ],
            answer: 'a == b is true · a == c is false · a.equals(c) is true — the pool interns literals, new String does not.'
          },
          {
            q: 'On the sorted ledger {154, 265, 301, 388, 412}, binary search hunts 301; on the unsorted ledger {412, 265, 388, 154, 301}, linear search hunts 154. Count the comparisons for each hunt, and state the precondition that separates the two searches.',
            solution: [
              'Take the sorted hunt first: the interval is the whole five cells, so the first midpoint is index 2.',
              'So, the probe at index 2 reads 301 — the target itself — and the search stops after 1 comparison.',
              'Now, the linear hunt on the unsorted ledger: 154 is compared against 412, then 265, then 388, then 154 — found at index 3 after 4 comparisons.',
              'Check the asymmetry: 412 would have been the linear best case at 1 comparison, and 154 sits one cell short of the worst — linear work grows with position, and only the find stops it.',
              'Hence binary needs 1 comparison — the lucky midpoint hit — linear needs 4, and binary’s precondition is the sorted array: without it, the halving logic has no meaning.'
            ],
            answer: 'Binary 1 comparison · linear 4 — and binary search is legal only on a sorted array.'
          },
          {
            q: 'A club program walks the km ledger with a loop whose test reads i <= km.length and prints km[i] on each pass. Find the bug, name the exact exception and the iteration that fires it, and give the one-character fix.',
            solution: [
              'Take the array’s honest size law: km has length 5, created fixed, with legal indices 0 through 4 — an array’s length never changes after creation.',
              'So, the loop’s five correct passes print 412, 265, 388, 154 and 301 — but the inclusive test demands one more iteration at i = 5.',
              'Now, km[5] is one step past the fence: Java checks the index against the length at every access and throws ArrayIndexOutOfBoundsException on that sixth pass.',
              'Check the fix: the test must read i < km.length — the strict inequality walks exactly the five legal cells, the standing off-by-one cure.',
              'Hence the bug is the inclusive bound: five lines print, then the sixth pass throws; the fix replaces <= with <.'
            ],
            answer: 'km[5] throws ArrayIndexOutOfBoundsException on the sixth pass; the fix is the strict test i < km.length.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Audit the algorithmic spine in one sitting: how many comparisons does linear search need to find 388, how many probes does binary search need to find 301 on the sorted ledger, how many passes and how many swaps does selection sort make on the five-value ledger, and how many calls does the recursive sum make?',
            solution: [
              'Take each count from its pinned walk: linear search for 388 starts at index 0 and reads 412, 265, then 388 — 3 comparisons, found at index 2.',
              'So, binary search for 301 on the sorted ledger {154, 265, 301, 388, 412} probes the midpoint index 2 first and hits immediately — 1 comparison.',
              'Now, selection sort organises the ledger in 4 passes but only 3 of them swap: 154 swaps with 412, 301 swaps with 388, and 412 swaps with 388 — the 265 pass finds its minimum already in place.',
              'Check the recursion: the recursive sum makes 5 calls — four that split the ledger and one base case at the single remaining value — and the unwinds rebuild 1,520.',
              'Hence the audit reads 3 comparisons, 1 probe, 4 passes with 3 swaps, 5 calls — the whole algorithmic census on one plate, drawn below.'
            ],
            answer: '3 comparisons · 1 probe · 4 passes with 3 swaps · 5 calls.',
            figures: [
              {
                caption: 'The count-the-work plate: binary search hits 301 at midpoint index 2 in 1 comparison while linear search reads three cells for 388; selection sort finishes in 4 passes with 3 swaps; the recursive sum makes 5 calls and unwinds to 1,520.',
                svg: jav2RWorkSvg()
              }
            ]
          },
          {
            q: 'The club joins the three trail names into one line — Kalsubai, Rajgad, Harishchandragad — with a comma and a space after each of the first two names, using a loop. State the plan as five append steps, give the length of the final line, and compare what the naive + loop discards against what one StringBuilder does.',
            solution: [
              'Take the join plan as the builder lesson framed it: three names and two separators, appended one after another — five append steps in all.',
              'So, the final line runs 8 + 2 + 6 + 2 + 16 = 34 characters, because Kalsubai measures 8, each separator is a comma and a space, Rajgad measures 6, and Harishchandragad measures 16.',
              'Now, the naive + world pays the immutability price five times: every concatenation builds a NEW string and throws the previous one away — 5 discarded temporaries on the garbage rail.',
              'Check the builder world: ONE StringBuilder takes the five appends in place — the carrier grows, nothing is discarded, and the join is the honest cure whenever concatenation lives in a loop.',
              'Hence the line Kalsubai, Rajgad, Harishchandragad is 34 characters long; the naive loop leaves five discarded temporaries, the builder leaves one growing carrier.'
            ],
            answer: '34 characters — five appends on one builder against 5 discarded temporaries in the naive + loop.'
          },
          {
            q: 'The unit closes at a doorstep. Name the four items of chapter 3’s census, match each to a pinned witness already owned from unit 2, and state the reading strategy for each of the unit’s three exam shapes.',
            solution: [
              'Take the doorstep census as named: constructors, equals and hashCode as an inseparable pair, records, and packages — four items, the threshold of chapter 3.',
              'So, match the pair first: the == versus equals split on strings is the trap chapter 3 resolves by proving equals and hashCode inseparable — two objects claiming equality must agree on their hash code.',
              'Now, match the rest: the roster’s typed columns — name, age, city, tier, fee, km — are exactly the fields a constructor initialises and a record carries honestly, and the String[] of names is the reference array that becomes an array of Member objects; packages then give those classes their namespace.',
              'Check the craft against the plate below: predict the output by walking every line, find the bug by naming the law each line relies on, count the work by counting probes, passes and calls honestly.',
              'Hence the four items stand matched — constructors to the typed columns, equals and hashCode to the string trap, records to the data carrier, packages to the namespace — and each exam shape has its strategy.'
            ],
            answer: 'Constructors · equals and hashCode · records · packages — each anticipated by a pinned witness, each exam shape with its strategy.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk every line), find the bug (name the law), count the work (probes, passes, calls) — each with its standing traps from this unit.',
                svg: jav2RCraftSvg()
              }
            ]
          }
        ]
      }
    ]
  }
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson2R: Lesson = {
  id: 'jav-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
    'the unit census: six lessons, one vocabulary — types (8 primitives, the wrap, the casts, the pool), control flow (5 + 4 forms, the short-circuit), strings (immutability, == vs equals, the builder), arrays (the fence, the grid, the IO census), the algorithmic spine (probes, passes, the recursion stack)',
    'every number recited from the pins: int max 2,147,483,647; 0.1 + 0.2 = 0.30000000000000004; the fee sum 10,400; the km census 1,520/304.0/412/154; the trips grid 12 + 11 = 23; the 1-probe binary hit; the 3-swap selection walk; the 5-call recursive sum; 5! = 120',
    'the concept map walked edge by edge: types → variables → control flow → strings (references, the pool) → arrays (the value/reference echo) → algorithms (the loops on the arrays)',
    'the exam craft: the predict-the-output (the wrap, the mutation ignored, the loop off-by-one, the recursion trace), the find-the-bug (== on strings, km[5], the missing base case), the count-the-work (probes, passes) — AP Units 2/3/4/6/7/10 + OCA named as the unit’s map',
    'the week plan: one seat per day (5 days), the map redrawn from memory, the doorstep on day 7',
    'the doorstep: chapter 3 Objects and Classes — the constructor census, equals and hashCode PROVED inseparable, records, packages and JARs; the roster becomes objects',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (predict, find-the-bug, count-the-work)',
    'state the two-worlds discipline and where every later surprise traces from',
    'say what chapter 3 gives the club and why the roster becomes objects',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
    'jav-string-immutability',
    'jav-arrays-io-census',
    'jav-search-sort-recursion',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}

