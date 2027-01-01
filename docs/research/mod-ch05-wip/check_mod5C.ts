import { lessonMod5C } from './part-mod5C'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod5C
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('prereqs:', JSON.stringify(L.prerequisites), '| sources:', JSON.stringify(L.sources))
console.log('counted words:', countLessonWords(L))

let problems = 0
const bad = (msg: string): void => { problems++; console.log('PROBLEM:', msg) }

// pinned identity (seat C)
if (L.id !== 'mod-uncertainty-pair') bad('id not mod-uncertainty-pair')
if (L.number !== '5.3') bad('number not 5.3')
if (JSON.stringify(L.prerequisites) !== JSON.stringify(['mod-de-broglie-matter-waves', 'mod-davisson-germer'])) bad('prereqs off-pin')
if (JSON.stringify(L.sources) !== JSON.stringify(['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves'])) bad('sources off-pin')

// quiz census + key (seat C pin: [4,4,0,2,3])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { q: string; answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([4, 4, 0, 2, 3]))
if (JSON.stringify(key) !== JSON.stringify([4, 4, 0, 2, 3])) bad('quiz key off-pin')
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) bad('BAD option count')
  if ((it.explain || '').length < 40) bad(`SHORT explain (<40): ${it.explain?.slice(0, 40)}`)
  else if ((it.explain || '').length < 80) console.log('explain 40-80 chars (floor ok, aim 80+):', it.explain?.length)
  if (/answer/i.test(it.q)) bad('quiz q mentions "answer"')
}

// exercises census (seat C pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
const ex = L.blocks.filter(b => b.kind === 'exercises') as any[]
let total = 0; const per: string[] = []; let examStyle = 0; const qsWithFigs: number[] = []
for (const s of ex) for (const set of s.sets) {
  per.push(`${set.level}:${set.questions.length}`)
  for (const q of set.questions) {
    total++
    if (typeof q.q === 'string' && /exam-style/i.test(q.q)) examStyle++
    if (!Array.isArray(q.solution) || q.solution.length < 3) bad(`solution array < 3 steps in ${set.level}`)
    if (Array.isArray(q.solution) && !q.solution[0].startsWith('Sol.')) bad(`NO Sol. lead in ${set.level}`)
    if (!q.answer) bad(`NO answer in ${set.level}`)
    if ((q.figures ?? []).length > 0) qsWithFigs.push((q.figures ?? []).length)
  }
}
console.log('exercises per set:', per.join(' '), '| total:', total, '| match pin:', per.join(' ') === 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2')
if (per.join(' ') !== 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2') bad('exercise census off-pin')
console.log('exam-style labeled questions:', examStyle, '(need >= 4) | questions with solution figures:', qsWithFigs.length, 'spreads:', qsWithFigs.join(','))

// connective-led move census (Split/Take/Check/Now,/So,/or/Hence after the Sol. lead)
let loose = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  const moves: string[] = q.solution.slice(1)
  for (const m of moves) {
    if (!/^(Take|Check|Now,|So,|or |Hence|Split|But|And|Case)/.test(m.trim())) { loose++; console.log('LOOSE move in', set.level, ':', m.slice(0, 60)) }
  }
}
console.log('loose (non-connective-led) exercise moves:', loose)

// figures census: >= 4 body, EXACTLY 3 solution figures over exactly 3 distinct questions
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
console.log('body figures:', bodyFigs, '(need >= 4) | solution figures:', solFigs, '(need EXACTLY 3 on 3 distinct questions)')
if (bodyFigs < 4) bad('body figures < 4')
if (solFigs !== 3) bad('solution figures != 3')
if (qsWithFigs.length !== 3) bad('solution figures not on exactly 3 distinct questions')

// table / derivation / example census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation') as any[]
const examples = L.blocks.filter(b => b.kind === 'example') as any[]
console.log('tables:', tables, '(need >= 1) | derivations:', derivs.length, '(need >= 1, >= 3 steps) | examples:', examples.length, '(need >= 2, >= 3 steps each)')
if (tables < 1) bad('no table')
for (const d of derivs) if (d.steps.length < 3) bad('derivation < 3 steps')
if (examples.length < 2) bad('examples < 2')
for (const e2 of examples) if (e2.steps.length < 3) bad('an example has < 3 steps')

// structural census (COMMON_SPEC floors)
const kinds = L.blocks.map(b => (b as any).kind)
const nParas = kinds.filter(k => k === 'para').length
const nHeads = kinds.filter(k => k === 'heading').length
const callouts = L.blocks.filter(b => b.kind === 'callout') as any[]
const termsBlocks = L.blocks.filter(b => b.kind === 'terms') as any[]
const nTerms = termsBlocks.reduce((a, t) => a + t.items.length, 0)
const formulas = kinds.filter(k => k === 'formula').length
const equations = kinds.filter(k => k === 'equation').length
const romanLists = L.blocks.filter(b => b.kind === 'list' && b.marker === 'roman').length
console.log('paras:', nParas, '(need >= 18) | headings:', nHeads, '(need >= 6) | callouts:', callouts.length, '(need >= 4) | terms:', nTerms, '(need 5-8)')
console.log('formula cards:', formulas, '(need >= 3) | equation blocks:', equations, '(need >= 1) | roman lists:', romanLists, '(need >= 1)')
console.log('concepts:', L.concepts?.length, '(need 5-8) | objectives:', L.objectives?.length, '(need >= 4)')
if (nParas < 18) bad('paras < 18')
if (nHeads < 6) bad('headings < 6')
if (callouts.length < 4) bad('callouts < 4')
if (nTerms < 5 || nTerms > 8) bad('terms not 5-8')
if (formulas < 3) bad('formula cards < 3')
if (equations < 1) bad('no equation block')
if (romanLists < 1) bad('no roman list')
if ((L.concepts?.length ?? 0) < 5 || (L.concepts?.length ?? 0) > 8) bad('concepts not 5-8')
if ((L.objectives?.length ?? 0) < 4) bad('objectives < 4')

// every heading followed by >= 2 paras before the next non-para block
let headFail = 0
for (let i = 0; i < L.blocks.length; i++) {
  if ((L.blocks[i] as any).kind === 'heading') {
    let k = i + 1, paras = 0
    while (k < L.blocks.length && (L.blocks[k] as any).kind === 'para') { paras++; k++ }
    if (paras < 2) { headFail++; console.log('heading with < 2 paras:', (L.blocks[i] as any).text) }
  }
}
console.log('headings with < 2 paras before the next block:', headFail, '(want 0)')
if (headFail > 0) bad('a heading lacks 2 following paras')

// definition callout carries the five-year-old line
const hasDef5yo = callouts.some(c => c.tone === 'definition' && /In five-year-old words:/.test(c.text))
console.log('definition callout with "In five-year-old words:" line:', hasDef5yo ? 'yes' : 'MISSING')
if (!hasDef5yo) bad('definition callout lacks the five-year-old line')

// quiz sits as the LAST content block before exercises; exercises LAST
const lastTwo = kinds.slice(-2)
console.log('last two blocks:', lastTwo.join(', '), '(want quiz, exercises)')
if (lastTwo[0] !== 'quiz' || lastTwo[1] !== 'exercises') bad('quiz/exercises not last two blocks in order')

// caret law: no ^ in any plain-rendered string (latex/formula KaTeX keys exempt)
const plain: string[] = []
const walk = (o: any, depth = 0) => {
  if (typeof o === 'string') plain.push(o)
  else if (Array.isArray(o)) o.forEach(x => walk(x, depth + 1))
  else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      if (k === 'latex' || k === 'formula') continue // KaTeX fields may hold ^
      walk(v, depth + 1)
    }
  }
}
walk(L.blocks)
const caretHits = plain.filter(s => s.includes('^'))
console.log('caret violations in plain fields:', caretHits.length)
for (const s of caretHits) console.log('  CARET:', s.slice(0, 90))
if (caretHits.length > 0) bad('caret in plain fields')

// lone backslash-letter law (a single \ followed by a letter OUTSIDE KaTeX fields;
// $...$ spans in plain fields are KaTeX and exempt per COMMON_SPEC — strip them first)
const outsideKatex = plain.map(s => s.replace(/\$[^$]*\$/g, ' M '))
const lone = outsideKatex.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits (outside KaTeX spans):', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))
if (lone.length > 0) bad('lone backslash-letter outside KaTeX')

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(cc => /^Figure\s*-?\s*\d/i.test(cc)).length, '(want 0)')

// apostrophe hygiene: straight ' only — no U+2019 anywhere in the data
const curly = plain.filter(s => /[\u2018\u2019]/.test(s))
console.log('curly-apostrophe hits:', curly.length, '(want 0)')
for (const s of curly) console.log('  CURLY:', s.slice(0, 70))
if (curly.length > 0) bad('curly apostrophes present')

// minus hygiene: SVG text uses U+2212 where a minus is meant
const svgs = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
let svgHyphen = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []
  for (const t of texts) if (/\d\s?-\s?\d/.test(t)) svgHyphen++
}
console.log('SVG text hyphen-minus-between-digits hits:', svgHyphen, '(want 0; U+2212 only)')
if (svgHyphen > 0) bad('SVG hyphen-minus between digits')

// SVG halo law: every <text> carries the white halo unless pure white fill
let haloMiss = 0; let smallLabel = 0; let arrowChain = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>/g) ?? []
  for (const t of texts) {
    if (!/paint-order="stroke"/.test(t) && !/fill="#ffffff"/.test(t)) haloMiss++
    const m = t.match(/font-size="([\d.]+)"/)
    if (m && parseFloat(m[1]) < 11) smallLabel++
  }
  if (/&lt;|<\/text>[^<]*<\/text>/.test(s)) { /* noop */ }
  if (/->/.test(s)) arrowChain++
}
const exSvgs: string[] = []
for (const s of ex) for (const set of s.sets) for (const q of set.questions) for (const f of q.figures ?? []) exSvgs.push(f.svg)
for (const s of exSvgs) {
  const texts = s.match(/<text[^>]*>/g) ?? []
  for (const t of texts) if (!/paint-order="stroke"/.test(t) && !/fill="#ffffff"/.test(t)) haloMiss++
  const m2 = texts.map(t => t.match(/font-size="([\d.]+)"/)).filter(Boolean).map(m => parseFloat(m![1]))
  if (m2.some(v => v < 11)) smallLabel++
}
console.log('SVG <text> without white halo:', haloMiss, '(want 0) | labels < 11px:', smallLabel, '(want 0) | svg with "->":', arrowChain, '(want 0)')
if (haloMiss > 0) bad('SVG text missing white halo')
if (smallLabel > 0) bad('SVG labels < 11px')

// palette law: no blue/indigo, no retired hexes anywhere in svg strings or text
const banned = ['#2563eb', '#3b82f6', '#4338ca', '#4f46e5', '#6366f1', '#1d4ed8', '#60a5fa', '#93c5fd', '#1e40af', '#1e3a8a',
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const allSvg = svgs.join(' ') + exSvgs.join(' ')
const hexHits = banned.filter(hex => allSvg.toLowerCase().includes(hex))
console.log('banned hex hits:', hexHits.length, '(want 0)', hexHits.join(' '))
if (hexHits.length > 0) bad('banned hex in figures')

// body figures referenced by prose: each figure's key name should appear in prose text
const proseWords = L.blocks.filter(b => b.kind === 'para').map(b => (b as any).text).join(' ')
const refs = [
  ['boxed-wave figure', 'boxed-wave picture'],
  ['slit figure', 'single-slit picture'],
  ['bar panel', 'confinement bars'],
  ['linewidth figure', 'line-shape sketch'],
]
for (const [name, needle] of refs) {
  const okRef = proseWords.toLowerCase().includes(needle.toLowerCase())
  console.log(`prose references ${name}:`, okRef ? 'yes' : 'MISSING')
  if (!okRef) bad(`prose does not reference ${name}`)
}

console.log('word floor 6,300:', countLessonWords(L) >= 6300 ? 'PASS' : 'FAIL — write more')
if (countLessonWords(L) < 6300) bad('counted words < 6300')
console.log(problems === 0 ? 'ALL CHECKS CLEAN' : `PROBLEMS: ${problems}`)
