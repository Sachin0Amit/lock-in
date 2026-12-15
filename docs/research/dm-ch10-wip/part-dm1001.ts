import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm1001.ts — DM RUN 10 seat stub (the book's closing chapter).
 * The authored body rides the staged-saves protocol per spec-dm1001.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm1001: Lesson = {
  id: 'dm-the-craft-census',
  number: '10.1',
  title: 'The Craft Census',
  concepts: [
    'which structure, which question — the census table',
    'the proof-method census — seven methods, each with its home',
    'the induction certificate',
    'the exhaustion craft (the Boolean world)',
    'the exchange argument (the MST craft)',
    'the synthesis habit: registers before laws'
  ],
  prerequisites: ['dm-finite-state-machines-without-output', 'dm-boolean-algebra-minimization'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
