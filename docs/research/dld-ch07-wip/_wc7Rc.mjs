import { createJiti } from 'jiti'
import * as url from 'node:url'
import * as fs from 'node:fs'

const PATH = '/home/z/my-project/docs/research/dld-ch07-wip/part-dld7R-c.ts'
const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL(PATH).href)
const blocks = mod.blocks7Rc
console.log('blocks:', blocks.length, '| builder export:', typeof mod.dld7RScheduleSvg)

// ---- word count (engine countLessonWords logic) ----
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
const report = []
for (const b of blocks) {
  let c = 0
  switch (b.kind) {
    case 'para': case 'heading': c = words(clean(b.text)); break
    case 'callout': c = words(clean(b.title)) + words(clean(b.text)); break
    case 'terms': for (const t of b.items) c += words(clean(t.term)) + words(clean(t.def)); break
    case 'equation': c = b.note ? words(clean(b.note)) : 0; break
    case 'derivation':
      c = words(clean(b.title)) + words(clean(b.statement))
      for (const s of b.steps) c += words(clean(s.label)) + words(clean(s.explanation))
      c += words(clean(b.result)); break
    case 'example':
      c = words(clean(b.title))
      for (const s of b.steps) c += words(clean(s))
      for (const f of b.figures ?? []) c += words(clean(f.caption))
      if (b.answer) c += words(clean(b.answer)); break
    case 'figure': c = words(clean(b.caption)); break
    case 'formula': c = words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
    case 'table':
      c = b.caption ? words(clean(b.caption)) : 0
      for (const h of b.head) c += words(clean(h))
      for (const r of b.rows) for (const cell of r) c += words(clean(cell)); break
    case 'list': for (const i of b.items) c += words(clean(i)); break
    case 'quiz':
      for (const it of b.items) { c += words(clean(it.q)) + words(clean(it.explain)); for (const o of it.options) c += words(clean(o)) } break
    case 'exercises':
      for (const set of b.sets) for (const q of set.questions) {
        const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
        c += words(clean(q.q)) + words(clean(sol)) + (q.answer ? words(clean(q.answer)) : 0)
        for (const f of q.figures ?? []) c += words(clean(f.caption))
      } break
  }
  report.push(`${b.kind.padEnd(11)} ${String(c).padStart(4)}  ${(b.title || b.text || (b.caption || '')).slice(0, 56)}`)
  n += c
}
console.log(report.join('\n'))
console.log('---- TOTAL COUNTED WORDS:', n, '(floor 2500)')

// ---- machine self-gate ----
const src = fs.readFileSync(PATH, 'utf8')
const blocksSrc = src.slice(src.indexOf('export const blocks7Rc'))
const rich = []
for (const b of blocks) {
  const push = (label, s) => { if (typeof s === 'string') rich.push([label, s]) }
  if (b.text) push(b.kind + '.text', b.text)
  if (b.title) push(b.kind + '.title', b.title)
  if (b.caption) push(b.kind + '.caption', b.caption)
  if (b.note) push(b.kind + '.note', b.note)
  if (b.statement) push('derivation.statement', b.statement)
  if (b.result) push('derivation.result', b.result)
  for (const s of b.steps ?? []) {
    if (typeof s === 'string') push('example.step', s)
    else { push('derivation.label', s.label); push('derivation.explanation', s.explanation) }
  }
  for (const t of b.items ?? []) {
    if (t.term) push('terms.term', t.term)
    if (t.def) push('terms.def', t.def)
    if (t.q) push('quiz.q', t.q)
    if (t.explain) push('quiz.explain', t.explain)
    if (t.solution) for (const s of t.solution) push('ex.sol', s)
    if (t.answer) push((t.options ? 'quiz' : 'ex') + '.answer', t.answer)
    if (t.figures) for (const fg of t.figures) push('ex.figcaption', fg.caption)
    for (const o of t.options ?? []) push('quiz.option', o)
  }
  for (const h of b.head ?? []) push('table.head', h)
  for (const r of b.rows ?? []) for (const c of r) push('table.cell', c)
  if (b.latex) rich.push([b.kind + '.latex', b.latex])
  if (b.name) push(b.kind + '.name', b.name)
}
const issues = []
// 1. HTML entities in RichText fields
for (const [label, s] of rich) {
  const m = s.match(/&[a-zA-Z#0-9]+;/g)
  if (m) issues.push(`ENTITY in ${label}: ${m.join(',')}`)
}
// 2. $ pairing
for (const [label, s] of rich) {
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('$')) issues.push(`UNPAIRED $ in ${label}`)
}
// 3. ^ outside $...$ (latex fields exempt)
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('^')) issues.push(`^ OUTSIDE MATH in ${label}`)
}
// 4. straight apostrophe as prime/possessive outside math
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  const m = stripped.match(/[A-Za-z0-9]'[a-z]?/g)
  if (m) issues.push(`straight ' outside math in ${label}: ${m.join(',')}`)
}
// 5. quiz shape + pinned key
const quiz = blocks.filter((b) => b.kind === 'quiz')
for (const q of quiz) {
  q.items.forEach((it, i) => {
    if (it.options.length !== 5) issues.push(`quiz item ${i}: ${it.options.length} options`)
    if ((it.explain.match(/\$/g) || []).length % 2 !== 0) issues.push(`quiz item ${i}: unpaired $ in explain`)
  })
  const keys = q.items.map((it) => it.answer)
  console.log('quiz keys:', JSON.stringify(keys), keys.length === 5 && JSON.stringify(keys) === JSON.stringify([4, 2, 3, 0, 1]) ? '== PINNED [4,2,3,0,1] OK' : '!= PIN — FIX')
}
// 6. exercises shape
for (const b of blocks) if (b.kind === 'exercises') {
  const lv = b.sets.map((s) => s.level).join('/')
  const cnt = b.sets.reduce((a, s) => a + s.questions.length, 0)
  console.log('exercises sets:', lv, '| questions:', cnt)
  for (const s of b.sets) for (const q of s.questions) {
    if (q.solution.length < 4) issues.push(`exercise solution too short: ${q.q.slice(0, 40)}`)
    const chain = q.solution.join(' ')
    for (const conn of ['Take', 'So,', 'Now,', 'Check', 'Hence']) if (!chain.includes(conn)) issues.push(`missing connective ${conn} in: ${q.q.slice(0, 40)}`)
  }
}
// 7. figures placed + builder calls + sibling builders NOT redefined
const exFigs = []
for (const b of blocks) if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) if (q.figures) exFigs.push(...q.figures)
console.log('solution figures placed:', exFigs.length, '| all dld7RScheduleSvg:', exFigs.every((f) => f.svg.includes('viewBox="0 0 780 432"')))
console.log('sibling builders redefined?', /function dld7RCensusSvg|function dld7RMapSvg|function dld7RLadderSvg/.test(src) ? 'YES — FIX' : 'no (correct)')
// 8. SVG sanity on our own builder output
const svg = mod.dld7RScheduleSvg()
const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
console.log('svg viewBox:', vb && vb[1] + 'x' + vb[2], '| length:', svg.length)
const txts = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"/g)]
const [W, H] = [Number(vb[1]), Number(vb[2])]
for (const m of txts) {
  const x = Number(m[1]), y = Number(m[2])
  if (x < 8 || x > W - 8 || y < 8 || y > H - 8) issues.push(`SVG text at edge: (${x},${y})`)
}
if (!/paint-order="stroke"/.test(svg)) issues.push('SVG missing halo')
if (/&(?!lt;|amp;|gt;|quot;|#)/.test(svg)) { /* real entities allowed in svg anyway */ }
console.log(issues.length ? '---- ISSUES:\n' + issues.join('\n') : '---- SELF-GATE: ALL CLEAN')
