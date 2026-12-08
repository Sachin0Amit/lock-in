import { createJiti } from 'jiti'
import * as url from 'node:url'
import * as fs from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld75-a.ts').href)
const blocks = mod.blocks75a

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
let report = []
for (const b of blocks) {
  let c = 0
  switch (b.kind) {
    case 'para':
    case 'heading':
      c = words(clean(b.text)); break
    case 'callout':
      c = words(clean(b.title)) + words(clean(b.text)); break
    case 'terms':
      for (const t of b.items) c += words(clean(t.term)) + words(clean(t.def)); break
    case 'equation':
      c = b.note ? words(clean(b.note)) : 0; break
    case 'derivation':
      c = words(clean(b.title)) + words(clean(b.statement))
      for (const s of b.steps) c += words(clean(s.label)) + words(clean(s.explanation))
      c += words(clean(b.result)); break
    case 'example':
      c = words(clean(b.title))
      for (const s of b.steps) c += words(clean(s))
      if (b.answer) c += words(clean(b.answer)); break
    case 'figure':
      c = words(clean(b.caption)); break
    case 'formula':
      c = words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
    case 'table':
      c = b.caption ? words(clean(b.caption)) : 0
      for (const h of b.head) c += words(clean(h))
      for (const r of b.rows) for (const cell of r) c += words(clean(cell)); break
    case 'list':
      for (const i of b.items) c += words(clean(i)); break
    default:
      c = 0
  }
  report.push(`${b.kind.padEnd(11)} ${String(c).padStart(4)}  ${(b.title || b.text || (b.caption||'')).slice(0, 58)}`)
  n += c
}
console.log(report.join('\n'))
console.log('---- TOTAL COUNTED WORDS:', n)

// ---- machine self-gate ----
const src = fs.readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld75-a.ts', 'utf8')
const issues = []
// strip SVG builder bodies (entities allowed only there): crude split on the blocks export
const blocksSrc = src.slice(src.indexOf('export const blocks75a'))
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
    for (const o of t.options ?? []) push('quiz.option', o)
  }
  for (const h of b.head ?? []) push('table.head', h)
  for (const r of b.rows ?? []) for (const c of r) push('table.cell', c)
  if (b.latex) rich.push([b.kind + '.latex', b.latex])
}
// 1. HTML entities in RichText fields (latex KaTeX fields are checked too but entities never valid there either)
for (const [label, s] of rich) {
  const m = s.match(/&[a-zA-Z#0-9]+;/g)
  if (m) issues.push(`ENTITY in ${label}: ${m.join(',')}`)
}
// 2. $ pairing: strip math spans then look for stray $
for (const [label, s] of rich) {
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('$')) issues.push(`UNPAIRED $ in ${label}: ...${stripped.slice(Math.max(0, stripped.indexOf('$') - 20), stripped.indexOf('$') + 20)}...`)
}
// 3. ^ outside $...$ (latex fields are pure KaTeX, exempt)
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('^')) issues.push(`^ OUTSIDE MATH in ${label}`)
}
// 4. primes: straight ' used as a prime OUTSIDE math (RichText prose should use ’ for apostrophes / math-only ')
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  const m = stripped.match(/[A-Za-z0-9]'[a-z]?/g)
  if (m) issues.push(`straight ' outside math in ${label}: ${m.join(',')}`)
}
// 5. quiz presence (part a must have none)
if (blocks.some((b) => b.kind === 'quiz' || b.kind === 'exercises')) issues.push('part a must NOT contain quiz/exercises')
// 6. figure count + builder calls
const figs = blocks.filter((b) => b.kind === 'figure')
console.log('figures placed:', figs.length, '| svg calls:', blocksSrc.includes('dld75RingSvg()') ? 'dld75RingSvg' : 'NONE', blocksSrc.includes('dld75JohnsonSvg()') ? 'AND dld75JohnsonSvg(!)' : '(johnson not placed — correct for part a)')
// 7. export names
console.log('exports dld75RingSvg:', src.includes('export function dld75RingSvg'), '| dld75JohnsonSvg:', src.includes('export function dld75JohnsonSvg'), '| blocks75a:', src.includes('export const blocks75a'))
console.log(issues.length ? '---- ISSUES:\n' + issues.join('\n') : '---- SELF-GATE: ALL CLEAN')
