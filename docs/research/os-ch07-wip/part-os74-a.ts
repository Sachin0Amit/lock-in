import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part A
// (builders for the two body figures + the FIRST third of the blocks:
// the opening on 7.3’s crash window, the crash-consistency witness and
// the fsck honesty. Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Body figure 1 — THE CRASH WINDOW (pins-os7.txt §D: appending a block
// touches TWO structures — the data block itself, and the inode’s size
// plus the free-map update; a crash between the writes leaves (i) the
// orphaned block — paid for, invisible — or (ii) the file claiming
// garbage; the reorder is the whole problem).
function os74CrashWindowSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const bolt = (cx: number): string =>
    `<polygon points="${cx - 7},176 ${cx - 1},176 ${cx - 5},194 ${cx - 1},194 ${cx - 6},214 ${cx + 5},196 ${cx + 1},196 ${cx + 7},176" fill="#dc2626"/>`
  const chip = (x: number, w: number, label: string, dead: boolean): string =>
    `<rect x="${x}" y="182" width="${w}" height="24" rx="5" fill="#ffedd5" stroke="${dead ? '#dc2626' : '#16a34a'}" stroke-width="1.4"${dead ? ' stroke-dasharray="4,3"' : ''}/>` +
    `<text x="${x + w / 2}" y="198" text-anchor="middle" fill="${dead ? '#dc2626' : '#166534'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const flowRow = (x1: number, x2: number, cx: number): string =>
    `<line x1="${x1}" y1="194" x2="${x1 + 14}" y2="194" stroke="#0d9488" stroke-width="1.6"/>` +
    head(x1 + 22, 194, 1, 0, '#0d9488') +
    bolt(cx) +
    `<line x1="${x2 - 22}" y1="194" x2="${x2 - 8}" y2="194" stroke="#0d9488" stroke-width="1.6"/>` +
    head(x2, 194, 1, 0, '#0d9488')
  const detail = (x: number, y: number, txt: string, color: string, bold: boolean): string =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="10.6"${bold ? ' font-weight="700"' : ''} ${halo}>${txt}</text>`
  return `<svg viewBox="0 0 680 432" role="img" aria-label="The crash window for one append: the payload write puts data C into block 30, and the bookkeeping write updates the inode size from 4100 to 4600 plus the free-map bit — two separate disk writes with no atomicity between them. Under order A, data first, a crash between the writes leaves the orphaned block: the bytes are on the platter but the size still reads 4100, so the block is paid for and invisible, and the free-map bit may say used while nothing reaches it — space leaked. Under order B, metadata first, a crash leaves the file claiming garbage: the size says 500 more bytes exist at offsets 4100 through 4599, but block 30 still holds its old stale bytes, so readers get lies. The reorder is the whole problem: order only chooses which lie." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the crash window — one append, two writes, and the lightning between them</text>
<rect x="24" y="40" width="306" height="62" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="40" y="62" fill="#166534" font-size="12.5" font-weight="700">write 1 — the payload</text>
<text x="40" y="82" fill="#65a30d" font-size="11">block 30 ← data C · the record’s bytes</text>
<rect x="350" y="40" width="306" height="62" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="366" y="62" fill="#166534" font-size="12.5" font-weight="700">write 2 — the bookkeeping</text>
<text x="366" y="82" fill="#65a30d" font-size="11">inode.size ← 4100 → 4600 · the free-map bit</text>
<text x="340" y="122" text-anchor="middle" fill="#0f766e" font-size="11.5" ${halo}>one logical append = two separate disk writes — the disk sells no all-or-nothing pair</text>
<rect x="24" y="140" width="306" height="248" rx="8" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>
<text x="177" y="164" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">order A — data first</text>
${chip(40, 80, 'payload ✓', false)}
${flowRow(124, 190, 155)}
${chip(190, 92, 'size ✗ lost', true)}
<text x="177" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="177" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (i) — the orphaned block</text>
${detail(40, 278, 'block 30 holds C, the size still reads 4100', '#166534', false)}
${detail(40, 296, 'paid for, invisible — no path reaches it', '#65a30d', false)}
${detail(40, 314, 'the free-map bit may say used: space leaked', '#65a30d', false)}
<rect x="40" y="334" width="274" height="26" rx="5" fill="#ffedd5" stroke="#0d9488" stroke-width="1.2"/>
<text x="177" y="351" text-anchor="middle" fill="#0f766e" font-size="10.2" font-weight="600" ${halo}>the lesser lie — wasted space, not falsehood</text>
<rect x="350" y="140" width="306" height="248" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>
<text x="503" y="164" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">order B — metadata first</text>
${chip(366, 92, 'size 4600 ✓', false)}
${flowRow(462, 524, 489)}
${chip(524, 80, 'payload ✗', true)}
<text x="503" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="503" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (ii) — the file claims garbage</text>
${detail(366, 278, 'the size says 500 more bytes — 4100..4599', '#166534', false)}
${detail(366, 296, 'block 30 still holds its old, stale bytes', '#65a30d', false)}
${detail(366, 314, 'readers get lies with the system’s blessing', '#65a30d', false)}
<rect x="366" y="334" width="274" height="26" rx="5" fill="#fef3c7" stroke="#dc2626" stroke-width="1.2"/>
<text x="503" y="351" text-anchor="middle" fill="#dc2626" font-size="10.2" font-weight="600" ${halo}>the worse lie — falsehood, served as content</text>
<text x="340" y="414" text-anchor="middle" fill="#0d9488" font-size="11.5" ${halo}>the reorder is the whole problem — order only chooses which lie</text>
</svg>`
}

// Body figure 2 — THE JOURNAL LEDGER (pins-os7.txt §D: the write-ahead log
// records each transaction BEFORE the disk structures are touched; tx1 and
// tx2 carry commit records, tx3 does not; the replay re-applies tx1 and tx2
// and ignores tx3).
function os74JournalLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const txCard = (
    x: number,
    name: string,
    op1: string,
    op2: string,
    committed: boolean,
  ): string => {
    const stroke = committed ? '#16a34a' : '#dc2626'
    const badge = `<rect x="${x + 10}" y="82" width="44" height="20" rx="10" fill="${stroke}"/>` +
      `<text x="${x + 32}" y="96" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${name}</text>`
    const ops = `<text x="${x + 10}" y="124" fill="#166534" font-size="11.5" font-weight="600" ${halo}>${op1}</text>` +
      `<text x="${x + 10}" y="142" fill="#166534" font-size="11.5" font-weight="600" ${halo}>${op2}</text>`
    const status = committed
      ? `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="#16a34a"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">COMMITTED</text>`
      : `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">no commit record</text>`
    return `<rect x="${x}" y="72" width="190" height="118" rx="8" fill="#ffedd5" stroke="${stroke}" stroke-width="1.5"${committed ? '' : ' stroke-dasharray="5,4"'}/>` +
      badge + ops + status
  }
  const verdictChip = (x: number, label: string, ok: boolean): string =>
    `<rect x="${x}" y="322" width="190" height="22" rx="6" fill="#fef3c7" stroke="${ok ? '#16a34a' : '#dc2626'}" stroke-width="1.4"${ok ? '' : ' stroke-dasharray="4,3"'}/>` +
    `<text x="${x + 95}" y="337" text-anchor="middle" fill="${ok ? '#166534' : '#dc2626'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  return `<svg viewBox="0 0 680 470" role="img" aria-label="The write-ahead journal as the crash left it: three transactions in the log area. tx1 records inode.size set to 4100 and block 25 set to data A, and carries a commit record. tx2 records free_map.clear of 26 and block 26 set to data B, and carries a commit record. tx3 records inode.size set to 4600 and block 30 set to data C, but has no commit record — the crash landed after tx2’s commit record and before tx3’s. On reboot the replay re-applies tx1 and tx2 — the applied list in order is (1) inode.size set to 4100, (1) block 25 set to A, (2) free_map.clear of 26, (2) block 26 set to B — and ignores tx3: block 30 is never written and the size stays 4100, so C is never promised." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the journal — the write-ahead ledger as the crash left it</text>
<rect x="24" y="40" width="632" height="222" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="340" y="60" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700" ${halo}>the log area — every change recorded BEFORE the structures are touched</text>
${txCard(44, 'tx1', 'op 1 · inode.size ← 4100', 'op 2 · block 25 ← data A', true)}
${txCard(251, 'tx2', 'op 1 · free_map.clear(26)', 'op 2 · block 26 ← data B', true)}
${txCard(458, 'tx3', 'op 1 · inode.size ← 4600', 'op 2 · block 30 ← data C', false)}
<polygon points="442,96 448,96 444,116 448,116 443,140 453,118 449,118 455,96" fill="#dc2626"/>
<text x="449" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>the crash — after tx2’s commit</text>
<line x1="139" y1="266" x2="139" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(139, 286, 0, 1, '#d97706')}
<line x1="346" y1="266" x2="346" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(346, 286, 0, 1, '#d97706')}
<line x1="553" y1="266" x2="553" y2="278" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
<rect x="24" y="290" width="632" height="140" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="340" y="310" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" ${halo}>the reboot replay — re-apply the committed, ignore the rest</text>
${verdictChip(44, 'tx1 — re-applied ✓', true)}
${verdictChip(251, 'tx2 — re-applied ✓', true)}
${verdictChip(458, 'tx3 — ignored ✗', false)}
<text x="340" y="364" text-anchor="middle" fill="#65a30d" font-size="11" font-weight="600" ${halo}>applied in log order: (1) inode.size ← 4100 · (1) block 25 ← data A</text>
<text x="340" y="382" text-anchor="middle" fill="#65a30d" font-size="11" font-weight="600" ${halo}>(2) free_map.clear(26) · (2) block 26 ← data B — and tx3 skipped, never promised</text>
<text x="340" y="404" text-anchor="middle" fill="#ea580c" font-size="11.5" font-weight="700" ${halo}>final state: size 4100 · A durable in block 25 · B durable in block 26 · C never promised</text>
<text x="340" y="452" text-anchor="middle" fill="#0f766e" font-size="11" ${halo}>the commit record is the promise — no record, no promise</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — first third: the window 7.3 left open, the crash-consistency
// witness, the fsck honesty.
// =====================================================================

export const blocks74a: Block[] = [
  {
    kind: 'heading',
    text: 'The window write-back left open',
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 ended on a promise half-kept. Write-back, the lazy pole of the write path, lets write() return success the instant the page cache marks the target page dirty: the data is copied into memory, the caller is told the write succeeded, and the platter has not been touched at all. The flusher redeems the batch later — seconds later, perhaps — and if the power dies inside that gap, the dirty pages die with it, unwritten and unremembered. 7.3 named that gap the crash window and promised that Lesson 7.4 would install the glass. This is that lesson. It owns the crash itself — not the cache’s death, which is over in a millisecond, but the question the death leaves behind: what story does the platter tell when the machine comes back up, and can that story be a lie?',
  },
  {
    kind: 'para',
    text: 'Start by demolishing a comfortable picture of what a crash does. A crash does not scratch the platter. Every byte the disk actually received is still there — the magnet holds its pattern, the cell holds its charge; storage does not forget what it has written. What breaks is something subtler: agreement. Lesson 7.1 taught the file system’s bookkeeping census — the inode holds the size and the block pointers, the free map holds which blocks are unclaimed, the directories hold the names — and each of these lives in its own blocks on the volume, written by its own write, at its own moment. The file system is not one story but several, told in several books, and a crash can stop the telling between two entries. When the books disagree with each other, or with the platter, the file system is no longer describing a disk: it is describing a fiction.',
  },
  {
    kind: 'para',
    text: 'The deep cause is that one logical operation is several physical operations. Take the commonest operation in storage — appending to a file, the very thing logs, mail spools and databases do all day — and count what it touches: the data block that will carry the new bytes, and the metadata that makes those bytes reachable, meaning the inode’s size field, plus the free-map bit when a fresh block must be claimed from the allocator. The disk offers no instruction that makes two writes all-or-nothing. It will complete the first and drop the second, or vice versa, with perfect indifference, because nothing on the device knows that the two writes belong to one story. And the window between them is not a razor’s edge: 7.3 showed that write-back holds metadata in memory precisely so it can batch the flushing, so the two halves of one append can be separated by seconds of laziness. The wider the latency chasm — that quarter-of-a-million-fold gap which made 7.3 build the cache in the first place — the wider the window the cache politely holds open.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The third product of a file system',
    text: 'Lesson 7.2 sold space: blocks arranged on the volume. Lesson 7.3 sold speed: the cache, the batching, the scheduled arm. This lesson sells the third product, the one without which the first two are worthless — a state that survives the crash without lying. Speed lost can be regained by waiting a moment; a lie in the structures outlives every reboot that trusts it.',
  },
  {
    kind: 'para',
    text: 'The lesson walks one arc. First the crash-consistency witness: the two writes of one append, and the two different lies a crash between them can leave. Second the old cure — the boot-time whole-disk audit, fsck — and its honest, intolerable price. Third the cure that replaced it: the write-ahead journal, which this lesson builds as an actual three-transaction ledger and then replays by hand, transaction by transaction, exactly as an examiner would ask you to. Fourth the journaling census: the three-step discipline, and the two modes — the metadata journal, ext4’s default, against the full-data journal, the original ext3 mode, at a throughput price. Fifth the two honest footnotes: ordering the writes when there is no journal, and the flash device that reorders everything internally, leaving the flush command the only true barrier. Last, the close, where durability is priced and paid, and Chapter 8 — The Linux Practice Pole — takes the story onto the real ext4 ground. For the GATE CSE and UGC NET lines, flag this now: the journaling walk is a repeat mark with numerical answers — given a log with commit flags, say what survives.',
  },
  {
    kind: 'heading',
    text: 'The crash-consistency witness',
  },
  {
    kind: 'para',
    text: 'Set the witness on our own ground, and keep the same file through the whole lesson so the numbers accumulate into one story. A log file — call it ledger.dat — ends the morning at 4100 bytes, its durable truth: the size field in its inode reads 4100, and every byte under that size is reachable through the block pointers, so every read the file serves is honest. Now record C arrives: an append of 500 bytes (the arithmetic is pinned: 4600 − 4100), its bytes bound for block 30. Two structures must change together. The data write puts C’s bytes into block 30. The metadata write updates the bookkeeping: the inode’s size must go from 4100 to 4600, and — because block 30 is being freshly claimed — the free-map bit for block 30 must clear as well. One logical story: the record is stored, and the record is reachable. Two (arguably three) separate disk writes.',
  },
  {
    kind: 'para',
    text: 'Hold the two camps apart, because the whole lesson hangs on the split. The payload is the point: the bytes the user asked to store. The bookkeeping is the truth-teller: the structures that make the payload findable — the size that says how far the file reaches, the pointers that say where, the free-map bit that says the block is no longer anyone else’s to give away. A file system is honest exactly when payload and bookkeeping agree. Our ledger keeps the model to two operations per transaction so every walk fits on one page — a production journal records every field an operation touches, sizes and pointers and free-map bits alike — but the camps are unchanged: what is stored, and what says it is stored.',
  },
  {
    kind: 'para',
    text: 'Now the crash, and the first lie. Write the payload first: the data write completes, block 30 holds all 500 bytes of C, and the crash lands before the metadata write. The platter now holds a block nobody can reach — the size still reads 4100, so no reader will ever be directed past byte 4099 into block 30, and the record’s content is invisible. This is the orphaned block: paid for, invisible. The free-map bit may have cleared already, in which case the volume has leaked a block — marked used, referenced by nothing, recoverable only by someone willing to walk the whole disk to find it; or the bit never cleared, in which case the allocator will one day hand block 30 to a different file and C’s bytes will be overwritten without ceremony. Either way the books disagree with the platter. The damage is real, but notice its character: wasted space, quiet, structural — not served to any reader as content.',
  },
  {
    kind: 'para',
    text: 'Now the second lie. Write the bookkeeping first: the metadata write completes, the size reads 4600, and the crash kills the payload write. Now the file itself is lying. The size says 500 more bytes exist — bytes 4100 through 4599 — and every read in that range is served from block 30, which still holds whatever it held before: stale bytes from a file deleted long ago, or the zeros of a fresh block. This is the file claims garbage. And here is the twist that makes this lie the worse one: the books balance. The size, the pointers and the free map agree with each other perfectly; the audit finds nothing; readers consume falsehood with the file system’s formal blessing, and nothing in the metadata ever confesses.',
  },
  {
    kind: 'para',
    text: 'Here is the punchline that names this section’s witness: the reorder is the whole problem. Data-before-metadata crashes into the orphan; metadata-before-data crashes into the garbage claim. Choosing the order chooses which lie the crash leaves — and no order at all escapes, because the pair is not atomic. The disk does not sell all-or-nothing multi-block writes; that is the entire deficit the rest of this lesson has to engineer around, first with an audit that finds the damage, then with a protocol that prevents it.',
  },
  {
    kind: 'figure',
    caption:
      'The crash window for one append: the payload write (block 30 ← data C) and the bookkeeping write (inode.size ← 4100 → 4600, plus the free-map bit) with the crash landing between them. Order A, data first, leaves the orphaned block — paid for, invisible, the size still 4100; order B, metadata first, leaves the file claiming garbage — size 4600 over stale bytes at 4100..4599. The reorder only chooses which lie.',
    svg: os74CrashWindowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The crash window walked.',
    steps: [
      'Take the file’s durable truth: ledger.dat ends at 4100 bytes — the inode’s size reads 4100, and every byte under it is reachable. Record C, an append of 500 bytes (4600 − 4100), arrives, its bytes bound for block 30.',
      'So, name the pair: the data write block 30 ← data C, and the bookkeeping write inode.size ← 4600 (with the free-map bit claiming block 30). One story, two writes, no atomicity between them.',
      'Now, walk order A — payload first: block 30 receives C; the crash lands before the size write; the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible — and if the free-map bit cleared, the space is leaked until a full disk walk finds it.',
      'Now, walk order B — bookkeeping first: the size reads 4600; the crash kills the payload write; block 30 still holds its old bytes. Outcome (ii), the file claims garbage: reads of bytes 4100..4599 return stale content, and the books balance the whole time.',
      'Check the platter in both walks: not one received byte was lost — what broke is the agreement between the size and the block, never the medium itself.',
      'Hence the witness: order only chooses the lie; the pair needs a protocol that stands above the disk — and the next two sections build first the audit, then the protocol.',
    ],
    answer:
      'Payload-first crashes into the orphaned block (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes, books balanced, readers lied to); neither order is safe because the two writes are not atomic.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No ordering survives the crash',
    text: 'Data-before-metadata buys the orphan; metadata-before-data buys the garbage claim. The two writes of one append cannot be made atomic by ordering them — only by a protocol that stands above the disk and speaks for both. That protocol is the journal; before it, the audit.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'crash consistency',
        def: 'the demand that the file system’s structures agree with each other and with the platter after any interrupted sequence of writes — payload and bookkeeping in step.',
      },
      {
        term: 'the two-structure append',
        def: 'an append touches the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed) — two camps that must agree.',
      },
      {
        term: 'orphaned block',
        def: 'a data block written but never made reachable — the size never moved, so the bytes are paid for and invisible; the free map may say used while nothing references it.',
      },
      {
        term: 'the garbage claim',
        def: 'the size updated but the data not written — the file covers bytes that were never stored, and serves whatever the block already held, with the books in perfect agreement.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The old cure: walk the whole disk',
  },
  {
    kind: 'para',
    text: 'Before journals, file systems lived with the crash window and repaired after the fact. The tool is the consistency checker — fsck in the UNIX lineage — and its method is an audit so literal it is almost touching: on boot, walk the whole disk. Read every inode; read every directory entry; read every block of the free map; then sit with the ledgers and compare. Every block marked used in the free map should be claimed by exactly one file; every block a file’s pointers reach should be marked used; every count should count. Where the audit finds an orphan — a block marked used that no inode reaches — it can re-free it or attach it; where it finds a lie — a size or a count that does not match the platter — it corrects the bookkeeping to match what the medium actually holds. Fix orphans and lies: that is the whole program, and for decades it was the only one.',
  },
  {
    kind: 'para',
    text: 'Two honest limits, before the price. First, the audit reads books, not payloads: it verifies that structures agree, never that content is true — outcome (ii), the garbage claim, passes a bookkeeping audit with full marks, because the size, the pointers and the free map agree with each other perfectly while block 30 serves stale bytes to every reader. Second, the audit can fail: some inconsistencies are irreparable, and some repairs need a human decision the machine cannot make alone — the banked extract is blunt that consistency checking can lose files and whole directories, and can leave the system unavailable until someone tells it how to proceed. The checker is an honest accountant, not a magician: it can balance the books, but it cannot restore a story nobody recorded.',
  },
  {
    kind: 'para',
    text: 'And then the price — which is what actually ended the design’s reign. The audit reads the whole volume: every inode, every block, every map bit. Its cost therefore scales with the disk, not with the damage: minutes on big disks, and on the terabyte scale the extract is blunt about, hours of clock time. Worse, it pays on every crash: the power blip that interrupted one 500-byte append bills the machine a full-volume walk before it will boot, because the checker cannot know the damage was small without looking everywhere. A recovery cost independent of the damage, charged on every failure, with the machine unavailable while it runs — that asymmetry is the design smell, and the industry smelled it for exactly as long as it had no alternative.',
  },
  {
    kind: 'para',
    text: 'The cure for the cure is a change of philosophy: stop repairing breaks after they happen, and prevent the visible break instead. The insight is an accountant’s rule older than computers: never move the money and the books at the same time — write the intent in the day-book first, sign it, and only then move the money. Applied to a volume: before touching the real structures, record what you intend to do in a log kept on the disk itself, so that after any crash the machine can read the short, sequential record of the interrupted work instead of auditing the entire empire. That log is the journal — the durability ledger this lesson is named for — and the next section builds it, transaction by transaction, and then crashes it, and then replays it, in the open.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From databases to disks',
    text: 'The technique is database log-based recovery, imported wholesale: computer scientists found that the algorithms built to keep transactions honest in databases solved crash consistency on volumes too. The resulting journaling file systems became the norm — NTFS carries the lineage on Windows, and Linux’s ext3 and ext4, Veritas and Solaris’s UFS all journal. The family name in the literature: log-based, transaction-oriented file systems.',
  },
  {
    kind: 'heading',
    text: 'The write-ahead ledger: the journal walk',
  },
  {
    kind: 'para',
    text: 'Here is the whole idea in one breath: before the file system changes any structure that matters, it writes down what it is about to do — on the disk, in a reserved log area — and marks the entry committed only when the intent is complete. The log write happens first; that is the write-ahead in the name, and it is not a suggestion. If every on-disk change is preceded by a durable record of that change, then after any crash the machine holds a short, sequential, complete account of the interrupted work, and recovery is reading — not guessing, and not auditing the empire. The accountant’s day-book, made literal: a small area of the volume, written strictly in order, read once on boot.',
  },
  {
    kind: 'para',
    text: 'Walk our own ledger — the one this lesson carries, the one an examiner would hand you. The volume’s journal holds the morning’s traffic; we print three transactions exactly as the log holds them after the crash. Each transaction is the set of writes belonging to one logical operation, recorded as absolute values: where to write, and what. Our model keeps two operations per transaction so every walk fits on one page; a production journal records every field an operation touches — sizes, pointers, free-map bits — and every one of them rides the identical discipline.',
  },
  {
    kind: 'table',
    caption: 'The journal as the crash left it — the morning’s traffic in three transactions',
    head: ['transaction', 'its operations (absolute writes)', 'commit record'],
    rows: [
      [
        'tx1 — ledger.dat’s append of A',
        'inode.size ← 4100 · block 25 ← data A',
        'present — committed',
      ],
      [
        'tx2 — block 26 claimed and filled',
        'free_map.clear(26) · block 26 ← data B',
        'present — committed',
      ],
      [
        'tx3 — ledger.dat’s append of C',
        'inode.size ← 4600 · block 30 ← data C',
        'ABSENT — the crash landed first',
      ],
    ],
  },
  {
    kind: 'figure',
    caption:
      'The write-ahead journal as the crash left it: tx1 (inode.size ← 4100, block 25 ← data A) and tx2 (free_map.clear(26), block 26 ← data B) both carry commit records; tx3 (inode.size ← 4600, block 30 ← data C) has none — the crash landed after tx2’s commit record and before tx3’s. The reboot replay re-applies tx1 and tx2 and ignores tx3: the applied list, in order, is (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B.',
    svg: os74JournalLedgerSvg(),
  },
]
