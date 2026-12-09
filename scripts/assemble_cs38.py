#!/usr/bin/env python3
"""assemble_cs38.py — CS RUN 38 chapter assembler for OS ch.6
'Memory Management', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 6.1,
6.2, 6.3, 6.4, 6.R authored by the swarm — 15 part files; the engine
pins ALL GREEN 32/32 BEFORE any prose: OUR OWN translation walks
(5,243 to 2,171 and 9,828 to 4,996), the TLB arithmetic (EAT 130 ns at
90%, 121 ns at 99%), the replacement census on our own string (FIFO 12
/ LRU 15 / clock 15), the Belady pair on our own spaced symbols (9 vs
10), and the working-set peak-5 walk). Concatenates the 15 staged part
files into src/data/library/books/computer-science/operating-systems/
ch-06.ts with lesson exports + the chapter6 export (status 'complete',
lessons 6.1..6.R, plannedLessons []). book.ts: wires the chapter6
import + entry and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch06-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['61', '62', '63', '64', '6R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 6 "Memory Management"
 * (whole-chapter 5-of-5: CS RUN 38, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 32/32 before any prose — OUR OWN translation walks (logical
 * 5,243 splits as page 5 offset 123, maps to frame 2, physical 2,171;
 * logical 9,828 to page 9 offset 900, frame 4, physical 4,996; the
 * offset NEVER changes), the TLB arithmetic (hit 120 ns, miss 220 ns,
 * EAT 130 ns at 90%, 121 ns at 99%), the page-table census (1,048,576
 * entries at 4 B/PTE = 4 MB, the two-level split), the fit policies
 * separated on the 55-KB request (first-fit 180, best-fit 270,
 * worst-fit 180), the external-fragmentation witness (190 KB free, a
 * 100-KB request refused by all three policies), the replacement
 * census on our own string (FIFO 12 / LRU 15 / clock 15 on 3 frames;
 * LRU 12 on 4), the Belady anomaly on our own spaced symbols
 * (2,4,6,8,2,4,7,2,4,6,8,7 — FIFO 9 faults on 3 frames but 10 on 4),
 * the copy-on-write census, and the working-set peak-5 walk on the
 * delta-10 trace with the thrashing feedback and the admission
 * arithmetic).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch9-10 (Silberschatz OSC 10e ch.9
 * 'Main Memory' + ch.10 'Virtual Memory', the banked extract
 * osc-ch9-10-ref.txt — pp.455-570: the two-addresses census, the MMU,
 * contiguous allocation with the fit policies and fragmentation, the
 * paging walk, the TLB, segmentation, demand paging, copy-on-write,
 * the replacement census with Belady's anomaly, frame allocation,
 * thrashing and the working-set model) and cs-os-hlw3e-ch1-5-6 (the
 * banked How Linux Works extracts — the userspace view of addresses).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os6.py and closed per-lesson by the Z
 * census (verify-cs-os-ch06.ts).
 */
'''

LESSON_META = {
    '61': ("lesson61", 'os-contiguous-allocation-disease', '6.1',
           'Contiguous Allocation and Its Disease',
           ['the two addresses: logical versus physical, the MMU as the run-time mapper', 'the base and limit registers: the simplest MMU, the relocation walk', 'the three fit policies: first-fit, best-fit, worst-fit', 'external fragmentation: the holes sum to enough, no single hole fits', 'internal fragmentation: the allocated-but-unused inside fixed partitions', 'the 50-percent rule: first-fit leaves about half the holes unusably small', 'compaction: sliding the blocks together, possible only with dynamic relocation'],
           ['distinguish the logical address from the physical address and say who translates', 'walk the base-plus-limit relocation and name the trap condition', 'place a request under each of the three fit policies and say which hole each picks', 'exhibit the external-fragmentation witness and price the refused request', 'distinguish external from internal fragmentation by where the waste lives', 'explain why compaction needs dynamic relocation and what it costs'],
           ['os-unit-5-completion-review', 'os-fork-exec-creation'],
           ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6']),
    '62': ("lesson62", 'os-paging-translation-walked', '6.2',
           'Paging: the Translation Walked',
           ['the move: pages on one side, frames on the other, any page in any frame', 'the page table and the translation walk: split, look up, re-glue', 'the offset invariance law: the offset never changes', 'the table-size census: 1,048,576 entries, the two-level split', 'the TLB: the cache of translations, a hit costs one memory access', 'the EAT arithmetic: 130 ns at 90 percent, 121 ns at 99', 'segmentation named: division by meaning against division by frame'],
           ['explain how paging kills external fragmentation by construction', 'walk a logical address through the split, the lookup and the re-glue', 'compute a page table size for a given address space and page size', 'derive the effective access time for a given hit ratio and timing census', 'explain what the TLB caches and why the ASID lets entries survive switches', 'distinguish segmentation from paging and name the hybrid'],
           ['os-contiguous-allocation-disease', 'os-fork-exec-creation'],
           ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6']),
    '63': ("lesson63", 'os-virtual-memory-replacement-census', '6.3',
           'Virtual Memory and the Replacement Census',
           ['demand paging: the resident set does not have to be the whole address space', 'the page-fault walk: trap, check, find, read, update, restart', 'the effective-access-time honesty: even a tiny fault rate destroys the average', 'copy-on-write: fork shares read-only, the first write copies one page', 'the replacement census: FIFO 12, LRU 15, clock 15 on our own string', 'the Belady anomaly: FIFO 9 faults on 3 frames but 10 on 4, never LRU', 'OPT the yardstick, not a policy'],
           ['narrate the seven-step fault walk including the restart', 'price the fault rate against the memory access honestly', 'explain why fork is cheap under copy-on-write', 'walk a reference string on 3 frames under each policy and count faults', 'exhibit the Belady anomaly and explain the stack-algorithm distinction', 'defend a replacement policy choice for a given workload'],
           ['os-paging-translation-walked', 'os-fork-exec-creation'],
           ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6']),
    '64': ("lesson64", 'os-thrashing-working-sets', '6.4',
           'Thrashing and Working Sets',
           ['the frame-allocation ladder: equal, proportional, working-set demand', 'thrashing defined: more time paging than executing', 'the deadly feedback: low CPU usage admits more processes, which makes it worse', 'the working-set window: the delta-10 walk, the peak of 5 pages', 'the admission arithmetic: the union of working sets is the demand', 'the PFF alternative: the two-threshold control loop'],
           ['recite the allocation ladder and price each rung', 'trace the thrashing feedback loop link by link', 'compute a working set over a reference trace with a given window', 'apply the union-as-demand rule and decide the suspension', 'explain the PFF control loop and when it beats the static window', 'size a frame budget for a given process census'],
           ['os-virtual-memory-replacement-census', 'os-paging-translation-walked'],
           ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6']),
    '6R': ("lesson6R", 'os-unit-6-completion-review', '6.R',
           'Unit 6 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the address space to the MMU to the disease to the cure to the census to the admission', 'the three bloodlines: translation, illusion, control', 'the honest trades recap: first versus best, table depth, hit ratio, anomaly ownership', 'the self-test ladder with worked answers', 'the drill week and the doorstep to file systems'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a design choice', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
           ['os-contiguous-allocation-disease', 'os-paging-translation-walked', 'os-virtual-memory-replacement-census', 'os-thrashing-working-sets'],
           ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6']),
}

CHAPTER_META = (6, 'memory-management', 'Memory Management',
                "The illusion of endless memory: contiguous allocation and its fragmentation disease, paging (the address translation walked through the MMU, TLB as the cache of translations), segmentation named, and virtual memory \u2014 demand paging, page-replacement census (FIFO, LRU, clock with fault-rate arithmetic), thrashing and working sets.")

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
        for m in re.finditer(r'^function (os6[A-Za-z0-9]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-06.ts (whole-chapter 5-of-5) ----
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
num6, slug6, title6, summary6 = CHAPTER_META
out.append(f'''export const chapter6: Chapter = {{
  number: {num6},
  slug: '{slug6}',
  title: '{title6}',
  summary:
    '{summary6}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-06.ts'
target.write_text(''.join(out))
print(f'ch-06.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter6 } from './ch-06'" not in bt:
    bt = bt.replace("import { chapter5 } from './ch-05'",
                    "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'")
    print('book.ts: chapter6 import added')
m = re.search(r"  \{\n    number: 6,\n    slug: 'memory-management',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter6,\n' + bt[m.end():]
    print('book.ts: planned ch.6 object replaced by chapter6 entry')
elif '  chapter6,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.6 object nor a chapter6 entry — unexpected state')
m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-6 COMPLETE (CS RUNS 23 + 34-38, 2026-12-04 to\n"
              " *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n"
              " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,\n"
              " *   'Deadlocks' 5/5 and 'Memory Management' 5/5 (whole-chapter\n"
              " *   open-and-close by RUN 38) = 29 lessons. Chapter 7 'File Systems\n"
              " *   and I/O' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (6-of-10 chapters, 29 lessons)')
