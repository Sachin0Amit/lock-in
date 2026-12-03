// find-unpaired-dollars.ts — CS RUN 20 gate triage: seat 2.3 renders 4 raw
// '$' characters (dollarInText=4). Scan every RichText field of the three
// 2.3 part files for odd '$' counts (unpaired KaTeX delimiters).
import { blocks23a } from '../docs/research/dld-ch02-wip/part-dld23-a'
import { blocks23b } from '../docs/research/dld-ch02-wip/part-dld23-b'
import { blocks23c } from '../docs/research/dld-ch02-wip/part-dld23-c'
import type { Block } from '../src/data/library/types'

function scan(blocks: Block[], tag: string): void {
  const visit = (where: string, s: string): void => {
    const n = (s.match(/\$/g) ?? []).length
    if (n % 2 === 1) console.log(`ODD ${tag} :: ${where} :: ${n} dollars :: ${s.slice(0, 120)}`)
  }
  blocks.forEach((b, bi) => {
    const k = b.kind
    if (k === 'para' || k === 'heading') visit(`${k}[${bi}]`, b.text)
    else if (k === 'callout') { visit(`callout.title[${bi}]`, b.title); visit(`callout.text[${bi}]`, b.text) }
    else if (k === 'terms') b.items.forEach((t, i) => { visit(`terms.term[${bi}.${i}]`, t.term); visit(`terms.def[${bi}.${i}]`, t.def) })
    else if (k === 'equation') { visit(`equation.latex[${bi}]`, b.latex); if (b.note) visit(`equation.note[${bi}]`, b.note) }
    else if (k === 'derivation') {
      visit(`derivation.title[${bi}]`, b.title); visit(`derivation.statement[${bi}]`, b.statement)
      b.steps.forEach((s, i) => { visit(`deriv.label[${bi}.${i}]`, s.label); if (s.formula) visit(`deriv.formula[${bi}.${i}]`, s.formula); visit(`deriv.expl[${bi}.${i}]`, s.explanation) })
      visit(`deriv.result[${bi}]`, b.result)
    } else if (k === 'example') { visit(`example.title[${bi}]`, b.title); b.steps.forEach((s, i) => visit(`example.step[${bi}.${i}]`, s)); if (b.answer) visit(`example.answer[${bi}]`, b.answer) }
    else if (k === 'figure') visit(`figure.caption[${bi}]`, b.caption)
    else if (k === 'table') { if (b.caption) visit(`table.caption[${bi}]`, b.caption); b.head.forEach((h, i) => visit(`table.head[${bi}.${i}]`, h)); b.rows.forEach((r, i) => r.forEach((c, j) => visit(`table.cell[${bi}.${i}.${j}]`, c))) }
    else if (k === 'list') b.items.forEach((s, i) => visit(`list[${bi}.${i}]`, s))
    else if (k === 'quiz') b.items.forEach((it, i) => { visit(`quiz.q[${bi}.${i}]`, it.q); it.options.forEach((o, j) => visit(`quiz.opt[${bi}.${i}.${j}]`, o)); visit(`quiz.explain[${bi}.${i}]`, it.explain) })
    else if (k === 'exercises') b.sets.forEach((set, si) => set.questions.forEach((q, qi) => {
      visit(`ex.q[${bi}.${si}.${qi}]`, q.q)
      const sols: string[] = Array.isArray(q.solution) ? q.solution : [q.solution]
      sols.forEach((s, i) => visit(`ex.sol[${bi}.${si}.${qi}.${i}]`, s))
      if (q.answer) visit(`ex.answer[${bi}.${si}.${qi}]`, q.answer)
      q.figures?.forEach((f, i) => visit(`ex.figcaption[${bi}.${si}.${qi}.${i}]`, f.caption))
    }))
  })
}
scan(blocks23a, '2.3-a')
scan(blocks23b, '2.3-b')
scan(blocks23c, '2.3-c')
console.log('scan done')
