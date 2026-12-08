import { createJiti } from 'jiti'
import * as url from 'node:url'
import { writeFileSync } from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld73-c.ts').href)
writeFileSync('/tmp/dld73-coreplane.svg', mod.dld73CorePlaneSvg())
writeFileSync('/tmp/dld73-hierarchy.svg', mod.dld73HierarchySvg())
console.log('written')

// XML well-formedness check
const parse = async (p) => {
  const { readFile } = await import('node:fs/promises')
  const src = await readFile(p, 'utf8')
  // naive tag-balance check for our generated subset
  const stack = []
  const re = /<\/?([a-zA-Z]+)([^>]*?)(\/?)>/g
  let m, ok = true
  while ((m = re.exec(src))) {
    const [full, tag, attrs, self] = m
    if (self === '/' || full.startsWith('<?') || tag.startsWith('?')) continue
    if (full.startsWith(`</`)) {
      const top = stack.pop()
      if (top !== tag) { console.log('MISMATCH', p, top, 'vs', tag); ok = false }
    } else stack.push(tag)
  }
  if (stack.length) { console.log('UNCLOSED', p, stack); ok = false }
  if (ok) console.log('XML OK:', p)
}
await parse('/tmp/dld73-coreplane.svg')
await parse('/tmp/dld73-hierarchy.svg')
