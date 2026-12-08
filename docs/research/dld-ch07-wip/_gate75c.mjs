import { execSync } from 'node:child_process'
import { mkdtempSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'p75c-'))
execSync(
  'node /home/z/my-project/node_modules/.bin/tsc --target es2020 --module esnext --moduleResolution bundler --outDir ' +
    dir +
    ' part-dld75-c.ts'
)
const jsFile = join(dir, 'docs', 'research', 'dld-ch07-wip', 'part-dld75-c.js')
const m = await import('file://' + jsFile)

const wt = m.dld75WordtimeSvg()
const fl = m.dld75FreqLadderSvg()
for (const [name, svg] of [
  ['wordtime', wt],
  ['freqladder', fl],
]) {
  console.log(
    name,
    '| len', svg.length,
    '| NaN/undefined:', /NaN|undefined/.test(svg),
    '| ends </svg>:', svg.trim().endsWith('</svg>'),
    '| texts:', (svg.match(/<text/g) || []).length,
    '| circles:', (svg.match(/<circle/g) || []).length
  )
  const xs = [...svg.matchAll(/<text x="(-?[\d.]+)"/g)].map((t) => Number(t[1]))
  const ys = [...svg.matchAll(/<text[^>]* y="(-?[\d.]+)"/g)].map((t) => Number(t[1]))
  console.log('   text x range', Math.min(...xs), '..', Math.max(...xs), '| y range', Math.min(...ys), '..', Math.max(...ys))
}

console.log('blocks75c length:', m.blocks75c.length)
const quiz = m.blocks75c.find((b) => b.kind === 'quiz')
console.log('quiz items:', quiz.items.length, '| answers:', quiz.items.map((i) => i.answer).join(','), '| opt counts:', quiz.items.map((i) => i.options.length).join(','))
const ex = m.blocks75c.find((b) => b.kind === 'exercises')
const qs = ex.sets.flatMap((s) => s.questions)
console.log('exercise questions:', qs.length, '| per set:', ex.sets.map((s) => s.questions.length).join(','), '| sets:', ex.sets.map((s) => s.level).join(','), '| with figures:', qs.filter((q) => q.figures).length, '| min solution steps:', Math.min(...qs.map((q) => q.solution.length)))
console.log('kinds:', m.blocks75c.map((b) => b.kind).join(','))
