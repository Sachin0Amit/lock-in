import type { Block, Lesson } from '../../src/data/library/types'
export const blocks72a: Block[] = [
  {
    kind: 'para',
    text: `Lesson 7.1 ended with a little box of papers holding one file together. That box is the **inode** — the file's ID card. It keeps the size, the dates, who may read the file, and the ladder of block pointers that claims the file's blocks on the store: 12 direct pointers reaching 48 KB, then the indirect rungs climbing through 4 MB to 4 GB. But 7.1 priced the ladder and stopped before one question. What do the pointers point at? A pointer's number is decided by an **allocation method** — a parking rule with a price list. This lesson prices the three classical policies. Then it meets the table that pulls one policy's pointers into a single place. And last it builds the free map, which every policy must read before it claims anything.`,
  },
  {
    kind: 'para',
    text: `Have you seen this question before? We met it one level down. Lesson 6.1 asked where a process's pieces could live in memory. Contiguous placement died there of external fragmentation — think of a toy shelf shattered into little gaps. Enough total space, but no gap big enough for the new toy, and the fit policies merely reading the same gap list three different ways. Files reopen the identical ledger on a slower medium. A file's blocks may be laid as one run, threaded as a chain, or catalogued in an array. The shattering that killed contiguity in memory comes back for files that demand runs. And the escape that rescued memory — scatter the pieces, keep a map — returns here looking uncannily like 6.2's page tables.`,
  },
  {
    kind: 'para',
    text: `Names come second, and they come last in the lesson for a reason: until the blocks are placed, there is nothing to name. A store of numbered blocks means nothing to a person. People think in names. The **directory** is the table that maps names to inode numbers — the phone book of the file system — and it has its own census: the linear list against the hash table, with the dentry cache riding above both. The lesson ends where honest directories end. A **hard link** gives one file two names. The tidy tree becomes a directed acyclic graph. And a single integer — the **link count** — stands guard over every deletion. Getting the bytes themselves to the platter is 7.3's work.`,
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
      { term: 'allocation method', def: `the rule that ties a file's logical block numbers to physical blocks — where the blocks may live (placement), how block i is found (lookup), and what the map costs (overhead). Think of it as the parking rule for file blocks.` },
      { term: 'extent', def: 'a run of neighbour blocks handed to a file all in one piece. A contiguous file is one extent; extent-based files add further runs and link them when they grow.' },
      { term: 'sequential access', def: 'reading a file front to back, block after block, like reading a story from page 1 — the pattern of logs and streams.' },
      { term: 'direct access', def: 'jumping straight to file block i, skipping every block before it — like opening a book right at page 40 — the pattern of indexes and databases; also called random access.' },
    ],
  },
  { kind: 'heading', text: 'The Three Methods, Priced' },
  {
    kind: 'para',
    text: `One file will serve the whole census, and it is ours: ledger.dat, five blocks long. Meet it once, and carry it everywhere. Under each discipline we ask the same three questions. Where do the blocks sit? How does the system reach file block 3? And what does the map cost? We answer with our own numbers: the scattered footprint [20, 21, 22, 25, 30], and the run a contiguous allocator would claim, beginning at block 20. The three disciplines are contiguous, linked and indexed. Some systems historically supported more than one, but a file-system type typically commits to a single discipline for every file it holds.`,
  },
  {
    kind: 'para',
    text: `**Contiguous allocation** requires each file to occupy one unbroken run of blocks — all the toys on one shelf, side by side, nothing else between them. Our five-block file is stored as a single extent starting at block 20: blocks 20, 21, 22, 23, 24, in order. The directory entry shrinks to two numbers: start = 20, length = 5. That pair is the whole map. Direct access becomes arithmetic. File block i lives at physical block start + i, so file block 3 is 20 + 3 = 23 — one addition, and nothing on the disk is consulted. Sequential access is just as cheap, because the block after 23 is 24, one step over on the store. Close logical blocks are close physical blocks, and the disk arm that 7.3's scheduler will be managing barely moves at all.`,
  },
  { kind: 'formula', name: 'The contiguous lookup', latex: `b_i = b_{\\text{start}} + i`, note: `One addition finds any block of a contiguous file — no map to consult. It is the only method whose random access is this free.` },
  {
    kind: 'para',
    text: `The price arrives in two instalments, and the first is an old debt. External fragmentation — 6.1's disease, back for files — returns the moment files of different sizes are created and deleted. The free space shatters into runs, and one day a five-block request arrives that no run can serve, though plenty of blocks are free in total. Can you see the trap? The space is there. The neighbours are not. The cure is the same ugly one 6.1 priced: compaction — copy every file off the volume, erase it, and copy back into one packed region. On a large volume that is hours of I/O, sometimes demanded offline with the file system unmounted. That is why production machines avoid it at almost any cost. Later this lesson we will watch the shattering on an actual bitmap and count the exact moment a five-block request dies against nine free blocks.`,
  },
  {
    kind: 'para',
    text: `The second instalment is the size guess. A contiguous file must find its extent at creation time. But who knows the final size of a log that is being written, a database that is being filled, an export that is still running? Guess too large and the tail of the extent sits idle — internal fragmentation in miniature, wasted space you paid for. Guess too small and the file collides with its neighbours, which cannot be asked to move. The escape hatch is the extent chain: allocate a run, and when it overflows, add another run elsewhere and link the two. Contiguity's speed inside each run; linked freedom between runs. That compromise, with runs kept small, is where the real file systems this book walks in chapter 8 actually live. The pure single-run version survives mainly where size is known in advance — a swap area, a disc image burned whole.`,
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: `6.1's disease, inherited by files`,
    text: `External fragmentation was 6.1's verdict on contiguous placement in main memory: free space in pieces, the total sufficient, every hole insufficient — every fit policy defeated, because the disease lived in the demand for contiguity, not in the policy reading the list. In five-year-old words: the toy box has room left, but the room lies in bits and pieces, and the big toy will not fit in any one bit. Contiguous file allocation inherits the disease identically, with runs of blocks playing the role of holes. When this lesson's bitmap refuses a five-block file with nine blocks free, you are watching 6.1's witness replayed one level up the hierarchy — the blocks are there, the contiguity is not.`,
  },
  {
    kind: 'para',
    text: `**Linked allocation** dissolves the run. Think of a treasure hunt: each clue tells you where the next clue hides. Each block of the file carries a pointer to the file's next block, and the blocks may sit anywhere. The directory holds a pointer to the first and often the last block. Our file lands at blocks 20, 21, 22, 25 and 30 — the first three happen to be adjacent, then the free list jumps past a neighbour's blocks to 25, and again to 30 — and nothing about the scattering costs anything. There is no run to find and no size to guess. A file grows one block at a time, taking any free block and linking it onto the tail. External fragmentation simply cannot arise, because no request ever needs neighbours.`,
  },
  {
    kind: 'para',
    text: `The first bill is direct access. To find file block i, the system must start at the first block and follow i pointers — and under this discipline each pointer lives inside a data block on the disk, so every hop is a device read. File block 3 of our file costs four reads: read block 20 (its pointer says 21), read 21 (pointer 22), read 22 (pointer 25), and only then read block 25 itself. Three of the four reads are pure map traffic — the hunt for the clue, not the treasure. Sequential access pays no such tax, because the pointer you need next arrives inside the block you just finished. Linked allocation suits logs and streams read front to back, and starves workloads that jump.`,
  },
  {
    kind: 'para',
    text: `The second bill is the pointer itself: it eats payload. On our geometry each block surrenders 4 of its 4,096 bytes to the link — about 0.1 percent — and the file occupies slightly more store than its bytes justify. The classic remedies all cost more than the disease. Clustering blocks into multiples amortizes one pointer over more bytes, but re-imports internal fragmentation in the half-empty cluster. A doubly linked chain survives a broken pointer, but doubles the tax. Storing the block's name and relative number inside each block aids diagnosis and costs more still. Beneath both bills sits the quiet third: reliability. The chain is only as strong as its weakest link — one corrupted pointer, and every block after it is orphaned, paid for on the free map and invisible to the file.`,
  },
  {
    kind: 'para',
    text: `**Indexed allocation** keeps the scattering and repairs the lookup: it brings all the pointers together into one place — all the clues on one card. Each file owns an **index block** — an array of block addresses in which the ith entry points at the ith block of the file — and the directory's pointer aims at the index block. Our scattered file is recorded exactly as it landed: entries [20, 21, 22, 25, 30], so entry 3 holds 25. Direct access becomes a read of the index: file block 3 means read entry 3, then read block 25 — two reads when the index block lives on the disk, and only one when it is cached in memory, against linked allocation's four. And as with linked allocation, any free block serves. The map does not care where the blocks are, so external fragmentation cannot arise here either.`,
  },
  {
    kind: 'para',
    text: `The bill is the index block itself, and it lands hardest on small files. Every file pays for a whole index block, even when it holds one or two pointers. A one-block file drags a second 4-KB block that exists to hold a single 4-byte pointer, with 1,023 of its 1,024 slots idle — a thousand-to-one tax on that pointer. Linked allocation's per-block pointer is far kinder to small files, and — as 7.1's small-file honesty recorded — most files are small. Large files press from the other side: at 4 bytes per pointer, one 4-KB index block holds 1,024 pointers and so maps only 1,024 blocks, which is 4 MB of file. Beyond that the index must grow by structure: chain a second index block onto the first, or go multi-level, with a first-level index of pointers to second-level indexes reaching 1,024 × 1,024 = 1,048,576 blocks — 4 GB of file.`,
  },
  {
    kind: 'para',
    text: `Read that ladder again and check the sense of recognition, because it is real: this is 6.2's page-table structure, echoed one level up the stack. The page table mapped a flat logical space onto scattered frames so that placement would be free; the index block maps a flat file onto scattered blocks for the same reason. The page table grew by levels when the space outgrew one table; so does the index. And the combined scheme — the arrangement the UNIX family actually shipped — folds the first pointers into the inode itself: 12 direct pointers covering 48 KB with no separate index block, then a single-indirect block reaching 4 MB, then double-indirect reaching 4 GB. That is 7.1's reach ladder, and it should now read differently. The ladder was never an inode trick. It is indexed allocation with the first index block unrolled into the metadata.`,
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: `Where the map lives`,
    text: `Everything in this seat follows from one question: where does each method keep its map? Contiguous — the map is two numbers in the directory, and the rest is arithmetic. Linked — the map is distributed, one pointer riding inside each data block. Indexed — the map is concentrated, one block of pointers per file. Random-access cost, small-file overhead, growth, even reliability are consequences of that address. In five-year-old words: before you judge a rule for finding toys, ask where the list of hiding places is written down. The FAT, coming next, moves the linked method's map one more time — off the data blocks entirely, into one table for the whole volume — and one of the method's complaints dies with the move.`,
  },
  {
    kind: 'example',
    title: 'Illustration 1. One file, priced three ways',
    steps: [
      `Take ledger.dat, five blocks, and ask the same question three times: what does it cost to reach file block 3?`,
      `So, contiguous: the extent is (start = 20, length = 5). File block 3 sits at 20 + 3 = 23 — one arithmetic step, then one block read. Nothing else is consulted.`,
      `Now, linked: the chain is 20 → 21 → 22 → 25 → 30, and the pointer to block 3's location rides inside blocks 0 through 2. Read 20, then 21, then 22 to follow the pointers, then 25 itself — four block reads, three of them pure map traffic.`,
      `Now, indexed: the index block holds [20, 21, 22, 25, 30]; entry 3 says 25. Read the index block, then read block 25: two reads, or one when the index block is cached.`,
      `Check the pattern: linked and indexed give the same answer, 25, because they record the same scattered placement — but linked paid four reads for what indexed paid two. The difference is where the map lives.`,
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
    text: `One reading of the table deserves to be said aloud, because examination papers return to it: the method should be chosen for the access pattern. Mostly-sequential workloads — logs, media — live happily linked. Jumping workloads — databases, indexes — demand contiguous or indexed. And real systems have cheated in every direction: some historically demanded the access type at creation and allocated accordingly, and the modern compromise is small extents plus the indexed ladder inside the inode. Note also what the census does not say: no method wins every row. A census is not a ranking; it is a price list, and the designer's job is to match the prices to the workload.`,
  },
]

// ==================== seat 72 — part-os72-b.ts ====================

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
    return `<path d="M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, '#7c3aed')}`
  }
  const row = (y: number, block: string, value: string, hot: boolean): string =>
    `<text x="258" y="${y}" text-anchor="middle" fill="#059669" font-size="12" font-weight="600">${block}</text><text x="336" y="${y}" text-anchor="middle" fill="${hot ? '#7c3aed' : '#1e293b'}" font-size="12.5" font-weight="700">${value}</text>`
  const chip = (y: number, label: string, hot: boolean): string =>
    `<rect x="520" y="${y}" width="210" height="28" rx="5" fill="#e2e8f0" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="625" y="${y + 18}" text-anchor="middle" fill="#1e293b" font-size="11"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const hop = (y1: number, y2: number, hot: boolean): string => {
    const x1 = 456
    const x2 = 514
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (dx / len) * 6}" y2="${y2 - (dy / len) * 6}" stroke="${hot ? '#7c3aed' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(x2, y2, dx / len, dy / len, hot ? '#7c3aed' : '#d97706')}`
  }
  return `<svg viewBox="0 0 780 438" role="img" aria-label="The FAT echo on our file. The directory holds start equals 20. The file-allocation table, one entry per block indexed by block number, carries the chain: entry 20 says 21, entry 21 says 22, entry 22 says 25, entry 25 says 30, and entry 30 holds the end-of-file mark. The data blocks carry pure payload, with no pointers inside them. Random access to file block 3 walks the cached table — 20, 21, 22, 25 — and then reads block 25 once. Zero-valued entries mark free blocks, so the table doubles as the free map." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the FAT echo — the chain pulled out of the blocks into one table</text>
<rect x="24" y="44" width="152" height="80" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="100" y="66" text-anchor="middle" fill="#059669" font-size="10.5">directory</text>
<text x="100" y="84" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
<text x="100" y="108" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="700">start = 20</text>
<line x1="180" y1="84" x2="210" y2="84" stroke="#d97706" stroke-width="2"/>
${head(214, 84, 1, 0, '#d97706')}
<text x="197" y="76" text-anchor="middle" fill="#d97706" font-size="10">start</text>
<rect x="220" y="44" width="232" height="284" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="336" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the FAT — one entry per block</text>
<text x="258" y="82" text-anchor="middle" fill="#059669" font-size="10">block</text>
<text x="336" y="82" text-anchor="middle" fill="#059669" font-size="10">entry · next block</text>
<line x1="232" y1="88" x2="440" y2="88" stroke="#94a3b8" stroke-width="1"/>
${row(106, '20', '→ 21', false)}
${row(128, '21', '→ 22', false)}
${row(150, '22', '→ 25', true)}
<text x="297" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">· · ·</text>
${row(188, '25', '→ 30', false)}
${row(210, '30', '→ –1 · end of file', true)}
<text x="297" y="228" text-anchor="middle" fill="#94a3b8" font-size="11">· · ·</text>
${arc(390, 102, 432, 113, 390, 124)}
${arc(390, 124, 432, 135, 390, 146)}
${arc(390, 146, 448, 163, 390, 184)}
${arc(390, 184, 432, 195, 390, 206)}
<line x1="236" y1="246" x2="436" y2="246" stroke="#94a3b8" stroke-width="1"/>
<text x="336" y="266" text-anchor="middle" fill="#1e293b" font-size="10.5">entry = the block that FOLLOWS in the chain</text>
<text x="336" y="284" text-anchor="middle" fill="#334155" font-size="10.5">0 marks a free block · –1 marks end of file</text>
<text x="336" y="308" text-anchor="middle" fill="#1e293b" font-size="10.5">one entry for EVERY block of the volume —</text>
<text x="336" y="324" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700">so the 0-valued entries ARE the free map</text>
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
<text x="625" y="246" text-anchor="middle" fill="#334155" font-size="10.5">pure payload — the pointers</text>
<text x="625" y="262" text-anchor="middle" fill="#334155" font-size="10.5">moved out of the blocks</text>
<rect x="16" y="346" width="748" height="76" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="390" y="370" text-anchor="middle" fill="#1e293b" font-size="11.5">random access to file block 3: start 20 — the table says 21, 21 says 22, 22 says 25 — three lookups in the CACHED table, then ONE disk read: block 25</text>
<text x="390" y="396" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="600">the chain did not die — it moved into memory · and the 0-valued entries ARE the free map: one table runs the whole volume</text>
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
      ? `<rect x="${x}" y="48" width="44" height="48" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">1</text>`
      : `<rect x="${x}" y="48" width="44" height="48" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#059669" font-size="11.5">${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#7c3aed" font-size="11">0</text>`
  }
  const brace = (x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="106" x2="${x2}" y2="106" stroke="#2563eb" stroke-width="1.5"/><line x1="${x1}" y1="102" x2="${x1}" y2="106" stroke="#2563eb" stroke-width="1.5"/><line x1="${x2}" y1="102" x2="${x2}" y2="106" stroke="#2563eb" stroke-width="1.5"/><text x="${cx}" y="121" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">${label}</text>`
  const mini = (y: number, placed: number[], refusedRun: boolean): string => {
    let s = ''
    for (let k = 0; k < 16; k++) {
      const x = 210 + 29 * k
      if (placed.includes(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="#7c3aed"/>`
      } else if (refusedRun && k <= 3) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#dc2626" stroke-width="1.8"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#dc2626" font-size="9.5">1</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#2563eb" stroke-width="1.2"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#1e293b" font-size="9.5">1</text>`
      } else {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#94a3b8" stroke-width="1"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#d97706" font-size="9.5">0</text>`
      }
    }
    return s
  }
  return `<svg viewBox="0 0 780 414" role="img" aria-label="The free-map ledger: a 16-block volume with free blocks 0 through 3, 7, 8, and 11 through 13 — nine free blocks in runs of 4, 2 and 3; blocks 4, 5, 6, 9, 10, 14 and 15 in use; the bit vector reads 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0. A 3-block file first-fits at blocks 0, 1 and 2, with best fit preferring the exact run 11, 12, 13. A 4-block file fits at 0 through 3, the only run that long. A 5-block file is refused: the longest run is 4, though 9 of 16 blocks are free." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the free-map ledger — a 16-block volume, 9 blocks free in three runs</text>
${strip}
${brace(22, 198, 'run 0–3 · 4 free', 110)}
${brace(330, 418, 'run 7–8 · 2 free', 374)}
${brace(506, 638, 'run 11–13 · 3 free', 572)}
<text x="390" y="143" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">the vector, read from block 0: 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0 — 9 of 16 blocks free (56 percent)</text>
<rect x="16" y="158" width="748" height="56" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="28" y="180" fill="#1e293b" font-size="11.5" font-weight="700">a 3-block file</text>
<text x="28" y="196" fill="#059669" font-size="10.5">first fit</text>
${mini(168, [0, 1, 2], false)}
<text x="684" y="186" fill="#7c3aed" font-size="12" font-weight="700">→ 0, 1, 2</text>
<text x="210" y="205" fill="#d97706" font-size="10">best fit would take the exact run — 11, 12, 13 — no fragment left behind</text>
<rect x="16" y="222" width="748" height="56" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="28" y="244" fill="#1e293b" font-size="11.5" font-weight="700">a 4-block file</text>
<text x="28" y="260" fill="#059669" font-size="10.5">first fit — the only 4-run</text>
${mini(232, [0, 1, 2, 3], false)}
<text x="684" y="250" fill="#7c3aed" font-size="12" font-weight="700">→ 0 – 3</text>
<text x="210" y="269" fill="#d97706" font-size="10">run 0–3 is the only run of length at least 4 — no choice to make</text>
<rect x="16" y="286" width="748" height="64" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="28" y="308" fill="#1e293b" font-size="11.5" font-weight="700">a 5-block file</text>
<text x="28" y="324" fill="#059669" font-size="10.5">first fit, best fit — every fit</text>
${mini(298, [], true)}
<text x="684" y="316" fill="#dc2626" font-size="12.5" font-weight="700">REFUSED</text>
<text x="210" y="338" fill="#dc2626" font-size="10.5" font-weight="600">the longest run is 4 — no run reaches 5 — though 9 of 16 blocks (56 percent) are free</text>
<rect x="16" y="358" width="748" height="40" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="390" y="383" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">6.1's witness, one level up: the blocks are there — 9 free — the contiguity is not: a 5-block request dies against runs of 4, 2 and 3</text>
</svg>`
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The FAT Echo: One Table for Every Chain' },
  {
    kind: 'para',
    text: `Linked allocation's two complaints — the walk on the disk, the pointer in the payload — have one shared root: the map is distributed, scattered across the very blocks it describes. The **file-allocation table**, FAT for short, is linked allocation with that root pulled out. A section at the start of the volume is set aside for one big table, with one entry per block, indexed by block number. The next-pointers move out of the data blocks and into the table. The data blocks revert to pure payload. The directory entry changes only in kind, not in spirit: where linked allocation stored a pointer to the first block, the FAT world stores the first block's NUMBER, and the chase now runs through the table.`,
  },
  {
    kind: 'para',
    text: `Walk it on our file. The directory says start = 20. Table entry 20 holds 21 — the number of the next block. Entry 21 holds 22; entry 22 holds 25; entry 25 holds 30; and entry 30 holds the end-of-file mark, conventionally a reserved value such as –1. Free blocks are marked by a third reserved value, conventionally 0. Direct access to file block 3 still walks a chain — nothing about the linked structure has changed — but the walk now runs through the table, and the table lives in memory. Three table lookups (20 → 21 → 22 → 25), then one disk read, against linked allocation's four disk reads. The chain did not die; it moved to cache.`,
  },
  {
    kind: 'para',
    text: `Two consequences follow, one for performance and one for structure. Performance: unless the FAT is cached, the disk head must visit the table at the volume's start and then the data block elsewhere — two seeks where one would do. So the whole win depends on the cached table, which is also why the scheme scaled as far as it did. Structure: the FAT absorbs the free map. A 0-valued entry IS a free block, so allocating a new block is finding a 0 entry and splicing it in — no separate bitmap, no separate free list. One table runs the whole volume: every file's chain and every free block, side by side.`,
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
    text: `Every method above ends its allocations with the same request: give me a free block — or, for contiguous, a run of free blocks. Like asking for a free seat, or a row of seats together. Something must track which blocks of the volume are free, and that something is the **free-space list**, a name it keeps even when it is not a list at all. The classic implementation is the **bit vector**, or **bitmap**: one bit per block, 1 for free, 0 for in use. The bitmap's whole value is that it is small enough to hold in memory and simple enough to scan with a machine's word instructions. A word of all-zero bits is 32 or 64 allocated blocks dismissed in one test, and the first 1-bit in the first non-zero word is the first free block, its position pure arithmetic.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The bit vector (bitmap)',
    text: `The free-space map as one bit per block: 1 marks a free block, 0 marks a block in use. In five-year-old words: a long row of light switches, one switch per block — switch on means free, switch off means taken. Finding the first free block, or the first run of n consecutive free blocks, is a scan of the vector — fast in memory, expensive if the vector must be read from the disk for every decision, which is why the bitmap is held in RAM and written back to the store only occasionally, for recovery's sake.`,
  },
  {
    kind: 'para',
    text: `Now walk our own volume — a small teaching volume of exactly 16 blocks, chosen so that every step fits in your head. Nine blocks are free, in three runs: blocks 0–3 (four free), blocks 7–8 (two), and blocks 11–13 (three). The other seven — blocks 4, 5, 6, 9, 10, 14 and 15 — belong to files. Read as a string of bits from block 0, the vector is 1111 000 11 00 111 00 — two bytes on a real machine. Now the requests, each judged against this same map. A three-block file, first fit: scan from block 0, find the run 0–3 of length 4, which is at least 3 — place at 0, 1, 2. Best fit scans the same map and prefers the exact run, 11, 12, 13, which leaves no fragment behind. A four-block file fits too, at 0–3, the only run that long. A five-block file fits nowhere: the longest run is 4, and the request dies with nine blocks free.`,
  },
  {
    kind: 'para',
    text: `Sit on that refusal, because it is 6.1's witness replayed at the map's level. The volume is 56 percent free — more than half empty — and a five-block contiguous request still fails, because the free space lies in runs of 4, 2 and 3. That is external fragmentation in its purest file-system form, and it is why pure contiguous allocation did not survive: the disease is not in the policy but in the demand for neighbours. Linked and indexed allocation never make this request — any five free blocks would serve them. That is the second half of the census, and the bitmap's refusal is precisely the pressure that pushed file systems toward them.`,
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
      { label: 'Count the blocks', formula: `2^{40} / 2^{12} = 2^{28}`, explanation: 'The volume holds 2 to the 40 bytes of store, cut into little blocks of 2 to the 12 bytes each — 2 to the 28 blocks in all.' },
      { label: 'One bit per block', formula: `2^{28} \\text{ bits}`, explanation: 'The bitmap spends exactly one bit on each block, free or used — one tick on the checklist per block — so the map is 2 to the 28 bits.' },
      { label: 'Convert to bytes', formula: `2^{28} / 8 = 2^{25}`, explanation: 'Eight bits to the byte, as always: 2 to the 25 bytes of bitmap.' },
      { label: 'Read the size', explanation: '2 to the 25 bytes is 32 MiB — one bit of map for every 4 KiB of store. Small enough to keep in memory, always.' },
    ],
    result: `A 1-TiB volume at 4-KiB blocks needs $2^{25}$ bytes = 32 MiB of bitmap — small enough to live in memory (the bitmap's whole value), and written back to the store only occasionally.`,
  },
  { kind: 'formula', name: 'The bitmap size', latex: `\\text{bitmap bits} = \\frac{\\text{volume bytes}}{\\text{block size}}`, note: `One bit per block: a 1-TiB volume at 4-KiB blocks costs $2^{25}$ bytes = 32 MiB of free map.` },
  {
    kind: 'para',
    text: `The bitmap is not the only free map, and its honesty is that it must live in memory. The alternative spends the free blocks themselves on the bookkeeping: the linked free list threads every free block into a chain, with a cached pointer to the first free block, and each free block holding the address of the next. No memory footprint, no size problem — but a traversal costs a device read per block, which is why traversals are rare: allocation usually takes just the head, one block, one read. Two refinements soften even that. Grouping banks the addresses of n free blocks inside the first free block, so a single read yields n candidates. And counting records free space as (address, length) pairs — a free map of extents rather than blocks — which pairs naturally with extent allocation, shrinks the list when runs are long, and is often kept in a balanced tree. And one volume needs none of it: a FAT volume's 0-valued entries are already the free map, free of charge, because the allocation table visits every block anyway.`,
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
    text: `Now the front door. 7.1 drew the split everything here stands on: the NAME lives in the directory — a mapping from name to inode number — and everything else, the size, the timestamps, the protection, the block pointers, lives in the inode. The directory is therefore a table of (name, inode) pairs. And the census of its implementations is a census of table lookups, because the operations hammer it: search (every open begins here), create, delete, list, and rename. Rename, 7.1 noted, is the cheapest operation in the file system — edit one entry, touch nothing else. It is cheap precisely because the name lives in exactly one place.`,
  },
  {
    kind: 'para',
    text: `The **linear list** is the obvious implementation: one entry per (name, inode) pair, searched front to back — like finding a name by reading a guest list from the top. It is simple to program and painful to run. A lookup is a linear scan, on average half the entries, and a directory users notice being slow is a directory users complain about. So the entries are kept SORTED, buying binary search at the price of shuffling entries on every insert and delete. Deletion leaves holes that must be managed: mark the entry unused, thread it onto a list of free entries, or compact by copying the last entry into the gap. Sorting pays one more dividend: the listing comes out in order with no separate sort step.`,
  },
  {
    kind: 'para',
    text: `The **hash table** attacks the lookup directly: keep the linear list, but add a hash structure that turns the name into a position — a pointer straight to the entry, like a coat-check ticket that says which hook your coat is on. Average lookup drops to constant time, insertion and deletion stay straightforward, and the first honesty is the collision: two names that hash to the same slot must be told apart, usually by chaining the colliding entries into a short list at that slot. The deeper honesty is the fixed size: the hash function's arithmetic depends on the table's size, so a table that fills up cannot simply grow — it must be rebuilt at the new size with a new function, every entry rehashed. The chained-overflow variant softens this: each slot is a linked list, and the table grows its chains instead of rebuilding — a trade of a slower worst case for no reorganization.`,
  },
  {
    kind: 'para',
    text: `Whichever table wins, the performance layer is the same: the **dentry cache**, the memory cache of resolved directory entries — name-to-inode results from recent lookups, held so that the second reference to a name costs no table search at all. Directory information is used constantly, because every path walk consults a directory once per component. So caching it is not an optimization bolted on late; it is the difference between a file system that feels instant and one that feels like disk. The reader who hears 6.2 in this is hearing correctly: the dentry cache is the translation look-aside buffer's arithmetic, one level up — cache what is used repeatedly, and price the average by the hit ratio.`,
  },
  {
    kind: 'para',
    text: `But the census so far hides an assumption: that each name maps to one inode, one file, one place in a tree. The tree is the story — a root, subdirectories within it, a unique absolute path for every file, relative paths measured against a current directory — and it is the story every path-walking algorithm is written against. It is also, the moment sharing enters, a lie. A **hard link**, which 7.1 defined as a second directory entry pointing at an inode that already has a name, breaks the tree. Drawn honestly, the structure is a directed acyclic graph, a **DAG**. And the audit of what that costs — deletion above all — is where this lesson finishes.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'file allocation table (FAT)', def: 'linked allocation with the next-pointers pulled out of the data blocks into one volume-wide table, indexed by block number; 0-valued entries mark free blocks, and an end-of-file value ends each chain. The chain survives — it just moved into memory.' },
      { term: 'bit vector (bitmap)', def: 'the free-space map as one bit per block — 1 free, 0 in use, like a row of light switches; runs of free blocks are found by scanning.' },
      { term: 'free-space list', def: `whatever structure records the volume's free blocks — bitmap, chain of free blocks, grouped addresses, or (address, length) runs — despite the name, often not a list. Its one job: answer “which blocks are free?” fast.` },
      { term: 'directory', def: 'the table of (name, inode number) pairs mapping the names users think in onto the inodes the file system thinks in — the phone book of the file system.' },
      { term: 'dentry cache', def: 'the in-memory cache of resolved directory entries — recent name-to-inode results — so repeated lookups cost no table search at all.' },
    ],
  },
]

// ==================== seat 72 — part-os72-c.ts ====================

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part C (last third):
// the DAG honesty (two paths to one inode, the link-count guard), the
// close, the quiz (key V-OS72: [1, 0, 2, 3, 4]) and the exercises.
// Solution figures: THE DIRECTORY COMPARE (linear list vs hash table,
// the dentry cache) and THE DAG WITNESS (two paths, one inode).
// =====================================================================

// Solution figure — the directory census: linear list, hash table, dentry.
function os72DirectoryCompareSvg(): string {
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
  const names = ['atlas.dat', 'brief.md', 'core.bin', 'delta.csv', 'ledger.dat', 'notes.txt']
  let rows = ''
  for (let i = 0; i < 6; i++) {
    const y = 76 + 26 * i
    const hot = names[i] === 'ledger.dat'
    rows += `<rect x="52" y="${y}" width="302" height="24" fill="${hot ? '#e2e8f0' : 'none'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1}"/><text x="62" y="${y + 16.5}" fill="#1e293b" font-size="11"${hot ? ' font-weight="700"' : ''}>${names[i]}</text><text x="340" y="${y + 16.5}" text-anchor="end" fill="#059669" font-size="10">→ inode</text>`
  }
  let slots = ''
  for (let k = 0; k < 6; k++) {
    const x = 436 + 52 * k
    const cx = x + 20
    const hot = k === 4
    slots += `<rect x="${x}" y="104" width="40" height="26" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="121" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">${k}</text>`
  }
  const chip = (cx: number, y: number, label: string, hot: boolean): string =>
    `<rect x="${cx - 44}" y="${y}" width="88" height="22" rx="4" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="${y + 15}" text-anchor="middle" fill="#1e293b" font-size="10"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const down = (cx: number, y1: number, y2: number, hot: boolean): string =>
    `<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2 - 5}" stroke="${hot ? '#7c3aed' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(cx, y2, 0, 1, hot ? '#7c3aed' : '#d97706')}`
  return `<svg viewBox="0 0 780 410" role="img" aria-label="The directory census. Left: the linear list — six (name, inode) entries kept sorted, atlas.dat through notes.txt, with the lookup a front-to-back scan of O(n), improved to binary search once sorted. Right: the hash table — the name hashes to a slot which points at the entry, average O(1), with a collision on brief.md and notes.txt chained at one slot. Below both: the dentry cache, holding recent name-to-inode results in memory." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the directory census — linear list against hash table, the dentry cache above both</text>
<rect x="20" y="44" width="350" height="254" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="195" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the linear list — (name, inode) entries, kept sorted</text>
<line x1="36" y1="76" x2="36" y2="198" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(36, 204, 0, 1, '#d97706')}
<text x="44" y="90" fill="#d97706" font-size="9.5">the scan</text>
${rows}
<text x="195" y="248" text-anchor="middle" fill="#d97706" font-size="10.5">lookup = a front-to-back scan, O(n) — on average half the entries</text>
<text x="195" y="266" text-anchor="middle" fill="#1e293b" font-size="10.5">kept sorted → binary search, O(log n) — but inserts shuffle</text>
<text x="195" y="284" text-anchor="middle" fill="#334155" font-size="10.5">deletion leaves holes — mark, thread, or compact</text>
<rect x="410" y="44" width="350" height="254" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="585" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the hash table — the name hashes to a slot</text>
<text x="585" y="88" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="600">h(ledger.dat) → slot 4 → the entry · average O(1)</text>
${slots}
${down(456, 130, 148, false)}
${down(508, 130, 148, false)}
${down(560, 130, 148, false)}
${down(612, 130, 148, false)}
${down(664, 130, 148, true)}
${chip(456, 150, 'atlas.dat', false)}
${chip(508, 150, 'brief.md', false)}
${chip(560, 150, 'core.bin', false)}
${chip(612, 150, 'delta.csv', false)}
${chip(664, 150, 'ledger.dat', true)}
${chip(508, 176, 'notes.txt', false)}
<text x="508" y="172" text-anchor="middle" fill="#d97706" font-size="9">↳ chained</text>
<text x="716" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">·</text>
<text x="585" y="214" text-anchor="middle" fill="#d97706" font-size="10">a collision — two names, one slot: a short chain, told apart by name</text>
<text x="585" y="248" text-anchor="middle" fill="#1e293b" font-size="10.5">average lookup O(1) · insertion and deletion straightforward</text>
<text x="585" y="266" text-anchor="middle" fill="#334155" font-size="10.5">fixed size: grow the table → a new hash function → rehash all</text>
<text x="585" y="284" text-anchor="middle" fill="#059669" font-size="10.5">chained overflow: the slots grow chains instead of rebuilding</text>
<rect x="20" y="310" width="740" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="390" y="330" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the dentry cache — the performance layer above EITHER table</text>
<text x="390" y="350" text-anchor="middle" fill="#334155" font-size="11">name → inode results from recent lookups, held in memory — the second reference to a name costs no search at all</text>
<text x="390" y="368" text-anchor="middle" fill="#1e293b" font-size="11">every path walk consults a directory per component — cache what is used repeatedly: 6.2’s TLB arithmetic, one level up</text>
<text x="390" y="386" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="600">hit → served from memory · miss → the table underneath pays the search</text>
</svg>`
}

// Solution figure — the DAG witness: two paths, one inode, the guard.
function os72DagWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (dx / len) * 7}" y2="${y2 - (dy / len) * 7}" stroke="${color}" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, color)}`
  }
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  return `<svg viewBox="0 0 780 456" role="img" aria-label="The DAG witness. The root directory branches to team and audit; both directories hold an entry named ledger.dat, and both entries point at ONE shared inode with link count 2 — one size, one set of block pointers, claiming blocks 20, 21, 22, 25 and 30 once. The link-count guard: deleting one entry takes the count 2 to 1 and the file stays alive; deleting the last entry takes it 1 to 0 and only then do the blocks return to the free map. Hard links to directories are forbidden, because an upward link would close a cycle; a symbolic link is a separate small file holding a path — safe, but it dangles when the target dies." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the DAG witness — two paths, one inode, the link-count guard</text>
${box(330, 44, 120, 32, '#e2e8f0', '#2563eb', '1.5')}
<text x="390" y="64" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the root /</text>
${arrow(350, 78, 240, 102, '#d97706')}
${arrow(430, 78, 540, 102, '#d97706')}
${box(150, 106, 130, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="215" y="125" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="600">team /</text>
${box(500, 106, 130, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="565" y="125" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="600">audit /</text>
${arrow(200, 138, 180, 160, '#d97706')}
${arrow(580, 138, 600, 160, '#d97706')}
${box(118, 162, 130, 30, '#e2e8f0', '#7c3aed', '1.8')}
<text x="183" y="181" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
${box(532, 162, 130, 30, '#e2e8f0', '#7c3aed', '1.8')}
<text x="597" y="181" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
<text x="390" y="182" text-anchor="middle" fill="#059669" font-size="11">two directory ENTRIES — two names, one file</text>
${arrow(195, 194, 325, 220, '#7c3aed')}
${arrow(585, 194, 455, 220, '#7c3aed')}
${box(310, 216, 160, 58, '#e2e8f0', '#7c3aed', '2')}
<text x="390" y="236" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the ONE shared inode</text>
<text x="390" y="254" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">link count = 2</text>
<text x="390" y="270" text-anchor="middle" fill="#059669" font-size="10">size · timestamps · the block pointers</text>
${arrow(390, 276, 390, 296, '#2563eb')}
${box(290, 300, 200, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="390" y="319" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">blocks 20, 21, 22, 25, 30</text>
<text x="390" y="350" text-anchor="middle" fill="#059669" font-size="10.5">one set of blocks — claimed once, seen from two doors</text>
<rect x="16" y="300" width="256" height="118" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="144" y="318" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">why directories may not be hard-linked</text>
<text x="28" y="338" fill="#059669" font-size="9.5">a link pointing upward closes a cycle —</text>
<text x="28" y="354" fill="#059669" font-size="9.5">an unmarked traversal never terminates</text>
<text x="28" y="374" fill="#dc2626" font-size="9.5" font-weight="700">hard links to directories: FORBIDDEN</text>
<text x="28" y="392" fill="#dc2626" font-size="9.5">the DAG stays acyclic by decree</text>
<text x="28" y="408" fill="#334155" font-size="9.5">a symlink holds a PATH — but dangles</text>
<rect x="508" y="300" width="256" height="118" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="636" y="318" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the link-count guard</text>
<text x="520" y="338" fill="#1e293b" font-size="10">link the second name: count 1 → 2</text>
<text x="520" y="356" fill="#334155" font-size="10">rm one entry: 2 → 1 · the file ALIVE</text>
<text x="520" y="376" fill="#dc2626" font-size="10" font-weight="700">rm the last entry: 1 → 0 · blocks FREED</text>
<text x="520" y="396" fill="#7c3aed" font-size="10" font-weight="600">freed at ZERO — never before</text>
<text x="520" y="412" fill="#059669" font-size="9.5">zero is the only door to the free map</text>
<text x="390" y="442" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">sharing is not copying — one edit through either path is visible through the other: one inode, one truth</text>
</svg>`
}

export const blocks72c: Block[] = [
  {
    kind: 'para',
    text: `The audit, concretely. Two programmers share a project, and the project’s ledger should appear in both of their directories without being copied — a copy would fork, and the two would drift apart silently, like two friends keeping two different copies of the same diary. The **hard link** does it honestly: /team/ledger.dat and /audit/ledger.dat are two entries, in two directories, pointing at ONE inode. The inode’s link count — the number of directory entries that claim it — goes from 1 to 2. There is still one file: an edit through either name is visible through the other, because there is nothing to synchronize. The file in two places at once is one set of blocks and one metadata box, seen from two doors.`,
  },
  {
    kind: 'para',
    text: `Deletion is where the DAG bites. In a tree, deleting an entry means the file is gone — its blocks return to the free map. In a DAG, deleting /team/ledger.dat must NOT free the blocks: /audit still points at them. The guard is the link count. Deleting an entry decrements it, 2 → 1; the blocks return to the free map only when the count reaches 0. Run the audit backwards to see what the guard prevents: without it, deleting one path would leave the other pointing into blocks the free map had already handed to a new file, and reads through the surviving path would return a stranger’s data. The count is one integer doing the work of a ledger of references — the same trick reference counting does for memory, and 7.4’s crash machinery will lean on this very bookkeeping.`,
  },
  {
    kind: 'para',
    text: `Two more honesties complete the audit. Traversal: utilities that walk the whole file system — backup, quota, search — must not visit a shared subtree twice, so the DAG is walked with visited-marks, or the backup doubles the file and the quota counts it twice. Cycles: a hard link pointing at a directory above itself would close a loop, and an unmarked traversal would not terminate — which is why systems forbid hard links to directories outright; the acyclic in DAG is enforced, not assumed. And the alternative: the **symbolic link** avoids the DAG entirely, because it is a separate small file whose CONTENT is a path — the graph stays a tree with a few leaf-side notes on it — but it pays with the dangling reference: delete the target, and the symlink points at a name that no longer resolves. Hard link: shared ownership, a count to guard it. Symlink: an arrow that can outlive its target. Both are honest; they price differently.`,
  },
  {
    kind: 'example',
    title: 'Illustration 3. The DAG, audited',
    steps: [
      `Take the witness: two entries — /team/ledger.dat and /audit/ledger.dat — both pointing at one inode; the link count reads 2.`,
      `So, audit the sharing first: one inode, one size, one set of block pointers — blocks 20, 21, 22, 25, 30 claimed once, not twice — so an append through either path updates the one size both paths see.`,
      `Now delete /team/ledger.dat: the entry goes, the count decrements 2 → 1, and nothing else happens — the blocks stay allocated, and /audit’s file is untouched.`,
      `Now delete /audit/ledger.dat: the count 1 → 0 — no entry claims the inode — so the inode and its blocks return to the free map.`,
      `Check the guard’s edge: had the first deletion freed the blocks, the second path would now read a stranger’s file; the count exists to make that impossible.`,
      `Hence the census: the directory graph is a tree made DAG by hard links; the link count is the guard; cycles are prevented by refusing hard links to directories.`,
    ],
    answer: `delete one path: count 2 → 1, the file alive under the other; delete the other: 1 → 0, the blocks freed — the guard holds.`,
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One integer guarding a DAG',
    text: `The link count is the cheapest possible reference ledger: increment on link, decrement on delete, free at zero. In five-year-old words: a tally of how many name-tags hang on one toy — only when the last tag comes off does the toy get put away. It is also the reason the tree-to-DAG step is safe at all — without it, shared files would need a full list of the paths that reference them, searched on every delete. Compare 7.1’s definition: the data dies only when the count reaches zero AND no process holds the file open. That one integer is the last guard standing between a DAG and its deletion disasters.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'hard link', def: `a second directory entry pointing at an inode that already has a name — the link count rises, and one file now has two paths; deletion decrements the count, and the blocks die only at zero. One toy, two name-tags.` },
      { term: 'acyclic-graph directory (DAG)', def: `what the directory tree becomes once hard links share files: one file may have several absolute paths, and traversal must mark what it has visited, like checking off rooms already cleaned.` },
      { term: 'symbolic link', def: `a separate small file whose content is a path — a signpost, not the toy itself; it avoids making the tree a DAG, but it dangles if the target is deleted.` },
    ],
  },
  { kind: 'heading', text: 'The Arrangement, Priced' },
  {
    kind: 'para',
    text: `Stand back and read the seat whole. 7.1 gave the inode its pointers and left the question: pointers to what, arranged how? The answer is a policy choice with a price list. Contiguous: arithmetic for lookup, minimal motion on the device, and 6.1’s disease plus the size guess. Linked: freedom of placement and growth, and a walk for every direct access. Indexed: direct access restored by concentrating the map, taxed on small files and laddered for large ones — 6.2’s page tables one level up. The FAT: the linked method’s map pulled into one cached table, which doubled as the free map and outlived its century. The bitmap: the free map as one bit per block, first fit scanning it — and refusing five blocks at nine free. The directory: names to numbers, linear or hashed, cached in the dentry layer, and honest enough to admit that sharing turns the tree into a DAG guarded by a count.`,
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: two repeat marks from this seat',
    text: `The allocation trades arrive as census comparisons — which method makes random access arithmetic, which fragments externally, where each method keeps its map, what a small file pays under indexing. The bitmap walk arrives with numbers: given a bit vector and a request size, place it first fit and best fit, then say whether it fits at all. Practice until the refusal no longer surprises: our 16-block map, runs of 4, 2 and 3, places a 3-block file at 0, 1, 2 (best fit: 11, 12, 13), a 4-block file at 0–3, and refuses a 5-block request outright — 9 free blocks notwithstanding. Both marks are numerical, which is why the papers return to them.`,
  },
  {
    kind: 'para',
    text: `What this seat has not yet done is move a byte. Every structure priced here — the extent, the chain, the index, the bitmap, the dentry — is a map of where bytes WILL go; the act of writing them, through the page cache, out the block layer and past a scheduler queueing the device, is 7.3’s ground. And the write path will meet this seat’s ledger again almost immediately: an append touches the data block, the free map and the size — writes that a crash can split apart, which is exactly the crash-consistency problem that 7.4’s journal exists to solve. The arrangement is priced. The motion starts next.`,
  },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Under which allocation method is a direct access to file block i pure arithmetic — no map consulted, no pointer followed?',
      options: [
        'Linked — each block’s pointer names file block i directly',
        'Contiguous — file block i lives at start + i, and the directory already holds the start',
        'Indexed — the index block computes the address of file block i by formula',
        'The FAT — table entry i holds the address of file block i, computed on the fly',
        'All three — every method locates file block i with a single operation',
      ],
      answer: 1,
      explain: `The contiguous pair (start = 20, length = 5) is the whole map: file block i lives at start + i — 20 + 3 = 23 — one addition, nothing on the disk consulted. Option 0 mistakes the chain for a directory: linked pointers name the NEXT block, and reaching block i means following them one read at a time. Option 2 is close but wrong in kind — indexed allocation READS entry i out of the index block, a lookup rather than arithmetic, and pays a second read for the data. Option 3 misreads the FAT’s rows: the table is indexed by block number and each entry names the next block of a chain, so entry i is not file block i, and the chain still gets walked. Option 4 is the census’s point exactly reversed — only contiguous makes random access free; linked walks and indexed looks up.`,
    },
    {
      q: 'A contiguous-allocation file system holds a 16-block volume whose free map shows runs 0–3, 7–8 and 11–13 — 9 free blocks in all. A request arrives for a 5-block extent. What does the allocator answer?',
      options: [
        'Refused — the longest free run is 4, though 9 of 16 blocks are free',
        'Placed at blocks 0–4 — first fit takes the first five free blocks it meets',
        'Placed at blocks 11–15 — the last free run stretches to the volume edge',
        'Placed by stitching runs 0–3 and 7–8 — the allocator may combine free runs',
        'Placed anywhere at all — five free blocks serve, wherever they lie',
      ],
      answer: 0,
      explain: `The runs are 0–3 (length 4), 7–8 (2) and 11–13 (3); the longest is 4, and a contiguous request needs ONE run of length 5 — so it is refused with 9 of 16 blocks (56 percent) free: external fragmentation at the free-map level, 6.1’s disease one level up. Option 1 invents a run that does not exist — block 4 is in use, so the run 0–3 ends at four blocks, and first fit needs five free NEIGHBOURS, not five free blocks. Option 2 misreads the tail: the last free run is 11–13, three blocks; 14 and 15 are allocated. Option 3 describes compaction, not placement — free runs are separated by live data, and combining them means moving files, which is the expensive cure, not the allocator’s job. Option 4 smuggles in the second half of the census: for linked or indexed allocation any five free blocks would serve — but the question asks for a contiguous extent.`,
    },
    {
      q: 'What, precisely, does the file-allocation table change about linked allocation?',
      options: [
        'It makes random access arithmetic — the table computes file block i directly',
        'It removes the chain altogether — blocks are found through one pointer array per file',
        'It pulls the pointers out of the data blocks into one cached table — the chain survives, but the walk runs through memory, not the disk',
        'It doubles the pointers — each block carries forward and backward links for reliability',
        'It stores the file’s name and relative block number inside every block, so lost blocks can identify their owner',
      ],
      answer: 2,
      explain: `The FAT’s single move is a relocation of the map: the next-pointers leave the data blocks and live in one table at the volume’s start, indexed by block number. The chain survives — finding file block 3 still walks 20 → 21 → 22 → 25 — but through the cached table rather than block-by-block disk reads, and the data blocks revert to pure payload. Option 0 overstates: only contiguous allocation makes lookup arithmetic; the FAT still walks a chain, just a cached one. Option 1 describes indexed allocation — the method that replaces the chain with one pointer array per file. Option 3 describes the doubly linked reliability fix, which stays inside the data blocks and doubles the pointer tax. Option 4 names a real diagnostic remedy for linked allocation’s lost-pointer problem — block name and relative number inside each block — but it is a patch, not the FAT’s move.`,
    },
    {
      q: 'A directory is implemented as a linear list of (name, inode) entries, kept sorted. What does the sorted order buy, and what does it cost?',
      options: [
        'Constant-time lookup — sorting makes every entry directly addressable',
        'Nothing — sorted or not, the search is a full linear scan',
        'Constant-time inserts — sorted order makes appends free',
        'Binary search — lookup in O(log n) — at the price of shuffling entries on every create and delete',
        'Collision handling — sorted order separates names that hash alike',
      ],
      answer: 3,
      explain: `Sorting buys binary search: a sorted list of n entries is probed in O(log n) instead of O(n), and the listing comes out in order with no separate sort — but every create and delete must now find the slot and move entries to keep the order, and deletions leave holes that are marked, threaded or compacted. Option 0 promises direct addressing that sorting cannot give — constant time is the hash table’s claim. Option 1 denies the binary search that is the entire point of keeping the list sorted. Option 2 has the cost backwards: an insert into a sorted list must find its position and shift everything after it — sorting makes insertion dearer, not cheaper. Option 4 mixes implementations: collisions belong to the hash table, where two names hash to one slot; a sorted list never collides, it only searches.`,
    },
    {
      q: 'Two directory entries — /team/ledger.dat and /audit/ledger.dat — name the same inode, whose link count is 2. The /team entry is deleted. What happens?',
      options: [
        'The file is destroyed — a deleted path means deleted data',
        'The file survives but becomes read-only — half its names are gone',
        'The remaining entry is converted into a symbolic link pointing at the old path',
        'The link count stays at 2 — the count changes only when the data is written',
        'The link count drops to 1; the file and its blocks stay fully alive under /audit; only when the count reaches 0 do the blocks return to the free map',
      ],
      answer: 4,
      explain: `The link count is the guard: deleting one entry decrements it (2 → 1) and nothing else happens — the inode, its data and its blocks stay fully alive under the surviving path, and only the count reaching 0 returns the blocks to the free map. Option 0 applies the tree’s rulebook to a DAG — the entry is a reference, not the file, and the file dies with its last reference. Option 1 invents a protection change: removing a path touches the count, not the permissions. Option 2 describes a conversion no system performs — the surviving hard link is already a first-class name for the inode, not a pointer to a path (that is what a symbolic link is). Option 3 denies the guard’s whole job — the count tracks references, so every deletion updates it, and a count left stale at 2 would leak the blocks forever when the last name goes.`,
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Reach file block 3, priced three ways. Our file ledger.dat is stored three ways: contiguous as the run (start = 20, length = 5); linked as the chain 20 → 21 → 22 → 25 → 30; indexed with the index block [20, 21, 22, 25, 30] held in memory. Count the device reads for one direct access to file block 3 under each method, and say what each read is for.',
          solution: [
            'Take contiguous: file block 3 sits at 20 + 3 = 23 — pure arithmetic, no map read — so the only device read is block 23 itself: 1 read.',
            'Now linked: the pointers ride inside the data blocks, so the walk must READ every block that carries a pointer — read 20 (its pointer says 21), read 21 (pointer 22), read 22 (pointer 25), then read 25, the data: 4 reads, three of them pure map traffic.',
            'So, indexed with the index block in memory: entry 3 is consulted from memory — 0 device reads for the map — and names block 25: 1 device read.',
            'Check the uncached variant: if the index block lives on the disk, it is read first and then block 25 — 2 reads.',
            'Hence the ladder: contiguous 1, indexed 1 cached (2 uncached), linked 4 — the cost of the walk is the address of the map.',
          ],
          answer: 'contiguous: 1 read (block 23, found by arithmetic); linked: 4 reads (20, 21, 22, then 25); indexed: 1 read with the index cached, 2 if the index block must be read first.',
        },
        {
          q: 'The bitmap, walked cold. A volume of 16 blocks reports 9 free blocks in the runs 0–3, 7–8 and 11–13. (a) Place a 3-block file first fit. (b) Where would best fit place it, and why? (c) Place a 4-block file. (d) Can a 5-block file be placed? Justify the refusal with arithmetic.',
          solution: [
            'Take the map as bits, block 0 first: 1111 000 11 00 111 00 — free where the bit is 1, used where it is 0.',
            'So, (a) first fit scans from block 0: the run 0–3 has length 4, and 4 is at least 3 — place at blocks 0, 1, 2, leaving block 3 as a fragment of length 1.',
            'Now (b): best fit scans ALL runs and keeps the smallest sufficient one — the run 11–13 has length exactly 3 — place at 11, 12, 13, leaving no fragment behind.',
            'Now (c): the 4-block file needs a run of length 4 — only 0–3 qualifies — place at 0–3.',
            'Now (d): the 5-block file needs a run of 5; the runs are 4, 2 and 3, longest 4 — REFUSED.',
            'Check the totals: 9 of 16 blocks free — 56 percent — and the request still dies.',
            'Hence the exam reflex: first fit takes the first sufficient run, best fit the smallest sufficient run, and the refusal is always the longest run against the request.',
          ],
          answer: '(a) 0, 1, 2; (b) 11, 12, 13 — the exact fit, no fragment; (c) 0–3, the only 4-run; (d) refused — the longest run is 4, the request 5, though 9 of 16 blocks are free.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The FAT chain, walked and grown. A volume’s directory holds ledger.dat with start = 20; the FAT reads FAT[20] = 21, FAT[21] = 22, FAT[22] = 25, FAT[25] = 30, FAT[30] = end-of-file, and 0 marks a free entry. (a) List the file’s blocks in order. (b) With the table cached in memory, how many disk reads serve a direct access to file block 3? (c) The file appends one block — describe exactly how the table changes.',
          solution: [
            'Take the chase from the directory: start 20, and each entry names the block that follows — 20, 21, 22, 25, 30, ending at the end-of-file mark.',
            'So, (a) the file is five blocks, in order 20, 21, 22, 25, 30.',
            'Now (b): file block 3 is the fourth block, 25. The walk runs 20 → 21 → 22 → 25 through the CACHED table — no disk reads for the hops — and then reads block 25 once: 1 disk read, against linked allocation on the disk at 4.',
            'Now (c): the append scans the FAT for a 0-valued entry — a free block — and splices: the old end-of-file entry FAT[30] is overwritten with the new block’s number, and the new block’s entry receives the end-of-file mark.',
            'Check the invariants: the chain still starts at 20, still ends at exactly one end-of-file entry, and one 0 has left the free map — the accounting balances.',
            'Hence the FAT’s double life: it is the file’s chain AND the volume’s free map, which is why a FAT volume needs no separate bitmap.',
          ],
          answer: '(a) 20, 21, 22, 25, 30; (b) 1 disk read — the hops run in the cached table; (c) find a 0 entry, write its number into FAT[30], write the end-of-file mark into the new entry.',
        },
        {
          q: 'Price the small-file tax. With 4-KB blocks and 4-byte pointers (the reference geometry), compare the map overhead for a one-block file under linked and under indexed allocation; then explain how the combined scheme — the inode ladder of 7.1 — refunds the tax.',
          solution: [
            'Take the one-block file: exactly one 4-KB data block, whatever the method.',
            'So, linked: the block carries one 4-byte pointer (the last block carries the end mark) — 4 bytes out of 4,096, about 0.1 percent.',
            'Now indexed: the file must own a whole index block — 4 KB holding 1,024 pointer slots, of which exactly 1 is used: 1,023 slots idle.',
            'Check the ratio: 4 bytes against 4,096 — a thousand-to-one tax on the same file.',
            'Hence the combined scheme: fold the first pointers INTO the inode — 12 direct pointers cover 48 KB with no separate index block — and go to indirect blocks only when the file grows past them: 7.1’s ladder is the small-file tax, refunded.',
          ],
          answer: 'linked: 4 bytes per block, about 0.1 percent; indexed: one whole 4-KB index block for a single used slot (1,023 idle) — a thousand-to-one; the combined scheme keeps 12 direct pointers (48 KB) in the inode and pays indirect blocks only on growth.',
        },
        {
          q: 'The directory, priced two ways. A directory must support search on every open, plus create, delete, list and rename. Price the linear list and the hash table against these operations; say where the dentry cache sits and what it changes; and name each structure’s honest weakness.',
          solution: [
            'Take the linear list: one (name, inode) entry per file; search is a front-to-back scan — O(n), on average half the entries — and every open pays it.',
            'So, sort the list: binary search drops lookup to O(log n), and listing comes out in order for free — but create and delete now shuffle entries to keep the order, and deletion leaves holes that must be marked, threaded or compacted.',
            'Now the hash table: the name hashes to a slot that points into the entries — average lookup O(1), insertion and deletion straightforward.',
            'Now its honesty: collisions — two names, one slot — are chained into a short list told apart by name; and the table size is baked into the hash function, so growth means rebuilding at the new size, every entry rehashed (chained overflow grows chains instead, at a slower worst case).',
            'Check the dentry cache: it sits in memory ABOVE either table, holding name → inode results from recent lookups — the second reference to a name costs no table search at all, whichever table is underneath.',
            'Hence the trade: the list is simple and slow, the hash fast and rigid, and the cache makes either feel instant for hot names — 6.2’s TLB arithmetic, one level up.',
          ],
          answer: 'linear list: O(n) scan, O(log n) once sorted, at the cost of shuffles on create and delete; hash table: O(1) average with chained collisions and a rebuild-to-grow honesty; the dentry cache rides above both, caching lookups in memory.',
          figures: [
            {
              caption: 'The directory census side by side: the linear list — six sorted (name, inode) entries, the front-to-back scan, binary search once sorted, holes on deletion; the hash table — the name hashes to a slot pointing into the entries, with the collision on brief.md and notes.txt chained; the dentry cache above both, holding recent name → inode results in memory.',
              svg: os72DirectoryCompareSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The compaction question. Against the 16-block map (free runs 0–3, 7–8, 11–13), a 5-block contiguous request has just been refused. (a) Explain the refusal in one sentence of arithmetic. (b) The administrator copies every file off the volume and copies them back packed; what does the free map read afterwards? (c) Why do production systems refuse to do this routinely, and what did file systems do instead?',
          solution: [
            'Take the refusal\'s arithmetic: 9 blocks free in total, but the longest single run is 4 — and a contiguous request needs one run, not a sum.',
            'So, (b): the volume holds 7 used blocks; packed back contiguously they occupy blocks 0–6, and the free map reads ONE run — blocks 7–15 — 9 free blocks in a single piece, ready to serve an extent of 9.',
            'Now (c): compaction copies the whole volume — for large volumes, hours of I/O — and the classic systems demanded it offline, the volume unmounted; production machines cannot afford the pause.',
            'Check what history did instead: stop demanding contiguity — linked and indexed allocations never need compaction, because any free block serves — and keep contiguity only in miniature, as small extents, where each run is short enough that a fit is usually found.',
            'Hence the design lesson: the refusal was never the map\'s fault; it was contiguity\'s — and the industry chose to stop asking for neighbours rather than to keep repacking the store.',
          ],
          answer: '(a) longest run 4, request 5 — refused with 9 blocks free; (b) 7 packed blocks at 0–6, the free map one run: blocks 7–15; (c) hours of offline I/O — so allocation went scatter-tolerant, with contiguity kept only as small extents.',
        },
        {
          q: 'The DAG, audited. /team/ledger.dat and /audit/ledger.dat are hard links to one inode whose link count is 2 and whose blocks are 20, 21, 22, 25, 30. Walk the audit: what one edit through one path does, what deleting each path does, why traversal must mark visits, and why hard links to directories are forbidden while symlinks to directories are fine.',
          solution: [
            'Take the witness: two entries, one inode — the count reads 2, and the five blocks are claimed once, not twice.',
            'So, an edit through either path: one inode, one size — an append through /team is instantly visible through /audit, because there is nothing to synchronize.',
            'Now delete /team/ledger.dat: the entry goes, the count 2 → 1 — the blocks stay allocated, and /audit\'s file is untouched.',
            'Now delete /audit/ledger.dat: the count 1 → 0 — no entry claims the inode — the inode and its blocks return to the free map.',
            'Check traversal: a whole-file-system walk (backup, quota) must mark visited inodes, or the shared file is counted twice.',
            'Now the cycle question: a hard link to a directory above it would close a loop, and an unmarked traversal would never terminate — so hard links to directories are FORBIDDEN; a symbolic link is a separate small file holding a PATH, treated as data by the traversal, so it is safe — at the price that deleting the target leaves it dangling.',
          ],
          answer: 'edit: one size, both paths see it; delete one path: 2 → 1, the file alive; delete both: 1 → 0, the blocks freed; traversal marks visits; hard links to directories forbidden (cycles), symlinks safe but dangling.',
          figures: [
            {
              caption: 'The DAG witness: two directory entries — team / ledger.dat and audit / ledger.dat — both pointing at ONE shared inode, link count 2, claiming blocks 20, 21, 22, 25, 30 once; the guard: rm one entry → 2 → 1 (alive), rm the last → 1 → 0 (blocks freed); hard links to directories forbidden (cycles), the symlink safe but dangling.',
              svg: os72DagWitnessSvg(),
            },
          ],
        },
      ],
    },
  ] },
]

// ==================== seat 73 — part-os73-a.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 7.3 part a (used in this file)                  */
/* ------------------------------------------------------------------ */

function os73IoStackSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const levels = [
    { y: 40, n: 1, name: 'application', detail: 'write(fd, buf, 4096) — the call', fill: '#e2e8f0' },
    { y: 110, n: 2, name: 'system-call layer', detail: 'checks parameters, traps to kernel mode', fill: '#e2e8f0' },
    { y: 180, n: 3, name: 'page cache', detail: 'the write lands here first — dirty', fill: '#e2e8f0' },
    { y: 250, n: 4, name: 'block / device drivers', detail: 'the per-device queue — order decided here', fill: '#e2e8f0' },
    { y: 320, n: 5, name: 'device controller', detail: 'status · control · data-in · data-out', fill: '#e2e8f0' },
    { y: 390, n: 6, name: 'device', detail: 'platters · cylinders · the arm', fill: '#e2e8f0' },
  ]
  const boxes = levels
    .map(
      (l) =>
        `<rect x="90" y="${l.y}" width="310" height="52" rx="8" fill="${l.fill}" stroke="#2563eb" stroke-width="1.5"/>` +
        `<circle cx="112" cy="${l.y + 26}" r="10" fill="#2563eb"/>` +
        `<text x="112" y="${l.y + 30}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${l.n}</text>` +
        `<text x="255" y="${l.y + 22}" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">${l.name}</text>` +
        `<text x="255" y="${l.y + 40}" text-anchor="middle" fill="#64748b" font-size="11">${l.detail}</text>`
    )
    .join('')
  const downs = [0, 1, 2, 3, 4]
    .map((i) => {
      const y1 = levels[i].y + 52
      const y2 = levels[i + 1].y
      return `<line x1="160" y1="${y1 + 4}" x2="160" y2="${y2 - 11}" stroke="#059669" stroke-width="2"/>` + head(160, y2 - 4, 0, 1, '#059669')
    })
    .join('')
  const ups = [1, 2, 3]
    .map((i) => {
      const yTop = levels[i].y
      const yBot = levels[i + 1].y
      return `<line x1="330" y1="${yBot - 4}" x2="330" y2="${yTop + 60}" stroke="#d97706" stroke-width="2"/>` + head(330, yTop + 58, 0, -1, '#d97706')
    })
    .join('')
  return `<svg viewBox="0 0 660 480" role="img" aria-label="The I/O stack as a ladder: an application write descends through the system-call layer, the page cache, and the block and device drivers to the device controller and the device itself; the completion interrupt climbs back up in amber, and a dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the I/O stack — a write’s six-floor ladder, and the bypass around the CPU</text>
<line x1="78" y1="40" x2="78" y2="92" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="110" x2="78" y2="302" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="320" x2="78" y2="442" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<text x="24" y="70" fill="#334155" font-size="10.5">user</text>
<text x="24" y="210" fill="#334155" font-size="10.5">kernel</text>
<text x="24" y="388" fill="#334155" font-size="10.5">hardware</text>
${boxes}
${downs}
${ups}
<polyline points="400,206 560,206 560,346 424,346" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(416, 346, -1, 0, '#7c3aed')}
<text x="416" y="248" fill="#7c3aed" font-size="11">DMA — the controller</text>
<text x="416" y="264" fill="#7c3aed" font-size="11">moves the block itself;</text>
<text x="416" y="280" fill="#7c3aed" font-size="11">the CPU is freed —</text>
<text x="416" y="296" fill="#7c3aed" font-size="11">one interrupt at the end</text>
<text x="330" y="468" text-anchor="middle" fill="#334155" font-size="10.5">teal = the request’s way down · amber = the completion interrupt · orange dashed = the DMA bypass</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — first third: opening, the I/O stack, the write path begins */
/* ------------------------------------------------------------------ */

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'os-allocation-methods-directories',
  number: '7.2',
  title: 'Allocation Methods and Directories',
  concepts: ['the three methods priced: contiguous, linked, indexed', 'the FAT echo: the chain pulled into one table', 'the free-space bit vector: the 16-block walk, the 9 free runs', 'the first-fit refusal: a 5-block file against the longest run of 4', 'the directory census: the linear list and the hash table', 'the dentry cache and the DAG honesty'],
  objectives: ['price each allocation method on random access, growth and fragmentation', 'explain what the FAT improves over the linked method', 'walk a bitmap placement, step by step, for a given file size', 'show the first-fit refusal on a map broken into pieces', 'compare the linear-list and hash-table directory implementations', 'explain why hard links bend the directory tree into a DAG'],
  prerequisites: ['os-files-metadata-inode-census', 'os-contiguous-allocation-disease'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

