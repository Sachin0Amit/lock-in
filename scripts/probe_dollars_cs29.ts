/** Find which RichText fields of 6.3/6.R produce literal $ in rendered output.
 * A paired $...$ span renders via KaTeX and leaves no $; a field whose dollar
 * count is EVEN but where the $s are not adjacent KaTeX spans (e.g. a single
 * word containing $x$y$ patterns) can still leak. We look for: fields with
 * $ followed by whitespace/newline (KaTeX won't span those), $$ pairs, and
 * fields where $ count is odd (should have been caught). */
import { chapter6 } from '../src/data/library/books/computer-science/digital-logic-design/ch-06'
import type { Block } from '../src/data/library/types'
export {}

function walk(blocks: Block[], path: string, visit: (path: string, s: string) => void) {
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': visit(path + '/' + b.kind, b.text); break
      case 'callout': visit(path + '/callout:' + b.title, b.title); visit(path + '/callout-text', b.text); break
      case 'terms': b.items.forEach((t, i) => { visit(path + `/term${i}`, t.term); visit(path + `/termdef${i}`, t.def) }); break
      case 'equation': if (b.note) visit(path + '/eqnote', b.note); break
      case 'derivation': visit(path + '/der:' + b.title, b.title); visit(path + '/der-stmt', b.statement); b.steps.forEach((s, i) => { visit(path + `/der-step${i}-label`, s.label); if (s.formula !== undefined) visit(path + `/der-step${i}-formula`, s.formula); visit(path + `/der-step${i}-expl`, s.explanation) }); visit(path + '/der-result', b.result); break
      case 'example': visit(path + '/ex:' + b.title, b.title); b.steps.forEach((s, i) => visit(path + `/ex-step${i}`, s)); if (b.answer) visit(path + '/ex-answer', b.answer); break
      case 'figure': visit(path + '/fig-caption', b.caption); break
      case 'table': if (b.caption) visit(path + '/tbl:' + b.caption, b.caption); b.head.forEach((h, i) => visit(path + `/tbl-head${i}`, h)); b.rows.forEach((r, i) => r.forEach((c, j) => visit(path + `/tbl-r${i}c${j}`, c))); break
      case 'list': b.items.forEach((s, i) => visit(path + `/list${i}`, s)); break
      case 'quiz': b.items.forEach((it, i) => { visit(path + `/quiz-q${i}`, it.q); it.options.forEach((o, k) => visit(path + `/quiz-q${i}o${k}`, o)); visit(path + `/quiz-q${i}-expl`, it.explain) }); break
      case 'exercises': b.sets.forEach((st, si) => st.questions.forEach((q, qi) => { visit(path + `/exr${si}-${qi}-q`, q.q); if (q.answer) visit(path + `/exr${si}-${qi}-ans`, q.answer); q.solution.forEach((s, k) => visit(path + `/exr${si}-${qi}-sol${k}`, s)); (q.figures ?? []).forEach((f, k) => visit(path + `/exr${si}-${qi}-fig${k}`, f.caption)) })); break
      case 'formula': visit(path + '/formula:' + b.name, b.name); if (b.note) visit(path + '/formula-note', b.note); break
      case 'algorithm': visit(path + '/alg:' + b.title, b.title); if (b.note) visit(path + '/alg-note', b.note); break
    }
  }
}

const suspects = [chapter6.lessons.find((l) => l.number === '6.3')!, chapter6.lessons.find((l) => l.number === '6.R')!]
for (const l of suspects) {
  walk(l.blocks, l.number, (path, s) => {
    const dollars = (s.match(/\$/g) ?? []).length
    if (dollars % 2 !== 0) console.log(l.number, 'ODD-DOLLARS', path, '::', s.slice(0, 100))
    // $ followed by space or line-end, or preceded by space then $ at end — KaTeX may not pair across such patterns
    const m = s.match(/\$[^$]*$/)
    if (m && !/\$[^$]+\$/.test(m[0]) === false) { /* trailing single check below */ }
    if (/[^\\]\$\s/.test(s) || /\s\$[^$]*$/.test(s)) console.log(l.number, 'SPACE-ADJACENT-$', path, '::', s.slice(0, 120))
    if (s.includes('$$')) console.log(l.number, 'DOUBLE-DOLLAR', path, '::', s.slice(0, 100))
    if (/\\\$/g.test(s)) console.log(l.number, 'ESCAPED-DOLLAR', path, '::', s.slice(0, 100))
  })
}
console.log('scan done')
