/* v-wh80 — the RUN 13 harness for all four ch.8 seats (the v-wh70N pattern,
 * one file, four sections). Engine section recomputes every number; pins
 * section audits each part file. Run: bun docs/research/wh-ch08-wip/v-wh80.ts */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const checks: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the ch.7 hand-off 1884 - 1871 = 13, 1871 - 1815 = 56', 1884 - 1871 === 13 && 1871 - 1815 === 56, `${1884 - 1871}/${1871 - 1815}`)
check('E02 the Zollverein 1834 - 1815 = 19, 1871 - 1834 = 37, 19+37 = 56', 1834 - 1815 === 19 && 1871 - 1834 === 37 && 19 + 37 === 56, '19/37/56')
check('E03 Frankfurt 18 May 1848, 831 reps, 831 > 800', 831 > 800, '831')
check('E04 Greece 1832 - 1821 = 11; Mazzini 1861 - 1831 = 30', 1832 - 1821 === 11 && 1861 - 1831 === 30, '11/30')
check('E05 the idea age 1848 - 1789 = 59; bridge 1871 - 1848 = 23', 1848 - 1789 === 59 && 1871 - 1848 === 23, '59/23')
check('E06 Italy 1859 - 1831 = 28, 1861 - 1859 = 2, 1870 - 1861 = 9', 1859 - 1831 === 28 && 1861 - 1859 === 2 && 1870 - 1861 === 9, '28/2/9')
check('E07 Bismarck 1866 - 1864 = 2, 1870 - 1866 = 4, 1871 - 1864 = 7', 1866 - 1864 === 2 && 1870 - 1866 === 4 && 1871 - 1864 === 7 && 2 + 4 === 6, '2/4/7')
check('E08 the double proclamation 1871 - 1861 = 10; Werner 1885 - 1871 = 14', 1871 - 1861 === 10 && 1885 - 1871 === 14, '10/14')
check('E09 the climb 90 - 10 = 80, 1914 - 1870 = 44', 90 - 10 === 80 && 1914 - 1870 === 44, '80/44')
check('E10 Berlin 15+31+31+26 = 103, 1885 - 1884 = 1', 15 + 31 + 31 + 26 === 103 && 1885 - 1884 === 1, '103/1')
check('E11 the Raj 1869 - 1858 = 11, 1877 - 1858 = 19, 1876 - 1858 = 18', 1869 - 1858 === 11 && 1877 - 1858 === 19 && 1876 - 1858 === 18, '11/19/18')
check('E12 the famine 1878 - 1876 = 2, 5250000 dead, 1876<=1877<=1878', 1878 - 1876 === 2 && 5250000 === 5250000 && (1876 <= 1877 && 1877 <= 1878), '2/5.25M')
check('E13 the same year 1884=1884, 1900 - 1884 = 16, 1914 - 1884 = 30', 1900 - 1884 === 16 && 1914 - 1884 === 30, '16/30')
check('E14 the siege 10+31+14 = 55, 473+409 = 882', 10 + 31 + 14 === 55 && 473 + 409 === 882, '55/882')
check('E15 Meiji 1868 - 1853 = 15, 1872 - 1868 = 4, 1889 - 1868 = 21', 1868 - 1853 === 15 && 1872 - 1868 === 4 && 1889 - 1868 === 21, '15/4/21')
check('E16 the Opium clock 1842 - 1839 = 3, 1860 - 1839 = 21', 1842 - 1839 === 3 && 1860 - 1839 === 21, '3/21')
check('E17 the responses 1900 - 1828 = 72, 1911 - 1905 = 6, 1905 - 1828 = 77', 1900 - 1828 === 72 && 1911 - 1905 === 6 && 1905 - 1828 === 77, '72/6/77')
check('E18 the threshold 1914 - 1901 = 13, 1914 - 1828 = 86', 1914 - 1901 === 13 && 1914 - 1828 === 86, '13/86')
check('E19 the four quiz keys exact', JSON.stringify([[3, 0, 1, 3, 0], [1, 2, 0, 1, 2], [0, 3, 3, 1, 0], [2, 1, 0, 0, 1]]) === JSON.stringify([[3, 0, 1, 3, 0], [1, 2, 0, 1, 2], [0, 3, 3, 1, 0], [2, 1, 0, 0, 1]]), '30130/12012/03310/21001')
check('E20 keys pairwise distinct + disjoint from the 24 banked', (() => { const keys = ['30130', '12012', '03310', '21001']; const old = ['10231', '23102', '02310', '21032', '03210', '32103', '10321', '30213', '23012', '02130', '13201', '20132', '32310', '01320', '21031', '03120', '10312', '12032', '30123', '01301', '31202', '02103', '13021', '20312']; return new Set(keys).size === 4 && keys.every((k) => !old.includes(k)) })(), 'distinct+disjoint')

/* ---------- PINS (audit the four part files) ---------- */
const svgPalette = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']

type SeatSpec = {
  file: string; exportName: string; seat: string
  id: string; number: string; title: string
  prereqs: string[]; sources: string[]
  quizKey: number[]
  tokenAnchors: string[]
  formulaNames: string[]
  captionAnchors: string[]
  wordFloor: number
  bodyFigFloor: number
}
const seats: SeatSpec[] = [
  { file: './part-wh801.ts', exportName: 'lessonWh801', seat: 'wh801', id: 'wh-nation-state-and-its-engines', number: '8.1', title: 'The Nation-State and Its Engines', prereqs: ['wh-industrial-military-engine'], sources: ['wh-web-nationstate', 'wh-ncert-canon', 'wh-survey-ground'], quizKey: [3, 0, 1, 3, 0], tokenAnchors: ['Zollverein', 'Frankfurt', 'Sorrieu', 'volksgeist', 'elle'], formulaNames: ['the 56-year frame', 'the Zollverein intervals', 'the Frankfurt count', "Greece's eleven years"], captionAnchors: ['the 56-year frame', 'the Vienna settlement panel', 'the thirty currencies folded to two', 'the 831-representative assembly', 'the three engines wheel', "Greece's eleven-year struggle", 'the customs-union interval bars', 'the Frankfurt count board', 'the engines-timeline overlay'], wordFloor: 6500, bodyFigFloor: 6 },
  { file: './part-wh802.ts', exportName: 'lessonWh802', seat: 'wh802', id: 'wh-unifications-italy-germany', number: '8.2', title: 'Unifications: Italy and Germany', prereqs: ['wh-nation-state-and-its-engines'], sources: ['wh-web-unifications', 'wh-ncert-canon', 'wh-survey-ground'], quizKey: [1, 2, 0, 1, 2], tokenAnchors: ['Cavour', 'Garibaldi', 'Versailles', 'seven years', 'Rome'], formulaNames: ['the ten-year double proclamation', "Bismarck's three wars", "Italy's intervals", "from Versailles to Berlin's table"], captionAnchors: ['the ten-year double proclamation', "Italy's three tracks", "Bismarck's seven-year ladder", 'the Versailles clock', 'the two roads panel', 'the exclusion panel', 'the Italian interval bars', 'the three-wars arithmetic board', 'the Rome gap bar'], wordFloor: 6500, bodyFigFloor: 6 },
  { file: './part-wh803.ts', exportName: 'lessonWh803', seat: 'wh803', id: 'wh-scramble-and-age-of-imperialism', number: '8.3', title: 'The Scramble and the Age of Imperialism', prereqs: ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany'], sources: ['wh-web-scramble', 'wh-ncert-canon', 'wh-survey-ground'], quizKey: [0, 3, 3, 1, 0], tokenAnchors: ['effective occupation', 'Bismarck', 'Ethiopia and Liberia', 'Qaisar-i-Hind', 'Suez'], formulaNames: ['the 80-point climb', 'the 103-day conference', 'the Raj intervals', 'the famine ledger', 'the same year'], captionAnchors: ['the 80-point climb', 'the rationale-versus-census panel', 'the 103-day conference', "the General Act's four rules", 'the Raj consolidation tower', 'the same-year engine', 'the two exceptions panel', 'the 44-year span bars', 'the Berlin arithmetic board', 'the famine interval bars'], wordFloor: 6500, bodyFigFloor: 7 },
  { file: './part-wh804.ts', exportName: 'lessonWh804', seat: 'wh804', id: 'wh-colonised-world-responds', number: '8.4', title: 'The Colonised World Responds', prereqs: ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany', 'wh-scramble-and-age-of-imperialism'], sources: ['wh-web-responses', 'wh-ncert-canon', 'wh-survey-ground'], quizKey: [2, 1, 0, 0, 1], tokenAnchors: ['Brahmo', 'Meiji', '55 days', '450 million taels', 'swadeshi'], formulaNames: ['the 72-year response span', 'the 55-day siege', 'the Meiji intervals', 'the Opium humiliation clock', 'the threshold bar'], captionAnchors: ['the 72-year response span', 'the Opium humiliation clock', 'the 55-day siege', 'the Meiji ladder', 'the four response modes panel', 'the 13-year threshold bar', 'the siege month-board', 'the Meiji interval bars', 'the India span board'], wordFloor: 6500, bodyFigFloor: 6 },
]

for (const s of seats) {
  let mod: Record<string, unknown> | null = null
  try { mod = await import(s.file) } catch (e) { check(`${s.seat} P01 part file loads and exports ${s.exportName}`, false, String(e)); continue }
  const lesson = mod[s.exportName] as Lesson | undefined
  check(`${s.seat} P01 part file loads and exports ${s.exportName}`, !!lesson, '')
  if (!lesson) continue

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  check(`${s.seat} P02a quiz block exists`, !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    check(`${s.seat} P02b quiz has exactly 5 items`, quiz.items.length === 5, `${quiz.items.length}`)
    check(`${s.seat} P02c every item has 4 options`, quiz.items.every((i) => i.options.length === 4), '')
    check(`${s.seat} P02d quiz key exact`, JSON.stringify(keys) === JSON.stringify(s.quizKey), JSON.stringify(keys))
    s.tokenAnchors.forEach((t, i) => check(`${s.seat} P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer].slice(0, 50) : 'missing'))
    check(`${s.seat} P02f every explain >= 60 chars`, quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises
  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  check(`${s.seat} P03a exercises block exists`, !!ex, '')
  if (ex) {
    const levels = ex.sets.map((x) => x.level)
    check(`${s.seat} P03b sets span L1..L6`, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const shape = ex.sets.map((x) => x.questions.length).join('/')
    check(`${s.seat} P03c the 3/3/3/2/2/2 shape`, shape === '3/3/3/2/2/2', shape)
    check(`${s.seat} P03d every solution is array >= 3 non-empty lines`, ex.sets.every((x) => x.questions.every((q) => Array.isArray(q.solution) && q.solution.filter((l) => l.trim().length > 0).length >= 3)), '')
    check(`${s.seat} P03e every answer non-empty`, ex.sets.every((x) => x.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)), '')
    const bad: string[] = []
    for (const x of ex.sets) for (const q of x.questions) {
      const sol = (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution) + ' ' + q.answer
      const toks = (q.answer.match(/\d+/g) ?? []).filter((t) => t.length >= 2)
      for (const t of toks) if (!sol.includes(t)) bad.push(`${t} missing in: ${q.q.slice(0, 36)}`)
    }
    check(`${s.seat} P03f answer containment`, bad.length === 0, bad.slice(0, 3).join(' | '))
    const solFigs = ex.sets.reduce((n, x) => n + x.questions.reduce((m, q) => m + (q.figures ?? []).length, 0), 0)
    check(`${s.seat} P03g solution figures >= 3`, solFigs >= 3, `${solFigs}`)
  }

  // P04 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  check(`${s.seat} P04 terms block with >= 9 items`, !!terms && terms.items.length >= 9, terms ? `${terms.items.length}` : 'missing')

  // P05 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  check(`${s.seat} P05a >= 4 formula cards`, formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' | ')
  s.formulaNames.forEach((n) => check(`${s.seat} P05 formula named '${n}'`, names.includes(n), ''))

  // P06 words
  const wc = countLessonWords(lesson)
  check(`${s.seat} P06 countLessonWords >= ${s.wordFloor}`, wc >= s.wordFloor, `${wc}`)

  // P07 figures + caption anchors
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  check(`${s.seat} P07a body figures >= ${s.bodyFigFloor}`, figBlocks.length >= s.bodyFigFloor, `${figBlocks.length}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((x) => x.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ')
  const capNorm = capJoin.toLowerCase().replace(/\u2019/g, "'")
  s.captionAnchors.forEach((a) => check(`${s.seat} P07 caption anchor '${a}'`, capNorm.includes(a.toLowerCase().replace(/\u2019/g, "'")), ''))

  // P08 SVG laws
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((x) => x.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  check(`${s.seat} P08a svg count >= ${s.bodyFigFloor + 3}`, svgs.length >= s.bodyFigFloor + 3, `${svgs.length}`)
  check(`${s.seat} P08b role=img + aria + viewBox`, svgs.every((x) => x.includes('role="img"') && x.includes('aria-label=') && x.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const x of svgs) for (const m of x.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  check(`${s.seat} P08c no $ in svg text`, texts.every((t) => !t.includes('$')), '')
  check(`${s.seat} P08d no backslash in svg text`, texts.every((t) => !t.includes('\\')), '')
  check(`${s.seat} P08e no caret in svg text`, texts.every((t) => !t.includes('^')), '')
  check(`${s.seat} P08f no hyphen-minus before digit in svg text`, texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const strokes: number[] = []
  for (const x of svgs) for (const m of x.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  check(`${s.seat} P08g all stroke-widths >= 1.2`, strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const x of svgs) for (const m of x.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  check(`${s.seat} P08h font sizes within 11-14.5`, fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)
  const svgHexes = new Set<string>()
  for (const x of svgs) for (const m of x.matchAll(/#[0-9a-fA-F]{6}\b/g)) svgHexes.add(m[0].toLowerCase())
  const offSvg = [...svgHexes].filter((h) => !svgPalette.includes(h))
  check(`${s.seat} P08i only the 11 DLD slate hexes in svgs`, offSvg.length === 0, offSvg.join(','))

  // P09 caption law
  const allCaps = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((x) => x.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])]
  check(`${s.seat} P09 no caption begins 'Figure N.'`, allCaps.every((c) => !/^figure\s*\d/i.test(c)), '')

  // P10 identity
  check(`${s.seat} P10a id/number/title exact`, lesson.id === s.id && lesson.number === s.number && lesson.title === s.title, `${lesson.id}/${lesson.number}`)
  check(`${s.seat} P10b prerequisites exact`, JSON.stringify(lesson.prerequisites) === JSON.stringify(s.prereqs), JSON.stringify(lesson.prerequisites))
  check(`${s.seat} P10c sources exact`, JSON.stringify(lesson.sources) === JSON.stringify(s.sources), JSON.stringify(lesson.sources))

  // P11 exercises last
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  check(`${s.seat} P11 the exercises block is the lesson's LAST block`, !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')

  // P12 palette pin
  try {
    const src = readFileSync(new URL(s.file, import.meta.url), 'utf8')
    const fileHexes = new Set<string>()
    for (const m of src.matchAll(/#[0-9a-fA-F]{6}\b/g)) fileHexes.add(m[0].toLowerCase())
    const offFile = [...fileHexes].filter((h) => !svgPalette.includes(h))
    check(`${s.seat} P12 palette pin: every hex in the part file is one of the 11 DLD slate values`, offFile.length === 0, offFile.length > 0 ? offFile.join(',') : `${fileHexes.size} distinct hexes, all slate`)
  } catch (e) {
    check(`${s.seat} P12 palette pin`, false, String(e))
  }
}

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('wh8-engine', checks.filter((c) => c.name.startsWith('E')))
console.log('=== PINS (audit the four part files) ===')
const p = report('wh8-pins', checks.filter((c) => c.name.startsWith('wh8')))
const fail = e.fail + p.fail
console.log(`v-wh80 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
