import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.3 THE NUMBER-THEORETIC TOOLKIT — CS RUN 79, seat alg03.            */
/* Every number below is engine-verified (pin_check_alg9.py, section    */
/* 9.3, ALL GREEN before prose): gcd(1071,462) = 21 in 3 steps with     */
/* remainders [147,21,0]; gcd(89,55) = 1 in 9 steps (the Fibonacci      */
/* worst-family witness); sieve to 120: 30 primes, first ten            */
/* [2,3,5,7,11,13,17,19,23,29], 89 crossings, sqrt gate p = 10, last    */
/* two 109, 113; 3^100 mod 1e9+7 = 886041711 with 3 mults + 7 squarings */
/* vs 99 naive; 2^10 mod 11 = 1; 120 = 2*2*2*3*5; 1001 = 7*11*13;       */
/* 97 prime, trials to 9; phi(100) = 40. Quiz key [0,2,2,1,4].          */
/* Born-ELI5 per amendment 17: tiny sentences, home-first, exact math.  */
/* ================================================================== */

/* Body figure 1 — the Euclid remainder staircase on the two cookie    */
/* jars: each row cuts the previous leftover down to the next.          */
function alg03aStaircaseSvg(): string {
  const W = 560, H = 304
  const rows = [
    { v: 1071, eq: '1071 = 2 × 462 + 147', rem: 'remainder 147', c: '#2563eb' },
    { v: 462, eq: '462 = 3 × 147 + 21', rem: 'remainder 21', c: '#2563eb' },
    { v: 147, eq: '147 = 7 × 21 + 0', rem: 'remainder 0', c: '#7c3aed' },
    { v: 21, eq: 'the leftover just before zero', rem: 'gcd = 21', c: '#059669' },
  ]
  const w = (v: number) => 80 + (v / 1071) * 300
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Euclid staircase on 1071 and 462: keep cutting the remainder</text>`
  rows.forEach((r, i) => {
    const y = 46 + i * 62
    const bw = w(r.v)
    out += `<rect x="60" y="${y}" width="${bw}" height="24" rx="5" fill="${r.c}"/>`
    out += `<text x="${60 + bw / 2}" y="${y + 17}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">${r.v}</text>`
    out += `<text x="60" y="${y + 40}" font-size="10.5" fill="#334155">${r.eq}</text>`
    const bwd = r.rem.length * 6.4 + 16
    const bx = W - bwd - 16
    out += `<rect x="${bx}" y="${y + 2}" width="${bwd}" height="20" rx="10" fill="${i === 3 ? '#dcfce7' : '#dbeafe'}"/>`
    out += `<text x="${bx + bwd / 2}" y="${y + 16}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${i === 3 ? '#047857' : '#1e293b'}">${r.rem}</text>`
    if (i < 3) {
      out += `<line x1="46" y1="${y + 30}" x2="46" y2="${y + 52}" stroke="#94a3b8" stroke-width="1.5"/>`
      out += `<path d="M 42 ${y + 50} L 50 ${y + 50} L 46 ${y + 58} z" fill="#94a3b8"/>`
    }
  })
  out += `<text x="${W / 2}" y="${H - 12}" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">3 steps · remainders [147, 21, 0] · the last non-zero leftover is gcd(1071,462) = 21</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Euclid remainder staircase on 1071 and 462. Four shrinking bars show the numbers 1071, 462, 147 and 21. Under each bar is its division: 1071 equals 2 times 462 plus 147, 462 equals 3 times 147 plus 21, and 147 equals 7 times 21 plus zero. The last non-zero remainder, 21, is the greatest common divisor.">${out}</svg>`
}

/* Body figure 2 — the Fibonacci worst-case ladder: nine lazy cuts from */
/* 89 down to 1.                                                        */
function alg03aFibLadderSvg(): string {
  const W = 560, H = 252
  const rungs = [
    { a: 89, b: 55 }, { a: 55, b: 34 }, { a: 34, b: 21 }, { a: 21, b: 13 },
    { a: 13, b: 8 }, { a: 8, b: 5 }, { a: 5, b: 3 }, { a: 3, b: 2 },
    { a: 2, b: 1 }, { a: 1, b: 0 },
  ]
  const x0 = 46, bw = 28, gap = 20, base = 200
  const h = (v: number) => 18 + (v / 89) * 130
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The worst family: Euclid on 89 and 55 takes 9 steps to reach gcd 1</text>`
  rungs.forEach((r, i) => {
    const x = x0 + i * (bw + gap)
    const bh = h(r.a)
    const last = i === rungs.length - 1
    out += `<rect x="${x}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" fill="${last ? '#059669' : '#7c3aed'}"/>`
    out += `<text x="${x + bw / 2}" y="${base - bh - 5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">${r.a}</text>`
    out += `<text x="${x + bw / 2}" y="${base + 14}" font-size="9.5" text-anchor="middle" fill="#64748b">(${r.a},${r.b})</text>`
  })
  out += `<text x="${W / 2}" y="${H - 14}" font-size="10.5" text-anchor="middle" fill="#334155">leftovers 34, 21, 13, 8, 5, 3, 2, 1, 0 — every quotient is 1 until the last cut</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Fibonacci worst-case ladder. Ten shrinking purple and green bars carry the leading numbers 89, 55, 34, 21, 13, 8, 5, 3, 2 and 1, with the pairs written underneath. The remainders walk down the Fibonacci family and Euclid needs nine division steps to prove that 89 and 55 share no factor.">${out}</svg>`
}

export const blocks03a: Block[] = [
  { kind: 'para', text: 'Two cookie jars sit on my kitchen counter. The first jar holds **1071 cookies**. The second jar holds **462 cookies**. A party is coming. Every guest must get the same number of cookies. No cookie may be cut. What is the biggest fair pile we can deal from these two jars?' },
  { kind: 'para', text: 'Try piles of 10. The first jar deals 107 full piles and leaves 1 lonely cookie. Try piles of 20. Still crumbs. We could guess all day. Or we could use a trick that is more than two thousand years old. The trick has exactly one move: **keep cutting the remainder**. That move is called Euclid\'s algorithm, and it opens our number-theoretic toolkit.' },
  { kind: 'para', text: 'Here is the whole idea on one plate. Divide the big jar count by the small jar count. Keep the leftover. Now divide the small count by that leftover. Keep going. The leftovers shrink every single time. When a leftover hits zero, the leftover just before it is the answer. That leftover is the biggest fair pile. Let us watch it happen.' },
  { kind: 'heading', text: 'Sharing Cookies and Cutting Remainders' },
  { kind: 'para', text: 'Time to give the idea its real name. The biggest fair pile is called the **greatest common divisor**. People write it as **gcd** for short. The gcd of two numbers is the largest number that divides both of them exactly, with no crumbs left on the plate.' },
  { kind: 'callout', tone: 'definition', title: 'Greatest common divisor', text: 'Two positive integers $a$ and $b$ are said to have greatest common divisor $d$ if $d$ divides both $a$ and $b$, and every common divisor of $a$ and $b$ also divides $d$. In five-year-old words: the gcd is the biggest cookie-pile size that fills both jars exactly, with nothing left over.' },
  { kind: 'equation', latex: 'a = q \\cdot b + r, \\qquad 0 \\le r < b', note: 'Every division hides this shape. Here $a$ is the jar, $b$ is the pile size we try, $q$ is how many full piles we deal, and $r$ is the leftover. The leftover $r$ is always smaller than the pile size $b$ — that single fact powers everything below.' },
  { kind: 'para', text: 'Watch the shape on our jars. Deal 1071 cookies into piles of 462. We deal 2 full piles, and 147 cookies remain. In symbols, $1071 = 2 \\times 462 + 147$. Now deal the 462 jar into piles of 147. We deal 3 full piles, and 21 cookies remain: $462 = 3 \\times 147 + 21$. One more cut. Deal 147 into piles of 21: $147 = 7 \\times 21 + 0$. The leftover hit zero. The leftover just before zero was **21**. So the biggest fair pile is 21 cookies.' },
  { kind: 'table', caption: 'The Euclid run on the two cookie jars: three division steps, remainders [147,21,0], and the gcd is the last non-zero leftover.', head: ['stage', 'division', 'full piles dealt', 'leftover'], rows: [
    ['first cut', '$1071 \\div 462$', '2', '147'],
    ['second cut', '$462 \\div 147$', '3', '21'],
    ['last cut', '$147 \\div 21$', '7', '0'],
  ] },
  { kind: 'example', title: 'Share the cookie jars: run Euclid on 1071 and 462', steps: [
    'Sol. Deal the big jar by the small jar: $1071 = 2 \\times 462 + 147$, so the first leftover is 147.',
    'Now, deal the small jar by that leftover: $462 = 3 \\times 147 + 21$, so the next leftover is 21.',
    'So, deal 147 by 21: $147 = 7 \\times 21 + 0$, and the leftover finally hits zero.',
    'Hence gcd(1071,462) = 21, found in 3 division steps, with remainders [147, 21, 0].',
  ], answer: 'gcd(1071,462) = 21 — 3 steps, remainders [147, 21, 0]' },
  { kind: 'figure', caption: 'The Euclid remainder staircase on the two jars: each row cuts the previous leftover down — 1071, then 462, then 147, then 21 — and the last non-zero leftover is the gcd.', svg: alg03aStaircaseSvg() },
  { kind: 'algorithm', title: 'Euclid by repeated remainder', lines: [
    { code: 'while b is not 0:', note: 'keep cutting while a pile size remains' },
    { code: '    (a, b) ← (b, a mod b)', note: 'the small jar becomes the new big jar; the leftover becomes the new pile size' },
    { code: 'return a', note: 'when b hits 0, a holds the last non-zero leftover — the gcd' },
  ], note: 'The leftover strictly shrinks on every pass, so the loop must stop. On (1071, 462) it stops after 3 passes and returns 21.' },
  { kind: 'para', text: 'Why is 21 the honest answer? The engine says it plainly: gcd(1071, 462) = 21. Check it forward. $1071 = 51 \\times 21$ and $462 = 22 \\times 21$. Piles of 21 fill jar one with 51 piles and jar two with 22 piles. No crumbs, no cutting. And no larger pile can work, because any pile that fills both jars must also divide their leftovers — the next paragraph shows why that is true.' },
  { kind: 'para', text: 'Here is the intuition on ribbons. Take two ribbons, one 1071 long and one 462 long. A measuring stick that fits both ribbons exactly also fits their leftover piece. Why? The leftover is just the big ribbon minus two copies of the small ribbon. Whatever measures the two copies measures their difference too. So the stick that fits both ribbons also fits 462 and 147. The pair shrinks. The stick survives. That is the whole proof, said in playground words.' },
  { kind: 'derivation', title: 'Why the leftover keeps the gcd', statement: 'Claim: for positive integers $a$ and $b$ with leftover $r = a \\bmod b$, the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors — so $\\gcd(a, b) = \\gcd(b, r)$.', steps: [
    { label: 'Write the division', formula: 'a = q \\cdot b + r', explanation: 'One division shape holds everything: $a$ is the big jar, $b$ the pile size, $r$ the leftover, and $r$ is smaller than $b$.' },
    { label: 'Now, descend', explanation: 'Take any common divisor $d$ of $a$ and $b$. Since $d$ divides $b$, it divides $q$ copies of $b$. Since $d$ also divides $a$, it must divide the leftover $r = a - q \\cdot b$.' },
    { label: 'So, ascend', explanation: 'Take any common divisor $d$ of $b$ and $r$. It divides $q$ copies of $b$, and it divides $r$, so it divides the sum $a = q \\cdot b + r$.' },
    { label: 'Hence', explanation: 'Every common divisor of one pair is a common divisor of the other. The two pairs share their whole divisor lists, so they share the largest entry: $\\gcd(a, b) = \\gcd(b, r)$.' },
  ], result: 'The gcd never changes while the leftovers shrink, so the last non-zero leftover is the gcd.' },
  { kind: 'callout', tone: 'theorem', title: 'Euclid\'s remainder recurrence', text: 'For every positive integer $b$, $\\gcd(a, b) = \\gcd(b, a \\bmod b)$. The remainder is smaller than $b$ on every pass, so the leftovers fall to zero in finitely many steps, and the gcd is waiting at the bottom of the stairs. In five-year-old words: the biggest fair cookie pile does not care which jar you hold — swap the jars, cut the leftover, and the answer stays the same.' },
  { kind: 'callout', tone: 'warn', title: 'Three traps on the staircase', text: 'The gcd is the last NON-ZERO leftover — not the last quotient, and certainly not the zero itself. On our jars the zero is only a full stop; the answer 21 is the leftover just before it. Second trap: the remainder must be smaller than the divisor. If yours came out bigger, you divided the wrong way round. Third trap: gcd(1071,462) is 21, not 147 — 147 is a leftover on the road, never the destination.' },
  { kind: 'heading', text: 'The Worst Family: When Euclid Walks the Longest Road' },
  { kind: 'para', text: 'Euclid is fast. But fast compared to what? Some number pairs make it sweat. The champions of slow come from a famous family: the **Fibonacci numbers**. Each Fibonacci number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, and on. Take the pair 89 and 55 — the tenth and ninth members, so F10 = 89 and F9 = 55. Run Euclid on them and count the cuts.' },
  { kind: 'equation', latex: '89 = 1 \\times 55 + 34, \\quad 55 = 1 \\times 34 + 21, \\quad \\dots, \\quad 2 = 2 \\times 1 + 0', note: 'The lazy cuts of the Fibonacci family: every quotient is 1 until the very last division. The leftovers walk straight down the family tree — 34, 21, 13, 8, 5, 3, 2, 1, 0.' },
  { kind: 'para', text: 'Every quotient along this road is 1, until the final step. The leftovers walk down the family: 34, 21, 13, 8, 5, 3, 2, 1, then 0. It takes **9 division steps** to reach gcd(89,55) = 1. Nine steps for two numbers that are only two digits long. Neighbouring Fibonacci numbers are Euclid\'s slowest family — the worst-case witness every textbook drills.' },
  { kind: 'figure', caption: 'The Fibonacci worst-case ladder: Euclid on 89 and 55 walks down the family one remainder at a time — 9 lazy steps to reach gcd(89, 55) = 1.', svg: alg03aFibLadderSvg() },
  { kind: 'para', text: 'Why is this family the slowest? A quotient of 1 is the laziest cut allowed. It removes as little as the law permits: the leftover is just the big number minus the small one. Lazy cuts mean many steps. Any other pair of the same size cuts deeper and exits sooner. And this is not a fairy tale — it is a theorem. Gabriel Lamé proved the honest bound in 1844: Euclid never needs more than five times the number of decimal digits of the smaller number. For 55, a two-digit number, that bound is 10 steps. The family needed 9. The engine agrees with the theorem, with one step to spare.' },
  { kind: 'terms', items: [
    { term: 'gcd (greatest common divisor)', def: 'The largest number that divides two given numbers exactly. For 1071 and 462 the gcd is 21 — the biggest fair cookie pile.' },
    { term: 'remainder', def: 'The leftover after a division. In $1071 = 2 \\times 462 + 147$ the remainder is 147, and it is always smaller than the divisor.' },
    { term: 'Euclid\'s algorithm', def: 'The swap-and-cut loop $\\gcd(a, b) = \\gcd(b, a \\bmod b)$. It finds the gcd by shrinking remainders, never by factoring anything.' },
    { term: 'coprime (relatively prime)', def: 'Two numbers whose gcd is 1. They share no prime factor at all — exactly the story of 89 and 55.' },
    { term: 'Fibonacci numbers', def: 'The family 1, 1, 2, 3, 5, 8, 13, ... where each member is the sum of the previous two. Neighbouring Fibonacci numbers are Euclid\'s slowest pairs.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Logarithmic, always', text: 'Euclid\'s step count is $O(\\log \\min(a, b))$ — about five steps per digit in the worst case, and usually far fewer. Cutting a remainder in half takes at most two steps, and halving cannot go on forever. This is why gcd belongs in every programmer\'s pocket: the trick is over two thousand years old, and it is still fast on numbers thousands of digits long.' },
  { kind: 'callout', tone: 'historical', title: 'Older than it looks', text: 'The remainder loop appears in Euclid\'s Elements, Book VII, around 300 BC — the same book that still teaches school geometry. Eratosthenes, working in Alexandria around 240 BC, gave his name to the prime sieve we meet in the next part of this lesson. The sharp step-count bound waited until 1844, when Gabriel Lamé proved that Euclid needs at most five steps per decimal digit. In five-year-old words: the cookie-sharing trick is genuinely ancient, and mathematicians kept polishing it for more than two thousand years.' },
  { kind: 'para', text: 'So much for fair sharing. The toolkit holds more than one tool, and the next one finds the building blocks of every whole number: the primes. Grab the chalk. We are about to wipe the table clean with a sieve that is also more than two thousand years old.' },
]
