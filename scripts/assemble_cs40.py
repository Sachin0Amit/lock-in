#!/usr/bin/env python3
"""assemble_cs40.py — CS RUN 40 chapter assembler for OS ch.8
'The Linux Practice Pole', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 7.1,
7.2, 7.3, 7.4, 7.R authored by the swarm — 15 part files; the engine
pins ALL GREEN 23/23 BEFORE any prose: OUR OWN inode reach ladder
(48 KB + 4 MB + 4 GB), the bitmap walk (16 blocks, 9 free, the 5-block
refusal), the disk queue (head 40: FCFS 324 / SSTF 112 / SCAN 131 /
C-SCAN 84) and the three-transaction journal replay (tx3 uncommitted,
ignored, idempotent)). Concatenates the 15 staged part
files into src/data/library/books/computer-science/operating-systems/
ch-08.ts with lesson exports + the chapter8 export (status 'complete',
lessons 6.1..6.R, plannedLessons []). book.ts: wires the chapter6
import + entry and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch08-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['81', '82', '83', '84', '8R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 8 "The Linux Practice Pole"
 * (whole-chapter 5-of-5: CS RUN 40, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files (a recycle wiped
 * the first wave-1 delivery — the three seats relaunched clean); the
 * pins engine ALL GREEN 23/33 before any prose — OUR OWN FHS census,
 * the PATH resolution walk (ls to /usr/bin, ifconfig to /usr/sbin),
 * the chmod arithmetic (755/644/700), the signal census (2 SIGINT /
 * 9 SIGKILL / 15 SIGTERM / 18 SIGCONT / 19 SIGSTOP), the local IPC
 * census (pipe, FIFO, unix domain socket), the pipeline trace
 * (4,096 bytes, 1 pipe write, 7 matches, the LAST command's exit),
 * the device census (block vs character, major 8 the sd family), and
 * the two-pole ledger (the registry's five HKEY roots against /etc's
 * single tree).
 *
 PROVENANCE: ground = cs-os-hlw3e-ch2-3-8 (Brian Ward, How Linux Works
 * 3e ch.2 hierarchy + ch.3 devices + ch.8 processes, banked extracts)
 * + cs-os-osc10e-ch21 (the Windows 10 pole, banked) + cs-os-hlw3e-
 * ch1-5-6 (the boot-tour extracts).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os8.py and closed per-lesson by the Z
 * census (verify-cs-os-ch08.ts).
 */
'''

LESSON_META = {
    '81': ("lesson81", 'os-hierarchy-and-shell-lever', '8.1',
           'The Hierarchy and the Shell Lever',
           ['the single tree: one root, mount grafts, the drive-letter contrast', 'the path resolution walk: /var/log/syslog read root down', 'the FHS census: bin, etc, home, var, usr, tmp, proc, dev', 'the PATH walk: the first match wins, the shadow attack', 'the permissions trio: r4 w2 x1, the 755/644/700 arithmetic', 'the shell lever: read, expand, resolve, fork, exec, wait'],
           ['resolve absolute and relative paths with the dot-dot rule', 'recite the FHS one-liners', 'resolve a command through the PATH list and name the shadow risk', 'price a permission mask in octal and per class', 'narrate the shell REPL cycle', 'connect the shell lever to ch.2 fork/exec'],
           ['os-unit-7-completion-review', 'os-a-linux-boots-the-live-tour'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '82': ("lesson82", 'os-devices-as-files', '8.2',
           'Devices as Files',
           ['the device-file census: reads and writes routed to drivers', 'block devices against character devices', 'the major-minor census: major 8 the sd family, the minor the instance', 'the dd honesty: the byte mover that never asks', 'mount and fstab: the graft and the ledger', 'udev: the dynamic /dev built from hotplug events'],
           ['explain the everything-is-a-file answer to hardware access', 'distinguish block from character devices by their access shape', 'read an ls -l device line and name the driver and instance', 'explain dd power and disarm the destructive joke', 'read an fstab line and walk a mount', 'explain why udev builds /dev dynamically'],
           ['os-hierarchy-and-shell-lever', 'os-the-manager-layer-and-its-illusions'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '83': ("lesson83", 'os-signals-local-ipc-census', '8.3',
           'Signals and the Local IPC Census',
           ['the signal census: 2 SIGINT, 9 SIGKILL, 15 SIGTERM, 18 SIGCONT, 19 SIGSTOP', 'the disposition census: default, catch, block, ignore — the two exceptions', 'the kill walk: the polite 15 against the uncatchable 9', 'the local IPC census: pipe, FIFO, unix domain socket', 'the pipeline trace: 4,096 bytes, 1 pipe write, 7 matches', 'the exit honesty: the pipeline status is the LAST command exit'],
           ['recite the signal numbers with their catchability and defaults', 'explain the four dispositions and the two exceptions', 'walk kill -15 against kill -9 on a pid', 'choose among the three IPC families for a given need', 'trace the shell construction of a pipeline', 'explain the block conditions on the pipe ends'],
           ['os-devices-as-files', 'os-thread-libraries-ipc'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '84': ("lesson84", 'os-windows-pole', '8.4',
           'The Windows Pole: Registry, NTFS, Terminal Services',
           ['the design census: HAL, kernel, executive, subsystems — the hybrid honesty', 'the registry: five HKEY roots, keys and values, against /etc scattered text', 'NTFS: the MFT, the small-file win, the journaling bridge to ch.7', 'terminal services: sessions, fast user switching, the remote-desktop line', 'the two-pole ledger: file-tree-text-pipes against object-registry-graph'],
           ['recite the Windows layers and the five executive managers', 'walk the registry tree and contrast it with /etc honestly', 'explain the MFT one-row-per-file and the small-file win', 'connect NTFS journaling back to ch.7 durability ledger', 'price the two poles as disciplined answers to the same problems'],
           ['os-durability-journaling-recovery', 'os-unit-7-completion-review'],
           ['cs-os-osc10e-ch21', 'cs-os-hlw3e-ch1-5-6']),
    '8R': ("lesson8R", 'os-unit-8-completion-review', '8.R',
           'Unit 8 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the boot tour to the shell to the tree to the devices to the signals to the pipeline to the Windows pole', 'the three bloodlines: everything-is-a-file, resolution, discipline', 'the honest trades recap: tree against letters, text against registry, catchable against uncatchable', 'the self-test ladder with worked answers', 'the drill week and the doorstep to protection and security'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades across the two poles', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
           ['os-hierarchy-and-shell-lever', 'os-devices-as-files', 'os-signals-local-ipc-census', 'os-windows-pole'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-osc10e-ch21']),
}

CHAPTER_META = (8, 'the-linux-practice-pole', 'The Linux Practice Pole',
                "The manager touched by hand (the How-Linux-Works/TLPI arc): the command line and the directory hierarchy, devices as files, the signals discipline and IPC census (pipes, FIFOs, sockets \u2014 the local family), the shell as the user\u2019s lever into the kernel\u2019s services, and the other pole the syllabi name \u2014 Windows\u2019s design principles and system components (the registry, NTFS, terminal services and fast user switching, its networking stack) priced as the same discipline in a different dress.")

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
        for m in re.finditer(r'^function (os8[A-Za-z0-9]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-08.ts (whole-chapter 5-of-5) ----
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
num8, slug8, title8, summary8 = CHAPTER_META
out.append(f'''export const chapter8: Chapter = {{
  number: {num8},
  slug: '{slug8}',
  title: '{title8}',
  summary:
    '{summary8}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-08.ts'
target.write_text(''.join(out))
print(f'ch-08.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter8 } from './ch-08'" not in bt:
    bt = bt.replace("import { chapter5 } from './ch-05'",
                    "import { chapter5 } from './ch-05'\nimport { chapter8 } from './ch-08'")
    print('book.ts: chapter8 import added')
m = re.search(r"  \{\n    number: 8,\n    slug: 'the-linux-practice-pole',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter8,\n' + bt[m.end():]
    print('book.ts: planned ch.6 object replaced by chapter8 entry')
elif '  chapter8,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.6 object nor a chapter8 entry — unexpected state')
m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-8 COMPLETE (CS RUNS 23 + 34-40, 2026-12-04 to\n"
              " *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n"
              " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,\n"
              " *   'Deadlocks' 5/5, 'Memory Management' 5/5, 'File Systems and\n"
              " *   I/O' 5/5 and 'The Linux Practice Pole' 5/5 (whole-chapter\n"
              " *   open-and-close by RUN 40) = 39 lessons. Chapter 9 'Protection,\n"
              " *   Security and Virtual Machines' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (8-of-10 chapters, 39 lessons)')
