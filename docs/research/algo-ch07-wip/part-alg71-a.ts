import type { Block } from '../../../src/data/library/types'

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
    nodes.push({ k, x: 0, y: 62 + d * 56, d, rep })
    if (parent >= 0) edges.push([parent, idx])
    if (k < 2) {
      nodes[idx].x = 55 + leafCursor * 95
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
  const rowY0 = 74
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
  { kind: 'callout', tone: 'key', title: 'The seven-in-twenty-five fact', text: 'The fib(6) tree makes 25 calls but contains only 7 distinct subproblems. That gap — 25 calls for 7 questions — is overlapping subproblems made visible. The naive/memo ratio grows with n: at fib(10) the forgetting tree makes 177 calls while a memoized one makes 19; at fib(30) it is 2,692,537 calls against 59. Same question, same maths, different bookkeeping.' },
  { kind: 'para', text: 'One more thing before we count the damage. The repeats are not rare. They are *everywhere*. In the fib(10) tree the poor fib(2) helper gets invoked **34 times**. Hold that number. It returns when we price the waste properly.' },
  { kind: 'heading', text: 'Reading the Tree Like a Tracker' },
  { kind: 'para', text: 'Look again at the tree figure, row by row. The top row holds one bubble: the question you actually asked. The second row holds two: its two children. The third row already holds four — and here the sickness starts, because two of them are the **same** bubble drawn twice.' },
  { kind: 'para', text: 'Walk one repeat to its root. The fib(3) on the left reached the tree through fib(5). The fib(3) on the right arrived through the other child of the top. Two completely different journeys through the tree landed on the identical question. That is what *overlap* means, drawn in ink.' },
  { kind: 'para', text: 'Now read the ledger the same way. fib(3) appears 3 times, fib(2) appears 5 times, fib(1) appears 8 times. The counts walk the fibonacci ladder **backwards**: 1, 1, 2, 3, 5, 8, reading from the top helper down to the seeds. That shape is not a coincidence — it is the census recurrence wearing a pattern.' },
  { kind: 'para', text: 'A tiny question to test yourself before moving on. If the tree of fib(6) has 25 bubbles, how many does the tree of fib(7) have? The ladder says 1 + 25 + 15 = 41. Can you guess the map? It has 8 boxes — one more, always. The tree explodes; the map politely grows by one.' },
  { kind: 'callout', tone: 'note', title: 'Tree versus map, in one breath', text: 'The tree of fib(n) makes C(n) calls and C(n) explodes by about 1.62× per step. The map of fib(n) holds n + 1 boxes and grows by exactly one box per step. The whole chapter lives in that gap.' },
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
