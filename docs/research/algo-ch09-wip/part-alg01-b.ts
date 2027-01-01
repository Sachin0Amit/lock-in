import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.1 AMORTIZED ANALYSIS: THE THREE METHODS — CS RUN 79, seat alg01.   */
/* Part B: the binary-counter witness, the three methods side by side,  */
/* the promise (total, never one operation), callouts, formula cards   */
/* and the pinned quiz. Numbers are the pin engine's (pin_check_alg9.py */
/* section 9.1): [16,8,4,2] flips = 30, 1.875 amortized, worst single   */
/* 4 (0111->1000 and 1111->0000; the carry-out is not a bit flip).      */
/* Quiz key [0,1,4,4,3]. Born-ELI5 per amendment 17.                    */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
/* the 4-bit register, step by step: value after each of the 16 increments */
const STATES = Array.from({ length: 16 }, (_, k) => (k + 1) % 16)
const FLIPS_PER_BIT = [16, 8, 4, 2]

/* ---------- Body figure 5 — the binary counter flip table ---------- */
function figCounterSvg(): string {
  const W = 540
  const H = 222
  const x0 = 58
  const cellW = 26
  const cellH = 24
  const top = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'A 4-bit counter after each of 16 increments', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'green = bit switched on · red = bit switched off · grey = unchanged', '#64748b', 10.5, 'middle')
  out += txt(x0 + 16 * cellW + 31, top - 6, 'flips', '#64748b', 10.5, 'middle', 700)
  for (let b = 3; b >= 0; b--) {
    const y = top + (3 - b) * cellH
    out += txt(x0 - 8, y + cellH / 2 + 3.8, `bit ${b}`, '#334155', 10.5, 'end', 700)
    for (let i = 1; i <= 16; i++) {
      const now = (STATES[i - 1] >> b) & 1
      const before = ((i - 1) % 16 >> b) & 1
      const flipped = now !== before
      const x = x0 + (i - 1) * cellW
      out += `<rect x="${r1(x + 1.5)}" y="${r1(y + 1.5)}" width="${cellW - 3}" height="${cellH - 3}" rx="3" fill="${flipped ? (now === 1 ? '#059669' : '#dc2626') : '#e2e8f0'}"/>`
      out += txt(x + cellW / 2, y + cellH / 2 + 3.8, String(now), flipped ? '#ffffff' : '#64748b', 10.5, 'middle', flipped ? 700 : 400)
    }
    const px = x0 + 16 * cellW + 16
    out += `<rect x="${px}" y="${r1(y + 3)}" width="30" height="${cellH - 6}" rx="8" fill="#1e293b"/>`
    out += txt(px + 15, y + cellH / 2 + 3.8, String(FLIPS_PER_BIT[b]), '#ffffff', 11, 'middle', 700)
  }
  for (let i = 1; i <= 16; i++) {
    const x = x0 + (i - 1) * cellW + cellW / 2
    const hot = i === 8 || i === 16
    out += txt(x, top + 4 * cellH + 16, String(i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += txt(W / 2, H - 30, 'flips per bit [16, 8, 4, 2] = 30 in all → 30/16 = 1.875 flips per increment', '#334155', 10.5, 'middle', 700)
  out += txt(W / 2, H - 12, 'increment 16 rolls 1111 → 0000: the carry-out is not a bit flip', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Grid of four rows, bit 3 to bit 0, and sixteen columns, one per increment, showing the bits of a four-bit counter after each increment. Green cells are bits switched on, red cells are bits switched off, grey cells are unchanged. The flips per bit are sixteen, eight, four and two, thirty in all, which is 1.875 flips per increment.',
    out,
  )
}

/* ---------- Body figure 6 — amortized against the worst single ---------- */
function figContrastSvg(): string {
  const W = 560
  const H = 304
  const base = 244
  const unit = 18.5
  const barW = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Amortized cost against the worst single operation', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'both panels share one scale: one step or one flip is the same height', '#64748b', 10.5, 'middle')
  for (const v of [2, 4, 6, 8]) {
    const y = base - v * unit
    out += `<line x1="44" y1="${r1(y)}" x2="${W - 12}" y2="${r1(y)}" stroke="#e2e8f0" stroke-width="1"/>`
    out += txt(38, y + 3.8, String(v), '#64748b', 10.5, 'end')
  }
  out += `<line x1="290" y1="48" x2="290" y2="282" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += txt(162, 58, 'Growing shelf: 16 inserts', '#1e293b', 11.5, 'middle', 700)
  out += txt(436, 58, '4-bit counter: 16 increments', '#1e293b', 11.5, 'middle', 700)
  const bars = [
    { x: 64, v: 9, c: '#dc2626', l1: 'worst single', l2: 'insert' },
    { x: 138, v: 3, c: '#2563eb', l1: 'amortized', l2: 'cost' },
    { x: 212, v: 1.9375, c: '#059669', l1: 'true', l2: 'average' },
    { x: 340, v: 4, c: '#dc2626', l1: 'worst single', l2: 'increment' },
    { x: 414, v: 2, c: '#2563eb', l1: 'amortized', l2: 'bound' },
    { x: 488, v: 1.875, c: '#059669', l1: 'true', l2: 'average' },
  ]
  for (const b of bars) {
    const h = b.v * unit
    out += `<rect x="${b.x}" y="${r1(base - h)}" width="${barW}" height="${r1(h)}" rx="3" fill="${b.c}"/>`
    out += txt(b.x + barW / 2, base - h - 6, String(b.v), b.c, 11.5, 'middle', 700)
    out += txt(b.x + barW / 2, 262, b.l1, '#334155', 10.5, 'middle', 700)
    out += txt(b.x + barW / 2, 276, b.l2, '#334155', 10.5, 'middle')
  }
  out += `<line x1="44" y1="${base}" x2="${W - 12}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += txt(W / 2, H - 10, 'the tall red bar is real and rare; the short bars are the honest price over the whole run', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Two bar panels on one scale. Left, the growing shelf over sixteen inserts: the worst single insert costs nine steps, the amortized cost is three and the true average is 1.9375. Right, the four-bit counter over sixteen increments: the worst single increment flips four bits, the amortized bound is two and the true average is 1.875.',
    out,
  )
}

export const blocks01b: Block[] = [
  { kind: 'heading', text: 'A Counter Made of Light Switches' },
  { kind: 'para', text: 'Here is the second toy. Picture a row of four light switches. Each switch is a **bit**: off is 0 and on is 1. Together they show a number. 0000 is zero. 0001 is one. 0010 is two. A counter built this way is a **binary counter**.' },
  { kind: 'para', text: 'Adding one is a little dance. Look at the rightmost switch. If it is off, turn it on. Done. If it is on, turn it off and carry one step to the left. Repeat until you find an off switch.' },
  { kind: 'algorithm', title: 'Adding one to a row of switches', lines: [
    { code: 'INCREMENT(A)                        // A[0] is the rightmost switch' },
    { code: 'i = 0' },
    { code: 'while i is inside A and A[i] == 1:   // a run of on switches', note: 'each on switch is turned off: one flip' },
    { code: '    A[i] = 0' },
    { code: '    i = i + 1' },
    { code: 'if i is inside A:' },
    { code: '    A[i] = 1                        // the first off switch turns on: one flip', note: 'if the run of on switches reaches the left end, the carry falls off the row' },
  ], note: 'On a 4-bit counter the last dance turns 1111 into 0000. The carry that falls off the end is the carry-out, and it is not a bit flip.' },
  { kind: 'para', text: 'The cost of a dance is the number of **flips**. A flip is one switch changing, either way. Adding one to 0011 flips three switches: two are turned off and one is turned on.' },
  { kind: 'para', text: 'Now run the dance 16 times. Start at 0000, climb to 1111, and take one more step. Count the flips switch by switch.' },
  { kind: 'table', caption: 'Flips of a 4-bit counter over 16 increments: [16, 8, 4, 2] flips = 30 in all.', head: ['Switch', 'Flips in 16 increments', 'Why'], rows: [
    ['bit 0 (rightmost)', '16', 'it changes on every single increment'],
    ['bit 1', '8', 'it changes on every second increment'],
    ['bit 2', '4', 'it changes on every fourth increment'],
    ['bit 3 (leftmost)', '2', 'it changes on every eighth increment'],
    ['All four switches', '30', '16 + 8 + 4 + 2 = 30 flips'],
  ] },
  { kind: 'figure', caption: 'A 4-bit counter after each of the 16 increments. Green cells are switched on and red cells are switched off. The flips per bit are [16, 8, 4, 2], which is 30 flips in all.', svg: figCounterSvg() },
  { kind: 'para', text: 'The rightmost switch works hard: 16 flips. Its neighbour works half as much: 8 flips. Then 4, then 2. The flips per bit are [16,8,4,2] flips = 30 in all. Divide by the 16 increments. The amortized cost is 1.875 flips per increment.' },
  { kind: 'para', text: 'What is the worst single dance? Four flips, and it happens twice. Going from 0111 to 1000 flips four switches. Going from 1111 to 0000 also flips four. The fifth change, the carry-out, falls off the end of the row. The carry-out is not a bit flip.' },
  { kind: 'para', text: 'So the worst single increment costs 4 flips. The average is 1.875. Once again the scary moment is real, and rare.' },
  { kind: 'terms', items: [
    { term: 'Binary counter', def: 'A row of bits that stores a number and adds one by flipping bits from right to left. Our register has four bits, so it counts from 0000 up to 1111 and then rolls over.' },
    { term: 'Bit flip', def: 'One bit changing its value, from 0 to 1 or from 1 to 0. It is the unit of cost for the counter, as one step is for the shelf.' },
    { term: 'Carry-out', def: 'The one that would be carried past the leftmost bit when the whole register is full of ones. It leaves no bit changed, so it is not a bit flip.' },
    { term: 'Rollover', def: 'The increment that turns 1111 into 0000 on a 4-bit register. It flips four bits and drops the carry-out.' },
    { term: 'Bound', def: 'A number that a total cost is promised not to exceed. An amortized bound is a limit on the whole sequence, stated per operation.' },
  ] },
  { kind: 'para', text: 'The accounting method has a neat trick for the counter. Charge 2 coins per increment. One coin pays for turning a switch on. The other coin sits on that switch. Later, when the switch must turn off, the coin on it pays the bill. Every on switch carries a coin, so every turn-off is already paid for.' },
  { kind: 'para', text: 'Run it on our register. Sixteen increments bring 32 coins. The flips cost 30. Two coins remain, and the bank never dipped below zero.' },
  { kind: 'para', text: 'The potential method works here too. Let the score be the number of on switches. A plain increment turns on one more switch than it turns off. The score rises by 1, so the amortized cost is 2 flips. The rollover from 1111 to 0000 turns off four switches and turns on none. The score falls by 4, so its amortized cost is 0. The rollover is a free ride, paid for by everything before it.' },
  { kind: 'figure', caption: 'Amortized cost against the worst single operation. On the left, the growing shelf: the worst insert costs 9, the amortized cost is 3 and the true average is 1.9375. On the right, the 4-bit counter: the worst increment flips 4 bits, the amortized bound is 2 and the true average is 1.875.', svg: figContrastSvg() },
  { kind: 'heading', text: 'Three Methods, One Promise' },
  { kind: 'para', text: 'Step back and look at the three methods. They are three ways of keeping the same books. The aggregate method splits one bill. The accounting method collects pocket money. The potential method watches a ball on a hill. All three answer one question. How expensive is a whole run, per operation?' },
  { kind: 'table', caption: 'The three methods on our two toys: different bookkeeping, the same kind of promise.', head: ['Method', 'Home picture', 'What you find', 'Growing shelf, 16 inserts', '4-bit counter, 16 increments'], rows: [
    ['Aggregate', 'Split the whole bill equally', 'The total cost, then divide by the number of operations', '31/16 = 1.9375 steps per insert', '30/16 = 1.875 flips per increment'],
    ['Accounting', 'Pocket money in a piggy bank', 'A charge per operation; the credit never goes below zero', 'Charge 3; min credit 2; 17 left at the end', 'Charge 2; the bank never goes below zero'],
    ['Potential', 'A ball on a hill', 'A score for each state; the end is at least as high as the start', 'Phi = 2n - m; amortized cost 3 every insert', 'Phi = number of on bits; 2 per increment, 0 on the rollover'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The promise of amortized analysis', text: 'For any sequence of operations, a valid set of amortized costs satisfies this: the sum of the amortized costs is at least the sum of the actual costs. The accounting method earns this by keeping the credit at zero or above at every moment. The potential method earns it whenever the final potential is at least the first. In five-year-old words: if the money jar is never in debt, or the ball ends no lower than it started, then the pocket money we set aside was always enough.' },
  { kind: 'para', text: 'Which method should you reach for? Here is a simple guide.' },
  { kind: 'list', marker: 'roman', items: [
    'Need only a total? Use the aggregate method. Add everything and divide. It is the simplest, and it gives the exact average for that run.',
    'Do different operations cost different amounts? Use the accounting method. Give each kind of operation its own charge. Then check that the credit never goes negative.',
    'Is the structure hard to put coins on? Use the potential method. Give the whole structure one score. It is the most flexible of the three.',
    'Whatever you choose, check validity. Credit at zero or above, or a final potential at least as high as the first. Without that check, the bound is only a wish.',
    'Expect more than one right answer. Any valid bound will do. Pick the simplest one you can prove.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'A bound, not a single truth', text: 'The three methods gave three numbers for the shelf: 1.9375, 3 and 3. All three are correct. None of them is "the" amortized cost. An amortized cost is a bound on a total, and bounds come in many sizes.' },
  { kind: 'para', text: 'The exact average even moves with the length of the run. Stop after 8 inserts and it is 1.875. Stop after 15 and it is 2. Stop after 16 and it is 1.9375. Stop after 17, just after a big move, and it is 48/17, about 2.82.' },
  { kind: 'para', text: 'So no number below 3 works for every length. Right after each doubling, the average creeps closer and closer to 3. That is why the accounting and potential methods charge 3.' },
  { kind: 'callout', tone: 'warn', title: 'Not average case, and not a promise about one operation', text: 'Two mix-ups trip up almost everyone. First, an amortized bound is not an average-case bound. An average-case bound assumes the inputs are random in some way. An amortized bound assumes nothing: it holds for every sequence, even one chosen by someone trying to be difficult. Second, an amortized cost is not a limit on any single operation. The ninth insert really costs nine steps. An amortized cost is a promise about the total, never about one operation.' },
  { kind: 'para', text: 'So return to the piggy bank. Nobody promises that each week is cheap. The promise is about the year. If the small coins of the quiet weeks cover the one big bill, the saving plan is sound. Amortized analysis is that promise, written with three kinds of bookkeeping.' },
  { kind: 'callout', tone: 'insight', title: 'The register, in one breath', text: 'Sixteen inserts make copy moves 15 and a total cost 31. The aggregate amortized cost is 31/16 = 1.9375, with doubling inserts [2,3,5,9]. The accounting method uses charge 3: min credit 2, credit 17 at n=16 and 9 at n=8. The potential method uses Phi = 2n - m: Phi(0) = -1, amortized 3 every insert, Phi(9) = 2 and Phi(16) = 16. The binary counter gives [16,8,4,2] flips = 30, so 1.875 amortized, with worst single 4.' },
  { kind: 'callout', tone: 'historical', title: 'A word from the counting house', text: 'To amortize a debt is to pay it off in small instalments, and bookkeepers used the word long before programmers did. Computer scientists borrowed it in the 1980s. The name is credited to Daniel Sleator and Robert Tarjan. Robert Tarjan\'s 1985 survey paper, Amortized Computational Complexity, gathered the accounting and potential methods in one place. In five-year-old words: grown-ups already had a word for paying a big bill little by little, and programmers borrowed it for paying for slow steps little by little.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style questions on amortized analysis usually take four shapes. (1) A numerical on a doubling table: the total number of moves or the amortized cost per insert. (2) A binary-counter count, where the trap is the carry-out. (3) A concept question on which method assigns a fixed charge, or on what makes a potential function valid. (4) A true-or-false statement that mixes "amortized" with "average case". These are exam-style patterns, not questions from any real past paper. Our 16-insert register is a good self-test: 15 moves, total 31, average 1.9375, charge 3.' },
  { kind: 'formula', name: 'Aggregate amortized cost', latex: '\\hat{c} = \\frac{1}{n} \\sum_{i=1}^{n} c_i', note: 'Add the real cost of every operation in a sequence, then divide by the number of operations. On our shelf: 31/16 = 1.9375.' },
  { kind: 'formula', name: 'Accounting validity', latex: '\\sum_{i=1}^{n} \\hat{c}_i \\ge \\sum_{i=1}^{n} c_i', note: 'Charges are valid if the credit never goes negative at any point. With charge 3 on our shelf the smallest balance is min credit 2.' },
  { kind: 'formula', name: 'Amortized cost in the potential method', latex: '\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})', note: 'The real cost plus the change in potential. For our shelf every insert comes out at amortized 3.' },
  { kind: 'formula', name: 'Telescoping total', latex: '\\sum_{i=1}^{n} \\hat{c}_i = \\sum_{i=1}^{n} c_i + \\Phi(D_n) - \\Phi(D_0)', note: 'The middle potentials cancel in pairs. The amortized total bounds the real total whenever the final potential is at least the first.' },
  { kind: 'formula', name: 'Potential of the doubling shelf', latex: '\\Phi = 2n - m', note: 'Twice the number of toys minus the capacity. It starts at Phi(0) = -1 and reaches Phi(16) = 16, so it is a valid potential.' },
  { kind: 'formula', name: 'Cost of n inserts into a doubling shelf', latex: '\\sum_{i=1}^{n} c_i \\le 3n - 3 < 3n', note: 'The moves form a doubling chain 1 + 2 + 4 + ..., which stays below 2n. So inserts cost less than 3 each, amortized, for every length of run.' },
  { kind: 'formula', name: 'Flips of a k-bit counter', latex: '\\text{total flips} = 2^{k+1} - 2 \\quad\\Rightarrow\\quad \\text{amortized} = 2 - \\frac{2}{2^{k}} < 2', note: 'After a full sweep of a k-bit register each bit flips half as often as its neighbour. Our 4-bit run gives [16, 8, 4, 2] flips = 30, so 1.875 each. A 5-bit run gives 62 flips, so 1.9375 each.' },
  { kind: 'quiz', title: 'Check yourself: the three methods', items: [
    { q: 'A toy shelf starts with room for 1 toy and doubles each time it fills. How many toys are moved in total during the first 16 inserts?', options: [
      '15 toys: 1 + 2 + 4 + 8, moved at inserts 2, 3, 5 and 9',
      '16 toys: one move for every insert',
      '8 toys: only the last and biggest move counts',
      '31 toys: every insert and every move added together',
      '0 toys: the shelf never fills up',
    ], answer: 0, explain: 'The shelf doubles at inserts 2, 3, 5 and 9, moving 1, 2, 4 and 8 toys, which is copy moves 15. Option 1 mistakes placing a toy for moving one. Option 2 counts only the last move. Option 3 is the total cost 31, which also includes the 16 placements. Option 4 forgets that the shelf really does fill.' },
    { q: 'What is the aggregate amortized cost per insert for those 16 inserts?', options: [
      '31 steps, because that is what the whole run costs',
      '31/16 = 1.9375 steps, the total cost shared out by 16',
      '3 steps, because that is the charge in the accounting method',
      '9 steps, because the ninth insert is the most expensive',
      '2 steps, because most inserts cost about 2',
    ], answer: 1, explain: 'The aggregate method divides the total cost 31 by the 16 inserts, giving 31/16 = 1.9375. Option 0 is the whole bill, not a share. Option 2 is the accounting and potential charge, a bound rather than this exact average. Option 3 is the worst single insert. Option 4 is a guess: most inserts cost exactly 1.' },
    { q: 'With the potential Phi = 2n - m, what is the amortized cost of the insert that doubles the shelf from capacity 8 to 16?', options: [
      '9, the number of steps it really takes',
      '17, the credit left after 16 inserts',
      '−6, the drop in the potential',
      '6, the size of the drop without its sign',
      '3, because the real cost 9 plus the potential change (2 − 8) is 3',
    ], answer: 4, explain: 'This is the ninth insert: it moves 8 toys and places 1, so its real cost is 9. The potential falls from Phi(8) = 8 to Phi(9) = 2, a change of −6, and 9 + (−6) = 3. Option 0 stops at the real cost. Option 1 is a credit from the accounting bank. Options 2 and 3 quote the potential change alone and forget to add the real cost.' },
    { q: 'Which statement about the potential Phi = 2n - m for our shelf is correct?', options: [
      'Phi is 0 at the start, because the shelf is empty',
      'Phi never changes on an insert that doubles the shelf',
      'Phi(9) = 16 and Phi(16) = 2, because the score falls as the shelf fills',
      'Phi becomes negative after every doubling',
      'Phi(0) = -1, Phi(9) = 2 and Phi(16) = 16, and the score never falls below its start',
    ], answer: 4, explain: 'The shelf is born with n = 0 toys and m = 1 slot, so Phi(0) = -1. After 9 inserts it reads 2, after 16 it reads 16, and it never drops below −1, so it is a valid potential. Option 0 forgets the one empty slot. Option 1 is false: doubling inserts lower the score. Option 2 swaps the two readings. Option 3 is false: after the first insert the score is never below 1.' },
    { q: 'A 4-bit counter starts at 0000 and is incremented 16 times. Which count is right?', options: [
      'Bit 0 flips 16 times, and that is also the total number of flips',
      'The worst single increment flips all 16 bits',
      'Every increment flips exactly 2 bits',
      'The bits flip [16,8,4,2] times, 30 flips in all, so the amortized cost is 1.875',
      'The carry-out of 1111 → 0000 counts as a fifth flip',
    ], answer: 3, explain: 'Bit 0 flips on every increment, bit 1 on every second one, and so on, giving [16,8,4,2] flips, 30 in all, and 30/16 = 1.875. Option 0 forgets the other three bits. Option 1 confuses 16 increments with 16 bits: the register has only 4. Option 2 is false: most increments flip just 1 bit. Option 4 is false: the carry-out falls off the end and is not a bit flip.' },
  ] },
]
