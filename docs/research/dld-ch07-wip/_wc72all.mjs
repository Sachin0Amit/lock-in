import { createJiti } from 'jiti'
const jiti = createJiti(import.meta.url)
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
async function count(f, key) {
  const mod = await jiti.import((await import('node:url')).pathToFileURL(f).href)
  const blocks = mod[key]
  let n = 0
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': n += words(clean(b.text)); break
      case 'callout': n += words(clean(b.title)) + words(clean(b.text)); break
      case 'terms': for (const t of b.items) n += words(clean(t.term)) + words(clean(t.def)); break
      case 'equation': n += b.note ? words(clean(b.note)) : 0; break
      case 'derivation': n += words(clean(b.title)) + words(clean(b.statement)); for (const s of b.steps) n += words(clean(s.label)) + words(clean(s.explanation)); n += words(clean(b.result)); break
      case 'example': n += words(clean(b.title)); for (const s of b.steps) n += words(clean(s)); if (b.answer) n += words(clean(b.answer)); break
      case 'figure': n += words(clean(b.caption)); break
      case 'table': n += b.caption ? words(clean(b.caption)) : 0; for (const h of b.head) n += words(clean(h)); for (const r of b.rows) for (const c of r) n += words(clean(c)); break
      case 'list': for (const i of b.items) n += words(clean(i)); break
      case 'formula': n += words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
      case 'quiz': for (const it of b.items) { n += words(clean(it.q)) + words(clean(it.explain)); for (const o of it.options) n += words(clean(o)) } break
      case 'exercises': for (const set of b.sets) for (const q of set.questions) { const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution; n += words(clean(q.q)) + words(clean(sol)) + (q.answer ? words(clean(q.answer)) : 0); for (const f of q.figures ?? []) n += words(clean(f.caption)) } break
    }
  }
  return n
}
const base = '/home/z/my-project/docs/research/dld-ch07-wip/'
const a = await count(base + 'part-dld72-a.ts', 'blocks72a')
const b = await count(base + 'part-dld72-b.ts', 'blocks72b')
const c = await count(base + 'part-dld72-c.ts', 'blocks72c')
console.log('seat 7.2 counted words — a:', a, '| b:', b, '| c:', c, '| TOTAL:', a + b + c, '(engine floor 7,000 / build floor 7,300)')
