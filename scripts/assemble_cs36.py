#!/usr/bin/env python3
"""assemble_cs36.py — CS RUN 36 chapter assembler for OS ch.4
'Synchronization', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 4.1, 4.2,
4.3, 4.4, 4.R authored orchestrator-solo after the degraded-gateway wave
died empty — 15 part files, every seat tsc-clean). Concatenates the
staged part files into
src/data/library/books/computer-science/operating-systems/ch-04.ts with
lesson exports + the chapter4 export (status 'complete', lessons
4.1..4.R, plannedLessons []). book.ts: wires the chapter4 import + entry
and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/os-ch04-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['41', '42', '43', '44', '4R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 4 "Synchronization"
 * (whole-chapter 5-of-5: CS RUN 36, 2026-12-08 — opened at lesson 1 and
 * closed in one run, orchestrator-solo after the degraded-gateway wave
 * died empty; fifteen part files; the pins engine ran 37/37 GREEN
 * before any prose). The pins: the race census (start 12, count++ vs
 * count--, 20 interleavings, outcomes 11/12/13, correct-in-2, the
 * lost-update witness P0/C0/P1/C1/C2/P2), the critical-section
 * requirements, the memory-model census, the TAS and CAS witnesses, the
 * bounded-waiting exit walk (n=3), the S=2 four-waiter FIFO semaphore
 * census (the negative magnitude counts the queue), the Pathfinder
 * priority-inversion witness (1997, VxWorks, the flag flip, Sha-
 * Rajkumar-Lehoczky 1990), the deadlock preview, the monitor census
 * (the one-active law, release-on-wait, the two disciplines, the 8-slot
 * walk 6-free -> 0 -> suspend -> 1-free -> 0), the Java echo, the
 * bounded-buffer census ((8,0,1) -> (3,5,1) -> (6,2,1)), the
 * readers-writers census ((0,1,1) -> (3,1,0) -> (0,1,1)), the
 * five-chopstick cycle with the three cures, and the self-test census
 * (start 20, +6/-2, outcomes 18/24/26 at 9/2/9).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch6-7 (Silberschatz OSC 10e ch.6
 * 'Synchronization Tools' + ch.7 'Synchronization Examples', the banked
 * extracts osc-ch6-ref.txt + osc-ch7-ref.txt) and cs-os-pathfinder (the
 * Mars Pathfinder authoritative account, verified and logged in
 * SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_os4.py (37 OK / 0 FAIL) and closed per-lesson by the Z
 * census (verify-cs-os-ch04.ts).
 */
'''

LESSON_META = {
    '41': ("lesson41", 'os-race-problem-computed', '4.1',
           'The Race Problem, Computed',
           ['the race condition: outcome depends on the interleaving order', 'the 12-counter census: 20 schedules, outcomes 11/12/13, correct-in-2', 'the lost-update witness: both loads before both stores doom the pair', 'one statement, three machine steps: the register decomposition', 'the critical-section requirements: mutual exclusion, progress, bounded waiting', 'the four-section structure: entry, critical, exit, remainder', 'the kernel honesty: nonpreemptive runs to completion, preemptive needs the discipline'],
           ['define the race condition from the census, not from intuition', 'expand a high-level statement into its machine steps and count the interleavings', 'walk the lost-update witness and name the lost update', 'state the three requirements and match each to its failure story', 'read the four-section structure and locate the difficulty'],
           ['os-the-criteria-defined-honestly', 'os-algorithm-census-gantt', 'os-unit-3-completion-review'],
           ['cs-os-osc10e-ch6-7', 'cs-os-osc10e-ch3-4']),
    '42': ("lesson42", 'os-semaphores-locks-traced', '4.2',
           'Semaphores and Locks Traced',
           ['the memory-model census: strongly vs weakly ordered, the barrier as the visibility cure', 'the test_and_set witness: one atomic swap, one false per episode', 'the compare_and_swap witness: the returned original is the verdict', 'the bounded-waiting exit walk: the j-cycle reaches every waiter in one turn', 'the mutex and the spinlock: the multicore honesty and the contention census', 'the semaphore census: S=2, four waiters, the dial to −2, FIFO wakeup', 'the Pathfinder witness: the three tiers, the VxWorks flag flip, Sha-Rajkumar-Lehoczky 1990', 'the liveness preview: the two-lock reversal closes the cycle'],
           ['trace test_and_set and compare_and_swap on concrete values and read the returns', 'walk the semaphore dial and read the negative magnitude as the waiter count', 'explain why the exit walk satisfies bounded waiting', 'recite the Pathfinder inversion with its three tiers and its cure', 'reproduce the two-lock deadlock and say what chapter 5 will do about it'],
           ['os-race-problem-computed', 'os-the-process-concept', 'os-multilevel-feedback-linux'],
           ['cs-os-osc10e-ch6-7', 'cs-os-pathfinder']),
    '43': ("lesson43", 'os-monitors-structured-discipline', '4.3',
           'Monitors: the Structured Discipline',
           ['the monitor definition: the ADT whose type enforces the one-active law', 'condition variables: x.wait() releases, x.signal() wakes one', 'signal-and-wait (Hoare) vs signal-and-continue (Brinch Hansen / Mesa)', 'the Mesa recheck law: the while loop is the truth, the signal is a hint', 'the monitor walk: the 8-slot buffer through its six states', 'the Java echo: every object a monitor, synchronized + wait/notify/notifyAll', 'the history census: Dijkstra 1965, Brinch-Hansen 1973, Hoare 1974'],
           ['state the monitor definition with both halves (ADT + one-active law)', 'explain why wait() must release the monitor and what breaks without it', 'contrast the two signaling disciplines and write the Mesa wait form', 'walk the 8-slot monitor census and name the law at work in each state', 'map the monitor onto Java\u2019s synchronized/wait/notify machinery'],
           ['os-semaphores-locks-traced', 'os-race-problem-computed', 'os-thread-libraries-ipc'],
           ['cs-os-osc10e-ch6-7', 'cs-os-osc10e-ch3-4']),
    '44': ("lesson44", 'os-classic-problems-solved-honestly', '4.4',
           'The Classic Problems, Solved Honestly',
           ['the bounded-buffer census: (8,0,1) → (3,5,1) → (6,2,1) and the partition invariant', 'the mutex-guards-the-touch law: the ordering trap named', 'the readers-writers census: (0,1,1) → (3,1,0) → (0,1,1) with the guarded readcount', 'the starvation honesty: reader-priority vs writer-preference, the trade moved never removed', 'the five-chopstick cycle: the deadlock witness and the three cures', 'the kernel echo: Windows dispatcher objects, Linux futexes, POSIX named semaphores'],
           ['walk the buffer census and verify the partition invariant on every step', 'explain why wait(empty) precedes wait(mutex) and what the reverse order deadlocks', 'trace the readers gate\u2019s first-in/last-out logic and the reader-count race', 'draw the five-cycle and match each cure to the condition it removes', 'place the futex and the named semaphore in the contention-census frame'],
           ['os-monitors-structured-discipline', 'os-semaphores-locks-traced', 'os-fork-exec-creation'],
           ['cs-os-osc10e-ch6-7', 'cs-os-osc10e-ch3-4']),
    '4R': ("lesson4R", 'os-unit-4-completion-review', '4.R',
           'Unit 4 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: race → requirements → tool ladder → classics → liveness', 'the self-test flagship: start 20, +6/−2, outcomes 18/24/26 at 9/2/9', 'the four-tool census judged on the three requirements', 'the spaced-repetition week over the five movable parts', 'the gate radar recited and the ch.5 doorway'],
           ['recite the unit census and match each flagship to its engine verdict', 'compute a fresh interleaving census cold and read its histogram', 'walk a fresh semaphore dial and a fresh readers census', 'match each philosopher cure to the condition it removes', 'schedule the week\u2019s drills against the gate radar'],
           ['os-race-problem-computed', 'os-semaphores-locks-traced', 'os-monitors-structured-discipline', 'os-classic-problems-solved-honestly'],
           ['cs-os-osc10e-ch6-7', 'cs-os-pathfinder']),
}

CHAPTER_META = (4, 'synchronization', 'Synchronization',
                "The race problem priced on a real counter (the interleaving census computed), the critical-section requirement (mutual exclusion, progress, bounded waiting), locks and semaphores (their waits traced), monitors and condition variables as the structured discipline, and the classic problems solved honestly \u2014 producer-consumer, readers-writers, the dining philosophers.")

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

# ---- 2) assemble ch-04.ts (whole-chapter 5-of-5) ----
out = [HEADER]
for s in SEATS:
    for part in PARTS[s]:
        out.append(f'// ==================== seat {s} — {part} ====================\n\n')
        out.append(strip_imports((WIP / part).read_text()))
for s in SEATS:
    var, lid, num, title, concepts, objectives, prereqs, sources = LESSON_META[s]
    blk = ', '.join(f'...blocks{s}{x}' for x in ['a', 'b', 'c'])
    concepts_s = ', '.join("'" + c.replace("'", "\u2019") + "'" for c in concepts)
    objectives_s = ', '.join("'" + o.replace("'", "\u2019") + "'" for o in objectives)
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
num4, slug4, title4, summary4 = CHAPTER_META
summary_esc = summary4.replace("'", "\\u2019")
out.append(f'''export const chapter4: Chapter = {{
  number: {num4},
  slug: '{slug4}',
  title: '{title4}',
  summary:
    '{summary_esc}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-04.ts'
target.write_text(''.join(out))
print(f'ch-04.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter4 } from './ch-04'" not in bt:
    bt = bt.replace("import { chapter3 } from './ch-03'",
                    "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'")
    print('book.ts: chapter4 import added')
m = re.search(r"  \{\n    number: 4,\n    slug: 'synchronization',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter4,\n' + bt[m.end():]
    print('book.ts: planned ch.4 object replaced by chapter4 entry')
elif '  chapter4,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.4 object nor a chapter4 entry — unexpected state')
m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-4 COMPLETE (CS RUNS 23 + 34-36, 2026-12-04 to\n"
              " *   2026-12-08): 'What an Operating System Is' 5/5, 'Processes and\n"
              " *   Threads' 5/5, 'CPU Scheduling' 4/4 and 'Synchronization' 5/5\n"
              " *   (whole-chapter open-and-close by RUN 36, orchestrator-solo) =\n"
              " *   19 lessons. Chapter 5 'Deadlocks' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (4-of-10 chapters, 19 lessons)')
