import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'Positional Notation: the Contract Every Base Signs' },
  {
    kind: 'para',
    text: String.raw`Hardware keeps its promises at two voltage levels, as the previous lesson argued; human arithmetic wants infinitely many numbers. The bridge between the two is not a device but an agreement — *positional notation* — and it is an agreement your hand has signed before: the mathematics shelf's *Arithmetic and Number Systems* met it first, as pure bookkeeping. This is the hardware meeting. A **base** (also called the **radix**) is a whole number $r \ge 2$ fixing how many digit symbols the system owns: base ten owns the ten symbols $0$ through $9$; base two owns only $0$ and $1$, which is why it is the base the wire speaks — two levels, two digits, one contract; base sixteen borrows the letters $A$ through $F$ to stand for the values ten through fifteen, giving programmers a digit inventory roomy enough to carry memory dumps without drowning in ones and zeros.`,
  },
  {
    kind: 'para',
    text: String.raw`Every base signs the same two-clause contract. **Clause one — the digit inventory:** a numeral in base $r$ is a finite string of digits $d_{n-1}\,d_{n-2}\,\ldots\,d_1\,d_0$, and every digit must satisfy $0 \le d_i \le r-1$; no symbol outside the inventory ever appears. **Clause two — the weights:** the string is worth the sum of each digit times its place value $r^i$, places counted from the right starting at zero. The subscript in $(N)_r$ names which contract the digits are signed under, and it is never decoration: the pencil marks $10110111$ name one value as a binary numeral and quite another as a decimal one. Leading zeros are free — $(0101)_2$ and $(101)_2$ are the same number — because a zero digit contributes nothing wherever it stands. The rightmost place always carries weight $r^0 = 1$, so the rightmost digit is the **least significant** and the leftmost in view is the **most significant**. The table below lays out the weights the three working bases of this chapter sign up to their fifth place.`,
  },
  {
    kind: 'equation',
    latex: String.raw`N \;=\; d_{n-1}\, r^{n-1} \;+\; d_{n-2}\, r^{n-2} \;+\; \cdots \;+\; d_1\, r \;+\; d_0 \;=\; \sum_{i=0}^{n-1} d_i\, r^{i}`,
    note: String.raw`The positional contract, clause two: digits below $r$, weights $r^i$, places counted from the right.`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'base (radix)',
        def: String.raw`the number $r$ of digit symbols a positional system owns; every digit of a base-$r$ numeral lies in $0, 1, \ldots, r-1$, and base two is the native tongue of digital hardware.`,
      },
      {
        term: 'positional notation',
        def: String.raw`the convention that a digit's worth depends on its place: $N = \sum d_i\, r^i$. The same digit shapes carry different values under different bases.`,
      },
      {
        term: 'place value (weight)',
        def: String.raw`the factor $r^i$ attached to place $i$, counted from the rightmost place $i = 0$; in binary the weights run $1, 2, 4, 8, 16, \ldots$`,
      },
      {
        term: 'least / most significant digit',
        def: String.raw`the rightmost digit, weighted $r^0 = 1$ — the first thing the division ladder extracts — and the leftmost digit in view, weighted largest, the last thing it extracts.`,
      },
    ],
  },
  {
    kind: 'table',
    caption: String.raw`Place values $r^i$ for the chapter's three working bases, fifth place down to the ones place.`,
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
    title: 'Insight — place values cap the count',
    text: String.raw`Read the table downward and a counting rule falls out: a numeral with $n$ places in base $r$ can represent at most $r^n$ values, $0$ through $r^n - 1$. Eight binary places top out at $2^8 = 256$ values, sixteen at $2^{16} = 65{,}536$ — so the all-ones sixteen-bit word $(1111111111111111)_2$ is exactly $65{,}535$, and a byte that has run out of room has nowhere to go but into a carry. Count upward across a row instead and the radix shows itself as the growth rate between places: weights double per step in base two, grow tenfold in base ten, multiply by sixteen in base sixteen. This one line of the contract is why register widths, not wishes, decide how big a number hardware can hold.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: String.raw`Definition — positional notation in base $r$`,
    text: String.raw`A base-$r$ positional system writes a natural number $N$ as a digit string $d_{n-1}\,\ldots\,d_1\,d_0$ with (i) $0 \le d_i \le r-1$ for every place $i$, and (ii) $N = \sum_{i=0}^{n-1} d_i\, r^i$. Both clauses are load-bearing. Clause (i) is a built-in error detector: a $9$ inside a binary numeral, an $8$ inside an octal one, or a $G$ inside a hexadecimal one is not a number at all — it is a typo, and everything built on it inherits the lie. Clause (ii) is the conversion engine: every algorithm in this lesson is clause (ii) read in one direction or the other.`,
  },
  { kind: 'heading', text: 'Decimal to Binary: the Division Ladder' },
  {
    kind: 'para',
    text: String.raw`Clause two tells us exactly what a conversion must find: digits $d_7\,\ldots\,d_0$ with $(183)_{10} = \sum_{i} d_i\, 2^i$. Guessing eight bits and hoping would be misery, so we let division do the digging. The move is to stop reading the weighted sum as one big equation and read it modulo $2$ — to ask not what all the digits are, but what the number leaves behind when it is cut in half. Every term of $\sum d_i\, 2^i$ except the last carries at least one factor of two, so when the number is divided by $2$ all of that folds into the quotient, and the remainder can only be $d_0$ itself. One division buys exactly one digit: the ones-bit, the least significant bit, the parity of the whole number. And the quotient left over is the old number with its last digit sliced off, so the identical question can be asked of it again. Asked again and again, this is the **division ladder**: every rung divides the previous quotient by $2$ and pins the remainder to its right. Nothing else is permitted — no subtraction, no guessing: each rung is one division whose quotient continues downward and whose remainder joins the answer.`,
  },
  {
    kind: 'para',
    text: String.raw`The ladder runs on three rules of craft. First, divide only the quotient — never fold a remainder back into the next division; the remainders are the product, not an ingredient. Second, stop only when the quotient reaches $0$: a ladder stopped early has not finished writing the number. The process always terminates, because each quotient is strictly smaller than the last; $183$ needs exactly eight rungs, which the weights predicted all along — $2^7 = 128 \le 183 < 256 = 2^8$ fixes an eight-bit answer. Third, and here every beginner stumbles: remainders are produced least significant first, but numerals are written most significant first. The bit computed first is the bit written last, so the pinned remainder column must be read bottom to top. Copying it downward in production order yields the mirror image $(11101101)_2$, and nothing about those pencil marks looks wrong — which is precisely why the check-back culture of the next section exists. Figure 1 draws the full ladder for $183$ as a staircase: one row per division, each row stepping right under its own quotient, every remainder pinned, and the read-upward arrow collecting the answer.`,
  },
  {
    kind: 'figure',
    caption: String.raw`Figure 1. The division ladder for $(183)_{10}$: eight rows, each dividing the quotient of the row above by $2$, with the remainder pinned in the right-hand column. Read bottom to top, the column spells $(10110111)_2$.`,
    svg: cf12LadderSvg(),
  },
  {
    kind: 'derivation',
    title: 'Why the remainders are the digits',
    statement: String.raw`Let $(N)_{10} = \sum_{i=0}^{n-1} d_i\, 2^i$ be a decimal number awaiting its binary digits $d_i \in \{0, 1\}$. Two facts about a single division generate the whole conversion.`,
    steps: [
      {
        label: 'Split the weighted sum at the ones place',
        formula: String.raw`N \;=\; 2\Bigl(\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}\Bigr) \;+\; d_0`,
        explanation: String.raw`Every term with $i \ge 1$ owns at least one factor of $2$; only $d_0 \cdot 2^0 = d_0$ stands alone. Pull one factor of $2$ out of the tall part and the lonely digit is all that is left outside the bracket.`,
      },
      {
        label: 'The remainder is the last digit',
        formula: String.raw`N \bmod 2 \;=\; d_0`,
        explanation: String.raw`The bracketed sum is an integer, so modulo $2$ it vanishes completely. What remains is exactly $d_0$: the ones-bit, the parity of $N$ — even numbers end in $0$, odd numbers end in $1$.`,
      },
      {
        label: 'The quotient is the shift',
        formula: String.raw`\Bigl\lfloor N/2 \Bigr\rfloor \;=\; \sum_{i=1}^{n-1} d_i\, 2^{\,i-1}`,
        explanation: String.raw`Discarding the remainder renumbers every surviving place one step down: $d_1$ moves onto the ones place, $d_2$ onto the twos. The quotient is the old numeral with its rightmost digit deleted — the right shift that hardware performs with wires.`,
      },
      {
        label: 'Iterate until the quotient is empty',
        formula: String.raw`d_k \;=\; \Bigl\lfloor N / 2^{k} \Bigr\rfloor \bmod 2`,
        explanation: String.raw`Reapplying the two facts to each new quotient peels $d_1$, then $d_2$, and so on up the places. It must stop: the quotients $183 \to 91 \to 45 \to 22 \to 11 \to 5 \to 2 \to 1 \to 0$ strictly shrink, and a strictly shrinking sequence of whole numbers reaches $0$ after finitely many steps.`,
      },
    ],
    result: String.raw`The ladder emits $d_0$ first and the highest digit last; the remainder column read bottom to top is the binary numeral of $N$.`,
  },
  {
    kind: 'para',
    text: String.raw`The derivation also explains the staircase's shape in Figure 1. After $k$ rungs, the quotient sitting at the left of row $k$ is exactly $\lfloor N / 2^k \rfloor$, and the pinned column so far reads $d_{k-1}\,\ldots\,d_1\,d_0$ from the bottom up. Each rung is therefore a small claim about the same number viewed one place lower — the ladder never changes the value, it only re-homes it, trading a ones-digit for a shorter numeral at every step. That invariant is what makes the ladder trustworthy: nothing is estimated, nothing is carried, every rung is one division and one parity, and the whole eight-rung structure for $183$ can be checked by eye against the pinned remainders $1, 1, 1, 0, 1, 1, 0, 1$.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 1. Convert $(183)_{10}$ to binary with the division ladder.`,
    steps: [
      String.raw`Take the first rung: $183 = 2 \times 91 + 1$ — quotient $91$, pinned remainder $1$. That $1$ is $d_0$, the ones-bit.`,
      String.raw`So, keep dividing the quotient and nothing else: $91 = 2 \times 45 + 1$, then $45 = 2 \times 22 + 1$, $22 = 2 \times 11 + 0$, $11 = 2 \times 5 + 1$, $5 = 2 \times 2 + 1$, $2 = 2 \times 1 + 0$.`,
      String.raw`Now, the quotient is $1$; the last rung $1 = 2 \times 0 + 1$ pins the final remainder and the ladder stops at quotient $0$ — eight rungs, eight bits, exactly as the weights predicted.`,
      String.raw`Hence read the pinned column bottom to top: $1\,0\,1\,1\,0\,1\,1\,1$, so $(183)_{10} = (10110111)_2$. The first remainder is the rightmost bit of the answer, the last remainder its leftmost.`,
      String.raw`Check against clause two: the ones of $(10110111)_2$ sit on weights $128, 32, 16, 4, 2, 1$, and $128 + 32 + 16 + 4 + 2 + 1 = 183$ — the starting number, recovered.`,
    ],
    answer: String.raw`$(183)_{10} = (10110111)_2$`,
  },
  { kind: 'heading', text: 'Binary to Decimal: the Weighted Sum' },
  {
    kind: 'para',
    text: String.raw`The reverse trip needs no cleverness at all, because clause two *is* the algorithm. To weigh a binary numeral, multiply every digit by its place value and add the products: the ladder hid the digits inside a chain of quotients, and the weighted sum simply puts them back on display. The craft is bookkeeping. For an eight-bit numeral, eight small products are pleasant mental arithmetic; for the sixteen-bit words that real registers carry, sixteen products invite slips, so professionals weigh in chunks — four bits at a time, each chunk's place value pulled out front. There is also a beautifully compact mental motion, **Horner's scheme**: start at the leading digit, then for each following bit double what you have and add the bit. It uses only doubling and adding, it reads the numeral in the natural left-to-right order, and it is exactly the division ladder run backward — watch the doubling chain pass through the very quotients the ladder produced.`,
  },
  {
    kind: 'para',
    text: String.raw`The chunked weighing deserves a word of setup, because it previews the compression tricks waiting later in this lesson. A nibble — four bits — spans places $2^3$ down to $2^0$ and can weigh at most $8 + 4 + 2 + 1 = 15$: exactly the reach of one hexadecimal digit. So a sixteen-bit word splits into four nibbles, and the word's value is four products instead of sixteen — same sum, a quarter of the arithmetic. Grouped three bits at a time instead, the same word reads as octal digits, each worth a power of eight. The illustration below weighs a full register word two ways and reads it in both compressed dialects; three independent readings agreeing on one value is the strongest cheap evidence a conversion can offer.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 2. Convert $(10110111)_2$ to decimal by the weighted sum.`,
    steps: [
      String.raw`Take the places one at a time from the big end: the bits $1\,0\,1\,1\,0\,1\,1\,1$ sit on weights $128, 64, 32, 16, 8, 4, 2, 1$.`,
      String.raw`So, $(10110111)_2 = 1 \cdot 128 + 0 \cdot 64 + 1 \cdot 32 + 1 \cdot 16 + 0 \cdot 8 + 1 \cdot 4 + 1 \cdot 2 + 1 \cdot 1$.`,
      String.raw`Now collect the nonzero weights only: $128 + 32 + 16 + 4 + 2 + 1 = 183$.`,
      String.raw`Check by Horner's doubling: start at the leading $1$, then double-and-add across the row — $1 \to 2 \to 5 \to 11 \to 22 \to 45 \to 91 \to 183$ — precisely the ladder's quotient column read upward, capped by the starting number.`,
      String.raw`Hence $(10110111)_2 = (183)_{10}$, the same endpoint Illustration 1 reached from the other direction.`,
    ],
    answer: String.raw`$(10110111)_2 = (183)_{10}$`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 3. Weigh a full register word: $(1101001011110101)_2$.`,
    steps: [
      String.raw`Take the sixteen bits in nibbles to keep the products few: $1101 \;|\; 0010 \;|\; 1111 \;|\; 0101$.`,
      String.raw`So, weigh each nibble at its hexadecimal place value: $1101$ is $13 \times 4096 = 53248$; $0010$ is $2 \times 256 = 512$; $1111$ is $15 \times 16 = 240$; $0101$ is $5 \times 1 = 5$.`,
      String.raw`Now add the four products: $53248 + 512 + 240 + 5 = 54005$.`,
      String.raw`Check by reading the same nibbles as hex digits $D, 2, F, 5$: $(D2F5)_{16}$ weighs $13 \cdot 4096 + 2 \cdot 256 + 15 \cdot 16 + 5$ — the identical sum, digit for digit.`,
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
        def: String.raw`four bits treated as one chunk, spanning places $2^3$ down to $2^0$; a nibble weighs $0$ through $15$, exactly the reach of one hexadecimal digit.`,
      },
      {
        term: "Horner's scheme",
        def: String.raw`evaluating a positional numeral left to right: start at the leading digit, then for each following digit multiply the running value by the base and add the digit — in binary, double-and-add.`,
      },
      {
        term: 'weighted sum',
        def: String.raw`clause two in action: the sum of digit times place value over every place — the definitive decimal reading of any base-$r$ numeral.`,
      },
      {
        term: 'check-back',
        def: String.raw`the standing policy of verifying a conversion by converting back through an independent route before trusting the result.`,
      },
    ],
  },
  {
    kind: 'para',
    text: String.raw`That habit — the check-back — is the culture of this section, and it is policy rather than arithmetic. Every conversion in this chapter, and every conversion you will ever run on a memory dump, a subnet mask, or a color code, earns trust by travelling back: a decimal-to-binary ladder is believed when the weighted sum returns the starting number, and a hexadecimal numeral is believed when its bits regroup to exactly the binary it claims to compress. The two directions are genuinely independent — the ladder looks only at parities and quotients, the weighted sum only at place values — so a mistake must be extraordinarily disciplined to survive both, and the common ones are not: transposed bits, dropped zeros, and the mirror-image remainder column of Figure 1 all die on the return trip. When a check-back disagrees, do not average the two answers and do not squint harder at the first one; rerun both from scratch, because one of them is wrong and you do not yet know which. The honest status of any conversion you have not checked back is a single word: unverified.`,
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      String.raw`Convert there and back: ladder one way, weigh the other, and demand the same numeral from both.`,
      String.raw`Check the digit inventory on sight: $9$ in binary, $8$ in octal, $G$ in hexadecimal — any of these means the work above them is already wrong.`,
      String.raw`Keep the pinned remainders; they are the evidence a doubtful check-back will be compared against.`,
      String.raw`Weigh a short word both chunked and unchunked when time allows: two layouts, one sum.`,
      String.raw`When a ladder and a weighing disagree, rerun both from scratch; never patch one to match the other.`,
    ],
  },
]
