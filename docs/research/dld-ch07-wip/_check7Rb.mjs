import fs from 'fs'

const path = 'part-dld7R-b.ts'
let src = fs.readFileSync(path, 'utf8')

// ---- strip the builder function, stub its call, erase types ----
const before = src
src = src.replace(/import type \{ Block \} from '\.\.\/\.\.\/\.\.\/src\/data\/library\/types'\n/, '')
src = src.replace(/svg: dld7RLadderSvg\(\)/, "svg: ''")
src = src.replace(/: Block\[\]/, '')
const fstart = src.indexOf('export function dld7RLadderSvg')
const fend = src.indexOf('\n}\n', fstart)
if (fstart === -1 || fend === -1) { console.log('BUILDER STRIP FAILED'); process.exit(1) }
const builderSrc = src.slice(fstart, fend + 3)
src = src.slice(0, fstart) + src.slice(fend + 3)
src = src.replace(/export /g, '')

const blocks = eval(src + '; blocks7Rb')
console.log('blocks:', blocks.length, 'kinds:', blocks.map(b => b.kind).join(','))

// ---- replicate countLessonWords ----
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
const texts = [] // [label, raw]
const push = (label, t) => { texts.push([label, t]) }
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': push(b.kind, b.text); n += words(clean(b.text)); break
    case 'callout': push('callout:' + b.title, b.text); n += words(clean(b.title)) + words(clean(b.text)); break
    case 'terms': for (const t of b.items) { push('term', t.def); n += words(clean(t.term)) + words(clean(t.def)) } break
    case 'equation': if (b.note) { push('eq-note', b.note); n += words(clean(b.note)) } break
    case 'derivation':
      push('deriv', b.statement); n += words(clean(b.title)) + words(clean(b.statement))
      for (const s2 of b.steps) { push('deriv-step', s2.explanation); n += words(clean(s2.label)) + words(clean(s2.explanation)) }
      push('deriv-result', b.result); n += words(clean(b.result)); break
    case 'example':
      push('example-title', b.title); n += words(clean(b.title))
      for (const s2 of b.steps) { push('example-step', s2); n += words(clean(s2)) }
      if (b.answer) { push('example-answer', b.answer); n += words(clean(b.answer)) }
      if (b.figures) for (const f of b.figures) n += words(clean(f.caption))
      break
    case 'figure': push('figure-caption', b.caption); n += words(clean(b.caption)); break
    case 'table':
      if (b.caption) n += words(clean(b.caption))
      for (const h of b.head) { push('table-head', h); n += words(clean(h)) }
      for (const r of b.rows) for (const c of r) { push('table-cell', c); n += words(clean(c)) }
      break
    case 'list': for (const i of b.items) { push('list', i); n += words(clean(i)) } break
    case 'formula': push('formula-name', b.name); n += words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
    case 'algorithm':
      push('algo-title', b.title); n += words(clean(b.title))
      for (const l of b.lines) n += words(l.code) + (l.note ? words(clean(l.note)) : 0)
      if (b.note) n += words(clean(b.note)); break
  }
}
console.log('COUNTED WORDS:', n)

// ---- rich-text laws ----
let bad = []
for (const [label, t] of texts) {
  const dollars = (t.match(/\$/g) || []).length
  if (dollars % 2 !== 0) bad.push(`UNPAIRED $ in [${label}]: ${t.slice(0, 80)}`)
  // strip math spans, then look for ^ and entities and ascii-apostrophe-primes
  const outside = t.replace(/\$[^$]*\$/g, '')
  if (outside.includes('^')) bad.push(`^ OUTSIDE MATH in [${label}]: ${t.slice(0, 80)}`)
  if (/&#|&[a-z]+;/.test(outside)) bad.push(`HTML ENTITY in [${label}]: ${t.slice(0, 80)}`)
  // ascii apostrophe used as prime (letter-adjacent, not possessive-english) e.g. Q'
  if (/[A-Za-z0-9]'[ ,.)]/.test(outside)) bad.push(`ASCII PRIME outside math in [${label}]: ${t.slice(0, 80)}`)
}
console.log(bad.length ? 'RICHTEXT ISSUES:\n' + bad.join('\n') : 'RICHTEXT: clean')

// ---- SVG checks ----
let bsrc = builderSrc
bsrc = bsrc.replace('export function dld7RLadderSvg(): string {', 'const __f = (function () {')
bsrc = bsrc.replace(/type LNode = \{[\s\S]*?\}\n/, '')
bsrc = bsrc.replace(/: LNode\[\]/g, '')
bsrc = bsrc.replace(/: Array<\[number, number\]>/g, '')
bsrc = bsrc.replace(/\n}\n$/, '\n})\n')
const svg = eval(bsrc + ' __f()')
console.log('svg length:', svg.length)
const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
const [, W, H] = vb
console.log('viewBox', W, H)
let svgBad = []
// tag balance
for (const tag of ['svg', 'text', 'rect', 'line', 'circle', 'polygon', 'tspan']) {
  const open = (svg.match(new RegExp(`<${tag}[ >]`, 'g')) || []).length
  const close = (svg.match(new RegExp(`</${tag}>`, 'g')) || []).length
  if (open !== close) svgBad.push(`tag <${tag}> open ${open} close ${close}`)
}
// text bounds
const re = /<text x="([\d.]+)" y="([\d.]+)"/g
let m
let ntext = 0
while ((m = re.exec(svg))) {
  ntext++
  const x = +m[1], y = +m[2]
  if (x < 8 || x > +W - 8 || y < 8 || y > +H - 8) svgBad.push(`text out of margin-safe box: x=${x} y=${y}`)
}
console.log('text elements:', ntext)
// no raw < or & inside text content
const textsSvg = svg.match(/<text[^>]*>([^<]*)<\/text>/g) || []
for (const tt of textsSvg) {
  const inner = tt.replace(/<tspan[^>]*>/g, '').replace(/<\/tspan>/g, '').replace(/<\/?text[^>]*>/g, '')
  if (/[&<>]/.test(inner)) svgBad.push(`unsafe char in svg text: ${inner.slice(0, 40)}`)
}
console.log(svgBad.length ? 'SVG ISSUES:\n' + svgBad.join('\n') : 'SVG: clean')

// also dump the svg for eyeballing
fs.writeFileSync('_ladder7Rb.svg', svg)
console.log('wrote _ladder7Rb.svg')
