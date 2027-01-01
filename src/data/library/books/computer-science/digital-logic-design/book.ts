import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'
import { chapter10 } from './ch-10'

/**
 * Digital Logic Design — the second book of the Computer Science shelf.
 *
 * STATUS: BOOK COMPLETE (CS RUNS 16-33, 2026-12-01 to 2026-12-08) —
 *   all 10 chapters written: 'Binary Systems' 8/8, 'Boolean Algebra
 *   and Logic Gates' 5/5, 'Simplification of Boolean Functions' 5/5,
 *   'Combinational Design' 6/6, 'Combinational MSI and LSI Blocks'
 *   6/6, 'Sequential Logic' 5/5, 'Registers, Counters and the
 *   Memory Unit' 6/6, 'Asynchronous and Pulse-Mode Circuits' 4/4,
 *   'Programmable and Modern Logic' 4/4 and 'The Synthesis and
 *   the Doorstep' 3/3 = 52 lessons, ~430k words. The book is
 *   CLOSED; operating-systems ch.2 is next per the CS pointer.
 * OWNER HOLD RELEASED (directive 2026-12-04 'resume the digital logic book'):
 *   DLD authoring RESUMED at ch.4, CLOSED COMPLETE 6/6 by CS RUN 24 in the
 *   same fire; the operating-systems book (ch.1 closed by RUN 23) stays
 *   OPEN and rides the next owner directive.
 * 40 planned lessons, zero written. Lesson ids will use the `dld-` prefix
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): this book absorbs the backlog's
 * 'Digital Electronics' and 'Boolean Algebra and Logic Gates' lines — one
 * Mano arc, honestly merged (recorded in SUBJECT_BACKLOG.md). The
 * proof-theory side of logic belongs to Mathematical Logic on the
 * Mathematics shelf (cross-reference); number systems theory to Arithmetic
 * and Number Systems. It hands off to Computer Organization and
 * Architecture at register-level design.
 *
 * RESEARCH PHASE (2026-11-15):
 * - Drive (docs/research/CS_TOC_SURVEY.md): M. Morris Mano, 'Digital
 *   Logic and Computer Design' (cs-14, full chapter-level TOC extracted —
 *   binary systems, Boolean algebra and logic gates, simplification incl.
 *   the map and tabulation methods, combinational design, MSI/LSI blocks,
 *   sequential logic, registers/counters/memory). A second identical Mano
 *   copy on the Drive was skipped as a same-arc duplicate (honest note).
 * - Web-checked 2026-11-15: the standard university DLD course arcs
 *   (asynchronous circuits, HDL/FPGA modern chapters).
 * - Syllabus audit: GATE CSE Section 2 'Digital Logic' — number
 *   representation, combinational and sequential circuits, minimization,
 *   the exact topics of chapters 2-7 here.
 * - Exam types: gate-style numerical MCQs (K-map groupings, counters,
 *   timing) + university problem sets.
 * - EXAM-TOPIC COVERAGE PASS (2026-11-15, owner directive: "make sure
 *   those exams topics are to be covered in the books see if any topics
 *   is missing in cs books"): the GATE S2 + UGC NET Unit 2 lines audited — three planned lessons added (floating-point representation, error detection with parity/Hamming, the multiplication-and-division shift discipline). The routing/verdict record is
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

export const digitalLogicDesign: Book = {
  id: 'digital-logic-design',
  title: 'Digital Logic Design',
  subtitle: 'From switching algebra to machines that remember — the gates under everything',
  discipline: 'computer-science',
  level: 'First serious digital-electronics course → register-level design readiness',
  description:
    'Start with a wire that can say one of two things, and learn to build a computer with it — that is this book, told plain. Meet the two levels (binary numbers and codes), the laws the wires obey (Boolean algebra, from the axioms to duality), and the map that shrinks any circuit to its cheapest shape (Karnaugh maps, NAND/NOR, don\u2019t-cares, Quine-McCluskey). Then watch the little machines assemble: adders and converters, decoders, multiplexers, ROM and PLA; flip-flops that remember; counters that hop their rings; registers and the memory unit; the honest audit of what happens when the clock leaves the room; and the modern ladder to HDLs and FPGAs. At the end stands the doorstep machine — a real stored-program computer of thirty-five flip-flops you can count on one page. Cross-references Arithmetic and Number Systems (number theory), Mathematical Logic (proof theory) and hands off to Computer Organization and Architecture at register-level design.',
  status: 'complete',
  accent: ['#b91c1c', '#7f1d1d'],
  chapters,
}
