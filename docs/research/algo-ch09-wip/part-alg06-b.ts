import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part B.     */
/* Second half: the promise table, the ratio ladder (body figure 6), the   */
/* harmonic family, approximation schemes, the honest close, the exam     */
/* corner, the five-item quiz (pinned key [0, 3, 1, 0, 4]) and the        */
/* formula cards. Same pinned registers as part A; nothing new is         */
/* asserted beyond H_1..H_6 and ln 1..ln 6, computed before prose.        */
/* Historical dates are taken only from the on-disk Skiena TSP catalog    */
/* (DFJ54, Chr76, RSL77, Aro98, Mit99) and the Concorde census it quotes. */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the ratio ladder: 4/3, 1.5, ln 6, the promise 2, and     */
/* H_6, each drawn to scale against "1 = perfect".                          */
function ratioLadderSvg(): string {
  const W = 620, H = 334
  const xOf = (v: number) => 120 + (v - 1) * 200
  const rungs = [
    { label: 'five-ring cover: 4 pins against the optimum 3', v: 4 / 3, text: '4/3 = 1.33', c: '#059669', tag: 'witnessed' },
    { label: 'square doubled walk: 24 against the optimal tour 16', v: 1.5, text: '1.5', c: '#059669', tag: 'witnessed' },
    { label: 'logarithm rung at n = 6 (the set-cover family)', v: 1.791759, text: 'ln 6 = 1.791759', c: '#2563eb', tag: 'logarithm' },
    { label: 'the constant promise for vertex cover and metric TSP', v: 2, text: '2', c: '#334155', tag: 'promise' },
    { label: 'set-cover promise at n = 6: H₆ = 49/20', v: 2.45, text: '2.45', c: '#7c3aed', tag: 'promise' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The ratio ladder: every witnessed ratio sits under its promise</text>`
  const base = 70 + rungs.length * 42
  out += `<line x1="120" y1="${base}" x2="430" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const t of [1, 1.5, 2, 2.5]) {
    out += `<line x1="${xOf(t)}" y1="${base}" x2="${xOf(t)}" y2="${base + 5}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${xOf(t)}" y="${base + 16}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="${xOf(1)}" y="${base + 32}" font-size="10.5" fill="#64748b">ratio to the optimum: 1 means perfect, 2 means twice as costly</text>`
  rungs.forEach((r, i) => {
    const y = 56 + i * 42
    out += `<text x="120" y="${y}" font-size="11" fill="#334155">${r.label}</text>`
    out += `<rect x="120" y="${y + 6}" width="${(xOf(r.v) - 120).toFixed(1)}" height="18" rx="4" fill="${r.c}"/>`
    out += `<text x="${(xOf(r.v) + 8).toFixed(1)}" y="${y + 19}" font-size="11" font-weight="700" fill="${r.c}">${r.text}</text>`
    const tagFill = r.tag === 'witnessed' ? '#dcfce7' : r.tag === 'logarithm' ? '#dbeafe' : '#fef9c3'
    const tagInk = r.tag === 'witnessed' ? '#047857' : '#1e293b'
    out += pill06b(462, y + 4, r.tag, tagFill, tagInk)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A ladder of five horizontal bars measured from a ratio of 1, meaning perfect. The five-ring cover scores 1.33. The square doubled walk scores 1.5. The logarithm rung at n equal to 6 is 1.791759. The constant promise for vertex cover and metric TSP is 2. The set-cover promise at n equal to 6 is 2.45. The witnessed bars are shorter than their promise bars.">${out}</svg>`
}

export const blocks06b: Block[] = [
  { kind: 'para', text: 'Four games are on the table. Before we go further, let us lay them side by side. Same lesson, same idea: a fast recipe, a sizing stick, and a promise that the answer sits under the ceiling.' },
  { kind: 'heading', text: 'The Four Games on One Card' },
  { kind: 'table', caption: 'Every number is our engine\'s, computed on the pinned witnesses before any prose was written.', head: ['game', 'fast recipe', 'our witness', 'recipe returned', 'true optimum', 'ratio on our witness', 'promise'], rows: [
    ['vertex cover, five-ring', 'cover by matching', 'C5: 5 ropes in a ring', 'matching 2, cover 4', 'optimum 3', 'ratio 4/3', '2'],
    ['vertex cover, triangle', 'cover by matching', '3 ropes', 'matching 1, cover 2 = optimum 2', '2 pins', '1 (perfect)', '2'],
    ['TSP, triangle inequality', 'double-tree tour', 'square with sides of 4', 'MST 12, doubled 24, shortcut 16 = optimal', 'tour 16', 'ratio 1.5 < 2 for the walk; 1 for the tour', '2'],
    ['set cover', 'greedy: most new elements', '6 chores, 4 friends', '[{1,2,3,4},{3,4,5,6}] = 2 sets', '2 sets', '1 (perfect)', 'at most H₆ = 49/20 = 2.45 on 6 chores'],
    ['0/1 knapsack', 'density greedy', 'bag of 10, four boxes', 'joy 18', '0/1 optimum 20', '20/18 = 10/9 against the greedy', 'none: no constant promise'],
  ] },
  { kind: 'para', text: 'Read the last column first. Two games carry the constant promise 2. One game carries a promise that grows like a logarithm. One recipe carries no promise at all. Now read the "ratio on our witness" column. On every single witness the recipe did better than its promise demanded.' },
  { kind: 'figure', caption: 'The ratio ladder, drawn to scale from 1 (perfect) upwards. The five-ring cover sits at 4/3, the square doubled walk at 1.5, the logarithm rung at n = 6 is ln 6 = 1.791759, the constant promise for vertex cover and metric TSP is 2, and the set-cover promise at n = 6 is H₆ = 49/20 = 2.45.', svg: ratioLadderSvg() },
  { kind: 'para', text: 'The ladder teaches two things at once. First, a witnessed ratio is a fact about one input. A promise is a fact about every input. Second, the heights differ. Vertex cover and metric TSP promise a flat 2 forever. Set cover promises a number that creeps up with the input, along the logarithm.' },

  { kind: 'heading', text: 'The Harmonic Family Climbs Like a Logarithm' },
  { kind: 'para', text: 'Why should anyone feel safe with a promise that grows? Because of the *speed* of the growth. The harmonic numbers add ever-thinner blocks: one whole, one half, one third, and so on. The table shows the first six, next to their logarithms.' },
  { kind: 'table', caption: 'Harmonic numbers against natural logarithms: the gap creeps down towards 0.5772 and never comes close to the heights the harmonic stack itself reaches.', head: ['n', 'Hₙ (harmonic stack)', 'ln n', 'Hₙ − ln n'], rows: [
    ['1', '1.0000', '0', '1.0000'],
    ['2', '1.5000', '0.693147', '0.806853'],
    ['3', '1.8333', '1.098612', '0.734721'],
    ['4', '2.0833', '1.386294', '0.6970'],
    ['5', '2.2833', '1.609438', '0.6739'],
    ['6', '2.4500 = 49/20', '1.791759', '0.6582'],
  ] },
  { kind: 'para', text: 'Look at the last row. The stack reaches $H_6 = 49/20 = 2.45$. The logarithm reaches $\\ln 6 = 1.791759$. The gap between them is about 0.66, and it keeps shrinking. So the promise grows almost exactly like $\\ln n$. A million chores would push the logarithm to about 13.8. Slow indeed.' },
  { kind: 'example', title: 'How many friends may the greedy invite on the six chores?', steps: [
    'Sol. The promise says the greedy invites at most $H_6$ times as many friends as the optimum. Here $H_6 = 49/20 = 2.45$ and the optimum is 2 friends.',
    'Now, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$. A count of friends is a whole number, so the greedy may invite at most 4 friends.',
    'So, the promise is satisfied with room to spare: the greedy invited 2 friends, not 4.',
    'Hence the promise is a ceiling of 4.9 on this instance, while the real answer was 2. A ceiling is not a forecast.',
  ], answer: 'promise 2.45 × 2 = 4.9, so at most 4 friends; the greedy actually invited 2' },
  { kind: 'callout', tone: 'insight', title: 'Why the greedy set-cover proof works', text: 'The proof is a sharing game. Each invited friend costs 1. Spread that cost evenly over the chores the friend covered *for the first time*. Every chore pays a small price exactly once. Then one shows that the chores inside any single set pay, together, at most $H(d)$. Since the optimum\'s sets cover the whole universe, the total paid is at most $H(d)$ times the number of optimum sets. The total paid is also exactly the number of invited friends. That is the whole proof, and $d$ is just the size of the largest set.' },

  { kind: 'heading', text: 'When Promises Vanish' },
  { kind: 'para', text: 'Not every problem is as kind as vertex cover. Some doors are locked unless P equals NP. It is honest to say so out loud. Here are the four facts worth carrying away.' },
  { kind: 'list', marker: 'roman', items: [
    '**TSP without the triangle inequality.** No polynomial-time recipe can promise any constant ratio unless P = NP. The exercises build the proof: give every missing road an enormous price, and a recipe with a constant promise would be forced to avoid them all, which would solve a Hamiltonian-cycle puzzle fast.',
    '**The density greedy for the 0/1 knapsack.** The recipe keeps no constant ratio. A dense feather can block a big box and the loss grows with the bag. The *problem* is not hopeless, as the next heading shows. Only this recipe is.',
    '**Set cover.** The greedy keeps a logarithmic promise, $H(d)$, and no polynomial-time recipe can beat the logarithmic family by a constant factor unless P = NP. The logarithm is believed to be the true frontier here.',
    '**Vertex cover and metric TSP.** Both keep a constant promise of 2. For metric TSP a cleverer recipe, the Christofides tour, lowers the promise to 3/2 by adding a matching to the tree.',
  ] },
  { kind: 'para', text: 'Read the first item again. The triangle inequality is not decoration. It is the single fact that lets a shortcut "only save". Remove it, and shortcuts can cost anything at all. The promise falls apart with it.' },
  { kind: 'callout', tone: 'definition', title: 'Approximation scheme, PTAS and FPTAS', text: 'An **approximation scheme** is an algorithm that takes both an input instance and a value $\\varepsilon > 0$, and is a $(1 + \\varepsilon)$-approximation algorithm for every fixed $\\varepsilon$. The scheme is said to be a **polynomial-time approximation scheme (PTAS)** if, for every fixed $\\varepsilon$, it runs in time polynomial in the input size $n$. It is said to be a **fully polynomial-time approximation scheme (FPTAS)** if its running time is polynomial in both $n$ and $1/\\varepsilon$. In five-year-old words: you tell the baker how close to the perfect cake you want, and the baker promises to get that close. In a plain scheme the baker may take absurdly long for a very tiny crumb of difference. In a fully polynomial scheme, asking for a cake twice as close never costs more than a fixed multiple of extra time.' },
  { kind: 'para', text: 'Here is the good news for the school bag. The 0/1 knapsack admits an FPTAS. For every $\\varepsilon$ you pick, the scheme finds a pack of joy at least $(1 - \\varepsilon)$ times the optimum, in time polynomial in the number of boxes and in $1/\\varepsilon$.' },
  { kind: 'para', text: 'Try $\\varepsilon = 0.1$ on our bag. The promise is at least $0.9 \\times 20 = 18$ joy. The density greedy happened to reach 18 too. The difference is the word *happened*. The greedy reached 18 by luck on this bag. The scheme reaches 18 or better on every bag, and gets closer whenever you ask it to.' },
  { kind: 'list', items: [
    'A constant-ratio recipe is like a bus ticket: one price, one promised speed, every day of the week.',
    'A logarithmic promise is like a ticket that costs a little more in bigger cities, but only a little: twice the chores add under one to the promise.',
    'An approximation scheme is a dial: you choose how close to get, and pay in running time.',
    'A greedy with no promise is a lift from a stranger. It may be fine. You have no way to know.',
  ] },

  { kind: 'heading', text: 'The Honest Close: What a Promise Is and Is Not' },
  { kind: 'callout', tone: 'insight', title: 'Approximation ratios are promises about NEARNESS', text: 'An approximation ratio says one thing and one thing only: the answer is never further than $\\rho$ from the optimum. It does not say the answer will be far. It does not say how fast the recipe runs in practice, though every recipe here is polynomial. It does not say the recipe is the best known. It is a certificate of nearness, nothing more and nothing less. Hold it up, and the NP-hard wall stops looking like a wall.' },
  { kind: 'para', text: 'And now the biggest honesty of all. NP-hard problems get solved every single day. The travelling-salesperson problem is NP-hard, yet the exact solver Concorde has obtained optimal tours for at least 106 of the 110 benchmark instances of the standard library TSPLIB, the largest with 85,900 cities. Simple local-improvement rules such as 2-opt and 3-opt polish tours cheaply, and 3-optimal tours usually land within a few percent of the optimum.' },
  { kind: 'para', text: 'How can that be, when the last lesson said nobody knows a fast exact recipe? Because "nobody knows a fast recipe for every input" is not "every input is hard". Typical inputs are far kinder than worst cases. Engineers use heuristics on the typical inputs and sleep well. Approximation algorithms are the part of the picture that carries a *proof*. When the heuristics fail, the proofs still hold.' },
  { kind: 'callout', tone: 'historical', title: 'The double-tree idea and its family tree', text: 'The double-tree tour was analysed in 1977 by Rosenkrantz, Stearns and Lewis, who showed that walking a minimum spanning tree twice keeps the promise of 2 under the triangle inequality. A year earlier, in 1976, Nicos Christofides had improved the promise to 3/2 by pairing the tree\'s odd-degree vertices with a matching. In 1998 and 1999, Sanjeev Arora and Joseph Mitchell independently discovered approximation schemes for the Euclidean TSP, so houses on a flat map can be approached as closely as patience allows. Long before all of this, in 1954, Dantzig, Fulkerson and Johnson solved a 42-city instance with linear programming.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner: GATE-style questions on approximation', text: 'GATE-style papers like three questions from this lesson. What is the approximation ratio of the vertex-cover matching recipe? It is 2. What is the ratio of the double-tree TSP recipe under the triangle inequality? Also 2. What family bounds greedy set cover? The harmonic numbers, which grow like $\\ln n$. A numerical item may hand you a small graph and ask for the matching, the cover and the ratio, exactly as the five-ring example did, or ask which promise survives without the triangle inequality. These are GATE-style skills drawn from the syllabus; none of the items in this lesson is a real past-paper question.' },
  { kind: 'para', text: 'Before the quiz, say the lesson in one breath. When the perfect answer costs too much, build a sizing stick you can compute, compare your answer to the stick, and the promise follows. Then check your grip with five questions.' },
  { kind: 'quiz', title: 'Checkpoint quiz', items: [
    { q: 'On the five-ring C5 the cover-by-matching recipe grabs a matching of 2 edges. How many pins does it keep, and how does that compare with the optimum of 3?',
      options: [
        'It keeps 4 pins (two per grabbed rope), so the ratio is 4/3, under the promise of 2.',
        'It keeps 2 pins, one per grabbed rope, so the ratio is 2/3.',
        'It keeps 3 pins because the recipe always finds the optimum.',
        'It keeps 5 pins because every pin must join the cover.',
        'It keeps 6 pins because each rope needs two new pins.',
      ], answer: 0, explain: 'The recipe keeps both endpoints of every grabbed rope, so a matching of 2 edges gives 2 × 2 = 4 pins. The optimum is 3, so the ratio is 4/3, which is under the promise of 2. Option 1 forgets that both pins are kept and also gives a ratio below 1, which is impossible. Option 2 confuses the recipe with the optimum. Options 3 and 4 over-count the pins, since pin 4 is never needed and ropes share pins.' },
    { q: 'The square TSP witness has MST weight 12 and an optimal tour of 16. What is the length of the doubled walk, and how does it compare with the optimum?',
      options: [
        '16, equal to the optimal tour, because the walk never revisits a house',
        '12, equal to the tree, because the walk uses each edge once',
        '32, twice the optimal tour, so the recipe fails its promise',
        '24, which is 1.5 times the optimal tour and so under the promise of 2',
        '48, four times the tree, because each edge is walked four times',
      ], answer: 3, explain: 'Doubling every tree edge makes the walk cost exactly 2 × 12 = 24. Compared with the optimal tour of 16, that is 24 / 16 = 1.5, under the promised ceiling of 2. Option 0 describes the shortcut tour, not the raw walk. Option 1 counts each tree edge once instead of twice. Option 2 doubles the optimum instead of the tree and wrongly calls the recipe a failure. Option 4 invents four traversals per edge.' },
    { q: 'Greedy set cover runs on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which cover does it return?',
      options: [
        '[{1,2,3,4},{5,6},{1,2}] = 3 sets',
        '[{1,2,3,4},{3,4,5,6}] = 2 sets',
        '[{5,6},{1,2}] = 2 sets',
        '[{3,4,5,6},{5,6}] = 2 sets',
        'all four sets, because every friend must be invited',
      ], answer: 1, explain: 'In round one, {1,2,3,4} and {3,4,5,6} each add 4 uncovered chores, and the first in the list is taken. In round two, {3,4,5,6} and {5,6} each add the last 2 chores, 5 and 6, and again the first is taken. The result is [{1,2,3,4},{3,4,5,6}] = 2 sets. Option 0 invites a redundant third friend. Options 2 and 3 start with sets that add only 2 chores, so the greedy would never pick them first. Option 4 ignores that greedy stops as soon as every chore is covered.' },
    { q: 'Which statement about an approximation ratio ρ is correct?',
      options: [
        'A ratio of 1 means the recipe is exactly optimal on every input; a larger ρ is a weaker promise.',
        'A ratio of 2 means the answer is always exactly twice the optimum.',
        'For a minimisation problem the ratio can be smaller than 1.',
        'A recipe with a constant ratio promise cannot run in polynomial time.',
        'To certify the ratio, the recipe must first compute the optimum.',
      ], answer: 0, explain: 'The ratio is a worst-case ceiling. A ratio of 1 means the answer is never worse than optimal, which means it is always optimal, while a larger ρ permits a larger gap. Option 1 mistakes a ceiling for an equality: the answer may be far better than the ratio allows. Option 2 is impossible, because no answer beats the optimum, so the ratio is never below 1. Option 3 contradicts every recipe in this lesson, all of which run in polynomial time. Option 4 misses the whole point of the sizing-stick proofs, which never compute the optimum.' },
    { q: 'The density greedy on the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12) and D (3,3) returns joy 18. Which statement is true?',
      options: [
        'It is optimal, because no pack can exceed 18.',
        'It carries a 2-approximation guarantee for the 0/1 knapsack.',
        'It packed box C instead of box B.',
        'Its ratio 18/20 = 0.9 on this bag is a guarantee that holds for every bag.',
        'The 0/1 optimum is 20 (boxes B and C), and the density greedy has no constant-ratio promise.',
      ], answer: 4, explain: 'Boxes B and C fill the bag exactly, since 4 + 6 = 10, and earn 8 + 12 = 20, so the greedy total of 18 is nine tenths of the optimum on this bag. On other bags, such as a feather of density 2.0 blocking a full box of density 1.0, the same greedy loses almost everything, so it carries no constant promise. Option 0 misses the pack B with C. Option 1 invents a guarantee the recipe does not have. Option 2 contradicts the density order, which places B before C. Option 3 turns one lucky instance into a universal claim.' },
  ] },
  { kind: 'heading', text: 'Formula Cards' },
  { kind: 'para', text: 'Six cards to recall cold. Each one is a promise you can carry into an examination without its proof, as long as you remember which stick the proof used.' },
  { kind: 'formula', name: 'Approximation ratio (smaller is better)', latex: 'C \\le \\rho \\cdot C_{\\mathrm{opt}}', note: 'A ρ-approximation for a minimisation problem never costs more than ρ times the optimum. ρ = 1 means perfect.' },
  { kind: 'formula', name: 'Approximation ratio (bigger is better)', latex: 'C \\ge C_{\\mathrm{opt}} / \\rho', note: 'The same promise read from below: the answer earns at least the optimum divided by ρ. Our greedy earned 18 against an optimum of 20.' },
  { kind: 'formula', name: 'Vertex cover by matching', latex: '|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|', note: 'The maximal matching M is the sizing stick. On the five-ring: 4 = 2 × 2 ≤ 2 × 3, so the ratio is 4/3 under the promise of 2.' },
  { kind: 'formula', name: 'Double-tree TSP (needs the triangle inequality)', latex: '\\mathrm{cost}(\\text{tour}) \\le 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}', note: 'The minimum spanning tree T is the sizing stick. On the square: 16 ≤ 24 = 2 × 12 ≤ 2 × 16 = 32, and the raw walk scored 1.5.' },
  { kind: 'formula', name: 'Greedy set cover', latex: '|C_{\\text{greedy}}| \\le H(d) \\cdot |C_{\\mathrm{opt}}| \\le H(|X|) \\cdot |C_{\\mathrm{opt}}|', note: 'd is the size of the largest set, never more than the size of the universe. On 6 chores the promise is at most H₆ = 49/20 = 2.45.' },
  { kind: 'formula', name: 'Harmonic number', latex: 'H_n = 1 + \\tfrac{1}{2} + \\cdots + \\tfrac{1}{n} \\approx \\ln n + 0.5772', note: 'The harmonic stack grows like a logarithm. ln 6 = 1.791759 already sits close under H₆ = 2.45.' },
]
