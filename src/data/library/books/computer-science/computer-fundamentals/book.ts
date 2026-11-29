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
  subtitle: 'The machine from zero — hardware, software and the vocabulary of computing',
  discipline: 'computer-science',
  level: 'Absolute beginner → comfortable computer literacy',
  description:
    'The zero-rung entry to the Computer Science shelf (its Foundation Mathematics). The information processing cycle priced on real machines; a census of hardware from desktops to embedded chips; interacting with computers — input and output devices and the first usability instincts; data representation as a first meeting (bits, codes, text/image/sound) that hands its theory to Arithmetic and Number Systems and Digital Logic Design; inside the box — motherboard, processor named honestly, the first memory hierarchy; the software families and the manager layer that Operating Systems will theorize; the network idea that Computer Networks takes over; files and digital space; and the synthesis with user-level security. Cross-references every core CS book as its doorstep; no prior knowledge assumed.',
  status: 'complete',
  accent: ['#0f766e', '#115e59'],
  chapters,
}
