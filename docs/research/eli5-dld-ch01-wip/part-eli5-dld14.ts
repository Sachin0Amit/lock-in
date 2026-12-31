
// PATHS OK — /home/z/my-project/docs/research/dld-ch01-wip/part-dld13-a.ts | svg builder: cf13FlowSvg (Figure 1) | export: blocks13a (spec sections 1-3 of 8, Illustrations 1-5) | word estimate: ~2,600 (seat floor 7,500 spread over parts a+b+c)


// ------------------------------------------------------------------
// Seat 1.4 — part a: SVG builders + FIRST THIRD of the lesson blocks
// ------------------------------------------------------------------

/**
 * Figure 1 — the IEEE 754 single-precision 32-bit field map (1/8/23),
 * with witness 0.15625's bits 0 01111100 01000000000000000000000
 * (hex 0x3E200000) filled in.
 */
function cf14FieldMapSvg(): string {
  const bits = '00111110001000000000000000000000'
  const cellW = 20
  const cellH = 34
  const x0 = 30
  const y0 = 46
  const groups = [
    { from: 0, to: 0, color: '#dc2626', name: 'sign', sub: '(1 bit)' },
    { from: 1, to: 8, color: '#2563eb', name: 'exponent', sub: '(8 bits, bias 127)' },
    { from: 9, to: 31, color: '#059669', name: 'fraction', sub: '(23 bits, hidden leading 1)' },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 258" role="img" aria-label="IEEE 754 single field map: sign 0, exponent 01111100 (124), fraction 01000000000000000000000, hex 0x3E200000, value 0.15625">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">IEEE 754 single: 32 bits = 1 sign + 8 exponent + 23 fraction</text>'
  )
  for (const g of groups) {
    const gx = x0 + g.from * cellW
    const gw = (g.to - g.from + 1) * cellW
    const cx = gx + gw / 2
    parts.push(`<rect x="${gx}" y="${y0}" width="${gw}" height="${cellH}" fill="${g.color}" fill-opacity="0.14"/>`)
    parts.push(`<text x="${cx}" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="${g.color}">${g.name}</text>`)
    parts.push(`<text x="${cx}" y="110" text-anchor="middle" font-size="11" fill="#64748b">${g.sub}</text>`)
  }
  for (let i = 0; i < 32; i++) {
    const x = x0 + i * cellW
    parts.push(`<rect x="${x}" y="${y0}" width="${cellW}" height="${cellH}" fill="none" stroke="#1e293b" stroke-opacity="0.35"/>`)
    parts.push(`<text x="${x + 10}" y="${y0 + 22}" text-anchor="middle" font-size="13" fill="#1e293b">${bits[i]}</text>`)
  }
  const posLabels: [number, string][] = [
    [0, '31'],
    [1, '30'],
    [8, '23'],
    [9, '22'],
    [31, '0'],
  ]
  for (const [i, t] of posLabels) {
    parts.push(`<text x="${x0 + i * cellW + 10}" y="94" text-anchor="middle" font-size="10" fill="#64748b">${t}</text>`)
  }
  const nibY = 124
  const nibH = 40
  for (let j = 0; j < 8; j++) {
    const nx = x0 + j * 80
    const nib = bits.slice(j * 4, j * 4 + 4)
    const hex = parseInt(nib, 16).toString(16).toUpperCase()
    parts.push(`<rect x="${nx}" y="${nibY}" width="80" height="${nibH}" fill="#2563eb" fill-opacity="0.06" stroke="#2563eb" stroke-opacity="0.45"/>`)
    parts.push(`<text x="${nx + 40}" y="${nibY + 14}" text-anchor="middle" font-size="10" fill="#64748b">${nib}</text>`)
    parts.push(`<text x="${nx + 40}" y="${nibY + 32}" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">${hex}</text>`)
  }
  parts.push('<text x="350" y="188" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">→ hex 0x3E200000</text>')
  parts.push(
    '<text x="350" y="206" text-anchor="middle" font-size="12" fill="#64748b">value 0.15625 = 1.01 × 2⁻³ · exponent field 124 = 127 + (-3) · fraction 01 then 21 zeros</text>'
  )
  const chips = [
    { x: 30, w: 130, color: '#dc2626', label: 's = 0 · positive' },
    { x: 172, w: 300, color: '#2563eb', label: 'e = 01111100 = 124 = 127 + (-3)' },
    { x: 484, w: 186, color: '#059669', label: 'f = 01 then 21 zeros' },
  ]
  for (const c of chips) {
    parts.push(`<rect x="${c.x}" y="218" width="${c.w}" height="26" rx="6" fill="${c.color}" fill-opacity="0.08" stroke="${c.color}" stroke-opacity="0.5"/>`)
    parts.push(`<text x="${c.x + c.w / 2}" y="235" text-anchor="middle" font-size="12" fill="${c.color}">${c.label}</text>`)
  }
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 2 — the encoding pipeline for -110.75:
 * decimal → binary 1101110.11 → normalize 1.10111011 × 2^6
 * → fields → hex 0xC2DD8000.
 */
function cf14PipelineSvg(): string {
  const rows = [
    {
      tag: 'DECIMAL',
      color: '#7c3aed',
      main: '-110.75',
      sub: 'witness 2 — the sign rides separately; convert only the magnitude 110.75',
    },
    {
      tag: 'BINARY',
      color: '#2563eb',
      main: '1101110.11',
      sub: '110 = 1101110 (64+32+8+4+2) and 0.75 = 0.11, so 110.75 = 1101110.11',
    },
    {
      tag: 'NORMALIZE',
      color: '#059669',
      main: '1.10111011 × 2⁶',
      sub: 'slide the point 6 places left: exactly one 1 stays in front of it',
    },
    {
      tag: 'FIELDS',
      color: '#d97706',
      main: 's = 1 · e = 10000101 (133 = 6 + 127) · f = 10111011 + 15 zeros',
      sub: 'fraction field 10111011000000000000000 — the leading 1 is hidden, never stored',
    },
    {
      tag: 'HEX',
      color: '#1e293b',
      main: '0xC2DD8000',
      sub: 'bits 11000010110111011000000000000000 → 1100 0010 1101 1101 1000 0000 0000 0000',
    },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 338" role="img" aria-label="Encoding pipeline for -110.75: decimal, binary 1101110.11, normalize to 1.10111011 times 2⁶, fields s=1 e=10000101 f=10111011 plus zeros, hex 0xC2DD8000">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Encoding -110.75 into an IEEE 754 single: five stations to 0xC2DD8000</text>'
  )
  const rx = 24
  const rw = 652
  const rh = 44
  const ys = [36, 96, 156, 216, 276]
  rows.forEach((r, k) => {
    const y = ys[k]
    parts.push(`<rect x="${rx}" y="${y}" width="${rw}" height="${rh}" rx="8" fill="${r.color}" fill-opacity="0.06" stroke="${r.color}" stroke-opacity="0.35"/>`)
    parts.push(`<rect x="${rx + 12}" y="${y + 11}" width="96" height="22" rx="6" fill="${r.color}" fill-opacity="0.14"/>`)
    parts.push(`<text x="${rx + 60}" y="${y + 26}" text-anchor="middle" font-size="11" font-weight="bold" fill="${r.color}">${r.tag}</text>`)
    parts.push(`<text x="${rx + 124}" y="${y + 19}" font-size="13" font-weight="bold" fill="#1e293b">${r.main}</text>`)
    parts.push(`<text x="${rx + 124}" y="${y + 35}" font-size="11" fill="#64748b">${r.sub}</text>`)
    if (k < rows.length - 1) {
      const y1 = y + rh
      parts.push(`<line x1="350" y1="${y1 + 3}" x2="350" y2="${y1 + 9}" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<polygon points="346,${y1 + 9} 354,${y1 + 9} 350,${y1 + 15}" fill="#64748b"/>`)
    }
  })
  parts.push('</svg>')
  return parts.join('')
}

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'Why Fixed Point Runs Out' },
  {
    kind: 'para',
    text: 'Seat 1.3 ended on a limit worth restating slowly, because this whole lesson is the repair. Here is that limit, in a picture first. A ruler with marks only at the whole numbers can measure 1 cm or 2 cm. It cannot measure $0.15625$ cm — there is no line for it. A 16-bit two’s-complement integer — seat 1.3’s **fixed point** workhorse, its point parked in one forever spot — has exactly $2^{16} = 65{,}536$ patterns. The signed reading spends them on the window from $-32{,}768$ to $+32{,}767$: every integer inside it, and *nothing* outside it. The trouble is not the window’s size. It is the window’s shape. A sensor reading of $0.15625$ volts falls between two adjacent integers, so the honest 16-bit answer is 0. The format cannot express it at all — even though it costs no more digits than 1 does. Widen the wire? The cliff only pushes outward; the shape never changes. 32 bits buy $2^{32} = 4{,}294{,}967{,}296$ patterns — a bigger window with precisely the same two failure modes. Magnitudes too large to reach. Fractions too fine to land on. So fixed point spends every pattern on one rigid grid, and reality refuses to live on any single grid. The quantities computing handles span tens of orders of magnitude. No plausible wire width can tile that span with unit steps. Something has to give. This lesson shows what gives.',
  },
  {
    kind: 'para',
    text: 'People met this same crisis on paper long before computers, and they solved it with a division of labor. We copy that division exactly. You have seen it in school: $65{,}536$ becomes $6.5536 \\times 10^{4}$, and $0.15625$ becomes $1.5625 \\times 10^{-1}$. Nobody widens the page. We keep a short **significand** — one nonzero digit, then a few meaningful digits after it. And we carry the scale once, in a **shared exponent** (the size carried once for the whole number, not once per digit). The significand holds the *precision* — how many digits you truly know. The exponent holds the *reach* — how far from zero the number sits. Each is sized to its own job. The binary version of the same bargain is the definition this lesson unpacks. Keep the significand in $[1, 2)$ — always $1.\\text{something}$, because in binary every nonzero number’s leading digit is a 1. And let one exponent $E$ place the binary point: $1.f \\times 2^{E}$. Three ingredients now name a number: a sign, a scale, and a string of fractional digits. The scale is stored once per number instead of once per digit position — that is where the reach comes from. Precision becomes *relative* to the magnitude instead of absolute — that is the price we pay. And because the point’s position now rides on $E$ rather than on the wire, it is no longer nailed down. It floats.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — floating-point representation',
    text: '**Floating-point representation** encodes a real number as three fields: a sign bit $s$, a biased exponent field $e$, and a fraction field $f$, decoded as $(-1)^{s} \\times 1.f \\times 2^{\\,e-\\text{bias}}$. In five-year-old words: a number gets three boxes. Box one holds the plus or minus. Box two holds how far to slide the point. Box three holds the digits after the point. That is all the format ever stores. The stored exponent positions the binary point at run time, so the point is not fixed by the format — it *floats* with the exponent, and that is where the name comes from. Contrast fixed point (seat 1.3’s two’s complement): there the point always sits after the last bit of the wire. Every pattern is a multiple of the same least weight $2^{0}$, and the scale never moves. Floating point trades that uniform grid for a sliding one: constant relative precision and enormous reach — bought at the cost of honest gaps between neighboring representable values. This lesson measures those gaps later.',
  },

  { kind: 'heading', text: 'Inside the IEEE 754 Single: Three Fields' },
  {
    kind: 'para',
    text: 'Now open the most-used float box: the **IEEE 754 single precision** format (the 32-bit package this lesson’s hex answers live in). Think of its 32 bits as 32 little boxes in a row, numbered 31 down to 0. They split into exactly the three ingredients the scientific-notation trick promised, and the split is worth knowing on sight. Bit 31 carries the sign $s$: one bit, $0$ for positive, $1$ for negative. The minus sign no longer takes part in any complement arithmetic — a clean break from seat 1.3. Bits 30 down through 23 carry the 8-bit **exponent field** $e$, stored **biased** — given a fixed head-start, so the field never goes negative. The format adds 127 to the true exponent before filing it. So a true exponent of $E = 0$ is stored as $e = 127$, and the field can be handled as a plain unsigned byte. Bits 22 down through 0 carry the 23 **fraction bits**: the digits of $f$, meaning everything after the point of $1.f$ — and only those digits. Why only those? Because the leading 1 is the same in every normalized nonzero number, and the format simply declines to store it. That **hidden leading 1** is the format’s quiet bargain: 23 stored bits deliver 24 bits of significand precision, roughly $24 \\times 0.301030 \\approx 7.2$ decimal digits — every one earned, none wasted on a digit the format already knows. Read the fraction field by place value: bit 22 holds the $2^{-1}$ place (halves), bit 21 the $2^{-2}$ place (quarters), and bit 0 holds the $2^{-23}$ place.',
  },
  {
    kind: 'equation',
    latex: '(-1)^{s} \\times 1.f \\times 2^{\\,e-127}',
    note: 'The value of every normal single-precision pattern comes from this one recipe: $s$ is bit 31, $e$ is the unsigned 8-bit field of bits 30–23, and $f$ collects the 23 fraction bits of bits 22–0. The leading 1 of $1.f$ is implicit — the format knows it without being told.',
  },
  {
    kind: 'para',
    text: 'The equation assembles the fields into a value, and two pinned anchors show it reading in both directions. First pattern: 0x3F800000 — bits 00111111100000000000000000000000. Decode it: sign $s = 0$, exponent field $e = 01111111_2 = 127$, fraction all zeros. The value is $+1.0 \\times 2^{127-127} = 1.0$, exactly as pinned. Can you guess what $-1.5$ will look like? Only two bits move — a sign bit and one fraction bit. Second pattern: 0xBFC00000 — bits 10111111110000000000000000000000. It differs from the first by exactly those two bits: $s = 1$, the same $e = 127$, fraction 10000000000000000000000. The value reads $-1.1_2 \\times 2^{0} = -1.5$. Notice what the bias bought. With the field stored as $e = E + 127$, a bigger stored field always means a bigger true exponent. So an ordinary unsigned integer comparison on the $(e, f)$ pair sorts positive floats by magnitude — hardware leans on this constantly. The two extreme field values 0 and 255 are reserved for special duties, so ordinary exponents live inside what remains. The full census of edges — and the asymmetry warning that travels with it — is the next section’s business.',
  },
  {
    kind: 'formula',
    name: 'IEEE 754 single — decode',
    latex: '\\text{value} \\;=\\; (-1)^{s}\\,(1.f) \\times 2^{\\,e-127}, \\qquad e \\;=\\; E + 127',
    note: 'Recall it cold: $E$ is the true exponent, 127 is the single-precision bias, and $f$ holds only the digits after the binary point. The leading 1 is implicit and free.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. The 32-bit field map of an IEEE 754 single: 1 sign bit, then 8 exponent bits, then 23 fraction bits. Watch the witness 0.15625 slide into place: sign 0, exponent field 01111100 (= 124 = 127 - 3), fraction 01000000000000000000000, hex 0x3E200000.',
    svg: cf14FieldMapSvg(),
  },

  { kind: 'heading', text: 'Encoding by Hand: Two Witnesses' },
  {
    kind: 'para',
    text: 'Encoding by hand is a five-station **pipeline** — a fixed row of steps, run in the same order every time. Run it mechanically and it almost runs itself: decimal in, hex out. Station one splits the sign from the magnitude. Station two converts the magnitude to binary — the integer part by the division ladder of seat 1.2, the fractional part by the doubling method of seat 1.2. Station three **normalizes**: slide the binary point until exactly one 1 sits in front of it, and count how far it travelled. That distance, with its sign, is the true exponent $E$. Station four splits the fields: store $E + 127$ into the exponent field. Copy the digits after the point into the fraction field, padding with zeros on the right until 23 bits are filled. Station five regroups all 32 bits into fours and reads off the hex. Ready to watch it run? Figure 2 runs the whole pipeline on our second witness, $-110.75$. Figure 1 has already shown you the destination field map for the first witness, $0.15625$. The pipeline is also the decoder run backwards. That is why the rest of this lesson keeps returning to it.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 2. The encoding pipeline for -110.75, station by station: decimal -110.75 → binary 1101110.11 → normalized 1.10111011 × 2⁶ → fields s = 1, e = 10000101 (133 = 6 + 127), f = 10111011 plus zeros → hex 0xC2DD8000.',
    svg: cf14PipelineSvg(),
  },
  {
    kind: 'para',
    text: 'Why these two witnesses? They stress opposite ends of the format’s plumbing. $0.15625$ sits below 1, so its exponent is negative — $E = -3$ — and the bias must rescue it into an unsigned field. It is also exactly representable in five fractional bits, so nothing rounds. $-110.75$ sits far above 1, forces the sign bit on, and needs eight stored fraction digits. As you follow the work, watch three things. First, the fraction field is padded on the *right*: trailing zeros, never leading ones. Why? The exponent has already paid for the point’s position — a leading 1 in the fraction field would double-count it. Second, the leading 1 of the normalized form never enters storage. Writing it in is the classic beginner’s error, and it silently shifts every weight that follows. Third, the hex string reads the *full* 32-bit pattern in four-bit groups, sign bit included. The field boundaries at bits 30 and 22 almost never coincide with nibble edges — that is why the map of figure 1 earns its keep.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Encode 0.15625 into IEEE 754 single precision',
    steps: [
      'Turn the decimal value into binary with seat 1.2’s doubling method: $0.15625 \\to 0.3125 \\to 0.625 \\to 1.25 \\to 0.25 \\to 0.5 \\to 1.0$, collecting the integer part at each doubling — 0, 0, 1, 0, 1 — so $0.15625 = 0.00101_2$, finite in five fractional bits. (Cross-check: seat 1.2 pinned $0.625 = 0.101_2$, and dividing by $4$ slides it two places right.)',
      'So, normalize: slide the point three places left, until exactly one 1 leads: $0.00101_2 = 1.01_2 \\times 2^{-3}$. That is station three doing its job.',
      'Now, split the fields: sign $s = 0$. Exponent field $e = -3 + 127 = 124$, written in eight bits as 01111100 (the pin’s 0x7C). Fraction: the digits after the point of $1.01_2$ — just 01 — padded with zeros on the right to 23 places: 01000000000000000000000.',
      'Check the assembly: 0 01111100 01000000000000000000000 regroups as 0011 1110 0010 0000 0000 0000 0000 0000, which reads 0x3E200000 — the pinned bits, digit for digit.',
      'Now, run the reverse trip as a decoder rehearsal: the exponent field 124 minus the bias 127 returns $E = -3$. Reattach the hidden 1 to the fraction 01 to rebuild $1.01_2$. Slide the point three places right, and you land on $0.00101_2 = 0.15625$ — the original value comes back.',
      'Hence the encoding is exact: five fractional bits were enough, nothing rounds, and 0.15625 joins the format’s exactly representable residents.',
    ],
    answer: '0x3E200000 (bits 00111110001000000000000000000000)',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Encode -110.75 into IEEE 754 single precision',
    steps: [
      'Take the magnitude’s integer part down the division ladder: 110 ÷ 2 = 55 remainder 0; 55 ÷ 2 = 27 remainder 1; 27 ÷ 2 = 13 remainder 1; 13 ÷ 2 = 6 remainder 1; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1. Seven halvings, seven remainders — read them upward: $110 = 1101110_2$ (weights 64+32+8+4+2).',
      'So, convert the fraction: $0.75 = 0.11_2$ — one half plus one quarter. The magnitude assembles as $110.75 = 1101110.11_2$.',
      'Now, normalize: the point slides six places left, so $1101110.11_2 = 1.10111011_2 \\times 2^{6}$. Eight fraction digits, and no rounding needed.',
      'Now, split the fields: sign $s = 1$. Exponent field $e = 6 + 127 = 133$, written in eight bits as 10000101. Fraction: 10111011 followed by fifteen zeros, filling the 23-bit field as 10111011000000000000000.',
      'Check the assembly: 1 10000101 10111011000000000000000 regroups as 1100 0010 1101 1101 1000 0000 0000 0000, which reads 0xC2DD8000 — the pinned pattern exactly.',
      'Now, run the reverse trip: $133 - 127 = 6$. Reattach the hidden 1 and slide the point back six places: $1.10111011_2 \\times 2^{6} = 1101110.11_2 = 110.75$. Restore the sign bit, and the witness returns as $-110.75$.',
      'Hence the minus sign lives only in bit 31. Nowhere in the remaining 31 bits is there a complement to take — the deepest difference from seat 1.3’s signed integers.',
    ],
    answer: '0xC2DD8000 (bits 11000010110111011000000000000000)',
  },
  {
    kind: 'derivation',
    title: 'Derivation — normalization is pure bookkeeping',
    statement:
      'Every nonzero binary number — digits on both sides of the point, or only on one side — can be rewritten as $1.f \\times 2^{E}$ with an integer E. Its value never changes.',
    steps: [
      {
        label: 'Weights of the digits',
        formula: 'b_k\\,2^{k} + \\cdots + b_1\\,2 + b_0 + b_{-1}\\,2^{-1} + \\cdots',
        explanation:
          'From seat 1.2: each binary position is worth twice the one to its right. So every digit’s weight is a power of two.',
      },
      {
        label: 'Find the leading 1',
        formula: 'N = (\\ldots\\,b_k\\,b_{k-1}\\ldots b_0\\,.\\,b_{-1}\\ldots)_2, \\quad b_k = 1',
        explanation:
          'A nonzero number has a leftmost 1 somewhere. Call its place value 2ᵏ. For 1101110.11 the leading 1 sits at weight 2⁶, so k = 6.',
      },
      {
        label: 'Slide the point k places left',
        formula: '(1.\\,b_{k-1}\\ldots b_0\\,b_{-1}\\ldots)_2 \\times 2^{k}',
        explanation:
          'Dividing by 2ᵏ parks the point just after the leading 1. Multiplying back by 2ᵏ restores the value, so the slide loses nothing.',
      },
      {
        label: 'Name the exponent',
        formula: 'E = k',
        explanation:
          'The exponent is simply how far the point travelled. Positive when the leading 1 sat left of the point, negative when right — like k = -3 for 0.00101.',
      },
      {
        label: 'Read off the fraction',
        formula: 'f = b_{k-1}\\,b_{k-2}\\,\\ldots',
        explanation:
          'The fraction is whatever follows the point after the slide. Trailing zeros append freely — they add no weight — which is what lets all 23 slots always fill.',
      },
    ],
    result:
      'Both witnesses obey: $1101110.11_2 = 1.10111011_2 \\times 2^{6}$ with $E = 6$, and $0.00101_2 = 1.01_2 \\times 2^{-3}$ with $E = -3$. Only the stored fields remember where the point went.',
  },
]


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
  { kind: 'para', text: 'The exponent field is 8 bits, storing $e + 127$ as an unsigned value from 1 to 254 - the values 0 and 255 are reserved as the edges\' flags, a convention the next paragraph makes precise. That gives normalized exponents from $-126$ to $+127$, and the reach is enormous in both directions. The largest single-precision value is $(2 - 2^{-23}) \\times 2^{127} \\approx 3.4028235 \\times 10^{38}$. The smallest *normalized* one is $2^{-126} \\approx 1.1754944 \\times 10^{-38}$. Double precision repeats the design with 11 exponent bits and bias 1023: normalized exponents $-1022$ to $+1023$, and a largest value of about $1.7976931348623157 \\times 10^{308}$ - the number every language\'s docs quote as the double ceiling.' },
  { kind: 'table', caption: 'The edges of the two IEEE 754 formats. "Min subnormal" is the smallest positive value at all - the denormal territory below the normal floor.', head: ['format', 'bias', 'largest value', 'min normal', 'min subnormal'], rows: [
    ['single (32-bit)', '127', '3.4028235e+38', '2⁻¹²⁶ = 1.1754944e-38', '2⁻¹⁴⁹ = 1.4012985e-45'],
    ['double (64-bit)', '1023', '1.7976931348623157e+308', '2⁻¹⁰²²', '2⁻¹⁰⁷⁴'],
  ] },
  { kind: 'para', text: 'Below the normal floor the format refuses to fall off a cliff. When the exponent field hits 0, the implicit leading 1 is dropped and the *fraction* itself becomes the significand - **subnormal** (denormal) numbers, which trade precision for reach and let the format fade toward zero gently instead of cliff-dropping. The smallest positive single is the subnormal $2^{-149}$, fifteen powers of two below the normal floor. Lesson 1.3\'s asymmetry lesson repeats here at scale: the format\'s biggest and smallest values are wildly asymmetric ($3.4 \\times 10^{38}$ against $1.4 \\times 10^{-45}$), and nothing about the bit layout suggests symmetry. The edges are engineered, and honest code checks them rather than assuming them.' },
  { kind: 'callout', tone: 'warn', title: 'Reserved exponent fields are not values', text: 'Exponent field 255 on a single means NaN (fraction nonzero) or infinity (fraction zero); field 0 means zero (fraction zero) or subnormal (fraction nonzero). None of the four is a number in the ordinary sense - comparisons and arithmetic special-case them. Reading a float\'s hex always starts by checking the exponent field before reading anything else.' },

  { kind: 'heading', text: 'Machine Epsilon: the Smallest Honest Step' },
  { kind: 'para', text: 'The fraction has 23 stored bits plus the implicit leading 1 - 24 significant bits - so two neighbouring normalized singles differ, near 1.0, by exactly $2^{-23} \\approx 1.1920929 \\times 10^{-7}$. That gap is **machine epsilon**: the smallest step the format can resolve upward from 1.0, and the honest price of every single-precision computation. Double precision carries 53 significant bits, so its epsilon is $2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$. The pairing of width and epsilon is exact - not a rounded marketing number. And it explains why single-precision accumulations of millions of additions drift visibly while double-precision ones drift invisibly.' },
  { kind: 'formula', name: 'Machine epsilon', latex: '\\varepsilon_{\\text{single}} = 2^{-23} \\approx 1.1920929 \\times 10^{-7}; \\qquad \\varepsilon_{\\text{double}} = 2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}', note: 'epsilon prices relative precision: 24 significant bits (single), 53 (double) - and 24 x 0.301030 is about 7.2 decimal digits, 53 x 0.301030 about 16' },
  { kind: 'para', text: 'Convert epsilon to everyday terms: 24 significant bits is $24 \\times \\log_{10} 2 = 24 \\times 0.301030 \\approx 7.2$ decimal digits, and 53 bits is about 16. So a single stores roughly seven honest decimal digits; a double roughly sixteen. Anything beyond that - a 40-digit computation, a double-double library, an exact-rational engine - lives *above* the format, not inside it. The exercises\' epsilon comparisons make the step tangible: $1.0 + \\varepsilon$ is representable, $1.0 + \\varepsilon/2$ is not, and it rounds to 1.0 flat - the format\'s first honest lie, met on purpose.' },

  { kind: 'heading', text: 'The 0.1 + 0.2 Witness' },
  { kind: 'para', text: 'Now the seed planted in lesson 1.2 - $(0.1)_{10} = (0.000110011\\ldots)_2$, period 0011, never terminating - sprouts into the most famous arithmetic surprise in computing. Since $0.1$ has no finite binary spelling, the format stores the nearest double: the exact bits are $\\text{0x3FB999999999999A}$, a number slightly *above* 0.1. Likewise $0.2$ stores as $\\text{0x3FC999999999999A}$, slightly above 0.2. Their exact sum, computed by the adder and rounded once more to nearest, is $\\text{0x3FD3333333333334}$ - while the double nearest $0.3$ is $\\text{0x3FD3333333333333}$. The two doubles differ by exactly one ulp: the sum lands one step to the right of $0.3$\'s nearest double, and every language that prints honestly shows $0.1 + 0.2 = 0.30000000000000004$.' },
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
  { kind: 'callout', tone: 'insight', title: 'What the witness teaches', text: 'Never test floats for equality; test the residue against a tolerance you can defend - the classic advice, now with the mechanism behind it. Financial code avoids the problem by working in integer minor units - the Cryptography book\'s exact-integer discipline applied to money. And when a computation must be reproducible bit-for-bit, the format is the contract: same IEEE 754 double, same bits, same residue - which is why 0x3FD3333333333334 is worth knowing as a literal.' },
  { kind: 'heading', text: 'Reading Hex Floats by Eye: the Anchor Ladder' },
  { kind: 'para', text: 'Debuggers print floats in hex, and the skill of reading those words by eye is worth its section. The anchor ladder, all pinned: $1.0 = \\text{0x3F800000}$; $1.5 = \\text{0x3FC00000}$ (one ulp-of-exponent step: fraction $0.5$); $-1.5 = \\text{0xBFC00000}$ (only the sign bit moved); $0.15625 = \\text{0x3E200000}$; $-110.75 = \\text{0xC2DD8000}$. The ladder\'s regularity is the lesson. Neighbouring singles differ in the last fraction bits for small steps and in the exponent byte for factor-of-two steps. The sign bit is always the leftmost hex digit\'s top bit - $\\text{0x}7$-leading words are positive, $\\text{0xF}$-leading negative. Sixteen hex digits of a double, eight of a single: count them first, because width tells you which format you are reading before any field does.' },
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
  { kind: 'formula', name: 'The double field map', latex: '(-1)^s \\times 1.f \\times 2^{e-1023}, \\quad s \\in \{0,1\},\ e \\in [1,2046],\ f \\in [0, 2^{52})', note: 'bias 1023; the same reserved-edge rules as the single (field 0 subnormal, field 2047 infinity/NaN)' },
  { kind: 'heading', text: 'Rounding to Nearest, Ties to Even: the Fifth Operation' },
  { kind: 'para', text: 'Every step the format takes - storing an infinite binary expansion into a finite fraction - is a rounding, and IEEE 754 defines the rule precisely enough to call rounding the format\'s fifth arithmetic operation. The default rule is **round to nearest, ties to even**: pick the representable neighbour closest to the true value, and on an exact tie (the true value sits exactly between two neighbours) take the one whose last fraction bit is 0. Why the tie rule? Statistics. Always-up rounding drifts a long sum upward; ties-to-even drifts nowhere in expectation. The lesson\'s ceiling illustration met the rule once already - $16{,}777{,}217$ sits exactly between $2^{24}$ and $2^{24}+2$, both one away, and the tie went to the even significand $2^{24}$.' },
  { kind: 'para', text: 'Two worked witnesses make the rule concrete, both pinned. First, the epsilon drill: $1 + 2^{-24}$ sits exactly halfway between $1.0$ and $1 + 2^{-23}$; the tie breaks to $1.0$ (last bit 0), so $\\text{1.0} + \\varepsilon/2$ stores as $1.0$ - the exercise below walks it. Second, a non-tie: $1 + 3\\times 2^{-24}$ sits three-quarters of the way toward $1 + 2^{-23}$, closer to that neighbour than to $1.0$, so it rounds UP to $1 + 2^{-23}$ - no tie, no evenness invoked. The distinction between the two cases is exactly the distinction exam questions probe. Does the value land on the midpoint (invoke the tie rule), or strictly inside one half (nearest wins outright)?' },
  { kind: 'callout', tone: 'definition', title: 'Definition - round to nearest, ties to even', text: 'For a real value $x$ with nearest representable neighbours $a$ and $b$ ($a \\le x \\le b$): if $x - a < b - x$ store $a$; if $x - a > b - x$ store $b$; if $x - a = b - x$ store whichever of $a, b$ has an even last bit. IEEE 754-2019 names this the default rounding direction; directed modes (toward zero, toward $\\pm\\infty$) exist for interval arithmetic but the machine\'s everyday arithmetic is nearest-even.' },
  { kind: 'example', title: 'Illustration 7. Classify four values by the rounding they invoke, on singles near 1.0.', steps: [
    'Take $1 + 2^{-24}$: exactly the midpoint between $1.0$ and $1 + 2^{-23}$ - a tie; last bits are $0$ vs $1$, so store $1.0$ (even).',
    'Now, $1 + 3\\times 2^{-24}$: three-quarters toward the upper neighbour - nearest wins outright, store $1 + 2^{-23}$; no tie rule invoked.',
    'So, $1 + 2^{-25}$: a quarter toward the upper neighbour - nearest wins, store $1.0$.',
    'Check the sum-of-cases: two values stored $1.0$, one stored $1 + 2^{-23}$ - and the $2^{-24}$ case is the only tie, the only place evenness mattered.',
    'Hence classify first (tie or not), then apply the rule - the classification is the whole skill, and it is one subtraction.',
  ] },
]


// part-dld14-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.4 'Floating-Point: the
// Fraction and the Exponent'.

function cf14ExEncodeSvg(): string {
  const W = 620, H = 150
  const groups: [string, string, string, string][] = [
    ['s', '0', '#2563eb', 'sign'],
    ['e (8 bits)', '01111111', '#7c3aed', '127 = 2⁷ + 0 -> value 1.0 = 1.f x 2⁰'],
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
    `<text x="${(x1 + x2) / 2}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">one ulp = 2⁻²³ = 1.1920929e-07 (near 1.0)</text>`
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
    { q: 'Machine epsilon for single precision is:', options: ['2⁻²⁴, about 5.96e-08', '2⁻²³, about 1.1920929e-07', '2⁻⁵², about 2.22e-16', 'the smallest subnormal 2⁻¹⁴⁹'], answer: 1, explain: 'Epsilon is the step from 1.0 to the next representable single: one unit in the last place of the 24-bit significand = 2⁻²³ (the implicit 1 contributes no step). (a) miscounts the implicit bit; (c) is the double epsilon; (d) is the minimum value, a different edge entirely.' },
    { q: 'Why does a single store 16,777,217 as 16,777,216?', options: ['the value is too large for the exponent field', 'the value needs 25 significant bits but the fraction prices only 24', 'the sign bit overflows', '16,777,217 is prime, so floats round primes'], answer: 1, explain: '2²⁴ + 1 needs 25 significant bits; with only 24, the candidates 2²⁴ and 2²⁴+2 tie in distance and round-to-even stores 2²⁴ = 16,777,216. (a) confuses the exactness ceiling with the magnitude ceiling - the exponent field is fine here; (c) is nonsense; (d) - primality has nothing to do with rounding.' },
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
      ], answer: '2⁻¹²⁶ then 2⁻¹⁴⁹' },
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
export const lesson14: Lesson = {
  id: 'dld-floating-point-fraction-and-exponent',
  number: '1.4',
  title: 'Floating-Point: the Fraction and the Exponent',
  concepts: ['IEEE 754 fields', 'bias 127/1023', 'normalization', 'machine epsilon', 'the 0.1+0.2 witness', 'exactness ceilings 2²⁴/2⁵³', 'subnormals'],
  objectives: ['encode and decode IEEE 754 singles by hand', 'state epsilon and the integer exactness ceilings', 'read the 0.1+0.2 residue honestly'],
  prerequisites: ['dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-ieee754'],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}
