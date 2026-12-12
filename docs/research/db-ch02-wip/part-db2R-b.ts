import type { Block } from '../../../src/data/library/types'

// part-db2R-b.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', middle third:
// the three bloodlines (the set law, closure, the declarative mirror), then the
// spaced-repetition week plan. The builder db2RWeekSvg lives in part-db2R-a.ts
// and is referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws the Model Runs On',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 2 said; a bloodline tells you what the rest of the book will keep saying. In this book’s sense, a bloodline is a law that entered quietly in one seat of the unit and then recurs everywhere later — the connective tissue that makes many chapters one book rather than separate furniture. Unit 2 leaves exactly three: the set law, closure, and the declarative mirror. Each deserves a full recall here, because from Chapter 3 onward each will be assumed — used, relied on, built upon — and never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours. The Mathematics shelf owns the deep ground beneath all three — set theory beneath the first two, first-order logic beneath the third — and this book cross-references that ground without duplicating it; the bloodlines are the database side’s own statement of the same laws.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the set law: a relation is a set of tuples, and duplicates are not merely discouraged — they are impossible, because a set cannot contain the same element twice. The unit earned the law at the tables, the mids unique and the loan rows unique as pairs, but the law’s loudest witness is the projection: $\\pi_{city}(member)$ takes 5 tuples to 3 — Pune, Delhi and Nashik — because the two Pune rows collapse to one set element and the two Delhi rows to another; $\\pi_{genre}(loan)$ collapses 5 to 3 the same way; and $\\pi_{name}(member)$ returns all 5, because the names were distinct to begin with. The law collapses repeats; it never deletes information. Generalized, it is one inequality: a projection’s tuples can never outnumber its source’s.',
  },
  {
    kind: 'equation',
    latex: '\\left| \\pi_A(r) \\right| \\;\\le\\; \\left| r \\right|',
    note: 'The set law at the projection, on the pinned walks: $\\pi_{name}(member)$ returns 5 of 5 — the names never repeat; $\\pi_{city}(member)$ collapses 5 to 3 — Pune, Delhi, Nashik; $\\pi_{genre}(loan)$ collapses 5 to 3 — classic, drama, thriller. The law binds the union and the difference the same way: both are set operations before they are table operations.',
  },
  {
    kind: 'para',
    text: 'Follow the law forward and it explains the census’s strangest-sounding lines. The join’s Cara doubled is the law behaving correctly, not failing: her two loans are two distinct tuples, and the set keeps both. Esha dropped is the law’s other face — the glue being the shared mid, and she has none. The union’s census of 4 is the law refusing to double-book: the Pune and Delhi selections are disjoint in our roster — no member lives in both — so all 4 survivors are honest additions, but the law is why no union ever counts a tuple twice. And when Chapter 3 arrives, the law returns wearing industry clothes: the standard’s plain select historically kept duplicates unless you asked it not to — the bag-versus-set distinction it inherited from the world of files — and every serious query you will write asks. The set law is the first thing the industrial voice will make you say out loud.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is closure: every operation of the algebra takes relations as input and returns a relation as output, so any output can feed the next operation — queries compose into pipelines, and a pipeline is a plan rather than a program. The unit’s own census is a composed chain wearing two operations: $\\pi_{name}(\\sigma_{city = Pune}(member))$ selects the Pune members — 2 tuples, Ana and Cara — and projects the names — still 2, and still a relation, so a third operation could follow. The algebra’s last two pieces exist for closure’s sake: ρ renames a relation or its attributes so a pipeline’s stations can be told apart, and ←, the assignment arrow, names an intermediate so a long chain reads as steps rather than one unreadable line. Procedurality — the algebra’s how — is closure’s personality: the pipeline’s order is part of its meaning.',
  },
  {
    kind: 'para',
    text: 'Closure is also what makes the completeness theorem stateable at all. The calculus mirrors expressions, not fragments: a whole pipeline — select, then join, then project — has one calculus mirror, because the mirror describes the pipeline’s output, and the output is one relation whatever the pipeline’s length. Run the bloodline forward: when Chapter 3’s optimizer rewrites your declarative query into a cheaper pipeline, it is spending closure like currency — the rewrite is legal precisely because every rearrangement still begins and ends in relations. The engine chapters inherit the same law: the query processor’s whole job is navigating the space of pipelines that closure guarantees all compute the same relation. Hold closure tightly because it is the quietest of the three — no symbol of its own, no operation you can point at — and therefore the easiest to forget you are using.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is the declarative mirror. The algebra is procedural — it says how, operation by operation; the calculus is descriptive — it says what, by predicate; and the completeness equivalence proves the two voices intertranslatable, so choosing between them is choosing an accent, not a power. The unit earned the mirror on one question asked twice: the loans due 03-02. The tuple walk, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, binds whole tuples and filters them by predicate — 2 loans walk out, Sahib on m1 and Vastra on m3. The domain walk binds attribute values with the existential quantifier — there exist a mid, a genre and a due date forming a loan row with this film and that due date — and names the same 2 films from the one shared attribute. Same question, same answer, two binding styles; the quantifier census keeps the styles honest, the tuple calculus binding t, the domain calculus binding attributes with ∃ and, where a universal claim is needed, ∀.',
  },
  {
    kind: 'equation',
    latex: '\\{\\, t \\mid t \\in loan \\;\\wedge\\; t.due = \\text{03-02} \\,\\} \\;\\;\\equiv\\;\\; \\sigma_{due = \\text{03-02}}(loan)',
    note: 'Completeness in one line, on the pinned walk: the tuple calculus and the selection return the same 2 loans — Sahib on m1, Vastra on m3 — and the domain walk names the same 2 films from the shared due attribute. Every algebra expression has a calculus mirror, and every calculus query an algebra translation: the voices differ, the answers do not.',
  },
  {
    kind: 'para',
    text: 'Follow the mirror forward and you are already standing on Chapter 3’s doorstep, because the standard’s where-clause is a calculus predicate wearing industry clothes — named here, opened there, never early. The descriptive voice is also the examiner’s favorite: a GATE item that hands you a predicate and asks for the pipeline is asking you to walk the mirror backward, and one that hands you a pipeline and asks what it returns is asking you to walk it forward. The bloodline’s last gift is stylistic. You will spend your career writing in the descriptive voice — saying what you want — and the engine will spend its career in the procedural one — building how to get it. The unit made you bilingual while the stakes were five tuples; the rung ahead raises the stakes and keeps the two languages.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'relation', def: 'a set of tuples over a fixed set of attributes — member with its 5×3 roster is a relation; duplicates are impossible because a relation is a set.' },
      { term: 'tuple', def: 'one row — one value for each attribute of the schema, drawn from that attribute’s domain; (m1, Sahib, classic, 03-02) is a tuple of loan.' },
      { term: 'domain', def: 'the declared set of values an attribute may carry; the domain census ran 3 values to a member tuple and 4 to a loan tuple.' },
      { term: 'superkey', def: 'a set of attributes that identifies tuples — {pid, name} identifies every patron, but it is only a superkey, because identification is not yet craft.' },
      { term: 'candidate key', def: 'a minimal superkey — remove any attribute and it stops identifying; pid and email are patron’s two candidates, {hall, hour} the screening composite.' },
      { term: 'foreign-key constraint', def: 'the promise that every referencing value exists in the referenced relation — every loan mid exists in member, and the m9 loan is refused because it would dangle.' },
      { term: 'closure', def: 'every algebra operation returns a relation, so outputs feed inputs and queries compose into pipelines — the procedural bloodline.' },
      { term: 'completeness', def: 'the calculus and the algebra are intertranslatable — every expression has a mirror and back; the same 2 loans come out of both voices.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'A relation is a set, every operation returns a relation, and a descriptive voice exactly as powerful as the procedural one sits over the result — hold the three laws and the relational model is not a notation you memorized but a machine you can run. Break the first and the operations lose their definitions; break the second and pipelines cannot compose; break the third and the optimizer has nothing legal to rewrite.',
  },
  {
    kind: 'heading',
    text: 'The Week Plan: One Seat a Day',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is ordinary memory, not moral failure — and the honest fix is spacing: short passes on separate days outlast one long reread by a margin every student eventually meets. The unit was built to be spaced: five seats, one engine each, every engine with its own small set of pinned counts, so a week can carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day — recurrence is the mechanism, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order: Day 1, the film club — member 5×3, loan 5×4, the set law, the domain discipline, the key first pass; Day 2, the algebra — σ 2-and-2, π 5→3, the union 4, the difference {m5}, × 25, the join 5 with Cara doubled and Esha dropped, and the plumbing of ρ and ←; Day 3, the calculus — the tuple walk’s 2 loans, the domain walk’s same 2 films, the completeness equivalence, the quantifier census; Day 4, the identification craft — Ravi twice killing the name, pid and email the candidates, {pid, name} the superkey that is not minimal, the {hall, hour} composite, the m9 refusal; Day 5, the audit — rule zero, the two blocks of six, the film-club walk. Day 6 redraws the concept map from memory, all five edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read Chapter 3’s opening ahead, so the industrial voice arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: Days 1-5 recall one seat each in census order — the film club, the algebra, the calculus, the identification craft, the audit; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 3 at the doorstep.',
    svg: db2RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page, and only then open the seat to verify; the gap between what you produced and what is pinned is the day’s actual work, and what comes easily can be shortened while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 6 is where the ladder ahead lands: the quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the fresh cousins and the matches, L3 for synthesis across seats — spanning all five content seats, with two of them carrying solution figures because a key walk and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly rather than abandoning it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 rather than skipping a day — the spacing is the mechanism, and the seats are not independent, so a clean algebra recall makes the calculus day cheaper. If a day fails twice, do not reread the whole seat: go to the pinned line that would not come, restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose — reading ahead is a preview, not a study session, and its only job is that Chapter 3’s first page finds you already oriented, with the where-clause a predicate you have met in theory and are about to meet in syntax.',
  },
]
