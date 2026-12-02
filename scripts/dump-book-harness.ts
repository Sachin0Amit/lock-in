/**
 * dump-book-harness.ts — dump every figure SVG of a book (or books) into a
 * standalone HTML harness page for the page-side DOM overlap detector.
 * Run: bun run scripts/dump-book-harness.ts <bookId> [<bookId> ...]
 * Out: /tmp/book-harness/<bookId>/index.html  (+ figures.json index)
 */
import { allBooks } from '../src/data/library/index'
import { mkdirSync, writeFileSync } from 'node:fs'

const ids = process.argv.slice(2)
if (!ids.length) {
  console.error('usage: bun run scripts/dump-book-harness.ts <bookId> [...]')
  process.exit(1)
}

for (const bookId of ids) {
  const book = allBooks.find((b) => b.id === bookId)
  if (!book) {
    console.error(`book ${bookId} not found`)
    process.exit(1)
  }
  const rows: string[] = []
  const index: { file: string; lesson: string; caption: string }[] = []
  let n = 0
  const push = (svg: string, caption: string, where: string) => {
    n++
    const file = `${where} #${n}`
    rows.push(
      `<figure data-file="${file.replace(/"/g, '&quot;')}" data-lesson="${where.replace(/"/g, '&quot;')}" style="margin:0 0 28px 0;max-width:760px">${svg}</figure>`,
    )
    index.push({ file, lesson: where, caption: caption.slice(0, 120) })
  }
  for (const ch of book.chapters) {
    for (const les of ch.lessons) {
      const where = `ch${ch.number} L${les.number}`
      for (const b of les.blocks) {
        if (b.kind === 'figure') push(b.svg, b.caption, where)
        if (b.kind === 'example' && b.figures) for (const f of b.figures) push(f.svg, f.caption, `${where} ex`)
        if (b.kind === 'exercises')
          for (const set of b.sets)
            for (const q of set.questions)
              if (q.figures) for (const f of q.figures) push(f.svg, f.caption, `${where} sol`)
      }
    }
  }
  const dir = `/tmp/book-harness/${bookId}`
  mkdirSync(dir, { recursive: true })
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${bookId} figure harness</title>
<style>
  body { background:#ffffff; margin:24px; font-family: Arial, 'Liberation Sans', 'Helvetica Neue', sans-serif; }
  figure svg { display:block; }
</style></head><body>
${rows.join('\n')}
</body></html>`
  writeFileSync(`${dir}/index.html`, html)
  writeFileSync(`${dir}/figures.json`, JSON.stringify(index, null, 1))
  console.log(`${bookId}: ${n} figures -> ${dir}/index.html`)
}
