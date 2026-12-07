/** Quick probe: dump candidate anchor strings + banked keys for 6.R. */
import { chapter6 } from '../src/data/library/books/computer-science/digital-logic-design/ch-06'
import { countLessonWords, type Block } from '../src/data/library/types'
import { readFileSync, globSync } from 'node:fs'
export {}

function textsOf(blocks: Block[]): string[] {
  const out: string[] = []
  const push = (s: string | undefined) => { if (s !== undefined) out.push(s) }
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': push(b.text); break
      case 'callout': push(b.title); push(b.text); break
      case 'terms': b.items.forEach((t) => { push(t.term); push(t.def) }); break
      case 'equation': push(b.note); break
      case 'derivation': push(b.title); push(b.statement); b.steps.forEach((s) => { push(s.label); push(s.formula); push(s.explanation) }); push(b.result); break
      case 'example': push(b.title); b.steps.forEach((s) => push(s)); push(b.answer); break
      case 'figure': push(b.caption); break
      case 'table': push(b.caption); b.head.forEach((h) => push(h)); b.rows.forEach((r) => r.forEach((c) => push(c))); break
      case 'list': b.items.forEach((s) => push(s)); break
      case 'quiz': b.items.forEach((it) => { push(it.q); it.options.forEach((o) => push(o)); push(it.explain) }); break
      case 'exercises': b.sets.forEach((st) => st.questions.forEach((q) => { push(q.q); push(q.answer); q.solution.forEach((s) => push(s)); (q.figures ?? []).forEach((f) => push(f.caption)) })); break
      case 'formula': push(b.name); push(b.note); break
      case 'algorithm': push(b.title); push(b.note); break
    }
  }
  return out
}

const l61 = chapter6.lessons.find((l) => l.number === '6.1')!
const l63 = chapter6.lessons.find((l) => l.number === '6.3')!
const a61 = textsOf(l61.blocks).join('\n')
const a63 = textsOf(l63.blocks).join('\n')
console.log('6.1 has "1, 0, 1, 0, 1":', a61.includes('1, 0, 1, 0, 1'))
console.log('6.1 has "1,0,1,0,1":', a61.includes('1,0,1,0,1'))
console.log('6.1 has "race":', a61.includes('race'))
console.log('6.1 has "forbidden":', a61.includes('forbidden'))
console.log('6.3 has "420":', a63.includes('420'))
console.log('6.3 has "refinement":', a63.includes('refinement'))
console.log('6.3 has "equivalent":', a63.includes('equivalent'))
console.log('6.3 has "one-literal":', a63.includes('one-literal'))

// banked tuples
const bankedFiles = [
  ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[12345].ts'),
  ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
  ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
]
const banked: string[] = []
for (const f of bankedFiles) {
  const t = readFileSync(f, 'utf8')
  const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
  for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
}
console.log('banked count:', banked.length)
const taken = new Set(banked)
for (const cand of ['4,2,0,1,3', '1,0,3,4,2', '4,1,3,0,2', '0,3,4,1,2', '3,0,1,4,2']) {
  if (!taken.has(cand)) console.log('FRESH candidate for 6.R:', cand)
}
