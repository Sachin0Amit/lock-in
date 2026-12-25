/* verify-cs-alg-ch06.ts — CS RUN 75 chapter verifier for algorithms ch.6
'Graph Algorithms' (the verify-cs-alg-ch05 pattern, honest in-progress
edition): imports the SHIPPED ch-06.ts + book.ts and gates the two completed
seats + the in-progress census. bun run scripts/verify-cs-alg-ch06.ts */
import { chapter6 } from '../src/data/library/books/computer-science/algorithms/ch-06'
import { algorithms as algBook } from '../src/data/library/books/computer-science/algorithms/book'

let pass = 0, fail = 0
const P = (name: string, ok: boolean, detail = '') => {
  if (ok) { pass++ ; console.log(`  PASS ${name}${detail ? ' — ' + detail : ''}`) }
  else { fail++ ; console.log(`  FAIL ${name}${detail ? ' — ' + detail : ''}`) }
}

// word census (countLessonWords approximation: prose text fields only)
const wordCount = (s: string): number =>
  s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\$[^$]*\$/g, ' MATH ')
    .replace(/\\[a-zA-Z]+/g, ' ').replace(/[^\p{L}\p{N}'’-]+/gu, ' ')
    .split(/\s+/).filter(Boolean).length
const blockWords = (b: any): number => {
  if (!b || typeof b !== 'object') return 0
  switch (b.kind) {
    case 'para': case 'heading': return wordCount(String(b.text))
    case 'callout': return wordCount(String(b.title || '')) + wordCount(String(b.text))
    case 'terms': return b.items.reduce((n: number, t: any) => n + wordCount(String(t.term)) + wordCount(String(t.def)), 0)
    case 'equation': return wordCount(String(b.note || ''))
    case 'formula': return wordCount(String(b.name || '')) + wordCount(String(b.note || ''))
    case 'derivation': return wordCount(String(b.title || '')) + (b.steps || []).reduce((n: number, s: any) => n + wordCount(String(s.explanation || '')), 0)
    case 'example': return wordCount(String(b.title || '')) + (b.steps || []).reduce((n: number, s: string) => n + wordCount(String(s)), 0) + wordCount(String(b.answer || ''))
    case 'figure': return wordCount(String(b.caption || ''))
    case 'table': return (b.rows || []).flat().reduce((n: number, c: string) => n + wordCount(String(c)), 0) + (b.head || []).reduce((n: number, c: string) => n + wordCount(String(c)), 0)
    case 'list': return (b.items || []).reduce((n: number, s: string) => n + wordCount(String(s)), 0)
    case 'algorithm': return (b.lines || []).reduce((n: number, l: any) => n + wordCount(String(l.code)) + wordCount(String(l.note || '')), 0)
    case 'quiz': return b.items.reduce((n: number, it: any) => n + wordCount(String(it.q)) + it.options.reduce((m: number, o: string) => m + wordCount(String(o)), 0) + wordCount(String(it.explain || '')), 0)
    case 'exercises': return b.sets.reduce((n: number, set: any) => n + set.questions.reduce((m: number, ex: any) => m + wordCount(String(ex.q)) + (ex.solution || []).reduce((k: number, s: string) => k + wordCount(String(s)), 0) + wordCount(String(ex.answer || '')), 0), 0)
    default: return 0
  }
}

const allText = (b: any, acc: string[] = []): string[] => {
  if (!b || typeof b !== 'object') return acc
  const walk = (v: any) => { if (typeof v === 'string') acc.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk) }
  if (b.kind === 'figure') { acc.push(b.svg); acc.push(String(b.caption)) } else Object.values(b).forEach(walk)
  return acc
}

console.log('== ch.6 in-progress verifier (CS RUN 75) ==')
P('chapter export honest in-progress 2 of 4', chapter6.status === 'in-progress' && chapter6.lessons.length === 2 && (chapter6.plannedLessons?.length ?? 0) === 2,
  `status=${chapter6.status} lessons=${chapter6.lessons.length} planned=${chapter6.plannedLessons?.length}`)
P('planned titles preserved verbatim', JSON.stringify(chapter6.plannedLessons) === JSON.stringify(['Shortest Paths: Dijkstra Derived', 'Maximum Flow, Named']),
  chapter6.plannedLessons?.join(' | '))
P('lesson numbers 6.1-6.2', chapter6.lessons.map((l: any) => l.number).join(',') === '6.1,6.2')
P('lesson ids unique + alg- prefix', new Set(chapter6.lessons.map((l: any) => l.id)).size === 2 && chapter6.lessons.every((l: any) => l.id.startsWith('alg-')),
  chapter6.lessons.map((l: any) => l.id).join(' '))

const EXPECT_KEYS: Record<string, number[]> = {
  'alg-bfs-dfs-discovery-discipline': [4, 2, 0, 3, 2],
  'alg-mst-prim-kruskal': [2, 1, 0, 1, 4],
}
const EXPECT_FIGS: Record<string, number> = {
  'alg-bfs-dfs-discovery-discipline': 8,
  'alg-mst-prim-kruskal': 8,
}
for (const l of chapter6.lessons as any[]) {
  const words = l.blocks.reduce((n: number, b: any) => n + blockWords(b), 0)
  P(`6.x word floor >= 7000 (${l.id})`, words >= 7000, `${words} counted`)
  const quiz = l.blocks.find((b: any) => b.kind === 'quiz')
  const key = quiz?.items?.map((it: any) => it.answer)
  P(`quiz 5x5 + key exact (${l.id})`, key?.length === 5 && JSON.stringify(key) === JSON.stringify(EXPECT_KEYS[l.id]), `key=${JSON.stringify(key)}`)
  const explainsOk = quiz.items.every((it: any) => String(it.explain || '').length >= 60)
  P(`quiz explains >= 60 (${l.id})`, explainsOk)
  const ex = l.blocks.filter((b: any) => b.kind === 'exercises')
  const exCount = ex.reduce((n: number, b: any) => n + b.sets.reduce((m: number, s: any) => m + s.questions.length, 0), 0)
  const setCensus = ex.map((b: any) => b.sets.map((s: any) => s.questions.length).join('/')).join('+')
  P(`exercises 12 in L1/L2/L3 4/4/4 (${l.id})`, exCount === 12 && setCensus.includes('4/4/4'), `${exCount} (${setCensus})`)
  const solOk = ex.every((b: any) => b.sets.every((s: any) => s.questions.every((e: any) => Array.isArray(e.solution) && e.solution.length >= 3 && String(e.answer || '').length > 0)))
  P(`solutions 3-5 steps + answers (${l.id})`, solOk)
  const figs = l.blocks.filter((b: any) => b.kind === 'figure').length
  const solFigs = l.blocks.filter((b: any) => b.kind === 'exercises')
    .flatMap((b: any) => b.sets.flatMap((s: any) => s.questions))
    .reduce((n: number, q: any) => n + (q.figures?.length ?? 0), 0)
  P(`figure floor >= ${EXPECT_FIGS[l.id]} incl. solution figures (${l.id})`, figs + solFigs >= EXPECT_FIGS[l.id], `${figs} body + ${solFigs} solution`)
  const all = l.blocks.flatMap((b: any) => allText(b))
  const svgTexts = all.filter((s: string) => s.includes('<svg'))
  P(`every figure carries aria-label (${l.id})`, svgTexts.every((s: string) => s.includes('aria-label=')), `${svgTexts.length} svgs`)
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#ffffff', '#2563eb', '#059669', '#7c3aed', '#dc2626'])
  const hexes = all.flatMap((s: string) => (s.match(/#[0-9a-fA-F]{6}\b/g) || []))
  const strays = hexes.filter((h: string) => !ALLOWED.has(h.toLowerCase()))
  P(`DLD palette zero strays (${l.id})`, strays.length === 0, strays.length ? `strays: ${[...new Set(strays)].join(',')}` : 'all hexes sanctioned')
  const latexStrings = (l.blocks.flatMap((b: any) => {
    const out: string[] = []
    if (b.kind === 'formula') out.push(String(b.latex || ''))
    if (b.kind === 'equation') out.push(String(b.latex || ''))
    if (b.kind === 'derivation') (b.steps || []).forEach((st: any) => { if (st?.formula) out.push(String(st.formula)) })
    return out
  }))
  const carets = all.filter((s: string) => !s.includes('<svg') && !latexStrings.includes(s)).join(' ').match(/\^/g)?.length ?? 0
  const svgCarets = svgTexts.join(' ').match(/\^/g)?.length ?? 0
  P(`caret law 0 (${l.id})`, carets === 0 && svgCarets === 0, `prose=${carets} svg=${svgCarets}`)
  const rawDollar = latexStrings.filter((s: string) => s.includes('$')).length
  P(`latex fields bare (no $ wrappers) (${l.id})`, rawDollar === 0, `${rawDollar} violations`)
  const badLt = svgTexts.filter((s: string) => {
    const texts = s.match(/<text[^>]*>([\s\S]*?)<\/text>/g) || []
    return texts.some((t: string) => /<\s*[a-zA-Z]/.test(t.replace(/<text[^>]*>/, '').replace(/<\/text>/, '').replace(/<tspan[^>]*>/g, '').replace(/<\/tspan>/g, '').replace(/&lt;/g, '')))
  })
  P(`SVG text raw-'<' swallow law (${l.id})`, badLt.length === 0, `${badLt.length} violations`)
  P(`sources carried (${l.id})`, Array.isArray(l.sources) && l.sources.length >= 2, l.sources.join(','))
  const prereqOk = Array.isArray(l.prerequisites)
  P(`prereq chain (${l.id})`, prereqOk, (l.prerequisites || []).join(','))
}
P('keys pairwise distinct', new Set(Object.values(EXPECT_KEYS).map(k => k.join(','))).size === 2)

const algChapters = algBook.chapters
const ch6 = algChapters.find((c: any) => c.number === 6)
P('book.ts chapter6 seated in-progress', !!ch6 && ch6.status === 'in-progress' && (ch6.lessons?.length ?? 0) === 2 && (ch6.plannedLessons?.length ?? 0) === 2)
const bookComplete = algChapters.filter((c: any) => c.status === 'complete').length
P('book census 5 of 10 chapters complete (ch.6 honest in-progress)', bookComplete === 5, `${bookComplete} complete`)
const ids = (algChapters.flatMap((c: any) => (c.lessons || []).map((l: any) => l.id)))
P('book lesson ids unique', new Set(ids).size === ids.length, `${ids.length} ids`)

console.log(`\nVERIFY-C6 RESULT: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
