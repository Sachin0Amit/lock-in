#!/usr/bin/env python3
"""assemble_cs39.py — CS RUN 39 chapter assembler for OS ch.7
'File Systems and I/O', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 7.1,
7.2, 7.3, 7.4, 7.R authored by the swarm — 15 part files; the engine
pins ALL GREEN 23/23 BEFORE any prose: OUR OWN inode reach ladder
(48 KB + 4 MB + 4 GB), the bitmap walk (16 blocks, 9 free, the 5-block
refusal), the disk queue (head 40: FCFS 324 / SSTF 112 / SCAN 131 /
C-SCAN 84) and the three-transaction journal replay (tx3 uncommitted,
ignored, idempotent)). Concatenates the 15 staged part
files into src/data/library/books/computer-science/operating-systems/
ch-07.ts with lesson exports + the chapter7 export (status 'complete',
lessons 6.1..6.R, plannedLessons []). book.ts: wires the chapter6
import + entry and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch07-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['71', '72', '73', '74', '7R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 7 "File Systems and I/O"
 * (whole-chapter 5-of-5: CS RUN 39, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 23/23 before any prose — OUR OWN inode reach ladder
 * (4-KB blocks, 4-byte pointers: 12 direct reach 48 KB, the
 * single-indirect adds 4 MB, the double-indirect adds 4 GB), the
 * bitmap walk (16 blocks, 9 free in runs 0-3, 7-8, 11-13; the
 * 5-block refusal), the disk queue (head at 40, requests 12, 78, 9,
 * 90, 34, 58: FCFS 324 / SSTF 112 / SCAN 131 / C-SCAN 84), and the
 * three-transaction journal replay (tx1 and tx2 committed and
 * re-applied, tx3 uncommitted and ignored — the idempotent redo)).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch11-14 (Silberschatz OSC 10e
 * ch.11 Mass-Storage + ch.12 I/O Systems + ch.13 File-System
 * Interface + ch.14 File-System Implementation, the banked extract
 * osc-ch11-14-ref.txt — pp.571-729) and cs-os-hlw3e-ch1-5-6 (the
 * banked How Linux Works extracts — the real ext4 craft).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os7.py and closed per-lesson by the Z
 * census (verify-cs-os-ch07.ts).
 */
'''

LESSON_META = {
    '71': ("lesson71", 'os-files-metadata-inode-census', '7.1',
           'Files, Metadata and the Inode Census',
           ['the file census: name, identifier, type, location, size, protection, owner, times', 'the open-file table: the descriptor, the offset pointer, the share count', 'the name-inode split: the name in the directory, everything else in the inode', 'the rename witness: one directory edit, the inode untouched', 'the inode reach ladder: 12 direct reach 48 KB, single-indirect adds 4 MB, double-indirect adds 4 GB', 'the small-file honesty: the direct pointers cover most files with one metadata read', 'hard links and symbolic links: the link count, the dangling symlink'],
           ['recite the file-attribute census and the open-file table fields', 'explain the name-inode split and why the rename is the cheapest metadata operation', 'compute the reach of each ladder level for a given block size and pointer size', 'decide which ladder levels a given file size touches', 'walk the hard-link census and the unlink order of operations', 'distinguish hard links from symbolic links by what breaks when the target dies'],
           ['os-unit-6-completion-review', 'os-paging-translation-walked'],
           ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6']),
    '72': ("lesson72", 'os-allocation-methods-directories', '7.2',
           'Allocation Methods and Directories',
           ['the three methods priced: contiguous, linked, indexed', 'the FAT echo: the chain pulled into one table', 'the free-space bit vector: the 16-block walk, the 9 free runs', 'the first-fit refusal: a 5-block file against the longest run of 4', 'the directory census: the linear list and the hash table', 'the dentry cache and the DAG honesty'],
           ['price each allocation method on random access, growth and fragmentation', 'explain the FAT improvement over the linked method', 'walk a bitmap placement for a given file size', 'exhibit the first-fit refusal on a fragmenting map', 'compare the linear and hashed directory implementations', 'explain why hard links make the directory tree a DAG'],
           ['os-files-metadata-inode-census', 'os-contiguous-allocation-disease'],
           ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6']),
    '73': ("lesson73", 'os-write-path-disk-scheduling', '7.3',
           'The Write Path and Disk Scheduling',
           ['the I/O stack: system call to page cache to driver to controller to device', 'the DMA honesty: the controller moves the block, the CPU waits once', 'the write path: write-through safe and slow, write-back fast and lazy', 'the four schedulers: FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 on our queue', 'the starvation honesty: SSTF and the far request', 'the SSD honesty: no seek arm, the scheduler degenerates'],
           ['walk a read or write down the I/O stack naming each layer', 'explain what DMA saves and what the interrupt still does', 'price write-through against write-back honestly', 'compute total head movement for each scheduler on a fresh queue', 'explain the LOOK refinement and the C-SCAN uniformity', 'say which schedulers starve and why'],
           ['os-allocation-methods-directories', 'os-paging-translation-walked'],
           ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6']),
    '74': ("lesson74", 'os-durability-journaling-recovery', '7.4',
           'The Durability Ledger: Journaling and Recovery',
           ['the crash-consistency witness: the two-structure write and the window between', 'the two corruptions: the orphaned block, the garbage claim', 'the fsck honesty: walk the disk on every boot, slow', 'the write-ahead journal: the intent, the commit, the checkpoint', 'the replay: tx1 and tx2 re-applied, tx3 ignored, idempotent', 'the journal modes: metadata-only against full-data', 'the flush honesty: the FTL reorders, fsync is the barrier'],
           ['walk the crash window on an append naming both structures', 'explain both corruption outcomes from the two write orders', 'replay a journal with commit flags and say what survives', 'explain why the replay is idempotent', 'price the metadata journal against the full-data journal', 'explain why fsync is the only true barrier on flash'],
           ['os-write-path-disk-scheduling', 'os-virtual-memory-replacement-census'],
           ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6']),
    '7R': ("lesson7R", 'os-unit-7-completion-review', '7.R',
           'Unit 7 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the file to the inode to the layout to the write path to the journal', 'the three bloodlines: metadata, layout, durability', 'the honest trades recap: random access versus fragmentation, speed versus durability', 'the self-test ladder with worked answers', 'the drill week and the doorstep to the Linux practice pole'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a filesystem design', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
           ['os-files-metadata-inode-census', 'os-allocation-methods-directories', 'os-write-path-disk-scheduling', 'os-durability-journaling-recovery'],
           ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6']),
}

CHAPTER_META = (7, 'file-systems-and-io', 'File Systems and I/O',
                "The durable half of the manager: files and their metadata (the inode census), directory structures, allocation methods (contiguous, linked, indexed \u2014 the FAT/ext echo), the page cache and the write path, disk scheduling\u2019s small census, and the file-system implementation trilogy journaling pays for.")

def strip_imports(text: str) -> str:
    lines = [ln for ln in text.splitlines() if not ln.startswith('import ')]
    return '\n'.join(lines).strip() + '\n\n'

# ---- 1) collision check over all top-level names ----
names = {}
collisions = []
for s in SEATS:
    for part in PARTS[s]:
        t = (WIP / part).read_text()
        for m in re.finditer(r'^export (?:const|function) ([A-Za-z0-9_]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
        for m in re.finditer(r'^function (os7[A-Za-z0-9]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-07.ts (whole-chapter 5-of-5) ----
out = [HEADER]
for s in SEATS:
    for part in PARTS[s]:
        out.append(f'// ==================== seat {s} — {part} ====================\n\n')
        out.append(strip_imports((WIP / part).read_text()))
for s in SEATS:
    var, lid, num, title, concepts, objectives, prereqs, sources = LESSON_META[s]
    blk = ', '.join(f'...blocks{s}{x}' for x in ['a', 'b', 'c'])
    concepts_s = ', '.join(f"'{c}'" for c in concepts)
    objectives_s = ', '.join(f"'{o}'" for o in objectives)
    prereqs_s = ', '.join(f"'{p}'" for p in prereqs)
    sources_s = ', '.join(f"'{x}'" for x in sources)
    out.append(f'''// ---------------------------------------------------------------------------
// Lesson {num} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{num}',
  title: '{title}',
  concepts: [{concepts_s}],
  objectives: [{objectives_s}],
  prerequisites: [{prereqs_s}],
  sources: [{sources_s}],
  blocks: [{blk}],
}}

''')
lessons = ',\n  '.join(f'lesson{s}' for s in SEATS)
num7, slug7, title7, summary7 = CHAPTER_META
out.append(f'''export const chapter7: Chapter = {{
  number: {num7},
  slug: '{slug7}',
  title: '{title7}',
  summary:
    '{summary7}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-07.ts'
target.write_text(''.join(out))
print(f'ch-07.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter7 } from './ch-07'" not in bt:
    bt = bt.replace("import { chapter5 } from './ch-05'",
                    "import { chapter5 } from './ch-05'\nimport { chapter7 } from './ch-07'")
    print('book.ts: chapter7 import added')
m = re.search(r"  \{\n    number: 7,\n    slug: 'file-systems-and-io',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter7,\n' + bt[m.end():]
    print('book.ts: planned ch.6 object replaced by chapter7 entry')
elif '  chapter7,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.6 object nor a chapter7 entry — unexpected state')
m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-7 COMPLETE (CS RUNS 23 + 34-39, 2026-12-04 to\n *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,\n *   'Deadlocks' 5/5, 'Memory Management' 5/5 and 'File Systems and\n *   I/O' 5/5 (whole-chapter open-and-close by RUN 39) = 34 lessons.\n *   Chapter 8 'The Linux Practice Pole' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (7-of-10 chapters, 34 lessons)')
