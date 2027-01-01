import { lessonMod5B } from './part-mod5B'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod5B
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('prereqs:', JSON.stringify(L.prerequisites), '| sources:', JSON.stringify(L.sources))
console.log('concepts:', L.concepts.length, '| objectives:', (L.objectives ?? []).length)
console.log('counted words:', countLessonWords(L))

// quiz census + key (seat B pin: [2,1,2,4,0])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([2, 1, 2, 4, 0]))
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
  if (/\banswer\b/i.test(it.q)) console.log('QUIZ Q mentions "answer"')
}

// quiz must be the LAST content block before exercises; exercises LAST
const kinds = L.blocks.map(b => b.kind)
const lastQuiz = kinds.lastIndexOf('quiz'), exIdx = kinds.lastIndexOf('exercises')
console.log('quiz before exercises:', lastQuiz < exIdx && lastQuiz >= 0, '| exercises last:', exIdx === kinds.length - 1)

// exercises census (seat B pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
const ex = L.blocks.filter(b => b.kind === 'exercises') as any[]
let total = 0; const per: string[] = []; let examStyle = 0
for (const s of ex) for (const set of s.sets) {
  per.push(`${set.level}:${set.questions.length}`)
  for (const q of set.questions) {
    total++
    if (!Array.isArray(q.solution) || q.solution.length < 3) console.log('BAD solution array (<3 steps) in', set.level)
    if (!q.solution[0].startsWith('Sol.')) console.log('NO Sol. lead in', set.level)
    if (!q.answer) console.log('NO answer in', set.level)
    if (/\bexam-style\b/i.test(q.q)) examStyle++
    const last = q.solution[q.solution.length - 1]
    if (!/^answer:/.test(last)) console.log('NO terminal answer: line in', set.level, ':', last.slice(0, 50))
  }
}
console.log('exercises per set:', per.join(' '), '| total:', total, '| match pin:', per.join(' ') === 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2', '| exam-style >= 4:', examStyle, examStyle >= 4 ? 'OK' : 'FAIL')

// connective-led move census (Split/Take/Check/Now,/So,/or/Hence after the Sol. lead)
let loose = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  const moves: string[] = q.solution.slice(1, -1)
  for (const m of moves) {
    if (!/^(Take|Check|Now,|So,|or |Hence|Split|But|And|Case)/.test(m.trim())) { loose++; console.log('LOOSE move in', set.level, ':', m.slice(0, 60)) }
  }
}
console.log('loose (non-connective-led) moves:', loose)

// figures census: >= 4 body; EXACTLY 3 solution figures on 3 DISTINCT questions
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0; let figQs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  const n = (q.figures ?? []).length
  solFigs += n
  if (n > 0) figQs++
}
console.log('body figures:', bodyFigs, '(need >= 4) | solution figures:', solFigs, '(need exactly 3) on', figQs, 'distinct questions (need 3)')

// table / derivation / example / formula / equation / terms census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation').length
const examples = L.blocks.filter(b => b.kind === 'example').length
const formulas = L.blocks.filter(b => b.kind === 'formula').length
const equations = L.blocks.filter(b => b.kind === 'equation').length
const terms = L.blocks.filter(b => b.kind === 'terms').length
const callouts = L.blocks.filter(b => b.kind === 'callout').length
const defCallouts = L.blocks.filter(b => b.kind === 'callout' && (b as any).tone === 'definition').length
const romanLists = L.blocks.filter(b => b.kind === 'list' && (b as any).marker === 'roman').length
console.log('tables:', tables, '| derivations:', derivs, '| examples:', examples, '| formula cards:', formulas, '| equation blocks:', equations, '| terms blocks:', terms, '| callouts:', callouts, '(definition:', defCallouts, ') | roman lists:', romanLists)
const defText = L.blocks.filter(b => b.kind === 'callout' && (b as any).tone === 'definition').map(b => (b as any).text).join(' ')
console.log('definition callout has five-year-old line:', defText.includes('In five-year-old words:'))

// derivation steps >= 3, examples steps >= 3
for (const b of L.blocks as any[]) {
  if (b.kind === 'derivation' && b.steps.length < 3) console.log('BAD derivation step count')
  if (b.kind === 'example' && b.steps.length < 3) console.log('BAD example step count')
  if (b.kind === 'example' && !b.answer) console.log('BAD example missing answer:', b.title)
}

// para/heading floors: >= 18 paras, >= 6 headings, every heading followed by >= 2 paras
const paras = L.blocks.filter(b => b.kind === 'para').length
const headings = L.blocks.filter(b => b.kind === 'heading').length
let badHeading = 0
for (let i = 0; i < L.blocks.length; i++) {
  if (L.blocks[i].kind === 'heading') {
    let p = 0
    for (let j = i + 1; j < L.blocks.length && L.blocks[j].kind !== 'heading'; j++) if (L.blocks[j].kind === 'para') p++
    if (p < 2) { badHeading++; console.log('HEADING with < 2 paras before next heading:', (L.blocks[i] as any).text) }
  }
}
console.log('paras:', paras, '(need >= 18) | headings:', headings, '(need >= 6) | headings with < 2 paras:', badHeading)

// terms census 5-8 pairs; concepts 5-8; objectives >= 4
const termItems = L.blocks.filter(b => b.kind === 'terms').flatMap(b => (b as any).items)
console.log('term pairs:', termItems.length, '(need 5-8)')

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

// lone backslash-letter law (a single \ followed by a letter OUTSIDE KaTeX fields;
// $...$ spans in plain fields are KaTeX and exempt per COMMON_SPEC — strip them first)
const outsideKatex = plain.map(s => s.replace(/\$[^$]*\$/g, ' M '))
const lone = outsideKatex.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits (outside KaTeX spans):', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(cc => /^Figure\s*-?\s*\d/i.test(cc)).length)

// apostrophe hygiene: straight ' only — no U+2018/U+2019 anywhere in the data
const curly = plain.filter(s => /[\u2018\u2019]/.test(s))
console.log('curly-apostrophe hits:', curly.length)
for (const s of curly) console.log('  CURLY:', s.slice(0, 70))

// minus hygiene: SVG text uses U+2212 where a minus is meant (informational scan:
// no hyphen-minus directly between digits inside SVG <text> nodes)
const svgs = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
let svgHyphen = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []
  for (const t of texts) if (/\d\s?-\s?\d/.test(t)) svgHyphen++
}
console.log('SVG text hyphen-minus-between-digits hits:', svgHyphen, '(want 0; U+2212 only)')

// SVG text hygiene: no $, no markup tags inside text, no ->, font + halo present
let svgBad = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []
  for (const t of texts) {
    if (t.includes('$') || t.includes('->') || t.includes('##') || t.includes('^')) { svgBad++; console.log('  SVG-TEXT BAD:', t.slice(0, 80)) }
  }
  if (!s.includes('role="img"') || !s.includes('aria-label')) { svgBad++; console.log('  SVG missing role/aria') }
  if (!s.includes('paint-order="stroke"')) { svgBad++; console.log('  SVG missing halo') }
}
console.log('svg hygiene hits:', svgBad, '(want 0)')

// body figures referenced by prose: each figure caption's key noun should appear in prose text
const proseWords = L.blocks.filter(b => b.kind === 'para').map(b => (b as any).text).join(' ')
const refs = [
  ['apparatus', 'apparatus figure'],
  ['Bragg geometry', 'Bragg-geometry figure'],
  ['spike', 'intensity figure'],
  ['scan', 'scan figure'],
]
for (const [name, needle] of refs) {
  console.log(`prose references ${name}:`, proseWords.toLowerCase().includes(needle.toLowerCase()) ? 'yes' : 'MISSING')
}

console.log('DONE')
