import type { Block } from '../../../src/data/library/types'

// part-dld13-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 4-6 of lesson 1.3 'Complements and Signed Representation'.

function cf13InvertAdd1Svg(): string {
  const W = 620, H = 150
  const rows = [
    ['the byte +6', '00000110', '#2563eb'],
    ['invert every bit (1\'s complement)', '11111001', '#d97706'],
    ['add exactly 1 (2\'s complement)', '11111010  =  0xFA', '#dc2626'],
  ] as [string, string, string][]
  const rowH = 38, top = 24
  const bars = rows.map(([label, bits, color], i) => {
    const y = top + i * rowH
    const cells = bits.split('').slice(0, 8).map((b, j) =>
      `<rect x="${60 + j * 26}" y="${y - 12}" width="22" height="24" rx="3" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${71 + j * 26}" y="${y + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="50" y="${y + 5}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      (bits.length > 8 ? `<text x="${60 + 8 * 26 + 8}" y="${y + 5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="${color}">${bits.slice(9)}</text>` : '')
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Invert and add one: 00000110 becomes 11111001 then 11111010, the two's complement byte for minus six">` + bars + `</svg>`
}

function cf13NumLineSvg(): string {
  const W = 620, H = 130
  const y = 70
  const axis = `<line x1="40" y1="${y}" x2="580" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  const marks: [string, string, string][] = [
    ['0x80', '-128', '#dc2626'], ['0x81', '-127', '#64748b'], ['', '', ''], ['0xFF', '-1', '#64748b'],
    ['0x00', '0', '#1e293b'], ['0x01', '1', '#64748b'], ['', '', ''], ['0x7E', '126', '#64748b'], ['0x7F', '+127', '#059669'],
  ]
  const ticks = marks.filter(m => m[0]).map(([hx, val, color], i) => {
    const x = 50 + i * 62
    return `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" stroke="${color}" stroke-width="1.5"/>` +
      `<text x="${x}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${hx}</text>` +
      `<text x="${x}" y="${y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${val}</text>`
  }).join('')
  const tmin = `<text x="50" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">TMin = -2^7</text>`
  const tmax = `<text x="508" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">TMax = 2^7 - 1</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The 8-bit signed number line from minus 128 at 0x80 to plus 127 at 0x7F, asymmetric around zero">` + axis + ticks + tmin + tmax + `</svg>`
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Binary Complements' },
  { kind: 'para', text: 'The decimal complement of the last section has a binary twin with one extra convenience: the two\'s complement of an $n$-bit byte is $2^n - N$, and the one\'s complement is $2^n - 1 - N$ - which in bits is simply *every bit flipped*. That makes the one\'s complement free (a gate per bit), and the two\'s complement one gate plus one increment more. The recipe every programmer carries is: **invert every bit, then add exactly 1.** For the byte $(10110100)_2$ - that is 180 unsigned - the two\'s complement is $256 - 180 = 76 = (01001100)_2$, and the one\'s complement is $255 - 180 = 75 = (01001011)_2$. The two results differ by exactly 1, as the definitions promise.' },
  { kind: 'figure', caption: 'The invert-then-increment recipe on the byte for +6: 00000110 inverts to 11111001, and adding 1 gives 11111010 - the two\'s-complement byte 0xFA that the signed machine will read as -6.', svg: cf13InvertAdd1Svg() },
  { kind: 'example', title: 'Illustration 3. Take the two\'s complement of $(10110100)_2$ by recipe and by arithmetic, and require agreement.', steps: [
    'Take the recipe: invert $(10110100)_2 \\to (01001011)_2$, then add 1: $(01001011)_2 + 1 = (01001100)_2$.',
    'Now, the arithmetic: the byte is $128 + 32 + 16 + 4 = 180$; $2^8 - 180 = 256 - 180 = 76$.',
    'So, check the recipe\'s result as an unsigned byte: $(01001100)_2 = 64 + 8 + 4 = 76$ - the two routes agree.',
    'Check the one\'s complement too: $255 - 180 = 75 = (01001011)_2$, exactly one less than the two\'s complement.',
    'Hence the two\'s complement of $(10110100)_2$ is $(01001100)_2$ ($76$), and the one\'s complement is $(01001011)_2$ ($75$).',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The +1 is not optional', text: 'The single most common slip in this chapter is stopping after the inversion. Inverting alone gives the one\'s complement, which is off by exactly 1 - enough to turn a correct subtraction into an off-by-one bug. Say the recipe out loud if you must: invert, THEN add one. The two\'s complement is the one the hardware stores.' },

  { kind: 'heading', text: 'Subtraction by Two\'s Complement' },
  { kind: 'para', text: 'Now the payoff. In $n$-bit unsigned arithmetic, computing $M - N$ as $M + (2^n - N)$ gives $M - N + 2^n$: when $M \\ge N$ the sum exceeds $2^n$, the carry out of the top bit carries the $+2^n$ away, and what remains is exactly $M - N$; when $M < N$ no carry appears, and the sum sitting in the register is $2^n - (N - M)$ - the two\'s complement of a negative answer. One adder, two cases, told apart by nothing but the carry bit. The decimal version of the last section works identically, so the machine\'s subtractor is a rebranded adder - the economy that made seat 1.3\'s title possible.' },
  { kind: 'table', caption: 'The two cases, side by side, both on 8-bit bytes. The end carry is the entire difference - and the entire answer.', head: ['case', 'computation', 'end carry?', 'read the result'], rows: [
    ['$84 - 67$', '$84 + (256 - 67) = 84 + 189 = 273$', 'yes', 'discard it: $273 - 256 = 17 = (00010001)_2$'],
    ['$67 - 84$', '$67 + (256 - 84) = 67 + 172 = 239$', 'no', 'no carry: answer is $-(256 - 239) = -17$; negate the byte for its magnitude $(00010001)_2$'],
  ] },
  { kind: 'example', title: 'Illustration 4. Run the negative case in full bits and watch the answer arrive negated.', steps: [
    'Take $67 = (01000011)_2$ and $84 = (01010100)_2$; the two\'s complement of 84: invert $(10101011)_2$, add 1 $\\to (10101100)_2 = 172$.',
    'So, add: $(01000011)_2 + (10101100)_2 = (11101111)_2 = 239$ - eight bits, no carry out.',
    'Now, read honestly: no end carry says the answer is negative, and $2^8 - 239 = 17$ gives its magnitude.',
    'Check: $67 - 84 = -17$, and the magnitude byte $(00010001)_2$ is 17 - agreement.',
    'Hence the register holds $(11101111)_2$, which the signed machine reads as $-17$ - the subtraction happened entirely inside one addition.',
  ] },

  { kind: 'heading', text: 'Signed Machines: Three Encodings' },
  { kind: 'para', text: 'A byte has 256 patterns, and the signed machine must decide which mean negative numbers. Three historical answers survive, and the vocabulary of the whole shelf depends on telling them apart. **Sign-magnitude** spends the top bit on the sign and keeps the rest as the magnitude: $-6$ is $10000110$. **One\'s complement** negates by inversion: $-6$ is $11111001$. **Two\'s complement** negates by inversion-plus-one: $-6$ is $11111010 = \\text{0xFA}$. The three agree on every positive number - $(00000110)_2$ is +6 in all three - and diverge exactly on the negatives, which is where the design differences live.' },
  { kind: 'table', caption: 'The three encodings of the negatives that matter, on 8 bits. Only two\'s complement reaches -128, and only two\'s complement has one zero.', head: ['value', 'sign-magnitude', 'one\'s complement', 'two\'s complement'], rows: [
    ['-1', '10000001', '11111110', '11111111 = 0xFF'],
    ['-6', '10000110', '11111001', '11111010 = 0xFA'],
    ['-127', '11111111', '10000000', '10000001'],
    ['-128', 'unreachable (|N| > 127)', 'unreachable (range -127..+127)', '10000000 = 0x80'],
    ['zero', '00000000 and 10000000', '00000000 and 11111111', '00000000 only'],
  ] },
  { kind: 'para', text: 'The table\'s last two rows are the two\'s complement\'s whole sales pitch. Sign-magnitude and one\'s complement both double-book zero - $10000000$ and $11111111$ are arithmetic zeros wearing different costumes - which wastes a pattern and, worse, forces every adder to special-case it. Two\'s complement has exactly one zero, spends the saved pattern on $-128$, and keeps plain addition correct across the sign boundary. That is why every modern machine - x86, ARM, RISC-V - stores signed integers in two\'s complement, and why the naming in this book follows Bryant & O\'Hallaron\'s convention: $\\text{UMax}_w = 2^w - 1$, $\\text{TMin}_w = -2^{w-1}$, $\\text{TMax}_w = 2^{w-1} - 1$. The ranges are pinned for the four widths this shelf uses:' },
  { kind: 'table', caption: 'Signed and unsigned ranges by width. The asymmetry is structural: two\'s complement spends one more pattern below zero than above.', head: ['width w', 'TMin', 'TMax', 'UMax', 'patterns'], rows: [
    ['4', '-8', '7', '15', '16'],
    ['8', '-128', '127', '255', '256'],
    ['16', '-32,768', '32,767', '65,535', '65,536'],
    ['32', '-2,147,483,648', '2,147,483,647', '4,294,967,295', '4,294,967,296'],
  ] },
  { kind: 'figure', caption: 'The 8-bit signed number line: TMin -128 at 0x80, zero at 0x00, TMax +127 at 0x7F. One more negative than positive - the asymmetry seat 1.4 will meet again in floating-point ranges.', svg: cf13NumLineSvg() },
  { kind: 'callout', tone: 'insight', title: 'Why the asymmetry is not a bug', text: 'A width-$w$ two\'s-complement machine has $2^w$ patterns; zero spends one, leaving $2^w - 1$ nonzero values, which cannot split evenly into positives and negatives. Two\'s complement gives the extra one to the negative side: $|\\text{TMin}| = \\text{TMax} + 1$. The same asymmetry returns in seat 1.4 as floating-point\'s widest-versus-smallest gap - symmetric-looking systems hide an edge, and honest engineers name the edge.' },
  { kind: 'heading', text: 'The Signed Byte in Practice: Four Reads of One Pattern' },
  { kind: 'para', text: 'Everything in this lesson compresses into a single discipline: a byte is a pattern, and the reading is the contract. Take the pinned pattern $(10110100)_2$ and read it four ways. Unsigned: $128 + 32 + 16 + 4 = 180$. Sign-magnitude: the sign bit is 1 and the magnitude is $(0110100)_2 = 52$, so $-52$. One\'s complement: invert to $(01001011)_2 = 75$, so $-75$. Two\'s complement: $256 - 180 = 76$, so $-76$. Four readings, one pattern, four different values - and every bug this shelf will ever see in sign handling traces to mixing two of them in one sentence. The machine\'s actual contract, set at design time, is two\'s complement for signed integers and unsigned for everything else; the other two encodings survive in textbooks and in one niche (one\'s complement survives in old network checksum arithmetic, where the end-around carry is the point).' },
  { kind: 'example', title: 'Illustration 5. Convert the unsigned byte 180 to its signed two\'s-complement reading, then negate it back - the full round trip.', steps: [
    'Take the unsigned read: $(10110100)_2 = 180$.',
    'So, the signed read (top bit 1, negative): $2^8 - 180 = 76$ magnitude, value $-76$.',
    'Now, negate back by recipe: invert $(10110100)_2 \\to (01001011)_2$, add 1 $\\to (01001100)_2 = 76$.',
    'Check: the recipe\'s output $(01001100)_2$ is the magnitude byte, and re-negating it reproduces $(10110100)_2$ - the round trip closes.',
    'Hence $(10110100)_2$ is $180$ unsigned, $-76$ signed; its negation is $(01001100)_2$ - the two bytes sum to $256$, the complement identity at work.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the round trip is the drill', text: 'Negating twice must return the start - if your recipe does not close that loop on a fresh byte, you have the one\'s complement. The drill takes ten seconds and catches the single most common exam slip in this chapter; the exercises run it on four fresh bytes.' },
  { kind: 'heading', text: 'Width Planning: Choosing w for a Contract' },
  { kind: 'para', text: 'The range table is not trivia; it is the tool a designer reaches for when a contract names a bound. The drill: given the largest magnitude a value can reach, choose the width whose $\\text{TMax}$ clears it with room, and check the unsigned twin separately. Three pinned cases. A byte-quantized volume slider with 256 steps: 8 unsigned bits exactly ($\\text{UMax} = 255$, steps 0-255). A bank ledger in integer paise that must reach $\\pm 90$ lakh rupees ($9 \times 10^9$ paise): 32 signed bits only if the ceiling stays under $2^{31} - 1 = 2{,}147{,}483{,}647$ paise - about $\\text{Rs}\\ 21.4$ lakh rupees - so the honest answer is NO: 32 bits cannot hold 90 lakh rupees in paise, and the contract needs 64 bits ($\\text{TMax} = 9{,}223{,}372{,}036{,}854{,}775{,}807$). A 16-bit audio sample signed: $\\pm 32{,}767$ around zero - exactly the width every WAV file uses. Each case is the same three moves: bound, compare with $\\text{TMax}$ (or $\\text{UMax}$), pick the width that clears it.' },
  { kind: 'example', title: 'Illustration 6. Rule on the 32-bit paise ledger and compute the exact rupee ceiling it does allow.', steps: [
    'Take the bound: $90$ lakh rupees = $9{,}000{,}000\\,\\times\\,100 = 9\\times 10^8$ paise.',
    'Now, compare: $\\text{TMax}_{32} = 2{,}147{,}483{,}647$ paise $\\approx 2.147\\times 10^9$ paise.',
    'So, $9\\times 10^8 < 2.147\\times 10^9$ - the bound FITS: 32 signed bits holds up to about Rs 2.14 crore in paise.',
    'Check the honest edge: the earlier draft said 90 LAKH; 90 lakh paise would be Rs 90,000 - a units slip the compare catches immediately.',
    'Hence 32 bits clears Rs 90 lakh in paise with headroom to Rs 2.14 crore; beyond that, 64 bits - and the rule is always compare, never guess.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The units slip is the trap', text: 'The Illustration above quietly demonstrates the real-world failure: lakh vs crore vs paise vs rupees. Width planning is arithmetic, but the inputs are contracts written in human units - convert them to the ledger\'s smallest unit first, then compare. Every overflow incident this shelf will study (the Cryptography and Operating Systems books both carry cases) began as a units slip, not a bit-math slip.' },
]
