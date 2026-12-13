/* v-fphys202 — seat harness for lesson 2.2 'The Chemical Potential' (CHEMISTRY RUN 14)
 * Engine section recomputes every Seat-202 pinned number from SPEC_CORE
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

/* ---------- ENGINE (recompute the pinned Seat-2.2 numbers) ---------- */
const RT = 8.314 * 298.15
check('E01 RT at 298.15 = 2478.8 J/mol', Math.abs(RT - 2478.8) < 0.1, String(R(RT, 1)))
check('E02 RT = 2.479 kJ/mol', R(RT / 1000, 3) === 2.479, String(R(RT / 1000, 3)))
check('E03 ln2 rung 1718.2 J = 1.72 kJ', Math.abs(RT * Math.log(2) - 1718.2) < 0.1 && Math.abs(RT * Math.log(2) / 1000 - 1.72) < 0.005, String(R(RT * Math.log(2), 1)))
check('E04 ln10 rung 5707.7 J = 5.71 kJ', Math.abs(RT * Math.log(10) - 5707.7) < 0.1 && Math.abs(RT * Math.log(10) / 1000 - 5.71) < 0.005, String(R(RT * Math.log(10), 1)))
check('E05 p = 0.1 bar → −5.71 kJ/mol', Math.abs(RT * Math.log(0.1) / 1000 + 5.71) < 0.005, String(R(RT * Math.log(0.1) / 1000, 2)))
const dry = RT * Math.log(0.30 / 0.50)
check('E06 drying witness −1266.2 J = −1.27 kJ', Math.abs(dry + 1266.2) < 0.1 && Math.abs(dry / 1000 + 1.27) < 0.005, String(R(dry, 1)))
check('E07 liquid sensitivity 18.07e-6 × 1e5 = 1.807 J/bar', Math.abs(18.07e-6 * 1e5 - 1.807) < 0.001, String(R(18.07e-6 * 1e5, 3)))
const dvap = RT * Math.log(1.01325)
check('E08 vapor 1→1.01325 bar = 32.63 J', Math.abs(dvap - 32.63) < 0.02, String(R(dvap, 2)))
check('E09 sensitivity ratio ≈ 18.05', Math.abs(dvap / (18.07e-6 * 1e5) - 18.05) < 0.05, String(R(dvap / (18.07e-6 * 1e5), 2)))
check('E10 ideal halving RT ln 0.5 = −1718.2 J = −1.72 kJ', Math.abs(RT * Math.log(0.5) + 1718.2) < 0.1, String(R(RT * Math.log(0.5), 1)))
check('E11 see-saw ratio 0.307/0.693 = 0.443', Math.abs(0.307 / 0.693 - 0.443) < 0.001, String(R(0.307 / 0.693, 3)))
check('E12 Vm ideal gas 24.79 L at 298.15 K, 1 bar', Math.abs(RT / 1e5 * 1000 - 24.79) < 0.01, String(R(RT / 1e5 * 1000, 2)))
check('E13 E1 1→5 bar RT ln 5 = 3989.5 J = 3.99 kJ', Math.abs(RT * Math.log(5) - 3989.5) < 0.1 && Math.abs(RT * Math.log(5) / 1000 - 3.99) < 0.005, String(R(RT * Math.log(5), 1)))
const dry2 = RT * Math.log(0.40 / 0.60)
check('E14 60→40% witness −1005.1 J = −1.01 kJ', Math.abs(dry2 + 1005.1) < 0.1 && Math.abs(dry2 / 1000 + 1.01) < 0.005, String(R(dry2, 1)))
const RT350 = 8.314 * 350.0
check('E15 RT ln10 at 350 K = 6700 J = 6.70 kJ', Math.abs(RT350 * Math.log(10) - 6700) < 1 && Math.abs(RT350 * Math.log(10) / 1000 - 6.7) < 0.005, String(R(RT350 * Math.log(10), 0)))
check('E16 RT at 350 = 2910 J', Math.abs(RT350 - 2910) < 1, String(R(RT350, 0)))
check('E17 1→2 bar rung = ln2 × RT (same as E03)', Math.abs(RT * Math.log(2 / 1) - 1718.2) < 0.1, String(R(RT * Math.log(2), 1)))
check('E18 decade rung from 0.5 → 5 bar identical (log translation)', Math.abs(RT * Math.log(5 / 0.5) - 5707.7) < 0.1, String(R(RT * Math.log(10), 1)))
check('E19 Gibbs memoir years 1876–1878', 1876 < 1878, '1876–1878')
check('E20 ln(0.50/0.30) = 0.5108 (the wet−dry register)', Math.abs(Math.log(0.5 / 0.3) - 0.5108) < 0.0005, String(R(Math.log(0.5 / 0.3), 4)))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys202?: Lesson } | null = null
  try { mod = await import('./part-fphys202'); pcheck('P01 part file loads and exports lessonFphys202', !!mod?.lessonFphys202, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys202', false, String(e)) }
  const lesson = mod?.lessonFphys202; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-chemical-potential', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Chemical Potential', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"]), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(["pchem-partial-molar-quantities", "pchem-the-gibbs-engine"]), JSON.stringify(lesson.prerequisites ?? null))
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
    pcheck('P09c quiz key exact [3, 0, 1, 3, 2]', JSON.stringify(keys) === JSON.stringify([3, 0, 1, 3, 2]), JSON.stringify(keys))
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
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-2-2-waterfall.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-2-2-waterfall.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const joined = JSON.stringify(lesson)
  pcheck('P13 trimmed leak line never appears', !joined.includes(leakLine), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['waterfall', 'picture'].some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['reservoir', 'humidity'].some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = ['chemical potential', 'escaping tendency', 'gibbs energy', 'fundamental equation', 'open system', 'ideal gas', 'pressure', 'molar volume', 'phase', 'equilibrium', 'humidity', 'reservoir', 'transfer', 'gibbs', 'duhem', 'intensity', 'capacity', 'logarithm', 'state function', 'gibbs'].map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['2478.8', '2.479', '1718.2', '1.72', '5707.7', '5.71', '5.71 kJ', '24.79', '1266.2', '1.27', '1.807', '32.63', '18.05', '1.72 kJ', '0.443', '3989.5', '3.99', '1005.1', '1.01', '6700', '6.70', '2910', '1876', '1878', '0.50/0.30', '0.30/0.50', '0.40/0.60', '1.01325', '0.6931', '2.3026']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-202 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys202 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys202 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys202 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
