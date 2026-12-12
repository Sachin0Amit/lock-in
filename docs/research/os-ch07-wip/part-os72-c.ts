import type { Block } from '../../../src/data/library/types'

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
    rows += `<rect x="52" y="${y}" width="302" height="24" fill="${hot ? '#ffedd5' : 'none'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1}"/><text x="62" y="${y + 16.5}" fill="#166534" font-size="11"${hot ? ' font-weight="700"' : ''}>${names[i]}</text><text x="340" y="${y + 16.5}" text-anchor="end" fill="#0d9488" font-size="10">→ inode</text>`
  }
  let slots = ''
  for (let k = 0; k < 6; k++) {
    const x = 436 + 52 * k
    const cx = x + 20
    const hot = k === 4
    slots += `<rect x="${x}" y="104" width="40" height="26" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="121" text-anchor="middle" fill="#166534" font-size="11" font-weight="600">${k}</text>`
  }
  const chip = (cx: number, y: number, label: string, hot: boolean): string =>
    `<rect x="${cx - 44}" y="${y}" width="88" height="22" rx="4" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="${y + 15}" text-anchor="middle" fill="#166534" font-size="10"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const down = (cx: number, y1: number, y2: number, hot: boolean): string =>
    `<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2 - 5}" stroke="${hot ? '#ea580c' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(cx, y2, 0, 1, hot ? '#ea580c' : '#d97706')}`
  return `<svg viewBox="0 0 780 410" role="img" aria-label="The directory census. Left: the linear list — six (name, inode) entries kept sorted, atlas.dat through notes.txt, with the lookup a front-to-back scan of O(n), improved to binary search once sorted. Right: the hash table — the name hashes to a slot which points at the entry, average O(1), with a collision on brief.md and notes.txt chained at one slot. Below both: the dentry cache, holding recent name-to-inode results in memory." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the directory census — linear list against hash table, the dentry cache above both</text>
<rect x="20" y="44" width="350" height="254" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="195" y="64" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the linear list — (name, inode) entries, kept sorted</text>
<line x1="36" y1="76" x2="36" y2="198" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(36, 204, 0, 1, '#d97706')}
<text x="44" y="90" fill="#d97706" font-size="9.5">the scan</text>
${rows}
<text x="195" y="248" text-anchor="middle" fill="#d97706" font-size="10.5">lookup = a front-to-back scan, O(n) — on average half the entries</text>
<text x="195" y="266" text-anchor="middle" fill="#166534" font-size="10.5">kept sorted → binary search, O(log n) — but inserts shuffle</text>
<text x="195" y="284" text-anchor="middle" fill="#0f766e" font-size="10.5">deletion leaves holes — mark, thread, or compact</text>
<rect x="410" y="44" width="350" height="254" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="585" y="64" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the hash table — the name hashes to a slot</text>
<text x="585" y="88" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="600">h(ledger.dat) → slot 4 → the entry · average O(1)</text>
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
<text x="716" y="166" text-anchor="middle" fill="#5eead4" font-size="12">·</text>
<text x="585" y="214" text-anchor="middle" fill="#d97706" font-size="10">a collision — two names, one slot: a short chain, told apart by name</text>
<text x="585" y="248" text-anchor="middle" fill="#166534" font-size="10.5">average lookup O(1) · insertion and deletion straightforward</text>
<text x="585" y="266" text-anchor="middle" fill="#0f766e" font-size="10.5">fixed size: grow the table → a new hash function → rehash all</text>
<text x="585" y="284" text-anchor="middle" fill="#0d9488" font-size="10.5">chained overflow: the slots grow chains instead of rebuilding</text>
<rect x="20" y="310" width="740" height="84" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="390" y="330" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">the dentry cache — the performance layer above EITHER table</text>
<text x="390" y="350" text-anchor="middle" fill="#0f766e" font-size="11">name → inode results from recent lookups, held in memory — the second reference to a name costs no search at all</text>
<text x="390" y="368" text-anchor="middle" fill="#166534" font-size="11">every path walk consults a directory per component — cache what is used repeatedly: 6.2’s TLB arithmetic, one level up</text>
<text x="390" y="386" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="600">hit → served from memory · miss → the table underneath pays the search</text>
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
<text x="390" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the DAG witness — two paths, one inode, the link-count guard</text>
${box(330, 44, 120, 32, '#fef3c7', '#16a34a', '1.5')}
<text x="390" y="64" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">the root /</text>
${arrow(350, 78, 240, 102, '#d97706')}
${arrow(430, 78, 540, 102, '#d97706')}
${box(150, 106, 130, 30, '#fef3c7', '#16a34a', '1.5')}
<text x="215" y="125" text-anchor="middle" fill="#166534" font-size="12" font-weight="600">team /</text>
${box(500, 106, 130, 30, '#fef3c7', '#16a34a', '1.5')}
<text x="565" y="125" text-anchor="middle" fill="#166534" font-size="12" font-weight="600">audit /</text>
${arrow(200, 138, 180, 160, '#d97706')}
${arrow(580, 138, 600, 160, '#d97706')}
${box(118, 162, 130, 30, '#ffedd5', '#ea580c', '1.8')}
<text x="183" y="181" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">ledger.dat</text>
${box(532, 162, 130, 30, '#ffedd5', '#ea580c', '1.8')}
<text x="597" y="181" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">ledger.dat</text>
<text x="390" y="182" text-anchor="middle" fill="#0d9488" font-size="11">two directory ENTRIES — two names, one file</text>
${arrow(195, 194, 325, 220, '#ea580c')}
${arrow(585, 194, 455, 220, '#ea580c')}
${box(310, 216, 160, 58, '#ffedd5', '#ea580c', '2')}
<text x="390" y="236" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">the ONE shared inode</text>
<text x="390" y="254" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700">link count = 2</text>
<text x="390" y="270" text-anchor="middle" fill="#0d9488" font-size="10">size · timestamps · the block pointers</text>
${arrow(390, 276, 390, 296, '#16a34a')}
${box(290, 300, 200, 30, '#fef3c7', '#16a34a', '1.5')}
<text x="390" y="319" text-anchor="middle" fill="#166534" font-size="11" font-weight="600">blocks 20, 21, 22, 25, 30</text>
<text x="390" y="350" text-anchor="middle" fill="#0d9488" font-size="10.5">one set of blocks — claimed once, seen from two doors</text>
<rect x="16" y="300" width="256" height="118" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="144" y="318" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">why directories may not be hard-linked</text>
<text x="28" y="338" fill="#0d9488" font-size="9.5">a link pointing upward closes a cycle —</text>
<text x="28" y="354" fill="#0d9488" font-size="9.5">an unmarked traversal never terminates</text>
<text x="28" y="374" fill="#dc2626" font-size="9.5" font-weight="700">hard links to directories: FORBIDDEN</text>
<text x="28" y="392" fill="#dc2626" font-size="9.5">the DAG stays acyclic by decree</text>
<text x="28" y="408" fill="#0f766e" font-size="9.5">a symlink holds a PATH — but dangles</text>
<rect x="508" y="300" width="256" height="118" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="636" y="318" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the link-count guard</text>
<text x="520" y="338" fill="#166534" font-size="10">link the second name: count 1 → 2</text>
<text x="520" y="356" fill="#0f766e" font-size="10">rm one entry: 2 → 1 · the file ALIVE</text>
<text x="520" y="376" fill="#dc2626" font-size="10" font-weight="700">rm the last entry: 1 → 0 · blocks FREED</text>
<text x="520" y="396" fill="#ea580c" font-size="10" font-weight="600">freed at ZERO — never before</text>
<text x="520" y="412" fill="#0d9488" font-size="9.5">zero is the only door to the free map</text>
<text x="390" y="442" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="600">sharing is not copying — one edit through either path is visible through the other: one inode, one truth</text>
</svg>`
}

export const blocks72c: Block[] = [
  {
    kind: 'para',
    text: `The audit, concretely. Two programmers share a project, and the project’s ledger should appear in both of their directories without being copied — a copy would fork, and the two would drift apart silently. The hard link does it honestly: /team/ledger.dat and /audit/ledger.dat are two entries, in two directories, pointing at ONE inode. The inode’s link count — the number of directory entries that claim it — goes from 1 to 2. There is still one file: an edit through either name is visible through the other, because there is nothing to synchronize. The file in two places at once is one set of blocks and one metadata box, seen from two doors.`,
  },
  {
    kind: 'para',
    text: `Deletion is where the DAG bites. In a tree, deleting an entry means the file is gone — its blocks return to the free map. In a DAG, deleting /team/ledger.dat must NOT free the blocks: /audit still points at them. The guard is the link count. Deleting an entry decrements it, 2 → 1; the blocks return to the free map only when the count reaches 0. Run the audit backwards to see what the guard prevents: without it, deleting one path would leave the other pointing into blocks the free map had already handed to a new file, and reads through the surviving path would return a stranger’s data. The count is one integer doing the work of a ledger of references — the same trick reference counting does for memory, and 7.4’s crash machinery will lean on this very bookkeeping.`,
  },
  {
    kind: 'para',
    text: `Two more honesties complete the audit. Traversal: utilities that walk the whole file system — backup, quota, search — must not visit a shared subtree twice, so the DAG is walked with visited-marks, or the backup doubles the file and the quota counts it twice. Cycles: a hard link pointing at a directory above itself would close a loop, and an unmarked traversal would not terminate — which is why systems forbid hard links to directories outright; the acyclic in DAG is enforced, not assumed. And the alternative: the symbolic link avoids the DAG entirely, because it is a separate small file whose CONTENT is a path — the graph stays a tree with a few leaf-side notes on it — but it pays with the dangling reference: delete the target, and the symlink points at a name that no longer resolves. Hard link: shared ownership, a count to guard it. Symlink: an arrow that can outlive its target. Both are honest; they price differently.`,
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
    text: `The link count is the cheapest possible reference ledger: increment on link, decrement on delete, free at zero. It is also the reason the tree-to-DAG step is safe at all — without it, shared files would need a full list of the paths that reference them, searched on every delete. Compare 7.1’s definition: the data dies only when the count reaches zero AND no process holds the file open. That one integer is the last guard standing between a DAG and its deletion disasters.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'hard link', def: `a second directory entry pointing at an inode that already has a name — the link count rises, and one file now has two paths; deletion decrements the count, and the blocks die only at zero.` },
      { term: 'acyclic-graph directory (DAG)', def: `what the directory tree becomes once hard links share files: one file may have several absolute paths, and traversal must mark what it has visited.` },
      { term: 'symbolic link', def: `a separate small file whose content is a path — it avoids making the tree a DAG, but it dangles if the target is deleted.` },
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
