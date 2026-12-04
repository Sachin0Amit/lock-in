/* Seat 3.4 harness — audits blocks34a/b/c (concatenated lesson) against
 * the COMMON_SPEC laws + the spec-dld34 pins. Run:
 *   cd /home/z/my-project && npx tsx docs/research/dld-ch03-wip/_check34.ts
 * Every failed law prints a FAIL: line; zero FAIL lines ends with PASS. */
import { blocks34a } from './part-dld34-a'
import { blocks34b } from './part-dld34-b'
import { blocks34c } from './part-dld34-c'
import { countLessonWords, type Lesson, type Block } from '../../../src/data/library/types'

const all: Block[] = [...blocks34a, ...blocks34b, ...blocks34c]
const lesson: Lesson = {
  id: 'dld-dont-cares-tabulation-method', number: '3.4', title: "Don't-Cares and the Tabulation Method",
  concepts: [], blocks: all,
}

/* ---------- collect every text field + every svg string ---------- */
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
    case 'image': push(w + '.caption', b.caption); push(w + '.alt', b.alt); break
  }
}

let fails = 0
const FAIL = (code: string, where: string, detail = '') => { console.log(`FAIL: ${code} ${where}${detail ? ' — ' + detail : ''}`); fails++ }

/* ---------- 1) HTML entities in TEXT fields ---------- */
for (const t of texts)
  if (/&#|&lt;|&gt;|&amp;|&quot;|&apos;/.test(t.s)) FAIL('ENTITY-IN-TEXT', t.where, t.s.slice(0, 60))

/* ---------- 2) unpaired $ in TEXT fields ---------- */
for (const t of texts) {
  const n = (t.s.match(/\$/g) ?? []).length
  if (n % 2 !== 0) FAIL('UNPAIRED-$', t.where, t.s.slice(0, 80))
}

/* ---------- 3) quiz: exactly one block, key 3,1,0,2,4, 5 x 5 ---------- */
const quizzes = all.filter((b) => b.kind === 'quiz')
if (quizzes.length !== 1) FAIL('QUIZ-COUNT', `found ${quizzes.length}`)
for (const qb of quizzes) {
  if (qb.kind !== 'quiz') continue
  const key = qb.items.map((i) => i.answer).join(',')
  if (key !== '3,1,0,2,4') FAIL('QUIZ-KEY', key)
  if (qb.items.length !== 5) FAIL('QUIZ-ITEMS', `n=${qb.items.length}`)
  qb.items.forEach((it, j) => {
    if (it.options.length !== 5) FAIL('QUIZ-OPTIONS', `item${j} n=${it.options.length}`)
    if (it.answer < 0 || it.answer >= it.options.length) FAIL('QUIZ-ANSWER-RANGE', `item${j}`)
    if (!it.explain || it.explain.length < 80) FAIL('QUIZ-EXPLAIN-TOO-SHORT', `item${j}`)
    if (it.q.includes('answer')) FAIL('QUIZ-Q-LEAKS', `item${j}`)
  })
}

/* ---------- 4) svg battery on every figure + solution figure ---------- */
for (const v of svgs) {
  if (!v.s.includes('<svg')) FAIL('SVG-ROOT', v.where)
  if (!/viewBox="[-0-9. ]+"/.test(v.s)) FAIL('SVG-VIEWBOX', v.where)
  if (!v.s.trimEnd().endsWith('</svg>')) FAIL('SVG-ENDING', v.where)
  if (!v.s.includes('role="img"') || !v.s.includes('aria-label=')) FAIL('SVG-ARIA', v.where)
  if (!v.s.includes('font-family')) FAIL('SVG-FONT', v.where)
  // thin-line law: stroke-width <= 2.5, white text halo exempt (COMMON_SPEC halo rule)
  for (const m of v.s.matchAll(/stroke-width="([0-9.]+)"/g)) {
    const n = parseFloat(m[1])
    const ctx = v.s.slice(Math.max(0, m.index - 90), m.index)
    if (n > 2.5 && !ctx.includes('#ffffff')) FAIL('SVG-STROKE>2.5', v.where, m[1])
  }
  // tag balance
  const tags = ['rect', 'line', 'text', 'path', 'marker', 'defs', 'svg', 'g', 'tspan', 'circle', 'ellipse']
  for (const tg of tags) {
    const open = (v.s.match(new RegExp(`<${tg}[ >]`, 'g')) ?? []).length
    const selfClose = (v.s.match(new RegExp(`<${tg}[^>]*/>`, 'g')) ?? []).length
    const close = (v.s.match(new RegExp(`</${tg}>`, 'g')) ?? []).length
    if (open !== selfClose + close) FAIL('SVG-TAG-IMBALANCE', `${v.where} ${tg}`, `${open}/${selfClose}/${close}`)
  }
  // no raw & or < inside text nodes (must be XML-escaped)
  for (const m of v.s.matchAll(/>([^<]+)</g))
    if (/[&<]/.test(m[1])) FAIL('SVG-RAW-SPECIAL-IN-TEXT', v.where, JSON.stringify(m[1].slice(0, 40)))
  // viewBox margin sanity: parsed content coords should stay inside (rough check on root attrs)
  const vb = v.s.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/)
  if (vb) {
    const W = parseFloat(vb[1]), H = parseFloat(vb[2])
    if (W < 100 || H < 100) FAIL('SVG-TINY-VIEWBOX', v.where, `${W}x${H}`)
  }
}

/* ---------- 5) word floor ---------- */
const words = countLessonWords(lesson)
if (words < 7000) FAIL('WORD-FLOOR', `counted ${words} < 7000`)

/* ---------- 6) block kinds all legal ---------- */
const LEGAL = new Set(['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'image', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'])
const TONES = new Set(['insight', 'warn', 'definition', 'theorem', 'historical', 'exam'])
for (let i = 0; i < all.length; i++) {
  const b = all[i]
  if (!LEGAL.has(b.kind)) FAIL('BAD-KIND', `blk${i}`, b.kind)
  if (b.kind === 'callout' && !TONES.has(b.tone)) FAIL('BAD-TONE', `blk${i}`, b.tone)
}

/* ---------- 7) exercise structure legal ---------- */
const exBlocks = all.filter((b) => b.kind === 'exercises')
if (exBlocks.length !== 1) FAIL('EXERCISES-COUNT', `found ${exBlocks.length}`)
for (const eb of exBlocks) {
  if (eb.kind !== 'exercises') continue
  const nSets = eb.sets.length
  if (nSets < 2 || nSets > 3) FAIL('EX-SETS', `n=${nSets}`)
  let nQ = 0
  for (const s of eb.sets) {
    if (!['L1', 'L2', 'L3'].includes(s.level)) FAIL('EX-LEVEL', s.level)
    for (const q of s.questions) {
      nQ++
      const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
      if (!sol || sol.length < 60) FAIL('EX-SOLUTION', 'too short')
      if (!q.answer || q.answer.length < 8) FAIL('EX-ANSWER', 'missing/short')
      for (const f of q.figures ?? []) {
        if (!f.caption || f.caption.length < 20) FAIL('EX-FIG-CAPTION', 'too short')
        if (!f.svg.includes('<svg')) FAIL('EX-FIG-SVG', 'no svg')
      }
    }
  }
  if (nQ < 5 || nQ > 7) FAIL('EX-QUESTION-COUNT', `n=${nQ}`)
}

/* ---------- 8) Illustrations 1-3 present ---------- */
const titles = all.filter((b) => b.kind === 'example').map((b) => (b as { title: string }).title)
for (const n of [1, 2, 3]) {
  if (!titles.some((t) => t.startsWith(`Illustration ${n}.`))) FAIL('ILLUSTRATION-MISSING', `Illustration ${n}.`, titles.join(' | ').slice(0, 120))
}

/* ---------- extra house laws: paragraphs 3-6 sentences; headings 3-6 ---------- */
for (let i = 0; i < all.length; i++) {
  const b = all[i]; if (b.kind !== 'para') continue
  const sents = b.text.replace(/\$[^$]*\$/g, ' M ').split(/(?<=[.!?])\s+/).filter((x: string) => x.trim().length > 0)
  if (sents.length < 3 || sents.length > 6) FAIL('PARA-SENTENCES', `blk${i} n=${sents.length}`, b.text.slice(0, 50))
}
const heads = all.filter((b) => b.kind === 'heading').map((b) => (b as { text: string }).text)
if (heads.length < 3 || heads.length > 6) FAIL('HEADING-COUNT', `n=${heads.length}`, heads.join(' | '))

/* ---------- report ---------- */
let bodyFigs = 0, solFigs = 0
for (const b of all) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += (q.figures ?? []).length
}
console.log(`blocks=${all.length} | text fields=${texts.length} | svgs=${svgs.length} (body ${bodyFigs} + solution ${solFigs}) | words=${words} | headings=${heads.length}`)
console.log(`quiz key = ${quizzes[0] && quizzes[0].kind === 'quiz' ? quizzes[0].items.map((i) => i.answer).join(',') : '???'}`)
if (fails === 0) console.log(`PASS — all checks green: 0 FAIL lines (words ${words} ≥ 7000, quiz 3,1,0,2,4, figures ${bodyFigs}+${solFigs}, Illustrations 1–3 present)`)
else console.log(`FAILURES: ${fails}`)
process.exit(fails === 0 ? 0 : 1)
