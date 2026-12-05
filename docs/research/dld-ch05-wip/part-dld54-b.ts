// ---------------------------------------------------------------------------
// Seat 5.4 — part B (sections 3-4): the flagship 8x4 ROM (binary → Gray +
// parity word census) and the BCD → excess-3 converter ROM. CS RUN 26.
// Builders defined here (called by part-c exercises): dld54WordCensusGridSvg,
// dld54Excess3StripSvg.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld54WordCensusGridSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 520 362" role="img" aria-label="The eight-word census of the flagship 8 by 4 ROM: addresses 000 to 111 down the side, the four stored bits G2, G1, G0 and P per row, Gray columns in blue and the parity column in violet" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="74" y="34" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>address</text>`
  const heads: Array<[string, number, string]> = [['G2', 149, accent], ['G1', 213, accent], ['G0', 277, accent], ['P', 341, accent2]]
  for (const [t, x, c] of heads) {
    s += `<text x="${x}" y="34" text-anchor="middle" font-size="13" fill="${c}" ${halo}>${t}</text>`
  }
  const census: Array<[string, string]> = [
    ['000', '0000'], ['001', '0011'], ['010', '0111'], ['011', '0100'],
    ['100', '1101'], ['101', '1110'], ['110', '1010'], ['111', '1001'],
  ]
  const colX = [118, 182, 246, 310]
  for (let r = 0; r < 8; r++) {
    const y = 48 + r * 30
    const addr = census[r][0]
    const word = census[r][1]
    s += `<text x="74" y="${y + 19}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${addr}</text>`
    for (let c = 0; c < 4; c++) {
      const bit = word[c]
      const base = c === 3 ? accent2 : accent
      s += `<rect x="${colX[c]}" y="${y}" width="62" height="26" rx="5" fill="${base}" fill-opacity="${bit === '1' ? 0.18 : 0.10}" stroke="${base}" stroke-width="1.2"></rect>`
      s += `<text x="${colX[c] + 31}" y="${y + 18.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${bit === '1' ? base : muted}" ${halo}>${bit}</text>`
    }
  }
  s += `<text x="118" y="312" font-size="12" fill="${accent}" ${halo}>G2 = b2 · G1 = b2 ⊕ b1 · G0 = b1 ⊕ b0 — binary → Gray</text>`
  s += `<text x="118" y="330" font-size="12" fill="${accent2}" ${halo}>P = b2 ⊕ b1 ⊕ b0 — 1 exactly on the odd-weight addresses</text>`
  s += `<text x="118" y="348" font-size="12" fill="${muted}" ${halo}>8 words × 4 bits = 32 stored cells · 3 address lines</text>`
  s += `</svg>`
  return s
}

export function dld54Excess3StripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 410" role="img" aria-label="The excess-3 converter ROM strip: ten rows, each showing a BCD address pattern from 0000 to 1001, an arrow, and the stored excess-3 word from 0011 to 1100, with the three engine witness rows highlighted" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="91" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>BCD address</text>`
  s += `<text x="206" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>stored word</text>`
  s += `<text x="290" y="28" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>digit + 3</text>`
  const witnesses = new Set([0, 5, 9])
  for (let i = 0; i < 10; i++) {
    const y = 42 + i * 30
    const addr = i.toString(2).padStart(4, '0')
    const word = (i + 3).toString(2).padStart(4, '0')
    const hot = witnesses.has(i)
    s += `<text x="34" y="${y + 17}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${i}</text>`
    s += `<rect x="56" y="${y}" width="70" height="24" rx="5" fill="${accent}" fill-opacity="${hot ? 0.18 : 0.10}" stroke="${accent}" stroke-width="1.3"></rect>`
    s += `<text x="91" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="${hot ? 600 : 400}" fill="${ink}" ${halo}>${addr}</text>`
    s += `<line x1="132" y1="${y + 12}" x2="152" y2="${y + 12}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<polygon points="152,${y + 7} 152,${y + 17} 159,${y + 12}" fill="${muted}"></polygon>`
    s += `<rect x="164" y="${y}" width="84" height="24" rx="5" fill="${accent2}" fill-opacity="${hot ? 0.18 : 0.10}" stroke="${accent2}" stroke-width="1.3"></rect>`
    s += `<text x="206" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="${hot ? 600 : 400}" fill="${ink}" ${halo}>${word}</text>`
    s += `<text x="258" y="${y + 17}" font-size="12" fill="${muted}" ${halo}>${i} + 3 = ${i + 3}</text>`
  }
  s += `<text x="56" y="364" font-size="12" fill="${ink}" ${halo}>ten valid rows — 1010…1111 never occur as BCD addresses</text>`
  s += `<text x="56" y="382" font-size="12" fill="${accent2}" ${halo}>highlighted: the engine witnesses 0→0011, 5→1000, 9→1100</text>`
  s += `<text x="56" y="400" font-size="12" fill="${muted}" ${halo}>largest stored word 1100 = 12 — still inside four bits</text>`
  s += `</svg>`
  return s
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The flagship ROM: binary to Gray and parity in one lookup' },
  { kind: 'para', text: 'Part a stripped the ROM to its skeleton: address lines into a decoder, decoder outputs selecting rows of a word grid, word grid driving the data lines. Now we buy one and fill it with our own census. The flagship is an $8 \\times 4$ ROM — three address lines carry a 3-bit binary number $b_2 b_1 b_0$, and the stored word at each address is the four-bit package $(G_2, G_1, G_0, P)$. Its contents cash in three connections you already own: $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$ and $G_0 = b_1 \\oplus b_0$ are exactly the binary-to-Gray conversion chapter 1.6 studied, while $P = b_2 \\oplus b_1 \\oplus b_0$ is the odd-parity function of chapter 1.5 — the same function the decoder lesson of 5.1 realised with a decoder and one OR gate. The fabric therefore holds 8 words of 4 bits: 32 stored cells, selected by 3 address lines. And at run time nothing is computed at all — the address selects a row, and the row simply appears on the outputs.' },
  { kind: 'example', title: 'Illustration 1. The flagship ROM walked address by address', steps: [
    'Take the first address $b_2 b_1 b_0 = 000$ and dress it in the formulas: $G_2 = 0$, $G_1 = 0 \\oplus 0 = 0$, $G_0 = 0 \\oplus 0 = 0$, $P = 0 \\oplus 0 \\oplus 0 = 0$ — the stored word is $0000$.',
    'So, at $001$ the top two address bits still agree ($G_1 = 0 \\oplus 0 = 0$) but the bottom pair differs ($G_0 = 0 \\oplus 1 = 1$) and the weight is odd ($P = 0 \\oplus 0 \\oplus 1 = 1$): the word is $0011$.',
    'Now, at $010$ the top pair differs for the first time ($G_1 = 0 \\oplus 1 = 1$), the bottom pair agrees ($G_0 = 1 \\oplus 0 = 1$), and $P = 0 \\oplus 1 \\oplus 0 = 1$ — the word is $0111$.',
    'So, at $011$ both low pairs differ: $G_0 = 1 \\oplus 1 = 0$ and the weight is even ($P = 0 \\oplus 1 \\oplus 1 = 0$), giving the word $0100$.',
    'Now, cross into the second half at $100$: $G_2$ rises to $1$, $G_1 = 1 \\oplus 0 = 1$, $G_0 = 0 \\oplus 0 = 0$, and $P = 1 \\oplus 0 \\oplus 0 = 1$ — the word is $1101$.',
    'So, at $101$: $G_1 = 1 \\oplus 0 = 1$, $G_0 = 0 \\oplus 1 = 1$, and $P = 1 \\oplus 0 \\oplus 1 = 0$ (two ones, even weight) — the word is $1110$.',
    'Now, at $110$ the top pair agrees again ($G_1 = 1 \\oplus 1 = 0$), $G_0 = 1 \\oplus 0 = 1$, and $P = 1 \\oplus 1 \\oplus 0 = 0$ — the word is $1010$.',
    'Check the last row $111$: $G_1 = 1 \\oplus 1 = 0$, $G_0 = 1 \\oplus 1 = 0$, and $P = 1 \\oplus 1 \\oplus 1 = 1$ (three ones, odd) — the word is $1001$, agreeing with the census table below.',
    'Hence all eight words are exactly the pinned census — $0000$, $0011$, $0111$, $0100$, $1101$, $1110$, $1010$, $1001$ — and the same rows emerge from the gate network and from the memory: agreement on all $8$ of $8$ rows.',
  ], answer: 'Eight addresses, eight words — 0000, 0011, 0111, 0100, 1101, 1110, 1010, 1001 — the gate costume and the memory costume agree on 8 of 8 rows.' },
  { kind: 'table', caption: 'The full word census of the flagship $8 \\times 4$ ROM — all eight words printed, engine-verified row by row. Read down: 8 words × 4 bits = 32 stored cells.', head: ['Address', 'G2', 'G1', 'G0', 'P', 'Stored word'], rows: [
    ['000', '0', '0', '0', '0', '0000'],
    ['001', '0', '0', '1', '1', '0011'],
    ['010', '0', '1', '1', '1', '0111'],
    ['011', '0', '1', '0', '0', '0100'],
    ['100', '1', '1', '0', '1', '1101'],
    ['101', '1', '1', '1', '0', '1110'],
    ['110', '1', '0', '1', '0', '1010'],
    ['111', '1', '0', '0', '1', '1001'],
  ] },
  { kind: 'terms', items: [
    { term: 'Stored word', def: 'the m-bit pattern a ROM holds for one address and delivers on its output lines whenever that address is selected — four bits per address in our flagship.' },
    { term: 'Word census', def: 'the complete address-to-word list of a ROM, every row with no gaps — the honest description of everything the package knows.' },
    { term: 'Programming', def: 'the one-time hardware step that fixes the contents — links are left intact or fused open, cells set or cleared — after which the fabric never changes under normal operation.' },
  ] },
  { kind: 'heading', text: 'Reading the census: where the Gray and parity structure lives' },
  { kind: 'para', text: 'Read the census column by column and the design reappears out of the table. The $G_2$ column is the address bit $b_2$ verbatim — zeros down the first half of the table, ones down the second — which is to say, a stored wire. The $G_1$ column carries a 1 exactly on the four addresses whose top two bits disagree, and the $G_0$ column on the four whose bottom two bits disagree; each of those columns is a single two-input exclusive-OR of address bits. The $P$ column marks the odd-weight rows — the addresses $001$, $010$, $100$ and $111$, the patterns carrying an odd number of ones — which is chapter 1.5\'s parity census wearing a memory costume. Four cheap expressions, none needing more than two XOR gates, laid out as thirty-two remembered answers.' },
  { kind: 'para', text: 'Now read only the three Gray columns down the page, ignoring $P$ for a moment: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. Successive rows differ in exactly one bit — the defining walk of the Gray code chapter 1.6 introduced — and the ROM reproduces that walk automatically, because the chain $b_2$, then $b_2 \\oplus b_1$, then $b_1 \\oplus b_0$ is precisely how that code is generated. The parity column breaks the one-bit-at-a-time grace on purpose: between the words for $000$ and $001$, two stored bits change at once, because the error-detection bit answers a different question than the code bits do. One address, one word, two jobs finished together — code conversion and parity generation sharing a single lookup. That sharing is not an accident of this census; it is the economy the whole chapter is organised around, and the programmable logic array ahead will push it further.' },
  { kind: 'para', text: 'Here is the section\'s pinned point, stated plainly. The same eight-row table can be **computed** by a gate network — one wire for $G_2$, one exclusive-OR for $G_1$, one for $G_0$, and a cascade of two XORs for $P$ — or **stored** in memory as thirty-two programmed cells. The engine evaluated both costumes at every address: they agree on 8 of 8 rows, bit for bit, with no row where the wire logic and the lookup logic diverge. The function did not change; its implementation did. A gate net re-derives the answer from the input bits every time it is asked; a ROM answers from a list that was worked out once, at programming time, and never re-derived again.' },
  { kind: 'derivation', title: 'One census, two implementations', statement: 'Claim: the gate network and the programmed memory return the same four-bit word at every one of the eight addresses of the flagship census.', steps: [
    { label: 'Row rule', formula: 'G_2 = b_2, \\qquad G_1 = b_2 \\oplus b_1, \\qquad G_0 = b_1 \\oplus b_0, \\qquad P = b_2 \\oplus b_1 \\oplus b_0', explanation: 'The four stored expressions: one wire, two two-input exclusive-ORs, and the two-XOR parity cascade.' },
    { label: 'Gate costume', formula: '(G_2, G_1, G_0, P) = f(b_2, b_1, b_0) \\text{ computed on every use}', explanation: 'Logic re-derives each answer from the address bits at run time; the answer exists only while the inputs do.' },
    { label: 'Memory costume', formula: '8 \\times 4 = 32 \\text{ programmed cells, selected by } 3 \\text{ address lines}', explanation: 'The same rows written into the fabric once at programming time; at run time the address merely selects and reads.' },
    { label: 'Agreement', formula: '\\text{gates}(b) = \\text{memory}(b) \\text{ on all } 8 \\text{ rows}', explanation: 'Illustration 1 walked all eight addresses through both costumes and found no divergent row.' },
  ], result: 'The function did not change — its implementation did: computed by gates or remembered by memory, the census is the same eight words, agreeing 8 of 8.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two costumes', text: 'Neither implementation is the "real" circuit — the truth table is the function, and the costumes are where you pay. The gate costume pays in silicon and in propagation delay on every question, but it can be minimised when the function has structure to exploit. The memory costume pays once, at programming time, and thereafter every question costs one address and one read — even for a table with no structure at all. Our flagship flatters the gates, because three XOR relations and a wire compress it; the converter ROM of the next section is a table with almost no structure, and there the memory costume starts to look like the honest choice.' },
  { kind: 'para', text: 'One more reading, and it is the deepest one: the ROM does not know its address is a number. The patterns $000$ through $111$ are room numbers — labels for eight rows of stored silicon — and the census alone decides what each room contains. We chose contents that make the labels behave like a binary count, because that choice made the Gray and parity structure visible; a different programming would turn the same fabric into a character generator, a code translator, or pure nonsense. That indifference is the ROM\'s universality: any function of three inputs with four outputs fits this package, because any such function IS an eight-word, four-bit census. Chapter 2 proved that every Boolean function owns a minterm list — the ROM is that proof you can purchase, programmed rather than proved.' },
  { kind: 'heading', text: 'The converter ROM: BCD to excess-3 as ten stored words' },
  { kind: 'para', text: 'Chapter 4.4 built a converter this section will buy instead of build: binary-coded decimal in, excess-3 out. There the question was the gate question — what is the cheapest net of AND, OR and inverters that realises the four output functions? — and the answer was mined with K-maps, shared product terms and the multilevel transformations of chapter 4. The ROM asks a different question entirely: is there one package that simply holds the answer? Address the package with the BCD pattern of a decimal digit and it returns that digit\'s excess-3 pattern — the digit\'s value plus three, the second code chapter 1.6 introduced alongside BCD itself. Same ten-row behaviour at the terminals; an utterly different engineering story behind the terminals.' },
  { kind: 'para', text: 'Size the purchase honestly before filling it. A 4-bit address space offers sixteen patterns, but a BCD digit only ever occupies ten of them — the six patterns from $1010$ upward are never valid addresses, so the converter needs ten useful words, not sixteen: the ten-word bound. The arithmetic rule for the contents is a one-liner — stored word = digit $+ 3$ — and it stays comfortably inside four bits, because the largest valid digit $9$ maps to $12$, written $1100$. Every valid address therefore holds a legal four-bit word, and the six never-addressed rows impose no constraint at all on the programming.' },
  { kind: 'table', caption: 'The converter ROM\'s ten useful words: address = the BCD pattern, stored word = digit + 3 — the ten-word bound, with the largest word $1100$ (twelve) still inside four bits.', head: ['Digit', 'Address (BCD)', 'Stored word (excess-3)'], rows: [
    ['0', '0000', '0011'],
    ['1', '0001', '0100'],
    ['2', '0010', '0101'],
    ['3', '0011', '0110'],
    ['4', '0100', '0111'],
    ['5', '0101', '1000'],
    ['6', '0110', '1001'],
    ['7', '0111', '1010'],
    ['8', '1000', '1011'],
    ['9', '1001', '1100'],
  ] },
  { kind: 'para', text: 'Read the strip top to bottom and a personality appears that the gate net of chapter 4 never showed. Address follows address in binary count and word follows word in the same count shifted by three — ten rows in strict monotonic order, no gaps, no surprises. That regularity is real, but the ROM does not use it: nothing in the fabric knows that row $0100$ follows $0011$, and if the specification changed to some scrambled code tomorrow, the same ten rows would hold the scrambled answer just as happily. The regularity belonged to the function; the fabric belongs only to the table. Keep that distinction handy the next time a specification brags about how orderly its contents look.' },
  { kind: 'para', text: 'Spot-check the strip against the engine\'s witnesses before trusting it wholesale. Digit $0$ is addressed as $0000$ and answers $0011$ — zero plus three. Digit $5$ is addressed as $0101$ and answers $1000$ — five plus three is eight. Digit $9$ is addressed as $1001$ and answers $1100$ — the largest word in the table, and still a legal four-bit pattern. And notice what the ROM did NOT do: it did not add. The increment by three happened once, when the table was worked out and programmed; at run time the package performs no arithmetic whatsoever — it selects a row and reads it out. That is the whole personality of logic as memory: computation moved from every use to one programming.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the six rows the converter never talks about', text: 'The ten-word bound is a promise, not a safeguard. If faulty upstream logic ever drives $1011$ onto the address lines, the ROM will cheerfully return whatever that row holds — the converter guarantees nothing for the six invalid patterns, exactly as chapter 4\'s don\'t-care minimisation assumed they never occur. And notice the boundary hiding inside the code itself: past the largest digit, digit-plus-three soon stops fitting in four bits, which is one more reason those rows are left unaddressed rather than filled. Valid inputs only — the same contract chapter 3\'s maps and chapter 4\'s minimised nets lived on.' },
  { kind: 'para', text: 'So when does the memory costume win? Make the comparison a ledger rather than a slogan. Gates win when the function is small and structured — a wire and four exclusive-ORs are cheaper in silicon than thirty-two programmed cells, and the flagship\'s structure is exactly the kind that maps and XOR censuses were built to find. Memory wins when the table is irregular, when it arrives as a specification rather than an equation, or when many outputs must answer together: one lookup serves all four bits of the converter\'s word at once. Memory also wins on redesign — changing the function means reprogramming the fabric, not rewiring a board. Chapter 4 optimised gate nets because the gate costume was the only costume on the rack; this chapter hangs the second one beside it and makes the choice an explicit engineering decision.' },
  { kind: 'list', items: [
    'Small and structured: gates win — the flagship\'s wire and four XORs beat 32 programmed cells on area and delay.',
    'Irregular or handed down as a table: memory wins — the converter\'s ten words were never going to fall out of one tidy equation.',
    'Many outputs per address: memory wins again — one lookup serves all four bits of the stored word simultaneously.',
    'Function may change later: memory wins on design time — reprogram the fabric rather than rewire the board.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — size it, then read it', text: 'GATE questions on ROM realisations rarely ask you to minimise — they ask you to size and to read. Size: how wide is the address of a converter with ten useful words? Four lines, because the address is the four-bit BCD pattern and the six invalid rows simply go unused. Read: at address $0110$ the converter returns $1001$, since six plus three is nine. Practise both directions — given the census, state the word at an address; given the intended function, state how many words the package must hold. Both are one-step questions once the table is in front of you.' },
  { kind: 'para', text: 'One honest sentence closes this section and aims it forward. The converter ROM is truthful but potentially wasteful: the fabric decodes every address pattern into its own row — the full minterm machinery of chapter 2, purchased whether or not the stored functions share anything. Our flagship\'s outputs did share structure — all four come from the same three address bits through cheap XORs — yet the ROM never exploits that sharing; it pays for the complete $2^n$-row decode regardless. The next section asks the follow-up that the waste demands: if two outputs can be written with the same handful of product terms, why buy a full decoder to express them? Breaking the decoder\'s monopoly on minterms is the programmable logic array\'s whole idea, and it is where the chapter goes next.' },
]
