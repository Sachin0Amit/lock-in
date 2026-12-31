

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
  rows.push('<rect x="248" y="55" width="212" height="213" fill="' + danger + '" opacity="0.10"/>')
  rows.push('<line x1="248" y1="70" x2="460" y2="70" stroke="' + muted + '" stroke-width="1"/>')
  rows.push('<text x="264" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">pattern</text>')
  rows.push('<text x="460" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '" text-anchor="end" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">six orphans</text>')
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
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny - 3).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + ink + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + gray[k] + '</text>')
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny + 10).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + k + '</text>')
    const lx = cx + (r + 46) * Math.cos(ang), ly = cy + (r + 46) * Math.sin(ang)
    parts.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + k + ': ' + gray[k] + '</text>')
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
  { kind: 'heading', text: 'Codes: Same Bits, New Meanings' },
  { kind: 'para', text: 'A game first. Write 10110101 on paper and ask a friend what it says. "181," says one friend — the number seat 1.3 gave these eight bits. "A 1 and an 8," says another. "A letter," says a third. Who is right? All of them. The bits stay the same. The meaning is a deal you make. Seats 1.2 through 1.4 used binary as an adding machine: positional weights, division ladders, complements, exponent fields. This seat asks a new question — what do the bits *mean*? A **code** is that deal: an agreed mapping between bit patterns and meanings. The same eight bits that meant 181 can mean a decimal digit pair, a letter of the alphabet, a pitch in a musical alphabet, or a quiet "no error detected here" sign. The pattern is the clay; the code is the shape you call it. Nothing in the bits moves when the meaning does. And that is why one **register** — a little shelf that holds one word — can serve arithmetic in the morning and text in the afternoon.' },
  { kind: 'para', text: 'Codes come in two families, by how they earn their meaning. Think of a toy shelf where each spot has a price tag. A **weighted code** gives every bit position a price, called a **weight**, and the value is the sum of the prices you switched on. The 8421 map reads 1001 as $8 + 1 = 9$ because its weights are 8, 4, 2, 1. A **non-weighted code** has no price tags at all. Its meaning comes from a rule instead. **Excess-3** adds a constant bias to every cell. The **Gray code** of section 5 promises only that neighbors differ in one bit — try adding Gray codewords and you get pure nonsense. Both families will meet you all over this shelf\u2019s hardware chapters. Learn the difference now; thank yourself later.' },
  { kind: 'callout', tone: 'definition', title: 'What a code is', text: 'A code is a mapping from bit patterns to meanings, fixed by convention rather than by arithmetic necessity. A weighted code lets position weights do the reading (8421 **BCD**); a non-weighted code substitutes a rule (a bias, a neighbor promise, a table). The n-bit census — $2^n$ possible patterns — governs every code: use fewer states than you own and the leftovers become either a hazard or a tool. In five-year-old words: a code is a secret language two friends agree on before the game starts. The bits are the letters of that language. Weighted codes put a price on each letter spot. Rule codes hand you one recipe instead. And the counting law never sleeps: more bit spots mean $2^n$ possible words. Use fewer than you own, and the leftovers wait — as troublemakers or as helpers, whichever you design them to be.' },
  { kind: 'para', text: 'Count the seats first, then fill them. That is the census idea, and it does the bookkeeping for every code in this seat. Four bits offer 16 states. A decimal digit needs 10. A letter alphabet needs 26, plus case and punctuation. Wherever the wanted list is shorter than the owned list, the leftovers get a name: **invalid words** — patterns the code promises never to emit. Seat 1.5 played this exact move in reverse. It kept a Hamming codeword set of just 16 out of 128 patterns, and the invalid words became *diagnostic information* — any pattern outside the 16 names the error. BCD will treat its orphans as a hazard to catch. The Hamming code treats them as a detector. Same census arithmetic. Opposite mood.' },
  { kind: 'terms', items: [
    { term: 'code', def: 'the deal that says which meaning each bit pattern carries; the meaning lives in the deal, not in the bits' },
    { term: 'weighted code', def: 'a code you read by adding up position prices, as in 8421' },
    { term: 'non-weighted code', def: 'a code read by a rule or a table, with no position prices at all (excess-3, Gray)' },
    { term: 'invalid word', def: 'a bit pattern a code promises never to send; in BCD exactly 1010 through 1111' },
    { term: 'register', def: 'a named row of flip-flops holding one word; the little shelf every later chapter computes through' },
  ] },
  { kind: 'heading', text: 'BCD: One Decimal Digit, One 4-bit Room' },
  { kind: 'para', text: 'Now meet the friendliest weighted code of all: **BCD**, short for binary-coded decimal. The idea is tiny. Keep your ten digits exactly as they are. Give each one a little 4-bit room of its own. Digit 0 moves into room 0000. Digit 1 moves into room 0001. The rooms climb in order, up to digit 9 in room 1001 — the ordinary binary spellings of 0 through 9, no surprises. Each room carries the plain 8421 weights. The table below is the whole code. Everything else in BCD is just tidying up around it.' },
  { kind: 'table', caption: 'The BCD 8421 map: ten legal 4-bit rooms, one room per decimal digit.', head: ['digit', 'code', 'digit', 'code'], rows: [
    ['0', '0000', '5', '0101'],
    ['1', '0001', '6', '0110'],
    ['2', '0010', '7', '0111'],
    ['3', '0011', '8', '1000'],
    ['4', '0100', '9', '1001'],
  ] },
  { kind: 'para', text: 'How do you code a big number? One digit at a time, with no carries between rooms. The pinned witness: $279$ encodes as 0010 0111 1001 — a 2, a 7 and a 9, standing side by side in their own 4-bit rooms. Compare the pure binary of seat 1.2, which packs the same value into 9 bits as $(100010111)_2$. BCD spent 12 bits; binary spent 9. That extra room is the price of keeping the digits readable, paid again on every number. A calculator must *show* you decimal digits. It has no use for a 9-bit blob it would have to re-divide. It wants the decades pre-separated — even at 33 percent extra width.' },
  { kind: 'para', text: 'But now the census taps you on the shoulder. Four bits own 16 patterns; the code uses 10. Six rooms stand empty forever: 1010, 1011, 1100, 1101, 1110, 1111. No decimal digit lives there, and BCD promises never to send them. Do not shrug at them. An adding circuit fed BCD numbers can *make* them by accident — and section 3 turns exactly that accident into the +6 correction law. The orphans also explain a debugging habit: a nibble-wide display treats 1010 through 1111 as an alarm, not as a letter. In pure hex those patterns would simply be A through F. In BCD they mean: something went wrong.' },
  { kind: 'figure', caption: 'The 8421 map beside its shadow: the six empty rooms 1010–1111 that four bits own but BCD never sends.', svg: cf16BcdTableSvg() },
  { kind: 'para', text: 'Why keep a code with dead rooms? Money answers that. Money is decimal, and seat 1.4 proved binary fractions lie. One tenth has no binary spelling that stops — $(0.1)_{10}$ repeats 0011 forever and rounds. That rounding is exactly the 0.1 + 0.2 residue. A BCD digit holds 0 through 9 exactly. So cents and paise store with no rounding at all. Seven-segment displays, pocket calculators, metering hardware and financial kernels all keep BCD for the same reason. The code speaks decimal from birth, and decimal is what the customer reads.' },
  { kind: 'example',
    title: 'Illustration 1. Put 279 and 725 into BCD, then count the cost',
    steps: [
      'Take 279 digit by digit: $2$ → 0010, $7$ → 0111, $9$ → 1001. The code is 0010 0111 1001 — the pinned witness, 12 bits wide.',
      'Now 725, same game: $7$ → 0111, $2$ → 0010, $5$ → 0101. The code is 0111 0010 0101, again 12 bits.',
      'So, audit against pure binary: seat 1.2 pins $(279)_{10} = (100010111)_2$ at 9 bits and $(725)_{10} = (1011010101)_2$ at 10 bits. Binary is stingier.',
      'Now, price the difference: three decimal digits cost 12 BCD bits against 9–10 binary bits — roughly 20 to 33 percent extra storage, just to stay decimal-readable.',
      'Check: each BCD room must sit in 0000–1001. Both codes pass; no orphans present. Hence the encodings are legal BCD and the width audit is honest.',
    ],
    answer: '279 = 0010 0111 1001 and 725 = 0111 0010 0101 in BCD; 12 bits each against 9 and 10 bits in pure binary.' },
]
export const blocks16b: Block[] = [
  { kind: 'heading', text: 'BCD Arithmetic: the +6 Correction' },
  { kind: 'para', text: 'Now feed BCD to an adder, and watch the trouble begin. A BCD digit adder is just an ordinary 4-bit binary adder. Nothing in the silicon knows that only the ten patterns 0000 through 1001 are legal decades. Hand it 0111 and 1000, and it runs the same carry logic that drove seat 1.2\u2019s conversion ladders. It adds. It carries. It does not judge. So the raw sum of two perfectly legal digits can land on one of the six forbidden patterns at any moment. BCD borrowed all the machinery of seats 1.2 and 1.3 — positional weights, carries, complements standing in for subtraction — but kept decimal *meaning*. That split personality shows the instant you add.' },
  { kind: 'para', text: 'Let us count the ways it can fail. Two legal digits give at most 1001 each, so one column\u2019s raw total, carry-in included, lies between 0 and $9 + 9 + 1 = 19$. Two things can go wrong. Only two. First: the 4-bit total may land in the invalid band 1010–1111 — six of the sixteen patterns name no decimal digit at all. Second: the total may reach 16 or more and push a carry out of the digit. The low nibble left behind (0000 through 0011) *looks* legal. But a binary carry weighs 16 while a decimal carry must weigh 10. The decade structure has quietly sprung a leak.' },
  { kind: 'derivation',
    title: 'The +6 correction law, witnessed twice',
    statement: 'Add two BCD digits as pure binary. If the 4-bit nibble lands in the invalid band 1010–1111 (digit sum $> 9$), or a carry escapes the digit, repair by adding 0110. Two pinned witnesses will carry the law for us.',
    steps: [
      { label: 'Witness 1 — trigger A: digit sum > 9', formula: '\\texttt{0111} + \\texttt{1000} = \\texttt{1111}', explanation: 'Digits 7 and 8 add cleanly in binary: 1111. But 1111 is fifteen — no single decimal digit. There sits trigger A: the invalid band 1010–1111.' },
      { label: 'Witness 1 — the repair', formula: '\\texttt{1111} + \\texttt{0110} = 1\\,\\texttt{0101}', explanation: 'Adding 0110 pushes the total past the 4-bit ceiling. Carry 1 pops out — that is the tens decade — and the low nibble falls to legal 0101.' },
      { label: 'Witness 1 — read back', formula: '\\texttt{0001\\,0101} = 15', explanation: 'Read the decades 1 and 5: fifteen. Exactly 7 + 8. The carry became the tens digit; the nibble became the units digit.' },
      { label: 'Witness 2 — trigger B: carry out', formula: '\\texttt{1000} + \\texttt{1001} = 1\\,\\texttt{0001}', explanation: 'Digits 8 and 9 sum to 17: carry 1, nibble 0001. The nibble looks legal — too late. The decade has already overflowed, because 16 and 17 are not single digits either. There sits trigger B.' },
      { label: 'Witness 2 — the repair', formula: '\\texttt{0001} + \\texttt{0110} = \\texttt{0111}', explanation: 'The same +0110 bump lifts the nibble from 1 to 7. The carry 1 stands for the tens decade.' },
      { label: 'Witness 2 — read back', formula: '\\texttt{0001\\,0111} = 17', explanation: 'Decades 1 and 7 read seventeen. Exactly 8 + 9.' },
      { label: 'Why the same six fixes both', formula: '16 - 10 = 6', explanation: 'A binary carry weighs 16; a decimal carry weighs 10. Every overflowed digit is exactly 6 too heavy — and 16 - 10 = 6 is that gap. The six invalid patterns are precisely totals 10 through 15, and +0110 hops each into the next decade with the correct residue. Either trigger opens the same gate.' },
    ],
    result: 'A BCD digit adder is a binary adder plus one test — nibble $> 1001$ or carry out — and one repair, $+\\,0110$. It always leaves a legal nibble $0000$–$1001$ plus the carry into the next decade.' },
  { kind: 'para', text: 'Notice what the law does not ask. It never demands an abstract verdict that the answer is wrong. It names two crisp electrical events — the nibble comparing greater than 1001, or the carry wire going high — and either event alone opens the +6 gate. Processors that kept decimal arithmetic buried exactly this test-and-repair in a single decimal-adjust instruction, run right after the ordinary binary add. The adder does the arithmetic. The correction stage does the translation back into decimal.' },
  { kind: 'example',
    title: 'Illustration 2. Add 78 and 89 in packed BCD',
    steps: [
      'Take the decades: $78$ packs as 0111 1000 and $89$ packs as 1000 1001. These two digit pairs are exactly the witnesses above, now standing inside a real multi-digit sum.',
      'Units column: $1000 + 1001 = 1\\,0001$ — carry out. Trigger B fires.',
      'So, repair: $0001 + 0110 = 0111$. Write the units digit $7$; carry $1$ into the tens column.',
      'Now, the tens column with the carry-in included: $0111 + 1000 + 0001 = 1\\,0000$ — carry out again, trigger B. (Without the carry-in, this would have been witness 1.)',
      'So, repair: $0000 + 0110 = 0110$. Write the tens digit $6$; carry $1$.',
      'Hundreds column: $0 + 0 + 1 = 1$. Write the hundreds digit $1$; no carry.',
      'Check: $78 + 89 = 167$ in decimal, and the packed chain 0001 0110 0111 reads $1$–$6$–$7$. Hence the BCD sum is correct.',
    ],
    answer: '$78 + 89 = 167$ = 0001 0110 0111 in packed BCD' },

  { kind: 'heading', text: 'Excess-3 and the Non-Weighted Family' },
  { kind: 'para', text: '**Excess-3** is a non-weighted code with a recipe so small a five-year-old can run it. To code a digit, first add 3 to it. Then write the answer in 4 bits. That is the whole code — hence the name: excess three. Coding 279 digit by digit: $2 + 3 = 5$ gives 0101, $7 + 3 = 10$ gives 1010, $9 + 3 = 12$ gives 1100. So 279 becomes 0101 1010 1100. Each nibble is exactly the 8421 nibble of section 2 with 0011 added. No weights anywhere — just one little push of +3.' },
  { kind: 'para', text: 'Can I prove the code is non-weighted, not just say it? Yes — in four moves. Suppose weights $w_3\\,w_2\\,w_1\\,w_0$ existed, each codeword the sum of its set-bit weights. Code 0 = 0011 has value 0, so $w_1 = w_0 = 0$. Code 1 = 0100 then forces $w_2 = 1$. But now code 2 = 0101 would read $w_2 + w_0 = 1$, and it must read 2. No assignment survives. *Non-weighted* is a theorem about excess-3, not a complaint. What the code offers instead is a gift 8421 does not have.' },
  { kind: 'derivation',
    title: 'Self-complementing: flipping bits does the 9\'s complement',
    statement: 'Flip every bit of the excess-3 code of digit $d$ and — with no arithmetic at all — you hold the excess-3 code of $9 - d$.',
    steps: [
      { label: 'A code is an offset', formula: 'E(d) = d + 3', explanation: 'Every excess-3 codeword is its digit plus three, in 4 bits. That is the whole code.' },
      { label: 'Inversion is subtraction from all ones', formula: '\\overline{E(d)} = 15 - (d + 3)', explanation: 'Flipping 4 bits is the same as subtracting from 1111 — from fifteen.' },
      { label: 'Collect terms', formula: '15 - d - 3 = 12 - d', explanation: 'One little subtraction is all that remains.' },
      { label: 'Split the twelve', formula: '12 - d = (9 - d) + 3 = E(9 - d)', explanation: 'The answer splits: it is the digit 9 − d, pushed through the same +3 offset. Flipping bits maps every digit at once.' },
      { label: 'Witnesses from the census', formula: '\\texttt{0101} \\to \\texttt{1010}, \\quad \\texttt{0011} \\to \\texttt{1100}', explanation: '0101 codes 2 (2 + 3 = 5). Inverted it is 1010, the code of 7 — and 9 − 2 = 7. From the far end, 0011 (digit 0) flips to 1100, the code of 9 — the nibble that closed 279 above.' },
    ],
    result: 'Excess-3 is **self-complementing**: the 9\'s complement of any coded digit is its bitwise complement — one inverter per bit instead of a subtraction.' },
  { kind: 'callout', tone: 'historical', title: 'Why the 1950s wanted this', text: 'Seat 1.3 established that machines subtract by adding a complement. For a decimal machine, forming the 9\u2019s complement of a register the ordinary way meant a subtract-from-all-nines pass through the adder — a whole extra operation for every number. In excess-3 the same complement is a wire: one inverter per bit, zero arithmetic. Several 1950s machines and calculators adopted it for exactly this reason: one binary adder serves both addition and 9\u2019s-complement subtraction. Choose a code for the hardware it saves, not for the prettiness of its table.' },
  { kind: 'terms', items: [
    { term: 'weighted code', def: 'A code where each codeword equals the sum of the weights carried by its 1-bits; 8421 BCD (weights 8, 4, 2, 1) is the classic example.' },
    { term: 'non-weighted code', def: 'A code no weights can explain — proved for excess-3 above; the codeword follows the digit by an offset or an ordering instead.' },
    { term: 'self-complementing code', def: 'A decimal code where flipping every bit of digit d\u2019s codeword gives the codeword of 9 − d — the 9\u2019s complement becomes a wiring trick, not a computation.' },
  ] },
  { kind: 'para', text: 'The family has more members, but the shopping list is already here. BCD buys faithful decimal display and money sums — it costs the +6 correction stage. Excess-3 buys the cheapest possible complement — it costs an unintuitive offset. Gray, the next section\u2019s code, buys the cheapest possible transitions — it costs being useless for arithmetic. A code is a hardware decision. The Computer Organization volume on this shelf will keep charging interest on it.' },

  { kind: 'heading', text: 'Gray Code: One Step at a Time' },
  { kind: 'para', text: 'Binary counting gets rough at its edges. Watch 7 step to 8 in ordinary 8421: 0111 becomes 1000, and all four bits flip at once. A sensor that peeks mid-flip — one track lagging its neighbor by a few nanoseconds — can read almost anything for a blink. **Gray code** keeps the same sixteen 4-bit patterns but lines them up so counting from 0 to 15 turns exactly one bit per step. Like climbing stairs one step at a time, never leaping. It is also called *reflected binary*: the second half of the census below is the first half mirrored, one new bit switched on. The name honors Frank Gray of Bell Labs, whose 1950s pulse-code work made the ordering famous.' },
  { kind: 'table',
    caption: 'The complete 4-bit Gray census — decimal value : Gray codeword. Rows start at 0, 4, 8, 12; columns add 0–3. Walk the table in reading order, including the wrap from 1000 back to 0000: exactly one bit flips per step.',
    head: ['+ 0', '+ 1', '+ 2', '+ 3'],
    rows: [
      ['0 : 0000', '1 : 0001', '2 : 0011', '3 : 0010'],
      ['4 : 0110', '5 : 0111', '6 : 0101', '7 : 0100'],
      ['8 : 1100', '9 : 1101', '10 : 1111', '11 : 1110'],
      ['12 : 1010', '13 : 1011', '14 : 1001', '15 : 1000'],
    ] },
  { kind: 'para', text: 'Check the promise by walking the census yourself. 0000 → 0001 flips the last bit. 0001 → 0011 flips the second-to-last. 0011 → 0010 flips the last again. 0010 → 0110 flips the 4-weight bit. Every arrow on this table — across a row, down a column, around the wrap from 1000 back to 0000 — moves exactly one bit. Now compare the 8421 census of section 2: the very same step 7 → 8 flips four bits at once. In the error-detection seat\u2019s language, neighboring Gray codewords sit at Hamming distance exactly 1.' },
  { kind: 'figure',
    caption: 'The Gray wheel: all sixteen 4-bit Gray codewords in counting order around a rim, 0000 through 1000. Every step to the next codeword flips exactly one bit, and the rim closes with the single-bit wrap from 1000 back to 0000.',
    svg: cf16GrayWheelSvg() },
  { kind: 'para', text: 'Shaft encoders are this code\u2019s classic customer. Imagine a spinning wheel with the pattern painted as ring tracks — one track per bit — and little readers peeking at one angle. The reading crosses track lines all the time, and no reader switches all its tracks in the same instant. On a Gray wheel, the worst that lag can do is flicker between the two values sharing the line: a misread of one count. On a binary wheel, the same straddle across the 0111/1000 line can emit almost any pattern the lagging and leading tracks mix together — a wildly wrong position with no warning at all. One bit per step is what turns a position sensor from \u201cabout right\u201d to trustworthy.' },
  { kind: 'para', text: 'Logic design fell in love with the same ordering for a different reason. A **Karnaugh map** — a puzzle grid for simplifying logic — lines up its row and column headings in Gray sequence. So any two cells sitting side by side differ in exactly one input variable. Circle a block of neighboring cells, and it collapses to a product term: the one variable that wiggles inside the block is the one the term drops. The census above is literally the heading order of every K-map you will ever fill in on the logic-design side of this shelf. One property, two jobs: sensing and simplifying. The instinct is the same one seat 1.5 charged to redundancy — here it is paid by ordering: never let a small physical cause make a big logical mess.' },
]


// part-dld16-c.ts — CS RUN 17 swarm, seat 1.6 chunk-c (agent DLD16).
// Sections 6-8 of lesson 1.6 'Binary Codes and Storage Registers'
// ('Binary <-> Gray Conversion', 'Character Codes: ASCII and UTF-8',
// 'Registers: Binary Information in Transit') + quiz + exercises.
// All four SVG builders referenced here (cf16CodeRegisterSvg,
// cf16BcdAdderSvg, cf16GrayConvertSvg, cf16Utf8Svg) are defined in
// part-dld16-a.ts and used by name only — never redefined.

export const blocks16c: Block[] = [
  { kind: 'heading', text: 'Binary to Gray, and Back Again' },
  { kind: 'para', text: 'The wheel from section 5 earned the Gray code its keep: it steps one bit at a time. But now comes a translation problem. A shaft encoder *reports* in Gray. A processor *computes* in binary. The two must translate. The good news: the translation is one tiny operation — **XOR** with the neighbor above. (XOR is the difference test: different bits give 1, matching bits give 0.) Each Gray bit is the XOR of two adjacent binary bits. The top bit simply copies, because it has no neighbor above to differ from. That one law turns any binary word into its Gray partner in one pass, left to right. No carries. No borrows. No ladders like seat 1.2\u2019s division. Neighbor-logic beats arithmetic on price.' },
  { kind: 'para', text: 'Going back is the same law run the other way. Copy the top bit. Then each binary bit is the binary bit just decided XORed with the current Gray bit. The chain carries the running answer downward, so the codeword alone is enough — the decoder never needs the original binary. The 8-bit witness below walks the full chain. And the census afterward proves the round trip loses nothing.' },
  { kind: 'formula', name: 'Binary to Gray: one XOR with the neighbor above', latex: 'G(i) = B(i+1) \\oplus B(i)', note: 'the top bit has no neighbor above, so it copies: G(w-1) = B(w-1); every lower Gray bit is one XOR of two adjacent binary bits' },
  { kind: 'formula', name: 'Gray to binary: carry the XOR down', latex: 'B(i) = B(i+1) \\oplus G(i)', note: 'start at the top, which copies; each binary bit reuses the binary bit just decided and the current Gray bit' },
  { kind: 'derivation', title: 'Decode Gray 10110100 to binary', statement: 'An encoder reports the Gray codeword $10110100$; the processor needs its binary value. Copy the top bit, then walk down with $b_i = b_{i+1} \\oplus g_i$.', steps: [
    { label: 'Copy the top bit', formula: 'b_7 = g_7 = 1', explanation: 'The top bit passes through unchanged — there is nothing above it to XOR with.' },
    { label: 'Decide b6', formula: 'b_6 = b_7 \\oplus g_6 = 1 \\oplus 0 = 1', explanation: 'XOR the binary bit just decided with the Gray bit below it.' },
    { label: 'Decide b5', formula: 'b_5 = b_6 \\oplus g_5 = 1 \\oplus 1 = 0', explanation: 'One XOR one cancels, and the carried answer flips to 0.' },
    { label: 'Decide b4', formula: 'b_4 = b_5 \\oplus g_4 = 0 \\oplus 1 = 1', explanation: 'Zero XOR one passes the Gray bit through.' },
    { label: 'Decide b3', formula: 'b_3 = b_4 \\oplus g_3 = 1 \\oplus 0 = 1', explanation: 'The carried 1 survives a 0 Gray bit.' },
    { label: 'Decide b2', formula: 'b_2 = b_3 \\oplus g_2 = 1 \\oplus 1 = 0', explanation: 'Another cancellation flips the carried answer back to 0.' },
    { label: 'Decide b1', formula: 'b_1 = b_2 \\oplus g_1 = 0 \\oplus 0 = 0', explanation: 'Zero XOR zero stays zero.' },
    { label: 'Decide b0', formula: 'b_0 = b_1 \\oplus g_0 = 0 \\oplus 0 = 0', explanation: 'The chain ends with the last bit unchanged.' },
    { label: 'Assemble and weigh', formula: '11011000 = 128 + 64 + 16 + 8', explanation: 'Read the decided bits top to bottom — that is the binary word. The weights price it.' },
  ], result: 'Gray $10110100$ decodes to binary $11011000 = 216$ — the pinned witness — and feeding $11011000$ back through $g_i = b_{i+1} \\oplus b_i$ returns exactly $10110100$.' },
  { kind: 'para', text: 'Is the conversion lossless? The census answers with no exceptions. Apply $g_i = b_{i+1} \\oplus b_i$ and then $b_i = b_{i+1} \\oplus g_i$ to every four-bit value, and you land back where you started. XOR is its own undo button ($x \\oplus x = 0$), so the second pass undoes the first exactly. **All 16 values survive binary -> gray -> binary intact**, and each binary word owns exactly one Gray partner. That one-to-one match is what makes Gray safe for encoders: no reading is ambiguous, and neighboring readings still differ in the one bit the wheel promised.' },
  { kind: 'table', caption: 'The round-trip census: every four-bit value walks binary -> gray -> binary and comes home as itself — all 16 survive, so the conversion is a bijection.', head: ['n', 'binary', 'gray', 'binary again', 'n', 'binary', 'gray', 'binary again'], rows: [
    ['0', '0000', '0000', '0000', '8', '1000', '1100', '1000'],
    ['1', '0001', '0001', '0001', '9', '1001', '1101', '1001'],
    ['2', '0010', '0011', '0010', '10', '1010', '1111', '1010'],
    ['3', '0011', '0010', '0011', '11', '1011', '1110', '1011'],
    ['4', '0100', '0110', '0100', '12', '1100', '1010', '1100'],
    ['5', '0101', '0111', '0101', '13', '1101', '1011', '1101'],
    ['6', '0110', '0101', '0110', '14', '1110', '1001', '1110'],
    ['7', '0111', '0100', '0111', '15', '1111', '1000', '1111'],
  ] },
  { kind: 'example', title: 'Illustration 3. Turn 216 into Gray and back, both ways in one breath.', steps: [
    'Take the binary: $216 = 11011000$ (its set weights are $128 + 64 + 16 + 8$).',
    'So, forward to Gray with $g_i = b_{i+1} \\oplus b_i$: the top bit copies as $1$; then $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ — Gray $10110100$.',
    'Now, reverse with $b_i = b_{i+1} \\oplus g_i$: top bit $1$; then $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ — binary $11011000$ again.',
    'Check: the two codewords undo each other exactly. All eight XORs are checked line by line, and the value $216$ reappears — the round trip neither grows nor loses a bit.',
    'Hence binary $11011000 = 216 \\leftrightarrow$ Gray $10110100$, both ways: one XOR with the neighbor above to encode, one XOR carried downward to decode.',
  ] },

  { kind: 'heading', text: 'Character Codes: ASCII and UTF-8' },
  { kind: 'para', text: 'So far our codes named numbers. Now they name letters. **ASCII** — the American Standard Code for Information Interchange — gives each character a 7-bit code. That is a census of $2^7 = 128$ codes. **95 are printable**: letters, digits, punctuation, space. The other 33 are the invisible helpers — the 32 control characters (codes $\\text{0x00}$ through $\\text{0x1F}$) plus DEL at $\\text{0x7F}$ — teletype-era commands like carriage return and bell that *act* instead of printing. The census is the design. Seven bits were judged enough for English text, and the printable band has carried every plain-text file since.' },
  { kind: 'terms', items: [
    { term: 'control character', def: 'One of the 32 codes 0x00-0x1F (plus DEL, 0x7F) that orders an action — newline, bell, escape — instead of printing a mark; the reason ASCII holds 128 codes but only 95 printable ones.' },
    { term: 'code point', def: 'A character\u2019s number in the big Unicode table, written U+hhhh; UTF-8\u2019s job is to pick byte shapes that carry it.' },
    { term: 'UTF-8', def: 'The variable-width character code that stores each code point in 1 to 4 bytes — small code points up to U+007F take one byte, exactly like ASCII.' },
  ] },
  { kind: 'para', text: 'The capital letters live in order, starting at $\\text{0x41}$. So a word is just a short list of small numbers — like name tags on hooks. The pinned witnesses for this lesson\u2019s word CODE are C = $\\text{0x43} = 67$, O = $\\text{0x4F} = 79$, D = $\\text{0x44} = 68$, E = $\\text{0x45} = 69$. Each is seven bits; each becomes one byte once stored. Notice the arithmetic hiding inside: a letter\u2019s code follows its place in the alphabet. That is why stepping 2 up from C\u2019s 67 lands exactly on E\u2019s 69. Code arithmetic is ordinary arithmetic on the name tags.' },
  { kind: 'table', caption: 'Four letters of the word CODE — each one a 7-bit ASCII code, each one a byte when stored.', head: ['Letter', 'Hex', 'Binary (7 bits)', 'Decimal'], rows: [
    ['C', '0x43', '1000011', '67'],
    ['O', '0x4F', '1001111', '79'],
    ['D', '0x44', '1000100', '68'],
    ['E', '0x45', '1000101', '69'],
  ] },
  { kind: 'para', text: 'Four bytes fit a 32-bit register, so the whole word packs into one machine word. C takes the most significant byte; then O, D and E step down from there. The packed word is $\\text{0x434F4445}$. Nothing was squeezed or shrunk — the register simply holds four codes side by side. Slice it back into bytes, and the word spells itself again. This packing habit — characters as bytes, bytes as words — is how text-printing processors have really stored words all along.' },
  { kind: 'figure', caption: 'Figure 3. The 32-bit register holding \u2018CODE\u2019: bytes 43 4F 44 45 from most significant to least — C, O, D, E — the packed word 0x434F4445.', svg: cf16CodeRegisterSvg() },
  { kind: 'para', text: 'ASCII\u2019s 128 codes cannot hold the whole world\u2019s writing. So **Unicode** gives every character its own number, called a **code point**. Then UTF-8 picks a byte shape sized to that number. \u2018A\u2019 is U+0041 — small enough for the one-byte shape. UTF-8 stores it as $\\text{41}$: exactly one byte, identical to ASCII. The Devanagari letter अ is U+0905 — too big for one byte — so UTF-8 spends three: $\\text{e0}\\ \\text{a4}\\ \\text{85}$. One lead byte announces the three-byte shape; two continuation bytes carry the code point\u2019s bits. Width follows size, not language. The same machinery that stored CODE stores अ — just with more bytes.' },
  { kind: 'callout', tone: 'insight', title: 'ASCII never left', text: 'UTF-8 was built so the one-byte case and ASCII agree byte for byte: each of the 95 printable codes stores as its own single byte. A file of pure ASCII is already a valid UTF-8 file — which is why decades of pre-Unicode text survived the transition untouched. It also means the lead byte always announces the width: 0xxx = one byte, 110x = two, 1110 = three. The parser reads the shape before the payload — like reading a parcel\u2019s sticker before opening the box.' },

  { kind: 'heading', text: 'Registers: Bits in Transit' },
  { kind: 'terms', items: [
    { term: 'register', def: 'A row of flip-flops inside the processor that holds one fixed-width bit pattern — the little storage shelf every later book on this shelf is written in.' },
    { term: 'register transfer', def: 'The operation R2 <- R: fill the destination register with a copy of the source\u2019s pattern; the source keeps its value.' },
  ] },
  { kind: 'para', text: 'Everything this lesson encoded — BCD digits, Gray steps, ASCII letters — ends its journey in a register. A register is like a toy shelf with numbered spots: each spot holds one bit, on or off, until someone changes it. An 8-bit register R holding $10110101$ is holding the number 181 ($128 + 32 + 16 + 4 + 1$). Equally, it is just eight remembered voltage levels, or one byte of a packed word. The reading depends on the code in play. The holding does not. The pattern is the information, and the register is where it sits while the machine works.' },
  { kind: 'para', text: 'Now move it — or rather, copy it. The **register transfer** $R2 \\leftarrow R$ loads R2 with the pattern R holds. Afterward *both* registers hold $10110101 = 181$. Nothing left R. Why copy? Because a source that erased itself would break every later reader — the loop counter, the fetched instruction, the character waiting to print. In register language, "move" always means "copy the value, keep the source." True destruction is a separate, deliberate act — like clearing R to $00000000$.' },
  { kind: 'para', text: 'Width sets the stage. A 16-bit register holding $-1$ in two\u2019s complement — seat 1.3\u2019s signing law — holds $1111111111111111$: sixteen ones, the sign-extended widening of the 8-bit $\\text{0xFF}$. Read the same bits unsigned and they say 65,535 ($\\text{0xFFFF}$, seat 1.2\u2019s census). Read them signed and they say $-1$. Same register, same pattern, two honest readings. The code chooses; the register only remembers.' },
  { kind: 'para', text: 'This is the doorstep the shelf\u2019s next book stands on. **Computer Organization and Architecture** opens with register-transfer language — $R2 \\leftarrow R$, $M[addr] \\leftarrow R1$, one arrow per clock tick — because every instruction a processor runs is a sentence in exactly this grammar of copies. **Networks** carries the same patterns between machines, frame by frame. **Cryptography** transforms them with arithmetic that never leaves the register\u2019s width. This chapter began with one wire holding two voltage levels. It ends with registers holding patterns — the medium every later book writes in.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'Register questions turn on exactly three pinned ideas: a transfer **copies** (the source survives: $R2 \\leftarrow R$ leaves both at $181$); width fixes the reading ($-1$ is all ones in any width — sixteen ones in 16 bits); and packing is positional (first character in the most significant byte: \u2018CODE\u2019 = 0x434F4445). One line of notation, one pattern, one reading — answer and move on.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Carry the XOR down the codeword: the Gray pattern $10110100$ decodes to which binary word?', options: ['$11011000$, which is $216$', '$11011001$, which is $217$', '$01001011$, which is $75$', '$11111111$, which is $255$', '$00110100$, which is $52$'], answer: 0, explain: 'Walk the chain: $b_7 = 1$, $b_6 = 1 \\oplus 0 = 1$, $b_5 = 1 \\oplus 1 = 0$, $b_4 = 0 \\oplus 1 = 1$, $b_3 = 1 \\oplus 0 = 1$, $b_2 = 1 \\oplus 1 = 0$, $b_1 = 0 \\oplus 0 = 0$, $b_0 = 0 \\oplus 0 = 0$. Binary $11011000$, weighing $128 + 64 + 16 + 8 = 216$ — the pinned witness, so (a) is right. (b) flips the last bit — one slip in the final XOR. (c) is seat 1.3\u2019s byte $\\text{0x4B}$, the 1\u2019s complement of 180 — a complement is not a Gray decode. (d) is the all-ones byte you would get by XORing against ones — inversion, a move this rule never makes. (e) drops the leading 1, but the top bit always copies.' },
    { q: 'The letters C, O, D, E — ASCII $\\text{0x43}$, $\\text{0x4F}$, $\\text{0x44}$, $\\text{0x45}$ — pack into one 32-bit register as which word?', options: ['$\\text{0x45444F43}$ - the bytes reversed', '$\\text{0x434F4446}$ - the low byte one above E', '$\\text{0x434F4544}$ - D and E swapped in the low half', '$\\text{0x434F4445}$ - C most significant, E least', '$\\text{0x4F434544}$ - O and C swapped in the high half'], answer: 3, explain: 'Packing is positional: the first character takes the most significant byte. C ($\\text{0x43}$) on bits 31-24, O ($\\text{0x4F}$) on 23-16, D ($\\text{0x44}$) on 15-8, E ($\\text{0x45}$) on 7-0 — the pinned word $\\text{0x434F4445}$, so (d) is right. (a) reverses the bytes and would read back EDOC. (b) bumps the low byte to $\\text{0x46}$ — the letter F, a one-byte slip. (c) swaps D and E in the low half. (e) swaps C and O in the high half. Same bytes, different addresses, different word.' },
    { q: 'The Devanagari letter अ (U+0905) travels in UTF-8 as:', options: ['one byte: $\\text{41}$ - every code point fits a byte', 'two bytes: $\\text{c0}\\ \\text{85}$', 'two bytes: $\\text{09}\\ \\text{05}$ - the code point number split in half', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{84}$', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{85}$'], answer: 4, explain: 'U+0905 is twelve significant bits ($100100000101$) — too wide for the one-byte shape $0\\text{xxxxxxx}$ — so it takes the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$. Pad to $0000100100000101$, split $4 + 6 + 6$ as $0000\\,|\\,100100\\,|\\,000101$, and assemble $11100000\\ 10100100\\ 10000101$ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ — the pinned triple, so (e) is right. (a) is the letter A\u2019s one-byte ride — only code points up to U+007F fit one byte. (b) starts with $\\text{c0}$ — a lead byte UTF-8 never allows. (c) splits the raw code-point number into bytes, which UTF-8 never does: it scatters bits into marked shapes. (d) carries $000100$ where the code point has $000101$ — one continuation bit short.' },
    { q: 'Register R holds $10110101$ (= 181). The transfer $R2 \\leftarrow R$ executes. What is true afterward?', options: ['R clears to $00000000$ and R2 holds $181$ - a transfer moves', 'R holds $181$ and R2 holds $01001010$ - the transfer complements', 'both R and R2 hold $10110101 = 181$ - a transfer copies', 'R holds $181$ and R2 holds $10110110$ - one bit drifted in transit', 'R keeps $1011$ and R2 receives $0101$ - the word splits across both'], answer: 2, explain: 'A register transfer copies the whole stored pattern: R2 is loaded and R keeps its value, so both read $10110101 = 181$ — the pinned semantics, so (c) is right. (a) describes a move that clears the source — transfers never clear. (b) describes inversion ($01001010 = 74$) — seat 1.3\u2019s complement operation, not a transfer. (d) drifts one bit to $10110110 = 182$ — silent flips are seat 1.5\u2019s error-detection problem, not the transfer\u2019s job. (e) splits the word into nibbles across two registers — a transfer moves the whole width at once.' },
    { q: 'A 16-bit register stores the two\u2019s-complement value $-1$. Its sixteen bits are which pattern?', options: ['$1000000000000001$ - sign bit plus magnitude', '$1111111111111111$ - all sixteen ones', '$1111111111111110$ - ones-complement style', '$0000000000000001$ - the smallest nonzero pattern', '$0111111111111111$ - the largest positive 16-bit value'], answer: 1, explain: 'Seat 1.3\u2019s law makes $-1$ the all-ones word at every width, and sign extension keeps it that way: the 8-bit $\\text{0xFF}$ widens to $1111111111111111$ ($\\text{0xFFFF}$), so (b) is right. (a) is sign-magnitude\u2019s $-1$ — a different family, one with two zeros. (c) is the one\u2019s-complement $-1$, exactly one short of all ones. (d) is simply $+1$, the smallest positive pattern. (e) is $\\text{TMax} = 32767$, the most positive 16-bit value — the opposite corner of the range.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Add $7 + 8$ in BCD, and drive the $+6$ correction until the answer is legal BCD.', solution: [
        'Take the digit addition: $0111 + 1000 = 1111$ — binary 15. But $1111$ sits in the invalid band $1010$-$1111$, so no legal BCD digit exists for it.',
        'So, apply the correction law — a digit above 9 gets fixed by adding $0110$ (6): $1111 + 0110 = 1\\ 0101$.',
        'Now, split the result: the carry $1$ becomes the next BCD digit; $0101$ is the fixed digit, giving $0001\\ 0101$.',
        'Check: $0001\\ 0101$ reads as BCD 15, and $7 + 8 = 15$ — the pinned witness, digit by digit.',
        'Hence BCD $7 + 8 = (0001\\ 0101)_{\\text{BCD}} = 15$ — the trip through the invalid band is exactly what calls for the $+6$.',
      ], answer: '0001 0101 = 15', figures: [{ caption: 'The 7+8 correction walk: 0111 + 1000 = 1111 lands in the invalid band; +0110 lifts it to 1 0101, read back as 0001 0101 = 15.', svg: cf16BcdAdderSvg() }] },
      { q: 'Encode $279$ in BCD 8421 and in excess-3. Which excess-3 digits are invalid BCD words?', solution: [
        'Take the digits: $2$, $7$, $9$.',
        'So, BCD 8421 keeps each digit as itself: $2 \\to 0010$, $7 \\to 0111$, $9 \\to 1001$ — giving $0010\\ 0111\\ 1001$, the pinned encoding.',
        'Now, excess-3 adds 3 to every digit first: $2 + 3 = 5 \\to 0101$, $7 + 3 = 10 \\to 1010$, $9 + 3 = 12 \\to 1100$ — giving $0101\\ 1010\\ 1100$.',
        'Check the band: as BCD, $1010$ and $1100$ fall inside the invalid range $1010$-$1111$. Legal excess-3, illegal 8421 — the two codes\u2019 whole difference in one glance.',
        'Hence $279 \\to 0010\\ 0111\\ 1001$ in BCD and $0101\\ 1010\\ 1100$ in excess-3.',
      ], answer: 'BCD 0010 0111 1001; excess-3 0101 1010 1100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Turn the Gray codeword $10110100$ into binary, then take the binary back to Gray to prove the round trip.', solution: [
        'Take the reverse rule: the top bit copies, then each binary bit is the binary bit just decided XORed with the current Gray bit, $b_i = b_{i+1} \\oplus g_i$.',
        'So, walk down: $b_7 = 1$; $b_6 = 1 \\oplus 0 = 1$; $b_5 = 1 \\oplus 1 = 0$; $b_4 = 0 \\oplus 1 = 1$; $b_3 = 1 \\oplus 0 = 1$; $b_2 = 1 \\oplus 1 = 0$; $b_1 = 0 \\oplus 0 = 0$; $b_0 = 0 \\oplus 0 = 0$ — binary $11011000$.',
        'Now, weigh it: $128 + 64 + 16 + 8 = 216$ — the pinned decoding.',
        'Check the return trip with $g_i = b_{i+1} \\oplus b_i$: top bit $1$; then $0, 1, 1, 0, 1, 0, 0$ in order — Gray $10110100$ again, bit for bit, exactly as the 16-value census promised.',
        'Hence Gray $10110100 \\leftrightarrow$ binary $11011000 = 216$, lossless both ways.',
      ], answer: 'binary 11011000 = 216; round-trips to 10110100', figures: [{ caption: 'The XOR ladder: 10110100 decodes down the chain to 11011000 = 216, and the forward rule returns 10110100.', svg: cf16GrayConvertSvg() }] },
      { q: 'Pack the ASCII letters C, O, D, E into one 32-bit register, most significant byte first, then give the hex readout.', solution: [
        'Take the codes: $\\text{C} = \\text{0x43} = 67$, $\\text{O} = \\text{0x4F} = 79$, $\\text{D} = \\text{0x44} = 68$, $\\text{E} = \\text{0x45} = 69$. Each is one byte.',
        'So, hand out the slots: C takes bits 31-24, O takes 23-16, D takes 15-8, E takes 7-0.',
        'Now, assemble: $\\text{0x43}$ | $\\text{0x4F}$ | $\\text{0x44}$ | $\\text{0x45}$ read byte by byte and you get $\\text{0x434F4445}$.',
        'Check the unpacking: slice $43\\ 4F\\ 44\\ 45$ back into bytes and C, O, D, E spell themselves again — the pinned packed word, round-tripped.',
        'Hence the register holds $\\text{0x434F4445}$; reading it as text is just slicing bytes.',
      ], answer: '0x434F4445' },
    ] },
    { level: 'L3', questions: [
      { q: 'Show why \u2018A\u2019 needs one UTF-8 byte but अ (U+0905) needs three, and build the three bytes.', solution: [
        'Take \u2018A\u2019: its code point is U+0041, below the U+0080 edge, so the one-byte shape $0\\text{xxxxxxx}$ holds it — UTF-8 stores $\\text{41}$, one byte, identical to ASCII.',
        'So, now अ: U+0905 is $\\text{0x0905} = 2309$. Its twelve significant bits are $100100000101$ — too wide for one byte, so it needs the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$.',
        'Now, split the bits: pad to sixteen as $0000100100000101$ and divide $4 + 6 + 6$ into $0000\\,|\\,100100\\,|\\,000101$.',
        'Check the assembly: $1110\\ 0000 = \\text{e0}$, then $10\\ 100100 = \\text{a4}$, then $10\\ 000101 = \\text{85}$ — the pinned triple $\\text{e0}\\ \\text{a4}\\ \\text{85}$, three bytes.',
        'Hence \u2018A\u2019 = $\\text{41}$ (one byte) and अ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ (three bytes): UTF-8 width follows the size of the code point.',
      ], answer: "'A' = 41 one byte; U+0905 = e0 a4 85 three bytes", figures: [{ caption: 'Two shapes, one code: \u2018A\u2019 rides the one-byte shape 0x41; U+0905 spreads 4+6+6 bits across e0 a4 85.', svg: cf16Utf8Svg() }] },
      { q: 'Register R holds $10110101$. Say its decimal reading, what a transfer to R2 leaves in each register, and the 16-bit two\u2019s-complement pattern for $-1$.', solution: [
        'Take R\u2019s bits: $10110101 = 128 + 32 + 16 + 4 + 1 = 181$ — the pinned value.',
        'So, transfer: $R2 \\leftarrow R$ copies. Afterward both registers hold $10110101 = 181$, and the source keeps its value.',
        'Now, the 16-bit question: seat 1.3\u2019s two\u2019s-complement law makes $-1$ the all-ones word, sign-extended from the 8-bit $\\text{0xFF}$: $1111111111111111$.',
        'Check the reading: the same bits read unsigned as $65535 = \\text{0xFFFF}$ (seat 1.2\u2019s census) and signed as $-1$. Same pattern; the code chooses the meaning.',
        'Hence $R = 181$, both registers hold $181$ after the copy, and $-1$ in 16 bits is sixteen ones. The register is the medium; width sets the reading.',
      ], answer: 'R = 181; both registers hold 181 after the copy; -1 = 1111111111111111' },
    ] },
  ] },

  // --- Top-up enrichment (retry pass): appended after quiz/exercises per the
  // part-dld11-c / part-dld12-c precedent. Pure addition; no existing block touched.

  { kind: 'heading', text: 'The Census Audited: Category Errors and Wire Tricks' },
  { kind: 'para', text: 'The six orphan patterns deserve one last look, because they sharpen what a code is. As pure binary, 1010 through 1111 are simply ten through fifteen — legal, weighable values that seat 1.2 prices in any base. As BCD digits they name nothing. The 8421 map stops at 1001. So a circuit that emits one has not made an arithmetic slip — it has made a **category error**: it offered a pattern the code\u2019s contract excludes, like playing a card from a different deck. Seen this way, the +6 correction of section 3 is category-error repair in flight. The raw sum 1111 of $7 + 8$ is a fine binary fifteen and an illegal BCD digit, and adding 0110 walks it into two legal decades, 0001 0101. Ten states are decimal. Six are not. That boundary is the whole census.' },
  { kind: 'para', text: 'Run the excess-3 trick on this lesson\u2019s own word, and it stops being a table fact. The pinned encoding sends $279$ to $0101\\ 1010\\ 1100$. Invert every bit and the word becomes $1010\\ 0101\\ 0011$. Read it back through the same $+3$ offset - $1010$ is $10 - 3 = 7$, $0101$ is $5 - 3 = 2$, $0011$ is $3 - 3 = 0$ — and the inverted word spells $720$, exactly the 9\u2019s complement of 279. Twelve inverters did what seat 1.3\u2019s decimal machinery would have charged as a subtract-from-all-nines pass through the adder. That is the self-complementing property made real: not a table curiosity but a wiring decision that deletes an operation.' },
  { kind: 'para', text: 'The Gray wheel\u2019s single-step promise is a boundary story too, and the pinned census tells it exactly. Between sector 7 and sector 8 the codewords are 0100 and 1100: only the top bit differs. So a detector caught on that edge can flicker only between 7 and 8 — one count of doubt, never a third value. The wrap from 15 back to 0 keeps the same promise: 1000 and 0000 differ in that top bit alone. On a binary wheel, the straddle from 0111 to 1000 flips four bits, and a lagging track can mix the old low three bits 111 with the new top bit 1 and read 1111 — fifteen — where the truth was seven or eight. Bounded error against unbounded error: that is why shaft encoders still pay for Gray disks.' },
  { kind: 'example',
    title: 'Illustration 4. Flip the excess-3 word of 279 and get the 9\u2019s complement free',
    steps: [
      'Take the pinned encoding: $279$ in excess-3 is $0101\\ 1010\\ 1100$ — nibbles for $2 + 3 = 5$, $7 + 3 = 10$, $9 + 3 = 12$.',
      'So, invert every bit: $0101 \\to 1010$, $1010 \\to 0101$, $1100 \\to 0011$ — the word $1010\\ 0101\\ 0011$, built from twelve inverters and no adder.',
      'Now, read each nibble back through the same offset: $10 - 3 = 7$, $5 - 3 = 2$, $3 - 3 = 0$ — digits $7, 2, 0$, so the word codes $720$.',
      'Check the meaning: $999 - 279 = 720$ — the 9\u2019s complement, formed here in one wire delay instead of seat 1.3\u2019s subtract-from-all-nines pass.',
      'Hence inversion *is* the 9\u2019s complement in excess-3: the self-complementing property, watched on this lesson\u2019s own encoding, not just read off a table.',
    ],
    answer: '0101 1010 1100 inverted = 1010 0101 0011 = excess-3 of 720 = the 9\'s complement of 279' },

  { kind: 'heading', text: 'The Copy, the Pack, and the Wires Ahead' },
  { kind: 'para', text: 'Say with precision what the transfer $R2 \\leftarrow R$ copies. Vagueness hides the point. It copies the **pattern**: all eight bits of $10110101$ arrive together in R2 in one event, and afterward both registers hold $181$ — the pinned semantics. It does not copy a *meaning*, because no meaning lives in the register. 181 is the unsigned reading, and the transfer neither knows nor cares which reading you plan to use. Read the copied word as two BCD nibbles, and the high nibble 1011 is one of the six orphans — a category error, caught by the same census that guards section 2, while the transfer itself stays clean. Pattern moves. Interpretation stays behind with the reader. That separation is the register-transfer vocabulary the Computer Organization book writes its first sentences in.' },
  { kind: 'para', text: 'Packing earns the same precision. The 32-bit word $\\text{0x434F4445}$ is not a value anyone adds up. It is four byte-slots in a fixed order — C at bits 31-24 ($\\text{0x43} = 67$), O at 23-16 ($\\text{0x4F} = 79$), D at 15-8 ($\\text{0x44} = 68$), E at 7-0 ($\\text{0x45} = 69$) — and slicing it back into bytes spells the word again. UTF-8 makes the slots variable-width by rule: \u2018A\u2019 rides one byte ($\\text{41}$), while the Devanagari letter अ (U+0905) spends three ($\\text{e0}\\ \\text{a4}\\ \\text{85}$), its lead byte announcing the width before the payload begins. A register file holding text packs characters end to end — one byte each for the 95 printable ASCII codes, three for wide code points. The unpacking rule is pure position: read the lead byte\u2019s shape, then count what follows.' },
  { kind: 'para', text: 'Every copy and pack in this lesson is, physically, an event on wires — and seat 1.7 opens the machinery that makes such events lawful. A register\u2019s flip-flops hold $10110101$ as eight pairs of voltage levels. The logic families of the next seat guarantee those levels with noise margins of $0.4$ V per side for TTL and $1.45$ V for CMOS, so the pattern survives the trip from R to R2 intact — seat 1.5\u2019s fear of the flipped bit, answered in volts. The transfer happens on a clock tick: a $1\\,\\text{MHz}$ tick is $1\\,\\mu\\text{s}$, a $2\\,\\text{MHz}$ micro-cycle is $500\\,\\text{ns}$, and a 12-gate path at $8\\,\\text{ns}$ per gate spends $96\\,\\text{ns}$ of that budget — all numbers waiting one seat ahead, pinned and priced. The codes of this lesson are the *what*. The electronics of the next one is the *how*.' },
  { kind: 'callout', tone: 'insight', title: 'One ledger for the lesson', text: 'Three habits leave this lesson with you. Audit codes by census, never by arithmetic: 16 states for 10 digits means 1010-1111 are category errors, and a raw BCD sum of 1111 is the trigger for the +6 repair, not a verdict to ignore. Trust the boundary that moves one bit: Gray\u2019s single-step ordering bounds any encoder misread to one count, and $g_i = b_{i+1} \\oplus b_i$ converts both ways with nothing lost. Say what a transfer copies: the pattern, all bits at once, source intact — $R2 \\leftarrow R$ leaves both registers at $181$, and $\\text{0x434F4445}$ unpacks byte by byte to C, O, D, E. Everything else here is bookkeeping around those three.' },
]
export const lesson16: Lesson = {
  id: 'dld-binary-codes-and-storage-registers',
  number: '1.6',
  title: 'Binary Codes and Storage Registers',
  concepts: ['weighted vs non-weighted codes', 'BCD 8421', 'the six invalid BCD words', 'BCD +6 correction', 'excess-3 self-complementing', 'Gray code single-step property', 'binary-Gray conversion', 'ASCII and UTF-8', 'register transfer'],
  objectives: ['encode and decode BCD, excess-3 and Gray codes by hand', 'apply the BCD +6 correction law to a broken digit sum', 'pack characters into a 32-bit register, byte by byte', 'explain what a register transfer copies — and what it leaves alone'],
  prerequisites: ['dld-number-base-conversions', 'dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks16a, ...blocks16b, ...blocks16c],
}
