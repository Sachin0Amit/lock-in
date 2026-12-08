import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.R — part C (sections 5-7 + quiz + exercises): the ten-rung self-test
// ladder graded against the unit's engine-verified witnesses, the spaced-
// repetition schedule with its week plan, the doorstep to chapter 8, the quiz
// (key V-DLD7R: [4, 2, 3, 0, 1]) and the exercises. CS RUN 30.
// ---------------------------------------------------------------------------

// The week-plan schedule strip: a seven-day timeline with day 1, day 3, day 5
// and day 7 as accent nodes (day 2, 4 and 6 as muted rest marks), four task
// cards hanging under the active days — reread 7.1 + 7.2, the self-test cold,
// the L3 designs, the map from memory — above two bands: the amber
// forgettables (the boundary-decode table, the expansion arithmetic —
// re-derive weekly) and the green keepers (the shift traces, the
// ripple-vs-sync law — kept cold because they recur everywhere).
export function dld7RScheduleSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', suc = '#059669', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 432" role="img" aria-label="The week plan as a schedule strip. A timeline carries seven day marks: day 1, day 3, day 5 and day 7 as accent nodes, with day 2, day 4 and day 6 as small muted rest marks. Four task cards hang under the active days. Day 1: reread 7.1 and 7.2 — the register family and the two counter families. Day 3: the self-test, cold — ten rungs on a blank sheet, graded against the pinned witnesses. Day 5: the L3 designs — the mod-10 Johnson route, the accumulator RTL, the unused-state audit. Day 7: the map, from memory — redraw the six nodes and name what each edge carries. Below the cards sit two bands. The amber forgettables band reads drill weekly, re-derive, never recite, with two chips: the boundary-decode table, six two-literal decodes plus the uniform-state honesty; and the expansion arithmetic, 64K over 8K times 16 over 8 equals 16 chips with 16 = 13 + 3. The green keepers band reads keep cold, they recur everywhere, with two chips: the shift traces, 1011 through the register LSB-first; and the ripple-versus-synchronous law, 200 ns versus 70 ns, the gate-versus-delay trade. A footer reads: four touches in seven days — spacing buys the retention that rereading never will." ${font}>`
  s += txt(390, 26, 'the week plan — four touches, spaced, each one a retrieval', 13, ink, 'middle', '600')
  s += txt(390, 44, 'day 1 reread 7.1 + 7.2 · day 3 self-test cold · day 5 the L3 designs · day 7 the map from memory', 10.5, muted, 'middle')
  // ---- the timeline: seven day marks, four of them active ----
  s += line(112, 78, 674, 78, muted, 1.4)
  s += `<polygon points="684,78 675,74.5 675,81.5" fill="${muted}"></polygon>`
  const restX = [220, 390, 560]
  restX.forEach(x => { s += `<circle cx="${x}" cy="78" r="2.5" fill="${grid}"></circle>` })
  const activeX = [135, 305, 475, 645]
  activeX.forEach(x => { s += `<circle cx="${x}" cy="78" r="4.5" fill="${acc}"></circle>` })
  s += txt(135, 64, 'day 1', 11, acc, 'middle', '700')
  s += txt(220, 64, 'day 2', 9.5, muted, 'middle')
  s += txt(305, 64, 'day 3', 11, acc, 'middle', '700')
  s += txt(390, 64, 'day 4', 9.5, muted, 'middle')
  s += txt(475, 64, 'day 5', 11, acc, 'middle', '700')
  s += txt(560, 64, 'day 6', 9.5, muted, 'middle')
  s += txt(645, 64, 'day 7', 11, acc, 'middle', '700')
  // ---- the four task cards ----
  const cards: { x: number; head: string; body: string[] }[] = [
    { x: 55, head: 'reread 7.1 + 7.2', body: ['the register family', 'and the two counter', 'families — the banks'] },
    { x: 225, head: 'self-test, cold', body: ['ten rungs on a blank', 'sheet, graded against', 'the pinned witnesses'] },
    { x: 395, head: 'the L3 designs', body: ['the mod-10 Johnson,', 'the accumulator RTL,', 'the unused-state audit'] },
    { x: 565, head: 'the map, from memory', body: ['redraw the six nodes', 'and name what each', 'edge carries'] },
  ]
  cards.forEach(c => {
    const cx = c.x + 80
    s += line(cx, 83, cx, 96, acc, 1.2)
    s += `<rect x="${f(c.x)}" y="96" width="160" height="100" rx="10" fill="${acc}" fill-opacity="0.07" stroke="${acc}" stroke-width="1.2"></rect>`
    s += txt(cx, 118, c.head, 12, ink, 'middle', '600')
    s += line(cx - 62, 128, cx + 62, 128, grid, 1.0, '2 3')
    s += txt(cx, 146, c.body[0], 10.5, muted, 'middle')
    s += txt(cx, 161, c.body[1], 10.5, muted, 'middle')
    s += txt(cx, 176, c.body[2], 10.5, muted, 'middle')
  })
  // ---- the forgettables band (amber) ----
  s += `<rect x="55" y="216" width="670" height="84" rx="10" fill="${war}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"></rect>`
  s += txt(390, 238, 'drill weekly — the forgettables: re-derive, never recite', 12, ink, 'middle', '600')
  s += `<rect x="77" y="248" width="298" height="36" rx="8" fill="${war}" fill-opacity="0.1" stroke="${war}" stroke-width="1.2"></rect>`
  s += txt(226, 264, 'the boundary-decode table', 11, ink, 'middle', '600')
  s += txt(226, 277, 'six two-literal decodes + the uniform-state honesty', 9.5, muted, 'middle')
  s += `<rect x="405" y="248" width="298" height="36" rx="8" fill="${war}" fill-opacity="0.1" stroke="${war}" stroke-width="1.2"></rect>`
  s += txt(554, 264, 'the expansion arithmetic', 11, ink, 'middle', '600')
  s += txt(554, 277, '(64K/8K) × (16/8) = 16 chips, 16 = 13 + 3', 9.5, muted, 'middle')
  // ---- the keepers band (green) ----
  s += `<rect x="55" y="312" width="670" height="84" rx="10" fill="${suc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"></rect>`
  s += txt(390, 334, 'keep cold — the keepers: they recur everywhere', 12, ink, 'middle', '600')
  s += `<rect x="77" y="344" width="298" height="36" rx="8" fill="${suc}" fill-opacity="0.1" stroke="${suc}" stroke-width="1.2"></rect>`
  s += txt(226, 360, 'the shift traces', 11, ink, 'middle', '600')
  s += txt(226, 373, '1011 through the register, LSB-first', 9.5, muted, 'middle')
  s += `<rect x="405" y="344" width="298" height="36" rx="8" fill="${suc}" fill-opacity="0.1" stroke="${suc}" stroke-width="1.2"></rect>`
  s += txt(554, 360, 'the ripple-vs-sync law', 11, ink, 'middle', '600')
  s += txt(554, 373, '200 ns vs 70 ns — the gate-versus-delay trade', 9.5, muted, 'middle')
  // ---- the footer strip ----
  s += line(55, 406, 725, 406, grid, 1.0, '2 3')
  s += txt(390, 420, 'four touches in seven days — spacing buys the retention that rereading never will', 11, ink, 'middle', '600')
  return s + '</svg>'
}

export const blocks7Rc: Block[] = [
  // ======================================================================
  // SECTION 5 — THE SELF-TEST LADDER
  // ======================================================================
  { kind: 'heading', text: 'The self-test ladder — ten rungs, graded against the witnesses' },
  { kind: 'para', text: 'A completion review can flatter or it can measure. The census and the concept map above told you what the unit contains; the honest-trades recap told you what each choice costs; a flattering review would now repeat both in softer light and call it revision. This lesson chooses to measure. Close the chapter, take a blank sheet, and climb the ladder below one rung at a time: **recall** (can you reproduce the unit’s engine-verified fixed points?), **combine** (can you weld two of them into one working move?), **synthesize** (can you take a sentence of plain English to a machine that works?). Four rungs of recall, three of combination, three of synthesis — and every number in every marking scheme below is either a pinned witness or a one-step derivation of one, stated as such, so a wrong answer never means opinion differs; it means re-derive this one.' },
  { kind: 'para', text: 'Work each rung in writing, not in your head — the paper’s purpose is to locate the exact rung where your grip fails, and an answer rehearsed mentally hides that rung from you. Grade yourself against the full schemes printed beneath each question, an “almost right” being a rung missed. The ten tasks, in brief, are these:' },
  { kind: 'table', caption: 'The ten rungs at a glance — four of recall, three of combination, three of synthesis.', head: ['Rung', 'Level', 'The task'], rows: [
    ['Q1', 'L1 · recall', 'The four-port census — the universal register’s four select codes and their witnesses.'],
    ['Q2', 'L1 · recall', 'The two families of packaged counters — the clocking law and the timing verdict.'],
    ['Q3', 'L1 · recall', 'The $2^k$ law, the address-bit row, and the decoder literal bill.'],
    ['Q4', 'L1 · recall', 'The four shift types on the witness word 1011.'],
    ['Q5', 'L2 · combine', 'Trace 1011 into a shift register pulse by pulse; predict B after the serial transfer.'],
    ['Q6', 'L2 · combine', 'The 6-flip-flop ripple settle at 50 ns per flip-flop, against the synchronous route.'],
    ['Q7', 'L2 · combine', 'Size a 64K×16 memory from 8K×8 chips — count, split, decoder, both ledgers.'],
    ['Q8', 'L3 · synthesize', 'Design a mod-10 Johnson route — the walk, the odd-$n$ trap, the correction, the decodes.'],
    ['Q9', 'L3 · synthesize', 'Write the RTL for a 3-phase accumulator and trace it on the truncation witness.'],
    ['Q10', 'L3 · synthesize', 'Audit the up-down counter’s unused-state duty, connecting to 7.2’s BCD audit.'],
  ] },
  { kind: 'para', text: '**Rung L1 — recall.** Recall is the floor: the unit’s fixed points, reproducible cold. The four ports of the universal register, the two counter families, the address law, the four shifts — these are the multiplication tables of chapter 7, and every rung above leans on all of them. Each marking scheme below restates the counts the engine verified before a word of this book was typeset, because that count is the difference between a law you own and a formula you half-remember.' },
  { kind: 'formula', name: 'The ripple settling law', latex: 't_{\\text{ripple}} = n \\times t_{pd}', note: 'The pinned witness: $n = 4$ flip-flops at 50 ns each give $4 \\times 50 = 200$ ns worst case — the four-fall transition $0111 \\to 1000$ — while the synchronous route pays one flip-flop delay plus one AND gate, $50 + 20 = 70$ ns.' },
  { kind: 'example', title: 'Self-test Q1 (L1 · recall). From memory: the four-port census — the universal register’s four select codes, the mode each commands, and the engine witness for each.', steps: [
    'Take the select pair first: $s_1s_0$ chooses one of four ports through which the word can move — 00 hold, 01 shift-right, 10 shift-left, 11 parallel-load — and the engine walked all 16 register states under all four codes: the 64-row census, $16 \\times 4 = 64$ rows, not one left to opinion.',
    'So, the hold port: $s_1s_0 = 00$ gates every flip-flop to its own state — the pinned witness keeps 0110 at 0110 across the pulse; the word simply waits.',
    'Now, the two shift ports: $s_1s_0 = 01$ with $SI_R = 1$ moves 0110 to 1011 — every bit one place right, the serial 1 entering at the left end, the LSB falling off the right end; and $s_1s_0 = 10$ with $SI_L = 0$ moves 1011 to 0110 — every bit one place left, a 0 entering at the right end, the MSB falling off the left end. The two witnesses close a loop: shift-right then shift-left returns the word.',
    'Check the load port: $s_1s_0 = 11$ opens the parallel path — the mux law $d = LI + L\'Q$ of 7.1 in select-code dress — and the pinned witness loads 1001 into a register holding 0110: after the pulse it holds 1001, the input wins outright.',
    'Hence the census in one breath: four ports, four codes, four engine witnesses — hold $0110 \\to 0110$, shift-right $0110 \\to 1011$, shift-left $1011 \\to 0110$, load $1001$ in — and the 64-row table behind them is the machine 7.1 built and Computer Organization will bank into register files.',
  ], answer: '$s_1s_0 = 00$ hold (0110 → 0110), 01 shift-right ($SI_R = 1$: 0110 → 1011), 10 shift-left ($SI_L = 0$: 1011 → 0110), 11 parallel-load (a register holding 0110 loads 1001 → 1001) — the 64-row census over all 16 states.' },
  { kind: 'example', title: 'Self-test Q2 (L1 · recall). Name the two families of packaged counters, the clocking law that separates them, and the timing verdict each carries.', steps: [
    'Take the two families as the shelf offers them: the **ripple** (asynchronous) family, in which only the lowest flip-flop sees the count pulse and each higher bit clocks off its neighbour’s $1 \\to 0$ fall; and the **synchronous** family, in which every flip-flop shares the one clock and combinational logic decides who toggles.',
    'So, the ripple law in one witness: the four-fall transition $0111 \\to 1000$ complements all four flip-flops — bit 0 by the pulse itself, bits 1, 2 and 3 each by its neighbour’s fall — and the carries ripple through the chain, worst case $4 \\times 50 = 200$ ns.',
    'Now, the synchronous law: all flip-flops clock together, and bit $k$ toggles exactly when every lower bit is 1 — $T_k$ = the product of all lower bits — engine-verified on all 16/16 transitions; the new state is settled after one flip-flop delay plus one AND gate: $50 + 20 = 70$ ns.',
    'Check the verdict against the recap’s honest trade, gates versus delay: the ripple family saves the AND chain and pays 200 ns of rippling; the synchronous family pays the gates and settles in 70 ns — and the BCD decade was built both ways, the ripple route showing the 1010 transient for one clear-delay, the synchronous D-quartet walking all 10/10 transitions clean.',
    'Hence the two families in one breath: ripple — neighbour-clocked, cheap, slow, transient-prone; synchronous — common-clocked, gated, fast, self-correcting — and every counter you will meet in chapter 8 and in Computer Organization is one of these two or a hybrid of both.',
  ], answer: 'Ripple: each bit clocks off its neighbour’s fall — the four-fall witness $0111 \\to 1000$, $4 \\times 50 = 200$ ns worst case, plus the BCD 1010 transient. Synchronous: one common clock, $T_k$ = the product of all lower bits (16/16 transitions), $50 + 20 = 70$ ns — the trade is gates versus delay.' },
  { kind: 'example', title: 'Self-test Q3 (L1 · recall). State the $2^k$ law, the pinned address-bit row, and the decoder literal bill that banks the words.', steps: [
    'Take the law: $k$ address bits select $2^k$ words — memory size and address width are two costumes of the same number.',
    'So, the pinned row: 1K words need 10 address bits, 4K needs 12, 16K needs 14, 64K needs 16 — every doubling of the word count buys exactly one address bit.',
    'Now, the decoder that does the selecting costs $2^k \\cdot k$ gate-input literals — the pinned literal law: a 2-to-4 decoder bills 8, a 3-to-8 bills 24, a 4-to-16 bills 64.',
    'Check the coupling: the address width sets both bills at once — 64K words need 16 bits **and** a 16-output select if decoded flat — which is exactly why real memories split the decode: the coincident-current law lets two half-select lines each carry $I/2$ so that only the crossed cell sees the full current, and the expansion flagship moves part of the select off-chip entirely.',
    'Hence the recall card: $2^k$ words from $k$ bits — 10/12/14/16 for 1K/4K/16K/64K — and $2^k \\cdot k$ literals for the flat decode — 8, 24, 64 — the two prices of banking a memory.',
  ], answer: '$k$ bits select $2^k$ words: 1K = 10 bits, 4K = 12, 16K = 14, 64K = 16; the flat decode costs $2^k \\cdot k$ literals: 8, 24, 64 for the 2-to-4, the 3-to-8 and the 4-to-16.' },
  { kind: 'example', title: 'Self-test Q4 (L1 · recall). The four shift types on the witness word 1011 — give each result, and say what each loses or wraps.', steps: [
    'Take the word 1011 and the four microoperations of the shift census: shl, shr, cil, cir.',
    'So, the logical pair: shl $1011 \\to 0110$ — the MSB 1 dies at the left end and a 0 enters at the right; shr $1011 \\to 0101$ — the LSB 1 dies at the right end and a 0 enters at the left. The logical shifts each lose a bit and say nothing about the loss.',
    'Now, the circulate pair: cil $1011 \\to 0111$ — the MSB 1 wraps around to the LSB; cir $1011 \\to 1101$ — the LSB 1 wraps around to the MSB. Nothing is lost: a rotate preserves the word’s weight, which is exactly why the rotation-orbit census of 7.5 says a stray 0110 never reaches the ring — the lockout defect.',
    'Check the connections upward: doubling is shl (the two-line program’s second pulse), and rotate-right by $n$ restores the word — the circulation law behind rung L2’s serial transfer below.',
    'Hence the card: 0110, 0101, 0111, 1101 — lose-left-0-in-right, lose-right-0-in-left, wrap-left-to-right, wrap-right-to-left — four moves, one word, every result engine-pinned.',
  ], answer: 'shl 1011 → 0110, shr 1011 → 0101, cil 1011 → 0111, cir 1011 → 1101 — the logical pair loses a bit and takes a 0 in; the circulate pair wraps it and loses nothing.' },
  { kind: 'para', text: '**Rung L2 — combine.** Recall gives you fixed points; combination welds two of them into one working move. The three tasks below are each a one-step derivation of a pinned witness — a trace plus a prediction, a timing law carried to a new width, a flagship expansion arithmetic carried to a new target — and the marking scheme pays for the honesty of saying so: “derived from the pinned witness, one step up” is itself half the answer, because an engineer who can name where a number comes from never misapplies it.' },
  { kind: 'example', title: 'Self-test Q5 (L2 · combine). Trace the witness word 1011 into a blank shift register pulse by pulse, then predict B after the serial transfer from A — and give A’s fate too.', steps: [
    'Take the feed: the word 1011 enters serially LSB-first, so the SI sequence is 1, 1, 0, 1 — the word read from its right end.',
    'So, the blank register’s walk — the pinned witness: pulse 1 loads the first 1, giving 1000; pulse 2 loads the next 1, giving 1100; pulse 3 loads 0, giving 0110; pulse 4 loads the final 1, giving 1011. Four pulses, one bit per pulse, the register ends holding the whole word.',
    'Now, the serial transfer: A holds 1011, B starts 0000, A’s serial output feeds B’s serial input — B receives the same LSB-first stream and, by the pinned witness, after the same 4 pulses holds 1011: A’s original word, copied bit by bit, none lost.',
    'Check A’s fate: wired to circulate — its own output looped back to its own input — A walks 1011 → 1101 → 1110 → 0111 → 1011, the pinned rotate-right trace; after $n = 4$ pulses A holds its own word again. The circulation law is what makes the transfer a copy rather than a move.',
    'Hence the prediction, both halves: B = 1011 after 4 pulses, A = 1011 by rotation — and the honest cost is time: four pulses for four bits, the serial-versus-parallel trade of the recap (wires versus time) priced exactly.',
  ], answer: 'SI walk: 0000 → 1000 → 1100 → 0110 → 1011; B = 1011 after the 4 pulses (received LSB-first); A circulates 1011 → 1101 → 1110 → 0111 → 1011 — a copy, not a move, at the price of one word time.' },
  { kind: 'example', title: 'Self-test Q6 (L2 · combine). A 6-flip-flop binary counter is built both ways from 50 ns flip-flops, the synchronous route adding one 20 ns AND gate. Compute both worst-case settling times, and name the pinned law you generalized.', steps: [
    'Take the worst case first: the transition that complements every flip-flop — the four-fall witness $0111 \\to 1000$ grown six wide, $011111 \\to 100000$ — bit 0 by the pulse, each higher bit by its neighbour’s $1 \\to 0$ fall.',
    'So, the ripple chain is six delays deep: $6 \\times 50 = 300$ ns worst case — one step up from the pinned 4-bit law $4 \\times 50 = 200$ ns.',
    'Now, the synchronous route: all six flip-flops clock on the same edge, so the new state is settled after one flip-flop delay plus one AND gate — $50 + 20 = 70$ ns, whatever the width; the pinned 70 ns does not grow with $n$.',
    'Check the generalization honestly: the ripple law is $n \\times 50$ ns — 200 ns at $n = 4$, 300 ns at $n = 6$ — while the synchronous law stays at 70 ns; the gap widens with every flip-flop added, which is the whole content of the gates-versus-delay trade.',
    'Hence the pair: 300 ns ripple against 70 ns synchronous — a six-deep chain versus one delay plus one gate — and the sentence to write on the paper is “the pinned witness, one step up.”',
  ], answer: 'Ripple: $6 \\times 50 = 300$ ns (the four-fall grown six wide); synchronous: $50 + 20 = 70$ ns — the pinned 200-versus-70 law generalized to width 6.' },
  { kind: 'example', title: 'Self-test Q7 (L2 · combine). Size a 64K×16 memory from 8K×8 chips: the chip count, the address split, the decoder bill, and the bit total on both ledgers.', steps: [
    'Take the two ratios as the expansion flagship taught: depth first — $64K/8K = 8$ rows of chips; width second — $16/8 = 2$ chips per row; so $8 \\times 2 = 16$ chips.',
    'So, the address split: the $2^k$ law says 64K words need 16 address bits; each 8K chip consumes 13 of them internally ($8K = 2^{13}$); the 8 rows need 3 select bits — $16 = 13 + 3$, the 3-to-8 decoder sitting on the high triple. One size up from the pinned flagship’s $14 = 12 + 2$.',
    'Now, the decoder bill, one step from the literal law: a 3-to-8 decoder costs $2^3 \\cdot 3 = 24$ gate-input literals — the pinned 24, now doing row-select duty.',
    'Check both ledgers, the flagship’s discipline: the target is $64K \\times 16 = 1{,}048{,}576$ bits; the parts deliver $16 \\times (8K \\times 8) = 16 \\times 65{,}536 = 1{,}048{,}576$ bits — the two books balance.',
    'Hence the answer in one line: 16 chips, $16 = 13 + 3$, a 24-literal 3-to-8 on the high bits, 1,048,576 bits on both ledgers — the expansion arithmetic the schedule below will tell you to re-derive weekly.',
  ], answer: '$(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips; the 16 address bits split 13 internal + 3 row-select (the 3-to-8 decoder, $24$ literals); 1,048,576 bits on both ledgers.' },
  { kind: 'para', text: '**Rung L3 — synthesize.** Synthesis is the summit: a sentence of English in, a machine that works out. The three tasks are grown-ups of pinned flagships — the Johnson route one flip-flop up from the 3-bit mod-6, the accumulator built from the doubling program’s grammar, the audit run with 7.2’s own discipline — and each hides a trap that the unit named honestly. Name the trap in your answer: the odd-$n$ defect especially, because the traps are where the marks live, and a designer who claims a clean machine where a stuck pair lurks has not finished the design.' },
  { kind: 'example', title: 'Self-test Q8 (L3 · synthesize). Design a mod-10 timing sequence as a 5-flip-flop Johnson (switch-tail) counter: the state walk, the honest trap, the correction, and the decode table’s honesty.', steps: [
    'Take the switch-tail law — the complement of the last stage feeds the first, all the others shift — and grow the pinned 4-bit walk by one flip-flop: 00000 → 10000 → 11000 → 11100 → 11110 → 11111 → 01111 → 00111 → 00011 → 00001 → back to 00000. That is $2n = 10$ timing states from $n = 5$ flip-flops: the mod-10 route.',
    'So, name the trap honestly: $n = 5$ is odd, and odd $n$ is the defect’s habitat — the pinned 3-bit mod-6 carries the stuck pair 010 ↔ 101 precisely because 3 is odd. Grown two bits, the alternating words 01010 and 10101 map into each other under the switch-tail law and form the same kind of stuck two-cycle: 10 of the 32 codes lie on the main cycle, 22 sit off it (one step: $32 - 10$), and a power-up landing on the trap pair never leaves.',
    'Now, the correction — the pinned forced reset, one size up: detect one trap word with the five-literal product $Q_4Q_3\'Q_2Q_1\'Q_0$ (the word 10101) and drive the register’s direct clear to 00000, which sits on the main cycle; after one correction the trap is unreachable. The 3-bit flagship’s detector $Q_2Q_1\'Q_0$ is the same idea at width 3.',
    'Check the decode table against the pinned honesty ledger: the eight boundary states (10000, 11000, 11100, 11110, 01111, 00111, 00011, 00001) each carry a two-literal decode $Q_a \\cdot Q_b\'$ sitting at the $1 \\to 0$ boundary — 10000 decodes as $Q_4Q_3\'$, 00001 as $Q_0Q_1\'$, and so on around the walk — while the two uniform states 00000 and 11111 admit no two-literal product at all: 00000 has no 1 to gate on, 11111 no 0, so their honest decodes are the five-literal $Q_4\'Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_4Q_3Q_2Q_1Q_0$.',
    'Hence the route: five switch-tail flip-flops, one five-literal trap detector wired to the direct clear, ten timing signals — eight two-literal boundary gates and two honest five-literal uniform gates — a mod-10 sequencer with its trap named and its correction wired.',
  ], answer: 'The 10-state walk above; the odd-$n$ trap 01010 ↔ 10101 (the pinned 010 ↔ 101 defect grown two bits) corrected by detecting $Q_4Q_3\'Q_2Q_1\'Q_0$ and clearing to 00000; boundary states decode in two literals, uniform states honestly in five.' },
  { kind: 'example', title: 'Self-test Q9 (L3 · synthesize). Write the register-transfer description of a 3-phase accumulator, trace it on the pinned truncation witness, and say which timing machinery supplies the phases.', steps: [
    'Take the grammar of 7.4 — control function, colon, microoperation, the comma binding several microoperations to one pulse — and name the three phases: clear, absorb, absorb again with the flag honest.',
    'So, the program: T0: $ACC \\leftarrow 0000$ — clear the accumulator; T1: $ACC \\leftarrow ACC + X$ — absorb the addend; T2: $ACC \\leftarrow ACC + X,\\ V \\leftarrow c_{out}$ — absorb once more, and latch the adder’s carry-out into the overflow flag at the very pulse that loads the sum.',
    'Now, trace it on the truncation witness, $X = 1010$ (10): T0 leaves ACC = 0000; T1 computes $0000 + 1010 = 1010$; T2 computes $1010 + 1010 = 10100$ — twenty — and the 4-bit register keeps the low four bits, 0100, while the lost weight-16 MSB arrives as $c_{out} = 1$ and lands in V: the program ends at 0100 with V = 1, the truncation-overflow witness with the confession wired in.',
    'Check the clean run for contrast, one step from the doubling law: with $X = 0111$ (7), T2 computes $0111 + 0111 = 1110$ (14) — doubling is shl, and 0111’s MSB is 0, so nothing is lost and V = 0: the same three phases, clean.',
    'Hence the timing supply, honestly: the 2-bit counter plus 2-to-4 decoder of 7.5 produces four signals T0…T3, each firing one pulse in four — the 25% duty law; a 3-phase machine wires three of the four and leaves the fourth idle, and the pass repeats every four pulses — the word-time law.',
  ], answer: 'T0: $ACC \\leftarrow 0000$; T1: $ACC \\leftarrow ACC + X$; T2: $ACC \\leftarrow ACC + X,\\ V \\leftarrow c_{out}$ — on $X = 1010$: 0000 → 1010 → 0100 with V = 1 (the truncation witness); on $X = 0111$: 0000 → 0111 → 1110 with V = 0.' },
  { kind: 'example', title: 'Self-test Q10 (L3 · synthesize). Audit the unused-state duty of a 4-bit up-down counter, and connect the audit to 7.2’s BCD audit.', steps: [
    'Take the machine first as offered: the 4-bit up-down counter walks all $2^4 = 16$ codes in both modes — the pinned censuses: $M = 1$ counts 0 → 15 → 0, $M = 0$ counts 15 → 0 → 15, under the law $T_k = M \\cdot (\\text{all lower 1}) + M\' \\cdot (\\text{all lower 0})$.',
    'So, the honest first verdict: the binary up-down counter’s unused-state duty is **empty** — there are no unused states, all 16 codes lie on the one cycle in both modes, and no lockout is possible. An audit’s first sentence here is “nothing to audit,” and a designer who invents six unused codes has audited the wrong machine.',
    'Now, do the real audit where the duty is real — the decade (BCD) variant, whose six clipped codes are the pinned 7.2 witness: walk each unused code under the D-quartet equations: 10 → 9, 11 → 4, 13 → 4 and 15 → 8 in one step; 12 → 13 → 4 and 14 → 13 → 4 in two. All six re-enter the 10-state cycle within two pulses — the D-quartet self-corrects, and the duty is discharged.',
    'Check the caveat that makes the up-down question sharp: the mode line splits the audit in two — a decade up-down counter must have its six codes walked under $M = 1$ and again under $M = 0$, because the unused-state duty is a property of the whole state graph, not of one mode’s slice; 6.4’s discipline “audit every unused state” becomes “audit every unused state in every mode.”',
    'Hence the connected answer: binary up-down — empty duty, 16/16 codes on the cycle in both modes; BCD variant — the six codes walked and self-corrected within two pulses (the pinned up-mode audit); and the honest caveat that the mode line doubles the auditor’s walk.',
  ], answer: 'Binary: no unused states — all 16 codes lie on the cycle in both modes ($M = 1$: 0 → 15 → 0; $M = 0$: 15 → 0 → 15). BCD variant: the six clipped codes re-enter within two pulses (10 → 9, 11 → 4, 13 → 4, 15 → 8 one step; 12 → 13 → 4, 14 → 13 → 4 two steps) — and the mode line demands the walk per mode.' },
  { kind: 'para', text: 'Now convert the paper into a verdict. Count recall out of four (Q1–Q4), combine out of three (Q5–Q7), synthesize out of three (Q8–Q10). The pattern of the misses matters more than the total: a missed recall rung undermines everything above it, because you cannot combine what you cannot reproduce — it names 7.1 or 7.3 as the seat to reopen. A missed combine rung points at the witnesses themselves — the shift traces and the timing law — and at the recap’s honest prices. A missed synthesis rung points at the design seats, 7.2 and 7.5, and the doorstep to chapter 8 will feel exactly that much steeper. Whatever the verdict, one property of it is certain: a score, unlike an ability, decays within a week unless you schedule its upkeep — which is the whole subject of the next section.' },

  // ======================================================================
  // SECTION 6 — THE SPACED-REPETITION SCHEDULE
  // ======================================================================
  { kind: 'heading', text: 'The spaced-repetition schedule — drill the forgettables, keep the keepers' },
  { kind: 'para', text: 'Honesty first: you will not keep this whole unit at full strength, and you should not want to. Unaided recall decays on the scale of days, and the only reliable maintenance is retrieval at increasing intervals — once tomorrow, once at three days, once at a week — because effort spent at the moment of near-forgetting buys the most retention. What the research does not decide for you is **what** to keep at full strength, and that is an engineering judgement: chapter 7’s cargo splits into two sharply different kinds, the forgettables and the keepers, and the split is not about difficulty — it is about what re-learning costs and what losing it costs.' },
  { kind: 'para', text: 'The two forgettables are the boundary-decode table and the expansion arithmetic. The decode table: six boundary states with one verified two-literal decode each — 1000: $Q_3Q_2\'$, 1100: $Q_2Q_1\'$, 1110: $Q_1Q_0\'$, 0111: $Q_2Q_3\'$, 0011: $Q_1Q_2\'$, 0001: $Q_0Q_1\'$ — plus the uniform-state honesty: 0000 and 1111 admit no two-literal product at all and take the four-literal $Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_3Q_2Q_1Q_0$; and the ledger behind it: a two-literal decode is unique only **within** the cycle ($Q_3Q_2\'$ also fires on the unused 1001, 1010 and 1011), while $Q_3Q_0\'$ is not a Johnson decode at all — it fires on three cycle states plus the unused 1010. The expansion arithmetic likewise: $(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips with $16 = 13 + 3$, beside the pinned 8-chip flagship $(16K/4K) \\times (8/4) = 4 \\times 2$ with $14 = 12 + 2$. Both are dense, numeric, and legitimately look-up-able in working life — so drill them lightly, by re-derivation rather than recitation: rebuild the decode table from the boundary idea (the decode sits at the $1 \\to 0$ boundary of each state) and the chip count from the two ratios, once this week and once the next.' },
  { kind: 'para', text: 'The two keepers are the shift traces and the ripple-versus-synchronous law, and they earn the opposite treatment. The traces on 1011 — the four shifts (0110, 0101, 0111, 1101), the serial-in walk 0000 → 1000 → 1100 → 0110 → 1011, the serial transfer with B ending at 1011 and A rotating home — recur everywhere: every register argument, every serial machine, the serial adder of 7.1 ($0111 + 0011 = 1010$ with carries 1, 1, 1, 0) is built from this one walk. The timing law likewise: $4 \\times 50 = 200$ ns against 70 ns, and its six-wide form $6 \\times 50 = 300$ ns — every timing argument in Computer Organization prices a chain exactly this way. Keepers are not drilled; take them cold, once at day 3 inside the self-test and once more at day 7 — no rehearsal before, everything from memory, because a keeper you can still produce cold is a keeper you own.' },
  { kind: 'callout', tone: 'insight', title: 'The honest reason for the split', text: 'The decode table and the chip arithmetic are reference craft — dense, factual, legitimately look-up-able, and regenerable in thirty seconds from one idea each: the $1 \\to 0$ boundary, and the two ratios. No career turns on reciting six decodes, because the boundary idea rebuilds all six. The shift traces and the timing law are structural thinking — they are the moves themselves, the atoms every later machine reuses, and structural moves do not regenerate on demand; they must be owned. Reference craft is drilled lightly by re-derivation; structural law is kept cold by retrieval. Spend your minutes where the payoff lives.' },
  { kind: 'para', text: 'The week plan, then, is four touches, spaced. **Day 1: reread 7.1 and 7.2** — the register family and the two counter families, the unit’s banks, with the 64-row census and the four-fall witness re-read rather than re-derived. **Day 3: the self-test, cold** — all ten rungs on a blank sheet, graded against the witnesses, the keepers tested inside it. **Day 5: the L3 designs** — rebuild from blank paper the mod-10 Johnson route, the 3-phase accumulator’s RTL and the unused-state audit, traps named. **Day 7: the map, from memory** — redraw the six-node concept map edge by edge and say what each edge carries, which is the retention test of the whole unit, because a map reproduced from memory is a unit re-owned. The order is the ladder’s order — recall before combine before synthesize — and the spacing is the engine: each touch is a retrieval, and retrieval at the edge of forgetting is the cheapest retention there is.' },
  { kind: 'table', caption: 'The unit’s upkeep card — two forgettables drilled by re-derivation, two keepers quizzed cold.', head: ['Memory item', 'Kind', 'Day 1', 'Day 3', 'Day 5', 'Day 7'], rows: [
    ['The boundary-decode table', 'forgettable', 're-derive 6 rows', 're-derive 2 rows', 'spot-check 2 rows', 're-derive cold'],
    ['The expansion arithmetic', 'forgettable', 're-derive 16 chips', 'one ledger check', 'the 14 = 12 + 2 flagship', 'the 16 = 13 + 3 split'],
    ['The shift traces on 1011', 'keeper', '—', 'cold: the four shifts', '—', 'cold: the B transfer'],
    ['The ripple-vs-sync law', 'keeper', '—', 'cold: 200 vs 70', '—', 'cold: 300 vs 70'],
  ] },

  // ======================================================================
  // SECTION 7 — THE DOORSTEP
  // ======================================================================
  { kind: 'heading', text: 'The doorstep — chapter 8 and the wider machine' },
  { kind: 'para', text: 'Chapter 8, **Asynchronous and Pulse-Mode Circuits**, does the one thing this unit never dared: it removes the clock. 6.1 named the races this brings — the race-around condition a plain latch inherits when its input changes while the feedback is still settling — and chapter 8 inherits every one of them as daily weather. You have already met the weather in miniature: the ripple counter **is** asynchronous clocking, each bit clocked off a neighbour’s transition, and its settle-time law — 200 ns rippling through four flip-flops, 300 ns through six — is the price of a race run deliberately. The chapter builds the discipline instead of the accident: fundamental-mode operation, where one input changes at a time and the circuit must settle between changes; and pulse-mode operation, where inputs are gated into pulses shorter than the loop delay so the feedback cannot see its own output twice. Carry there the census you own: the four characteristic equations, the transition tables, and the habit — bought with the BCD transient 1010 — of always asking what happens during the settle.' },
  { kind: 'para', text: 'Chapter 9, **Programmable and Modern Logic**, industrializes the notation. The register-transfer language of 7.4 is the direct ancestor of the hardware description languages: the control function becomes the if test, the clock pulse becomes the always trigger, the transfer arrow becomes the nonblocking assignment, the microoperation becomes the right-hand expression — the same mapping, machine-checked, that the two-line doubling program wore in Verilog dress. And the gates become look-up tables: 5.4’s logic-as-memory idea returns as the LUT, where a $k$-input cell is a $2^k$-word one-bit memory — the $2^k$ law of 7.3 reborn per cell — banked by the thousand on a modern FPGA. Everything this book drew as gates — the universal register’s four ports, the counter’s T law, the memory’s decoder — becomes configuration bits in a look-up table, and the design conversation moves from wires to behaviour.' },
  { kind: 'para', text: 'Beyond the book, two doors. Computer Organization and Architecture takes the register-transfer machine and builds the processor: the register file is 7.3’s memory holding 7.1’s registers, the ALU is 4.2’s adder now flag-honest like the truncation witness, the control unit is 7.5’s timing sequences ordering phases exactly like the accumulator’s T0, T1, T2. Theory of Computation asks the question no chapter of this book asked: what can such machines **never** do? And the answer is already in your hands in miniature — a finite register set holds finitely many states, every driven walk must repeat (the orbit censuses said so: six rotation orbits, two Johnson orbits, the stuck pair), and a machine that must repeat is a machine with a modulus. The lockout audits were the halting question wearing a technician’s coat; the theory course merely asks them of all machines at once.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE radar', text: 'Counters, timing and memory expansion are repeat marks across the papers of the exam’s Digital Logic section. The ripple-versus-synchronous computation (200 versus 70 ns, and the 300 ns six-wide form) and the expansion arithmetic (16 chips, 16 = 13 + 3) are exactly the computed answers the papers pay marks for; the Johnson routes and the unused-state audits are exactly the design questions. Note the radar’s overlap with the schedule above: what the examination repeats is what the week plan keeps — the keepers cold, the forgettables re-derived — so the upkeep card and the exam card are one card.' },

  // ======================================================================
  // THE QUIZ — key V-DLD7R: [4, 2, 3, 0, 1]
  // ======================================================================
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 6-flip-flop binary counter is built both ways from the same 50 ns flip-flops, the synchronous route adding one AND gate of 20 ns. What are the two worst-case settling times, honestly computed?',
      options: [
        'Ripple 300 ns, synchronous 300 ns — the two routes settle equally slowly, which is why both families survive on the shelf.',
        'Ripple 250 ns, synchronous 70 ns — the ripple chain pays only five delays, the first flip-flop toggling for free.',
        'Ripple 300 ns, synchronous 420 ns — the synchronous route is slower here, since all six flip-flops must wait for the gate.',
        'Ripple 200 ns, synchronous 70 ns — the ripple settles in four delays, exactly the pinned four-fall witness.',
        'Ripple 300 ns, synchronous 70 ns — the worst ripple transition complements all six flip-flops in sequence, while the sync route pays one flip-flop delay plus one gate.',
      ],
      answer: 4,
      explain: 'Correct — the worst case is the transition that complements every flip-flop, the four-fall witness $0111 \\to 1000$ grown six wide: each toggle waits for its neighbour’s fall, so the chain is six delays deep, $6 \\times 50 = 300$ ns; the synchronous route clocks all six at once, so the new state is settled after one flip-flop delay plus one gate, $50 + 20 = 70$ ns. Option 0 erases the honest trade of gates versus delay that 7.2 built — the whole point of the pair is that the two numbers differ by more than four times. Option 1 counts a chain that does not exist: nothing toggles for free, the first flip-flop’s 50 ns is paid like all the others, so the depth is $6 \\times 50 = 300$ ns, not $5 \\times 50$. Option 2 multiplies the gate across all six flip-flops, but the gate sits in the common enable path and is paid once — the synchronous route never queues flip-flop delays. Option 3 quotes the pinned four-flip-flop law, $4 \\times 50 = 200$ ns — the right law at the wrong width: six flip-flops need six delays.',
    },
    {
      q: 'A 64K×16 memory is to be built from 8K×8 chips. How many chips are needed, and how do the 16 address bits split?',
      options: [
        '8 chips, with the 14 address bits split 12 internal + 2 row-select — the pinned flagship itself.',
        '16 chips, with the split 16 = 14 + 2 — two bits of row-select cover all the rows.',
        '16 chips, with the split 16 = 13 + 3 — each 8K chip takes 13 internal bits and the 3-to-8 decoder on the high triple picks the row.',
        '64 chips, one per kiloword of address space — the depth route demands one chip per K.',
        '2 chips, with no decoder at all — widening from 8 to 16 bits is the whole job.',
      ],
      answer: 2,
      explain: 'Correct — the depth factor is $64K/8K = 8$ rows, the width factor is $16/8 = 2$ columns, so $8 \\times 2 = 16$ chips; the $2^k$ law says 64K words need 16 address bits, each 8K chip consumes 13 internally ($8K = 2^{13}$), and the 8 rows need 3 select bits — $16 = 13 + 3$, the 3-to-8 decoder on the high triple, one size up from the pinned flagship’s 14 = 12 + 2. Option 0 is the pinned 16K×8 answer — $(16K/4K) \\times (8/4) = 4 \\times 2 = 8$ chips — the right method aimed at the wrong target. Option 1 gets the count but mangles the split: 14 internal bits would suit a 16K chip, and 2 select bits address only 4 rows when the depth factor is 8. Option 3 invents a chip per kiloword: the arithmetic is the two ratios, not the raw word count, and 64 chips would over-deliver by four times. Option 4 takes only the width factor, $16/8 = 2$, and forgets the depth factor entirely — the commonest expansion error on the papers.',
    },
    {
      q: 'The pinned word is 1011. Which row of the four-shift table is written correctly?',
      options: [
        'shl: 1011 → 0111 — the shift-left wraps the MSB around into the LSB.',
        'shr: 1011 → 1101 — the shift-right wraps the LSB around into the MSB.',
        'cil: 1011 → 0101 — the circulate-left loses the MSB and takes a 0 on the right.',
        'shl: 1011 → 0110 — the MSB 1 is lost at the left end and a 0 enters at the right.',
        'cir: 1011 → 0110 — the circulate-right moves every bit one place right with a 0 entering at the left.',
      ],
      answer: 3,
      explain: 'Correct — the logical shift-left drops the MSB on the floor and feeds a 0 in at the right: $1011 \\to 0110$, the pinned first row of the census. The full table: shr $1011 \\to 0101$ (the LSB lost, 0 in at the left), cil $1011 \\to 0111$ (the MSB 1 wraps to the LSB — circulate, nothing lost), cir $1011 \\to 1101$ (the LSB 1 wraps to the MSB). Option 0 hands shl the circulate-left result: 0111 is cil’s answer, where the 1 wraps instead of dying. Option 1 hands shr the circulate-right result: 1101 is cir’s answer. Option 2 accuses a circulate of losing a bit — the one thing no circulate ever does; 0101 is shr’s answer, the logical shift that genuinely loses the LSB. Option 4 accuses cir of feeding in an external 0 — 0110 is shl’s answer, and a rotate takes nothing from outside; that is exactly why rotation preserves the word’s weight.',
    },
    {
      q: 'Register A = 1011 transfers its word serially into B = 0000, one bit per pulse: A’s serial output feeds B’s serial input, and A’s output is also looped back into A’s own serial input. What do the two registers hold after 4 pulses?',
      options: [
        'B = 1011 — and A = 1011 too: B receives the word LSB-first while A, circulating, rotates home.',
        'B = 1101 — the bits arrive MSB-first and stack in that order.',
        'B = 0101 — four pulses deliver only half the word, so B keeps a fragment.',
        'B = 0000 — a serial transfer reads A without writing B; nothing ever loads.',
        'B = 1011 but A = 0000 — the transfer empties the source to fill the destination.',
      ],
      answer: 0,
      explain: 'Correct — the pinned serial-transfer witness: B starts 0000 and receives the SI sequence 1, 1, 0, 1 (the word 1011 read LSB-first), walking 0000 → 1000 → 1100 → 0110 → 1011 over the four pulses; meanwhile A, looped home, walks 1011 → 1101 → 1110 → 0111 → 1011 — rotate-right by $n$ restores the word, no bit lost. Option 1 reverses the order of arrival: an MSB-first feed would stack to 1101, but the register takes the LSB first, which is exactly why the stream is 1, 1, 0, 1 and not 1, 0, 1, 1. Option 2 miscounts the pulses — one bit lands per pulse, so four pulses deliver the whole four-bit word, the shift-register law. Option 3 confuses the transfer with a read-only peek on a bus — B is loaded bit by bit through its serial input, and the witness says it ends holding the word. Option 4 claims the source is drained — the circulation law is precisely the cure for that: looping A’s output to its input rotates the word, and after $n$ pulses A holds its own word again, which is what makes serial transfer a copy rather than a move.',
    },
    {
      q: 'A mod-10 timing sequence is built as a 5-flip-flop Johnson (switch-tail) counter — $2n = 10$ states from $n = 5$. What is the honest trap, and the correction?',
      options: [
        'No trap: the cycle’s 10 states are all $2^5 = 32$ codes, so lockout is impossible.',
        'The alternating pair 01010 ↔ 10101 forms a stuck two-cycle — the odd-$n$ defect, the pinned 3-bit trap grown two bits — and the correction detects the trap word and forces the reset to 00000, re-entering the 10-state cycle.',
        'The trap is that $2n = 10$ exceeds the 16 codes five flip-flops offer, so the counter cannot be built at all.',
        'The trap pair exists only for even $n$ — odd $n$ is immune, since $2n = 10$ is an even number of states.',
        'The correction is a sixth flip-flop: a mod-12 Johnson avoids odd $n$ and needs no audit.',
      ],
      answer: 1,
      explain: 'Correct — five flip-flops offer 32 codes, the cycle carries 10 of them, and because $n = 5$ is odd the two alternating words 01010 and 10101 map into each other under the switch-tail law, a stuck two-cycle exactly like the pinned 3-bit pair 010 ↔ 101; the forced-reset correction detects one trap word (a five-literal product) and clears to 00000, which sits on the main cycle. Option 0 conflates the cycle with the whole code space — 10 of 32, so 22 codes sit off the cycle (one step: $32 - 10$), and power-up can land on any of them. Option 2 gets the width arithmetic backwards — five flip-flops offer 32 codes, not 16, and $10 < 32$: the build is easy, the danger is lockout, not impossibility. Option 3 inverts the law — the trap is the odd-$n$ defect: the pinned 3-bit mod-6 carries the 010 ↔ 101 stuck pair precisely because 3 is odd, while even $n$ splits the codes into two same-shape orbits. Option 4 changes the machine instead of correcting it — a sixth flip-flop gives $2n = 12$ states, a different modulus, and even-$n$ Johnson still leaves 52 of 64 codes off the cycle (one step: $64 - 12$), so the audit never retires.',
    },
  ] },

  // ======================================================================
  // THE EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'From memory: the four-port census. Write the universal register’s four select codes, the mode each commands, and the engine witness for each mode.',
        solution: [
          'Take the select pair: $s_1s_0$ commands one of four ports — 00 hold, 01 shift-right, 10 shift-left, 11 parallel-load — and the engine walked all 16 register states under all four codes: the 64-row census, $16 \\times 4 = 64$ rows.',
          'So, the hold witness: $s_1s_0 = 00$ gates every flip-flop to its own state — 0110 stays 0110 across the pulse; the word waits.',
          'Now, the two shift witnesses: 01 with $SI_R = 1$ walks 0110 → 1011 — every bit one place right, the serial 1 entering at the left, the LSB falling off the right; 10 with $SI_L = 0$ walks 1011 → 0110 — every bit one place left, the 0 entering at the right, the MSB falling off the left. The pair closes a loop: shift-right then shift-left returns the word.',
          'Check the load witness: 11 opens the parallel path — the mux law $d = LI + L\'Q$ wearing a select code — and a register holding 0110 loads 1001, holding 1001 after the pulse.',
          'Hence the census card: 00 hold, 0110 → 0110; 01 shift-right, 0110 → 1011; 10 shift-left, 1011 → 0110; 11 load, 1001 in — four codes, four ports, four engine witnesses, 64 rows behind them.',
        ],
        answer: '00 hold (0110 → 0110), 01 shift-right with $SI_R = 1$ (0110 → 1011), 10 shift-left with $SI_L = 0$ (1011 → 0110), 11 parallel-load (0110 loads 1001 → 1001) — the 64-row census over all 16 states.',
      },
      {
        q: 'Reproduce the $2^k$ law row — the address bits for 1K, 4K, 16K and 64K words — then size the 64K×16 memory from 8K×8 chips on both ledgers, and say where this item sits in the unit’s week plan: which band, which days, and why.',
        figures: [{ caption: 'The week plan as a schedule strip: the day-1, day-3, day-5 and day-7 touches with their tasks, and beneath them the amber forgettables band — the boundary-decode table and the expansion arithmetic, re-derived weekly — and the green keepers band, the shift traces and the ripple-vs-sync law.', svg: dld7RScheduleSvg() }],
        solution: [
          'Take the law: $k$ address bits select $2^k$ words — the pinned row reads 1K = 10 bits, 4K = 12, 16K = 14, 64K = 16.',
          'So, the chip arithmetic, from the two ratios: depth $64K/8K = 8$ rows; width $16/8 = 2$ columns; $8 \\times 2 = 16$ chips; the split: 16 address bits = 13 internal (each 8K = $2^{13}$ chip) + 3 row-select (the 3-to-8 decoder on the high triple), so $16 = 13 + 3$.',
          'Now, both ledgers, the flagship’s discipline: the target is $64K \\times 16 = 1{,}048{,}576$ bits; the parts deliver $16 \\times (8K \\times 8) = 16 \\times 65{,}536 = 1{,}048{,}576$ bits — the books balance.',
          'Check the decoder against the literal law: the 3-to-8 row decoder bills $2^3 \\cdot 3 = 24$ gate-input literals — one step up from the pinned 2-to-4’s 8.',
          'Hence the scheduling verdict: the expansion arithmetic is a forgettable — dense, numeric, look-up-able — so it lives in the week plan’s amber band, re-derived at the day-1, day-3, day-5 and day-7 touches rather than recited; the figure’s amber band is its home, and “re-derive weekly” is the whole policy.',
        ],
        answer: '1K = 10, 4K = 12, 16K = 14, 64K = 16 address bits; 16 chips with $16 = 13 + 3$ (the 3-to-8 decoder, 24 literals); 1,048,576 bits on both ledgers — a forgettable, re-derived weekly per the amber band of the week plan.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Compute the worst-case settling time of a 6-flip-flop ripple counter built from 50 ns flip-flops, compare it with the synchronous route (one flip-flop delay plus one 20 ns AND gate), and name the pinned 4-bit witness the computation generalizes.',
        solution: [
          'Take the worst case: the transition that complements every flip-flop — the four-fall witness $0111 \\to 1000$ grown six wide, $011111 \\to 100000$ — bit 0 by the pulse, each higher bit by its neighbour’s $1 \\to 0$ fall.',
          'So, the ripple chain is six delays deep: $6 \\times 50 = 300$ ns worst case — one step up from the pinned 4-bit law, $4 \\times 50 = 200$ ns.',
          'Now, the synchronous route: all six flip-flops share the clock, so the new state is settled after one flip-flop delay plus one AND gate — $50 + 20 = 70$ ns, the pinned figure, whatever the width.',
          'Check the generalization: the ripple law scales as $n \\times 50$ ns (200 at $n = 4$, 300 at $n = 6$) while the sync law stays at 70 ns — the gap widens with every flip-flop, which is the whole content of the gates-versus-delay trade.',
          'Hence the pair, honestly labelled: 300 ns ripple against 70 ns synchronous — the pinned witness, one step up — and the honest price of the clock paid in gates.',
        ],
        answer: 'Ripple: $6 \\times 50 = 300$ ns; synchronous: $50 + 20 = 70$ ns — the pinned $200$-versus-$70$ law generalized from four flip-flops to six, with the four-fall witness $0111 \\to 1000$ as the named ancestor.',
      },
      {
        q: 'Walk the serial transfer: A = 1011 wired to circulate (its serial output looped to its own serial input), B = 0000 with its serial input fed from A’s serial output. Give both registers after each of the 4 pulses, and state the two laws the walk witnesses.',
        solution: [
          'Take the serial stream first: read A LSB-first, so the bits leave in the order 1, 1, 0, 1 — the word 1011 read from its right end.',
          'So, B’s walk, one bit per pulse: 0000 → 1000 → 1100 → 0110 → 1011 — the pinned shift-register witness; B ends holding the whole word.',
          'Now, A’s walk, circulating: 1011 → 1101 → 1110 → 0111 → 1011 — the pinned rotate-right trace; after $n = 4$ pulses A holds its own word again, no bit lost.',
          'Check the two laws against the pins: after pulse 4, B = 1011 = A’s original word — the serial-transfer witness — and A’s return to 1011 is the circulation law, rotate-right by $n$ restores the word; together they make the transfer a copy, not a move.',
          'Hence the honest cost: four pulses for four bits — one word time — the serial-versus-parallel trade of the recap (wires versus time) priced exactly on this walk.',
        ],
        answer: 'B: 0000 → 1000 → 1100 → 0110 → 1011; A (circulating): 1011 → 1101 → 1110 → 0111 → 1011 — B receives the word LSB-first (the transfer law) and A rotates home (the circulation law): a copy at the price of one word time.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Design a mod-10 timing sequence as a 5-flip-flop Johnson (switch-tail) counter, end to end: the state walk, the honest trap, the correction, and the decode table’s honesty — boundary states and uniform states both.',
        solution: [
          'Take the switch-tail law — the complement of the last stage feeds the first, all the others shift — and grow the pinned 4-bit walk by one flip-flop: 00000 → 10000 → 11000 → 11100 → 11110 → 11111 → 01111 → 00111 → 00011 → 00001 → 00000, giving $2n = 10$ timing states from $n = 5$ flip-flops.',
          'So, name the trap honestly: $n = 5$ is odd, and odd $n$ is the pinned defect’s habitat — the 3-bit mod-6’s stuck pair 010 ↔ 101; grown two bits, the alternating words 01010 and 10101 map into each other and form the same stuck two-cycle, with 10 of the 32 codes on the main cycle and 22 off it (one step: $32 - 10$).',
          'Now, the correction — the pinned forced reset, one size up: detect the trap word 10101 with the five-literal product $Q_4Q_3\'Q_2Q_1\'Q_0$ and drive the direct clear to 00000, which sits on the main cycle; the 3-bit flagship’s detector $Q_2Q_1\'Q_0$ is the same idea at width 3.',
          'Check the decode table against the pinned honesty ledger: the eight boundary states (10000, 11000, 11100, 11110, 01111, 00111, 00011, 00001) each carry a two-literal decode $Q_a \\cdot Q_b\'$ at the $1 \\to 0$ boundary — 10000 is $Q_4Q_3\'$, 00001 is $Q_0Q_1\'$ — while the uniform states 00000 and 11111 admit no two-literal product and take the honest five-literal $Q_4\'Q_3\'Q_2\'Q_1\'Q_0\'$ and $Q_4Q_3Q_2Q_1Q_0$.',
          'Hence the route: five switch-tail flip-flops, one five-literal trap detector wired to the direct clear, ten timing signals — eight cheap two-literal boundary gates and two honest five-literal uniform gates — a mod-10 sequencer with its trap named and its correction wired.',
        ],
        answer: 'The 10-state walk above; the odd-$n$ trap 01010 ↔ 10101 corrected by detecting $Q_4Q_3\'Q_2Q_1\'Q_0$ and clearing to 00000; the eight boundary states decode in two literals, the two uniform states honestly in five.',
      },
      {
        q: 'Retention engineering. Rate the unit’s four cargoes — the boundary-decode table, the expansion arithmetic, the shift traces, the ripple-vs-sync law — as forgettables or keepers, justify each rating, and design the seven-day schedule that keeps all four alive.',
        figures: [{ caption: 'The week plan as designed in this solution: day 1 rereads 7.1 and 7.2, day 3 takes the self-test cold, day 5 redoes the L3 designs, day 7 redraws the map from memory — with the forgettables re-derived weekly in the amber band and the keepers kept cold in the green band.', svg: dld7RScheduleSvg() }],
        solution: [
          'Take the rating question as a cost question: what does re-learning the item cost, and what does losing it cost? The boundary-decode table and the expansion arithmetic are dense, numeric and look-up-able — reference craft; the shift traces and the ripple-vs-sync law are the structural moves every later machine reuses — structural law.',
          'So, the forgettables are drilled by re-derivation, never recitation: the decode table rebuilt weekly from the boundary idea (each decode $Q_a \\cdot Q_b\'$ sits at a $1 \\to 0$ boundary, plus the uniform-state honesty) and the chip arithmetic recomputed from the two ratios — $(64K/8K) \\times (16/8) = 8 \\times 2 = 16$ chips with $16 = 13 + 3$ — at the day-1, day-3, day-5 and day-7 touches.',
          'Now, the keepers are kept cold, because they recur everywhere: the 1011 traces (the four shifts, the SI walk 0000 → 1000 → 1100 → 0110 → 1011, the B transfer) and the timing law ($4 \\times 50 = 200$ ns against 70 ns, and the six-wide 300 ns) return in every register, counter and memory argument of chapter 8 and Computer Organization — cold-test them at day 3, inside the self-test, and again at day 7.',
          'Check the week plan’s order against the ladder’s levels: day 1 recall (reread 7.1 and 7.2, the register family and the two counter families), day 3 the whole ladder cold, day 5 the three L3 designs rebuilt from blank paper (the mod-10 Johnson route, the accumulator RTL, the unused-state audit), day 7 the map from memory — the six nodes and what each edge carries.',
          'Hence the policy on one card: drill the forgettables weekly by re-derivation, keep the keepers cold, and let a failed cold test demote its item into next week’s drill — the strip below is the whole schedule.',
        ],
        answer: 'Forgettables: the boundary-decode table and the expansion arithmetic — re-derived at days 1, 3, 5 and 7. Keepers: the shift traces and the ripple-vs-sync law — cold at day 3 (inside the self-test) and day 7. The week: day 1 reread 7.1 + 7.2; day 3 the self-test cold; day 5 the L3 designs; day 7 the map from memory.',
      },
    ] },
  ] },
]
