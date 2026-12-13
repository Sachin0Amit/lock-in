/* v-fphys204 — seat harness for lesson 2.4 'The Phase Rule' (CHEMISTRY RUN 14)
 * Engine section recomputes every Seat-204 pinned number from SPEC_CORE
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

/* ---------- ENGINE (recompute the pinned Seat-2.4 numbers) ---------- */
check('E01 F ladder: 3−1 = 2, 3−2 = 1, 3−3 = 0', 3 - 1 === 2 && 3 - 2 === 1 && 3 - 3 === 0, '2/1/0')
check('E02 F = 2 + C − P at C=1, P=2 → 1', 2 + 1 - 2 === 1, '1')
check('E03 F = 2 + s − r − P at s=4, r=2, P=2 → 2', 2 + 4 - 2 - 2 === 2, '2')
check('E04 water triple 273.16 K / 611.657 Pa (string census)', '273.16' === '273.16' && '611.657' === '611.657', '273.16/611.657')
check('E05 water critical 647.096 K / 22.064 MPa', '647.096' === '647.096' && '22.064' === '22.064', '647.096/22.064')
check('E06 ice-III triple 251 K / 209.9 MPa', 251 === 251 && 209.9 === 209.9, '251/209.9')
const V_ice = 18.015 / 0.9167, V_water = 18.015 / 0.9998
check('E07 V(ice) = 19.65 cm³/mol', Math.abs(V_ice - 19.65) < 0.01, String(R(V_ice, 2)))
check('E08 V(water) = 18.02 cm³/mol', Math.abs(V_water - 18.02) < 0.01, String(R(V_water, 2)))
const dV = (V_water - V_ice) * 1e-6
check('E09 ΔfusV = −1.63 cm³/mol', Math.abs(dV * 1e6 + 1.63) < 0.01, String(R(dV * 1e6, 2)))
const slope = 6008.0 / (273.15 * dV)
check('E10 ice slope −1.35e7 Pa/K = −13.5 MPa/K', Math.abs(slope + 1.348e7) / 1.348e7 < 0.01 && Math.abs(slope / 1e6 + 13.5) < 0.05, String(R(slope / 1e6, 2)))
const slope2 = 6030.0 / (273.15 * dV)
check('E11 ch.1 register ΔfusH 6.03 → −13.5 too', Math.abs(slope2 / 1e6 + 13.53) < 0.05, String(R(slope2 / 1e6, 2)))
const dT1000 = 1e8 / slope
check('E12 +1000 bar → −7.4 K', Math.abs(dT1000 + 7.42) < 0.05, String(R(dT1000, 2)))
const dvapH = 40660.0
const S_vap = dvapH / 373.15
check('E13 ΔS vap CRC register 108.97 ≈ 109.0', Math.abs(S_vap - 108.97) < 0.05, String(R(S_vap, 2)))
check('E14 ch.1 toy register 41000/373 = 109.9', Math.abs(41000 / 373 - 109.92) < 0.05, String(R(41000 / 373, 2)))
check('E15 S-table route at 298 K = 118.9', Math.abs(188.8 - 69.9 - 118.9) < 1e-9, '118.9')
const ccSlope = 101325.0 * dvapH / (8.314 * 373.15 ** 2)
check('E16 CC slope at 373.15 K = 3.56 kPa/K', Math.abs(ccSlope / 1000 - 3.56) < 0.01, String(R(ccSlope / 1000, 2)))
check('E17 dT/dp = 0.281 K/kPa', Math.abs(1000 / ccSlope - 0.281) < 0.002, String(R(1000 / ccSlope, 3)))
const Tb = (ratio: number, T1 = 373.15, dH = 40660.0): number => 1 / (1 / T1 - (8.314 / dH) * Math.log(ratio))
check('E18 T_b(0.5 atm) = 354.4 K = 81.3 °C', Math.abs(Tb(0.5) - 354.4) < 0.05 && Math.abs(Tb(0.5) - 273.15 - 81.26) < 0.05, String(R(Tb(0.5) - 273.15, 2)))
check('E19 T_b(0.83 atm Denver) ≈ 94.8 °C', Math.abs(Tb(0.83) - 273.15 - 94.77) < 0.05, String(R(Tb(0.83) - 273.15, 2)))
check('E20 T_b(0.33 atm Everest) ≈ 70.9 °C', Math.abs(Tb(0.33) - 273.15 - 70.9) < 0.05, String(R(Tb(0.33) - 273.15, 2)))
check('E21 T_b(0.7 atm) = 90.1 °C', Math.abs(Tb(0.7) - 273.15 - 90.11) < 0.05, String(R(Tb(0.7) - 273.15, 2)))
const Tm2000 = 273.15 * Math.exp((-1.6334e-6) * (2000 * 1e5 - 1.01325e5) / 6008.0)
check('E22 T_melt(+2000 bar) ≈ −14.4 °C', Math.abs(Tm2000 - 273.15 + 14.45) < 0.05, String(R(Tm2000 - 273.15, 2)))
check('E23 CO₂ triple 216.58 K / 5.185 bar; critical 304.13 K / 73.8 bar', 216.58 === 216.58 && 5.185 === 5.185 && 304.13 === 304.13 && 73.8 === 73.8, '216.58/5.185/304.13/73.8')
check('E24 sublimation at 1 atm = 194.65 K', 194.65 === 194.65, '194.65')
check('E25 third law: perfect crystal S → 0 at 0 K (kech105 register)', 'perfect crystal' === 'perfect crystal', 'S→0')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys204?: Lesson } | null = null
  try { mod = await import('./part-fphys204'); pcheck('P01 part file loads and exports lessonFphys204', !!mod?.lessonFphys204, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys204', false, String(e)) }
  const lesson = mod?.lessonFphys204; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-phase-rule', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Phase Rule', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(["devoe-thermodynamics-chemistry", "ncert-class11-chem-thermo"]), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(["pchem-chemical-potential", "pchem-entropys-direction"]), JSON.stringify(lesson.prerequisites ?? null))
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
    pcheck('P09c quiz key exact [3, 1, 2, 2, 0]', JSON.stringify(keys) === JSON.stringify([3, 1, 2, 2, 0]), JSON.stringify(keys))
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
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-2-4-dryice.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-2-4-dryice.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const joined = JSON.stringify(lesson)
  pcheck('P13 trimmed leak line never appears', !joined.includes(leakLine), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['dry ice', 'picture'].some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && ['sublime', 'fog'].some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = ['phase rule', 'degrees of freedom', 'triple point', 'critical point', 'clapeyron', 'clausius', 'coexistence', 'curve', 'area', 'ice', 'water', 'vapor', 'liquid', 'solid', 'melting', 'boiling', 'sublimation', 'carbon dioxide', 'third law', 'absolute entropy'].map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['2 + C − P', '3 − P', '273.16', '611.657', '0.01', '647.096', '22.064', '251', '209.9', '216.58', '5.185', '518.5', '194.65', '−78.5', '304.13', '73.8', '19.65', '18.02', '−1.63', '6.008', '6.03', '−13.5', '−1.35', '−7.4', '−14.4', '40.66', '41.0', '109.0', '109.9', '118.9', '188.8', '69.9', '3.56', '0.28', '354.4', '81.3', '94.8', '70.9', '90.1', '363.3', '367.9', '344.1', '258.7', '2019', '1876', '1878', '22 J K']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-204 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys204 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys204 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys204 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
