import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'
import { chapter10 } from './ch-10'
import { chapter7 } from './ch-07'
import { chapter6 } from './ch-06'

/**
 * Operating Systems — the ninth book of the Computer Science shelf.
 *
 * STATUS: the book COMPLETE — all 10 chapters (CS RUNS 23 + 34-42,
 *   2026-12-04 to 2026-12-09): 'What an Operating System Is' 5/5, 'Processes and
 *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5, 'Deadlocks' 5/5,
 *   'Memory Management' 5/5, 'File Systems and I/O' 5/5, 'The Linux Practice
 *   Pole' 5/5, 'Protection, Security and Virtual Machines' 4/4 and 'The
 *   Synthesis and the Doorstep' 4/4 (whole-chapter open-and-close by RUN 42)
 *   = 47 lessons. The OS book is CLOSED; the CS pointer moves to the next
 *   book (database-management-systems per the index order).
 * 35 planned lessons, zero written. Lesson ids will use the `os-` prefix
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): COA owns the machine; this book
 * owns the machine's manager. The Java-side of concurrency (JCiP) belongs
 * to Java Programming (cross-reference); distributed coordination belongs
 * to Distributed Systems; Linux systems-programming craft is this book's
 * practice pole (TLPI) with its own arc inside.
 *
 * RESEARCH PHASE (2026-11-15):
 * - Drive (docs/research/CS_TOC_SURVEY.md): Silberschatz OSC 10e (cs-02 —
 *   the 21-chapter roster from the extracted preface map), How Linux
 *   Works 3e (cs-21 — the superuser tour, publisher TOC web-checked
 *   against the extraction), TLPI (cs-28 — the 65-chapter systems
 *   programming catalog).
 * - Web-checked 2026-11-15: GATE CSE Section 8 — processes, threads,
 *   CPU scheduling, synchronization, deadlock, memory management (paging
 *   and virtual memory), file systems — the chapters 2-7 roster exactly.
 * - Exam types: GATE numerical + MCQ (scheduling tables, banker's
 *   algorithm, page-fault arithmetic, fork counting) + OSC problem sets.
 * - EXAM-TOPIC COVERAGE PASS (2026-11-15, owner directive: "make sure
 *   those exams topics are to be covered in the books see if any topics
 *   is missing in cs books"): the UGC NET CS&A Unit 5 lines audited — the system-call lesson renamed to carry the name, thread libraries/implicit threading added, and the Windows practice pole added. The routing/verdict record is
 *   docs/research/CS_EXAM_TOPIC_LEDGER.md; the standing gate is
 *   scripts/verify-cs-exam-coverage.ts.
 */
const chapters: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
]

export const operatingSystems: Book = {
  id: 'operating-systems',
  title: 'Operating Systems',
  subtitle: 'The manager layer — processes, memory, files and the machine\u2019s illusions',
  discipline: 'computer-science',
  level: 'First OS course → the systems-programmer doorstep',
  description:
    'The CS shelf\u2019s manager-theory home on three poles (Silberschatz theory, How Linux Works practice, TLPI systems programming) \u2014 told now in little words. The manager is a maker of illusions: it sells every program the exclusive machine, endless memory and durable named files, and keeps each promise alive over honest, shared hardware. Meet the manager layer and its guarded door (system calls); processes and threads with fork/exec (one call, two returns); CPU scheduling with Gantt arithmetic (one swing, a line of children, a sand timer); synchronization \u2014 races computed on a real counter, semaphores and locks traced, monitors and the classic problems solved honestly; deadlocks \u2014 four conditions, the resource-allocation graph\u2019s ring test, the Banker\u2019s algorithm worked like a careful bank; memory from contiguous shoe boxes through paging\u2019s translation walk to virtual memory, the replacement census and thrashing; file systems and I/O with the inode\u2019s card and the durability ledger\u2019s promise note; the Linux practice pole \u2014 one tree from the root down, devices as files, signals as doorbells, pipes and sockets; protection, security and virtual machines \u2014 the castle of round walls, the chess-clock trojan, the babysitter for whole computers; and the synthesis map that walks one command through every station. Cross-references Computer Organization and Architecture (the machine beneath) and Java Programming\u2019s concurrency craft; hands off to Distributed Systems and Cloud Computing \u2014 the next doorsteps.',
  status: 'complete',
  accent: ['#0369a1', '#075985'],
  chapters,
}
