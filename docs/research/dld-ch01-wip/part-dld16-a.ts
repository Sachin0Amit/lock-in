import type { Block } from '../../../src/data/library/types'

function cf16BcdTableSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626'
  const rows: string[] = []
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  const codes = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001']
  for (let i = 0; i < 10; i++) {
    const y = 84 + i * 28
    if (i % 2 === 0) rows.push('<rect x="24" y="' + (y - 15) + '" width="196" height="28" fill="' + accent + '" opacity="0.08"/>')
    rows.push('<text x="40" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">' + digits[i] + '</text>')
    rows.push('<text x="150" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="end">' + codes[i] + '</text>')
  }
  rows.push('<line x1="24" y1="70" x2="220" y2="70" stroke="' + muted + '" stroke-width="1"/>')
  rows.push('<text x="40" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">digit</text>')
  rows.push('<text x="220" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="end">8421 code</text>')
  rows.push('<rect x="248" y="55" width="212" height="199" fill="' + danger + '" opacity="0.10"/>')
  rows.push('<line x1="248" y1="70" x2="460" y2="70" stroke="' + muted + '" stroke-width="1"/>')
  rows.push('<text x="264" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">pattern</text>')
  rows.push('<text x="460" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '" text-anchor="end">six orphans</text>')
  const orphans = ['1010', '1011', '1100', '1101', '1110', '1111']
  for (let j = 0; j < 6; j++) {
    const y = 112 + j * 28
    rows.push('<text x="264" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + danger + '">' + orphans[j] + '</text>')
    rows.push('<text x="440" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '" text-anchor="end">no digit</text>')
  }
  rows.push('<text x="24" y="372" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">The 8421 map: ten legal cells, one per decimal digit.</text>')
  rows.push('<text x="24" y="392" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">16 four-bit states exist; 10 are used; 1010&#8211;1111 name nothing.</text>')
  return '<svg viewBox="0 0 484 412" role="img" aria-label="The BCD 8421 code table with the six invalid patterns 1010 through 1111 shaded as orphans">' + rows.join('') + '</svg>'
}

function cf16GrayWheelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const cx = 240, cy = 214, r = 140
  const gray = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const parts: string[] = []
  parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + muted + '" stroke-width="1" stroke-dasharray="3 4" opacity="0.6"/>')
  for (let k = 0; k < 16; k++) {
    const ang = (-90 + k * 22.5) * Math.PI / 180
    const nx = cx + r * Math.cos(ang), ny = cy + r * Math.sin(ang)
    const quad = Math.floor(k / 4)
    const fill = quad === 0 ? accent : quad === 1 ? accent2 : quad === 2 ? accent : accent2
    parts.push('<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="21" fill="' + fill + '" opacity="0.12"/>')
    parts.push('<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="21" fill="none" stroke="' + fill + '" stroke-width="1.4" opacity="0.8"/>')
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny - 3).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + ink + '" text-anchor="middle">' + gray[k] + '</text>')
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny + 10).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + k + '</text>')
    const lx = cx + (r + 46) * Math.cos(ang), ly = cy + (r + 46) * Math.sin(ang)
    parts.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + k + ': ' + gray[k] + '</text>')
  }
  parts.push('<text x="' + cx + '" y="' + (cy - 16) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle" font-weight="600">one-bit steps</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="middle">each arrow flips exactly one bit</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 22) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" text-anchor="middle">the wrap 1000 to 0000 also flips one</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 40) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent2 + '" text-anchor="middle">binary 0111 to 1000 flips four bits</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 58) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent2 + '" text-anchor="middle">&#8212; no such promise for binary</text>')
  return '<svg viewBox="0 0 500 436" role="img" aria-label="The four-bit Gray code drawn as a wheel of sixteen codes where every adjacent pair, including the wrap, differs in exactly one bit">' + parts.join('') + '</svg>'
}

function cf16CodeRegisterSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const letters = ['C', 'O', 'D', 'E']
  const hexes = ['0x43', '0x4F', '0x44', '0x45']
  const bins = ['01000011', '01001111', '01000100', '01000101']
  const parts: string[] = []
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 104
    parts.push('<text x="' + (x + 48) + '" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="18" fill="' + accent + '" text-anchor="middle" font-weight="600">&#39;' + letters[i] + '&#39;</text>')
    parts.push('<rect x="' + x + '" y="80" width="96" height="64" rx="6" fill="' + accent + '" opacity="0.10"/>')
    parts.push('<rect x="' + x + '" y="80" width="96" height="64" rx="6" fill="none" stroke="' + accent + '" stroke-width="1.4"/>')
    parts.push('<text x="' + (x + 48) + '" y="108" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + ink + '" text-anchor="middle">' + hexes[i] + '</text>')
    parts.push('<text x="' + (x + 48) + '" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + bins[i] + '</text>')
    const hi = 3 - i
    parts.push('<text x="' + (x + 48) + '" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">bits ' + (hi * 8 + 7) + '..' + hi * 8 + '</text>')
  }
  parts.push('<line x1="44" y1="190" x2="460" y2="190" stroke="' + muted + '" stroke-width="1" stroke-dasharray="4 4"/>')
  parts.push('<text x="240" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle" font-weight="600">packed word = 0x434F4445</text>')
  parts.push('<text x="240" y="240" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" text-anchor="middle">four characters, one 32-bit register &#8212; each byte unpacks to its ASCII code</text>')
  parts.push('<text x="240" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="middle">the leftmost byte is the most significant &#8212; byte 3 holds the C</text>')
  return '<svg viewBox="0 0 504 290" role="img" aria-label="A 32-bit register holding the four ASCII characters C O D E packed as the word 0x434F4445 with each byte shown in hex and binary">' + parts.join('') + '</svg>'
}

function cf16BcdAdderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const rows: { y: number; label: string; value: string; color: string }[] = [
    { y: 56, label: 'digits', value: '7 + 8 = 15 decimal', color: muted },
    { y: 92, label: 'raw sum', value: '0111 + 1000 = 1111', color: ink },
    { y: 128, label: 'verdict', value: '1111 is 15 — inside the orphan band 1010–1111', color: danger },
    { y: 164, label: 'repair', value: '1111 + 0110 = 1 0101', color: accent },
    { y: 200, label: 'carry pops', value: 'carry 1 leaves the nibble — it is the tens decade', color: accent },
    { y: 236, label: 'read back', value: '0001 0101 = decades 1 and 5 = 15', color: success },
  ]
  for (const r of rows) {
    p.push('<text x="36" y="' + (r.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + r.label + '</text>')
    p.push('<text x="140" y="' + (r.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + r.color + '" font-weight="600">' + r.value + '</text>')
    p.push('<line x1="24" y1="' + (r.y + 16) + '" x2="476" y2="' + (r.y + 16) + '" stroke="' + muted + '" stroke-width="0.5" opacity="0.35"/>')
  }
  p.push('<text x="24" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">One test (nibble greater than 1001, or carry out) and one repair (plus 0110) &#8212; the whole law.</text>')
  return '<svg viewBox="0 0 500 292" role="img" aria-label="The BCD plus-six correction walk for seven plus eight: raw binary sum 1111 is invalid, adding 0110 produces carry one and nibble 0101, reading back decimal fifteen">' + p.join('') + '</svg>'
}

function cf16GrayConvertSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const g = ['1', '0', '1', '1', '0', '1', '0', '0']
  const b = ['1', '1', '0', '1', '1', '0', '0', '0']
  const weights = [128, 64, 32, 16, 8, 4, 2, 1]
  const p: string[] = []
  for (let k = 0; k < 8; k++) {
    const x = 64 + k * 46
    p.push('<rect x="' + x + '" y="56" width="40" height="40" rx="4" fill="' + accent + '" opacity="0.10"/>')
    p.push('<text x="' + (x + 20) + '" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + g[k] + '</text>')
    p.push('<text x="' + (x + 20) + '" y="48" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">g' + (7 - k) + '</text>')
    p.push('<rect x="' + x + '" y="140" width="40" height="40" rx="4" fill="' + success + '" opacity="0.10"/>')
    p.push('<text x="' + (x + 20) + '" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + b[k] + '</text>')
    p.push('<text x="' + (x + 20) + '" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">b' + (7 - k) + '</text>')
    if (k === 0) {
      p.push('<text x="' + (x + 20) + '" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent + '" text-anchor="middle">copy</text>')
    } else {
      p.push('<text x="' + (x + 20) + '" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent + '" text-anchor="middle">xor</text>')
      p.push('<line x1="' + (x - 26) + '" y1="118" x2="' + (x - 6) + '" y2="118" stroke="' + accent + '" stroke-width="1"/>')
    }
    p.push('<text x="' + (x + 20) + '" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + weights[k] + '</text>')
  }
  p.push('<text x="24" y="30" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">Gray 10110100 to binary, scanning from the MSB</text>')
  p.push('<text x="24" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">b(7) copies g(7) = 1; every later bit xors the binary bit above it with the gray bit over it.</text>')
  p.push('<text x="24" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + success + '" font-weight="600">binary 11011000 = 128+64+16+8 = 216</text>')
  return '<svg viewBox="0 0 460 280" role="img" aria-label="Converting the Gray code 10110100 to binary 11011000 value 216 by copying the top bit and xoring downward">' + p.join('') + '</svg>'
}

function cf16Utf8Svg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const p: string[] = []
  p.push('<text x="24" y="40" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">A = U+0041 &#8212; one byte</text>')
  p.push('<rect x="24" y="56" width="120" height="46" rx="5" fill="' + accent + '" opacity="0.10"/>')
  p.push('<rect x="24" y="56" width="120" height="46" rx="5" fill="none" stroke="' + accent + '" stroke-width="1.3"/>')
  p.push('<text x="84" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle">0x41</text>')
  p.push('<text x="84" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">01000001</text>')
  p.push('<text x="160" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">1 byte &#8212; ASCII lives intact inside UTF-8</text>')
  p.push('<text x="24" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">U+0905 (the Devanagari letter read &#39;a&#39;) &#8212; three bytes</text>')
  const bx = [24, 152, 280]
  const bh = ['0xE0', '0xA4', '0x85']
  const bb = ['11100000', '10100100', '10000101']
  const bl = ['lead: 1110 says three', 'continuation: 10', 'continuation: 10']
  for (let i = 0; i < 3; i++) {
    p.push('<rect x="' + bx[i] + '" y="166" width="120" height="46" rx="5" fill="' + accent2 + '" opacity="0.10"/>')
    p.push('<rect x="' + bx[i] + '" y="166" width="120" height="46" rx="5" fill="none" stroke="' + accent2 + '" stroke-width="1.3"/>')
    p.push('<text x="' + (bx[i] + 60) + '" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle">' + bh[i] + '</text>')
    p.push('<text x="' + (bx[i] + 60) + '" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + bb[i] + '</text>')
    p.push('<text x="' + (bx[i] + 60) + '" y="230" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent2 + '" text-anchor="middle">' + bl[i] + '</text>')
    if (i < 2) p.push('<line x1="' + (bx[i] + 122) + '" y1="189" x2="' + (bx[i] + 128) + '" y2="189" stroke="' + muted + '" stroke-width="1"/>')
  }
  p.push('<text x="24" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">payload of U+0905 = 0000 100100 000101, dropped into the x-slots of the 1110xxxx 10xxxxxx 10xxxxxx shape</text>')
  p.push('<text x="24" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">bytes e0 a4 85 &#8212; the pinned sequence</text>')
  return '<svg viewBox="0 0 500 300" role="img" aria-label="UTF-8 encoding of the letter A as one byte 0x41 compared with the Devanagari letter U+0905 encoded as three bytes e0 a4 85">' + p.join('') + '</svg>'
}

export const blocks16a: Block[] = [
  { kind: 'heading', text: 'Codes Beyond Counting' },
  { kind: 'para', text: 'Seats 1.2 through 1.4 treated binary as an arithmetic machine: positional weights, division ladders, complements, exponent fields. This seat shifts the question. A **code** is an agreed mapping between bit patterns and meanings, and the same eight bits that meant the number 181 in seat 1.3 can mean a decimal digit pair, a letter of the alphabet, a pitch in a musical alphabet, or simply "no error detected here." The pattern is the medium; the interpretation is the code. Nothing about the bits changes when the meaning does — which is exactly why one storage register can serve arithmetic in the morning and text in the afternoon.' },
  { kind: 'para', text: 'Codes divide into two families by how they earn their meaning. A **weighted code** assigns each bit position a numeric weight and lets the pattern’s value be the sum: the 8421 map reads 1001 as $8 + 1 = 9$ because the weights are 8, 4, 2, 1. A **non-weighted code** carries no such arithmetic: excess-3 adds a constant bias to every cell, and the Gray code of section 5 promises only that neighbors differ in one bit — you cannot add Gray codewords and expect sense. Both families appear everywhere in the shelf’s hardware chapters, so the distinction is worth fixing now.' },
  { kind: 'callout', tone: 'definition', title: 'What a code is', text: 'A code is a mapping from bit patterns to meanings, fixed by convention rather than by arithmetic necessity. A weighted code lets position weights do the reading (8421 BCD); a non-weighted code substitutes a rule (a bias, a neighbor promise, a table). The n-bit census — $2^n$ possible patterns — governs every code: use fewer states than you own and the leftovers become either a hazard or a tool.' },
  { kind: 'para', text: 'The census idea does the bookkeeping for every code in this seat. Four bits offer 16 states; a decimal digit needs 10; a letter alphabet needs 26 plus case and punctuation. Wherever demanded states fall short of the census, the unclaimed patterns are **invalid words** — patterns the code promises never to emit. Seat 1.5 made exactly this move in reverse: a Hamming codeword set of 16 out of 128 patterns turned the invalid words into *diagnostic information* — any pattern outside the 16 names the error. BCD will spend its orphans as a hazard to be caught; the Hamming code spends them as a detector. Same census arithmetic, opposite polarity.' },
  { kind: 'terms', items: [
    { term: 'code', def: 'an agreed mapping from bit patterns to meanings; the mapping, not the bits, carries the information' },
    { term: 'weighted code', def: 'a code whose reading rule is a sum of position weights, as in 8421' },
    { term: 'non-weighted code', def: 'a code read by rule or table rather than position weights (excess-3, Gray)' },
    { term: 'invalid word', def: 'a bit pattern a code promises never to emit; in BCD exactly 1010 through 1111' },
    { term: 'register', def: 'a named group of flip-flops holding one word; the medium every later chapter computes through' },
  ] },
  { kind: 'heading', text: 'BCD: Binary-Coded Decimal' },
  { kind: 'para', text: 'Binary-coded decimal is the most direct weighted code imaginable: keep the decimal system, replace each digit’s pencil symbol with a 4-bit cell, and let each cell carry the plain 8421 weights. Digit zero becomes 0000, one becomes 0001, and so on up to nine at 1001 — the ordinary binary spellings of 0 through 9, no surprises. The table below is the whole code; everything else in BCD is bookkeeping around it.' },
  { kind: 'table', caption: 'The BCD 8421 map: ten legal 4-bit cells, one per decimal digit.', head: ['digit', 'code', 'digit', 'code'], rows: [
    ['0', '0000', '5', '0101'],
    ['1', '0001', '6', '0110'],
    ['2', '0010', '7', '0111'],
    ['3', '0011', '8', '1000'],
    ['4', '0100', '9', '1001'],
  ] },
  { kind: 'para', text: 'Encoding a multi-digit number is digit-by-digit, with no carries between cells. The pinned witness: $279$ encodes as 0010 0111 1001 — a 2, a 7, and a 9 standing side by side in their own 4-bit rooms. Compare that with the pure binary of seat 1.2, which packs the same value into 9 bits as $(100010111)_2$. BCD spent 12 bits, binary 9: the difference is the price of legibility, paid again on every number. A calculator that must show you decimal digits has no use for a 9-bit blob it would have to re-divide; it wants the decades pre-separated, even at 33 percent extra width.' },
  { kind: 'para', text: 'Now the census catches up with the design. Four bits own 16 patterns; the code uses 10. The six leftovers — 1010, 1011, 1100, 1101, 1110, 1111 — name no decimal digit and BCD promises never to emit them. They are not garbage to be ignored: any arithmetic circuit fed by BCD operands can *produce* them, and section 3 turns precisely that failure mode into the +6 correction law. The orphans are also the reason a nibble-wide debug display treats 1010 through 1111 as an alarm rather than a letter — in pure hex those patterns would simply be A through F.' },
  { kind: 'figure', caption: 'The 8421 map beside its shadow: the six orphan patterns 1010–1111 that four bits own but BCD never emits.', svg: cf16BcdTableSvg() },
  { kind: 'para', text: 'Why does a code with dead weight survive into the SSD era? Because money is decimal and seat 1.4 proved binary fractions lie. One tenth has no terminating binary spelling — $(0.1)_{10}$ repeats 0011 forever and rounds, which is exactly the 0.1 + 0.2 residue. A BCD digit holds 0 through 9 exactly, so cents and paise store without rounding at all. Seven-segment displays, pocket calculators, metering hardware and financial kernels all keep BCD for the same reason: the code speaks decimal natively, and decimal is what the customer reads.' },
  { kind: 'example',
    title: 'Illustration 1. Encode 279 and 725 in BCD, then audit the width',
    steps: [
      'Take 279 digit by digit: $2$ → 0010, $7$ → 0111, $9$ → 1001; the code is 0010 0111 1001 — the pinned witness, 12 bits wide.',
      'Now 725: $7$ → 0111, $2$ → 0010, $5$ → 0101; the code is 0111 0010 0101, again 12 bits.',
      'So, audit against pure binary: seat 1.2 pins $(279)_{10} = (100010111)_2$ at 9 bits and $(725)_{10} = (1011010101)_2$ at 10 bits.',
      'Now, price the difference: three decimal digits cost 12 BCD bits versus 9–10 binary bits — roughly 20 to 33 percent extra storage for the decimal legibility.',
      'Check: each BCD cell must sit in 0000–1001; both codes pass, no orphan patterns present. Hence the encodings are legal BCD and the width audit is honest.',
    ],
    answer: '279 = 0010 0111 1001 and 725 = 0111 0010 0101 in BCD; 12 bits each against 9 and 10 bits in pure binary.' },
]
