import { lessonMod7G } from './part-mod7G'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod7G
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('counted words:', countLessonWords(L))

// quiz census + key (seat G pin: [4,1,3,4,2])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([4, 1, 3, 4, 2]))
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
  if ((it.explain || '').length < 80) console.log('explain under the 80 aim:', it.explain?.length)
  if (/answer/i.test(it.q)) console.log('QUIZ q mentions answer:', it.q.slice(0, 60))
}

// quiz must sit as the last content block before exercises
const kinds = L.blocks.map(b => b.kind)
const lastQuiz = kinds.lastIndexOf('quiz')
const exIdx = kinds.indexOf('exercises')
console.log('quiz is last content block before exercises:', lastQuiz === exIdx - 1, '| exercises last:', exIdx === kinds.length - 1)

// exercises census (seat G pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
const ex = L.blocks.filter(b => b.kind === 'exercises') as any[]
let total = 0; const per: string[] = []
for (const s of ex) for (const set of s.sets) {
  per.push(`${set.level}:${set.questions.length}`)
  for (const q of set.questions) {
    total++
    if (!Array.isArray(q.solution) || q.solution.length < 3) console.log('BAD solution array (< 3 steps) in', set.level)
    if (!q.solution[0].startsWith('Sol.')) console.log('NO Sol. lead in', set.level)
    if (!q.answer) console.log('NO answer in', set.level)
    if (/^Answer:/i.test(q.answer || '')) console.log('Answer: prefix in answer field in', set.level)
  }
}
console.log('exercises per set:', per.join(' '), '| total:', total, '| match pin:', per.join(' ') === 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2')

// exam-style census (need >= 4)
let examStyle = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) if (/exam-style/i.test(q.q)) examStyle++
console.log('exam-style questions:', examStyle, '(need >= 4)')

// connective-led move census (Split/Take/Check/Now,/So,/or/Hence after the Sol. lead)
let loose = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  const moves: string[] = q.solution.slice(1)
  for (const m of moves) {
    if (!/^(Take|Check|Now,|So,|or |Hence|Split|But|And|Case)/.test(m.trim())) { loose++; console.log('LOOSE move in', set.level, ':', m.slice(0, 60)) }
  }
}
console.log('loose (non-connective-led) moves:', loose)

// figures census: >= 4 body figure blocks + EXACTLY 3 solution figures on 3 distinct questions
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0; let figQs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  if ((q.figures ?? []).length > 0) figQs++
  solFigs += (q.figures ?? []).length
}
console.log('body figures:', bodyFigs, '(need >= 4) | solution figures:', solFigs, '(need exactly 3) | solution-figure questions:', figQs, '(need exactly 3)')

// table / derivation / example census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation') as any[]
const examples = L.blocks.filter(b => b.kind === 'example') as any[]
console.log('tables:', tables, '| derivations:', derivs.length, '(steps >= 3:', derivs.every(d => d.steps.length >= 3), ') | examples:', examples.length, '(steps >= 3 each:', examples.every(e => e.steps.length >= 3), ')')

// structure census: paras, headings (+ 2 paras after each), lists, equation, formula, terms
const paras = L.blocks.filter(b => b.kind === 'para').length
const headings = L.blocks.filter(b => b.kind === 'heading').length
const lists = L.blocks.filter(b => b.kind === 'list') as any[]
const romanLists = lists.filter(l => l.marker === 'roman').length
const equations = L.blocks.filter(b => b.kind === 'equation').length
const formulas = L.blocks.filter(b => b.kind === 'formula').length
const terms = L.blocks.filter(b => b.kind === 'terms') as any[]
const termCount = terms.reduce((a: number, t: any) => a + t.items.length, 0)
const callouts = L.blocks.filter(b => b.kind === 'callout') as any[]
const defCallouts = callouts.filter(c => c.tone === 'definition' && /In five-year-old words:/.test(c.text)).length
console.log('paras:', paras, '(need >= 18) | headings:', headings, '(need >= 6)')
let headingParaBad = 0
for (let i = 0; i < L.blocks.length; i++) {
  if (L.blocks[i].kind === 'heading') {
    let p = 0
    for (let j = i + 1; j < L.blocks.length && L.blocks[j].kind === 'para'; j++) p++
    if (p < 2) { headingParaBad++; console.log('HEADING with < 2 following paras:', (L.blocks[i] as any).text) }
  }
}
console.log('headings with < 2 immediate paras:', headingParaBad)
console.log('lists:', lists.length, '(roman:', romanLists, ') | equation blocks:', equations, '| formula cards:', formulas, '| terms blocks:', terms.length, 'with', termCount, 'terms (need 5-8) | callouts:', callouts.length, '(definition with five-year-old line:', defCallouts, ')')
console.log('objectives:', (L.objectives ?? []).length, '(need >= 4) | concepts:', L.concepts.length, '(need 5-8)')

// prerequisites resolve to WRITTEN lessons (seat G pin)
const prereqs = L.prerequisites ?? []
console.log('prerequisites pinned:', JSON.stringify(prereqs), '| match pin:', JSON.stringify(prereqs) === JSON.stringify(['mod-pn-junction', 'mod-current-gains-in-a-transistor']))

// caret law: no ^ in any plain-rendered string (latex/formula KaTeX keys exempt)
const plain: string[] = []
const walk = (o: any) => {
  if (typeof o === 'string') plain.push(o)
  else if (Array.isArray(o)) o.forEach(x => walk(x))
  else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      if (k === 'latex' || k === 'formula') continue // KaTeX fields may hold ^
      walk(v)
    }
  }
}
walk(L.blocks)
const caretHits = plain.filter(s => s.includes('^'))
console.log('caret violations in plain fields:', caretHits.length)
for (const s of caretHits) console.log('  CARET:', s.slice(0, 90))

// lone backslash-letter law (a single \ followed by a letter outside TeX fields)
const lone = plain.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits:', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))

// curly-quote law (amendment: straight apostrophes only, no U+2018/2019/201C/201D)
const curly = plain.filter(s => /[\u2018\u2019\u201C\u201D]/.test(s))
console.log('curly-quote hits:', curly.length)
for (const s of curly) console.log('  CURLY:', s.slice(0, 90))

// palette law: no blue/indigo/retired hexes anywhere in the SVG strings
const FORBIDDEN = ['#2563eb', '#3b82f6', '#4338ca', '#4f46e5', '#6366f1', '#1d4ed8', '#60a5fa', '#93c5fd', '#1e40af', '#1e3a8a',
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const bodySvgs0 = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
let palBad = 0
for (const s of bodySvgs0) for (const h of FORBIDDEN) if (s.toLowerCase().includes(h)) { palBad++; console.log('  FORBIDDEN HEX:', h) }
console.log('forbidden hex hits:', palBad)

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length)

// SVG hygiene: aria-label present, every text carries the white halo, no hyphen-minus inside <text>, no '->', strokes >= 1.2, labels >= 11px
const solSvgs: string[] = []
for (const s of ex) for (const set of s.sets) for (const q of set.questions) for (const f of q.figures ?? []) solSvgs.push(f.svg)
let svgBad = 0
for (const s of [...bodySvgs0, ...solSvgs]) {
  if (!s.includes('aria-label')) { svgBad++; console.log('  SVG missing aria-label:', s.slice(0, 60)) }
  if (!s.includes('role="img"')) { svgBad++; console.log('  SVG missing role=img') }
  if (!s.includes('viewBox')) { svgBad++; console.log('  SVG missing viewBox') }
  const texts = s.match(/<text[^>]*>[^<]*<\/text>/g) ?? []
  for (const t of texts) {
    if (!t.includes('paint-order="stroke"') && !t.includes('fill="#ffffff"')) { svgBad++; console.log('  TEXT without halo:', t.slice(0, 90)) }
    if (/[a-zA-Z0-9)-]-/.test(t.replace(/<[^>]*>/g, ''))) { svgBad++; console.log('  hyphen-minus in text content:', t.replace(/<[^>]*>/g, '').slice(0, 90)) }
    if (t.includes('->')) { svgBad++; console.log('  arrow -> in text:', t.slice(0, 90)) }
    const fs = t.match(/font-size="([\d.]+)"/)
    if (fs && parseFloat(fs[1]) < 11) { svgBad++; console.log('  label under 11px:', fs[1]) }
  }
  const sws = s.match(/stroke-width="([\d.]+)"/g) ?? []
  for (const sw of sws) if (parseFloat(sw.match(/([\d.]+)/)![1]) < 1.2 && parseFloat(sw.match(/([\d.]+)/)![1]) > 0) { svgBad++; console.log('  stroke under 1.2:', sw) }
}
console.log('svg hygiene violations:', svgBad)

// word floor (run 66 law: >= 6300 counted)
const w = countLessonWords(L)
console.log('word floor (>= 6300):', w >= 6300 ? 'PASS' : 'FAIL', '| counted:', w)
console.log('DONE')
