import type { Block } from '../../../src/data/library/types'

function jav2RMapSvg(): string {
  const stations = [
    {
      chip: '2.1', title: 'Types',
      law1: 'value vs reference', law2: 'the heap holds objects',
      w1: '8 primitive types', w2: 'max 2,147,483,647'
    },
    {
      chip: '2.2', title: 'Control flow',
      law1: 'decide, then repeat', law2: 'the &amp;&amp; and || gates',
      w1: '5 selections · 4 loops', w2: 'fee sum 10,400'
    },
    {
      chip: '2.3', title: 'Strings',
      law1: 'strings never change', law2: 'methods return new',
      w1: 'lengths 8 · 6 · 16', w2: 'one interned object'
    },
    {
      chip: '2.4', title: 'Arrays',
      law1: '0-based, fixed length', law2: 'values or references',
      w1: 'sum 1,520 · mean 304.0', w2: 'grid grand total 23'
    },
    {
      chip: '2.5', title: 'Algorithms',
      law1: 'loops on the arrays', law2: 'search · sort · recurse',
      w1: 'linear 3 · binary 1', w2: '3 swaps · 5 calls'
    }
  ]
  const xs = [36, 244, 452, 660, 868]
  let s = '<svg viewBox="0 0 1092 216" role="img" aria-label="Unit 2 concept map: five stations on one trail. Station 2.1 Types: value versus reference, 8 primitive types, int max 2,147,483,647. Station 2.2 Control flow: 5 selections, 4 loops, fee sum 10,400. Station 2.3 Strings: immutable strings, lengths 8, 6 and 16, one interned object. Station 2.4 Arrays: 0-based fixed length, sum 1,520, mean 304.0, grid grand total 23. Station 2.5 Algorithms: linear 3 comparisons, binary 1 probe, 3 swaps, 5 calls. The trail continues to chapter 3.">'
  s += '<defs><marker id="j2rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="52" font-size="12" fill="#64748b">the unit spine</text>'
  s += '<text x="1040" y="111" font-size="12" fill="#64748b">to ch.3</text>'
  s += '<line x1="16" y1="125" x2="30" y2="125" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="125" r="3" fill="#94a3b8"/>'
  s += '<line x1="1036" y1="125" x2="1062" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>'
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 168 + 3
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="125" x2="${x2}" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="70" width="168" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="78" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="91" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="92" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="116" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="133" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="142" x2="${x + 158}" y2="142" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '</g></svg>'
  return s
}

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
