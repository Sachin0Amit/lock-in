import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm602.ts — DM RUN 6 seat B stub.
 * The authored body rides the staged-saves protocol per spec-dm602.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm602: Lesson = {
  id: 'dm-representation-and-isomorphism',
  number: '6.2',
  title: "Representation and Isomorphism",
  objectives: [
    "Represent a graph three ways \u2014 adjacency list, adjacency matrix, incidence matrix \u2014 and say which storage fits which job.",
    "Compute matrix powers and read the n-walk census they count.",
    "Define isomorphism as relabelling, and test candidate pairs.",
    "Run the seven invariants on the classic C6 vs C3+C3 pair.",
    "Explain the method honest limit: invariants refute, never confirm.",
    "Connect the adjacency product to Linear Algebra by name, never re-taught.",
  ],
  concepts: [
    "adjacency list",
    "adjacency matrix",
    "incidence matrix",
    "matrix powers count walks",
    "isomorphism as relabelling",
    "invariants",
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "aa-matrices-the-rectangular-census",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
