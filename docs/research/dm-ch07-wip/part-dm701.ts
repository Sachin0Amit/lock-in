import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm701.ts — DM RUN 7 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm701.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm701: Lesson = {
  id: 'dm-rooted-and-binary-trees',
  number: '7.1',
  title: 'Rooted and Binary Trees',
  concepts: [
    'the tree — connected and acyclic',
    'root, parent, child, ancestor, descendant, level, height',
    'the m-ary and binary trees',
    'the full and complete registers',
    'the counting laws — leaves, levels, i and l',
    "Cayley's n^(n−2) named forward",
  ],
  prerequisites: ['dm-graphs-and-their-vocabulary', 'dm-connectivity-euler-and-hamilton'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
