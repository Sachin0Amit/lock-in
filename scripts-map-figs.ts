// Dump each ch6-10 lesson's figure sequence: for every figure (body or
// exercise-solution), print an id + the first 60 chars of the svg so we can
// map worklist file names to builder functions.
import * as m6 from './src/data/library/books/mathematics/advanced-algebra/ch-06.ts'
import * as m7 from './src/data/library/books/mathematics/advanced-algebra/ch-07.ts'
import * as m8 from './src/data/library/books/mathematics/advanced-algebra/ch-08.ts'
import * as m9 from './src/data/library/books/mathematics/advanced-algebra/ch-09.ts'
import * as m10 from './src/data/library/books/mathematics/advanced-algebra/ch-10.ts'

const chapters: Array<[string, any]> = [
  ['ch-06', (m6 as any).chapter06],
  ['ch-07', (m7 as any).chapter07],
  ['ch-08', (m8 as any).chapter08],
  ['ch-09', (m9 as any).chapter09],
  ['ch-10', (m10 as any).chapter10],
]

const wanted = new Set<string>([
  'aa-circular-and-restricted-permutations', 'aa-combinations-the-selection-count',
  'aa-distributions-and-the-classic-counting-puzzles', 'aa-the-binomial-theorem-proved',
  'aa-binomial-theorem-any-index', 'aa-binomial-applications-and-approximations',
  'aa-transformation-of-equations', 'aa-cardan-and-ferrari-the-cubic-and-quartic-solved',
  'aa-how-many-roots-degree-n-n-roots', 'aa-the-exponential-family-every-real-index',
  'aa-exponential-and-logarithmic-series', 'aa-logarithms-the-inverse-machine',
  'aa-logarithmic-and-exponential-equations', 'aa-logarithm-tables-characteristic-mantissa-and-antilogarithm',
  'aa-competition-algebra-the-advanced-craft', 'aa-the-book-in-one-page-synthesis',
  'aa-functional-equations-building-functions-from-rules', 'aa-the-synthesis-and-the-doorstep-unit-10-review',
])

for (const [chName, chapter] of chapters) {
  for (const les of chapter.lessons) {
    if (!wanted.has(les.id)) continue
    let k = 0
    const walk = (blocks: any[], where: string) => {
      for (const b of blocks || []) {
        if (b.kind === 'figure') {
          k++
          const tag = where === 'body' ? 'fig' : 'sol'
          console.log(`${chName} ${les.id} ${tag}${k} :: ${b.svg.slice(0, 90).replace(/\n/g, ' ')}`)
        }
        if (b.kind === 'exercises' && Array.isArray(b.sets)) {
          for (const set of b.sets) for (const q of set.questions || []) {
            for (const f of q.figures || []) {
              k++
              console.log(`${chName} ${les.id} sol${k} :: ${f.svg.slice(0, 90).replace(/\n/g, ' ')}`)
            }
          }
        }
      }
    }
    walk(les.blocks, 'body')
  }
}
