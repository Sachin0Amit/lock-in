import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.1 THE ALGORITHM MAP WITH COSTS — CS RUN 80, seat alg11, part C.  */
/* The exercises block: 12 questions, L1/L2/L3 = 4/4/4, every solution */
/* a 3-5 step Sol./Now,/So,/Hence chain, two questions carrying        */
/* solution figures. All registers are the book's own pinned numbers:  */
/* 17 at n=8, 49 at n=16, 129 at n=32; floors 16 and 29; LCS 72 cells; */
/* knapsack 55 cells; Huffman 2720; Dijkstra 9 relaxations / 15        */
/* touches; amortized 3 / 31 at 16 inserts; pi length 8; h("26") = 26; */
/* Euclid 3 steps to 21; 3¹⁰⁰ in 10 ops vs 99; hull 4 vertices area    */
/* 10; FFT 102.4x at n = 1024.                                         */
/* ================================================================== */

const INK = '#1e293b'
const DARK = '#334155'
const MID = '#64748b'
const LIGHT = '#94a3b8'
const PALE = '#e2e8f0'
const BLUE = '#2563eb'
const GREEN = '#059669'
const PURPLE = '#7c3aed'
const RED = '#dc2626'
const GREEN_T = '#dcfce7'
const DEEP_GREEN = '#047857'
const GRAY_T = '#cbd5e1'
const RED_T = '#fee2e2'
const BLUE_T = '#dbeafe'
const YELLOW_T = '#fef9c3'

function txt11c(x: number, y: number, s: string, size: number, fill: string, anchor = 'middle', weight = '400'): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}

/* Solution figure 1 — the comparison ladder 17 → 49 → 129, used in   */
/* the L2 mergesort solution.                                          */
function solLadder11c(): string {
  const W = 560
  const H = 210
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11c(W / 2, 22, 'the comparison ladder: T(8) = 17, then double each time', 12, INK, 'middle', '700')
  const rungs: { n: string; sum: string; total: string }[] = [
    { n: 'n = 8', sum: '7 + 5 + 5', total: '17' },
    { n: 'n = 16', sum: '15 + 17 + 17', total: '49' },
    { n: 'n = 32', sum: '31 + 49 + 49', total: '129' },
  ]
  rungs.forEach((r, i) => {
    const y = 44 + i * 52
    out += `<rect x="40" y="${y}" width="480" height="40" rx="8" fill="${i === 1 ? GREEN_T : '#ffffff'}" stroke="${i === 1 ? DEEP_GREEN : GRAY_T}" stroke-width="1.4"/>`
    out += txt11c(64, y + 25, r.n, 11, DARK, 'start', '700')
    out += txt11c(190, y + 25, r.sum, 11.5, DARK, 'start', '700')
    out += txt11c(470, y + 25, `= ${r.total}`, 12, DEEP_GREEN, 'end', '700')
  })
  out += txt11c(W / 2, H - 12, 'each rung: the top merge pays n − 1, plus both children\'s census', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The comparison ladder used in the solution. Rung one: n equals 8, sum 7 plus 5 plus 5, equals 17. Rung two, highlighted green: n equals 16, sum 15 plus 17 plus 17, equals 49. Rung three: n equals 32, sum 31 plus 49 plus 49, equals 129. Each rung is the top merge paying n minus 1 plus both children's census.">${out}</svg>`
}

/* Solution figure 2 — the floor-vs-achieved panel for the L2 floor   */
/* question: floors 16 and 29 against mergesort 17 and the naive 11.  */
function solFloors11c(): string {
  const W = 560
  const H = 230
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11c(W / 2, 22, 'floor versus achieved: 8 items and 12 items', 12, INK, 'middle', '700')
  const bar = (x: number, y: number, val: number, label: string, c: string, fill: string) => {
    const w = val * 5.2
    out += txt11c(x, y + 14, label, 10, DARK, 'start', '700')
    out += `<rect x="${x + 130}" y="${y}" width="${w}" height="20" rx="4" fill="${fill}" stroke="${c}" stroke-width="1.5"/>`
    out += txt11c(x + 138 + w, y + 14, String(val), 11, INK, 'start', '700')
    return y + 34
  }
  out += txt11c(24, 44, '8 items', 10.5, BLUE, 'start', '700')
  let y = 56
  y = bar(24, y, 16, 'floor ⌈log₂ 8!⌉', PURPLE, '#ffffff')
  y = bar(24, y, 17, 'mergesort paid', GREEN, GREEN_T)
  out += txt11c(24, 154, '12 items', 10.5, PURPLE, 'start', '700')
  y = 166
  y = bar(24, y, 11, 'naive guess n − 1', RED, RED_T)
  y = bar(24, y, 29, 'floor ⌈log₂ 12!⌉', PURPLE, '#ffffff')
  out += txt11c(W / 2, H - 12, 'the wall at 29 stands above every guess; mergesort at 8 sits one step over its floor', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The floor versus achieved panel. Eight items: the decision-tree floor is the ceiling of log 2 of 8 factorial, 16, and mergesort paid 17, one step over. Twelve items: the naive guess n minus 1 is 11, far under the floor, the ceiling of log 2 of 12 factorial, 29. The wall at 29 stands above every guess.">${out}</svg>`
}

/* ================================================================== */
/* PART C BLOCKS                                                       */
/* ================================================================== */

export const blocks11c: Block[] = [
  { kind: 'heading', text: 'Map-Reading Practice' },
  { kind: 'para', text: 'Twelve walks over the map, four at each level. Every solution is a short staircase you can follow with a pencil, and every number comes from the map\'s own registers. Check each receipt yourself — that is the reading discipline this lesson exists to teach: a cost is a promise shape, not a stopwatch, and a receipt you have not recomputed is a rumor.' },
  { kind: 'exercises', title: 'Reading The Algorithm Map With Costs', sets: [
    { level: 'L1', questions: [
      { q: 'The searching-structures row promises log n. Binary search inspects 1,024 sorted keys: how many probes does it spend, and why is that the log n cell made real?',
        solution: [
          'Take the halving promise: each probe throws away half of the keys that are still in play.',
          'Now, halving 1,024 down to 1 takes 1,024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1, which is 10 halvings.',
          'So, the probe count is the exponent: 2¹⁰ = 1,024, so 10 probes suffice in the worst case.',
          'Hence binary search spends 10 probes on 1,024 keys — the log₂ n bill with the log n cost cell pinned to the map.',
        ], answer: '10 probes; log₂ 1024 = 10' },
      { q: 'The dynamic-programming shelf fills its LCS tray for two inputs of length 8 and 9. How many cells does the tray hold?',
        solution: [
          'Take the tray rule: one cup for every pair of prefixes, one row per prefix of the first word.',
          'Now, the first word has 8 prefixes and the second has 9, so the tray is a grid of 8 × 9.',
          'So, multiply: 8 × 9 = 72 cells, every cell filled exactly once.',
          'Hence the LCS table holds 72 cells — the pinned register behind the nk cost cell.',
        ], answer: '72 cells (8 × 9)' },
      { q: 'The randomized shelf rolls a fingerprint with base 10 and modulus 101. Compute h("26") and confirm the string-shelf register.',
        solution: [
          'Take the roll rule: read the window\'s digits left to right, multiply the running fingerprint by the base, add the digit.',
          'Now, the window "26" starts empty: bring in 2, so the fingerprint is 2.',
          'So, roll once more: 2 × 10 + 6 = 26, and 26 mod 101 = 26.',
          'Hence h("26") = 26 — the pinned register, and a bill of one small step per slide.',
        ], answer: 'h("26") = 26' },
      { q: 'The knapsack tray serves 4 items with capacity 10. How many cells does it keep, counting the spare row and column?',
        solution: [
          'Take the tray rule for knapsacks: one row per item count from 0 up to 4, one column per capacity from 0 up to 10.',
          'Now, that is 4 + 1 = 5 rows and 10 + 1 = 11 columns.',
          'So, multiply: 5 × 11 = 55 cells.',
          'Hence the knapsack table holds 55 cells — the zero row and zero column are work, not decoration.',
        ], answer: '55 cells (5 × 11)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the merge recurrence (n − 1) + T(a) + T(b) to show mergesort\'s worst-case comparisons at n = 16, and name the two neighbors on the ladder.',
        solution: [
          'Take the recurrence: a merge of n items pays n − 1 comparisons, plus both halves\' full census.',
          'Now, split 16 into 8 and 8: the top merge pays 15, and each half is the known census T(8) = 17.',
          'So, add: T(16) = 15 + 17 + 17 = 49 comparisons.',
          'Now, check the ladder shape: the rung below is 17 at n = 8 and the rung above is 31 + 49 + 49 = 129 at n = 32.',
          'Hence mergesort pays 49 comparisons at n = 16, one rung between 17 and 129.',
        ], answer: '49 comparisons (15 + 17 + 17)',
        figures: [{ caption: 'The comparison ladder this solution climbs: 17 at n = 8, then 15 + 17 + 17 = 49 at n = 16, then 31 + 49 + 49 = 129 at n = 32.', svg: solLadder11c() }] },
      { q: 'The greedy shelf\'s merge stack reads 90, 140, 200, 290, 390, 610, 1000. Show that the stack\'s total is the Huffman register 2720.',
        solution: [
          'Take the stack rule: the code\'s cost is the sum of the merge costs, each paid once per item inside it.',
          'Now, add the small tickets first: 90 + 140 + 200 + 290 gives 720.',
          'So, add the big tickets: 390 + 610 gives 1000, and 1000 + 1000 gives 2000, plus the first stack\'s 720 lands at 2720.',
          'Now, sanity-check the climb: the running totals go 90, 230, 430, 720, 1110, 1720, 2720, rising every step.',
          'Hence the seven merges sum to 2720 — the pinned cost identity of the greedy shelf.',
        ], answer: '2720 = 90+140+200+290+390+610+1000' },
      { q: 'Dijkstra runs on the census graph with 6 nodes and 9 edges. Count its relaxations and the tidy walk\'s touches, and write the two registers.',
        solution: [
          'Take the edge rule: every edge gets one chance to offer a shortcut, so relaxations are counted per edge.',
          'Now, the census graph has 9 edges, so the relaxation register is 9.',
          'So, take the touch rule: a tidy walk touches each vertex once and each edge once.',
          'Now, add: 6 + 9 = 15 touches in all.',
          'Hence the registers are 9 relaxations and 15 touches — the V + E cost cell made small and countable.',
        ], answer: '9 relaxations; 6 + 9 = 15 touches' },
      { q: 'Any comparison sorter faces 8 items. Compute the decision-tree floor, and say where mergesort\'s 17 stands against it.',
        solution: [
          'Take the leaf rule: the tree must tell apart all 8! orders, and each comparison splits the remaining orders in two.',
          'Now, 8! = 40,320, and log₂ 40,320 = 15.3.',
          'So, lift to the ceiling: the floor is ⌈15.3⌉ = 16 comparisons.',
          'Now, place the receipt: mergesort\'s census at n = 8 is 17, exactly one step above the wall.',
          'Hence the floor is 16 at 8 items and mergesort\'s 17 sits just over it — wall and receipt, kept apart.',
        ], answer: 'floor 16; mergesort achieved 17',
        figures: [{ caption: 'The floor-versus-achieved panel for this solution: the wall ⌈log₂ 8!⌉ = 16 with mergesort\'s 17 one step over; at 12 items the wall jumps to 29 while the naive n − 1 guess of 11 is far under.', svg: solFloors11c() }] },
    ] },
    { level: 'L3', questions: [
      { q: 'A doubling table takes 16 inserts. Locate the four copy spikes, sum the honest total, and show the amortized promise of 3 per insert covers it.',
        solution: [
          'Take the doubling rule: the table copies everything it owns whenever it grows, so spikes land at the growth inserts.',
          'Now, growth happens from sizes 1 → 2 → 4 → 8 → 16, so spikes fall on inserts 2, 3, 5 and 9, copying 1, 2, 4 and 8 items.',
          'So, those inserts cost 2, 3, 5 and 9; the other twelve inserts cost 1 each.',
          'Now, total: 16 plain coins plus 1 + 2 + 4 + 8 = 15 copy coins gives 31 coins spent.',
          'Hence 16 inserts cost 31 in all, and charging 3 per insert budgets 3 × 16 = 48, a piggy bank that absorbs every spike.',
        ], answer: '31 total for 16 inserts; promise 3 per insert (3 × 16 = 48)' },
      { q: 'Run Euclid on (1071, 462). Count the division steps and name the gcd, matching the number-theory register.',
        solution: [
          'Take the chop rule: divide the bigger number by the smaller, keep the remainder, and continue with the new pair.',
          'Now, 1071 = 2 × 462 + 147, so the pair becomes (462, 147).',
          'So, 462 = 3 × 147 + 21, so the pair becomes (147, 21).',
          'Now, 147 = 7 × 21 + 0, the remainder hits zero, and the last nonzero value is 21; three division steps were spent.',
          'Hence Euclid reaches gcd(1071, 462) = 21 in 3 division steps — the pinned register behind the polylog cell.',
        ], answer: '3 division steps; gcd(1071, 462) = 21' },
      { q: 'Compute 3¹⁰⁰ by folding: count the squarings and the multiplies, and compare against the naive 99-multiplies route.',
        solution: [
          'Take the fold rule: build the power by squaring what you have and multiplying in the bits of the exponent 100.',
          'Now, the exponent needs 7 squarings to climb its doubling ladder, and the bits of 100 call for 3 extra multiplies.',
          'So, the folded bill is 3 + 7 = 10 operations.',
          'Now, the naive route multiplies 3 by itself 100 − 1 = 99 times.',
          'Hence 3¹⁰⁰ costs 10 folded ops against 99 naive ones — the polylog promise: the bill tracks the exponent\'s digits, not its size.',
        ], answer: '3 + 7 = 10 ops vs 99 naive multiplies' },
      { q: 'The FFT races school multiplication on polynomials of size n = 1024. Count both bills and compute the race ratio 102.4x.',
        solution: [
          'Take the shape rule: the FFT pays n log₂ n butterflies, while school multiplication pays n² moves.',
          'Now, at n = 1024, log₂ 1024 = 10, so the FFT bill is 1024 × 10 = 10,240 butterflies.',
          'So, the school bill is 1024² = 1,048,576 moves.',
          'Now, divide: 1,048,576 ÷ 10,240 = 102.4, so the FFT finishes 102.4 times sooner.',
          'Hence the race ratio is 102.4x at n = 1024 — the divide-and-conquer cell earning its place at the top of the map.',
        ], answer: '10,240 vs 1,048,576 → 102.4x' },
    ] },
  ] },
  { kind: 'para', text: 'Walk the ladder one last time and the map is yours: eleven shelves, eleven receipts you have now recomputed at least once, eleven cost cells whose shapes you can name. When the next problem arrives, do what this chapter did — point at the map, match the shape, and only then reach for the toolbox.' },
]
