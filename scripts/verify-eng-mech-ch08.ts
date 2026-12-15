/* verify-eng-mech-ch08.ts — ENG RUN 15 chapter verifier for engineering-mechanics
 * ch.8 'Kinetics: Force and Acceleration' (both seats authored via
 * orchestrator-writes after the 7th+8th empty swarm deaths). Runs the pin
 * engine as a subprocess, checks both seats' censuses, key seating, figure
 * floors, word floors and the banked-key disjointness. Run:
 * bun scripts/verify-eng-mech-ch08.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import { lessonMech801 } from '../docs/research/mech-ch08-wip/part-mech801'
import { lessonMech802 } from '../docs/research/mech-ch08-wip/part-mech802'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_mech8.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_mech8 engine subprocess green', engineOk)

// ---- 2. the part file census (seat 8.1)
const part = readFileSync('docs/research/mech-ch08-wip/part-mech801.ts', 'utf8')
ok('V2 lessonMech801 const present', part.includes('const lessonMech801: Lesson'))
ok('V3 id stable', part.includes("id: 'mech-kinetic-diagram-free-body'"))
ok('V4 number 8.1', part.includes("number: '8.1'"))
ok('V5 prereqs resolve to WRITTEN lessons', part.includes("'mech-curvilinear-motion-components'") && part.includes("'mech-general-plane-motion-velocity'"))
ok('V6 sources carry the real books', part.includes('ncert-keph104-laws-of-motion') && part.includes('ncert-keph106-particles-rotation'))

// ---- 3. helper family disjointness (mech8A only, no mech7A*/mech7B*/mech6* calls)
const helperDefs = (part.match(/const mech8A[A-Za-z]+ =/g) ?? []).map((s) => s.replace('const ', '').replace(' =', ''))
ok('V7 mech8A family size >= 14', helperDefs.length >= 14, helperDefs.join(','))
const strayCalls = (part.match(/mech7[A-B][A-Za-z]*\(|mech6[A-Z][A-Za-z]*\(|mech8B[A-Za-z]+\(/g) ?? [])
ok('V8 zero foreign helper calls in part-mech801', strayCalls.length === 0, `${strayCalls.length} strays`)

// ---- 4. palette value-identity with the DLD slate
const c81 = (part.match(/const c81 = \{[^}]+\}/) ?? [''])[0]
const DLDREF = 'ink: \'#1e293b\', mid: \'#64748b\', teal: \'#059669\', tealInk: \'#334155\', amber: \'#d97706\', orange: \'#7c3aed\', red: \'#dc2626\', green: \'#2563eb\', panel: \'#e2e8f0\', panel2: \'#e2e8f0\', sep: \'#94a3b8\', faint: \'#94a3b8\', white: \'#ffffff\', paper: \'#ffffff\''
ok('V9 c81 value-identical DLD slate', c81.includes(DLDREF))

// ---- 5. figure floors (seat 8.1)
const figFns = ['mech8AF1', 'mech8AF2', 'mech8AF3', 'mech8AF4', 'mech8AF5', 'mech8AF6']
for (const f of figFns) ok(`V10 ${f} defined`, part.includes(`const ${f} =`))
const figBlocks = (part.match(/svg: mech8AF\d\(\)/g) ?? []).length
ok('V11 six body figures wired in 8.1', figBlocks >= 6, String(figBlocks))
const solFigs = (part.match(/figures: \[\{ caption:/g) ?? []).length
ok('V12 solution figures in 8.1 (L3-1, L3-2)', solFigs >= 2, String(solFigs))
ok('V13 every 8.1 figure carries aria-label via mech8ASvg(740', (part.match(/mech8ASvg\(740/g) ?? []).length >= 8, String((part.match(/mech8ASvg\(740/g) ?? []).length))

// ---- 6. amendment-15 caret law: no visible ^ outside $...$ spans in string literals
const strings = part.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V14 no visible carets in 8.1 plain strings', caretHits === 0, `${caretHits} hits`)

// ---- 7. quiz key seating [0,0,1,1,4] + 5 options per item + explain length
const quizSeg = part.slice(part.indexOf("kind: 'quiz'"))
const answers = [...quizSeg.matchAll(/answer:\s*([0-4])/g)].slice(0, 5).map((m) => Number(m[1]))
ok('V15 8.1 quiz key seated [0,0,1,1,4]', JSON.stringify(answers) === JSON.stringify([0, 0, 1, 1, 4]), JSON.stringify(answers))
const optCounts = [...quizSeg.matchAll(/options: \[([\s\S]*?)\],/g)].slice(0, 5).map((m) => (m[1].match(/'(?:[^'\\]|\\.)*'/g) ?? []).length)
ok('V16 five options per 8.1 item', optCounts.length === 5 && optCounts.every((c) => c === 5), JSON.stringify(optCounts))

// ---- 8. exercise census 3/3/2/2/2/1 (seat 8.1)
const exSeg = part.slice(part.indexOf("kind: 'exercises'"))
const qPerLevel = exSeg.split(/\{ level: 'L[1-6]'/).slice(1).map((seg) => (seg.match(/\bq: '/g) ?? []).length)
ok('V17 8.1 exercise census 3/3/2/2/2/1', JSON.stringify(qPerLevel) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(qPerLevel))

// ---- 9. banked-key disjointness (the 21 banked keys of chs 1-7)
const BANKED = [
  [1,2,0,3,1],[2,0,3,1,2],[0,3,1,2,0],[3,1,0,2,3],[1,0,2,3,1],[2,3,1,0,2],
  [0,1,3,2,0],[3,2,0,1,3],[1,3,0,2,3],[2,0,3,1,3],[0,2,1,3,3],[3,1,2,0,3],
  [2,3,1,2,0],[3,1,0,2,2],[1,3,2,0,3],[0,2,3,1,3],[1,4,2,0,3],[4,1,3,2,0],
  [2,0,4,1,3],[3,0,2,4,1],[0,2,4,1,3],
]
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
ok('V18 8.1 key [0,0,1,1,4] disjoint from all 21 banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([0,0,1,1,4])))
ok('V19 8.1 key min spread vs banked >= 3', spread([0,0,1,1,4], BANKED) >= 3, String(spread([0,0,1,1,4], BANKED)))

// ---- 10. book integration readiness
ok('V20 assembler input present (part-mech801 non-trivial)', part.length > 60000, `${part.length} chars`)
ok('V21 keph104 ground banked', (() => { try { return readFileSync('docs/research/mech-ch08-wip/keph104-laws-of-motion.txt', 'utf8').length > 50000 } catch { return false } })())
ok('V21b keph106 ground banked', (() => { try { return readFileSync('docs/research/mech-ch08-wip/keph106.txt', 'utf8').length > 100000 } catch { return false } })())

// ---- 11. seat 8.2 census
const part2 = readFileSync('docs/research/mech-ch08-wip/part-mech802.ts', 'utf8')
ok('V22 lessonMech802 const present', part2.includes('const lessonMech802: Lesson'))
ok('V23 id stable', part2.includes("id: 'mech-angular-momentum-gyroscopic-glimpse'"))
ok('V24 number 8.2', part2.includes("number: '8.2'"))
ok('V25 prereqs resolve (8.1 + ch.7 written)', part2.includes("'mech-kinetic-diagram-free-body'") && part2.includes("'mech-general-plane-motion-velocity'"))
ok('V26 sources carry the real books', part2.includes('ncert-keph106-particles-rotation') && part2.includes('ncert-keph104-laws-of-motion'))

// ---- 12. helper family disjointness for seat 8.2
const helperDefs2 = (part2.match(/const mech8B[A-Za-z]+ =/g) ?? []).map((s) => s.replace('const ', '').replace(' =', ''))
ok('V27 mech8B family size >= 14', helperDefs2.length >= 14, helperDefs2.join(','))
const strayCalls2 = (part2.match(/mech7[A-B][A-Za-z]*\(|mech6[A-Z][A-Za-z]*\(|mech8A[A-Z][A-Za-z]*\(/g) ?? []).length
ok('V28 zero foreign helper calls in part-mech802', strayCalls2 === 0, `${strayCalls2} strays`)

// ---- 13. palette value-identity for c82 (and c81 == c82 across seats)
const c82 = (part2.match(/const c82 = \{[^}]+\}/) ?? [''])[0]
ok('V29 c82 value-identical DLD slate', c82.includes(DLDREF))
ok('V30 c81 == c82 across the seats (same palette object text)', c81.includes(DLDREF) && c82.includes(DLDREF))

// ---- 14. figure floors for seat 8.2
const figFns2 = ['mech8BF1', 'mech8BF2', 'mech8BF3', 'mech8BF4', 'mech8BF5', 'mech8BF6']
for (const f of figFns2) ok(`V31 ${f} defined`, part2.includes(`const ${f} =`))
const figBlocks2 = (part2.match(/svg: mech8BF\d\(\)/g) ?? []).length
ok('V32 six body figures wired in 8.2', figBlocks2 >= 6, String(figBlocks2))
const solFigs2 = (part2.match(/figures: \[\{ caption:/g) ?? []).length
ok('V33 solution figures in 8.2 (L3-2, L4-2, L5-1)', solFigs2 >= 2, String(solFigs2))
ok('V34 every 8.2 figure carries aria-label via mech8BSvg(740', (part2.match(/mech8BSvg\(740/g) ?? []).length >= 8, String((part2.match(/mech8BSvg\(740/g) ?? []).length))

// ---- 15. amendment-15 caret law on 8.2
const strings2 = part2.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits2 = 0
for (const s of strings2) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits2++
}
ok('V35 no visible carets in 8.2 plain strings', caretHits2 === 0, `${caretHits2} hits`)

// ---- 16. quiz key seating [0,0,2,2,3] + 5 options for 8.2
const quizSeg2 = part2.slice(part2.indexOf("kind: 'quiz'"))
const answers2 = [...quizSeg2.matchAll(/answer:\s*([0-4])/g)].slice(0, 5).map((m) => Number(m[1]))
ok('V36 8.2 quiz key seated [0,0,2,2,3]', JSON.stringify(answers2) === JSON.stringify([0, 0, 2, 2, 3]), JSON.stringify(answers2))
const optCounts2 = [...quizSeg2.matchAll(/options: \[([\s\S]*?)\],/g)].slice(0, 5).map((m) => (m[1].match(/'(?:[^'\\]|\\.)*'/g) ?? []).length)
ok('V37 five options per 8.2 item', optCounts2.length === 5 && optCounts2.every((c) => c === 5), JSON.stringify(optCounts2))

// ---- 17. exercise census 3/3/2/2/2/1 for 8.2
const exSeg2 = part2.slice(part2.indexOf("kind: 'exercises'"))
const qPerLevel2 = exSeg2.split(/\{ level: 'L[1-6]'/).slice(1).map((seg) => (seg.match(/\bq: '/g) ?? []).length)
ok('V38 8.2 exercise census 3/3/2/2/2/1', JSON.stringify(qPerLevel2) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(qPerLevel2))

// ---- 18. the word floors on both seats via the real counter
const words81 = countLessonWords(lessonMech801)
ok('V39 seat 8.1 word floor >= 6000', words81 >= 6000, String(words81))
const words82 = countLessonWords(lessonMech802)
ok('V40 seat 8.2 word floor >= 6000', words82 >= 6000, String(words82))

// ---- 19. assembler input readiness + cross-seat key spread
ok('V41 assembler input present (part-mech802 non-trivial)', part2.length > 60000, `${part2.length} chars`)
ok('V42 8.1/8.2 key spread >= 3', [0,0,1,1,4].reduce((n, v, i) => n + (v === [0,0,2,2,3][i] ? 0 : 1), 0) >= 3)
ok('V43 8.2 key disjoint from banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([0,0,2,2,3])))
ok('V44 8.2 key min spread vs banked >= 3', spread([0,0,2,2,3], BANKED) >= 3, String(spread([0,0,2,2,3], BANKED)))

// ---- 20. the assembled ch-08.ts exists with both lessons
const ch08 = (() => { try { return readFileSync('src/data/library/books/engineering/engineering-mechanics/ch-08.ts', 'utf8') } catch { return '' } })()
ok('V45 ch-08.ts assembled with both lessons', ch08.includes('lessonMech801') && ch08.includes('lessonMech802') && ch08.includes("status: 'complete'"))
const book = (() => { try { return readFileSync('src/data/library/books/engineering/engineering-mechanics/book.ts', 'utf8') } catch { return '' } })()
ok('V46 book.ts chapter8 swapped in', book.includes("from './ch-08'") && book.includes('  chapter8,\n'))

const pass = results.filter((r) => r.ok).length
console.log(`\nTOTAL: ${pass} pass, ${results.length - pass} fail`)
if (pass !== results.length) process.exit(1)
console.log('verify-eng-mech-ch08: ALL GREEN (both seats banked; chapter closed)')
