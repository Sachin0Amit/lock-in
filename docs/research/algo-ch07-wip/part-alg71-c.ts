import type { Block } from '../../../src/data/library/types'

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
  { kind: 'callout', tone: 'warning', title: 'Overlap is the disease AND the opportunity', text: 'Without overlap there is no waste, so memoization buys nothing — a merge-sort tree never asks the same question twice, its halves are strangers. The overlap that makes the naive tree sick is exactly the overlap that makes the memoized solver fast. Same fact, two faces.' },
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
