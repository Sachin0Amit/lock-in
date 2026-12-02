import type { Block } from '../../../src/data/library/types'

// part-dld14-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.4 'Floating-Point: the
// Fraction and the Exponent'.

function cf14ExEncodeSvg(): string {
  const W = 620, H = 150
  const groups: [string, string, string, string][] = [
    ['s', '0', '#2563eb', 'sign'],
    ['e (8 bits)', '01111111', '#7c3aed', '127 = 2^7 + 0 -> value 1.0 = 1.f x 2^0'],
    ['f (23 bits)', '00000000000000000000000', '#059669', 'all zero: fraction = 1.0 exactly'],
  ]
  const y0 = 30, rh = 36
  const rows = groups.map(([label, bits, color, note], i) => {
    const y = y0 + i * rh
    const cells = bits.split('').map((b, j) =>
      `<rect x="${110 + j * 19}" y="${y}" width="16" height="24" rx="2" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${118 + j * 19}" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="100" y="${y + 17}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      `<text x="${110 + bits.length * 19 + 10}" y="${y + 17}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${note}</text>`
  }).join('')
  const hexline = `<text x="110" y="${y0 + 3 * rh + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">packed: 0x3F800000 = 1.0 exactly</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The encoding of 1.0: sign 0, exponent 01111111, fraction all zeros, hex 3F800000">` + rows + hexline + `</svg>`
}

function cf14ExEpsilonSvg(): string {
  const W = 620, H = 160
  const y = 80
  const axis = `<line x1="80" y1="${y}" x2="540" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  const x1 = 120, x2 = 420, x3 = 480
  const mark = (x: number, label: string, color: string, dy = 0) =>
    `<line x1="${x}" y1="${y - 10 + dy}" x2="${x}" y2="${y + 10 + dy}" stroke="${color}" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 26 + dy}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${label}</text>`
  const gap = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#d97706" stroke-width="3" stroke-opacity="0.45"/>` +
    `<text x="${(x1 + x2) / 2}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">one ulp = 2^-23 = 1.1920929e-07 (near 1.0)</text>`
  const lost = `<circle cx="${x3}" cy="${y}" r="5" fill="#94a3b8"/>` +
    `<text x="${x3}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">1.0 + eps/2 -> rounds to 1.0</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Machine epsilon near 1.0: 1.0 plus one epsilon is representable, 1.0 plus half epsilon rounds back to 1.0">` +
    axis + mark(x1, '1.0', '#059669') + mark(x2, '1.0 + eps', '#2563eb') + gap + lost + `</svg>`
}

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Integers in Floats: the Exactness Ceilings' },
  { kind: 'para', text: 'The fraction\'s 24 significant bits price one more ceiling, and it is the one that surprises working programmers: a single can represent *every integer* up to $2^{24} = 16{,}777{,}216$ - and not the one after. The integer $16{,}777{,}217$ needs 25 significant bits; the nearest singles are $2^{24}$ below and $2^{24} + 2$ above, so the stored value rounds down to $16{,}777{,}216$ and the +1 vanishes. Double precision, with 53 significant bits, carries every integer exactly up to $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ - a ceiling so high that most code never meets it, and JavaScript\'s numbers (which are doubles) live under it, which is why $2^{53} + 1$ is famously not what it claims to be there.' },
  { kind: 'example', title: 'Illustration 5. Test the single-precision ceiling at the boundary.', steps: [
    'Take $2^{24} = 16{,}777{,}216$: its binary is a 1 followed by 24 zeros - 25 bits total, but as a significand it is $1.0 \\times 2^{24}$: exactly 1 significant bit plus 23 zeros. Representable exactly.',
    'Now, $16{,}777{,}217 = 2^{24} + 1$: as a significand it is $1.000000000000000000000001_2 \\times 2^{24}$ - 25 significant bits, one more than the format holds.',
    'So, the format rounds to nearest: the candidates are $2^{24}$ (distance 1) and $2^{24} + 2$ (distance 1) - a tie - and the tie breaks to even, storing $16{,}777{,}216$.',
    'Check: the float32 readback of 16777217 is 16,777,216 - the +1 never made it.',
    'Hence the single-precision integer ceiling is $2^{24} = 16{,}777{,}216$ (inclusive) and the double ceiling $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ - both are exactness ceilings, not magnitude ceilings.',
  ] },
  { kind: 'para', text: 'Distinguish the two ceilings carefully, because they are different questions. The *magnitude* ceiling (largest value) is about the exponent field: $3.4 \\times 10^{38}$ single. The *exactness* ceiling is about the fraction width: $2^{24}$ single. A counter can happily hold $10^{20}$ in a float and still be wrong by thousands at that magnitude, because the ulp at $10^{20}$ is $2^{67 - 23}$ - huge. The rule: floats are for measurements, integers are for counting, and the crossover between them is exactly $2^{24}$ (single) and $2^{53}$ (double).' },

  { kind: 'heading', text: 'The Doorstep' },
  { kind: 'para', text: 'This lesson ends where the shelf\'s next books begin. **Computer Organization and Architecture** grows today\'s format into silicon: the floating-point unit\'s adder pipelines, the guard and rounding machinery inside real ALUs, and the x87/SSE vector units that execute millions of these encodings per second. **Operating Systems** and the languages books treat the encodings as the ABI\'s currency. **Cryptography**, as noted, refuses floats entirely - its arithmetic is exact modular integers, because a format that rounds is a format that leaks. And the *GATE* syllabus\'s Digital Logic section expects exactly what this lesson drilled: bias arithmetic, normalization, epsilon, and the ceilings. The chapter\'s remaining seats - error detection and correction, binary codes and registers, and the circuits that carry the signals - will keep using today\'s vocabulary: fields, weights, and honest margins.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s floating-point questions are almost always one of four: encode a decimal (bias arithmetic), decode a hex word (read fields), compute the largest/smallest value, or state what $\\epsilon$ means. Every one is answerable from this lesson\'s pinned tables in under a minute - practice the two witnesses until the field extraction is reflex.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The IEEE 754 single splits its 32 bits as:', options: ['1 sign / 7 exponent / 24 fraction', '1 sign / 8 exponent / 23 fraction', '2 sign / 8 exponent / 22 fraction', '1 sign / 12 exponent / 19 fraction'], answer: 1, explain: 'The format spends 1 bit on sign, 8 on the biased exponent (127), and 23 on the fraction - 24 significant bits counting the implicit leading 1. (a) miscounts the bias space (7 bits would only reach 127 unsigned with no room); (c) invents a 2-bit sign; (d) is a made-up split with no bias that works.' },
    { q: 'The exponent field stores $e + 127$. What exponent field does the value $0.15625 = 1.01_2 \\times 2^{-3}$ carry?', options: ['124 = 0x7C', '125 = 0x7D', '130 = 0x82', '127'], answer: 0, explain: 'The exponent is -3, so the field is -3 + 127 = 124 = 01111100 - exactly the pinned bits of 0x3E200000. (b) is the off-by-one slip; (c) adds instead of subtracting; (d) forgets the bias entirely.' },
    { q: 'Bit-exact, what does $0.1 + 0.2$ store as a double, and how does it compare with $0.3$?', options: ['the same bits as 0.3', '0x3FD3333333333334 - one ulp above 0.3\'s 0x3FD3333333333333', '0x3FD3333333333332 - one ulp below', 'it is NaN'], answer: 1, explain: 'The rounded sum lands at 0x3FD3333333333334; the double nearest 0.3 is 0x3FD3333333333333 - adjacent doubles, hence the printed 0.30000000000000004. (a) is the equality myth; (c) gets the direction wrong; (d) - nothing here is not-a-number; the residue is about 5.55e-17.' },
    { q: 'Machine epsilon for single precision is:', options: ['2^-24, about 5.96e-08', '2^-23, about 1.1920929e-07', '2^-52, about 2.22e-16', 'the smallest subnormal 2^-149'], answer: 1, explain: 'Epsilon is the step from 1.0 to the next representable single: one unit in the last place of the 24-bit significand = 2^-23 (the implicit 1 contributes no step). (a) miscounts the implicit bit; (c) is the double epsilon; (d) is the minimum value, a different edge entirely.' },
    { q: 'Why does a single store 16,777,217 as 16,777,216?', options: ['the value is too large for the exponent field', 'the value needs 25 significant bits but the fraction prices only 24', 'the sign bit overflows', '16,777,217 is prime, so floats round primes'], answer: 1, explain: '2^24 + 1 needs 25 significant bits; with only 24, the candidates 2^24 and 2^24+2 tie in distance and round-to-even stores 2^24 = 16,777,216. (a) confuses the exactness ceiling with the magnitude ceiling - the exponent field is fine here; (c) is nonsense; (d) - primality has nothing to do with rounding.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Encode $1.0$ as an IEEE 754 single, field by field, and give the hex.', solution: [
        'Take the normalization: $1.0 = 1.0_2 \\times 2^0$ - significand exactly 1, exponent 0.',
        'So, the sign is 0; the exponent field is $0 + 127 = 127 = (01111111)_2$.',
        'Now, the fraction: $1.0 - 1 = 0$, so all 23 fraction bits are 0.',
        'Check the packing: $0\\,01111111\\,00000000000000000000000$ = nibbles $0011\\,1111\\,1000\\ldots$ = 0x3F800000.',
        'Hence $1.0 = \\text{0x3F800000}$ - the anchor every hex readout of floats is measured against.',
      ], answer: '0x3F800000', figures: [{ caption: 'Field by field: 1.0 packs sign 0, exponent 01111111, fraction zeros into 0x3F800000.', svg: cf14ExEncodeSvg() }] },
      { q: 'Decode the single $\\text{0xBFC00000}$ field by field.', solution: [
        'Take the bits: $\\text{0xBFC00000} = (1011\\,1111\\,1100\\,0000\\,0000\\,0000\\,0000\\,0000)_2$ - sign 1, exponent field $(01111111)_2 = 127$, fraction $(10000000000000000000000)_2 = 0.5$.',
        'So, the exponent value is $127 - 127 = 0$, and the significand is $1 + 0.5 = 1.5$.',
        'Now, assemble: $(-1)^1 \\times 1.5 \\times 2^0 = -1.5$.',
        'Check against the pinned table: $-1.5$ is exactly the $\\text{0xBFC00000}$ witness, and $-1.0$\'s distinct pattern $\\text{0xBF800000}$ (fraction all zeros) confirms the two differ by one ulp at this magnitude - read the fraction too, never assume zeros.',
        'Hence $\\text{0xBFC00000}$ decodes to $-1.5$ - the pinned witness, field-extracted honestly.',
      ], answer: '-1.5' },
      { q: 'State the smallest positive normalized single and the smallest positive single at all, and explain the fifteen powers of two between them.', solution: [
        'Take the normal floor: exponent field 1, so value $1.0 \\times 2^{-126} = 1.1754944 \\times 10^{-38}$.',
        'Now, the subnormal territory: exponent field 0 drops the implicit 1, so the fraction $0.00000000000000000000001_2$ gives $2^{-23} \\times 2^{-126} = 2^{-149} = 1.4012985 \\times 10^{-45}$.',
        'So, the gap: $-126$ to $-149$ is 23 powers of two in the fraction, plus the significand\'s shift - fifteen rungs below the floor the normals cannot reach.',
        'Check the design intent: subnormals make underflow gradual (gradual underflow) and keep $x - y = 0$ only when $x = y$ exactly.',
        'Hence min normal $2^{-126} \\approx 1.1754944 \\times 10^{-38}$; min subnormal $2^{-149} \\approx 1.4012985 \\times 10^{-45}$ - the format fades, it does not cliff.',
      ], answer: '2^-126 then 2^-149' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute $1.0 + \\varepsilon$ and $1.0 + \\varepsilon/2$ on singles and state what each stores.', solution: [
        'Take $\\varepsilon = 2^{-23} \\approx 1.1920929 \\times 10^{-7}$: the next single after 1.0 is $1 + 2^{-23}$ - representable exactly (it IS the ulp).',
        'Now, $1.0 + \\varepsilon/2 = 1 + 2^{-24}$: needs 25 significant bits - between the singles $1.0$ and $1 + 2^{-23}$, exactly at the midpoint.',
        'So, the tie rounds to even: the neighbour $1.0$ has the even significand, so the store is $1.0$ flat.',
        'Check: $\\text{1.0} + \\text{1.0} - \\text{1.0} = 0$ in single arithmetic for $\\varepsilon/2$ - the first honest lie, met deliberately.',
        'Hence $1.0 + \\varepsilon$ stores $1 + 2^{-23}$; $1.0 + \\varepsilon/2$ stores $1.0$ - epsilon names the last step the format honestly takes.',
      ], answer: '1+eps stores; 1+eps/2 rounds to 1.0', figures: [{ caption: 'Epsilon on the number line: 1.0 plus one ulp is representable; half an ulp ties and rounds back to 1.0.', svg: cf14ExEpsilonSvg() }] },
      { q: 'Encode $-110.75$ as a single, walking every step, and give the hex.', solution: [
        'Take the integer part: $110 = (1101110)_2$ (ladder: $110 \\div 2 = 55$ r 0, $55 \\div 2 = 27$ r 1, $27 \\div 2 = 13$ r 1, $13 \\div 2 = 6$ r 1, $6 \\div 2 = 3$ r 0, $3 \\div 2 = 1$ r 1, $1 \\div 2 = 0$ r 1).',
        'Now, the fraction: $0.75 = (0.11)_2$ exactly ($0.75 \\times 2 = 1.5$ take 1; $0.5 \\times 2 = 1.0$ take 1).',
        'So, $110.75 = (1101110.11)_2$; normalize: $1.10111011_2 \\times 2^6$.',
        'Check the fields: sign 1; exponent field $6 + 127 = 133 = (10000101)_2$; fraction $10111011000000000000000$ (23 bits).',
        'Hence the packing $1\\,10000101\\,10111011000\\ldots$ = $\\text{0xC2DD8000}$ - the pinned second witness, field-extractable in reverse.',
      ], answer: '0xC2DD8000' },
      { q: 'A loop accumulates $0.1$ a thousand times in doubles and compares with $100$. What residue should it expect, and what is the honest fix?', solution: [
        'Take the seed: each stored $0.1$ errs upward by about $5.55 \\times 10^{-18}$ (the double $\\text{0x3FB999999999999A}$).',
        'So, a thousand additions carry a residue of order $1000 \\times 5.55 \\times 10^{-18} \\approx 5.55 \\times 10^{-15}$, plus one more ulp per add\'s rounding - order $10^{-14}$, not zero.',
        'Now, the comparison $\\text{sum} = 100$ fails: the honest test is $|\\text{sum} - 100| < \\tau$ with a defensible tolerance (say $10^{-12}$).',
        'Check the fix\'s root: count in integers (a thousand iterations is exact), or sum $1/10$ as a rational, or use integer minor units as the money discipline does.',
        'Hence expect a residue of order $10^{-14}$, never zero - and the fix is integer counting or a stated tolerance, never equality on floats.',
      ], answer: 'residue of order 1e-14; test against a tolerance' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-b1): enrichment appended after the quiz and
  // exercises blocks, per the part-dld11-c.ts canonical precedent. Pure
  // append — no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (seat 1.4 block, plus the seat 1.2 and seat 1.6 cross-
  // references it cites) or a one-step derivation from those pins, stated
  // in prose. No figures, no SVG, no new quiz/exercise items, no markdown.
  // -------------------------------------------------------------------------

  { kind: 'heading', text: 'The Residue Under the Microscope: 0.1 + 0.2 Digit by Digit' },
  {
    kind: 'para',
    text: 'The witness deserves a digit-by-digit reading, because every digit of its hex tells one piece of the story. Start from the seed pinned in seat 1.2: $(0.1)_{10} = (0.000110011\\ldots)_2$, period 0011, never terminating. Normalizing slides the point four places left, so the significand is $1.100110011\\ldots_2 \\times 2^{-4}$ and the repeating group turns from 0011 into 1001 — the hex digit 9, repeating forever. The stored double $\\text{0x3FB999999999999A}$ shows exactly that: its leading three hex digits $\\text{3FB}$ pack sign $0$ and exponent field $(01111111011)_2 = 1019 = 1023 + (-4)$ — the bias arithmetic read aloud, matching the four-place slide — and its fraction field is thirteen nibbles: twelve 9s and a final A. The A is the rounding made visible. Fifty-two fraction bits hold thirteen whole periods of the four-bit cycle, so the dropped tail is exactly $0.6$ of an ulp — the ulp (unit in the last place) being the spacing between adjacent representable values at a given magnitude — and $0.6$ exceeds half, so round-to-nearest adds one to the last bit: $1001 + 1 = 1010$, hex $9 + 1 = A$. The stored 0.1 errs upward, on purpose.',
  },
  {
    kind: 'para',
    text: 'Now $0.2$\'s word, $\\text{0x3FC999999999999A}$, and the pattern repeats with one field moved. The pinned seed $(0.2)_{10} = (0.001100110011\\ldots)_2$ normalizes to the same significand, $1.100110011\\ldots_2$, one octave up — one factor of two in the exponent: exponent field $1020 = 1023 + (-3)$, fraction field identical — twelve 9s and an A. Doubling a floating-point number is therefore a pure exponent-field move: $\\text{0x3FB}\\ldots$ becomes $\\text{0x3FC}\\ldots$ with the fraction untouched — the anchor ladder\'s delta reflex, exercised in the exponent field this time instead of the fraction. One consequence is worth saying plainly: the two stored witnesses differ by exactly one octave, so the stored 0.2 is bit-exactly twice the stored 0.1, and it carries exactly twice the upward error into the bargain.',
  },
  {
    kind: 'para',
    text: 'The adder does its three-step work — align the exponents, add the significands, round once — and the sum reads $\\text{0x3FD3333333333334}$: exponent field $1021 = 1023 + (-2)$, one octave above its taller operand, and a fraction field of thirteen nibbles that are almost all 3s. Those 3s are the pinned seed sprouting again: $0.3 = 1.0011001100\\ldots_2 \\times 2^{-2}$, and $0011_2$ is the hex digit 3 repeating. The decisive detail hides in the exact arithmetic. The exact sum of the two stored doubles is not near the middle of the two neighbouring doubles — it is exactly the middle: precisely halfway between $\\text{0x3FD3333333333333}$ and $\\text{0x3FD3333333333334}$, half an ulp from each. Illustration 7\'s taxonomy names this case a tie, and the tie rule breaks it to the even last bit: $\\ldots 0011$ ends in $1$ (odd), $\\ldots 0100$ ends in $0$ (even), so the sum stores $\\ldots 34$. Meanwhile $0.3$ itself, rounded from an infinite expansion whose dropped tail is only $0.2$ of an ulp — below half, nearest wins outright — truncates to $\\ldots 33$. Two roundings, opposite fates, one nibble apart.',
  },
  {
    kind: 'para',
    text: 'The pinned residue now reads honestly. The pin says $0.1 + 0.2 - 0.3 = 0.00000000000000006$, and the ulp vocabulary says what that string is: at $0.3$\'s magnitude the double\'s spacing between adjacent values is $2^{-2} \\times 2^{-52} = 2^{-54} \\approx 5.55 \\times 10^{-17}$, and printed to one significant digit that is $0.00000000000000006$. The residue is one ulp exactly — the distance the tie rule stepped the sum away from the double nearest $0.3$. Nothing was lost in the addition and nothing is broken in the arithmetic: the exact sum of two finite stored values landed on a midpoint, an evenness rule chose a side, and the printed residue is that choice wearing decimal clothes.',
  },
  {
    kind: 'para',
    text: 'This is seat 1.2\'s check-back honesty, upgraded to a currency. The conversion ladder there came with checks attached: the pinned reading $(0.4)_{10} = (0.011001100110)_2$ repeating was accepted only because the remainder after twelve places came back $2/5$, proving the pattern instead of trusting it. The ulp makes that discipline quantitative. Round-to-nearest bounds every stored value\'s error at half an ulp, so the question "how wrong can this be?" always has an answer in ulps at any magnitude — at $0.3$\'s octave, half of $2^{-54}$. Accumulation is where the answers start to matter: a thousand stored 0.1s summed in doubles carry a residue of order $10^{-14}$, never zero, which is why the honest comparison tests the difference against a stated tolerance rather than testing for equality. Seat 1.2 priced honesty in remainders; this seat prices it in ulps — the same habit, a finer ruler.',
  },
  {
    kind: 'example',
    title: 'Illustration 8. Prove the 0.1 + 0.2 sum is a perfect tie, then let evenness break it.',
    steps: [
      'Take the two stored words bit-exact: $\\text{0x3FB999999999999A}$ with exponent field $1019 = 1023 + (-4)$, and $\\text{0x3FC999999999999A}$ with field $1020 = 1023 + (-3)$ — the second is the first doubled: same fraction, one octave up.',
      'Now, the exact sum: adding the significands at the common octave $E = -2$ (field 1021) produces a value needing one bit more than the fraction holds, and the excess is exactly half an ulp — the sum sits precisely midway between $\\text{0x3FD3333333333333}$ and $\\text{0x3FD3333333333334}$.',
      'So, classify with Illustration 7\'s reflex: a perfect tie, neither neighbour nearer — the tie rule must decide.',
      'Check the last bits: $\\text{0x3FD3333333333333}$ ends $\\ldots 0011$ (odd); $\\text{0x3FD3333333333334}$ ends $\\ldots 0100$ (even); ties-to-even stores $\\text{0x3FD3333333333334}$ — the pinned sum word.',
      'Hence the residue: $\\ldots 34$ minus $\\ldots 33$ is one ulp, $2^{-54} \\approx 5.55 \\times 10^{-17}$ at this octave, and the pinned $0.1 + 0.2 - 0.3 = 0.00000000000000006$ is that ulp printed in decimal — the most famous float in computing is the tie case wearing hex.',
    ],
    answer: 'the exact sum is the exact midpoint; ties-to-even stores 0x3FD3333333333334 (even last bit), one ulp above 0x3FD3333333333333',
  },

  { kind: 'heading', text: 'The Granularity Ruler, the Ceilings, and the Graceful Floor' },
  {
    kind: 'para',
    text: 'Machine epsilon earns its keep as a granularity ruler once it is read at every scale, not only at $1.0$. The pinned values — $\\varepsilon_{\\text{single}} = 2^{-23} \\approx 1.1920929 \\times 10^{-7}$ and $\\varepsilon_{\\text{double}} = 2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$ — are the tick spacings — the ulp — at magnitude $1.0$, and the exponent field stretches or shrinks the ruler octave by octave: at a magnitude in $[2^{E}, 2^{E+1})$ the double\'s tick is $2^{E} \\times 2^{-52}$. At $0.3$\'s octave, $E = -2$, that is $2^{-54}$ — the residue\'s own size, recovered from the ruler in one step. At each doubling of magnitude the absolute tick doubles too. What stays constant is the relative step — roughly $2^{-52}$ of wherever you are — and that constancy is precisely what epsilon prices: about sixteen honest relative digits for a double, about seven for a single, everywhere on the range.',
  },
  {
    kind: 'para',
    text: 'Run the ruler upward and it collides with the integers — the exactness ceiling mechanism in one sentence. The tick exceeds $1$ exactly when the octave reaches the significand width: a single at $E = 24$ ticks by $2^{24} \\times 2^{-23} = 2$, a double at $E = 53$ ticks by $2^{53} \\times 2^{-52} = 2$. Below those octaves every integer lands on the grid; above them, consecutive integers need more precision than the fraction holds. Hence the pinned facts: the single represents every integer up to $2^{24} = 16{,}777{,}216$ and stores $16{,}777{,}217$ as $16{,}777{,}216$; the double represents every integer up to $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ — and $2^{53}$ itself is $1.0 \\times 2^{53}$, one significant bit with a zero fraction — while $2^{53} + 1$ is the first integer it cannot hold. The seat\'s witnesses never met these cliffs: $-110.75$ needed only eight fraction bits by its pinned normalization, and its integer part sits far below $2^{24}$ — inside every ceiling at once, which is why both witnesses encode exactly.',
  },
  {
    kind: 'para',
    text: 'Run the ruler downward and it meets the other edge: the exponent field cannot go below its reserved $0$, so the tick cannot shrink forever. There the format drops the implicit leading 1 and lets the fraction itself be the significand — the subnormals of the edges section — trading precision for reach. The pinned floor values: smallest normal $2^{-126} = 1.1754944 \\times 10^{-38}$, smallest subnormal $2^{-149} = 1.4012985 \\times 10^{-45}$, and one step connects them: $2^{-149} = 2^{-126} \\times 2^{-23}$, the normal floor scaled by the fraction\'s own width. At the floor the ruler stops: adjacent subnormals differ by exactly $2^{-149}$, the finest division the format can ever take. That is the graceful floor — the format fades toward zero, its steps shrinking until the floor freezes them, instead of cliff-dropping from the normal range to nothing, and equality keeps its meaning: two values differ by zero only when they are identical.',
  },
  {
    kind: 'para',
    text: 'The bias arithmetic deserves one final read-aloud across every pinned exponent the seat carries, because seven read-alouds make the reflex permanent. Singles first: $1.0$ stores field $127 = 127 + 0$ (bits $001111111\\ldots$, hex $\\text{0x3F800000}$); $0.15625$ stores $124 = 127 + (-3)$, the pinned $\\text{0x7C}$; $-110.75$ stores $133 = 127 + 6$. The decode drill runs it backwards: $\\text{0x3E100000}$ opens with field $(01111100)_2 = 124$, so $E = -3$, and its fraction $001$ rebuilds $1.125 \\times 2^{-3} = 0.140625$ — the pinned decode, rebuilt from fields. Doubles repeat the craft with bias 1023: the stored $0.1$ reads field $1019 = 1023 + (-4)$, the stored $0.2$ reads $1020 = 1023 + (-3)$, and both the sum and the stored $0.3$ read $1021 = 1023 + (-2)$. Field minus bias is the true exponent, seven for seven — and the field ladder $124 \\to 127 \\to 133$ climbs exactly as the true exponent climbs $-3 \\to 0 \\to 6$.',
  },
  {
    kind: 'para',
    text: 'The field layout is also a preview of a shelf this course has not reached yet, because packing unequal fields into one word is the Computer Organization book\'s native craft. Seat 1.6 will pack four ASCII bytes into one 32-bit register, spelling $\\text{CODE} = \\text{0x434F4445}$, each byte read by place value at its own width: $\\text{0x43} = 67$ (the character C), $\\text{0x4F} = 79$ (O), $\\text{0x44} = 68$ (D), $\\text{0x45} = 69$ (E) — all pinned. IEEE 754 is the same craft with unequal widths: one sign bit, eight exponent bits, twenty-three fraction bits in a single — eleven and fifty-two in a double — each field with an agreed position, weight, and reading rule, the fraction\'s places running $2^{-1}$ down to $2^{-23}$. And the packed word travels as an uninterpreted pattern: seat 1.6\'s register copy — $10110101 = 181$ moved to a second register bit for bit — is exactly how a floating-point unit hands a packed value along without decoding it. Instruction encodings on that shelf generalize the trick — opcode, register numbers, immediates, all packed fields in one word — and fields-before-values, this seat\'s reading habit, is the shelf\'s first tool.',
  },
  {
    kind: 'para',
    text: 'So the format makes three confessions in exchange for its reach, and the lesson has now audited all three. Every stored value errs by at most half an ulp — the residue proved the bound is real money, a full ulp spent by a tie rule. The ulps outgrow the integers at named ceilings, $2^{24}$ for a single and $2^{53}$ for a double, and counting past them is integer work. And the ulps freeze rather than vanish at the subnormal floor $2^{-149}$, where the format fades out gracefully. None of the three is a bug; each is the priced consequence of packing an infinite number line into thirty-two or sixty-four bits of fields. Carry the vocabulary forward — ulp, epsilon, ceiling, floor, bias — into seat 1.5\'s codes and seat 1.6\'s registers, where patterns keep their meanings only when the fields are read honestly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ruler, the ceiling, the floor',
    text: 'Collect the granularity story in one breath. Machine epsilon is the tick at $1.0$: $2^{-23} \\approx 1.1920929 \\times 10^{-7}$ for a single, $2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$ for a double — and each octave of magnitude doubles the absolute tick while the relative tick stays put. The tick outgrows the integers at $2^{24} = 16{,}777{,}216$ (single) and $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ (double) — the exactness ceilings. At the bottom the tick freezes at $2^{-149} = 1.4012985 \\times 10^{-45}$ — the graceful floor, where subnormals fade instead of cliff-dropping. In between, every stored value errs by at most half a tick, which is why $0.1 + 0.2 - 0.3 = 0.00000000000000006$ is one tick, not a mystery. The whole apparatus is a packed register — fields, widths, weights — and reading fields before values is the habit the Computer Organization shelf will spend for years.',
  },
]
