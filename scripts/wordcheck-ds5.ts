import { readFileSync, writeFileSync, existsSync } from 'fs'
const seats = ['51', '52', '53', '54', '55', '56', '5R']
let missing = 0
for (const s of seats) {
  const files = ['a', 'b', 'c'].map((p) => `/home/z/my-project/lock-in/docs/research/ds-ch05-wip/part-ds${s}-${p}.ts`)
  if (!files.every((f) => existsSync(f))) { missing++; continue }
  let src = `import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'\n`
  for (const f of files) {
    const t = readFileSync(f, 'utf8')
      .replace(/^import type \{[^}]*\} from '.*types'\s*\n/m, '')
    src += t + '\n'
  }
  src += `const lesson = { id: 'x', number: 'x', title: 'x', concepts: [], objectives: [], prerequisites: [], sources: [], blocks: [...blocks${s}a, ...blocks${s}b, ...blocks${s}c] } as any\nconsole.log('${s}', countLessonWords(lesson))\n`
  writeFileSync(`/tmp/ds5seat-${s}.ts`, src)
  await import(`/tmp/ds5seat-${s}.ts`)
}
if (missing > 0) console.log(`(${missing} seat(s) not yet written — skipped)`)
