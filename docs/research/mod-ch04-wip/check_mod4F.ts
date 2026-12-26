import { lessonMod4F } from './part-mod4F'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod4F
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('prereqs:', JSON.stringify(L.prerequisites), '| sources:', JSON.stringify(L.sources))
console.log('concepts:', L.concepts.length, '(need 5-8)', '| objectives:', (L.objectives ?? []).length)

const words = countLessonWords(L)
console.log('counted words:', words, '| floor 6000:', words >= 6000 ? 'PASS' : 'FAIL')

// quiz census + key (seat F pin: [1,0,2,2,4])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([1, 0, 2, 2, 4]))
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
}
// quiz must sit LAST before the exercises block
const kinds = L.blocks.map(b => b.kind)
const lastQuiz = kinds.lastIndexOf('quiz')
const exIdx = kinds.lastIndexOf('exercises')
console.log('quiz last before exercises:', lastQuiz === exIdx - 1 ? 'PASS' : `FAIL (quiz at ${lastQuiz}, exercises at ${exIdx})`)

// exercises census (seat F pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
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
console.log('tables:', tables, '(need >= 1) | derivations:', derivs, '(need >= 1) | examples (Illustrations):', examples, '(need >= 2)')

// every body figure referenced by the surrounding prose (caption keywords present in some para)
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption as string)
const paraText = (L.blocks.filter(b => b.kind === 'para') as any[]).map(b => b.text as string).join(' ')
const proseHints = ['Moseley plot', 'pair-swaps', 'prediction ledger', 'XRF fingerprint']
for (let i = 0; i < figCaps.length; i++) {
  const hint = proseHints[i] ?? ''
  const ok = paraText.toLowerCase().includes(hint.toLowerCase())
  if (!ok) console.log('FIGURE', i + 1, 'not referenced by prose (hint:', hint + ')')
}
console.log('figure prose references checked:', proseHints.length)

// caret law: no ^ in any plain-rendered string (latex/formula KaTeX keys
// exempt; $...$ spans stripped — the law allows carets/TeX inside KaTeX only)
const plain: string[] = []
const walk = (o: any) => {
  if (typeof o === 'string') plain.push(o)
  else if (Array.isArray(o)) o.forEach(x => walk(x))
  else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      if (k === 'latex' || k === 'formula') continue // KaTeX fields may hold ^
      walk(v as any)
    }
  }
}
walk(L.blocks)
const plainNoSpans = plain.map(s => s.replace(/\$[^$]*\$/g, ' '))
const caretHits = plainNoSpans.filter(s => s.includes('^'))
console.log('caret violations in plain fields:', caretHits.length)
for (const s of caretHits) console.log('  CARET:', s.slice(0, 90))

// lone backslash-letter law (a single \ followed by a letter outside KaTeX spans)
const lone = plainNoSpans.filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits:', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))

// no 'Figure N' prefixes in captions
console.log('Figure-N prefixes:', figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length)

// palette hygiene: no blue/indigo, no retired hexes anywhere in SVG strings
const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'exercises') for (const s of (b as any).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const badHex = svgs.filter(s => /#(?:0000ff|000080|4169e1|1e293b|64748b|3b82f6|6366f1|8b5cf6)/i.test(s) || retired.some(h => s.toLowerCase().includes(h)))
console.log('SVG palette violations (blue/indigo/retired):', badHex.length)

// minus hygiene: hyphen-minus used as a math minus inside SVG text nodes (informational)
let svgHyphenMinus = 0
for (const s of svgs) {
  const texts = s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []
  for (const t of texts) if (/\d\s*-\s*\d|−/.test(t) && /-\d|\d\s*-\s*[\dZσ]/.test(t.replace(/−/g, ''))) svgHyphenMinus++
}
console.log('SVG text nodes with hyphen-minus math (should be 0, U+2212 used):', svgHyphenMinus)
console.log('DONE')
