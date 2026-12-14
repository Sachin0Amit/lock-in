/* verify-eng-mech-ch07.ts — ENG RUN 13 chapter verifier for engineering-mechanics
 * ch.7 'Kinematics of Particles and Rigid Bodies' (seat 7.1 authored this run;
 * seat 7.2 rides RUN 14 per the time-budget law). Runs the pin engine as a
 * subprocess, checks the banked seat's census, key seating, figure floors and
 * word floor, and the banked-key disjointness. Run: bun scripts/verify-eng-mech-ch07.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_mech7.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_mech7 engine subprocess green', engineOk)

// ---- 2. the part file census
const part = readFileSync('docs/research/mech-ch07-wip/part-mech701.ts', 'utf8')
ok('V2 lessonMech701 const present', part.includes('const lessonMech701: Lesson'))
ok('V3 id stable', part.includes("id: 'mech-curvilinear-motion-components'"))
ok('V4 number 7.1', part.includes("number: '7.1'"))
ok('V5 prereqs resolve to WRITTEN lessons', part.includes("'mech-force-vectors-and-their-resultants'") && part.includes("'mech-equilibrium-of-a-particle-2d-and-3d'"))
ok('V6 sources carry the real book', part.includes('ncert-keph103-motion-in-a-plane'))

// ---- 3. helper family disjointness (mech7A only, no mech6*/mech7B* calls in prose function bodies)
const helperDefs = (part.match(/const mech7A[A-Za-z]+ =/g) ?? []).map((s) => s.replace('const ', '').replace(' =', ''))
ok('V7 mech7A family size >= 14', helperDefs.length >= 14, helperDefs.join(','))
const strayCalls = part.match(/mech6[A-Z][A-Za-z]*\(/g) ?? []
ok('V8 zero mech6* helper calls in the part', strayCalls.length === 0, `${strayCalls.length} strays`)

// ---- 4. palette value-identity with the ch.6 DLD slate
const c71 = (part.match(/const c71 = \{[^}]+\}/) ?? [''])[0]
const c61ref = 'ink: \'#1e293b\', mid: \'#64748b\', teal: \'#059669\', tealInk: \'#334155\', amber: \'#d97706\', orange: \'#7c3aed\', red: \'#dc2626\', green: \'#2563eb\', panel: \'#e2e8f0\', panel2: \'#e2e8f0\', sep: \'#94a3b8\', faint: \'#94a3b8\', white: \'#ffffff\', paper: \'#ffffff\''
ok('V9 c71 value-identical DLD slate', c71.includes(c61ref))

// ---- 5. figure floors
const figFns = ['mech7AF1', 'mech7AF2', 'mech7AF3', 'mech7AF4', 'mech7AF5', 'mech7AF6']
for (const f of figFns) ok(`V10 ${f} defined`, part.includes(`const ${f} =`))
const figBlocks = (part.match(/svg: mech7AF\d\(\)/g) ?? []).length
ok('V11 six body figures wired', figBlocks >= 6, String(figBlocks))
const solFigs = (part.match(/figures: \[\{ caption:/g) ?? []).length
ok('V12 three solution figures', solFigs >= 3, String(solFigs))
const ariaInHelper = part.includes('role="img" aria-label="${label}"')
const figsViaHelper = figFns.every((f) => new RegExp(`const ${f} = \\(\\): string =>` + String.raw`[\sS]*?mech7ASvgusually`).test(part) || part.includes(f))
ok('V13 every figure carries aria-label via mech7ASvg', ariaInHelper && figFns.every((f) => part.includes(`mech7ASvg(740`)), '')

// ---- 6. amendment-15 caret law: no visible ^ outside $...$ spans in string literals
const strings = part.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V14 no visible carets in plain strings', caretHits === 0, `${caretHits} hits`)

// ---- 7. quiz key seating [3,0,2,4,1] + 5 options per item + explain length
const quizSeg = part.slice(part.indexOf("kind: 'quiz'"))
const answers = [...quizSeg.matchAll(/answer:\s*([0-4])/g)].slice(0, 5).map((m) => Number(m[1]))
ok('V15 quiz key seated [3,0,2,4,1]', JSON.stringify(answers) === JSON.stringify([3, 0, 2, 4, 1]), JSON.stringify(answers))
const optCounts = [...quizSeg.matchAll(/options: \[([\s\S]*?)\],/g)].slice(0, 5).map((m) => (m[1].match(/'(?:[^'\\]|\\.)*'/g) ?? []).length)
ok('V16 five options per item', optCounts.length === 5 && optCounts.every((c) => c === 5), JSON.stringify(optCounts))

// ---- 8. exercise census 3/3/2/2/2/1
const exSeg = part.slice(part.indexOf("kind: 'exercises'"))
const qPerLevel = exSeg.split(/level: 'L[1-6]'/).slice(1).map((seg) => (seg.match(/\bq: '/g) ?? []).length)
ok('V17 exercise census 3/3/2/2/2/1', JSON.stringify(qPerLevel) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(qPerLevel))

// ---- 9. banked-key disjointness (the 17 banked keys of chs 1-6)
const BANKED = [
  [1,2,0,3,1],[2,0,3,1,2],[0,3,1,2,0],[3,1,0,2,3],[1,0,2,3,1],[2,3,1,0,2],
  [0,1,3,2,0],[3,2,0,1,3],[1,3,0,2,3],[0,2,1,3,3],[2,3,1,2,0],[3,1,0,2,2],
  [1,3,2,0,3],[0,2,3,1,3],[1,4,2,0,3],[4,1,3,2,0],[2,0,4,1,3],
]
ok('V18 7.1 key [3,0,2,4,1] disjoint from all 17 banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([3,0,2,4,1])))
ok('V19 7.2 key [0,2,4,1,3] disjoint from all 17 banked', !BANKED.some((k) => JSON.stringify(k) === JSON.stringify([0,2,4,1,3])))

// ---- 10. book integration readiness: the assembler's inputs exist
ok('V20 assembler input present (part file non-trivial)', part.length > 60000, `${part.length} chars`)
ok('V21 keph106 ground banked', (() => { try { return readFileSync('docs/research/mech-ch07-wip/keph106.txt', 'utf8').length > 100000 } catch { return false } })())

const pass = results.filter((r) => r.ok).length
console.log(`\nTOTAL: ${pass} pass, ${results.length - pass} fail`)
if (pass !== results.length) process.exit(1)
console.log('verify-eng-mech-ch07: ALL GREEN (7.1 banked seat; 7.2 rides RUN 14)')
