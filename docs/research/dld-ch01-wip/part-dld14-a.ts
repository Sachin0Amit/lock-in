import type { Block } from '../../../src/data/library/types'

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
    '<text x="350" y="206" text-anchor="middle" font-size="12" fill="#64748b">value 0.15625 = 1.01 × 2^(-3) · exponent field 124 = 127 + (-3) · fraction 01 then 21 zeros</text>'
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
      main: '1.10111011 × 2^6',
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
    '<svg viewBox="0 0 700 338" role="img" aria-label="Encoding pipeline for -110.75: decimal, binary 1101110.11, normalize to 1.10111011 times 2^6, fields s=1 e=10000101 f=10111011 plus zeros, hex 0xC2DD8000">'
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
    text: 'Seat 1.3 closed on a limitation worth restating slowly, because this whole lesson is the repair. A 16-bit two\'s-complement integer has exactly $2^{16} = 65{,}536$ patterns, and the signed reading spends them on the window from $-32{,}768$ to $+32{,}767$: every integer inside it, and *nothing* outside it. The trouble is not the window\'s size but its shape. A sensor reading of $0.15625$ volts falls between two adjacent integers, so the honest 16-bit answer is 0 — the format cannot begin to express it, even though it costs no more digits than 1 does. Widening the wire only pushes the cliff outward without changing its shape: 32 bits buy $2^{32} = 4{,}294{,}967{,}296$ patterns, a bigger window with precisely the same two failure modes — magnitudes too large to reach, and fractions too fine to land on. Fixed point, in other words, spends every pattern on one rigid grid, and reality refuses to live on any single grid: the quantities computing actually handles span tens of orders of magnitude, and no plausible wire width can tile that span with unit steps.',
  },
  {
    kind: 'para',
    text: 'Scientific notation met the same crisis on paper and solved it with a division of labor, and the division is exactly what we copy. To write numbers across huge scales we do not widen the page; we keep a short *significand* — one nonzero digit, then a few meaningful digits after it — and carry the scale once, in a *shared exponent*: $65{,}536$ becomes $6.5536 \\times 10^{4}$, and $0.15625$ becomes $1.5625 \\times 10^{-1}$. The significand holds the *precision*, the exponent holds the *reach*, and each is sized to its own job. The binary version of the same bargain is the definition this lesson unpacks: keep the significand in $[1, 2)$ — always $1.\\text{something}$, because in binary every nonzero number\'s leading digit is a 1 — and let one exponent $E$ place the binary point: $1.f \\times 2^{E}$. Three ingredients now name a number: a sign, a scale, and a string of fractional digits. The scale is stored once per number instead of once per digit position, which is where the reach comes from; precision becomes *relative* to the magnitude instead of absolute, which is the price we pay. And because the point\'s position now rides on $E$ rather than on the wire, it is no longer nailed down — it floats.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — floating-point representation',
    text: '**Floating-point representation** encodes a real number as three fields: a sign bit $s$, a biased exponent field $e$, and a fraction field $f$, decoded as $(-1)^{s} \\times 1.f \\times 2^{\\,e-\\text{bias}}$. The stored exponent positions the binary point at run time, so the point is not fixed by the format — it *floats* with the exponent, and that is where the name comes from. Contrast fixed point (seat 1.3\'s two\'s complement), where the point is implied to sit after the last bit of the wire: every pattern is a multiple of the same least weight $2^{0}$, and the scale never moves. Floating point trades that uniform grid for a sliding one: constant relative precision and enormous reach, at the cost of honest gaps between neighboring representable values — gaps this lesson measures later.',
  },

  { kind: 'heading', text: 'The IEEE 754 Single: Three Fields' },
  {
    kind: 'para',
    text: 'The IEEE 754 *single precision* format spends its 32 bits on exactly the three ingredients the analogy promised, and the split is worth knowing on sight. Bit 31 carries the sign $s$: one bit, $0$ for positive, $1$ for negative — the minus sign no longer takes part in any complement arithmetic, a clean break from seat 1.3. Bits 30 down through 23 carry the 8-bit exponent field $e$, stored *biased*: the format adds 127 to the true exponent before filing it, so a true exponent of $E = 0$ is stored as $e = 127$ and the field can be handled as a plain unsigned byte. Bits 22 down through 0 carry the 23 fraction bits: the digits of $f$, meaning everything after the point of $1.f$ — and only those digits, because the leading 1 is the same in every normalized nonzero number, and the format simply declines to store it. That hidden leading 1 is the format\'s quiet bargain: 23 stored bits deliver 24 bits of significand precision, roughly $24 \\times 0.301030 \\approx 7.2$ decimal digits — every one earned, none wasted on a digit the format already knows. Read the fraction field by place value: bit 22 holds the $2^{-1}$ place (halves), bit 21 the $2^{-2}$ place (quarters), and bit 0 holds the $2^{-23}$ place.',
  },
  {
    kind: 'equation',
    latex: '(-1)^{s} \\times 1.f \\times 2^{\\,e-127}',
    note: 'The value of every normal single-precision pattern: $s$ is bit 31, $e$ is the unsigned 8-bit field of bits 30–23, and $f$ collects the 23 fraction bits of bits 22–0; the leading 1 of $1.f$ is implicit.',
  },
  {
    kind: 'para',
    text: 'The equation assembles the fields into a value, and two pinned anchors show it reading in both directions. The stored pattern 0x3F800000 — bits 00111111100000000000000000000000 — decodes as sign $s = 0$, exponent field $e = 01111111_2 = 127$, fraction all zeros: the value is $+1.0 \\times 2^{127-127} = 1.0$, exactly as pinned. The pattern 0xBFC00000 — bits 10111111110000000000000000000000 — differs only by a sign bit and one fraction bit: $s = 1$, the same $e = 127$, fraction 10000000000000000000000, and the value reads $-1.1_2 \\times 2^{0} = -1.5$. Notice what the bias bought: with the field stored as $e = E + 127$, a bigger stored field always means a bigger true exponent, so an ordinary unsigned integer comparison on the $(e, f)$ pair sorts positive floats by magnitude — hardware leans on this constantly. The two extreme field values 0 and 255 are reserved for special duties, so ordinary exponents live inside what remains; the full census of edges, and the asymmetry warning that travels with it, is the next section\'s business.',
  },
  {
    kind: 'formula',
    name: 'IEEE 754 single — decode',
    latex: '\\text{value} \\;=\\; (-1)^{s}\\,(1.f) \\times 2^{\\,e-127}, \\qquad e \\;=\\; E + 127',
    note: 'Recall cold: $E$ is the true exponent, 127 is the single-precision bias, and $f$ holds only the digits after the binary point — the leading 1 is implicit and free.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. The 32-bit field map of an IEEE 754 single — 1 sign bit, 8 exponent bits, 23 fraction bits — with the witness 0.15625 encoded in place: sign 0, exponent field 01111100 (= 124 = 127 - 3), fraction 01000000000000000000000, hex 0x3E200000.',
    svg: cf14FieldMapSvg(),
  },

  { kind: 'heading', text: 'Encoding by Hand: Two Witnesses' },
  {
    kind: 'para',
    text: 'Encoding by hand is a five-station pipeline, and it rewards being run mechanically, the same order every time: decimal in, hex out. Station one splits the sign from the magnitude. Station two converts the magnitude to binary — the integer part by the division ladder of seat 1.2, the fractional part by the doubling method of seat 1.2. Station three normalizes: slide the binary point until exactly one 1 sits in front of it, and count how far it travelled; that distance, with its sign, is the true exponent $E$. Station four splits the fields: store $E + 127$ into the exponent field, and copy the digits after the point into the fraction field, padding with zeros on the right until 23 bits are filled. Station five regroups all 32 bits into fours and reads off the hex. Figure 2 runs the whole pipeline on our second witness, $-110.75$; figure 1 has already shown you the destination field map for the first witness, $0.15625$. The pipeline is also the decoder run backwards, which is why the rest of this lesson keeps returning to it.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 2. The encoding pipeline for -110.75: decimal -110.75 → binary 1101110.11 → normalized 1.10111011 × 2^6 → fields s = 1, e = 10000101 (133 = 6 + 127), f = 10111011 plus zeros → hex 0xC2DD8000.',
    svg: cf14PipelineSvg(),
  },
  {
    kind: 'para',
    text: 'The two witnesses were chosen to stress opposite ends of the format\'s plumbing. $0.15625$ sits below 1, so its exponent is negative — $E = -3$ — and the bias must rescue it into an unsigned field; it is also exactly representable in five fractional bits, so nothing rounds. $-110.75$ sits far above 1, forces the sign bit on, and needs eight stored fraction digits. As you follow the work, watch three things. First, the fraction field is padded on the *right*: trailing zeros, never leading ones, because the exponent has already paid for the point\'s position — a leading 1 in the fraction field would double-count it. Second, the leading 1 of the normalized form never enters storage; writing it in is the classic beginner\'s error and silently shifts every weight that follows. Third, the hex string reads the *full* 32-bit pattern in four-bit groups, sign bit included; the field boundaries at bits 30 and 22 almost never coincide with nibble edges, which is why the map of figure 1 earns its keep.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Encode 0.15625 into IEEE 754 single precision',
    steps: [
      'Take the decimal value into binary with seat 1.2\'s doubling method: $0.15625 \\to 0.3125 \\to 0.625 \\to 1.25 \\to 0.25 \\to 0.5 \\to 1.0$, collecting the integer part at each doubling — 0, 0, 1, 0, 1 — so $0.15625 = 0.00101_2$, finite in five fractional bits. (Cross-check: seat 1.2 pinned $0.625 = 0.101_2$, and dividing by $4$ slides it two places right.)',
      'So, normalize: slide the point three places left until exactly one 1 leads: $0.00101_2 = 1.01_2 \\times 2^{-3}$.',
      'Now, split the fields: sign $s = 0$; exponent field $e = -3 + 127 = 124$, written in eight bits as 01111100 (the pin\'s 0x7C); fraction: the digits after the point of $1.01_2$ — just 01 — padded with zeros on the right to 23 places: 01000000000000000000000.',
      'Check the assembly: 0 01111100 01000000000000000000000 regroups as 0011 1110 0010 0000 0000 0000 0000 0000, which reads 0x3E200000 — the pinned bits, digit for digit.',
      'Now, run the reverse trip as a decoder rehearsal: the exponent field 124 minus the bias 127 returns $E = -3$; reattach the hidden 1 to the fraction 01 to rebuild $1.01_2$; slide the point three places right to land on $0.00101_2 = 0.15625$ — the original value comes back.',
      'Hence the encoding is exact: five fractional bits suffice, nothing rounds, and 0.15625 takes its place among the format\'s exactly representable residents.',
    ],
    answer: '0x3E200000 (bits 00111110001000000000000000000000)',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Encode -110.75 into IEEE 754 single precision',
    steps: [
      'Take the magnitude\'s integer part down the division ladder: 110 ÷ 2 = 55 remainder 0; 55 ÷ 2 = 27 remainder 1; 27 ÷ 2 = 13 remainder 1; 13 ÷ 2 = 6 remainder 1; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1 — read the remainders upward: $110 = 1101110_2$ (weights 64+32+8+4+2).',
      'So, convert the fraction: $0.75 = 0.11_2$ (one half plus one quarter), and the magnitude assembles as $110.75 = 1101110.11_2$.',
      'Now, normalize: the point slides six places left, so $1101110.11_2 = 1.10111011_2 \\times 2^{6}$ — eight fraction digits, no rounding needed.',
      'Now, split the fields: sign $s = 1$; exponent field $e = 6 + 127 = 133$, written in eight bits as 10000101; fraction: 10111011 followed by fifteen zeros, filling the 23-bit field as 10111011000000000000000.',
      'Check the assembly: 1 10000101 10111011000000000000000 regroups as 1100 0010 1101 1101 1000 0000 0000 0000, which reads 0xC2DD8000 — the pinned pattern exactly.',
      'Now, run the reverse trip: $133 - 127 = 6$; reattach the hidden 1 and slide the point back six places: $1.10111011_2 \\times 2^{6} = 1101110.11_2 = 110.75$; restore the sign bit and the witness returns as $-110.75$.',
      'Hence the minus sign lives only in bit 31; nowhere in the remaining 31 bits is there a complement to take — the deepest difference from seat 1.3\'s signed integers.',
    ],
    answer: '0xC2DD8000 (bits 11000010110111011000000000000000)',
  },
  {
    kind: 'derivation',
    title: 'Derivation — normalization is pure bookkeeping',
    statement:
      'Every nonzero binary number, whether it has digits on both sides of the point or only on one side, can be rewritten as 1.f × 2^E with an integer E — without changing its value.',
    steps: [
      {
        label: 'Weights of the digits',
        formula: 'b_k\\,2^{k} + \\cdots + b_1\\,2 + b_0 + b_{-1}\\,2^{-1} + \\cdots',
        explanation:
          'From seat 1.2: each binary position is worth twice the one to its right, so every digit\'s weight is a power of two.',
      },
      {
        label: 'Find the leading 1',
        formula: 'N = (\\ldots\\,b_k\\,b_{k-1}\\ldots b_0\\,.\\,b_{-1}\\ldots)_2, \\quad b_k = 1',
        explanation:
          'A nonzero number has a leftmost 1 somewhere; call its place value 2^k. For 1101110.11 the leading 1 sits at weight 2^6, so k = 6.',
      },
      {
        label: 'Slide the point k places left',
        formula: '(1.\\,b_{k-1}\\ldots b_0\\,b_{-1}\\ldots)_2 \\times 2^{k}',
        explanation:
          'Dividing by 2^k parks the point just after the leading 1; multiplying back by 2^k restores the value, so the slide loses nothing.',
      },
      {
        label: 'Name the exponent',
        formula: 'E = k',
        explanation:
          'The exponent is simply how far the point travelled — positive when the leading 1 sat left of the point, negative when right, as with k = -3 for 0.00101.',
      },
      {
        label: 'Read off the fraction',
        formula: 'f = b_{k-1}\\,b_{k-2}\\,\\ldots',
        explanation:
          'The fraction is whatever follows the point after the slide; trailing zeros append freely because they add no weight, which is what lets all 23 slots always fill.',
      },
    ],
    result:
      'Both witnesses obey: $1101110.11_2 = 1.10111011_2 \\times 2^{6}$ with $E = 6$, and $0.00101_2 = 1.01_2 \\times 2^{-3}$ with $E = -3$; only the stored fields remember where the point went.',
  },
]
