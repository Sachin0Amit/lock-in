import { chapter4, lessonMech401, lessonMech402, lessonMech403, lessonMech404, lessonMech405, lessonMech40R } from '../src/data/library/books/physics/mechanics/ch-04'
import { mechanics } from '../src/data/library/books/physics/mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-mech-ch04.ts — the chapter verifier for MECHANICS chapter 4
 * "Circular Motion and Non-Inertial Frames" — CLOSED COMPLETE 6 of 6
 * (mech401..40R; the RUN 20 swarm + the RUN 21 close chain; the two rasters
 * gated twice at RUN 20).
 *
 *   (ENGINES)  the six wip harnesses re-run green (subprocess, exit 0;
 *              banked artifacts — file-independent, the ENGINE sections
 *              stay untouched per the pointer)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the book integration + the
 *              raster gate + THE HONEST-MODEL LAW re-derived from the
 *              constants in THIS FILE (never trusted from prose, never
 *              re-run from the banked pin_check_mech4.py)
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-mech-ch04.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pmech-ch04-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/mechanics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/mechanics/ch-04.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-mech401 (ENGINE 10 + PINS 28)', 'v-mech401.ts', 38],
    ['E2 v-mech402 (ENGINE 10 + PINS 28)', 'v-mech402.ts', 38],
    ['E3 v-mech403 (ENGINE 10 + PINS 28)', 'v-mech403.ts', 38],
    ['E4 v-mech404 (ENGINE 10 + PINS 28)', 'v-mech404.ts', 38],
    ['E5 v-mech405 (ENGINE 10 + PINS 28)', 'v-mech405.ts', 38],
    ['E6 v-mech40R (ENGINE 10 + PINS 28)', 'v-mech40R.ts', 38],
  ]
  for (const [id, file, expect] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const eng = [...out.matchAll(/ENGINE (\d+) checks: (\d+) green \/ (\d+) red/g)]
      const pin = [...out.matchAll(/PINS (\d+) checks: (\d+) green \/ (\d+) red/g)]
      const engOk = eng.length === 1 && eng[0][3] === '0'
      const pinOk = pin.length === 1 && pin[0][3] === '0'
      const total = (Number(eng[0]?.[1] ?? 0)) + (Number(pin[0]?.[1] ?? 0))
      ok = engOk && pinOk && total >= expect
      note = eng[0] && pin[0] ? `${eng[0][2]} green + ${pin[0][2]} green` : 'summary lines missing'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonMech401 shipped == part-mech401', lessonMech401, (await import(`${WIP}/part-mech401.js`)).lessonMech401],
    ['PT2 lessonMech402 shipped == part-mech402', lessonMech402, (await import(`${WIP}/part-mech402.js`)).lessonMech402],
    ['PT3 lessonMech403 shipped == part-mech403', lessonMech403, (await import(`${WIP}/part-mech403.js`)).lessonMech403],
    ['PT4 lessonMech404 shipped == part-mech404', lessonMech404, (await import(`${WIP}/part-mech404.js`)).lessonMech404],
    ['PT5 lessonMech405 shipped == part-mech405', lessonMech405, (await import(`${WIP}/part-mech405.js`)).lessonMech405],
    ['PT6 lessonMech40R shipped == part-mech40R', lessonMech40R, (await import(`${WIP}/part-mech40R.js`)).lessonMech40R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runModel(): void {
  // THE HONEST-MODEL LAW re-derived here from the constants (never trusted
  // from prose): the classroom g = 10 worlds and the REAL-constant planetary
  // worlds, each checked from its own numbers.
  const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps

  // World A1 (classroom g irrelevant — pure kinematics): a_c three routes
  chk('M1 A1 route 1: v²/r = 16/0.8 = 20', near(4 * 4 / 0.8, 20))
  chk('M2 A1 route 2: ω²r = 25 × 0.8 = 20', near(5 * 5 * 0.8, 20))
  chk('M3 A1 route 3: 4π²r/T_p² = 20', near(4 * Math.PI * Math.PI * 0.8 / (1.256637 * 1.256637), 20, 1e-4))
  chk('M4 A1 tension T = m·a_c = 10 N', near(0.5 * 20, 10))

  // World C3's three-regime census on r = 0.9 (classroom g = 10)
  const gr = 9
  chk('M5 C3 boundaries: 2gr = 18, 4gr = 36, 5gr = 45', near(2 * gr, 18) && near(4 * gr, 36) && near(5 * gr, 45))
  const cosStop = 1 - 16 / (2 * gr)
  chk('M6 C3 v_b = 4 stops at cosφ = 1/9', near(cosStop, 1 / 9))
  const cosLeave = (2 * gr - 36) / (3 * gr)
  chk('M7 C3 v_b = 6 leaves at cosφ = −2/3 with v² = 6', near(cosLeave, -2 / 3) && near(-gr * cosLeave, 6))
  chk('M8 C3 v_b = 7 loops: v_top² = 13 ≥ 9, T_top = 4.444444 N/kg',
    near(49 - 36, 13) && near(13 / 0.9 - 10, 4.444444, 1e-4))
  chk('M9 C4 rod threshold v_b² = 4gr = 36 → 6 m/s', near(Math.sqrt(4 * gr), 6))

  // World D4 (REAL constants): ω²R and the g_eff ladder
  const wE = 2 * Math.PI / 86164
  chk('M10 D4 ω_E = 7.292124e-5 rad/s (sidereal)', Math.abs(wE - 7.292124e-5) < 1e-10)
  const w2R = wE * wE * 6.4e6
  chk('M11 D4 ω²R = 0.034031 m/s² (ω-route, 1e-5 tol per the banked harness)', Math.abs(w2R - 0.034031) < 1e-5)
  chk('M12 D4 g_eff equator = 9.765969, 60° = 9.791492 (the rounded-term ladder)', Math.abs(9.8 - 0.034031 - 9.765969) < 1e-5 && Math.abs(9.8 - 0.034031 * 0.25 - 9.791492) < 1e-5)

  // World E1/E2/E3 (REAL constants): the Coriolis register
  const aCor = 2 * wE * 10
  chk('M13 E1 a_Cor = 1.458425e-3, 1.488e-4 of g = 9.8', Math.abs(aCor - 1.458425e-3) < 1e-7 && Math.abs(aCor / 9.8 - 1.488188e-4) < 1e-7)
  chk('M14 E1 one-hour drift 9450.6 m', Math.abs(0.5 * aCor * 3600 * 3600 - 9450.59) < 0.05)
  chk('M15 E2 exact at t = 1: (−1.248441, −2.727892); law reads −6',
    Math.abs(3 * Math.cos(2) + 1.248441) < 1e-5 && Math.abs(-3 * Math.sin(2) + 2.727892) < 1e-5 && Math.abs(-6 - (-3 * Math.sin(2))) > 1)
  chk('M16 E3 Delhi Ω = 15·sin(28.6°) = 7.180380 °/h, turn 50.136637 h',
    Math.abs(15 * Math.sin(28.6 * Math.PI / 180) - 7.180380) < 1e-5 && Math.abs(360 / (15 * Math.sin(28.6 * Math.PI / 180)) - 50.136637) < 1e-4)

  // World A4 (REAL constants): the Moon ledger — the 27.3 d input is a rounded
  // month, so the ω-route tolerance carries the 2.2e-9 rounding floor and the
  // a_c/ratio routes compute FROM the pinned ω (the banked v-mech401 E09
  // conventions, engine-consistent with pin_check's 1e-5 rel)
  const wMoon = 2 * Math.PI / (27.3 * 86400)
  const wMoonPin = 2.66167e-6
  chk('M17 A4 Moon ω = 2.66167e-6 (rounded-month floor 2.2e-9), a_c = 2.72042e-3 from the pinned ω',
    Math.abs(wMoon - wMoonPin) < 2.2e-9 && Math.abs(wMoonPin * wMoonPin * 3.84e8 - 2.72042e-3) < 1e-7)
  chk('M18 A4 ratio 2.776e-4 of the real g ≈ 1/3602', Math.abs(2.72042e-3 / 9.8 - 2.776e-4) < 1e-6 && Math.abs(9.8 / 2.72042e-3 - 3602) < 3)
}

function runCensus(): void {
  const lessons = [lessonMech401, lessonMech402, lessonMech403, lessonMech404, lessonMech405, lessonMech40R]
  const ids = ['pmech-centripetal-ledger', 'pmech-tangential-radial-acceleration', 'pmech-vertical-circles', 'pmech-rotating-frames', 'pmech-coriolis-in-the-large', 'pmech-the-rotation-register']
  const numbers = ['4.1', '4.2', '4.3', '4.4', '4.5', '4.R']
  const titles = ['The Centripetal Ledger', 'Tangential and Radial Acceleration', 'Vertical Circles', 'Rotating Frames', 'Coriolis in the Large', 'The Rotation Registers']

  chk('Z01 chapter 4 shape: number/slug/title/status',
    chapter4.number === 4 && chapter4.slug === 'circular-and-noninertial' &&
    chapter4.title === 'Circular Motion and Non-Inertial Frames' && chapter4.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter4.lessons.length === 6 && !chapter4.plannedLessons)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pmech- prefix', ids.every((id) => id.startsWith('pmech-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 44000', words.reduce((a, b) => a + b, 0) >= 44000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 2, 3], [0, 0, 2, 3, 0], [0, 1, 0, 1, 2], [0, 1, 3, 3, 1], [0, 2, 1, 2, 2], [0, 2, 3, 2, 0]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)
  chk('Z05c every quiz item carries an explain >= 60 chars',
    lessons.every((l) => {
      const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
      return !!quiz && quiz.items.every((it) => ((it as { explain?: string }).explain ?? '').length >= 60)
    }))

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    chk(`Z06.${i + 1} exercises census >= 12 questions (${numbers[i]})`, count >= 12, `${count}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  const bodyFigs = [4, 4, 4, 4, 3, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })

  // the raster gate (amendments 12-14): exactly two image blocks, files on disk
  const imgs: Array<[string, string]> = []
  for (const b of lessonMech403.blocks) if (b.kind === 'image') imgs.push([lessonMech403.id, (b as { src: string }).src])
  for (const b of lessonMech404.blocks) if (b.kind === 'image') imgs.push([lessonMech404.id, (b as { src: string }).src])
  chk('Z07r exactly two raster image blocks (4.3 + 4.4)', imgs.length === 2, JSON.stringify(imgs))
  const want = ['/figures/mechanics/mech4-3-loop.webp', '/figures/mechanics/mech4-4-rotor.webp']
  chk('Z07r.src the two slots named exactly', JSON.stringify(imgs.map((x) => x[1])) === JSON.stringify(want), JSON.stringify(imgs.map((x) => x[1])))
  for (const [lid, srcPath] of imgs) {
    const onDisk = `${HERE}/../public${srcPath}`
    chk(`Z07r.${lid} raster file on disk: ${srcPath}`, existsSync(onDisk), onDisk)
  }
  chk('Z07r.alt every raster carries teaching alt + caption',
    imgs.length === 2 && [lessonMech403, lessonMech404].every((l) => l.blocks.every((b) => b.kind !== 'image' || (((b as { alt?: string }).alt ?? '').length > 40 && ((b as { caption?: string }).caption ?? '').length > 40))))

  const preReqs: Array<[string, string[]]> = [
    ['4.1', ['pmech-the-force-register']],
    ['4.2', ['pmech-centripetal-ledger']],
    ['4.3', ['pmech-tangential-radial-acceleration']],
    ['4.4', ['pmech-vertical-circles']],
    ['4.5', ['pmech-rotating-frames']],
    ['4.R', ['pmech-coriolis-in-the-large']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const mechWritten = new Set([
    ...mechanics.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
  ])
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, mechWritten.has(pid))
  }

  const srcsExpect = [['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'libretexts-uniform-circular-motion', 'mechanics-ch03-force-registers']]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(srcsExpect[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'mechanics')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b BOOK status planned (4 of 12 closed — the shelf law: one book at a time)', book.status === 'planned', book.status)
  chk('Z10c book ch.1 still complete with its 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 still complete with its 6 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6)
  chk('Z10e book ch.3 still complete with its 7 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 7)
  chk('Z10f book ch.4 complete with our 6 lessons in order',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6 &&
    book.chapters[3].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10g chapters 5-12 all planned with pools intact', book.chapters.slice(4).every((c) => c.status === 'planned' && (c.plannedLessons?.length ?? 0) > 0))
  const plannedCount = (readFileSync(BOOKSRC, 'utf-8').match(/plannedLessons: \[/g) ?? []).length
  chk('Z10h 8 planned chapters remain in book.ts (the ch.4 pool retired at the close)', plannedCount === 8, `${plannedCount}`)
  const foldGone = ['The Centripetal Ledger', 'Condition for Oscillation: The Speed Becomes Zero Before Tension', 'Condition for Leaving the Circle: Tension Becomes Zero Before Speed', 'Important Terminology Related to Circular Motion', 'The Coriolis Effect', 'Tangential and Radial Acceleration', 'Total Acceleration', 'Condition for Looping the Loop in Some Other Cases', 'Coriolis in the Large', 'Rotating Frames', 'Vertical Circles']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const leaked = foldGone.filter((t) => bookSrc.includes(`'${t}'`))
  chk('Z10i the ch.4 fold pool titles retired from book.ts', leaked.length === 0, leaked.join(' | '))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pmech4 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // the DLD slate palette census across the whole shipped chapter file
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const chapterSrc = readFileSync(CHSRC, 'utf-8')
  const allHex = [...new Set((chapterSrc.match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  chk('Z12 only the 11 DLD slate hexes appear in ch-04.ts', offPalette.length === 0, offPalette.join(','))

  // no placeholder law across the shipped chapter
  chk('Z13 no placeholders in ch-04.ts', !/TODO|FIXME|XXX|【/.test(chapterSrc))

  // amendment 15: no caret powers in plain text (svg text nodes scan)
  const svgTextNodes = chapterSrc.match(/<text[^>]*>[^<]*</g) ?? []
  const caretNodes = svgTextNodes.filter((n) => /\^/.test(n))
  chk('Z14 no caret inside any svg text node (amendment 15)', caretNodes.length === 0, caretNodes.slice(0, 2).join(' | '))
  // ...and no raw $ inside any svg
  const svgBlocks = (chapterSrc.match(/`<svg[\s\S]*?<\/svg>`/g) ?? []).map((s) => s.replace(/\$\{[^}]*\}/g, ''))
  const svgDollar = svgBlocks.filter((s) => s.includes('$'))
  chk('Z15 no raw $ inside any svg (dollar law)', svgDollar.length === 0, `${svgDollar.length}`)

  // superscript law: no plain m/s2
  chk('Z16 no plain m/s2 anywhere in ch-04.ts', !chapterSrc.includes('m/s2'))

  // the honest-model note must exist in the shipped chapter file
  chk('Z17 the honest-model law note shipped in the chapter head', chapterSrc.includes('THE HONEST-MODEL LAW'))
}

let pass = 0; let fail = 0
runEngines()
await runPassThrough()
runModel()
runCensus()
console.log(`TOTAL ${PASS + FAIL} checks: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL === 0) console.log('ALL GREEN')
else { console.log(`${FAIL} FAIL — the fails:`); for (const f of fails) console.log('  ' + f); process.exit(1) }
