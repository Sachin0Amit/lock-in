import type { Block, Lesson } from '../../src/data/library/types'
export const blocks7Ra: Block[] = [
  {
    kind: 'para',
    text: 'A unit review has one honest job: to make sure the four lessons you just read come back to you as one thing. Think of tidying your toy shelf after playtime. You lift every toy, say its name out loud, and put it back where it belongs. That is this lesson. Unit 7 opened the store that chapter 6 promised and never described. That store is the nonvolatile ground — the memory that stays put even when the power goes off — under every page the pager fetched and wrote back. It opened in four movements, and each one hands the baton to the next. Lesson 7.1 asked what a file is, and answered with a split: the name in the directory, everything else in the inode, and a ladder of pointers reaching 48 KB, 4 MB, 4 GB. Lesson 7.2 asked what the pointers point at, and priced the three classical answers — contiguous, linked, indexed — beside the free map that all of them must consult. Lesson 7.3 walked a single write down from the call to the platter, and let four schedulers fight over the order of its queue. Lesson 7.4 stood exactly where every fast policy had been quietly cheating — at the crash — and installed the journal that makes laziness honest. This lesson closes the ring. We recite the census. We walk the concept map. We trace the three bloodlines. We reckon the trades. We lay out the drill week. We climb the self-test ladder. And we stand at the door of chapter 8.',
  },
  {
    kind: 'para',
    text: 'Start with the warning every review in this book carries, because it is the difference between recognising and owning. Picture a flashcard. You look, you nod — you recognise it. But could you rebuild it from nothing on a blank page? That is owning. Every number below is engine-verified — the same pin table that graded the four seats’ own witnesses grades the recitations here — and the numbers are quoted exactly. The reach ladder: 48 KB + 4 MB + 4 GB, with the 5-MB file touching the double rung. The 16-block bitmap: 9 free blocks in runs 0-3, 7-8 and 11-13, the 3-block first fit at 0, 1, 2, the 4-block fit at 0-3, and the 5-block refusal. The disk queue: head 40 with requests 12, 78, 9, 90, 34, 58, walked to FCFS 324, SSTF 112, SCAN 131 and C-SCAN 84. The journal replay: tx1 and tx2 applied, tx3 ignored, idempotent. Treat each of these as a fact you can rebuild from nothing — a fact you can price on a blank page — not a string you would recognise on a flashcard.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Say the four seats’ engine-verified flagships out loud — the witnesses, quoted exactly, rebuilt cold.',
      'Walk the concept map: one chain, from chapter 6’s backing-store promise to chapter 8’s real ext4. Name every bridge as you cross it.',
      'Trace the three bloodlines — METADATA, LAYOUT, DURABILITY — across all four seats. File every fact on its own line.',
      'Reckon the unit’s honest trades: random access against fragmentation, the small-file index tax, write-back speed against the crash window, journal throughput against full-data safety. Every trade has a deal and a bill.',
      'Lay out the one-week drill — keepers re-derived, forgettables only re-named. Then climb the ten-question self-test ladder against honest keys.',
      'Stand at the doorstep of chapter 8, the Linux Practice Pole. Hold the GATE register in your hand.',
    ],
  },
  { kind: 'heading', text: 'The Unit Census: Four Seats, Four Flagships' },
  {
    kind: 'para',
    text: 'Why do we count numbers first? Because in this unit, even more than in the chapter before it, the ideas live inside their witnesses. A witness is a worked example with real numbers in it — the way you remember your birthday party by counting the candles. The name-inode split is not a ghost idea. It is the rename that edits one directory entry while the inode, unbothered, keeps every other fact of the file. Fragmentation is not a mood. It is 9 free blocks out of 16 refusing a 5-block file, because the longest run is 4. Scheduling is not a metaphor. It is 324 cylinders of honest thrashing cut to 112 by greed and to 84 by a one-way sweep. Durability is not a slogan. It is a replay that re-applies two transactions, ignores a third, and lands the same state whether it runs once or twice. Recite the census and you hold the unit’s skeleton. Then the prose of four lessons has somewhere to hang.',
  },
  {
    kind: 'table',
    caption: 'The unit census — the four flagships, exactly as the engine verified them. Say each one back, like naming your toys after playtime.',
    head: ['Seat', 'The flagship, exactly as the engine verified it'],
    rows: [
      [
        '7.1 · the inode census',
        'The name-inode split: the NAME lives in the directory — a mapping of name to inode number — and EVERYTHING ELSE lives in the inode: the type, size, timestamps, protection and the block pointers. Renaming edits only the directory entry. The inode never knows its own name. The reach ladder, on 4-KB blocks with 4-byte pointers, holds 1,024 pointers per block: the 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double-indirect adds 4 GB — and a 5-MB file touches the double rung. Hard links: a second directory entry pointing at the same inode. The link count goes 1 → 2. The data dies only at count zero, with no process holding the file open.',
      ],
      [
        '7.2 · the allocation census',
        'The three methods, priced. CONTIGUOUS: one run — random access is arithmetic, but the extent must be found, and files cannot grow gracefully. LINKED: a block pointer per block — no external fragmentation, but random access walks the chain. INDEXED: one pointer array in a single block — but small files pay a whole index block, and large files chain. The FAT echo: the pointers pulled out of the data blocks into one in-memory table. The bitmap walk: 16 blocks, 9 free in runs 0-3 (4), 7-8 (2) and 11-13 (3). A 3-block file first-fits at 0, 1, 2 — the engine’s alternative: 11, 12, 13. A 4-block file fits at 0-3. A 5-block file is refused: the longest run is 4. And with hard links the directory tree becomes a DAG.',
      ],
      [
        '7.3 · the write path',
        'A write lands in the PAGE CACHE first, marked dirty. Write-through pushes through to disk at each write — safe, slow. Write-back flushes lazily — fast, and the durability question 7.4 inherits. Reads are served from the cache on hits, and read-ahead is named. The queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS 324 — the arrival order walked. SSTF 112 — 34 first, then 12, 9, 58, 78, 90: the closest-first greed. SCAN 131 — 40 up to 58, 78, 90, then down 34, 12, 9. C-SCAN 84 — 40 up to 90, wrap, 0 up to 34. The honesty: SSTF can starve far requests. On an SSD there is no seek arm, and the scheduler degenerates.',
      ],
      [
        '7.4 · the durability ledger',
        'Appending a block touches TWO structures — the data block, and the inode’s size plus the free-map update. A crash between the writes orphans the block — paid for, invisible — or leaves the file claiming garbage. The journal replay: the write-ahead log records each transaction before the structures are touched. The crash lands after tx2’s commit. On reboot, tx1 (the size 4100 + block 25 = data A) and tx2 (the free-map clear + block 26 = data B) are re-applied. tx3 (the size 4600 + block 30 = data C) is ignored — no commit record, its two operations never promised. And the replay is idempotent. The three-step discipline: write the intent, write the COMMIT record, later CHECKPOINT and free the log. The metadata journal is ext4’s default. The full-data journal is ext3’s original mode. And the flush is the only true barrier on flash.',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four flagships as one story, and the unit stops being a pile of mechanisms. A file needs an identity that outlives its names, and the split gives it one (7.1). The identity’s pointers need something to point at, and the allocation methods price the choices against the free map (7.2). The chosen layout is a static truth — until a write must travel it. Then the write descends through the page cache, onto a device queue, under an arm that hates disorder (7.3). And every speed the path buys is a loan against the platter, repayable on a schedule a crash may interrupt. The journal is the honest repayment plan (7.4). Four seats, one escalation: name it, place it, move it, keep it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite seat 7.1 — the split, the ladder, the two links.',
    steps: [
      'Take the split first, because everything else in the seat hangs off it. The NAME lives in the directory — one row of a table mapping names to inode numbers. And EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers. The identifier, the inode number, is the metadata key. The name is just a directory entry pointing at it.',
      'So the rename is the cheapest possible metadata operation. Delete the old entry. Add the new one. Same inode number, same link count, same timestamps. The inode never knows its own name.',
      'Now the ladder, with 4-KB blocks and 4-byte pointers. One block holds 4,096 ÷ 4 = 1,024 pointers. The 12 direct pointers reach 12 × 4,096 = 49,152 bytes — 48 KB — with ONE metadata read. The single-indirect block adds 1,024 more pointers, reaching 4 MB. The double-indirect adds 1,024 × 1,024, reaching 4 GB. So the ladder reads 48 KB + 4 MB + 4 GB, with the triple-indirect squared once more.',
      'Check the census witness. A 5-MB file is 5 × 1,048,576 = 5,242,880 bytes. The direct and single rungs together reach only 49,152 + 4,194,304 = 4,243,456 bytes. So the 5-MB file touches the double rung, and the triple never stirs.',
      'Hence the two links. A hard link is a second directory entry pointing at the SAME inode. The link count goes 1 → 2. Deleting one entry decrements it. And the data dies only when the count reaches zero AND no process holds the file open. The symbolic link is a separate small file whose CONTENT is a path. Delete the target, and the symlink dangles.',
    ],
    answer:
      'Name in the directory, everything else in the inode; the rename edits one entry and stops. The ladder: 48 KB + 4 MB + 4 GB; the 5-MB file touches the double rung. Hard links share the inode with a count; symlinks dangle.',
  },
  {
    kind: 'para',
    text: 'The census’s honest note deserves its echo: the design prices the common case. Twelve direct pointers sound stingy at first. Then ask what most files weigh. Small. So the twelve pointers sound like exactly the right bet: one metadata read covers the typical file entire, and the rungs that cost extra reads are the rungs atypical files must pay for. Think of a school bus with twelve front seats. Almost every ride fills only the front seats. The roof rack is there for the rare big trip. That is the first appearance of a pattern this unit plays four times: pay for what you actually use, and make the common case cheap — even — especially — when the general case is expensive.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Recite seat 7.2 — one file, three bills, one refusal.',
    steps: [
      'Take the three methods as one ledger on the same five-block file. CONTIGUOUS: the file occupies one run. Random access is arithmetic — file block i at start + i — and nothing on the disk is consulted. The bill: the run must EXIST (external fragmentation, 6.1’s disease back for files), and the size must be guessed at creation.',
      'So LINKED: a block pointer per block. Any free block serves. Growth is one link on the tail. But random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
      'Now INDEXED: one pointer array in a single index block. Random access is arithmetic on the index. The bill: the small-file tax — a whole index block per file — and the chaining or laddering that large files need. That is the multi-level echo of 6.2’s page tables, one level up.',
      'Check the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table. Random access still walks the chain, but through the cached table rather than the disk. That is the MS-DOS and USB-stick heritage, named.',
      'Now the free map every method must consult, walked. The 16-block bitmap has 9 free blocks, in runs 0-3 (4), 7-8 (2) and 11-13 (3). A 3-block file first-fits at 0, 1, 2 — the engine’s alternative is 11, 12, 13. A 4-block file fits at 0-3. A 5-block file cannot fit ANYWHERE contiguously, because the longest run is 4.',
      'Hence the refusal’s lesson: 9 free blocks, and no run of five. Fragmentation again, at the free-map level — 6.1’s witness one storey down. The total suffices; no single hole does. And once hard links let one inode appear under two paths, the directory tree becomes a DAG. The shared subtree cannot be deleted along both paths at once, and the link count stands guard.',
    ],
    answer:
      'Contiguous: arithmetic, but find the run and guess the size. Linked: any block serves, but the walk and the pointer tax. Indexed: arithmetic on the index, but the small-file tax and the chaining. FAT: the chain in one cached table. The bitmap: 3-block at 0-2, 4-block at 0-3, 5-block refused — longest run 4.',
  },
  {
    kind: 'para',
    text: 'Notice the rhyme the census keeps insisting on. Chapter 6’s opening lesson watched free memory totalling 190 KB refuse a 100-KB request. No single hole was large enough. 7.2’s bitmap watches nine free blocks refuse a 5-block file — for exactly the same reason. The disease is one disease: contiguity demanded of a shattered store. And the cures rhyme too. Scatter the pieces and keep a map — the linked and indexed methods, the page tables’ echo. Or keep the arithmetic and manage the runs — the bitmap’s first-fit walk. When an examiner dresses the old witness in fresh numbers, that is the rhyme to hear.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recite seat 7.3 — the path down, and the four bills of one queue.',
    steps: [
      'Take the write path first. A write lands in the PAGE CACHE first — the page is marked dirty: changed in memory, owed to the disk. Write-through pushes through to the disk at each write: safe, slow. Write-back flushes lazily in batches: fast — and the durability question that 7.4 inherits. Reads are served from the cache on hits, and the read-ahead prefetch is named.',
      'So the queue: the head rests at cylinder 40 when the requests arrive — 12, 78, 9, 90, 34, 58. FCFS walks the arrival order: 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders of honest thrashing.',
      'Now SSTF, the closest-first greed. From 40 the nearest is 34 (6). Then 12 (22). Then 9 (3). Then 58 (49). Then 78 (20). Then 90 (12). That is 112 cylinders, service order 34, 12, 9, 58, 78, 90.',
      'Check SCAN, the elevator. Up from 40 through 58 and 78 to 90 — 50 cylinders. Then down through 34, 12 and 9 — 81 more. Total 131. And C-SCAN, one way only: up to 90 (50), the wrap to 0 uncharged, then up through 9, 12 and 34 (34). Total 84 — the uniform wait bought with an empty return.',
      'Hence the spread prices the policies — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the two admissions that keep it honest. SSTF’s greed can starve far requests: our own 90 arrived fourth and was served last. And on an SSD there is no seek arm at all — every block equally far — so the scheduler degenerates toward simple FCFS with merging.',
    ],
    answer:
      'Cache first, dirty; write-through pays per write, write-back batches. FCFS 324, SSTF 112 (34, 12, 9, 58, 78, 90), SCAN 131 (50 up, 81 down), C-SCAN 84 (wrap uncharged); SSTF starves, and the SSD has no arm.',
  },
  {
    kind: 'para',
    text: 'Hold the spread up to the light, because it is the unit’s cheapest lesson and its most quotable. Order alone cut the arm’s travel from 324 to 112 — nearly two-thirds. Nothing was touched: not the hardware, not the queue, not a single request. Nothing else in the chapter buys that much for that little. But hold the honesty up beside it. 112 is the greedy number, and greed has a victim — the request at 90. Its distance grew to 81 cylinders before the queue drained. Under a sustained middle-band stream it would never have been reached at all. The elevator and the one-way sweep exist precisely to cap that wait. And their totals, 131 and 84, are what the cap costs.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recite seat 7.4 — the window, the replay, the barrier.',
    steps: [
      'Take the crash-consistency witness. Appending a block to a file touches TWO structures — the data block itself, and the inode’s size plus the free-map update. A crash between the two writes leaves one of two messes. Either an orphaned block — written, paid for, invisible: the size never grew. Or a file claiming garbage — the size grew, the data never landed. The reorder is the whole problem: data-before-metadata and metadata-before-data crash differently, and neither order is safe alone.',
      'So the journal, walked on our three transactions. The write-ahead log records each transaction BEFORE the disk structures are touched. tx1 — inode size 4100, block 25 = data A — committed. tx2 — free-map clear, block 26 = data B — committed. tx3 — inode size 4600, block 30 = data C — no commit record. And the crash lands after tx2’s commit.',
      'Now the replay. On reboot, re-apply tx1 and tx2 — the applied list is (1, inode size), (1, block 25), (2, free-map clear), (2, block 26). And IGNORE tx3 entirely. Without a commit record, its two operations were never promised.',
      'Check the idempotence — the property that makes automatic replay safe. The operations are assignments, not increments. Setting the size to 4100 twice lands the same state as setting it once. So running the replay twice lands exactly where running it once did.',
      'Hence the discipline and the modes. The three steps: write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log space. The metadata journal (ext4’s default) journals only the metadata and orders the data writes. The full-data journal (ext3’s original mode) journals both, at a throughput price. And the flash honesty closes the seat. The wear-levelling translation layer reorders everything internally. So the flush command — the fsync barrier — is the only true barrier.',
    ],
    answer:
      'Two structures, one crash, two corruptions; the journal records intent first; the replay re-applies tx1 and tx2, ignores tx3, idempotently; intent → commit → checkpoint; metadata against full-data; the flush is the only barrier flash honours.',
  },
  {
    kind: 'para',
    text: 'The seat’s arc deserves its one-line history, because it explains why the machinery looks the way it does. The old cure was fsck. On boot, walk the whole disk. Check every inode and block against the free map. Fix orphans and lies. It was slow — minutes on big disks — and paid on EVERY crash. The journal cures the cure. Instead of auditing everything after the fact, promise the small thing in advance. Write down what you are about to do. Mark it committed. Do it at leisure. Recovery shrinks from a whole-disk interrogation to a single pass over a short log. That trade — a little written-down intent in exchange for a lot of recovery time — is the unit’s last and best bargain.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the inode',
        def: 'the file’s own record — type, size, timestamps, protection and the block pointers — everything except the name. The name lives in the directory. The inode never knows its own name.',
      },
      {
        term: 'the reach ladder',
        def: 'the inode’s pointer rungs on 4-KB blocks with 4-byte pointers: 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double adds 4 GB. The 5-MB file touches the double rung. The design prices the common small file.',
      },
      {
        term: 'the hard link',
        def: 'a second directory entry pointing at the SAME inode. The link count goes 1 → 2. The data dies only when the count reaches zero, with no process holding the file open.',
      },
      {
        term: 'the File Allocation Table (FAT)',
        def: 'the linked allocation method with the pointers pulled out of the data blocks into one in-memory table. The chain still walks, but through cache rather than disk. The MS-DOS and USB-stick heritage.',
      },
      {
        term: 'the free-space bitmap',
        def: 'the bit-vector map of free blocks — on our census, 16 blocks with 9 free in runs 0-3, 7-8 and 11-13. First fit walks it from the bottom. The 5-block file is refused, because the longest run is 4.',
      },
      {
        term: 'the page cache',
        def: 'the kernel-memory intercept where a write lands first, marked dirty. Reads are served from it on hits. And write-back defers the crossing.',
      },
      {
        term: 'the disk schedulers',
        def: 'the orderers of the device queue — on the pinned queue (head 40; requests 12, 78, 9, 90, 34, 58): FCFS 324, SSTF 112, SCAN 131, C-SCAN 84. SSTF can starve far requests. And the SSD has no arm.',
      },
      {
        term: 'the crash window',
        def: 'the gap write-back opens between the return of a write and its flush. The only copy lives in memory. A crash there leaves data and metadata disagreeing.',
      },
      {
        term: 'the journal',
        def: 'the write-ahead log: intent written first, commit record second, checkpoint later. The replay re-applies committed transactions and ignores the uncommitted — idempotently.',
      },
      {
        term: 'the flush barrier',
        def: 'the command that crosses the flash translation layer’s internal reordering — on wear-levelled flash, the only true barrier. The fsync honesty.',
      },
    ],
  },
  { kind: 'heading', text: 'The Concept Map: One Honest Chain' },
  {
    kind: 'para',
    text: 'A map before a ladder, because testing is pointless if the unit is still four separate drawers. Say you keep four boxes of toys. If you cannot say how the boxes connect, you do not really own the playroom. The unit is one chain with named bridges, drawn end to end below: chapter 6’s promise on the left, the four seats as stations, chapter 8’s practice on the right. What the map adds that a table cannot is the direction of travel. Each bridge is a demand inherited or a question handed on. So when memory of a seat blurs, you can recover it from its neighbours rather than rereading it. Can you already guess what bridge 7.1 lays down? Read on and check yourself.',
  },
  {
    kind: 'figure',
    caption:
      'The unit map: chapter 6’s unopened backing store enters at the left. The four seats stand as stations — 7.1 the name-inode split with the ladder 48 KB + 4 MB + 4 GB; 7.2 the three methods with the FAT echo and the 16-block bitmap; 7.3 the page cache with the queue at head 40 priced 324 / 112 / 131 / 84; 7.4 the crash window with the journal replay and the flush barrier. Chapter 8’s practice pole waits at the right. The bridges read: the store comes due, the pointers need targets, arranged — now move it, write-back opens the window, the craft on real ground.',
    svg: os7RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the bridges one by one, because each carries a real handoff. The entry bridge — the store comes due — is chapter 6’s unpaid bill. Demand paging fetched and wrote back pages on a backing store it never opened. This unit owns that store, with the file as the durable unit: the thing that outlives the process. The bridge from 7.1 to 7.2 — the pointers need targets — is the question the ladder begs. A pointer’s number is decided by an allocation policy, and every policy has a price list. The bridge from 7.2 to 7.3 — arranged, now move it — is the difference between a map and a journey. Layout is a static truth. A write is an event that must descend the cache, the queue and the arm. The bridge from 7.3 to 7.4 — write-back opens the window — is the bill for speed. Between the return and the flush, the machine’s honesty depends on a schedule a crash may interrupt. And the exit bridge — the craft on real ground — hands everything to chapter 8, where the real ext4 walks this exact territory in production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chain is the unit, not the four titles',
    text: 'If you can narrate the five bridges from memory, you own the unit’s causal spine: a store comes due (ch. 6), a file is named and keyed (7.1), its blocks are placed and priced (7.2), its writes are walked and scheduled (7.3), its crashes are answered (7.4), and the craft ships (ch. 8). The seats’ individual mechanisms — fit policies, index blocks, elevators, commit records — are local furniture along that spine. When an exam question arrives, place it on the chain first. Its scope is already half-decided. In five-year-old words: the unit is one long story, and each lesson is one room in the house — if you can walk through every room and say what each door is for, you know the whole house.',
  },
  { kind: 'heading', text: 'The Three Bloodlines: Metadata, Layout, Durability' },
  {
    kind: 'para',
    text: 'The map runs left to right; the bloodlines run across it. Every fact in the unit files on exactly one of three lines. Picture three colored threads running through one storybook — knowing which thread a fact hangs on is the fastest retrieval cue this review can give you. The METADATA line carries the facts and their keys — what is recorded, and where the record lives. The LAYOUT line carries placement — where the bytes sit, and what it costs to reach them. The DURABILITY line carries survival — which promises outlive a crash, and what enforces them.',
  },
  {
    kind: 'figure',
    caption:
      'The three bloodlines as a grid: four seat columns crossed by three rows. METADATA runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. LAYOUT runs the pointer ladder 48 KB + 4 MB + 4 GB, the three methods with the FAT echo and the 9-free bitmap, the queue as the arm’s tour at 324 / 112 / 131 / 84, and the checkpoint landing the log’s order. DURABILITY runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the replay with the flush as the only true barrier.',
    svg: os7RBloodlinesSvg(),
  },
  {
    kind: 'para',
    text: 'The METADATA line: attributes → the inode → directories → the DAG. It begins with the attribute census — name, identifier, type, location, size, protection, owner, time and date. And it immediately splits the facts from the key: the name lives in the directory, everything else in the inode. Directories are themselves priced structures — the linear list against the hash table, with the dentry cache riding above. And the moment hard links exist, the tidy tree becomes a directed acyclic graph, guarded by the link count. At the unit’s far end the line turns urgent. Metadata is pages too. The size and the free map ride the same cache and queue as the data. And the journal exists to keep that pair honest across a crash.',
  },
  {
    kind: 'para',
    text: 'The LAYOUT line: contiguous → linked → indexed → the FAT → the bitmap. It begins in the inode’s pointer ladder — the file’s own map of its blocks, 12 direct and three indirect rungs. It passes through the three priced methods and the FAT’s cached consolidation of the chain. It ends at the free map every placement must consult, with the bitmap’s nine-free refusal as its witness. Even the schedulers serve this line. The queue is the arm’s tour of the layout. And ordering it well is placement in time — the same blocks, visited in the order that costs least.',
  },
  {
    kind: 'para',
    text: 'The DURABILITY line: write-through against write-back → the crash window → fsck → the journal → the flush. It begins at the write path’s fork: pay the chasm now, or batch and pay later. Then it opens the window between return and flush. Then it tries the old whole-disk cure and finds it minutes long. Then it replaces that cure with the journal’s one-pass replay. And it ends at the only barrier wear-levelled flash respects. The line’s census question, asked at every station: what exactly survives the crash, and who promised it?',
  },
]

// ==================== seat 7R — part-os7R-b.ts ====================

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part B (middle third).
// Body Figure 3: THE TRADES QUADRANT (the four honest trades, deal panel
// beside bill panel — priced on the pinned witnesses).
// Body Figure 4: THE DRILL WEEK (the spaced-repetition calendar:
// keepers re-derived, forgettables only re-named).
// =====================================================================

// Figure 3 — the honest trades recap: four cards, each a deal panel
// ('you get') beside a bill panel ('you pay'), every number pinned.
function os7RTradesQuadrantSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const card = (x: number, y: number, title: string, tag: string, deal: string[], bill: string[]): string => {
    let s = `<rect x="${x}" y="${y}" width="408" height="252" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${x + 16}" y="${y + 26}" fill="#1e293b" font-size="12.5" font-weight="700" ${halo}>${title}</text>`
    s += `<text x="${x + 392}" y="${y + 26}" text-anchor="end" fill="#334155" font-size="10.5" ${halo}>${tag}</text>`
    s += `<rect x="${x + 12}" y="${y + 40}" width="188" height="198" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
    s += `<text x="${x + 106}" y="${y + 60}" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>you get</text>`
    s += `<rect x="${x + 208}" y="${y + 40}" width="188" height="198" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="${x + 302}" y="${y + 60}" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700" ${halo}>you pay</text>`
    const put = (cx: number, arr: string[]): void => {
      arr.forEach((ln, i) => {
        if (ln !== '')
          s += `<text x="${cx}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#1e293b" font-size="9.8" ${halo}>${ln}</text>`
      })
    }
    put(x + 106, deal)
    put(x + 302, bill)
    return s
  }
  return `<svg viewBox="0 0 880 636" role="img" aria-label="The honest trades recap as four cards, each with a deal panel and a bill panel. The random-access trade, seat 7.2: you get file block i at start plus i, one addition with nothing on the disk consulted, and neighbours that are neighbours; you pay because the run must exist — external fragmentation, 6.1's disease back for files — and the size must be guessed, the 5-block refusal the witness. The small-file index tax, seats 7.1 and 7.2: you get any free block serving and arithmetic on the index block; you pay a whole index block per file, chaining for large files — 6.2's echo — hedged by the 12 direct pointers covering 48 KB in one read. The laziness trade, seats 7.3 and 7.4: you get a write that returns in microseconds with the flusher batching one sweep; you pay the crash window between return and flush. The journal trade, seat 7.4: you get the replay restoring honesty in one pass, tx1 and tx2 applied, tx3 ignored; you pay because the metadata journal narrows but does not close, the full-data journal pays in throughput, and the flush taxes every commit." ${font}>
  <text x="440" y="26" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the honest trades recap — what each seat paid, and what it bought</text>
  <text x="440" y="46" text-anchor="middle" fill="#64748b" font-size="11">four trades, none of them free — recite the deal beside the bill, on the pinned witnesses</text>
  ${card(20, 70, 'THE RANDOM-ACCESS TRADE', 'seat 7.2 · 6.1’s echo', [
    'file block i at start + i —',
    'one addition, nothing',
    'on the disk consulted',
    '',
    'neighbours are neighbours:',
    'the arm barely moves',
    '',
    'sequential = store order',
  ], [
    'the run must EXIST —',
    'external fragmentation,',
    '6.1’s disease back for files',
    '',
    'the size must be guessed',
    'at creation; the 5-block',
    'refusal is the free-map',
    'witness',
  ])}
  ${card(452, 70, 'THE SMALL-FILE INDEX TAX', 'seats 7.1 + 7.2', [
    'any free block serves —',
    'no run to find, no size',
    'to guess; growth is one',
    'more pointer',
    '',
    'random access: arithmetic',
    'on the index block',
    '',
  ], [
    'a whole index block per',
    'file — the small-file tax',
    'large files chain or ladder',
    'the index — 6.2’s echo,',
    'one level up',
    '',
    'hedge: 12 direct pointers',
    'cover 48 KB in ONE read',
  ])}
  ${card(20, 342, 'THE LAZINESS TRADE', 'seat 7.3 → 7.4', [
    'write() returns in',
    'microseconds — the page',
    'turns dirty; the promise',
    'is made, the call is done',
    '',
    'the flusher batches many',
    'dirty pages into one',
    'sweep of the arm',
  ], [
    'the crash window: between',
    'return and flush, the',
    'only copy lives in memory',
    '',
    'a crash there and data',
    'and metadata disagree —',
    '7.4’s entire brief',
    'inherits this bill',
  ])}
  ${card(452, 342, 'THE JOURNAL TRADE', 'seat 7.4', [
    'the replay restores',
    'honesty in one pass:',
    'tx1, tx2 applied, tx3',
    'ignored — idempotent',
    '',
    'fsck’s whole-disk minutes',
    'become one walk of',
    'a short log',
  ], [
    'the metadata journal',
    '(ext4’s default) orders',
    'data — narrowed, not closed',
    '',
    'the full-data journal',
    '(ext3’s mode) pays in',
    'throughput; and the flush',
    'taxes every commit',
  ])}
  <text x="440" y="618" text-anchor="middle" fill="#334155" font-size="10.5">recite the deal and the bill in one breath — a trade remembered half-wise is a distractor’s habitat</text>
</svg>`
}

// Figure 4 — the drill week: seven days, each with its drill and its
// type; keepers re-derived cold, forgettables only re-named.
function os7RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days: { n: string; a: string; b: string; keeper: boolean }[] = [
    {
      n: 'Day 1',
      a: 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk',
      b: 'the hard-link count 1 → 2 → 1 — the data dies only at count zero, with no process holding it open',
      keeper: true,
    },
    {
      n: 'Day 2',
      a: 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13',
      b: 'alternative), the 4-block fit at 0-3, and the 5-block refusal: the longest run is 4',
      keeper: true,
    },
    {
      n: 'Day 3',
      a: 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry',
      b: 'cache · NTFS as the journaling lineage · the LOOK refinement’s name — then look them up freely, forever',
      keeper: false,
    },
    {
      n: 'Day 4',
      a: 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — walk FCFS 324 · SSTF 112 · SCAN 131 ·',
      b: 'C-SCAN 84, re-derive the service orders (never memorise them), and say the two honest admissions',
      keeper: true,
    },
    {
      n: 'Day 5',
      a: 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers ·',
      b: 'the I/O stack’s six levels — vocabulary, not derivation: safe to look up forever',
      keeper: false,
    },
    {
      n: 'Day 6',
      a: 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the',
      b: 'three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier',
      keeper: true,
    },
    {
      n: 'Day 7',
      a: 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim,',
      b: 'cold walk, defended — and every miss becomes tomorrow’s first drill',
      keeper: true,
    },
  ]
  let rows = ''
  days.forEach((d, i) => {
    const y = 82 + i * 46
    rows += `<rect x="16" y="${y}" width="64" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    rows += `<text x="48" y="${y + 22}" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">${d.n}</text>`
    rows += `<text x="96" y="${y + 14}" fill="#1e293b" font-size="10.5">${d.a}</text>`
    rows += `<text x="96" y="${y + 30}" fill="#1e293b" font-size="10.5">${d.b}</text>`
    if (d.keeper) {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">KEEPER</text>`
    } else {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#d97706" font-size="9" font-weight="700">FORGETTABLE</text>`
    }
  })
  return `<svg viewBox="0 0 860 434" role="img" aria-label="The drill week as seven day rows. Day 1, a keeper: re-derive the reach ladder 48 KB plus 4 MB plus 4 GB, place the 5-MB file on the double rung, walk the hard-link count. Day 2, a keeper: the bitmap walk — 16 blocks, 9 free, runs 0-3, 7-8 and 11-13, the 3-block first fit, the 4-block fit, the 5-block refusal. Day 3, a forgettable: the eight attribute names, the FAT heritage, the dentry cache, NTFS, the LOOK refinement. Day 4, a keeper: the queue priced cold at head 40 — FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 — with the service orders re-derived, never memorised. Day 5, a forgettable: read-ahead, the DMA bypass, the four controller registers, the six stack levels. Day 6, a keeper: the journal replay — tx1 and tx2 applied, tx3 ignored, the idempotence proof, the three-step discipline, the modes, the flush. Day 7, a keeper: the whole ten-question ladder again, cold." ${font}>
  <text x="430" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the drill week — keepers re-derived, forgettables only re-named</text>
  <text x="430" y="44" text-anchor="middle" fill="#64748b" font-size="11">the scheduler step orders are forgettable — the totals are keepers; the walk is re-derived, never memorised</text>
  <text x="48" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">day</text>
  <text x="96" y="72" fill="#334155" font-size="10.5" font-weight="700">the drill</text>
  <text x="790" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">the type</text>
  ${rows}
  <text x="430" y="420" text-anchor="middle" fill="#64748b" font-size="10.5">keepers are re-derived from nothing; forgettables are re-named once, then looked up freely — every keeper returns at least twice</text>
</svg>`
}

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The Honest Trades Recap' },
  {
    kind: 'para',
    text: 'A unit about price lists should close its recap with the price list. Four trades carry the chapter, and none of them is free. Think of trading cards: every swap has a side you get and a side you give. The discipline of this section is to recite each deal BESIDE its bill, on the pinned witnesses, so that neither half of the bargain can quietly escape. The quadrant below draws them. The paragraphs after price them. The illustration works all four cold.',
  },
  {
    kind: 'figure',
    caption:
      'The honest trades recap as four cards, each with a deal panel and a bill panel. The random-access trade: arithmetic against the run’s existence — the 5-block refusal is the witness. The small-file index tax: any block serves, against a whole index block — hedged by the 12 direct pointers’ 48 KB. The laziness trade: microsecond returns against the crash window. And the journal trade: one-pass recovery against throughput and the flush.',
    svg: os7RTradesQuadrantSvg(),
  },
  {
    kind: 'para',
    text: 'The random-access trade is seat 7.2’s headline and 6.1’s ghost. Contiguous allocation buys arithmetic: file block i at start + i — one addition, nothing on the disk consulted. And it pays with the run’s existence. Want one long shelf for your toy train? This disk has only short shelves. The engine’s witness prices the bill exactly: 9 free blocks in 16, in three runs of 4, 2 and 3, and the 5-block file is refused because the longest run is 4. The scattered alternatives refuse nothing. They pay instead in walked chains and index blocks — the same bargain memory struck when it traded contiguity for translation, one level up.',
  },
  {
    kind: 'para',
    text: 'The small-file index tax: an index block per file is a heavy toll for a file that fits in a block or two. The census answers it with the hedge — the 12 direct pointers inside the inode itself, covering 48 KB with ONE metadata read. The design prices the common case. Most files are small. And the rungs that cost extra reads are reached exactly when a file grows past them. The tax returns only for the giants. Then it is paid in the multi-level coin that 6.2’s page tables taught us to count.',
  },
  {
    kind: 'para',
    text: 'The laziness trade is the unit’s sharpest. Write-back buys microseconds: the write lands dirty, the call returns, and the flusher later batches many pages into one sweep. It is like writing an IOU instead of paying right away — quick, and owing. And the bill is the crash window: between return and flush, the only copy of the new bytes lives in memory, and a crash there leaves the data and its metadata disagreeing about what the file even is. Every mechanism of 7.4 exists because this trade was taken. The journal does not refund the window. It makes the repayment plan survive interruption.',
  },
  {
    kind: 'para',
    text: 'The journal trade is the unit’s last bargain. The metadata journal (ext4’s default) journals only the metadata and orders the data writes: the window narrows, the throughput holds. The full-data journal (ext3’s original mode) journals both: the window all but closes, and the throughput pays. And under both stands the flush barrier. On wear-levelled flash, the translation layer reorders everything internally. So no ordering the kernel believes it has imposed is real until the flush command crosses. Durability on modern storage is exactly as durable as your last flush.',
  },
  {
    kind: 'para',
    text: 'Notice that the four trades are really two pairs, and the pairing is the best memory hook the recap offers. The first pair trades STRUCTURE: random access against fragmentation, and the index tax against small-file economy. Both are 7.2’s ledger — the price of where bytes sit. The second pair trades TIME: write-back’s speed against the window, and the journal’s throughput against full-data safety. Both are the 7.3-and-7.4 ledger — the price of when bytes land. Structure trades are settled at creation. Time trades are re-settled on every write and every crash. That is why the unit’s second half exists at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Price the four trades cold, on the witnesses.',
    steps: [
      'Take the first trade to the bitmap. 9 free blocks out of 16, in runs of 4, 2 and 3. The 5-block arrival is refused — and the refusal IS the bill for arithmetic random access. The scattered methods would serve that file. Their price is the walk and the index.',
      'So take the second to the ladder. A 2-KB file costs one metadata read under the 12 direct pointers. A whole index block for the same file would be pure tax. The hedge is not a nicety. It is the difference between the common case costing one read and costing one read PLUS an index block.',
      'Now the third to the write path. Write-through pays the chasm per write — safe, and priced in milliseconds. Write-back returns in microseconds and posts the crash window as collateral. The loan is called only if the crash lands inside the window. That is precisely why the window cannot be ignored.',
      'Check the fourth at the journal. The replay costs one pass over a short log — against fsck’s minutes of whole-disk walking. And the modes split the bill: metadata-only keeps throughput, full-data buys safety, and both must end on the flush.',
      'Hence the unit’s ledger in one line: every speed in this chapter is borrowed from somewhere — the arm, the index, the window, the log. And the review’s job is to know each lender’s name.',
    ],
    answer:
      'Arithmetic against the run (the refusal); the direct-pointer hedge against the index tax (48 KB, one read); microseconds against the window; one-pass recovery against throughput, both ending on the flush.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Half a trade is a distractor',
    text: 'The trades are where examination wrong answers live. The classic slips quote the deal and drop the bill — contiguous is fast, and the fragmentation clause vanishes. Or they quote the bill and drop the deal — write-back is dangerous, with the microseconds it buys silently gone. Recite each trade as one sentence with BOTH halves, joined by an and. Then the distractors lose their habitat. In five-year-old words: say the whole trade every time — you get this, and you pay that — never just half of it.',
  },
  { kind: 'heading', text: 'The Spaced-Repetition Week Plan' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers are the things you must be able to rebuild from nothing: the name-inode split, the crash window, the journaling three-step — and behind them the four flagship recitations, with every number. The forgettables are real knowledge that is cheap to look up: the scheduler step orders (derivable from the totals in a minute — never memorise a sequence you can walk), the eight attribute names, the FAT’s MS-DOS and USB-stick heritage, the dentry cache, NTFS as the journaling lineage, the LOOK refinement’s name. They are safe to look up, precisely because the keepers give the names something to attach to.',
  },
  {
    kind: 'para',
    text: 'The spaced part is not decoration. Every memory decays on a curve, and the honest cure is not intensity but spacing. It works like watering a little plant: a sip every day beats one drowning at the end of the week. A fact re-derived at increasing intervals — a day, then three, then a week — costs a few minutes each time and holds for months, while a fact crammed once is gone by Friday. The week below alternates the load so no day is heavy and every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive one flagship each. Days 3 and 5 drill the names once apiece. And day 7 spends the whole ladder again. The plan comes before the ladder in this lesson on purpose. A test you have not scheduled is a test you will not retake. And day 7’s drill IS the ladder printed after it.',
  },
  {
    kind: 'figure',
    caption:
      'The drill week: seven day rows, each with its drill and its type. Keepers are re-derived cold on days 1, 2, 4, 6 and 7 — the reach ladder with the 5-MB witness, the bitmap walk with the refusal, the queue priced 324 / 112 / 131 / 84 with the orders re-derived, the journal replay with the three-step discipline, and the full ladder again. Forgettables are only re-named on days 3 and 5 — the vocabulary of attributes, heritages, registers and refinements.',
    svg: os7RWeekPlanSvg(),
  },
  {
    kind: 'table',
    caption: 'The one-week drill, in words: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk the hard-link count 1 → 2 → 1, data dying only at zero with nobody holding the file open', 'Keeper'],
      ['Day 2', 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13 alternative), the 4-block fit at 0-3, the 5-block refusal (longest run 4)', 'Keeper'],
      ['Day 3', 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry cache · NTFS as the journaling lineage · the LOOK refinement’s name', 'Forgettable'],
      ['Day 4', 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84; re-derive the service orders (never memorise them); say the two honest admissions', 'Keeper'],
      ['Day 5', 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers · the I/O stack’s six levels — vocabulary, not derivation', 'Forgettable'],
      ['Day 6', 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier on flash', 'Keeper'],
      ['Day 7', 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim, cold walk, defended — and every miss becomes tomorrow’s first drill', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: 'Two notes on using the week honestly. First: the drill’s bar is the ladder’s bar. Verbatim for recall. Cold walk for combine. Defended for synthesize. So a day is done when the derivation lands on a blank page, not when it looks familiar. Second: the forgettables are not excuses. When a stem asks for a scheduler’s service order, you will re-derive it from the totals in ninety seconds — that is the design working. But it only works if days 4 and 7 actually happened.',
  },
]

// ==================== seat 7R — part-os7R-c.ts ====================

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part C (last third).
// Body Figure 5: THE SELF-TEST LEDGER (ten questions on three rungs,
// the bar on the right, the answers' census priced along the bottom).
// Solution figures (3): THE 5-MB REACH WITNESS, THE FRESH BITMAP WALK,
// THE FOUR SCHEDULER WALKS — attached to the exercises that price them.
// =====================================================================

// Figure 5 — the self-test ledger: ten rows on three rungs, each tagged
// to its seat, with the bar (verbatim / cold walk / defended) on the right.
function os7RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const band = (y: number, h: number, label: string, sub: string): string =>
    `<rect x="8" y="${y}" width="934" height="${h}" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="22" y="${y + 24}" fill="#334155" font-size="11" font-weight="700" ${halo}>${label}</text>` +
    `<text x="22" y="${y + 40}" fill="#64748b" font-size="9.5" ${halo}>${sub}</text>`
  const row = (y: number, seat: string, q: string, bar: string): string =>
    `<rect x="140" y="${y}" width="794" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="152" y="${y + 21}" fill="#7c3aed" font-size="10" font-weight="700">${seat}</text>` +
    `<text x="212" y="${y + 21}" fill="#1e293b" font-size="10.3">${q}</text>` +
    `<text x="924" y="${y + 21}" text-anchor="end" fill="#d97706" font-size="10" font-weight="700">${bar}</text>`
  return `<svg viewBox="0 0 950 582" role="img" aria-label="The self-test ledger: ten questions on three rungs, each tagged to its seat, with the bar on the right. The L1 recall rung: the attribute census and the name-inode split; the three methods priced; the write-path census; the journaling three-step. The L2 combine rung: compute the reach of a 5-MB file; walk the bitmap; price the queue at head 40 cold; walk the journal replay. The L3 synthesize rung: design for a workload census of small files and streaming giants; the durability pipeline with the trade defended. Along the bottom, the answers' census priced: 48 KB plus 4 MB plus 4 GB; 16 blocks, 9 free, the 5-block refusal; 324, 112, 131, 84; tx1 and tx2 applied, tx3 ignored." ${font}>
  <text x="475" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the self-test ledger — ten questions, three rungs, one bar</text>
  <text x="475" y="44" text-anchor="middle" fill="#64748b" font-size="11">write your answers before you read a single key — a failure is an address, not a grade</text>
  ${band(64, 160, 'L1 · RECALL', 'verbatim, or not at all')}
  ${row(72, '[7.1]', 'The attribute census and the name-inode split — which single fact lives in the directory, and what does a rename edit?', 'verbatim')}
  ${row(110, '[7.2]', 'The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo.', 'verbatim')}
  ${row(148, '[7.3]', 'The write-path census — where a write lands first, what marks it, the two policies, and the read on a hit.', 'verbatim')}
  ${row(186, '[7.4]', 'The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade.', 'verbatim')}
  ${band(240, 160, 'L2 · COMBINE', 'every number named')}
  ${row(248, '[7.1]', 'Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes.', 'cold walk')}
  ${row(286, '[7.2]', 'Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, the engine’s alternative.', 'cold walk')}
  ${row(324, '[7.3]', 'Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the slips named.', 'cold walk')}
  ${row(362, '[7.4]', 'The replay — the applied list, tx3’s fate, and the idempotence proof on the second run.', 'cold walk')}
  ${band(416, 118, 'L3 · SYNTHESIZE', 'defended in sentences')}
  ${row(424, '[7.1+7.2]', 'Design for a census — ten thousand small files and the streaming giants: pointers, method, directory.', 'defended')}
  ${row(462, '[7.3+7.4]', 'The durability pipeline — write policy, journal mode, flush placement — priced, and the trade defended.', 'defended')}
  <rect x="8" y="546" width="934" height="26" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="475" y="563" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">the answers’ census, priced: 48 KB + 4 MB + 4 GB · 16 blocks, 9 free, the 5-block refusal · 324 / 112 / 131 / 84 · tx1, tx2 applied — tx3 ignored</text>
</svg>`
}

// Solution figure — the 5-MB reach witness: the four rungs priced in
// bytes, then the linear comparison that places the file on the ladder.
function os7RReachWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rung = (y: number, name: string, adds: string, cum: string, cumHot: boolean): string =>
    `<text x="24" y="${y}" fill="#1e293b" font-size="11" font-weight="700">${name}</text>` +
    `<text x="200" y="${y}" fill="#64748b" font-size="10">${adds}</text>` +
    `<text x="745" y="${y}" text-anchor="end" fill="${cumHot ? '#7c3aed' : '#334155'}" font-size="10"${cumHot ? ' font-weight="700"' : ''}>${cum}</text>` +
    `<line x1="24" y1="${y + 10}" x2="736" y2="${y + 10}" stroke="#94a3b8" stroke-width="1"/>`
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The 5-MB reach witness priced in bytes. The ladder: the 12 direct pointers add 12 times 4,096 bytes, which is 49,152 bytes or 48 KB, cumulative 49,152; the single-indirect rung adds 1,024 times 4,096, which is 4,194,304 bytes or 4 MB, cumulative 4,243,456 bytes; the double-indirect rung adds 1,024 times 1,024 times 4,096 bytes, which is 4 GB, cumulative 4,299,210,752 bytes; the triple-indirect adds squared once more. Below, both bars on one linear scale: the direct plus single rungs reach 4,243,456 bytes; the file is 5 MB, which is 5,242,880 bytes — 999,424 bytes beyond the single rung, served by the double rung; the triple never stirs." ${font}>
  <text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the 5-MB witness — pricing the ladder’s rungs in bytes</text>
  <text x="380" y="42" text-anchor="middle" fill="#64748b" font-size="11">4-KB blocks · 4-byte pointers · 4,096 ÷ 4 = 1,024 pointers per block</text>
  ${rung(70, 'the 12 direct', 'adds 12 × 4,096 = 49,152 B (48 KB)', 'cumulative 49,152 B', false)}
  ${rung(96, 'the single-indirect', 'adds 1,024 × 4,096 = 4,194,304 B (4 MB)', 'cumulative 4,243,456 B', true)}
  ${rung(122, 'the double-indirect', 'adds 1,024 × 1,024 × 4,096 B (4 GB)', 'cumulative 4,299,210,752 B', false)}
  ${rung(148, 'the triple-indirect', 'adds squared once more (4 TB)', '— beyond this file’s needs', false)}
  <rect x="12" y="172" width="736" height="218" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="380" y="194" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the 5-MB file against the ladder — linear bars, one byte scale</text>
  <rect x="175" y="206" width="446" height="26" rx="3" fill="#7c3aed"/>
  <text x="398" y="223" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">direct + single rungs: 4,243,456 B</text>
  <rect x="175" y="252" width="551" height="26" rx="3" fill="#2563eb"/>
  <text x="450" y="269" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">the file: 5 MB = 5,242,880 B</text>
  <line x1="621" y1="282" x2="621" y2="292" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="621" y1="290" x2="726" y2="290" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="726" y1="282" x2="726" y2="292" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="673" y="310" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">999,424 B beyond</text>
  <text x="673" y="324" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">the single rung</text>
  <rect x="24" y="344" width="712" height="32" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="380" y="364" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the 5-MB file touches direct + single + DOUBLE — the triple never stirs</text>
  <text x="380" y="412" text-anchor="middle" fill="#334155" font-size="10.5">the ladder reads 48 KB + 4 MB + 4 GB — most files never leave the direct rung: the design prices the common case</text>
</svg>`
}

// Solution figure — the fresh bitmap walk: the 16-block map against
// three arrivals (the 3-block fit, the 4-block fit, the 5-block refusal).
function os7RFreshBitmapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const free = (k: number): boolean => k <= 3 || (k >= 7 && k <= 8) || (k >= 11 && k <= 13)
  const panel = (py: number, header: string, stamp: string, stampColor: string, placed: number[], note: string): string => {
    let s = `<rect x="12" y="${py}" width="776" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="24" y="${py + 22}" fill="#1e293b" font-size="11.5" font-weight="700">${header}</text>`
    s += `<text x="764" y="${py + 22}" text-anchor="end" fill="${stampColor}" font-size="11" font-weight="700">${stamp}</text>`
    for (let k = 0; k < 16; k++) {
      const x = 24 + 36 * k
      const isPlaced = placed.includes(k)
      if (isPlaced) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.5"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${k}</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#1e293b" font-size="11">${k}</text>`
      } else {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="none" stroke="#059669" stroke-width="1"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#059669" font-size="11">${k}</text>`
      }
    }
    s += `<text x="24" y="${py + 104}" fill="#64748b" font-size="10">${note}</text>`
    return s
  }
  const bracket = (py: number, x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="${py + 74}" x2="${x1}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x1}" y1="${py + 80}" x2="${x2}" y2="${py + 80}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x2}" y1="${py + 74}" x2="${x2}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="${cx}" y="${py + 94}" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="700">${label}</text>`
  return `<svg viewBox="0 0 800 470" role="img" aria-label="The free-map walk: the 16-block bitmap with 9 free blocks in runs 0-3, 7-8 and 11-13, against three arrivals. Arrival 1, a 3-block file: first fit scans from block 0 and lands at 0, 1 and 2, with 11, 12, 13 the engine’s alternative. Arrival 2, a 4-block file: the run 0-3 is the only run of four, so the file fits at 0, 1, 2 and 3. Arrival 3, a 5-block file: refused — the brackets mark the runs of 4, 2 and 3, the longest is 4, and 9 free blocks cannot host a run of five: fragmentation at the free-map level." ${font}>
  <text x="400" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the free-map walk — three arrivals against the 16-block bitmap</text>
  <text x="400" y="42" text-anchor="middle" fill="#64748b" font-size="11">16 blocks · 9 free · the runs 0-3 (4), 7-8 (2), 11-13 (3) — free cells amber-panelled, used cells teal-outlined, placements orange</text>
  ${panel(64, 'arrival 1 — a 3-block file, first fit', 'fits at 0, 1, 2', '#7c3aed', [0, 1, 2], 'first fit scans from block 0 and lands at 0, 1, 2 — the engine’s alternative: 11, 12, 13, the only other 3-run')}
  ${panel(192, 'arrival 2 — a 4-block file', 'fits at 0, 1, 2, 3', '#7c3aed', [0, 1, 2, 3], 'the run 0-3 is the only run of four free — the 4-block file lands there and nowhere else')}
  ${panel(320, 'arrival 3 — a 5-block file', 'REFUSED', '#dc2626', [], '9 free blocks — and no run of five: the longest run is 4 · fragmentation at the free-map level, 6.1’s disease one level down')}
  ${bracket(320, 24, 166, 'run of 4', 95)}
  ${bracket(320, 276, 346, '2', 311)}
  ${bracket(320, 420, 526, 'run of 3', 473)}
  <text x="400" y="462" text-anchor="middle" fill="#334155" font-size="10.5">the three arrivals against the same fresh bitmap — the third meets 6.1’s disease at the free-map level</text>
</svg>`
}

// Solution figure — the four scheduler walks on one queue: the service
// order as chips, the leg under every hop, the totals at the right.
function os7RSchedulerSpreadSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const lane = (
    y: number,
    name: string,
    sub: string,
    stops: string[],
    legs: string[],
    total: string,
    wrap: boolean,
  ): string => {
    let s = `<text x="20" y="${y + 30}" fill="#1e293b" font-size="12" font-weight="700">${name}</text>`
    s += `<text x="20" y="${y + 46}" fill="#64748b" font-size="9.5">${sub}</text>`
    s += `<rect x="132" y="${y + 18}" width="46" height="28" rx="6" fill="#059669"/>`
    s += `<text x="155" y="${y + 37}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">40</text>`
    s += `<text x="203" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
    s += `<text x="203" y="${y + 58}" text-anchor="middle" fill="#334155" font-size="9.5">${legs[0]}</text>`
    for (let i = 0; i < stops.length; i++) {
      const x = 228 + 76 * i
      s += wrap && stops[i] === '0 · wrap'
        ? `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4,3"/>`
        : `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
      s += `<text x="${x + 26}" y="${y + 37}" text-anchor="middle" fill="#1e293b" font-size="${wrap && stops[i] === '0 · wrap' ? 9.5 : 11}" font-weight="700">${stops[i]}</text>`
      if (i < stops.length - 1) {
        const gx = 292 + 76 * i
        s += `<text x="${gx}" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
        s += `<text x="${gx}" y="${y + 58}" text-anchor="middle" fill="#334155" font-size="9.5">${legs[i + 1]}</text>`
      }
    }
    s += `<text x="834" y="${y + 37}" text-anchor="end" fill="#7c3aed" font-size="17" font-weight="700">${total}</text>`
    s += `<text x="834" y="${y + 53}" text-anchor="end" fill="#64748b" font-size="9">cylinders</text>`
    return s
  }
  return `<svg viewBox="0 0 850 522" role="img" aria-label="The four scheduler walks on one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS services the arrival order 12, 78, 9, 90, 34, 58 with legs 28, 66, 69, 81, 56 and 24, total 324 cylinders. SSTF services the greedy order 34, 12, 9, 58, 78, 90 with legs 6, 22, 3, 49, 20 and 12, total 112. SCAN sweeps up through 58, 78 to 90 with legs 18, 20 and 12, then down through 34, 12, 9 with legs 56, 22 and 3, total 131. C-SCAN serves one way only — 58, 78, 90, then the uncharged wrap to 0, then 9, 12, 34 — with charged legs 18, 20, 12, 9, 3 and 22, total 84." ${font}>
  <text x="425" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">one queue, four policies — the walks and the totals</text>
  <text x="425" y="42" text-anchor="middle" fill="#64748b" font-size="11">head at 40 · requests 12, 78, 9, 90, 34, 58 · the leg under every hop, the totals at the right</text>
  ${lane(76, 'FCFS', 'the arrival order', ['12', '78', '9', '90', '34', '58'], ['28', '66', '69', '81', '56', '24'], '324', false)}
  ${lane(186, 'SSTF', 'closest-first greed', ['34', '12', '9', '58', '78', '90'], ['6', '22', '3', '49', '20', '12'], '112', false)}
  ${lane(296, 'SCAN', 'the elevator', ['58', '78', '90', '34', '12', '9'], ['18', '20', '12', '56', '22', '3'], '131', false)}
  ${lane(406, 'C-SCAN', 'one way, wrap free', ['58', '78', '90', '0 · wrap', '9', '12', '34'], ['18', '20', '12', 'free', '9', '3', '22'], '84', true)}
  <text x="425" y="506" text-anchor="middle" fill="#334155" font-size="10.5">the spread prices the policies — SSTF 112, SCAN 131, FCFS 324; C-SCAN 84 with the wrap uncharged</text>
</svg>`
}

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder and the Doorstep to Chapter 8' },
  {
    kind: 'para',
    text: 'Take the ladder cold, and take it seriously: this is the unit’s only honest instrument. Picture a little ladder leaning on the wall, with one question painted on each rung. The bar is set by rung. The four recall questions are owned verbatim, or not at all. The four combine questions are walked with every number named — no waving at the middle of a computation. And at least one synthesize question is defended in full sentences, with the refused alternative priced. Each question below carries its rung and its seat. So a failure is not a grade — it is an address, naming exactly the lesson to return to. Write your answers down before you read a single key. The worked example and the honest-keys table come only after the ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The self-test ledger: ten questions on three rungs — four L1 recall, four L2 cold walks, two L3 defenses — each tagged to its seat, with the bar on the right (verbatim, cold walk, defended) and the answers’ census priced along the bottom: 48 KB + 4 MB + 4 GB, the 9-free bitmap with its 5-block refusal, the four totals 324 / 112 / 131 / 84, and the replay with tx1 and tx2 applied and tx3 ignored.',
    svg: os7RSelfTestLedgerSvg(),
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 7.1] The attribute census and the name-inode split — which single fact lives in the directory, what is the metadata key, and what exactly does a rename edit?',
      '[L1 · seat 7.2] The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo and what it changes.',
      '[L1 · seat 7.3] The write-path census — where a write lands first, what marks the page, the two policies with their prices, and the read’s behaviour on a hit.',
      '[L1 · seat 7.4] The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade, with the flush honesty.',
      '[L2 · seat 7.1] Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes, and say which rung the file never stirs.',
      '[L2 · seat 7.2] Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, and the engine’s alternative for the first.',
      '[L2 · seat 7.3] Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the SSTF order named and the classic slips dodged.',
      '[L2 · seat 7.4] The replay — the applied list operation by operation, tx3’s fate, and the idempotence proof on the second run.',
      '[L3 · seats 7.1 + 7.2] Design for a measured census — ten thousand files of about 2 KB and nightly 500-MB giants: pointer design, allocation method, directory structure — each choice defended on the numbers.',
      '[L3 · seats 7.3 + 7.4] The durability pipeline — write policy, journal mode, flush placement — priced, and the unit’s most load-bearing trade defended with the flip condition.',
    ],
  },
  {
    kind: 'para',
    text: 'Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like. Question 7 shows a cold walk with the classic slips named and dodged. Question 10 shows a defense that prices the refused alternative. And the remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.',
  },
  {
    kind: 'example',
    title: 'Illustration 6. The self-test worked — one question per rung.',
    steps: [
      'Take question 1 at the recall rung. The attribute census reads: name, identifier, type, location, size, protection, owner, time and date. And the honest note files the identifier — the inode number — as the metadata key, with the name as just a directory entry pointing at it. The split follows in one line: the NAME lives in the directory, EVERYTHING ELSE lives in the inode. So a rename deletes one entry and adds another, and the inode keeps its number, its link count and its timestamps. That is verbatim: every fact named, not paraphrased and not merely recognised.',
      'So check what the recall bar sounds like. It is the difference between reciting the eight attributes in order and nodding at a list that looks right. Only the first survives a blank page.',
      'Now question 7 at the combine rung. FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324. SSTF serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112. SCAN sweeps up 50 cylinders to 90 and down 81 more for 131. And C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84.',
      'Check the classic slips on this rung, because the distractors are built from them. Dropping FCFS’s final leg gives 300. Charging C-SCAN’s wrap gives 174. And swapping SSTF’s 112 with SCAN’s 131 mistakes the greed for the elevator. A cold walk names every leg — that is the bar.',
      'Now question 10 at the synthesize rung: the durability pipeline defended. Write-back for speed. The write-ahead journal for honesty. And the flush placed after the commit record and before the reported success — because the flash translation layer reorders internally, and the flush is the only barrier it honours. The crash window is not refunded; it is made repayable. The flip condition: a workload that cannot lose even an unflushed page takes full-data journaling and pays the throughput price.',
      'Hence the three rungs share one standard — recited, walked, defended — and the seven keys below are graded the same way.',
    ],
    answer:
      'The rungs in miniature — the census recited, the four totals walked, the pipeline defended with the flip priced — and the same bar applies to the seven keys below.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the seven questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      [
        '2 · the methods and the FAT',
        'Contiguous: arithmetic random access, but the run must exist and the size is guessed. Linked: any free block serves, but random access walks the chain and the pointer eats payload. Indexed: arithmetic on the index, but the small-file tax and the chaining for giants. The FAT: the chain pulled into one in-memory table — the walk goes through cache. The MS-DOS and USB-stick heritage.',
      ],
      [
        '3 · the write-path census',
        'The write lands in the page cache, marked dirty. Write-through pushes each write through to disk — safe, slow. Write-back flushes lazily in batches — fast, and the window opens. Reads are served from the cache on hits. And read-ahead prefetches the anticipated pages.',
      ],
      [
        '4 · the three-step and the modes',
        'Write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log. The metadata journal (ext4’s default) orders the data writes. The full-data journal (ext3’s original mode) journals both at a throughput price. And the redo is idempotent because it re-applies assignments, not increments.',
      ],
      [
        '5 · the reach computed',
        '4,096 ÷ 4 = 1,024 pointers per block. The direct rung reaches 49,152 B. The single adds 4,194,304 B, for 4,243,456 B cumulative. The 5-MB file is 5,242,880 B — 999,424 B past the single rung. So the rungs touched are direct, single and DOUBLE, and the triple never stirs.',
      ],
      [
        '6 · the bitmap walked',
        'Runs of 4, 2 and 3 (0-3, 7-8, 11-13). The 3-block file first-fits at 0, 1, 2 — the engine’s alternative 11, 12, 13. The 4-block fits at 0-3. And the 5-block is refused: the longest run is 4, though 9 blocks are free — fragmentation at the free-map level.',
      ],
      [
        '8 · the replay walked',
        'Applied: (1, inode size 4100), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B). tx3 ignored — no commit record, its two operations never promised. And the second run re-assigns the same values, so twice lands exactly as once: idempotent.',
      ],
      [
        '9 · the design census',
        'The 12 direct pointers serve the 2-KB files in one metadata read (the 48-KB cover). Indexed placement with clustered runs serves the giants — the double rung is the deepest a 500-MB file climbs. A hash directory with the dentry cache answers 10,000 names at O(1). The bitmap manages the free map. And the FAT is rejected, because random access walks the chain.',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys, not against familiarity',
    text: 'The temptation after a review is to grade yourself on recognition. The keys look familiar, so the unit feels owned. But recognition is not recall. Close the lesson. Write the ladder from nothing. Walk all four policies on a blank page. And only then compare. The keys are honest only if the comparison happens after the writing, never before. In five-year-old words: peeking at the answer page first is like giving yourself a gold star for nothing.',
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a contract coming due. This unit priced the file system on a teaching machine — our own inode ladder, our own bitmap, our own queue and journal. Chapter 8, the Linux Practice Pole, walks the same ground in production dress. There, the metadata journal we met as a mode is the shipping default in the real ext4. The contiguous idea returns as extents. The directories, the caches and the free map arrive with names, source files and consequences. And procfs and sysctl expose the very knobs this unit explained from first principles. When you open chapter 8, its first moves should feel like recognising furniture you already own. You know why the journal is there. You know what the flush is promising. And you know what each of these numbers is for.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The file-system register — GATE CSE and the UGC NET',
    text: 'This unit’s arithmetic is repeat marks on both lines, and the questions return with fresh numbers each year. The reach ladder: compute the rung a given file size touches — our witness, 5 MB on the double rung, priced 4,243,456 against 5,242,880. The allocation trades: pick the method for a described workload and name its bill — the contiguous fragmentation clause, the small-file index tax. The disk-scheduling arithmetic: walk a queue under a named policy and total the movement — our census, 324 / 112 / 131 / 84 on head 40. The journaling walk: which transactions replay, which are ignored, and why the redo is safe to repeat. All numerical, all one line each, all wrong in specific predictable ways. The register in one sentence: the numbers, produced cold. In five-year-old words: these are the counting games the exam loves — and you already know every one of them.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The store chapter 6 promised has been opened: its contents were named and keyed (7.1), placed and priced (7.2), walked and scheduled (7.3), and made to survive the crash (7.4). Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 8 is waiting at the door with the practice pole in its hands. Can you say all of that back without looking? Then you are ready.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Blocks are 4 KB and pointers are 4 bytes, so one indirect block holds 1,024 pointers. Which rungs of the inode ladder must a 5-MB file touch?',
        options: [
          'The 12 direct pointers cover 48 KB and the single-indirect rung lifts the cumulative reach to 4,243,456 bytes — short of the 5,242,880-byte file — so the double-indirect rung is touched: direct, single and double, and the triple is not.',
          'The 12 direct pointers alone — 48 KB is the design’s answer, and 5 MB of payload is an abuse of it.',
          'The direct and single-indirect rungs only — 48 KB + 4 MB rounds up past 5 MB, so the double rung is never reached.',
          'All four rungs — a file measured in megabytes necessarily climbs the whole ladder to the triple-indirect rung.',
          'The single- and double-indirect rungs only — the direct pointers are bypassed once a file outgrows 48 KB.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census, priced. 12 × 4,096 = 49,152 bytes, and the single rung adds 1,024 × 4,096 = 4,194,304 more. So direct plus single reach 4,243,456 — while 5 MB is 5 × 1,048,576 = 5,242,880, overrunning that by 999,424 bytes. The double rung serves the overshoot, and the triple never stirs. Option 1 forgets the arithmetic: 48 KB is 49,152 bytes against a 5,242,880-byte file — more than a hundred times short. Option 2 is the rounding lie: 48 KB + 4 MB is 4,243,456 bytes, not 5 MB and more. The sum falls about a megabyte short, and rounding may not close it. Option 3 over-climbs: the double rung alone reaches 4 GB, hundreds of times the file. The triple rung is for terabytes. Option 4 invents a bypass: the direct pointers always serve the first 48 KB of every file, because the rungs are cumulative, never skipped.',
      },
      {
        q: 'The free-space bitmap holds 16 blocks with 9 free, in runs 0-3, 7-8 and 11-13. Which line is the engine-verified walk?',
        options: [
          'A 3-block file first-fits at 0-2; a 4-block file must then take 7-8 and spill into a neighbour; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 7-8 and grows into 9; a 4-block file fits at 11-13; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 0, 1, 2 (the engine’s alternative: 11, 12, 13); a 4-block file fits at 0-3; a 5-block file is refused — the longest run is 4.',
          'A 3-block file first-fits at 11-13, the only run exactly three long; a 4-block file is refused because the bitmap requires exact fits.',
          'A 5-block file borrows block 4 from a neighbour to extend the run 0-3; the 3-block and 4-block files fit at 0-2 and 0-3 respectively.',
        ],
        answer: 2,
        explain:
          'Option 2 is the walk. First fit scans from block 0, and the first run of three or more is 0-3. So the 3-block file lands at 0, 1, 2, with 11, 12, 13 the engine’s named alternative. The 4-block file fits at 0-3 — the only run of four. And the 5-block file is refused everywhere, because the longest free run is 4. Option 0 lets the 4-block file spill into a neighbour — but the bitmap records free blocks, and used blocks cannot be annexed; the refusal is the honest answer, not the spill. Option 1 grows the run 7-8 into block 9, which is used, and then hands the 5-block file a run that does not exist. Option 3 invents an exactness rule — but first fit takes the FIRST run that fits, never the exact-length run, and the 4-block fit at 0-3 proves no exactness is required. Option 4 is the fragmentation fantasy: borrowing used blocks is precisely what the free map forbids. 9 free blocks and no run of five is the whole lesson.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Which line gives the engine’s four totals?',
        options: [
          'FCFS 324 · SSTF 131 · SCAN 112 · C-SCAN 84.',
          'FCFS 300 · SSTF 112 · SCAN 131 · C-SCAN 84.',
          'FCFS 324 · SSTF 112 · SCAN 174 · C-SCAN 131.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84 — the spread runs SSTF, then SCAN, then FCFS, with C-SCAN’s one-way sweep cheapest here.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 174 — the wrap must be charged.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census. FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324. SSTF’s greed serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112. SCAN sweeps up 50 cylinders to 90 and down 81 more for 131. And C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84. Option 0 swaps the middle pair: the elevator’s 131 belongs to SCAN, and the greed’s 112 to SSTF. Option 1 is the dropped-leg slip on FCFS: 28 + 66 + 69 + 81 + 56 is 300, and the final 34-to-58 hop of 24 cylinders is a leg like any other. Option 2 charges SCAN with a wrap it never makes — SCAN reverses at 90 and serves downward, both sweeps charged, total 131 — and hands C-SCAN SCAN’s number. Option 4 is the wrap-charging slip: C-SCAN’s empty return from 90 to 0 is deliberately uncharged travel. Charge it, and 50 + 90 + 34 = 174 is a number the convention refuses to book.',
      },
      {
        q: 'The write-ahead log holds tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B), both committed; tx3 (inode size 4600, block 30 = data C) has no commit record. The crash lands after tx2’s commit. What does the reboot replay do?',
        options: [
          'It re-applies all three transactions — an uncommitted transaction is applied provisionally and rolled back later if a pass objects.',
          'It re-applies tx1 and tx2 — the size 4100 and block 25, then the free-map clear and block 26 — and ignores tx3’s two operations entirely: no commit record means never promised. Running the replay twice lands the same state.',
          'It re-applies tx1 only and defers tx2 to fsck — the replay stops at the newest structure-consistent transaction.',
          'It ignores all three and defers everything to fsck’s whole-disk walk — the journal only records, it never replays.',
          'It re-applies tx1, tx2 and tx3’s metadata but not tx3’s data block — half a transaction is better than none.',
        ],
        answer: 1,
        explain:
          'Option 1 is the replay. The commit record is the promise, so tx1 and tx2 are re-applied as assignments — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B. tx3, lacking a commit record, is ignored outright. And because the operations are assignments rather than increments, the second run lands exactly where the first did: idempotent. Option 0 breaks the all-or-nothing discipline: applying an uncommitted transaction is precisely the corruption the commit record exists to prevent — the log never promises what the flag has not marked. Option 2 invents a stop the design does not make: tx2 is committed, and committed transactions replay unconditionally — that is the point of writing the intent down. Option 3 reverses the history: the journal was built to replace fsck’s whole-disk minutes with one pass over a short log — a journal that never replays is a diary, not a recovery mechanism. Option 4 splits a transaction the discipline keeps whole: either the commit record promises both of tx3’s operations or neither. Half-applying metadata without data is exactly the crash-window corruption 7.4 was built to prevent.',
      },
      {
        q: 'The unit’s three bloodlines. Which filing of the facts is honest?',
        options: [
          'METADATA owns the bitmap; LAYOUT owns the inode’s pointers; DURABILITY owns the directory hash.',
          'METADATA owns the page cache; LAYOUT owns the journal; DURABILITY owns the FAT.',
          'METADATA ends at the DAG and LAYOUT ends at the bitmap, but DURABILITY begins only at 7.4’s journal — the write path is layout work.',
          'METADATA owns the pointer ladder; LAYOUT owns the three methods; DURABILITY owns only the flush barrier.',
          'METADATA runs attributes → the inode → directories → the DAG; LAYOUT runs contiguous → linked → indexed → the FAT → the bitmap; DURABILITY runs write-through against write-back → the crash window → fsck → the journal → the flush.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map. METADATA carries the facts and their keys — the census, the split, the directory and its DAG. LAYOUT carries placement — the methods, the FAT’s consolidated chain, the bitmap — reached from the inode’s own pointer ladder. And DURABILITY carries survival, and it begins before the journal: at 7.3’s write-through-against-write-back fork, through the crash window, past fsck, into the journal and the flush. Option 0 scrambles the lines: the bitmap is the layout line’s free map, the inode’s pointers are the layout line’s map of the file’s blocks, and the directory hash is metadata’s structure. Option 1 misfiles three of the unit’s central structures: the page cache is the write path’s intercept, the journal is durability’s cure, and the FAT is the layout line’s cached chain. Option 2 gets two line-endings right, and then amputates durability’s first two stations — write-through and write-back ARE durability’s fork, and the crash window they open is why 7.4 exists. Option 3 files the pointer ladder under metadata — but the ladder is the file’s own map of its blocks, placement by definition. It then shrinks durability to the flush alone, forgetting the window, fsck and the journal.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Recite the name-inode split cold: which single fact lives in the directory, where does everything else live, and what exactly does a rename edit? Then walk the hard-link census to the data’s death.',
            solution: [
              'Take the split as a pair of residences. The NAME lives in the directory — one row of a table mapping names to inode numbers. And EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers.',
              'So read the identifier honestly. The inode number is the metadata key. And the name is just a directory entry pointing at it — the inode never knows its own name.',
              'Now price the rename. It deletes the old directory entry and adds the new one — same inode number, same link count, same timestamps. The cheapest possible metadata operation.',
              'Check the hard link. A second directory entry pointing at the SAME inode sends the link count from 1 to 2. Deleting one entry decrements the count.',
              'Hence the data’s death has two conditions, both required: the count reaches zero AND no process holds the file open. The symbolic link is a separate small file whose CONTENT is a path — when its target dies, it simply dangles.',
            ],
            answer:
              'The name lives in the directory, everything else in the inode; a rename edits one directory entry; a hard link raises the link count 1 → 2, and the data dies only at count zero with no process holding the file open — a symlink dangles instead.',
          },
          {
            q: 'Price the three allocation methods from nothing — contiguous, linked, indexed — each deal beside its bill. Then name the FAT echo and say exactly what it changes about the linked method.',
            solution: [
              'Take contiguous first. The file occupies one run. Random access is arithmetic — file block i at start + i — nothing on the disk consulted. And sequential order equals store order, so the arm barely moves.',
              'So its bill: the run must EXIST — external fragmentation, 6.1’s disease back for files — and the size must be guessed at creation, because files cannot grow gracefully into their neighbours.',
              'Now linked: a block pointer rides in every block. Any free block serves. Growth is one link on the tail. But random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
              'Check indexed: one pointer array in a single index block makes random access arithmetic again. But small files pay a whole index block. And large files must chain or ladder the index — the multi-level echo of 6.2’s page tables.',
              'Hence the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table. The chain still walks, but through the cached table rather than the disk. The MS-DOS and USB-stick heritage, named.',
            ],
            answer:
              'Contiguous: arithmetic access, but the run must exist and the size is guessed. Linked: any block serves, but access walks and the pointer taxes. Indexed: arithmetic on the index, but the small-file tax and the chaining. The FAT pulls the chain into one cached table.',
          },
          {
            q: 'Recite the write-path census: where a write lands first, what marks the page, the two pushing policies with their prices, and what a read does on a hit. Close with the scheduling census’s two honest admissions.',
            solution: [
              'Take the landing: a write lands in the PAGE CACHE first, and the page is marked dirty — changed in memory, owed to the disk.',
              'So the two policies. Write-through pushes through to the disk at each write — safe, slow; every write pays the chasm. Write-back flushes lazily in batches — fast, and the durability question that 7.4’s journal answers.',
              'Now the read side. Reads are served from the cache on hits — a hit never crosses. And the read-ahead prefetch is the anticipatory crossing.',
              'Check the admissions. SSTF’s closest-first greed can starve far requests, because a sustained stream of near arrivals keeps beating them. And on an SSD there is no seek arm at all — the scheduling discipline degenerates toward simple FCFS with merging.',
              'Hence the census in one line: cache first, dirty marks, push or wait, hits never cross — and order matters only where an arm exists.',
            ],
            answer:
              'The page cache first, the page dirty; write-through pays the chasm per write, write-back batches and opens the crash window; hits never cross; SSTF can starve, and the SSD has no arm.',
          },
          {
            q: 'Recite the journaling three-step discipline, prove in one sentence why the replay is idempotent, and name the two journal modes with their trade.',
            solution: [
              'Take the discipline in order. Write the intent — the transaction — to the log BEFORE the disk structures are touched. Write the COMMIT record: the moment the transaction becomes a promise. Later CHECKPOINT the real structures and free the log space.',
              'So the replay on our census. tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B) are both committed and re-applied. tx3 (inode size 4600, block 30 = data C) has no commit record and is ignored — its two operations were never promised.',
              'Now the idempotence in one sentence. The redo re-applies assignments, not increments — setting the size to 4100 twice lands the same state as setting it once. So running the replay twice lands exactly where running it once did.',
              'Check the modes. The metadata journal (ext4’s default) journals only the metadata and orders the data writes — throughput holds, the window narrows. The full-data journal (ext3’s original mode) journals both — safer, and the throughput pays.',
              'Hence the discipline’s point: the log is short, the promise is small, and recovery is one pass instead of fsck’s whole-disk minutes.',
            ],
            answer:
              'Intent, commit record, checkpoint; the replay re-applies committed assignments and ignores the uncommitted — twice lands as once; metadata-only keeps throughput, full-data buys safety.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Blocks are 4 KB and pointers are 4 bytes. Compute the pointers per block, then the cumulative reach in bytes after the direct rung and after the single-indirect rung — and place a 5-MB file on the ladder: which rungs are touched?',
            solution: [
              'Take the pointer census: a 4-KB block holds 4,096 ÷ 4 = 1,024 pointers.',
              'So the direct rung: 12 × 4,096 = 49,152 bytes — the census’s 48 KB — with ONE metadata read.',
              'Now the single-indirect rung. It adds 1,024 × 4,096 = 4,194,304 bytes. So the cumulative reach is 49,152 + 4,194,304 = 4,243,456 bytes.',
              'Now the file: 5 MB = 5 × 1,048,576 = 5,242,880 bytes.',
              'Check the comparison. 5,242,880 is greater than 4,243,456 — the direct and single rungs together fall 999,424 bytes short. So the file touches the double-indirect rung, whose 1,024 × 1,024 pointers reach 4 GB more.',
              'Hence the rungs touched are direct, single and DOUBLE — the census’s 5-MB witness — and the triple-indirect rung never stirs.',
            ],
            answer:
              '1,024 pointers per block; 49,152 B direct; 4,243,456 B after the single rung; the 5-MB file (5,242,880 B) overruns it by 999,424 B — direct, single and double rungs, the triple untouched.',
            figures: [
              {
                caption:
                  'The 5-MB reach witness: the four rungs priced in bytes — 49,152; 4,243,456 cumulative after the single rung; 4,299,210,752 after the double. Then the linear comparison: the file’s 5,242,880 bytes overrun the single rung’s reach by 999,424 bytes, and the double rung serves the overshoot.',
                svg: os7RReachWitnessSvg(),
              },
            ],
          },
          {
            q: 'The 16-block free-space bitmap holds 9 free blocks in runs 0-3, 7-8 and 11-13. Walk three arrivals against the fresh bitmap: a 3-block file under first fit, a 4-block file, and a 5-block file. Give the engine’s alternative for the first, and the refusal’s lesson.',
            solution: [
              'Take the census first. The free runs are 0-3 (four free), 7-8 (two) and 11-13 (three) — 9 free of 16, the rest held by neighbours.',
              'So the 3-block arrival under first fit. The scan starts at block 0, and the first run long enough is 0-3. The file lands at 0, 1, 2, leaving block 3 free. And the engine’s alternative is 11, 12, 13 — the only other run of three.',
              'Now the 4-block arrival. Only the run 0-3 has four free, so the file fits at 0, 1, 2, 3 exactly.',
              'Now the 5-block arrival. The longest free run on the map is four. So the file cannot fit anywhere contiguously, and is refused.',
              'Check the arithmetic of the refusal: 9 free blocks, and not one run of five. The free total suffices; the contiguity does not.',
              'Hence the lesson: fragmentation at the free-map level — 6.1’s disease one level down. The scattered methods would serve this file, and their walk-and-index prices are the cost of never being refused.',
            ],
            answer:
              '3-block: first fit 0-2 (alternative 11-13); 4-block: 0-3; 5-block: refused — the longest run is 4, though 9 blocks are free.',
            figures: [
              {
                caption:
                  'The free-map walk: the 16-block bitmap with runs 0-3, 7-8 and 11-13 against three arrivals — the 3-block file first-fitting at 0-2, the 4-block file fitting at 0-3, and the 5-block file refused because the longest run is 4.',
                svg: os7RFreshBitmapSvg(),
              },
            ],
          },
          {
            q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Walk all four policies and compute each total, naming the SSTF service order and the two classic slips.',
            solution: [
              'Take FCFS first — the arrival order, honestly served. 40 to 12 is 28. 12 to 78 is 66. 78 to 9 is 69. 9 to 90 is 81. 90 to 34 is 56. 34 to 58 is 24. Total: 324 cylinders.',
              'So SSTF, the closest-first greed. From 40 the nearest is 34 (6). Then 12 (22). Then 9 (3). Then 58 (49). Then 78 (20). Then 90 (12). Total: 112 — service order 34, 12, 9, 58, 78, 90.',
              'Now SCAN, the elevator going up. 40 through 58 and 78 to 90 is 50 cylinders. Then down through 34, 12 and 9 is 81 more. Total: 131.',
              'Now C-SCAN, one way only. Up from 40 through 58 and 78 to 90 is 50. The wrap from 90 to 0 is uncharged. Then up through 9, 12 and 34 is 34. Total: 84 — the uniform wait bought with an empty return.',
              'Check the two classic slips. Dropping FCFS’s final leg gives 300 instead of 324. And charging C-SCAN’s wrap gives 174 instead of 84.',
              'Hence the spread — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the honesty that greed’s 112 starved 90, which arrived fourth and was served last.',
            ],
            answer:
              'FCFS 324 · SSTF 112 (order 34, 12, 9, 58, 78, 90) · SCAN 131 (50 up, 81 down) · C-SCAN 84 (50 up, wrap free, 34 up); the slips are 300 and 174.',
            figures: [
              {
                caption:
                  'The four walks on one queue: FCFS services the arrival order for 324 cylinders, SSTF the greedy order 34, 12, 9, 58, 78, 90 for 112, SCAN sweeps up to 90 then down for 131, and C-SCAN serves upward with the wrap uncharged for 84 — every leg priced under its hop.',
                svg: os7RSchedulerSpreadSvg(),
              },
            ],
          },
          {
            q: 'Walk the journal replay on our census: the crash lands after tx2’s commit, and tx3 has no commit record. List the applied operations, tx3’s fate, and the proof that a second replay run is safe.',
            solution: [
              'Take the log as written. tx1 — inode size 4100, block 25 = data A — committed. tx2 — free-map clear, block 26 = data B — committed. tx3 — inode size 4600, block 30 = data C — no commit record. And the crash lands after tx2’s commit.',
              'So the replay re-applies the committed pair. The applied list is (1, inode size), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B).',
              'Now tx3’s fate: ignored, entirely. Without a commit record its two operations were never promised, and the replay neither applies nor undoes them.',
              'Check the second run. Every applied operation is an assignment — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B. And assigning the same values again lands the same state.',
              'Hence the replay is idempotent — twice lands exactly as once. That is what makes automatic recovery on every boot affordable.',
            ],
            answer:
              'Applied: (1, size 4100), (1, block 25 = A), (2, free-map clear), (2, block 26 = B); tx3 ignored — never promised; the second run re-assigns the same values: idempotent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the file store for a measured census: ten thousand files of about 2 KB each, plus nightly giants streaming 500 MB apiece. Choose the pointer design, the allocation method and the directory structure — and defend each choice with the unit’s numbers.',
            solution: [
              'Take the census seriously: 10,000 files at 2 KB each, and a handful of 500-MB giants. Two populations, with opposite economics.',
              'So the pointer design. The 12 direct pointers reach 48 KB with ONE metadata read, and every 2-KB file sits inside that cover. The small-file honesty prices the common case. And the indirect ladder stands by behind them.',
              'Check the giants on the ladder. 500 MB overruns the direct-plus-single reach of 4,243,456 bytes. So the double rung — 4 GB more — is the deepest a 500-MB file climbs, and the triple never stirs.',
              'Now the allocation method. Pure contiguous dies twice: the size guess across 10,000 creations, and the free map shattering into runs too short for the giants (the census’s 5-block refusal, scaled up). Pure linked walks. So take indexed placement with clustered allocation: aim each file’s blocks at runs where the bitmap offers them, keep the index as the truth, and accept the index tax only where the file’s size amortises it.',
              'Check the giants honestly. 500 MB streamed nightly wants the arm still. Clustered, run-seeking placement is contiguous in spirit without the creation-time size guess, and the indexed map absorbs whatever the free map can actually grant.',
              'Now the directory. 10,000 names make the linear list’s O(n) lookup the bottleneck of every open. The hash table answers with O(1) and the collision honesty. And the dentry cache rides above it for the hot names.',
              'Hence the defence in one line: the direct pointers buy the common case, the clustered index buys the giants’ throughput, the hash directory buys the names. Every choice a pinned trade, taken on the side the workload census pays for.',
            ],
            answer:
              '12 direct pointers plus the ladder (2-KB files: one read; giants to the double rung); indexed placement with clustered runs (never refused, arm-friendly streams); hash directory plus the dentry cache (O(1) opens); the FAT rejected — random access walks the chain.',
          },
          {
            q: 'A transaction writer must survive crashes with every reported commit intact. Choose the write policy, the journal mode, and the placement of the flush — and price each choice against the unit’s numbers.',
            solution: [
              'Take the requirement: a commit, once reported, must survive the crash — the inverse of tx3, which was never reported and was rightly ignored.',
              'So the write policy: write-back. Write-through would pay the chasm on every write. And the journal exists precisely to make waiting honest. The crash window is now the journal’s problem, not the caller’s.',
              'Now the journal: write-ahead. The intent first, the commit record second, the checkpoint later. And the replay restores committed state in one pass, where fsck walked the whole disk for minutes.',
              'Check the mode. The metadata journal (ext4’s default) orders the data writes but journals only the metadata — throughput holds, and the ordering covers the common append. The full-data journal (ext3’s original mode) journals both. Take it when the workload cannot lose even an unflushed data page, and pay the throughput price.',
              'Now the flush placement: after the commit record is durable and BEFORE success is reported. The wear-levelling translation layer reorders internally, so the flush command is the only true barrier — and a commit the caller was told about must be past it.',
              'Check the failure honestly. A crash before the flush loses an unreported commit — retryable, honest. A crash after it loses nothing the caller was promised.',
              'Hence the pipeline: write-back for speed, the journal for honesty, the flush for the promise. The unit’s last three trades, taken in the order the requirement ranks them.',
            ],
            answer:
              'Write-back + the write-ahead journal + the flush between the commit record and the reported success; metadata mode by default, full-data when every byte must land together; the flush is the only barrier flash honours.',
          },
          {
            q: 'Defend the unit’s most load-bearing trade in full sentences — the deal, the bill, and the flip condition under which you would take the other side. Then name the pole the trade refuses, honestly.',
            solution: [
              'Take the laziness trade as the unit’s most load-bearing. Write-back buys microseconds on every write — the page turns dirty and the call returns. And it batches the flusher’s crossings, so the arm sweeps once for many pages.',
              'So the bill. Between the return and the flush, the only copy of the new bytes lives in memory — the crash window. And a crash inside it leaves the data and its metadata disagreeing about what the file even is.',
              'Now the defence’s spine. The window is not a flaw; it is a priced loan. The journal does not close it — it makes the repayment plan survive interruption. The discipline is intent, commit, checkpoint, and the flush is the barrier the promise stands on.',
              'Check the flip condition. When every reported write must be durable at return — a transaction ledger, say — take write-through or pay the flush per commit, and let the throughput bill arrive on schedule. When writes are cheap and re-derivable — scratch files, rebuildable caches — take the window and never look back.',
              'Hence the refused pole, named honestly. Write-through is not wrong; it is a different purchase — safety bought at chasm prices, one crossing per write. And the trade is real because both sides have buyers.',
            ],
            answer:
              'Write-back: microseconds and batched sweeps against the crash window; flip to write-through (or flush-per-commit) when reported writes must be durable at return; the refused pole is safety at chasm prices — a real purchase, differently priced.',
          },
        ],
      },
    ],
  },
]

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson7R: Lesson = {
  id: 'os-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the file to the inode to the layout to the write path to the journal', 'the three bloodlines: metadata, layout, durability', 'the honest trades recap: random access versus fragmentation, speed versus durability', 'the self-test ladder with worked answers', 'the drill week and the doorstep to the Linux practice pole'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a filesystem design', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-files-metadata-inode-census', 'os-allocation-methods-directories', 'os-write-path-disk-scheduling', 'os-durability-journaling-recovery'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks7Ra, ...blocks7Rb, ...blocks7Rc],
}
