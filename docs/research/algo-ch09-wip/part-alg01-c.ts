import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.1 AMORTIZED ANALYSIS: THE THREE METHODS — CS RUN 79, seat alg01.   */
/* Part C: the exercises block, L1/L2/L3 with 4/4/4 questions. Every     */
/* solution is a 3-5 step Sol./Now,/So,/Hence chain with no step        */
/* numbers. Numbers are the pin engine's (pin_check_alg9.py 9.1) plus   */
/* hand-checked follow-ons: 8 inserts cost 15 (1.875); charge 2 goes to */
/* -2 at insert 5; grow-by-one costs 36 for 8 inserts; total cost of n  */
/* inserts is at most 3n - 3; a 5-bit register gives [32,16,8,4,2] = 62 */
/* flips (1.9375, worst single 5). Four solution figures.               */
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

/* ---------- Solution figure — the 31/16 aggregate walk ---------- */
function solAggregateSvg(): string {
  const W = 520
  const H = 170
  const y = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'The aggregate walk: 31 steps shared by 16 inserts', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'blue step = a toy placed · red step = a toy moved', '#64748b', 10.5, 'middle')
  let x = 8
  const blueStart = x
  for (let k = 0; k < 16; k++) {
    out += `<rect x="${x}" y="${y}" width="13" height="13" rx="2.5" fill="#2563eb"/>`
    x += 15
  }
  const blueEnd = x - 2
  x += 8
  const redStart = x
  for (const g of [1, 2, 4, 8]) {
    for (let k = 0; k < g; k++) {
      out += `<rect x="${x}" y="${y}" width="13" height="13" rx="2.5" fill="#dc2626"/>`
      x += 15
    }
    x += 6
  }
  const redEnd = x - 8
  out += `<line x1="${blueStart}" y1="${y + 20}" x2="${blueEnd}" y2="${y + 20}" stroke="#2563eb" stroke-width="1.5"/>`
  out += `<line x1="${redStart}" y1="${y + 20}" x2="${redEnd}" y2="${y + 20}" stroke="#dc2626" stroke-width="1.5"/>`
  out += txt((blueStart + blueEnd) / 2, 96, '16 inserts × 1 step = 16', '#2563eb', 10.5, 'middle', 700)
  out += txt((redStart + redEnd) / 2, 96, 'moves: 1 + 2 + 4 + 8 = 15', '#dc2626', 10.5, 'middle', 700)
  out += txt(W / 2, 126, '16 + 15 = 31 steps in all', '#1e293b', 12.5, 'middle', 700)
  out += txt(W / 2, 154, 'fair share: 31 ÷ 16 = 1.9375 steps for each of the 16 inserts', '#059669', 12.5, 'middle', 700)
  return svgWrap(
    W,
    H,
    'Thirty-one small squares in one row. The first sixteen are blue, one for each toy placed. The remaining fifteen are red, in groups of one, two, four and eight, for the toys moved at the four doublings. Sharing all thirty-one steps among sixteen inserts gives 1.9375 steps each.',
    out,
  )
}

/* ---------- Solution figure — the counter-flip staircase ---------- */
function solCounterSvg(): string {
  const W = 584
  const H = 250
  const flips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const x0 = 44
  const colW = 27
  const barW = 20
  const base = 186
  const unit = 24
  const xEnd = x0 + 16 * colW
  const yAvg = base - 1.875 * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Flips on each of the 16 increments of a 4-bit counter', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'the pattern 1, 2, 1, 3, 1, 2, 1, 4 repeats, and the last step rolls over', '#64748b', 10.5, 'middle')
  out += `<line x1="${x0 - 4}" y1="${r1(yAvg)}" x2="${xEnd}" y2="${r1(yAvg)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += txt(xEnd + 8, yAvg + 3.8, 'average 1.875', '#dc2626', 10.5, 'start', 700)
  flips.forEach((f, k) => {
    const i = k + 1
    const x = x0 + k * colW + (colW - barW) / 2
    const h = f * unit
    const tall = f === 4
    out += `<rect x="${r1(x)}" y="${r1(base - h)}" width="${barW}" height="${h}" rx="2" fill="${tall ? '#7c3aed' : '#cbd5e1'}"/>`
    out += txt(x + barW / 2, base - h - 4, String(f), tall ? '#7c3aed' : '#334155', 10.5, 'middle', 700)
    out += txt(x + barW / 2, base + 16, String(i), tall ? '#dc2626' : '#334155', 10.5, 'middle', tall ? 700 : 400)
  })
  out += txt(x0 + 7 * colW + colW / 2, base - 4 * unit - 20, '0111 → 1000', '#7c3aed', 10.5, 'middle', 700)
  out += txt(x0 + 15 * colW + colW / 2, base - 4 * unit - 20, '1111 → 0000', '#7c3aed', 10.5, 'middle', 700)
  out += `<line x1="${x0 - 8}" y1="${base}" x2="${xEnd + 6}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += txt(W / 2, H - 26, '16 + 8 + 4 + 2 = 30 flips in all → 30 ÷ 16 = 1.875 flips per increment', '#334155', 10.5, 'middle', 700)
  out += txt(W / 2, H - 10, 'the two tallest bars are the worst single increment: 4 flips each', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Bar chart of the flips on each of sixteen increments of a four-bit counter: one, two, one, three, one, two, one, four, then the same again. The two violet bars of height four are the eighth and sixteenth increments. A red dashed line marks the average of 1.875 flips.',
    out,
  )
}

/* ---------- Solution figure — insert 9 through the potential ---------- */
function solInsert9Svg(): string {
  const W = 520
  const H = 172
  const cards = [
    { x: 14, bg: '#fee2e2', head: 'real cost', big: '9', ink: '#dc2626', note: '8 moves + 1 place' },
    { x: 185, bg: '#dbeafe', head: 'Phi before → after', big: '8 → 2', ink: '#7c3aed', note: 'change = 2 − 8 = −6' },
    { x: 356, bg: '#dcfce7', head: 'amortized cost', big: '3', ink: '#059669', note: '9 + (2 − 8) = 3' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Insert 9 through the potential method: Phi = 2n - m', '#1e293b', 12, 'middle', 700)
  for (const c of cards) {
    out += `<rect x="${c.x}" y="40" width="150" height="96" rx="8" fill="${c.bg}" stroke="#94a3b8" stroke-width="1"/>`
    out += txt(c.x + 12, 60, c.head, '#334155', 10.5, 'start', 700)
    out += txt(c.x + 12, 92, c.big, c.ink, 20, 'start', 700)
    out += txt(c.x + 12, 120, c.note, '#334155', 10.5, 'start')
  }
  out += txt(174.5, 94, '+', '#334155', 18, 'middle', 700)
  out += txt(345.5, 94, '+', '#334155', 18, 'middle', 700)
  out += txt(W / 2, 158, 'the doubling insert spends stored potential: real cost 9, charge still 3', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Three cards for the ninth insert. The real cost is 9: eight moves plus one place. The potential falls from 8 to 2, a change of minus 6. The amortized cost is 9 plus minus 6, which is 3.',
    out,
  )
}

/* ---------- Solution figure — two increments of the counter ---------- */
function solCounterPhiSvg(): string {
  const W = 520
  const H = 196
  const rows = [
    { y: 50, before: [0, 1, 1, 1], after: [1, 0, 0, 0], text: 'cost 4 · Phi 3 → 1 · amortized 4 − 2 = 2' },
    { y: 104, before: [1, 1, 1, 1], after: [0, 0, 0, 0], text: 'cost 4 · Phi 4 → 0 · amortized 4 − 4 = 0' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Two increments through the potential Phi = number of on bits', '#1e293b', 12, 'middle', 700)
  for (const r of rows) {
    r.before.forEach((b, k) => {
      out += `<rect x="${14 + k * 22}" y="${r.y}" width="18" height="18" rx="3" fill="${b === 1 ? '#059669' : '#e2e8f0'}"/>`
      out += txt(23 + k * 22, r.y + 13.5, String(b), b === 1 ? '#ffffff' : '#64748b', 10.5, 'middle', 700)
    })
    out += txt(108, r.y + 14, '→', '#334155', 14, 'start', 700)
    r.after.forEach((b, k) => {
      out += `<rect x="${128 + k * 22}" y="${r.y}" width="18" height="18" rx="3" fill="${b === 1 ? '#059669' : '#e2e8f0'}"/>`
      out += txt(137 + k * 22, r.y + 13.5, String(b), b === 1 ? '#ffffff' : '#64748b', 10.5, 'middle', 700)
    })
    out += txt(232, r.y + 14, r.text, '#334155', 10.5, 'start', 700)
  }
  out += txt(W / 2, 176, 'fifteen ordinary increments at 2, plus one rollover at 0, give 30: the true total', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Two rows of four bit cells. The first row shows 0111 becoming 1000: cost four flips, potential falling from three to one, amortized cost two. The second row shows 1111 becoming 0000: cost four flips, potential falling from four to zero, amortized cost zero.',
    out,
  )
}

export const blocks01c: Block[] = [
  { kind: 'exercises', title: 'Exercises: Amortized Analysis, the Three Methods', sets: [
    { level: 'L1', questions: [
      { q: 'Our toy shelf is born with room for one toy. List the inserts at which it doubles during the first 16 inserts, and the number of toys moved each time.', solution: [
        'The shelf doubles exactly when an insert arrives and every slot is taken.',
        'Now, walk the loads: it holds 1 of 1 at insert 2, 2 of 2 at insert 3, 4 of 4 at insert 5 and 8 of 8 at insert 9.',
        'So, the moves are 1, 2, 4 and 8 toys, and the capacity becomes 2, 4, 8 and 16.',
        'Hence the doubling inserts are [2, 3, 5, 9], with copy moves 15 in all.',
      ], answer: 'doubling inserts [2, 3, 5, 9], moving 1, 2, 4 and 8 toys: 15 moves' },
      { q: 'Use the aggregate method to find the amortized cost per insert over the first 16 inserts.', solution: [
        'Every insert places one toy, which is 16 steps.',
        'Now, add the moves at the four doublings: 1 + 2 + 4 + 8 = 15 steps.',
        'So, the total cost is 16 + 15 = 31 steps.',
        'Hence the aggregate amortized cost is 31/16 = 1.9375 steps per insert.',
      ], answer: 'total cost 31, so 31/16 = 1.9375 steps per insert', figures: [
        { caption: 'The aggregate walk: 16 blue steps for placing toys and 15 red steps for moving them make 31 steps, shared by 16 inserts.', svg: solAggregateSvg() },
      ] },
      { q: 'The accounting method charges 3 coins per insert. How much credit is in the bank after 8 inserts and after 16 inserts?', solution: [
        'Each insert pays 3 coins, so 8 inserts bring 24 coins.',
        'Now, the first 8 inserts really cost 8 + 1 + 2 + 4 = 15 coins.',
        'So, after 8 inserts the bank holds 24 − 15 = 9 coins. After 16 inserts it has been given 48 coins and has paid 31, so it holds 17.',
        'Hence the credit is 9 at n=8 and 17 at n=16, and it was never negative along the way.',
      ], answer: 'credit 9 after 8 inserts and 17 after 16 inserts' },
      { q: 'A 4-bit counter starts at 0000 and is incremented 16 times. How many times does each bit flip, how many flips is that in all, and what is the amortized cost per increment?', solution: [
        'Bit 0 changes on every increment, which is 16 flips. Bit 1 changes on every second increment, which is 8 flips.',
        'Now, bit 2 changes on every fourth increment, 4 flips, and bit 3 on every eighth, 2 flips.',
        'So, the flips per bit are [16, 8, 4, 2], which is 30 flips in all.',
        'Hence the amortized cost is 30/16 = 1.875 flips per increment.',
      ], answer: 'flips [16, 8, 4, 2] = 30, so 1.875 flips per increment', figures: [
        { caption: 'The counter-flip staircase: each bar is the number of flips on one increment. The tallest bars, 4 flips, come at the eighth and sixteenth increments.', svg: solCounterSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the potential Phi = 2n - m to compute the amortized cost of the ninth insert, the one that doubles the shelf from capacity 8 to 16.', solution: [
        'Before the ninth insert the shelf holds 8 toys in 8 slots, so Phi(8) = 2 × 8 − 8 = 8.',
        'Now, the insert moves 8 toys and places 1, so its real cost is 9. Afterwards it holds 9 toys in 16 slots, so Phi(9) = 18 − 16 = 2.',
        'So, the amortized cost is the real cost plus the change in potential: 9 + (2 − 8).',
        'Hence the ninth insert has amortized cost 3, exactly like every other insert.',
      ], answer: 'amortized cost 9 + (2 − 8) = 3', figures: [
        { caption: 'The ninth insert as three cards: real cost 9, potential falling from 8 to 2, amortized cost 3.', svg: solInsert9Svg() },
      ] },
      { q: 'Our potential starts at Phi(0) = -1 instead of 0. Explain why this does not break the potential method.', solution: [
        'The method needs only one condition: the final potential must be at least the first.',
        'Now, the shelf is born with 0 toys and 1 slot, so Phi(0) = 2 × 0 − 1 = -1. After the first insert the score is 1, and it never falls below 1 again.',
        'So, every sequence ends with a potential of at least -1, and the condition always holds.',
        'Hence the bound is valid: the 16 inserts have amortized total 48, which covers the real cost 31 plus the rise 16 − (-1) = 17.',
      ], answer: 'valid, because the potential never falls below its starting value of -1' },
      { q: 'A friend suggests growing the shelf by just one slot each time it fills. Count the total cost of the first 8 inserts for the friend\'s rule and for doubling.', solution: [
        'With one extra slot each time, insert number i finds i − 1 toys to move, for i = 2 to 8.',
        'Now, the moves are 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28, so the total cost is 8 + 28 = 36 steps.',
        'So, with doubling the moves are 1 + 2 + 4 = 7 and the total cost is 8 + 7 = 15 steps.',
        'Hence the friend\'s rule costs 36 steps against 15 for doubling: 4.5 steps per insert against 1.875, and the gap keeps growing.',
      ], answer: '36 steps against 15 steps: 4.5 against 1.875 steps per insert' },
      { q: 'Show that charging only 2 coins per insert is not a valid accounting scheme for the doubling shelf.', solution: [
        'Track the bank: insert 1 brings 2 and pays 1, leaving 1. Insert 2 brings 2, pays a move of 1 and a place of 1, leaving 1.',
        'Now, insert 3 brings 2 and pays 2 + 1 = 3, leaving 0. Insert 4 brings 2 and pays 1, leaving 1.',
        'So, insert 5 brings 2 and must pay 4 moves plus 1 place: the bank falls to 1 + 2 − 5 = -2.',
        'Hence the credit becomes negative at the fifth insert, so a charge of 2 cannot pay for the run. Three is the smallest whole-number charge that always works.',
      ], answer: 'with charge 2 the bank reaches −2 at the fifth insert, so the scheme is invalid' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that the total cost of n inserts into a doubling shelf is less than 3n for every n, not only for n = 16.', solution: [
        'The moves happen at inserts 2, 3, 5, 9 and so on, and each move copies 1, 2, 4, 8, ... toys: a doubling chain.',
        'Now, a doubling chain adds up to one less than its next term: 1 + 2 + 4 + 8 = 15 = 16 − 1. If the largest move copies m toys, the moves total 2m − 1.',
        'So, the largest move copies at most n − 1 toys, because that many toys are on the shelf just before the insert that triggers it. The moves total at most 2(n − 1) − 1 = 2n − 3.',
        'Hence the total cost is at most n + 2n − 3 = 3n − 3, which is less than 3n, and the amortized cost is below 3 for every n.',
      ], answer: 'total cost at most 3n − 3, hence less than 3n, and amortized cost below 3 for every n' },
      { q: 'For the 4-bit counter, take the potential Phi to be the number of on bits. Find the amortized cost of the increment 0111 → 1000 and of the last increment 1111 → 0000.', solution: [
        'Going from 0111 to 1000 turns off three bits and turns on one, so the real cost is 4 flips.',
        'Now, the number of on bits falls from 3 to 1, so the change in potential is 1 − 3 = -2.',
        'So, the amortized cost is 4 + (−2) = 2. The rollover from 1111 to 0000 also costs 4, but its potential falls from 4 to 0, so its amortized cost is 4 + (−4) = 0.',
        'Hence fifteen ordinary increments at 2 plus one rollover at 0 give 30, exactly the real total, as it must be: the potential starts and ends at 0.',
      ], answer: 'amortized cost 2 for 0111 → 1000 and 0 for the rollover 1111 → 0000', figures: [
        { caption: 'Two increments as potential cards: 0111 → 1000 costs 4 and drops the potential by 2; the rollover 1111 → 0000 costs 4 and drops it by 4.', svg: solCounterPhiSvg() },
      ] },
      { q: 'After 16 inserts the accounting bank holds 17 coins, but the potential reads Phi(16) = 16. Explain the difference of 1.', solution: [
        'Both methods charged 3 per insert, so both collected 48 coins over the 16 inserts.',
        'Now, the real work cost 31 coins, so 48 − 31 = 17 coins are unspent in the accounting bank.',
        'So, the potential method books the same 17 as a rise in score: 16 − (-1) = 17. Its bank started one point in debt, because the shelf was born with one empty slot.',
        'Hence the two banks differ by exactly that starting debt: 17 − 16 = 0 − (-1) = 1. They measure the same savings from different starting lines.',
      ], answer: 'both saved 17; the potential shows 16 only because it started at -1' },
      { q: 'Predict, then check: a 5-bit counter starts at 00000 and is incremented 32 times. How often does each bit flip, how many flips in all, what is the amortized cost, and what is the worst single increment?', solution: [
        'The pattern halves from right to left: bit 0 flips 32 times, bit 1 16 times, bit 2 8 times, bit 3 4 times and bit 4 2 times.',
        'Now, the total is 32 + 16 + 8 + 4 + 2 = 62 flips.',
        'So, the amortized cost is 62/32 = 1.9375 flips per increment. The worst single increment flips 5 bits: 01111 → 10000 at the sixteenth step, and 11111 → 00000 at the last step with the carry-out dropped.',
        'Hence the register reads [32, 16, 8, 4, 2]: 62 flips, 1.9375 each, and a worst single increment of 5 flips.',
      ], answer: 'flips [32, 16, 8, 4, 2] = 62, amortized 1.9375, worst single increment 5 flips' },
    ] },
  ] },
]
