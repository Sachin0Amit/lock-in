import { chapter10, lessonGeo101, lessonGeo102, lessonGeo103, lessonGeo104, lessonGeo105 } from '../src/data/library/books/mathematics/geometry/ch-10'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch10.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 10 "Surface Areas and Volumes" (CLOSED COMPLETE by RUN 142,
 * 2026-12-02 — five lessons banked across runs 141-142).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section ran
 * green BEFORE its prose was declared done — by its authoring agents (102)
 * or the staged completion agents (103's tail, 105's tail) or the RUN 141
 * bank (101, 104) — and the PIN sections here RE-READ THE SHIPPED CHAPTER
 * (the part guards redirected to ch-10.ts). The whole-book key
 * disjointness (the five new keys vs EVERY quiz key shipped in ch.1-9) is
 * asserted live in section Z.
 *
 *   (geo101) 10.1 engines + pins     (geo102) 10.2 engines + pins
 *   (geo103) 10.3 engines + pins     (geo104) 10.4 engines + pins
 *   (geo105) 10.5 engines + pins     (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run141.py (on the assemble_run140.py
 * pattern): each v-file wrapped whole as one async section (its local
 * counters stay function-scoped); the edits are the documented part-guard
 * redirects, the dynamic-import redirects onto the shipped chapter, and
 * the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH10_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-10.ts', import.meta.url).pathname

async function sectionGeo101(): Promise<SectionResult> {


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
  const SHIPPED = readFileSync(CH10_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo101.ts'), SHIPPED.indexOf('part-geo102.ts'))
  if (PART.length > 0) {
    const src = PART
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
      const mod = { lessonGeo101 } as { lessonGeo101: Lesson }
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

  
  return { id: 'geo101 engines+pins', pass, fail }
}

async function sectionGeo102(): Promise<SectionResult> {


/**
 * v-geo102.ts — verify-first ENGINE + PIN harness for GEO lesson 10.2
 * "Prisms and Cylinders" (RUN 141, seat B, Task ID 142-B-tail).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.2 block by brute
 * force — the cuboid census (25×10×2 → 500 / 640) with the product law
 * closing over it, the product-law witness (faces 60, 32, 15 →
 * √28800 = 120√2 ≈ 169.7056275, sides recovered and every face
 * reproduced), the 12-9-8 room driven through the two-Pythagoras
 * diagonal machine (15 then 17), the cube census (64 / 96 / 4√3 with
 * d² = 3a²), the witness cylinder r = 7, h = 10 priced exactly
 * (490π / 140π / 238π / 14π, factored TSA agreeing), the 3-4-5 prism
 * census (60 / 120 / 132), the litre ladder and the walled tank
 * (60,000 → 51,072 → 8,928, shell decomposition tying), the oblique
 * = right witness (192), all four cylinder ratio laws on their
 * witnesses (36π : 54π, 45π : 180π, 72, 12), and the pipe audit
 * (9π ring → 180π metal → 378π surface, difference route agreeing).
 *
 * PINS: audit part-geo102.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 42031 exact, 5 items × 5
 * options, 15 exercises on the full L1..L6 ladder with exactly 15
 * solution arrays, ≥ 8 body figures and ≥ 3 solution figures (11 svg
 * references), caption law, TeX double-backslash law, no junk
 * strings, word floors (proxy ≥ 8000 and the REAL countLessonWords
 * ≥ 8600), and parsed-object deep audits including every svg's
 * role/title/desc/viewBox, $-freedom and stroke-width floor.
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

  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 10.2 prisms-and-cylinders machines (true π)')
  const P = Math.PI

  {
    // the cuboid census and its product law
    chk('cuboid 25×10×2: V = 500', 25 * 10 * 2 === 500)
    chk('cuboid TSA = 2(250 + 20 + 50) = 640', 250 + 20 + 50 === 320 && 2 * 320 === 640)
    chk('product law recovers the cuboid: √(250·20·50) = 500', Math.sqrt(250 * 20 * 50) === 500)
    chk('witness faces: 60·32·15 = 28800', 60 * 32 * 15 === 28800)
    chk('V = √28800 = 120√2 ≈ 169.7056275', d7(Math.sqrt(28800), '169.7056275') && d7(120 * Math.SQRT2, '169.7056275'))
    const a = Math.sqrt(28800) / 32
    const b = Math.sqrt(28800) / 15
    const c = Math.sqrt(28800) / 60
    chk('sides recovered (√28800/32, √28800/15, √28800/60 ≈ 5.3033009, 11.3137085, 2.8284271)', d7(a, '5.3033009') && d7(b, '11.3137085') && d7(c, '2.8284271'))
    chk('recovered sides reproduce every face: ab = 60, bc = 32, ca = 15', near(a * b, 60) && near(b * c, 32) && near(c * a, 15))
  }
  {
    // the diagonal machine on the 12-9-8 room
    chk('floor: 12² + 9² = 144 + 81 = 225 = 15²', 144 + 81 === 225 && Math.sqrt(225) === 15)
    chk('body: 15² + 8² = 225 + 64 = 289 = 17²', 225 + 64 === 289 && Math.sqrt(289) === 17)
    chk('one shot agrees: √(144 + 81 + 64) = 17', Math.sqrt(144 + 81 + 64) === 17)
    chk('pecking order: 17 > 15 (beats the floor diagonal), 17² > 12²', 17 > 15 && 289 > 144)
    chk('a slant leg would overprice: √(8² + slide²) > 8 for any slide > 0', Math.hypot(8, 3) > 8 && Math.hypot(8, 0) === 8)
  }
  {
    // the cube census
    chk('cube a = 4: V = a³ = 64', 4 ** 3 === 64)
    chk('cube TSA = 6a² = 96', 6 * 4 * 4 === 96)
    chk('face diagonal a√2 = 4√2 ≈ 5.6568542', d7(4 * Math.SQRT2, '5.6568542'))
    chk('body diagonal a√3 = 4√3 ≈ 6.9282032', d7(4 * Math.sqrt(3), '6.9282032'))
    chk('d² = 3a² = 48 exactly', near((4 * Math.sqrt(3)) ** 2, 48) && 3 * 16 === 48)
    chk('body beats face diagonal: 6.9282032 > 5.6568542', 4 * Math.sqrt(3) > 4 * Math.SQRT2)
  }
  {
    // the witness cylinder census, exact multiples of π first
    chk('base πr² = 49π ≈ 153.9380400', d7(49 * P, '153.9380400'))
    chk('V = πr²h = 490π ≈ 1539.3804003', d7(490 * P, '1539.3804003'))
    chk('CSA = 2πrh = 140π ≈ 439.8229715', d7(140 * P, '439.8229715'))
    chk('caps 2πr² = 98π ≈ 307.8760801', d7(98 * P, '307.8760801'))
    chk('TSA route one: 140π + 98π = 238π exactly', near(140 * P + 98 * P, 238 * P, 1e-12))
    chk('TSA route two (factored): 2π·7·17 = 238π exactly', near(2 * P * 7 * 17, 238 * P, 1e-12))
    chk('TSA ≈ 747.6990518 (pinned decimal agrees to 1e-6; exact 7dp is 747.6990516)', Math.abs(238 * P - 747.6990518) < 1e-6, (238 * P).toFixed(9))
    chk('label width 2πr = 14π ≈ 43.9822972', d7(14 * P, '43.9822972'))
    chk('caps are discs, not rims: 98π vs 2×14π', 98 * P > 28 * P)
  }
  {
    // the 3-4-5 prism census
    chk('base ½·3·4 = 6; perimeter 3 + 4 + 5 = 12', 0.5 * 3 * 4 === 6 && 3 + 4 + 5 === 12)
    chk('V = 6×10 = 60 (equation 10.3)', 6 * 10 === 60)
    chk('LSA = 12×10 = 120; caps 2×6 = 12; TSA = 132', 12 * 10 === 120 && 2 * 6 === 12 && 120 + 12 === 132)
  }
  {
    // capacity: the litre ladder and the walled tank
    chk('tank 50·40·30 = 60,000 cm³', 50 * 40 * 30 === 60000)
    chk('ladder: 60,000 cm³ = 60 L (1000 cm³ = 1 L)', 60000 / 1000 === 60)
    chk('cavity (50−2)(40−2)(30−2) = 48·38·28 = 51,072 cm³', (50 - 2) * (40 - 2) * (30 - 2) === 51072 && 48 * 38 * 28 === 51072)
    chk('cavity on the ladder: 51.072 L ≈ 51.07 L', d7(51072 / 1000, '51.0720000') && Math.abs(51072 / 1000 - 51.07) < 0.005)
    chk('brick 60,000 − 51,072 = 8,928 cm³', 60000 - 51072 === 8928)
    chk('shell decomposition ties: 4000 + 2800 + 2128 = 8,928', 2 * (50 * 40 * 1) + 2 * (50 * 28 * 1) + 2 * (38 * 28 * 1) === 8928)
    const oneWall: number = 49 * 39 * 31
    chk('wall subtraction is −2t per dimension, not −t: 49·39·31 = 59,241 misses the cavity by 8,169 cm³', oneWall === 59241 && Math.abs(51072 - oneWall) === 8169)
  }
  {
    // oblique = right (Cavalieri consequence, flagged)
    chk('oblique = right: base 6×4 = 24, height 8 → 24×8 = 192 both', 6 * 4 === 24 && 24 * 8 === 192)
  }
  {
    // the four ratio laws on their witnesses
    chk('equal radii r=3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033, ratio 2 : 3', d7(36 * P, '113.0973355') && d7(54 * P, '169.6460033') && near(36 * P / (54 * P), 2 / 3, 1e-12))
    chk('equal heights h=5: 45π ≈ 141.3716694 vs 180π ≈ 565.4866776, ratio 1 : 4', d7(45 * P, '141.3716694') && d7(180 * P, '565.4866776') && near(45 * P / (180 * P), 0.25, 1e-12))
    chk('equal volumes: 6·6·2 = 3·3·8 = 72, both 72π ≈ 226.1946711', 6 * 6 * 2 === 72 && 3 * 3 * 8 === 72 && d7(72 * P, '226.1946711'))
    chk('equal CSA: 6·2 = 3·4 = 12, both 24π ≈ 75.3982237', 6 * 2 === 12 && 3 * 4 === 12 && d7(24 * P, '75.3982237'))
    chk('the discriminator: h ×4 halves r under r²h (÷2), not under rh (÷4)', near(6 / Math.sqrt(4), 3) && 6 / 4 === 1.5)
  }
  {
    // the pipe audit
    chk('ring π(R² − r²) = π(25 − 16) = 9π ≈ 28.2743339', d7(P * (25 - 16), '28.2743339'))
    chk('metal = 9π × 20 = 180π ≈ 565.4866776', d7(9 * P * 20, '565.4866776'))
    chk('difference route: 500π − 320π = 180π exactly', near(500 * P - 320 * P, 180 * P, 1e-12))
    chk('outer band 200π ≈ 628.3185307; inner band 160π ≈ 502.6548246', d7(200 * P, '628.3185307') && d7(160 * P, '502.6548246'))
    chk('end rings 2×9π = 18π ≈ 56.5486678', d7(18 * P, '56.5486678'))
    chk('total surface 200π + 160π + 18π = 378π ≈ 1187.5220231', near(200 * P + 160 * P + 18 * P, 378 * P, 1e-12) && d7(378 * P, '1187.5220231'))
  }
  {
    // Illustration 1 cross-checks (painting contract)
    chk('painting: 2(2000 + 1200 + 1500) = 9400 cm²; bill 94 × 2 = ₹188', 2 * (2000 + 1200 + 1500) === 9400 && (9400 / 100) * 2 === 188)
    chk('product-law cross-check: √(2000·1200·1500) = 60,000 exactly', Math.sqrt(2000 * 1200 * 1500) === 60000)
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo102.ts')
  const SHIPPED = readFileSync(CH10_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo102.ts'), SHIPPED.indexOf('part-geo103.ts'))
  if (PART.length > 0) {
    const src = PART
    chk('identity id', src.includes("id: 'geo-prisms-and-cylinders'"))
    chk("identity number '10.2'", src.includes("number: '10.2'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Prisms and Cylinders'))
    chk('export name', src.includes('export const lessonGeo102: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned']"))
    chk('sources key', src.includes("'geo-ch10-master-plan'"))
    chk('palette header comment', src.includes('// mid teal — axes, shapes, structure'))
    // quiz gate — key 42031 EXACT, 5 items × 5 options
    chk('quiz key 42031 exact', /answer: 4,[\s\S]*?answer: 2,[\s\S]*?answer: 0,[\s\S]*?answer: 3,[\s\S]*?answer: 1,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution (exactly 15 arrays)', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 8 body + 3 solution = 11 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo102/g) || []).length
    chk('8 body figures', bodyFigs >= 8, bodyFigs)
    chk('11 svg references (8 body + 3 solution)', svgRefs >= 11, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo102FigS\d/g) || []).length >= 3, (src.match(/svg: geo102FigS\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('4 tables (prism census, witness census, litre ladder, ratio laws)', (src.match(/kind: 'table'/g) || []).length >= 4, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('5+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 5 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (10.3 the machine, 10.4 the unrolled label)
    chk('equation tagged 10.3', src.includes('\\tag{10.3}'))
    chk('equation tagged 10.4', src.includes('\\tag{10.4}'))
    // caption + TeX + junk laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 8000', words >= 8000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo102: Lesson } | null = null
    try { mod = { lessonGeo102 } as { lessonGeo102: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo102
      chk('runtime id verbatim', lesson.id === 'geo-prisms-and-cylinders', lesson.id)
      chk("runtime number '10.2'", lesson.number === '10.2', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Prisms and Cylinders', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        const key = quiz.items.map((i) => i.answer)
        chk('runtime quiz key [4,2,0,3,1] === 42031', JSON.stringify(key) === JSON.stringify([4, 2, 0, 3, 1]) && key.join('') === '42031', key)
        chk('runtime quiz 5 options each, indices 0–4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
      }
      const real = countLessonWords(lesson)
      chk('REAL countLessonWords >= 8600', real >= 8600, real)
      console.log(`      (real countLessonWords: ${real})`)
      // every svg: role, title, desc, viewBox, no $, stroke-width >= 1.2
      const svgs: string[] = []
      for (const b of lesson.blocks) {
        if (b.kind === 'figure') svgs.push(b.svg)
        if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
        if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
      }
      chk('11 svg figures collected from parsed lesson (8 body + 3 solution)', svgs.length === 11, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  
  return { id: 'geo102 engines+pins', pass, fail }
}

async function sectionGeo103(): Promise<SectionResult> {


/**
 * v-geo103.ts — verify-first ENGINE + PIN harness for GEO lesson 10.3
 * "Pyramids, Cones and Frustums" (RUN 141, seat C, Task ID 141-C).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.3 block (master pin set
 * scripts/pin_check_geo140.py + seat-C spec) by brute force. Where a spec
 * decimal disagrees with the engine, THE ENGINE WINS (checked in-file).
 * PINS: audit the part file — identity verbatim, quiz key 01423 EXACT,
 * word-proxy floor >= 8000 (+ real countLessonWords >= 8600), >= 8 body and
 * >= 3 solution figures, caption law, TeX double-backslash law, no junk
 * strings, block census (2+ derivation / terms / formula / table / callout),
 * SVG law (role="img" + <title> + <desc>, plain text, no $).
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
const P = Math.PI
const near = (x: number, t: number, tol = 5e-7) => Math.abs(x - t) < tol

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 10.3 pointed-solid machines')
{
  // the cube dissection: the special-case proof of the one-third law
  chk('cube 6³ = 216', 6 * 6 * 6 === 216)
  chk('each dissection pyramid = 72', 216 / 3 === 72)
  chk('pyramid B·h = 36·6 = 216 (so V = B·h/3 = 72)', 36 * 6 === 216 && 216 / 3 === 72)
  chk('edge 9: 729 → 243 each', 9 * 9 * 9 === 729 && 729 / 3 === 243)
  chk('edge 12: 1728 → 576 each', 12 * 12 * 12 === 1728 && 1728 / 3 === 576)
  chk('general: 3·(b³/3) = b³ at b = 6, 9, 12', [6, 9, 12].every((b) => 3 * (b ** 3 / 3) === b ** 3))
}
{
  // the pyramid census: square base a=10, height h=12
  chk('pyr V = ⅓·100·12 = 400', (100 * 12) / 3 === 400 && near((1 / 3) * 100 * 12, 400, 1e-9))
  chk('5-12-13 triple', 5 * 5 + 12 * 12 === 13 * 13)
  chk('face slant s = √(144+25) = 13', Math.sqrt(12 * 12 + 5 * 5) === 13)
  chk('LSA = 4·½·10·13 = 260', 4 * 0.5 * 10 * 13 === 260)
  chk('TSA = 260 + 100 = 360', 260 + 100 === 360)
  chk('edge-slant leg = a√2/2 = 7.0710678', near(5 * Math.SQRT2, 7.0710678, 5e-8))
  chk('edge slant e² = 194', 144 + 50 === 194)
  chk('edge slant e = √194 ≈ 13.9283883', near(Math.sqrt(194), 13.9283883, 5e-8))
  chk('LSA trap: ½·40·√194 = 278.5677655 (not 260)', near(0.5 * 40 * Math.sqrt(194), 278.5677655, 5e-8))
  chk('trap overshoot = 18.5677655', near(0.5 * 40 * Math.sqrt(194) - 260, 18.5677655, 5e-8))
}
{
  // the cone: 6-8-10 census
  chk('6-8-10: l = √(36+64) = 10', Math.sqrt(36 + 64) === 10)
  chk('cone V = ⅓π·36·8 = 96π ≈ 301.5928947', near((1 / 3) * P * 36 * 8, 96 * P) && near(96 * P, 301.5928947, 5e-8))
  chk('CSA = πrl = 60π ≈ 188.4955592', near(P * 6 * 10, 60 * P) && near(60 * P, 188.4955592, 5e-8))
  chk('TSA = πr(r+l) = 96π ≈ 301.5928947', near(P * 6 * 16, 96 * P) && near(96 * P, 301.5928947, 5e-8))
  chk('base area = 36π ≈ 113.0973355', near(36 * P, 113.0973355, 5e-8))
  chk('V = TSA witness: ⅓·36·8 = 96 and 6·16 = 96', (1 / 3) * 36 * 8 === 96 && 6 * 16 === 96)
  chk('witness condition rh = 3(r+l) at (6,8,10): 48 = 48', 6 * 8 === 3 * (6 + 10))
  chk('counter-witness (3,4,5): V = 12π ≈ 37.6991118 ≠ TSA = 24π ≈ 75.3982237',
    near(12 * P, 37.6991118, 5e-8) && near(24 * P, 75.3982237, 5e-8) && Math.abs(12 * P - 24 * P) > 1)
  chk('circumscribing cylinder: 288π ≈ 904.7786842, cone exactly one third',
    near(288 * P, 904.7786842, 5e-8) && near((1 / 3) * 288 * P, 96 * P))
}
{
  // the unroll certificate
  chk('arc = 2πr = 12π ≈ 37.6991118', near(12 * P, 37.6991118, 5e-8))
  chk('sector angle = (r/l)·360° = 216°', (6 / 10) * 360 === 216)
  chk('sector area = π·100·(216/360) = 60π', near(P * 100 * (216 / 360), 60 * P))
  chk('certificate closes: 60π = CSA = πrl both ways', near(P * 100 * 0.6, P * 6 * 10))
}
{
  // the frustum: R=4, r=2, h=6
  chk('frustum l² = 36+4 = 40', 36 + 4 === 40)
  chk('frustum l = 2√10 ≈ 6.3245553', near(2 * Math.sqrt(10), 6.3245553, 5e-8))
  chk('12√10 ≈ 37.9473319', near(12 * Math.sqrt(10), 37.9473319, 5e-8))
  chk('CSA = π(R+r)l = 12√10·π ≈ 119.2150592', near(12 * Math.sqrt(10) * P, 119.2150592, 5e-8))
  chk('TSA = π(20+12√10) ≈ 182.0469123', near(P * (20 + 12 * Math.sqrt(10)), 182.0469123, 5e-8))
  chk('open-top TSA = π(16+12√10) ≈ 169.4805416', near(P * (16 + 12 * Math.sqrt(10)), 169.4805416, 5e-8))
  chk('V = 56π ≈ 175.9291886', near(56 * P, 175.9291886, 5e-8))
  chk('direct formula: π·6/3·(16+4+8) = 56π agrees', near((P * 6 / 3) * (16 + 4 + 8), 56 * P))
}
{
  // the completion derivation
  chk('H = h·R/(R−r) = 6·4/2 = 12', (6 * 4) / 2 === 12)
  chk('big cone V = ⅓π·16·12 = 64π ≈ 201.0619298', near((1 / 3) * P * 16 * 12, 64 * P) && near(64 * P, 201.0619298, 5e-8))
  chk('small cone V = ⅓π·4·6 = 8π ≈ 25.1327412', near((1 / 3) * P * 4 * 6, 8 * P) && near(8 * P, 25.1327412, 5e-8))
  chk('64π − 8π = 56π', near(64 * P - 8 * P, 56 * P))
  chk('small height H−h = hr/(R−r) = 6', (6 * 2) / 2 === 6)
  chk('similarity ratio 2/6 = 4/12 = 1/2', Math.abs(2 / 6 - 4 / 12) < 1e-12)
  chk('big slant √160 = 4√10 ≈ 12.6491106', near(4 * Math.sqrt(10), 12.6491106, 5e-8))
  chk('small slant √40 = 2√10 and l = 4√10 − 2√10', near(Math.sqrt(36 + 4), 2 * Math.sqrt(10)))
  chk('CSA big = 16√10π ≈ 158.9534123', near(16 * Math.sqrt(10) * P, 158.9534123, 5e-8))
  chk('CSA small = 4√10π ≈ 39.7383531', near(4 * Math.sqrt(10) * P, 39.7383531, 5e-8))
  chk('CSA by subtraction = 12√10π = π(R+r)l ✓', near(16 * Math.sqrt(10) * P - 4 * Math.sqrt(10) * P, P * 6 * 2 * Math.sqrt(10)))
  chk('difference of cubes: (64−8)/2 = (16+8+4)', (4 ** 3 - 2 ** 3) / 2 === 16 + 8 + 4)
}
{
  // the glass witness: h=14, R=2, r=1
  chk('glass V = π·14/3·(4+1+2) = 98π/3 ≈ 102.6253600', near((P * 14 / 3) * 7, 98 * P / 3) && near(98 * P / 3, 102.6253600, 5e-8))
  chk('glass H = 14·2/1 = 28', (14 * 2) / 1 === 28)
  chk('glass big cone V = 112π/3 ≈ 117.2861257', near(112 * P / 3, 117.2861257, 5e-8))
  chk('glass small cone V = 14π/3 ≈ 14.6607657', near(14 * P / 3, 14.6607657, 5e-8))
  chk('glass completion: 112π/3 − 14π/3 = 98π/3 ✓', near(112 * P / 3 - 14 * P / 3, 98 * P / 3))
}
{
  // the tent witness
  chk('tent canvas = 60π ≈ 188.4955592 m²', near(60 * P, 188.4955592, 5e-8))
  chk('tent floor = 36π ≈ 113.0973355 m²', near(36 * P, 113.0973355, 5e-8))
  chk('tent air = 96π ≈ 301.5928947 m³', near(96 * P, 301.5928947, 5e-8))
  chk('per person = 96π/18 ≈ 16.7551608', near(96 * P / 18, 16.7551608, 5e-8))
  chk('floor 16: 16·18 = 288 ≤ 301.5928947', 16 * 18 <= 96 * P)
  chk('17 impossible: 17·18 = 306 > 301.5928947', 17 * 18 > 96 * P)
}
{
  // the water witness: inverted cone r=6, h=12, depth 4
  chk('water radius = 6·(4/12) = 2', 6 * (4 / 12) === 2)
  chk('water V = ⅓π·4·4 = 16π/3 ≈ 16.7551608', near((1 / 3) * P * 4 * 4, 16 * P / 3) && near(16 * P / 3, 16.7551608, 5e-8))
  chk('whole cone V = ⅓π·36·12 = 144π ≈ 452.3893421', near((1 / 3) * P * 36 * 12, 144 * P) && near(144 * P, 452.3893421, 5e-8))
  chk('fraction = (4/12)³ = 1/27 exactly', (4 / 12) ** 3 === 1 / 27)
  chk('water : whole = 1/27 exactly', near((16 * P / 3) / (144 * P), 1 / 27, 1e-12))
  chk('empty part = 144π − 16π/3 = 416π/3 ≈ 435.6341813', near(144 * P - 16 * P / 3, 416 * P / 3) && near(416 * P / 3, 435.6341813, 5e-8))
  chk('empty part IS a frustum R=6 r=2 h=8: π·8/3·(36+4+12) agrees', near((P * 8 / 3) * (36 + 4 + 12), 416 * P / 3))
  chk('water V and tent quotient share 16π/3 (both ≈ 16.7551608)', near(16 * P / 3, 96 * P / 18, 1e-12))
}
{
  // the cone ratio laws
  const v = (r: number, h: number) => (1 / 3) * P * r * r * h
  chk('witness r6 h2 = 24π ≈ 75.3982237', near(v(6, 2), 24 * P) && near(24 * P, 75.3982237, 5e-8))
  chk('witness r3 h8 = 24π — equal volumes', near(v(3, 8), 24 * P) && near(v(6, 2), v(3, 8)))
  chk('law V ∝ h at equal r: (6,4) doubles (6,2)', near(v(6, 4), 2 * v(6, 2)))
  chk('law V ∝ r² at equal h: (6,8) quadruples (3,8)', near(v(6, 8), 4 * v(3, 8)))
  chk('law r ∝ 1/√h at equal V: h ×4 → r ×1/2', near(v(6, 2), v(3, 8)) && Math.abs(6 / 3 - Math.sqrt(8 / 2)) < 1e-12)
}
{
  // exercise machines
  chk('pyr a6 h10: V = ⅓·36·10 = 120', (1 / 3) * 36 * 10 === 120)
  chk('cone 3-4-5: l = 5, V = 12π ≈ 37.6991118', Math.sqrt(9 + 16) === 5 && near(12 * P, 37.6991118, 5e-8))
  chk('cone 3-4-5: CSA = 15π ≈ 47.1238898', near(15 * P, 47.1238898, 5e-8))
  chk('cone 3-4-5: TSA = 24π ≈ 75.3982237 (V ≠ TSA here)', near(24 * P, 75.3982237, 5e-8))
  chk('pyr a12 h8: s = 10 (6-8-10), LSA = 240, TSA = 384',
    Math.sqrt(64 + 36) === 10 && 4 * 0.5 * 12 * 10 === 240 && 240 + 144 === 384)
  chk('cone 5-12-13: l = 13, CSA = 65π ≈ 204.2035225', Math.sqrt(25 + 144) === 13 && near(65 * P, 204.2035225, 5e-8))
  chk('cone 5-12-13: TSA = 90π ≈ 282.7433388', near(90 * P, 282.7433388, 5e-8))
  chk('cone 5-12-13: V = 100π ≈ 314.1592654', near(100 * P, 314.1592654, 5e-8))
  chk('frustum 6/3/4: l = 5, CSA = 45π ≈ 141.3716694', Math.sqrt(16 + 9) === 5 && near(45 * P, 141.3716694, 5e-8))
  chk('frustum 6/3/4: V = π·4/3·63 = 84π ≈ 263.8937829', near((P * 4 / 3) * 63, 84 * P) && near(84 * P, 263.8937829, 5e-8))
  chk('frustum 6/3/4 by completion: H = 8, 96π − 12π = 84π agrees',
    (4 * 6) / 3 === 8 && near((1 / 3) * P * 36 * 8, 96 * P) && near((1 / 3) * P * 9 * 4, 12 * P) && near(96 * P - 12 * P, 84 * P))
  chk('frustum 6/3/4 TSA = 45π + 36π + 9π = 90π ≈ 282.7433388', near(45 * P + 36 * P + 9 * P, 90 * P))
}

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo103.ts')
const SHIPPED = readFileSync(CH10_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo103.ts'), SHIPPED.indexOf('part-geo104.ts'))
if (PART.length > 0) {
  const src = PART
  chk('identity id', src.includes("id: 'geo-pyramids-cones-and-frustums'"))
  chk("identity number '10.3'", src.includes("number: '10.3'"))
  chk('identity title', src.includes("title: 'Pyramids, Cones and Frustums'"))
  chk('export name', src.includes('export const lessonGeo103: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures']"))
  chk('sources key', src.includes("'geo-ch10-master-plan'"))
  chk('quiz key 01423 EXACT', /answer: 0,[\s\S]*?answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 2,[\s\S]*?answer: 3,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
  chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  chk('8 body figure blocks', (src.match(/kind: 'figure'/g) || []).length === 8, (src.match(/kind: 'figure'/g) || []).length)
  chk('8 body svgs', (src.match(/svg: geo103Fig/g) || []).length === 8, (src.match(/svg: geo103Fig/g) || []).length)
  chk('4 illustration svgs >= 2', (src.match(/svg: geo103Ill/g) || []).length >= 2)
  chk('3+ solution svgs', (src.match(/svg: geo103Sol/g) || []).length >= 3, (src.match(/svg: geo103Sol/g) || []).length)
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5)
  chk('2+ tables', (src.match(/kind: 'table'/g) || []).length >= 2)
  chk('callouts present incl. exam-shape', src.includes("tone: 'exam'") && (src.match(/kind: 'callout'/g) || []).length >= 5)
  chk('equation with \\tag{10.3}', /\\tag\{10\.3\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
  // word floors: proxy over quoted strings, then the REAL countLessonWords
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word-proxy floor >= 8000', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
  // runtime pins: load the lesson object itself
  let mod: { lessonGeo103: Lesson } | null = null
  try { mod = { lessonGeo103 } } catch { mod = null }
  if (mod) {
    const lesson = mod.lessonGeo103
    chk('runtime id verbatim', lesson.id === 'geo-pyramids-cones-and-frustums', lesson.id)
    chk("runtime number '10.3'", lesson.number === '10.3', lesson.number)
    chk('runtime title verbatim', lesson.title === 'Pyramids, Cones and Frustums', lesson.title)
    chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures']))
    const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
    chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
    if (quiz) {
      chk('runtime quiz key [0,1,4,2,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 1, 4, 2, 3]), quiz.items.map((i) => i.answer))
      chk('runtime quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
    }
    const real = countLessonWords(lesson)
    chk('real countLessonWords >= 8600', real >= 8600, real)
    console.log(`      (real countLessonWords: ${real})`)
    // every svg: role, title, desc, no $, no single-backslash TeX
    const svgs: string[] = []
    for (const b of lesson.blocks) {
      if (b.kind === 'figure') svgs.push(b.svg)
      if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
      if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
    }
    chk('14+ svgs collected', svgs.length >= 14, svgs.length)
    chk('every svg: role img + title + desc + viewBox + no $ + no TeX', svgs.every((s) =>
      s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') &&
      s.includes('viewBox') && !s.includes('$') && !/\\[a-zA-Z]{2,}/.test(s)), svgs.filter((s) =>
      !(s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') &&
        s.includes('viewBox') && !s.includes('$') && !/\\[a-zA-Z]{2,}/.test(s))).length)
  } else {
    chk('part module loads', false, 'import failed (staged file incomplete?)')
  }
} else {
  chk('part file exists', false, PART)
}

  return { id: 'geo103 engines+pins', pass, fail }
}

async function sectionGeo104(): Promise<SectionResult> {


/**
 * v-geo104.ts — verify-first ENGINE + PIN harness for GEO lesson 10.4
 * "Spheres, Hemispheres and Combinations of Solids" (RUN 141, seat D).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.4 block by brute force
 * (true π; the engine wins over any spec typo — the toy TSA and the tent
 * volume are the two the spec itself marks ENGINE WINS).
 * PINS: audit the part file — identity, quiz key [2,3,4,1,0], census,
 * word floor, figure laws, caption law, TeX double-backslash law.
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
const near = (x: number, target: number, tol = 5e-7): boolean => Math.abs(x - target) < tol
const f7 = (x: number): string => x.toFixed(7)

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 10.4 sphere machines (true π)')
const P = Math.PI
{
  // sphere r = 14 — the census anchor
  const SA = 4 * P * 14 * 14 // 784π
  const V = (4 / 3) * P * 14 * 14 * 14 // 10976π/3
  chk('sphere r=14 SA = 784π = 2463.0086404', near(SA, 2463.0086404) && f7(SA) === '2463.0086404', f7(SA))
  chk('sphere r=14 V = 10976π/3 = 11494.0403219', near(V, 11494.0403219) && f7(V) === '11494.0403219', f7(V))
  chk('sphere r=14: 14³ = 2744 and 4×2744/3·π shape', 14 ** 3 === 2744 && near((4 * 2744 * P) / 3, V, 1e-9))
  // the 22/7 quick-check canon, named honestly with its error
  const cSA = 784 * (22 / 7)
  const cV = (4 / 3) * (22 / 7) * 2744
  chk('22/7 canon SA = 2464 exact', cSA === 2464, cSA)
  chk('22/7 canon V = 34496/3 = 11498.6666667', near(cV, 11498.6666667) && near(3 * cV, 34496, 1e-9), f7(cV))
  chk('canon SA error = 2464 − 784π = 0.9913596 (over)', near(2464 - 784 * P, 0.9913596), f7(2464 - 784 * P))
  chk('canon V error = 11498⅔ − 11494.0403219 = 4.6263447 (over)', near(34496 / 3 - (10976 * P) / 3, 4.6263447), f7(34496 / 3 - (10976 * P) / 3))
  // the great-circle sanity: the skin costs exactly four great circles
  const gc = P * 14 * 14 // one great disc = 196π
  chk('great circle r=14 = 196π = 615.7521601', near(gc, 615.7521601), f7(gc))
  chk('4 × great circle = sphere skin (exact identity)', 4 * gc === SA)
  chk('great circumference r=14 = 28π = 87.9645943', near(28 * P, 87.9645943), f7(28 * P))
}
{
  // hemisphere r = 6 — three measures + the face census
  const r = 6
  const V = (2 / 3) * P * r ** 3
  const CSA = 2 * P * r * r
  const flat = P * r * r
  const TSA = CSA + flat
  chk('hemi r=6 V = 144π = 452.3893421', near(V, 452.3893421) && f7(V) === '452.3893421', f7(V))
  chk('hemi r=6 CSA = 72π = 226.1946711', near(CSA, 226.1946711), f7(CSA))
  chk('hemi r=6 flat face = 36π = 113.0973355', near(flat, 113.0973355), f7(flat))
  chk('hemi r=6 TSA = 108π = 339.2920066', near(TSA, 339.2920066), f7(TSA))
  chk('hemi TSA census: 72π + 36π = 108π (exact)', near(2 * P * 36 + P * 36, 108 * P, 1e-9) && 72 + 36 === 108)
  chk('hemi V is half the sphere\u2019s: (2/3)r³ = half of (4/3)r³', near(V, 0.5 * (4 / 3) * P * 216, 1e-12))
}
{
  // the Archimedes certificate — sphere vs circumscribing cylinder, R = 3 witness
  const R = 3
  const Vs = (4 / 3) * P * R ** 3
  const Vc = P * R * R * 2 * R
  const Ss = 4 * P * R * R
  const TSAc = 2 * P * R * (2 * R) + 2 * (P * R * R)
  chk('R=3: V sphere = 36π = 113.0973355', near(Vs, 113.0973355), f7(Vs))
  chk('R=3: V cyl = 54π = 169.6460033', near(Vc, 169.6460033), f7(Vc))
  chk('R=3: SA sphere = 36π and TSA cyl = 54π (same numbers)', near(Ss, 113.0973355) && near(TSAc, 169.6460033))
  chk('R=3: 3 × V sphere = 2 × V cyl (ratio 2:3 EXACT)', 3 * Vs === 2 * Vc)
  chk('R=3: 3 × SA sphere = 2 × TSA cyl (ratio 2:3 EXACT)', 3 * Ss === 2 * TSAc)
  // the certificate is general in R: verify at R = 1, 2, 5, 7 by brute force
  for (const R of [1, 2, 5, 7]) {
    const vs = (4 / 3) * P * R ** 3, vc = 2 * P * R ** 3
    const ss = 4 * P * R * R, tsc = 6 * P * R * R
    chk(`certificate at R=${R}: 3·Vs = 2·Vc and 3·Ss = 2·TSAc`, near(3 * vs, 2 * vc, 1e-9) && near(3 * ss, 2 * tsc, 1e-9))
  }
}

{
  // combinations: capsule r=3 h=10, toy (cone r3 h5 on hemi r3), tent (cyl r3 h5 + cone r3 h4 l5)
  const capsuleV = P * 9 * 10 + 2 * ((2 / 3) * P * 27) // 90π + 36π
  chk('capsule V = 126π = 395.8406744', near(capsuleV, 395.8406744) && f7(capsuleV) === '395.8406744', f7(capsuleV))
  chk('capsule parts: 90π = 282.7433388 and 36π = 113.0973355', near(90 * P, 282.7433388) && near(36 * P, 113.0973355))
  const capsuleT = 2 * P * 3 * 10 + 2 * (2 * P * 9) // 60π + 36π
  chk('capsule TSA = 96π = 301.5928947', near(capsuleT, 301.5928947) && f7(capsuleT) === '301.5928947', f7(capsuleT))
  chk('capsule wall 60π = 188.4955592', near(60 * P, 188.4955592))
  chk('capsule naive audit: 132π − 36π = 96π (exact π-multiples)', 132 - 36 === 96 && near(132 * P - 36 * P, 96 * P, 1e-9))
  const toyV = (1 / 3) * P * 9 * 5 + (2 / 3) * P * 27 // 15π + 18π
  chk('toy V = 33π = 103.6725576', near(toyV, 103.6725576) && f7(toyV) === '103.6725576', f7(toyV))
  chk('toy parts: 15π = 47.1238898 and 18π = 56.5486678', near(15 * P, 47.1238898) && near(18 * P, 56.5486678))
  const l34 = Math.sqrt(34)
  chk('toy slant l = √34 = 5.8309519', f7(l34) === '5.8309519', f7(l34))
  chk('toy cone skin 3√34π = 54.9554269', near(3 * l34 * P, 54.9554269), f7(3 * l34 * P))
  const toyT = (18 + 3 * l34) * P
  chk('toy TSA = π(18+3√34) = 111.5040947 (ENGINE WINS over spec\u2019s 111.5003714)', f7(toyT) === '111.5040947', f7(toyT))
  chk('toy naive audit: π(36+3√34) − 18π = π(18+3√34)', near((36 + 3 * l34) * P - 18 * P, toyT, 1e-9))
  chk('toy naive closed-sum π(36+3√34) = 168.0527624', near((36 + 3 * l34) * P, 168.0527624), f7((36 + 3 * l34) * P))
  const tentV = P * 9 * 5 + (1 / 3) * P * 9 * 4 // 45π + 12π
  chk('tent V = 57π = 179.0707813 (ENGINE WINS over spec\u2019s 179.0697180)', f7(tentV) === '179.0707813', f7(tentV))
  chk('tent parts: 45π = 141.3716694 and 12π = 37.6991118', near(45 * P, 141.3716694) && near(12 * P, 37.6991118))
  chk('tent slant l = 5 exact (3-4-5)', 3 * 3 + 4 * 4 === 5 * 5)
  const tentC = 2 * P * 3 * 5 + P * 3 * 5 // 30π + 15π
  chk('tent canvas = 45π = 141.3716694 (and 30π, 15π parts)', f7(tentC) === '141.3716694' && near(30 * P, 94.2477796) && near(15 * P, 47.1238898), f7(tentC))
}
{
  // the joined-cubes trap
  chk('cube side 4: V = 64, SA = 96', 4 ** 3 === 64 && 6 * 16 === 96)
  chk('naive 192; two hidden 4×4 faces = 32 die; 192 − 32 = 160', 2 * 96 === 192 && 2 * 16 === 32 && 192 - 32 === 160)
  chk('cuboid 8×4×4: TSA = 2(32 + 32 + 16) = 160', 2 * (8 * 4 + 8 * 4 + 4 * 4) === 160)
  chk('per-cube audit: 5 × 16 + 5 × 16 = 160', 5 * 16 + 5 * 16 === 160)
  chk('joined V = 128 (volume adds)', 64 + 64 === 128)
  chk('three cubes in a row: 288 − 64 = 224', 3 * 96 - 2 * 32 === 224)
}
{
  // conservation + displacement
  chk('4.2³ = 74.088 (exact in decimal; float-true to 1e-9)', near(4.2 ** 3, 74.088, 1e-9), 4.2 * 4.2 * 4.2)
  chk('×4/3 = 98.784 (exact in decimal; float-true to 1e-9)', near((4 / 3) * 74.088, 98.784, 1e-9), (4 / 3) * 74.088)
  const h = 98.784 / 36
  chk('h = 98.784/36 = 2.744 EXACT', h === 2.744, h)
  chk('round-trip: 36π × 2.744 = 98.784π', near(36 * P * 2.744, 98.784 * P, 1e-9))
  chk('melt sphere V = 98.784π = 310.3390887', near(98.784 * P, 310.3390887), f7(98.784 * P))
  const rise = (36 * P) / 400
  chk('water rise = 36π/400 = 0.09π = 0.2827433', f7(rise) === '0.2827433', f7(rise))
  chk('rise in π-form: 0.09π', near(0.09 * P, 0.2827433), f7(0.09 * P))
}
{
  // ratio laws + inverse ladder
  chk('radii 2:3 → skins 4:9 and flesh 8:27 (exact integer ratios)', 2 * 2 === 4 && 3 * 3 === 9 && 2 * 2 * 2 === 8 && 3 * 3 * 3 === 27)
  chk('witness quantities: 16π = 50.2654825, 36π = 113.0973355, 32π/3 = 33.5103216', near(16 * P, 50.2654825) && near(36 * P, 113.0973355) && near((32 * P) / 3, 33.5103216))
  chk('ratio census r=1: 4π = 12.5663706, 4π/3 = 4.1887902', near(4 * P, 12.5663706) && near((4 * P) / 3, 4.1887902))
  chk('inverse ladder: SA 1:2 → r 1:√2 → V 1:2√2', near(Math.SQRT2, 1.4142136) && f7(2 * Math.SQRT2) === '2.8284271' && f7(1 / (2 * Math.SQRT2)) === '0.3535534')
  chk('ladder witness: (1/√2)² = 1/2 and (1/√2)³ = 1/(2√2)', near(1 / Math.SQRT2 ** 2, 0.5, 1e-12) && near(1 / Math.SQRT2 ** 3, 1 / (2 * Math.SQRT2), 1e-12))
  chk('ladder witness quantities: 32π = 100.5309649, 64√2π/3 = 94.7815027', near(32 * P, 100.5309649) && near((64 * Math.SQRT2 * P) / 3, 94.7815027))
  chk('general rung: SA 1:3 → V 1:3√3 = 5.1961524', f7(3 * Math.sqrt(3)) === '5.1961524' && f7(Math.sqrt(3)) === '1.7320508')
}
{
  // exercise-set values (L1–L6)
  chk('E1 r=7: SA 196π = 615.7521601', f7(196 * P) === '615.7521601', f7(196 * P))
  chk('E1 r=7: V 1372π/3 = 1436.7550402', f7((1372 * P) / 3) === '1436.7550402', f7((1372 * P) / 3))
  chk('E1 22/7 canon: SA 616 (over 0.2478399), V 4312/3 = 1437⅓ (over 0.5782931)', 616 - 196 * P > 0 && near(616 - 196 * P, 0.2478399) && near(4312 / 3 - (1372 * P) / 3, 0.5782931), [f7(616 - 196 * P), f7(4312 / 3 - (1372 * P) / 3)])
  chk('E2 hemi r=2: V 16π/3 = 16.7551608, CSA 8π = 25.1327412, TSA 12π = 37.6991118, disc 4π = 12.5663706', f7((16 * P) / 3) === '16.7551608' && f7(8 * P) === '25.1327412' && f7(12 * P) === '37.6991118' && f7(4 * P) === '12.5663706')
  chk('E3 d=10 r=5: V 500π/3 = 523.5987756, SA 100π = 314.1592654; d-plug errors ×4 and ×8', f7((500 * P) / 3) === '523.5987756' && f7(100 * P) === '314.1592654' && 4 * 100 * P === 400 * P && 8 * ((500 * P) / 3) === (4000 * P) / 3)
  chk('E5 hemi r=10: V 2000π/3 = 2094.3951024, TSA 300π = 942.4777961, dome 200π, disc 100π', f7((2000 * P) / 3) === '2094.3951024' && f7(300 * P) === '942.4777961' && f7(200 * P) === '628.3185307' && f7(100 * P) === '314.1592654')
  chk('E6 tank 10×10 marble r=2: V 32π/3 = 33.5103216, rise 8π/75 = 0.3351032', f7((32 * P) / 3) === '33.5103216' && f7((32 * P) / 300) === '0.3351032', f7((32 * P) / 300))
  chk('E10 R=5: Vcyl 250π = 785.3981634, TSAcyl 150π = 471.2388980, Vsph 500π/3 = 523.5987756, SAsph 100π = 314.1592654', f7(250 * P) === '785.3981634' && f7(150 * P) === '471.2388980' && near(3 * ((500 * P) / 3), 2 * (250 * P), 1e-9) && near(3 * (100 * P), 2 * (150 * P), 1e-9))
  chk('E11 rise hemi r=6: 144π/400 = 0.36π = 1.1309734 (= 4 × the 0.09π rise)', f7((144 * P) / 400) === '1.1309734' && f7(0.36 * P) === '1.1309734' && near((144 * P) / 400, 4 * 0.09 * P, 1e-9))
  chk('E13 polish: 2 × 96π = 192π = 603.1857895', f7(192 * P) === '603.1857895', f7(192 * P))
  chk('E14 band law endpoints: h=2R → 4πR², h=R → 2πR² (identities); band R=5 h=2 → 20π = 62.8318531', near(2 * P * 5 * 10, 4 * P * 25, 1e-9) && near(2 * P * 5 * 5, 2 * P * 25, 1e-9) && f7(20 * P) === '62.8318531')
  chk('E15 chain: overflow 36π = 113.0973355; cylinder r=2 → h = 36π/4π = 9 EXACT', near(36 * P, 113.0973355) && 36 / 4 === 9)
  chk('great disc r=14 = 196π and 22/7 canon disc 616 — over by 0.2478399', near(196 * P, 615.7521601) && near(616 - 196 * P, 0.2478399))
  chk('22/7 itself: 3.1428571…, over π by 0.0012645', f7(22 / 7) === '3.1428571' && near(22 / 7 - P, 0.0012645), f7(22 / 7 - P))
}

/* -- ENGINE APPEND TAIL (more machines land above this line) -- */

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo104.ts')
const SHIPPED = readFileSync(CH10_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo104.ts'), SHIPPED.indexOf('part-geo105.ts'))
if (PART.length > 0) {
  const src = PART
  chk('identity id', src.includes("id: 'geo-spheres-hemispheres-and-combinations-of-solids'"))
  chk("identity number '10.4'", src.includes("number: '10.4'"))
  chk('identity title', src.includes('Spheres, Hemispheres and Combinations of Solids'))
  chk('export name', src.includes('export const lessonGeo104: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution']"))
  chk('sources key', src.includes("'geo-ch10-master-plan'"))
  chk('concepts census (all 7)', ['sphere', 'hemisphere', 'circumscribing cylinder', 'Archimedes certificate', 'combination of solids', 'volume conservation', 'displacement'].every((k) => src.includes(`'${k}'`)))
  chk('palette header comment', src.includes('// mid rose — axes, shapes, structure'))
  chk('quiz key [2,3,4,1,0]', /answer: 2,[\s\S]*?answer: 3,[\s\S]*?answer: 4,[\s\S]*?answer: 1,[\s\S]*?answer: 0,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  chk('15 exercises', (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length === 15, (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  const svgAll = (src.match(/svg: geo104/g) || []).length
  const svgSol = (src.match(/svg: geo104Sol/g) || []).length
  chk('10 body figures + 4 solution figures', (src.match(/kind: 'figure'/g) || []).length === 10 && svgAll === 14 && svgSol === 4, [(src.match(/kind: 'figure'/g) || []).length, svgAll, svgSol])
  chk('svg law: helper ships role + title + desc', src.includes('role="img"') && src.includes('<title>') && src.includes('<desc>'))
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('formula cards present (4+)', (src.match(/kind: 'formula'/g) || []).length >= 4, (src.match(/kind: 'formula'/g) || []).length)
  chk('table present (2+)', (src.match(/kind: 'table'/g) || []).length >= 2, (src.match(/kind: 'table'/g) || []).length)
  chk('equation with tag 10.4', /\\tag\{10\.4\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2)
  chk('exam-shape callout present', /tone: 'exam'/.test(src))
  chk('engine-wins values shipped (toy TSA, tent V)', src.includes('111.5040947') && src.includes('179.0707813'))
  chk('22/7 honesty note shipped', src.includes('2464') && src.includes('11498.6666667'))
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX/.test(src) && !/undefined/.test(src))
  // word floor: strip code roughly, count words in single-quoted strings
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word floor >= 8000 (proxy)', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
} else {
  chk('part file exists', false, PART)
}

  return { id: 'geo104 engines+pins', pass, fail }
}

async function sectionGeo105(): Promise<SectionResult> {


/**
 * v-geo105.ts — verify-first ENGINE + PIN harness for GEO lesson 10.5
 * "Relation in Half Angle of Cone and Solid Angle at Vertex" (RUN 141,
 * seat E, Task ID 141-E).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.5 block by brute force —
 * the apex right triangle (6-8-10, 5-12-13, plus the 3-4-5, 8-15-17 and
 * 12-35-37 cousins), the steradian census (4π full sphere, 2π hemisphere),
 * the 2π(1−cos α) machine verified by OUR OWN Simpson integration to 1e-6
 * at α = 90°, 60°, 30° (the honest flag: the exact antiderivative is
 * calculus — our numerics certify), the witness cones priced (0.4π and
 * 2π/13), the machine read backwards, and the inverse-square pair
 * (α = 60° cap at r = 1 → π, at r = 2 → 4π).
 *
 * PINS: audit part-geo105.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 30142 exact, word floors
 * (proxy ≥ 8000 and the REAL countLessonWords ≥ 8600), ≥ 7 body figures
 * and ≥ 3 solution figures, caption law, TeX double-backslash law, no
 * junk strings, and parsed-object deep audits.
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
const DEG = 180 / Math.PI

  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 10.5 half-angle and solid-angle machines (true π)')
  const P = Math.PI
  // composite Simpson (n even) — OUR OWN verification of the machine
  const simpson = (f: (x: number) => number, a: number, b: number, n: number): number => {
    const h = (b - a) / n
    let s = f(a) + f(b)
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
    return (s * h) / 3
  }
  const machine = (aDeg: number): number => 2 * P * (1 - Math.cos((aDeg * P) / 180))
  const simpsonOmega = (aDeg: number, n = 64): number => 2 * P * simpson(Math.sin, 0, (aDeg * P) / 180, n)

  {
    // the apex right triangle: 6-8-10 witness
    chk('6-8-10: 36 + 64 = 100 = 10²', 36 + 64 === 100 && 6 * 6 + 8 * 8 === 100)
    chk('6-8-10 sin(θ/2) = r/l = 0.6', 6 / 10 === 0.6)
    chk('6-8-10 cos(θ/2) = h/l = 0.8', 8 / 10 === 0.8)
    chk('6-8-10 tan(θ/2) = r/h = 0.75', 6 / 8 === 0.75)
    chk('6-8-10 half angle arcsin(0.6) = 36.8698976°', d7(Math.asin(0.6) * DEG, '36.8698976'), (Math.asin(0.6) * DEG).toFixed(7))
    chk('6-8-10 apex angle 2× = 73.7397953°', d7(2 * Math.asin(0.6) * DEG, '73.7397953'))
    chk('arctan(0.75) returns the same half angle (two ratios, one angle)', d7(Math.atan(0.75) * DEG, '36.8698976'))
    chk('arccos(0.8) agrees too', d7(Math.acos(0.8) * DEG, '36.8698976'))
  }
  {
    // the 5-12-13 flashlight witness
    chk('5-12-13: 25 + 144 = 169 = 13²', 25 + 144 === 169 && 5 * 5 + 12 * 12 === 169)
    chk('5-12-13 sin = 5/13 = 0.3846154', d7(5 / 13, '0.3846154'))
    chk('5-12-13 cos = 12/13 = 0.9230769', d7(12 / 13, '0.9230769'))
    chk('5-12-13 tan = 5/12 = 0.4166667', d7(5 / 12, '0.4166667'))
    chk('5-12-13 half angle = 22.6198649°', d7(Math.asin(5 / 13) * DEG, '22.6198649'))
    chk('5-12-13 apex θ = 45.2397299° (the FOV twin)', d7(2 * Math.asin(5 / 13) * DEG, '45.2397299'))
    chk('arctan(5/12) = arcsin(5/13) — same triangle, same angle', d7(Math.atan(5 / 12) * DEG, '22.6198649'))
  }
  {
    // the cousins used in exercises (similar triangles and new triples)
    chk('3-4-5 cone has the SAME apex as 6-8-10 (similar triangles)', d7(Math.asin(3 / 5) * DEG, '36.8698976') && d7(Math.atan(3 / 4) * DEG, '36.8698976'))
    chk('8-15-17: 64 + 225 = 289; half angle 28.0724869°', 64 + 225 === 289 && d7(Math.asin(8 / 17) * DEG, '28.0724869'))
    chk('8-15-17 apex 56.1449739°, sin 0.4705882, cos 0.8823529, tan 0.5333333', d7(2 * Math.asin(8 / 17) * DEG, '56.1449739') && d7(8 / 17, '0.4705882') && d7(15 / 17, '0.8823529') && d7(8 / 15, '0.5333333'))
    chk('12-35-37: 144 + 1225 = 1369; half angle 18.9246444°', 144 + 1225 === 1369 && d7(Math.asin(12 / 37) * DEG, '18.9246444'))
    chk('12-35-37 apex 37.8492888°, sin 0.3243243, cos 0.9459459, tan 0.3428571', d7(2 * Math.asin(12 / 37) * DEG, '37.8492888') && d7(12 / 37, '0.3243243') && d7(35 / 37, '0.9459459') && d7(12 / 35, '0.3428571'))
  }
  {
    // the radian memory (the plane-angle sibling)
    chk('full circle = 2π rad = 6.2831853', d7(2 * P, '6.2831853'))
    chk('arc witness r=3, θ=100°: s = 5.2359878', d7(3 * (100 * P) / 180, '5.2359878'))
    chk('60° = 1.0471976 rad', d7(60 * P / 180, '1.0471976'))
  }
  {
    // the steradian census: ω = A/r²
    chk('full sphere ω = 4π = 12.5663706 sr', d7(4 * P, '12.5663706'))
    chk('hemisphere ω = 2π = 6.2831853 sr', d7(2 * P, '6.2831853'))
    chk('face-census: unit-sphere skin 4π(1)² = 4π; half of it 2π', near(4 * P * 1, 4 * P) && near(4 * P / 2, 2 * P))
    chk('α=60° cap on the unit sphere: A = π = 3.1415927 (machine)', d7(machine(60), '3.1415927'))
    chk('α=60° cap: Simpson64 agrees to 1e-6', Math.abs(simpsonOmega(60) - machine(60)) < 1e-6)
  }
  {
    // THE 2π(1−cos α) MACHINE, verified by our own Simpson integration
    chk('machine Ω(90°) = 2π = 6.2831853', d7(machine(90), '6.2831853') && near(machine(90), 2 * P))
    chk('machine Ω(60°) = π = 3.1415927', d7(machine(60), '3.1415927') && near(machine(60), P))
    chk('machine Ω(30°) = 2π(1−√3/2) = 0.8417872', d7(machine(30), '0.8417872') && d7(Math.sqrt(3) / 2, '0.8660254'))
    chk('Simpson64 Ω(90°) = 6.2831853…, agrees to 1e-6', Math.abs(simpsonOmega(90) - machine(90)) < 1e-6, Math.abs(simpsonOmega(90) - machine(90)))
    chk('Simpson64 Ω(60°) = 3.1415927…, agrees to 1e-6', Math.abs(simpsonOmega(60) - machine(60)) < 1e-6)
    chk('Simpson64 Ω(30°) = 0.8417872…, agrees to 1e-6', Math.abs(simpsonOmega(30) - machine(30)) < 1e-6)
    chk('Simpson64 Ω(45°) = 1.8403024…, agrees to 1e-6 (exercise witness)', d7(machine(45), '1.8403024') && Math.abs(simpsonOmega(45) - machine(45)) < 1e-6)
  }
  {
    // Simpson convergence study at α = 60° (exercise L6 witness)
    const e = (n: number): number => Math.abs(2 * P * simpson(Math.sin, 0, P / 3, n) - P)
    chk('Simpson n=4: Ω = 3.1416753 (err 8.27e-5)', d7(2 * P * simpson(Math.sin, 0, P / 3, 4), '3.1416753') && e(4) < 1e-4)
    chk('Simpson n=8: Ω = 3.1415978 (err 5.13e-6)', d7(2 * P * simpson(Math.sin, 0, P / 3, 8), '3.1415978') && e(8) < 1e-5)
    chk('Simpson n=16: Ω = 3.1415930 (err 3.2e-7)', d7(2 * P * simpson(Math.sin, 0, P / 3, 16), '3.1415930') && e(16) < 1e-6)
    chk('error falls ~16× per panel doubling (Simpson is order 4)', e(4) / e(8) > 15 && e(4) / e(8) < 17, e(4) / e(8))
    chk('n=64 lands inside 1e-6 of π', e(64) < 1e-6)
  }
  {
    // the witness cones priced
    chk('6-8-10 cone: Ω = 2π(1 − 0.8) = 0.4π = 1.2566371 sr', d7(machineDegCos(0.8), '1.2566371') && d7(0.4 * P, '1.2566371'))
    function machineDegCos(c: number): number {
      return 2 * P * (1 - c)
    }
    chk('6-8-10 Ω = 2π/5 exactly (cos = 4/5)', near(2 * P * (1 - 4 / 5), (2 * P) / 5))
    chk('5-12-13 flashlight: Ω = 2π(1/13) = 2π/13 = 0.4833219 sr', d7(2 * P * (1 - 12 / 13), '0.4833219') && d7((2 * P) / 13, '0.4833219'))
    chk('3-4-5 cone prices the SAME 1.2566371 (shape, not size)', d7(2 * P * (1 - 4 / 5), '1.2566371'))
    chk('8-15-17 cone: Ω = 4π/17 = 0.7391983 sr', d7(2 * P * (1 - 15 / 17), '0.7391983') && d7((4 * P) / 17, '0.7391983'))
    chk('12-35-37 cone: Ω = 4π/37 = 0.3396316 sr', d7(2 * P * (1 - 35 / 37), '0.3396316') && d7((4 * P) / 37, '0.3396316'))
    chk('α=45° cone: Ω = 2π(1−√2/2) = 1.8403024 sr', d7(2 * P * (1 - Math.SQRT1_2), '1.8403024') && d7(Math.SQRT1_2, '0.7071068'))
    chk('cap A = Ω·r² at α=45°, r=5: 46.0075592', d7(2 * P * (1 - Math.SQRT1_2) * 25, '46.0075592'))
    chk('6-8-10 cap on the l=10 sphere: Ω·100 = 40π = 125.6637061', d7(0.4 * P * 100, '125.6637061'))
  }
  {
    // the machine read backwards
    chk('Ω = π ⇒ cos α = 1/2 ⇒ α = 60°', near(1 - P / (2 * P), 0.5) && d7(Math.acos(0.5) * DEG, '60.0000000'))
    chk('Ω = 0.4π ⇒ cos α = 0.8 ⇒ α = 36.8698976° (the 6-8-10 apex again)', d7(Math.acos(0.8) * DEG, '36.8698976'))
    chk('Ω = 2π/13 ⇒ cos α = 12/13 ⇒ α = 22.6198649°', d7(Math.acos(12 / 13) * DEG, '22.6198649'))
  }
  {
    // the inverse-square consequence
    chk('α=60° cap at r=1: A = π = 3.1415927', d7(machine(60) * 1, '3.1415927'))
    chk('α=60° cap at r=2: A = 4π = 12.5663706', d7(machine(60) * 4, '12.5663706'))
    chk('α=60° cap at r=3: A = 9π = 28.2743339 (the L5 witness)', d7(machine(60) * 9, '28.2743339'))
    chk('ratio law: A(2r)/A(r) = 4, A(3r)/A(r) = 9 (exact integers)', near(machine(60) * 4 / (machine(60) * 1), 4, 1e-12) && near(machine(60) * 9 / (machine(60) * 1), 9, 1e-12))
  }
  {
    // sky fractions (face-census on the unit sphere)
    chk('α=90° cone = half the sky: 2π/4π = 1/2', near(machine(90) / (4 * P), 0.5, 1e-12))
    chk('α=60° cone = a quarter of the sky: π/4π = 1/4', near(machine(60) / (4 * P), 0.25, 1e-12))
    chk('α=30° cone: fraction (1−cos30°)/2 = 0.0669873', d7((1 - Math.cos(P / 6)) / 2, '0.0669873') && d7(machine(30) / (4 * P), '0.0669873'))
    chk('camera view cone: 2π/13 over 4π = 1/26 = 0.0384615 of the sphere', d7(((2 * P) / 13) / (4 * P), '0.0384615') && d7(1 / 26, '0.0384615'))
  }
  {
    // the lighthouse sweep (Illustration 1 witnesses)
    const cos10 = Math.cos((10 * P) / 180)
    const sweep = 2 * P * (1 - cos10)
    const Phi = (20 * P) / 180
    const inst = Phi * (1 - cos10)
    chk('lighthouse sweep Ω = 2π(1 − cos 10°) = 0.0954557 sr', d7(sweep, '0.0954557'))
    chk('sweep is 0.7596% of the sky: (1 − cos10°)/2', d7((1 - cos10) / 2, '0.0075961'))
    chk('instant fan Φ=20°, α=10°: Ω = Φ(1−cos10°) = 0.0053031 sr', d7(inst, '0.0053031'))
    chk('instant fan reduces to the machine when Φ = 2π', near(inst * (2 * P) / Phi, sweep, 1e-9))
    chk('patch at 3 km ≈ 47,728 m²; at 6 km ≈ 190,911 m² (ratio exactly 4)', near(inst * 9e6, 47727.85, 0.1) && near(inst * 3.6e7, 190911.4, 0.1) && near((inst * 3.6e7) / (inst * 9e6), 4, 1e-12))
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo105.ts')
  const SHIPPED = readFileSync(CH10_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo105.ts'), SHIPPED.indexOf('export const chapter10'))
  if (PART.length > 0) {
    const src = PART
    chk('identity id', src.includes("id: 'geo-half-angle-and-solid-angle-at-the-vertex'"))
    chk("identity number '10.5'", src.includes("number: '10.5'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Relation in Half Angle of Cone and Solid Angle at Vertex'))
    chk('export name', src.includes('export const lessonGeo105: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution']"))
    chk('sources key', src.includes("'geo-ch10-master-plan'"))
    chk('palette header comment', src.includes('// mid blue — axes, angles, structure'))
    // quiz gate — key 30142 EXACT, 5 items × 5 options
    chk('quiz key 30142 exact', /answer: 3,[\s\S]*?answer: 0,[\s\S]*?answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 2,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 7 body + 3 solution = 10 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo105/g) || []).length
    chk('7 body figures', bodyFigs >= 7, bodyFigs)
    chk('10 svg references (body + solution)', svgRefs >= 10, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo105S\d/g) || []).length >= 3, (src.match(/svg: geo105S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (machine census, witness census, consolidated)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (10.5 the steradian, 10.6 the machine)
    chk('equation tagged 10.5', src.includes('\\tag{10.5}'))
    chk('equation tagged 10.6', src.includes('\\tag{10.6}'))
    // caption + TeX + junk laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 8000', words >= 8000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo105: Lesson } | null = null
    try { mod = { lessonGeo105 } as { lessonGeo105: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo105
      chk('runtime id verbatim', lesson.id === 'geo-half-angle-and-solid-angle-at-the-vertex', lesson.id)
      chk("runtime number '10.5'", lesson.number === '10.5', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Relation in Half Angle of Cone and Solid Angle at Vertex', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [3,0,1,4,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 0, 1, 4, 2]), quiz.items.map((i) => i.answer))
        chk('runtime quiz 5 options each, indices 0–4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
      }
      const real = countLessonWords(lesson)
      chk('REAL countLessonWords >= 8600', real >= 8600, real)
      console.log(`      (real countLessonWords: ${real})`)
      // every svg: role, title, desc, viewBox, no $, stroke-width >= 1.2
      const svgs: string[] = []
      for (const b of lesson.blocks) {
        if (b.kind === 'figure') svgs.push(b.svg)
        if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
        if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
      }
      chk('10 svg figures collected from parsed lesson', svgs.length === 10, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  
  return { id: 'geo105 engines+pins', pass, fail }
}



/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                               */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census ==')
  z('Z01 chapter number is 10', chapter10.number === 10)
  z('Z02 chapter slug', chapter10.slug === 'solids-and-volumes', chapter10.slug)
  z('Z03 chapter status complete', chapter10.status === 'complete', chapter10.status)
  z('Z04 five lessons shipped', chapter10.lessons.length === 5, String(chapter10.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter10.plannedLessons ?? []).length === 0, JSON.stringify(chapter10.plannedLessons ?? []))
  const ids = chapter10.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-half-angle-and-solid-angle-at-the-vertex']), ids.join(','))
  z('Z07 lesson numbers 10.1..10.5', JSON.stringify(chapter10.lessons.map((l) => l.number)) === JSON.stringify(['10.1', '10.2', '10.3', '10.4', '10.5']), chapter10.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter10.lessons.map((l) => l.title)) === JSON.stringify(['Cross-Sections and Solids of Revolution', 'Prisms and Cylinders', 'Pyramids, Cones and Frustums', 'Spheres, Hemispheres and Combinations of Solids', 'Relation in Half Angle of Cone and Solid Angle at Vertex']), chapter10.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter10.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter10.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-sectors-segments-and-combinations-of-figures', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures'],
    ['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution'],
    ['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution'],
  ]
  for (const [i, l] of chapter10.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH10_SRC))
  const shippedText = readFileSync(CH10_SRC, 'utf8')
  z('Z15 the shipped source exports all five lessons', ['lessonGeo101', 'lessonGeo102', 'lessonGeo103', 'lessonGeo104', 'lessonGeo105'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-10 complete', geometry.chapters.slice(0, 10).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 10).map((c) => c.status).join('/'))
  z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter10.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter10.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 40,000 words)', chapterWords > 40000, String(chapterWords))
  const keys = chapter10.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned five, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['31402', '42031', '01423', '23410', '30142']) && new Set(keys).size === 5, keys.join(','))
  // the whole-book key disjointness: the five new keys vs EVERY quiz key
  // shipped in chapters 1-9 (40 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 9)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-9: ${shippedKeys.length}`)
  z('Z24 the five new keys are disjoint from ALL shipped keys', shippedKeys.length >= 38 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the five lesson ids are unique', new Set(ids).size === 5)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo101(),
    await sectionGeo102(),
    await sectionGeo103(),
    await sectionGeo104(),
    await sectionGeo105(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch10: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`================ TOTAL: ${pass} pass, ${fail} fail ================`)
  if (fail > 0) process.exit(1)
}

void main()
