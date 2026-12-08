import { createJiti } from 'jiti'
import * as url from 'node:url'
import { readFileSync } from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld73-a.ts').href)
const blocks = mod.blocks73a
const raw = readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld73-a.ts', 'utf8')

let fails = 0
const fail = (m) => { fails++; console.log('FAIL: ' + m) }

// ---- word count (house method) ----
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
console.log('---- TOTAL COUNTED WORDS:', n, '(floor for this part: 2400)')

// ---- 1. collect all RichText strings ----
const rich = []
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': rich.push(b.text); break
    case 'callout': rich.push(b.title, b.text); break
    case 'terms': for (const t of b.items) rich.push(t.def); break
    case 'equation': if (b.note) rich.push(b.note); break
    case 'derivation':
      rich.push(b.title, b.statement)
      for (const s of b.steps) { rich.push(s.label, s.explanation) }
      rich.push(b.result); break
    case 'example':
      rich.push(b.title); for (const s of b.steps) rich.push(s)
      if (b.answer) rich.push(b.answer); break
    case 'figure': rich.push(b.caption); break
  }
}

// ---- 2. entity law: no HTML entities in RichText ----
for (const t of rich) if (/&#|&[a-z]+;/.test(t)) fail('HTML entity in RichText: ' + t.slice(0, 60))
if (/&#/.test(raw)) fail('literal &# found anywhere in file')

// ---- 3. $ pairing + no ^ outside math + prime audit ----
for (const t of rich) {
  const dollars = (t.match(/\$/g) || []).length
  if (dollars % 2 !== 0) fail('unpaired $ in: ' + t.slice(0, 70))
  const outside = t.replace(/\$[^$]*\$/g, '')
  if (/\^/.test(outside)) fail('^ outside math in: ' + t.slice(0, 70))
}
for (const t of rich) {
  const segs = t.split(/\$[^$]*\$/g)
  for (const seg of segs) {
    const barePrimes = seg.match(/(?<=[A-Za-z0-9_])'(?![a-z])/g)
    if (barePrimes) fail("prime ' used outside math: " + seg.slice(0, 70))
  }
}
const primeCount = rich.join(' ').match(/′/g)?.length ?? 0
console.log('info: real-Unicode ′ in RichText prose:', primeCount)

// ---- 4. terms-term plain-field law ----
for (const b of blocks) {
  if (b.kind === 'terms') for (const t of b.items) {
    if (/\$/.test(t.term)) fail('$ in terms term field: ' + t.term)
  }
}

// ---- 5. SVG audit ----
const svgs = [mod.dld73CellSvg(), mod.dld73ArraySvg()]
svgs.forEach((svg, idx) => {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const textRe = /<text x="([-\d.]+)" y="([-\d.]+)"/g
  let m, count = 0, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9
  while ((m = textRe.exec(svg))) {
    count++
    const x = +m[1], y = +m[2]
    minx = Math.min(minx, x - 60); maxx = Math.max(maxx, x + 60)
    miny = Math.min(miny, y - 10); maxy = Math.max(maxy, y + 4)
    if (x < 8 || x > W - 8 || y < 8 || y > H - 8) {
      fail(`fig${idx + 1}: text at (${x},${y}) outside safe viewBox area ${W}x${H}`)
    }
  }
  console.log(`info: fig${idx + 1} viewBox ${W}x${H}, <text> count ${count}, crude ink box x[${minx}..${maxx}] y[${miny}..${maxy}]`)
  const fat = svg.match(/stroke-width="([2-9](\.\d+)?|1\d)"/g)
  if (fat) { const uniq = [...new Set(fat)]; if (uniq.some(u => parseFloat(u.match(/[\d.]+/)) > 2.5)) fail(`fig${idx + 1}: stroke-width above 2.5: ` + uniq.join(',')) }
  const innerTexts = [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(t => t[1])
  for (const it of innerTexts) if (/[<&](?![a-z]+;)/.test(it.replace(/<tspan[^>]*>|<\/tspan>/g, ''))) fail(`fig${idx + 1}: raw < or & in text: ` + it.slice(0, 50))
  if (!/aria-label="/.test(svg)) fail(`fig${idx + 1}: missing aria-label`)
})

// ---- 6. structure census ----
const kinds = {}
for (const b of blocks) kinds[b.kind] = (kinds[b.kind] || 0) + 1
console.log('info: block census', JSON.stringify(kinds))
const figs = blocks.filter(b => b.kind === 'figure')
console.log('info: figures:', figs.length, '| svg builders distinct:', new Set(figs.map(f => f.svg.slice(0, 120))).size)

console.log(fails === 0 ? 'ALL SELF-GATE CHECKS PASSED' : `${fails} FAILURES`)
