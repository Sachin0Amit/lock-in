# HINDI ch.5 "The Vocabulary's Registers" — SPEC CORE (exam-gap RUN 47, 2026-12-24)

The self-contained contract for the four seats. Subagents see THIS spec (inline in their
prompt) + nothing else of the repo. Everything below is PINNED by
`pin_check_hin501.py` (42/42 GREEN, pre-prose) — a seat may add words, never numbers.

## Output files (exact)

- Seat A: `docs/research/hindi-ch05-wip/part-hin501.ts` + `docs/research/hindi-ch05-wip/v-hin501.ts`
- Seat B: `docs/research/hindi-ch05-wip/part-hin502.ts` + `docs/research/hindi-ch05-wip/v-hin502.ts`
- Seat C: `docs/research/hindi-ch05-wip/part-hin503.ts` + `docs/research/hindi-ch05-wip/v-hin503.ts`
- Seat D: `docs/research/hindi-ch05-wip/part-hin504.ts` + `docs/research/hindi-ch05-wip/v-hin504.ts`

Part shape (the ch-04 precedent, part-hin401.ts): one file, header comment
`hindi — chapter 5 — lesson 5.N "…" (SEAT X of the hindi-ch05 authoring swarm)`,
`import type { Lesson } from '../../../src/data/library/types'` (path from the wip dir),
its own prefixed const palette block (`hin5Ac` for seat A), its own prefixed SVG builder
functions (`hin5AxSvg(...)`), and at the bottom `export const lessonHin50N: Lesson = { … }`.
NO other exports. Engine v-file: imports its part, re-checks every pinned number + the
format census below, prints exactly `ENGINE: <N> PASS / 0 FAIL` (N ≥ 45) and exits.

## Lesson object contract (all seats)

- `id` / `number` / `title` exactly per the seat's pinned identity below.
- `concepts`: 5–8 phrases. `objectives`: 4–6 "by the end you will be able to" lines.
- `prerequisites` EXACTLY as pinned. `sources: ['hin-ch05-ground']`.
- `blocks`: the lesson. NO `words` field (the registry counts honestly).

## Format census (the verifier asserts all of it)

- ONE quiz block: `kind: 'quiz'`, 5 items, every item `options` length EXACTLY 5,
  `answer` index per the seat's PINNED KEY, every item carries `explain`.
- ONE exercises block: `kind: 'exercises'`, sets in order L1:2, L2:3, L3:3, L4:3, L5:2,
  L6:2 = 15 questions. Every question `{ q, solution: [lines…], answer: '…' }` —
  `solution` is a STEPS ARRAY (Cengage chain: first line `Sol. — …`, later lines led by
  `Now,` / `Then,` / `So,` / `or` / `Case (i):` / `Hence,`, one move per line, terminal
  `answer` string carries the ∴ content). ≥ 3 questions across the sets carry solution
  FIGURES (a `figures?: [{ caption, svg }]` array on the question) — the total per lesson
  must be ≥ 3 solution figures.
- ≥ 4 BODY figures (`kind: 'figure'` with `caption` (NOT starting "Figure ") + `svg`).
- Every SVG: `viewBox` set, `role="img"` + `aria-label="…"` on the root `<svg>`,
  text as plain SVG text nodes, minus sign U+2212 in text, NO carets in plain text
  (powers are Unicode superscripts: x², 10⁻³), no `<image>` rasters.
- Craft floors per lesson: ≥ 1 `terms`, ≥ 1 `derivation`, ≥ 1 `formula`, ≥ 1 `example`,
  ≥ 1 `table`. Callout tones across the chapter must include definition + exam + warn +
  insight (each seat plants at least 2 of these tones; the union covers all four).
- Word floor: ≥ 6000 counted words per lesson (countLessonWords: para/heading text,
  callout title+text, terms term+def, table cells, list items, example steps, derivation
  steps, quiz/exercises text all count). Write generously — ch.4's lessons ran 6,000–7,000.
- Devanagari: the lesson is genuinely bilingual — every rule framed in Devanagari with
  the transliteration + gloss in prose (the chapter needs > 3000 Devanagari codepoints).

## Palette law (BOOK_FORMAT vivid warm set ONLY — the book's own verifier law)

Allowed hexes: `#1c1917` ink, `#166534` deep, `#16a34a` green, `#65a30d` lime,
`#0d9488` teal, `#0f766e` teal-ink, `#d97706` amber, `#ea580c` orange, `#dc2626` red,
`#fef3c7`/`#ffedd5` panel fills, `#fcd34d` separators, `#5eead4` faint, `#ffffff` white,
`#fffdf5` paper. FORBIDDEN: any blue/indigo (`#2563eb #1d4ed8 #3b82f6 #4f46e5 #6366f1
#4338ca #60a5fa …`), the 16 retired muted hexes (`#3f6212 #365314 #6b7a72 #b45309
#7c5a2e #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd
#b9c4bd #9a6b2f`), `currentColor` fills on text. Strokes ≥ 1.8 px (the thin-line law
census: 1.8 default, 2.0-2.4 heavy), white paint-order halos on text over busy fills.

## KaTeX escape law (TS string discipline)

Every TeX command inside a TS string is DOUBLE-backslashed (`\\ne`, `\\Rightarrow`);
a lone backslash-letter outside `\\…` and `\\uXXXX` fails the verifier. Carets live
ONLY inside `$…$` spans / `latex:` / `formula:` fields. Roman-list enumerations in prose
use (i), (ii), (iii). No `Answer:`/`Hence:` literal prefixes in `answer` strings.

## The pinned numbers (a seat's prose may ADD words but NEVER change these)

### Seat A — 5.1 "The Three-Storey House"
- id `hin-three-storey-house`, number `5.1`, quiz key `[2,3,1,0,0]`,
  prerequisites `['hin-sov-core-discipline']`.
- The tadbhava–tatsama pair table, EXACTLY 8 rows (tadbhava, tatsama, gloss):
  पानी/जल water; आँख/नेत्र eye; सोना/स्वर्ण gold; फूल/पुष्प flower; गाय/गौ cow;
  रात/रात्रि night; दूध/दुग्ध milk; हाथ/हस्त hand.
- The persianate register, EXACTLY 6 words: अदब (literature, refined manners — Arabic
  route), दुश्मन (enemy — Persian), शौक़ (fondness, hobby — Persian/Arabic), ख़बर (news —
  Arabic), किताब (book — Arabic), वक़्त (time — Arabic).
- The deshaja floor, EXACTLY 4: आग fire (the hearth word), मुँह mouth (the body-core
  word), गाँव village (the settlement word), धागा thread (the craft word).
- The summary arithmetic: 8 + 6 + 4 = 18 word rows across the three floors.

### Seat B — 5.2 "The Modern Floor's Citizenship Line"
- id `hin-modern-citizenship-line`, number `5.2`, quiz key `[2,1,4,0,1]`,
  prerequisites `['hin-three-storey-house']`.
- The naturalised loans, EXACTLY 5: रेल rail (clipped and owned); स्कूल school (plural
  स्कूलों carries Hindi endings); कम्प्यूटर computer (Devanagari phonology); टिकट ticket
  (vowel adapted, word owned); फ़ोटो photo (final vowel clipped).
- The code-mix side, EXACTLY 3: मीटिंग कल है (the English NOUN rides the Hindi frame);
  वह बस्य है (the English ADJECTIVE rides the Hindi copula है); प्लान बनाओ (the English
  NOUN takes the Hindi imperative frame).
- The citizenship line stated ONCE and used throughout: Devanagari script + Hindi
  plural/case endings = naturalised (a citizen); the English form preserved inside a
  Hindi frame = code-mix (a guest).

### Seat C — 5.3 "The Idioms and Proverbs Census"
- id `hin-idioms-proverbs-census`, number `5.3`, quiz key `[1,4,0,2,2]`,
  prerequisites `['hin-three-storey-house']`.
- The muhaavare census, EXACTLY 12 (idiom — literal — actual):
  आँखों का तारा — the star of the eyes — the beloved one; नौ-दो ग्यारह होना —
  nine-two-eleven — to flee, to vanish; अंगूठा दिखाना — to show the thumb — to refuse
  flatly; नाक में दम करना — to stuff breath into the nose — to exasperate; दाल न गलना —
  the lentil will not soften — the scheme will not succeed; आसमान से बातें करना — to
  converse with the sky — to boast wildly; पैरों में ज़मीन खिसकना — the ground shifts
  under the feet — to lose one's footing figuratively; टस से मस न होना — not to budge a
  hair's breadth — to remain unmoved; ईद का चाँद होना — to be the Eid moon — to appear
  after a long wait, rarely; लोहे के चने चबाना — to chew chickpeas of iron — to tackle a
  brutal task; गागर में सागर — an ocean in a pot — a vast depth in a small container;
  एड़ी-चोटी का ज़ोर लगाना — to strain heel and hair-tuft — to try with every fibre.
- The lokoktiyan census, EXACTLY 6 (proverb — literal — moral): जैसा देश, तैसा वेश —
  as the country, so the dress — adapt to the place; बंदर क्या जाने अदरक का स्वाद —
  what does a monkey know of ginger's taste — value is lost on the wrong judge;
  घर की मुर्गी, दाल बराबर — the home hen equals plain lentils — the familiar is
  under-valued; आ बैल, मुझे मार — come, bull, strike me — to invite one's own trouble;
  अंधों में काना राजा — among the blind, the one-eyed is king — the weak comparator
  wins; दूर के ढोल सुहावने — distant drums sound sweet — distance flatters.
- The summary arithmetic: 12 + 6 = 18 idiom rows.

### Seat D — 5.4 "The Gender Memory Method"
- id `hin-gender-memory-method`, number `5.4`, quiz key `[2,4,0,4,3]`,
  prerequisites `['hin-genders-logic']`.
- The gender memory rules, EXACTLY 6, each drilled with 3 examples + 3 drill words in
  the prose: R1 the -ī ending leans feminine; R2 the -ā ending leans masculine; R3 the
  -an/-ant words lean masculine; R4 loans ending -a borrowed masculine, -ī feminine;
  R5 the -at/-iyat Persian route leans feminine; R6 living beings take their natural
  gender, not the ending's.
- The 10-word gender ledger, EXACTLY: घर m house; कमरा m room; दरवाज़ा m door; पेड़ m
  tree; देश m country; किताब f book; चाय f tea; मेज़ f table; दवा f medicine; बात f matter
  (5 masculine + 5 feminine).
- The honest exceptions, EXACTLY 3 + 3: the -ī exceptions are masculine — पानी water,
  पक्षी bird, माली gardener; the -ā exceptions are feminine — दवा medicine, चिड़िया
  bird, भाषा language. दवा appears in BOTH the ledger and the -ā exception row with the
  SAME feminine gender — that echo is deliberate, price it in the prose.

## Figure plan (per seat, ≥ 4 body + ≥ 3 solution)

Seat A: (1) the three-storey house diagram (three labelled floors + the modern annex
bracket), (2) the 8-pair tadbhava→tatsama bridge figure (paired word cards), (3) the
persianate route map (Arabic/Persian → Urdu line → Khari Boli → Hindi), (4) the floor
census bar (18 rows: 8/6/4). Solutions: the pair-sorting flow, the floor-classifier
table-figure, the register-picker wheel.
Seat B: (1) the citizenship line diagram (naturalised vs code-mix gates), (2) the loan
adaptation flow (English → Devanagari phonology → Hindi endings), (3) the frame-ride
figure (the code-mix sentence with the English island), (4) the mixed-register
newspaper line annotated. Solutions: the classifier flow, the loan-ladder, the
frame-anatomy table-figure.
Seat C: (1) the idiom-to-meaning arc (literal image → actual meaning), (2) the 12-idiom
census grid, (3) the proverb ledger strip, (4) the muhaavara-vs-lokokti comparison
panel. Solutions: the literal-image decoder, the idiom-picker flow, the census
table-figure.
Seat D: (1) the six-rule gender engine, (2) the -ī/-ā ladder with the exception
trap-doors, (3) the 10-word ledger balance, (4) the natural-gender override diagram.
Solutions: the gender-decision flow, the exception sorter, the ledger table-figure.

All figures: the BOOK_FORMAT look — boxes/cards/strokes per the palette law, labelled
in Devanagari + transliteration, honest captions that teach.

## Research ground (logged in SOURCE_LOG: the slot-5 rider block)

The RUN 1/14 languages bank (Agnihotri's Hindi: An Essential Grammar's structure — read
for verification, never reproduced; the NCERT school register; the rajbhasha register)
+ this pass's web corroboration of the tadbhava/tatsama/deshaja triad, the persianate
register's shared Hindustani inheritance, and the muhaavare census practice. Every
roster, gloss and example above is OUR OWN compiled register — study-never-reproduce.
