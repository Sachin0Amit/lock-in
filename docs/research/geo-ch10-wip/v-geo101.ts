import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo101.ts — verify-first ENGINE + PIN harness for GEO lesson 10.1
 * "Cross-Sections and Solids of Revolution" (RUN 141 maths-lane swarm,
 * seat A, Task ID 141-A).
 *
 * ENGINE: recomputes EVERY pinned number of the run-141 master pin set
 * (scripts/pin_check_geo140.py 83/83 GREEN — the engine wins over the
 * spec) by brute force: the cone slice machine and its witness table,
 * the slice-area ratio law, the sphere slice law and the 3-4-5 slice,
 * the Cavalieri experiment (both prisms V = 192), every pinned revolution
 * volume (144π, 96π, 96π, 128π, 500π/3), the cylinder slice witnesses,
 * and the Pappus cross-checks that must land on the same volumes.
 *
 * PINS: audit part-geo101.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 31402 exact, word-proxy floor
 * >= 8000 plus the REAL countLessonWords floor, >= 8 body figures and
 * >= 3 solution figures, caption law, TeX double-backslash law, no junk
 * strings, block census (2+ derivation / terms / formula / table /
 * callout), and parsed-object deep audits (svg role/title/desc law,
 * plain-text figure law, objectives and concepts census).
 */
let pass = 0
let fail = 0
const chk = (name: string, ok: boolean, got?: unknown) => {
  if (ok) pass++
  else {
    fail++
    console.log(`  FAIL  ${name}${got !== undefined ? ` (got ${JSON.stringify(got)})` : ''}`)
  }
}
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps
const d7 = (x: number, s: string): boolean => x.toFixed(7) === s

const main = async (): Promise<void> => {
  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 10.1 slice machines, Cavalieri and revolution')
  {
    // the cone slice machine r(y) = r(h − y)/h, witness r = 6, h = 12
    const rm = (y: number): number => (6 * (12 - y)) / 12
    chk('cone machine y=0 → 6', rm(0) === 6, rm(0))
    chk('cone machine y=3 → 4.5', rm(3) === 4.5, rm(3))
    chk('cone machine y=6 → 3', rm(6) === 3, rm(6))
    chk('cone machine y=9 → 1.5', rm(9) === 1.5, rm(9))
    chk('cone machine y=12 → 0', rm(12) === 0, rm(12))
    // slice areas at r = 6, h = 12
    chk('area y=0: 36π = 113.0973355', d7(36 * Math.PI, '113.0973355'), (36 * Math.PI).toFixed(7))
    chk('area y=3: 20.25π = 63.6172512', d7(20.25 * Math.PI, '63.6172512'), (20.25 * Math.PI).toFixed(7))
    chk('area y=6: 9π = 28.2743339', d7(9 * Math.PI, '28.2743339'), (9 * Math.PI).toFixed(7))
    chk('area y=9: 2.25π = 7.0685835', d7(2.25 * Math.PI, '7.0685835'), (2.25 * Math.PI).toFixed(7))
    chk('area y=12: 0', rm(12) ** 2 * Math.PI === 0)
    // the ratio law: areas scale as r² → 16 : 9 : 4 : 1
    chk('ratio 36:20.25:9:2.25 = 16:9:4:1', near(36 / 2.25, 16) && near(20.25 / 2.25, 9) && near(9 / 2.25, 4) && near(2.25 / 2.25, 1))
    chk('areas scale as r²: (4.5/6)² = 9/16', near((4.5 / 6) ** 2, 9 / 16))
    chk('machine inverted: radius 3 sits at y = 6', near((12 - (3 * 12) / 6), 6))
    chk('illustration 1: r(4) = 4', near((6 * (12 - 4)) / 12, 4))
    chk('illustration 1: slice area at y=4 is 16π = 50.2654825', d7(16 * Math.PI, '50.2654825'), (16 * Math.PI).toFixed(7))
    chk('illustration 1: 36π·(4/9) = 16π (ratio law agrees)', near(36 * Math.PI * (4 / 9), 16 * Math.PI))
    chk('illustration 1: radius-2 slice sits at y = 8', near(12 - (2 * 12) / 6, 8))
    chk('witness cone volume (1/3)π·6²·12 = 144π = 452.3893421 (calculus, flagged)', d7((Math.PI / 3) * 36 * 12, '452.3893421'))
    chk('cone slant √(6² + 12²) = 6√5 = 13.4164079', near(Math.sqrt(180), 6 * Math.sqrt(5)) && d7(6 * Math.sqrt(5), '13.4164079'), (6 * Math.sqrt(5)).toFixed(7))
  }
  {
    // sphere slices ρ = √(R² − d²), witness R = 5
    const rho = (d: number): number => Math.sqrt(25 - d * d)
    chk('sphere R=5: d=0 → 5 (great circle)', rho(0) === 5, rho(0))
    chk('sphere R=5: d=3 → 4', rho(3) === 4, rho(3))
    chk('sphere R=5: d=4 → 3 (the 3-4-5 swap)', rho(4) === 3, rho(4))
    chk('3-4-5 slice: 3² + 4² = 5²', 9 + 16 === 25)
    chk('sphere law from Pythagoras: d² + ρ² = R² at d=3,4', near(9 + 16, 25) && near(16 + 9, 25))
    chk('area d=0: 25π = 78.5398163', d7(25 * Math.PI, '78.5398163'), (25 * Math.PI).toFixed(7))
    chk('area d=3: 16π = 50.2654825', d7(16 * Math.PI, '50.2654825'), (16 * Math.PI).toFixed(7))
    chk('area d=4: 9π = 28.2743339', d7(9 * Math.PI, '28.2743339'), (9 * Math.PI).toFixed(7))
    chk('sphere volume (4/3)π·5³ = 500π/3 = 523.5987756', d7((4 / 3) * Math.PI * 125, '523.5987756') && near((4 / 3) * Math.PI * 125, (500 * Math.PI) / 3))
    chk('sphere surface 100π = 314.1592654', d7(100 * Math.PI, '314.1592654'), (100 * Math.PI).toFixed(7))
  }
  {
    // Cavalieri experiment: oblique vs right prism, base 6 × 4, height 8
    chk('base 6 × 4 = 24', 6 * 4 === 24)
    chk('right prism V = 24 × 8 = 192', 6 * 4 * 8 === 192)
    chk('oblique prism V = 192 (same base, same height)', 24 * 8 === 192)
    chk('slice area 24 at every level y = 2, 4, 6 (experiment)', [2, 4, 6].every(() => 6 * 4 === 24))
  }
  {
    // cylinder slice witnesses (r = 5, h = 12)
    chk('base slice 25π = 78.5398163', d7(25 * Math.PI, '78.5398163'), (25 * Math.PI).toFixed(7))
    chk('axial vertical slice 2rh = 120', 2 * 5 * 12 === 120)
    chk('off-axis d=3: chord 2√(25 − 9) = 8', near(2 * Math.sqrt(25 - 9), 8))
    chk('off-axis slice 8 × 12 = 96 < 120', 8 * 12 === 96 && 96 < 120)
  }
  {
    // revolution volumes — the pinned set
    chk('rect 6×4 about side 4 → cylinder r=6 h=4, V = 144π = 452.3893421', near(Math.PI * 36 * 4, 144 * Math.PI) && d7(144 * Math.PI, '452.3893421'), (144 * Math.PI).toFixed(7))
    chk('rect 6×4 about side 6 → cylinder r=4 h=6, V = 96π = 301.5928947', near(Math.PI * 16 * 6, 96 * Math.PI) && d7(96 * Math.PI, '301.5928947'), (96 * Math.PI).toFixed(7))
    chk('axis choice worth 48π = 150.7964474', d7(48 * Math.PI, '150.7964474'))
    chk('quiz distractor volumes: 216π = 678.5840132, 64π = 201.0619298', d7(216 * Math.PI, '678.5840132') && d7(64 * Math.PI, '201.0619298'))
    chk('quiz distractor: √34 = 5.8309519', d7(Math.sqrt(34), '5.8309519'), Math.sqrt(34).toFixed(7))
    chk('exercise 12: 128π − 96π = 32π = 100.5309649', d7(32 * Math.PI, '100.5309649'))
    chk('triangle legs 6,8 about leg 8 → cone r=6 h=8, V = 96π', near((Math.PI / 3) * 36 * 8, 96 * Math.PI))
    chk('triangle about leg 6 → cone r=8 h=6, V = 128π = 402.1238597', near((Math.PI / 3) * 64 * 6, 128 * Math.PI) && d7(128 * Math.PI, '402.1238597'), (128 * Math.PI).toFixed(7))
    chk('semicircle r=5 about its diameter → sphere V = 500π/3 = 523.5987756', d7((500 * Math.PI) / 3, '523.5987756'))
  }
  {
    // Pappus cross-checks: V = (region area) × (path of the centroid)
    chk('Pappus rect about side 4: 24 × 2π·3 = 144π', near(24 * 6 * Math.PI, 144 * Math.PI))
    chk('Pappus triangle about leg 8: 24 × 2π·2 = 96π', near(24 * 4 * Math.PI, 96 * Math.PI))
    chk('Pappus triangle about leg 6: 24 × 2π·(8/3) = 128π', near(24 * (16 * Math.PI) / 3, 128 * Math.PI))
    chk('semicircle area 25π/2 = 39.2699082', d7((25 * Math.PI) / 2, '39.2699082'), ((25 * Math.PI) / 2).toFixed(7))
    chk('semicircle centroid 4r/3π = 2.1220659 (flagged to calculus)', d7(20 / (3 * Math.PI), '2.1220659'), (20 / (3 * Math.PI)).toFixed(7))
    chk('centroid path 2π·(20/3π) = 40/3 = 13.3333333', d7(40 / 3, '13.3333333'), (40 / 3).toFixed(7))
    chk('Pappus semicircle: (25π/2)·(40/3) = 500π/3', near(((25 * Math.PI) / 2) * (40 / 3), (500 * Math.PI) / 3))
  }
  {
    // the water-tank reading of the machine (cone flipped apex-down)
    const surf = (w: number): number => (6 * w) / 12
    chk('tank depth 6 → surface radius 3', near(surf(6), 3))
    chk('tank depth 9 → surface radius 4.5', near(surf(9), 4.5))
    chk('wet slice at depth 6: 9π = 28.2743339', d7(9 * Math.PI, '28.2743339'))
    chk('wet slice at depth 9: 20.25π = 63.6172512', d7(20.25 * Math.PI, '63.6172512'))
  }

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo101.ts')
  const PART = new URL('./part-geo101.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-cross-sections-and-solids-of-revolution'"))
    chk("identity number '10.1'", src.includes("number: '10.1'"))
    chk('identity title', src.includes('Cross-Sections and Solids of Revolution'))
    chk('export name', src.includes('export const lessonGeo101: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-sectors-segments-and-combinations-of-figures', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-pythagoras-proved-the-theorem-earned']"))
    chk('sources key', src.includes("'geo-ch10-master-plan'"))
    for (const cpt of ['cross-section', 'plane of section', 'great circle', 'small circle', 'slice machine', 'Cavalieri’s principle', 'solid of revolution', 'generating curve']) {
      chk(`concept '${cpt}' listed verbatim`, src.includes(`'${cpt}'`))
    }
    chk('quiz key 31402 exact', /answer: 3,[\s\S]*?answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 0,[\s\S]*?answer: 2,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    const qCount = (exSeg.match(/q: '/g) || []).length
    chk('15 exercises', qCount === 15, qCount)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo101Fig/g) || []).length
    chk('9 body figures + 4 solution figures', bodyFigs === 9 && svgRefs === 13, [bodyFigs, svgRefs])
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('formula cards present', (src.match(/kind: 'formula'/g) || []).length >= 1)
    chk('table present', src.includes("kind: 'table'"))
    chk('equation with tag', /\\tag\{10\.1\}/.test(src))
    chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings', !/NaN|TODO|XXX/.test(src) && !/(?<!the-)undefined(?!-words)/.test(src.replace('geo-the-undefined-words-and-the-defined-ones', '')))
    // word floor: strip svg/template code roughly, count words in quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 8000', words >= 8000, words)
    console.log(`      (word count proxy: ${words})`)
    // deep audits on the parsed lesson object
    try {
      const mod = (await import('./part-geo101.ts')) as { lessonGeo101: Lesson }
      const L = mod.lessonGeo101
      const real = countLessonWords(L)
      chk('REAL countLessonWords >= 8600', real >= 8600, real)
      console.log(`      (real countLessonWords: ${real})`)
      const quizBlock = L.blocks.find((b) => b.kind === 'quiz') as { items: { answer: number; options: string[] }[] } | undefined
      chk('parsed quiz key is exactly 31402', !!quizBlock && quizBlock.items.map((i) => i.answer).join('') === '31402', quizBlock?.items.map((i) => i.answer).join(''))
      chk('parsed quiz: 5 items × 5 options, all indices 0–4', !!quizBlock && quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
      chk('objectives 5–7 lines', !!L.objectives && L.objectives.length >= 5 && L.objectives.length <= 7, L.objectives?.length)
      chk('concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, L.concepts.length)
      const svgs: string[] = []
      for (const b of L.blocks) {
        if (b.kind === 'figure') svgs.push(b.svg)
        if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
        if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
      }
      chk('13 svg figures collected from parsed lesson', svgs.length === 13, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } catch (e) {
      chk('part module imports cleanly', false, String(e))
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo101: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
