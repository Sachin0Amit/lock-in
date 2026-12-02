# SPEC_CORE — foundation-chemistry ch.4 'The Periodic Table at First Pass' (CHEMISTRY RUN 6, rebuilt after the mid-run recycle)

Every seat brief refines this core. The pins live in pin_check_fchem4.py (ALL GREEN).

## Mission
You author ONE lesson of chapter 4 of foundation-chemistry (the school first-pass book; NCERT 9-11 register; JEE/NEET line). Output a complete Lesson TS object at your seat's exact output path, then run your harness until fully green.

## Shape (copy the exemplar exactly)
Read /home/z/my-project/lock-in/docs/research/fchem-ch03-wip/part-fchem301.ts for the EXACT shape: `import type { Lesson } from '../../../src/data/library/types'`, seat-prefixed SVG helpers (your OWN prefix — never share consts), `export const lessonFchem4XX: Lesson = { id, number, title, concepts (5-8), objectives, prerequisites, sources, blocks: [...] }`.

## Block vocabulary
heading / para (3-6 sentences) / callout (tone insight|historical|exam|warning) / example / table / figure (svg) / image (raster) / glossary (5-8 items) / quiz (5 items x 4 options) / exercises (3 sets L1/L3/L5 x 2 questions, every question: solution steps >= 3 + answer string).

## Math rules (hard gates)
- ALL math in prose/tables/quiz/solutions is KaTeX inside `$...$` — every `$` pairs (harness scans). NO `$` inside SVG strings.
- NO `$` or LaTeX in glossary TERM labels (DT fields do not KaTeX-render) — plain text or Unicode (e.g. 'work function (W0)' style). Defs may carry $..$.
- Em-dash — and arrows → fine outside SVG.

## Three-instrument figure law (v9.7)
1. BODY SVGs >= 3 per lesson (review seat >= 2): house palette ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5; font "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"; EVERY svg: viewBox + role="img" + aria-label; ZERO overlap, labels >= 12px from edges; captions teach (never 'Figure N.').
2. RASTER SLOT: exactly one `{ kind: 'image' }`, src `/figures/foundation-chemistry/<file>.webp`, alt >= 30 chars, caption >= 20 chars, NO text/numbers in the scene. The orchestrator generates the file.
3. SOLUTION FIGURES: >= 2 per lesson in question `figures: [{ caption, svg }]` fields (review seat >= 1).

## Hard leaks (never appear anywhere)
'Variation of IE Across the Periods and Down the Group', 'Population Issues - Gender and Special Groups', 'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation', and every harness-P13 line.

## Voice
The sibling chapters' voice: warm, concrete, ledger-and-bench metaphors, honest about model limits, examiner-aware. Every number from your brief's pinned set only.

## Deliver
Write the part file, run `bun run docs/research/fchem-ch04-wip/v-fchem<sid>.ts` from /home/z/my-project/lock-in, fix until ENGINE + PINS all green (exit 0). Report part path, word count, harness tail, 3-line summary.
