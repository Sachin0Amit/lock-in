import type { Block } from '../../../src/data/library/types'

// part-dld14-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 4-6 of lesson 1.4 'Floating-Point: the Fraction and the Exponent'.

function cf14UlpSvg(): string {
  const W = 620, H = 170
  const y = 95
  const axis = `<line x1="60" y1="${y}" x2="560" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  // two adjacent doubles near 0.3
  const p1 = 260, p2 = 380
  const tick = (x: number, label: string, sub: string, color: string) =>
    `<line x1="${x}" y1="${y - 10}" x2="${x}" y2="${y + 10}" stroke="${color}" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 28}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${label}</text>` +
    `<text x="${x}" y="${y - 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${sub}</text>`
  const ulp = `<line x1="${p1}" y1="${y}" x2="${p2}" y2="${y}" stroke="#dc2626" stroke-width="3" stroke-opacity="0.5"/>` +
    `<text x="${(p1 + p2) / 2}" y="${y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">one ulp apart (…33 vs …34)</text>`
  const sumMark = `<circle cx="${p2}" cy="${y}" r="5" fill="#d97706"/>` +
    `<text x="${p2}" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">0.1 + 0.2 lands here</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Near 0.3 the double spacing is one ulp: 0.3 is hex 3FD3333333333333 and 0.1 plus 0.2 lands one ulp away at 3FD3333333333334">` +
    axis + tick(160, '0.29…', 'lower doubles', '#64748b') +
    tick(p1, '0.3', '0x3FD3333333333333', '#059669') +
    tick(p2, '0.30000000000000004', '0x3FD3333333333334', '#d97706') +
    ulp + sumMark + `</svg>`
}

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'The Exponent\'s Reach and the Edges' },
  { kind: 'para', text: 'The exponent field is 8 bits, storing $e + 127$ as an unsigned value from 1 to 254 - the values 0 and 255 are reserved as the edges\' flags, a convention the next paragraph makes precise. That gives normalized exponents from $-126$ to $+127$, and the reach is enormous in both directions: the largest single-precision value is $(2 - 2^{-23}) \\times 2^{127} \\approx 3.4028235 \\times 10^{38}$, and the smallest *normalized* one is $2^{-126} \\approx 1.1754944 \\times 10^{-38}$. Double precision repeats the design with 11 exponent bits and bias 1023: normalized exponents $-1022$ to $+1023$, and a largest value of about $1.7976931348623157 \\times 10^{308}$ - the number every language\'s docs quote as the double ceiling.' },
  { kind: 'table', caption: 'The edges of the two IEEE 754 formats. "Min subnormal" is the smallest positive value at all - the denormal territory below the normal floor.', head: ['format', 'bias', 'largest value', 'min normal', 'min subnormal'], rows: [
    ['single (32-bit)', '127', '3.4028235e+38', '2^-126 = 1.1754944e-38', '2^-149 = 1.4012985e-45'],
    ['double (64-bit)', '1023', '1.7976931348623157e+308', '2^-1022', '2^-1074'],
  ] },
  { kind: 'para', text: 'Below the normal floor the format refuses to underflow abruptly: when the exponent field hits 0, the implicit leading 1 is dropped and the *fraction* itself becomes the significand - **subnormal** (denormal) numbers, which trade precision for reach and let the format fade toward zero gracefully instead of cliff-dropping. The smallest positive single is the subnormal $2^{-149}$, fifteen powers of two below the normal floor. Seat 1.3\'s asymmetry lesson repeats here at scale: the format\'s biggest and smallest values are wildly asymmetric ($3.4 \\times 10^{38}$ against $1.4 \\times 10^{-45}$), and nothing about the bit layout suggests symmetry - the edges are engineered, and honest code checks them rather than assuming them.' },
  { kind: 'callout', tone: 'warn', title: 'Reserved exponent fields are not values', text: 'Exponent field 255 on a single means NaN (fraction nonzero) or infinity (fraction zero); field 0 means zero (fraction zero) or subnormal (fraction nonzero). None of the four is a number in the ordinary sense - comparisons and arithmetic special-case them. Reading a float\'s hex always starts by checking the exponent field before reading anything else.' },

  { kind: 'heading', text: 'Machine Epsilon: the Smallest Honest Step' },
  { kind: 'para', text: 'The fraction has 23 stored bits plus the implicit leading 1 - 24 significant bits - so two neighbouring normalized singles differ, near 1.0, by exactly $2^{-23} \\approx 1.1920929 \\times 10^{-7}$. That gap is **machine epsilon**: the smallest step the format can resolve upward from 1.0, and the honest price of every single-precision computation. Double precision carries 53 significant bits, so its epsilon is $2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$. The pairing of width and epsilon is exact - not a rounded marketing number - and it explains why single-precision accumulations of millions of additions drift visibly while double-precision ones drift invisibly.' },
  { kind: 'formula', name: 'Machine epsilon', latex: '\\varepsilon_{\\text{single}} = 2^{-23} \\approx 1.1920929 \\times 10^{-7}; \\qquad \\varepsilon_{\\text{double}} = 2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}', note: 'epsilon prices relative precision: 24 significant bits (single), 53 (double) - and 24 x 0.301030 is about 7.2 decimal digits, 53 x 0.301030 about 16' },
  { kind: 'para', text: 'Convert epsilon to everyday terms: 24 significant bits is $24 \\times \\log_{10} 2 = 24 \\times 0.301030 \\approx 7.2$ decimal digits, and 53 bits is about 16. A single stores roughly seven honest decimal digits; a double roughly sixteen. Anything beyond that - a 40-digit computation, a double-double library, an exact-rational engine - lives *above* the format, not inside it. The exercises\' epsilon comparisons make the step tangible: $1.0 + \\varepsilon$ is representable, $1.0 + \\varepsilon/2$ is not, and it rounds to 1.0 flat - the format\'s first honest lie, met on purpose.' },

  { kind: 'heading', text: 'The 0.1 + 0.2 Witness' },
  { kind: 'para', text: 'Now the seed planted in seat 1.2 - $(0.1)_{10} = (0.000110011\\ldots)_2$, period 0011, never terminating - sprouts into the most famous arithmetic surprise in computing. Since $0.1$ has no finite binary spelling, the format stores the nearest double: the exact bits are $\\text{0x3FB999999999999A}$, a number slightly *above* 0.1. Likewise $0.2$ stores as $\\text{0x3FC999999999999A}$, slightly above 0.2. Their exact sum, computed by the adder and rounded once more to nearest, is $\\text{0x3FD3333333333334}$ - while the double nearest $0.3$ is $\\text{0x3FD3333333333333}$. The two doubles differ by exactly one ulp: the sum lands one step to the right of $0.3$\'s nearest double, and every language that prints honestly shows $0.1 + 0.2 = 0.30000000000000004$.' },
  { kind: 'table', caption: 'The witness, bit-exact. One ulp is the whole difference between the two rightmost rows - and it is not a bug in any implementation.', head: ['expression', 'stored hex (double)', 'decimal reading'], rows: [
    ['0.1', '0x3FB999999999999A', '0.1000000000000000055511151231257827…'],
    ['0.2', '0x3FC999999999999A', '0.2000000000000000111022302462515654…'],
    ['0.1 + 0.2', '0x3FD3333333333334', '0.3000000000000000444089209850062616…'],
    ['0.3', '0x3FD3333333333333', '0.2999999999999999888977697537484345…'],
    ['0.1 + 0.2 - 0.3', '—', '0.0000000000000000555111512312578270… (about 5.55e-17)'],
  ] },
  { kind: 'figure', caption: 'The one-ulp gap: the double nearest 0.3 (0x3FD3333333333333) and the double that 0.1 + 0.2 rounds to (0x3FD3333333333334) are adjacent doubles - the sum lands one honest step to the right.', svg: cf14UlpSvg() },
  { kind: 'example', title: 'Illustration 4. Reconcile the witness with the ladder: why rounding is expected, not broken.', steps: [
    'Take the seed: $(0.1)_{10} = (0.0001100110011\\ldots)_2$ with period 0011 - the multiplication ladder never terminates.',
    'So, the format must round: 53 significant bits for a double, and the stored pattern 0x3FB999999999999A is the nearest double, erring upward by about $5.55 \\times 10^{-18}$ relative to true $0.1$.',
    'Now, add: the two stored values sum to something one ulp above the double nearest $0.3$; the adder rounds once, and the result 0x3FD3333333333334 is that rounded sum.',
    'Check the subtraction: $0.1 + 0.2 - 0.3$ leaves about $5.55 \\times 10^{-17}$ - one to two ulps of residue, exactly the noise the roundings predicted.',
    'Hence nothing is broken: infinite-precision decimals meet finite-precision binaries, and the format\'s honesty is that the residue is *measurable* - about $5.55 \\times 10^{-17}$, not zero, and not mysterious.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'What the witness teaches', text: 'Never test floats for equality; test the residue against a tolerance you can defend (the classic advice, now with the mechanism behind it). Financial code avoids the problem by working in integer minor units - the Cryptography book\'s exact-integer discipline applied to money. And when a computation must be reproducible bit-for-bit, the format is the contract: same IEEE 754 double, same bits, same residue - which is why 0x3FD3333333333334 is worth knowing as a literal.' },
  { kind: 'heading', text: 'Reading Hex Floats by Eye: the Anchor Ladder' },
  { kind: 'para', text: 'Debuggers print floats in hex, and the skill of reading those words by eye is worth its section. The anchor ladder, all pinned: $1.0 = \\text{0x3F800000}$; $1.5 = \\text{0x3FC00000}$ (one ulp-of-exponent step: fraction $0.5$); $-1.5 = \\text{0xBFC00000}$ (only the sign bit moved); $0.15625 = \\text{0x3E200000}$; $-110.75 = \\text{0xC2DD8000}$. The ladder\'s regularity is the lesson: neighbouring singles differ in the last fraction bits for small steps and in the exponent byte for factor-of-two steps, and the sign bit is always the leftmost hex digit\'s top bit - $\\text{0x}7$-leading words are positive, $\\text{0xF}$-leading negative. Sixteen hex digits of a double, eight of a single: count them first, because width tells you which format you are reading before any field does.' },
  { kind: 'example', title: 'Illustration 5. Place $\\text{0x3F800000}$ and $\\text{0x3FC00000}$ on the ladder and explain the difference in one field.', steps: [
    'Take the two words: both have sign 0 and exponent field $(01111111)_2 = 127$ - the same exponent, $e = 0$.',
    'Now, the fraction: $\\text{0x3F800000}$ carries all zeros; $\\text{0x3FC00000}$ carries $(10000000000000000000000)_2 = 0.5$.',
    'So, the values are $1.0$ and $1 + 0.5 = 1.5$ - the difference is entirely inside the fraction field, one set bit.',
    'Check the hex arithmetic: $\\text{0x3FC00000} - \\text{0x3F800000} = \\text{0x00400000} = 2^{22}$ - the top fraction bit\'s place weight.',
    'Hence same exponent, one fraction bit, and the hex delta $2^{22}$ - the anchor ladder reads field deltas, not decimal guesses.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The hex-delta reflex', text: 'Exams and debug sessions both reward the delta reflex: subtract two hex float words and interpret the difference as a field weight ($2^{23}$-scale for fraction bits, $2^{23}\\!-\\!2^{0}$-scale jumps for exponent steps). The reflex turns "what changed?" from a bit-by-bit slog into one subtraction.' },
  { kind: 'heading', text: 'Double Precision Hands On: the Same Craft, 53 Bits Wide' },
  { kind: 'para', text: 'Everything the lesson drilled on singles repeats on doubles with three constants changed: 11 exponent bits, bias 1023, 52 fraction bits (53 significant). The anchor ladder grows one rung: $1.0 = \\text{0x3FF0000000000000}$ - exponent field $1023 = (01111111111)_2$, fraction zero - and $1.5 = \\text{0x3FF8000000000000}$ by the same one-fraction-bit move the single ladder taught. The 0.1 witness above already carries its double hexes; the exercises extend the two single witnesses into doubles: $0.15625 = 1.01_2 \\times 2^{-3}$ packs exponent field $1020 = (01111111100)_2$ with the same fraction $01000\\ldots$, and $-110.75$ keeps fraction $10111011\\ldots$ under exponent field $1029 = (10000000101)_2$. Same normalization craft, wider fields, and the honest check is the same: unpack, recompute, repack.' },
  { kind: 'example', title: 'Illustration 6. Encode $0.15625$ as a double and compare the packing with the single.', steps: [
    'Take the normalization (unchanged): $0.15625 = 1.01_2 \\times 2^{-3}$ - the significand does not care about the format.',
    'Now, the exponent field: $-3 + 1023 = 1020 = (01111111100)_2$ - eleven bits wide.',
    'So, the fraction: $01000000000000000000000000000000000000000000000000000$ - 52 bits, the same leading $010$ as the single.',
    'Check the packing: $0\\,01111111100\\,010000\\ldots$ = $\\text{0x3FC4000000000000}$.',
    'Hence the double witness $\\text{0x3FC4000000000000}$ beside the single $\\text{0x3E200000}$ - the exponent field moved from 8 to 11 bits and the fraction from 23 to 52, the significand untouched.',
  ] },
  { kind: 'formula', name: 'The double field map', latex: '(-1)^s \\times 1.f \\times 2^{e-1023}, \quad s \in \{0,1\},\ e \in [1,2046],\ f \in [0, 2^{52})', note: 'bias 1023; the same reserved-edge rules as the single (field 0 subnormal, field 2047 infinity/NaN)' },
  { kind: 'heading', text: 'Rounding to Nearest, Ties to Even: the Fifth Operation' },
  { kind: 'para', text: 'Every step the format takes - storing an infinite binary expansion into a finite fraction - is a rounding, and IEEE 754 defines the rule precisely enough to call rounding the format\'s fifth arithmetic operation. The default rule is **round to nearest, ties to even**: pick the representable neighbour closest to the true value, and on an exact tie (the true value sits exactly between two neighbours) take the one whose last fraction bit is 0. The tie rule\'s point is statistics: always-up rounding drifts a long sum upward; ties-to-even drifts nowhere in expectation. The seat\'s ceiling illustration met the rule once already - $16{,}777{,}217$ sits exactly between $2^{24}$ and $2^{24}+2$, both one away, and the tie went to the even significand $2^{24}$.' },
  { kind: 'para', text: 'Two worked witnesses make the rule concrete, both pinned. First, the epsilon drill: $1 + 2^{-24}$ sits exactly halfway between $1.0$ and $1 + 2^{-23}$; the tie breaks to $1.0$ (last bit 0), so $\\text{1.0} + \\varepsilon/2$ stores as $1.0$ - the exercise below walks it. Second, a non-tie: $1 + 3\\times 2^{-24}$ sits three-quarters of the way toward $1 + 2^{-23}$, closer to that neighbour than to $1.0$, so it rounds UP to $1 + 2^{-23}$ - no tie, no evenness invoked. The distinction between the two cases is exactly the distinction exam questions probe: does the value land on the midpoint (invoke the tie rule) or strictly inside one half (nearest wins outright)?' },
  { kind: 'callout', tone: 'definition', title: 'Definition - round to nearest, ties to even', text: 'For a real value $x$ with nearest representable neighbours $a$ and $b$ ($a \\le x \\le b$): if $x - a < b - x$ store $a$; if $x - a > b - x$ store $b$; if $x - a = b - x$ store whichever of $a, b$ has an even last bit. IEEE 754-2019 names this the default rounding direction; directed modes (toward zero, toward $\\pm\\infty$) exist for interval arithmetic but the machine\'s everyday arithmetic is nearest-even.' },
  { kind: 'example', title: 'Illustration 7. Classify four values by the rounding they invoke, on singles near 1.0.', steps: [
    'Take $1 + 2^{-24}$: exactly the midpoint between $1.0$ and $1 + 2^{-23}$ - a tie; last bits are $0$ vs $1$, so store $1.0$ (even).',
    'Now, $1 + 3\\times 2^{-24}$: three-quarters toward the upper neighbour - nearest wins outright, store $1 + 2^{-23}$; no tie rule invoked.',
    'So, $1 + 2^{-25}$: a quarter toward the upper neighbour - nearest wins, store $1.0$.',
    'Check the sum-of-cases: two values stored $1.0$, one stored $1 + 2^{-23}$ - and the $2^{-24}$ case is the only tie, the only place evenness mattered.',
    'Hence classify first (tie or not), then apply the rule - the classification is the whole skill, and it is one subtraction.',
  ] },
]
