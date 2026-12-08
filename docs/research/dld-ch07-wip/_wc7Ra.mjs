import { createJiti } from 'jiti'
import * as url from 'node:url'
import * as fs from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld7R-a.ts').href)
const blocks = mod.blocks7Ra

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
let report = []
const collect = (where) => {
  // law checks on every RichText string
  const issues = []
  const check = (s, loc) => {
    if (s.includes('&#') || s.includes('&lt;') || s.includes('&amp;') || s.includes('&quot;'))
      issues.push(`ENTITY in ${loc}: ${s.slice(0, 60)}`)
    const dollars = (s.match(/\$/g) || []).length
    if (dollars % 2 !== 0) issues.push(`ODD $ in ${loc}: ${s.slice(0, 60)}`)
    const noMath = s.replace(/\$[^$]*\$/g, '')
    if (noMath.includes('^')) issues.push(`CARET outside math in ${loc}: ${s.slice(0, 60)}`)
  }
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': check(b.text, `${b.kind} @${where}`); break
      case 'callout': check(b.title, `callout-title @${where}`); check(b.text, `callout-text @${where}`); break
      case 'terms': for (const t of b.items) { check(t.term, 'term'); check(t.def, 'term-def') } break
      case 'equation': if (b.note) check(b.note, 'eq-note'); break
      case 'figure': check(b.caption, 'figure-caption'); break
      case 'table':
        if (b.caption) check(b.caption, 'table-caption')
        for (const h of b.head) check(h, 'table-head')
        for (const r of b.rows) for (const c of r) check(c, 'table-cell')
        break
      case 'formula': check(b.name, 'formula-name'); if (b.note) check(b.note, 'formula-note'); break
      case 'example': for (const st of b.steps) check(st, 'example-step'); break
      case 'list': for (const it of b.items) check(it, 'list-item'); break
    }
  }
  return issues
}
const issues = collect('scan')
if (issues.length) console.log('LAW ISSUES:\n' + issues.join('\n'))
else console.log('LAW CHECKS: clean (no entities, all $ paired, no ^ outside math)')

for (const b of blocks) {
  let c = 0
  switch (b.kind) {
    case 'para': case 'heading': c = words(clean(b.text)); break
    case 'callout': c = words(clean(b.title)) + words(clean(b.text)); break
    case 'terms': for (const t of b.items) c += words(clean(t.term)) + words(clean(t.def)); break
    case 'equation': c = b.note ? words(clean(b.note)) : 0; break
    case 'figure': c = words(clean(b.caption)); break
    case 'table':
      c = b.caption ? words(clean(b.caption)) : 0
      for (const h of b.head) c += words(clean(h))
      for (const r of b.rows) for (const cell of r) c += words(clean(cell))
      break
    case 'formula': c = words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
    default: c = 0
  }
  report.push(`${b.kind.padEnd(11)} ${String(c).padStart(4)}  ${(b.title || b.text || (b.caption || '')).slice(0, 58)}`)
  n += c
}
console.log(report.join('\n'))
console.log('---- TOTAL COUNTED WORDS:', n)
const kinds = {}
for (const b of blocks) kinds[b.kind] = (kinds[b.kind] || 0) + 1
console.log('---- BLOCK KINDS:', JSON.stringify(kinds))

// SVG sanity: check builders return svg with viewBox and no raw < or & problems in text nodes
for (const name of ['dld7RCensusSvg', 'dld7RMapSvg']) {
  const svg = mod[name]()
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const texts = (svg.match(/<text/g) || []).length
  console.log(`${name}: viewBox ${vb ? vb[1] + 'x' + vb[2] : 'MISSING'}, ${texts} text nodes, ${svg.length} chars`)
  if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) console.log(`${name}: BAD WRAPPERS`)
}
