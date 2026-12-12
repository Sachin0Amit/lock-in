import { chapter9 } from './ch-09'
import { chapter8 } from './ch-08'
import { chapter7 } from './ch-07'
import { chapter6 } from './ch-06'
import { chapter5 } from './ch-05'
import { chapter4 } from './ch-04'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import type { Book, Chapter } from '../../../types'

/**
 * Data Structures — the fifth book of the Computer Science shelf.
 *
 * STATUS: COMPLETE — all 9 chapters, 40 lessons ('The Organisation of Data'
 *   through 'The Synthesis and the Doorstep' — CS RUN 64, 2026-12-12, the
 *   book closed under the owner directive 'pause dbms and start authoring
 *   data structure book and finish it completely'). Lesson ids use the `ds-`
 *   prefix (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): the Mathematics shelf's
 * Discrete Mathematics (Rosen 8e) owns sets/relations/graph theory as
 * mathematics — cross-referenced, never duplicated; this book is the
 * engineering of structures in memory. Algorithms owns the algorithm
 * families that ride these structures (red-black trees live there);
 * Database Management Systems owns the disk-scale structures (B+ trees).
 *
 * RESEARCH PHASE (2026-11-15):
 * - Drive (docs/research/CS_TOC_SURVEY.md): CLRS ch. 10-14 (elementary
 *   structures, hash tables, BSTs, red-black, augmenting) + Sedgewick &
 *   Wayne (bags/queues/stacks, union-find, symbol tables, tries) +
 *   Skiena ch. 3 (contiguous vs linked, containers, dictionaries,
 *   priority queues, hashing, specialized structures) — all extracted.
 * - Web-checked 2026-11-15: the standard standalone DS course arcs
 *   (linked-list craft, AVL balance, sparse matrices).
 * - Syllabus audit: GATE CSE Section 4 'Programming and Data Structures'
 *   — arrays, stacks, queues, linked lists, trees, BSTs, heaps — the
 *   exact roster of chapters 2-6 here.
 * - Exam types: GATE-style tracing MCQs (postfix, rotations) +
 *   university implementation sets.
 * - EXAM-TOPIC COVERAGE PASS (2026-11-15, owner directive: "make sure
 *   those exams topics are to be covered in the books see if any topics
 *   is missing in cs books"): the CUET 308 B1 + UGC NET Unit 7 + Cambridge
 *   9618 lines audited against this plan — two planned lessons added
 *   (threaded binary trees, external B/B+/B* balance) and the stack/queue
 *   lessons renamed to carry LIFO/PUSH/POP, FIFO/deque and the
 *   infix/prefix/postfix vocabulary by name. Routing/verdict record:
 *   docs/research/CS_EXAM_TOPIC_LEDGER.md; standing gate:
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
]

export const dataStructures: Book = {
  id: 'data-structures',
  title: 'Data Structures',
  subtitle: 'Organisation as an engineering discipline — the structures algorithms ride',
  discipline: 'computer-science',
  level: 'First data-structures course → structure-choice fluency',
  description:
    'The engineering home for organising data in memory. The ADT contract; arrays and their address arithmetic; the linked idea with its pointer craft and the polynomial/sparse application census; the stack and queue families with expression/call/frontier applications; trees — traversals, BSTs, the deletion craft and AVL\u2019s balance; heaps and priority queues with sift and build-heap; hash tables — functions, chaining versus probing, load-factor arithmetic; graphs\u2019 representation census with DFS/BFS and union-find; and the synthesis map with costs. Cross-references Discrete Mathematics (the graph/set theory) and Algorithms (the families that ride these structures — red-black trees live there); hands off to Database Management Systems for the disk-scale structures.',
  status: 'complete',
  accent: ['#7c3aed', '#5b21b6'],
  chapters,
}
