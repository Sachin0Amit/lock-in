# SPEC_CORE — hindi ch.1 'The Devanagari and the Sounds' (EXAM-GAP RUN 14)

Chapter: hindi (languages shelf) ch.1, slug `devanagari-phonetics`, 4 planned lessons.
Pin register: `pin_check_hin101.py` 131/131 GREEN (2026-12-12) before any prose.
References (min 2, 1 real book): Rama Kant Agnihotri, *Hindi: An Essential Grammar*
(Routledge — the structure pole, banked 2026-11-16 in LANGUAGES_TOC_SURVEY.md);
the NCERT school register (Vasant arc); official exam ground: CBSE Hindi (Aadhaar)
code 302 2025-26 PDF (cbseacademic.nic.in), NTA CUET(UG) 2026 bulletin (cuet.nta.nic.in),
ncert.nic.in NTSE page. All logged in SOURCE_LOG.md (`hin-ch01-ground`).

## The four seats

| seat | lesson | id | part | engine | quiz key | prereq |
|---|---|---|---|---|---|---|
| A 1.1 | The Vowels and Their Matras | hin-vowels-and-their-matras | part-hin101.ts | v-hin101.ts | [2,0,0,1,2] | none |
| B 1.2 | The Consonant Vargas | hin-consonant-vargas | part-hin102.ts | v-hin102.ts | [4,0,0,2,3] | hin-vowels-and-their-matras |
| C 1.3 | The Conjuncts and the Nasals | hin-conjuncts-and-nasals | part-hin103.ts | v-hin103.ts | [2,2,0,1,3] | hin-consonant-vargas |
| D 1.4 | The First Reading Weeks | hin-first-reading-weeks | part-hin104.ts | v-hin104.ts | [3,2,2,0,4] | hin-conjuncts-and-nasals |

## The hard census (verify harness enforces all)

- word floor >= 6,000 per lesson (countLessonWords); chapter >= 24,000.
- quiz: 5 items x 5 options, `answer` = the PINNED index above, full `explain` each.
- exercises: 15 questions, levels L1x2 L2x3 L3x3 L4x3 L5x2 L6x2, every
  `solution` a steps ARRAY, every `answer` a non-empty string, >= 3 questions
  carry solution `figures` (>= 3 solution figures per lesson).
- body figures >= 4 per lesson, caption starts "Figure ", svg carries
  aria-label + viewBox; badge digits >= 10.5 units, pill labels >= 9.5;
  strokes >= 1.2; vivid palette ONLY (no blue/indigo, no retired hexes);
  SVG text plain (no $, no TeX), minus is U+2212.
- craft floors per lesson: >= 1 terms, >= 1 derivation, >= 1 formula,
  >= 1 example, >= 1 table; callout tones cover definition + exam + warn +
  insight across the chapter (historical welcome).
- KaTeX escaping: every TeX command in a TS string is DOUBLE-backslashed
  (`$\\frac{a}{b}$`); no lone backslash-letter anywhere in the file;
  no visible `^` outside $...$ (superscript law: Unicode superscripts or
  reword; carets only inside $...$/latex:/formula:/algorithm code).
- Devanagari inline everywhere needed (TS strings are UTF-8; SVG <text> may
  carry Devanagari glyphs; transliterations alongside every glyph).
- sources: ['hin-ch01-ground']; no rasters this chapter (SVG carries all).
- helper prefix per seat (hin1A/hin1B/hin1C/hin1D) on EVERY const/function;
  cross-seat name collisions fail the assembler.

## Engine contract (v-hin10X.ts)

Import the part + countLessonWords; run `bun run` on it and print
`ENGINE: N PASS / 0 FAIL` with N >= 55. ENGINE section recomputes every
pinned number from primitives declared in the engine (the 10-vowel census,
the 13 school census, the 12-form chart row, the 5 minimal pairs, the varga
grid 25 = 5x5, the 33/40/46 censuses, the 7 aspiration pairs, the conjunct
dozen + the join rebuilds (क्+ष==क्ष...), the akshara-join identities
(''.join(parts)==word), the passage census 8/8/8/9 -> 33 over 16 words,
the IAST 11+33, the 12 sight words). PIN section audits the part: id/number
exact, word floor, quiz 5x5 + pinned key + explains, the 15-exercise census
2/3/3/3/2/2, steps-array solutions, solution-figure count >= 3, body figures
>= 4 + captions + aria, the palette/escape/badge/pill hygiene, prerequisites
exact, sources exact.

## The graded passage (1.4, ORIGINAL — ours)

यह एक किताब है। वह एक कलम है। किताब मेज़ पर है। रवि किताब पढ़ता है।
per-word akshara: यह 2, एक 2, किताब 3, है 1, वह 2, कलम 3, मेज़ 2, पर 2,
रवि 2, पढ़ता 3; line totals 8/8/8/9 = 33 over 16 words; IAST: yah, ek,
kitaab, hai, vah, kalam, mez, par, Ravi, padhtaa. मेज़ carries the nukta ज़,
पढ़ता the flap ढ़ (cross-refs to 1.2).
