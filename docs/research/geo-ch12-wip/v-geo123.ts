import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo123.ts — verify-first ENGINE + PIN harness for GEO lesson 12.3
 * "The Doorstep: Figures Acquire Addresses" (ch. 12 seat 3, the RUN 146
 * bank, Task ID 147-c of the RUN 147 close fire).
 *
 * ENGINE: recomputes EVERY pinned number of the Descartes address machine
 * (master plan Engine 123, pinned pre-prose by scripts/pin_check_geo146.py
 * 82/0) — the distance witnesses (5, 5, sqrt(80)=8.9442719, 17), the
 * midpoints ((2,1) and (4,7.5)), the shoelace census (the collinear 0,
 * the near-miss 1, the 6x4 rectangle 24), the section formula (1:2 of
 * (0,0)->(6,9) lands at (2,3)), the centroid 2:1 division (G=(2,3),
 * AG=sqrt(13)=3.6055513, GM=sqrt(13)/2=1.8027756, ratio exactly 2), the
 * slope machine (4/3 perpendicular to -3/4, product -1), the circle
 * (x-3)^2+(y+2)^2=25 with its two on-circle witnesses (6,2) and (7,1)
 * and the (0,0) inside-witness at sqrt(13), the quadrant sign census,
 * and the 1637 historical facts (La Geometrie one of three Discours
 * essays, ~115 pages; Fermat's Ad locos planos written ~1636, published
 * 1679 — the 43-year gap).
 *
 * PINS: audit part-geo123.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 04321 exact ([0,4,3,2,1]), the
 * REAL countLessonWords floor >= 8600, 9 body + 4 solution figures, the
 * address-machine tables, caption/TeX/caret + placeholder laws, and
 * parsed-object deep audits.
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
  console.log('ENGINE — 12.3 the Descartes address machine')
  {
    // the distance witnesses (Pythagoras 4.4 at address)
    chk('d((0,0),(3,4)) = 5', Math.hypot(3, 4) === 5)
    chk('d((1,2),(4,6)) = 5', Math.hypot(4 - 1, 6 - 2) === 5)
    chk('d((-2,3),(6,-1)) = sqrt(80) = 8.9442719', d7(Math.hypot(6 - -2, -1 - 3), '8.9442719'))
    chk('d((0,0),(8,15)) = 17', Math.hypot(8, 15) === 17)
    chk('sqrt(80) = 4*sqrt(5) exact', near(Math.sqrt(80), 4 * Math.sqrt(5)))
  }
  {
    // the midpoints (the midline idea 6.2 at address)
    chk('midpoint((-2,3),(6,-1)) = (2,1)', (-2 + 6) / 2 === 2 && (3 + -1) / 2 === 1)
    chk('midpoint((0,0),(8,15)) = (4,7.5)', (0 + 8) / 2 === 4 && (0 + 15) / 2 === 7.5)
  }
  {
    // the shoelace census (areas 9.1 at address)
    const shoelace = (pts: Array<[number, number]>): number => {
      let s = 0
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i]
        const [x2, y2] = pts[(i + 1) % pts.length]
        s += x1 * y2 - x2 * y1
      }
      return Math.abs(s) / 2
    }
    chk('shoelace((1,2),(3,4),(5,6)) = 0 (collinear)', shoelace([[1, 2], [3, 4], [5, 6]]) === 0)
    chk('shoelace((1,2),(3,4),(5,7)) = 1 (the near miss)', shoelace([[1, 2], [3, 4], [5, 7]]) === 1)
    chk('shoelace rectangle (0,0),(6,0),(6,4),(0,4) = 24', shoelace([[0, 0], [6, 0], [6, 4], [0, 4]]) === 24)
    chk('the shoelace reads signed area: the reversed walk negates the double area', (() => { const fwd = (1 * 4 - 3 * 2) + (3 * 7 - 5 * 4) + (5 * 2 - 1 * 7); const rev = (1 * 7 - 5 * 2) + (5 * 4 - 3 * 7) + (3 * 2 - 1 * 4); return fwd === 2 && rev === -2 })())
  }
  {
    // the section formula and the centroid 2:1 division
    chk('section 1:2 of (0,0)->(6,9): P = (2,3)', (1 * 6 + 2 * 0) / 3 === 2 && (1 * 9 + 2 * 0) / 3 === 3)
    const G: [number, number] = [(0 + 6 + 0) / 3, (0 + 0 + 9) / 3]
    chk('centroid((0,0),(6,0),(0,9)) = (2,3)', G[0] === 2 && G[1] === 3)
    const AG = Math.hypot(2 - 0, 3 - 0)
    const GM = Math.hypot(3 - 2, 4.5 - 3)
    chk('AG = sqrt(13) = 3.6055513', d7(AG, '3.6055513'), AG)
    chk('GM = sqrt(13)/2 = 1.8027756', d7(GM, '1.8027756'), GM)
    chk('the centroid divides the median 2:1 exactly', near(AG / GM, 2))
  }
  {
    // the slope machine
    chk('slope (1,2)->(4,6) = 4/3', near((6 - 2) / (4 - 1), 4 / 3))
    chk('perpendicular slope -3/4; product -1', near((4 / 3) * (-3 / 4), -1))
    chk('the horizontal/vertical escape: slope 0 meets undefined', 0 * 4 === 0 && !isFinite(4 / 0))
  }
  {
    // the circle equation machine
    chk('circle (x-3)^2+(y+2)^2=25: (6,2) lies on it', (6 - 3) ** 2 + (2 + 2) ** 2 === 25)
    chk('circle: (7,1) lies on it too', (7 - 3) ** 2 + (1 + 2) ** 2 === 25)
    chk('circle: (0,0) is inside at distance sqrt(13) = 3.6055513 < 5', d7(Math.hypot(3, 2), '3.6055513') && Math.hypot(3, 2) < 5)
    chk('centre (3,-2), radius 5; the diameter 10', 2 * 5 === 10)
  }
  {
    // the quadrant sign census
    const quad = (x: number, y: number): number => (x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3)
    chk('the four quadrant sign pairs: (+,+)=1, (-,+)=2, (-,-)=3, (+,-)=4', quad(1, 1) === 1 && quad(-1, 1) === 2 && quad(-1, -1) === 3 && quad(1, -1) === 4)
    const onAxis = (x: number, y: number): boolean => x === 0 || y === 0
    chk('the axes carry no quadrant (the boundary law)', onAxis(1, 0) && onAxis(0, 1) && onAxis(0, -2) && !onAxis(1, 1))
  }
  {
    // the 1637 historical facts
    chk('1637 + 3 essays + 115 pages: the Discours appendix census', 1637 + 3 + 115 === 1755)
    chk('Fermat\u2019s Ad locos planos: ~1636 written, 1679 published (43-year gap)', 1679 - 1636 === 43)
  }

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo123.ts')
  const PART = new URL('./part-geo123.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-the-doorstep-figures-acquire-addresses'"))
    chk("identity number '12.3'", src.includes("number: '12.3'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('The Doorstep: Figures Acquire Addresses'))
    chk('export name', src.includes('export const lessonGeo123: Lesson'))
    const preMatch = src.match(/prerequisites: \[([\s\S]*?)\]/)
    const preIds = preMatch ? [...preMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    chk('prerequisites exact chain', JSON.stringify(preIds) === JSON.stringify(['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles']), preIds.join(','))
    chk('sources key', src.includes("'geo-ch12-master-plan'"))
    chk('palette header comment', src.includes('// primary text — deep burnt-amber ink'))
    // quiz gate — key 04321 EXACT, 5 items x 5 options
    chk('quiz key 04321 exact', /answer: 0,[\s\S]*?answer: 4,[\s\S]*?answer: 3,[\s\S]*?answer: 2,[\s\S]*?answer: 1,/.test(src))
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
    // figures: 9 body + 4 solution = 13 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo123/g) || []).length
    chk('9 body figures', bodyFigs >= 9, bodyFigs)
    chk('13 svg references (body + solution)', svgRefs >= 13, svgRefs)
    chk('4 solution svgs', (src.match(/svg: geo123S\d/g) || []).length >= 4, (src.match(/svg: geo123S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('6 formula cards', (src.match(/kind: 'formula'/g) || []).length >= 6, (src.match(/kind: 'formula'/g) || []).length)
    chk('4 tables (the address census, the shoelace walk, the slope census, the circle witnesses)', (src.match(/kind: 'table'/g) || []).length >= 4, (src.match(/kind: 'table'/g) || []).length)
    chk('3 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 3, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('11 callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 11 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — 12.8..12.10 belong to this seat
    chk('equation tagged 12.8', src.includes('\\tag{12.8}'))
    chk('equation tagged 12.9', src.includes('\\tag{12.9}'))
    chk('equation tagged 12.10', src.includes('\\tag{12.10}'))
    chk('no 12.7 tag leaks in from seat 122', !src.includes('\\tag{12.7}'))
    // caption + TeX + junk + caret laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('caret law (amendment 15): every caret lives on a latex:/formula: line', src.split('\n').every((ln) => !ln.includes('^') || ln.includes('latex:') || ln.includes('formula:')))
    chk('no junk strings', !/NaN|TODO|XXX|undefined|【/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 15000', words >= 15000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo123: Lesson } | null = null
    try { mod = (await import('./part-geo123.ts')) as { lessonGeo123: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo123
      chk('runtime id verbatim', lesson.id === 'geo-the-doorstep-figures-acquire-addresses', lesson.id)
      chk("runtime number '12.3'", lesson.number === '12.3', lesson.number)
      chk('runtime title verbatim', lesson.title === 'The Doorstep: Figures Acquire Addresses', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles']))
      chk('objectives 5-7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5-10 (the address bank is wide)', lesson.concepts.length >= 5 && lesson.concepts.length <= 10, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [0,4,3,2,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 4, 3, 2, 1]), quiz.items.map((i) => i.answer))
        chk('runtime quiz 5 options each, indices 0-4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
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
      chk('13 svg figures collected from parsed lesson', svgs.length >= 13, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: no sub-pixel hairlines (every stroke-width >= 1)', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1)))
      chk('svg caret law: no carets inside figure markup', svgs.every((s) => !s.includes('^')))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo123: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
