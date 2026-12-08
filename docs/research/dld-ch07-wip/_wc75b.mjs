import { createJiti } from 'jiti'
import * as url from 'node:url'
import * as fs from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld75-b.ts').href)
const blocks = mod.blocks75b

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
console.log('---- TOTAL COUNTED WORDS:', n, '(floor for this part: 2400)')

// ---- machine self-gate ----
const src = fs.readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld75-b.ts', 'utf8')
const issues = []
if (/&#/.test(src)) issues.push('literal &# found anywhere in file')
const blocksSrc = src.slice(src.indexOf('export const blocks75b'))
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
// 1. HTML entities in RichText
for (const [label, s] of rich) {
  const m = s.match(/&[a-zA-Z#0-9]+;/g)
  if (m) issues.push(`ENTITY in ${label}: ${m.join(',')}`)
}
// 2. $ pairing
for (const [label, s] of rich) {
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('$')) issues.push(`UNPAIRED $ in ${label}`)
}
// 3. ^ outside math
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  if (stripped.includes('^')) issues.push(`^ OUTSIDE MATH in ${label}`)
}
// 4. straight ' outside math (primes / possessives must use ′ or ’ outside math)
for (const [label, s] of rich) {
  if (label.endsWith('.latex')) continue
  const stripped = s.replace(/\$[^$]*\$/g, '')
  const m = stripped.match(/[A-Za-z0-9]'[a-z]?/g)
  if (m) issues.push(`straight ' outside math in ${label}: ${m.join(',')}`)
}
// 5. plain-field law
for (const b of blocks) {
  if (b.kind === 'terms') for (const t of b.items) if (/\$/.test(t.term)) issues.push('$ in term field: ' + t.term)
  if (b.kind === 'formula' && (/\$/.test(b.name) || /\^/.test(b.name))) issues.push('math in formula name: ' + b.name)
}
// 6. part b must NOT contain quiz/exercises
if (blocks.some((b) => b.kind === 'quiz' || b.kind === 'exercises')) issues.push('part b must NOT contain quiz/exercises')
// 7. figure census + builder placement
const figs = blocks.filter((b) => b.kind === 'figure')
console.log('figures placed:', figs.length,
  '| johnson panel call:', blocksSrc.includes('dld75JohnsonSvg()') ? 'yes' : 'MISSING',
  '| decode-table call:', blocksSrc.includes('dld75DecodeTableSvg()') ? 'yes' : 'MISSING',
  '| johnson3 PLACED (should be no):', blocksSrc.includes('dld75Johnson3Svg()') ? 'YES (bad)' : 'no (correct)')
if (figs.length !== 2) issues.push('expected exactly 2 figures, found ' + figs.length)
// 8. exports
console.log('exports dld75DecodeTableSvg:', src.includes('export function dld75DecodeTableSvg'),
  '| dld75Johnson3Svg:', src.includes('export function dld75Johnson3Svg'),
  '| blocks75b:', src.includes('export const blocks75b'))
if (!src.includes('export function dld75DecodeTableSvg')) issues.push('missing export dld75DecodeTableSvg')
if (!src.includes('export function dld75Johnson3Svg')) issues.push('missing export dld75Johnson3Svg')
if (!src.includes('export const blocks75b')) issues.push('missing export blocks75b')
// 9. no redefinition of part a's builders
if (/export function dld75RingSvg|export function dld75JohnsonSvg/.test(src)) issues.push('REDEFINED a-part builder (forbidden)')

// 10. SVG audits on my two builders
const svgs = [[mod.dld75DecodeTableSvg(), 'decodeTable'], [mod.dld75Johnson3Svg(), 'johnson3']]
for (const [svg, name] of svgs) {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const textRe = /<text x="([-\d.]+)" y="([-\d.]+)"/g
  let m, count = 0
  while ((m = textRe.exec(svg))) {
    count++
    const x = +m[1], y = +m[2]
    if (x < 8 || x > W - 8 || y < 8 || y > H - 8) issues.push(`${name}: text at (${x},${y}) outside safe area ${W}x${H}`)
  }
  const fat = svg
    .replace(/paint-order="stroke" stroke="#ffffff" stroke-width="3"[^>]*>/g, '>')
    .match(/stroke-width="([2-9](\.\d+)?|1\d)"/g)
  if (fat) { const uniq = [...new Set(fat)]; if (uniq.some(u => parseFloat(u.match(/[\d.]+/)) > 2.5)) issues.push(`${name}: stroke-width > 2.5: ` + uniq.join(',')) }
  const boxes = []
  const tRe = /<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]+)<\/text>/g
  let t
  while ((t = tRe.exec(svg))) {
    const [, xs, ys, anchor, fs, txt] = t
    const w = txt.length * (+fs) * 0.56, h = +fs
    const x = +xs
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    boxes.push({ x0, y0: +ys - h * 0.75, x1: x0 + w, y1: +ys + h * 0.25, txt: txt.slice(0, 30) })
  }
  let overlaps = 0
  for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
    const p = boxes[a], q = boxes[b]
    if (p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1) {
      overlaps++
      issues.push(`${name}: text overlap: "${p.txt}" vs "${q.txt}"`)
    }
  }
  const innerTexts = [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(t => t[1])
  for (const it of innerTexts) if (/[<&](?![a-z]+;)/.test(it)) issues.push(`${name}: raw < or & in text: ` + it.slice(0, 50))
  if (!/aria-label="/.test(svg)) issues.push(`${name}: missing aria-label`)
  if (!/<\/svg>/.test(svg)) issues.push(`${name}: unclosed svg`)
  console.log(`info: ${name} viewBox ${W}x${H}, texts ${count}, overlap-check on ${boxes.length} boxes, ${overlaps} overlaps`)
}
console.log(issues.length ? '---- ISSUES:\n' + issues.join('\n') : '---- SELF-GATE: ALL CLEAN')
