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

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-a2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld12-c.ts canonical precedent and the
  // part-dld11-c.ts top-up. Pure append - no existing block touched.
  // PIN LAW: every number below is in pins-dld1.txt (seat 1.3, plus the
  // seat 1.2 / 1.6 lines named in prose) or one honest step from it.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'One Zero, Two Flags: The Corners Read Aloud' },
  { kind: 'para', text: 'The sharpest disagreement among the three encodings sits not on the negatives but at zero, and reading it honestly settles the design question this lesson has been circling. Sign-magnitude spends two patterns on zero - $(00000000)_2$ and $(10000000)_2$ both mean nothing - and one\'s complement follows with $(00000000)_2$ and $(11111111)_2$; two\'s complement owns exactly one zero, $(00000000)_2$. A single zero is not a tidiness prize but saved hardware: a test against zero becomes one gate check for "all bits clear", with no normalization step to scrub a negative zero first. The recipe even guarantees the agreement, since negating zero - invert $(00000000)_2$ to $(11111111)_2$, add $1$ - produces $(1\\,00000000)_2$, the end carry falls off, and $(00000000)_2$ stands again. And the pattern the double-zero designs wasted is exactly the pattern two\'s complement spends on $\\text{TMin} = -128 = \\text{0x80}$: the range widens by one at the bottom precisely because zero stopped paying rent twice. That is the honest elegance argument - not that two\'s complement looks nicer, but that it is the only one of the three with one zero, one negation rule, and no special cases in the adder.' },
  { kind: 'para', text: 'Read the corners aloud once, slowly, because every later seat will handle them by reflex. On 8 bits: $\\text{TMin} = -128$ at $\\text{0x80}$, $\\text{TMax} = 127$ at $\\text{0x7F}$, $\\text{UMax} = 255$ at $\\text{0xFF}$, with $256$ patterns in the frame - all pinned. Two one-step relations tie the corners together: $|\\text{TMin}| = \\text{TMax} + 1$, since $128 = 127 + 1$, and $\\text{UMax} = 2\\,\\text{TMax} + 1$, since $255 = 2 \\times 127 + 1$. The corners also misbehave in character. Add $1$ to $\\text{TMax}$: $127 + 1 = 128$, and the byte holding the low eight bits of $128$ is $\\text{0x80}$ - the machine wraps from the top corner to the bottom one, pos + pos = neg, so the overflow flag fires while the carry stays clear. Negate $\\text{TMin}$: invert $(10000000)_2$ to $(01111111)_2$, add $1$, and the byte returns to $(10000000)_2$ - minus negated minus 128 is minus 128, the one signed value whose negation has nowhere to land.' },
  { kind: 'para', text: 'The wider widths repeat the same sentence with bigger numbers, and saying them aloud is the drill. Sixteen bits: $\\text{TMin} = -32{,}768$, $\\text{TMax} = 32{,}767$, $\\text{UMax} = 65{,}535$, $65{,}536$ patterns - the frame seat 1.1 first met as $2^{16}$. Thirty-two bits: $\\text{TMin} = -2{,}147{,}483{,}648$, $\\text{TMax} = 2{,}147{,}483{,}647$, $\\text{UMax} = 4{,}294{,}967{,}295$, $4{,}294{,}967{,}296$ patterns. What stays invariant while the numbers grow is the point: one zero at the center, one pattern of asymmetry, a wrap at each corner. The width-planning section already leaned on these fences once - the 16-bit audio contract touches $\\text{TMax} = 32{,}767$ exactly and leaves one pattern of room below zero, and the paise ledger measured its headroom against $\\text{TMax}_{32} = 2{,}147{,}483{,}647$. Corners are not decoration; they are the fence every contract is checked against.' },
  { kind: 'para', text: 'The overflow signature earns a second pass too, because it is a test you can run mechanically over every pinned addition in this lesson and get the right verdict each time. The rule: overflow happens exactly when two operands of the same sign produce a result of the other sign - mixed-sign sums sit between their operands and can never leave the range. Run it on the four pinned 8-bit additions. $64 + 64$: two positives, byte $\\text{0x80}$ reads $-128$, a negative - the signature fires. $-128 + -128$: two negatives, byte $\\text{0x00}$ reads $0$, positive - the signature fires. $100 + 27 = 127$: two positives, byte $(01111111)_2$ reads $+127$, positive - the signature stays silent even though the sum sits exactly on $\\text{TMax}$; and $-100 + -27 = -127$: two negatives, byte $(10000001)_2$ reads negative - silent again. Four additions, one mechanical test, four correct verdicts: the signature is a checklist, not an intuition.' },
  { kind: 'para', text: 'On the Computer Organization doorstep the whole lesson compresses into one sentence in the spirit of Bryant and O\'Hallaron: the machine computes bits, and signedness is a reading, not a wire. An assembly-level adder runs the same addition whether its operands were declared signed or unsigned - every byte pattern is simultaneously a two\'s-complement value and an unsigned value, and the register never announces which is meant. The flag pair from the overflow section is what sorts the readings: the **carry flag** answers the unsigned question - did the frame overflow upward past $\\text{UMax}$? - while the **overflow flag** answers the signed question - did same-sign operands produce an other-sign result? A single addition can set one, both, or neither, as $255 + 1$ shows: the unsigned reading wraps with a carry while the signed reading $-1 + 1 = 0$ is a quiet zero, on identical bits. The Illustration below reads one addition twice, exactly as an assembly programmer must.' },
  { kind: 'example', title: 'Illustration 7. Read one addition two ways: $\\text{0xFF} + \\text{0x01} = \\text{0x00}$.', steps: [
    'Take the bits: $(11111111)_2 + (00000001)_2 = (1\\,00000000)_2$ - nine bits, an end carry $1$, and the byte register keeps $(00000000)_2$.',
    'So, the unsigned reading: $255 + 1 = 256$, one past $\\text{UMax} = 255$; the frame wraps to $256 - 256 = 0$, and the carry flag fires.',
    'Now, the signed reading: $(11111111)_2$ is $-1$ ($\\text{0xFF}$, pinned), so the sum is $-1 + 1 = 0$ exactly - mixed-sign addition cannot overflow, and the overflow flag stays silent.',
    'Check that the machine did both at once: one adder, one set of bits $(00000000)_2$, one carry out - the flags merely answer the two contracts\' separate questions.',
    'Hence every pattern is signed and unsigned simultaneously: the addition was one event, the readings were two, and the contract picks.',
  ], answer: 'unsigned: $255 + 1$ wraps to $0$ with carry; signed: $-1 + 1 = 0$ with no overflow - the same bits $(00000000)_2$.' },

  { kind: 'heading', text: 'Second Looks and the Bridge to the Code Seats' },
  { kind: 'para', text: 'Sign extension earns one more look, because its honest subtlety is the contract, not the mechanics. The mechanics are one move - copy the sign bit into every new position - and the pins show it at two scales: $-5$ widens from $(1011)_2$ to $(11111011)_2$, and $-1$ widens from $(11111111)_2 = \\text{0xFF}$ to sixteen ones, $\\text{0xFFFF} = 65{,}535$ - the all-ones word seat 1.6 meets again in its register when it wants $-1$ in sixteen bits. The subtlety is that extension preserves *value*, while seat 1.6\'s register transfer copies *patterns* between registers of the same width, and the two agree only when the widths match or the value is non-negative. Take seat 1.6\'s register byte $(10110101)_2$: read unsigned it is $181$, and widening it unsigned just pads zeros - $(0000000010110101)_2$, still $181$. Read signed it is $-(256 - 181) = -75$, and widening it signed pads ones - $(1111111110110101)_2$, still $-75$. Same starting byte, two widenings, two different sixteen-bit results, both honest - and the contract, as always, decides.' },
  { kind: 'example', title: 'Illustration 8. A second subtraction variant, the tie: compute $84 - 84$ by two\'s complement and watch the unique zero arrive.', steps: [
    'Take the complement: $2^8 - 84 = 172 = (10101100)_2$ - the same complement byte the no-carry case of $67 - 84$ used.',
    'So, add instead of subtracting: $84 + 172 = 256 = 2^8$ - the sum exactly fills the frame and one more, and an end carry $1$ rises.',
    'Now, obey the case rule: a carry means discard - the byte reads $(00000000)_2$, zero, signed positive, with no re-complement step needed.',
    'Check the one-zero guarantee: negating the result - invert, add $1$, discard the carry - returns $(00000000)_2$, so no negative zero lurks for a comparator to trip over.',
    'Hence the tie is the cleanest subtraction of all: one complement, one carry, one zero - and the discarded $2^8$ is exactly the $+2^n$ the method secretly added.',
  ], answer: '$84 - 84 = 0$ via $84 + 172 = 256$, end carry discarded.' },
  { kind: 'para', text: 'One bridge leads out of this lesson and into seat 1.6\'s territory, and it is worth crossing slowly because it shows complement thinking surviving outside pure binary arithmetic. Seat 1.6 will table **BCD** (binary-coded decimal), which spends four bits per decimal digit - $(0000)_2$ through $(1001)_2$ for $0$ through $9$, with the six patterns $(1010)_2$ to $(1111)_2$ left invalid - and an old companion called **excess-3**, formed by adding $(0011)_2$ to each BCD group. The pinned census makes the relationship visible on the digits of $279$: BCD spells 0010 0111 1001, excess-3 spells 0101 1010 1100, and indeed $0010 + 0011 = 0101$, $0111 + 0011 = 1010$, $1001 + 0011 = 1100$ - group by group, one addition per digit. Now the payoff, which is this lesson\'s 9\'s complement in disguise: invert every bit of the excess-3 code for $2$, $(0101)_2 \\to (1010)_2$, and the result is the excess-3 code for $7$; invert the code for $9$, $(1100)_2 \\to (0011)_2$, and the result is the code for $0$. Since $9 - 2 = 7$ and $9 - 9 = 0$, bitwise inversion computes the 9\'s complement digit-wise - the diminished radix complement of this lesson\'s opening, running as one gate per bit with no subtraction anywhere.' },
  { kind: 'callout', tone: 'insight', title: 'The complement idea outlives the binary frame', text: 'Carry the bridge in one breath: the radix complement completed a number to the next power of the base; the diminished complement did it digit-wise with no borrows; excess-3 builds the digit-wise move into the code itself, so a 9\'s complement becomes a bitwise NOT. Early decimal-arithmetic machines chose excess-3 for exactly that reason - subtraction hardware without a subtractor, this lesson\'s economy wearing a decimal costume. Seat 1.6 will table BCD, excess-3, Gray, and ASCII side by side, and when it does, read the code table the way this lesson taught you to read a complement: ask what each encoding makes cheap. That habit - representations are designs, and designs have prices - is the through-line this chapter has been paying off since the division ladder.' },
]
