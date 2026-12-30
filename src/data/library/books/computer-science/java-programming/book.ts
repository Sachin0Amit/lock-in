import type { Book, Chapter } from '../../../types'

/**
 * Java Programming — the eighteenth book of the Computer Science shelf.
 *
 * STATUS: COMPLETE — 9 of 9 chapters, 38 lessons (CS RUNS 46-54,
 *   2026-12-10/11: the platform, vocabulary, objects, type
 *   machinery, robustness, library-spine, concurrency,
 *   effective-craft and synthesis chapters — the four-pole
 *   home closed whole). The DBMS book is PAUSED per the owner
 *   directive (2 of 10 chapters, ch.3 banked for its next fire).
 * 30 planned lessons, zero written. Lesson ids will use the `jav-` prefix
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): Object-Oriented Programming owns
 * the OO concepts (cross-referenced); this book owns the language and its
 * industrial ecosystem. The concurrency chapter prices the JVM discipline
 * (Operating Systems owns the theory); Effective Java\u2019s idioms and JCiP\u2019s
 * craft live HERE (their extraction home on the Drive).
 *
 * RESEARCH PHASE (2026-11-15):
 * - Drive (docs/research/CS_TOC_SURVEY.md): Core Java 12e vols 1+2 (cs-10
 *   — the full vol-1 chapter-level TOC extracted), Thinking in Java 4e
 *   (cs-29 — the WHY pole), Effective Java 3e (cs-18 — items census),
 *   Java Concurrency in Practice (cs-24 — the full 16-chapter arc).
 *   Four poles, one book.
 * - Syllabus audit: the standard university Java arcs + the industrial
 *   certification registers.
 * - Exam types: predict-the-output (inheritance, generics, exceptions) +
 *   find-the-bug (equality, concurrency races).
 * - EXAM-TOPIC COVERAGE PASS (2026-11-15, owner directive: "make sure
 *   those exams topics are to be covered in the books see if any topics
 *   is missing in cs books"): the AP CS A unit census audited — the selection/iteration, 2D-arrays and searching/sorting/recursion lessons added to the fundamental structures. The routing/verdict record is
 *   docs/research/CS_EXAM_TOPIC_LEDGER.md; the standing gate is
 *   scripts/verify-cs-exam-coverage.ts.
 */
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'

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
]

export const javaProgramming: Book = {
  id: 'java-programming',
  title: 'Java Programming',
  subtitle: 'The platform that runs the enterprise — from the JVM contract to the concurrency craft',
  discipline: 'computer-science',
  level: 'First Java course → industrial Java fluency',
  description:
    'Four Java guides sit on one shelf, all Drive-extracted for you. Core Java walks the whole reference arc. Thinking in Java asks WHY each choice was made. Effective Java teaches the idioms of the pros. Java Concurrency in Practice polishes the hardest craft. The book opens with the JVM\u2019s contract and the design bets it priced. Then come the fundamental structures — the primitives/references two-worlds lesson. Then objects, where equals/hashCode are PROVED inseparable and records keep them short. Then the type machinery — inheritance, interfaces, and generics\u2019 type-erasure honesty. Robustness brings exceptions, IO and the annotation wiring layer. The collections and streams census lays out the library spine. Concurrency prices atomicity/visibility on a broken counter, walks the memory model\u2019s happens-before, seals immutability\u2019s escapes, and hands the work to executors. The close is the effective-idiom craft. Cross-references Object-Oriented Programming (concepts), Operating Systems (concurrency theory) and Data Structures; hands off to Backend Engineering\u2019s server ecosystem.',
  status: 'complete',
  accent: ['#ea580c', '#c2410c'],
  chapters,
}
