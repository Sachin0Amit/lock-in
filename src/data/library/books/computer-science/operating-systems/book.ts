import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'

/**
 * Operating Systems — the ninth book of the Computer Science shelf.
 *
 * STATUS: chapters 1-6 COMPLETE (CS RUNS 23 + 34-38, 2026-12-04 to
 *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and
 *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,
 *   'Deadlocks' 5/5 and 'Memory Management' 5/5 (whole-chapter
 *   open-and-close by RUN 38) = 29 lessons. Chapter 7 'File Systems
 *   and I/O' is next per the CS pointer.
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
  {
    number: 7,
    slug: 'file-systems-and-io',
    title: 'File Systems and I/O',
    summary:
      'The durable half of the manager: files and their metadata (the inode census), directory structures, allocation methods (contiguous, linked, indexed — the FAT/ext echo), the page cache and the write path, disk scheduling\u2019s small census, and the file-system implementation trilogy journaling pays for.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Files, Metadata and the Inode Census',
      'Allocation Methods and Directories',
      'The Write Path and Disk Scheduling',
      'The Durability Ledger: Journaling and Recovery',
      'Unit 7 Completion Review',
    ],
  },
  {
    number: 8,
    slug: 'the-linux-practice-pole',
    title: 'The Linux Practice Pole',
    summary:
      'The manager touched by hand (the How-Linux-Works/TLPI arc): the command line and the directory hierarchy, devices as files, the signals discipline and IPC census (pipes, FIFOs, sockets — the local family), the shell as the user\u2019s lever into the kernel\u2019s services, and the other pole the syllabi name — Windows\u2019s design principles and system components (the registry, NTFS, terminal services and fast user switching, its networking stack) priced as the same discipline in a different dress.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Hierarchy and the Shell Lever',
      'Devices as Files',
      'Signals and the Local IPC Census',
      'The Windows Pole: Registry, NTFS, Terminal Services',
    ],
  },
  {
    number: 9,
    slug: 'protection-security-and-vms',
    title: 'Protection, Security and Virtual Machines',
    summary:
      'The manager as guard: protection domains and access matrices, the security mechanism census (the Cybersecurity cross-reference declared), and virtual machines as the manager managed (hypervisors and the container census — the modern deployment echo handed to Cloud Computing).',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Protection Domains and Access Matrices',
      'The Security Mechanism Census',
      'Virtual Machines: the Manager Managed',
    ],
  },
  {
    number: 10,
    slug: 'the-synthesis-and-the-doorstep',
    title: 'The Synthesis and the Doorstep',
    summary:
      'The manager on one page (from boot to file with the mechanisms beside), the craft census (Gantt traces, banker\u2019s tables, fault arithmetic at gate-exam level), and the doorsteps — Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies (Linux itself, named) continue on the Drive.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Manager on One Page',
      'The Craft Census',
      'The Doorsteps: Distributed and Cloud',
    ],
  },
]

export const operatingSystems: Book = {
  id: 'operating-systems',
  title: 'Operating Systems',
  subtitle: 'The manager layer — processes, memory, files and the machine\u2019s illusions',
  discipline: 'computer-science',
  level: 'First OS course → the systems-programmer doorstep',
  description:
    'The CS shelf\u2019s manager-theory home on three poles (Silberschatz theory, How Linux Works practice, TLPI systems programming). What an OS is and its trust boundary; processes and threads with fork/exec; CPU scheduling with Gantt arithmetic and multilevel feedback; synchronization — races computed, semaphores traced, monitors and the classic problems solved; deadlocks with the Banker\u2019s algorithm worked; memory from contiguous allocation through paging to virtual memory and the replacement census with thrashing; file systems and I/O with the inode and write paths; the Linux practice pole — hierarchy, devices, signals and IPC; protection, security and virtual machines; and the synthesis map. Cross-references Computer Organization and Architecture (the machine beneath) and Java Programming\u2019s concurrency craft; hands off to Distributed Systems and Cloud Computing.',
  status: 'in-progress',
  accent: ['#0369a1', '#075985'],
  chapters,
}
