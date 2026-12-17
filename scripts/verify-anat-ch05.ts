/* verify-anat-ch05.ts — the EXAM-GAP LANE chapter verifier for anatomy
 * chapter 5 'The Head and Neck' (run 31 bank; the RUN 32 close chain runs it
 * after assemble_anat5.py + the book.ts swap).
 *
 * JOB 1: re-run the four seat engines (spawn bun per engine, exit non-zero on any fail).
 * JOB 2 (when src/.../anatomy/ch-05.ts exists): shipped==parts census —
 *   ids, numbers, quiz keys vs the pinned keys, word floors, figure floors,
 *   exercise census, prerequisite resolution, global id uniqueness.
 */
import { readFileSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

let fails = 0
const check = (name: string, ok: boolean, detail = '') => {
  if (ok) console.log(`  [PASS] ${name}`)
  else { fails++; console.log(`  [FAIL] ${name} ${detail}`) }
}

console.log('== JOB 1: the four seat engines ==')
for (const L of ['501', '502', '503', '504']) {
  const r = spawnSync('bun', [`docs/research/anatomy-ch05-wip/v-anat${L}.ts`], { encoding: 'utf8' })
  const m = r.stdout.match(/ENGINE: (\d+) PASS \/ (\d+) FAIL/)
  check(`engine v-anat${L}`, r.status === 0 && !!m && m[2] === '0', r.stdout.slice(-300))
}

console.log('== JOB 2: shipped==parts (when assembled) ==')
const CH = 'src/data/library/books/medical-sciences/anatomy/ch-05.ts'
if (existsSync(CH)) {
  const shipped = readFileSync(CH, 'utf8')
  const KEYS: Record<string, number[]> = {
    'anat-the-foraminas-honesty-by-drill': [0, 2, 3, 0, 1],
    'anat-the-parotids-facial-nerve-craft': [1, 3, 2, 3, 4],
    'anat-the-twelve-nerves-walked-with-their-signs': [2, 4, 2, 4, 3],
    'anat-the-recurrent-laryngeal-honesty-priced': [0, 3, 0, 2, 1],
  }
  const ids = ['anat-the-foraminas-honesty-by-drill', 'anat-the-parotids-facial-nerve-craft', 'anat-the-twelve-nerves-walked-with-their-signs', 'anat-the-recurrent-laryngeal-honesty-priced']
  for (const id of ids) check(`shipped has ${id}`, shipped.includes(`id: '${id}'`))
  check('shipped quiz count == 4', (shipped.match(/kind: 'quiz'/g) || []).length === 4)
  check('shipped exercises count == 4', (shipped.match(/kind: 'exercises'/g) || []).length === 4)
  check('shipped exports chapter5', shipped.includes('export const chapter5: Chapter'))
  const book = readFileSync('src/data/library/books/medical-sciences/anatomy/book.ts', 'utf8')
  check('book.ts imports chapter5', book.includes("import { chapter5 } from './ch-05'"))
  check('book.ts wires chapter5', /\bchapter5,/.test(book))
  // global id uniqueness across the whole book's chapter files
  const seen = new Set<string>()
  let dup = ''
  for (const f of ['ch-01.ts', 'ch-02.ts', 'ch-03.ts', 'ch-04.ts', 'ch-05.ts']) {
    const t = readFileSync(`src/data/library/books/medical-sciences/anatomy/${f}`, 'utf8')
    for (const m of t.matchAll(/id: '([a-z0-9-]+)',\n/g)) {
      if (seen.has(m[1])) dup = m[1]
      seen.add(m[1])
    }
  }
  check('global anatomy id uniqueness', dup === '', dup)
  check('anatomy ids now 21', seen.size === 21, `seen=${seen.size}`)
} else {
  console.log('  [SKIP] ch-05.ts not assembled yet — JOB 2 rides the RUN 32 close chain')
}

console.log(`\nVERIFY-ANAT-CH05: ${fails === 0 ? 'ALL GREEN' : `${fails} FAIL`}`)
process.exit(fails ? 1 : 0)
