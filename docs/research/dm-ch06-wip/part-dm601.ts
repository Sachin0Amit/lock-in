import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm601.ts — DM RUN 6 seat A stub.
 * The authored body rides the staged-saves protocol per spec-dm601.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm601: Lesson = {
  id: 'dm-graphs-and-their-vocabulary',
  number: '6.1',
  title: "Graphs and Their Vocabulary",
  objectives: [
    "Define a graph as a vertex set with an edge set, and read the friendship register drawn as a picture.",
    "State and prove the handshake lemma, and apply its odd-vertex corollary.",
    "Compute degrees and degree sequences, and count edges of the special families.",
    "Distinguish simple graphs, multigraphs, null and trivial registers.",
    "Define subgraphs and count labelled graphs with the census mindset.",
    "Name the model worlds \u2014 social, road, web, dependency, molecular \u2014 and the CS shelf that consumes them.",
  ],
  concepts: [
    "graph, vertex, edge",
    "the handshake lemma",
    "degree and degree sequence",
    "the special families \u2014 complete, cycle, wheel, cube, bipartite",
    "simple versus multigraph",
    "subgraph and the census mindset",
  ],
  prerequisites: [
    "dm-the-discrete-viewpoint",
    "dm-sets-functions-and-sequences-at-work",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
