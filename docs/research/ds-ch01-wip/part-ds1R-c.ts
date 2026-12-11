import type { Block } from '../../../src/data/library/types'

function ds1RRosterPanelSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', green = '#059669', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const roster = [
    ['41207', 'Anaya'], ['41538', 'Bhaskar'], ['42189', 'Chinmay'], ['42640', 'Divya'],
    ['43311', 'Esha'], ['43952', 'Farid'], ['44603', 'Gauri'], ['45264', 'Harsh'],
    ['45905', 'Indrayani'], ['46546', 'Jayant'], ['47187', 'Kiran'], ['47828', 'Lalita'],
    ['48469', 'Mandar'], ['49110', 'Niraja'], ['49751', 'Omkar'],
  ]
  const mids: [number, number][] = [[8, 1], [12, 2], [10, 3], [11, 4]]
  p.push('<text x="14" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The 15-name ledger with the binary mids marked — the Kiran walk, PNR 47187</text>')
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 64, cx = x + 30
    const isFound = i === 10
    p.push('<rect x="' + x + '" y="96" width="60" height="66" rx="6" fill="' + (isFound ? green : panel) + '" opacity="' + (isFound ? '0.16' : '1') + '"/>')
    p.push('<rect x="' + x + '" y="96" width="60" height="66" rx="6" fill="none" stroke="' + (isFound ? green : light) + '" stroke-width="' + (isFound ? '1.8' : '1') + '"/>')
    p.push('<text x="' + cx + '" y="112" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + (i + 1) + '</text>')
    p.push('<text x="' + cx + '" y="133" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + roster[i][0] + '</text>')
    p.push('<text x="' + cx + '" y="153" ' + F + ' font-size="10" fill="' + mid + '" text-anchor="middle">' + roster[i][1] + '</text>')
  }
  for (const [pos, probe] of mids) {
    const cx = 14 + (pos - 1) * 64 + 30
    const last = probe === 4
    const col = last ? green : amber
    p.push('<line x1="' + cx + '" y1="82" x2="' + cx + '" y2="96" stroke="' + col + '" stroke-width="1.2"/>')
    p.push('<circle cx="' + cx + '" cy="70" r="11" fill="' + panel + '" stroke="' + col + '" stroke-width="1.6"/>')
    p.push('<text x="' + cx + '" y="74.5" ' + F + ' font-size="11" fill="' + col + '" text-anchor="middle" font-weight="600">' + probe + '</text>')
  }
  p.push('<text x="14" y="186" ' + F + ' font-size="11.5" fill="' + mid + '">probe 1 → mid 8 reads Harsh 45264, too small (low 9) · probe 2 → mid 12 reads Lalita 47828, too large (high 11)</text>')
  p.push('<text x="14" y="204" ' + F + ' font-size="11.5" fill="' + mid + '">probe 3 → mid 10 reads Jayant 46546, too small (low 11) · probe 4 → mid 11 reads Kiran 47187 — found</text>')
  p.push('<text x="14" y="226" ' + F + ' font-size="12" fill="' + green + '" font-weight="600">the worst-case law: ⌈log₂ 15⌉ = 4 — the walk pays exactly 4 probes, found or absent</text>')
  return '<svg viewBox="0 0 1000 240" role="img" aria-label="The 15-passenger ledger redrawn as a panel with the binary mids badged: probes 1 to 4 read positions 8, 12, 10 and 11, and Kiran 47187 is found at the fourth probe">' + p.join('') + '</svg>'
}

function ds1RProbeDrillSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const rows = [
    { pr: 1, lo: 1, hi: 15, mid: 8, read: 'Harsh 45264', verdict: 'too large — high becomes 7' },
    { pr: 2, lo: 1, hi: 7, mid: 4, read: 'Divya 42640', verdict: 'too small — low becomes 5' },
    { pr: 3, lo: 5, hi: 7, mid: 6, read: 'Farid 43952', verdict: 'too small — low becomes 7' },
    { pr: 4, lo: 7, hi: 7, mid: 7, read: 'Gauri 44603', verdict: 'too small — low 8 crosses high 7: exhausted' },
  ]
  const xpos = (pos: number) => 70 + (pos - 1) * 54
  p.push('<text x="16" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The fresh drill — PNR 44970 on the 15-name ledger: probes 8, 4, 6, 7, then exhaustion</text>')
  for (let r = 0; r < 4; r++) {
    const yT = 52 + r * 72, row = rows[r]
    p.push('<text x="16" y="' + yT + '" ' + F + ' font-size="11.5" fill="' + mid + '">probe ' + row.pr + ' — low ' + row.lo + ' · high ' + row.hi + ' · mid ' + row.mid + ': reads ' + row.read + ', ' + row.verdict + '</text>')
    p.push('<rect x="' + (xpos(row.lo) - 27) + '" y="' + (yT + 21) + '" width="' + (xpos(row.hi) - xpos(row.lo) + 54) + '" height="12" rx="6" fill="' + panel + '"/>')
    for (let pos = 1; pos <= 15; pos++) {
      p.push('<line x1="' + xpos(pos) + '" y1="' + (yT + 17) + '" x2="' + xpos(pos) + '" y2="' + (yT + 37) + '" stroke="' + light + '" stroke-width="1"/>')
      p.push('<text x="' + xpos(pos) + '" y="' + (yT + 52) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + pos + '</text>')
    }
    p.push('<circle cx="' + xpos(row.mid) + '" cy="' + (yT + 27) + '" r="7" fill="' + amber + '"/>')
  }
  p.push('<text x="16" y="344" ' + F + ' font-size="12" fill="' + ink + '" font-weight="600">exhausted after 4 probes — 44970 is absent: it lands in the gap between Gauri 44603 and Harsh 45264</text>')
  p.push('<rect x="16" y="356" width="180" height="30" rx="5" fill="' + panel + '" stroke="' + light + '"/>')
  p.push('<text x="106" y="375" ' + F + ' font-size="11.5" fill="' + mid + '" text-anchor="middle">Gauri · 44603 · pos 7</text>')
  p.push('<rect x="204" y="356" width="170" height="30" rx="5" fill="none" stroke="' + amber + '" stroke-width="1.4" stroke-dasharray="5 4"/>')
  p.push('<text x="289" y="375" ' + F + ' font-size="11.5" fill="' + amber + '" text-anchor="middle" font-weight="600">the gap — 44970 lands here</text>')
  p.push('<rect x="382" y="356" width="180" height="30" rx="5" fill="' + panel + '" stroke="' + light + '"/>')
  p.push('<text x="472" y="375" ' + F + ' font-size="11.5" fill="' + mid + '" text-anchor="middle">Harsh · 45264 · pos 8</text>')
  p.push('<text x="578" y="375" ' + F + ' font-size="11" fill="' + sec + '">the insertion point — where a sort would seat it</text>')
  return '<svg viewBox="0 0 900 400" role="img" aria-label="The probe-drill board: target PNR 44970 walked probe by probe — positions 8, 4, 6 and 7 — with the live interval narrowing each time until the walk is exhausted and the verdict lands in the gap between Gauri 44603 and Harsh 45264">' + p.join('') + '</svg>'
}

export const blocks1Rc: Block[] = [
  { kind: 'heading', text: 'The Craft Census' },
  { kind: 'para', text: 'The unit’s craft is examinable, and the exam has three standing forms — all of them drills on witnesses you have already re-run above. Probe-walking MCQs hand you a target and a sorted ledger and ask for the trace: the honest answer names low, high, mid, the PNR read and the verdict at every probe. Complexity-identification MCQs hand you an operation and ask for its growth class. Contract-identification MCQs hand you five lines and ask which one is the ADT and which the implementation. The GATE CSE Section 4 register — arrays, stacks, queues, linked lists, trees, BSTs, heaps — is the roster these forms draw from, and it is exactly the register of chapters 2 through 6 of this book.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S4 register, recited whole', text: 'Section 4, Programming and Data Structures, names arrays, stacks, queues, linked lists, trees, BSTs and heaps. Unit 1 opened that roster: the walks lived on an array’s promise, the ADT idea is what a stack or a queue promise, and the complexity contract is how every one of them is priced. Chapters 2 through 6 fill the register structure by structure, and the three MCQ forms are how it is examined. The exam-style items in this book’s quizzes and exercises are labelled as such — no real past-paper questions are reproduced.' },
  { kind: 'para', text: 'Here is the probe-walking form demonstrated once, end to end, on a target no seat of this unit has searched — a fresh drill. Watch the discipline rather than the answer: every probe names its live interval, its mid, its PNR read and its verdict, and nothing is skipped. That discipline, not cleverness, is what the exam pays for — and what a reviewer should be able to perform cold.' },
  { kind: 'example',
    title: 'Illustration 2. Walk a fresh probe drill: PNR 44970',
    steps: [
      'Take the fresh target PNR 44970 and the 15-name ledger, strictly ascending — the entry ticket is in place, low 1 to high 15.',
      'So, probe 1 reads mid 8: Harsh 45264, which is too large — high falls to 7. Probe 2 reads mid 4: Divya 42640, too small — low rises to 5.',
      'Now, probe 3 reads mid 6: Farid 43952, too small — low rises to 7. Probe 4 reads mid 7: Gauri 44603, too small — low rises to 8 and crosses high 7: the interval is empty and the walk is exhausted.',
      'Check the verdict against the ledger: 44603 < 44970 < 45264, so the target is absent and lands in the gap between Gauri 44603 (position 7) and Harsh 45264 (position 8) — an insertion point, in exactly the 46000 walk’s manner of failing.',
      'Hence the trace is 8, 4, 6, 7 — four probes, the worst-case law ⌈log₂ 15⌉ = 4 holding for an absent target too; the exercises below re-run this drill on the board, figure and all.',
    ],
    answer: 'Probes 8, 4, 6, 7 — exhausted at four; 44970 is absent, landing between Gauri 44603 and Harsh 45264.' },
  { kind: 'para', text: 'The complexity-identification form is the register recited as multiple choice: given the operation, name the class. The five answers never change. A berth read is $O(1)$ — the address arithmetic computes it; a sorted search is $O(\\log n)$ — six probes on sixty, eleven on twelve hundred; a full read is $O(n)$ — sixty or 1,200; a sort is $O(n \\log n)$ — the 360 probe-units paid once; an all-pairs greeting is $O(n^2)$ — 1,770 handshakes on the festival platform. The unit’s exactness rule is the defence against this form’s traps: ⌈log₂ 60⌉ = 6 exactly, never “about 6”, and the average-success count 30.5 is a number, not a vibe. When a distractor offers 30 instead of 30.5, or six probes where the ledger demands sixty, the ledger in your head should reject it before the clock does.' },
  { kind: 'para', text: 'The contract-identification form hands you five lines and asks which one belongs in the ADT. The test is the what-never-how question. A contract line names an operation and its observable meaning; an implementation line names a mechanism — cells, couplings, walks or resizes. “insert(i, x) places x at position i, so a later access(i) returns x” is contract. “Shift every berth one cell to the right to open position i” is implementation — the array future. “Re-couple the head link so the new node precedes the old first” is implementation — the linked future. “Walk from the first node, counting i steps” is implementation, and “double the backing array when the last cell fills” is implementation — a policy the contract is free to break. Five lines, one what, four hows.' },
  { kind: 'para', text: 'The craft census closes with the study discipline, because a unit review is a plan or it is a decoration. The unit is small enough to re-read honestly inside one week, and the plan below is the pacing the seats were built for. It front-loads the walks and the contracts, gives the borrowed vocabulary a day of its own, and leaves the exercises the room they need:' },
  { kind: 'list', marker: 'decimal', items: [
    'Days 1–2 — re-read seats 1.1 and 1.2 together: first the walks (9 by name, 15 worst, the mids 8, 12, 10, 11, the absent 8, 12, 10, 9), then the three contracts (List 5, Stack 4, Queue 4) and the two platform walks (the plates t4-first, the tea stall Anaya-first).',
    'Day 3 — re-read seat 1.3: the probe unit, the five classes priced 1, 6, 60, 360 and 1,770 on the festival world, and the doubling ladder 6, 7, 8, 9, 10, 11.',
    'Days 4–5 — work the exercises below end to end, pencil in hand; every solution re-runs a pinned witness, and the two solution boards — the roster panel and the probe drill — are drawn exactly where they aid the chain.',
    'The weekend — re-read this review: recite the concept map’s four edges with their questions, take the quiz cold, and stand on the chapter 2 doorstep.',
  ] },
  { kind: 'para', text: 'Why this pacing works is not sentiment. Spaced re-reading plus re-running beats a single long re-read, and the unit’s numbers are few enough that every one of them can be re-derived from the 15-name ledger in under a minute. By the weekend, the ledger, the probe ledgers and the five-class register should all be recall rather than lookup — which is the only state in which the exam forms feel short.' },
  { kind: 'heading', text: 'The Doorstep: Arrays and Strings' },
  { kind: 'para', text: 'Chapter 2 is called *Arrays and Strings*, and it is where the first structure walks onto the table. The array’s contract you already know from the two-prices preview: access(i) in $O(1)$, insert at the head in $O(n)$. What chapter 2 opens is the HOW behind that first price — the contiguous contract. The coach’s berths sit side by side at a fixed spacing, so berth i sits at offset base + i: the seat number is computed by address arithmetic, one multiply-free step, never searched. That single fact is the $O(1)$ witness of seat 1.3 made mechanical, and it is why the array future bought access at a constant price while paying in shifts at the head.' },
  { kind: 'para', text: 'The chapter then walks the contract through its paces. One-dimensional arrays are the roster you have been probing all unit — fifteen cells, one spine, the entry ticket. Two-dimensional arrays are the coach-grid of berths, and the row-major and column-major census decides how that grid is laid onto the one-dimensional memory — a decision with a price, priced on the same table. Strings arrive as structures in their own right: a contiguous run of characters with a length to report and a search of their own to walk. The GATE register begins in earnest here — “arrays” is the first name on the Section 4 list — and every later structure is either built on the array’s contiguity or defined against it.' },
  { kind: 'callout', tone: 'insight', title: 'Why contiguity pays', text: 'Contiguity is a promise about addresses: if cell i sits at base + i × spacing, then any cell’s address is one multiply and one add away — the same work for the first berth or the fifteenth, for a roster of 15 or a Mela of 1,200. That is the whole of $O(1)$: not speed, but work that does not grow. Chapter 2’s arithmetic makes the promise literal; every figure you re-ran in this unit quietly assumed it.' },
  { kind: 'para', text: 'So the unit closes where it opened, with a question about cost. Seat 1.1 measured brute force and bought organisation; seat 1.2 wrote the promise as a contract; seat 1.3 priced the promise in borrowed classes; and this review recited the lot. The concept map is on the table, the week plan is set, and the register’s first structure — the array, with strings beside it — is standing at the door. The valley line runs on: array at ch.2, linked list at ch.3, stack and queue at ch.4, tree at ch.5, heap at ch.6, hash table at ch.7, graph and disjoint set at ch.8. Knock.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'On the PNR-sorted roster of the 8:05 Ambavane service, searching for Indrayani BY NAME costs 9 probes. Why?', options: ['The ledger is sorted by PNR, not by name, so a name search cannot halve — it reads positions 1 through 9, where Indrayani sits', 'The ledger is also name-sorted, so the scan is really binary and needs 9 halvings', 'Because ⌈log₂ 15⌉ = 9 — the logarithm law sets the name-walk’s worst case', 'Because names hash to positions, and Indrayani hashes to position 9', 'Because Indrayani’s PNR 45905 is the median PNR, and the scan starts at the median'], answer: 0, explain: 'The ledger is sorted by PNR, and names do not inherit that order — Indrayani is the ninth PNR, not the ninth name — so a name scan cannot halve and must read positions 1 through 9: option (a) is right. (b) inverts the sort-honesty: the roster is name-unsorted, and that is the whole point of the 9-probe witness. (c) misstates the logarithm law — ⌈log₂ 15⌉ = 4, and 4 is the PNR-walk’s price, not the name-walk’s. (d) imports hashing, which no seat of this unit used. (e) is doubly wrong: position 9 is not the median (position 8 is), and a linear scan starts at 1, never at a median.' },
    { q: 'Sorting the 60-passenger Diwali manifest once costs the borrowed scale 60 × 6 = 360 probe-units. Which complexity class does that one-time price belong to?', options: ['$O(1)$ — a constant, because 360 is just a number', '$O(n)$ — linear, because 60 cells are read', '$O(n \\log n)$ — the sort’s honest scale, n read-passes each paying a logarithmic price', '$O(n^2)$ — quadratic, like the 1,770-greeting handshake', '$O(\\log n)$ — logarithmic, because 6 probes find any passenger'], answer: 2, explain: 'The 360 is 60 × 6 — n cells each paid at a logarithmic price — which is exactly the $O(n \\log n)$ scale seat 1.3 borrowed for the sort, so (c) is right. (a) mistakes a large constant for the constant class: 360 is a number, but the growth is what the class names. (b) is the full-read price $O(n)$ — the manifest read once, not sorted. (d) is the handshake’s class: the all-pairs 1,770 greeting is a different witness on the same platform. (e) is the sorted-search price — the 6 alone, forgetting that a sort must touch every cell.' },
    { q: 'Which ONE of these five lines belongs in the List ADT’s contract — the what — rather than an implementation — the how?', options: ['Shift every berth one cell to the right to open position i for the newcomer', 'Re-couple the head link so the new node precedes the old first node', 'Walk from the first node, counting i steps before stopping', 'Double the backing array when the last cell fills', 'insert(i, x) places x at position i, so a later access(i) returns x — nothing is said about cells or couplings'], answer: 4, explain: 'Only (e) states an observable meaning — insert, then a later access returns x — and names no mechanism; that is the contract. (a) is the array future’s mechanism (shifting); (b) is the linked future’s (re-coupling); (c) is the linked walk used to reach a cell; (d) is a resize policy — a genuine implementation choice, but one the contract is free to break. All four name a how; the ADT is the what, and the what is all the client may rely on.' },
    { q: 'A fresh PNR 44970 is searched on the 15-name ledger. Which trace is the honest one?', options: ['8, 12, 10, 9 — exhausted at 4, absent between 45905 and 46546', '8, 4, 6, 7 — exhausted at 4, absent between 44603 and 45264', '8, 4, 6, 5 — found at the 4th probe', '8, 12, 10, 11 — found at the 4th probe', '8, 4, 2, 1 — found at the 4th probe'], answer: 1, explain: 'The honest trace is (b): mid 8 reads Harsh 45264, too large, high 7; mid 4 reads Divya 42640, too small, low 5; mid 6 reads Farid 43952, too small, low 7; mid 7 reads Gauri 44603, too small, low 8 crosses high 7 — absent between Gauri 44603 and Harsh 45264. (a) is the 46000 walk, the unit’s other absent target — its gap is 45905/46546, one station further up the ledger. (c) is Esha’s found-walk: 43311 sits at position 5, so the fourth probe lands mid 5 and finds. (d) is Kiran’s canonical walk, found at position 11. (e) is Anaya’s walk — 41207 at position 1, four “too large” verdicts in a row.' },
    { q: 'The 60-passenger Diwali Special is searched by linear scan. What are the worst-case and the average-success probe counts?', options: ['worst 60, average 30', 'worst 60, average 6', 'worst 60, average 30.5', 'worst 30.5, average 6', 'worst 1,200, average 600.5'], answer: 2, explain: 'The linear worst on sixty cells is the full read, 60; the average successful search prices the average position, (1 + 60) / 2 = 30.5 — so (c) is right. (a) truncates the average — the honest number is 30.5, and the unit’s exactness rule rejects the quiet rounding. (b) hands the binary worst (6) to the linear average — a class mix-up the register should catch. (d) scrambles worst and average and swaps in the binary number for both. (e) reads the Mela census — 1,200 cells and its own average (1 + 1,200) / 2 = 600.5 — the right arithmetic on the wrong train.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Re-run the by-name scan on the 15-name ledger: how many probes does finding Omkar by name cost, and how many does an absent name cost? State the law behind the shared answer.', solution: [
        'Take the ledger and search by NAME, not PNR: the roster is PNR-sorted, not name-sorted, so the scan must read from position 1 with no halving available.',
        'So, Omkar sits at position 15 — the scan reads positions 1 through 15 and pays the 15th probe at the end.',
        'Now, an absent name cannot be ruled out by any cell it passes: only the roster’s end can say no, so the scan also exhausts 15 probes.',
        'Check the law: the linear worst case is the roster length n, whether the target is last or absent — 15 here.',
        'Hence both answers are 15 probes — the pinned linear worst of seat 1.1.',
      ], answer: 'Omkar by name: 15 probes; an absent name: 15 probes — the linear worst case is n.' },
      { q: 'Re-run the canonical binary walk: find Kiran, PNR 47187, on the 15-name ledger. Name every probe’s low, high, mid, PNR read and verdict, and close with the worst-case law.', solution: [
        'Take the sorted ledger and the target 47187; the live interval opens at low 1, high 15.',
        'So, probe 1 reads mid 8 — Harsh 45264, too small; low rises to 9. Probe 2 reads mid 12 — Lalita 47828, too large; high falls to 11.',
        'Now, probe 3 reads mid 10 — Jayant 46546, too small; low rises to 11. Probe 4 reads mid 11 — Kiran 47187, found.',
        'Check the count against the law: four probes, and ⌈log₂ 15⌉ = 4 because 2³ = 8 < 15 ≤ 16 = 2⁴ — no walk on this ledger could be asked to pay more.',
        'Hence the trace is 8, 12, 10, 11 — found at the fourth probe, exactly as pinned.',
      ], answer: 'Probes 8, 12, 10, 11 — found at the fourth; the law ⌈log₂ 15⌉ = 4.', figures: [
        { caption: 'The roster panel: the 15-name ledger with the binary mids 8, 12, 10 and 11 badged — Kiran found at the fourth probe.', svg: ds1RRosterPanelSvg() },
      ] },
      { q: 'Recite the three contracts’ operation censuses: name every verb of the List, the Stack and the Queue, and say what the plate walk and the tea-stall walk each demonstrated.', solution: [
        'Take the List first: access(i), insert(i, x), delete(i), search(x) and length() — five operations, the census pinned at 5.',
        'So, the Stack: push, pop, peek and isEmpty — four operations; the buffet plate dispenser walked them, push t1, t2, t3, t4 and four pops serving t4, t3, t2, t1 — the last-in plate serves first.',
        'Now, the Queue: enqueue, dequeue, front and isEmpty — four operations; the tea-stall line walked them, serving Anaya first and leaving Bhaskar at the front with length 3.',
        'Check the shared question: both the Stack and the Queue ask isEmpty — the emptiness check the List asks instead as length().',
        'Hence the censuses are List 5, Stack 4, Queue 4 — and the two platform walks are the LIFO and FIFO witnesses.',
      ], answer: 'List 5 (access, insert, delete, search, length); Stack 4 (push, pop, peek, isEmpty); Queue 4 (enqueue, dequeue, front, isEmpty).' },
      { q: 'Walk both platform services of seat 1.2. (a) The buffet plate dispenser is pushed t1, t2, t3, t4 — what do four pops serve, and in what order? (b) The tea-stall line enqueues Anaya, Bhaskar, Chinmay and Divya — after one dequeue, who was served, who stands at front, and what is the length?', solution: [
        'Take the plate stack after push t1, t2, t3, t4: the top of the stack is t4, the last plate pushed.',
        'So, four pops serve from the top down: t4, t3, t2, t1 — the last-in plate serves first, which is LIFO.',
        'Now, the tea-stall queue: enqueue Anaya, Bhaskar, Chinmay, Divya lines them up in arrival order; a dequeue serves Anaya — first in, first served, which is FIFO.',
        'Check the residue at the stall: Bhaskar now stands at the front, with Chinmay and Divya behind him — the length is 3.',
        'Hence the stack reverses arrival order while the queue preserves it — the two walks pinned in seat 1.2.',
      ], answer: '(a) t4, t3, t2, t1; (b) Anaya served, Bhaskar at front, length 3.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-run the absent walk: PNR 46000 on the 15-name ledger. Give every probe’s mid, PNR read and verdict, and land the insertion gap.', solution: [
        'Take the target 46000 and the sorted ledger; open at low 1, high 15.',
        'So, probe 1: mid 8 reads Harsh 45264 — too small; low 9. Probe 2: mid 12 reads Lalita 47828 — too large; high 11.',
        'Now, probe 3: mid 10 reads Jayant 46546 — too large; high 9. Probe 4: mid 9 reads Indrayani 45905 — too small; low 10 crosses high 9, and the walk is exhausted at four.',
        'Check the landing against the ledger: 45905 < 46000 < 46546, so the verdict is the gap between Indrayani 45905 (position 9) and Jayant 46546 (position 10).',
        'Hence the trace is 8, 12, 10, 9 — four probes, absent, with a named insertion point.',
      ], answer: 'Probes 8, 12, 10, 9 — exhausted at four; 46000 lands between 45905 and 46546.' },
      { q: 'Price the two festival witnesses of seat 1.3: derive the handshake count 1,770 from first principles, and recite the doubling rungs on either side of the Mela’s binary worst.', solution: [
        'Take the sixty-passenger Diwali Special: the handshake greets every unordered pair exactly once.',
        'So, an ordered count would give 60 × 59 greetings — every pair counted twice — and halving repairs it: 60 × 59 / 2 = 1,770, the pinned count.',
        'Now, the class: the count grows with the square of n — the $O(n^2)$ witness — against the sort-once scale 60 × 6 = 360, the $O(n \\log n)$ witness.',
        'Check the ladder around the Mela’s 11: the rungs read 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11, and 1,200 sits between the 960 and 1,920 rungs — which is why its binary worst is 11.',
        'Hence 1,770 greetings and 11 probes are the two prices the festival world pays for pairing and for sorting-then-searching.',
      ], answer: '60 × 59 / 2 = 1,770 (the $O(n^2)$ handshake); the Mela’s 11 sits on the ladder between the 960 → 10 and 1,920 → 11 rungs.' },
      { q: 'A client program calls insert(0, x) and then access(4) on a List. The vendor swaps the implementation from array to linked overnight — nothing else changes. What survives, what changes, and why is that the ADT idea’s whole point?', solution: [
        'Take the two calls as written: insert(0, x) places x at the head position, and access(4) returns the element at position 4 — both are contract verbs, so both still compile and both still mean the same thing.',
        'So, what survives is the client code — the calls and their meanings, the what; the vendor changed only the how.',
        'Now, what changes is the price: under the array future, access(4) was computed in $O(1)$ and the head-insert shifted every berth in $O(n)$; under the linked future, access(4) walks the couplings in $O(n)$ and the head-insert re-couples two links in $O(1)$.',
        'Check the honesty: neither price tag is attached to the contract alone — the tags belong to the contract-plus-implementation pair, which is why one List shows two futures.',
        'Hence the swap is survivable precisely because the contract never promised a mechanism — the ADT idea demonstrated in one move.',
      ], answer: 'The calls survive; the prices swap — array: access $O(1)$, head-insert $O(n)$; linked: access $O(n)$, head-insert $O(1)$.' },
      { q: 'Express both binary worst cases as exact ceilings with their powers named — ⌈log₂ 60⌉ and ⌈log₂ 1200⌉ — and then state the twenty-fold arithmetic they license.', solution: [
        'Take the Diwali manifest of 60: the powers of two around it are 2⁵ = 32 and 2⁶ = 64, and 32 < 60 ≤ 64 — so ⌈log₂ 60⌉ = 6, exact.',
        'So, the Mela manifest of 1,200: the powers around it are 2¹⁰ = 1024 and 2¹¹ = 2048, and 1024 < 1200 ≤ 2048 — so ⌈log₂ 1200⌉ = 11, exact.',
        'Now, the linear contrasts: the same manifests cost 60 and 1,200 probes to read whole — the $O(n)$ census against the $O(\\log n)$ census.',
        'Check the twenty-fold arithmetic: 1,200 / 60 = 20 — twenty times the passengers — for 11 − 6 = 5 extra probes.',
        'Hence 6 and 11 are the pinned binary worsts, and the exchange rate is the logarithm’s whole sales pitch.',
      ], answer: '⌈log₂ 60⌉ = 6 (32 < 60 ≤ 64); ⌈log₂ 1200⌉ = 11 (1024 < 1200 ≤ 2048); 20× the passengers for 5 extra probes.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The fresh drill, re-run on the board: PNR 44970 arrives at the 8:05 counter. Walk the binary search, land the verdict, and state both probe counts — binary and linear — that the roster charges for the absent target.', solution: [
        'Take the target 44970 and the sorted 15-name ledger: low 1, high 15.',
        'So, probe 1: mid 8 reads Harsh 45264 — too large; high 7. Probe 2: mid 4 reads Divya 42640 — too small; low 5.',
        'Now, probe 3: mid 6 reads Farid 43952 — too small; low 7. Probe 4: mid 7 reads Gauri 44603 — too small; low 8 crosses high 7: exhausted at four, absent.',
        'Check the landing: 44603 < 44970 < 45264 — the gap between Gauri 44603 (position 7) and Harsh 45264 (position 8), the insertion point.',
        'Check the linear contrast: an absent name on this roster exhausts 15 probes — the binary walk paid 4, the worst-case law ⌈log₂ 15⌉ = 4 holding for found and absent alike.',
        'Hence the trace is 8, 4, 6, 7 — four probes, absent, between 44603 and 45264.',
      ], answer: 'Probes 8, 4, 6, 7 — exhausted at four, absent between Gauri 44603 and Harsh 45264; the linear scan would pay 15.', figures: [
        { caption: 'The probe-drill board: target 44970 walked probe by probe — 8, 4, 6, 7 — the live interval narrowing each time until the gap verdict between Gauri 44603 and Harsh 45264.', svg: ds1RProbeDrillSvg() },
      ] },
      { q: 'Fill the two-prices table for the List contract and defend both entries: why does the array future buy access(i) at $O(1)$ and pay $O(n)$ for a head-insert, and why does the linked future pay exactly the reverse?', solution: [
        'Take the array future’s contiguity: berth i sits at offset base + i, so access(i) is one address computation — $O(1)$, work that does not grow with i or with n.',
        'So, the same contiguity prices the head-insert: opening position 0 means every one of the n berths shifts one cell right — $O(n)$.',
        'Now, the linked future: the cells are coupled, not contiguous, so access(i) must walk i couplings from the head — $O(n)$ — while a head-insert only re-couples two links — $O(1)$.',
        'Check the symmetry: each future’s gift is the other’s bill — the array buys computation and pays in shifting; the list buys insertion and pays in walking.',
        'Hence the two-prices table is one contract, two futures, two honest tags — and the choice between them is priced, not guessed.',
      ], answer: 'Array: access $O(1)$, head-insert $O(n)$; linked: access $O(n)$, head-insert $O(1)$ — contiguity versus coupling.' },
      { q: 'A 240-passenger special is announced for the valley. Using the doubling ladder, price its binary worst case and its linear worst case, name the class of each, and place 240 between its ladder rungs.', solution: [
        'Take the doubling ladder pinned in seat 1.3: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — every doubling adds exactly one probe.',
        'So, the 240 manifest sits on the third rung: its binary worst is ⌈log₂ 240⌉ = 8 — the pinned rung.',
        'Now, the linear worst is the manifest read whole: 240 probes — the $O(n)$ class, against the binary walk’s $O(\\log n)$.',
        'Check the neighbours: 240 sits between the 120 → 7 rung below it and the 480 → 9 rung above it — one doubling on either side, one probe apart.',
        'Hence a 240-passenger special pays 8 probes sorted against 240 linear — the ladder’s law doing the pricing.',
      ], answer: 'Binary worst 8 (the 240 rung, between 120 → 7 and 480 → 9); linear worst 240 — $O(\\log n)$ against $O(n)$.' },
    ] },
  ] },
]
