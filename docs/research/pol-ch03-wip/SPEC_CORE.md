# SPEC CORE — Political Science ch.3 'Ideologies and the Political Economy' (EXAM-GAP LANE RUN 19)

You are ONE SEAT of a four-seat swarm. You own exactly ONE lesson. No other seat's
file may be touched; no cross-seat references. The orchestrator assembles the chapter
from your part file, so the contract below is byte-binding.

## Your deliverables (in priority order — SAVE OFTEN, staged windows)

1. `docs/research/pol-ch03-wip/v-pol3X.ts` — your ENGINE (write it FIRST, run it, iterate).
2. `docs/research/pol-ch03-wip/part-pol3X.ts` — the lesson part (the big file).

(Replace `X` with your seat letter A/B/C/D.) Work staged: engine green on a skeleton
first, then grow the part block by block, re-running the engine every 2-3 blocks.
Files on disk are the only thing that survives a seat death.

## Part-file anatomy (copy the shipped ch-02.ts conventions exactly)

```ts
import type { Lesson } from '../../../src/data/library/types'

const c3X = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155',
  amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb',
  panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8',
  white:'#ffffff', paper:'#ffffff' }
const f3X = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3X = (v: number): number => Math.round(v * 10) / 10
// helpers pol3XTxt / pol3XLine / pol3XDot / pol3XRrect / pol3XRect / pol3XBar /
// pol3XArrow / pol3XSvg — the pol2A template shapes (see below)
// figure builders pol3XFig1({aria}) … pol3XFigN({aria}) — each returns ONE svg string

export const lessonPol3X: Lesson = { id, number, title, concepts, objectives,
  prerequisites, sources, blocks: [ … ] }
```

Palette law: the DLD slate 11-hex set ONLY — `#1e293b #334155 #64748b #94a3b8
#e2e8f0 #059669 #2563eb #7c3aed #d97706 #dc2626 #ffffff` — NO other hex anywhere
in the file, no retired muted hexes. Structure strokes ≥1.2 px.

`pol3XTxt` template (halo = house style; dark ink on light fills, never white on light):

```ts
const pol3XTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3X.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3X(x)}" y="${r3X(y)}" font-family="${f3X}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
```

plus (the pol2A shapes): `pol3XLine(x1,y1,x2,y2,color=c3X.ink,w=2.4,dash='')`,
`pol3XDot(x,y,color,r=4)`, `pol3XRrect(x,y,w,h,rad,fill,stroke,sw=1.8)`,
`pol3XRect(x,y,w,h,fill,stroke,sw=1.8)`, `pol3XBar = pol3XRect`,
`pol3XArrow(x1,y1,x2,y2,color,w=2.4,dash='')` (line + `<polygon>` head, 11 px back-off),
`pol3XSvg(w,h,label,body)` (join array; `role="img"` + `aria-label="${label}"`).

Figure builders take `{ aria: string }` and return the svg string; each figure block
is `{ kind: 'figure', caption: '…', svg: pol3XFigN({ aria: '…' }) }`.
Label geometry discipline (the amendment-16 detector runs on the shipped page):
every label must clear every line/bar/box it does not annotate — compute the bboxes
MENTALLY before you place (a text at (x,y) with font-size s and ~0.6·s per char spans
x±0.3·s·len, y−0.75·s .. y+0.25·s); arrows never start or end inside a label's bbox;
badges ≥ 10.5 units dark-ink-on-light-disc with the semantic colour on the RING;
pills ≥ 9.5 units with width computed from the label.

## Engine (`v-pol3X.ts`) minimum census — print `TOTAL: N pass, 0 fail` and exit 1 on any fail

1. Import your part: `const { lessonPol3X } = await import('./part-pol3X.ts')` (or a
   static import) and check: the id, number `'3.N'`, title, 5-8 concepts, objectives,
   prerequisites list, `sources` = `['pol-ch03-ground']`.
2. Word floor: count words across all para/callout/example/derivation/terms text
   (strip `$$`, tags) — **>= 6000** required; print the count.
3. Quiz: exactly one `kind:'quiz'` block with 5 items × 5 options; the pinned key
   `[…]` exact; every item's `explain` > 40 chars and says why the wrong options fail.
4. Exercises: exactly one `kind:'exercises'` block; 15 questions; levels
   L1..L6 = 2/3/3/3/2/2; every question has `solution` as an ARRAY of >= 2 worked
   lines (Cengage chain) + a crisp `answer` string.
5. Figures: >= 4 body `kind:'figure'` blocks + >= 3 exercise questions embedding
   `figures: [{caption, svg}]` (solution figures). Every figure caption is plain prose
   (never 'Figure N —'). Every svg string contains NO raw `$`, NO caret `^` outside
   `$…$`, NO lone backslash-letter, ONLY slate hexes, and svg text uses plain
   characters (no `&`/`<` unescaped, minus as `−` U+2212).
6. Block hygiene: every `kind` is one of para/heading/callout/terms/equation/
   derivation/example/figure/table/list/quiz/exercises/formula/algorithm/image;
   callouts use `{kind:'callout', tone:'insight'|'warn'|'definition'|'theorem'|'exam'|'historical', title, text}`;
   every `explanation`/`note` field is a string; tables have head+rows with equal
   row widths.
7. Pinned-number sweep: assert the pinned numbers from YOUR spec appear in the part
   (each `ok(name, JSON.stringify(part).includes('175'))` style or regex) — the
   census rows listed in your seat spec.

Run: `cd /home/z/my-project && bun docs/research/pol-ch03-wip/v-pol3X.ts`

## Content laws (binding)

- Cengage voice: definitions open formally ("X is said to be … if …"), example runs
  use `list` with `marker: 'roman'` ((i)(ii)(iii)), properties as one-per-bullet lists
  with a verified instance, derivations for every non-trivial argument, `Sol.`-chain
  solutions (one move per line, connectives Hence/Thus/Now/So/or lead, terminal
  `answer:` line).
- Blocks: para (3-5 sentences, one idea), heading, callout (definition/insight/warn/
  historical/exam), terms (5+ pairs), derivation, example (worked illustration with
  roman-list or steps), figure, table (sage header), list, quiz, exercises.
- Superscript law: NO caret `^` in ANY plain text (svg text, tables, quiz fields,
  captions, concepts, objectives) — use Unicode superscripts (¹⁷⁷⁶, 2ⁿ, x², 10⁻³)
  or `$…$` KaTeX inside RichText only (para/derivation/result/equation). Years are
  written as plain numbers (1848) — no superscripts needed for decades/centuries;
  when comparing exponents in plain fields REWORD.
- KaTeX escaping: inside TS strings every TeX command is DOUBLE-backslashed
  (`\\frac`, `\\rightarrow`); a lone `\letter` anywhere in the file is a FAIL.
- Exam corner: one `exam` callout per lesson mapping to real examinations
  (UPSC CSE GS-II polity lines, UGC-NET Political Science units, CUET, NTA NET,
  A/IB-Level Politics) — exam-style only, no real paper text reproduced.
- Honesty: no `words` field on the lesson; the reader counts.
- sources: `sources: ['pol-ch03-ground']` (the SOURCE_LOG key the orchestrator banks).

## Chapter spine (what the OTHER seats own — never author their content)

- 3.1 A: Liberalism and Conservatism
- 3.2 B: Socialism and Its Variants
- 3.3 C: Feminism, Ecologism, the Newer Currents
- 3.4 D: The Political Economy: Capitalism, the Welfare State and Globalisation
- Cross-references instead of duplication: ch.1 (`pol-power-and-its-faces`,
  `pol-state-and-sovereignty`), ch.2 (`pol-freedom-negative-positive`,
  `pol-equality-social-justice`, `pol-secularism-nationalism` — nationalism's concept
  work lives there; ideological applications belong to 3.3's newer-currents seat).
