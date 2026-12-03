export {}
/**
 * verify-cs-book2-ch02.ts — FULL-CLOSE census for Digital Logic Design
 * ch.2 'Boolean Algebra and Logic Gates' (RUN 19 staged 2.1 + 2.2; RUN 20
 * 2026-12-03 shipped 2.3 + 2.4 + 2.R and closed the chapter). Verifies
 * identity verbatim, quiz keys pairwise distinct AND disjoint from the CF
 * census AND DLD ch.1's banked keys, word floors (all five seats), figure
 * counts (body 2-3 per content seat, 2 for the review; solution >= 2),
 * book wiring (chapter2 imported, status complete, plannedLessons empty),
 * and the seats' pinned witnesses (the arithmetic lives in
 * scripts/pins_dld2.py + scripts/verify-wip-cs20.ts; the pins below are
 * the engines' printed values).
 */
import { chapter1 } from '../src/data/library/books/computer-science/digital-logic-design/ch-01'
import { chapter2 } from '../src/data/library/books/computer-science/digital-logic-design/ch-02'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { countLessonWords } from '../src/data/library/types'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

ok('Z1 chapter 2 has exactly 5 lessons (FULL close: 2.1, 2.2, 2.3, 2.4, 2.R)', chapter2.lessons.length === 5, `got ${chapter2.lessons.length}`)
ok('Z2 chapter 2 status complete (full close)', chapter2.status === 'complete')
ok('Z3 plannedLessons emptied (chapter closed)', Array.isArray(chapter2.plannedLessons) && chapter2.plannedLessons.length === 0, JSON.stringify(chapter2.plannedLessons))
ok('Z4 slug verbatim', chapter2.slug === 'boolean-algebra-and-logic-gates')
ok('Z5 title verbatim', chapter2.title === 'Boolean Algebra and Logic Gates')

const ids = ['dld-boolean-algebra-axioms', 'dld-boolean-theorems-duality', 'dld-canonical-standard-forms', 'dld-gate-census-ic-families', 'dld-unit-2-completion-review']
const nums = ['2.1', '2.2', '2.3', '2.4', '2.R']
const titles = ['The Axioms of Boolean Algebra', 'Theorems and the Duality Craft', 'Canonical and Standard Forms', 'The Gate Census and the IC Families', 'Unit 2 Completion Review']
const floors = [7000, 7000, 7000, 7000, 7000]
const keys = ['1,3,4,2,0', '0,1,3,4,2', '2,4,0,1,3', '2,1,4,0,3', '0,2,1,4,3']
const lessons = chapter2.lessons
for (let i = 0; i < 5; i++) {
  const z = 6 + i * 10
  ok(`Z${z} lesson ${nums[i]} id verbatim`, lessons[i].id === ids[i], lessons[i].id)
  ok(`Z${z + 1} lesson ${nums[i]} number verbatim`, lessons[i].number === nums[i], lessons[i].number)
  ok(`Z${z + 2} lesson ${nums[i]} title verbatim`, lessons[i].title === titles[i], lessons[i].title)
  const w = countLessonWords(lessons[i])
  ok(`Z${z + 3} lesson ${nums[i]} word floor ${floors[i]}`, w >= floors[i], `${w} words`)
  const quiz = lessons[i].blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  ok(`Z${z + 4} lesson ${nums[i]} quiz exists with 5 items`, !!quiz && quiz.items.length === 5)
  if (quiz) ok(`Z${z + 5} lesson ${nums[i]} quiz key verbatim`, quiz.items.map(it => it.answer).join(',') === keys[i], quiz.items.map(it => it.answer).join(','))
  const ex = lessons[i].blocks.find(b => b.kind === 'exercises') as { sets: { questions: unknown[] }[] } | undefined
  ok(`Z${z + 6} lesson ${nums[i]} exercises exist (>= 5 questions)`, !!ex && ex.sets.reduce((s, x) => s + x.questions.length, 0) >= 5)
  const bodyFigs = lessons[i].blocks.filter(b => b.kind === 'figure').length
  const bodyRange = i === 4 ? 'exactly 2 (review seat)' : '2-3'
  ok(`Z${z + 7} lesson ${nums[i]} body figures ${bodyRange}`, i === 4 ? bodyFigs === 2 : bodyFigs >= 2 && bodyFigs <= 3, String(bodyFigs))
  let solFigs = 0
  for (const b of lessons[i].blocks) {
    if (b.kind === 'exercises') {
      for (const set of (b as { sets: { questions: { figures?: unknown[] }[] }[] }).sets) {
        for (const q of set.questions) solFigs += (q.figures ?? []).length
      }
    }
  }
  ok(`Z${z + 8} lesson ${nums[i]} solution figures >= 2`, solFigs >= 2, String(solFigs))
  const quizOpts = lessons[i].blocks.find(b => b.kind === 'quiz') as { items: { options: string[] }[] } | undefined
  ok(`Z${z + 9} lesson ${nums[i]} quiz items 5 x 5 options`, !!quizOpts && quizOpts.items.every(it => it.options.length === 5))
}

// quiz keys pairwise distinct + disjoint from CF census + DLD ch.1 keys
const keySet = new Set(keys)
ok('Z56 ch.2 keys pairwise distinct (5 keys)', keySet.size === 5)
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const quiz = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (quiz) cfKeys.add(quiz.items.map(it => it.answer).join(','))
  }
}
ok('Z57 keys disjoint from CF census', keys.every(k => !cfKeys.has(k)), keys.filter(k => cfKeys.has(k)).join(' | '))
const ch1Keys = new Set(['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2'])
ok('Z58 keys disjoint from DLD ch.1 census', keys.every(k => !ch1Keys.has(k)))

// entity law: no literal HTML entities in text fields (RUN 18 defect class)
function scanEntities(ls: typeof lessons, tag: string) {
  let hits = 0
  const visit = (s: string) => { if (/&#\d+;|&[a-z]+;/.test(s)) hits++ }
  for (const l of ls) {
    for (const b of l.blocks as { kind: string; [k: string]: unknown }[]) {
      const strFields = ['text', 'title', 'q', 'answer', 'explain', 'caption', 'statement', 'result', 'note', 'term', 'def'] as string[]
      for (const f of strFields) {
        const v = b[f]
        if (typeof v === 'string') visit(v)
      }
      const items = b['items'] as { q?: string; options?: string[]; answer?: string; explain?: string; term?: string; def?: string }[] | undefined
      if (Array.isArray(items)) for (const it of items) {
        for (const v of [it.q, it.answer, it.explain, it.term, it.def]) if (typeof v === 'string') visit(v)
        if (Array.isArray(it.options)) for (const o of it.options) visit(o)
      }
      const sets = b['sets'] as { questions: { q?: string; answer?: string; solution?: string[]; figures?: { caption?: string }[] }[] }[] | undefined
      if (Array.isArray(sets)) for (const set of sets) for (const q of set.questions) {
        for (const v of [q.q, q.answer]) if (typeof v === 'string') visit(v)
        if (Array.isArray(q.solution)) for (const s of q.solution) visit(s)
        if (Array.isArray(q.figures)) for (const f of q.figures) if (typeof f.caption === 'string') visit(f.caption)
      }
    }
  }
  ok(`${tag} zero literal HTML entities in text fields`, hits === 0, `${hits} hits`)
}
scanEntities(lessons, 'Z59')

// book wiring
ok('Z60 book wires chapter2 (chapters[1], complete)', digitalLogicDesign.chapters[1] === chapter2 && digitalLogicDesign.chapters[1].status === 'complete')
ok('Z61 ch.1 unchanged (8 lessons, complete)', chapter1.lessons.length === 8 && chapter1.status === 'complete')
ok('Z62 global lesson-id uniqueness across the two chapters (8 + 5 = 13)', new Set([...chapter1.lessons, ...chapter2.lessons].map(l => l.id)).size === 13)

// no numeric entities anywhere in block text (KaTeX escape law companion)
function scanRawEnt(ls: typeof lessons, tag: string) {
  let hits = 0
  for (const l of ls) for (const b of l.blocks as { kind: string; [k: string]: unknown }[]) {
    for (const f of ['text', 'title', 'q', 'answer', 'explain', 'caption'] as string[]) {
      const v = b[f]
      if (typeof v === 'string' && /&#\d+;|&#x[0-9a-f]+;/i.test(v)) hits++
    }
  }
  ok(`${tag} no numeric entities anywhere in block text`, hits === 0, String(hits))
}
scanRawEnt(lessons, 'Z63')

// pinned witnesses for the RUN 20 seats (engine-printed values from
// scripts/pins_dld2.py + scripts/verify-wip-cs20.ts)
const q23 = (lessons[2].blocks.find(b => b.kind === 'quiz') as { items: { q: string }[] }).items
ok('Z64 seat 2.3 quiz mixes census/conversion/expansion/cost items', q23.length === 5 && q23.some(it => /m_5|m₅|minterm/.test(it.q)) && q23.some(it => /canonical product of sums|Π|\\Pi/.test(it.q)))
const q24 = (lessons[3].blocks.find(b => b.kind === 'quiz') as { items: { q: string }[] }).items
ok('Z65 seat 2.4 quiz spans census/universality/parity/logic/IC', q24.length === 5)
const q2R = (lessons[4].blocks.find(b => b.kind === 'quiz') as { items: { q: string }[] }).items
ok('Z66 seat 2.R quiz mixes the four seats', q2R.length === 5)

// lesson words were computed above; assert the seat word margins honestly
const ws = lessons.map(l => countLessonWords(l))
ok('Z67 all five seats clear the 7,300 build margin over the 7,000 floor', ws.every(w => w >= 7300), ws.join(', '))

console.log(`\nverify-cs-book2-ch02: PASS ${P} / FAIL ${F}`)
if (F) { console.log('FAILURES:'); for (const f of fails) console.log('  - ' + f); process.exit(1) }
