import type { Block } from '../../../src/data/library/types'

// part-dld13-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.3 'Complements and Signed
// Representation'.

function cf13ExFlowSvg(): string {
  const W = 620, H = 240
  const box = (x: number, y: number, w: number, h: number, label: string, color: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>`
  const arr = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13)"/>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flow of subtraction by two's complement: compute complement of subtrahend, add, then branch on the end carry">` +
    `<defs><marker id="ar13" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(180, 16, 260, 34, 'to compute M - N on n bits', '#2563eb') +
    box(120, 70, 380, 34, 'add M + (2^n - N)  (one adder, no subtractor)', '#7c3aed') +
    box(60, 130, 220, 40, 'end carry 1?', '#d97706') +
    arr(310, 50, 310, 66) + arr(240, 104, 170, 126) + arr(300, 104, 420, 150) +
    box(40, 186, 260, 40, 'YES: discard carry -> M - N', '#059669') +
    box(330, 186, 260, 40, 'NO: register holds -(N - M)', '#dc2626') +
    arr(170, 170, 170, 182) + arr(460, 150, 460, 182) +
    `<text x="170" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">84+189=273 -> 17</text>` +
    `<text x="460" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">67+172=239 -> -17</text>` +
    `</svg>`
}

function cf13ExWeightSvg(): string {
  const W = 620, H = 150
  const bits = '11011010'.split('')
  const weights = [-128, 64, 32, 16, 8, 4, 2, 1]
  const x0 = 50, cw = 62, y = 46
  const cells = bits.map((b, i) => {
    const x = x0 + i * cw
    const on = b === '1'
    return `<rect x="${x}" y="${y}" width="52" height="30" rx="4" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}" fill-opacity="${on ? 0.16 : 0.08}" stroke="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}"/>` +
      `<text x="${x + 26}" y="${y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>` +
      `<text x="${x + 26}" y="${y - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}">${weights[i]}</text>`
  }).join('')
  const sum = `<text x="${x0}" y="${y + 62}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">signed value = -128 (sign bit) + 64 + 16 + 8 + 2 = -128 + 90 = -38</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weighted sum of the signed byte 11011010: minus 128 plus 64, 16, 8 and 2 equals minus 38">` + cells + sum + `</svg>`
}

function cf13ExOverflowMapSvg(): string {
  const W = 620, H = 170
  const box = (x: number, y: number, w: number, h: number, label: string, color: string, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>` +
    (sub ? `<text x="${x + w / 2}" y="${y + 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${sub}</text>` : '')
  const arr = (x1: number, y1: number, x2: number, y2: number, label = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13o)"/>` +
    (label ? `<text x="${(x1 + x2) / 2}" y="${y1 - 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${label}</text>` : '')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Overflow trap map: adding 64 and 64 gives byte 0x80 which the signed machine reads as minus 128">` +
    `<defs><marker id="ar13o" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(30, 30, 150, 40, '64 = 0x40', '#2563eb') + box(230, 30, 150, 40, '+ 64 = 0x40', '#2563eb') +
    box(440, 30, 150, 40, 'true sum: 128', '#1e293b') +
    arr(180, 50, 226, 50) + arr(380, 50, 436, 50) +
    box(200, 100, 220, 46, 'byte register: 0x80', '#d97706', 'fits - but lies') +
    arr(470, 70, 400, 96) +
    box(30, 100, 140, 46, 'signed read: -128', '#dc2626') +
    arr(196, 123, 174, 123) +
    `<text x="330" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">pos + pos = neg: the overflow signature</text>` +
    `</svg>`
}

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'Sign Extension and the Weighted Sum' },
  { kind: 'para', text: 'Two closing skills make the signed machine usable. The first is **sign extension**: widening a signed value from $w$ bits to more bits without changing what it means, done by copying the sign bit into every new position. The value $-5$ on 4 bits is $(1011)_2$; extended to 8 bits it is $(11111011)_2$ - and both spellings read $-5$ under the weighted rule. The rule that makes this work is the chapter\'s deepest identity: a signed byte\'s value is $b_7 \\times (-128) + b_6 \\times 64 + \\cdots + b_1 \\times 2 + b_0 \\times 1$ - the ordinary weighted sum with the top weight replaced by its negative. Everything two\'s complement does - extension, addition, the carry rule - is a consequence of that one substitution.' },
  { kind: 'example', title: 'Illustration 5. Read $(11011010)_2$ as a signed byte by the weighted identity.', steps: [
    'Take the weights: $b_7 = 1$ contributes $-128$; the remaining bits $1011010$ contribute $64 + 0 + 16 + 8 + 0 + 2 + 0$.',
    'So, the unsigned tail sums to $64 + 16 + 8 + 2 = 90$.',
    'Now, apply the identity: $-128 + 90 = -38$.',
    'Check by negation: the two\'s complement of $(11011010)_2$ is $(00100110)_2 = 38$ - so the byte is indeed $-38$.',
    'Hence $(11011010)_2$ reads $-38$ signed (and $218$ unsigned) - one byte, two readings, both exact.',
  ] },
  { kind: 'formula', name: 'The weighted identity of two\'s complement', latex: 'B2T_w(b) = -b_{w-1}\\,2^{w-1} + \\sum_{i=0}^{w-2} b_i\\,2^i', note: 'the single equation behind sign extension, signed addition, and the carry rule - Bryant & O\'Hallaron\'s B2T naming' },
  { kind: 'callout', tone: 'insight', title: 'Why arithmetic "just works"', text: 'With the top weight negated, adding two signed bytes is plain binary addition - the column arithmetic never special-cases the sign. Sign extension works for the same reason: filling with 1s adds $-2^w + 2^{w-1} + \\cdots$ sums that cancel exactly when the original sign bit was set. The identity is the machine; everything else is bookkeeping.' },

  { kind: 'heading', text: 'Overflow: When the Answer Lies' },
  { kind: 'para', text: 'A register is honest about bits but silent about meaning, and 8 bits cannot hold every sum. When two positive signed bytes add to a value above $\\text{TMax} = 127$, the correct answer needs a ninth bit; the byte keeps its low eight, and the machine reads the result as a *negative* number. That is **overflow** - the answer lies not because the addition failed but because the truth no longer fits. The signature is diagnostic: two positives summing to a negative, or two negatives summing to a positive, is overflow with certainty; mixed-sign addition can never overflow, since the true sum sits between the operands.' },
  { kind: 'example', title: 'Illustration 6. Step through the classic overflow $64 + 64$, and one near-miss for contrast.', steps: [
    'Take $64 = (01000000)_2 = \\text{0x40}$; compute $0\\text{x}40 + 0\\text{x}40 = 0\\text{x}80$ in 8 bits.',
    'So, the byte is $(10000000)_2$ - which the signed machine reads as $\\text{TMin} = -128$.',
    'Now, diagnose: $64 + 64 = 128 > 127 = \\text{TMax}$, so the true sum left the range; two positives produced a negative - overflow, caught by its signature.',
    'Check the near-miss: $100 + 27 = 127$ sits exactly on $\\text{TMax}$ - the byte $(01111111)_2$ is correct, no overflow, though it misses by zero.',
    'Hence $64 + 64$ lies ($-128$ instead of $128$) and $100 + 27$ does not - the boundary is real, and the carry rule is not the same as the overflow rule.',
  ] },
  { kind: 'para', text: 'Run the negative side for completeness: $-128 + -128$ should be $-256$, impossible on 8 bits; the byte arithmetic gives $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ - two negatives "summing" to zero, the mirror signature. And the mixed case confirms the rule: $-100 + -27 = -127$ fits inside the range (its byte is $(10000001)_2$), so no overflow even though the sum of two negatives is negative - that is the expected sign, not a symptom. The lesson for the shelf: the hardware sets its carry and overflow flags every time; it is the programmer\'s contract to look at them. Chapter 4\'s arithmetic units will wire those flags into the machine; the *Cryptography* book downstream forbids signed arithmetic entirely - its integers are exact, modular, and unsigned, precisely to keep overflow out of the threat model.' },
  { kind: 'callout', tone: 'exam', title: 'GATE\'s favourite trap', text: 'Exam questions in the Digital Logic section love the pair {carry, overflow}: they ask which fires on a given sum, or ask you to spot the overflow signature among four byte patterns. Memorize the signature pair - pos+pos=neg and neg+neg=pos mean overflow - and that an end carry out of an unsigned add is *not* overflow. The two flags answer different questions.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The two\'s-complement recipe applied to $(10110100)_2$ gives which byte?', options: ['(01001011)2', '(01001100)2', '(10101011)2', '(01001001)2'], answer: 1, explain: 'Invert (10110100)2 -> (01001011)2, then add exactly 1 -> (01001100)2 (= 76 = 256 - 180). Option (a) is the one\'s complement - the classic forgot-the-plus-one slip; (c) is an inversion of the wrong bits; (d) loses the carry of the +1.' },
    { q: 'On 8 bits, the signed range runs:', options: ['-127 to +127', '-128 to +128', '-128 to +127', '-255 to +255'], answer: 2, explain: 'TMin = -2^7 = -128 (the byte 0x80) and TMax = 2^7 - 1 = 127 (0x7F): one more negative than positive, because zero spends one of the 256 patterns. (a) is the one\'s-complement range; (b) is asymmetric in the wrong direction - +128 has no byte; (d) is an unsigned-flavored guess.' },
    { q: 'Which encoding represents -128 on 8 bits?', options: ['sign-magnitude: 10000000', 'one\'s complement: 01111111', 'two\'s complement: 10000000', 'none can'], answer: 2, explain: 'Two\'s complement reaches -128 at 0x80 because the negated top weight makes the pattern -128 exactly. Sign-magnitude cannot: its top bit is pure sign, so 10000000 reads -0 (|N| would need 128 > 127). One\'s complement cannot either: its range stops at -127. (b)\'s pattern 01111111 is +127 in every encoding.' },
    { q: 'The three encodings of -6 are, respectively:', options: ['10000110 / 11111001 / 11111010', '10000110 / 11111010 / 11111001', '11111010 / 11111001 / 10000110', '10000110 / 11111001 / 11111111'], answer: 0, explain: 'Sign-magnitude keeps the magnitude 0000110 and sets the sign: 10000110. One\'s complement inverts +6 (00000110): 11111001. Two\'s complement adds 1 to that: 11111010 = 0xFA. (b) swaps one\'s and two\'s; (c) reverses the order entirely; (d) misreads -1\'s two\'s-complement pattern as -6\'s.' },
    { q: 'On 8 signed bits, which addition overflows?', options: ['-100 + -27', '100 + 27', '64 + 64', '-100 + 100'], answer: 2, explain: '64 + 64 = 128 > TMax 127; the byte lands on 0x80 and reads -128 - two positives producing a negative, the overflow signature. (a) gives -127, inside the range; (b) gives exactly 127 = TMax, the boundary without crossing; (d) gives 0 - mixed-sign sums can never overflow.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute $84 - 67$ and $67 - 84$ on 8 bits via two\'s complement, and state for each whether the end carry appears.', solution: [
        'Take the complements: $256 - 67 = 189 = (10111101)_2$; $256 - 84 = 172 = (10101100)_2$.',
        'Now, the first: $84 + 189 = 273 = (1\\,00010001)_2$ - nine bits, end carry 1.',
        'So, discard the carry: $(00010001)_2 = 17$ - and $84 - 67 = 17$ exact.',
        'Check the second: $67 + 172 = 239 = (11101111)_2$ - eight bits, no end carry.',
        'Hence no carry means negative: $2^8 - 239 = 17$ magnitude, so the byte reads $-17$ - and $67 - 84 = -17$ exact.',
      ], answer: '17 with carry; -17 without', figures: [{ caption: 'The two-case flow of subtraction by complement: 84-67 takes the discard-carry branch, 67-84 the negate branch.', svg: cf13ExFlowSvg() }] },
      { q: 'Write the 8-bit two\'s-complement byte for $-1$ and explain why it is all ones.', solution: [
        'Take the recipe from $+1 = (00000001)_2$: invert $\\to (11111110)_2$, add 1 $\\to (11111111)_2$.',
        'Now, read by weights: $-128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = -128 + 127 = -1$.',
        'So, the all-ones byte is $-1$ in every signed width - 16-bit $\\text{0xFFFF}$, 32-bit $\\text{0xFFFFFFFF}$ - sign extension fills with ones.',
        'Check the arithmetic view: $2^8 - 1 = 255$ unsigned; $255 - 256 = -1$ - the same byte read two ways.',
        'Hence $-1$ is $(11111111)_2 = \\text{0xFF}$, and "all ones means minus one" is a two\'s-complement constant worth knowing cold.',
      ], answer: '(11111111)2 = 0xFF' },
      { q: 'Extend $-5$ from 4 bits to 8 bits and verify both spellings by the weighted identity.', solution: [
        'Take the 4-bit byte: $-5 = (1011)_2$ (check: $-8 + 2 + 1 = -5$).',
        'Now, extend: copy the sign bit - $(11111011)_2$.',
        'So, read the wide byte: $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -128 + 123 = -5$.',
        'Check by recipe: $+5 = (00000101)_2$; invert $(11111010)_2$, add 1 $\\to (11111011)_2$ - agreement.',
        'Hence $(1011)_2 \\to (11111011)_2$, both reading $-5$: extension copies the sign and the identity does the rest.',
      ], answer: '(11111011)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Read $(11011010)_2$ as a signed byte by the weighted identity and as an unsigned byte; then negate it signed.', solution: [
        'Take the signed read: $-128 + 64 + 16 + 8 + 2 = -128 + 90 = -38$.',
        'Now, the unsigned read: $128 + 64 + 16 + 8 + 2 = 218$.',
        'So, relate them: $218 = 256 - 38$ - exactly the complement identity $N + (2^8 - N) = 256$.',
        'Check the negation: invert $(00100101)_2$, add 1 $\\to (00100110)_2 = 38$ - the magnitude of $-38$.',
        'Hence signed $-38$, unsigned $218$, negated byte $(00100110)_2$.',
      ], answer: 'signed -38, unsigned 218', figures: [{ caption: 'The weighted-sum strip for 11011010: the sign bit\'s weight -128 plus the set-tail weights 64+16+8+2 = 90.', svg: cf13ExWeightSvg() }] },
      { q: 'Diagnose $64 + 64$ and $-100 + -27$ on 8 signed bits: which overflows, which does not, and what byte does each leave?', solution: [
        'Take $64 + 64 = 128$: needs 9 bits; the byte keeps $(10000000)_2 = \\text{0x80}$.',
        'So, the signed read is $-128$ - pos + pos = neg: overflow, the answer lies.',
        'Now, $-100 + -27 = -127$: inside the range, byte $(10000001)_2$ reads $-127$ honestly - neg + neg = neg is the expected sign, no overflow.',
        'Check the mirror signature would be neg + neg = pos, which $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ shows for $-128 + -128$.',
        'Hence $64 + 64$ overflows to a lying $-128$; $-100 + -27$ fits and reports $-127$ truthfully.',
      ], answer: '64+64 overflows; -100+-27 fits', figures: [{ caption: 'The overflow trap map: 0x40 + 0x40 lands on 0x80, which the signed machine reads as -128.', svg: cf13ExOverflowMapSvg() }] },
      { q: 'A 16-bit register holds $\\text{0xFFFC}$. What signed value does it carry, and what would the same bits mean unsigned?', solution: [
        'Take the top bit: 1, so the value is negative; unsigned read first: $\\text{0xFFFC} = 65{,}532$.',
        'Now, signed: $2^{16} - 65{,}532 = 65{,}536 - 65{,}532 = 4$, so the byte\'s magnitude is 4 and the value is $-4$.',
        'So, by weights: $-32{,}768 + 32{,}764 = -4$ - the identity agrees.',
        'Check by recipe from $+4 = \\text{0x0004}$: invert $\\text{0xFFFB}$, add 1 $\\to \\text{0xFFFC}$ - agreement.',
        'Hence $\\text{0xFFFC}$ carries $-4$ signed, $65{,}532$ unsigned - one pattern, two readings, and the contract decides.',
      ], answer: 'signed -4, unsigned 65,532' },
    ] },
  ] },
]
