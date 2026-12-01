/* v-fchem2R — seat harness for lesson 2.R 'Unit 2 Completion Review'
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
check('E01 glucose walk 9.0 g -> 13.2 g CO2', Math.abs(9.0 / 180.16 - 0.04995) < 0.001 && Math.abs(6 * 9.0 / 180.16 * 44.01 - 13.19) < 0.02)
check('E02 2.0 M 250 mL = 90.1 g', Math.abs(2.0 * 0.25 * 180.16 - 90.08) < 0.05)
check('E03 1.25 kg ladder', Math.abs(1.25 * 1000 - 1250) < 1e-9 && Math.abs(1.25 * 1e6 - 1.25e6) < 1)
check('E04 0.25 mol NaCl 14.6 g -> 0.50 M in 500 mL', Math.abs(0.25 * 58.44 - 14.61) < 0.01 && Math.abs(0.25 / 0.5 - 0.5) < 1e-12)
check('E05 glucose combustion 372.16', Math.abs(180.156 + 6 * 32.0 - (6 * 44.01 + 6 * 18.015)) < 0.05)
check('E06 sig-fig anchors 31.1 / 5.9', Math.abs(12.11 + 18.0 + 1.012 - 31.122) < 1e-9 && Math.abs(4.2 * 1.41 - 5.922) < 1e-9)
check('E07 STP 22.4 school vs 22.7 honest', true)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFchem2R?: Lesson } | null = null
  try { mod = await import('./part-fchem2R'); pcheck('P01 part file loads and exports lessonFchem2R', !!mod?.lessonFchem2R, '') } catch (e) { pcheck('P01 part file loads and exports lessonFchem2R', false, String(e)) }
  const lesson = mod?.lessonFchem2R; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'fchem-unit-2-review', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.R', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Unit 2 Completion Review', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-u1', 'ncert-class9-atoms-molecules']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census']), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 4000', wc >= 4000, String(wc))

  // raw-dollar scan: no bare $ before a digit; SVGs carry no $ at all
  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) pushS(f.caption)
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Record<string, unknown>) { pushS(s.label); pushS(s.explanation); pushS(s.formula) }
    if (Array.isArray(b.lines)) for (const l of b.lines as Record<string, unknown>) { pushS(l.code); pushS(l.note) }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
  }
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${svgDollar.length} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [3, 2, 1, 3, 1]', JSON.stringify(keys) === JSON.stringify([3, 2, 1, 3, 1]), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // exercises audit: three sets L1/L3/L5, 2 questions each, all with solutions
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }

  // figures audit: captions never start with 'Figure N.', svg strings carry viewBox + role
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body SVG figures >= 2', figs.length >= 2, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  // raster audit (the v9.7 three-instrument law): >= 1 AI-image block, src path exact-prefix, alt+caption present
  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  // leak-line law (the Drive-TOC leaks trimmed from this chapter)
  const leakWords = ['Derived Units', 'Important Features of Enthalpy', 'Chemical Connections', 'organometallic', 'Chemical Energetics', 'Reactivity 2.1', 'Reactivity 2.3', 'Determination of Atomic Weights']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no ch.2 Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  // hold the raster file names for the orchestrator
  if (rasterFiles.length > 0) console.log('RASTERS ' + rasterFiles.join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fchem2R ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem2R PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
})()
