/**
 * v-pol701 — the verifier engine for SEAT A, lesson 7.1 'The State and Its Theories'.
 *
 * Asserts, against part-pol701.ts:
 *   1. the identity pins (id, number, title, prerequisites, sources, no words field)
 *   2. the format census (blocks, quiz 5x5 with explain, exercises 15 in
 *      L1:2/L2:3/L3:3/L4:3/L5:2/L6:2, Hence chains, non-empty answers,
 *      body/solution figure floors, terms/derivation/formula/example/table floors,
 *      callout tones, the Cengage definition anchor, concepts and objectives)
 *   3. the pinned register — every family, every thinker-year pair, every anchor
 *      book, the 18 December 1976 date, Articles 39(b)/39(c), the 3 + 4 = 7 ladder
 *      and the quiz key [1,0,4,1,2] position by position
 *   4. the SVG law (no '$' or '^' inside <text>, warm palette only, halo/aria/
 *      viewBox discipline) and the string-escape law (no lone backslash-letter)
 *
 * Run: cd /home/z/my-project && bun run docs/research/pol-ch07-wip/v-pol701.ts
 */

import { readFileSync } from 'fs'
import { lessonPol701 } from './part-pol701'
import { countLessonWords } from '../../../src/data/library/types'

let PASS = 0
let FAIL = 0
const check = (name: string, cond: boolean, detail = ''): void => {
  if (cond) { PASS++ } else { FAIL++; console.log(`  FAIL: ${name}${detail ? ' \u2014 ' + detail : ''}`) }
}

const L = lessonPol701
const src = readFileSync(import.meta.dir + '/part-pol701.ts', 'utf-8')

/* ------------------------------------------------------------------ */
/* gather every human string and every svg from the compiled lesson    */
/* ------------------------------------------------------------------ */

const texts: string[] = []
const svgs: string[] = []
const solFigs: { caption: string; svg: string }[] = []
const grab = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) texts.push(s) }

for (const b of L.blocks as any[]) {
  switch (b.kind) {
    case 'para': case 'heading': grab(b.text); break
    case 'callout': grab(b.title); grab(b.text); break
    case 'terms': for (const t of b.items) { grab(t.term); grab(t.def) } break
    case 'equation': if (b.note) grab(b.note); break
    case 'derivation':
      grab(b.title); grab(b.statement); grab(b.result)
      for (const s of b.steps) { grab(s.label); grab(s.explanation); if (s.formula) grab(s.formula) }
      break
    case 'example':
      grab(b.title); grab(b.answer)
      for (const s of b.steps) grab(s)
      for (const f of b.figures ?? []) { grab(f.caption); svgs.push(f.svg); solFigs.push(f) }
      break
    case 'figure': grab(b.caption); svgs.push(b.svg); break
    case 'image': grab(b.caption); break
    case 'table':
      if (b.caption) grab(b.caption)
      for (const h of b.head) grab(h)
      for (const r of b.rows) for (const c of r) grab(c)
      break
    case 'list': for (const i of b.items) grab(i); break
    case 'formula': grab(b.name); grab(b.latex); if (b.note) grab(b.note); break
    case 'quiz':
      if (b.title) grab(b.title)
      for (const it of b.items) { grab(it.q); grab(it.explain); for (const o of it.options) grab(o) }
      break
    case 'exercises':
      if (b.title) grab(b.title)
      for (const set of b.sets) for (const q of set.questions) {
        grab(q.q); grab(q.answer)
        const sol = Array.isArray(q.solution) ? q.solution : [String(q.solution)]
        for (const s of sol) grab(s)
        for (const f of q.figures ?? []) { grab(f.caption); svgs.push(f.svg); solFigs.push(f) }
      }
      break
  }
}
const full = texts.join('\n')
const has = (needle: string): boolean => full.includes(needle)

/* ------------------------------------------------------------------ */
/* 1. identity pins                                                    */
/* ------------------------------------------------------------------ */

check('identity: id is pol-theories-of-the-state', L.id === 'pol-theories-of-the-state')
check('identity: number is 7.1', L.number === '7.1')
check('identity: title is The State and Its Theories', L.title === 'The State and Its Theories')
check('identity: prerequisites pin pol-amendments-census', JSON.stringify(L.prerequisites) === JSON.stringify(['pol-amendments-census']))
check('identity: sources carry the three pinned keys', JSON.stringify(L.sources) === JSON.stringify(['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw']))
check('identity: no words field on the lesson', !('words' in L))
check('identity: concepts count within 5-8', L.concepts.length >= 5 && L.concepts.length <= 8, `got ${L.concepts.length}`)
check('identity: objectives count within 4-6', !!L.objectives && L.objectives.length >= 4 && L.objectives.length <= 6, `got ${L.objectives?.length}`)
check('identity: blocks non-empty', L.blocks.length >= 30, `got ${L.blocks.length}`)

/* ------------------------------------------------------------------ */
/* 2. format census                                                    */
/* ------------------------------------------------------------------ */

const cnt = (k: string): number => L.blocks.filter(b => b.kind === k).length
const heads = L.blocks.filter(b => b.kind === 'heading') as { text: string }[]
const paras = L.blocks.filter(b => b.kind === 'para') as { text: string }[]
const calls = L.blocks.filter(b => b.kind === 'callout') as { tone: string; title: string; text: string }[]
const derivs = L.blocks.filter(b => b.kind === 'derivation') as any[]
const bodyFigs = L.blocks.filter(b => b.kind === 'figure') as { caption: string; svg: string }[]
const examples = L.blocks.filter(b => b.kind === 'example') as any[]
const quizB = L.blocks.find(b => b.kind === 'quiz') as any
const exB = L.blocks.find(b => b.kind === 'exercises') as any

check('census: at least one terms block', cnt('terms') >= 1)
check('census: terms pairs all non-empty', (L.blocks.filter(b => b.kind === 'terms') as any[]).every(t => t.items.length >= 5 && t.items.every((i: any) => i.term && i.def)))
check('census: at least one example block', examples.length >= 1)
check('census: at least two table blocks', cnt('table') >= 2)
check('census: at least two formula blocks', cnt('formula') >= 2)
check('census: every formula carries latex and a note', (L.blocks.filter(b => b.kind === 'formula') as any[]).every(f => f.latex.length > 0 && !!f.note))
check('census: at least four body figures', bodyFigs.length >= 4, `got ${bodyFigs.length}`)
check('census: at least three solution figures', solFigs.length >= 3, `got ${solFigs.length}`)
check('census: at least eight headings', heads.length >= 8, `got ${heads.length}`)
check('census: at least eighteen paras', paras.length >= 18, `got ${paras.length}`)
check('census: no figure caption starts with the Figure prefix', bodyFigs.every(f => !/^Figure\b/i.test(f.caption)))
check('census: exactly one quiz block', cnt('quiz') === 1)
check('census: quiz title begins with Quiz:', typeof quizB.title === 'string' && quizB.title.startsWith('Quiz:'))
check('census: exactly one exercises block', cnt('exercises') === 1)
check('census: exercises carry a title', typeof exB.title === 'string' && exB.title.length > 0)
check('census: callout tone definition present', calls.some(c => c.tone === 'definition'))
check('census: callout tone exam present', calls.some(c => c.tone === 'exam'))
check('census: callout tone warn present', calls.some(c => c.tone === 'warn'))
check('census: callout tone insight present', calls.some(c => c.tone === 'insight'))
const defCall = calls.find(c => c.tone === 'definition')
check('census: definition callout follows the Cengage anchor', defCall !== undefined && defCall.text.includes('In five-year-old words'))
check('census: at least two pinned-tone callouts', calls.filter(c => ['definition', 'exam', 'warn', 'insight'].includes(c.tone)).length >= 2)

/* derivation hygiene */
check('derivation: at least two derivations', derivs.length >= 2, `got ${derivs.length}`)
check('derivation: every derivation carries a result', derivs.every(d => typeof d.result === 'string' && d.result.length > 0))
check('derivation: no $ in titles, statements or step labels', derivs.every(d => !d.title.includes('$') && !d.statement.includes('$') && d.steps.every((s: any) => !s.label.includes('$'))))
check('derivation: no step numbers in labels', derivs.every(d => d.steps.every((s: any) => !/^\s*\d/.test(s.label) && !/^\s*step\s/i.test(s.label))))

/* solution chains */
const allQ = exB.sets.flatMap((s: any) => s.questions)
check('exercises: every solution is an array of lines', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2))
check('exercises: every question non-empty', allQ.every((q: any) => typeof q.q === 'string' && q.q.length > 0))
check('exercises: every answer non-empty', allQ.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
check('exercises: no solution line begins with a step number', allQ.every((q: any) => q.solution.every((s: string) => !/^\s*\d+\s*[.\):]/.test(s))))
check('example: the chain ends with a Hence line', examples.every(e => String(e.steps[e.steps.length - 1]).startsWith('Hence')))

/* the 15-question ladder, set by set */
const ladder: [string, number][] = [['L1', 2], ['L2', 3], ['L3', 3], ['L4', 3], ['L5', 2], ['L6', 2]]
check('exercises: six sets present', Array.isArray(exB.sets) && exB.sets.length === 6)
ladder.forEach(([lv, n], i) => {
  const s = exB.sets[i]
  check(`exercises: set ${lv} holds exactly ${n} questions in order`, s && s.level === lv && s.questions.length === n, s ? `got level ${s.level} with ${s.questions.length}` : 'missing set')
  check(`exercises: every set-${lv} solution ends with a Hence line`, s && s.questions.every((q: any) => Array.isArray(q.solution) && String(q.solution[q.solution.length - 1]).startsWith('Hence')))
})
check('exercises: exactly 15 questions total', allQ.length === 15, `got ${allQ.length}`)

/* quiz shape */
check('quiz: exactly five items', quizB.items.length === 5, `got ${quizB.items.length}`)

/* ------------------------------------------------------------------ */
/* 3. the quiz key [1,0,4,1,2], position by position                   */
/* ------------------------------------------------------------------ */

const KEY = [1, 0, 4, 1, 2]
quizB.items.forEach((it: any, i: number) => {
  check(`quiz key position ${i + 1}: answer is ${KEY[i]}`, it.answer === KEY[i], `got ${it.answer}`)
  check(`quiz item ${i + 1}: five options`, it.options.length === 5, `got ${it.options.length}`)
  check(`quiz item ${i + 1}: explain present and substantive`, typeof it.explain === 'string' && it.explain.length >= 40)
})
check('quiz content: Rawls sits at option index 1 of Q1', quizB.items[0].options[1].includes('Rawls'))
check('quiz content: defence, police and courts sit at option index 0 of Q2', quizB.items[1].options[0].includes('defence') && quizB.items[1].options[0].includes('police') && quizB.items[1].options[0].includes('courts'))
check('quiz content: 1848 sits at option index 4 of Q3', quizB.items[2].options[4] === '1848')
check('quiz content: the 42nd Amendment of 18 December 1976 sits at option index 1 of Q4', quizB.items[3].options[1].includes('42nd Amendment') && quizB.items[3].options[1].includes('18 December 1976'))
check('quiz content: no concentration of wealth sits at option index 2 of Q5', quizB.items[4].options[2].includes('concentration of wealth'))

/* ------------------------------------------------------------------ */
/* 4. the pinned register                                              */
/* ------------------------------------------------------------------ */

/* the six families */
check('register: families liberal, neo-liberal, Marxist', has('liberal') && has('neo-liberal') && has('Marxist'))
check('register: families pluralist, post-colonial, feminist', has('pluralist') && has('post-colonial') && has('feminist'))

/* thinker-year pairs: the year must sit within 140 chars of the thinker */
const near = (who: string, year: string): boolean => {
  const re = new RegExp(`\\b${who}\\b`, 'g')
  let ok = false
  let m: RegExpExecArray | null
  while ((m = re.exec(full)) !== null && !ok) {
    const from = Math.max(0, m.index - 140)
    const to = Math.min(full.length, m.index + who.length + 140)
    if (full.slice(from, to).includes(year)) ok = true
  }
  return ok
}
const pairs: [string, string][] = [
  ['Locke', '1689'], ['Mill', '1859'], ['Rawls', '1971'],
  ['Hayek', '1944'], ['Nozick', '1974'],
  ['Marx', '1848'], ['Engels', '1848'], ['Lenin', '1917'],
  ['Bentley', '1908'], ['Laski', '1925'], ['Dahl', '1961'], ['Dahl', '1971'],
  ['Fanon', '1961'], ['Said', '1978'], ['Pateman', '1988'], ['MacKinnon', '1989'],
]
pairs.forEach(([who, year]) => check(`register: ${who} sits near ${year}`, near(who, year)))

/* anchor books */
check('register: liberal anchor books', has('Two Treatises') && has('On Liberty') && has('A Theory of Justice'))
check('register: neo-liberal anchor books', has('The Road to Serfdom') && has('Anarchy, State, and Utopia'))
check('register: Marxist anchor books', has('Manifesto') && has('State and Revolution'))
check('register: pluralist anchor books', has('The Process of Government') && has('A Grammar of Politics'))
check('register: Who Governs and Polyarchy', has('Who Governs') && has('Polyarchy'))
check('register: post-colonial anchor books', has('The Wretched of the Earth') && has('Orientalism'))
check('register: feminist anchor books', has('The Sexual Contract') && has('Toward a Feminist Theory of the State'))

/* the Indian register */
check('register: the 18 December 1976 date', has('18 December 1976'))
check('register: the 42nd Amendment', has('42nd Amendment'))
check('register: the word socialist', has('socialist'))
check('register: Article 39(b)', has('Article 39(b)'))
check('register: Article 39(c)', has('Article 39(c)'))
check('register: material resources', has('material resources'))
check('register: concentration of wealth', has('concentration of wealth'))
check('register: the Directive Principles named', has('Directive Principles'))

/* the function ladder */
check('register: night-watchman named', has('night-watchman'))
check('register: the watchman trio defence, police, courts', has('defence') && has('police') && has('courts'))
check('register: the welfare four', has('education') && has('health') && has('social security') && has('infrastructure'))
check('register: the 3 + 4 = 7 ladder', has('3 + 4 = 7'))

/* concept tokens */
check('register: veil of ignorance', has('veil of ignorance'))
check('register: base and superstructure', has('base and superstructure'))
check('register: public/private split', has('public/private split'))
check('register: committee of the bourgeoisie', has('committee of the bourgeoisie'))
check('register: smash the machine (Lenin paraphrase)', has('smash the machine'))
check('register: the twin face, extractor and rule-keeper', has('twin face') && has('extractor') && has('rule-keeper'))
check('register: coded male', has('coded male'))
check('register: limited government and consent', has('limited government') && has('consent'))
check('register: the axis question phrased', has('whose interest does state power serve'))
check('register: one axis, six answers', has('One axis, six answers'))

/* ------------------------------------------------------------------ */
/* 5. SVG law                                                          */
/* ------------------------------------------------------------------ */

let svgTexts: string[] = []
for (const s of svgs) {
  const re = /<text[^>]*>([^<]*)<\/text>/g
  let m: RegExpExecArray | null
  while ((m = re.exec(s)) !== null) svgTexts.push(m[1])
}
check('svg law: no $ inside <text>', svgTexts.every(t => !t.includes('$')), svgTexts.filter(t => t.includes('$'))[0] ?? '')
check('svg law: no ^ inside <text>', svgTexts.every(t => !t.includes('^')), svgTexts.filter(t => t.includes('^'))[0] ?? '')
check('svg law: no HTML entities anywhere in svgs', svgs.every(s => !/&[#a-zA-Z]/.test(s)))
check('svg law: no <image> rasters or external refs', svgs.every(s => !s.includes('<image') && !s.includes('href')))

const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917'])
const hexes = svgs.join(' ').match(/#[0-9a-fA-F]{6}/g) ?? []
const badHex = [...new Set(hexes)].filter(h => !allowed.has(h.toLowerCase()))
check('svg law: warm palette only, every hex from the house set', badHex.length === 0, badHex.join(' '))

check('svg law: every body figure carries role="img" and aria-label', bodyFigs.every(f => f.svg.includes('role="img"') && f.svg.includes('aria-label="')))
check('svg law: every body figure viewBox is 760 wide', bodyFigs.every(f => /viewBox="0 0 760 \d+"/.test(f.svg)))
check('svg law: every solution figure carries role="img" and aria-label', solFigs.every(f => f.svg.includes('role="img"') && f.svg.includes('aria-label="')))
check('svg law: halo pattern present in every svg', svgs.every(s => s.includes('paint-order="stroke"')))
check('svg law: no lone backslash-letter inside any svg string', svgs.every(s => !/\\[a-zA-Z]/.test(s.replace(/\\\\/g, ''))))

/* ------------------------------------------------------------------ */
/* 6. string-escape law on the part source                             */
/* ------------------------------------------------------------------ */

let escBad = 0
const escRe = /\\[a-zA-Z]/g
let em: RegExpExecArray | null
while ((em = escRe.exec(src)) !== null) {
  const i = em.index
  if (i > 0 && src[i - 1] === '\\') continue
  if (/^u[0-9a-fA-F]{4}/.test(src.slice(i + 1))) continue
  escBad++
}
check('escape law: no lone backslash-letter outside \\\\ and \\uXXXX in the part source', escBad === 0, `${escBad} offender(s)`)
check('escape law: no raw caret ^ anywhere in the part source', !src.includes('^'))

/* ------------------------------------------------------------------ */
/* 7. the word floor                                                   */
/* ------------------------------------------------------------------ */

const wc = countLessonWords(L)
check('word floor: countLessonWords >= 6000', wc >= 6000, `got ${wc}`)
console.log(`word count: ${wc}`)

/* census + key report */
console.log(`block census: paras ${paras.length}, headings ${heads.length}, callouts ${calls.length}, terms ${cnt('terms')}, derivations ${derivs.length}, formulas ${cnt('formula')}, examples ${examples.length}, tables ${cnt('table')}, body figures ${bodyFigs.length}, solution figures ${solFigs.length}, quiz ${cnt('quiz')}, exercises ${cnt('exercises')}`)
console.log(`quiz key as read: [${quizB.items.map((it: any) => it.answer).join(', ')}] (pinned [1, 0, 4, 1, 2])`)

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
