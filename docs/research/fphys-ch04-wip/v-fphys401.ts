import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'
import { execFileSync } from 'node:child_process'

export {}

/**
 * v-fphys401.ts — CHEMISTRY RUN 17 seat harness: ENGINE + PINS for part-fphys401.
 * ENGINE recomputes the seat's pinned numbers from the registers; PINS audits
 * the part file against the SPEC_CORE contract (identity, word floor, KaTeX/
 * caret/TeX laws, quiz key, exercise census, figures, raster slot, leaks,
 * tones, solution figures, 'Figure N —' prefixes, witnesses).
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
  const kw = 1.0e-14
  const k = 3.2e-4 / 0.02
  const aQuad = (-k + Math.sqrt(k * k + 4 * k)) / 2
  closeN('E1 alpha(quadratic) = 0.1187', aQuad, 0.1187, 1e-3)
  closeN('E2 [H+] = 2.375e-3', 0.02 * aQuad, 2.375e-3, 1e-3)
  closeN('E3 pH = 2.624', -Math.log10(0.02 * aQuad), 2.624, 1e-3)
  closeN('E4 alpha(approx) = 0.1265', Math.sqrt(k), 0.1265, 1e-3)
  pcheck('E5 the 5% rule fails here (gap > 5%)', Math.abs(Math.sqrt(k) - aQuad) / aQuad > 0.05)
  closeN('E6 Ostwald form replays Ka', 0.02 * aQuad ** 2 / (1 - aQuad), 3.2e-4, 1e-3)
  const a2 = Math.sqrt(1.74e-5 / 0.10)
  closeN('E7 acetic 0.10 M alpha = 0.0132', a2, 0.0132, 1e-3)
  const a2e = (-1.74e-5 + Math.sqrt(1.74e-5 ** 2 + 4 * 1.74e-5 * 0.10)) / (2 * 0.10)
  pcheck('E8 works-side error < 5%', Math.abs(a2 - a2e) / a2e < 0.05)
  closeN('E9 pKa(HF) = 3.456', -Math.log10(3.5e-4), 3.456, 1e-3)
  closeN('E10 pKa(acetic) = 4.759', -Math.log10(1.74e-5), 4.759, 1e-3)
  closeN('E11 pKa(HCN) = 9.310', -Math.log10(4.9e-10), 9.310, 1e-3)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys401.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysO'] as Lesson | undefined
  pcheck('P02 exports lessonFphysO', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-ostwald-dilution', lesson.id)
  pcheck('P04 number exact', lesson.number === '4.1', lesson.number)
  pcheck('P05 title exact', lesson.title === 'Ostwald’s Dilution Law', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-constant-arithmetic', 'pchem-quotient-teller']), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']), JSON.stringify(lesson.sources))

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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-4-1-flask.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 2, 3]), JSON.stringify(keys))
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
  pcheck('P30 leak 0 absent', !strings.some(s => s.includes('Calculation of pH of Extremely Dilute')))
  pcheck('P30 leak 1 absent', !strings.some(s => s.includes('DI- and Polybasic Acids and DI- and Polyacidic Bases')))
  pcheck('P30 leak 2 absent', !strings.some(s => s.includes('Change in pH of an Acidic Buffer')))
  pcheck('P30 leak 3 absent', !strings.some(s => s.includes('Calculation of Degree of Hydrolysis')))
  pcheck('P30 leak 4 absent', !strings.some(s => s.includes('Titration Curves Reveal the pKa of Weak Acids')))
  // witnesses
  pcheck('P31 witness 0.1187 present', strings.some(s => s.includes('0.1187')))
  pcheck('P31 witness 2.375 present', strings.some(s => s.includes('2.375')))
  pcheck('P31 witness 2.624 present', strings.some(s => s.includes('2.624')))
  pcheck('P31 witness 0.1265 present', strings.some(s => s.includes('0.1265')))
  pcheck('P31 witness 0.0132 present', strings.some(s => s.includes('0.0132')))
  pcheck('P31 witness 0.013105 present', strings.some(s => s.includes('0.013105')))
  pcheck('P31 witness 3.456 present', strings.some(s => s.includes('3.456')))
  pcheck('P31 witness 4.759 present', strings.some(s => s.includes('4.759')))
  pcheck('P31 witness 9.310 present', strings.some(s => s.includes('9.310')))
  pcheck('P31 witness 3.2 present', strings.some(s => s.includes('3.2')))
  pcheck('P31 witness 1.74 present', strings.some(s => s.includes('1.74')))
  pcheck('P31 witness 0.66 present', strings.some(s => s.includes('0.66')))
  pcheck('P31 witness 6.5 present', strings.some(s => s.includes('6.5')))
  pcheck('P31 witness 1.6 present', strings.some(s => s.includes('1.6')))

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
console.log('v-fphys401 ALL GREEN')
