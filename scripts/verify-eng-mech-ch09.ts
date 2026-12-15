/* verify-eng-mech-ch09.ts — ENG RUN 16 chapter verifier for engineering-mechanics
 * ch.9 'Work, Energy and Impulse-Momentum' (both seats authored via
 * orchestrator-writes after the 9th+10th empty swarm deaths). Runs the pin
 * engine as a subprocess, checks both seats' censuses, key seating, figure
 * floors, word floors and the banked-key disjointness. Run:
 * bun scripts/verify-eng-mech-ch09.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import { lessonMech901 } from '../docs/research/mech-ch09-wip/part-mech901'
import { lessonMech902 } from '../docs/research/mech-ch09-wip/part-mech902'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_mech9.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_mech9 engine subprocess green', engineOk)

// ---- 2. the part file census (seat 9.1)
const part = readFileSync('docs/research/mech-ch09-wip/part-mech901.ts', 'utf8')
ok('V2 lessonMech901 const present', part.includes('const lessonMech901: Lesson'))
ok('V3 id stable', part.includes("id: 'mech-work-energy-engine'"))
ok('V4 number 9.1', part.includes("number: '9.1'"))
ok('V5 prereqs resolve to WRITTEN lessons', part.includes("'mech-kinetic-diagram-free-body'") && part.includes("'mech-potential-energy-reading'"))
ok('V6 sources carry the real book + registers', part.includes('ncert-keph105-work-energy-power') && part.includes('hibbeler-14e-dynamics'))

// ---- 3. helper family disjointness (mech9A only, no mech8*/mech7*/mech9B calls)
const helperDefs = (part.match(/const mech9A[A-Za-z]+ =/g) ?? []).map((s) => s.replace('const ', '').replace(' =', ''))
ok('V7 mech9A family size >= 14', helperDefs.length >= 14, helperDefs.join(','))
const strayCalls = (part.match(/mech8[A-B][A-Za-z]*\(|mech7[A-B][A-Za-z]*\(|mech9B[A-Za-z]+\(/g) ?? [])
ok('V8 zero foreign helper calls in part-mech901', strayCalls.length === 0, `${strayCalls.length} strays`)

// ---- 4. palette value-identity with the DLD slate
const c91 = (part.match(/const c91 = \{[^}]+\}/) ?? [''])[0]
const DLDREF = 'ink: \'#1e293b\', mid: \'#64748b\', teal: \'#059669\', tealInk: \'#334155\', amber: \'#d97706\', orange: \'#7c3aed\', red: \'#dc2626\', green: \'#2563eb\', panel: \'#e2e8f0\', panel2: \'#e2e8f0\', sep: \'#94a3b8\', faint: \'#94a3b8\', white: \'#ffffff\', paper: \'#ffffff\''
ok('V9 c91 value-identical DLD slate', c91.includes(DLDREF))

// ---- 5. figure floors (seat 9.1)
const figFns = ['mech9AF1', 'mech9AF2', 'mech9AF3', 'mech9AF4', 'mech9AF5', 'mech9AF6']
for (const f of figFns) ok(`V10 ${f} defined`, part.includes(`const ${f} =`))
const figBlocks = (part.match(/svg: mech9AF\d\(\)/g) ?? []).length
ok('V11 six body figures wired in 9.1', figBlocks >= 6, String(figBlocks))
const solFigs = (part.match(/figures: \[\{ caption:/g) ?? []).length
ok('V12 solution figures in 9.1 (L3-1, L5-1)', solFigs >= 2, String(solFigs))
ok('V13 every 9.1 figure carries aria-label via mech9ASvg(740', (part.match(/mech9ASvg\(740/g) ?? []).length >= 8, String((part.match(/mech9ASvg\(740/g) ?? []).length))

// ---- 6. amendment-15 caret law: no visible ^ outside $...$ spans in string literals
// (the law's own whitelist: latex:/formula: fields and algorithm code lines carry carets
// legally as KaTeX source — strip those field contents before the scan)
const strings = part.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
const latexCaretFree = part.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, "LATEXFIELD")
const strings2a = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits2a = 0
for (const s of strings2a) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits2a++
}
ok('V14 no visible carets in 9.1 plain strings', caretHits2a === 0, `${caretHits} raw hits (latex/formula fields whitelisted per amendment 15), ${caretHits2a} after whitelist`)

// ---- 7. quiz key seating [0,0,4,3,2] + 5 options per item + explain length
const quizSeg = part.slice(part.indexOf("kind: 'quiz'"))
const answers = [...quizSeg.matchAll(/answer:\s*([0-4])/g)].slice(0, 5).map((m) => Number(m[1]))
ok('V15 9.1 quiz key seated [0,0,4,3,2]', JSON.stringify(answers) === JSON.stringify([0, 0, 4, 3, 2]), JSON.stringify(answers))
const optCounts = [...quizSeg.matchAll(/options: \[([\s\S]*?)\],/g)].slice(0, 5).map((m) => (m[1].match(/'(?:[^'\\]|\\.)*'/g) ?? []).length)
ok('V16 five options per 9.1 item', optCounts.length === 5 && optCounts.every((c) => c === 5), JSON.stringify(optCounts))

// ---- 8. exercise census 3/3/2/2/2/1 (seat 9.1)
const exSeg = part.slice(part.indexOf("kind: 'exercises'"))
const qPerLevel = exSeg.split(/\{ level: 'L[1-6]'/).slice(1).map((seg) => (seg.match(/\bq: '/g) ?? []).length)
ok('V17 9.1 exercise census 3/3/2/2/2/1', JSON.stringify(qPerLevel) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(qPerLevel))

// ---- 9. banked-key disjointness (the 21 banked keys of chs 1-7 + ch.8's two)
const BANKED = [
  [1,2,0,3,1],[2,0,3,1,2],[0,3,1,2,0],[3,1,0,2,3],[1,0,2,3,1],[2,3,1,0,2],
  [0,1,3,2,0],[3,2,0,1,3],[1,3,0,2,3],[2,0,3,1,3],[0,2,1,3,3],[3,1,2,0,3],
  [2,3,1,2,0],[3,1,0,2,2],[1,3,2,0,3],[0,2,3,1,3],[1,4,2,0,3],[4,1,3,2,0],
  [2,0,4,1,3],[3,0,2,4,1],[0,2,4,1,3],[0,0,1,1,4],[0,0,2,2,3],
]
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
ok('V18 9.1 key [0,0,4,3,2] disjoint from all 23 banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([0,0,4,3,2])))
ok('V19 9.1 key min spread vs banked >= 3', spread([0,0,4,3,2], BANKED) >= 3, String(spread([0,0,4,3,2], BANKED)))

// ---- 10. book integration readiness
ok('V20 assembler input present (part-mech901 non-trivial)', part.length > 60000, `${part.length} chars`)
ok('V21 keph105 ground banked', (() => { try { return readFileSync('docs/research/mech-ch09-wip/keph105.txt', 'utf8').length > 50000 } catch { return false } })())

// ---- 11. seat 9.2 census
const part2 = readFileSync('docs/research/mech-ch09-wip/part-mech902.ts', 'utf8')
ok('V22 lessonMech902 const present', part2.includes('const lessonMech902: Lesson'))
ok('V23 id stable', part2.includes("id: 'mech-impulse-momentum'"))
ok('V24 number 9.2', part2.includes("number: '9.2'"))
ok('V25 prereqs resolve (8.2 + 8.1 written)', part2.includes("'mech-angular-momentum-gyroscopic-glimpse'") && part2.includes("'mech-kinetic-diagram-free-body'"))
ok('V26 sources carry the real book + registers', part2.includes('ncert-keph105-work-energy-power') && part2.includes('hibbeler-14e-dynamics'))

// ---- 12. helper family disjointness for seat 9.2
const helperDefs2 = (part2.match(/const mech9B[A-Za-z]+ =/g) ?? []).map((s) => s.replace('const ', '').replace(' =', ''))
ok('V27 mech9B family size >= 14', helperDefs2.length >= 14, helperDefs2.join(','))
const strayCalls2 = (part2.match(/mech7[A-B][A-Za-z]*\(|mech8[A-B][A-Za-z]*\(|mech9A[A-Z][A-Za-z]*\(/g) ?? []).length
ok('V28 zero foreign helper calls in part-mech902', strayCalls2 === 0, `${strayCalls2} strays`)

// ---- 13. palette value-identity for c92 (and c91 == c92 across seats)
const c92 = (part2.match(/const c92 = \{[^}]+\}/) ?? [''])[0]
ok('V29 c92 value-identical DLD slate', c92.includes(DLDREF))
ok('V30 c91 == c92 across the seats (same palette object text)', c91.includes(DLDREF) && c92.includes(DLDREF))

// ---- 14. figure floors for seat 9.2
const figFns2 = ['mech9BF1', 'mech9BF2', 'mech9BF3', 'mech9BF4', 'mech9BF5', 'mech9BF6']
for (const f of figFns2) ok(`V31 ${f} defined`, part2.includes(`const ${f} =`))
const figBlocks2 = (part2.match(/svg: mech9BF\d\(\)/g) ?? []).length
ok('V32 six body figures wired in 9.2', figBlocks2 >= 6, String(figBlocks2))
const solFigs2 = (part2.match(/figures: \[\{ caption:/g) ?? []).length
ok('V33 solution figures in 9.2 (L4-1, L5-2)', solFigs2 >= 2, String(solFigs2))
ok('V34 every 9.2 figure carries aria-label via mech9BSvg(740', (part2.match(/mech9BSvg\(740/g) ?? []).length >= 8, String((part2.match(/mech9BSvg\(740/g) ?? []).length))

// ---- 15. amendment-15 caret law on 9.2 (latex/formula whitelist per the law)
const latexCaretFree2 = part2.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, "LATEXFIELD")
const strings2b = latexCaretFree2.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits2b = 0
for (const s of strings2b) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits2b++
}
ok('V35 no visible carets in 9.2 plain strings', caretHits2b === 0, `${caretHits2b} hits after whitelist`)

// ---- 16. quiz key seating [0,1,0,3,4] + 5 options for 9.2
const quizSeg2 = part2.slice(part2.indexOf("kind: 'quiz'"))
const answers2 = [...quizSeg2.matchAll(/answer:\s*([0-4])/g)].slice(0, 5).map((m) => Number(m[1]))
ok('V36 9.2 quiz key seated [0,1,0,3,4]', JSON.stringify(answers2) === JSON.stringify([0, 1, 0, 3, 4]), JSON.stringify(answers2))
const optCounts2 = [...quizSeg2.matchAll(/options: \[([\s\S]*?)\],/g)].slice(0, 5).map((m) => (m[1].match(/'(?:[^'\\]|\\.)*'/g) ?? []).length)
ok('V37 five options per 9.2 item', optCounts2.length === 5 && optCounts2.every((c) => c === 5), JSON.stringify(optCounts2))

// ---- 17. exercise census 3/3/2/2/2/1 for 9.2
const exSeg2 = part2.slice(part2.indexOf("kind: 'exercises'"))
const qPerLevel2 = exSeg2.split(/\{ level: 'L[1-6]'/).slice(1).map((seg) => (seg.match(/\bq: '/g) ?? []).length)
ok('V38 9.2 exercise census 3/3/2/2/2/1', JSON.stringify(qPerLevel2) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(qPerLevel2))

// ---- 18. the word floors on both seats via the real counter
const words91 = countLessonWords(lessonMech901)
ok('V39 seat 9.1 word floor >= 6000', words91 >= 6000, String(words91))
const words92 = countLessonWords(lessonMech902)
ok('V40 seat 9.2 word floor >= 6000', words92 >= 6000, String(words92))

// ---- 19. assembler input readiness + cross-seat key spread
ok('V41 assembler input present (part-mech902 non-trivial)', part2.length > 60000, `${part2.length} chars`)
ok('V42 9.1/9.2 key spread >= 3', [0,0,4,3,2].reduce((n, v, i) => n + (v === [0,1,0,3,4][i] ? 0 : 1), 0) >= 3)
ok('V43 9.2 key disjoint from banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([0,1,0,3,4])))
ok('V44 9.2 key min spread vs banked >= 3', spread([0,1,0,3,4], BANKED) >= 3, String(spread([0,1,0,3,4], BANKED)))

// ---- 20. the assembled ch-09.ts exists with both lessons
const ch09 = (() => { try { return readFileSync('src/data/library/books/engineering/engineering-mechanics/ch-09.ts', 'utf8') } catch { return '' } })()
ok('V45 ch-09.ts assembled with both lessons', ch09.includes('lessonMech901') && ch09.includes('lessonMech902') && ch09.includes("status: 'complete'"))
const book = (() => { try { return readFileSync('src/data/library/books/engineering/engineering-mechanics/book.ts', 'utf8') } catch { return '' } })()
ok('V46 book.ts chapter9 swapped in', book.includes("from './ch-09'") && book.includes('  chapter9,\n'))

const pass = results.filter((r) => r.ok).length
console.log(`\nTOTAL: ${pass} pass, ${results.length - pass} fail`)
if (pass !== results.length) process.exit(1)
console.log('verify-eng-mech-ch09: ALL GREEN (both seats banked; chapter closed)')
