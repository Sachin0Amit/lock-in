// count43.mjs — real countLessonWords over the three seat-4.3 parts,
// replicating src/data/library/types.ts countLessonWords exactly.
import { blocks43a } from './part-alg43-a.ts'
import { blocks43b } from './part-alg43-b.ts'
import { blocks43c } from './part-alg43-c.ts'

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
function count(blocks) {
  let n = 0
  for (const b of blocks) {
    switch (b.kind) {
      case 'para':
      case 'heading':
        n += words(clean(b.text)); break
      case 'callout':
        n += words(clean(b.title)) + words(clean(b.text)); break
      case 'terms':
        for (const t of b.items) n += words(clean(t.term)) + words(clean(t.def)); break
      case 'equation':
        n += b.note ? words(clean(b.note)) : 0; break
      case 'derivation':
        n += words(clean(b.title)) + words(clean(b.statement))
        for (const s of b.steps) n += words(clean(s.label)) + words(clean(s.explanation))
        n += words(clean(b.result)); break
      case 'example':
        n += words(clean(b.title))
        for (const s of b.steps) n += words(clean(s))
        for (const f of b.figures ?? []) n += words(clean(f.caption))
        break
      case 'figure':
        n += words(clean(b.caption)); break
      case 'table':
        n += b.caption ? words(clean(b.caption)) : 0
        for (const h of b.head) n += words(clean(h))
        for (const r of b.rows) for (const c of r) n += words(clean(c))
        break
      case 'list':
        for (const i of b.items) n += words(clean(i)); break
      case 'quiz':
        for (const it of b.items) {
          n += words(clean(it.q)) + words(clean(it.explain))
          for (const o of it.options) n += words(clean(o))
        }
        break
      case 'exercises':
        for (const set of b.sets)
          for (const q of set.questions) {
            const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
            n += words(clean(q.q)) + words(clean(sol)) + (q.answer ? words(clean(q.answer)) : 0)
            for (const f of q.figures ?? []) n += words(clean(f.caption))
          }
        break
      case 'formula':
        n += words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
      case 'algorithm':
        n += words(clean(b.title))
        for (const l of b.lines) n += words(l.code) + (l.note ? words(clean(l.note)) : 0)
        n += b.note ? words(clean(b.note)) : 0
        break
    }
  }
  return n
}
const a = count(blocks43a), b = count(blocks43b), c = count(blocks43c)
console.log(`part A: ${a}`)
console.log(`part B: ${b}`)
console.log(`part C: ${c}`)
console.log(`TOTAL: ${a + b + c}`)
let figs = 0
for (const blocks of [blocks43a, blocks43b, blocks43c])
  for (const blk of blocks) {
    if (blk.kind === 'figure') figs++
    if (blk.kind === 'example') figs += (blk.figures ?? []).length
    if (blk.kind === 'exercises') for (const set of blk.sets) for (const q of set.questions) figs += (q.figures ?? []).length
  }
console.log(`figure count (body + solution): ${figs}`)
const q = blocks43c.find((x) => x.kind === 'quiz')
console.log(`quiz key: ${q.items.map((it) => it.answer).join(',')}`)
console.log(`quiz items: ${q.items.length}; options per item: ${q.items.map((it) => it.options.length).join(',')}`)
const ex = blocks43c.find((x) => x.kind === 'exercises')
for (const set of ex.sets) {
  const minSol = Math.min(...set.questions.map((q) => (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution).length))
  console.log(`set ${set.level}: ${set.questions.length} questions, min solution chars: ${minSol}`)
}
