import type { Block, Lesson } from '../../src/data/library/types'
export const blocks74a: Block[] = [
  {
    kind: 'heading',
    text: 'The window write-back left open',
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 ended on a promise half-kept. Write-back is the lazy pole of the write path. It lets write() return success the instant the page cache marks the target page dirty. The data is copied into memory. The caller is told the write succeeded. The platter has not been touched at all. The flusher redeems the batch later — seconds later, perhaps. And if the power dies inside that gap, the dirty pages die with it: unwritten and unremembered. 7.3 named that gap the crash window and promised that Lesson 7.4 would install the glass. This is that lesson. It owns the crash itself — not the cache’s death, which is over in a millisecond, but the question the death leaves behind. When the machine comes back up, what story does the platter tell? And can that story be a lie?',
  },
  {
    kind: 'para',
    text: 'Start by demolishing a comfortable picture of what a crash does. A crash does not scratch the platter. Every byte the disk actually received is still there — the magnet holds its pattern, the cell holds its charge. Storage does not forget what it has written. What breaks is something quieter: agreement. Think of a sticker album. The pictures live on the pages, and a list at the front says how many you own. Lesson 7.1 taught the file system’s version of that list — the bookkeeping census. The inode holds the size and the block pointers. The free map holds which blocks are unclaimed. The directories hold the names. Each of these lives in its own blocks on the volume, written by its own write, at its own moment. The file system is not one story but several, told in several books — and a crash can stop the telling between two entries. When the books disagree with each other, or with the platter, the file system is no longer describing a disk. It is describing a fiction.',
  },
  {
    kind: 'para',
    text: 'The deep cause is simple: one logical operation is several physical operations. Take the commonest operation in storage — appending to a file, the very thing logs, mail spools and databases do all day — and count what it touches. First, the data block that will carry the new bytes. Then the metadata that makes those bytes reachable: the inode’s size field, plus the free-map bit when a fresh block must be claimed from the allocator. The disk offers no instruction that makes two writes all-or-nothing. It will complete the first and drop the second, or the other way round, with perfect indifference — nothing on the device knows that the two writes belong to one story. And the window between them is not a razor’s edge. 7.3 showed that write-back holds metadata in memory precisely so it can batch the flushing, so the two halves of one append can be separated by seconds of laziness. The wider the latency chasm — that quarter-of-a-million-fold gap which made 7.3 build the cache in the first place — the wider the window the cache politely holds open.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The third product of a file system',
    text: 'Lesson 7.2 sold space: blocks arranged on the volume. Lesson 7.3 sold speed: the cache, the batching, the scheduled arm. This lesson sells the third product — the one without which the first two are worthless. It is a state that survives the crash without lying. Speed lost can be regained by waiting a moment. A lie in the structures outlives every reboot that trusts it.',
  },
  {
    kind: 'para',
    text: 'This lesson walks one arc, and you can count it on one hand. First, the crash-consistency witness: the two writes of one append, and the two different lies a crash between them can leave. Second, the old cure — the boot-time whole-disk audit, fsck — and its honest, intolerable price. Third, the cure that replaced it: the write-ahead journal. We will build it as an actual three-transaction ledger, then replay it by hand, transaction by transaction, exactly as an examiner would ask you to. Fourth, the journaling census: the three-step discipline, and the two modes — the metadata journal, ext4’s default, against the full-data journal, the original ext3 mode, at a throughput price. Fifth, the two honest footnotes: ordering the writes when there is no journal, and the flash device that reorders everything internally, leaving the flush command the only true barrier. Last, the close, where durability is priced and paid, and Chapter 8 — The Linux Practice Pole — takes the story onto the real ext4 ground. For the GATE CSE and UGC NET lines, flag this now: the journaling walk is a repeat mark with numerical answers — given a log with commit flags, say what survives.',
  },
  {
    kind: 'heading',
    text: 'The crash-consistency witness',
  },
  {
    kind: 'para',
    text: 'Now we set up the witness on our own ground — and we will keep this same file for the whole lesson, so the numbers grow into one story. Our file is a log file called ledger.dat. It ends the morning at 4100 bytes, and that is its durable truth: the size field in its inode reads 4100, and every byte under that size is reachable through the block pointers, so every read the file serves is honest. Now a new record arrives. Record C is an append of 500 bytes (the arithmetic is pinned: 4600 − 4100), its bytes bound for block 30. Two structures must change together. The data write puts C’s bytes into block 30. The metadata write updates the bookkeeping: the inode’s size must go from 4100 to 4600, and — because block 30 is being freshly claimed — the free-map bit for block 30 must clear as well. One logical story: the record is stored, and the record is reachable. But on the disk it is two (arguably three) separate writes.',
  },
  {
    kind: 'para',
    text: 'Hold the two camps apart, because the whole lesson hangs on the split. The payload is the point: the bytes the user asked to store. The bookkeeping is the truth-teller: the structures that make the payload findable. The size says how far the file reaches. The pointers say where. The free-map bit says the block is no longer anyone else’s to give away. A file system is honest exactly when payload and bookkeeping agree. Our ledger keeps the model to two operations per transaction so every walk fits on one page — a production journal records every field an operation touches, sizes and pointers and free-map bits alike — but the camps are unchanged: what is stored, and what says it is stored.',
  },
  {
    kind: 'para',
    text: 'Now the crash, and the first lie. Write the payload first. The data write completes: block 30 holds all 500 bytes of C. Then the crash lands, before the metadata write. The platter now holds a block nobody can reach — the size still reads 4100, so no reader will ever be directed past byte 4099 into block 30, and the record’s content is invisible. This is the orphaned block: paid for, invisible. What about the free-map bit? Two cases. If it cleared already, the volume has leaked a block — marked used, referenced by nothing, recoverable only by someone willing to walk the whole disk to find it. If it never cleared, the allocator will one day hand block 30 to a different file, and C’s bytes will be overwritten without ceremony. Either way the books disagree with the platter. And notice the character of the damage: wasted space, quiet, structural — not served to any reader as content.',
  },
  {
    kind: 'para',
    text: 'Now the second lie. This time write the bookkeeping first. The metadata write completes, the size reads 4600, and the crash kills the payload write. Now the file itself is lying. The size says 500 more bytes exist — bytes 4100 through 4599 — and every read in that range is served from block 30, which still holds whatever it held before: stale bytes from a file deleted long ago, or the zeros of a fresh block. This is the file claims garbage. And here is the twist that makes this lie the worse one: the books balance. The size, the pointers and the free map agree with each other perfectly. The audit finds nothing. Readers consume falsehood with the file system’s formal blessing, and nothing in the metadata ever confesses.',
  },
  {
    kind: 'para',
    text: 'Here is the punchline that names this section’s witness: the reorder is the whole problem. Data-before-metadata crashes into the orphan. Metadata-before-data crashes into the garbage claim. Choosing the order chooses which lie the crash leaves — and no order at all escapes, because the pair is not atomic. The disk does not sell all-or-nothing multi-block writes. That is the entire deficit the rest of this lesson has to engineer around: first with an audit that finds the damage, then with a protocol that prevents it.',
  },
  {
    kind: 'figure',
    caption:
      'The crash window for one append. Two writes must land: the payload write (block 30 ← data C) and the bookkeeping write (inode.size ← 4100 → 4600, plus the free-map bit) — and the crash lands between them. Order A, data first, leaves the orphaned block — paid for, invisible, the size still 4100. Order B, metadata first, leaves the file claiming garbage — size 4600 over stale bytes at 4100..4599. The reorder only chooses which lie.',
    svg: os74CrashWindowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The crash window walked.',
    steps: [
      'Take the file’s durable truth: ledger.dat ends at 4100 bytes — the inode’s size reads 4100, and every byte under it is reachable. Record C, an append of 500 bytes (4600 − 4100), arrives, its bytes bound for block 30.',
      'So, name the pair: the data write block 30 ← data C, and the bookkeeping write inode.size ← 4600 (with the free-map bit claiming block 30). One story, two writes — and nothing makes them all-or-nothing.',
      'Now, walk order A — payload first: block 30 receives C; the crash lands before the size write; the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible — and if the free-map bit cleared, the space is leaked until a full disk walk finds it.',
      'Now, walk order B — bookkeeping first: the size reads 4600; the crash kills the payload write; block 30 still holds its old bytes. Outcome (ii), the file claims garbage: reads of bytes 4100..4599 return stale content, and the books balance the whole time.',
      'Check the platter in both walks: not one received byte was lost — what broke is the agreement between the size and the block, never the medium itself.',
      'Hence the witness: the order only chooses the lie. The pair needs a protocol that stands above the disk — and the next two sections build first the audit, then the protocol.',
    ],
    answer:
      'Payload-first crashes into the orphaned block (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes, books balanced, readers lied to); neither order is safe because the two writes are not atomic.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No ordering survives the crash',
    text: 'Data-before-metadata buys the orphan. Metadata-before-data buys the garbage claim. The two writes of one append cannot be made atomic by ordering them — only by a protocol that stands above the disk and speaks for both. In five-year-old words: you cannot finish two drawings on two pages with one crayon stroke — so first write your plan in a little notebook, sign it, and only then draw. That protocol is the journal; before it, the audit.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'crash consistency',
        def: 'after any interrupted sequence of writes — a story stopped mid-telling — the file system’s structures must still agree with each other and with the platter: payload and bookkeeping in step.',
      },
      {
        term: 'the two-structure append',
        def: 'an append touches two camps that must agree: the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed).',
      },
      {
        term: 'orphaned block',
        def: 'a data block written but never made reachable — the size never moved, so the bytes are paid for and invisible; the free map may say used while nothing references them.',
      },
      {
        term: 'the garbage claim',
        def: 'the size updated but the data not written — the file covers bytes that were never stored, and serves whatever the block already held, while the books agree perfectly.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The old cure: walk the whole disk',
  },
  {
    kind: 'para',
    text: 'Before journals, file systems lived with the crash window and repaired after the fact. The tool is the consistency checker — fsck in the UNIX lineage — and its method is an audit so literal it is almost touching: on boot, walk the whole disk. Read every inode. Read every directory entry. Read every block of the free map. Then sit down with the ledgers and compare. Every block marked used in the free map should be claimed by exactly one file. Every block a file’s pointers reach should be marked used. Every count should count. Where the audit finds an orphan — a block marked used that no inode reaches — it can re-free it or attach it. Where it finds a lie — a size or a count that does not match the platter — it corrects the bookkeeping to match what the medium actually holds. Fix orphans and lies: that is the whole program, and for decades it was the only one.',
  },
  {
    kind: 'para',
    text: 'Two honest limits, before the price. First, the audit reads books, not payloads: it verifies that structures agree, never that content is true. Outcome (ii), the garbage claim, passes a bookkeeping audit with full marks — the size, the pointers and the free map agree with each other perfectly, while block 30 serves stale bytes to every reader. Second, the audit can fail: some inconsistencies are irreparable, and some repairs need a human decision the machine cannot make alone. The banked extract is blunt that consistency checking can lose files and whole directories, and can leave the system unavailable until someone tells it how to proceed. The checker is an honest accountant, not a magician. It can balance the books, but it cannot restore a story nobody recorded.',
  },
  {
    kind: 'para',
    text: 'And then the price — which is what actually ended the design’s reign. The audit reads the whole volume: every inode, every block, every map bit. So its cost scales with the disk, not with the damage: minutes on big disks, and on the terabyte scale the extract is blunt about, hours of clock time. Worse, it pays on every crash. The power blip that interrupted one 500-byte append bills the machine a full-volume walk before it will boot — because the checker cannot know the damage was small without looking everywhere. A recovery cost independent of the damage, charged on every failure, with the machine unavailable while it runs — that asymmetry is the design smell. And the industry smelled it for exactly as long as it had no alternative.',
  },
  {
    kind: 'para',
    text: 'The cure for the cure is a change of philosophy: stop repairing breaks after they happen, and prevent the visible break instead. The insight is an accountant’s rule older than computers: never move the money and the books at the same time. Write the intent in the day-book first. Sign it. Only then move the money. Applied to a volume: before touching the real structures, record what you intend to do in a log kept on the disk itself, so that after any crash the machine can read the short, sequential record of the interrupted work instead of auditing the entire empire. That log is the journal — the durability ledger this lesson is named for. The next section builds it, transaction by transaction. Then we crash it. Then we replay it, in the open.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From databases to disks',
    text: 'The technique is database log-based recovery, imported wholesale. Computer scientists found that the algorithms built to keep transactions honest in databases solved crash consistency on volumes too. The resulting journaling file systems became the norm — NTFS carries the lineage on Windows, and Linux’s ext3 and ext4, Veritas and Solaris’s UFS all journal. The family name in the literature: log-based, transaction-oriented file systems.',
  },
  {
    kind: 'heading',
    text: 'The write-ahead ledger: the journal walk',
  },
  {
    kind: 'para',
    text: 'Here is the whole idea in one breath. Before the file system changes any structure that matters, it writes down what it is about to do — on the disk, in a reserved log area — and marks the entry committed only when the intent is complete. The log write happens first. That is the write-ahead in the name, and it is not a suggestion. If every on-disk change is preceded by a durable record of that change, then after any crash the machine holds a short, sequential, complete account of the interrupted work. Recovery is reading — not guessing, and not auditing the empire. The accountant’s day-book, made literal: a small area of the volume, written strictly in order, read once on boot.',
  },
  {
    kind: 'para',
    text: 'Now walk our own ledger — the one this lesson carries, the one an examiner would hand you. The volume’s journal holds the morning’s traffic. We print three transactions exactly as the log holds them after the crash. Each transaction is the set of writes belonging to one logical operation, recorded as absolute values: where to write, and what. Our model keeps two operations per transaction so every walk fits on one page. A production journal records every field an operation touches — sizes, pointers, free-map bits — and every one of them rides the identical discipline.',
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
      'The write-ahead journal as the crash left it. tx1 (inode.size ← 4100, block 25 ← data A) and tx2 (free_map.clear(26), block 26 ← data B) both carry commit records. tx3 (inode.size ← 4600, block 30 ← data C) has none — the crash landed after tx2’s commit record and before tx3’s. The reboot replay re-applies tx1 and tx2 and ignores tx3. The applied list, in order, is (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B.',
    svg: os74JournalLedgerSvg(),
  },
]

// ==================== seat 74 — part-os74-b.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part B
// (the MIDDLE third of the blocks: the replay walk of the journal the
// seat opened in part A — the engine — and the journaling census. The
// body figures were built in part A; the solution figures of the
// exercises are built in part C, each part self-contained. Pinned
// ground: pins-os7.txt §D.)
// =====================================================================

export const blocks74b: Block[] = [
  {
    kind: 'para',
    text: 'Read the log’s state at the moment the power died. The crash lands after tx2’s commit record — the morning’s first two transactions are fully logged and signed — but before tx3’s. tx3’s two operations have been written into the log area, yet the signature never came. The real structures are meanwhile anywhere at all. Some of tx1’s and tx2’s writes may already have been applied to their true homes (the log’s whole purpose is to permit that lazily — apply now or apply later, the log guarantees both), and a racing byte of tx3 may even have landed too. But the log is the only structure whose contents we trust to be complete, because it is written first and written sequentially. That is the entire bet.',
  },
  {
    kind: 'para',
    text: 'Now the reboot. The replay’s rule is one sentence long, and it is the sentence to carry into any examination. Every transaction that carries a commit record is re-applied, operation by operation, in log order. Every transaction without one is ignored, because its operations were never promised. Walk it on our ledger. tx1 is committed, so re-apply inode.size ← 4100, then block 25 ← data A. tx2 is committed, so re-apply free_map.clear(26), then block 26 ← data B. tx3 has no commit record, so the replay never touches its operations — block 30 is not written by the replay, and the size is never taken to 4600 by tx3’s hand. The applied list, in order, is exactly: (1) inode.size ← 4100; (1) block 25 ← A; (2) free_map.clear(26); (2) block 26 ← B. Four absolute writes, one ignored transaction.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The replay computed.',
    steps: [
      'Take the log as the crash left it — flags first, numbers second: tx1 committed, tx2 committed, tx3 unsigned. The flags, not the operation count, decide everything.',
      'So, tx1 carries its commit record: re-apply both operations — inode.size ← 4100 and block 25 ← data A. Record A is now durable truth, and the size honestly covers it.',
      'Now, tx2 carries its commit record too: re-apply both operations — free_map.clear(26) and block 26 ← data B. The block is claimed and filled, and the free map agrees.',
      'Now, tx3 has no commit record: ignore it entirely — block 30 is never written by the replay and the size is never taken to 4600. C’s 500 bytes (4600 − 4100) simply never happened.',
      'Check the final state: size 4100; A durable in block 25; block 26 claimed and holding B; block 30 untouched — and if a racing byte of C did land there before the crash, the size 4100 leaves it unreachable: no path leads to it, no reader is served from it.',
      'Hence the verdict: everything committed survives, nothing uncommitted half-shows. The application that still wants record C simply re-issues the append — the file system never promised it, so the file system owes nothing.',
    ],
    answer:
      'tx1 and tx2 re-applied — size 4100, block 25 = A, bit 26 cleared, block 26 = B; tx3 ignored — block 30 never written, size stays 4100; the file ends at its last durable truth, and C is the caller’s business, not the volume’s.',
  },
  {
    kind: 'algorithm',
    title: 'The boot replay (the redo walk)',
    lines: [
      {
        code: 'on boot: scan the journal from its start, in order',
        note: 'the log is small and sequential — the scan is the cheap part',
      },
      {
        code: 'for each transaction T in the log:',
        note: 'one transaction = one logical operation’s set of writes',
      },
      {
        code: '    if T has a commit record:',
        note: 'the commit record is the promise — signed means durable',
      },
      {
        code: '        for each operation op in T, in order:',
        note: 'redo — absolute writes only, never deltas',
      },
      {
        code: '            write op.value to op.target',
        note: 're-application is indistinguishable from application',
      },
      {
        code: '    else: skip T — its operations were never promised',
        note: 'no record, no promise; racing bytes sit beyond visibility, not undone',
      },
      {
        code: 'after the scan: finish any interrupted checkpoints',
        note: 'committed work is re-applied even if its checkpoint had begun',
      },
      {
        code: 'free the log space of fully checkpointed transactions',
        note: 'space is reclaimed only when the real structures no longer need the record',
      },
    ],
    note: 'The walk reads only the log — never the whole volume — which is the entire performance point of the design.',
  },
  {
    kind: 'para',
    text: 'One honesty about the ignore rule, because it looks too easy. Under the discipline, the real structures are touched only after the commit record is durable, so an uncommitted transaction’s writes were at most racing the crash — and the replay still refuses them. Nor does the replay need to un-write anything: the gate is visibility. tx3’s size update never happened, so the file ends at 4100. Block 30’s racing bytes — if any — sit beyond the size, reachable by no pointer, servable to no reader: harmless, invisible, waiting to be overwritten by whatever append claims that block next. Nothing committed points at un-promised bytes, so skipping beats undoing. A fuller transactional journal can also actively undo a racing transaction’s partial writes; the visibility gate makes the undo unnecessary in a size-gated ledger like ours, and it is the simpler machine to build.',
  },
  {
    kind: 'para',
    text: 'And now the property that makes the whole design lawful under repeated crashes: the replay is idempotent — run it twice, land the same state. A little scene shows why. Say the instruction is “put the teddy on the top shelf”. Do it twice: the teddy is still on the top shelf. Say it is “move the teddy up one shelf”: do it twice and he is two shelves away from home. Pass one re-applies the four operations and ends at size 4100, A in block 25, bit 26 cleared, B in block 26, C ignored. Suppose the machine crashes during recovery itself, and after the second reboot the replay runs again: it re-applies the same four operations over their own results. inode.size ← 4100 written over a field already reading 4100 writes 4100. block 25 ← A written over a block already holding A writes A. The bit at 26 is cleared though it is already clear. Absolute assignment repeated is assignment — the second pass is indistinguishable from the first, and so would be the third and the tenth. This is not an implementation trick. It is a requirement imposed on the journal’s contents, and it dictates the log’s grammar.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The idempotence law',
    text: 'A redo replay is safe to repeat exactly when every journaled operation is an absolute write (target ← value). Therefore the journal records states, never deltas. In five-year-old words: “put the teddy on the top shelf” is safe to say twice — “move him up one shelf” is not, because twice means two shelves. Suppose record C’s append had been journaled as a delta — size += 500 — and committed: one replay lands honestly at 4600, and a second replay, after a crash during recovery itself, prints 5100 — a file claiming 500 bytes nobody stored. Re-application must be indistinguishable from application, or recovery becomes the corrupter.',
  },
  {
    kind: 'para',
    text: 'Two mechanical facts complete the machine. First, the log is a circular buffer: it fills sequentially, and when it reaches the end of its reserved area it wraps to the beginning and overwrites the oldest entries — never an entry that has not yet been checkpointed, which the discipline forbids and the checkpoint rate respects. Second, the checkpoint is lazy by design: the logged writes are applied to the real structures in the background, at the kernel’s leisure, because the log already guarantees them. Once a transaction is fully checkpointed, its log space is free. And the side benefit is the one the banked extract highlights for the HDD world: metadata changes become one sequential stream into the log instead of scattered random writes across the volume — and sequential I/O is the cheapest I/O there is. So the journal did not just buy crash consistency. Metadata-heavy work such as creating and deleting files got faster at the same time.',
  },
  {
    kind: 'heading',
    text: 'The journaling census: the three-step discipline',
  },
  {
    kind: 'para',
    text: 'Step back and state the whole discipline as a census — three steps, in order, every time. First, write the intent: the file system composes the transaction — every write the logical operation will make, as absolute values — and records it in the log area. Nothing has touched the real structures yet. Second, write the commit record: the signature that says this transaction is complete and promised. Once the commit record is durable, the operation is guaranteed to survive any crash — and only now may the system call return success to the waiting application. Third, later — much later, at leisure — checkpoint: apply the logged writes to the real structures, and free the log space. The redo in between is idempotent, so any of these steps may be interrupted by a crash and simply re-run. Write intent, commit, checkpoint: journal-then-apply, promise-then-move, in that order, always.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The journaling discipline (the three steps)',
    text: 'One — journal the transaction: every write of one logical operation, as absolute values, before any structure is touched. Two — write the commit record: the promise; only now may the caller be told success. Three — checkpoint: apply the logged writes to the real structures later, then free the log space. The redo is idempotent, so any step may crash and be re-run. In five-year-old words: first write your plan in the little notebook, then sign it — only now may you say “done!” — and tidy the real room afterwards, whenever you like.',
  },
  {
    kind: 'para',
    text: 'Run record A’s append through the three steps once, so the census lands on our own numbers. The append arrives; the file system composes tx1 — inode.size ← 4100, block 25 ← data A — and writes both operations to the log area. That is step one, and nothing real has been touched. The commit record is written and becomes durable. That is step two: tx1 is now a promise, and the write() that caused the append may return success. The morning goes on. Some seconds later, in the background, the checkpoint applies the two logged writes to the real inode and the real block 25, and tx1’s log space becomes free again. That is step three: tidy. Had the crash landed between steps one and two, tx1 would have been ignored like tx3 was. Between two and three, the replay would have finished the checkpoint for it. The promise is made at step two — never earlier, never later.',
  },
  {
    kind: 'para',
    text: 'The census’s second question: what rides the log? Two honest modes exist, and Linux has shipped both. The metadata journal — ext4’s default — journals only the bookkeeping. The sizes, pointers and free-map bits go through the log, while the data bytes stream to the platter under an ordering rule — the payload flushes before the metadata commit, so the crash can never leave the books ahead of the bytes. The full-data journal — the original ext3 mode — journals both camps: payload and bookkeeping alike are written to the log first and checkpointed to their true homes later. The first mode is the fast one: the data is written once. The second is the strong one: a committed append’s bytes themselves are guaranteed — not just its books. But every byte of payload is written twice, once into the log and once at checkpoint, and the throughput price is exactly that doubling.',
  },
  {
    kind: 'table',
    caption: 'The two journal modes — what rides the log, what is guaranteed, what it costs',
    head: ['mode', 'what rides the log', 'the crash guarantee', 'the price', 'named home'],
    rows: [
      [
        'the metadata journal',
        'only the bookkeeping — sizes, pointers, free-map bits; the data writes straight to the platter, ordered ahead of the commit',
        'the structures are always consistent; committed metadata survives; no half-append is ever visible — the payload may lag',
        'data written once — the fast default',
        'ext4 (the default)',
      ],
      [
        'the full-data journal',
        'both camps — the payload and the bookkeeping alike',
        'a committed append’s bytes themselves are guaranteed durable after the crash',
        'every payload byte written twice — into the log, then to its true home at checkpoint',
        'ext3 (the original mode)',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The trade deserves one honest paragraph, because the stronger mode is not simply the better mode. The full-data journal’s guarantee is genuinely stronger: after a crash, a committed record’s content is provably on the platter, not merely its bookkeeping. But the price is a tax on every write the system does — the payload crosses the disk twice. And that throughput price is the honest reason the default moved from the original ext3 mode to ordered metadata journaling in ext4. The consistency the census actually needs — books that never lie — is bought without doubling the data path, and the payload’s own durability is delegated one level down, to the flush. Engineering is the art of buying exactly the guarantee the workload needs — no more, no less.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Journaling is not backup',
    text: 'The journal answers one question — do the structures survive a crash consistently? In five-year-old words: the journal keeps your story straight when the lights go out; it is not a photocopy of the whole book. It says nothing about the disk itself dying, a file being deleted by mistake, or the building burning down. Crash consistency and backup are different products with different failure models; a journaled volume still needs the second one.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'write-ahead log (journal)',
        def: 'a small, sequential, circular log area on the volume where every change is recorded before the real structures are touched — the durability ledger.',
      },
      {
        term: 'transaction',
        def: 'the set of writes belonging to one logical operation, recorded in the journal as absolute values; the unit of promise.',
      },
      {
        term: 'commit record',
        def: 'the entry that signs a transaction; once it is durable, the operation is guaranteed to survive any crash, and only then may the caller be told success.',
      },
      {
        term: 'checkpoint',
        def: 'the lazy application of a committed transaction’s logged writes to the real structures, after which its log space is freed.',
      },
      {
        term: 'idempotent replay',
        def: 'the property that re-applying a committed transaction changes nothing — safe because every journaled operation is an absolute write, so a replay may run any number of times.',
      },
    ],
  },
]

// ==================== seat 74 — part-os74-c.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part C
// (builders for the three solution figures of the exercises + the LAST
// third of the blocks: the ordering cure and the flash honesty, the
// close, the quiz (key V-OS74: [4, 0, 1, 2, 3]) and the exercises.
// Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Solution figure — THE IDEMPOTENT-REPLAY WITNESS (pins-os7.txt §D: the
// replay is IDEMPOTENT — running it twice lands the same state; the
// applied list is (1, inode.size), (1, block 25), (2, free_map.clear),
// (2, block 26)).
function os74IdempotentReplaySvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const opRow = (x: number, y: number, txt: string): string =>
    `<text x="${x}" y="${y}" fill="#64748b" font-size="10.5" font-weight="600" ${halo}>${txt}</text>`
  const stateBox = (x: number): string =>
    `<rect x="${x}" y="160" width="256" height="68" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${x + 128}" y="180" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>size 4100 · block 25 = A</text>` +
    `<text x="${x + 128}" y="198" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>bit 26 cleared · block 26 = B</text>` +
    `<text x="${x + 128}" y="216" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="600" ${halo}>tx3 still ignored — C never promised</text>`
  return `<svg viewBox="0 0 660 380" role="img" aria-label="Idempotence: the journal replay run twice lands the same state. Pass one re-applies, in log order, (1) inode.size set to 4100, (1) block 25 set to data A, (2) free_map.clear of 26, (2) block 26 set to data B, leaving size 4100, block 25 equal to A, bit 26 cleared, block 26 equal to B, with tx3 still ignored. Pass two — after a second crash during recovery itself — re-applies the same four absolute writes over their own results: setting 4100 over a field already reading 4100 writes 4100; the state is indistinguishable. The law: a journal of absolute writes is safe to replay any number of times; a journal of deltas, size plus-equals 500, replayed twice on the 4100 file would print 5100 — 500 bytes of fiction." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">idempotence — the replay run twice lands the same state</text>
<rect x="24" y="44" width="288" height="246" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="168" y="64" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">pass 1 — after the first replay</text>
${opRow(40, 90, 're-apply (1) inode.size ← 4100')}
${opRow(40, 108, 're-apply (1) block 25 ← data A')}
${opRow(40, 126, 're-apply (2) free_map.clear(26)')}
${opRow(40, 144, 're-apply (2) block 26 ← data B')}
${stateBox(40)}
<text x="330" y="168" text-anchor="middle" fill="#059669" font-size="26" font-weight="700">=</text>
<text x="330" y="190" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">same state</text>
<rect x="348" y="44" width="288" height="246" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="492" y="64" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">pass 2 — crash again, replay again</text>
${opRow(364, 90, '(1) inode.size ← 4100 — already 4100')}
${opRow(364, 108, '(1) block 25 ← A — already A')}
${opRow(364, 126, '(2) clear bit 26 — already clear')}
${opRow(364, 144, '(2) block 26 ← B — already B')}
${stateBox(364)}
<rect x="24" y="310" width="612" height="54" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="330" y="332" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>the law: absolute writes — size ← 4100 twice is still 4100</text>
<text x="330" y="350" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>a delta journal (size += 500) replayed twice on the 4100 file prints 5100 — 500 bytes of fiction</text>
</svg>`
}

// Solution figure — THE METADATA JOURNAL VS THE FULL-DATA JOURNAL
// (pins-os7.txt §D: the metadata journal (ext4 default) journals only the
// metadata and orders the data writes; the full-data journal (the
// original ext3 mode) journals both at a throughput price).
function os74JournalModesSvg(): string {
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
  const box = (x: number, y: number, w: number, h: number, label: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const logBox = (x: number): string =>
    `<rect x="${x}" y="132" width="84" height="52" rx="6" fill="#7c3aed"/>` +
    `<text x="${x + 42}" y="154" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">the log</text>` +
    `<text x="${x + 42}" y="170" text-anchor="middle" fill="#ffffff" font-size="9.5">sequential</text>`
  return `<svg viewBox="0 0 660 396" role="img" aria-label="The two journal modes. The metadata journal, ext4’s default: the data bytes go straight to the platter, written once, ordered to flush before the metadata commit; only the bookkeeping rides the log, and is checkpointed to the real structures later — fast, at the price of a payload that may lag. The full-data journal, the original ext3 mode: both the data bytes and the metadata ride the log, and both are checkpointed to the real structures later — the strongest guarantee, a committed append’s bytes themselves durable, at the price of writing every payload byte twice: once into the log, once at checkpoint." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the two journal modes — what rides the log</text>
<rect x="24" y="44" width="300" height="300" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the metadata journal</text>
<text x="174" y="84" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">ext4’s default</text>
${box(40, 100, 120, 34, 'the data bytes', '#2563eb')}
${box(40, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(224)}
<polyline points="160,117 196,117 196,246" fill="none" stroke="#2563eb" stroke-width="1.6"/>${head(196, 252, 0, 1, '#2563eb')}
<text x="202" y="212" fill="#2563eb" font-size="9.5" font-weight="600" ${halo}>direct — written once</text>
<line x1="168" y1="206" x2="216" y2="190" stroke="#d97706" stroke-width="1.6"/>${head(224, 186, 1, -0.4, '#d97706')}
<text x="196" y="178" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="266" y1="188" x2="266" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(266, 250, 0, 1, '#d97706')}
<text x="272" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(64, 252, 216, 34, 'the real structures on the platter', '#059669')}
<text x="174" y="308" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>price: data written once — the fast default</text>
<text x="174" y="326" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>the payload flushes before the metadata commit</text>
<rect x="336" y="44" width="300" height="300" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the full-data journal</text>
<text x="486" y="84" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">the original ext3 mode</text>
${box(352, 100, 120, 34, 'the data bytes', '#2563eb')}
${box(352, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(536)}
<line x1="472" y1="117" x2="528" y2="146" stroke="#d97706" stroke-width="1.6"/>${head(536, 150, 1, -0.35, '#d97706')}
<text x="496" y="126" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="472" y1="197" x2="528" y2="180" stroke="#d97706" stroke-width="1.6"/>${head(536, 177, 1, 0.3, '#d97706')}
<text x="496" y="214" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="578" y1="188" x2="578" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(578, 250, 0, 1, '#d97706')}
<text x="584" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(376, 252, 216, 34, 'the real structures on the platter', '#059669')}
<text x="486" y="308" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>price: every payload byte written twice</text>
<text x="486" y="326" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>into the log first, then the true home at checkpoint</text>
<text x="330" y="380" text-anchor="middle" fill="#334155" font-size="11" ${halo}>both keep the books crash-consistent; they differ in whether the payload rides the log too</text>
</svg>`
}

// Solution figure — THE FSCK WALK VS THE JOURNAL REPLAY (pins-os7.txt §D:
// fsck walks the whole disk on boot — SLOW, minutes on big disks, run on
// EVERY crash; the journal cures the cure).
function os74TimeLedgerSvg(): string {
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
  const cells: string[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      cells.push(`<rect x="${60 + c * 30}" y="${82 + r * 24}" width="24" height="18" fill="none" stroke="#94a3b8" stroke-width="1"/>`)
    }
  }
  return `<svg viewBox="0 0 660 360" role="img" aria-label="The recovery time ledger. The fsck cure: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — a sweeping pass across the entire volume grid that takes minutes on big disks and hours on terabyte-scale volumes, and it pays on every crash, whatever the damage; its cost scales with the volume, and it audits the books, not the payloads, so content lies pass it. The journal cure: read the small reserved log, check the commit flags, re-apply at most the un-checkpointed committed operations — seconds of work; its cost scales with the crash’s unfinished work, not with the disk. The walk bills the volume; the replay bills only the crash." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the recovery ledger — the whole-volume walk vs the log replay</text>
<rect x="24" y="44" width="300" height="270" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the fsck cure — walk everything</text>
${cells.join('')}
<path d="M 62 91 H 258 V 109 H 62 V 127 H 258 V 145 H 62 V 163 H 250" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6,4"/>${head(258, 163, 1, 0, '#d97706')}
<text x="174" y="192" text-anchor="middle" fill="#64748b" font-size="10" font-weight="600" ${halo}>read every inode, every block, every map bit</text>
<text x="174" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>minutes on big disks — hours on terabytes</text>
<text x="174" y="236" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>charged on EVERY crash, however small the damage</text>
<text x="174" y="260" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>cost scales with the VOLUME</text>
<text x="174" y="284" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>and it audits the books — content lies pass it</text>
<rect x="336" y="44" width="300" height="270" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the journal cure — read the ledger</text>
<rect x="356" y="88" width="240" height="26" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="476" y="105" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700" ${halo}>the log — a small reserved area</text>
<line x1="406" y1="118" x2="406" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(406, 148, 0, 1, '#7c3aed')}
<line x1="476" y1="118" x2="476" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(476, 148, 0, 1, '#7c3aed')}
<line x1="546" y1="118" x2="546" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(546, 148, 0, 1, '#7c3aed')}
<rect x="356" y="152" width="240" height="30" rx="4" fill="none" stroke="#059669" stroke-width="1.4"/>
<text x="476" y="171" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>the real structures — the committed few</text>
<text x="486" y="212" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="600" ${halo}>scan the small log, re-apply the committed</text>
<text x="486" y="236" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>seconds, not minutes — sized by the crash</text>
<text x="486" y="260" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>cost scales with the UNFINISHED WORK</text>
<text x="486" y="284" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>the log is the only thing it must read</text>
<text x="330" y="340" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" ${halo}>the walk bills the volume; the replay bills only the crash — the asymmetry is why the journal won</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — last third: the ordering cure, the flash honesty, the close,
// the quiz and the exercises.
// =====================================================================

export const blocks74c: Block[] = [
  {
    kind: 'heading',
    text: 'The ordering cure and the flash honesty',
  },
  {
    kind: 'para',
    text: 'Before the journal takes its bow, two honest footnotes — what still helps when there is no journal, and the thing that quietly undermines every clever order. First, the ordering cure. Even without a journal, the order of the two writes is not neutral. Recall the two lies. The orphan — payload first, size stale — is paid for, invisible: it wastes space quietly. The garbage claim — size first, payload stale — serves falsehood to every reader, and no bookkeeping audit can even see it. So write the recorder last. The size field is the structure that makes new bytes visible. If the visibility update is the final write of the pair, then every crash leaves either a fully visible truth or a fully invisible orphan — never a visible lie. For the common append, the rule reads metadata-after-data: payload first, size last, and the crash’s damage is the recoverable kind.',
  },
  {
    kind: 'para',
    text: 'Notice exactly what ordering does not do: it does not make the pair atomic, and it does not shrink the window — it only chooses the failure mode. The chance of a crash between the two writes is unchanged; what changes is the damage. Ordering converts the intolerable lie into the tolerable waste — a real cure, and a weak one, which is precisely why the journal, which actually removes the visible break, had to be invented. And the banked extract records the counter-case honestly: some systems write space-allocating metadata synchronously, before the data. Why? In an indexed file the data blocks have no knowledge of one another, and losing the only map that binds them orphans the file beyond reconstruction. So order is an operation-by-operation judgement about which loss hurts less. The journal is a single rule that survives every ordering’s crash. That is the difference between a precaution and a protocol.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The flush barrier priced.',
    steps: [
      'Take the append one level down: the kernel issues the payload write and the metadata write to the device — and a modern device holds completed writes in its own volatile cache and reports success immediately. Written has not meant on the medium for a long time.',
      'So, on a hard disk the kernel could at least reason about the order of platter arrivals. On flash there is no such comfort: the SSD’s controller runs a flash translation layer, because NAND pages cannot be overwritten in place — logical blocks are remapped to fresh physical pages constantly, and wear levelling moves data around to spread the erase wear.',
      'Now, the consequence: the FTL reorders writes internally as a matter of course, so the kernel’s careful payload-before-size order is not the medium’s order at all. Two writes issued in sequence may reach the medium in either order, or only one of them may arrive, and nothing in the device’s normal operation tells the kernel which.',
      'Now, the one lever that still works: the flush command — the ATA/SCSI barrier, demanded from user code by the fsync system call — tells the device that everything before this point must reach the medium before anything after it. It is the only true barrier in the stack.',
      'Check the price honestly: the flush waits for the medium — the volatile cache must drain, the FTL must commit its mapping — so durability is paid in one round trip of latency at every barrier. That is the fsync honesty: the price is not negotiable; only how often you pay it is.',
      'Hence the finished recipe: the journal makes the multi-write append atomic in the face of crashes; the flush makes the device’s internal reordering irrelevant at the boundaries that matter. Journal for atomicity, barrier for honesty — together they close 7.3’s window.',
    ],
    answer:
      'The device’s volatile cache and the FTL’s wear-levelling remapping break kernel-level ordering; the flush command — fsync at the system-call level — is the only true barrier, draining everything before it to the medium. Durability is priced at one round trip per barrier, and only the frequency of paying is negotiable.',
  },
  {
    kind: 'para',
    text: 'One device-level footnote, banked from the extract: some NVM devices carry a battery or a supercapacitor precisely so that a power loss still leaves the device time to drain its internal buffers to the medium — hardware admitting that the volatile cache is the weak link. Even that precaution, the extract is honest enough to add, does not protect against corruption from a crash. The barrier and the journal remain the software’s answers, because the device that buffers your writes can still be interrupted mid-buffer.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Ordering is probability, the journal is promise, the flush is the barrier',
    text: 'Three tools, routinely confused. Ordering the writes lowers the damage of a crash without lowering its chance. The journal makes the outcome lawful regardless of chance. The flush is the only instruction the device must obey about its own internal reordering. In five-year-old words: ordering picks which accident is less bad, the journal makes the accident not matter, and the flush is the one command the toy box must obey. A durable file system needs all three, for three different reasons.',
  },
  {
    kind: 'heading',
    text: 'The close: durability, priced and paid',
  },
  {
    kind: 'para',
    text: 'Run the lesson’s ledger once more, end to end. The crash window: one append is two writes — payload and bookkeeping — and the disk sells no all-or-nothing pair, so the two orders crash into the orphan and the garbage claim respectively. The old cure: the boot-time whole-disk walk — honest, blind to content, minutes on big disks, and paid on every crash. The journal: write the intent, write the commit record, checkpoint later. On reboot, re-apply the committed and ignore the unsigned — our three-transaction ledger replaying to size 4100, A and B durable, C never promised, and the replay idempotent because the log stores absolute writes. The census: the metadata journal by default, the full-data journal for the strongest guarantee at twice the data writes. The footnotes: write the recorder last when there is no journal — and trust no device ordering, because the wear-levelling FTL reorders everything internally and the flush command is the only true barrier.',
  },
  {
    kind: 'para',
    text: 'Notice what has happened to 7.3’s window. Write-back may stay lazy, because laziness is no longer dangerous. The journal guarantees that whatever the crash interrupts, the visible state after the reboot is exactly the state of the last commit — no half-append ever shows, no orphan is ever visible, no garbage claim is ever served. The speed of write-back and the honesty of write-through, bought for the price of one sequential log write per transaction and one barrier at the boundary. That trade — what to journal, when to flush, how to order the payload against the books — is not an academic exercise. It is the daily craft of the Linux file system, and Chapter 8, The Linux Practice Pole, walks the real ext4 implementation across exactly this ground: the real journal area, the real commit blocks, the ordering a production kernel actually ships.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, this seat is a repeat mark with numerical answers. Given a journal and its commit flags, the walk is mechanical: re-apply the committed in log order, ignore the rest, and read the final state off the applied list — our ledger ends at size 4100 with A in block 25, the bit at 26 cleared, and B in block 26. The idempotence question — why the replay may run twice, and why the log stores absolute writes and never deltas — and the mode census, ext4’s ordered metadata default against ext3’s original full-data mode and its throughput price, round out the trio the examiners return to, term after term.',
  },
  {
    kind: 'formula',
    name: 'The recovery-cost asymmetry',
    latex: 'T_{\\text{fsck}} \\;\\propto\\; \\text{volume size} \\qquad\\qquad T_{\\text{journal replay}} \\;\\propto\\; \\text{the crash’s unfinished work}',
    note: 'The whole-volume walk bills the disk; the replay bills only the interruption — which is why the journal displaced fsck as the default cure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'Four questions return on GATE CSE and UGC NET lines: which of the two lies does each write-order leave; what survives a replay given the commit flags; why the log stores absolute writes (the idempotence law); and which journal mode journals what, at which price, under which name. The replay especially, with a small log and a numerical final size, is the repeat mark of the seat.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Lesson 7.1 taught that appending a record is not one write. Which census is the honest one — the structures an append touches, and what a crash between their writes can leave?',
        options: [
          'An append touches one structure only — the data block; the size and the free map are read, never written.',
          'An append touches the data block and the directory entry holding the file’s name; a crash between the writes leaves a name pointing at garbage.',
          'An append touches the inode’s size and the journal’s commit record; the data write itself is optional, because the log already holds the bytes.',
          'An append touches the free map and the directory entry; the data block is written much later, at checkpoint time.',
          'An append touches two camps — the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed); a crash between the writes leaves either an orphaned block, paid for and invisible, or a size claiming bytes that were never stored.',
        ],
        answer: 4,
        explain:
          'Option 4 is the crash-consistency witness. The payload write puts the bytes in the data block. The bookkeeping write updates the inode’s size (and clears the free-map bit for a freshly claimed block). A crash between the two leaves one of two lies — the orphan (data written, size stale) or the garbage claim (size updated, data stale). Option 0 forgets the bookkeeping: the size must grow and a claimed block must leave the free map, or the books stop matching the platter. Option 1 misplaces the metadata: appending never touches the directory — 7.1’s name-inode split means the directory holds only names, and it is the inode’s size field a crash can strand. Option 2 inverts the design: the journal is the cure for the window, not one of the structures inside it. And the data write is exactly what the bookkeeping must agree with — the log records writes; it does not replace them. Option 3 repeats the directory mistake and drops the payload entirely: the data block is the point of the operation, and nothing defers it to checkpoint except the journal’s own lazy copy of it — a second write, not a delayed first one.',
      },
      {
        q: 'A file system without a journal writes an append’s payload first and its metadata second. The crash lands squarely between the two writes. What does the volume hold when the machine reboots?',
        options: [
          'The payload is on the platter but the size was never updated — the block is orphaned: paid for, invisible, and if the free-map bit cleared, leaked space until someone walks the whole disk.',
          'The size is updated but the payload was never written — the file claims garbage, serving stale bytes at the new offsets.',
          'Neither write survives — the disk detects the interrupted pair and rolls both back to the pre-append state.',
          'Both writes complete — the device holds the pair in its write buffer and finishes them from battery power after the loss.',
          'The journal replays the pair — the log’s copy of the metadata makes the append whole again on boot.',
        ],
        answer: 0,
        explain:
          'Option 0 is the data-first order’s honest crash. The payload landed in the data block, but the size never moved, so no reader can be directed to the new bytes — the orphaned block, paid for and invisible. With the free-map bit cleared the space is outright leaked, and only a full-disk audit finds it. Option 1 describes the other order’s failure: metadata-before-data crashes into the garbage claim, while the question’s order writes the payload first, so the orphan is what remains. Option 2 invents a transactional disk: no device detects or rolls back interrupted pairs — bytes already received persist, which is precisely why the window is dangerous. Option 3 confuses the rare battery-backed device, which may drain its buffers on power loss, with a guarantee of paired completion — and even those devices, the banked extract notes, do not protect against crash corruption; a write buffer is not a promise about pairs. Option 4 summons a journal the scenario does not have — without a log there is nothing to replay, which is the whole reason this crash leaves a lie at all.',
      },
      {
        q: 'Our journal after the crash holds: tx1 (inode.size ← 4100; block 25 ← data A) with a commit record; tx2 (free_map.clear(26); block 26 ← data B) with a commit record; tx3 (inode.size ← 4600; block 30 ← data C) with no commit record. What does the reboot replay leave on the volume?',
        options: [
          'All three transactions re-applied — a replay applies everything found in the log, committed or not.',
          'tx1 and tx2 re-applied — size 4100, block 25 = A, bit 26 cleared, block 26 = B — and tx3 ignored: its two operations were never promised.',
          'Only tx1 re-applied — the replay stops at the last fully checkpointed transaction and treats everything after it as untrusted.',
          'tx3 actively undone — the replay deletes block 30’s contents and restores the old size before returning the volume to service.',
          'Nothing re-applied — the replay distrusts the log after a crash and defers instead to a full fsck walk.',
        ],
        answer: 1,
        explain:
          'Option 1 is the walk. The commit record is the promise, so the replay re-applies tx1’s two operations and tx2’s two operations, in log order — the applied list reads (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B — and tx3, unsigned, is skipped: block 30 is never written and the size stays 4100. Option 0 would publish half-appends: applying uncommitted work is exactly the lie journaling exists to prevent — an unsigned transaction was never promised to any caller. Option 2 misunderstands what the replay trusts: it is the log, not the checkpoint state, that carries the truth, and a committed transaction is re-applied whether or not its checkpoint had even begun — that is the redo in redo log. Option 3 overworks the ignore: the replay does not un-write tx3’s racing bytes — the visibility gate makes that unnecessary, because the size 4100 leaves any such bytes beyond the file’s reach, unreachable and harmless until overwritten. Option 4 inverts the history: the journal was built precisely so that recovery would stop being a whole-volume audit — the log is the one trusted record, and reading it is the recovery.',
      },
      {
        q: 'A machine crashes during the recovery replay itself, and after the second reboot the replay runs a second time. Why does the volume still land in the same state?',
        options: [
          'The replay remembers what it already applied in an on-disk bitmap, so the second run skips the finished operations.',
          'The second run finds the log empty — the first replay erases each transaction as it applies it, before any crash can interrupt.',
          'Every journaled operation is an absolute write (inode.size ← 4100), so re-applying it over its own result changes nothing — the redo is idempotent by construction.',
          'The replay compares each block’s current content with the intended value and skips the writes that already match, using a per-transaction checksum.',
          'Metadata writes are atomic at the device level on all modern disks, so repeated application of them cannot corrupt anything.',
        ],
        answer: 2,
        explain:
          'Option 2 is the idempotence law. Assignment repeated is assignment — writing 4100 over a field already reading 4100, or data A over a block already holding A, lands exactly where it was. So the second pass re-applies the same four operations to the same results, and so would the third. Note this is a requirement on the journal’s grammar, not a cleverness in the replayer. Option 0 invents persistent memory the design refuses to depend on — no bitmap is assumed to survive crashes; the power of the scheme is that it needs none. Option 1 is a half-truth told wrong: the log is truncated only after a transaction is fully checkpointed, and a crash mid-replay absolutely can leave committed entries to walk again — which is safe because of idempotence, not because the log was emptied first. Option 3 describes a content-diffing replayer no real implementation needs — the guarantee comes from the absolute form of the operations, not from comparisons made at replay time. Option 4 is false twice over: metadata writes are ordinary block writes with no special atomicity, and even single-block atomicity would not make repeated logical operations safe — only the absolute-value form does.',
      },
      {
        q: 'Which pairing of journal mode to its named home — and to the price it pays — is the honest one?',
        options: [
          'ext4’s default journals data and metadata together — the full-data mode — buying the strongest guarantee at half the throughput.',
          'The original ext3 mode journaled metadata only; ext4’s default extended the log to carry both camps.',
          'NTFS abandoned journaling and relies on an enhanced boot-time consistency walk instead.',
          'ext4’s default journals only the metadata and orders the data writes; the full-data mode was the original ext3 mode, and its price is that every payload byte is written twice — once into the log, once at checkpoint.',
          'The full-data journal is the faster of the two, because writing the sequential log is cheaper than writing the platter randomly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census. ext4’s default is the metadata journal — the bookkeeping rides the log while the payload writes to the platter under the ordering rule that it flushes before the metadata commit. The original ext3 mode was the full-data journal, and its honest price is the doubling: every payload byte is written once into the log and once at checkpoint. Option 0 swaps the homes — it is ext3 that began with full-data and ext4 that made ordered metadata the default. Option 1 inverts the lineage the same way: the original ext3 mode was the stronger one, and ext4’s default narrowed what rides the log to the bookkeeping. Option 2 misnames NTFS: it is a card-carrying journaling file system, part of the log-based lineage the census counts alongside ext3, ext4, Veritas and Solaris’s UFS. Option 4 tells a half-truth and then misreads it: sequential log writes are indeed cheap — that is the journal’s side benefit for metadata — but the full-data mode pays the payload twice regardless, once into that log and once to its true home, so its throughput is lower, not higher.',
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
            q: 'State the journaling discipline’s three steps in order, and say exactly when the system call is allowed to return success to the application.',
            solution: [
              'Take the discipline as a numbered walk: journal first, promise second, tidy third.',
              'So, step one — write the intent: compose the transaction, every write of the logical operation as absolute values, and record it in the log area. No real structure is touched yet.',
              'Now, step two — write the commit record: the signature that makes the transaction a promise. The moment this record is durable, the operation is guaranteed to survive any crash.',
              'Now, step three — checkpoint, later: apply the logged writes to the real structures in the background, then free the log space.',
              'Check the return: the system call may report success only after step two. The commit record is the promise the caller is being told about. The checkpoint is the kernel’s private business, done at its leisure.',
              'Hence the order is the whole law — journal-then-apply, promise-then-move — and the redo in between is idempotent, so a crash at any step is simply re-run.',
            ],
            answer:
              'Write the intent to the log, write the commit record — only now may the call return success — then checkpoint the real structures later and free the log space.',
          },
          {
            q: 'Walk both orders of the crash window for one append. Name the lie each order leaves. Then say which lie is the lesser one, and why.',
            solution: [
              'Take ledger.dat at 4100 bytes and record C, a 500-byte append (4600 − 4100) bound for block 30: the pair is the payload write block 30 ← data C and the bookkeeping write inode.size ← 4600.',
              'So, order A — payload first: the block holds C, the crash lands before the size write, and the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible; if the free-map bit cleared, the space is leaked until a whole-disk walk finds it.',
              'Now, order B — bookkeeping first: the size reads 4600, the crash kills the payload write, and block 30 still holds its old bytes; every read of bytes 4100..4599 returns stale content. Outcome (ii), the file claims garbage.',
              'Check the comparison: the orphan wastes space quietly; the garbage claim serves lies to readers with the books in perfect internal agreement — and a bookkeeping audit cannot even see it, because the size, the pointers and the free map all match.',
              'Hence the ordering cure: write the recorder last — metadata-after-data for the common append — converting the intolerable visible lie into the tolerable invisible waste.',
            ],
            answer:
              'Payload-first crashes into the orphan (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes); the orphan is lesser because wasted space is recoverable, while served lies are invisible even to an audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A fresh volume reboots after a crash. Its journal holds three transactions: tx1 (inode.size ← 2400; block 12 ← data P) — commit record present; tx2 (free_map.clear(14); block 14 ← data Q) — no commit record; tx3 (inode.size ← 2900; block 22 ← data R) — commit record present. What does the replay apply, in what order, and what is the file’s final size?',
            solution: [
              'Take the flags first, not the numbers: the commit record is the promise, and only promised work is re-applied.',
              'So, tx1 is signed — re-apply both operations: inode.size ← 2400, then block 12 ← data P.',
              'Now, tx2 has no commit record — ignore it entirely: bit 14 is never cleared and block 14 is never written; any racing bytes of Q sit unreferenced and unreachable.',
              'Now, tx3 is signed — re-apply both operations: inode.size ← 2900, then block 22 ← data R.',
              'Check the applied list in log order: (1) inode.size ← 2400; (1) block 12 ← P; (3) inode.size ← 2900; (3) block 22 ← R — the hole where tx2 sat is skipped, and the walk continues past it.',
              'Hence the final state: size 2900, P durable in block 12, R durable in block 22, block 14 untouched — Q was never promised, so Q never happened; if the writer still wants Q, it simply re-issues the append.',
            ],
            answer:
              'Applied in log order: (1) inode.size ← 2400, (1) block 12 ← P, (3) inode.size ← 2900, (3) block 22 ← R; tx2 ignored — final size 2900, block 14 never claimed, Q never promised.',
          },
          {
            q: 'Run our journal’s replay a second time — the machine crashed during recovery itself — and prove the state does not move. Then say what a journal of deltas would have printed instead, and why the law forbids deltas.',
            solution: [
              'Take the applied list of pass one: (1) inode.size ← 4100; (1) block 25 ← data A; (2) free_map.clear(26); (2) block 26 ← data B — with tx3 ignored and the size at 4100.',
              'So, run pass two over the same log: the commit flags have not changed, so the same four operations are re-applied in the same order.',
              'Now, watch each operation land on its own result: inode.size ← 4100 over a field already reading 4100 writes 4100; block 25 ← A over a block already holding A writes A; the bit at 26 is cleared though already clear; block 26 ← B writes B again.',
              'Check the outcome: the state after pass two is indistinguishable from the state after pass one — size 4100, A in block 25, bit 26 clear, B in block 26, C still never promised. That is idempotence.',
              'Now, the delta counter-example: had record C’s append been committed and journaled as a delta — size += 500 — one replay would land honestly at 4600. A second replay would print 5100 — a file claiming 500 bytes nobody stored.',
              'Hence the law: the journal records states as absolute writes, never deltas — re-application must be indistinguishable from application, or recovery itself becomes the corrupter.',
            ],
            answer:
              'Pass two re-applies the same absolute writes over their own results — size 4100, block 25 = A, bit 26 cleared, block 26 = B, identical to pass one; a delta journal (size += 500) would print 5100 on the second pass — the lie the absolute-write law forbids.',
            figures: [
              {
                caption:
                  'Idempotence: pass one re-applies (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B; pass two re-applies the same absolute writes over their own results — same state, both times.',
                svg: os74IdempotentReplaySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The journaling census, priced: compare the metadata journal and the full-data journal — what rides the log in each, what each guarantees about a committed append after a crash, what each pays, and which named file systems home each mode.',
            solution: [
              'Take the census as a two-row ledger: what is journaled, what is guaranteed, what it costs.',
              'So, the metadata journal — ext4’s default: only the bookkeeping rides the log (sizes, pointers, free-map bits); the payload writes straight to the platter, ordered so that it flushes before the metadata commit.',
              'Now, its guarantee: the structures can never disagree after a crash — a committed append’s books survive and no half-append is ever visible; the payload itself may lag, which is the flush’s business.',
              'Now, the full-data journal — the original ext3 mode: both camps ride the log, payload and bookkeeping alike; a committed append’s bytes themselves are guaranteed durable after the crash.',
              'Check the price: the metadata mode writes the payload once. The full-data mode writes every payload byte twice — once into the sequential log, once at checkpoint to its true home — the throughput price that moved the default.',
              'Hence the trade: buy exactly the guarantee the workload needs — bookkeeping consistency by default; payload durability at double the data writes when the workload truly demands it.',
            ],
            answer:
              'Metadata journal (ext4’s default): bookkeeping rides the log, data ordered ahead of the commit and written once — the books never lie. Full-data journal (the original ext3 mode): the payload rides the log too, guaranteed durable after a crash — at the price of writing every payload byte twice.',
            figures: [
              {
                caption:
                  'The two journal modes: the metadata journal sends the data straight to the platter (written once, ordered before the commit) while only the bookkeeping rides the log; the full-data journal sends both camps through the log — every payload byte written twice.',
                svg: os74JournalModesSvg(),
              },
            ],
          },
          {
            q: 'Price the recovery: a crash interrupts one 500-byte append on a volume of millions of blocks. Compare what fsck must read with what the journal replay must read, state how each cost scales, and say why the industry moved.',
            solution: [
              'Take the two recoveries side by side: the audit versus the ledger.',
              'So, fsck’s program: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — comparing claims, fixing orphans and lies. It must read everything because it knows nothing: the damage could be anywhere.',
              'Now, the journal replay’s program: read the log — a small, reserved, sequential area — check the commit flags, re-apply the un-checkpointed committed operations, ignore the unsigned ones. On our ledger: four absolute writes and one ignored transaction.',
              'Check the scaling honestly: the fsck walk bills the volume — minutes on big disks, and on terabyte-scale volumes the banked extract is blunt: hours of clock time — charged on every crash, whatever the damage. The replay bills only the crash’s unfinished work — seconds, proportional to the live log, never to the disk.',
              'Hence the verdict: recovery cost proportional to the damage beats recovery cost proportional to the empire. That is why the journal displaced the boot-time walk as the default cure, and fsck survives as the deep audit of last resort.',
            ],
            answer:
              'fsck reads the whole volume — minutes to hours, charged on every crash; the journal replay reads only its small log and re-applies at most the un-checkpointed committed work — seconds. The asymmetry — cost proportional to damage versus cost proportional to volume size — is why the journal won.',
            figures: [
              {
                caption:
                  'The recovery time ledger: fsck sweeps every inode, block and map bit of the whole volume (minutes on big disks, hours on terabytes, every crash), while the journal replay reads only the small log and re-applies the committed few — seconds.',
                svg: os74TimeLedgerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 7R — part-os7R-a.ts ====================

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
          `<text x="${cx}" y="${196 + i * 14}" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700" ${halo}>${ln}</text>`,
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
    let s = `<rect x="${x}" y="92" width="${w}" height="210" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
    titles.forEach((t, i) => {
      s += `<text x="${x + w / 2}" y="${112 + i * 14}" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>${t}</text>`
    })
    s += `<line x1="${x + 10}" y1="${126 + t2 * 8}" x2="${x + w - 10}" y2="${126 + t2 * 8}" stroke="#94a3b8" stroke-width="1"/>`
    lines.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + w / 2}" y="${152 + t2 * 8 + i * 17}" text-anchor="middle" fill="#1e293b" font-size="9.8" ${halo}>${ln}</text>`
    })
    s += `<line x1="${x + 10}" y1="${264 + t2 * 8}" x2="${x + w - 10}" y2="${264 + t2 * 8}" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + w / 2}" y="${284 + t2 * 8}" text-anchor="middle" fill="#7c3aed" font-size="10" font-weight="700" ${halo}>${stamp}</text>`
    return s
  }
  return `<svg viewBox="0 0 1460 368" role="img" aria-label="The unit map as one chain: chapter 6's backing-store promise enters at the left — the store 6.3 named and never opened; station 7.1 the inode census holds the name-inode split and the reach ladder 48 KB plus 4 MB plus 4 GB with the 5-MB file touching the double rung; station 7.2 the allocation census holds the three methods priced, the FAT echo, and the 16-block bitmap with 9 free blocks and the 5-block refusal; station 7.3 the write path holds the page cache, write-through versus write-back, and the queue at head 40 with requests 12, 78, 9, 90, 34, 58 priced FCFS 324, SSTF 112, SCAN 131, C-SCAN 84; station 7.4 the durability ledger holds the crash window, the replay with tx1 and tx2 applied and tx3 ignored, the three-step discipline and the flush barrier; chapter 8, the Linux Practice Pole, waits at the right. The bridges read: the store comes due, the pointers need targets, arranged now move it, write-back opens the window, the craft on real ground." ${font}>
  <text x="730" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the unit map — four stations, five bridges, one chain</text>
  <text x="730" y="44" text-anchor="middle" fill="#64748b" font-size="11">from chapter 6’s unopened backing store to chapter 8’s practice pole — every number is the engine-verified census</text>
  ${island(12, 138, '#e2e8f0', ['ch. 6 · the promise'], ['the backing store 6.3', 'named, never opened —', 'every page it fetched,', 'every page it wrote back', 'lives on THIS ground:', 'files, the durable unit', ''], 'the store comes due')}
  ${gapArrow(150, 214)}
  ${bridge(182, ['the store', 'comes due'])}
  ${island(214, 210, '#e2e8f0', ['7.1 · the inode census'], ['the name-inode split —', 'the NAME lives in the', 'directory, EVERYTHING', 'ELSE in the inode', 'the ladder: 48 KB + 4 MB', '+ 4 GB · the 5-MB file', 'touches the double rung'], 'the inode never knows its name')}
  ${gapArrow(424, 488)}
  ${bridge(456, ['the pointers', 'need targets'])}
  ${island(488, 210, '#e2e8f0', ['7.2 · the allocation census'], ['the three methods priced —', 'contiguous · linked · indexed', 'the FAT echo: the chain', 'pulled into one table', 'the bitmap: 16 blocks,', '9 free · runs 0-3, 7-8,', '11-13 · the refusal'], '9 free — and the 5-block refusal')}
  ${gapArrow(698, 762)}
  ${bridge(730, ['arranged —', 'now move it'])}
  ${island(762, 210, '#e2e8f0', ['7.3 · the write path'], ['the page cache — a write', 'lands dirty · write-through', 'pushes, write-back waits', 'the queue: head 40 ·', 'requests 12, 78, 9, 90,', '34, 58 → FCFS 324 · SSTF', '112 · SCAN 131 · C-SCAN 84'], 'SSD honesty: no arm, no seeks')}
  ${gapArrow(972, 1036)}
  ${bridge(1004, ['write-back', 'opens the', 'window'])}
  ${island(1036, 210, '#e2e8f0', ['7.4 · the durability ledger'], ['the crash window — data', 'and metadata disagree', 'the replay: tx1, tx2', 'applied · tx3 ignored', '· idempotent · the three-', 'step discipline · the', 'flush barrier'], 'the flush — the only barrier')}
  ${gapArrow(1246, 1310)}
  ${bridge(1278, ['the craft on', 'real ground'])}
  ${island(1310, 138, '#e2e8f0', ['ch. 8 · the Linux', 'Practice Pole'], ['the real ext4 craft', 'on this ground —', 'extents · the journal', 'in production · procfs,', 'sysctl — every choice', 'this unit priced, shipped', ''], 'walk it for real')}
  <text x="730" y="332" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">read left to right: the store comes due, the bytes are named and keyed, placed and priced, walked and scheduled, made durable — one unit, four flagships</text>
  <text x="730" y="352" text-anchor="middle" fill="#64748b" font-size="10.5">every number on every island is the engine-verified census — recite it cold, rebuild it from nothing</text>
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
    { y: 96, label: 'METADATA', sub: 'the facts, their keys', ink: '#1e293b', stroke: '#2563eb', fill: '#e2e8f0' },
    { y: 216, label: 'LAYOUT', sub: 'where the bytes live', ink: '#334155', stroke: '#059669', fill: '#e2e8f0' },
    { y: 336, label: 'DURABILITY', sub: 'what survives the crash', ink: '#1e293b', stroke: '#d97706', fill: '#e2e8f0' },
  ]
  let grid = ''
  rows.forEach((r) => {
    grid += `<text x="75" y="${r.y + 50}" text-anchor="middle" fill="${r.ink}" font-size="11" font-weight="700" ${halo}>${r.label}</text>`
    grid += `<text x="75" y="${r.y + 66}" text-anchor="middle" fill="#64748b" font-size="9.5" ${halo}>${r.sub}</text>`
    for (let c = 0; c < 3; c++) grid += link(c, r.y, r.stroke)
  })
  return `<svg viewBox="0 0 940 500" role="img" aria-label="The three bloodlines as a grid: four seat columns crossed by three rows. The METADATA row runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the metadata-as-pages fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. The LAYOUT row runs the pointer ladder 12 direct plus 3 indirect reaching 48 KB, 4 MB and 4 GB, the three methods priced plus the FAT echo and the bitmap with its 9-free refusal, the queue ordering the arm’s tour with totals 324, 112, 131 and 84, and the checkpoint landing the log’s order into the real structures. The DURABILITY row runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the journal’s replay with the flush as the only true barrier." ${font}>
  <text x="470" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the three bloodlines — three lines across four seats</text>
  <text x="470" y="44" text-anchor="middle" fill="#64748b" font-size="11">METADATA carries the facts and their keys · LAYOUT carries placement · DURABILITY carries survival</text>
  ${heads
    .map(
      (h, i) =>
        `<text x="${colCx[i]}" y="80" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>${h}</text>`,
    )
    .join('')}
  ${grid}
  ${chip(0, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the attribute census —', 'name · identifier · type ·', 'location · size · protection', 'owner · time/date; the inode', 'number is the metadata key'])}
  ${chip(1, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the directory: a table of', '(name, inode) pairs — the', 'linear list vs the hash', 'table, the dentry cache', 'above, hard links → the DAG'])}
  ${chip(2, 96, '#e2e8f0', '#2563eb', '#1e293b', ['metadata is pages too —', 'the size and the free map', 'ride the same cache and', 'queue (the crash pair,', 'named before 7.4)'])}
  ${chip(3, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the journal keeps the', 'pair honest: tx1, tx2', 'applied, tx3 ignored —', 'metadata restored', 'idempotently across crashes'])}
  ${chip(0, 216, '#e2e8f0', '#059669', '#334155', ['the pointer ladder —', '12 direct + 3 indirect,', 'reaching 48 KB + 4 MB', '+ 4 GB: the inode’s own', 'map of the file’s blocks'])}
  ${chip(1, 216, '#e2e8f0', '#059669', '#334155', ['the methods priced:', 'contiguous · linked ·', 'indexed + the FAT echo', '+ the bitmap: 9 free in', 'three runs — the refusal'])}
  ${chip(2, 216, '#e2e8f0', '#059669', '#334155', ['the queue orders the', 'arm’s tour of the layout', '— 324 / 112 / 131 / 84', 'on the pinned queue; the', 'cache decides what crosses'])}
  ${chip(3, 216, '#e2e8f0', '#059669', '#334155', ['the checkpoint lands the', 'log’s order into the real', 'structures — the disk’s', 'final layout, made', 'honest by the replay'])}
  ${chip(0, 336, '#e2e8f0', '#d97706', '#1e293b', ['the file IS the durable', 'unit — data outlives the', 'process that wrote it;', 'the census records what', 'must outlive'])}
  ${chip(1, 336, '#e2e8f0', '#d97706', '#1e293b', ['the link count guards', 'deletion — the data dies', 'only at count zero, with', 'no process holding the', 'file open'])}
  ${chip(2, 336, '#e2e8f0', '#d97706', '#1e293b', ['write-through pays now,', 'write-back pays later —', 'between return and flush', 'yawns the crash window', '7.4 must answer'])}
  ${chip(3, 336, '#e2e8f0', '#d97706', '#1e293b', ['fsck’s whole-disk minutes', 'cured by the journal’s', 'one-pass replay; the FTL', 'reorders internally —', 'the flush, only the flush'])}
  <text x="470" y="472" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>trace any one line across the four columns — every fact files on exactly one bloodline</text>
  <text x="470" y="490" text-anchor="middle" fill="#64748b" font-size="10.5">the numbers on every chip are the census you must recite cold</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'os-durability-journaling-recovery',
  number: '7.4',
  title: 'The Durability Ledger: Journaling and Recovery',
  concepts: ['the crash-consistency witness: the two-structure write and the window between', 'the two corruptions: the orphaned block, the garbage claim', 'the fsck honesty: walk the disk on every boot, slow', 'the write-ahead journal: the intent, the commit, the checkpoint', 'the replay: tx1 and tx2 re-applied, tx3 ignored, idempotent', 'the journal modes: metadata-only against full-data', 'the flush honesty: the FTL reorders, fsync is the barrier'],
  objectives: ['walk the crash window on an append naming both structures', 'explain both corruption outcomes from the two write orders', 'replay a journal with commit flags and say what survives', 'explain why the replay is idempotent', 'price the metadata journal against the full-data journal', 'explain why fsync is the only true barrier on flash'],
  prerequisites: ['os-write-path-disk-scheduling', 'os-virtual-memory-replacement-census'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c],
}

