#!/usr/bin/env python3
"""assemble_cs34.py — CS RUN 34 chapter assembler for OS ch.2
'Processes and Threads', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 2.1,
2.2, 2.3, 2.4, 2.R authored by the swarm — 15 part files, all first-wave
green). Concatenates the 15 staged part files into
src/data/library/books/computer-science/operating-systems/ch-02.ts with
lesson exports + the chapter2 export (status 'complete', lessons
2.1..2.R, plannedLessons []). book.ts: wires the chapter2 import + entry
(replacing the planned object) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['21', '22', '23', '24', '2R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 2 "Processes and Threads"
 * (whole-chapter 5-of-5: CS RUN 34, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files, all green on first
 * launch). The pins engine ALL GREEN first (scripts/pins_os2.py ->
 * pins-os2.txt): the five-state census with the six named transitions
 * and the single-core law, the eight-field PCB census (task_struct, pid,
 * systemd), the fork census (the 0/child-pid/-1 return split, the /bin/ls
 * fold, the 2^n arithmetic with the wait-collapse to n+1), the own/share
 * census with the four benefits and the concurrency-versus-parallelism
 * honesty, the three libraries (Pthreads IEEE 1003.1c, Windows, Java on
 * the host) with the summation flagship (15/36/55/5,050), the three
 * models, the implicit census (thread pools, OpenMP, GCD) and the IPC
 * census (the 4-slot ring walk 0->1->2->3->0, message passing, pipes
 * half-duplex). Chapter 2 COMPLETE: 2.1, 2.2, 2.3, 2.4, 2.R = 10 lessons
 * in the book. Chapter 3 "CPU Scheduling" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-os-osc10e-ch3-4 (Silberschatz OSC 10e, the
 * banked ch.3-4 extracts osc-ch3-ref.txt + osc-ch4-ref.txt — the state
 * diagram, the PCB census, the fork/exec/wait discipline, the IPC
 * census, the thread anatomy and models) and cs-os-hlw3e-ch1-5-6 (How
 * Linux Works 3e, the banked userspace view). STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR
 * OWN, engine-pinned in scripts/pins_os2.py and closed per-lesson by the
 * Z census (verify-cs-os-ch02.ts).
 */
'''

LESSON_META = {
    '21': ("lesson21", 'os-the-process-concept', '2.1',
           'The Process Concept and Its State Diagram',
           ['the program versus the process: the passive file and the active entity', 'the five-state census: new, ready, running, waiting, terminated', 'the six named transitions of the state diagram', 'the single-core law: one running process per core at any instant', 'the eight-field PCB census: the repository for restart', 'the Linux ground: task_struct, pid, systemd at the root', 'the queue preview: ready queue, device queues, the scheduler pair named'],
           ['state the passive-active pair and use it honestly', 'draw the state diagram and name what fires each transition', 'walk a trace through the diagram event by event', 'recite the PCB census field by field', 'explain the context switch the PCB enables and its cost honesty', 'name the Linux structures and the /proc window'],
           ['os-system-calls-kernel-versus-user', 'os-a-linux-boots-the-live-tour', 'os-the-structures-census'],
           ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6']),
    '22': ("lesson22", 'os-fork-exec-creation', '2.2',
           'Fork and Exec: Creation the Unix Way',
           ['the fork census: the address-space copy, both continue, 0/child-pid/-1', 'the exec census: the overlay that does not return', 'the inheritance census: privileges, scheduling attributes, open files', 'the wait/exit pairing and the zombie honesty', 'CreateProcess contrasted: load first, no inheritance', 'the fork-count arithmetic: 2^n processes, 2^n - 1 children, the wait-collapse to n+1', 'the process tree with systemd at the root'],
           ['walk the /bin/ls fold syscall by syscall', 'state the fork return-code census and its uses', 'count processes in plain-fork and waited-fork programs', 'explain why exec does not return', 'contrast the Unix two-step with the Windows single step', 'draw the fork tree and count it by edges'],
           ['os-the-process-concept', 'os-system-calls-kernel-versus-user', 'os-a-linux-boots-the-live-tour'],
           ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6']),
    '23': ("lesson23", 'os-threads-sharing', '2.3',
           'Threads: Sharing the Address Space',
           ['the own/share census: owned stack, registers, PC; shared code, data, heap, files', 'the four benefits: responsiveness, resource sharing, economy, scalability', 'concurrency versus parallelism: the appearance and the actuality', 'the single-core interleaving honesty', 'the switch-cost honesty: no address-space change for a thread switch', 'the heavyweight/lightweight pair: process and thread'],
           ['recite the own/share census and audit any thread layout with it', 'price the four benefits on real examples', 'distinguish concurrent from parallel execution honestly', 'explain why the UI stays responsive when a worker blocks', 'compare thread-switch and process-switch costs', 'name the race problem without solving it'],
           ['os-fork-exec-creation', 'os-the-process-concept', 'os-the-structures-census'],
           ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6']),
    '24': ("lesson24", 'os-thread-libraries-ipc', '2.4',
           'Thread Libraries, Implicit Threading and IPC',
           ['the library census: Pthreads IEEE 1003.1c, the Windows API, Java on the host library', 'the summation flagship: 15, 36, 55 and 5,050 across the libraries', 'the strategy census: asynchronous versus synchronous threading', 'the model census: many-to-one, one-to-one, many-to-many', 'the implicit census: thread pools, OpenMP, Grand Central Dispatch', 'the IPC census: shared memory, message passing, pipes half-duplex', 'the 4-slot ring walk 0-1-2-3-0'],
           ['name the three libraries and their host relationships', 'walk the summation split across two threads', 'audit the three models for the blocking question', 'explain what implicit threading buys and where', 'walk the bounded-buffer ring producer-step by producer-step', 'state the pipe census including the two-pipe duplex'],
           ['os-threads-sharing', 'os-fork-exec-creation', 'os-system-calls-kernel-versus-user'],
           ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6']),
    '2R': ("lesson2R", 'os-unit-2-completion-review', '2.R',
           'Unit 2 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the syscall doorway to fork to the tree to the thread to the libraries to the guarded buffer', 'the three bloodlines: abstraction, economics, danger', 'the honest trades recap: fork versus thread, one-to-one versus many-to-many, speed versus walls', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition week plan', 'the doorstep: ch.3 scheduling and ch.4 synchronization'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'trace the three bloodlines through the unit', 'take the ten-question self-test cold and grade honestly', 'schedule the week\u2019s drills against the censuses'],
           ['os-the-process-concept', 'os-fork-exec-creation', 'os-threads-sharing', 'os-thread-libraries-ipc'],
           ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6']),
}

CHAPTER_META = (2, 'processes-and-threads', 'Processes and Threads',
                "The program in motion: the process concept and its PCB, states and transitions (the diagram priced on real traces), the fork/exec discipline of creation, threads as address-space sharing (their own stacks and registers \u2014 multicore programming priced, the multithreading models with thread libraries and implicit threading named, interprocess communication\u2019s census \u2014 pipes, shared memory, signals; Java\u2019s concurrency craft cross-referenced), and the practical census \u2014 TLPI\u2019s processes and Linux\u2019s /proc window.")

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
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-02.ts (whole-chapter 5-of-5) ----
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
num2, slug2, title2, summary2 = CHAPTER_META
out.append(f'''export const chapter2: Chapter = {{
  number: {num2},
  slug: '{slug2}',
  title: '{title2}',
  summary:
    '{summary2}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-02.ts'
target.write_text(''.join(out))
print(f'ch-02.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter2 } from './ch-02'" not in bt:
    bt = bt.replace("import { chapter1 } from './ch-01'",
                    "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'")
    print('book.ts: chapter2 import added')
m = re.search(r"  \{\n    number: 2,\n    slug: 'processes-and-threads',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter2,\n' + bt[m.end():]
    print('book.ts: planned ch.2 object replaced by chapter2 entry')
elif '  chapter2,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.2 object nor a chapter2 entry — unexpected state')
m = re.search(r" \* STATUS: IN-PROGRESS \(CS RUN 23, 2026-12-04\).*?\n( \*   [^\n]*\n)*", bt)
if m is None:
    m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-2 COMPLETE (CS RUNS 23 + 34, 2026-12-04 to\n"
               " *   2026-12-08): 'What an Operating System Is' 5/5 and 'Processes and\n"
               " *   Threads' 5/5 (whole-chapter open-and-close by RUN 34) = 10 lessons.\n"
               " *   Chapter 3 'CPU Scheduling' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (2-of-10 chapters, 10 lessons)')
