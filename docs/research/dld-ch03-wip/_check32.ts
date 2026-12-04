/* =====================================================================
 * _check32.ts — CS RUN 22 seat 3.2 gate harness (adapts _check31/_wc31).
 * Audits part-dld32-a/b/c.ts against COMMON_SPEC + spec-dld32 + pins.
 * Run: cd /home/z/my-project && npx tsx docs/research/dld-ch03-wip/_check32.ts
 * ===================================================================== */
import { blocks32a } from './part-dld32-a'
import { blocks32b } from './part-dld32-b'
import { blocks32c } from './part-dld32-c'
import { countLessonWords, type Lesson, type Block } from '../../../src/data/library/types'

const all: Block[] = [...blocks32a, ...blocks32b, ...blocks32c]
const lesson: Lesson = { id: 'x', number: '3.2', title: 'x', concepts: [], blocks: all }

type S = { where: string; s: string }
const texts: S[] = []
const svgs: S[] = []
const push = (where: string, s: string | undefined) => { if (s !== undefined) texts.push({ where, s }) }
for (let i = 0; i < all.length; i++) {
  const b = all[i]; const w = `blk${i}(${b.kind})`
  switch (b.kind) {
    case 'para': case 'heading': push(w, b.text); break
    case 'callout': push(w + '.title', b.title); push(w + '.text', b.text); break
    case 'terms': b.items.forEach((t, j) => { push(`${w}.term${j}`, t.term); push(`${w}.def${j}`, t.def) }); break
    case 'equation': push(w + '.note', b.note); break
    case 'derivation':
      push(w + '.title', b.title); push(w + '.statement', b.statement)
      b.steps.forEach((s, j) => { push(`${w}.lbl${j}`, s.label); push(`${w}.expl${j}`, s.explanation) })
      push(w + '.result', b.result); break
    case 'example':
      push(w + '.title', b.title); b.steps.forEach((s, j) => push(`${w}.step${j}`, s)); push(w + '.answer', b.answer)
      ;(b.figures ?? []).forEach((f, j) => { push(`${w}.figcap${j}`, f.caption); svgs.push({ where: `${w}.fig${j}`, s: f.svg }) })
      break
    case 'figure': push(w + '.caption', b.caption); svgs.push({ where: w, s: b.svg }); break
    case 'table':
      push(w + '.caption', b.caption); b.head.forEach((h, j) => push(`${w}.head${j}`, h))
      b.rows.forEach((r, j) => r.forEach((c, k) => push(`${w}.cell${j},${k}`, c))); break
    case 'list': b.items.forEach((s, j) => push(`${w}.item${j}`, s)); break
    case 'quiz':
      b.items.forEach((it, j) => {
        push(`${w}.q${j}`, it.q); it.options.forEach((o, k) => push(`${w}.q${j}opt${k}`, o)); push(`${w}.q${j}explain`, it.explain)
      }); break
    case 'exercises':
      b.sets.forEach((st, j) => st.questions.forEach((q, k) => {
        push(`${w}.set${j}q${k}`, q.q)
        const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
        push(`${w}.set${j}q${k}sol`, sol); push(`${w}.set${j}q${k}ans`, q.answer)
        ;(q.figures ?? []).forEach((f, m) => { push(`${w}.set${j}q${k}figcap${m}`, f.caption); svgs.push({ where: `${w}.set${j}q${k}fig${m}`, s: f.svg }) })
      })); break
    case 'formula': push(w + '.name', b.name); push(w + '.note', b.note); break
    case 'algorithm':
      push(w + '.title', b.title); b.lines.forEach((l, j) => { push(`${w}.code${j}`, l.code); push(`${w}.note${j}`, l.note) })
      push(w + '.note', b.note); break
    default: push(w + '.ILLEGAL-KIND', JSON.stringify(b))
  }
}
let fails = 0
const fail = (tag: string, where: string, detail = '') => { console.log(`FAIL ${tag} ${where} ${detail}`); fails++ }

// (1) HTML entities in TEXT fields (entity law: real Unicode only)
for (const t of texts) if (/&#\d+;|&#x[0-9a-f]+;|&lt;|&gt;|&amp;|&quot;|&apos;|&nbsp;/.test(t.s)) fail('ENTITY-IN-TEXT', t.where, t.s.slice(0, 60))
// (2) unpaired $ in text fields
for (const t of texts) {
  const n = (t.s.match(/\$/g) ?? []).length
  if (n % 2 !== 0) fail('UNPAIRED-$', t.where, t.s.slice(0, 80))
}
// (3) quiz structure + pinned key V-DLD32 = [4,2,1,0,3]
const quizzes = all.filter((b) => b.kind === 'quiz')
if (quizzes.length !== 1) fail('QUIZ-COUNT', `found ${quizzes.length}`)
for (const qb of quizzes) {
  if (qb.kind !== 'quiz') continue
  if (qb.items.length !== 5) fail('QUIZ-ITEMS', `count ${qb.items.length}`)
  qb.items.forEach((it, j) => {
    if (it.options.length !== 5) fail('QUIZ-OPTIONS', `item ${j} has ${it.options.length}`)
    for (const o of it.options) if ((o.match(/\$/g) ?? []).length % 2 !== 0) fail('QUIZ-OPT-UNPAIRED-$', `item ${j}`)
  })
  const key = qb.items.map((i) => i.answer).join(',')
  if (key !== '4,2,1,0,3') fail('QUIZ-KEY', `got ${key}, want 4,2,1,0,3`)
  qb.items.forEach((it, j) => {
    if (it.answer < 0 || it.answer > 4) fail('QUIZ-ANSWER-RANGE', `item ${j} = ${it.answer}`)
    if (!it.explain || it.explain.length < 200) fail('QUIZ-EXPLAIN-THIN', `item ${j} len ${it.explain?.length ?? 0}`)
    const opts = new Set(it.options); if (opts.size !== 5) fail('QUIZ-DUPLICATE-OPTIONS', `item ${j}`)
  })
}
// (4) every figure + solution-figure svg: well-formed shell
for (const v of svgs) {
  const s = v.s.trim()
  if (!s.includes('<svg')) fail('SVG-NO-OPEN', v.where)
  if (!s.includes('viewBox')) fail('SVG-NO-VIEWBOX', v.where)
  if (!s.endsWith('</svg>')) fail('SVG-NO-CLOSE', v.where)
  if (!s.includes('role="img"') || !s.includes('aria-label=')) fail('SVG-ARIA-MISSING', v.where)
  if (!/font-family/.test(s)) fail('SVG-NO-FONT', v.where)
  // thin-line law on drawn strokes; the spec-sanctioned white text halo
  // (paint-order="stroke" stroke="#ffffff" stroke-width="3") is exempt
  const noHalo = s.replace(/<text[^>]*stroke="#ffffff"[^>]*>/g, (t) => t.replace(/ stroke-width="3"/g, ''))
  for (const m of noHalo.matchAll(/stroke-width="([0-9.]+)"/g)) {
    const n = parseFloat(m[1]); if (n > 2.5) fail('SVG-STROKE>2.5', v.where, m[1])
  }
  const tags = ['rect', 'line', 'text', 'path', 'marker', 'defs', 'svg', 'g', 'tspan', 'circle']
  for (const tg of tags) {
    const open = (s.match(new RegExp(`<${tg}[ >]`, 'g')) ?? []).length
    const selfClose = (s.match(new RegExp(`<${tg}[^>]*/>`, 'g')) ?? []).length
    const close = (s.match(new RegExp(`</${tg}>`, 'g')) ?? []).length
    if (open !== selfClose + close) fail('SVG-TAG-IMBALANCE', `${v.where} ${tg} ${open}/${selfClose}/${close}`)
  }
  for (const m of s.matchAll(/>([^<]+)</g)) if (/[<>&]/.test(m[1])) fail('SVG-RAW-SPECIAL-IN-TEXT', v.where, JSON.stringify(m[1].slice(0, 40)))
  const vb = s.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/)
  if (vb) {
    const W = parseFloat(vb[1]), H = parseFloat(vb[2])
    for (const m of s.matchAll(/<text[^>]*x="(-?[0-9.]+)"/g)) { const x = parseFloat(m[1]); if (x < 8 || x > W - 8) fail('SVG-TEXT-X-EDGE', v.where, `x=${x} W=${W}`) }
    for (const m of s.matchAll(/<text[^>]*y="(-?[0-9.]+)"/g)) { const y = parseFloat(m[1]); if (y < 8 || y > H - 2) fail('SVG-TEXT-Y-EDGE', v.where, `y=${y} H=${H}`) }
  } else fail('SVG-VIEWBOX-SHAPE', v.where)
}
// (5) word floor (engine floor 7000; house target 7300)
const words = countLessonWords(lesson)
if (words < 7000) fail('WORD-FLOOR', `${words} < 7000`)
// (6) block kinds from the legal set
const legal = new Set(['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'])
all.forEach((b, i) => { if (!legal.has(b.kind)) fail('ILLEGAL-KIND', `blk${i}`, b.kind) })
// headings 3-6 per lesson
const heads = all.filter((b) => b.kind === 'heading')
if (heads.length < 3 || heads.length > 6) fail('HEADING-COUNT', `${heads.length}`)
// (7) exercise structure: one block, 2-3 sets L1/L2/L3, 5-7 questions
const exs = all.filter((b) => b.kind === 'exercises')
if (exs.length !== 1) fail('EXERCISES-COUNT', `found ${exs.length}`)
for (const ex of exs) {
  if (ex.kind !== 'exercises') continue
  const n = ex.sets.length
  if (n < 2 || n > 3) fail('EX-SETS', `${n}`)
  const levels = ex.sets.map((s) => s.level)
  if (new Set(levels).size !== levels.length) fail('EX-DUP-LEVEL', levels.join(','))
  for (const lv of levels) if (!['L1', 'L2', 'L3'].includes(lv)) fail('EX-LEVEL', lv)
  const qs = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  if (qs < 5 || qs > 7) fail('EX-QUESTION-COUNT', `${qs}`)
  ex.sets.forEach((st, j) => st.questions.forEach((q, k) => {
    if (!q.q || q.q.length < 40) fail('EX-Q-THIN', `set${j}q${k}`)
    const sol = Array.isArray(q.solution) ? q.solution : [q.solution]
    if (sol.length < 3) fail('EX-SOL-STEPS', `set${j}q${k} has ${sol.length}`)
    for (const step of sol) if (!/^(Take|So,|Now,|Check|Hence)/.test(step)) fail('EX-SOL-CONNECTIVE', `set${j}q${k}`, step.slice(0, 40))
    ;(q.figures ?? []).forEach((f, m) => { if (!f.caption || f.caption.length < 30) fail('EX-FIGCAP-THIN', `set${j}q${k}fig${m}`) })
  }))
  const solFigs = ex.sets.reduce((a, s) => a + s.questions.reduce((b2, q) => b2 + (q.figures ?? []).length, 0), 0)
  if (solFigs < 2 || solFigs > 3) fail('EX-SOLFIG-COUNT', `${solFigs}`)
}
// (8) Illustrations 1-3 present as example blocks
const exTitles = all.filter((b) => b.kind === 'example').map((b) => (b.kind === 'example' ? b.title : ''))
for (const n of [1, 2, 3]) {
  if (!exTitles.some((t) => t.startsWith(`Illustration ${n}.`))) fail('ILLUSTRATION-MISSING', `Illustration ${n}.`, exTitles.join(' | ').slice(0, 120))
}
// para sentence counts 3-6 (prose bar)
let badParas = 0
for (let i = 0; i < all.length; i++) {
  const b = all[i]; if (b.kind !== 'para') continue
  const sents = b.text.replace(/\$[^$]*\$/g, ' M ').split(/(?<=[.!?])\s+/).filter((x: string) => x.trim().length > 0)
  if (sents.length < 3 || sents.length > 6) { fail('PARA-SENTENCES', `blk${i} (${sents.length})`, b.text.slice(0, 50)); badParas++ }
}
// body figure count 2-3
const bodyFigs = all.filter((b) => b.kind === 'figure').length
if (bodyFigs < 2 || bodyFigs > 3) fail('BODY-FIG-COUNT', `${bodyFigs}`)

console.log('---')
console.log(`blocks: ${all.length} (a=${blocks32a.length} b=${blocks32b.length} c=${blocks32c.length}) | text fields: ${texts.length} | svgs: ${svgs.length} (body ${bodyFigs})`)
console.log(`words: ${words} (floor 7000, target 7300)`)
console.log(`headings: ${heads.map((h) => (h.kind === 'heading' ? h.text : '')).join(' / ')}`)
if (fails === 0) console.log('PASS — seat 3.2 gate clean: 0 FAIL lines')
else console.log(`PASS summary: ${fails} FAIL line(s) — fix before shipping`)
