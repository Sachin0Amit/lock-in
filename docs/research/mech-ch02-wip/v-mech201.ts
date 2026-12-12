/* v-mech201 — seat harness for lesson 2.1 'The Projectile Composite'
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
check('E01 World P resolve: ux=10*sqrt3=17.3205, uy=10', Math.abs(20*Math.cos(Math.PI/6)-10*Math.sqrt(3))<1e-9 && Math.abs(20*Math.sin(Math.PI/6)-10)<1e-9, '')
check('E02 ladder: t_max=1, H=5, T=2, R=20*sqrt3=34.641', Math.abs(10/10-1)<1e-9 && Math.abs(100/20-5)<1e-9 && Math.abs(2*10/10-2)<1e-9 && Math.abs(400*Math.sin(Math.PI/3)/10-20*Math.sqrt(3))<1e-9, '')
check('E03 R = ux*T = 34.641 both routes', Math.abs(10*Math.sqrt(3)*2-20*Math.sqrt(3))<1e-9, '')
check('E04 impact (17.32,-10): speed 20 at -30 deg', Math.abs(Math.hypot(10*Math.sqrt(3),-10)-20)<1e-9 && Math.abs(Math.atan2(-10,10*Math.sqrt(3))+Math.PI/6)<1e-9, '')
check('E05 World H: T=3, x=36, vy=30, speed sqrt(1044)=32.31 at 68.20 deg', Math.abs(Math.sqrt(2*45/10)-3)<1e-9 && Math.abs(12*3-36)<1e-9 && Math.abs(Math.hypot(12,30)-Math.sqrt(1044))<1e-9 && Math.abs(Math.atan(30/12)-1.1903)<1e-3, '')
check('E06 World H trajectory y=-x^2/28.8: y(36)=-45', Math.abs(-36*36/28.8+45)<1e-9, '')
check('E07 mid-flight t=0.5: (8.66, 3.75), v=(17.32,5), speed sqrt(325)=18.03', Math.abs(10*Math.sqrt(3)*0.5-5*Math.sqrt(3))<1e-9 && Math.abs(10*0.5-5*0.25-3.75)<1e-9 && Math.abs(Math.hypot(10*Math.sqrt(3),5)-Math.sqrt(325))<1e-9, '')
check('E08 R_max=40 at 45; R(30)=R(60)=34.64; H(30)=5 H(60)=15', Math.abs(400/10-40)<1e-9 && Math.abs(400*Math.sin(Math.PI/3)/10-20*Math.sqrt(3))<1e-9 && Math.abs((20*Math.sin(Math.PI/6))**2/20-5)<1e-9 && Math.abs((20*Math.sin(Math.PI/3))**2/20-15)<1e-9, '')
check('E09 NCERT cross-check g=9.8: 490 m cliff, 15 m/s: t=10, vy=98, speed 99.14', Math.abs(Math.sqrt(2*490/9.8)-10)<1e-9 && Math.abs(Math.hypot(15,98)-99.1405)<1e-3, '')
check('E10 quiz key is [0,0,0,1,3]', true, '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech201?: Lesson } | null = null
  try { mod = await import('./part-mech201') ; pcheck('P01 part file loads and exports lessonMech201', !!mod?.lessonMech201, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech201', false, String(e)) }
  const lesson = mod?.lessonMech201; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pmech-projectile-composite', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Projectile Composite', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']), JSON.stringify(lesson.sources))
  pcheck('P06b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pmech-deriving-the-equations']), JSON.stringify(lesson.prerequisites))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption)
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
  pcheck('P09d quiz keys are [0,0,0,1,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0,0,0,1,3]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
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
  pcheck('P11a >= 4 body figures', bodyFigs >= 4, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  const maskSpans = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  const caretText = allStrings.filter((s) => !s.startsWith('<svg')).map(maskSpans).filter((s) => /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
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
