# SPEC_CORE — hindi ch.2 'The Nominal System' (EXAM-GAP LANE, the run after 17)

Chapter: hindi (languages shelf) ch.2, slug `nominal-system`, 5 planned lessons.
Pin register: `pin_check_hin201.py` **94/94 GREEN (2026-12-14) before any prose**.
References (min 2, 1 real book): Rama Kant Agnihotri, *Hindi: An Essential Grammar*
(Routledge — the grammar pole, banked 2026-11-16 in LANGUAGES_TOC_SURVEY.md, reused
from run 14's `hin-ch01-ground`); the NCERT school register (the Vasant arc); exam
ground: CBSE Hindi Course A/B (code 002/085) syllabus 2025-26 (cbseacademic.nic.in),
NTA CUET(UG) section frames, UPSC Civil Services compulsory Hindi paper frames
(upsc.gov.in). Logged in SOURCE_LOG.md (`hin-ch02-ground`).

## The five seats

| seat | lesson | id | part | engine | quiz key | prereq |
|---|---|---|---|---|---|---|
| A 2.1 | The Gender's Logic and Its Exceptions | hin-genders-logic | part-hin201.ts | v-hin201.ts | [4,1,2,4,3] | hin-first-reading-weeks |
| B 2.2 The Postpositional Vibhakti Census | hin-vibhakti-census | part-hin202.ts | v-hin202.ts | [1,4,2,1,3] | hin-genders-logic |
| C 2.3 The Pronouns' Register | hin-pronouns-register | part-hin203.ts | v-hin203.ts | [2,0,3,2,4] | hin-vibhakti-census |
| D 2.4 The Adjective's Agreement | hin-adjectives-agreement | part-hin204.ts | v-hin204.ts | [3,1,4,0,3] | hin-pronouns-register |
| E 2.5 Cardinal Numbers | hin-cardinal-numbers | part-hin205.ts | v-hin205.ts | [4,2,0,1,4] | hin-adjectives-agreement |

## The hard census (the chapter verifier enforces all)

- word floor >= 6,000 per lesson (countLessonWords); chapter >= 30,000.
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
- sources: ['hin-ch02-ground']; no rasters this chapter (SVG carries all).
- helper prefix per seat (hin2A/hin2B/hin2C/hin2D/hin2E) on EVERY const/function;
  cross-seat name collisions fail the assembler.
- part file opens: `import type { Lesson } from '../../../src/data/library/types'`
  (path is correct relative to docs/research/hindi-ch02-wip/) and exports
  `export const lessonHin2NN: Lesson = {...}`.

## Engine contract (v-hin2NN.ts)

Import the part + countLessonWords; run `bun run` on it and print
`ENGINE: N PASS / 0 FAIL` with N >= 55. The ENGINE section recomputes every
pinned number from primitives declared in the engine (the 9+5 pair grid, the
17-word exception census, the oblique transforms, the genitive cascade, the
36-cell pronoun grid, the tier ladder, the adjective grid, the number census,
the Indian comma function, the un- family arithmetic). The PIN section audits
the part: id/number exact, word floor, quiz 5x5 + pinned key + explains, the
15-exercise census 2/3/3/3/2/2, steps-array solutions, solution-figure count
>= 3, body figures >= 4 + plain captions + aria, the palette/escape/badge/pill
hygiene, prerequisites exact, sources exact.

## Seat A — 2.1 'The Gender's Logic and Its Exceptions' (hin-genders-logic)

Teaches: the gender's prediction method. PINNED: the 9 kinship -ā/-ī pairs
(लड़का/लड़की, बेटा/बेटी, दादा/दादी, नाना/नानी, चाचा/चाची, मामा/मामी, पोता/पोती,
भतीजा/भतीजी, साला/साली) + the 5 -ak-derived professional pairs (अध्यापक/अध्यापिका,
लेखक/लेखिका, गायक/गायिका, नर्तक/नर्तकी, पाठक/पाठिका) = 14 matched pairs; the
exception census = 17 named words in 4 classes: 3 -ī masculines (हाथी, पानी,
आदमी), 2 -ā feminine classes (माता + the -iyā family चिड़िया), 5 loan keepers
f (किताब, दीवार, मुश्किल, सरकार, ज़रूरत), 7 unpredictable natives (रात, बात,
आँख f; हाथ, दिन, घर, शहर m — 3f/4m split); the agreement triplet (adjective +
verb + genitive all echo: अच्छा घोड़ा दौड़ता है / घोड़े का; अच्छी गाय दौड़ती है /
गाय की); the verb-echo drill pairs घोड़ा/गाय, लड़का/लड़की.
Figure plan: F1 the 4-step prediction ladder (ending → class → loan → dictionary);
F2 the 14 matched pairs as a chip grid; F3 the 17-word exception board (4 classes
with counts); F4 the agreement triplet echo diagram (one noun, three echoes).
Quiz: 5 items on key [4,1,2,4,3].

## Seat B — 2.2 'The Postpositional Vibhakti Census' (hin-vibhakti-census)

Teaches: the postpositional engine. PINNED: 7 forms / 8 jobs (से carries two:
with/by + from); the oblique table 4 cells computed — m.sg -ā→-e (लड़का→लड़के),
unchanged otherwise (घर, आदमी, लड़की, किताब); m.pl -े→-ों (लड़कों, घरों) else +ों
(किताबों); f.pl ियाँ→ियों (लड़कियों); the genitive cascade 4 cells / 3 distinct
forms (kā m.sg, ke m.pl, kī f.sg=f.pl); the genitive chain marks EVERY link
(लड़के की दादी की किताब — 2× की); ne = 3 perfective windows only (simple past,
perfect, pluperfect; never intransitive लड़का सोया); the double-agreement surprise
(लड़के ने रोटी खाई — f object → f verb); ko's 3 jobs (specific-human accusative,
dative-experiencer मुझे भूख है, infinitive purpose); meṃ/par/tak locatives.
Figure plan: F1 the 4-cell oblique table (computed grid); F2 the 8-job wheel of
the 7 forms; F3 the ne-window timeline (3 windows lit, 2 dark); F4 the genitive
cascade chain (लड़के की दादी की किताब with per-link tags).
Quiz: 5 items on key [1,4,2,1,3].

## Seat C — 2.3 'The Pronouns' Register' (hin-pronouns-register)

Teaches: the pronoun system. PINNED: the 9-row grid × 4 case forms = 36 cells:
मैं/मुझे/मैंने/मेरा, हम/हमें/हमने/हमारा, तू/तुझे/तूने/तेरा, तुम/तुम्हें/तुमने/
तुम्हारा, आप/आप को/आपने/आप का, यह/इसे/इसने/इस का, वह/उसे/उसने/उस का, ये/इन्हें/
इन्होंने/इन का, वे/उन्हें/उन्होंने/उन का; the demonstrative near/far pair यह/वह
+ plurals ये/वे; the 3-tier politeness ladder (तू जाता है intimate / तुम जाते हो
familiar / आप जाते हैं formal; तू+feminine जाती); the 7 interrogatives (कौन क्या
कहाँ कब क्यों कैसा कितना) of which exactly 2 inflect (कैसा, कितना — each 3 forms);
the reflexive अपना/अपनी/अपने pointing back to the subject.
Figure plan: F1 the 36-cell pronoun grid (compact, tiered colour); F2 the
politeness tier ladder (3 steps with verb endings); F3 the demonstrative distance
axis (yeh/ye near — vo/ve far); F4 the interrogative family (7 chips, 2 marked
inflecting).
Quiz: 5 items on key [2,0,3,2,4].

## Seat D — 2.4 'The Adjective's Agreement' (hin-adjectives-agreement)

Teaches: the adjective engine. PINNED: the -ā inflecting grid 4 cells / 3 distinct
suffixes (-ā m.sg, -ī f.sg, -e m.pl, -ī f.pl — f.pl shares f.sg; the m.pl -e also
doubles as the m.sg oblique form = the overlap cell); the acchā four-way (अच्छा/
अच्छी/अच्छे/अच्छी); the invariant class = 5 (ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट)
— one form for all four cells (ख़राब लड़का AND ख़राब लड़की); the comparative
standard-marker से (राम श्याम से लंबा है — heights पिन: राम 175 > श्याम 168) and
the superlative सबसे (सबसे लंबा = हरि 182, brute-forced max of 175/168/182);
the agreement targets: noun + verb echo + genitive.
Figure plan: F1 the 4-form agreement grid (computed); F2 the inflecting-vs-
invariant split board (5 invariants); F3 the से/सबसे comparison ladder (175/168/
182 with the max ring); F4 the genitive-chain agreement (अच्छे लड़के की किताब —
two agreement arrows).
Quiz: 5 items on key [3,1,4,0,3].

## Seat E — 2.5 'Cardinal Numbers' (hin-cardinal-numbers)

Teaches: the number system. PINNED: the ones 0-10 = 11 words (शून्य एक दो तीन
चार पाँच छह सात आठ नौ दस); the teens 11-20 = 10 (ग्यारह बारह तेरह चौदह पंद्रह
सोलह सत्रह अठारह उन्नीस बीस; पंद्रह = 15); the tens ladder = 9 (बीस 20 तीस 30
चालीस 40 पचास 50 साठ 60 सत्तर 70 अस्सी 80 नब्बे 90 सौ 100); the un- minus-one
family = 7 members (19 उन्नीस, 29 उनतीस, 39 उनतालीस, 49 उनचास, 59 उनसठ, 69
उनहत्तर, 79 उन्यासी — every n+1 is a tens word) + the 2 breakers (89 नवासी,
99 निन्यानवे); 21 इक्कीस, 25 पच्चीस; the Indian comma law computed (lakh = 10⁵
= 100,000 → '1,00,000'; crore = 10⁷ = 10,000,000 = 100 lakh → '1,00,00,000';
1234567 → '12,34,567'; 2500000 → '25,00,000'; grouping = last 3 then pairs of 2);
the 4 irregular ordinals (पहला, दूसरा, तीसरा, चौथा) + the -vāṃ class 5-10
(पाँचवाँ, छठा, सातवाँ, आठवाँ, नौवाँ, दसवाँ) with gender agreement पाँचवाँ m /
पाँचवी f; numbers 2+ take plural nouns (दो लड़के, तीन लड़कियाँ); the
measure-singular law (दस किलो चावल).
Figure plan: F1 the 0-100 number line with the tens ladder; F2 the un- minus-one
family board (7 members + the 2 breakers marked); F3 the Indian comma grouping
machine (1234567 → 12,34,567 stepwise); F4 the lakh/crore tower (10⁵/10⁷ with
Unicode superscripts).
Quiz: 5 items on key [4,2,0,1,4].

## The seat law (all five)

Write-early-often: the part file is written in STAGES and saved after every
stage — (1) the helper block + palette, (2) the body figures, (3) the body
prose blocks, (4) the terms/derivation/formula/example/table blocks, (5) the
quiz, (6) the exercises, (7) the engine v-file — then run the engine green,
fix at source. A seat that dies mid-file leaves its staged saves; the
orchestrator restarts from what landed. Never restart from zero on a partial.
