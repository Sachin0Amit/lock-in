

/* ------------------------------------------------------------------ */
/* SVG builders for seat 1.2 'Number Base Conversions: the Honest      */
/* Craft'. Self-contained: no cross-file imports. cf12FracLadderSvg    */
/* is defined here for use later in this lesson (fraction section).    */
/* ------------------------------------------------------------------ */

function cf12LadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  // The pinned ladder: (dividend, quotient, remainder) per rung.
  const rows: { n: number; q: number; bit: number }[] = [
    { n: 183, q: 91, bit: 1 },
    { n: 91, q: 45, bit: 1 },
    { n: 45, q: 22, bit: 1 },
    { n: 22, q: 11, bit: 0 },
    { n: 11, q: 5, bit: 1 },
    { n: 5, q: 2, bit: 1 },
    { n: 2, q: 1, bit: 0 },
    { n: 1, q: 0, bit: 1 },
  ]
  const p: string[] = []
  p.push(
    '<svg viewBox="0 0 680 432" role="img" aria-label="Division ladder converting decimal 183 to binary 10110111: eight rows each dividing by 2, the remainder column pinned on the right and read bottom to top" font-family="ui-sans-serif, system-ui, sans-serif">'
  )
  p.push(
    `<defs><marker id="cf12a-arm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${muted}"/></marker>` +
      `<marker id="cf12a-ara" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${accent2}"/></marker></defs>`
  )
  p.push(
    `<text x="28" y="30" font-size="14" font-weight="600" fill="${ink}">(183)₁₀ ÷ 2, one rung per row — the quotient feeds the next rung</text>`
  )
  // connectors first, so the boxes paint over the arrow tails
  for (let i = 0; i < rows.length - 1; i++) {
    const x = 28 + i * 34
    const y = 60 + i * 38
    p.push(
      `<line x1="${x + 28}" y1="${y + 26}" x2="${x + 59}" y2="${y + 36}" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12a-arm)"/>`
    )
  }
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const x = 28 + i * 34
    const y = 60 + i * 38
    p.push(
      `<rect x="${x}" y="${y}" width="56" height="26" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="${x + 28}" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">${r.n}</text>`
    )
    p.push(
      `<text x="${x + 66}" y="${y + 17}" font-size="13"><tspan fill="${muted}">÷ 2 = </tspan><tspan fill="${ink}" font-weight="600">${r.q}</tspan></text>`
    )
    p.push(
      `<rect x="480" y="${y}" width="32" height="26" rx="6" fill="${accent2}" fill-opacity="0.15" stroke="${accent2}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="496" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="700" fill="${accent2}">${r.bit}</text>`
    )
  }
  p.push(`<text x="496" y="48" text-anchor="middle" font-size="12" fill="${muted}">remainders</text>`)
  p.push(`<line x1="536" y1="346" x2="536" y2="60" stroke="${accent2}" stroke-width="1.6" marker-end="url(#cf12a-ara)"/>`)
  p.push(`<text x="548" y="70" font-size="12" fill="${muted}">LSB</text>`)
  p.push(`<text x="548" y="344" font-size="12" fill="${muted}">MSB</text>`)
  p.push(
    `<text x="556" y="202" text-anchor="middle" font-size="12" fill="${accent2}" transform="rotate(-90 556 202)">read upward</text>`
  )
  p.push(
    `<rect x="28" y="372" width="620" height="36" rx="8" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.4"/>`
  )
  p.push(
    `<text x="338" y="394" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">Read the remainder column bottom to top: 1 0 1 1 0 1 1 1 → (10110111)₂</text>`
  )
  p.push('</svg>')
  return p.join('')
}

function cf12FracLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  // The 0.625 multiplication ladder: fraction, product, integer bit.
  const rows: { f: string; prod: string; take: number }[] = [
    { f: '0.625', prod: '1.25', take: 1 },
    { f: '0.25', prod: '0.50', take: 0 },
    { f: '0.50', prod: '1.00', take: 1 },
  ]
  const p: string[] = []
  p.push(
    '<svg viewBox="0 0 680 276" role="img" aria-label="Multiplication ladder converting decimal 0.625 to binary 0.101: multiply the fraction by 2 each row, take the integer part as the next bit, stop when the fraction reaches zero" font-family="ui-sans-serif, system-ui, sans-serif">'
  )
  p.push(
    `<defs><marker id="cf12f-arm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${muted}"/></marker>` +
      `<marker id="cf12f-ara" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${accent2}"/></marker></defs>`
  )
  p.push(
    `<text x="28" y="30" font-size="14" font-weight="600" fill="${ink}">(0.625)₁₀ × 2, one rung per row — the integer part falls out as the next bit</text>`
  )
  // connectors: fraction box i feeds fraction box i+1, then the stop terminal
  for (let i = 0; i < rows.length - 1; i++) {
    const x = 28 + i * 34
    const y = 56 + i * 42
    p.push(
      `<line x1="${x + 36}" y1="${y + 28}" x2="${x + 68}" y2="${y + 39}" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12f-arm)"/>`
    )
  }
  p.push(
    `<line x1="132" y1="168" x2="170" y2="179" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12f-arm)"/>`
  )
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const x = 28 + i * 34
    const y = 56 + i * 42
    p.push(
      `<rect x="${x}" y="${y}" width="72" height="28" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="${x + 36}" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">${r.f}</text>`
    )
    p.push(
      `<text x="${x + 82}" y="${y + 18}" font-size="13"><tspan fill="${muted}">× 2 = </tspan><tspan fill="${ink}" font-weight="600">${r.prod}</tspan><tspan fill="${accent2}"> → take ${r.take}</tspan></text>`
    )
    p.push(
      `<rect x="480" y="${y + 1}" width="32" height="26" rx="6" fill="${accent2}" fill-opacity="0.15" stroke="${accent2}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="496" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="700" fill="${accent2}">${r.take}</text>`
    )
  }
  p.push(
    `<rect x="130" y="182" width="88" height="28" rx="6" fill="none" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>`
  )
  p.push(`<text x="174" y="200" text-anchor="middle" font-size="12" fill="${muted}">0.00 — stop</text>`)
  p.push(`<text x="496" y="46" text-anchor="middle" font-size="12" fill="${muted}">integer bit</text>`)
  p.push(`<line x1="536" y1="60" x2="536" y2="172" stroke="${accent2}" stroke-width="1.6" marker-end="url(#cf12f-ara)"/>`)
  p.push(
    `<text x="556" y="116" text-anchor="middle" font-size="12" fill="${accent2}" transform="rotate(90 556 116)">read downward</text>`
  )
  p.push(
    `<rect x="28" y="222" width="620" height="36" rx="8" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.4"/>`
  )
  p.push(
    `<text x="338" y="244" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The fraction hits 0 — exact: read the bits top to bottom, 1 0 1 → (0.101)₂</text>`
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks12a: Block[] = [
  { kind: 'heading', text: 'Positional Notation: the Deal Every Base Signs' },
  {
    kind: 'para',
    text: String.raw`Hardware keeps its promises with only two voltage levels, as the previous lesson argued. But human arithmetic wants infinitely many numbers: one cookie, two cookies, a hundred cookies. The bridge between the two is not a device. It is an agreement — *positional notation* — and your hand signed that agreement long ago: the mathematics shelf's *Arithmetic and Number Systems* met it first, as pure bookkeeping. This lesson is the hardware meeting. So here is the deal. A **base** (also called the **radix**) is a whole number $r \\ge 2$ that fixes how many digit symbols the system owns — how many crayons are in the box. Base ten owns the ten symbols $0$ through $9$. Base two owns only $0$ and $1$, which is why it is the base the wire speaks: two levels, two digits, one deal. Base sixteen borrows the letters $A$ through $F$ to stand for the values ten through fifteen, giving programmers a digit inventory roomy enough to carry memory dumps without drowning in ones and zeros.`,
  },
  {
    kind: 'para',
    text: String.raw`Every base signs the same deal, in two parts. **Part one — the digit shelf:** a numeral in base $r$ is a finite string of digits $d_{n-1}\,d_{n-2}\,\\ldots\,d_1\,d_0$, and every digit must obey $0 \\le d_i \\le r-1$. No symbol from outside the shelf ever appears — a base is like a crayon box, and you may only draw with the crayons inside. **Part two — the weights:** the string is worth the sum of each digit times its place value $r^i$, places counted from the right starting at zero. The subscript in $(N)_r$ names which deal the digits signed, and it is never decoration: the pencil marks $10110111$ name one value as a binary numeral and quite another as a decimal one. Leading zeros are free — $(0101)_2$ and $(101)_2$ are the same number — because a zero digit contributes nothing wherever it stands. The rightmost place always carries weight $r^0 = 1$, so the rightmost digit is the **least significant** (it counts the least) and the leftmost in view is the **most significant** (it counts the most). The table below lays out the weights the three working bases of this chapter sign up to, fifth place down to the ones place.`,
  },
  {
    kind: 'equation',
    latex: String.raw`N \;=\; d_{n-1}\, r^{n-1} \;+\; d_{n-2}\, r^{n-2} \;+\; \\cdots \;+\; d_1\, r \;+\; d_0 \;=\; \\sum_{i=0}^{n-1} d_i\, r^{i}`,
    note: String.raw`The deal, part two: digits stay below $r$, each place carries weight $r^i$, places counted from the right.`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'base (radix)',
        def: String.raw`how many digit symbols a positional system owns: the number $r$. Every digit of a base-$r$ numeral lies in $0, 1, \\ldots, r-1$. Base two is the native tongue of digital hardware.`,
      },
      {
        term: 'positional notation',
        def: String.raw`the deal that a digit's worth depends on its place: $N = \\sum d_i\, r^i$. The same digit shapes carry different values under different bases.`,
      },
      {
        term: 'place value (weight)',
        def: String.raw`the factor $r^i$ attached to place $i$, counted from the rightmost place $i = 0$. In binary the weights run $1, 2, 4, 8, 16, \\ldots$ — each place twice the one before.`,
      },
      {
        term: 'least / most significant digit',
        def: String.raw`the rightmost digit, weighted $r^0 = 1$ — the first thing the division ladder pulls out — and the leftmost digit in view, weighted largest, the last thing it pulls out.`,
      },
    ],
  },
  {
    kind: 'table',
    caption: String.raw`Place values $r^i$ for the three working bases of this chapter, fifth place down to the ones place.`,
    head: ['place $i$', '$r = 2$', '$r = 10$', '$r = 16$'],
    rows: [
      ['$r^4$', '16', '10,000', '65,536'],
      ['$r^3$', '8', '1,000', '4,096'],
      ['$r^2$', '4', '100', '256'],
      ['$r^1$', '2', '10', '16'],
      ['$r^0$', '1', '1', '1'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — how many numbers the places can hold',
    text: String.raw`Look down the table and a counting rule falls out. A numeral with $n$ places in base $r$ can hold at most $r^n$ different values, $0$ through $r^n - 1$ — like a row of boxes, $n$ boxes with $r$ possible fillings each. Eight binary places top out at $2^8 = 256$ values. Sixteen top out at $2^{16} = 65{,}536$. So the all-ones sixteen-bit word $(1111111111111111)_2$ is exactly $65{,}535$, and a byte that has run out of room has nowhere to go but into a carry. Now read across a row instead, and the radix shows itself as the growth from place to place: weights double per step in base two, grow tenfold in base ten, multiply by sixteen in base sixteen. This one line of the deal is why register widths, not wishes, decide how big a number hardware can hold.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: String.raw`Definition — positional notation in base $r$`,
    text: String.raw`A base-$r$ positional system writes a natural number $N$ as a digit string $d_{n-1}\,\\ldots\,d_1\,d_0$ with (i) $0 \\le d_i \\le r-1$ for every place $i$, and (ii) $N = \\sum_{i=0}^{n-1} d_i\, r^i$. In five-year-old words: write the number using only the digits your base owns, and let each digit count only its own place's worth. Both clauses are load-bearing. Clause (i) is a built-in error detector: a $9$ inside a binary numeral, an $8$ inside an octal one, or a $G$ inside a hexadecimal one is not a number at all — it is a typo, and everything built on it inherits the lie. Clause (ii) is the conversion engine: every algorithm in this lesson is clause (ii) read in one direction or the other.`,
  },
  { kind: 'heading', text: 'Decimal to Binary: the Division Ladder' },
  {
    kind: 'para',
    text: String.raw`Part two of the deal tells us exactly what a conversion must find: digits $d_7\,\\ldots\,d_0$ with $(183)_{10} = \\sum_{i} d_i\, 2^i$. Could you guess eight bits and hope? That would be misery. Let division do the digging instead. Here is the trick. Ask one tiny question: what does the number leave behind when it is cut in half? In math words: read the weighted sum modulo $2$. Every term of $\\sum d_i\, 2^i$ except the last carries at least one factor of two. So when the number is divided by $2$, all of that folds into the quotient, and the remainder can only be $d_0$ itself. One division buys exactly one digit: the ones-bit, the least significant bit, whether the whole number is odd or even. And the quotient left over is the old number with its last digit sliced off, so the identical question can be asked of it again. Ask it again and again. That is the **division ladder**: every rung divides the previous quotient by $2$ and pins the remainder to its right. Nothing else is permitted — no subtraction, no guessing: each rung is one division whose quotient continues downward and whose remainder joins the answer.`,
  },
  {
    kind: 'para',
    text: String.raw`The ladder runs on three rules of craft. Rule one: divide only the quotient. Never fold a remainder back into the next division; the remainders are the product, not an ingredient. Rule two: stop only when the quotient reaches $0$. A ladder stopped early has not finished writing the number. The process always stops, because each quotient is strictly smaller than the last; $183$ needs exactly eight rungs, which the weights predicted all along — $2^7 = 128 \\le 183 < 256 = 2^8$ fixes an eight-bit answer. Rule three is where every beginner stumbles: remainders are produced least significant first, but numerals are written most significant first. The bit computed first is the bit written last, so the pinned remainder column must be read bottom to top. Copy it downward in production order instead and you get the mirror image $(11101101)_2$ — and nothing about those pencil marks looks wrong. That is precisely why the check-back culture of the next section exists. Figure 1 draws the full ladder for $183$ as a staircase: one row per division, each row stepping right under its own quotient, every remainder pinned, and the read-upward arrow collecting the answer.`,
  },
  {
    kind: 'figure',
    caption: String.raw`Figure 1. The division ladder for $(183)_{10}$: eight rows, each row dividing the quotient of the row above by $2$, with the remainder pinned in the right-hand column. Read the column bottom to top and it spells $(10110111)_2$.`,
    svg: cf12LadderSvg(),
  },
  {
    kind: 'derivation',
    title: 'Why the remainders are the digits',
    statement: String.raw`Let $(N)_{10} = \\sum_{i=0}^{n-1} d_i\, 2^i$ be a decimal number waiting for its binary digits $d_i \\in \{0, 1\}$. Two little facts about one division build the whole conversion.`,
    steps: [
      {
        label: 'Split the weighted sum at the ones place',
        formula: String.raw`N \;=\; 2\\Bigl(\\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}\\Bigr) \;+\; d_0`,
        explanation: String.raw`Every term with $i \\ge 1$ owns at least one factor of $2$. Only $d_0 \\cdot 2^0 = d_0$ stands alone. Pull one factor of $2$ out of the tall part, and the lonely digit is all that is left outside the bracket.`,
      },
      {
        label: 'The remainder is the last digit',
        formula: String.raw`N \\bmod 2 \;=\; d_0`,
        explanation: String.raw`The bracketed sum is a whole number, so modulo $2$ it vanishes completely. What remains is exactly $d_0$: the ones-bit, the parity of $N$. Even numbers end in $0$; odd numbers end in $1$.`,
      },
      {
        label: 'The quotient is the shift',
        formula: String.raw`\\Bigl\\lfloor N/2 \\Bigr\\rfloor \;=\; \\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}`,
        explanation: String.raw`Throw away the remainder and every surviving place moves one step down: $d_1$ moves onto the ones place, $d_2$ onto the twos. The quotient is the old numeral with its rightmost digit deleted — the right shift that hardware performs with wires.`,
      },
      {
        label: 'Iterate until the quotient is empty',
        formula: String.raw`d_k \;=\; \\Bigl\\lfloor N / 2^{k} \\Bigr\\rfloor \\bmod 2`,
        explanation: String.raw`Use the two facts again on each new quotient, and you peel $d_1$, then $d_2$, and so on up the places. It must stop: the quotients $183 \\to 91 \\to 45 \\to 22 \\to 11 \\to 5 \\to 2 \\to 1 \\to 0$ only shrink, and a shrinking list of whole numbers reaches $0$ after finitely many steps.`,
      },
    ],
    result: String.raw`The ladder gives $d_0$ first and the highest digit last; the remainder column, read bottom to top, is the binary numeral of $N$.`,
  },
  {
    kind: 'para',
    text: String.raw`The derivation also explains the staircase's shape in Figure 1. After $k$ rungs, the quotient sitting at the left of row $k$ is exactly $\\lfloor N / 2^k \\rfloor$, and the pinned column so far reads $d_{k-1}\,\\ldots\,d_1\,d_0$ from the bottom up. So each rung is a small claim about the same number, viewed one place lower. The ladder never changes the value — it only re-homes it, trading a ones-digit for a shorter numeral at every step. That promise is what makes the ladder trustworthy. Nothing is estimated. Nothing is carried. Every rung is one division and one odd-or-even check. And the whole eight-rung structure for $183$ can be checked by eye against the pinned remainders $1, 1, 1, 0, 1, 1, 0, 1$.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 1. Convert $(183)_{10}$ to binary with the division ladder.`,
    steps: [
      String.raw`Take the first rung: $183 = 2 \\times 91 + 1$ — quotient $91$, pinned remainder $1$. That $1$ is $d_0$, the ones-bit.`,
      String.raw`So, keep dividing the quotient and nothing else: $91 = 2 \\times 45 + 1$, then $45 = 2 \\times 22 + 1$, $22 = 2 \\times 11 + 0$, $11 = 2 \\times 5 + 1$, $5 = 2 \\times 2 + 1$, $2 = 2 \\times 1 + 0$.`,
      String.raw`Now, the quotient is $1$; the last rung $1 = 2 \\times 0 + 1$ pins the final remainder and the ladder stops at quotient $0$ — eight rungs, eight bits, exactly as the weights predicted.`,
      String.raw`Hence read the pinned column bottom to top: $1\,0\,1\,1\,0\,1\,1\,1$, so $(183)_{10} = (10110111)_2$. The first remainder is the rightmost bit of the answer, the last remainder its leftmost.`,
      String.raw`Check against part two of the deal: the ones of $(10110111)_2$ sit on weights $128, 32, 16, 4, 2, 1$, and $128 + 32 + 16 + 4 + 2 + 1 = 183$ — the starting number, back again.`,
    ],
    answer: String.raw`$(183)_{10} = (10110111)_2$`,
  },
  { kind: 'heading', text: 'Binary to Decimal: the Weighted Sum' },
  {
    kind: 'para',
    text: String.raw`The trip back needs no cleverness at all, because part two of the deal *is* the algorithm. To weigh a binary numeral, multiply every digit by its place value and add the products. The ladder hid the digits inside a chain of quotients; the weighted sum simply puts them back on display. The craft is bookkeeping. For an eight-bit numeral, eight small products are pleasant mental arithmetic. But the sixteen-bit words that real registers carry make sixteen products — and sixteen products invite slips, so professionals weigh in chunks: four bits at a time, each chunk's place value pulled out front. There is also a beautifully compact mental motion called **Horner's scheme** — a way of weighing that keeps only one running number: start at the leading digit, then for each following bit double what you have and add the bit. It uses only doubling and adding. It reads the numeral in the natural left-to-right order. And it is exactly the division ladder run backward — watch the doubling chain pass through the very quotients the ladder produced.`,
  },
  {
    kind: 'para',
    text: String.raw`The chunked weighing deserves a little setup, because it previews the compression tricks waiting later in this lesson. A **nibble** is four bits — a small, friendly handful. It spans places $2^3$ down to $2^0$ and can weigh at most $8 + 4 + 2 + 1 = 15$: exactly the reach of one hexadecimal digit. So a sixteen-bit word splits into four nibbles, and the word's value is four products instead of sixteen — same sum, a quarter of the arithmetic. Group three bits at a time instead, and the same word reads as octal digits, each worth a power of eight. The illustration below weighs a full register word two ways and reads it in both compressed dialects. Three independent readings agreeing on one value is the strongest cheap evidence a conversion can offer.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 2. Convert $(10110111)_2$ to decimal by the weighted sum.`,
    steps: [
      String.raw`Take the places one at a time from the big end: the bits $1\,0\,1\,1\,0\,1\,1\,1$ sit on weights $128, 64, 32, 16, 8, 4, 2, 1$.`,
      String.raw`So, $(10110111)_2 = 1 \\cdot 128 + 0 \\cdot 64 + 1 \\cdot 32 + 1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1$.`,
      String.raw`Now collect the nonzero weights only: $128 + 32 + 16 + 4 + 2 + 1 = 183$.`,
      String.raw`Check by Horner's doubling: start at the leading $1$, then double-and-add across the row — $1 \\to 2 \\to 5 \\to 11 \\to 22 \\to 45 \\to 91 \\to 183$ — precisely the ladder's quotient column read upward, capped by the starting number.`,
      String.raw`Hence $(10110111)_2 = (183)_{10}$, the same endpoint Illustration 1 reached from the other direction.`,
    ],
    answer: String.raw`$(10110111)_2 = (183)_{10}$`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 3. Weigh a full register word: $(1101001011110101)_2$.`,
    steps: [
      String.raw`Take the sixteen bits in nibbles to keep the products few: $1101 \;|\; 0010 \;|\; 1111 \;|\; 0101$.`,
      String.raw`So, weigh each nibble at its hexadecimal place value: $1101$ is $13 \\times 4096 = 53248$; $0010$ is $2 \\times 256 = 512$; $1111$ is $15 \\times 16 = 240$; $0101$ is $5 \\times 1 = 5$.`,
      String.raw`Now add the four products: $53248 + 512 + 240 + 5 = 54005$.`,
      String.raw`Check by reading the same nibbles as hex digits $D, 2, F, 5$: $(D2F5)_{16}$ weighs $13 \\cdot 4096 + 2 \\cdot 256 + 15 \\cdot 16 + 5$ — the identical sum, digit for digit.`,
      String.raw`Check once more as octal triples, $1\;101\;001\;011\;110\;101$: grouped three bits at a time the word reads $(151365)_8$, and regrouping is pure bookkeeping — no bit is asked to change its value.`,
      String.raw`Hence $(1101001011110101)_2 = (54005)_{10} = (D2F5)_{16} = (151365)_8$: one value, three costumes, all fitting the same sixteen bits.`,
    ],
    answer: String.raw`$(1101001011110101)_2 = (54005)_{10} = (D2F5)_{16} = (151365)_8$`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'nibble',
        def: String.raw`four bits treated as one small chunk, spanning places $2^3$ down to $2^0$. A nibble weighs $0$ through $15$ — exactly the reach of one hexadecimal digit.`,
      },
      {
        term: "Horner's scheme",
        def: String.raw`weighing a positional numeral left to right: start at the leading digit, then for each following digit multiply the running value by the base and add the digit. In binary this is just double-and-add.`,
      },
      {
        term: 'weighted sum',
        def: String.raw`part two of the deal in action: the sum of digit times place value over every place — the definitive decimal reading of any base-$r$ numeral.`,
      },
      {
        term: 'check-back',
        def: String.raw`the standing habit of checking a conversion by traveling back along a different road before you trust it.`,
      },
    ],
  },
  {
    kind: 'para',
    text: String.raw`That habit — the **check-back**, checking a conversion by traveling back — is the culture of this section, and it is a rule, not a trick. Every conversion in this chapter, and every conversion you will ever run on a memory dump, a subnet mask, or a color code, earns trust by traveling back. A decimal-to-binary ladder is believed when the weighted sum returns the starting number. A hexadecimal numeral is believed when its bits regroup to exactly the binary it claims to compress. Why does this work so well? The two directions are genuinely independent. The ladder looks only at odd-or-even checks and quotients. The weighted sum looks only at place values. So a mistake would have to be extraordinarily disciplined to survive both — and the common mistakes are not. Transposed bits, dropped zeros, and the mirror-image remainder column of Figure 1 all die on the return trip. When a check-back disagrees, do not average the two answers. Do not squint harder at the first one. Rerun both from scratch: one of them is wrong, and you do not yet know which. The honest status of any conversion you have not checked back is a single word: unverified.`,
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      String.raw`Convert there and back: ladder one way, weigh the other, and demand the same numeral from both.`,
      String.raw`Check the digit inventory on sight: $9$ in binary, $8$ in octal, $G$ in hexadecimal — any of these means the work above them is already wrong.`,
      String.raw`Keep the pinned remainders. They are the evidence a doubtful check-back will be compared against.`,
      String.raw`Weigh a short word both chunked and unchunked when time allows: two layouts, one sum.`,
      String.raw`When a ladder and a weighing disagree, rerun both from scratch. Never patch one to match the other.`,
    ],
  },
]


// part-dld12-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall; the
// LANG RUN 1 micro-chunk precedent hands the chunk to the orchestrator).
// Sections 4-6 of lesson 1.2 'Number Base Conversions: the Honest Craft'.

function cf12GroupingSvg(): string {
  const W = 620, H = 210
  const bits = '1101001011110101'.split('')
  const cell = 34, x0 = 60, y0 = 30
  const cells = bits.map((b, i) => {
    const x = x0 + i * cell
    return `<rect x="${x}" y="${y0}" width="30" height="28" rx="3" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-opacity="0.7"/>` +
      `<text x="${x + 15}" y="${y0 + 19}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>`
  }).join('')
  // octal triples: 1 101 001 011 110 101  (grouped from the right)
  const octGroups = [['1', 0, 1], ['101', 1, 3], ['001', 4, 3], ['011', 7, 3], ['110', 10, 3], ['101', 13, 3]] as [string, number, number][]
  const oct = octGroups.map(([g, s]) => {
    const x = x0 + s * cell, w = (g === '1' ? 1 : 3) * cell - 4
    return `<rect x="${x}" y="${y0 + 62}" width="${w}" height="26" rx="3" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-opacity="0.7"/>` +
      `<text x="${x + w / 2}" y="${y0 + 80}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${g}</text>`
  }).join('')
  const octLabels = ['1', '5', '1', '3', '6', '5'].map((d, i) => {
    const g = octGroups[i], x = x0 + g[1] * cell + ((g[2] * cell - 4) / 2)
    return `<text x="${x}" y="${y0 + 101}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">${d}</text>`
  }).join('')
  // hex quads: 1101 0010 1111 0101 -> D 2 F 5
  const hexGroups = [[0, 4], [4, 4], [8, 4], [12, 4]]
  const hexbits = ['1101', '0010', '1111', '0101'], hexdig = ['D', '2', 'F', '5']
  const hex = hexGroups.map(([s, w], i) => {
    const x = x0 + s * cell
    return `<rect x="${x}" y="${y0 + 122}" width="${w * cell - 4}" height="26" rx="3" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-opacity="0.7"/>` +
      `<text x="${x + (w * cell - 4) / 2}" y="${y0 + 140}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${hexbits[i]}</text>` +
      `<text x="${x + (w * cell - 4) / 2}" y="${y0 + 166}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#059669">${hexdig[i]}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="One 16-bit word split into octal triples reading 151365 and hex quads reading D2F5">` +
    `<text x="${x0}" y="${y0 - 8}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the word, bit by bit</text>` +
    `<text x="${x0}" y="${y0 + 58}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">groups of 3 -> octal</text>` +
    `<text x="${x0}" y="${y0 + 118}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">groups of 4 -> hex</text>` +
    cells + oct + octLabels + hex + `</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Fractions: the Multiplication Ladder' },
  { kind: 'para', text: 'Whole numbers convert downward by division. The division ladder did that. Fractions use the other move: multiplication. To turn a fraction into base $r$, multiply it by $r$, again and again. Each product\u2019s integer part is the next digit. The leftover fraction feeds the next round. The direction is the mirror of the ladder - the digits come out *after* the point, in order: first multiplication, first digit. And the method stays honest the same way: every step is checkable. This lesson\u2019s first meeting with the multiplication ladder is also the library\u2019s first meeting with a hard fact: **not every decimal fraction terminates in binary.** To **terminate** means to stop, once and for all.' },
  { kind: 'example', title: 'Illustration 4. Walk the multiplication ladder for $0.625$ and watch it stop.', steps: [
    'Take the first rung: $0.625 \\times 2 = 1.25$. Integer part 1, so the first binary digit is 1; $0.625 \\to 0.101$ has begun.',
    'Now, the leftover part: $0.25 \\times 2 = 0.5$. Integer part 0, next digit 0.',
    'So, $0.5 \\times 2 = 1.0$. Integer part 1, next digit 1 - and the fraction is now exactly zero, so the ladder stops.',
    'Hence $(0.625)_{10} = (0.101)_2$ exactly - and it checks, since $0.101_2 = 1/2 + 1/8 = 5/8 = 0.625$.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The ladder that never ends', text: 'Some ladders never stop. Try $0.4$: the products run $0.8, 1.6, 1.2, 0.4$, and the fractional part is back where it started. The digit pattern $0110$ repeats forever, so $(0.4)_{10} = (0.0110\\,0110\\ldots)_2$ with period 0011. Likewise $(0.7)_{10} = (0.1011\\,0011\\,0011\\ldots)_2$. Why? A decimal that stops needs a denominator that is a power of two, and $2/5$ and $7/10$ carry fives. So binary usually cannot stop where decimal stopped. Park this fact carefully: seat 1.4\u2019s whole story - why $0.1 + 0.2 \\ne 0.3$ inside a computer - grows from exactly this ladder.' },
  { kind: 'formula', name: 'The multiplication ladder (base r)', latex: 'd_{-1}d_{-2}\\ldots \\text{ of } 0.f:\\quad d_{-k} = \\lfloor r \\cdot f_{k-1} \\rfloor,\\quad f_k = r \\cdot f_{k-1} - d_{-k}', note: 'multiply the fraction by r; the integer part that falls out is the next digit; carry on with what remains; stop at 0, or when the pattern repeats' },

  { kind: 'heading', text: 'Octal and Hexadecimal: Binary in Compression' },
  { kind: 'para', text: 'Binary is honest, but honest strings get long. Long strings are hard to read, hard to copy, easy to mistype. The fix is not a new system - it is a compression of the same one. Compression just means packing the same digits into fewer symbols. Because $8 = 2^3$ and $16 = 2^4$, every octal digit is exactly three binary digits and every hex digit is exactly four. No rounding. No loss. A perfect one-to-one repackaging. To go from binary to octal, split the bits into groups of three from the right (pad the leftmost group with leading zeros as needed) and read each group as one octal digit; to go to hex, split into fours. Going back is the same move in reverse: expand each digit to its 3- or 4-bit group. Nothing else is involved - and that is why the chapter calls the craft honest: every conversion above is reversible by construction.' },
  { kind: 'figure', caption: 'The grouping board. One 16-bit word, 1101001011110101. Split into triples for octal: (1 101 001 011 110 101 -> 151365). Split into quads for hex: (1101 0010 1111 0101 -> D2F5). Both readings name the same number.', svg: cf12GroupingSvg() },
  { kind: 'example', title: 'Illustration 5. Repackage the ladder\'s own result: $(10110111)_2$ in octal and hex.', steps: [
    'Take the word and sort it from the right in threes: $10\\,110\\,111 \\to$ pad it to $010\\,110\\,111$.',
    'So, read each triple: $010 = 2$, $110 = 6$, $111 = 7$, giving $(267)_8$.',
    'Now, sort again in fours: $1011\\,0111$, and read each quad: $1011 = B$, $0111 = 7$, giving $(B7)_{16}$.',
    'Check back to decimal: $(267)_8 = 2 \\times 64 + 6 \\times 8 + 7 = 183$ and $(B7)_{16} = 11 \\times 16 + 7 = 183$.',
    'Hence one number, three costumes: $(10110111)_2 = (267)_8 = (B7)_{16} = (183)_{10}$ - and the two short forms were read straight off the bits, no division ladder needed.',
  ] },
  { kind: 'para', text: 'The same compression works on *decimal* results too. Meet the chapter\u2019s three witnesses - all pinned, all exact: $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, and $(2026)_{10} = (11111101010)_2 = (3752)_8 = (7EA)_{16}$. Now look how small hex makes things. The 16-bit word of the figure shrinks to four characters: $(1101001011110101)_2 = (54005)_{10} = (151365)_8 = (D2F5)_{16}$. Once you can read hex, the long forms start to feel like copying one letter at a time - and hex like reading whole words.' },

  { kind: 'heading', text: 'Hexadecimal Hands On' },
  { kind: 'para', text: 'Hex now gets a hands-on section of its own. From chapter 2 onward this book writes machine patterns in hex without apology, so you want your hands on it early. The alphabet runs 0-9, then A-F carrying 10-15: A means ten, B means eleven, up to F for fifteen. The place weights are the powers of sixteen: $16^0 = 1$, $16^1 = 16$, $16^2 = 256$, $16^3 = 4{,}096$, $16^4 = 65{,}536$. Reading is the weighted sum you already own. Writing is the division ladder, dividing by 16. Two checks make hex work safe. First, each hex digit must unpack to exactly four bits - memorize the sixteen quads once, and the system reads itself. Second, any hex number\u2019s last digit alone tells you the value mod 16.' },
  { kind: 'example', title: 'Illustration 6. Read $(F2E9)_{16}$ as a decimal number, then as bits.', steps: [
    'Take the weights: $F2E9 = F \\times 16^3 + 2 \\times 16^2 + E \\times 16 + 9$.',
    'So, substitute the letter values: $15 \\times 4{,}096 + 2 \\times 256 + 14 \\times 16 + 9 = 61{,}440 + 512 + 224 + 9$.',
    'Now, add: $61{,}440 + 512 = 61{,}952$; $+ 224 = 62{,}176$; $+ 9 = 62{,}185$.',
    'Check the unpacking: $F = 1111$, $2 = 0010$, $E = 1110$, $9 = 1001$, so $(F2E9)_{16} = (1111\\,0010\\,1110\\,1001)_2$.',
    'Hence $(F2E9)_{16} = (62{,}185)_{10} = (1111001011101001)_2$ - and the bits repack into octal as $17\\,135\\,121 \\to (171351)_8$ if ever needed.',
  ] },
  { kind: 'para', text: 'Why do programmers reach for hex rather than octal on modern machines? Width matching. Memory is organized in bytes of 8 bits, and 4 fits inside 8 evenly: one byte is exactly two hex digits, a 16-bit word is four, a 32-bit word is eight. Octal\u2019s three-bit groups fit 8 only every third byte, so octal survives in niches (file permissions on Unix-like systems, where 9 permission bits form three octal digits) while hex became the shared language. The compression is the same craft either way - only the group width differs - and seat 1.6\u2019s ASCII tables will hand you your first real hex vocabulary: the letter codes 41 through 5A that every later book assumes you can read.' },
  { kind: 'heading', text: 'The Craft Under Pressure: Three Awkward Numbers' },
  { kind: 'para', text: 'A craft shows what it is really made of under pressure. For conversions, the pressure case is the awkward number: powers of the base, all-ones patterns, and values sitting just one under a place weight. Three witnesses, all pinned, each chosen because a hurried converter gets it wrong. First, the all-ones pattern: $(1111111111111111)_2$ reads $(65{,}535)_{10}$, $(177777)_8$, and $(FFFF)_{16}$. The honest shortcut: see it as $2^{16} - 1$. That is why seat 1.3 will meet the same pattern as the byte for $-1$. Second, the one-under witness: $(2026)_{10} = (11111101010)_2$ - eleven bits, seven ones, a word whose hex spelling $(7EA)_{16}$ hides all that texture. Compression trades readability of structure for small size. Both readings are still the same number.' },
  { kind: 'para', text: 'Third, the double-digits witness: $(183)_{10}$ reads $(267)_8$. Notice: the octal digits 2, 6, 7 are exactly the three-bit groups $010, 110, 111$. Nothing in the octal spelling hints at decimal 183 - which is precisely why the **check-back** habit exists. The exercises at this lesson\u2019s end repeat every one of these patterns on fresh pinned numbers. And the quiz asks the bigger question: not "what is the conversion" but "which route is honest" - because the shelf\u2019s later books assume you can convert under exam pressure, not just with the ladder printed beside you.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\u2019s Digital Logic section asks base conversions three ways. Straight conversion - fast, no trap. Grouping - octal/hex from binary and back. And the count question: "how many bits does X need in base Y?" The answer is $\\lfloor \\log_Y X \\rfloor + 1$, unless X is exactly a power of Y. Every route in this lesson feeds one of those three. Memorize the count formula\u2019s edge case too: $2^{10} = 1{,}024$ needs exactly 10 bits in binary, 4 digits in decimal, and $\\log_2 1024 = 10$ exact.' },

  { kind: 'heading', text: 'When the Ladder Never Lands: Repeating Fractions' },
  { kind: 'para', text: 'The multiplication ladder keeps a secret, and every converter learns it the hard way: most decimal fractions never terminate in binary. The clean witness is $(0.625)_{10}$. Multiply, and the ladder lands exactly: $0.625 \\times 2 = 1.25$ (bit 1), $0.25 \\times 2 = 0.5$ (bit 0), $0.5 \\times 2 = 1.0$ (bit 1, done). That gives $(0.101)_2$, and the check-back $1/2 + 1/8 = 5/8$ confirms it - exact, with no residue. The awkward witness is $(0.4)_{10}$. The same ladder runs $0.4 \\to 0.8 \\to 0.6 \\to 0.2 \\to 0.4$, and the moment the working fraction returns to a value you have already seen, the bits have started to repeat: $(0.4)_{10} = (0.011001100110\\ldots)_2$ - the pinned census, with period 0110 of length 4.' },
  { kind: 'para', text: 'Why did 0.625 land while 0.4 went in circles? The **termination law** - the rule for when a ladder stops - says a fraction terminates in base $r$ exactly when its reduced denominator divides a power of $r$. Here $0.625 = 5/8$ and $8 = 2^3$, so binary reaches it in three steps. $0.4 = 2/5$ still carries the factor 5, and no power of two is ever divisible by 5 - so no ladder of doublings can ever close the gap. The cycle length keeps its own score: the ladder\u2019s remainders are the values $2, 4, 3, 1$ taken mod 5 - four distinct residues before the cycle closes - which is exactly why the pinned period is 4. The denominator decides two things: whether the ladder lands, and if it does not, how long the echo is.' },
  { kind: 'table', caption: 'The fraction census, recalled: exact landings versus honest repeats. Every row is pinned.', head: ['witness', 'spelling', 'verdict'], rows: [
    ['$(0.625)_{10}$', '$(0.101)_2$', 'exact - $5/8$; the ladder lands in 3 steps'],
    ['$(0.4)_{10}$', '$(0.011001100110 \\ldots)_2$', 'repeating - period 0110; after 12 places the remainder is back to $2/5$'],
    ['$(0.7)_{10}$', '$(0.101100110011 \\ldots)_2$', 'repeating - same denominator 5, same period 4, different phase'],
    ['$(101.101)_2$', '$45/8$', 'a binary fraction with an exact decimal reading: $5.625$'],
    ['$(0.\\text{B}7)_{16}$', '$183/256$', 'a hex fraction, exact: $0.714844$ - the denominator $256 = 16^2 = 2^8$'],
  ] },
  { kind: 'para', text: 'The two repeating witnesses make a subtle pair. Read them slowly. Both $0.4$ and $0.7$ reduce with denominator 5, so both repeat with the same period 4 - but their phases differ. $0.4$ starts its cycle at remainder $2$. $0.7$ at remainder $7 - 5 = 2$... no, more carefully: the ladder for $0.7$ runs $0.7 \\to 0.4$ after its first doubling, so $0.7$\u2019s bits are 1, then 0110 repeating - the pinned $(0.101100110011\\ldots)_2$. Same denominator, same period, a different door into the same four-step echo. When seat 1.4 meets $(0.1)_{10}$ repeating with period 0011, you will recognize the shape at once: denominator 10 reduces to 1/5 once the factor 2 is stripped, and the same mod-5 cycle runs underneath.' },
  { kind: 'callout', tone: 'warn', title: 'Truncation is not equality', text: 'Writing $(0.4)_{10}$ as the 12-place word $0.011001100110$ is a **truncation** - cutting the tail off - not a real spelling. The check-back prices the damage: that word weighs $1/4 + 1/8 + 1/64 + 1/128 + 1/1024 + 1/2048 = 822/2048 = 0.399902\\ldots$. Close to $0.4$, short by about $9.77 \\times 10^{-5}$. The honest binary spelling carries the ellipsis or a repetition bar, and any prose that prints a finite word for a repeating fraction must say "truncated" out loud. Seat 1.4 turns exactly this honesty into IEEE 754\u2019s rounding rules.' },
  { kind: 'para', text: 'Hexadecimal inherits the whole story, with wider groups. A hex fraction terminates exactly when its reduced denominator divides a power of $16 = 2^4$, so the denominators that work in binary are precisely the ones that work in hex - only four times faster. The pinned witness $(0.\\text{B}7)_{16}$ unpacks as $183/256 = 0.714844$: two digits, denominator $16^2 = 2^8$, exact. The compression craft works on fractions too, bit-group outward: $(101.101)_2$ groups to $(5.6_8... )$ no - the pinned honest reading is $45/8 = 5.625$ decimal, built from weights $4 + 1$ left of the point and $1/2 + 1/8$ right of it. Every fraction skill in this seat reappears inside seat 1.4\u2019s fraction field. There the repeating tail meets a 23-bit ceiling and must finally be rounded.' },
  { kind: 'example',
    title: 'Illustration 3. Walk the 0.4 ladder and catch the cycle red-handed',
    steps: [
      'Take $0.4$ and double it: $0.8$. Integer part 0, first bit 0; the working fraction is $0.8$.',
      'Now, double again: $1.6$. Integer part 1, bit 1; the working fraction drops to $0.6$.',
      'So, double: $1.2$ - bit 1, working fraction $0.2$. Now, double: $0.4$ - bit 0, working fraction $0.4$.',
      'Now, stop and look: the working fraction is back where you started - the ladder is in a loop, and the bits $0110$ will echo forever: $(0.0110\\,0110\\,0110\\ldots)_2$.',
      'Check: the pinned census says period 0110 and remainder $2/5$ recurring. The walk above closed after exactly 4 doublings, and $0.4 = 2/5$ is that same remainder. Hence the repetition is a proof, not an inconvenience.',
    ],
    answer: 'the ladder enters a 4-step cycle (bits 0110), proving $(0.4)_{10}$ never terminates in binary' },
]


// part-dld12-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Section 7 + quiz + exercises of lesson 1.2 'Number Base Conversions:
// the Honest Craft'.

function cf12ExDivLadderSvg(): string {
  const W = 520, H = 250
  const rows: [number, number, number][] = [
    // (n, quotient->next n, remainder bit) for 725 down
    [725, 362, 1], [362, 181, 0], [181, 90, 1], [90, 45, 0], [45, 22, 1],
    [22, 11, 0], [11, 5, 1], [5, 2, 1], [2, 1, 0], [1, 0, 1],
  ]
  const rowH = 22, top = 18
  const bars = rows.map(([n, q, r], i) => {
    const y = top + i * rowH
    return `<text x="70" y="${y + 15}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n} ÷ 2 = ${q}</text>` +
      `<circle cx="110" cy="${y + 11}" r="8" fill="${r ? '#059669' : '#e2e8f0'}" stroke="${r ? '#059669' : '#94a3b8'}"/>` +
      `<text x="110" y="${y + 15}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="${r ? '#ffffff' : '#334155'}">${r}</text>`
  }).join('')
  const arrow = `<line x1="140" y1="${top + rows.length * rowH - 6}" x2="140" y2="${top + 4}" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ar)"/>` +
    `<defs><marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#2563eb"/></marker></defs>` +
    `<text x="152" y="${top + rows.length * rowH / 2}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#2563eb">read remainders upward -> 1011010101</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Division ladder for 725: ten halvings with remainders 1,0,1,0,1,0,1,1,0,1 read upward giving binary 1011010101">${bars}${arrow}</svg>`
}

function cf12ExGroupingSvg(): string {
  const W = 560, H = 150
  const groups = ['110', '100', '010', '111', '101'] // 12-bit word 110100010111101? -> use 110 100 010 111 101 = (110100010111101)2
  const digits = ['6', '4', '2', '7', '5']
  const x0 = 40, cw = 96, y = 40
  const g = groups.map((b, i) => {
    const x = x0 + i * cw
    return `<rect x="${x}" y="${y}" width="88" height="30" rx="4" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-opacity="0.7"/>` +
      `<text x="${x + 44}" y="${y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>` +
      `<text x="${x + 44}" y="${y + 52}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#059669">${digits[i]}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A 12-bit word grouped into five octal triples reading 64275">` +
    `<text x="${x0}" y="${y - 10}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">(110100010111101)2 -> groups of three from the right</text>` +
    g + `<text x="520" y="${y + 80}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">= (64275)8</text></svg>`
}

function cf12ExBase5Svg(): string {
  const W = 480, H = 150
  const rows: [number, number, number][] = [[73, 14, 3], [14, 2, 4], [2, 0, 2]]
  const rowH = 26, top = 26
  const bars = rows.map(([n, q, r], i) => {
    const y = top + i * rowH
    return `<text x="120" y="${y + 16}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${n} ÷ 5 = ${q}</text>` +
      `<rect x="136" y="${y + 2}" width="26" height="20" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed"/>` +
      `<text x="149" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${r}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Divide by 5 ladder for 73 giving remainders 3,4,2 read upward as 243 in base five">${bars}` +
    `<text x="180" y="${top + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">read upward: (243)5</text>` +
    `<text x="120" y="${top - 8}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">(73)10 -> base 5</text></svg>`
}

export const blocks12c: Block[] = [
  { kind: 'heading', text: 'Any Base r: the General Craft' },
  { kind: 'para', text: 'Here is a happy surprise: nothing in either ladder cares that $r = 2$. The division ladder works for any base: divide by $r$, keep the remainders, read them upward. The multiplication ladder works for any base: multiply the fraction by $r$, keep the integer parts, read them downward. Base 5 makes a good practice ground - it is counting on one hand! The digits 0-4 are familiar, but the weights are not: $5^0 = 1$, $5^1 = 5$, $5^2 = 25$, $5^3 = 125$. So a number that looks like a small three-digit decimal can hide a bigger value. Spotting that is exactly the reading skill this chapter trains.' },
  { kind: 'example', title: 'Illustration 7. Convert $(243)_5$ to decimal and back again, closing the round trip.', steps: [
    'Take the reading: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 50 + 20 + 3 = 73$.',
    'Now, the return ladder: $73 \\div 5 = 14$ remainder $3$; $14 \\div 5 = 2$ remainder $4$; $2 \\div 5 = 0$ remainder $2$.',
    'So, read the remainders upward: $2, 4, 3$ - the original digits, just as the round trip demands.',
    'Check: the weights $25 + 20 + 3$ rebuild 73, and every digit is under 5, so the base-5 spelling is legal.',
    'Hence $(243)_5 = (73)_{10}$ and $(73)_{10} = (243)_5$ - the honest craft, verified in both directions.',
  ] },
  { kind: 'formula', name: 'The two ladders, generally', latex: '\\text{integer: } d_k = N \\bmod r,\\ N = \\lfloor N/r \\rfloor \\text{ (read upward)}; \\quad \\text{fraction: } d_{-k} = \\lfloor r \\cdot f \\rfloor,\\ f = r \\cdot f - d_{-k} \\text{ (read downward)}', note: 'the same two moves cover every base this shelf will ever name' },
  { kind: 'para', text: 'One closing habit before the check-yourself: the **check-back**. A conversion you have not read backward is a conversion you cannot trust - the round trip from Illustration 7 is the model. Convert, then convert back by the *other* road (integer by multiplication? no - back by division; fraction back by division of the digit weights? no - back by the weighted sum), and require the two answers to agree digit for digit. The check-backs in this lesson\u2019s exercises all close exactly. The ones in seat 1.4 will close to one **ulp** - the tiniest step a computer number can take. The difference between exact and honest is worth naming now.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Converting $(183)_{10}$ to binary by the division ladder, when do you stop?', options: ['when the remainder is 0', 'when the quotient reaches 0', 'after exactly 8 divisions', 'when the remainder repeats'], answer: 1, explain: 'The ladder runs while the quotient is still nonzero. The final division $1 \\div 2 = 0$ remainder 1 ends it, and the remainders read upward give (10110111)2. Why the others fail: the remainder is 1 in the final step, not 0 (a); "exactly 8 divisions" is a coincidence for this number, not a rule (c); repeating belongs to the fraction ladder, not the integer ladder (d).' },
    { q: 'The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (B7)_{16}$ shows the grouping craft. Which route from $(267)_8$ to $(B7)_{16}$ is the honest one?', options: ['convert to decimal first, then divide by 16', 'match octal digits to hex digits one-for-one', 'regroup the same 9 bits (padded to 12) in fours', 'multiply the octal digits by 3'], answer: 2, explain: 'Octal triples and hex quads unpack to the very same bits: $(267)_8 = 010\\,110\\,111$. Drop the leading zero of the leftmost group and regroup in fours: $1011\\,0111 \\to (\\text{B}7)_{16}$ - no decimal step needed. Why the others fail: (a) works but wastes the whole point of grouping; (b) is false - 3 bits and 4 bits never align digit-for-digit; (d) is nonsense.' },
    { q: 'Why does $(0.4)_{10}$ have no terminating binary spelling?', options: ['because 0.4 is negative in binary', 'because 2/5 has a denominator with a factor other than 2', 'because binary has only two digits', 'because 0.4 is larger than 1/2'], answer: 1, explain: 'A fraction terminates in base r exactly when its reduced denominator divides a power of r. 2/5 reduced still carries the 5, and no power of two is divisible by 5, so the pattern 0110 repeats forever. Why the others fail: sign has nothing to do with termination (a); two digits is enough for exactness when denominators cooperate - 0.5 = 0.1 terminates (c); 0.4 < 0.5, and size is irrelevant anyway (d).' },
    { q: 'How many bits does one octal digit unpack to, and one hex digit?', options: ['4 and 4', '2 and 4', '3 and 4', '3 and 3'], answer: 2, explain: '8 = 2³ and 16 = 2⁴, so an octal digit carries exactly 3 bits and a hex digit exactly 4. That is why the grouping board splits the 16-bit word into triples for (151365)8 and quads for (D2F5)16. Why the others fail: 4-and-4 would be hex and... another hex-like base of 16 (a); 2 bits give base 4, never used here (b); 3-and-3 would make hex base 8, which is octal (d).' },
    { q: 'The pinned reading $(F2E9)_{16} = (62{,}185)_{10}$: what does the final digit 9 alone tell you?', options: ['the number is odd and congruent to 9 mod 16', 'the number is divisible by 9', 'the number ends in binary 1001', 'both (a) and (c)'], answer: 3, explain: 'The last hex digit carries only the 2⁰..2³ bits. So the whole number mod 16 is 9 - which makes it odd - and its low nibble unpacks to 1001. Why the others fail: (a) is true alone and (c) is true alone, but the question asks for the complete claim, so both, (d); (b) confuses the digit 9 with divisibility by 9, which the last hex digit says nothing about.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run the division ladder on $(725)_{10}$ and write the binary spelling; then regroup it into octal and hex.', solution: [
        'Take the ladder, rung by rung: $725 \\div 2 = 362$ r $1$; $362 \\div 2 = 181$ r $0$; $181 \\div 2 = 90$ r $1$; $90 \\div 2 = 45$ r $0$; $45 \\div 2 = 22$ r $1$; $22 \\div 2 = 11$ r $0$; $11 \\div 2 = 5$ r $1$; $5 \\div 2 = 2$ r $1$; $2 \\div 2 = 1$ r $0$; $1 \\div 2 = 0$ r $1$.',
        'So, read the remainders upward: $(1011010101)_2$ - ten bits for a number under $2^{10} = 1{,}024$.',
        'Now, regroup in threes from the right: $1011010101$ splits as $1 | 011 | 010 | 101$. Those read $1, 3, 2, 5$ - the octal $(1325)_8$.',
        'Check the pin table and the hex: the quads regroup as $0010 | 1101 | 0101$, reading $2, \\text{D}, 5$ - so $(2D5)_{16}$.',
        'Hence $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, all pinned.',
      ], answer: '(1011010101)2 = (1325)8 = (2D5)16', figures: [{ caption: 'The division ladder for 725: ten halvings; remainders 1,0,1,0,1,0,1,1,0,1, read upward.', svg: cf12ExDivLadderSvg() }] },
      { q: 'Count the bits in $(64275)_8$ first, then unpack it to binary and to decimal.', solution: [
        'Take the octal digits: $6, 4, 2, 7, 5$ - five digits, so $5 \\times 3 = 15$ bits.',
        'Now, unpack: $6 = 110$, $4 = 100$, $2 = 010$, $7 = 111$, $5 = 101$.',
        'So, $(64275)_8 = (110\\,100\\,010\\,111\\,101)_2$ - fifteen bits.',
        'Check to decimal: $6 \\times 4096 + 4 \\times 512 + 2 \\times 64 + 7 \\times 8 + 5 = 24{,}576 + 2{,}048 + 128 + 56 + 5 = 26{,}813$.',
        'Hence the word unpacks to 15 bits, $(110100010111101)_2$, worth $(26{,}813)_{10}$.',
      ], answer: '15 bits: (110100010111101)2 = (26,813)10', figures: [{ caption: 'The grouping craft in reverse: five octal triples unpack to fifteen bits.', svg: cf12ExGroupingSvg() }] },
      { q: 'Convert $(0.8125)_{10}$ to binary by the multiplication ladder, exactly.', solution: [
        'Take $0.8125 \\times 2 = 1.625$ - digit 1, remainder $0.625$.',
        'Now, $0.625 \\times 2 = 1.25$ - digit 1, remainder $0.25$.',
        'So, $0.25 \\times 2 = 0.5$ - digit 0, remainder $0.5$.',
        'Check: $0.5 \\times 2 = 1.0$ - digit 1, remainder 0, and the ladder stops.',
        'Hence $(0.8125)_{10} = (0.1101)_2$ - check by weights: $1/2 + 1/4 + 1/16 = 0.5 + 0.25 + 0.0625 = 0.8125$ exact.',
      ], answer: '(0.1101)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Convert $(73)_{10}$ to base 5. Verify the round trip, and say why the ladder stops after three divisions.', solution: [
        'Take the ladder: $73 \\div 5 = 14$ r $3$; $14 \\div 5 = 2$ r $4$; $2 \\div 5 = 0$ r $2$.',
        'So, read upward: $(243)_5$.',
        'Now, verify: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 73$ - the round trip closes.',
        'Check the stop: the third division made the quotient 0, and the ladder runs only while the quotient is nonzero.',
        'Hence $(73)_{10} = (243)_5$, exactly three divisions because $5^2 = 25 \\le 73 < 125 = 5^3$ - the digit count is $\\lfloor \\log_5 73 \\rfloor + 1 = 3$.',
      ], answer: '(243)5', figures: [{ caption: 'The divide-by-5 ladder for 73: remainders 3, 4, 2 read upward spell 243.', svg: cf12ExBase5Svg() }] },
      { q: 'A memory dump shows the byte $\\text{E}7$ in hex. Write its binary spelling and its decimal value, and say why dumps prefer hex to binary.', solution: [
        'Take the unpacking: $E = 1110$, $7 = 0111$.',
        'So, $(E7)_{16} = (1110\\,0111)_2$ - one byte, two hex digits.',
        'Now, the decimal: $14 \\times 16 + 7 = 224 + 7 = 231$.',
        'Check ahead as signed: seat 1.3 will read the same byte as $-25$ in two\u2019s complement ($231 - 256 = -25$) - a preview worth noting.',
        'Hence $\\text{E}7 = (11100111)_2 = (231)_{10}$ unsigned; dumps prefer hex because one byte is exactly two hex digits - easy to read, easy to check, and nothing is lost.',
      ], answer: '(11100111)2 = (231)10' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove the grouping craft generally: for $b = 2^k$, the base-$b$ digits of a binary string are its groups of $k$ bits. Then state what fails if $b$ is not a power of two.', solution: [
        'Take the claim: a group of $k$ bits $d_{k-1}\\ldots d_0$ has value $\\sum d_i 2^i$, which ranges over exactly $0$ to $2^k - 1$ - all $b = 2^k$ digit values, each spelled in one way only.',
        'Now, the binary string splits into consecutive groups of $k$; group $j$\'s value is $\\sum d_i 2^i \\times (2^k)^j$ - exactly the base-$b$ place-weight term for digit $j$.',
        'So, the base-$b$ reading equals the binary reading term by term: same sum, different notation - the craft is an identity, not a trick.',
        'Check the failure case: if $b$ is not a power of two, the place weights do not sit on bit boundaries - e.g. base 3\u2019s weight 9 is $1001_2$ - and no regrouping of bits can pull the digits apart; you must run the full division ladder instead.',
        'Hence the grouping craft is exactly the statement $8 = 2^3$ and $16 = 2^4$ - and its limit is exactly that only powers of two share binary\u2019s place boundaries.',
      ], answer: 'grouping is an identity exactly when b = 2ᵏ' },
    ] },
  ] },

  { kind: 'heading', text: 'The Check-Back as a Way of Life' },
  { kind: 'para', text: 'Every craft has a moment where the honest worker slows down. In base conversion, that moment is the check-back. A conversion done fast is done once. A conversion done with a check-back is done twice, by two independent roads - and the two roads rarely fail in the same place. The division ladder converts decimal to binary, top-down. The weighted sum converts binary to decimal, bottom-up. They share no steps, so agreement between them is real evidence, not a feeling. The pinned round trip on 183 is the model: down the ladder to 10110111, back up through the weights to 183. Eight divisions down, eight weight-readings up, one agreement, one truth.' },
  { kind: 'para', text: 'The check-back has cheaper cousins. Learn them too - running the full weighted sum on a 16-bit word is honest but slow. The **parity tripwire** (parity means odd-or-even) reads one bit and catches a whole class of errors. The last binary bit of any number is 1 exactly when the number is odd. So a claimed spelling whose final bit disagrees with the decimal\u2019s parity is wrong before any weights are summed. The pinned hex witness plays the same trick in base 16: the last digit of F2E9 is 9, so the value is odd and congruent to 9 modulo 16. And indeed the full reading gives 62,185 - an odd number whose remainder on division by 16 is 9. One digit, two facts, zero multiplications.' },
  { kind: 'para', text: 'The **grouping check** costs almost nothing and catches the other great error class: lost or invented bits. Binary-to-octal regrouping is lossless - the pinned census regroups 1101001011110101 into triples as 1 101 001 011 110 101, and the octal reading 151365 unpacks to exactly the same fifteen bits - so a regrouping that changes the bit count has made a clerical slip you can see. Hexadecimal quads carry the same guarantee: the same word splits 1101 0010 1111 0101 into D2F5 - sixteen bits in, sixteen bits out. When a converted spelling arrives with a suspicious number of digits, regroup it. The group widths are a little ruler: they measure whether the bits survived the trip.' },
  { kind: 'para', text: 'The general-base work rewards the same discipline. The pinned two-way witness on base 5 - 243 read as a base-5 numeral weighs 73 in decimal, and 73 sent back down the base-5 ladder spells 243 again - is the check-back idea in miniature: two independent roads through an unfamiliar base, one agreement. The ladder mechanics never changed between base 2 and base 5. Only the divisor and the digit budget did. That sameness is the real lesson of the general craft: you did not learn a trick for binary. You learned the contract every positional system signs. Base 5 was merely the witness that the contract generalizes.' },
  { kind: 'para', text: 'One quieter reason for the check-back reaches beyond this chapter. Every representation error this chapter can produce - a dropped bit, a swapped digit, a truncated fraction pretending to be exact - comes back later wearing better clothes. The overflow signature of seat 1.3. The one-ulp residue of seat 1.4. The syndrome of seat 1.5, catching a flipped bit in a codeword. The habit you build here is the same habit those seats make formal: never trust a representation you have not verified by a second road. The tools change - weights, complements, exponents, parity circles - but the discipline is one discipline. It is learned first on a division ladder, with a pencil.' },
  { kind: 'example',
    title: 'Illustration 4. Three tripwires on one word, no weights summed',
    steps: [
      'Take the pinned word D2F5 and its binary unpacking 1101001011110101 - sixteen bits, the grouping census.',
      'So, the parity tripwire: the binary word ends in 1, so the value must be odd. The last hex digit 5 says the value is congruent to 5 modulo 16. Two facts, zero multiplications.',
      'Now, the regrouping tripwire: unpack the hex quads 1101 0010 1111 0101, then regroup the same sixteen bits in triples from the right - 1 101 001 011 110 101 - and read 151365 in octal, the pinned octal spelling, bit count intact. Sixteen bits in, six octal digits out, nothing lost.',
      'Now, the weight spot-check on one nibble: the top nibble D weighs 13, matching binary 1101 = 8 + 4 + 1. One nibble checked exactly where a slip would hide.',
      'Hence three independent cheap checks agree with the pinned spellings, and the full weighted sum 54,005 - already pinned - stands confirmed by roads that never summed a weight.',
    ],
    answer: 'parity, regrouping and one nibble-weight tripwire all agree: D2F5 = 1101001011110101 = 151365 octal, value 54,005' },

  { kind: 'para', text: 'Reading numbers other people wrote is the quiet half of the craft. It deserves its own discipline. Conventions exist so a reader can rebuild the writer\u2019s intent without asking. A leading 0x announces hexadecimal. A leading 0b announces binary. A numeral carrying digits beyond 9 announces a base richer than decimal. The habit: translate the convention out loud before any arithmetic. F2E9 is not a word with a typo - it is four nibbles asking to be unpacked. 10110111 is not ten million - it is eight bits asking for weights. Half the conversion errors a grader sees begin with a reader who skipped this translation and read a base-2 spelling as a base-10 one.' },
  { kind: 'callout', tone: 'insight', title: 'The digit budget is a checksum on your understanding', text: 'Every base carries a **digit budget**: the largest digit it owns is one less than the base. The budget doubles as a self-test. Binary allows only 0 and 1. A 2 anywhere in a binary spelling is not a small slip - it is proof the spelling is not binary. Octal stops at 7. That is why the pinned octal readings 267, 1325, 3752, 151365 and 177777 never contain an 8 or a 9. Hexadecimal reaches F before it borrows a second symbol. The moment you can read B7 without flinching, the budget is yours. When a spelling breaks its base\u2019s budget, you have not made an arithmetic error. You have made a category error - and no amount of arithmetic will repair it.' },
  { kind: 'para', text: 'The last habit is the cheapest of all: estimate before you convert, and let the estimate audit the answer. A 10-bit binary word must weigh between 512 and 1,023. So the pinned 725 fits, and a claimed 12,000 does not. Sixteen bits must weigh below 65,536. So the pinned 54,005 for D2F5 passes without a single weight being summed - and any reading above 65,535 would have convicted itself instantly. The place-weight ladder makes estimating nearly free: count the bits, take the top weight, double it for the ceiling. Estimating will not replace the check-back. But it sorts the possible answers from the impossible ones - fast enough to catch most slips before they harden into confidence.' },
]
export const lesson12: Lesson = {
  id: 'dld-number-base-conversions',
  number: '1.2',
  title: 'Number Base Conversions: the Honest Craft',
  concepts: ['positional notation', 'the division ladder', 'the multiplication ladder', 'octal and hex grouping', 'base-r conversion', 'check-back verification'],
  objectives: ['convert integers and fractions between bases 2, 8, 10, 16 and general r', 'use octal/hex as lossless binary compression', 'verify every conversion by the check-back'],
  prerequisites: ['dld-why-two-levels'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2'],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}
