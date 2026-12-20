import { lessonMod3D } from './part-mod3D'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod3D
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('counted words:', countLessonWords(L))

// quiz census + key
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([4,0,2,4,3]))
for (const q of quizzes) for (const it of (q as any).items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
}

// exercises census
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
console.log('exercises per set:', per.join(' '), '| total:', total)

// figures census
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
console.log('body figures:', bodyFigs, '(need >= 4)', '| solution figures:', solFigs, '(need >= 3)')

// other census bars
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation').length
const examples = L.blocks.filter(b => b.kind === 'example').length
const terms = L.blocks.filter(b => b.kind === 'terms').length
console.log('tables:', tables, '| derivations:', derivs, '| examples:', examples, '| terms:', terms)

// caret law: no ^ in any plain-rendered string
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
const stripMath = (s: string) => s.replace(/\$[^$]*\$/g, '')  // carets/backslashes inside $...$ KaTeX are legal
const caretHits = plain.map(stripMath).filter(s => s.includes('^'))
console.log('caret violations in plain fields:', caretHits.length)
for (const s of caretHits) console.log('  CARET:', s.slice(0, 90))

// lone backslash-letter law (a single \ followed by a letter outside TeX fields)
const lone = plain.map(stripMath).filter(s => /\\[a-zA-Z]/.test(s))
console.log('lone backslash-letter hits:', lone.length)
for (const s of lone) console.log('  LONE:', s.slice(0, 90))

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length)

console.log('DONE')
