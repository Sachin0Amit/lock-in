import { lessonMod4A } from './part-mod4A'
import { countLessonWords } from '../../../src/data/library/types'

const L = lessonMod4A
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('counted words:', countLessonWords(L))

// quiz census + key (seat A pin: [0,4,4,1,2])
const quizzes = L.blocks.filter(b => b.kind === 'quiz') as Array<{ items: { answer: number; options: string[]; explain: string }[] }>
const key = quizzes.flatMap(q => q.items.map(i => i.answer))
console.log('quiz blocks:', quizzes.length, '| quiz key:', JSON.stringify(key), '| items:', key.length, '| match pin:', JSON.stringify(key) === JSON.stringify([0, 4, 4, 1, 2]))
for (const q of quizzes) for (const it of q.items) {
  if (it.options.length !== 5) console.log('BAD option count')
  if ((it.explain || '').length < 40) console.log('SHORT explain:', it.explain?.length)
}

// exercises census (seat A pin: L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 = 15)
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

// figures census: 4 body figure blocks + questions carrying solution figures
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
let solFigs = 0; let figQs = 0
for (const s of ex) for (const set of s.sets) for (const q of set.questions) {
  if ((q.figures ?? []).length > 0) figQs++
  solFigs += (q.figures ?? []).length
}
console.log('body figures:', bodyFigs, '(need >= 4) | solution figures:', solFigs, '(need >= 3) | solution-figure questions:', figQs, '(need >= 3)')

// table / derivation / example census
const tables = L.blocks.filter(b => b.kind === 'table').length
const derivs = L.blocks.filter(b => b.kind === 'derivation').length
const examples = L.blocks.filter(b => b.kind === 'example').length
console.log('tables:', tables, '| derivations:', derivs, '| examples (Illustrations):', examples)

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

// no 'Figure N' prefixes in captions
const figCaps = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.caption)
console.log('Figure-N prefixes:', figCaps.filter(c => /^Figure\s*-?\s*\d/i.test(c)).length)

// SVG hygiene: every figure svg carries an aria-label, and text uses U+2212 if a minus appears
const bodySvgs = (L.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
const solSvgs: string[] = []
for (const s of ex) for (const set of s.sets) for (const q of set.questions) for (const f of q.figures ?? []) solSvgs.push(f.svg)
let svgBad = 0
for (const s of [...bodySvgs, ...solSvgs]) {
  if (!s.includes('aria-label')) { svgBad++; console.log('  SVG missing aria-label:', s.slice(0, 60)) }
  if (/<text[^>]*>[^<]*-</.test(s)) { svgBad++; console.log('  SVG hyphen-minus in text:', s.match(/<text[^>]*>[^<]*-/)?.[0]?.slice(0, 80)) }
}
console.log('svg hygiene violations:', svgBad, '(aria-label present, no hyphen-minus in text)')

// word floor
const w = countLessonWords(L)
console.log('word floor (>= 6000):', w >= 6000 ? 'PASS' : 'FAIL', '| counted:', w)
console.log('DONE')
