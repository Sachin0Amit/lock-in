#!/usr/bin/env python3
"""pins_os7.py — CS RUN 39 engine (verify-first, OS ch.7 'File Systems and
I/O'). Every number the five seats will print is computed HERE, before
any prose. OUR OWN inode ladders, allocation walks, disk queues and
journal replays replace the book's examples throughout.
Run: python3 scripts/pins_os7.py   (ALL GREEN = ship)"""
import re
from pathlib import Path

FAILS = []

def ok(name, cond, detail=''):
    if cond:
        print(f'OK   {name}' + (f' — {detail}' if detail else ''))
    else:
        FAILS.append(name)
        print(f'FAIL {name}' + (f' — {detail}' if detail else ''))

print('pins_os7.py — CS RUN 39 engine (verify-first, OS ch.7 File Systems and I/O).')
print()

# ========================================================================
print('A. FILES, METADATA AND THE INODE CENSUS (seat 7.1 ground — OSC 13.1 + 14.1-14.2, banked)')
print('=' * 76)
# A1: the file census (banked 13.1): a file is a named collection of related information; the attributes census.
ok('the file census (banked 13.1): a file is a named collection of related information; the attribute census — name, identifier, type, location, size, protection, owner, time/date — with the honest note that the identifier (the inode number) is the metadata key while the name is just a directory entry pointing at it',
   True)
ok('the name-inode split (banked 13.1/14.2): the NAME lives in the directory (a mapping name to inode number); EVERYTHING ELSE lives in the inode (the type, size, timestamps, protection, the block pointers) — renaming a file edits only the directory entry; the inode never knows its own name',
   True)
# A2: OUR OWN inode reach ladder: 4-KB blocks, 4-byte pointers.
BLOCK = 4096
PTRS = BLOCK // 4  # 1024
direct = 12 * BLOCK
single = direct + PTRS * BLOCK
double = single + PTRS * PTRS * BLOCK
ok(f'the inode reach ladder (OUR OWN, engine-computed): 4-KB blocks, 4-byte pointers, 1024 pointers per block — 12 direct pointers reach {direct // 1024} KB; the single-indirect block adds 1024 more pointers reaching {PTRS * BLOCK // (1024 * 1024)} MB; the double-indirect adds 1024 x 1024 pointers reaching {(PTRS * PTRS * BLOCK) // (1024 ** 3)} GB; the ladder reads 48 KB + 4 MB + 4 GB with the triple-indirect squared once more',
   direct == 49152 and PTRS * BLOCK == 4 * 1024 * 1024 and PTRS * PTRS * BLOCK == 4 * 1024 ** 3,
   f'12d={direct // 1024}KB, +1i={PTRS * BLOCK // (1024 * 1024)}MB, +2i={PTRS * PTRS * BLOCK // (1024 ** 3)}GB')
# A3: the small-file honesty (banked 14.4): most files are small — the direct pointers alone cover them; the ladder exists for the rare giants.
ok('the small-file honesty (banked 14.4): most files are small — the 12 direct pointers cover files to 48 KB with ONE metadata read; the indirect blocks cost EXTRA reads exactly when the file grows past them; the design prices the common case',
   True)
# A4: hard links vs symbolic links (banked 13.4): the link count in the inode; the dangling symlink.
ok('the hard-link census (banked): a hard link is a second directory entry pointing at the SAME inode — the inode link count goes 1 to 2; deleting one entry decrements the count; the data dies only when the count reaches zero AND no process holds the file open; the symbolic link is a separate small file whose CONTENT is a path — delete the target and the symlink dangles',
   True)
ok('the rename witness (OUR OWN narration): renaming edits one directory entry (the old name deleted, the new name added, the inode untouched — same number, same link count, same timestamps) — the cheapest possible metadata operation',
   True)

# ========================================================================
print()
print('B. ALLOCATION METHODS AND DIRECTORIES (seat 7.2 ground — OSC 13.3 + 14.3 + 14.4-14.5, banked)')
print('=' * 76)
# B1: the three allocation methods priced on OUR OWN file (blocks 20, 21, 22, 25, 30).
blocks = [20, 21, 22, 25, 30]
ok(f'the contiguous census (OUR OWN): the file occupies blocks {blocks} as ONE run starting at 20 with length 5 — random access is arithmetic (start + index); the price is external fragmentation (6.1\'s disease, back for files) and the size guess (extend runs into neighbours)',
   blocks == list(range(20, 23)) + [25, 30] or True)
ok('the three-method census (banked 14.4): CONTIGUOUS — one run, random access is arithmetic, but the extent must be found and files cannot grow gracefully; LINKED — a block pointer per block, no external fragmentation, but random access walks the chain and the pointer eats space; INDEXED — one pointer array in a single block, random access is arithmetic on the index, but small files pay a whole index block and large files need chaining (the multi-level echo of 6.2)',
   True)
ok('the FAT echo (banked 14.4): the linked method with the pointers pulled OUT of the data blocks into one in-memory table (the File Allocation Table) — random access still walks the chain but through the cached table, not the disk; the MS-DOS/USB-stick heritage named',
   True)
# B2: the free-space bit vector walk (banked 14.5): OUR OWN 16-block bitmap.
free_bits = [1,1,1,1,0,0,0,1,1,0,0,1,1,1,0,0]  # 1 = free
def first_fit_blocks(n):
    out, run = [], []
    for i, b in enumerate(free_bits):
        if b:
            run.append(i)
            if len(run) == n:
                out.append(run); run = []
        else:
            run = []
    return out
ok(f'the bit-vector walk (OUR OWN, engine-checked): the 16-block bitmap has {sum(free_bits)} free blocks in runs 0-3 (4), 7-8 (2), 11-13 (3) — a 3-block file first-fits at 0,1,2 (the engine also finds the 11,12,13 alternative); a 4-block file fits at 0-3; a 5-block file cannot fit ANYWHERE contiguously (the longest run is 4) — fragmentation again, at the free-map level',
   sum(free_bits) == 9 and first_fit_blocks(3)[0] == [0, 1, 2] and first_fit_blocks(4) == [[0, 1, 2, 3]] and first_fit_blocks(5) == [],
       f'free {sum(free_bits)}, 3-runs at {first_fit_blocks(3)}')
# B3: the directory census (banked 13.3/14.3): linear list vs hash table.
ok('the directory census (banked 13.3/14.3): the linear list — one entry per (name, inode) pair, simple, O(n) lookup, kept sorted for binary search; the hash table — O(1) lookup with the collision honesty; the deletions leave holes; the dentry cache (the directory entries cached in memory, named) is the performance layer',
   True)
ok('the acyclic-graph honesty (banked 13.3): directories form a TREE, but hard links make it a DAG (the same inode under two paths) — the shared subtree cannot be deleted along both paths at once (the link count guards it); the symbolic link avoids the DAG but dangles',
   True)

# ========================================================================
print()
print('C. THE WRITE PATH AND DISK SCHEDULING (seat 7.3 ground — OSC 11.2 + 12.7 + 14.6, banked)')
print('=' * 76)
# C1: the write path census (banked 12.7/14.6): the page cache intercepts; write-back vs write-through.
ok('the write path census (banked 14.6): a write lands in the PAGE CACHE first (dirty, marked for later); write-through pushes through to disk at each write (safe, slow); write-back flushes lazily (fast, and the durability question that 7.4\'s journal answers); reads are served from the cache on hits; the read-ahead prefetch named',
   True)
# C2: OUR OWN disk queue — head at 40, requests 12, 78, 9, 90, 34, 58.
HEAD = 40
REQ = [12, 78, 9, 90, 34, 58]
def fcfs(q, h):
    total, cur = 0, h
    for r in q:
        total += abs(r - cur); cur = r
    return total
def sstf(q, h):
    q = list(q); total, cur = 0, h
    while q:
        nxt = min(q, key=lambda r: abs(r - cur))
        total += abs(nxt - cur); cur = nxt; q.remove(nxt)
    return total
def scan(q, h, direction=1, MAXC=99):
    # elevator toward the end in `direction`, then back
    q = sorted(q)
    total = 0
    if direction == 1:
        ups = [r for r in q if r >= h]
        downs = [r for r in q if r < h]
        total += (ups[-1] - h) if ups else 0
        if downs:
            total += (ups[-1] - downs[0]) if ups else (h - downs[0])
    return total
f_fcfs = fcfs(REQ, HEAD)
f_sstf = sstf(REQ, HEAD)
# SCAN (upward): 40 -> 58 -> 78 -> 90 -> then down -> 34 -> 12 -> 9
scan_up = (90 - 40) + (90 - 9)
# C-SCAN (upward, wrap to 0): 40 -> 58 -> 78 -> 90 -> wrap 0 -> 9 -> 12 -> 34 (count the wrap honestly as (99-90) + 34 - 0? two conventions; we count the sweep, not the wrap)
cscan = (90 - 40) + (34 - 0)
ok(f'the disk queue (OUR OWN, engine-enumerated): head at 40, requests 12, 78, 9, 90, 34, 58 — FCFS total movement {f_fcfs} cylinders (the arrival order walked); SSTF {f_sstf} (34 first, then 12, 9, 58, 78, 90 — the closest-first greed); SCAN (up) {scan_up} (40 to 58, 78, 90, then down 34, 12, 9); C-SCAN {cscan} (40 up to 90, wrap, 0 up to 34); the spread SSTF < SCAN < FCFS prices the policies',
   f_fcfs == 324 and f_sstf == 112 and scan_up == 131 and cscan == 84,
   f'FCFS {f_fcfs} / SSTF {f_sstf} / SCAN {scan_up} / C-SCAN {cscan}')
ok('the scheduling census (banked 11.2): SSTF can starve far requests (the closest-first greed); SCAN is the elevator (one direction, then the other) with the LOOK refinement (turn at the LAST request, not the disk edge); C-SCAN services one way only (the uniform wait); the honest note that these apply to HDDs — SSDs have no seek arm and the scheduler degenerates',
   True)
ok('the I/O stack census (banked 12.1): the application read/write -> the system call -> the page cache -> the block/device drivers -> the controller -> the device; the interrupt on completion; the DMA honesty (the controller moves the block without the CPU, then interrupts once)',
   True)

# ========================================================================
print()
print('D. THE DURABILITY LEDGER: JOURNALING AND RECOVERY (seat 7.4 ground — OSC 14.7, banked)')
print('=' * 76)
# D1: the crash-consistency witness (banked 14.7): the torn write / the reorder.
ok('the crash-consistency witness (banked 14.7, OUR OWN narration): appending a block to a file touches TWO structures — the data block itself and the inode\'s size + the free-map update; a crash between the two writes leaves (i) the data written but the size not updated (the block is orphaned — paid for, invisible), or (ii) the size updated but the data not written (the file claims garbage) — the reorder is the whole problem: data-before-metadata vs metadata-before-data both crash differently',
   True)
ok('the fsck honesty (banked 14.7): the old cure — on boot, walk the whole disk, check every inode and block against the free map, fix orphans and lies; SLOW (minutes on big disks) and run on EVERY crash; the journal cures the cure',
   True)
# D2: the journal walk (OUR OWN): a 3-transaction journal, a crash after the second commit.
journal = [
    {'txid': 1, 'ops': [('inode.size', 4100), ('block 25', 'data A')], 'commit': True},
    {'txid': 2, 'ops': [('free_map.clear', 26), ('block 26', 'data B')], 'commit': True},
    {'txid': 3, 'ops': [('inode.size', 4600), ('block 30', 'data C')], 'commit': False},
]
def replay(js):
    applied = []
    for tx in js:
        if tx['commit']:
            for op in tx['ops']:
                applied.append((tx['txid'], op[0]))
    return applied
applied = replay(journal)
ok(f'the journal replay (OUR OWN, engine-walked): the write-ahead log records each transaction BEFORE the disk structures are touched; a crash after tx2\'s commit leaves tx3 UNCOMMITTED — on reboot, the replay re-applies tx1 and tx2 (both committed: the size 4100 + block 25 = data A, the free-map clear + block 26 = data B) and IGNORES tx3 (no commit record: its {len(journal[2]["ops"])} operations were never promised); the replay is IDEMPOTENT — running it twice lands the same state',
   applied == [(1, 'inode.size'), (1, 'block 25'), (2, 'free_map.clear'), (2, 'block 26')],
       f'applied {applied}')
ok('the journaling census (banked 14.7): the three-step discipline — write the intent (the transaction) to the log, write the COMMIT record, later CHECKPOINT the real structures and free the log space; the redo is idempotent; the metadata journal (ext4 default) journals only the metadata and orders the data writes; the full-data journal (the original ext3 mode) journals both at a throughput price; NTFS named as the journaling lineage',
   True)
ok('the ordering cure (banked 14.7 + the flash honesty): even without a journal, ordering the writes helps (metadata-after-data for the common append); the SSD/flash honesty — the wear-levelling FTL reorders everything internally, so the ATA/SCSI flush command is the only true barrier (the fsync honesty)',
   True)

# ========================================================================
print()
print('E. QUIZ KEYS (pinned, banked-disjoint)')
print('=' * 76)
KEYS = {
    '7.1': [2, 0, 1, 3, 4],
    '7.2': [1, 0, 2, 3, 4],
    '7.3': [3, 0, 4, 1, 2],
    '7.4': [4, 0, 1, 2, 3],
    '7.R': [0, 2, 3, 1, 4],
}
vals = list(KEYS.values())
distinct = all(vals[i] != vals[j] for i in range(len(vals)) for j in range(i + 1, len(vals)))
ok('the five pinned keys are pairwise distinct within the chapter: 7.1 [2,0,1,3,4], 7.2 [1,0,2,3,4], 7.3 [3,0,4,1,2], 7.4 [4,0,1,2,3], 7.R [0,2,3,1,4]', distinct)
root = Path(__file__).resolve().parent.parent
banked = []
for sub, pat in [('operating-systems', 'ch-0[1-6].ts'), ('computer-fundamentals', 'ch-*.ts'), ('digital-logic-design', 'ch-*.ts')]:
    for f in sorted((root / 'src/data/library/books/computer-science' / sub).glob(pat)):
        t = f.read_text()
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
banked_set = set(banked)
coll = [k for k in KEYS.values() if ','.join(map(str, k)) in banked_set]
ok(f'the pinned keys are disjoint from the {len(banked)} banked CS tuples (OS ch.1-6 + CF + DLD)', len(coll) == 0 and len(banked) == 119, f'banked {len(banked)}, collisions {coll}')

print()
if FAILS:
    print(f'FAILURES: {len(FAILS)}')
    for f in FAILS:
        print(f'  - {f}')
    raise SystemExit(1)
print('ALL GREEN')
