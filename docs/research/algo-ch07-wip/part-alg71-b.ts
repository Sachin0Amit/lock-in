import type { Block } from '../../../src/data/library/types'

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
  s += '<text x="470" y="296" font-size="11" font-weight="700" fill="#dc2626">C(10) = 177 calls — the top bar is 177 times taller than the first</text>'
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
    s += '<line x1="' + xa + '" y1="' + (ya + 15) + '" x2="' + xb + '" y2="' + (yb - 15) + '" stroke="#c2410c" stroke-width="0" />'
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
  { kind: 'derivation', title: 'The naive call census, priced from the recurrence', steps: [
    { label: 'The rule', explanation: 'Each call spawns two children, so the census obeys $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0) = C(1) = 1$.' },
    { label: 'Now,', explanation: 'walk the small rungs: $C(2) = 3$, $C(3) = 5$, $C(4) = 9$, $C(5) = 15$, $C(6) = 25$ — the 25 bubbles of our tree.' },
    { label: 'So,', explanation: 'the ladder keeps climbing by the same style: $C(10) = 177$, then $C(15) = 1{,}973$, $C(20) = 21{,}891$.' },
    { label: 'Hence', explanation: 'at $n = 25$ the forgetting tree makes $242{,}785$ calls and at $n = 30$ it makes $2{,}692{,}537$ calls — for a function whose whole answer is a number under a million.' },
  ] },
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
  { kind: 'callout', tone: 'honesty', title: 'The naive function is not wrong', text: 'Nothing about fib(n) = fib(n−1) + fib(n−2) is incorrect. It returns the right number every time. Its sin is bookkeeping, not truth: it forgets. Honest tools keep this distinction sharp — the disease is never "bad maths", it is repeated work.' },
  { kind: 'heading', text: 'The Sticky Note Cure' },
  { kind: 'para', text: 'The cure costs one idea. Give the helper a **sticky note**. Before doing any job, it glances at the note. Finished job on the note? Answer instantly, zero work. Missing? Do the job **once**, then write the answer on the note. That is all. The trick has a name: **memoization**.' },
  { kind: 'figure', caption: 'The memoized walk for fib(6): 5 misses that do the real work, 2 seed hits, 4 cache hits — 11 calls total.', svg: fib71bCacheSvg() },
  { kind: 'para', text: 'Now count the memoized calls. For fib(n) there are only **n + 1 different questions** (fib(0) up to fib(n)). Each is *missed* and *worked* exactly once — that is n − 1 misses above the seeds. The two seed questions fib(0) and fib(1) are answered by **hits**. And every *second* visit to any subquestion is a hit: there are n − 2 of those. Add them up.' },
  { kind: 'derivation', title: 'The memoized call census: exactly 2n − 1', steps: [
    { label: 'The parts', explanation: 'calls = misses $+$ seed hits $+$ repeat hits $= (n-1) + 2 + (n-2)$.' },
    { label: 'Now,', explanation: 'simplify: $(n-1) + (n-2) + 2 = 2n - 1$.' },
    { label: 'So,', explanation: 'at $n = 6$ the memoized walk makes $11$ calls (our figure above shows every one), at $n = 10$ it makes $19$, at $n = 30$ it makes $59$.' },
    { label: 'Hence', explanation: 'the whole census is **linear** — $2n-1$ calls against the naive $2{,}692{,}537$ at $n=30$: a $45{,}636\\times$ reduction for the price of one sticky note.' },
  ] },
  { kind: 'callout', tone: 'key', title: 'The ratio register', text: 'n = 10: 177 naive calls vs 19 memo calls, about 9.3×. n = 30: 2,692,537 vs 59, about 45,636×. The gap does not grow politely — it explodes, because the naive side climbs by φ every step while the memo side climbs by 2.' },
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
  { kind: 'callout', tone: 'note', title: 'One sentence to keep', text: 'The naive tree grows by φ every step; the memoized map grows by one box every step; everything this chapter does is the difference between those two curves.' },
  { kind: 'para', text: 'The memo walk also has a shape on the map worth reading. Every box is ENTERED many times but WORKED once. The first entry is the miss: the box computes itself, reads its two parents\' boxes, and writes. Every later entry is the hit: one glance, one return. So the map\'s work is a simple sum — one computation per box plus one glance per arrow. For fib(6): 7 boxes worked, 10 arrows glanced, plus the two seed hits, and the total lands at the pinned 11 calls.' },
  { kind: 'para', text: 'That box-and-arrow accounting generalizes instantly, and it is the honest reason memoization is called linear here. Boxes: n + 1. Arrows: 2 per internal box, about 2n. Total work: proportional to n, the size of the map itself. You cannot do better than touching every box once — the map IS the problem. When a solver matches the size of the honest problem, it has reached the floor.' },
  { kind: 'para', text: 'And what does the memo cost in return? Storage for n + 1 answers — one small array. That is the whole trade: n + 1 cells of memory against 2,692,537 minus 59 calls of time at n = 30. Memory buys time at an exchange rate no bank offers, and the rate IMPROVES as n grows, because the naive side compounds while the memo side only walks.' },
  { kind: 'para', text: 'The collapse from tree to map also explains a phrase you will meet everywhere: "the subproblem graph". Textbooks draw DP as a graph because the graph is the truth the tree only exaggerates. Its nodes are the states; its edges are the dependencies; its size is the honest cost. Lesson 7.2 will fill that graph in a chosen order, lesson 7.3 will grow it in three shapes, and lesson 7.4 will ask you to BUILD it for new problems. Everything downstream is this picture.' },
  { kind: 'para', text: 'Take one concrete comparison away. Tree of fib(6): 25 bubbles, 24 branches, depth 6, census exploding by 1.62 per level. Map of fib(6): 7 boxes, 10 arrows, work one-plus-arrows. Both are correct pictures of the same recurrence; only one of them fits on a napkin at n = 30. Draw the napkin version.' },
]
