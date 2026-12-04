/* Seat 3.3 harness — adapts the _check31.ts pattern for blocks33a/b/c.
 * Run: cd /home/z/my-project && npx tsx docs/research/dld-ch03-wip/_check33.ts
 * Checks: (1) no HTML entities in text fields; (2) no unpaired $;
 * (3) quiz key == 1,4,3,2,0 with 5 items x 5 options; (4) every svg has
 * <svg, viewBox, ends with </svg>; (5) words >= 7000; (6) legal block kinds;
 * (7) exercise structure legal; (8) Illustrations 1-3 present. Plus the
 * pattern checks (aria, stroke-width, tag balance, para sentence counts). */

import { blocks33a } from './part-dld33-a'
import { blocks33b } from './part-dld33-b'
import { blocks33c } from './part-dld33-c'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'

const all = [...blocks33a, ...blocks33b, ...blocks33c]

type S = { where: string; s: string }
const texts: S[] = []
const svgs: S[] = []
const push = (where: string, s: string | undefined) => {
  if (s !== undefined) texts.push({ where, s })
}
for (let i = 0; i < all.length; i++) {
  const b = all[i]
  const w = `blk${i}(${b.kind})`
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
  }
}

let fails = 0
const fail = (tag: string, where: string, detail = '') => { console.log(`FAIL ${tag} ${where} ${detail}`); fails++ }

// 1) HTML entities in TEXT fields
for (const t of texts) if (/&#|&lt;|&gt;|&amp;|&quot;|&apos;/.test(t.s)) fail('ENTITY-IN-TEXT', t.where, t.s.slice(0, 60))
// 2) unpaired $ in text fields
for (const t of texts) {
  const n = (t.s.match(/\$/g) ?? []).length
  if (n % 2 !== 0) fail('UNPAIRED-$', t.where, t.s.slice(0, 80))
}
// 3) quiz: exactly one, key 1,4,3,2,0, 5 items x 5 options
const quizzes = all.filter((b) => b.kind === 'quiz')
if (quizzes.length !== 1) fail('QUIZ-COUNT', `found ${quizzes.length}`)
else {
  const q = quizzes[0]
  if (q.kind !== 'quiz') throw new Error('unreachable')
  const key = q.items.map((i) => i.answer).join(',')
  if (key !== '1,4,3,2,0') fail('QUIZ-KEY', key, 'expected 1,4,3,2,0')
  if (q.items.length !== 5) fail('QUIZ-ITEMS', String(q.items.length))
  q.items.forEach((it, j) => {
    if (it.options.length !== 5) fail('QUIZ-OPTIONS', `item ${j} has ${it.options.length}`)
    if (it.answer < 0 || it.answer > 4) fail('QUIZ-ANSWER-RANGE', `item ${j} = ${it.answer}`)
    if (!it.explain || it.explain.length < 80) fail('QUIZ-EXPLAIN-THIN', `item ${j}`)
  })
  console.log('QUIZ KEY:', key, '| options per item:', q.items.map((i) => i.options.length).join(','))
}
// 4) SVG sanity for every figure + solution figure
for (const v of svgs) {
  const s = v.s.trim()
  if (!s.includes('<svg')) fail('SVG-NO-TAG', v.where)
  if (!/viewBox="[-0-9. ]+"/.test(s)) fail('SVG-VIEWBOX-MISSING', v.where)
  if (!s.endsWith('</svg>')) fail('SVG-NOT-CLOSED', v.where)
  if (!s.includes('role="img"') || !s.includes('aria-label=')) fail('SVG-ARIA-MISSING', v.where)
  // the COMMON_SPEC sanctions the text halo verbatim: paint-order="stroke" stroke="#ffffff" stroke-width="3"
  // (thin-line law governs drawn strokes; the halo is the spec's own exemption, like area-bands)
  const sNoHalo = s.replace(/paint-order="stroke" stroke="#ffffff" stroke-width="3"/g, '')
  for (const m of sNoHalo.matchAll(/stroke-width="([0-9.]+)"/g)) {
    const n = parseFloat(m[1]); if (n > 2.5) fail('SVG-STROKE>2.5', v.where, m[1])
  }
  const tags = ['rect', 'line', 'text', 'path', 'marker', 'defs', 'svg']
  for (const tg of tags) {
    const open = (s.match(new RegExp(`<${tg}[ >]`, 'g')) ?? []).length
    const selfClose = (s.match(new RegExp(`<${tg}[^>]*/>`, 'g')) ?? []).length
    const close = (s.match(new RegExp(`</${tg}>`, 'g')) ?? []).length
    if (open !== selfClose + close) fail('SVG-TAG-IMBALANCE', `${v.where} ${tg}`, `${open}/${selfClose}/${close}`)
  }
  for (const m of s.matchAll(/>([^<]+)</g)) if (/[<>&]/.test(m[1])) fail('SVG-RAW-SPECIAL-IN-TEXT', v.where, JSON.stringify(m[1].slice(0, 40)))
  // viewBox margin: nothing drawn outside the declared box (rough check on coords in viewBox vs nothing negative)
  const vb = s.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/)
  if (vb) {
    const x0 = parseFloat(vb[1]), y0 = parseFloat(vb[2])
    if (x0 < 0 || y0 < 0) fail('SVG-NEG-VIEWBOX', v.where, vb[0])
  }
}
console.log('SVGS:', svgs.length, '(body', all.filter((b) => b.kind === 'figure').length, '+ solution', svgs.length - all.filter((b) => b.kind === 'figure').length + ')')
// 5) word count
const lesson: Lesson = { id: 'dld-nand-nor-implementation', number: '3.3', title: 'NAND and NOR Implementation', concepts: [], blocks: all }
const words = countLessonWords(lesson)
console.log('WORDS:', words)
if (words < 7000) fail('WORD-FLOOR', String(words), 'need >= 7000')
// 6) legal block kinds per COMMON_SPEC
const legal = new Set(['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'image', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'])
all.forEach((b, i) => { if (!legal.has(b.kind)) fail('BAD-KIND', `blk${i}`, b.kind) })
const heads = all.filter((b) => b.kind === 'heading')
if (heads.length < 3 || heads.length > 8) fail('HEADING-COUNT', String(heads.length))
// 7) exercise structure: one block, 2-3 sets (L1/L2/L3), 5-7 questions, 2-3 solution figures
const exBlocks = all.filter((b) => b.kind === 'exercises')
if (exBlocks.length !== 1) fail('EXERCISES-COUNT', String(exBlocks.length))
else {
  const ex = exBlocks[0]
  if (ex.kind !== 'exercises') throw new Error('unreachable')
  const sets = ex.sets
  if (sets.length < 2 || sets.length > 3) fail('EX-SET-COUNT', String(sets.length))
  const levels = sets.map((s) => s.level)
  if (!levels.every((l) => ['L1', 'L2', 'L3'].includes(l))) fail('EX-LEVELS', levels.join(','))
  const nQ = sets.reduce((a, s) => a + s.questions.length, 0)
  if (nQ < 5 || nQ > 7) fail('EX-QUESTION-COUNT', String(nQ))
  let solFigs = 0
  sets.forEach((s, j) => s.questions.forEach((q, k) => {
    const sol = Array.isArray(q.solution) ? q.solution : [q.solution]
    if (sol.length < 2) fail('EX-SOLUTION-STEPS', `set${j}q${k}`)
    sol.forEach((line, m) => { if (!line || line.length < 20) fail('EX-THIN-LINE', `set${j}q${k}line${m}`) })
    ;(q.figures ?? []).forEach((f) => {
      solFigs++
      if (!f.caption || !f.svg) fail('EX-FIG-FIELDS', `set${j}q${k}`)
    })
  }))
  if (solFigs < 2 || solFigs > 3) fail('EX-SOLUTION-FIGURES', String(solFigs))
  const bodyFigs = all.filter((b) => b.kind === 'figure').length
  if (bodyFigs < 2 || bodyFigs > 3) fail('BODY-FIGURES', String(bodyFigs))
  console.log('EXERCISE SETS:', sets.map((s) => s.level + ':' + s.questions.length).join(' '), '| questions:', nQ, '| solution figures:', solFigs, '| body figures:', bodyFigs)
}
// 8) Illustrations 1-3 present
for (const n of [1, 2, 3]) {
  const ok = all.some((b) => b.kind === 'example' && b.title.startsWith(`Illustration ${n}.`))
  if (!ok) fail('ILLUSTRATION-MISSING', String(n))
}
// pattern check: paragraph sentence counts 3-6
for (let i = 0; i < all.length; i++) {
  const b = all[i]; if (b.kind !== 'para') continue
  const sents = b.text.replace(/\$[^$]*\$/g, ' M ').split(/(?<=[.!?])\s+/).filter((x: string) => x.trim().length > 0)
  if (sents.length < 3 || sents.length > 6) fail('PARA-SENTENCES', `blk${i}(${sents.length})`, b.text.slice(0, 60))
}
// imports resolve (the standalone-loadable law): part-b/c import from part-dld33-a at module load — a crash here fails the run
console.log('IMPORTS: part-dld33-b and part-dld33-c loaded their builders from part-dld33-a without error')

console.log('text fields:', texts.length, '| svgs:', svgs.length, '| blocks:', all.length)
console.log(fails === 0 ? 'PASS: seat 3.3 harness — 0 FAIL lines, all checks green' : `PASS-NOT-EARNED: ${fails} FAIL line(s)`)
if (fails > 0) process.exitCode = 1
