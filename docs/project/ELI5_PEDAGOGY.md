# ELI5 PEDAGOGY — the retrofit standard (owner directive 2026-12-28)

**Owner directive, verbatim:** *"BOOKS WHICH ARE ALREADY AUTHRORED MAKE SURE
ALL ARE WRITTEN IN eli5 pedagogy so reauthore all the already written book
from strat till the end"* — every already-authored book of the library is
re-authored, from its first lesson to its last, so the whole library reads
in ELI5 pedagogy: *explain it like I'm five.*

**Status:** binding on ALL lanes, both prospectively (every NEW lesson is
authored in this voice from the moment the law was recorded) and
retroactively (the ELI5 RETROFIT campaign, state in
`docs/project/ELI5_RETROFIT_POINTER.json`, walks every already-authored book
chapter by chapter, lesson by lesson). This file is the operational
standard: what the voice is, what never changes, and how a retrofit pass is
gated. `BOOK_FORMAT.md` keeps the structural contract; this file re-voices
the words that fill it. Where the Cengage presentation law (formal
definitions, solution chains, no step numbers) and this law meet, BOTH hold:
the formal definition stays as the "grown-up words" anchor, and the ELI5
voice carries everything around it.

---

## 1. What ELI5 means here (the voice, concretely)

ELI5 is a **voice**, not a content cut. The child-friendly voice explains
each idea first inside a five-year-old's world — toys, cookies, school
bags, kitchens, playgrounds, bedtime — and only then names the technical
thing. Depth is untouched: every fact, number, figure, exercise, quiz and
solution survives; the words that carry them become simple, warm and short.

The seven laws of the little reader:

1. **Tiny sentences.** Aim ≤ 15 words; hard cap ~25. One idea per
   sentence. A sentence with two ideas is two sentences.
2. **Home first, then the term.** Every new idea opens inside the child's
   world before the technical name arrives. *"A school bag holds your
   books until you need them. The computer's school bag is called
   **memory**."* The official name is always given — an ELI5 lesson that
   never names the term teaches nothing — but it arrives second, wrapped
   in the plain picture.
3. **Name and gloss.** Every technical word gets a one-line plain gloss at
   FIRST use, right next to the bold name. The glossary `terms` entry then
   repeats the official meaning.
4. **Warm coach voice.** Direct address (*you*), tiny questions to the
   reader (*"Can you guess what it does next?"*), steady encouragement
   (*"That is the whole trick. Really."*). No sarcasm, no baby talk, no
   condescension — a five-year-old is respected, never talked down to.
5. **Show, then tell.** Every number arrives with a tiny concrete scene
   first (one cookie, two cookies …) and the formal statement after it.
   Tables, figures and equations stay exactly as they are; the prose
   around them points at them plainly.
6. **Keep every pin.** Facts, dates, numbers, answers, quiz keys, lesson
   ids, block structure, figure code and pinned phrases are UNTOUCHED
   (the full never-touch list, §2). ELI5 re-voices; it never rewrites
   reality.
7. **Never thin.** The standing completeness law holds absolutely: no
   block removed, no exercise dropped, no figure lost, no derivation
   shortened into a shrug. The verifier's word floors keep guarding depth;
   an ELI5 lesson may grow fatter (simple words take more room) but never
   thinner.

**Math stays math.** `$...$` KaTeX spans, `latex:`/`formula:` fields and
equation blocks keep their exact source. The superscript notation law
(amendment 15) and the numbering-visibility law (amendment 16) keep
holding. Only the words around the math simplify.

**The Cengage anchors stay.** Definition callouts keep their formal
opening (*"X is said to be … if …"*) — that sentence IS the official
definition — and gain an ELI5 gloss line after it inside the same callout
(*"In five-year-old words: …"*). Solution chains keep the connective
staircase (Sol. inline, Now,/So,/Hence, ∴ terminal answer line, no step
numbers); each line's WORDS simplify, its math and its answer never move.

## 2. The never-touch list (absolute, every retrofit lesson)

- **Lesson `id`, `number`, `title`, `prerequisites`, `sources`** — stable
  forever; readers' progress and bookmarks hang on them. Lesson titles are
  already short; they do not change.
- **Block structure**: the kind, count and order of blocks. A `para` stays
  a `para` with a new voice; nothing is merged, split, added or dropped.
- **All SVG helper functions and `figure` blocks**: byte-identical (the
  figures lane owns figures; captions may re-voice but keep every pinned
  token, and every caption keeps teaching — it stays a caption that
  names what the figure shows).
- **`image` blocks**: `src`, `alt` keep their facts (alt may re-voice, keep
  the same described scene); captions re-voice keeping pinned tokens.
- **Every number, date, answer, quiz `answer` index, roster member,
  witness pair and pinned phrase** listed in the chapter's verifier pin
  sections. The spec handed to each retrofit agent carries its lesson's
  pin list verbatim; a retrofit that breaks a pin is not done.
- **`algorithm` code lines, `formula` latex, `equation` math** — exact.
- **`concepts` chips** — the same key phrases (they feed search and
  recaps); reword only a chip that is genuinely a sentence, never a term.
- **`objectives`** — keep the "…you can" pattern; re-voice the tail.
- **`terms` entries**: the TERM keeps its official name; the DEF may
  re-voice (simpler words, same meaning).
- **The examiner's honesty**: exam-style labels, "not a real past paper"
  disclaimers and historical witness sentences stay honest and stay.

## 3. What DOES change (the retrofit surface)

- `para` texts — the main surface: full ELI5 re-voice.
- `callout` `text` (and `title` only where it is prose, not a term).
- `heading` texts — simpler words, same sections (same block order).
- `example` `title` (crisper, plainer problem statement) and `steps`
  wording — the moves, connectives and numbers stay.
- `derivation` step `explanation` prose — the `label` stays plain words,
  the `result` keeps its `$math$`; the reasoning words simplify.
- `exercises` question `text`, `hint`, `solution` step words, `answer`
  words — every number, unit, connective and the final answer value stay;
  the sentences around them become small and kind.
- `quiz` `q`, `options`, `explain` — question stems re-voice; options keep
  their fact tokens; `explain` re-voices around the pinned facts.
- `terms` defs, `formula` `note`, `table` cells that are prose (cells with
  math stay exact), chapter `summary`, book `description` (at book close).
- `objectives` tails.

## 4. Gates (every retrofit chapter)

1. The chapter verifier: **0 fails** (pins prove the facts survived).
2. Scoped `tsc` (or repo-wide, when it is clean): 0 new errors.
3. `eslint` on the touched files: 0.
4. `bun run lib:pack` regenerates + `bun run lib:check` PASS.
5. The word floors and every census bar in the verifier stay green.
6. Route 200 + reader smoke (KaTeX renders, quiz plays, figures render)
   per the standing gate law; VLM screenshot sweeps may ride as recorded
   debt per the honest-deferral law, exactly as the authoring lanes do.
7. Every retrofit run ends: ledgers appended, pointer advanced,
   PAT push, ls-remote record. No token anywhere, ever.

## 5. Worked example (the voice, before → after)

**Before (current, ch.1 lesson 1.1):**
> "A pocket calculator and a room-sized machine share one arithmetic
> trick: both of them add. Press $62 + 48$ on the calculator and $110$
> comes back; feed the same numbers to the giant and its circuits return
> the same $110$. Yet nobody calls the calculator a computer, and everybody
> called the giant one — ENIAC, properly met below, was announced to the
> world on 14 February 1946. The difference is not speed and not size; it
> is structure…"

**After (ELI5 voice, same pins kept):**
> "Try a tiny game. Press $62 + 48$ on a pocket calculator. It says
> $110$. Now feed $62 + 48$ to a machine as big as a whole room. It says
> $110$ too. Same answer. So why is nobody calling the calculator a
> computer? And why did the whole world call the giant one a computer? The
> giant was ENIAC. It was shown to the world on 14 February 1946. The
> answer is not speed. It is not size either. It is the way the machine is
> **built** — its structure. That is what this lesson is about."

Both carry the same facts (62+48=110, ENIAC, 14 February 1946); the second
one a five-year-old can follow.
