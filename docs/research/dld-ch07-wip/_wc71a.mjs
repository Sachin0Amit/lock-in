import { createJiti } from 'jiti'
import * as url from 'node:url'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld71-a.ts').href)
const blocks = mod.blocks71a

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
    default:
      c = 0
  }
  report.push(`${b.kind.padEnd(11)} ${String(c).padStart(4)}  ${(b.title || b.text || '').slice(0, 58)}`)
  n += c
}
console.log(report.join('\n'))
console.log('---- TOTAL COUNTED WORDS:', n)
