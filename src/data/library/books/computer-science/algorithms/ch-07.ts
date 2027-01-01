import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 7 "Dynamic Programming" (CLOSED COMPLETE
 * 4 of 4 by the CS RUN 77 swarm, 2026-12-29, the scheduled 01:05 IST
 * Tue fire, under the whole-chapter cadence). Seat 7.2 'From Recursion
 * to Tables' landed via the swarm agent (the one seat of the wave that
 * survived — 11 launches now across RUNS 75-77); seats 7.1, 7.3 and 7.4
 * were carried whole by the orchestrator direct-write fallback on the
 * banked specs, exactly as RUNS 75-76 carried their wave-dead seats.
 * Keys [0,1,2,4,3] / [0,1,4,3,2] / [0,2,1,4,3] / [0,2,3,1,4] seated FREE
 * vs the 477-lesson live bank by pin_check_alg7.py 74/74 ALL GREEN
 * (all-distinct digit class, pairwise distinct).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch07-ground): CLRS 3e ch.15 Dynamic
 * Programming (Drive cs-22 re-downloaded, PDF pp. 363-400 = book pp.
 * 342-379, 78,327 chars extracted to docs/research/algo-ch07-wip/
 * clrs3e-ch15-ref.txt — 15.1 rod cutting, 15.2 matrix-chain, 15.3 the
 * two characteristics, 15.4 LCS) + the GATE CSE dynamic-programming web
 * pole. STUDY-NEVER-REPRODUCE: every register below is OUR OWN engine
 * output (pin_check_alg7.py, 74/74 ALL GREEN before any prose).
 *
 * SEAT 7.1 pinned registers: naive census C(n)=1+C(n-1)+C(n-2),
 * C(0..6)=[1,1,3,5,9,15,25], C(10)=177, C(15)=1973, C(20)=21891,
 * C(25)=242785, C(30)=2692537; fib(6) tree multiplicity k=0..6 =
 * [5,8,5,3,2,1,1]; fib(2) invoked 34x inside fib(10); memo calls
 * 2n-1 (11/19/59 at n=6/10/30); distinct subproblems n+1; bottom-up
 * additions n-1; ratios 177/19≈9.3 and 2692537//59=45636; growth
 * ≈1.62x/step.
 *
 * SEAT 7.2 pinned registers: prices p1..p10=[1,5,8,9,10,17,17,20,24,30];
 * revenues r1..r10=[1,5,8,10,13,17,18,22,25,30]; splits
 * s1..s10=[1,2,3,2,2,6,1,2,3,10]; reconstructions 9→(3,6)=25, 8→(2,6)=22,
 * 7→(1,6)=18, 10→(10)=30; n=4 → p2+p2=10; naive calls T(n)=2^n
 * (T1..T10=[2,4,8,16,32,64,128,256,512,1024]); bottom-up inner loops
 * n(n+1)/2 (55 at n=10); per-inch best for n=6 is the 6-inch piece.
 *
 * SEAT 7.3 pinned registers: LCS riverbed(8)×driver(6) → 'river' (5),
 * cells 63, comparisons 48; LCS(station,saint)=4 ('sain'); MCM
 * p=(20,15,40,10,25,5,30), m[1,2]=12000, m[2,3]=6000, m[1,6]=10750,
 * parens ((A1(A2(A3(A4A5))))A6), cells 15, split trials 35, L2R 30500,
 * worst 79750, 41 distinct costs; knapsack W=11, items A(2,7) B(3,11)
 * C(5,16) D(7,24) E(4,14), optimum 38={D,E} at weight 11, cells 72,
 * K[4][11]=35, E\'s lift +3.
 *
 * SEAT 7.4 pinned registers: coins {1,3,4} → T[0..8]=[0,1,2,1,1,2,2,2,2],
 * greedy on 6 = 3 coins (4+1+1) vs DP 2 (3+3), greedy ties on 7;
 * LIS [5,2,8,6,3,9] → L=[1,1,2,2,2,3], witness 5→8→9, ties 2→6→9 and
 * 2→3→9, comparisons 15; state census fib 31 / rod 10 / LCS 63 / MCM 21
 * / pack 72 / coins 9 / LIS 6 with work Θ(n) Θ(n²) Θ(mn) Θ(n³) Θ(nW)
 * Θ(A·k) Θ(n²).
 */

/* =================================================================== */


/* ================================================================== */
/* 7.1 OVERLAPPING SUBPROBLEMS: THE DISEASE — PART A (opening: hook,   */
/* terms, definition, the fib(6) tree witness and its multiplicity     */
/* ledger). All numbers come from SEAT 7.1\'s pinned register in        */
/* COMMON_SPEC.md (pin_check_alg7.py, 74/74 ALL GREEN).                */
/* ================================================================== */

/* Body figure — the naive fib(6) call tree with repeats highlighted. */
function fib71aTreeSvg(): string {
  // programmatic DFS layout of the naive fib(6) tree — 31 calls, 8 leaves,
  // first-meeting blue vs repeat purple (multiplicity register 5,8,5,3,2,1,1)
  const nodes: Array<{ k: number; x: number; y: number; d: number; rep: boolean }> = []
  const edges: Array<[number, number]> = []
  let leafCursor = 0
  const seen = new Set<number>()
  const build = (k: number, d: number, parent: number): number => {
    const idx = nodes.length
    const rep = seen.has(k)
    seen.add(k)
    nodes.push({ k, x: 0, y: 40 + d * 44, d, rep })
    if (parent >= 0) edges.push([parent, idx])
    if (k < 2) {
      nodes[idx].x = 40 + leafCursor * 56
      leafCursor++
    } else {
      const l = build(k - 1, d + 1, idx)
      const r = build(k - 2, d + 1, idx)
      nodes[idx].x = (nodes[l].x + nodes[r].x) / 2
    }
    return idx
  }
  build(6, 0, -1)
  let s = '<svg viewBox="0 0 800 400" role="img" aria-label="The naive call tree for fibonacci of 6. Blue bubbles are first meetings, purple bubbles are repeats. Fibonacci of 6 sits at the top, calls 5 and 4, and the tree fans out until 31 bubbles stand on 6 rows. Small numbers like 0 and 1 appear again and again near the bottom." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="388" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  for (const [a, b] of edges) {
    const xa = nodes[a].x, ya = nodes[a].y, xb = nodes[b].x, yb = nodes[b].y
    const ymid = ya + 20
    s += '<path d="M ' + xa + ' ' + (ya + 12) + ' C ' + xa + ' ' + ymid + ', ' + xb + ' ' + ymid + ', ' + xb + ' ' + (yb - 12) + '" fill="none" stroke="#e2e8f0" stroke-width="1.6"/>'
  }
  for (const n of nodes) {
    s += '<circle cx="' + n.x + '" cy="' + n.y + '" r="13" fill="' + (n.rep ? '#e2e8f0' : '#2563eb') + '" stroke="' + (n.rep ? '#7c3aed' : '#2563eb') + '" stroke-width="1.6"/>'
    s += '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (n.rep ? '#7c3aed' : '#ffffff') + '">' + n.k + '</text>'
  }
  s += '<circle cx="40" cy="372" r="7" fill="#2563eb"/><text x="54" y="376" font-size="10.5" fill="#334155">first meeting</text>'
  s += '<circle cx="170" cy="372" r="7" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="184" y="376" font-size="10.5" fill="#334155">a repeat — the disease</text>'
  s += '</svg>'
  return s
}

/* Body figure — the multiplicity ledger as a bar row chart. */
function fib71aMultSvg(): string {
  const labs = ['fib(0)', 'fib(1)', 'fib(2)', 'fib(3)', 'fib(4)', 'fib(5)', 'fib(6)']
  const vals = [5, 8, 5, 3, 2, 1, 1]
  const cols = ['#dc2626', '#dc2626', '#dc2626', '#7c3aed', '#7c3aed', '#2563eb', '#2563eb']
  let s = '<svg viewBox="0 0 840 300" role="img" aria-label="How many times each helper runs inside the naive tree for fibonacci of 6. Fibonacci of 1 is the worst hurt, asked 8 times. Fibonacci of 0 is asked 5 times and fibonacci of 2 also 5 times. Fibonacci of 5 and fibonacci of 6 are asked once each." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="828" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the multiplicity ledger for the fib(6) tree — calls of each helper</text>'
  const rowY0 = 60
  for (let i = 0; i < labs.length; i++) {
    const y = rowY0 + i * 30
    s += '<text x="120" y="' + (y + 14) + '" text-anchor="end" font-size="11.5" fill="#334155">' + labs[i] + '</text>'
    const w = vals[i] * 78
    s += '<rect x="132" y="' + y + '" width="' + w + '" height="20" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (132 + w + 12) + '" y="' + (y + 14) + '" font-size="12" font-weight="700" fill="#334155">' + vals[i] + '</text>'
  }
  s += '<text x="36" y="276" font-size="11" font-weight="700" fill="#dc2626">25 calls total — but only 7 different questions live in this tree</text>'
  s += '</svg>'
  return s
}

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

export const lesson71: Lesson = {
  id: 'alg-overlapping-subproblems-the-disease',
  number: '7.1',
  title: 'Overlapping Subproblems: the Disease',
  concepts: [
    'The naive fib tree: 25 calls for 7 distinct questions — the disease made visible (multiplicity 5, 8, 5, 3, 2, 1, 1)',
    'The call census C(n) = 1 + C(n-1) + C(n-2): 177 at n = 10, 2,692,537 at n = 30, climbing about 1.62× per step',
    'The sticky-note cure: memo calls exactly 2n − 1 (misses n − 1, seeds 2, repeat hits n − 2) — 59 calls at n = 30',
    'The tree folds into a 7-node, 10-arrow DAG — dynamic programming sees the map instead of the tree',
    'fib(2) is invoked 34 times inside fib(10): repeats walk the fibonacci ladder backwards',
    'The two-condition gate: optimal substructure + overlapping subproblems — both green or no table',
  ],
  objectives: [
    'diagnose overlapping subproblems in any recursive formulation and measure the calls-versus-questions gap',
    'walk the naive call census C(n) rung by rung from the recurrence and verify it against the multiplicity ledger',
    'derive the memoized census 2n − 1 as misses plus seeds plus repeat hits and price the discount at any n',
    'redraw a call tree as the honest subproblem DAG and count its boxes and arrows',
    'apply the two-condition gate to sort DP territory from divide-and-conquer territory',
    'memoize safely: exact-state keys, seeds written first, naive-twin verification on small inputs',
  ],
  prerequisites: [
    'alg-recurrences-three-methods',
  ],
  sources: [
    'cs-alg-clrs3e-ch15',
    'cs-alg-gate-cse-dp',
  ],
  blocks: [...blocks71a, ...blocks71b, ...blocks71c, ...blocks71d, ...blocks71e, ...blocks71f, ...blocks71g, ...blocks71h],
}


/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART A (opening: hook, terms,        */
/* definition, the pinned price table, and the revenue figures)        */
/* All numbers come from SEAT 7.2\'s pinned register in COMMON_SPEC.md. */
/* ================================================================== */

/* Body figure — the snap story for n = 8 (pinned split 2, 6 = 22). */
function rod72aSnapStripSvg(): string {
  let s = '<svg viewBox="0 0 780 234" role="img" aria-label="The snap story for an 8-inch rod: the whole rod wears a 20 dollar sticker, but snipping after the second inch gives a 2-inch piece worth 5 dollars and a 6-inch piece worth 17 dollars, so the same rod earns 22 dollars — the pinned best split for 8 inches, pieces 2 and 6." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="764" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#1e293b">the whole 8-inch rod, sold as-is</text>'
  s += '<rect x="40" y="56" width="480" height="30" rx="6" fill="#94a3b8"/>'
  for (let k = 0; k <= 8; k++) {
    const tx = 40 + k * 60
    s += '<line x1="' + tx + '" y1="56" x2="' + tx + '" y2="86" stroke="#ffffff" stroke-width="2"/>'
    s += '<text x="' + tx + '" y="102" text-anchor="middle" font-size="10.5" fill="#64748b">' + k + '</text>'
  }
  s += '<rect x="548" y="52" width="160" height="38" rx="19" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>'
  s += '<text x="628" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">sticker $20</text>'
  s += '<line x1="280" y1="112" x2="280" y2="136" stroke="#334155" stroke-width="1.6"/>'
  s += '<polygon points="280,144 275,134 285,134" fill="#334155"/>'
  s += '<text x="298" y="130" font-size="11" fill="#64748b">snip after the 2nd inch</text>'
  s += '<text x="40" y="146" font-size="12.5" font-weight="700" fill="#1e293b">the same rod, snapped once</text>'
  s += '<rect x="40" y="156" width="120" height="30" rx="6" fill="#2563eb"/>'
  s += '<text x="100" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in</text>'
  s += '<rect x="164" y="156" width="360" height="30" rx="6" fill="#059669"/>'
  s += '<text x="344" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">6 in</text>'
  s += '<rect x="548" y="152" width="180" height="38" rx="19" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>'
  s += '<text x="638" y="177" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">$5 + $17 = $22</text>'
  s += '<text x="40" y="214" font-size="11" font-weight="700" fill="#059669">the pinned best split for 8 inches: pieces 2 and 6 — cutting earns 2 dollars over the sticker</text>'
  s += '</svg>'
  return s
}

/* Body figure — the pinned price table as a bar chart. */
function rod72aPriceBarsSvg(): string {
  const p: number[] = [1, 5, 8, 9, 10, 17, 17, 20, 24, 30]
  const x0 = 70
  const base = 268
  const H = 190
  const maxP = 30
  const bw = 54
  const pitch = 78
  const Y = (v: number) => base - (v / maxP) * H
  let s = '<svg viewBox="0 0 880 330" role="img" aria-label="The pinned price table drawn as ten bars: piece lengths 1 through 10 along the floor, sticker prices 1, 5, 8, 9, 10, 17, 17, 20, 24 and 30 dollars as bar heights. The 6-inch and 7-inch bars are green twins — both read 17 dollars — and the biggest climb runs from 10 dollars at 5 inches to 17 dollars at 6 inches." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="314" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="42" font-size="12.5" font-weight="700" fill="#334155">sticker price p(i), in dollars, for a piece of i inches</text>'
  for (const g of [0, 10, 20, 30]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  p.forEach((v: number, i: number) => {
    const x = x0 + i * pitch
    const y = Y(v)
    const twin = i === 5 || i === 6
    s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (base - y) + '" rx="4" fill="' + (twin ? '#059669' : '#2563eb') + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (y - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + v + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 44) + '" font-size="11.5" fill="#64748b">piece length in inches</text>'
  s += '<text x="330" y="' + (base + 44) + '" font-size="11.5" font-weight="700" fill="#059669">green twins: 6 and 7 inches both read $17 — the 7th inch is free here</text>'
  s += '<text x="40" y="66" font-size="11.5" fill="#334155">the big cliff: $10 at 5 inches jumps to $17 at 6 inches — seven dollars for one inch</text>'
  s += '</svg>'
  return s
}

/* Body figure — sticker price vs best revenue, with the cutting bonuses. */
function rod72aRevenueBonusSvg(): string {
  const p: number[] = [1, 5, 8, 9, 10, 17, 17, 20, 24, 30]
  const r: number[] = [1, 5, 8, 10, 13, 17, 18, 22, 25, 30]
  const bonus: Record<number, string> = { 3: '+1', 4: '+3', 7: '+2', 8: '+1' }
  const x0 = 70
  const base = 276
  const H = 186
  const maxP = 30
  const Y = (v: number) => base - (v / maxP) * H
  let s = '<svg viewBox="0 0 880 352" role="img" aria-label="Ten pairs of bars compare sticker price and best revenue for lengths 1 through 10. Gray sticker bars and green revenue bars hug each other at lengths 1, 2, 3, 6, 7 and 10, so cutting pays nothing there. Green climbs above gray at lengths 4, 5, 8 and 9, earning bonuses of 1, 3, 2 and 1 dollars. The biggest gap sits at 5 inches: revenue 13 over price 10." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="336" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="40" y="30" width="12" height="12" rx="3" fill="#64748b"/>'
  s += '<text x="58" y="41" font-size="11.5" fill="#334155">sticker price p(i) — sell it whole</text>'
  s += '<rect x="250" y="30" width="12" height="12" rx="3" fill="#059669"/>'
  s += '<text x="268" y="41" font-size="11.5" fill="#334155">best revenue r(i) — sell it smart</text>'
  for (const g of [0, 10, 20, 30]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  p.forEach((pv: number, i: number) => {
    const rv = r[i]
    const gx = x0 + i * 78
    const yP = Y(pv)
    const yR = Y(rv)
    s += '<rect x="' + gx + '" y="' + yP + '" width="26" height="' + (base - yP) + '" rx="3" fill="#64748b"/>'
    s += '<rect x="' + (gx + 30) + '" y="' + yR + '" width="26" height="' + (base - yR) + '" rx="3" fill="#059669"/>'
    if (base - yP < 18) {
      s += '<text x="' + (gx + 13) + '" y="' + (yP - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">' + pv + '</text>'
    } else {
      s += '<text x="' + (gx + 13) + '" y="' + (yP + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + pv + '</text>'
    }
    if (base - yR < 18) {
      s += '<text x="' + (gx + 43) + '" y="' + (yR - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">' + rv + '</text>'
    } else {
      s += '<text x="' + (gx + 43) + '" y="' + (yR + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + rv + '</text>'
    }
    if (bonus[i] !== undefined) {
      s += '<rect x="' + (gx + 10) + '" y="' + (yR - 30) + '" width="40" height="20" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>'
      s += '<text x="' + (gx + 30) + '" y="' + (yR - 15) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">' + bonus[i] + '</text>'
    }
    s += '<text x="' + (gx + 26) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 46) + '" font-size="11.5" font-weight="700" fill="#334155">bars hug at 1, 2, 3, 6, 7, 10 — sell whole. Green climbs at 4, 5, 8, 9 — cut. Biggest gap: 13 over 10 at 5 inches.</text>'
  s += '<text x="40" y="' + (base + 66) + '" font-size="11" fill="#64748b">each green bar is built from gray bars plus smaller green bars — that recipe is the next lesson part.</text>'
  s += '</svg>'
  return s
}

export const blocks72a: Block[] = [
  /* ---------- the home-first hook (heading-less) ---------- */
  { kind: 'para', text: "A chocolate stick sits on the kitchen counter. It is long, straight, and very tempting. You may snap it into shorter sticks. Your little cousin buys sticks by the inch. Every length has its own price sticker. One inch is cheap. Some longer pieces are a bargain. Some are not. Your job tonight is simple. Snap the stick so it earns the most money." },
  { kind: 'para', text: "Grown-up computer scientists play this exact game. Their chocolate stick is a steel rod. Their kitchen is a workshop. Their game has a famous name: the **rod-cutting problem**. A shop posts a price for every whole-inch length. You know what a 1-inch piece earns, what a 2-inch piece earns, and so on up to ten. You must choose where to snip. The best plan earns the biggest total." },
  { kind: 'para', text: "Here is the twist that makes the game fun. A longer piece does not always pay better. Two short pieces can beat one long piece. So guessing is dangerous. We want a plan that never misses the best answer, no matter how sneaky the price list is. This lesson builds that plan slowly. We will cut rods, watch a naive method drown in repeats, and fix it with one beautiful idea." },
  { kind: 'para', text: "The beautiful idea is called **dynamic programming**. Do not let the big name scare you. In five-year-old words: solve the small puzzles first, write each answer down, and reuse it forever. You already live this idea with times tables. You do not re-add 7 + 7 every time you need it. You remember 14 and move on. Today the steel rod gets the same memory." },

  /* ---------- idea paras ---------- */
  { kind: 'heading', text: "The Sticker Table: Prices By The Inch" },
  { kind: 'para', text: "The shop\'s price list is a table. Each row answers one small question. What does a piece of exactly this length earn? We write the price of an $i$-inch piece as $p_i$. So $p_2 = 5$ means a 2-inch piece sells for 5 dollars. The whole game lives on this one little table." },
  { kind: 'para', text: "Read the pinned table slowly. A 1-inch piece earns 1 dollar. A 2-inch piece earns 5. A 3-inch piece earns 8. Then comes the jump: a 5-inch piece earns 10, but a 6-inch piece earns 17. Seven extra dollars for one extra inch. Buyers in this town clearly love six-inch pieces." },
  { kind: 'para', text: "Now spot the flat spot. A 6-inch piece and a 7-inch piece both earn 17 dollars. The seventh inch adds nothing at all. So a clever seller would rather sell a 6-inch piece and something else too. Little surprises like this hide all through the table. That is exactly why guessing fails." },
  { kind: 'para', text: "We also need a name for the thing we are hunting. The best total money for a rod of $n$ inches is the **optimal revenue**, written $r(n)$. For a 4-inch rod, our table gives $r(4) = 10$. We will prove that by hand in a moment. First, the rules of the game." },
  { kind: 'list', marker: 'roman', items: [
    "Sell every inch. A plan for a 10-inch rod must use exactly ten inches — no scraps, no leftovers, no imaginary inches.",
    "Trust the sticker table. An $i$-inch piece earns exactly $p_i$ dollars, wherever it sits inside the rod.",
    "One rod, one question. You start with a single rod of length $n$ and you want the biggest total, $r(n)$.",
  ] },
  { kind: 'para', text: "Why sell every inch? Because the shop buys pieces, not air. A plan like 6 inches plus 3 inches on a 10-inch rod leaves one inch unsold, so it is not a plan at all. Every legal plan is a list of piece lengths that adds up to exactly $n$. Keep that check in your pocket. We will use it many times." },
  { kind: 'para', text: "One more comfort before the words get formal. The shop does not care how many pieces you sell. One piece, two pieces, ten pieces — all fine, as long as the inches add up. A 10-inch rod sold whole earns 30 dollars here. Sold as 6 plus 4 it earns 17 + 9 = 26. Sold as 6 plus 2 plus 2 it earns 17 + 5 + 5 = 27. Sold as 8 plus 2 it earns 20 + 5 = 25. None of those beat 30 — but the point is not the winners. The point is that every combination is legal, so every combination deserves a look. Writing them all down is what the table will do for us." },
  { kind: 'terms', items: [
    { term: "Price table", def: "The shop\'s sticker list: $p_i$ dollars for an $i$-inch piece. It is the whole rulebook of the game." },
    { term: "Optimal revenue", def: "The biggest total money a rod of $n$ inches can earn, written $r(n)$. It is the number we are hunting." },
    { term: "Split", def: "One choice of where the first snip lands. The split 2 + 6 turns an 8-inch rod into two sellable pieces." },
    { term: "Subproblem", def: "A smaller rod asking the very same question. Sell a 2-inch piece first, and a 6-inch leftover needs its own best plan." },
    { term: "Memoization", def: "Writing each solved answer on a sticky note, then reusing the note instead of solving that small puzzle again." },
    { term: "Bottom-up table", def: "A fill-in sheet where row 1 goes first, then row 2, and so on up to row $n$. Each row may only read rows that are already finished." },
  ] },

  /* ---------- formal definition + ELI5 gloss ---------- */
  { kind: 'callout', tone: 'definition', title: "Rod cutting, formally", text: "Given a price table $p_1, p_2, \\ldots, p_n$, where an $i$-inch piece sells for $p_i$ dollars, and a rod of length $n$ inches, the **optimal revenue** is defined by $r(0) = 0$ and, for every $n \\ge 1$, $r(n) = \\max_{1 \\le i \\le n} \\left( p_i + r(n - i) \\right)$ — try every possible first piece $i$, sell it for $p_i$, and add the best plan for the leftover $n - i$ inches. In five-year-old words: you hold one long chocolate stick and the sticker list. Snap off a first piece and sell it, then snap the leftover in the smartest way you can. Try every possible first snip, keep the biggest total you saw, and remember one thing: an empty stick earns exactly zero." },
  { kind: 'para', text: "Unpack that formula one bite at a time. The strange piece $r(0) = 0$ is the home base. When no rod is left, no money is left. The big $\max$ is a contest. Every candidate first piece $i$ walks up and states a total. The judge keeps only the biggest total. That is all the formula says, honestly." },
  { kind: 'para', text: "Notice the quiet magic inside it. To plan a big rod, the formula asks about smaller rods. Each smaller rod is the *same question* with a smaller number. Big plan built from best small plans is a famous idea. It even has a name: **optimal substructure**. Five-year-old words: the best big sandcastle uses the best small towers." },
  { kind: 'para', text: "Try the idea on a cookie before we trust it on steel. The best cookie tower uses the best cookie layers — nobody stacks a soggy layer under a perfect one and calls the tower best. Rods behave the same. If the best plan for 9 inches starts with a 3-inch piece, then the rest of that plan must be the best plan for the leftover 6 inches. Why? If some better 6-inch plan existed, you could swap it in and beat the so-called best. Impossible. Best plans are glued from best plans. Remember the cookie." },

  /* ---------- the pinned price table + first witness figure ---------- */
  { kind: 'table', caption: "The pinned price table. An $i$-inch piece earns exactly $p_i$ dollars — no more, no less, no bargaining.", head: ["Piece length $i$ (inches)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Sticker price $p_i$ (dollars)", "1", "5", "8", "9", "10", "17", "17", "20", "24", "30"]] },
  { kind: 'figure', caption: "The snap that beats the sticker. The whole 8-inch rod sells for $p_8 = 20$ dollars. Snip after the second inch instead: a 2-inch piece earns $p_2 = 5$, and the 6-inch leftover earns $p_6 = 17$, so the same rod earns $5 + 17 = 22$ dollars. This is the pinned best split for $n = 8$: pieces 2, 6.", svg: rod72aSnapStripSvg() },
  { kind: 'para', text: "Look at what one good snip did. Same rod. Same shop. Same sticker table. The only change was where the cut landed. Twenty dollars became twenty-two. Now here is the scary part. If one snip can hide two dollars, imagine what cleverer plans hide in longer rods. We need a search that misses nothing." },

  /* ---------- the n=4 witness, worked by hand ---------- */
  { kind: 'para', text: "Before we chase big rods, take the smallest surprise in the whole lesson. Consider a 4-inch rod. The sticker says a whole 4-inch piece earns $p_4 = 9$ dollars. One snip leaves only two possible plans: 3 + 1 or 2 + 2. Which plan wins? Work it with the table, slowly." },
  { kind: 'example', title: "The 4-inch rod, checked three ways", steps: [
    "Sol. The price table gives $p_4 = 9$, $p_3 = 8$, $p_2 = 5$, and $p_1 = 1$. A 4-inch rod has three plans, and we test every one.",
    "Now, sell it whole: one 4-inch piece earns $p_4 = 9$ dollars.",
    "So, cut 3 + 1: the two pieces earn $p_3 + p_1 = 8 + 1 = 9$ dollars — a tie with selling whole.",
    "So, cut 2 + 2: the two pieces earn $p_2 + p_2 = 5 + 5 = 10$ dollars — one dollar better than both other plans.",
    "Hence the best plan for 4 inches is two 2-inch pieces, and the pinned table records $r(4) = 10$.",
  ], answer: "$r(4) = 10$ dollars — two 2-inch pieces, beating $p_4 = 9$ and $p_3 + p_1 = 9$." },
  { kind: 'para', text: "Sit with that answer for a moment. Nobody would guess it from the sticker table alone. The whole piece and the 3 + 1 split tie at 9 dollars. Only the equal split wins. A method that skips even one split could miss the best plan. So our method must check every possible first snip, every single time. That is the price of never being wrong." },
  { kind: 'para', text: "Checking every split is easy for a 4-inch rod. There are only three plans. For a 10-inch rod, the count explodes: there are 512 different ordered ways to slice it into pieces. Checking all of them is still possible but already silly. For a 100-inch rod it is hopeless. We need the small answers to do the heavy lifting." },

  /* ---------- the two revenue figures ---------- */
  { kind: 'figure', caption: "The price table drawn as bars. Tall bars are bargains; flat bars are duds. The green twins at 6 and 7 inches both read 17, so the seventh inch is free here. The big cliff runs from $p_5 = 10$ to $p_6 = 17$ — seven dollars for one extra inch.", svg: rod72aPriceBarsSvg() },
  { kind: 'para', text: "Bar charts turn tables into shapes, and shapes are easy to remember. Two shapes matter on this board. The cliff between 5 and 6 inches says: keep cutting until a 6-inch piece appears. The flat pair at 17 says: a 7-inch piece is just a 6-inch piece wearing a hat. A guessing seller trips over both shapes. A table method walks right over them." },
  { kind: 'figure', caption: "Two boards, one lesson. Gray bars are sticker prices $p_i$; green bars are best revenues $r_i$. They hug at lengths 1, 2, 3, 6, 7 and 10 — sell whole, earn nothing extra by cutting. Green climbs at 4, 5, 8 and 9, paying bonuses of 1, 3, 2 and 1 dollars. The biggest gap sits at 5 inches: $r_5 = 13$ over $p_5 = 10$.", svg: rod72aRevenueBonusSvg() },
  { kind: 'para', text: "This picture is the whole lesson in one frame. Where gray and green hug, sell the rod whole. Where green climbs, cutting earns extra money. But read the fine print under the picture too. Each green bar was built from gray bars *plus smaller green bars*. For example, $r_8 = 22$ came from $p_2 + r_6 = 5 + 17$. The big answers are glued together from the small answers. That glue is exactly what we train next." },
  { kind: 'para', text: "One last thing before the hard part. How did the green bars get built so fast? Not by testing 512 plans. Not by guessing. They came out of one tidy fill-in table that only ever reads smaller rows. The next lesson part counts how the naive way drowns, then hands you the paddle: a memo, a table, and a strict fill order. Ready? Grab your sticky notes." },
]


/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART B (the discipline: naive 2ⁿ     */
/* vs bottom-up 55 loops vs memo Θ(n); fill order; s-table walk;       */
/* formulas). All numbers come from SEAT 7.2\'s pinned register.        */
/* ================================================================== */

/* Body figure — the doubling call ladder T(1)..T(10), pinned census. */
function rod72bCallLadderSvg(): string {
  const T: number[] = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
  let s = '<svg viewBox="0 0 880 492" role="img" aria-label="The doubling call ladder for the naive rod cutter: ten rows, one per rod length. Row 1 holds 2 calls, row 2 holds 4, row 3 holds 8, row 4 holds 16, row 5 holds 32, row 6 holds 64, row 7 holds 128, row 8 holds 256, row 9 holds 512 and row 10 holds 1024 calls. Between the rows sit times-two arrows, because every extra inch doubles the census." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="476" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">naive calls T(n), one row per inch — the pill doubles as the census doubles</text>'
  T.forEach((v: number, i: number) => {
    const y = 62 + i * 40
    const w = 110 + Math.round((v / 1024) * 470)
    s += '<text x="40" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">n = ' + (i + 1) + '</text>'
    s += '<rect x="110" y="' + y + '" width="' + w + '" height="30" rx="15" fill="#2563eb"/>'
    s += '<text x="126" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="#ffffff">T(' + (i + 1) + ') = ' + v + '</text>'
    if (i < 9) {
      s += '<line x1="' + (126 + w) + '" y1="' + (y + 30) + '" x2="' + (126 + w) + '" y2="' + (y + 36) + '" stroke="#dc2626" stroke-width="1.6"/>'
      s += '<polygon points="' + (126 + w) + ',' + (y + 40) + ' ' + (121 + w) + ',' + (y + 32) + ' ' + (131 + w) + ',' + (y + 32) + '" fill="#dc2626"/>'
      s += '<text x="' + (140 + w) + '" y="' + (y + 34) + '" font-size="11" font-weight="700" fill="#dc2626">×2</text>'
    }
  })
  s += '<text x="40" y="470" font-size="11.5" font-weight="700" fill="#334155">the pinned census reads 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — one extra inch, twice the calls</text>'
  s += '</svg>'
  return s
}

/* Body figure — the fill-order dependency witness for row 4. */
function rod72bFillOrderSvg(): string {
  const centers: number[] = [0, 1, 2, 3, 4, 5, 6].map((k) => 105 + k * 115)
  const yTop = 210
  let s = '<svg viewBox="0 0 880 424" role="img" aria-label="The fill-order witness for row 4 of the rod table. Seven cells sit in a row: r of 0 through r of 6. Cells r of 0, 1, 2 and 3 are finished and shaded, cell r of 4 is being filled and outlined in blue, and cells r of 5 and 6 are dashed and empty. Four blue arrows run from cell r of 4 back to the finished cells, labelled p1 plus r3, p2 plus r2, p3 plus r1 and p4 plus r0 — row 4 reads only strictly smaller, already-finished rows." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="408" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">the fill-order law: row j may only read strictly smaller rows</text>'
  const arrows: [number, string][] = [[3, 'p1 + r(3)'], [2, 'p2 + r(2)'], [1, 'p3 + r(1)'], [0, 'p4 + r(0)']]
  arrows.forEach(([k, label], a) => {
    const x1 = centers[4]
    const x2 = centers[k]
    const lift = 56 + a * 20
    s += '<path d="M ' + x1 + ' ' + (yTop - 26) + ' C ' + x1 + ' ' + (yTop - lift - 30) + ', ' + x2 + ' ' + (yTop - lift - 24) + ', ' + x2 + ' ' + (yTop - 26) + '" fill="none" stroke="#2563eb" stroke-width="1.6" opacity="0.85"/>'
    s += '<polygon points="' + x2 + ',' + (yTop - 22) + ' ' + (x2 - 5) + ',' + (yTop - 32) + ' ' + (x2 + 5) + ',' + (yTop - 32) + '" fill="#2563eb"/>'
  })
  arrows.forEach(([k, label], a) => {
    const x1 = centers[4]
    const x2 = centers[k]
    const lift = 56 + a * 20
    s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (yTop - lift - 34) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + label + '</text>'
  })
  const status = ['done', 'done', 'done', 'done', 'filling', 'waiting', 'waiting']
  status.forEach((st: string, k: number) => {
    const cx = centers[k]
    const done = st === 'done'
    const filling = st === 'filling'
    s += '<rect x="' + (cx - 45) + '" y="' + yTop + '" width="90" height="56" rx="9" fill="' + (done ? '#e2e8f0' : '#ffffff') + '" stroke="' + (filling ? '#2563eb' : done ? '#334155' : '#94a3b8') + '" stroke-width="' + (filling ? 2.2 : 1.5) + '"' + (st === 'waiting' ? ' stroke-dasharray="5,4"' : '') + '/>'
    s += '<text x="' + cx + '" y="' + (yTop + 26) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">r(' + k + ')</text>'
    s += '<text x="' + cx + '" y="' + (yTop + 44) + '" text-anchor="middle" font-size="10.5" fill="' + (filling ? '#2563eb' : done ? '#059669' : '#94a3b8') + '">' + st + '</text>'
  })
  const vals: string[] = ['0', '1', '5', '8', '10', '?', '?']
  vals.forEach((v: string, k: number) => {
    const cx = centers[k]
    s += '<text x="' + cx + '" y="' + (yTop + 84) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (v === '?' ? '#94a3b8' : '#059669') + '">money ' + v + '</text>'
  })
  s += '<text x="40" y="330" font-size="11.5" fill="#334155">fill order: r(0) = 0 first, then r(1), r(2), r(3), r(4), r(5), r(6) — smaller rows are always finished first.</text>'
  s += '<text x="40" y="354" font-size="11.5" fill="#64748b">no arrow ever reaches a dashed cell. touching an empty cell is the one bug that breaks the whole sheet.</text>'
  s += '<text x="40" y="382" font-size="12" font-weight="700" fill="#059669">winner of row 4: p2 + r(2) = 5 + 5 = 10 — so r(4) = 10 and the first piece is 2 inches.</text>'
  s += '</svg>'
  return s
}

/* Body figure — the bottom-up inner-loop census bars. */
function rod72bLoopCensusSvg(): string {
  const C: number[] = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55]
  const x0 = 70
  const base = 268
  const H = 190
  const maxV = 55
  const Y = (v: number) => base - (v / maxV) * H
  let s = '<svg viewBox="0 0 880 330" role="img" aria-label="The bottom-up inner-loop census as ten bars: filling row 1 costs 1 comparison, row 2 costs 3, row 3 costs 6, row 4 costs 10, row 5 costs 15, row 6 costs 21, row 7 costs 28, row 8 costs 36, row 9 costs 45 and row 10 costs 55. The bar for row 10 is green, marking the pinned total of 55 comparisons for a 10-inch rod." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="314" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="42" font-size="12.5" font-weight="700" fill="#334155">comparisons needed to finish row j, for j = 1 through 10</text>'
  for (const g of [0, 15, 30, 45, 55]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  C.forEach((v: number, i: number) => {
    const x = x0 + i * 78
    const y = Y(v)
    const last = i === 9
    s += '<rect x="' + x + '" y="' + y + '" width="54" height="' + (base - y) + '" rx="4" fill="' + (last ? '#059669' : '#7c3aed') + '"/>'
    s += '<text x="' + (x + 27) + '" y="' + (y - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + v + '</text>'
    s += '<text x="' + (x + 27) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 46) + '" font-size="11.5" fill="#64748b">row length j</text>'
  s += '<text x="240" y="' + (base + 46) + '" font-size="11.5" font-weight="700" fill="#059669">green total: 1+2+3+4+5+6+7+8+9+10 = 55 comparisons for the whole 10-inch sheet</text>'
  s += '</svg>'
  return s
}

/* Body figure — the s-table reconstruction walk for n = 9. */
function rod72bReconWalkSvg(): string {
  let s = '<svg viewBox="0 0 880 248" role="img" aria-label="The s-table walk for a 9-inch rod: start at j equals 9 and read s of 9 equals 3, so sell a 3-inch piece worth 8 dollars and shrink the rod to 6. Read s of 6 equals 6, so sell the whole 6-inch piece worth 17 dollars and shrink the rod to 0. Stop and pocket 25 dollars — pieces 3 and 6, exactly the pinned reconstruction." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="232" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">reading the s-table backwards: shrink until you reach zero</text>'
  const boxes = [
    { cx: 150, big: 'j = 9', sub: 'read s[9] = 3', tone: '#2563eb' },
    { cx: 440, big: 'j = 6', sub: 'read s[6] = 6', tone: '#2563eb' },
    { cx: 730, big: 'j = 0', sub: 'stop — pocket $25', tone: '#059669' },
  ]
  boxes.forEach((b) => {
    s += '<rect x="' + (b.cx - 100) + '" y="84" width="200" height="72" rx="12" fill="#e2e8f0" stroke="' + b.tone + '" stroke-width="2"/>'
    s += '<text x="' + b.cx + '" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">' + b.big + '</text>'
    s += '<text x="' + b.cx + '" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + b.tone + '">' + b.sub + '</text>'
  })
  s += '<line x1="256" y1="120" x2="326" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="334,120 322,114 322,126" fill="#334155"/>'
  s += '<text x="295" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 3 in — $8</text>'
  s += '<line x1="546" y1="120" x2="616" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="624,120 612,114 612,126" fill="#334155"/>'
  s += '<text x="585" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 6 in — $17</text>'
  s += '<rect x="170" y="182" width="80" height="28" rx="14" fill="#2563eb"/>'
  s += '<text x="210" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3 in</text>'
  s += '<rect x="460" y="182" width="80" height="28" rx="14" fill="#059669"/>'
  s += '<text x="500" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">6 in</text>'
  s += '<text x="40" y="228" font-size="12.5" font-weight="700" fill="#1e293b">check: $8 + $17 = $25 = r(9) — the walk never lies</text>'
  s += '</svg>'
  return s
}

export const blocks72b: Block[] = [
  /* ---------- the naive recursion and its census ---------- */
  { kind: 'heading', text: "The Slow Way: A Recursion With No Memory" },
  { kind: 'para', text: "Part A left us with a formula and a promise. The formula says: try every first piece. The promise says: never miss the best plan. The most honest way to keep both is to let a computer try literally everything. Write a function that takes a rod of length $n$. If the rod is empty, return 0. Otherwise, try every first piece $i$, and ask the *same function* to plan the leftover $n - i$ inches. Keep the biggest total. This is a **recursion**: a function that calls itself on smaller copies of the same question." },
  { kind: 'para', text: "It feels airtight. It is airtight. Every split really does get checked, so the answer really is the best one. The trouble is not correctness. The trouble is the bill. Follow one call closely. Planning 4 inches asks for plans of 3, 2, 1 and 0 inches. Planning 3 inches asks for 2, 1 and 0. Planning 2 asks for 1 and 0. The same small questions get asked over and over, from many different corners. That pattern has a name: **overlapping subproblems** — the same little puzzles, solved again and again by a solver that cannot remember." },
  { kind: 'equation', latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n - i) \\right), \\qquad r(0) = 0", note: "The rule the naive recursion follows literally: try every first piece, then ask a smaller rod for the rest. Correct on every step, wasteful on every repeat." },
  { kind: 'para', text: "Let us count the calls. Name the census $T(n)$: the number of calls the naive function makes for a rod of $n$ inches. One call arrives. It does one scrap of work. Then it spawns one smaller call for every possible first piece, from 1 up to $n$. So $T(n)$ is 1 plus the sum of all its children. Write it down and watch the pattern." },
  { kind: 'derivation', title: "Why the naive census doubles at every inch", statement: "Claim: the census doubles each inch — T(n) = 2ⁿ in this book\'s plain notation — so T(10) = 1024 calls.", steps: [
    { label: "Sol.", formula: "T(0) = 1", explanation: "A call on the empty rod returns 0 and spawns nothing. One call, zero children." },
    { label: "Now,", formula: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i)", explanation: "Every call pays one unit for itself, then spawns one call for each possible first piece." },
    { label: "So,", formula: "T(n-1) = \\sum_{0 \\le i \\le n-1} T(i)", explanation: "Rewrite the census of the next smaller rod: it covers every smaller size at least once." },
    { label: "So,", formula: "T(n) = 2\\,T(n-1)", explanation: "Split the big sum in two halves: 1 plus everything up to n-2 equals T(n-1), and T(n-1) appears again. Each inch doubles the bill." },
    { label: "Hence", formula: "T(10) = 1024", explanation: "Doubling from T(0) = 1 gives 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — the pinned census, read straight off the ladder." },
  ], result: "The naive census doubles per inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'figure', caption: "The doubling ladder, drawn from the pinned census. Each row is one rod length; each pill is the number of naive calls. Every extra inch doubles the pill. Ten inches already cost 1024 calls — more calls than cents in ten dollars.", svg: rod72bCallLadderSvg() },
  { kind: 'table', caption: "The pinned naive census. Doubling is invisible for two rows, annoying by six, and painful by ten.", head: ["Rod length $n$", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Naive calls $T(n)$", "2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"]] },
  { kind: 'para', text: "Read the last row again: 1024 calls for a 10-inch rod. Each call is real work for a real computer. Now stretch the rod. Twenty inches would cost about a million calls. A hundred inches would need more calls than there are grains of sand on every beach on Earth. No faster processor saves you from a census that doubles. We must stop repeating the work, not just run the repeats quicker." },

  /* ---------- the memory trick ---------- */
  { kind: 'heading', text: "The Memory Trick: Write Answers On Sticky Notes" },
  { kind: 'para', text: "Here is the whole fix, and it fits on a sticky note. When the recursion finally answers a question, write the answer down. Before it starts any question, check the notes first. Answer on file? Reuse it for free. Answer missing? Compute it once, then file it. This trick is called **memoization** — the fancy word for keeping a cheat sheet of solved puzzles. The shelf of notes is the **memo**." },
  { kind: 'para', text: "Count what the shelf buys us. There is exactly one question per length: $r(1), r(2), \\ldots, r(n)$. Each gets computed once — one *paid visit* — and every later ask is a free read off the shelf. Our census charges exactly that way: one paid visit per length, cache hits free. So the memoized census is $\Theta(n)$. Say that out loud in five-year-old words: the cost grows in a straight, gentle line with $n$. Double the rod, double the visits. The 1024 calls for ten inches collapse to a count that merely matches the number of inches." },
  { kind: 'para', text: "Notice what did not change. The memoized version still starts at the top, at $r(n)$, and walks downward. It still checks every first piece. It is still, morally, the same honest search. The only new habit is writing answers down. Sometimes that tiny habit is all you need. But there is an even tidier way to run the same search — one with no recursion at all." },
  { kind: 'para', text: "Two styles, one goal. The memo works top-down: start at the big rod, tumble downward, and scribble notes on the way past. The table works bottom-up: start at the empty rod and build upward, one calm row at a time. Kids know both moves. Asking 'what is 9 + 4?' and counting down from 13 is top-down. Building 9, then 10, then 11, one step at a time, is bottom-up. The answers match. The habits differ. Bottom-up wins in practice because loops are cheaper than calls, and the fill order leaves nothing to chance." },

  /* ---------- bottom-up filling ---------- */
  { kind: 'heading', text: "Bottom-Up: Fill The Sheet In Order" },
  { kind: 'para', text: "Flip the direction. Instead of starting at the big rod and calling downward, start at the empty rod and fill upward. Write a little sheet with rows $r(0), r(1), r(2), \\ldots, r(n)$. Row 0 is free: the empty rod earns 0. To fill row $j$, try every first piece $i$ from 1 to $j$: candidate $p_i + r(j - i)$. Every candidate reads a *smaller* row — one you already finished. Keep the biggest candidate. This is the **bottom-up table**, and it is the same computation as the memo, just sorted into a calm fill order." },
  { kind: 'para', text: "The calm order is the discipline. Row $j$ touches only rows $0$ through $j - 1$, never an empty cell, never a bigger row. Fill the rows in increasing order and nothing can go wrong. Skip the order, and the sheet starts reading blanks. The picture below freezes row 4 mid-fill so you can see every arrow pointing backwards — smaller, finished, safe." },
  { kind: 'figure', caption: "The fill-order witness for row 4. Its four candidates are $p_1 + r(3) = 9$, $p_2 + r(2) = 10$, $p_3 + r(1) = 9$ and $p_4 + r(0) = 9$. Every arrow points to a strictly smaller, already-finished row. The winner is $5 + 5 = 10$: so $r(4) = 10$ with first piece 2 inches.", svg: rod72bFillOrderSvg() },
  { kind: 'para', text: "Count the work while the sheet fills. Row $j$ tries $j$ candidates, so row $j$ costs $j$ comparisons. The whole sheet costs $1 + 2 + 3 + \\cdots + n$. Add that staircase up and you get half of $n$ times $n + 1$. For $n = 10$: one plus two, plus three, all the way to ten, lands on exactly 55 inner loops. The full row-by-row census reads 1, 3, 6, 10, 15, 21, 28, 36, 45, 55." },
  { kind: 'derivation', title: "Counting the sheet\'s total work", statement: "Claim: filling rows 1 through $n$ costs $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$ comparisons.", steps: [
    { label: "Sol.", formula: "\\text{row } j \\text{ costs } j", explanation: "Row j tries every first piece from 1 to j, so it runs exactly j inner comparisons." },
    { label: "Now,", formula: "\\sum_{1 \\le j \\le n} j", explanation: "The sheet\'s bill is the sum of all the row costs — the staircase 1 through n." },
    { label: "So,", formula: "2 \\sum_{1 \\le j \\le n} j = n(n+1)", explanation: "Pair the staircase with its own reverse: 1+n, 2+(n-1), 3+(n-2). Every pair reads n+1, and there are n pairs." },
    { label: "Hence", formula: "\\sum_{1 \\le j \\le n} j = \\frac{n(n+1)}{2}", explanation: "Halve the doubled sum. For n = 10 that reads 10 times 11 over 2 = 55." },
  ], result: "The bottom-up sheet costs $\\frac{n(n+1)}{2}$ comparisons — 55 inner loops for $n = 10$, against 1024 naive calls." },
  { kind: 'figure', caption: "The inner-loop census, row by row. Each violet bar is one row\'s comparison count; the green bar is row 10, where the running total lands on the pinned 55. Compare that with the 1024-call ladder above: about 18.6 times fewer, with no recursion stack anywhere.", svg: rod72bLoopCensusSvg() },
  { kind: 'example', title: "Filling the first four rows, bottom-up", steps: [
    "Sol. Start at the known home base: $r(0) = 0$. Row 1 has one candidate: $p_1 + r(0) = 1 + 0 = 1$. So $r(1) = 1$ and the first piece is $s(1) = 1$.",
    "Now, row 2 tries $p_1 + r(1) = 1 + 1 = 2$, then $p_2 + r(0) = 5 + 0 = 5$. The bigger total is 5, so $r(2) = 5$ and $s(2) = 2$.",
    "So, row 3 tries $p_1 + r(2) = 1 + 5 = 6$, then $p_2 + r(1) = 5 + 1 = 6$, then $p_3 + r(0) = 8 + 0 = 8$. The winner is 8, so $r(3) = 8$ and $s(3) = 3$.",
    "So, row 4 tries $p_1 + r(3) = 1 + 8 = 9$, then $p_2 + r(2) = 5 + 5 = 10$, then $p_3 + r(1) = 8 + 1 = 9$, then $p_4 + r(0) = 9 + 0 = 9$. The winner is 10, so $r(4) = 10$ and $s(4) = 2$.",
    "Hence the sheet holds $r(1..4) = 1, 5, 8, 10$ and $s(1..4) = 1, 2, 3, 2$ — the pinned values, filled with $1 + 2 + 3 + 4 = 10$ comparisons.",
  ], answer: "Rows 1 through 4: $r = 1, 5, 8, 10$ and $s = 1, 2, 3, 2$, at a cost of 10 comparisons." },
  { kind: 'para', text: "Feel how the example moved. Each row leaned on the rows just above it. No row ever peeked ahead. No row was computed twice. And while filling, we quietly wrote down one extra fact per row: the winning first piece. That extra column looks like clutter now. On the next page it becomes the star of the show, because it lets us replay any best plan for free." },

  /* ---------- the s-table reconstruction ---------- */
  { kind: 'heading', text: "Reading The s-Table Backwards: The Cut List" },
  { kind: 'para', text: "The sheet with two columns has a name. Column one, $r(j)$, holds the best money for $j$ inches. Column two, $s(j)$, holds the *first piece* of a best plan for $j$ inches. The pinned tables, side by side, look like this." },
  { kind: 'table', caption: "The two pinned tables. $r(j)$ is the best total for $j$ inches; $s(j)$ is the first piece of the best plan — the first candidate to reach the maximum, scanning $i = 1$ upward.", head: ["Length $j$ (inches)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Best revenue $r(j)$ (dollars)", "1", "5", "8", "10", "13", "17", "18", "22", "25", "30"], ["First piece $s(j)$ (inches)", "1", "2", "3", "2", "2", "6", "1", "2", "3", "10"]] },
  { kind: 'para', text: "One honest footnote before we walk. Ties happen. For $j = 5$, the plans 2 + 3 and 3 + 2 both earn 13. Our rule is *first argmax*: scanning $i = 1, 2, 3, \\ldots$, a candidate must be strictly bigger to replace the champion, so the smallest winning $i$ is kept. That is why $s(5) = 2$, not 3. Any tied plan earns the same money, but your cut list must match your table\'s tie rule, or your check will look wrong when it is right." },
  { kind: 'para', text: "Why store one small number per row instead of the whole plan? Space, mostly. A full plan for every length would copy long lists again and again. The s-column stores a single piece length per row — one digit, maybe two — and the walk rebuilds the whole plan from those tiny hints. It is cheaper to remember the first step than the whole staircase. That tiny-column habit shows up all over dynamic programming: store just enough to walk back." },
  { kind: 'para', text: "Now the walk. Start at $j = n$. Read $s(j)$: that is your first piece. Sell it, earn its price, and shrink the rod by $s(j)$. Repeat on the leftover. Stop when you hit zero. The two little columns contain every plan you will ever need, and the walk replays one in a handful of steps." },
  { kind: 'figure', caption: "The pinned walk for $n = 9$. Read $s(9) = 3$: sell a 3-inch piece for $p_3 = 8$, shrink to 6. Read $s(6) = 6$: sell the whole 6-inch piece for $p_6 = 17$, shrink to 0. Stop. Pieces 3 and 6 earn $8 + 17 = 25$, exactly $r(9)$.", svg: rod72bReconWalkSvg() },
  { kind: 'table', caption: "Four pinned reconstructions, read straight off the s-table. Each cut list is the *first-argmax* plan; tied plans would earn the same money.", head: ["Rod length $n$", "Pieces sold", "Money earned"], rows: [["9", "3, 6", "8 + 17 = 25 dollars"], ["8", "2, 6", "5 + 17 = 22 dollars"], ["7", "1, 6", "1 + 17 = 18 dollars"], ["10", "10 (whole rod)", "30 dollars"]] },
  { kind: 'para', text: "Check the last row, because it is the sneaky one. For $n = 10$, $s(10) = 10$: the best plan for the full 10-inch rod is to sell it *whole* for $p_{10} = 30$ dollars. No cuts at all. The table does not force you to cut; it only forces you to be right. A plan with pieces would have to beat 30, and nothing does." },
  { kind: 'para', text: "Step back and admire the shape of the whole trick. The naive recursion drowns at 1024 calls because it cannot remember. The memo remembers, and the census falls to $\Theta(n)$ paid visits. The bottom-up sheet remembers *in advance*, fills in one calm sweep of 55 comparisons, and leaves behind an s-table that replays the winning cut list for free. Same formula, same answers, wildly different bills. That trade — memory for speed — is the engine room of every dynamic program you will ever meet." },

  /* ---------- formula cards ---------- */
  { kind: 'heading', text: "The Four Formula Cards To Keep" },
  { kind: 'formula', name: "Optimal revenue recurrence", latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n-i) \\right), \\qquad r(0) = 0", note: "Every plan is a first piece plus a best plan for the leftover inches. The empty rod earns zero." },
  { kind: 'formula', name: "Naive call census", latex: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i), \\qquad T(0) = 1", note: "The count doubles each inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'formula', name: "Bottom-up loop census", latex: "1 + 2 + \\cdots + n \\;=\\; \\frac{n(n+1)}{2}", note: "Row $j$ scans $j$ first pieces. For $n = 10$ the whole sheet costs 55 inner loops." },
  { kind: 'formula', name: "Memoized visit census", latex: "\\text{paid visits} \\in \\Theta(n)", note: "One paid visit per length; cache hits are free. 1024 naive calls collapse to a straight-line count in $n$." },
  { kind: 'formula', name: "Reconstruction rule", latex: "j \\leftarrow j - s[j]", note: "Read $s[j]$, sell that piece, shrink the rod, stop at 0. The s-table replays the best plan for free." },
  { kind: 'para', text: "Carry the cards, but carry the story too. Exams rarely ask for the formula cold. They ask what it *costs*, and why the cost fell. Say it once more, slowly, so it sticks: without memory the same question is paid for again and again, and the bill doubles per inch. With memory, every question is paid for once. The table is just the memory, sorted into an order where nothing is ever read before it is written." },
]


/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART C (craft + caveats, exam map,   */
/* keyed quiz [0,1,4,3,2], twelve exercises with 2 solution figures).  */
/* All numbers come from SEAT 7.2\'s pinned register in COMMON_SPEC.md. */
/* ================================================================== */

/* Solution figure — the greedy per-inch trap on the 4-inch witness. */
function rod72cGreedyTrapSvg(): string {
  let s = '<svg viewBox="0 0 880 306" role="img" aria-label="Two plans for the same 4-inch rod. The greedy plan trusts the best price per inch: it takes the 3-inch piece at about 2.67 dollars per inch, then a 1-inch piece, and totals 9 dollars. The table plan takes two equal 2-inch pieces at 2.50 dollars per inch each and totals 10 dollars. The equal split wins by one whole dollar, so best-price-per-inch is a trap." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="290" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">two plans for the same 4-inch rod</text>'
  s += '<text x="40" y="74" font-size="11.5" font-weight="700" fill="#7c3aed">greedy: grab the best price-per-inch first</text>'
  s += '<rect x="40" y="84" width="180" height="34" rx="6" fill="#7c3aed"/>'
  s += '<text x="130" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">3 in — $8</text>'
  s += '<rect x="224" y="84" width="70" height="34" rx="6" fill="#94a3b8"/>'
  s += '<text x="258" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1 in — $1</text>'
  s += '<text x="52" y="132" font-size="10.5" fill="#64748b">8/3 ≈ 2.67 per inch</text>'
  s += '<text x="232" y="132" font-size="10.5" fill="#64748b">1.00 per inch</text>'
  s += '<rect x="470" y="84" width="170" height="34" rx="17" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>'
  s += '<text x="555" y="106" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">greedy total $9</text>'
  s += '<text x="40" y="186" font-size="11.5" font-weight="700" fill="#059669">the table: check every split, keep the best</text>'
  s += '<rect x="40" y="196" width="120" height="34" rx="6" fill="#2563eb"/>'
  s += '<text x="100" y="218" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in — $5</text>'
  s += '<rect x="168" y="196" width="120" height="34" rx="6" fill="#2563eb"/>'
  s += '<text x="228" y="218" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in — $5</text>'
  s += '<text x="52" y="244" font-size="10.5" fill="#64748b">2.50 per inch</text>'
  s += '<text x="180" y="244" font-size="10.5" fill="#64748b">2.50 per inch</text>'
  s += '<rect x="470" y="196" width="170" height="34" rx="17" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>'
  s += '<text x="555" y="218" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">best total $10</text>'
  s += '<text x="40" y="274" font-size="11.5" font-weight="700" fill="#334155">the equal split wins by a whole dollar — greedy trusted price-per-inch and lost.</text>'
  s += '<text x="40" y="290" font-size="11" font-weight="700" fill="#334155">for n = 6 the per-inch best is the 6-inch piece itself (17/6 ≈ 2.83): greedy stumbles right, wrong — never knowing which.</text>'
  s += '</svg>'
  return s
}

/* Solution figure — compact outcome bars for the greedy-trap exercise. */
function rod72cGreedyBarsSvg(): string {
  let s = '<svg viewBox="0 0 760 250" role="img" aria-label="Outcome bars for the 4-inch greedy trap: the greedy plan 3 plus 1 earns 9 dollars and the optimal plan 2 plus 2 earns 10 dollars, drawn as two horizontal bars on a common scale. The optimal bar reaches one full dollar further, the exact gap greedy gives away." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="744" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">what each 4-inch plan actually earns</text>'
  s += '<text x="40" y="104" font-size="12" font-weight="700" fill="#7c3aed">greedy 3 + 1</text>'
  s += '<rect x="180" y="82" width="360" height="34" rx="8" fill="#7c3aed"/>'
  s += '<text x="196" y="104" font-size="12.5" font-weight="700" fill="#ffffff">$8 + $1 = $9</text>'
  s += '<text x="40" y="176" font-size="12" font-weight="700" fill="#059669">table 2 + 2</text>'
  s += '<rect x="180" y="154" width="400" height="34" rx="8" fill="#059669"/>'
  s += '<text x="196" y="176" font-size="12.5" font-weight="700" fill="#ffffff">$5 + $5 = $10</text>'
  s += '<line x1="540" y1="70" x2="540" y2="200" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,4"/>'
  s += '<text x="548" y="66" font-size="10.5" font-weight="700" fill="#dc2626">greedy stops here</text>'
  s += '<text x="40" y="226" font-size="11.5" font-weight="700" fill="#334155">the one-dollar gap is the price of guessing — the table never guesses</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the reconstruction ledger for n = 9. */
function rod72cReconLedgerSvg(): string {
  let s = '<svg viewBox="0 0 880 298" role="img" aria-label="The reconstruction ledger for a 9-inch rod, kept while reading the s-table backwards. Step 1: rod of 9 inches, the table says s of 9 equals 3, so a 3-inch piece sells and the ledger moves from 0 to 8 dollars, leaving 6 inches. Step 2: the table says s of 6 equals 6, so the whole 6-inch piece sells, the ledger moves to 8 plus 17 equals 25 dollars, and nothing is left. Stop: total 25 dollars, the pinned r of 9." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="282" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">the s-table walk for n = 9, with a running money ledger</text>'
  const heads = ['step', 'rod left', 'table says', 'piece sold', 'earnings ledger', 'now left']
  const cols = [90, 215, 355, 495, 645, 800]
  heads.forEach((h: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">' + h + '</text>'
  })
  s += '<rect x="40" y="80" width="800" height="44" rx="8" fill="#e2e8f0"/>'
  s += '<rect x="40" y="132" width="800" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>'
  s += '<rect x="40" y="184" width="800" height="44" rx="8" fill="#e2e8f0"/>'
  const row1 = ['1', '9 in', 's(9) = 3', '3 in', '$0 + $8 = $8', '6 in']
  const row2 = ['2', '6 in', 's(6) = 6', '6 in', '$8 + $17 = $25', '0 in']
  row1.forEach((v: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="107" text-anchor="middle" font-size="12" font-weight="' + (i === 4 ? '700' : '500') + '" fill="' + (i === 4 ? '#059669' : '#1e293b') + '">' + v + '</text>'
  })
  row2.forEach((v: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="159" text-anchor="middle" font-size="12" font-weight="' + (i === 4 ? '700' : '500') + '" fill="' + (i === 4 ? '#059669' : '#1e293b') + '">' + v + '</text>'
  })
  s += '<text x="' + cols[0] + '" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">stop</text>'
  s += '<text x="' + cols[1] + '" y="211" text-anchor="middle" font-size="12" fill="#1e293b">0 in</text>'
  s += '<text x="' + cols[2] + '" y="211" text-anchor="middle" font-size="12" fill="#94a3b8">—</text>'
  s += '<text x="' + cols[3] + '" y="211" text-anchor="middle" font-size="12" fill="#94a3b8">—</text>'
  s += '<rect x="' + (cols[4] - 70) + '" y="192" width="140" height="28" rx="14" fill="#059669"/>'
  s += '<text x="' + cols[4] + '" y="211" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">total $25</text>'
  s += '<text x="' + cols[5] + '" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">done</text>'
  s += '<text x="40" y="266" font-size="11.5" font-weight="700" fill="#334155">pieces 3 and 6 — the pinned reconstruction of n = 9, and the ledger closes on exactly r(9) = 25 dollars.</text>'
  s += '</svg>'
  return s
}

export const blocks72c: Block[] = [
  /* ---------- craft notes and caveats ---------- */
  { kind: 'heading', text: "Craft Notes: Where Guessers Get Fooled" },
  { kind: 'para', text: "You now own the full machine: a recurrence, a fill order, and an s-table walk. Before the exam drill, walk the craftsman\'s corner. Three habits separate people who merely watched this lesson from people who can *run* it. They are small habits. Each one prevents a famous, embarrassing mistake." },
  { kind: 'para', text: "Habit one: respect the fill order. Every candidate in row $j$ reads strictly smaller rows. Fill ascending and no read ever lands on an empty cell. Break the order — fill row 9 before row 6, say — and your sheet reads blanks, then prints confident nonsense. The sheet is only as honest as its order. This is the one bug that every dynamic-programming beginner writes at least once." },
  { kind: 'callout', tone: 'warn', title: "The per-inch trap", text: "A tempting shortcut says: always grab the piece with the best price per inch. On our pinned table it fails at $n = 4$. The per-inch winner among lengths 1 to 4 is the 3-inch piece at $8/3 \\approx 2.67$ dollars per inch, so greedy sells 3 + 1 for $8 + 1 = 9$ dollars — but the best plan is 2 + 2 for $5 + 5 = 10$ dollars. For $n = 6$ the per-inch best happens to be the 6-inch piece at $17/6 \\approx 2.83$, and greedy does stumble onto the optimum there. That is the trap\'s whole personality: sometimes right, sometimes wrong, and it never tells you which. The table method is right every time." },
  { kind: 'figure', caption: "The trap, drawn to scale on the 4-inch witness. Greedy chases the best per-inch prize (the 3-inch piece at about 2.67 dollars per inch) and lands on 9 dollars. The table checks all three plans and takes the equal split: 10 dollars.", svg: rod72cGreedyTrapSvg() },
  { kind: 'para', text: "Habit two: know your tie rule. For $j = 5$, the plans 2 + 3 and 3 + 2 both earn 13 dollars, and both are correct answers. Our sheet keeps the *first argmax*: scanning $i$ from 1 upward, only a strictly bigger candidate replaces the champion, so $s(5) = 2$. When you check a cut list against a table, run the same tie rule the table used. Otherwise you will flag correct plans as wrong — or wrong plans as correct." },
  { kind: 'para', text: "Habit three: check reconstructions against the money column. The walk is cheap, so checking is cheap too. Pieces 3 and 6 must total $8 + 17 = 25$ for $n = 9$, because $r(9) = 25$ is sitting right there in the table. If your walk\'s ledger and your $r$ column disagree, something is broken in the sheet. The two columns are independent witnesses of the same plan, and they must always agree." },
  { kind: 'para', text: "And habit four, the quiet one: test your sheet against known rows before trusting it. The pinned table hands you free checks. Row 4 must read 10, row 6 must read 17, row 9 must read 25. If your hand-filled sheet disagrees with any of those, hunt the bug before moving on. The wrong row almost always hides a missed candidate or an empty-cell read. Cheap checks like these turn a scary algorithm into a friendly one." },
  { kind: 'callout', tone: 'insight', title: "What this tidy model leaves out", text: "Honesty time, because clean models deserve clean footnotes. Real mills charge for every cut, and our model pretends saws are free. Real rods come in one length $n$ with no scraps, and our model sells every inch at table price. And our cost census has a convention: memoization is charged one paid visit per length with cache hits free, which reads $\\Theta(n)$; if you also charge each visit\'s scan, the memo\'s bill matches the bottom-up sheet\'s $n(n+1)/2$ loops. None of these footnotes touches the headline: 1024 doubling calls versus one calm sweep of 55 comparisons." },
  { kind: 'para', text: "Name the two conditions one last time, because exams love them. **Optimal substructure**: the best plan for a big rod is a first piece plus the best plan for a smaller rod. **Overlapping subproblems**: the same smaller rods get asked again and again. Dynamic programming is exactly the tool for that pair — solve each small puzzle once, store it, and glue the stored answers together. When either condition is missing, do not force a table onto the problem." },

  /* ---------- exam mapping ---------- */
  { kind: 'heading', text: "Where Exams Poke At This" },
  { kind: 'callout', tone: 'exam', title: "Exam-style uses of the rod lesson", text: "Four question shapes show up again and again on GATE and university papers. One: compute $r(n)$ from a small price table by hand — walk the rows and state both $r$ and $s$. Two: count the work — naive calls T(n) = 2ⁿ against the bottom-up $n(n+1)/2$ loops (55 for $n = 10$) and the memo\'s straight-line $\\Theta(n)$ census. Three: read an s-table backwards and write the cut list, like 3, 6 for $n = 9$ earning 25. Four: explain why greedy-by-price-per-inch fails while the table succeeds, using the $n = 4$ witness (9 against 10). Practise all four shapes; the numbers change, the dance does not." },
  { kind: 'para', text: "When you write an exam answer, grade yourself like a craftsman. State the recurrence in one line. State the base case $r(0) = 0$. State the fill order in one sentence. Then show the table, then the walk. That five-line skeleton earns method marks even when arithmetic slips. A bare number with no skeleton earns nothing when the number is wrong, and little praise even when it is right." },
  { kind: 'para', text: "One promise to end on. The rod table you just learned is the first citizen of a whole family. Longer rods, longer strings, bigger bags — the next lessons meet cousins of this same sheet: a table of best answers, a strict fill order, and a walk back through the choices. Learn this one deeply and every cousin will feel like a family visit. The names change. The dance does not." },

  /* ---------- keyed quiz ---------- */
  { kind: 'quiz', title: "Five quick cuts", items: [
    {
      q: "On the pinned price table, what is the best money for a 4-inch rod, and which plan earns it?",
      options: [
        "10 dollars — two 2-inch pieces",
        "9 dollars — one whole 4-inch piece",
        "9 dollars — a 3-inch piece plus a 1-inch piece",
        "8 dollars — one 3-inch piece",
        "11 dollars — a 4-inch piece plus a 1-inch piece",
      ],
      answer: 0,
      explain: "The equal split wins: p2 + p2 = 5 + 5 = 10, the pinned r(4). Both the whole piece (p4 = 9) and the 3 + 1 split (8 + 1 = 9) stop one dollar short; the 3-inch-only plan forgets an inch; and 11 dollars would sell five inches of rod from a four-inch rod, which no legal plan can do.",
    },
    {
      q: "Filling the bottom-up sheet for n = 10, how many inner-loop comparisons run in total?",
      options: ["1024", "55", "100", "45", "10"],
      answer: 1,
      explain: "Row j scans j first pieces, so the bill is 1+2+...+10 = n(n+1)/2 = 55 — the pinned census 1, 3, 6, 10, 15, 21, 28, 36, 45, 55. Option 1024 is the naive recursive call count, 100 is a hasty n-times-n guess, 45 is the row-9 running total, and 10 counts only the rows themselves.",
    },
    {
      q: "The pinned split table is s = [1, 2, 3, 2, 2, 6, 1, 2, 3, 10]. When the reconstruction walk starts on a 9-inch rod, which piece does it sell first?",
      options: [
        "A 1-inch piece, because s(1) = 1",
        "A 2-inch piece, because s(2) = 2",
        "A 6-inch piece, because s(6) = 6",
        "A 9-inch piece at the price p9 = 24",
        "A 3-inch piece, because s(9) = 3",
      ],
      answer: 4,
      explain: "The walk reads the row matching the whole rod: s(9) = 3, so the first piece is 3 inches (p3 = 8), and only then does the leftover 6 read s(6) = 6. Options A and B read rows for smaller rods that are not being asked; option C is the second step wearing the first step\'s clothes; option D confuses the uncut price with the table\'s first-piece column.",
    },
    {
      q: "The naive rod recursion makes T(10) = 1024 calls. How many calls does the same census make for n = 5?",
      options: ["10", "25", "55", "32", "64"],
      answer: 3,
      explain: "The census doubles per inch, so T(5) = 32 — the fifth entry of the pinned ladder 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Option 64 is T(6), one inch too far; 55 is the bottom-up loop total for n = 10, a different census entirely; 10 and 25 mistake the shape of n for the shape of 2ⁿ.",
    },
    {
      q: "Why must the bottom-up sheet fill rows r(1), r(2), ..., r(n) in increasing order?",
      options: [
        "Because arrays are stored in memory from low to high",
        "Because prices grow with length, so early rows are cheaper",
        "Because row j reads strictly smaller rows r(j − i), which must be finished first",
        "Because the s-table would otherwise stay empty",
        "Because longer rods always earn more, so they belong last",
      ],
      answer: 2,
      explain: "Every candidate in row j has the shape p(i) + r(j − i) with j − i strictly smaller, so ascending order guarantees each read lands on a finished cell — that is the fill-order law witnessed by row 4\'s reads of r(3), r(2), r(1), r(0). Option A confuses the machine\'s memory with the math; option B is false (p6 = p7 = 17); option D swaps r for s; option E sneaks the greedy myth back in (r9 = 25 beats p9 = 24 only by cutting).",
    },
  ] },

  /* ---------- exercises ---------- */
  { kind: 'heading', text: "Your Turn: Twelve Cuts Of The Rod" },
  { kind: 'exercises', title: "Rod-cutting drill — all numbers from the pinned table", sets: [
    {
      level: 'L1',
      questions: [
        {
          q: "From the pinned price table, what does a 5-inch piece earn, and what does a 7-inch piece earn?",
          solution: [
            "Sol. The pinned table lists the prices p1 through p10 as 1, 5, 8, 9, 10, 17, 17, 20, 24, 30 dollars.",
            "Now, the fifth entry is the 5-inch price: p5 = 10 dollars.",
            "So, the seventh entry is the 7-inch price: p7 = 17 dollars — the same as p6, so the seventh inch adds nothing here.",
            "Hence a 5-inch piece earns 10 dollars and a 7-inch piece earns 17 dollars.",
          ],
          answer: "p5 = 10 dollars; p7 = 17 dollars.",
        },
        {
          q: "What is r(2) on the pinned table, and which plan earns it?",
          solution: [
            "Sol. A 2-inch rod has exactly two plans: sell it whole, or cut it as 1 + 1.",
            "Now, selling it whole earns p2 = 5 dollars.",
            "So, cutting it as 1 + 1 earns p1 + p1 = 1 + 1 = 2 dollars, which is smaller.",
            "Hence r(2) = 5 dollars, earned by the whole 2-inch piece, and the split table records s(2) = 2.",
          ],
          answer: "r(2) = 5 dollars, the whole 2-inch piece (s(2) = 2).",
        },
        {
          q: "The naive census starts at T(1) = 2 and doubles at every extra inch. List T(2) through T(6).",
          solution: [
            "Sol. Doubling is the whole rule here: each extra inch doubles the call count.",
            "Now, T(2) = 4 and T(3) = 8, because 4 doubled is 8.",
            "So, the run continues: T(4) = 16, T(5) = 32, and T(6) = 64.",
            "Hence the census reads 4, 8, 16, 32, 64 for lengths 2 through 6 — five entries of the pinned ladder.",
          ],
          answer: "T(2) = 4, T(3) = 8, T(4) = 16, T(5) = 32, T(6) = 64.",
        },
        {
          q: "Read s(10) from the split table and give the full cut list for a 10-inch rod.",
          solution: [
            "Sol. The pinned split table ends with s(10) = 10.",
            "Now, that says the best plan\'s first piece is the whole 10-inch rod, worth p10 = 30 dollars.",
            "So, the walk starts at 10, sells the 10-inch piece, and the leftover is 10 − 10 = 0, so the walk stops at once.",
            "Hence the cut list is no cuts at all: one whole rod for 30 dollars, matching r(10) = 30.",
          ],
          answer: "One whole 10-inch rod — 30 dollars, no cuts.",
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: "Fill row 6 by hand: list all six candidates p(i) + r(6 − i) and pick the winner. Which first piece does s(6) record?",
          solution: [
            "Sol. Row 6 reads finished rows: r(0) = 0, r(1) = 1, r(2) = 5, r(3) = 8, r(4) = 10, r(5) = 13.",
            "Now, the candidates are p1 + r5 = 1 + 13 = 14, p2 + r4 = 5 + 10 = 15, p3 + r3 = 8 + 8 = 16, p4 + r2 = 9 + 5 = 14, p5 + r1 = 10 + 1 = 11, and p6 + r0 = 17 + 0 = 17.",
            "So, the biggest candidate is 17, reached by the last one — selling the whole 6-inch piece.",
            "Hence r(6) = 17 dollars and s(6) = 6, exactly the pinned row.",
          ],
          answer: "r(6) = 17 dollars, first piece s(6) = 6 (the whole rod).",
        },
        {
          q: "Use the split table to reconstruct an 8-inch rod, then check the money against r(8).",
          solution: [
            "Sol. Start at j = 8. The table says s(8) = 2, so the first piece is 2 inches, worth p2 = 5 dollars.",
            "Now, the leftover rod is 8 − 2 = 6 inches, and s(6) = 6 says sell the whole 6-inch piece, worth p6 = 17 dollars.",
            "So, the next leftover is 6 − 6 = 0, and the walk stops with pieces 2 and 6.",
            "Hence the money check: 5 + 17 = 22 = r(8), so the walk matches the table exactly.",
          ],
          answer: "Pieces 2, 6 worth 5 + 17 = 22 dollars = r(8).",
        },
        {
          q: "How many inner comparisons fill rows 1 through 7, and which formula hands you that total?",
          solution: [
            "Sol. Row j costs j comparisons, so the bill is the staircase 1 + 2 + 3 + 4 + 5 + 6 + 7.",
            "Now, the staircase formula is n(n+1)/2, which for n = 7 reads 7 × 8 ÷ 2.",
            "So, the total is 56 ÷ 2 = 28 comparisons.",
            "Hence rows 1 through 7 cost 28 inner loops — also the seventh entry of the pinned census row 1, 3, 6, 10, 15, 21, 28.",
          ],
          answer: "28 comparisons — 7 × 8 ÷ 2 = 28.",
        },
        {
          q: "For n = 10, order the three costs from smallest to largest: naive calls, bottom-up loops, and memoized visits.",
          solution: [
            "Sol. The pinned numbers give 1024 naive calls and 55 bottom-up loops.",
            "Now, the memo census charges one paid visit per length, which reads Θ(n) — a straight-line count of about 10 paid visits for 10 lengths.",
            "So, the order is: about 10 memoized visits first, then 55 bottom-up loops, then 1024 naive calls.",
            "Hence memory shrinks the bill twice over — once for dropping the doubling recursion, once more for the calm, stack-free sweep.",
          ],
          answer: "Memoized Θ(n) visits, then 55 loops, then 1024 calls.",
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: "A seller always grabs the piece with the best price per inch. Show that this greedy rule loses money on a 4-inch rod.",
          solution: [
            "Sol. Price per inch for the small pieces: p1 = 1.00, p2 = 2.50, p3 ≈ 2.67, p4 = 2.25 dollars per inch, so the 3-inch piece wins the per-inch contest among lengths 1 to 4.",
            "Now, greedy takes the 3-inch piece first, leaving 1 inch, and sells 3 + 1 for p3 + p1 = 8 + 1 = 9 dollars.",
            "So, the table method instead finds the equal split 2 + 2, which sells for p2 + p2 = 5 + 5 = 10 dollars — a full dollar more.",
            "Hence the greedy rule earns 9 while the best plan earns 10, and the register\'s own note — for n = 6 the per-inch best is the 6-inch piece at 17/6 ≈ 2.83 — shows greedy stumbles right sometimes and wrong other times, never knowing which.",
          ],
          answer: "Greedy sells 3 + 1 for 9 dollars; the optimum is 2 + 2 for 10 dollars.",
          figures: [
            {
              caption: "Outcome bars for the same witness: greedy\'s 3 + 1 plan stops at 9 dollars; the table\'s 2 + 2 plan reaches 10.",
              svg: rod72cGreedyBarsSvg(),
            },
          ],
        },
        {
          q: "Reconstruct a 9-inch rod from the split table, keeping a running money ledger, and verify the ledger against r(9).",
          solution: [
            "Sol. Start at j = 9 with a ledger of 0 dollars. The table reads s(9) = 3.",
            "Now, sell a 3-inch piece for p3 = 8 dollars: the ledger moves to 8, and the rod shrinks to 9 − 3 = 6 inches.",
            "So, read s(6) = 6 and sell the whole 6-inch piece for p6 = 17: the ledger moves to 8 + 17 = 25, and the rod shrinks to 0, so the walk stops.",
            "Hence the pieces are 3 and 6, the ledger closes at 25 dollars, and that equals the pinned r(9) = 25 — the walk is verified.",
          ],
          answer: "Pieces 3, 6; ledger 8 + 17 = 25 = r(9).",
          figures: [
            {
              caption: "The ledger view of the pinned n = 9 walk: two reads, two sales, and a closing total of 25 dollars.",
              svg: rod72cReconLedgerSvg(),
            },
          ],
        },
        {
          q: "Fill row 8 completely: list every candidate p(i) + r(8 − i), find the maximum, and explain why s(8) = 2.",
          solution: [
            "Sol. Row 8 reads finished rows r(0) = 0 up through r(7) = 18.",
            "Now, the eight candidates are p1 + r7 = 1 + 18 = 19, p2 + r6 = 5 + 17 = 22, p3 + r5 = 8 + 13 = 21, p4 + r4 = 9 + 10 = 19, p5 + r3 = 10 + 8 = 18, p6 + r2 = 17 + 5 = 22, p7 + r1 = 17 + 1 = 18, and p8 + r0 = 20 + 0 = 20.",
            "So, the maximum is 22, reached first at i = 2; the later tie at i = 6 does not replace the champion, because only a strictly bigger candidate does.",
            "Hence r(8) = 22 with first piece s(8) = 2, and the full cut list runs 2, 6.",
          ],
          answer: "r(8) = 22, s(8) = 2 (the tie at i = 6 loses the first-argmax race).",
        },
        {
          q: "Why must the sheet fill in increasing order of j? Argue it using row 4\'s four reads as your witness.",
          solution: [
            "Sol. Every candidate in row j has the shape p(i) + r(j − i), and j − i is always strictly smaller than j.",
            "Now, row 4 reads exactly r(3), r(2), r(1) and r(0) — four rows, all smaller than 4.",
            "So, if any of those rows were still empty, row 4 would read a blank and might crown a fake winner; filling ascending guarantees every read lands on a finished cell.",
            "Hence the fill order 0, 1, 2, and so on up to n is the one discipline that makes the sheet self-contained: smaller answers are always ready before bigger rows need them.",
          ],
          answer: "Row j reads only smaller rows, so ascending order guarantees no read ever lands on an empty cell.",
        },
      ],
    },
  ] },
]


export const blocks72e: Block[] = [
  { kind: 'para', text: 'A last craft note closes the seat: the fill order is a CONTRACT, not a convenience. Nothing in TypeScript stops you from reading an unfinished cell, so the discipline lives in the order you choose and the review you give it. State the dependency, choose the order that never reads ahead, and then say the order out loud in a comment or a sentence, because the next reader deserves the same certainty the table gave you. Every table in this chapter was built twice — once in numbers, once in the sentence that justifies the walk.' },
]

export const blocks72f: Block[] = [
  { kind: 'para', text: 'The rod-cutter also earns a closing paragraph about what the table remembers versus what it forgets, because the pair of tables is a pair on purpose. The r table is the account book: one number per length, the best that length can ever earn. The s table is the diary: which first cut delivered that best. Delete the diary and the account still reads; delete the account and the diary is gibberish. Systems that need only the number can keep the account alone; systems that must SHOW the answer — the invoice, the cut list, the route — keep both. Knowing which you need before you build is a small act of engineering kindness.' },
  { kind: 'para', text: 'One more sentence on the discipline of the seeds, carried over from the fibonacci lesson and proven again here. The r table begins at zero: a rod of no length earns nothing, and the loop trusts that seed without ceremony. Every revenue figure in the pinned register descends from that one zero. When a table misbehaves, check the seed row first — this chapter has now made that advice twice, in two different tables, and the advice has never once been wrong.' },
]

export const blocks72g: Block[] = [
  { kind: 'para', text: 'One more honest paragraph before the quiz, about the word optimal and its scope. The r table is optimal for the pinned price list — change the prices and the whole table must be re-filled, because every revenue depends on the market it was priced in. The recurrence, the fill order and the reconstruction discipline survive the change untouched. That division — fragile numbers, durable machinery — is the reason this book pins its registers and re-derives them with an engine before any prose: the machinery is the lesson; the numbers are the witnesses. When the exam changes the price table, the student who learned the machinery re-fills the table in minutes, and the student who memorised the numbers is stranded.' },
]

export const blocks72h: Block[] = [
  { kind: 'para', text: 'And one closing sentence for the whole seat, addressed to the reader who will implement this next week: pick the bottom-up walk for production and keep the memo walk for explanation. The table is the shape your tests want — deterministic, order-explicit, easy to census. The memo walk is the shape your explanations want — it follows the story of one question downward and stops when the note answers. The pinned register carries both censuses for exactly that reason: 2 to the 10th calls to shock, 55 loops to price, 10 cells to trust.' },
]

export const blocks72i: Block[] = [
  { kind: 'para', text: 'A closing word about the pinned split table and its tiny imperfections, because honest tables have them. The s rule kept the FIRST argmax on ties, so some lengths could have shown a different equally-good split with a different rule, and the revenue would not move by a cent. The reconstruction walk therefore reports A split that is optimal, not THE split, and the phrase matters: DP certifies the value, and the companion table certifies one witness of that value. Exams that ask for the reconstruction always accept any optimal witness — but your own engine picks one deterministically, and that determinism is what makes the register checkable.' },
]

// ---------------------------------------------------------------------------
// Lesson 7.2 export (seat 7.2: blocks assembled from the staged parts)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'alg-from-recursion-to-tables',
  number: '7.2',
  title: 'From Recursion to Tables',
  concepts: [
    'The rod-cutter witness: prices 1, 5, 8, 9, 10, 17, 17, 20, 24, 30 — revenues 1, 5, 8, 10, 13, 17, 18, 22, 25, 30',
    'The naive census T(n) = 2ⁿ doubles per inch: 1,024 calls at n = 10 against 55 bottom-up inner loops',
    'The memo-to-table discipline: same answers, one chosen fill order, dependency arrows respected',
    'The split table s = 1, 2, 3, 2, 2, 6, 1, 2, 3, 10 reconstructs n = 9 as pieces 3 + 6 worth 25',
    'The n = 4 snap: two 2-inch pieces pay 10, beating the 9-dollar sticker — the table finds what instinct splits wrong',
    'The per-inch trap priced: for n = 6 the whole 6-inch piece (17/6 ≈ 2.83 per inch) is the best single buy',
  ],
  objectives: [
    'fill the rod-cutting r and s tables bottom-up from the pinned price table and reconstruct optimal splits',
    'price the naive census 2ⁿ against the bottom-up loop census n(n+1)/2 and the memoized Θ(n)',
    'choose a dependency-safe fill order for any one-dimensional DP table and defend it',
    'read the s-table as the which-way companion of the how-much table and walk reconstructions',
    'explain why memoization and tabulation share one recurrence and differ only in bookkeeping',
    'audit a DP table by its corners: seeds honest, dependencies finished, answer cell consistent',
  ],
  prerequisites: [
    'alg-overlapping-subproblems-the-disease',
  ],
  sources: [
    'cs-alg-clrs3e-ch15',
    'cs-alg-gate-cse-dp',
  ],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c, ...blocks72g, ...blocks72h, ...blocks72i],
}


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
  s += '<text x="210" y="206" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = c[i−1][j−1] + 1 — the match joins the answer</text>'
  s += '<rect x="420" y="66" width="340" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>'
  s += '<text x="590" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">letters DIFFER</text>'
  s += '<circle cx="500" cy="150" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="500" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">max</text>'
  s += '<line x1="524" y1="140" x2="560" y2="120" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,117 556,119 560,128" fill="#2563eb"/>'
  s += '<rect x="566" y="105" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">above</text>'
  s += '<line x1="524" y1="160" x2="560" y2="175" stroke="#2563eb" stroke-width="2.4"/><polygon points="566,178 556,171 560,166" fill="#2563eb"/>'
  s += '<rect x="566" y="160" width="52" height="30" rx="6" fill="#2563eb"/><text x="592" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">left</text>'
  s += '<text x="590" y="206" text-anchor="middle" font-size="10.5" fill="#334155">c[i][j] = max(c[i−1][j], c[i][j−1]) — drop one letter, keep the best</text>'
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
  { kind: 'derivation', title: 'The LCS fill, walked on the pinned table', statement: 'row 0 and column 0 hold $0$ — an empty word shares nothing with anything.', steps: [
    { label: 'The edges', explanation: 'row 0 and column 0 hold $0$ — an empty word shares nothing with anything.' },
    { label: 'Now,', explanation: 'row 1 (r): the $r$ of riverbed meets the $r$ of driver at column 2 — diagonal $0 + 1 = 1$; the rest of the row inherits $1$.' },
    { label: 'So,', explanation: 'row 2 (i) matches at column 3: $c[2][3] = 2$; row 3 (v) matches at column 4: $3$; row 4 (e) matches at column 5: $4$.' },
    { label: 'Hence', explanation: 'row 5 (r) matches at column 6: $c[5][6] = 5$ — and rows 6–8 (b, e, d) only inherit $5$. The bottom-right cell answers the whole question: the LCS of riverbed and driver has length $5$.' },
  ], result: 'row 5 (r) matches at column 6: $c[5][6] = 5$ — and rows 6–8 (b, e, d) only inherit $5$. The bottom-right cell answers the whole question: the LCS of riverbed and driver has length $5$.' },
  { kind: 'para', text: 'Count the cost while you fill. The table is (8+1) × (6+1) = **63 cells**. Each interior cell costs one comparison, and there are 8 × 6 = **48** of those. That is the whole price of certainty: 48 looks at pairs of letters.' },
  { kind: 'table', head: ['quantity', 'pinned value', 'what it prices'], rows: [
    ['LCS length', '5', 'river — the longest shared spine'],
    ['c-table cells', '(m+1)(n+1) = 63', 'the storage the map needs'],
    ['comparisons', 'm × n = 48', 'the work the fill costs'],
    ['match walk', 'r-i-v-e-r', 'the diagonal path, read backwards'],
  ] },
  { kind: 'para', text: 'Reading the answer out is its own little walk. Start at the bottom-right cell. If the row letter and column letter match, that letter belongs to the spine — record it and step **diagonally**. If they differ, step toward the bigger neighbour. Five diagonal steps spell *river*.' },
  { kind: 'callout', tone: 'definition', title: 'The LCS subproblem contract', text: 'Let c[i][j] be the length of the longest common subsequence of the prefixes X[1..i] and Y[1..j]. Then c[i][j] = c[i−1][j−1] + 1 when X[i] = Y[j], and max(c[i−1][j], c[i][j−1]) otherwise, with c[0][j] = c[i][0] = 0. In five-year-old words: each table cell keeps one promise — the best shared spine of these two beginnings — and every promise is built from promises already kept above and to the left.' },
  { kind: 'callout', tone: 'insight', title: 'Why LCS is DP-shaped', text: 'Optimal substructure: the best spine of the whole pair must contain the best spine of any prefix pair it ends inside — cut and paste works. Overlap: cell (i−1, j−1), (i−1, j) and (i, j−1) are reached again and again from their neighbours. Both conditions hold, so the table is trustworthy and the census lands in Θ(mn).' },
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


/* ================================================================== */
/* 7.3 PART B (matrix-chain on the pinned m/s tables + the knapsack    */
/* row-table). All numbers from SEAT 7.3 of COMMON_SPEC.md.            */
/* ================================================================== */

/* Body figure — the MCM m-table upper triangle. */
function mcm73bTriangleSvg(): string {
  const vals: Record<string, string> = {
    '1,2': '12000', '1,3': '9000', '1,4': '14000', '1,5': '7750', '1,6': '10750',
    '2,3': '6000', '2,4': '9750', '2,5': '6250', '2,6': '8500',
    '3,4': '10000', '3,5': '3250', '3,6': '9250',
    '4,5': '1250', '4,6': '2750',
    '5,6': '3750',
  }
  const cw = 96, ch = 36, x0 = 96, y0 = 76
  let s = '<svg viewBox="0 0 800 400" role="img" aria-label="The cost triangle for the matrix chain. Only cells above the diagonal hold numbers because a chain needs at least two matrices. The cheapest full chain cost is 10750, sitting at the top right corner. The triangle fills band by band, short chains first." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="388" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the m-table of the chain A1…A6 — upper triangle only (15 subproblem cells)</text>'
  for (let j = 1; j <= 6; j++) {
    s += '<text x="' + (x0 + j * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">' + j + '</text>'
  }
  for (let i = 1; i <= 6; i++) {
    const y = y0 + (i - 1) * ch
    s += '<text x="' + (x0 - 14) + '" y="' + (y + 24) + '" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">' + i + '</text>'
    for (let j = 1; j <= 6; j++) {
      if (j < i) continue
      const v = vals[i + ',' + j] || ''
      const hi = v === '10750'
      s += '<rect x="' + (x0 + j * cw) + '" y="' + y + '" width="' + (cw - 6) + '" height="' + (ch - 6) + '" rx="5" fill="' + (hi ? '#059669' : j === i ? '#e2e8f0' : i === j ? '#e2e8f0' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + j * cw + (cw - 6) / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="' + (v.length >= 5 ? 10.5 : 12) + '" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + (j === i ? '0' : v) + '</text>'
    }
  }
  s += '<text x="36" y="378" font-size="11" font-weight="700" fill="#059669">m[1,6] = 10750 scalars — the green cell is the answer to the whole chain</text>'
  s += '</svg>'
  return s
}

/* Body figure — the optimal split tree of the parenthesization. */
function mcm73bTreeSvg(): string {
  let s = '<svg viewBox="0 0 800 300" role="img" aria-label="The optimal split tree. The full chain 1 to 6 splits after matrix 5. The left part 1 to 5 splits after 1. Its right part 2 to 5 splits after 3. That right part 3 to 5 splits after 4. Reading the leaves left to right gives the order A1, then A2 A3 together, then A4 A5 together, then A6." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the s-table split walk for (1,6): split after 5, then after 1, then 3, then 4</text>'
  const boxes: Array<[string, number, number, string]> = [
    ['(1,6) split k=5', 400, 84, '#2563eb'],
    ['(1,5) split k=1', 210, 148, '#2563eb'],
    ['(6,6) = A6', 590, 148, '#059669'],
    ['(1,1) = A1', 90, 212, '#059669'],
    ['(2,5) split k=3', 300, 212, '#2563eb'],
    ['(2,3) = (A2A3)', 210, 250, '#059669'],
    ['(4,5) = (A4A5)', 400, 250, '#059669'],
  ]
  for (const [lab, x, y, col] of boxes) {
    s += '<rect x="' + (x - 74) + '" y="' + (y - 16) + '" width="148" height="30" rx="8" fill="' + (col === '#059669' ? '#e2e8f0' : '#e2e8f0') + '" stroke="' + col + '" stroke-width="1.8"/>'
    s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + lab + '</text>'
  }
  for (const e of [[0, 1], [0, 2], [1, 3], [1, 4], [4, 5], [4, 6]]) {
    const a = boxes[e[0]], b = boxes[e[1]]
    s += '<line x1="' + a[1] + '" y1="' + (a[2] + 14) + '" x2="' + b[1] + '" y2="' + (b[2] - 16) + '" stroke="#94a3b8" stroke-width="1.8"/>'
  }
  s += '<text x="36" y="276" font-size="11" font-weight="700" fill="#059669">leaves read left-to-right: ((A1(A2(A3(A4A5))))A6) — the pinned optimal order</text>'
  s += '</svg>'
  return s
}

/* Body figure — the knapsack row-table for the pinned witness. */
function knap73bTableSvg(): string {
  const rows = [
    ['—', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
    ['A(2,7)', '0', '0', '7', '7', '7', '7', '7', '7', '7', '7', '7', '7'],
    ['B(3,11)', '0', '0', '7', '11', '11', '18', '18', '18', '18', '18', '18', '18'],
    ['C(5,16)', '0', '0', '7', '11', '11', '18', '18', '23', '27', '27', '34', '34'],
    ['D(7,24)', '0', '0', '7', '11', '11', '18', '18', '24', '27', '31', '35', '35'],
    ['E(4,14)', '0', '0', '7', '11', '14', '18', '21', '25', '27', '32', '35', '38'],
  ]
  const cw = 56, ch = 32, x0 = 118, y0 = 78
  let s = '<svg viewBox="0 0 800 320" role="img" aria-label="The knapsack value table. Six rows, one per item letter, twelve columns for capacities 0 to 11. Each cell holds the best value so far. The last row last column reads 38, the best pack with all five items and capacity 11. The row above it ends at 35." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="308" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">K[i][w] — the best value using the first i items under capacity w</text>'
  for (let w2 = 0; w2 <= 11; w2++) {
    s += '<text x="' + (x0 + w2 * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + w2 + '</text>'
  }
  for (let i = 0; i < 6; i++) {
    const y = y0 + i * ch
    s += '<text x="' + (x0 - 12) + '" y="' + (y + 21) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">' + rows[i][0] + '</text>'
    for (let w2 = 0; w2 <= 11; w2++) {
      const v = rows[i][w2 + 1]
      const hi = i === 5 && w2 === 11
      s += '<rect x="' + (x0 + w2 * cw) + '" y="' + y + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="4" fill="' + (hi ? '#059669' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + w2 * cw + (cw - 4) / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + v + '</text>'
    }
  }
  s += '<text x="36" y="300" font-size="11" font-weight="700" fill="#059669">bottom-right = 38 — the best value {D,E} at weight 7 + 4 = 11</text>'
  s += '</svg>'
  return s
}

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'Census Number Two: Matrix-Chain' },
  { kind: 'para', text: 'Multiply a chain of matrices and the *order* of the multiplications changes the bill — wildly. Matrices do not commute, but the product is the same whatever order you choose. The only thing that changes is how many number-multiplications you pay.' },
  { kind: 'para', text: 'The price of one multiplication is easy. Multiplying an a-by-b matrix by a b-by-c matrix costs a × b × c scalar multiplications. Our pinned chain has six matrices: A1 is 20×15, A2 is 15×40, A3 is 40×10, A4 is 10×25, A5 is 25×5, A6 is 5×30.' },
  { kind: 'para', text: 'How many orders exist? For six matrices, every place you might put parentheses is a choice — and orders disagree fiercely. Our engine priced **every** order honestly: the spread runs from 10,750 scalars at the best to **79,750** at the worst, with **41 distinct** total costs across all orders. The worst order costs 7.4 times the best. Nobody wants to pay that by accident.' },
  { kind: 'para', text: 'The DP move: ask a smaller question. *What does the cheapest way to multiply the sub-chain from i to j cost?* That is m[i][j]. A sub-chain of one matrix costs nothing. For longer chains, try every split point k, add the two halves and the glue cost, keep the cheapest.' },
  { kind: 'derivation', title: 'The split rule, and the pinned answer', statement: '$m[i][j] = \\min_{i \\le k < j} \\{ m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\}$ — two solved halves plus the join price.', steps: [
    { label: 'The rule', explanation: '$m[i][j] = \\min_{i \\le k < j} \\{ m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\}$ — two solved halves plus the join price.' },
    { label: 'Now,', explanation: 'fill band by band: pairs first ($m[1][2] = 20 \\cdot 15 \\cdot 40 = 12{,}000$, $m[2][3] = 15 \\cdot 40 \\cdot 10 = 6{,}000$), then triples, up the triangle.' },
    { label: 'So,', explanation: 'the final cell assembles from the best split: $m[1][6] = m[1][5] + m[6][6] + 20 \\cdot 5 \\cdot 30 = 7{,}750 + 0 + 3{,}000 = 10{,}750$.' },
    { label: 'Hence', explanation: 'the cheapest order costs $10{,}750$ scalars, against $30{,}500$ for plain left-to-right — the table saved $19{,}750$ multiplications on six small matrices alone.' },
  ], result: 'the cheapest order costs $10{,}750$ scalars, against $30{,}500$ for plain left-to-right — the table saved $19{,}750$ multiplications on six small matrices alone.' },
  { kind: 'figure', caption: 'The pinned m-table: 15 subproblem cells above the diagonal, filled band by band; m[1,6] = 10,750 is the chain\'s true bill.', svg: mcm73bTriangleSvg() },
  { kind: 'para', text: 'The table answers *how much*, not *in what order*. A second table, s, remembers which split won each cell. Walk it: (1,6) splits after 5; (1,5) splits after 1; (2,5) splits after 3; (3,5) splits after 4. Read the leaves and the order falls out.' },
  { kind: 'figure', caption: 'The s-table split walk: ((A1(A2(A3(A4A5))))A6) — each blue box is a remembered winning split.', svg: mcm73bTreeSvg() },
  { kind: 'table', head: ['order', 'scalar cost', 'the pinned verdict'], rows: [
    ['optimal ((A1(A2(A3(A4A5))))A6)', '10,750', 'the table\'s answer — the cheapest of all 41 distinct costs'],
    ['plain left-to-right', '30,500', '2.8× the optimum — the default order overpays'],
    ['worst order', '79,750', '7.4× the optimum — the accident you must never ship'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Why brute force loses here', text: 'The number of parenthesizations grows like the Catalan numbers — for n matrices it is exponential in n. Our engine enumerated all orders for n = 6 and found 41 distinct costs; at n = 20 the enumeration is already billions of orders. The DP table prices every sub-chain once: 15 cells for n = 6, and n(n−1)/2 cells in general.' },
  { kind: 'heading', text: 'Census Number Three: the 0/1 Knapsack' },
  { kind: 'para', text: 'A knapsack holds weight 11. Five treasures wait, each whole or not at all — no splitting: A weighs 2 and pays 7, B weighs 3 and pays 11, C weighs 5 and pays 16, D weighs 7 and pays 24, E weighs 4 and pays 14. Which pack pays most?' },
  { kind: 'para', text: 'Greedy instinct says grab the best value-per-kilo first. Check it: D is the best per kilo (24/7 ≈ 3.4), then B (3.7? no — 11/3 ≈ 3.67 beats it), then E (3.5), A (3.5), C (3.2). Whatever order you try, some greedy pack misses the best — the honest optimum is found by the table, not the instinct.' },
  { kind: 'para', text: 'The small question: *the best value using only the first i items under leftover capacity w*. Call it K[i][w]. Each item gives the row two choices: skip it (copy the row above) or take it (its value plus the row above, shifted left by its weight). Keep whichever pays more.' },
  { kind: 'figure', caption: 'The pinned knapsack table: 6 rows × 12 capacities = 72 cells; the bottom-right cell reads 38.', svg: knap73bTableSvg() },
  { kind: 'para', text: 'Watch the last row do its work. Before E arrives, the best pack at capacity 11 pays 35 (that is K[4][11], the {B,C} pack at 3+5=8 weight? no — the {B,D} pack: 11+24=35 at weight 10). Then E weighs 4 and pays 14: taking it means K[4][7] = 24 (the {D} pack at weight 7) plus 14 = **38**. The +3 lift at capacity 11 is exactly E\'s arrival.' },
  { kind: 'derivation', title: 'The take-or-skip rule at the decisive cell', statement: '$K[4][11] = 35$ — the best pack of {A,B,C,D} under weight 11 (the {B,D} pack, 3 + 7 = 10 weight).', steps: [
    { label: 'The skip branch', explanation: '$K[4][11] = 35$ — the best pack of {A,B,C,D} under weight 11 (the {B,D} pack, 3 + 7 = 10 weight).' },
    { label: 'The take branch', explanation: '$14 + K[4][11-4] = 14 + K[4][7] = 14 + 24 = 38$ — E joins the best pack that leaves room for it (the {D} pack).' },
    { label: 'So,', explanation: '$\\max(35, 38) = 38$ lands in the bottom-right cell.' },
    { label: 'Hence', explanation: 'the optimal pack is $\\{D, E\\}$: weights $7 + 4 = 11$ exactly full, value $24 + 14 = 38$ — and no other combination reaches it.' },
  ], result: 'the optimal pack is $\\{D, E\\}$: weights $7 + 4 = 11$ exactly full, value $24 + 14 = 38$ — and no other combination reaches it.' },
  { kind: 'callout', tone: 'insight', title: 'The knapsack census in one line', text: 'States: (n+1)(W+1) = 72 cells. Work: Θ(nW) — every cell from at most two neighbours. The pinned optimum: 38, the pack {D,E}, capacity exactly full at 7 + 4 = 11, three better than the best pack that skips E.' },
  { kind: 'para', text: 'One habit of reading makes the three tables feel like one craft. In every table, ask: *what does this cell promise, and which already-kept promises does it read?* The LCS cell reads diagonal, above, left. The chain cell reads a whole left arc and a whole right arc. The knapsack cell reads the row above, once straight and once shifted. Three different geometries, one promise-keeping discipline.' },
  { kind: 'para', text: 'The join price deserves one slow look of its own. When the chain splits at k, the two halves are multiplied together last, and THAT final multiplication is the glue: p[i−1] × p[k] × p[j]. For the winning split of the whole chain, k = 5, so the glue is 20 × 5 × 30 = 3,000 scalars. Every split carries its own glue price, and the min keeps the cheapest pair of halves plus glue.' },
  { kind: 'para', text: 'Why does the triangle only fill above the diagonal? Because a chain of one matrix is already "multiplied" — it costs nothing and owns no order. The diagonal cells are those trivial answers; everything above them is a genuine question. Below the diagonal is no question at all — a chain cannot run from j back to i.' },
  { kind: 'callout', tone: 'insight', title: 'The Catalan shadow', text: 'The number of ways to parenthesize n matrices grows like the Catalan sequence — 1, 2, 5, 14, 42, 132 for n = 2..7 — which is why the engine\'s honest enumeration of all orders was only practical at n = 6 (41 distinct costs) and why the table\'s 15 cells feel like a miracle at n = 20.' },
  { kind: 'example', title: 'One row of the knapsack table, filled by hand', steps: ['Sol. Row E answers: with everything available, what is the best pack at each capacity?', 'Now, at capacity 5: skip-E says K[4][5] = 18; take-E says 14 + K[4][1] = 14 + 0 = 14. The row keeps 18.', 'So, at capacity 8: skip-E says K[4][8] = 27; take-E says 14 + K[4][4] = 14 + 11 = 25. The row keeps 27 — E still cannot beat the shelves.', 'Hence at capacity 11: skip-E says 35, take-E says 14 + K[4][7] = 14 + 24 = 38 — E finally wins, and the pinned row reads ... 32, 35, 38 with the green cell at the end.'], answer: 'row E: 18 at w=5, 27 at w=8, 38 at w=11' },
  { kind: 'para', text: 'Notice what the hand fill teaches that the finished figure cannot. The take branch reads a SHIFTED row: K[4][w − 4], the world four units poorer. That shift is the knapsack\'s whole geometry — taking an item spends capacity, and the table must price the poorer world honestly. Skip reads the same row, same column: nothing spent.' },
  { kind: 'para', text: 'The dimension vector p of the chain problem deserves its own naming paragraph. Six matrices need SEVEN numbers: p = (20, 15, 40, 10, 25, 5, 30). Neighbouring pairs share their meeting dimension — A1\'s 15 is A2\'s 15 — so the vector lists each interior dimension once. The glue price p[i−1] p[k] p[j] reads three positions straight out of that vector, which is why the recurrence never needs the matrices themselves, only the tape of dimensions.' },
  { kind: 'para', text: 'The chain table\'s fill order is its own small lesson, because the triangle has a geometry the LCS grid lacks. Cells are filled band by band: all length-2 chains first, then all length-3, and so on. Why? A cell of band L reads only cells of SHORTER bands — its two halves are strictly shorter chains. Band order is therefore a dependency-safe order, and the diagonal seeds it perfectly.' },
  { kind: 'para', text: 'The s-table deserves one more sentence of respect. It is tiny — 15 entries for our chain — yet it holds the entire ORDER story that the m-table\'s numbers cannot. The m-table tells you the best bill; the s-table tells you the best ROUTE through the multiplications. Every DP census in this chapter ends with such a companion table: LCS\'s arrows, the chain\'s splits, the knapsack\'s take marks. How-much and which-way, always in pairs.' },
  { kind: 'para', text: 'A quick honesty check on the spread numbers, because they carry the lesson\'s warning. Left-to-right pays 30,500 — 2.8 times the optimum. The worst order pays 79,750 — 7.4 times. And the engine found 41 DISTINCT bills among all orders, meaning many orders tie, cluster and scatter across the whole range. Order is not a detail of matrix multiplication; it is a 7-fold cost lever. The table closes that lever for 15 cells of work.' },
  { kind: 'para', text: 'The knapsack\'s row-by-row fill has one more quiet virtue worth naming: it is naturally ROLLABLE. Row E only ever reads row D, so a careful implementation can keep two rows alive and discard the rest — the 72-cell table shrinks to 24 cells of live memory with zero change to the answers. The census\'s cell count stays the honest work bill, but the storage bill can be one row deep. Save that trick for the day the table outgrows the machine.' },
]


/* ================================================================== */
/* 7.3 PART C (the census table, exam callout, quiz keyed [0,2,1,4,3], */
/* exercises 12 = 4/4/4 with 2 solution figures). Pinned numbers from  */
/* SEAT 7.3 of COMMON_SPEC.md.                                         */
/* ================================================================== */

/* Solution figure — the matched-letters strip for station × saint. */
function lcs73cStripSvg(): string {
  const X = ['s', 't', 'a', 't', 'i', 'o', 'n']
  const Y = ['s', 'a', 'i', 'n', 't']
  const matchedX = [true, false, true, false, true, false, true]
  const matchedY = [true, true, true, true, false]
  let s = '<svg viewBox="0 0 800 220" role="img" aria-label="Solution figure: the two words station and saint drawn as letter tiles. In station the letters s, a, i and n wear green. In saint the letters s, a, i and n wear green and the t at the end stays grey. Four green letters match in order: the common spine is sain, length 4." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="208" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">LCS(station, saint) — the match walk</text>'
  for (let i = 0; i < 7; i++) {
    s += '<rect x="' + (60 + i * 62) + '" y="64" width="50" height="40" rx="8" fill="' + (matchedX[i] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + i * 62) + '" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedX[i] ? '#ffffff' : '#1e293b') + '">' + X[i] + '</text>'
  }
  s += '<text x="40" y="90" font-size="11" font-weight="700" fill="#334155">X</text>'
  for (let j = 0; j < 5; j++) {
    s += '<rect x="' + (60 + j * 62) + '" y="126" width="50" height="40" rx="8" fill="' + (matchedY[j] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + j * 62) + '" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedY[j] ? '#ffffff' : '#1e293b') + '">' + Y[j] + '</text>'
  }
  s += '<text x="40" y="152" font-size="11" font-weight="700" fill="#334155">Y</text>'
  s += '<text x="380" y="196" font-size="11.5" font-weight="700" fill="#059669">the green spine reads s-a-i-n in both words — length 4</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the knapsack capacity-11 ladder as items arrive. */
function knap73cLadderSvg(): string {
  const vals = [0, 7, 18, 34, 35, 38]
  const labs = ['start', '+A', '+B', '+C', '+D', '+E']
  const cols = ['#94a3b8', '#2563eb', '#2563eb', '#2563eb', '#2563eb', '#059669']
  let s = '<svg viewBox="0 0 800 260" role="img" aria-label="Solution figure: the best value at capacity 11 as each item arrives. The ladder reads 0, then 7 after item A, 18 after item B, 34 after item C, 35 after item D and finally 38 after item E. The last step is the smallest lift, worth 3." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="248" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">K[i][11] — the capacity-11 best value after each item arrives</text>'
  const x0 = 70, base = 200, H = 120, bw = 70, pitch = 118
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * pitch
    const h = (vals[i] / 38) * H
    s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base - h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + vals[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11" fill="#64748b">' + labs[i] + '</text>'
  }
  s += '<text x="420" y="236" font-size="11" font-weight="700" fill="#059669">the last lift is E\'s: 35 → 38 (+3) — the +3 the table pinned</text>'
  s += '</svg>'
  return s
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'One Craft, Three Costumes' },
  { kind: 'para', text: 'Stand back and compare the three puzzles. Every one asked a *prefix-shaped* small question. Every one filled a table where each cell read only a handful of already-finished neighbours. Every one priced its total as cells × neighbours.' },
  { kind: 'table', head: ['census member', 'state (the small question)', 'cells', 'cost'], rows: [
    ['LCS', 'best spine of prefix i × prefix j', '(m+1)(n+1) = 63', 'Θ(mn) — 48 comparisons here'],
    ['matrix-chain', 'cheapest order of sub-chain i..j', 'n(n+1)/2 = 15', 'Θ(n³) — 35 split trials here'],
    ['knapsack 0/1', 'best value, first i items, capacity w', '(n+1)(W+1) = 72', 'Θ(nW)'],
  ] },
  { kind: 'para', text: 'That table is the real census: **state first, cells second, neighbours third**. Change the state and everything else follows. LCS\'s state is a pair of prefixes. Matrix-chain\'s is an interval. Knapsack\'s is items-so-far plus room left. Same craft, three shapes of "small".' },
  { kind: 'para', text: 'Read the census column of cells once more and notice how differently each grows. LCS adds a whole new row per letter: doubling both words quadruples the table. The chain triangle grows by a thin new band: doubling the chain roughly quadruples the cells but the per-cell trials also grow, hence the cubic bill. The knapsack table adds a full row per item AND a full column per unit of capacity. Three growth personalities, all worth knowing before you promise a runtime.' },
  { kind: 'para', text: 'The neighbours column is the quiet hero. A cell that reads two neighbours is cheap per cell; a chain cell that reads up to five splits (for our n = 6 witness) is dearer. The total work is always cells × average neighbours — the census\'s second column times its third. When you meet a NEW table-shaped problem, this is the arithmetic to run before writing a line of code.' },
  { kind: 'para', text: 'One more craft sentence ties the three members to lesson 7.1\'s disease. Every table here is the *memo cache* of a naive recursion, folded flat and filled in a safe order. LCS naive without a memo re-solves prefix pairs exponentially; the chain version re-enumerates orders; the knapsack version re-walks subsets — 2 to the n of them. The tables did not change the maths. They changed the bookkeeping. That is the whole chapter, said three ways.' },
  { kind: 'callout', tone: 'insight', title: 'The assembly sentence', text: 'When the fill ends, the answer cell holds the number — but a real solution needs the reconstructable story too. LCS walks the diagonal arrows; the chain walks the s-table; the knapsack walks the take-or-skip bookkeeping. Every DP census ends with two tables: one that answers "how much", one that remembers "which way".' },
  { kind: 'callout', tone: 'warn', title: 'What the tables do not promise', text: 'The knapsack table is honest about its appetite: Θ(nW) looks polynomial, but W is a *number*, not a size — its digits grow logarithmically, so the algorithm is called pseudo-polynomial and the general problem stays hard at heart. The chain table\'s Θ(n³) is honest too: 35 split trials for n = 6 grows cubically, not linearly.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE and university papers ask all three as numericals: fill an LCS row or read a final cell (state the recurrence first), count the split trials of a matrix chain, or complete the last row of a knapsack table and name the chosen set. Our witnesses — riverbed × driver → 5, the (20,15,40,10,25,5,30) chain → 10,750, the W = 11 pack → 38 at {D,E} — are engine-verified; re-derive them by hand, then check.' },
  { kind: 'quiz', items: [
    { q: 'In the riverbed × driver table, what does the bottom-right cell hold?', options: ['5', '4', '48', '6', '63'], answer: 0, explain: 'The pinned fill walks r-i-v-e-r to c[8][6] = 5, the LCS length. 4 is the station×saint answer, 48 is the comparison count, 63 is the cell count, and 6 is the column count — three different registers from the same witness.' },
    { q: 'The pinned matrix chain\'s optimal order costs…', options: ['30,500 scalars', '79,750 scalars', '10,750 scalars', '12,000 scalars', '3,000 scalars'], answer: 2, explain: 'm[1,6] = 10,750 via the split ((A1(A2(A3(A4A5))))A6). 30,500 is plain left-to-right, 79,750 is the worst of the 41 distinct orders, 12,000 is only m[1,2] (the first pair), and 3,000 is just the final join 20·5·30.' },
    { q: 'How many subproblem cells does the n = 6 chain triangle hold?', options: ['36', '15', '21', '63', '12'], answer: 1, explain: 'A chain of 6 has n(n−1)/2 = 15 cells above the diagonal — pairs, triples and up. 21 counts the diagonal too (the engine\'s state-space census uses 21 with diagonal), 36 is the full 6×6 square, 63 belongs to the LCS witness.' },
    { q: 'The pinned knapsack optimum is which pack?', options: ['{B,D} worth 35', '{C,E} worth 30', '{A,B,C} worth 34', 'everything, worth 72', '{D,E} worth 38'], answer: 4, explain: 'D and E weigh 7 + 4 = 11 — exactly full — and pay 24 + 14 = 38. {B,D} is the best pack without E (35), {A,B,C} reaches 34 at weight 10, {C,E} only 30, and "everything" weighs 21 — twice over capacity.' },
    { q: 'Why is the knapsack census called pseudo-polynomial?', options: ['it runs in Θ(n log W)', 'it is polynomial only when items split', 'the table has more cells than work', 'W is a number, so Θ(nW) is exponential in W\'s digit count', 'it is exponential in n'], answer: 3, explain: 'Θ(nW) counts steps proportional to the value W, but the input only stores log₂W digits of it — so doubling the digits squares the table. The honesty note pins this: polynomial in the numeric value, not in the input length.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Why does the c-table\'s first row and first column hold only zeros?', solution: ['A row 0 means an empty prefix of X.', 'An empty word shares no letters with anything.', 'So, every cell against an empty prefix promises zero.', 'Hence the edges are 0 and the fill can start honestly.'], answer: 'empty prefixes share nothing' },
      { q: 'What is the cost of multiplying a 20×15 matrix by a 15×40 matrix?', solution: ['The rule prices one join as a × b × c scalars.', 'Here a = 20, b = 15, c = 40.', 'So, the cost is 20 · 15 · 40 = 12,000.', 'Hence m[1][2] = 12,000, the pinned first cell of the triangle.'], answer: '12,000 scalar multiplications' },
      { q: 'How much capacity does the pack {D,E} use, and what does it pay?', solution: ['D weighs 7 and pays 24; E weighs 4 and pays 14.', 'Together the pack weighs 7 + 4 = 11.', 'So, it fills the capacity exactly.', 'Hence it pays 24 + 14 = 38, the pinned optimum.'], answer: 'weight 11, value 38' },
      { q: 'In one sentence: what does each knapsack cell K[i][w] promise?', solution: ['The promise is about items, not order.', 'K[i][w] holds the best value using only the first i items.', 'The leftover room is w.', 'Hence every cell is a complete answer to a small pack question.'], answer: 'the best value from the first i items within capacity w' },
    ] },
    { level: 'L2', questions: [
      { q: 'Walk the LCS fill for row 2 (the letter i) and state where it grows.', solution: ['Row 1 ended with 1 at column 2 (the r match).', 'The letter i matches driver\'s i at column 3.', 'So, c[2][3] = c[1][2] + 1 = 1 + 1 = 2 — a diagonal grow.', 'Elsewhere the row inherits the better of above and left, holding 2 to the right of column 3.', 'Hence row 2 reads 0, 0, 1, 2, 2, 2, 2 — the pinned row.'], answer: 'grows at column 3 to 2' },
      { q: 'Show that plain left-to-right costs 30,500 on the pinned chain.', solution: ['Left-to-right means (((((A1A2)A3)A4)A5)A6).', 'A1A2 costs 12,000 and yields 20×40; times A3: 20·40·10 = 8,000 — running total 20,000.', 'Now, that 20×10 times A4: 20·10·25 = 5,000; total 25,000; times A5: 20·25·5 = 2,500; total 27,500; times A6: 20·5·30 = 3,000; total 30,500.', 'Hence the default order pays 30,500 — nearly three times the 10,750 optimum.'], answer: '30,500 scalars' },
      { q: 'Why does the knapsack row for item E lift capacity 10 by nothing but capacity 11 by three?', solution: ['Taking E needs 4 units of room, leaving w − 4.', 'At w = 10 the take branch reads 14 + K[4][6] = 14 + 18 = 32, while skip holds K[4][10] = 35.', 'So, max(35, 32) = 35 — no lift at capacity 10.', 'At w = 11 the take branch reads 14 + K[4][7] = 14 + 24 = 38 against 35 — hence the +3 lift is exactly the room E needed to sit beside D.'], answer: 'E only fits usefully beside D at w = 11' },
      { q: 'How many split trials does the chain table perform in total for n = 6, and where do they live?', solution: ['Cell (i, j) with length L tries L − 1 split points.', 'Summing over the triangle: 1×5 + 2×4 + 3×3 + 4×2 + 5×1 = 5 + 8 + 9 + 8 + 5 = 35.', 'So, 35 split trials fill all 15 cells.', 'Hence the pinned register\'s 35 matches the cubic-in-n craft of the census.'], answer: '35 split trials' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the LCS length of station and saint, and name the shared spine.', solution: ['Align the words: station has 7 letters, saint has 5.', 'The fill finds s, a, i, n matched in order in both — the t\'s sit differently (station\'s are at 2 and 4; saint\'s only survives unpaired).', 'So, the diagonal walk records 4 matches: s-a-i-n.', 'Hence LCS(station, saint) = 4 — our second pinned witness.', 'The match strip below shows the green spine.'], answer: '4 — the spine s-a-i-n', figures: [{ caption: 'The station × saint match walk: the green letters s-a-i-n match in order in both words.', svg: lcs73cStripSvg() }] },
      { q: 'Trace K[5][11] = 38 back to the chosen set using the take-or-skip bookkeeping.', solution: ['Start at the bottom-right cell: 38 came from take-E, since 14 + K[4][7] = 38 beats 35.', 'Now, step up to K[4][7] = 24: that cell is the {D} pack — it beat skip\'s 18 and take-branch 11 + K[3][0] = 11.', 'So, the chosen set is {D, E}: weights 7 + 4 = 11, values 24 + 14 = 38.', 'Hence the walk visits exactly two take-branches — the table remembers every decision, so the set falls out cell by cell.'], answer: '{D, E} — 24 + 14 = 38', figures: [{ caption: 'The capacity-11 ladder: 0, 7, 18, 34, 35, 38 — E\'s arrival adds the final +3.', svg: knap73cLadderSvg() }] },
      { q: 'Two chains share dimensions; one is multiplied in the pinned optimal order (10,750), the other in the worst order (79,750). What is the ratio, and what craft prevents paying it?', solution: ['The ratio is 79,750 ÷ 10,750 ≈ 7.4.', 'The engine\'s census found 41 distinct costs between those poles — order matters enormously.', 'So, never multiply a long chain in an accidental order.', 'Hence fill the m-table once (15 cells, 35 trials) and read the order from the s-table — the craft costs Θ(n³) and saves the 7.4× accident.'], answer: 'about 7.4× — prevented by the m/s tables' },
      { q: 'A friend proposes a greedy knapsack: always take the best value-per-kilo item that still fits. Show on the pinned witness why the table must arbitrate instead.', solution: ['Rank by value per kilo: B ≈ 3.67, E = A = 3.5, D ≈ 3.43, C = 3.2.', 'A greedy pack starting with B then E weighs 7 and pays 25, then A fits (weight 9, pays 32), then nothing heavier fits — 32.', 'Now, the table\'s {D,E} pack pays 38 at exactly weight 11.', 'So, greedy\'s early grabs (B\'s small weight, A\'s small weight) spend capacity on cheap wins and strand it.', 'Hence the take-or-skip table must arbitrate: local best-per-kilo choices are not globally safe — that is why 0/1 knapsack is DP\'s poster child.'], answer: 'greedy reaches 32, the table finds 38' },
    ] },
  ] },
  { kind: 'example', title: 'Pricing the second-best pack honestly', steps: ['Sol. The runner-up question: what is the best pack that SKIPS E entirely?', 'Now, read K[4][11] straight from the pinned table: 35.', 'So, unroll its own story: 35 = 11 + 24, the {B, D} pack at weight 3 + 7 = 10, one unit of room left unspent.', 'Hence the table ranks the whole market in one fill: 38 at {D, E}, then 35 at {B, D}, then 34 at {A, B, C} — no re-run needed, the shelves already hold every answer.'], answer: 'runner-up 35 = {B, D}' },
  { kind: 'para', text: 'That runner-up read is worth savouring, because it shows what a filled table really is: not one answer but a whole PRICE LIST. Cell (i, w) prices every (items-so-far, room) world. Need the best pack under capacity 9 instead of 11? Read K[5][9] = 32 off the same shelf. Need the world without item A? That is a different fill, but the craft is identical. One fill, many questions — the table\'s quiet superpower.' },
  { kind: 'para', text: 'The three members also differ in what their ANSWER cell looks like, and seeing the difference prevents a classic exam slip. The LCS answer is a single number in the bottom-right cell — the length. The chain answer is likewise one number — m[1,6] = 10,750 — but its STORY lives in a different table (the splits). The knapsack answer is a number (38) whose story is a SET of items, recovered by the take-mark walk. Same craft, three answer shapes: a length, a cost, a set.' },
  { kind: 'para', text: 'What if the problem changes slightly? The census framework tells you exactly what breaks. Allow CUTTING items (the fractional knapsack) and greedy becomes provable — different chapter, different tool. Add item CLASSES or dependencies and the state must grow a new index — the table grows a dimension, and the census must be re-run. Swap min for max in the coin row and the same table counts ways instead of coins. The recurrence is the problem\'s DNA: change one clause and every census line must be re-derived, not assumed.' },
  { kind: 'para', text: 'A last framing sentence before the quiz. The canonical census is called canonical because these three ARE the teaching set: nearly every DP idea — prefix states, interval states, capacity states, take-or-skip choices, split tables, reconstruction walks — appears in at least one of them. Master the three tables on our pinned witnesses and the rest of the family is pattern-matching, not new mathematics.' },
  { kind: 'para', text: 'One practical reading habit finishes the craft: when you meet a new DP table, read its CORNERS first. The top-left corner tells you the seed world (empty prefixes, zero capacity). The bottom-right corner tells you the promised answer (5, or 10,750, or 38). The edge rows tell you which trivial worlds were honest enough to hold zeros. Our three pinned tables all pass this corner read — and a table whose corners contradict its story is a table to distrust.' },
  { kind: 'para', text: 'And with that, the census closes honestly: three witnesses, every cell engine-pinned, every story reconstructable, every boundary named. The quiz below asks for the pinned numbers by name — the 5 of the spine, the 10,750 of the triangle, the 38 of the pack — because exams test exactly the register this lesson made you own.' },
]


/* d-part figure — the take-or-skip branch at one cell. */
function takeSkip73dSvg(): string {
  let s = '<svg viewBox="0 0 800 230" role="img" aria-label="The take or skip branch at one knapsack cell. The skip arrow reads the same row above and keeps the shelf value. The take arrow reads the row above shifted left by the item weight and adds the item value. The cell keeps whichever number is bigger, shown as two arrows meeting one green cell." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the take-or-skip branch at cell K[i][w]</text>'
  s += '<rect x="80" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>'
  s += '<text x="200" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">SKIP: K[i−1][w]</text>'
  s += '<rect x="480" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>'
  s += '<text x="600" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">TAKE: value + K[i−1][w − wt]</text>'
  s += '<text x="600" y="108" text-anchor="middle" font-size="10.5" fill="#64748b">the row above, shifted left by the weight</text>'
  s += '<path d="M 200 116 C 300 150, 340 150, 385 158" fill="none" stroke="#64748b" stroke-width="2"/>'
  s += '<path d="M 600 116 C 500 152, 460 152, 415 158" fill="none" stroke="#2563eb" stroke-width="2"/>'
  s += '<rect x="355" y="156" width="90" height="38" rx="9" fill="#059669"/>'
  s += '<text x="400" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">max wins</text>'
  s += '<text x="36" y="210" font-size="11" font-weight="700" fill="#059669">at the decisive cell: skip offers 35, take offers 38 — the pinned table keeps 38</text>'
  s += '</svg>'
  return s
}

export const blocks73d: Block[] = [
  { kind: 'figure', caption: 'The take-or-skip branch drawn once: skip reads the row straight, take reads it shifted by the weight — max keeps the winner.', svg: takeSkip73dSvg() },
  { kind: 'para', text: 'The branch picture completes the knapsack story, because every cell of the pinned table made exactly this choice. The skip arrow is respectful: it says the row above already knew the best answer for this much room, and buying nothing new cannot hurt. The take arrow is the spender: it pays the weight, moves left along the row above by exactly that much, and adds the treasure. The cell keeps the larger offer, and the take marks remember which arrow won.' },
  { kind: 'para', text: 'Run the branch at the decisive cell once more with the pinned numbers, because it is the exam-sized version of the whole table. Skip offers K of the four-item world at room eleven: thirty-five. Take offers E, so the world becomes four items and seven rooms: twenty-four, plus E, making thirty-eight. Thirty-eight beats thirty-five, so the mark says take, and the pack becomes the exactly-full pair. One branch, honestly run, decided the whole question.' },
  { kind: 'para', text: 'The three canonical tables also leave a lesson about NAMES. The LCS table names cells by two prefixes and answers with a length. The chain table names cells by two endpoints and answers with a cost. The pack table names cells by items and room and answers with a value. When a new problem resists a name for its cells, the resistance is the signal: the state is not yet understood, and no recurrence should be written until the name comes easily.' },
  { kind: 'para', text: 'And the census earns its last sentence. Three tables, three shapes of small, three answer kinds — length, cost, set — and one discipline binding them: fill in dependency order, keep a which-way companion, audit the corners. Any problem that can be pressed into that discipline is DP territory, and the census is the proof that the discipline scales from a row of nine cells to a triangle of fifteen to a grid of seventy-two.' },
]

export const blocks73e: Block[] = [
  { kind: 'para', text: 'Three closing paragraphs hand the census forward. First, the LCS table generalises beyond words more easily than most students expect. The two strings could be two files, and the shared spine becomes the diff. They could be two schedules, and the spine becomes the common appointments in order. They could be two DNA reads, and the spine becomes the alignment. Nothing in the recurrence mentioned letters; it mentioned prefixes and matches. That generality is why the table earns the word canonical.' },
  { kind: 'para', text: 'Second, the chain table hides a management lesson inside its triangle. The 41 distinct bills across all orders mean that most teams multiplying matrices in a hurry are paying a random middle-of-the-road price, neither best nor catastrophic. The table moves a team from that lottery to the floor in one cheap fill. The same shape of argument applies wherever ORDER is a hidden cost lever: query plans, pipeline stages, build steps. Wherever a min over splits can be defined honestly, the triangle waits.' },
  { kind: 'para', text: 'Third, the pack table carries the honest weight of the word no. The whole point of the take-or-skip row is that SOME offers lose. Skipping E looked stingy; taking it at the wrong capacity looked wasteful; the table priced every combination and let the numbers decide. That is the deepest habit DP teaches: stop arguing about clever packs, fill the shelves, and let the min and max do the talking. The census gave three tables; the habit they share is one sentence long.' },
]

export const blocks73f: Block[] = [
  { kind: 'para', text: 'A closing paragraph for the whole census, drawn from the three witnesses at once. Notice how each table answered its question with a DIFFERENT kind of certainty. The spine table answered with a length that two words share. The triangle answered with a cost that no order can beat. The pack answered with a value that no combination tops. Three kinds of certainty, one method: define the state, keep every promise in a cell, fill in dependency order, and read the answer out of one named cell. When a new problem arrives, the fastest first question is now familiar: which of these three kinds of certainty does it owe?' },
  { kind: 'para', text: 'Notice, too, how each table priced its honesty. The spine table was exact and complete for its size — 48 comparisons bought the true answer, no approximations. The triangle was exact for its size but grows a band per matrix, and its honest growth curve is the cubic census. The pack was exact for whole items but must be re-priced whenever capacity becomes a number too large to shelve — the pseudo-polynomial confession this chapter already made. Exactness, growth and appetite: three columns of honesty that every DP table carries, and that any good report about one should state plainly.' },
  { kind: 'para', text: 'And a final sentence about the word canonical, which this lesson used deliberately. These three are canonical because they are the SMALLEST honest members of their three state shapes: one index would be too little to show reconstruction, an interval would be too heavy to draw, and the pack is the smallest grid that shows a real take-or-skip trade. Learn the smallest honest member of each shape and every bigger member becomes a matter of scale, not of new ideas. That is what it means for a census to be canonical, and it is the standard the next chapter will hold the greedy family to.' },
]

export const blocks73g: Block[] = [
  { kind: 'para', text: 'One more paragraph on the connective tissue between the three witnesses, because the exam rarely asks them one at a time. The LCS table and the pack table share a two-way choice at every cell — use this letter or not, take this item or not — while the chain table hides a MULTI-way choice, the split point, behind every cell. That is why the triangle needs a companion s table while the other two can walk their answers from the values alone. When a new problem presents a choice between MANY options at each cell, expect an s-table-shaped companion and a cubic-ish census; when the choice is binary, expect a pair of arrows and a cheaper bill. The shape of the choice is visible in the census before a single line of code is written.' },
]

export const blocks73h: Block[] = [
  { kind: 'para', text: 'A final honesty paragraph on the word fewest, which the pack table uses and the coin row will reuse next lesson. Fewest, cheapest and longest are all SUPERLATIVES, and superlatives are what make these tables trustworthy: a cell does not hold a good answer or a typical answer, it holds the extreme that no alternative beats. That is why the cut-and-paste arguments worked — swapping a better part into an extreme can only hold if the part was already extreme. When a table answer stops being a superlative, the lights have gone dark somewhere, and the next chapter begins with exactly that warning.' },
]

export const blocks73i: Block[] = [
  { kind: 'para', text: 'And one more paragraph on the pack, because its table hides a subtraction worth naming. The take arrow shifted left by the weight is a subtraction in disguise: room eleven becomes room seven after D arrives, and the shelf at seven must already be honest for the take price to be trustworthy. Every DP table is full of these little debts — a cell borrowing from a neighbour — and the fill order is precisely the schedule that repays them before they are owed. When a table misbehaves, the debt schedule is the second place to look after the seeds.' },
]

export const blocks73j: Block[] = [
  { kind: 'para', text: 'Truly last, a paragraph to the student holding the three tables side by side for revision. Read them in the order they were taught and the craft grows by one idea per table: the spine adds reconstruction, the triangle adds the companion split table, the pack adds the spent-capacity shift. Read them backwards and the craft shrinks to its seed: every table begins with one honest zero in a corner. Either direction, the census is the same three promises — name the state, fill in dependency order, keep a which-way companion — and any exam question about any of the three is a question about one of those promises wearing the witness\'s clothes.' },
]

// ---------------------------------------------------------------------------
// Lesson 7.3 export (seat 7.3: blocks assembled from the staged parts)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'alg-lcs-matrix-chain-knapsack-census',
  number: '7.3',
  title: 'The Canonical Census: LCS, Matrix-Chain, Knapsack',
  concepts: [
    'LCS witness: riverbed × driver fills 63 cells with 48 comparisons and walks the diagonal r-i-v-e-r to length 5',
    'The two-branch c-rule: diagonal-plus-one on a match, max-of-above-and-left otherwise — a proved sentence per cell',
    'Matrix-chain witness: dimensions (20, 15, 40, 10, 25, 5, 30) — optimum 10,750 scalars via ((A1(A2(A3(A4A5))))A6)',
    'The order spread priced: left-to-right 30,500, worst 79,750, 41 distinct costs — a 7.4× lever closed by 15 cells',
    'Knapsack witness: capacity 11, items A(2,7) B(3,11) C(5,16) D(7,24) E(4,14) — optimum 38 at the exactly-full pack {D,E}',
    'The census table: states first, cells second, neighbours third — Θ(mn), Θ(n³), Θ(nW) as three growth personalities',
  ],
  objectives: [
    'fill an LCS table from the two-branch rule and reconstruct the shared spine by the diagonal walk',
    'fill a matrix-chain triangle band by band, read the optimum from m[1,n] and the order from the s-table',
    'fill a 0/1 knapsack row by row with the take-or-skip rule and trace the chosen set from the take marks',
    'state each canonical recurrence as a proved sentence and identify its dependency direction',
    'compute any census line — cells, comparisons, split trials — from the pinned witnesses',
    'read a filled table as a price list and answer neighbouring questions without refilling',
  ],
  prerequisites: [
    'alg-from-recursion-to-tables',
  ],
  sources: [
    'cs-alg-clrs3e-ch15',
    'cs-alg-gate-cse-dp',
  ],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c, ...blocks73d, ...blocks73e, ...blocks73f, ...blocks73g, ...blocks73h, ...blocks73i, ...blocks73j],
}


/* ================================================================== */
/* 7.4 RECOGNISING DP IN THE WILD — PART A (hook, the two-question     */
/* gate, terms, definition, the coin-change witness with the           */
/* greedy-fails moment). All numbers from SEAT 7.4 of COMMON_SPEC.md.  */
/* ================================================================== */

/* Body figure — the coin-change T-table walk for coins {1,3,4}. */
function coin74aTableSvg(): string {
  const T = [0, 1, 2, 1, 1, 2, 2, 2, 2]
  const coins = [1, 3, 4]
  const cw = 74, ch = 34, x0 = 108, y0 = 78
  let s = '<svg viewBox="0 0 800 300" role="img" aria-label="The coin change table for coins 1, 3 and 4. Nine cells for amounts 0 to 8. The row reads 0, 1, 2, 1, 1, 2, 2, 2, 2. Amount 6 is highlighted green with value 2 because two coins of 3 pay it. Amounts 3 and 4 each need one coin." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">T[a] — the fewest coins from {1, 3, 4} that pay amount a</text>'
  for (let a = 0; a <= 8; a++) {
    s += '<text x="' + (x0 + a * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">' + a + '</text>'
    const hi = a === 6
    s += '<rect x="' + (x0 + a * cw) + '" y="' + y0 + '" width="' + (cw - 5) + '" height="' + (ch - 5) + '" rx="5" fill="' + (hi ? '#059669' : '#e2e8f0') + '"/>'
    s += '<text x="' + (x0 + a * cw + (cw - 5) / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + T[a] + '</text>'
  }
  s += '<text x="60" y="150" font-size="11" fill="#334155">amount 1: one 1-coin</text><text x="330" y="150" font-size="11" fill="#334155">amount 3: one 3-coin</text><text x="570" y="150" font-size="11" fill="#334155">amount 4: one 4-coin</text>'
  s += '<text x="60" y="180" font-size="11" fill="#334155">amount 2: 1+1</text><text x="330" y="180" font-size="11" fill="#334155">amount 5: 1+4</text><text x="570" y="180" font-size="11" fill="#334155">amount 6: 3+3 — never 4+1+1</text>'
  s += '<text x="36" y="228" font-size="11.5" font-weight="700" fill="#059669">the green cell T[6] = 2 — the answer greedy got wrong</text>'
  s += '<text x="36" y="262" font-size="10.5" fill="#64748b">each cell tries every coin c: T[a] = 1 + T[a−c], keep the smallest</text>'
  s += '</svg>'
  return s
}

/* Body figure — greedy vs DP on amount 6. */
function coin74aGreedySvg(): string {
  let s = '<svg viewBox="0 0 800 240" role="img" aria-label="Two packs side by side for amount 6. The greedy pack takes the biggest coin 4 first, then two coins of 1: three coins, marked red. The smart pack takes two coins of 3: two coins, marked green. The greedy way paid one coin too many because it grabbed the shiniest first." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="228" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">amount 6, two strategies</text>'
  s += '<rect x="40" y="66" width="340" height="130" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>'
  s += '<text x="210" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">GREEDY: shiniest coin first</text>'
  const gx = [70, 210, 300]
  const gl = ['4', '1', '1']
  for (let i = 0; i < 3; i++) {
    s += '<circle cx="' + gx[i] + '" cy="140" r="24" fill="#dc2626"/><text x="' + gx[i] + '" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + gl[i] + '</text>'
  }
  s += '<text x="210" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">3 coins — one too many</text>'
  s += '<rect x="420" y="66" width="340" height="130" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>'
  s += '<text x="590" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">THE TABLE: every last coin tried</text>'
  s += '<circle cx="510" cy="140" r="24" fill="#059669"/><text x="510" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3</text>'
  s += '<circle cx="600" cy="140" r="24" fill="#059669"/><text x="600" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3</text>'
  s += '<text x="590" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">2 coins — the true fewest</text>'
  s += '<text x="36" y="216" font-size="11" font-weight="700" fill="#059669">greedy ties the table on 7 (4+3) but fails on 6 — one witness is enough to kill a rule</text>'
  s += '</svg>'
  return s
}

export const blocks74a: Block[] = [
  { kind: 'para', text: 'A good tracker reads footprints. Not every footprint is a story — some are echoes. But when the same tracks cross a trail three times, something walked that path again and again. Algorithm designers read call trees the same way. Lesson 7.1 taught the disease. This lesson teaches the *field test*.' },
  { kind: 'para', text: 'Here is the whole craft in two questions. When you meet a new problem, ask: **can big answers be built from small answers?** Then ask: **do the same small questions come back?** Yes and yes — you are holding a dynamic-programming problem, whatever costume it wears.' },
  { kind: 'heading', text: 'The Field Test' },
  { kind: 'terms', items: [
    { term: 'optimal substructure', def: 'Big answers assemble from small answers with no surprises: an optimal solution contains optimal solutions to its subproblems. Route pricing, LCS prefixes and knapsack packs all have it.' },
    { term: 'overlapping subproblems', def: 'The same small question is reached by many paths. Lesson 7.1\'s witness: 7 distinct questions inside 25 calls.' },
    { term: 'state', def: 'The exact description of one small question — the tuple that names a table cell. (prefix i, prefix j) for LCS; (items so far, room left) for the knapsack.' },
    { term: 'recurrence', def: 'The rule that builds a cell from its neighbours. Every DP problem is its recurrence plus its fill order.' },
    { term: 'greedy choice', def: 'Taking the locally best option now and never revisiting. Beautiful when provable (lesson 8\'s exchange argument); a trap when only plausible — the coin witness below.' },
    { term: 'exchange argument', def: 'The proof tool for greedy: swap any solution\'s first move for the greedy one and show nothing gets worse. No exchange proof, no greedy licence.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'The DP recognition gate', text: 'A problem admits dynamic programming exactly when (1) it has optimal substructure — every optimal solution decomposes into optimal subproblem solutions — and (2) its recursive formulation has overlapping subproblems, so a table of distinct states is polynomially smaller than the call tree. In five-year-old words: two green lights must both glow. Light one says the big answer really is small answers clicked together. Light two says the same small questions keep knocking. Only then does the table pay for itself.' },
  { kind: 'para', text: 'Now the field test on real ground. Three short witnesses this lesson: a coin purse where greedy fails, a rising-sequence census, and the state-space bill for the whole family.' },
  { kind: 'heading', text: 'Witness One: the Coin Purse' },
  { kind: 'para', text: 'The purse holds coins of 1, 3 and 4. Pay amount 6 with the **fewest** coins. Your instinct grabs the biggest coin: 4, then 1, then 1 — three coins. But 3 + 3 pays the same amount with **two**. Greedy is not wrong-minded, it is just unlucky: no local rule sees that saving the 4 buys a better partner.' },
  { kind: 'figure', caption: 'Amount 6, two strategies: greedy\'s 4+1+1 (three coins) against the table\'s 3+3 (two coins).', svg: coin74aGreedySvg() },
  { kind: 'para', text: 'The table\'s small question: *the fewest coins that pay amount a*. Call it T[a]. Amount 0 needs nothing: T[0] = 0. Every other cell tries each coin: pay with a c-coin, then the rest is amount a − c, already solved. Keep the best.' },
  { kind: 'figure', caption: 'The pinned T-table for coins {1,3,4}: T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 — nine cells, each built from earlier ones.', svg: coin74aTableSvg() },
  { kind: 'derivation', title: 'The greedy-fails cell, priced', statement: '$T[a] = \\min_{c \\in \\{1,3,4\\}} \\{1 + T[a-c]\\}$ with $T[0] = 0$.', steps: [
    { label: 'The rule', explanation: '$T[a] = \\min_{c \\in \\{1,3,4\\}} \\{1 + T[a-c]\\}$ with $T[0] = 0$.' },
    { label: 'Now,', explanation: 'walk: $T[1] = 1$, $T[2] = 2$, $T[3] = 1$, $T[4] = 1$, $T[5] = 1 + T[1] = 2$.' },
    { label: 'So,', explanation: 'at $a = 6$: try the 4 — $1 + T[2] = 3$; try the 3 — $1 + T[3] = 2$; try the 1 — $1 + T[5] = 3$. The 3-coin wins.' },
    { label: 'Hence', explanation: '$T[6] = 2$ (the pack $3+3$) against greedy\'s $3$ — the greedy-fails witness, engine-pinned. Greedy merely ties at $a = 7$ ($4+3$).' },
  ], result: '$T[6] = 2$ (the pack $3+3$) against greedy\'s $3$ — the greedy-fails witness, engine-pinned. Greedy merely ties at $a = 7$ ($4+3$).' },
  { kind: 'callout', tone: 'warn', title: 'One counterexample retires a rule', text: 'This is the discipline: a greedy rule is a *conjecture*, and a single counterexample retires it. The coin witness is tiny — amount 6, three coin kinds — yet it permanently demotes take-biggest-first. Lesson 8 will show when greedy IS provable; until a proof exists, the table arbitrates.' },
  { kind: 'para', text: 'Why does greedy fail here at all? Watch its blindness closely. Taking the 4-coin is the best possible FIRST move if you must commit now — but committing now orphans the remainder: 2 left over, payable only as 1 + 1. The table never commits early. It asks, for EVERY possible remainder, what the best continuation is, and lets the min choose. That difference — commit versus consult — is the greedy/DP border in one sentence.' },
  { kind: 'para', text: 'The fill order for the coin row is beautifully simple: walk amounts 1, 2, 3, ... upward. Every cell reads strictly smaller amounts, so the walk never reads ahead. Nine cells, three coin trials each, 27 candidate looks at most — the whole certainty for the price of a page of a notebook.' },
  { kind: 'para', text: 'And the state earns one more compliment. One index. That is the entire state — the amount. Compare the LCS pair of prefixes, the chain interval, the knapsack pair of (items, room). The coin state is the smallest in the chapter\'s census, which is why its table is a single row and why examiners love asking it: you can verify a whole witness by hand in one minute.' },
  { kind: 'example', title: 'Two more cells of the coin row, by hand', steps: ['Sol. Fill T[5] with the rule: try every coin, keep the smallest continuation.', 'Now, the 4-coin: 1 + T[1] = 2. The 3-coin: 1 + T[2] = 3. The 1-coin: 1 + T[4] = 2.', 'So, T[5] = 2 — the 4+1 pack, tied with the pack the min happens not to spell out.', 'Hence T[7]: the 4-coin gives 1 + T[3] = 2, the 3-coin gives 1 + T[4] = 2, the 1-coin gives 1 + T[6] = 3 — and the row holds 2, where greedy\'s 4+3 also reaches 2. The tie is honest; the failure at 6 still rules.'], answer: 'T[5] = 2, T[7] = 2' },
  { kind: 'para', text: 'That hand fill exposes the tie-honesty of tables. The min does not care WHICH coin won — several packs can reach the same fewest count. If your code must name a pack, the fill has to remember one winning coin per cell, exactly like the chain\'s s-table and the knapsack\'s take-or-skip marks. The number and the story always travel as a pair.' },
  { kind: 'para', text: 'The coin witness also earns its place as the perfect FIRST field test, because its two green lights are visible with no machinery at all. Optimal substructure: the best pack for amount a ends in SOME coin c, and the rest of that pack must be a best pack for a − c — otherwise swap in the better rest and improve, contradiction. Overlap: T[3] is consulted while filling T[4] (via the 1-coin), T[6] (via the 3-coin), T[7] (via the 4-coin) — one state, many parents.' },
  { kind: 'para', text: 'Watch how compact that argument is. Cut, paste, contradict: that is the whole substructure test for the coin row, and it is the SAME argument shape you will run on routes, packs and spines. The cut-and-paste check never needs the table; it needs one clean sentence — "if the rest were not optimal, swapping would improve the whole, contradiction". Say it once per problem and light one is green.' },
  { kind: 'para', text: 'Light two is even easier to witness: the fill itself. You cannot fill T[6] without T[5], T[3] and T[2]; you cannot fill T[5] without T[4], T[2] and T[1]. The same small cells feed many big ones — that IS overlap, seen from the fill side. Lesson 7.1 saw it from the tree side (25 calls, 7 questions); this lesson sees it from the table side (one row, many readers). Both views, one fact.' },
  { kind: 'para', text: 'The purse also shows why the fill order sentence matters even in one dimension. Fill upward, and every T[a] finds its helpers ready. Try to fill downward and T[6] would ask for T[5] before it existed — the promise reads an empty shelf. The direction is not a style choice; it is the dependency arrow of the state graph pointing the only safe way. Every fill order in this chapter is that sentence, said in a different geometry.' },
  { kind: 'para', text: 'Now run the same two lights on the money question of the purse — why the TABLE can be trusted where greedy slipped. Light one, slowly: suppose a fewest-coin pack for amount 6 did not contain a fewest-coin pack for 6 minus its first coin. Then swapping that tail for a better tail would reduce the count, contradicting fewness. So every optimal pack contains optimal subpacks — the cut-and-paste check, third time this chapter, same one-sentence shape.' },
  { kind: 'para', text: 'Light two needs no proof at all — it needs only a census. Distinct amounts: 9 (0 through 8). Calls a naive recursion would make: many, and growing. The gap between 9 and many is the overlap, and the table of 9 cells is its cure. When you can SHOW light two with two numbers like that, the recognition argument is finished; nothing more ornate is owed.' },
  { kind: 'para', text: 'Two greens, one table, one witness — and a permanent moral about tools. The purse is small enough to eyeball, yet the eyeball lost to the table on amount 6. If intuition can slip at nine cells, it will slip at nine thousand. That is not a complaint about intuition; it is the case for discipline: run the lights, fill the row, let the min decide.' },
  { kind: 'para', text: 'The purse offers one more teachable contrast before it leaves the stage: compare it with the rod-cutter of lesson 7.2, state by state. The rod state is a LENGTH with choices measured in inches; the coin state is an AMOUNT with choices measured in coin values. Both are single-index tables; both fill upward; both try every choice and keep the best. Two different stories, one identical skeleton — and once you see the skeleton, new single-index problems solve themselves almost mechanically.' },
  { kind: 'para', text: 'That mechanical feel is the recognition craft paying out. The four-move checklist on the purse took a paragraph; the same four moves on the rod took an example; the same four moves on a NEW problem will take four sentences. Skill in this chapter is measured in how few sentences the diagnosis needs, not in how elaborate the tables are.' },
]


/* ================================================================== */
/* 7.4 PART B (the LIS witness, the state-space census, the family     */
/* boundaries). All numbers from SEAT 7.4 of COMMON_SPEC.md.           */
/* ================================================================== */

/* Body figure — the LIS pointer walk for [5,2,8,6,3,9]. */
function lis74bWalkSvg(): string {
  const seq = [5, 2, 8, 6, 3, 9]
  const L = [1, 1, 2, 2, 2, 3]
  const witness = [0, 2, 5]
  const cw = 108, x0 = 60
  let s = '<svg viewBox="0 0 800 260" role="img" aria-label="The longest increasing subsequence walk for the numbers 5, 2, 8, 6, 3 and 9. Each number tile shows its ladder length: 1, 1, 2, 2, 2 and 3. The witness chain jumps from 5 to 8 to 9 with arrows, and those three tiles are green. Three is the longest climb." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="248" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">L[i] — the longest climb ENDING at position i</text>'
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * cw
    const hi = witness.includes(i)
    s += '<rect x="' + x + '" y="70" width="88" height="46" rx="9" fill="' + (hi ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.5"/>'
    s += '<text x="' + (x + 44) + '" y="90" text-anchor="middle" font-size="13.5" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + seq[i] + '</text>'
    s += '<text x="' + (x + 44) + '" y="108" text-anchor="middle" font-size="10.5" fill="' + (hi ? '#e2e8f0' : '#64748b') + '">L=' + L[i] + '</text>'
    if (i < 5) s += '<text x="' + (x + 98) + '" y="98" text-anchor="middle" font-size="11" fill="#94a3b8">·</text>'
  }
  s += '<path d="M 104 138 C 200 170, 380 170, 468 140" fill="none" stroke="#059669" stroke-width="2.2"/>'
  s += '<polygon points="474,138 464,134 464,146" fill="#059669"/>'
  s += '<path d="M 516 138 C 600 170, 660 170, 688 140" fill="none" stroke="#059669" stroke-width="2.2"/>'
  s += '<polygon points="694,138 684,134 684,146" fill="#059669"/>'
  s += '<text x="36" y="206" font-size="11.5" font-weight="700" fill="#059669">the witness chain 5 → 8 → 9 (length 3); honest ties: 2 → 6 → 9 and 2 → 3 → 9</text>'
  s += '<text x="36" y="232" font-size="10.5" fill="#64748b">L[i] = 1 + max L[j] over earlier j with seq[j] &lt; seq[i] — 15 comparisons total</text>'
  s += '</svg>'
  return s
}

/* Body figure — the state-space census chart. */
function census74bSvg(): string {
  const labs = ['fib n=30', 'rod n=10', 'LCS 8×6', 'MCM n=6', 'pack 5×11', 'coins A=8', 'LIS n=6']
  const cells = [31, 10, 63, 21, 72, 9, 6]
  const work = ['Θ(n)', 'Θ(n²)', 'Θ(mn)', 'Θ(n³)', 'Θ(nW)', 'Θ(A·k)', 'Θ(n²)']
  let s = '<svg viewBox="0 0 860 300" role="img" aria-label="The state space census across the whole chapter. Each bar is the number of table cells for our pinned witness. Fibonacci has 31 cells, the rod table 10, the LCS table 63, the chain triangle 21, the knapsack table 72, the coin row 9 and the LIS ladder 6. Above each bar the big-Oh work is written." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the chapter\'s state-space census — cells per pinned witness</text>'
  const x0 = 70, base = 220, H = 130, bw = 72, pitch = 106
  const cols = ['#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#7c3aed', '#059669', '#059669']
  for (let i = 0; i < labs.length; i++) {
    const x = x0 + i * pitch
    const h = (cells[i] / 72) * H
    s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base - h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + cells[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="10" fill="#64748b">' + labs[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 38) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + work[i] + '</text>'
  }
  s += '<text x="36" y="280" font-size="11" font-weight="700" fill="#334155">states first, neighbours second — the census table is the recognition cheat-sheet</text>'
  s += '</svg>'
  return s
}

export const blocks74b: Block[] = [
  { kind: 'heading', text: 'Witness Two: the Rising Ladder' },
  { kind: 'para', text: 'Hide a ladder inside a messy row of numbers. Our row: 5, 2, 8, 6, 3, 9. The longest strictly rising subsequence has length 3 — several exist. The craft question is *how would a machine find that without luck?* The answer names a sharper state than the LCS one.' },
  { kind: 'para', text: 'Define L[i] = *the longest rising climb that ENDS at position i*. The word "ends" is the whole trick: now every climb has one owner, so the state cannot double-count. A climb ending at i must sit on some earlier climb ending at j with seq[j] below seq[i]. Try them all.' },
  { kind: 'figure', caption: 'The LIS census for [5,2,8,6,3,9]: L = 1, 1, 2, 2, 2, 3; the witness chain 5→8→9 with its honest ties named.', svg: lis74bWalkSvg() },
  { kind: 'derivation', title: 'The ladder fill, walked', statement: '$L[0] = 1$ (a lone 5) and $L[1] = 1$ — nothing before 2 is smaller.', steps: [
    { label: 'The seeds', explanation: '$L[0] = 1$ (a lone 5) and $L[1] = 1$ — nothing before 2 is smaller.' },
    { label: 'Now,', explanation: '$L[2]$: the 8 looks back at 5 and 2 — both smaller, best is $1 + 1 = 2$. Likewise $L[3] = 2$ (over 2 or 5) and $L[4] = 2$ (over 2).' },
    { label: 'So,', explanation: '$L[5]$: the 9 looks back at everything — the best smaller neighbour is $8$ with $L[2] = 2$, so $L[5] = 3$.' },
    { label: 'Hence', explanation: '$L = [1, 1, 2, 2, 2, 3]$, the answer is $3$, and the pointer walk spells $5 \\to 8 \\to 9$ — with the ties $2 \\to 6 \\to 9$ and $2 \\to 3 \\to 9$ named honestly. Cost: $n(n-1)/2 = 15$ comparisons.' },
  ], result: '$L = [1, 1, 2, 2, 2, 3]$, the answer is $3$, and the pointer walk spells $5 \\to 8 \\to 9$ — with the ties $2 \\to 6 \\to 9$ and $2 \\to 3 \\to 9$ named honestly. Cost: $n(n-1)/2 = 15$ comparisons.' },
  { kind: 'callout', tone: 'insight', title: 'State design is the recognition prize', text: 'LIS shows the third state shape in two lessons: fib\'s state is a single index, LCS\'s is a prefix pair, knapsack\'s is (items, room), and LIS\'s is (position, "climb ends here"). Recognising a DP problem is really recognising WHICH sentence completes: "the small question is ___".' },
  { kind: 'heading', text: 'The Family Census' },
  { kind: 'para', text: 'Put the whole chapter on one card. Each member: its state, its cell count on our pinned witness, and the work the neighbours charge. Read it before any exam; read it before any design meeting.' },
  { kind: 'table', head: ['family member', 'the state (small question)', 'cells (witness)', 'total work'], rows: [
    ['fibonacci', 'the i-th number', '31 (n = 30)', 'Θ(n)'],
    ['rod cutting', 'best revenue of an i-inch rod', '10 (n = 10)', 'Θ(n²) — 55 inner loops at n = 10'],
    ['LCS', 'spine of prefix i × prefix j', '63 (8 × 6)', 'Θ(mn) — 48 comparisons'],
    ['matrix-chain', 'cheapest order of chain i..j', '21 (n = 6)', 'Θ(n³) — 35 split trials'],
    ['knapsack 0/1', 'first i items, room w', '72 (5 × 11)', 'Θ(nW)'],
    ['coin change', 'fewest coins for amount a', '9 (A = 8)', 'Θ(A · k) for k coins'],
    ['LIS', 'climb ending at position i', '6 (n = 6)', 'Θ(n²) — 15 comparisons'],
  ] },
  { kind: 'figure', caption: 'The chapter\'s census, drawn: seven witnesses, seven cell counts, seven work bills — one craft.', svg: census74bSvg() },
  { kind: 'heading', text: 'The Boundaries' },
  { kind: 'para', text: 'Recognition also means knowing the neighbours\' territory. Three boundary questions settle almost every "which technique?" exam item and design argument.' },
  { kind: 'list', marker: 'roman', items: [
    '**DP vs divide-and-conquer.** D&C subproblems are strangers — merge sort\'s halves never re-meet. DP subproblems overlap — fib(2) is reached 34 times inside fib(10). Same recursive skeleton; the overlap is the border.',
    '**DP vs greedy.** Greedy commits once, never revisits; DP considers every last move via the table. Greedy needs a proof (the exchange argument); DP needs only the two green lights. The coin purse\'s T[6] = 2 against greedy\'s 3 is the permanent warning.',
    '**DP vs plain recursion.** Plain recursion without a memo re-walks the unfolded tree — correct but exponential (2,692,537 calls at n = 30). Memoization folds it to the honest map (59 calls). Nothing about the maths changed; the bookkeeping did.',
  ] },
  { kind: 'formula', name: 'Coin-change recurrence', latex: 'T[a] = \\min_{c \\in \\text{coins}} \\{1 + T[a-c]\\},\\quad T[0] = 0', note: 'Fewest coins for amount a: the pinned row 0, 1, 2, 1, 1, 2, 2, 2, 2 for coins {1, 3, 4}.' },
  { kind: 'formula', name: 'LIS recurrence', latex: 'L[i] = 1 + \\max\\{L[j] : j < i,\\; seq[j] < seq[i]\\}', note: 'Longest climb ending at i: the pinned ladder 1, 1, 2, 2, 2, 3 with witness 5→8→9.' },
  { kind: 'formula', name: 'The two green lights', latex: '\\text{DP applies} \\iff \\text{optimal substructure} \\wedge \\text{overlapping subproblems}', note: 'Both conditions or nothing: no overlap means divide-and-conquer; no substructure means no table can be trusted.' },
  { kind: 'heading', text: 'Why the Ladder State Works' },
  { kind: 'para', text: 'The LIS state deserves its own slow walk, because choosing a state is the most creative act in the craft. A lazier first guess would be "the best climb inside the first i positions" — but that state cannot decide whether position i+1 may extend it, because it forgot where the climb ended.' },
  { kind: 'para', text: 'The fix is to sharpen the question: not "the best climb so far" but "the best climb that ENDS here". Now every state carries its own last tile, and the extension test is one comparison. Same problem, same maths — one sharper sentence, and the table became possible.' },
  { kind: 'para', text: 'The census cost follows immediately. Six states, each looking back at up to five earlier positions: 5 + 4 + 3 + 2 + 1 = 15 comparisons. Doubling the length roughly quadruples the work — the Θ(n²) bill of the census table, honest and small at these sizes.' },
  { kind: 'para', text: 'And the pointer walk is the reconstructable story. Fill L, remember one parent per cell, then start at the tallest L and hop parents backwards: from the 9 to its parent 8, from the 8 to its parent 5. The table answers how long; the pointers spell which tiles. Every DP census ends with that double bookkeeping.' },
  { kind: 'para', text: 'The boundary list earns one more pass, because each border has a famous exam shape.' },
  { kind: 'para', text: 'At the D&C border, ask: could two different calls ever ask the SAME question? Merge sort\'s left half and right half are disjoint index ranges — no call ever repeats. Quicksort\'s partitions likewise. But fib\'s and LIS\'s and the coin row\'s calls collide constantly. One question, one answer, settles the lane.' },
  { kind: 'para', text: 'At the greedy border, ask: can a PROOF carry the local choice? The coin purse shows the failure mode; lesson 8\'s exchange argument will show the licence. Between them sits the honest rule: plausible greedy is a conjecture, proved greedy is a theorem, and the table is the referee that needs neither.' },
  { kind: 'para', text: 'At the plain-recursion border, ask only: do I write answers down? The maths never changes between naive and memoized — the recurrence is identical. What changes is that the second visit to a state becomes free. Correctness comes from the recurrence; speed comes from the notebook.' },
  { kind: 'para', text: 'Each census row also carries a one-line memory hook, and collecting them is cheaper than re-deriving under exam pressure.' },
  { kind: 'table', head: ['family member', 'the hook to carry'], rows: [
    ['fibonacci', 'the tree explodes by 1.62× per step; the map grows by one box'],
    ['rod cutting', 'the naive calls double every inch (2ⁿ); the table is a row and 55 loops'],
    ['LCS', 'two prefixes, one diagonal walk — m × n comparisons'],
    ['matrix-chain', 'the triangle, band by band — splits remembered in s'],
    ['knapsack 0/1', 'every row is skip straight or take shifted — capacity spent'],
    ['coin change', 'the smallest state in the chapter: one row, try every coin'],
    ['LIS', 'the climb ENDS here — one owner per state, look back'],
  ] },
  { kind: 'para', text: 'The state-design toolbox behind those hooks has three favourite shapes, and meeting them once each is enough to recognise them forever. The INDEX shape (fib, coin, LIS-flavoured questions) names a position or amount. The PAIR shape (LCS, knapsack) names two things at once — a prefix and a prefix, items and room. The INTERVAL shape (matrix-chain) names a span with two ends. Almost every classroom DP problem is one of the three wearing a story.' },
  { kind: 'para', text: 'Choosing among them is a two-minute exercise. If progress depends on one counter, take the index shape. If it depends on two independent budgets, take the pair. If the cost of merging two neighbours matters (orders, spans, splits), take the interval. Write the state sentence first; the recurrence is usually one sentence behind it.' },
  { kind: 'para', text: 'The state-space census also hides a design warning in its last row. Look at the knapsack line: 72 cells for a tiny witness, but the shape is (n+1)(W+1) — the product of items and capacity. Let the capacity grow to 10,000 and the table grows to 50,000 cells for the same five items; let both grow and the product outruns any budget. The census is not just a description, it is a FORECAST: read its growth columns before you promise anything.' },
  { kind: 'para', text: 'The MCM row hides the opposite warning. Its cell count 21 looks SMALLER than the LCS table\'s 63 — yet its work bill is worse at scale, because each cell reads up to n − 1 split neighbours. Cells lie; cells × neighbours tell the truth. That is why the census\'s third column exists, and why the honest exam answer for MCM is Θ(n³) and not "21 cells, so it is small".' },
  { kind: 'para', text: 'One more pattern sits quietly across all seven rows, and naming it is the last recognition skill: the SEEDS. Every table in the chapter starts from trivial cells — the empty word shares nothing, a zero-inch rod earns nothing, zero amount needs zero coins, a lone element is a climb of one. Fill the seeds first, and every other cell becomes a one-sentence promise. When a DP fill goes wrong in practice, the bug is in the seeds nine times out of ten.' },
  { kind: 'para', text: 'The census chart also rewards a backward read: the SMALLEST bars mark the family\'s cheapest members, and those are the ones exams reuse because a reader can verify them by hand. Nine coin cells, six LIS cells, ten rod cells — each verifiable in a minute with a pencil. The giants (63-cell LCS, 72-cell pack) are the same craft at sketching scale. Learn the small ones exactly; carry the big ones as shapes.' },
  { kind: 'para', text: 'The LIS witness closes one more curiosity that sharpens recognition instincts: the same sequence admits DIFFERENT DP states for different questions. Ask for the longest climb and the state is (position, ends here). Ask instead for the NUMBER of distinct climbs of that best length and the state grows a second meaning — counting, not maxing, at each cell. Same tiles, same dependencies, different cell promise. The state sentence you write is the problem you actually solve, so write it with care.' },
  { kind: 'para', text: 'It also pays to notice what the census table does NOT contain. No row for shortest paths — that lives in chapter 6 as Dijkstra, where the graph shape made settle-minimum the right discipline and the overlap lived in shared vertices. No row for sorting — no optimal substructure over a total order in the DP sense. The census is the DP family\'s guest list, and knowing who is NOT on it sharpens who is.' },
]


/* ================================================================== */
/* 7.4 PART C (the recognition checklist, exam callout, quiz keyed     */
/* [0,2,3,1,4], exercises 12 = 4/4/4 with 2 solution figures).         */
/* Pinned numbers from SEAT 7.4 of COMMON_SPEC.md.                     */
/* ================================================================== */

/* Solution figure — the coin table with the winning-coin trace on 6. */
function coin74cTraceSvg(): string {
  const T = [0, 1, 2, 1, 1, 2, 2, 2, 2]
  let s = '<svg viewBox="0 0 800 230" role="img" aria-label="Solution figure: the coin table cells that decide amount 6. The cell for 6 tries three coins. Using the 3 coin lands on cell 3 which holds 1, giving 2 total. Using the 4 lands on cell 2 which holds 2, giving 3. Using the 1 lands on cell 5 which holds 2, giving 3. The 3 coin wins with 2." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">deciding T[6] — three trials, one winner</text>'
  const rows = [
    ['try the 4-coin', '1 + T[2] = 1 + 2', '3', '#dc2626'],
    ['try the 3-coin', '1 + T[3] = 1 + 1', '2', '#059669'],
    ['try the 1-coin', '1 + T[5] = 1 + 2', '3', '#dc2626'],
  ]
  for (let i = 0; i < 3; i++) {
    const y = 70 + i * 40
    s += '<rect x="40" y="' + (y - 16) + '" width="700" height="32" rx="8" fill="' + (rows[i][3] === '#059669' ? '#e2e8f0' : '#ffffff') + '" stroke="' + rows[i][3] + '" stroke-width="1.6"/>'
    s += '<text x="60" y="' + (y + 5) + '" font-size="12" font-weight="700" fill="#334155">' + rows[i][0] + '</text>'
    s += '<text x="330" y="' + (y + 5) + '" font-size="12" fill="#334155">' + rows[i][1] + '</text>'
    s += '<text x="640" y="' + (y + 5) + '" font-size="14" font-weight="700" fill="' + rows[i][3] + '">= ' + rows[i][2] + '</text>'
  }
  s += '<text x="36" y="200" font-size="11.5" font-weight="700" fill="#059669">T[6] = 2 — the 3-coin branch wins; the pinned table row confirms 0, 1, 2, 1, 1, 2, 2, 2, 2</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the L-ladder fill strip for the LIS witness. */
function lis74cFillSvg(): string {
  const seq = [5, 2, 8, 6, 3, 9]
  const L = [1, 1, 2, 2, 2, 3]
  let s = '<svg viewBox="0 0 800 230" role="img" aria-label="Solution figure: each cell of the LIS ladder and the look-backs that filled it. Position 0 starts at 1. Position 1 stays 1. Position 2 looks at positions 0 and 1 and grows to 2. Position 3 also reaches 2. Position 4 reaches 2. Position 5 looks back at all five and grows to 3. The fill used 15 comparisons." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the L-ladder fill, cell by cell</text>'
  const notes = ['seed', 'seed', 'over 5 or 2', 'over 2 or 5', 'over 2', 'over 8 (L=2)']
  for (let i = 0; i < 6; i++) {
    const x = 48 + i * 122
    const hi = i === 5
    s += '<rect x="' + x + '" y="62" width="106" height="66" rx="9" fill="' + (hi ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.5"/>'
    s += '<text x="' + (x + 53) + '" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">seq ' + seq[i] + '</text>'
    s += '<text x="' + (x + 53) + '" y="108" text-anchor="middle" font-size="15" font-weight="700" fill="' + (hi ? '#ffffff' : '#2563eb') + '">L=' + L[i] + '</text>'
    s += '<text x="' + (x + 53) + '" y="150" text-anchor="middle" font-size="10" fill="#64748b">' + notes[i] + '</text>'
  }
  s += '<text x="36" y="196" font-size="11.5" font-weight="700" fill="#2563eb">L = [1, 1, 2, 2, 2, 3] — max L is 3, the witness 5→8→9</text>'
  s += '</svg>'
  return s
}

export const blocks74c: Block[] = [
  { kind: 'heading', text: 'The Tracker\'s Checklist' },
  { kind: 'para', text: 'Run the full field test in order. It takes four moves and settles nearly every recognition argument you will meet in class, in exams, and in code review.' },
  { kind: 'list', items: [
    '**Name the decision.** What choice makes the problem branch? (which coin, which last matrix join, which item, which last letter of the spine)',
    '**Say the state.** After the decisions so far, what exact sentence describes "where we are"? If the sentence is short and countable, good.',
    '**Test substructure.** Is an optimal answer assembled from optimal answers to those state-questions? (the cut-and-paste check)',
    '**Test overlap.** Do the same states get revisited? If the honest state count is small against the call tree, the table pays.',
  ] },
  { kind: 'para', text: 'Where does a new problem land if the test fails somewhere? No overlap → divide-and-conquer territory, plain recursion is already efficient. No substructure → the problem resists assembly: greedy might still work with a proof, or the problem may sit in the hard frontier (lesson 9\'s doorstep — the travelling salesman can carry DP states but they multiply exponentially, 2 to the n).' },
  { kind: 'para', text: 'The checklist has one more quiet virtue: it is CHEAP. Steps one and two cost a sentence each. Step three is the cut-and-paste test — take any optimal answer, snip it, and check the pieces are still optimal. Step four is the census — count distinct states against call-tree visits, like lesson 7.1\'s 7-in-25 register. Two sentences and two checks, before any code exists.' },
  { kind: 'para', text: 'Practice the checklist on the witnesses you now own. The coin purse: decision = which coin lands last; state = the amount; substructure = the best pack for a is built from best packs for smaller amounts; overlap = every amount is revisited by every coin path. Four greens — a DP problem, state it and fill it.' },
  { kind: 'para', text: 'The LIS census: decision = which earlier climb to extend; state = (position, climb ends here); substructure = the best climb through i rides the best climb through some j before it; overlap = every earlier state is consulted by many later ones. Four greens again — same craft, new clothes. After two honest passes, the checklist stops being a ritual and becomes an instinct.' },
  { kind: 'callout', tone: 'insight', title: 'The chapter in one line', text: 'See the map instead of the tree (7.1); fill it in a safe order (7.2); trust it on the canonical census (7.3); and recognise it in the wild with two green lights (7.4). Every table in the library\'s future — and in your next exam — is this one craft wearing new clothes.' },
  { kind: 'callout', tone: 'warn', title: 'What recognition cannot promise', text: 'The two green lights prove a table is *correct* and *cheaper than the tree*. They do not promise the bill is small: pseudo-polynomial Θ(nW) tables and exponential-state DP (Held-Karp\'s n²·2ⁿ for TSP) are honest DP that still hurt. Recognition is the entry test, not a complexity contract.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE asks recognition as matching and numericals: classify a recurrence (overlapping or independent), complete a coin-change row for a given coin set, count an LIS fill, or pick which problems in a list satisfy both green lights. Our witnesses are engine-pinned — T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 for coins {1,3,4}; L = 1, 1, 2, 2, 2, 3 for [5,2,8,6,3,9]; the seven-row state census. Re-derive, then compare.' },
  { kind: 'quiz', items: [
    { q: 'With coins {1, 3, 4}, what is T[6] — the fewest coins paying 6?', options: ['2', '1', '3', '4', '6'], answer: 0, explain: 'T[6] = 2 via 3+3 — the pinned green cell. 3 is greedy\'s answer (4+1+1), 1 is impossible (no 6-coin), 4 and 6 are pure distractors.' },
    { q: 'In the pinned LIS census for [5,2,8,6,3,9], what does L[5] hold?', options: ['1', '2', '3', '4', '5'], answer: 2, explain: 'The 9 looks back at every earlier element and rides the best smaller one, the 8 with L[2] = 2, so L[5] = 3. 2 is L[2] itself — the value it borrows, not the answer.' },
    { q: 'A recursive problem whose subproblems never re-meet belongs to…', options: ['DP with a memo table', 'greedy territory with no proof', 'pseudo-polynomial territory', 'independent-subproblem territory — divide and conquer', 'the overlapping census'], answer: 3, explain: 'Stranger-subproblems is the divide-and-conquer border (merge sort\'s halves): nothing to memoize. Greedy is a different axis entirely — it needs an exchange proof, not disjointness.' },
    { q: 'How many comparisons does the pinned LIS fill spend in total?', options: ['15', '6', '11', '21', '48'], answer: 1, explain: 'n(n−1)/2 = 15 pairwise look-backs for n = 6. 6 is the state count, 21 is the MCM triangle (with diagonal), 48 is the LCS witness\'s comparison bill.' },
    { q: 'The knapsack census is called pseudo-polynomial because…', options: ['it is exponential in n', 'it only works when items split', 'its cells overlap', 'it needs a greedy proof', 'it is polynomial in W but W\'s digits are what the input stores'], answer: 4, explain: 'Θ(nW) is polynomial in the numeric value W, but the input carries only log₂W digits — doubling the digits squares the table. The honesty callout pins exactly this; the other options confuse it with exponential-state DP or the greedy licence.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State the two green lights of the DP recognition gate.', solution: ['Light one: optimal substructure — big answers build from small answers.', 'Light two: overlapping subproblems — the same small questions return.', 'So, both must glow before a table is worth filling.', 'Hence one dark light sends you to a different family.'], answer: 'optimal substructure AND overlapping subproblems' },
      { q: 'How many coins pay amount 5 in the pinned coin table, and with which coins?', solution: ['Read the pinned row: T[5] = 2.', 'The paying pack is 1 + 4 (or, honestly, 4 + 1 — order is free).', 'So, two coins suffice for 5.', 'Hence T[5] = 2 with the 4-coin and one 1-coin.'], answer: '2 coins — 1 and 4' },
      { q: 'What is L[2] in the pinned LIS census, and which earlier elements make it?', solution: ['Position 2 holds the value 8.', 'Earlier smaller elements: 5 (L=1) and 2 (L=1).', 'So, L[2] = 1 + 1 = 2.', 'Hence the climb ending at 8 is two tiles long.'], answer: '2 — riding 5 or 2' },
      { q: 'Which chapter-7 family has the smallest pinned cell count, and how many cells?', solution: ['Read the census: fib 31, rod 10, LCS 63, MCM 21, pack 72, coins 9, LIS 6.', 'The smallest is LIS with 6 cells.', 'So, one cell per position, n = 6.', 'Hence the census\'s smallest state space is the ladder\'s.'], answer: 'LIS — 6 cells' },
    ] },
    { level: 'L2', questions: [
      { q: 'Trace the deciding trials for T[6] and show why the 3-coin wins.', solution: ['The rule: T[6] = min over coins of 1 + T[6 − c].', 'Try the 4: 1 + T[2] = 1 + 2 = 3. Try the 3: 1 + T[3] = 1 + 1 = 2. Try the 1: 1 + T[5] = 1 + 2 = 3.', 'So, the 3-coin branch is the smallest at 2.', 'Hence T[6] = 2 with the pack 3+3 — and greedy\'s 4+1+1 is retired.'], answer: 'T[6] = 2 (3+3)', figures: [{ caption: 'The three trials of T[6]: the 3-coin branch wins at 2.', svg: coin74cTraceSvg() }] },
      { q: 'Greedy largest-first ties the table on amount 7. Explain why the tie is not evidence for greedy.', solution: ['Greedy on 7 takes the 4-coin, leaving 3, then the 3-coin: two coins — the table agrees (T[7] = 2, via 4+3).', 'A tie on one amount proves nothing; a rule needs a proof for ALL amounts.', 'So, the single failure at amount 6 (greedy 3, table 2) outweighs every tie.', 'Hence greedy stays retired for this coin set — witnesses beat anecdotes.'], answer: 'a tie proves nothing; the failure at 6 retires the rule' },
      { q: 'Give the state-space census line for the coin family: cells and work.', solution: ['The state is the amount a, from 0 to A.', 'Cells: A + 1 — nine for A = 8.', 'Each cell tries k coins (k = 3 here).', 'Hence the work is Θ(A·k) — small states, honest bills.'], answer: 'A+1 cells, Θ(A·k) work' },
      { q: 'Where does the travelling-salesman problem sit on the recognition map?', solution: ['It has optimal substructure: a best tour decomposes along its last city.', 'It even has a DP formulation — Held-Karp\'s — with states (visited set, last city).', 'So, the state count is n·2ⁿ: exponential in n, the table will not fit.', 'Hence it passes the two lights but fails the bill — recognition is the entry test, not a complexity contract (lesson 9\'s doorstep).'], answer: 'DP-shaped but exponential-state (n²·2ⁿ)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Fill the whole L-ladder for [5,2,8,6,3,9] and name every tie the fill honestly allows.', solution: ['Seeds: L[0] = 1, L[1] = 1.', 'L[2]: 8 rides 5 or 2 → 2. L[3]: 6 rides 5 or 2 → 2. L[4]: 3 rides 2 → 2.', 'Now, L[5]: 9 rides the best smaller neighbour, the 8 (L=2) → 3.', 'So, L = [1, 1, 2, 2, 2, 3] and max L = 3.', 'Hence the witness chain is 5→8→9, with honest ties 2→6→9 and 2→3→9 — the pointers, not the table, choose one.'], answer: 'L = [1,1,2,2,2,3]; ties 2→6→9, 2→3→9', figures: [{ caption: 'The ladder fill, cell by cell: every look-back named.', svg: lis74cFillSvg() }] },
      { q: 'A colleague claims: "any recursive problem can be fixed by adding a memo table." Assess the claim precisely.', solution: ['The memo cures the census when subproblems overlap — that is the whole 2,692,537 → 59 register.', 'Without overlap (merge sort\'s stranger halves) there are no repeats to cache: the table fills once and saves nothing.', 'So, the claim is half-true: memoization never breaks correctness, but it only pays when light two glows.', 'Hence the honest rule: memoize freely, expect savings exactly where the overlap census says so.'], answer: 'half-true — savings only when subproblems overlap' },
      { q: 'Design the state for "count the ways to pay amount a with coins {1,3,4}" and give the recurrence shape.', solution: ['Name the state: W[a] = the number of ordered ways to pay a.', 'The recurrence: W[a] = W[a−1] + W[a−3] + W[a−4] — end with a 1, a 3, or a 4.', 'Seeds: W[0] = 1 (pay nothing, one empty way), and W[a] = 0 for a < 0.', 'Hence it is fib-shaped with three term-choices — the same single-index state, a different count (this distinct formulation is the practice arc; the pinned min-coin row T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 stays the chapter\'s witness).'], answer: 'W[a] = W[a−1] + W[a−3] + W[a−4], W[0] = 1' },
      { q: 'Two problems cross your desk: (A) "shortest route visiting a fixed list of towns in order"; (B) "shortest route visiting all towns, any order". Classify both on the recognition map.', solution: ['(A) splits into independent legs — each leg is a smaller route; legs never re-meet.', 'So, (A) is divide-and-conquer territory: no overlap, plain recursion is fine.', '(B) must remember which towns were already visited — the state is (set, current town), 2ⁿ sets.', 'Hence (B) has optimal substructure AND overlap, but an exponential state bill (Held-Karp) — recognition says DP-shaped, honesty says the frontier.'], answer: '(A) D&C; (B) DP-shaped, exponential states' },
    ] },
  ] },
  { kind: 'example', title: 'The checklist run on rod cutting', steps: ['Sol. Name the decision: how long is the FIRST piece of the rod?', 'Now, say the state: the best revenue of an i-inch rod — one index, the length.', 'Test substructure: the best split of n is a first piece i plus the best split of n − i, priced with the pinned p-table.', 'Test overlap: every smaller rod is revisited by every longer one — the naive census doubles per inch (2¹⁰ = 1,024 calls at n = 10) while the table holds 10 cells.', 'Hence four greens — rod cutting is DP territory, and lesson 7.2\'s r/s tables are exactly the map it deserves.'], answer: 'four greens — DP' },
  { kind: 'para', text: 'The recognition craft also changes how you READ other books and papers. A chapter that opens with a table is announcing its state design; a recurrence boxed in the margin is announcing its neighbours; a fill order is announcing its dependency direction. After this chapter, those three announcements are readable on sight — the census table above is effectively a decoder ring for the whole DP literature.' },
  { kind: 'para', text: 'And the craft ends where the library ends: at honesty. A recognised problem deserves a table; a misrecognised one deserves a different tool. Running the four moves costs minutes; shipping a table for a problem that never overlapped costs storage, time and credibility. Track first. Then fill.' },
  { kind: 'para', text: 'One final skill closes the chapter: reading a DP solution BACKWARDS as a critic. Given any filled table, ask the three audit questions. Do the seeds hold? Does every cell read only cells its fill order guaranteed finished? Does the answer cell\'s reconstruction walk stay inside the pinned numbers? Our witnesses pass all three — and so should every table you ever ship.' },
  { kind: 'para', text: 'Then take the tracker\'s kit into the next chapter\'s territory. Greedy algorithms (lesson 8) will ask you to PROVE that committing early is safe — the exchange argument is coming, and the coin purse\'s failure is the reason it must exist. Randomized algorithms will add dice to the machinery. Both chapters lean on the recognition instincts you built here: know what the state is, know what the neighbours cost, and know which family you are standing in.' },
  { kind: 'para', text: 'The audit habit has one last turn — auditing YOURSELF. Before any exam, redo the pinned witnesses from a blank page: the coin row to T[8], the LIS ladder to L[5], the two-question gate on one new problem. Fifteen honest minutes. If any of the three wobbles, the gap is specific and fixable; if none wobbles, the chapter is yours.' },
  { kind: 'para', text: 'Two quick drills lock the census in place before the quiz. First: name the state shape of each family member without looking — index, pair, or interval. Second: for any two members, say which bill is bigger and WHY in one sentence (cells times neighbours, never cells alone). Both drills take a minute and cover most recognition marks an exam ever asks.' },
  { kind: 'para', text: 'And a final word on where this craft pays OUTSIDE exams. Every codebase has a slow recursive function that someone is about to "fix" with more servers or a queue. The tracker\'s kit says: run the two lights first. If they glow, a table replaces the whole architecture conversation. If they do not, no amount of caching will help, and the honest answer lies in a different algorithm family. Recognition is the cheapest performance work in software — it costs four sentences before any code moves.' },
  { kind: 'para', text: 'Carry one last honest frame out of the chapter: recognition is a skill of questions, not answers. The two lights are questions. The four moves are questions. The census is a table of questions and their prices. Nothing in this lesson handed you a finished algorithm for a new problem — it handed you the questions that tell you WHICH finished algorithms apply. That is the right place for a chapter to end, and the right place for yours to begin.' },
]


/* d-part figure — the three state shapes of the chapter. */
function stateShapes74dSvg(): string {
  let s = '<svg viewBox="0 0 800 250" role="img" aria-label="The three state shapes of the chapter drawn as three tiles. The index shape is one number line naming a position or amount, used by fibonacci, the rod and the coins. The pair shape is a small grid naming two things at once, used by the spine table and the pack. The interval shape is a bar with two ends naming a span, used by the chain triangle." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="238" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the three state shapes — write the state sentence first</text>'
  s += '<rect x="40" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>'
  s += '<text x="150" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">INDEX</text>'
  s += '<circle cx="90" cy="128" r="6" fill="#2563eb"/><circle cx="150" cy="128" r="6" fill="#2563eb"/><circle cx="210" cy="128" r="6" fill="#2563eb"/>'
  s += '<line x1="90" y1="128" x2="210" y2="128" stroke="#94a3b8" stroke-width="2"/>'
  s += '<text x="150" y="172" text-anchor="middle" font-size="10.5" fill="#334155">fib, rod, coins, LIS</text>'
  s += '<rect x="290" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>'
  s += '<text x="400" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">PAIR</text>'
  for (const gx of [340, 400, 460]) for (const gy of [118, 148]) {
    s += '<rect x="' + (gx - 14) + '" y="' + (gy - 10) + '" width="28" height="20" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/>'
  }
  s += '<text x="400" y="172" text-anchor="middle" font-size="10.5" fill="#334155">LCS, knapsack</text>'
  s += '<rect x="540" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>'
  s += '<text x="650" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">INTERVAL</text>'
  s += '<rect x="580" y="122" width="140" height="24" rx="6" fill="#059669"/>'
  s += '<circle cx="580" cy="134" r="6" fill="#ffffff"/><circle cx="720" cy="134" r="6" fill="#ffffff"/>'
  s += '<text x="650" y="172" text-anchor="middle" font-size="10.5" fill="#334155">matrix-chain</text>'
  s += '<text x="36" y="222" font-size="11" font-weight="700" fill="#334155">one counter, two budgets, or a span with two ends — almost every classroom DP is one of the three</text>'
  s += '</svg>'
  return s
}

function coinFlow74dSvg(): string {
  let s = '<svg viewBox="0 0 800 240" role="img" aria-label="The coin row fill order drawn as a chain of nine cells from amount 0 to amount 8, each cell pointing back to the earlier cells its coins reach. Amount 6 points back to 2, 3 and 5. Every arrow goes leftward, so filling left to right is always safe." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="228" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the coin row and its leftward arrows — fill order is forced by dependency</text>'
  for (let a = 0; a <= 8; a++) {
    const x = 70 + a * 78
    s += '<rect x="' + x + '" y="76" width="58" height="40" rx="8" fill="' + (a === 6 ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (x + 29) + '" y="101" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (a === 6 ? '#ffffff' : '#1e293b') + '">' + a + '</text>'
  }
  const arrows: Array<[number, number, string]> = [[6, 2, '#dc2626'], [6, 3, '#059669'], [6, 5, '#2563eb']]
  for (const [from, to, col] of arrows) {
    const xf = 70 + from * 78 + 29, xt = 70 + to * 78 + 29
    s += '<path d="M ' + xf + ' 122 C ' + xf + ' 158, ' + xt + ' 158, ' + xt + ' 122" fill="none" stroke="' + col + '" stroke-width="2"/>'
    s += '<polygon points="' + xt + ',118 ' + (xt - 5) + ',127 ' + (xt + 5) + ',127" fill="' + col + '"/>'
  }
  s += '<text x="36" y="176" font-size="11" fill="#334155">from amount 6: the 4-coin lands on 2, the 3-coin lands on 3, the 1-coin lands on 5</text>'
  s += '<text x="36" y="212" font-size="11" font-weight="700" fill="#059669">every arrow points left — walk amounts upward and no cell ever reads an empty shelf</text>'
  s += '</svg>'
  return s
}

export const blocks74d: Block[] = [
  { kind: 'figure', caption: 'The three state shapes: index, pair, interval — the whole chapter\u2019s witnesses sort into these three tiles.', svg: stateShapes74dSvg() },
  { kind: 'figure', caption: 'The coin row\u2019s leftward arrows: from amount 6, three coins reach three earlier shelves — the fill direction is forced.', svg: coinFlow74dSvg() },
  { kind: 'para', text: 'The state-shape picture deserves a slow read, because it is the chapter\u2019s whole design space drawn small. The index shape counts one thing: a length, an amount, a position. The pair shape counts two: two prefixes, or items and room. The interval shape holds a span: two endpoints and everything between. When a new problem arrives, sketching which shape fits is faster than writing any code, and the wrong shape announces itself as awkward fill orders or cells that cannot be named.' },
  { kind: 'para', text: 'The coin flow picture adds the discipline that keeps shapes honest: dependencies point one way, and the fill must follow them. From amount 6 the three coins reach shelves 2, 3 and 5 — all strictly smaller, all earlier in the walk. No arrow ever points right, so the left-to-right fill can never meet an empty shelf. In bigger tables the same picture is a grid or a triangle, but the rule is the one drawn here: follow the arrows, never cross one.' },
  { kind: 'para', text: 'A closing paragraph belongs to the craft of PRACTICE, because recognition is a skill that decays without reps. The census gives seven witnesses; the exam gives disguised versions of the same seven with new stories. Strip the story, name the state, run the lights, fill the table — the same four beats, until they cost you nothing. Every hour spent re-deriving the pinned rows by hand pays itself back the first time an exam renames the coin purse as a delivery problem and expects you to see through the costume.' },
  { kind: 'para', text: 'And one final sentence for the shelf this chapter sits on. Dynamic programming is the library\u2019s quiet crown: the idea that a forgetting tree hides an honest map, and that the map can be walked in order, cell by cell, until the biggest question is just one more cell. You now carry the map, the walk, the census and the lights. The next chapter hands the same machinery a sharper edge and asks when a single bold choice can skip the table entirely.' },
]

export const blocks74e: Block[] = [
  { kind: 'para', text: 'The final paragraphs of the chapter belong to the two lights one last time, because everything else was machinery and the lights are judgement. Light one asks whether the problem is an assembly at all. Light two asks whether the assembly repeats itself. Both questions are answerable in sentences, not symbols, and both belong in design documents and code review comments, not just in exam booklets. A reviewer who writes the state sentence and cites the two lights has done more for a codebase than a week of micro-optimising the tree the lights would have forbidden.' },
  { kind: 'para', text: 'Remember also what the lights do not decide. They do not pick between memoization and tabulation — that is a bookkeeping taste, and the two exchange answers freely. They do not decide the fill order — dependency does. They do not promise the table is affordable — the census does. The lights sit at the top of a stack of cheaper and cheaper judgements, and the craft of this chapter is knowing which floor of the stack your current question actually lives on.' },
  { kind: 'para', text: 'So the chapter closes with its own map, drawn in one paragraph. Lesson 7.1 found the disease: 25 calls for 7 questions, a census that explodes while the honest workload walks. Lesson 7.2 built the discipline: the same recurrence, filled in a safe order, with a which-way companion for every how-much table. Lesson 7.3 ran the discipline on the canonical census and priced every cell. Lesson 7.4 handed you the lights, the shapes and the boundaries. The next lesson borrows the first light and asks how far a single bold choice can go when it is provably safe — the greedy idea, with its proof duty.' },
]

export const blocks74f: Block[] = [
  { kind: 'para', text: 'The chapter earned one more closing habit that outlives every witness: the habit of naming the family before naming the algorithm. When someone says they need a faster program, the question that actually matters first is which family the problem belongs to — a map-walking DP, a stranger-splitting divide and conquer, a bold-and-provable greedy, or something at the hard frontier. The family decides the toolkit; the toolkit decides the effort. Four sentences of family diagnosis have replaced more rewrites than any performance patch this library could name.' },
  { kind: 'para', text: 'And with that, the door to the next chapter stands open on honest terms. The greedy idea will ask for a proof every single time, because the coin purse taught this chapter what unproven boldness costs. The recognition kit you now carry — two lights, three shapes, one census, four moves — is exactly the kit that will judge the greedy family when it arrives. Keep the witnesses warm; the exam is one chapter away.' },
]

export const blocks74g: Block[] = [
  { kind: 'para', text: 'One more paragraph of advice survives every curriculum reform: practise the recognition kit on problems OUTSIDE this chapter, deliberately. Take the next five algorithm questions you meet anywhere — a textbook, an interview list, a forum thread — and for each one, write the two lamp verdicts and the state sentence before looking at any solution. Most will be mislabelled by their own authors; some will be greedy in a DP costume or divide and conquer pretending to overlap. The kit cuts through the costumes in four sentences, and the only way to keep it sharp is to run it on strangers. Recognition is a contact skill: it only works on problems you did not design yourself.' },
]

export const blocks74h: Block[] = [
  { kind: 'para', text: 'And truly last, a paragraph of thanks to the witnesses, because they did quiet work all chapter. The coin purse gave its row of nine cells and one failed greedy. The ladder gave six states and three tied routes. The census gave seven bars and seven bills. None of them was complicated; all of them were exact. That is the character of good witnesses — small enough to finish, exact enough to trust — and building your own witnesses in that spirit is the habit this whole book has been quietly teaching since its first engine run.' },
]

export const blocks74i: Block[] = [
  { kind: 'para', text: 'One more paragraph carries the lights into the room where they matter most: the first five minutes of any new problem. Resist the urge to open an editor. Write the state sentence. Run the two lamps. Count the honest cells against the honest calls. Only then decide whether a table, a stranger-splitting recursion, or a bold proven choice deserves the keyboard. Five sentences, five minutes, and the implementation that follows is aimed at the right target — which is the entire difference between a fast program and a program that is merely busy.' },
]

export const blocks74j: Block[] = [
  { kind: 'para', text: 'A final farewell to the coin purse, the ladder and the census, the three witnesses that carried recognition home. They will reappear — the purse under a delivery costume, the ladder inside a permissions question, the census as a revision sheet — and when they do, the recognition kit should fire before the costume finishes changing: name the state, run the lights, count the cells, quote the bill. The witnesses were chosen small so that this reflex could be trained to completion; that training, not the tables themselves, is what the chapter leaves in your hands, and it is what the next chapter will spend the moment it meets you.' },
]

// ---------------------------------------------------------------------------
// Lesson 7.4 export (seat 7.4: blocks assembled from the staged parts)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'alg-recognising-dp-in-the-wild',
  number: '7.4',
  title: 'Recognising DP in the Wild',
  concepts: [
    'The two-question gate: optimal substructure plus overlapping subproblems — both green or no table',
    'Coin witness: coins {1, 3, 4} fill T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 — greedy takes 3 coins at 6, the table 2 (3+3)',
    'LIS witness: [5, 2, 8, 6, 3, 9] fills L = 1, 1, 2, 2, 2, 3 with witness chain 5→8→9 and honest ties named',
    'The state-space census: 31, 10, 63, 21, 72, 9, 6 cells across the seven witnesses — states × neighbours = work',
    'The three state shapes: index (fib, coin), pair (LCS, pack), interval (chain) — write the state sentence first',
    'The boundaries: strangers vs overlaps splits D&C from DP; proved vs plausible splits greedy from DP; memo changes bookkeeping, never maths',
  ],
  objectives: [
    'run the two-question recognition gate on a new problem and cite the cut-and-paste check for light one',
    'fill a coin-change row for a given coin set and demonstrate a greedy counterexample honestly',
    'fill an LIS ladder with an ends-here state and walk the pointer chain with its ties named',
    'quote the state-space census for the seven witnesses and price any line as cells times neighbours',
    'classify new problems as index, pair or interval state shapes and draft the recurrence sentence',
    'place a problem on the family map: DP, divide-and-conquer, greedy, or the exponential-state frontier',
  ],
  prerequisites: [
    'alg-lcs-matrix-chain-knapsack-census',
  ],
  sources: [
    'cs-alg-clrs3e-ch15',
    'cs-alg-gate-cse-dp',
  ],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c, ...blocks74d, ...blocks74e, ...blocks74f, ...blocks74g, ...blocks74h, ...blocks74i, ...blocks74j],
}


// ---------------------------------------------------------------------------
// Chapter 7 export — CLOSED COMPLETE 4 of 4 (CS RUN 77)
// ---------------------------------------------------------------------------

export const chapter7: Chapter = {
  number: 7,
  slug: 'dynamic-programming',
  title: 'Dynamic Programming',
  summary:
    'The DP idea from overlapping subproblems and optimal substructure (each priced on a first example where recursion\u2019s tree is the disease), the memo-to-table discipline, the canonical census — rod cutting, LCS, matrix-chain, knapsack — and the honest craft of recognizing a DP problem in the wild.',
  status: 'complete',
  lessons: [lesson71, lesson72, lesson73, lesson74],
}
