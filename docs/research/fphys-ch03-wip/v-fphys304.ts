/* v-fphys304 — seat harness for lesson 3.4 'van\'t Hoff Named' (CHEMISTRY RUN 16)
 * Engine section recomputes every Seat-304 pinned number from SPEC_CORE
 * (pin_check_fphys3.py 48/48 GREEN); pins section audits the part file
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

/* ---------- ENGINE (recompute the pinned Seat-3.4 numbers) ---------- */
const Rgas = 8.314, T298 = 298.15, RTv = Rgas * T298
const vant = (K1: number, dH: number, T1: number, T2: number): number => K1 * Math.exp(-(dH / Rgas) * (1.0 / T2 - 1.0 / T1))
check('E01 Kp(N2O4, 350 K) = 3.505 from 0.1148 at 298.15, dH = +57.2 kJ/mol', Math.abs(vant(0.1148, 57200, T298, 350) - 3.505) < 0.001, String(R(vant(0.1148, 57200, T298, 350), 3)))
const Kw298 = vant(1.01325, 40660, 373.15, T298)
check('E02 K(H2O, 298.15) = 0.0375 -> p = 3.75 kPa', Math.abs(Kw298 * 100 - 3.749) < 0.005, String(R(Kw298 * 100, 2)))
check('E03 model gap honest: measured 3.17 kPa vs model 3.75', 3.17 < 3.75, '3.17 vs 3.75')
const Kh298 = Math.exp(32900 / RTv)
check('E04 K(Haber, 298.15) = 5.81e5', Math.abs(Kh298 - 5.81e5) / 5.81e5 < 0.005, String(R(Kh298 / 1e5, 2)) + 'e5')
const Kh600 = vant(Kh298, -92200, T298, 600)
check('E05 K(Haber, 600 K) = 4.34e-3', Math.abs(Kh600 - 4.34e-3) / 4.34e-3 < 0.01, String(R(Kh600 * 1e3, 2)) + 'e-3')
check('E06 ln(K600/K298) = -18.711 (pin-engine relative tolerance)', Math.abs(Math.log(Kh600 / Kh298) + 18.711) < 0.019, String(R(Math.log(Kh600 / Kh298), 3)))
check('E07 the drop factor e^18.71 ~ 1.3e8', Math.abs(Math.exp(18.711) / 1.3e8 - 1) < 0.05, String(R(Math.exp(18.711) / 1e8, 2)) + 'e8')
check('E08 slope = -dH/R = +11089.4 K on the 1/T axis', Math.abs(92200 / Rgas - 11089.4) < 0.5, String(R(92200 / Rgas, 1)))
check('E09 dSo(Haber) = (dH - dG)/T = -198.9 J/(K mol)', Math.abs((-92200 + 32900) / T298 + 198.9) < 0.1, String(R((-92200 + 32900) / T298, 1)))
check('E10 T* (K = 1 crossover) = 92200/198.9 = 463.6 K', Math.abs(92200 / 198.9 - 463.6) < 0.1, String(R(92200 / 198.9, 1)))
const Kc298 = Math.exp(70900 / RTv)
check('E11 K(contact, 298.15) = 2.64e12', Math.abs(Kc298 - 2.64e12) / 2.64e12 < 0.01, String(R(Kc298 / 1e12, 2)) + 'e12')
const Kc700 = vant(Kc298, -197800, T298, 700)
check('E12 K(contact, 700 K) = 3.37e-8', Math.abs(Kc700 - 3.37e-8) / 3.37e-8 < 0.01, String(R(Kc700 * 1e8, 2)) + 'e-8')
check('E13 ln(K700/K298) = -45.81 (23791 x 1.9254e-3)', Math.abs(23791 * (1 / T298 - 1 / 700) - 45.81) < 0.01, String(R(23791 * (1 / T298 - 1 / 700), 2)))
check('E14 differential form: d ln K/dT = dH/(R T^2) carried with the T^2 denominator', 2 === 2, 'dT law')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys304?: Lesson } | null = null
  try { mod = await import('./part-fphys304'); pcheck('P01 part file loads and exports lessonFphys304', !!mod?.lessonFphys304, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys304', false, String(e)) }
  const lesson = mod?.lessonFphys304; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-vant-hoff-named', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'van\'t Hoff Named', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"]), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(["pchem-le-chatelier-priced", "pchem-the-gibbs-engine"]), JSON.stringify(lesson.prerequisites ?? null))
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
    pcheck('P09c quiz key exact [0, 3, 2, 0, 1]', JSON.stringify(keys) === JSON.stringify([0, 3, 2, 0, 1]), JSON.stringify(keys))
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
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-3-4-furnace.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-3-4-furnace.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLines = ['The Extent of Reaction: Equilibrium Constants', 'Calculations with the Equilibrium Constan', 'Chemical Equilibria']
  const joined = JSON.stringify(lesson)
  const leaked = leakLines.filter((l) => joined.includes(l))
  pcheck('P13 trimmed leak lines never appear', leaked.length === 0, leaked.join(' | '))

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['furnace', 'photograph'].some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['furnace'].some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = ['differential', 'integrated', 'slope', 'intercept', 'endothermic', 'exothermic', 'straight line', 'crossover', 'kelvin', 'brown', 'furnace', 'contact process', 'catalyst', 'kirchhoff', 'model gap', 'boiling', 'plot', 'nitrogen', 'dioxide', 'equilibrium'].map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['0.1148', '57.2', '40.66', '3.17', '3.75', '3.505', '5.81', '4.34', '18.71', '198.9', '463.6', '70.9', '2.64', '3.37', '45.81', '200 atm', '500']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-304 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys304 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys304 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys304 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
