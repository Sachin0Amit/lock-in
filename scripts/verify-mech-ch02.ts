import { chapter2 } from '../src/data/library/books/physics/mechanics/ch-02'
import { lessonMech201, lessonMech202, lessonMech203, lessonMech204, lessonMech205, lessonMech20R } from '../src/data/library/books/physics/mechanics/ch-02'
import { mechanics } from '../src/data/library/books/physics/mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-mech-ch02.ts — the chapter verifier for MECHANICS chapter 2
 * "Kinematics in Two Dimensions" — CLOSED COMPLETE 6 of 6 (mech201..20R;
 * the RUN 16 swarm; the trim banked at the open, the two rasters gated).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the book integration + the
 *              raster gate
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-mech-ch02.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/mech-ch02-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/mechanics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/mechanics/ch-02.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-mech201 (ENGINE 10 + PINS 28)', 'v-mech201.ts', 38],
    ['E2 v-mech202 (ENGINE 10 + PINS 28)', 'v-mech202.ts', 38],
    ['E3 v-mech203 (ENGINE 10 + PINS 28)', 'v-mech203.ts', 38],
    ['E4 v-mech204 (ENGINE 10 + PINS 28)', 'v-mech204.ts', 38],
    ['E5 v-mech205 (ENGINE 10 + PINS 28)', 'v-mech205.ts', 38],
    ['E6 v-mech20R (ENGINE 10 + PINS 28)', 'v-mech20R.ts', 38],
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
    ['PT1 lessonMech201 shipped == part-mech201', lessonMech201, (await import(`${WIP}/part-mech201.js`)).lessonMech201],
    ['PT2 lessonMech202 shipped == part-mech202', lessonMech202, (await import(`${WIP}/part-mech202.js`)).lessonMech202],
    ['PT3 lessonMech203 shipped == part-mech203', lessonMech203, (await import(`${WIP}/part-mech203.js`)).lessonMech203],
    ['PT4 lessonMech204 shipped == part-mech204', lessonMech204, (await import(`${WIP}/part-mech204.js`)).lessonMech204],
    ['PT5 lessonMech205 shipped == part-mech205', lessonMech205, (await import(`${WIP}/part-mech205.js`)).lessonMech205],
    ['PT6 lessonMech20R shipped == part-mech20R', lessonMech20R, (await import(`${WIP}/part-mech20R.js`)).lessonMech20R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonMech201, lessonMech202, lessonMech203, lessonMech204, lessonMech205, lessonMech20R]
  const ids = ['pmech-projectile-composite', 'pmech-trajectory-equation', 'pmech-relative-velocity-craft', 'pmech-river-boat-rain-man', 'pmech-minimum-velocity-target', 'pmech-the-projectile-register']
  const numbers = ['2.1', '2.2', '2.3', '2.4', '2.5', '2.R']
  const titles = ['The Projectile Composite', 'The Trajectory Equation', 'Relative Velocity Craft', 'River-Boat and Rain-Man Registers', 'Minimum Velocity and Angle to Hit a Given Point', 'The Projectile Registers']

  chk('Z01 chapter 2 shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'kinematics-two-dimensions' &&
    chapter2.title === 'Kinematics in Two Dimensions' && chapter2.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 6 && !chapter2.plannedLessons)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pmech- prefix', ids.every((id) => id.startsWith('pmech-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 36000', words.reduce((a, b) => a + b, 0) >= 36000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 1, 3], [0, 0, 2, 1, 0], [0, 0, 3, 2, 1], [0, 1, 1, 3, 0], [0, 1, 3, 3, 0], [0, 2, 1, 1, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    chk(`Z06.${i + 1} exercises census >= 12 questions (${numbers[i]})`, count >= 12, `${count}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  const bodyFigs = [4, 4, 3, 4, 4, 3]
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
  for (const b of lessonMech201.blocks) if (b.kind === 'image') imgs.push([lessonMech201.id, (b as { src: string }).src])
  for (const b of lessonMech204.blocks) if (b.kind === 'image') imgs.push([lessonMech204.id, (b as { src: string }).src])
  chk('Z07r exactly two raster image blocks (2.1 + 2.4)', imgs.length === 2, JSON.stringify(imgs))
  for (const [lid, srcPath] of imgs) {
    const onDisk = `${HERE}/../public${srcPath}`
    chk(`Z07r.${lid} raster file on disk: ${srcPath}`, existsSync(onDisk), onDisk)
  }
  chk('Z07r.alt every raster carries teaching alt + caption',
    imgs.length === 2 && [lessonMech201, lessonMech204].every((l) => l.blocks.every((b) => b.kind !== 'image' || (((b as { alt?: string }).alt ?? '').length > 40 && ((b as { caption?: string }).caption ?? '').length > 40))))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['2.1', ['pmech-deriving-the-equations']],
    ['2.2', ['pmech-projectile-composite']],
    ['2.3', ['pmech-trajectory-equation']],
    ['2.4', ['pmech-relative-velocity-craft']],
    ['2.5', ['pmech-trajectory-equation']],
    ['2.R', ['pmech-minimum-velocity-target']],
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

  const sources = [
    ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
    ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine'],
    ['ncert-class11-motion-straight-line', 'openstax-up1-relative-motion', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
    ['openstax-up1-relative-motion', 'ncert-class11-motion-in-a-plane', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
    ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
    ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'mechanics')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b BOOK status planned (2 of 12 closed — the shelf law: one book at a time)', book.status === 'planned', book.status)
  chk('Z10c book ch.1 still complete with its 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with our 6 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10e chapters 3-12 all planned with pools intact', book.chapters.slice(2).every((c) => c.status === 'planned' && (c.plannedLessons?.length ?? 0) > 0))
  const plannedCount = (readFileSync(BOOKSRC, 'utf-8').match(/plannedLessons: \[/g) ?? []).length
  chk('Z10f 10 planned chapters remain in book.ts (the trim retired ch.2\u2019s pool; the fold-out title rides ch.10\u2019s)', plannedCount === 10, `${plannedCount}`)
  const foldOut = readFileSync(BOOKSRC, 'utf-8').includes('Horizontal Range of the Escaping Liquid')
  chk('Z10g the fold-out title lives in ch.10\u2019s pool', foldOut)

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pmech ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // the DLD slate palette census across the whole shipped chapter file
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const chapterSrc = readFileSync(CHSRC, 'utf-8')
  const allHex = [...new Set((chapterSrc.match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  chk('Z12 only the 11 DLD slate hexes appear in ch-02.ts', offPalette.length === 0, offPalette.join(','))

  // no placeholder law across the shipped chapter
  chk('Z13 no placeholders in ch-02.ts', !/TODO|FIXME|XXX|【/.test(chapterSrc))

  // amendment 15: no caret powers in plain text (svg text nodes scan)
  const svgTextNodes = chapterSrc.match(/<text[^>]*>[^<]*</g) ?? []
  const caretNodes = svgTextNodes.filter((n) => /\^/.test(n))
  chk('Z14 no caret inside any svg text node (amendment 15)', caretNodes.length === 0, caretNodes.slice(0, 2).join(' | '))
  // ...and no raw $ inside any svg
  const svgBlocks = (chapterSrc.match(/`<svg[\s\S]*?<\/svg>`/g) ?? []).map((s) => s.replace(/\$\{[^}]*\}/g, ''))
  const svgDollar = svgBlocks.filter((s) => s.includes('$'))
  chk('Z15 no raw $ inside any svg (dollar law)', svgDollar.length === 0, `${svgDollar.length}`)

  // superscript law: no plain m/s2
  chk('Z16 no plain m/s2 anywhere in ch-02.ts', !chapterSrc.includes('m/s2'))
}

let pass = 0; let fail = 0
runEngines()
await runPassThrough()
runCensus()
for (const c of []) { void c; }
console.log(`TOTAL ${PASS + FAIL} checks: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL === 0) console.log('ALL GREEN')
else { console.log(`${FAIL} FAIL — the fails:`); for (const f of fails) console.log('  ' + f); process.exit(1) }
