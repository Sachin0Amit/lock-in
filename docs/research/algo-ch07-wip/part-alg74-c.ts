import type { Block } from '../../../src/data/library/types'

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
  { kind: 'callout', tone: 'key', title: 'The chapter in one line', text: 'See the map instead of the tree (7.1); fill it in a safe order (7.2); trust it on the canonical census (7.3); and recognise it in the wild with two green lights (7.4). Every table in the library\'s future — and in your next exam — is this one craft wearing new clothes.' },
  { kind: 'callout', tone: 'honesty', title: 'What recognition cannot promise', text: 'The two green lights prove a table is *correct* and *cheaper than the tree*. They do not promise the bill is small: pseudo-polynomial Θ(nW) tables and exponential-state DP (Held-Karp\'s n²·2ⁿ for TSP) are honest DP that still hurt. Recognition is the entry test, not a complexity contract.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE asks recognition as matching and numericals: classify a recurrence (overlapping or independent), complete a coin-change row for a given coin set, count an LIS fill, or pick which problems in a list satisfy both green lights. Our witnesses are engine-pinned — T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 for coins {1,3,4}; L = 1, 1, 2, 2, 2, 3 for [5,2,8,6,3,9]; the seven-row state census. Re-derive, then compare.' },
  { kind: 'quiz', items: [
    { q: 'With coins {1, 3, 4}, what is T[6] — the fewest coins paying 6?', options: ['1', '2', '3', '4', '6'], answer: 1, explain: 'T[6] = 2 via 3+3 — the pinned green cell. 3 is greedy\'s answer (4+1+1), 1 is impossible (no 6-coin), 4 and 6 are pure distractors.' },
    { q: 'In the pinned LIS census for [5,2,8,6,3,9], what does L[5] hold?', options: ['1', '2', '3', '4', '5'], answer: 2, explain: 'The 9 looks back at every earlier element and rides the best smaller one, the 8 with L[2] = 2, so L[5] = 3. 2 is L[2] itself — the value it borrows, not the answer.' },
    { q: 'A recursive problem whose subproblems never re-meet belongs to…', options: ['DP with a memo table', 'greedy territory with no proof', 'independent-subproblem territory — divide and conquer', 'pseudo-polynomial territory', 'the overlapping census'], answer: 2, explain: 'Stranger-subproblems is the divide-and-conquer border (merge sort\'s halves): nothing to memoize. Greedy is a different axis entirely — it needs an exchange proof, not disjointness.' },
    { q: 'How many comparisons does the pinned LIS fill spend in total?', options: ['6', '11', '15', '21', '48'], answer: 2, explain: 'n(n−1)/2 = 15 pairwise look-backs for n = 6. 6 is the state count, 21 is the MCM triangle (with diagonal), 48 is the LCS witness\'s comparison bill.' },
    { q: 'The knapsack census is called pseudo-polynomial because…', options: ['it is exponential in n', 'it is polynomial in W but W\'s digits are what the input stores', 'it only works when items split', 'its cells overlap', 'it needs a greedy proof'], answer: 1, explain: 'Θ(nW) is polynomial in the numeric value W, but the input carries only log₂W digits — doubling the digits squares the table. The honesty callout pins exactly this; the other options confuse it with exponential-state DP or the greedy licence.' },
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
