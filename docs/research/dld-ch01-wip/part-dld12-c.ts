import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Nothing in either ladder cares that $r = 2$. The division ladder works for any base: divide by $r$, keep the remainders, read them upward. The multiplication ladder works for any base: multiply the fraction by $r$, keep the integer parts, read them downward. Base 5 makes a good practice ground because the digits 0-4 are familiar but the weights are not: $5^0 = 1$, $5^1 = 5$, $5^2 = 25$, $5^3 = 125$. A number that looks like a small three-digit decimal can therefore hide a larger value, which is exactly the reading skill this chapter trains.' },
  { kind: 'example', title: 'Illustration 7. Convert $(243)_5$ to decimal and back again, closing the round trip.', steps: [
    'Take the reading: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 50 + 20 + 3 = 73$.',
    'Now, the return ladder: $73 \\div 5 = 14$ remainder $3$; $14 \\div 5 = 2$ remainder $4$; $2 \\div 5 = 0$ remainder $2$.',
    'So, read the remainders upward: $2, 4, 3$ - the original digits, as the round trip demands.',
    'Check: the weights $25 + 20 + 3$ reconstruct 73 with every digit under 5, so the base-5 spelling is legal.',
    'Hence $(243)_5 = (73)_{10}$ and $(73)_{10} = (243)_5$ - the honest craft verified in both directions.',
  ] },
  { kind: 'formula', name: 'The two ladders, generally', latex: '\\text{integer: } d_k = N \\bmod r,\\ N = \\lfloor N/r \\rfloor \\text{ (read upward)}; \\quad \\text{fraction: } d_{-k} = \\lfloor r \\cdot f \\rfloor,\\ f = r \\cdot f - d_{-k} \\text{ (read downward)}', note: 'the same two moves cover every base this shelf will ever name' },
  { kind: 'para', text: 'One closing habit before the check-yourself: the check-back. A conversion you have not read backward is a conversion you cannot trust - the round trip from Illustration 7 is the model. Convert, then convert back by the *other* ladder (integer by multiplication? no - back by division; fraction back by division of the digit weights? no - back by the weighted sum), and require the two answers to agree digit for digit. The check-backs in this lesson\'s exercises all close exactly, and the ones in seat 1.4 will close to one ulp - the difference between exact and honest is worth naming now.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Converting $(183)_{10}$ to binary by the division ladder, when do you stop?', options: ['when the remainder is 0', 'when the quotient reaches 0', 'after exactly 8 divisions', 'when the remainder repeats'], answer: 1, explain: 'The ladder runs while the quotient is nonzero; the final division $1 \\div 2 = 0$ remainder 1 ends it, and the remainders read upward give (10110111)2. Wrong options: the remainder is 1 in the final step, not 0 (a); "exactly 8 divisions" is coincidence for this number, not a rule (c); repetition belongs to the fraction ladder, not the integer ladder (d).' },
    { q: 'The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (B7)_{16}$ shows the grouping craft. What is the honest route from $(267)_8$ to $(B7)_{16}$?', options: ['convert to decimal first, then divide by 16', 'match octal digits to hex digits one-for-one', 'regroup the same 9 bits (padded to 12) in fours', 'multiply the octal digits by 3'], answer: 2, explain: 'Octal triples and hex quads both unpack to the same bits: $(267)_8 = 010\\,110\\,111$; drop the leading zero of the leftmost group and regroup in fours: $1011\\,0111 \\to (\\text{B}7)_{16}$ - no decimal step needed. (a) works but wastes the whole point of grouping; (b) is false - 3 bits and 4 bits never align digit-for-digit; (d) is nonsense.' },
    { q: 'Why does $(0.4)_{10}$ have no terminating binary spelling?', options: ['because 0.4 is negative in binary', 'because 2/5 has a denominator with a factor other than 2', 'because binary has only two digits', 'because 0.4 is larger than 1/2'], answer: 1, explain: 'A fraction terminates in base r exactly when its reduced denominator divides a power of r; 2/5 reduced still carries the 5, and no power of two is divisible by 5, so the pattern 0110 repeats forever. Wrong options: sign has nothing to do with termination (a); two digits is enough for exactness when denominators cooperate - 0.5 = 0.1 terminates (c); 0.4 < 0.5, and size is irrelevant anyway (d).' },
    { q: 'How many bits does one octal digit unpack to, and one hex digit?', options: ['4 and 4', '2 and 4', '3 and 4', '3 and 3'], answer: 2, explain: '8 = 2^3 and 16 = 2^4, so octal digits carry exactly 3 bits and hex digits exactly 4 - that is why the grouping board splits the 16-bit word into triples for (151365)8 and quads for (D2F5)16. Wrong options: 4-and-4 would be hex and... another hex-like base of 16 (a); 2 bits give base 4, never used here (b); 3-and-3 would make hex base 8, which is octal (d).' },
    { q: 'The pinned reading $(F2E9)_{16} = (62{,}185)_{10}$: what does the final digit 9 alone tell you?', options: ['the number is odd and congruent to 9 mod 16', 'the number is divisible by 9', 'the number ends in binary 1001', 'both (a) and (c)'], answer: 3, explain: 'The last hex digit carries only the 2^0..2^3 bits, so the whole number mod 16 is 9 - which makes it odd - and its low nibble unpacks to 1001. Wrong options individually: (a) is true alone, (c) is true alone, and the question asks for the complete claim, so both (d); (b) confuses the digit 9 with divisibility by 9, which the last hex digit says nothing about.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run the division ladder on $(725)_{10}$ and write the binary spelling; then regroup it into octal and hex.', solution: [
        'Take the ladder: $725 \\div 2 = 362$ r $1$; $362 \\div 2 = 181$ r $0$; $181 \\div 2 = 90$ r $1$; $90 \\div 2 = 45$ r $0$; $45 \\div 2 = 22$ r $1$; $22 \\div 2 = 11$ r $0$; $11 \\div 2 = 5$ r $1$; $5 \\div 2 = 2$ r $1$; $2 \\div 2 = 1$ r $0$; $1 \\div 2 = 0$ r $1$.',
        'So, read the remainders upward: $(1011010101)_2$ - ten bits for a number under $2^{10} = 1{,}024$.',
        'Now, regroup in threes from the right: $1011010101$ splits as $1 | 011 | 010 | 101$, which reads $1, 3, 2, 5$ - the octal $(1325)_8$.',
        'Check the pin table and the hex: quads regroup as $0010 | 1101 | 0101$, reading $2, \\text{D}, 5$ - so $(2D5)_{16}$.',
        'Hence $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, all pinned.',
      ], answer: '(1011010101)2 = (1325)8 = (2D5)16', figures: [{ caption: 'The division ladder for 725: ten halvings, remainders 1,0,1,0,1,0,1,1,0,1 read upward.', svg: cf12ExDivLadderSvg() }] },
      { q: 'Count the bits in $(64275)_8$ first, then unpack it to binary and to decimal.', solution: [
        'Take the octal digits: $6, 4, 2, 7, 5$ - five digits, so $5 \\times 3 = 15$ bits.',
        'Now, unpack: $6 = 110$, $4 = 100$, $2 = 010$, $7 = 111$, $5 = 101$.',
        'So, $(64275)_8 = (110\\,100\\,010\\,111\\,101)_2$ - fifteen bits.',
        'Check to decimal: $6 \\times 4096 + 4 \\times 512 + 2 \\times 64 + 7 \\times 8 + 5 = 24{,}576 + 2{,}048 + 128 + 56 + 5 = 26{,}813$.',
        'Hence the word unpacks to 15 bits $(110100010111101)_2$ worth $(26{,}813)_{10}$.',
      ], answer: '15 bits: (110100010111101)2 = (26,813)10', figures: [{ caption: 'The grouping craft in reverse: five octal triples unpack to fifteen bits.', svg: cf12ExGroupingSvg() }] },
      { q: 'Convert $(0.8125)_{10}$ to binary by the multiplication ladder, exactly.', solution: [
        'Take $0.8125 \\times 2 = 1.625$ - digit 1, remainder $0.625$.',
        'Now, $0.625 \\times 2 = 1.25$ - digit 1, remainder $0.25$.',
        'So, $0.25 \\times 2 = 0.5$ - digit 0, remainder $0.5$.',
        'Check: $0.5 \\times 2 = 1.0$ - digit 1, remainder 0: the ladder stops.',
        'Hence $(0.8125)_{10} = (0.1101)_2$ - check by weights: $1/2 + 1/4 + 1/16 = 0.5 + 0.25 + 0.0625 = 0.8125$ exact.',
      ], answer: '(0.1101)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Convert $(73)_{10}$ to base 5, verify the round trip, and say why the ladder stops after three divisions.', solution: [
        'Take the ladder: $73 \\div 5 = 14$ r $3$; $14 \\div 5 = 2$ r $4$; $2 \\div 5 = 0$ r $2$.',
        'So, read upward: $(243)_5$.',
        'Now, verify: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 73$ - the round trip closes.',
        'Check the stop: the third division produced quotient 0, and the ladder runs only while the quotient is nonzero.',
        'Hence $(73)_{10} = (243)_5$, exactly three divisions because $5^2 = 25 \\le 73 < 125 = 5^3$ - the digit count is $\\lfloor \\log_5 73 \\rfloor + 1 = 3$.',
      ], answer: '(243)5', figures: [{ caption: 'The divide-by-5 ladder for 73: remainders 3, 4, 2 read upward spell 243.', svg: cf12ExBase5Svg() }] },
      { q: 'A memory dump shows the byte $\\text{E}7$ in hex. Write its binary spelling and its decimal value, and state why dumps prefer hex to binary.', solution: [
        'Take the unpacking: $E = 1110$, $7 = 0111$.',
        'So, $(E7)_{16} = (1110\\,0111)_2$ - one byte, two hex digits.',
        'Now, the decimal: $14 \\times 16 + 7 = 224 + 7 = 231$.',
        'Check as signed later: seat 1.3 will read the same byte as $-25$ in two\'s complement ($231 - 256 = -25$), a preview worth noting.',
        'Hence $\\text{E}7 = (11100111)_2 = (231)_{10}$ unsigned; dumps prefer hex because one byte is exactly two hex digits - readable, checkable, and losslessly compact.',
      ], answer: '(11100111)2 = (231)10' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove the grouping craft generally: for $b = 2^k$, the base-$b$ digits of a binary string are its groups of $k$ bits. Then state what fails if $b$ is not a power of two.', solution: [
        'Take the claim: a group of $k$ bits $d_{k-1}\\ldots d_0$ has value $\\sum d_i 2^i$, which ranges over exactly $0$ to $2^k - 1$ - all $b = 2^k$ digit values, each spelled uniquely.',
        'Now, the binary string splits into consecutive groups of $k$; group $j$\'s value is $\\sum d_i 2^i \\times (2^k)^j$ - exactly the base-$b$ place-weight term for digit $j$.',
        'So, the base-$b$ reading equals the binary reading term by term: same sum, different notation - the craft is an identity, not a trick.',
        'Check the failure case: if $b$ is not a power of two, place weights do not align with bit boundaries - e.g. base 3\'s weight 9 is $1001_2$ - and no regrouping of bits can isolate the digits; you must run the full division ladder instead.',
        'Hence the grouping craft is exactly the statement $8 = 2^3$ and $16 = 2^4$ - and its limitation is exactly that only powers of two share binary\'s place boundaries.',
      ], answer: 'grouping is an identity exactly when b = 2^k' },
    ] },
  ] },

  { kind: 'heading', text: 'The Check-Back as a Way of Life' },
  { kind: 'para', text: 'Every craft has a moment where the honest practitioner slows down, and in base conversion that moment is the check-back. A conversion done fast is a conversion done once; a conversion done with a check-back is a conversion done twice by two independent roads, and the two roads rarely fail in the same place. The division ladder converts decimal to binary top-down; the weighted sum converts binary to decimal bottom-up. They share no intermediate steps, so agreement between them is real evidence, not a feeling. The pinned round trip on 183 - down the ladder to 10110111, back up through the weights to 183 - is the model: eight divisions down, eight weight-readings up, one agreement, one truth.' },
  { kind: 'para', text: 'The check-back has cheaper cousins worth learning alongside it, because running the full weighted sum on a 16-bit word is honest but slow. The parity tripwire reads one bit and catches a whole class of errors: the last binary bit of any number is 1 exactly when the number is odd, so a claimed spelling whose final bit contradicts the parity of the decimal is wrong before any weights are summed. The pinned hex witness works the same trick in base 16: the last digit of F2E9 is 9, so the value is odd and congruent to 9 modulo 16 - and indeed the full reading gives 62,185, an odd number whose remainder on division by 16 is 9. One digit, two facts, zero multiplications.' },
  { kind: 'para', text: 'Grouping checks cost almost nothing and catch the other great error class: lost or invented bits. Binary-to-octal regrouping is lossless - the pinned census regroups 1101001011110101 into triples as 1 101 001 011 110 101, and the octal reading 151365 unpacks to exactly the same fifteen bits - so a regrouping that changes the bit count has made a clerical slip you can see. Hexadecimal quadruples carry the same guarantee: the same word splits 1101 0010 1111 0101 into D2F5, sixteen bits in, sixteen bits out. When a converted spelling arrives with a suspicious number of digits, regroup it - the group widths are a ruler that measures whether the bits survived the trip.' },
  { kind: 'para', text: 'The general-base seats reward the same discipline. The pinned two-way witness on base 5 - 243 read as a base-5 numeral weighs 73 in decimal, and 73 sent back down the base-5 ladder spells 243 again - is the check-back philosophy in miniature: two independent roads through an unfamiliar base, one agreement. The ladder mechanics never changed between base 2 and base 5; only the divisor and the digit budget did. That invariance is the real lesson of the general craft: you did not learn a trick for binary, you learned the contract every positional system signs, and base 5 was merely the witness that the contract generalizes.' },
  { kind: 'para', text: 'There is a final, quieter reason the check-back matters, and it reaches beyond this chapter. Every representation error this chapter can produce - a dropped bit, a swapped digit, a truncated fraction masquerading as exact - reappears later wearing better clothes: the overflow signature of seat 1.3, the one-ulp residue of seat 1.4, the syndrome of seat 1.5 that catches a flipped bit in a codeword. The habit you are building here is the same habit those seats formalize: never trust a representation you have not verified by a second road. The tools change - weights, complements, exponents, parity circles - but the discipline is one discipline, learned first on a division ladder with a pencil.' },
  { kind: 'example',
    title: 'Illustration 4. Three tripwires on one word, no weights summed',
    steps: [
      'Take the pinned word D2F5 and its binary unpacking 1101001011110101 - sixteen bits, the grouping census.',
      'So, parity tripwire: the binary word ends in 1, so the value must be odd; the last hex digit 5 says the value is congruent to 5 modulo 16 - two facts, zero multiplications.',
      'Now, the regrouping tripwire: unpack the hex quads 1101 0010 1111 0101, then regroup the same sixteen bits in triples from the right - 1 101 001 011 110 101 - and read 151365 in octal, the pinned octal spelling with the bit count intact: sixteen bits in, six octal digits out, nothing lost.',
      'Now, the weight spot-check on one nibble: the top nibble D weighs 13, matching binary 1101 = 8 + 4 + 1 - one nibble checked exactly where a slip would hide.',
      'Hence three independent cheap checks agree with the pinned spellings, and the full weighted sum 54,005 - already pinned - stands confirmed by roads that never summed a weight.',
    ],
    answer: 'parity, regrouping and one nibble-weight tripwire all agree: D2F5 = 1101001011110101 = 151365 octal, value 54,005' },

  { kind: 'para', text: 'Reading numbers other people wrote is the quiet half of the craft, and it deserves its own discipline. Conventions exist precisely so a reader can reconstruct the writer\'s intent without asking: a leading 0x announces hexadecimal, a leading 0b announces binary, and a numeral carrying digits beyond 9 announces a base richer than decimal. The craft habit is to translate the convention out loud before doing any arithmetic: F2E9 is not a word with a typo, it is four nibbles asking to be unpacked; 10110111 is not ten million, it is eight bits asking for weights. Half the conversion errors a grader sees begin with a reader who skipped this translation step and treated a base-2 spelling as a base-10 one.' },
  { kind: 'callout', tone: 'insight', title: 'The digit budget is a checksum on your understanding', text: 'Every base carries a digit budget - the largest digit is one less than the base - and the budget doubles as a self-test. Binary allows only 0 and 1: a 2 anywhere in a binary spelling is not a small slip, it is proof the spelling is not binary. Octal stops at 7, which is why the pinned octal readings 267, 1325, 3752, 151365 and 177777 never contain an 8 or a 9. Hexadecimal reaches F before it borrows a second symbol, and the moment you can read B7 without flinching you have internalized the budget. When a converted spelling violates its base\'s budget, you have not made an arithmetic error - you have made a category error, and no amount of arithmetic will repair it.' },
  { kind: 'para', text: 'The last habit is the cheapest of all: estimate before you convert, and let the estimate audit the answer. A 10-bit binary word must weigh between 512 and 1,023 - so the pinned 725 fits and a claimed 12,000 does not. Sixteen bits must weigh below 65,536, so the pinned 54,005 for D2F5 passes without a single weight being summed, while any reading above 65,535 would have convicted itself instantly. The place-weight ladder makes estimation nearly free: count the bits, take the top weight, double it for the ceiling. Estimation will not replace the check-back, but it sorts the plausible answers from the impossible ones fast enough to catch most slips before they harden into confidence.' },
]
