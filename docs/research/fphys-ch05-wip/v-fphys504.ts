import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys504.ts — CHEMISTRY RUN 18 seat harness: ENGINE + PINS for part-fphys504.
 * ENGINE recomputes the seat's pinned numbers from the registers; PINS audits
 * the part file against the SPEC_CORE contract (identity, word floor, KaTeX/
 * caret/TeX laws, quiz key, exercise census, figures, raster slot, tones,
 * solution figures, 'Figure N —' prefixes, witnesses).
 */
let PASS = 0
let FAIL = 0
const fails: string[] = []
const pcheck = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` -- ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}
const closeN = (id: string, got: number, want: number, tol = 2e-3): void =>
  pcheck(id, Math.abs(got - want) <= tol * Math.max(1.0, Math.abs(want)), `got ${got}, want ${want}`)

/* ---------- ENGINE ---------- */
async function runEngine(): Promise<void> {
  const F = 96487.0
  closeN('E1 kappa = 129/520 = 0.248', 129.0 / 520.0, 0.248, 1e-3)
  closeN('E2 Lm(KCl) = 124', (129.0 / 520.0) / 20.0 * 1e4, 124.0, 1e-3)
  const A = Math.PI * 0.25
  closeN('E3 A = 0.785', A, 0.785, 1e-3)
  closeN('E4 G* = 63.66', 50.0 / A, 63.66, 1e-3)
  closeN('E5 kappa(NaOH) = 0.01147', (50.0 / A) / 5550.0, 0.01147, 1e-3)
  closeN('E6 Lm(NaOH) = 229.4', ((50.0 / A) / 5550.0) * 1000.0 / 0.05, 229.4, 1e-3)
  closeN('E7 L0m(CaCl2) = 271.6', 119.0 + 2 * 76.3, 271.6, 1e-9)
  closeN('E8 L0m(MgSO4) = 266.0', 106.0 + 160.0, 266.0, 1e-9)
  closeN('E9 L0m(HAc) = 390.5', 425.9 + 91.0 - 126.4, 390.5, 1e-9)
  closeN('E10 Lm(acetic) = 48.15', 1000.0 * 4.95e-5 / 0.001028, 48.15, 1e-4)
  closeN('E11 alpha = 0.1233', (1000.0 * 4.95e-5 / 0.001028) / 390.5, 0.1233, 1e-3)
  closeN('E12 Ka(acetic) = 1.78e-5', 0.001028 * 0.1233 ** 2 / (1 - 0.1233), 1.78e-5, 1e-3)
  closeN('E13 L0m(HCOOH) = 404.2', 349.6 + 54.6, 404.2, 1e-9)
  closeN('E14 alpha(methanoic) = 0.114', 46.1 / 404.2, 0.114, 1e-3)
  closeN('E15 Ka(methanoic) = 3.67e-4', 0.025 * (46.1 / 404.2) ** 2 / (1 - 46.1 / 404.2), 3.67e-4, 1e-3)
  closeN('E16 F = 96487', 6.02e23 * 1.6021e-19, 96487.0, 1e-3)
  closeN('E17 Q = 900 C', 1.5 * 600, 900.0, 1e-9)
  closeN('E18 m(Cu) = 0.2938 g', 63.0 * 900.0 / (2 * F), 0.2938, 1e-3)
  closeN('E19 electrons = 2.246e22', (3600.0 / F) * 6.02e23, 2.246e22, 1e-3)
  closeN('E20 Cr2O7 needs 578922 C', 6 * F, 578922.0, 1e-9)
  closeN('E21 50000 A = 0.518 F/s', 50000.0 / F, 0.518, 1e-3)
  closeN('E22 K+ - Na+ = 23.4', 73.5 - 50.1, 23.4, 1e-9)
  closeN('E23 Br- - Cl- = 1.8', 78.1 - 76.3, 1.8, 1e-9)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys504.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysY'] as Lesson | undefined
  pcheck('P02 exports lessonFphysY', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-kohlrausch-faraday', lesson.id)
  pcheck('P04 number exact', lesson.number === '5.4', lesson.number)
  pcheck('P05 title exact', lesson.title === 'Kohlrausch and Faraday', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-nernst-applied', 'pchem-ostwald-dilution']), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e']), JSON.stringify(lesson.sources))

  // word floor
  const words = countLessonWords(lesson)
  pcheck('P10 word floor >= 6000', words >= 6000, String(words))

  // block census
  const blocks = lesson.blocks
  const kind = (k: string) => blocks.filter(b => (b as any).kind === k) as any[]
  const figures = kind('figure')
  const images = kind('image') as Array<any>
  const quizzes = kind('quiz') as Array<any>
  const exercises = kind('exercises') as Array<any>
  const callouts = kind('callout') as Array<any>
  pcheck('P11 >= 4 body figures', figures.length >= 4, String(figures.length))
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-5-4-kohlrausch.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([1, 0, 2, 0, 1]), JSON.stringify(keys))
  pcheck('P18 every explain >= 1 sentence', items.every((it: any) => (it.explain ?? '').length >= 40), '')
  pcheck('P19 exercises 3 sets x 2', exercises.length === 1 && exercises[0].sets.length === 3 && exercises[0].sets.every((s: any) => s.questions.length === 2), '')
  const allQs = (exercises[0]?.sets ?? []).flatMap((s: any) => s.questions)
  pcheck('P20 solutions >= 3 steps each', allQs.every((q: any) => Array.isArray(q.solution) ? q.solution.length >= 3 : false), '')
  pcheck('P21 every question has a one-line answer', allQs.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0), '')
  const solFigs = allQs.reduce((n: number, q: any) => n + ((q.figures ?? []).length), 0)
  pcheck('P22 >= 2 solution figures', solFigs >= 2, String(solFigs))
  const tones = new Set(callouts.map((c: any) => c.tone))
  pcheck('P23 >= 3 distinct callout tones', tones.size >= 3, [...tones].join(','))

  // laws over ALL prose strings
  const strings: string[] = []
  const gather = (s: any): void => {
    if (typeof s === 'string') strings.push(s)
    else if (Array.isArray(s)) s.forEach(gather)
    else if (s && typeof s === 'object') Object.values(s).forEach(gather)
  }
  const formulaStrings: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'derivation') for (const st of b.steps ?? []) if (st.formula) formulaStrings.push(st.formula)
  }
  gather(lesson.blocks)
  const noInterp = (s: string) => s.replace(/\$\{{[^}]*\}}/g, '')
  const proseDollar = strings.map(noInterp).join('\n').split('$').length - 1
  pcheck('P24 $ pairs even (prose incl. KaTeX spans)', proseDollar % 2 === 0, String(proseDollar))
  const proseOnly = strings.filter(s => !formulaStrings.includes(s))
  const caretBad = proseOnly.filter(s => !s.includes("formula: '")).filter(s => /(?<!\w)\^(?!\s*\})/.test(noInterp(s).replace(/\$[^$]*\$/g, '')))
  pcheck('P25 no carets outside math (prose/captions/svg text)', caretBad.length === 0, caretBad[0]?.slice(0, 60))
  const texBad = proseOnly.map(s => noInterp(s).replace(/\$[^$]*\$/g, ' § ')).filter(s => /(?<!\\)\\(?!u[0-9a-fA-F]{4})(frac|sqrt|times|log|ln|alpha|beta|Delta|mathrm|approx|pm|text|left|right)/.test(s))
  pcheck('P26 no single-backslash TeX in strings', texBad.length === 0, texBad[0]?.match(/(?<!\\)\\[a-zA-Z]+/)?.[0])
  const captions: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'figure' || b.kind === 'image') captions.push(b.caption ?? '')
    if (b.kind === 'table' && b.caption) captions.push(b.caption)
  }
  for (const q of allQs) for (const f of q.figures ?? []) captions.push(f.caption ?? '')
  const figPref = captions.filter(s => /^Figure \d/.test(s))
  pcheck("P27 no 'Figure N —' caption prefixes", figPref.length === 0, figPref[0]?.slice(0, 40))

  // witnesses
  pcheck('P31 witness 124 present', strings.some(s => s.includes('124')))
  pcheck('P31 witness 229.4 present', strings.some(s => s.includes('229.4')))
  pcheck('P31 witness 63.66 present', strings.some(s => s.includes('63.66')))
  pcheck('P31 witness 0.785 present', strings.some(s => s.includes('0.785')))
  pcheck('P31 witness 0.01147 present', strings.some(s => s.includes('0.01147')))
  pcheck('P31 witness 271.6 present', strings.some(s => s.includes('271.6')))
  pcheck('P31 witness 266.0 present', strings.some(s => s.includes('266.0')))
  pcheck('P31 witness 390.5 present', strings.some(s => s.includes('390.5')))
  pcheck('P31 witness 48.15 present', strings.some(s => s.includes('48.15')))
  pcheck('P31 witness 0.1233 present', strings.some(s => s.includes('0.1233')))
  pcheck('P31 witness 1.78 present', strings.some(s => s.includes('1.78')))
  pcheck('P31 witness 404.2 present', strings.some(s => s.includes('404.2')))
  pcheck('P31 witness 0.114 present', strings.some(s => s.includes('0.114')))
  pcheck('P31 witness 3.67 present', strings.some(s => s.includes('3.67')))
  pcheck('P31 witness 900 present', strings.some(s => s.includes('900')))
  pcheck('P31 witness 0.2938 present', strings.some(s => s.includes('0.2938')))
  pcheck('P31 witness 3600 present', strings.some(s => s.includes('3600')))
  pcheck('P31 witness 0.0373 present', strings.some(s => s.includes('0.0373')))
  pcheck('P31 witness 2.246 present', strings.some(s => s.includes('2.246')))
  pcheck('P31 witness 578922 present', strings.some(s => s.includes('578922')))
  pcheck('P31 witness 0.518 present', strings.some(s => s.includes('0.518')))
  pcheck('P31 witness 150.0 present', strings.some(s => s.includes('150.0')))
  pcheck('P31 witness 87.46 present', strings.some(s => s.includes('87.46')))
  pcheck('P31 witness 23.4 present', strings.some(s => s.includes('23.4')))
  pcheck('P31 witness 1.8 present', strings.some(s => s.includes('1.8')))
  pcheck('P31 witness 349.6 present', strings.some(s => s.includes('349.6')))
  pcheck('P31 witness 199.1 present', strings.some(s => s.includes('199.1')))
  pcheck('P31 witness 50.1 present', strings.some(s => s.includes('50.1')))
  pcheck('P31 witness 76.3 present', strings.some(s => s.includes('76.3')))
  pcheck('P31 witness 40.9 present', strings.some(s => s.includes('40.9')))
  pcheck('P31 witness 96487 present', strings.some(s => s.includes('96487')))

  // SVG label census per figure: viewBox present + aria-label
  const svgs = figures.map(f => (f as any).svg as string).concat(allQs.flatMap((q: any) => (q.figures ?? []).map((f: any) => f.svg as string)))
  pcheck('P28 every SVG carries viewBox', svgs.every(s => s.includes('viewBox=')), '')
  pcheck('P29 every SVG carries role=img + aria-label', svgs.every(s => s.includes('role="img"') && s.includes('aria-label=')), '')
}

/* ---------- main ---------- */
await runEngine()
await runPins()
console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
console.log('v-fphys504 ALL GREEN')
