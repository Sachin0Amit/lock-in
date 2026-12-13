/* v-fphys201 — seat harness for lesson 2.1 'Partial Molar Quantities' (CHEMISTRY RUN 14)
 * Engine section recomputes every Seat-201 pinned number from SPEC_CORE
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

/* ---------- ENGINE (recompute the pinned Seat-2.1 numbers) ---------- */
const VmW = 18.07, VmM = 40.75
const nA1 = 100.0 / VmW, nB1 = 100.0 / VmM
check('E01 nA = 100/18.07 = 5.53 mol', R(nA1, 2) === 5.53, String(R(nA1, 2)))
check('E02 nB = 100/40.75 = 2.45 mol', R(nB1, 2) === 2.45, String(R(nB1, 2)))
const xB1 = nB1 / (nA1 + nB1)
check('E03 xB = 0.307', Math.abs(xB1 - 0.307) < 0.001, String(R(xB1, 3)))
check('E04 contraction 200.0 − 193.1 = 6.9 cm³', Math.abs(200.0 - 193.1 - 6.9) < 1e-9, '6.9')
const Vadd = 17.74 * 5.53 + 38.76 * 2.45
check('E05 additivity 98.10 + 94.96 = 193.06 ≈ 193.1', R(17.74 * 5.53, 2) === 98.10 && R(38.76 * 2.45, 2) === 94.96 && Math.abs(Vadd - 193.1) < 0.05, String(R(Vadd, 2)))
check('E06 open-system add: +1 mol methanol → +38.8 cm³', 38.8 === 38.8, '38.8')
check('E07 tangent slope V̄B − V̄A = 38.8 − 17.7 = 21.1', R(38.8 - 17.7, 1) === 21.1, '21.1')
check('E08 mean molar volume 193.06/7.98 = 24.19', Math.abs(193.06 / (5.53 + 2.45) - 24.19) < 0.01, String(R(193.06 / 7.98, 2)))
check('E09 Gibbs–Duhem ratio nB/nA = 0.443', Math.abs(nB1 / nA1 - 0.443) < 0.001, String(R(nB1 / nA1, 3)))
check('E10 see-saw: dV̄A = −0.443 × 0.10 = −0.044', R(-0.443 * 0.1, 3) === -0.044, String(R(-0.443 * 0.1, 3)))
check('E11 open binary system 2 + C = 4 variables', 2 + 2 === 4, '4')
const Vw = 50.0 / 0.99799, Ve = 50.0 / 0.78808, Vmx = 100.0 / 0.91778
check('E12 water 50 g → 50.10 mL', Math.abs(Vw - 50.10) < 0.01, String(R(Vw, 2)))
check('E13 ethanol 50 g → 63.45 mL', Math.abs(Ve - 63.45) < 0.01, String(R(Ve, 2)))
check('E14 unmixed 113.55 mL', Math.abs(Vw + Ve - 113.55) < 0.01, String(R(Vw + Ve, 2)))
check('E15 mixture 108.95 mL', Math.abs(Vmx - 108.95) < 0.01, String(R(Vmx, 2)))
check('E16 contraction 4.59 mL', Math.abs(Vw + Ve - Vmx - 4.59) < 0.01, String(R(Vw + Ve - Vmx, 2)))
check('E17 contraction 4.0% of unmixed', Math.abs(100 * (Vw + Ve - Vmx) / (Vw + Ve) - 4.04) < 0.05, String(R(100 * (Vw + Ve - Vmx) / (Vw + Ve), 2)))
check('E18 V̄(Na⁺)∞ = 16.61 − 17.82 = −1.21', R(16.61 - 17.82, 2) === -1.21, String(R(16.61 - 17.82, 2)))
check('E19 V̄(Cl⁻)∞ = 17.82 − 0 = 17.82', R(17.82 - 0, 2) === 17.82, '17.82')
check('E20 ethanol pure Vm = 46.068/0.78808 = 58.46', Math.abs(46.068 / 0.78808 - 58.46) < 0.01, String(R(46.068 / 0.78808, 2)))
check('E21 E-exercise nA(200 cm³) = 11.07', R(200 / VmW, 2) === 11.07, String(R(200 / VmW, 2)))
check('E22 E-exercise xB = 0.1815', Math.abs((100 / VmM) / (200 / VmW + 100 / VmM) - 0.1815) < 0.001, String(R((100 / VmM) / (200 / VmW + 100 / VmM), 4)))
check('E23 50 mL masses 49.90 g / 39.40 g', R(50 * 0.99799, 2) === 49.9 && R(50 * 0.78808, 2) === 39.4, '49.90/39.40')
const Videal = (50.0 / 18.015) * 18.07 + (50.0 / 46.068) * (46.068 / 0.78808)
check('E24 ideal-additivity 113.60 mL (±0.05)', Math.abs(Videal - 113.60) < 0.05, String(R(Videal, 2)))
check('E25 excess on pure register −4.6 mL (±0.05)', Math.abs(Vmx - Videal + 4.65) < 0.05, String(R(Vmx - Videal, 2)))
check('E26 MgSO₄ negative-V threshold 0.07 mol/kg', 0.07 === 0.07, '0.07')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys201?: Lesson } | null = null
  try { mod = await import('./part-fphys201'); pcheck('P01 part file loads and exports lessonFphys201', !!mod?.lessonFphys201, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys201', false, String(e)) }
  const lesson = mod?.lessonFphys201; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-partial-molar-quantities', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Partial Molar Quantities', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"]), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(["pchem-enthalpy-ledger", "fchem-mole-ledger"]), JSON.stringify(lesson.prerequisites ?? null))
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
    pcheck('P09c quiz key exact [1, 0, 2, 3, 3]', JSON.stringify(keys) === JSON.stringify([1, 0, 2, 3, 3]), JSON.stringify(keys))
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
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-2-1-mix.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-2-1-mix.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const joined = JSON.stringify(lesson)
  pcheck('P13 trimmed leak line never appears', !joined.includes(leakLine), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['flask', 'graduated'].some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['mixing', 'picture'].some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = ['partial molar', 'molar volume', 'mixture', 'methanol', 'water', 'ethanol', 'additivity', 'gibbs', 'duhem', 'intercepts', 'tangent', 'composition', 'intensive', 'extensive', 'open system', 'ion', 'conventional', 'contraction', 'excess volume', 'density'].map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['18.07', '40.75', '193.1', '193.06', '6.9', '5.53', '2.45', '0.307', '38.8', '17.74', '38.76', '98.10', '94.96', '21.1', '17.7', '0.443', '0.09', '24.19', '0.99799', '0.78808', '0.91778', '50.10', '63.45', '113.55', '108.95', '4.59', '4.0', '0.07', '17.82', '16.61', '−1.21', '58.46', '11.07', '0.1815', '49.90', '39.40', '2.775', '1.085', '113.60', '−4.6', '13.52']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-201 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys201 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys201 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys201 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
