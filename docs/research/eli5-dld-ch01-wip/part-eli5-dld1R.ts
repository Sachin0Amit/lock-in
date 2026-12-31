

function cf1RConceptMapSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const p: string[] = []
  const row1 = [
    { n: '1.1', t: 'The Digital Idea', r: 'pricing' },
    { n: '1.2', t: 'Base Conversions', r: 'spelling' },
    { n: '1.3', t: 'Complements', r: 'negatives' },
    { n: '1.4', t: 'Floating-Point', r: 'fractions' },
  ]
  const row2 = [
    { n: '1.5', t: 'Parity, Hamming', r: 'protection' },
    { n: '1.6', t: 'Codes, Registers', r: 'labeling' },
    { n: '1.7', t: 'Analog/Digital', r: 'physics' },
    { n: 'ch.2', t: 'Boolean Algebra', r: 'the algebra' },
  ]
  for (let i = 0; i < 4; i++) {
    const x = 26 + i * 122, y1 = 56, y2 = 208
    const isGate = i === 3 && row2[i].n === 'ch.2'
    const stroke = isGate ? accent2 : accent
    for (const [y, box] of [[y1, row1[i]], [y2, row2[i]]] as [number, { n: string; t: string; r: string }][]) {
      p.push('<rect x="' + x + '" y="' + y + '" width="108" height="62" rx="7" fill="' + stroke + '" opacity="0.09"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="108" height="62" rx="7" fill="none" stroke="' + stroke + '" stroke-width="1.3"/>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 20) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + (isGate ? accent2 : accent) + '" text-anchor="middle" font-weight="600">' + box.n + '</text>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 37) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '" text-anchor="middle">' + box.t + '</text>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 52) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + box.r + '</text>')
    }
    if (i < 3) {
      p.push('<line x1="' + (x + 108) + '" y1="87" x2="' + (x + 122) + '" y2="87" stroke="' + accent + '" stroke-width="1.2"/>')
      p.push('<line x1="' + (x + 108) + '" y1="239" x2="' + (x + 122) + '" y2="239" stroke="' + (i === 2 ? accent2 : accent) + '" stroke-width="1.2"/>')
    }
  }
  p.push('<line x1="444" y1="118" x2="444" y2="208" stroke="' + accent + '" stroke-width="1.2"/>')
  p.push('<line x1="80" y1="118" x2="80" y2="140" stroke="' + accent + '" stroke-width="1.2"/>')
  p.push('<line x1="80" y1="140" x2="444" y2="140" stroke="' + accent + '" stroke-width="1.2" opacity="0.6"/>')
  p.push('<text x="262" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">the unit&#39;s spine, in teaching order</text>')
  p.push('<text x="26" y="302" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">Each seat feeds the next: pricing sets the stage for spelling, spelling for</text>')
  p.push('<text x="26" y="320" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">negatives, negatives for fractions &#8212; then protection, labeling and physics close</text>')
  p.push('<text x="26" y="338" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">the unit before the algebra of chapter 2.</text>')
  return '<svg viewBox="0 0 540 356" role="img" aria-label="A concept map of unit one: seven seats from the digital idea through conversions, complements, floating point, error protection, codes and electronics, gating into chapter 2 Boolean algebra">' + p.join('') + '</svg>'
}

function cf1RSkillLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const skills = [
    'Price two levels against ten: noise margins, the 2ⁿ ladder, ADC steps',
    'Convert across bases 2, 8, 10, 16 — and verify by the check-back',
    'Subtract by adding r’s complements; read signed bytes honestly',
    'Encode and decode IEEE 754 singles by hand, bias included',
    'Compute parity and Hamming distances; decode by the syndrome',
    'Speak BCD, excess-3 and Gray; apply the +6 correction law',
    'Pack characters into registers; explain what a transfer does',
    'Read a datasheet: margins, fan-out, delays, the counter wrap',
  ]
  const p: string[] = []
  for (let i = 0; i < 8; i++) {
    const y = 46 + i * 38
    p.push('<circle cx="40" cy="' + y + '" r="14" fill="' + accent + '" opacity="0.12"/>')
    p.push('<circle cx="40" cy="' + y + '" r="14" fill="none" stroke="' + accent + '" stroke-width="1.2"/>')
    p.push('<text x="40" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" text-anchor="middle" font-weight="600">' + (i + 1) + '</text>')
    p.push('<text x="66" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">' + skills[i] + '</text>')
    if (i < 7) p.push('<line x1="40" y1="' + (y + 15) + '" x2="40" y2="' + (y + 23) + '" stroke="' + muted + '" stroke-width="1" stroke-dasharray="2 3"/>')
  }
  p.push('<text x="40" y="24" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">Eight skills for chapter 2 &#8212; each rung is exercised in the self-test below</text>')
  return '<svg viewBox="0 0 540 350" role="img" aria-label="The unit one skill ladder: eight flagship skills from pricing two levels through reading a logic family datasheet">' + p.join('') + '</svg>'
}

function cf1RConvertSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const ladder = [
    [725, 362, 1], [362, 181, 0], [181, 90, 1], [90, 45, 0], [45, 22, 1],
    [22, 11, 0], [11, 5, 1], [5, 2, 1], [2, 1, 0], [1, 0, 1],
  ]
  const p: string[] = []
  p.push('<text x="30" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">The division ladder: 725 to binary, read the remainders upward</text>')
  p.push('<text x="60" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">n</text>')
  p.push('<text x="170" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">n div 2</text>')
  p.push('<text x="300" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">bit</text>')
  for (let i = 0; i < 10; i++) {
    const y = 86 + i * 22
    if (i % 2 === 0) p.push('<rect x="40" y="' + (y - 14) + '" width="330" height="20" fill="' + accent + '" opacity="0.07"/>')
    p.push('<text x="60" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">' + ladder[i][0] + '</text>')
    p.push('<text x="170" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">' + ladder[i][1] + '</text>')
    p.push('<text x="300" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" font-weight="600">' + ladder[i][2] + '</text>')
  }
  p.push('<text x="30" y="326" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">The ladder stops when the quotient reaches 0 &#8212; ten divisions for 725.</text>')
  p.push('<text x="30" y="346" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + success + '" font-weight="600">read upward: 1011010101 &#8212; the pinned conversion, verified</text>')
  return '<svg viewBox="0 0 480 370" role="img" aria-label="The division-by-two ladder converting 725 to binary 1011010101 with all ten divisions shown">' + p.join('') + '</svg>'
}

function cf1RHammingSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const word = ['1', '1', '1', '1', '0', '0', '1']
  const roles = ['p1', 'p2', 'd3', 'p4', 'd5', 'd6', 'd7']
  for (let i = 0; i < 7; i++) {
    const x = 40 + i * 54
    const isFlipped = i === 2
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="' + (isFlipped ? danger : accent) + '" opacity="' + (isFlipped ? 0.16 : 0.10) + '"/>')
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="none" stroke="' + (isFlipped ? danger : accent) + '" stroke-width="' + (isFlipped ? 1.8 : 1.2) + '"/>')
    p.push('<text x="' + (x + 22) + '" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + word[i] + '</text>')
    p.push('<text x="' + (x + 22) + '" y="44" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + (i + 1) + ' &#183; ' + roles[i] + '</text>')
  }
  p.push('<text x="24" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">Received 1111001 &#8212; parity votes, with the cover sets from seat 1.5:</text>')
  const votes = [
    { y: 158, s: 's1 = xor of positions 1, 3, 5, 7 = 1, 1, 0, 1', v: '1' },
    { y: 184, s: 's2 = xor of positions 2, 3, 6, 7 = 1, 1, 0, 1', v: '1' },
    { y: 210, s: 's4 = xor of positions 4, 5, 6, 7 = 1, 0, 0, 1', v: '0' },
  ]
  for (const vote of votes) {
    p.push('<text x="40" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + vote.s + '</text>')
    p.push('<text x="440" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + accent + '" text-anchor="end" font-weight="600">' + vote.v + '</text>')
  }
  p.push('<line x1="24" y1="232" x2="470" y2="232" stroke="' + muted + '" stroke-width="0.6"/>')
  p.push('<text x="24" y="256" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">syndrome = s4 s2 s1 = 011 = 3 &#8212; position 3 is guilty, exactly as the pins promise</text>')
  p.push('<text x="24" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">flip position 3: 1111001 &#8594; 1101001</text>')
  p.push('<text x="24" y="306" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">codeword restored &#8212; data positions 3, 5, 6, 7 read 0001</text>')
  return '<svg viewBox="0 0 494 330" role="img" aria-label="A syndrome walk on received word 1111001: the three parity votes read 1 1 0, the syndrome is position 3, flipping it restores codeword 1101001 with data 0001">' + p.join('') + '</svg>'
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'What Unit 1 Built' },
  { kind: 'para', text: 'Seven seats, one argument. This lesson is tidy-up time. We walk back through the unit and show a grown-up what we learned today. Seat 1.1 opened with the founding trade: two distinguishable levels price better than ten, because spacing beats noise. Think of a light switch. It has only on and off, so nothing crowds together. Ten levels would squeeze like ten toys on one shelf. The margin arithmetic put a factor of about 13,000 between the misread probabilities. Seat 1.2 taught the spelling rules that make the levels usable: division ladders, multiplication ladders, and the octal/hex grouping craft that compresses binary without lying about it. Seat 1.3 signed the numbers. Complements turned subtraction into addition. And the two\u2019s-complement byte earned its asymmetric range from TMin $-128$ to TMax $127$. Seat 1.4 fractured the integers into fractions and put the IEEE 754 fields on the table, bias and all.' },
  { kind: 'para', text: 'The last three seats turned representation into infrastructure. That big word means the parts that carry ideas around. Seat 1.5 built the protection layer. Parity is a one-bit sentinel — a watchman who raises one finger when something is wrong. Hamming distance is geometry: how far apart two words sit. And the (7,4) code has a syndrome that *names* the guilty bit. Seat 1.6 taught labeling: BCD\u2019s ten legal cells and six orphans, the +6 correction law, excess-3\u2019s wire-trick complement, the Gray wheel\u2019s one-bit promise, ASCII and UTF-8, and the register that holds it all. Seat 1.7 grounded the abstractions in silicon: datasheet voltages, noise margins, the six truth tables, clock periods, gate-chain delays, fan-out and the million-to-one power gap that crowned CMOS. The map below is the unit in one frame. Keep it within reach as you audit yourself.' },
  { kind: 'figure', caption: 'A map of Unit 1: seven seats in teaching order. Each seat feeds the next, and the last gates into chapter 2\u2019s Boolean algebra.', svg: cf1RConceptMapSvg() },
  { kind: 'para', text: 'The order is not decoration — each seat borrows from its predecessors. The Hamming codewords of 1.5 are XOR sums. That is the very operation 1.3 used for complements, and 1.6 will use it again for Gray conversion. The IEEE 754 fields of 1.4 are a register layout — the exact object 1.6 formalizes. The ADC step of 1.7, 19.531 mV for the 8-bit converter, is seat 1.1\u2019s census arithmetic wearing a datasheet. So when you review, review the *connections*. The exam asks for skills. But understanding lives in the seams.' },
  { kind: 'heading', text: 'The Number Ladder, Recalled' },
  { kind: 'para', text: 'Start the audit where the unit started: spelling. The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (\\text{B}7)_{16}$ still carries the whole craft in one line. How? A division ladder walks down to binary. Grouping in threes climbs up to octal. Regrouping in fours reaches hex. And the check-back re-multiplies to 183 at every stage — proof the spelling is true. The companion witness $(\\text{F2E9})_{16} = 62{,}185$ exercises positional reading in base 16. And the fraction $(0.4)_{10}$, with its repeating $(0.01100110\\ldots)_2$, reminds you that not every decimal lands cleanly. That seed sprouted into seat 1.4\u2019s rounding behavior.' },
  { kind: 'para', text: 'The ladder\u2019s rules bear restating, because they are the two most-used skills in the shelf. The integer ladder divides by the target base and reads remainders upward. It stops when the quotient reaches zero. The fraction ladder multiplies by the base and reads integer parts downward. It stops at exactness, or at a repeating cycle. Octal and hex are not conversions at all but regroupings — 3 bits and 4 bits respectively. That is why $(1101001011110101)_2$ becomes $(151365)_8$ and $(\\text{D2F5})_{16}$ without passing through decimal at all.' },
  { kind: 'para', text: 'One conversion from this unit deserves the title of craft exam: Gray-to-binary, because it is a *loop* rather than a ladder. Here is the game. The Gray word 10110100 decodes by carrying each recovered binary bit into the next XOR. Copy the top bit. Then walk down, xoring as you go. The walk lands on binary 11011000, which is $128 + 64 + 16 + 8 = 216$. And the reverse direction returns 10110100. The census checked all sixteen 4-bit values round-trip clean. The exam skill is doing one 8-bit walk by hand without losing your place.' },
  { kind: 'example',
    title: 'Illustration 1. The division ladder again: 725 to binary, then verify',
    steps: [
      'Take 725 and divide by 2 repeatedly, keeping each remainder: 725 → 362 r 1, 362 → 181 r 0, 181 → 90 r 1, 90 → 45 r 0.',
      'Now, keep going: 45 → 22 r 1, 22 → 11 r 0, 11 → 5 r 1, 5 → 2 r 1, 2 → 1 r 0, 1 → 0 r 1. The quotient reached 0, so the ladder stops.',
      'So, read the remainders upward: 1 0 1 1 0 1 0 1 0 1. That gives $(1011010101)_2$ — ten bits, the pinned spelling.',
      'Now, verify by the check-back: $512 + 128 + 64 + 16 + 4 + 1 = 725$. Every weight with a 1 under it sums back to the original.',
      'Hence the craft holds: $(725)_{10} = (1011010101)_2$, and the grouping $(1011010101)_2 \\to$ $(1325)_8$ and $(2\\text{D}5)_{16}$ follows by threes and fours.',
    ],
    answer: '725 divides down through ten halvings to $(1011010101)_2$. The check-back sum 512+128+64+16+4+1 returns 725.' },
]


// part-dld1R-b.ts — CS RUN 17 swarm, seat 1.R 'Unit 1 Completion Review', chunk b.
// MIDDLE THIRD: sections 3-5 — 'Signed Words, Recalled', 'The Floating-Point
// Witness, Recalled', 'Codes and Protection, Recalled'. Every number below is
// pinned in pins-dld1.txt or derived from it in one step; no quiz, no exercises.
// The figure builder cf1RSkillLadderSvg() is defined in part-dld1R-a.ts and is
// referenced by name only — it is NOT redefined here.

export const blocks1Rb: Block[] = [
  /* --------------------------------------------------------------- */
  /* Section 3 — Signed Words, Recalled                              */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'Signed Words, Recalled' },
  { kind: 'para', text: 'Seat 1.3 asked one byte-sized question. How should a machine spell a negative number? It answered three times over. **Sign-magnitude** spends the top bit on the sign alone and stores the magnitude in the remaining seven. **One\u2019s complement** negates by inverting every bit. **Two\u2019s complement** negates by inverting every bit and then adding one. On the positives the encodings are indistinguishable: $+6$ reads $(00000110)_2$ in all three. That is exactly why the review drills the negatives — the territory where the three spellings part ways. The pinned negative witness is $-6$: sign-magnitude $(10000110)_2$, one\u2019s complement $(11111001)_2$, two\u2019s complement $(11111010)_2$ — the byte 0xFA.' },
  { kind: 'table', caption: 'The three spellings of the byte, recalled. Positives agree. Negatives split three ways. The extreme exists in exactly one encoding.', head: ['value', 'sign-magnitude', 'one\'s complement', 'two\'s complement'], rows: [
    ['+6', '00000110', '00000110', '00000110'],
    ['-6', '10000110', '11111001', '11111010 = 0xFA'],
    ['-128', 'n/a (|N| > 127)', 'n/a (range -127..127)', '10000000 = 0x80'],
  ] },
  { kind: 'para', text: 'The asymmetric extreme is the deepest of the seat\u2019s findings. In an 8-bit byte the two\u2019s-complement census runs 256 patterns, holding $-128$ to $+127$ signed and 0 to 255 unsigned — TMin $-128$, TMax $+127$, UMax 255. Now ask each encoding to store $-128$. Only one survives. Sign-magnitude has no answer, because the magnitude 128 does not fit in seven bits. One\u2019s complement has no answer either, because its range stops at $-127$. Two\u2019s complement stores it flat as $(10000000)_2$ = 0x80 — the byte whose only set bit carries the sign weight $-2^7 = -128$. One more negative than positive. That asymmetry is inherited by every later seat, floating point included.' },
  { kind: 'callout', tone: 'exam', title: 'The overflow signature, in one little addition', text: 'Add inside the 8-bit byte and watch the signs. 64 + 64 is 0x40 + 0x40 = 0x80, which the signed reader decodes as $-128$. Positive plus positive produced negative — that is the overflow signature. The mirror case confirms it: $-128 + -128$ truncates to 0x00. Negative plus negative produced zero. The exam rule: when the operands\u2019 signs agree and the result\u2019s sign disagrees, the adder has overflowed. By contrast, the boundary cases $100 + 27 = 127$ and $-100 + -27 = -127$ fit without complaint. They land exactly on the cage\u2019s edges.' },
  { kind: 'para', text: 'Widen a signed word, and the sign bit must travel with it. Seat 1.3\u2019s pinned case: the 4-bit $-5$ is $(1011)_2$, weights $-8 + 2 + 1$. Its 8-bit self is $(11111011)_2$ — the sign bit copied into all three new positions. The copy is not a convention but an identity chain: $-8 = -16 + 8 = -32 + 16 + 8 = -64 + 32 + 16 + 8 = -128 + 64 + 32 + 16 + 8$. Each split trades one negative weight for a deeper negative plus its full positive residue. So the widened word names the same number. Unsigned widening pads with zeros instead. The two widenings agree on positives and disagree on negatives. That is why compilers keep the operations strictly distinct.' },
  { kind: 'example', title: 'Illustration 2. Make -6 three ways from +6, and confirm the two\u2019s-complement byte.', steps: [
    'Take $+6$ as the shared root: $(00000110)_2$ in all three encodings. Positives never disagree.',
    'So, sign-magnitude: flip the top bit only — $(10000110)_2$. The sign is spent, and the magnitude 6 rides untouched in the low seven bits.',
    'Now, one\u2019s complement: invert all eight bits of $(00000110)_2$. You obtain $(11111001)_2$.',
    'Check two\u2019s complement: invert $(11111001)_2$ and add one, giving $(11111010)_2$ = 0xFA. Inverting again and adding one returns $(00000110)_2$, so the round trip closes.',
    'Hence $-6$ lives three ways. The two\u2019s-complement byte 0xFA is the one the machine\u2019s adder actually uses — the encoding the whole shelf builds on.',
  ] },

  /* --------------------------------------------------------------- */
  /* Section 4 — The Floating-Point Witness, Recalled                */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'The Floating-Point Witness, Recalled' },
  { kind: 'para', text: 'Seat 1.4\u2019s two flagship encodes deserve cold recall. Together they exercise the whole packing craft in one breath. The small fraction first: $0.15625$ normalizes to $1.01_2 \\times 2^{-3}$. So the 8-bit exponent field stores $-3 + 127 = 124$ = 0x7C, and the fraction carries the $01$ tail followed by zeros. Packed, the word is 0x3E200000, whose full bit spelling is $(00111110001000000000000000000000)_2$. The larger magnitude second: $-110.75$ is $-(1101110.11)_2 = -1.10111011_2 \\times 2^{6}$. So the exponent field holds $6 + 127 = 133$, the sign bit is 1, and the fraction carries $10111011$ followed by zeros — the word 0xC2DD8000. Same craft both times: normalize, bias the exponent, lay the fraction, stamp the sign.' },
  { kind: 'table', caption: 'The two single-precision witnesses, unpacked field by field. Bias 127 sits in both exponent fields. The implicit leading 1 sits in front of each fraction.', head: ['value', 'sign', 'exponent field', 'fraction (leading bits)', 'word'], rows: [
    ['0.15625 = 1.01 x 2⁻³', '0', '124 = 0x7C', '01000...', '0x3E200000'],
    ['-110.75 = -1.10111011 x 2⁶', '1', '133 = 10000101', '10111011 000...', '0xC2DD8000'],
  ] },
  { kind: 'figure', caption: 'The skill ladder again: the unit\u2019s climb from two voltage levels through conversions, complements, floating point, codes, and protection. The floating-point rung, spotlighted by this section, carries the witnesses 0x3E200000 (0.15625), 0xC2DD8000 (-110.75), the one-ulp pair ...334 vs ...333, and epsilon $2^{-23} = 1.1920929 \\times 10^{-7}$.', svg: cf1RSkillLadderSvg() },
  { kind: 'para', text: 'Then the witness every working programmer eventually meets. Seat 1.2\u2019s seed — $(0.1)_{10} = (0.000110011001\\ldots)_2$, period 0011, never terminating — forces a rounding the moment 0.1 is stored. The double nearest 0.1 is 0x3FB999999999999A. The double nearest 0.2 is 0x3FC999999999999A. Each errs slightly upward. Their adder sum rounds once more and lands on 0x3FD3333333333334. But the double nearest 0.3 is 0x3FD3333333333333 — exactly **one ulp** apart. One ulp is the smallest step the format can take. The residue $0.1 + 0.2 - 0.3$ is 0.00000000000000006. Not zero. Not mysterious. One honest rounding\u2019s worth. The review\u2019s point is that the famous surprise was never a bug. It is the format\u2019s arithmetic made visible in the last hex digit.' },
  { kind: 'para', text: 'Now price the format\u2019s fineness with the number seat 1.4 named **machine epsilon** — the tiniest gap the format can show. The gap between $1.0$ and the next representable single is $2^{-23} = 1.1920929 \\times 10^{-7}$ — about seven honest decimal digits. A double, with 52 fraction bits, steps by $2^{-52} = 2.2204460492503131 \\times 10^{-16}$ — about sixteen. The one-ulp witness above is epsilon\u2019s signature seen from a different angle. Near 0.3 the doubles march one ulp at a time. The sum landed one step to the right of 0.3\u2019s own double. Any claim of equality between two floats must clear this gap. So the habit is tolerance comparison rather than exact equality — the habit the shelf\u2019s Computer Organization volume will assume on every numerical page.' },
  { kind: 'callout', tone: 'insight', title: 'The unpack reflex: three field reads, one value', text: 'Reading a hex float back is the encode run in reverse. Seat 1.4\u2019s drill 0x3E100000 -> 0.140625 shows the whole reflex. Read the sign bit. Subtract the bias 127 from the exponent field. Prepend the implicit leading 1 to the fraction. Three field reads turn any IEEE 754 word back into its value. In five-year-old words: the word is a treasure box with three labeled drawers - open them in order, and the number climbs out. And checking the exponent field first also catches the reserved edges (field 0, field 255) before they masquerade as ordinary numbers.' },

  /* --------------------------------------------------------------- */
  /* Section 5 — Codes and Protection, Recalled                      */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'Codes and Protection, Recalled' },
  { kind: 'para', text: 'Seat 1.5 taught the discipline of sending few bits safely. Its centerpiece deserves recall in one paragraph. **Hamming(7,4)** — a code that wraps every 4 data bits in 3 parity bits. So only 16 of the 128 possible 7-bit words are legal codewords, and the minimum distance between any two of them is 3 — the census the seat computed outright. Here are the two anchor mappings. Data $0000$ maps to codeword $0000000$. Data $0001$ maps to codeword $1101001$, the integer 105. Distance 3 is the single-error-correction threshold. One flipped bit leaves the wounded word closer to exactly one legal codeword than to any other. So the receiver can correct it without asking for a resend.' },
  { kind: 'table', caption: 'Four pinned Hamming(7,4) codewords. Sixteen exist in all. These four anchor the mapping from data to codeword — learn them like four corner stones of the code.', head: ['data', 'codeword', 'as integer'], rows: [
    ['0000', '0000000', '0'],
    ['0001', '1101001', '105'],
    ['1011', '0110011', '51'],
    ['1111', '1111111', '127'],
  ] },
  { kind: 'para', text: 'Correction has a one-step signature. The seat proved it, and the review re-states it as a law: **the syndrome equals the position of the error**. Flip the bit at position 1, and the parity checks combine to syndrome 1. Flip position 3, and the syndrome reads 3. Flip position 6, and it reads 6. Decoding is therefore a lookup rather than a search. Compute the syndrome. Flip that one position. And the original codeword reappears. The exercises at the end of this lesson walk a full syndrome computation. What must be recalled cold here is the law itself. It is what makes Hamming correction feel less like magic and more like arithmetic.' },
  { kind: 'para', text: 'The cheaper cousin, the single **parity bit**, gets its own pinned drill. A parity bit is one extra bit that keeps a counting promise. The byte 0x4F is $(01001111)_2$ and carries 5 ones — an odd count. So the even-parity scheme appends bit 1, to make the total 6, even. The odd-parity scheme appends 0 and leaves the count at 5. Compare seat 1.5\u2019s companion drill, byte 0xA3 with 4 ones. There the even-parity bit is 0, because the count is already even. The rule never changes: count the ones and complete the promised parity. One flipped bit in transit breaks the promise. The receiver sees odd where even was agreed, and knows the word is wounded. Parity detects; it does not correct.' },
  { kind: 'para', text: 'Seat 1.6\u2019s BCD arithmetic keeps its fix-up rule. Why? Because 4-bit binary addition knows nothing of decimal boundaries. The pinned case: $7 + 8$ in BCD is $0111 + 1000 = 1111$ — an invalid digit, above nine. So the adder adds the correction 0110, giving 1 0101. That splits into digit groups 0001 0101: the correct BCD spelling of 15. Any digit sum that crosses nine, or produces a carry out of the group, triggers the same +0110 fix-up. The rule is the modest price decimal honesty pays inside binary hardware. And the invalid words 1010 through 1111 are precisely the six patterns the fix exists to rescue.' },
  { kind: 'para', text: 'Two laws price protection, and both are one-line recalls. Let $d$ be the minimum distance between distinct codewords and $t$ the number of errors in question. **Detecting** $t$ errors requires $d \\geq t + 1$. **Correcting** $t$ errors requires the stricter $d \\geq 2t + 1$. Why stricter? Because the receiver must land the wounded word back inside one decoding sphere, not merely outside the legal set. The table reprints seat 1.5\u2019s census rows against the two laws, with Hamming(7,4) sitting exactly on the distance-3 line.' },
  { kind: 'table', caption: 'The two distance laws, recalled with seat 1.5\u2019s census. Detect needs $d \\geq t+1$; correct needs $d \\geq 2t+1$.', head: ['distance d', 'detects', 'corrects', 'reading against the laws'], rows: [
    ['2', '1', '0', 'meets d >= t+1 for t=1 only'],
    ['3', '2', '1', 'Hamming(7,4): d >= 2t+1 for t=1'],
    ['4', '2', '1', 'SEC-DED: corrects 1 and still detects 2'],
    ['5', '4', '2', 'd >= 2t+1 for t=2'],
  ] },
  { kind: 'para', text: 'The labeling half of seat 1.6 ends the section on a register note. ASCII spells $C = 0x43 = 67$, $O = 0x4F = 79$, $D = 0x44 = 68$, $E = 0x45 = 69$. Pack those four bytes big-endian into a 32-bit register, and you get 0x434F4445. That is the word a memory dump shows when the string CODE sits in a register. That single word is the concrete meeting point of the seat\u2019s two themes. Codes give the bytes their meaning. Storage registers give them a place. And the register\u2019s 32 bit cells do no interpretation at all — the spelling lives entirely in the agreement about encoding.' },
  { kind: 'callout', tone: 'exam', title: 'Three reflexes that carry this section', text: 'First, parity: count the ones and complete the promise. 0x4F has 5 ones, so the even-parity bit is 1. Second, syndrome: compute it and flip that position, because syndrome = position. Third, BCD: when a digit crosses nine, add 0110 — $7 + 8$ becomes 1 0101, read as 15. Then close with the two distance laws. Detect needs $d \\geq t+1$. Correct needs $d \\geq 2t+1$. And the Networks doorstep will reuse both verbatim.' },
]
export const blocks1Rc: Block[] = [
  { kind: 'heading', text: 'The Electronics Floor, Recalled' },
  { kind: 'para', text: 'The unit closed by grounding every abstraction in voltages you can measure. Seat 1.7\u2019s datasheet arithmetic is two lines. TTL guarantees its input low below 0.8 V and its output low above no more than 0.4 V. So the low noise margin is $0.8 - 0.4 = 0.4$ V. The high side prices the same, $2.4 - 2.0 = 0.4$ V. CMOS at 10 percent rails swings far wider: $1.5 - 0.05 = 1.45$ V low and $4.95 - 3.5 = 1.45$ V high. That is three and a half times the margin. It is the quantitative reason CMOS shrugs at the noise TTL sweats over.' },
  { kind: 'para', text: 'The gate layer sits on those margins, and its entire content is six pinned rows. AND answers 0001. OR 0111. NAND 1110. NOR 1000. XOR 0110. XNOR 1001. All across inputs 00, 01, 10, 11 — with NOT turning 1 into 0 and 0 into 1. Timing layered on top. A 1 kHz clock ticks every 1 ms, and 1 MHz every 1 us. Twelve gates at 8 ns each chain into 96 ns, comfortably inside the 500 ns micro-cycle a 2 MHz clock allots. And a $2^{16}$ counter fed at 1 MHz wraps every 0.065536 s — 65.536 ms. That is the same $2^{16}$ census seat 1.1 pinned as 65,536.' },
  { kind: 'table', caption: 'The family scoreboard, recalled: margins, drive, power and the timing witnesses. Two families, one game — keep the voltages far enough apart.', head: ['property', 'TTL 74xx', 'CMOS CD4000 / 74HC'], rows: [
    ['noise margins', 'NM_L 0.4 V, NM_H 0.4 V', 'NM_L 1.45 V, NM_H 1.45 V'],
    ['fan-out (same family)', '10 inputs', '50 inputs'],
    ['static power per gate', '~10 mW', '~10 nW'],
    ['gate-chain witness', '12 gates at 8 ns = 96 ns', 'same chain, inside the 500 ns micro-cycle'],
    ['counter witness', '2¹⁶ at 1 MHz wraps 65.536 ms', 'identical arithmetic'],
  ] },
  { kind: 'para', text: 'Interfacing closed the loop with a warning worth keeping. TTL\u2019s $V_{OH}$ of 2.4 V cannot satisfy CMOS\u2019s $V_{IH}$ of 3.5 V. That is a 1.1 V deficit — and a pull-up resistor repairs it. The reverse direction passes on margins but pays in sourcing current, which caps fan-out below the datasheet\u2019s 50. And the analog shadow keeps its claim: the 8-bit converter\u2019s 19.531 mV step, rise times, ground bounce and the flip-flop\u2019s forbidden window. These are seats 1.1 and 1.7 agreeing that the clean two-level world is a *managed* approximation — priced and defended, not granted.' },
  { kind: 'heading', text: 'The Self-Test and the Bridge' },
  { kind: 'para', text: 'The honest audit is a checklist, not a feeling. Each item below is a skill the unit taught. The exercises beneath will exercise it. Take them one at a time. A proud smile at each pass is allowed. Pass every one cold — no notes, no peeking at the seats — and unit 1 is genuinely yours.' },
  { kind: 'list', marker: 'decimal', items: [
    'State the two-level trade in your own words, then compute a noise margin or an ADC step from the census.',
    'Run both conversion ladders. Verify by the check-back. Regroup binary into octal and hex.',
    'Form r\u2019s complements in any base. Subtract by adding. Detect overflow by its signature.',
    'Encode and decode an IEEE 754 single by hand. Name the sign, the biased exponent and the fraction.',
    'Compute parity. Measure a Hamming distance. Decode a (7,4) word by its syndrome.',
    'Encode and add in BCD with the +6 law. Convert binary to Gray and back.',
    'Pack characters into a register. Then explain what a transfer copies.',
    'Read a logic-family datasheet: margins, fan-out, power, a gate-chain delay, a counter wrap.',
  ] },
  { kind: 'para', text: 'The bridge ahead is short and strong. Chapter 2, **Boolean Algebra and Logic Gates**, takes the six truth tables of seat 1.7 and does something remarkable: it turns them into an algebra. AND becomes multiplication on the set {0, 1}. XOR becomes addition mod 2. NAND and NOR become universal actors, from which every other gate is built. And identities like absorption and De Morgan\u2019s laws let a circuit be *simplified on paper* before a single transistor is priced. Unit 1 gave you the spelling. Chapter 2 gives you the grammar.' },
  { kind: 'example',
    title: 'Illustration 3. The gate rows are algebra in disguise — a peek ahead',
    steps: [
      'Take the AND row 0001 from the pins. It is exactly the multiplication table of {0, 1} — $0 \\cdot 0 = 0$, $0 \\cdot 1 = 0$, $1 \\cdot 1 = 1$.',
      'Now, read XOR\u2019s row 0110 as addition modulo 2: $0 \\oplus 0 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$. The same XOR seat 1.5 used for parity, and seat 1.6 for Gray conversion.',
      'So, here is the connection: one operation table served arithmetic (parity, Gray). Chapter 2 will serve simplification — theorems over the same table.',
      'Now, check that the universality claim is plausible: NAND\u2019s row 1110 is AND\u2019s row 0001 inverted. So NOT exists already, and NOT + NAND can compose AND and OR.',
      'Hence the bridge holds: the algebra of chapter 2 is not new hardware. It is new *license* over the rows you already know.',
    ],
    answer: 'AND = multiply on {0,1}, XOR = add mod 2, NAND = inverted AND — chapter 2\u2019s algebra works over seat 1.7\u2019s pinned rows.' },
  { kind: 'quiz', title: 'Check yourself — the little quiz game', items: [
    { q: 'Run the division ladder on $(725)_{10}$ again. Which stopping rule and resulting width are correct?', options: ['stop when the remainder is 0; 10 bits', 'stop after exactly 10 divisions; 10 bits', 'stop when the remainder repeats; 12 bits', 'stop when the quotient reaches 0; 10 bits', 'stop when the quotient is odd; 9 bits'], answer: 3, explain: 'The integer ladder divides while the quotient is nonzero. The last division $1 \\div 2$ leaves quotient 0 and remainder 1. The upward read gives $(1011010101)_2$ — 10 bits, because $2^9 = 512 \\le 725 < 2^{10}$. So (d) is right. (a) is the classic slip: a remainder of 0 can appear mid-ladder, and it is never the stop signal. (b) counts a coincidence — ten divisions happen to occur here, but the rule is the zero quotient, and "exactly 10" fails for 183, which needs 8 divisions. (c) belongs to the fraction ladder, where repetition is the honest outcome. (e) reads a property nothing in the ladder tracks.' },
    { q: 'Sign-extending: $-5$ lives in 4 bits as $(1011)_2$. Widening it to 8 bits gives:', options: ['$(00001011)_2$', '$(10001011)_2$', '$(11110101)_2$', 'it cannot be extended', '$(11111011)_2$'], answer: 4, explain: 'Two\u2019s-complement extension copies the sign bit into every new cell: 1011 → 11111011, which still reads $-5$. The byte weighs $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5$ — so (e) is right. (a) is zero-extension, which flips the value to $+11$. (b) keeps the old sign cell but zero-fills the rest, reading $-117$ — neither the rule nor the value. (c) inverts the extended bits, reading $-11$. (d) is false: two\u2019s complement is exactly the encoding where extension is always defined, as seat 1.3\u2019s pinned witness $(1011) \\to (11111011)$ shows.' },
    { q: 'Recall the one-ulp witness bit-exact. What does $0.1 + 0.2$ store as a double?', options: ['exactly 0.3', '0x3FD3333333333334 — one ulp above 0.3', "0x3FD3333333333333 — identical to 0.3's encoding", 'NaN from the rounding', '0x3FC999999999999A — the sum collapsed toward 0.2'], answer: 1, explain: 'The rounded sum lands at 0x3FD3333333333334, while 0.3 itself encodes as 0x3FD3333333333333. They are adjacent doubles — which is why the printed residue $0.1 + 0.2 - 0.3$ is $6 \\times 10^{-17}$, not zero. So (b) is right. (a) is the equality myth seat 1.4 dismantled. (c) would make the residue exactly zero — also a myth. (d) is impossible: nothing here is not-a-number. (e) is 0.2\u2019s own encoding, a pattern the sum never visits.' },
    { q: 'A received Hamming(7,4) word reads 1111001. The syndrome walk computes $s_1 = 1$, $s_2 = 1$, $s_4 = 0$. What is the corrected codeword, and what data does it carry?', options: ['1101001 with data 0001', '1111111 with data 1111', '0110011 with data 1011', '1111001 — no error, syndrome zero', '1100001 with data 0001'], answer: 0, explain: 'The syndrome $s_4 s_2 s_1 = 011_2 = 3$ names position 3. Flipping it turns 1111001 into 1101001 — the pinned codeword for data 0001. And data positions 3, 5, 6, 7 read 0001. So (a) is right. (b) and (c) are the codewords of 1111 and 1011, different data entirely. (d) misreads a nonzero syndrome as clean — syndrome zero is the no-error verdict, and 011 is not zero. (e) flips the wrong cell, position 5, leaving the syndrome nonzero.' },
    { q: 'A 12-gate chain runs at 8 ns per gate, inside a micro-cycle clocked at 2 MHz. What is the honest verdict?', options: ['96 ns exceeds the micro-cycle — the chain fails', '96 ns fills the period with no headroom', '96 ns fits — under 20 percent of the 500 ns period', 'the chain actually needs 960 ns', 'the timing cannot be priced from the pins'], answer: 2, explain: 'Twelve gates at 8 ns chain to $12 \\times 8 = 96$ ns. A 2 MHz clock allots $1/2{,}000{,}000 = 500$ ns per micro-cycle. And $96 < 500$, with roughly 80 percent headroom. So (c) is right. (a) inverts the comparison. (b) would need 96 = 500 — absurd. (d) multiplies by ten: that is ten chains, not one. (e) is false — both numbers are pinned, 96 ns and 500 ns, and their quotient is the whole verdict.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute the even-parity and odd-parity bits for the byte 0x35 = 00110101.', solution: [
        'Take the byte 00110101 and count its ones. Positions with 1 are $b_5, b_3, b_2, b_0$ — four ones, the pinned count.',
        'So, even parity makes the total even: $4$ is already even, so the even-parity bit is 0 (total 4, even — the pinned verdict).',
        'Now, odd parity makes the total odd: $4 + 1 = 5$, so the odd-parity bit is 1 (total 5, odd — pinned).',
        'Check: the two bits must always differ. Here they are 0 and 1, as the pins show for every byte with an even one-count.',
        'Hence 0x35 ships as 0 00110101 under even parity and 1 00110101 under odd parity.',
      ], answer: 'even-parity bit 0, odd-parity bit 1' },
      { q: 'Add the digits 8 and 9 in BCD and apply the correction law.', solution: [
        'Take the pinned digit codes: $8 \\to 1000$ and $9 \\to 1001$.',
        'So, add in raw binary: $1000 + 1001 = 1\\,0001$. A carry leaves the nibble — trigger B of the +6 law.',
        'Now, repair: nibble $0001 + 0110 = 0111$. The carry 1 stands for the tens decade.',
        'Now, read back: decades 1 and 7 spell $17$ — exactly $8 + 9$, the pinned witness.',
        'Check: the repaired nibble 0111 is legal (0000–1001), and the decimal reading matches the binary sum $17$. Hence the law closed the gap.',
      ], answer: '1000+1001 = 1 0001, +0110 gives 0001 0111 = 17' },
    ] },
    { level: 'L2', questions: [
      { q: 'Using 10’s complement arithmetic on four digits, compute $4520 - 8340$ and state the sign of the result.', solution: [
        'Take the subtrahend\u2019s 10\u2019s complement: $10^4 - 8340 = 1660$.',
        'So, add: $4520 + 1660 = 6180$. No end carry appears.',
        'Now, read the verdict: no carry means the true result is negative. Its magnitude is $10^4 - 6180 = 3820$.',
        'Now, check the sign against ordinary arithmetic: $4520 - 8340 = -3820$ — the pinned witness, negative as diagnosed.',
        'Hence $4520 - 8340 = -(3820)$. The complement machine reported it by refusing the carry.',
      ], answer: '-3820 (no end carry → negative result)' },
      { q: 'Encode $-110.75$ as an IEEE 754 single by hand, field by field.', solution: [
        'Take the magnitude into binary: $110.75 = 1101110.11_2$ — the pinned expansion.',
        'So, normalize: $1101110.11 = 1.10111011 \\times 2^6$. The binary point walks six places left.',
        'Now, the sign bit: negative, so $s = 1$.',
        'Now, the exponent field: $6 + 127 = 133 = 10000101_2$ — the bias 127 doing its pinned work.',
        'Now, the fraction: the mantissa after the leading 1 is 10111011, padded to 23 bits — 10111011000000000000000.',
        'Check: assemble $1\\,10000101\\,10111011000000000000000$. Regrouping in fours gives 1100 0010 1101 1101 1000... = 0xC2DD8000 — the pinned hex.',
        'Hence $-110.75$ stores as 0xC2DD8000, every field accounted for.',
      ], answer: '0xC2DD8000 (sign 1, exponent field 133, fraction 10111011000...0)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A Hamming(7,4) receiver takes the word 1111001. Decode it: find the syndrome, correct the word, and read the data.', figures: [{ caption: 'The syndrome walk: parity votes 1, 1, 0 name position 3. The flip restores 1101001 with data 0001.', svg: cf1RHammingSvg() }], solution: [
        'Take the received word into its positions: $p_1 = 1, p_2 = 1, d_3 = 1, p_4 = 1, d_5 = 0, d_6 = 0, d_7 = 1$. Note $d_3$ arrived as 1, but no legal codeword for data 0001 looks like this.',
        'So, vote the parity circles: $s_1 = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ (positions 1, 3, 5, 7); $s_2 = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ (positions 2, 3, 6, 7); $s_4 = 1 \\oplus 0 \\oplus 0 \\oplus 1 = 0$ (positions 4, 5, 6, 7).',
        'Now, read the syndrome: $s_4 s_2 s_1 = 011_2 = 3$. Position 3 is guilty, and the pins promise the syndrome equals the position.',
        'Now, correct: flip position 3 — $1111001 \\to 1101001$, the pinned codeword for data 0001.',
        'Check: re-vote on 1101001 gives $s_1 = s_2 = s_4 = 0$ — clean. And the word sits in the pinned set (0000→0000000, 0001→1101001, 1011→0110011, 1111→1111111).',
        'Hence the corrected codeword is 1101001, and the delivered data is 0001.',
      ], answer: 'syndrome 3; corrected word 1101001; data 0001' },
      { q: 'Run the full division ladder on $(725)_{10}$: produce the binary, verify by the check-back, then regroup to octal and hex.', figures: [{ caption: 'The ten-step ladder for 725: each row divides by 2. The bit column reads upward to 1011010101.', svg: cf1RConvertSvg() }], solution: [
        'Take 725 down the ladder: $725 \\to 362$ r 1, $362 \\to 181$ r 0, $181 \\to 90$ r 1, $90 \\to 45$ r 0, $45 \\to 22$ r 1, $22 \\to 11$ r 0, $11 \\to 5$ r 1, $5 \\to 2$ r 1, $2 \\to 1$ r 0, $1 \\to 0$ r 1.',
        'So, read upward: $(1011010101)_2$ — ten bits, the pinned spelling.',
        'Now, the check-back: weights under ones are $512 + 128 + 64 + 16 + 4 + 1 = 725$ — exact.',
        'Now, regroup by threes from the right: 1 011 010 101 → $(1325)_8$, the pinned octal.',
        'Now, regroup by fours: 1011 0101 01 → padded 10 1101 0101 → $(2\\text{D}5)_{16}$, the pinned hex.',
        'Check: $(2\\text{D}5)_{16} = 2 \\cdot 256 + 13 \\cdot 16 + 5 = 512 + 208 + 5 = 725$ — all four spellings agree.',
        'Hence $(725)_{10} = (1011010101)_2 = (1325)_8 = (2\\text{D}5)_{16}$, the full pinned round trip.',
      ], answer: '725 = 1011010101 in binary = (1325)8 = (2D5)16, check-back verified' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-d): review-shaped enrichment appended after the
  // quiz and exercises blocks, per the part-dld12-c.ts canonical precedent
  // (enrichment lives INSIDE the blocks array, after quiz/exercises: heading
  // + paras + example + callout). Pure append — no existing block touched.
  // PIN LAW: every number below is pinned in pins-dld1.txt or derived from it
  // in one step, stated in prose. No figures, no new SVG builders, no new
  // quiz/exercises items, no markdown.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The Pinned Witnesses, Re-read as One Story' },
  { kind: 'para', text: 'Every seat left evidence behind, and the evidence is the fastest road back through the unit. This section re-reads the seven pinned witnesses in order. For each one it keeps two things apart that a review must never blur. What the seat *proved*: arithmetic checked against the pins, reproducible on paper. And what it merely *named*: an honest signpost toward work the unit deferred. The distinction is itself a review skill. An examiner asks what you can reproduce. A scholar asks what you only repeat. The paragraphs below answer both questions for each seat in turn.' },
  { kind: 'para', text: 'Seat 1.1 *proved* its pricing arithmetic outright. Two levels over a 5 V swing own 2.500 V of spacing, against 0.500 V for ten levels — the 5:1 margin ratio. Under the illustrative Gaussian model with $\\sigma = 0.3$ V, the per-boundary misread probabilities were $3.091 \\times 10^{-5}$ against $4.047 \\times 10^{-1}$. That is a factor near $13{,}092$. The census priced wire bills the same honest way. Eight wires at two states carry 256 combinations. But eight ten-level wires would carry 100,000,000 states to guard. What the seat only *named* was noise itself — the $\\sigma = 0.3$ V bell was declared for illustration, never measured on a real gate. And the ADC ladder (8 bits over 5 V, steps of 19.531 mV) priced resolution without measuring a converter. Seat 1.7 later paid that measurement debt in datasheet currency.' },
  { kind: 'para', text: 'Seat 1.2 *proved* the spellings. The round trip $(183)_{10} = (10110111)_2 = (267)_8 = (\\text{B}7)_{16}$, the ten-bit ladder for 725, and the positional reading $(\\text{F2E9})_{16} = 62{,}185$ are all reproducible on demand. And the fraction ladder landed exactly where exactness was available: $(0.625)_{10} = (0.101)_2$ and $(101.101)_2 = 45/8$. It *proved* inexactness where exactness fails, too. $(0.4)_{10}$ walked twelve places and still left remainder $2/5$ — a witness that some decimals never terminate in binary. What it only *named* was the boundary of that honesty. Binary is exact for fractions whose denominators are powers of two — the pinned $(0.\\text{B}7)_{16} = 183/256$ sits exactly on that line — and approximate everywhere else. Naming the boundary was enough for unit 1. Pricing what approximation *costs* became seat 1.4\u2019s job.' },
  { kind: 'para', text: 'Seat 1.3 *proved* that subtraction is addition wearing a complement. The witnesses run clean. $84 - 67$ became $84 + 189 = 273$, with the end carry discarded, leaving 17. $67 - 84$ became $67 + 172 = 239$ with no carry, read honestly as $-(256 - 239) = -17$. And the decimal machine agreed: $8340 + 5480 = 13{,}820$, discarding its carry to 3,820. It *proved* the cage as well. At width 8 the two\u2019s-complement census holds $-128$ to $127$ — 256 patterns — with $-128$ living in exactly one encoding, 0x80. And the overflow signature was demonstrated on demand: $64 + 64 = 0x80$, positive plus positive reading negative. What it only *named* was the machine that would run this arithmetic. The method was proved on paper bytes. The silicon adder that discards the carry belongs to later chapters. And the general overflow *theorem* behind the signature stayed a pattern of witnesses.' },
  { kind: 'para', text: 'Seat 1.4 *proved* the packing craft on witnesses you can still rebuild. The small fraction normalizes to $1.01_2 \\times 2^{-3}$ and stores with exponent field 124 as 0x3E200000. The large one normalizes to $-1.10111011_2 \\times 2^{6}$ with field 133 as 0xC2DD8000. And the reverse drill unpacked 0x3E100000 back to 0.140625. It *proved* the format\u2019s honesty the hard way. 0.1 and 0.2 each round upward. Their sum lands on 0x3FD3333333333334, while 0.3 sits at 0x3FD3333333333333 — one ulp apart. And the residue $0.1 + 0.2 - 0.3$ prints 0.00000000000000006. It *proved* the grain too. Epsilon is $2^{-23} \\approx 1.1920929 \\times 10^{-7}$ in a single. $2^{24} = 16{,}777{,}216$ is the last exact integer a single holds — 16,777,217 rounds back down. And $2^{53}$ is where doubles give out. What it only *named* was the reserved territory: exponent fields 0 and 255, home to subnormals, infinities and NaN. The seat pointed at them, then bypassed them.' },
  { kind: 'para', text: 'Seat 1.5 *proved* protection at three depths. Parity: five pinned bytes drilled the count-the-ones reflex, 0x4F among them — 5 ones, so the even-parity bit is 1. Distance: the laws $d \\geq t + 1$ to detect and $d \\geq 2t + 1$ to correct were checked against a full census. In that census, Hamming(7,4) holds 16 codewords of 128 at minimum distance 3. And the syndrome law turned correction into a lookup: error at position 1 reads syndrome 1, position 3 reads 3, position 6 reads 6. Economics: at BER $p = 10^{-3}$, the raw 7-bit word error of 0.006979 collapsed to $2.093 \\times 10^{-5}$. Why? Because the code repairs the at-most-one-wrong class it was built for — probability 0.999979. What it only *named* was everything past one-bit correction. Distance 4\u2019s SEC-DED and distance 5\u2019s double correction appear in the census as capabilities without codes. And the CRC that Networks actually ships was named as the next shelf\u2019s work.' },
  { kind: 'para', text: 'Seat 1.6 *proved* labeling and its arithmetic. BCD: ten digits occupy sixteen 4-bit states. The six words 1010 through 1111 are orphans. And addition respects the decimal boundary only under the $+0110$ law. $7 + 8$ runs $0111 + 1000 = 1111$, invalid, then repairs to $1\\,0101$, read as 15. The carry case $8 + 9 = 17$ confirms the rule. Gray: all sixteen 4-bit values round-tripped clean in the census. And the 8-bit craft walk took 10110100 to binary 11011000, which is 216. Registers: ’CODE’ packs to 0x434F4445. And the pinned transfer copies value 181 from register R to R2, byte for byte, with no interpretation anywhere in the machinery. What it only *named* was storage beyond the single transfer: register files, memory hierarchies, and the Unicode territory past ASCII\u2019s 128 codes. There the pinned witness U+0905 already costs three bytes (e0a485).' },
  { kind: 'para', text: 'Seat 1.7 *proved* the floor in datasheet arithmetic. TTL\u2019s four guarantees ($V_{IL}$ at 0.8 V, $V_{IH}$ at 2.0 V, $V_{OL}$ at 0.4 V, $V_{OH}$ at 2.4 V) yield noise margins of 0.4 V on both sides. CMOS\u2019s yield 1.45 V on both sides. And the interfacing warning followed in one subtraction: TTL\u2019s 2.4 V output falls 1.1 V short of CMOS\u2019s 3.5 V input requirement. It *proved* timing by the same method. Twelve gates at 8 ns chain to 96 ns inside the 500 ns micro-cycle of a 2 MHz clock. And a $2^{16}$ counter fed at 1 MHz wraps every 65.536 ms — seat 1.1\u2019s census of 65,536 wearing a stopwatch. It *proved* the family choice with fan-out 10 against 50, and roughly 10 mW against 10 nW per gate. What it only *named* was the physics underneath. Why do transistors permit any threshold at all? How do rise times, ground bounce and the flip-flop\u2019s forbidden window erode the clean fiction at speed? The datasheet reports guarantees. Deriving them is the analog shelf\u2019s job. And the unit ends exactly where that job begins.' },
  { kind: 'heading', text: 'The Skills Inventory' },
  { kind: 'para', text: 'A review earns its keep when it converts memory into inventory. The table below lists the unit\u2019s eight flagship skills — the same rungs the ladder figure climbed in section 4. For each, it names the seat that taught it, one pinned witness that certifies it, and the downstream shelf that will assume it without re-teaching it. Read the last column as a promise about the future. Nothing here is busywork. Every row is a prerequisite that a later course is counting on.' },
  { kind: 'table', caption: 'The unit\u2019s eight flagship skills, inventoried: the seat that taught each, one pinned witness that certifies it, and the shelf that assumes it without re-teaching it.', head: ['skill', 'seat', 'pinned witness', 'the shelf it feeds'], rows: [
    ['price two levels against ten', '1.1', '5:1 spacing ratio; about 13,092x fewer misreads (model)', 'Computer Organization — every bus and register rides two-level signals'],
    ['convert between bases and check back', '1.2', '(183)10 = (10110111)2 = (267)8 = (B7)16', 'Computer Organization — hex dumps and memory spellings'],
    ['negate by complement, read signed bytes', '1.3', '180 → two’s complement 76 = (01001100)2; -128 = 0x80', 'Computer Organization — signed arithmetic; Cryptography — arithmetic mod 2ʷ'],
    ['pack and unpack IEEE 754 words', '1.4', '0.15625 = 0x3E200000; 0.1+0.2 one ulp above 0.3', 'Computer Organization — the floating-point unit’s fields'],
    ['complete a parity promise', '1.5', '0x4F: 5 ones → even-parity bit 1', 'Networks — serial links ship parity bits'],
    ['decode a wounded word by syndrome', '1.5', 'error at position 3 → syndrome 3; 0001 → 1101001', 'Networks — error control; Computer Organization — ECC memory'],
    ['label in codes, hold in registers', '1.6', '’CODE’ packed = 0x434F4445; BCD 7+8 needs +0110', 'Computer Organization — register transfers; Gray — encoders and counters'],
    ['read a logic family’s datasheet', '1.7', 'NM 0.4 V (TTL) vs 1.45 V (CMOS); 96 ns chain', 'digital electronics; chapter 2 — the tables become an algebra'],
  ] },
  { kind: 'para', text: 'Two habits make the inventory stick. First, audit by witness rather than by feeling. For each row, reproduce the pinned number on paper before believing you own the skill — the complement of 180, the parity of 0x4F, the pack of CODE. Second, read the last column forward. The shelves do not re-teach any of this. They *spend* it. Computer Organization assumes you can read a hex dump and a signed byte. Networks assumes parity and distance already mean something to you. Cryptography inherits the arithmetic of numbers that wrap. A row you cannot reproduce is not a memory lapse. It is a debt the later courses will collect with interest.' },
  { kind: 'heading', text: 'The Cross-Seat Map' },
  { kind: 'para', text: 'Follow the spelling chain first, because it is the unit\u2019s longest seam. Seat 1.2\u2019s census — $2^8 = 256$ patterns in a byte — is not just counting. Seat 1.3 turns the same number into a *law*: the two\u2019s complement of $N$ being $2^w - N$. And the pinned witness reads perfectly through it: $256 - 180 = 76$, the same byte the invert-and-add-one walk produces as $(01001100)_2$. Seat 1.4 then borrows the weights again for fractions. Normalizing $0.15625$ to $1.01_2 \\times 2^{-3}$ is the point-moving craft of $(101.101)_2 = 45/8$ run in reverse. The exponent field records how far the point walked. And the bias 127 translates the walk into a stored field. One skill — positional weighting — serves all three seats. What changes is only where the binary point is allowed to sit.' },
  { kind: 'para', text: 'Follow the infrastructure chain second. Seat 1.1 priced the levels that make bits trustworthy. Seat 1.6 put the bits in labeled places — a register holds 10110101 and reads as 181, and a transfer to R2 copies the same 181 bit for bit. Seat 1.7 then drove those places with timed gates, twelve of them chaining to 96 ns inside a 500 ns micro-cycle. The counter witness closes the loop with the unit\u2019s opening number. A $2^{16}$ counter fed at 1 MHz wraps every 65.536 ms. That is seat 1.1\u2019s census value 65,536 ticking in real time. Even the character codes ride this chain. ASCII\u2019s C, O, D and E pack into 0x434F4445 — four bytes sitting in register cells whose voltages stay inside margins a datasheet guarantees.' },
  { kind: 'para', text: 'Follow the protection chain third, and read it as one price list. Parity is the $d = 2$ purchase — one bit detects one flip. The pinned pair $d(10100011, 00100011) = 1$ is exactly the wound word parity catches, since the wounded spelling carries 3 ones against the agreed even count. Hamming(7,4) is the $d = 3$ purchase. Three parity bits wrapped around four data bits buy correction of one error per word, with the syndrome naming the guilty position outright. The economics priced what the purchases are *for*. At BER $p = 10^{-3}$, an unprotected 7-bit word is wrong with probability 0.006979. After correction, only the two-or-more-wrong class survives, at $2.093 \\times 10^{-5}$. Detect cheap, correct dear, and let the distance laws set the bill. The arc from one sentinel bit to the sphere-packing bound $k \\leq n - \\log_2(n+1)$ is a single argument about spacing — seat 1.1\u2019s idea wearing error-control clothes.' },
  { kind: 'para', text: 'Run the three chains together, and the unit compresses to two moves. The census move counts possibilities — $2^8$ byte patterns, $2^{16}$ counter states, 16 codewords in 128. Every later number is that counting wearing a costume: ranges, field widths, wrap periods, code books. The spacing move separates what must never be confused — voltage levels, codewords at distance $d$, doubles a single ulp apart. Every guarantee the unit issued is that separation priced. Count, then space: those are the verbs. And the seven seats are their conjugations.' },
  { kind: 'heading', text: 'The Honest Edges: What Unit 1 Did NOT Claim' },
  { kind: 'para', text: 'The first honest edge is the one holding everything up: unit 1 never *proved* that two clean levels exist. Seat 1.1\u2019s $13{,}092$-to-1 story is arithmetic inside a chosen model — the Gaussian sketch with $\\sigma = 0.3$ V was declared, not measured. And seat 1.7\u2019s TTL and CMOS rows are *guarantees* a manufacturer prints, not laws derived from device physics. What lies beneath was named as the analog shadow, and deliberately left there. Why do a transistor\u2019s curves permit a $V_{OH}$ of 2.4 V at all? And how do rise times, ground bounce and the flip-flop\u2019s forbidden window erode the fiction at speed? The claim the unit actually made is narrower and stronger. The two-level readout is a *managed* approximation — priced with margins, defended by datasheets, good enough to build everything else on. That is honesty by specification, not proof by physics. And knowing which kind of warrant you hold is itself a unit-one skill.' },
  { kind: 'para', text: 'The second edge sits in error control. Seat 1.5 climbed Hamming(7,4) to its top — census, syndrome law, BER arithmetic. But the shelf above was named, not climbed. The CRC that guards real network frames was invoked only as a detector working at a fraction of the overhead. No polynomial was ever processed. And no distance-4 SEC-DED or distance-5 double-correcting code was constructed, even though the census certifies their capabilities. The unit\u2019s protection claim is therefore exactly this. At distance 3, with three parity bits on four data bits, you can correct one flip and *prove* it. Everything stronger is a signpost. And the honest reader says so out loud.' },
  { kind: 'para', text: 'The third edge is reservation by footnote. Floating point bypassed exponent fields 0 and 255 — subnormals, infinities, NaN — after naming them. Codes and registers demonstrated one BCD addition, one Gray walk, one packed word and one transfer. Then they left register files, memory hierarchies and the wider Unicode territory to the shelves that own them. There the pinned witness U+0905 already costs three bytes, e0a485. In each case the witnesses were chosen to be complete at their own scale. Every claim made about 0.15625, about codeword 1101001, or about the byte 181 was verified outright. The scale was kept small on purpose — small enough to audit every number honestly. And the signposts keep the map honest about what lies outside it.' },
  { kind: 'para', text: 'The last edge is a door, not a wall. Unit 1 tabled the six truth rows — AND 0001, XOR 0110, NAND 1110 and their siblings. Illustration 3 glimpsed that the rows are algebra in disguise. But it simplified nothing: no theorems, no identities, no minimization, no claim about how few gates a function truly needs. That is precisely chapter 2\u2019s territory, **Boolean Algebra and Logic Gates**. There AND becomes multiplication on {0, 1}, XOR becomes addition mod 2, and identities like De Morgan\u2019s turn circuit sketches into smaller circuits. Unit 1 named the grammar\u2019s alphabet. The next chapter writes sentences with it. Arriving at that door carrying all eight skills of the inventory is what \u2019completion\u2019 honestly means. A foundation is measured by what stands on it.' },
  { kind: 'example', title: 'Illustration 4. Walk one pinned byte through three seats\u2019 machinery: converted, complemented, parity-checked.', steps: [
    'Take the pinned byte 0xA3 — seat 1.5\u2019s spelling witness. Hand it first to seat 1.2\u2019s machinery: as hexadecimal it unpacks to $(10100011)_2$, and by weights it reads $128 + 32 + 2 + 1 = 163$.',
    'So, the conversion output: $(\\text{A}3)_{16} = (10100011)_2 = (163)_{10}$. One byte, three spellings, the check-back confirming the weights.',
    'Now, seat 1.3\u2019s machinery. Invert every bit: $(10100011)_2 \\to (01011100)_2 = 92$. Check it by the complement law: $255 - 163 = 92$. Add one for the two\u2019s complement: $(01011101)_2 = 93$. Check again: $256 - 163 = 93$. Reading the original byte as signed uses the same arithmetic: $163 - 256 = -93$.',
    'Now, seat 1.5\u2019s machinery. The pinned count: $(10100011)_2$ carries 4 ones, so its even-parity bit is 0 and its odd-parity bit is 1. The complemented bytes change the count. $(01011100)_2$ still carries 4 ones, even. But the two\u2019s-complement byte $(01011101)_2$ carries 5 — the same count as 0x4F — so its even-parity bit is 1. Parity must be recomputed on the byte that actually ships.',
    'Check the error story on the same byte. Flip its top bit, and the word becomes $(00100011)_2$ — seat 1.5\u2019s pinned distance witness $d(10100011, 00100011) = 1$. The wounded spelling carries 3 ones, odd. So even parity raises the alarm, while Hamming(7,4) would go further and name the guilty position.',
    'Hence one byte runs the whole unit. 163 spelled three ways, 93 complemented (and $-93$ signed), parity 0 promised and detectably broken at distance 1. One machine, three seats, every number derived from the pins in one step.',
  ], answer: '0xA3 = (10100011)2 = (163)10; one\u2019s complement (01011100)2 = 92, two\u2019s complement (01011101)2 = 93; even-parity bit 0 on 4 ones, wounded word 00100011 detected at distance 1 (3 ones, odd).' },
  { kind: 'callout', tone: 'insight', title: 'The review\u2019s one-sentence unit', text: 'If the unit had to survive in one sentence, it would be this: count what a wire can say, space what must never be confused, and spend the surplus on trust. In five-year-old words: a wire is a little voice that can only shout two words. Count how many different messages a crowd of such voices can spell, keep the shouts far enough apart that nobody ever hears the wrong one, and use the leftover strength to fix mistakes. The census gives $2^8 = 256$ byte patterns, $2^{16} = 65{,}536$ counter states, and 16 codewords in 128. The spacing gives 2.500 V slots, 1.45 V CMOS margins, distance 3 between codewords, and doubles one ulp apart. The spending gives parity bits, syndromes, $+0110$ corrections and pull-up resistors. Chapter 2 adds grammar to this vocabulary. And every proof there is still conducted over the same two values, 0 and 1 — the values seat 1.1 chose and the seven seats made trustworthy.' },
]
export const lesson1R: Lesson = {
  id: 'dld-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the unit arc', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to Boolean algebra'],
  objectives: ['recompute the flagship conversions, codes and circuits cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test'],
  prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions', 'dld-complements-and-signed-representation', 'dld-floating-point-fraction-and-exponent', 'dld-error-detection-and-correction', 'dld-binary-codes-and-storage-registers', 'dld-digital-electronics-analog-digital-circuits'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2', 'cs-dld-ieee754'],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}
