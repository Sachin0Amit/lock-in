import { lessonMod5D } from './part-mod5D'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod5D
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('prerequisites:', JSON.stringify(L.prerequisites), '| sources:', JSON.stringify(L.sources))

let bad = 0
const flag = (msg: string): void => { bad++; console.log('  VIOLATION:', msg) }

// counted words (floor 6,300)
const wc = countLessonWords(L)
console.log('counted words:', wc, '| floor 6300:', wc >= 6300 ? 'OK' : 'BELOW FLOOR')
if (wc < 6300) flag(`counted words ${wc} < 6300`)

// id / prereq pins (seat D)
console.log('id pin:', L.id === 'mod-thought-experiments' ? 'OK' : 'WRONG')
console.log('number pin:', L.number === '5.4' ? 'OK' : 'WRONG')
console.log('prereq pin:', JSON.stringify(L.prerequisites) === JSON.stringify(['mod-uncertainty-pair', 'mod-compton-kinematics']) ? 'OK' : 'WRONG')
console.log('sources pin:', JSON.stringify(L.sources) === JSON.stringify(['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus']) ? 'OK' : 'WRONG')

// concepts / objectives floors
console.log('concepts:', L.concepts.length, '(5-8):', L.concepts.length >= 5 && L.concepts.length <= 8 ? 'OK' : 'BAD')
if (L.concepts.length < 5 || L.concepts.length > 8) flag('concepts count out of 5-8')
const objs = L.objectives ?? []
console.log('objectives:', objs.length, '(>= 4):', objs.length >= 4 ? 'OK' : 'BAD')
if (objs.length < 4) flag('objectives < 4')

// block census
const kinds = new Map<string, number>()
for (const b of L.blocks) kinds.set(b.kind, (kinds.get(b.kind) ?? 0) + 1)
console.log('block kinds:', Array.from(kinds.entries()).map(([k, n]) => `${k}:${n}`).join(' '))

const paras = L.blocks.filter(b => b.kind === 'para').length
const heads = L.blocks.filter(b => b.kind === 'heading').length
const calls = L.blocks.filter(b => b.kind === 'callout') as Array<{ tone: string; title: string; text: string }>
console.log('paras:', paras, '(>= 18):', paras >= 18 ? 'OK' : 'BAD')
if (paras < 18) flag('paras < 18')
console.log('headings:', heads, '(>= 6):', heads >= 6 ? 'OK' : 'BAD')
if (heads < 6) flag('headings < 6')
// every heading followed by >= 2 paras before the next non-para block
let run = 0
for (const b of L.blocks) {
  if (b.kind === 'heading') { run = 0 } else if (b.kind === 'para') { run++ } else if (b.kind !== 'figure') { if (run < 2) flag(`heading followed by only ${run} paras before '${b.kind}'`); run = 0 }
}
if (run > 0 && run < 2) flag(`document ends with heading run of ${run} paras`)
console.log('heading->paras discipline checked')

console.log('callouts:', calls.length, '(>= 4):', calls.length >= 4 ? 'OK' : 'BAD')
if (calls.length < 4) flag('callouts < 4')
const defCall = calls.filter(c => c.tone === 'definition')
console.log('definition callouts:', defCall.length, '| five-year-old line:', defCall.some(c => c.text.includes('In five-year-old words:')) ? 'OK' : 'MISSING')
if (defCall.length < 1) flag('no definition callout')
if (!defCall.some(c => c.text.includes('In five-year-old words:'))) flag('definition callout lacks "In five-year-old words:" line')

// terms census (5-8)
const terms = L.blocks.filter(b => b.kind === 'terms') as Array<{ items: { term: string; def: string }[] }>
const nTerms = terms.reduce((n, t) => n + t.items.length, 0)
console.log('terms:', nTerms, '(5-8):', nTerms >= 5 && nTerms <= 8 ? 'OK' : 'BAD')
if (nTerms < 5 || nTerms > 8) flag('terms count out of 5-8')

// table / derivation / example census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation') as Array<{ steps: unknown[]; result: string }>
const examples = L.blocks.filter(b => b.kind === 'example') as Array<{ steps: string[] }>
console.log('tables:', tables, '(>= 1):', tables >= 1 ? 'OK' : 'BAD')
if (tables < 1) flag('tables < 1')
console.log('derivations:', derivs.length, '| steps:', derivs.map(d => d.steps.length).join(','), '| all >= 3:', derivs.every(d => d.steps.length >= 3) ? 'OK' : 'BAD')
if (!derivs.every(d => d.steps.length >= 3)) flag('a derivation has < 3 steps')
console.log('examples:', examples.length, '| steps:', examples.map(e => e.steps.length).join(','), '| all >= 3:', examples.every(e => e.steps.length >= 3) ? 'OK' : 'BAD')
if (examples.length < 2) flag('examples < 2')
if (!examples.every(e => e.steps.length >= 3)) flag('an example has < 3 steps')

// formula / equation / roman list census
const formulas = L.blocks.filter(b => b.kind === 'formula').length
const eqs = L.blocks.filter(b => b.kind === 'equation').length
const romans = L.blocks.filter(b => b.kind === 'list' && (b as any).marker === 'roman').length
console.log('formula cards:', formulas, '(>= 3):', formulas >= 3 ? 'OK' : 'BAD')
if (formulas < 3) flag('formula cards < 3')
console.log('equation blocks:', eqs, '(>= 1):', eqs >= 1 ? 'OK' : 'BAD')
if (eqs < 1) flag('equation blocks < 1')
console.log('roman lists:', romans, '(>= 1):', romans >= 1 ? 'OK' : 'BAD')
if (romans < 1) flag('roman lists < 1')

// quiz census + key (seat D pin: [1,3,2,0,0])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([1, 3, 2, 0, 0]))
if (JSON.stringify(key) !== JSON.stringify([1, 3, 2, 0, 0])) flag('quiz key != [1,3,2,0,0]')
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) flag('quiz option count != 5')
  if ((it.explain || '').length < 80) flag(`quiz explain ${it.explain?.length} chars < 80`)
  if (/\banswer\b/i.test(it.q)) flag('quiz q text mentions "answer"')
}

// exercises census (seat D pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
const ex = L.blocks.filter(b => b.kind === 'exercises') as any[]
let total = 0
const per: string[] = []
let examStyle = 0
const solFigQuestions = new Set<number>()
let qIndex = 0
let solFigs = 0
for (const s of ex) {
  for (const set of s.sets) {
    per.push(`${set.level}:${set.questions.length}`)
    for (const q of set.questions) {
      total++
      qIndex++
      if (/exam-style/i.test(q.q)) examStyle++
      if (!Array.isArray(q.solution) || q.solution.length < 3) flag(`solution array < 3 steps in ${set.level} q${qIndex}`)
      if (!q.solution[0].startsWith('Sol.')) flag(`NO Sol. lead in ${set.level} q${qIndex}`)
      if (!q.answer) flag(`NO answer in ${set.level} q${qIndex}`)
      for (const m of q.solution.slice(1)) {
        if (!/^(Take|Check|Now,|So,|or |Hence|Split|But|And|Case)/.test(m.trim())) flag(`LOOSE move in ${set.level} q${qIndex}: ${m.slice(0, 60)}`)
      }
      const nf = (q.figures ?? []).length
      solFigs += nf
      if (nf > 0) solFigQuestions.add(qIndex)
      if (nf > 2) flag(`more than 2 solution figures on q${qIndex}`)
    }
  }
}
console.log('exercises per set:', per.join(' '), '| total:', total, '| match pin:', per.join(' ') === 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2')
if (per.join(' ') !== 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2') flag('exercise level census != pin')
console.log('exam-style questions:', examStyle, '(>= 4):', examStyle >= 4 ? 'OK' : 'BAD')
if (examStyle < 4) flag('exam-style < 4')
console.log('loose (non-connective-led) moves counted above as violations')

// figures census: >= 4 body, EXACTLY 3 solution on exactly 3 distinct questions
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
console.log('body figures:', bodyFigs, '(>= 4):', bodyFigs >= 4 ? 'OK' : 'BAD')
if (bodyFigs < 4) flag('body figures < 4')
console.log('solution figures:', solFigs, '(EXACTLY 3):', solFigs === 3 ? 'OK' : 'BAD', '| on', solFigQuestions.size, 'distinct questions:', solFigQuestions.size === 3 ? 'OK' : 'BAD')
if (solFigs !== 3) flag(`solution figures ${solFigs} != 3`)
if (solFigQuestions.size !== 3) flag('solution figures not on exactly 3 distinct questions')

// caret law: no ^ in any plain-rendered string (latex/formula KaTeX keys exempt)
const plain: string[] = []
const walk = (o: any): void => {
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
for (const s of caretHits) flag(`CARET: ${s.slice(0, 90)}`)

// lone backslash-letter law (a single \ followed by a letter OUTSIDE KaTeX fields)
const outsideKatex = plain.map(s => s.replace(/\$[^$]*\$/g, ' M '))
const lone = outsideKatex.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits (outside KaTeX spans):', lone.length)
for (const s of lone) flag(`LONE: ${s.slice(0, 90)}`)

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
const figN = figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length
console.log('Figure-N prefixes:', figN)
if (figN > 0) flag('Figure-N prefix in a caption')

// apostrophe hygiene: straight ' only
const curly = plain.filter(s => /[\u2018\u2019]/.test(s))
console.log('curly-apostrophe hits:', curly.length)
for (const s of curly) flag(`CURLY: ${s.slice(0, 70)}`)

// SVG discipline: halo on every text, U+2212 minus, labels >= 11px, palette-only hexes
const PALETTE = new Set(['#1c1917', '#65a30d', '#16a34a', '#166534', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
const allSvgs: Array<{ svg: string; where: string }> = []
for (const b of L.blocks) if (b.kind === 'figure') allSvgs.push({ svg: (b as any).svg, where: 'body' })
for (const s of ex) for (const set of s.sets) for (const q of set.questions) for (const f of q.figures ?? []) allSvgs.push({ svg: f.svg, where: 'solution' })
let haloMiss = 0
let smallLabel = 0
let hyphenMinus = 0
let badHex = 0
for (const { svg, where } of allSvgs) {
  const texts = svg.match(/<text[^>]*>[^<]*<\/text>/g) ?? []
  for (const t of texts) {
    const isWhiteFill = /fill="#ffffff"/.test(t)
    if (!/stroke="#ffffff"/.test(t) && !isWhiteFill) haloMiss++
    const m = t.match(/font-size="([\d.]+)"/)
    if (!m || parseFloat(m[1]) < 11) smallLabel++
    if (/\d\s?-\s?\d/.test(t)) hyphenMinus++
  }
  const hexes = svg.match(/#[0-9a-fA-F]{3,8}/g) ?? []
  for (const hx of hexes) if (!PALETTE.has(hx.toLowerCase())) { badHex++; flag(`${where} figure off-palette hex ${hx}`) }
  if (!/role="img"/.test(svg) || !/aria-label="/.test(svg)) flag(`${where} figure missing role/aria-label`)
  if (/\^|->|##/.test(svg.replace(/aria-label="[^"]*"/, ''))) flag(`${where} figure carries ^ or -> or ## outside aria-label`)
}
console.log(`SVG audit over ${allSvgs.length} figures: halo misses ${haloMiss} | labels < 11px ${smallLabel} | hyphen-minus in text ${hyphenMinus} | off-palette ${badHex}`)
if (haloMiss > 0) flag(`${haloMiss} SVG text nodes lack the white halo`)
if (smallLabel > 0) flag(`${smallLabel} SVG labels < 11px`)
if (hyphenMinus > 0) flag(`${hyphenMinus} SVG texts use hyphen-minus between digits (want U+2212)`)

// body figures referenced by surrounding prose (needle phrases)
const prose = L.blocks.filter(b => b.kind === 'para').map(b => (b as any).text).join(' ') + ' ' + calls.map(c => c.text).join(' ')
const refs = [
  ['microscope geometry', 'geometry figure'],
  ['trade invariance', 'trade figure'],
  ['which-path ledger', 'ledger figure'],
  ['build-up', 'build-up figure'],
]
for (const [name, needle] of refs) {
  const ok = prose.toLowerCase().includes(needle.toLowerCase())
  console.log(`prose references ${name} ("${needle}"):` + (ok ? ' yes' : ' MISSING'))
  if (!ok) flag(`prose never references the ${name} figure`)
}

console.log(bad === 0 ? 'HARNESS CLEAN — all floors satisfied' : `HARNESS: ${bad} violation(s)`)
console.log('DONE')
