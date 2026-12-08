import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.3 — PART b (the middle third: 'The memory array',
// 'Read and write cycles', 'The expansion flagship').
// Builders assigned to this part: dld73ReadwriteSvg (the read/write cycle
// timing chart) and dld73ExpansionSvg (the 8-chip 16K×8 floorplan).
// ---------------------------------------------------------------------------

/**
 * The read/write cycle timing chart — the 50 ns cell witness drawn twice.
 * READ: address setup 20 ns, then the 30 ns select + read pulse; the output
 * gate is closed (0) until the select rises, the addressed word is valid
 * during the pulse, and the cell band never moves (non-destructive read).
 * WRITE: data-in stable through setup and pulse; the old word dies at the
 * pulse edge (the red dot) — the destructive write.
 */
export function dld73ReadwriteSvg(): string {
  return `<svg viewBox="0 0 780 550" role="img" aria-label="Timing chart of the two 50 ns memory cycles: 20 ns of address setup followed by a 30 ns pulse. The read cycle returns the addressed word without touching the stored bit; the write cycle replaces the stored word at the pulse edge." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="140" y="44" font-size="13.5" font-weight="600" fill="#1e293b">READ CYCLE — the non-destructive read</text>
  <rect x="140" y="56" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="56" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + read pulse — 30 ns</text>
  <path d="M118 112 H140 V92 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="106" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 162 H380 V142 H740 V162 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="154" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="142" r="3" fill="#2563eb"/>
  <path d="M118 192 H380" fill="none" stroke="#1e293b" stroke-width="2"/>
  <path d="M740 192 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <rect x="380" y="172" width="360" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="560" y="186" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the addressed word — valid</text>
  <text x="259" y="185" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">0 — gate closed</text>
  <text x="132" y="184" text-anchor="end" font-size="12" fill="#1e293b">Data out</text>
  <rect x="140" y="210" width="616" height="20" fill="#059669" fill-opacity="0.10"/>
  <text x="448" y="224" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the stored word — the latch keeps its bit</text>
  <text x="132" y="224" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <path d="M118 246 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 246 V252 M380 246 V252 M740 246 V252" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="266" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="266" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="266" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
  <text x="140" y="306" font-size="13.5" font-weight="600" fill="#1e293b">WRITE CYCLE — the destructive write</text>
  <rect x="140" y="318" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="318" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + write pulse — 30 ns</text>
  <path d="M118 376 H140 V356 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="370" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 426 H380 V406 H740 V426 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="418" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="406" r="3" fill="#2563eb"/>
  <rect x="140" y="436" width="600" height="20" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-opacity="0.45" stroke-width="1"/>
  <text x="440" y="450" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — stable through setup and pulse</text>
  <text x="132" y="450" text-anchor="end" font-size="12" fill="#1e293b">Data in</text>
  <rect x="140" y="466" width="240" height="20" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-opacity="0.45" stroke-width="1"/>
  <rect x="380" y="466" width="376" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="260" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">old word</text>
  <text x="568" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — old destroyed</text>
  <text x="132" y="480" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <circle cx="380" cy="476" r="3.5" fill="#dc2626"/>
  <path d="M118 506 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 506 V512 M380 506 V512 M740 506 V512" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="526" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="526" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="526" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
</svg>`
}

/**
 * The expansion ladder — the 8-chip 16K×8 floorplan. Four banks (rows) of two
 * 4K×4 chips; the 2-to-4 decoder on the high pair A13 A12 drives the chip
 * selects CS0–CS3; the 12 chip-internal bits A11…A0 run common to all eight
 * chips; each bank pairs its two chips into one 8-bit data path.
 */
export function dld73ExpansionSvg(): string {
  const railX = 716
  let banks = ''
  for (let i = 0; i < 4; i++) {
    const y0 = 118 + i * 88
    const mid = y0 + 35
    banks += `
  <rect x="180" y="${y0}" width="510" height="70" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="184" y="${y0 - 6}" font-size="11" fill="#64748b">bank ${i} — CS${i}</text>
  <rect x="192" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <rect x="444" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="309" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="309" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D7–D4</text>
  <text x="561" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="561" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D3–D0</text>
  <path d="M160 ${mid} H172" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="170,${mid - 4} 170,${mid + 4} 180,${mid}" fill="#7c3aed"/>
  <text x="150" y="${mid + 16}" text-anchor="end" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">CS${i}</text>
  <path d="M${railX} ${mid} H699" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="698,${mid - 4} 698,${mid + 4} 690,${mid}" fill="#2563eb"/>
  <circle cx="${railX}" cy="${mid}" r="2.5" fill="#2563eb"/>`
  }
  return `<svg viewBox="0 0 780 500" role="img" aria-label="Floorplan of the 16K by 8 memory built from eight 4K by 4 chips: a 2-to-4 decoder on the two high address bits drives four chip selects, one per bank of two chips, while the twelve low address bits run common to all chips." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="22" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">The 16K×8 floorplan — eight 4K×4 chips under the 14 = 12 + 2 address split</text>
  <rect x="190" y="38" width="130" height="32" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1"/>
  <rect x="320" y="38" width="380" height="32" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="255" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A13 A12</text>
  <text x="510" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <text x="262" y="92" font-size="12" fill="#7c3aed">row select</text>
  <text x="505" y="90" text-anchor="middle" font-size="12" fill="#2563eb">chip-internal — common to all 8 chips</text>
  <path d="M255 70 V96 H100 V124" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
  <polygon points="95,122 105,122 100,130" fill="#7c3aed"/>
  <path d="M680 70 V84 H716" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <path d="M716 84 V417" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="772" y="270" text-anchor="end" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <rect x="40" y="130" width="120" height="308" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="100" y="300" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">2-to-4</text>
  <text x="100" y="318" text-anchor="middle" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">decoder</text>${banks}
  <text x="390" y="470" text-anchor="middle" font-size="12" fill="#1e293b">each bank pairs two 4K×4 chips into one 8-bit data path — D7–D4 + D3–D0</text>
  <text x="390" y="488" text-anchor="middle" font-size="12" fill="#059669">both ledgers agree: 8 × (4,096 × 4) = 16,384 × 8 = 131,072 bits</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 7.3.
// ---------------------------------------------------------------------------

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'The memory array: the word-count law' },

  { kind: 'para', text: 'A single binary cell — the latch-and-select machine of the previous section — stores exactly one bit, and no machine wants exactly one bit. The memory array is the answer to that mismatch, and it stacks three ideas. First, cells are grouped into words: $n$ cells sharing one select line, so that one selection moves $n$ bits at once — the word is the unit of transfer, exactly as the interface census at the start of this lesson fixed it. Second, the words are stacked into rows, $2^k$ of them, each row wired to one output of a decoder. Third, the $k$ address bits held in the memory address register are decoded into exactly one raised word-select line — the address names a row, and the row opens its cells. Seen from above, the array is a grid: word-select lines running in one direction, bit lines crossing them in the other, and one binary cell at every crossing.' },

  { kind: 'para', text: 'The first law of the array is the address law: $k$ address bits select $2^k$ words. The law is exact and unforgiving — ten address bits give $2^{10} = 1{,}024$ words, and never one word more — and it is the reason memory sizes march in powers of two. The census below is worth internalizing, because both the expansion flagship later in this lesson and the examination room trade on it constantly. Notice the rhythm of the columns: multiplying the word count by four adds exactly two address bits, since $2^{k+2} = 4 \\cdot 2^k$, which is why the pinned quartet 10, 12, 14, 16 walks 1K, 4K, 16K, 64K in even steps. A memory whose word count is not a power of two must still buy the whole power of two above it, and the spare addresses sit unused or demand extra decoding.' },

  { kind: 'table', caption: 'The address law census: $k$ address bits select $2^k$ words',
    head: ['Address bits $k$', 'Words $2^k$', 'The common name'],
    rows: [
      ['10', '1,024', 'the 1K memory'],
      ['12', '4,096', 'the 4K memory'],
      ['14', '16,384', 'the 16K memory'],
      ['16', '65,536', 'the 64K memory'],
    ] },

  { kind: 'formula', name: 'The memory address law', latex: '2^k \\;\\text{words from}\\; k\\;\\text{address bits}', note: 'The census quartet: 10 bits give 1,024 words (1K), 12 give 4,096 (4K), 14 give 16,384 (16K), 16 give 65,536 (64K).' },

  { kind: 'para', text: 'The second law prices the decoding. A $k$-to-$2^k$ decoder is $2^k$ AND gates of $k$ inputs each, so it costs $2^k \\cdot k$ gate-input literals — the same literal accounting we ran on the decoders of ch.5. A 2-to-4 decoder costs 8 literals, a 3-to-8 costs 24, and a 4-to-16 costs 64. Each word therefore costs $k$ literals of decoding, and $k$ creeps upward as the array grows: doubling the word count more than doubles the decoding bill. That is the quiet trade inside every large memory — the cells are cheap, regular and repeat row after row, while the decoder is the one block whose cost grows faster than the storage it serves. Our flagship keeps the bill small enough to see in full: one 2-to-4 decoder, 8 literals, feeding four word-select lines.' },

  { kind: 'para', text: 'Here is the whole machine of this lesson compressed into one small flagship: a 4×3 RAM, four words of three bits each. Two address bits enter an internal 2-to-4 decoder — 8 literals, by the law just stated — and four word-select lines leave it, one per word. Three bit-line pairs cross all four select lines, one pair per bit position of the word, and at each of the $4 \\times 3 = 12$ crossings sits one binary cell from the previous section. To write a word: present the address in the memory address register, present the three input bits on the bit lines, and pulse — the decoder raises exactly one select, and only that row of cells opens its gates. To read: present the address and open the read gates instead. The walk below writes four words and then proves, by reading them back in a deliberately scrambled order, that not one bit was lost.' },

  { kind: 'example', title: 'Illustration 1. The 4×3 write-then-read walk, address by address',
    steps: [
      'Take the fresh array: four words at addresses 00, 01, 10 and 11, each three cells wide — twelve cells, one 2-to-4 decoder, four word-select lines, three bit-line pairs, every cell cleared.',
      'So write the first word: hold the MAR at 00, present the input word 101 on the three bit lines, and pulse. The decoder raises word-select 0, and the three cells of address 00 latch 1, 0, 1.',
      'Now repeat for the rest: address 01 receives 011, address 10 receives 110, and address 11 receives 100. Each write pulse touches exactly one row; the other three rows sit at $S = 0$ and hold, by the cell census.',
      'Check the store by reading in a permuted order — 11 first, then 01, then 00, then 10. The array returns 100, then 011, then 101, then 110: every address still holds exactly what was written into it.',
      'Hence the moral: the read order is arbitrary and nothing is lost. A shift register — the 7.1 machines — is sequence-addressed, and reading is wired to a direction; an array is place-addressed, and any address may be visited in any order, any number of times.',
    ],
    answer: 'Addresses 00, 01, 10, 11 hold 101, 011, 110, 100; the permuted read-back order 11, 01, 00, 10 returns 100, 011, 101, 110.' },

  { kind: 'heading', text: 'Read and write cycles' },

  { kind: 'para', text: 'An array knows where; a cycle says when. A memory access is not an instant but a small scheduled event, and the schedule has one iron rule: the address must be stable before the pulse. The decoder is real gates with real delays — the settling honesty we have carried since ch.5 — and if the pulse arrives while the decoder is still deciding, the cycle can act on a half-selected array, or on the wrong row outright. Our pinned cell witness prices the discipline: a 50 ns memory cycle divides as 20 ns of address setup followed by a 30 ns pulse. During the 20 ns, the address register holds still and the $k$ decoder gates settle onto one raised select line; during the 30 ns pulse, the selected cell does its work — and nothing else in the array moves. The figure below draws the same 50 ns twice, once for each kind of cycle.' },

  { kind: 'para', text: 'Walk the read cycle trace by trace. The new address is applied at $t = 0$ and held; the select rises only after the setup has done its work; and the output behaves exactly as the 8-row cell census promised. While $S = 0$, the output gate is closed and the data line reads 0 — the flat stretch in the trace. From the moment the select rises, the gate passes $Q$, and the addressed word is valid on the output for the rest of the cycle. Then the quiet miracle of the static cell: nothing happened to the bit. The read revealed the stored word the way light reveals a printed page — the ink is still on the paper afterward. The latch keeps its bit through any number of read cycles, which is precisely what non-destructive means, and it is why the 4×3 walk could visit its four words in an arbitrary order without wearing any of them out.' },

  { kind: 'para', text: 'The write cycle changes the gate and reverses the consequence. Again the address is set up and the select rises, but now the write gate is the one that opens, and the input word — which must have been stable on the bit lines through the whole setup, exactly as the data-in trace shows — is driven into the selected cells. The census row says it plainly: $S = 1$ writes $I$ into the latch. The consequence is the opposite of the read: the write is destructive. The old word is not saved, not parked, not copied anywhere — the pulse simply overwrites it, and what was stored there before is gone for good. A machine that still needs the old value must read first and write second, or park the old word in a spare register — the parallel-load move of 7.1 — before overwriting it.' },

  { kind: 'figure', caption: 'The 50 ns memory cycle drawn twice — 20 ns of address setup while the decoder settles onto one select line, then the 30 ns pulse. Read cycle: the output gate is closed (0) until the select rises, then the addressed word is valid, and the cell band never moves — a non-destructive read. Write cycle: the data-in word must be stable through setup and pulse, and the old word dies at the pulse edge (the red dot) — a destructive write.', svg: dld73ReadwriteSvg() },

  { kind: 'callout', tone: 'insight', title: 'The static-cell discipline: no refresh at this level', text: 'The cell of this chapter is an SR latch — the 6.1 machine — and a latch holds its bit for as long as power is applied: nothing leaks, nothing decays, so nothing needs a refresh cycle. That is the static-cell discipline, and it lets the logic designer treat memory as a box that keeps its words unattended. The dynamic cell — one transistor guarding a tiny capacitor — is leaner per bit but leaks its charge, and a DRAM system must periodically read and rewrite every row just to keep it alive. That refresh machinery is a system-level concern, not a logic-level one: in this chapter the cell is static, the read is non-destructive, and the 50 ns cycle above is the entire story of keeping a word.' },

  { kind: 'para', text: 'It is worth naming which register does what during these 50 ns, because the cycle is where the interface census earns its keep. The memory address register drives the address lines for the entire cycle — that is what setup means: the address register is not touched until the cycle closes. The memory buffer register plays the opposite role on the two cycles: on a read, the addressed word lands in the buffer when the output gate opens; on a write, the buffer is where the outgoing word waits while the setup runs. The read/write control line decides which gate the pulse will open. Nothing else in the interface moves: one address, one data word, one control bit, one pulse — the smallest complete transaction a machine can make, and the one every later chapter quietly assumes.' },

  { kind: 'heading', text: 'The expansion flagship: 16K×8 from 4K×4' },

  { kind: 'para', text: 'Memories are bought, not wished: a catalog sells 4K×4 chips, and the task asks for a 16K×8 memory — four times the words and twice the width. The gap falls into two independent directions, and learning to see them separately is the entire skill. The word size — the bit direction — is widened by pairing: two chips share one address and one select and sit side by side on the data path, one serving the high data bits D7–D4 and the other the low bits D3–D0, each contributing its 4 bits to every accessed word. The word count — the address direction — is deepened by banking: several groups of chips, each holding one slice of the address space, with the high address bits choosing which group answers. The two directions compose freely, which is why the same examination problem returns year after year wearing different numbers.' },

  { kind: 'para', text: 'Now the arithmetic, straight down the two directions. Along the word-count direction: $16{,}384$ target words over $4{,}096$ words per chip gives 4 banks. Along the bit direction: 8 target bits over 4 bits per chip gives 2 chips per bank. The chip count is the product, $4 \\times 2 = 8$ chips. The address must then be split, and the census already dictates how: a 16K memory needs $k = 14$ address bits, each 4K chip consumes 12 of them internally, and $14 - 12 = 2$ bits — the high pair $A_{13}A_{12}$ — are left over. Two leftover bits are exactly what a 2-to-4 decoder wants: its four outputs become the four chip selects CS0 through CS3, one per bank, while the 12 chip-internal bits $A_{11} \\ldots A_0$ run common to all eight chips. An address whose high pair reads $A_{13}A_{12} = 10$ therefore says: bank 2 answers, and every other bank holds its silence.' },

  { kind: 'formula', name: 'The expansion chip law', latex: '\\text{chips} = \\dfrac{\\text{target words}}{\\text{chip words}} \\times \\dfrac{\\text{target bits}}{\\text{chip bits}}', note: 'The pinned instance: 16K×8 from 4K×4 gives 4 × 2 = 8 chips, under the 14 = 12 + 2 address split.' },

  { kind: 'example', title: 'Illustration 2. The 16K×8 expansion computed on both ledgers',
    steps: [
      'Take the target from the census: a 16K×8 memory means $2^{14} = 16{,}384$ words of 8 bits, so the machine carries 14 address bits.',
      'So count the chips along both directions: word count $16{,}384 / 4{,}096 = 4$ banks; word size $8 / 4 = 2$ chips per bank; the product $4 \\times 2 = 8$ chips of 4K×4.',
      'Now split the address: each chip needs 12 bits internally, and $14 - 12 = 2$, so the high pair $A_{13}A_{12}$ drives a 2-to-4 decoder whose outputs are the chip selects CS0–CS3.',
      'Check the demand side of the bit ledger: $16{,}384 \\times 8 = 131{,}072$ bits wanted.',
      'Check the supply side: $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits supplied. Hence both ledgers agree to the bit, and the expansion is exact.',
    ],
    answer: 'Eight 4K×4 chips under a 14 = 12 + 2 address split deliver 16,384 × 8 = 131,072 bits — the same total on both ledgers.' },

  { kind: 'table', caption: 'The expansion ledger — the demand and the supply agree',
    head: ['Ledger', 'The arithmetic', 'Bits'],
    rows: [
      ['the demand — the memory wanted', '16,384 × 8', '131,072'],
      ['the supply — the chips used', '8 × (4,096 × 4)', '131,072'],
    ] },

  { kind: 'figure', caption: 'The 16K×8 floorplan: eight 4K×4 chips as four banks of two. The 14-bit address splits as 12 chip-internal bits (the common bus feeding every chip) plus the high pair A13 A12, which the 2-to-4 decoder turns into the chip selects CS0–CS3. Each bank pairs its two chips into one 8-bit data path — D7–D4 and D3–D0 — and both bit ledgers total 131,072.', svg: dld73ExpansionSvg() },

  { kind: 'callout', tone: 'exam', title: 'The expansion arithmetic is a repeat mark', text: 'The GATE Digital Logic section returns to memory expansion with fresh numbers and the identical skeleton. The pattern in three lines: chips = (target words ÷ chip words) × (target bits ÷ chip bits); the address split = total address bits − chip-internal bits, with the leftover high bits driving the bank decoder; and close by checking the bit ledger on both sides — wanted bits must equal supplied bits. Our pinned instance: 8 chips, the split $14 = 12 + 2$, and 131,072 bits on both ledgers. Learn the skeleton once, and every dressing of it falls.' },

  { kind: 'para', text: 'The honest cost of the expansion is not in the chip count — eight is eight — but in the wiring the count hides. The first cost is the extra decoder: the 2-to-4 gate on the high pair, 8 literals by the law of this section, plus four select lines that a one-chip memory would never have needed. The second cost is the common-data-path discipline. The data pins of every bank tie to the same 8-bit path, so at most one bank may drive it at a time — and the discipline is enforced by the select itself, because the $S = 0$ row of the cell census closes the output gate of every unselected chip. In real parts this silence is the work of tri-state output buffers, a third output state that is neither 0 nor 1 but mute; two chips driving one line at once is the classic failure of careless expansion. The third cost is fan-out: one address register now drives twelve address pins on each of eight chips, and the loads add up. None of this changes the arithmetic; all of it changes the carefulness.' },

  { kind: 'para', text: 'What the expansion flagship finally shows is that the memory unit scales without changing its nature. The banked 16K×8 machine still presents the same face the interface census drew at the top of this lesson: an address in the register, a word across the buffer, a read/write control, and a disciplined pulse. Deepen the address and the register grows a bit; widen the word and the data path grows a lane; the transaction itself never changes. That stable shape is why everything downstream — the register-transfer language of 7.4, the caches and hierarchies of computer organization — is free to treat memory as one honest box: give it an address, wait the right number of nanoseconds, and one word moves.' },
]
