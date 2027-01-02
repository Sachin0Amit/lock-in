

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
