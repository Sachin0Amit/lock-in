import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part B. Born-ELI5 per protocol amendment 17. All numbers     */
/* pre-flight verified against the book's own pins: C5 with maximal    */
/* matching 2 edges, endpoint cover 4, brute-forced optimum cover 3    */
/* (ratio 4/3 under the promise 2); FFT census 10,240 butterflies vs   */
/* 1,048,576 multiplications at n=1024 (102.4x); Bloom m=100 k=3 n=10  */
/* exact FP 0.017637 (0.99³⁰ = 0.739700 dark; e-cousin 0.017411);      */
/* doubling table amortized 3 (true bill 31 for 16 inserts); 1024 keys */
/* -> 10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; the     */
/* sweep witness s0 (0,0)-(4,4), s1 (0,4)-(4,0), s2 (1,0)-(1,3): 2     */
/* proper crossings + 1 honest endpoint touch; set cover greedy picks  */
/* {1,2,3,4} then {3,4,5,6} = 2 of 4 on {1..6}; square TSP MST 12,     */
/* doubled 24, shortcut 16 = optimal, ratio 1.5. Quiz key [0,2,4,2,3]. */
/* ================================================================== */

/* chip with computed width (module-private) */
function chip12b(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.1 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the matching-to-cover archetype on C5.              */
function pentagon12b(): string {
  const W = 640
  const H = 360
  const v: Record<number, [number, number]> = {
    1: [320, 65], 2: [419.9, 137.6], 3: [381.7, 254.9], 4: [258.3, 254.9], 5: [220.1, 137.6],
  }
  const cyc: [number, number][] = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the guard roster on C5: a maximal matching buys a cover</text>`
  cyc.forEach(([a, b]) => {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#cbd5e1" stroke-width="3"/>`
  })
  /* the two matched edges, thick blue */
  for (const [a, b] of [[1, 2], [3, 4]] as [number, number][]) {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#2563eb" stroke-width="6"/>`
  }
  /* blue endpoint rings: the 4-vertex cover */
  for (const k of [1, 2, 3, 4]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="17" fill="none" stroke="#2563eb" stroke-width="2.6"/>`
  }
  /* violet dashed rings: the true best cover {1,3,5} */
  for (const k of [1, 3, 5]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="25" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`
  }
  Object.entries(v).forEach(([k, [x, y]]) => {
    out += `<circle cx="${x}" cy="${y}" r="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>`
    out += `<text x="${x}" y="${y + 4.5}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${k}</text>`
  })
  out += chip12b(30, 66, 'matching: 2 edges', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(30, 102, 'endpoints = cover of 4', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(410, 66, 'best cover {1,3,5} = 3', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(410, 102, 'promise: cover at most 2 x 2', '#fee2e2', '#334155', '#dc2626')
  out += `<text x="${W / 2}" y="306" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">matching 2 -> cover 4 vs optimum 3 — ratio 4/3, safely under the promise 2</text>`
  out += `<text x="${W / 2}" y="326" font-size="10.5" text-anchor="middle" fill="#64748b">every maximal matching leaves no edge joining two unmatched vertices — that is why the endpoints always cover</text>`
  out += `<text x="${W / 2}" y="344" font-size="10.5" text-anchor="middle" fill="#94a3b8">C5 = five corners in a ring; the blue rings are the bought cover, the violet the true best three</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The five-cycle C5 drawn as a ring of five numbered corners. Two thick blue edges form the maximal matching, pairs 1-2 and 3-4. Blue rings circle the four endpoints 1, 2, 3 and 4, the cover the matching buys. Violet dashed rings circle 1, 3 and 5, the true best cover of size 3. Chips label the matching of 2 edges, the endpoint cover of 4, the best cover of 3, and the promise that the cover is at most twice the matching. The footer states matching 2 gives cover 4 against optimum 3, a ratio of 4 over 3 under the promise 2.">${out}</svg>`
}

/* Body figure 7 — the witness-verdict board: 12 catalog cards.        */
function board12b(): string {
  const W = 640
  const H = 372
  const cards = [
    { n: 'the 5-act roster', v: 'greedy 4 = optimum', f: 'greedy', c: '#059669' },
    { n: 'the bag under weight', v: '51 vs 57', f: 'dynamic programming', c: '#2563eb' },
    { n: 'the path pair', v: '2 hops fast, 3 hard', f: 'graphs', c: '#2563eb' },
    { n: 'the keepsake drawer', v: 'subsets 32', f: 'DP vs backtracking', c: '#2563eb' },
    { n: 'the guard roster (C5)', v: 'cover 4 vs optimum 3', f: 'approximation', c: '#7c3aed' },
    { n: 'the giant product', v: 'FFT 102.4x', f: 'transform', c: '#dc2626' },
    { n: 'the fuzzy guest list', v: 'FP 0.017637', f: 'randomized', c: '#dc2626' },
    { n: 'the piggy bank shelf', v: 'amortized 3', f: 'amortized', c: '#059669' },
    { n: 'the sorted shelf', v: '1024 -> 10 probes', f: 'divide and conquer', c: '#2563eb' },
    { n: 'the tour book', v: '12! = 479,001,600', f: 'exhaustive search', c: '#dc2626' },
    { n: 'the old remnant', v: 'gcd = 1 in 9 steps', f: 'number theory', c: '#7c3aed' },
    { n: 'the street map', v: '2 crossings + 1 touch', f: 'geometry', c: '#059669' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the catalog's verdict board: twelve witnesses, one shelf each</text>`
  cards.forEach((card, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 24 + col * 152
    const y = 46 + row * 88
    out += `<rect x="${x}" y="${y}" width="140" height="76" rx="9" fill="#ffffff" stroke="${card.c}" stroke-width="2"/>`
    out += `<rect x="${x}" y="${y}" width="140" height="10" rx="5" fill="${card.c}"/>`
    out += `<text x="${x + 70}" y="${y + 26}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">${card.n}</text>`
    out += `<text x="${x + 70}" y="${y + 44}" font-size="9.8" text-anchor="middle" fill="#334155">${card.v}</text>`
    out += `<text x="${x + 70}" y="${y + 62}" font-size="9.5" text-anchor="middle" fill="#64748b">${card.f}</text>`
  })
  out += chip12b(64, 322, 'repeat guest: set cover 2 of 4', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(296, 322, 'repeat guest: square TSP ratio 1.5', '#fef9c3', '#334155', '#7c3aed')
  out += `<text x="${W / 2}" y="358" font-size="10.5" text-anchor="middle" fill="#64748b">cover the verdict column with a thumb; name the family aloud; then check — that is the whole drill</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A board of twelve witness cards, three rows of four, each card with a coloured family stripe, the witness name, its pinned verdict and its family. Row one: the 5-act roster, greedy 4 equals optimum; the bag under weight, 51 versus 57; the path pair, 2 hops fast and 3 hops hard; the keepsake drawer, subsets 32. Row two: the guard roster on C5, cover 4 versus optimum 3; the giant product, FFT 102.4x; the fuzzy guest list, FP 0.017637; the piggy bank shelf, amortized 3. Row three: the sorted shelf, 1024 keys give 10 probes; the tour book, 12 factorial equals 479,001,600; the old remnant, gcd 1 in 9 steps; the street map, 2 crossings plus 1 touch. Below sit two yellow repeat-guest chips, set cover 2 of 4 and square TSP ratio 1.5. The footer tells you to cover the verdict column and name the family aloud.">${out}</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Archetype Five: Matching Buys a Cover' },
  { kind: 'para', text: 'Fifth archetype. A museum has five rooms in a ring, with doors between neighbours. You must post guards so every DOOR is watched by a guard at one of its two ends. Guards cost money. The question: watch all five doors with the fewest guards. Can you see the shape? A graph, and one guard per corner — a vertex cover.' },
  { kind: 'para', text: 'Finding the true fewest is hard on big graphs, so the approximation shelf keeps a recipe anyone can run: find a maximal matching first — pair up neighbouring rooms with no shared partner — then post one guard at BOTH ends of every matched pair. On the five-ring C5, a maximal matching has 2 edges, so the recipe posts 4 guards. The engine checked every corner set: the true best cover is {1, 3, 5} — 3 guards. That is the register: matching 2 -> cover 4 vs optimum 3.' },
  { kind: 'figure', caption: 'The matching-to-cover archetype on C5. The thick blue edges are a maximal matching of 2; their endpoints wear blue rings — a cover of 4. The violet dashed rings mark the true best cover {1, 3, 5} of 3. The ratio is 4/3, under the family\'s promise that the bought cover never exceeds twice the optimum.', svg: pentagon12b() },
  { kind: 'derivation', title: 'Why the matched endpoints always cover', statement: 'Take any maximal matching M and ring both endpoints of every matched edge. Claim: the ringed vertices cover every edge. Walk the two cases.', steps: [
    { label: 'Look at a matched edge', formula: 'e \\in M \\Rightarrow \\text{both endpoints ringed}', explanation: 'Now, an edge inside the matching has both its ends ringed by construction — covered at both ends, twice over.' },
    { label: 'Look at an edge outside M', formula: 'e \\notin M \\Rightarrow \\text{at least one end in some matched pair}', explanation: 'So, suppose some leftover edge had BOTH ends unringed — then it had both ends unmatched, and the matching could simply swallow it. But maximal matching means NO edge can be swallowed. Contradiction.' },
    { label: 'Count the guards', formula: '|\\text{cover}| = 2\\,|M| = 2 \\times 2 = 4', explanation: 'Each matched pair donates exactly 2 ringed corners, so 2 matched edges buy a cover of 4.' },
  ], result: 'Matching 2 -> cover 4 vs optimum 3 on C5 — the recipe pays 4 where the best is 3, and the promise (never worse than twice optimal) holds with room to spare.' },
  { kind: 'callout', tone: 'insight', title: 'Maximal, not maximum — and why that is the point', text: 'The recipe does not ask for the BEST matching; it asks for a maximal one, found greedily and fast. The bought cover can overshoot — here 4 guards where 3 would do — but it NEVER breaks the promise of twice the optimum, because the optimum needs at least one endpoint per matched edge. A guarantee that survives even unlucky luck: that is the approximation shelf\'s whole personality. In five-year-old words: the recipe promises never-terrible, not always-perfect, and it keeps that promise on its worst day.' },
  { kind: 'heading', text: 'Archetype Six: the Giant Product' },
  { kind: 'para', text: 'Sixth archetype. Two giant polynomials need multiplying — think of two very long number-toes being multiplied on paper. The naive way multiplies every pair of coefficients: n × n = n² jobs. The recognition question: does this shape live anywhere else in the book? It does. Polynomial multiplication IS convolution — coefficient i of the product collects sums a·b with i as the total index. And convolution is the FFT shelf\'s home game.' },
  { kind: 'para', text: 'The FFT family multiplies in n log₂ n: a transform, pointwise products, a transform back. At n = 1024 the census reads 10,240 butterflies against 1,048,576 naive multiplications — a factor of 102.4. That is the register: FFT 102.4x at n=1024. The shape that names the family is the word convolution: whenever outputs are sums over ALL pairs with a fixed index total, the transform shelf lights up.' },
  { kind: 'equation', latex: 'n^{2} = 1{,}048{,}576 \\;\\longrightarrow\\; n \\log_{2} n = 10{,}240', note: 'The FFT census at n = 1024: the naive bill and the transform bill, and the ratio 1,048,576 ÷ 10,240 = 102.4. The gap widens as n grows — n² runs away while n log n strolls.' },
  { kind: 'callout', tone: 'insight', title: 'Recognition, not calculation', text: 'Nobody expects you to rebuild the FFT from memory. The craft being taught is the LINK: seeing that a "multiply these two big things" job is secretly a convolution, so the transform family — with its n log n promise — applies. Miss the link and you pay n² forever; make it and you pay n log n. One recognised word, 102.4x at n = 1024.' },
  { kind: 'heading', text: 'Archetype Seven: Membership at Scale' },
  { kind: 'para', text: 'Seventh archetype. A guest list is too big to store, but you must still answer "have you been here before?" — fast, and mostly right. The probabilistic shelf keeps the tool: the Bloom filter, a row of m = 100 light switches and k = 3 hash functions. Every arriving guest flips their 3 switches. A newcomer\'s 3 switches all lit means "probably came"; any switch dark means "definitely never here." After n = 10 guests, how often does the filter lie?' },
  { kind: 'para', text: 'Count the rolls: 3 hashes × 10 guests = 30 flips at a given switch, each missing it with probability 0.99. The chance the switch survives all 30 dark is 0.99³⁰ = 0.739700. So a switch is lit with probability 0.260300, and the filter lies exactly when all 3 of the newcomer\'s switches are lit: 0.2603³ = 0.017637. That is the register: Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups, and NEVER a false "absent" for a guest who truly came.' },
  { kind: 'callout', tone: 'theorem', title: 'The Bloom pricing kit', text: 'For n keys hashed into m bits by k independent hashes, the exact false-positive rate is $\\left(1 - (1 - 1/m)^{kn}\\right)^{k}$, which the classic approximation reads as $\\left(1 - e^{-kn/m}\\right)^{k}$; here the exact count is 0.017637 and the e-cousin is 0.017411 — within about 2% of each other. In five-year-old words: thirty coin-flips of missing a switch, then three lit-switches-in-a-row luck — multiply the misses, cube the lit chance, and you have priced the lie. Zero false negatives is structural, not lucky: inserting only flips switches ON.' },
  { kind: 'heading', text: 'Archetype Eight: the Doubling Table' },
  { kind: 'para', text: 'Eighth archetype, the piggy bank shelf. A toy shelf doubles whenever it fills. Most arrivals pay a tiny price — one coin to seat the toy. But on doubling days the whole shelf must be copied: a big bill, arriving rarely. The recognition question: is this a slow structure? The amortized family answers no — and pays for the answer with a piggy bank.' },
  { kind: 'para', text: 'Charge every arrival 3 coins: one to seat it, two into the jar. Over 16 arrivals the jar collects 48, while the true bill is only 31 — the 16 seatings plus 15 copied toys from the doublings at sizes 1, 2, 4 and 8. The jar never goes negative, so the charge is safe, and the register reads: amortized 3 per arrival. One expensive day, paid smoothly by many cheap ones.' },
  { kind: 'derivation', title: 'The piggy bank ledger for 16 arrivals', statement: 'Show that a 3-coin charge per arrival covers every doubling bill the shelf will ever hand over.', steps: [
    { label: 'Collect the charges', formula: '3 \\times 16 = 48 \\text{ coins collected}', explanation: 'Now, 16 arrivals each pay 3 coins: one spends itself at once, two drop into the jar.' },
    { label: 'Tally the true bill', formula: '16 + (1 + 2 + 4 + 8) = 31 \\text{ true coins}', explanation: 'So, seating costs 16, and the doublings copy 1 + 2 + 4 + 8 = 15 toys — 31 in all.' },
    { label: 'Check the jar', formula: '48 - 31 = 17 \\ge 0', explanation: 'The jar holds 17 coins at the end and never dipped below zero on the way — every doubling was pre-paid by earlier arrivals.' },
  ], result: 'Amortized 3 per arrival holds for all 16 inserts — the rare big bills ride on the many small charges.' },
  { kind: 'callout', tone: 'insight', title: 'The shape that rings the amortized bell', text: 'Whenever a structure is CHEAP almost always and OCCASIONALLY costly, and the costly events arrive on a schedule that the cheap events can pre-pay, the amortized shelf applies. Doubling tables, binary counters flipping bits, dynamic arrays: same bell. Recognising it stops you from banning a structure for its one expensive day. In five-year-old words: do not judge the piggy bank by its biggest single day; judge it by its average day, and the average here is 3.' },
  { kind: 'heading', text: 'The Catalog Itself' },
  { kind: 'para', text: 'Eight archetypes walked, four from part one and four from part two. Add the four quick witnesses that open the quiz bank below — the sorted shelf, the tour book, the old remnant, the street map — and count the seats: eight plus four is twelve, so the catalog carries 12 witness problems, one per family, each with this book\'s own pinned numbers. And the approximation shelf sends two REPEAT guests to the quiz bank — set cover and the square TSP, faces you met in 9.6 — to audit the craft. Guests quiz you; they do not add seats.' },
  { kind: 'table', caption: 'The archetype table: 12 witness problems, the shape that names each one, its family, and the pinned verdict. Cover the verdict column and quiz yourself — that drill IS the lesson.', head: ['Witness problem', 'The shape you see', 'The family', 'The pinned verdict'], rows: [
    ['the 5-act roster', 'start and finish pairs, one room', 'greedy with proofs', 'earliest-finish greedy 4 = optimum'],
    ['the bag under weight', 'whole items and a weight cap', 'dynamic programming', '51 vs 57 (the family split)'],
    ['the path pair', 'one graph, cheapest trip vs longest wander', 'graphs', 'same graph, opposite fates'],
    ['the keepsake drawer', 'count the fistfuls, or list them', 'DP vs backtracking', 'subsets 32'],
    ['the guard roster', 'a maximal matching on the ring C5', 'approximation', 'matching 2 -> cover 4 vs optimum 3'],
    ['the giant product', 'two polynomials, one convolution', 'transform (FFT)', 'FFT 102.4x at n=1024'],
    ['the fuzzy guest list', 'membership at scale, tiny memory', 'randomized', 'Bloom FP 0.017637 (m=100 k=3 n=10)'],
    ['the piggy bank shelf', 'cheap almost always, costly on doubling days', 'amortized', 'amortized 3 per arrival'],
    ['the sorted shelf', '1024 sorted keys, one hunt', 'divide and conquer', '1024 keys -> 10 probes'],
    ['the tour book', '12 cities, every possible order', 'exhaustive search', '12! = 479,001,600'],
    ['the old remnant', 'two numbers, one common root', 'number theory', 'gcd(89,55) = 1 in 9 steps'],
    ['the street map', '3 segments, do any truly cross?', 'geometry (sweep line)', '3 segments -> 2 crossings + 1 endpoint touch'],
  ] },
  { kind: 'figure', caption: 'The witness-verdict board: all 12 catalog cards at a glance, each with its family stripe and pinned verdict, plus the two yellow repeat guests auditing the approximation shelf. Read a card top-down: name, verdict, family — then cover two of the three lines and rebuild them from memory.', svg: board12b() },
  { kind: 'heading', text: 'The Recognition Quiz Bank' },
  { kind: 'para', text: 'Six quick drills, run like flashcards: the shape arrives, you name the family and the verdict, then check. Four are catalog witnesses; two are the repeat guests. Each drill\'s numbers are pinned, so every check is honest.' },
  { kind: 'derivation', title: 'Drill one: the sorted shelf', statement: '1024 keys sit sorted, and you hunt one of them by binary search. How many probes does the worst case cost?', steps: [
    { label: 'Open the ladder', formula: '1024 \\to 512 \\to 256 \\to 128 \\to 64 \\to 32', explanation: 'Now, each probe examines one middle key and halves the window — six halvings take 1024 down to 32.' },
    { label: 'Finish the ladder', formula: '32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1', explanation: 'So, four more halvings leave a single candidate: ten halvings from start to finish.' },
  ], result: '1024 keys -> 10 probes — the divide-and-conquer shelf, priced by halvings rather than by looks.' },
  { kind: 'example', title: 'Drill two: the tour book', steps: [
    'Sol. Twelve cities want a round trip, and the brute-force bookkeeper agrees to try every order.',
    'Now, the first city can be chosen 12 ways, the next 11, then 10, and so on: the count is 12! = 479,001,600 orderings.',
    'So, even at one order judged per nanosecond, the bookkeeper works for nearly eight minutes — and twenty cities would wait about 77 years.',
    'Hence 12! = 479,001,600 orderings is brute-force poison: the shape names the exhaustive-search shelf, and the honest verdict is to seek a smarter family.',
  ], answer: '12! = 479,001,600 — brute-force poison; name the family before you drown' },
  { kind: 'example', title: 'Drill three: the old remnant', steps: [
    'Sol. Two numbers, 89 and 55, walk into Euclid\'s division shop.',
    'Now, the remainders fall in a chain: 34, 21, 13, 8, 5, 3, 2, 1, then 0 — nine division steps in all.',
    'So, the last nonzero remainder is 1: gcd(89,55) = 1, and the two numbers are neighbours in the Fibonacci family, Euclid\'s slowest customers.',
    'Hence gcd(89,55) = 1 in 9 steps — the number-theory shelf, where even the worst case is priced gently.',
  ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
  { kind: 'example', title: 'Drill four: the street map', steps: [
    'Sol. Three segments stand on the map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3).',
    'Now, the curtain stops at x = 0, 1, 2 and 4. At x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 meets s0, crossing properly at (1,1), and meets s1 only at the endpoint (1,3) — one orientation value is 0, so the strict test honestly refuses to count a touch.',
    'So, the census is two proper crossings and one honest touch, and the pair (1,2) is the touch.',
    'Hence 3 segments -> 2 crossings + 1 endpoint touch — the geometry shelf, where a shared endpoint is a touch and never a crossing.',
  ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted' },
  { kind: 'example', title: 'Guest drill five: set cover', steps: [
    'Sol. The stamp album needs every stamp 1 to 6, and four pages offer: {1,2,3,4}, {3,4,5,6}, {5,6}, {1,2}.',
    'Now, the greedy rule grabs the biggest page first: {1,2,3,4}, covering four stamps.',
    'So, two stamps remain — 5 and 6 — and the best leftover page is {3,4,5,6}, grabbing both: the album closes.',
    'Hence greedy set cover picks 2 of 4 sets on {1..6}, and since no single page holds all six stamps, 2 is also the true optimum on this album.',
  ], answer: 'set cover 2 of 4 — picks {1,2,3,4} then {3,4,5,6}, and 2 is optimal here' },
  { kind: 'example', title: 'Guest drill six: the square TSP', steps: [
    'Sol. Four cities sit at the corners of a square with sides of 4: (0,0), (4,0), (4,4), (0,4).',
    'Now, the smallest tree joining them uses three sides: MST 12, and the double-tree walk copies every tree edge for 24.',
    'So, the true best tour goes around the perimeter for 16, and the raw doubled walk sits at 24/16 = 1.5 times it — while Christofides\' 1976 recipe promises at most 1.5 on square-distance maps.',
    'Hence the square TSP ratio 1.5 names the approximation family: promises about NEARNESS, kept even on unlucky days.',
  ], answer: 'square TSP ratio 1.5 — doubled walk 24 vs optimum 16, the promise kept' },
  { kind: 'quiz', title: 'Recognition check: five cards from the bank', items: [
    { q: 'A puzzle hands you one hall, five start-finish pairs, and asks for the most showings. Which family greets it?', options: ['greedy — interval scheduling by earliest finish', 'dynamic programming over a weight axis', 'the sweep line, hunting crossings', 'a Bloom filter, pricing membership', 'amortized doubling, spreading a big bill'], answer: 0, explain: 'Start-finish pairs over one shared resource is the interval-scheduling shape: earliest-finish greedy books 4 = optimum on the 5-act roster and brings the exchange-argument proof with it. A weight axis is the bag\'s shape, not a roster\'s; the sweep line hunts segment crossings; Bloom prices membership lies; amortized spreads occasional costs — none of those shapes matches pairs over one room.' },
    { q: 'Whole items only, capacity 10, treasures A w5 v30, B w3 v21, C w8 v24: what does the 0/1 family earn, and how?', options: ['57 — the density greedy fills best', '54 — {A, C} is the heavy runner-up', '51 — the DP optimum from {A, B}', '75 — take every treasure', '30 — A alone, the cautious pack'], answer: 2, explain: 'The 0/1 optimum is 51 from {A, B} at weight 8 — earned by the DP table or by the honest 8-subset enumeration. 57 is the FRACTIONAL family\'s prize and needs a 2-kilogram cut of C; 54 for {A, C} weighs 13 and bursts the bag; 75 weighs 16; 30 forgets that B fits beside A. The whole-items rule is what names the shelf.' },
    { q: '1024 sorted keys, one binary-search hunt: the worst-case bill is…', options: ['9 probes', '11 probes', '512 probes', '20 probes', '10 probes'], answer: 4, explain: 'Each probe halves the window: 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings, so the register reads 1024 keys -> 10 probes. Nine stops one halving short of the final candidate; 11 adds a phantom step; 512 is the size of the first leftover window, not a probe count; 20 confuses the hunt with a linear scan\'s chatter.' },
    { q: 'In the Bloom witness m=100, k=3, n=10, the exact false-positive rate is…', options: ['0.739700 — the whole filter lies', '0.260300 — the lie rate itself', '0.017637 — the exact FP', '0.017411 — the honest count', '0.405 — the dark triple'], answer: 2, explain: 'Thirty hash-rolls leave one bit dark with probability 0.99³⁰ = 0.739700; a bit is lit with probability 0.260300; the lie needs all 3 asked bits lit, and the exact coin-flip form gives 0.2603³ = 0.017637 — Bloom FP 0.017637 (m=100 k=3 n=10). 0.017411 is the e-approximation cousin, close but not exact; 0.405 is the chance all three asked bits are dark; the first two options are ingredients, not the rate.' },
    { q: 'The street map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), s2 upright from (1,0) to (1,3). What does the sweep line honestly report?', options: ['3 proper crossings', '1 crossing and 2 touches', '2 crossings and 2 touches', '2 crossings + 1 endpoint touch', '0 crossings — the strict test refuses everything'], answer: 3, explain: 's0 and s1 cross properly at (2,2); s0 crosses the upright s2 properly at (1,1). s1 and s2 share only the endpoint (1,3) of s2 — one orientation value is 0 — so the strict test refuses it: 3 segments -> 2 crossings + 1 endpoint touch. Counting the touch as a crossing gives the wrong 3; the zero answer mistakes a touch for a refusal of the whole map; the touch counts were never two.' },
  ] },
  { kind: 'formula', name: 'The 0/1 knapsack table cell', latex: 'DP[i][w] = \\max\\big(DP[i-1][w],\\; v_i + DP[i-1][w - w_i]\\big)', note: 'The whole-item family\'s engine: skip the treasure, or take it and pay its weight. This cell earns the 51 without ever listing a subset.' },
  { kind: 'formula', name: 'The family split law', latex: '\\text{fractional optimum} \\;\\ge\\; \\text{0/1 optimum}', note: 'Cutting can only help: 57 ≥ 51 on the same three treasures. The gap of 6 is the price of wholeness — and the reason the two puzzles live on different shelves.' },
  { kind: 'formula', name: 'The matching-to-cover recipe', latex: '|\\text{cover}| = 2\\,|M|, \\qquad |\\text{cover}| \\le 2\\,|\\text{opt}|', note: 'Both endpoints of every maximal matching edge: matching 2 -> cover 4 vs optimum 3 on C5. The promise is twice the optimum; the ratio here is 4/3.' },
  { kind: 'formula', name: 'The FFT census', latex: 'n^{2} \\;\\longrightarrow\\; n \\log_{2} n', note: 'At n = 1024 the naive bill 1,048,576 becomes 10,240 butterflies — FFT 102.4x at n=1024. Recognition trigger: the word convolution.' },
  { kind: 'formula', name: 'Bloom false positives, exact', latex: 'p = \\Big(1 - (1 - \\tfrac{1}{m})^{kn}\\Big)^{k}', note: '0.99³⁰ = 0.739700 dark, so p = 0.2603³ = 0.017637 at m=100, k=3, n=10; the e-form gives 0.017411. Zero false negatives, always.' },
  { kind: 'formula', name: 'The amortized charge', latex: '3n \\;\\ge\\; \\text{true total}', note: 'One coin to seat the arrival, two to the jar: 3 × 16 = 48 covers the true bill of 31 for 16 inserts — amortized 3, jar never negative.' },
  { kind: 'formula', name: 'Binary-search probes', latex: '\\lceil \\log_{2} n \\rceil \\;\\text{probes}', note: 'Halvings, not looks: 1024 keys -> 10 probes, because the window halves ten times before a single candidate remains.' },
  { kind: 'formula', name: 'The subset census', latex: '2^{n}', note: 'n keepsakes own 2ⁿ subsets — subsets 32 at n = 5. DP counts them without listing; backtracking lists them all; past n = 30 even counting the bill passes a billion.' },
  { kind: 'callout', tone: 'warn', title: 'Three ways recognition fails', text: 'Failure one: forcing your favourite tool on the wrong family — the density greedy on a whole-items bag stops at 51 with no proof, or worse, wanders. Failure two: hearing a keyword and stopping — "path" does not mean easy; the path pair proved shortest and longest live opposite lives. Failure three: trusting a shape seen once — the craft is a HABIT of asking shape, family, technique, cost, in that order, every time. The flowchart is cheap; the wrong-drawer mistake is not.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest, exam-style)', text: 'Exams love this seat\'s skill in GATE-style forms — these are exam-STYLE drills, not claimed past papers. Expect: (1) MCQs matching a problem statement to its family, exactly the quiz you just took; (2) numericals tracing earliest-finish greedy on a fresh roster and counting picks; (3) a small DP table for a 3-item bag, answer 51-style; (4) computing a Bloom FP from given m, k, n — exact form versus the e-approximation; (5) counting sweep-line crossings when one pair only touches; (6) a C5-style item: matching size, endpoint cover size, optimum cover; (7) halving ladders — probes for a given sorted size; (8) stating which of shortest/longest path is polytime and why the other is not. Every answer here recomputes from pinned numbers, so a wrong option is always explainable — that honesty is what makes the drill transfer.' },
  { kind: 'para', text: 'One sentence closes the craft. Naming the family is half the proof: once the shelf is named, the shelf\'s old proof does most of the remaining work — the exchange argument for the roster, the table for the bag, the two-times promise for the cover, the jar for the piggy bank. Recognise first. Then let the family carry you home.' },
]
