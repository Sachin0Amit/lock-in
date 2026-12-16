import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

/* pmech4_key_census.ts — PHYSICS RUN 17 quiz-key census for MECHANICS ch.4
 * 'Circular Motion and Non-Inertial Frames' (the mech2_key_census.ts pattern): walks every
 * shipped lesson's quiz key, enumerates the 1024-tuple pool (4 digits 0..3,
 * 5 slots), reports the free pool, and strides the spread (>= 3 distinct
 * digits) candidates for the chapter.s SIX seats. Run:
 *   cd /home/z/my-project/lock-in && bun run scripts/pmech4_key_census.ts
 */

const keys: string[] = []
for (const b of allBooks) {
  for (const c of b.chapters) {
    for (const l of c.lessons as Lesson[]) {
      const qb = l.blocks.find((x) => x.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) keys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
}
const uniq = new Set(keys)
console.log(`books: ${allBooks.length}, lessons with quiz: ${keys.length}, distinct keys: ${uniq.size}`)
// enumerate the full 1024-tuple pool (digits 0..3, 5 slots) minus every banked key
const all: string[] = []
const digits = [0, 1, 2, 3]
const rec = (s: string, n: number) => { if (n === 0) { all.push(s); return } for (const d of digits) rec(s + d, n - 1) }
rec('', 5)
const free = all.filter((k) => !uniq.has(k))
console.log(`pool 1024, banked ${uniq.size}, free ${free.length}`)
// free tuples with >= 3 distinct digits (spread law), strided across the pool
const spread = free.filter((k) => new Set(k.split('')).size >= 3)
console.log(`spread free pool: ${spread.length}`)
const picks: string[] = []
const stride = Math.max(1, Math.floor(spread.length / 40))
for (let i = 0; i < spread.length && picks.length < 8; i += stride) {
  const c = spread[i]
  if (!picks.some((p) => p === c)) picks.push(c)
}
for (const c of picks) console.log(`${c}: free (${new Set(c.split('')).size} distinct digits)`)
const seven = picks.slice(0, 7)
const seen = new Set(seven)
console.log('chosen seven:', seven.join('/'), '| pairwise distinct:', seen.size === 7)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
