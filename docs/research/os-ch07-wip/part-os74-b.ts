import type { Block } from '../../../src/data/library/types'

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
    text: 'Read the log’s state at the moment the power died. The crash lands after tx2’s commit record — the morning’s first two transactions are fully logged and signed — but before tx3’s: tx3’s two operations have been written into the log area, yet the signature never came. The real structures are meanwhile anywhere at all: some of tx1’s and tx2’s writes may already have been applied to their true homes (the log’s whole purpose is to permit that lazily — apply now or apply later, the log guarantees both), and a racing byte of tx3 may even have landed too. The log is the only structure whose contents we trust to be complete, because it is written first and written sequentially — and that is the entire bet.',
  },
  {
    kind: 'para',
    text: 'Now the reboot. The replay’s rule is one sentence long, and it is the sentence to carry into any examination: every transaction that carries a commit record is re-applied, operation by operation, in log order; every transaction without one is ignored, because its operations were never promised. Walk it on our ledger. tx1 is committed, so re-apply inode.size ← 4100, then block 25 ← data A. tx2 is committed, so re-apply free_map.clear(26), then block 26 ← data B. tx3 has no commit record, so the replay never touches its operations — block 30 is not written by the replay, and the size is never taken to 4600 by tx3’s hand. The applied list, in order, is exactly: (1) inode.size ← 4100; (1) block 25 ← A; (2) free_map.clear(26); (2) block 26 ← B. Four absolute writes, one ignored transaction.',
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
    text: 'One honesty about the ignore rule, because it looks too easy. Under the discipline, the real structures are touched only after the commit record is durable, so an uncommitted transaction’s writes were at most racing the crash — and the replay still refuses them. Nor does the replay need to un-write anything: the gate is visibility. tx3’s size update never happened, so the file ends at 4100 and block 30’s racing bytes — if any — sit beyond the size, reachable by no pointer, servable to no reader: harmless, invisible, waiting to be overwritten by whatever append claims that block next. Nothing committed points at un-promised bytes, so skipping beats undoing. A fuller transactional journal can also actively undo a racing transaction’s partial writes; the visibility gate makes the undo unnecessary in a size-gated ledger like ours, and it is the simpler machine to build.',
  },
  {
    kind: 'para',
    text: 'And now the property that makes the whole design lawful under repeated crashes: the replay is idempotent — run it twice, land the same state. Pass one re-applies the four operations and ends at size 4100, A in block 25, bit 26 cleared, B in block 26, C ignored. Suppose the machine crashes during recovery itself, and after the second reboot the replay runs again: it re-applies the same four operations over their own results. inode.size ← 4100 written over a field already reading 4100 writes 4100. block 25 ← A written over a block already holding A writes A. The bit at 26 is cleared though it is already clear. Absolute assignment repeated is assignment — the second pass is indistinguishable from the first, and so would be the third and the tenth. This is not an implementation trick; it is a requirement imposed on the journal’s contents, and it dictates the log’s grammar.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The idempotence law',
    text: 'A redo replay is safe to repeat exactly when every journaled operation is an absolute write (target ← value). Therefore the journal records states, never deltas. Suppose record C’s append had been journaled as a delta — size += 500 — and committed: one replay lands honestly at 4600, and a second replay, after a crash during recovery itself, prints 5100 — a file claiming 500 bytes nobody stored. Re-application must be indistinguishable from application, or recovery becomes the corrupter.',
  },
  {
    kind: 'para',
    text: 'Two mechanical facts complete the machine. First, the log is a circular buffer: it fills sequentially, and when it reaches the end of its reserved area it wraps to the beginning and overwrites the oldest entries — never an entry that has not yet been checkpointed, which the discipline forbids and the checkpoint rate respects. Second, the checkpoint is lazy by design: the logged writes are applied to the real structures in the background, at the kernel’s leisure, because the log already guarantees them; once a transaction is fully checkpointed, its log space is free. And the side benefit is the one the banked extract highlights for the HDD world: metadata changes become one sequential stream into the log instead of scattered random writes across the volume — and sequential I/O is the cheapest I/O there is. The journal did not just buy crash consistency; metadata-heavy work such as creating and deleting files got faster at the same time.',
  },
  {
    kind: 'heading',
    text: 'The journaling census: the three-step discipline',
  },
  {
    kind: 'para',
    text: 'Step back and state the whole discipline as a census — three steps, in order, every time. First, write the intent: the file system composes the transaction — every write the logical operation will make, as absolute values — and records it in the log area; nothing has touched the real structures yet. Second, write the commit record: the signature that says this transaction is complete and promised; once the commit record is durable, the operation is guaranteed to survive any crash, and only now may the system call return success to the waiting application. Third, later — much later, at leisure — checkpoint: apply the logged writes to the real structures, and free the log space. The redo in between is idempotent, so any of these steps may be interrupted by a crash and simply re-run. Write intent, commit, checkpoint: journal-then-apply, promise-then-move, in that order, always.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The journaling discipline (the three steps)',
    text: 'One — journal the transaction: every write of one logical operation, as absolute values, before any structure is touched. Two — write the commit record: the promise; only now may the caller be told success. Three — checkpoint: apply the logged writes to the real structures later, then free the log space. The redo is idempotent, so any step may crash and be re-run.',
  },
  {
    kind: 'para',
    text: 'Run record A’s append through the three steps once, so the census lands on our own numbers. The append arrives; the file system composes tx1 — inode.size ← 4100, block 25 ← data A — and writes both operations to the log area (step one: nothing real has been touched). The commit record is written and becomes durable (step two: tx1 is now a promise, and the write() that caused the append may return success). The morning goes on. Some seconds later, in the background, the checkpoint applies the two logged writes to the real inode and the real block 25, and tx1’s log space becomes free again (step three: tidy). Had the crash landed between steps one and two, tx1 would have been ignored like tx3 was; between two and three, the replay would have finished the checkpoint for it. The promise is made at step two — never earlier, never later.',
  },
  {
    kind: 'para',
    text: 'The census’s second question: what rides the log? Two honest modes exist, and Linux has shipped both. The metadata journal — ext4’s default — journals only the bookkeeping: the sizes, pointers and free-map bits go through the log, while the data bytes stream to the platter under an ordering rule — the payload flushes before the metadata commit, so the crash can never leave the books ahead of the bytes. The full-data journal — the original ext3 mode — journals both camps: payload and bookkeeping alike are written to the log first and checkpointed to their true homes later. The first mode is the fast one: the data is written once. The second is the strong one: a committed append’s bytes themselves are guaranteed — not just its books — but every byte of payload is written twice, once into the log and once at checkpoint, and the throughput price is exactly that doubling.',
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
    text: 'The trade deserves one honest paragraph, because the stronger mode is not simply the better mode. The full-data journal’s guarantee is genuinely stronger: after a crash, a committed record’s content is provably on the platter, not merely its bookkeeping. But the price is a tax on every write the system does — the payload crosses the disk twice — and the throughput price is the honest reason the default moved from the original ext3 mode to ordered metadata journaling in ext4: the consistency the census actually needs, meaning books that never lie, is bought without doubling the data path, and the payload’s own durability is delegated one level down, to the flush. Engineering is the art of buying exactly the guarantee the workload needs — no more, no less.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Journaling is not backup',
    text: 'The journal answers one question — do the structures survive a crash consistently? It says nothing about the disk itself dying, a file being deleted by mistake, or the building burning down. Crash consistency and backup are different products with different failure models; a journaled volume still needs the second one.',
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
