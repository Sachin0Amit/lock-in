// Seat C relaunch — local verification of part-pol6C.ts (the orchestrator owns the real v-pol6C.ts engine).
const ts = require('/home/z/my-project/node_modules/typescript')
const fs = require('fs')

const transpile = (p) => ts.transpileModule(fs.readFileSync(p, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const run = (js) => { const m = { exports: {} }; new Function('exports', 'require', 'module', js)(m.exports, require, m); return m.exports }

const types = run(transpile('/home/z/my-project/src/data/library/types.ts'))
const lesson = run(transpile('/home/z/my-project/docs/research/pol-ch06-wip/part-pol6C.ts')).lessonPol603

const words = types.countLessonWords(lesson)
console.log('WORDS(total, countLessonWords):', words)

const census = {}
for (const b of lesson.blocks) census[b.kind] = (census[b.kind] || 0) + 1
console.log('BLOCK CENSUS:', JSON.stringify(census))

const quiz = lesson.blocks.find(b => b.kind === 'quiz')
console.log('QUIZ items:', quiz.items.length, 'options/item:', quiz.items.map(i => i.options.length).join(','), 'answers:', quiz.items.map(i => i.answer).join(','))
const key = [0, 4, 1, 1, 2]
console.log('KEY MATCH [0,4,1,1,2]:', JSON.stringify(quiz.items.map(i => i.answer)) === JSON.stringify(key) ? 'GREEN' : 'RED')

const ex = lesson.blocks.find(b => b.kind === 'exercises')
const levelCounts = {}
let nQ = 0, nStepsSol = 0, nExam = 0, nFigSol = 0
for (const set of ex.sets) { levelCounts[set.level] = set.questions.length; for (const q of set.questions) { nQ++; if (Array.isArray(q.solution)) nStepsSol++; if (q.q.includes('exam-style')) nExam++; if (q.figures && q.figures.length) nFigSol += q.figures.length } }
console.log('EXERCISES total:', nQ, 'levels:', JSON.stringify(levelCounts), '(want 2/3/3/3/2/2)')
console.log('exercise solution-as-steps:', nStepsSol + '/' + nQ, '| exam-style labelled:', nExam, '| solution SVG figures:', nFigSol)

// prose-only word count (paras + headings + callouts + terms + examples), the honest prose core
let prose = 0
const w = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => (s ?? '').replace(/\$[^$]*\$/g, ' M ')
for (const b of lesson.blocks) {
  if (b.kind === 'para' || b.kind === 'heading') prose += w(clean(b.text))
  if (b.kind === 'callout') prose += w(clean(b.title)) + w(clean(b.text))
  if (b.kind === 'terms') for (const t of b.items) prose += w(clean(t.term)) + w(clean(t.def))
  if (b.kind === 'example') { prose += w(clean(b.title)); for (const s of b.steps) prose += w(clean(s)) }
}
console.log('PROSE-CORE WORDS (para+heading+callout+terms+example):', prose)

// hygiene sweeps
const src = fs.readFileSync('/home/z/my-project/docs/research/pol-ch06-wip/part-pol6C.ts', 'utf8')
console.log('caret ^ present:', /\^/.test(src) ? 'RED' : 'GREEN')
console.log('dollar in string literals:', /'[^']*\$[^']*'/.test(src) || /`[^`]*\$\{/ ? 'CHECK(template interpolation allowed in helpers only)' : 'GREEN')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
console.log('retired palette present:', retired.filter(c => src.toLowerCase().includes(c)).join(',') || 'GREEN')
const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map(m => m[0].toLowerCase())
const off = [...new Set(hexes.filter(h => !allowed.has(h)))]
console.log('hex palette audit:', off.length ? 'RED ' + off.join(',') : 'GREEN (only the warm vivid set)')
const sw = [...src.matchAll(/stroke-width="([0-9.]+)"/g)].map(m => parseFloat(m[1])).filter(x => x > 0 && x < 1.2)
console.log('visible strokes < 1.2px:', sw.length ? 'RED ' + sw.join(',') : 'GREEN')
// runtime hygiene across every human string (prose, svg, quiz, exercises)
let badDollar = 0, badCaret = 0, badBackslash = 0, svgMinus = 0
const scan = (str) => { if (str.includes('$')) badDollar++; if (str.includes('^')) badCaret++; if (/\\[a-zA-Z]/.test(str)) badBackslash++ }
const walkBlocks = (blocks) => {
  for (const b of blocks) {
    const grab = (x) => { if (typeof x === 'string') scan(x) }
    if (b.kind === 'figure') { grab(b.svg); grab(b.caption); if (/\u2212/.test(b.svg)) svgMinus++ }
    if (b.kind === 'para' || b.kind === 'heading') grab(b.text)
    if (b.kind === 'callout') { grab(b.title); grab(b.text) }
    if (b.kind === 'terms') b.items.forEach(t => { grab(t.term); grab(t.def) })
    if (b.kind === 'example') { grab(b.title); b.steps.forEach(grab) }
    if (b.kind === 'table') { (b.head || []).forEach(grab); (b.rows || []).forEach(r => r.forEach(grab)) }
    if (b.kind === 'list') b.items.forEach(grab)
    if (b.kind === 'equation') grab(b.note)
    if (b.kind === 'formula') grab(b.name)
    if (b.kind === 'quiz') b.items.forEach(it => { grab(it.q); it.options.forEach(grab); grab(it.explain) })
    if (b.kind === 'exercises') b.sets.forEach(set => set.questions.forEach(q => { grab(q.q); (Array.isArray(q.solution) ? q.solution : [q.solution]).forEach(grab); grab(q.answer || ''); (q.figures || []).forEach(f => { grab(f.caption); grab(f.svg); if (/\u2212/.test(f.svg)) svgMinus++ }) }))
  }
}
walkBlocks(lesson.blocks)
console.log('RUNTIME string hygiene: dollar:', badDollar === 0 ? 'GREEN' : 'RED ' + badDollar, '| caret:', badCaret === 0 ? 'GREEN' : 'RED', '| lone backslash-letter:', badBackslash === 0 ? 'GREEN' : 'RED ' + badBackslash)
console.log('U+2212 minus present in rendered SVG strings:', svgMinus >= 1 ? 'GREEN (' + svgMinus + ')' : 'RED')
console.log('lone backslash-letter in strings:', /\\[a-zA-Z]/.test(src.replace(/\\\\/g, '')) ? 'CHECK — list:' + (src.match(/\\[a-zA-Z]/g) || []).slice(0, 10).join(' ') : 'GREEN')

// pin presence
const pins = ['Shankari Prasad', 'Sajjan Singh', 'Golaknath', 'Kesavananda Bharati', '24 April 1973', 'Indira Nehru Gandhi v. Raj Narain', '31 July 1980', 'sections 4 and 55', 'Waman Rao', 'S.R. Bommai', 'IR Coelho', '16 October 2015', '4-1', 'Maneka Gandhi', 'fair, just and reasonable', 'privy purses', 'Article 31C', '368(4)', '368(5)', 'Ninth Schedule', 'supremacy of the Constitution', 'sovereign democratic republic', 'secularism', 'separation of powers', 'federalism', 'unity and integrity', 'welfare state', 'judicial review', 'FR/DPSP', 'free and fair elections', 'independence of the judiciary', 'rule of law', 'the parliamentary system', 'limited amending power', 'effective access to justice']
const missing = pins.filter(p => !src.includes(p))
console.log('PIN SCAN missing:', missing.length ? 'RED ' + missing.join(' | ') : 'GREEN — all ' + pins.length + ' pinned strings found')

// identity pins
console.log('id:', lesson.id, '| number:', lesson.number, '| title:', lesson.title)
console.log('prerequisites:', JSON.stringify(lesson.prerequisites))
console.log('sources:', JSON.stringify(lesson.sources))
console.log('concepts count:', lesson.concepts.length, '| objectives count:', lesson.objectives.length)

// figure census + SVG text sanity (no $, no ^, no backslash in rendered svg strings)
let bodyFigs = 0, solFigs = 0
for (const b of lesson.blocks) if (b.kind === 'figure') bodyFigs++
console.log('BODY FIGURES:', bodyFigs, '(need >= 4)', '| SOLUTION FIGURES:', nFigSol, '(need >= 3)')
let svgBad = 0
for (const b of lesson.blocks) if (b.kind === 'figure') { if (/[\^$]|\\[a-zA-Z]/.test(b.svg)) svgBad++ }
for (const set of ex.sets) for (const q of set.questions) for (const f of q.figures ?? []) if (/[\^$]|\\[a-zA-Z]/.test(f.svg)) svgBad++
console.log('SVG text hygiene (no ^ $ no lone backslash-letter):', svgBad === 0 ? 'GREEN' : 'RED ' + svgBad)

// headings followed by >= 2 substantial paragraphs
let badHead = 0
for (let i = 0; i < lesson.blocks.length; i++) {
  if (lesson.blocks[i].kind === 'heading') {
    let paras = 0, j = i + 1
    while (j < lesson.blocks.length && lesson.blocks[j].kind === 'para') { paras++; j++ }
    if (paras < 2) badHead++
  }
}
console.log('HEADINGS with < 2 following paras:', badHead === 0 ? 'GREEN' : 'RED ' + badHead)
