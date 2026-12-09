import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part A (first third).
// Body Figure 1: THE THREE METHODS (pins §B) — one five-block file drawn
// three ways: the contiguous run (start 20, length 5 → blocks 20–24,
// file block i at 20 + i); the linked chain 20 → 21 → 22 → 25 → 30 with
// next-pointers inside the blocks; the index block holding the pointer
// array [20, 21, 22, 25, 30] with entry i naming block i.
// =====================================================================

// Figure 1 — one file, priced three ways: where each method keeps its map.
function os72ThreeMethodsSvg(): string {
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
  const arc = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, color: string): string => {
    const dx = x2 - cx
    const dy = y2 - cy
    const len = Math.hypot(dx, dy)
    return `<path d="M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}" fill="none" stroke="${color}" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, color)}`
  }
  const dir = (x: number, y: number, line3: string): string =>
    `<rect x="${x}" y="${y}" width="148" height="58" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="${x + 74}" y="${y + 16}" text-anchor="middle" fill="#0d9488" font-size="10.5">directory</text>
<text x="${x + 74}" y="${y + 32}" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">ledger.dat</text>
<text x="${x + 74}" y="${y + 48}" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="600">${line3}</text>`
  // Band 1 — CONTIGUOUS: cells for blocks 18..29; the extent is 20–24.
  let run = ''
  for (let k = 0; k < 12; k++) {
    const n = 18 + k
    const x = 216 + 42 * k
    const file = n >= 20 && n <= 24
    run += file
      ? `<rect x="${x}" y="70" width="42" height="42" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/><text x="${x + 21}" y="96" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" ${halo}>${n}</text>`
      : `<rect x="${x}" y="70" width="42" height="42" fill="none" stroke="#16a34a" stroke-width="1"/><text x="${x + 21}" y="96" text-anchor="middle" fill="#0d9488" font-size="11">${n}</text>`
  }
  // Band 2 — LINKED: cells for blocks 18..30; the chain is 20→21→22→25→30.
  let chain = ''
  const inChain = (n: number) => n === 20 || n === 21 || n === 22 || n === 25 || n === 30
  const nextOf: Record<number, string> = { 20: '→21', 21: '→22', 22: '→25', 25: '→30', 30: 'end' }
  for (let k = 0; k < 13; k++) {
    const n = 18 + k
    const x = 216 + 41 * k
    chain += inChain(n)
      ? `<rect x="${x}" y="240" width="41" height="46" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/><text x="${x + 20.5}" y="258" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>${n}</text><text x="${x + 20.5}" y="277" text-anchor="middle" fill="#ea580c" font-size="10" font-weight="600">${nextOf[n]}</text>`
      : `<rect x="${x}" y="240" width="41" height="46" fill="none" stroke="#16a34a" stroke-width="1"/><text x="${x + 20.5}" y="266" text-anchor="middle" fill="#0d9488" font-size="10.5">${n}</text>`
  }
  // Band 3 — INDEXED: the pointer array plus the scattered blocks it names.
  const idxRow = (y: number, text: string, hot: boolean): string =>
    `<text x="232" y="${y}" fill="${hot ? '#ea580c' : '#166534'}" font-size="11.5"${hot ? ' font-weight="700"' : ''}>${text}</text>`
  const chip = (y: number, label: string, hot: boolean): string =>
    `<rect x="560" y="${y}" width="150" height="22" rx="4" fill="#fef3c7" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="635" y="${y + 15}" text-anchor="middle" fill="#166534" font-size="10.5"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const hop = (y1: number, y2: number, hot: boolean): string => {
    const x1 = 382
    const y1a = y1
    const x2 = 552
    const y2a = y2
    const dx = x2 - x1
    const dy = y2a - y1a
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1a}" x2="${x2 - (dx / len) * 6}" y2="${y2a - (dy / len) * 6}" stroke="${hot ? '#ea580c' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(x2, y2a, dx / len, dy / len, hot ? '#ea580c' : '#d97706')}`
  }
  return `<svg viewBox="0 0 780 636" role="img" aria-label="Ledger.dat, a five-block file, drawn under three allocation methods. Contiguous: one unbroken run, blocks 20 through 24, directory entry start 20 and length 5; file block i lives at 20 plus i. Linked: the chain 20 to 21 to 22 to 25 to 30, each block carrying a next-pointer, hopping over the neighbour's blocks. Indexed: the index block holds the pointer array 20, 21, 22, 25 and 30; entry i names block i, and the directory points at the index block." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">one file, priced three ways — where the map lives</text>
<rect x="16" y="36" width="748" height="158" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="30" y="56" fill="#166534" font-size="12.5" font-weight="700">CONTIGUOUS — one run · the map is arithmetic</text>
${dir(30, 68, 'start 20 · length 5')}
<line x1="180" y1="97" x2="206" y2="97" stroke="#d97706" stroke-width="2"/>
${run}
<text x="390" y="136" text-anchor="middle" fill="#166534" font-size="11.5">the extent — blocks 20–24, one unbroken run · file block i lives at 20 + i: one addition, nothing on the disk consulted</text>
<text x="390" y="156" text-anchor="middle" fill="#0f766e" font-size="11.5">sequential order = store order — neighbours are neighbours, and the disk arm barely moves</text>
<text x="390" y="176" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: the run must EXIST — external fragmentation, 6.1's disease back for files — and the size must be GUESSED at creation</text>
<rect x="16" y="202" width="748" height="178" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="30" y="220" fill="#166534" font-size="12.5" font-weight="700">LINKED — the map distributed inside the data blocks</text>
${dir(30, 238, 'first 20 · last 30')}
<line x1="180" y1="267" x2="206" y2="267" stroke="#d97706" stroke-width="2"/>
${chain}
${arc(318, 290, 339, 304, 359, 290, '#d97706')}
${arc(359, 290, 380, 304, 400, 290, '#d97706')}
${arc(400, 290, 462, 312, 523, 290, '#ea580c')}
${arc(523, 290, 626, 312, 728, 290, '#ea580c')}
<text x="626" y="326" text-anchor="middle" fill="#d97706" font-size="10">the chain hops over blocks it cannot use</text>
<text x="390" y="344" text-anchor="middle" fill="#166534" font-size="11.5">file block 3 → the walk: read 20 (next 21), read 21 (next 22), read 22 (next 25), then read 25 itself — four reads, three of them pure map traffic</text>
<text x="390" y="360" text-anchor="middle" fill="#0f766e" font-size="11.5">any free block serves — no run to find, no size to guess; growth is one link on the tail</text>
<text x="390" y="376" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: random access walks · the pointer eats payload · one lost pointer orphans the tail</text>
<rect x="16" y="388" width="748" height="232" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="30" y="406" fill="#166534" font-size="12.5" font-weight="700">INDEXED — the map concentrated in one index block</text>
${dir(30, 422, 'index block →')}
<line x1="180" y1="451" x2="204" y2="451" stroke="#d97706" stroke-width="2"/>
${head(208, 451, 1, 0, '#d97706')}
<rect x="210" y="404" width="168" height="130" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
<text x="294" y="422" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the index block</text>
<line x1="222" y1="430" x2="366" y2="430" stroke="#fcd34d" stroke-width="1"/>
${idxRow(448, '0 → 20', false)}
${idxRow(466, '1 → 21', false)}
${idxRow(484, '2 → 22', false)}
${idxRow(502, '3 → 25', true)}
${idxRow(520, '4 → 30', false)}
${chip(414, 'block 20', false)}
${chip(440, 'block 21', false)}
${chip(466, 'block 22', false)}
<text x="635" y="497" text-anchor="middle" fill="#0d9488" font-size="9.5">23 · 24 — a neighbour's</text>
${chip(506, 'block 25', true)}
<text x="635" y="545" text-anchor="middle" fill="#0d9488" font-size="9.5">26 – 29 — a neighbour's</text>
${chip(554, 'block 30', false)}
${hop(445, 425, false)}
${hop(463, 451, false)}
${hop(481, 477, false)}
${hop(499, 517, true)}
${hop(517, 565, false)}
<text x="390" y="594" text-anchor="middle" fill="#166534" font-size="11.5">any free block serves · file block 3 → entry 3 reads 25 → read block 25 — two reads (one, with the index cached)</text>
<text x="390" y="612" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: a whole index block per file — the small-file tax · large files chain or ladder the index: 6.2's page tables, one level up</text>
</svg>`
}

export const blocks72a: Block[] = [
  {
    kind: 'para',
    text: `Lesson 7.1 ended with a box of metadata holding the file together. The inode, we established, is the file — its size, its timestamps, its protection, and the ladder of block pointers that claims the file's blocks on the store: 12 direct pointers reaching 48 KB, then the indirect rungs climbing through 4 MB to 4 GB. But 7.1 priced the ladder and left its target unstated. What do the pointers point at? A pointer's number is decided by an allocation method — a policy with a price list — and this lesson prices the three classical policies, then the table that pulls one policy's pointers into a single place, then the free map that every policy must consult before it claims anything.`,
  },
  {
    kind: 'para',
    text: `The question is not new; we met it one level down. Lesson 6.1 asked where a process's pieces could live, and watched contiguous placement die of external fragmentation — free memory shattered into holes, the total sufficient, every hole too small, and the fit policies merely reading the same hole list three different ways. Files reopen the identical ledger on a slower medium. A file's blocks may be laid as one run, threaded as a chain, or catalogued in an array; the shattering that killed contiguity in memory returns for files that demand runs; and the escape that rescued memory — scatter the pieces, keep a map — returns here looking uncannily like 6.2's page tables.`,
  },
  {
    kind: 'para',
    text: `Names come second, and they come last in the lesson for a reason: until the blocks are placed, there is nothing to name. A store of numbered blocks is unusable to a human, who thinks in names; the directory is the table that maps names to inode numbers, and it has its own census — the linear list against the hash table, with the dentry cache riding above both. The lesson ends where honest directories end: a hard link gives one file two names, the tidy tree becomes a directed acyclic graph, and a single integer — the link count — stands guard over every deletion. Getting the bytes themselves to the platter is 7.3's work.`,
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '7.2 — the three methods priced: contiguous, linked, indexed — one file, three bills.',
      '7.2 — the FAT echo: the linked method with its pointers pulled into one cached table.',
      '7.2 — the free-space map: a 16-block bitmap walked — first fit, best fit, and a refusal.',
      '7.2 — the directory census: linear list, hash table, the dentry cache on top.',
      '7.2 — the DAG honesty: two paths to one inode, and the link-count guard.',
    ],
  },
  { kind: 'heading', text: 'What the Pointers Point At' },
  {
    kind: 'para',
    text: `Fix the store first. To the file system, the device is a numbered sequence of fixed-size blocks — block 0, block 1, block 2, onward to the end of the volume — and on our reference geometry, carried over from 7.1, blocks are 4 KB and pointers are 4 bytes. A file is a sequence of logical blocks: file block 0, file block 1, and so on up to its size. The allocation method is the rule that binds logical block numbers to physical ones, and every method must answer three questions. Placement: where on the store may a file's blocks live — together in a run, or scattered anywhere? Lookup: when a program asks for file block i, how does the system find it — arithmetic, a walk, or a read of a table? And overhead: what does the binding itself cost — directory entries, pointers inside blocks, whole blocks of nothing but map?`,
  },
  {
    kind: 'para',
    text: `Two access patterns will price every answer. Sequential access reads a file front to back — block 0, then block 1 — the pattern of logs, media streams, a compiler reading source. Direct access (the older books say random access) jumps: give me file block 40 right now, the pattern of database indexes, binary search over sorted records, a scrubbing video player. A method may serve both patterns cheaply, or one, or neither; the census below prices each method against both, and the pattern a workload actually uses is usually what should choose the method.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'allocation method', def: `the rule binding a file's logical block numbers to physical blocks — where the blocks may live (placement), how block i is found (lookup), and what the map costs (overhead).` },
      { term: 'extent', def: 'a contiguous run of blocks granted to a file. A contiguous file is one extent; extent-based files add further runs and link them when they grow.' },
      { term: 'sequential access', def: 'reading a file front to back, block after block — the pattern of logs and streams.' },
      { term: 'direct access', def: 'jumping straight to file block i without touching the blocks before it — the pattern of indexes and databases; also called random access.' },
    ],
  },
  { kind: 'heading', text: 'The Three Methods, Priced' },
  {
    kind: 'para',
    text: `One file will serve the whole census, and it is ours: ledger.dat, five blocks long. Under each discipline we ask the same three questions — where do the blocks sit, how does the system reach file block 3, and what does the map cost — and we answer with our own numbers: the scattered footprint [20, 21, 22, 25, 30], and the run a contiguous allocator would claim, beginning at block 20. The three disciplines are contiguous, linked and indexed, and although some systems historically supported more than one, a file-system type typically commits to a single discipline for every file it holds.`,
  },
  {
    kind: 'para',
    text: `**Contiguous allocation** requires each file to occupy one unbroken run of blocks. Our five-block file is stored as a single extent starting at block 20 — blocks 20, 21, 22, 23, 24, in order, with nothing between them — and the directory entry shrinks to two numbers: start = 20, length = 5. That pair is the whole map. Direct access becomes arithmetic: file block i lives at physical block start + i, so file block 3 is 20 + 3 = 23 — one addition, nothing on the disk consulted. Sequential access is just as cheap, because the block after 23 is 24, one step over on the store: close logical blocks are close physical blocks, and the disk arm that 7.3's scheduler will be managing barely moves at all.`,
  },
  { kind: 'formula', name: 'The contiguous lookup', latex: `b_i = b_{\\text{start}} + i`, note: `One addition finds any block of a contiguous file — the only method whose random access consults no map at all.` },
  {
    kind: 'para',
    text: `The price arrives in two instalments, and the first is an old debt. External fragmentation — 6.1's disease, back for files — returns the moment files of different sizes are created and deleted: the free space shatters into runs, and one day a five-block request arrives that no run can serve, though plenty of blocks are free in total. The cure is the same ugly one 6.1 priced: compaction — copy every file off the volume, erase it, and copy back into one packed region. On a large volume that is hours of I/O, sometimes demanded offline with the file system unmounted, which is why production machines avoid it at almost any cost. Later this lesson we will watch the shattering on an actual bitmap and count the exact moment a five-block request dies against nine free blocks.`,
  },
  {
    kind: 'para',
    text: `The second instalment is the size guess. A contiguous file must find its extent at creation time — but who knows the final size of a log that is being written, a database that is being filled, an export that is still running? Guess too large and the tail of the extent sits idle, internal fragmentation in miniature; guess too small and the file collides with its neighbours, which cannot be asked to move. The escape hatch is the extent chain: allocate a run, and when it overflows, add another run elsewhere and link the two — contiguity's speed inside each run, linked freedom between runs. That compromise, with runs kept small, is where the real file systems this book walks in chapter 8 actually live; the pure single-run version survives mainly where size is known in advance — a swap area, a disc image burned whole.`,
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: `6.1's disease, inherited by files`,
    text: `External fragmentation was 6.1's verdict on contiguous placement in main memory: free space in pieces, the total sufficient, every hole insufficient — every fit policy defeated, because the disease lived in the demand for contiguity, not in the policy reading the list. Contiguous file allocation inherits the disease identically, with runs of blocks playing the role of holes. When this lesson's bitmap refuses a five-block file with nine blocks free, you are watching 6.1's witness replayed one level up the hierarchy — the blocks are there, the contiguity is not.`,
  },
  {
    kind: 'para',
    text: `**Linked allocation** dissolves the run. Each block of the file carries a pointer to the file's next block, and the blocks may sit anywhere; the directory holds a pointer to the first and often the last block. Our file lands at blocks 20, 21, 22, 25 and 30 — the first three happen to be adjacent, then the free list jumps past a neighbour's blocks to 25, and again to 30 — and nothing about the scattering costs anything. There is no run to find and no size to guess: a file grows one block at a time, taking any free block and linking it onto the tail, and external fragmentation simply cannot arise, because no request ever needs neighbours.`,
  },
  {
    kind: 'para',
    text: `The first bill is direct access. To find file block i, the system must start at the first block and follow i pointers — and under this discipline each pointer lives inside a data block on the disk, so every hop is a device read. File block 3 of our file costs four reads: read block 20 (its pointer says 21), read 21 (pointer 22), read 22 (pointer 25), and only then read block 25 itself — three of the four reads pure map traffic. Sequential access pays no such tax, because the pointer you need next arrives inside the block you just finished. Linked allocation suits logs and streams read front to back, and starves workloads that jump.`,
  },
  {
    kind: 'para',
    text: `The second bill is the pointer itself: it eats payload. On our geometry each block surrenders 4 of its 4,096 bytes to the link — about 0.1 percent — and the file occupies slightly more store than its bytes justify. The classic remedies all cost more than the disease: clustering blocks into multiples amortizes one pointer over more bytes but re-imports internal fragmentation in the half-empty cluster; a doubly linked chain survives a broken pointer but doubles the tax; storing the block's name and relative number inside each block aids diagnosis and costs more still. Beneath both bills sits the quiet third: reliability. The chain is only as strong as its weakest link — one corrupted pointer, and every block after it is orphaned, paid for on the free map and invisible to the file.`,
  },
  {
    kind: 'para',
    text: `**Indexed allocation** keeps the scattering and repairs the lookup: it brings all the pointers together into one place. Each file owns an index block — an array of block addresses in which the ith entry points at the ith block of the file — and the directory's pointer aims at the index block. Our scattered file is recorded exactly as it landed: entries [20, 21, 22, 25, 30], so entry 3 holds 25. Direct access becomes a read of the index: file block 3 means read entry 3, then read block 25 — two reads when the index block lives on the disk, and only one when it is cached in memory, against linked allocation's four. And as with linked allocation, any free block serves: the map does not care where the blocks are, so external fragmentation cannot arise here either.`,
  },
  {
    kind: 'para',
    text: `The bill is the index block itself, and it lands hardest on small files. Every file pays for a whole index block even when it holds one or two pointers: a one-block file drags a second 4-KB block that exists to hold a single 4-byte pointer, with 1,023 of its 1,024 slots idle — a thousand-to-one tax on that pointer. Linked allocation's per-block pointer is far kinder to small files, and — as 7.1's small-file honesty recorded — most files are small. Large files press from the other side: at 4 bytes per pointer, one 4-KB index block holds 1,024 pointers and so maps only 1,024 blocks, which is 4 MB of file. Beyond that the index must grow by structure: chain a second index block onto the first, or go multi-level, with a first-level index of pointers to second-level indexes reaching 1,024 × 1,024 = 1,048,576 blocks — 4 GB of file.`,
  },
  {
    kind: 'para',
    text: `Read that ladder again and check the sense of recognition, because it is real: this is 6.2's page-table structure, echoed one level up the stack. The page table mapped a flat logical space onto scattered frames so that placement would be free; the index block maps a flat file onto scattered blocks for the same reason. The page table grew by levels when the space outgrew one table; so does the index. And the combined scheme — the arrangement the UNIX family actually shipped — folds the first pointers into the inode itself: 12 direct pointers covering 48 KB with no separate index block, then a single-indirect block reaching 4 MB, then double-indirect reaching 4 GB. That is 7.1's reach ladder, and it should now read differently: the ladder was never an inode trick. It is indexed allocation with the first index block unrolled into the metadata.`,
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: `Where the map lives`,
    text: `Everything in this seat follows from one question: where does each method keep its map? Contiguous — the map is two numbers in the directory, and the rest is arithmetic. Linked — the map is distributed, one pointer riding inside each data block. Indexed — the map is concentrated, one block of pointers per file. Random-access cost, small-file overhead, growth, even reliability are consequences of that address. The FAT, coming next, moves the linked method's map one more time — off the data blocks entirely, into one table for the whole volume — and one of the method's complaints dies with the move.`,
  },
  {
    kind: 'example',
    title: 'Illustration 1. One file, priced three ways',
    steps: [
      `Take ledger.dat, five blocks, and ask the same question three times: what does it cost to reach file block 3?`,
      `So, contiguous: the extent is (start = 20, length = 5); file block 3 sits at 20 + 3 = 23 — one arithmetic step, then one block read; nothing else is consulted.`,
      `Now, linked: the chain is 20 → 21 → 22 → 25 → 30, and the pointer to block 3's location rides inside blocks 0 through 2: read 20, then 21, then 22 to follow the pointers, then 25 itself — four block reads, three of them pure map traffic.`,
      `Now, indexed: the index block holds [20, 21, 22, 25, 30]; entry 3 says 25 — read the index block, then read block 25: two reads, or one when the index block is cached.`,
      `Check the pattern: linked and indexed give the same answer, 25, because they record the same scattered placement — but linked paid four reads for what indexed paid two; the difference is where the map lives.`,
      `Hence the census in one line: contiguous buys speed with contiguity's risks, indexed buys direct access with a per-file index tax, linked buys cheap growth with a walk.`,
    ],
    answer: `contiguous: 1 read (arithmetic gives block 23); linked: 4 reads (the walk 20 → 21 → 22 → 25); indexed: 2 reads (index entry 3 → block 25), or 1 with the index cached.`,
  },
  {
    kind: 'figure',
    caption: `One five-block file under three disciplines, drawn on the same store. Top — contiguous: one run, blocks 20–24, directory entry (start 20, length 5), file block i at 20 + i. Middle — linked: the chain 20 → 21 → 22 → 25 → 30, each block carrying its next-pointer, hopping over the neighbour's blocks. Bottom — indexed: the index block holds the pointer array [20, 21, 22, 25, 30]; the directory points at the index block, and entry i names block i.`,
    svg: os72ThreeMethodsSvg(),
  },
  {
    kind: 'table',
    caption: 'The three-method census, priced on our own file.',
    head: ['The question', 'Contiguous', 'Linked', 'Indexed'],
    rows: [
      ['Where the map lives', 'Two numbers in the directory: start + length', 'Distributed: one pointer inside each data block', 'Concentrated: one index block per file'],
      ['Random access to block i', 'Arithmetic: start + i — one read', 'A walk: i pointer-hops, each a device read', 'Read index entry i, then the block — two reads, one if cached'],
      ['Sequential access', 'Excellent — neighbours are neighbours on the store', 'Excellent — the pointer arrives with the data', 'Good — the map is read once; the blocks still scatter'],
      ['External fragmentation', 'Yes — the 6.1 disease returns at file level', 'None — any free block serves', 'None — any free block serves'],
      ['The size guess', 'Must be made at creation; extents soften it', 'None — the file grows block by block', 'None for data; the index itself must chain or ladder'],
      ['The honest overhead', 'Compaction when the map shatters', 'The pointer eats payload; a lost pointer orphans the tail', 'A whole index block per file — the small-file tax'],
    ],
  },
  {
    kind: 'para',
    text: `One reading of the table deserves to be said aloud, because examination papers return to it: the method should be chosen for the access pattern. Mostly-sequential workloads — logs, media — live happily linked; jumping workloads — databases, indexes — demand contiguous or indexed; and real systems have cheated in every direction, some historically demanding the access type at creation and allocating accordingly, the modern compromise being small extents plus the indexed ladder inside the inode. Note also what the census does not say: no method wins every row. A census is not a ranking; it is a price list, and the designer's job is to match the prices to the workload.`,
  },
]
