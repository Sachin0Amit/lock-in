# SPEC_CORE — hindi ch.3 'The Verbal System' (EXAM-GAP LANE, run 23)

Chapter: hindi (languages shelf) ch.3, slug `verbal-system`, 4 planned lessons.
Pin register: `pin_check_hin301.py` **72/72 GREEN (2026-12-15) before any prose**.
References (min 2, 1 real book): Rama Kant Agnihotri, *Hindi: An Essential
Grammar* (Routledge — the grammar pole, banked 2026-11-16 in
LANGUAGES_TOC_SURVEY.md, reused from `hin-ch01-ground`/`hin-ch02-ground`);
the NCERT school register (the Vasant arc); exam ground: CBSE Hindi Course A/B
(code 002/085) syllabus 2025-26 (cbseacademic.nic.in), NTA CUET(UG) section
frames, UPSC Civil Services compulsory Hindi paper frames (upsc.gov.in).
Logged in SOURCE_LOG.md (`hin-ch03-ground`).

## The four seats

| seat | lesson | id | part | engine | quiz key | prereq |
|---|---|---|---|---|---|---|
| A 3.1 | The Tense-Aspect-Mood Census | hin-tam-census | part-hin301.ts | v-hin301.ts | [0,1,2,4,0] | hin-cardinal-numbers |
| B 3.2 | The Transitive-ne Rule | hin-transitive-ne-rule | part-hin302.ts | v-hin302.ts | [1,4,3,0,1] | hin-tam-census |
| C 3.3 | The Participles and the Compounds | hin-participles-compounds | part-hin303.ts | v-hin303.ts | [1,0,4,3,4] | hin-transitive-ne-rule |
| D 3.4 | The Conjunctive Participle's Craft | hin-conjunctive-participle | part-hin304.ts | v-hin304.ts | [4,3,2,0,3] | hin-participles-compounds |

## The hard census (the chapter verifier enforces all)

- word floor >= 6,000 per lesson (countLessonWords); chapter >= 24,000.
- quiz: 5 items x 5 options, `answer` = the PINNED index above, full `explain` each.
- exercises: 15 questions, levels L1x2 L2x3 L3x3 L4x3 L5x2 L6x2, every
  `solution` a steps ARRAY, every `answer` a non-empty string, >= 3 questions
  carry solution `figures` (>= 3 solution figures per lesson).
- body figures >= 4 per lesson, caption PLAIN (no "Figure N" prefix — the reader
  auto-numbers), svg carries aria-label + viewBox; badge digits >= 10.5 units,
  pill labels >= 9.5 with computed width; strokes >= 1.2; vivid warm palette ONLY
  (no blue/indigo, no retired hexes); SVG text plain (no $, no TeX), minus U+2212.
- craft floors per lesson: >= 1 terms, >= 1 derivation, >= 1 formula, >= 1 example,
  >= 1 table; callout tones per lesson: definition + exam + warn + insight all four.
- KaTeX escaping: every TeX command in a TS string is DOUBLE-backslashed
  (`$\\frac{a}{b}$`); no lone backslash-letter anywhere in the file; no visible
  `^` outside $...$ (superscript law: Unicode superscripts or reword).
- Devanagari inline everywhere (TS strings UTF-8; SVG <text> may carry Devanagari
  glyphs; IAST transliteration alongside every glyph).
- sources: ['hin-ch03-ground']; no rasters this chapter (SVG carries all).
- helper prefix per seat (hin3A/hin3B/hin3C/hin3D) on EVERY const/function;
  cross-seat name collisions fail the assembler.
- part file opens: `import type { Lesson } from '../../../src/data/library/types'`
  (path is correct relative to docs/research/hindi-ch03-wip/) and exports
  `export const lessonHin3NN: Lesson = {...}`.
- STRUCTURE: mirror docs/research/hindi-ch02-wip/part-hin201.ts exactly — the
  same block kinds, the same order (callout-definition early, figures interwoven
  with prose paragraphs, table mid-lesson, callout-exam, warn/insight/historical
  callouts, formula, derivation, example, terms, quiz, exercises), the same
  helper layer (Txt/Dev/Line/Rect/ArrowHead/Arrow/Pill + a rounded-rect panel),
  the same Lesson fields (id, number, title, summary, minutes, prerequisites,
  sources, blocks).

## Engine contract (v-hin3NN.ts)

Import the part + countLessonWords; run `bun run` on it and print
`ENGINE: N PASS / 0 FAIL` with N >= 55. The ENGINE section recomputes every
pinned number from primitives declared in the engine (the 8-root infinitive
mint, the 6-person grid + 4 aux endings, the 4-line negative census, the
4-line continuous echo, the 8-form future grid, the 6-TAM census sum 28, the
3 ne-windows, the 4-cell agreement redirect, the 8+6+1 verb-class census,
the 8 ne-pronoun forms, the 3+4+3 participle grids, the 6 vector frames,
the benefactive pair, the 8 -kar chains, the sequencing/means/ne-span drills,
the 95-item chapter total). The PIN section audits the part: id/number exact,
word floor, quiz 5x5 + pinned key + explains, the 15-exercise census
2/3/3/3/2/2, steps-array solutions, solution-figure count >= 3, body
figures >= 4 + plain captions + aria, the palette/escape/badge/pill hygiene,
prerequisites exact, sources exact.

## Seat A — 3.1 'The Tense-Aspect-Mood Census' (hin-tam-census)

Teaches: the verb's full engine. PINNED: the 8-root infinitive mint (खा/जा/पढ़/
लिख/बोल/सो/पी/दौड़ + ना); the 6-person present-habitual grid (मैं खाता हूँ, तू
खाता है, यह/वह खाता है, हम खाते हैं, तुम खाते हो, आप खाते हैं) with exactly 4
distinct aux endings (हूँ, है, हैं, हो; है and हैं each serve 2 rows); the
feminine/plural echoes (खाती है, खाते हैं, खाती हैं); the 3-line negative census
(नहीं precedes the verb, agreement intact: मैं नहीं खाता, वह नहीं खाती, हम नहीं
खाते); the 4-line continuous census (मैं खा रहा हूँ, मैं खा रही हूँ, वे खा रहे
हैं, लड़कियाँ पढ़ रही हैं — the root stays bare, rahā/rahī/rahe echo the SUBJECT);
the 3-line perfect census (मैंने खाया है, उसने खाया है, लड़की गई है — the perfect
of खाना = खा + या, of जाना = गया suppletive); the 8-form future grid (खाऊँगा/
खाऊँगी/खाएगा ×2/खाएँगे/खाओगे/खाएँगे/खाएँगी — every form carries ग, 2 feminine -गी
forms, the 1sg stem खाऊँ + गा, the तुम -ो- ladder); the presumptive (future stem
+ होगा — वह खाता होगा) and the 4-form subjunctive drill (खाऊँ/खाओ/खाए/खाएँ — the
humility register); the TAM census = 6 tenses, 28 drilled rows.
Figure plan: F1 the TAM census wheel (6 tense sectors with row counts); F2 the
6-person present grid (4 aux endings colour-coded); F3 the 8-form future ladder
with the ग marker lit and the 2 feminine -गी forms marked; F4 the negative
placement line (नहीं slots before the verb, agreement stays).
Quiz: 5 items on key [0,3,1,2,3].

## Seat B — 3.2 'The Transitive-ne Rule' (hin-transitive-ne-rule)

Teaches: the ergative surprise. PINNED: the 3 ne-windows (simple past लड़के ने
रोटी खाई, perfect लड़के ने रोटी खाई है, pluperfect लड़के ने रोटी खाई थी); the
4-cell agreement redirect (f.sg object → खाई, m.sg → खाया, f.pl → खाईं, m.pl →
खाए — the verb echoes the OBJECT, never the ने-subject); the 4-line intransitive
exemption (लड़का सोया, लड़की गई, वे हँसे, घोड़ा दौड़ा — no ने ever); the verb-class
census 8 transitive (खाना पीना पढ़ना लिखना देखना करना बनाना तोड़ना) + 6
intransitive (सोना जाना आना हँसना बैठना दौड़ना) + the labile pair पकना/पकाना (the
-ā transitiviser); the 3-line ko-default (माँ ने बच्चे को सुलाया, लड़के ने लड़की
को देखा, उन्होंने हमें बुलाया — the marked object → the 3mp default); the 8
ne-pronoun forms (मैंने हमने तूने तुमने इसने उसने इन्होंने उन्होंने).
Figure plan: F1 the ne decision tree (transitive? → perfective? → object marked?);
F2 the 3-window timeline (3 windows lit, the imperfective dark); F3 the
agreement redirect diagram (the ने arrow points at the subject, the verb's
echo-arrow bends to the object); F4 the ko-default board (3 lines with the 3mp
verbs ringed).
Quiz: 5 items on key [3,2,0,4,2].

## Seat C — 3.3 'The Participles and the Compounds' (hin-participles-compounds)

Teaches: the participle family + the compound craft. PINNED: the 3-species
family (imperfective -ता/-ती/-ते/-तीं, perfective -या/-ई/-ए/-ईं, agentive -ने
वाला); the 4-cell imperfective adjectival grid (दौड़ता घोड़ा, दौड़ती गाय, दौड़ते
घोड़े, दौड़ती गायें — 3 distinct forms, f.pl shares f.sg ती); the 4-cell
perfective grid (टूटा मंच, टूटी कुर्सी, टूटे मंच, टूटी कुर्सियाँ); the 3-cell
agentive drill (बोलने वाला/वाली/वाले — the stem never moves, वाला echoes); the
6-vector compound census (कर देना completion-for-another, कर लेना benefit-to-
self, कर जाना completion-despite, खा जाना eaten-up, पढ़ डालना vivid-quick, उठ
बैठना sudden); the benefactive contrast pair (मैंने उसके लिए खत लिख दिया vs
मैंने अपने लिए खत लिख लिया — दिया out, लिया in); the register total = 19 cells
(4+4+3 grids + 6 vectors + 2 benefactives).
Figure plan: F1 the participle family tree (3 species with their endings);
F2 the imperfective echo grid on 4 nouns (the त-root bare, endings echo);
F3 the vector nuance wheel (6 vectors with their shades); F4 the देना-vs-लेना
benefactive split board (the out/in arrows).
Quiz: 5 items on key [1,0,4,3,4].

## Seat D — 3.4 'The Conjunctive Participle's Craft' (hin-conjunctive-participle)

Teaches: the 'having done' engine. PINNED: the 8-chain -कर mint (खा कर, पढ़ कर,
जा कर, आ कर, देख कर, सुन कर, उठ कर, बैठ कर — every chain root + कर); the
3-chain sequencing drill (खाना खा कर सो गया, पत्र पढ़ कर मुस्कुराया, बाज़ार जा
कर सब्ज़ी लाया — the कर action PRECEDES the main verb); the 2-line ne-spanning
drill (मैंने हाथ धो कर खाना खाया, उसने किताब बंद कर सो गया — ONE ने spans BOTH
clauses, exactly one ने per line); the 3-frame means census (पैदल जा कर, बस में
जा कर, ट्रेन में जा कर — the by-means-of sense); the colloquial -के variant
(बैठके, speech register) vs the written-standard -कर; the craft total = 16
drilled frames (8+3+2+3).
Figure plan: F1 the -कर machine (root + कर → the chain link); F2 the 2-action
timeline (खा कर THEN सो गया — the order arrows); F3 the means board (3 travel
frames with pictogram chips); F4 the ne-spanning diagram (one ने arc covering
both clauses).
Quiz: 5 items on key [4,3,2,0,3].

## The seat law (all four)

Write-early-often: the part file is written in STAGES and saved after every
stage — (1) the helper block + palette, (2) the body figures, (3) the body
prose blocks, (4) the terms/derivation/formula/example/table blocks, (5) the
quiz, (6) the exercises, (7) the engine v-file — then run the engine green,
fix at source. A seat that dies mid-file leaves its staged saves; the
orchestrator restarts from what landed. Never restart from zero on a partial.
