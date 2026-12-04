#!/usr/bin/env python3
"""generate_checks_dld4.py — emit the per-seat harnesses _check4X.ts for the
CS RUN 24 DLD ch.4 swarm (the _check31.ts pattern, extended with the quiz-key
and word-count checks the seats self-gate on)."""
from pathlib import Path

WIP = Path('/home/z/my-project/docs/research/dld-ch04-wip')

TEMPLATE = '''import {{ blocks{S}a }} from './part-dld{S}-a'
import {{ blocks{S}b }} from './part-dld{S}-b'
import {{ blocks{S}c }} from './part-dld{S}-c'

const all = [...blocks{S}a, ...blocks{S}b, ...blocks{S}c]
type S = {{ where: string; s: string }}
const texts: S[] = []
const svgs: S[] = []
const push = (where: string, s: string | undefined) => {{ if (s !== undefined) texts.push({{ where, s }}) }}
for (let i = 0; i < all.length; i++) {{
  const b = all[i]; const w = `blk${{i}}(${{b.kind}})`
  switch (b.kind) {{
    case 'para': case 'heading': push(w, b.text); break
    case 'callout': push(w + '.title', b.title); push(w + '.text', b.text); break
    case 'terms': b.items.forEach((t, j) => {{ push(`${{w}}.term${{j}}`, t.term); push(`${{w}}.def${{j}}`, t.def) }}); break
    case 'equation': push(w + '.note', b.note); break
    case 'derivation':
      push(w + '.title', b.title); push(w + '.statement', b.statement)
      b.steps.forEach((s, j) => {{ push(`${{w}}.lbl${{j}}`, s.label); push(`${{w}}.expl${{j}}`, s.explanation) }})
      push(w + '.result', b.result); break
    case 'example':
      push(w + '.title', b.title); b.steps.forEach((s, j) => push(`${{w}}.step${{j}}`, s)); push(w + '.answer', b.answer)
      ;(b.figures ?? []).forEach((f, j) => {{ push(`${{w}}.figcap${{j}}`, f.caption); svgs.push({{ where: `${{w}}.fig${{j}}`, s: f.svg }}) }})
      break
    case 'figure': push(w + '.caption', b.caption); svgs.push({{ where: w, s: b.svg }}); break
    case 'table':
      push(w + '.caption', b.caption); b.head.forEach((h, j) => push(`${{w}}.head${{j}}`, h))
      b.rows.forEach((r, j) => r.forEach((c, k) => push(`${{w}}.cell${{j}},${{k}}`, c))); break
    case 'list': b.items.forEach((s, j) => push(`${{w}}.item${{j}}`, s)); break
    case 'quiz':
      b.items.forEach((it, j) => {{
        push(`${{w}}.q${{j}}`, it.q); it.options.forEach((o, k) => push(`${{w}}.q${{j}}opt${{k}}`, o)); push(`${{w}}.q${{j}}explain`, it.explain)
      }}); break
    case 'exercises':
      b.sets.forEach((st, j) => st.questions.forEach((q, k) => {{
        push(`${{w}}.set${{j}}q${{k}}`, q.q)
        const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
        push(`${{w}}.set${{j}}q${{k}}sol`, sol); push(`${{w}}.set${{j}}q${{k}}ans`, q.answer)
        ;(q.figures ?? []).forEach((f, m) => {{ push(`${{w}}.set${{j}}q${{k}}figcap${{m}}`, f.caption); svgs.push({{ where: `${{w}}.set${{j}}q${{k}}fig${{m}}`, s: f.svg }}) }})
      }})); break
    case 'formula': push(w + '.name', b.name); push(w + '.note', b.note); break
    case 'algorithm':
      push(w + '.title', b.title); b.lines.forEach((l, j) => {{ push(`${{w}}.code${{j}}`, l.code); push(`${{w}}.note${{j}}`, l.note) }})
      push(w + '.note', b.note); break
  }}
}}
let fails = 0
// 1) HTML entities in TEXT fields
for (const t of texts) if (/&#|&lt;|&gt;|&amp;|&quot;|&apos;/.test(t.s)) {{ console.log('ENTITY-IN-TEXT', t.where, t.s.slice(0, 60)); fails++ }}
// 2) unpaired $ in text fields
for (const t of texts) {{
  const n = (t.s.match(/\\$/g) ?? []).length
  if (n % 2 !== 0) {{ console.log('UNPAIRED-$', t.where, t.s.slice(0, 80)); fails++ }}
}}
// 3) placeholder scan
for (const t of texts) if (/TODO|XXX|FIXME|【/.test(t.s)) {{ console.log('PLACEHOLDER', t.where); fails++ }}
// 4) SVG checks
for (const v of svgs) {{
  if (!v.s.includes('role="img"') || !v.s.includes('aria-label=')) {{ console.log('SVG-ARIA-MISSING', v.where); fails++ }}
  if (!/viewBox="[-0-9. ]+"/.test(v.s)) {{ console.log('SVG-VIEWBOX-MISSING', v.where); fails++ }}
  const svgNoHalos = v.s.replace(/<text[^>]*paint-order="stroke"[^>]*>/g, '')
  for (const m of svgNoHalos.matchAll(/stroke-width="([0-9.]+)"/g)) {{
    const n = parseFloat(m[1]); if (n > 2.5) {{ console.log('SVG-STROKE>2.5', v.where, m[1]); fails++ }}
  }}
  const tags = ['rect', 'line', 'text', 'path', 'marker', 'defs', 'svg']
  for (const tg of tags) {{
    const open = (v.s.match(new RegExp(`<${{tg}}[ >]`, 'g')) ?? []).length
    const selfClose = (v.s.match(new RegExp(`<${{tg}}[^>]*/>`, 'g')) ?? []).length
    const close = (v.s.match(new RegExp(`</${{tg}}>`, 'g')) ?? []).length
    if (open !== selfClose + close) {{ console.log('SVG-TAG-IMBALANCE', v.where, tg, open, selfClose, close); fails++ }}
  }}
  for (const m of v.s.matchAll(/>([^<]+)</g)) if (/[<>&]/.test(m[1].replace(/&(lt|gt|amp|quot|apos|#\d+);/g, ''))) {{ console.log('SVG-RAW-SPECIAL-IN-TEXT', v.where, JSON.stringify(m[1].slice(0, 40))); fails++ }}
}}
// 5) quiz shape + key
const quizzes = all.filter((b): b is Extract<typeof b, {{ kind: 'quiz' }}> => b.kind === 'quiz')
if (quizzes.length !== 1) {{ console.log('QUIZ-COUNT', quizzes.length); fails++ }}
for (const q of quizzes) {{
  if (q.items.length !== 5) {{ console.log('QUIZ-ITEMS', q.items.length); fails++ }}
  q.items.forEach((it, j) => {{
    if (it.options.length !== 5) {{ console.log('QUIZ-OPTS', j, it.options.length); fails++ }}
    if (it.answer < 0 || it.answer > 4) {{ console.log('QUIZ-ANSWER-RANGE', j); fails++ }}
    if (/&#|&lt;|&gt;|&amp;/.test(it.q + it.explain)) {{ console.log('QUIZ-ENTITY', j); fails++ }}
  }})
  console.log('QUIZ-KEY', q.items.map((it) => it.answer).join(','))
}}
// 6) word count (prose in text fields)
const words = texts.reduce((n, t) => n + t.s.split(/\\s+/).filter(Boolean).length, 0)
console.log('WORDS', words, '(floor 7000)')
if (words < 7000) {{ console.log('WORD-FLOOR-FAIL'); fails++ }}
// 7) paragraph sentence counts (3-6) — informational like ch.3
let bad = 0
for (let i = 0; i < all.length; i++) {{
  const b = all[i]; if (b.kind !== 'para') continue
  const sents = b.text.replace(/\\$[^$]*\\$/g, ' M ').split(/(?<=[.!?])\\s+/).filter((x: string) => x.trim().length > 0)
  if (sents.length < 3 || sents.length > 6) {{ bad++ }}
}}
if (bad > 0) console.log('PARA-SENTENCES-NONCONFORMING', bad, '(informational)')
console.log('SEAT {S} CHECK DONE, fails =', fails, '| texts:', texts.length, '| svgs:', svgs.length)
if (fails > 0) process.exit(1)
'''

for seat in ['42', '43', '44', '45', '4R']:
    out = TEMPLATE.format(S=seat)
    (WIP / f'_check{seat}.ts').write_text(out)
    print(f'_check{seat}.ts written')
