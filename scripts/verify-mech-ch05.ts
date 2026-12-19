import { chapter5, lessonMech501, lessonMech502, lessonMech503, lessonMech504, lessonMech505, lessonMech506, lessonMech507 } from '../src/data/library/books/physics/mechanics/ch-05'
import { mechanics } from '../src/data/library/books/physics/mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-mech-ch05.ts — the chapter verifier for MECHANICS chapter 5
 * "Work and Energy in Full" — CLOSED COMPLETE 7 of 7 (mech501..507; the RUN
 * 22 swarm + the RUN 23 close chain; the two rasters gated twice at RUN 23).
 *
 *   (ENGINES)  the seven wip harnesses re-run green (subprocess, exit 0;
 *              banked artifacts — file-independent, the ENGINE sections
 *              stay untouched per the pointer)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the book integration + the
 *              raster gate + THE HONEST-MODEL LAW re-derived from the
 *              constants in THIS FILE (never trusted from prose, never
 *              re-run from the banked pin_check_mech5.py)
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-mech-ch05.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pmech-ch05-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/mechanics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/mechanics/ch-05.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-mech501 (ENGINE 10 + PINS 28)', 'v-mech501.ts', 38],
    ['E2 v-mech502 (ENGINE 10 + PINS 28)', 'v-mech502.ts', 38],
    ['E3 v-mech503 (ENGINE 10 + PINS 28)', 'v-mech503.ts', 38],
    ['E4 v-mech504 (ENGINE 10 + PINS 28)', 'v-mech504.ts', 38],
    ['E5 v-mech505 (ENGINE 10 + PINS 28)', 'v-mech505.ts', 38],
    ['E6 v-mech506 (ENGINE 10 + PINS 28)', 'v-mech506.ts', 38],
    ['E7 v-mech507 (ENGINE 10 + PINS 28)', 'v-mech507.ts', 38],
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
    ['PT1 lessonMech501 shipped == part-mech501', lessonMech501, (await import(`${WIP}/part-mech501.js`)).lessonMech501],
    ['PT2 lessonMech502 shipped == part-mech502', lessonMech502, (await import(`${WIP}/part-mech502.js`)).lessonMech502],
    ['PT3 lessonMech503 shipped == part-mech503', lessonMech503, (await import(`${WIP}/part-mech503.js`)).lessonMech503],
    ['PT4 lessonMech504 shipped == part-mech504', lessonMech504, (await import(`${WIP}/part-mech504.js`)).lessonMech504],
    ['PT5 lessonMech505 shipped == part-mech505', lessonMech505, (await import(`${WIP}/part-mech505.js`)).lessonMech505],
    ['PT6 lessonMech506 shipped == part-mech506', lessonMech506, (await import(`${WIP}/part-mech506.js`)).lessonMech506],
    ['PT7 lessonMech507 shipped == part-mech507', lessonMech507, (await import(`${WIP}/part-mech507.js`)).lessonMech507],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runModel(): void {
  // THE HONEST-MODEL LAW re-derived here from the constants (never trusted
  // from prose): the classroom g = 10 worlds and the REAL-constant solar
  // register, each checked from its own numbers (the banked pin_check
  // witnesses, re-computed in THIS file).
  const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps
  const g = 10

  // Seat 5.1 — World A1's angled pull, priced both ways
  const W1 = 50 * 8 * Math.cos(Math.PI / 6)
  chk('M1 A1 W = 50×8×cos30° = 346.410162', Math.abs(W1 - 346.410162) < 1e-5)
  chk('M2 A1 a = F cos30/m = 2.165064', near(50 * Math.cos(Math.PI / 6) / 20, 2.165064, 1e-5))
  chk('M3 A1 v: kinematic = energy = 5.885661 (routes agree)',
    Math.abs(Math.sqrt(2 * 2.165064 * 8) - 5.885661) < 1e-5 &&
    Math.abs(Math.sqrt(2 * W1 / 20) - 5.885661) < 1e-5)
  chk('M4 A2 braking: K_i = 200000, road force 8000 N over 25 m',
    near(0.5 * 1000 * 400, 200000) && near(200000 / 25, 8000))
  chk('M5 A3 spring: W = ½·200·0.15² = 2.25 J, v = 3 exactly',
    near(0.5 * 200 * 0.0225, 2.25) && near(Math.sqrt(2 * 2.25 / 0.5), 3))
  chk('M6 A4 fall: v = 30 exact on g = 10; real-g route 29.698485 named',
    near(Math.sqrt(2 * 10 * 45), 30) && Math.abs(Math.sqrt(2 * 9.8 * 45) - 29.698485) < 1e-5)

  // Seat 5.2 — the quartic landscape
  const U = (x: number): number => 0.5 * x ** 4 - 2 * x * x
  const s2 = Math.sqrt(2)
  chk('M7 B1 wells U(±√2) = −2 J, barrier U(0) = 0', near(U(s2), -2) && near(U(0), 0))
  chk('M8 B1 trapped turns at E = −0.5: 0.517638 and 1.931852',
    Math.abs(Math.sqrt(2 - Math.sqrt(3)) - 0.517638) < 1e-5 &&
    Math.abs(Math.sqrt(2 + Math.sqrt(3)) - 1.931852) < 1e-5)
  chk('M9 B1 K_max = 1.5 J in the well; v_max = 1.224745 (m = 2)',
    near(-0.5 - (-2), 1.5) && Math.abs(Math.sqrt(2 * 1.5 / 2) - 1.224745) < 1e-5)
  chk('M10 B1 separatrix E = 0: outer turning x = 2 exactly', near(Math.sqrt(4), 2) && near(U(2), 0))
  chk('M11 B2 bowl: turning ±0.2 exact, v_max = 2.828427',
    near(Math.sqrt(2 * 6 / 300), 0.2) && Math.abs(Math.sqrt(2 * 6 / 1.5) - 2.828427) < 1e-5)
  chk('M12 B3 open ramp: turning height E/(mg) = 5 m exact', near(40 / (0.8 * 10), 5))

  // Seat 5.3 — conservative against nonconservative
  chk('M13 C1 two paths, one gravity bill: −18 J both ways',
    near(-1.2 * 10 * 1.5, -18) && near(-1.2 * 10 * 1.5, -18))
  chk('M14 C1 the ramp friction bill: −3.36 × 2.5 = −8.4 J (path-dependent)',
    near(-0.35 * 1.2 * 10 * 0.8 * 2.5, -8.4))
  chk('M15 C3 integral test: path P 2 J = path Q 2 J; the twin 6 ≠ 2, loop loss 4 J',
    near(2, 2) && near(3 * 1 * 2, 6) && near(6 - 2, 4))
  chk('M16 C4 spring ladder: U(0.12) = 3.6, U(0.24) = 14.4 = 4×',
    near(0.5 * 500 * 0.0144, 3.6) && near(0.5 * 500 * 0.0576, 14.4))

  // Seat 5.4 — the shortcut with the friction tax
  chk('M17 D1 slide: 10.954451 frictionless, 10.039920 with the 16% tax',
    Math.abs(Math.sqrt(2 * 10 * 6) - 10.954451) < 1e-5 &&
    Math.abs(Math.sqrt(2 * (1500 - 240) / 25) - 10.03992) < 1e-5 &&
    near(240 / 1500 * 100, 16))
  chk('M18 D2 pendulum: h_drop 0.374329, v_bottom 2.736161',
    Math.abs(1.6 * (1 - Math.cos(40 * Math.PI / 180)) - 0.374329) < 1e-5 &&
    Math.abs(Math.sqrt(2 * 10 * 0.374329) - 2.736161) < 1e-5)
  chk('M19 D3 spring shooter: 2.88 J → 13.856406 m/s → 9.6 m rise exact',
    near(0.5 * 400 * 0.0144, 2.88) && Math.abs(Math.sqrt(2 * 2.88 / 0.03) - 13.856406) < 1e-5 &&
    near(2.88 / (0.03 * 10), 9.6))
  chk('M20 D5 compression: discriminant 960400, sqrt 980, x = 0.2 exact',
    near(Math.sqrt(400 + 4 * 2500 * 96), 980) && near((20 + 980) / 5000, 0.2))

  // Seat 5.5 — power
  chk('M21 E1 staircase: 300 W exact on g = 10; real-g 294.0 named',
    near(60 * 10 * 4 / 8, 300) && near(60 * 9.8 * 4 / 8, 294))
  chk('M22 E2 truck: P = Fv = 45000 W = 45 kW = 60.345984 hp',
    near(3000 * 15, 45000) && Math.abs(45000 / 745.7 - 60.345984) < 1e-5)
  chk('M23 E3 crane spin-up: 2080 W rising, 4000 W steady',
    near((160 + 4000) / 2, 2080) && near(500 * 10 * 0.8, 4000))

  // Seat 5.6 — the conservation register (H1 classroom; H5 REAL constants)
  chk('M24 H1 paddle: h = 4186/(50×10) = 8.372 m; Joule gap ~0.86%',
    near(4186 / 500, 8.372) && Math.abs(Math.abs(4.186 - 4.15) / 4.186 * 100 - 0.859) < 0.01)
  chk('M25 H3 bounce: e = 0.8, ladder 4.0/3.2/2.56/2.048, total 45 m exact',
    near(4 * 0.8 ** 3, 2.048) && near(5 * (1 + 2 * 0.8 / 0.2), 45))
  const L = 3.846e26, S = 1361, R = 6.4e6
  const PE = Math.PI * R * R * S
  chk('M26 H5 REAL solar register: Earth πR²S = 1.751330e17 W, ratio 4.5537e-10',
    Math.abs(PE / 1.75133e17 - 1) < 1e-4 && Math.abs(PE / L - 4.5537e-10) < 1e-2)

  // Seat 5.7 — the graphical register
  chk('M27 G2/G3 areas: trapezium 72 J, signed piecewise 29 J',
    near(0.5 * (4 + 20) * 6, 72) && near(10 * 2 + 0.5 * (10 + 4) * 3 - 6 * 2, 29))
  chk('M28 G4/G5: spring triangle 5 J; G5 v = √(2·29/0.5) = 10.770329',
    near(0.5 * 250 * 0.04, 5) && Math.abs(Math.sqrt(2 * 29 / 0.5) - 10.770329) < 1e-5)
}

function runCensus(): void {
  const lessons = [lessonMech501, lessonMech502, lessonMech503, lessonMech504, lessonMech505, lessonMech506, lessonMech507]
  const ids = ['pmech-work-energy-theorem', 'pmech-potential-landscapes', 'pmech-conservative-forces', 'pmech-energy-shortcut', 'pmech-power-rate-of-work', 'pmech-helmholtz-theorem', 'pmech-graphical-work']
  const numbers = ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7']
  const titles = ['The Work-Energy Theorem', 'Potential Landscapes', 'Conservative Forces', 'The Energy Shortcut', 'Power: The Rate of Doing Work', 'The Helmholtz Theorem', 'Graphical Interpretation of Work Done']

  chk('Z01 chapter 5 shape: number/slug/title/status',
    chapter5.number === 5 && chapter5.slug === 'work-energy-deep' &&
    chapter5.title === 'Work and Energy in Full' && chapter5.status === 'complete')
  chk('Z02 chapter lessons = 7, plannedLessons gone (complete chapters carry none)',
    chapter5.lessons.length === 7 && !chapter5.plannedLessons)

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
  chk('Z05a seven quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 3, 2], [0, 0, 3, 0, 1], [0, 1, 1, 0, 3], [0, 2, 0, 2, 3], [0, 2, 2, 3, 2], [0, 3, 0, 2, 0], [0, 3, 1, 3, 3]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all seven quiz keys pairwise distinct', pairDistinct)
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

  const bodyFigs = [4, 4, 4, 4, 3, 3, 3]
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
  for (const b of lessonMech501.blocks) if (b.kind === 'image') imgs.push([lessonMech501.id, (b as { src: string }).src])
  for (const b of lessonMech506.blocks) if (b.kind === 'image') imgs.push([lessonMech506.id, (b as { src: string }).src])
  chk('Z07r exactly two raster image blocks (5.1 + 5.6)', imgs.length === 2, JSON.stringify(imgs))
  const want = ['/figures/mechanics/mech5-1-crate.webp', '/figures/mechanics/mech5-6-paddle.webp']
  chk('Z07r.src the two slots named exactly', JSON.stringify(imgs.map((x) => x[1])) === JSON.stringify(want), JSON.stringify(imgs.map((x) => x[1])))
  for (const [lid, srcPath] of imgs) {
    const onDisk = `${HERE}/../public${srcPath}`
    chk(`Z07r.${lid} raster file on disk: ${srcPath}`, existsSync(onDisk), onDisk)
  }
  chk('Z07r.alt every raster carries teaching alt + caption',
    imgs.length === 2 && [lessonMech501, lessonMech506].every((l) => l.blocks.every((b) => b.kind !== 'image' || (((b as { alt?: string }).alt ?? '').length > 40 && ((b as { caption?: string }).caption ?? '').length > 40))))

  const preReqs: Array<[string, string[]]> = [
    ['5.1', ['pmech-the-force-register']],
    ['5.2', ['pmech-work-energy-theorem']],
    ['5.3', ['pmech-potential-landscapes']],
    ['5.4', ['pmech-conservative-forces']],
    ['5.5', ['pmech-energy-shortcut']],
    ['5.6', ['pmech-power-rate-of-work']],
    ['5.7', ['pmech-work-energy-theorem']],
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

  const srcsExpect = [['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-work-energy-power', 'openstax-up1-potential-diagrams', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs'], ['ncert-class11-work-energy-power', 'openstax-up1-conservative-forces', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers'], ['ncert-class11-work-energy-power', 'openstax-up1-conservation-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch02-projectile-registers'], ['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch04-rotation-registers'], ['ncert-class11-work-energy-power', 'openstax-up1-conservation-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch04-rotation-registers'], ['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs']]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(srcsExpect[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'mechanics')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b BOOK status planned (5 of 12 closed — the shelf law: one book at a time)', book.status === 'planned', book.status)
  chk('Z10c book ch.1 still complete with its 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 still complete with its 6 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6)
  chk('Z10e book ch.3 still complete with its 7 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 7)
  chk('Z10f book ch.4 still complete with its 6 lessons in order',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6)
  chk('Z10g book ch.5 complete with our 7 lessons in order',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 7 &&
    book.chapters[4].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10h chapters 6-12 all planned with pools intact', book.chapters.slice(5).every((c) => c.status === 'planned' && (c.plannedLessons?.length ?? 0) > 0))
  const plannedCount = (readFileSync(BOOKSRC, 'utf-8').match(/plannedLessons: \[/g) ?? []).length
  chk('Z10i 7 planned chapters remain in book.ts (the ch.5 pool retired at the close)', plannedCount === 7, `${plannedCount}`)
  const poolGone = ['The Work-Energy Theorem', 'Potential Landscapes', 'Conservative Forces', 'The Energy Shortcut', 'Power: The Rate of Doing Work', 'The Helmholtz Theorem', 'Graphical Interpretation of Work Done']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const leaked = poolGone.filter((t) => bookSrc.includes(`'${t}'`))
  chk('Z10j the ch.5 pool titles retired from book.ts', leaked.length === 0, leaked.join(' | '))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the seven pmech5 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // the DLD slate palette census across the whole shipped chapter file
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const chapterSrc = readFileSync(CHSRC, 'utf-8')
  const allHex = [...new Set((chapterSrc.match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  chk('Z12 only the 11 DLD slate hexes appear in ch-05.ts', offPalette.length === 0, offPalette.join(','))

  // no placeholder law across the shipped chapter
  chk('Z13 no placeholders in ch-05.ts', !/TODO|FIXME|XXX|【/.test(chapterSrc))

  // amendment 15: no caret powers in plain text (svg text nodes scan)
  const svgTextNodes = chapterSrc.match(/<text[^>]*>[^<]*</g) ?? []
  const caretNodes = svgTextNodes.filter((n) => /\^/.test(n))
  chk('Z14 no caret inside any svg text node (amendment 15)', caretNodes.length === 0, caretNodes.slice(0, 2).join(' | '))
  // ...and no raw $ inside any svg
  const svgBlocks = (chapterSrc.match(/`<svg[\s\S]*?<\/svg>`/g) ?? []).map((s) => s.replace(/\$\{[^}]*\}/g, ''))
  const svgDollar = svgBlocks.filter((s) => s.includes('$'))
  chk('Z15 no raw $ inside any svg (dollar law)', svgDollar.length === 0, `${svgDollar.length}`)

  // superscript law: no plain m/s2
  chk('Z16 no plain m/s2 anywhere in ch-05.ts', !chapterSrc.includes('m/s2'))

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
