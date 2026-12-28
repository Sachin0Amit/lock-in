import type { Book, Chapter } from '../../../types'
import { chapter01 } from './ch-01'
import { chapter02 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'

/**
 * Computer Fundamentals — the first book of the Computer Science shelf
 * (the shelf's own 'Foundation Mathematics').
 *
 * STATUS: BOOK COMPLETE (CS RUN 15, 2026-11-29) — all 8 chapters, 38
 * written lessons (ch.1 4, ch.2 4, ch.3 9, ch.4 5, ch.5 4, ch.6 4,
 * ch.7 4, ch.8 4: 8.1 'Security Basics for Every User', 8.2 'The
 * Computer in Society: an Honest Look', 8.3 'The Whole-Machine Map and
 * the Shelf Doorstep' + the 8.R review, closed whole in ONE swarm —
 * the CS shelf's first book done; the next registry book is
 * digital-logic-design). */
const chapters: Chapter[] = [
  chapter01,
  chapter02,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
]

export const computerFundamentals: Book = {
  id: 'computer-fundamentals',
  title: 'Computer Fundamentals',
  subtitle: 'The machine from zero — hardware, software and the words of computing, told to a five-year-old',
  discipline: 'computer-science',
  level: 'Absolute beginner → comfortable computer literacy',
  description:
    'This is the first book on the Computer Science shelf. It is the shelf\'s Foundation Mathematics, and it starts from zero: no prior knowledge is assumed. You meet the machine as a helper that takes input, works on it, keeps it, and shows it back — the information processing cycle priced on real machines. Then you look inside the box: the motherboard city, the processor named honestly, memory as a school bag. You learn how a machine counts (bits and codes) — the deep math waits in Arithmetic and Number Systems, the circuit math in Digital Logic Design. You meet the software families, the wires that join computers (Computer Networks takes over later), your own files and folders, and how to stay safe. The book closes with one whole-machine map you can redraw from memory — and a corridor of doors, one for every book on the shelf.',
  status: 'complete',
  accent: ['#0f766e', '#115e59'],
  chapters,
}
