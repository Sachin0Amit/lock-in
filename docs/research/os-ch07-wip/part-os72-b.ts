import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part B (middle third).
// Body Figure 2: THE FAT CHAIN (pins §B) — the linked method's pointers
// pulled out of the data blocks into one table: directory start = 20;
// FAT[20]=21, FAT[21]=22, FAT[22]=25, FAT[25]=30, FAT[30]=end-of-file;
// 0-valued entries are the free map.
// Body Figure 3: THE FREE-MAP LEDGER (pins §B) — the 16-block volume,
// 9 free blocks in runs 0–3, 7–8, 11–13; the 3-block file first-fits at
// 0,1,2 (the engine's best-fit alternative: 11,12,13); the 4-block file
// fits at 0–3; the 5-block file is refused (longest run 4).
// =====================================================================

// Figure 2 — the FAT echo: the chain pulled into one cached table.
function os72FatChainSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const arc = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number): string => {
    const dx = x2 - cx
    const dy = y2 - cy
    const len = Math.hypot(dx, dy)
    return `<path d="M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}" fill="none" stroke="#ea580c" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, '#ea580c')}`
  }
  const row = (y: number, block: string, value: string, hot: boolean): string =>
    `<text x="258" y="${y}" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="600">${block}</text><text x="336" y="${y}" text-anchor="middle" fill="${hot ? '#ea580c' : '#166534'}" font-size="12.5" font-weight="700">${value}</text>`
  const chip = (y: number, label: string, hot: boolean): string =>
    `<rect x="520" y="${y}" width="210" height="28" rx="5" fill="#fef3c7" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="625" y="${y + 18}" text-anchor="middle" fill="#166534" font-size="11"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const hop = (y1: number, y2: number, hot: boolean): string => {
    const x1 = 456
    const x2 = 514
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (dx / len) * 6}" y2="${y2 - (dy / len) * 6}" stroke="${hot ? '#ea580c' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(x2, y2, dx / len, dy / len, hot ? '#ea580c' : '#d97706')}`
  }
  return `<svg viewBox="0 0 780 438" role="img" aria-label="The FAT echo on our file. The directory holds start equals 20. The file-allocation table, one entry per block indexed by block number, carries the chain: entry 20 says 21, entry 21 says 22, entry 22 says 25, entry 25 says 30, and entry 30 holds the end-of-file mark. The data blocks carry pure payload, with no pointers inside them. Random access to file block 3 walks the cached table — 20, 21, 22, 25 — and then reads block 25 once. Zero-valued entries mark free blocks, so the table doubles as the free map." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the FAT echo — the chain pulled out of the blocks into one table</text>
<rect x="24" y="44" width="152" height="80" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="100" y="66" text-anchor="middle" fill="#0d9488" font-size="10.5">directory</text>
<text x="100" y="84" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">ledger.dat</text>
<text x="100" y="108" text-anchor="middle" fill="#ea580c" font-size="13" font-weight="700">start = 20</text>
<line x1="180" y1="84" x2="210" y2="84" stroke="#d97706" stroke-width="2"/>
${head(214, 84, 1, 0, '#d97706')}
<text x="197" y="76" text-anchor="middle" fill="#d97706" font-size="10">start</text>
<rect x="220" y="44" width="232" height="284" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="336" y="64" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the FAT — one entry per block</text>
<text x="258" y="82" text-anchor="middle" fill="#0d9488" font-size="10">block</text>
<text x="336" y="82" text-anchor="middle" fill="#0d9488" font-size="10">entry · next block</text>
<line x1="232" y1="88" x2="440" y2="88" stroke="#fcd34d" stroke-width="1"/>
${row(106, '20', '→ 21', false)}
${row(128, '21', '→ 22', false)}
${row(150, '22', '→ 25', true)}
<text x="297" y="168" text-anchor="middle" fill="#5eead4" font-size="11">· · ·</text>
${row(188, '25', '→ 30', false)}
${row(210, '30', '→ –1 · end of file', true)}
<text x="297" y="228" text-anchor="middle" fill="#5eead4" font-size="11">· · ·</text>
${arc(390, 102, 432, 113, 390, 124)}
${arc(390, 124, 432, 135, 390, 146)}
${arc(390, 146, 448, 163, 390, 184)}
${arc(390, 184, 432, 195, 390, 206)}
<line x1="236" y1="246" x2="436" y2="246" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="266" text-anchor="middle" fill="#166534" font-size="10.5">entry = the block that FOLLOWS in the chain</text>
<text x="336" y="284" text-anchor="middle" fill="#0f766e" font-size="10.5">0 marks a free block · –1 marks end of file</text>
<text x="336" y="308" text-anchor="middle" fill="#166534" font-size="10.5">one entry for EVERY block of the volume —</text>
<text x="336" y="324" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700">so the 0-valued entries ARE the free map</text>
${chip(84, 'block 20 — pure payload', false)}
${chip(106, 'block 21 — pure payload', false)}
${chip(128, 'block 22 — pure payload', false)}
${chip(166, 'block 25 — pure payload', true)}
${chip(188, 'block 30 — pure payload', false)}
${hop(102, 98, false)}
${hop(124, 120, false)}
${hop(146, 142, true)}
${hop(184, 180, false)}
${hop(206, 202, false)}
<text x="625" y="246" text-anchor="middle" fill="#0f766e" font-size="10.5">pure payload — the pointers</text>
<text x="625" y="262" text-anchor="middle" fill="#0f766e" font-size="10.5">moved out of the blocks</text>
<rect x="16" y="346" width="748" height="76" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="390" y="370" text-anchor="middle" fill="#166534" font-size="11.5">random access to file block 3: start 20 — the table says 21, 21 says 22, 22 says 25 — three lookups in the CACHED table, then ONE disk read: block 25</text>
<text x="390" y="396" text-anchor="middle" fill="#ea580c" font-size="11.5" font-weight="600">the chain did not die — it moved into memory · and the 0-valued entries ARE the free map: one table runs the whole volume</text>
</svg>`
}

// Figure 3 — the free-map ledger: the 16-bit bitmap walked, and the refusal.
function os72FreeMapLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const free = (k: number) => k <= 3 || k === 7 || k === 8 || (k >= 11 && k <= 13)
  let strip = ''
  for (let k = 0; k < 16; k++) {
    const x = 22 + 44 * k
    strip += free(k)
      ? `<rect x="${x}" y="48" width="44" height="48" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#65a30d" font-size="11" font-weight="700">1</text>`
      : `<rect x="${x}" y="48" width="44" height="48" fill="#ffedd5" stroke="#ea580c" stroke-width="1"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#0d9488" font-size="11.5">${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#ea580c" font-size="11">0</text>`
  }
  const brace = (x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="106" x2="${x2}" y2="106" stroke="#16a34a" stroke-width="1.5"/><line x1="${x1}" y1="102" x2="${x1}" y2="106" stroke="#16a34a" stroke-width="1.5"/><line x1="${x2}" y1="102" x2="${x2}" y2="106" stroke="#16a34a" stroke-width="1.5"/><text x="${cx}" y="121" text-anchor="middle" fill="#166534" font-size="11" font-weight="600">${label}</text>`
  const mini = (y: number, placed: number[], refusedRun: boolean): string => {
    let s = ''
    for (let k = 0; k < 16; k++) {
      const x = 210 + 29 * k
      if (placed.includes(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="#ea580c"/>`
      } else if (refusedRun && k <= 3) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#dc2626" stroke-width="1.8"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#dc2626" font-size="9.5">1</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#16a34a" stroke-width="1.2"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#166534" font-size="9.5">1</text>`
      } else {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#fcd34d" stroke-width="1"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#d97706" font-size="9.5">0</text>`
      }
    }
    return s
  }
  return `<svg viewBox="0 0 780 414" role="img" aria-label="The free-map ledger: a 16-block volume with free blocks 0 through 3, 7, 8, and 11 through 13 — nine free blocks in runs of 4, 2 and 3; blocks 4, 5, 6, 9, 10, 14 and 15 in use; the bit vector reads 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0. A 3-block file first-fits at blocks 0, 1 and 2, with best fit preferring the exact run 11, 12, 13. A 4-block file fits at 0 through 3, the only run that long. A 5-block file is refused: the longest run is 4, though 9 of 16 blocks are free." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the free-map ledger — a 16-block volume, 9 blocks free in three runs</text>
${strip}
${brace(22, 198, 'run 0–3 · 4 free', 110)}
${brace(330, 418, 'run 7–8 · 2 free', 374)}
${brace(506, 638, 'run 11–13 · 3 free', 572)}
<text x="390" y="143" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="600">the vector, read from block 0: 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0 — 9 of 16 blocks free (56 percent)</text>
<rect x="16" y="158" width="748" height="56" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="28" y="180" fill="#166534" font-size="11.5" font-weight="700">a 3-block file</text>
<text x="28" y="196" fill="#0d9488" font-size="10.5">first fit</text>
${mini(168, [0, 1, 2], false)}
<text x="684" y="186" fill="#ea580c" font-size="12" font-weight="700">→ 0, 1, 2</text>
<text x="210" y="205" fill="#d97706" font-size="10">best fit would take the exact run — 11, 12, 13 — no fragment left behind</text>
<rect x="16" y="222" width="748" height="56" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="28" y="244" fill="#166534" font-size="11.5" font-weight="700">a 4-block file</text>
<text x="28" y="260" fill="#0d9488" font-size="10.5">first fit — the only 4-run</text>
${mini(232, [0, 1, 2, 3], false)}
<text x="684" y="250" fill="#ea580c" font-size="12" font-weight="700">→ 0 – 3</text>
<text x="210" y="269" fill="#d97706" font-size="10">run 0–3 is the only run of length at least 4 — no choice to make</text>
<rect x="16" y="286" width="748" height="64" rx="6" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>
<text x="28" y="308" fill="#166534" font-size="11.5" font-weight="700">a 5-block file</text>
<text x="28" y="324" fill="#0d9488" font-size="10.5">first fit, best fit — every fit</text>
${mini(298, [], true)}
<text x="684" y="316" fill="#dc2626" font-size="12.5" font-weight="700">REFUSED</text>
<text x="210" y="338" fill="#dc2626" font-size="10.5" font-weight="600">the longest run is 4 — no run reaches 5 — though 9 of 16 blocks (56 percent) are free</text>
<rect x="16" y="358" width="748" height="40" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>
<text x="390" y="383" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">6.1's witness, one level up: the blocks are there — 9 free — the contiguity is not: a 5-block request dies against runs of 4, 2 and 3</text>
</svg>`
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The FAT Echo: One Table for Every Chain' },
  {
    kind: 'para',
    text: `Linked allocation's two complaints — the walk on the disk, the pointer in the payload — have one shared root: the map is distributed, scattered across the very blocks it describes. The file-allocation table, FAT for short, is linked allocation with that root pulled out. A section at the start of the volume is set aside for one big table with one entry per block, indexed by block number; the next-pointers move out of the data blocks and into the table; the data blocks revert to pure payload. The directory entry changes only in kind, not in spirit: where linked allocation stored a pointer to the first block, the FAT world stores the first block's NUMBER, and the chase now runs through the table.`,
  },
  {
    kind: 'para',
    text: `Walk it on our file. The directory says start = 20. Table entry 20 holds 21 — the number of the next block; entry 21 holds 22; entry 22 holds 25; entry 25 holds 30; and entry 30 holds the end-of-file mark, conventionally a reserved value such as –1. Free blocks are marked by a third reserved value, conventionally 0. Direct access to file block 3 still walks a chain — nothing about the linked structure has changed — but the walk now runs through the table, and the table lives in memory: three table lookups (20 → 21 → 22 → 25) and then one disk read, against linked allocation's four disk reads. The chain did not die; it moved to cache.`,
  },
  {
    kind: 'para',
    text: `Two consequences follow, one for performance and one for structure. Performance: unless the FAT is cached, the disk head must visit the table at the volume's start and then the data block elsewhere — two seeks where one would do — so the whole win depends on the cached table, which is also why the scheme scaled as far as it did. Structure: the FAT absorbs the free map. A 0-valued entry IS a free block, so allocating a new block is finding a 0 entry and splicing it in — no separate bitmap, no separate free list. One table runs the whole volume: every file's chain and every free block, side by side.`,
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: `MS-DOS, and the stick in your drawer`,
    text: `The FAT is not a thought experiment; it is the file system MS-DOS popularized, and its lineage carried the desktop through the 1980s and 1990s. The reason it outlived its operating system is a compatibility story: it is small, simple and documented, and therefore the one file system every device could be assumed to read. The USB stick you last formatted, and every camera card whose box says FAT, is the echo of that decision — an allocation method that became a lingua franca. The modern Linux craft, ext4 with its extents, is chapter 8's ground; this lesson prices what that craft had to answer first.`,
  },
  {
    kind: 'figure',
    caption: `The FAT echo on our file. The directory holds start = 20; the table (one entry per block, indexed by block number) carries the chain: 20 → 21, 21 → 22, 22 → 25, 25 → 30, 30 → end-of-file; 0-valued entries mark free blocks. The data blocks carry pure payload — the pointers have moved out of them. Direct access to file block 3 walks the cached table (20 → 21 → 22 → 25) and then reads block 25 once.`,
    svg: os72FatChainSvg(),
  },
  { kind: 'heading', text: 'The Free-Space Map: The Bitmap Walked' },
  {
    kind: 'para',
    text: `Every method above ends its allocations with the same request: give me a free block — or, for contiguous, a run of free blocks. Something must track which blocks of the volume are free, and that something is the free-space list, a name it keeps even when it is not a list at all. The classic implementation is the bit vector, or bitmap: one bit per block, 1 for free, 0 for in use. The bitmap's whole value is that it is small enough to hold in memory and simple enough to scan with a machine's word instructions — a word of all-zero bits is 32 or 64 allocated blocks dismissed in one test, and the first 1-bit in the first non-zero word is the first free block, its position pure arithmetic.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The bit vector (bitmap)',
    text: `The free-space map as one bit per block: 1 marks a free block, 0 marks a block in use. Finding the first free block, or the first run of n consecutive free blocks, is a scan of the vector — fast in memory, expensive if the vector must be read from the disk for every decision, which is why the bitmap is held in RAM and written back to the store only occasionally, for recovery's sake.`,
  },
  {
    kind: 'para',
    text: `Now walk our own volume — a small teaching volume of exactly 16 blocks, chosen so that every step fits in your head. Nine blocks are free, in three runs: blocks 0–3 (four free), blocks 7–8 (two), and blocks 11–13 (three); the other seven — blocks 4, 5, 6, 9, 10, 14 and 15 — belong to files. Read as a string of bits from block 0, the vector is 1111 000 11 00 111 00 — two bytes on a real machine. Now the requests, each judged against this same map. A three-block file, first fit: scan from block 0, find the run 0–3 of length 4, which is at least 3 — place at 0, 1, 2. Best fit scans the same map and prefers the exact run, 11, 12, 13, which leaves no fragment behind. A four-block file fits too, at 0–3, the only run that long. A five-block file fits nowhere: the longest run is 4, and the request dies with nine blocks free.`,
  },
  {
    kind: 'para',
    text: `Sit on that refusal, because it is 6.1's witness replayed at the map's level. The volume is 56 percent free — more than half empty — and a five-block contiguous request still fails, because the free space lies in runs of 4, 2 and 3. That is external fragmentation in its purest file-system form, and it is why pure contiguous allocation did not survive: the disease is not in the policy but in the demand for neighbours. Linked and indexed allocation never make this request — any five free blocks would serve them — which is the second half of the census, and the bitmap's refusal is precisely the pressure that pushed file systems toward them.`,
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bitmap, walked',
    steps: [
      `Take the map: 16 blocks, 9 free — runs 0–3 (length 4), 7–8 (2), 11–13 (3) — so the vector, read from block 0, is 1111 000 11 00 111 00.`,
      `So, request a 3-block extent, first fit: the scan starts at bit 0, counts a run of four, and 4 is at least 3 — place at blocks 0, 1, 2, leaving block 3 as a fragment of length 1.`,
      `Now check the alternative: best fit scans all runs and keeps the smallest sufficient one — 11, 12, 13, the exact fit, nothing left behind.`,
      `Now request 4 blocks: the run 0–3 is the only run of length at least 4 — place at 0–3.`,
      `Now request 5 blocks: no run reaches 5 — the longest is 4 — so the request is REFUSED, with 9 of 16 blocks free.`,
      `Hence the ledger: first fit is fast and fragments; best fit leaves the tightest fits but pays a full scan; and contiguity itself is the reason a 56-percent-free volume says no.`,
    ],
    answer: `3 blocks first-fit at 0, 1, 2 (best-fit alternative: 11, 12, 13); 4 blocks at 0–3; 5 blocks refused — the longest run is 4.`,
  },
  {
    kind: 'figure',
    caption: `The free-map ledger: a 16-block volume, 9 free blocks in runs 0–3, 7–8 and 11–13 (vector 1111 000 11 00 111 00). The 3-block file first-fits at 0, 1, 2 (best fit would take the exact run 11, 12, 13); the 4-block file takes 0–3, the only run that long; the 5-block file is refused everywhere — the longest run is 4, though 9 of 16 blocks are free.`,
    svg: os72FreeMapLedgerSvg(),
  },
  {
    kind: 'algorithm',
    title: 'First fit over the bitmap (the scan the engine ran)',
    lines: [
      { code: 'for each word w in bitmap[]:', note: 'a word of 0 is 32 (or 64) allocated blocks — dismissed in one test' },
      { code: '  if bitmap[w] == 0: continue', note: 'skip the all-zero words; the run cannot live there' },
      { code: '  for each bit b in bitmap[w]:', note: 'the first non-zero word is scanned bit by bit' },
      { code: '    if b == 1: run = run + 1', note: 'a 1 bit extends the current free run' },
      { code: '    else:     run = 0', note: 'a 0 bit breaks it — an allocated block stands in the way' },
      { code: '    if run == n: return (block number of the run start)', note: 'block = (bits per word) × (zero words skipped) + (offset of the first 1 bit)' },
      { code: 'return FAIL', note: 'no run of n — the contiguous request dies here; the caller may retry scattered' },
    ],
    note: 'One pass finds the first run of n consecutive free blocks. Best fit runs the same scan to the end and keeps the smallest sufficient run — a full pass, not a prefix; first fit is generally faster, which is the trade our ledger priced.',
  },
  {
    kind: 'derivation',
    title: 'What the bitmap itself costs',
    statement: 'A volume of 1 TiB is managed with 4-KiB blocks — the reference geometry. How much memory does the free-space bitmap need?',
    steps: [
      { label: 'Count the blocks', formula: `2^{40} / 2^{12} = 2^{28}`, explanation: 'The volume holds 2 to the 40 bytes of store, cut into blocks of 2 to the 12 bytes each — 2 to the 28 blocks in all.' },
      { label: 'One bit per block', formula: `2^{28} \\text{ bits}`, explanation: 'The bitmap spends exactly one bit on each block, free or used, so the map is 2 to the 28 bits.' },
      { label: 'Convert to bytes', formula: `2^{28} / 8 = 2^{25}`, explanation: 'Eight bits to the byte: 2 to the 25 bytes of bitmap.' },
      { label: 'Read the size', explanation: '2 to the 25 bytes is 32 MiB — one bit of map for every 4 KiB of store.' },
    ],
    result: `A 1-TiB volume at 4-KiB blocks needs $2^{25}$ bytes = 32 MiB of bitmap — small enough to live in memory (the bitmap's whole value), and written back to the store only occasionally.`,
  },
  { kind: 'formula', name: 'The bitmap size', latex: `\\text{bitmap bits} = \\frac{\\text{volume bytes}}{\\text{block size}}`, note: `One bit per block: a 1-TiB volume at 4-KiB blocks costs $2^{25}$ bytes = 32 MiB of free map.` },
  {
    kind: 'para',
    text: `The bitmap is not the only free map, and its honesty is that it must live in memory. The alternative spends the free blocks themselves on the bookkeeping: the linked free list threads every free block into a chain, with a cached pointer to the first free block, and each free block holding the address of the next. No memory footprint, no size problem — but a traversal costs a device read per block, which is why traversals are rare: allocation usually takes just the head, one block, one read. Two refinements soften even that. Grouping banks the addresses of n free blocks inside the first free block, so a single read yields n candidates; and counting records free space as (address, length) pairs — a free map of extents rather than blocks — which pairs naturally with extent allocation, shrinks the list when runs are long, and is often kept in a balanced tree. And one volume needs none of it: a FAT volume's 0-valued entries are already the free map, free of charge, because the allocation table visits every block anyway.`,
  },
  {
    kind: 'table',
    caption: 'The free-map census — how a volume remembers what is free.',
    head: ['The map', 'What it records', 'The honesty'],
    rows: [
      ['The bit vector (bitmap)', 'One bit per block: 1 free, 0 in use; runs found by scanning', 'Must be held in memory to be fast; written back occasionally for recovery'],
      ['The linked free list', 'Free blocks threaded into a chain; each holds the next address', 'No memory footprint — but a traversal costs a read per block; usually only the head is taken'],
      ['Grouping', 'The addresses of n free blocks banked in the first free block', 'One read yields n candidates — the compromise between bitmap and chain'],
      ['Counting', 'Runs recorded as (address, length) pairs', 'A free map of extents; shortest when runs are long; at home in a balanced tree'],
      ['The FAT itself', '0-valued entries mark free blocks', 'The allocation table doubles as the free map — no separate structure at all'],
    ],
  },
  { kind: 'heading', text: 'The Directory: Names to Numbers' },
  {
    kind: 'para',
    text: `Now the front door. 7.1 drew the split everything here stands on: the NAME lives in the directory — a mapping from name to inode number — and everything else, the size, the timestamps, the protection, the block pointers, lives in the inode. The directory is therefore a table of (name, inode) pairs, and the census of its implementations is a census of table lookups, because the operations hammer it: search (every open begins here), create, delete, list, and rename. Rename, 7.1 noted, is the cheapest operation in the file system — edit one entry, touch nothing else — and it is cheap precisely because the name lives in exactly one place.`,
  },
  {
    kind: 'para',
    text: `The linear list is the obvious implementation: one entry per (name, inode) pair, searched front to back. It is simple to program and painful to run — a lookup is a linear scan, on average half the entries, and a directory users notice being slow is a directory users complain about — so the entries are kept SORTED, buying binary search at the price of shuffling entries on every insert and delete. Deletion leaves holes that must be managed: mark the entry unused, thread it onto a list of free entries, or compact by copying the last entry into the gap. Sorting pays one more dividend: the listing comes out in order with no separate sort step.`,
  },
  {
    kind: 'para',
    text: `The hash table attacks the lookup directly: keep the linear list, but add a hash structure that turns the name into a position — a pointer straight to the entry. Average lookup drops to constant time, insertion and deletion stay straightforward, and the first honesty is the collision: two names that hash to the same slot must be told apart, usually by chaining the colliding entries into a short list at that slot. The deeper honesty is the fixed size: the hash function's arithmetic depends on the table's size, so a table that fills up cannot simply grow — it must be rebuilt at the new size with a new function, every entry rehashed. The chained-overflow variant softens this — each slot is a linked list, and the table grows its chains instead of rebuilding — a trade of a slower worst case for no reorganization.`,
  },
  {
    kind: 'para',
    text: `Whichever table wins, the performance layer is the same: the dentry cache, the memory cache of resolved directory entries — name-to-inode results from recent lookups, held so that the second reference to a name costs no table search at all. Directory information is used constantly, because every path walk consults a directory once per component, so caching it is not an optimization bolted on late; it is the difference between a file system that feels instant and one that feels like disk. The reader who hears 6.2 in this is hearing correctly: the dentry cache is the translation look-aside buffer's arithmetic, one level up — cache what is used repeatedly, and price the average by the hit ratio.`,
  },
  {
    kind: 'para',
    text: `But the census so far hides an assumption: that each name maps to one inode, one file, one place in a tree. The tree is the story — a root, subdirectories within it, a unique absolute path for every file, relative paths measured against a current directory — and it is the story every path-walking algorithm is written against. It is also, the moment sharing enters, a lie. A hard link, which 7.1 defined as a second directory entry pointing at an inode that already has a name, breaks the tree: drawn honestly, the structure is a directed acyclic graph, a DAG, and the audit of what that costs — deletion above all — is where this lesson finishes.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'file allocation table (FAT)', def: 'linked allocation with the next-pointers pulled out of the data blocks into one volume-wide table, indexed by block number; 0-valued entries mark free blocks, and an end-of-file value ends each chain.' },
      { term: 'bit vector (bitmap)', def: 'the free-space map as one bit per block — 1 free, 0 in use; runs of free blocks are found by scanning.' },
      { term: 'free-space list', def: `whatever structure records the volume's free blocks — bitmap, chain of free blocks, grouped addresses, or (address, length) runs — despite the name, often not a list.` },
      { term: 'directory', def: 'the table of (name, inode number) pairs mapping the names users think in onto the inodes the file system thinks in.' },
      { term: 'dentry cache', def: 'the in-memory cache of resolved directory entries — recent name-to-inode results — so repeated lookups cost no table search.' },
    ],
  },
]
