# SPEC CORE — anatomy ch.6 'The Neuroanatomy Core' (EXAM-GAP LANE RUN 44, 2026-12-23)

You are one of FOUR authoring seats (anat601..604) for the LockIn Library. Your ONLY deliverables:
1. `docs/research/anatomy-ch06-wip/v-anat60N.ts` — the verify-first ENGINE, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/anatomy-ch06-wip/part-anat60N.ts` — the lesson object (`export const lessonAnat60N: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-anat60N.ts ALL GREEN before prose). Then part-anat60N.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/anatomy-ch06-wip/v-anat60N.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/anatomy-ch06-wip/pin_check_anat601.py` (THE PIN REGISTER — 47/47 ALL GREEN; your engine re-checks YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/anatomy-ch05-wip/part-anat501.ts` + `v-anat501.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed to YOUR prefix; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/medical-sciences/anatomy/ch-05.ts` (the shipped assembled shape)

## THE LESSON OBJECT (every seat)
- `number`: '6.N'; the id/title/concepts/prerequisites/sources are in YOUR brief.
- quiz: exactly 5 items, >= 4 options each, `answer` = YOUR pinned key, `explain` >= 40 chars each.
- exercises: exactly 15, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a **steps array** ending in a terminal `answer`; >= 3 of the solutions carry a small SVG.
- figures: >= 4 body + >= 3 solution SVGs; every figure referenced by its surrounding prose.
- No `words` field anywhere; derivation titles/step labels PLAIN; result math inside `$...$` short clauses; derivation + example + terms + formula + table blocks all present; callout tones include definition + exam + warn + insight.
- Exam corner callout (tone 'exam') maps the lesson to NEET PG / USMLE Step 1 / MCAT / FMGE / NEXT (the anatomy book's examDrivers).

## HYGIENE LAWS (the verifier scans for ALL — violations kill the chapter)
- TeX inside TS strings DOUBLE-BACKSLASHED (`$\\frac{a}{b}$`); no lone backslash-letter; no raw dollar outside KaTeX.
- Vivid palette ONLY (warm hues: green/lime/teal/amber/orange/red) — NO blue, NO indigo, NO retired hexes (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e). Hard-coded hexes only.
- SVG text PLAIN: no `$`, minus = U+2212 (−), ranges = en dash, NO caret — powers as Unicode superscripts (10⁻³, cm², m s⁻²).
- Structure strokes >= 1.2; every figure viewBox complete; labels match prose terms exactly.
- Lesson ids kebab-case, globally unique (the pin register proved YOUR id free); stable forever.
- prerequisites point ONLY at WRITTEN lessons (the ids in YOUR brief are pre-verified).
- Cengage voice: definitions open formally + symbolic restatement; example runs with `list marker: 'roman'`; solutions as short worked lines (Sol. pill auto); no step numbers.

## THE NEUROANATOMY REGISTER (what this chapter owns — the no-duplication contract)
The anatomy book owns the human regional-and-clinical register. Neuroanatomy HERE is the CLINICAL map (tracts, levels, areas, vessels — priced for the ward and the exam). The physiology of neurons belongs to medical-physiology; the general/comparative brain to the biology shelf. Write the CLINICAL anatomy voice: every structure carries its consequence (the hemisection receipt, the CN-sign, the stroke territory).
