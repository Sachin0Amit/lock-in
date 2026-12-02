import type { Block } from '../../../src/data/library/types'

// part-dld16-c.ts — CS RUN 17 swarm, seat 1.6 chunk-c (agent DLD16).
// Sections 6-8 of lesson 1.6 'Binary Codes and Storage Registers'
// ('Binary <-> Gray Conversion', 'Character Codes: ASCII and UTF-8',
// 'Registers: Binary Information in Transit') + quiz + exercises.
// All four SVG builders referenced here (cf16CodeRegisterSvg,
// cf16BcdAdderSvg, cf16GrayConvertSvg, cf16Utf8Svg) are defined in
// part-dld16-a.ts and used by name only — never redefined.

export const blocks16c: Block[] = [
  { kind: 'heading', text: 'Binary <-> Gray Conversion' },
  { kind: 'para', text: 'Section 5\'s wheel earned the Gray code its keep by stepping one bit at a time - but a shaft encoder that *reports* in Gray feeds a processor that *computes* in binary, so the two codings must translate. The translation is a single operation: XOR with the neighbour above. Each Gray bit is the XOR of two adjacent binary bits, and the top bit simply copies, because it has no neighbour above to differ from. That one law turns any binary word into its Gray partner in one pass, left to right - no carries, no borrows, no ladders like seat 1.2\'s division; conversion by neighbour-logic is cheaper than conversion by arithmetic.' },
  { kind: 'para', text: 'Reversing the trip runs the same law the other way, and this is the quiet beauty of the construction: copy the top bit, then each binary bit is the binary bit just decided XORed with the current Gray bit. The chain carries the running parity downward, so the codeword alone is enough to reconstruct the value - the decoder never needs the original binary. The 8-bit witness below walks the full chain, and the census afterward proves the round trip loses nothing.' },
  { kind: 'formula', name: 'Binary to Gray: one XOR with the neighbour above', latex: 'G(i) = B(i+1) \\oplus B(i)', note: 'the most significant bit has no neighbour above, so it copies: G(w-1) = B(w-1); every lower Gray bit is one XOR of adjacent binary bits' },
  { kind: 'formula', name: 'Gray to binary: carry the XOR down', latex: 'B(i) = B(i+1) \\oplus G(i)', note: 'start at the MSB, which copies; each binary bit reuses the binary bit just decided plus the current Gray bit' },
  { kind: 'derivation', title: 'Decode Gray 10110100 to binary', statement: 'An encoder reports the Gray codeword $10110100$; the processor needs its binary value. Copy the top bit, then walk down with $b_i = b_{i+1} \\oplus g_i$.', steps: [
    { label: 'Copy the top bit', formula: 'b_7 = g_7 = 1', explanation: 'The most significant bit passes through unchanged - there is nothing above it to XOR with.' },
    { label: 'Decide b6', formula: 'b_6 = b_7 \\oplus g_6 = 1 \\oplus 0 = 1', explanation: 'XOR the binary bit just decided with the Gray bit below it.' },
    { label: 'Decide b5', formula: 'b_5 = b_6 \\oplus g_5 = 1 \\oplus 1 = 0', explanation: 'One XOR one cancels, and the carried parity flips to 0.' },
    { label: 'Decide b4', formula: 'b_4 = b_5 \\oplus g_4 = 0 \\oplus 1 = 1', explanation: 'Zero XOR one passes the Gray bit through.' },
    { label: 'Decide b3', formula: 'b_3 = b_4 \\oplus g_3 = 1 \\oplus 0 = 1', explanation: 'The carried 1 survives a 0 Gray bit.' },
    { label: 'Decide b2', formula: 'b_2 = b_3 \\oplus g_2 = 1 \\oplus 1 = 0', explanation: 'Another cancellation flips the carried parity back to 0.' },
    { label: 'Decide b1', formula: 'b_1 = b_2 \\oplus g_1 = 0 \\oplus 0 = 0', explanation: 'Zero XOR zero stays zero.' },
    { label: 'Decide b0', formula: 'b_0 = b_1 \\oplus g_0 = 0 \\oplus 0 = 0', explanation: 'The chain ends with the last bit unchanged.' },
    { label: 'Assemble and weigh', formula: '11011000 = 128 + 64 + 16 + 8', explanation: 'Reading the decided bits top to bottom gives the binary word; the weights price it.' },
  ], result: 'Gray $10110100$ decodes to binary $11011000 = 216$ - the pinned witness - and feeding $11011000$ back through $g_i = b_{i+1} \\oplus b_i$ returns exactly $10110100$.' },
  { kind: 'para', text: 'Is the conversion lossless? The census answers without exception: apply $g_i = b_{i+1} \\oplus b_i$ and then $b_i = b_{i+1} \\oplus g_i$ to every four-bit value and you arrive back where you started. XOR is its own inverse ($x \\oplus x = 0$), so the second pass undoes the first exactly - **all 16 values survive binary -> gray -> binary intact**, and each binary word owns exactly one Gray partner. That one-to-one match is what makes Gray safe for encoders: no reading is ambiguous, and adjacent readings still differ in the one bit the wheel promised.' },
  { kind: 'table', caption: 'The round-trip census: every four-bit value walks binary -> gray -> binary and comes back itself - all 16 survive, so the conversion is a bijection.', head: ['n', 'binary', 'gray', 'binary again', 'n', 'binary', 'gray', 'binary again'], rows: [
    ['0', '0000', '0000', '0000', '8', '1000', '1100', '1000'],
    ['1', '0001', '0001', '0001', '9', '1001', '1101', '1001'],
    ['2', '0010', '0011', '0010', '10', '1010', '1111', '1010'],
    ['3', '0011', '0010', '0011', '11', '1011', '1110', '1011'],
    ['4', '0100', '0110', '0100', '12', '1100', '1010', '1100'],
    ['5', '0101', '0111', '0101', '13', '1101', '1011', '1101'],
    ['6', '0110', '0101', '0110', '14', '1110', '1001', '1110'],
    ['7', '0111', '0100', '0111', '15', '1111', '1000', '1111'],
  ] },
  { kind: 'example', title: 'Illustration 3. Convert 216 to Gray and back, both directions in one breath.', steps: [
    'Take the binary: $216 = 11011000$ (its set weights are $128 + 64 + 16 + 8$).',
    'So, forward to Gray with $g_i = b_{i+1} \\oplus b_i$: the top bit copies as $1$; then $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ - Gray $10110100$.',
    'Now, reverse with $b_i = b_{i+1} \\oplus g_i$: top bit $1$; then $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ - binary $11011000$ again.',
    'Check: the two codewords are each other\'s exact inverses, every one of the eight XORs is checked line by line, and the value $216$ reappears - the round trip neither grows nor loses a bit.',
    'Hence binary $11011000 = 216 \\leftrightarrow$ Gray $10110100$, both ways: one XOR with the neighbour above to encode, one XOR carried downward to decode.',
  ] },

  { kind: 'heading', text: 'Character Codes: ASCII and UTF-8' },
  { kind: 'para', text: 'Codes so far labeled numbers; now they label letters. ASCII - the American Standard Code for Information Interchange - gives each character a 7-bit code: a census of $2^7 = 128$ codes, of which **95 are printable** (letters, digits, punctuation, space) and 33 are not. The invisible 33 are the 32 control characters (codes $\\text{0x00}$ through $\\text{0x1F}$) plus DEL at $\\text{0x7F}$ - teletype-era commands like carriage return and bell that act rather than print. The census is the design: seven bits were judged enough for English text, and the printable band has carried every plain-text file since.' },
  { kind: 'terms', items: [
    { term: 'control character', def: 'One of the 32 codes 0x00-0x1F (plus DEL, 0x7F) that signals an action - newline, bell, escape - instead of printing a mark; the reason ASCII holds 128 codes but only 95 printable ones.' },
    { term: 'code point', def: 'A character\'s number in the Unicode table, written U+hhhh; UTF-8\'s job is to pick byte shapes that carry it.' },
    { term: 'UTF-8', def: 'The variable-width character code that stores each code point in 1 to 4 bytes, built so code points up to U+007F take one byte, identical to ASCII.' },
  ] },
  { kind: 'para', text: 'The capital letters live in order from $\\text{0x41}$, so a word is a short list of small numbers. The pinned witnesses for this lesson\'s word are C = $\\text{0x43} = 67$, O = $\\text{0x4F} = 79$, D = $\\text{0x44} = 68$, E = $\\text{0x45} = 69$ - each one seven bits, each one a byte once stored. Notice the arithmetic hiding inside: a letter\'s code is its alphabet position, which is why stepping 2 up from C\'s 67 lands exactly on E\'s 69. Code arithmetic is ordinary arithmetic on the labels.' },
  { kind: 'table', caption: 'Four letters of the word CODE - each a 7-bit ASCII code, each a byte when stored.', head: ['Letter', 'Hex', 'Binary (7 bits)', 'Decimal'], rows: [
    ['C', '0x43', '1000011', '67'],
    ['O', '0x4F', '1001111', '79'],
    ['D', '0x44', '1000100', '68'],
    ['E', '0x45', '1000101', '69'],
  ] },
  { kind: 'para', text: 'Four bytes fit a 32-bit register, so the whole word packs into one machine word: C takes the most significant byte, then O, D, and E downward, giving $\\text{0x434F4445}$. Nothing was compressed - the register simply holds four codes side by side, and slicing it back into bytes spells the word again. This packing habit, characters as bytes and bytes as words, is how processors that print text have actually stored it all along.' },
  { kind: 'figure', caption: 'Figure 3. The 32-bit register holding \'CODE\': bytes 43 4F 44 45 from most significant to least - C, O, D, E - the packed word 0x434F4445.', svg: cf16CodeRegisterSvg() },
  { kind: 'para', text: 'ASCII\'s 128 codes cannot hold the world\'s writing, so Unicode numbers every character with a code point - and UTF-8 chooses a byte shape sized to the number. \'A\' is U+0041, small enough for the one-byte shape: UTF-8 stores it as $\\text{41}$, exactly one byte, identical to ASCII. The Devanagari letter अ is U+0905 - too big for one byte - so UTF-8 spends three: $\\text{e0}\\ \\text{a4}\\ \\text{85}$, a lead byte marking the three-byte shape and two continuation bytes carrying the code point\'s bits. Width follows magnitude, not language: the same machinery that stored CODE stores अ, just with more bytes.' },
  { kind: 'callout', tone: 'insight', title: 'ASCII never left', text: 'UTF-8 was built so the one-byte case and ASCII agree byte for byte: each of the 95 printable codes stores as its own single byte. A file of pure ASCII is already a valid UTF-8 file - which is why decades of pre-Unicode text survived the transition untouched. It also means the lead byte always announces the width: 0xxx = one byte, 110x = two, 1110 = three - the parser reads the shape before the payload.' },

  { kind: 'heading', text: 'Registers: Binary Information in Transit' },
  { kind: 'terms', items: [
    { term: 'register', def: 'A bank of flip-flops inside the processor that holds one fixed-width bit pattern - the unit of storage every later book on this shelf is written in.' },
    { term: 'register transfer', def: 'The operation R2 <- R: load the destination register with a copy of the source\'s pattern; the source keeps its value.' },
  ] },
  { kind: 'para', text: 'Everything this lesson has encoded - BCD digits, Gray steps, ASCII letters - ends its journey in a register. An 8-bit register R holding $10110101$ is holding the number 181 ($128 + 32 + 16 + 4 + 1$); it is equally just eight remembered volt levels, or one byte of a packed word. The reading depends on the code in play; the holding does not. The pattern is the information, and the register is where it sits while the machine works on it.' },
  { kind: 'para', text: 'Now move it - or rather, copy it. The register transfer $R2 \\leftarrow R$ loads R2 with the pattern R holds, and afterward *both* registers hold $10110101 = 181$. Nothing left R. A transfer copies because a source that erased itself would break every later reader - the loop counter, the fetched instruction, the character waiting to print. "Move" in register language always means "copy the value, keep the source"; true destruction is a separate, deliberate act, such as clearing R to $00000000$.' },
  { kind: 'para', text: 'Width sets the stage. A 16-bit register holding $-1$ in two\'s complement - seat 1.3\'s signing law - holds $1111111111111111$: sixteen ones, the sign-extended widening of the 8-bit $\\text{0xFF}$. Read the same bits unsigned and they say 65,535 ($\\text{0xFFFF}$, seat 1.2\'s census); read them signed and they say $-1$. Same register, same pattern, two honest readings - the code chooses, the register only remembers.' },
  { kind: 'para', text: 'This is the doorstep the shelf\'s next book stands on. **Computer Organization and Architecture** opens with register-transfer language - $R2 \\leftarrow R$, $M[addr] \\leftarrow R1$, one arrow per clock tick - because every instruction a processor executes is a sentence in exactly this grammar of copies. **Networks** moves the same patterns between machines, frame by frame; **Cryptography** transforms them with arithmetic that never leaves the register\'s width. The chapter that began with one wire holding two voltage levels ends with registers holding patterns - the medium every later book writes in.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'Register questions turn on exactly three pinned ideas: a transfer **copies** (source survives: $R2 \\leftarrow R$ leaves both at $181$); width fixes the reading ($-1$ is all ones in any width - sixteen ones in 16 bits); and packing is positional (first character in the most significant byte: \'CODE\' = 0x434F4445). One line of notation, one pattern, one reading - answer and move on.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Carrying the XOR down the codeword, the Gray pattern $10110100$ decodes to binary:', options: ['$11011000$, which is $216$', '$11011001$, which is $217$', '$01001011$, which is $75$', '$11111111$, which is $255$', '$00110100$, which is $52$'], answer: 0, explain: 'The chain runs $b_7 = 1$, $b_6 = 1 \\oplus 0 = 1$, $b_5 = 1 \\oplus 1 = 0$, $b_4 = 0 \\oplus 1 = 1$, $b_3 = 1 \\oplus 0 = 1$, $b_2 = 1 \\oplus 1 = 0$, $b_1 = 0 \\oplus 0 = 0$, $b_0 = 0 \\oplus 0 = 0$ - binary $11011000$, weighing $128 + 64 + 16 + 8 = 216$: the pinned witness, so (a) is right. (b) flips the last bit - an off-by-one in the final XOR; (c) is seat 1.3\'s byte $\\text{0x4B}$, the 1\'s complement of 180 - a complement is not a Gray decode; (d) is the all-ones byte you would get by XORing against ones (inversion), an operation the rule never performs; (e) drops the leading 1, but the MSB always copies unchanged.' },
    { q: 'The letters C, O, D, E - ASCII $\\text{0x43}$, $\\text{0x4F}$, $\\text{0x44}$, $\\text{0x45}$ - pack into one 32-bit register as:', options: ['$\\text{0x45444F43}$ - the bytes reversed', '$\\text{0x434F4446}$ - the low byte one above E', '$\\text{0x434F4544}$ - D and E swapped in the low half', '$\\text{0x434F4445}$ - C most significant, E least', '$\\text{0x4F434544}$ - O and C swapped in the high half'], answer: 3, explain: 'Packing is positional: the first character takes the most significant byte - C ($\\text{0x43}$) on bits 31-24, O ($\\text{0x4F}$) on 23-16, D ($\\text{0x44}$) on 15-8, E ($\\text{0x45}$) on 7-0 - the pinned word $\\text{0x434F4445}$, so (d) is right. (a) reverses the byte order and would read back EDOC; (b) bumps the low byte to $\\text{0x46}$ - the letter F, a one-byte slip; (c) swaps D and E in the low half; (e) swaps C and O in the high half. Same bytes, different addresses, different word.' },
    { q: 'The Devanagari letter अ (U+0905) travels in UTF-8 as:', options: ['one byte: $\\text{41}$ - every code point fits a byte', 'two bytes: $\\text{c0}\\ \\text{85}$', 'two bytes: $\\text{09}\\ \\text{05}$ - the code point number split in half', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{84}$', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{85}$'], answer: 4, explain: 'U+0905 is twelve significant bits ($100100000101$), too wide for the one-byte shape $0\\text{xxxxxxx}$, so it takes the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$: pad to $0000100100000101$, split $4 + 6 + 6$ as $0000\\,|\\,100100\\,|\\,000101$, and assemble $11100000\\ 10100100\\ 10000101$ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ - the pinned triple, so (e) is right. (a) is the one-byte ride of the letter A - only code points up to U+007F fit one byte; (b) starts with $\\text{c0}$, a lead byte UTF-8 never allows; (c) splits the raw code-point number into bytes, which UTF-8 never does - it scatters bits into marked shapes; (d) carries $000100$ where the code point has $000101$ - one continuation bit short.' },
    { q: 'Register R holds $10110101$ (= 181). The transfer $R2 \\leftarrow R$ executes. What is true afterward?', options: ['R clears to $00000000$ and R2 holds $181$ - a transfer moves', 'R holds $181$ and R2 holds $01001010$ - the transfer complements', 'both R and R2 hold $10110101 = 181$ - a transfer copies', 'R holds $181$ and R2 holds $10110110$ - one bit drifted in transit', 'R keeps $1011$ and R2 receives $0101$ - the word splits across both'], answer: 2, explain: 'A register transfer copies the full stored pattern: R2 is loaded and R keeps its value, so both read $10110101 = 181$ - the pinned semantics, so (c) is right. (a) describes a destructive move that clears the source; transfers never clear. (b) describes inversion ($01001010 = 74$) - seat 1.3\'s complement operation, not transfer. (d) drifts one bit to $10110110 = 182$; silent bit flips are seat 1.5\'s error-detection problem, not the transfer\'s semantics. (e) splits the word into nibbles across two registers - a transfer moves the whole width at once.' },
    { q: 'A 16-bit register stores the two\'s-complement value $-1$. Its sixteen bits are:', options: ['$1000000000000001$ - sign bit plus magnitude', '$1111111111111111$ - all sixteen ones', '$1111111111111110$ - ones-complement style', '$0000000000000001$ - the smallest nonzero pattern', '$0111111111111111$ - the largest positive 16-bit value'], answer: 1, explain: 'Seat 1.3\'s law makes $-1$ the all-ones word at every width, and sign extension preserves it: the 8-bit $\\text{0xFF}$ widens to $1111111111111111$ ($\\text{0xFFFF}$), so (b) is right. (a) is sign-magnitude\'s $-1$ - a different family, one with two zeros; (c) is the one\'s-complement $-1$, exactly one short of all ones; (d) is simply $+1$, the pattern the code assigns to the smallest positive value; (e) is $\\text{TMax} = 32767$, the most positive 16-bit value - the opposite corner of the range.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Add $7 + 8$ in BCD and drive the $+6$ correction to a correct BCD answer.', solution: [
        'Take the digit addition: $0111 + 1000 = 1111$ - binary 15, but $1111$ sits in the invalid band $1010$-$1111$, so no legal BCD digit exists for it.',
        'So, apply the correction law - a digit above 9 must be fixed by adding $0110$ (6): $1111 + 0110 = 1\\ 0101$.',
        'Now, split the result: the carry $1$ becomes the next BCD digit and $0101$ is the corrected digit, giving $0001\\ 0101$.',
        'Check: $0001\\ 0101$ reads as BCD 15, and $7 + 8 = 15$ - the pinned witness, digit by digit.',
        'Hence BCD $7 + 8 = (0001\\ 0101)_{\\text{BCD}} = 15$ - the invalid-band trip is exactly what prices the $+6$.',
      ], answer: '0001 0101 = 15', figures: [{ caption: 'The 7+8 correction walk: 0111 + 1000 = 1111 lands in the invalid band; +0110 lifts it to 1 0101, read back as 0001 0101 = 15.', svg: cf16BcdAdderSvg() }] },
      { q: 'Encode $279$ in BCD 8421 and in excess-3, and name the digits where excess-3 would be an invalid BCD word.', solution: [
        'Take the digits: $2$, $7$, $9$.',
        'So, BCD 8421 encodes each digit as itself: $2 \\to 0010$, $7 \\to 0111$, $9 \\to 1001$ - giving $0010\\ 0111\\ 1001$, the pinned encoding.',
        'Now, excess-3 adds 3 to every digit first: $2 + 3 = 5 \\to 0101$, $7 + 3 = 10 \\to 1010$, $9 + 3 = 12 \\to 1100$ - giving $0101\\ 1010\\ 1100$.',
        'Check the band: as BCD, $1010$ and $1100$ fall inside the invalid range $1010$-$1111$ - legal excess-3, illegal 8421; that contrast is the two codes\' whole difference in one glance.',
        'Hence $279 \\to 0010\\ 0111\\ 1001$ in BCD and $0101\\ 1010\\ 1100$ in excess-3.',
      ], answer: 'BCD 0010 0111 1001; excess-3 0101 1010 1100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Convert the Gray codeword $10110100$ to binary, then convert the binary result back to Gray to confirm the round trip.', solution: [
        'Take the reverse rule: the top bit copies, then each binary bit is the binary bit just decided XORed with the current Gray bit, $b_i = b_{i+1} \\oplus g_i$.',
        'So, walk down: $b_7 = 1$; $b_6 = 1 \\oplus 0 = 1$; $b_5 = 1 \\oplus 1 = 0$; $b_4 = 0 \\oplus 1 = 1$; $b_3 = 1 \\oplus 0 = 1$; $b_2 = 1 \\oplus 1 = 0$; $b_1 = 0 \\oplus 0 = 0$; $b_0 = 0 \\oplus 0 = 0$ - binary $11011000$.',
        'Now, weigh it: $128 + 64 + 16 + 8 = 216$ - the pinned decoding.',
        'Check the return trip with $g_i = b_{i+1} \\oplus b_i$: top bit $1$; then $0, 1, 1, 0, 1, 0, 0$ in order - Gray $10110100$ again, bit for bit, exactly as the 16-value census promised.',
        'Hence Gray $10110100 \\leftrightarrow$ binary $11011000 = 216$, lossless both ways.',
      ], answer: 'binary 11011000 = 216; round-trips to 10110100', figures: [{ caption: 'The XOR ladder: 10110100 decodes down the chain to 11011000 = 216, and the forward rule returns 10110100.', svg: cf16GrayConvertSvg() }] },
      { q: 'Pack the ASCII letters C, O, D, E into one 32-bit register, most significant byte first, and give the hex readout.', solution: [
        'Take the codes: $\\text{C} = \\text{0x43} = 67$, $\\text{O} = \\text{0x4F} = 79$, $\\text{D} = \\text{0x44} = 68$, $\\text{E} = \\text{0x45} = 69$ - each one byte.',
        'So, assign the slots: C takes bits 31-24, O takes 23-16, D takes 15-8, E takes 7-0.',
        'Now, assemble: $\\text{0x43}$ | $\\text{0x4F}$ | $\\text{0x44}$ | $\\text{0x45}$ read byte by byte gives $\\text{0x434F4445}$.',
        'Check the unpacking: slicing $43\\ 4F\\ 44\\ 45$ back into bytes spells C, O, D, E left to right - the pinned packed word, round-tripped.',
        'Hence the register holds $\\text{0x434F4445}$; reading it as text is nothing more than slicing bytes.',
      ], answer: '0x434F4445' },
    ] },
    { level: 'L3', questions: [
      { q: 'Show why \'A\' needs one UTF-8 byte but अ (U+0905) needs three, and derive the three bytes.', solution: [
        'Take \'A\': its code point is U+0041, below the U+0080 edge, so the one-byte shape $0\\text{xxxxxxx}$ holds it - UTF-8 stores $\\text{41}$, one byte, identical to ASCII.',
        'So, now अ: U+0905 is $\\text{0x0905} = 2309$, whose twelve significant bits are $100100000101$ - too wide for one byte, so it needs the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$.',
        'Now, split the bits: pad to sixteen as $0000100100000101$ and divide $4 + 6 + 6$ into $0000\\,|\\,100100\\,|\\,000101$.',
        'Check the assembly: $1110\\ 0000 = \\text{e0}$, then $10\\ 100100 = \\text{a4}$, then $10\\ 000101 = \\text{85}$ - the pinned triple $\\text{e0}\\ \\text{a4}\\ \\text{85}$, three bytes.',
        'Hence \'A\' = $\\text{41}$ (one byte) and अ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ (three bytes): UTF-8 width follows the code point\'s magnitude.',
      ], answer: "'A' = 41 one byte; U+0905 = e0 a4 85 three bytes", figures: [{ caption: 'Two shapes, one code: \'A\' rides the one-byte shape 0x41; U+0905 spreads 4+6+6 bits across e0 a4 85.', svg: cf16Utf8Svg() }] },
      { q: 'Register R holds $10110101$; state its decimal reading, say what a transfer to R2 leaves in each register, and give the 16-bit two\'s-complement pattern for $-1$.', solution: [
        'Take R\'s bits: $10110101 = 128 + 32 + 16 + 4 + 1 = 181$ - the pinned value.',
        'So, transfer: $R2 \\leftarrow R$ copies - afterward both registers hold $10110101 = 181$, and the source keeps driving its value.',
        'Now, the 16-bit question: seat 1.3\'s two\'s-complement law makes $-1$ the all-ones word, sign-extended from the 8-bit $\\text{0xFF}$: $1111111111111111$.',
        'Check the reading: the same bits read unsigned as $65535 = \\text{0xFFFF}$ (seat 1.2\'s census) and signed as $-1$ - same pattern, the code chooses the meaning.',
        'Hence $R = 181$, both registers hold $181$ after the copy, and $-1$ in 16 bits is sixteen ones - the register is the medium, and width sets the reading.',
      ], answer: 'R = 181; both registers hold 181 after the copy; -1 = 1111111111111111' },
    ] },
  ] },

  // --- Top-up enrichment (retry pass): appended after quiz/exercises per the
  // part-dld11-c / part-dld12-c precedent. Pure addition; no existing block touched.

  { kind: 'heading', text: 'The Census Audited: Category Errors and Complements by Wire' },
  { kind: 'para', text: 'The six orphan patterns deserve one final reading, because they sharpen what a code is into a single edge. As pure binary, 1010 through 1111 are simply ten through fifteen - legal, weighable values that seat 1.2 prices in any base. As BCD digits they name nothing: the 8421 map stops at 1001, so a circuit that emits one has not made an arithmetic slip but a **category error** - it has offered a pattern the code\'s contract excludes. Seen this way, the +6 correction of section 3 is category-error repair in flight: the raw sum 1111 of $7 + 8$ is a fine binary fifteen and an illegal BCD digit, and adding 0110 walks it into two legal decades, 0001 0101. Ten states are decimal, six are not, and the boundary between them is the whole census.' },
  { kind: 'para', text: 'Excess-3\'s complement trick also reads differently once it is run on the lesson\'s own word. The pinned encoding sends $279$ to $0101\\ 1010\\ 1100$; invert every bit and the word becomes $1010\\ 0101\\ 0011$. Read that back through the same $+3$ offset - $1010$ is $10 - 3 = 7$, $0101$ is $5 - 3 = 2$, $0011$ is $3 - 3 = 0$ - and the inverted word spells $720$, exactly the 9\'s complement of 279. Twelve inverters did what seat 1.3\'s decimal machinery would have priced as a subtract-from-all-nines pass through the adder. That is the self-complementing property made concrete: not a table curiosity but a wiring decision that deletes an operation.' },
  { kind: 'para', text: 'The Gray wheel\'s single-step promise is likewise a boundary story, and the pinned census tells it precisely. Between sector 7 and sector 8 the codewords are 0100 and 1100: only the top bit differs, so a detector straddling that edge can flicker only between 7 and 8 - one count of ambiguity, no third value possible. The wrap from 15 back to 0 keeps the promise: 1000 and 0000 differ in that same top bit alone. On a binary wheel the straddle of 0111 to 1000 pairs four flipping bits, and a lagging track can combine the old low three bits 111 with the new top bit 1 and read 1111 - fifteen - where the truth was seven or eight. Bounded error against unbounded error is why shaft encoders still pay for Gray disks.' },
  { kind: 'example',
    title: 'Illustration 4. Invert the excess-3 word of 279 and read the 9\'s complement for free',
    steps: [
      'Take the pinned encoding: $279$ in excess-3 is $0101\\ 1010\\ 1100$ - nibbles for $2 + 3 = 5$, $7 + 3 = 10$, $9 + 3 = 12$.',
      'So, invert every bit: $0101 \\to 1010$, $1010 \\to 0101$, $1100 \\to 0011$ - the word $1010\\ 0101\\ 0011$, built from twelve inverters and no adder.',
      'Now, read each nibble back through the same offset: $10 - 3 = 7$, $5 - 3 = 2$, $3 - 3 = 0$ - digits $7, 2, 0$, so the word codes $720$.',
      'Check the meaning: $999 - 279 = 720$ - the 9\'s complement, formed here in one wire delay instead of seat 1.3\'s subtract-from-all-nines pass through the adder.',
      'Hence inversion *is* the 9\'s complement in excess-3: the self-complementing property, witnessed on the lesson\'s own encoding rather than asserted from a table.',
    ],
    answer: '0101 1010 1100 inverted = 1010 0101 0011 = excess-3 of 720 = the 9\'s complement of 279' },

  { kind: 'heading', text: 'The Copy, the Pack, and the Wire Ahead' },
  { kind: 'para', text: 'It is worth saying with precision what the transfer $R2 \\leftarrow R$ copies, because the vagueness hides the point. It copies the **pattern**: all eight bits of $10110101$ arrive together in R2 in one atomic event, and afterward both registers hold $181$ - the pinned semantics. It does not copy a *meaning*, because no meaning is stored in the register: 181 is the unsigned reading, and the transfer neither knows nor cares which reading anyone plans to apply. Read the copied word as two BCD nibbles and the high nibble 1011 is one of the six orphans - a category error caught by the same census that guards section 2, while the transfer itself stands untouched by the verdict. Pattern moves; interpretation stays behind with the reader. That separation is the register-transfer vocabulary the Computer Organization book writes its first sentences in.' },
  { kind: 'para', text: 'Packing earns the same precision. The 32-bit word $\\text{0x434F4445}$ is not a value anyone sums; it is four byte-slots in a fixed order - C at bits 31-24 ($\\text{0x43} = 67$), O at 23-16 ($\\text{0x4F} = 79$), D at 15-8 ($\\text{0x44} = 68$), E at 7-0 ($\\text{0x45} = 69$) - and slicing it back into bytes spells the word again. UTF-8 makes the slots variable-width by rule: \'A\' rides one byte ($\\text{41}$), while the Devanagari letter अ (U+0905) spends three ($\\text{e0}\\ \\text{a4}\\ \\text{85}$), its lead byte announcing the width before the payload begins. A register file holding text therefore packs characters end to end - one byte each for the 95 printable ASCII codes, three for wide code points - and the unpacking rule is pure position: read the lead byte\'s shape, then count what follows.' },
  { kind: 'para', text: 'Every copy and pack in this seat is, physically, an event on wires, and seat 1.7 opens the machinery that makes such events lawful. A register\'s flip-flops hold $10110101$ as eight pairs of voltage levels; the logic families of the next seat guarantee those levels with noise margins of $0.4$ V per side for TTL and $1.45$ V for CMOS, so the pattern survives the trip from R to R2 intact - seat 1.5\'s fear of the flipped bit, answered in volts. The transfer happens on a clock tick: a $1\\,\\text{MHz}$ tick is $1\\,\\mu\\text{s}$, a $2\\,\\text{MHz}$ micro-cycle is $500\\,\\text{ns}$, and a 12-gate path at $8\\,\\text{ns}$ per gate spends $96\\,\\text{ns}$ of that budget - all numbers waiting one seat ahead, pinned and priced. The codes of this lesson are the *what*; the electronics of the next one is the *how*.' },
  { kind: 'callout', tone: 'insight', title: 'One ledger for the seat', text: 'Three habits leave this seat. Audit codes by census, never by arithmetic: 16 states for 10 digits means 1010-1111 are category errors, and a raw BCD sum of 1111 is the trigger for the +6 repair, not a verdict to ignore. Trust the boundary that moves one bit: Gray\'s single-step ordering bounds any encoder misread to one count, and $g_i = b_{i+1} \\oplus b_i$ converts both ways with nothing lost. Say what a transfer copies: the pattern, all bits at once, source intact - $R2 \\leftarrow R$ leaves both registers at $181$, and $\\text{0x434F4445}$ unpacks byte by byte to C, O, D, E. Everything else in the seat is bookkeeping around those three.' },
]
