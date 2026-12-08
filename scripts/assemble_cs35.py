#!/usr/bin/env python3
"""assemble_cs35.py — CS RUN 35 chapter assembler for OS ch.3
'CPU Scheduling', WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4 (seats 3.1, 3.2,
3.3, 3.R authored by the swarm — 12 part files; the RR flagship's
circular-walk arithmetic was caught by the swarm itself and corrected
engine-side: completions B 9 / C 20 / A 30, waits 10/5/14 → 29/3 ≈ 9.67 ms,
turnarounds 30/9/20 → 59/3 ≈ 19.67 ms; the self-test trio likewise
re-walked: RR-4 waits 8/4/10 → 22/3 ≈ 7.33 ms). Concatenates the 12
staged part files into
src/data/library/books/computer-science/operating-systems/ch-03.ts with
lesson exports + the chapter3 export (status 'complete', lessons
3.1..3.R, plannedLessons []). book.ts: wires the chapter3 import + entry
and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch03-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['31', '32', '33', '3R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 3 "CPU Scheduling"
 * (whole-chapter 4-of-4: CS RUN 35, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: twelve part files; the pins engine
 * re-run ALL GREEN after the swarm caught the RR flagship's circular-
 * walk arithmetic — the corrected census: FCFS 14.67 / SJF 4.67 /
 * RR-5 9.67 ms average wait on our own A-B-C workload). The pins:
 * the five-criteria census with the optimization directions and the
 * variance honesty, the CPU-I/O burst cycle, the preempt census, the
 * dispatcher census, the Gantt flagships (FCFS 44/3 with the convoy
 * witness 14/3; SJF optimality; the SRTF preemption witness 8.5 -> 2 ms;
 * the priority trio with the aging rule +1 per 10 ms; RR-5 29/3 with
 * the quantum trade and the 80-percent rule), the multilevel queue and
 * feedback census, and the CFS census (2.6.23 / October 2007 / Ingo
 * Molnár; EEVDF from 6.6; vruntime, the red-black tree, the leftmost
 * pick, O(log n), min_vruntime; the nice census -20..+19, weight 1024,
 * ~1.25x per step, the 55.5/44.5 race; the policy census).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch5 (Silberschatz OSC 10e ch.5,
 * the banked extract osc-ch5-ref.txt — the criteria, the algorithm
 * census, the multilevel arcs; OUR OWN workloads replace the book's
 * P-number examples throughout) and cs-os-cfs-census (the kernel.org
 * CFS design document + Wikipedia's CFS article + Ubuntu's policy
 * table; logged in SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os3.py and closed per-lesson by the Z
 * census (verify-cs-os-ch03.ts).
 */
'''

LESSON_META = {
    '31': ("lesson31", 'os-the-criteria-defined-honestly', '3.1',
           'The Criteria, Defined Honestly',
           ['the five criteria: utilization, throughput, turnaround, waiting, response', 'the optimization directions: maximize two, minimize three', 'the variance honesty: predictable beats occasionally-fast for interactive systems', 'the CPU-I/O burst cycle: short bursts dominate the histogram', 'the preempt census: when the scheduler may act', 'the dispatcher and its latency', "the scheduler’s lever: only the ready-queue waiting time moves"],
           ['define each criterion honestly with its exact window', 'state the optimization direction of each', 'decompose a turnaround into its parts', 'read the burst histogram and say what it implies for scheduling', 'classify each scheduling moment as forced or by choice', 'price the dispatcher on the mode-switch work'],
           ['os-the-process-concept', 'os-system-calls-kernel-versus-user', 'os-unit-2-completion-review'],
           ['cs-os-osc10e-ch5', 'cs-os-hlw3e-ch1-5-6']),
    '32': ("lesson32", 'os-algorithm-census-gantt', '3.2',
           'The Algorithm Census with Gantt Arithmetic',
           ['the flagship workload: A 20, B 4, C 6 ms, priced on every algorithm', 'FCFS 44/3 with the convoy witness 14/3', 'SJF optimality and its clairvoyance caveat', 'the SRTF remaining-time rule and the preemption witness', 'the priority trio with starvation and the aging cure', 'RR-5 29/3 with the quantum trade and the 80-percent rule', 'the census table: one workload, three honest prices'],
           ['draw a Gantt chart for any of the census algorithms', 'compute waits, turnarounds and averages from the walk', 'show the convoy effect with one reordering', 'decide when SRTF switches and when it does not', 'apply the aging rule to a starving priority', 'choose a quantum against the trade honestly'],
           ['os-the-criteria-defined-honestly', 'os-the-process-concept', 'os-the-manager-layer-and-its-illusions'],
           ['cs-os-osc10e-ch5', 'cs-os-hlw3e-ch1-5-6']),
    '33': ("lesson33", 'os-multilevel-feedback-linux', '3.3',
           'Multilevel Feedback and the Linux Reality',
           ['the multilevel queue census: partitioned queues and the among-queues question', 'the feedback flagship: promotion of the starved, demotion of the long', 'the honest verdict: approximating SJF without clairvoyance', 'the CFS idea: the ideal multi-tasking CPU and vruntime', 'the red-black tree and the leftmost pick', 'the nice census: weights 1024, the 1.25x steps, the 55.5/44.5 race', 'the policy census: SCHED_OTHER, FIFO, RR, BATCH, IDLE'],
           ['partition a ready queue and name each queue\u2019s algorithm', 'walk a job down the feedback ladder and a starved job up it', 'explain vruntime as normalized runtime', 'read the CFS tree and name the pick', 'price the nice race between two tasks', 'name the policies and their classes'],
           ['os-algorithm-census-gantt', 'os-the-criteria-defined-honestly', 'os-threads-sharing'],
           ['cs-os-osc10e-ch5', 'cs-os-cfs-census']),
    '3R': ("lesson3R", 'os-unit-3-completion-review', '3.R',
           'Unit 3 Completion Review',
           ['the unit census: three seats, three engine-verified flagships', 'the concept map: the ready queue to the criteria panel to the priced algorithms to the two roads', 'the three bloodlines: measurement, fairness, preemption', 'the honest trades recap: simplicity, optimality, responsiveness, tunability, exactness', 'the self-test ladder with the new D-E-F workload priced twice', 'the spaced-repetition week plan', 'the doorstep: ch.4 meets the race problem'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'price a new workload on two algorithms cold', 'defend an algorithm choice on the criteria panel', 'schedule the week\u2019s drills against the censuses'],
           ['os-the-criteria-defined-honestly', 'os-algorithm-census-gantt', 'os-multilevel-feedback-linux'],
           ['cs-os-osc10e-ch5', 'cs-os-cfs-census']),
}

CHAPTER_META = (3, 'cpu-scheduling', 'CPU Scheduling',
                "The queue discipline: scheduling criteria (turnaround, waiting, response \u2014 defined honestly), the algorithm census (FCFS, SJF, priority, round-robin with their Gantt-trace arithmetic), the preemptive question, multilevel queues and feedback, and the real-time echo with Linux\u2019s actual scheduler named.")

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

# ---- 2) assemble ch-03.ts (whole-chapter 4-of-4) ----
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
num3, slug3, title3, summary3 = CHAPTER_META
out.append(f'''export const chapter3: Chapter = {{
  number: {num3},
  slug: '{slug3}',
  title: '{title3}',
  summary:
    '{summary3}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-03.ts'
target.write_text(''.join(out))
print(f'ch-03.ts written: {len("".join(out)):,} bytes (whole-chapter 4-of-4)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter3 } from './ch-03'" not in bt:
    bt = bt.replace("import { chapter2 } from './ch-02'",
                    "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'")
    print('book.ts: chapter3 import added')
m = re.search(r"  \{\n    number: 3,\n    slug: 'cpu-scheduling',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter3,\n' + bt[m.end():]
    print('book.ts: planned ch.3 object replaced by chapter3 entry')
elif '  chapter3,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.3 object nor a chapter3 entry — unexpected state')
m = re.search(r" \* STATUS: chapters 1-2 COMPLETE.*?\n( \*   [^\n]*\n)*", bt)
if m is None:
    m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-3 COMPLETE (CS RUNS 23 + 34-35, 2026-12-04 to\n"
              " *   2026-12-08): 'What an Operating System Is' 5/5, 'Processes and\n"
              " *   Threads' 5/5 and 'CPU Scheduling' 4/4 (whole-chapter open-and-\n"
              " *   close by RUN 35) = 14 lessons. Chapter 4 'Synchronization' is\n"
              " *   next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (3-of-10 chapters, 14 lessons)')
