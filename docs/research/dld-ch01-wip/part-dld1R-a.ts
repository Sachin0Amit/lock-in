import type { Block } from '../../../src/data/library/types'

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
  p.push('<text x="26" y="302" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">Each seat feeds the next: pricing sets the stage for spelling, spelling for negatives, negatives for</text>')
  p.push('<text x="26" y="320" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">fractions &#8212; then protection, labeling and physics close the unit before the algebra of chapter 2.</text>')
  return '<svg viewBox="0 0 540 336" role="img" aria-label="A concept map of unit one: seven seats from the digital idea through conversions, complements, floating point, error protection, codes and electronics, gating into chapter 2 Boolean algebra">' + p.join('') + '</svg>'
}

function cf1RSkillLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const skills = [
    'Price two levels against ten: noise margins, the 2^n ladder, ADC steps',
    'Convert across bases 2, 8, 10, 16 &#8212; and verify by the check-back',
    'Subtract by adding r&#39;s complements; read signed bytes honestly',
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
  p.push('<text x="40" y="24" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">Eight skills to carry into chapter 2 &#8212; each rung is exercised in the self-test below</text>')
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
  { kind: 'para', text: 'Seven seats, one argument. Seat 1.1 opened with the founding trade: two distinguishable levels price better than ten, because spacing beats noise &#8212; the margin arithmetic put a factor of about 13,000 between the misread probabilities. Seat 1.2 taught the spelling rules that make the levels usable: division ladders, multiplication ladders, and the octal/hex grouping craft that compresses binary without lying about it. Seat 1.3 signed the numbers &#8212; complements turned subtraction into addition, and the two&#39;s-complement byte earned its asymmetric range from TMin $-128$ to TMax $127$. Seat 1.4 fractured the integers into fractions and put the IEEE 754 fields on the table, bias and all.' },
  { kind: 'para', text: 'The last three seats turned representation into infrastructure. Seat 1.5 built the protection layer: parity as a one-bit sentinel, Hamming distance as geometry, and the (7,4) code whose syndrome *names* the guilty bit. Seat 1.6 taught labeling: BCD&#39;s ten legal cells and six orphans, the +6 correction law, excess-3&#39;s wire-trick complement, the Gray wheel&#39;s one-bit promise, ASCII and UTF-8, and the register that holds it all. Seat 1.7 grounded the abstractions in silicon: datasheet voltages, noise margins, the six truth tables, clock periods, gate-chain delays, fan-out and the million-to-one power gap that crowned CMOS. The map below is the unit in one frame; keep it within reach as you audit yourself.' },
  { kind: 'figure', caption: 'Unit 1 as a concept map: seven seats in teaching order, each feeding the next, gating into chapter 2&#39;s Boolean algebra.', svg: cf1RConceptMapSvg() },
  { kind: 'para', text: 'The order is not decoration &#8212; each seat borrows from its predecessors. The Hamming codewords of 1.5 are XOR sums, the operation 1.3 used for complements and 1.6 will use again for Gray conversion. The IEEE 754 fields of 1.4 are a register layout, the exact object 1.6 formalizes. The ADC step of 1.7 (19.531 mV for the 8-bit converter) is seat 1.1&#39;s census arithmetic wearing a datasheet. When you review, review the *connections*: the exam asks for skills, but understanding lives in the seams.' },
  { kind: 'heading', text: 'The Number Ladder, Recalled' },
  { kind: 'para', text: 'Start the audit where the unit started: spelling. The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (\\text{B}7)_{16}$ still carries the whole craft in one line &#8212; division ladder down to binary, grouping in threes up to octal, regrouping in fours to hex, and the check-back that re-multiplies to 183 at every stage. The companion witness $(\\text{F2E9})_{16} = 62{,}185$ exercises positional reading in base 16, and the fraction $(0.4)_{10}$ with its repeating $(0.01100110\\ldots)_2$ reminds you that not every decimal lands cleanly &#8212; a seed that sprouted into seat 1.4&#39;s rounding behavior.' },
  { kind: 'para', text: 'The ladder&#39;s rules bear restating because they are the two most-used skills in the shelf: the integer ladder divides by the target base and reads remainders upward, stopping when the quotient reaches zero; the fraction ladder multiplies by the base and reads integer parts downward, stopping at exactness or at a repeating cycle. Octal and hex are not conversions at all but regroupings &#8212; 3 bits and 4 bits respectively &#8212; which is why $(1101001011110101)_2$ becomes $(151365)_8$ and $(\\text{D2F5})_{16}$ without passing through decimal at all.' },
  { kind: 'para', text: 'One conversion from this unit deserves the title of craft exam: Gray-to-binary, because it is a *loop* rather than a ladder. The Gray word 10110100 decodes by carrying each recovered binary bit into the next XOR: copy the top bit, then walk down xoring &#8212; the walk lands on binary 11011000, which is $128 + 64 + 16 + 8 = 216$, and the reverse direction returns 10110100. The census checked all sixteen 4-bit values round-trip clean; the exam skill is doing one 8-bit walk by hand without losing your place.' },
  { kind: 'example',
    title: 'Illustration 1. Re-run the division ladder on 725 and verify',
    steps: [
      'Take 725 and divide by 2 repeatedly, keeping each remainder: 725 &#8594; 362 r 1, 362 &#8594; 181 r 0, 181 &#8594; 90 r 1, 90 &#8594; 45 r 0.',
      'Now, continue: 45 &#8594; 22 r 1, 22 &#8594; 11 r 0, 11 &#8594; 5 r 1, 5 &#8594; 2 r 1, 2 &#8594; 1 r 0, 1 &#8594; 0 r 1 &#8212; the quotient reached 0, so the ladder stops.',
      'So, read the remainders upward: 1 0 1 1 0 1 0 1 0 1, giving $(1011010101)_2$ &#8212; ten bits, the pinned spelling.',
      'Now, verify by the check-back: $512 + 128 + 64 + 16 + 4 + 1 = 725$. Every weight with a 1 under it sums to the original.',
      'Hence the craft holds: $(725)_{10} = (1011010101)_2$, and its grouping $(1011010101)_2 \\to$ $(1325)_8$ and $(2\\text{D}5)_{16}$ follows by threes and fours.',
    ],
    answer: '725 divides down through ten halvings to $(1011010101)_2$; the check-back sum 512+128+64+16+4+1 returns 725.' },
]
