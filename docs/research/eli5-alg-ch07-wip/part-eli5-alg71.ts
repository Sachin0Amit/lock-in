export const blocks71a: Block[] = [
  { kind: 'para', text: 'Imagine a small homework helper. You ask it one question. It forgets the answer right away. Ten minutes later, you ask the very same question again. The helper does the whole job again too. That is a little funny. Now imagine asking that same question **thirty-four times** in one evening. That is not funny anymore. It is expensive.' },
  { kind: 'para', text: 'That helper is real. It is the **naive recursive** *fibonacci* function — the one-line recipe that says *fib(n) = fib(n−1) + fib(n−2)*. Ask it for fib(10) and it quietly re-asks itself for fib(2) **34 times**. Every single time it starts from zero. It never writes anything down.' },
  { kind: 'para', text: 'This lesson names that illness. The name is **overlapping subproblems**. Big word. Small idea. The same little questions keep coming back inside a big question. When they do, a solver that forgets pays for every repeat, all over again.' },
  { kind: 'heading', text: 'A Tree of Reminders' },
  { kind: 'para', text: 'Let us watch the disease in the smallest sick tree worth watching: fib(6). Every call is a bubble. The bubble at the top asks two bubbles below it. Those ask two more. The family tree fans out fast.' },
  { kind: 'figure', caption: 'The naive call tree for fib(6): 25 calls on 5 rows, and the repeats (purple) far outnumber the first meetings (blue).', svg: fib71aTreeSvg() },
  { kind: 'para', text: 'Count the bubbles. There are **25**. Count the *different* questions. There are only **7**: fib(6), fib(5), fib(4), fib(3), fib(2), fib(1) and fib(0). Twenty-five workers answered seven questions. Eighteen of them repeated work somebody had already finished.' },
  { kind: 'para', text: 'Can you guess which helper got asked the most? It is fib(1) — asked **8 times**. fib(0) and fib(2) tie for second, 5 visits each. The full ledger sits in the next figure.' },
  { kind: 'figure', caption: 'The multiplicity ledger of the fib(6) tree: each helper and how many times it was invoked.', svg: fib71aMultSvg() },
  { kind: 'table', head: ['helper', 'visits in the fib(6) tree', 'how it feels'], rows: [
    ['fib(1)', '8', 'the busiest — asked over and over'],
    ['fib(0)', '5', 'the tiniest job, repeated 5 times'],
    ['fib(2)', '5', 'a real job, redone 5 times'],
    ['fib(3)', '3', 'three full solves of one question'],
    ['fib(4)', '2', 'two solves of one question'],
    ['fib(5)', '1', 'asked once'],
    ['fib(6)', '1', 'asked once — the question we wanted'],
  ] },
  { kind: 'para', text: 'Here is the point of the whole lesson, hiding in that table. The tree is wasteful **because the same questions overlap**. If every sub-question had been different, the tree would be fair. It is not fair. It is sick.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'subproblem', def: 'A smaller version of the same question. fib(6) contains fib(5), fib(4) and so on down to fib(0) and fib(1). A subproblem is one row of that ladder.' },
    { term: 'overlapping subproblems', def: 'The situation where the same subproblem appears many times inside one big computation. The fib(6) tree holds 7 different subproblems but 25 calls.' },
    { term: 'call tree', def: 'The family picture of who called whom while a recursive function runs. Each bubble is one live call.' },
    { term: 'multiplicity', def: 'How many times one specific subproblem gets invoked across the whole call tree. fib(1) has multiplicity 8 in the fib(6) tree.' },
    { term: 'memoization', def: 'The fix: write each finished answer on a sticky note (a cache) and check the note before ever working again. Covered as a witness later in this lesson and built into a table in lesson 7.2.' },
    { term: 'dynamic programming', def: 'The craft of solving each distinct subproblem exactly once and reusing the answer. The whole of chapter 7 is this one move, dressed in different clothes.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Overlapping subproblems', text: 'A problem has overlapping subproblems when a recursive formulation reaches the same subproblem through many different call paths, so the number of distinct subproblems is far smaller than the number of calls a forgetting solver makes. In five-year-old words: the same small question keeps knocking on your door many times during one big job — and a forgetting helper opens the door and does the whole chore again every single knock.' },
  { kind: 'para', text: 'Notice what the definition does **not** say. It does not say recursion is bad. It does not say the maths is wrong. The recursion is honest; its *bookkeeping* is the illness. Keep the maths, heal the bookkeeping — that is dynamic programming.' },
  { kind: 'callout', tone: 'insight', title: 'The seven-in-twenty-five fact', text: 'The fib(6) tree makes 25 calls but contains only 7 distinct subproblems. That gap — 25 calls for 7 questions — is overlapping subproblems made visible. The naive/memo ratio grows with n: at fib(10) the forgetting tree makes 177 calls while a memoized one makes 19; at fib(30) it is 2,692,537 calls against 59. Same question, same maths, different bookkeeping.' },
  { kind: 'para', text: 'One more thing before we count the damage. The repeats are not rare. They are *everywhere*. In the fib(10) tree the poor fib(2) helper gets invoked **34 times**. Hold that number. It returns when we price the waste properly.' },
  { kind: 'heading', text: 'Reading the Tree Like a Tracker' },
  { kind: 'para', text: 'Look again at the tree figure, row by row. The top row holds one bubble: the question you actually asked. The second row holds two: its two children. The third row already holds four — and here the sickness starts, because two of them are the **same** bubble drawn twice.' },
  { kind: 'para', text: 'Walk one repeat to its root. The fib(3) on the left reached the tree through fib(5). The fib(3) on the right arrived through the other child of the top. Two completely different journeys through the tree landed on the identical question. That is what *overlap* means, drawn in ink.' },
  { kind: 'para', text: 'Now read the ledger the same way. fib(3) appears 3 times, fib(2) appears 5 times, fib(1) appears 8 times. The counts walk the fibonacci ladder **backwards**: 1, 1, 2, 3, 5, 8, reading from the top helper down to the seeds. That shape is not a coincidence — it is the census recurrence wearing a pattern.' },
  { kind: 'para', text: 'A tiny question to test yourself before moving on. If the tree of fib(6) has 25 bubbles, how many does the tree of fib(7) have? The ladder says 1 + 25 + 15 = 41. Can you guess the map? It has 8 boxes — one more, always. The tree explodes; the map politely grows by one.' },
  { kind: 'callout', tone: 'insight', title: 'Tree versus map, in one breath', text: 'The tree of fib(n) makes C(n) calls and C(n) explodes by about 1.62× per step. The map of fib(n) holds n + 1 boxes and grows by exactly one box per step. The whole chapter lives in that gap.' },
  { kind: 'heading', text: 'The Same Disease in Other Clothes' },
  { kind: 'para', text: 'Fibonacci is the textbook patient, but the disease is a family trait. Any recursion whose branches reach the same question twice is a candidate. The shortest route through a grid revisits the same crossings. The cheapest way to edit one word into another revisits the same prefix pairs. The best pack for a knapsack revisits the same leftover room. Different coats, same fever.' },
  { kind: 'para', text: 'The tracker\'s first field skill is spotting the fever EARLY, before the tree is drawn. Ask one question of any recursive rule: do two different call paths ever land on the same arguments? If yes, the naive census will be much bigger than the distinct-question count, and a table will pay. That single question is the chapter\'s diagnosis kit.' },
  { kind: 'para', text: 'It also explains when NOT to treat. A recursion whose every call is unique has no repeats to cure. Writing a memo table for it buys storage and nothing else. The medicine is not universal; the diagnosis decides. That is why this lesson and lesson 7.4 bookend the chapter: first learn the disease, then learn the field test.' },
  { kind: 'example', title: 'Two countings of the fib(8) tree must agree', steps: ['Sol. Take the census ladder: C(6) = 25, C(7) = 1 + 25 + 15 = 41.', 'Now, C(8) = 1 + C(7) + C(6) = 1 + 41 + 25 = 67 calls.', 'So, count the OTHER way, by the multiplicity ledger: 13 + 21 + 13 + 8 + 5 + 3 + 2 + 1 + 1 = 67.', 'Hence both books read 67 — the ledger and the ladder agree, and a memoized walk for the same question takes 2 x 8 - 1 = 15 calls, a discount of about 4.5x at this size.'], answer: '67 calls both ways; memo walk 15' },
  { kind: 'para', text: 'Let us slow down and give the fib(4) repeat its full biography, because it shows how repeats are BORN. fib(4) is wanted by fib(6), through the left child fib(5)? No — trace honestly: fib(6) calls fib(5) and fib(4) directly. So the top bubble already owns one fib(4). Then fib(5) calls fib(4) too. Two parents, one child: the second fib(4) bubble exists only because fib(5) never learned what fib(6) already knew.' },
  { kind: 'para', text: 'Multiply that small tragedy by every internal node and you can PREDICT the ledger without drawing anything. Each helper\'s visit count is the sum of its parents\' visit counts, seeded by the top. fib(5) is visited once (by the top), so fib(4) is visited 1 + 1 = 2 times, fib(3) is visited 2 + 1 = 3 times, fib(2) is visited 3 + 2 = 5 times. The ledger falls out of pure addition — the fibonacci ladder again, now running as a census.' },
  { kind: 'para', text: 'Here is a thought experiment that makes the waste physical. Suppose every call costs one tick, and a tick costs one coin. fib(10) costs 177 coins the naive way and 19 the memo way. fib(20) costs 21,891 coins against 39. fib(30) costs 2,692,537 coins against 59. The naive purse empties somewhere between 25 and 30; the memo purse never notices the trip. Complexity classes are purses, and exponential purses are bottomless.' },
  { kind: 'para', text: 'One more honest distinction, because exams love it: the naive recursion and the memoized recursion have the SAME recurrence and the SAME answer. Nothing about the mathematics changed. What changed is that repeated questions stopped being re-answered. When you compare 2,692,537 against 59, you are comparing two bookkeeping policies over one identical recurrence — never two different maths.' },
  { kind: 'callout', tone: 'historical', title: 'Where the sticky note came from', text: 'The word memoization comes from "memo" — the note itself — and the technique grew up in the era when memory was the scarce resource worth naming. The irony today is delicious: the memo spends a little memory to save an ocean of time, and the trade is so lopsided that nobody haggles. In five-year-old words: buy one notebook, save a million chores.' },
  { kind: 'para', text: 'It is worth pausing on how SMALL the honest workload really is. Seven questions for fib(6). Ten for fib(9). Thirty-one for fib(30). The naive tree makes these questions look enormous by unfolding them into thousands of bubbles, but the honest census never left single digits for everyday sizes. Whenever a computation feels heavy, ask the tracker\'s question first: how many DISTINCT questions are actually here? The gap between that count and the call count is pure fuel.' },
  { kind: 'para', text: 'And the disease has a telling symptom you can spot in code review without running anything: a recursive function whose arguments shrink toward a small set of values. If the arguments are (n) with n shrinking, or (i, j) over short prefixes, or (items, room) over a small grid, the same states WILL collide. Long, branching recursions over shrinking bounded arguments are the disease\'s natural habitat. That review instinct alone is worth the whole lesson.' },
  { kind: 'para', text: 'The chapter\'s opening promise was to name the illness precisely, so let the naming be exact. The disease is not "recursion". It is not "big numbers". It is the specific mismatch between calls and questions: a recursion whose call census vastly exceeds its distinct-question census has overlapping subproblems, and everything that follows — sticky notes, tables, maps — exists to close that one gap. Name the gap, measure the gap, close the gap: that is the whole chapter, and this lesson drew its first measuring tape.' },
]


/* ================================================================== */
/* 7.1 PART B (the damage census: naive growth, the memo cache walk,   */
/* the collapse tree->DAG, the ratio register). Pinned numbers from    */
/* SEAT 7.1 of COMMON_SPEC.md.                                         */
/* ================================================================== */

/* Body figure — the naive call-census growth chart C(0..10). */
function fib71bGrowthSvg(): string {
  const vals = [1, 1, 3, 5, 9, 15, 25, 41, 67, 109, 177]
  const x0 = 64, base = 250, H = 170, bw = 44, pitch = 66
  const Y = (v: number) => base - (v / 177) * H
  let s = '<svg viewBox="0 0 860 310" role="img" aria-label="Bar chart of how many calls the naive fibonacci tree makes, for n from 0 to 10. The bars crawl at first: 1, 1, 3, 5, 9, 15, then lift to 25, 41, 67, 109 and finish at 177 for n equals 10. Each bar is roughly one point six times the height of the one before." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="298" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">naive calls C(n) for n = 0..10 — the ladder climbs about 1.62× per step</text>'
  for (const g of [0, 50, 100, 150]) {
    const y = Y(g)
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="820" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="' + (x0 - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  for (let i = 0; i < vals.length; i++) {
    const x = x0 + i * pitch + 8
    const y = Y(vals[i])
    const col = i <= 4 ? '#94a3b8' : i <= 8 ? '#2563eb' : '#dc2626'
    s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (base - y) + '" rx="4" fill="' + col + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + vals[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 16) + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + i + '</text>'
  }
  s += '<text x="' + (x0 + 0 * pitch + 8 + bw / 2) + '" y="' + (base + 32) + '" text-anchor="middle" font-size="10.5" fill="#64748b">n</text>'
  s += '<text x="440" y="296" font-size="11" font-weight="700" fill="#dc2626">C(10) = 177 calls — the top bar is 177 times taller than the first</text>'
  s += '</svg>'
  return s
}

/* Body figure — the memo cache walk for fib(6): miss then hit rows. */
function fib71bCacheSvg(): string {
  const events = [
    ['ask fib(6)', 'MISS', '#dc2626'],
    ['ask fib(5)', 'MISS', '#dc2626'],
    ['ask fib(4)', 'MISS', '#dc2626'],
    ['ask fib(3)', 'MISS', '#dc2626'],
    ['ask fib(2)', 'MISS', '#dc2626'],
    ['ask fib(1)', 'HIT (seed 1)', '#059669'],
    ['ask fib(0)', 'HIT (seed 0)', '#059669'],
    ['note fib(2) = 1', 'WRITE', '#2563eb'],
    ['note fib(3) = 2', 'WRITE', '#2563eb'],
    ['ask fib(3) again', 'HIT — one glance, no work', '#059669'],
    ['note fib(4) = 3', 'WRITE', '#2563eb'],
    ['ask fib(4) again', 'HIT — one glance, no work', '#059669'],
    ['note fib(5) = 5', 'WRITE', '#2563eb'],
    ['ask fib(5) again', 'HIT — one glance, no work', '#059669'],
    ['note fib(6) = 8', 'WRITE', '#2563eb'],
  ]
  let s = '<svg viewBox="0 0 860 400" role="img" aria-label="The memo cache walk for fibonacci of 6. Red rows are misses where the work must be done. Blue rows are writes where an answer is written on the sticky note. Green rows are hits where the note answers instantly. The walk ends with fibonacci of 6 equals 8 written on the note." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="388" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the sticky-note walk for fib(6) — 5 misses, 2 seed hits, 4 note-hits = 11 calls</text>'
  const y0 = 66
  for (let i = 0; i < events.length; i++) {
    const y = y0 + i * 21
    s += '<rect x="36" y="' + (y - 14) + '" width="560" height="18" rx="4" fill="' + (events[i][2] === '#dc2626' ? '#e2e8f0' : '#ffffff') + '"/>'
    s += '<circle cx="52" cy="' + (y - 5) + '" r="4" fill="' + events[i][2] + '"/>'
    s += '<text x="66" y="' + (y - 1) + '" font-size="11" fill="#334155">' + events[i][0] + '</text>'
    s += '<text x="620" y="' + (y - 1) + '" font-size="11" font-weight="700" fill="' + events[i][2] + '">' + events[i][1] + '</text>'
  }
  s += '<text x="36" y="382" font-size="11" font-weight="700" fill="#059669">each subquestion solved once, then answered for free forever after — 2n−1 = 11 calls at n = 6</text>'
  s += '</svg>'
  return s
}

/* Body figure — the tree collapses into a 7-node DAG. */
function fib71bDagSvg(): string {
  const pos: Array<[string, number, number]> = [
    ['fib(6)', 420, 70], ['fib(5)', 300, 140], ['fib(4)', 540, 140],
    ['fib(3)', 240, 210], ['fib(2)', 480, 210],
    ['fib(1)', 380, 280], ['fib(0)', 580, 280],
  ]
  const edges: Array<[number, number]> = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [3, 6], [4, 5], [4, 6]]
  let s = '<svg viewBox="0 0 840 340" role="img" aria-label="The same fibonacci of 6 work drawn as a memory map instead of a tree. Seven bubbles sit in the map. Fibonacci of 6 points to 5 and 4. Fibonacci of 5 points to 3 and 2. Fibonacci of 4 also points to 3 and 2 — the two arrows into 3 and 2 are the overlap. Ten arrows join seven bubbles, and every arrow leads to a bubble that is solved once." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="828" height="328" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the same work, drawn as a memory map (DAG) — 7 bubbles, arrows shared</text>'
  for (const [a, b] of edges) {
    const [xa, ya] = [pos[a][1], pos[a][2]]
    const [xb, yb] = [pos[b][1], pos[b][2]]
    s += '<path d="M ' + xa + ' ' + (ya + 15) + ' L ' + xb + ' ' + (yb - 15) + '" stroke="#94a3b8" stroke-width="1.8"/>'
    s += '<circle cx="' + xb + '" cy="' + (yb - 15) + '" r="3.4" fill="#94a3b8"/>'
  }
  for (const [lab, x, y] of pos) {
    s += '<rect x="' + (x - 42) + '" y="' + (y - 15) + '" width="84" height="30" rx="15" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>'
    s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">' + lab + '</text>'
  }
  s += '<text x="36" y="322" font-size="11" font-weight="700" fill="#2563eb">7 nodes, 10 arrows — the 25-call tree was this map drawn with every repeat unfolded</text>'
  s += '</svg>'
  return s
}

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'Counting the Damage' },
  { kind: 'para', text: 'How bad is the forgetting, really? Count the calls. Let C(n) be the number of calls the naive tree makes for fib(n). The tree of fib(n) is: one call for yourself, plus the whole tree of fib(n−1), plus the whole tree of fib(n−2). So C(n) = 1 + C(n−1) + C(n−2). The seeds are C(0) = 1 and C(1) = 1.' },
  { kind: 'derivation', title: 'The naive call census, priced from the recurrence', statement: 'Each call spawns two children, so the census obeys $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0) = C(1) = 1$.', steps: [
    { label: 'The rule', explanation: 'Each call spawns two children, so the census obeys $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0) = C(1) = 1$.' },
    { label: 'Now,', explanation: 'walk the small rungs: $C(2) = 3$, $C(3) = 5$, $C(4) = 9$, $C(5) = 15$, $C(6) = 25$ — the 25 bubbles of our tree.' },
    { label: 'So,', explanation: 'the ladder keeps climbing by the same style: $C(10) = 177$, then $C(15) = 1{,}973$, $C(20) = 21{,}891$.' },
    { label: 'Hence', explanation: 'at $n = 25$ the forgetting tree makes $242{,}785$ calls and at $n = 30$ it makes $2{,}692{,}537$ calls — for a function whose whole answer is a number under a million.' },
  ], result: 'at $n = 25$ the forgetting tree makes $242{,}785$ calls and at $n = 30$ it makes $2{,}692{,}537$ calls — for a function whose whole answer is a number under a million.' },
  { kind: 'figure', caption: 'The naive call census C(n) for n = 0..10: each step multiplies the work by about 1.62 — the golden ratio φ in action.', svg: fib71bGrowthSvg() },
  { kind: 'para', text: 'Look at the shape of that chart. Every bar is about **1.62 times** the bar before it. That number is the golden ratio φ, and it is the growth rate of the census. Growth like φ to the n is called **exponential**. Exponential growth is the kind that outruns any computer you will ever buy.' },
  { kind: 'table', head: ['n', 'naive calls C(n)', 'what that costs'], rows: [
    ['6', '25', 'a blink'],
    ['10', '177', 'a blink'],
    ['15', '1,973', 'still instant'],
    ['20', '21,891', 'a pause'],
    ['25', '242,785', 'seconds gone'],
    ['30', '2,692,537', 'the tea gets cold'],
  ] },
  { kind: 'para', text: 'And remember fib(2)? Inside fib(10), the tree calls it **34 times**. Each of those 34 visits redoes the same two-step job. Thirty-three of them were pure waste — the answer was already known the very first time.' },
  { kind: 'callout', tone: 'warn', title: 'The naive function is not wrong', text: 'Nothing about fib(n) = fib(n−1) + fib(n−2) is incorrect. It returns the right number every time. Its sin is bookkeeping, not truth: it forgets. Honest tools keep this distinction sharp — the disease is never "bad maths", it is repeated work.' },
  { kind: 'heading', text: 'The Sticky Note Cure' },
  { kind: 'para', text: 'The cure costs one idea. Give the helper a **sticky note**. Before doing any job, it glances at the note. Finished job on the note? Answer instantly, zero work. Missing? Do the job **once**, then write the answer on the note. That is all. The trick has a name: **memoization**.' },
  { kind: 'figure', caption: 'The memoized walk for fib(6): 5 misses that do the real work, 2 seed hits, 4 cache hits — 11 calls total.', svg: fib71bCacheSvg() },
  { kind: 'para', text: 'Now count the memoized calls. For fib(n) there are only **n + 1 different questions** (fib(0) up to fib(n)). Each is *missed* and *worked* exactly once — that is n − 1 misses above the seeds. The two seed questions fib(0) and fib(1) are answered by **hits**. And every *second* visit to any subquestion is a hit: there are n − 2 of those. Add them up.' },
  { kind: 'derivation', title: 'The memoized call census: exactly 2n − 1', statement: 'calls = misses $+$ seed hits $+$ repeat hits $= (n-1) + 2 + (n-2)$.', steps: [
    { label: 'The parts', explanation: 'calls = misses $+$ seed hits $+$ repeat hits $= (n-1) + 2 + (n-2)$.' },
    { label: 'Now,', explanation: 'simplify: $(n-1) + (n-2) + 2 = 2n - 1$.' },
    { label: 'So,', explanation: 'at $n = 6$ the memoized walk makes $11$ calls (our figure above shows every one), at $n = 10$ it makes $19$, at $n = 30$ it makes $59$.' },
    { label: 'Hence', explanation: 'the whole census is **linear** — $2n-1$ calls against the naive $2{,}692{,}537$ at $n=30$: a $45{,}636\\times$ reduction for the price of one sticky note.' },
  ], result: 'the whole census is **linear** — $2n-1$ calls against the naive $2{,}692{,}537$ at $n=30$: a $45{,}636\\times$ reduction for the price of one sticky note.' },
  { kind: 'callout', tone: 'insight', title: 'The ratio register', text: 'n = 10: 177 naive calls vs 19 memo calls, about 9.3×. n = 30: 2,692,537 vs 59, about 45,636×. The gap does not grow politely — it explodes, because the naive side climbs by φ every step while the memo side climbs by 2.' },
  { kind: 'heading', text: 'From Tree to Map' },
  { kind: 'para', text: 'Here is the deepest way to see the cure. The call **tree** was never the honest shape of the work. The honest shape is a **map** — a DAG, a directed acyclic graph — where each distinct question is one box and the arrows show who needs whom. Draw the map for fib(6) and it has just **7 boxes and 10 arrows**.' },
  { kind: 'figure', caption: 'The fib(6) computation as a DAG: 7 nodes, 10 arrows — fib(4) and fib(5) both reach fib(3) and fib(2); the repeats become shared arrows.', svg: fib71bDagSvg() },
  { kind: 'para', text: 'The tree and the map hold the same maths. The tree unfolds every repeat; the map folds them back into shared boxes. A forgetting solver walks the tree. A memoized solver walks the map. **Dynamic programming is the art of seeing the map instead of the tree.**' },
  { kind: 'formula', name: 'Naive call census', latex: 'C(n) = 1 + C(n-1) + C(n-2),\\quad C(0) = C(1) = 1', note: 'The forgetting tree for fib(n) makes C(n) calls: 25 at n=6, 177 at n=10, 2,692,537 at n=30.' },
  { kind: 'formula', name: 'Memoized call census', latex: 'M(n) = (n-1) + 2 + (n-2) = 2n - 1', note: 'One miss per distinct subproblem (n−1), two seed hits, n−2 repeat hits: linear at last.' },
  { kind: 'formula', name: 'Distinct subproblems', latex: 'D(n) = n + 1', note: 'fib(0) through fib(n): the whole honest workload of the fibonacci family.' },
  { kind: 'heading', text: 'Reading the Damage Like a Tracker' },
  { kind: 'para', text: 'Numbers earn trust when two independent countings agree. The census ladder says C(6) = 25. The multiplicity ledger says 5 + 8 + 5 + 3 + 2 + 1 + 1 = 25. Same tree, two different books, one total. That double-entry habit is worth more than any single formula.' },
  { kind: 'para', text: 'Take one more ladder rung by hand, slowly. C(7) = 1 + C(6) + C(5) = 1 + 25 + 15 = 41. C(8) = 1 + 41 + 25 = 67. Now check it against the ledger of exercise 9: its nine visit-counts sum to 13 + 21 + 13 + 8 + 5 + 3 + 2 + 1 + 1 = 67. The books agree again.' },
  { kind: 'para', text: 'Can you feel the pace? Each new rung costs about 1.62 times the one below it. Ten rungs above the seeds the census sits at 177. Twenty rungs above, at 21,891. Thirty rungs above, at 2,692,537. The ladder never rests, never plateaus, never apologises.' },
  { kind: 'para', text: 'The memoized ladder is the polite one. M(n) = 2n − 1 walks up in steps of exactly two: 11, 13, 15, 17, 19, 21 and so on. At the rung where the naive tree burns 2,692,537 calls, the memoized walk takes 59. The gap between those two numbers is the entire market value of a sticky note.' },
  { kind: 'para', text: 'And the ratio itself has a shape worth naming. At n = 10 the discount is about 9.3×. At n = 15 it is about 68×. At n = 20 it is about 561×. At n = 30 it is about 45,636×. The discount multiplies by roughly 1.62 every step — the naive census\'s own growth rate, handed to the savings column.' },
  { kind: 'callout', tone: 'insight', title: 'One sentence to keep', text: 'The naive tree grows by φ every step; the memoized map grows by one box every step; everything this chapter does is the difference between those two curves.' },
  { kind: 'para', text: 'The memo walk also has a shape on the map worth reading. Every box is ENTERED many times but WORKED once. The first entry is the miss: the box computes itself, reads its two parents\' boxes, and writes. Every later entry is the hit: one glance, one return. So the map\'s work is a simple sum — one computation per box plus one glance per arrow. For fib(6): 7 boxes worked, 10 arrows glanced, plus the two seed hits, and the total lands at the pinned 11 calls.' },
  { kind: 'para', text: 'That box-and-arrow accounting generalizes instantly, and it is the honest reason memoization is called linear here. Boxes: n + 1. Arrows: 2 per internal box, about 2n. Total work: proportional to n, the size of the map itself. You cannot do better than touching every box once — the map IS the problem. When a solver matches the size of the honest problem, it has reached the floor.' },
  { kind: 'para', text: 'And what does the memo cost in return? Storage for n + 1 answers — one small array. That is the whole trade: n + 1 cells of memory against 2,692,537 minus 59 calls of time at n = 30. Memory buys time at an exchange rate no bank offers, and the rate IMPROVES as n grows, because the naive side compounds while the memo side only walks.' },
  { kind: 'para', text: 'The collapse from tree to map also explains a phrase you will meet everywhere: "the subproblem graph". Textbooks draw DP as a graph because the graph is the truth the tree only exaggerates. Its nodes are the states; its edges are the dependencies; its size is the honest cost. Lesson 7.2 will fill that graph in a chosen order, lesson 7.3 will grow it in three shapes, and lesson 7.4 will ask you to BUILD it for new problems. Everything downstream is this picture.' },
  { kind: 'para', text: 'Take one concrete comparison away. Tree of fib(6): 25 bubbles, 24 branches, depth 6, census exploding by 1.62 per level. Map of fib(6): 7 boxes, 10 arrows, work one-plus-arrows. Both are correct pictures of the same recurrence; only one of them fits on a napkin at n = 30. Draw the napkin version.' },
]


/* ================================================================== */
/* 7.1 PART C (the two conditions, the family boundary, exam callout,  */
/* quiz keyed [0,1,2,4,3], exercises 12 = 4/4/4 with 2 solution        */
/* figures). Pinned numbers from SEAT 7.1 of COMMON_SPEC.md.           */
/* ================================================================== */

/* Solution figure — the multiplicity ledger of the fib(8) tree. */
function fib71cLedger8Svg(): string {
  const labs = ['fib(0)', 'fib(1)', 'fib(2)', 'fib(3)', 'fib(4)', 'fib(5)', 'fib(6)', 'fib(7)', 'fib(8)']
  const vals = [13, 21, 13, 8, 5, 3, 2, 1, 1]
  let s = '<svg viewBox="0 0 860 330" role="img" aria-label="Solution figure: the multiplicity ledger for the naive fibonacci tree of 8. Fibonacci of 1 is asked 21 times, fibonacci of 0 and fibonacci of 2 are asked 13 times each, then the counts fall 8, 5, 3, 2, 1, 1. The whole tree makes 67 calls." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="318" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the fib(8) ledger — 9 helpers, 67 calls</text>'
  for (let i = 0; i < labs.length; i++) {
    const y = 62 + i * 26
    s += '<text x="120" y="' + (y + 14) + '" text-anchor="end" font-size="11.5" fill="#334155">' + labs[i] + '</text>'
    const w = vals[i] * 24
    s += '<rect x="132" y="' + y + '" width="' + w + '" height="18" rx="4" fill="' + (vals[i] >= 13 ? '#dc2626' : vals[i] >= 5 ? '#7c3aed' : '#2563eb') + '"/>'
    s += '<text x="' + (132 + w + 10) + '" y="' + (y + 14) + '" font-size="11.5" font-weight="700" fill="#334155">' + vals[i] + '</text>'
  }
  s += '<text x="36" y="304" font-size="11" font-weight="700" fill="#dc2626">the runs 13, 21, 13, 8, 5, 3, 2, 1, 1 are the fibonacci numbers walking backwards</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the 2n−1 decomposition for n = 10. */
function fib71cDecompSvg(): string {
  const parts: Array<[string, number, string]> = [
    ['misses (worked once each)', 9, '#dc2626'],
    ['seed hits (fib 0, fib 1)', 2, '#059669'],
    ['repeat hits (free glances)', 8, '#2563eb'],
  ]
  let x = 60
  let s = '<svg viewBox="0 0 860 210" role="img" aria-label="Solution figure: the memoized call census for n equals 10 split into its three parts. Nine red blocks are misses, two green blocks are seed hits, eight blue blocks are repeat hits. Together they make nineteen calls, which is two times ten minus one." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="198" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">M(10) = 19 = 9 misses + 2 seed hits + 8 repeat hits</text>'
  const cols = ['#dc2626', '#059669', '#2563eb']
  for (let p = 0; p < 3; p++) {
    for (let i = 0; i < parts[p][1]; i++) {
      s += '<rect x="' + x + '" y="66" width="26" height="44" rx="5" fill="' + cols[p] + '"/>'
      x += 30
    }
    x += 18
  }
  const legend = [['misses — the only real work', '#dc2626'], ['seed hits — the seeds are given', '#059669'], ['repeat hits — the sticky note answers', '#2563eb']]
  for (let g = 0; g < 3; g++) {
    const lx = 60 + g * 270
    s += '<circle cx="' + lx + '" cy="150" r="6" fill="' + legend[g][1] + '"/>'
    s += '<text x="' + (lx + 12) + '" y="154" font-size="11" fill="#334155">' + legend[g][0] + '</text>'
  }
  s += '<text x="36" y="186" font-size="11" font-weight="700" fill="#2563eb">M(n) = (n−1) + 2 + (n−2) = 2n − 1 — at n = 10: 9 + 2 + 8 = 19</text>'
  s += '</svg>'
  return s
}

export const blocks71c: Block[] = [
  { kind: 'heading', text: 'The Two Conditions' },
  { kind: 'para', text: 'When does dynamic programming pay? Two questions decide it. Ask them in order.' },
  { kind: 'list', items: [
    '**Does the problem have optimal substructure?** An answer to the big question must be buildable from answers to smaller questions. fib is trivially yes: fib(6) is fib(5) plus fib(4), no extra opinions needed.',
    '**Do the subproblems overlap?** Must the same small question be reached again and again? In fib, yes — 7 questions wore 25 coats.',
  ] },
  { kind: 'para', text: 'Both yes? Dynamic programming pays, and hugely. First yes but second no? Then each small question is visited once anyway — there is nothing to cure. First no? Then no assembly of smaller answers can ever be trusted, and no table can save you.' },
  { kind: 'callout', tone: 'warn', title: 'Overlap is the disease AND the opportunity', text: 'Without overlap there is no waste, so memoization buys nothing — a merge-sort tree never asks the same question twice, its halves are strangers. The overlap that makes the naive tree sick is exactly the overlap that makes the memoized solver fast. Same fact, two faces.' },
  { kind: 'callout', tone: 'theorem', title: 'The census theorem for memoization', text: 'If a recursive formulation has D(n) distinct subproblems and each is invoked a bounded number of extra times per parent call, then a memoized solver performs O(D(n) + arrows) work — for the fibonacci family that is exactly 2n − 1 calls against a forgetting census of C(30) = 2,692,537. In five-year-old words: once every question has been answered on the sticky note, the whole job costs one glance per arrow in the map, no matter how wide the unfolded tree pretended to be.' },
  { kind: 'para', text: 'One habit keeps the cure honest. The sticky note must be **checked before working, written after solving** — never the reverse. A solver that works first and checks later is the naive tree wearing a costume.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE and university papers ask this exact register as numericals: count the calls of a naive recursion (the C(n) ladder 1, 1, 3, 5, 9, 15, 25 ... 177 ... 2,692,537), match a memoized census (2n − 1), or identify which pair of properties (overlapping subproblems + optimal substructure) a listed problem satisfies. Every number here comes from our own engine run — practice the counting method, not a remembered table.' },
  { kind: 'quiz', items: [
    { q: 'How many distinct subproblems live inside the fib(6) computation?', options: ['7 — fib(0) through fib(6)', '25 — one per call in the naive tree', '8 — one per answer value', '34 — one per repeat', '177 — the C(10) census'], answer: 0, explain: 'Distinct questions are fib(0) through fib(6): exactly 6 + 1 = 7. The 25 is the call count of the forgetting tree (multiplicity, not distinctness), 34 is the fib(2) repeat count inside fib(10), and 177 belongs to a different tree entirely.' },
    { q: 'Inside the naive tree for fib(10), how many times is fib(2) invoked?', options: ['5', '34', '89', '177', '2'], answer: 1, explain: 'The pinned register says 34 — the repeats follow the fibonacci ladder backwards. 5 is the fib(2) multiplicity in the smaller fib(6) tree, 177 is the total call count of fib(10), and 2 is merely the number of children each call has.' },
    { q: 'A memoized fibonacci solver makes exactly how many calls for fib(n)?', options: ['n + 1', '2ⁿ', '2n − 1', 'n(n + 1)/2', 'n − 1'], answer: 2, explain: 'One miss per distinct subproblem above the seeds (n − 1), two seed hits, n − 2 repeat hits: (n−1) + 2 + (n−2) = 2n − 1. n + 1 counts distinct questions, not calls; 2ⁿ is the naive census; n(n+1)/2 is the rod-cutter loop census of lesson 7.2.' },
    { q: 'At n = 30, the ratio of naive calls to memoized calls is about…', options: ['9.3×', '100×', '1.62×', '2,692×', '45,636×'], answer: 4, explain: 'C(30) = 2,692,537 against M(30) = 59 gives 45,636×. The 9.3× figure is the n = 10 ratio (177 vs 19), 1.62 is the per-step growth factor φ of the naive census, and the rest are distractor magnitudes.' },
    { q: 'A recursive problem whose every subquestion appears exactly once belongs to…', options: ['overlapping-subproblem territory', 'memo-hungry territory', 'exponential census territory', 'independent-subproblem territory — divide and conquer', 'dynamic programming territory'], answer: 3, explain: 'No repeats means no overlap, so memoization has nothing to cure — that is divide-and-conquer land (merge sort\'s halves never re-meet). Overlap is precisely what separates DP from D&C; options 0, 1 and 4 describe the opposite situation.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'How many calls does the naive tree make for fib(5)? Walk the census recurrence.', solution: ['Set the seeds: C(0) = 1 and C(1) = 1.', 'Now climb: C(2) = 1 + 1 + 1 = 3, C(3) = 1 + 3 + 1 = 5.', 'So, C(4) = 1 + 5 + 3 = 9 and then C(5) = 1 + 9 + 5 = 15.', 'Hence the fib(5) tree makes 15 calls — the pinned census.'], answer: '15 calls' },
      { q: 'In the fib(6) multiplicity ledger, which helper is invoked most often, and how many times?', solution: ['Read the pinned ledger: fib(1) appears 8 times.', 'fib(0) and fib(2) tie for second at 5 visits each.', 'So, the busiest helper is fib(1) with 8 invocations.', 'Hence the tiniest question is the most-repeated question — a classic overlap signature.'], answer: 'fib(1), 8 times' },
      { q: 'What does a cache hit cost a memoized solver?', solution: ['A hit means the answer is already on the sticky note.', 'The solver reads it and returns at once.', 'So, no subproblems are called and no arithmetic is redone.', 'Hence a hit costs one glance — effectively free work.'], answer: 'one glance, no work' },
      { q: 'How many distinct subproblems does fib(9) contain?', solution: ['Distinct questions run from fib(0) to fib(9).', 'Count them: that is n + 1 members.', 'So, fib(9) holds 9 + 1 = 10 distinct subproblems.', 'Hence the honest workload is 10 questions, whatever the tree pretends.'], answer: '10 distinct subproblems' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute C(7) from the census recurrence, using the pinned rungs around it.', solution: ['The rule is C(n) = 1 + C(n−1) + C(n−2).', 'The pinned neighbours are C(5) = 15 and C(6) = 25.', 'Now, C(7) = 1 + 25 + 15 = 41.', 'Hence the fib(7) tree makes 41 calls — the next rung of the pinned ladder.'], answer: '41 calls' },
      { q: 'Explain why fib(1), the smallest job of all, is the most-repeated helper in any fib(n) tree.', solution: ['Every recursion must land on the seeds fib(0) and fib(1) to return a number.', 'Every root-to-leaf path in the tree ends at a seed, and the tree of fib(n) has multiplicity for fib(1) equal to the fibonacci number F(n): at n = 6 that is 8.', 'So, the helper with the least work is reached on every single path bottoming out.', 'Hence the smallest questions carry the heaviest repeat traffic — the overlap lives at the bottom.'], answer: 'it terminates every path, so every path visits it' },
      { q: 'Give the memoized call census for fib(10) and split it into its three parts.', solution: ['The census formula is M(n) = (n−1) + 2 + (n−2).', 'Now, at n = 10: misses = 9, seed hits = 2, repeat hits = 8.', 'So, M(10) = 9 + 2 + 8 = 19 calls.', 'Hence the memoized walk answers 11 distinct questions in 19 calls, against the naive 177.'], answer: '19 = 9 + 2 + 8', figures: [{ caption: 'The three-part split of M(10): 9 misses, 2 seed hits, 8 repeat hits.', svg: fib71cDecompSvg() }] },
      { q: 'Estimate the naive/memo ratio at n = 15 using the pinned registers.', solution: ['The naive census is pinned: C(15) = 1,973.', 'The memo census is 2n − 1 = 29 at n = 15.', 'So, the ratio is 1,973 ÷ 29, which is about 68.', 'Hence even at n = 15 the sticky note already buys a 68× discount.'], answer: 'about 68×' },
    ] },
    { level: 'L3', questions: [
      { q: 'Draw (or tabulate) the multiplicity ledger of the fib(8) tree and verify its total against the census C(8).', solution: ['The ledger walks the fibonacci numbers backwards: fib(0) 13, fib(1) 21, fib(2) 13, fib(3) 8, fib(4) 5, fib(5) 3, fib(6) 2, fib(7) 1, fib(8) 1.', 'Now, add them: 13 + 21 = 34, +13 = 47, +8 = 55, +5 = 60, +3 = 63, +2 = 65, +1 = 66, +1 = 67.', 'The census recurrence gives C(8) = 1 + C(7) + C(6) = 1 + 41 + 25 = 67.', 'Hence ledger and census agree at 67 — two independent countings of the same sickness.', 'So, the backwards-fibonacci shape of the ledger is the overlap made visible.'], answer: 'ledger sums to 67 = C(8)', figures: [{ caption: 'The fib(8) multiplicity ledger: 13, 21, 13, 8, 5, 3, 2, 1, 1 — total 67.', svg: fib71cLedger8Svg() }] },
      { q: 'Price the waste at n = 20: naive calls, memo calls, and the ratio.', solution: ['The pinned naive census is C(20) = 21,891.', 'The memo census is 2n − 1 = 39.', 'Now, 21,891 ÷ 39 is about 561.', 'Hence the forgetting tree does 561 times the work of the sticky-note solver at n = 20.', 'So, waste is not a rounding error — it is the whole bill.'], answer: '21,891 vs 39, about 561×' },
      { q: 'Name a recursive algorithm where memoization buys nothing, and say exactly why.', solution: ['Take merge sort: it splits an array into two halves and sorts each.', 'The two halves are disjoint ranges — no subproblem of the left half equals any subproblem of the right half.', 'So, every call solves a question nobody else will ever ask again: zero repeats, nothing to cache.', 'Hence the overlap condition fails and the sticky note would stay empty — that boundary is divide-and-conquer territory, not DP.'], answer: 'merge sort — independent subproblems, no overlap' },
      { q: 'Show from the pinned ladder that the naive census grows by about φ = 1.618 per step.', solution: ['Read consecutive ratios from the pinned rungs: 25 ÷ 15 = 1.67, 41 ÷ 25 = 1.64, 67 ÷ 41 = 1.63, 109 ÷ 67 = 1.63, 177 ÷ 109 = 1.62.', 'Now, the ratios squeeze steadily toward 1.618 — the golden ratio φ.', 'So, C(n) grows like φ to the n, an exponential ladder with base φ ≈ 1.62.', 'Hence each new rung costs about 1.62 times the last, which is why C(30) already stands at 2,692,537.'], answer: 'ratios 1.67 → 1.62, approaching φ ≈ 1.618' },
    ] },
  ] },
  { kind: 'para', text: 'A closing caution rounds out the craft. The sticky note must be keyed by the EXACT state. If your memo keys only "n" but the recursion secretly depends on two arguments, the cache will confidently return wrong answers — a memo bug is a correctness bug, not a performance bug. Name the state precisely first (lesson 7.4\'s craft), then key the note to it, then fill.' },
  { kind: 'para', text: 'Second caution: the seeds belong ON the note. Pre-writing fib(0) and fib(1) before the first call is what let our census count 2 seed hits separately from n − 2 repeat hits. A solver that re-derives its seeds every time pays the tiniest tax forever — and its census formulas stop matching the clean register. Write the seeds down. It is the cheapest honesty in the whole chapter.' },
  { kind: 'para', text: 'Third caution, and it is the deep one: memoization changes nothing observable except speed. The recurrence, the answers, the correctness — identical. So a memo bug cannot be excused by "but the maths is right": if the answers differ, the KEYS are wrong. Test memoized solvers against their naive twins on small inputs; the pinned engine did exactly that, 74 checks green.' },
  { kind: 'para', text: 'The exam register for this lesson is stable and learnable: count the naive calls from the recurrence ladder; give the memoized census as 2n − 1 with its three-part split; identify overlapping subproblems in a listed problem; and state the two-condition gate. Every one of those is a one-minute item when the witnesses are internalised — and every number the exam might name, from 25 to 177 to 2,692,537, now has a story you can retell.' },
  { kind: 'para', text: 'The quiz below stays inside the pinned register on purpose: seven distinct questions, 34 repeats, 2n − 1 memo calls, the 9.3× and 45,636× discounts, and the family boundary. If any option surprises you, the walk is above — every number has a room in this lesson.' },
]


/* d-part figure — the two green lights of the recognition gate. */
function twoLights71dSvg(): string {
  let s = '<svg viewBox="0 0 800 240" role="img" aria-label="The two green lights of the recognition gate drawn as two lamps. The first lamp asks whether big answers are built from small answers. The second lamp asks whether the same small questions come back again. Both lamps glow green for fibonacci, so dynamic programming applies." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="228" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the recognition gate, drawn as two lamps</text>'
  s += '<circle cx="190" cy="120" r="44" fill="#059669"/>'
  s += '<text x="190" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">LIGHT 1</text>'
  s += '<text x="190" y="136" text-anchor="middle" font-size="11" fill="#e2e8f0">green</text>'
  s += '<text x="190" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">big answers build from small answers</text>'
  s += '<circle cx="610" cy="120" r="44" fill="#059669"/>'
  s += '<text x="610" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">LIGHT 2</text>'
  s += '<text x="610" y="136" text-anchor="middle" font-size="11" fill="#e2e8f0">green</text>'
  s += '<text x="610" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">the same small questions return</text>'
  s += '<text x="400" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">both lamps green for fib: 7 questions inside 25 calls — the table pays</text>'
  s += '</svg>'
  return s
}

export const blocks71d: Block[] = [
  { kind: 'figure', caption: 'The recognition gate as two lamps: fib passes both — substructure and overlap — so the sticky note pays.', svg: twoLights71dSvg() },
  { kind: 'para', text: 'The lamp picture is worth keeping because it turns a definition into a habit. Before any table gets filled, hold the problem under lamp one and ask the swap question: could a better small answer always be swapped into a big answer without breaking anything? For fib the answer is yes in one step, because fib(6) is nothing but fib(5) plus fib(4). For route problems the same question takes one more sentence, and for the coin purse it took exactly the sentence we ran in lesson 7.4.' },
  { kind: 'para', text: 'Lamp two is a counting question, and lesson 7.1 already built its instrument. The multiplicity ledger IS the overlap meter: when any helper shows a visit count above one, the lamp glows. In the fib(6) ledger five of the seven helpers show counts above one — five glowing rows. The lamp does not ask whether repeats FEEL likely; it asks whether the ledger shows them, and the ledger never flatters.' },
  { kind: 'para', text: 'What happens when exactly one lamp stays dark? The two dark-lamp cases feel similar and are not. With light one dark, no table can ever be trusted, because big answers would not be assemblies of small ones — no amount of caching repairs a broken assembly. With light two dark, the assembly works but nothing repeats: the tree was already honest, and the map equals the tree. Memoization then buys storage and saves nothing.' },
  { kind: 'para', text: 'This is the right moment to name the honest boundary of the lesson. The sticky note does not make the recursion smarter. It makes the recursion stop paying for its own amnesia. Every elegant idea that follows in this chapter — tables, fill orders, split records, state design — is bookkeeping discipline stacked on the one cure this lesson found. Keep the cure humble and the rest of the chapter will feel inevitable instead of magical.' },
  { kind: 'para', text: 'A closing reading tip carries the skill forward. When you meet any new recursive rule this week, ask the two lamp questions out loud before you judge the rule slow or fast. Half the time the answer will be obvious in one breath. The other half, the multiplicity ledger of a small input will settle it in a minute of counting. That is the whole diagnostic kit, and you now own it.' },
]

export const blocks71e: Block[] = [
  { kind: 'para', text: 'Let the lesson end where honest lessons end: with the boundaries of its own claim. The sticky note cures repeats, and only repeats. It cannot repair a recurrence that computes the wrong thing. It cannot rescue a recursion whose questions never repeat. And it cannot make an exponential state space small, because the state space is the problem, not the bookkeeping. Three boundaries, each worth memorising, because every misuse of memoization in the wild is one of the three wearing a bug report.' },
  { kind: 'para', text: 'The first boundary is the correctness one, and it has a testing ritual attached. When a memoized solver is written, its naive twin should be kept alive for small inputs, and the two should be run side by side on every size the naive twin can afford. The pinned engine ran exactly that discipline across this chapter, and the agreement of the twins on small sizes is what licenses the big sizes where the naive twin can never go. Keep the twin. Delete it only when the inputs outgrow it forever.' },
  { kind: 'para', text: 'The second boundary is the efficiency one, and it explains a puzzle every student meets eventually: someone memoized a function and nothing got faster. Run the diagnosis in order. First, do the arguments actually collide? If the call tree has no repeated states, there is nothing to save. Second, is the cache keyed by the FULL state? A cache that forgets part of the state returns confident nonsense, which is worse than slow. Third, is the recursion even the bottleneck? A memoized inner loop behind a quadratic outer loop is a decoration. Three checks, one minute, and the puzzle dissolves into one of three named causes.' },
  { kind: 'para', text: 'The third boundary is the state-space one, and it is the forward pointer to every table this chapter is about to build. The sticky note stores one entry per distinct question. When the questions are indexed by a single number, the note is a row, and everything is cosy. When they are indexed by pairs, the note is a grid, and growth doubles. When they are indexed by intervals or subsets, the note can outrun any machine. The cure scales exactly as fast as the disease was ever going to be folded — no further, and no magic.' },
  { kind: 'para', text: 'With the boundaries drawn, the census of this lesson is complete and worth reciting once. The naive tree of fib(6) makes 25 calls for 7 questions. The naive census climbs by roughly 1.62 times per step and reaches 2,692,537 calls at n of 30. The memoized walk makes exactly 2n minus 1 calls, which is 59 at the same size, a discount of about 45,636 times. The map holds n plus 1 boxes and about 2n arrows. Every one of those numbers has a story, a derivation and a figure in this lesson, and every one of them will be assumed in the lessons to come.' },
  { kind: 'para', text: 'One last tiny drill before the next lesson takes the floor. Say the two lamp questions for the rod-cutting story you are about to meet: can the best way to cut a rod be built from the best ways to cut shorter rods, and do shorter rods get revisited? Answer both in one breath each. If both lamps glow, you have predicted lesson 7.2 entirely on your own — and that is exactly how the rest of this chapter should be read: one lesson ahead, lamps in hand.' },
]

export const blocks71f: Block[] = [
  { kind: 'para', text: 'One more story about the shape of savings, told slowly, because it rearranges how you feel about big numbers. The naive census at n of 30 is 2,692,537 calls. Written as a ladder, that is twenty-nine doublings-plus from the seed of 1. A computer doing a million calls a second finishes it in about three seconds, and nobody panics. But the ladder does not stop at 30. At n of 40 the census is roughly 165 times bigger; at n of 50 it is bigger still by the same relentless factor; by n of 60 the three seconds have become centuries. The programme never changed. The ladder just kept its promise.' },
  { kind: 'para', text: 'The memoized census makes the same trip in the opposite mood. Fifty-nine calls at 30 becomes 79 calls at 40, 99 at 50, 119 at 60 — twenty calls per ten steps, forever. Put the two ladders side by side and the chapter reads like a fable: one traveller doubles its pack at every step, the other adds two coins. At the kitchen table they look like twins. At n of 60 one has crossed centuries and the other has crossed a lunch break. Nothing about the maths differed; the fable is pure bookkeeping.' },
  { kind: 'para', text: 'That fable also explains why examiners love the census recurrence. It is one of the rare places where a student can SEE exponential growth being manufactured, step by step, from an innocent-looking rule. The rule adds two children per call; the children add children; the ledger walks the golden ladder. When a later chapter shows a clever algorithm beating an exponential brute force, the memory of this ladder is what makes the victory feel enormous rather than merely numerical.' },
  { kind: 'para', text: 'And a final craft sentence, small enough to carry on a sticky note of its own: write the census before you optimise. The three numbers this lesson kept returning — calls, questions, arrows — are cheap to compute for any recursion by hand at small sizes. Ten minutes of counting buys you the knowledge of whether the sticky note will save the day or just add clutter. Measure the disease first; the cure has never once been controversial after that.' },
]

export const blocks71g: Block[] = [
  { kind: 'para', text: 'A last observation about the tree figure repays a second look, because the drawing hides a counting trick that examiners adore. Every LEAF of the naive fib tree is a seed call — a fib(1) or a fib(0) — and the leaves of the fib(6) tree number exactly 8, the value of fib(6) itself. That is no accident: each leaf contributes one unit to the total, and the units sum to the answer. The internal bubbles are the overhead. So the tree of fib(n) always carries fib(n) leaves, and the total census is leaves plus internal nodes — 8 leaves and 23 internal bubbles for our 25-call witness. Once seen, this accounting trick makes the census ladder feel less like algebra and more like bookkeeping, which is exactly what it is.' },
  { kind: 'para', text: 'The leaf trick also explains, in one breath, why the memoized tree has no such overhead. With every answer written down, the recursion stops UNFOLDING at the first visit to any box, so the leaves of the memo walk are the distinct questions themselves — 7 boxes, each expanded exactly once, each contributing one real computation and nothing else. The gap between 8 leaves of waste-topped unfolding and 7 boxes of honest work is the whole lesson, met one more time from the leaf side. Students who can retell the census from leaves, ledger and ladder hold the same fact three ways, and that is what makes it stick.' },
]

export const blocks71h: Block[] = [
  { kind: 'para', text: 'The very last habit of the lesson is the smallest: label your cache reads out loud, at least while learning. Say miss and work once, say hit and glance, say write and store. The vocabulary sounds childish next to the literature, but it keeps the census honest in your head: misses are work, hits are free, writes are the toll. Every number in this lesson — 25, 7, 177, 19, 2,692,537, 59 — decomposes cleanly into those three verbs, and a student who can narrate a memo walk in verbs can audit any memo implementation in any language, because the verbs do not change.' },
]

// ---------------------------------------------------------------------------
// Lesson 7.1 export (seat 7.1: blocks assembled from the staged parts)
// ---------------------------------------------------------------------------

