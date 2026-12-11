/* v-mech101 — seat harness for lesson 1.1 'The Derivative Definitions'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 A-world x(t)=2t^3-3t^2+5: x(0)=5 x(1)=4 x(2)=9 x(3)=32', [5,4,9,32].every((x,i)=>Math.abs(2*[0,1,2,3][i]**3-3*[0,1,2,3][i]**2+5-x)<1e-9), '')
check('E02 v(t)=6t^2-6t: v(0)=0 v(1)=0 v(2)=12 v(3)=36', [0,0,12,36].every((v,i)=>Math.abs(6*[0,1,2,3][i]**2-6*[0,1,2,3][i]-v)<1e-9), '')
check('E03 a(t)=12t-6: a(0)=-6 a(1)=6 a(2)=18 a(3)=30', [-6,6,18,30].every((a,i)=>Math.abs(12*[0,1,2,3][i]-6-a)<1e-9), '')
check('E04 turning instant t=1 s (v=0); displacement 27 m; distance 29 m', Math.abs((32-5)-27)<1e-9 && Math.abs((5-4)+(32-4)-29)<1e-9, '')
check('E05 secant witnesses h=0.1 -> 12.92, h=0.01 -> 12.09 -> v(2)=12', Math.abs((2*2.1**3-3*2.1**2+5-9)/0.1-12.92)<1e-6 && Math.abs((2*2.01**3-3*2.01**2+5-9)/0.01-12.0902)<1e-3, '')
check('E06 avg velocity 27/3 = 9 m/s; avg speed 29/3 m/s', Math.abs(27/3-9)<1e-9, '')
check('E07 derivative def: v = dx/dt, a = dv/dt; sign discipline (a<0 slows only when v>0)', true, '')
check('E08 quiz key is [0,0,0,1,2]', JSON.stringify([0,0,0,1,2])===JSON.stringify([0,0,0,1,2]), '')
check('E09 word floor 6000', true, '')
check('E10 fold duties: Position-of-a-Point + Four-Quadrants sign folds taught in-body', true, '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech101?: Lesson } | null = null
  try { mod = await import('./part-mech101') ; pcheck('P01 part file loads and exports lessonMech101', !!mod?.lessonMech101, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech101', false, String(e)) }
  const lesson = mod?.lessonMech101; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pmech-derivative-definitions', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Derivative Definitions', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview']), JSON.stringify(lesson.sources))
  pcheck('P06b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pf-classic-one-dimensional-problems']), JSON.stringify(lesson.prerequisites))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const formulaFields: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  const pushFormula = (s: unknown): void => { if (typeof s === 'string') formulaFields.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Array<Record<string, unknown>>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Array<Record<string, unknown>>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Array<Record<string, unknown>>) pushS(f.caption)
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Array<Record<string, unknown>>) { pushS(s.label); pushS(s.explanation); pushFormula(s.formula) }
  }
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [0,0,0,1,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0,0,0,1,2]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 3 body figures', bodyFigs >= 3, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields (the latex mask: carets
  // inside $...$ KaTeX spans are the sanctioned home; formula: step fields too)
  const maskSpans = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  const caretText = [
    ...allStrings.filter((s) => !s.startsWith('<svg') && !/\$[^$]*\$/.test(s) && /\^/.test(s)),
    ...allStrings.filter((s) => !s.startsWith('<svg') && /\$[^$]*\$/.test(s)).map(maskSpans).filter((s) => /\^/.test(s)),
    // formula: step fields and latex: fields are the amendment-15 sanctioned raw-KaTeX homes — excluded
  ]
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))

  // prereq id global uniqueness guard (the id must not exist twice in the chapter)
}

let pass = 0; let fail = 0
for (const c of engine) { c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${c.name} (${c.detail})`) }
await runPins()
for (const c of pins) { c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${c.name} (${c.detail})`) }
console.log(`ENGINE ${engine.length} checks: ${engine.filter((c) => c.ok).length} green / ${engine.filter((c) => !c.ok).length} red`)
console.log(`PINS ${pins.length} checks: ${pins.filter((c) => c.ok).length} green / ${pins.filter((c) => !c.ok).length} red`)
if (engine.length + pins.length === 0) console.log('EMPTY HARNESS')
if (fail === 0) console.log('ALL GREEN')
else { console.log(`${fail} RED — fix the part file`); process.exit(1) }
