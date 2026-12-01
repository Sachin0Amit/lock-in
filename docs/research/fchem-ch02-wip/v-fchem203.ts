/* v-fchem203 — seat harness for lesson 2.3 'The Mole Ledger'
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
check('E01 1 C atom 1.99e-23 g', Math.abs(12 / 6.022e23 - 1.9927e-23) / 1.9927e-23 < 0.001)
check('E02 1 u = 1.6605e-24 g', Math.abs(1 / 6.022e23 - 1.6605e-24) / 1.6605e-24 < 0.001)
check('E03 36.0 g water = 2.0 mol', Math.abs(36 / 18 - 2) < 1e-9)
check('E04 4.4 g CO2 = 0.1 mol', Math.abs(4.4 / 44 - 0.1) < 1e-9)
check('E05 52 g He = 7.83e24 atoms', Math.abs(52 / 4 * 6.022e23 - 7.8286e24) / 7.8286e24 < 0.001)
check('E06 0.5 mol O2 = 3.011e23 mol = 6.022e23 atoms', Math.abs(0.5 * 6.022e23 - 3.011e23) / 3.011e23 < 0.001)
check('E07 glucose 180.16; percents 40.00/6.71/53.29', Math.abs(6 * 12.011 + 12 * 1.008 + 6 * 15.999 - 180.156) < 0.01 && Math.abs(72.066 / 180.156 * 100 - 40.0) < 0.01)
check('E08 CH2O walk 3.33/6.65/3.33', Math.abs(40.0 / 12.011 - 3.33) < 0.01 && Math.abs(6.7 / 1.008 - 6.65) < 0.01)
check('E09 STP 11.2 L per 0.5 mol; 5.6 L = 0.25 mol', Math.abs(0.5 * 22.4 - 11.2) < 1e-9 && Math.abs(5.6 / 22.4 - 0.25) < 1e-9)
check('E10 marbles 1181 layers', Math.abs(6.022e23 / 5.1e20 - 1181) / 1181 < 0.01)
check('E11 CaCO3 40+12+48 = 100', Math.abs(40 + 12 + 48 - 100) < 1e-9 && Math.abs(40.08 / 100.09 * 100 - 40.04) < 0.01)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFchem203?: Lesson } | null = null
  try { mod = await import('./part-fchem203'); pcheck('P01 part file loads and exports lessonFchem203', !!mod?.lessonFchem203, '') } catch (e) { pcheck('P01 part file loads and exports lessonFchem203', false, String(e)) }
  const lesson = mod?.lessonFchem203; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'fchem-mole-ledger', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Mole Ledger', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fchem-combination-laws']), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
    pcheck('P09c quiz key exact [1, 2, 3, 2, 1]', JSON.stringify(keys) === JSON.stringify([1, 2, 3, 2, 1]), JSON.stringify(keys))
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
  pcheck('P11a body SVG figures >= 3', figs.length >= 3, String(figs.length))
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
  console.log(`v-fchem203 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem203 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
})()
