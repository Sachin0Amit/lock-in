// audit-library-runtime-text.ts — walk every shipped library book at RUNTIME
// and flag any text-bearing field whose value contains a JS-escape corruption:
// form feed (from \f...), vertical tab (\v), TAB inside $math$ or latex/equation
// fields (from \t...), or a dropped-backslash residue (cdots/qquad/ldots/quad/
// text/times/frac/tag outside a real double-backslash context).
// usage: bun scripts/audit-library-runtime-text.ts
import * as fs from 'fs'
import * as path from 'path'

const BOOKS_ROOT = `${process.cwd()}/src/data/library/books`

function listBookFiles(dir: string): string[] {
  const out: string[] = []
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) out.push(...listBookFiles(p))
    else if (d.name === 'book.ts') out.push(path.dirname(p))
  }
  return out
}

const BAD_RESIDUE = /(?<![\\\w])(cdots|ldots|qquad|qquad\b|cdot\b|frac\b|times\b|tag\{|text\{)(?![a-zA-Z])/g
// a residue is a LaTeX command word WITHOUT a preceding backslash, sitting in
// math context ($..$) or an equation latex field — TAB/FF handled separately.

let suspect: { book: string; lesson: string; field: string; snippet: string; why: string }[] = []
let lessonsScanned = 0

function checkVal(v: string, bookId: string, lessonId: string, field: string) {
  // control-char corruption (TAB/FF/VT/CR) anywhere
  if (/[\x0b\x0c\r]/.test(v)) {
    suspect.push({ book: bookId, lesson: lessonId, field, snippet: v.slice(0, 70), why: 'control-char (FF/VT/CR)' })
    return
  }
  // TAB: legit inside svg text? svg never renders TAB meaningfully but let's
  // only flag TAB when field is not an svg
  // dropped-backslash residue in a math-bearing string
  const m = v.match(BAD_RESIDUE)
  if (m) {
    // confirm: the residue word is inside $...$ math or the field IS latex
    const isMathField = /latex|formula|answer|def|term/i.test(field) || /\$[^$]*[a-z]/.test(v)
    if (isMathField)
      suspect.push({ book: bookId, lesson: lessonId, field, snippet: v.slice(0, 70), why: `residue:${[...new Set(m!)].join(',')}` })
  }
  // TAB inside $..$ math
  if (/\$[^\n$]*\t[^\n$]*\$/.test(v) || (/latex|formula/i.test(field) && /\t/.test(v)))
    suspect.push({ book: bookId, lesson: lessonId, field, snippet: v.slice(0, 70), why: 'TAB in math field' })
}

function walk(o: any, bookId: string, lessonId: string, field: string) {
  if (typeof o === 'string') {
    if (field.endsWith('.svg') || field.endsWith('.src')) return // svg builders are code-computed, audited separately
    checkVal(o, bookId, lessonId, field)
  } else if (Array.isArray(o)) {
    o.forEach((x, i) => walk(x, bookId, lessonId, `${field}[${i}]`))
  } else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) walk(v, bookId, lessonId, `${field}.${k}`)
  }
}

const bookDirs = listBookFiles(BOOKS_ROOT)
for (const dir of bookDirs) {
  const rel = path.relative(process.cwd(), dir)
  let mod: any
  try {
    mod = await import(dir + '/book.ts')
  } catch (e) {
    console.log('IMPORT FAIL', rel, (e as Error).message?.slice(0, 80))
    continue
  }
  const book = Object.values(mod).find((v: any) => v && typeof v === 'object' && 'chapters' in v && 'lessons' in v.chapters?.[0] !== undefined) as any
  if (!book) continue
  for (const ch of book.chapters) {
    if (!ch.lessons) continue
    for (const l of ch.lessons) {
      lessonsScanned++
      walk(l.blocks ?? [], book.id, l.id, 'blocks')
      walk(l.terms ?? [], book.id, l.id, 'terms')
    }
  }
}

console.log(`scanned ${bookDirs.length} books / ${lessonsScanned} lessons`)
console.log(`RUNTIME TEXT CORRUPTIONS: ${suspect.length}`)
const byBook: Record<string, number> = {}
for (const s of suspect) byBook[s.book] = (byBook[s.book] ?? 0) + 1
const pairs = Object.entries(byBook).sort((a, b) => b[1] - a[1])
for (const p of pairs) console.log('  ' + p[0] + ': ' + p[1])
fs.writeFileSync('/tmp/library-text-corruptions.json', JSON.stringify(suspect, null, 1))
