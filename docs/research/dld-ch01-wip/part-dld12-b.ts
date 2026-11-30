import type { Block } from '../../../src/data/library/types'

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
    return `<text x="${x}" y="${y0 + 106}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">${d}</text>`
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
  { kind: 'para', text: 'Integers convert downward by division; fractions convert downward by multiplication. To turn a fraction into base $r$, multiply by $r$ repeatedly: each product\'s integer part is the next digit, and the fractional part feeds the next round. The direction is the mirror of the ladder - digits come out *after* the point, in order, first multiplication first digit - and the method is honest the same way: every step is checkable. Seat 1.2\'s first meeting with this ladder is also the library\'s first meeting with a hard fact: **not every decimal fraction terminates in binary.**' },
  { kind: 'example', title: 'Illustration 4. Walk the multiplication ladder for $0.625$ and see it terminate.', steps: [
    'Take $0.625 \\times 2 = 1.25$ - integer part 1, so the first binary digit is 1; $0.625 \\to 0.101$ has begun.',
    'Now, the remainder $0.25 \\times 2 = 0.5$ - integer part 0, next digit 0.',
    'So, $0.5 \\times 2 = 1.0$ - integer part 1, next digit 1; and the fraction is now exactly zero, so the ladder stops.',
    'Hence $(0.625)_{10} = (0.101)_2$ exactly - which checks, since $0.101_2 = 1/2 + 1/8 = 5/8 = 0.625$.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The ladder that never ends', text: 'Try $0.4$: the products run $0.8, 1.6, 1.2, 0.4$ and the fractional part is back where it started - the digit pattern $0110$ repeats forever, so $(0.4)_{10} = (0.0110\\,0110\\ldots)_2$ with period 0011. Likewise $(0.7)_{10} = (0.1011\\,0011\\,0011\\ldots)_2$. A terminating decimal usually does not terminate in binary, because terminating needs a denominator that is a power of two, and $2/5$ and $7/10$ carry fives. Park this fact carefully: seat 1.4\'s whole story - why $0.1 + 0.2 \\ne 0.3$ inside a computer - grows from exactly this ladder.' },
  { kind: 'formula', name: 'The multiplication ladder (base r)', latex: 'd_{-1}d_{-2}\\ldots \\text{ of } 0.f:\\quad d_{-k} = \\lfloor r \\cdot f_{k-1} \\rfloor,\\quad f_k = r \\cdot f_{k-1} - d_{-k}', note: 'multiply the fraction by r, record the integer part as the next digit, continue with what remains; stop at 0 or when the pattern repeats' },

  { kind: 'heading', text: 'Octal and Hexadecimal: Binary in Compression' },
  { kind: 'para', text: 'Binary\'s honesty makes strings long, and long strings are hard to read, transcribe, and check. The fix is not a different system but a compression of the same one: because $8 = 2^3$ and $16 = 2^4$, every octal digit is exactly three binary digits and every hex digit is exactly four - no rounding, no loss, a perfect one-to-one repackaging. To go from binary to octal, split the bits into groups of three from the right (pad the leftmost group with leading zeros as needed) and read each group as one octal digit; to go to hex, split into fours. Going back is the same move in reverse: expand each digit to its 3- or 4-bit group. Nothing else is involved - this is why the chapter calls the craft honest: every conversion above is reversible by construction.' },
  { kind: 'figure', caption: 'The grouping board: one 16-bit word 1101001011110101, split into triples for octal (1 101 001 011 110 101 -> 151365) and into quads for hex (1101 0010 1111 0101 -> D2F5). Both readings name the same number.', svg: cf12GroupingSvg() },
  { kind: 'example', title: 'Illustration 5. Repackage the ladder\'s own result: $(10110111)_2$ in octal and hex.', steps: [
    'Take the word and group from the right in threes: $10\\,110\\,111 \\to$ pad to $010\\,110\\,111$.',
    'So, read each triple: $010 = 2$, $110 = 6$, $111 = 7$, giving $(267)_8$.',
    'Now, regroup in fours: $1011\\,0111$, and read each quad: $1011 = B$, $0111 = 7$, giving $(B7)_{16}$.',
    'Check back to decimal: $(267)_8 = 2 \\times 64 + 6 \\times 8 + 7 = 183$ and $(B7)_{16} = 11 \\times 16 + 7 = 183$.',
    'Hence one number, three costumes: $(10110111)_2 = (267)_8 = (B7)_{16} = (183)_{10}$ - and the two compressed forms were read straight off the bits, no division ladder needed.',
  ] },
  { kind: 'para', text: 'The compression works just as well for converting *decimal* results into the compact forms. Our chapter\'s three witnesses, all pinned: $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, and $(2026)_{10} = (11111101010)_2 = (3752)_8 = (7EA)_{16}$. Notice how the hex reading shrinks the 16-bit word of the figure to four characters - $(1101001011110101)_2 = (54005)_{10} = (151365)_8 = (D2F5)_{16}$ - and why, once you can read hex, the longer forms start to feel like the transliteration.' },

  { kind: 'heading', text: 'Hexadecimal Hands On' },
  { kind: 'para', text: 'Hex deserves its own hands-on section, because from chapter 2 onward this book writes machine patterns in hex without apology. The alphabet runs 0-9 then A-F carrying 10-15, and the place weights are the powers of sixteen: $16^0 = 1$, $16^1 = 16$, $16^2 = 256$, $16^3 = 4{,}096$, $16^4 = 65{,}536$. Reading is the weighted sum you already own; writing is the division ladder by 16. Two checks make hex work safe: each hex digit must unpack to exactly four bits (memorize the sixteen quads once and the system reads itself), and any hex number\'s last digit alone tells you the value mod 16.' },
  { kind: 'example', title: 'Illustration 6. Read $(F2E9)_{16}$ as a decimal number, then as bits.', steps: [
    'Take the weights: $F2E9 = F \\times 16^3 + 2 \\times 16^2 + E \\times 16 + 9$.',
    'So, substitute: $15 \\times 4{,}096 + 2 \\times 256 + 14 \\times 16 + 9 = 61{,}440 + 512 + 224 + 9$.',
    'Now, add: $61{,}440 + 512 = 61{,}952$; $+ 224 = 62{,}176$; $+ 9 = 62{,}185$.',
    'Check the unpacking: $F = 1111$, $2 = 0010$, $E = 1110$, $9 = 1001$, so $(F2E9)_{16} = (1111\\,0010\\,1110\\,1001)_2$.',
    'Hence $(F2E9)_{16} = (62{,}185)_{10} = (1111001011101001)_2$ - and the bit string repacks into octal as $17\\,135\\,121 \\to (171351)_8$ if ever needed.',
  ] },
  { kind: 'para', text: 'Why do programmers reach for hex rather than octal on modern machines? Width alignment. Memory is organized in bytes of 8 bits, and 8 divides 4 evenly: one byte is exactly two hex digits, a 16-bit word is four, a 32-bit word is eight. Octal\'s three-bit groups align with 8 only every third byte, which is why octal survives in niches (file permissions on Unix-like systems, where 9 permission bits form three octal digits) while hex became the lingua franca. The compression is the same craft either way - only the group width differs - and seat 1.6\'s ASCII tables will hand you your first real hex vocabulary: the letter codes 41 through 5A that every later book assumes you can read.' },
  { kind: 'heading', text: 'The Craft Under Pressure: Three Check-Sum Exercises' },
  { kind: 'para', text: 'A craft is only as good as its behaviour under pressure, and the pressure case for conversions is the awkward number: powers of the base, all-ones patterns, and values sitting one under a place weight. Three witnesses, all pinned, each chosen because a casual converter gets it wrong. First, the all-ones pattern: $(1111111111111111)_2$ reads $(65{,}535)_{10}$, $(177777)_8$, and $(FFFF)_{16}$ - and the honest shortcut is to see it as $2^{16} - 1$, the reason seat 1.3 will meet the same pattern as the byte for $-1$. Second, the one-under witness: $(2026)_{10} = (11111101010)_2$ - eleven bits, seven ones, a word whose hex spelling $(7EA)_{16}$ hides all that texture; compressions trade readability of structure for compactness, and both readings are the same number.' },
  { kind: 'para', text: 'Third, the double-digits witness: $(183)_{10}$ reads $(267)_8$ - and notice the octal digits 2, 6, 7 are exactly the three-bit groups $010, 110, 111$; nothing about the octal spelling suggests decimal 183, which is precisely why the check-back habit exists. The exercises at this lesson\'s end repeat every one of these patterns on fresh pinned numbers, and the quiz asks the meta-question: not "what is the conversion" but "which route is honest" - because the shelf\'s later books assume you can convert under exam pressure, not just with the ladder printed beside you.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s Digital Logic section asks base conversions three ways: straight conversion (fast, no trap), grouping (octal/hex from binary and back), and the count question ("how many bits does X need in base Y?" - answer $\\lfloor \\log_Y X \\rfloor + 1$ unless X is exactly a power of Y). Every route in this lesson feeds one of those three. The count formula\'s edge case is worth memorizing: $2^{10} = 1{,}024$ needs exactly 10 bits in binary, 4 digits in decimal, and $\\log_2 1024 = 10$ exact.' },

  { kind: 'heading', text: 'When the Ladder Never Lands: Repeating Fractions' },
  { kind: 'para', text: 'The multiplication ladder carries a secret every converter learns the hard way: most decimal fractions never terminate in binary. The clean witness is $(0.625)_{10}$: multiply twice and the ladder lands exactly - $0.625 \\times 2 = 1.25$ (bit 1), $0.25 \\times 2 = 0.5$ (bit 0), $0.5 \\times 2 = 1.0$ (bit 1, done) - giving $(0.101)_2$, and the check-back $1/2 + 1/8 = 5/8$ confirms exactness with no residue. The awkward witness is $(0.4)_{10}$: the same ladder runs $0.4 \\to 0.8 \\to 0.6 \\to 0.2 \\to 0.4$, and the moment the working fraction returns to a value you have already seen, the bits have started to repeat - $(0.4)_{10} = (0.011001100110\\ldots)_2$, the pinned census with period 0110 of length 4.' },
  { kind: 'para', text: 'Why did 0.625 land and 0.4 cycle? The termination law says a fraction terminates in base $r$ exactly when its reduced denominator divides a power of $r$. Here $0.625 = 5/8$ and $8 = 2^3$, so binary reaches it in three steps; $0.4 = 2/5$ still carries the factor 5, and no power of two is ever divisible by 5 - so no ladder of doublings can ever close the gap. The cycle length has its own bookkeeping: the ladder\'s remainders are the values $2, 4, 3, 1$ taken mod 5 - four distinct residues before the cycle closes - which is exactly why the pinned period is 4. Denominator decides both whether the ladder lands and, if it does not, how long the echo is.' },
  { kind: 'table', caption: 'The fraction census, recalled: exact landings versus honest repetitions, every row pinned.', head: ['witness', 'spelling', 'verdict'], rows: [
    ['$(0.625)_{10}$', '$(0.101)_2$', 'exact - $5/8$, ladder lands in 3 steps'],
    ['$(0.4)_{10}$', '$(0.011001100110 \\ldots)_2$', 'repeating - period 0110; after 12 places the remainder is back to $2/5$'],
    ['$(0.7)_{10}$', '$(0.101100110011 \\ldots)_2$', 'repeating - same denominator 5, same period 4, different phase'],
    ['$(101.101)_2$', '$45/8$', 'binary fraction with an exact decimal reading: $5.625$'],
    ['$(0.\\text{B}7)_{16}$', '$183/256$', 'hex fraction, exact: $0.714844$ - the denominator $256 = 16^2 = 2^8$'],
  ] },
  { kind: 'para', text: 'The two repeating witnesses make a subtle pair worth reading slowly. Both $0.4$ and $0.7$ reduce with denominator 5, so both repeat with the same period 4 - but their phases differ: $0.4$ starts its cycle at remainder $2$, $0.7$ at remainder $7 - 5 = 2$... no, more carefully: the ladder for $0.7$ runs $0.7 \\to 0.4$ after its first doubling, so $0.7$\'s bits are 1 then 0110 repeating - the pinned $(0.101100110011\\ldots)_2$. Same denominator, same period, different entry point into the same four-step echo. When seat 1.4 meets $(0.1)_{10}$ repeating with period 0011, you will recognize the shape immediately: denominator 10 reduces to 1/5 after the factor 2 is stripped, and the same mod-5 cycle runs underneath.' },
  { kind: 'callout', tone: 'warn', title: 'Truncation is not equality', text: 'Writing $(0.4)_{10}$ as the 12-place word $0.011001100110$ is a truncation, not a spelling. The check-back prices the damage: that word weighs $1/4 + 1/8 + 1/64 + 1/128 + 1/1024 + 1/2048 = 822/2048 = 0.399902\\ldots$ - close to $0.4$, short by about $9.77 \\times 10^{-5}$. The honest binary spelling carries the ellipsis or a repetition bar, and any prose that prints a finite word for a repeating fraction must say "truncated" out loud. Seat 1.4 turns exactly this honesty into IEEE 754\'s rounding rules.' },
  { kind: 'para', text: 'Hexadecimal inherits the whole story with wider groups. A hex fraction terminates exactly when its reduced denominator divides a power of $16 = 2^4$, so the denominators that work in binary are precisely the ones that work in hex - only four times faster. The pinned witness $(0.\\text{B}7)_{16}$ unpacks as $183/256 = 0.714844$: two digits, denominator $16^2 = 2^8$, exact. And the compression craft works on fractions too, bit-group outward: $(101.101)_2$ groups to $(5.6_8... )$ no - the pinned honest reading is $45/8 = 5.625$ decimal, computed by weights $4 + 1$ left of the point and $1/2 + 1/8$ right of it. Every fraction skill in this seat reappears inside seat 1.4\'s fraction field, where the repeating tail meets a 23-bit ceiling and must finally be rounded.' },
  { kind: 'example',
    title: 'Illustration 3. Walk the 0.4 ladder and catch the cycle red-handed',
    steps: [
      'Take $0.4$ and double: $0.8$ - integer part 0, first bit 0; the working fraction is $0.8$.',
      'Now, double again: $1.6$ - integer part 1, bit 1; working fraction drops to $0.6$.',
      'So, double: $1.2$ - bit 1; working fraction $0.2$. Now, double: $0.4$ - bit 0; working fraction $0.4$.',
      'Now, stop and look: the working fraction has returned to the value you started with - the ladder is in a loop, and the bits $0110$ will echo forever: $(0.0110\\,0110\\,0110\\ldots)_2$.',
      'Check: the pinned census says period 0110 and remainder $2/5$ recurring - the walk above closed after exactly 4 doublings, and $0.4 = 2/5$ is the same remainder. Hence the repetition is a proof, not an inconvenience.',
    ],
    answer: 'the ladder enters a 4-step cycle (bits 0110), proving $(0.4)_{10}$ never terminates in binary' },
]
