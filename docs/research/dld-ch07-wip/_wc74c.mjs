import { createJiti } from 'jiti'
import * as url from 'node:url'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld74-c.ts').href)
const blocks = mod.blocks74c

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
let report = []
const entities = []
const caretBad = []
const dollarOdd = []
const pushChecks = (s, where) => {
  if (/&#\d+;|&[a-z]+;|&#x[0-9a-f]+;/i.test(s)) entities.push(where + ': ' + s.match(/&[#a-z0-9]+;/i)[0])
  const bare = s.replace(/\$[^$]*\$/g, '')
  if (/\^/.test(bare)) caretBad.push(where + ' ^ outside math')
  if (/[′]/.test(bare)) entities.push(where + ': unicode prime outside math')
  const dollars = (s.match(/\$/g) || []).length
  if (dollars % 2 !== 0) dollarOdd.push(where)
}
for (const b of blocks) {
  let c = 0
  switch (b.kind) {
    case 'para':
    case 'heading':
      c = words(clean(b.text)); pushChecks(b.text, b.kind + ':' + b.text.slice(0, 30)); break
    case 'callout':
      c = words(clean(b.title)) + words(clean(b.text)); pushChecks(b.title, 'callout-title'); pushChecks(b.text, 'callout-text'); break
    case 'terms':
      for (const t of b.items) { c += words(clean(t.term)) + words(clean(t.def)); pushChecks(t.def, 'term:' + t.term) } break
    case 'equation':
      c = b.note ? words(clean(b.note)) : 0; pushChecks(b.note, 'eq-note'); break
    case 'example':
      c = words(clean(b.title))
      for (const s of b.steps) { c += words(clean(s)); pushChecks(s, 'example-step') }
      if (b.answer) { c += words(clean(b.answer)); pushChecks(b.answer, 'example-answer') }
      for (const fg of b.figures ?? []) c += words(clean(fg.caption))
      break
    case 'figure':
      c = words(clean(b.caption)); break
    case 'table':
      c = b.caption ? words(clean(b.caption)) : 0
      for (const h of b.head) c += words(clean(h))
      for (const r of b.rows) for (const cell of r) { c += words(clean(cell)); pushChecks(cell, 'table-cell') }
      break
    case 'quiz':
      for (const it of b.items) {
        c += words(clean(it.q)) + words(clean(it.explain))
        for (const o of it.options) c += words(clean(o))
        pushChecks(it.q, 'quiz-q'); pushChecks(it.explain, 'quiz-explain')
        for (const o of it.options) pushChecks(o, 'quiz-option')
      } break
    case 'exercises':
      for (const set of b.sets)
        for (const q of set.questions) {
          const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
          c += words(clean(q.q)) + words(clean(sol)) + (q.answer ? words(clean(q.answer)) : 0)
          for (const fg of q.figures ?? []) c += words(clean(fg.caption))
          pushChecks(q.q, 'ex-q')
          if (Array.isArray(q.solution)) q.solution.forEach((st, i) => pushChecks(st, 'ex-sol-' + i))
          else pushChecks(q.solution, 'ex-sol')
          if (q.answer) pushChecks(q.answer, 'ex-answer')
          for (const fg of q.figures ?? []) pushChecks(fg.caption, 'ex-figcap')
        } break
    case 'algorithm':
      c = words(clean(b.title))
      for (const l of b.lines) c += words(l.code) + (l.note ? words(clean(l.note)) : 0)
      c += b.note ? words(clean(b.note)) : 0
      break
    default:
      c = 0
  }
  report.push(`${b.kind.padEnd(11)} ${String(c).padStart(4)}  ${(b.title || b.text || '').slice(0, 58)}`)
  n += c
}
console.log(report.join('\n'))
console.log('---- TOTAL COUNTED WORDS:', n)
console.log('---- ENTITIES FOUND:', JSON.stringify(entities))
console.log('---- CARET OUTSIDE MATH:', JSON.stringify(caretBad))
console.log('---- UNPAIRED $:', JSON.stringify(dollarOdd))

// quiz gate
const quiz = blocks.find((b) => b.kind === 'quiz')
console.log('---- QUIZ ITEMS:', quiz.items.length)
console.log('---- QUIZ ANSWERS:', JSON.stringify(quiz.items.map((i) => i.answer)))
console.log('---- QUIZ OPTIONS EACH:', JSON.stringify(quiz.items.map((i) => i.options.length)))

// exercises gate
const ex = blocks.find((b) => b.kind === 'exercises')
let exq = 0
for (const set of ex.sets) {
  for (const q of set.questions) {
    exq++
    const steps = Array.isArray(q.solution) ? q.solution.length : 1
    console.log(`---- EX ${set.level} steps=${steps} figures=${(q.figures ?? []).length}`)
  }
}
console.log('---- TOTAL EXERCISE QUESTIONS:', exq, 'SETS:', ex.sets.length)

// headings / paras / callouts / examples
console.log('---- HEADINGS:', blocks.filter((b) => b.kind === 'heading').length)
console.log('---- PARAS:', blocks.filter((b) => b.kind === 'para').length)
console.log('---- CALLOUTS:', blocks.filter((b) => b.kind === 'callout').length)
console.log('---- EXAMPLES:', blocks.filter((b) => b.kind === 'example').length)

// solution figures census
let figs = 0
for (const b of blocks) {
  if (b.kind === 'example') figs += (b.figures ?? []).length
  if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) figs += (q.figures ?? []).length
}
console.log('---- SOLUTION FIGURES (example + exercises):', figs)

// SVG well-formedness
const svg1 = mod.dld74DoublingSvg()
const svg2 = mod.dld74RtlToHdlSvg()
for (const [name, svg] of [['doubling', svg1], ['rtlToHdl', svg2]]) {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  let bad = []
  const re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)<\/text>/g
  let m
  while ((m = re.exec(svg))) {
    const x = +m[1], y = +m[2], t = m[3]
    if (x < 8 || x > W - 8 || y < 12 || y > H - 4) bad.push(`${name} text near edge: "${t}" at ${x},${y} (W=${W},H=${H})`)
  }
  console.log(`---- SVG ${name}: viewBox ${W}x${H}, texts=${(svg.match(/<text/g) || []).length}, edge issues:`, JSON.stringify(bad))
}
// stray raw < inside svg text
for (const [name, svg] of [['doubling', svg1], ['rtlToHdl', svg2]]) {
  const texts = [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1])
  const badLt = texts.filter((t) => /<(?!\/?tspan)/.test(t))
  console.log(`---- SVG ${name} raw < in text:`, JSON.stringify(badLt))
}
