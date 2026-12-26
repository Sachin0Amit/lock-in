import { lessonMod4E } from './part-mod4E'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod4E
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('counted words:', countLessonWords(L))

// quiz census + key (seat E pin: [0,3,0,4,2])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([0, 3, 0, 4, 2]))
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
}

// exercises census (seat E pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
const ex = L.blocks.filter(b => b.kind === 'exercises') as any[]
let total = 0; const per: string[] = []
for (const s of ex) for (const set of s.sets) {
  per.push(`${set.level}:${set.questions.length}`)
  for (const q of set.questions) {
    total++
    if (!Array.isArray(q.solution) || q.solution.length < 2) console.log('BAD solution array in', set.level)
    if (!q.solution[0].startsWith('Sol.')) console.log('NO Sol. lead in', set.level)
    if (!q.answer) console.log('NO answer in', set.level)
  }
}
console.log('exercises per set:', per.join(' '), '| total:', total, '| match pin:', per.join(' ') === 'L1:2 L2:3 L3:3 L4:3 L5:2 L6:2')

// connective-led move census (Split/Take/Check/Now,/So,/or/Hence after the Sol. lead)
let loose = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  const moves: string[] = q.solution.slice(1)
  for (const m of moves) {
    if (!/^(Take|Check|Now,|So,|or |Hence|Split|But|And|Case)/.test(m.trim())) { loose++; console.log('LOOSE move in', set.level, ':', m.slice(0, 60)) }
  }
}
console.log('loose (non-connective-led) moves:', loose)

// figures census
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
console.log('body figures:', bodyFigs, '(need >= 4) | solution figures:', solFigs, '(need >= 3)')

// table / derivation / example census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation').length
const examples = L.blocks.filter(b => b.kind === 'example').length
console.log('tables:', tables, '| derivations:', derivs, '| examples (Illustrations):', examples)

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

// lone backslash-letter law (a single \ followed by a letter OUTSIDE KaTeX fields;
// $...$ spans in plain fields are KaTeX and exempt per COMMON_SPEC — strip them first)
const outsideKatex = plain.map(s => s.replace(/\$[^$]*\$/g, ' M '))
const lone = outsideKatex.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits (outside KaTeX spans):', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length)

// apostrophe hygiene: straight ' only — no U+2019 anywhere in the data
const curly = plain.filter(s => /[\u2018\u2019]/.test(s))
console.log('curly-apostrophe hits:', curly.length)
for (const s of curly) console.log('  CURLY:', s.slice(0, 70))

// minus hygiene: SVG text uses U+2212 where a minus is meant (informational scan:
// no hyphen-minus directly glued to a digit inside SVG <text> nodes)
const svgs = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
let svgHyphen = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []
  for (const t of texts) if (/\d\s?-\s?\d/.test(t)) svgHyphen++
}
console.log('SVG text hyphen-minus-between-digits hits:', svgHyphen, '(want 0; U+2212 only)')

// body figures referenced by prose: each figure caption's key noun should appear in prose text
const proseWords = L.blocks.filter(b => b.kind === 'para').map(b => (b as any).text).join(' ')
const refs = [
  ['tube cross-section', 'tube cross-section figure'],
  ['two dials', 'two-dials figure'],
  ['filtration', 'filtration figure'],
  ['Bragg geometry', 'Bragg figure'],
]
for (const [name, needle] of refs) {
  console.log(`prose references ${name}:`, proseWords.toLowerCase().includes(needle.toLowerCase()) ? 'yes' : 'MISSING')
}

console.log('DONE')
