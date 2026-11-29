# SEAT cf82 — CS RUN 15 swarm, chapter 8 'The Synthesis and the Doorstep'
## Lesson 8.2 'The Computer in Society: an Honest Look'

Read `docs/research/cf-ch08-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch08-wip/v-cf82.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch08-wip/part-cf82.ts`
Unique prefix for EVERY helper/palette/const: `cf82` / `c82` / `f82` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-the-computer-in-society-an-honest-look'`,
  `number: '8.2'`,
  `title: 'The Computer in Society: an Honest Look'` (VERBATIM)
- `prerequisites: ['cf-security-basics-for-every-user']`
- `sources: ['cs-cf-web-ground-ch08']`
- `quiz` key (5 items): `[0, 4, 3, 2, 1]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **Opening frame**: the machine changed society; this lesson looks at the
   bill honestly — who is included, who is not, what work becomes, what AI
   actually is (and is not), and what the machine leaves behind when it
   dies. Every number below was verified against the named source this run.
2. **The digital divide** (ITU Facts and Figures, 2024 + 2025):
   - 2025: about **6 billion online (~three-quarters of the world)**,
     **2.2 billion offline**; **5G covers 55%** of the world population;
     **84%** of people in high-income countries have 5G access vs **4%**
     in low-income (an **80-point** gap); a typical high-income user
     generates **~8x** the mobile data of a low-income user.
   - 2024: **5.5 billion online (68%)**, **2.6 billion offline**;
     **93%** online in high-income vs **27%** in low-income countries
     (a **66-point** gap).
   - Say the shape: the divide is no longer only about CONNECTION — it is
     about speed, reliability, affordability and skills (ITU's own
     'meaningful connectivity' frame).
3. **Work and automation** (WEF Future of Jobs Report 2025, published
   7-8 Jan 2025, 1,000+ employers): by 2030 **170 million jobs created**
   (14% of today's employment), **92 million displaced** (8%), **net
   +78 million**; churn touches **22%** of today's jobs;
   creation:displacement ratio **~1.85**. Nearly **40% of skills will
   change**; **63%** of employers cite the skills gap as the top barrier;
   **77%** plan upskilling; **41%** expect AI-driven workforce reduction;
   **86%** expect AI and information processing to transform their
   business. Fastest-growing roles include Big Data Specialists, Fintech
   Engineers, AI/ML Specialists, Software Developers; cashiers and
   administrative assistants decline — and graphic designers newly join
   the declining list. THE HONEST HEADLINE: the jobs MOVE more than they
   vanish; the individual risk is real, the aggregate is growth.
4. **AI named honestly** (the doorstep of the shelf's AI family):
   THE MILESTONE LADDER (OUR OWN retelling, dates pinned):
   **1950** Turing, 'Computing Machinery and Intelligence' (the imitation
   game) -> **1956** the Dartmouth workshop coins 'artificial
   intelligence' (gap 6 years) -> **1966** ELIZA, the first chatbot
   illusion -> **1997** Deep Blue beats Kasparov (gap 31) -> **June 2017**
   'Attention Is All You Need', eight authors at Google, the Transformer
   architecture (gap 20) -> **30 November 2022** ChatGPT launches (gap 5);
   ~**100 million users within two months** (a UBS estimate widely
   reported — LABEL IT AN ESTIMATE). 2022 to 2026 = 4 years of the public
   LLM era. What an LLM actually does: predicts the next TOKEN (a sub-word
   unit) — stated plainly, no mysticism. THE HONESTY CENSUS (OUR OWN
   four limits, teach each): **hallucination** (fluent but false),
   **training-data cutoff** (the world moved on), **bias inherited from
   data**, **no guaranteed understanding** (prediction is not truth).
5. **E-waste and sustainability** (Global E-waste Monitor 2024,
   UNITAR/ITU): a record **62 Mt** of e-waste in 2022 — **7.8 kg per
   person per year**; only **22.3%** formally collected and recycled
   (= **13.8 Mt**), so **77.7% = 48.2 Mt** uncollected; generation up
   **82% from 2010** (an implied 2010 baseline of **~34.1 Mt**); on track
   for **82 Mt by 2030 (+32%)**; documented recycling rises FIVE TIMES
   slower than generation. THE 3-R LADDER pinned in order:
   **reduce > reuse > recycle**. What e-waste carries: metals worth
   recovering and toxins worth containing (say both honestly, no scare
   prose).
6. **Digital citizenship** (NCERT Class XI Informatics Practices ch.6
   'Societal Impacts' ground): netiquette for net surfing and social
   media, the digital footprint recap from 7.3 (active = what you post;
   passive = what is collected about you), data protection instincts.
   Accessibility belongs here too: the same I/O census from ch.2 that
   names your devices names the assistive ones (screen readers, switches)
   — the divide includes ability, and design answers it.
7. **The doorstep**: this lesson is the honest on-ramp to the shelf's AI
   family (Artificial Intelligence, then Machine Learning, Deep
   Learning, NLP, Computer Vision, Generative AI and LLMs) — the
   vocabulary you just met is the ticket.

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE TWO GAPS': paired bars — 93 vs 27 (2024 internet use,
  high vs low income) and 84 vs 4 (2025 5G access) — bar lengths computed
  from the percentages, gaps annotated (66 points / 80 points).
- FIG B (body) 'THE MILESTONE LADDER': the 1950-2022 timeline, six
  milestones on a computed horizontal axis with the 6/31/20/5-year gaps
  marked.
- FIG C (body) 'THE 62-MT FLOW': the 2022 e-waste split (22.3% = 13.8 Mt
  collected vs 77.7% = 48.2 Mt uncollected) with the 82 Mt 2030
  projection arm and the 34.1 Mt 2010 baseline arm.
- FIG D (body) 'THE JOBS BALANCE': 170 created vs 92 displaced vs the
  net 78 beam (all three lengths computed from the numbers).
- SOLUTION figures (>= 4): a per-capita e-waste strip (7.8 kg/year to a
  weekly figure); a divide arithmetic grid (percent-point gaps); an
  AI-claims honesty checklist board; a skills-change pie or ladder (40%
  changing, honestly labelled WEF).

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
divide arithmetic (percent points, who is offline), the WEF
created/displaced/net triangle, milestone ordering and gap arithmetic,
the four AI limits applied to real claims, e-waste mass arithmetic (Mt,
per capita, the recycled share), 3-R ordering, footprint
active-vs-passive classification. Include a `terms` bank (digital
divide, meaningful connectivity, automation, token, hallucination,
training-data cutoff, bias, e-waste, netiquette, digital footprint) and
an `exam` callout (NCERT 'Societal Impacts' register — e-waste, digital
footprint, netiquette — + CBSE IX-X IT ground, honestly labelled).
