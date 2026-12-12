import { lessonMech203 } from './part-mech203.ts'
import { countLessonWords } from '../../../src/data/library/types.ts'

const L = lessonMech203
const fails: string[] = []
const ok = (cond: boolean, msg: string): void => { if (!cond) fails.push(msg) }

/* 1. word floor */
const total = countLessonWords(L)
console.log('word count (countLessonWords):', total)
ok(total >= 6000, `word floor: ${total} < 6000`)

/* 2. dollar law — per string pairing, and zero $ in any svg */
let dollarStrings = 0
const scan$ = (s: string, where: string): void => {
  const n = (s.match(/\$/g) || []).length
  if (n === 0) return
  dollarStrings++
  if (n % 2 !== 0) fails.push(`odd $ count (${n}) in ${where}: ${s.slice(0, 70)}`)
}
const scanAll = (s: string, where: string): void => { scan$(s, where) }
for (const b of L.blocks) {
  switch (b.kind) {
    case 'para': case 'heading': scanAll(b.text, b.kind); break
    case 'callout': scanAll(b.title, 'callout.title'); scanAll(b.text, 'callout'); break
    case 'figure': scanAll(b.caption, 'figure.caption'); scanAll(b.svg, 'figure.svg'); break
    case 'table': if (b.caption) scanAll(b.caption, 'table.caption'); for (const h of b.head) scanAll(h, 'table.head'); for (const r of b.rows) for (const c of r) scanAll(c, 'table.cell'); break
    case 'list': for (const i of b.items) scanAll(i, 'list'); break
    case 'quiz': for (const it of b.items) { scanAll(it.q, 'quiz.q'); for (const o of it.options) scanAll(o, 'quiz.opt'); scanAll(it.explain, 'quiz.explain') } break
    case 'formula': scanAll(b.name, 'formula'); scanAll(b.latex, 'formula.latex'); if (b.note) scanAll(b.note, 'formula.note'); break
    case 'exercises':
      for (const set of b.sets) for (const q of set.questions) {
        scanAll(q.q, 'ex.q')
        const sol = Array.isArray(q.solution) ? q.solution : [q.solution]
        for (const s of sol) scanAll(s, 'ex.sol')
        if (q.answer) scanAll(q.answer, 'ex.answer')
        for (const f of q.figures ?? []) { scanAll(f.caption, 'ex.fig.caption'); scanAll(f.svg, 'ex.fig.svg') }
      }
      break
  }
}
console.log('strings with $ spans:', dollarStrings)

/* 3. caret law — zero ^ anywhere in the file's rendered text */
const wholeFile = await import('node:fs').then(fs => fs.readFileSync(new URL('./part-mech203.ts', import.meta.url), 'utf8'))
const caretHits = (wholeFile.match(/\^/g) || []).length
console.log('^ occurrences in file:', caretHits)
ok(caretHits === 0, `caret law: ${caretHits} ^ found`)

/* 4. palette law — only the 11 slate hexes */
const hexes = new Set<string>(wholeFile.match(/#[0-9a-fA-F]{3,8}\b/g) || [])
const allowed = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'])
console.log('hexes used:', [...hexes].join(' '))
for (const h of hexes) ok(allowed.has(h.toLowerCase()), `palette law: rogue hex ${h}`)

/* 5. placeholder scan */
for (const bad of ['TODO', 'FIXME', 'XXX', 'NaN', 'undefined', '【']) {
  const hits = (wholeFile.match(new RegExp(bad, 'g')) || []).length
  ok(hits === 0, `placeholder law: ${bad} x${hits}`)
}

/* 6. figures */
const figs = L.blocks.filter(b => b.kind === 'figure')
console.log('body figure blocks:', figs.length)
ok(figs.length === 3, `figure count: ${figs.length} != 3`)
const ariaAll = (svg: string): boolean => svg.includes('role="img"') && svg.includes('aria-label=')
for (const f of figs) ok(ariaAll(f.svg), 'figure missing role/aria')
ok(figs.length === 3 && figs[0].caption.startsWith('Figure 1') && figs[1].caption.startsWith('Figure 2') && figs[2].caption.startsWith('Figure 3'), 'figure captions not numbered 1..3')

/* 7. quiz shape */
const quiz = L.blocks.find(b => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] }
ok(quiz.items.length === 5, 'quiz items != 5')
const answers = quiz.items.map(it => it.answer)
console.log('quiz answers:', answers.join(','))
ok(answers.join(',') === '0,0,3,2,1', 'quiz key mismatch')
for (const it of quiz.items) {
  ok(it.options.length === 4, 'quiz options != 4')
  ok(it.explain.length >= 60, `quiz explain too short (${it.explain.length})`)
}
ok(quiz.items[1].explain.includes('scalar-addition trap') || quiz.items[1].explain.includes('3 + 4 = 7'), '3+4=7 trap not named in quiz explain')

/* 8. exercises shape */
const ex = L.blocks.find(b => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: string[] | string; answer?: string; figures?: unknown[] }[] }[] }
const levels = ex.sets.map(s => s.level)
ok(levels.join(',') === 'L1,L2,L3,L4,L5,L6', `levels: ${levels.join(',')}`)
let qCount = 0, figQs = 0
for (const set of ex.sets) {
  ok(set.questions.length === 2, `set ${set.level} has ${set.questions.length} questions`)
  for (const q of set.questions) {
    qCount++
    const sol = Array.isArray(q.solution) ? q.solution : [q.solution]
    ok(sol.length >= 3, `solution < 3 steps in ${set.level}`)
    ok(typeof q.answer === 'string' && q.answer.length > 0, `missing answer in ${set.level}`)
    if (q.figures && q.figures.length) {
      figQs++
      for (const f of q.figures as { caption: string; svg: string }[]) ok(ariaAll(f.svg), 'solution figure missing aria')
    }
  }
}
console.log('exercise questions:', qCount, '· with solution figures:', figQs)
ok(qCount === 12, `questions: ${qCount} != 12`)
ok(figQs >= 2, `solution figures: ${figQs} < 2`)

/* 9. per-section word counts (heading to heading) */
const secs: { name: string; words: number }[] = []
let cur = { name: '(front matter)', words: 0 }
const countStr = (s: string): number => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s: string): string => s.replace(/\$[^$]*\$/g, ' M ')
for (const b of L.blocks) {
  if (b.kind === 'heading') { if (cur.words) secs.push({ ...cur }); cur = { name: b.text, words: 0 } }
  switch (b.kind) {
    case 'para': case 'heading': cur.words += countStr(clean(b.text)); break
    case 'callout': cur.words += countStr(clean(b.title)) + countStr(clean(b.text)); break
    case 'figure': cur.words += countStr(clean(b.caption)); break
    case 'list': for (const i of b.items) cur.words += countStr(clean(i)); break
    case 'table': if (b.caption) cur.words += countStr(clean(b.caption)); for (const h of b.head) cur.words += countStr(clean(h)); for (const r of b.rows) for (const c of r) cur.words += countStr(clean(c)); break
    case 'formula': cur.words += countStr(clean(b.name)) + (b.note ? countStr(clean(b.note)) : 0); break
    case 'quiz': for (const it of b.items) { cur.words += countStr(clean(it.q)) + countStr(clean(it.explain)); for (const o of it.options) cur.words += countStr(clean(o)) } break
    case 'exercises': for (const set of b.sets) for (const q of set.questions) { const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution; cur.words += countStr(clean(q.q)) + countStr(clean(sol)) + (q.answer ? countStr(clean(q.answer)) : 0); for (const f of q.figures ?? []) cur.words += countStr(clean(f.caption)) } break
  }
}
secs.push(cur)
console.log('--- section word counts ---')
for (const s of secs) console.log(String(s.words).padStart(5), s.name)

/* 10. identity */
console.log('id:', L.id, '| number:', L.number, '| title:', L.title)
console.log('prerequisites:', L.prerequisites?.join(', '))
console.log('sources:', L.sources?.join(', '))
ok(L.id === 'pmech-relative-velocity-craft', 'id mismatch')
ok(L.number === '2.3', 'number mismatch')
ok(L.title === 'Relative Velocity Craft', 'title mismatch')
ok(JSON.stringify(L.prerequisites) === JSON.stringify(['pmech-trajectory-equation']), 'prerequisites mismatch')
ok(JSON.stringify(L.sources) === JSON.stringify(['ncert-class11-motion-straight-line', 'openstax-up1-relative-motion', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']), 'sources mismatch')

/* verdict */
console.log('')
if (fails.length) { console.log('FAILURES:'); for (const f of fails) console.log(' ✗', f); process.exit(1) }
console.log('ALL CHECKS GREEN')
