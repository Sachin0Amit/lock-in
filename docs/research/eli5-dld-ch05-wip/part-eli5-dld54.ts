
// ==================== seat 54 — part-dld54-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part A (sections 1-2): the factory conclusion; ROM anatomy.
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------

export function dld54RomBlockSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 300" role="img" aria-label="The ROM block diagram: n address lines enter a decoder that raises one of 2-to-the-n word lines; the selected row drives an OR plane of m output bits; the grid of programmed links stores the words">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>ROM — the truth table as a package</text>`
  // address lines
  s += `<rect x="24" y="60" width="120" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="84" y="84" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n address lines</text>`
  s += `<text x="84" y="106" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>A₀ … A₍n-1₎</text>`
  s += `<text x="84" y="136" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>selects one</text>`
  s += `<text x="84" y="154" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>of 2ⁿ words</text>`
  // decoder
  s += `<rect x="176" y="60" width="110" height="150" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="231" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n → 2ⁿ</text>`
  s += `<text x="231" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>decoder</text>`
  s += `<text x="231" y="176" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>(5.1\'s one-hot law)</text>`
  // word grid
  s += `<rect x="318" y="46" width="120" height="188" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="378" y="70" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>word grid</text>`
  const rows = [46, 78, 110, 142]
  for (const y of rows) {
    for (let c = 0; c < 4; c++) {
      const x = 334 + c * 24
      s += `<rect x="${x}" y="${y}" width="18" height="22" rx="3" fill="${c % 2 === 0 ? accent2 : accent}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1.0"></rect>`
    }
  }
  s += `<text x="378" y="226" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>links programmed 0/1</text>`
  // outputs
  s += `<line x1="296" y1="90" x2="318" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="296" y1="180" x2="318" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="90" x2="470" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="180" x2="470" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<rect x="470" y="60" width="70" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="505" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>m output</text>`
  s += `<text x="505" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>bits (OR</text>`
  s += `<text x="505" y="166" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>plane)</text>`
  s += `<text x="280" y="266" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>address in → one word line high → the stored pattern appears on the m outputs</text>`
  s += `</svg>`
  return s
}

export const blocks54a: Block[] = [
  { kind: 'heading', text: 'Stop wiring gates: program the wires' },
  { kind: 'para', text: 'Remember seat 5.1? A decoder fed one big collector gate. The minterms were on tap, and the function was chosen by which taps you wired. Seat 5.2 tucked that collector inside one package — the mux. Now we take the idea all the way: **stop wiring gates altogether, and program the wires instead**. Think of an old telephone exchange, with its plugboard of sockets and cords. The sockets are fixed in place once — nobody ever moves them. Which cords you plug in decides what the machine does. Here, the decoder is cast in silicon once. The OR connections sit unconnected and fusable. You, the buyer, choose the function. You choose it by picking which links survive. Two devices carry this idea. The **ROM** — read-only memory — programs the full minterm fabric. Every $2^n$ word is present. Each output bit is an honest OR of the minterm lines you link. The **PLA** — programmable logic array — goes further. It programs the AND plane too. So functions that share product terms pay once for the sharing.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — logic as memory', text: 'A truth table and a memory are the same object wearing two costumes: a table of $2^n$ rows with $m$ answer bits per row, addressed by the input pattern. A ROM is that object cast into a package — "a truth table you can purchase". Read the same fabric two honest ways. Way one: a **combinational truth-table engine** — the address is the inputs, the outputs are the function value. Way two: a **storage unit** — the address is a locker number, the outputs are the stored word. In five-year-old words: it is a big shelf of little boxes. Every box has a number. Say the number, and the answer in that box pops out. Is one reading more true than the other? No. The implementation did not change the function. And the function did not care which costume you bought it in.' },
  { kind: 'para', text: 'Where does this sit in the arc of the book? Chapter 3 taught us to find the cheapest cover of a function. Chapter 4 spent those covers on hand-built gate networks. Chapter 5 has been casting well-defined functions into catalogue parts. The ROM is the catalogue\'s most radical offer. It does not ask "what is the cheapest gate net for this function". It asks: "is there one package that simply holds the answer?" For a small function, the gate net wins. For a wide multi-output function — or a function that must be **changed** without rewiring — the memory reading wins. Engineering here is less about shaving every literal. It is more about matching the fabric to the table.' },
  { kind: 'terms', items: [
    { term: 'ROM (read-only memory)', def: 'One whole combinational device in a single package: $n$ address lines come in, $2^n$ word lines are decoded inside, and $m$ output bits come out through programmed OR connections — the whole truth table, sitting in silicon.' },
    { term: 'Word', def: 'One row of the stored table — the $m$ bits that pop out on the outputs when you present one address.' },
    { term: 'Address', def: 'The $n$-bit input pattern you present to the chip. It selects exactly one word line — 5.1\'s one-hot law, working away inside the package.' },
    { term: 'Programmed link', def: 'The connection point between a word line and an output bit\'s OR gate. It is fusible, or fixed by a mask. Linked means: that minterm joins that output\'s sum.' },
  ] },
  { kind: 'heading', text: 'ROM anatomy: the decoder, the grid, the OR plane' },
  { kind: 'para', text: 'Open the package. Inside, three stages sit in a row — three stations on a little assembly line. First comes the **address decoder**: $n$ input lines decoded to $2^n$ word lines. That is exactly the one-hot law of seat 5.1 — for every address, precisely one word line is high. It is like one light switching on in a long corridor of lights. Second comes the **word grid**: the $2^n$ word lines cross the fabric, and at each crossing sits a programmed link. A link present means "this word line feeds this column". A link absent means "no connection here". Third comes the **OR plane**: each of the $m$ output bits is one wide OR gate, collecting the columns its links join. Present an address, and one word line goes high. The stored pattern for that row appears on the outputs. Nothing in the device remembers in the sequential sense — chapter 6 will add that. The "memory" here is purely the **permanence of the programming**: the table survives power-off because the links are physical.' },
  { kind: 'figure', caption: 'The ROM block diagram: n address lines enter the n → 2ⁿ decoder (5.1\'s one-hot law). The decoder raises one word line. The word grid\'s programmed links decide which columns of that row feed the m output OR gates. Address in — one stored word out.', svg: dld54RomBlockSvg() },
  { kind: 'para', text: 'Two vocabularies, one fabric — and each vocabulary asks its own sizing question. The truth-table reader asks: "how many input variables can I decode?" The memory reader asks: "how many lockers do I get, and how wide is each locker?" Both answers come from the same arithmetic. An $n$-address, $m$-bit ROM decodes $2^n$ words and stores $2^n \\times m$ bits total. Count the bits first, and the organisation follows. A part advertised as 2048 bits could be organised $512 \\times 4$ — nine address lines ($2^9 = 512$), four output bits per word. Or it could be $256 \\times 8$. Or $128 \\times 16$. The organisation is a choice the manufacturer prints on the package. The bit total is the fabric\'s size.' },
  { kind: 'table', caption: 'The sizing trio — the pinned worked counts (engine-verified in pins-dld5.txt, section M)', head: ['Package claim', 'Address lines needed', 'Words × word width', 'Total bits'], rows: [
    ['$32 \\times 8$ ROM', '$5$ ($2^5 = 32$)', '$32$ words × 8 bits', '$32 \\times 8 = 256$ bits'],
    ['2048-bit part, $512 \\times 4$', '$9$ ($2^9 = 512$)', '$512$ words × 4 bits', '$512 \\times 4 = 2048$ bits'],
    ['8 address lines, 4-bit words', '$8$', '$256$ words × 4 bits', '$256 \\times 4 = 1024$ bits'],
  ] },
  { kind: 'example', title: 'Worked sizing — reading a package label', steps: [
    'Take the label "$32 \\times 8$ ROM". The first number is words. The second is bits per word.',
    'So, the address lines must satisfy $2^n = 32$, which reads off the powers table as $n = 5$ — five input pins decode the thirty-two word lines.',
    'Now the storage: $32$ words of $8$ bits each hold $32 \\times 8 = 256$ bits of fabric.',
    'Check the inverse reading: a 2048-bit fabric organised $512 \\times 4$ needs $2^9 = 512$. So nine address lines and four outputs. The same 2048 bits could instead be sold as $256 \\times 8$ — eight address lines, eight outputs.',
    'Hence the habit: **words drive address pins, word width drives output pins, and their product drives the fabric** — three numbers, one package.',
  ] },
  { kind: 'para', text: 'One honest warning before the flagship. The decoder inside a $2^n$-word ROM is a full $n \\to 2^n$ one-hot fabric — seat 5.1\'s expander tree, cast permanently in silicon. That completeness is the ROM\'s power and its waste at the same time. The power: ANY function of $n$ variables fits, and no minimisation is required. The waste: a function with just three product terms still pays for all $2^n$ decoded rows. That is like baking a whole tray of cookies when you only want one. The PLA in the second half of this lesson exists precisely to sell back that waste. Keep the trade in mind as we walk the flagship table next. The ROM is the **full-minterm fabric**, and it is honest about it.' },
]

// ==================== seat 54 — part-dld54-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part B (sections 3-4): the flagship 8x4 ROM (binary → Gray +
// parity word census) and the BCD → excess-3 converter ROM. CS RUN 26.
// Builders defined here (called by part-c exercises): dld54WordCensusGridSvg,
// dld54Excess3StripSvg.
// ---------------------------------------------------------------------------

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
  { kind: 'para', text: 'Part a stripped the ROM to its skeleton: address lines into a decoder, decoder outputs picking rows of a word grid, word grid driving the data lines. Now we buy one and fill it with our own census. The flagship is an $8 \\times 4$ ROM. Three address lines carry a 3-bit binary number $b_2 b_1 b_0$. The stored word at each address is the four-bit package $(G_2, G_1, G_0, P)$. Its contents cash in three connections you already own. The links $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$ and $G_0 = b_1 \\oplus b_0$ are exactly the binary-to-Gray conversion chapter 1.6 studied. And $P = b_2 \\oplus b_1 \\oplus b_0$ is the odd-parity function of chapter 1.5 — the same function the decoder lesson of 5.1 realised with a decoder and one OR gate. So the fabric holds 8 words of 4 bits: 32 stored cells, selected by 3 address lines. And at run time nothing is computed at all. The address picks a row, and the row simply appears on the outputs.' },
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
    { term: 'Stored word', def: 'the m-bit pattern a ROM holds for one address. It walks out on the output lines whenever that address is selected — four bits per address in our flagship.' },
    { term: 'Word census', def: 'the complete address-to-word list of a ROM — every row present, no gaps. It is the honest description of everything the package knows.' },
    { term: 'Programming', def: 'the one-time hardware step that fixes the contents. Links are left intact or fused open; cells are set or cleared. After that, the fabric never changes under normal operation.' },
  ] },
  { kind: 'heading', text: 'Reading the census: where the Gray and parity structure lives' },
  { kind: 'para', text: 'Read the census column by column, and the design reappears right out of the table. The $G_2$ column is the address bit $b_2$ verbatim — zeros down the first half of the table, ones down the second. That is just a stored wire. The $G_1$ column carries a 1 exactly on the four addresses whose top two bits disagree. The $G_0$ column does the same for the four whose bottom two bits disagree. So each of those columns is a single two-input exclusive-OR of address bits. The $P$ column marks the odd-weight rows — the addresses $001$, $010$, $100$ and $111$, the patterns carrying an odd number of ones. That is chapter 1.5\'s parity census wearing a memory costume. Four cheap expressions, none needing more than two XOR gates, laid out as thirty-two remembered answers.' },
  { kind: 'para', text: 'Now read only the three Gray columns down the page, ignoring $P$ for a moment: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. Look at what happens between neighbours. Successive rows differ in exactly one bit — the defining walk of the Gray code chapter 1.6 introduced. And the ROM reproduces that walk automatically. Why? Because the chain $b_2$, then $b_2 \\oplus b_1$, then $b_1 \\oplus b_0$ is precisely how that code is generated. The parity column breaks the one-bit-at-a-time grace on purpose. Between the words for $000$ and $001$, two stored bits change at once. The error-detection bit answers a different question than the code bits do. One address, one word, two jobs finished together — code conversion and parity generation sharing a single lookup. That sharing is not an accident of this census. It is the economy the whole chapter is organised around, and the programmable logic array ahead will push it further.' },
  { kind: 'para', text: 'Here is the section\'s pinned point, stated plainly. The same eight-row table can be **computed** by a gate network — one wire for $G_2$, one exclusive-OR for $G_1$, one for $G_0$, and a cascade of two XORs for $P$ — or **stored** in memory as thirty-two programmed cells. The engine evaluated both costumes at every address. They agree on 8 of 8 rows, bit for bit. No row exists where the wire logic and the lookup logic diverge. The function did not change; its implementation did. A gate net re-derives the answer from the input bits every time it is asked. A ROM answers from a list that was worked out once, at programming time, and never re-derived again.' },
  { kind: 'derivation', title: 'One census, two implementations', statement: 'Claim: the gate network and the programmed memory return the same four-bit word at every one of the eight addresses of the flagship census.', steps: [
    { label: 'Row rule', formula: 'G_2 = b_2, \\qquad G_1 = b_2 \\oplus b_1, \\qquad G_0 = b_1 \\oplus b_0, \\qquad P = b_2 \\oplus b_1 \\oplus b_0', explanation: 'The four stored expressions: one wire, two two-input exclusive-ORs, and the two-XOR parity cascade.' },
    { label: 'Gate costume', formula: '(G_2, G_1, G_0, P) = f(b_2, b_1, b_0) \\text{ computed on every use}', explanation: 'The logic re-derives each answer from the address bits at run time. The answer exists only while the inputs do.' },
    { label: 'Memory costume', formula: '8 \\times 4 = 32 \\text{ programmed cells, selected by } 3 \\text{ address lines}', explanation: 'The same rows were written into the fabric once, at programming time. At run time the address merely selects and reads.' },
    { label: 'Agreement', formula: '\\text{gates}(b) = \\text{memory}(b) \\text{ on all } 8 \\text{ rows}', explanation: 'Illustration 1 walked all eight addresses through both costumes. It found no divergent row.' },
  ], result: 'The function did not change — its implementation did: computed by gates or remembered by memory, the census is the same eight words, agreeing 8 of 8.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two costumes', text: 'Neither implementation is the "real" circuit. The truth table is the function; the costumes are where you pay. The gate costume pays in silicon and in propagation delay on every single question. But it can be squeezed smaller when the function has structure to exploit. The memory costume pays once, at programming time. After that, every question costs one address and one read — even for a table with no structure at all. Our flagship flatters the gates, because three XOR relations and a wire compress it. The converter ROM of the next section is a table with almost no structure. There, the memory costume starts to look like the honest choice.' },
  { kind: 'para', text: 'One more reading, and it is the deepest one: the ROM does not know its address is a number. The patterns $000$ through $111$ are room numbers — labels for eight rows of stored silicon. The census alone decides what each room contains. We chose contents that make the labels behave like a binary count. That choice made the Gray and parity structure visible. A different programming would turn the same fabric into a character generator, a code translator, or pure nonsense. That indifference is the ROM\'s universality. Any function of three inputs with four outputs fits this package. Why? Because any such function IS an eight-word, four-bit census. Chapter 2 proved that every Boolean function owns a minterm list. The ROM is that proof you can purchase — programmed rather than proved.' },
  { kind: 'heading', text: 'The converter ROM: BCD to excess-3 as ten stored words' },
  { kind: 'para', text: 'Chapter 4.4 built a converter. This section buys it instead of building it: binary-coded decimal in, excess-3 out. There, the question was the gate question — what is the cheapest net of AND, OR and inverters that realises the four output functions? The answer was mined with K-maps, shared product terms and the multilevel transformations of chapter 4. The ROM asks a different question entirely: is there one package that simply holds the answer? Address the package with the BCD pattern of a decimal digit. It returns that digit\'s excess-3 pattern — the digit\'s value plus three, the second code chapter 1.6 introduced alongside BCD itself. Same ten-row behaviour at the terminals. An utterly different engineering story behind the terminals.' },
  { kind: 'para', text: 'Size the purchase honestly before filling it. A 4-bit address space offers sixteen patterns. But a BCD digit only ever occupies ten of them. The six patterns from $1010$ upward are never valid addresses. So the converter needs ten useful words, not sixteen — that is the ten-word bound. The arithmetic rule for the contents is a one-liner: stored word = digit $+ 3$. And it stays comfortably inside four bits, because the largest valid digit $9$ maps to $12$, written $1100$. Every valid address therefore holds a legal four-bit word. The six never-addressed rows impose no constraint at all on the programming.' },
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
  { kind: 'para', text: 'Read the strip from top to bottom, and a personality appears that the gate net of chapter 4 never showed. Address follows address in binary count. Word follows word in the same count shifted by three. Ten rows in strict monotonic order — no gaps, no surprises. That regularity is real, but the ROM does not use it. Nothing in the fabric knows that row $0100$ follows $0011$. If the specification changed to some scrambled code tomorrow, the same ten rows would hold the scrambled answer just as happily. The regularity belonged to the function. The fabric belongs only to the table. Keep that distinction handy the next time a specification brags about how orderly its contents look.' },
  { kind: 'para', text: 'Spot-check the strip against the engine\'s witnesses before trusting it wholesale. Digit $0$ is addressed as $0000$ and answers $0011$ — zero plus three. Digit $5$ is addressed as $0101$ and answers $1000$ — five plus three is eight. Digit $9$ is addressed as $1001$ and answers $1100$ — the largest word in the table, and still a legal four-bit pattern. And notice what the ROM did NOT do: it did not add. The increment by three happened once, when the table was worked out and programmed. At run time the package performs no arithmetic whatsoever. It selects a row and reads it out. That is the whole personality of logic as memory: computation moved from every use to one programming.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the six rows the converter never talks about', text: 'The ten-word bound is a promise, not a safeguard. If faulty upstream logic ever drives $1011$ onto the address lines, the ROM will cheerfully return whatever that row holds. The converter guarantees nothing for the six invalid patterns — exactly as chapter 4\'s don\'t-care minimisation assumed they never occur. And notice the boundary hiding inside the code itself. Past the largest digit, digit-plus-three soon stops fitting in four bits. That is one more reason those rows are left unaddressed rather than filled. Valid inputs only — the same contract chapter 3\'s maps and chapter 4\'s minimised nets lived on.' },
  { kind: 'para', text: 'So when does the memory costume win? Make the comparison a ledger, not a slogan. Gates win when the function is small and structured. A wire and four exclusive-ORs are cheaper in silicon than thirty-two programmed cells. The flagship\'s structure is exactly the kind that maps and XOR censuses were built to find. Memory wins when the table is irregular — when it arrives as a specification rather than an equation, or when many outputs must answer together. One lookup serves all four bits of the converter\'s word at once. Memory also wins on redesign. Changing the function means reprogramming the fabric, not rewiring a board. Chapter 4 optimised gate nets because the gate costume was the only costume on the rack. This chapter hangs the second one beside it, and makes the choice an explicit engineering decision.' },
  { kind: 'list', items: [
    'Small and structured: gates win. The flagship\'s wire and four XORs beat 32 programmed cells on area and delay.',
    'Irregular, or handed down as a bare table: memory wins. The converter\'s ten words were never going to fall out of one tidy equation.',
    'Many outputs per address: memory wins again. One lookup serves all four bits of the stored word at the same time.',
    'Function may change later: memory wins on design time. Reprogram the fabric rather than rewire the board.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — size it, then read it', text: 'GATE questions on ROM realisations rarely ask you to minimise. They ask you to size, and to read. Size: how wide is the address of a converter with ten useful words? Four lines — the address is the four-bit BCD pattern, and the six invalid rows simply go unused. Read: at address $0110$ the converter returns $1001$, since six plus three is nine. Practise both directions. Given the census, state the word at an address. Given the intended function, state how many words the package must hold. Both are one-step questions once the table is in front of you.' },
  { kind: 'para', text: 'One honest sentence closes this section and aims it forward. The converter ROM is truthful but potentially wasteful. The fabric decodes every address pattern into its own row — the full minterm machinery of chapter 2, purchased whether or not the stored functions share anything. Our flagship\'s outputs did share structure. All four come from the same three address bits through cheap XORs. Yet the ROM never exploits that sharing. It pays for the complete $2^n$-row decode regardless. The next section asks the follow-up that the waste demands. If two outputs can be written with the same handful of product terms, why buy a full decoder to express them? Breaking the decoder\'s monopoly on minterms is the programmable logic array\'s whole idea. And it is where the chapter goes next.' },
]

// ==================== seat 54 — part-dld54-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.4 — part C (sections 5-7 + quiz + exercises). CS RUN 26.
// Builders defined here (called by the exercises below and available seat-wide):
// dld54PlaFabricSvg, dld54ParityCheckerboardSvg.
// Builders called from part-b (hoisted at orchestrator concatenation):
// dld54WordCensusGridSvg, dld54Excess3StripSvg.
// ---------------------------------------------------------------------------

export function dld54PlaFabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 344" role="img" aria-label="A PLA fabric: inputs A, B, C and their complements cross four product-term lines in the programmable AND plane with programmed links marked by times symbols; the OR plane taps A-prime B and A B-prime for G1 and B-prime C and B C-prime for G0; the four program-table rows stand to the right" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="280" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The PLA fabric — four shared product terms, two outputs</text>`
  const ins: Array<[string, number, string]> = [['A', 64, ink], ['A′', 82, muted], ['B', 100, ink], ['B′', 118, muted], ['C', 136, ink], ['C′', 154, muted]]
  for (const [t, x, c] of ins) {
    s += `<text x="${x}" y="44" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<line x1="${x}" y1="50" x2="${x}" y2="270" stroke="${muted}" stroke-width="1.2"></line>`
  }
  s += `<rect x="44" y="86" width="204" height="216" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="146" y="296" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable AND plane</text>`
  const ys = [120, 156, 192, 228]
  const ptCol = [accent, accent, accent2, accent2]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="44" y1="${ys[i]}" x2="246" y2="${ys[i]}" stroke="${ptCol[i]}" stroke-width="1.5"></line>`
    s += `<rect x="246" y="${ys[i] - 10}" width="28" height="20" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.3"></rect>`
  }
  const marks: Array<[number, number]> = [[82, 120], [100, 120], [64, 156], [118, 156], [118, 192], [136, 192], [100, 228], [154, 228]]
  for (const [x, y] of marks) {
    s += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>×</text>`
  }
  s += `<line x1="274" y1="120" x2="352" y2="122" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="156" x2="352" y2="146" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="192" x2="352" y2="212" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="228" x2="352" y2="236" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<text x="313" y="113" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>A′B</text>`
  s += `<text x="313" y="143" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>AB′</text>`
  s += `<text x="313" y="194" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>B′C</text>`
  s += `<text x="313" y="224" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>BC′</text>`
  s += `<rect x="344" y="98" width="76" height="162" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<rect x="352" y="106" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="137" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="133" x2="436" y2="133" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<text x="440" y="137" font-size="13" fill="${accent}" ${halo}>G₁</text>`
  s += `<rect x="352" y="196" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="227" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="223" x2="436" y2="223" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="440" y="227" font-size="13" fill="${accent2}" ${halo}>G₀</text>`
  s += `<text x="382" y="276" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable OR plane</text>`
  s += `<text x="480" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>A B C</text>`
  s += `<text x="530" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>out</text>`
  const rows: Array<[string, number, string]> = [['01−', 124, ink], ['10−', 160, ink], ['−01', 196, ink], ['−10', 232, ink]]
  for (const [t, y, c] of rows) {
    s += `<text x="480" y="${y}" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<text x="530" y="${y}" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>T/T</text>`
  }
  s += `<text x="44" y="312" font-size="11.5" fill="${muted}" ${halo}>sim: G₁ = A′B + AB′ · G₀ = B′C + BC′ — pinned on all 8 addresses</text>`
  s += `<text x="44" y="328" font-size="11.5" fill="${muted}" ${halo}>82S100 census: 16 inputs × 48 product terms × 8 outputs</text>`
  s += `</svg>`
  return s
}

export function dld54ParityCheckerboardSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 400" role="img" aria-label="Two three-variable maps of the parity bit: P has ones on the isolated checkerboard cells m1 m2 m4 m7 and P-prime on m0 m3 m5 m6; no two ones share an edge in either map, so neither output can be grouped" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="240" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The parity checkerboard — four isolated ones, no grouping</text>`
  const colX = [107, 181, 255, 329]
  const colNames = ['00', '01', '11', '10']
  s += `<text x="52" y="50" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>b₂↓</text>`
  for (let i = 0; i < 4; i++) {
    s += `<text x="${colX[i]}" y="50" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${colNames[i]}</text>`
  }
  const drawPanel = (y0: number, vals: string[], mids: string[], hot: boolean[]) => {
    for (let r = 0; r < 2; r++) {
      const ry = y0 + r * 56
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c
        const cx = 70 + c * 74
        const base = hot[idx] ? accent : muted
        s += `<rect x="${cx}" y="${ry}" width="74" height="52" rx="6" fill="${base}" fill-opacity="${hot[idx] ? 0.18 : 0.10}" stroke="${base}" stroke-width="${hot[idx] ? 1.5 : 1.1}"></rect>`
        s += `<text x="${cx + 8}" y="${ry + 15}" font-size="11" fill="${muted}" ${halo}>${mids[idx]}</text>`
        s += `<text x="${cx + 37}" y="${ry + 33}" text-anchor="middle" font-size="14" font-weight="${hot[idx] ? 600 : 400}" fill="${hot[idx] ? accent : muted}" ${halo}>${vals[idx]}</text>`
      }
    }
  }
  // P panel: ones on m1, m2, m4, m7
  s += `<text x="52" y="92" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="144" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(62, ['0', '1', '0', '1', '1', '0', '1', '0'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [false, true, false, true, true, false, true, false])
  s += `<text x="240" y="192" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>P = Σm(1, 2, 4, 7) — each one stands alone: 4 terms</text>`
  // P-prime panel: ones on m0, m3, m5, m6
  s += `<text x="52" y="244" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="296" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(214, ['1', '0', '1', '0', '0', '1', '0', '1'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [true, false, true, false, false, true, false, true])
  s += `<text x="240" y="344" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>P′ = Σm(0, 3, 5, 6) — the mirror: 4 terms again</text>`
  s += `<text x="240" y="370" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>any two ones differ in two variables — no shared edge</text>`
  s += `<text x="240" y="388" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the T/C choice is a tie: P and P′ each cost four terms</text>`
  s += `</svg>`
  return s
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'ROM types: the permanence ladder' },
  { kind: 'para', text: 'Now the ROM is programmed, and a set of obvious questions knocks on the door. Who does the programming? When? And can it ever be undone? The industry answers with a ladder of permanence. The bottom rung is **mask-programmed ROM**. The customer submits the truth table. The vendor cuts a custom mask that produces the required paths during fabrication. The part arrives already carrying its census. The mask carries a charge, so mask programming is economical only for large quantities of the same configuration. The fee spreads out across a production run. It does not suit a one-off prototype.' },
  { kind: 'para', text: 'The next rung is the **PROM**, bought for small quantities. It ships with every bit in a uniform initial state and every link intact. You program it once, in the lab, with a PROM programmer. That machine applies current pulses through the output terminals. A blown link defines one stored state. An intact link defines the other. A wrongly programmed part is discarded, not corrected. Above it sits the **EPROM**. Ultraviolet light discharges the gates that store the bits. The fabric returns to its initial state. The part can be reprogrammed — but only whole chip at a time. The top rung is the electrically erasable **EAROM/EEPROM** class, restructured with electrical signals alone.' },
  { kind: 'terms', items: [
    { term: 'Mask programming', def: 'programming done at the factory. The vendor fabricates a custom mask from the truth table the customer submits. Economical only at large quantities of the same configuration.' },
    { term: 'Fusible link', def: 'the PROM\'s programming element. An intact link is one stored state. A link blown open by a current pulse is the other. It is irreversible — so a wrong pattern means a discarded part.' },
    { term: 'Electrically erasable ROM', def: 'the EAROM/EEPROM class. Erasable and rewritable by electrical signals rather than ultraviolet light — the ladder\'s most flexible rung.' },
  ] },
  { kind: 'table', caption: 'The permanence ladder: the same truth table ships on every rung — only the commitment changes. On every rung, programming is a hardware procedure.', head: ['Rung', 'Programmed by', 'How', 'Can it change?'], rows: [
    ['Mask-programmed ROM', 'the manufacturer, at fabrication', 'a custom mask cuts the paths', 'never — the pattern is silicon'],
    ['PROM', 'the user, once, in the lab', 'current pulses fuse links open', 'never — a broken link is final'],
    ['EPROM', 'the user, reprogrammable', 'ultraviolet light resets the fabric', 'yes — whole chip at a time'],
    ['Electrically erasable', 'the user, in the field', 'electrical signals erase and rewrite', 'yes — no lamp required'],
  ] },
  { kind: 'para', text: 'Notice what does NOT change as you climb. The truth table is identical on every rung. The flagship census and the converter strip would behave byte-for-byte the same on any of them. The rung is an economics decision, not a logic decision. Prototype on the erasable rungs. Then freeze the design, and mask-program it at volume. The function did not change; the permanence of its storage did — the two-costumes refrain, now applied to purchasing.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — programming is a hardware word', text: 'Every rung programs by a physical process. A mask is cut in fabrication. Current pulses fuse links. Ultraviolet radiation discharges storage gates. No instruction stream ever rewrites the fabric. The word "programming" is doing overtime here, and the exam likes to catch readers who assume a ROM is reprogrammed by running code on it. On the irreversible rungs there is no undo button. There is only a bin for discarded parts.' },
  { kind: 'heading', text: 'The PLA: paying only for the product terms you use' },
  { kind: 'para', text: 'The converter section closed with an honest complaint. A ROM decodes every address into its own row. It purchases the complete minterm fabric of chapter 2, whether or not the stored functions share anything. Chapter 3\'s map method taught the economy the ROM ignores — functions worth implementing together usually SHARE product terms. When your functions factor into a handful of shared products, buying the full $2^n$-row decode is paying full price for a discount fabric. The **programmable logic array** — the PLA — cashes that lesson out in silicon.' },
  { kind: 'para', text: 'A PLA is similar to a ROM in concept. But it does not provide full decoding, and it does not generate all the minterms. The fixed decoder is replaced by a **programmable AND plane**. That is a bank of $k$ AND gates. Each one is programmed to generate a single chosen product term of the inputs and their complements. The terms feed a **programmable OR plane**. There, each output\'s OR gate taps whichever terms its function needs. An optional output-inversion stage lets any output be used true or complemented. Like a ROM, a PLA may be mask-programmable or field-programmable. The permanence ladder applies to PLAs exactly as to ROMs.' },
  { kind: 'terms', items: [
    { term: 'Programmable AND plane', def: 'the PLA\'s bank of k AND gates. Each gate is programmed to produce one chosen product term of the inputs and their complements. It replaces the ROM\'s full minterm decoder.' },
    { term: 'Sum term', def: 'a PLA output. It is the OR gate, programmed to tap whichever product terms its function needs. The number of sum terms equals the number of outputs.' },
    { term: 'Program table', def: 'the PLA\'s complete design artifact. One row per product term. Inputs marked 1, 0 or − (no opinion). Outputs marked T (used true) or C (used complemented).' },
  ] },
  { kind: 'figure', caption: 'The flagship PLA fabric: inputs A, B, C and their complements cross four product-term lines in the AND plane. Each × is a programmed link — eight marks building four two-literal terms. The OR plane taps A′B and AB′ for G₁, B′C and BC′ for G₀. The four program-table rows stand beside the fabric.', svg: dld54PlaFabricSvg() },
  { kind: 'para', text: 'Our flagship pair comes straight out of the $8 \\times 4$ ROM\'s census. Take the address bits as the PLA\'s inputs — $A = b_2$, $B = b_1$, $C = b_0$ — and look at the two middle output columns. $G_1 = A′B + AB′$ is true exactly on minterms 2, 3, 4, 5 — the addresses where the top two bits disagree. And $G_0 = B′C + BC′$ is true on minterms 1, 2, 5, 6 — where the bottom two disagree. The pair uses FOUR distinct product terms: $A′B$, $AB′$, $B′C$, $BC′$. All four are shared. $G_1$ taps the first two, and $G_0$ taps the last two. A ROM decodes all eight minterms to carry these two functions. The PLA builds only the four the pair uses.' },
  { kind: 'example', title: 'Illustration 2. The (G1, G0) PLA program-table derivation', steps: [
    'Take $G_1 = A′B + AB′$ and translate each term into input marks. $A′B$ wants $A = 0$, $B = 1$, and no opinion on $C$ — the row $01-$. $AB′$ wants $A = 1$, $B = 0$, with $C$ free — the row $10-$.',
    'So, do the same for $G_0 = B′C + BC′$: $B′C$ gives row $-01$, and $BC′$ gives row $-10$. Four distinct product terms, each a two-literal cut across the 3-bit address.',
    'Now mark the outputs. Neither $G_1$ nor $G_0$ needs its complement, so both columns read T. The T/C choice is $T/T$ — plain AND-OR with no programmed inversion.',
    'Check the sharing: $G_1$ taps rows $01-$ and $10-$; $G_0$ taps $-01$ and $-10$. Two terms per output, four for the pair, none duplicated.',
    'Check the behaviour: the AND-OR simulation of these four rows reproduces $(G_1, G_0)$ at every one of the 8 addresses — the same columns the $8 \\times 4$ ROM stores, earned with four terms instead of a full minterm decode.',
    'Hence the program table is the entire design artifact: four rows — $01-$, $10-$, $-01$, $-10$ — with outputs $T/T$, handed to the vendor or a programmer, never a gate schematic.',
  ], answer: 'Four program rows — 01−, 10−, −01, −10 with outputs T/T — reproduce (G1, G0) on all 8 addresses.' },
  { kind: 'table', caption: 'The flagship program table: inputs marked 1, 0 or −; outputs marked T or C. Both outputs read T — AND-OR, no inversion. Four rows, four terms, every term serving exactly one output of the pair.', head: ['Product term', 'A', 'B', 'C', 'Taps', 'G₁', 'G₀'], rows: [
    ['A′B', '0', '1', '−', 'G₁', 'T', 'T'],
    ['AB′', '1', '0', '−', 'G₁', 'T', 'T'],
    ['B′C', '−', '0', '1', 'G₀', 'T', 'T'],
    ['BC′', '−', '1', '0', 'G₀', 'T', 'T'],
  ] },
  { kind: 'para', text: 'Now the honest case — the one where the flagship flatters and the fabric tells the truth. Take the parity bit $P$ from the same census: $P = \\Sigma m(1, 2, 4, 7)$, the odd-weight addresses. Its map is the checkerboard chapter 4.5\'s census already convicted. Every 1 sits isolated. No two share an edge, so no grouping is possible on any map. In PLA currency the verdict has a price. $P$ needs 4 product terms, and $P′$ the other 4 — a full three-literal term per isolated one, nothing shared with the pair\'s terms. And because $P$ costs exactly what $P′$ costs, choosing the complemented output buys nothing. The T/C verdict is a tie. Sharing, not some general virtue, is what saves fabric.' },
  { kind: 'figure', caption: 'The two parity checkerboards: P puts ones on m1, m2, m4, m7 and P′ on m0, m3, m5, m6. Every one sits isolated on its own map, each demanding its own full three-literal term. Four terms for P, four for P′ — the T/C choice is a tie.', svg: dld54ParityCheckerboardSvg() },
  { kind: 'callout', tone: 'insight', title: 'The discount is a sharing discount', text: 'The flagship\'s economics reduce to one census. $G_1$ and $G_0$ together need only four product terms, because each is a clean two-literal exclusive-OR of adjacent address bits. The parity bit needs four terms all by itself, because its map is a checkerboard. Same inputs, same fabric, wildly different bills. So do not ask "is a PLA better than a ROM?" Ask "how many product terms do these functions share?" The answer, not the device name, decides the purchase. In five-year-old words: it is one batch of cookies doing two jobs. If both friends like the same cookies, one batch feeds both. If one wants only raisin and the other only plain, you bake two batches.' },
  { kind: 'para', text: 'The program-table ritual deserves its own sentence. Inputs marked 1, 0 or −. Outputs marked T or C. A table, not a schematic. The PLA designer never draws the AND-OR network. The table IS the design — exactly as a ROM customer\'s truth table IS that design. And the scale is industrial. The catalogue\'s typical PLA, TTL type 82S100, carries 16 inputs, 48 product terms and 8 outputs. Our three-input pair is a demonstration model against that census. But the currency is identical: 48 terms is the budget on which the sharing discount gets paid.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — PLA questions are census questions', text: 'The paper asks the PLA in three recurring shapes. Shape one: count the product terms — pool them before answering. Shape two: read a program table — row $-01$ means B′C, row $10-$ means AB′. Shape three: decide ROM versus PLA — sharing decides. Two pinned reflexes. The flagship pair needs exactly four terms — rows $01-$, $10-$, $-01$, $-10$, outputs $T/T$, agreement on all 8 addresses. And parity gets no discount, because $P$ and $P′$ each cost four unshared terms. The 82S100 census, 16 × 48 × 8, is the standard size to quote.' },
  { kind: 'heading', text: 'Closing the chapter: the whole cast, priced as packages' },
  { kind: 'para', text: 'Step back and read chapter 5 as a catalogue. Chapter 4 built every function from hand-drawn gate nets. This chapter priced the same behaviours as packages. The 74138 decoder. The 74148 priority encoder. The 74157-class multiplexer. The 7485 comparator. The 74283 adder. The 82S83 BCD adder. And the two programmable fabrics — ROM and PLA — that hold whole truth tables, or whole product-term economies, in one part. Each package is a design procedure performed once at the factory and sold as terminal behaviour. You no longer derive the priority discipline. You buy it.' },
  { kind: 'list', items: [
    'Decode and OR — the decoder generates minterms, and the OR gate collects them: the 5.1 pattern, industrialised in the 74138.',
    'Select and route — the multiplexer steers data by the residual method: the 5.2 pattern in a 74157-class package.',
    'Compare, cascade, correct — the 7485 comparator and the 82S83 BCD adder: the 5.3 patterns as chained parts.',
    'Program the fabric — the ROM holds the whole census, the PLA holds only the shared product terms: this lesson, in 82S100-class parts.',
  ] },
  { kind: 'para', text: 'One block of the arithmetic row remains, and the next lesson takes it: the four-bit adder from the inside. That is the ripple carry chain chapter 4.2 hand-built, now priced for delay — plus the carry look-ahead machinery that computes carries in parallel. After that, the road leaves combinational logic entirely. Chapter 6 adds the clock and the state. This chapter\'s packages become the next-state and output logic inside finite-state machines. Computer organization builds on this shelf directly — an ALU is comparator, adder and look-ahead fabric on one operand bus. And the GATE exam prices this census arithmetic every year.' },
  { kind: 'para', text: 'So we close on the chapter\'s one-sentence moral. Combinational design began as a craft of drawing gates — six steps, K-maps, minimised covers. It ends as a choice among catalogue currencies: decode-and-OR, select-and-route, compare-and-cascade, add-and-correct, and program-the-fabric. The truth table you can purchase was the ROM\'s promise. The PLA is that promise sold at a sharing discount — with the honesty to charge parity full price. Master each package\'s terminal law and the census arithmetic, and the craft of chapters 1 through 4 becomes what it was training you to be: a buyer who knows what the silicon is worth.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'What does a PLA\'s programmable AND plane replace, compared with a ROM?',
      options: [
        'Nothing — the AND plane stores the words while the OR plane supplies the addresses',
        'The output inverters — the AND plane programs T versus C for each output',
        'The ROM\'s fixed decoder: instead of generating all $2^n$ minterms, a bank of k AND gates builds only the product terms the functions actually use',
        'The address lines — a PLA needs no input variables at all',
        'The OR plane, which is why a PLA contains no OR gates',
      ],
      answer: 2,
      explain: 'A PLA does NOT provide full decoding. The AND plane builds k chosen product terms, replacing the ROM\'s $2^n$-row decoder — the flagship pair runs on 4 terms, not 8 rows. Option 0 inverts the roles: the OR plane taps sums; it stores and addresses nothing. Option 1 confuses the planes with the optional T/C stage at the outputs. Option 3 is wrong because PLA inputs ARE variables (82S100 takes 16). Option 4 denies the essential second plane — each output is a sum term.',
    },
    {
      q: 'A design must be programmed once by the user, in the lab, with current pulses fusing selected links. It must never be altered afterwards. Which rung of the permanence ladder fits?',
      options: [
        'Mask-programmed ROM — the factory burns the links for you',
        'EPROM — ultraviolet light resets it for reprogramming',
        'Electrically erasable ROM (EAROM/EEPROM class) — erase and rewrite in the field',
        'Static RAM — rewritten on every clock edge',
        'PROM — shipped with all links intact, programmed once by the user, irreversible afterwards',
      ],
      answer: 4,
      explain: 'The PROM matches every clause: uniform initial state, user programming with current pulses, permanent thereafter — a wrong pattern means a discarded part. Option 0 fails on timing: mask programming happens at fabrication, before the user ever touches the part. Options 1 and 2 fail on the alterability clause — both are defined by erasability, which the question forbids. Option 3 is not on the read-only ladder at all — RAM is not a vehicle for a fixed combinational table.',
    },
    {
      q: 'Look at the flagship program table. Which product term does the input row $-01$ (A free, B = 0, C = 1) describe? And which output taps it?',
      options: [
        '$AB′$, tapped by $G_1$',
        '$B′C$, tapped by $G_0$',
        '$BC′$, tapped by $G_0$',
        '$A′B$, tapped by $G_1$',
        'No term — a − mark means the row is left unprogrammed',
      ],
      answer: 1,
      explain: 'Read the marks literally. B = 0 contributes $B′$. C = 1 contributes $C$. And the − mark means A carries no fixed value. Together they give $B′C$ — one of the two terms $G_0 = B′C + BC′$ taps. Option 0 is row $10-$. Option 2 is row $-10$. Option 3 is row $01-$. And option 4 misreads the ritual — the − mark says the variable is NOT in the product term (no opinion), not that the row is empty.',
    },
    {
      q: 'Why does the parity bit $P$ of the flagship census receive no PLA discount?',
      options: [
        'Because $P$ shares all four of its terms with $G_1$ and $G_0$',
        'Because $P$ needs only one wide product term',
        'Because a PLA cannot implement exclusive-OR functions at all',
        'Because the map of $P$ is a checkerboard: each 1 is isolated, so $P$ costs four unshared terms and $P′$ the other four — nothing to reuse',
        'Because $P′$ costs only two terms, so choosing the C output would halve the bill',
      ],
      answer: 3,
      explain: 'Pinned: $P$ and $P′$ each need 4 unshared product terms, and none can be reused — the checkerboard gives every isolated 1 its own three-literal term. Option 0 contradicts the pinned verdict. Option 1 is impossible where no cover can span two ones. Option 2 is false — $G_1$ and $G_0$ ARE exclusive-OR functions, built term by term. Option 4 miscounts — $P′$ costs four exactly like $P$, hence the tie.',
    },
    {
      q: 'The catalogue PLA, TTL type 82S100, is sized…',
      options: [
        '16 inputs, 48 product terms, 8 outputs',
        '8 inputs, 16 product terms, 4 outputs',
        '48 inputs, 16 product terms, 8 outputs',
        '16 inputs, 8 product terms, 48 outputs',
        '32 inputs, 48 product terms, 16 outputs',
      ],
      answer: 0,
      explain: 'The pinned census is 16 inputs × 48 product terms × 8 outputs, and the roles matter. The 16 inputs and their complements cross the AND plane. The 48 product terms are the programmable budget. The 8 outputs are the sum terms. The other options permute the trio — swapping inputs with terms changes what the fabric can decode; swapping terms with outputs changes how much sharing it can sell.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Read the flagship program table for the term $AB′$. State its input row in the $A$ $B$ $C$ ritual. Name the output that taps it. Then give the full minterm list of $G_1$.',
        solution: [
          'Take the term $AB′$. It fires when $A = 1$ and $B = 0$, with no opinion on $C$. So its program-table row is $10-$, in the inputs 1/0/− ritual.',
          'So, check the tap: $G_1 = A′B + AB′$. The OR plane wires $AB′$ into $G_1$\'s sum term.',
          'Now the coverage: $A′B$ is true on $010$, $011$ (minterms 2, 3), and $AB′$ on $100$, $101$ (minterms 4, 5). Together $G_1 = \\Sigma m(2, 3, 4, 5)$ — exactly the pinned minterm set: the addresses where the top two bits disagree.',
          'Hence: row $10-$, tapped by $G_1$, with $G_1 = \\Sigma m(2, 3, 4, 5)$ — one of four two-literal terms doing the work of a full minterm decode.',
        ],
        answer: 'Row 10−, tapped by G1; G1 = Σm(2,3,4,5).',
        figures: [
          { caption: 'The flagship fabric — each × in the AND plane is one programmed link: eight marks build four two-literal terms, and the OR plane taps two per output.', svg: dld54PlaFabricSvg() },
        ],
      },
      {
        q: 'Arrange the four ROM rungs — mask-programmed, PROM, EPROM, electrically erasable — in order of increasing field flexibility. Then say for each rung whether programming is a hardware or a software procedure.',
        solution: [
          'Take the bottom rung first: the mask-programmed ROM is fixed during fabrication. The user never programs it at all.',
          'So, the PROM comes next. The user programs it once, in the lab, with current pulses — but never alters it again.',
          'Now the EPROM erases under ultraviolet light (whole chip at a time). And the top rung, the electrically erasable class (EAROM/EEPROM), erases and rewrites with electrical signals alone — the most flexible of the four.',
          'Hence the order is mask-programmed → PROM → EPROM → electrically erasable. And on every rung the programming is a HARDWARE procedure — masks, pulses, light — never a software instruction stream.',
        ],
        answer: 'Mask-programmed < PROM < EPROM < electrically erasable; hardware procedure on every rung.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Verify the flagship PLA pair by simulation at addresses $101$ and $011$. Compute $(G_1, G_0)$ from the four program rows. Then compare each result with the word the $8 \\times 4$ ROM stores at that address.',
        solution: [
          'Take the four terms with $A = b_2$, $B = b_1$, $C = b_0$: $G_1 = A′B + AB′$ and $G_0 = B′C + BC′$.',
          'So, at address $101$ ($A=1$, $B=0$, $C=1$): $A′B = 0$, $AB′ = 1$ → $G_1 = 1$; $B′C = 1$, $BC′ = 0$ → $G_0 = 1$. The pair reads $(1, 1)$. And the census word stored at $101$ is $1110$ — middle bits $1$, $1$. Agreement.',
          'Now the second address $011$ ($A=0$, $B=1$, $C=1$): $A′B = 1$ → $G_1 = 1$; $B′C = 0$, $BC′ = 0$ → $G_0 = 0$. And the stored word at $011$ is $0100$ — middle bits $1$, $0$. Agreement again.',
          'Hence the AND-OR fabric reproduces $(G_1, G_0)$ at both witnesses, exactly as the engine pinned: agreement on 8 of 8 addresses, earned with four shared product terms.',
        ],
        answer: 'At 101: (G1, G0) = (1, 1), census word 1110 ✓. At 011: (1, 0), census word 0100 ✓.',
        figures: [
          { caption: 'The ROM census the PLA must match: the two middle columns G1 and G0 are the pair\'s targets — the engine found agreement on all 8 words.', svg: dld54WordCensusGridSvg() },
        ],
      },
      {
        q: 'The converter ROM of the previous section stores the BCD → excess-3 table. Read its stored words at addresses $0100$ and $1001$. Then explain why a PLA purchase would buy nothing for this converter.',
        solution: [
          'Take the strip rule: stored word = digit + 3, with the address carrying the digit\'s BCD pattern.',
          'So, address $0100$ is digit 4, and it stores $0111$ — four plus three is seven. Address $1001$ is digit 9, and it stores $1100$ — nine plus three is twelve, the largest word on the strip, still inside four bits.',
          'Now the PLA question: a PLA pays off when functions share product terms. But these ten words arrive as a flat specification — digit plus three, row after row — with no family of shared terms to pool.',
          'Hence the honest purchase is the ROM: ten useful words of a sixteen-row address space, no sharing to exploit. The PLA\'s discount needs shared product terms, and this table offers none.',
        ],
        answer: '0100 → 0111; 1001 → 1100; a PLA buys nothing here — the ten words share no product terms to pool.',
        figures: [
          { caption: 'The converter strip: ten flat codewords, digit + 3, from 0011 to 1100 — a specification handed down row by row, not a pair of factored equations.', svg: dld54Excess3StripSvg() },
        ],
      },
      {
        q: 'Count the fabric. A ROM realising the flagship pair $(G_1, G_0)$ decodes its full address space. A PLA builds only shared product terms. State the ROM\'s decode size for 3 inputs, the PLA\'s term count for the pair, and all four program rows.',
        solution: [
          'Take the ROM side: 3 address lines decode $2^3 = 8$ minterm rows. The full decode is purchased whether or not the functions share anything.',
          'So, the PLA side: the pair needs exactly four distinct product terms — $A′B$, $AB′$, $B′C$, $BC′$ — sharing all four between the two outputs. The rows are $01-$, $10-$, $-01$, $-10$, and both output columns are marked T.',
          'Now check the behaviour claim: the engine simulated the four-row AND-OR fabric at every address and reproduced $(G_1, G_0)$ on all 8 rows. Four terms doing the work the ROM spreads over a full decode.',
          'Hence the ledger: 8 decoded minterm rows versus 4 shared product terms — the sharing discount the PLA exists to sell, paid in the product-term currency chapter 3\'s maps taught you to count.',
        ],
        answer: 'ROM: 2³ = 8 decoded rows. PLA: 4 shared terms, rows 01− / 10− / −01 / −10, outputs T/T; agreement on 8/8 addresses.',
        figures: [
          { caption: 'The four-row fabric beside its four program rows: the AND plane\'s eight programmed links against the ROM\'s eight decoded minterm rows.', svg: dld54PlaFabricSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Use the map alone. Show that $P$ needs exactly four product terms, and $P′$ exactly four too. Then conclude the T/C verdict for the parity output.',
        solution: [
          'Take the map of $P$ over $A$, $B$, $C$: the ones sit on minterms $1$, $2$, $4$, $7$ — the patterns $001$, $010$, $100$, $111$. So $P = \\Sigma m(1, 2, 4, 7)$.',
          'So, test every pair of ones: each pair differs in two variables ($001$ vs $010$, $001$ vs $100$, $001$ vs $111$, and the rest). No two ones share a map edge, wrapped or not.',
          'Now the grouping verdict: with no adjacency there are no pairs, quads or octets. Each one needs its own full three-literal product term — four terms in all. And $P′ = \\Sigma m(0, 3, 5, 6)$ is the mirror checkerboard, costing four terms exactly the same way, none shared with the pair\'s terms.',
          'Hence the T/C verdict is a tie. Choosing the complemented output $P′$ buys no saving, because $P$ and $P′$ each cost four unshared product terms. The checkerboard that no map can group is the PLA\'s no-discount customer.',
        ],
        answer: 'P: 4 terms (each one isolated). P′: 4 terms (the mirror checkerboard). T/C choice: a tie.',
        figures: [
          { caption: 'The two checkerboards: every 1 in P and in P′ sits alone on its map — four terms each, and the complemented output saves nothing.', svg: dld54ParityCheckerboardSvg() },
        ],
      },
      {
        q: 'Two purchases can hold the flagship census $(G_2, G_1, G_0, P)$: the $8 \\times 4$ ROM, or a PLA. Compare what each fabric pays for the pair $(G_1, G_0)$ alone. Then say where the parity bit $P$ falls in each purchase.',
        solution: [
          'Take the ROM purchase: 8 words of 4 bits — 32 stored cells selected by 3 address lines. The pair\'s columns ride inside words that also carry $G_2$ and $P$.',
          'So, the ROM\'s price for the pair is the whole fabric: full 8-row decode, two columns out of stored words, sharing or not.',
          'Now the PLA purchase: four shared product terms with program rows $01-$, $10-$, $-01$, $-10$ reproduce $(G_1, G_0)$ on all 8 addresses — the pair bought at the sharing discount. And $P$ falls differently too: one more stored column in the ROM, but four unshared product terms in the PLA, with $P′$ costing four more still.',
          'Hence the catalogue rule: the ROM wins when the word is wide and irregular — pay 32 cells and decode everything. The PLA wins when functions share product terms — pay four terms for the pair. The 82S100 census of 16 inputs, 48 terms and 8 outputs shows how far that discount scales.',
        ],
        answer: 'ROM: 32 cells, full decode, P is one more column. PLA: 4 shared terms for the pair; P adds 4 unshared terms — no discount.',
        figures: [
          { caption: 'The 32-cell fabric: eight words of four bits, selected by three address lines — the ROM price for holding the whole census, pair and parity included.', svg: dld54WordCensusGridSvg() },
        ],
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson54: Lesson = {
  id: 'dld-rom-pla-logic-as-memory',
  number: '5.4',
  title: 'ROM and PLA: Logic as Memory',
  concepts: ['stop wiring gates: program the wires', 'logic as memory — the two honest readings of one fabric', 'ROM anatomy: decoder, word grid, OR plane', 'the sizing trio: words, width, bits', 'the flagship 8x4 ROM: binary to Gray + odd parity, the eight-word census', 'the converter ROM: BCD to excess-3 as ten words', 'the permanence ladder: mask, PROM, EPROM, electrically erasable', 'the PLA: shared product terms and the program-table ritual', 'the honest XOR case: no discount for the checkerboard'],
  objectives: ['read a ROM two honest ways — as a truth-table engine and as a storage unit', 'run the sizing arithmetic in both directions (words/width/bits)', 'walk the flagship 8x4 census word by word and verify gates vs memory agree 8/8', 'retell the 4.4 converter as a ten-word ROM, and compare what each approach asks of you', 'derive the (G1, G0) PLA pair, its four shared product terms and its program table', 'state the permanence ladder, and say why programming is always a hardware procedure'],
  prerequisites: ['dld-decoders-encoders', 'dld-code-converters-multilevel', 'dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks54a, ...blocks54b, ...blocks54c],
}
