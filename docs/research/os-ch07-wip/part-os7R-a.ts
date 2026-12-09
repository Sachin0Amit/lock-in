import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT MAP (the four seats as stations, the five
// bridges named — the unit’s engine-verified census, pins-os7.txt §A-D).
// Body Figure 2: THE THREE BLOODLINES (the METADATA / LAYOUT / DURABILITY
// lines walked across all four seats, full width).
// Every number quoted is the pinned census, exactly as the engine
// verified it.
// =====================================================================

// Figure 1 — the unit map: ch.6's unopened backing store enters at the
// left; the four seats stand as stations; ch.8's practice pole waits at
// the right; the five bridges carry the handoffs.
function os7RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const gapArrow = (x1: number, x2: number): string =>
    `<line x1="${x1 + 3}" y1="240" x2="${x2 - 9}" y2="240" stroke="#d97706" stroke-width="1.8"/>` +
    `<polygon points="${x2},240 ${x2 - 10},235.5 ${x2 - 10},244.5" fill="#d97706"/>`
  const bridge = (cx: number, lines: string[]): string =>
    lines
      .map(
        (ln, i) =>
          `<text x="${cx}" y="${196 + i * 14}" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700" ${halo}>${ln}</text>`,
      )
      .join('')
  const island = (
    x: number,
    w: number,
    fill: string,
    titles: string[],
    lines: string[],
    stamp: string,
  ): string => {
    const t2 = titles.length - 1
    let s = `<rect x="${x}" y="92" width="${w}" height="210" rx="10" fill="${fill}" stroke="#16a34a" stroke-width="1.5"/>`
    titles.forEach((t, i) => {
      s += `<text x="${x + w / 2}" y="${112 + i * 14}" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>${t}</text>`
    })
    s += `<line x1="${x + 10}" y1="${126 + t2 * 8}" x2="${x + w - 10}" y2="${126 + t2 * 8}" stroke="#fcd34d" stroke-width="1"/>`
    lines.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + w / 2}" y="${152 + t2 * 8 + i * 17}" text-anchor="middle" fill="#166534" font-size="9.8" ${halo}>${ln}</text>`
    })
    s += `<line x1="${x + 10}" y1="${264 + t2 * 8}" x2="${x + w - 10}" y2="${264 + t2 * 8}" stroke="#fcd34d" stroke-width="1"/>`
    s += `<text x="${x + w / 2}" y="${284 + t2 * 8}" text-anchor="middle" fill="#ea580c" font-size="10" font-weight="700" ${halo}>${stamp}</text>`
    return s
  }
  return `<svg viewBox="0 0 1460 368" role="img" aria-label="The unit map as one chain: chapter 6's backing-store promise enters at the left — the store 6.3 named and never opened; station 7.1 the inode census holds the name-inode split and the reach ladder 48 KB plus 4 MB plus 4 GB with the 5-MB file touching the double rung; station 7.2 the allocation census holds the three methods priced, the FAT echo, and the 16-block bitmap with 9 free blocks and the 5-block refusal; station 7.3 the write path holds the page cache, write-through versus write-back, and the queue at head 40 with requests 12, 78, 9, 90, 34, 58 priced FCFS 324, SSTF 112, SCAN 131, C-SCAN 84; station 7.4 the durability ledger holds the crash window, the replay with tx1 and tx2 applied and tx3 ignored, the three-step discipline and the flush barrier; chapter 8, the Linux Practice Pole, waits at the right. The bridges read: the store comes due, the pointers need targets, arranged now move it, write-back opens the window, the craft on real ground." ${font}>
  <text x="730" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the unit map — four stations, five bridges, one chain</text>
  <text x="730" y="44" text-anchor="middle" fill="#65a30d" font-size="11">from chapter 6’s unopened backing store to chapter 8’s practice pole — every number is the engine-verified census</text>
  ${island(12, 138, '#fef3c7', ['ch. 6 · the promise'], ['the backing store 6.3', 'named, never opened —', 'every page it fetched,', 'every page it wrote back', 'lives on THIS ground:', 'files, the durable unit', ''], 'the store comes due')}
  ${gapArrow(150, 214)}
  ${bridge(182, ['the store', 'comes due'])}
  ${island(214, 210, '#fef3c7', ['7.1 · the inode census'], ['the name-inode split —', 'the NAME lives in the', 'directory, EVERYTHING', 'ELSE in the inode', 'the ladder: 48 KB + 4 MB', '+ 4 GB · the 5-MB file', 'touches the double rung'], 'the inode never knows its name')}
  ${gapArrow(424, 488)}
  ${bridge(456, ['the pointers', 'need targets'])}
  ${island(488, 210, '#fef3c7', ['7.2 · the allocation census'], ['the three methods priced —', 'contiguous · linked · indexed', 'the FAT echo: the chain', 'pulled into one table', 'the bitmap: 16 blocks,', '9 free · runs 0-3, 7-8,', '11-13 · the refusal'], '9 free — and the 5-block refusal')}
  ${gapArrow(698, 762)}
  ${bridge(730, ['arranged —', 'now move it'])}
  ${island(762, 210, '#fef3c7', ['7.3 · the write path'], ['the page cache — a write', 'lands dirty · write-through', 'pushes, write-back waits', 'the queue: head 40 ·', 'requests 12, 78, 9, 90,', '34, 58 → FCFS 324 · SSTF', '112 · SCAN 131 · C-SCAN 84'], 'SSD honesty: no arm, no seeks')}
  ${gapArrow(972, 1036)}
  ${bridge(1004, ['write-back', 'opens the', 'window'])}
  ${island(1036, 210, '#fef3c7', ['7.4 · the durability ledger'], ['the crash window — data', 'and metadata disagree', 'the replay: tx1, tx2', 'applied · tx3 ignored', '· idempotent · the three-', 'step discipline · the', 'flush barrier'], 'the flush — the only barrier')}
  ${gapArrow(1246, 1310)}
  ${bridge(1278, ['the craft on', 'real ground'])}
  ${island(1310, 138, '#ffedd5', ['ch. 8 · the Linux', 'Practice Pole'], ['the real ext4 craft', 'on this ground —', 'extents · the journal', 'in production · procfs,', 'sysctl — every choice', 'this unit priced, shipped', ''], 'walk it for real')}
  <text x="730" y="332" text-anchor="middle" fill="#0f766e" font-size="11" font-style="italic">read left to right: the store comes due, the bytes are named and keyed, placed and priced, walked and scheduled, made durable — one unit, four flagships</text>
  <text x="730" y="352" text-anchor="middle" fill="#65a30d" font-size="10.5">every number on every island is the engine-verified census — recite it cold, rebuild it from nothing</text>
</svg>`
}

// Figure 2 — the three bloodlines: four seat columns crossed by three
// rows (METADATA, LAYOUT, DURABILITY); every chip files a pinned fact
// on exactly one line.
function os7RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const colX = [150, 350, 550, 750]
  const colCx = colX.map((x) => x + 90)
  const heads = ['7.1 · the inode census', '7.2 · allocation', '7.3 · the write path', '7.4 · the durability ledger']
  const chip = (col: number, y: number, fill: string, stroke: string, ink: string, lines: string[]): string => {
    let s = `<rect x="${colX[col]}" y="${y}" width="180" height="108" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
    lines.forEach((ln, i) => {
      s += `<text x="${colCx[col]}" y="${y + 22 + i * 17}" text-anchor="middle" fill="${ink}" font-size="9.8"${i === 0 ? ' font-weight="700"' : ''} ${halo}>${ln}</text>`
    })
    return s
  }
  const link = (col: number, y: number, stroke: string): string =>
    `<line x1="${colX[col] + 180}" y1="${y + 54}" x2="${colX[col + 1]}" y2="${y + 54}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3 3"/>`
  const rows = [
    { y: 96, label: 'METADATA', sub: 'the facts, their keys', ink: '#166534', stroke: '#16a34a', fill: '#fef3c7' },
    { y: 216, label: 'LAYOUT', sub: 'where the bytes live', ink: '#0f766e', stroke: '#0d9488', fill: '#ffedd5' },
    { y: 336, label: 'DURABILITY', sub: 'what survives the crash', ink: '#166534', stroke: '#d97706', fill: '#fef3c7' },
  ]
  let grid = ''
  rows.forEach((r) => {
    grid += `<text x="75" y="${r.y + 50}" text-anchor="middle" fill="${r.ink}" font-size="11" font-weight="700" ${halo}>${r.label}</text>`
    grid += `<text x="75" y="${r.y + 66}" text-anchor="middle" fill="#65a30d" font-size="9.5" ${halo}>${r.sub}</text>`
    for (let c = 0; c < 3; c++) grid += link(c, r.y, r.stroke)
  })
  return `<svg viewBox="0 0 940 500" role="img" aria-label="The three bloodlines as a grid: four seat columns crossed by three rows. The METADATA row runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the metadata-as-pages fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. The LAYOUT row runs the pointer ladder 12 direct plus 3 indirect reaching 48 KB, 4 MB and 4 GB, the three methods priced plus the FAT echo and the bitmap with its 9-free refusal, the queue ordering the arm’s tour with totals 324, 112, 131 and 84, and the checkpoint landing the log’s order into the real structures. The DURABILITY row runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the journal’s replay with the flush as the only true barrier." ${font}>
  <text x="470" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the three bloodlines — three lines across four seats</text>
  <text x="470" y="44" text-anchor="middle" fill="#65a30d" font-size="11">METADATA carries the facts and their keys · LAYOUT carries placement · DURABILITY carries survival</text>
  ${heads
    .map(
      (h, i) =>
        `<text x="${colCx[i]}" y="80" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>${h}</text>`,
    )
    .join('')}
  ${grid}
  ${chip(0, 96, '#fef3c7', '#16a34a', '#166534', ['the attribute census —', 'name · identifier · type ·', 'location · size · protection', 'owner · time/date; the inode', 'number is the metadata key'])}
  ${chip(1, 96, '#fef3c7', '#16a34a', '#166534', ['the directory: a table of', '(name, inode) pairs — the', 'linear list vs the hash', 'table, the dentry cache', 'above, hard links → the DAG'])}
  ${chip(2, 96, '#fef3c7', '#16a34a', '#166534', ['metadata is pages too —', 'the size and the free map', 'ride the same cache and', 'queue (the crash pair,', 'named before 7.4)'])}
  ${chip(3, 96, '#fef3c7', '#16a34a', '#166534', ['the journal keeps the', 'pair honest: tx1, tx2', 'applied, tx3 ignored —', 'metadata restored', 'idempotently across crashes'])}
  ${chip(0, 216, '#ffedd5', '#0d9488', '#0f766e', ['the pointer ladder —', '12 direct + 3 indirect,', 'reaching 48 KB + 4 MB', '+ 4 GB: the inode’s own', 'map of the file’s blocks'])}
  ${chip(1, 216, '#ffedd5', '#0d9488', '#0f766e', ['the methods priced:', 'contiguous · linked ·', 'indexed + the FAT echo', '+ the bitmap: 9 free in', 'three runs — the refusal'])}
  ${chip(2, 216, '#ffedd5', '#0d9488', '#0f766e', ['the queue orders the', 'arm’s tour of the layout', '— 324 / 112 / 131 / 84', 'on the pinned queue; the', 'cache decides what crosses'])}
  ${chip(3, 216, '#ffedd5', '#0d9488', '#0f766e', ['the checkpoint lands the', 'log’s order into the real', 'structures — the disk’s', 'final layout, made', 'honest by the replay'])}
  ${chip(0, 336, '#fef3c7', '#d97706', '#166534', ['the file IS the durable', 'unit — data outlives the', 'process that wrote it;', 'the census records what', 'must outlive'])}
  ${chip(1, 336, '#fef3c7', '#d97706', '#166534', ['the link count guards', 'deletion — the data dies', 'only at count zero, with', 'no process holding the', 'file open'])}
  ${chip(2, 336, '#fef3c7', '#d97706', '#166534', ['write-through pays now,', 'write-back pays later —', 'between return and flush', 'yawns the crash window', '7.4 must answer'])}
  ${chip(3, 336, '#fef3c7', '#d97706', '#166534', ['fsck’s whole-disk minutes', 'cured by the journal’s', 'one-pass replay; the FTL', 'reorders internally —', 'the flush, only the flush'])}
  <text x="470" y="472" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>trace any one line across the four columns — every fact files on exactly one bloodline</text>
  <text x="470" y="490" text-anchor="middle" fill="#65a30d" font-size="10.5">the numbers on every chip are the census you must recite cold</text>
</svg>`
}

export const blocks7Ra: Block[] = [
  {
    kind: 'para',
    text: 'A unit review has one honest job: to make sure the four lessons you just read come back to you as one thing. Unit 7 opened the store that chapter 6 promised and never described — the nonvolatile ground under every page the pager fetched and wrote back — and it did so in four movements that hand the baton more literally than any unit so far. Lesson 7.1 asked what a file is and answered with a split: the name in the directory, everything else in the inode, and a ladder of pointers reaching 48 KB, 4 MB, 4 GB. Lesson 7.2 asked what the pointers point at and priced the three classical answers — contiguous, linked, indexed — beside the free map that all of them must consult. Lesson 7.3 walked a single write down from the call to the platter and let four schedulers fight over the order of its queue. Lesson 7.4 stood exactly where every fast policy had been quietly cheating — the crash — and installed the journal that makes laziness honest. This lesson closes the ring: recite the census, walk the concept map, trace the three bloodlines, reckon the trades, lay out the drill week, climb the self-test ladder, and stand at the door of chapter 8.',
  },
  {
    kind: 'para',
    text: 'Start with the warning every review in this book carries, because it is the difference between recognising and owning. Every number below is engine-verified — the same pin table that graded the four seats’ own witnesses grades the recitations here — and the numbers are quoted exactly: the reach ladder 48 KB + 4 MB + 4 GB, with the 5-MB file touching the double rung; the 16-block bitmap holding 9 free blocks in runs 0-3, 7-8 and 11-13, the 3-block first fit at 0, 1, 2, the 4-block fit at 0-3, and the 5-block refusal; the disk queue at head 40 with requests 12, 78, 9, 90, 34, 58, walked to FCFS 324, SSTF 112, SCAN 131 and C-SCAN 84; and the journal replay with tx1 and tx2 applied, tx3 ignored, idempotent. Treat each of these as a fact you can rebuild from nothing — a fact you can price on a blank page — not a string you would recognise on a flashcard.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Recite the four seats’ engine-verified flagships — the witnesses, quoted exactly, rebuilt cold.',
      'Walk the concept map: one chain from chapter 6’s backing-store promise to chapter 8’s real ext4, every bridge named.',
      'Trace the three bloodlines — METADATA, LAYOUT, DURABILITY — across all four seats, and file every fact on its line.',
      'Reckon the unit’s honest trades: random access against fragmentation, the small-file index tax, write-back speed against the crash window, journal throughput against full-data safety.',
      'Lay out the one-week drill — keepers re-derived, forgettables only re-named — and climb the ten-question self-test ladder against honest keys.',
      'Stand at the doorstep of chapter 8, the Linux Practice Pole, with the GATE register in hand.',
    ],
  },
  { kind: 'heading', text: 'The Unit Census: Four Seats, Four Flagships' },
  {
    kind: 'para',
    text: 'Why numbers first? Because in this unit, even more than in the chapter before it, the ideas live in their witnesses. The name-inode split is not an abstraction — it is the rename that edits one directory entry while the inode, unbothered, holds every other fact of the file. Fragmentation is not a mood — it is 9 free blocks out of 16 refusing a 5-block file because the longest run is 4. Scheduling is not a metaphor — it is 324 cylinders of honest thrashing cut to 112 by greed and to 84 by a one-way sweep. Durability is not a slogan — it is a replay that re-applies two transactions, ignores a third, and lands the same state whether it runs once or twice. Recite the census and you hold the unit’s skeleton; the prose of four lessons then has somewhere to hang.',
  },
  {
    kind: 'table',
    caption: 'The unit census — the four flagships, exactly as the engine verified them.',
    head: ['Seat', 'The flagship, exactly as the engine verified it'],
    rows: [
      [
        '7.1 · the inode census',
        'The name-inode split: the NAME lives in the directory — a mapping of name to inode number — and EVERYTHING ELSE lives in the inode: the type, size, timestamps, protection and the block pointers; renaming edits only the directory entry, and the inode never knows its own name. The reach ladder on 4-KB blocks with 4-byte pointers (1,024 pointers per block): 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double-indirect adds 4 GB — and a 5-MB file touches the double rung. Hard links: a second directory entry pointing at the same inode, the link count going 1 → 2, the data dying only at count zero with no process holding the file open.',
      ],
      [
        '7.2 · the allocation census',
        'The three methods priced: CONTIGUOUS — one run, random access is arithmetic, but the extent must be found and files cannot grow gracefully; LINKED — a block pointer per block, no external fragmentation, but random access walks the chain; INDEXED — one pointer array in a single block, but small files pay a whole index block and large files chain. The FAT echo: the pointers pulled out of the data blocks into one in-memory table. The bitmap walk: 16 blocks, 9 free in runs 0-3 (4), 7-8 (2) and 11-13 (3) — a 3-block file first-fits at 0, 1, 2 (the engine’s alternative: 11, 12, 13); a 4-block file fits at 0-3; a 5-block file is refused, the longest run being 4. And with hard links the directory tree becomes a DAG.',
      ],
      [
        '7.3 · the write path',
        'A write lands in the PAGE CACHE first, marked dirty; write-through pushes through to disk at each write (safe, slow), write-back flushes lazily (fast — and the durability question 7.4 inherits); reads are served from the cache on hits, and read-ahead is named. The queue: head at 40, requests 12, 78, 9, 90, 34, 58 — FCFS 324 (the arrival order walked), SSTF 112 (34 first, then 12, 9, 58, 78, 90 — the closest-first greed), SCAN 131 (40 up to 58, 78, 90, then down 34, 12, 9), C-SCAN 84 (40 up to 90, wrap, 0 up to 34). The honesty: SSTF can starve far requests; on an SSD there is no seek arm, and the scheduler degenerates.',
      ],
      [
        '7.4 · the durability ledger',
        'Appending a block touches TWO structures — the data block, and the inode’s size plus the free-map update; a crash between the writes orphans the block (paid for, invisible) or leaves the file claiming garbage. The journal replay: the write-ahead log records each transaction before the structures are touched; the crash lands after tx2’s commit; on reboot tx1 (the size 4100 + block 25 = data A) and tx2 (the free-map clear + block 26 = data B) are re-applied, and tx3 (the size 4600 + block 30 = data C) is ignored — no commit record, its two operations never promised — and the replay is idempotent. The three-step discipline: write the intent, write the COMMIT record, later CHECKPOINT and free the log. The metadata journal (ext4’s default) against the full-data journal (ext3’s original mode); the flush is the only true barrier on flash.',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four flagships as one story and the unit stops being a pile of mechanisms. A file needs an identity that outlives its names, and the split gives it one (7.1). The identity’s pointers need something to point at, and the allocation methods price the choices against the free map (7.2). The chosen layout is a static truth until a write must travel it — down through the page cache, onto a device queue, under an arm that hates disorder (7.3). And every speed the path buys is a loan against the platter, repayable on a schedule a crash may interrupt — the journal is the honest repayment plan (7.4). Four seats, one escalation: name it, place it, move it, keep it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite seat 7.1 — the split, the ladder, the two links.',
    steps: [
      'Take the split first, because everything else in the seat hangs off it: the NAME lives in the directory — one row of a table mapping names to inode numbers — and EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers. The identifier, the inode number, is the metadata key; the name is just a directory entry pointing at it.',
      'So the rename is the cheapest possible metadata operation: delete the old entry, add the new one — same inode number, same link count, same timestamps. The inode never knows its own name.',
      'Now the ladder, with 4-KB blocks and 4-byte pointers: one block holds 4,096 ÷ 4 = 1,024 pointers. The 12 direct pointers reach 12 × 4,096 = 49,152 bytes — 48 KB — with ONE metadata read; the single-indirect block adds 1,024 more pointers, reaching 4 MB; the double-indirect adds 1,024 × 1,024, reaching 4 GB; the ladder reads 48 KB + 4 MB + 4 GB, with the triple-indirect squared once more.',
      'Check the census witness: a 5-MB file is 5 × 1,048,576 = 5,242,880 bytes, and the direct and single rungs together reach only 49,152 + 4,194,304 = 4,243,456 bytes — so the 5-MB file touches the double rung, and the triple never stirs.',
      'Hence the two links: a hard link is a second directory entry pointing at the SAME inode — the link count goes 1 → 2, deleting one entry decrements it, and the data dies only when the count reaches zero AND no process holds the file open. The symbolic link is a separate small file whose CONTENT is a path — delete the target and the symlink dangles.',
    ],
    answer:
      'Name in the directory, everything else in the inode; the rename edits one entry and stops. The ladder: 48 KB + 4 MB + 4 GB; the 5-MB file touches the double rung. Hard links share the inode with a count; symlinks dangle.',
  },
  {
    kind: 'para',
    text: 'The census’s honest note deserves its echo: the design prices the common case. Twelve direct pointers sound stingy until you ask what most files weigh — small — and then they sound like exactly the right bet: one metadata read covers the typical file entire, and the rungs that cost extra reads are the rungs atypical files must pay for. That is the first appearance of a pattern this unit plays four times: pay for what you actually use, and make the common case cheap even — especially — when the general case is expensive.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Recite seat 7.2 — one file, three bills, one refusal.',
    steps: [
      'Take the three methods as one ledger on the same five-block file. CONTIGUOUS: the file occupies one run — random access is arithmetic, file block i at start + i, nothing on the disk consulted; the bill is that the run must EXIST (external fragmentation, 6.1’s disease back for files) and that the size must be guessed at creation.',
      'So LINKED: a block pointer per block, any free block serves, growth is one link on the tail — and random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
      'Now INDEXED: one pointer array in a single index block — random access is arithmetic on the index; the bill is the small-file tax (a whole index block per file) and the chaining or laddering that large files need — the multi-level echo of 6.2’s page tables, one level up.',
      'Check the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table — random access still walks the chain, but through the cached table rather than the disk; the MS-DOS and USB-stick heritage, named.',
      'Now the free map every method must consult, walked: the 16-block bitmap has 9 free blocks in runs 0-3 (4), 7-8 (2) and 11-13 (3). A 3-block file first-fits at 0, 1, 2 — the engine’s alternative is 11, 12, 13; a 4-block file fits at 0-3; a 5-block file cannot fit ANYWHERE contiguously, because the longest run is 4.',
      'Hence the refusal’s lesson: 9 free blocks, and no run of five — fragmentation again, at the free-map level, 6.1’s witness one storey down (the total suffices, no single hole does). And once hard links let one inode appear under two paths, the directory tree becomes a DAG — the shared subtree cannot be deleted along both paths at once, and the link count stands guard.',
    ],
    answer:
      'Contiguous: arithmetic, but find the run and guess the size. Linked: any block serves, but the walk and the pointer tax. Indexed: arithmetic on the index, but the small-file tax and the chaining. FAT: the chain in one cached table. The bitmap: 3-block at 0-2, 4-block at 0-3, 5-block refused — longest run 4.',
  },
  {
    kind: 'para',
    text: 'Notice the rhyme the census keeps insisting on. Chapter 6’s opening lesson watched free memory totalling 190 KB refuse a 100-KB request because no single hole was large enough; 7.2’s bitmap watches nine free blocks refuse a 5-block file for exactly the same reason. The disease is one disease — contiguity demanded of a shattered store — and the cures rhyme too: scatter the pieces and keep a map (the linked and indexed methods, the page tables’ echo), or keep the arithmetic and manage the runs (the bitmap’s first-fit walk). When an examiner dresses the old witness in fresh numbers, that is the rhyme to hear.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recite seat 7.3 — the path down, and the four bills of one queue.',
    steps: [
      'Take the write path first: a write lands in the PAGE CACHE first — the page is marked dirty, changed in memory and owed to the disk. Write-through pushes through to the disk at each write: safe, slow. Write-back flushes lazily in batches: fast — and the durability question that 7.4 inherits. Reads are served from the cache on hits, and the read-ahead prefetch is named.',
      'So the queue: the head rests at cylinder 40 when the requests arrive — 12, 78, 9, 90, 34, 58. FCFS walks the arrival order: 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders of honest thrashing.',
      'Now SSTF, the closest-first greed: from 40 the nearest is 34 (6), then 12 (22), then 9 (3), then 58 (49), then 78 (20), then 90 (12) — 112 cylinders, service order 34, 12, 9, 58, 78, 90.',
      'Check SCAN, the elevator: up from 40 through 58 and 78 to 90 — 50 cylinders — then down through 34, 12 and 9 — 81 more — for 131. And C-SCAN, one way only: up to 90 (50), the wrap to 0 uncharged, then up through 9, 12 and 34 (34) — 84 in total, the uniform wait bought with an empty return.',
      'Hence the spread prices the policies — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the two admissions that keep it honest: SSTF’s greed can starve far requests (our own 90 arrived fourth and was served last), and on an SSD there is no seek arm at all — every block equally far — so the scheduler degenerates toward simple FCFS with merging.',
    ],
    answer:
      'Cache first, dirty; write-through pays per write, write-back batches. FCFS 324, SSTF 112 (34, 12, 9, 58, 78, 90), SCAN 131 (50 up, 81 down), C-SCAN 84 (wrap uncharged); SSTF starves, and the SSD has no arm.',
  },
  {
    kind: 'para',
    text: 'Hold the spread up to the light, because it is the unit’s cheapest lesson and its most quotable: order alone cut the arm’s travel from 324 to 112 — nearly two-thirds — without touching the hardware, the queue or a single request. Nothing else in the chapter buys that much for that little. But hold the honesty up beside it: 112 is the greedy number, and greed has a victim — the request at 90, whose distance grew to 81 cylinders before the queue drained, and which under a sustained middle-band stream would never have been reached at all. The elevator and the one-way sweep exist precisely to cap that wait, and their totals, 131 and 84, are what the cap costs.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recite seat 7.4 — the window, the replay, the barrier.',
    steps: [
      'Take the crash-consistency witness: appending a block to a file touches TWO structures — the data block itself, and the inode’s size plus the free-map update. A crash between the two writes leaves either an orphaned block (written, paid for, invisible — the size never grew) or a file claiming garbage (the size grew, the data never landed). The reorder is the whole problem: data-before-metadata and metadata-before-data crash differently, and neither order is safe alone.',
      'So the journal, walked on our three transactions: the write-ahead log records each transaction BEFORE the disk structures are touched. tx1 — inode size 4100, block 25 = data A — committed. tx2 — free-map clear, block 26 = data B — committed. tx3 — inode size 4600, block 30 = data C — no commit record. The crash lands after tx2’s commit.',
      'Now the replay: on reboot, re-apply tx1 and tx2 — the applied list is (1, inode size), (1, block 25), (2, free-map clear), (2, block 26) — and IGNORE tx3 entirely: without a commit record, its two operations were never promised.',
      'Check the idempotence, the property that makes automatic replay safe: the operations are assignments, not increments — setting the size to 4100 twice lands the same state as setting it once — so running the replay twice lands exactly where running it once did.',
      'Hence the discipline and the modes: the three steps — write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log space. The metadata journal (ext4’s default) journals only the metadata and orders the data writes; the full-data journal (ext3’s original mode) journals both, at a throughput price. And the flash honesty closes the seat: the wear-levelling translation layer reorders everything internally, so the flush command — the fsync barrier — is the only true barrier.',
    ],
    answer:
      'Two structures, one crash, two corruptions; the journal records intent first; the replay re-applies tx1 and tx2, ignores tx3, idempotently; intent → commit → checkpoint; metadata against full-data; the flush is the only barrier flash honours.',
  },
  {
    kind: 'para',
    text: 'The seat’s arc deserves its one-line history, because it explains why the machinery looks the way it does. The old cure was fsck: on boot, walk the whole disk, check every inode and block against the free map, fix orphans and lies — slow, minutes on big disks, and paid on EVERY crash. The journal cures the cure: instead of auditing everything after the fact, promise the small thing in advance — write down what you are about to do, mark it committed, and do it at leisure. Recovery shrinks from a whole-disk interrogation to a single pass over a short log. That trade — a little written-down intent in exchange for a lot of recovery time — is the unit’s last and best bargain.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the inode',
        def: 'the file’s own record — type, size, timestamps, protection and the block pointers — everything except the name; the name lives in the directory, and the inode never knows its own name.',
      },
      {
        term: 'the reach ladder',
        def: 'the inode’s pointer rungs on 4-KB blocks with 4-byte pointers: 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double adds 4 GB — the 5-MB file touches the double rung, and the design prices the common small file.',
      },
      {
        term: 'the hard link',
        def: 'a second directory entry pointing at the SAME inode; the link count goes 1 → 2, and the data dies only when the count reaches zero with no process holding the file open.',
      },
      {
        term: 'the File Allocation Table (FAT)',
        def: 'the linked allocation method with the pointers pulled out of the data blocks into one in-memory table — the chain still walks, but through cache rather than disk; the MS-DOS and USB-stick heritage.',
      },
      {
        term: 'the free-space bitmap',
        def: 'the bit-vector map of free blocks — on our census 16 blocks with 9 free in runs 0-3, 7-8 and 11-13; first fit walks it from the bottom, and the 5-block file is refused because the longest run is 4.',
      },
      {
        term: 'the page cache',
        def: 'the kernel-memory intercept where a write lands first, marked dirty — reads are served from it on hits, and write-back defers the crossing.',
      },
      {
        term: 'the disk schedulers',
        def: 'the orderers of the device queue — on the pinned queue (head 40; requests 12, 78, 9, 90, 34, 58): FCFS 324, SSTF 112, SCAN 131, C-SCAN 84; SSTF can starve far requests, and the SSD has no arm.',
      },
      {
        term: 'the crash window',
        def: 'the gap write-back opens between the return of a write and its flush — the only copy lives in memory, and a crash there leaves data and metadata disagreeing.',
      },
      {
        term: 'the journal',
        def: 'the write-ahead log: intent written first, commit record second, checkpoint later; the replay re-applies committed transactions and ignores the uncommitted — idempotently.',
      },
      {
        term: 'the flush barrier',
        def: 'the command that crosses the flash translation layer’s internal reordering — on wear-levelled flash, the only true barrier; the fsync honesty.',
      },
    ],
  },
  { kind: 'heading', text: 'The Concept Map: One Honest Chain' },
  {
    kind: 'para',
    text: 'A map before a ladder, because testing is pointless if the unit is still four separate drawers. The unit is one chain with named bridges, drawn end to end below: chapter 6’s promise on the left, the four seats as stations, chapter 8’s practice on the right. What the map adds that a table cannot is the direction of travel — each bridge is a demand inherited or a question handed on — so when memory of a seat blurs, you can recover it from its neighbours rather than rereading it.',
  },
  {
    kind: 'figure',
    caption:
      'The unit map: chapter 6’s unopened backing store enters at the left; the four seats stand as stations — 7.1 the name-inode split with the ladder 48 KB + 4 MB + 4 GB, 7.2 the three methods with the FAT echo and the 16-block bitmap, 7.3 the page cache with the queue at head 40 priced 324 / 112 / 131 / 84, 7.4 the crash window with the journal replay and the flush barrier; chapter 8’s practice pole waits at the right. The bridges read: the store comes due, the pointers need targets, arranged — now move it, write-back opens the window, the craft on real ground.',
    svg: os7RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the bridges one by one, because each carries a real handoff. The entry bridge — the store comes due — is chapter 6’s unpaid bill: demand paging fetched and wrote back pages on a backing store it never opened, and this unit owns that store, with the file as the durable unit, the thing that outlives the process. The bridge from 7.1 to 7.2 — the pointers need targets — is the question the ladder begs: a pointer’s number is decided by an allocation policy, and every policy has a price list. The bridge from 7.2 to 7.3 — arranged, now move it — is the difference between a map and a journey: layout is a static truth, and a write is an event that must descend the cache, the queue and the arm. The bridge from 7.3 to 7.4 — write-back opens the window — is the bill for speed: between the return and the flush, the machine’s honesty depends on a schedule a crash may interrupt. And the exit bridge — the craft on real ground — hands everything to chapter 8, where the real ext4 walks this exact territory in production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chain is the unit, not the four titles',
    text: 'If you can narrate the five bridges from memory, you own the unit’s causal spine: a store comes due (ch. 6), a file is named and keyed (7.1), its blocks are placed and priced (7.2), its writes are walked and scheduled (7.3), its crashes are answered (7.4), and the craft ships (ch. 8). The seats’ individual mechanisms — fit policies, index blocks, elevators, commit records — are local furniture along that spine. When an exam question arrives, place it on the chain first and its scope is already half-decided.',
  },
  { kind: 'heading', text: 'The Three Bloodlines: Metadata, Layout, Durability' },
  {
    kind: 'para',
    text: 'The map runs left to right; the bloodlines run across it. Every fact in the unit files on exactly one of three lines, and knowing which line a fact sits on is the fastest retrieval cue this review can give you. The METADATA line carries the facts and their keys — what is recorded, and where the record lives. The LAYOUT line carries placement — where the bytes sit, and what it costs to reach them. The DURABILITY line carries survival — which promises outlive a crash, and what enforces them.',
  },
  {
    kind: 'figure',
    caption:
      'The three bloodlines as a grid: four seat columns crossed by three rows. METADATA runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. LAYOUT runs the pointer ladder 48 KB + 4 MB + 4 GB, the three methods with the FAT echo and the 9-free bitmap, the queue as the arm’s tour at 324 / 112 / 131 / 84, and the checkpoint landing the log’s order. DURABILITY runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the replay with the flush as the only true barrier.',
    svg: os7RBloodlinesSvg(),
  },
  {
    kind: 'para',
    text: 'The METADATA line: attributes → the inode → directories → the DAG. It begins with the attribute census — name, identifier, type, location, size, protection, owner, time and date — and immediately splits the facts from the key: the name lives in the directory, everything else in the inode. Directories are themselves priced structures (the linear list against the hash table, the dentry cache riding above), and the moment hard links exist the tidy tree becomes a directed acyclic graph guarded by the link count. At the unit’s far end the line turns urgent: metadata is pages too — the size and the free map ride the same cache and queue as the data — and the journal exists to keep that pair honest across a crash.',
  },
  {
    kind: 'para',
    text: 'The LAYOUT line: contiguous → linked → indexed → the FAT → the bitmap. It begins in the inode’s pointer ladder — the file’s own map of its blocks, 12 direct and three indirect rungs — passes through the three priced methods and the FAT’s cached consolidation of the chain, and ends at the free map every placement must consult, with the bitmap’s nine-free refusal as its witness. Even the schedulers serve this line: the queue is the arm’s tour of the layout, and ordering it well is placement in time — the same blocks, visited in the order that costs least.',
  },
  {
    kind: 'para',
    text: 'The DURABILITY line: write-through against write-back → the crash window → fsck → the journal → the flush. It begins at the write path’s fork — pay the chasm now, or batch and pay later — opens the window between return and flush, tries the old whole-disk cure and finds it minutes long, replaces it with the journal’s one-pass replay, and ends at the only barrier wear-levelled flash respects. The line’s census question, asked at every station: what exactly survives the crash, and who promised it?',
  },
]
