import type { Book, Chapter } from '../../../types'
import { chapter01 } from './ch-01'
import { chapter02 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'

/**
 * Computer Fundamentals — the first book of the Computer Science shelf
 * (the shelf's own 'Foundation Mathematics').
 *
 * STATUS: chapters 1-7 COMPLETE (34 written lessons: ch.1 4, ch.2 4,
 * ch.3 9, ch.4 5, ch.5 4 by CS RUN 10, ch.6 4 by CS RUN 11, ch.7 4 by
 * CS RUN 14 — 7.1 'File Management: Files, Folders and the Desktop
 * Metaphor', 7.2 'File Formats: the Extension Contracts', 7.3
 * 'Managing and Protecting Your Digital Space' + the 7.R review, the
 * whole-chapter cadence honored in ONE first-wave swarm, 2026-11-29),
 * chapter 8 planned (3 planned body lessons + its unit review). */
const chapters: Chapter[] = [
  chapter01,
  chapter02,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  {
    number: 8,
    slug: 'the-synthesis-and-the-doorstep',
    title: 'The Synthesis and the Doorstep',
    summary:
      'The closing synthesis: security basics every user must own (threats, passwords, backups — the theory lives in Cybersecurity), the computer in society (work, privacy, AI named honestly as the doorstep of the AI family), the whole-machine map from cycle to cloud, and the shelf\u2019s roadmap — which door opens next for this reader.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Security Basics for Every User',
      'The Computer in Society: an Honest Look',
      'The Whole-Machine Map and the Shelf Doorstep',
    ],
  },
]

export const computerFundamentals: Book = {
  id: 'computer-fundamentals',
  title: 'Computer Fundamentals',
  subtitle: 'The machine from zero — hardware, software and the vocabulary of computing',
  discipline: 'computer-science',
  level: 'Absolute beginner → comfortable computer literacy',
  description:
    'The zero-rung entry to the Computer Science shelf (its Foundation Mathematics). The information processing cycle priced on real machines; a census of hardware from desktops to embedded chips; interacting with computers — input and output devices and the first usability instincts; data representation as a first meeting (bits, codes, text/image/sound) that hands its theory to Arithmetic and Number Systems and Digital Logic Design; inside the box — motherboard, processor named honestly, the first memory hierarchy; the software families and the manager layer that Operating Systems will theorize; the network idea that Computer Networks takes over; files and digital space; and the synthesis with user-level security. Cross-references every core CS book as its doorstep; no prior knowledge assumed.',
  status: 'in-progress',
  accent: ['#0f766e', '#115e59'],
  chapters,
}
