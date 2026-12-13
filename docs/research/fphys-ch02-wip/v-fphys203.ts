/* v-fphys203 — seat harness for lesson 2.3 'Activity Coefficients' (CHEMISTRY RUN 14)
 * Engine section recomputes every Seat-203 pinned number from SPEC_CORE
 * (pin_check_fphys2.py 99/99 GREEN); pins section audits the part file
 * (shape, laws, leaks, figures, vocab, pinned-witness sweep). */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })
const R = (v: number, d = 1): number => Math.round(v * 10 ** d) / 10 ** d

/* ---------- ENGINE (recompute the pinned Seat-2.3 numbers) ---------- */
const RT = 8.314 * 298.15
const epsT = 78.54 * 298.15
const A = 1.824e6 / Math.pow(epsT, 1.5)
check('E01 A from the absolute form = 0.509', Math.abs(A - 0.509) < 0.002, String(R(A, 4)))
const g = (I: number, zz: number): number => Math.pow(10, -0.509 * zz * Math.sqrt(I))
check('E02 γ±(NaCl, 0.001) = 0.964', Math.abs(g(0.001, 1) - 0.964) < 0.003, String(R(g(0.001, 1), 3)))
check('E03 γ±(NaCl, 0.010) = 0.889', Math.abs(g(0.010, 1) - 0.889) < 0.003, String(R(g(0.010, 1), 3)))
check('E04 γ±(NaCl, 0.050) = 0.769', Math.abs(g(0.050, 1) - 0.769) < 0.004, String(R(g(0.050, 1), 3)))
const ICa = 0.5 * (0.010 * 4 + 0.020 * 1)
check('E05 I(CaCl₂ 0.010) = 0.030', Math.abs(ICa - 0.030) < 0.001, String(R(ICa, 3)))
check('E06 γ±(CaCl₂) = 0.667', Math.abs(g(ICa, 2) - 0.667) < 0.004, String(R(g(ICa, 2), 3)))
const IMg = 0.5 * (0.020 * 4 + 0.020 * 4)
check('E07 I(MgSO₄ 0.020) = 0.08', Math.abs(IMg - 0.08) < 0.001, String(R(IMg, 2)))
check('E08 γ±(MgSO₄) = 0.266', Math.abs(g(IMg, 4) - 0.266) < 0.01, String(R(g(IMg, 4), 3)))
check('E09 γ±(NaCl, 0.005) = 0.922', Math.abs(g(0.005, 1) - 0.922) < 0.004, String(R(g(0.005, 1), 3)))
const aA = 29.4 / 30.0, gamA = aA / 0.9
check('E10 witness aA = 0.98, γA = 1.089', Math.abs(aA - 0.98) < 0.001 && Math.abs(gamA - 1.0889) < 0.001, String(R(gamA, 3)))
check('E11 Raoult ideal p at 0.9 = 27.0 kPa', Math.abs(0.9 * 30.0 - 27.0) < 1e-9, '27.0')
check('E12 μ at a = 0.9: RT ln 0.9 = −261.1 J', Math.abs(RT * Math.log(0.9) + 261.1) < 0.1, String(R(RT * Math.log(0.9), 1)))
check('E13 μ at a = 0.5: RT ln 0.5 = −1718.2 J', Math.abs(RT * Math.log(0.5) + 1718.2) < 0.1, String(R(RT * Math.log(0.5), 1)))
const nEth = 95.63 / 46.068, nWat = 4.37 / 18.015
check('E14 azeotrope n(ethanol) = 2.076 / 100 g', Math.abs(nEth - 2.076) < 0.005, String(R(nEth, 3)))
check('E15 azeotrope n(water) = 0.2426 / 100 g', Math.abs(nWat - 0.2426) < 0.005, String(R(nWat, 4)))
const xEth = nEth / (nEth + nWat)
check('E16 x(ethanol) = 0.895', Math.abs(xEth - 0.895) < 0.002, String(R(xEth, 3)))
check('E17 azeotrope boil census 78.2 < 78.37 < 100', 78.2 < 78.37 && 78.37 < 100, '78.2/78.37/100')
check('E18 a± = γ±·m = 0.889 × 0.010 = 0.00889', Math.abs(0.889 * 0.010 - 0.00889) < 1e-5, '0.00889')
check('E19 real μ at a = 0.98: RT ln 0.98 = −50.0 J', Math.abs(RT * Math.log(0.98) + 50.0) < 0.3, String(R(RT * Math.log(0.98), 1)))
check('E20 ideal μ at x = 0.9 vs real at a = 0.98 differ ≈ 211 J', Math.abs((RT * Math.log(0.98) - RT * Math.log(0.9)) - 211.1) < 0.5, String(R(RT * Math.log(0.98) - RT * Math.log(0.9), 1)))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys203?: Lesson } | null = null
  try { mod = await import('./part-fphys203'); pcheck('P01 part file loads and exports lessonFphys203', !!mod?.lessonFphys203, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys203', false, String(e)) }
  const lesson = mod?.lessonFphys203; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-activity-coefficients', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Activity Coefficients', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(["devoe-thermodynamics-chemistry", "ncert-class11-chem-thermo"]), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(["pchem-chemical-potential", "fchem-mole-ledger"]), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07b objectives >= 4', (lesson.objectives?.length ?? 0) >= 4, String(lesson.objectives?.length))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))
  pcheck('P07c word band 6000-8200 (substance, not filler)', wc >= 6000 && wc <= 8200, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps) pushS(s)
    if (Array.isArray(b.sets)) for (const s of b.sets as Array<Record<string, unknown>>) {
      if (Array.isArray(s.questions)) for (const q of s.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      }
    }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
    if (b.kind === 'figure' && typeof b.svg === 'string') pushS(b.svg)
    if (b.kind === 'callout') { pushS(b.title); pushS(b.text) }
    if (b.kind === 'para' || b.kind === 'heading') pushS(b.text)
  }
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${svgDollar.length} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const caretBad: string[] = []
  for (const s of allStrings) {
    if (s.startsWith('<svg')) { if (s.includes('^')) caretBad.push('svg ' + s.slice(4, 60)) } else { const bare = s.replace(/\$[^$]*\$/g, ''); if (bare.includes('^')) caretBad.push(s.slice(0, 60)) }
  }
  pcheck('P08c no caret ^ outside $...$ spans', caretBad.length === 0, caretBad.slice(0, 2).join(' | '))

  const svgSizes: number[] = []
  for (const s of svgStrings) { const re = /font-size="([\d.]+)"/g; let m: RegExpExecArray | null; while ((m = re.exec(s))) svgSizes.push(parseFloat(m[1])) }
  pcheck('P08e every svg text label >= 12px', svgSizes.length > 0 && svgSizes.every((v) => v >= 12), svgSizes.length ? String(Math.min(...svgSizes)) : 'no text')

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [1, 2, 3, 0, 3]', JSON.stringify(keys) === JSON.stringify([1, 2, 3, 0, 3]), JSON.stringify(keys))
    pcheck('P09d every explain >= 1 sentence (>= 60 chars)', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
    pcheck('P09e every option a plausible phrase (>= 10 chars)', quiz.items.every((i) => i.options.every((o) => o.length >= 10)), '')
  }

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution (>= 3) and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
    const solFigs = ex.sets.flatMap((s) => s.questions as Array<Record<string, unknown>>).flatMap((q) => (q.figures ?? []) as Array<Record<string, unknown>>)
    pcheck('P10e >= 2 exercise-solution figures', solFigs.length >= 2, String(solFigs.length))
    pcheck('P10f every solution figure has viewBox + role + aria-label + caption', solFigs.every((f) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && (f.svg as string).includes('viewBox') && (f.svg as string).includes('role="img"') && (f.svg as string).includes('aria-label')), '')
    const allQsol = ex.sets.flatMap((s) => s.questions as Array<Record<string, unknown>>)
    pcheck('P10g every solution step is a non-empty string', allQsol.every((q) => (q.solution as string[]).every((st) => st.trim().length > 0)), '')
  }

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body SVG figures >= 4', figs.length >= 4, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox + role="img" + aria-label', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"') && f.svg.includes('aria-label')), '')
  pcheck('P11d every figure caption >= 20 chars', figs.every((f) => f.caption.length >= 20), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-2-3-still.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-2-3-still.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const joined = JSON.stringify(lesson)
  pcheck('P13 trimmed leak line never appears', !joined.includes(leakLine), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['still', 'below'].some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['distill', 'fractionat'].some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = ['activity', 'activity coefficient', 'raoult', 'henry', 'standard state', 'deviation', 'ionic strength', 'debye', 'huckel', 'mean ionic', 'azeotrope', 'molality', 'gamma', 'vapor pressure', 'distillation', 'ethanol', 'water', 'equilibrium constant', 'nernst', 'mole fraction'].map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['29.4', '27.0', '30.0', '0.98', '1.089', '0.9', '261.1', '1,718.3', '0.509', '78.54', '1.824', '0.964', '0.889', '0.769', '0.667', '0.266', '0.030', '0.08', '0.922', '0.00532', '95.63', '4.37', '78.2', '78.37', '100', '2.076', '0.2426', '0.895', '46.068', '18.015', '1923', 'lewis']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-203 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys203 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys203 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys203 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
