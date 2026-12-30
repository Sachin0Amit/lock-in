import { lessonHin603 } from './part-hin603'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-hin603.ts — the per-seat verify-first engine for hindi ch.6
 * lesson 6.3 "The Story and the Precis" (exam-gap lane RUN 61, task SEAT C).
 * Re-checks every pinned number (the five beats, the five disciplines, the
 * VERBATIM 120-word passage and 40-word précis, the one-third rule
 * 120 / 3 = 40, the beat map, the composed drill passages with their true
 * counts) + the format census; prints exactly `ENGINE: <N> PASS / 0 FAIL`
 * and exits 1 on any FAIL.
 */

const HERE = import.meta.dir
const SRC = `${HERE}/part-hin603.ts`
const src = readFileSync(SRC, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonHin603
const id = lesson.id
const number = lesson.number
const title = lesson.title

/* ---------------- identity ---------------- */
chk('T1 id pinned hin-story-precis', id === 'hin-story-precis', id)
chk('T2 number pinned 6.3', number === '6.3', number)
chk('T3 title pinned The Story and the Precis', title === 'The Story and the Precis')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['hin-letter-nibandh']))
chk('T5 sources key pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['hin-ch06-ground']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field (honest count)', lesson.words === undefined)

/* ---------------- word floor ---------------- */
const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

/* ---------------- quiz census ---------------- */
const quizzes = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', quizzes.length === 1, `${quizzes.length}`)
const quiz = quizzes[0]
const keys = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned EXACTLY [2, 4, 2, 4, 1]', JSON.stringify(keys) === JSON.stringify([2, 4, 2, 4, 1]), JSON.stringify(keys))
chk('T12 quiz has 5 items', (quiz?.items.length ?? 0) === 5)
chk('T13 every item exactly 5 options', (quiz?.items ?? []).every((it) => it.options.length === 5))
chk('T14 every explain >= 60 chars', (quiz?.items ?? []).every((it) => it.explain.length >= 60), (quiz?.items ?? []).map((it) => it.explain.length).join(','))
chk('T15 every quiz q substantive', (quiz?.items ?? []).every((it) => it.q.length > 20))
chk('T16 every answer index in 0-4', (quiz?.items ?? []).every((it) => it.answer >= 0 && it.answer <= 4))
const quizCovers = ['समापन', '120', 'मूल क्रम', 'शीर्षक', 'composed'].every((s) => (quiz?.items ?? []).some((it) => (it.q + it.options.join(' ') + it.explain).includes(s)))
chk('T17 quiz covers beats-order+one-third+author-order+own-title+honesty', quizCovers)

/* ---------------- exercises census ---------------- */
const exBlocks = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk('T18 exactly one exercises block', exBlocks.length === 1)
const ex = exBlocks[0]
const levels = ex ? ex.sets.map((s) => [s.level, s.questions.length] as const) : []
const census = JSON.stringify(levels.map(([, n]) => n)) === JSON.stringify([2, 3, 3, 3, 2, 2])
chk('T19 census L1..L6 = 2/3/3/3/2/2', census, JSON.stringify(levels))
const totalQ = ex ? ex.sets.reduce((a, s) => a + s.questions.length, 0) : 0
chk('T20 15 questions total', totalQ === 15, `${totalQ}`)
const allLevels = ex ? ex.sets.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6' : false
chk('T21 levels in order L1..L6', allLevels)
const allSteps = ex ? ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 2)) : false
chk('T22 every solution a steps array (>= 2 lines)', allSteps)
const solLead = ex ? ex.sets.every((s) => s.questions.every((q) => String(q.solution[0] ?? '').startsWith('Sol.'))) : false
chk('T23 every chain opens Sol.', solLead)
const CONNECT = ['Now,', 'Then,', 'So,', 'or', 'Case (i):']
const chainMid = ex ? ex.sets.every((s) => s.questions.every((q) => q.solution.slice(1, -1).every((l) => CONNECT.some((c) => l.startsWith(c))))) : false
chk('T24 middle lines led by Now,/Then,/So,/or/Case (i):', chainMid)
const chainEnd = ex ? ex.sets.every((s) => s.questions.every((q) => String(q.solution[q.solution.length - 1] ?? '').includes('Hence'))) : false
chk('T25 every chain ends on a Hence line', chainEnd)
const allAns = ex ? ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)) : false
chk('T26 every question carries an answer string', allAns)
const noPrefix = ex ? ex.sets.every((s) => s.questions.every((q) => !/^(Answer|Hence)\s*:/.test(String(q.answer)))) : false
chk('T27 no Answer:/Hence: literal prefix in answers', noPrefix)
const qLong = ex ? ex.sets.every((s) => s.questions.every((q) => q.q.length > 25)) : false
chk('T28 every exercise q substantive (> 25 chars)', qLong)

/* ---------------- solution figures ---------------- */
let solFigs = 0
if (ex) for (const s of ex.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
chk('T29 solution figures >= 3', solFigs >= 3, `${solFigs}`)
const solSvgOk = ex ? ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.includes('<svg') && f.svg.includes('aria-label=') && f.caption.length > 10))) : false
chk('T30 solution figures carry real aria-labelled svg + captions', solSvgOk)

/* ---------------- body figures ---------------- */
const figs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('T31 body figures >= 4', figs.length >= 4, `${figs.length}`)
chk('T32 every body figure aria-labelled', figs.every((f) => f.svg.includes('aria-label=')))
chk('T33 every body figure has viewBox', figs.every((f) => f.svg.includes('viewBox=')))
chk('T34 every body figure role="img"', figs.every((f) => f.svg.includes('role="img"')))
chk('T35 captions plain (no "Figure " prefix)', figs.every((f) => !f.caption.startsWith('Figure ')))
chk('T36 captions substantive (> 30 chars)', figs.every((f) => f.caption.length > 30))
const figNames = ['hin6CBeatArcSvg', 'hin6CPassageSvg', 'hin6CCompressSvg', 'hin6CDisciplineSvg', 'hin6CThirdSvg']
chk('T37 all five planned body builders used', figNames.every((n) => src.includes(`${n}()`)), figNames.filter((n) => !src.includes(`${n}()`)).join(','))

/* ---------------- craft floors ---------------- */
const kinds = lesson.blocks.map((b) => b.kind)
const countK = (k: string): number => kinds.filter((x) => x === k).length
chk('T38 terms >= 1', countK('terms') >= 1, `${countK('terms')}`)
chk('T39 derivation >= 1', countK('derivation') >= 1, `${countK('derivation')}`)
chk('T40 formula >= 1', countK('formula') >= 1, `${countK('formula')}`)
chk('T41 example >= 1', countK('example') >= 1, `${countK('example')}`)
chk('T42 table >= 1', countK('table') >= 1, `${countK('table')}`)
chk('T43 paras >= 12 (prose depth)', countK('para') >= 12, `${countK('para')}`)
chk('T44 headings >= 4', countK('heading') >= 4, `${countK('heading')}`)
chk('T45 lists >= 1', countK('list') >= 1, `${countK('list')}`)
const callouts = lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone)
chk('T46 callouts >= 4', callouts.length >= 4, `${callouts.length}`)
chk('T47 tone definition planted', callouts.includes('definition'))
chk('T48 tone insight planted', callouts.includes('insight'))
chk('T49 tone exam planted', callouts.includes('exam'))

/* ---------------- PIN: the story\u2019s 5 beats ---------------- */
const BEATS = ['आगमन', 'संघर्ष', 'मोड़', 'चरम', 'समापन']
const GLOSSES = ['the arrival', 'the struggle', 'the turn', 'the peak', 'the close']
const tables = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table')
const beatsTable = tables.find((t) => (t.caption ?? '').includes('five-beat table'))
chk('P1 beats table present', beatsTable !== undefined)
chk('P2 beats table has EXACTLY 5 rows in the pinned order', beatsTable !== undefined && beatsTable.rows.length === 5 && JSON.stringify(beatsTable.rows.map((r) => r[0])) === JSON.stringify(BEATS), beatsTable ? `${beatsTable.rows.length} rows` : '')
chk('P3 every beat row glossed (arrival/struggle/turn/peak/close)', beatsTable !== undefined && beatsTable.rows.every((r, i) => (r[1] ?? '').startsWith(GLOSSES[i])))
const beatList = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'list' }> => b.kind === 'list').find((l) => l.items.length === 5 && l.items.some((i) => i.startsWith('(i) आगमन')))
chk('P4 the beats also run as a five-item roman list in order', beatList !== undefined && BEATS.every((b) => beatList!.items.some((i) => i.includes(b))))

/* ---------------- PIN: the precis\u2019s 5 disciplines ---------------- */
const DISCIPLINES = [
  'एक-तिहाई नियम (the one-third length)',
  'मूल क्रम (the author order kept)',
  'उदाहरण-छँटाई (the examples cut)',
  'अपनी आवाज़ नहीं (no own commentary)',
  'अपना शीर्षक (the precis carries its own title)',
]
const discTable = tables.find((t) => (t.caption ?? '').includes('five disciplines'))
chk('P5 disciplines table present', discTable !== undefined)
chk('P6 disciplines table has EXACTLY 5 rows with the pinned glosses', discTable !== undefined && discTable.rows.length === 5 && JSON.stringify(discTable.rows.map((r) => r[0])) === JSON.stringify(DISCIPLINES), discTable ? `${discTable.rows.length} rows` : '')

/* ---------------- PIN: the VERBATIM worked pair ---------------- */
const PASSAGE = ('गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है। बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं। '
  + 'रामू सबसे पहले पहुँचता है, क्योंकि उसे देवरी के पीछे रखी स्लेट खुद धोनी पड़ती है। मास्टर जी डाकघर के कर्मचारी हैं, '
  + 'पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं। आज कक्षा में बात है बारह की संख्या की। '
  + 'रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं। गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है '
  + 'जो खेत में पहली फ़सल के समय आती है। घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। अब पाठ भी घर जाता है।')
const PRECIS = ('घंटी के साथ बच्चे खेतों से आते हैं। मास्टर जी रोज़ दो घंटे पढ़ाता है। '
  + 'आज बारह का पाठ हुआ। गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं। फिर पाठ घर चला गया।')
const pWords = PASSAGE.trim().split(/\s+/).length
const qWords = PRECIS.trim().split(/\s+/).length
chk('P7 the 120-word passage appears byte-exact in the file', src.includes(PASSAGE))
chk('P8 the 40-word précis appears byte-exact in the file', src.includes(PRECIS))
chk('P9 independent recount: passage = 120 words', pWords === 120, `${pWords}`)
chk('P10 independent recount: précis = 40 words', qWords === 40, `${qWords}`)
chk('P11 the one-third rule printed: 120 / 3 = 40 == एक-तिहाई नियम', src.includes('120 / 3 = 40') && src.includes('एक-तिहाई नियम') && 120 / 3 === qWords)
chk('P12 the worked example carries the crisp problem title', lesson.blocks.some((b) => b.kind === 'example' && b.title === 'Precis the 120-word school-bell passage to exactly one-third'))
chk('P13 the honesty label priced: composed drill passage written for this book, no real author, no real exam paper', src.includes('composed drill passage written for this book') && src.includes('no real author') && src.includes('no real exam paper'))

/* ---------------- PIN: the beat map (verbatim quotes only) ---------------- */
const beatMap = tables.find((t) => (t.caption ?? '').includes('beat map'))
chk('P14 beat map table present', beatMap !== undefined)
chk('P15 beat map has EXACTLY 5 rows, word column 24/33/9/37/17', beatMap !== undefined && beatMap.rows.length === 5 && JSON.stringify(beatMap.rows.map((r) => r[2])) === JSON.stringify(['24', '33', '9', '37', '17']), beatMap ? JSON.stringify(beatMap.rows.map((r) => r[2])) : '')
const sentences = PASSAGE.split('।').map((s) => s.trim()).filter(Boolean).map((s) => s + '।')
chk('P16 all 9 passage sentences priced into the beat map (verbatim)', beatMap !== undefined && sentences.every((s) => beatMap.rows.some((r) => (r[1] ?? '').includes(s))))

/* ---------------- PIN: the compression audit (trace, never invent) ---------------- */
const derivs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'derivation' }> => b.kind === 'derivation')
const audit = derivs.find((d) => (d.title ?? '').includes('compression audit'))
chk('P17 the compression audit derivation present', audit !== undefined)
chk('P18 the audit carries a step per précis sentence, each traced home', audit !== undefined && audit.steps.length === 5 && audit.steps.every((s) => s.explanation.includes('keeps')))
const precisSents = PRECIS.split('।').map((s) => s.trim()).filter(Boolean).map((s) => s + '।')
chk('P19 every précis sentence quoted verbatim somewhere in the file', precisSents.every((s) => src.includes(s)))

/* ---------------- PIN: the exam frame (honest, from the registry) ---------------- */
chk('P20 UPSC Paper A frame priced', src.includes('Paper A') && src.includes('300 marks') && src.includes('qualifying 25%'))
chk('P21 Paper A\u2019s five tasks named', src.includes('comprehension, précis, usage-vocabulary, short essay and translation'))
chk('P22 CBSE अपठित गद्यांश frame priced', src.includes('अपठित गद्यांश') && src.includes('exam-style practice, never a real past paper'))

/* ---------------- PIN: the composed drill passages (counts TRUE) ---------------- */
const DRILLS = [
  { body: 'गाय रोज़ सुबह खेत में घास खाती है। दोपहर की धूप में वह छाया में सो जाती है। शाम को गाय घर लौटती है।', n: 24, printed: '24 words, counted', précis: 'सुबह चरने गई। दोपहर सोई। शाम घर लौटी।', pn: 8 },
  { body: 'पतंग आसमान में ऊँची उड़ती है। हवा अचानक तेज़ हो जाती है। डोर काँपती है। बच्चा डोर कसकर खींचता है। पतंग मुड़ती है। फिर वह सलामी देकर नीचे आती है।', n: 30, printed: '30 words, counted', précis: 'पतंग उड़ती है। हवा तेज़ हुई। बच्चा डोर खींचता है।', pn: 10 },
  { body: 'गाँव का कुआँ इस साल सूख गया। महिलाएँ तालाब से पानी लाती हैं। सरपंच गाँव की बैठक बुलाता है। गाँव वाले नहर का रास्ता बनाते हैं। पानी गाँव आता है। तालाब की भीड़ खत्म होती है।', n: 36, printed: '36 words, counted', précis: 'कुआँ सूख गया। महिलाएँ तालाब से लाती हैं। नहर बनी। पानी आया।', pn: 12 },
]
DRILLS.forEach((d, i) => {
  const bc = d.body.trim().split(/\s+/).length
  const pc = d.précis.trim().split(/\s+/).length
  chk(`P23.${i} composed drill ${i + 1}: recount ${bc} == printed ${d.n}, précis recount ${pc} == ${d.pn}`, bc === d.n && pc === d.pn && src.includes(d.body) && src.includes(d.précis) && src.includes(d.printed), `${bc}/${pc}`)
})

/* ---------------- SVG hygiene ---------------- */
const svgCount = (src.match(/<svg /g) ?? []).length
const ariaCount = (src.match(/aria-label="/g) ?? []).length
const roleCount = (src.match(/role="img"/g) ?? []).length
chk('S1 every svg root carries role + aria-label', svgCount === ariaCount && svgCount === roleCount && svgCount >= 9, `${svgCount} svgs, ${ariaCount} aria, ${roleCount} roles`)
chk('S2 no <image> inside svg (no rasters)', !src.includes('<image'))
const textSpans = [...src.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1])
chk('S3 no $ inside svg text nodes', textSpans.every((t) => !t.includes('$')), `${textSpans.length} text nodes`)
chk('S4 no ^ inside svg text nodes', textSpans.every((t) => !t.includes('^')))
chk('S5 no hyphen-minus used as a minus sign in svg text', textSpans.every((t) => !/\s-\s/.test(t)))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const allowed = new Set(['#1c1917', '#166534', '#16a34a', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
const stray = [...new Set(hexes.filter((h) => !allowed.has(h)))]
chk('S6 palette: every hex in the warm vivid set', stray.length === 0, stray.join(','))
const blue = /#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i
chk('S7 no blue/indigo anywhere', !blue.test(src))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('S8 no retired hexes', retired.every((h) => !src.includes(h)))
const haloUses = (src.match(/hin6Chalo/g) ?? []).length
chk('S9 white halo applied broadly (>= 60 uses)', haloUses >= 60, `${haloUses}`)

/* ---------------- escape laws ---------------- */
const stripped = src
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
chk('E1 no carets outside KaTeX fields', (stripped.match(/\^/g) ?? []).length === 0, `${(stripped.match(/\^/g) ?? []).length}`)
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
chk('E2 no lone backslash-letter TeX', lone.length === 0, lone.slice(0, 4).join(' '))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('E3 all unicode escapes well-formed \\uXXXX', badU.length === 0)
const latexFields = [...src.matchAll(/latex:\s*'([^']*)'/g)].map((m) => m[1])
const texOk = latexFields.every((f) => /^(?:[^\\]|\\\\)*$/.test(f))
chk('E4 TeX commands double-backslashed only', latexFields.length >= 2 && texOk, `${latexFields.length} latex fields`)

/* ---------------- Devanagari floor ---------------- */
const dev = (src.match(/[\u0900-\u097F]/g) ?? []).length
chk('D1 Devanagari >= 1500 codepoints', dev >= 1500, `${dev}`)

/* ---------------- id freshness vs the shipped chapters ---------------- */
for (const n of ['01', '02', '03', '04', '05']) {
  const shipped = readFileSync(`${HERE}/../../../src/data/library/books/languages/hindi/ch-${n}.ts`, 'utf-8')
  chk(`D2 id unused in shipped ch-${n}`, !shipped.includes(`'${id}'`))
}

/* ---------------- pinned words present verbatim ---------------- */
const PINNED = [
  'आगमन (the arrival)', 'संघर्ष (the struggle)', 'मोड़ (the turn)', 'चरम (the peak)', 'समापन (the close)',
  'एक-तिहाई नियम (the one-third length)', 'मूल क्रम (the author order kept)', 'उदाहरण-छँटाई (the examples cut)',
  'अपनी आवाज़ नहीं (no own commentary)', 'अपना शीर्षक (the precis carries its own title)',
  'सारलेखन', 'the one-third rule', 'composed drill passage written for this book', 'कहानी के पाँच चरण',
]
PINNED.forEach((w, i) => chk(`W.${i} pinned string "${w.slice(0, 18)}" present`, src.includes(w)))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) {
  console.log('FAILED CHECKS:')
  for (const f of fails) console.log(`  - ${f}`)
  process.exit(1)
}
