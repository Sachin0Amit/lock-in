import { readFileSync, writeFileSync } from 'fs'
const seats = ['31','32','33','34','35','36','37','3R']
for (const s of seats) {
  let src = `import { countLessonWords } from '/home/z/my-project/src/data/library/types'\n`
  for (const p of ['a','b','c']) {
    const t = readFileSync(`/home/z/my-project/docs/research/db-ch03-wip/part-db${s}-${p}.ts`, 'utf8')
      .replace(/^import type \{[^}]*\} from '.*types'\s*\n/m, '')
    src += t + '\n'
  }
  src += `const lesson = { id: 'x', number: 'x', title: 'x', concepts: [], objectives: [], prerequisites: [], sources: [], blocks: [...blocks${s}a, ...blocks${s}b, ...blocks${s}c] } as any\nconsole.log('${s}', countLessonWords(lesson))\n`
  writeFileSync(`/tmp/db3seat-${s}.ts`, src)
  const m = await import(`/tmp/db3seat-${s}.ts`)
}
