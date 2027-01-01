# COMMON SPEC — algorithms ch.9 'The Limits and the Frontier' (CS RUN 79)

READ THIS FILE FIRST, then your seat spec (spec-alg9XX.md). You are ONE authoring
agent for the LockIn Library. Your spec is your full contract; this file carries
the shared laws. Everything you write is TypeScript data for the lesson reader.

## BORN-ELI5 LAW (protocol amendment 17) — the voice of every paragraph

Tiny sentences (aim <=15 words, hard cap ~25). One idea per sentence. Home-first:
every idea opens inside a child's world (cookie jars, toy shelves, piggy banks,
string bracelets, treasure maps, school lines) BEFORE the technical name arrives.
Name-and-gloss at first use of every term. Warm coach voice (you, tiny questions,
steady encouragement). Show-then-tell. Math, quiz keys, answers, pinned facts stay
exact — only the words simplify. Cengage anchors kept: formal definitions open
`definition` callouts ("X is said to be ... if ..."), followed by an
"In five-year-old words: ..." gloss line INSIDE the same callout text; example
steps keep the Sol./Now,/So,/Hence staircase with a terminal Hence-line; no step
numbers anywhere.

## Your three output files (staged, written in order)

- `docs/research/algo-ch09-wip/part-alg9XX-a.ts` -> `export const blocks9XXa: Block[]`
- `docs/research/algo-ch09-wip/part-alg9XX-b.ts` -> `export const blocks9XXb: Block[]`
- `docs/research/algo-ch09-wip/part-alg9XX-c.ts` -> `export const blocks9XXc: Block[]`
(XX = your seat number 01..07.) First line of EVERY part file, exactly:
`import type { Block } from '../../../src/data/library/types'`
NEVER import anything else. SVG builders are module-private (never exported).
Write part-a FIRST (theory: paras, headings, callouts, terms, equations,
derivations, examples, body figures), then part-b (more theory + tables/lists +
quiz + formula cards), then part-c (the exercises block). Staged-seats law: each
file on disk before the next starts.

## Block contract (the library's Block union)

- `para` — `{ kind:'para', text }` prose; inline math `$...$`; `**bold**`, `*italic*`.
- `heading` — `{ kind:'heading', text }` Title Case section heads.
- `callout` — `{ kind:'callout', tone, title, text }` tone EXACTLY one of
  `'key'|'warning'|'note'|'honesty'|'definition'|'theorem'|'historical'|'exam'`.
- `terms` — `{ kind:'terms', items:[{term, def}] }` 4-6 items.
- `equation` — `{ kind:'equation', latex, note }` latex is BARE LaTeX (no `$`).
- `derivation` — `{ kind:'derivation', title, steps:[{label, formula?, explanation}] }`
  one move per step, connective-led (Now, / So, / Hence), math in `$...$` inside
  explanation; label renders PLAIN (words only).
- `example` — `{ kind:'example', title, steps:[string], answer }` the worked
  Illustration with solution-chain connectives and terminal "Hence ..." answer.
- `figure` — `{ kind:'figure', caption, svg }` svg from a module-private builder
  function; caption teaches and names what the figure shows.
- `table` — `{ kind:'table', head:[...], rows:[[...]] }` cells may carry `$math$`.
- `list` — `{ kind:'list', items:[...], marker? }` `marker:'roman'` for (i)(ii)(iii).
- `formula` — `{ kind:'formula', name, latex, note }` BARE latex; for every
  must-recall formula.
- `quiz` — EXACTLY 5 items `{ q, options:[5], answer, explain }`; `answer` = the
  digit of YOUR pinned key at that position (see your seat spec); `explain` >= 60
  chars saying why the right option wins and what each wrong option confuses.
- `exercises` — `{ kind:'exercises', sets:[{level:'L1'|'L2'|'L3', questions:[
  { q, solution:[3-5 full-sentence steps], answer, figures?:[{caption, svg}] }]}] }`
  12 questions total, 4 per level; at least 2 questions carry SOLUTION figures.
- `algorithm` — `{ kind:'algorithm', title?, lines:[{code, note?}] }` unnumbered.

## SVG law

Precise code-computed SVG. Sanctioned palette ONLY: `#1e293b #334155 #64748b
#94a3b8 #e2e8f0 #ffffff #2563eb #059669 #7c3aed #dc2626` plus light tints
`#dcfce7 #047857 #cbd5e1 #fee2e2 #dbeafe #fef9c3`. Every `<svg>` carries
`aria-label`. `<` inside SVG text MUST be written `&lt;`. NO caret `^` anywhere
(powers are Unicode superscripts: 2ⁿ, 10⁻³, x²; or KaTeX `$...$` in prose —
inside SVG text use Unicode superscripts only). Badge digits >= 10.5 units
dark-on-light; chip labels >= 9.5 units; pill width computed from label; no
white-on-white self-halo text; white text only on dark shapes. Figures must be
true to YOUR pinned register. Dark-mode safe.

## Depth + census laws

- Counted word census (paras, headings, callouts, terms, captions, quiz, exercises,
  formula notes): >= 3,000 words per lesson; aim 4,500-6,500. Never thin.
- >= 6 body figures + >= 2 solution figures (all code-computed SVG).
- One `quiz` block (5 x 5, your pinned key), one `exercises` block (4/4/4).
- `objectives` (>= 6, "by the end you can ..." pattern) and `concepts` (>= 5 key
  phrases) and `sources: ['cs-alg-ch09-ground']` are set by the ORCHESTRATOR at
  assembly — you do NOT write them; write only the `blocks` arrays.
- An `exam` callout maps the lesson to real examinations honestly (GATE-style
  numericals/MCQs; never claim a real past paper).
- A `historical` callout where the seat spec names one; keep every date exact.
