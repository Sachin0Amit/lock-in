import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys702.ts — CHEMISTRY RUN 23 seat harness: ENGINE + PINS for part-fphys702.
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
  const NA = 6.02214e23
  // packing efficiencies (volume fractions)
  const peSC = 1 * (4 / 3) * Math.PI * Math.pow(0.5, 3)
  const peBCC = 2 * (4 / 3) * Math.PI * Math.pow(Math.sqrt(3) / 4, 3)
  const peFCC = 4 * (4 / 3) * Math.PI * Math.pow(1 / (2 * Math.sqrt(2)), 3)
  closeN('E1 PE(sc) = pi/6', peSC, Math.PI / 6, 1e-9)
  closeN('E2 PE(sc) % = 52.36', peSC * 100, 52.36, 5e-4)
  closeN('E3 PE(bcc) % = 68.02', peBCC * 100, 68.02, 5e-4)
  closeN('E4 PE(fcc) % = 74.05', peFCC * 100, 74.05, 5e-4)
  closeN('E5 void(fcc) % = 26.0', (1 - peFCC) * 100, 25.95, 2e-3)
  closeN('E6 void(sc) % = 47.6', (1 - peSC) * 100, 47.64, 2e-3)
  closeN('E7 r(bcc)/a = 0.4330', Math.sqrt(3) / 4, 0.4330, 1e-3)
  closeN('E8 r(fcc)/a = 0.3536', 1 / (2 * Math.sqrt(2)), 0.35355, 1e-3)
  // alpha-Po: a = 336 pm, z = 1, M = 208.998 -> 9.16
  closeN('E9 d(alpha-Po) = 9.16', 1 * 208.998 / NA / Math.pow(336e-10, 3), 9.16, 1e-2)
  closeN('E10 r(Po) = 168 pm', 336 / 2, 168, 1e-12)
  // Ca fcc: a = 558.8 pm, z = 4, M = 40.078 -> 1.53, r = 197.6
  closeN('E11 d(Ca) = 1.53', 4 * 40.078 / NA / Math.pow(558.8e-10, 3), 1.53, 1e-2)
  closeN('E12 r(Ca) = 197.6 pm', 558.8 / (2 * Math.sqrt(2)), 197.6, 1e-3)
  // Ag fcc CYL: a = 409 pm -> r = 144.6, d = 10.5
  closeN('E13 r(Ag) = 144.6 pm', 409 / (2 * Math.sqrt(2)), 144.6, 2e-3)
  closeN('E14 d(Ag) = 10.5', 4 * 107.868 / NA / Math.pow(409e-10, 3), 10.5, 2e-2)
  // Ni sc hypothesis: a = 352.4 pm, z = 1 -> 2.23 vs actual 8.90
  closeN('E15 d(Ni if sc) = 2.23', 58.693 / NA / Math.pow(3.524e-8, 3), 2.23, 1e-2)
  pcheck('E16 Ni not simple cubic', 58.693 / NA / Math.pow(3.524e-8, 3) < 3.0)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys702.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysB'] as Lesson | undefined
  pcheck('P02 exports lessonFphysB', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-cubic-arithmetic', lesson.id)
  pcheck('P04 number exact', lesson.number === '7.2', lesson.number)
  pcheck('P05 title exact', lesson.title === 'The Cubic Arithmetic', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-unit-cell-grammar', 'pchem-catalysis-registers']), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-chemistry-2e', 'school-solid-state-register']), JSON.stringify(lesson.sources))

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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-7-2-oranges.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([0, 0, 1, 0, 2]), JSON.stringify(keys))
  pcheck('P18 every explain >= 40 chars', items.every((it: any) => (it.explain ?? '').length >= 40), '')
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
  pcheck('P31 witness 52.4 present', strings.some(s => s.includes('52.4')))
  pcheck('P31 witness 68.0 present', strings.some(s => s.includes('68.0')))
  pcheck('P31 witness 74.0 present', strings.some(s => s.includes('74.0')))
  pcheck('P31 witness 0.4330 present', strings.some(s => s.includes('0.4330')))
  pcheck('P31 witness 0.3536 present', strings.some(s => s.includes('0.3536')))
  pcheck('P31 witness 9.16 present', strings.some(s => s.includes('9.16')))
  pcheck('P31 witness 168 present', strings.some(s => s.includes('168')))
  pcheck('P31 witness 1.53 present', strings.some(s => s.includes('1.53')))
  pcheck('P31 witness 197.6 present', strings.some(s => s.includes('197.6')))
  pcheck('P31 witness 10.5 present', strings.some(s => s.includes('10.5')))
  pcheck('P31 witness 2.23 present', strings.some(s => s.includes('2.23')))
  pcheck('P31 witness 8.90 present', strings.some(s => s.includes('8.90')))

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
console.log('v-fphys702 ALL GREEN')
