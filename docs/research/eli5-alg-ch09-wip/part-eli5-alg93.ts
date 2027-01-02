}

let blocks03a: Block[]
{ // seat 03 part a (CS RUN 79 swarm)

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

blocks03a = [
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
}

let blocks03b: Block[]
{ // seat 03 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.3 part B — the sieve, fast modular exponentiation, trial          */
/* division, Euler's phi, the crypto doorstep, the pinned quiz          */
/* [0,2,2,1,4] and the formula cards. Numbers are the engine's         */
/* (pin_check_alg9.py §9.3): 30 primes to 120, 89 crossings, sqrt      */
/* gate p = 10, last two 109, 113; 3^100 mod 1e9+7 = 886041711 with    */
/* 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 120 =           */
/* 2*2*2*3*5; 1001 = 7*11*13; 97 prime, trials to 9; phi(100) = 40.    */
/* ================================================================== */

/* Body figure 3 — the sieve grid to 120, computed by the engine's own */
/* crossing loop, with the worker primes ringed in red.                 */
function alg03bSieveGridSvg(): string {
  const W = 560, H = 434
  const cellW = 40, cellH = 30, x0 = 40, y0 = 64
  const N = 120
  const isP: boolean[] = new Array(N + 1).fill(true)
  isP[0] = false
  isP[1] = false
  for (let p = 2; p * p <= N; p++) {
    if (isP[p]) for (let k = p * p; k <= N; k += p) isP[k] = false
  }
  const workers = [2, 3, 5, 7]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The sieve of Eratosthenes to 120: 30 primes survive the crossings</text>`
  for (let n = 1; n <= N; n++) {
    const r = Math.floor((n - 1) / 12), c = (n - 1) % 12
    const x = x0 + c * cellW, y = y0 + r * cellH
    const cx = x + cellW / 2 - 1
    if (n === 1) {
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#cbd5e1"/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" text-anchor="middle" fill="#334155">${n}</text>`
    } else if (isP[n]) {
      const ring = workers.includes(n) ? ' stroke="#dc2626" stroke-width="1.8"' : ''
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#059669"${ring}/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${n}</text>`
    } else {
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#e2e8f0"/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
    }
  }
  out += `<text x="${W / 2}" y="392" font-size="10.5" text-anchor="middle" fill="#334155">crossing crew 2, 3, 5, 7 (red rings) · the sqrt gate stops the worker loop at p = 10</text>`
  out += `<text x="${W / 2}" y="416" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">first ten [2,3,5,7,11,13,17,19,23,29] · last two 109, 113 · 89 crossings</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sieve of Eratosthenes drawn as a grid of the numbers 1 to 120. Thirty numbers are green because they are prime, the four worker primes 2, 3, 5 and 7 carry red rings, and the grey numbers were crossed out as multiples. The worker loop stops at p equals 10 and the crossing census is 89.">${out}</svg>`
}

/* Body figure 4 — the square-and-multiply bit walk for exponent 100.   */
function alg03bBitWalkSvg(): string {
  const W = 560, H = 216
  const bits = [1, 1, 0, 0, 1, 0, 0]
  const powers = ['3¹', '3³', '3⁶', '3¹²', '3²⁵', '3⁵⁰', '3¹⁰⁰']
  const x0 = 75, pitch = 70
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Square-and-multiply walks the bits of 100, most significant first</text>`
  bits.forEach((b, i) => {
    const cx = x0 + i * pitch
    out += `<rect x="${cx - 13}" y="44" width="26" height="20" rx="4" fill="${b ? '#2563eb' : '#e2e8f0'}"/>`
    out += `<text x="${cx}" y="59" font-size="12" font-weight="700" text-anchor="middle" fill="${b ? '#ffffff' : '#334155'}">${b}</text>`
    const sw = 'square'.length * 6.2 + 14
    out += `<rect x="${cx - sw / 2}" y="80" width="${sw}" height="17" rx="8" fill="#dbeafe"/>`
    out += `<text x="${cx}" y="92" font-size="10" text-anchor="middle" fill="#1e293b">square</text>`
    if (b) {
      const mw = 3 * 6.2 + 16
      out += `<rect x="${cx - mw / 2}" y="102" width="${mw}" height="17" rx="8" fill="#7c3aed"/>`
      out += `<text x="${cx}" y="114" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">× 3</text>`
    }
    out += `<text x="${cx}" y="141" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">${powers[i]}</text>`
    if (i < 6) {
      out += `<line x1="${cx + 28}" y1="88" x2="${cx + pitch - 30}" y2="88" stroke="#94a3b8" stroke-width="1.5"/>`
      out += `<path d="M ${cx + pitch - 34} 84 L ${cx + pitch - 34} 92 L ${cx + pitch - 26} 88 z" fill="#94a3b8"/>`
    }
  })
  out += `<text x="${W / 2}" y="168" font-size="10.5" text-anchor="middle" fill="#334155">three 1-bits add three multiplications; seven bits force seven squarings</text>`
  out += `<text x="${W / 2}" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">10 operations altogether — the naive chain needs 99 multiplications</text>`
  out += `<text x="${W / 2}" y="206" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">3¹⁰⁰ mod 1000000007 = 886041711</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The square-and-multiply bit walk for exponent 100. Seven bit badges read 1, 1, 0, 0, 1, 0, 0. Under each bit a chip says square, and the three 1-bits add a violet multiply-by-3 chip. The power built so far climbs 3 to the 1, 3 to the 3, up to 3 to the 100, and the final result is 886041711 modulo 1000000007.">${out}</svg>`
}

/* Body figure 5 — trial division taking 120 and 1001 apart.            */
function alg03bTrialTreeSvg(): string {
  const W = 560, H = 244
  const bw = 46, bh = 26
  const box = (x: number, y: number, label: string, primeEnd: boolean): string => {
    const fill = primeEnd ? '#dcfce7' : '#dbeafe'
    const tcol = primeEnd ? '#047857' : '#1e293b'
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="5" fill="${fill}" stroke="#2563eb" stroke-width="1"/>` +
      `<text x="${x + bw / 2}" y="${y + 18}" font-size="12" font-weight="700" text-anchor="middle" fill="${tcol}">${label}</text>`
  }
  const arrow = (x1: number, x2: number, y: number, label: string): string => {
    return `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#334155" stroke-width="1.5"/>` +
      `<path d="M ${x2 - 12} ${y - 4} L ${x2 - 12} ${y + 4} L ${x2 - 4} ${y} z" fill="#334155"/>` +
      `<text x="${(x1 + x2) / 2}" y="${y - 6}" font-size="10.5" text-anchor="middle" fill="#334155">${label}</text>`
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Trial division takes 120 and 1001 apart, one prime at a time</text>`
  const y1 = 62
  const xs1 = [50, 140, 230, 320, 410]
  const vals1 = ['120', '60', '30', '15', '5']
  vals1.forEach((v, i) => {
    out += box(xs1[i], y1, v, i === 4)
    if (i < 4) out += arrow(xs1[i] + bw, xs1[i + 1], y1 + 13, ['÷ 2', '÷ 2', '÷ 2', '÷ 3'][i])
  })
  out += `<text x="466" y="${y1 + 18}" font-size="10.5" fill="#64748b">stop — 5 is prime</text>`
  const y2 = 138
  const xs2 = [50, 140, 230]
  const vals2 = ['1001', '143', '13']
  vals2.forEach((v, i) => {
    out += box(xs2[i], y2, v, i === 2)
    if (i < 2) out += arrow(xs2[i] + bw, xs2[i + 1], y2 + 13, ['÷ 7', '÷ 11'][i])
  })
  out += `<text x="290" y="${y2 + 18}" font-size="10.5" fill="#64748b">stop — 13 is prime</text>`
  out += `<text x="${W / 2}" y="196" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">120 = 2*2*2*3*5</text>`
  out += `<text x="${W / 2}" y="220" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">1001 = 7*11*13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Trial division on two numbers. The chain for 120 shows boxes 120, 60, 30, 15 and 5 joined by arrows labelled divide by 2, divide by 2, divide by 2 and divide by 3, stopping because 5 is prime. The chain for 1001 shows boxes 1001, 143 and 13 joined by arrows labelled divide by 7 and divide by 11, stopping because 13 is prime.">${out}</svg>`
}

/* Body figure 6 — the phi(100) co-prime lattice: 40 green cells.        */
function alg03bPhiLatticeSvg(): string {
  const W = 440, H = 470
  const cell = 34, x0 = 50, y0 = 60
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="26" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">phi(100) = 40: the coprime lattice below 100</text>`
  let green = 0
  for (let n = 1; n <= 100; n++) {
    const r = Math.floor((n - 1) / 10), c = (n - 1) % 10
    const x = x0 + c * cell, y = y0 + r * cell
    const co = n % 2 !== 0 && n % 5 !== 0
    if (co) {
      green++
      out += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="#dcfce7"/>`
      out += `<text x="${x + cell / 2 - 1}" y="${y + 21}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">${n}</text>`
    } else {
      out += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="#e2e8f0"/>`
    }
  }
  out += `<rect x="50" y="428" width="14" height="14" rx="3" fill="#dcfce7"/>`
  out += `<text x="70" y="439" font-size="10.5" fill="#334155">coprime to 100 — ${green} green cells</text>`
  out += `<rect x="250" y="428" width="14" height="14" rx="3" fill="#e2e8f0"/>`
  out += `<text x="270" y="439" font-size="10.5" fill="#334155">shares a factor 2 or 5 — ${100 - green} cells</text>`
  out += `<text x="${W / 2}" y="462" font-size="10" text-anchor="middle" fill="#64748b">cells run 1 to 100, row by row, starting at the top left</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The coprime lattice for 100. A ten by ten grid holds the numbers 1 to 100. Forty cells are green with their numbers written in, because they are coprime to 100. The other sixty cells are grey because they are divisible by 2 or by 5.">${out}</svg>`
}

blocks03b = [
  { kind: 'heading', text: 'The Sieve: Wiping the Table Clean' },
  { kind: 'para', text: 'New tool, new mess. Every whole number is built from primes, and finding primes looks like hard work. Imagine a long table chalked with every number from 2 to 120. Now wipe away every number that is a multiple of something smaller. Whatever survives the wiping cannot be split — so it is prime. That wiping game is the **sieve of Eratosthenes**. A sieve, like the one in the kitchen that separates flour from lumps.' },
  { kind: 'callout', tone: 'definition', title: 'Prime and composite', text: 'An integer $n > 1$ is said to be **prime** if its only positive divisors are 1 and itself. An integer greater than 1 with any other divisor is said to be **composite**. In five-year-old words: a prime is a number that refuses to be shared into equal smaller piles — 2, 3, 5 and 7 always refuse; 4 is not prime, because it splits happily into two 2s.' },
  { kind: 'para', text: 'Run the sieve on the chalk table. Take 2, the smallest survivor, and cross out 4, 6, 8, and every even number after. Take 3 and cross its fresh multiples. Then 5. Then 7. And here is the lovely shortcut: stop as soon as the worker\'s square leaves the table. For 120 that **sqrt gate** sits at $p = 10$, because $11^2 = 121$ is already off the table. The rule is honest: every composite number up to 120 must own a prime factor no bigger than 10. Two factors bigger than 10 would multiply past 121, and 121 cannot fit under 120.' },
  { kind: 'para', text: 'Count the haul. The survivors are **30 primes**. The first ten are [2,3,5,7,11,13,17,19,23,29]. The last two are 109 and 113. The crossing crew — 2, 3, 5 and 7 — performed **89 crossings** in total. The engine counted every single stroke, and the tally splits neatly by worker.' },
  { kind: 'figure', caption: 'The sieve grid to 120: the 30 green survivors are the primes, the four red-ringed workers do all the crossing, and the census ends at 89 crossings with the sqrt gate at p = 10.', svg: alg03bSieveGridSvg() },
  { kind: 'table', caption: 'The crossing census to 120: 59 + 19 + 7 + 4 = 89 crossings, and the worker loop stops at the sqrt gate p = 10.', head: ['worker prime', 'first fresh victim', 'new crossings'], rows: [
    ['$p = 2$', '$2^2 = 4$', '59'],
    ['$p = 3$', '$3^2 = 9$', '19'],
    ['$p = 5$', '$5^2 = 25$', '7'],
    ['$p = 7$', '$7^2 = 49$', '4'],
  ] },
  { kind: 'para', text: 'Why does each worker start at its own square? Because the smaller multiples already fell to smaller primes. The number 6 was crossed by 2. The number 12 was crossed by 2. When worker 3 arrives on the scene, its first fresh victim is 9 — everything below 9 that 3 could touch is already gone. That is why the census stays small: 59 + 19 + 7 + 4 = 89 strokes, never the hundreds a careless sweep would recount.' },
  { kind: 'example', title: 'Run the sieve to 120 and tally the crossings', steps: [
    'Sol. Chalk the numbers 2 to 120, and let worker 2 cross the even numbers from 4 upward — 59 crossings.',
    'Now, worker 3 crosses its fresh multiples from 9 upward — 19 more crossings, because the evens among them are already gone.',
    'So, worker 5 crosses from 25 upward — 7 crossings — and worker 7 crosses from 49 upward — 4 crossings.',
    'Hence the census is 59 + 19 + 7 + 4 = 89 crossings, 30 primes survive, the first ten are [2,3,5,7,11,13,17,19,23,29], and the last two are 109, 113.',
  ], answer: '89 crossings leave 30 primes — first ten [2,3,5,7,11,13,17,19,23,29], last two 109, 113' },
  { kind: 'algorithm', title: 'The sieve of Eratosthenes to N', lines: [
    { code: 'mark every number 2..N as prime', note: 'start with a clean table' },
    { code: 'for p from 2 while p × p ≤ N:', note: 'the sqrt gate — for N = 120 the worker loop stops at p = 10' },
    { code: '    if p is still marked prime:', note: 'only survivors do any crossing' },
    { code: '        cross out p × p, p × p + p, ... up to N', note: 'start at the square — every smaller multiple already fell to a smaller prime' },
  ], note: 'The unmarked numbers at the end are exactly the primes. To 120: 30 primes from 89 crossings.' },
  { kind: 'list', marker: 'roman', items: [
    '(i) Chalk the table from 2 to N — everything starts marked prime.',
    '(ii) Take the smallest uncancelled number p; it is prime, so keep it.',
    '(iii) Cross out p squared, p squared plus p, and so on up to N — fresh victims only.',
    '(iv) Repeat until p times p exceeds N — the sqrt gate; for N = 120 that is p = 10.',
    '(v) Read off the uncancelled numbers — they are the primes, 30 of them to 120.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the sieve is cheap', text: 'Crossing 120 numbers with four workers cost 89 chalk strokes. A naive scan that tests every number against every smaller candidate would repeat the same work over and over. The sieve earns its name: one stroke per victim, never two. In big-O language the whole sweep costs $O(n \\log \\log n)$ — almost linear, and the reason prime tables up to millions are routine.' },
  { kind: 'callout', tone: 'warn', title: 'Crossing twice is the classic bug', text: 'If your loop starts crossing at $2p$ instead of $p^2$, you will re-cross old victims and your census will lie far above 89. If you forget the sqrt gate, you keep marching workers past 10 — harmless for correctness, wasteful by hand. The engine\'s census, 89, is the honest number: every crossed number fell exactly once.' },
  { kind: 'heading', text: 'Fast Exponentiation: The Power of Squaring' },
  { kind: 'para', text: 'Third tool. Cryptography loves enormous powers: $3^{100}$, or $3$ raised to a million, taken modulo a prime such as 1,000,000,007. Written in full, $3^{100}$ would fill 48 digits. But we never need the whole number — only its remainder modulo 1,000,000,007, which fits in nine digits. Home picture: folding a strip of paper. Each fold doubles the layers. Seven folds make 128 layers. Squaring is folding for numbers.' },
  { kind: 'para', text: 'Fold the powers of 3. Start with $3^1$. Square it: $3^2 = 9$. Square again: $3^4 = 81$. Keep folding: $3^8$, then $3^{16}$, $3^{32}$, $3^{64}$. Seven squarings climb from exponent 1 to exponent 64 — no crawling one step at a time. The naive product $3^{100}$ would demand 99 multiplications. The folding way needs far fewer.' },
  { kind: 'equation', latex: '100 = 64 + 32 + 4 = 1100100_2', note: 'The exponent in binary picks the folds. A 1-bit says multiply that folded power in; a 0-bit says square straight past it. Three 1-bits, three multiplications.' },
  { kind: 'figure', caption: 'The square-and-multiply bit walk for exponent 100: seven squarings and three multiplications climb to the answer — 10 operations where the naive chain needs 99.', svg: alg03bBitWalkSvg() },
  { kind: 'derivation', title: 'Counting the work for exponent 100', statement: 'Claim: square-and-multiply computes $a^{100} \\bmod m$ with 7 squarings and 3 multiplications — 10 operations, against 99 for the naive chain.', steps: [
    { label: 'Count the bits', formula: '100 = (1100100)_2', explanation: 'Seven binary digits, so the walk performs one squaring per digit — seven squarings in total.' },
    { label: 'Count the ones', explanation: 'The digits 1, 1, 0, 0, 1, 0, 0 hold three 1s, and each 1-bit adds exactly one multiplication by the base.' },
    { label: 'Add the work', explanation: 'Seven squarings plus three multiplications makes ten modular operations.' },
    { label: 'Hence', explanation: 'Ten operations against 99 naive ones — and the gap grows: exponent 1000 needs only 10 squarings and 6 multiplications, 16 operations against 999 naive.' },
  ], result: '$a^{100}$ mod m costs 10 operations by square-and-multiply, against 99 the naive way.' },
  { kind: 'example', title: 'Compute $3^{100}$ mod 1e9+7 by folding', steps: [
    'Sol. Fold the squares, reducing modulo 1,000,000,007 each time: $3^2 = 9$, $3^4 = 81$, $3^8 = 6561$, $3^{16} = 43046721$, $3^{32} = 175880701$, $3^{64} = 767713261$.',
    'Now, read the exponent: $100 = 64 + 32 + 4$, so only the folds $3^4$, $3^{32}$ and $3^{64}$ are needed.',
    'So, multiply them in: $81 \\times 175880701 \\equiv 246336683$, and then $246336683 \\times 767713261 \\equiv 886041711 \\pmod{10^9 + 7}$.',
    'Hence $3^{100}$ mod 1e9+7 = 886041711, at the cost of 3 mults + 7 squarings — the naive product would spend 99 multiplications.',
  ], answer: '$3^{100}$ mod 1e9+7 = 886041711 — 3 mults + 7 squarings, not 99 naive' },
  { kind: 'algorithm', title: 'Square-and-multiply, one bit at a time', lines: [
    { code: 'result ← 1', note: 'start holding the empty product' },
    { code: 'for each bit of the exponent, most significant first:', note: 'the exponent 100 has the bits 1 1 0 0 1 0 0' },
    { code: '    result ← result × result mod m', note: 'one squaring per bit — 7 squarings for exponent 100' },
    { code: '    if the bit is 1: result ← result × base mod m', note: 'one multiplication per 1-bit — 3 multiplications for exponent 100' },
  ], note: 'The engine\'s census for $3^{100}$ mod 1e9+7 = 886041711: 3 mults + 7 squarings, and the value lands exactly on 886041711.' },
  { kind: 'para', text: 'One more witness, and it is famous. Compute $2^{10}$ modulo 11 by folding: $2^2 = 4$, then $2^4 = 16 \\equiv 5$, then $2^8 \\equiv 25 \\equiv 3$, and finally $2^{10} = 2^8 \\times 2^2 \\equiv 3 \\times 4 = 12 \\equiv 1 \\pmod{11}$. So **$2^{10}$ mod 11 = 1**. That is no accident. It is Fermat\'s little theorem wearing small shoes.' },
  { kind: 'callout', tone: 'theorem', title: 'Fermat\'s little theorem', text: 'If $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \\equiv 1 \\pmod p$. In five-year-old words: walk any number around a clock of prime size, $p-1$ steps at a time, and you always land back on 1. The witness here is $2^{10} \\equiv 1 \\pmod{11}$; multiply back by 2 and you get $2^{11} \\equiv 2 \\pmod{11}$ — the same shoe, one size up.' },
  { kind: 'heading', text: 'Trial Division: Taking Numbers Apart' },
  { kind: 'para', text: 'Fourth tool, the simplest of all. To factor a number, try dividing it by 2, then 3, then 4, and so on. Every time a divisor sticks, write it down and divide it out. When the trial number\'s square passes what is left, stop — whatever remains is prime. This is **trial division**: the hammer of the toolkit, not elegant, but honest.' },
  { kind: 'para', text: 'Take 120 apart. Divide by 2: 60. Again: 30. Again: 15. Now 2 refuses, so try 3: 5. The next trial number is 4, whose square 16 already passes 5 — stop. The leftover 5 is prime. So $120 = 2*2*2*3*5$. Take 1001 apart. The numbers 2 through 6 all refuse. Then 7 fits: 143. Try 7 again — refused; 11 fits: 13. Now 11\'s square is 121, already past 13 — stop. So $1001 = 7*11*13$, a beautifully lopsided number.' },
  { kind: 'para', text: 'And 97? Try 2 — no. 3 — no. 5 — no. 7 — no. The engine marches past the composite trials too, but they cannot divide anything new. What matters is this: no number up to 9 divides 97, and the next square, $10^2 = 100$, is already past it. So the trials stop, and **97 is prime** — proven with trial divisions only to 9. The engine files it under the shortest label in the ledger: 97 prime, trials to 9. No sieve, no factoring, just four honest questions.' },
  { kind: 'figure', caption: 'Trial division at work: 120 falls to three cuts by 2 and one by 3, while 1001 falls to 7 and then 11 — the leftover 5 and 13 are prime, so the hammer stops.', svg: alg03bTrialTreeSvg() },
  { kind: 'table', caption: 'Trial division on the three witnesses: 120, 1001 and the prime 97.', head: ['number', 'factors found', 'how the run went'], rows: [
    ['120', '$2 \\times 2 \\times 2 \\times 3 \\times 5$', 'divides by 2 three times, then by 3; stops at 4'],
    ['1001', '$7 \\times 11 \\times 13$', 'refuses 2 to 6, divides by 7 then 11; stops at 11'],
    ['97', 'prime', 'refuses 2, 3, 5 and 7; stops at 9 — nothing found'],
  ] },
  { kind: 'heading', text: 'Counting the Coprimes: Euler\'s Totient' },
  { kind: 'para', text: 'Last tool, and a counting question. How many numbers from 1 to 100 share no factor with 100? Numbers that share no factor with 100 are **coprime** to it — strangers, no common thread. Count the strangers and you have computed Euler\'s totient, written phi. Home picture: a 10 by 10 grid of candy squares, one square per number. Colour a square green when its number shares nothing with 100. Count the green squares at the end.' },
  { kind: 'callout', tone: 'definition', title: 'Euler\'s totient function', text: 'For a positive integer $n$, Euler\'s totient $\\phi(n)$ is said to be the count of integers from 1 to $n$ that are coprime to $n$. In five-year-old words: phi asks how many numbers up to $n$ are strangers to $n$ — no shared factors at all, not even 2.' },
  { kind: 'para', text: 'For 100 the colouring is quick, because $100 = 2^2 \\times 5^2$ has only two prime ingredients. A number shares a factor with 100 exactly when 2 divides it or 5 divides it. So cross out the 50 even numbers and the 20 multiples of 5 — but hold on, the 10 multiples of 10 just got crossed twice. Add them back once: $100 - 50 - 20 + 10 = 40$. So **phi(100) = 40**. The lattice picture shows the 40 green squares, and the engine counted every one of them.' },
  { kind: 'figure', caption: 'The phi(100) co-prime lattice: 40 green cells are coprime to 100, and the 60 grey cells are divisible by 2 or by 5.', svg: alg03bPhiLatticeSvg() },
  { kind: 'derivation', title: 'phi(100) by inclusion and exclusion', statement: 'Claim: the count of numbers from 1 to 100 coprime to 100 is 40.', steps: [
    { label: 'Split by factors', explanation: 'Since $100 = 2^2 \\times 5^2$, a number is coprime to 100 exactly when neither 2 nor 5 divides it.' },
    { label: 'Now, subtract', explanation: 'Up to 100 there are 50 multiples of 2 and 20 multiples of 5. Subtract both groups: $100 - 50 - 20$.' },
    { label: 'So, repair the double cut', explanation: 'The 10 multiples of 10 were subtracted twice — once as even numbers, once as multiples of 5. Add them back once.' },
    { label: 'Hence', explanation: '$100 - 50 - 20 + 10 = 40$, so phi(100) = 40. The general rule: $\\phi(n) = n$ times the product of $(1 - 1/p)$ over the prime factors $p$ of $n$.' },
  ], result: 'phi(100) = 100 × (1 − 1/2) × (1 − 1/5) = 100 × 1/2 × 4/5 = 40.' },
  { kind: 'heading', text: 'The Crypto Doorstep' },
  { kind: 'para', text: 'Look at the toolkit laid on the table. Euclid shares fairly, in a handful of cuts. The sieve manufactures primes by the hundred. Square-and-multiply climbs enormous powers without breaking a sweat. Fermat\'s little theorem makes clocks of prime size behave beautifully. Put those together and you are standing on the doorstep of modern cryptography. When people say RSA encryption uses modular arithmetic, these are the actual first tools behind the door: primes from a sieve family, fast powers from square-and-multiply, gcd checks from Euclid.' },
  { kind: 'para', text: 'Now the honest part. We are on the doorstep, not inside the house. Real RSA also needs the extended Euclidean algorithm, modular inverses, and serious care about key sizes — none of which this lesson pretends to cover. What you own today is the first four tools and the habit of counting operations honestly. That habit is exactly what the rest of the cryptography shelf builds on.' },
  { kind: 'callout', tone: 'insight', title: 'The toolkit in one breath', text: 'Euclid shares fairly. The sieve finds the unbreakable numbers. Square-and-multiply raises huge powers in logarithmic time. Trial division takes numbers apart. Phi counts the strangers. Five tools, one theme: never do more work than the structure of the numbers allows. Every witness in this lesson — 21, 30, 89, 886041711, 40 — came from that single discipline.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style papers love this toolkit in five shapes: (1) count Euclid\'s division steps on a given pair — our witnesses take 3 steps on 1071 and 462, and 9 on 89 and 55; (2) sieve questions — how many primes up to N, and how many crossings, with the sqrt gate as the punchline; (3) square-and-multiply step counts — 3 multiplications plus 7 squarings for exponent 100; (4) phi from a factorization, as in phi(100) = 40; (5) Fermat witnesses such as $2^{10}$ mod 11 = 1. These are exam-style patterns in the GATE manner, not questions from any real past paper.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'Euclid starts on 1071 and 462. Which list shows the remainders in the order he meets them?', options: ['[147, 21, 0]', '[147, 21, 7]', '[462, 147, 21]', '[21, 147, 0]', '[1071, 462, 147]'], answer: 0, explain: 'Each division keeps its remainder: 1071 = 2 × 462 + 147, then 462 = 3 × 147 + 21, then 147 = 7 × 21 + 0, so the remainders arrive as 147, 21, 0 and the run stops there. The list [462, 147, 21] names the divisors instead, [21, 147, 0] walks backwards, [147, 21, 7] invents a fourth cut, and [1071, 462, 147] mixes the starting pair into the remainder list.' },
    { q: 'How many division steps does Euclid need on 1071 and 462, and what is the gcd?', options: ['2 steps, gcd 147', '4 steps, gcd 7', '3 steps, gcd 21', '3 steps, gcd 147', '9 steps, gcd 21'], answer: 2, explain: 'The run is 1071 = 2 × 462 + 147, then 462 = 3 × 147 + 21, then 147 = 7 × 21 + 0 — three divisions, and the last non-zero remainder 21 is the gcd. Option 0 miscounts the cuts, option 1 invents a gcd of 7, option 3 promotes the leftover 147 to gcd, and option 4 borrows the 9-step count from the Fibonacci witness pair 89 and 55.' },
    { q: 'The sieve of Eratosthenes runs to 120. What is the crossing census — the total count of numbers actually crossed out?', options: ['30 crossings', '59 crossings', '89 crossings', '99 crossings', '120 crossings'], answer: 2, explain: 'The workers cross 59 numbers for p = 2, 19 for p = 3, 7 for p = 5 and 4 for p = 7, and 59 + 19 + 7 + 4 = 89. The 30 in option 0 is the count of primes that survive, the 59 in option 1 is only the p = 2 share of the work, the 99 in option 3 confuses the census with the naive multiplication count from the exponentiation section, and the 120 in option 4 crosses out numbers that were never on the table.' },
    { q: 'Square-and-multiply computes $3^{100}$ mod 1e9+7. How many multiplications and squarings does it spend?', options: ['99 multiplications, no squarings', '3 multiplications + 7 squarings', '7 multiplications + 3 squarings', '50 multiplications + 50 squarings', '100 squarings and nothing else'], answer: 1, explain: 'The exponent 100 has seven binary digits, so the walk performs seven squarings, and its three 1-bits add three multiplications — ten operations in total, against 99 for the naive chain. Option 2 swaps the two counts, option 0 describes the naive chain, and options 3 and 4 misread the loop entirely.' },
    { q: 'What is phi(100), the count of numbers from 1 to 100 that share no factor with 100?', options: ['phi(100) = 100', 'phi(100) = 60', 'phi(100) = 50', 'phi(100) = 30', 'phi(100) = 40'], answer: 4, explain: 'Since 100 = 2² × 5², a number is coprime to 100 exactly when neither 2 nor 5 divides it, so the count is 100 − 50 − 20 + 10 = 40, and the lattice picture shows exactly 40 green cells. Option 1 counts the sharing numbers, the exact complement of the answer; option 2 keeps only the odd numbers and forgets the odd multiples of 5; option 3 subtracts the overlaps twice.' },
  ] },
  { kind: 'formula', name: 'Euclid\'s recurrence', latex: '\\gcd(a, b) = \\gcd(b, a \\bmod b)', note: 'The gcd survives every remainder cut. Engine witness: gcd(1071,462) = 21 in 3 steps, remainders [147, 21, 0].' },
  { kind: 'formula', name: 'Euclid\'s step bound (Lamé, 1844)', latex: '\\text{steps} \\le 5 \\times \\text{decimal digits of } \\min(a, b)', note: 'The Fibonacci pair 89 and 55 needs 9 steps against a bound of 10 — the worst family in action.' },
  { kind: 'formula', name: 'Sieve of Eratosthenes, cost', latex: 'O(n \\log \\log n)', note: 'To 120 the census is 89 crossings, 30 primes survive, and the worker loop stops at the sqrt gate p = 10.' },
  { kind: 'formula', name: 'Square-and-multiply', latex: 'a^{e} \\bmod m \\text{ in } O(\\log e) \\text{ multiplications}', note: 'For $3^{100}$ mod 1e9+7 = 886041711: 3 mults + 7 squarings, against 99 naive multiplications.' },
  { kind: 'formula', name: 'Fermat\'s little theorem', latex: 'a^{p-1} \\equiv 1 \\pmod{p} \\quad (p \\text{ prime}, \\ p \\nmid a)', note: 'The witness in this lesson: $2^{10}$ mod 11 = 1, because 11 is prime and does not divide 2.' },
  { kind: 'formula', name: 'Euler\'s totient', latex: '\\phi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)', note: 'phi(100) = 100 × (1 − 1/2) × (1 − 1/5) = 40 — the count of strangers below 100.' },
]
}

let blocks03c: Block[]
{ // seat 03 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.3 part C — the exercise ladder: L1 / L2 / L3, four questions       */
/* each, every solution a Sol./Now,/So,/Hence staircase of 3-5 full     */
/* sentences, and the two pinned solution figures (the Euclid walk,     */
/* the sieve crossing tally). All arithmetic is the engine's            */
/* (pin_check_alg9.py §9.3): gcd(1071,462) = 21 in 3 steps; sieve to   */
/* 120 = 30 primes, 89 crossings; 3^100 mod 1e9+7 = 886041711 with      */
/* 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 1001 = 7*11*13;  */
/* 97 prime, trials to 9; phi(100) = 40; gcd(89,55) = 1 in 9 steps.     */
/* ================================================================== */

blocks03c = [
  { kind: 'heading', text: 'Exercises' },
  { kind: 'para', text: 'Time to pick up the chalk yourself. Twelve questions wait below, in three ladders of four. Work each one with the tools of this lesson — Euclid\'s cuts, the sieve\'s crossings, the folding powers, the honest trial divisions. Every solution walks the same staircase: Sol., then Now, then So, and a terminal Hence. No step numbers, ever — the connectives are the map.' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run Euclid on 1071 and 462 by hand. Write each division, list the remainders in order, and name the gcd.', solution: [
        'Sol. Divide the larger number by the smaller: $1071 = 2 \\times 462 + 147$, so the first remainder is 147.',
        'Now, divide 462 by that remainder: $462 = 3 \\times 147 + 21$, so the next remainder is 21.',
        'So, divide 147 by 21: $147 = 7 \\times 21 + 0$, and the remainder finally reaches zero.',
        'Hence the remainders in order are [147, 21, 0], Euclid takes 3 division steps, and gcd(1071,462) = 21.',
      ], answer: 'gcd(1071,462) = 21 — 3 steps, remainders [147, 21, 0]', figures: [{ caption: 'The Euclid walk on the two jars: each arrow is one division, and the leftover under it shrinks until zero.', svg: alg03cEuclidWalkSvg() }] },
      { q: 'Run the sieve of Eratosthenes to 30. How many primes survive, how many crossings happen, and where does the worker loop stop?', solution: [
        'Sol. Chalk the numbers 2 to 30 and let worker 2 cross the even numbers from 4 upward: 14 crossings.',
        'Now, worker 3 crosses its fresh multiples from 9 upward — 4 crossings — and worker 5 crosses from 25 upward: 1 crossing.',
        'So, the next worker would be 7, but $7^2 = 49$ is already past 30, so the worker loop stops at p = 5.',
        'Hence 10 primes survive — [2,3,5,7,11,13,17,19,23,29] — from 14 + 4 + 1 = 19 crossings.',
      ], answer: '10 primes from 19 crossings; the worker loop stops at p = 5' },
      { q: 'Compute $2^{10}$ mod 11 and $2^{11}$ mod 11 by repeated squaring, and name the theorem that the first result witnesses.', solution: [
        'Sol. Fold the powers: $2^2 = 4$, then $2^4 = 16 \\equiv 5$, and then $2^8 \\equiv 5^2 = 25 \\equiv 3 \\pmod{11}$.',
        'Now, assemble the pieces: $2^{10} = 2^8 \\times 2^2 \\equiv 3 \\times 4 = 12 \\equiv 1 \\pmod{11}$.',
        'So, multiply back by 2: $2^{11} \\equiv 2 \\times 1 = 2 \\pmod{11}$.',
        'Hence $2^{10}$ mod 11 = 1 and $2^{11}$ mod 11 = 2 — the first is a Fermat witness, because 11 is prime and does not divide 2.',
      ], answer: '$2^{10}$ mod 11 = 1 (the Fermat witness); $2^{11}$ mod 11 = 2' },
      { q: 'Factor 1001 by trial division, showing every trial that succeeds and where the run stops.', solution: [
        'Sol. Try the small divisors in order: 2, 3, 4, 5 and 6 all refuse to divide 1001.',
        'Now, 7 fits: $1001 = 7 \\times 143$, so write down 7 and continue with 143.',
        'So, 7 refuses a second time, and then 11 fits: $143 = 11 \\times 13$.',
        'The trial number 11 now has square 121, which is past the leftover 13, so the run stops.',
        'Hence $1001 = 7*11*13$, with the final leftover 13 prime by the stopping rule.',
      ], answer: '1001 = 7 × 11 × 13 — the run stops once 11² = 121 passes the leftover 13' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute $3^{100}$ mod 1e9+7 by square-and-multiply. Show the folds you keep, count the operations, and give the final value.', solution: [
        'Sol. Fold the squares, reducing modulo 1,000,000,007 each time: the folds the exponent needs are $3^4 = 81$, $3^{32} = 175880701$ and $3^{64} = 767713261$.',
        'Now, read the exponent in binary: $100 = 1100100_2 = 64 + 32 + 4$, so exactly those three folds are multiplied in.',
        'So, $81 \\times 175880701 \\equiv 246336683$, and then $246336683 \\times 767713261 \\equiv 886041711 \\pmod{10^9 + 7}$.',
        'Hence $3^{100}$ mod 1e9+7 = 886041711, using 3 mults + 7 squarings — 10 operations against 99 naive.',
      ], answer: '$3^{100}$ mod 1e9+7 = 886041711 — 3 mults + 7 squarings vs 99 naive' },
      { q: 'Show that phi(100) = 40 in two ways: by inclusion and exclusion on the prime factors, and by describing the lattice picture.', solution: [
        'Sol. Factor the base: $100 = 2^2 \\times 5^2$, so a number is coprime to 100 exactly when neither 2 nor 5 divides it.',
        'Now, count and subtract: the 50 even numbers and the 20 multiples of 5 give $100 - 50 - 20 = 30$.',
        'So, repair the double cut: the 10 multiples of 10 were subtracted twice, once as even and once as multiples of 5, so add them back once.',
        'Hence $100 - 50 - 20 + 10 = 40$, and the lattice picture agrees — exactly 40 green cells sit in the 10 by 10 grid, so phi(100) = 40.',
      ], answer: 'phi(100) = 40 — by 100 − 50 − 20 + 10, and by 40 green lattice cells' },
      { q: 'The sieve to 120 reports 89 crossings. Break the census down by worker prime, and explain why the total is not 59 + 38 + 20 + 11.', solution: [
        'Sol. Worker 2 crosses every even number from 4 to 120: that is 59 fresh crossings.',
        'Now, worker 3 meets 38 multiples of 3 from 9 to 120, but 19 of them are even and already crossed, so it adds only 19.',
        'So, worker 5 meets 20 multiples from 25 upward, of which 13 already fell to 2 or 3, leaving 7; worker 7 meets 11, of which 7 already fell, leaving 4.',
        'Hence the fresh census is 59 + 19 + 7 + 4 = 89 — the naive sum 59 + 38 + 20 + 11 = 128 recounts old victims, and the sieve never crosses a number twice.',
      ], answer: '59 + 19 + 7 + 4 = 89 fresh crossings; the naive 128 double-counts', figures: [{ caption: 'The crossing tally by worker: 59 strokes for 2, then 19, 7 and 4 — together the honest 89-crossing census.', svg: alg03cCrossTallySvg() }] },
      { q: 'Run Euclid on 462 and 120. How many steps does it take, and what is the gcd? Then say why this pair is easier than 89 and 55.', solution: [
        'Sol. Divide: $462 = 3 \\times 120 + 102$, so the first remainder is 102.',
        'Now, $120 = 1 \\times 102 + 18$, then $102 = 5 \\times 18 + 12$, then $18 = 1 \\times 12 + 6$, and finally $12 = 2 \\times 6 + 0$.',
        'So, the remainders fall 102, 18, 12, 6, 0 — five cuts, including one deep cut of 5 full piles at the third step.',
        'Hence gcd(462,120) = 6 in 5 steps; the pair is easier than 89 and 55 because its quotients are not all 1, so the leftovers plunge instead of strolling down the Fibonacci family.',
      ], answer: 'gcd(462,120) = 6 in 5 steps — deeper quotients than the 9-step Fibonacci pair' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that gcd(a, b) = gcd(b, a mod b) for positive integers a and b. Write the two inclusions clearly.', solution: [
        'Sol. Write the division as $a = qb + r$ with $0 \\le r < b$, where $r = a \\bmod b$.',
        'Now, take any common divisor $d$ of $a$ and $b$: because $d$ divides $b$ it divides $qb$, and because it divides $a$ it divides the leftover $r = a - qb$.',
        'So, take any common divisor $d$ of $b$ and $r$: it divides $qb$, and adding $r$ it divides the sum $a = qb + r$.',
        'Hence the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors, so their largest common divisors agree: gcd(a, b) = gcd(b, a mod b).',
      ], answer: 'the two pairs share every common divisor, so their gcds are equal' },
      { q: 'Show that 97 is prime using trial divisions only to 9, and explain why stopping at 9 is honest.', solution: [
        'Sol. Test the primes in order: 97 is odd so 2 refuses; the digit sum 16 is not a multiple of 3; 97 does not end in 0 or 5; and $97 = 13 \\times 7 + 6$, so 7 refuses too.',
        'Now, the composite trials up to 9 — the numbers 4, 6, 8 and 9 — each have a prime factor that was already tested, so none of them can divide 97 either.',
        'So, no number from 2 to 9 divides 97.',
        'Hence 97 is prime, and stopping at 9 is honest because $10^2 = 100$ already exceeds 97: any composite 97 would have to own a prime factor at most 9.',
      ], answer: '97 is prime — no divisor up to 9, and 10² = 100 > 97' },
      { q: 'A friend says: to 120, the sieve crosses out 120 − 30 = 90 numbers. Find the error and give the honest census.', solution: [
        'Sol. The table holds 120 numbers from 1 to 120, but the number 1 is special: it is neither prime nor crossed out.',
        'Now, the numbers from 2 to 120 total 119, and the 30 primes survive the sweep untouched.',
        'So, the crossed numbers are exactly $119 - 30 = 89$, which matches the engine\'s per-worker census 59 + 19 + 7 + 4.',
        'Hence the friend\'s 90 wrongly treats 1 as a crossed number; the honest census is 89 crossings, and the number 1 simply never enters the game.',
      ], answer: 'the error is counting 1 as crossed; the honest census is 89 crossings' },
      { q: 'Euclid takes 9 steps on 89 and 55. Verify the count, then state Lamé\'s bound for this pair and check that it holds.', solution: [
        'Sol. Write the run: $89 = 1 \\times 55 + 34$, $55 = 1 \\times 34 + 21$, $34 = 1 \\times 21 + 13$, $21 = 1 \\times 13 + 8$, $13 = 1 \\times 8 + 5$, $8 = 1 \\times 5 + 3$, $5 = 1 \\times 3 + 2$, $3 = 1 \\times 2 + 1$, and $2 = 2 \\times 1 + 0$.',
        'Now, count the divisions: nine of them, with every quotient equal to 1 except the last, which is 2.',
        'So, the leftovers walk straight down the Fibonacci family — 34, 21, 13, 8, 5, 3, 2, 1, 0 — which is exactly what makes this pair the slowest family for its size.',
        'Hence gcd(89,55) = 1 in 9 steps, and Lamé\'s bound of five steps per decimal digit gives $5 \\times 2 = 10$ for the two-digit 55 — the bound holds with one step to spare.',
      ], answer: 'gcd(89,55) = 1 in 9 steps; Lamé\'s bound is 10, so it holds' },
    ] },
  ] },
]
