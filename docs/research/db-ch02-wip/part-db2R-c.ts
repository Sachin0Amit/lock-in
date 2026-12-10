import type { Block } from '../../../src/data/library/types'

// part-db2R-c.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', last third:
// the doorstep to ch.3 'SQL: the Standard Voice', the self-test ladder, the quiz
// (pinned key V-DB2R: [3, 1, 2, 4, 0]) and the exercises — eleven questions
// across three sets spanning all five content seats. The builders db2RDoorstepSvg,
// db2RCousinPanelSvg and db2RDependencySvg live in part-db2R-a.ts and are
// referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 3, SQL — the Standard Voice',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next, and the unit’s census promised one explicitly: the industrial voice. Stand on the doorstep and look back first. Behind you is one model in five seats — tables on a set law, an algebra proved operation by operation, a declarative mirror with completeness, an identification craft from superkeys to refused danglers, and a twelve-rule audit with rule zero at the gate — and, spread over the week just planned, a schedule that keeps it yours. In front of you is Chapter 3, SQL: the Standard Voice — the language rule 5 demanded, a comprehensive data sublanguage through which the system’s relational capabilities are all reachable. The algebra’s operations arrive there wearing syntax; the calculus’s predicates arrive wearing the where-clause.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 2 plate complete at the left; the Chapter 3 door — SQL, the Standard Voice — carrying rule 5’s sublanguage, the where-clause as a predicate, and σ and π in industry clothes; the design and engine chapters visible beyond.',
    svg: db2RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 3 builds, and on whose ground. SQL is the algebra’s industrial voice: the standard took the model’s mathematics — the operations seat 2.2 proved and the predicates seat 2.3 declared — and gave them working syntax, a data-definition side for schemas and a data-manipulation side for instances, the two voices Chapter 1’s language census named. Nothing in Chapter 3 will be new mathematics. The set law arrives as the difference between a plain select and its distinct dress; closure arrives as the nested query and the view; the mirror arrives as the where-clause, which is a calculus predicate with industry syntax — named here, opened there, never early. The GATE ledger’s SQL line is served exactly this way: the rung is climbed on the relational model’s own ladder, and Unit 2 is that ladder.',
  },
  {
    kind: 'para',
    text: 'One door beyond sit the rung’s later stations, already visible from the doorstep. The design chapters grow the identification craft into normalization — the candidate keys this unit hunted are normalization’s raw material, and the one-fact-stored-once law from Chapter 1 returns as the theory’s engine. The engine chapters walk the audit’s manipulation and independence rules into machinery — transactions and concurrency control answering rule 7’s high-level promises, the two independences of rules 8 and 9 standing exactly where Chapter 1’s ladder built them, and the Operating Systems book’s file systems still at the internal level beneath it all. The examiner’s rung reads, in order: relational model, SQL, normalization, transactions and concurrency — and Unit 2 is the floor every one of them stands on. The doorstep, in other words, is not a door into a new building; it is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 2 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 2 served each at depth rather than in passing. The relational algebra was proved operation by operation on our own roster — the rung’s own ground. SQL was named as the algebra’s industrial voice and waits one door ahead. Normalization was seeded in the identification craft — superkeys, candidate keys, the minimality discipline — which the design chapters grow. The ER model stands upstream as the design notation that targets these tables. Transactions and concurrency control wait in the engine chapters, but the audit’s rules 7 through 12 are their promises already on paper. Six lines, six touchpoints — and the review you just took is the rung’s own self-test.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder: Quiz, Then Exercises',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each — and it should be taken cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own: every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the projectionist’s key walk, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A new clerk at our film club proposes to append a sixth row to loan — an exact copy of the existing row (m1, Sahib, classic, 03-02) — “for safety, in case the first one is lost.” What does the relational model say?',
        options: [
          'The row is welcome — relations keep duplicates for backup, exactly as files do.',
          'The row is refused — a relation may hold at most 5 tuples, and loan is full.',
          'The row is fine once the mid is changed to a fresh value the club has not used.',
          'The row is refused — a relation is a set of tuples, and the copy is the same tuple twice.',
          'The row is refused only if a primary key has been declared; until then duplicates ride.',
        ],
        answer: 3,
        explain:
          'Option 3 is right: the set law is definitional — a relation is a set of tuples, the same tuple cannot be present twice, and the copy is refused by the model itself, exactly as the pins witnessed twice: the member mids unique and the loan rows unique as pairs. Option 0 is file thinking — a flat file happily stores the same line twice, and that is precisely the redundancy Chapter 1 priced. Option 1 invents a capacity limit: the census counted 5 tuples, but nothing in the model caps a relation at 5 — a sixth row carrying a genuinely new tuple would be welcome. Option 2 answers a different proposal, and would itself be refused: a fresh unused mid such as m9 does not exist in member, so the modified row would dangle — the foreign-key constraint’s m9 refusal again. Option 4 misplaces the law: the set law is not a declared constraint but the definition of a relation, so no declaration is needed for it to bind.',
      },
      {
        q: 'Run π over city on our member relation — the 5-tuple roster running Ana Pune, Bala Delhi, Cara Pune, Divya Nashik, Esha Delhi. How many tuples does the result hold, and why?',
        options: [
          '5 — projection trims columns and keeps every row untouched.',
          '3 — the result is a relation, and a relation is a set: Pune, Delhi and Nashik, the repeats collapsed.',
          '2 — only the cities that repeat in the roster, Pune and Delhi, survive the projection.',
          '4 — only one of the two repeated cities is collapsed, leaving one stray copy.',
          '5 — the algebra keeps duplicates and removes them only at display time.',
        ],
        answer: 1,
        explain:
          'Option 1 is right: the projection returns a relation, a relation is a set, and the roster’s 5 rows carry only 3 distinct city values — Pune, Delhi and Nashik — so 5 tuples collapse to 3, the pinned witness. Option 0 is the file reflex: a projection over a file would keep 5 rows, but over a relation the output is a set, and the two Pune rows are one element of it. Option 2 confuses which values survive: every distinct value survives — Nashik, which repeats nowhere, is the third survivor — the collapse removes copies, not singletons. Option 3 miscounts the arithmetic: both repeated cities collapse, Pune 2→1 and Delhi 2→1, and 5 − 2 = 3. Option 4 describes bag semantics — what the industrial language’s plain select historically did — but the algebra’s law is set semantics: the dedup is definitional, not cosmetic.',
      },
      {
        q: 'The tuple relational calculus asks for the loans due 03-02: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$. What walks out, and what does the domain calculus say about the same question?',
        options: [
          'All 5 loans — the membership t ∈ loan ranges over every tuple.',
          '2 loans — Sahib and Vastra — but the domain calculus cannot name them without a second relation.',
          '2 loans — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02) — and the domain walk names the same 2 films from the shared due attribute.',
          '3 loans — the walk counts Sahib twice, because two members borrowed Sahib.',
          '0 loans — t ∈ loan is a claim about the schema, so no tuple of the instance qualifies.',
        ],
        answer: 2,
        explain:
          'Option 2 is right: the predicate keeps the loan tuples whose due date is 03-02, and exactly 2 qualify — Sahib on m1 and Vastra on m3 — while the domain calculus, binding attribute values instead of tuples, names the same 2 films from the one shared attribute; the equivalence is completeness, and the quantifier census keeps the flavors apart. Option 0 confuses the range with the answer: t ∈ loan walks all 5 tuples past the predicate, but the predicate decides which walk out. Option 1 gets the count right and invents a divergence — no second relation is needed; the domain walk binds the mid, film, genre and due values over loan alone. Option 3 double-counts the title: m4’s Sahib loan is due 12-02, not 03-02 — the due attribute does the selecting, not the film name. Option 4 misreads membership as schema-talk: t ∈ loan ranges over the live 5-tuple instance, which is why any tuples qualify at all.',
      },
      {
        q: 'Our screening roster holds 4 tuples across 2 halls × 2 hours. Which attribute set identifies one screening, and why do the singles fail?',
        options: [
          'hall alone — with only 2 halls in the club, each hall hosts exactly one screening.',
          'hour alone — an evening hour belongs to whichever hall asks for it first.',
          'None — a 4-tuple roster is too small for any key to exist.',
          'Only a row number — screening tuples cannot be identified by their own attributes.',
          '{hall, hour} — hall alone repeats and hour alone repeats, so only the composite names one screening.',
        ],
        answer: 4,
        explain:
          'Option 4 is right: 4 tuples over 2 halls × 2 hours means each hall hosts 2 screenings and each hour is used by both halls, so hall repeats, hour repeats, and only the pair {hall, hour} — the composite key — identifies a single screening, the pinned census. Option 0 misreads the arithmetic: 2 halls carrying 4 tuples is 2 screenings per hall, so hall alone names two tuples at once. Option 1 fails the same census on the other axis: both halls screen at both hours, so an hour names two tuples too. Option 2 invents a size limit — keys are a property of the attribute values, not of the roster’s height; the 4-tuple roster has a perfectly good composite key. Option 3 reaches outside the relation for an identifier, but the whole discipline of seat 2.4 is that identification is internal — the attributes themselves must do the naming, and here two of them together do.',
      },
      {
        q: 'Rule zero says a system that would be fully relational must manage its database through its own relational capabilities. What does that gateway claim rule out?',
        options: [
          'A system that stores tables but keeps a separate, non-relational mechanism for administering the database — it cannot satisfy rules 1-12.',
          'A system that fails physical data independence — rule 8’s shield, dropped.',
          'A system that fails logical data independence — rule 9’s shield, dropped.',
          'A system without a comprehensive data sublanguage — rule 5 unmet.',
          'A system whose catalog is not itself stored as tables — rule 4 unmet.',
        ],
        answer: 0,
        explain:
          'Option 0 is right: rule zero is the honesty clause — the pinned census says it plainly: any system that cannot manage itself relationally cannot satisfy rules 1-12 — so a system whose own administration lives outside the relational machinery, through private non-relational back doors, fails the gateway no matter how well it stores tables for its users. Options 1 through 4 each name a real failure, but a failure of a numbered rule audited in its own right: rule 8 is physical data independence — Chapter 1’s everyday shield; rule 9 is logical data independence — the rarer direction of the same ladder; rule 5 is the comprehensive data sublanguage Chapter 3 delivers; rule 4 is the online catalog that must itself be relational. The question asked what rule zero itself rules out — the escape hatch of administering the database by non-relational means — and each numbered distractor is a downstream consequence, not the gateway claim.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Recount the film-club rosters cold: how many tuples and how many attributes does each relation carry, what two laws does every relation obey, and where did the seat catch the first glimpse of a key?',
            solution: [
              'Take member as pinned: 5 tuples over 3 attributes — mid, name, city — running m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi.',
              'So, loan as pinned: 5 tuples over 4 attributes — mid, film, genre, due — running (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02).',
              'Now state the two laws: the set law — a relation is a set of tuples, no duplicates, witnessed by the mids unique in member and the rows unique as pairs in loan — and the domain discipline — every member tuple carries 3 values and every loan tuple 4, each drawn from its attribute’s declared domain.',
              'Check the key first pass: because the mids never repeat, mid already behaves as an identifier inside member — the glimpse seat 2.4 finishes.',
              'Hence the census line: member 5×3, loan 5×4, two laws, one identifier glimpsed — the tables the whole unit walks on.',
            ],
            answer: 'member 5×3; loan 5×4; the set law and the domain discipline; mid glimpsed as the identifier.',
          },
          {
            q: 'Replay the algebra census on the pinned rosters, one line per operation with its count and its witness: σ city=Pune, σ city=Delhi, π name, π city, π genre, the union of the two city selections, the difference that finds who has no loan out, the product, and the join.',
            solution: [
              'Take the member side first: σ with city = Pune returns 2 tuples, Ana and Cara; σ with city = Delhi returns 2, Bala and Esha; π over name returns all 5 — the names never repeat — while π over city collapses 5 to 3: Pune, Delhi and Nashik.',
              'So, the loan side: π over genre collapses 5 to 3 — classic, drama and thriller, the classic column’s repeats absorbed by the set law.',
              'Now the set operations: the union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5 — legal because both sides carry the same arity, the union-compatibility discipline; and the difference census returns {m5}: Esha alone has no loan out.',
              'Check the machines: the product member × loan counts 5 × 5 = 25 tuples, every member paired with every loan; the natural join member ⋈ loan counts 5 — Cara doubled, carrying her 2 loans, and Esha dropped, carrying none.',
              'Hence the plumbing: ρ renames so pipeline stations can be told apart, ← names temporaries, and closure — every output a relation — is what lets any of these feed the next.',
            ],
            answer: 'σ 2 and 2; π 5, 5→3, 5→3; the union 4 under the arity law; the difference {m5}; × 25; ⋈ 5 with Cara doubled and Esha dropped.',
          },
          {
            q: 'State the tuple-calculus query for the loans due 03-02 and its answer, mirror it in the domain calculus, and name the two censuses the seat kept: the equivalence and the quantifier split.',
            solution: [
              'Take the tuple calculus: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$ — bind whole tuples of loan and keep those whose due date is 03-02.',
              'So, its answer as pinned: 2 loans walk out — Sahib on m1 and Vastra on m3.',
              'Now the domain mirror: bind the attribute values instead — the films for which there exist a mid, a genre and a due date forming a loan row with that due date — and it names the same 2 films from the one shared attribute.',
              'Check the equivalence census: every algebra expression has a calculus mirror and every calculus query an algebra translation — the two voices are one language in two accents, which is why the walks must agree.',
              'Hence the quantifier census: the tuple calculus binds whole tuples with t ∈ loan; the domain calculus binds attribute values with ∃ and ∀ — the existential for existence claims, the universal for all-rows claims.',
            ],
            answer: '2 loans — Sahib (m1) and Vastra (m3); the domain walk names the same 2 films; completeness both ways; tuples bound whole, attributes bound by ∃ and ∀.',
          },
          {
            q: 'Rebuild the key census cold: what does the patron roster’s name column do to the name’s keyhood, which two attributes survive as candidates, why is {pid, name} refused, and what do the screening roster and the m9 loan add?',
            solution: [
              'Take patron as pinned: 5 tuples over 4 attributes, with the name column holding 4 distinct values — Ravi appears twice — so the name cannot identify a patron: the repeat kills the key.',
              'So, the survivors: pid and email each identify all 5 patrons — two candidate keys, and the club may choose either as the primary.',
              'Now the refusal: {pid, name} does identify every patron, but it contains {pid}, so it is a superkey only — a candidate key is a minimal superkey, and minimality is the craft.',
              'Check the screening roster: 4 tuples across 2 halls × 2 hours, where hall alone repeats and hour alone repeats — only the composite {hall, hour} names one screening.',
              'Hence the cross-table promise: every loan mid exists in member, so referential integrity holds — and the proposed loan for m9, a mid member has never heard of, is refused because the row would dangle.',
            ],
            answer: 'Ravi twice kills the name; pid and email the candidates; {pid, name} a superkey only; {hall, hour} the composite; the m9 loan refused.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A cousin club screens five members: (c1, Ila, Pune), (c2, Jai, Delhi), (c3, Kiran, Pune), (c4, Lalit, Delhi), (c5, Mohan, Pune). Run the census on this fresh roster: π city, σ city=Pune, σ city=Delhi, the union of the two selections — and say why σ city=Pune(member) ∪ σ genre=classic(loan), on our own pinned rosters, would be refused even before it ran.',
            solution: [
              'Take the cousin roster as stated: 5 tuples over the same 3 attributes — id, name, city — with Pune riding 3 rows and Delhi riding 2.',
              'So, π over city collapses 5 to 2 — Pune and Delhi — a deeper collapse than the film club’s 5→3, because the cousin’s city column carries only 2 distinct values.',
              'Now the selections: σ with city = Pune returns 3 tuples — Ila, Kiran and Mohan — and σ with city = Delhi returns 2 — Jai and Lalit.',
              'Check the union: 3 + 2 = 5, every member survives, and the count is honest because the two selections are disjoint — no cousin lives in both cities — with both sides of arity 3, the compatibility discipline satisfied.',
              'Hence the refusal in the second half: σ city=Pune(member) has arity 3 and σ genre=classic(loan) has arity 4, so that union is not even well-formed — the arity law refuses it before any tuple is counted, and the cousin’s clean 5 is what a legal union looks like.',
            ],
            answer: 'π city → 2; σ Pune → 3; σ Delhi → 2; the union → 5 over disjoint sides; the cross-arity union refused before it runs.',
          },
          {
            q: 'A projectionist’s log keeps reel(hall, slot, film) with four tuples: (Screen 1, 18:00, Sahib), (Screen 1, 21:00, Sahib), (Screen 2, 18:00, Sahib), (Screen 2, 21:00, Ravan). Walk the S9-style key identification: test every single attribute, test the pairs, name the candidate keys, and say what the triple {hall, slot, film} is.',
            solution: [
              'Take the cousin as stated: 4 tuples over 3 attributes, a roster small enough that every subset can be tested by eye.',
              'So, test the singles: hall repeats — Screen 1 rides two rows; slot repeats — 18:00 rides two rows; film repeats — Sahib rides three rows. No single attribute identifies a tuple.',
              'Now test the pairs: {hall, slot} gives the four combinations Screen 1 at 18:00, Screen 1 at 21:00, Screen 2 at 18:00, Screen 2 at 21:00 — each appears once, so the pair identifies; {hall, film} fails at (Screen 1, Sahib) twice; {slot, film} fails at (18:00, Sahib) twice.',
              'Check the triple: {hall, slot, film} identifies trivially, but it contains {hall, slot}, so it is a superkey and not a candidate — minimality is the craft, exactly as {pid, name} was refused for patron.',
              'Hence the verdict: exactly one candidate key, {hall, slot}, chosen as the primary key — with the honest caveat the pinned census also carries: an instance witnesses the failures, but keyness is a promise the schema makes, not a fact four rows can prove.',
            ],
            answer: 'Every single fails; {hall, slot} the one candidate key; {hall, film} and {slot, film} fail on their repeat witnesses; the triple a superkey only.',
            figures: [
              {
                caption: 'The projectionist’s cousin: the reel roster with every repeating single-attribute value marked in red, beside the subset ladder — three singles failing, the pair {hall, slot} identifying as the one candidate key, and the triple reduced to a non-minimal superkey.',
                svg: db2RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'Name the films borrowed by members who live in Pune, as one algebra expression over the pinned rosters, and walk the census at every step of the pipeline.',
            solution: [
              'Take the pipeline in closure order: select the Pune members first — σ with city = Pune over member returns 2 tuples, Ana and Cara.',
              'So, join with loan: the shared mid glues Ana’s 1 loan and Cara’s 2 loans — the join holds 3 tuples, with Cara doubled, the duplication witness riding along, and nobody dropped.',
              'Now project the films: π over film on the 3-tuple intermediate returns Sahib, Vastra and Ravan — three distinct values, so the collapse changes nothing here.',
              'Check the composed whole: $\\pi_{film}(\\sigma_{city = Pune}(member) \\bowtie loan)$ — three operations, each output a relation, each feeding the next; closure is the license that made one line of it.',
              'Hence the answer: the Pune members’ films are Sahib, Vastra and Ravan — and note the honest arithmetic: 2 members became 3 join rows, because Cara’s 2 loans are the join’s doubling witness.',
            ],
            answer: 'π film(σ city=Pune(member) ⋈ loan) → Sahib, Vastra, Ravan — 3 films off a 3-tuple join.',
          },
          {
            q: 'Match each film-club witness to the Codd rule it audits: (a) the m9 loan refused; (b) pid reaching any patron value; (c) the member table itself — all data as table values; (d) σ city=Pune wearing SQL syntax one chapter ahead; (e) Chapter 1’s two shields, physical and logical, returning as rules.',
            solution: [
              'Take the audit as pinned: rule zero the gateway, then rules 1-6 for representation and rules 7-12 for manipulation and independence.',
              'So, (c) first: the member table itself — every fact the club stores sits as a value in a table — is rule 1, the information rule, and it is the rule the unit’s tables satisfy outright.',
              'Now (b): pid reaching any patron value — table, key and column — is rule 2, guaranteed access, the identification promise written as a compliance rule.',
              'Check (a): the m9 loan refused because its mid would dangle is integrity declared in the schema rather than programmed — rule 10, integrity independence.',
              'Hence (d) with (e): σ city=Pune one chapter from wearing industry syntax is rule 5’s own promise — the comprehensive data sublanguage through which every relational capability is reachable; and the two shields returning are rules 8 and 9 — physical data independence and logical data independence, Chapter 1’s ladder written into the ledger.',
            ],
            answer: '(c) rule 1; (b) rule 2; (a) rule 10; (d) rule 5; (e) rules 8 and 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the projection collapse (seat 2.2’s ground) and the item on the composite screening key (seat 2.4’s ground). Using the unit’s dependency graph, plan a minimal restudy route: which seats to revisit, in what order, and what does each hop recap?',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 2.1 → 2.2 → 2.3 → 2.4 → 2.5, with the cross edges 2.2 → 2.4 (the join leans on the mid match) and 2.3 → 2.5 (rule 5 audits both voices).',
              'So, the first miss points at seat 2.2 — but the projection collapse IS the set law at work, and the set law was earned on the 2.1 rosters, so the route opens at 2.1: member 5×3, loan 5×4, the mids unique, the law stated cold.',
              'Now the second miss points at seat 2.4 — and the cross edge says its nearest neighbor is 2.2: the join glues tables on shared mids, and the mid discipline is the first pass at identification, so restudying the join on the way from 2.2 to 2.4 recaps both misses at once.',
              'Check what the route can skip: neither miss touches the calculus — 2.3 is the algebra’s echo, and it can wait — and the audit — 2.5 — stands on the promises rather than the mechanics, so it waits too.',
              'Hence the minimal route: 2.1 → 2.2 → 2.4, entered through the cross edge the join already opened — the rosters and the law first, the operations with π’s collapse re-walked second, the identification craft third.',
            ],
            answer: 'Restudy 2.1 → 2.2 → 2.4 in dependency order; skip 2.3 and 2.5 this pass.',
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 2.1 → 2.2 → 2.3 → 2.4 → 2.5 plus the cross edges 2.2 → 2.4 and 2.3 → 2.5, with this run’s two missed seats marked in red and the restudy route 2.1 → 2.2 → 2.4 read straight off it.',
                svg: db2RDependencySvg(),
              },
            ],
          },
          {
            q: 'Produce the members with no loan out three ways: (i) as one algebra expression over the pinned rosters, walking the census at each step; (ii) as a tuple-calculus query; (iii) and name the key discipline the whole question silently leans on.',
            solution: [
              'Take the algebra route: project both sides to arity 1 first — π over mid on member returns 5 distinct mids, and π over mid on loan returns 4, Cara’s two loans collapsing to one mid under the set law.',
              'So, the difference: $\\pi_{mid}(member) - \\pi_{mid}(loan)$ holds exactly {m5} — and the arity-1 projections were not decoration: member − loan is refused outright, arity 3 against arity 4, the compatibility discipline again.',
              'Now finish the pipeline: join {m5} back to member — $\\pi_{name}((\\pi_{mid}(member) - \\pi_{mid}(loan)) \\bowtie member)$ — and the name that walks out is Esha, the pinned difference census: she alone has no loan out.',
              'Check the calculus mirror: $\\{t \\mid t \\in member \\wedge \\neg\\exists s\\,(s \\in loan \\wedge s.mid = t.mid)\\}$ — the negated existential says no loan row carries this member’s mid, and the same tuple walks out: Esha, m5.',
              'Hence the discipline underneath: the mids-unique promise inside member — without it, a member with no loan out would not be a property of a member at all, and both routes would be ill-defined; identification is what makes the difference meaningful.',
            ],
            answer: 'π name((π mid(member) − π mid(loan)) ⋈ member) → {Esha}; the calculus mirror agrees on m5; the mids-unique discipline underneath.',
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions and concurrency control. Map each subject to where Unit 2 touched it and to where the book takes it deeper.',
            solution: [
              'Take the ledger as the rung’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the relational algebra is this unit’s own ground — proved operation by operation on the film club, σ through ⋈ with ρ and ← for plumbing — the deepest touch of the six.',
              'Now SQL: named at the doorstep as the algebra’s industrial voice — rule 5’s sublanguage arriving — with Chapter 3 owning the full treatment; and the ER model stands upstream as the design notation whose drawings these tables are the target of, revisited when the design chapters open.',
              'Check normalization: seeded in the identification craft — superkeys, candidate keys, the minimality discipline, {pid, name} refused for containing {pid} — which the design chapters grow into the one-fact law’s theory.',
              'Hence the last two: transactions and concurrency control entered as the audit’s manipulation promises — rule 7’s high-level insert, update and delete — and wait in the engine chapters, where the transaction manager census Chapter 1 took will meet them; Unit 2 is the rung’s ground floor, and every line above it stands on the model just reviewed.',
            ],
            answer: 'Algebra proved here; SQL one door ahead; ER upstream; normalization seeded in the keys; transactions and concurrency waiting in the engine chapters.',
          },
        ],
      },
    ],
  },
]
