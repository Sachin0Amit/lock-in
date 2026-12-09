#!/usr/bin/env python3
"""assemble_cs37.py — CS RUN 37 chapter assembler for OS ch.5
'Deadlocks', WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (seats 5.1, 5.2, 5.3,
5.4, 5.R authored by the swarm — 15 part files; the Banker ledger is OUR
OWN (A9/B4/C7, avail (4,1,2), the P3-only safety walk, the zero-B unsafe
witness brute-enumerated to 0 safe sequences) and the detection states
walked both ways (healthy Work (4,4,3) vs stuck (1,0,0) with {P1..P4}
deadlocked) — engine-pinned in scripts/pins_os5.py, ALL GREEN 31/31
before any prose). Concatenates the 15 staged part files into
src/data/library/books/computer-science/operating-systems/ch-05.ts with
lesson exports + the chapter5 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter5 import + entry
and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch05-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['51', '52', '53', '54', '5R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 5 "Deadlocks"
 * (whole-chapter 5-of-5: CS RUN 37, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 31/31 before any prose — OUR OWN Banker ledger (A9/B4/C7,
 * available (4,1,2), the P3-only safety walk P3-P0-P1-P2-P4 with the
 * work vector (4,1,2) growing to (9,4,7), the unsafe witness P0
 * requests (2,1,1) leaving zero B and zero safe sequences) and OUR OWN
 * detection states (the healthy walk to Work (4,4,3) against the stuck
 * walk at (1,0,0) with {P1,P2,P3,P4} deadlocked) replace the book's
 * tables throughout). The pins: the system model with the
 * resource-operation census, the deadlock witness walked, the four
 * conditions derived with their counterfactual escapes, the starvation
 * distinction, the pthread lock-ordering echo, the RAG grammar with the
 * two cycle verdicts (single-instance: cycle <=> deadlock;
 * multiple-instance: necessary but not sufficient), the wait-for
 * projection, the depth-first cycle walk, the methods census with the
 * ostrich honesty, the prevention arcs priced, the safe/unsafe state
 * space, the three-check resource-request protocol, the detection
 * matrix walk, the recovery census with the victim/rollback/starvation
 * rules, and the cost ladder).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch8 (Silberschatz OSC 10e ch.8,
 * the banked extract osc-ch8-ref.txt — pp.416-454: the system model,
 * the four conditions, the RAG, the methods census, prevention,
 * avoidance with the Banker's algorithm, detection, recovery) and
 * cs-os-hlw3e-ch1-5-6 (the banked How Linux Works extracts — the
 * userspace view of resource waits). STUDY-NEVER-REPRODUCE absolute:
 * every roster, ledger, walk, figure, quiz item and exercise below is
 * OUR OWN, engine-pinned in scripts/pins_os5.py and closed per-lesson
 * by the Z census (verify-cs-os-ch05.ts).
 */
'''

LESSON_META = {
    '51': ("lesson51", 'os-the-four-conditions-derived', '5.1',
           'The Four Conditions, Derived',
           ['the system model: request, use, release; sharable vs dedicated, preemptible vs not', 'the deadlock witness: P1 holds R1 and waits for R2, P2 holds R2 and waits for R1', 'the four conditions: mutual exclusion, hold and wait, no preemption, circular wait', 'the counterfactual escapes: share it, ask atomically, preempt it, order the total', 'the necessity logic: all four necessary, break any one and the deadlock cannot form', 'the starvation distinction: indefinite waiting without a cycle against the frozen set'],
           ['name the four resource operations and the two resource axes', 'walk the two-process, two-resource witness event by event', 'state each of the four conditions in the banked wording', 'walk each counterfactual and say which condition it breaks', 'argue the necessity logic from the counterfactuals', 'distinguish a starving process from a deadlocked set'],
           ['os-classic-problems-solved', 'os-semaphores-locks-traced', 'os-the-race-problem-computed'],
           ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6']),
    '52': ("lesson52", 'os-the-resource-allocation-graph', '5.2',
           'The Resource-Allocation Graph',
           ['the RAG grammar: circles for processes, rectangles with instance dots for resources, request and assignment edges', 'the single-instance law: a cycle in the RAG is deadlock', 'the multiple-instance honesty: a cycle is necessary but not sufficient', 'the wait-for projection: delete the resource nodes, keep process-to-process edges', 'the depth-first cycle walk: mark, recurse, unmark', 'the verdict table: on a cycle dead, off a cycle at worst starving'],
           ['read a resource-allocation graph aloud: who wants what, who holds what', 'draw the two-cycle witness graph with its instance dots', 'walk the multi-instance counterexample and say why the cycle is not a verdict there', 'project a RAG onto its wait-for graph', 'run the depth-first walk and name the deadlocked set', 'decide for a given graph whether the cycle convicts'],
           ['os-the-four-conditions-derived', 'os-classic-problems-solved'],
           ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6']),
    '53': ("lesson53", 'os-the-bankers-algorithm-worked', '5.3',
           'The Banker’s Algorithm, Worked',
           ['the methods census: ignore, prevent, avoid, detect and recover', 'the prevention arcs priced: share it, ask atomically, preempt it, order the total', 'the safe state: a sequence exists that lets every process finish', 'the unsafe state: no such sequence — and unsafe does not mean deadlocked', 'the safety walk on our own ledger: available (4,1,2), P3 the only first move', 'the resource-request protocol: three checks, the pretend-grant, the rollback', 'the unsafe witness: P0 requests (2,1,1), zero B remain, zero safe sequences'],
           ['recite the four methods and say which systems actually pick each', 'price each prevention arc against the condition it breaks', 'compute the need table from max and allocation', 'walk the safety algorithm on a fresh ledger and print the work vector at each step', 'apply the three checks to a request and decide grant or wait', 'explain why the banker refuses a legal request'],
           ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph'],
           ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6']),
    '54': ("lesson54", 'os-detection-and-recovery', '5.4',
           'Detection and Recovery',
           ['the wait-for ring: the 3-cycle with hungry P4 outside it', 'the detection matrix walk: Work and Finish, scan, add, repeat', 'the twin shapes: the detection walk is the safety walk wearing current requests', 'the two states: healthy to Work (4,4,3), stuck at (1,0,0) with four deadlocked', 'the recovery census: abort all, abort one at a time, preempt a victim', 'the victim rules: select by cost, roll back, guard the victim against starvation'],
           ['walk the depth-first cycle search on a wait-for graph and name the deadlocked set', 'run the detection matrix walk on a given state', 'explain the twin-shapes honesty between safety and detection', 'walk a state where the detection algorithm stalls and print the deadlocked set', 'select a victim by a cost function and show the ring broken', 'guard a repeated victim with the wait-count rule'],
           ['os-the-bankers-algorithm-worked', 'os-the-resource-allocation-graph'],
           ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6']),
    '5R': ("lesson5R", 'os-unit-5-completion-review', '5.R',
           'Unit 5 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the ghost named to the anatomy to the picture to the cures to the confession', 'the three bloodlines: the condition line, the state line, the cost line', 'the honest trades recap: prevention, avoidance, detection priced', 'the self-test ladder: recall, combine, synthesize with worked answers', 'the drill week and the doorstep to memory management'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a cure family for a given resource census', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
           ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph', 'os-the-bankers-algorithm-worked', 'os-detection-and-recovery'],
           ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6']),
}

CHAPTER_META = (5, 'deadlocks', 'Deadlocks',
                "The system that stops: the four conditions derived (why each is necessary), the resource-allocation graph as the diagnostic picture, prevention and avoidance (the Banker\u2019s algorithm worked honestly through its tables), detection and recovery, and starvation\u2019s separate disease named.")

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
        # builders are non-exported top-level functions too
        for m in re.finditer(r'^function (os5[A-Za-z0-9]+)', t, re.M):
            n = m.group(1)
            if n in names:
                collisions.append((n, names[n], part))
            names[n] = part
if collisions:
    raise SystemExit(f'TOP-LEVEL NAME COLLISIONS: {collisions}')
print(f'collision check: {len(names)} top-level names, all distinct')

# ---- 2) assemble ch-05.ts (whole-chapter 5-of-5) ----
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
num5, slug5, title5, summary5 = CHAPTER_META
out.append(f'''export const chapter5: Chapter = {{
  number: {num5},
  slug: '{slug5}',
  title: '{title5}',
  summary:
    '{summary5}',
  status: 'complete',
  lessons: [
    {lessons},
  ],
  plannedLessons: [],
}}
''')
target = BOOK / 'ch-05.ts'
target.write_text(''.join(out))
print(f'ch-05.ts written: {len("".join(out)):,} bytes (whole-chapter 5-of-5)')

# ---- 3) book.ts wiring: import + entry + STATUS refresh ----
book = BOOK / 'book.ts'
bt = book.read_text()
if "import { chapter5 } from './ch-05'" not in bt:
    bt = bt.replace("import { chapter4 } from './ch-04'",
                    "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'")
    print('book.ts: chapter5 import added')
m = re.search(r"  \{\n    number: 5,\n    slug: 'deadlocks',.*?\n  \},\n", bt, re.S)
if m:
    bt = bt[:m.start()] + '  chapter5,\n' + bt[m.end():]
    print('book.ts: planned ch.5 object replaced by chapter5 entry')
elif '  chapter5,\n' not in bt:
    raise SystemExit('book.ts: neither a planned ch.5 object nor a chapter5 entry — unexpected state')
m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
new_status = (" * STATUS: chapters 1-5 COMPLETE (CS RUNS 23 + 34-37, 2026-12-04 to\n"
              " *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n"
              " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5 and\n"
              " *   'Deadlocks' 5/5 (whole-chapter open-and-close by RUN 37) = 24\n"
              " *   lessons. Chapter 6 'Memory Management' is next per the CS pointer.\n")
bt = bt[:m.start()] + new_status + bt[m.end():]
book.write_text(bt)
print('book.ts: STATUS header refreshed (5-of-10 chapters, 24 lessons)')
