import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm604.ts — DM RUN 6 seat D stub.
 * The authored body rides the staged-saves protocol per spec-dm604.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm604: Lesson = {
  id: 'dm-connectivity-euler-and-hamilton',
  number: '6.4',
  title: "Connectivity, Euler and Hamilton",
  objectives: [
    "Define paths, circuits and connectivity, and identify cut vertices and bridges.",
    "State and prove the even-degree law for Euler circuits and the 0-or-2 law for Euler paths.",
    "Run the Konigsberg verdict from the degree census.",
    "Define Hamilton circuits and test registers with the Dirac bound.",
    "Contrast the Euler and Hamilton questions and their complexities.",
    "Trace Euler circuits and paths on the pinned registers.",
  ],
  concepts: [
    "paths, circuits, connectivity",
    "cut vertices and bridges",
    "Euler circuits and paths \u2014 the even-degree law",
    "Hamilton circuits",
    "Dirac's theorem",
    "the Konigsberg verdict",
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-representation-and-isomorphism",
    "dm-properties-and-closures",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
