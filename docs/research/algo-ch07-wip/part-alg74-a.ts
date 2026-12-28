import type { Block } from '../../../src/data/library/types'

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
  { kind: 'derivation', title: 'The greedy-fails cell, priced', steps: [
    { label: 'The rule', explanation: '$T[a] = \\min_{c \\in \\{1,3,4\\}} \\{1 + T[a-c]\\}$ with $T[0] = 0$.' },
    { label: 'Now,', explanation: 'walk: $T[1] = 1$, $T[2] = 2$, $T[3] = 1$, $T[4] = 1$, $T[5] = 1 + T[1] = 2$.' },
    { label: 'So,', explanation: 'at $a = 6$: try the 4 — $1 + T[2] = 3$; try the 3 — $1 + T[3] = 2$; try the 1 — $1 + T[5] = 3$. The 3-coin wins.' },
    { label: 'Hence', explanation: '$T[6] = 2$ (the pack $3+3$) against greedy\'s $3$ — the greedy-fails witness, engine-pinned. Greedy merely ties at $a = 7$ ($4+3$).' },
  ] },
  { kind: 'callout', tone: 'warning', title: 'One counterexample retires a rule', text: 'This is the discipline: a greedy rule is a *conjecture*, and a single counterexample retires it. The coin witness is tiny — amount 6, three coin kinds — yet it permanently demotes take-biggest-first. Lesson 8 will show when greedy IS provable; until a proof exists, the table arbitrates.' },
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
