import type { Block } from '../../../src/data/library/types'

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

export const blocks03c: Block[] = [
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
      { q: 'Compute 2^10 mod 11 and 2^11 mod 11 by repeated squaring, and name the theorem that the first result witnesses.', solution: [
        'Sol. Fold the powers: $2^2 = 4$, then $2^4 = 16 \\equiv 5$, and then $2^8 \\equiv 5^2 = 25 \\equiv 3 \\pmod{11}$.',
        'Now, assemble the pieces: $2^{10} = 2^8 \\times 2^2 \\equiv 3 \\times 4 = 12 \\equiv 1 \\pmod{11}$.',
        'So, multiply back by 2: $2^{11} \\equiv 2 \\times 1 = 2 \\pmod{11}$.',
        'Hence 2^10 mod 11 = 1 and 2^11 mod 11 = 2 — the first is a Fermat witness, because 11 is prime and does not divide 2.',
      ], answer: '2^10 mod 11 = 1 (the Fermat witness); 2^11 mod 11 = 2' },
      { q: 'Factor 1001 by trial division, showing every trial that succeeds and where the run stops.', solution: [
        'Sol. Try the small divisors in order: 2, 3, 4, 5 and 6 all refuse to divide 1001.',
        'Now, 7 fits: $1001 = 7 \\times 143$, so write down 7 and continue with 143.',
        'So, 7 refuses a second time, and then 11 fits: $143 = 11 \\times 13$.',
        'The trial number 11 now has square 121, which is past the leftover 13, so the run stops.',
        'Hence $1001 = 7*11*13$, with the final leftover 13 prime by the stopping rule.',
      ], answer: '1001 = 7 × 11 × 13 — the run stops once 11² = 121 passes the leftover 13' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute 3^100 mod 1e9+7 by square-and-multiply. Show the folds you keep, count the operations, and give the final value.', solution: [
        'Sol. Fold the squares, reducing modulo 1,000,000,007 each time: the folds the exponent needs are $3^4 = 81$, $3^{32} = 175880701$ and $3^{64} = 767713261$.',
        'Now, read the exponent in binary: $100 = 1100100_2 = 64 + 32 + 4$, so exactly those three folds are multiplied in.',
        'So, $81 \\times 175880701 \\equiv 246336683$, and then $246336683 \\times 767713261 \\equiv 886041711 \\pmod{10^9 + 7}$.',
        'Hence 3^100 mod 1e9+7 = 886041711, using 3 mults + 7 squarings — 10 operations against 99 naive.',
      ], answer: '3^100 mod 1e9+7 = 886041711 — 3 mults + 7 squarings vs 99 naive' },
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

/* Solution figure — the Euclid walk on the two cookie jars.            */
function alg03cEuclidWalkSvg(): string {
  const W = 560, H = 196
  const stations = [
    { v: '1071', x: 70, c: '#2563eb' },
    { v: '462', x: 205, c: '#2563eb' },
    { v: '147', x: 340, c: '#7c3aed' },
    { v: '21', x: 475, c: '#059669' },
  ]
  const eqs = ['1071 = 2 × 462 + 147', '462 = 3 × 147 + 21', '147 = 7 × 21 + 0']
  const rems = ['leftover 147', 'leftover 21', 'leftover 0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Euclid walk on 1071 and 462: three stops, one fair pile</text>`
  stations.forEach((s, i) => {
    out += `<rect x="${s.x - 32}" y="60" width="64" height="28" rx="6" fill="${s.c}"/>`
    out += `<text x="${s.x}" y="79" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">${s.v}</text>`
    if (i < 3) {
      const nx = stations[i + 1].x
      out += `<line x1="${s.x + 32}" y1="74" x2="${nx - 38}" y2="74" stroke="#334155" stroke-width="1.5"/>`
      out += `<path d="M ${nx - 42} 70 L ${nx - 42} 78 L ${nx - 34} 74 z" fill="#334155"/>`
      const mid = (s.x + nx) / 2
      out += `<text x="${mid}" y="106" font-size="10.5" text-anchor="middle" fill="#334155">${eqs[i]}</text>`
      const bwd = rems[i].length * 6.2 + 14
      out += `<rect x="${mid - bwd / 2}" y="114" width="${bwd}" height="17" rx="8" fill="${i === 2 ? '#fee2e2' : '#dbeafe'}"/>`
      out += `<text x="${mid}" y="126" font-size="10" font-weight="700" text-anchor="middle" fill="${i === 2 ? '#dc2626' : '#1e293b'}">${rems[i]}</text>`
    }
  })
  out += `<text x="475" y="152" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">gcd = 21</text>`
  out += `<text x="${W / 2}" y="180" font-size="10.5" text-anchor="middle" fill="#64748b">the walk stops when a leftover hits zero — the leftover before it, 21, is the gcd</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Euclid solution walk. Four stations read 1071, 462, 147 and 21, joined by arrows labelled with the three divisions: 1071 equals 2 times 462 plus 147, 462 equals 3 times 147 plus 21, and 147 equals 7 times 21 plus zero. The leftover pills read 147, 21 and 0, and the final station 21 is the greatest common divisor.">${out}</svg>`
}

/* Solution figure — the sieve crossing tally by worker prime.          */
function alg03cCrossTallySvg(): string {
  const W = 480, H = 244
  const bars = [
    { p: 'p = 2', v: 59, c: '#2563eb' },
    { p: 'p = 3', v: 19, c: '#7c3aed' },
    { p: 'p = 5', v: 7, c: '#059669' },
    { p: 'p = 7', v: 4, c: '#334155' },
  ]
  const base = 190, maxH = 130
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The crossing tally to 120: four workers, 89 strokes</text>`
  bars.forEach((b, i) => {
    const x = 78 + i * 100
    const bh = 6 + (b.v / 59) * maxH
    out += `<rect x="${x}" y="${base - bh}" width="60" height="${bh}" rx="4" fill="${b.c}"/>`
    out += `<text x="${x + 30}" y="${base - bh - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.v}</text>`
    out += `<text x="${x + 30}" y="${base + 18}" font-size="10.5" text-anchor="middle" fill="#64748b">${b.p}</text>`
  })
  out += `<line x1="50" y1="${base}" x2="440" y2="${base}" stroke="#94a3b8" stroke-width="1"/>`
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">59 + 19 + 7 + 4 = 89 fresh crossings — no number is crossed twice</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sieve crossing tally to 120 as four bars. Worker 2 crosses 59 numbers, worker 3 crosses 19, worker 5 crosses 7 and worker 7 crosses 4, and the four counts sum to the honest census of 89 fresh crossings.">${out}</svg>`
}
