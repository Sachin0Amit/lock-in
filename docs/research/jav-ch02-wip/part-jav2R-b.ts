import type { Block } from '../../../src/data/library/types'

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
