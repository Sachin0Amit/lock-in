#!/usr/bin/env python3
"""assemble_cs42.py — CS RUN 42 chapter assembler for OS ch.10
'The Synthesis and the Doorstep', WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4
(the book's FINAL chapter; seats 10.1, 10.2, 10.3, 10.R authored by the
swarm — 12 part files; the engine pins ALL GREEN 48/48 BEFORE any prose:
OUR OWN one-page ladder, the craft census on fresh cousin numbers — the
W/X/Y/Z Gantt pair at 13.5 vs 9.5, the Banker cousin with the P2->P3->P1
safe walk and the (0,1) stuck state, the 140-ns EAT, the 16-process fork
count — and the five-nines ladder at 3.65 days / 8.76 h / 52.56 min /
5.256 min). Concatenates the 12 staged part files into
src/data/library/books/computer-science/operating-systems/ch-10.ts with
lesson exports + the chapter10 export (status 'complete', lessons
10.1..10.R, plannedLessons []). book.ts: wires the chapter10 import +
entry, flips the BOOK status to 'complete' (10 of 10 chapters, 47
lessons) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch10-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['101', '102', '103', '10R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 10 "The Synthesis and the Doorstep"
 * (whole-chapter 4-of-4: CS RUN 42, 2026-12-09 — the FINAL chapter; the
 * book closes COMPLETE at 10 of 10 chapters, 47 lessons. A fifth mid-run
 * recycle rolled the git store back to the ch.7 bank — the pushed line
 * (6026b2ea, this chapter's bank among it) restored per FIRST-SHIPPED-
 * STANDS, and the 12 untracked part files survived on disk). The pins
 * engine ALL GREEN 48/48 before any prose — OUR OWN one-page ladder
 * (ten chapters x flagship mechanisms, the ten-station arc, the Linux
 * case-study census: 1991, the 80386, the LKM discipline), the craft
 * census on fresh cousin numbers (the W/X/Y/Z Gantt pair at 13.5 vs
 * 9.5 average wait, the Banker cousin with the P2->P3->P1 safe walk
 * and the (0,1) stuck state, the 140-ns EAT, the 16-process fork
 * count), the doorsteps census (the three advantages, the migration
 * trio, the five design issues, the transport census) with the
 * five-nines ladder (3.65 days / 8.76 h / 52.56 min / 5.256 min — the
 * 1,000x span) and the book-completion census.
 *
 * PROVENANCE: ground = cs-os-osc10e-ch19 (Silberschatz, Galvin, Gagne,
 * Operating System Concepts 10e ch.19 Networks and Distributed Systems,
 * banked extract) + cs-os-osc10e-ch20 (ch.20 The Linux System, banked) +
 * the book's own ch.1-9 engines repriced on OUR OWN cousin numbers.
 * STUDY-NEVER-REPRODUCE absolute: every roster, trace, table, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_os10.py and closed per-lesson by the Z census
 * (verify-cs-os-ch10.ts).
 */
'''

LESSON_META = {
    '101': ("lesson101", 'os-manager-on-one-page', '10.1',
            'The Manager on One Page',
            ['the one-page ladder: ten chapters, each with its flagship mechanism', 'the arc census: boot to synthesis, ten stations', 'the Linux case study: 1991, the 80386, the LKM discipline', 'the echoes: task_struct, the scheduler, the ext journal, the protection masks', 'the synthesis honesty: the book\u2019s machinery IS the living system\u2019s'],
            ['recite the ten-chapter ladder with its mechanisms', 'walk one command through every station', 'narrate the Linux history census', 'map each book mechanism onto its Linux name', 'state the payoff of the synthesis'],
            ['os-unit-9-completion-review', 'os-a-linux-boots-the-live-tour'],
            ['cs-os-osc10e-ch20', 'cs-os-osc10e-ch16-18']),
    '102': ("lesson102", 'os-craft-census', '10.2',
            'The Craft Census',
            ['the four GATE numerical types: Gantt traces, banker\u2019s tables, fault arithmetic, fork counts', 'the Gantt cousin: W/X/Y/Z at 13.5 vs 9.5 average wait', 'the Banker cousin: the P2 -> P3 -> P1 safe walk and the stuck state', 'the EAT cousin: 140 ns at the 80-percent hit', 'the fork cousin: 4 forks, 16 processes, 15 children'],
            ['price the four craft types cold', 'walk a fresh Gantt pair both ways', 'walk a fresh Banker safety walk to its total', 'compute an EAT from its parts', 'count a process tree from its forks'],
            ['os-manager-on-one-page', 'os-algorithm-census-gantt'],
            ['cs-os-osc10e-ch5-6', 'cs-os-osc10e-ch16-18']),
    '103': ("lesson103", 'os-doorsteps-distributed-cloud', '10.3',
            'The Doorsteps: Distributed and Cloud',
            ['the definition census: loosely coupled nodes, local against remote', 'the advantages census: resource sharing, computation speedup, reliability', 'the transport census: UDP against TCP; the migration trio', 'the five design issues: failure detection, reconfiguration, recovery, transparency, scalability', 'the five-nines ladder: 3.65 days to 5.256 minutes, the 1,000x span', 'the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them'],
            ['define a distributed system and its node configurations', 'recite the three advantages', 'choose between UDP and TCP for a given need', 'name the five design issues', 'price a nines rung cold', 'state the two doorsteps'],
            ['os-craft-census', 'os-virtual-machines-manager-managed'],
            ['cs-os-osc10e-ch19', 'cs-os-osc10e-ch20']),
    '10R': ("lesson10R", 'os-unit-10-book-completion-review', '10.R',
            'Unit 10 and Book Completion Review',
            ['the unit census: three seats, three engines', 'the book-completion census: 10 of 10 chapters, 47 lessons', 'the concept map: the whole arc from trap census to doorstep', 'the bloodlines recalled: convenience vs efficiency, mechanism vs policy, the illusionist', 'the self-test ladder across all three seats', 'the shelf doorstep: Distributed Systems and Cloud Computing next'],
            ['recite the unit and book censuses', 'walk the whole-book concept map edge by edge', 'price the craft cousins cold', 'recall the three bloodlines', 'state the shelf doorsteps'],
            ['os-manager-on-one-page', 'os-craft-census', 'os-doorsteps-distributed-cloud'],
            ['cs-os-osc10e-ch19', 'cs-os-osc10e-ch20']),
}

CHAPTER_SUMMARY = ("The book on one page: the ten-chapter ladder walked from boot "
                   "to guard with every flagship mechanism beside its station (the Linux "
                   "case study mapping the whole arc onto the living system), the craft "
                   "census — the four GATE numerical types repriced on fresh cousin "
                   "numbers, and the doorsteps: Distributed Systems networks the "
                   "managers, Cloud Computing rents them at scale.")


def ts_list(items):
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n    ' + lines + ',\n  ]'


def build_chapter() -> str:
    out = [HEADER]
    # ---- 1) part files: strip the type import, keep everything else ----
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append(f'// ---------------------------------------------------------------------------\n// {seat} part {part}\n// ---------------------------------------------------------------------------\n\n')
            out.append(src.rstrip() + '\n\n')

    # ---- 2) lesson exports ----
    for seat in SEATS:
        var, lid, number, title, concepts, objectives, prereqs, sources = LESSON_META[seat]
        out.append(f'''// ---------------------------------------------------------------------------
// Lesson {number} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{number}',
  title: '{title}',
  concepts: {ts_list(concepts)},
  objectives: {ts_list(objectives)},
  prerequisites: {ts_list(prereqs)},
  sources: {ts_list(sources)},
  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],
}}

''')

    # ---- 3) chapter export ----
    lessons_ts = ',\n'.join(f'  {LESSON_META[s][0]}' for s in SEATS)
    out.append(f'''// ---------------------------------------------------------------------------
// Chapter 10 export
// ---------------------------------------------------------------------------

export const chapter10: Chapter = {{
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: '{CHAPTER_SUMMARY}',
  status: 'complete',
  lessons: [
{lessons_ts}
  ],
  plannedLessons: [],
}}
''')
    return ''.join(out)


def wire_book() -> None:
    book = BOOK / 'book.ts'
    bt = book.read_text(encoding='utf-8')
    if "import { chapter10 } from './ch-10'" not in bt:
        bt = bt.replace("import { chapter9 } from './ch-09'",
                        "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'")
        print('book.ts: chapter10 import added')
    m = re.search(r"  \{\n    number: 10,\n    slug: 'the-synthesis-and-the-doorstep',.*?\n  \},\n", bt, re.S)
    if m:
        entry = "  chapter10,\n"
        bt = bt[:m.start()] + entry + bt[m.end():]
        print('book.ts: planned ch.10 object replaced by chapter10 entry')
    elif re.search(r"^  chapter10,\n", bt, re.M):
        print('book.ts: chapter10 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.10 object nor a chapter10 entry — unexpected state')
    # the BOOK status flips to complete
    if "  status: 'in-progress',\n" in bt:
        bt = bt.replace("  status: 'in-progress',\n", "  status: 'complete',\n", 1)
        print('book.ts: book status flipped to complete')
    new_status = (" * STATUS: the book COMPLETE — all 10 chapters (CS RUNS 23 + 34-42,\n"
                  " *   2026-12-04 to 2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n"
                  " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5, 'Deadlocks' 5/5,\n"
                  " *   'Memory Management' 5/5, 'File Systems and I/O' 5/5, 'The Linux Practice\n"
                  " *   Pole' 5/5, 'Protection, Security and Virtual Machines' 4/4 and 'The\n"
                  " *   Synthesis and the Doorstep' 4/4 (whole-chapter open-and-close by RUN 42)\n"
                  " *   = 47 lessons. The OS book is CLOSED; the CS pointer moves to the next\n"
                  " *   book (database-management-systems per the index order).\n")
    m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
    if m:
        bt = bt[:m.start()] + new_status + bt[m.end():]
        print('book.ts: STATUS header refreshed (the book COMPLETE, 10-of-10, 47 lessons)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-10.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-10.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs42.py done')


if __name__ == '__main__':
    main()
