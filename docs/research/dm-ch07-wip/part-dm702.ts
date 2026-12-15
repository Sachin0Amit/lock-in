import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm702.ts — DM RUN 7 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm702.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm702: Lesson = {
  id: 'dm-traversals-and-applications',
  number: '7.2',
  title: 'Traversals and Applications',
  concepts: [
    'preorder, inorder, postorder',
    'the expression tree and postfix notation',
    'decision trees and the height bound',
    'binary search trees',
    'the prefix property and codes',
    'the traversal census — which order answers which question',
  ],
  prerequisites: ['dm-rooted-and-binary-trees', 'dm-recursive-algorithms-and-their-correctness'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
