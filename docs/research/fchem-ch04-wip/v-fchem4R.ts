/* v-fchem4R — seat harness for lesson 4.R 'Unit 4 Completion Review'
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
check('E01 triad mean Li/Na/K = 23', (7 + 39) / 2 === 23)
check('E02 eka-Al 68 -> Ga 70; eka-Si 72 -> Ge 72.6', Math.abs(70 - 68) === 2 && Math.abs(72.6 - 72) < 0.7)
check('E03 period census sum 118', [2, 8, 8, 18, 18, 32, 32].reduce((a, b) => a + b, 0) === 118)
check('E04 period-3 radii span 186 -> 99', 186 - 99 === 87)
check('E05 group-1 radii climb 152 -> 262', 262 - 152 === 110)
check('E06 valency ladder 1/2/3/4/3/2/1/0', JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8].map((o) => o <= 4 ? o : 8 - o)) === JSON.stringify([1, 2, 3, 4, 3, 2, 1, 0]))
check('E07 IE fold witness Al 577 < Mg 737; group-13 rises Ga 579 > Al 577, Tl 589 > In 558', 577 < 737 && 579 > 577 && 589 > 558)
check('E08 lanthanoid/actinoid panels 15 + 15', 71 - 57 + 1 === 15 && 103 - 89 + 1 === 15)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFchem4R?: Lesson } | null = null
  try { mod = await import('./part-fchem4R'); pcheck('P01 part file loads and exports lessonFchem4R', !!mod?.lessonFchem4R, '') } catch (e) { pcheck('P01 part file loads and exports lessonFchem4R', false, String(e)) }
  const lesson = mod?.lessonFchem4R; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'fchem-unit-4-review', lesson.id)
  pcheck('P03 number exact', lesson.number === '4.R', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Unit 4 Completion Review', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-u3', 'libretexts-4-8-mendeleev']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fchem-periodic-map-history', 'fchem-groups-periods', 'fchem-first-trends', 'fchem-family-census']), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 4500', wc >= 4500, String(wc))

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

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [2, 0, 3, 1, 2]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 2]), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body SVG figures >= 2', figs.length >= 2, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  const leakWords = ['Variation of IE Across the Periods and Down the Group', 'Population Issues - Gender and Special Groups', 'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation', 'Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron', 'Atomic Structure and Periodicity', 'Properties of Cathode Rays', 'Factors Affecting the Magnitude of Screening Effect', 'Explanation of Heisenberg’s Uncertainty Principle', 'The Nature of the Nucleu', 'What Does the Negative Electron Energy (En) Mean?', 'Stability of Completely Filled and Half-filled Sub-shells', 'Discovery of Electron\u2014Cathode Rays']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no ch.3/ch.4 Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  if (rasterFiles.length > 0) console.log('RASTERS ' + rasterFiles.join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fchem4R ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem4R PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
})()
