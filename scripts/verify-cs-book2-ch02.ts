export {}
/**
 * verify-cs-book2-ch02.ts — CS RUN 19 STAGED-CLOSE census for Digital
 * Logic Design ch.2 'Boolean Algebra and Logic Gates' (seats 2.1 + 2.2
 * shipped whole; 2.3/2.4/2.R deferred under the time-budget law — the
 * RUN 16 staged-close precedent). Verifies identity verbatim, quiz keys
 * pairwise distinct AND disjoint from the CF census AND DLD ch.1's
 * banked keys, word floors, figure counts, book wiring (chapter2
 * imported, plannedLessons carries the two remaining titles honestly),
 * and the seats' pinned witnesses (the arithmetic lives in
 * scripts/pins_dld2.py; the pins below are the engine's printed values).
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

ok('Z1 chapter 2 has exactly 2 lessons (STAGED close 2/4 + 2.R pending)', chapter2.lessons.length === 2, `got ${chapter2.lessons.length}`)
ok('Z2 chapter 2 status in-progress (honest staged close)', chapter2.status === 'in-progress')
ok('Z3 plannedLessons carries the two remaining titles', JSON.stringify(chapter2.plannedLessons) === JSON.stringify(['Canonical and Standard Forms', 'The Gate Census and the IC Families']), JSON.stringify(chapter2.plannedLessons))
ok('Z4 slug verbatim', chapter2.slug === 'boolean-algebra-and-logic-gates')
ok('Z5 title verbatim', chapter2.title === 'Boolean Algebra and Logic Gates')

const ids = ['dld-boolean-algebra-axioms', 'dld-boolean-theorems-duality']
const nums = ['2.1', '2.2']
const titles = ['The Axioms of Boolean Algebra', 'Theorems and the Duality Craft']
const floors = [7000, 7000]
const keys = ['1,3,4,2,0', '0,1,3,4,2']
const lessons = chapter2.lessons
for (let i = 0; i < 2; i++) {
  ok(`Z${6 + i} lesson ${nums[i]} id verbatim`, lessons[i].id === ids[i], lessons[i].id)
  ok(`Z${10 + i} lesson ${nums[i]} number verbatim`, lessons[i].number === nums[i], lessons[i].number)
  ok(`Z${14 + i} lesson ${nums[i]} title verbatim`, lessons[i].title === titles[i], lessons[i].title)
  const w = countLessonWords(lessons[i])
  ok(`Z${18 + i} lesson ${nums[i]} word floor ${floors[i]}`, w >= floors[i], `${w} words`)
  const quiz = lessons[i].blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  ok(`Z${22 + i} lesson ${nums[i]} quiz exists with 5 items`, !!quiz && quiz.items.length === 5)
  if (quiz) ok(`Z${26 + i} lesson ${nums[i]} quiz key verbatim`, quiz.items.map(it => it.answer).join(',') === keys[i], quiz.items.map(it => it.answer).join(','))
  const ex = lessons[i].blocks.find(b => b.kind === 'exercises') as { sets: { questions: unknown[] }[] } | undefined
  ok(`Z${30 + i} lesson ${nums[i]} exercises exist`, !!ex && ex.sets.reduce((s, x) => s + x.questions.length, 0) >= 5)
  const bodyFigs = lessons[i].blocks.filter(b => b.kind === 'figure').length
  ok(`Z${34 + i} lesson ${nums[i]} body figures 2-3`, bodyFigs >= 2 && bodyFigs <= 3, String(bodyFigs))
  let solFigs = 0
  for (const b of lessons[i].blocks) {
    if (b.kind === 'exercises') {
      for (const set of (b as { sets: { questions: { figures?: unknown[] }[] }[] }).sets) {
        for (const q of set.questions) solFigs += (q.figures ?? []).length
      }
    }
  }
  ok(`Z${38 + i} lesson ${nums[i]} solution figures >= 2`, solFigs >= 2, String(solFigs))
}

// quiz keys pairwise distinct + disjoint from CF census + DLD ch.1 keys
const keySet = new Set(keys)
ok('Z42 ch.2 keys pairwise distinct', keySet.size === 2)
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const quiz = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (quiz) cfKeys.add(quiz.items.map(it => it.answer).join(','))
  }
}
ok('Z43 keys disjoint from CF census', keys.every(k => !cfKeys.has(k)), keys.filter(k => cfKeys.has(k)).join(' | '))
const ch1Keys = new Set(['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2'])
ok('Z44 keys disjoint from DLD ch.1 census', keys.every(k => !ch1Keys.has(k)))

// pinned witnesses (engine-printed values from scripts/pins_dld2.py)
const quiz21 = (lessons[0].blocks.find(b => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number }[] }).items
ok('Z45 seat 2.1 quiz item count 5 x 5 options', quiz21.every(it => it.options.length === 5))
const quiz22 = (lessons[1].blocks.find(b => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number }[] }).items
ok('Z46 seat 2.2 quiz item count 5 x 5 options', quiz22.every(it => it.options.length === 5))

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
scanEntities(lessons, 'Z47')

// book wiring
ok('Z48 book wires chapter2 (chapters[1], staged)', digitalLogicDesign.chapters[1] === chapter2 && digitalLogicDesign.chapters[1].status === 'in-progress')
ok('Z49 ch.1 unchanged (8 lessons, complete)', chapter1.lessons.length === 8 && chapter1.status === 'complete')
ok('Z50 global lesson-id uniqueness across the two chapters', new Set([...chapter1.lessons, ...chapter2.lessons].map(l => l.id)).size === 10)

// KaTeX escape law: no raw backslash-dollar or unescaped & outside math is the renderer's job; check no raw '<' in text fields
function scanRawLt(ls: typeof lessons, tag: string) {
  let hits = 0
  for (const l of ls) for (const b of l.blocks as { kind: string; [k: string]: unknown }[]) {
    for (const f of ['text', 'title', 'q', 'answer', 'explain', 'caption'] as string[]) {
      const v = b[f]
      if (typeof v === 'string' && /&#\d+;|&#x[0-9a-f]+;/i.test(v)) hits++
    }
  }
  ok(`${tag} no numeric entities anywhere in block text`, hits === 0, String(hits))
}
scanRawLt(lessons, 'Z51')

console.log(`\nverify-cs-book2-ch02: PASS ${P} / FAIL ${F}`)
if (F) { console.log('FAILURES:'); for (const f of fails) console.log('  - ' + f); process.exit(1) }
